# Zitec: Senior Java backend cu abilități de lead (fintech): simulări de interviu tehnic

Dec 12, 2026 · @Tudor

## Ce se așteaptă de la un senior Java developer cu responsabilități de lead

Anunțul: „Noi căutăm un senior cu abilități de lead pentru un proiect de fintech”. Evaluarea se face pe trei axe.

1. **Profunzime tehnică.** Java, Spring și bazele de date la nivel de mecanism: de ce funcționează o soluție, ce compromis face și cum se comportă sub încărcare, la concurență și la defectarea unei dependențe. Un senior pornește de la cerințe și constrângeri, nu de la tehnologie, și se gândește la operare: observabilitate, securitate, deploy, recuperare.
2. **Leadership tehnic.** De obicei tech lead, nu people manager: răspunzi de deciziile tehnice ale echipei și de calitatea livrării. Concret: descompui munca și estimezi, documentezi deciziile de arhitectură, stabilești standardele de code review și Definition of Done, dezvolți colegii mai puțin experimentați, negociezi scope-ul cu product owner-ul sau cu clientul, conduci echipa în incidente. Nu se așteaptă evaluări de performanță sau decizii salariale, dar se așteaptă influență reală asupra echipei.
3. **Domeniul financiar.** Corectitudinea vine înaintea vitezei. Vocabularul așteptat: `BigDecimal` și unități minore, idempotency, ledger cu dublă înregistrare, mașini de stări pentru plăți, reconciliere, audit, PSD2 și SCA, PCI-DSS, GDPR, AML și KYC, DORA.

**Contextul Zitec.** Zitec e o firmă de software din București care lucrează ca partener de nearshoring pentru companii europene, inclusiv din fintech și plăți. Proiectul e, foarte probabil, al unui client, iar tech lead-ul este interlocutorul tehnic al echipei Zitec în relația cu clientul. Așteaptă-te la întrebări despre comunicarea cu clientul, estimări, schimbări de scope și echipe distribuite. Interviul poate fi în română sau în engleză, iar uneori există o rundă finală cu clientul, în engleză; exersează răspunsurile cheie în ambele limbi.

## Ce am găsit despre Zitec și fintech (cercetare din 12 decembrie 2026)

Nu există anunțuri Java publice, nici arhivate. Pe job board-ul lor (careers.makeit.software, pe Teamtailor) era un singur rol, de vânzări, iar căutarea „java” nu întorcea nimic. Nici Glassdoor nu are relatări despre interviuri tehnice pentru developeri. Tech stack-ul de mai jos e **dedus din studiile de caz fintech publicate pe zitec.com**, nu e confirmat pentru proiectul tău.

| Proiect (client) | Ce au construit | Tehnologii și standarde numite |
| --- | --- | --- |
| Odero PAY (Token Financial Technologies) | Platformă de plăți online pentru comercianți: onboarding cu KYC/KYB automat, dashboard-uri, SDK-uri, plăți cu cardul și marketplace, în mai puțin de 9 luni | Microservicii, Kubernetes, AWS (Secrets Manager), Terraform, Falco, PCI DSS, ghidurile EBA, BNR, conexiuni cu Banca Transilvania și Romcard, Apple Pay, Google Pay, BNPL |
| Neobancă cu blockchain (client anonim, cu SIBS Romania) | Core banking: KYC, emitere de carduri, raportare zilnică la regulator, admin cu MFA, în 12 luni | Node.js, microservicii, Kubernetes, PCI DSS, ISO 8583, ISO 27001, 3-D Secure, Visa, Mastercard, AML |
| HeyBlu (BNPL, cu eMAG) | Middleware cu 10 microservicii între noul core banking, PSP și e-commerce, pentru aprobarea creditelor în rate | Microservicii, core banking, tranzacții MIT și CIT |
| Pagina de servicii financiare | Nexent Bank (aplicația CardAvantaj), Finqware, 24pay; „40M+ tranzacții pe an pe platforme construite de Zitec” | PSD2, GDPR, AML, PCI DSS, Google Cloud (Gemini pentru etichetarea tranzacțiilor), parteneri Mambu, Databricks, Microsoft și Google |

**Concluzii pentru pregătire:**

- **Sigur:** microservicii, Kubernetes, cloud (AWS, Azure, GCP; sunt parteneri Microsoft și Google), PCI DSS, KYC/AML, integrări cu bănci, procesatori de carduri și PSP-uri.
- **Foarte probabil pentru un proiect Java:** Spring Boot, o bază relațională (PostgreSQL), mesagerie (Kafka sau RabbitMQ), Docker și CI/CD, Terraform. În anunțurile Java din România, Kafka și Kubernetes apar de obicei ca „plus”.
- **Domeniul:** plăți cu cardul (autorizare, capture, decontare, 3-D Secure, ISO 8583), BNPL și credite, integrare cu un core banking (Mambu e partenerul lor), raportare la regulator. Întrebările F7, D4 și D5 de mai jos acoperă exact asta.
- **Procesul:** job board-ul lor spune „3 până la 4 pași”, cu primul răspuns în cel mult 2 săptămâni. Majoritatea rolurilor pot fi full remote în România, cu birouri în București și Brașov.
- **Întrebare de pus recrutorului înainte de interviu:** „Care e stack-ul proiectului și cine face interviul tehnic, Zitec sau clientul?” E o întrebare normală și îți spune exact ce să repeți.

**Cum arată probabil interviul** (ipoteză, nu informație confirmată): 60 până la 90 de minute, cu o prezentare a ta și discuție despre proiecte (10 minute), întrebări tehnice Java și Spring (20 de minute), un exercițiu de design sau de live coding (20 până la 30 de minute), întrebări de leadership (15 minute) și întrebările tale (5 minute). Simulatorul urmează exact structura asta.

**Cum folosești simulările:**

- Alege o rundă sau „Simulare completă”. Citește întrebarea, pornește cronometrul și **răspunde cu voce tare**, ca la interviu. Nu citi răspunsul înainte.
- Apoi deschide punctele cheie și bifează ce ai spus *efectiv*. Scorul e procentul de puncte acoperite.
- Citește răspunsul model și follow-up-urile. Follow-up-urile sunt ce ar întreba un intervievator bun după răspunsul tău.
- Secțiunea **Studiu** are pentru fiecare întrebare ghidul la nivel senior: ce se așteaptă, fundamentele, semnalele care diferențiază un senior, greșelile frecvente, diagrame și resurse (prezentări video și documentație). **Recapitulare** adună toate diagramele, pe runde.
- Repetă întrebările cu scor sub 60% a doua zi.

**Regulile care fac diferența (din simularea anterioară):**

1. Structura fiecărui răspuns: situație, ce am făcut, compromisul (trade-off), rezultatul. 60 până la 120 de secunde.
2. Numește mecanismul concret: outbox, idempotency key, `@Version`, `SELECT ... FOR UPDATE`, Testcontainers.
3. Spune „noi am făcut” sau „eu am făcut” doar când e adevărat. Când nu e, spune „nu am folosit asta în producție, dar așa aș face”. Asta punctează bine.
4. La întrebările de leadership, dă un exemplu real cu un rezultat măsurabil, nu principii generale.
5. Înlocuiește fiecare \[paranteză\] din răspunsurile model cu un detaliu real din proiectele tale.

**Materiale existente pe care le refolosești:** `interview-sheet.md` (saga, outbox, idempotent consumer, Kafka vs RabbitMQ, contract testing, Resilience4j, `@Transactional`, concurență) și `course.md` (code review pentru un serviciu de plăți, cu exercițiu de 20 de minute). Simulările de aici nu le repetă, ci le completează.

# Runda: Prezentare și motivație

## R1. Spune-mi despre tine și despre experiența ta, cu accent pe partea de lead.

Timp: 2 min

### Ce urmărește

Dacă te poți poziționa în 90 de secunde ca senior *și* ca lead, cu un fir roșu clar spre fintech. Intervievatorul își alege de aici întrebările următoare, deci îi lași „cârlige”.

### Puncte cheie

- Ani de experiență și stack-ul principal (Java, Spring Boot, Kafka, baze de date) spuse în prima frază
- Domenii reglementate menționate explicit (banking, healthcare)
- Rolul de tech lead: mărimea echipei și ce responsabilități ai avut
- Un proiect concret cu o problemă grea și cum ai rezolvat-o
- Un rezultat măsurabil (incidente, timp de livrare, performanță)
- Legătura cu rolul: de ce fintech și de ce lead acum
- Ai terminat în sub 2 minute

### Răspuns model

„Sunt inginer Java și Spring Boot cu peste 12 ani de experiență, dintre care \[X\] ca tech lead pentru o echipă de \[N\] dezvoltatori. Am lucrat în banking, automotive, healthcare și retail, deci știu atât domeniile reglementate, unde corectitudinea și auditul vin primele, cât și cele cu volum mare.

Cel mai relevant proiect recent a fost spargerea unui monolit de retail în microservicii cu Java, Spring Boot și Kafka. Ca lead, am stabilit împreună cu arhitectul granițele serviciilor, am introdus saga cu consumatori idempotenți și contract testing între echipe, și am condus code review-urile și deciziile tehnice. Rezultatul a fost \[ex: zero incidente de contract după introducerea testelor, livrări de la o dată pe lună la o dată pe săptămână\].

În banking am lucrat la \[ex: plăți, conturi, raportare\], unde am învățat că o sumă greșită cu un cent e un incident, nu un bug minor.

Acum caut un rol în care să combin partea tehnică cu cea de lead pe un produs fintech, iar modelul vostru, cu echipe care lucrează direct cu clientul, se potrivește cu felul în care îmi place să lucrez.”

### Follow-up

- Câți oameni ai condus și cum arăta o săptămână tipică de-a ta ca lead?
- Ce procent din timp scriai cod ca lead?
- Care a fost cea mai grea decizie tehnică pe care ai luat-o?

### Capcană

Nu recita CV-ul cronologic. Începe cu cine ești acum și ce aduci, apoi un singur proiect în detaliu. Nu spune „am fost lead” fără să spui ce înseamnă asta concret.

## R2. De ce vrei un rol de lead și de ce Zitec?

Timp: 1.5 min

### Ce urmărește

Motivație reală, nu doar „vreau să cresc”. La o firmă de nearshoring contează să-ți placă lucrul cu clienți și echipe diferite.

### Puncte cheie

- Motivație legată de impact (decizii, calitatea echipei), nu de titlu
- Un lucru concret pe care l-ai făcut deja ca lead și ți-a plăcut
- Legătura cu modelul Zitec: proiecte pentru clienți europeni, echipe dedicate
- Interes pentru fintech explicat prin tipul de probleme (corectitudine, fiabilitate)
- Fără critici la adresa angajatorului actual

### Răspuns model

„Ca lead am observat că impactul meu cel mai mare nu e codul pe care îl scriu eu, ci deciziile și obiceiurile pe care le stabilesc în echipă: cum facem review, cum testăm, cum tratăm un incident. Când am introdus \[ex: contract testing\], a dispărut o întreagă categorie de incidente, și asta m-a convins că vreau să fac asta în continuare.

Zitec mă atrage pentru că lucrați ca partener tehnic pentru companii europene, deci echipa are responsabilitate reală pentru livrare, nu doar execută tichete. Îmi place să fiu punctul tehnic de contact cu clientul și să traduc cerințele de business în decizii tehnice.

Iar fintech-ul îmi place pentru că problemele sunt grele în sensul bun: concurență, idempotency, audit, reconciliere. Am mai lucrat în banking și știu cât de mult contează disciplina acolo.”

### Follow-up

- Ce ai face diferit ca lead față de ultimul tău lead?
- Cum arată pentru tine o echipă care funcționează bine?

### Capcană

Citește înainte câteva minute despre Zitec (site, LinkedIn, studii de caz). O frază concretă despre ei valorează mai mult decât trei laude generale.

# Runda: Java core și JVM

## J1. Cum funcționează un HashMap? Ce se întâmplă dacă folosești ca cheie un obiect mutabil?

Timp: 2 min

### Ce urmărește

Înțelegerea internă, nu definiția. Un senior leagă `hashCode`/`equals` de bug-uri reale.

### Puncte cheie

- Array de bucket-uri; indexul se calculează din `hashCode()` (cu biții amestecați)
- Coliziunile: listă înlănțuită, transformată în arbore roșu-negru peste 8 elemente (Java 8+)
- `equals` decide egalitatea în interiorul bucket-ului
- Contractul: obiecte egale trebuie să aibă același `hashCode`
- Resize la load factor 0.75, cu redistribuire
- Cheie mutabilă: dacă se schimbă câmpurile din `hashCode` după inserare, intrarea devine de negăsit
- Nu e thread-safe; alternativa e `ConcurrentHashMap`

