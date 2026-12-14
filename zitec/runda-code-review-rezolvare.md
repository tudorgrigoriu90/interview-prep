# Rundă Zitec: code review pe wallet, rezolvarea completă

Dec 14, 2026 · @Tudor

Rezolvarea pentru `runda-code-review.md`. Pentru fiecare problemă: codul inițial, ce se întâmplă în producție, codul corectat. Ordinea e cea în care ar trebui spuse la interviu: întâi ce pierde sau dublează bani ori expune date, stilul la final.

---

## Scorul tău

| # | Problemă | Severitate | Tu |
| --- | --- | --- | --- |
| 1 | `@Transactional` ignorat (self-invocation) | blocker | ratat |
| 2 | Transfer din wallet-ul altcuiva (BOLA) | blocker | ratat |
| 3 | BOLA la `/statement` și `GET /{id}` | blocker | găsit |
| 4 | Sumă negativă: furt prin transfer invers | blocker | parțial |
| 5 | Idempotență: check-then-act, top-up fără cheie | blocker | parțial |
| 6 | Numărul cardului în URL și în log | blocker | ratat |
| 7 | Apel PSP în tranzacție, fără timeout | blocker | parțial |
| 8 | Webhook fără verificarea semnăturii | blocker | ratat |
| 9 | Webhook neidempotent: dublă creditare | blocker | ratat |
| 10 | Job-ul marchează FAILED plăți încasate | blocker | ratat |
| 11 | Kafka: dual write | major | parțial |
| 12 | Deadlock din ordinea lock-urilor | major | ratat |
| 13 | Lost update la creditarea top-up | major | ratat |
| 14 | Monedă lipsă pe Transfer și TopUp | major | găsit |
| 15 | Webhook: suma din eveniment, NPE la ordine | major | ratat |
| 16 | N+1 la extras | major | ratat |
| 17 | Extras nepaginat, incomplet, expune date | major | parțial |
| 18 | Entități returnate direct | major | găsit |
| 19 | Excepții transformate în 500 | minor | ratat |
| 20 | Ratele pierd sau adaugă bani | major | ratat |
| 21 | Comision: `HashMap` static, `new BigDecimal(double)` | major | ratat |
| 22 | Job: fără prag, pe 3 instanțe, nelimitat | major | ratat |
| 23 | `status` ca `String`, fără `@Version` | minor | ratat |
| 24 | `equals/hashCode` pe `balance` | minor | parțial |
| 25 | Repository în controller | minor | găsit |
| 26 | Field injection | nit | găsit |

**Bilanț:** 5 găsite complet, 6 parțial, 15 ratate. Din cele 10 blockere: 1 complet, 3 parțial, 6 ratate.

Runda e intenționat densă (26 de probleme în aproximativ 200 de linii), deci nimeni nu le găsește pe toate în 25 de minute. Pentru un senior însă, intervievatorul se așteaptă ca **blockerele să apară primele**. Patru dintre ele sunt clasice și ar fi trebuit să sară în ochi: self-invocation, transferul din wallet-ul altcuiva, numărul cardului logat și webhook-ul fără semnătură.

## Ce să schimbi la abordare

1. **Citește linie cu linie înainte să propui arhitectură.** De trei ori ai răspuns cu un microserviciu, un flux asincron sau o mașină de stări. Intervievatorul vrea întâi bug-ul de pe linia X, cu scenariul lui. Arhitectura vine după.
2. **Ordinea:** bani → securitate → concurență → corectitudine → design → stil.
3. **Verifică premisele.** Ai spus „`kafka.send` e în aceeași tranzacție”, dar tranzacția nu exista. Înainte să construiești pe o presupunere, verifică-o în cod.
4. **Pune-ți aceleași șapte întrebări pentru fiecare metodă publică:**
   - **Cine** are voie să o apeleze? (autentificare, proprietate)
   - **Ce intră?** (validare: semn, scale, null, monedă)
   - **Tranzacția chiar există?** (proxy, self-invocation, metode `private`)
   - **Ce lock-uri** se iau și în ce ordine?
   - **Ce se întâmplă la retry** sau la dublură?
   - **Ce se întâmplă** la timeout sau la crash **între două linii**?
   - **Ce iese?** (DTO, date sensibile, log-uri, cod HTTP)

---

## 1. `@Transactional` ignorat: self-invocation

**Before**

```java
public Transfer transfer(TransferRequest req) {
  if (transfers.existsByRequestId(...)) { ... }
  return doTransfer(req);   // = this.doTransfer
}

@Transactional
public Transfer doTransfer(TransferRequest req) {
  Wallet from = wallets.findByIdForUpdate(...);
  ...
}
```

**De ce e blocker.** `@Transactional` funcționează printr-un **proxy** pus în jurul bean-ului. Controller-ul apelează proxy-ul, deci `transfer()` trece prin el, dar `transfer()` nu are adnotarea. `this.doTransfer()` e un apel direct pe obiect, care ocolește proxy-ul, așa că **nu se deschide nicio tranzacție**. Consecințele:

- **Lock-urile `FOR UPDATE` nu protejează nimic.** Fie query-ul cu lock aruncă `TransactionRequiredException`, fie (dacă e query nativ) rulează în auto-commit și eliberează lock-ul imediat. Două transferuri concurente citesc același sold.
- **Nu există atomicitate.** Cu `open-in-view` activ (implicit în Spring Boot), `transfers.save()` își deschide propria tranzacție și face flush și la soldurile modificate, dar fără lock și fără garanția „totul sau nimic”. Fără open-in-view, entitățile sunt detașate: **soldurile nu se salvează deloc**, iar `Transfer` apare `DONE`. Banii se mută doar pe hârtie.

**After:** tranzacția pe metoda publică apelată din afară (sau logica mutată într-un bean separat).

```java
@Transactional
public TransferResult transfer(
    String ownerId, String key,
    TransferRequest req) {
  // idempotență, lock-uri, solduri,
  // outbox: totul în aceeași tranzacție
}
```

