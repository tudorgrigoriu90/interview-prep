## D1. Proiectează un serviciu de wallet: clienții au sold, pot încărca bani cu cardul și pot transfera bani între ei. Pornește de la 1 milion de utilizatori.

### Ce se așteaptă de la un senior

Un proces de design condus de tine: clarifici cerințele, estimezi volumul, alegi o arhitectură proporțională cu el și aprofundezi zonele cu risc real (consistența soldului, idempotency, integrarea cu PSP-ul). Intervievatorul penalizează complexitatea nejustificată la fel de mult ca lipsurile.

### Fundamente

- **Cerințe:** funcționale (sold, top-up, transfer, istoric) și nefuncționale (corectitudine absolută, disponibilitate, audit, latență). Întrebări de clarificare: o monedă sau mai multe, limite, KYC, reglementare (instituție de monedă electronică).
- **Estimare:** 1 milion de utilizatori, câteva tranzacții pe zi fiecare, deci în jur de 10–40 de tranzacții pe secundă la vârf. Un PostgreSQL bine configurat duce ușor acest volum; nu e nevoie de sharding de la început.
- **Model de date:** account, ledger_entry (append-only), transaction, idempotency_key, outbox.
- **Transfer:** o singură tranzacție ACID: cheia de idempotency, blocarea ambelor conturi în ordine fixă, verificarea soldului, două înregistrări în ledger, snapshot-ul soldului, evenimentul în outbox.
- **Top-up:** plată la PSP cu 3-D Secure; contul se creditează doar după confirmare (răspuns sincron sau webhook), cu stări pentru incertitudine.
- **Evenimente:** outbox și relay către Kafka pentru notificări, antifraudă, analiză; consumatorii sunt idempotenți.

### Semnale de senior

- Spui explicit ce *nu* construiești acum și când ai schimba decizia (de exemplu partiționarea ledger-ului după un anumit volum).
- Discuți operarea: replici, backup cu restaurare testată, RPO și RTO, monitorizarea invarianților ledger-ului.
- Separi securitatea și conformitatea: KYC la onboarding, limite, audit, date de card doar la PSP.

### Greșeli frecvente

- Microservicii, Kafka și Cassandra din primul minut, fără justificare din cerințe.
- Soldul actualizat din evenimente asincrone, cu risc de sold negativ.
- Lipsa idempotency pe transfer.

### Resurse

