# Rundă Zitec: discuție despre retry și reziliență

Dec 14, 2026 · @Tudor

O rundă de discuție, nu de cod: intervievatorul pune o întrebare, tu explici. Codul apare doar unde ajută (o configurație, o semnătură). Răspunsurile nu sunt incluse. Răspunzi la întrebări una câte una, iar evaluarea vine în chat.

**Context:** serviciul de plăți al unui client fintech, Spring Boot 3, 3 instanțe în Kubernetes. Apelează un PSP extern pentru plăți cu cardul și un furnizor de cursuri FX. Publică evenimente în Kafka și le consumă din alte servicii.

**Cum răspunzi:**

- **Structura:** **ce** faci, **de ce**, **ce poate merge prost**, **cum verifici** (metrici, teste).
- **Concret:** numere concrete (timeout-uri, număr de încercări, praguri), nu „depinde”. Dacă depinde, spune de ce anume.
- **Lungime:** 1–2 minute pe întrebare, ca la interviu.

---

## Partea 1: când reîncerci

**R1.** Apelul tău către PSP pentru o plată de 500 lei dă timeout după 5 secunde. Reîncerci? Ce trebuie să fie adevărat ca retry-ul să fie sigur?

**R2.** Împarte răspunsurile PSP-ului în „reîncerc” și „nu reîncerc”: timeout la conectare, timeout la citire, `500`, `502`, `503`, `504`, `429`, `400`, `401`, `402` (card refuzat), `409`, `422`, conexiune resetată. Pentru fiecare: de ce?

**R3.** Care e diferența, pentru siguranța unui retry, între un timeout la **conectare** și un timeout la **citire**?

**R4.** PSP-ul răspunde `429` cu `Retry-After: 10`. Ce faci cu acest header? Ce faci dacă utilizatorul așteaptă răspunsul în aplicație?

## Partea 2: cum reîncerci

**R5.** Explică diferența dintre backoff fix, backoff exponențial și backoff exponențial cu jitter. De ce contează jitter-ul când ai 3 instanțe și mii de clienți?

**R6.** Configurația e: 4 încercări în total, întârziere inițială 200 ms, multiplicator 2, întârziere maximă 2 s, timeout de 3 s pe încercare. Care e timpul maxim până când utilizatorul primește un răspuns? E acceptabil pentru un ecran de plată?

**R7.** Utilizatorul are un buget de latență de 5 secunde pentru tot request-ul. Cum legi timeout-ul pe încercare, numărul de încercări și termenul total, astfel încât să nu depășești bugetul?

**R8.** Fluxul e: aplicația mobilă → API gateway → serviciul de plăți → PSP. Fiecare nivel face câte 3 încercări. Ce se întâmplă când PSP-ul e lent? Cum previi asta?

**R9.** Ce este un *retry budget* și de ce l-ai prefera unui număr fix de încercări per request?

## Partea 3: circuit breaker

**R10.** Explică stările unui circuit breaker (closed, open, half-open) și ce declanșează fiecare tranziție.

**R11.** Ce ar trebui să conteze ca „eșec” pentru circuit breaker-ul de pe PSP și ce nu? Unde intră apelurile lente?

**R12.** În Resilience4j poți pune retry-ul **în jurul** circuit breaker-ului sau circuit breaker-ul **în jurul** retry-ului. Ce se întâmplă în fiecare variantă? Pe care o alegi?

**R13.** Ce alegi între `slidingWindowType` `COUNT_BASED` și `TIME_BASED` pentru un serviciu cu trafic foarte variabil (noaptea 2 plăți pe minut, ziua 200 pe secundă)? Ce rol are `minimumNumberOfCalls`?

**R14.** Circuitul spre PSP e deschis. Ce fallback e acceptabil pentru o plată și ce fallback e periculos? Ce faci dacă ai un al doilea PSP?

**R15.** Circuit breaker-ul e per instanță. Cu 3 instanțe, ce înseamnă asta? E o problemă?

## Partea 4: retry dincolo de HTTP

**R16.** O tranzacție pe baza de date eșuează cu `OptimisticLockException`, deadlock sau eroare de serializare. Reîncerci? Ce anume reîncerci și unde pui logica de retry față de `@Transactional`?

**R17.** Un consumer Kafka nu poate procesa un mesaj pentru că serviciul de antifraudă e indisponibil. Compară retry-ul blocant pe loc, topic-urile de retry cu întârziere și trimiterea în DLT. Ce se întâmplă cu ordinea mesajelor în fiecare caz?

**R18.** Un mesaj nu va putea fi procesat niciodată (*poison message*). Cum îl recunoști și cum eviți să blocheze partiția?

**R19.** Relay-ul de outbox nu poate publica în Kafka timp de 10 minute. Ce se întâmplă cu evenimentele? Ce trebuie să suporte consumatorii când Kafka revine?

## Partea 5: operare

**R20.** Retry-urile pot ascunde o problemă: totul pare în regulă pentru utilizator, dar PSP-ul răspunde la a treia încercare. Ce metrici și ce alerte pui ca să vezi asta?

**R21.** Cum testezi automat că retry-ul și circuit breaker-ul se comportă cum ai configurat, fără teste lente și fără să depinzi de PSP-ul real?

**R22.** Incident: la 14:00 PSP-ul începe să răspundă în 8 secunde. Thread-urile serviciului tău se ocupă, iar în câteva minute nici endpoint-urile care nu au legătură cu PSP-ul (extrasul de cont, soldul) nu mai răspund. Explică ce s-a întâmplat și ce mecanisme ar fi trebuit să te protejeze, în ordinea în care intră în acțiune.

**R23.** Ultima: când **nu** ai pune retry deloc?
