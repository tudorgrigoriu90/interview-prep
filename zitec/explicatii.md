# Explicații pe înțeles pentru toate întrebările din simulator

Dec 12, 2026 · @Tudor

Fiecare întrebare din `simulari.md` are aici o explicație de la zero: ce înseamnă fiecare termen, cum funcționează lucrurile pas cu pas, cu exemple din viața reală, și apoi cum transformi asta în răspunsul de la interviu. Citește explicația o dată, apoi închide fișierul și răspunde cu voce tare în simulator.

Fiecare explicație are aceeași structură:

- **Ideea în două fraze:** dacă reții doar atât, tot ai ceva de spus.
- **Pas cu pas:** mecanismul explicat simplu, cu o analogie.
- **Cum o spui la interviu:** ordinea în care pui ideile în răspuns.
- **Cuvinte de reținut:** termenii pe care intervievatorul vrea să-i audă, fiecare explicat într-o frază.

## R1. Spune-mi despre tine și despre experiența ta, cu accent pe partea de lead.

**Ideea în două fraze.** Prezentarea nu e o recitare a CV-ului, ci o reclamă de 90 de secunde care răspunde la întrebarea „de ce te-am angaja pe tine pentru *acest* rol?”. Rolul cere trei lucruri (senior Java, lead, fintech), deci prezentarea ta trebuie să atingă exact aceste trei lucruri, cu câte o dovadă concretă.

**Pas cu pas.** Gândește-te la prezentare ca la un trailer de film: nu povestești tot filmul, ci arăți cele mai bune scene, ca spectatorul să vrea să vadă restul. Intervievatorul își alege întrebările următoare din ce spui acum, deci tu decizi pe ce teren se joacă interviul.

Construiește-o în cinci bucăți, în ordinea asta:

1. **Cine ești acum, într-o frază.** „Sunt inginer Java și Spring Boot cu peste 12 ani de experiență, dintre care X ca tech lead.” Nu începe cu „am terminat facultatea în...”. Prima frază trebuie să conțină cuvintele din anunț: senior, Java, lead.
2. **Unde ai lucrat, grupat după ce contează pentru ei.** Nu enumera firmele, ci domeniile: „am lucrat în banking, healthcare, automotive și retail”. Apoi spune de ce contează: „deci știu domeniile reglementate, unde corectitudinea și auditul vin primele”. Fintech-ul e un domeniu reglementat, așa că banking-ul și healthcare-ul sunt dovada ta că știi ce înseamnă.
3. **Un singur proiect, în detaliu.** Alegi proiectul cel mai apropiat de rol (migrarea monolitului la microservicii cu Kafka). Spui problema grea (consistența datelor între servicii, contractele dintre echipe) și cum ai rezolvat-o (saga, consumatori idempotenți, contract testing). Aceste cuvinte sunt „cârlige”: intervievatorul va întreba despre ele, iar tu ai deja răspunsurile pregătite în `interview-sheet.md`.
4. **Partea de lead, concret.** „Am condus o echipă de N oameni” nu spune nimic. Spune ce făceai: „am stabilit standardele de code review, am luat deciziile de arhitectură împreună cu arhitectul, am făcut mentorat cu doi juniori”. Și un rezultat cu număr: „incidentele de contract au dispărut”, „am trecut de la un release pe lună la unul pe săptămână”.
5. **Legătura cu ei.** De ce acest rol: fintech plus lead, într-o firmă care lucrează direct cu clienții.

**Exemplu de greșeală.** „Am început ca junior la firma X în 2012, unde am făcut PHP, apoi m-am mutat la Y, unde...” După 90 de secunde de genul ăsta, intervievatorul nu știe nimic relevant despre tine și tu ai pierdut controlul interviului.

**Cum o spui la interviu.** Cronometrează-te. Sub 2 minute. Termină cu o frază care închide clar („...și de aceea rolul ăsta mi se potrivește”), ca intervievatorul să știe că poate pune o întrebare.

**Cuvinte de reținut.**

- **Tech lead:** omul care răspunde de deciziile tehnice și de calitatea livrării unei echipe. Încă scrie cod.
- **Domeniu reglementat:** un domeniu în care legea impune reguli asupra software-ului (bănci, sănătate). Înseamnă audit, securitate, păstrarea datelor.
- **Cârlig:** un detaliu pe care îl menționezi intenționat ca să fii întrebat despre el.

## R2. De ce vrei un rol de lead și de ce Zitec?

**Ideea în două fraze.** Intervievatorul verifică dacă vrei rolul pentru ce face, nu pentru titlu sau bani, și dacă înțelegi ce fel de firmă e Zitec. Răspunsul bun leagă un lucru pe care l-ai trăit ca lead de ce face Zitec concret.

**Pas cu pas.** Sunt de fapt două întrebări lipite.

**„De ce lead?”** Un răspuns slab: „vreau să cresc”, „e următorul pas în carieră”. Sunt adevărate, dar le spune oricine. Un răspuns bun pornește de la o descoperire personală: „ca lead am văzut că impactul meu cel mai mare nu e codul meu, ci obiceiurile pe care le stabilesc în echipă”. Apoi o dovadă: un lucru pe care l-ai introdus și care a schimbat ceva (contract testing, un proces de code review, un postmortem). Asta arată că ai deja experiența și că îți place partea cu oamenii, nu doar titlul.

**„De ce Zitec?”** Aici trebuie să știi ce e Zitec. Pe scurt:

- e o firmă din București, cu aproximativ 500 de oameni și peste 20 de ani de activitate;
- face software pentru alți clienți, mulți din Europa (asta se numește „nearshoring”: lucrezi pentru o firmă străină, dar dintr-o țară apropiată, în același fus orar aproximativ);
- are proiecte fintech reale: o platformă de plăți online (Odero PAY), un sistem de credite în rate pentru eMAG (HeyBlu), un core banking pentru o neobancă, aplicația de card a Nexent Bank.

Deci răspunsul tău spune: îmi place să fiu fața tehnică a echipei în fața clientului, iar voi faceți exact proiectele de fintech care mă interesează. Dacă poți, menționează un proiect al lor pe nume: „am citit despre platforma de plăți pe care ați construit-o în nouă luni”. Asta arată că ți-ai făcut temele.

**Analogie.** E ca la o cerere în căsătorie: „pentru că e timpul să mă însor” e un motiv prost. „Pentru că lângă tine...” e un motiv bun. Vorbește despre ei și despre ce ai trăit, nu despre nevoile tale generale.

**Ce să eviți.** Nu critica angajatorul actual („acolo e haos”). Intervievatorul se gândește imediat că așa vei vorbi și despre ei. Dacă ești întrebat de ce pleci, răspunde cu ce cauți, nu cu ce fugi.

**Cum o spui la interviu.** Trei bucăți: ce ai descoperit ca lead (cu un exemplu), de ce modelul Zitec ți se potrivește (lucrul direct cu clientul, responsabilitate pentru livrare), de ce fintech (probleme grele de corectitudine, ai mai lucrat în banking). Sub 90 de secunde.

**Cuvinte de reținut.**

- **Nearshoring:** externalizare către o țară apropiată (România pentru clienți din Germania, Olanda, Marea Britanie).
- **Fintech:** firme care fac servicii financiare cu tehnologie: plăți, portofele electronice, credite online, bănci digitale.

## J1. Cum funcționează un HashMap? Ce se întâmplă dacă folosești ca cheie un obiect mutabil?

**Ideea în două fraze.** Un `HashMap` e un dulap cu multe sertare numerotate: din cheie se calculează un număr (`hashCode`), numărul îți spune în ce sertar să cauți, iar în sertar compari cu `equals`. Dacă schimbi cheia după ce ai pus-o în dulap, numărul calculat se schimbă și cauți în alt sertar, deci nu mai găsești obiectul, deși e acolo.

**Pas cu pas.**

Imaginează-ți o garderobă la teatru cu 16 cârlige. Când îți lași haina, garderobiera nu o pune la întâmplare: se uită la numele tău, face un calcul (de exemplu numărul de litere), și pune haina la cârligul cu acel număr. Când revii, face același calcul și merge direct la cârligul bun, fără să caute prin toate. Asta e ideea de hash: din cheie calculezi direct locul, deci căutarea e foarte rapidă, aproape instant, indiferent câte haine sunt (în limbaj tehnic: O(1), timp constant).

În Java:

1. **`put(cheie, valoare)`:** Java apelează `cheie.hashCode()`, care întoarce un număr întreg. Din acest număr calculează indexul sertarului (de fapt `hash & (n - 1)`, adică restul împărțirii la numărul de sertare, dar mai rapid). Sertarul se numește **bucket**.
2. **Coliziunea:** două chei diferite pot ajunge în același bucket (doi oameni cu nume de aceeași lungime). Atunci în bucket se face o mică listă cu ambele perechi. Ca să afle care e a ta, Java folosește `equals()`.
3. **Prea multe coliziuni:** dacă într-un singur bucket se adună peste 8 elemente, Java 8+ transformă lista într-un arbore (arbore roșu-negru), ca să nu cauți element cu element.
4. **Resize:** când dulapul se umple peste 75% (load factor 0.75), Java face un dulap de două ori mai mare și mută toate elementele în sertarele noi. E o operație scumpă, de aceea, dacă știi că vei avea un milion de elemente, poți da capacitatea de la început.

**Contractul `equals` și `hashCode`.** Regula de aur: dacă două obiecte sunt egale (`a.equals(b)` e `true`), trebuie să aibă același `hashCode`. Dacă suprascrii `equals` și uiți de `hashCode`, două obiecte „egale” ajung în sertare diferite, iar map-ul va ține duplicate. De aceea IDE-ul le generează mereu împreună, iar un `record` le generează automat corect.

**Cheia mutabilă (partea a doua a întrebării).** „Mutabil” înseamnă că obiectul se poate schimba după ce a fost creat (are setteri). Exemplu:

```java
Person p = new Person("Ana");      // hashCode calculat din nume
map.put(p, "cont 123");            // ajunge în sertarul 5, să zicem
p.setName("Maria");                // hashCode-ul se schimbă
map.get(p);                        // caută în sertarul 9 -> null
```

Obiectul e tot în sertarul 5, dar nimeni nu-l mai poate găsi. Nici `remove` nu merge. E ca și cum garderobiera ar pune haina după numele tău, iar tu te-ai căsători între timp și ți-ai schimbat numele: ea caută la alt cârlig. Rezultatul: date pierdute și memorie care nu se eliberează niciodată (memory leak).

Soluția: chei **imutabile**, care nu se pot schimba: `String`, `Long`, `UUID`, `record`-uri.

**Bonus fintech: `BigDecimal` ca cheie.** `new BigDecimal("2.0").equals(new BigDecimal("2.00"))` e `false`, pentru că `equals` compară și numărul de zecimale (scale). Deci într-un map, 2.0 și 2.00 sunt chei diferite. Dacă spui asta la interviu, arăți că știi capcanele din lucrul cu bani.

**Bonus JPA.** O entitate nouă nu are încă ID (e `null`); după salvare primește unul. Dacă `hashCode` folosește ID-ul, hash-ul se schimbă după salvare, exact problema cheii mutabile. De aceea, la entități, se folosește un `hashCode` constant sau o cheie de business.

**Cum o spui la interviu.** Bucket-uri și `hashCode`, coliziuni și `equals`, arborele peste 8 elemente, resize la 0.75. Apoi contractul. Apoi cheia mutabilă, cu exemplul. Încheie cu `BigDecimal` sau JPA.

**Cuvinte de reținut.**

- **Bucket:** un „sertar” din array-ul intern.
- **Coliziune:** două chei diferite în același bucket.
- **Load factor:** cât de plin poate fi map-ul înainte să se mărească (0.75).
- **Imutabil:** obiect care nu se mai poate schimba după creare.
- **`ConcurrentHashMap`:** varianta sigură când mai multe thread-uri scriu simultan; `HashMap` nu e sigur.

## J2. Un serviciu Java în producție își crește memoria până la OutOfMemoryError după câteva zile. Cum investighezi?

**Ideea în două fraze.** Când memoria crește continuu, ceva ține referințe la obiecte de care nu mai e nevoie, deci garbage collector-ul nu le poate șterge (memory leak). Investigația are trei pași: oprești durerea (restart), aduni dovezi (metrici și heap dump), găsești vinovatul (ce obiect ține cea mai multă memorie).

**Pas cu pas.**

**Ce e memoria unui program Java.** JVM-ul (mașina virtuală care rulează codul Java) are o zonă de memorie numită **heap**, unde trăiesc toate obiectele create cu `new`. Mărimea maximă e setată cu `-Xmx`. **Garbage collector-ul (GC)** e un „om de serviciu” care trece periodic și aruncă obiectele la care nu mai ține nimeni nicio referință.

**Ce e un memory leak în Java.** Gândește-te la o cameră în care omul de serviciu aruncă doar lucrurile pe care nu le ține nimeni în mână. Dacă cineva pune fiecare lucru într-o cutie pe care o ține mereu în brațe (de exemplu o listă statică), omul de serviciu nu le poate arunca, chiar dacă nimeni nu le mai folosește. Cutia crește, camera se umple, și la un moment dat nu mai e loc: `OutOfMemoryError`.

**Pasul 1: stabilizezi.** Dacă clienții sunt afectați, faci restart sau pornești mai multe instanțe. Asta nu rezolvă nimic, dar îți dă timp. Înainte, adaugi la pornire `-XX:+HeapDumpOnOutOfMemoryError`, ca data viitoare când crapă JVM-ul să salveze automat o „fotografie” a memoriei.

**Pasul 2: te uiți la grafice.** În Grafana (prin Micrometer, care exportă metricile din Spring Boot) te uiți la memoria heap folosită. Un program sănătos arată ca un fierăstrău: memoria urcă, GC-ul o curăță, coboară la loc. Un program cu leak arată ca un fierăstrău pe o pantă: după fiecare curățenie, nivelul de jos e tot mai sus. Asta e dovada.

Dacă heap-ul e stabil, dar procesul tot crește, problema e în afara heap-ului: **metaspace** (unde stau clasele încărcate; crește dacă generezi clase dinamic), **direct buffers** (memorie folosită de biblioteci de rețea ca Netty) sau prea multe thread-uri (fiecare thread are memoria lui).

**Pasul 3: heap dump.** Un heap dump e un fișier cu tot ce era în memorie la un moment dat. Îl faci cu `jcmd <pid> GC.heap_dump fisier.hprof`. Îl deschizi în **Eclipse MAT** (Memory Analyzer Tool) și te uiți la **dominator tree**: o listă cu obiectele care „țin în viață” cea mai multă memorie. De obicei vezi imediat ceva de genul „un `HashMap` din clasa `CustomerCache` ține 2 GB”.

**Vinovații obișnuiți:**

- **Cache fără limită:** un `static Map` în care tot adaugi și nu ștergi niciodată. Fix: un cache adevărat, ca Caffeine, cu `maximumSize` și `expireAfterWrite`.
- **`ThreadLocal` uitat:** o variabilă legată de un thread. În thread pool-uri, thread-urile trăiesc mereu, deci ce pui acolo rămâne. Fix: `remove()` în `finally`.
- **Listeneri:** te abonezi la evenimente și nu te dezabonezi niciodată.

**Pasul 4: închizi bucla.** Fix, un test care demonstrează problema dacă se poate, și o alertă pe memoria de după GC, ca data viitoare să știi cu zile înainte, nu la cădere.

**Capcana cu containerele.** În Kubernetes, containerul are o limită de memorie (de exemplu 1 GB). Dacă pui `-Xmx1g`, heap-ul poate lua tot, dar JVM-ul mai are nevoie și de memorie în afara heap-ului. Containerul depășește limita și Kubernetes îl omoară brusc (**OOMKilled**), fără niciun mesaj în log-ul aplicației. De aceea se folosește `-XX:MaxRAMPercentage=75`, ca heap-ul să ia doar 75% din limita containerului.

**Cum o spui la interviu.** Stabilizez, apoi metrici (fierăstrăul pe pantă), heap sau non-heap, heap dump, MAT și dominator tree, cauzele tipice, fix și alertă. Dacă ai un exemplu real, spune-l: valorează enorm.

**Cuvinte de reținut.**

- **Heap:** memoria pentru obiecte.
- **GC (garbage collector):** curăță automat obiectele nefolosite. G1 e cel implicit; ZGC e pentru pauze foarte mici.
- **Heap dump:** fotografia memoriei.
- **Retained size:** câtă memorie s-ar elibera dacă obiectul ar dispărea.
- **OOMKilled:** containerul omorât de Kubernetes pentru că a depășit limita de memorie.

## J3. Ce aduc virtual threads în Java 21? Le-ai folosi într-un serviciu de plăți?

**Ideea în două fraze.** Virtual threads sunt thread-uri foarte ieftine, așa că poți avea câte unul pentru fiecare cerere, chiar și zeci de mii simultan. Ajută serviciile care stau mult și așteaptă (după baza de date, după alte servicii), dar nu fac codul mai rapid și mută blocajul pe resursele limitate, cum e pool-ul de conexiuni la baza de date.

**Pas cu pas.**

**Ce e un thread.** Un thread e un „muncitor” care execută cod. Într-un server web clasic (Tomcat), fiecare cerere primește un thread care o duce de la început la sfârșit. Thread-urile clasice (numite **platform threads**) sunt scumpe: fiecare e un thread real al sistemului de operare și ocupă în jur de 1 MB de memorie. De aceea Tomcat are implicit 200 de thread-uri.

**Problema.** Un serviciu de plăți face așa: primește cererea, întreabă baza de date (așteaptă 10 ms), cheamă PSP-ul (așteaptă 300 ms), scrie în baza de date (așteaptă 10 ms). Thread-ul lucrează efectiv poate 5 ms și așteaptă 320 ms. Cu 200 de thread-uri, dacă toate așteaptă, a 201-a cerere stă la coadă, deși procesorul nu face aproape nimic.

**Analogie.** Un restaurant cu 200 de ospătari, fiecare legat de o masă de la intrare până la plată. Ospătarul stă lângă masă și așteaptă cât clientul citește meniul și mănâncă. Restaurantul nu poate primi clientul 201, deși ospătarii stau degeaba. Virtual threads sunt ca un sistem în care fiecare masă are un „bilet” ieftin, iar câțiva ospătari reali (**carrier threads**) se ocupă de masa care chiar are nevoie de ceva acum. Când o masă așteaptă, ospătarul pleacă la alta.

**În Java 21.** Un virtual thread e gestionat de JVM, nu de sistemul de operare. Când face un apel blocant (citire din rețea, JDBC), JVM-ul îl „dă jos” de pe carrier thread și pune altul în loc. Poți avea un milion de virtual threads. În Spring Boot 3.2+ le activezi cu o singură linie: `spring.threads.virtual.enabled=true`.

**Când NU ajută.** Dacă munca e de calcul (generezi un PDF mare, criptezi), thread-ul nu așteaptă, ci lucrează. Virtual threads nu adaugă procesoare. Și o cerere individuală nu devine mai rapidă: dacă PSP-ul răspunde în 300 ms, tot 300 ms durează.

**Capcanele (asta e partea de senior).**

1. **Blocajul se mută.** Dacă ai 10.000 de cereri simultane, dar pool-ul de conexiuni la baza de date (HikariCP) are 20 de conexiuni, 9.980 de virtual threads așteaptă o conexiune. Înainte, limita de 200 de thread-uri te proteja fără să știi. Acum trebuie să limitezi explicit concurența spre resursele scumpe (un `Semaphore`, un bulkhead din Resilience4j) și să respecți și limitele PSP-ului.
2. **Pinning.** Înainte de Java 24, dacă un virtual thread face I/O în interiorul unui bloc `synchronized`, rămâne „lipit” de carrier thread și nu-l mai eliberează. Dacă se întâmplă des, rămâi fără carrier-e și totul se blochează. Soluția: `ReentrantLock` în loc de `synchronized` în codul care face I/O, sau Java 24+.
3. **`ThreadLocal`.** Cu milioane de thread-uri, fiecare cu copia lui de `ThreadLocal`, consumi multă memorie.
4. **Nu le pui în pool.** Sunt ieftine, deci creezi unul nou pentru fiecare sarcină (`Executors.newVirtualThreadPerTaskExecutor()`).

