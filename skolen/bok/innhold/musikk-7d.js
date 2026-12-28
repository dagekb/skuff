/* Musikk 7, kapittel 4: Fjerde uke. Rammen og løsningen står øverst i musikk-7.js */
BOKER["musikk-7"].mer = [...(BOKER["musikk-7"].mer || []), () => {
const { forlop, S, GUL, ROD, BLA, FARGE, SVAK, PAPIR, P, C, E, R, G, TX, strek, pil, fig, seri, flate, instr, stykke, nummer, partitur, byste, KORT, sang, O, liten, skjema, tomme } = BOKER["musikk-7"].v();
// Generalprøven: publikum sett bakfra, og heisen på scenen
const avisside = () => fig(640, 336, flate(0, 0, 640, 336, ["#6f86b8", "#445688"], 14) + G(320, 168, 1, R(-250, -146, 500, 292, "#fffdf6", 4, 2.4) + TX(0, -108, "TØMMERHAVN BLAD", { s: 32, serif: true }) + strek("M-232 -94H232M-232 -88H232", S, 1.8) + TX(-232, -56, "«Heisen» stopper aldri", { s: 25, a: "start", serif: true }) + TX(-232, -34, "Nesten, i hvert fall", { s: 18, a: "start", v: 500 }) + seri(9, i => strek(`M-232 ${-8 + i * 16}H54`, "#a9b0c2", 3)) + R(76, -70, 156, 150, "#2b2f5c", 4, 2) + instr("trompet", 99, -50, 110) + seri(3, i => strek(`M76 ${100 + i * 16}H${230 - i * 40}`, "#a9b0c2", 3)))
  + byste("elle", 574, 262, 1), "En avisside fra Tømmerhavn Blad med overskriften «Heisen» stopper aldri, og Elle som leser den", 640);
return [
{ navn: "Fjerde uke: Ørene på", f: avisside(), laer: ["å analysere musikk og sette fagord på det du hører", "å skille mellom å beskrive, tolke og vurdere", "å skrive og snakke om musikk så andre får lyst til å høre"],
  inn: [
    `Mandag i uke fire sitter 2B på de to første radene i kinoen. De er prøvepublikum. Heisføreren roper «Fullt!» fire ganger, og hver gang ler de mer.

Etterpå rekker en jente opp hånda. «Hvorfor var jeg redd før døra åpnet seg?»

Ingen i 7A har noe godt svar. Var det lyden? Lyset? Pausen?

Denne uka skal de finne ut hvorfor musikken virker. Dessuten har lokalavisa sagt ja til å trykke en omtale, hvis noen i klassen skriver den.`
  ],
  del: [
  { navn: "Analyse: hva gjør musikken?", ferd: ["mu7-analyse"], antall: [1, 1, 1, 1, 1], inn: [
    `Å **analysere** musikk er å finne ut hva den består av, og hvordan den virker på oss. Valgene som komponisten eller artisten har gjort, heter **virkemidler**.

Lytt alltid minst to ganger. Den første gangen kjenner du bare etter. Den andre gangen leter du etter svar. Joseph Haydn lurte publikum i London i 1792: Musikken er svak og snill i femten takter, og så smeller hele orkesteret til. Skal det virke, må det være svakt lenge nok *først*.

Bruk de samme spørsmålene hver gang:`,
    { tab: [["Virkemiddel", "Spør deg selv", "Fagord"], ["**Tempo**", "Fort eller langsomt? Endrer det seg?", "accelerando (raskere), ritardando (langsommere)"], ["**Dynamikk**", "Sterkt eller svakt?", "forte, piano, crescendo, diminuendo"], ["**Tonekjønn**", "Lyst eller mørkt?", "dur, moll"], ["**Artikulasjon**", "Korte eller bundne toner?", "staccato, legato"], ["**Klang**", "Hvem spiller?", "instrumenter, stemmer, effekter"], ["**Tekstur**", "Mange lag eller få?", "tynn, tykk, unison"], ["**Form**", "Hva kommer igjen?", "A, B, vers, refreng, bro"]], t: "Sju ting å lytte etter." },
    `### Små ideer blir store

Et **motiv** er en kort idé som er lett å kjenne igjen. **Ludwig van Beethoven** bygde en hel symfoni på fire toner: tre korte og en lang. Kommer motivet igjen høyere eller lavere, er det en **sekvens**. Gjentas det helt likt, er det et **ostinat**.`,
    ...sang("skjebnemotivet", { akk: false, gjor: "1. Klapp motivet: kort-kort-kort-*lang*. Begynn rett *etter* slaget, ikke på det. Tell «en og to og EN»: Motivet begynner på den første «og», og den lange tonen kommer på det neste «en».\n2. Finn motivet hver gang det kommer i notene. Tell dem.\n3. Marker med penn hvor det kommer lavere, og hvor det kommer høyere.\n4. Del dere i fire grupper. La motivet hoppe fra gruppe til gruppe, slik det hopper mellom instrumentene i orkesteret.", t: "Begynnelsen av symfoni nr. 5 (1808), samlet i én stemme." }),
    `### Spenning

Toner som gnisser mot hverandre, heter **dissonanser**. Spill H og C samtidig på et piano, så hører du det. Øret venter på at gnissingen skal løse seg. Så lenge den ikke gjør det, er det spenning.

Det var svaret til jenta i 2B. Før døra åpnet seg, lå to toner og gnisset, svakere og svakere. Så kom to sekunder uten noe.

### Form med bokstaver

Det første du hører, er **A**. Kommer noe nytt, er det **B**. Kommer det første igjen, skriver du A en gang til. AABA er en av de vanligste formene i sanger fra 1900-tallet. B drar oss bort, og den siste A-en kjennes som å komme hjem.`,
    { f: F.formkart(["A", "A", "B", "A"], { navn: ["melodi", "melodi", "noe nytt", "melodi"], takter: [8, 8, 8, 8] }), t: "AABA: 32 takter." },
    { regel: "**Beskrive:** Hva kan alle høre? «Melodien går i moll og spilles av cello.»\n\n**Tolke:** Hva kan det bety? «Det høres ut som et savn.»\n\n**Vurdere:** Hva synes du, og hvorfor? «Slutten kommer for brått, for melodien er ikke ferdig.»\n\nBegynn med å beskrive. Da har resten noe å stå på.", navn: "Tre slags setninger" },
    { eks: "Analyser begynnelsen av «Anitras dans» av Edvard Grieg. Notene står under.", f: F.sang("anitras_dans", { b: 680, maks: 640, akk: true }), los: ["**Beskrive:** Melodien går i moll, i 3/4 og i raskt tempo. Tonene er korte, og det er små triller. Grieg skrev den for strykere og triangel.", "**Finn et motiv:** Opptakten telles ikke med. Takt 5 og 6 kommer igjen litt lavere i takt 7 og 8. Det er en sekvens. I takt 9–12 siger melodien nedover, en halvtone om gangen.", "**Tolke:** Anitra danser for å lure Peer Gynt. De små trillene høres ut som raske føtter, og nedgangen som noen som sniker seg.", "**Vurdere:** «Jeg synes det virker, for musikken er pen og litt falsk på samme tid.»"] },
    { gjor: "1. Velg en kort melodi alle kan, for eksempel «Fader Jakob».\n2. Forandre **én** ting: Spill den staccato, i halvt tempo, i moll eller en oktav dypere.\n3. La en annen gruppe beskrive hva som er forandret, med fagord.\n4. Hva slags scene passer den nye utgaven til?", navn: "Bytt ut ett virkemiddel" },
    `### Klassen analyserer seg selv

Linnea lager et skjema over alle numrene i *Heisen*. Tempoet er forskjellig. Stilen er forskjellig. Men i tre av kolonnene står det nesten det samme hele veien ned.`,
    { tab: [["Nr.", "Takter", "Takt", "Lyd som skiller seg ut", "Akkorder i C-dur"], ["1", "8", "4/4", "lange linjer, dvelende slutt", "C G Am F"], ["2", "8", "4/4", "jevn motor, staccato", "C G Am F"], ["3", "8", "4/4", "svar fra koret i takt 2, 4, 6 og 8", "C G Am F"], ["4", "8", "4/4", "tung ener, vrengt gitar", "C G Am F"], ["5", "8", "4/4", "ingen melodi, bare rytme", "?"], ["6", "8", "4/4", "lang pause i hver takt", "?"]], t: "Fra skjemaet til Linnea." },
    { tenk: "Skriv ferdig den siste kolonnen for Linnea. Flytt akkordene på kort 6 fra F-dur til C-dur (fem halvtoner ned). Kort 5 står allerede uten fortegn. Sammenlign med C – G – Am – F på de fire første kortene.", linjer: 4, svar: "Kort 6 blir F, C, G, Am. Kort 5 er Am, F, C, G. Det er de samme fire akkordene som på kort 1–4. Skriv dem to ganger etter hverandre og se på rekkefølgen en gang til." },
    `«Kanskje Ragna skrev feil», sier Tobias.

Fredag 27. november spør de om det: *Er det en feil på kort 5 og 6?*

«Nei», sier Ragna.`
  ], oppg: [
    O(1, "Hvilket fagord passer?\n\na) stadig sterkere\n\nb) korte, adskilte toner\n\nc) en kort idé som kommer igjen", "a) crescendo b) staccato c) motiv"),
    O(2, "Er det å beskrive, tolke eller vurdere?\n\na) «Trommene forsvinner i brua.»\n\nb) «Det høres ut som noen som gir opp.»\n\nc) «Låta er best når det er stille.»", "a) beskrive b) tolke c) vurdere"),
    O(3, "En sang har formen vers, refreng, vers, refreng, bro, refreng. Skriv den med bokstaver.", "A B A B C B."),
    O(4, "Tegn styrken i en låt du kjenner, som en kurve fra start til slutt. Skriv med fagord hva som skjer på det høyeste og det laveste stedet.", "Et godt svar bruker ord som crescendo, tynn og tykk tekstur, og sier hvilke instrumenter som er med de to stedene.", { linjer: 4 }),
    O(5, "Skriv en analyse på ti setninger av et stykke uten tekst. Minst fire setninger skal beskrive, to skal tolke og én skal vurdere. Bruk minst fem fagord.", "Merk setningene med B, T og V når du er ferdig. Mangler en tolkning noe å stå på, legger du til en beskrivelse foran.", { linjer: 8 })
  ] },

  { navn: "Omtale: få andre til å høre", ferd: ["mu7-omtale"], antall: [1, 1, 1, 0, 0], inn: [
    `«Den var bra», skriver Sverre på et ark. Så legger han fra seg blyanten.

Elle leser over skulderen. «Hva fikk jeg vite nå?»

Ingenting. Prøv heller: *«Den begynner med bare pust. Så smeller bassen inn, og hele raden min hopper.»* Nå hører du noe. **Vis hva som skjer**, så hører leseren det for seg.

En **omtale** forteller om en konsert, en låt eller et album. En **anmeldelse** er en omtale som også vurderer. Skill mellom **fakta**, som kan sjekkes, og **meninger**, som må begrunnes. Svar på fire spørsmål:

1. **Hva** er det? Hvem spiller, hvor og når?
2. **Hvordan** låter det?
3. **Hva gjør det** med deg?
4. **Hvem** vil like det?

### Fagord + bilde + følelse

Bare fagord blir tørt, og bare følelser blir tåkete. Sett dem sammen: «Fløyta spiller staccato, som dråper på et vindu, og jeg blir rolig av det.»`,
    { f: fig(640, 150, [["Fagord", "Fløyta spiller\nstaccato", 2], ["Bilde", "som dråper\npå et vindu", 3], ["Følelse", "og jeg blir\nrolig av det", 1]].map(([a, b, f], i) => R(10 + i * 216, 4, 184, 142, SVAK[f], 10, 2, FARGE[f]) + TX(102 + i * 216, 38, a, { s: 22, f: FARGE[f] }) + TX(102 + i * 216, 80, b, { s: 20, v: 500 })).join("") + TX(210, 84, "+", { s: 26 }) + TX(426, 84, "+", { s: 26 }), "Tre ruter: fagord, bilde og følelse. Sammen blir de én setning", 620), t: "Tre biter i én setning." },
    `### En god åpning

- **Midt i det som skjer:** «Så blir det mørkt, og noen begynner å telle.»
- **Et spørsmål:** «Kan man danse til en klokke?»
- **En overraskelse:** «Låta er stille i tjue sekunder.»`,
    { les: "«Heisen» stopper aldri. Nesten, i hvert fall", tekst: "Kan en heis være sur? Den i gamle Tømmerhavn kino kan. Den hviner, rykker og nekter å slippe noen inn. Mandag fikk 2B se en prøve på musikalen «Heisen», som 7A viser lørdag 12. desember.\n\nHeisen stopper i seks etasjer, og hver etasje har sin egen tid. I tredje etasje spiller en trompet korte rop, og hele koret svarer «ba-da-dap» som en gjeng som avbryter hverandre. Da begynte barna på første rad å svare de også. Det er den beste stemningen jeg har kjent i et rom med så harde stoler.\n\nIkke alt er ferdig. I andre etasje forsvinner teksten når cembaloet er sterkt, og overgangen til rocken kommer så brått at skuespillerne ikke rekker å snu seg.\n\nHvordan det ender, vet jeg ikke. Det vet ikke de heller. Passer for alle som har stått fast et sted.", av: "Elle, for Tømmerhavn Blad" },
    { tenk: "Finn dette i teksten til Elle: a) to fakta som kan sjekkes b) et bilde c) en kritikk som gruppene kan bruke til noe d) hvem den passer for", linjer: 5, svar: "a) for eksempel at prøven var mandag, og at premieren er 12. desember b) «som en gjeng som avbryter hverandre» c) at teksten forsvinner når cembaloet er sterkt, eller at overgangen er for brå d) alle som har stått fast et sted" },
    ...sang("svanesjoen", { b: 720, akk: true, gjor: "Dette er temaet til svanene i balletten «Svanesjøen» av **Pjotr Tsjajkovskij**. I orkesteret spilles det av en obo.\n\n1. Hør eller spill temaet. Skriv ned ti stikkord mens du lytter. Ikke tenk, bare skriv.\n2. Sett strek under de tre beste.\n3. Lag én setning med fagord, bilde og følelse.\n4. Les setningene for hverandre. Hvor ulike ble de?", navn: "Fra stikkord til setning" }),
    `### Uenig? Gjerne

Kritiser **musikken**, ikke **personen**. «Sangeren er håpløs» kan ingen bruke til noe, og det sårer. «Teksten blir vanskelig å høre når bassen er så sterk» er saklig, og bandet kan gjøre noe med det. Tenk at den du skriver om, leser det. Det gjør de nesten alltid.`,
    { feil: "«Refrenget var kjedelig.»", rett: "«Refrenget er likt fire ganger på rad. En overstemme eller en pause før den siste gangen ville gitt meg noe nytt å høre på.»" },
    `### Velg form etter hvem du skriver til

Hvem er **målgruppa**? Et **programblad** gir publikum noe å lytte etter, og det røper ikke slutten. I en **podkast** kan du spille korte klipp og intervjue folk. Et **innlegg** på nett kan ha bilder. Spør før du legger ut bilder, opptak eller sitater fra andre, og skriv alltid hvem som har laget musikken.`,
    { eks: "Skriv programtekst til nummer 6, «Knapp for knapp», på høyst 45 ord.", los: ["**Hva må de vite?** Tittel, stil, hvem som har laget det.", "**Hva skal de lytte etter?** Pausene. Der danser lyset.", "**Skriv:** «*Knapp for knapp*. Elektronisk musikk av gruppe 6. Hør hvor mye som skjer i pausene. Alle lydene er laget på en telefon og tatt opp i trappa bak scenen. Ta gjerne av deg skoene.»", "**Tell ordene:** Rundt 35. Stryk det som ikke trengs."] },
    { gjor: "Lag en podkast på to minutter om en låt eller et stykke dere liker:\n\n1. Åpning: ti sekunder som gjør folk nysgjerrige.\n2. Hva er det? Hvem har laget det, og når?\n3. Spill eller syng et lite eksempel selv.\n4. To fagord, forklart med egne ord.\n5. Hvem bør høre den, og hvorfor?\n\nØv én gang før dere tar opp. Har dere ikke opptaksutstyr, framfører dere den bak en duk, som radio.", navn: "To minutter på lufta" },
    { snakk: "Er det mulig å si at én låt er *bedre* enn en annen? Hva må dere i så fall bli enige om først? Lag en liste over tre ting dere mener gjør en låt god. Finn en låt som er god uten å ha noen av dem." }
  ], oppg: [
    O(1, "Er det fakta eller mening?\n\na) Konserten varte i 50 minutter.\n\nb) Den var for lang.\n\nc) Tre av låtene gikk i moll.", "a) fakta b) mening c) fakta"),
    O(2, "Gjør setningene bedre ved å vise hva som skjer:\n\na) «Trommene var kule.»\n\nb) «Det var stemningsfullt.»", "For eksempel: a) «Trommene sluttet midt i en takt, og ingen pustet.» b) «Hun sang så svakt at jeg hørte regnet på taket.»", { linjer: 4 }),
    O(3, "Skriv tre ulike åpninger til en omtale av samme låt: én midt i det som skjer, ett spørsmål og én overraskelse.", "Les dem for noen, og spør hvilken som gir mest lyst til å lese videre.", { linjer: 5 }),
    O(4, "Gjør kritikken saklig: «Koret var elendig, og hun til venstre kunne ikke synge.»", "For eksempel: «Koret kom ikke inn samtidig i første vers, og de lyseste tonene ble svake. En tydeligere inntelling hadde hjulpet.» Enkeltpersoner nevnes ikke.", { linjer: 3 }),
    O(4, "To elever skriver om den samme konserten:\n\na) «Lyden var grusom.»\n\nb) «Bassen lå over stemmen i de tre første låtene. Det ble bedre da de skrudde den ned.»\n\nHvilken kan bandet bruke? Forklar hvorfor, og skriv en setning av samme slag om noe du selv har hørt.", "b. Den sier hva som var galt, hvor det var, og hva som hjalp. a er bare en dom uten begrunnelse.", { linjer: 5 }),
    O(5, "Skriv om samme låt to ganger, på omtrent 40 ord hver: først for elever på 3. trinn, så for noen som spiller i band. Forklar tre ting du forandret, og hvorfor.", "Et godt svar viser at målgruppa bestemmer. For de yngste: korte setninger, bilder og et spørsmål. For bandet: fagord som tekstur og dynamikk, og hvordan noe er gjort. Fakta skal være de samme.", { linjer: 9 }),
    O(5, "Skriv en omtale på 80–120 ord av noe du har hørt. Bruk en god åpning, to fagord og minst én mening med begrunnelse. Avslutt med hvem den passer for.", "Tell ordene, og sett strek under fagordene. Spør noen om de fikk lyst til å høre. Det er den beste prøven.", { linjer: 7 })
  ] }
  ], sam: ["Lytt to ganger: først for å kjenne etter, så for å finne virkemidlene.", "Et motiv er en kort idé. Kommer det igjen høyere eller lavere, er det en sekvens.", "Beskriv først. Tolk og vurder etterpå.", "En god omtale viser hva som skjer, bruker fagord og begrunner meninger.", "Kritiser musikken, ikke personen."] }
]; }];