### Răspuns model

„Un `HashMap` e un array de bucket-uri. La `put`, ia `hashCode()`-ul cheii, amestecă biții de sus cu cei de jos și calculează indexul cu o mască pe mărimea array-ului. Dacă două chei ajung în același bucket, se înlănțuie într-o listă, iar de la Java 8, peste 8 elemente într-un bucket, lista devine un arbore roșu-negru, ca să nu degenereze la O(n). În bucket, `equals` decide dacă cheia există deja. Când numărul de elemente depășește capacitatea înmulțită cu 0.75, array-ul se dublează și intrările se redistribuie.

De aici vine contractul: dacă două obiecte sunt egale după `equals`, trebuie să aibă același `hashCode`, altfel ajung în bucket-uri diferite și ai duplicate.

Cu o cheie mutabilă: dacă inserez un obiect și apoi îi schimb un câmp folosit în `hashCode`, la `get` se calculează alt bucket și nu-l mai găsesc, deși e încă în map. E o scurgere de memorie și un bug foarte greu de găsit. De aceea folosesc chei imutabile: `String`, `record`-uri sau ID-uri.

Un exemplu din fintech: `BigDecimal` ca cheie e o capcană, pentru că `equals` compară și scale-ul, deci `2.0` și `2.00` sunt chei diferite.”

### Follow-up

- Cum funcționează `ConcurrentHashMap` diferit?
- De ce capacitatea e mereu putere a lui 2?
- Ce se întâmplă cu entitățile JPA în `HashSet` dacă `hashCode` folosește ID-ul generat?

### Capcană

La entități JPA: un `hashCode` bazat pe un ID generat de baza de date se schimbă după `persist`. Soluția uzuală e un `hashCode` constant pe clasă și `equals` pe ID, sau o cheie naturală de business.

## J2. Un serviciu Java în producție își crește memoria până la OutOfMemoryError după câteva zile. Cum investighezi?

Timp: 3 min

### Ce urmărește

Experiență reală de debugging în producție și metodă. Ca lead, tu conduci investigația.

### Puncte cheie

- Întâi stabilizezi: restart controlat sau mai multe instanțe, apoi investighezi
- Distingi heap de non-heap (metaspace, direct buffers, thread stacks)
- Metrici: heap după GC în timp (Micrometer, Grafana); dacă crește după fiecare full GC e leak
- Heap dump: `-XX:+HeapDumpOnOutOfMemoryError` sau `jcmd <pid> GC.heap_dump`
- Analiză cu Eclipse MAT sau VisualVM: dominator tree, retained size
- Cauze tipice: cache-uri fără limită, `ThreadLocal` neșters, listeneri neînregistrați, colecții statice
- Fix plus test plus alertă ca să nu se repete

### Răspuns model

„Prima dată stabilizez: dacă e producție și afectează clienții, fac un restart controlat sau scalez, ca să câștig timp. Dar înainte pornesc JVM-ul cu `-XX:+HeapDumpOnOutOfMemoryError`, ca următoarea cădere să-mi lase un dump.

Apoi mă uit la metrici: heap-ul folosit după fiecare garbage collection, în Grafana prin Micrometer. Dacă memoria scade după GC dar baseline-ul urcă constant, e un leak. Dacă heap-ul e stabil dar procesul crește, problema e în afara heap-ului: metaspace, de exemplu clase generate dinamic, direct buffers sau prea multe thread-uri.

Pentru heap fac un dump cu `jcmd <pid> GC.heap_dump` și îl analizez în Eclipse MAT. Mă uit la dominator tree: ce obiect ține cea mai mare memorie reținută. În practică, cauzele sunt aproape mereu aceleași: un cache făcut cu un `HashMap` static fără evicție, un `ThreadLocal` care nu e șters într-un thread pool, sau listeneri adăugați și niciodată scoși.

\[Exemplu real: noi am avut un cache de \[X\] fără limită; l-am înlocuit cu Caffeine cu `maximumSize` și `expireAfterWrite`.\]

La final: fix, un test care reproduce situația dacă se poate, și o alertă pe heap-ul după GC, ca să prindem problema înainte de OOM.”

### Follow-up

- Ce GC folosiți și de ce? (G1 e default; ZGC pentru latență mică pe heap-uri mari)
- Cum faci un heap dump dintr-un container Kubernetes?
- Ce e diferența dintre `-Xmx` și limita de memorie a containerului?

### Capcană

În containere, `-Xmx` nu e toată memoria procesului. Folosește `-XX:MaxRAMPercentage` și lasă loc pentru memoria non-heap, altfel Kubernetes omoară pod-ul (OOMKilled) fără niciun `OutOfMemoryError` în log.

## J3. Ce aduc virtual threads în Java 21? Le-ai folosi într-un serviciu de plăți?

Timp: 2 min

### Ce urmărește

Cunoașterea limitărilor, nu doar a hype-ului. Un lead judecă dacă merită riscul.

### Puncte cheie

- Thread-uri ieftine gestionate de JVM, montate pe câteva carrier threads
- Ajută la I/O blocant (HTTP, JDBC), nu la lucru CPU-bound
- În Spring Boot: `spring.threads.virtual.enabled=true`
- Limita reală se mută pe resursele partajate: pool-ul de conexiuni DB, rate limit-ul PSP-ului
- Pinning cu `synchronized` înainte de Java 24 și cu cod nativ
- `ThreadLocal` costisitor cu milioane de thread-uri; nu se pun în pool
- Decizie: test de încărcare înainte, introducere treptată

### Răspuns model

„Virtual threads sunt thread-uri gestionate de JVM, nu de sistemul de operare. Sunt foarte ieftine, deci poți avea un thread per cerere chiar și la zeci de mii de cereri simultane. Când un virtual thread se blochează pe I/O, JVM-ul îl dă jos de pe carrier thread și pune altul. Câștigul e la serviciile care stau mult după I/O, nu la cele care calculează.

Într-un serviciu de plăți, care stă după baza de date și după PSP-uri, da, ajută. Dar cu atenție la două lucruri. Unu: blocajul se mută. Dacă am 10.000 de cereri simultane și un pool Hikari de 20 de conexiuni, 9.980 așteaptă pool-ul. Deci limitez explicit concurența spre resursele scumpe, de exemplu cu un `Semaphore` sau cu un bulkhead. Doi: înainte de Java 24, un `synchronized` care face I/O fixează virtual thread-ul pe carrier, și pot rămâne fără carrier-e. Verific bibliotecile și folosesc `ReentrantLock` unde e cazul.

Ca lead nu le-aș activa peste tot dintr-o dată: le-aș porni pe un serviciu, cu un test de încărcare înainte și după, și cu monitorizare pe pool-ul de conexiuni.”

### Follow-up

- Ce e structured concurrency?
- De ce nu pui virtual threads într-un pool?
- Ce e `ScopedValue` și de ce e preferat față de `ThreadLocal`?

### Capcană

Nu spune că virtual threads fac codul „mai rapid”. Fac serviciul să suporte mai multă concurență pe I/O. Latența unei singure cereri rămâne aceeași.

## J4. De ce imutabilitatea e importantă într-un sistem financiar? Cum faci o clasă cu adevărat imutabilă?

Timp: 2 min

### Ce urmărește

Legătura dintre un concept Java și corectitudinea în fintech.

### Puncte cheie

- Obiectele imutabile sunt thread-safe fără lock-uri
- Nu pot fi schimbate pe ascuns după validare (o sumă validată rămâne validă)
- Clasă `final` sau `record`, câmpuri `private final`, fără setteri
- Copii defensive pentru colecții și obiecte mutabile (`List.copyOf`)
- Validare în constructor (compact constructor la record)
- `record` e imutabil doar superficial
- Exemple: `Money`, evenimente, înregistrări de ledger (append-only)

### Răspuns model

„Într-un sistem financiar, imutabilitatea înseamnă două lucruri: siguranță la concurență și încredere. Un obiect imutabil poate fi partajat între thread-uri fără sincronizare. Și o valoare validată nu mai poate fi schimbată după validare, deci un `Money` cu suma pozitivă rămâne pozitiv.

Ca s-o fac imutabilă: clasă `final` sau `record`, toate câmpurile `private final`, fără setteri, validare în constructor și copii defensive. Asta e partea pe care o uită lumea: un `record` cu o `List` înăuntru e imutabil doar superficial, cineva poate face `getItems().add(...)`. De aceea în compact constructor fac `items = List.copyOf(items)`.

Principiul merge și la nivel de date: într-un ledger nu fac `UPDATE` pe o tranzacție greșită, ci adaug o tranzacție de corecție. Istoricul e append-only, deci auditul e gratuit.”

### Follow-up

- Cum ar arăta clasa `Money`? (vezi `course.md`, secțiunea 2)
- Cum modifici un obiect imutabil? (metode „wither” care întorc o copie nouă)

## J5. Explică diferența dintre checked și unchecked exceptions și cum structurezi tratarea erorilor într-un API de plăți.

Timp: 2.5 min

### Ce urmărește

Design de erori la nivel de sistem: ce vede clientul, ce se loghează, ce se reîncearcă.

### Puncte cheie

- Checked: compilatorul te obligă să le tratezi; unchecked: `RuntimeException`
- În Spring, unchecked e convenția; atenție că `@Transactional` face rollback implicit doar pe unchecked
- Excepții de domeniu clare (`InsufficientFundsException`, `DuplicatePaymentException`)
- Un `@RestControllerAdvice` central care le mapează la coduri HTTP
- Format standard de eroare: RFC 9457 Problem Details (`ProblemDetail` în Spring 6)
- Distincția: eroare de business (4xx, nu reîncerci) vs tehnică (5xx/timeout, reîncercabilă)
- Nu expui stack trace-uri sau date sensibile; un correlation ID în răspuns

### Răspuns model

„Checked exceptions sunt verificate la compilare, unchecked moștenesc `RuntimeException`. În Spring folosesc aproape doar unchecked, iar asta contează și la tranzacții: `@Transactional` face rollback implicit doar pe unchecked.

Într-un API de plăți separ două familii. Erorile de business, ca fonduri insuficiente, cont blocat sau plată duplicată, sunt excepții de domeniu care devin 4xx cu un cod de eroare stabil, de exemplu `INSUFFICIENT_FUNDS`, pe care clientul îl poate trata. Nu au sens reîncercate. Erorile tehnice, ca timeout la PSP sau baza de date indisponibilă, devin 5xx sau 503 și sunt reîncercabile, dar doar cu idempotency key.

Toate trec printr-un singur `@RestControllerAdvice`, care întoarce un `ProblemDetail`, formatul RFC 9457, cu un cod de eroare și un correlation ID. Stack trace-ul și detaliile interne rămân în log, cu același correlation ID, ca suportul să găsească imediat cazul. Și nu loghez niciodată numere de card sau date personale.”

### Follow-up

- Ce cod HTTP întorci pentru o plată duplicată? (de obicei 409, sau același răspuns ca prima dată dacă e aceeași cheie de idempotency)
- Ce faci când primești timeout de la PSP: e eroare sau nu?

# Runda: Spring, JPA și baze de date

## S1. Ce niveluri de izolare a tranzacțiilor știi și ce anomalii previn? Ce folosești pentru un transfer între conturi?

Timp: 3 min

### Ce urmărește

Fundamente de baze de date, aplicate pe bani. Diferențiatorul pentru senior.

### Puncte cheie

- Anomalii: dirty read, non-repeatable read, phantom read, lost update, write skew
- READ COMMITTED (default în PostgreSQL), REPEATABLE READ, SERIALIZABLE
- În PostgreSQL REPEATABLE READ e snapshot isolation; SERIALIZABLE detectează write skew
- READ COMMITTED nu previne lost update la read-modify-write
- Pentru transfer: lock pe rânduri (`FOR UPDATE`) sau update atomic condiționat, nu un nivel mai mare de izolare „pe încredere”
- Ordine consistentă a lock-urilor contra deadlock
- La SERIALIZABLE trebuie retry pe eroare de serializare

### Răspuns model

„Anomaliile clasice sunt dirty read, adică citești date necomise, non-repeatable read, adică aceeași citire dă alt rezultat în aceeași tranzacție, și phantom read, adică apar rânduri noi la aceeași interogare. Pe lângă ele, cele care contează la bani sunt lost update și write skew.

În PostgreSQL default-ul e READ COMMITTED. Nu are dirty reads, dar nu te protejează la read-modify-write: două tranzacții citesc soldul 100, amândouă scad 60, și una dintre scrieri se pierde. REPEATABLE READ în PostgreSQL e snapshot isolation și detectează conflictul de update, iar SERIALIZABLE prinde și write skew, de exemplu două retrageri din două conturi legate care verifică împreună o limită. Dar la ambele trebuie să faci retry pe eroarea de serializare.