**Le-ai folosi la plăți?** Răspunsul de lead: da, pentru că serviciul e dominat de I/O, dar treptat: pe un serviciu întâi, cu test de încărcare înainte și după, cu monitorizare pe pool-ul de conexiuni, și cu verificarea bibliotecilor pentru `synchronized`.

**Cuvinte de reținut.**

- **Platform thread:** thread clasic, unu-la-unu cu thread-ul sistemului de operare.
- **Carrier thread:** thread real pe care rulează virtual threads.
- **I/O-bound:** muncă dominată de așteptare (rețea, disc). **CPU-bound:** muncă dominată de calcul.
- **Pinning:** virtual thread blocat pe carrier, nu poate fi dat jos.
- **Bulkhead:** limită de concurență spre o dependență, ca o cădere a ei să nu ia toate resursele.

## J4. De ce imutabilitatea e importantă într-un sistem financiar? Cum faci o clasă cu adevărat imutabilă?

**Ideea în două fraze.** Un obiect imutabil nu se mai poate schimba după ce a fost creat. Asta înseamnă că poate fi folosit simultan de oricâte thread-uri fără probleme și că o valoare verificată o dată rămâne corectă pentru totdeauna.

**Pas cu pas.**

**Analogie.** Un cec semnat și ștampilat e imutabil: dacă vrei altă sumă, scrii alt cec, nu modifici suma pe cel vechi. Tocmai de aceea are valoare: oricine îl primește știe că nimeni nu l-a modificat pe drum. Un formular scris cu creionul e mutabil: oricine îl poate șterge și rescrie.

**De ce contează în fintech.**

1. **Siguranță la concurență.** Dacă două thread-uri citesc același obiect și unul îl modifică între timp, celălalt vede o stare pe jumătate schimbată. Cu un obiect imutabil, nimeni nu-l poate modifica, deci nu ai nevoie de lock-uri.
2. **Validare de încredere.** Dacă `Money` verifică în constructor că suma nu e negativă și are moneda corectă, și nu poate fi schimbat după aceea, orice `Money` din sistem e garantat valid. Cu setteri, cineva poate face `money.setAmount(-500)` oriunde, oricând.
3. **Audit.** Într-un sistem financiar trebuie să poți răspunde la „cum s-a ajuns aici?”. Dacă datele se modifică pe loc, istoricul dispare.

**Cum faci o clasă imutabilă, rețeta.**

1. Clasa e `final` (nu poate fi extinsă de cineva care adaugă comportament mutabil) sau e un `record`.
2. Toate câmpurile sunt `private final`.
3. Fără setteri.
4. Validezi în constructor.
5. **Copii defensive** pentru orice e mutabil înăuntru (liste, date, array-uri).

Ultimul punct e capcana. Uite:

```java
record Order(String id, List<String> items) { }

List<String> list = new ArrayList<>(List.of("carte"));
Order o = new Order("1", list);
list.add("telefon");          // comanda s-a schimbat pe ascuns!
o.items().add("laptop");      // și asta merge
```

`record` face câmpurile `final`, dar `final` înseamnă doar că referința nu se schimbă, nu și conținutul listei. Se numește imutabilitate **superficială** (shallow). Fix-ul:

```java
record Order(String id, List<String> items) {
    Order {                                   // compact constructor
        Objects.requireNonNull(id);
        items = List.copyOf(items);           // copie care nu poate fi modificată
    }
}
```

`List.copyOf` face o copie nouă, nemodificabilă. Acum nici lista originală, nici cine primește `items()` nu pot schimba comanda.

**Cum „modifici” un obiect imutabil.** Creezi unul nou: `money.plus(other)` întoarce un `Money` nou, iar cel vechi rămâne neschimbat. Exact cum funcționează `String` și `BigDecimal` în Java: `a.add(b)` nu schimbă `a`.

**La nivel de date: ledger append-only.** Același principiu în baza de date: tranzacțiile nu se modifică și nu se șterg. Dacă s-a greșit o sumă, adaugi o tranzacție de corecție. Așa istoricul e complet și auditorul poate vedea tot (vezi F2).

**Cuvinte de reținut.**

- **Imutabil:** nu se schimbă după creare.
- **Copie defensivă:** copiezi un obiect mutabil primit din afară, ca nimeni să nu-l mai poată modifica.
- **Shallow immutability:** câmpurile nu se schimbă, dar obiectele la care arată pot.
- **Append-only:** doar adaugi, niciodată nu modifici sau ștergi.

## J5. Explică diferența dintre checked și unchecked exceptions și cum structurezi tratarea erorilor într-un API de plăți.

**Ideea în două fraze.** Checked exceptions sunt cele pe care compilatorul te obligă să le tratezi; unchecked (`RuntimeException`) nu. Într-un API de plăți, important e să separi erorile de business (clientul a greșit, nu reîncerca) de erorile tehnice (ceva a căzut, poți reîncerca), și să le transformi pe toate într-un format clar pentru client, într-un singur loc.

**Pas cu pas.**

**Checked vs unchecked.**

- **Checked:** moștenesc `Exception` (dar nu `RuntimeException`). Exemplu: `IOException`. Dacă o metodă o poate arunca, compilatorul te obligă fie să o prinzi cu `try/catch`, fie să scrii `throws IOException`. Ideea era „erori din care te poți recupera și la care trebuie să te gândești”.
- **Unchecked:** moștenesc `RuntimeException`. Exemplu: `NullPointerException`, `IllegalArgumentException`. Compilatorul nu te obligă la nimic.

În practică, Spring și majoritatea codului modern folosesc unchecked, pentru că checked-urile umplu codul de `try/catch` care doar re-aruncă.

**Legătura cu tranzacțiile (important!).** `@Transactional` face rollback automat doar la excepții unchecked. La o excepție checked, implicit face **commit**. Dacă arunci o excepție checked din mijlocul unei plăți, ce s-a scris până atunci rămâne salvat. De aceea, dacă folosești checked, pui `@Transactional(rollbackFor = Exception.class)`.

**Cele două familii de erori într-un API de plăți.** Gândește-te la un bancomat:

- „Fonduri insuficiente” e o **eroare de business**: nu are rost să încerci din nou peste o secundă, răspunsul va fi același. În HTTP, asta e un cod **4xx** (eroarea e la client): 400 (cerere invalidă), 404 (contul nu există), 409 (conflict, de exemplu plată duplicată), 422 (cererea e corectă ca format, dar nu se poate procesa).
- „Serviciu temporar indisponibil” e o **eroare tehnică**: peste un minut poate merge. În HTTP, **5xx**: 500 (eroare internă), 503 (indisponibil), 504 (timeout). Aici clientul poate reîncerca, **dar doar cu idempotency key** (vezi F1), altfel riscă să plătească de două ori.

**Excepții de domeniu.** În loc de `throw new RuntimeException("not enough money")`, creezi clase cu nume clare: `InsufficientFundsException`, `AccountBlockedException`, `DuplicatePaymentException`. Codul devine ușor de citit și fiecare are un cod de eroare stabil.

**Un singur loc care traduce erorile.** În Spring pui o clasă cu `@RestControllerAdvice`, care prinde excepțiile din toți controllerii și le transformă în răspunsuri HTTP:

```java
@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(InsufficientFundsException.class)
    ProblemDetail funds(InsufficientFundsException e) {
        ProblemDetail p = ProblemDetail.forStatus(HttpStatus.UNPROCESSABLE_ENTITY);
        p.setTitle("Insufficient funds");
        p.setProperty("code", "INSUFFICIENT_FUNDS");
        p.setProperty("correlationId", MDC.get("correlationId"));
        return p;
    }
}
```

**`ProblemDetail`** e formatul standard pentru erori în API-uri (RFC 9457), inclus în Spring 6. Clientul primește mereu aceeași structură: tip, titlu, status, detalii.

**Correlation ID.** Un identificator unic per cerere, pus în fiecare linie de log și în răspunsul de eroare. Când un client sună la suport cu ID-ul, găsești imediat toate log-urile acelei cereri.

**Ce nu faci niciodată.** Nu trimiți clientului stack trace-ul (arată structura internă, e un risc de securitate). Nu loghezi date de card sau date personale. Nu prinzi `Exception` și întorci `null` (eroarea dispare și nimeni nu știe ce s-a întâmplat).

**Cuvinte de reținut.**

- **4xx vs 5xx:** greșeala clientului vs problema serverului.
- **`@RestControllerAdvice`:** tratare centralizată a erorilor în Spring.
- **ProblemDetail / RFC 9457:** format standard de eroare.
- **Correlation ID:** ID unic care leagă log-urile unei cereri.

## S1. Ce niveluri de izolare a tranzacțiilor știi și ce anomalii previn? Ce folosești pentru un transfer între conturi?

**Ideea în două fraze.** Când mai multe tranzacții rulează în același timp în baza de date, ele se pot „călca pe picioare” și pot produce rezultate greșite. Nivelurile de izolare spun cât de mult se protejează una de alta; pentru un transfer de bani, cea mai sigură cale e să blochezi explicit conturile implicate, mereu în aceeași ordine.

**Pas cu pas.**

**Ce e o tranzacție.** Un grup de operații care se execută „totul sau nimic”. La un transfer: scazi din contul A și adaugi în contul B. Dacă serverul cade la mijloc, baza de date anulează tot (rollback), ca banii să nu dispară. Proprietățile se numesc **ACID**: Atomicitate (totul sau nimic), Consistență (regulile sunt respectate), **Izolare** (tranzacțiile simultane nu se încurcă), Durabilitate (ce s-a salvat rămâne).

**Ce poate merge prost când rulează simultan (anomaliile).** Exemple cu un cont cu 100 de lei:

1. **Dirty read (citire murdară):** tranzacția 1 scade 50 dar încă nu a confirmat (commit). Tranzacția 2 citește 50. Apoi tranzacția 1 dă rollback. Tranzacția 2 a lucrat cu o valoare care n-a existat niciodată.
2. **Non-repeatable read:** citești soldul (100), altcineva îl modifică și confirmă, citești din nou în aceeași tranzacție și vezi 70. Aceeași întrebare, alt răspuns.
3. **Phantom read:** numeri tranzacțiile de azi (10), altcineva inserează una nouă, numeri din nou și ai 11. Au apărut rânduri „fantomă”.
4. **Lost update (actualizare pierdută), cea mai periculoasă la bani:** două plăți simultane de 60. Ambele citesc 100. Prima scrie 40. A doua scrie tot 40 (100 minus 60). S-au plătit 120 de lei, dar soldul a scăzut doar cu 60. O actualizare s-a pierdut.
5. **Write skew:** soțul și soția au două conturi legate, regula e că suma lor trebuie să rămână pozitivă. Fiecare are 100. Amândoi retrag simultan 150, fiecare din contul lui. Fiecare tranzacție verifică „100 + 100 = 200, minus 150 e pozitiv, ok” și scrie în *rânduri diferite*. Rezultat: minus 100 în total. Niciuna nu a modificat ce a scris cealaltă, deci multe niveluri de izolare nu observă.

**Nivelurile de izolare (de la slab la puternic).**

- **READ UNCOMMITTED:** permite chiar și dirty reads. Aproape nimeni nu-l folosește.
- **READ COMMITTED:** vezi doar date confirmate. E **implicit în PostgreSQL** și Oracle. Nu te protejează de lost update dacă faci „citesc, calculez în Java, scriu”.
- **REPEATABLE READ:** în aceeași tranzacție vezi mereu aceleași date. În PostgreSQL e implementat ca „snapshot isolation”: lucrezi pe o fotografie a bazei de la începutul tranzacției, iar dacă două tranzacții modifică același rând, a doua primește eroare. Implicit în MySQL.
- **SERIALIZABLE:** rezultatul e ca și cum tranzacțiile ar rula una după alta. Prinde și write skew. Prețul: baza de date respinge tranzacții cu „serialization failure” (codul `40001`), iar aplicația **trebuie să le reîncerce**.

**De ce nu pui pur și simplu SERIALIZABLE peste tot.** E mai lent sub încărcare și aplicația trebuie să știe să reîncerce. Fără retry, utilizatorii primesc erori aleatorii.

**Ce folosești pentru un transfer.** Rămâi pe READ COMMITTED și protejezi explicit:

**Varianta 1, lock pesimist.** „Pesimist” pentru că presupui că va fi conflict și blochezi din start:

```sql
SELECT * FROM account WHERE id IN (7, 12) ORDER BY id FOR UPDATE;
-- acum nimeni altcineva nu poate modifica aceste rânduri până la commit
```

`FOR UPDATE` blochează rândurile: altă tranzacție care vrea să le blocheze așteaptă. **De ce `ORDER BY id`:** dacă transferul 1 (de la 7 la 12) blochează întâi 7, iar transferul 2 (de la 12 la 7) blochează întâi 12, fiecare așteaptă după celălalt la nesfârșit. Asta e un **deadlock**. Dacă toată lumea blochează mereu în ordinea ID-urilor, nu se poate întâmpla.

**Varianta 2, update atomic condiționat.** O singură instrucțiune care verifică și scrie în același timp:

```sql
UPDATE account SET balance = balance - 60 WHERE id = 7 AND balance >= 60;
-- dacă a modificat 0 rânduri: fonduri insuficiente
```

Baza de date face citirea și scrierea atomic, deci lost update e imposibil.

**Varianta 3, lock optimist.** „Optimist” pentru că presupui că nu va fi conflict. Pui o coloană `version`. Când salvezi, verifici că versiunea e aceeași cu cea citită: `UPDATE ... SET version = 6 WHERE id = 7 AND version = 5`. Dacă altcineva a modificat între timp, versiunea e 6, nu se actualizează nimic, și reîncerci. În JPA e adnotarea `@Version`. Bun când conflictele sunt rare.

**Cum o spui la interviu.** Anomaliile (insistă pe lost update și write skew), nivelurile, că PostgreSQL are READ COMMITTED implicit, de ce SERIALIZABLE cere retry, apoi soluția concretă pentru transfer cu ordinea lock-urilor.

**Cuvinte de reținut.**

- **ACID:** atomicitate, consistență, izolare, durabilitate.
- **Lost update:** două scrieri simultane, una se pierde.
- **Write skew:** două tranzacții verifică o regulă comună și scriu în rânduri diferite.
- **`FOR UPDATE`:** blochează rândurile citite până la commit.
- **Deadlock:** două tranzacții se așteaptă reciproc la infinit.
- **`@Version`:** blocare optimistă în JPA.

## S2. Ce e problema N+1 în JPA și cum o găsești și o rezolvi?

**Ideea în două fraze.** Problema N+1 apare când încarci o listă de N obiecte cu o interogare, apoi, fără să-ți dai seama, faci câte o interogare separată pentru datele legate de fiecare. În loc de o interogare, faci N+1, iar aplicația devine foarte lentă când N e mare.

**Pas cu pas.**

**Ce e JPA și Hibernate.** JPA e standardul Java care îți permite să lucrezi cu tabele din baza de date ca și cum ar fi obiecte Java (entități). Hibernate e implementarea cea mai folosită. Scrii `customer.getOrders()`, iar Hibernate face SQL-ul pentru tine. Comod, dar ascunde ce se întâmplă de fapt.

**Ce e „lazy loading”.** Un client are o listă de comenzi. Când încarci clientul, Hibernate nu încarcă automat și comenzile (ar fi risipă dacă nu ai nevoie de ele). Le încarcă abia când le accesezi efectiv, adică „leneș” (lazy).

**Cum apare problema.**

```java
List<Customer> customers = customerRepository.findAll();   // 1 interogare: 100 de clienți
for (Customer c : customers) {
    System.out.println(c.getOrders().size());              // câte 1 interogare pentru FIECARE client
}
// total: 1 + 100 = 101 interogări
```

**Analogie.** Vrei să afli ce note au 100 de elevi. Varianta N+1: te duci la secretariat, ceri lista elevilor, te întorci. Apoi te duci la secretariat pentru elevul 1, te întorci. Apoi pentru elevul 2... De 101 ori pe drum. Varianta bună: ceri o singură dată „lista elevilor cu notele lor”.

Pe calculatorul tău, cu 10 clienți de test, nu observi nimic. În producție, cu 10.000 de clienți, sunt 10.001 interogări, fiecare cu câteva milisecunde de drum prin rețea: pagina durează secunde și baza de date e sufocată.

**Cum o găsești.**

- Activezi afișarea SQL-ului în dezvoltare (`spring.jpa.show-sql=true` sau log-ul `org.hibernate.SQL`) și vezi aceeași interogare repetată de multe ori.
- Mai bine: un test automat care numără interogările (statisticile Hibernate, sau biblioteci ca datasource-proxy). Dacă cineva reintroduce problema, testul pică.
- În producție: un APM sau tracing care arată „endpoint-ul ăsta face 500 de interogări”.

**Cum o rezolvi, după caz.**

1. **`JOIN FETCH`:** îi spui lui Hibernate să aducă și comenzile în aceeași interogare:
   ```java
   @Query("select c from Customer c join fetch c.orders")
   List<Customer> findAllWithOrders();
   ```
2. **`@EntityGraph`:** același efect, scris ca adnotare pe metoda din repository: `@EntityGraph(attributePaths = "orders")`.
3. **Batch fetching:** setezi `spring.jpa.properties.hibernate.default_batch_fetch_size=50`. Hibernate încarcă comenzile pentru 50 de clienți odată (`WHERE customer_id IN (...)`). Din 100 de interogări ajungi la 2. Bun când ai și paginare.
4. **Proiecții DTO:** pentru ecrane care doar afișează date, nu încarci entități deloc, ci direct ce îți trebuie: `select new CustomerSummary(c.name, count(o)) from Customer c left join c.orders o group by c.name`.

**Capcane.**

- **`FetchType.EAGER` nu e soluția:** atunci comenzile se încarcă *mereu*, chiar și unde nu ai nevoie, iar problema apare în alte locuri.
- **`JOIN FETCH` cu paginare pe colecții:** Hibernate nu poate pagina corect în SQL și aduce *toate* rândurile în memorie, apoi paginează acolo (îți dă și un warning). Pentru colecții cu paginare, folosește batch fetching.
- **`open-in-view`:** Spring Boot ține implicit sesiunea Hibernate deschisă până la sfârșitul cererii web, ca lazy loading să funcționeze oriunde, chiar și la serializarea JSON. Pare comod, dar ascunde interogări. Se dezactivează cu `spring.jpa.open-in-view=false`.
- **`LazyInitializationException`:** apare când accesezi o colecție lazy după ce sesiunea s-a închis. Soluția corectă e să încarci datele de care ai nevoie în serviciu, nu să faci totul EAGER.

**Cuvinte de reținut.**

- **Lazy / eager:** încarci datele legate la cerere / imediat.
- **`JOIN FETCH`:** aduci datele legate în aceeași interogare.
- **Batch fetching:** încarci datele legate în grupuri.
- **Proiecție DTO:** citești direct câmpurile necesare, fără entități.

## S3. Cum faci o migrare de schemă fără downtime, de exemplu redenumirea unei coloane într-un tabel cu 50 de milioane de tranzacții?

**Ideea în două fraze.** Nu poți redenumi direct o coloană folosită, pentru că în timpul unui deploy rulează simultan versiunea veche și cea nouă a aplicației, iar una dintre ele va căuta coloana care nu există. Soluția e „expand and contract”: adaugi noul, muți treptat totul pe el, și abia la final ștergi vechiul, în mai multe release-uri.

**Pas cu pas.**

**De ce rulează două versiuni deodată.** În Kubernetes, un deploy e de obicei **rolling update**: ai 3 instanțe ale aplicației, oprești una veche și pornești una nouă, apoi a doua, apoi a treia. Câteva minute rulează și versiunea veche, și cea nouă, pe aceeași bază de date. Deci schema trebuie să funcționeze cu **ambele** versiuni.

Dacă redenumești `amount` în `amount_minor` într-un singur pas, instanțele vechi, care încă rulează, fac `SELECT amount ...` și crapă. Plățile eșuează. Asta e downtime.

**Analogie.** Muți un magazin într-o clădire nouă fără să-l închizi. Nu stingi lumina în vechiul magazin dimineața ca să deschizi pe cel nou după-amiază. Deschizi întâi noul magazin, pui un anunț la ușa celui vechi, muți marfa treptat, și închizi vechiul doar când nu mai vine nimeni acolo.

