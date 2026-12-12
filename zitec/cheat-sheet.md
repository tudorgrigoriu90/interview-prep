# Cheat sheet tehnic: Java backend pentru plăți

Dec 12, 2026 · @Tudor

Recapitulare rapidă a temelor tehnice din `interview-sheet.md`, `course.md` și simulatorul Zitec, fiecare cu cod. Fără reglementări și fără leadership. Pentru fiecare temă: regulile de reținut, apoi codul. Codul e scris pentru Java 21, Spring Boot 3 și PostgreSQL.

**Cuprins**

1. Java core: HashMap, imutabilitate, excepții, feature-uri moderne
2. Bani: `BigDecimal`, tipul `Money`, alocarea în rate
3. Concurență în JVM: transfer fără deadlock, unelte, teste
4. Virtual threads și memoria JVM
5. Rate limiter: token bucket
6. Tranzacții și blocare în baza de date
7. Capcanele `@Transactional`
8. JPA: problema N+1
9. Migrări fără downtime
10. Idempotency: API și consumatori
11. Mașina de stări a plății, webhook-uri, PENDING
12. Outbox și Kafka
13. Saga orchestrată
14. Ledger cu dublă înregistrare
15. Reziliență: timeout, retry, circuit breaker, bulkhead
16. Mai multe PSP-uri: adaptori și failover
17. Securitatea API-ului
18. Antifraudă pe fereastră glisantă
19. Reconciliere
20. Testare
21. Spring Boot în Kubernetes
22. Observabilitate
23. Code review: metoda greșită și varianta corectă

---

## 1. Java core

### HashMap și contractul equals/hashCode

- `hashCode()` alege bucket-ul (`index = hash & (n - 1)`, după amestecarea `h ^ (h >>> 16)`), iar `equals()` alege intrarea din bucket.
- Coliziuni: listă; peste 8 noduri într-un bucket (și tabel ≥ 64) devine arbore roșu-negru. Redimensionare ×2 la 75% ocupare.
- Obiecte egale ⇒ același `hashCode`. Cheile trebuie să fie imutabile.
- `BigDecimal` ca cheie: `2.0` și `2.00` sunt chei diferite (`equals` compară și scala).
- Sub concurență: `ConcurrentHashMap` cu operații atomice (`merge`, `compute`, `computeIfAbsent`), nu check-then-act.

```java
// Cheie mutabilă: intrarea devine de negăsit
class Key { String id; Key(String id) { this.id = id; }
    @Override public boolean equals(Object o) { return o instanceof Key k && k.id.equals(id); }
    @Override public int hashCode() { return id.hashCode(); } }

Map<Key, String> map = new HashMap<>();
Key k = new Key("A");
map.put(k, "valoare");
k.id = "B";                 // hashCode se schimbă după inserare
map.get(k);                 // null: caută în alt bucket
map.size();                 // 1: intrarea există, dar nu mai poate fi găsită

// Corect: cheie imutabilă
record AccountId(String value) {}

// Concurență: numărare atomică
ConcurrentHashMap<String, Integer> attempts = new ConcurrentHashMap<>();
attempts.merge(cardToken, 1, Integer::sum);                       // atomic
attempts.computeIfAbsent(merchantId, id -> loadLimits(id));       // se calculează o singură dată per cheie
```

Entități JPA: `hashCode` pe ID-ul generat se schimbă după `persist`. Varianta uzuală:

```java
@Entity
class Payment {
    @Id @GeneratedValue UUID id;
    @Override public boolean equals(Object o) {
        return this == o || (o instanceof Payment p && id != null && id.equals(p.id));
    }
    @Override public int hashCode() { return getClass().hashCode(); }   // constant, deci stabil după persist
}
```

### Imutabilitate

- `final` pe clasă și câmpuri, fără setteri, validare în constructor, copii defensive pentru tot ce e mutabil.
- `record` e imutabil doar superficial: o listă primită rămâne aceeași referință.
- `Collections.unmodifiableList(list)` e o vedere peste listă, nu o copie. `List.copyOf` face copie nemodificabilă.

```java
public record Order(UUID id, List<OrderLine> lines, Money total) {
    public Order {                                   // constructor compact
        Objects.requireNonNull(id);
        lines = List.copyOf(lines);                  // copie + nemodificabilă; aruncă la null
        if (lines.isEmpty()) throw new IllegalArgumentException("order without lines");
    }
}
// order.lines().add(x)  → UnsupportedOperationException
// lista apelantului modificată ulterior → nu afectează Order
```

### Excepții și erori în API

- Checked: condiții recuperabile pe care apelantul le poate trata. Unchecked: erori de programare și condiții pe care apelantul direct nu le poate repara. În Spring, convenția e unchecked.
- `@Transactional` face rollback implicit doar la unchecked și `Error`.
- Excepții de domeniu separate de cele tehnice; excepțiile bibliotecilor externe se traduc la graniță (în adaptor).
- Un singur `@RestControllerAdvice` care întoarce `ProblemDetail` (RFC 9457) cu un cod stabil.

```java
public class InsufficientFundsException extends RuntimeException {
    public InsufficientFundsException(UUID accountId) { super("Insufficient funds on " + accountId); }
}

@RestControllerAdvice
class ApiErrors {
    private static final Logger log = LoggerFactory.getLogger(ApiErrors.class);

    @ExceptionHandler(InsufficientFundsException.class)
    ProblemDetail insufficientFunds(InsufficientFundsException e) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, "Insufficient funds");
        pd.setType(URI.create("https://api.example.com/errors/insufficient-funds"));
        pd.setProperty("code", "INSUFFICIENT_FUNDS");
        return pd;
    }

    @ExceptionHandler(Exception.class)
    ProblemDetail unexpected(Exception e) {
        log.error("Unhandled error", e);                    // stack trace doar în log, cu correlationId din MDC
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
        pd.setProperty("code", "INTERNAL_ERROR");           // fără detalii interne către client
        return pd;
    }
}
```

### Feature-uri Java moderne folosite efectiv

```java
// sealed + record patterns + switch exhaustiv (Java 21)
sealed interface PspResult permits Approved, Declined, Unknown {}
record Approved(String reference) implements PspResult {}
record Declined(String reason) implements PspResult {}
record Unknown(String reference) implements PspResult {}      // timeout: rezultat necunoscut

PaymentStatus next = switch (result) {
    case Approved a        -> PaymentStatus.AUTHORIZED;
    case Declined(var why) -> PaymentStatus.FAILED;
    case Unknown u         -> PaymentStatus.PENDING;          // compilatorul cere toate cazurile
};

// text block
String sql = """
    SELECT id, status FROM payment
    WHERE status = 'PENDING' AND created_at < now() - interval '2 minutes'
    """;

// Optional: doar ca tip de retur; orElseThrow, nu get()
Payment p = payments.findById(id).orElseThrow(() -> new PaymentNotFoundException(id));

// streams pentru transformări în memorie
Map<String, Long> totalPerCurrency = payments.stream()
    .collect(Collectors.groupingBy(Payment::currency, Collectors.summingLong(Payment::amountMinor)));
```

---

## 2. Bani

- `BigDecimal` sau `long` în unități minore (bani, cenți). Niciodată `double` sau `float`.
- `new BigDecimal("0.10")` sau `BigDecimal.valueOf(0.1)`; niciodată `new BigDecimal(0.1)`.
- Comparare cu `compareTo`, nu `equals`. Împărțirea cere `RoundingMode`, altfel `ArithmeticException` la rezultate periodice.
- Moneda face parte din valoare; precizia diferă (RON, EUR: 2 zecimale; JPY: 0).
- Rotunjirea e o regulă de business (HALF_EVEN sau HALF_UP). Calculele intermediare cu precizie mare, rotunjire o singură dată.
- În baza de date: `NUMERIC(19,4)` sau `BIGINT` în unități minore. În JSON: string sau întreg în unități minore.

```java
public record Money(BigDecimal amount, Currency currency) {
    public Money {
        Objects.requireNonNull(amount); Objects.requireNonNull(currency);
        // aruncă ArithmeticException dacă suma are mai multe zecimale decât moneda
        amount = amount.setScale(currency.getDefaultFractionDigits(), RoundingMode.UNNECESSARY);
    }
    public static Money of(String amount, String currency) {
        return new Money(new BigDecimal(amount), Currency.getInstance(currency));
    }
    public Money plus(Money o) { sameCurrency(o); return new Money(amount.add(o.amount), currency); }
    public Money minus(Money o) { sameCurrency(o); return new Money(amount.subtract(o.amount), currency); }
    public boolean isGreaterThan(Money o) { sameCurrency(o); return amount.compareTo(o.amount) > 0; }
    public long toMinorUnits() { return amount.movePointRight(currency.getDefaultFractionDigits()).longValueExact(); }
    private void sameCurrency(Money o) {
        if (!currency.equals(o.currency)) throw new IllegalArgumentException("currency mismatch");
    }

    /** Împarte suma în n părți fără pierderi: restul merge, câte o unitate, la primele părți. */
    public List<Money> allocate(int n) {
        if (n <= 0) throw new IllegalArgumentException("n must be positive");
        int digits = currency.getDefaultFractionDigits();
        long total = toMinorUnits();                  // 100,00 RON → 10000
        long base = total / n, remainder = total % n;  // 3333, rest 1
        List<Money> parts = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            long part = base + (i < remainder ? 1 : 0);
            parts.add(new Money(BigDecimal.valueOf(part, digits), currency));
        }
        return parts;                                  // 33,34 + 33,33 + 33,33 = 100,00
    }
}

// Comision procentual: precizie mare, rotunjire o dată, la final
BigDecimal fee = amount.multiply(new BigDecimal("0.0175")).setScale(2, RoundingMode.HALF_EVEN);

// Capcane
new BigDecimal("2.0").equals(new BigDecimal("2.00"));         // false
new BigDecimal("2.0").compareTo(new BigDecimal("2.00")) == 0;  // true
BigDecimal.ONE.divide(new BigDecimal("3"));                    // ArithmeticException
BigDecimal.ONE.divide(new BigDecimal("3"), 2, RoundingMode.HALF_EVEN); // 0.33
```

