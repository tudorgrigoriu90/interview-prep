## L1. Ce face concret un tech lead? Cum îți împarți timpul?

### Ce se așteaptă de la un senior

O definiție operațională a rolului, din experiență proprie, și conștiința tensiunii dintre codul scris personal și eficiența echipei. Intervievatorul verifică dacă ai făcut deja munca, nu doar dacă știi definiția.

### Fundamente

- **Responsabilități:** direcția tehnică și deciziile de arhitectură (documentate în ADR-uri), calitatea (standarde de review, Definition of Done, testare), livrarea (planificare tehnică, riscuri, dependențe), operarea (incidente, observabilitate), oamenii (mentorat, onboarding, feedback), comunicarea cu product owner-ul, clientul și alte echipe.
- **Codul:** tech lead-ul scrie cod, dar nu pe drumul critic, pentru că e întrerupt des. Preia spike-uri, refactorizări, unelte, părțile cu risc tehnic mare în pereche cu cineva.
- **Distribuție tipică:** aproximativ jumătate cod și review, restul design, oameni și coordonare; variază cu faza proiectului și cu mărimea echipei.
- **Diferențe de rol:** tech lead (tehnic și livrare, la nivel de echipă), engineering manager (oameni și carieră), arhitect (mai multe echipe sau sisteme); într-o firmă de servicii ca Zitec, tech lead-ul e și interlocutorul tehnic al clientului.

### Semnale de senior

- Exemple concrete: o decizie documentată, un standard introdus și efectul lui, un om pe care l-ai crescut.
- Măsori eficiența echipei, nu doar a ta: lead time, frecvența livrărilor, rata de eșec la schimbări, timpul de recuperare (metricile DORA).
- Spui ce ai învățat: ce delegai prea puțin la început.

### Greșeli frecvente

- „Sunt cel mai bun programator și iau deciziile.”
- Tech lead care scrie singur toate părțile critice și devine blocaj.
- Lipsa oricărei referiri la oameni sau la client.

### Resurse