**Pașii concreți (expand and contract).**

1. **Expand (Release 1).** Adaugi coloana nouă, `amount_minor`, care acceptă `NULL` (ca rândurile existente să nu aibă nevoie de valoare imediat). Aplicația nouă scrie în **ambele** coloane la fiecare plată nouă, dar citește încă din cea veche.
2. **Backfill (umplerea datelor vechi).** Copiezi valorile vechi în coloana nouă. **Nu** cu un singur `UPDATE` pe 50 de milioane de rânduri: asta ar ține lock-uri mult timp, ar umfla log-ul de tranzacții și ar întârzia replicile. Faci un job care actualizează câte 5.000 de rânduri odată, cu pauze mici între ele, până termină.
3. **Release 2.** Aplicația citește din coloana nouă (și încă scrie în ambele, ca să poți reveni dacă ceva merge prost).
4. **Contract (Release 3, după câteva zile).** Aplicația scrie doar în coloana nouă. Ștergi coloana veche.

La fiecare pas, versiunea anterioară a aplicației încă funcționează cu schema, deci **rollback-ul e simplu**: dacă release-ul are o problemă, revii la versiunea anterioară fără să atingi baza de date.

**Unelte.** **Flyway** sau **Liquibase**: migrările sunt fișiere SQL numerotate (`V12__add_amount_minor.sql`), salvate în Git împreună cu codul, revizuite în code review și rulate automat la deploy. Baza de date ține minte ce migrări au rulat deja.

**Grija pentru tabele mari (PostgreSQL).**

- **Indexuri:** `CREATE INDEX` normal blochează scrierile în tabel cât timp construiește indexul (poate dura minute). `CREATE INDEX CONCURRENTLY` nu blochează (durează mai mult, dar traficul merge).
- **`lock_timeout`:** setezi o limită (de exemplu 5 secunde) pentru cât poate aștepta migrarea un lock. Altfel, o migrare care așteaptă un lock poate bloca, la rândul ei, toate cererile din spatele ei.
- **Test pe volum real:** rulezi migrarea pe o copie a bazei cu date reale ca mărime, ca să vezi cât durează.

**Partea de lead.** Ca lead, planifici asta ca un mic proiect în sprint, cu pașii ca task-uri separate, nu o lași într-un singur PR „rename column”.

**Cuvinte de reținut.**

- **Rolling update:** instanțele se înlocuiesc una câte una.
- **Expand and contract (parallel change):** adaugi, migrezi, ștergi, în pași separați.
- **Backfill:** umplerea datelor vechi în structura nouă.
- **Flyway / Liquibase:** unelte pentru migrări versionate.
- **`CREATE INDEX CONCURRENTLY`:** index fără blocarea scrierilor.

## S4. Cum securizezi un API REST de plăți în Spring?

**Ideea în două fraze.** Securitatea se face pe straturi, ca la o bancă: paznic la intrare (autentificare: cine ești?), seif cu cheie personală (autorizare: ai voie la *acest* cont?), camere de supraveghere (audit), și reguli ca nimeni să nu scrie codul seifului pe perete (fără date sensibile în log-uri). Cea mai frecventă greșeală reală e autorizarea: utilizatorul e logat, dar poate vedea conturile altora.

**Pas cu pas.**

**1. Autentificarea: „cine ești?”.** Standardul modern e **OAuth2** cu **OpenID Connect**. Pe înțeles: utilizatorul se loghează la un server de identitate (Keycloak, Auth0, Azure AD), care îi dă un **token**, de obicei un **JWT** (JSON Web Token). Un JWT e ca o legitimație semnată: conține cine e utilizatorul, ce drepturi are și până când e valabil, plus o semnătură care dovedește că nu a fost falsificat.

API-ul tău e un **resource server**: la fiecare cerere verifică legitimația. În Spring Boot adaugi `spring-boot-starter-oauth2-resource-server` și configurezi adresa serverului de identitate. Spring verifică automat semnătura, expirarea, emitentul (issuer) și destinatarul (audience).

**Între servicii** (serviciul de plăți cheamă serviciul de conturi), nu există utilizator. Se folosește **client credentials** (serviciul are propriul cont și primește propriul token) sau **mTLS** (ambele servicii își arată certificatele, ca două persoane care își arată buletinele).

**2. Autorizarea: „ai voie la ASTA?”.** Aici sunt cele mai multe bug-uri. Exemplu:

```
GET /accounts/1001/transactions     -> contul meu, ok
GET /accounts/1002/transactions     -> contul vecinului: îl văd?
```

Dacă serviciul verifică doar că ești logat, vezi și contul vecinului. Se numește **BOLA** (Broken Object Level Authorization) sau IDOR, și e pe primul loc în OWASP API Security Top 10 (lista celor mai frecvente vulnerabilități în API-uri). Soluția: în serviciu, la fiecare operație, verifici că resursa aparține utilizatorului din token. Și scrii teste exact pentru asta: „utilizatorul A cere contul lui B și primește 403 sau 404”.

**3. Validarea datelor de intrare.** Nu ai încredere în nimic din cerere. Cu **Bean Validation** (`@NotNull`, `@Positive`, `@Size`) verifici: suma e pozitivă, sub o limită maximă, moneda e una permisă, IBAN-ul are formatul corect.

**4. Protecții suplimentare.**

- **Rate limiting:** limitezi câte cereri poate face un client pe secundă (contra atacurilor de ghicire sau supraîncărcare). Vezi C2.
- **Idempotency key** obligatoriu la crearea plăților (vezi F1).
- **TLS (HTTPS) peste tot**, inclusiv între servicii.

**5. Datele sensibile.**

- **Secrete** (parole de bază de date, chei API) în **Vault**, AWS Secrets Manager sau Azure Key Vault, niciodată în `application.yml` sau în Git.
- **Date de card:** numărul cardului se numește **PAN** (Primary Account Number), codul de pe spate e **CVV**. Regula: CVV-ul nu se stochează niciodată, nicăieri. PAN-ul nu apare în log-uri. Ideal, nici nu ajunge la serverele tale: clientul îl trimite direct la PSP, iar tu primești un **token** (un înlocuitor fără valoare pentru un hoț).
- De ce: **PCI-DSS** e standardul de securitate pentru datele de card. Orice sistem care atinge date de card intră în audit, cu sute de cerințe. Cu tokenizare, scoți majoritatea sistemelor tale din „scope” (din zona auditată).

**6. Audit și dependențe.** Un **audit log** cu cine a făcut ce operație sensibilă, când și de unde. Scanarea automată a bibliotecilor în CI (OWASP Dependency-Check, Snyk, Dependabot), pentru vulnerabilități cunoscute.

**Cum o spui la interviu.** Pe straturi, în ordinea: autentificare (OAuth2, JWT), autorizare (BOLA, cu exemplul URL-ului), validare, rate limiting și idempotency, date sensibile (secrete, PAN/CVV, tokenizare, PCI-DSS), audit și scanare.

**Cuvinte de reținut.**

- **Autentificare vs autorizare:** cine ești vs ce ai voie să faci.
- **JWT:** token semnat cu informații despre utilizator.
- **BOLA / IDOR:** accesezi obiectul altcuiva schimbând un ID.
- **mTLS:** ambele părți se autentifică cu certificate.
- **PAN / CVV:** numărul cardului / codul de securitate.
- **Tokenizare:** înlocuiești datele sensibile cu un cod fără valoare.
- **PCI-DSS scope:** sistemele care intră în auditul de securitate pentru carduri.

## F1. Proiectează un API de creare plăți care e sigur la retry. Ce e un idempotency key și cum îl implementezi?

**Ideea în două fraze.** Dacă un client trimite o plată și primește timeout, nu știe dacă plata s-a făcut; dacă reîncearcă, poate plăti de două ori. Un idempotency key e un cod unic pe care clientul îl trimite cu cererea, iar serverul ține minte cererile deja procesate cu acel cod, ca o reîncercare să primească același răspuns, fără o a doua plată.

**Pas cu pas.**

**Ce înseamnă „idempotent”.** O operație e idempotentă dacă o poți face de mai multe ori cu același efect ca o singură dată. Butonul de lift e idempotent: dacă apeși de 5 ori, liftul vine o singură dată. O plată, implicit, **nu** e idempotentă: dacă o trimiți de 2 ori, plătești de 2 ori.

**De ce apare problema.** Rețelele nu sunt de încredere. Scenariul:

1. Aplicația mobilă trimite „plătește 100 de lei”.
2. Serverul procesează plata cu succes.
3. Răspunsul se pierde pe drum (telefonul a intrat în tunel).
4. Aplicația vede timeout. Ce face? Dacă nu reîncearcă, poate plata nu s-a făcut și clientul pierde comanda. Dacă reîncearcă, poate plătește de două ori.

**Soluția: idempotency key.** Aplicația generează un cod unic (un **UUID**, de exemplu `7f3a9c...`) când utilizatorul apasă „Plătește”, și trimite același cod la fiecare încercare a aceleiași plăți, în header-ul `Idempotency-Key`. Serverul ține un tabel:

| Coloană | Ce ține |
| --- | --- |
| `key` (unic) | codul primit |
| `request_hash` | o „amprentă” a cererii (suma, contul etc.) |
| `status` | `IN_PROGRESS` sau `COMPLETED` |
| `response` | răspunsul trimis prima dată |

**Fluxul pe server:**

1. Vine cererea cu cheia `K`. Încerc să inserez `K` cu statusul `IN_PROGRESS`.
2. **Inserarea reușește:** e prima dată. Procesez plata. În aceeași tranzacție cu plata salvez răspunsul și statusul `COMPLETED`.
3. **Inserarea eșuează** (cheia există deja, constrângerea `UNIQUE` refuză): citesc rândul existent.
   - `COMPLETED` și amprenta e aceeași: e o reîncercare. Întorc **exact răspunsul salvat**. Clientul primește „plata a reușit”, fără o a doua plată.
   - `COMPLETED` dar amprenta e diferită: clientul a folosit aceeași cheie pentru altă plată, e o greșeală. Întorc **422**.
   - `IN_PROGRESS`: prima cerere încă rulează (două cereri au venit aproape simultan). Întorc **409**, clientul reîncearcă puțin mai târziu.

**De ce constrângerea UNIQUE din baza de date e esențială.** Ai 3 instanțe ale serviciului. Două cereri identice ajung în aceeași milisecundă pe instanțe diferite. Dacă verifici în cod „există cheia? nu, deci procesez”, ambele văd „nu există” și ambele procesează. Constrângerea UNIQUE din baza de date e un arbitru unic: doar una dintre inserări poate reuși.

**De ce cheia și plata în aceeași tranzacție.** Dacă salvezi cheia ca „gata” și apoi serverul cade înainte să salvezi plata, reîncercarea va crede că plata s-a făcut. Dacă le salvezi împreună, fie amândouă există, fie niciuna.

**Apelul la PSP (partea grea).** **PSP** (Payment Service Provider) e firma care procesează efectiv plata cu cardul: Stripe, Adyen, Netopia, Romcard. Problema: apelul la PSP e prin rețea și durează (sute de milisecunde). Nu vrei să ții o tranzacție de bază de date deschisă în timpul ăsta (blochează o conexiune). Și dacă PSP-ul a încasat banii, dar tu crapi înainte de commit, ai bani luați fără nicio urmă la tine.

Varianta robustă, în trei pași:

1. Salvezi plata cu statusul `PENDING` și commit.
2. Chemi PSP-ul, trimițându-i **și lui** o cheie de idempotency (marea majoritate a PSP-urilor o acceptă), ca reîncercările tale spre el să fie și ele sigure.
3. Actualizezi plata cu rezultatul, într-o tranzacție nouă.

Dacă crapi între pași, plata rămâne `PENDING`, iar un job o verifică ulterior la PSP (vezi F3).

**Detalii.** Cheile expiră după un timp (de obicei 24 de ore), ca tabelul să nu crească la infinit. Le ții în baza de date (nu doar în Redis) dacă vrei să fie în aceeași tranzacție cu plata.

**Legătura cu Kafka.** Același principiu la mesaje: un consumator idempotent ține minte ID-urile evenimentelor procesate (vezi `interview-sheet.md` Q3).

**Cuvinte de reținut.**

- **Idempotent:** de mai multe ori, același efect ca o dată.
- **Idempotency key:** cod unic per intenție de plată, trimis de client.
- **UUID:** identificator unic generat aleator.
- **PSP:** procesatorul de plăți (Stripe, Adyen etc.).
- **Constrângere UNIQUE:** baza de date refuză valori duplicate; arbitrul în caz de concurență.

## F2. Ce e un ledger cu dublă înregistrare și de ce nu ții doar un câmp `balance` pe cont?

**Ideea în două fraze.** În contabilitatea în partidă dublă, banii nu apar și nu dispar, ci se mută: fiecare tranzacție scade dintr-un cont și adaugă în altul, iar suma tuturor mișcărilor e mereu zero. Soldul nu e un număr pe care îl modifici, ci suma tuturor mișcărilor unui cont, deci poți explica oricând de ce soldul e cel care e.

**Pas cu pas.**

**Problema cu un simplu câmp `balance`.** Ai un tabel `account` cu coloana `balance`. La o plată faci `UPDATE account SET balance = balance - 100`. Peste o lună, clientul sună: „de ce am 340 de lei? Eu credeam că am 500”. Tu ai doar numărul 340. Nu știi ce s-a întâmplat. Mai rău: dacă un bug sau o scriere concurentă a pierdut 100 de lei, nimeni nu observă, pentru că nu ai cu ce compara.

**Ledger-ul (registrul).** În loc să modifici un număr, scrii fiecare mișcare de bani ca un rând nou, care nu se mai schimbă niciodată. „Ledger” e registrul contabil, cartea mare în care se notează tot.

**Dubla înregistrare (partida dublă).** Inventată de contabilii italieni acum 500 de ani și încă folosită de orice bancă. Regula: fiecare tranzacție are cel puțin două înregistrări, iar suma lor e zero.

Exemplu: Ana îi trimite 100 de lei lui Mihai, cu un comision de 1 leu.

| Cont | Sumă |
| --- | --- |
| Ana | -101 |
| Mihai | +100 |
| Comisioane (cont intern al firmei) | +1 |
| **Total** | **0** |

Banii n-au apărut de nicăieri și n-au dispărut: 101 au plecat de la Ana, 100 au ajuns la Mihai, 1 a ajuns la firmă.

**Analogie.** E ca un joc de Monopoly cu un caiet în care notezi fiecare transfer: „Ana dă 100 lui Mihai”. Dacă la final banii de pe masă nu se potrivesc cu caietul, știi că cineva a trișat, și poți reface jocul pas cu pas. Un câmp `balance` e ca și cum ai ține doar grămezile de bani, fără caiet.

**Regulile ledger-ului.**

1. **Append-only:** doar adaugi rânduri. Niciodată `UPDATE` sau `DELETE` pe înregistrări.
2. **Corecțiile sunt tranzacții noi.** Dacă s-a trimis greșit 100 în loc de 10, nu modifici rândul. Adaugi o tranzacție inversă (reversal) de 100, apoi pe cea corectă de 10. Istoricul arată exact ce s-a întâmplat, inclusiv greșeala.
3. **Soldul e derivat:** soldul Anei = suma tuturor înregistrărilor pe contul Anei.
4. **Invarianta (regula care trebuie să fie mereu adevărată):** suma tuturor înregistrărilor din sistem e zero. Un job o verifică zilnic. Dacă nu e zero, ai un bug, și știi imediat.

**Dar performanța? Nu aduni milioane de rânduri la fiecare afișare a soldului.** Ții și un câmp `balance` pe cont, dar ca **snapshot** (un rezumat): îl actualizezi în aceeași tranzacție cu înregistrările din ledger, și poți verifica oricând că e egal cu suma înregistrărilor. Sau fiecare înregistrare ține și soldul de după ea (sold rulant).

**Conturile interne.** Firma are și ea conturi în ledger: comisioane, decontare (settlement, banii în drum de la PSP), „suspense” (bani pe care nu știi încă unde să-i pui, până la investigare). Așa orice leu e mereu undeva.

**Mai multe monede.** Nu aduni niciodată lei cu euro. Fiecare înregistrare are suma și moneda ei, iar invarianta „suma e zero” se verifică pe fiecare monedă separat. Un schimb valutar e o tranzacție cu patru înregistrări: lei ies de la client și intră într-un cont de schimb valutar, euro ies din contul de schimb și intră la client.

**Sold disponibil vs sold contabil.** Când plătești cu cardul, banca pune întâi un **hold** (blocare): banii nu mai sunt disponibili, dar nici nu au plecat. Soldul contabil e 500, soldul disponibil e 400. Abia la decontare banii pleacă efectiv (vezi F7).

**Cuvinte de reținut.**

- **Ledger:** registrul cu toate mișcările de bani.
- **Partidă dublă:** fiecare tranzacție are debit și credit care se anulează.
- **Append-only:** doar adaugi, nu modifici.
- **Reversal:** tranzacție care o anulează pe alta.
- **Invariantă:** regulă care trebuie să fie mereu adevărată (suma e zero).
- **Snapshot:** soldul precalculat, pentru viteză.

## F3. PSP-ul vă răspunde cu timeout la o plată. Clientul a plătit sau nu? Cum gestionezi stările unei plăți?

**Ideea în două fraze.** Un timeout nu înseamnă că plata a eșuat, ci că **nu știi** ce s-a întâmplat: poate cererea nu a ajuns, poate a fost procesată și doar răspunsul s-a pierdut. De aceea plata rămâne „în așteptare” (PENDING) până afli sigur rezultatul, prin webhook-uri, interogarea PSP-ului sau reconciliere.

**Pas cu pas.**

**Analogie.** Trimiți bani cuiva prin poștă și nu primești confirmarea. A ajuns plicul? Nu știi. Dacă trimiți încă unul „pentru siguranță”, poate plătești de două ori. Dacă presupui că s-a pierdut, poate destinatarul l-a primit. Corect e să suni și să întrebi.

**Ce faci greșit (și de ce).**

- **Marchezi FAILED și îi spui clientului „plata a eșuat”:** clientul plătește din nou. Dacă prima plată de fapt a trecut, l-ai taxat de două ori. Reclamație, chargeback, client pierdut.
- **Marchezi SUCCESS:** livrezi produsul, dar poate banii nu au venit niciodată.
- **Reîncerci orbește:** același risc de dublă plată (dacă nu ai idempotency key spre PSP).

**Mașina de stări.** O plată are stări clare și reguli despre cum treci dintr-una în alta. Desenat:

```
CREATED -> PENDING -> AUTHORIZED -> CAPTURED -> REFUNDED
               \-> FAILED
```

- **CREATED:** plata e înregistrată la noi.
- **PENDING:** am trimis-o la PSP, așteptăm rezultatul.
- **AUTHORIZED:** banca a aprobat și a blocat banii.
- **CAPTURED:** banii au fost încasați efectiv.
- **FAILED:** respinsă.
- **REFUNDED:** returnată.

Orice altă tranziție e interzisă: nu poți trece din FAILED în CAPTURED, sau din REFUNDED în AUTHORIZED. Asta te protejează de bug-uri și de evenimente care vin în ordine greșită. În Java, de obicei e un `enum` cu o metodă care verifică dacă tranziția e permisă.

**Tranziții sigure la concurență.** Rezultatul poate veni pe două căi aproape simultan (webhook și job). Ca să nu se calce pe picioare, schimbarea de stare e un update condiționat:

```sql
UPDATE payment SET status = 'AUTHORIZED' WHERE id = 42 AND status = 'PENDING';
```

Dacă au venit două semnale, doar primul găsește starea `PENDING` și modifică; al doilea modifică 0 rânduri și știe că treaba e deja făcută.

**Cum afli rezultatul real (trei plase de siguranță).**

1. **Webhook-ul.** Un webhook e un apel pe care PSP-ul îl face *către tine* când s-a terminat ceva („plata 42 a reușit”). E ca o notificare. Reguli:
   - **Verifici semnătura.** Oricine poate trimite o cerere la adresa ta pretinzând că e PSP-ul. PSP-ul semnează mesajul cu o cheie secretă, iar tu verifici semnătura.
   - **Idempotent.** PSP-urile trimit același webhook de mai multe ori dacă nu răspunzi repede. Al doilea nu trebuie să mai facă nimic.
   - **Poate veni în orice ordine.** Chiar și înaintea răspunsului la cererea ta inițială.