Test pe invariant (orice sumă, orice număr de rate):

```java
@ParameterizedTest
@CsvSource({"100.00,3", "0.01,7", "999999.99,12", "10.00,1"})
void allocationKeepsTotal(String amount, int n) {
    Money m = Money.of(amount, "RON");
    Money sum = m.allocate(n).stream().reduce(Money.of("0", "RON"), Money::plus);
    assertThat(sum).isEqualTo(m);
}
```

---

## 3. Concurență în JVM

- Trei probleme: atomicitate (check-then-act, `i++`), vizibilitate, ordonare. Java Memory Model le rezolvă prin relații happens-before (lock/unlock, `volatile`, `start`/`join`, câmpuri `final`).
- Deadlock: patru condiții (excludere mutuală, hold-and-wait, fără preempțiune, așteptare circulară). În practică rupi așteptarea circulară: lock-urile se iau mereu în aceeași ordine globală.
- Lock-urile din JVM nu trec dincolo de o instanță. Cu mai multe replici: constrângeri și lock-uri în baza de date (secțiunea 6).

### Transfer thread-safe, fără deadlock

```java
public final class InMemoryBank {
    private final Map<Long, Account> accounts = new ConcurrentHashMap<>();

    public void transfer(long fromId, long toId, long amountMinor) {
        if (amountMinor <= 0) throw new IllegalArgumentException("amount must be positive");
        if (fromId == toId) throw new IllegalArgumentException("same account");
        Account from = get(fromId), to = get(toId);

        // ordine globală după id: elimină așteptarea circulară
        Account first = fromId < toId ? from : to;
        Account second = fromId < toId ? to : from;

        first.lock.lock();
        try {
            second.lock.lock();
            try {
                if (from.balance < amountMinor) throw new InsufficientFundsException(fromId);
                from.balance -= amountMinor;            // verificare + modificare sub ambele lock-uri
                to.balance += amountMinor;
            } finally {
                second.lock.unlock();
            }
        } finally {
            first.lock.unlock();
        }
    }

    public long totalBalance() {                          // doar pentru teste, cu sistemul oprit
        return accounts.values().stream().mapToLong(a -> a.balance).sum();
    }

    private Account get(long id) {
        Account a = accounts.get(id);
        if (a == null) throw new IllegalArgumentException("unknown account " + id);
        return a;
    }

    static final class Account {
        final long id;
        final ReentrantLock lock = new ReentrantLock();
        long balance;                                     // protejat de lock
        Account(long id, long balance) { this.id = id; this.balance = balance; }
    }
}
```

Varianta cu `tryLock`, când preferi să renunți în loc să aștepți la nesfârșit:

```java
if (first.lock.tryLock(100, TimeUnit.MILLISECONDS)) {
    try {
        if (second.lock.tryLock(100, TimeUnit.MILLISECONDS)) {
            try { /* transfer */ } finally { second.lock.unlock(); }
        } else throw new RetryLaterException();
    } finally { first.lock.unlock(); }
} else throw new RetryLaterException();
```

### Testul de concurență

```java
@Test
void concurrentTransfersKeepTotalAndNeverGoNegative() throws Exception {
    InMemoryBank bank = bankWith(10, 1_000);              // 10 conturi × 1.000
    long before = bank.totalBalance();
    int threads = 16, opsPerThread = 10_000;
    ExecutorService pool = Executors.newFixedThreadPool(threads);
    CountDownLatch start = new CountDownLatch(1);
    List<Future<?>> futures = new ArrayList<>();

    for (int t = 0; t < threads; t++) {
        futures.add(pool.submit(() -> {
            start.await();                                // toate pornesc simultan
            ThreadLocalRandom r = ThreadLocalRandom.current();
            for (int i = 0; i < opsPerThread; i++) {
                long from = r.nextLong(10), to = (from + 1 + r.nextLong(9)) % 10;
                try { bank.transfer(from, to, 1 + r.nextLong(50)); }
                catch (InsufficientFundsException ignored) { }
            }
            return null;
        }));
    }
    start.countDown();
    for (Future<?> f : futures) f.get(30, TimeUnit.SECONDS);   // propagă excepțiile; un deadlock dă timeout
    pool.shutdown();

    assertThat(bank.totalBalance()).isEqualTo(before);
}
```

### Unelte, pe scurt

```java
volatile boolean running = true;                  // vizibilitate, nu atomicitate

AtomicLong counter = new AtomicLong();
counter.incrementAndGet();                        // atomic, lock-free (CAS)
LongAdder hits = new LongAdder(); hits.increment(); // mai bun la contenție mare

Semaphore pspPermits = new Semaphore(20);         // maxim 20 de apeluri simultane
pspPermits.acquire();
try { psp.call(); } finally { pspPermits.release(); }

// CompletableFuture cu executor propriu, timeout și fallback
CompletableFuture<Score> score = CompletableFuture
    .supplyAsync(() -> scoring.score(application), ioExecutor)
    .orTimeout(2, TimeUnit.SECONDS)
    .exceptionally(e -> Score.manualReview());

CompletableFuture<Kyc> kyc = CompletableFuture.supplyAsync(() -> kycProvider.check(customer), ioExecutor);
Decision d = score.thenCombine(kyc, Decision::of).join();

// ThreadPoolExecutor mărginit: coadă limitată + politică de respingere explicită
ExecutorService pool = new ThreadPoolExecutor(
    8, 32, 60, TimeUnit.SECONDS,
    new ArrayBlockingQueue<>(1_000),
    Thread.ofPlatform().name("psp-", 0).factory(),
    new ThreadPoolExecutor.CallerRunsPolicy());   // backpressure în loc de coadă nelimitată

// ThreadLocal în pool-uri: întotdeauna remove()
try { CONTEXT.set(ctx); handle(); } finally { CONTEXT.remove(); }
```

---

## 4. Virtual threads și memoria JVM

### Virtual threads

- Rulează pe câteva carrier threads; la I/O blocant se demontează, iar stiva se parchează în heap. Cresc capacitatea pentru I/O, nu viteza și nu ajută la CPU.
- Nu se pun în pool. Limitezi resursele partajate explicit (`Semaphore`, pool-ul de conexiuni).
- Pinning în Java 21: blocare în interiorul `synchronized` sau a unui apel nativ. Rezolvat pentru `synchronized` în JDK 24 (JEP 491). Diagnostic: `-Djdk.tracePinnedThreads=full` sau evenimentul JFR `jdk.VirtualThreadPinned`.

```yaml
# Spring Boot 3.2+: Tomcat, @Async, executorii de task-uri pe virtual threads
spring:
  threads:
    virtual:
      enabled: true
```

```java
try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
    Semaphore dbPermits = new Semaphore(20);                 // aliniat cu maximumPoolSize din Hikari
    List<Future<Result>> results = requests.stream()
        .map(r -> executor.submit(() -> {
            dbPermits.acquire();
            try { return process(r); } finally { dbPermits.release(); }
        }))
        .toList();
    for (Future<Result> f : results) handle(f.get());
}   // close() așteaptă terminarea tuturor task-urilor

// pinning în Java 21: lock explicit în loc de synchronized în jurul I/O
private final ReentrantLock lock = new ReentrantLock();
void refresh() {
    lock.lock();
    try { cache = client.fetch(); } finally { lock.unlock(); }
}
```

### Memoria JVM și OutOfMemoryError

- Leak: nivelul heap-ului *după* GC urcă în timp. Dinții de fierăstrău sunt normali.
- Tipul erorii spune unde să cauți: `Java heap space`, `Metaspace`, `unable to create native thread`, `Direct buffer memory`.
- În container: heap + metaspace + stive + memorie directă + code cache > limită ⇒ OOMKilled (exit 137), fără `OutOfMemoryError` în log.
- Cauze tipice: cache fără limită, colecții statice, listener-i neînregistrați, `ThreadLocal` neșters, sesiuni Hibernate lungi.

```bash
# Flag-uri pentru container
JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75 -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/dumps -XX:+ExitOnOutOfMemoryError"
```

```bash
jcmd <pid> GC.class_histogram | head -30          # ce clase ocupă heap-ul
jcmd <pid> GC.heap_dump /dumps/heap.hprof          # dump pentru Eclipse MAT (dominator tree, path to GC roots)
jcmd <pid> Thread.print                            # thread dump (blocaje, deadlock-uri)
jcmd <pid> JFR.start duration=120s filename=/dumps/rec.jfr   # alocări, GC, lock-uri
jcmd <pid> VM.native_memory summary                # necesită -XX:NativeMemoryTracking=summary
```

```java
// Cauza clasică și remedierea: cache nelimitat → cache cu limită și expirare (Caffeine)
private static final Map<String, Rate> RATES = new HashMap<>();        // crește la infinit

private final Cache<String, Rate> rates = Caffeine.newBuilder()
    .maximumSize(10_000)
    .expireAfterWrite(Duration.ofMinutes(10))
    .recordStats()
    .build();
Rate r = rates.get(pair, this::loadRate);
```

---

## 5. Rate limiter: token bucket

