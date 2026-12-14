# Rundă Zitec: live coding

Dec 14, 2026 · @Tudor

Șase probleme practice, din zona plăților. Răspunsurile nu sunt incluse. Alegi o problemă, îmi spui abordarea și codul (pe telefon pot fi și pseudocod plus semnăturile importante), iar evaluarea vine în chat.

**Context:** Java 21, Spring Boot 3. Unde nu se spune altfel, soluția e în memorie, fără bază de date.

**Cum lucrezi (30–45 de minute pe problemă, ca la interviu):**

- **Întâi întrebările.** Pune întrebări de clarificare înainte de cod: ce intră, ce iese, care sunt cazurile limită, volumul de date, concurența. Intervievatorul notează ce întrebi.
- **Spune abordarea înainte să scrii.** Una sau două propoziții, cu complexitatea.
- **Bani:** `BigDecimal` sau unități minore, niciodată `double`. Moneda face parte din sumă.
- **Teste:** cel puțin cazul fericit și două cazuri limită. Pentru cod concurent, un test cu mai multe thread-uri.
- **Gândește cu voce tare.** Un compromis spus explicit („aici aleg X, pentru că…”) valorează mai mult decât un cod perfect scris în tăcere.

---

## P1. Rapoarte pe tranzacții, cu streams

```java
enum Type { CREDIT, DEBIT }
enum Status { COMPLETED, PENDING, FAILED }

record Transaction(
    String id,
    String accountId,
    String merchant,     // null la transferuri
    BigDecimal amount,   // mereu > 0
    String currency,     // "RON", "EUR"
    Type type,
    Status status,
    Instant createdAt) {}
```

Implementează, folosind streams:

**a)** Soldul fiecărui cont, pe fiecare monedă. Se iau în calcul doar tranzacțiile `COMPLETED`; `CREDIT` adaugă, `DEBIT` scade.

```java
Map<String, Map<String, BigDecimal>>
    balances(List<Transaction> txs)
```

**b)** Primii `n` comercianți după volumul plăților (`DEBIT`, `COMPLETED`) într-o monedă dată. La egalitate, ordinea e alfabetică.

```java
List<String> topMerchants(
    List<Transaction> txs,
    String currency, int n)
```

**c)** Volumul pe zi într-o monedă, cu zilele în ordine cronologică. Ziua se calculează în fusul orar `Europe/Bucharest`.

```java
SortedMap<LocalDate, BigDecimal> dailyVolume(
    List<Transaction> txs,
    String currency, ZoneId zone)
```

**d)** Posibile încasări duble: același cont, același comerciant, aceeași sumă și monedă, la cel mult 2 minute distanță. Returnezi perechile de id-uri.

```java
List<List<String>> suspectedDuplicates(
    List<Transaction> txs)
```

---

## P2. Procesare idempotentă, concurentă

```java
public interface PaymentGateway {
  // lent: 200–2000 ms; uneori aruncă
  // GatewayTimeoutException
  PaymentResult execute(PaymentCommand cmd);
}

public record PaymentCommand(
    String accountId,
    BigDecimal amount,
    String currency) {}

public final class IdempotentPaymentService {

  public PaymentResult process(
      String idempotencyKey,
      PaymentCommand cmd) {
    // de implementat
  }
}
```

**Cerințe:**

1. Aceeași cheie trimisă de mai multe ori, una după alta: gateway-ul e apelat **o singură dată**, iar apelurile următoare primesc rezultatul salvat.
2. 100 de thread-uri trimit **simultan** aceeași cheie: gateway-ul e apelat exact o dată și toate primesc același rezultat.
3. Aceeași cheie cu altă comandă: arunci `IdempotencyConflictException`.
4. Dacă gateway-ul aruncă `GatewayTimeoutException`, un apel ulterior cu aceeași cheie **poate** reîncerca.
5. Chei diferite nu se blochează una pe alta.
6. Intrările expiră după 24 de ore. Ceasul se injectează.
7. Scrie testul pentru cerința 2.

**Bonus:** serviciul rulează în 3 instanțe în Kubernetes. Mai funcționează? Ce schimbi?

---

## P3. Validare IBAN

Implementează validarea unui IBAN și returnează **motivul** când e invalid, nu doar `false`.

```java
sealed interface IbanCheck
    permits Valid, Invalid {}
record Valid(String normalized)
    implements IbanCheck {}
record Invalid(String reason)
    implements IbanCheck {}

IbanCheck validate(String input)
```

**Regulile:**

1. Elimini spațiile și treci totul la majuscule.
2. Primele 2 caractere sunt codul țării, următoarele 2 sunt cifre de control.
3. Lungimea depinde de țară: RO = 24, DE = 22, GB = 22 (o hartă mică e suficientă).
4. Muți primele 4 caractere la final.
5. Înlocuiești fiecare literă cu un număr: A = 10, B = 11, …, Z = 35.
6. Numărul obținut, modulo 97, trebuie să fie **1**.

**Date de test:**

```
RO49 AAAA 1B31 0075 9384 0000   valid
RO49 AAAA 1B31 0075 9384 0001   invalid
DE89 3704 0044 0532 0130 00     valid
GB82 WEST 1234 5698 7654 32     valid
```

Numărul de la pasul 5 poate avea peste 30 de cifre, deci nu încape într-un `long`. Ai două variante: `BigInteger` sau calculul restului cifră cu cifră. Spune care și de ce.