Cum previi: un test de integrare concurent (de exemplu 50 de transferuri paralele din același wallet, după care verifici că suma totală a rămas aceeași). Testul pică imediat dacă tranzacția lipsește.

---

## 2. Transfer din wallet-ul altcuiva (BOLA)

**Before**

```java
@PostMapping("/transfer")
public Transfer transfer(
    @RequestBody TransferRequest req) {
  return service.transfer(req);
}
// fromWalletId vine de la client,
// nimeni nu verifică al cui e
```

**De ce e blocker.** Utilizatorul trimite `fromWalletId` = wallet-ul Aliciei și `toWalletId` = wallet-ul lui. Serverul mută banii. E cea mai gravă formă de BOLA: nu se scurg date, se fură bani.

**After:** identitatea vine din token, iar proprietatea se verifică după lock.

```java
@PostMapping("/transfer")
public TransferResponse transfer(
    @AuthenticationPrincipal Jwt jwt,
    @RequestHeader("Idempotency-Key")
    String key,
    @Valid @RequestBody TransferRequest req) {
  return service.transfer(
      jwt.getSubject(), key, req);
}
```

```java
// în service, după ce ai luat lock-urile
if (!from.ownedBy(ownerId)) {
  throw new WalletNotFound();   // → 404
}
```

`toWalletId` poate fi al oricui: poți trimite bani oricui, dar poți lua bani doar din wallet-ul tău.

---

## 3. BOLA la `/statement` și `GET /{id}`

**Before**

```java
@GetMapping("/{id}")
public Wallet get(@PathVariable Long id) {
  return wallets.findById(id).orElseThrow();
}

@GetMapping("/statement")
public List<StatementLine> statement(
    @RequestParam String ownerId) { ... }
```

**De ce.** Oricine schimbă `ownerId` sau parcurge id-urile secvențiale 1, 2, 3… descarcă soldurile și extrasele tuturor clienților.

**After**

```java
@GetMapping("/{id}")
public WalletResponse get(
    @AuthenticationPrincipal Jwt jwt,
    @PathVariable UUID id) {
  return service.wallet(jwt.getSubject(), id);
}
```

```java
// în service
return wallets
    .findByIdAndOwnerId(id, ownerId)
    .map(WalletResponse::of)
    .orElseThrow(WalletNotFound::new); // 404
```

Ce contează aici:

- **404, nu 403:** un 403 confirmă că wallet-ul există.
- **Filtrul în query:** nu poate fi uitat pe alt flux.
- **UUID:** e a doua linie de apărare. Nu înlocuiește verificarea.
- **Testul cu doi utilizatori:** câte unul pentru fiecare endpoint care primește un id.

---

## 4. Sumă negativă: furt prin transfer invers

**Before**

```java
public record TransferRequest(
    Long fromWalletId, Long toWalletId,
    BigDecimal amount, String requestId) {}

if (from.getBalance()
        .compareTo(req.amount()) < 0) { ... }
from.setBalance(from.getBalance()
    .subtract(req.amount()));
to.setBalance(to.getBalance()
    .add(req.amount()));
```

**De ce e blocker.** Mallory trimite `amount = -1000` din wallet-ul **lui** către wallet-ul Aliciei:

- verificarea `50 < -1000` este falsă, deci trece;
- soldul lui Mallory devine `50 - (-1000) = 1050`;
- soldul Aliciei devine `X + (-1000)`.

Mallory i-a luat Aliciei 1000 de lei. Și asta **chiar după** ce repari BOLA de la punctul 2, pentru că wallet-ul sursă e al lui. Mai există două probleme:

- `amount = 0.001` produce fracțiuni de ban care se adună în timp;
- `from == to` creează un transfer fals, ușor de abuzat dacă există cashback per transfer.

**After:** constrângeri pe DTO (forma datelor) și invarianți în domeniu (regulile de business).

```java
public record TransferRequest(
    @NotNull UUID fromWalletId,
    @NotNull UUID toWalletId,
    @NotNull @Valid MoneyDto amount) {}

public record MoneyDto(
    @NotNull @Positive
    @Digits(integer = 15, fraction = 2)
    BigDecimal value,
    @NotNull @Pattern(regexp = "[A-Z]{3}")
    String currency) {}
```

```java
// în service
if (req.fromWalletId()
       .equals(req.toWalletId())) {
  throw new SameWalletException();
}
```

```java
// în Money: invariant valabil peste tot
public static Money positive(
    BigDecimal v, Currency c) {
  if (v.signum() <= 0) {
    throw new IllegalArgumentException(
        "amount must be > 0");
  }
  return new Money(v, c);
}
```

`@Valid` fără constrângeri pe câmpuri nu face nimic. Iar validarea din controller **nu ține locul** invariantului din domeniu: un job, un consumer Kafka sau alt endpoint poate apela service-ul direct.

---

## 5. Idempotență

### Transfer: cheia există, dar nu protejează

**Before**

```java
if (transfers.existsByRequestId(id)) {
  return transfers.findByRequestId(id);
}
return doTransfer(req);
```

**De ce.** Clientul reîncearcă după un timeout. Cele două request-uri ajung pe pod-uri diferite, amândouă primesc `false` la `exists`, iar amândouă execută transferul: **dublă debitare**. Lipsesc trei lucruri: atomicitatea, o constrângere `UNIQUE` și verificarea payload-ului (cu aceeași cheie se poate trimite alt transfer).

**After**

```sql
ALTER TABLE transfer
  ADD CONSTRAINT uq_transfer_key
  UNIQUE (owner_id, idem_key);
```

```java
@Modifying
@Query(nativeQuery = true, value = """
  INSERT INTO transfer
    (id, owner_id, idem_key, fingerprint,
     from_wallet_id, to_wallet_id,
     amount, currency, status, created_at)
  VALUES (:#{#t.id}, :#{#t.ownerId}, ...)
  ON CONFLICT (owner_id, idem_key)
  DO NOTHING
  """)
int insertProcessing(@Param("t") Transfer t);
```