- Găleată cu capacitatea C, reumplută cu R jetoane pe secundă. Cerere: consumă un jeton sau e respinsă (429 + `Retry-After`).
- Reumplere leneșă, calculată din timpul scurs: `tokens = min(C, tokens + Δt × R)`. Fără thread de fundal.
- Ceas monoton (`System.nanoTime()`), injectat pentru teste deterministe.
- Distribuit: Redis + script Lua atomic sau Bucket4j cu backend distribuit.
- Comparație: fereastră fixă (simplă, rafale la graniță), fereastră glisantă (precisă, mai scumpă), token bucket (rafale controlate), leaky bucket (debit constant).

```java
public final class TokenBucketRateLimiter {
    private final long capacity;
    private final double tokensPerNano;
    private final LongSupplier nanoClock;
    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();   // în producție: cache cu expirare

    public TokenBucketRateLimiter(long capacity, long tokensPerSecond, LongSupplier nanoClock) {
        if (capacity <= 0 || tokensPerSecond <= 0) throw new IllegalArgumentException();
        this.capacity = capacity;
        this.tokensPerNano = tokensPerSecond / 1_000_000_000.0;
        this.nanoClock = nanoClock;
    }

    public boolean tryAcquire(String clientId) {
        Bucket b = buckets.computeIfAbsent(clientId, id -> new Bucket(capacity, nanoClock.getAsLong()));
        b.lock.lock();                                    // lock per client, nu global
        try {
            long now = nanoClock.getAsLong();
            b.tokens = Math.min(capacity, b.tokens + (now - b.lastRefillNanos) * tokensPerNano);
            b.lastRefillNanos = now;
            if (b.tokens >= 1) { b.tokens -= 1; return true; }
            return false;
        } finally {
            b.lock.unlock();
        }
    }

    private static final class Bucket {
        final ReentrantLock lock = new ReentrantLock();
        double tokens;
        long lastRefillNanos;
        Bucket(double tokens, long now) { this.tokens = tokens; this.lastRefillNanos = now; }
    }
}
```

```java
@Test
void refillsOverTimeWithoutSleeping() {
    AtomicLong now = new AtomicLong(0);
    var limiter = new TokenBucketRateLimiter(5, 5, now::get);

    for (int i = 0; i < 5; i++) assertThat(limiter.tryAcquire("c1")).isTrue();   // rafala inițială
    assertThat(limiter.tryAcquire("c1")).isFalse();                              // găleată goală
    assertThat(limiter.tryAcquire("c2")).isTrue();                               // alt client, altă găleată

    now.addAndGet(200_000_000);                                                  // +200 ms = 1 jeton
    assertThat(limiter.tryAcquire("c1")).isTrue();
    assertThat(limiter.tryAcquire("c1")).isFalse();
}
```

```java
// Filtru HTTP care aplică limita
@Component
class RateLimitFilter extends OncePerRequestFilter {
    private final TokenBucketRateLimiter limiter = new TokenBucketRateLimiter(20, 10, System::nanoTime);

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        String client = Optional.ofNullable(req.getHeader("X-Client-Id")).orElse(req.getRemoteAddr());
        if (!limiter.tryAcquire(client)) {
            res.setStatus(429);
            res.setHeader("Retry-After", "1");
            return;
        }
        chain.doFilter(req, res);
    }
}
```

---

## 6. Tranzacții și blocare în baza de date

- Anomalii: dirty read, non-repeatable read, phantom, **lost update** (două tranzacții citesc aceeași valoare și o suprascriu), **write skew** (fiecare verifică o regulă pe date modificate de cealaltă).
- PostgreSQL: implicit READ COMMITTED. REPEATABLE READ = snapshot isolation, previne lost update prin abort. SERIALIZABLE (SSI) prinde și write skew. La SQLSTATE `40001` (serializare) sau `40P01` (deadlock), aplicația reîncearcă toată tranzacția.
- Trei soluții pentru sold și stoc: update atomic condiționat, blocare pesimistă (`FOR UPDATE`, în ordine fixă), blocare optimistă (`@Version` + retry).
- Tranzacții scurte: niciun apel HTTP extern în timp ce ții lock-uri. `lock_timeout` ca plasă de siguranță.

```sql
-- Lost update: ambele citesc 100, ambele scriu 40. Greșit:
SELECT balance FROM account WHERE id = 1;           -- 100, calcul în Java
UPDATE account SET balance = 40 WHERE id = 1;

-- 1. Update atomic condiționat (și pentru „ultimul produs din stoc”)
UPDATE account SET balance = balance - 60 WHERE id = 1 AND balance >= 60;   -- 0 rânduri ⇒ fonduri insuficiente
UPDATE stock   SET quantity = quantity - 1 WHERE sku = 'X' AND quantity >= 1;

-- 2. Blocare pesimistă, conturile în ordinea id-urilor (fără deadlock)
BEGIN;
SET LOCAL lock_timeout = '3s';
SELECT id, balance FROM account WHERE id IN (1, 2) ORDER BY id FOR UPDATE;
-- verifică soldul, scrie înregistrările în ledger, actualizează soldurile
COMMIT;

-- Cozi de lucru între mai multe instanțe: fiecare instanță ia alte rânduri
SELECT id FROM payment WHERE status = 'PENDING' ORDER BY created_at LIMIT 50 FOR UPDATE SKIP LOCKED;
```

```java
public interface AccountRepository extends JpaRepository<Account, Long> {

    @Modifying
    @Query("update Account a set a.balance = a.balance - :amount where a.id = :id and a.balance >= :amount")
    int debitIfEnough(@Param("id") long id, @Param("amount") BigDecimal amount);

    @Lock(LockModeType.PESSIMISTIC_WRITE)                    // SELECT ... FOR UPDATE
    @Query("select a from Account a where a.id in :ids order by a.id")
    List<Account> lockInIdOrder(@Param("ids") Collection<Long> ids);
}

@Entity
class Account {
    @Id Long id;
    BigDecimal balance;
    @Version long version;                                   // UPDATE ... WHERE id = ? AND version = ?
}

@Service
class TransferService {
    @Transactional
    public void transfer(long fromId, long toId, BigDecimal amount) {
        List<Account> locked = accounts.lockInIdOrder(List.of(fromId, toId));
        Account from = locked.stream().filter(a -> a.id == fromId).findFirst().orElseThrow();
        Account to   = locked.stream().filter(a -> a.id == toId).findFirst().orElseThrow();
        if (from.balance.compareTo(amount) < 0) throw new InsufficientFundsException(fromId);
        from.balance = from.balance.subtract(amount);
        to.balance = to.balance.add(amount);
        // + înregistrările în ledger și evenimentul în outbox, în aceeași tranzacție
    }
}
```

Retry pentru conflicte optimiste, serializare sau deadlock. Retry-ul învelește **toată** tranzacția, deci stă în afara ei:

```java
@Service
class TransferFacade {
    private final TransactionTemplate tx;
    private final TransferService transfers;

    public void transfer(long from, long to, BigDecimal amount) {
        for (int attempt = 1; ; attempt++) {
            try {
                tx.executeWithoutResult(s -> transfers.doTransfer(from, to, amount));
                return;
            } catch (OptimisticLockingFailureException | PessimisticLockingFailureException e) {
                // PessimisticLockingFailureException acoperă și 40001 (serializare) și 40P01 (deadlock)
                if (attempt == 3) throw e;
                sleepQuietly(Duration.ofMillis(20L * (1L << attempt) + ThreadLocalRandom.current().nextLong(20)));
            }
        }
    }
}

// Izolare explicită, unde e nevoie
@Transactional(isolation = Isolation.SERIALIZABLE)
public void bookIfSlotFree(...) { ... }                      // write skew: doi medici de gardă care ies amândoi
```

---

## 7. Capcanele `@Transactional`

- Funcționează prin proxy: apelul din aceeași clasă (`this.metoda()`) ocolește proxy-ul, deci nu există tranzacție.
- Metodele `private` și `final` nu sunt interceptate.
- Rollback implicit doar la `RuntimeException` și `Error`. Pentru checked: `rollbackFor`.
- O metodă internă cu `REQUIRED` care aruncă marchează toată tranzacția rollback-only. Dacă prinzi excepția în exterior, la commit primești `UnexpectedRollbackException`.
- `REQUIRES_NEW` deschide o tranzacție separată (de exemplu un audit care trebuie să rămână și la rollback). Ocupă încă o conexiune din pool.

```java
@Service
class PaymentService {
    public void process(Payment p) {
        this.save(p);                         // GREȘIT: apel intern, proxy ocolit, fără tranzacție
    }
    @Transactional
    public void save(Payment p) { ... }
}

// Corect: metoda tranzacțională în alt bean (sau TransactionTemplate)
@Service
class PaymentProcessor {
    private final PaymentWriter writer;       // writer.save(p) trece prin proxy
    public void process(Payment p) { writer.save(p); }
}

@Transactional(rollbackFor = Exception.class)          // rollback și la excepții checked
public void importFile(Path file) throws IOException { ... }

@Service
class AuditService {
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void recordAttempt(UUID paymentId, String outcome) { ... }   // rămâne salvat chiar dacă apelantul face rollback
}

// Capcana rollback-only
@Transactional
public void outer() {
    try {
        inner.validateAndSave();               // @Transactional(REQUIRED), aruncă RuntimeException
    } catch (RuntimeException e) {
        log.warn("ignored", e);                // tranzacția e deja marcată rollback-only
    }
}                                              // la ieșire: UnexpectedRollbackException

@Transactional(readOnly = true)                // citiri: fără flush, optimizări în Hibernate și driver
public List<PaymentView> history(UUID accountId) { ... }
```