Pentru un transfer, rămân de obicei pe READ COMMITTED și fac protecția explicită: blochez ambele conturi cu `SELECT ... FOR UPDATE` în ordinea ID-urilor, ca să nu am deadlock, verific soldul, scriu cele două înregistrări în ledger și actualizez soldurile, totul într-o singură tranzacție scurtă. Alternativ, o actualizare atomică condiționată: `UPDATE account SET balance = balance - :x WHERE id = :id AND balance >= :x`, și verific că s-a modificat un rând.”

### Follow-up

- Ce e write skew? Dă un exemplu.
- Ce face `@Version` și când îl preferi față de `FOR UPDATE`?
- Cum setezi izolarea în Spring? (`@Transactional(isolation = ...)`)

### Capcană

Nu spune „pun SERIALIZABLE și gata”. Fără retry pe `40001` (serialization failure), aplicația va arunca erori sub încărcare.

## S2. Ce e problema N+1 în JPA și cum o găsești și o rezolvi?

Timp: 2 min

### Ce urmărește

Experiență practică cu Hibernate și performanța lui.

### Puncte cheie

- O interogare pentru listă plus câte una pentru fiecare asociere lazy
- O găsești din log-ul SQL, statisticile Hibernate sau un test care numără interogările
- Fix: `JOIN FETCH`, `@EntityGraph`, batch fetching (`@BatchSize`, `default_batch_fetch_size`)
- Sau proiecții DTO pentru citiri
- `FetchType.EAGER` nu e soluția
- Atenție la paginare cu `JOIN FETCH` pe colecții (paginare în memorie)
- `open-in-view` dezactivat

### Răspuns model

„N+1 apare când încarci o listă de N entități și apoi accesezi o asociere lazy pe fiecare: o interogare pentru listă și încă N pentru asocieri. Pe 10 rânduri în test nu se vede, pe 10.000 în producție omoară baza de date.

O găsesc din log-ul SQL în dezvoltare sau, mai bine, cu un test care numără interogările, de exemplu cu statisticile Hibernate, ca să nu se întoarcă la un refactoring.

Fix-ul depinde de caz. Pentru o pagină care chiar are nevoie de asociere, `JOIN FETCH` sau `@EntityGraph`. Pentru colecții cu paginare nu folosesc `JOIN FETCH`, pentru că Hibernate paginează în memorie, ci batch fetching cu `default_batch_fetch_size`, care transformă N interogări în N/50. Pentru rapoarte și ecrane de citire prefer proiecții DTO direct din interogare, fără entități deloc.

`EAGER` nu e soluție: mută problema peste tot. Și dezactivez `spring.jpa.open-in-view`, ca lazy loading-ul să nu ascundă interogări în stratul de prezentare.”

### Follow-up

- Ce e `LazyInitializationException` și de ce apare?
- Când ai renunța la JPA în favoarea lui JDBC sau jOOQ?

## S3. Cum faci o migrare de schemă fără downtime, de exemplu redenumirea unei coloane într-un tabel cu 50 de milioane de tranzacții?

Timp: 3 min

### Ce urmărește

Maturitate operațională. Un lead planifică astfel de schimbări, nu le descoperă în producție.

### Puncte cheie

- Migrări versionate (Flyway sau Liquibase), rulate automat și revizuite în code review
- Pattern expand and contract (parallel change)
- Pasul 1: adaugi coloana nouă nullable; aplicația scrie în ambele
- Pasul 2: backfill în batch-uri mici, nu un singur `UPDATE` uriaș
- Pasul 3: aplicația citește din noua coloană; pasul 4: scoți coloana veche într-un release ulterior
- Compatibilitate cu versiunea veche a aplicației în timpul rolling deploy
- Index creat `CONCURRENTLY`; atenție la lock-uri pe tabele mari
- Plan de rollback

### Răspuns model

„Nu redenumesc niciodată direct o coloană folosită, pentru că la un rolling deploy rulează simultan versiunea veche și cea nouă a aplicației, și una dintre ele va crăpa. Folosesc expand and contract, în mai multe release-uri.

Release 1: Flyway adaugă coloana nouă, nullable, fără default costisitor. Aplicația scrie în ambele coloane și citește din cea veche. Apoi un job de backfill copiază datele în batch-uri de câteva mii de rânduri, cu pauze, ca să nu blocheze tabelul și să nu umfle replicarea. Release 2: aplicația citește din coloana nouă, încă scriind în ambele. Release 3, după ce suntem siguri: oprim scrierea în coloana veche și o ștergem.

Pe un tabel mare mai am grijă la lock-uri: creez indexurile cu `CREATE INDEX CONCURRENTLY`, setez un `lock_timeout` ca o migrare să nu blocheze tot traficul, și testez migrarea pe o copie cu volum real înainte.

Fiecare pas are rollback simplu, pentru că versiunea anterioară a aplicației încă funcționează cu schema. Ca lead, asta e o schimbare pe care o planific explicit în sprint, nu o las într-un singur PR.”

### Follow-up

- Cum rulezi migrările în Kubernetes cu mai multe pod-uri? (un singur runner: init job, sau lock-ul Flyway)
- Ce faci dacă backfill-ul durează ore?

## S4. Cum securizezi un API REST de plăți în Spring?

Timp: 3 min

### Ce urmărește

Securitate aplicată, pe straturi. În fintech e obligatorie, nu „nice to have”.

### Puncte cheie

- Autentificare: OAuth2 / OpenID Connect, JWT validat ca resource server (`spring-boot-starter-oauth2-resource-server`)
- Autorizare la nivel de resursă: utilizatorul are voie pe *acest* cont (contra IDOR/BOLA)
- mTLS sau client credentials pentru comunicare service-to-service
- Validarea input-ului (Bean Validation), limite pe sume
- Rate limiting și protecție la brute force
- Fără PAN, CVV sau date personale în log-uri; mascare
- Secrete în vault, nu în cod; TLS peste tot
- Audit log pentru operațiile sensibile
- OWASP API Security Top 10, scanare de dependențe

### Răspuns model

„Pe straturi. Autentificarea o fac cu OAuth2 și OpenID Connect: serviciul e resource server, validează semnătura JWT-ului, expirarea, issuer-ul și audience-ul. Între servicii folosesc client credentials sau mTLS.

Autorizarea e partea pe care o ratează cei mai mulți. Nu e suficient ca utilizatorul să fie logat: trebuie să verific că *acest* cont îi aparține. Cel mai frecvent bug din OWASP API Top 10 e exact ăsta, BOLA: schimbi ID-ul din URL și vezi contul altcuiva. Deci verificarea de ownership e în serviciu, pe fiecare operație, și are teste.

Apoi validare strictă a input-ului cu Bean Validation, cu limite pe sume și monede permise, rate limiting pe endpoint-urile sensibile, și idempotency key obligatoriu la creare de plăți.

La date: TLS peste tot, secretele în Vault sau Key Vault, nu în `application.yml`, nu loghez niciodată PAN, CVV sau date personale, ideal nici nu le stochez și folosesc tokenizarea PSP-ului ca să reduc scope-ul PCI-DSS. Plus un audit log pentru cine a făcut ce și când, și scanare automată a dependențelor în CI.”

### Follow-up

- Unde stochezi JWT-ul în frontend?
- Cum revoci un JWT? (durată scurtă plus refresh token, sau introspecție)
- Ce e scope-ul PCI-DSS și cum îl reduci?

# Runda: Domeniul fintech

## F1. Proiectează un API de creare plăți care e sigur la retry. Ce e un idempotency key și cum îl implementezi?

Timp: 3 min

### Ce urmărește

Cea mai importantă întrebare fintech. Diferența dintre „am auzit de idempotency” și „am implementat-o corect sub concurență”.

### Puncte cheie

- Clientul trimite un header `Idempotency-Key` unic per intenție de plată
- Serverul stochează cheia cu un hash al cererii și răspunsul
- Aceeași cheie și aceeași cerere: întorci răspunsul salvat, fără să procesezi din nou
- Aceeași cheie, cerere diferită: eroare 422 sau 409
- Cerere concurentă cu aceeași cheie: constrângere unică în DB, a doua primește 409 „în procesare”
- Cheia și efectul de business scrise în aceeași tranzacție
- Expirare a cheilor (ex. 24 de ore)
- Propagi cheia și spre PSP

### Răspuns model

„Problema: clientul trimite o plată, primește timeout și nu știe dacă s-a procesat. Dacă reîncearcă fără protecție, plătește de două ori. Soluția e ca clientul să genereze un `Idempotency-Key`, de exemplu un UUID, per intenție de plată, și să-l trimită în header la fiecare încercare.

Pe server am un tabel `idempotency_key` cu cheia ca cheie unică, plus un hash al corpului cererii, starea și răspunsul salvat. Fluxul: încerc să inserez cheia cu starea `IN_PROGRESS`. Dacă reușesc, procesez plata și, în aceeași tranzacție cu efectul de business, salvez răspunsul și starea `COMPLETED`. Dacă inserarea eșuează pe constrângerea unică, citesc rândul: dacă e `COMPLETED` și hash-ul coincide, întorc exact răspunsul salvat; dacă hash-ul diferă, e o greșeală a clientului și întorc 422; dacă e încă `IN_PROGRESS`, întorc 409, ca clientul să reîncerce mai târziu.

Constrângerea unică din baza de date e ce face asta corect sub concurență: două cereri simultane pe instanțe diferite nu pot trece amândouă. Un check în memorie sau în cod nu e suficient.

Mai departe, propag aceeași idempotență spre PSP, folosind cheia lor de idempotency, ca retry-ul meu spre ei să fie și el sigur. Cheile expiră după \[24 de ore\].”

### Follow-up

- Ce faci dacă serviciul cade după ce a apelat PSP-ul, dar înainte de commit?
- Unde ții cheile: Redis sau baza de date? (DB dacă vrei atomicitate cu efectul de business)
- Cum se leagă asta de idempotent consumer în Kafka?

### Capcană

Dacă apelul la PSP e în mijlocul tranzacției, ții o conexiune DB deschisă în timpul unui apel de rețea. Varianta robustă: salvezi plata ca `PENDING` și commit, apelezi PSP-ul, apoi actualizezi starea într-o tranzacție separată. Starea `PENDING` rămasă e rezolvată de un job de reconciliere (vezi F3).

## F2. Ce e un ledger cu dublă înregistrare și de ce nu ții doar un câmp `balance` pe cont?

Timp: 3 min

### Ce urmărește

Înțelegerea modelului contabil, care e baza oricărui sistem de wallet, card sau banking.

### Puncte cheie

- Fiecare tranzacție are cel puțin două înregistrări (debit și credit) care se anulează: suma lor e zero
- Banii nu se creează și nu dispar: se mută între conturi
- Append-only: nu modifici, nu ștergi; corecțiile sunt tranzacții noi (reversal)
- Soldul e derivat din înregistrări; câmpul `balance` e doar un cache sau snapshot
- Audit complet și reconstruirea soldului la orice moment
- Conturi interne: fees, settlement, suspense
- Invarianta verificată automat (suma tuturor înregistrărilor e zero)

### Răspuns model

„Într-un ledger cu dublă înregistrare, fiecare mișcare de bani e o tranzacție cu cel puțin două înregistrări: un debit pe un cont și un credit pe altul, care împreună dau zero. Dacă Ana îi trimite 100 de lei lui Mihai, ledger-ul are minus 100 pe contul Anei și plus 100 pe contul lui Mihai. Dacă există și un comision de 1 leu, am minus 101 la Ana, plus 100 la Mihai și plus 1 pe un cont intern de comisioane. Suma e tot zero.

De ce nu un câmp `balance` simplu: pentru că un `UPDATE balance = balance - 100` nu lasă urme. Nu poți răspunde la „de ce are clientul soldul ăsta?”, nu poți reconstrui soldul la o dată anume, iar un bug sau o scriere concurentă pierdută distruge bani fără să observe nimeni.

Regulile mele: ledger-ul e append-only, fără `UPDATE` și `DELETE`. O greșeală se corectează cu o tranzacție inversă. Soldul e derivat din înregistrări; pot ține un `balance` pe cont ca snapshot pentru performanță, dar se actualizează în aceeași tranzacție cu înregistrările și se poate verifica oricând contra lor. Și am un job care verifică invarianta zilnic: suma tuturor înregistrărilor e zero și fiecare snapshot coincide cu suma înregistrărilor lui.”

### Follow-up