- Video: [Talking with Tech Leads](https://www.youtube.com/watch?v=iLS6NXMXtLI), Patrick Kua, GOTO 2018.
- Video: [Talking With Tech Leads](https://www.youtube.com/watch?v=F81W-JcRgXM), Patrick Kua, GOTO 2020.
- Documentație: [DORA's software delivery performance metrics](https://dora.dev/guides/dora-metrics-four-keys/).

## L2. Ai avut un dezacord tehnic puternic cu un coleg senior sau cu arhitectul clientului. Cum l-ai gestionat?

### Ce se așteaptă de la un senior

O poveste reală, în format STAR, în care ai mutat discuția de la preferințe la criterii, ai folosit date și ai ajuns la o decizie pe care ai susținut-o, chiar dacă nu a fost a ta. Cu un client, intervievatorul verifică în plus tactul: clientul decide, tu informezi și documentezi riscurile.

### Fundamente

- **STAR:** situația și miza, sarcina ta, acțiunile tale (partea cea mai lungă), rezultatul măsurabil și ce ai învățat.
- **Procesul:** înțelegi ce optimizează celălalt; stabiliți criteriile comune (risc, cost, timp, competențele echipei, cerințe de conformitate); scrieți opțiunile într-un ADR; folosiți un spike sau date pentru incertitudini; decizia are un owner clar.
- **Disagree and commit:** după decizie, o susții complet, inclusiv în fața echipei.
- **Cu clientul:** clientul are ultimul cuvânt pe deciziile lui; tu îți documentezi recomandarea și riscurile, ca decizia să fie informată și asumată.

### Semnale de senior

- Recunoști meritele poziției celeilalte și, ideal, un punct în care ai greșit sau ți-ai schimbat opinia.
- Separi dezacordul tehnic de relația personală; relația a ieșit întărită.
- Escaladezi doar cu motiv (risc de securitate, de conformitate sau de pierdere de bani), transparent și cu opțiuni.

### Greșeli frecvente

- Povestea în care tu aveai dreptate și ceilalți au înțeles în final.
- Lipsa unui rezultat concret.
- Escaladarea ca primă reacție.

### Resurse

- Documentație: [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), Michael Nygard.
- Documentație: [Architectural Decision Records](https://adr.github.io/).
- Video: [Talking With Tech Leads](https://www.youtube.com/watch?v=F81W-JcRgXM), Patrick Kua, GOTO 2020.

## L3. Clientul vrea un feature în 2 săptămâni. Echipa estimează 5. Ce faci?

### Ce se așteaptă de la un senior

Negociere pe opțiuni, nu un „da” sau „nu”. Intervievatorul verifică dacă înțelegi nevoia de business din spatele termenului, dacă propui variante concrete cu riscuri scrise și dacă ții ferm limitele care nu se negociază într-un sistem de plăți.

### Fundamente

- **Înțelegi termenul:** de ce 2 săptămâni (lansare, contract, reglementare, demo)? Ce e minimul care atinge scopul?
- **Validezi estimarea:** ce conține, ce ipoteze are, unde e incertitudinea; poate fi redusă cu un spike.
- **Opțiuni:** reducerea scope-ului (MVP cu fluxul principal, cazurile rare manual), livrare etapizată în spatele unui feature flag, mai mulți oameni doar dacă munca se poate împărți (legea lui Brooks), mutarea termenului.
- **Neegociabil:** corectitudinea banilor, securitatea, testele pe fluxurile de plată, conformitatea.
- **Decizia:** clientul alege între opțiuni, cu riscurile scrise; acordul se confirmă în scris.

### Semnale de senior

- Aduci opțiunile, nu doar problema; clientul primește o decizie de luat, nu un refuz.
- Datoria asumată în MVP intră în backlog cu termen, vizibil pentru client.
- Protejezi echipa de ore suplimentare ca soluție implicită.

### Greșeli frecvente

- „Da” fără discuție, urmat de calitate redusă sau termen ratat.
- „Nu se poate” fără alternative.
- Reducerea testării ca primă variantă.

### Resurse

- Documentație: [Is High Quality Software Worth the Cost?](https://martinfowler.com/articles/is-quality-worth-cost.html), Martin Fowler: argumentul economic împotriva sacrificării calității.

## L4. Un dezvoltator din echipa ta livrează constant cod cu bug-uri și întârzieri. Cum procedezi?

### Ce se așteaptă de la un senior

Un proces corect și uman: fapte, conversație privată cu întrebări înaintea concluziilor, cauze multiple (persoană, context, proces), plan comun măsurabil și urmărire. Escaladarea există, dar e ultimul pas.

### Fundamente

- **Fapte:** PR-uri, bug-uri, task-uri, nu impresii.
- **Conversație 1:1:** întrebi întâi: context personal, claritatea cerințelor, cunoașterea domeniului, presiunea, uneltele.
- **Feedback SBI:** situație, comportament, impact; descrii fapte, nu trăsături de caracter.
- **Plan comun:** obiective măsurabile pe câteva săptămâni, sprijin concret (pair programming, review-uri mai dese, task-uri mai mici, documentație de domeniu), verificări săptămânale.
- **Procesul:** dacă bug-urile ajung în producție, testele, review-ul și Definition of Done au și ele o problemă.
- **Escaladare:** documentată, cu managerul, dacă după perioada convenită nu e progres.

### Semnale de senior

- Verifici dacă problema e sistemică: alți colegi au aceleași dificultăți pe aceeași zonă de cod?
- Recunoști public progresul și corectezi în privat.
- Într-o firmă de servicii, protejezi relația cu clientul fără să expui persoana.

### Greșeli frecvente

- Feedback în public sau în review-uri tăioase.
- Preluarea task-urilor lui fără discuție.
- Escaladare directă, fără conversație.

### Resurse

- Documentație: [Use Situation-Behavior-Impact (SBI) To Understand Intent](https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/), Center for Creative Leadership.

## L5. Ești de gardă, iar la 22:00 plățile încep să eșueze în producție. Ce faci, pas cu pas? Și după?

### Ce se așteaptă de la un senior

Calm și ordine: impactul se oprește întâi, cauza se analizează după. Roluri clare, comunicare regulată, mitigare reversibilă, recuperarea plăților afectate și un postmortem fără vinovați, cu acțiuni urmărite.

### Fundamente

- **Triaj:** impact (ce procent, ce tipuri de plăți, ce clienți), de când, ce s-a schimbat (deploy, configurație, PSP, certificat, infrastructură).
- **Declarare:** incident declarat, roluri: incident commander (coordonează), investigație, comunicare; un canal dedicat; update-uri la interval fix.
- **Mitigare:** rollback, failover pe alt PSP (doar unde e sigur), feature flag, scalare, limitarea traficului. Se alege cea mai rapidă acțiune reversibilă.
- **Recuperare:** plățile rămase PENDING sau eșuate se identifică și se rezolvă (interogare la PSP, reconciliere, comunicare cu clienții finali).
- **Postmortem:** cronologie, impact, cauze (de obicei mai multe), ce a mers bine, acțiuni cu owner și termen; fără vinovați, pentru că oamenii trebuie să vorbească deschis.

### Semnale de senior

- Nu depanezi pe ascuns ore întregi: declari devreme și ceri ajutor; costul unei alarme false e mic.
- Comunicarea cu clientul e în termenii lui: impact, ce faceți, când revine update-ul.
- Acțiunile din postmortem includ detecția: de ce n-a alertat sistemul mai devreme?

### Greșeli frecvente

- Căutarea cauzei înainte de oprirea impactului.
- Fix direct în producție, netestat.
- Postmortem cu vinovați sau fără acțiuni urmărite.

### Resurse

- Video: [Postmortem Culture at Google](https://www.youtube.com/watch?v=y-wrnN-gtkQ), Vasileios Souleles.
- Documentație: [Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/), Google SRE Book.
- Documentație: [Managing Incidents](https://sre.google/sre-book/managing-incidents/), Google SRE Book.

## L6. Cum echilibrezi datoria tehnică cu presiunea pentru feature-uri noi?

### Ce se așteaptă de la un senior

O abordare sistematică, exprimată în termeni de business: datoria e vizibilă, prioritizată după impact și plătită continuu, nu în „sprinturi de curățenie” care nu vin niciodată.

### Fundamente

- **Vizibilitate:** datoria e în backlog, cu impactul descris (incidente, timp de livrare, risc de securitate, cost de onboarding).
- **Prioritizare:** după cost de întârziere și risc; datoria din zonele modificate des contează mai mult decât cea din cod stabil.
- **Buget constant:** un procent din capacitate (frecvent 15–20%) la fiecare sprint, convenit cu product owner-ul.
- **Regula cercetașului:** îmbunătățiri mici în codul atins de feature-uri.
- **Schimbări mari:** strangler fig, în pași mici, fiecare cu valoare livrată.

### Semnale de senior

- Argumentezi cu date: timpul de livrare pe zone, incidentele cauzate de o componentă, metricile DORA.
- Distingi datoria asumată conștient (cu plan de rambursare) de cea accidentală.
- În fintech, datoria de securitate și de conformitate nu intră în negociere: are prioritate.

### Greșeli frecvente

- „Facem refactorizare când avem timp.”
- Rescrieri mari, fără livrare intermediară.
- Datorie argumentată estetic, nu prin impact.

### Resurse

- Documentație: [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html), Martin Fowler.
- Documentație: [Is High Quality Software Worth the Cost?](https://martinfowler.com/articles/is-quality-worth-cost.html), Martin Fowler.
- Documentație: [DORA's software delivery performance metrics](https://dora.dev/guides/dora-metrics-four-keys/).

## L7. Preiei un proiect existent al unui client, cu o echipă nouă de 5 oameni. Ce faci în primele 30 de zile?

### Ce se așteaptă de la un senior

Un plan care începe cu ascultarea și înțelegerea, câștigă încredere prin livrări mici și se încheie cu o propunere argumentată. Intervievatorul penalizează schimbările mari făcute înainte de a înțelege de ce sistemul e cum e.

### Fundamente

- **Primele zile:** discuții cu clientul și stakeholderii (ce înseamnă succes, ce doare, ce s-a promis), cu echipa (individual), accesuri și mediu local funcțional.
- **Săptămânile 1–2:** arhitectura, fluxurile critice de bani, istoricul incidentelor și postmortem-urile, pipeline-ul, monitorizarea; un prim deploy mic în producție, ca să validezi întreg lanțul.
- **Săptămânile 2–3:** riscuri: zone fără teste, dependență de o singură persoană (bus factor), dependențe vechi, lipsuri de securitate; reguli de lucru convenite cu echipa; onboarding documentat.
- **Ziua 30:** o propunere scrisă către client: riscuri, priorități, plan pe 3 luni, plus câteva îmbunătățiri rapide deja livrate.

### Semnale de senior

- Notezi deciziile existente și motivele lor înainte să le schimbi (ADR-uri retroactive pentru cele importante).
- Construiești echipa: roluri, ritualuri, cine e punctul de contact pentru fiecare zonă.
- Gestionezi așteptările clientului de la început: ritmul raportării, cum se iau deciziile.

### Greșeli frecvente

- Rescrierea sau schimbarea tehnologiei în prima lună.
- Concentrarea exclusiv pe cod, fără client și echipă.
- Lipsa unui rezultat concret la 30 de zile.

### Resurse

- Documentație: [Architectural Decision Records](https://adr.github.io/).
- Documentație: [Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/), Google SRE Book: istoricul incidentelor ca sursă de înțelegere.

## L8. Cum ridici nivelul tehnic al echipei? Cum dezvolți un junior?

### Ce se așteaptă de la un senior

Mecanisme concrete și repetabile, nu bunăvoință. Intervievatorul verifică dacă știi să delegi treptat, să dai feedback util și să construiești o echipă care funcționează fără tine.

### Fundamente

- **La nivel de echipă:** code review ca instrument de învățare (comentarii explicate, nu doar corecturi), pair și mob programming pe zone grele, standarde scrise, ADR-uri, prezentări interne scurte, postmortem-uri ca material de învățare.
- **Delegare treptată:** eu fac și tu observi; facem împreună; tu faci și eu revizuiesc; tu faci și mă informezi; tu deții zona și îi înveți pe alții.
- **Junior:** sarcini ușor peste nivelul actual, cu context; obiective de dezvoltare convenite; 1:1 regulat; feedback frecvent și specific; ownership pe o zonă mică.
- **Măsurare:** autonomie (câte întrebări de blocaj), calitatea PR-urilor, zone pe care le deține.

### Semnale de senior

- Testul real: echipa livrează bine cât timp ești în concediu două săptămâni.
- Diferențiezi oamenii: un senior primește autonomie și probleme deschise, un junior structură și feedback frecvent.
- Exemple cu rezultat: un junior care a devenit owner al unei componente.

### Greșeli frecvente

- „Le dau cursuri.”
- Preluarea task-urilor grele pentru că „merge mai repede”.
- Mentorat fără obiective și fără urmărire.

### Resurse

- Video: [Level Up: Choosing The Technical Leadership Path](https://www.youtube.com/watch?v=h4o0qcq1Kys), Patrick Kua, GOTO 2025.
- Documentație: [How to do a code review](https://google.github.io/eng-practices/review/reviewer/), Google Engineering Practices.

## Q1. „Aveți întrebări pentru noi?” Alege 3 întrebări și spune-le cu voce tare.

### Ce se așteaptă de la un senior

Întrebări care arată că evaluezi și tu potrivirea, la nivelul unui lead: despre proiect, despre autonomia rolului și despre cum se măsoară succesul. Întrebarea de continuare, construită pe răspunsul primit, contează cel mai mult.

### Fundamente

- **Proiect și client:** stadiul (proiect nou, preluare, scalare), principala provocare tehnică, constrângerile de conformitate (PCI-DSS, PSD2, DORA), stack-ul.
- **Rolul:** mărimea și componența echipei, cine ia deciziile tehnice (echipa, arhitectul clientului), cât de direct e contactul cu clientul.
- **Succes:** cum arată primele 6 luni reușite, cum se măsoară, ce s-a întâmplat cu persoana anterioară din rol (dacă e cazul).
- **Pașii următori:** cum continuă procesul și dacă există o discuție cu clientul.

### Semnale de senior

- Asculți răspunsul și pui o întrebare de continuare specifică; arată gândire, nu o listă memorată.
- Întrebi despre riscuri: „Ce vă îngrijorează cel mai mult la acest proiect?”
- Legi întrebările de ce ai aflat deja în interviu.

### Greșeli frecvente

- „Nu am întrebări.”
- Doar întrebări despre beneficii și program.
- Întrebări la care răspunsul e pe site-ul public.