---

## 8. JPA: problema N+1

- O interogare pentru părinți, apoi câte una pentru asocierea lazy a fiecărui părinte.
- Detectare: log SQL în dezvoltare, statistici Hibernate, teste care numără interogările, APM și `pg_stat_statements` în producție.
- Soluții: `JOIN FETCH` sau `@EntityGraph` pe cazul de utilizare; batch fetching (merge cu paginarea); proiecții DTO pentru citiri.
- Fetch join pe colecție + paginare ⇒ Hibernate paginează în memorie (avertismentul HHH90003004). Soluția: întâi paginezi ID-urile.
- `@ManyToOne` e EAGER implicit: marchează-l LAZY. `spring.jpa.open-in-view: false`.

```java
@Entity
class Customer {
    @Id Long id;
    String name;
    @OneToMany(mappedBy = "customer")
    @BatchSize(size = 50)                                  // sau global: hibernate.default_batch_fetch_size
    List<Order> orders;
}

@Entity
class Order {
    @Id Long id;
    @ManyToOne(fetch = FetchType.LAZY)                     // implicit ar fi EAGER
    Customer customer;
}

// N+1: 1 interogare pentru clienți + N pentru comenzi
customers.findAll().forEach(c -> c.getOrders().size());

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    @Query("select c from Customer c join fetch c.orders where c.status = :status")   // o singură interogare
    List<Customer> findWithOrders(@Param("status") Status status);

    @EntityGraph(attributePaths = "orders")
    List<Customer> findByStatus(Status status);

    // proiecție DTO: fără entități gestionate
    @Query("""
        select new com.example.CustomerSummary(c.id, c.name, count(o))
        from Customer c left join c.orders o
        group by c.id, c.name""")
    List<CustomerSummary> summaries();

    // paginare corectă: întâi ID-urile, apoi entitățile cu fetch join
    @Query("select c.id from Customer c where c.status = :status")
    Page<Long> findIds(@Param("status") Status status, Pageable pageable);

    @Query("select c from Customer c join fetch c.orders where c.id in :ids")
    List<Customer> findWithOrdersByIds(@Param("ids") Collection<Long> ids);
}

record CustomerSummary(Long id, String name, long orderCount) {}
```

```yaml
spring:
  jpa:
    open-in-view: false
    properties:
      hibernate:
        default_batch_fetch_size: 50
        generate_statistics: true        # doar în teste sau la investigații
```

```java
// Test care prinde regresia
@Test
void listingCustomersUsesAtMostTwoQueries() {
    Statistics stats = emf.unwrap(SessionFactory.class).getStatistics();
    stats.clear();
    customerService.listWithOrders();
    assertThat(stats.getPrepareStatementCount()).isLessThanOrEqualTo(2);
}
```

---

## 9. Migrări fără downtime

- La rolling deploy rulează simultan versiunea veche și cea nouă pe aceeași schemă. Fiecare pas trebuie să fie compatibil cu versiunea anterioară.
- Expand and contract: adaugi, scrii în ambele, faci backfill, muți citirile, ștergi vechiul. Fiecare pas e alt release.
- Backfill în loturi mici, cu commit per lot. `CREATE INDEX CONCURRENTLY`. Constrângeri `NOT VALID` + `VALIDATE`. `lock_timeout` scurt.

```sql
-- R1 (expand) V10__add_amount_minor.sql: instantaneu, coloană nullable fără default
SET lock_timeout = '3s';
ALTER TABLE payment ADD COLUMN amount_minor BIGINT;
-- codul din R1 scrie în amount ȘI în amount_minor

-- Backfill: job care rulează repetat până întoarce 0 rânduri
UPDATE payment SET amount_minor = (amount * 100)::bigint
WHERE id IN (SELECT id FROM payment WHERE amount_minor IS NULL ORDER BY id LIMIT 10000);

-- Index fără blocarea scrierilor (nu poate rula într-o tranzacție;
-- în Flyway: executeInTransaction=false pentru scriptul ăsta)
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_payment_amount_minor ON payment (amount_minor);

-- NOT NULL fără scanare sub lock exclusiv
ALTER TABLE payment ADD CONSTRAINT payment_amount_minor_nn CHECK (amount_minor IS NOT NULL) NOT VALID;
ALTER TABLE payment VALIDATE CONSTRAINT payment_amount_minor_nn;   -- scanare fără să blocheze scrierile
ALTER TABLE payment ALTER COLUMN amount_minor SET NOT NULL;        -- PostgreSQL 12+ folosește constrângerea validată

-- R2: codul citește din amount_minor (scrie încă în ambele)
-- R3 (contract), după ce nicio instanță veche nu mai rulează:
ALTER TABLE payment DROP COLUMN amount;
```

```java
// R1: scriere dublă în entitate
@Entity
class Payment {
    @Deprecated BigDecimal amount;          // coloana veche, ștearsă în R3
    Long amountMinor;

    void setAmount(Money m) {
        this.amount = m.amount();
        this.amountMinor = m.toMinorUnits();
    }
}
```

---

## 10. Idempotency

### În API

- Clientul generează cheia (UUID) per intenție de plată și o trimite în `Idempotency-Key`. Aceeași cheie ⇒ același rezultat.
- Unicitatea e garantată de baza de date (cheie primară sau `UNIQUE`), nu de un „verific, apoi inserez”.
- Stări: IN_PROGRESS, COMPLETED. Se salvează hash-ul cererii și răspunsul.
- Retry cu aceeași cheie: COMPLETED ⇒ răspunsul salvat; IN_PROGRESS ⇒ 409; alt hash ⇒ 422.
- Apelul extern se face în afara tranzacției, cu o cheie derivată trimisă și la PSP.

```sql
CREATE TABLE idempotency_key (
    merchant_id   UUID        NOT NULL,
    key           VARCHAR(64) NOT NULL,
    request_hash  CHAR(64)    NOT NULL,
    status        VARCHAR(16) NOT NULL,          -- IN_PROGRESS, COMPLETED
    payment_id    UUID,
    response_code INT,
    response_body JSONB,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (merchant_id, key)
);
```

```java
@RestController
class PaymentController {
    @PostMapping("/payments")
    ResponseEntity<PaymentResponse> create(@RequestHeader("Idempotency-Key") @NotBlank @Size(max = 64) String key,
                                           @Valid @RequestBody CreatePayment req,
                                           @AuthenticationPrincipal Jwt jwt) {
        StoredResponse r = paymentService.create(merchantId(jwt), key, req);
        return ResponseEntity.status(r.status()).body(r.body());
    }
}

@Service
class PaymentService {
    public StoredResponse create(UUID merchantId, String key, CreatePayment req) {
        String hash = sha256(canonicalJson(req));

        // Faza 1: rezervă cheia și creează plata PENDING (tranzacție scurtă)
        Reservation r = tx.execute(s -> {
            int inserted = jdbc.update("""
                INSERT INTO idempotency_key (merchant_id, key, request_hash, status)
                VALUES (?, ?, ?, 'IN_PROGRESS')
                ON CONFLICT (merchant_id, key) DO NOTHING""", merchantId, key, hash);
            if (inserted == 0) return Reservation.existing(keys.find(merchantId, key));
            Payment p = payments.save(Payment.pending(merchantId, req));
            jdbc.update("UPDATE idempotency_key SET payment_id = ? WHERE merchant_id = ? AND key = ?",
                        p.getId(), merchantId, key);
            return Reservation.fresh(p);
        });

        if (!r.fresh()) {
            IdempotencyRecord rec = r.existing();
            if (!rec.requestHash().equals(hash)) throw new IdempotencyKeyReusedException();   // 422
            if (rec.status() == COMPLETED) return rec.storedResponse();                       // același răspuns
            throw new RequestInProgressException();                                           // 409
        }

        // Faza 2: apelul extern, în afara tranzacției, cu cheie derivată
        PspResult result = psp.authorize(r.payment(), "pay-" + r.payment().getId());
        // timeout ⇒ excepție: plata rămâne PENDING, cheia IN_PROGRESS; un job le rezolvă (secțiunea 11)

        // Faza 3: rezultatul și răspunsul salvat (tranzacție scurtă)
        return tx.execute(s -> {
            Payment p = payments.applyResult(r.payment().getId(), result);
            StoredResponse resp = StoredResponse.created(PaymentResponse.from(p));
            jdbc.update("""
                UPDATE idempotency_key SET status = 'COMPLETED', response_code = ?, response_body = ?::jsonb
                WHERE merchant_id = ? AND key = ?""", resp.status(), json(resp.body()), merchantId, key);
            return resp;
        });
    }
}
```

De ce `ON CONFLICT DO NOTHING` e corect la cereri simultane: a doua inserare așteaptă commit-ul primei (indexul unic), apoi întoarce 0 rânduri. Niciun moment în care ambele cred că sunt primele.

### În consumatori (idempotent receiver)

- Livrare at-least-once ⇒ duplicate. ID-ul evenimentului se înregistrează **în aceeași tranzacție** cu efectul.
- Offset-ul se confirmă după procesare. Dacă procesarea pică, mesajul vine din nou.

```sql
CREATE TABLE processed_event (
    consumer     VARCHAR(64) NOT NULL,
    event_id     UUID        NOT NULL,
    processed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (consumer, event_id)
);
```

```java
@Component
class LedgerConsumer {
    @KafkaListener(topics = "payment-events", groupId = "ledger")
    @Transactional
    public void on(PaymentCaptured e) {
        int fresh = jdbc.update("""
            INSERT INTO processed_event (consumer, event_id) VALUES ('ledger', ?)
            ON CONFLICT DO NOTHING""", e.eventId());
        if (fresh == 0) return;                      // duplicat: deja procesat, offset-ul se confirmă normal
        ledger.postCapture(e);                       // efectul, în aceeași tranzacție cu înregistrarea
    }
}
```