2. **Interogarea activă.** Un job rulează la câteva minute și, pentru fiecare plată PENDING mai veche de X minute, întreabă PSP-ul: „ce s-a întâmplat cu plata cu referința mea 42?”. De aceea trimiți **mereu** o referință unică la PSP: altfel nu ai după ce să întrebi.
3. **Reconcilierea zilnică.** PSP-ul îți trimite zilnic un fișier cu toate tranzacțiile decontate. Îl compari cu baza ta de date și prinzi orice a scăpat (vezi D3).

**Ce vede clientul.** „Plata ta este în procesare. Te anunțăm în câteva minute.” Nu „Eroare”.

**Monitorizare.** O alertă când numărul de plăți blocate în PENDING de peste 15 minute depășește un prag. Poate PSP-ul are probleme, poate webhook-urile nu mai ajung.

**Cuvinte de reținut.**

- **Timeout:** nu ai primit răspuns la timp; rezultatul e necunoscut.
- **Mașină de stări (state machine):** stări plus tranziții permise.
- **Webhook:** notificare trimisă de PSP către tine.
- **Semnătură webhook:** dovada că mesajul vine chiar de la PSP.
- **Reconciliere:** compararea datelor tale cu ale PSP-ului.

## F4. Ce reglementări trebuie să cunoască un dezvoltator pe un proiect fintech din UE și cum influențează codul?

**Ideea în două fraze.** În fintech, legile devin cerințe tehnice: cum autentifici clientul, unde ții datele de card, cât timp păstrezi datele, cum raportezi incidentele. Nu trebuie să fii jurist, dar trebuie să recunoști reglementările principale și să știi ce înseamnă fiecare în cod.

**Pas cu pas.** Cinci nume de reținut, fiecare cu „ce e” și „ce înseamnă pentru cod”.

**1. PSD2 (Payment Services Directive 2), directiva europeană pentru servicii de plată.**

- **Open banking:** băncile sunt obligate să ofere API-uri prin care alte firme autorizate (cu acordul clientului) pot vedea conturile (AISP, Account Information Service Provider; de exemplu o aplicație care îți arată conturile de la mai multe bănci) sau pot iniția plăți (PISP, Payment Initiation Service Provider).
- **SCA (Strong Customer Authentication), autentificare puternică:** pentru plăți online, clientul trebuie să confirme cu **doi factori din trei categorii diferite**: ceva ce **știe** (parolă, PIN), ceva ce **are** (telefonul), ceva ce **este** (amprentă, față). Parola plus codul SMS e SCA; parola plus întrebarea de securitate nu e (ambele sunt „știe”).
- **În cod:** la plățile cu cardul online, SCA înseamnă **3-D Secure** (ecranul în care confirmi plata în aplicația băncii). Fluxul de plată are o stare în plus („aștept confirmarea clientului”) și excepții permise: sume mici (sub 30 de euro, cu limite cumulate), beneficiari de încredere, plăți recurente inițiate de comerciant.

**2. PCI-DSS (Payment Card Industry Data Security Standard).** Nu e lege, e un standard impus de Visa, Mastercard și ceilalți. Dacă stochezi, procesezi sau transmiți date de card, trebuie să-l respecți și ești auditat.

- **În cod:** CVV-ul nu se stochează niciodată. Numărul cardului (PAN) nu apare în log-uri, iar dacă e stocat, e criptat. Strategia principală: **reduci scope-ul**, adică faci ca datele de card să nu atingă deloc serverele tale. Clientul introduce cardul într-un formular al PSP-ului, iar tu primești doar un token. Așa majoritatea sistemelor tale nu intră în audit.

**3. GDPR (Regulamentul general privind protecția datelor).** Protejează datele personale ale cetățenilor UE.

- **Minimizare:** colectezi doar ce îți trebuie.
- **Dreptul de a fi uitat:** clientul poate cere ștergerea datelor.
- **Conflictul în fintech:** legea anti-spălare de bani te obligă să păstrezi tranzacțiile 5 ani (sau mai mult). Deci nu poți șterge tot. **Soluția în cod:** separi datele personale (nume, adresă, telefon) de cele tranzacționale. La cererea de ștergere, ștergi sau anonimizezi datele personale, iar tranzacțiile rămân legate de un ID fără sens (**pseudonimizare**).

**4. AML și KYC.**

- **KYC (Know Your Customer):** verifici identitatea clientului la înregistrare (buletin, selfie, adresă). În proiectele Zitec, „onboarding cu KYC automat”.
- **AML (Anti-Money Laundering), anti-spălarea banilor:** monitorizezi tranzacțiile suspecte (sume mari, multe tranzacții mici sub prag, țări cu risc) și le raportezi autorităților (în România, ONPCSB).
- **În cod:** reguli și scoruri de risc pe fluxul de tranzacții (vezi F6), verificarea clienților pe liste de sancțiuni, păstrarea dovezilor.

**5. DORA (Digital Operational Resilience Act).** Aplicabil din **ianuarie 2025** pentru firmele financiare din UE. Cere reziliență operațională: sistemele trebuie să reziste la incidente și să-și revină.

- **În cod și operare:** planuri de recuperare după dezastru **testate** (nu doar scrise), raportarea incidentelor majore către autoritate în termene stricte, inventarul și controlul furnizorilor terți (inclusiv cloud-ul: dacă AWS cade, ce faci?), teste de reziliență.

**Ce înseamnă toate astea pentru tine ca dezvoltator și lead.**

- **Audit trail:** cine a făcut ce, când, pentru orice operație sensibilă.
- **Criptare** la stocare și în tranzit.
- **Retenție:** cât timp păstrezi fiecare tip de date și cum le ștergi.
- **Log-uri curate:** fără PAN, CVV, parole, date personale în clar.
- **Teste de disaster recovery.**
- Ca lead: aduci aceste întrebări în discuție **la începutul** unui feature, nu când vine auditorul.

**Bonus (doar dacă ești întrebat):** PSD3 și Payment Services Regulation (PSR) sunt în pregătire și vor înlocui PSD2.

**Cum o spui la interviu.** „Nu sunt jurist, dar...”, apoi cele cinci, fiecare cu o frază „ce e” și o frază „ce înseamnă în cod”. Spune doar ce știi sigur.

**Cuvinte de reținut.**

- **SCA:** doi factori din trei categorii (știe, are, este).
- **3-D Secure:** implementarea SCA la plățile cu cardul online.
- **Pseudonimizare:** înlocuiești datele personale cu un ID fără sens.
- **KYC / AML:** cunoaște-ți clientul / anti-spălarea banilor.
- **DORA:** reziliență operațională pentru firmele financiare din UE.

## F5. Cum reprezinți și calculezi banii în Java? Cum împarți 100 de lei în 3 rate?

**Ideea în două fraze.** Banii nu se țin niciodată în `double` sau `float`, pentru că acestea nu pot reprezenta exact numere ca 0.1 și produc erori mici care se adună. Folosești `BigDecimal` sau un `long` cu suma în bani (cenți), mereu împreună cu moneda, iar la împărțiri distribui explicit restul, ca suma totală să rămână exactă.

**Pas cu pas.**

**De ce nu `double`.** Calculatorul ține numerele în binar (baza 2). Unele fracții zecimale nu au reprezentare exactă în binar, la fel cum 1/3 nu are reprezentare exactă în zecimal (0.3333... la infinit). În Java:

```java
System.out.println(0.1 + 0.2);   // 0.30000000000000004
```

O eroare de 0.00000000000000004 pare nimic, dar într-un sistem cu milioane de tranzacții pe zi, erorile se adună și, la reconciliere, sumele nu mai bat. La o bancă, „nu bat cu un ban” e un incident.

**Soluția 1: `BigDecimal`.** O clasă Java care ține numerele exact, în zecimal.

- **Construiește-l din `String`:** `new BigDecimal("0.1")` e exact 0.1. Dar `new BigDecimal(0.1)` (din double) preia eroarea: devine 0.1000000000000000055511151231257827... Alternativa sigură: `BigDecimal.valueOf(0.1)`.
- **Compară cu `compareTo`, nu cu `equals`:** `new BigDecimal("2.0").equals(new BigDecimal("2.00"))` e `false`, pentru că `equals` compară și numărul de zecimale (scale). `compareTo` compară doar valoarea: întoarce 0 dacă sunt egale.
- **Rotunjirea e mereu explicită:** `a.divide(b)` aruncă excepție dacă rezultatul are zecimale infinite (100 / 3). Trebuie să spui câte zecimale vrei și cum rotunjești: `a.divide(b, 2, RoundingMode.HALF_EVEN)`.
- **`HALF_EVEN` (rotunjirea bancherului):** la exact jumătate, rotunjește spre cifra pară (2.5 devine 2, 3.5 devine 4). Pe multe tranzacții, erorile de rotunjire se compensează în loc să se adune într-o singură direcție. `HALF_UP` e rotunjirea de la școală (2.5 devine 3). Care se folosește e o decizie de business.

**Soluția 2: `long` în unități minore.** Ții suma în bani (cenți), ca număr întreg: 100,50 lei = 10050 de bani. Adunările și scăderile sunt exacte și rapide. Trebuie doar să știi câte zecimale are moneda: leul și euro au 2, yenul japonez 0, dinarul din Bahrain 3. Java îți spune: `Currency.getInstance("RON").getDefaultFractionDigits()` dă 2.

**Mereu cu monedă.** Un număr fără monedă e o bombă: 100 de ce? Faci un tip `Money(BigDecimal amount, Currency currency)` care refuză să adune lei cu euro (aruncă excepție). Vezi clasa completă în `course.md`, secțiunea 2.

**Împărțirea în rate (partea a doua).** 100 de lei în 3 rate.

Calcul naiv: 100 / 3 = 33.333..., rotunjit la 33.33. Trei rate de 33.33 = 99.99. **A dispărut un ban.** Pe un milion de credite, au dispărut 10.000 de lei.

Calcul corect, numit **alocare**:

1. Lucrezi în bani: 10.000 de bani.
2. Împarți întreg: 10.000 / 3 = 3.333, rest 1.
3. Restul (1 ban) îl dai unei rate (sau primelor „rest” rate, câte un ban fiecare).
4. Rezultat: 33,34 + 33,33 + 33,33 = 100,00 exact.

```java
static List<Long> allocate(long totalMinor, int parts) {
    long base = totalMinor / parts;          // 3333
    long remainder = totalMinor % parts;     // 1
    List<Long> result = new ArrayList<>(parts);
    for (int i = 0; i < parts; i++) {
        result.add(base + (i < remainder ? 1 : 0));   // prima rată primește banul în plus
    }
    return result;                            // [3334, 3333, 3333]
}
```

**Cine primește banul în plus?** Prima rată, ultima rată? E o decizie de business, nu tehnică. O scrii explicit în cerințe și o testezi.

**La margini (unde ies banii din Java).**

- **Baza de date:** tipul `NUMERIC(19,4)` sau `DECIMAL`, niciodată `FLOAT` sau `DOUBLE`.
- **JSON:** JavaScript are doar numere `double`, deci un frontend care citește `"amount": 0.1` ca număr poate introduce erori. Trimiți suma ca string (`"amount": "100.50"`) sau în unități minore (`"amountMinor": 10050`).

**Comision de 1.5%.** `amount.multiply(new BigDecimal("0.015")).setScale(2, RoundingMode.HALF_EVEN)`. Rotunjirea se face o dată, la final, nu la fiecare pas intermediar.

**Cuvinte de reținut.**

- **Unități minore:** suma în cea mai mică subdiviziune (bani, cenți).
- **Scale:** numărul de zecimale ale unui `BigDecimal`.
- **`HALF_EVEN`:** rotunjirea bancherului.
- **Alocare:** împărțire în care restul se distribuie, ca totalul să rămână exact.
- **ISO 4217:** codurile oficiale de monedă (RON, EUR, USD).

## F6. Cum ai detecta în timp real tranzacții suspecte, de exemplu mai mult de 5 plăți de pe același card într-un minut?

**Ideea în două fraze.** Ții, pentru fiecare card, o listă cu momentele plăților din ultimul minut, și la fiecare plată nouă numeri câte sunt. Întrebarea importantă e dacă regula trebuie să **blocheze** plata (atunci verificarea e în fluxul de plată și trebuie să fie foarte rapidă) sau doar să **alerteze** după (atunci poate rula separat, pe un flux de evenimente).

**Pas cu pas.**

**De ce e o regulă utilă.** Un hoț care a furat datele unui card le testează rapid cu multe plăți mici („card testing”). Un client normal nu face 6 plăți într-un minut.

**Fereastra glisantă (sliding window).** „În ultimul minut” se schimbă în fiecare secundă: la 12:00:30, înseamnă 11:59:30–12:00:30. E ca o fereastră de 60 de secunde care alunecă odată cu timpul. Pentru fiecare card ții momentele plăților, și la fiecare plată nouă:

1. arunci momentele mai vechi de 60 de secunde;
2. adaugi momentul plății curente;
3. numeri: dacă sunt peste 5, regula se declanșează.

**Varianta 1: sincron, blochezi plata (cu Redis).** Verificarea se face înainte să trimiți plata la bancă, deci trebuie să dureze câteva milisecunde. **Redis** e o bază de date foarte rapidă, în memorie, partajată de toate instanțele serviciului (dacă ai ține lista în memoria Java, fiecare instanță ar vedea doar plățile ei).

În Redis folosești un **sorted set** (o listă ordonată după un scor) per card, cu momentul plății ca scor. Cei trei pași trebuie să fie **atomici** (nimeni să nu intervină între ei), altfel două plăți simultane pot număra greșit. Pentru asta, Redis rulează un mic **script Lua** ca o singură operație.

Dacă regula se declanșează, plata nu e neapărat respinsă: o poți trimite la verificare suplimentară (SCA, confirmare în aplicație).

**Varianta 2: asincron, alertezi (cu Kafka).** Fiecare plată devine un eveniment publicat în **Kafka** (un sistem care transportă fluxuri de evenimente). Cheia mesajului e cardul (tokenizat, nu numărul real!). Kafka garantează că toate mesajele cu aceeași cheie ajung pe aceeași **partiție** și sunt citite de același consumator, în ordine. Deci un singur consumator vede toate plățile unui card.

Consumatorul folosește **Kafka Streams** (o bibliotecă de procesare a fluxurilor) cu o fereastră glisantă și un **state store** (o mică bază de date locală în care ține numărătorile). Când regula se declanșează, publică o alertă pe alt topic, pentru echipa de risc.

**Decizii de business, nu doar tehnice.**

- **Fals pozitive:** un client cinstit blocat pe nedrept e o pierdere (nu mai cumpără, sună la suport). Pragul (5? 10?) se discută cu echipa de risc.
- **Reguli configurabile:** echipa de risc le schimbă des, deci nu le scrii în cod, ci în configurație sau într-un motor de reguli.
- **Ce faci dacă Redis cade?** **Fail open** (lași plățile să treacă fără verificare: risc de fraudă) sau **fail closed** (blochezi toate plățile: pierzi vânzări). E o decizie de business, pe care un lead o aduce în discuție.
- **Shadow mode:** o regulă nouă rulează întâi doar în log („aș fi blocat plata X”), fără să blocheze, ca să vezi câte fals pozitive ar produce.

**Audit.** Fiecare decizie se salvează cu regula și datele care au declanșat-o. Când un client reclamă, poți explica de ce plata a fost blocată.

**Cuvinte de reținut.**

- **Sliding window:** fereastră de timp care alunecă odată cu timpul.
- **Redis sorted set:** listă ordonată după scor, în memorie.
- **Script Lua în Redis:** mai multe operații executate atomic.
- **Partiție Kafka:** mesajele cu aceeași cheie ajung în aceeași partiție, în ordine.
- **Fail open / fail closed:** ce faci când sistemul de verificare e indisponibil.
- **Fals pozitiv:** client cinstit marcat drept suspect.

## F7. Explică ciclul de viață al unei plăți cu cardul, de la click pe „Plătește” până la banii în contul comerciantului.

**Ideea în două fraze.** O plată cu cardul are două faze mari: **autorizarea** (în câteva secunde: banca clientului spune „da” și blochează banii) și **decontarea** (după o zi sau două: banii se mută efectiv între bănci). Între ele sunt mulți actori, iar sistemul tău trebuie să știe în ce fază e fiecare plată.

**Pas cu pas.**

**Actorii (cine e cine).** Exemplu: Ana cumpără o carte de 100 de lei de pe un site.

| Actor | Cine e în exemplu | Rolul |
| --- | --- | --- |
| Cardholder | Ana | plătește |
| Merchant (comerciantul) | librăria online | vinde |
| PSP / gateway | Netopia, Stripe | primește datele cardului de la site și le duce mai departe |
| Acquirer | banca librăriei | primește banii pentru comerciant |
| Rețeaua de carduri | Visa sau Mastercard | conectează băncile între ele |
| Issuer (emitentul) | banca Anei, care i-a dat cardul | aprobă sau respinge plata |

**Pasul 1: introducerea cardului.** Ana scrie datele cardului. Ideal, într-un formular al PSP-ului (sau un câmp securizat), nu al librăriei, ca serverele librăriei să nu vadă niciodată numărul cardului (și să rămână în afara PCI-DSS). Librăria primește un **token**.

**Pasul 2: 3-D Secure (SCA).** Banca Anei îi cere să confirme plata în aplicația băncii sau cu un cod. Asta cere PSD2 (vezi F4). Există excepții: sume mici, plăți recurente.

**Pasul 3: autorizarea (secunde).** Cererea pleacă de la PSP la acquirer, apoi prin rețeaua Visa la issuer (banca Anei). Mesajele între bănci au un format standard vechi, **ISO 8583**. Banca Anei verifică: cardul e valid? Are bani? Pare fraudă? Dacă da, răspunde „aprobat” și pune un **hold** de 100 de lei pe contul Anei. **Banii nu au plecat încă**, doar sunt blocați. Ana vede în aplicație „tranzacție în așteptare”.

**Pasul 4: capture (încasarea).** Librăria confirmă că vrea banii. Pentru produse digitale, imediat. Pentru produse fizice, de obicei la livrare (dacă nu mai are cartea, nu capturează). Dacă nu capturează în câteva zile (de regulă până la 7), autorizarea expiră și hold-ul dispare.

**Pasul 5: clearing și settlement (decontarea, 1–2 zile).** La sfârșitul zilei, toate tranzacțiile capturate sunt trimise în **batch** (grup) prin rețea. Rețeaua calculează cât datorează fiecare bancă fiecărei bănci (**clearing**), apoi banii se mută efectiv (**settlement**), de obicei în **T+1** sau **T+2** (o zi sau două după tranzacție). Librăria primește 100 de lei minus comisioanele (ale acquirer-ului, rețelei, issuer-ului), de exemplu 98,50. PSP-ul îi trimite un **fișier de decontare** cu toate tranzacțiile plătite. Asta e fișierul pe care îl reconciliezi (vezi D3).

**Cum se întorc banii (trei operații diferite, nu le confunda).**

- **Void (anulare):** *înainte* de capture. Librăria anulează autorizarea, hold-ul dispare, banii nici nu s-au mișcat. Fără costuri.
- **Refund (rambursare):** *după* capture. Librăria trimite banii înapoi printr-o tranzacție nouă. Durează câteva zile până ajung la Ana.
- **Chargeback (contestație):** Ana contestă plata la *banca ei* („n-am primit cartea”, „nu eu am plătit”). Banca ia banii înapoi de la librărie, iar librăria are un termen să trimită dovezi. Costă comisioane și, dacă sunt multe, librăria poate pierde dreptul de a accepta carduri.

**CIT vs MIT.** **CIT** (Customer Initiated Transaction): Ana e prezentă și apasă „plătește”. **MIT** (Merchant Initiated Transaction): comerciantul inițiază plata fără ca Ana să fie prezentă, de exemplu abonamentul lunar Netflix sau rata lunară la un BNPL. MIT-urile sunt de obicei scutite de SCA, pentru că Ana a dat acordul la prima plată.

**Ce înseamnă asta pentru sistemul tău.**

