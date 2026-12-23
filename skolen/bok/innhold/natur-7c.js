/* Naturfag 7, kapittel 3: teknologi og strøm. Spor: lufttrykket faller i tre døgn, men lufta snur som før (C strykes, loggen del 4). Vindmåleren viser at pusten er sterk 10.–12. oktober og svak 18.–20. oktober (del 5). */
{
const { S, ROD, UT, INN, BERG, LYSB, MORKB, LAMPE, MARMOR, SJO, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, kast, TV, DAGER, kl, datonavn, snur, doegn, vindpunkt, sprekkside, tavla, LOGG, snitt, langs, hjelm, flytkort, diagram } = BOKER["natur-7"].v;

/* Vifta, duken, sensoren og styreskapet */
const vifteskap = () => { const y = 236; return fig(700, 300, R(0, 0, 700, 300, "#dfeaf6", 8, 0) + P("M150 300V60C230 40 420 34 700 30V300Z", BERG, 3) + P(`M150 ${y}V104C260 92 460 86 640 86C662 120 664 190 652 ${y}Z`, "#8d90ab", 3) + P(`M0 ${y}H652V300H0Z`, "#6a6d85", 3)
  + strek("M96 132C240 122 420 116 560 118", S, 26) + strek("M96 132C240 122 420 116 560 118", LAMPE, 20) + pil(590, 119, 634, 128, INN, 6) + pil(600, 130, 630, 158, INN, 5) + strek("M610 204C530 216 450 216 376 212", "#c9ccd8", 8, 'opacity=".7"') + pil(386, 212, 350, 210, "#e9ecf5", 7)
  + G(62, 132, 1, R(-34, -34, 68, 68, "#4f8fe0", 10, 3) + C(0, 0, 25, "#e8f2fd", 2.6) + [0, 120, 240].map(v => `<g transform="rotate(${v})">` + P("M0 0C-10 -8 -9 -21 2 -23C9 -14 8 -6 0 0Z", "#2b2d42", 1.6) + "</g>").join("") + C(0, 0, 4, ROD, 1.6) + strek("M-20 34V104M20 34V104", S, 5)) + TX(62, 84, "VIFTE", { s: 20 })
  + G(468, 168, 1, R(-22, -16, 44, 32, "#fff", 6, 3) + C(-8, 0, 5, ROD, 2) + strek("M4 -6H14M4 0H14M4 6H14", S, 2)) + TX(500, 176, "SENSOR", { s: 20, a: "start", f: "#fff", halo: S })
  + G(270, 170, 1, R(-30, -22, 60, 44, "#2b2d42", 6, 3) + R(-22, -14, 44, 18, "#8be3a8", 3, 2) + C(-12, 12, 4, ROD, 1.4) + C(2, 12, 4, LAMPE, 1.4)) + TX(270, 222, "STYRESKAP", { s: 20, f: "#fff", halo: S })
  + strek("M446 168C400 168 360 170 304 170", ROD, 3.4, 'stroke-dasharray="9 7"') + strek("M240 170C200 170 180 158 150 154S116 144 98 140", ROD, 3.4, 'stroke-dasharray="9 7"') + R(0, 0, 700, 300, "none", 8, 2.6), "Tunnelen fra siden. Ei vifte ute blåser frisk luft inn gjennom et langt rør til enden av tunnelen. En sensor inne sender målinger til styreskapet, og styreskapet styrer vifta", 640); };
/* Måle – bestemme – gjøre i ring */
const ringen = () => { const b = (x, y, t, u, f) => R(x - 100, y - 38, 200, 76, f, 14, 3) + TX(x, y - 6, t, { s: 23 }) + TX(x, y + 22, u, { s: 18, v: 500 }); return fig(620, 300, b(310, 44, "MÅLE", "gassensoren", "#c8e2fa") + b(504, 200, "BESTEMME", "styreskapet", "#fff0b8") + b(116, 200, "GJØRE", "vifta", "#ffd9a8") + strek("M416 48C470 60 500 100 504 150", S, 4.5) + pil(503, 140, 504, 158, S, 4.5) + strek("M400 218C340 236 280 236 230 218", S, 4.5) + pil(240, 222, 220, 214, S, 4.5) + strek("M116 158C120 100 150 60 200 48", ROD, 4.5) + pil(190, 50, 206, 47, ROD, 4.5) + TX(310, 288, "Lufta blir renere, og sensoren måler på nytt", { s: 20, f: "#b3261e" }), "En ring med tre bokser: måle, bestemme og gjøre. Fra gjøre går det en rød pil tilbake til måle: Lufta blir renere, og sensoren måler på nytt", 520); };
/* Tre prototyper av varselet */
const varsler = () => { const arm = (x, inni, t) => G(x, 0, 1, R(0, 0, 200, 176, "#eef1f8", 10, 2.6) + inni + TX(100, 206, t, { s: 20 })); return fig(652, 218,
  arm(0, R(70, 34, 60, 84, "#ffb27a", 12, 3) + C(100, 66, 21, ROD, 3) + [-60, -30, 0, 30, 60].map(v => `<g transform="translate(100 66) rotate(${v})">` + strek("M0 -30V-46", ROD, 4.5) + "</g>").join("") + strek("M100 118V160M60 160H140", S, 5), "1 Lampe på veggen")
  + arm(226, P("M20 116C60 92 140 92 180 116V152C140 130 60 130 20 152Z", "#e9b88e", 3) + R(74, 84, 52, 54, "#2b2d42", 9, 3) + R(82, 92, 36, 26, "#8be3a8", 4, 2) + strek("M56 78C46 92 46 122 56 138M40 70C26 92 26 126 40 146M144 78C154 92 154 122 144 138M160 70C174 92 174 126 160 146", UT, 4), "2 Bånd som vibrerer")
  + arm(452, hjelm(100, 92, "#ff7b2e", "", "", 1.15) + [-40, 0, 40].map(v => `<g transform="translate(100 86) rotate(${v})">` + strek("M0 -64V-80", ROD, 5) + "</g>").join("") + strek("M36 128C28 138 28 150 36 160M164 128C172 138 172 150 164 160M22 122C10 138 10 154 22 168M178 122C190 138 190 154 178 168", UT, 4), "3 Lys + vibrasjon"), "Tre prototyper: en rød lampe på veggen, et armbånd som vibrerer, og en hjelm med både lys og vibrasjon", 600); };
/* Lufttrykket mot stripene UT og INN */
const trykk = () => { const dag = ["1005", "1006", "1007", "1008"], t0 = DAGER.indexOf(dag[0]) * 1440; let grense = [0]; const v = []; dag.forEach((d, i) => snur(d).forEach(e => v.push([i * 24 + e.t / 60, e.til]))); let a = 0, na = v[0][1] === "inn" ? "ut" : "inn"; const soner = []; for (const [t, til] of [...v, [96, ""]]) { soner.push([a, t, na === "ut" ? UT : INN, ""]); a = t; na = til; }
  return diagram({ x: [0, 96, 24], y: [980, 1020, 10], xn: "", yn: "lufttrykk ute (hPa)", b: 640, h: 320, L: 70, soner, xt: h => h < 96 ? datonavn(dag[h / 24]).slice(5) : "", serier: [{ p: [[0, 1017], [6, 1018], [12, 1018], [18, 1016], [24, 1012], [36, 1006], [48, 1000], [60, 995], [72, 989], [78, 987], [84, 986], [90, 986], [96, 987]], f: S, punkt: false }], alt: "Lufttrykket faller fra 1018 hektopascal midt på dagen mandag til 986 hektopascal midt på dagen torsdag, altså i tre døgn. Bak kurven veksler stripene mellom oransje, ut, og blått, inn, omtrent hver sjette time hele tida", maks: 620 }); };
/* Vindmåleren 10.–20. oktober */
const vindkurve = () => { const d = ["1010", "1011", "1012", "1013", "1014", "1015", "1016", "1017", "1018", "1019", "1020"], p = vindpunkt(d, 60); return diagram({ x: [0, 264, 24], y: [-3, 3, 1], xn: "oktober", yn: "m/s   (pluss er UT, minus er INN)", b: 700, h: 340, L: 48, soner: [], xt: h => h < 264 ? 10 + h / 24 + "." : "", serier: [{ p: [[0, 0], [264, 0]], f: S, punkt: false }, { p, f: "#2f6fe0", punkt: false }], alt: "Farten på lufta i sprekken fra 10. til 20. oktober. Kurven svinger mellom ut og inn fire ganger i døgnet. Svingene er store de første dagene, blir mindre og mindre og er svakest 19. og 20. oktober", maks: 660 }); };
/* Ørsteds nål */
const nal = () => { const kompass = (x, v, f) => C(x, 100, 72, "#f7f3e6", 4.5) + ["N", "Ø", "S", "V"].map((b, i) => TX(x + [18, 56, 18, -56][i], 100 + [-48, 7, 62, 7][i], b, { s: 18 })).join("") + `<g transform="translate(${x} 100) rotate(${v})">` + P("M0 -52L10 0H-10Z", ROD, 2.4) + P("M0 52L10 0H-10Z", "#fff", 2.4) + "</g>" + C(x, 100, 4, S, 0) + strek(`M${x} 8V192`, f, 10, 'opacity=".55"'); return fig(620, 228, [[140, 0, "strømmen er av"], [470, -62, "strømmen er på"]].map(([x, v, t], i) => kompass(x, v, i ? "#ff8a3d" : "#8a90a3") + (i ? pil(x + 92, 150, x + 92, 50, "#e8482f", 5) + TX(x + 104, 106, "strøm", { s: 18, a: "start", f: "#b3261e" }) : "") + TX(x, 220, t, { s: 21 })).join(""), "To kompass med en ledning rett over nåla. Når strømmen er av, peker nåla mot nord langs ledningen. Når strømmen går mot nord, svinger nåla mot vest", 500); };

BOKER["natur-7"].mer = [...(BOKER["natur-7"].mer || []), () => [

/* ==================== 3 TEKNOLOGI ==================== */
{ navn: "Strøm i berget", f: vifteskap(),
  laer: ["forklare hvordan et system måler, bestemmer og gjør", "lage et produkt fra behov til krav, prototype og test", "programmere et system som samler data, og finne feil i det", "forklare hvordan strøm og magneter hører sammen i motoren og generatoren", "drøfte et dilemma med argumenter fra flere sider"],
  inn: [`Kamal er elektriker. Han har ansvaret for alt som går på strøm i Skorva: boreriggen, lysene, pumpene, nødtelefonene og viftene. «Uten meg er dette bare et mørkt hull,» sier han og ler.

Han får to oppdrag av klassen. De trenger en **logger**, et apparat som måler ved sprekken hele døgnet uten at noen er der. Og Dawit trenger noe han har manglet lenge: et varsel han faktisk merker.`],
  del: [
  { navn: "Vifta som tenker", ferd: ["nf7-teknologi"], antall: 1, inn: [
    `Når det sprenges og kjøres i tunnelen, blir lufta dårlig. Derfor står det en **gassensor** langt inne. Blir det for mye giftig gass, går vifta fortere. Når lufta er ren igjen, går den saktere. Ingen trenger å gjøre noe.

Vifta, sensoren og styreskapet er et **teknologisk system**: flere deler som virker sammen for å løse et behov. Nesten alle systemer som styrer seg selv, gjør de samme tre tingene:`,
    { f: ringen(), stor: true, t: "**Sensoren** måler, **styreenheten** bestemmer, og **motoren** gjør jobben." },
    `Den røde pila er det smarte. Det vifta gjør, forandrer det sensoren måler. Dette heter **tilbakemelding**. Uten den hadde vifta ikke visst når den kunne stoppe.

### Regelen og grenseverdien

Styreskapet følger et program. Tallet som avgjør når noe skal skje, er **grenseverdien**.`,
    { f: F.kode(["gjenta for alltid:", "    mål gass", "    hvis gass > 20:", "        sett vifta på full fart", "    ellers:", "        sett vifta på halv fart"]), t: "Her er grenseverdien 20. Gassen er karbonmonoksid, som du verken ser eller lukter." },
    `Setter Kamal grensen for høyt, puster arbeiderne inn gass. Setter han den for lavt, går vifta på full fart hele tida og bruker strøm til ingen nytte. En god grenseverdi bygger på hva kroppen tåler, og den er bestemt av fagfolk, ikke av den som skal betale strømmen.

Samme slags system har du hjemme. En **termostat** måler temperaturen og slår ovnen av og på. Kjøleskapet, vaskemaskinen og gatelyset virker likt. Kroppen din også: Blir du for varm, svetter du til du er passe.`,
    { visste: "Før det fantes gassensorer, tok gruvearbeidere med seg **kanarifugler**. Små fugler puster raskt og blir påvirket av karbonmonoksid lenge før et menneske. Forskeren John Scott Haldane foreslo det i 1890-årene, etter å ha undersøkt ulykker i gruver. I Storbritannia gikk de siste kanarifuglene av med pensjon i 1986, da elektroniske målere tok over. Noen gruver hadde bur med oksygenflaske, så fuglen kunne kvikne til igjen." },
    `### Når systemet svikter

En morgen går vifta for fullt, selv om lufta er ren. Hva er galt? Kamal prøver ikke alt på en gang. Han deler systemet opp og tester **én del om gangen**.`,
    { eks: "Vifta går på full fart. Finn feilen.", los: ["**Virker motoren?** Ja. Den går, og den stopper når Kamal slår den av for hånd.", "**Følger programmet regelen?** Ja. På skjermen i skapet står det «gass = 85», og 85 er over 20. Da *skal* den gå fort.", "**Måler sensoren riktig?** Kamal holder en håndmåler ved siden av. Den viser 3.", "**Feilen er sensoren.** Den er dekket av vått steinstøv. Han vasker den, og den viser 3.", "**Lærdom:** Et system blir aldri bedre enn målingene det får. Derfor har de nå to sensorer som kontrollerer hverandre."] },
    { feil: "Mange tror at et automatisk system «vet» hva det holder på med.", rett: "Det følger bare regler noen har skrevet. Er regelen dårlig eller målingen gal, gjør systemet feil helt til et menneske griper inn." },
    { gjor: "**Du trenger:** et rom med panelovn eller termostat, termometer, papir og klokke. (Eller et kjøleskap. Legg termometeret i et glass vann, og hør etter når motoren går.)\n\n1. Skriv ned temperaturen hvert femte minutt i en time.\n2. Skriv også når ovnen slår seg på og av. Mange klikker eller har et lite lys.\n3. Tegn en linjegraf.\n4. Finn grenseverdiene: Ved hvilken temperatur slår den seg på, og når slår den seg av?\n5. Hvorfor er det ikke lurt at de to tallene er helt like?\n\n**Forklaring:** Var tallene like, ville ovnen slått seg av og på hele tida. Litt avstand mellom dem gir ro.", navn: "Undersøkelse: avslør termostaten" }
  ], oppg: [
    { grad: 1, sp: "Hvilken del måler, hvilken bestemmer, og hvilken gjør noe?\n\na) Automatisk dør: motor, brikke med program, bevegelsessensor\n\nb) Kroppen når du er varm: svettekjertler, hjernen, temperatursanser i huden", svar: "a) Måler: bevegelsessensoren. Bestemmer: brikken. Gjør: motoren. b) Måler: temperatursansene. Bestemmer: hjernen. Gjør: svettekjertlene." },
    { grad: 2, sp: "Bruk programmet til vifta. Hva gjør vifta når gassen er a) 7, b) 20, c) 21?", svar: "a) halv fart b) halv fart (20 er ikke større enn 20) c) full fart" },
    { grad: 3, sp: "Ei vifte uten sensor går på full fart hele døgnet og bruker 100 kilowattimer hver time. Med sensor går den på full fart i 9 timer og på halv fart i 15 timer. På halv fart bruker den 15 kilowattimer hver time.\n\na) Hvor mye bruker den uten sensor på et døgn?\n\nb) Hvor mye med sensor?\n\nc) Hvor mye spares?", linjer: 3, svar: "a) 24 · 100 = 2400 kWh. b) 9 · 100 + 15 · 15 = 900 + 225 = 1125 kWh. c) 2400 − 1125 = 1275 kWh" },
    { grad: 4, sp: "En gutt har laget en vanner til tomatplanta. Den måler hvor fuktig jorda er, og skal vanne når den er tørr. Men den vanner hele tida, og gulvet flyter. Skriv tre deler han bør teste, og hvordan han kan teste hver av dem.", linjer: 5, svar: "For eksempel: Sensoren: stikk den i et glass vann og i tørr jord, og se om tallene er ulike. Programmet: Er tegnet snudd, så den vanner når det er vått? Pumpa: Stopper den når den får beskjed om det? Han bør teste én del om gangen." },
    { grad: 5, sp: "Kamal vil ha to gassensorer. Hva bør systemet gjøre når den ene viser 3 og den andre 85? Skriv regelen som et program med «hvis» og «ellers», og forklar hvem du har tenkt mest på.", linjer: 6, svar: "For eksempel: hvis sensor 1 > 20 eller sensor 2 > 20: full fart. hvis de to er veldig ulike: varsle Kamal. ellers: halv fart. Det tryggeste er å tro på den høyeste til noen har sjekket. Det koster litt strøm, men setter ingen i fare." }
  ] },

  { navn: "Et varsel han faktisk merker", ferd: ["nf7-brukerbehov"], antall: 1, inn: [
    `Hvis noe skjer, må alle ut av tunnelen med en gang. Da går det ei sirene. Men Dawit står ved en borerigg som bråker så fælt at han har propper *og* klokker på ørene. I tillegg hører han dårlig på det ene øret. Forrige gang de øvde, kom en kollega løpende og dro ham i armen.

«Vi kan lage en app!» sier Teodor. Dawit holder opp hendene. De har tykke hansker, fulle av leire. «Mobilen min ligger i brakka,» sier han.

Dette er feilen nesten alle gjør: De starter med *tingen* og ikke med *mennesket*.

### Finn behovet

Et **behov** er det noen trenger å få til. Det er ikke det samme som en løsning. «Dawit trenger en app» er en løsning. «Dawit trenger å vite innen fem sekunder at han må ut» er et behov. For å finne det gjør du tre ting:

- **Se** på det brukeren gjør, ikke bare på det hun sier.
- **Spør «hvorfor»** flere ganger.
- **Prøv selv.** Iben tar på seg propper, klokker og hansker. Etter ti minutter vet hun mer enn før.

### Gjør behovet om til krav

Et **krav** er nyttig først når du kan teste det.`,
    { tab: [["Løst ønske", "Krav som kan testes"], ["Den må være lett å merke", "Merkes minst 9 av 10 ganger ved full støy"], ["Den må tåle litt", "Virker etter et fall på 2 meter og 5 minutter i vann"], ["Den må ikke være i veien", "Veier under 100 gram og kan brukes med hansker"], ["Den må vare", "Batteriet holder i 12 timer"]] },
    `### Prototype og test

En **prototype** er en første utgave. Den trenger ikke å være pen. Den skal svare på et spørsmål. Klassen lager tre av papp, teip og deler fra Kamal, og prøver hver av dem ti ganger med støy på øret og ryggen til.`,
    { f: varsler(), stor: true },
    { tab: [["Prototype", "Merket det", "Vekt", "Batteri"], ["1 Lampe på veggen", "4 av 10", "–", "går på strøm"], ["2 Bånd som vibrerer", "9 av 10", "60 g", "20 timer"], ["3 Lys + vibrasjon i hjelmen", "10 av 10", "140 g", "11 timer"]], t: "Resultatet av testen" },
    { eks: "Hvilken prototype bør de gå videre med?", los: ["**Sjekk kravene én for én.** Nr. 1 faller på det viktigste kravet: bare 4 av 10.", "**Nr. 3** merkes best, men er for tung (140 g > 100 g), og batteriet holder i 11 timer, ikke 12.", "**Nr. 2** klarer alle: 9 av 10, 60 g og 20 timer.", "**Svar:** Nr. 2. Men de noterer at lys *og* vibrasjon var best. Kan de få inn et lite lys i båndet uten at det blir for tungt?"] },
    `Ingen løsning er best på alt. Når du må gi litt på ett punkt for å få noe bedre på et annet, er det et **kompromiss**. Så forbedrer du og tester igjen. Den fjerde utgaven av båndet har et rødt lys, veier 75 gram og ble merket 10 av 10 ganger. Knappen er blitt dobbelt så stor, fordi Dawit ikke traff den med hansker.

### Laget for én, nyttig for mange

Varselet ble laget for Dawit. Men det hjelper også den som er døv, den som har musikk på ørene, og den som sover tungt. Når noe er utformet så flest mulig kan bruke det, kaller vi det **universell utforming**. Tekst på film ble laget for folk som ikke hører. I dag bruker mange den på bussen.`,
    { gjor: "**Du trenger:** votter, teip, briller med litt vaselin på glasset eller ørepropper, og ting til å bygge med: papp, strikk, tråd, teip.\n\n1. Ta på deg vottene (eller brillene, eller proppene). Prøv å gjøre fem vanlige ting: åpne en matboks, kneppe en knapp, lese en etikett, finne riktig nøkkel.\n2. Skriv ned hva som var vanskeligst. *Hvorfor* var det vanskelig?\n3. Skriv behovet i én setning, og lag tre krav som kan testes.\n4. Bygg en prototype. Test den fem ganger med en annen person.\n5. Forbedre én ting, og test igjen.\n\n**Tenk på:** Spør gjerne en som lever med dette hver dag. Den som har behovet, er eksperten.", navn: "Undersøkelse: design for votter" },
    { tenk: "En fabrikk har laget en smart søppelbøtte som åpner seg når du sier «åpne». Hvem kan få problemer med den? Hva burde fabrikken gjort først?", svar: "For eksempel den som ikke kan snakke, har en annen dialekt eller et annet språk, eller har full jobb med et sovende barn. Fabrikken burde spurt og sett på ulike brukere før de bestemte løsningen. En pedal er kanskje bedre." }
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge: teste, finne behovet, forbedre, lage prototype, skrive krav.", svar: "finne behovet, skrive krav, lage prototype, teste, forbedre" },
    { grad: 2, sp: "Behov eller løsning?\n\na) «Bestemor trenger å få opp syltetøyglasset.»\n\nb) «Bestemor trenger en elektrisk glassåpner.»\n\nc) «Elevene må få vite når bussen er forsinket.»", svar: "a) behov b) løsning c) behov" },
    { grad: 3, sp: "Gjør ønskene om til krav som kan testes.\n\na) Sekken må være lett.\n\nb) Lykta må lyse lenge.\n\nc) Spillet må være lett å lære.", linjer: 3, svar: "For eksempel: a) Veier under 800 gram. b) Lyser i minst 6 timer uten lading. c) 8 av 10 nye spillere kan reglene etter 5 minutter." },
    { grad: 4, sp: "Hvorfor tester de båndet på Dawit og ikke bare på Teodor? Skriv også hva som kan gå galt hvis bare den som har laget noe, tester det.", linjer: 4, svar: "Dawit har behovet, og han har hansker, støy og dårlig hørsel på det ene øret. Den som har laget tingen, vet allerede hvordan den virker, er vant til den og vil gjerne at den skal være bra. Da oppdager man ikke feilene." },
    { grad: 5, sp: "Finn et behov hos noen du kjenner. Skriv behovet i én setning, tre krav som kan testes, en skisse av en prototype og en plan for testen. Skriv også hvilket kompromiss du tror du må gjøre.", linjer: 8, svar: "Et godt svar har et behov (ikke en løsning), krav med tall, en skisse med navn på delene, og en test som gjentas flere ganger med brukeren. Kompromisset kan for eksempel være at noe blir tyngre når det skal vare lenger." }
  ] },

  { navn: "Loggeren som aldri sover", km: "KM13838 KM13834", inn: [
    `Kameraet ved sprekken har gjort jobben så langt. Men noen må se gjennom 144 bilder for hvert døgn. Det tar tid, og det er lett å bli sløv. Nå vil klassen lage et system som måler selv.

Teodor har dessuten en ny grunn. Forklaring C er hans. «Når det kommer dårlig vær, faller **lufttrykket** ute,» sier han. «Da er trykket høyere inne i fjellet enn ute, og lufta strømmer ut. Når det blir fint vær, stiger trykket, og lufta går inn igjen.» Runa nikker. Slike fjell finnes virkelig.

Skal de prøve ideen, må de måle *to* ting på samme tid: lufta i sprekken og lufttrykket ute.

### Delene`,
    { f: flytkort([["TO SENSORER\nvindmåler\nog barometer", "#c8e2fa"], ["DATAMASKIN\nprogram + klokke", "#fff0b8"], ["MINNEKORT\nlagrer tallene", "#ffd9a8"]], { h: 88, b: 206, s: 18, alt: "Vindmåler og barometer sender tall til en liten datamaskin med program og klokke, som lagrer tallene på et minnekort" }) },
    `En liten datamaskin som den på et **micro:bit**-kort er mer enn god nok. Det vanskelige er å bestemme hva den skal gjøre. Første program ser slik ut:`,
    { f: F.kode(["gjenta for alltid:", "    les vindmåleren", "    les barometeret", "    skriv klokkeslett, vind og trykk", "    vent 10 minutter"]) },
    `Dette er en **løkke**: De samme linjene gjentas om og om igjen. Men klassen vil at systemet også skal si fra når lufta snur. Da må det *huske* hva som skjedde sist. Det gjør de med en **variabel**, en boks med navn der programmet legger en verdi.`,
    { f: F.kode(["sist = \"ut\"", "gjenta for alltid:", "    les vindmåleren", "    hvis retning er ulik sist:", "        skriv klokkeslett og «SNUDDE»", "        sist = retning", "    vent 10 minutter"]) },
    { eks: "Det første døgnet skrev programmet «SNUDDE» seks ganger mellom klokka 08.20 og 09.20. Hva er feil, og hvordan retter de det?", los: ["**Skjer det virkelig?** De ser på bildene. Båndet henger slapt og vifter litt fram og tilbake. Lufta snur ikke seks ganger.", "**Hvor er feilen?** Sensoren og klokka virker. *Regelen* er for ivrig: Hvert lite vift teller.", "**Rettingen:** De legger inn en grenseverdi: «hvis retning er ulik sist **og** farten er over 0,2 m/s».", "**Test igjen:** Neste døgn står «SNUDDE» én gang for hver vending. Det kommer litt seinere enn før, men det er riktig."] },
    `Å lete etter slike feil heter **feilsøking**. Nesten all programmering er å prøve, se hva som går galt, og rette. Test alltid programmet mot noe du vet svaret på. Her hadde de bildene.

### Hvor ofte skal man måle?

Måler du én gang i døgnet, får du aldri øye på at lufta snur fire ganger. Måler du tusen ganger i sekundet, blir minnekortet fullt av tall som er nesten like. Velg et mellomrom som er mye kortere enn det du leter etter.`,
    LOGG(4, "Mandag 5. til torsdag 8. oktober. Uværet kom. Lufttrykket ute falt i **tre døgn på rad**.\n\n*Teodor:* Hvis jeg har rett, skal lufta gå ut hele tida, helt til trykket slutter å falle.", trykk()),
    `Se på stripene. Oransje er ut, og blått er inn. Trykket faller jevnt, men lufta snur omtrent hver sjette time som om ingenting har skjedd. Kamal finner riktignok noe: Lufta gikk litt *sterkere ut enn inn* de dagene. Været betyr altså litt. Men det er ikke været som bestemmer rytmen. Teodor stryker C.

«Tre av fem borte,» sier Runa. «Og vi vet mer enn noen gang.»`,
    { gjor: "**Du trenger:** en micro:bit eller Scratch. Har du ingen av delene, spiller én person datamaskin og følger reglene *nøyaktig*.\n\nLag et system som passer på noe: om kjøleskapsdøra står åpen, om noen har vært på rommet, eller om det er for bråkete ved bordet.\n\n1. Hva skal måles? Hva skal bestemmes? Hva skal systemet gjøre?\n2. Skriv programmet på papir først, med «gjenta», «hvis» og «ellers».\n3. Velg en grenseverdi. Hvordan fant du den?\n4. Lag det. Test på fem situasjoner der du vet hva som skal skje.\n5. Skriv ned minst én feil du fant, og hvordan du rettet den.\n\n**Tenk på:** Skal systemet følge med på mennesker, må de få vite det og si ja.", navn: "Undersøkelse: lag en vakt" },
    { f: tavla(3, ["går også når de står", "jevnt 4,2 grader", "snur uansett vær"]), t: "Tavla i brakka 9. oktober. Bare D og E står igjen." }
  ], oppg: [
    { grad: 1, sp: "Hva er en *løkke* og hva er en *variabel* i et program?", linjer: 2, svar: "En løkke er linjer som gjentas. En variabel er en boks med navn der programmet lagrer en verdi." },
    { grad: 2, sp: "Loggeren måler hvert 10. minutt. Hvor mange målinger blir det på\n\na) én time?\n\nb) ett døgn?\n\nc) ei uke?", svar: "a) 6 b) 144 c) 1008" },
    { grad: 3, sp: "Hva skriver programmet?\n\n*teller = 0. Gjenta 5 ganger: teller = teller + 3. Skriv teller.*\n\nHva blir svaret hvis «Skriv teller» flyttes *inn* i løkka?", linjer: 2, svar: "15. Inne i løkka skrives det hver gang: 3, 6, 9, 12, 15." },
    { grad: 4, sp: "Skriv et program i ord som teller hvor mange ganger ei dør åpnes, og skriver «Lukk døra!» når den har stått åpen i mer enn 2 minutter.", linjer: 7, svar: "For eksempel: antall = 0. Gjenta for alltid: hvis døra åpnes: antall = antall + 1, start klokka. Hvis døra er åpen og klokka viser mer enn 2 minutter: skriv «Lukk døra!». Hvis døra lukkes: stopp klokka og sett den til 0." },
    { grad: 5, sp: "Bruk figuren med lufttrykket. Teodor sa hva som *skulle* skje hvis han hadde rett. Forklar hvorfor det er så nyttig å si det på forhånd. Hvordan ville figuren sett ut hvis han hadde hatt rett?", linjer: 6, svar: "Når du sier på forhånd hva du venter, kan du ikke lure deg selv etterpå ved å tolke tallene slik det passer. Hadde han hatt rett, ville det vært én lang oransje stripe så lenge trykket falt, og blått først når trykket begynte å stige." }
  ] },

  { navn: "Strøm og magneter er samme sak", ferd: ["nf7-elmagnet"], antall: 1, inn: [
    `Hva er det egentlig som får vifta til å gå rundt? Kamal åpner lokket på en ødelagt motor. Inni er det nesten bare kobbertråd. Meter på meter, viklet rundt og rundt.

I **1820** holdt dansken **Hans Christian Ørsted** ei ledning over et kompass. Da han slo på strømmen, svingte nåla. Det var ingen magnet der. Likevel oppførte ledningen seg som en.`,
    { f: nal(), t: "**Strøm lager et magnetfelt** rundt ledningen. Slår du av strømmen, er det borte." },
    { gjor: "**Du trenger:** et kompass, et vanlig AA-batteri (1,5 V) og 40 cm isolert ledning med bare ender.\n\n1. Legg kompasset flatt. Vent til nåla ligger stille.\n2. Legg ledningen rett over nåla, langs den.\n3. Trykk endene mot polene på batteriet i **høyst to sekunder**. Hva gjør nåla?\n4. Snu batteriet, og prøv igjen. Hva er annerledes?\n5. Legg ledningen *under* kompasset. Hva skjer nå?\n\n**Forklaring:** Magnetfeltet rundt ledningen dytter på nåla. Snur du strømmen, snur feltet.\n\n**Sikkerhet:** Ledningen blir fort varm, så slipp etter to sekunder. Bruk aldri strøm fra stikkontakten, og aldri mobilbatteri eller andre oppladbare batterier.", navn: "Forsøk: Ørsteds nål" },
    `### Motoren: fra strøm til bevegelse

Vikler du ledningen til en **spole**, legger feltene fra alle rundene seg sammen. Det er en **elektromagnet**. Setter du spolen mellom to vanlige magneter og sender strøm gjennom den, blir den ene siden dyttet opp og den andre ned. Spolen går rundt. Det er en **elektromotor**.`,
    { f: F.bilde("motor", { navn: true, anim: false }), t: "**Kommutatoren** snur strømmen hver halve runde. Ellers hadde spolen stoppet." },
    `Motorer finnes i vifta, boreriggen, elbilen, tannbørsten og mobilen (det er den som får den til å riste).

### Generatoren: fra bevegelse til strøm

I **1831** snudde **Michael Faraday** på det. Kan en magnet lage strøm? Ja, men bare når den *beveger* seg i forhold til spolen. Dette kalles **induksjon**. En **generator** er bygd nesten som en motor, men brukes omvendt: Du dreier, og ut kommer strøm.`,
    { f: F.bilde("generator", { navn: true, anim: false }) },
    `Nesten all strøm i Norge blir laget slik. Vann faller gjennom et rør og får ei turbin til å snurre, og turbinen dreier generatoren. I 2025 kom omtrent 90 % av strømmen som ble laget her i landet, fra vannkraft, og nesten 9 % fra vind (SSB).

Strømmen sendes ut med svært høy spenning, opptil 420 000 volt, fordi mindre energi går tapt på veien da. En **transformator** er to spoler som deler magnetfelt. Den senker spenningen til 230 volt før strømmen når huset ditt.

### Strømmen skal ha respekt

- Hold deg langt unna kraftlinjer, master og trafoer. Strømmen kan hoppe gjennom lufta uten at du tar på noe.
- Bruker du for mange store apparater på samme kurs, blir ledningene varme. Da kobler **sikringen** ut. Finn årsaken før den slås på igjen.
- Ødelagt ledning? Trekk ut støpselet hvis det er trygt, og si fra. Bare en elektriker får reparere det faste anlegget.
- Er noen i strømmen, må du ikke ta på dem. Slå av strømmen, og ring 113. Den som har fått støt, skal alltid snakke med helsepersonell.

### Vindmåleren er en generator

Vindmåleren i sprekken er bare en propell på en bitte liten generator. Går propellen fort, blir spenningen høy. Snur vinden, snur strømmen også. Derfor vet loggeren både farten og retningen.`,
    LOGG(5, "10. til 20. oktober. Vindmåleren har virket i elleve døgn.\n\n*Nadia:* Se på toppene! Den 11. og 12. gikk lufta i nesten 2,5 meter i sekundet. Den 19. nådde den knapt 1. Så fjellet puster like *ofte* hele tida, men ikke like *sterkt*.\n\n*Kamal:* Og sterkest er det midt mellom to vendinger.", vindkurve()),
    { feil: "Mange tror at en generator lager energi av ingenting.", rett: "Generatoren gjør *bevegelse* om til strøm. Noe må dreie den: vann, vind, damp eller deg selv. Jo mer strøm du tar ut, jo tyngre blir den å dreie." }
  ], oppg: [
    { grad: 1, sp: "Hva gjør en motor, og hva gjør en generator? Fyll ut: Motoren gjør … om til …. Generatoren gjør … om til ….", svar: "Motoren gjør strøm (elektrisk energi) om til bevegelse. Generatoren gjør bevegelse om til strøm (elektrisk energi)." },
    { grad: 2, sp: "Skriv tre måter å gjøre en elektromagnet sterkere på.", svar: "Sterkere strøm, flere runder med ledning, kjerne av jern." },
    { grad: 3, sp: "Hva skjer med nåla i Ørsteds forsøk når du\n\na) slår av strømmen?\n\nb) snur batteriet?\n\nc) bruker et batteri som er nesten tomt?", linjer: 3, svar: "a) Den svinger tilbake mot nord. b) Den svinger til motsatt side. c) Den svinger mindre, fordi strømmen er svakere." },
    { grad: 4, sp: "Bruk grafen fra vindmåleren.\n\na) Hvor mange ganger i døgnet går kurven gjennom 0? Hva betyr det?\n\nb) På hvilke dager puster fjellet svakest?\n\nc) Omtrent hvor mange dager går det fra det er sterkest til det er svakest?", linjer: 4, svar: "a) Fire ganger (noen døgn tre). Da snur lufta. b) 19. og 20. oktober. c) Litt over ei uke, omtrent åtte dager." },
    { grad: 5, sp: "Ei lommelykt uten batteri har en magnet som glir fram og tilbake gjennom en spole når du rister på den. Forklar hvordan den kan lyse, med ordene *magnetfelt*, *bevegelse*, *induksjon* og *energi*. Hvorfor blir du litt sliten av den?", linjer: 6, svar: "Når du rister, beveger magneten og magnetfeltet seg gjennom spolen. Da blir det laget spenning i den, og det heter induksjon. Strømmen går til lampa eller blir lagret. Energien kommer fra musklene dine, og derfor blir du sliten." }
  ] },

  { navn: "Fylle igjen eller finne ut?", ferd: ["nf7-dilemma"], antall: 1, inn: [
    `Onsdag 21. oktober er det møte i brakka. Alle er slitne. Hver gang noen skal måle ved sprekken, må maskinene stå i en time. Berit legger fram to muligheter:

- **Fylle igjen:** Sprekken tettes med sprøytebetong. Det tar én dag, og så er saken ute av verden.
- **Finne ut:** Sprekken får stå åpen med ei ramme av stål rundt. De måler videre til de vet hva den er.

Begge har gode grunner for seg. Da er det et **dilemma**: Uansett hva du velger, gir du opp noe som er viktig.

### Hvem blir berørt?`,
    { tab: [["Hvem", "Er opptatt av"], ["Berit, leder", "Hver dag med stopp koster mye. Hun har lovet at tunnelen er ferdig i tide."], ["Hanne, sykepleier", "Vet vi at lufta er trygg? Hva puster arbeiderne inn?"], ["Runa, geolog", "Er det et hulrom bak veggen, må vi vite hvor stort det er før vi bygger videre."], ["En pendler i Skorvdal", "I fjor var veien stengt i ni døgn. Fort dere!"], ["En på Nordbotn", "Tunnelen betyr mer trafikk forbi huset mitt."]] },
    `### Fakta eller mening

«Veien var stengt i ni døgn i fjor» kan sjekkes. Det er **fakta**. «Det er verdt å vente» er en **mening**. Vi kan bli enige om fakta ved å måle og lete. Men hva som er *viktigst*, må hver av oss veie selv. Begge deler trengs, bare du vet hva som er hva.

Pass på at du ikke gjør dem du er uenig med, dummere enn de er. Prøv å si det *de* mener så godt at de nikker. Først da kan du svare.

### Teknologi gir nesten alltid et «men»

Tunnelen gir trygg vei, men trafikk og støy et nytt sted. Slik er det med mye:`,
    { tab: [["Teknologi", "Løser", "Nytt spørsmål"], ["Elbiler", "Slipper ikke ut eksos", "Metaller til batteriene må graves ut et sted"], ["Kamera i tunnelen", "Finner folk som trenger hjelp", "Hvem får se opptakene?"], ["Roboter som borer", "Færre skadde", "Hva skal de som boret før, gjøre?"], ["Kunstig intelligens", "Kan lese tusenvis av målinger", "Hvem har ansvaret når den tar feil?"]] },
    `Kameraspørsmålet dukker opp i Skorva også. Kameraet ved sprekken tok bilde av alle som gikk forbi, hvert tiende minutt. En av arbeiderne likte det ikke. Klassen snudde det så bare båndet er med. Loggen ble like god, og ingen ble overvåket. Av og til finnes det en tredje vei.

### Fem spørsmål

1. Hva er problemet, og hva er mulighetene?
2. Hva er fakta, og hva vet vi ikke?
3. Hvem blir berørt, også de som ikke er i rommet?
4. Hva skjer på kort sikt, og hva skjer på lang sikt?
5. Kan valget gjøres om hvis vi tar feil?`,
    { eks: "Bruk de fem spørsmålene på sprekken.", los: ["**Mulighetene:** Fylle igjen nå, eller la den stå og måle videre.", "**Vet ikke:** Hvor stort hulrommet er, og om det er trygt.", "**Berørt:** Arbeiderne, de som bor i bygda, og de som skal kjøre der om femti år.", "**Kort sikt:** Å fylle igjen er billigst. **Lang sikt:** Ingen vet hva de har tettet.", "**Kan det gjøres om?** Ei stålramme kan alltid fylles igjen seinere. Betong er vanskelig å fjerne."] },
    `Møtet varer lenge. Til slutt sier Berit: «Vi gjør begge deler. Rama kommer opp i dag, og arbeidet går videre innover. Så får dere måle til gjennomslaget. Da bestemmer vi oss for alvor.»

Ikke alle er fornøyde. Det er vanlig når noe er et ekte dilemma. Men alle har fått sagt sitt, og alle vet hvorfor det ble slik.`,
    { snakk: "Skal alle mobiltelefoner leveres inn på skolen? Del klassen i tre: de som er for, de som er imot, og de som bare noterer fakta og meninger. Bytt side etter ti minutter. Hva var vanskeligst?" },
    { feil: "Noen tror at det alltid finnes ett riktig svar, og at den som er uenig, ikke har skjønt det.", rett: "I et dilemma kan to kloke mennesker ha de samme fakta og likevel velge ulikt, fordi de legger vekt på ulike ting." }
  ], oppg: [
    { grad: 1, sp: "Fakta eller mening?\n\na) Tunnelen blir 3600 meter lang.\n\nb) Tunneler er stygge.\n\nc) Det er viktigere med trygg vei enn med stillhet.\n\nd) Sprekken er omtrent 1,2 meter høy.", svar: "a) fakta b) mening c) mening d) fakta" },
    { grad: 2, sp: "Velg én person fra tabellen. Skriv det beste argumentet hen har, med påstand, belegg og grunn.", linjer: 4, svar: "For eksempel Runa: Påstand: Vi bør undersøke. Belegg: Lufta strømmer inn og ut i mange timer. Grunn: Så mye luft må komme fra et stort hulrom, og det kan gjøre fjellet svakere." },
    { grad: 3, sp: "Hver time med stopp koster 40 000 kroner. Målingene ved sprekken krever fire timer i uka i sju uker. Ei stålramme koster 180 000 kroner. Hva koster det til sammen å finne ut?", linjer: 3, svar: "4 · 7 = 28 timer. 28 · 40 000 = 1 120 000 kr. 1 120 000 + 180 000 = 1 300 000 kroner" },
    { grad: 4, sp: "Du er *uenig* med den du skrev om i oppgaven med tabellen. Skriv først meningen til den personen på en rettferdig måte. Svar så med et motargument.", linjer: 5, svar: "Et godt svar gjengir meningen slik at personen selv ville vært enig i gjengivelsen, og svarer på selve argumentet, ikke på personen." },
    { grad: 5, sp: "En kommune vurderer kameraer som gjenkjenner ansikter ved skoleporten, for å oppdage folk som ikke har noe der å gjøre. Bruk de fem spørsmålene. Skriv hva du ville valgt, og hva som kunne fått deg til å skifte mening.", linjer: 8, svar: "Et godt svar har argumenter fra begge sider (trygghet mot personvern), sier hvem som blir berørt, hva vi ikke vet (virker det? hvem ser bildene?), om det finnes en annen vei (en voksen ved porten), og hvilke nye fakta som kunne endret valget." }
  ] }
  ],
  sam: ["Et system som styrer seg selv, **måler, bestemmer og gjør**. **Grenseverdien** avgjør når, og **tilbakemelding** gjør at det kan justere seg.", "Finn **behovet** først. Lag krav som kan testes, bygg en **prototype**, test og forbedre.", "**Løkker** gjentar, **variabler** husker, og «hvis» velger. Test alltid mot noe du vet svaret på.", "**Strøm lager magnetfelt.** Det er slik motorer virker.", "**Bevegelse ved en magnet lager strøm** (induksjon). Det er slik generatorer virker.", "I et **dilemma** har begge valg gode grunner. Skill fakta fra meninger, og spør hvem som blir berørt."] }
]];
}