```java
int inserted = transfers.insertProcessing(t);
if (inserted == 0) {
  Transfer old = transfers
      .findByOwnerIdAndIdemKey(ownerId, key);
  if (!old.getFingerprint()
          .equals(t.getFingerprint())) {
    throw new KeyReusedException(); // 422
  }
  return TransferResult.of(old);    // replay
}
```

Dacă primul request n-a dat încă commit, PostgreSQL face ca `INSERT` al celui de-al doilea să **aștepte**. După commit vede conflictul, iar după rollback inserarea reușește. Dublurile concurente sunt serializate fără lock-uri distribuite.

**Retry după „fonduri insuficiente”** (întrebarea care rămăsese deschisă). Cu cheia în aceeași tranzacție, eroarea produce rollback și cheia dispare. Un retry cu aceeași cheie, făcut după alimentarea contului, **execută** transferul. Ambele variante sunt acceptabile dacă sunt documentate în contractul API-ului. Pentru plăți e mai sigur să salvezi și eșecul de business: îl prinzi, salvezi transferul `REJECTED` cu motivul și returnezi 422. Atunci un replay cu aceeași cheie primește tot 422, iar clientul folosește o cheie nouă pentru o intenție nouă. Erorile tranzitorii (500, timeout) **nu** se salvează, ca retry-ul să poată reuși.

### Top-up: nicio cheie, în nicio direcție

Ai nevoie de **două** chei:

```java
// 1. client → noi
@PostMapping("/{id}/topups")
public TopUpResponse topUp(
    @RequestHeader("Idempotency-Key")
    String key, ...)
// UNIQUE (owner_id, idem_key) pe top_up

// 2. noi → PSP
psp.charge(token, money,
    "topup-" + topUp.getId());
```

Cea de-a doua e cea pe care o uită majoritatea. Dacă apelul către PSP dă timeout după ce cardul a fost debitat și reîncerci fără cheie, PSP-ul încasează **a doua oară**.

---

## 6. Numărul cardului în URL și în log

**Before**

```java
@PostMapping("/{id}/topup")
public TopUp topUp(
    @PathVariable Long id,
    @RequestParam BigDecimal amount,
    @RequestParam String cardNumber) {
  log.info("Top-up {} on wallet {} card {}",
      amount, id, cardNumber);
  ...
}
```

**De ce e blocker.**

- **Query string-ul ajunge peste tot:** în access log-urile de la ingress și proxy, în trace-urile APM, în istoricul browserului.
- **`log.info` scrie numărul complet** în Loki, Elastic sau oriunde se colectează log-urile, cu retenție și acces larg.
- **Tot sistemul intră în scope-ul PCI DSS,** fiindcă backend-ul vede numere de card în clar: audit complet pe tot ce atinge datele.
- **3DS nu poate fi făcut** când backend-ul trimite cardul direct.

**After:** backend-ul **nu vede niciodată** numărul cardului. SDK-ul PSP-ului din aplicație (sau câmpurile găzduite de PSP pe web) tokenizează cardul, iar backend-ul primește doar un token.

```java
public record TopUpRequest(
    @NotNull @Valid MoneyDto amount,
    @NotBlank String paymentMethodToken) {}

@PostMapping("/{id}/topups")
public TopUpResponse topUp(
    @AuthenticationPrincipal Jwt jwt,
    @RequestHeader("Idempotency-Key")
    String key,
    @PathVariable UUID id,
    @Valid @RequestBody TopUpRequest req) {
  log.info("Top-up {} on wallet {}",
      req.amount(), id);   // fără token
  ...
}
```

Ca apărare suplimentară: un filtru de mascare în configurația de logging (regex pe secvențe de 13–19 cifre).

---

## 7. Apelul PSP în tranzacție, fără timeout

**Before**

```java
@Transactional
public TopUp topUp(...) {
  TopUp t = topUps.save(... "PENDING");
  // RestTemplate implicit: fără timeout
  PspResponse r = psp.charge(cardNumber, amount);
  ...
}
```

**De ce e blocker.**

- **Pool-ul de conexiuni se epuizează.** Fiecare top-up ține o conexiune ocupată cât durează apelul PSP, iar fără timeout asta poate însemna la nesfârșit. 10 apeluri blocate opresc **tot** serviciul.
- **Rollback după încasare.** Orice excepție de după `charge` (o eroare la baza de date, un NPE) șterge înregistrarea `TopUp`, deși cardul a fost debitat. Rămân bani încasați fără nicio urmă.
- **De ce varianta ta asincronă nu ajunge:** dacă pod-ul moare între încasare și procesarea răspunsului pe celălalt thread, starea din memorie se pierde. Asincronul rezolvă throughput-ul, nu corectitudinea.

**After:** două tranzacții scurte, cu starea durabilă în baza de date.

```java
public TopUpResult topUp(...) {
  // tranzacția 1
  TopUp t = tx.execute(s -> topUps.save(
      TopUp.pending(walletId, money, key)));

  PspResult r;
  try {
    r = psp.charge(token, money,
        "topup-" + t.getId());
  } catch (PspTimeoutException e) {
    // rezultat necunoscut ≠ eșec
    return TopUpResult.pending(t.getId());
  }

  // tranzacția 2
  settlement.apply(t.getId(), r);
  return TopUpResult.of(t.getId(), r);
}
```

```java
@Bean
RestClient pspClient(RestClient.Builder b) {
  var f = new SimpleClientHttpRequestFactory();
  f.setConnectTimeout(Duration.ofSeconds(2));
  f.setReadTimeout(Duration.ofSeconds(10));
  return b.requestFactory(f)
      .baseUrl(pspUrl).build();
}
```

Plus un circuit breaker (Resilience4j) pe client. Un timeout lasă top-up-ul în `PENDING`. Îl finalizează webhook-ul sau reconcilierea (punctul 10), toate prin **același** `settlement`.

---

## 8. Webhook fără verificarea semnăturii

**Before**

```java
@PostMapping("/webhooks/psp")
@Transactional
public void onEvent(@RequestBody PspEvent e)
```

**De ce e blocker.** Endpoint-ul e public. Oricine trimite `{"type":"charge.succeeded","reference":"…","amount":100000}` și își creditează wallet-ul cu bani pe care nu i-a plătit.