**Varianta scurtă, dacă intervievatorul o preferă:** algoritmul Luhn pentru numere de card (`4111 1111 1111 1111` e valid).

---

## P4. Retry: întâi de mână, apoi cu Resilience4j

Ai un client către PSP:

```java
@Component
@RequiredArgsConstructor
public class PspClient {

  private final RestClient http;

  public ChargeResponse charge(
      ChargeRequest req) {
    return http.post()
        .uri("/v1/charges")
        .header("Idempotency-Key",
            req.idempotencyKey())
        .body(req)
        .retrieve()
        .body(ChargeResponse.class);
  }
}
```

PSP-ul are probleme intermitente: timeout-uri, `503`, `429` cu header `Retry-After`, conexiuni închise.

### Partea A: un retry generic, fără biblioteci

```java
<T> T withRetry(
    Supplier<T> call,
    RetryPolicy policy)
```

**Cerințe:**

- Numărul maxim de încercări e configurabil (de exemplu 3).
- Backoff exponențial cu **jitter**: 200 ms, 400 ms, 800 ms, plus un factor aleator. Întârzierea are o limită maximă.
- Reîncerci doar erorile tranzitorii. `RetryPolicy` decide ce e tranzitoriu.
- Dacă toate încercările eșuează, arunci ultima excepție, cu celelalte atașate ca `suppressed`.
- Sleep-ul și sursa de aleatoriu se pot injecta, ca testele să nu aștepte și să fie deterministe.
- Thread-ul întrerupt (`InterruptedException`) e tratat corect.

### Partea B: aceeași protecție cu Resilience4j

Pe `PspClient.charge`, cu `resilience4j-spring-boot3`:

**Retry:**

- 3 încercări în total, backoff exponențial cu jitter;
- **se reîncearcă:** timeout, `503`, `429`, conexiune închisă;
- **nu se reîncearcă:** `400`, `401`, `402`, `409`, `422`, card refuzat;
- aceeași cheie de idempotență la fiecare încercare.

**Circuit breaker:**

- se deschide la peste **50%** erori într-o fereastră de **20** de apeluri, după minimum 10 apeluri;
- un apel mai lent de **3 s** contează ca apel lent; peste 50% apeluri lente deschid și ele circuitul;
- stă deschis **30 s**, apoi trece în half-open cu **5** apeluri de probă;
- erorile `4xx` de business **nu** contează ca eșecuri.

**Fallback** când circuitul e deschis: plata **nu** e declarată eșuată și nici reușită. Alege un comportament corect pentru bani și explică de ce.

Livrezi configurația (YAML sau programatic) și adnotările sau decoratorii. Spune în ce ordine se aplică retry-ul și circuit breaker-ul și ce s-ar schimba dacă ordinea ar fi inversă.

### Partea C: testele

Cu WireMock sau cu un fake:

1. PSP-ul răspunde `503`, `503`, `200`: apelul reușește, iar serverul a primit exact 3 request-uri cu **aceeași** cheie de idempotență.
2. PSP-ul răspunde `422`: exact 1 request, fără retry.
3. PSP-ul răspunde continuu `500`: circuitul se deschide, iar apelurile următoare eșuează imediat (`CallNotPermittedException`), **fără** să mai ajungă la server.

---

## P5. Cel mai bun curs FX, în paralel

```java
public interface FxProvider {
  String name();
  // blocant: 50–2000 ms; uneori aruncă
  BigDecimal rate(Currency from, Currency to);
}

public record BestRate(
    String provider,
    BigDecimal rate,
    Instant at) {}

public final class FxAggregator {
  public FxAggregator(
      List<FxProvider> providers,
      Clock clock) { ... }

  public BestRate best(
      Currency from, Currency to) {
    // de implementat
  }
}
```

**Cerințe:**

1. Apelezi toți furnizorii (3) **în paralel**.
2. Fiecare furnizor are un timeout de **300 ms**, iar întregul apel are un termen de **500 ms**.
3. „Cel mai bun” curs înseamnă cele mai multe unități din `to` pentru o unitate din `from`.
4. Un furnizor care eșuează sau depășește timpul e ignorat și logat.
5. Dacă **niciun** furnizor nu răspunde, returnezi ultimul curs bun din cache, dacă e mai nou de 60 de secunde. Altfel arunci `NoRateAvailableException`.
6. Nu folosești `ForkJoinPool.commonPool()` pentru apelurile blocante. Spune ce executor alegi și de ce (inclusiv dacă ai alege virtual threads).
7. Scrie un test cu furnizori falși: unul rapid, unul lent, unul care aruncă.

---

## P6. Transfer între conturi, în memorie (recapitulare)

Aceeași problemă ca C1 din simulator, ca încălzire de 15 minute:

```java
void transfer(String fromId, String toId,
              BigDecimal amount)
```

Cerințele: thread-safe, fără deadlock, sold insuficient respins, `from == to` respins, sumă ≤ 0 respinsă. Pentru verificare, un test cu 16 thread-uri care fac transferuri aleatorii: la final, suma tuturor soldurilor e neschimbată și niciun sold nu e negativ.

---

**Ordinea recomandată:** P2 → P4 → P1 → P5 → P3 → P6. P2 și P4 sunt cele mai apropiate de ce ar întreba un proiect de plăți și acoperă concurența și reziliența.