- Cum calculezi soldul rapid pe un cont cu milioane de înregistrări? (snapshot plus delta, sau sold rulant pe fiecare înregistrare)
- Cum modelezi o plată care e „autorizată” dar nu „decontată”? (sold disponibil vs sold contabil; hold-uri)
- Cum tratezi mai multe monede? (un ledger per monedă; schimbul valutar e o tranzacție cu conturi de FX)

### Capcană

Nu tratezi niciodată monede diferite în aceeași sumă. Fiecare înregistrare are suma și moneda ei, iar „suma e zero” se verifică per monedă.

## F3. PSP-ul vă răspunde cu timeout la o plată. Clientul a plătit sau nu? Cum gestionezi stările unei plăți?

Timp: 3 min

### Ce urmărește

Gândirea în stări și eșecuri. Timeout-ul e cel mai periculos caz din plăți: rezultat necunoscut.

### Puncte cheie

- Timeout nu înseamnă eșec: starea e necunoscută
- Mașină de stări explicită: CREATED, PENDING, AUTHORIZED, CAPTURED, FAILED, REFUNDED, cu tranziții permise
- Nu marchezi FAILED și nu reîncerci orbește
- Rezolvare: interoghezi PSP-ul după referința ta, webhook-uri, reconciliere
- Webhook-uri: verifici semnătura, sunt idempotente, pot veni în orice ordine și duplicate
- Tranzițiile protejate contra concurenței (update condiționat pe starea curentă)
- Alertă pe plățile blocate în PENDING

### Răspuns model

„Timeout înseamnă că nu știu. Cererea poate să nu fi ajuns la PSP, sau să fi fost procesată și răspunsul să se fi pierdut. Dacă o marchez FAILED și clientul plătește din nou, risc o dublă încasare. Dacă o marchez SUCCESS, risc să livrez fără bani.

Așa că o las în `PENDING` și o rezolv explicit. Plata are o mașină de stări cu tranziții permise, de exemplu CREATED la PENDING, PENDING la AUTHORIZED sau FAILED, AUTHORIZED la CAPTURED, CAPTURED la REFUNDED. Orice altă tranziție e respinsă. Tranziția se face cu un update condiționat: `UPDATE payment SET status = 'AUTHORIZED' WHERE id = :id AND status = 'PENDING'`, ca un webhook și un job să nu se calce pe picioare.

Starea finală o aflu pe trei căi: webhook-ul PSP-ului, pe care îl verific după semnătură și îl tratez idempotent, pentru că poate veni de două ori sau înaintea răspunsului sincron; un job care interoghează PSP-ul pentru plățile PENDING mai vechi de câteva minute, după referința mea, de aceea trimit mereu o referință unică; și reconcilierea zilnică cu raportul de decontare al PSP-ului, care prinde orice a scăpat.

Și am o alertă: dacă plățile din PENDING mai vechi de \[15 minute\] depășesc un prag, cineva se uită. Clientului îi arăt „plata e în procesare”, nu o eroare.”

### Follow-up

- Webhook-ul de SUCCESS ajunge înainte ca tu să fi salvat plata. Ce faci?
- Cum reconciliezi raportul PSP-ului cu tranzacțiile voastre? (vezi D3)
- Cum implementezi mașina de stări: enum cu tranziții, Spring State Machine sau altceva?

## F4. Ce reglementări trebuie să cunoască un dezvoltator pe un proiect fintech din UE și cum influențează codul?

Timp: 3 min

### Ce urmărește

Nu să fii jurist, ci să știi că reglementările devin cerințe tehnice. Un lead le aduce în discuție devreme.

### Puncte cheie

- PSD2: open banking (API-uri pentru acces la cont și inițiere de plăți) și SCA (autentificare cu doi factori din trei categorii), cu excepții
- PCI-DSS: date de card; reduci scope-ul prin tokenizare și nestocarea PAN/CVV
- GDPR: minimizarea datelor, dreptul la ștergere vs obligația de păstrare, pseudonimizare
- AML/KYC: verificarea identității, monitorizarea tranzacțiilor, raportări
- DORA (din 2025): reziliență operațională, raportare incidente, risc de terță parte
- Consecințe în cod: audit trail, păstrarea datelor, criptare, log-uri fără date sensibile, teste de DR
- Mențiune: PSD3 și Payment Services Regulation în pregătire

### Răspuns model

„Nu sunt jurist, dar pe un proiect fintech din UE patru-cinci reglementări devin cerințe tehnice directe.

PSD2: obligă băncile să ofere API-uri pentru acces la cont și inițiere de plăți către terți, și impune Strong Customer Authentication: doi factori din trei categorii, ceva ce știi, ceva ce ai și ceva ce ești. Pentru plăți online asta înseamnă 3-D Secure, iar în cod un flux cu stări în plus și excepții, de exemplu sume mici sau beneficiari de încredere.

PCI-DSS: dacă atingi date de card, tot ce le atinge intră în audit. Strategia e să reduci scope-ul: tokenizarea la PSP, nu stochezi niciodată CVV-ul, iar PAN-ul nu apare în log-uri.

GDPR: minimizarea datelor și dreptul la ștergere, care intră în conflict cu obligația legală de a păstra tranzacțiile ani de zile. Se rezolvă prin separarea datelor personale de cele tranzacționale și pseudonimizare.

AML și KYC: verificarea identității la onboarding și monitorizarea tranzacțiilor suspecte, deci reguli și scoruri pe fluxul de tranzacții.

Și DORA, aplicabil din ianuarie 2025, care cere reziliență operațională: planuri de recuperare testate, raportarea incidentelor majore și controlul furnizorilor terți, inclusiv cloud.

În practică, asta înseamnă audit trail pe orice operație sensibilă, criptare, politici de retenție, log-uri curate și teste de disaster recovery. Ca lead, le aduc în discuție la începutul unui feature, nu la audit.”

### Follow-up

- Ce e 3-D Secure și unde apare în fluxul de plată?
- Cum implementezi „dreptul de a fi uitat” când trebuie să păstrezi tranzacțiile 5 ani?

### Capcană

Spune doar ce știi sigur. Dacă nu ai lucrat cu o reglementare, spune „o cunosc la nivel de principiu” și arată ce ar însemna în cod.

## F5. Cum reprezinți și calculezi banii în Java? Cum împarți 100 de lei în 3 rate?

Timp: 2 min

### Ce urmărește

Corectitudinea de bază. O greșeală aici te descalifică pe un rol fintech.

### Puncte cheie

- Niciodată `double` sau `float`
- `BigDecimal` construit din `String` sau `valueOf`, sau `long` în unități minore (bani, cenți)
- Monedă explicită (`Currency`, ISO 4217) lângă sumă; un tip `Money`
- `compareTo`, nu `equals`
- Rotunjire explicită (`RoundingMode.HALF_EVEN` sau ce cere businessul) și scale după monedă
- Împărțirea: restul se distribuie (33.34, 33.33, 33.33), suma rămâne exact 100
- În DB: `NUMERIC(19,4)`; în JSON: string sau unități minore

### Răspuns model

„Niciodată `double`: `0.1 + 0.2` nu dă `0.3`. Folosesc `BigDecimal`, construit din `String` sau cu `BigDecimal.valueOf`, sau `long` în unități minore, adică bani. Și nu țin niciodată o sumă fără monedă, așa că am un tip `Money` cu suma și `Currency`, cu scale-ul după moneda respectivă.

Compar cu `compareTo`, pentru că `equals` ia în calcul și scale-ul. Rotunjirea e mereu explicită, cu `RoundingMode` ales de business, de obicei `HALF_EVEN` sau `HALF_UP`.

La împărțirea în rate, dacă fac `100 / 3` rotunjit, am trei rate de 33.33, adică 99.99, și a dispărut un ban. Corect e alocarea: lucrez în unități minore, 10.000 de bani împărțit la 3 dă 3.333 rest 1, deci prima rată primește banul în plus: 33.34, 33.33, 33.33. Suma rămâne exact 100.

În baza de date folosesc `NUMERIC`, iar în JSON trimit suma ca string sau în unități minore, ca să nu treacă printr-un double în JavaScript.”

### Follow-up

- Cine primește banul în plus: prima sau ultima rată? (decizie de business; scrisă explicit și testată)
- Cum aplici un comision de 1.5% corect?

### Cod

```java
static List<Long> allocate(long totalMinor, int parts) {
    long base = totalMinor / parts;
    long remainder = totalMinor % parts;
    List<Long> result = new ArrayList<>(parts);
    for (int i = 0; i < parts; i++) {
        result.add(base + (i < remainder ? 1 : 0));   // primele "remainder" rate primesc un ban în plus
    }
    return result;                                  // allocate(10_000, 3) -> [3334, 3333, 3333]
}
```

## F6. Cum ai detecta în timp real tranzacții suspecte, de exemplu mai mult de 5 plăți de pe același card într-un minut?

Timp: 3 min

### Ce urmărește

Gândire de sistem pe fluxuri de evenimente și compromisuri între latență și precizie.

### Puncte cheie

- Regulile ca evaluare pe un flux de evenimente (Kafka)
- Fereastră glisantă per cheie (card, cont); partiționare pe cheie, ca toate evenimentele unei chei să ajungă la același consumator
- Stare: Redis (sorted set cu timestamp-uri) sau Kafka Streams / Flink cu state store
- Sincron (blochezi plata înainte de autorizare) vs asincron (alertezi după)
- Reguli configurabile, nu hard-codate
- Fals pozitive: cost pentru client; scoruri și revizuire manuală
- Audit: de ce a fost blocată o plată

### Răspuns model

„Prima întrebare e dacă regula trebuie să blocheze plata sau doar să alerteze. Pentru blocare, evaluarea e sincronă în fluxul de autorizare și trebuie să fie de ordinul milisecundelor. Pentru alertă, poate fi asincronă pe un flux de evenimente.

Pentru varianta sincronă, țin în Redis un sorted set per card, cu timestamp-ul fiecărei plăți ca scor. La o plată nouă, într-o singură operație atomică, de exemplu un script Lua, șterg intrările mai vechi de 60 de secunde, adaug plata curentă și număr. Dacă numărul trece de 5, plata merge la verificare suplimentară, de exemplu SCA, sau e respinsă.

Pentru varianta asincronă, publicăm evenimentele de plată în Kafka cu cheia numărul de card tokenizat, deci toate plățile unui card ajung pe aceeași partiție și la același consumator. Cu Kafka Streams fac o fereastră glisantă cu state store, iar alertele merg pe un topic separat.

Regulile le-aș face configurabile, pentru că echipa de risc le schimbă des, și fiecare decizie se salvează cu regula și datele care au declanșat-o, pentru audit și pentru reclamații. Și discut cu businessul costul fals pozitivelor: un client blocat pe nedrept e și el o pierdere.”

### Follow-up

- Ce se întâmplă cu fereastra dacă Redis cade? (fail open vs fail closed: decizie de business)
- Cum testezi regulile fără să blochezi clienți reali? (shadow mode)

## F7. Explică ciclul de viață al unei plăți cu cardul, de la click pe „Plătește” până la banii în contul comerciantului.

Timp: 3 min

### Ce urmărește

Domeniul de bază din proiectele de plăți ale Zitec (Odero PAY, emitere de carduri, Romcard). Un lead trebuie să înțeleagă fluxul ca să ia decizii corecte despre stări, timeout-uri și reconciliere.

### Puncte cheie

- Actorii: cardholder, merchant, PSP sau gateway, acquirer (banca comerciantului), rețeaua de carduri (Visa, Mastercard), issuer (banca clientului)
- Autorizare: issuer-ul verifică fondurile și blochează suma (hold), nu o mută încă
- 3-D Secure (SCA din PSD2) înainte de autorizare, cu excepții
- Capture: comerciantul confirmă încasarea (imediat sau la livrare); autorizarea expiră dacă nu e capturată
- Clearing și settlement: în batch, de obicei T+1 sau T+2; banii ajung la acquirer, apoi la comerciant, minus comisioane
- Refund (operație nouă) vs void (anulezi autorizarea înainte de capture) vs chargeback (inițiat de client prin issuer)
- Mesajele dintre bănci și rețele sunt ISO 8583
- Consecințe pentru sistem: stări separate, reconciliere cu fișierul de decontare, tokenizare pentru PCI DSS

### Răspuns model

„Sunt cinci actori: clientul, comerciantul, PSP-ul sau gateway-ul, acquirer-ul, adică banca comerciantului, rețeaua de carduri, Visa sau Mastercard, și issuer-ul, banca care a emis cardul.

