## S1. Ce niveluri de izolare a tranzacțiilor știi și ce anomalii previn? Ce folosești pentru un transfer între conturi?

### Ce se așteaptă de la un senior

Cunoașterea anomaliilor concrete, nu doar a numelor nivelurilor, și cum le implementează motorul folosit (PostgreSQL diferă de standardul SQL). Pentru transfer: o soluție corectă sub concurență, fără deadlock, cu argumentarea alegerii între blocare pesimistă, optimistă și izolare mai strictă.

### Fundamente

- **Anomalii:** dirty read, non-repeatable read, phantom read, lost update (două tranzacții citesc aceeași valoare și o suprascriu), write skew (fiecare tranzacție verifică o regulă pe date pe care cealaltă le modifică).
- **PostgreSQL:** implicit READ COMMITTED. REPEATABLE READ este snapshot isolation: previne lost update prin abort cu eroare de serializare. SERIALIZABLE (SSI) prinde și write skew. În ambele cazuri, aplicația trebuie să reîncerce tranzacția la SQLSTATE 40001.
- **Transfer, varianta pesimistă:** `SELECT … FOR UPDATE` pe ambele conturi, luate mereu în aceeași ordine (după ID) ca să eviți deadlock-ul, verificarea soldului, înregistrările în ledger, commit.
- **Varianta atomică:** `UPDATE account SET balance = balance - :x WHERE id = :id AND balance >= :x` și verificarea numărului de rânduri afectate.
- **Varianta optimistă:** `@Version` în JPA; la conflict, `OptimisticLockException` și retry. Bună când conflictele sunt rare.
- **Spring:** `@Transactional(isolation = …)`, propagarea implicită REQUIRED; atenție la self-invocation, unde proxy-ul nu se aplică.

### Semnale de senior

- Alegi în funcție de profilul de contenție: conturi „fierbinți” (contul comerciantului, contul de comisioane) suferă la blocare pesimistă; soluții: înregistrări în ledger fără actualizare de sold sincronă, sub-conturi, agregare asincronă.
- Tranzacțiile rămân scurte: niciun apel HTTP către PSP în interiorul unei tranzacții care ține lock-uri.
- Pui `lock_timeout` și `statement_timeout` ca protecție și monitorizezi deadlock-urile și așteptările pe lock.

### Greșeli frecvente

- „Folosesc SERIALIZABLE peste tot”, fără logică de retry.
- Citirea soldului, calculul în Java și scrierea rezultatului fără lock sau versiune.
- `synchronized` în aplicație ca soluție, care nu funcționează cu mai multe instanțe.

### Resurse

