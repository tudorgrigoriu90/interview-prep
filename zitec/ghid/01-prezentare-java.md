## R1. Spune-mi despre tine și despre experiența ta, cu accent pe partea de lead.

### Ce se așteaptă de la un senior

Un rezumat de 60–90 de secunde care demonstrează potrivirea cu rolul pe trei axe: profunzime tehnică în Java și Spring, experiență în domenii reglementate și leadership tehnic exercitat efectiv. Intervievatorul își construiește următoarele întrebări din ce spui acum, deci prezentarea e și un instrument de a alege terenul discuției.

### Fundamente

- **Structură:** poziționarea actuală, domeniile relevante, un proiect reprezentativ prezentat ca problemă, decizie și rezultat, contribuția de lead, motivul pentru care rolul se potrivește.
- **Un singur proiect, în profunzime.** Alege-l pe cel mai apropiat de fintech: consistența datelor între servicii, integrări externe, audit, volum.
- **Leadership descris prin acțiuni:** standarde de code review, decizii de arhitectură documentate, mentorat, relația cu clientul sau cu product owner-ul.
- **Rezultate măsurabile:** frecvența livrărilor, incidente eliminate, timp de onboarding, costuri reduse.

### Semnale de senior

- Plantezi deliberat 2–3 subiecte pe care le stăpânești în profunzime (saga, idempotency, contract testing) și ai pregătit continuarea pentru fiecare.
- Vorbești despre impact asupra sistemului și echipei, nu despre lista de tehnologii.
- Spui „eu” pentru deciziile tale și „echipa” pentru rezultatele comune, fără să le amesteci.

### Greșeli frecvente

- Parcurgerea CV-ului cronologic, de la facultate.
- Liste de tehnologii fără context sau rezultat.
- „Am condus o echipă” fără a spune ce decizii ai luat și ce s-a schimbat după.
- Prezentare de peste două minute: intervievatorul pierde firul și nu mai are timp de întrebări.

### Resurse

