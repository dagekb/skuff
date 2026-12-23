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
/* Matte 3, kapittel 4: hva ganging er. Tegnesakene kommer fra hent() i matte-3.js. Se toppen av den filen. */
BOKER["matte-3"].mer = [...(BOKER["matte-3"].mer || []), () => { const { S, R, P, C, G, TX, EM, ark, fig, person, selma, esko, blokka, blokkB, blokkH, blokker, nett, nettene, nettG, filmrute, byen, teller, regn, hopp, linja, kort, sier, lapp, terning, rute, koble, kryss, grupper, inni, tabell, ramme, under, rutepapir, stripe, O, Sk } = BOKER["matte-3"].hent();
const hode = r => r.map(x => (x.hode = true, x)), tre = (x, y, s = 1) => G(x, y, s, P("M-10 0V-60H10V0Z", "#9a6a42") + C(0, -92, 50, "#4fa65a") + C(-34, -66, 32, "#4fa65a") + C(34, -66, 32, "#4fa65a") + `<circle cx="0" cy="-74" r="38" fill="#4fa65a"/>`);
return [
{ navn: "Hva er ganging?", f: filmrute(byen(390, { lys: (r, k, i) => i === 1 || i === 3 }) + G(150, 452, 1.35, esko({ munn: "o", se: 1.4, h: [66, -110] })) + EM(420, 446, "🚗", 62) + EM(560, 452, "🚙", 62) + EM(760, 446, "🚗", 62), "Esko ser på blokker med lysende vinduer og biler i gata"), laer: ["å kjenne igjen like store grupper", "å bruke rader og kolonner så du slipper å telle alt", "å vise ganging med tegning, tallinje, tabell og fortelling", "å doble og halvere i hodet"], inn: [
  "Scene 4: Porten er åpen! Esko går inn i den store delen av Pappbyen. Her er blokkene høye, og biler av fyrstikkesker står langs gata.\n\n«Vi trenger hjul til alle bilene,» sier Omar. «Og vinduer til alle blokkene.»\n\n«Hvor mange da?» spør Leo.\n\nSelma begynner å telle: «1, 2, 3 …» Det kommer til å ta hele dagen. Finnes det en raskere måte?",
  { f: ark(1000, 250, [0, 1, 2, 3, 4, 5].map(i => G(90 + i * 164, 130, 1, P("M-66 0V-34H-44L-26 -70H28L48 -34H66V0Z", ["#ff5a45", "#3b82f6", "#22a559"][i % 3]) + R(-24, -62, 22, 26, "#dfeafc", 2, 2) + R(4, -62, 22, 26, "#dfeafc", 2, 2) + [[-38, 2], [38, 2], [-38, 58], [38, 58]].map(([x, y]) => C(x, y, 17, "#6b4a2b") + C(x, y, 7, "#c9b08a", 1.5)).join(""))).join(""), "Seks biler med fire hjul hver", 560), t: "Seks biler. Hver bil skal ha fire hjul (to på hver side)." },
  { snakk: "Hvor mange hjul trengs til seks biler? Finn svaret på to forskjellige måter. Hvilken gikk fortest?" }
], del: [
  { navn: "Like grupper", ferd: ["m3-gange-grupper"], antall: 1, km: "KM13245", inn: [
    "Alle bilene har **like mange** hjul. Da slipper vi å telle ett og ett. Vi kan telle grupper: 4, 8, 12, 16, 20, 24. Seks biler trenger 24 hjul.\n\nVi kan skrive det som et langt plusstykke: 4 + 4 + 4 + 4 + 4 + 4 = 24. Men det er kjedelig å skrive. Derfor fant noen på en kortere måte:",
    { f: ark(1000, 190, TX(330, 98, "6", { s: 96, f: "#1a7f41" }) + TX(420, 92, "·", { s: 96 }) + TX(510, 98, "4", { s: 96, f: "#b3301c" }) + TX(610, 98, "=", { s: 86 }) + TX(730, 98, "24", { s: 96 }) + TX(270, 164, "antall grupper", { s: 30, f: "#1a7f41" }) + TX(530, 164, "antall i hver", { s: 30, f: "#b3301c" }) + TX(752, 164, "til sammen", { s: 30 }), "6 · 4 = 24", 460), t: "«Seks ganger fire er tjuefire.»" },
    { regel: "**6 · 4** betyr 6 grupper med 4 i hver.\n\nDet er det samme som 4 + 4 + 4 + 4 + 4 + 4.\n\nTallene vi ganger, heter **faktorer**. Svaret heter **produkt**.", navn: "Ganging" },
    { eks: "Omar har 3 poser med 5 korker i hver. Hvor mange korker er det?", f: grupper(3, 5, "🔴", { form: "pose", maks: 420 }), los: ["Er gruppene like store? Ja, det er 5 i hver.", "Hvor mange grupper? **3**. Hvor mange i hver? **5**. Regnestykket er 3 · 5.", "5 + 5 + 5 = 15. Det er **15** korker."] },
    { feil: "Selma ser tallene 3 og 5 og regner 3 + 5 = **8**.", rett: "3 er *poser*, og 5 er *korker*. Vi kan ikke legge sammen poser og korker. Det er 5 korker **tre ganger**: 5 + 5 + 5 = 15." },
    "### Må gruppene være like store?\n\nJa! Her er det tre ringer, men det er ikke like mange i hver.",
    { f: ark(1000, 190, [[3, 60], [5, 370], [2, 730]].map(([n, x]) => R(x, 14, n > 3 ? 330 : 230, 160, "#fff", 26) + [...Array(n)].map((_, i) => C(x + (n > 3 ? 165 : 115) + (i - (n - 1) / 2) * 58, 94, 21, "#3b82f6")).join("")).join(""), "Ringer med 3, 5 og 2 prikker", 440) },
    "Da må vi legge sammen: 3 + 5 + 2 = 10. Det finnes ikke noe gangestykke som sier akkurat dette.",
    { tenk: "Du vet at 6 · 4 = 24. Så bygger Omar én bil til. Må du regne ut 7 · 4 helt fra starten?", svar: "Nei. Én bil til er 4 hjul til. 24 + 4 = 28." },
    { gjor: "Dere trenger en terning og ark.\n\n1. Kast terningen. Tegn så mange **ringer**.\n2. Kast en gang til. Tegn så mange **prikker** i hver ring.\n3. Skriv gangestykket, og regn ut.\n4. Etter fem runder legger dere sammen. Den som har flest prikker, vinner.\n\nHva er det største du kan få på én runde? Hva er det minste?", navn: "Spill: Ringer og prikker", f: ark(520, 200, terning(12, 20, 3, 70) + terning(12, 110, 4, 70) + [0, 1, 2].map(i => C(170 + i * 134, 82, 58, "#fff") + [[-20, -20], [20, -20], [-20, 20], [20, 20]].map(([a, b]) => C(170 + i * 134 + a, 82 + b, 9, "#3b82f6", 2)).join("")).join("") + TX(304, 188, "3 · 4 = 12", { s: 36 }), "3 og 4 på terningene gir tre ringer med fire prikker", 300) }
  ], oppg: [
    O(1, "Skriv gangestykket, og regn ut.", under([grupper(4, 3, "🟡", { form: "fat", maks: 440 }), regn(["_ · _ = _"], { kol: 1 }), grupper(2, 6, "🔵", { form: "fat" }), regn(["_ · _ = _"], { kol: 1 })]), "4 · 3 = 12 og 2 · 6 = 12"),
    O(2, "Skriv det kortere, og regn ut.", regn(["6 + 6 + 6 = _ · _ = _", "2 + 2 + 2 + 2 + 2 = _ · _ = _", "9 + 9 = _ · _ = _", "10 + 10 + 10 + 10 = _ · _ = _"], { kol: 1, s: 40, h: 84 }), "3 · 6 = 18; 5 · 2 = 10; 2 · 9 = 18; 4 · 10 = 40"),
    O(3, "Tegn det som skjer, og regn ut: Tre edderkopper går i en rekke. Hver edderkopp har 8 bein.", ramme(230), "3 · 8 = 24 bein"),
    O(3, "Du vet at 5 · 6 = 30. Bruk det til å finne\n\na) 6 · 6\nb) 4 · 6", "", "a) 36, for det er én sekser til. b) 24, for det er én sekser mindre."),
    O(4, "Selma skriver 2 + 2 + 2 + 2 + 3 som 5 · 2.\n\na) Hvorfor er det galt?\nb) Hvordan kan du skrive det med både gange og pluss?", "", "a) Den siste gruppa har 3, så gruppene er ikke like store. b) 4 · 2 + 3 = 11 (eller 5 · 2 + 1)", { linjer: 2 }),
    O(5, "Du har 12 korker og skal legge dem i like store grupper. Finn alle måtene, og skriv gangestykkene.", "", "1 · 12, 2 · 6, 3 · 4, 4 · 3, 6 · 2 og 12 · 1", { linjer: 3 }),
    O(5, "I Pappbyen er det trehjulssykler og biler med fire hjul. Det er 17 hjul til sammen. Hvor mange er det av hver?", "", "3 trehjulssykler og 2 biler. 3 · 3 + 2 · 4 = 9 + 8 = 17.", { linjer: 2 })
  ] },
  { navn: "Rader og kolonner", ferd: ["m3-gange-rader"], antall: 1, km: "KM13245 KM13247", inn: [
    "Mira skal lime vinduer på den største blokka. Hvert vindu er en gul lapp. Hvor mange lapper trenger Mira?",
    { f: blokker([[4, 6, "", { dor: true }]], { maks: 300 }), side: true },
    "Se på blokka. Vinduene står i **rader** som går bortover. Hver etasje er en rad. Det er 4 rader, og det er 6 vinduer i hver rad.\n\n4 · 6 = 6 + 6 + 6 + 6 = 24\n\nMira trenger 24 lapper.",
    "Du kan også se etter **kolonner**. De går opp og ned, som søylene på et gammelt hus. Det er 6 kolonner, og det er 4 vinduer i hver.\n\n6 · 4 = 4 + 4 + 4 + 4 + 4 + 4 = 24\n\nDet er de samme vinduene! Derfor er 4 · 6 og 6 · 4 like mye.",
    { f: nettene([[4, 6, "4 rader med 6", { farg: (i) => i % 2 ? "bla" : "gul", navn: false }], [4, 6, "6 kolonner med 4", { farg: (i, j) => j % 2 ? "bla" : "gul", navn: false }]], { maks: 480, s: 44 }) },
    { regel: "Når ting står i rader som er like lange, teller du bare **to ting**:\n\n- hvor mange rader det er\n- hvor mange det er i én rad\n\nSå ganger du.", navn: "Slipp å telle alt" },
    { eks: "Et tre står foran blokka. Hvor mange vinduer er det til sammen, også de du ikke ser?", f: (() => { const B = blokkB(7), H = blokkH(5); return ark(B + 120, H + 60, G(60, H + 40, 1, blokka(5, 7, { f: "#c9a7d8" })) + `<path d="M10 ${H + 40}H${B + 110}" stroke="${S}" stroke-width="3"/>` + tre(60 + B * .62, H + 40, 1.45), "En blokk med 5 etasjer og 7 vinduer i hver, delvis skjult av et tre", 300); })(), los: ["Den øverste raden kan du se hele av. Den har **7** vinduer.", "Den første kolonnen kan du også se hele av. Den har **5** vinduer. Da er det 5 rader.", "5 · 7 = 7 + 7 + 7 + 7 + 7 = 35. Det er **35** vinduer."] },
    { feil: "Selma teller 7 bortover og 5 nedover og svarer 7 + 5 = **12**.", rett: "7 er vinduene i én rad. Men det er fem slike rader. Vi må ta 7 **fem ganger**. Vinduet i hjørnet telles med begge veier, og det gjør ingenting: Vi teller hvor *lang* raden er, og hvor *mange* rader det er." },
    { gjor: "Dere er to, og trenger to terninger og hver deres farge. Bruk rutearket under.\n\n1. Kast begge terningene. Får du 3 og 5, tegner du et rektangel med 3 rader og 5 kolonner et sted på arket.\n2. Skriv gangestykket og svaret inni.\n3. Rektanglene kan ikke ligge oppå hverandre.\n4. Får du ikke plass, må du stå over. Når ingen får plass lenger, er spillet slutt. Den som har flest ruter til sammen, vinner.", navn: "Spill: Fyll arket" },
    { f: rutepapir(17, 14) }
  ], oppg: [
    O(1, "Skriv et gangestykke til hver blokk, og regn ut hvor mange vinduer det er.", under([blokker([[3, 5], [5, 2], [2, 7]]), regn(["_ · _ = _", "_ · _ = _", "_ · _ = _"], { kol: 3, s: 38 })]), "3 · 5 = 15, 5 · 2 = 10 og 2 · 7 = 14"),
    O(2, "Fargelegg 4 rader med 7 ruter. Hvor mange ruter er det?", rutepapir(12, 5), "28 ruter"),
    O(3, "18 vinduer skal stå i rader som er like lange. Finn fire måter å gjøre det på. Tegn eller skriv.", "", "For eksempel 2 rader med 9, 3 rader med 6, 6 rader med 3 og 9 rader med 2. (Også 1 rad med 18 og 18 rader med 1.)", { linjer: 2 }),
    O(4, "En blokk har 6 rader med 8 vinduer. Det er 48 vinduer.\n\na) Mira bygger på én etasje. Hvor mange vinduer er det nå?\nb) I stedet gjør Mira blokka **bredere** med én kolonne. Hvor mange vinduer er det da?", nett(6, 8, { maks: 260 }), "a) 48 + 8 = 56 b) 48 + 6 = 54"),
    O(5, "En blokk har 5 etasjer med 6 vinduer i hver. Alle vinduene langs kanten er mørke. Resten lyser. Hvor mange vinduer lyser?", "", "12 vinduer. Inni er det 3 rader med 4. (Totalt 30, og 18 er mørke.)", { linjer: 2 }),
    O(5, "En blokk har 40 vinduer. Det er 3 flere kolonner enn rader. Hvor mange rader og kolonner er det?", "", "5 rader og 8 kolonner. 5 · 8 = 40, og 8 er 3 mer enn 5.", { linjer: 2 })
  ] },
  { navn: "Vis det på mange måter", ferd: ["m3-gange-vis"], antall: [1, 0, 1, 1, 1], km: "KM13247", inn: [
    "Fire barn skal lage tre trær hver til parken i Pappbyen. Hvor mange trær blir det? Alle vil vise det på sin måte.",
    { rad: [{ f: grupper(4, 3, "🌳", { kol: 2 }), t: "**Omar** tegner grupper." }, { f: nett(4, 3, { navn: false, prikk: true, farg: "gronn", s: 60 }), t: "**Mira** legger brikker i rader." }] },
    { f: hopp([[0, 3, "+3"], [3, 6, "+3"], [6, 9, "+3"], [9, 12, "+3"]], { maks: 480 }), t: "**Leo** hopper på tallinja: fire hopp på 3." },
    "**Una** lager en tabell. For hvert barn til blir det tre trær til.",
    { tab: [["Barn", "1", "2", "3", "4", "5"], ["Trær", "3", "6", "9", "12", "15"]] },
    "**Selma** forteller: «Fire barn lager tre trær **hver**.» Ordet *hver* er ofte et tegn på at du kan gange.\n\nOg alle kan skrive det med tall: 4 · 3 = 12.",
    { regel: "Tegning, brikker, tallinje, tabell, ord og tall kan vise det samme gangestykket. Kan du bytte mellom dem, har du skjønt hva ganging er.", navn: "Samme stykke, nye klær" },
    { feil: "Leo hopper **tre** hopp på **4** og sier at det viser 4 · 3.", rett: "Tre hopp på 4 er 3 grupper med 4, altså **3 · 4**. Du lander på 12 begge gangene, men tegningen viser noe annet. Tre barn med fire trær hver er ikke det samme som fire barn med tre trær hver.", f: hopp([[0, 4, "+4"], [4, 8, "+4"], [8, 12, "+4"]], { maks: 400 }) },
    "### Å lese en tabell\n\nI en gangetabell for noe er det alltid en **regel**. Finn den, så kan du regne ut hvilket som helst tall.",
    { eks: "Hvor mange vinduer er det i 10 etasjer?", f: tabell(hode([["Etasjer", 1, 2, 5, 10], ["Vinduer", 6, 12, 30, "?"]]), { maks: 440 }), los: ["Se på hver kolonne. 1 etasje har 6, og 2 etasjer har 12. Regelen er **gang med 6**.", "Sjekk med 5 etasjer: 5 · 6 = 30. Det stemmer.", "10 · 6 = **60**. Pass på at tabellen hopper fra 5 til 10. Du kan ikke bare legge til 6."] },
    { gjor: "Velg et gangestykke, for eksempel 3 · 6. Del et stort ark i seks felt. Vis stykket på seks måter: med grupper, i rader og kolonner, på tallinja, i en tabell, som en liten fortelling og med noe ekte (klosser, knapper eller pasta).\n\nHeng opp plakaten. Kan noen andre gjette stykket hvis du dekker over tallene?", navn: "Gangeplakat" }
  ], oppg: [
    O(1, "Hvilke gangestykker viser tallinjene?", under([hopp([[0, 5, ""], [5, 10, ""], [10, 15, ""]], { topp: 70 }), regn(["_ · _ = _"], { kol: 1 }), hopp([[0, 2, ""], [2, 4, ""], [4, 6, ""], [6, 8, ""], [8, 10, ""], [10, 12, ""]], { topp: 70 }), regn(["_ · _ = _"], { kol: 1 })]), "3 · 5 = 15 og 6 · 2 = 12"),
    O(2, "Fyll ut tabellen. Hver bil har 4 hjul.", tabell(hode([["Biler", 1, 2, 3, 4, 5, 6], ["Hjul", 4, 8, "_", "_", "_", "_"]])), "12, 16, 20 og 24"),
    O(3, "Vis **3 · 6** på fire måter: med grupper, med rader, på tallinja og med ord.", ramme(420, "", P("M500 5V415M5 210H995", "none", 2.4)), "Grupper: 3 ringer med 6 i hver. Rader: 3 rader med 6. Tallinje: 3 hopp på 6 til 18. Ord: For eksempel «Tre barn har seks ballonger hver.»"),
    O(3, "Fyll ut tabellen. Pass på at noen tall er hoppet over.", tabell(hode([["Etasjer", 1, 2, 4, 8, 10], ["Vinduer", 5, 10, "_", "_", "_"]])), "20, 40 og 50"),
    O(4, "Hvor mange barn, og hvor mange til hver? Skriv gangestykket som passer.\n\na) 5 barn får 3 pensler hver.\nb) 3 bord har plass til 5 barn hver.\nc) På hvert av de 7 bordene ligger det 2 sakser.", "", "a) 5 · 3 = 15 pensler b) 3 · 5 = 15 barn c) 7 · 2 = 14 sakser", { linjer: 3 }),
    O(5, "En tallmaskin gjør det samme med alle tall som går inn. Finn regelen, og fyll ut resten.", tabell(hode([["Inn", 2, 3, 5, 6, 10], ["Ut", 11, 16, 26, "_", "_"]])), "Regelen er: gang med 5, og legg til 1. 6 gir 31, og 10 gir 51."),
    O(5, "Lag din egen tallmaskin med en hemmelig regel. Skriv fire par med tall inn og ut. La noen finne regelen.", tabell(hode([["Inn", "", "", "", ""], ["Ut", "", "", "", ""]])), "", { linjer: 1 })
  ] },
  { navn: "Doble og halvere", ferd: ["m3-dobling"], antall: 1, km: "KM13254", inn: [
    "Læreren har et triks som mange filmskapere bruker: «Ta **to** like bilder hver gang du har flyttet figuren. Da får dere en dobbelt så lang film av de samme bevegelsene.»\n\nBarna har planlagt 48 bevegelser i scene 4. Hvor mange bilder blir det når hvert bilde tas to ganger?",
    "Å **doble** er å ta to like mange. Det er det samme som å gange med 2. Det dobbelte av 6 er 6 + 6 = 2 · 6 = 12.",
    { eks: "Hva er det dobbelte av 48?", f: stripe("48 + 48", ["40", "8", "40", "8"], { v: [32, 16, 32, 16], maks: 400 }), los: ["Del tallet i tiere og enere: 40 og 8.", "Doble tierne: 40 + 40 = 80. Doble enerne: 8 + 8 = 16.", "80 + 16 = **96**. Scenen blir 96 bilder."] },
    { feil: "Selma dobler 26 og får **46**. «To tiere og to tiere er fire tiere. Og så 6!»", rett: "Enerne må dobles også. 20 + 20 = 40, og 6 + 6 = 12. Det blir 40 + 12 = **52**." },
    "### Halvere\n\nÅ **halvere** er å dele i to like store deler. Halvparten av 68: Halvparten av 60 er 30, og halvparten av 8 er 4. Det blir 34.\n\nHva med 70? 7 tiere er et oddetall, så vi kan ikke dele tierne i to like bunker. Da deler vi 70 på en lurere måte.",
    { f: stripe("70", ["60", "10"], { v: [60, 24], maks: 360 }), t: "Halvparten av 60 er 30. Halvparten av 10 er 5. 30 + 5 = 35." },
    { eks: "Hva er halvparten av 136?", los: ["Del opp: 136 = 100 + 30 + 6.", "Halver hver del: 50, 15 og 3.", "50 + 15 + 3 = **68**. Sjekk ved å doble: 68 + 68 = 136. Det stemmer."] },
    { regel: "Dobling og halvering er **motsatte**. Halverer du et tall og dobler svaret, er du tilbake der du begynte. Slik kan du alltid sjekke.", navn: "Fram og tilbake" },
    { tenk: "Kan alle tall halveres så vi får et helt tall? Prøv med 14, 15, 30, 31 og 50. Hva finner du ut?", svar: "Nei. Bare partallene: 14, 30 og 50. De slutter på 0, 2, 4, 6 eller 8. Halvparten av 15 er 7 og en halv." },
    { gjor: "Brett et ark i to. Nå er det 2 lag papir. Brett en gang til. Hvor mange lag er det nå?\n\nSkriv en tabell: antall bretter og antall lag. Hvor mange ganger klarer du å brette? Hvorfor blir det så fort vanskelig?", navn: "Brett og doble", f: ark(500, 210, [[0, 1], [1, 2], [2, 4], [3, 8]].map(([b, l], i) => R(20 + i * 120, 20, 100 - i * 18, 90 - i * 10, "#fff", 2, 2.6) + (l > 1 ? P(`M${20 + i * 120} ${110 - i * 10}l${6 + i} ${6 + i * 2}h${100 - i * 18}l-${6 + i} -${6 + i * 2}`, "#dfeafc", 2) : "") + TX(66 + i * 116, 172, String(l), { s: 40 })).join("") + TX(250, 204, "lag papir", { s: 26, v: 400 }), "Et ark som brettes: 1, 2, 4 og 8 lag", 300) }
  ], oppg: [
    O(1, "Doble tallene.", regn(["7 → _", "12 → _", "25 → _", "40 → _"], { kol: 4 }), "14, 24, 50 og 80"),
    O(2, "Halver tallene.", regn(["18 → _", "50 → _", "64 → _", "90 → _"], { kol: 4 }), "9, 25, 32 og 45"),
    O(3, "a) Hva er det dobbelte av 38, 47 og 125?\nb) Hva er halvparten av 58, 74 og 110?", "", "a) 76, 94 og 250 b) 29, 37 og 55", { linjer: 2 }),
    O(3, "**Filmtelleren.** Etter scene 3 hadde barna 300 bilder. Scene 4 hadde 48 bevegelser, og hvert bilde ble tatt to ganger.\n\na) Hvor mange nye bilder ble det?\nb) Hvor mange har de nå?\nc) Hvor mange mangler til 1000?", teller(0, { tom: true }), "a) 96 b) 396 c) 604"),
    O(4, "Oppskriften på pappmasjé er til én stor stein: 6 dl vann, 3 dl mel og 14 ark avispapir.\n\na) Skriv oppskriften til **to** steiner.\nb) Skriv oppskriften til en stein som er **halvparten** så stor.", "", "a) 12 dl vann, 6 dl mel og 28 ark. b) 3 dl vann, 1 og en halv dl mel og 7 ark.", { linjer: 2 }),
    O(4, "Leo tenker på et tall. Leo dobler det, og dobler en gang til. Svaret er 60. Hvilket tall tenkte Leo på?", "", "15. Halvparten av 60 er 30, og halvparten av 30 er 15.", { linjer: 1 }),
    O(5, "Selma får betalt i fisk: 1 fisk den første dagen, 2 den andre, 4 den tredje. Slik dobles det hver dag.\n\na) Hvilken dag får Selma mer enn 100 fisker på én dag?\nb) Hvor mange fisker har Selma fått til sammen etter 7 dager?", "", "a) Dag 8. Da er det 128. (1, 2, 4, 8, 16, 32, 64, 128.) b) 127", { linjer: 2 })
  ] }
], sam: ["3 · 5 betyr 3 grupper med 5 i hver. Det er det samme som 5 + 5 + 5.", "Du kan bare gange når gruppene er like store.", "Rader og kolonner: Gang antall rader med antall i hver rad.", "Vis et gangestykke med tegning, tallinje, tabell, ord eller tall.", "Å doble er å gange med 2. Å halvere er å dele i to like deler.", "Doble og halvere i biter: tierne for seg og enerne for seg."] }
]; }];