- Stări separate pentru autorizat, capturat, decontat, rambursat, contestat, nu doar „plătit”.
- Sold disponibil (după hold) diferit de soldul contabil.
- Reconcilierea zilnică cu fișierul de decontare.
- Tokenizare, ca să stai în afara PCI-DSS.

**Cuvinte de reținut.**

- **Issuer / acquirer:** banca clientului / banca comerciantului.
- **Autorizare:** aprobare și blocarea banilor (hold).
- **Capture:** confirmarea încasării.
- **Clearing / settlement:** compensarea între bănci / mutarea efectivă a banilor.
- **T+1:** o zi lucrătoare după tranzacție.
- **Void / refund / chargeback:** anulare înainte de capture / rambursare după / contestație prin bancă.
- **ISO 8583:** formatul mesajelor dintre bănci și rețelele de carduri.
- **Network token:** un token emis de Visa sau Mastercard în locul numărului cardului, valabil la orice PSP.

## D1. Proiectează un serviciu de wallet: clienții au sold, pot încărca bani cu cardul și pot transfera bani între ei. Pornește de la 1 milion de utilizatori.

**Ideea în două fraze.** La un interviu de system design nu se caută „diagrama corectă”, ci felul în care gândești: întrebi ce trebuie să facă sistemul, estimezi volumul, alegi cel mai simplu design care merge, și explici în detaliu partea riscantă. Aici, partea riscantă e transferul de bani: să nu se piardă și să nu se dubleze nimic, chiar dacă mai multe operații vin în același timp.

**Pas cu pas.** Urmează mereu aceeași rețetă de 8 pași, cu voce tare. Desenează pe tablă (sau în tool-ul online) cutii și săgeți pe măsură ce vorbești.

**Pasul 1: cerințele (2–3 minute).** Nu începe să desenezi. Întreabă:

- **Funcționale** (ce face): vezi soldul și istoricul, încarci bani cu cardul (top-up), trimiți bani altui utilizator.
- **Nefuncționale** (cât de bine): consistență strictă (banii nu se pierd, nu se dublează), latență sub o secundă la transfer, disponibilitate mare, audit complet.
- **Întrebări:** o singură monedă? Limite pe transfer? Transferul e instant? Cine sunt utilizatorii, doar România?

Intervievatorul răspunde sau îți spune „alege tu”. Ambele sunt bune: notezi presupunerile.

**Pasul 2: estimarea (calcule pe un colț de hârtie).** 1 milion de utilizatori × 10 tranzacții pe lună = 10 milioane de tranzacții pe lună. O lună are aproximativ 2,6 milioane de secunde, deci în medie **4 tranzacții pe secundă**. La vârf (seara, de sărbători), poate de 10 ori mai mult: **40 pe secundă**.

**Concluzia, pe care o spui cu voce tare:** 40 de tranzacții pe secundă e un volum mic pentru un PostgreSQL bine configurat (duce mii). Deci nu am nevoie de baze de date distribuite, sharding sau NoSQL. Aleg o bază relațională, care îmi dă tranzacții ACID gratuit. Asta e o decizie de senior: complexitatea vine doar când e nevoie de ea.

**Pasul 3: componentele (cutiile).**

- **API Gateway:** intrarea unică; verifică autentificarea, aplică rate limiting.
- **wallet-service:** deține conturile, ledger-ul și soldurile.
- **payment-service:** vorbește cu PSP-ul pentru încărcările cu cardul.
- **PostgreSQL** cu o replică (o copie, pentru citiri și pentru cazul în care cade baza principală).
- **Kafka:** evenimente către alte servicii (notificări, antifraudă).

**Pasul 4: modelul de date (tabelele).**

- `account(id, user_id, currency, balance, version)`: `balance` e doar un snapshot (vezi F2).
- `transaction(id, type, status, idempotency_key UNIQUE, created_at)`
- `ledger_entry(id, transaction_id, account_id, amount, currency, created_at)`: doar se adaugă, nu se modifică.
- `outbox(id, aggregate_id, type, payload, created_at, published_at)`: evenimente de trimis.

**Pasul 5: transferul, explicat în detaliu (partea cea mai importantă).** Ana trimite 50 de lei lui Mihai. Totul într-o singură tranzacție de bază de date:

1. Inserez cheia de idempotency (dacă există deja, e o reîncercare: întorc rezultatul vechi; vezi F1).
2. Blochez cele două conturi cu `SELECT ... FOR UPDATE`, **în ordinea ID-urilor** (ca să nu am deadlock; vezi S1).
3. Verific că Ana are cel puțin 50 de lei.
4. Inserez două rânduri în ledger: -50 la Ana, +50 la Mihai.
5. Actualizez snapshot-urile de sold.
6. Inserez în `outbox` evenimentul „TransferCompleted”.
7. Commit.

Dacă orice pas eșuează, rollback: nimic nu s-a întâmplat.

**De ce outbox?** Dacă aș trimite evenimentul direct în Kafka, ar putea pleca înainte ca tranzacția să facă commit (și apoi tranzacția să eșueze), sau tranzacția să reușească și Kafka să fie indisponibil (evenimentul se pierde). Cu outbox, evenimentul e salvat în aceeași tranzacție cu transferul, iar un proces separat îl citește din tabel și îl trimite în Kafka. Vezi `interview-sheet.md` Q3.

**Pasul 6: încărcarea cu cardul (top-up).**

1. Creez o plată `PENDING`.
2. Clientul e trimis la PSP pentru 3-D Secure.
3. Soldul îl creditez **doar** când primesc confirmarea prin webhook (verificat după semnătură, procesat idempotent; vezi F3), nu când clientul se întoarce pe site (ar putea închide browserul).
4. Un job rezolvă plățile rămase în `PENDING`.

**Pasul 7: operarea.**

- **Reconciliere zilnică** cu fișierul de decontare al PSP-ului (vezi D3).
- **Job care verifică invarianta ledger-ului:** suma tuturor înregistrărilor e zero, fiecare snapshot e egal cu suma înregistrărilor lui.
- **Metrici și alerte:** latența transferului, plăți blocate în PENDING, erori de lock.
- **Audit log.**

**Pasul 8: ce schimbi la scară mai mare (spui la final).** La 100 de milioane de utilizatori:

- **Partiționez** tabelul de ledger după `account_id` (îl împart în bucăți mai mici).
- **Arhivez** înregistrările vechi.
- **CQRS** (separarea citirilor de scrieri): istoricul se citește dintr-o replică sau dintr-o bază separată, optimizată pentru căutare.
- **Hotspot-ul contului de comisioane:** fiecare transfer îl atinge, deci toate transferurile se bat pe lock-ul lui. Îl spargi în 10 sub-conturi și alegi unul la întâmplare la fiecare transfer; la raportare le aduni.

**Greșeala clasică.** Să începi cu „pun 15 microservicii, Kafka, Cassandra și Kubernetes”. Intervievatorii seniori penalizează complexitatea nejustificată. Cerințe, estimare, apoi simplu.

**Cuvinte de reținut.**

- **Funcțional / nefuncțional:** ce face / cât de bine (latență, disponibilitate, consistență).
- **Estimare de volum:** calculul de tranzacții pe secundă, care justifică alegerile.
- **Outbox:** evenimentele salvate în aceeași tranzacție, trimise ulterior.
- **Hotspot:** o resursă pe care se bat prea multe operații.
- **CQRS:** modele separate pentru citire și scriere.
- **Partiționare:** împărțirea unui tabel mare în bucăți.

## D2. Clientul vrea să integreze trei PSP-uri (de exemplu Stripe, Adyen și un procesator local) și să poată schimba între ele dacă unul cade. Cum proiectezi?

**Ideea în două fraze.** Faci un model de plată propriu, care nu depinde de niciun PSP, și câte un „adaptor” pentru fiecare PSP, ca să poți adăuga sau schimba un PSP fără să rescrii restul sistemului. Partea delicată e failover-ul: poți trece pe alt PSP doar dacă ești sigur că primul nu a încasat deja banii.

**Pas cu pas.**

**De ce vrea clientul mai multe PSP-uri.** Dacă singurul PSP cade, nu mai vinde nimic. Diferite PSP-uri au comisioane diferite pe țări și tipuri de carduri. Un procesator local poate avea rate de aprobare mai bune pentru cardurile românești.

**Analogie: priza universală.** Laptopul tău nu știe ce priză e în perete. Are un adaptor: în Anglia pui adaptorul englezesc, în SUA pe cel american. Laptopul (sistemul tău) rămâne la fel.

**Pasul 1: modelul intern.** Un obiect `Payment` cu stările *tale* (CREATED, PENDING, AUTHORIZED, CAPTURED...), suma, moneda, referința ta unică. Nimic din el nu menționează Stripe.

**Pasul 2: interfața și adaptoarele.**

```java
interface PaymentProvider {
    AuthorizationResult authorize(PaymentRequest request);
    CaptureResult capture(String providerReference, Money amount);
    RefundResult refund(String providerReference, Money amount);
    PaymentStatus getStatus(String myReference);
}

class StripeProvider implements PaymentProvider { ... }   // traduce în/din API-ul Stripe
class AdyenProvider implements PaymentProvider { ... }
class LocalProcessorProvider implements PaymentProvider { ... }
```

Fiecare adaptor traduce: cererile tale în formatul PSP-ului, stările și codurile de eroare ale PSP-ului în ale tale (Stripe zice `card_declined`, Adyen zice `Refused`; la tine ambele devin `DECLINED`). Se numește **arhitectură hexagonală** (ports and adapters): domeniul tău e în centru, iar tot ce e extern se conectează prin adaptoare.

**Pasul 3: routing-ul (cine primește plata).** Un **router** alege PSP-ul după reguli: moneda (euro la Adyen), țara cardului (carduri românești la procesatorul local), costul, rata de succes din ultima oră. Regulile sunt în configurație, ca echipa de business să le schimbe fără deploy.

**Pasul 4: failover-ul (partea grea).** PSP-ul A cade. Când poți trimite plata la B?

- **Sigur:** conexiunea a fost refuzată (cererea nici nu a ajuns), circuit breaker-ul lui A e deschis (nici nu ai trimis), sau A a răspuns explicit „respins” sau „indisponibil, nu am procesat”.
- **Periculos:** **timeout**. Poate A a încasat banii și doar răspunsul s-a pierdut. Dacă trimiți la B, clientul plătește de două ori. Corect: întâi întrebi A „ce s-a întâmplat cu plata mea X?” (vezi F3), și doar dacă A spune „n-am primit nimic” treci la B.

**Pasul 5: reziliența per PSP.** Fiecare PSP are în **Resilience4j** propriile setări:

- **Timeout:** cât aștepți maxim răspunsul.
- **Circuit breaker:** dacă un PSP eșuează des, nu-l mai chemi o vreme (vezi `interview-sheet.md` Q6).
- **Bulkhead:** limită de cereri simultane spre fiecare PSP, ca un PSP lent să nu ocupe toate thread-urile și să le blocheze și pe celelalte.

**Pasul 6: webhook-urile.** Fiecare PSP trimite notificări în formatul lui. Fiecare are un endpoint separat (`/webhooks/stripe`, `/webhooks/adyen`), care verifică semnătura specifică PSP-ului și transformă mesajul într-un eveniment intern standard („PaymentAuthorized”).

**Pasul 7: reconcilierea**, separată pentru fiecare PSP, pe fișierele lui.

**Limitarea de business (spune-o, arată maturitate).** Cardurile salvate („ține minte cardul”) sunt tokenizate **la un anumit PSP**. Tokenul de la Stripe nu funcționează la Adyen. Deci la failover, clienții cu carduri salvate nu pot plăti la B. Soluții: **network tokens** (tokenuri emise de Visa sau Mastercard, care merg la orice PSP), sau un **vault** propriu (stochezi tu cardurile criptate), care însă te bagă complet în PCI-DSS (scump). Asta se discută cu clientul de la început.

**Testarea.** Fiecare PSP are un **sandbox** (un mediu de test cu carduri false). În testele automate, **WireMock** simulează răspunsurile PSP-ului, inclusiv cele urâte: timeout, eroare 500, webhook duplicat.

**Cuvinte de reținut.**

- **Adapter / hexagonal architecture:** domeniul nu depinde de sistemele externe.
- **Routing:** alegerea PSP-ului după reguli.
- **Failover:** trecerea pe alt PSP când unul cade.
- **Circuit breaker / bulkhead:** oprești apelurile spre un sistem căzut / limitezi concurența spre el.
- **Sandbox:** mediu de test al PSP-ului.
- **Network token:** token valabil la orice PSP.

## D3. Proiectează reconcilierea zilnică: compari 5 milioane de tranzacții interne cu fișierul de decontare primit de la PSP.

**Ideea în două fraze.** Reconcilierea răspunde la întrebarea „ce credem noi că s-a întâmplat coincide cu ce spune PSP-ul și cu banii primiți?”. Încarci fișierul PSP-ului într-un tabel, îl compari cu tranzacțiile tale printr-un join în baza de date, sortezi diferențele pe categorii, iar oamenii investighează doar excepțiile.

**Pas cu pas.**

**Analogie.** La sfârșitul lunii compari extrasul de cont de la bancă cu bonurile tale. Bifezi ce se potrivește. Rămân: o plată pe extras fără bon (ce e asta?), un bon fără plată pe extras (n-a trecut?), o sumă diferită. Pe astea le investighezi. Reconcilierea e același lucru, cu 5 milioane de rânduri, automat, în fiecare zi.

**De ce e nevoie de ea, dacă avem deja webhook-uri?** Webhook-urile se pot pierde, bug-urile se întâmplă, PSP-ul poate procesa ceva diferit de ce credem. Reconcilierea e ultima plasă de siguranță, iar auditorii și regulatorii o cer.

**Pasul 1: aduci fișierul.** PSP-ul îl pune zilnic pe un **SFTP** (un server de fișiere securizat), sau îl oferă printr-un API. De obicei e CSV: referința ta, referința PSP-ului, suma, moneda, comisionul, data decontării, statusul.

Verificări înainte de orice: fișierul e complet (are numărul de rânduri anunțat în antet sau un checksum)? L-am mai procesat (după nume sau hash)? Dacă l-ai procesa de două ori, ai înregistra banii de două ori.

**Pasul 2: îl încarci într-un tabel de staging.** „Staging” e un tabel temporar, de lucru. Cu 5 milioane de rânduri, nu le citești pe toate în memoria Java. Folosești **Spring Batch**, un framework pentru procesări mari: citește fișierul în bucăți (**chunk-uri**) de câteva mii de rânduri, le scrie în baza de date, și ține minte unde a rămas. Dacă jobul crapă la rândul 3 milioane, îl repornești de acolo, nu de la zero (**restartabil**). Pentru încărcare foarte rapidă în PostgreSQL, comanda `COPY`.

**Pasul 3: normalizezi.** Aduci totul la același format:

- sume în unități minore (bani);
- coduri de monedă standard;
- ore în UTC (ora universală, fără fus orar);
- **ziua de decontare** a PSP-ului, care nu e neapărat ziua ta calendaristică: o plată de la 23:59 poate apărea în fișierul de a doua zi.

**Pasul 4: potrivirea (matching), în baza de date.** Un join între staging și tranzacțiile tale, pe **referința ta** pe care ai trimis-o la PSP (de aceea e esențial să trimiți mereu o referință unică). Cu index pe coloană, join-ul pe milioane de rânduri durează secunde. Baza de date e făcută exact pentru asta, mult mai bine decât un `HashMap` în Java.

**Pasul 5: cele cinci categorii de rezultat.**

1. **Potrivite:** există la ambii, aceeași sumă, același status. Majoritatea covârșitoare.
2. **La PSP, dar nu la noi (sau la noi FAILED):** cel mai periculos caz. Clientul a plătit, dar noi credem că nu. Poate nu i-am livrat produsul.
3. **La noi SUCCESS, dar nu la PSP:** am livrat, dar banii nu au venit.
4. **Sumă diferită.**
5. **Status diferit:** de exemplu, rambursată la PSP, dar nu la noi.

**Pasul 6: ce faci cu rezultatele.**

- **Potrivitele:** le marchezi ca reconciliate și înregistrezi în ledger comisioanele și suma decontată efectiv (100 de lei încasați, 1,50 comision, 98,50 primiți).
- **Excepțiile:** merg într-o **coadă de investigare** pentru echipa de operațiuni, cu tot contextul (ce zicem noi, ce zice PSP-ul). Unele se rezolvă automat (o plată care apare a doua zi, după toleranța de timp).
- **Alerte:** dacă excepțiile depășesc un prag (de exemplu 0,1% sau orice sumă peste un plafon), se trimite alertă.

**Pasul 7: proprietăți ale jobului.**

- **Idempotent pe zi:** dacă rulezi reconcilierea pentru 11 decembrie de două ori, rezultatul e același, nu dublu.
- **Nu încarcă baza principală:** rulează noaptea, sau pe o replică.
- **Raport și audit:** un rezumat zilnic (câte potrivite, câte excepții, ce sume) păstrat pentru auditori.

**Cuvinte de reținut.**

- **Reconciliere:** compararea a două surse de adevăr.
- **Fișier de decontare (settlement file):** lista tranzacțiilor plătite de PSP.
- **SFTP:** transfer securizat de fișiere.
- **Staging table:** tabel temporar de lucru.
- **Spring Batch, chunk, restartabil:** framework de procesare în bucăți, care poate fi reluat de unde a rămas.
- **Matching:** potrivirea rândurilor după o cheie.

## D4. Proiectează un middleware BNPL: un client cumpără în rate pe un site de e-commerce. Middleware-ul primește cererea, cere decizia de credit, creează creditul în core banking și confirmă comanda.

**Ideea în două fraze.** Middleware-ul e un „dispecer” care coordonează mai multe sisteme externe (magazinul, verificarea identității, scoringul de credit, sistemul bancar, procesatorul de plăți), pas cu pas, ținând minte unde a ajuns fiecare cerere. Dacă un pas eșuează definitiv, anulează pașii deja făcuți, ca să nu rămână un credit fără comandă sau o comandă fără credit.

**Pas cu pas.**

**Ce e BNPL.** **Buy Now, Pay Later** („cumpără acum, plătește mai târziu”): cumperi un telefon de 3.000 de lei și îl plătești în rate, aprobat instant în checkout. Exact proiectul livrat de Zitec pentru HeyBlu, integrat cu eMAG.

**Ce e core banking.** Sistemul central al unei bănci sau instituții de credit: ține conturile, creditele, ratele, dobânzile. Exemple: Mambu (partener Zitec), Temenos. Middleware-ul *nu* calculează rate sau dobânzi; asta face core banking-ul.

**Ce e middleware.** Software „la mijloc”, care leagă sisteme care nu vorbesc direct între ele. Analogie: un dispecer de taxiuri care primește comanda clientului, verifică un șofer liber, îl trimite, confirmă clientului. Nu conduce taxiul și nu face prețul, doar coordonează.

**Pasul 1: cerințele (întrebi).**

- Cât poate aștepta clientul în checkout? 5 secunde (atunci totul e rapid și sincron) sau câteva minute (atunci îi spui „te anunțăm”)?
- Ce sisteme sunt implicate? KYC (verificarea identității), scoring sau biroul de credit, core banking, PSP (pentru avans sau prima rată).
- Ce volum la vârf? **Black Friday** poate însemna de 20 de ori traficul normal.
- Ce se întâmplă dacă creditul e aprobat, dar comanda e anulată?

**Pasul 2: fluxul ca saga orchestrată.** O **saga** e o tranzacție lungă formată din mai mulți pași, fiecare cu un pas de anulare (**compensare**). **Orchestrată** înseamnă că există un coordonator central (middleware-ul) care spune fiecărui sistem ce să facă, spre deosebire de **coregrafie**, unde fiecare serviciu reacționează singur la evenimentele celorlalți (cum era saga ta din proiectul de retail, `interview-sheet.md` Q2).

De ce orchestrare aici: mulți pași, toți către sisteme externe, și vrei să vezi într-un singur loc unde e fiecare cerere.

Entitatea `LoanApplication` trece prin stări salvate în baza de date:

| Pas | Ce face | Compensare dacă ulterior ceva eșuează definitiv |
| --- | --- | --- |
| RECEIVED | primește cererea de la magazin | – |
| KYC_OK | verifică identitatea clientului | – (nimic de anulat) |
| SCORING_OK | cere decizia de credit | – |
| LOAN_CREATED | creează creditul în core banking | anulează creditul |
| FIRST_PAYMENT_OK | încasează avansul prin PSP | rambursează avansul |
| CONFIRMED | confirmă comanda la magazin | – |