- Video: [Talking with Tech Leads](https://www.youtube.com/watch?v=iLS6NXMXtLI), Patrick Kua, GOTO 2018. Vocabularul pentru a descrie concret ce face un tech lead.

## R2. De ce vrei un rol de lead și de ce Zitec?

### Ce se așteaptă de la un senior

O motivație credibilă, legată de lucruri pe care le-ai făcut deja, și dovada că ai studiat compania. Intervievatorul verifică dacă înțelegi ce înseamnă rolul (responsabilitate pentru livrare și oameni, nu un titlu) și dacă modelul Zitec, nearshoring pentru clienți europeni, ți se potrivește.

### Fundamente

- **De ce lead:** dovezi că faci deja o parte din muncă (decizii tehnice, mentorat, legătura cu business-ul) și că îți asumi rezultatul echipei, nu doar al tău.
- **De ce Zitec:** proiecte fintech concrete din portofoliul public (plăți cu cardul și PCI-DSS, neobanking cu procesare de carduri, middleware BNPL integrat cu core banking), livrare end-to-end, clienți europeni.
- **De ce acum:** ce cauți în plus față de rolul actual: domeniu, responsabilitate, tip de client.

### Semnale de senior

- Recunoști că rolul presupune mai puțin timp de cod și spui cum gestionezi asta.
- Legi motivația de interesul clientului: un lead bun reduce riscul livrării și crește încrederea clientului în echipa de nearshoring.
- Pui o întrebare de clarificare despre structura proiectului, nu doar despre beneficii.

### Greșeli frecvente

- Motivații generice („vreau să cresc”, „firmă mare”).
- Motivații care sună a evadare din jobul curent.
- Lead prezentat ca promovare sau autoritate, fără referire la responsabilitate.

### Resurse

- Video: [Level Up: Choosing The Technical Leadership Path](https://www.youtube.com/watch?v=h4o0qcq1Kys), Patrick Kua, GOTO 2025.
- Video: [Talking With Tech Leads](https://www.youtube.com/watch?v=F81W-JcRgXM), Patrick Kua, GOTO 2020.

## J1. Cum funcționează un HashMap? Ce se întâmplă dacă folosești ca cheie un obiect mutabil?

### Ce se așteaptă de la un senior

Mecanismul complet, fără ezitări, și mai ales consecințele practice: contractul `equals`/`hashCode`, de ce cheile trebuie să fie imutabile, ce se întâmplă sub concurență și ce alternative alegi.

### Fundamente

- **Structură:** un tablou de bucket-uri cu dimensiune putere a lui 2 (implicit 16). Hash-ul cheii e amestecat (`h ^ (h >>> 16)`) ca biții superiori să conteze, apoi indexul e `hash & (n − 1)`.
- **Coliziuni:** intrările din același bucket formează o listă înlănțuită. Peste 8 intrări într-un bucket, și cu tabelul de cel puțin 64, lista devine arbore roșu-negru: căutarea trece de la O(n) la O(log n).
- **Redimensionare:** când numărul de intrări depășește capacitatea × load factor (0,75), tabelul se dublează și intrările se redistribuie.
- **Contract:** obiecte egale trebuie să aibă același `hashCode`. Căutarea folosește `hashCode` pentru bucket și `equals` pentru intrare.
- **Cheie mutabilă:** dacă modifici un câmp folosit în `hashCode` după inserare, intrarea rămâne în bucket-ul vechi. `get` caută în alt bucket și întoarce `null`; intrarea devine practic inaccesibilă, dar ocupă memorie.

### Semnale de senior

- Cheile sunt imutabile: `record`, `String`, identificatori de tip valoare. Pentru entități JPA, `equals`/`hashCode` pe un identificator stabil, nu pe ID-ul generat la persistare.
- `HashMap` nu e thread-safe: modificări concurente pot pierde scrieri; în Java 7 redimensionarea concurentă putea produce chiar un ciclu în listă. Sub concurență: `ConcurrentHashMap`, cu operații atomice ca `computeIfAbsent` și `merge`.
- Când contează ordinea: `LinkedHashMap` (ordinea inserării, bază pentru un cache LRU) sau `TreeMap` (ordine sortată).
- Pre-dimensionarea pentru volume mari cunoscute evită redimensionări repetate.

### Greșeli frecvente

- „Căutarea e O(1)” fără nuanța coliziunilor și a arborelui.
- Confuzia între `ConcurrentHashMap` și `Collections.synchronizedMap`.
- `hashCode` suprascris fără `equals`, sau invers.

### Resurse

- Video: [Java HashMap Internals Explained](https://www.youtube.com/watch?v=k94ioAo_fkw), Techie Book: coliziuni, bucket-uri, treeify, resize.
- Documentație: [HashMap, Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html).

## J2. Un serviciu Java în producție își crește memoria până la OutOfMemoryError după câteva zile. Cum investighezi?

### Ce se așteaptă de la un senior

O metodă de investigație structurată, pe date, și cunoașterea diferenței dintre memoria heap și memoria totală a procesului în container. Intervievatorul vrea să vadă că știi să diagnostichezi în producție fără să ghicești și că pui în loc protecții pentru data viitoare.

### Fundamente

- **Simptomul corect:** un leak se vede în nivelul heap-ului *după* GC, care urcă în timp. Un heap care crește și scade în dinți de fierăstrău e normal.
- **Tipul erorii:** `Java heap space`, `Metaspace` (class loader leak, de obicei la redeploy sau generare de clase), `unable to create native thread`, `Direct buffer memory` (Netty, NIO).
- **Container:** pod-ul poate fi omorât de kernel (OOMKilled, exit code 137) fără `OutOfMemoryError` în log, dacă heap + metaspace + stive + memorie directă + code cache depășesc limita. Heap-ul se dimensionează ca procent din limita containerului (`-XX:MaxRAMPercentage`), cu loc pentru non-heap.
- **Instrumente:** metrici JVM prin Micrometer și Prometheus (heap după GC, GC pause, thread-uri), `-XX:+HeapDumpOnOutOfMemoryError`, `jcmd <pid> GC.heap_dump`, Java Flight Recorder pentru alocări, Native Memory Tracking pentru non-heap.
- **Analiza dump-ului:** Eclipse MAT, histograma claselor și dominator tree; urmărești lanțul de referințe către GC root (cine ține obiectele în viață).
- **Cauze tipice:** cache-uri fără limită sau expirare, colecții statice, listener-i neînregistrați, `ThreadLocal` neșters în pool-uri de thread-uri, sesiuni Hibernate lungi care acumulează entități.

### Semnale de senior

- Întâi stabilizezi producția (restart controlat, mai multe replici, limită temporară), apoi investighezi pe dump, nu pe intuiție.
- Atenție la dump-urile de producție: conțin date personale și, într-un sistem de plăți, potențial date de card. Se manipulează ca date sensibile.
- Corecția are test de regresie sau un test de încărcare care o confirmă, plus o alertă pe heap-ul după GC.

### Greșeli frecvente

- „Măresc -Xmx”: amână incidentul și îl face mai scump.
- Confuzia dintre OOMKilled și `OutOfMemoryError`.
- Analiza unui singur dump, fără comparație în timp.

### Resurse

- Video: [Eclipse Memory Analyzer Tool](https://www.youtube.com/watch?v=sLoifF_YA4w), Kevin Grigorenko.
- Documentație: [Eclipse Memory Analyzer (MAT)](https://eclipse.dev/mat/).
- Documentație: [Introduction to Garbage Collection Tuning, Java SE 21](https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html).
- Documentație: [Deploying to the Cloud, Spring Boot](https://docs.spring.io/spring-boot/how-to/deployment/cloud.html).

## J3. Ce aduc virtual threads în Java 21? Le-ai folosi într-un serviciu de plăți?

### Ce se așteaptă de la un senior

Înțelegerea modelului (de ce cresc capacitatea fără să crească viteza), a limitelor și a efectelor asupra resurselor partajate. Răspunsul bun e o decizie argumentată pentru serviciul concret, nu entuziasm.

### Fundamente

- **Model:** virtual threads sunt gestionate de JVM și rulează pe un număr mic de carrier threads (platform threads, implicit în jur de numărul de nuclee). La o operație de I/O blocantă, thread-ul virtual se demontează de pe carrier și stiva lui se parchează în heap.
- **Beneficiul:** stilul de programare blocant, simplu de citit și de depanat, cu concurență de ordinul zecilor sau sutelor de mii de cereri. Ajută la încărcări dominate de I/O, nu la cele de CPU.
- **Spring Boot 3.2+:** `spring.threads.virtual.enabled=true` mută Tomcat și executorii pe virtual threads.
- **Pinning:** în Java 21, un thread virtual blocat în interiorul unui bloc `synchronized` sau într-un apel nativ rămâne prins pe carrier. Se diagnostichează cu `-Djdk.tracePinnedThreads` și evenimente JFR. JDK 24 (JEP 491) elimină pinning-ul pentru `synchronized`.
- **Nu se pun în pool:** se creează unul per sarcină. `ThreadLocal` costă memorie la scară mare; în viitor, scoped values.

### Semnale de senior

- Blocajul se mută pe resursele partajate: pool-ul de conexiuni la baza de date, limitele de rată ale PSP-ului. Fără semafoare sau bulkhead-uri, 10.000 de cereri concurente pot epuiza pool-ul și pot declanșa limitarea la PSP.
- Pentru un serviciu de plăți dominat de I/O (bază de date, PSP, Kafka), răspunsul e „da, cu măsurători”: test de încărcare, verificarea pinning-ului în bibliotecile folosite, limite explicite de concurență.
- Comparația cu programarea reactivă: aceeași scalabilitate pentru I/O, cu cod mai simplu și stack trace-uri lizibile; reactivul rămâne relevant pentru backpressure și fluxuri.

### Greșeli frecvente

- „Sunt mai rapide.” Latența unei cereri nu scade.
- Folosirea lor pentru sarcini de CPU.
- Ignorarea pool-ului de conexiuni.

### Resurse

- Video: [Project Loom: Modern Scalable Concurrency for the Java Platform](https://www.youtube.com/watch?v=EO9oMiL1fFo), Ron Pressler.
- Video: [Are Virtual Threads Going to Make Reactive Programming Irrelevant?](https://www.youtube.com/watch?v=e9RsTS2sVW0), José Paumard, Jfokus.
- Documentație: [Virtual Threads, Java SE 21](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html).
- Documentație: [About Pool Sizing, HikariCP](https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing).

## J4. De ce imutabilitatea e importantă într-un sistem financiar? Cum faci o clasă cu adevărat imutabilă?

### Ce se așteaptă de la un senior

Legătura dintre imutabilitate și corectitudine: siguranță la concurență fără sincronizare, invarianți verificați o singură dată, istoric auditabil. Tehnic, cunoașterea capcanelor: imutabilitate superficială, colecții, serializare.

### Fundamente

- **Reguli:** clasă `final` (sau `record`), câmpuri `private final`, fără setteri, validare în constructor, copii defensive la intrare și la ieșire pentru orice componentă mutabilă.
- **Record-urile sunt imutabile doar superficial:** un `record` cu o `List` păstrează referința primită. Constructorul compact cu `List.copyOf(items)` rupe legătura și întoarce o listă nemodificabilă.
- **Tipuri de valoare pentru domeniu:** `Money(amount, currency)`, `AccountId`, `PaymentId`. Împiedică amestecarea monedelor și a identificatorilor și centralizează validarea.
- **Folosire:** chei în hărți și cache-uri, mesaje și evenimente, obiecte partajate între thread-uri fără lock-uri.
- **La nivel de date:** evenimentele și înregistrările din ledger sunt append-only; o corecție e o înregistrare nouă, nu o modificare.

### Semnale de senior

- Legi conceptul de audit și de reglementare: o tranzacție înregistrată nu se modifică, se compensează.
- Menționezi costul (alocări suplimentare) și că, în practică, e neglijabil față de beneficii; GC-ul modern gestionează bine obiectele scurte.
- Știi limitele: entitățile JPA nu pot fi complet imutabile; separi modelul de persistență de obiectele de valoare.

### Greșeli frecvente

- „`final` face obiectul imutabil.” Face doar referința constantă.
- `Collections.unmodifiableList` fără copie: o vedere peste lista originală, care se poate schimba în continuare.
- Getteri care întorc array-uri sau colecții interne.

### Resurse

- Documentație: [Record Classes, Java SE 21](https://docs.oracle.com/en/java/javase/21/language/records.html).
- Documentație: [Accounting for Developers, Part I](https://www.moderntreasury.com/journal/accounting-for-developers-part-i), Modern Treasury: de ce înregistrările financiare sunt imutabile.

## J5. Explică diferența dintre checked și unchecked exceptions și cum structurezi tratarea erorilor într-un API de plăți.

### Ce se așteaptă de la un senior

O strategie coerentă de erori la nivelul întregului serviciu: clasificare, traducere la granițe, contract stabil pentru clienți, semantică de retry și observabilitate. Diferența checked/unchecked e doar punctul de plecare.

### Fundamente

- **Checked:** verificate la compilare, obligă apelantul să le trateze sau să le declare. Potrivite pentru condiții recuperabile pe care apelantul chiar le poate gestiona. **Unchecked:** `RuntimeException`, pentru erori de programare sau condiții pe care apelantul direct nu le poate repara.
- **În Spring:** convenția e unchecked. `@Transactional` face rollback implicit doar pentru unchecked și `Error`; pentru checked trebuie `rollbackFor`.
- **Ierarhie de domeniu:** excepții de business (`InsufficientFundsException`, `PaymentDeclinedException`) separate de cele tehnice (timeout, indisponibilitate). Excepțiile din bibliotecile PSP-ului se traduc în adaptor, la graniță.
- **Contract HTTP:** un `@RestControllerAdvice` central care întoarce `ProblemDetail` (RFC 9457), cu un cod de eroare stabil, mesaj sigur și un identificator de corelare. 4xx pentru erori de business și validare, 5xx pentru erori tehnice, 409 pentru conflicte de stare.
- **Retry:** doar pentru erori tranzitorii, cu backoff exponențial și jitter, și numai pentru operații idempotente sau protejate cu idempotency key.

### Semnale de senior

- Distingi „refuzat” de „necunoscut”: un timeout la PSP nu e eșec, e o plată în stare PENDING care se verifică ulterior.
- Logurile au context (correlationId, ID-ul plății), dar niciodată PAN, CVV sau date personale complete.
- Nu înghiți excepții; dacă le tratezi, decizia e explicită și observabilă (metrică, log).
- Erorile de business nu poluează alertele: alertezi pe rata de 5xx și pe erori tehnice, nu pe refuzuri de card.

### Greșeli frecvente

- `catch (Exception e) { log; return null; }`.
- Stack trace-uri sau mesaje interne trimise clientului.
- Retry pe orice eroare, inclusiv pe refuzuri de business.

### Resurse

- Documentație: [RFC 9457: Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457).
- Documentație: [Error Responses, Spring Framework](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html).
- Documentație: [CircuitBreaker, Resilience4j](https://resilience4j.readme.io/docs/circuitbreaker).