---

## 11. Mașina de stări a plății, webhook-uri, PENDING

- Timeout la PSP ⇒ rezultat necunoscut, nu eșec. Plata rămâne PENDING.
- Ieșirea din PENDING: webhook semnat, interogarea statusului la PSP după referința ta, reconciliere zilnică.
- Tranziții explicite; orice tranziție e un `UPDATE` condiționat pe starea curentă, deci webhook-ul și job-ul nu se calcă pe picioare.
- Webhook: verifici semnătura pe corpul brut, deduplici după ID-ul evenimentului, răspunzi repede cu 2xx, procesezi idempotent. Ordinea de sosire nu e garantată.

```java
public enum PaymentStatus {
    CREATED, PENDING, AUTHORIZED, CAPTURED, SETTLED, FAILED, VOIDED, REFUNDED, DISPUTED;

    private static final Map<PaymentStatus, Set<PaymentStatus>> NEXT = new EnumMap<>(PaymentStatus.class);
    static {
        NEXT.put(CREATED,    EnumSet.of(PENDING, FAILED));
        NEXT.put(PENDING,    EnumSet.of(AUTHORIZED, FAILED));
        NEXT.put(AUTHORIZED, EnumSet.of(CAPTURED, VOIDED));
        NEXT.put(CAPTURED,   EnumSet.of(SETTLED, REFUNDED, DISPUTED));
        NEXT.put(SETTLED,    EnumSet.of(REFUNDED, DISPUTED));
    }

    public boolean canMoveTo(PaymentStatus next) {
        return NEXT.getOrDefault(this, Set.of()).contains(next);
    }
}

public interface PaymentRepository extends JpaRepository<Payment, UUID> {
    @Modifying
    @Query("update Payment p set p.status = :to, p.updatedAt = CURRENT_TIMESTAMP where p.id = :id and p.status = :from")
    int transition(@Param("id") UUID id, @Param("from") PaymentStatus from, @Param("to") PaymentStatus to);
}

@Service
class PaymentStateService {
    @Transactional
    public boolean move(UUID id, PaymentStatus from, PaymentStatus to, String source) {
        if (!from.canMoveTo(to)) throw new IllegalStateTransitionException(from, to);
        boolean moved = payments.transition(id, from, to) == 1;     // 0 ⇒ altcineva a schimbat deja starea
        if (moved) history.save(new StatusChange(id, from, to, source, Instant.now()));   // audit
        return moved;
    }
}
```

```java
@RestController
class PspWebhookController {
    @PostMapping("/webhooks/psp")
    ResponseEntity<Void> receive(@RequestBody byte[] rawBody,
                                 @RequestHeader("X-Signature") String signature,
                                 @RequestHeader("X-Timestamp") long timestamp) throws GeneralSecurityException, IOException {
        if (Math.abs(Instant.now().getEpochSecond() - timestamp) > 300) return ResponseEntity.status(400).build(); // replay
        if (!validSignature(timestamp + "." + new String(rawBody, StandardCharsets.UTF_8), signature, secret))
            return ResponseEntity.status(401).build();

        PspEvent event = json.readValue(rawBody, PspEvent.class);
        webhookService.handle(event);          // dedup pe event.id() + tranziție condiționată, idempotent
        return ResponseEntity.ok().build();    // repede: PSP-ul reîncearcă la non-2xx
    }

    static boolean validSignature(String signedPayload, String signatureHex, byte[] secret) throws GeneralSecurityException {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret, "HmacSHA256"));
        byte[] expected = mac.doFinal(signedPayload.getBytes(StandardCharsets.UTF_8));
        return MessageDigest.isEqual(expected, HexFormat.of().parseHex(signatureHex));   // comparație în timp constant
    }
}
```

```java
// Job care rezolvă plățile blocate în PENDING (mai multe instanțe: SKIP LOCKED sau ShedLock)
@Scheduled(fixedDelay = 60_000)
public void resolvePending() {
    List<Payment> stale = payments.findPendingOlderThan(Instant.now().minus(Duration.ofMinutes(2)), PageRequest.of(0, 100));
    for (Payment p : stale) {
        PspStatus s = psp.getStatus("pay-" + p.getId());          // după referința TA, nu a PSP-ului
        switch (s) {
            case AUTHORIZED -> state.move(p.getId(), PENDING, AUTHORIZED, "reconcile-job");
            case DECLINED, NOT_FOUND -> state.move(p.getId(), PENDING, FAILED, "reconcile-job");
            case IN_PROGRESS -> { }                                  // încă necunoscut, încercăm din nou
        }
    }
    paymentMetrics.stalePending(stale.size());                      // gauge, alertă peste prag (secțiunea 22)
}
```

---

## 12. Outbox și Kafka

- Dual write: salvarea în DB și trimiterea în Kafka sunt două sisteme; una poate reuși fără cealaltă. Outbox: evenimentul se scrie în tabelă în aceeași tranzacție cu schimbarea, iar un relay îl publică.
- Relay-ul e at-least-once, deci consumatorii deduplică (secțiunea 10).
- Producător: `acks=all`, idempotence activat, `min.insync.replicas=2` cu replicare 3. Cheia = ID-ul agregatului (ordinea e garantată doar în partiție).
- Consumator: offset după procesare, retry cu backoff, apoi dead-letter topic. Alertă pe lag și pe volumul din DLT.
- Kafka: log persistent, replay, ordine pe partiție, volum mare, mai mulți consumatori independenți. RabbitMQ: routing flexibil, cozi de task-uri, confirmare per mesaj, prioritate și TTL per mesaj.

```sql
CREATE TABLE outbox (
    id            BIGSERIAL PRIMARY KEY,
    event_id      UUID        NOT NULL UNIQUE,
    aggregate_id  VARCHAR(64) NOT NULL,          -- cheia Kafka
    type          VARCHAR(64) NOT NULL,
    payload       JSONB       NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    published_at  TIMESTAMPTZ
);
CREATE INDEX idx_outbox_unpublished ON outbox (id) WHERE published_at IS NULL;
```

```java
@Transactional
public void capture(UUID paymentId) {
    state.move(paymentId, AUTHORIZED, CAPTURED, "api");
    outbox.save(OutboxEvent.of(UUID.randomUUID(), paymentId.toString(), "PaymentCaptured",
                               json.write(PaymentCaptured.from(paymentId))));      // aceeași tranzacție
}

@Component
class OutboxRelay {
    @Scheduled(fixedDelay = 500)
    @Transactional
    public void publish() {
        List<OutboxRow> batch = jdbc.query("""
            SELECT id, aggregate_id, payload FROM outbox
            WHERE published_at IS NULL
            ORDER BY id LIMIT 100
            FOR UPDATE SKIP LOCKED""", OutboxRow.MAPPER);
        for (OutboxRow r : batch) {
            kafka.send("payment-events", r.aggregateId(), r.payload()).join();     // așteaptă confirmarea brokerului
            jdbc.update("UPDATE outbox SET published_at = now() WHERE id = ?", r.id());
        }
        // cădere între send și update ⇒ republicare la următoarea rulare ⇒ consumatorii deduplică
    }
}
// Alternativa fără polling: Debezium (CDC) citește tabela outbox din WAL.
```

```yaml
spring:
  kafka:
    producer:
      acks: all
      properties:
        enable.idempotence: true
        delivery.timeout.ms: 120000
    consumer:
      enable-auto-commit: false
      auto-offset-reset: earliest
    listener:
      ack-mode: record              # offset confirmat după fiecare mesaj procesat
```

```java
@Bean
DefaultErrorHandler kafkaErrorHandler(KafkaTemplate<Object, Object> template) {
    var recoverer = new DeadLetterPublishingRecoverer(template);       // publică în <topic>.DLT
    var backOff = new ExponentialBackOffWithMaxRetries(4);
    backOff.setInitialInterval(500);
    backOff.setMultiplier(2.0);
    var handler = new DefaultErrorHandler(recoverer, backOff);
    handler.addNotRetryableExceptions(InvalidEventException.class);    // mesaj otrăvit: direct în DLT
    return handler;                                                    // Spring Boot îl leagă de listener-i
}
```

```java
// RabbitMQ, pentru comparație: confirmare manuală, respingere fără requeue ⇒ dead-letter exchange
@RabbitListener(queues = "notifications", ackMode = "MANUAL")
public void onMessage(Notification n, Channel channel, @Header(AmqpHeaders.DELIVERY_TAG) long tag) throws IOException {
    try {
        sender.send(n);
        channel.basicAck(tag, false);
    } catch (Exception e) {
        channel.basicNack(tag, false, false);
    }
}
```

---

## 13. Saga orchestrată

- Pași externi care pot eșua oricând, fără tranzacție distribuită. Orchestratorul persistă starea după fiecare pas și reia de la ultimul pas confirmat.
- Fiecare pas cu efect are o compensare. Pașii și compensările sunt idempotente (cheie derivată din ID-ul comenzii).
- Erorile de business ⇒ compensare. Erorile tranzitorii ⇒ reluare mai târziu, de la pasul salvat.
- Orchestrare: flux vizibil într-un loc, ușor de depanat. Coregrafie: evenimente între servicii, cuplare mai mică, flux greu de urmărit.