Fiecare pas salvează rezultatul **înainte** de pasul următor. Dacă middleware-ul crapă la mijloc, la repornire vede „cererea 77 e la LOAN_CREATED” și continuă de acolo.

**Pasul 3: API-ul spre magazin.**

- Cererea vine cu **ID-ul comenzii** ca idempotency key: dacă magazinul reîncearcă, nu se creează două credite (vezi F1).
- Dacă decizia durează mai mult decât poate aștepta checkout-ul, răspunzi **202 Accepted** („am primit, lucrez la ea”) cu o referință, iar rezultatul îl trimiți printr-un **webhook semnat** către magazin (sau magazinul întreabă periodic, polling).

**Pasul 4: integrările.** Câte un adaptor pentru fiecare sistem extern, ca **anti-corruption layer**: un strat care traduce modelul lor în al tău, ca formatul ciudat al core banking-ului să nu „contamineze” restul codului. Când clientul migrează pe alt core banking (s-a întâmplat la HeyBlu), schimbi doar adaptorul.

Fiecare integrare are: timeout, retry cu backoff (pauze tot mai mari) **doar** pe operațiile sigure de repetat, circuit breaker și bulkhead separate.

**Pasul 5: Black Friday.**

- Cererile intră într-o **coadă** (Kafka sau SQS), care absoarbe vârful.
- Consumatorii **scalează automat** în Kubernetes (mai multe instanțe când coada crește).
- Dar core banking-ul are și el o limită (de exemplu 100 de cereri pe secundă). Un **rate limiter** (vezi C2) se asigură că nu-l dai jos, altfel nu mai merge nimic.
- **Teste de încărcare** înainte de campanii.

**Pasul 6: conformitate.** Datele personale criptate și minimizate (GDPR), consimțământul clientului salvat, KYC și AML înainte de acordarea creditului, audit pe fiecare decizie de credit cu motivul ei (clientul are dreptul să afle de ce a fost refuzat).

**Pasul 7: operare.** Un dashboard cu câte cereri sunt blocate pe fiecare stare și de cât timp. Reconciliere zilnică între middleware, core banking și PSP.

**Întrebarea-capcană: core banking-ul e căzut 30 de minute în Black Friday.** Răspuns: circuit breaker-ul se deschide, cererile noi stau în coadă (nu se pierd), clientul vede „cererea ta e în analiză, primești răspunsul în câteva minute” (dacă businessul acceptă) sau magazinul arată temporar alte metode de plată. Când core banking-ul revine, coada se golește în ritmul permis de rate limiter.

**Cuvinte de reținut.**

- **BNPL:** cumperi acum, plătești în rate.
- **Core banking:** sistemul central de conturi și credite.
- **Middleware:** software care coordonează sisteme diferite.
- **Saga orchestrată vs coregrafie:** coordonator central vs servicii care reacționează la evenimente.
- **Compensare:** pasul care anulează un pas anterior.
- **Anti-corruption layer:** strat de traducere care izolează modelul tău de cel extern.
- **202 Accepted:** „am primit cererea, rezultatul vine mai târziu”.

## D5. Cum rulezi un serviciu Spring Boot în Kubernetes, în producție, pentru un sistem de plăți?

**Ideea în două fraze.** Kubernetes pornește, oprește, mută și înmulțește automat aplicația ta, dar ca să facă asta fără să piardă plăți, aplicația trebuie să coopereze: să spună când e gata, să se oprească frumos, să nu țină nimic important în memoria ei, și să-și ia configurația și secretele din afară. Restul e despre disponibilitate, observabilitate și securitate.

**Pas cu pas.**

**Ce e Kubernetes, pe scurt.** Aplicația ta e împachetată într-o **imagine Docker** (un pachet care conține aplicația și tot ce îi trebuie ca să ruleze). Kubernetes rulează copii ale acestei imagini, numite **pod-uri**, pe mai multe servere. Tu îi spui „vreau 3 copii”, iar el se asigură că sunt mereu 3: dacă una moare, pornește alta.

**Analogie.** Kubernetes e managerul unui restaurant cu mulți bucătari (pod-uri). Pune bucătari noi când e aglomerat, îi trimite acasă când e liniște, îl înlocuiește pe cel care leșină. Dar bucătarii trebuie să-l anunțe când sunt gata de lucru, să termine farfuria începută înainte să plece, și să nu țină rețetele doar în cap.

**1. Imaginea.**

- Mică și sigură: o imagine de bază minimă, aplicația rulată cu un utilizator obișnuit (**non-root**), nu cu administratorul.
- Construită cu straturi (layered jar sau Buildpacks), ca la o schimbare de cod să se reconstruiască doar stratul cu codul tău, nu și bibliotecile.
- Cu versiune fixă (`payments:1.4.2`), niciodată `latest` (nu știi ce rulează de fapt).
- Scanată de vulnerabilități în CI.

**2. Probele (aplicația îi spune lui Kubernetes cum se simte).** Spring Boot Actuator le oferă automat:

- **Liveness** („trăiesc?”): dacă răspunde „nu”, Kubernetes **omoară** pod-ul și pornește altul. Trebuie să verifice doar dacă procesul e blocat, **nu** baza de date. Altfel: baza de date are o problemă de un minut, toate pod-urile răspund „nu”, Kubernetes le omoară pe toate în buclă, și ai transformat o problemă mică într-una mare.
- **Readiness** („pot primi trafic?”): dacă răspunde „nu”, Kubernetes nu-i mai trimite cereri, dar nu-l omoară. Ex.: pod-ul abia pornește și încă își încarcă datele.
- **Startup:** pentru aplicații care pornesc greu, ca liveness-ul să nu le omoare în timpul pornirii.

**3. Oprirea frumoasă (graceful shutdown).** La un deploy, Kubernetes oprește pod-urile vechi. Dacă le oprește brusc, plățile în curs se întrerup la mijloc. Cu `server.shutdown=graceful`, Spring nu mai primește cereri noi, termină ce are în lucru (într-un timp limită), apoi se oprește. La fel și consumatorii Kafka: termină mesajul curent și își confirmă progresul.

**4. Resursele.** Fiecare pod declară **requests** (cât îi trebuie sigur, ca să fie pus pe un server cu loc) și **limits** (maximul permis). Pentru Java: `-XX:MaxRAMPercentage=75`, ca heap-ul să ia doar 75% din limita de memorie a containerului; restul e pentru memoria non-heap. Altfel containerul e omorât (**OOMKilled**; vezi J2).

**5. Configurația și secretele, din afară.**

- Configurația obișnuită (URL-uri, timeout-uri) în **ConfigMap**.
- Secretele (parole, chei API) în **AWS Secrets Manager**, Vault sau Azure Key Vault, injectate la pornire. **Niciodată** în imagine sau în Git. (Odero PAY, proiectul Zitec, folosește exact AWS Secrets Manager.)
- Aceeași imagine rulează în test și în producție; doar configurația diferă.

**6. Disponibilitatea.**

- **Minim 3 replici**, pe zone diferite (centre de date diferite), ca o cădere a unei zone să nu oprească serviciul.
- **PodDisruptionBudget:** „nu opri niciodată mai mult de un pod deodată” (de exemplu când se fac lucrări pe servere).
- **Rolling update:** pod-urile se înlocuiesc unul câte unul. De aceea fiecare versiune trebuie să funcționeze alături de cea anterioară, inclusiv cu schema bazei de date (vezi S3).
- **Stateless:** aplicația nu ține date importante în memorie (sesiuni, cozi), pentru că orice pod poate muri oricând. Totul în baza de date, Redis sau Kafka.

**7. Scalarea.** **HPA** (Horizontal Pod Autoscaler) adaugă pod-uri când crește CPU-ul. Pentru consumatorii de mesaje, se scalează după **lag** (câte mesaje așteaptă în coadă), de exemplu cu KEDA.

**8. Observabilitatea (să vezi ce se întâmplă).**

- **Log-uri** în JSON, cu correlation ID, adunate centralizat.
- **Metrici** prin Micrometer, colectate de Prometheus, afișate în Grafana.
- **Tracing** cu OpenTelemetry: vezi drumul unei cereri prin toate serviciile.

**9. Infrastructura ca cod.** Clusterul și resursele cloud descrise în **Terraform**, aplicația în **Helm charts**. Totul în Git, revizuit, reproductibil. Mediile de test și producție sunt identice.

**10. Securitatea pentru PCI-DSS.** Serviciile care ating date de card stau într-un **namespace** separat (o zonă izolată a clusterului), cu **network policies** (reguli despre cine poate vorbi cu cine) și **mTLS** între servicii. Așa restul clusterului rămâne în afara auditului PCI. Zitec folosește și **Falco**, care monitorizează în timp real comportamentul suspect din cluster.

**Dacă n-ai lucrat cu Kubernetes în producție.** Spune-o direct: „Am lucrat cu X; în Kubernetes, partea care ține de aplicație e...”, apoi punctele 2–5. Ele sunt oricum responsabilitatea developerului, nu a echipei de infrastructură.

**Cuvinte de reținut.**

- **Pod:** o copie a aplicației care rulează în Kubernetes.
- **Liveness / readiness:** „trăiesc?” / „pot primi trafic?”.
- **Graceful shutdown:** oprire după terminarea lucrului în curs.
- **ConfigMap / Secret:** configurație / date secrete, din afara imaginii.
- **HPA:** scalare automată după încărcare.
- **Rolling update:** înlocuire treptată a pod-urilor.
- **Terraform / Helm:** infrastructură / aplicații descrise ca cod.
- **Namespace, network policy:** izolarea unei zone din cluster.

## C1. Implementează metoda `transfer(fromId, toId, amount)` între două conturi în memorie, thread-safe, fără deadlock.

**Ideea în două fraze.** Când mai multe thread-uri fac transferuri în același timp, trebuie să blochezi conturile implicate, ca verificarea soldului și modificarea lui să nu fie întrerupte de altcineva. Ca să nu apară un deadlock (două transferuri care se așteaptă reciproc la nesfârșit), blochezi conturile mereu în aceeași ordine, de exemplu după ID.

**Pas cu pas.**

**Ce înseamnă „thread-safe”.** Codul funcționează corect chiar dacă e rulat de mai multe thread-uri simultan. Fără protecție, apare problema **check-then-act**:

```
Thread 1: verifică soldul A (100) >= 60? da
Thread 2: verifică soldul A (100) >= 60? da
Thread 1: A = 100 - 60 = 40
Thread 2: A = 100 - 60 = 40     // ar fi trebuit să fie refuzat!
```

S-au transferat 120 dintr-un cont cu 100, iar soldul arată 40. Verificarea și modificarea trebuie să fie **atomice** (de neîntrerupt).

**Ce e un lock.** Un lacăt: un singur thread îl poate ține la un moment dat. Celelalte care vor să-l ia așteaptă. În Java: `synchronized` sau `ReentrantLock`.

**Varianta simplă: un lock global.** Pui `synchronized` pe metoda `transfer`. E corectă, dar toate transferurile din bancă se fac pe rând, chiar și cele între conturi care nu au nicio legătură (C la D așteaptă după A la B). E ca o bancă cu un singur ghișeu pentru toată țara. Acceptabil ca primă variantă, dar spui compromisul.

**Varianta bună: un lock per cont.** Transferul A la B blochează doar A și B. Transferul C la D poate rula în paralel.

**Problema: deadlock-ul.** Simultan:

- Thread 1 face transfer A la B: blochează A, apoi vrea B.
- Thread 2 face transfer B la A: blochează B, apoi vrea A.

Thread 1 ține A și așteaptă B. Thread 2 ține B și așteaptă A. Niciunul nu cedează. Programul se blochează pentru totdeauna.

**Analogie.** Doi oameni pe un pod îngust, din direcții opuse; fiecare așteaptă ca celălalt să dea înapoi. Soluția: o regulă comună („pe pod intră întâi cel care vine dinspre nord”).

**Soluția: ordinea lock-urilor.** Toată lumea blochează întâi contul cu ID-ul mai mic. Ambele thread-uri vor încerca întâi să ia A (dacă A are ID mai mic). Unul reușește, celălalt așteaptă *înainte* să țină ceva. Nu mai există așteptare circulară, deci nu mai există deadlock.

**Codul, explicat linie cu linie.**

```java
public void transfer(long fromId, long toId, BigDecimal amount) {
    // 1. Validări: sumă pozitivă, conturi diferite
    if (amount == null || amount.signum() <= 0) throw new IllegalArgumentException("Amount must be positive");
    if (fromId == toId) throw new IllegalArgumentException("Same account");

    Account from = find(fromId);        // aruncă excepție dacă nu există
    Account to = find(toId);

    // 2. Ordinea: întâi contul cu ID mai mic
    Account first = fromId < toId ? from : to;
    Account second = fromId < toId ? to : from;

    first.lock.lock();
    try {
        second.lock.lock();
        try {
            // 3. Verificarea și modificarea, ÎN INTERIORUL lock-urilor
            if (from.balance.compareTo(amount) < 0) throw new InsufficientFundsException(fromId, amount);
            from.balance = from.balance.subtract(amount);
            to.balance = to.balance.add(amount);
        } finally {
            second.lock.unlock();       // 4. eliberat ORICE s-ar întâmpla
        }
    } finally {
        first.lock.unlock();
    }
}
```

- **`BigDecimal`:** bani, deci nu `double` (vezi F5).
- **`compareTo`:** nu `equals` (vezi F5).
- **`try/finally`:** dacă se aruncă o excepție (fonduri insuficiente), lock-ul se eliberează oricum. Fără `finally`, lock-ul ar rămâne blocat pentru totdeauna.
- **`ConcurrentHashMap`** pentru conturi: map-ul în sine e folosit de mai multe thread-uri.

**Cum testezi (spune asta, contează mult).**

1. Creezi 10 conturi cu câte 1.000 de lei (total 10.000).
2. Pornești 50 de thread-uri cu un `ExecutorService`. Un `CountDownLatch` le ține pe toate la start și le eliberează simultan (ca să maximizezi concurența).
3. Fiecare face 1.000 de transferuri aleatorii.
4. La final verifici **invarianta**: suma tuturor soldurilor e tot 10.000, și niciun sold nu e negativ.
5. Demonstrație: dacă scoți ordonarea lock-urilor, testul se blochează. Asta dovedește că deadlock-ul era real.

**Încheierea care te face senior.** „Asta merge într-o singură JVM. În producție, cu mai multe instanțe, lock-urile Java nu se văd între instanțe. Același principiu se mută în baza de date: `SELECT ... FOR UPDATE` pe ambele conturi, în ordinea ID-urilor” (vezi S1).

**Follow-up-uri, pe scurt.**

- **Timeout la lock:** `tryLock(100, MILLISECONDS)`; dacă nu reușești, eliberezi ce ai luat și reîncerci.
- **Citirea soldului fără să blochezi transferurile:** `ReadWriteLock` (mai mulți cititori simultan, un singur scriitor).
- **Transfer din 3 conturi:** aceeași regulă, sortezi toate conturile după ID și le blochezi în ordine.

**Cuvinte de reținut.**

- **Thread-safe:** corect la execuție simultană.
- **Check-then-act:** verifici, apoi acționezi; periculos fără lock.
- **Deadlock:** așteptare circulară, nimeni nu avansează.
- **Lock ordering:** blocare în ordine fixă, ca să eviți deadlock-ul.
- **`CountDownLatch`:** pornește mai multe thread-uri în același moment.

## C2. Implementează un rate limiter de tip token bucket: maxim N cereri pe secundă per client.

**Ideea în două fraze.** Fiecare client are o găleată cu jetoane: fiecare cerere consumă un jeton, iar găleata se umple la loc cu un ritm constant (N jetoane pe secundă), până la o capacitate maximă. Dacă găleata e goală, cererea e respinsă cu HTTP 429.

**Pas cu pas.**

**De ce rate limiting.** Ca un client (sau un atacator) să nu poată trimite 10.000 de cereri pe secundă și să blocheze serviciul pentru toți ceilalți. Sau ca tu să nu depășești limita unui sistem extern (core banking-ul din D4).

**Analogie: jetoanele de la spălătorie.** Primești un jeton pe secundă, dar buzunarul ține maxim 5. Fiecare spălare costă un jeton. Dacă n-ai folosit spălătoria 10 secunde, ai 5 jetoane (nu 10, buzunarul e plin) și poți face 5 spălări una după alta (o rafală). Apoi trebuie să aștepți câte un jeton pe secundă.

**Cum calculezi jetoanele fără un thread care le adaugă.** Varianta naivă: un thread de fundal care adaugă un jeton în fiecare găleată, în fiecare secundă. Cu un milion de clienți, e risipă. Varianta deșteaptă (**lazy refill**): la fiecare cerere, te uiți cât timp a trecut de la ultima umplere și calculezi câte jetoane s-ar fi adunat:

```
jetoane = min(capacitate, jetoane + timp_trecut × rata)
```

**Codul, explicat.**

```java
public final class RateLimiter {
    private final long capacity;                 // câte jetoane încap (N)
    private final double refillPerNano;          // câte jetoane pe nanosecundă
    private final LongSupplier nanoClock;        // ceasul, injectabil (pentru teste)
    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();

    public boolean tryAcquire(String clientId) {
        return buckets
            .computeIfAbsent(clientId, id -> new Bucket(capacity, nanoClock.getAsLong()))
            .tryConsume();
    }

    private final class Bucket {
        private double tokens;
        private long lastRefill;

        synchronized boolean tryConsume() {
            long now = nanoClock.getAsLong();
            tokens = Math.min(capacity, tokens + (now - lastRefill) * refillPerNano);  // reumplere
            lastRefill = now;
            if (tokens >= 1) { tokens -= 1; return true; }    // ai jeton: treci
            return false;                                      // găleată goală: 429
        }
    }
}
```

- **`computeIfAbsent`:** creează găleata clientului la prima cerere, în siguranță chiar dacă două thread-uri vin simultan pentru același client nou.
- **`synchronized` pe găleată:** cererile aceluiași client se calculează pe rând; clienți diferiți nu se blochează între ei.
- **`System.nanoTime()` și nu `currentTimeMillis()`:** `nanoTime` e un ceas **monoton**, care merge mereu înainte. `currentTimeMillis` e ora de pe perete; dacă sistemul își sincronizează ceasul, poate sări înapoi, iar calculul ar da timp negativ.
- **Ceasul injectat (`LongSupplier`):** în producție îi dai `System::nanoTime`; în teste, un ceas fals pe care îl avansezi manual.

**Testarea.** Cu un ceas fals, testul e instant și **determinist** (dă mereu același rezultat), fără `Thread.sleep`:

1. Limită 5 pe secundă. Faci 5 cereri: toate trec. A 6-a e respinsă.
2. Avansezi ceasul fals cu 200 de milisecunde (o cincime de secundă, deci un jeton). A 7-a cerere trece.

**În producție (partea de senior).**

- **Mai multe instanțe:** găleata în memoria Java vede doar cererile instanței ei. Cu 3 instanțe, clientul ar avea de fapt limita de 3 ori mai mare. Starea trebuie partajată: **Redis**, cu un script Lua care face reumplerea și consumul atomic, sau biblioteca **Bucket4j** cu Redis.
- **Memoria:** un map cu un milion de clienți care au trecut o dată și nu mai revin crește la nesfârșit. Folosești un cache cu expirare: Caffeine cu `expireAfterAccess(10, MINUTES)`.
- **Răspunsul:** HTTP **429 Too Many Requests**, cu header-ul `Retry-After` (câte secunde să aștepte clientul).

**Comparație cu alți algoritmi (dacă ești întrebat).**

- **Fixed window:** numeri cererile pe minutul calendaristic (12:00–12:01). Problemă: 100 de cereri la 12:00:59 și încă 100 la 12:01:00 trec toate, deci 200 într-o secundă.
- **Sliding window:** fereastra alunecă (vezi F6); mai precis, dar ține mai multă stare.
- **Token bucket:** permite rafale scurte controlate (până la capacitate) și o medie stabilă. De aceea e cel mai folosit.

**Cuvinte de reținut.**