- Video: [Transactions: myths, surprises and opportunities](https://www.youtube.com/watch?v=5ZjhNTM8XU8), Martin Kleppmann, Strange Loop.
- Video: [Transaction Isolation Levels With PostgreSQL as an example](https://www.youtube.com/watch?v=G8wDjV0N9tk), mkdev.
- Documentație: [Transaction Isolation, PostgreSQL](https://www.postgresql.org/docs/current/transaction-iso.html).
- Documentație: [Explicit Locking, PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html).
- Documentație: [Transaction Propagation, Spring Framework](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html).
- Carte: [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann, capitolul 7.

## S2. Ce e problema N+1 în JPA și cum o găsești și o rezolvi?

### Ce se așteaptă de la un senior

Detectarea sistematică (nu doar „mă uit în log”), alegerea soluției potrivite pentru fiecare caz și prevenirea regresiilor. Seniorul tratează accesul la date ca parte din design, nu ca detaliu de ORM.

### Fundamente

- **Cauza:** o interogare pentru lista de entități-părinte, apoi câte o interogare pentru asocierea lazy a fiecărui părinte, de obicei la serializare sau într-o buclă.
- **Detectare:** loguri SQL în dezvoltare, statistici Hibernate (`hibernate.generate_statistics`), teste care numără interogările (de exemplu cu datasource-proxy), APM în producție, `pg_stat_statements`.
- **Soluții:** `JOIN FETCH` sau `@EntityGraph` pentru un caz de utilizare anume; `@BatchSize` sau `hibernate.default_batch_fetch_size` (reduce N la N / dimensiunea lotului și funcționează cu paginarea); proiecții DTO când nu ai nevoie de entități gestionate.
- **Paginare + fetch join pe colecții:** Hibernate paginează în memorie (avertismentul HHH90003004). Soluția: paginezi ID-urile, apoi încarci entitățile cu fetch join.
- **Asocieri:** `@ManyToOne` e EAGER implicit; se marchează LAZY explicit.

### Semnale de senior

- Dezactivezi `spring.jpa.open-in-view`, ca interogările lazy să nu se întâmple ascuns în stratul web.
- Pentru citiri de raportare folosești proiecții sau SQL direct, nu entități.
- Pui un test care afirmă numărul de interogări pe endpoint-urile critice, ca regresia să fie prinsă în CI.

### Greșeli frecvente

- EAGER peste tot: mută problema și încarcă date inutile la fiecare acces.
- Fetch join pe mai multe colecții simultan: produs cartezian sau `MultipleBagFetchException`.

### Resurse

- Video: [High-Performance Hibernate](https://www.youtube.com/watch?v=bQWUyp_9SDc), Vlad Mihalcea, JDK IO 2018.
- Documentație: [N+1 query problem with JPA and Hibernate](https://vladmihalcea.com/n-plus-1-query-problem/), Vlad Mihalcea.

## S3. Cum faci o migrare de schemă fără downtime, de exemplu redenumirea unei coloane într-un tabel cu 50 de milioane de tranzacții?

### Ce se așteaptă de la un senior

Înțelegerea faptului că, la rolling deploy, rulează simultan două versiuni de aplicație pe aceeași schemă. Seniorul descompune schimbarea în pași compatibili înapoi, știe ce operații DDL blochează tabelul și cum se face backfill-ul în siguranță.

### Fundamente

- **Expand and contract (parallel change):** adaugi coloana nouă (expand), scrii în ambele, faci backfill, muți citirile pe coloana nouă, apoi ștergi coloana veche (contract), fiecare pas într-un release separat.
- **Backfill:** în loturi mici (de exemplu 10.000 de rânduri), cu commit per lot, pauze și posibilitate de reluare; niciodată un singur `UPDATE` pe 50 de milioane de rânduri (tranzacție lungă, bloat, replicare întârziată).
- **DDL în PostgreSQL:** `ADD COLUMN` nullable fără default volatil e instantaneu. Indexul se creează cu `CREATE INDEX CONCURRENTLY` (nu rulează într-o tranzacție). Constrângerile se adaugă `NOT VALID`, apoi `VALIDATE CONSTRAINT`.
- **Lock-uri:** chiar și o operație rapidă poate aștepta după o tranzacție lungă și bloca tot ce vine după ea. Setezi `lock_timeout` scurt și reîncerci.
- **Unelte:** Flyway sau Liquibase, migrații versionate în același repository cu codul, rulate în pipeline.

### Semnale de senior

- Fiecare release poate fi rolled back fără pierdere de date; contract-ul vine doar după ce versiunea veche nu mai rulează nicăieri.
- Ai în vedere și consumatorii indirecți: rapoarte, ETL, CDC, alte echipe care citesc tabela.
- Testezi migrarea pe o copie cu volum realist și măsori durata și lock-urile.

### Greșeli frecvente

- `ALTER TABLE … RENAME COLUMN` direct, cu aplicația pornită.
- Migrare și cod incompatibil în același release.
- Backfill dintr-o singură tranzacție.

### Resurse

- Video: [Database Schema Migrations with Zero Downtime](https://www.youtube.com/watch?v=RUIUUZehGgI), Michiel Rook.
- Video: [Expand-Contract Pattern](https://www.youtube.com/watch?v=ONSCQWLD9d0), Software Developer Diaries.
- Documentație: [Parallel Change](https://martinfowler.com/bliki/ParallelChange.html), Martin Fowler.
- Documentație: [CREATE INDEX, PostgreSQL](https://www.postgresql.org/docs/current/sql-createindex.html).

## S4. Cum securizezi un API REST de plăți în Spring?

### Ce se așteaptă de la un senior

O abordare pe straturi, de la rețea la date, cu accent pe autorizarea la nivel de obiect și pe protecția datelor sensibile. Seniorul leagă controalele tehnice de cerințele PCI-DSS și GDPR și de modelul de amenințări al unui sistem cu bani.

### Fundamente

- **Autentificare:** OAuth2 / OIDC, aplicația e resource server și validează JWT-ul: semnătură (cheile de la JWKS), expirare, issuer, audience. Între servicii: client credentials sau mTLS.
- **Autorizare:** roluri și scope-uri la nivel de endpoint, dar mai ales verificarea apartenenței obiectului (contul sau plata aparține utilizatorului autentificat). BOLA (Broken Object Level Authorization) e primul risc din OWASP API Security Top 10.
- **Validare:** Bean Validation pe toate intrările, sume pozitive și în limite, monede permise, dimensiuni maxime ale cererilor.
- **Date sensibile:** PAN-ul nu atinge sistemul (câmpuri găzduite de PSP, tokenizare), CVV-ul nu se stochează niciodată, PAN-ul se afișează mascat, logurile se filtrează.
- **Infrastructură:** TLS peste tot, secrete în Vault sau AWS Secrets Manager, rate limiting la gateway, headere de securitate, dependențe scanate (SCA) în pipeline.
- **Audit:** cine a făcut ce și când, pentru operațiile cu bani și pentru accesul la date personale.

### Semnale de senior

- Testele de securitate fac parte din suită: un test care verifică că utilizatorul A primește 403 sau 404 pe resursa utilizatorului B.
- Reduci scope-ul PCI prin arhitectură: cu cât mai puține sisteme ating date de card, cu atât auditul e mai mic.
- Idempotency și limite pe operațiile cu bani sunt și controale de securitate (replay, abuz).

### Greșeli frecvente

- Doar autentificare, fără verificare de ownership.
- JWT acceptat fără validarea audience sau cu algoritm `none`.
- Date de card sau tokenuri în loguri și în mesajele de eroare.

### Resurse

- Video: [Broken Object Level Authorization](https://www.youtube.com/watch?v=nIWBp_nvzq4), SmartBear.
- Video: [Spring Security 6.4: RestClient Support for OAuth2](https://www.youtube.com/watch?v=nFKcJDpUuZ8), Dan Vega: apeluri între servicii cu client credentials.
- Documentație: [API1:2023 Broken Object Level Authorization](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization), OWASP.
- Documentație: [OAuth 2.0 Resource Server JWT, Spring Security](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html).
- Documentație: [PCI Security Standards Council](https://www.pcisecuritystandards.org/).

## F1. Proiectează un API de creare plăți care e sigur la retry. Ce e un idempotency key și cum îl implementezi?

### Ce se așteaptă de la un senior

Implementarea corectă sub concurență, nu doar conceptul. Intervievatorul urmărește: unde se garantează unicitatea, ce se întâmplă cu două cereri simultane cu aceeași cheie, ce faci cu o cheie reutilizată cu alt conținut și cum se propagă idempotency spre PSP.

### Fundamente

- **Contract:** clientul generează o cheie unică (UUID) per intenție de plată și o trimite în header (`Idempotency-Key`). Aceeași cheie înseamnă același rezultat, oricâte retry-uri.
- **Stocare:** tabel cu cheia (în contextul clientului sau al comerciantului), hash-ul cererii, starea (IN_PROGRESS, COMPLETED), răspunsul salvat și data expirării. Unicitatea e garantată de o constrângere `UNIQUE` în baza de date, nu de o verificare în cod.
- **Flux:** inserezi cheia în aceeași tranzacție cu crearea plății; la conflict de unicitate citești rândul existent. COMPLETED: întorci răspunsul salvat. IN_PROGRESS: 409 sau aștepți. Hash diferit: 422, cheia a fost refolosită pentru altă cerere.
- **Propagare:** apelul către PSP poartă la rândul lui o cheie de idempotency derivată, ca retry-ul tău să nu creeze o a doua încasare la PSP.
- **Consumatori de mesaje:** același principiu (idempotent receiver): tabel de mesaje procesate, actualizat în aceeași tranzacție cu efectul.

### Semnale de senior

- Separi efectele locale (tranzacționale) de apelul extern (netranzacțional); fazele sunt persistate ca un retry să poată relua de unde a rămas.
- Știi că un Redis `SETNX` singur nu e suficient pentru bani: dacă Redis pierde cheia, pierzi garanția. Baza de date e sursa de adevăr.
- Definești retenția cheilor (de exemplu 24 de ore sau 7 zile) și comportamentul după expirare.

### Greșeli frecvente

- „Verific dacă există, apoi inserez”: condiție de cursă între două cereri simultane.
- Cheia generată de server: retry-ul clientului nu o cunoaște.
- Idempotency doar la API, dar retry fără cheie spre PSP.

### Resurse

- Video: [Stripe's API design: past, present, and future](https://www.youtube.com/watch?v=tPIv5q4mt3E), Stripe Developers.
- Video: [Building Robust Payment APIs: Idempotency](https://www.youtube.com/watch?v=vor-UzLc-NY), MsDeep Singh.
- Documentație: [Designing robust and predictable APIs with idempotency](https://stripe.com/blog/idempotency), Stripe.
- Documentație: [Implementing Stripe-like Idempotency Keys in Postgres](https://brandur.org/idempotency-keys), Brandur Leach.
- Documentație: [Idempotent Receiver](https://martinfowler.com/articles/patterns-of-distributed-systems/idempotent-receiver.html), Patterns of Distributed Systems.

## F2. Ce e un ledger cu dublă înregistrare și de ce nu ții doar un câmp `balance` pe cont?

### Ce se așteaptă de la un senior

Înțelegerea ledger-ului ca sursă de adevăr auditabilă și a invarianților lui, plus compromisurile de implementare (performanța soldului, conturile fierbinți, corecțiile). E una dintre întrebările care separă clar experiența în fintech.

### Fundamente

- **Principiu:** orice mișcare de bani e o tranzacție cu cel puțin două înregistrări (debit și credit) a căror sumă e zero, per monedă. Banii nu apar și nu dispar, doar se mută între conturi.
- **Conturi:** pe lângă conturile clienților există conturi interne: comisioane, decontare cu PSP-ul, bani în tranzit, pierderi.
- **Append-only:** înregistrările nu se modifică și nu se șterg. O greșeală se corectează cu o tranzacție de stornare și una nouă.
- **Soldul:** e derivat din înregistrări. Câmpul `balance` poate exista ca snapshot pentru performanță, actualizat în aceeași tranzacție, dar e verificabil oricând față de suma înregistrărilor.
- **Invarianți verificați automat:** suma pe tranzacție este zero; snapshot-ul este egal cu suma; soldurile nu sunt negative acolo unde regulile o interzic.

### Semnale de senior

- Modelezi stările intermediare: fonduri rezervate (hold) separat de fonduri disponibile, bani în tranzit spre sau dinspre PSP.
- Rezolvi conturile fierbinți: înregistrări fără blocarea snapshot-ului, sub-conturi sau calculul periodic al soldului.
- Legi ledger-ul de reconciliere: fișierul PSP-ului se compară cu înregistrările din contul de decontare.

### Greșeli frecvente

- `UPDATE balance` fără istoric: imposibil de auditat sau de reconciliat.
- Ștergerea sau modificarea înregistrărilor pentru corecții.
- Sume în `double`.

### Resurse

- Documentație: [Accounting for Developers, Part I](https://www.moderntreasury.com/journal/accounting-for-developers-part-i), Modern Treasury.
- Video: [Transactions: myths, surprises and opportunities](https://www.youtube.com/watch?v=5ZjhNTM8XU8), Martin Kleppmann: atomicitatea mișcărilor între conturi.

## F3. PSP-ul vă răspunde cu timeout la o plată. Clientul a plătit sau nu? Cum gestionezi stările unei plăți?

### Ce se așteaptă de la un senior

Răspunsul corect e „nu știm încă”. Intervievatorul verifică dacă modelezi explicit incertitudinea, cum o rezolvi (webhook, interogare, reconciliere) și dacă tranzițiile de stare sunt sigure la concurență și la mesaje duplicate.

### Fundamente

- **Mașina de stări:** CREATED → PENDING → AUTHORIZED → CAPTURED → SETTLED, plus FAILED, VOIDED, REFUNDED, DISPUTED. Tranzițiile permise sunt explicite; orice altă tranziție e respinsă.
- **Timeout:** plata rămâne PENDING, clientul vede „în procesare”. Nu marchezi FAILED și nu reîncerci orbește cu o cheie nouă.
- **Rezolvare:** webhook-ul PSP-ului (semnătură verificată, procesare idempotentă, ordine nesigură), interogarea statusului la PSP după referința ta, cu backoff, și reconcilierea zilnică drept ultimă plasă de siguranță.
- **Tranziții atomice:** `UPDATE payment SET status = :new WHERE id = :id AND status = :expected` sau versiune optimistă; dacă nu s-a actualizat niciun rând, altcineva a schimbat deja starea.
- **Istoric:** fiecare tranziție se înregistrează (cine, când, sursa: API, webhook, job), pentru audit și depanare.

### Semnale de senior

- Plăți blocate în PENDING peste un prag: alertă și coadă de investigare, nu doar log.
- Webhook-urile pot sosi înaintea răspunsului sincron sau după o stare finală; mașina de stări tolerează ordinea greșită.
- Comunicarea către client e parte din design: email sau notificare când starea se clarifică.

### Greșeli frecvente

- Timeout tratat ca eșec, cu retry care produce dublă încasare.
- Stări ca șiruri de caractere libere, fără tranziții validate.
- Webhook-uri acceptate fără verificarea semnăturii.

### Resurse

- Video: [Payment APIs Explained: Authorization, Capture, Settlement & Payout](https://www.youtube.com/watch?v=hzr9WOu2BDk), Alex Hitt.
- Documentație: [Place a hold on a payment method](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method), Stripe: autorizare și capture separate.

## F4. Ce reglementări trebuie să cunoască un dezvoltator pe un proiect fintech din UE și cum influențează codul?

### Ce se așteaptă de la un senior

Nu expertiză juridică, ci capacitatea de a traduce reglementarea în cerințe tehnice și de a o recunoaște în deciziile de design. Seniorul știe ce i se aplică proiectului și întreabă din timp echipa de conformitate.

### Fundamente

- **PSD2:** autentificare strictă a clientului (SCA, doi factori din cunoaștere, posesie, inerență), implementată la card prin 3-D Secure 2; excepții (sume mici, beneficiari de încredere, analiză de risc); API-uri de open banking pentru acces la conturi și inițiere de plăți.
- **PCI-DSS:** protecția datelor de card. Tokenizare, CVV nestocat, PAN criptat sau absent, segmentarea rețelei, control de acces, loguri de audit, scanări. Scopul arhitectural: cât mai puține sisteme în scope.
- **GDPR:** minimizarea datelor, scop declarat, retenție limitată, dreptul la ștergere (în tensiune cu obligațiile legale de păstrare a datelor financiare; se rezolvă prin pseudonimizare și politici de retenție).
- **AML / KYC:** verificarea identității la onboarding, monitorizarea tranzacțiilor, liste de sancțiuni, raportarea tranzacțiilor suspecte.
- **DORA:** aplicabil din ianuarie 2025 entităților financiare din UE: managementul riscului ICT, raportarea incidentelor majore, testarea rezilienței, riscul furnizorilor terți (inclusiv cloud).

### Semnale de senior

- Audit trail-ul e o cerință transversală: cine, ce, când, de unde, imposibil de modificat.
- Conformitatea intră în Definition of Done: clasificarea datelor la fiecare feature nou, revizie de securitate pentru fluxurile cu bani.
- Pentru un furnizor ca Zitec: clientul e entitatea reglementată, dar cerințele DORA privind furnizorii terți ajung în contract și în modul de lucru al echipei.

### Greșeli frecvente

- „De asta se ocupă juridicul.”
- Confuzia dintre PSD2 și PCI-DSS.
- Promisiunea de ștergere completă a datelor financiare la cerere.

### Resurse

- Video: [A Look at PSD2 and Strong Customer Authentication](https://www.youtube.com/watch?v=Ek_IaMDj91U), Payments Journal.
- Documentație: [Payment services and electronic money](https://www.eba.europa.eu/regulation-and-policy/payment-services-and-electronic-money), European Banking Authority.
- Documentație: [Regulamentul DORA (UE) 2022/2554](https://eur-lex.europa.eu/eli/reg/2022/2554/oj), EUR-Lex.
- Documentație: [PCI Security Standards Council](https://www.pcisecuritystandards.org/).
- Documentație: [GDPR, textul legal](https://gdpr-info.eu/).

## F5. Cum reprezinți și calculezi banii în Java? Cum împarți 100 de lei în 3 rate?

### Ce se așteaptă de la un senior

Precizie absolută și conștiința tuturor punctelor în care se pot pierde bani: tip de date, rotunjire, monede cu precizii diferite, serializare, baza de date. Alocarea e testul practic.

### Fundamente

- **Tipuri:** `BigDecimal` sau `long` în unități minore (bani, cenți). Niciodată `double` sau `float`: 0,1 nu are reprezentare binară exactă.
- **BigDecimal:** construit din `String` sau cu `BigDecimal.valueOf`, nu din `double`; `compareTo` în loc de `equals` (care compară și scala: 2.0 nu e egal cu 2.00); împărțirea cere `RoundingMode` explicit, altfel aruncă `ArithmeticException` pentru rezultate periodice.
- **Moneda face parte din valoare:** un tip `Money(amount, currency)` care refuză operațiile între monede diferite. Precizia diferă: EUR și RON au 2 zecimale, JPY 0, unele monede au 3.
- **Alocare:** lucrezi în unități minore. 10.000 de bani împărțiți la 3 dau 3.333 și rest 1; restul se distribuie câte o unitate, de obicei primei rate: 33,34 + 33,33 + 33,33 = 100,00.
- **Persistență și transport:** `NUMERIC(19,4)` sau `BIGINT` în unități minore în baza de date; în JSON, sume ca șir de caractere sau întregi în unități minore, ca să nu treacă prin `double` în clienți.

### Semnale de senior

- Rotunjirea e o regulă de business, documentată: HALF_EVEN (bancară) sau HALF_UP, după contract și reglementare.
- Calculele intermediare (dobânzi, comisioane procentuale) se fac cu precizie mai mare și se rotunjesc o singură dată, la final.
- Testele cu proprietăți (property-based) verifică invariantul: suma ratelor este egală cu totalul pentru orice sumă și orice număr de rate.

### Greșeli frecvente

- `new BigDecimal(0.1)`.
- Rotunjirea fiecărei rate separat, cu pierderea unui ban.
- `equals` pe `BigDecimal`.

### Resurse

- Documentație: [BigDecimal, Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html).
- Documentație: [Supported currencies](https://docs.stripe.com/currencies), Stripe: unități minore și monede fără zecimale.

## F6. Cum ai detecta în timp real tranzacții suspecte, de exemplu mai mult de 5 plăți de pe același card într-un minut?

### Ce se așteaptă de la un senior

Alegerea între detecție sincronă (blochează plata) și asincronă (alertează), implementarea corectă a ferestrei glisante sub concurență și gândirea la costul fals-pozitivelor pentru business.

### Fundamente

- **Sincron, în fluxul de plată:** Redis sorted set per card (token, nu PAN): `ZREMRANGEBYSCORE` pentru intrările mai vechi de 60 de secunde, `ZADD` pentru plata curentă, `ZCARD` pentru numărare, toate atomic într-un script Lua, cu TTL pe cheie. Latență de ordinul milisecundelor.
- **Asincron, pe flux de evenimente:** Kafka cu cheia egală cu tokenul cardului (toate evenimentele unui card ajung în aceeași partiție, deci ordonate), Kafka Streams cu fereastră glisantă sau hopping, rezultatul pe un topic de alerte.
- **Fereastră fixă vs. glisantă:** fereastra fixă poate rata 10 plăți în jurul granițelor dintre minute; fereastra glisantă e corectă, dar costă mai mult.
- **Decizia:** nu doar blocare; poți cere SCA suplimentară (step-up), poți pune plata în revizuire manuală sau poți permite și alerta.

### Semnale de senior

- Reguli configurabile fără redeploy (praguri per segment de client sau de comerciant) și cu versiune, pentru audit.
- Comportament la defectare: dacă Redis nu răspunde, fail-open (accepți și marchezi pentru verificare ulterioară) sau fail-closed, decizie de business documentată.
- Măsori rata de fals-pozitive și impactul asupra conversiei; regulile simple sunt prima linie, modelele de scoring vin peste ele.

### Greșeli frecvente

- Numărare în memoria unei singure instanțe, cu mai multe replici.
- Operații Redis separate, neatomice.
- PAN-ul folosit drept cheie.

### Resurse

- Documentație: [Redis sorted sets](https://redis.io/docs/latest/develop/data-types/sorted-sets/).
- Video: [Five Rate Limiting Algorithms](https://www.youtube.com/watch?v=mQCJJqUfn9Y), Hello Byte: fereastra fixă vs. glisantă.

## F7. Explică ciclul de viață al unei plăți cu cardul, de la click pe „Plătește” până la banii în contul comerciantului.

### Ce se așteaptă de la un senior

Fluxul complet, cu actorii corecți, și distincția clară dintre autorizare (blocarea fondurilor), capture, clearing și settlement. Pentru un proiect ca cele din portofoliul Zitec (procesare de carduri, PCI-DSS, 3-D Secure, ISO 8583), acesta e vocabularul de bază.

### Fundamente

- **Actori:** clientul (titularul), comerciantul, PSP-ul sau gateway-ul, acquirer-ul (banca comerciantului), rețeaua de carduri (Visa, Mastercard), issuer-ul (banca titularului).
- **Autorizare (secunde):** datele de card sunt capturate de PSP și înlocuite cu un token; issuer-ul poate cere 3-D Secure (SCA); cererea circulă prin acquirer și rețea, în format ISO 8583; issuer-ul verifică fondurile și riscul și pune un hold pe sumă.
- **Capture:** comerciantul confirmă suma (imediat sau la livrare). Autorizarea neconfirmată expiră după câteva zile; anularea înainte de capture e un void.
- **Clearing și settlement (batch, T+1 sau T+2):** tranzacțiile zilei se schimbă între acquirer și issuer prin rețea, apoi banii se mută efectiv. Comerciantul primește payout-ul minus comisioane, cu un fișier de decontare.
- **După:** refund (inițiat de comerciant) și chargeback (inițiat de titular prin issuer, cu termene și dovezi).

### Semnale de senior

- Distingi CIT (plată inițiată de client, cu SCA) de MIT (plată inițiată de comerciant, de exemplu abonamente, pe baza unui mandat).
- Legi fluxul de sistemele tale: stări ale plății, ledger cu bani în tranzit, reconciliere cu fișierul de decontare, comisioane interchange și de schemă.
- Știi unde apare incertitudinea: autorizare cu timeout, capture parțial, conversie valutară.

### Greșeli frecvente

- „Banii ajung imediat la comerciant după autorizare.”
- Confuzia dintre acquirer și issuer.
- Confuzia dintre refund și chargeback.

### Resurse

- Video: [Overview of the Payment Authorization, Clearing & Settlement Process](https://www.youtube.com/watch?v=kRGhCfh7KMQ), QRC Assurance.
- Video: [Zalando and Adyen show what 3D Secure 2.0 looks like](https://www.youtube.com/watch?v=UAGpV_qGopc), Adyen.
- Documentație: [3D Secure authentication](https://docs.stripe.com/payments/3d-secure), Stripe.
- Documentație: [How disputes work](https://docs.stripe.com/disputes/how-disputes-work), Stripe.