```java
public enum BnplStep {
    RECEIVED, KYC_OK, SCORING_OK, LOAN_CREATED, PAYMENT_OK, CONFIRMED, CANCELLED;
    boolean isAtLeast(BnplStep other) { return compareTo(other) >= 0; }
    boolean isFinal() { return this == CONFIRMED || this == CANCELLED; }
}

@Service
class BnplOrchestrator {
    public void run(UUID orderId) {
        BnplSaga s = sagas.load(orderId);
        while (!s.step().isFinal()) {
            BnplStep next;
            try {
                next = switch (s.step()) {
                    case RECEIVED     -> { kyc.verify(s.customerId(), key(s, "kyc")); yield KYC_OK; }
                    case KYC_OK       -> { scoring.decide(s.application(), key(s, "score")).requireApproved(); yield SCORING_OK; }
                    case SCORING_OK   -> { s.setLoanId(coreBanking.createLoan(s.loanRequest(), key(s, "loan"))); yield LOAN_CREATED; }
                    case LOAN_CREATED -> { psp.chargeDownPayment(s.downPayment(), key(s, "down")); yield PAYMENT_OK; }
                    case PAYMENT_OK   -> { shop.confirm(s.orderId(), key(s, "confirm")); yield CONFIRMED; }
                    default -> throw new IllegalStateException(s.step().name());
                };
            } catch (BusinessRejectionException e) {
                compensate(s, e.getMessage());
                return;
            }
            // erorile tranzitorii ies din metodă; un job reia sagas blocate de la pasul salvat
            s = sagas.advance(s, next);     // UPDATE ... SET step = :next WHERE order_id = ? AND step = :current
        }
    }

    private void compensate(BnplSaga s, String reason) {           // în ordine inversă
        if (s.step().isAtLeast(PAYMENT_OK))   psp.refund(s.downPayment(), key(s, "refund"));
        if (s.step().isAtLeast(LOAN_CREATED)) coreBanking.cancelLoan(s.loanId(), key(s, "cancel-loan"));
        sagas.advance(s, CANCELLED);
        shop.reject(s.orderId(), reason, key(s, "reject"));
    }

    private static String key(BnplSaga s, String step) { return s.orderId() + ":" + step; }
}
```

---

## 14. Ledger cu dublă înregistrare

- Orice mișcare de bani = tranzacție cu cel puțin două înregistrări a căror sumă e zero, per monedă.
- Append-only: fără `UPDATE`/`DELETE`. Corecție = tranzacție de stornare + tranzacție nouă.
- Soldul e derivat din înregistrări; `balance` e doar un snapshot actualizat în aceeași tranzacție și verificat periodic.
- Conturi interne: comisioane, decontare PSP, bani în tranzit.

```sql
CREATE TABLE ledger_account (
    id            UUID PRIMARY KEY,
    owner_type    VARCHAR(16) NOT NULL,          -- CUSTOMER, FEES, PSP_SETTLEMENT, IN_TRANSIT
    currency      CHAR(3)     NOT NULL,
    balance_minor BIGINT      NOT NULL DEFAULT 0  -- snapshot
);
CREATE TABLE ledger_transaction (
    id         UUID PRIMARY KEY,                   -- ID-ul operației: și cheie de idempotency
    type       VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE ledger_entry (
    id             BIGSERIAL PRIMARY KEY,
    transaction_id UUID   NOT NULL REFERENCES ledger_transaction(id),
    account_id     UUID   NOT NULL REFERENCES ledger_account(id),
    amount_minor   BIGINT NOT NULL,                -- debit negativ, credit pozitiv
    currency       CHAR(3) NOT NULL
);
REVOKE UPDATE, DELETE ON ledger_entry FROM payments_app;   -- append-only impus în baza de date
```

```java
public record Entry(UUID accountId, long amountMinor, String currency) {}

@Service
class LedgerService {
    @Transactional
    public void post(UUID txId, String type, List<Entry> entries) {
        if (entries.size() < 2) throw new IllegalArgumentException("at least two entries");
        Map<String, Long> perCurrency = entries.stream()
            .collect(Collectors.groupingBy(Entry::currency, Collectors.summingLong(Entry::amountMinor)));
        if (perCurrency.values().stream().anyMatch(sum -> sum != 0)) throw new UnbalancedTransactionException(txId);

        jdbc.update("INSERT INTO ledger_transaction (id, type) VALUES (?, ?)", txId, type);   // PK duplicat ⇒ deja înregistrat

        entries.stream().sorted(Comparator.comparing(Entry::accountId)).forEach(e -> {        // ordine fixă ⇒ fără deadlock
            jdbc.update("INSERT INTO ledger_entry (transaction_id, account_id, amount_minor, currency) VALUES (?, ?, ?, ?)",
                        txId, e.accountId(), e.amountMinor(), e.currency());
            jdbc.update("UPDATE ledger_account SET balance_minor = balance_minor + ? WHERE id = ?",
                        e.amountMinor(), e.accountId());
        });
    }
}

// Transfer Ana → Mihai, 100 lei, comision 1 leu
ledger.post(txId, "TRANSFER", List.of(
    new Entry(ana,   -10_100, "RON"),
    new Entry(mihai, +10_000, "RON"),
    new Entry(fees,     +100, "RON")));
```

```sql
-- Invarianți verificați zilnic (fiecare trebuie să întoarcă 0 rânduri)
SELECT transaction_id, currency FROM ledger_entry
GROUP BY transaction_id, currency HAVING SUM(amount_minor) <> 0;

SELECT a.id FROM ledger_account a
LEFT JOIN (SELECT account_id, SUM(amount_minor) AS total FROM ledger_entry GROUP BY account_id) e
       ON e.account_id = a.id
WHERE a.balance_minor <> COALESCE(e.total, 0);
```

---

## 15. Reziliență: timeout, retry, circuit breaker, bulkhead

- Fără protecție, o dependență lentă ocupă thread-urile și conexiunile, iar căderea se propagă în cascadă.
- Ordinea: timeout-uri explicite pe orice apel; retry doar pe erori tranzitorii, cu backoff exponențial și jitter, și doar pentru operații idempotente; circuit breaker (închis, deschis, semi-deschis); bulkhead pentru a limita concurența per dependență; fallback util.
- Ordinea implicită a aspectelor Resilience4j: `Retry` ( `CircuitBreaker` ( `RateLimiter` ( `TimeLimiter` ( `Bulkhead` (apel) ) ) ) ).
- Starea circuitului se expune prin Actuator și Micrometer; alertă când se deschide.

```java
@Bean
RestClient pspRestClient(RestClient.Builder builder) {
    var factory = new JdkClientHttpRequestFactory(
        HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build());
    factory.setReadTimeout(Duration.ofSeconds(5));                 // niciun apel nu așteaptă la nesfârșit
    return builder.baseUrl("https://api.psp.example").requestFactory(factory).build();
}
```

```yaml
resilience4j:
  circuitbreaker:
    instances:
      psp:
        sliding-window-type: COUNT_BASED
        sliding-window-size: 50
        minimum-number-of-calls: 20
        failure-rate-threshold: 50
        slow-call-duration-threshold: 2s
        slow-call-rate-threshold: 50
        wait-duration-in-open-state: 30s
        permitted-number-of-calls-in-half-open-state: 5
        ignore-exceptions:
          - com.example.psp.PaymentDeclinedException        # refuz de business, nu defect
  retry:
    instances:
      psp:
        max-attempts: 3
        wait-duration: 200ms
        enable-exponential-backoff: true
        exponential-backoff-multiplier: 2
        retry-exceptions:
          - org.springframework.web.client.ResourceAccessException   # conexiune, timeout
          - org.springframework.web.client.HttpServerErrorException  # 5xx
        ignore-exceptions:
          - com.example.psp.PaymentDeclinedException
  bulkhead:
    instances:
      psp:
        max-concurrent-calls: 50
        max-wait-duration: 0
management:
  health:
    circuitbreakers:
      enabled: true
```

```java
@Component
class PspClient {
    @Retry(name = "psp")
    @CircuitBreaker(name = "psp", fallbackMethod = "unavailable")
    @Bulkhead(name = "psp")
    public PspResult authorize(AuthorizeRequest req, String idempotencyKey) {
        return rest.post().uri("/v1/authorizations")
            .header("Idempotency-Key", idempotencyKey)                 // retry-ul e sigur doar cu cheie
            .body(req)
            .retrieve()
            .body(PspResult.class);
    }

    // fallback doar pentru circuit deschis: e sigur că cererea NU a plecat
    private PspResult unavailable(AuthorizeRequest req, String key, CallNotPermittedException e) {
        return PspResult.unavailable();
    }
}
```

---

## 16. Mai multe PSP-uri: adaptori și failover

- Domeniul vorbește cu o interfață; fiecare PSP are adaptorul lui, care traduce cereri, răspunsuri, coduri de eroare și webhook-uri.
- Rutare după reguli (monedă, țară, cost, rată de succes). Protecții separate per PSP (timeout, circuit breaker, bulkhead).
- Failover doar când e sigur că primul PSP nu a procesat plata. După timeout: întâi `status()`.

