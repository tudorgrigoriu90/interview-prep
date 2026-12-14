# Rundă Zitec: code review pe un serviciu de wallet

Dec 14, 2026 · @Tudor

Același format ca exercițiul din `course.md` §10: un serviciu realist, cu mai multe clase și multe probleme plantate. Răspunsurile nu sunt incluse. Spune problemele una câte una, iar evaluarea vine în chat.

**Context:** Spring Boot 3, JPA cu PostgreSQL, Kafka, PSP extern pentru plăți cu cardul. Serviciul rulează în **3 instanțe** în Kubernetes. Clienții au un wallet în lei, îl alimentează cu cardul și transferă bani între ei.

**Cum lucrezi (20–25 de minute):**

- Pentru fiecare problemă: **ce** e greșit, **ce se întâmplă în producție** (un scenariu concret), **severitatea** (blocker, major, minor) și **remedierea**.
- Începe cu ce pierde sau dublează bani ori expune date. Stilul la final.

---

## Entități și DTO-uri

```java
@Entity
public class Wallet {
  @Id @GeneratedValue
  private Long id;
  private String ownerId;
  private BigDecimal balance;
  private String currency;

  @Override
  public boolean equals(Object o) {
    return o instanceof Wallet w
        && Objects.equals(id, w.id)
        && Objects.equals(balance, w.balance);
  }

  @Override
  public int hashCode() {
    return Objects.hash(id, balance);
  }
}

@Entity
public class Transfer {
  @Id @GeneratedValue
  private Long id;
  private Long fromWalletId;
  private Long toWalletId;
  private BigDecimal amount;
  private String status;    // PENDING, DONE, FAILED
  private String requestId;
}

@Entity
public class TopUp {
  @Id @GeneratedValue
  private Long id;
  private Long walletId;
  private BigDecimal amount;
  private String pspReference;
  private String status;    // PENDING, SUCCEEDED, FAILED
}

public record TransferRequest(
    Long fromWalletId,
    Long toWalletId,
    BigDecimal amount,
    String requestId) {}
```

## WalletController

```java
@RestController
@RequestMapping("/wallets")
public class WalletController {

  @Autowired WalletService service;
  @Autowired WalletRepository wallets;

  @PostMapping("/transfer")
  public Transfer transfer(
      @RequestBody TransferRequest req) {
    return service.transfer(req);
  }

  @GetMapping("/{id}")
  public Wallet get(@PathVariable Long id) {
    return wallets.findById(id).orElseThrow();
  }

  @PostMapping("/{id}/topup")
  public TopUp topUp(
      @PathVariable Long id,
      @RequestParam BigDecimal amount,
      @RequestParam String cardNumber) {
    log.info("Top-up {} on wallet {} card {}",
        amount, id, cardNumber);
    return service.topUp(id, amount, cardNumber);
  }

  @GetMapping("/statement")
  public List<StatementLine> statement(
      @RequestParam String ownerId) {
    return service.statement(ownerId);
  }
}
```

## WalletService: transfer

```java
@Service
public class WalletService {

  @Autowired WalletRepository wallets;
  @Autowired TransferRepository transfers;
  @Autowired TopUpRepository topUps;
  @Autowired PspClient psp;
  @Autowired KafkaTemplate<String, String> kafka;

  public Transfer transfer(TransferRequest req) {
    if (transfers.existsByRequestId(req.requestId())) {
      return transfers.findByRequestId(req.requestId());
    }
    return doTransfer(req);
  }

  @Transactional
  public Transfer doTransfer(TransferRequest req) {
    // SELECT ... FOR UPDATE
    Wallet from = wallets.findByIdForUpdate(req.fromWalletId());
    Wallet to = wallets.findByIdForUpdate(req.toWalletId());

    if (from.getBalance().compareTo(req.amount()) < 0) {
      throw new IllegalStateException("Insufficient funds");
    }
    from.setBalance(from.getBalance().subtract(req.amount()));
    to.setBalance(to.getBalance().add(req.amount()));

    Transfer t = transfers.save(new Transfer(
        from.getId(), to.getId(), req.amount(),
        "DONE", req.requestId()));

    kafka.send("transfers", t.getId().toString());
    return t;
  }
```

## WalletService: alimentare cu cardul

```java
  @Transactional
  public TopUp topUp(Long walletId, BigDecimal amount,
                     String cardNumber) {
    TopUp t = topUps.save(
        new TopUp(walletId, amount, null, "PENDING"));

    // RestTemplate, configurație implicită
    PspResponse r = psp.charge(cardNumber, amount);
    t.setPspReference(r.reference());

    if (r.success()) {
      Wallet w = wallets.findById(walletId).get();
      w.setBalance(w.getBalance().add(amount));
      t.setStatus("SUCCEEDED");
    } else {
      t.setStatus("FAILED");
    }
    return t;
  }
```

## WalletService: extras de cont, rate, comision, job

```java
  @Transactional(readOnly = true)
  public List<StatementLine> statement(String ownerId) {
    List<StatementLine> lines = new ArrayList<>();
    for (Wallet w : wallets.findByOwnerId(ownerId)) {
      for (Transfer t :
           transfers.findByFromWalletId(w.getId())) {
        Wallet to = wallets.findById(t.getToWalletId()).get();
        lines.add(new StatementLine(
            t.getId(), to.getOwnerId(), t.getAmount()));
      }
    }
    return lines;
  }

  // Plata în n rate egale
  public List<BigDecimal> installments(BigDecimal total,
                                       int n) {
    BigDecimal each = total.divide(
        BigDecimal.valueOf(n), 2, RoundingMode.HALF_UP);
    return Collections.nCopies(n, each);
  }

  private static final Map<BigDecimal, BigDecimal> FEES =
      new HashMap<>();

  // Comision 1,5%
  public BigDecimal fee(BigDecimal amount) {
    return FEES.computeIfAbsent(amount,
        a -> a.multiply(new BigDecimal(0.015)));
  }

  @Scheduled(fixedRate = 30_000)
  public void expirePending() {
    for (TopUp t : topUps.findByStatus("PENDING")) {
      t.setStatus("FAILED");
      topUps.save(t);
    }
  }
}
```

## PspWebhookController

```java
@RestController
public class PspWebhookController {

  @Autowired TopUpRepository topUps;
  @Autowired WalletRepository wallets;

  @PostMapping("/webhooks/psp")
  @Transactional
  public void onEvent(@RequestBody PspEvent e) {
    TopUp t = topUps.findByPspReference(e.reference());
    if (e.type().equals("charge.succeeded")) {
      t.setStatus("SUCCEEDED");
      Wallet w = wallets.findById(t.getWalletId()).get();
      w.setBalance(w.getBalance().add(e.amount()));
    }
  }
}
```