**After:** HMAC pe **corpul brut**, cu toleranță de timp contra replay-ului și comparație în timp constant.

```java
@PostMapping("/webhooks/psp")
public ResponseEntity<Void> onEvent(
    @RequestHeader("Psp-Signature") String sig,
    @RequestBody String rawBody)
    throws IOException {
  if (!verifier.isValid(rawBody, sig)) {
    return ResponseEntity.status(401).build();
  }
  handler.handle(
      json.readValue(rawBody, PspEvent.class));
  return ResponseEntity.ok().build();
}
```

```java
// header: t=1765700000,v1=<hex>
boolean isValid(String body, String header) {
  Sig s = Sig.parse(header);
  Instant sent = Instant.ofEpochSecond(s.t());
  if (Duration.between(sent, clock.instant())
        .abs().toMinutes() > 5) {
    return false;              // replay
  }
  byte[] expected = hmacSha256(secret,
      s.t() + "." + body);
  return MessageDigest.isEqual(expected,
      HexFormat.of().parseHex(s.v1()));
}
```

Corpul brut contează: JSON-ul deserializat și re-serializat nu mai are aceiași bytes, deci semnătura nu s-ar mai potrivi. `MessageDigest.isEqual` compară în timp constant, așa că nu scurge informații prin timpul de răspuns.

---

## 9. Webhook neidempotent: dublă creditare

**Before**

```java
TopUp t = topUps.findByPspReference(
    e.reference());
if (e.type().equals("charge.succeeded")) {
  t.setStatus("SUCCEEDED");
  Wallet w = wallets
      .findById(t.getWalletId()).get();
  w.setBalance(w.getBalance()
      .add(e.amount()));
}
```

**De ce e blocker.** Banii pot fi creditați de mai multe ori:

1. **PSP-urile livrează webhook-urile at-least-once.** Același eveniment vine de două ori, deci wallet-ul e creditat de două ori.
2. **Calea sincronă din `topUp` creditează, iar webhook-ul creditează din nou.**
3. **Nu există verificare de stare.** Orice status devine `SUCCEEDED`, inclusiv unul deja `SUCCEEDED`.

**After:** jurnal de evenimente procesate (inbox), plus o tranziție de stare condiționată.

```sql
CREATE TABLE processed_webhook (
  event_id   text PRIMARY KEY,
  received_at timestamptz NOT NULL
              DEFAULT now()
);
```

```java
@Transactional
public void handle(PspEvent e) {
  if (inbox.insertIgnore(e.id()) == 0) {
    return;            // deja procesat
  }
  long topUpId = e.metadataTopUpId();
  switch (e.type()) {
    case "charge.succeeded" ->
        settlement.succeed(topUpId, e.result());
    case "charge.failed" ->
        settlement.fail(topUpId, e.result());
    default -> { }     // ignorat, dar logat
  }
}
```

Codul pentru `settlement` e în secțiunea „Codul final” de la sfârșit. Indiferent cine ajunge primul (răspunsul sincron, webhook-ul sau reconcilierea), doar prima tranziție `PENDING → SUCCEEDED` creditează wallet-ul.

---

## 10. Job-ul marchează FAILED plăți încasate

**Before**

```java
@Scheduled(fixedRate = 30_000)
public void expirePending() {
  for (TopUp t :
       topUps.findByStatus("PENDING")) {
    t.setStatus("FAILED");
    topUps.save(t);
  }
}
```

**De ce e blocker.** `PENDING` înseamnă **rezultat necunoscut**, nu eșec. Jobul marchează `FAILED` fără să întrebe PSP-ul, inclusiv top-up-uri create acum o secundă. Când vine webhook-ul de succes, ori creditează un top-up `FAILED` (cu codul vechi), ori e refuzat (după fix-ul de la punctul 9). În al doilea caz **clientul a plătit și nu primește banii**. Fix-ul de la punctul 7 face jobul și mai periculos, pentru că acum `PENDING` e vizibil imediat după commit.

Pe lângă asta (punctul 22): nu există un prag de vârstă, jobul rulează simultan pe toate 3 instanțele, iar `findByStatus` încarcă tot în memorie.

**After:** reconciliere, nu expirare. Rândurile sunt revendicate printr-un *lease*, așa că apelul PSP nu ține nicio tranzacție deschisă.

```sql
-- top_up.next_check_at
--   timestamptz NOT NULL DEFAULT now()
UPDATE top_up
SET next_check_at = now() + interval '5 min'
WHERE id IN (
  SELECT id FROM top_up
  WHERE status = 'PENDING'
    AND created_at < now() - interval '15 min'
    AND next_check_at <= now()
  ORDER BY created_at
  LIMIT 100
  FOR UPDATE SKIP LOCKED)
RETURNING id;
```

```java
@Scheduled(fixedDelay = 60_000)
public void reconcilePending() {
  for (long id : topUps.claimStalePending()) {
    PspStatus s = psp.status("topup-" + id);
    switch (s.state()) {
      case SUCCEEDED ->
          settlement.succeed(id, s.result());
      case FAILED ->
          settlement.fail(id, s.result());
      case NOT_FOUND -> {
        // eșec doar după 24h;
        // înainte, poate fi întârziere la PSP
        if (olderThan(id, Duration.ofHours(24))) {
          settlement.fail(id, s.result());
        }
      }
      case PROCESSING -> { } // la următoarea rulare
    }
  }
}
```

`SKIP LOCKED` și lease-ul permit celor 3 instanțe să lucreze în paralel fără să proceseze aceleași rânduri. Pentru top-up-urile care rămân `PENDING` după un prag mare (o zi, de exemplu) pui o **alertă**, iar cazul ajunge la review manual.

---

## 11. Kafka: dual write

**Before**

```java
@Transactional
public Transfer doTransfer(...) {
  ...
  kafka.send("transfers",
      t.getId().toString());
  return t;
}
```

**De ce.** Problema apare în ambele direcții:

- **Eveniment fantomă:** `send` reușește, apoi tranzacția face rollback.
- **Eveniment pierdut:** commit-ul reușește, dar `send` eșuează. Fiind async, cu future-ul ignorat, nimeni nu observă.

În plus, mesajul nu are cheie, deci nu există ordine per wallet, iar payload-ul e doar un id, așa că fiecare consumator trebuie să cheme înapoi serviciul.

**After:** tabelă outbox scrisă în aceeași tranzacție, plus un relay.

```java
// în tranzacția transferului
outbox.save(OutboxEvent.of(
    "TransferCompleted", t.getId(),
    json(TransferCompletedV1.of(t))));
```

```java
@Scheduled(fixedDelay = 500)
@SchedulerLock(name = "outbox-relay")
@Transactional
public void relay() {
  for (var e : outbox.nextBatch(100)) {
    kafka.send("transfers",
        e.aggregateId(), e.payload())
      .get(5, SECONDS);
    e.markPublished(clock.instant());
  }
}
```

- **Producer:** `acks=all` și `enable.idempotence=true`.
- **Livrarea e at-least-once,** deci consumatorii trebuie să fie idempotenți (un inbox pe `event_id`).
- **ShedLock:** un singur publisher, deci ordinea per agregat e păstrată.
- **Alternative:** `SKIP LOCKED` dacă ordinea nu contează (scalează mai bine), sau CDC cu Debezium la volum mare.

---

## 12. Deadlock din ordinea lock-urilor

**Before**

```java
Wallet from = wallets
    .findByIdForUpdate(req.fromWalletId());
Wallet to = wallets
    .findByIdForUpdate(req.toWalletId());
```

**De ce.** Transferul A→B blochează A și așteaptă B, iar transferul B→A blochează B și așteaptă A. PostgreSQL detectează deadlock-ul după `deadlock_timeout` (1 s) și omoară una dintre tranzacții, care ajunge 500. Sub încărcare, între doi utilizatori care își trimit bani unul altuia, se întâmplă des.

**After:** lock-urile se iau mereu în aceeași ordine, după id.

```java
record Pair(Wallet from, Wallet to) {}

Pair lockInOrder(UUID fromId, UUID toId) {
  boolean fromFirst = fromId.compareTo(toId) < 0;
  Wallet first = lock(fromFirst ? fromId : toId);
  Wallet second = lock(fromFirst ? toId : fromId);
  return fromFirst
      ? new Pair(first, second)
      : new Pair(second, first);
}

Wallet lock(UUID id) {
  return wallets.findByIdForUpdate(id)
      .orElseThrow(WalletNotFound::new);
}
```

Pe lângă asta, `SET lock_timeout = '3s'` la nivel de tranzacție: un request blocat eșuează repede, în loc să țină conexiunea ocupată.

---

## 13. Lost update la creditarea top-up

**Before**

```java
Wallet w = wallets.findById(walletId).get();
w.setBalance(w.getBalance().add(amount));
```

**De ce.** Wallet-ul e citit **fără lock**, iar Hibernate scrie la commit valoarea calculată (`SET balance = 150`), nu o diferență.

1. Soldul inițial e 100.
2. Top-up-ul de 50 citește 100.
3. Între timp, un transfer debitează 30 (cu lock) și dă commit, deci soldul devine 70.
4. Top-up-ul scrie `100 + 50 = 150`. Corect era 120.

Debitarea de 30 s-a pierdut: banii au fost creați din nimic.

**After:** toate scrierile pe sold trec prin lock (sau printr-un update atomic), iar `@Version` rămâne plasă de siguranță.

```java
Wallet w = wallets
    .findByIdForUpdate(t.getWalletId())
    .orElseThrow();
w.credit(t.getAmount());
```

```java
// alternativ, update atomic
@Modifying
@Query("""
  update Wallet w
  set w.balance = w.balance + :amt
  where w.id = :id and w.currency = :cur
  """)
int credit(UUID id, BigDecimal amt,
           Currency cur);
```

```java
@Entity
public class Wallet {
  @Version
  private long version;
  ...
}
```

Cu `@Version`, orice cale uitată fără lock eșuează cu `OptimisticLockException`, în loc să piardă bani în tăcere.

---

## 14. Monedă lipsă pe Transfer și TopUp

**Before**

```java
@Entity class Transfer {
  private BigDecimal amount; // ce monedă?
}
@Entity class TopUp {
  private BigDecimal amount; // ce monedă?
}
psp.charge(cardNumber, amount);
```

**De ce.** Dacă contul de comerciant al PSP-ului e în EUR, se încasează 100 EUR și se creditează 100 RON. La transfer, 100 EUR debitați devin 100 RON creditați. Înregistrările nu mai pot fi interpretate corect.

**After:** sumele sunt modelate ca `Money`, iar verificarea monedei stă în agregat.

```java
@Embeddable
public record Money(
    BigDecimal amount, Currency currency) {

  public Money {
    Objects.requireNonNull(amount);
    Objects.requireNonNull(currency);
  }

  // NU equals: BigDecimal.equals ține
  // cont de scale (100 ≠ 100.00)
  public boolean isEqualTo(Money o) {
    return currency.equals(o.currency)
        && amount.compareTo(o.amount) == 0;
  }
}
```

```java
// în Wallet
public void debit(Money m) {
  requireSameCurrency(m);
  if (balance.compareTo(m.amount()) < 0) {
    throw new InsufficientFundsException(id);
  }
  balance = balance.subtract(m.amount());
}

public void credit(Money m) {
  requireSameCurrency(m);
  balance = balance.add(m.amount());
}
```

Spre PSP trimiți moneda explicit și convertești în unități minore (bani, cenți) într-un singur loc, în adapter. Pentru transferuri între monede: cotație blocată și ledger echilibrat pe fiecare monedă (vezi răspunsul FX din chat).

---

## 15. Webhook: suma din eveniment și NPE la ordine

**Before**

```java
TopUp t = topUps.findByPspReference(
    e.reference());          // poate fi null
...
w.setBalance(w.getBalance()
    .add(e.amount()));       // suma PSP-ului
```

**De ce.**