- Video: [How to Crack Any System Design Interview](https://www.youtube.com/watch?v=o-k7h2G3Gco), ByteByteGo.
- Video: [Design a Payment System](https://www.youtube.com/watch?v=olfaBgJrUBI), Code with Lucian.
- Video: [What is the Transactional Outbox Pattern?](https://www.youtube.com/watch?v=5YLpjPmsPCA), Confluent.
- Documentație: [Pattern: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html), Chris Richardson.

## D2. Clientul vrea să integreze trei PSP-uri (de exemplu Stripe, Adyen și un procesator local) și să poată schimba între ele dacă unul cade. Cum proiectezi?

### Ce se așteaptă de la un senior

O abstracție care izolează domeniul de particularitățile fiecărui PSP, reguli de rutare explicite și, mai ales, înțelegerea momentului în care failover-ul e periculos. Seniorul nu promite failover transparent pentru plăți al căror rezultat e necunoscut.

### Fundamente

- **Port și adaptori:** o interfață de domeniu (`authorize`, `capture`, `refund`, `getStatus`) și câte un adaptor per PSP, care traduce cereri, răspunsuri, coduri de eroare și webhook-uri în modelul intern.
- **Rutare:** reguli după monedă, țară, tipul cardului, cost, rata de succes; configurabile și versionate.
- **Reziliență per PSP:** timeout-uri, circuit breaker, bulkhead (pool-uri separate), ca un PSP lent să nu blocheze traficul către celelalte.
- **Failover:** sigur doar când știi că primul PSP nu a procesat plata (refuz explicit înainte de autorizare, conexiune refuzată). După timeout, întâi interoghezi statusul; altfel riști dublă încasare.
- **Limite practice:** tokenurile de card sunt specifice fiecărui PSP; failover-ul pentru carduri salvate cere tokenuri de rețea sau un vault de tokenuri propriu, cu impact asupra scope-ului PCI.

### Semnale de senior

- Contract tests per adaptor și un sandbox per PSP în pipeline.
- Reconcilierea e per PSP, cu formate de fișier diferite, normalizate în același model.
- Observabilitate per PSP: rata de succes, latența, codurile de refuz; rutarea poate folosi aceste metrici, cu prudență.

### Greșeli frecvente

- O singură interfață care expune detaliile unui PSP anume.
- Failover automat la orice eroare.
- Ignorarea diferențelor de webhook și de stări între PSP-uri.

### Resurse

- Video: [Design a Payment System](https://www.youtube.com/watch?v=olfaBgJrUBI), Code with Lucian.
- Video: [Stripe's API design: past, present, and future](https://www.youtube.com/watch?v=tPIv5q4mt3E), Stripe Developers.
- Documentație: [CircuitBreaker, Resilience4j](https://resilience4j.readme.io/docs/circuitbreaker).

## D3. Proiectează reconcilierea zilnică: compari 5 milioane de tranzacții interne cu fișierul de decontare primit de la PSP.

### Ce se așteaptă de la un senior

Un pipeline robust, rulabil din nou fără efecte duble, care folosește baza de date pentru potrivire și produce excepții acționabile. Seniorul știe ce tipuri de diferențe apar și care e cea mai gravă.

### Fundamente

- **Ingestie:** fișierul vine prin SFTP sau API; validezi checksum-ul, formatul și dacă nu a fost deja procesat (idempotency la nivel de fișier).
- **Staging:** încărcare în masă (Spring Batch cu chunk-uri, sau `COPY` în PostgreSQL) într-o tabelă de staging.
- **Normalizare:** sume în unități minore, fus orar UTC, ziua de decontare, mapping de statusuri.
- **Potrivire:** `JOIN` în SQL pe referința ta trimisă la PSP (nu bucle în Java peste 5 milioane de rânduri), apoi comparații de sumă și status.
- **Categorii de rezultat:** potrivite (se înregistrează comisioanele și suma decontată în ledger), la PSP dar nu la noi (cea mai gravă: bani încasați fără înregistrare internă), la noi dar nu la PSP, sumă diferită, status diferit.
- **Excepții:** coadă de investigare cu context complet, prag de alertă, reluare după corecție.

### Semnale de senior

- Gestionezi decalajele temporale: tranzacții de la miezul nopții care apar în fișierul zilei următoare; ținerea neconcordanțelor deschise câteva zile înainte de escaladare.
- Jobul e restartabil (Spring Batch job repository) și idempotent pe zi.
- Metrici de business: procentul de potrivire automată, valoarea totală a excepțiilor, vechimea lor.

### Greșeli frecvente

- Încărcarea ambelor seturi în memorie.
- Corectarea automată a diferențelor fără revizie umană.
- Lipsa protecției la procesarea de două ori a aceluiași fișier.

### Resurse

- Documentație: [Spring Batch Reference](https://docs.spring.io/spring-batch/reference/).
- Documentație: [Payout reconciliation report](https://docs.stripe.com/reports/payout-reconciliation), Stripe.

## D4. Proiectează un middleware BNPL: un client cumpără în rate pe un site de e-commerce. Middleware-ul primește cererea, cere decizia de credit, creează creditul în core banking și confirmă comanda.

### Ce se așteaptă de la un senior

Un flux distribuit de lungă durată, cu pași externi care pot eșua oricând: saga orchestrată, persistarea stării, compensări, idempotency la fiecare pas și protecția sistemelor din spate la vârfuri de trafic. Cazul e foarte apropiat de proiectul HeyBlu din portofoliul Zitec.

### Fundamente

- **Orchestrare:** un serviciu care conduce fluxul și persistă starea după fiecare pas (RECEIVED, KYC_OK, SCORING_OK, LOAN_CREATED, PAYMENT_OK, CONFIRMED). După o cădere, reia de la ultimul pas confirmat.
- **Orchestrare vs. coregrafie:** cu mulți pași, dependențe stricte și cerințe de audit, orchestrarea e mai ușor de urmărit și de depanat.
- **Compensări:** pași cu efect au o acțiune inversă (anularea creditului, refund-ul avansului). Compensările sunt și ele idempotente și se reîncearcă.
- **Idempotency:** ID-ul comenzii e cheia; fiecare apel extern poartă o cheie derivată.
- **Răspuns către e-commerce:** dacă decizia depășește timpul acceptabil la checkout, `202 Accepted` și notificare ulterioară printr-un webhook semnat.
- **Vârfuri (Black Friday):** coadă (Kafka sau SQS), autoscaling pe serviciile fără stare și un rate limiter spre core banking, care de obicei nu scalează.

### Semnale de senior

- Timeout-uri și termene pentru fiecare pas; o saga blocată generează alertă și intră în coada de investigare.
- Observabilitate de flux: correlationId pe toată saga, dashboard pe stări și durate.
- Conformitate: decizia de credit și datele folosite pentru ea se păstrează pentru audit; datele personale circulă minim.

### Greșeli frecvente

- Tranzacție distribuită (2PC) între sisteme externe.
- Apeluri sincrone în lanț, fără persistarea stării intermediare.
- Lipsa compensărilor sau compensări neidempotente.

### Resurse

- Video: [Managing data consistency in a microservice architecture using Sagas](https://www.youtube.com/watch?v=7dy5WPSv2DQ), Chris Richardson, microXchg 2018.
- Documentație: [Pattern: Saga](https://microservices.io/patterns/data/saga.html), Chris Richardson.
- Documentație: [Pattern: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html).

## D5. Cum rulezi un serviciu Spring Boot în Kubernetes, în producție, pentru un sistem de plăți?

### Ce se așteaptă de la un senior

Cunoașterea practică a ciclului de viață al unui pod și a configurației care previne pierderea de cereri și restarturile inutile. Seniorul leagă deciziile de infrastructură de comportamentul aplicației: probe, oprire, memorie, secrete, scalare.

### Fundamente

- **Probe:** liveness (procesul e blocat, deci restart), readiness (poate primi trafic), startup (protejează pornirea lentă). Spring Boot Actuator expune `/actuator/health/liveness` și `/actuator/health/readiness`.
- **Liveness nu verifică dependențele externe:** dacă baza de date cade, un liveness care o verifică restartează toate pod-urile în cascadă, fără folos.
- **Graceful shutdown:** `server.shutdown=graceful` și o perioadă de grație; la SIGTERM, pod-ul iese din readiness, termină cererile și mesajele în curs, apoi se oprește. Un `preStop` scurt acoperă întârzierea de propagare a endpoint-urilor.
- **Resurse:** requests și limits de memorie egale, heap ca procent (`MaxRAMPercentage`); limitele de CPU se folosesc cu grijă (throttling).
- **Configurație și secrete:** ConfigMap pentru configurație, Secrets Manager sau Vault pentru secrete, niciodată în imagine.
- **Disponibilitate:** cel puțin 3 replici în zone diferite, PodDisruptionBudget, HPA pe CPU sau pe metrici de business; rolling update cu `maxUnavailable: 0`.

### Semnale de senior

- Infrastructură ca cod (Terraform, Helm) cu revizie ca orice cod; medii identice ca structură.
- Network policies (fiecare serviciu vorbește doar cu ce are nevoie), imagini minimale, rulare ca non-root, scanare de imagini; contează pentru PCI.
- Observabilitate completă: metrici, loguri structurate, tracing distribuit, alerte pe SLO.

### Greșeli frecvente

- Aceeași verificare pentru liveness și readiness.
- Lipsa graceful shutdown: cereri de plată tăiate la fiecare deploy.
- `-Xmx` egal cu limita containerului.

### Resurse

- Video: [How to Implement Liveness and Readiness Probes in Spring Boot](https://www.youtube.com/watch?v=88Mhxz2BZGk), vlogize.
- Documentație: [Liveness and Readiness Probes with Spring Boot](https://spring.io/blog/2020/03/25/liveness-and-readiness-probes-with-spring-boot), blogul Spring.
- Documentație: [Configure Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/), Kubernetes.
- Documentație: [Graceful Shutdown, Spring Boot](https://docs.spring.io/spring-boot/reference/web/graceful-shutdown.html).
- Documentație: [Actuator Endpoints, Spring Boot](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html).
- Documentație: [Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), Kubernetes.

## C1. Implementează metoda `transfer(fromId, toId, amount)` între două conturi în memorie, thread-safe, fără deadlock.

### Ce se așteaptă de la un senior

Cod corect din prima, explicat pe măsură ce îl scrii: validări, granularitatea lock-urilor, ordonarea pentru evitarea deadlock-ului, atomicitatea verificării soldului și testul de concurență. Apoi, legătura cu realitatea: în producție, soluția se mută în baza de date.

### Fundamente

- **Validări:** sumă pozitivă, conturi existente, `fromId` diferit de `toId` (altfel ordonarea lock-urilor se complică inutil), aceeași monedă.
- **Granularitate:** un lock per cont (`ReentrantLock` sau monitorul obiectului), nu un lock global, care serializează toate transferurile.
- **Deadlock:** apare când T1 ține A și așteaptă B, iar T2 ține B și așteaptă A. Se elimină prin ordonare globală: lock-urile se iau mereu în ordinea ID-urilor.
- **Atomicitate:** verificarea soldului și cele două modificări se fac cu ambele lock-uri ținute.
- **Alternative:** `tryLock` cu timeout și retry; sumele în `long` (unități minore) sau `BigDecimal`.
- **Test:** multe thread-uri cu transferuri încrucișate aleatorii, `CountDownLatch` pentru start simultan, apoi verificarea invariantului: suma totală e constantă și niciun sold nu e negativ.

### Semnale de senior

- Spui de la început că în producție lock-urile din JVM nu ajung (mai multe instanțe) și că echivalentul e `SELECT … FOR UPDATE` cu aceeași ordonare.
- Numești compromisurile: lock-uri per cont vs. structuri lock-free, `tryLock` vs. blocare.
- Scrii cod lizibil, cu nume clare, și verifici cazurile limită fără să fii întrebat.

### Greșeli frecvente

- `synchronized` pe metodă (lock global) sau lock-uri luate în ordinea parametrilor.
- Citirea soldului în afara lock-ului.
- Lipsa unui test de concurență sau un test cu un singur thread.

### Resurse

- Video: [How detect and resolve DeadLocks in Java](https://www.youtube.com/watch?v=B4IVu-2hCos), Defog Tech.
- Documentație: [Explicit Locking, PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html): echivalentul în baza de date.

## C2. Implementează un rate limiter de tip token bucket: maxim N cereri pe secundă per client.

### Ce se așteaptă de la un senior

Un algoritm corect, eficient și testabil: reumplere leneșă calculată din timpul scurs, ceas injectabil, thread safety per client și curățarea memoriei. Apoi, cum devine distribuit.

### Fundamente

- **Algoritm:** fiecare client are o găleată cu capacitate C și o rată de reumplere R jetoane pe secundă. La fiecare cerere: `tokens = min(C, tokens + elapsed × R)`, apoi, dacă `tokens ≥ 1`, consumi un jeton și accepți, altfel respingi.
- **Reumplere leneșă:** calculezi la fiecare cerere din timpul scurs, fără thread de fundal.
- **Ceas:** `System.nanoTime()` (monoton), injectat ca `LongSupplier`, ca testele să fie deterministe, fără `sleep`.
- **Concurență:** `ConcurrentHashMap.computeIfAbsent` pentru găleți și sincronizare per găleată (sau un `AtomicLong` cu compare-and-set).
- **Memorie:** găleți expirate pentru clienți inactivi (cache cu expirare, de exemplu Caffeine).
- **Răspuns HTTP:** 429 Too Many Requests cu `Retry-After`.

### Semnale de senior

- Compari algoritmii: fereastră fixă (simplă, dar permite rafale la graniță), fereastră glisantă (precisă, mai scumpă), token bucket (permite rafale controlate), leaky bucket (debit constant).
- Varianta distribuită: Redis cu script Lua atomic sau Bucket4j cu backend distribuit; ce se întâmplă dacă Redis nu e disponibil.
- Rate limiting-ul are și rol de protecție a PSP-ului sau a core banking-ului, nu doar a API-ului tău.

### Greșeli frecvente

- Thread de fundal care reumple toate gălețile.
- `System.currentTimeMillis()` (se poate schimba la ajustarea ceasului).
- Teste cu `Thread.sleep`, lente și instabile.

### Resurse

- Video: [Five Rate Limiting Algorithms](https://www.youtube.com/watch?v=mQCJJqUfn9Y), Hello Byte.
- Documentație: [Bucket4j](https://bucket4j.com/).

## C3. Code review live: găsește problemele din metoda de mai jos și spune în ce ordine le rezolvi.

### Ce se așteaptă de la un senior

Prioritizare după risc, nu o listă plată de observații. Intervievatorul urmărește dacă vezi întâi problemele care pierd sau dublează bani ori expun date și dacă îți formulezi observațiile ca un lead: concret, cu motivul și cu propunerea de remediere.

### Fundamente

- **Ordinea de severitate:** corectitudinea banilor și securitatea (dublă încasare, sold pierdut la concurență, date de card în loguri), apoi reziliența (apeluri externe în tranzacție, evenimente publicate înainte de commit, excepții înghițite), apoi mentenabilitatea (`Optional.get()`, statusuri ca șiruri de caractere, validări lipsă), apoi stilul.
- **Probleme tipice într-o metodă de plată:** `double` pentru sume, lipsa idempotency, citire-calcul-scriere pe sold fără lock, apel PSP în interiorul `@Transactional`, mesaj Kafka trimis înainte de commit (dual write; soluția e outbox-ul), log cu PAN, lipsa verificării de ownership.
- **Format:** pentru fiecare problemă: ce e greșit, ce se poate întâmpla în producție, ce propui.

### Semnale de senior

- Începi cu un rezumat: „Trei probleme blochează merge-ul, două pot fi făcute în PR-uri separate.”
- Propui teste care ar fi prins problemele: test de concurență, test de retry, test că logul nu conține PAN.
- Tonul e de colaborare: întrebi despre intenție unde nu e clar, separi blocantele de sugestii.

### Greșeli frecvente

- Începerea cu numele variabilelor și formatarea.
- Lista fără priorități.
- Critica fără propunere de remediere.

### Resurse

- Documentație: [How to do a code review](https://google.github.io/eng-practices/review/reviewer/), Google Engineering Practices.
- În repository: `course.md`, secțiunea 10, are un exercițiu complet de code review pe o metodă de plată, cu răspunsuri.
