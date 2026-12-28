/* Musikk 6, kapittel 3: kroppsrytme, improvisasjon, låtskriving og prosess. Rammen står øverst i musikk-6.js */
BOKER["musikk-6"].mer = [...(BOKER["musikk-6"].mer || []), () => { const { S, R, C, P, TX, HA, strek, fig, seri, tavle, O, sang, tommelinjer, tommeruter, pil } = BOKER["musikk-6"].v;
const kr = (m, o = {}) => F.kroppsrytme(m, { puls: 2, navn: true, ...o });
// Et lite prikkete rutenett der to mønstre møtes: tre mot to
const motes = (a, b, n, alt) => fig(24 + n * 34 + 96, 116, [[a, "klapp", "#1c62b8", 20], [b, "tramp", "#c8372d", 66]].map(([k, t, f, y]) => TX(84, y + 20, t, { s: 16, a: "end" }) + seri(n, i => R(96 + i * 34, y, 30, 30, i % k ? "#eef0f4" : f, 5, 1.2, "#8b91a0"))).join("") + seri(n, i => TX(111 + i * 34, 14, i + 1, { s: 14, v: 600 })), alt, 560);
const brev = (t, navn) => ({ regel: t, navn });
return [
/* ================= 3 ================= */
{ navn: "Blankt ark", laer: ["sette sammen rytmer med kroppen", "improvisere med noen få toner", "skrive vers og refreng som passer sammen", "gi råd som hjelper, og føre logg over arbeidet"],
  inn: [
    `Høstferien er over. Regnet står inn fra havet, og musikkrommet lukter våte jakker.

– Vi trenger ikke vente på spor 4, sier Teo. – Vi har ti minutter på konserten. Låta varer i to. Vi må lage noe selv også.

De henter et sporark til. Eskil har kopiert opp en bunke av de tomme. Seksten ruter, fire takter, ingenting i. Det er ganske mye skumlere enn et ark som er fullt.

Dette kapitlet handler om hvordan du får noe til å stå der.`,
    { f: tommeruter(["hihat", "skarptromme", "basstromme"]), t: "Alt som har blitt en låt, har begynt omtrent slik." }
  ],
  del: [
  { navn: "Kroppen som trommesett", ferd: ["mu6-kroppsrytme"], km: "KM13722", antall: [1, 2, 2, 1, 1], inn: [
    `Strømmen går midt i øvingen. Ingen forsterkere, ingen tangenter. Idris begynner å slå på lårene.

Du har alltid med deg et helt trommesett. **Tramp** er dypt og kan være basstromma. **Klapp** og **knips** er lyse og kan være skarptromme og hi-hat. **Slag på lårene** og på **brystet** ligger imellom. Et klapp med flate hender blir skarpt. Klapper du med hule hender, blir lyden dypere og rundere.`,
    { rad: ["tramp", "laar", "bryst", "klapp"].map((k, i) => ({ f: F.kropp(k, { navn: true, hvem: i + 1 }) })), t: "Fra dypt til lyst: tramp, lår, bryst og klapp." },
    `### Bygg nedenfra

Begynn med pulsen i føttene. La den gå av seg selv, som når du går en tur. Legg så hendene på. Et mønster som gjentas, heter **ostinat**. To enkle ostinater oppå hverandre låter ofte bedre enn ett vanskelig.`,
    { f: kr("t . k . t . k . | t l k l t l k l"), stor: true, t: "Øverst: tramp på 1 og 3, klapp på 2 og 4. Nederst: det samme, med slag på lårene imellom. Der har du rockegrooven fra kapittel 2, uten trommer." },
    { gjor: "1. Stå i ring. Alle tramper pulsen: 1, 2, 3, 4.\n2. En halv ring klapper på 2 og 4. Den andre halvdelen fyller på med lår mellom slagene.\n3. En dirigent peker på én gruppe om gangen, som så tier i fire takter og kommer inn igjen.\n4. Faller du ut? Let opp pulsen i føttene, og kom inn på 1.", navn: "Ring av rytme" },
    `### Synkoper

Flytt ett klapp fra slaget til rett *etter* slaget, og hele mønsteret våkner. Det er en synkope. Den virker bare hvis føttene fortsetter jevnt. Uten puls finnes det ingen overraskelse.`,
    { f: kr("t . k . t k . k | t . k k . k t ."), stor: true, t: "To mønstre med synkoper. Der det er en strek, er det stille." },
    `### Tre mot to

Klapp på hvert andre slag mens du tramper på hvert tredje. De to mønstrene møtes bare hver sjette gang. Slike lag av rytmer heter **polyrytmer**, og du finner mye av det i musikk fra Vest-Afrika og Cuba.`,
    { f: motes(2, 3, 12, "Tolv ruter: klapp i rute 1, 3, 5, 7, 9 og 11, tramp i rute 1, 4, 7 og 10"), t: "Klapp og tramp treffer samtidig i rute 1 og rute 7. Si «*takk* for i *dag*» mens du prøver: Stavelsene faller i rute 1, 3, 4 og 5, og så begynner du på nytt i rute 7." },
    { eks: "Ett mønster varer i 3 slag og et annet i 4 slag. De begynner likt. Når begynner de likt igjen?", los: ["Mønsteret på 3 begynner etter 3, 6, 9, 12 slag.", "Mønsteret på 4 begynner etter 4, 8, 12 slag.", "12 er det første tallet som er med i begge rekkene. De møtes etter 12 slag."] },
    `### Kroppsrytmer i verden

- **Palmas** er klappingen i flamenco fra Sør-Spania. Klapperne spiller mellom hverandres slag og bruker både harde og hule hender.
- **Hambone** er en afroamerikansk kunst med slag på lår og bryst. Mange steder i sørstatene fikk ikke folk som var slaver, lov til å ha trommer. Rytmene levde videre i kroppen.
- **Saman** kommer fra Aceh i Indonesia. En lang rekke sitter på knærne, skulder ved skulder, og klapper, slår og bøyer seg som én kropp, fortere og fortere.`,
    ...sang("pulsrap", { deler: [[1, 4], [5, 12]], t: "Bare rytmen er skrevet, for her snakker du i takt. Hver note er en stavelse.", gjor: "1. Tramp pulsen med foten hele veien. Den skal være så jevn at du kan glemme den.\n2. Klapp to ganger i pausen etter hvert «Dunk, dunk!».\n3. I verset er det tre stavelser på hvert slag: én lang og to korte. Bare det siste slaget i hver linje har én. Si det sakte først.\n4. La halve gruppa lage komp med tramp, lår og klapp mens den andre halvdelen rapper." }),
    `### Teori B

Strømmen kommer tilbake. Idris setter seg bak trommene for å prøve teori B: V og H er venstre og høyre hånd.

Han klarer det ikke. Høyre hånd er på hi-haten. Venstre er på skarptromma. Og merkene på spor 4 kommer sammen med basstromma.

– Den spiller jeg jo med foten, sier han. – Hendene mine er opptatt! Og hvorfor skulle en hånd ha en pil som går i ring?

B blir strøket. Det er bare to teorier igjen.`,
    { f: tavle("AB"), t: "Tavla onsdag 14. oktober." }
  ], oppg: [
    O(1, "Ordne kroppslydene fra dyp til lys: klapp, tramp, slag på lårene, knips.", "", "tramp, slag på lårene, klapp, knips. Klapp og knips kan bytte plass, det kommer an på hvordan du gjør det."),
    O(2, "Lag en kroppsrytme på én takt. Bruk tramp på 1 og 3 og klapp på 2 og 4. Fyll på med slag på lårene der du vil.", F.trommer({ klapp: "........", tammidt: "........", basstromme: "........" }, { puls: 2, og: true, navn: { klapp: "klapp", tammidt: "lår", basstromme: "tramp" } }), "Tramp i rute 1 og 5, klapp i rute 3 og 7. Resten er fritt.", { bred: true }),
    O(3, "Hvilken av rytmene har en synkope, a) eller b)? Forklar hvordan du ser det: a) klapp på 1, 2, 3 og 4 b) klapp på 1, midt mellom 2 og 3, og på 4", "", "b). Klappet mellom 2 og 3 kommer der du ikke venter det."),
    O(4, "Ett mønster varer i 4 slag og et annet i 6 slag. Etter hvor mange slag begynner de samtidig igjen? Lag og framfør de to mønstrene med en annen.", "", "Etter 12 slag."),
    O(5, "Lag et stykke for kropp på åtte takter til en gruppe på seks. Det skal ha et ostinat, en synkope, en pause der alle tier, og en slutt alle kjenner igjen. Skriv planen takt for takt.", "", "Svarene varierer. Sjekk at alle fire kravene er med, og at gruppa vet hvem som viser slutten.", { linjer: 5, bred: true })
  ] },
  { navn: "Improvisasjon", ferd: ["mu6-improvisasjon"], km: "KM13722", antall: [2, 1, 2, 2, 1], inn: [
    `Milan vil ikke stå på scenen. Det har han sagt fra første dag. Men han har kommet for tidlig, det er ingen andre på rommet, og klokkespillet står der.

Han slår en tone. Så en til. Så den første en gang til, litt seinere enn ventet.

– Hva var det? spør Hedda fra døra.

– Ingenting, sier Milan.

– Det var ikke ingenting. Det var et *spørsmål*.

### Å finne på mens du spiller

Å **improvisere** er å lage musikk i det samme øyeblikket som du spiller den. Det betyr ikke at alt er tilfeldig. Du velger ut fra det du hører, det du har øvd på, og det du har lyst til å si. Slik er det når du snakker også. Du planlegger ikke hvert ord, men du kan språket.

Alle kan improvisere, også med to toner. Færre toner gjør det ofte lettere, for da må du bruke rytme, styrke og pauser.`,
    { f: F.klaver({ fra: "A3", til: "A4", navn: true, merk: ["A3", "C4", "D4", "E4", "G4", "A4"] }), t: "A-mollpentaton. Alle disse tonene passer over verset i «Fire på gulvet»." },
    `### Gjør mye ut av lite

En god solo er sjelden full av ideer. Den har én liten idé, et **motiv**, og gjør noe med den. Her er fire måter:

- **Gjenta** motivet. Da kjenner vi det igjen.
- **Flytt** det opp eller ned.
- **Snu** det baklengs.
- **Endre rytmen**, men behold tonene.`,
    { rad: [{ f: F.noter("A4:.5 C5:.5 D5 A4:2", { takt: "4/4", b: 260, maks: 300 }), t: "**Motivet**" }, { f: F.noter("C5:.5 D5:.5 E5 C5:2", { takt: "4/4", b: 260, maks: 300 }), t: "**Flyttet** opp" }] },
    { rad: [{ f: F.noter("A4 D5 C5:.5 A4:1.5", { takt: "4/4", b: 260, maks: 300 }), t: "**Snudd** (med ny rytme)" }, { f: F.noter("A4:1.5 C5:.5 D5:.5 A4:1.5", { takt: "4/4", b: 260, maks: 300 }), t: "**Ny rytme**, samme toner" }] },
    `### Spørsmål og svar

En frase som slutter på en annen tone enn grunntonen, henger i lufta. Den spør. Slutter neste frase på grunntonen, har du fått et svar. Prøv: To takter spørsmål som slutter på E. To takter svar som slutter på A.

### Pausen er også musikk

Snakker du uten å puste, slutter folk å høre etter. Slik er det med soloer også. Spill to takter, og ti i to. Da får den som lytter, tid til å tenke, og du får tid til å finne på noe.

### Toner som passer til akkorden

Med pentaton skala skurrer det nesten aldri. Vil du ha ekstra ro, lander du på en tone som er med i akkorden. Over F er A og C gode å lande på. Over G er D og G. Treffer du en tone som skurrer, er den nesten alltid ett trinn unna en som passer. Gli dit, og alle tror at det var meningen.`,
    { eks: "Bygg en solo på fire takter over Am, F, C og G. Bruk bare ett motiv.", f: F.noter("A4:.5 C5:.5 D5 r:2 | A4:.5 C5:.5 D5 C5:2 | C5:.5 D5:.5 E5 r:2 | D5:.5 C5:.5 A4 G4:2", { takt: "4/4", b: 620, maks: 640, navn: true, akk: ["Am", "", "", "", "F", "", "", "", "C", "", "", "", "G"] }), los: ["**Takt 1:** Motivet er A–C–D, kort, kort, lang. Så to slag pause. Det er et spørsmål.", "**Takt 2:** Motivet gjentas. Denne gangen lander det på C, for C er med i akkorden F.", "**Takt 3:** Motivet flyttes opp: C–D–E. E er med i akkorden C. Pause igjen.", "**Takt 4:** Motivet baklengs: D–C–A. Det lander på G, som er grunntonen i akkorden G.", "Tell hvor mange ideer du trengte. Det var én."] },
    { feil: "Jeg spilte feil, så soloen ble ødelagt.", rett: "Spill den «gale» tonen en gang til med vilje, og gå til nabotonen. To ganger er en idé." },
    { gjor: "1. Tre personer spiller verset i «Fire på gulvet» i ring: Am, F, C, G. Rolig tempo.\n2. Runde 1: Alle som vil, spiller bare tonen A, men med hver sin rytme.\n3. Runde 2: A og C.\n4. Runde 3: alle fem tonene. Spill i to takter, ti i to.\n5. Snakk om det etterpå: Hvilken runde var morsomst å høre på? Det er ikke alltid den siste.", navn: "Tre runder" },
    ...sang("mandagsblues", { deler: [[1, 4], [5, 8], [9, 12]], t: "I takt 3–4, 7–8 og 11–12 er sangen stille. Der er det plass til et svar.", gjor: "1. Syng verset. Hver linje varer i to takter, og så er det to takter fritt.\n2. Et instrument svarer i det tomme rommet med tonene C, Ess, F, G og B. Det er c-mollpentaton.\n3. La svaret bruke rytmen fra det siste sangeren sang.\n4. Skriv et eget vers: samme linje to ganger, og så en ny linje som rimer." }),
    { visste: "Improvisasjon finnes i mange slags musikk: i jazz, i indisk raga, i arabisk taqsim og i en god del kirkeorgelmusikk. Både Bach og Mozart var berømte for å finne på musikk der og da. Hardingfelespillere endrer gjerne en slått litt hver gang." }
  ], oppg: [
    O(1, "Hva kan du gjøre med et motiv? Skriv tre måter.", "", "Gjenta det, flytte det, snu det, endre rytmen (tre av disse).", { linjer: 2 }),
    O(2, "Snu motivet baklengs. Skriv tonene: a) A – C – D – E b) G – G – E – A", "", "a) E – D – C – A b) A – E – G – G"),
    O(3, "Hvor er det mest ro? Velg én tone av A, C, D, E og G som passer til hver akkord: a) Am b) F c) C d) G", "", "a) A, C eller E b) A eller C c) C, E eller G d) D eller G"),
    O(4, "Fortsett soloen. Takt 1–2 er spørsmålet. Skriv et svar i takt 3–4 med toner fra a-mollpentaton. Det skal slutte på A og bruke noe fra spørsmålet.", F.noter("A4:.5 C5:.5 D5 C5 r | A4:.5 C5:.5 D5 E5:2", { takt: "4/4", b: 420, maks: 460 }) + tommelinjer(1, 2, { b: 420, maks: 460 }), "Ett eksempel: E – D – C – pause, og så D – C – G – A. Det viktigste er at siste tone er A, og at rytmen eller tonene minner om spørsmålet.", { bred: true }),
    O(5, "Lag en solo på 30 sekunder med bare to toner. Beskriv hvordan du varierte den, så en annen kan spille omtrent det samme.", "", "Svarene varierer. Beskrivelsen bør si hvilke toner, hva som skjedde med rytmen, styrken og pausene, og hvordan soloen sluttet.", { linjer: 4 })
  ] },
  { navn: "Å skrive en låt", ferd: ["mu6-laatskriving"], km: "KM13722 KM13728", antall: [1, 1, 2, 2, 1], inn: [
    `Hedda har ei notatbok der hun skriver ned ting folk sier. På bussen. I garderoben. Bak på et melkeglass. *«Jeg er ikke sen, jeg er bare fra en annen tid.»* Det sa moren hennes i går.

– Der har du et refreng, sier Alma.

### Delene i en låt

De fleste poplåter er bygget av noen få deler.

- **Verset** forteller. Melodien er den samme hver gang, men teksten er ny.
- **Refrenget** er det låta handler om. Både tekst og melodi kommer igjen.
- **Broen** er annerledes enn alt det andre. Den kommer ofte før siste refreng.
- **Hooken** er den lille biten som setter seg fast. Den kan være en linje, et riff eller et rop.`,
    { f: F.formkart(["intro", "vers", "refreng", "vers", "refreng", "bro", "refreng"], { takter: [4, 8, 8, 8, 8, 8, 8] }), stor: true, t: "En vanlig form. Med fire slag i takten blir dette 52 takter." },
    `### Vis det, ikke forklar det

«Jeg er trist» er sant, men lytteren ser ingenting. Et lite bilde kan si mer:

> Jeg dekker på til fire.
> Vi er bare tre.

Ingen har nevnt ordet trist. Likevel skjønner du det, og du lurer på hvem som er borte.`,
    { tab: [["Forklarer", "Viser"], ["Jeg var nervøs.", "Jeg leste den samme meldingen elleve ganger."], ["Vi var gode venner.", "Du kjente igjen banket mitt på døra."], ["Det var sent.", "Bare automaten på stasjonen var våken."]], t: "Venstre side sier det. Høyre side lar deg se det." },
    `### Tell stavelsene

Skal vers 1 og vers 2 passe til den samme melodien, må linjene ha omtrent like mange stavelser. Klapp dem: *Jeg-fant-en-nøk-kel-i-en-sko* er åtte. Like viktig er det at de tunge stavelsene treffer de tunge slagene. Vi sier **NØK**-kel, ikke nøk-**KEL**.

### Rim

Skriv en bokstav for hvert rim. **AABB** betyr at linje 1 og 2 rimer, og så linje 3 og 4. **ABAB** betyr at annenhver linje rimer. Rim gjør tekster lettere å huske, men et rim som ikke betyr noe, er verre enn ingen rim.`,
    { rad: [{ f: `<div class="b-dikt"><p>Regnet slår på taket mitt <b>(A)</b><br>som om det vil inn litt. <b>(A)</b><br>Jeg åpner på gløtt <b>(B)</b><br>og ermet blir bløtt. <b>(B)</b></p></div>`, t: "AABB" }, { f: `<div class="b-dikt"><p>Regnet slår på taket mitt, <b>(A)</b><br>gata er en elv. <b>(B)</b><br>Jeg åpner vinduet bare litt <b>(A)</b><br>og svarer den selv. <b>(B)</b></p></div>`, t: "ABAB" }] },
    `### Melodien

En melodi kan komme av seg selv når du sier teksten høyt mange ganger. Hør hvor stemmen går opp. Eller begynn med et motiv og bruk **sekvens**: Spill det samme mønsteret ett trinn høyere. La gjerne refrenget ligge litt høyere enn verset, så det løfter seg.`,
    { f: F.noter("E4 G4 A4 G4 | F4 A4 B4 A4 | G4 B4 C5 B4 | A4:2 r:2", { takt: "4/4", b: 560, maks: 600, navn: true }), t: "Et motiv og to sekvenser. Mønsteret er likt, men begynner ett trinn høyere hver gang." },
    { eks: "Lag et refreng på fire linjer om noe helt vanlig.", los: ["Velg en hook. Hedda tar setningen fra moren sin: «Jeg er ikke sen».", "Skriv den to ganger, og finn ut hva som skal komme imellom: «Jeg er ikke sen, / jeg tok bare en tur med vinden. / Jeg er ikke sen, / klokka har feil i tiden.»", "Klapp stavelsene: 5, 9, 5, 7. Linje 2 er lang. Hun kutter: «jeg tok bare en liten tur».", "Så rimer det ikke lenger: vinden og tiden var nesten-rim. Hun bytter siste linje: «det er klokka som er sur».", "Ferdig, for nå: «Jeg er ikke sen, / jeg tok bare en liten tur. / Jeg er ikke sen, / det er klokka som er sur.» Rimet er ABAB, og A-linjene er like."] },
    { eks: "Lag melodi til de to første linjene: «Jeg er ikke sen, jeg tok bare en liten tur.»", los: ["Si linjene høyt, og finn de tunge stavelsene: **JEG** er **IK**-ke **SEN**, jeg tok **BA**-re en **LI**-ten **TUR**.", "Sett dem på slag 1 og 3. «Jeg» kommer på 1 og «ik» på 3. «Sen» kommer på 1 i neste takt. De to små ordene «jeg tok» får plass på slag 4, rett før «ba».", "Velg akkorder, én i hver takt: Am, F, C, G.", "Velg en akkordtone til hver tunge stavelse. Hedda tar C og A over Am, C over F, G og E over C, og G over G.", "Syng de lette stavelsene på den samme tonen, eller på en tone ved siden av. Ferdig er det først når det er lett å huske uten ark."], f: F.noter("C5 C5 A4 A4 | C5:3 A4:.5 A4:.5 | G4 G4:.5 G4:.5 E4 E4 | G4:3 r", { takt: "4/4", b: 620, maks: 640, akk: ["Am", "", "", "", "F", "", "", "C", "", "", "", "", "G"], tekst: "Jeg er ik-ke sen, jeg tok ba-re en li-ten tur." }) },
    { gjor: "1. Skriv i ett minutt uten å stoppe om noe du kan se fra stolen din. Ingen viser fram ennå.\n2. Sett ring rundt to bilder du liker.\n3. Lag fire linjer av dem. Tell stavelsene.\n4. Velg fire av akkordene Am, F, C og G, i din egen rekkefølge, fire slag på hver.\n5. Syng teksten over akkordene til en melodi setter seg. Ta den opp med en gang, for den forsvinner.", navn: "Et refreng på tjue minutter" },
    { f: tommelinjer(2, 4), t: "Skriv melodien din her, og akkordene over." },
    { snakk: "Må en låt handle om noe som er sant? Finn et eksempel på en låt der den som synger, er en annen enn den som har opplevd det." }
  ], oppg: [
    O(1, "Hva heter delen? a) Teksten er ny hver gang, men melodien er den samme. b) Både tekst og melodi kommer igjen. c) Noe helt annet, ofte før siste refreng.", "", "a) vers b) refreng c) bro"),
    O(2, "Tell stavelsene: a) Bare automaten var våken b) Jeg fant en nøkkel i en sko c) Vi er bare tre", "", "a) 9 (ba-re-au-to-ma-ten-var-vå-ken) b) 8 c) 5"),
    O(3, "Gjør om så linjene viser i stedet for å forklare: a) Jeg var glad. b) Huset var gammelt.", "", "Svarene varierer. For eksempel: a) Jeg hoppet over det nederste trinnet. b) Døra sukket når vi åpnet den.", { linjer: 3 }),
    O(4, "Skriv fire linjer med rimet ABAB om noe som lager lyd. Linje 1 og 3 skal ha like mange stavelser.", "", "Svarene varierer. Sjekk at linje 1 og 3 rimer, at linje 2 og 4 rimer, og klapp stavelsene.", { linjer: 4 }),
    O(5, "Fortsett sekvensen i to takter til, og lag en slutt på C i takt 4.", F.noter("C4 E4 D4 C4 | D4 F4 E4 D4", { takt: "4/4", b: 420, maks: 460 }) + tommelinjer(1, 2, { b: 420, maks: 460 }), "Takt 3: E – G – F – E. Takt 4: for eksempel F – D – C, der C varer i to slag.", { bred: true })
  ] },
  { navn: "Råd, logg og ny versjon", ferd: ["mu6-prosess"], km: "KM13729", antall: [1, 1, 2, 2, 1], inn: [
    `Onsdag 28. oktober. Hedda har spilt refrenget sitt for de andre.

– Fint, sier Teo.

– Fint, sier Alma.

Hedda ser på dem. – Hva er det jeg skal gjøre med *fint*?

### Råd som hjelper

Et godt råd er tre ting: **konkret**, **vennlig** og **nyttig**. Konkret betyr at det peker på et bestemt sted. Vennlig betyr at det handler om musikken, ikke om personen. Nyttig betyr at det går an å gjøre noe med det.`,
    { tab: [["Hjelper lite", "Hjelper mer"], ["Den var kjedelig.", "Vers 2 er helt likt vers 1. Kan trommene vente til midten?"], ["Bra!", "Jeg husket hooken etter én gang. Den korte pausen foran gjør det."], ["Du synger for svakt.", "Jeg mistet ordene i linje 3, da tangentene kom inn."]], t: "Til høyre vet du hvor du skal lete." },
    `En fin regel er **to stjerner og et ønske**: to ting som virker, og én ting du ønsker deg. Skal du *få* råd, lytter du til slutt før du svarer. Spør om det du ikke skjønner. Så bestemmer du selv. Det er din låt, og du trenger ikke følge alt.`,
    { regel: "- Hva gjorde vi i dag?\n- Hva virket?\n- Hva virket ikke, og hvorfor?\n- Hva gjør vi neste gang?", navn: "Logg på fire linjer" },
    `En **logg** er et brev til den du er neste uke. Skriv den før dere pakker sammen, og bruk ordene du har lært: tempo, komp, ters, synkope. «Refrenget løftet seg» er fint. «Refrenget løftet seg da bassen gikk opp en oktav» er noe du kan gjøre om igjen.

### Slik retter dere noe som ikke sitter

Ikke spill hele låta om igjen fra start. Finn nøyaktig hvor det går galt. Spill bare de to taktene, svært sakte. Når det er riktig tre ganger på rad, øker dere tempoet litt. Så setter dere stedet tilbake mellom det som kommer før og etter.

Vil dere vite om en endring ble bedre? Ta opp begge versjonene, og hør dem rett etter hverandre.

### Lommen i lokket

Milan har loggen til Siste rest i kofferten. Nå har lokket begynt å henge. Han skal lime fast det røde stoffet, og da kjenner han at det er noe bak.

En lomme. I den ligger ei lita bok og et brev.`,
    { les: "Loggen til bandet i Kjelleren", tekst: "**Øving onsdag 23. september**\n\n*Gjort:* hele refrenget.\n\n*Virket:* oktavene til Kim.\n\n*Virket ikke:* J. sier at verset er «for tynt nede».\n\n*Neste gang:* Toni legger til et slag på basstromma, midt mellom 3 og 4.\n\n**Øving onsdag 30. september**\n\n*Gjort:* verset med det nye slaget. Lo skrev nye ark, som ble sendt til J.\n\n*Virket:* mye tyngre.\n\n*Virket ikke:* tempoet. Vi skynder oss i refrenget.\n\n*Neste gang:* Toni nikker tempoet før alle begynner." },
    { les: "Brevet fra J.", tekst: "Torsdag 8. oktober\n\nHei Toni, Kim og Lo!\n\nArkene kom på tirsdag. Nå har jeg fylt ut spor 4, både verset og refrenget. Jeg har prøvd det i gangen her, der det er tregulv. Det virker!\n\n1. Basstromma er bra nå. Men jeg må *kjenne* den. Ikke pakk den inn i tepper!\n2. Høyttaleren må stå **rett på gulvet**. Ikke på bordet.\n3. Toni: Nikk meg inn. Fire nikk, så begynner jeg.\n\nKim sang a-ha på bussen sist. Jeg så det på munnen.\n\nVi sees lørdag 17. Jeg kommer med båten 14.10.\n\nJ." },
    `De leser det to ganger.

– *Nå har jeg fylt ut spor 4*, sier Alma. – Så det *er* ferdig. Teori D er feil.

Teo stryker den. Hedda har tatt fram notatboka. Hun skriver av noen av ordene i brevet og ser lenge på dem.

– Det er noe med måten J. skriver på, sier hun. – Jeg klarer bare ikke å si hva.`,
    { tenk: "Les brevet på nytt. Skriv ned verbene J. bruker om låta og om vennene. Hvilket verb ville du *ventet* å finne i et brev om musikk? Skriv hva du tror om J.", svar: "J. skriver «prøvd», «kjenne», «nikk meg inn», «så det på munnen» og «vi sees». Ordet «høre» er ikke der. Hva det betyr, får du svar på i kapittel 7.", linjer: 3 },
    { f: tavle("ABD"), t: "Tavla onsdag 28. oktober. Bare én teori er igjen." }
  ], oppg: [
    O(1, "Hvilket råd er mest konkret? a) Den var litt rar. b) Pausen før refrenget er så lang at jeg trodde det var slutt. c) Jeg liker ikke gitar.", "", "b). Det peker på et bestemt sted og sier hva som skjedde."),
    O(2, "Gjør rådet bedre: «Slutten var dårlig.» Finn på hva som kan ha vært galt, og skriv et råd som er konkret, vennlig og nyttig.", "", "For eksempel: «Alle sluttet på hvert sitt sted. Kanskje Idris kan nikke på siste slag?»", { linjer: 2 }),
    O(3, "Skriv logg på fire linjer fra en time der du lagde eller øvde på noe. Bruk minst to fagord fra musikken.", "", "Svarene varierer. Sjekk at alle fire spørsmålene er besvart, og at det siste er noe dere faktisk kan gjøre.", { linjer: 5 }),
    O(4, "Et band fikk tre råd: «Spill fortere», «Spill saktere» og «Teksten i vers 2 var utydelig». Hva bør de gjøre med hvert av dem?", "", "De to første motsier hverandre. Da kan bandet prøve begge tempoene, ta dem opp og velge selv. Det tredje er konkret og lett å prøve: syng tydeligere, eller la kompet spille svakere der.", { linjer: 3 }),
    O(5, "Se på loggen fra Kjelleren og på spor 1. Hvilket trommeslag i verset er det J. som er grunnen til? Forklar hvordan du vet det.", "", "Slaget på basstromma midt mellom 3 og 4 (rute 11). J. sa at verset var for tynt nede, og Toni skulle legge til et slag akkurat der.", { linjer: 3 })
  ] }
  ], sam: ["Kroppsrytmer bygges nedenfra: puls i føttene, så hender. Et ostinat gjentas hele tiden.", "Å improvisere er å lage musikk mens du spiller. Gjenta, flytt, snu eller endre rytmen i et motiv.", "Verset forteller, refrenget kommer igjen, broen er annerledes, og hooken setter seg fast.", "Vis i stedet for å forklare, og tell stavelsene.", "Et godt råd er konkret, vennlig og nyttig. En logg svarer på fire spørsmål.", "J. fylte ut hele spor 4. Vi vet bare ikke hva tegnene betyr."] }
]; }];