```java
public interface PaymentProvider {
    String id();
    boolean supports(PaymentRequest r);
    AuthorizationResult authorize(PaymentRequest r, String idempotencyKey);
    AuthorizationResult status(String merchantReference);
    void capture(String providerReference, Money amount, String idempotencyKey);
    void refund(String providerReference, Money amount, String idempotencyKey);
}

@Component
class StripeProvider implements PaymentProvider {
    public String id() { return "stripe"; }
    public boolean supports(PaymentRequest r) { return Set.of("EUR", "USD", "RON").contains(r.currency()); }
    public AuthorizationResult authorize(PaymentRequest r, String key) {
        try {
            return StripeMapper.toResult(stripe.createPaymentIntent(StripeMapper.toRequest(r), key));
        } catch (StripeCardException e) {
            return AuthorizationResult.declined(StripeMapper.declineCode(e));   // traducere la graniță
        }
    }
    // ...
}

@Component
class PaymentRouter {
    private final List<PaymentProvider> providers;        // ordonați după prioritate (cost, rată de succes)

    public AuthorizationResult authorize(PaymentRequest r) {
        for (PaymentProvider p : providers) {
            if (!p.supports(r)) continue;
            try {
                return p.authorize(r, r.paymentId() + ":" + p.id());
            } catch (ProviderUnreachableException | CallNotPermittedException e) {
                // conexiune refuzată sau circuit deschis: cererea sigur nu a ajuns ⇒ failover sigur
            }
            // timeout ⇒ nu prindem aici: plata rămâne PENDING și se verifică cu status()
        }
        throw new NoProviderAvailableException(r.paymentId());
    }
}
```

---

## 17. Securitatea API-ului

- Autentificare: resource server OAuth2, validare JWT (semnătură prin JWKS, `exp`, `iss`, `aud`). Între servicii: client credentials sau mTLS.
- Autorizare la nivel de obiect: resursa aparține utilizatorului? (BOLA, primul risc OWASP API). Întorci 404, nu 403, ca să nu confirmi existența.
- Validare pe toate intrările. PAN-ul nu trece prin sistem (câmpuri găzduite de PSP, tokenizare); CVV niciodată stocat; logurile fără date de card și date personale.
- Secrete în Vault sau Secrets Manager. Test automat: utilizatorul A nu vede resursa lui B.

```java
@Configuration
class SecurityConfig {
    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())                                 // API stateless, bearer token
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/actuator/health/**").permitAll()
                .requestMatchers("/webhooks/**").permitAll()              // protejate prin semnătură HMAC
                .requestMatchers(HttpMethod.POST, "/payments").hasAuthority("SCOPE_payments:write")
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
            .build();
    }
}
```

```yaml
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://auth.example.com/realms/payments   # cheile vin din JWKS-ul issuer-ului
          audiences: payments-api
```

```java
// BOLA: căutarea include proprietarul
@GetMapping("/payments/{id}")
PaymentView get(@PathVariable UUID id, @AuthenticationPrincipal Jwt jwt) {
    UUID owner = UUID.fromString(jwt.getSubject());
    return payments.findByIdAndOwnerId(id, owner)
        .map(PaymentView::from)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
}

// Validare
public record CreatePayment(
    @NotNull @Positive @Digits(integer = 12, fraction = 2) BigDecimal amount,
    @NotNull @Pattern(regexp = "[A-Z]{3}") String currency,
    @NotNull UUID sourceAccountId,
    @Size(max = 140) String description) {}

// Date sensibile: niciodată în log, nici prin toString()
public record CardDetails(String pan, String expiry) {
    @Override public String toString() { return "CardDetails[pan=" + mask(pan) + "]"; }
    static String mask(String pan) {
        return pan == null || pan.length() < 13 ? "****"
             : pan.substring(0, 6) + "*".repeat(pan.length() - 10) + pan.substring(pan.length() - 4);
    }
}

// Test de autorizare
@Test
void userCannotReadAnotherUsersPayment() throws Exception {
    mvc.perform(get("/payments/{id}", paymentOfBob)
            .with(jwt().jwt(j -> j.subject(alice.toString())).authorities(new SimpleGrantedAuthority("SCOPE_payments:read"))))
       .andExpect(status().isNotFound());
}
```

---

## 18. Antifraudă pe fereastră glisantă

- Sincron (blochezi sau ceri SCA suplimentar): Redis sorted set per card (token, nu PAN), operații atomice într-un script Lua.
- Asincron (alertă): Kafka cu cheia = tokenul cardului (aceeași partiție, deci ordonat), Kafka Streams cu fereastră glisantă.
- Fereastra fixă ratează rafalele de la granița minutelor. Decizie documentată pentru Redis indisponibil: fail-open sau fail-closed.

```lua
-- resources/lua/sliding-window.lua
-- KEYS[1] = fraud:card:{token}; ARGV[1] = acum (ms); ARGV[2] = fereastra (ms); ARGV[3] = id-ul plății
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, now - window)
redis.call('ZADD', KEYS[1], now, ARGV[3])
redis.call('PEXPIRE', KEYS[1], window)
return redis.call('ZCARD', KEYS[1])
```

```java
@Component
class VelocityCheck {
    private static final RedisScript<Long> SCRIPT =
        RedisScript.of(new ClassPathResource("lua/sliding-window.lua"), Long.class);
    private final StringRedisTemplate redis;
    private final Clock clock;

    /** true dacă plata curentă depășește 5 plăți pe același card în 60 de secunde. */
    public boolean tooManyPayments(String cardToken, UUID paymentId) {
        try {
            Long count = redis.execute(SCRIPT, List.of("fraud:card:" + cardToken),
                                       String.valueOf(clock.millis()), "60000", paymentId.toString());
            return count != null && count > 5;
        } catch (RedisConnectionFailureException e) {
            return false;            // fail-open: acceptăm și marcăm plata pentru verificare ulterioară
        }
    }
}
```

```java
// Varianta asincronă cu Kafka Streams
builder.stream("card-payments", Consumed.with(Serdes.String(), paymentSerde))      // cheie = token card
    .groupByKey()
    .windowedBy(SlidingWindows.ofTimeDifferenceWithNoGrace(Duration.ofSeconds(60)))
    .count()
    .toStream()
    .filter((window, count) -> count > 5)
    .map((window, count) -> KeyValue.pair(window.key(), new FraudAlert(window.key(), count)))
    .to("fraud-alerts", Produced.with(Serdes.String(), alertSerde));
```

---

## 19. Reconciliere

- Fișierul PSP-ului se validează (checksum, deja procesat?), se încarcă în masă într-o tabelă de staging, se normalizează și se potrivește prin `JOIN`, nu prin bucle în Java.
- Categorii: potrivite, la PSP dar nu la noi (cea mai gravă), la noi dar nu la PSP, sumă diferită, status diferit. Doar excepțiile ajung la oameni.
- Jobul e idempotent pe zi și pe fișier; decalajele de la miezul nopții se țin deschise câteva zile.

```sql
CREATE TABLE settlement_file (
    sha256      CHAR(64) PRIMARY KEY,               -- același fișier de două ori ⇒ conflict
    psp         VARCHAR(32) NOT NULL,
    settled_on  DATE NOT NULL,
    received_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE psp_settlement_staging (         -- golită (TRUNCATE) înainte de fiecare fișier
    psp_reference VARCHAR(64) NOT NULL,
    merchant_ref  UUID        NOT NULL,             -- referința NOASTRĂ trimisă la PSP
    amount_minor  BIGINT      NOT NULL,
    currency      CHAR(3)     NOT NULL,
    status        VARCHAR(16) NOT NULL,
    fee_minor     BIGINT      NOT NULL
);
```

```java
// Încărcare în masă cu COPY (pgjdbc)
public long load(Path csv, String sha256) throws Exception {
    try (Connection c = dataSource.getConnection(); Reader in = Files.newBufferedReader(csv)) {
        return c.unwrap(PGConnection.class).getCopyAPI().copyIn("""
            COPY psp_settlement_staging (psp_reference, merchant_ref, amount_minor, currency, status, fee_minor)
            FROM STDIN WITH (FORMAT csv, HEADER true)""", in);
    }
}
```

```sql
-- La PSP, dar nu la noi (bani încasați fără înregistrare internă)
SELECT s.* FROM psp_settlement_staging s
LEFT JOIN payment p ON p.id = s.merchant_ref
WHERE p.id IS NULL;

-- La noi, dar nu la PSP
SELECT p.* FROM payment p
LEFT JOIN psp_settlement_staging s ON s.merchant_ref = p.id
WHERE p.status = 'CAPTURED' AND p.captured_at >= :dayStart AND p.captured_at < :dayEnd
  AND s.merchant_ref IS NULL;

-- Sumă sau monedă diferită
SELECT p.id, p.amount_minor, s.amount_minor AS psp_amount, p.currency, s.currency AS psp_currency
FROM payment p JOIN psp_settlement_staging s ON s.merchant_ref = p.id
WHERE p.amount_minor <> s.amount_minor OR p.currency <> s.currency;

-- Potrivite ⇒ înregistrări în ledger: comision și suma decontată
INSERT INTO reconciliation_match (payment_id, psp_reference, fee_minor, file_sha256)
SELECT p.id, s.psp_reference, s.fee_minor, :file
FROM payment p JOIN psp_settlement_staging s ON s.merchant_ref = p.id
WHERE p.amount_minor = s.amount_minor AND p.currency = s.currency
ON CONFLICT (payment_id) DO NOTHING;
```

---

## 20. Testare

- Piramida: unit (logică de domeniu, rapid), integrare cu infrastructură reală (Testcontainers, nu H2), contract (între echipe), puține teste end-to-end.
- Teste specifice plăților: concurență pe sold, retry cu aceeași cheie, timeout la PSP ⇒ PENDING, webhook duplicat, autorizare pe obiect, logul fără PAN.
- PSP-ul extern se simulează cu WireMock (inclusiv întârzieri și erori).