Când clientul apasă „Plătește”, datele cardului merg direct la PSP, tokenizate, ca serverele comerciantului să nu atingă PAN-ul și să rămână în afara scope-ului PCI DSS. Întâi rulează 3-D Secure, cerut de SCA din PSD2: issuer-ul cere confirmarea în aplicația băncii, cu excepții pentru sume mici sau tranzacții inițiate de comerciant.

Urmează **autorizarea**: cererea trece de la acquirer prin rețea la issuer, ca mesaj ISO 8583. Issuer-ul verifică fondurile și riscul și pune un hold pe sumă. Banii nu s-au mutat încă.

Apoi **capture**: comerciantul confirmă încasarea, imediat pentru bunuri digitale sau la livrare pentru produse fizice. Dacă nu capturează în câteva zile, autorizarea expiră. Dacă vrea să anuleze înainte de capture, face un **void**, care eliberează hold-ul fără costuri.

**Clearing-ul și settlement-ul** se fac în batch, de obicei în T+1 sau T+2: rețeaua compensează sumele între bănci, iar comerciantul primește banii minus comisioanele. De aici vine fișierul de decontare pe care îl reconciliem.

După decontare, banii se pot întoarce pe două căi: **refund**, inițiat de comerciant, și **chargeback**, inițiat de client prin bancă, cu dovezi și termene stricte.

Pentru sistem asta înseamnă stări separate pentru autorizat, capturat, decontat, rambursat și contestat, nu un simplu „plătit”, plus un sold disponibil diferit de soldul contabil și reconciliere zilnică.”

### Follow-up

- Ce e diferența dintre CIT și MIT? (customer-initiated vs merchant-initiated, de exemplu abonamente; MIT e de obicei scutit de SCA)
- Ce se întâmplă dacă autorizarea reușește, dar sistemul tău cade înainte să salveze rezultatul? (vezi F3)
- Ce e un network token?

### Capcană

Nu confunda refund cu void sau cu chargeback. Mulți candidați spun „anulăm plata” fără să știe care dintre ele se aplică.

# Runda: System design

## D1. Proiectează un serviciu de wallet: clienții au sold, pot încărca bani cu cardul și pot transfera bani între ei. Pornește de la 1 milion de utilizatori.

Timp: 20 min

### Ce urmărește

Structura gândirii, nu diagrama perfectă. Întrebi cerințele, estimezi, alegi, explici compromisurile, apoi aprofundezi punctele riscante (concurență, idempotency, consistență).

### Puncte cheie

- Clarifici cerințele: funcționale (top-up, transfer, istoric, sold) și nefuncționale (consistență, latență, disponibilitate, audit)
- Estimare de volum: ex. 1M utilizatori, 10 tranzacții pe lună, aprox. 4 pe secundă în medie, de 10 ori la vârf
- Concluzia din estimare: un PostgreSQL bine indexat duce volumul; nu începi cu sharding
- Model de date: account, ledger_entry (append-only), transaction, idempotency_key
- Transfer: o tranzacție DB, lock-uri pe conturi în ordine, verificare de sold, două înregistrări
- Top-up cu card: flux asincron cu PSP, stări, webhook, plata creditată doar după confirmare
- Idempotency key pe toate operațiile de scriere
- Evenimente spre alte servicii prin outbox (notificări, antifraudă)
- Reconciliere zilnică cu PSP-ul și verificarea invariantelor ledger-ului
- Observabilitate, securitate, audit; ce ai face diferit la 100 de milioane de utilizatori

### Răspuns model

**1. Cerințe (2 minute, întrebi cu voce tare).** Funcționale: vezi soldul și istoricul, încarci bani cu cardul, transferi la alt utilizator. Pun întrebări: o singură monedă? Există limite? Transferul trebuie să fie instant? Nefuncționale: consistență strictă pe sold (nu putem pierde sau dubla bani), disponibilitate mare, latență sub o secundă la transfer, audit complet.

**2. Estimare.** 1 milion de utilizatori, să zicem 10 tranzacții pe lună fiecare: 10 milioane pe lună, adică în jur de 4 pe secundă în medie și 40 la vârf. Fiecare tranzacție înseamnă 2-3 înregistrări de ledger. Asta e un volum mic pentru PostgreSQL. Concluzia: nu am nevoie de sharding sau de baze distribuite; aleg simplitatea și consistența unei baze relaționale. Spun asta explicit, pentru că e o decizie de senior.

**3. Componente.** Un API gateway cu autentificare, un `wallet-service` care deține ledger-ul și soldurile, un `payment-service` care vorbește cu PSP-ul pentru top-up, PostgreSQL cu replică, Kafka pentru evenimente spre notificări și antifraudă.

**4. Model de date.**

- `account(id, user_id, currency, balance, version)`: balance e un snapshot.
- `transaction(id, type, status, idempotency_key UNIQUE, created_at)`
- `ledger_entry(id, transaction_id, account_id, amount, currency, created_at)`: append-only.
- `outbox(id, aggregate_id, type, payload, created_at, published_at)`

**5. Transferul (punctul critic).** O singură tranzacție DB: inserez cheia de idempotency; blochez cele două conturi cu `SELECT ... FOR UPDATE` în ordinea ID-urilor, ca să nu am deadlock; verific soldul; inserez cele două înregistrări în ledger; actualizez snapshot-urile; scriu evenimentul `TransferCompleted` în outbox; commit. Dacă ceva eșuează, rollback complet.

**6. Top-up.** Asincron: creez o plată `PENDING`, redirecționez clientul la PSP pentru 3-D Secure, iar soldul îl creditez doar când primesc webhook-ul de confirmare, verificat după semnătură și procesat idempotent. Un job rezolvă plățile rămase în `PENDING`.

**7. Consistență și operare.** Reconciliere zilnică cu raportul de decontare al PSP-ului; un job care verifică invarianta ledger-ului; metrici pe latență, pe plăți blocate și pe eșecuri de lock; audit log.

**8. La scară mai mare.** La 100 de milioane de utilizatori: partiționez ledger-ul pe `account_id`, arhivez înregistrările vechi, mut citirile de istoric pe o replică sau un store separat (CQRS), iar conturile foarte active, de exemplu contul de comisioane, le sparg în sub-conturi ca să nu fie un punct fierbinte pe lock-uri.

### Follow-up

- Contul intern de comisioane e atins de fiecare transfer: e un hotspot pe lock. Cum îl rezolvi?
- Ce se întâmplă dacă cei doi utilizatori sunt în servicii sau baze diferite? (saga cu hold și compensare; vezi `interview-sheet.md` Q2)
- Cum asiguri că evenimentul de notificare nu se pierde dacă Kafka e indisponibil? (outbox)
- Cum testezi că nu se pierd bani sub concurență?

### Capcană

Nu începe cu microservicii, Kafka și Cassandra. Începe cu cerințele și cu estimarea, apoi alege cel mai simplu design care le satisface. Intervievatorii de nivel senior penalizează complexitatea nejustificată.

## D2. Clientul vrea să integreze trei PSP-uri (de exemplu Stripe, Adyen și un procesator local) și să poată schimba între ele dacă unul cade. Cum proiectezi?

Timp: 15 min

### Ce urmărește

Design pentru integrări externe nesigure: abstracție, reziliență, idempotență, și decizii de business (routing).

### Puncte cheie

- Un model de plată intern, independent de PSP; adaptoare per PSP (pattern adapter / port and adapters)
- Routing configurabil: după monedă, țară, cost, rată de succes
- Failover doar pentru erori sigure (conexiune refuzată, 5xx înainte de procesare); niciodată pe timeout fără verificare
- Timeout-uri, circuit breaker per PSP, bulkhead
- Webhook-uri per PSP normalizate în evenimente interne
- Mapare de stări și coduri de eroare per PSP la modelul intern
- Reconciliere separată per PSP
- Tokenurile de card sunt per PSP: failover-ul pe carduri salvate e limitat (network tokens sau vault propriu, cu cost PCI)
- Contract tests sau sandbox-uri pentru fiecare adaptor

### Răspuns model

„Încep cu un model intern de plată care nu știe nimic de PSP: `Payment` cu stări proprii, sumă, monedă, referință internă. În jurul lui, o interfață `PaymentProvider` cu operații ca `authorize`, `capture`, `refund`, `getStatus`, și câte un adaptor per PSP care traduce cererile, stările și codurile de eroare. Asta e arhitectura hexagonală clasică: domeniul nu depinde de Stripe.

Deasupra, un router care alege PSP-ul după reguli configurabile: moneda, țara cardului, costul, rata de succes recentă. Regulile se schimbă fără deploy.

Failover-ul e partea delicată. Pot trece pe alt PSP doar dacă sunt *sigur* că primul nu a procesat plata: conexiune refuzată, circuit breaker deschis sau o eroare explicită de respingere. La timeout nu fac failover direct, pentru că risc să încasez de două ori; întâi interoghez PSP-ul după referința mea. Fiecare PSP are timeout-uri, circuit breaker și bulkhead separate în Resilience4j, ca o cădere a unuia să nu-i afecteze pe ceilalți.

Webhook-urile vin pe endpoint-uri separate per PSP, își verifică semnătura și se transformă în evenimente interne normalizate. Reconcilierea rulează separat pentru fiecare PSP, pe rapoartele lor.

Și o limitare de business pe care o spun clientului devreme: cardurile salvate sunt tokenizate la un PSP anume, deci la failover nu pot folosi tokenul lui Stripe la Adyen. Soluțiile sunt network tokens sau un vault propriu, care însă aduce tot PCI-DSS-ul în scope.”

### Follow-up

- Cum testezi adaptoarele fără să plătești de fiecare dată? (sandbox-uri, WireMock cu răspunsuri înregistrate, contract tests)
- Cum monitorizezi rata de succes per PSP?

## D3. Proiectează reconcilierea zilnică: compari 5 milioane de tranzacții interne cu fișierul de decontare primit de la PSP.

Timp: 15 min

### Ce urmărește

Procesare batch la volum, cu corectitudine și tratarea excepțiilor. Foarte frecvent în fintech și adesea subestimat.

### Puncte cheie

- Intrări: fișierul PSP (CSV sau SFTP sau API) și tranzacțiile interne din ziua respectivă
- Normalizare: același format, sume în unități minore, fus orar (UTC, ziua de decontare)
- Potrivire pe cheie: referința internă trimisă la PSP; apoi pe sumă și monedă
- Rezultate: potrivite, lipsă la noi, lipsă la PSP, sumă diferită, stare diferită
- Spring Batch: chunk-uri, restartabil, skip/retry, joburi idempotente pe dată
- Sau încărcare în tabele de staging și potrivire cu SQL (join-uri pe index)
- Excepțiile merg într-o coadă de investigare pentru operațiuni, cu alerte peste un prag
- Comisioanele și decontarea se înregistrează în ledger
- Raport și audit; rerulare sigură

### Răspuns model

„Reconcilierea răspunde la întrebarea: ce spunem noi că s-a întâmplat coincide cu ce spune PSP-ul și cu banii ajunși efectiv în cont?

Pașii: descarc fișierul de decontare, de exemplu de pe SFTP, și îl încarc într-un tabel de staging. Cu 5 milioane de rânduri, Spring Batch cu citire în chunk-uri și scriere cu `COPY` sau batch insert e simplu și restartabil. Normalizez totul: sume în unități minore, monede, timestamp-uri în UTC și ziua de decontare a PSP-ului, care nu e neapărat ziua calendaristică a noastră.

Potrivirea o fac în baza de date, nu în memorie: un join între staging și tranzacțiile noastre pe referința internă pe care am trimis-o la PSP, cu index. Rezultatul are cinci categorii: potrivite; la PSP dar nu la noi, de exemplu o plată pe care o credem eșuată, cel mai periculos caz; la noi dar nu la PSP; sumă diferită; stare diferită, de exemplu rambursată la ei dar nu la noi.

Potrivitele se marchează, iar comisioanele și suma decontată se înregistrează în ledger. Excepțiile merg într-o coadă de investigare pentru echipa de operațiuni, cu tot contextul, iar peste un prag, de exemplu 0.1% sau orice sumă peste X, se trimite alertă.

Jobul e idempotent pe zi: rulat de două ori pentru aceeași dată produce același rezultat, pentru că fiecare rulare e legată de fișier și de dată. Și rulează pe o replică sau într-o fereastră de trafic mic, ca să nu încarce baza principală.”

### Follow-up

- O plată a fost făcută la 23:59 la noi și apare în fișierul de a doua zi. Cum o tratezi? (toleranță de timp, potrivire pe mai multe zile)
- Ce faci dacă fișierul vine incomplet sau de două ori? (checksum, număr de rânduri, idempotență pe numele fișierului)

## D4. Proiectează un middleware BNPL: un client cumpără în rate pe un site de e-commerce. Middleware-ul primește cererea, cere decizia de credit, creează creditul în core banking și confirmă comanda.