- **Suma din eveniment.** Creditezi ce spune evenimentul, nu ce ai cerut tu. O captură parțială, altă monedă sau un bug la PSP ajung direct în sold, iar fără semnătură (punctul 8), atacatorul își alege suma.
- **NPE la ordine.** `pspReference` se salvează abia după ce PSP-ul răspunde, într-o tranzacție lungă care nu a dat încă commit. Un webhook rapid nu găsește top-up-ul: `t` e `null`, deci NPE și 500. PSP-ul reîncearcă, dar până atunci ai zgomot și alerte false.

**After**

- **Identifici top-up-ul după id-ul tău**, nu după referința PSP. Id-ul există din tranzacția 1 și îl trimiți în metadata și în cheia de idempotență (`topup-123`).
- **Creditezi suma salvată de tine.** Suma din eveniment o folosești doar ca să verifici:

```java
if (!t.getAmount().isEqualTo(r.amount())) {
  t.markAmountMismatch(r);  // alertă, review
  return;                   // NU creditezi
}
```

- **Dacă top-up-ul chiar nu există,** returnezi 2xx și logezi o alertă. Un 500 face PSP-ul să reîncerce la nesfârșit.

---

## 16. N+1 la extras

**Before**

```java
for (Wallet w :
     wallets.findByOwnerId(ownerId)) {
  for (Transfer t :
       transfers.findByFromWalletId(w.getId())) {
    Wallet to = wallets
        .findById(t.getToWalletId()).get();
    ...
  }
}
```

**De ce.** Faci 1 query pentru wallet-uri, plus 1 pe wallet pentru transferuri, plus **1 pe fiecare transfer** pentru destinatar. Un client cu 2 wallet-uri și 5000 de transferuri generează 5003 query-uri pentru un singur extras. Aici e N+1 cu query-uri explicite, nu cu lazy loading, dar efectul e același.

**After:** un singur query, cu proiecție direct în DTO.

```java
@Query("""
  select new com.acme.StatementLineDto(
    t.id, t.createdAt,
    case when t.fromWalletId = :w
         then -t.amount else t.amount end,
    t.currency)
  from Transfer t
  where (t.fromWalletId = :w
         or t.toWalletId = :w)
    and (t.createdAt < :ts
         or (t.createdAt = :ts and t.id < :id))
  order by t.createdAt desc, t.id desc
  """)
List<StatementLineDto> page(
    UUID w, Instant ts, UUID id, Limit limit);
```

Ai nevoie de indecși pe `(from_wallet_id, created_at, id)` și pe `(to_wallet_id, created_at, id)`. La volum mare, `UNION ALL` între cele două ramuri dă un plan mai bun decât `OR`.

---

## 17. Extras nepaginat, incomplet, care expune date

**Before:** același cod ca la punctul 16.

**De ce.**

- **Nu e paginat.** Un client vechi încarcă tot istoricul în memorie: timeout sau OOM.
- **E incomplet.** Apar doar transferurile **trimise**. Cele primite și top-up-urile lipsesc, deci extrasul nu se reconciliază cu soldul.
- **Expune date.** `to.getOwnerId()` dă identificatorul intern al **altui** client.

**After**

- **Paginare keyset** (query-ul de la punctul 16). Prima pagină pornește de la `ts = acum`, iar paginile următoare primesc un cursor opac format din `createdAt` și `id`.
- **Toate mișcările din wallet:** intrări, ieșiri, top-up-uri. Cel mai curat e un ledger (o tabelă de înregistrări per wallet), astfel încât extrasul să fie un singur `SELECT` pe ea.
- **Pentru contraparte,** un nume afișabil sau un identificator mascat, nu un id intern.

```java
public record StatementLineDto(
    UUID id, Instant at,
    BigDecimal signedAmount,
    Currency currency) {}

public record CursorPage<T>(
    List<T> items, String nextCursor) {}
```

---

## 18. Entități returnate direct

**Before**

```java
public Transfer transfer(...)
public Wallet get(...)
public TopUp topUp(...)
```

**De ce.**

- Expui câmpuri interne: `ownerId`, `pspReference`, statusuri interne.
- Contractul API e legat de schema bazei de date.
- Serializarea poate declanșa lazy loading (`LazyInitializationException` sau query-uri ascunse prin open-in-view).
- Relațiile bidirecționale pot da recursie infinită în Jackson.

**After**

```java
public record WalletResponse(
    UUID id, BigDecimal balance,
    String currency) {

  static WalletResponse of(Wallet w) {
    return new WalletResponse(
        w.getId(), w.getBalance(),
        w.getCurrency().getCurrencyCode());
  }
}
```

Pune și `spring.jpa.open-in-view=false`, ca orice acces lazy din afara service-ului să se vadă imediat la testare.

---

## 19. Excepții transformate în 500

**Before**

```java
throw new IllegalStateException(
    "Insufficient funds");             // → 500
wallets.findById(id).orElseThrow();    // → 500
wallets.findById(...).get();           // → 500
```

**De ce.** Un 500 înseamnă „eroare la server”, deci clienții reîncearcă (și cu idempotența ratată, retry-urile produc dubluri), alertele pornesc degeaba, iar adevăratele erori se pierd în zgomot. Un client nu poate distinge „fonduri insuficiente” de „baza de date e jos”.

**After:** excepții de domeniu și răspunsuri ProblemDetail (RFC 9457).

```java
@RestControllerAdvice
class ApiErrors {

  @ExceptionHandler(
      InsufficientFundsException.class)
  ProblemDetail funds(
      InsufficientFundsException e) {
    var p = ProblemDetail.forStatusAndDetail(
        HttpStatus.UNPROCESSABLE_ENTITY,
        "Fonduri insuficiente");
    p.setType(URI.create(
        "https://api.example.com/errors/"
        + "insufficient-funds"));
    return p;
  }

  @ExceptionHandler(WalletNotFound.class)
  ProblemDetail notFound() {
    return ProblemDetail
        .forStatus(HttpStatus.NOT_FOUND);
  }
}
```