- **Token bucket:** găleată cu jetoane reumplute cu ritm constant.
- **Lazy refill:** calculezi reumplerea la cerere, din timpul scurs.
- **Ceas monoton:** nu sare niciodată înapoi (`nanoTime`).
- **Determinist:** testul dă mereu același rezultat.
- **HTTP 429 / `Retry-After`:** prea multe cereri / când să reîncerci.

## C3. Code review live: găsește problemele din metoda de mai jos și spune în ce ordine le rezolvi.

**Ideea în două fraze.** La un code review de plăți cauți întâi ce poate pierde sau dubla bani ori expune date (blockere), apoi ce se strică la erori sau sub încărcare (major), și abia la final stilul. Fiecare comentariu are aceeași formă: unde, ce, un scenariu concret în care se strică, și soluția.

**Pas cu pas.** Codul din simulator, citit cu voce tare, linie cu linie, ca un detectiv:

```java
@Transactional
public Payment pay(Long accountId, double amount, String cardNumber) {
    try {
        log.info("Paying {} with card {}", amount, cardNumber);          // (a)
        Account acc = accountRepository.findById(accountId).get();        // (b)
        PspResponse r = pspClient.charge(cardNumber, amount);             // (c)
        acc.setBalance(acc.getBalance() + amount);                        // (d)
        accountRepository.save(acc);
        Payment p = paymentRepository.save(new Payment(accountId, amount, r.id(), "OK"));
        kafkaTemplate.send("payments", p.getId().toString(), p);          // (e)
        return p;
    } catch (Exception e) {                                                // (f)
        return null;
    }
}
```

**Problemele, explicate pe înțeles, în ordinea gravității.**

1. **Blocker: numărul cardului în log (linia a).** Log-urile sunt citite de mulți oameni, copiate în multe sisteme, păstrate luni de zile. Un număr de card acolo e o încălcare **PCI-DSS** (vezi F4) și un risc real de furt. Se scoate imediat. Mai mult, metoda nu ar trebui să primească deloc numărul cardului, ci un token de la PSP.
2. **Blocker: `double` pentru bani.** Erori de rotunjire (vezi F5). Trebuie `BigDecimal` sau `long` în bani, și moneda.
3. **Blocker: fără idempotență.** Clientul primește timeout și reîncearcă: cardul e încasat de două ori. Trebuie un idempotency key, cu constrângere unică în baza de date (vezi F1).
4. **Blocker: lost update pe sold (linia d).** Codul citește soldul, adună în Java și salvează. Două plăți simultane de 50 pe un sold de 100: ambele citesc 100, ambele scriu 150. Ar fi trebuit 200. Se pierd 50 de lei. Fix: `@Version` pe `Account` (lock optimist), `SELECT ... FOR UPDATE`, sau un `UPDATE` atomic (vezi S1).
5. **Major: apelul la PSP în interiorul tranzacției (linia c).** Două probleme. Prima: tranzacția ține o conexiune la baza de date ocupată cât timp așteaptă PSP-ul (sute de milisecunde); sub încărcare, pool-ul de conexiuni se golește și totul se blochează. A doua, mai gravă: PSP-ul încasează banii, apoi salvarea în baza de date eșuează și tranzacția face rollback. Clientul a plătit, dar noi nu avem nicio urmă. Fix: salvezi plata ca `PENDING` și faci commit, chemi PSP-ul, apoi actualizezi starea într-o tranzacție nouă (vezi F1, F3).
6. **Major: mesajul Kafka trimis înainte de commit (linia e).** `send` pleacă imediat, dar commit-ul se face la ieșirea din metodă. Dacă commit-ul eșuează, alte servicii au primit deja vestea unei plăți care nu există. Fix: **outbox** (salvezi evenimentul în baza de date, în aceeași tranzacție, și îl trimite un proces separat) sau `@TransactionalEventListener(phase = AFTER_COMMIT)`.
7. **Major: `catch (Exception) { return null; }` (linia f).** Orice eroare dispare fără urmă: nu e logată, apelantul primește `null` și nu știe ce s-a întâmplat. Mai rău: pentru că excepția e prinsă, `@Transactional` nu vede nicio eroare și face **commit** pe ce s-a apucat să se scrie. Fix: lași excepțiile să urce la un `@RestControllerAdvice` (vezi J5).
8. **Minor:** `findById().get()` aruncă o excepție fără mesaj clar dacă nu găsește contul (folosește `orElseThrow(() -> new AccountNotFoundException(id))`); statusul `"OK"` e un string „magic” în loc de enum; nu se validează suma (negativă? zero?); nu se verifică dacă utilizatorul are voie pe acest cont (BOLA, vezi S4).

**Cum scrii un comentariu de review (partea de lead).** Formula: **unde, ce, scenariul concret, soluția**, despre cod, nu despre om.

- Rău: „Codul ăsta e greșit, n-ai auzit de concurență?”
- Bine: „Aici soldul e citit, modificat și salvat fără lock. Dacă două plăți de 50 vin simultan pe un sold de 100, ambele citesc 100 și rezultatul e 150 în loc de 200. Propun `@Version` pe `Account` și retry pe `OptimisticLockException`. Pot să-ți arăt un exemplu dacă vrei.”

**Ce ar trebui să prindă automat, nu un om.** Log-urile cu date de card: o regulă de analiză statică sau un filtru de mascare în configurația de logging. Concurența: un test automat cu thread-uri simultane. Ca lead, după review întrebi: „cum facem să nu mai ajungă asta în review?”.

**Cum îl faci la interviu.** Întâi 30 de secunde de orientare („metoda primește o plată, cheamă PSP-ul, actualizează soldul, publică un eveniment”). Apoi problemele în ordinea gravității, fiecare cu eticheta (blocker, major, minor). Dacă rămâi fără timp, spune ce ai mai verifica. Exercițiul mai lung, cu barem, e în `course.md`, secțiunea 10.

**Cuvinte de reținut.**

- **Blocker / major / minor / nit:** pierde bani sau date / greșit la erori sau încărcare / fragil / stil.
- **Outbox:** evenimentul salvat în aceeași tranzacție, trimis ulterior.
- **`@TransactionalEventListener(AFTER_COMMIT)`:** cod care rulează abia după commit.
- **Excepție înghițită:** prinsă și ignorată; eroarea dispare.

## L1. Ce face concret un tech lead? Cum îți împarți timpul?

**Ideea în două fraze.** Un tech lead răspunde de două lucruri: ca echipa să livreze ce trebuie, la timp, și ca sistemul să rămână sănătos pe termen lung. Încă scrie cod, dar cea mai mare parte a valorii lui vine din deciziile, standardele și oamenii pe care îi ajută să crească.

**Pas cu pas.**

**Tech lead vs alte roluri (ca să nu le confunzi).**

| Rol | De ce răspunde | Scrie cod? |
| --- | --- | --- |
| Senior developer | calitatea propriului cod și a feature-urilor lui | da, majoritatea timpului |
| **Tech lead** | deciziile tehnice și livrarea echipei | da, cam jumătate |
| Engineering / people manager | oamenii: angajări, evaluări, salarii, cariere | rar |
| Arhitect | direcția tehnică pe mai multe echipe sau sisteme | puțin |
| Project / delivery manager | termene, buget, comunicarea cu clientul pe partea de proiect | nu |

La Zitec, ca firmă care lucrează pentru clienți, vei lucra cu un delivery sau project manager de partea Zitec și cu PO-ul și arhitectul de partea clientului.

**O săptămână de tech lead, concret.**

1. **Rafinarea cu PO-ul** (Product Owner, cel care decide ce se construiește): pui întrebările tehnice *înainte* ca o cerință să intre în sprint. „Ce se întâmplă dacă plata rămâne în așteptare?” „Avem nevoie de istoric pentru audit?”
2. **Spargerea muncii:** un feature mare devine bucăți mici, fiecare livrabilă și testabilă separat. Identifici **riscurile** (o integrare cu un sistem necunoscut, o performanță incertă) și le ataci **primele**, cu un **spike** (o investigație scurtă, limitată în timp, ca să afli răspunsul).
3. **Deciziile tehnice:** le iei sau le facilitezi (ascultând echipa), și le scrii ca **ADR** (Architecture Decision Record): un document scurt cu contextul, opțiunile, decizia și consecințele. Peste un an, cineva întreabă „de ce am ales Kafka?” și găsește răspunsul.
4. **Code review și standarde:** ce înseamnă „gata” (**Definition of Done**: teste, log-uri, metrici, documentație), cum testăm, ce verificăm la securitate.
5. **Oamenii:** pair programming cu juniorii, discuții unu la unu despre partea tehnică, delegarea task-urilor care îi fac să crească (vezi L8).
6. **Interfața cu restul lumii:** clientul, alte echipe, operațiunile.

**Cât cod scrii.** Cam jumătate din timp (depinde de mărimea echipei). Capcana: tech lead-ul e des întrerupt (ședințe, întrebări, review-uri). Dacă ia task-ul cel mai important din sprint, acela întârzie, iar toată echipa așteaptă după el (devine **gâtul de sticlă**, bottleneck). Așa că ia task-uri care nu blochează pe nimeni: spike-uri, refactorizări, unelte care ajută echipa, prototipuri.

**Cum știi că merge bine (dacă ești întrebat ce măsori).**

- **Metricile DORA** (aici DORA e un set de patru indicatori de livrare, nu legea din F4): cât de des faceți deploy, cât durează de la commit la producție, ce procent din deploy-uri produc incidente, cât durează recuperarea după un incident.
- Numărul de incidente și de bug-uri ajunse în producție.
- Dacă echipa funcționează când lipsești tu.
- Moralul: oamenii pun întrebări, propun idei, nu pleacă.

**Cum o spui la interviu.** Definiția în două lucruri (livrare plus sănătatea sistemului), apoi săptămâna, apoi cât cod și de ce nu pe drumul critic, apoi **un exemplu real** cu un rezultat. Fără exemplu, răspunsul sună teoretic.

**Cuvinte de reținut.**

- **PO (Product Owner):** decide ce se construiește și în ce ordine.
- **Spike:** investigație scurtă, limitată în timp.
- **ADR:** documentul unei decizii de arhitectură.
- **Definition of Done:** ce trebuie să fie adevărat ca un task să fie „gata”.
- **Bottleneck:** punctul în care se blochează tot fluxul.
- **Metricile DORA:** frecvența deploy-urilor, lead time, rata de eșec, timpul de recuperare.

## L2. Ai avut un dezacord tehnic puternic cu un coleg senior sau cu arhitectul clientului. Cum l-ai gestionat?

**Ideea în două fraze.** Intervievatorul nu vrea să afle cine a avut dreptate, ci cum gestionezi un conflict: dacă asculți, dacă muți discuția de pe păreri pe fapte, dacă ajungi la o decizie și dacă o susții chiar și când nu e a ta. Povestea bună are o situație reală, pași concreți și un rezultat.

**Pas cu pas.**

**Formatul STAR (pentru toate întrebările de leadership).**

- **S (Situation), situația:** contextul, pe scurt. Ce proiect, ce era în joc.
- **T (Task), sarcina:** ce trebuia rezolvat, care era rolul tău.
- **A (Action), acțiunea:** ce ai făcut **tu**, concret, pas cu pas. Partea cea mai lungă.
- **R (Result), rezultatul:** cum s-a terminat, ideal cu un număr. Plus ce ai învățat.

**Pașii buni într-un dezacord tehnic (pe care povestea ta trebuie să-i arate).**

1. **Înțelegi întâi.** Întrebi ce îl îngrijorează pe celălalt. Aproape mereu, celălalt optimizează ceva real (simplitate, risc, termen, ce știe echipa). Exemplu: colegul voia REST sincron pentru că echipa nu știa Kafka și debugging-ul asincron e greu. E un argument bun.
2. **Muți discuția de pe păreri pe criterii.** În loc de „Kafka e mai bun”, întrebi: ce se întâmplă când serviciul de plată e căzut 10 minute? Cât costă să-l operăm? Ce știe echipa? Criteriile se pot discuta obiectiv; preferințele, nu.
3. **Scrii opțiunile.** Un ADR scurt cu cele două variante, avantaje, dezavantaje, riscuri. Pe hârtie, discuția devine mai calmă și mai clară.
4. **Testezi, dacă se poate.** Un **spike** de o zi sau două pe partea cea mai riscantă. Un experiment mic rezolvă mai repede decât o dezbatere lungă.
5. **Decideți și implicați pe cine trebuie.** Dacă tot nu cădeți de acord, decide cine are autoritatea (tu ca lead, arhitectul, PO-ul), cu toate argumentele pe masă.
6. **Disagree and commit.** Dacă decizia nu e a ta, o susții complet, fără să sabotezi și fără „v-am zis eu”. Iar dacă e a ta, iei în serios îngrijorarea celuilalt și o rezolvi (în exemplu: tracing distribuit și un ghid de debugging, conduse chiar de colegul care se temea).

**Cazul special: arhitectul clientului.** La o firmă ca Zitec, clientul are ultimul cuvânt asupra sistemului lui. Dacă arhitectul lui insistă pe o soluție pe care o consideri greșită: îți spui argumentele clar, cu riscurile concrete, **în scris** (un email sau un ADR). Dacă rămâne la decizia lui, o implementezi cât mai bine și ai riscul documentat. Nu e treaba ta să câștigi, ci ca clientul să decidă informat.

**Cum alegi povestea.** Una reală, în care:

- celălalt a avut și el argumente bune (nu „era încăpățânat”);
- tu ai ascultat și ai schimbat ceva în urma discuției;
- s-a ajuns la o decizie clară și relația a rămas bună.

Dacă ai o poveste în care **tu** ai cedat și ai avut ce învăța, e chiar mai puternică.

**Greșeli.** Povestea „eu am avut dreptate și ceilalți nu înțelegeau”. Sau un conflict fără rezultat. Sau „nu am avut niciodată dezacorduri” (nimeni nu crede asta despre un senior).

**Cuvinte de reținut.**

- **STAR:** situație, sarcină, acțiune, rezultat.
- **Disagree and commit:** îți spui dezacordul, apoi susții complet decizia luată.
- **Spike:** experiment scurt care înlocuiește dezbaterea.

## L3. Clientul vrea un feature în 2 săptămâni. Echipa estimează 5. Ce faci?

**Ideea în două fraze.** Nu spui nici „da” (și apoi echipa muncește noaptea și livrează prost), nici „nu” sec. Afli de ce contează data, verifici estimarea, și te întorci la client cu opțiuni concrete (ce se poate livra în 2 săptămâni, ce vine după, cu ce riscuri), ca el să decidă informat.

**Pas cu pas.**

**De ce e întrebarea asta atât de importantă la Zitec.** Zitec lucrează pentru clienți. Clientul plătește și are presiuni de business. Lead-ul e omul care stă între echipă și client. Un lead care spune mereu „da” arde echipa și livrează bug-uri; unul care spune mereu „nu” pierde clientul. Se caută cineva care negociază.

**Analogie.** Un client vine la un constructor: „vreau casa gata în 2 luni, nu în 5”. Un constructor bun nu zice „sigur” (și apoi toarnă fundația prost), nici „imposibil”. Întreabă: „de ce 2 luni?”. „Vine copilul.” „Atunci în 2 luni vă dau parterul locuibil: o cameră, baia, bucătăria. Etajul îl terminăm după.”

**Pașii.**

1. **Afli de ce 2 săptămâni.** De multe ori în spate e un eveniment concret: o lansare, un târg, un audit, un contract cu un partener. Asta îți spune ce e **cu adevărat** obligatoriu la acea dată. Poate e nevoie doar de o parte.
2. **Verifici estimarea cu echipa.** Unde e incertitudinea? Ce părți sunt mari doar pentru că nu le cunoaștem (și un spike ar lămuri)? Spargi feature-ul în bucăți cu valoare separată.
3. **Revii cu opțiuni, nu cu un verdict.** De exemplu:
   - **A (scope redus, MVP):** în 2 săptămâni, fluxul principal, o singură monedă, excepțiile procesate manual de operațiuni; restul în următoarele 3 săptămâni.
   - **B (fără o parte):** totul în 3 săptămâni, fără raportul X, care vine ulterior.
   - **C (mai mulți oameni):** doar dacă munca se poate împărți real și oamenii cunosc deja proiectul. Altfel, oamenii noi încetinesc echipa la început (cine îi învață?).

   Fiecare opțiune are riscurile și datoria tehnică scrise explicit.
4. **Ce nu negociezi (în fintech).** Corectitudinea banilor, securitatea și testele pe fluxurile de plată. Poți simplifica interfața, poți amâna automatizări, poți procesa manual excepțiile; nu poți livra o plată fără idempotență.
5. **Decizia e a clientului, informată, și în scris.** O confirmi pe email, împreună cu project managerul Zitec, ca să nu existe neînțelegeri ulterioare despre ce s-a promis.
6. **Progres vizibil des.** Demo-uri scurte, ca să nu existe surprize la final.

**Dacă clientul spune „nu mă interesează, totul în 2 săptămâni”.** Explici calm riscurile concrete („fără testele astea, riscul e dublă încasare la clienții voștri”), implici project managerul sau account managerul Zitec (e o discuție comercială, nu doar tehnică), și documentezi. Nu promiți ceva ce știi că nu se poate.

**Dacă la jumătate îți dai seama că nu termini.** Anunți **imediat**, nu în ultima zi, cu un plan: ce se livrează sigur, ce nu, ce opțiuni sunt. O veste proastă devreme e o problemă; aceeași veste în ultima zi e o criză.

**Cum estimezi ceva nou.** Spike întâi. Estimare în intervale („3–5 zile”), nu un singur număr. Sau estimare în trei puncte: optimist, probabil, pesimist.

**Ce să nu spui.** „Lucrăm și în weekend.” Ca efort excepțional, o dată, poate. Ca plan, e semnul unui lead care nu știe să negocieze.

**Cuvinte de reținut.**

- **Scope:** ce intră în livrare.
- **MVP (Minimum Viable Product):** cea mai mică versiune care aduce valoare reală.
- **Trade-off:** compromisul explicit (ce câștigi, ce pierzi).
- **Datorie tehnică asumată:** scurtătură făcută conștient, scrisă, cu plan de rezolvare.

## L4. Un dezvoltator din echipa ta livrează constant cod cu bug-uri și întârzieri. Cum procedezi?

**Ideea în două fraze.** Întâi afli de ce, într-o discuție privată, pentru că de cele mai multe ori cauza nu e lenea, ci ceva rezolvabil (cerințe neclare, o zonă necunoscută, task-uri prea mari, probleme personale). Apoi faci un plan concret împreună, cu așteptări clare și verificări regulate, și escaladezi doar dacă nu se schimbă nimic.

**Pas cu pas.**

**1. Strângi fapte, nu impresii.** Înainte de discuție, te uiți la ultimele PR-uri și task-uri. „Ultimele trei PR-uri n-au avut teste pe cazurile de eroare și două au produs bug-uri în QA” e un fapt. „Lucrezi prost” e o etichetă, care pune omul în defensivă.

**2. Discuția privată (one-on-one), în care întrebi înainte să spui.** Niciodată în fața echipei. Începi cu întrebări deschise: „Cum îți merge pe proiect? Ce ți se pare cel mai greu acum?”. Cauzele posibile:

- cerințele sunt neclare și ghicește ce trebuie făcut;
- nu cunoaște zona de cod sau tehnologia (Kafka, de exemplu);
- task-urile sunt prea mari și află de probleme prea târziu;
- onboarding-ul a fost slab;
- probleme personale (boală, familie, burnout);
- uneori, chiar lipsa de interes.

**3. Feedback-ul pe fapte.** O metodă simplă, **SBI** (Situation, Behavior, Impact): „În PR-ul de săptămâna trecută (situația), lipseau testele pentru cazul în care PSP-ul nu răspunde (comportamentul), iar bug-ul a ajuns în QA și a întârziat release-ul cu două zile (impactul).” Concret, despre muncă, nu despre persoană.

**4. Planul, împreună.**

- **Ajutor concret:** câteva sesiuni de pair programming pe zona grea; un coleg experimentat ca „buddy”.
- **Task-uri mai mici:** primește feedback mai des și mai devreme.
- **Așteptări clare și măsurabile:** teste pe fiecare caz de eroare, PR-uri sub 400 de linii, anunță dacă un task depășește estimarea cu 50%.
- **Verificări regulate:** o discuție scurtă săptămânală despre progres. Recunoști progresul când apare, ca omul să vadă că efortul contează.