Timp: 20 min

### Ce urmărește

Exact tipul de proiect livrat de Zitec pentru HeyBlu: integrarea mai multor sisteme externe (e-commerce, core banking, PSP, birou de credit) cu cerințe de timp de răspuns, consistență și vârfuri de trafic (Black Friday).

### Puncte cheie

- Clarifici fluxul și SLA-ul: cât poate aștepta clientul în checkout? Decizie sincronă sau asincronă?
- Middleware-ul orchestrează, nu deține logica de credit sau ledger-ul (care sunt în core banking)
- Saga orchestrată cu stări persistate: APPLICATION_RECEIVED, KYC_OK, SCORING_OK, LOAN_CREATED, FIRST_PAYMENT_OK, CONFIRMED, cu compensări
- Idempotency pe cererile de la e-commerce (același ID de comandă nu creează două credite)
- Adaptoare per sistem extern (anti-corruption layer), cu timeout, retry și circuit breaker per integrare
- Răspuns rapid la e-commerce (202 plus callback sau webhook) dacă decizia durează
- Evenimente prin outbox spre notificări și raportare
- Vârfuri de trafic: coadă în față, autoscaling în Kubernetes, rate limit-urile core banking-ului respectate
- Date personale (GDPR), consimțământ, audit, KYC și AML
- Reconciliere între middleware, core banking și PSP

### Răspuns model

**1. Cerințe.** Întreb: cât poate aștepta clientul în checkout, 5 secunde sau câteva minute? Ce sisteme sunt implicate: e-commerce, KYC, scoring sau birou de credit, core banking, PSP pentru avans sau prima rată? Ce volum la vârf, de exemplu Black Friday? Ce se întâmplă dacă creditul e aprobat, dar comanda e anulată?

**2. Rolul middleware-ului.** Orchestrează și traduce. Nu ține logica de credit și nici ledger-ul, care rămân în core banking, ci starea cererii și legăturile dintre sisteme. Asta îl ține mic și ușor de schimbat, de exemplu la o migrare de core banking.

**3. Fluxul ca saga orchestrată.** O entitate `LoanApplication` cu stări persistate: primită, KYC verificat, scoring aprobat, credit creat în core banking, prima plată încasată, confirmată la comerciant. Fiecare pas e o comandă către un sistem extern, cu rezultatul salvat înainte de pasul următor, ca după o cădere orchestratorul să reia de unde a rămas. Fiecare pas are o compensare: dacă confirmarea la comerciant eșuează definitiv, anulez creditul în core banking și rambursez avansul.

**4. API-ul spre e-commerce.** Cererea vine cu ID-ul comenzii ca idempotency key, deci o reîncercare nu creează două credite. Dacă decizia durează mai mult decât SLA-ul checkout-ului, răspund cu 202 și o referință, iar rezultatul îl trimit printr-un webhook semnat sau prin polling.

**5. Integrările.** Câte un adaptor per sistem extern, ca anti-corruption layer: modelul meu nu depinde de formatul core banking-ului. Fiecare are timeout, retry cu backoff doar pe operațiile idempotente, circuit breaker și bulkhead separate.

**6. Vârfurile de trafic.** Cererile intră într-o coadă (Kafka sau SQS), consumatorii scalează automat în Kubernetes, dar respect rate limit-ul core banking-ului cu un limiter, ca să nu-l dau jos de Black Friday. Fac teste de încărcare înainte de campanii.

**7. Conformitate și operare.** Datele personale criptate și minimizate, consimțământul salvat, KYC și AML înainte de acordarea creditului, audit pe fiecare decizie, cu motivul. Dashboard cu cererile blocate pe fiecare stare și reconciliere zilnică între middleware, core banking și PSP.

### Follow-up

- Core banking-ul e indisponibil 30 de minute în timpul unei campanii. Ce vede clientul?
- Orchestrare sau coregrafie aici? De ce? (orchestrare: un flux cu mulți pași externi, vizibilitate și compensări centralizate)
- Cum testezi fluxul complet fără sistemele reale? (WireMock, contract tests, sandbox-uri)
- Cum migrezi de pe un core banking pe altul fără downtime?

## D5. Cum rulezi un serviciu Spring Boot în Kubernetes, în producție, pentru un sistem de plăți?

Timp: 3 min

### Ce urmărește

Toate proiectele fintech ale Zitec rulează pe Kubernetes, iar Odero PAY folosește AWS, Terraform și Secrets Manager. Un lead trebuie să știe ce face aplicația să fie „bună de rulat”, nu doar să compileze.

### Puncte cheie

- Imagine mică și sigură (layered jar sau Buildpacks, utilizator non-root), versiune fixă
- Probe: liveness și readiness din Actuator; readiness nu verifică dependențele externe în mod agresiv
- Graceful shutdown (`server.shutdown=graceful`) pentru a termina cererile și mesajele în curs
- Requests și limits de CPU și memorie; `MaxRAMPercentage`
- Configurația din ConfigMap, secretele din Secrets Manager sau Vault, nu din imagine
- Mai multe replici, PodDisruptionBudget, rolling update compatibil înapoi
- Autoscaling (HPA) pe CPU sau pe lag-ul consumatorului
- Observabilitate: log-uri structurate, metrici Prometheus, tracing (OpenTelemetry)
- Infrastructura ca cod (Terraform, Helm), mediile identice
- Network policies, mTLS, segmentare pentru scope-ul PCI DSS

### Răspuns model

„Pornesc de la imagine: un layered jar sau Buildpacks, pe o imagine de bază mică, rulată ca utilizator non-root, cu tag de versiune fix, niciodată `latest`. Imaginea e scanată în CI.

Aplicația trebuie să coopereze cu Kubernetes. Expun din Actuator probele de liveness și readiness: liveness spune doar dacă procesul e blocat, readiness spune dacă poate primi trafic. Nu pun baza de date în liveness, altfel o cădere a bazei îmi restartează toate pod-urile în buclă. Activez `server.shutdown=graceful`, ca la un deploy pod-ul să termine cererile și mesajele în curs înainte să se oprească, ceea ce e esențial la plăți.

Resursele: requests și limits setate, iar JVM-ul cu `MaxRAMPercentage`, ca să nu fie omorât cu OOMKilled. Configurația vine din ConfigMap, iar secretele din AWS Secrets Manager sau Vault, injectate la rulare, niciodată în imagine sau în Git.

Pentru disponibilitate: minim trei replici pe zone diferite, PodDisruptionBudget, rolling update, deci fiecare versiune trebuie să fie compatibilă cu cea anterioară, inclusiv la schemă (vezi S3). HPA scalează pe CPU, iar consumatorii de mesaje pe lag.

Observabilitate: log-uri JSON cu correlation ID, metrici Prometheus prin Micrometer și tracing cu OpenTelemetry. Totul e definit ca cod cu Terraform și Helm, deci mediile sunt identice.

Și, pentru PCI DSS, segmentarea: serviciile care ating date de card sunt într-un namespace izolat, cu network policies și mTLS, ca restul clusterului să rămână în afara scope-ului.”

### Follow-up

- Un pod e omorât în mijlocul procesării unui mesaj Kafka. Ce se întâmplă? (offset necomis, redelivery, consumator idempotent)
- Care e diferența dintre liveness, readiness și startup probe?
- Cum faci un deploy fără risc pe un serviciu de plăți? (canary, feature flags)

### Capcană

Dacă n-ai lucrat cu Kubernetes în producție, spune-o direct și explică ce ai folosit în loc. Partea de aplicație (probe, graceful shutdown, configurație externă, statelessness) e oricum responsabilitatea developerului.

# Runda: Live coding

## C1. Implementează metoda `transfer(fromId, toId, amount)` între două conturi în memorie, thread-safe, fără deadlock.

Timp: 15 min

### Ce urmărește

Concurență aplicată și comunicare în timp ce scrii cod. Contează să explici înainte ce faci, să tratezi cazurile limită și să spui cum ai testa.

### Puncte cheie

- Clarifici întâi: în memorie, o singură JVM? Ce se întâmplă la fonduri insuficiente?
- Validări: sumă pozitivă, conturi existente, `from != to`
- `BigDecimal` sau `long` pentru sumă
- Lock per cont, nu un lock global (sau explici compromisul)
- Ordinea lock-urilor după ID, ca să eviți deadlock-ul
- `unlock` în `finally`
- Verificarea soldului în interiorul lock-ului (check-then-act atomic)
- Spui cum testezi: multe thread-uri, invarianta suma totală constantă
- Menționezi că în producție, cu mai multe instanțe, lock-ul trebuie să fie în baza de date

### Răspuns model

Spune înainte: „Fac un lock per cont, ca transferurile între conturi diferite să ruleze în paralel. Ca să evit deadlock-ul când A trimite la B și B la A simultan, iau lock-urile mereu în ordinea ID-urilor. Verificarea soldului e în interiorul lock-urilor, altfel am check-then-act.”

```java
public final class Bank {

    private final Map<Long, Account> accounts = new ConcurrentHashMap<>();

    public void transfer(long fromId, long toId, BigDecimal amount) {
        if (amount == null || amount.signum() <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
        if (fromId == toId) {
            throw new IllegalArgumentException("Cannot transfer to the same account");
        }
        Account from = find(fromId);
        Account to = find(toId);

        // lock ordering: always lock the smaller id first -> no circular wait
        Account first = fromId < toId ? from : to;
        Account second = fromId < toId ? to : from;

        first.lock.lock();
        try {
            second.lock.lock();
            try {
                if (from.balance.compareTo(amount) < 0) {
                    throw new InsufficientFundsException(fromId, amount);
                }
                from.balance = from.balance.subtract(amount);
                to.balance = to.balance.add(amount);
            } finally {
                second.lock.unlock();
            }
        } finally {
            first.lock.unlock();
        }
    }

    private Account find(long id) {
        Account a = accounts.get(id);
        if (a == null) throw new AccountNotFoundException(id);
        return a;
    }

    static final class Account {
        final long id;
        final ReentrantLock lock = new ReentrantLock();
        BigDecimal balance;            // guarded by lock
        Account(long id, BigDecimal balance) { this.id = id; this.balance = balance; }
    }
}
```

Apoi spune cum testezi: „Pornesc 50 de thread-uri cu un `ExecutorService`, fiecare face 1.000 de transferuri aleatorii între 10 conturi, pornite simultan cu un `CountDownLatch`. La final verific că suma tuturor soldurilor e aceeași ca la început și că niciun sold nu e negativ. Dacă scot ordonarea lock-urilor, testul se blochează: asta demonstrează deadlock-ul.”

Și închide cu: „În producție, cu mai multe instanțe, lock-urile din JVM nu ajută. Același principiu se mută în baza de date: `SELECT ... FOR UPDATE` pe ambele conturi, în ordinea ID-urilor.”

### Follow-up

- Cum ai citi soldul unui cont fără să blochezi transferurile? (`ReadWriteLock`, sau snapshot)
- Ce ai schimba ca să ai timeout la obținerea lock-ului? (`tryLock` cu timeout și retry)
- Și dacă vrei să transferi atomic din 3 conturi?

### Capcană

`synchronized` pe metodă rezolvă corectitudinea, dar serializează toate transferurile din bancă. E acceptabil ca primă variantă doar dacă spui explicit compromisul și apoi îl îmbunătățești.

## C2. Implementează un rate limiter de tip token bucket: maxim N cereri pe secundă per client.

Timp: 15 min

### Ce urmărește

Algoritmică practică, thread safety, și gândirea „cum ar arăta asta distribuit”.

### Puncte cheie

- Explici algoritmul: găleată cu capacitate, tokenuri reumplute cu o rată constantă, o cerere consumă un token
- Reumplere „leneșă” calculată din timpul scurs, fără thread de fundal
- Stare per client într-un `ConcurrentHashMap` (`computeIfAbsent`)
- Sincronizare per găleată
- Timp injectabil (`Clock` sau `LongSupplier`) pentru teste
- `System.nanoTime()`, nu `currentTimeMillis()` pentru intervale
- Varianta distribuită: Redis cu script Lua atomic, sau Bucket4j
- Memoria: evicția clienților inactivi

### Răspuns model

Spune înainte: „Fiecare client are o găleată cu capacitatea N. Tokenurile se reumplu continuu cu rata N pe secundă. Nu am nevoie de thread de fundal: la fiecare cerere calculez câte tokenuri s-au adunat de la ultima reumplere.”

