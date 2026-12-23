/* Matte 3, kapittel 3: likhetstegnet, ulikheter og vekta. Tegnesakene kommer fra hent() i matte-3.js. Se toppen av den filen. */
BOKER["matte-3"].mer = [...(BOKER["matte-3"].mer || []), () => { const { S, R, P, C, G, TX, EM, ark, fig, person, selma, esko, blokka, filmrute, byen, teller, regn, hopp, linja, kort, sier, lapp, rute, koble, kryss, vekt, vekter, inni, tabell, ramme, under, klippkort, tannhjul, O, Sk } = BOKER["matte-3"].hent();
const port = (inni = "") => R(-150, -250, 300, 250, "#8a94ad", 4) + P("M-110 0V-150Q0 -240 110 -150V0Z", "#7a5a3c") + P("M0 -204V0M-55 -186V0M55 -186V0M-110 -90H110", "none", 3) + [-150, -90, -30, 30, 90].map(x => R(x, -276, 40, 28, "#8a94ad", 2)).join("") + inni;
return [
{ navn: "Likt, ulikt og i balanse", f: filmrute(byen(390, { lys: () => false }) + G(560, 440, 1.25, port()) + G(560, 158, 1, R(-172, -70, 344, 58, "#ffe27a", 6) + TX(0, -31, "LIKT PÅ BEGGE SIDER", { s: 29, f: "#a8301c" })) + G(190, 452, 1.3, esko({ munn: "rett", se: 1.6 })) + G(850, 440, .62, `<path d="M0 0V-190M-60 0H60" stroke="${S}" stroke-width="12"/>` + P("M-150 -170L150 -190", "none", 10) + P("M-210 -130H-90Q-100 -96 -150 -96Q-200 -96 -210 -130ZM90 -150H210Q200 -116 150 -116Q100 -116 90 -150Z", "#dfe5ec") + C(0, -190, 13, "#ff5a45")), "Esko foran den låste byporten"), laer: ["hva likhetstegnet egentlig betyr", "å bruke tegnene < og >", "å finne tallene som passer i en likhet eller en ulikhet", "å tenke med ei vekt når et tall er ukjent"], inn: [
  "Scene 3: Esko har lett i alle gatene. Nå står Esko foran byporten. Den er låst. Over porten henger et skilt:",
  { f: ark(1000, 150, R(120, 8, 760, 132, "#ffe27a", 10) + TX(500, 62, "Porten åpner seg bare når det er", { s: 38, v: 400 }) + TX(500, 116, "LIKE MYE PÅ BEGGE SIDER.", { s: 42, f: "#a8301c" }), "Skilt over porten", 520) },
  "Ved siden av porten står det ei stor vekt. På den ene skåla ligger det en pose og en stein på 5 kg. På den andre skåla ligger det 12 kg.\n\n«Dette er jo et regnestykke,» sier Mira. «Et som du kan ta på.»",
  { snakk: "Hvor har du sett likhetstegnet før? Hva tror du det betyr: «her kommer svaret», eller noe annet?" }
], del: [
  { navn: "Hva betyr likhetstegnet?", ferd: ["m3-likhet"], antall: 1, km: "KM13249", inn: [
    "Mange tror at = betyr «svaret er». Det gjør det ikke. Det betyr **«er like mye som»**. Det som står til venstre, skal være like mye som det som står til høyre.",
    { f: vekt(["3", "+", "5"], ["8"], { maks: 420 }), t: "3 + 5 = 8. Vekta står rett fordi det er like mye på begge sider." },
    "Derfor er alle disse sanne:\n\n- 3 + 5 = 8\n- 8 = 3 + 5\n- 8 = 8\n- 3 + 5 = 6 + 2\n\nDen siste har et regnestykke på hver side. Det er helt greit. Begge sidene er 8.\n\nEr det **ikke** like mye, setter vi en strek over tegnet: 3 + 5 **≠** 9. Det leser vi «er ikke lik».",
    { feil: "Selma skal fylle inn 8 + 4 = ___ + 5 og skriver **12**. «8 + 4 er 12. Ferdig!»", rett: "Da står det 12 på venstre side og 12 + 5 = 17 på høyre side. Vekta velter! Begge sider skal bli 12. Hva må vi legge til 5 for å få 12? Svaret er **7**.", f: vekt(["8", "+", "4"], ["7", "+", "5"], { maks: 400 }) },
    { eks: "15 − 6 = ___ + 2", los: ["Regn ut den siden som er kjent: 15 − 6 = 9.", "Da må den andre siden også bli 9. ___ + 2 = 9.", "7 + 2 = 9. Tallet er **7**.", "Les hele til slutt: 15 − 6 er like mye som 7 + 2. Det stemmer."] },
    "### Du trenger ikke alltid regne\n\nSe på 74 + 56 = 72 + ___. Må du regne ut 74 + 56? Nei! 72 er **2 mindre** enn 74. Da må det andre tallet være **2 større** enn 56, så det blir like mye. Tallet er 58.",
    { eks: "83 − 39 = 84 − ___. Finn tallet uten å regne ut svaret.", los: ["84 er 1 mer enn 83.", "I minus er det avstanden som teller. Skal den være den samme, må begge tallene skyves 1 opp.", "39 + 1 = 40. Tallet er **40**."] },
    "### Ett likhetstegn om gangen\n\nSelma regner 5 + 3 og legger så til 2. Selma skriver:",
    { f: ark(1000, 130, TX(500, 62, "5 + 3 = 8 + 2 = 10", { s: 54 }) + P("M286 84H598", "none", 5) + TX(442, 118, "Er 5 + 3 like mye som 8 + 2?", { s: 28, f: "#d8432a", v: 400 }), "5 + 3 = 8 + 2 = 10", 460) },
    "Nei! 5 + 3 er 8, og 8 + 2 er 10. Svaret til slutt er riktig, men det som står, er ikke sant. Bruk to linjer i stedet: 5 + 3 = 8, og så 8 + 2 = 10.",
    { visste: "Likhetstegnet ble funnet opp av Robert Recorde i 1557. Før det måtte folk skrive «er lik» med ord hver gang. Recorde valgte to like lange streker, for *ingenting kan være likere enn dem*." },
    { gjor: "Skriv tallene fra 1 til 20 på lapper, og bland dem. Alle får fem lapper.\n\nLegg ut en likhet med fire av tallene dine, for eksempel 3 + 9 = 7 + 5 eller 14 − 2 = 11 + 1. De andre sjekker. Trekk nye lapper, så du har fem igjen. Klarer du det ikke, bytter du en lapp.\n\nDen som først har lagt fire likheter, vinner.", navn: "Spill: Likt på begge sider" }
  ], oppg: [
    O(1, "Sett kryss ved de som er sanne.", kryss(["7 + 3 = 10", "10 = 7 + 3", "6 + 2 = 9", "5 + 5 = 8 + 2", "4 = 4", "12 = 6 + 5"]), "7 + 3 = 10; 10 = 7 + 3; 5 + 5 = 8 + 2; 4 = 4"),
    O(2, "Hvilket tall mangler?", regn(["9 + 4 = _ + 3", "_ + 6 = 8 + 8", "15 − 5 = 2 + _", "20 = _ + 7"]), "10, 10, 8 og 13"),
    O(3, "Skriv = eller ≠ i ruta.", regn(["25 + 25 _ 40 + 10", "30 − 6 _ 26", "17 + 8 _ 18 + 7", "100 − 40 _ 50 + 20"]), "=, ≠, = og ≠"),
    O(3, "Selma har skrevet 20 + 5 = 25 + 10 = 35.\n\na) Hva er galt?\nb) Skriv det riktig.", "", "a) 20 + 5 er ikke like mye som 25 + 10. b) 20 + 5 = 25 og 25 + 10 = 35.", { linjer: 2 }),
    O(4, "Finn tallet uten å regne ut hele svaret.", regn(["48 + 37 = 50 + _", "299 + 56 = 300 + _", "81 − 29 = 82 − _", "64 + 36 = 66 + _"]), "35, 55, 30 og 34"),
    O(4, "Bruk tallene 1, 2, 3, 4, 5 og 6 én gang hver, så alt blir likt.", regn(["_ + _ = _ + _ = _ + _"], { kol: 1 }), "1 + 6 = 2 + 5 = 3 + 4. Summen er 7 alle tre stedene."),
    O(5, "Finn fem forskjellige løsninger på 7 + ___ = ___ + 3. Skriv dem under hverandre.\n\nHva legger du merke til med de to tallene hver gang?", "", "For eksempel 7 + 0 = 4 + 3, 7 + 1 = 5 + 3, 7 + 2 = 6 + 3, 7 + 3 = 7 + 3 og 7 + 10 = 14 + 3. Tallet til høyre er alltid 4 større enn tallet til venstre.", { linjer: 5 })
  ] },
  { navn: "Større enn og mindre enn", ferd: ["m3-ulikhet"], antall: 1, km: "KM13249", inn: [
    "Esko har 7 skruer. Porten vil ha 4. Det er ikke like mye. Da bruker vi ett av tegnene **<** og **>**. De heter **ulikhetstegn**.",
    { f: ark(1000, 220, TX(170, 128, "7", { s: 110 }) + P("M300 36L450 90L300 144", "none", 12) + TX(580, 128, "4", { s: 110 }) + TX(300, 196, "åpen side mot det største", { s: 29, f: "#1a7f41" }) + TX(690, 196, "spissen mot det minste", { s: 29, f: "#b3301c" }), "7 er større enn 4", 440), t: "Vi leser fra venstre: «7 er større enn 4»." },
    { tab: [["Tegn", "Vi leser", "Eksempel"], [">", "er større enn", "7 > 4"], ["<", "er mindre enn", "4 < 7"], ["=", "er lik", "4 + 3 = 7"]] },
    "Blander du tegnene? Tenk på et gap som alltid vil ha den **største** maten. Gapet åpner seg mot det største tallet.\n\n7 > 4 og 4 < 7 sier det samme. Vi har bare snudd det.\n\n### Se før du regner\n\nHva er størst, 45 + 30 eller 45 + 28? Begge har 45. Men 30 er mer enn 28. Altså er 45 + 30 > 45 + 28. Du trenger ikke regne ut noe.",
    { eks: "Hvilket tegn passer? 60 − 10 ___ 60 − 20", los: ["Begge starter på 60.", "Til høyre tar vi bort **mer**. Da blir det **mindre** igjen.", "60 − 10 **>** 60 − 20. Sjekk: 50 > 40."] },
    "### Mange tall kan passe\n\nI ___ + 2 = 7 er det bare ett tall som passer. Men i ___ < 5 er det flere!",
    { f: linja(0, 10, 1, 1, { merk: [[0], [1], [2], [3], [4]] }), t: "Tallene 0, 1, 2, 3 og 4 er mindre enn 5." },
    { feil: "Mange tar med 5 også: «Tallene som er mindre enn 5, er 0, 1, 2, 3, 4 og **5**.»", rett: "5 er ikke mindre enn 5. De er like store. Tallet som står ved tegnet, er ikke med." },
    "Noen ganger bruker vi ord i stedet. **Minst 5** betyr 5 eller mer. **Høyst 5** betyr 5 eller mindre. Her *er* 5 med. Tar en heis **høyst** 8 personer, kan 8 bli med, men ikke 9.",
    { eks: "Hva er mest, 2 m eller 150 cm?", los: ["Tallet 150 er større enn 2. Men **enhetene** er ulike, så vi kan ikke sammenligne ennå.", "Gjør om, så begge har samme enhet: 2 m er 200 cm.", "200 cm > 150 cm. Altså er **2 m > 150 cm**."] },
    { tenk: "Hvilke hele tall kan stå i begge rutene samtidig? Det er det samme tallet: 6 < ___ og ___ < 10", svar: "7, 8 og 9. Vi kan skrive det kortere: 6 < ___ < 10." },
    { gjor: "Bland en kortstokk uten bildekort. Snu to kort hver, og lag et tall med to siffer. Legg to fyrstikker mellom tallene som < eller >. Den som har det **minste** tallet denne gangen, får kortene. Hva gjør du annerledes enn når det største vinner?", navn: "Spill: Minst vinner" }
  ], oppg: [
    O(1, "Skriv <, > eller = i ruta.", regn(["72 _ 27", "340 _ 430", "8 + 5 _ 13", "99 _ 101"]), ">, <, = og <"),
    O(2, "Finn tegnet uten å regne ut.", regn(["15 + 20 _ 15 + 25", "60 − 10 _ 60 − 20", "7 + 8 _ 8 + 7", "50 + 3 _ 35 + 3"]), "<, >, = og >"),
    O(2, "Skriv <, > eller =. Pass på enhetene.", regn(["3 m _ 250 cm", "1 time _ 50 min", "1 m _ 120 cm", "2 uker _ 14 dager"]), ">, >, < og ="),
    O(3, "Hvilke hele tall passer?\n\na) ___ < 4\nb) 6 < ___ < 11\nc) ___ + 5 < 9", "", "a) 0, 1, 2 og 3 b) 7, 8, 9 og 10 c) 0, 1, 2 og 3"),
    O(3, "Kulturhuset har plass til **høyst** 240 gjester. Filmen starter når det er kommet **minst** 20. Hvor mange gjester kan det være når filmen går? Sett kryss.", kryss(["19", "20", "21", "239", "240", "241"], { kol: 3 }), "20, 21, 239 og 240"),
    O(4, "Hvem er jeg? 45 < meg < 60. Jeg er et partall. Sifrene mine er 10 til sammen.", "", "46", { linjer: 1 }),
    O(4, "Bruk sifrene 2, 4, 6 og 8 én gang hver. Lag to tall som passer, og gjør forskjellen så liten du klarer.", ark(1000, 120, rute(300, 16, 80, 88) + rute(390, 16, 80, 88) + TX(500, 80, "<", { s: 60 }) + rute(530, 16, 80, 88) + rute(620, 16, 80, 88), "Fire ruter med tegnet mindre enn", 460), "48 < 62. Forskjellen er 14."),
    O(5, "Det er fire tårn i Pappbyen. Det røde er høyere enn det blå. Det gule er lavere enn det blå. Det grønne er høyere enn det gule, men lavere enn det blå.\n\nSkriv fargene fra det laveste til det høyeste tårnet med < mellom.", "", "gult < grønt < blått < rødt", { linjer: 2 })
  ] },
  { navn: "Vekta i balanse", ferd: ["m3-likevekt"], antall: 1, km: "KM13250", inn: [
    "Nå er det på tide å åpne porten. På den venstre skåla ligger det en lukket pose og en stein på 5 kg. På den høyre ligger det 12 kg. Vekta står rett.",
    { f: vekt(["?", "+", "5"], ["12"], { maks: 420 }) },
    "Når vekta står rett, er den i **balanse**. Vi sier at det er **likevekt**. Da er det like tungt på begge sider, og vi kan skrive et likhetstegn:\n\n? + 5 = 12\n\nPosen med spørsmålstegn er **det ukjente tallet**. Hvor tung er den?",
    { eks: "Finn vekten av posen når ? + 5 = 12.", f: vekt(["?"], ["7"], { maks: 380 }), los: ["Ta bort 5 kg på venstre side. Da ligger posen alene. Men nå velter vekta!", "Ta bort 5 kg på **høyre side også**. 12 − 5 = 7. Vekta står rett igjen.", "Posen veier **7 kg**. Sjekk: 7 + 5 = 12."] },
    { regel: "Gjør du **det samme på begge sider**, er vekta fortsatt i balanse. Du kan ta bort like mye, eller legge til like mye.", navn: "Balanseregelen" },
    "### Når vekta ikke står rett\n\nEr den ene siden tyngst, går den ned. Da passer tegnene < og >.",
    { f: vekt(["6", "+", "3"], ["7"], { helling: -1, maks: 400 }), t: "Venstre side er 9. Den går ned. 6 + 3 > 7." },
    "### To like poser\n\nPorten går opp på gløtt, men bak den er det en port til! Her ligger det to helt like poser på vekta.",
    { eks: "Posene veier like mye. Hvor mye veier én pose?", f: vekt(["?", "+", "?", "+", "4"], ["20"], { maks: 420 }), los: ["Ta bort 4 på begge sider. Da er det bare posene igjen: ? + ? = 16.", "To like poser veier 16 til sammen. Del likt: Halvparten av 16 er 8.", "Én pose veier **8 kg**. Sjekk: 8 + 8 + 4 = 20."] },
    { feil: "Mange stopper etter første steg og svarer **16**.", rett: "16 kg er begge posene til sammen. Spørsmålet var hvor mye **én** pose veier. Les spørsmålet en gang til når du er ferdig." },
    { gjor: "Du trenger en kleshenger, to like yoghurtbegre og litt hyssing.\n\n1. Heng ett beger i hver ende av hengeren, like langt ut.\n2. Heng den på et dørhåndtak, og vent til den er i ro.\n3. Hvor mange binders veier like mye som et viskelær?\n4. Få vekta i balanse. Ta så bort to binders på hver side. Hva skjer?\n5. Ta bort to binders på bare den ene siden. Hva skjer nå?", navn: "Lag ei vekt", f: ark(420, 330, P("M210 40Q196 40 198 26Q202 8 218 14Q230 22 218 34Q210 40 210 56M210 56L50 120H370Z", "none", 7) + P("M70 120V210M350 120V210", "none", 3) + P("M34 210H106L98 290H42ZM314 210H386L378 290H322Z", "#bfe0f7") + EM(70, 214, "📎", 34) + R(328, 188, 44, 24, "#ffb3c6", 5), "Vekt av en kleshenger og to begre", 220) }
  ], oppg: [
    O(1, "Vekta er i balanse. Hvor mye veier posen?", vekter([[["?", "+", "3"], ["10"]], [["8"], ["?", "+", "6"]]]), "7 og 2"),
    O(2, "Hvilken side går ned? Tegn en pil ned på den siden.", regn(["9 + 4  og  12", "30  og  15 + 15", "50 − 8  og  44"], { kol: 1 }), "Venstre side (13 > 12). Ingen, den står rett (30 = 30). Høyre side (42 < 44)."),
    O(3, "Alle posene på samme vekt veier like mye. Hvor mye veier én pose?", vekter([[["?", "+", "?"], ["18"]], [["?", "+", "?", "+", "10"], ["40"]]]), "9 og 15"),
    O(3, "**Filmtelleren.** Etter scene 2 hadde barna 235 bilder. Scenen ved porten ble 65 nye.\n\na) Hvor mange bilder har de nå?\nb) Hvor mange mangler det til 1000?\nc) Fyll inn: 235 + 65 + ___ = 1000", teller(0, { tom: true }), "a) 300 bilder b) 700 bilder c) 700"),
    O(4, "Esko veier like mye som en pose på 450 gram og en stein på 200 gram. Tannhjulet veier 120 gram. Esko **med** tannhjul veier like mye som to like store klosser. Hvor mye veier én kloss?", "", "385 gram. Esko veier 450 + 200 = 650 gram. Med tannhjulet blir det 770 gram. Halvparten er 385 gram.", { linjer: 2 }),
    O(5, "Ett tannhjul veier like mye som tre muttere. Én mutter veier like mye som fire skruer. Hvor mange skruer trengs for å veie like mye som **to** tannhjul? Tegn gjerne.", ramme(200), "24 skruer. Ett tannhjul er 3 muttere, og det er 3 · 4 = 12 skruer. To tannhjul er 24 skruer."),
    O(5, "Alle posene veier like mye. Hvor mye veier én pose? Tips: Ta bort en pose på hver side.", vekt(["?", "+", "?", "+", "?", "+", "2"], ["?", "+", "12"], { s: 32 }), "5. Når vi tar bort en pose på hver side, er det ? + ? + 2 = 12. Da er to poser 10.")
  ] }
], sam: ["= betyr «er like mye som». Begge sider skal være like mye.", "≠ betyr «er ikke lik».", "> betyr «er større enn», og < betyr «er mindre enn». Åpningen vender mot det største tallet.", "I en ulikhet kan mange tall passe. Tallet ved tegnet er ikke med.", "Ei vekt er i balanse når det er like tungt på begge sider. Gjør det samme på begge sider, så er den fortsatt i balanse.", "Sammenligner du mål, må enhetene være like."] }
]; }];