422 sau 409 pentru fonduri insuficiente sunt amândouă defensabile. Important e să fie un 4xx stabil și documentat, cu un `type` pe care clientul îl poate trata programatic.

---

## 20. Ratele pierd sau adaugă bani

**Before**

```java
BigDecimal each = total.divide(
    BigDecimal.valueOf(n), 2,
    RoundingMode.HALF_UP);
return Collections.nCopies(n, each);
```

**De ce.** Rezultate reale:

| Total | Rate | Sumă | Diferență |
| --- | --- | --- | --- |
| 100,00 | 33,33 × 3 | 99,99 | −0,01 |
| 200,00 | 66,67 × 3 | 200,01 | +0,01 |

Ori pierde firma, ori plătește clientul în plus. Pe milioane de planuri de rate, diferențele contează și oricum ies la reconciliere. În plus, `n = 0` aruncă `ArithmeticException`, iar `n < 0` aruncă `IllegalArgumentException` din `nCopies`.

**After:** împarți în unități minore și distribui restul. Ratele adunate dau exact totalul.

```java
public List<BigDecimal> installments(
    BigDecimal total, int n) {
  if (n <= 0) {
    throw new IllegalArgumentException(
        "n must be > 0");
  }
  long minor = total
      .setScale(2, RoundingMode.UNNECESSARY)
      .movePointRight(2)
      .longValueExact();
  long base = minor / n;
  long rest = minor % n;

  List<BigDecimal> out = new ArrayList<>(n);
  for (int i = 0; i < n; i++) {
    long v = base + (i < rest ? 1 : 0);
    out.add(BigDecimal.valueOf(v, 2));
  }
  return List.copyOf(out);
}
// 100,00 → [33.34, 33.33, 33.33]
// 200,00 → [66.67, 66.67, 66.66]
```

Rezultatele de mai sus au fost verificate prin rulare. Pe ce rată merge restul (primele sau ultima) e o decizie de business. Numărul de zecimale vine din monedă (`Currency.getDefaultFractionDigits()`), nu e fixat la 2.

---

## 21. Comision: `HashMap` static și `new BigDecimal(double)`

**Before**

```java
private static final Map<BigDecimal,
    BigDecimal> FEES = new HashMap<>();

public BigDecimal fee(BigDecimal amount) {
  return FEES.computeIfAbsent(amount,
      a -> a.multiply(new BigDecimal(0.015)));
}
```

**De ce.** Aici sunt patru probleme:

1. **Nu e thread-safe.** Un `HashMap` partajat de toate thread-urile care servesc request-uri pierde intrări și își poate corupe structura internă la scrieri concurente.
2. **Memoria crește fără limită.** Fiecare sumă distinctă devine o cheie nouă. Memoria crește până când pod-ul e `OOMKilled`. Iar cache-ul e oricum inutil: o înmulțire costă mai puțin decât calculul hash-ului.
3. **`new BigDecimal(0.015)`** construiește o valoare din `double`:

   ```
   new BigDecimal(0.015)
   = 0.01499999999999999944488848768742172978818416595458984375

   100 × asta
   = 1.49999999999999994448884876874217297881841659545898437500
   ```

   Comisionul iese puțin sub cel corect, cu peste 50 de zecimale, fără nicio rotunjire. Rezultatele au fost verificate prin rulare.
4. **Cheile `BigDecimal` cu scale diferit** (`100` și `100.00`) nu sunt egale prin `equals`, deci aceeași sumă ocupă două intrări.

**After**

```java
private static final BigDecimal FEE_RATE =
    new BigDecimal("0.015");

public BigDecimal fee(BigDecimal amount) {
  return amount.multiply(FEE_RATE)
      .setScale(2, RoundingMode.HALF_EVEN);
}
// 199.99 → 3.00
```

Ce trebuie reținut:

- Constanta se construiește **din String**, niciodată din `double`.
- Rotunjirea se face **o singură dată, la final**, după o regulă documentată (HALF_EVEN sau HALF_UP e o decizie de business).
- Dacă ai nevoie real de un cache: Caffeine cu `maximumSize` și cheie normalizată (`stripTrailingZeros()`).

---

## 22. Job: fără prag, pe 3 instanțe, nelimitat

Rezolvat împreună cu punctul 10:

- **Prag de vârstă:** 15 minute.
- **Lease plus `SKIP LOCKED`:** cele 3 instanțe nu procesează aceleași rânduri.
- **Loturi de câte 100** rânduri, nu `findByStatus` pe tot tabelul.
- **`fixedDelay` în loc de `fixedRate`:** o rulare lentă nu se suprapune cu următoarea.

---

## 23. `status` ca `String`, fără `@Version`

**Before**

```java
private String status; // PENDING, SUCCEEDED
t.setStatus("SUCCEEDED");
```

**De ce.** O greșeală de tipar (`"SUCCEDED"`) compilează. Nu există o listă de stări valide, iar orice cod poate sări din orice stare în oricare alta. Fără `@Version`, scrierile concurente se suprascriu în tăcere.

**After**

```java
public enum TopUpStatus {
  PENDING, SUCCEEDED, FAILED
}

@Enumerated(EnumType.STRING)
@Column(nullable = false, length = 16)
private TopUpStatus status;

@Version
private long version;

public void succeed(String pspRef) {
  if (status != TopUpStatus.PENDING) {
    throw new IllegalTransitionException(
        id, status, TopUpStatus.SUCCEEDED);
  }
  status = TopUpStatus.SUCCEEDED;
  pspReference = pspRef;
}
```

Folosește `EnumType.STRING`, nu `ORDINAL`: dacă reordonezi valorile din enum, datele existente își schimbă sensul.

---

## 24. `equals/hashCode` pe `balance`

**Before**

```java
public boolean equals(Object o) {
  return o instanceof Wallet w
      && Objects.equals(id, w.id)
      && Objects.equals(balance, w.balance);
}
public int hashCode() {
  return Objects.hash(id, balance);
}
```

**De ce.**