```java
public final class RateLimiter {

    private final long capacity;
    private final double refillPerNano;
    private final LongSupplier nanoClock;                  // injectable for tests
    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();

    public RateLimiter(long permitsPerSecond, LongSupplier nanoClock) {
        this.capacity = permitsPerSecond;
        this.refillPerNano = permitsPerSecond / 1_000_000_000.0;
        this.nanoClock = nanoClock;
    }

    public boolean tryAcquire(String clientId) {
        return buckets
                .computeIfAbsent(clientId, id -> new Bucket(capacity, nanoClock.getAsLong()))
                .tryConsume();
    }

    private final class Bucket {
        private double tokens;
        private long lastRefill;

        Bucket(long tokens, long now) { this.tokens = tokens; this.lastRefill = now; }

        synchronized boolean tryConsume() {
            long now = nanoClock.getAsLong();
            tokens = Math.min(capacity, tokens + (now - lastRefill) * refillPerNano);
            lastRefill = now;
            if (tokens >= 1) {
                tokens -= 1;
                return true;
            }
            return false;
        }
    }
}
```

Apoi: „Pentru teste injectez un ceas fals și avansez timpul manual, deci testul e determinist, fără `Thread.sleep`. Cu limită 5: primele 5 cereri trec, a 6-a e respinsă, după 200 ms trece încă una.

În producție, cu mai multe instanțe, starea trebuie să fie partajată: Redis, cu un script Lua care face reumplerea și consumul atomic, sau biblioteca Bucket4j cu backend Redis. Și aș adăuga evicția găleților inactive, de exemplu cu un cache Caffeine cu `expireAfterAccess`, altfel map-ul crește la nesfârșit. Răspunsul pentru cererile respinse e HTTP 429 cu header-ul `Retry-After`.”

### Follow-up

- Diferența față de fixed window și sliding window? (fixed window permite rafale duble la granița ferestrei)
- De ce `nanoTime` și nu `currentTimeMillis`? (monoton; nu sare la ajustări de ceas)

## C3. Code review live: găsește problemele din metoda de mai jos și spune în ce ordine le rezolvi.

Timp: 10 min

### Ce urmărește

Ca lead, faci zilnic code review. Se urmărește ce găsești, cum prioritizezi și cum formulezi feedback-ul pentru un coleg.

### Puncte cheie

- `double` pentru bani (blocker)
- Read-modify-write pe sold fără lock sau versiune: lost update sub concurență (blocker)
- Apel la PSP în interiorul tranzacției: conexiune DB ținută în timpul unui apel de rețea; și dacă commit-ul eșuează după încasare? (major)
- Evenimentul trimis în Kafka înainte de commit: dacă tranzacția face rollback, evenimentul a plecat deja (major; soluția e outbox)
- Lipsa idempotenței: retry-ul clientului încasează de două ori (blocker)
- Excepția înghițită și `return null`: clientul nu știe ce s-a întâmplat (major)
- Log cu numărul cardului: încălcare PCI-DSS (blocker)
- Fără validarea sumei (negativ sau zero) și a ownership-ului contului
- Formularea comentariilor: concret, cu scenariu și fix, fără ton personal

### Răspuns model

Codul de analizat:

```java
@Transactional
public Payment pay(Long accountId, double amount, String cardNumber) {
    try {
        log.info("Paying {} with card {}", amount, cardNumber);
        Account acc = accountRepository.findById(accountId).get();
        PspResponse r = pspClient.charge(cardNumber, amount);
        acc.setBalance(acc.getBalance() + amount);
        accountRepository.save(acc);
        Payment p = paymentRepository.save(new Payment(accountId, amount, r.id(), "OK"));
        kafkaTemplate.send("payments", p.getId().toString(), p);
        return p;
    } catch (Exception e) {
        return null;
    }
}
```

Răspuns, în ordinea gravității:

1. **Blocker: date de card în log.** Numărul cardului ajunge în log-uri, încălcare PCI-DSS. Se scoate imediat; cardul ar trebui să vină deja tokenizat de la PSP.
2. **Blocker: `double` pentru bani.** Erori de rotunjire. `BigDecimal` sau `long` în unități minore, plus monedă.
3. **Blocker: fără idempotență.** Dacă clientul reîncearcă după un timeout, cardul e încasat de două ori. Idempotency key cu constrângere unică.
4. **Blocker: lost update pe sold.** Două plăți simultane citesc același sold și una dintre adunări se pierde. `@Version`, lock pesimist sau update atomic.
5. **Major: apel la PSP în tranzacție.** Conexiunea DB e ținută pe durata apelului de rețea, iar dacă salvarea eșuează după încasare, banii sunt luați și noi nu avem nicio înregistrare. Salvez plata `PENDING` și commit, apelez PSP-ul, apoi actualizez starea.
6. **Major: Kafka înainte de commit.** Dacă commit-ul eșuează, evenimentul a plecat deja. Outbox sau `@TransactionalEventListener(phase = AFTER_COMMIT)`.
7. **Major: `catch (Exception) { return null; }`.** Eroarea dispare, tranzacția face commit pe ce a apucat, iar apelantul primește `null`. Las excepțiile să urce la un `@RestControllerAdvice`.
8. **Minor:** `findById().get()` fără mesaj, statusul ca string magic, lipsa validării sumei și a ownership-ului contului.

Cum formulezi un comentariu pentru coleg: „Aici soldul e citit, modificat și salvat fără lock. Dacă două plăți de 50 vin simultan pe un sold de 100, ambele citesc 100 și rezultatul final e 150 în loc de 200. Propun `@Version` pe `Account` și retry pe `OptimisticLockException`. Pot să-ți arăt un exemplu dacă vrei.” Concret, cu scenariu, cu soluție, despre cod, nu despre persoană.

### Follow-up

- Colegul nu e de acord cu comentariul tău despre outbox, zice că e prea complex. Ce faci? (vezi L2)
- Care dintre probleme ar trebui să fie prinsă automat, nu de tine în review? (log-urile cu PAN: regulă de static analysis; teste de concurență)

### Capcană

Exercițiul complet, mai lung, e în `course.md`, secțiunea 10. Dacă ai timp, fă-l și pe acela cu cronometru.

# Runda: Leadership

## L1. Ce face concret un tech lead? Cum îți împarți timpul?

Timp: 2 min

### Ce urmărește

Dacă știi ce înseamnă rolul și dacă ai un echilibru realist între cod și oameni.

### Puncte cheie

- Responsabil de calitatea tehnică și de livrare, nu doar de cod
- Decizii tehnice și arhitectură, documentate (ADR)
- Împărțirea muncii, estimări, identificarea riscurilor devreme
- Code review și standarde (definition of done, testare, observabilitate)
- Mentorat și creșterea oamenilor; delegare
- Interfața cu PO, clientul, alte echipe
- Încă scrie cod (ex. 40-60%), dar nu pe drumul critic
- Exemplu concret din experiența ta

### Răspuns model

„Pentru mine tech lead-ul răspunde de două lucruri: ca echipa să livreze ce trebuie și ca sistemul să rămână sănătos în timp. Restul decurge din asta.

Concret, într-o săptămână: lucrez cu PO-ul la rafinarea cerințelor și pun întrebările tehnice devreme, înainte să intre în sprint. Sparg feature-urile mari în bucăți livrabile și identific riscurile, de exemplu o integrare externă necunoscută, pe care o atac primul. Iau sau facilitez deciziile tehnice și le scriu ca ADR-uri scurte, ca peste un an să știm de ce. Fac code review și țin standardele: teste, observabilitate, securitate. Și petrec timp cu oamenii: pair programming cu juniorii, one-on-one-uri tehnice, delegarea task-urilor care îi fac să crească.

Încă scriu cod, cam \[jumătate\] din timp, dar evit să iau task-urile de pe drumul critic, pentru că sunt des întrerupt și aș deveni gâtul de sticlă. Iau mai degrabă spike-uri, refactorizări sau unelte care deblochează echipa.

\[Exemplu: în proiectul X, echipa de N oameni, am introdus Y și rezultatul a fost Z.\]”

### Follow-up

- Cum știi că echipa ta merge bine? Ce măsori? (lead time, rata de incidente, metrici DORA, moralul)
- Ce faci când nu ai timp să scrii cod deloc?

## L2. Ai avut un dezacord tehnic puternic cu un coleg senior sau cu arhitectul clientului. Cum l-ai gestionat?

Timp: 3 min

### Ce urmărește

Maturitate: argumentezi cu date, asculți, decizi, și susții decizia chiar dacă nu e a ta („disagree and commit”).

### Puncte cheie

- Situație reală, cu miza tehnică explicată pe scurt
- Ai înțeles întâi argumentele celuilalt (ce optimiza el)
- Ai mutat discuția pe criterii obiective: cerințe, riscuri, cost, date, un spike sau prototip
- Ai documentat opțiunile (ADR) și ai implicat pe cine trebuia
- Decizia luată și cum ai susținut-o, chiar dacă nu era a ta
- Relația a rămas bună; rezultatul
- Ce ai învățat

### Răspuns model

Structura STAR, cu un exemplu de genul:

„**Situație:** în proiectul de migrare, un coleg senior voia ca serviciile să comunice sincron prin REST, pentru simplitate. Eu credeam că avem nevoie de evenimente Kafka, pentru că inventarul și plata nu trebuiau să cadă împreună.

**Ce am făcut:** întâi am întrebat ce îl îngrijora. Argumentul lui era real: echipa nu avea experiență cu Kafka, iar debugging-ul asincron e mai greu. Așa că am mutat discuția de la preferințe la criterii: ce se întâmplă când serviciul de plată e indisponibil zece minute, cât costă operațional, ce știe echipa. Am scris un ADR scurt cu cele două variante și am propus un spike de două zile pe fluxul cel mai riscant.

**Rezultat:** spike-ul a arătat că varianta sincronă bloca comenzile la orice cădere a plății, iar el a fost de acord să mergem pe evenimente. Am luat în serios îngrijorarea lui: am pus tracing distribuit și un ghid de debugging, iar el a condus partea de observabilitate.

**Ce am învățat:** un dezacord se rezolvă mai repede cu un experiment mic decât cu o dezbatere. Și dacă decizia ar fi mers în cealaltă parte, aș fi susținut-o la fel, pentru că un lead care sabotează o decizie pierdută distruge încrederea echipei.”

### Follow-up

- Și dacă arhitectul clientului insistă pe o soluție pe care o consideri greșită?
- Când ai cedat tu într-un dezacord?

### Capcană

Nu alege o poveste în care tu ai avut dreptate și celălalt a fost „încăpățânat”. Intervievatorul caută felul în care ai ascultat și cum ai dus discuția spre o decizie.

## L3. Clientul vrea un feature în 2 săptămâni. Echipa estimează 5. Ce faci?

Timp: 3 min

### Ce urmărește

Întrebarea tipică pentru nearshoring. Nici „da” orb, nici „nu” sec: negociezi scope, riscuri și opțiuni, cu transparență.

### Puncte cheie

- Nu accepți termenul pe loc și nici nu îl refuzi pe loc
- Înțelegi de ce 2 săptămâni: ce eveniment de business e în spate
- Verifici estimarea cu echipa: ce e incert, ce e esențial
- Propui opțiuni: scope redus (MVP), etapizare, compromisuri explicite, mai mulți oameni doar unde ajută
- Riscurile și datoria tehnică asumată, spuse explicit și scrise
- Nu sacrifici corectitudinea și securitatea în fintech
- Implici PM-ul sau account managerul Zitec după caz
- Decizia e a clientului, dar informată; follow-up cu progres vizibil

### Răspuns model

„Prima dată întreb de ce 2 săptămâni. De multe ori în spate e un eveniment concret: un lansament, un audit, un partener. Asta îmi spune ce e cu adevărat obligatoriu.

Apoi mă întorc la echipă și verific estimarea: unde e incertitudinea, ce părți sunt mari doar pentru că sunt necunoscute. Și sparg feature-ul în bucăți cu valoare separată.

Revin la client cu opțiuni, nu cu un „nu”. De exemplu: în 2 săptămâni livrăm fluxul principal pentru o singură monedă, cu procesare manuală pentru excepții, iar restul în următoarele 3. Sau: putem face totul în 3 săptămâni dacă renunțăm la raportul X, care poate veni ulterior. Fiecare opțiune are riscurile scrise.

Ce nu negociez într-un proiect fintech: corectitudinea banilor, securitatea și testele pe fluxurile de plată. Pot simplifica UI-ul sau automatizarea, nu idempotența.

Decizia e a clientului, dar informată, și o confirm în scris, împreună cu project managerul. Apoi arăt progres vizibil des, ca să nu existe surprize la final.

\[Exemplu real: am avut situația X, am propus Y, am livrat Z la timp.\]”

### Follow-up