**5. Te uiți și la proces (partea pe care o uită mulți lead-eri).** Dacă bug-urile ajung până în QA, poate și **procesul** e de vină: Definition of Done nu cere teste pe erori, pipeline-ul nu rulează testele de integrare, review-ul e superficial. Asta e responsabilitatea ta, nu a lui.

**6. Escaladarea, dacă nu se schimbă nimic.** După câteva săptămâni fără progres, implici managerul lui (la Zitec, probabil people managerul sau delivery managerul), cu exemplele documentate. Nu e o trădare: e corect față de el (știe unde e) și față de echipă (care duce munca în plus).

**Dacă e o problemă de atitudine, nu de cunoștințe.** Aceeași abordare, dar feedback-ul e despre comportament și impactul lui asupra echipei („când nu răspunzi la review-uri două zile, colegii sunt blocați”), iar escaladarea vine mai repede.

**Feedback negativ unui coleg mai senior decât tine.** Același format SBI, cu și mai multă curiozitate („poate îmi scapă ceva: de ce ai ales asta?”), în privat. Seniorii respectă feedback-ul concret și argumentat.

**Cum o spui la interviu.** Ordinea: fapte, discuție privată cu întrebări, feedback pe fapte, plan comun măsurabil, procesul, escaladarea. Plus **un exemplu real** cu rezultat („după o lună, PR-urile lui aveau teste și n-a mai avut bug-uri în QA”).

**Cuvinte de reținut.**

- **One-on-one:** discuție privată, regulată, între lead și membrul echipei.
- **SBI:** situație, comportament, impact; formula feedback-ului.
- **Pair programming:** doi oameni la același cod, unul scrie, celălalt ghidează.
- **Escaladare:** implicarea nivelului superior, cu dovezi.

## L5. Ești de gardă, iar la 22:00 plățile încep să eșueze în producție. Ce faci, pas cu pas? Și după?

**Ideea în două fraze.** În timpul incidentului, prioritatea e să **oprești impactul** cât mai repede (rollback, comutare pe alt PSP, dezactivarea unei funcții), nu să găsești cauza perfectă, și să comunici devreme și regulat. După incident, faci un postmortem fără vinovați, ca să afli de ce s-a întâmplat și să te asiguri că nu se repetă.

**Pas cu pas.**

**Ce înseamnă „de gardă” (on-call).** Ești persoana care răspunde dacă sistemul are probleme în afara programului. Primești alertele pe telefon (PagerDuty, Opsgenie).

**Analogie.** Pompierii la un incendiu: întâi sting focul și scot oamenii. Abia după, anchetatorii află ce l-a provocat. Nu cauți cauza în timp ce arde clădirea.

**În timpul incidentului.**

1. **Evaluezi impactul (primele minute).** Câte plăți eșuează: toate sau o parte? Doar un PSP? Doar cardurile Visa? De când? Te uiți în dashboard-uri (Grafana) și în log-uri, după correlation ID.
2. **Declari incidentul și împarți rolurile.** Chiar dacă sunteți doi: unul **investighează**, celălalt **comunică**. Cel care repară nu trebuie întrerupt la fiecare 2 minute cu „ce se întâmplă?”. La incidente mari există și un **incident commander**, care coordonează.
3. **Comunici devreme și regulat.** Anunți clientul sau stakeholderii: ce știm, ce nu știm, ce facem, când revenim („următorul update la 22:30”). Tăcerea e mai rea decât o veste proastă.
4. **Oprești impactul.** Prima întrebare: **ce s-a schimbat?** Majoritatea incidentelor vin dintr-o schimbare:
   - un **deploy** de azi: faci **rollback** (revii la versiunea anterioară);
   - o schimbare de configurație: o anulezi;
   - un **certificat expirat** (clasic!): îl înlocuiești;
   - un **PSP căzut**: rutezi pe alt PSP (vezi D2) sau oprești temporar plățile cu cardul cu un **feature flag** (un comutator în configurație) și afișezi un mesaj clar clienților.
5. **Ai grijă de date.** După ce impactul s-a oprit, rămân plăți în stare necunoscută (PENDING). Le rezolvi prin interogarea PSP-ului și reconciliere (vezi F3, D3), ca niciun client să nu rămână cu banii luați și fără comandă.

**După incident (a doua zi): postmortem fără vinovați (blameless).**

**„Fără vinovați”** înseamnă că nu cauți pe cine să pedepsești, ci ce în sistem și în proces a permis greșeala. Dacă oamenii se tem de pedeapsă, ascund greșelile, iar data viitoare afli mai târziu. Întrebarea nu e „cine a făcut deploy-ul?”, ci „de ce testele nu au prins problema și de ce nu am observat-o în 5 minute în loc de 40?”.

Un postmortem bun conține:

- **Cronologia:** la 21:47 deploy, la 22:00 prima alertă, la 22:05 investigație, la 22:20 rollback, la 22:25 plățile funcționează.
- **Impactul:** câte plăți, câți clienți, ce sume, cât timp.
- **Cauza reală (root cause):** folosind de exemplu „5 de ce” (întrebi „de ce?” de mai multe ori până ajungi la cauza de fond: nu „deploy-ul a avut un bug”, ci „nu aveam test pentru cazul X și nici alertă pe rata de eșec”).
- **Ce a mers bine** (de exemplu rollback-ul a durat 2 minute).
- **Acțiuni concrete**, fiecare cu un **responsabil** și un **termen**: un test, o alertă, un pas în checklist-ul de deploy.

**Partea de lead.** Verifici ca acțiunile să fie chiar făcute, nu să rămână într-un document uitat. Și ai grijă de echipa de gardă: rotație corectă, timp liber după o noapte grea, alerte doar pentru lucruri care chiar cer un om (altfel apare **oboseala de alertă**, și oamenii încep să le ignore).

**Cuvinte de reținut.**

- **On-call:** persoana de gardă pentru incidente.
- **Rollback:** revenirea la versiunea anterioară.
- **Feature flag:** comutator care activează sau dezactivează o funcție fără deploy.
- **Incident commander:** coordonatorul incidentului.
- **Postmortem blameless:** analiză după incident, fără căutarea unui vinovat.
- **Root cause / „5 de ce”:** cauza de fond / tehnica de a ajunge la ea.

## L6. Cum echilibrezi datoria tehnică cu presiunea pentru feature-uri noi?

**Ideea în două fraze.** Datoria tehnică e ca un credit: o scurtătură în cod te ajută acum, dar plătești „dobândă” la fiecare schimbare ulterioară, sub formă de lentoare și bug-uri. Ca s-o poți plăti, o faci vizibilă și o explici businessului în termeni de bani, timp și risc, nu de „cod urât”.

**Pas cu pas.**

**Ce e datoria tehnică.** Orice face codul mai greu de schimbat decât ar trebui: lipsa testelor, cod duplicat, o bibliotecă veche, o arhitectură care nu mai se potrivește. Uneori o faci intenționat (ca să prinzi un termen), alteori apare în timp.

**Analogia creditului (folosește-o chiar la interviu).** Iei un credit ca să cumperi ceva acum. E ok, dacă îl plătești. Dacă iei credit peste credit și plătești doar dobânzile, ajungi să nu mai poți cumpăra nimic. Echipa care nu-și plătește datoria tehnică ajunge să petreacă tot timpul reparând bug-uri și ocolind cod fragil, iar feature-urile noi merg tot mai greu.

**De ce businessul nu prioritizează „refactorizarea”.** Pentru că nu înțelege ce câștigă. „Vreau să rescriu modulul de plăți, codul e urât” sună a moft tehnic.

**Cum o faci înțeleasă: traduci în impact.**

- „Modulul de plăți ne-a dat trei incidente luna asta, unul cu clienți încasați de două ori.”
- „Orice schimbare în modulul ăsta durează de două ori mai mult decât în restul aplicației; ultimele trei feature-uri au depășit estimarea cu 60%.”
- „Biblioteca X nu mai primește patch-uri de securitate; la auditul PCI vom avea o neconformitate.”

Acum businessul poate compara: „un sprint de refactorizare” vs „incidente lunare plus feature-uri mai lente”.

**Cum o gestionezi concret.**

1. **Vizibilă:** datoria intră în același backlog ca feature-urile, cu impactul scris și estimată. Nu „o facem pe ascuns”.
2. **Buget constant:** convii cu PO-ul un procent fix din fiecare sprint (de obicei 15–20%) pentru datorie tehnică. Previzibil pentru ambele părți.
3. **Legată de feature-uri:** când un feature atinge o zonă problematică, curățarea zonei intră în estimarea feature-ului („**regula cercetașului**”: lași codul puțin mai curat decât l-ai găsit).
4. **Prioritizată după risc:** în fintech, tot ce poate pierde sau dubla bani, ori expune date, vine primul. Ce e doar incomod poate aștepta.

**Dacă PO-ul refuză constant.** Arăți datele în timp (incidente, viteza echipei), propui o bucată mică cu rezultat măsurabil, iar dacă e un risc real (securitate, conformitate), îl escaladezi documentat. Ce nu faci: să ignori problema până devine criză.

**Refactorizare sau rescriere?** Aproape mereu refactorizare treptată. Rescrierea de la zero pare tentantă, dar durează mereu mai mult decât crezi, iar sistemul vechi conține mii de reguli ascunse pe care le vei redescoperi prin bug-uri. Dacă trebuie înlocuit ceva mare: **strangler fig** (înlocuiești bucată cu bucată, noul sistem „sufocă” treptat vechiul, ca o plantă agățătoare; exact cum ai făcut migrarea monolitului).

**Cuvinte de reținut.**

- **Datorie tehnică:** cost viitor creat de scurtăturile din cod.
- **Backlog:** lista de lucruri de făcut, prioritizată.
- **Regula cercetașului:** lași codul mai curat decât l-ai găsit.
- **Strangler fig:** înlocuirea treptată a unui sistem vechi.

## L7. Preiei un proiect existent al unui client, cu o echipă nouă de 5 oameni. Ce faci în primele 30 de zile?

**Ideea în două fraze.** Primele săptămâni asculți și înveți (sistemul, domeniul, oamenii clientului, ce îi doare), faci echipa operațională repede și livrezi ceva mic până în producție. Eviți schimbările mari până nu înțelegi de ce sistemul e cum e, iar la 30 de zile vii cu un plan scris.

**Pas cu pas.**

**De ce e o întrebare tipică pentru Zitec.** Firmele de nearshoring preiau des proiecte: de la alt furnizor, de la echipa internă a clientului, sau un sistem vechi pe care nu-l mai știe nimeni. Lead-ul nou e omul care face trecerea fără să rupă nimic și câștigă încrederea clientului.

**Analogie.** Un medic nou într-un spital: în prima zi nu schimbă tratamentele pacienților. Citește fișele, vorbește cu asistentele, află istoricul. Apoi propune schimbări.

**Săptămâna 1: asculți.**

- **Întâlniri cu oamenii cheie ai clientului:** PO-ul, arhitectul, cei de la operațiuni și suport. Două întrebări pentru fiecare: „ce înseamnă succes pentru tine în 6 luni?” și „ce te doare cel mai tare acum?”.
- **Citești:** diagrama de arhitectură (dacă există), ultimele postmortem-uri (îți arată unde e fragil sistemul), backlog-ul de bug-uri, documentația.
- **Echipa operațională:** accesuri, mediu local funcțional pentru fiecare, pipeline-ul înțeles.

**Primul deploy mic cât mai repede.** O schimbare minoră (un bug mic, un log mai bun) dusă până în producție în prima sau a doua săptămână. Așa afli cum arată tot drumul (build, teste, deploy, aprobări), unde se blochează, și câștigi încrederea clientului: echipa nouă livrează.

**Săptămânile 2–3: cartografiezi riscurile.**

- **Zone fără teste** sau pe care nu le înțelege nimeni.
- **Bus factor:** câți oameni trebuie să „fie loviți de autobuz” ca să nu mai știe nimeni cum funcționează o parte? Dacă e 1 (doar un om de la client știe cum merge reconcilierea), e un risc mare. Planifici sesiuni de transfer de cunoștințe cu el.
- **Dependențe fragile:** sisteme externe, biblioteci vechi, certificate care expiră.

**Stabilești modul de lucru al echipei.** Code review, Definition of Done, cum comunicăm cu clientul (ce canal, cine răspunde de ce), cine e de gardă. Pentru o echipă nouă de 5 oameni, asta contează enorm: altfel fiecare lucrează în felul lui.

**Documentezi tot ce înveți.** Un ghid de onboarding. Următorul om care vine intră în 2 zile, nu în 2 săptămâni.

**Ce eviți.** Schimbări mari în primele săptămâni (rescrieri, schimbări de arhitectură, de tehnologie). Încă nu știi de ce sistemul e cum e, iar de multe ori există un motiv (o regulă de business, o limitare a unui sistem extern, un incident din trecut). Dacă schimbi fără să știi, repeți greșelile vechi.

**La 30 de zile: propunerea scrisă.** Vii la client cu un document: ce am învățat, riscurile principale, ce propunem pentru următoarele 3 luni (prioritizat) și ce câștiguri rapide am livrat deja. Transformă „echipa nouă” în „partenerul care a înțeles sistemul mai bine decât ne așteptam”.

**Dacă descoperi o problemă gravă de securitate.** Nu aștepți ziua 30. O raportezi imediat clientului, documentat, cu o propunere de rezolvare.

**Client cu o experiență proastă cu furnizorul anterior.** Promisiuni mici și ținute, transparență totală (inclusiv despre probleme), livrări dese și vizibile. Încrederea se construiește din promisiuni respectate, nu din prezentări.

**Cuvinte de reținut.**

- **Onboarding:** integrarea unui om sau a unei echipe într-un proiect.
- **Bus factor:** câți oameni știu cum funcționează ceva critic.
- **Quick wins:** câștiguri mici, rapide, vizibile.
- **Stakeholder:** oricine e afectat de proiect sau are un cuvânt de spus.

## L8. Cum ridici nivelul tehnic al echipei? Cum dezvolți un junior?

**Ideea în două fraze.** Un lead bun nu e cel care rezolvă singur toate problemele grele, ci cel care face echipa capabilă să le rezolve fără el. Deleghezi cu context, înveți prin întrebări în loc să dai soluții, rotești responsabilitățile și creezi un mediu în care e normal să întrebi și să greșești.

**Pas cu pas.**

**Testul simplu.** Pleci două săptămâni în concediu. Echipa funcționează? Dacă da, ai făcut treaba bine. Dacă te sună zilnic, ai devenit gâtul de sticlă.

**Analogie.** Un antrenor nu marchează golurile. Îi pregătește pe jucători să le marcheze ei. Dacă antrenorul intră pe teren de fiecare dată, echipa nu învață nimic.

**Cu un junior, concret.**

1. **Delegare cu context.** Nu doar „implementează endpoint-ul X”, ci și **de ce**: „clienții ne reclamă că nu-și văd plățile în așteptare; asta e pentru ei”. Cu context, juniorul poate lua decizii mici singur.
2. **Task-uri puțin peste nivelul lui.** Nici prea ușoare (nu învață), nici prea grele (se blochează și se demoralizează). Crești dificultatea treptat.
3. **Întrebări, nu soluții, în code review.** În loc de „pune aici un idempotency check”, întrebi: „ce se întâmplă dacă mesajul ăsta vine de două ori?”. Juniorul găsește singur răspunsul și îl ține minte mult mai bine.
4. **Pair programming** pentru lucrurile complet noi: întâi conduci tu, el observă; apoi conduce el, tu ghidezi; apoi lucrează singur.
5. **Spațiu să greșească în siguranță.** Greșeli în medii de test, cu review, nu direct în producție la plăți.

**Pentru toată echipa.**

- **Rotirea responsabilităților:** fiecare face review-uri, fiecare intră de gardă (întâi împreună cu cineva experimentat), fiecare prezintă la un moment dat o temă tehnică echipei. Crește încrederea și reduce **bus factor-ul** (vezi L7).
- **Knowledge sharing:** sesiuni scurte, regulate (de exemplu o oră pe săptămână), în care cineva arată ce a învățat sau cum funcționează o parte a sistemului.
- **Decizii documentate (ADR):** echipa înțelege de ce, nu doar ce.
- **Siguranță psihologică:** oamenii nu se tem să spună „nu știu” sau „am greșit”. Cel mai simplu mod de a o crea: îți recunoști **tu** public greșelile („am estimat prost task-ul ăsta, uite ce am învățat”). Dacă lead-ul o face, devine normal.

**Seniorul care nu vrea să facă mentorat.** Nu toată lumea e făcută pentru asta, și e ok. Găsești forme care i se potrivesc: review-uri detaliate, o prezentare tehnică pe subiectul lui preferat, documentarea unei zone pe care doar el o știe. Și îi explici de ce contează (bus factor-ul, propria lui creștere spre lead).

**Colegul care alege o direcție pe care o consideri greșită, dar e un lucru mic.** Îl lași să încerce, dacă riscul e mic și reversibil. Uneori învață mai mult din greșeala proprie decât din sfatul tău. Iar uneori se dovedește că avea dreptate.

**Cum o spui la interviu.** Testul concediului, apoi juniorul (delegare cu context, întrebări în review, pair programming), apoi echipa (rotație, knowledge sharing, siguranță), plus **un exemplu real**: „un junior pe care l-am preluat, după un an conducea singur integrarea X”.

**Cuvinte de reținut.**

- **Delegare cu context:** dai sarcina împreună cu motivul ei.
- **Siguranță psihologică:** mediul în care e ok să întrebi și să greșești.
- **Knowledge sharing:** transfer regulat de cunoștințe în echipă.
- **Bus factor:** dependența de un singur om.

## Q1. „Aveți întrebări pentru noi?” Alege 3 întrebări și spune-le cu voce tare.

**Ideea în două fraze.** Întrebările de la final sunt tot parte din interviu: arată la ce nivel gândești. Un candidat pentru lead întreabă despre proiect, echipă, decizii și cum arată succesul, nu despre beneficii (acelea sunt pentru discuția cu HR).

**Pas cu pas.**

**De ce contează.** „Nu, nu am întrebări” transmite lipsă de interes. Întrebări despre zile libere și bonusuri la interviul tehnic transmit că te interesează doar pachetul. Întrebări despre provocările tehnice și echipă transmit că deja te gândești cum vei lucra acolo.

**Alege trei, câte una din fiecare categorie.**

1. **Despre proiect și client:**
   - „Ce fel de produs fintech e proiectul și în ce stadiu e: construim de la zero sau preluăm ceva existent?”
   - „Care e cea mai mare provocare tehnică a proiectului acum?”
   - „Cum gestionați cerințele de conformitate, ca PCI-DSS, PSD2 sau DORA? Există o echipă de securitate la client?”
2. **Despre rolul de lead:**
   - „Cum arată echipa: câți oameni, ce niveluri, și cine e de partea clientului?”
   - „Cât de mult decidem noi tehnic și cât vine impus de client?”
3. **Despre succes și următorii pași:**
   - „Cum ar arăta succesul pentru persoana din rolul ăsta după primele șase luni?”
   - „Care sunt următorii pași? Există și o discuție cu clientul?”

**Cel mai valoros truc: întrebarea de continuare.** Ascultă răspunsul și pune o a doua întrebare legată de ce ți s-a spus. Exemplu: ți se spune „preluăm un sistem de la alt furnizor”. Continui: „Ce documentație există și cât de des a avut incidente sistemul?”. Asta arată că asculți și că gândești deja ca un lead.

**Ce să nu întrebi la interviul tehnic.** Salariu, bonusuri, zile de concediu, „cât de des trebuie să vin la birou”. Toate sunt întrebări legitime, dar pentru recrutor sau HR.

**Cum o exersezi.** Spune cele trei întrebări cu voce tare, natural, nu citite. Și pregătește-ți o reacție scurtă la răspunsuri („interesant, am avut o situație asemănătoare când...”), ca să transformi întrebările într-o discuție.

**Cuvinte de reținut.**

- **Întrebare de continuare (follow-up):** o întrebare construită pe răspunsul primit.
- **Stakeholder:** oricine are un cuvânt de spus în proiect.