```java
@SpringBootTest
@Testcontainers
class PaymentIdempotencyIT {
    @Container @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired PaymentService service;
    @Autowired PaymentRepository payments;

    @Test
    void sameKeyInParallelCreatesExactlyOnePayment() throws Exception {
        UUID merchant = UUID.randomUUID();
        CreatePayment req = new CreatePayment(new BigDecimal("10.00"), "RON", account, null);
        try (ExecutorService pool = Executors.newFixedThreadPool(8)) {
            List<Callable<Object>> calls = Collections.nCopies(8, () -> {
                try { return service.create(merchant, "key-1", req); }
                catch (RequestInProgressException e) { return e; }
            });
            pool.invokeAll(calls);
        }
        assertThat(payments.countByMerchantId(merchant)).isEqualTo(1);
    }
}
```

```java
// Timeout la PSP ⇒ plata rămâne PENDING, nu FAILED
@WireMockTest(httpPort = 8089)
class PspTimeoutIT {
    @Test
    void timeoutLeavesPaymentPending() {
        stubFor(post(urlEqualTo("/v1/authorizations"))
            .willReturn(aResponse().withStatus(200).withFixedDelay(10_000)));   // peste read timeout

        assertThatThrownBy(() -> service.create(merchant, "key-2", req));
        assertThat(payments.findByIdempotencyKey("key-2").getStatus()).isEqualTo(PaymentStatus.PENDING);
    }
}

// Logul nu conține PAN
@Test
void cardNumberIsNeverLogged(CapturedOutput output) {       // @ExtendWith(OutputCaptureExtension.class)
    service.payWithCard(new CardDetails("4111111111111111", "12/29"), amount);
    assertThat(output.getAll()).doesNotContain("4111111111111111");
}
```

```groovy
// Spring Cloud Contract: contractul generează teste la producător și stub-uri pentru consumatori
Contract.make {
    request {
        method POST()
        url "/payments"
        headers { contentType applicationJson(); header("Idempotency-Key", "abc-123") }
        body(amount: "10.00", currency: "RON", sourceAccountId: "7c9e6679-7425-40de-944b-e07fc1f90ae7")
    }
    response {
        status CREATED()
        headers { contentType applicationJson() }
        body(id: $(producer(regex(uuid())), consumer("0b6f1c2e-5d3a-4a8e-9f27-1c4d2e8b7a10")), status: "PENDING")
    }
}
```

---

## 21. Spring Boot în Kubernetes

- Probe: liveness (procesul e blocat ⇒ restart), readiness (poate primi trafic), startup (protejează pornirea lentă). Liveness nu verifică dependențe externe.
- Graceful shutdown: la SIGTERM pod-ul iese din readiness, termină cererile în curs, apoi se oprește. `preStop` acoperă propagarea endpoint-urilor.
- Memorie: limită = request, heap ca procent. Cel puțin 3 replici, `maxUnavailable: 0`, PodDisruptionBudget. Secrete din Vault sau Secrets Manager.

```yaml
# application.yml
server:
  shutdown: graceful
spring:
  lifecycle:
    timeout-per-shutdown-phase: 25s
management:
  endpoint:
    health:
      probes:
        enabled: true                   # /actuator/health/liveness și /readiness
      group:
        readiness:
          include: readinessState, db   # db în readiness e opțional; niciodată în liveness
  endpoints:
    web:
      exposure:
        include: health, info, prometheus
```

```yaml
# deployment.yaml (extras)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: payments
spec:
  replicas: 3
  strategy:
    rollingUpdate: { maxUnavailable: 0, maxSurge: 1 }
  template:
    spec:
      terminationGracePeriodSeconds: 40          # > preStop (10) + shutdown (25)
      containers:
        - name: payments
          image: registry.example.com/payments:1.4.2
          env:
            - name: JAVA_TOOL_OPTIONS
              value: "-XX:MaxRAMPercentage=75 -XX:+ExitOnOutOfMemoryError"
            - name: DB_PASSWORD
              valueFrom: { secretKeyRef: { name: payments-db, key: password } }   # sincronizat din Vault / Secrets Manager
          resources:
            requests: { cpu: "500m", memory: "1Gi" }
            limits:   { memory: "1Gi" }        # fără limită de CPU: evită throttling
          startupProbe:
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            periodSeconds: 5
            failureThreshold: 30               # până la 150 s pentru pornire
          livenessProbe:
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            periodSeconds: 10
            failureThreshold: 3
          readinessProbe:
            httpGet: { path: /actuator/health/readiness, port: 8080 }
            periodSeconds: 5
          lifecycle:
            preStop:
              exec: { command: ["sh", "-c", "sleep 10"] }
          securityContext:
            runAsNonRoot: true
            readOnlyRootFilesystem: true
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: payments
spec:
  minAvailable: 2
  selector:
    matchLabels: { app: payments }
```

Consumatorii Kafka se opresc curat la shutdown: Spring oprește containerele de listener-i în faza de lifecycle, după mesajul curent, iar offset-ul e confirmat. Joburile `@Scheduled` se termină înainte de închiderea pool-ului de conexiuni.

---

## 22. Observabilitate

- Loguri structurate (JSON) cu `correlationId` sau `traceId`; metrici (Micrometer + Prometheus); tracing distribuit (Micrometer Tracing + OpenTelemetry).
- Metrici de business, nu doar tehnice: rata de succes per PSP, plăți blocate în PENDING, lag pe consumatori, volumul din DLT.
- Alerte pe simptome (SLO), nu pe fiecare eroare. Refuzurile de card nu sunt alerte.

```java
@Component
class CorrelationIdFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        String id = Optional.ofNullable(req.getHeader("X-Correlation-Id")).orElseGet(() -> UUID.randomUUID().toString());
        MDC.put("correlationId", id);
        res.setHeader("X-Correlation-Id", id);
        try {
            chain.doFilter(req, res);
        } finally {
            MDC.remove("correlationId");              // thread-urile se refolosesc
        }
    }
}

@Component
class PaymentMetrics {
    private final MeterRegistry registry;
    private final AtomicInteger stalePending = new AtomicInteger();

    PaymentMetrics(MeterRegistry registry) {
        this.registry = registry;
        registry.gauge("payments.pending.stale", stalePending);       // înregistrat o singură dată
    }

    void result(String psp, PaymentStatus status) {
        registry.counter("payments.result", "psp", psp, "status", status.name()).increment();
    }

    <T> T timePsp(String psp, Supplier<T> call) {
        return Timer.builder("psp.call").tag("psp", psp).publishPercentiles(0.95, 0.99)
                    .register(registry).record(call);
    }

    void stalePending(int count) { stalePending.set(count); }
}
```

```yaml
# Loguri JSON native în Spring Boot 3.4+
logging:
  structured:
    format:
      console: ecs
```

---

## 23. Code review: metoda greșită și varianta corectă

```java
// ÎNAINTE
@Transactional
public void pay(Long accountId, double amount, String cardNumber) {
    log.info("Paying {} with card {}", amount, cardNumber);
    Account acc = repo.findById(accountId).get();
    if (acc.getBalance() >= amount) {
        pspClient.charge(cardNumber, amount);
        acc.setBalance(acc.getBalance() - amount);
        kafkaTemplate.send("payments", "PAID " + accountId);
    }
}
```

Problemele, în ordinea severității:

| Severitate | Problema | Consecința | Remedierea |
| --- | --- | --- | --- |
| Blocker | PAN în log | Încălcare PCI, date de card expuse | Token de la PSP, niciodată PAN; mascare |
| Blocker | `double` pentru bani | Erori de rotunjire | `Money` / `BigDecimal` (secțiunea 2) |
| Blocker | Fără idempotency | Retry ⇒ dublă încasare | `Idempotency-Key` + cheie spre PSP (secțiunea 10) |
| Blocker | Citire-calcul-scriere pe sold | Lost update | Update condiționat sau `FOR UPDATE` (secțiunea 6) |
| Major | Apel PSP în tranzacție | Conexiune și lock-uri ținute secunde; rollback după încasare | Faze separate (secțiunea 10) |
| Major | Kafka înainte de commit | Eveniment pentru o tranzacție anulată | Outbox (secțiunea 12) |
| Major | Fonduri insuficiente ignorate în tăcere | Clientul nu află nimic | Excepție de domeniu ⇒ 409 `ProblemDetail` |
| Minor | `Optional.get()`, eveniment ca string, fără verificare de ownership și validare | NPE, contract fragil, BOLA | `orElseThrow`, eveniment tipizat, verificare proprietar |

```java
// DUPĂ
public StoredResponse pay(UUID ownerId, UUID accountId, Money amount, String cardToken, String idempotencyKey) {
    if (amount.amount().signum() <= 0) throw new InvalidAmountException();

    Reservation r = tx.execute(s -> {
        if (!keys.reserve(ownerId, idempotencyKey, hash(accountId, amount, cardToken)))
            return Reservation.existing(keys.find(ownerId, idempotencyKey));
        Account acc = accounts.findByIdAndOwnerId(accountId, ownerId).orElseThrow(AccountNotFoundException::new);
        if (accounts.debitIfEnough(acc.getId(), amount.amount()) == 0)
            throw new InsufficientFundsException(accountId);
        return Reservation.fresh(payments.save(Payment.pending(accountId, amount)));
    });
    if (!r.fresh()) return replayOrConflict(r);

    log.info("Charging payment {} card {}", r.payment().getId(), cardToken);   // token, nu PAN
    PspResult result = psp.charge(cardToken, amount, "pay-" + r.payment().getId());

    return tx.execute(s -> {
        Payment p = paymentState.apply(r.payment().getId(), result);           // tranziție condiționată
        if (p.getStatus() == PaymentStatus.FAILED) accounts.credit(accountId, amount.amount());   // eliberează suma
        outbox.save(PaymentEvents.of(p));                                      // aceeași tranzacție
        return keys.complete(ownerId, idempotencyKey, PaymentResponse.from(p));
    });
}
```