- Și dacă clientul spune „nu mă interesează, trebuie totul în 2 săptămâni”?
- Cum estimezi un lucru pe care echipa nu l-a mai făcut? (spike, intervale, estimare în trei puncte)
- Ce faci dacă la jumătatea sprintului îți dai seama că nu termini?

### Capcană

Nu propune „lucrăm și în weekend” ca soluție. Poate fi un efort excepțional, dar ca plan e semn de lead slab.

## L4. Un dezvoltator din echipa ta livrează constant cod cu bug-uri și întârzieri. Cum procedezi?

Timp: 3 min

### Ce urmărește

Empatie plus fermitate. Cauze întâi, apoi plan concret, măsurabil, și escaladare dacă nu merge.

### Puncte cheie

- Nu tragi concluzii: întâi o discuție privată, unu la unu
- Cauze posibile: neclaritate, lipsă de cunoștințe, probleme personale, task-uri prea mari, onboarding slab
- Feedback concret cu exemple, nu etichete („PR-ul X a avut Y”)
- Plan comun: pair programming, task-uri mai mici, review-uri mai dese, așteptări clare
- Verificări regulate și recunoașterea progresului
- Te uiți și la proces: ce ar fi prins problema (teste, definition of done)
- Escaladare către manager sau HR dacă nu se schimbă nimic, cu documentare
- Exemplu real cu rezultat

### Răspuns model

„Întâi îmi verific propria ipoteză: mă uit la ultimele PR-uri și task-uri, ca să am exemple concrete, nu impresii. Apoi o discuție privată, unu la unu, în care întreb înainte să spun: cum îi merge, ce i se pare greu. De cele mai multe ori cauza e alta decât pare: cerințe neclare, o zonă de cod pe care nu o cunoaște, task-uri prea mari, sau ceva personal.

Feedback-ul îl dau pe fapte: „în ultimele trei PR-uri au lipsit testele pe cazurile de eroare, iar două au ajuns bug-uri în QA”. Apoi stabilim un plan împreună: câteva sesiuni de pair programming pe zona respectivă, task-uri mai mici, ca să primească feedback mai repede, și o așteptare clară, de exemplu teste pe fiecare caz de eroare și PR-uri sub 400 de linii. Ne vedem săptămânal pe asta și recunosc progresul când apare.

Mă uit și la proces: dacă bug-urile ajung până în QA, poate definition of done sau pipeline-ul nostru nu sunt suficiente, și asta e responsabilitatea mea.

Dacă după câteva săptămâni nu se schimbă nimic, implic managerul lui, cu exemplele documentate. La Zitec ar fi probabil people managerul sau delivery managerul.

\[Exemplu real: un coleg care avea X, am făcut Y, după Z săptămâni.\]”

### Follow-up

- Și dacă problema e de atitudine, nu de cunoștințe?
- Cum dai feedback negativ unui coleg mai senior decât tine?

## L5. Ești de gardă, iar la 22:00 plățile încep să eșueze în producție. Ce faci, pas cu pas? Și după?

Timp: 3 min

### Ce urmărește

Calm și metodă în incident, comunicare și cultura de postmortem fără vină (blameless).

### Puncte cheie

- Evaluezi impactul: câți clienți, ce fluxuri, de când
- Declari incidentul și numești roluri: cine investighează, cine comunică
- Comunici devreme cu clientul sau stakeholderii, la intervale regulate
- Prioritate: oprirea impactului (rollback, feature flag, failover), nu găsirea cauzei
- Te uiți la ce s-a schimbat (deploy, config, PSP, certificat expirat)
- Atenție la datele afectate: plăți în stare necunoscută, reconciliere după
- Postmortem fără vină: cronologie, cauză, acțiuni cu responsabili și termene
- Urmărești ca acțiunile să fie chiar făcute

### Răspuns model

„Primul lucru: impactul. Câte plăți eșuează, toate sau doar un PSP, o metodă de plată, de când. Mă uit în dashboard-uri și în log-uri după correlation ID.

Dacă e serios, declar incidentul și împart rolurile, chiar dacă suntem doar doi: unul investighează, altul comunică. Anunț devreme clientul sau stakeholderii, cu ce știm și când revenim, de exemplu la fiecare 30 de minute. Tăcerea e mai rea decât o veste proastă.

Prioritatea e să opresc impactul, nu să găsesc cauza. Întreb: ce s-a schimbat? Un deploy de azi, o configurație, un certificat expirat, un PSP căzut. Dacă a fost un deploy, fac rollback. Dacă e un PSP, rutez pe altul sau opresc fluxul cu un feature flag și afișez un mesaj clar clienților.

După ce impactul s-a oprit, am grijă la date: plățile rămase în stare necunoscută le rezolv prin interogarea PSP-ului și prin reconciliere, ca niciun client să nu rămână încasat fără comandă.

A doua zi: un postmortem fără vină, cu cronologia, cauza reală, de ce nu am prins-o mai devreme și acțiuni concrete, fiecare cu un responsabil și un termen. Și ca lead, verific că acțiunile chiar se fac, nu rămân într-un document.

\[Exemplu real dacă ai: un incident X, cauza Y, ce am schimbat.\]”

### Follow-up

- Cum arată un postmortem bun? Ce întrebări pui?
- Cum previi oboseala echipei de gardă?

## L6. Cum echilibrezi datoria tehnică cu presiunea pentru feature-uri noi?

Timp: 2 min

### Ce urmărește

Dacă știi să vinzi munca tehnică în termeni de business, nu doar să te plângi de cod.

### Puncte cheie

- Datoria tehnică descrisă prin impact de business: incidente, viteză, risc, cost
- Vizibilă: în backlog, estimată, prioritizată cu PO-ul, nu ascunsă
- Buget constant (ex. 15-20% din sprint) sau legată de feature-urile care ating zona
- Regula „lasă codul mai curat” în task-urile curente
- Prioritizezi după risc: ce poate pierde bani sau date întâi
- Exemplu de argument care a convins businessul

### Răspuns model

„Nu vorbesc cu businessul despre „cod urât”, ci despre efecte: „modulul de plăți ne-a dat trei incidente luna asta și orice schimbare acolo durează de două ori mai mult”. Asta se poate prioritiza.

Țin datoria tehnică vizibilă, în același backlog cu feature-urile, estimată și cu impactul scris. Cu PO-ul am convenit de obicei un buget constant, în jur de \[15-20%\] din capacitate, plus regula ca atunci când un feature atinge o zonă problematică, refactorizarea zonei intră în estimarea feature-ului.

Prioritizez după risc. Într-un sistem fintech, tot ce poate pierde sau dubla bani, sau expune date, vine înaintea a ceea ce e doar incomod.

\[Exemplu: am arătat că X ne costa Y ore pe sprint; după refactorizare, Z.\]”

### Follow-up

- Și dacă PO-ul refuză constant?
- Cum decizi între refactorizare și rescriere?

## L7. Preiei un proiect existent al unui client, cu o echipă nouă de 5 oameni. Ce faci în primele 30 de zile?

Timp: 3 min

### Ce urmărește

Specific pentru nearshoring: onboarding pe un sistem străin, construirea încrederii cu clientul și cu echipa, fără să rescrii totul din prima săptămână.

### Puncte cheie

- Întâi asculți și înveți: arhitectură, domeniu, oameni, istoric de incidente
- Întâlniri cu stakeholderii clientului: ce înseamnă succes pentru ei
- Accesuri, mediu local care merge, un prim deploy mic cât mai repede
- Cartografiezi riscurile: părți fără teste, cunoștințe concentrate într-un singur om, dependențe
- Câștiguri rapide vizibile, dar fără schimbări mari în primele săptămâni
- Stabilești cu echipa modul de lucru: review, definition of done, comunicare
- Documentezi ce înveți (onboarding pentru următorii)
- La 30 de zile: o propunere scrisă cu priorități, discutată cu clientul

### Răspuns model

„Prima săptămână ascult. Mă întâlnesc cu oamenii cheie ai clientului: PO-ul, arhitectul, operațiunile, și îi întreb ce înseamnă succes pentru ei și ce îi doare. Citesc arhitectura, ultimele postmortem-uri și backlog-ul de bug-uri.

În paralel, mă asigur că echipa e operațională: accesuri, mediu local funcțional, și un prim schimb mic dus până în producție cât mai repede. Asta arată cum arată pipeline-ul și construiește încredere.

Săptămânile 2-3: cartografiez riscurile. Unde nu sunt teste, ce cunoștințe sunt doar în capul unui singur om de la client, ce dependențe externe sunt fragile. Stabilesc cu echipa regulile de lucru: code review, definition of done, cum comunicăm cu clientul și cine răspunde de ce. Tot ce învățăm documentăm, ca al șaselea om să intre mai repede.

Evit schimbările mari în primele săptămâni: încă nu știu de ce sistemul e cum e, și de multe ori există un motiv.

La 30 de zile, vin la client cu o propunere scrisă: ce am învățat, riscurile principale, ce propun pentru următoarele trei luni și ce câștiguri rapide am livrat deja.”

### Follow-up

- Ce faci dacă descoperi că sistemul are o problemă gravă de securitate?
- Cum construiești încrederea unui client care a avut o experiență proastă cu furnizorul anterior?

## L8. Cum ridici nivelul tehnic al echipei? Cum dezvolți un junior?

Timp: 2 min

### Ce urmărește

Dacă multiplici, nu doar livrezi. Un lead bun face echipa să nu depindă de el.

### Puncte cheie

- Delegare cu context, nu doar task-uri: le explici „de ce”
- Pair programming și code review ca instrumente de învățare (întrebări, nu doar corecturi)
- Task-uri care cresc gradual în dificultate și responsabilitate
- Sesiuni de knowledge sharing, ADR-uri, documentație
- Siguranță psihologică: e ok să greșești și să întrebi
- Rotirea responsabilităților (on-call, review, prezentări) contra „bus factor”
- Exemplu: un om pe care l-ai crescut și ce face acum

### Răspuns model

„Măsura mea e dacă echipa funcționează bine când eu sunt în concediu.

Cu un junior, deleg task-uri puțin peste nivelul lui, cu contextul de business, nu doar cu specificația, și îi las spațiu să greșească în siguranță. În code review pun întrebări în loc să dau soluția: „ce se întâmplă aici dacă mesajul vine de două ori?”. Pentru lucrurile noi fac pair programming, iar apoi îl las să conducă el.

Pentru toată echipa, rotesc responsabilitățile: fiecare face review-uri, fiecare intră în gardă cu cineva mai experimentat, fiecare prezintă la un moment dat o temă tehnică. Asta reduce dependența de un singur om și crește încrederea.

Și creez siguranță: îmi recunosc public greșelile, ca să fie normal să le recunoască și ei.

\[Exemplu: un junior pe care l-am preluat, după un an făcea X singur.\]”

### Follow-up

- Cum gestionezi un senior care nu vrea să facă mentorat?
- Ce faci când cineva din echipă vrea să ia o direcție tehnică pe care o consideri greșită, dar e un lucru mic?

# Runda: Întrebările tale

## Q1. „Aveți întrebări pentru noi?” Alege 3 întrebări și spune-le cu voce tare.

Timp: 2 min

### Ce urmărește

Întrebările tale arată la ce nivel gândești. Un lead întreabă despre echipă, client, decizii și riscuri, nu doar despre beneficii.

### Puncte cheie

- Cel puțin o întrebare despre proiect și client (domeniu, stadiu, arhitectură)
- Cel puțin o întrebare despre rolul de lead (echipă, autonomie, așteptări)
- Cel puțin o întrebare despre cum arată succesul în primele 6 luni
- Nicio întrebare despre salariu sau beneficii în interviul tehnic (sunt pentru HR)
- Ai ascultat și ai legat o întrebare de ce s-a spus în interviu

### Răspuns model

Alege trei dintre acestea:

1. „Ce fel de produs fintech e proiectul și în ce stadiu e: construim de la zero sau preluăm un sistem existent?”
2. „Care e cea mai mare provocare tehnică a proiectului în momentul ăsta?”
3. „Cum arată echipa: câți oameni, ce niveluri, și cine e de partea clientului (arhitect, PO)?”
4. „Cât de mult decid noi tehnic și cât vine impus de client?”
5. „Cum arată succesul pentru persoana din rolul ăsta după primele șase luni?”
6. „Cum gestionați cerințele de conformitate (PCI-DSS, PSD2, DORA) în proiect: există o echipă de securitate sau de compliance la client?”
7. „Cum arată procesul de livrare: cât de des faceți deploy în producție și cine face operațiunile?”
8. „Care sunt următorii pași în procesul de recrutare? Există și o discuție cu clientul?”

### Follow-up

- Ascultă răspunsurile și pune o a doua întrebare pe ce ți s-a spus. Arată interes real.