- **`balance` e mutabil.** Un wallet pus într-un `HashSet` devine „invizibil” după primul credit, pentru că hash-ul s-a schimbat.
- **Înainte de persist, `id` e `null`.** Două wallet-uri noi cu sold 0 sunt deci **egale**, iar un `Set` păstrează doar unul.
- **`id` se schimbă la persist,** deci hash-ul se schimbă și el.
- **`BigDecimal.equals` ține cont de scale.**

**After**

```java
@Override
public boolean equals(Object o) {
  if (this == o) return true;
  return o instanceof Wallet w
      && getId() != null
      && getId().equals(w.getId());
}

@Override
public int hashCode() {
  return Wallet.class.hashCode();
}
```

**De ce un hashCode constant** (întrebarea rămasă deschisă): rămâne același înainte și după persist, deci obiectul poate fi găsit în set tot timpul. Ce pierzi: toate wallet-urile ajung în același bucket, deci căutarea devine O(n) în seturi mari. E acceptabil, pentru că nu ții mii de entități într-un `Set`.

**De ce `getId()`, nu `w.id`:** la un proxy Hibernate, câmpurile nu sunt inițializate, deci `w.id` e `null`. Getter-ul inițializează proxy-ul.

Alternativa e un UUID generat în constructor. Atunci id-ul nu se schimbă niciodată și un `hashCode` normal pe id e corect.

---

## 25–26. Repository în controller, field injection

**Before**

```java
@Autowired WalletService service;
@Autowired WalletRepository wallets;
```

**After**

```java
@RestController
@RequiredArgsConstructor
public class WalletController {
  private final WalletService service;
}
```

- **Repository-ul în controller ocolește service-ul,** deci și regulile de autorizare și de business puse acolo.
- **Constructor injection:** câmpuri `final`, dependențe obligatorii verificate la pornire, dependențe circulare vizibile imediat. În testele unitare folosești `new WalletService(...)` cu mock-uri. `@Autowired` apare doar în testele de integrare.

---

## Codul final: transferul

Toate fix-urile de mai sus, puse împreună:

```java
@Service
@RequiredArgsConstructor
public class TransferService {

  private final WalletRepository wallets;
  private final TransferRepository transfers;
  private final OutboxRepository outbox;
  private final Clock clock;

  @Transactional   // (1) pe metoda publică
  public TransferResult transfer(
      String ownerId, String key,
      TransferRequest req) {

    // (4) invarianți de domeniu
    if (req.fromWalletId()
           .equals(req.toWalletId())) {
      throw new SameWalletException();
    }
    Money amount = req.amount().toMoney();

    // (5) cheia de idempotență, prima
    Transfer t = Transfer.processing(
        ownerId, key, req, clock.instant());
    if (transfers.insertProcessing(t) == 0) {
      return replay(ownerId, key, t);
    }

    // (12) lock-uri în ordinea id-urilor
    Pair p = lockInOrder(
        req.fromWalletId(), req.toWalletId());

    // (2) doar din wallet-ul tău
    if (!p.from().ownedBy(ownerId)) {
      throw new WalletNotFound();
    }

    // (14) monedă și sold verificate
    p.from().debit(amount);
    p.to().credit(amount);

    transfers.markDone(t.getId());

    // (11) outbox în aceeași tranzacție
    outbox.save(OutboxEvent.of(
        "TransferCompleted", t.getId(),
        json(TransferCompletedV1.of(t))));

    return TransferResult.of(t);  // (18) DTO
  }
}
```

`PROCESSING` nu e niciodată vizibil din afară: rândul e inserat și marcat `DONE` în aceeași tranzacție. Rolul inserării timpurii e doar să rezerve cheia înainte de mișcarea banilor.

## Codul final: top-up, webhook și reconciliere

Trei căi aduc rezultatul: răspunsul sincron (punctul 7), webhook-ul (punctele 8–9) și reconcilierea (punctul 10). Toate se termină în același loc:

```java
@Service
@RequiredArgsConstructor
class TopUpSettlement {

  private final TopUpRepository topUps;
  private final WalletRepository wallets;

  @Transactional
  public void succeed(long id, PspResult r) {
    TopUp t = topUps.findByIdForUpdate(id)
        .orElseThrow();
    if (t.getStatus() != PENDING) {
      return;          // deja aplicat
    }
    if (!t.getAmount().isEqualTo(r.amount())) {
      t.markAmountMismatch(r);   // alertă
      return;
    }
    t.succeed(r.reference());
    wallets.findByIdForUpdate(t.getWalletId())
        .orElseThrow()
        .credit(t.getAmount()); // suma noastră
  }

  @Transactional
  public void fail(long id, PspResult r) {
    TopUp t = topUps.findByIdForUpdate(id)
        .orElseThrow();
    if (t.getStatus() == PENDING) {
      t.fail(r.reason());
    }
  }
}
```

Lock-ul pe rândul `TopUp` serializează cele trei căi. Prima găsește `PENDING` și creditează, iar celelalte găsesc `SUCCEEDED` și ies. Așa wallet-ul e creditat **o singură dată**, oricâte webhook-uri, retry-uri sau rulări ale jobului ar veni.

---

## Rezumatul de interviu, în 60 de secunde

> „Primele lucruri pe care le-aș opri la review sunt blockerele de bani și securitate:
>
> - `@Transactional` pe `doTransfer` e ignorat din cauza self-invocation, deci nu am nici lock-uri, nici atomicitate.
> - Transferul nu verifică al cui e wallet-ul sursă și acceptă sume negative, deci se pot fura bani.
> - Idempotența e check-then-act, fără `UNIQUE`.
> - Numărul cardului trece prin URL și ajunge în log.
> - Apelul la PSP ține tranzacția deschisă, fără timeout.
> - Webhook-ul nu verifică semnătura și nu e idempotent.
> - Jobul marchează ca eșuate plăți care s-ar putea să fi fost încasate.
>
> Apoi problemele de corectitudine: deadlock din ordinea lock-urilor, lost update la top-up, dual write cu Kafka, moneda lipsă, rotunjirea la rate și comisionul calculat din `double`. La final cele de design: DTO-uri, ProblemDetail, paginare keyset, constructor injection.”
