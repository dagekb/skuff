/* Naturfag VG1 yrkesfag, kapittel 3: teknologi og bærekraft. Tråden: tre busser.
   Kilder: markedsføringsloven § 3 (lest på lovdata.no i desember 2026), SIFO «Klesforbruk i Norge» (359 plagg, hvert femte sjelden brukt), OsloMet om tekstiler fra Oslo (97 % av det innsamlede eksporteres),
   UNECE 2021 (livsløpsutslipp per kWh: kull 1000, vann 11 g), regjeringen.no (nullutslipp i verdensarvfjordene fra 1.1.2026 under 10 000 bruttotonn, 2032 for større; besøksbidrag kan tas inn fra 2027), portalens tall for reiser (fly 160, bil 170, buss 30, tog 5 g per personkilometer).
   Tall merket «laget for boka» er oppdiktet for øving. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, TRE, TREM, STAAL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer, folk } = BOKER["natur-yf"].v;
/* ---------- Reguleringssløyfa ---------- */
const sloyfe = () => fig(640, 268, boks(30, 10, 230, 76, "sensoren måler\n17 °C", "#dbe8f5", { s: 19 }) + boks(380, 10, 230, 76, "styringen vet:\nskal være 21 °C", "#fdf0c8", { s: 19 }) + boks(380, 182, 230, 76, "ovnen\nslås på", "#fbe3d6", { s: 19 }) + boks(30, 182, 230, 76, "rommet blir\nvarmere", "#e2ecd5", { s: 19 }) + pil(262, 48, 378, 48, S, 3.4) + pil(495, 88, 495, 180, S, 3.4) + pil(378, 220, 262, 220, S, 3.4) + pil(145, 180, 145, 88, S, 3.4) + TX(320, 128, "signal rundt og rundt,", { s: 18, v: 500 }) + TX(320, 152, "så lenge anlegget er på", { s: 18, v: 500 }), "En runde med fire bokser: sensoren måler 17 grader, styringen vet at det skal være 21, ovnen slås på, rommet blir varmere, og så måler sensoren på nytt", 580);
/* ---------- Telleren til Ivar: to stråler ---------- */
const teller = () => { const dor = (x, t, ekstra) => TX(x + 140, 22, t, { s: 20 }) + R(x, 40, 280, 22, TRE, 2, 2) + R(x, 150, 280, 22, TRE, 2, 2) + strek(`M${x + 115} 64V148`, ROD, 4) + strek(`M${x + 165} 64V148`, BLA, 4) + TX(x + 115, 196, "A", { s: 20, f: ROD }) + TX(x + 165, 196, "B", { s: 20, f: BLA }) + ekstra;
  const sig = (x, a, b) => ["A", "B"].map((n, i) => { const y = 250 + i * 46, s = i ? b : a, f = i ? BLA : ROD; return TX(x + 10, y, n, { s: 19, f }) + strek(`M${x + 34} ${y - 14}H${x + s}V${y + 6}H${x + s + 60}V${y - 14}H${x + 276}`, f, 3); }).join("");
  return fig(640, 310, dor(10, "inn: A brytes først", C(48, 106, 17, "#e7b98f", 2.2) + pil(74, 106, 106, 106, S, 3.4)) + dor(350, "ut: B brytes først", C(592, 106, 17, "#e7b98f", 2.2) + pil(566, 106, 524, 106, S, 3.4)) + sig(10, 80, 122) + sig(350, 122, 80), "En døråpning sett ovenfra med to lysstråler, A og B. Når noen går inn, brytes A først og så B. Når noen går ut, brytes B først. Signalet fra hver stråle er tegnet under", 610); };
/* ---------- Tre dimensjoner og avfallspyramiden ---------- */
const treD = () => fig(560, 330, `<g fill-opacity=".62">${C(200, 122, 108, "#a9cfa0", 2.4)}${C(360, 122, 108, "#a8c8e8", 2.4)}${C(280, 216, 108, "#f4cf8a", 2.4)}</g>` + TX(160, 92, "natur og\nklima", { s: 19 }) + TX(402, 92, "folk", { s: 20 }) + TX(280, 284, "økonomi", { s: 20 }) + TX(280, 158, "bære-\nkraftig", { s: 20 }), "Tre sirkler som overlapper: natur og klima, folk, og økonomi. I midten, der alle tre møtes, står det bærekraftig", 440);
const pyramide = () => { const l = [["unngå avfall", "#8fbf7f"], ["ombruk og reparasjon", "#bcd9a2"], ["materialgjenvinning", "#f2e08e"], ["brenne for varme", "#f2bd7c"], ["deponi", "#d99482"]]; return fig(600, 300, l.map(([t, f], i) => { const y = i * 59, v = i * 38, w = (i + 1) * 38; return P(`M${20 + v} ${y + 2}H${580 - v}L${580 - w} ${y + 56}H${20 + w}Z`, f, 2.2) + TX(300, y + 36, t, { s: i === 4 ? 18 : 20 }); }).join(""), "Avfallspyramiden på hodet, med det beste øverst og bredest: unngå avfall, ombruk og reparasjon, materialgjenvinning, brenne for varme, og deponi nederst", 500); };
/* ---------- Skålene: når lønner det seg? ---------- */
const skaaler = () => diagram({ x: [0, 100, 20], y: [0, 1.4, .2], xn: "ganger brukt", yn: "kg CO₂", b: 500, h: 300, L: 54, serier: [{ p: [[0, 0], [100, 1.4]], f: ROD, glatt: false, punkt: false }, { p: [[0, .6], [100, 1]], f: BLA, glatt: false, punkt: false }], ekstra: (X, Y) => strek(`M${X(60)} ${Y(.84)}V${Y(0)}`, S, 2, 'stroke-dasharray="6 6"') + C(X(60), Y(.84), 6, GUL, 2.2) + TX(X(22), Y(.16), "engangsskål", { s: 18, a: "start", f: ROD, halo: "#fff" }) + TX(X(4), Y(.76), "keramikk", { s: 18, a: "start", f: BLA, halo: "#fff" }), alt: "To linjer som krysser hverandre ved 60 gangers bruk. Engangsskålen starter på null og stiger bratt. Keramikkskålen starter på 0,6 kilo og stiger langsomt" });
const faser = () => soylediagram([["råvarer", 15, "#a9cfa0"], ["produksjon", 55, "#e0906a"], ["frakt", 5, "#a8c8e8"], ["bruk", 20, "#f2d27a"], ["avfall", 5, "#c8c8c8"]], { b: 560, h: 270, xn: "", yn: "prosent av klimautslippet", alt: "Søylediagram: råvarer 15 prosent, produksjon 55, frakt 5, bruk 20 og avfall 5 prosent" });
/* ---------- Reisen til låven ---------- */
const reise = () => soylediagram([["bil, alene", 170, "#d9826a"], ["fly", 160, "#e0a37a"], ["bil, 2,4", 71, "#f0cf86"], ["buss", 30, "#a8c8e8"], ["tog", 5, "#a9cfa0"]], { b: 560, h: 280, xn: "", yn: "gram CO₂ per person per kilometer", alt: "Søylediagram i gram per person per kilometer: bil alene 170, fly 160, bil med 2,4 personer 71, buss 30 og tog 5" });
const bussene = () => fig(640, 214, seri(3, i => { const x = i * 216; return R(x + 4, 30, 196, 92, ["#c94f4f", "#3f78b5", "#4d9a5b"][i], 14, 2.6) + R(x + 18, 44, 168, 34, "#dcecf5", 5, 2) + seri(4, j => strek(`M${x + 52 + j * 34} 44v34`, S, 2)) + C(x + 50, 124, 17, KULL, 2) + C(x + 50, 124, 7, STAAL, 1.6) + C(x + 156, 124, 17, KULL, 2) + C(x + 156, 124, 7, STAAL, 1.6) + TX(x + 102, 106, "50 plasser", { s: 19, f: "#fff" }); }) + TX(320, 178, "150 plasser · halvparten kommer med buss", { s: 21 }) + TX(320, 206, "150 er halvparten av 300", { s: 19, v: 500 }), "Tre busser med 50 plasser hver, 150 til sammen. Halvparten av gjestene kommer med buss, og 150 er halvparten av 300", 600);
const kortfire = () => { const l = [["teknologi", "sensor · styring\nhandling\nmål på nytt", "#dbe8f5"], ["bærekraft", "natur · folk\nøkonomi", "#e2ecd5"], ["livsløp", "råvare · lage\nfrakt · bruk\navfall", "#fdf0c8"], ["reise", "gram per km\nganger\nantall km", "#fbe3d6"]]; return fig(640, 134, l.map(([a, b, f], i) => R(i * 162, 0, 154, 132, f, 8, 2) + TX(i * 162 + 77, 30, a, { s: 20 }) + TX(i * 162 + 77, 62, b, { s: 17, v: 500 })).join(""), "Fire kort. Teknologi: sensor, styring, handling, ny måling. Bærekraft: natur, folk, økonomi. Livsløp: råvare, lage, frakt, bruk, avfall. Reise: gram per kilometer ganger antall kilometer", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 3 TEKNOLOGI OG BÆREKRAFT ==================== */
{ navn: "Teknologi og bærekraft", f: teller(),
  laer: ["forklare hvordan en sensor, en styring og en motor arbeider sammen, med et eksempel fra faget ditt", "vurdere teknologi og produkter etter natur, folk og økonomi", "følge et produkt fra råvare til avfall og finne ut hvor det belaster mest", "drøfte hva handel og reiseliv gjør med miljøet"],
  inn: [
    `Tallet på døra er verdt lite hvis ingen teller. Ivar har derfor bygget en teller. To små lamper og to lysmålere på hver sin side av døråpningen, en datamaskin på størrelse med et kort, og en skjerm av typen man finner i gamle kasseapparater.

Første prøve går strålende. Tallet hopper til 1 når Tiril går inn, til 2 når Yusuf følger etter, og til 3 når det kommer en hund.

«Den teller ikke folk», sier Ivar. «Den teller ting som er i veien for lyset.»

Det er en viktig oppdagelse. Den gjelder nesten all teknologi du kommer til å bruke.`,
    `I dette kapitlet får du verktøy til å forklare hvordan teknologi virker, og til å spørre om den er verdt det. Det samme spørsmålet stiller vi til en genser, en skål og en busstur. Til slutt finner Emil ut hvor mange som kommer seg til låven.`
  ],
  del: [
  { navn: "Måle, bestemme, gjøre", ferd: ["nfy-teknologi"], antall: [1, 1, 1, 0, 0], inn: [
    `Åpne en hvilken som helst «smart» ting, og du finner som regel de samme tre delene:

1. En **sensor** måler noe og gjør det om til et elektrisk signal.
2. En **styring** sammenligner signalet med det noen har bestemt.
3. En **utfører** gjør noe: en motor, en ventil, en lampe eller et varmeelement.`,
    { f: F.bilde("sensor", { navn: true, anim: false }), t: "Seks vanlige sensorer. Du har trolig alle seks i lomma akkurat nå." },
    `Hvordan kan en liten bit elektronikk *kjenne* temperatur? Mange temperatursensorer er laget av et stoff som leder strøm bedre når det blir varmt. Sender du en liten strøm gjennom, kan du lese varmen som et tall på strømmen. En lyssensor er et stoff der lyset slår løs elektroner. En trykksensor blir klemt, og det endrer hvor godt den leder. Trikset er alltid det samme: Finn et materiale som endrer seg, og mål endringen.

### Sløyfa

Når resultatet blir målt på nytt og runden begynner igjen, har vi en **reguleringssløyfe**.`,
    { f: sloyfe(), t: "Panelovnen, stekeovnen, kjølerommet og cruisekontrollen virker på samme måte." },
    `Uten den siste pila, tilbake til sensoren, går det galt. En ovn på tidsur vet ikke om noen har åpnet vinduet. En ovn med termostat merker det og svarer.

### Telleren

Med én lysstråle vet Ivar at noe gikk gjennom døra, men ikke hvilken vei. Med to stråler, A og B, avgjør *rekkefølgen*. Se på figuren først i kapitlet.`,
    { eks: "Strålene står 10 cm fra hverandre. En som har det travelt, går 2 meter i sekundet. Hvor ofte må datamaskinen sjekke dem?", los: ["Tida mellom A og B: $t=\\dfrac{0{,}1}{2}=0{,}05$ sekunder.", "Sjekker den bare 10 ganger i sekundet, altså hvert 0,1 sekund, kan begge strålene være brutt når den ser etter. Da vet den ikke hvilken som kom først.", "Den må sjekke minst 20 ganger i sekundet. Ivar velger 200, så han har god margin.", "Slik er det med alle digitale målinger: De ser verden i øyeblikk. Det som skjer mellom øyeblikkene, finnes ikke."] },
    `Så prøver han telleren mot virkeligheten, slik han lærte i kapittel 1. Femti passeringer gjennom døra, og en medelev teller for hånd. Telleren sier 47. Tre ganger gikk to side om side og ble til én.

Feilen er systematisk: Telleren viser alltid for *lite*, aldri for mye. Det er den farlige retningen. Løsningen er ikke bedre elektronikk. Det er to gjerder som gjør åpningen så smal at folk må gå én og én.

### Ti fag, ti eksempler`,
    { tab: [["Fag", "Teknologi", "Hva blir bedre?"], ["Bygg", "laser og digital modell", "færre feil, mindre kapp"], ["Elektro", "styring av lys og varme", "mindre strøm"], ["Helse", "sensor som merker fall", "hjelpen kommer fortere"], ["Frisør", "vekt som gir fargeoppskrift", "mindre rest i skåla"], ["Håndverk", "3D-printer", "prøve før man lager"], ["IT og medier", "kamera som følger den som snakker", "én person klarer jobben"], ["Naturbruk", "melkerobot", "kua velger tida selv"], ["Restaurant", "termometer med logg", "tryggere mat"], ["Salg", "lagerstyring", "mindre går ut på dato"], ["Industri", "sveiserobot", "røyken er der ingen puster"]] },
    { f: F.bilde("robot", { navn: true, anim: false }), t: "En robot er sensorer, styring og motorer satt sammen, med et program som bestemmer." },
    `### Er den verdt det?

Fire spørsmål holder langt: Hva blir bedre? For hvem? Hva koster det? Hva skjer når den er utslitt eller går i stykker?

Det første kan ofte regnes ut. **Tilbakebetalingstida** er hvor lang tid det tar før besparelsen har dekket prisen.`,
    { eks: "Et verksted har 40 gamle lysrørlamper på 66 W. LED-lamper på 26 W gir like mye lys. De koster 500 kr per stykk med montering. Lyset er på 2000 timer i året, og strømmen koster 1,25 kr per kWh. Når er byttet tjent inn?", los: ["Spart effekt: $40\\cdot(66-26)=1600$ W $=1{,}6$ kW.", "Spart energi i året: $1{,}6\\cdot2000=3200$ kWh.", "Spart i kroner: $3200\\cdot1{,}25=4000$ kr i året.", "Pris: $40\\cdot500=20\\,000$ kr.", "Tilbakebetalingstid: $20\\,000:4000=5$ år. Lampene varer gjerne i over ti, så resten er gevinst."] },
    `Det tredje og fjerde spørsmålet er vanskeligere. En sensor som melder fra når en beboer på et sykehjem reiser seg om natta, kan hindre et brudd. Den kan også føles som overvåking, og ringer den for ofte, slutter folk å løpe. Det er grunnen til at helsearbeidere, og ikke bare teknikere, må være med når slikt utstyr velges.

Noen systemer bruker **kunstig intelligens**. Da har ingen skrevet reglene for hånd. Programmet har fått tusenvis av eksempler og funnet mønstre selv, for eksempel bilder av gode og dårlige sveiser. Det kan bli svært treffsikkert på det det har sett før, og ta helt feil av noe nytt. Ansvaret for sveisen ligger fortsatt hos den som skriver under.`,
    { gjor: "Velg en ting i praksisbedriften eller hjemme som måler noe og svarer på det: en håndtørker, en kasse, en ventilator. Tegn sløyfa med fire bokser. Prøv så å lure den: Hva må du gjøre for at den skal ta feil? Skriv to setninger om hva det sier om sensoren. (Ikke prøv dette på utstyr som passer på helse eller sikkerhet.)", navn: "Lur en sensor" }
  ], oppg: [
    { grad: 1, sp: "Er dette en sensor, en styring eller en utfører?\na) motoren i en automatisk dør\nb) termometeret i et kjølerom\nc) datamaskinen som avgjør om døra skal åpnes", svar: "a) utfører\nb) sensor\nc) styring" },
    { grad: 2, sp: "En robotklipper koster 14 000 kr og sparer en vaktmester for arbeid verdt 3500 kr i året. Hva er tilbakebetalingstida?", svar: "14 000 : 3500 = 4 år." },
    { grad: 3, sp: "En teller i en butikk viser 940 besøkende på en dag. En kontroll viste at den fikk med 47 av 50. Hvor mange kom det trolig?", svar: "Den får med 47 : 50 = 0,94, altså 94 %.\n940 : 0,94 = 1000 besøkende." },
    { grad: 4, sp: "Et kjølerom har en alarm som ringer når det blir varmere enn 4 °C. Hver gang noen henter melk, ringer den. De ansatte har begynt å slå den av. Forklar hva som er galt med styringen, og foreslå en bedre regel.", svar: "Styringen reagerer på lufta i det døra åpnes, ikke på temperaturen i maten. Den gir mange falske alarmer, og da mister alarmen verdien.\nBedre: Ring bare når det har vært over 4 °C i for eksempel 15 minutter i strekk. Eller flytt sensoren bort fra døra, eller sett den i en flaske med vann, for vannet blir varmt like sakte som maten.\nDet bør ikke være mulig å slå alarmen av uten at det blir skrevet opp hvem som gjorde det." },
    { grad: 5, sp: "Presenter en teknologi fra ditt eget fag på omtrent 150 ord. Ta med hvilket problem den løser, hvordan den virker, fordeler og ulemper for natur, folk og økonomi, og hva du selv mener.", svar: "Eksempel (naturbruk): «En ku vil gjerne melkes oftere enn to ganger om dagen, og bonden vil gjerne sove. Melkeroboten løser begge deler. Kua går inn når hun vil. En brikke i halsbåndet sier hvem hun er, et kamera og en laser finner spenene, og en arm setter på koppene. Sensorer måler farge og ledningsevne i melka og melder fra om mulig jurbetennelse.\nFordeler: friere dager, tidlig varsel om sykdom, mindre slitasje på skuldre og knær. Ulemper: Den koster gjerne over en million kroner, bruker strøm hele døgnet, og bonden kan bli vekket av en feilmelding klokka tre. Kyrne ser også mindre til mennesker.\nJeg mener den er verdt det på gårder med mange nok kyr, hvis bonden fortsatt går gjennom fjøset hver dag.»\nEt godt svar forklarer *hvordan* sensoren virker, og nevner minst én ulempe for noen." }
  ] },

  { navn: "Bærekraft uten skogsbilder", ferd: ["nfy-berekraft"], antall: [1, 1, 1, 0, 0], inn: [
    `**Bærekraftig** er et slitt ord. Det står på såpe, flyselskaper og fondssparing. Meningen er likevel klar: Vi skal dekke det vi trenger nå, uten å ødelegge for dem som kommer etter oss.

Det har tre sider som må henge sammen.`,
    { f: treD(), t: "Svikter én av de tre, varer det ikke." },
    `Tenk på en salong. Den har byttet til miljømerkede produkter (natur). Men lærlingen har fått eksem fordi det ikke er kjøpt inn hansker i riktig størrelse (folk). Og prisene er satt så lavt at huseieren snart står på døra (økonomi). Salongen er ikke bærekraftig, uansett hva som står på flaskene.

### Fra rett linje til ring

Mye av det vi lager, følger en rett linje: Ta ut råvarer, lag noe, bruk det, kast det. Det kalles **lineær økonomi**. I en **sirkulær økonomi** blir ting i bruk så lenge som mulig.`,
    { f: F.bilde("sirkeloko", { navn: true, anim: false }), t: "Jo mindre runde, desto mer av arbeidet og energien blir tatt vare på." },
    `Hvorfor er den lille runden best? Fordi en ting er mer enn materialet sitt. En drill er kobber, stål og plast, men også timer med støping, vikling, montering og testing. Reparerer du den, beholder du alt. Smelter du den om, sitter du igjen med litt metall, og resten av jobben må gjøres på nytt.

Derfor har avfallet en rekkefølge, **avfallspyramiden**. I EU og Norge ligger den til grunn for reglene om avfall.`,
    { f: pyramide(), t: "Avfallspyramiden, med det beste øverst." },
    { eks: "En salong blander i snitt 15 g for mye farge til hver kunde. Den har 8 fargekunder om dagen i 230 dager. Hvor mye går i søpla, og hva koster det når fargen koster 1,20 kr per gram?", los: ["Per dag: $15\\cdot8=120$ g.", "Per år: $120\\cdot230=27\\,600$ g $=27{,}6$ kg.", "I kroner: $27\\,600\\cdot1{,}2=33\\,120$ kr.", "Tiltaket er en vekt og en vane: Bland litt, og bland mer hvis det trengs. Det ligger helt øverst i pyramiden og gir penger tilbake. *(Tallene er laget for boka.)*"] },
    `Hårfarge er dessuten farlig avfall når den er konsentrert. De 27 kiloene slipper altså både å kjøpes og å leveres.

### Skiltet i butikken

Sanna er på jakt etter stoff til låven og blir stående foran et skilt.`,
    { f: F.kilde("«NYHET! Den grønne genseren. Et bevisst valg for en bedre klode. Laget med omtanke for naturen.»", { slag: "Skilt i en klesbutikk", tittel: "Go green", hvem: "butikken selv", tenkt: true }), t: "Skiltet er laget for boka, men ordene er lette å kjenne igjen." },
    `Les det en gang til og prøv å finne én opplysning. Hva er genseren laget av? Hva er bedre, og sammenlignet med hva? Det står ingenting. Å gi inntrykk av å være mer miljøvennlig enn man er, heter **grønnvasking**. Typiske tegn:

- vage ord som *grønn*, *bevisst* og *naturlig*
- bilder av skog og blader på noe som ikke har vært i nærheten av en skog
- én liten god ting vist fram stort, og resten fortiet
- «50 % mindre plast», uten å si hva det er sammenlignet med

Markedsføringsloven § 3 sier at påstander i reklame skal kunne **dokumenteres**, og at dokumentasjonen skal ligge klar når reklamen går ut. Det gjelder den lille nettbutikken også. Jobber du i salg, er det du som får spørsmålet fra kunden. Et ærlig «det vet jeg ikke, men jeg kan finne det ut» er bedre enn å gjenta skiltet.`,
    { eks: "Skriv om skiltet slik at det er til å stole på.", navn: "Mønstersvar: fra vagt til ærlig", los: ["**Fakta først:** «Genseren er av 70 % resirkulert ull og 30 % polyamid.»", "**Hva er bedre, og enn hva:** «Den resirkulerte ulla gir lavere utslipp enn ny ull i samme genser.» Dette må butikken ha tall på.", "**Hva er ikke bra:** «Blandingen gjør den vanskelig å gjenvinne en gang til.»", "**Et råd som virker uansett merke:** «Bruk den lenge. Luft den i stedet for å vaske den hver gang.»"] },
    `### Merker med noen bak

**Svanemerket** og **EU-blomsten** (EU Ecolabel) stiller krav til hele livsløpet, og noen utenfor bedriften kontrollerer. **Ø-merket** gjelder økologisk mat. **FSC** og **PEFC** gjelder skogbruk. Merket betyr «blant de bedre i sitt slag». Det betyr ikke «uten påvirkning». Den mest miljøvennlige tingen er ofte den du lot være å kjøpe.

### Når målene krasjer

Tykkere plast rundt agurken gir mer plast og mindre matsvinn. Asfalt laget i Norge gir trygge jobber og høyere pris. Lønn man kan leve av, gjør klærne dyrere for den som har lite.

Da finnes det ikke ett fasitsvar. Men det finnes gode og dårlige begrunnelser. Den gode sier hva som blir bedre, hva som blir verre, for hvem, og hva som veide tyngst.`,
    { feil: "«Vi kompenserer utslippene våre med å plante trær, så produktet er klimanøytralt.»", rett: "Utslippet skjer i dag. Treet trenger flere tiår på å ta opp det samme, og det må få stå. Å betale for tiltak andre steder kan være bra, men kommer *etter* å kutte egne utslipp. Virkningen er vanskelig å kontrollere, og det bør reklamen si." },
    { snakk: "Sanna finner 12 meter nytt, økologisk stoff til 160 kr meteren, og en stabel gamle gardiner på loftet til Gudrun. Gardinene er gratis, men må vaskes to ganger og har et mønster ingen vil innrømme å ha valgt. Hva bør de bruke? Bruk alle tre sidene av bærekraft." }
  ], oppg: [
    { grad: 1, sp: "Hvilket trinn i avfallspyramiden hører det til?\na) selge brukt barnevogn\nb) smelte om glassflasker\nc) kjøpe riktig mengde maling\nd) brenne trevirke i et fjernvarmeanlegg", svar: "a) ombruk\nb) materialgjenvinning\nc) unngå avfall\nd) brenne for varme" },
    { grad: 2, sp: "Finn to ting som er for vagt i denne teksten: «Vår sjampo er naturlig og har mindre plast i flaska.»", svar: "«Naturlig» sier ikke hva den inneholder, og naturlig er ikke det samme som trygt eller miljøvennlig. «Mindre plast» sier ikke hvor mye mindre, eller sammenlignet med hva." },
    { grad: 3, sp: "En bedrift har halvert utslippet per produkt, men lager nå fire ganger så mange. Hva har skjedd med det samlede utslippet?", svar: "0,5 · 4 = 2. Det samlede utslippet er doblet." },
    { grad: 4, sp: "Et byggefirma kan rive et gammelt gulv og legge nytt på to dager, eller slipe det gamle på fire. Nytt gulv koster 38 000 kr med arbeid, sliping 41 000 kr. Vurder valget etter natur, folk og økonomi, og gi et råd.", svar: "Natur: Sliping er ombruk, høyt i pyramiden. Nytt gulv krever råvarer, frakt og gir avfall.\nFolk: Sliping gir støv og støy. Det krever sug, maske og hørselsvern. Kunden må vente to dager til. Til gjengjeld er det håndverk som gir lærlingen trening.\nØkonomi: 3000 kr dyrere nå. Men et heltregulv kan slipes flere ganger, og da blir det billigere over tid.\nRåd: Slip, hvis gulvet er tykt nok og friskt. Er det råte eller for tynt, må det byttes. Da bør de friske bordene brukes et annet sted." },
    { grad: 5, sp: "Finn en ekte miljøpåstand på en emballasje, en nettside eller et skilt. Vurder den: Hva sier den, hva sier den ikke, hvem har kontrollert den, og hva ville du spurt selgeren om?", svar: "Et godt svar\n1. gjengir påstanden ordrett,\n2. skiller fakta («100 % resirkulert plast i flaska») fra stemning («for en grønnere hverdag»),\n3. sjekker om det er et merke med uavhengig kontroll eller bedriftens egen tegning av et blad,\n4. sier hva som mangler, for eksempel korken, etiketten, innholdet eller frakten,\n5. har et konkret spørsmål til selgeren, for eksempel «sammenlignet med hva?»." }
  ] },

  { navn: "Fra råvare til avfall", ferd: ["nfy-livslop"], antall: [1, 1, 1, 0, 0], inn: [
    `Emil vil selge T-skjorter på festivalen. «Siste lass 2026» på brystet, 300 stykker, 199 kroner. Han har funnet et trykkeri og er klar til å bestille.

Sanna spør: «Hvor kommer de fra?»

«Fra trykkeriet.»

«Og før det?»

Alt du selger, lager eller bruker, har en historie før det kom til deg, og en framtid etterpå. Alle fasene til sammen heter **livsløpet**.`,
    { f: F.bilde("livslop", { navn: true, anim: false }), t: "En T-skjorte har vært med på mye før noen prøver den." },
    `I en **livsløpsvurdering** (LCA) regner man sammen energi, vann, utslipp og avfall fra hver fase. Det er detektivarbeid. Hvor mye vann brukte bomullen? Hva slags strøm gikk symaskinen på? Hvor mange ganger blir skjorta vasket?`,
    { f: faser(), t: "Et tenkt eksempel for en T-skjorte. Ekte tall varierer mye fra skjorte til skjorte." },
    `Resultatet overrasker mange. Folk gjetter på frakten, fordi den er lett å se for seg. Men et containerskip tar med seg titusenvis av skjorter på samme tur. Det er spinning, veving og særlig **farging** som krever mest, for da skal mye vann varmes opp, ofte med strøm fra kull.

### To slags ting

Tenk på tingene dine og del dem i to:

- **Ting som bruker energi**, som en bensinbil, en hårføner eller et kjøleskap. De belaster ofte mest *mens de brukes*. Da hjelper det å bruke dem mindre eller velge en som er mer effektiv.
- **Ting som bare er der**, som klær, møbler og telefoner. De belaster mest *når de lages*. Da hjelper det å beholde dem lenge.

Men svaret kan snu når strømmen skifter kilde. Se på en hårføner.`,
    { eks: "En hårføner på 2 kW er i gang 3 timer om dagen i 230 dager i en salong. Hva slipper den ut i året med vannkraft (11 g per kWh) og med kullkraft (1000 g per kWh)?", los: ["Energi: $2\\cdot3\\cdot230=1380$ kWh i året.", "Vannkraft: $1380\\cdot11=15\\,180$ g, omtrent 15 kg.", "Kullkraft: $1380\\cdot1000=1\\,380\\,000$ g, altså 1380 kg.", "Samme føner, samme hår, nitti ganger så stort utslipp. Den som gjør en livsløpsvurdering, må alltid spørre *hvor* tingen brukes. *(Tall per kWh: FN-organet UNECE, 2021.)*"] },
    `### Samme nytte

Hodan skal servere 360 porsjoner suppe. Engangsskåler av papp eller skåler av keramikk?

Du kan ikke sammenligne *en* pappskål med *en* keramikkskål. Den ene blir brukt én gang, den andre hundrevis. Du må sammenligne **samme nytte**: like mange porsjoner servert.

Si at en pappskål gir 14 g CO₂ hver gang. En keramikkskål gir 600 g når den lages, og 4 g hver gang den vaskes.`,
    { eks: "Hvor mange ganger må keramikkskåla brukes før den er best?", los: ["Kall antall ganger $n$. Papp: $14n$. Keramikk: $600+4n$.", "Like store når $14n=600+4n$.", "Trekk fra $4n$ på begge sider: $10n=600$, altså $n=60$.", "Etter 60 ganger er keramikk best. *(Tallene er laget for boka.)*"] },
    { f: skaaler(), t: "Keramikken starter med et stort hopp, men stiger langsommere. Etter 60 ganger er de like, og siden vinner keramikken." },
    { tenk: "Skolekantina har 400 keramikkskåler i et skap. De er brukt i årevis. Hodan kan låne dem. Hva blir regnestykket da?", svar: "De 600 grammene er allerede sluppet ut, og de blir ikke borte av at skålene får stå i skapet. Da er det bare vasken som teller: 4 g mot 14 g. Keramikk er best fra første porsjon. Den mest miljøvennlige tingen er ofte den som finnes fra før." },
    `### Den som tegner, bestemmer

Mye av livsløpet er avgjort før noe er laget. Skruer kan løsnes, lim kan ikke. Ett materiale kan gjenvinnes, fem som er smeltet sammen, blir brent. Finnes det reservedeler, lever tingen lenger. En skjorte med årstall på brystet er morsom i 2026 og nattskjorte i 2027.

I snitt har nordmenn 359 plagg i skapet, og hvert femte blir sjelden eller aldri brukt, viste en undersøkelse fra forbruksforskerne i SIFO. Leverer du dem i en innsamlingsboks, er det bra, men ikke noe magisk. Da forskere fulgte klærne fra innsamlingen i Oslo, ble omtrent 97 prosent sendt ut av landet. Resten av livsløpet deres er vanskelig å følge.

Emil og Sanna blir enige om noe annet. Folk kan ta med en skjorte de alt har, og få trykket motivet på for 60 kroner. Sanna har rammene fra faget sitt. Det blir ingen esker med usolgte medium i kottet etterpå.`,
    { regel: "Slik gjør du din egen livsløpsvurdering:\n1. Tegn fasene: råvarer, produksjon, frakt, bruk, avfall.\n2. Skriv hva som går inn (energi, vann, stoffer) og hva som kommer ut, i hver fase.\n3. Marker den største, og foreslå tiltak *der*.\n4. Skriv hva du ikke fant ut. Det er ikke et hull i arbeidet. Det er en del av svaret." },
    `Blomster er en god øvelse. En rose fra Kenya er dyrket i sol, men har fløyet til Europa. En rose fra et drivhus i Norge har kort reisevei, men har fått lys og varme hele vinteren. Hvilken er best? Det kommer an på strømmen i drivhuset, årstida og flyet. Den som svarer kjapt, har ikke regnet.`
  ], oppg: [
    { grad: 1, sp: "I hvilken fase belaster det trolig mest: produksjon eller bruk?\na) en trestol\nb) en bensinbil\nc) en mobiltelefon\nd) en gammel panelovn i et land med kullkraft", svar: "a) produksjon\nb) bruk\nc) produksjon\nd) bruk" },
    { grad: 2, sp: "En handlepose av stoff gir 900 g CO₂ når den lages. En plastpose gir 45 g. Vask regner vi ikke med. Hvor mange ganger må stoffposen brukes for å være best?", svar: "900 : 45 = 20. Etter 20 ganger er de like. Fra den 21. gangen er stoffposen best, hvis plastposen ellers brukes bare én gang." },
    { grad: 3, sp: "Regn ut utslippet fra 300 T-skjorter hvis hver gir 5 kg CO₂. Hvor mye spares hvis 200 heller får trykk på en skjorte de har, når trykket gir 0,2 kg?", svar: "300 · 5 = 1500 kg.\nMed trykk på 200: 100 · 5 + 200 · 0,2 = 500 + 40 = 540 kg.\nSpart: 1500 − 540 = 960 kg." },
    { grad: 4, sp: "En produsent sier: «Vår sofa er laget av resirkulert plast og er derfor sirkulær.» Sofaen er limt sammen av skum, plaststoff, sponplate og metallklips. Vurder påstanden.", svar: "Resirkulert råvare er bra i første fase. Men sirkulær betyr at materialene kan gå rundt *igjen*. En sofa der fire materialer er limt sammen, er vanskelig å reparere og nesten umulig å gjenvinne. Den ender trolig som brensel.\nBedre: løse puter, trekk som kan tas av, skruer i stedet for lim, reservedeler. Produsenten bør si «med resirkulert plast i stoffet» i stedet for «sirkulær»." },
    { grad: 5, sp: "Velg et produkt fra faget ditt og lag en enkel livsløpsvurdering uten tall: Hva går inn og ut i hver fase, hvor tror du belastningen er størst, hvilket tiltak foreslår du, og hva vet du ikke?", svar: "Eksempel (nitrilhansker i helsearbeid):\nRåvarer: olje til syntetisk gummi. Produksjon: varme og kjemikalier, ofte langt unna. Frakt: skip, lite per hanske. Bruk: noen minutter, ingen energi. Avfall: brennes.\nStørst trolig i råvarer og produksjon, for bruken er så kort.\nTiltak: Bruk hansker når det er fare for kroppsvæsker eller kjemikalier, og vask hendene ellers. Det er både bedre hygiene og færre hansker.\nVet ikke: hva slags strøm fabrikken bruker, og hvor mange hansker som tas av uten å ha vært til nytte.\nEt godt svar peker på *én* fase og gir et tiltak som treffer akkurat den." }
  ] },

  { navn: "Folk og varer på reise", ferd: ["nfy-reiseliv"], antall: [1, 1, 1, 0, 0], inn: [
    `Handel og reiseliv holder liv i bygder. Skiheisen, campingplassen og nærbutikken gir jobber der det ellers er få. Samtidig flytter de folk og varer, og flytting koster.

### Hvor stort er det?

Forskere regnet i 2024 ut at turisme sto for omtrent 9 prosent av verdens klimagassutslipp i 2019. Fly var den største enkeltdelen. For den som driver et hotell, er det en merkelig opplysning: Du kan bytte alle lyspærene og sortere hvert eneste bananskall, og likevel er *reisen dit* ofte det største.`,
    { f: reise(), t: "Avrundede eksempler. Bilen går på bensin, og bussen er en ekspressbuss med mange passasjerer." },
    `Legg merke til de to bilsøylene. Det er samme bil. Utslippet per kilometer er det samme, men deles på flere. To tall bestemmer altså hvor stor en reise er: gram per kilometer, og *hvor mange kilometer*. Fly og bil alene er omtrent like ille per kilometer. Men ingen kjører til Thailand på ti timer.`,
    { eks: "300 gjester skal til låven. I snitt er det 40 km fram og tilbake. Sammenlign å kjøre hver sin bil med Emils plan: 150 tar buss, 100 kjører i biler med 2,4 i hver, og 50 går eller sykler.", los: ["Alle i hver sin bil: $300\\cdot40\\cdot170=2\\,040\\,000$ g $=2040$ kg.", "Buss: $150\\cdot40\\cdot30=180\\,000$ g $=180$ kg.", "Biler: $100:2{,}4\\approx42$ biler. $42\\cdot40\\cdot170=285\\,600$ g $\\approx286$ kg.", "Til sammen: $180+286=466$ kg. Det er under en firedel.", "Til sammenligning slapp ertene i suppa ut omtrent 22 kg. Det tiltaket som gir mest, handler om bussrute, ikke om buljong."] },
    `Emil legger derfor bussbilletten inn i prisen på festivalbilletten. Når bussen allerede er betalt, må man ha en god grunn til å kjøre selv. Det er **design av valg**: gjør det beste til det enkleste.

### Naturen under støvlene

En sti tåler noen. Når tusenvis går samme vei, blir jorda pakket hard. Da siver ikke regnet ned, men renner langs stien og graver. Røttene mister luft, plantene dør, og folk går utenom gjørma, så stien blir bredere. Det er en ond sirkel.`,
    { f: F.bilde("naturvern", { navn: true, anim: false }), t: "Tilrettelegging samler folk der naturen tåler det, og skjermer resten." },
    `Steintrapper, klopper over myra og tydelige skilt virker fordi folk helst går der det er lett. Ikke alt bør legges til rette. Kalvingsområder for villrein og tamrein trenger at folk *ikke* kommer, særlig om våren. I samiske områder er det dessuten et spørsmål om hvem som forteller. En opplevelse som selger samisk kultur, bør være laget av dem den tilhører.

### Når det blir for mange

Noen steder er det ikke naturen, men naboene som når grensa: kø, søppel, hytter i stedet for helårsboliger. Regler kan endre slikt fort.

- I verdensarvfjordene på Vestlandet har passasjerskip under 10 000 bruttotonn måttet seile uten utslipp siden 1. januar 2026. Større skip har fått tid til 2032.
- Fra 2027 kan kommuner som er særlig hardt belastet av turisme, få ta et **besøksbidrag** av dem som overnatter eller kommer med cruiseskip. Pengene skal gå til ting som toaletter, stier og parkering.

Begge deler er omstridt. Havna trenger skipene. Naboen vil ha ren luft. Den som driver pensjonatet, er redd for prisen.

### Butikken og nettbutikken

I handelen er det *vareflyten* som teller mest: det som produseres, fraktes, returneres og kastes. En pakke som blir hentet på vei hjem fra jobb, gir lite utslipp. En gratis retur er en annen sak.`,
    { eks: "En nettbutikk sender 5000 pakker i måneden. 40 prosent kommer i retur. Hver sending gir 0,5 kg CO₂ én vei. Hva sparer den på å få returene ned til 25 prosent med en bedre størrelsesguide?", los: ["Returer før: $5000\\cdot0{,}40=2000$. Etter: $5000\\cdot0{,}25=1250$.", "Færre returer: $2000-1250=750$ i måneden.", "Spart: $750\\cdot0{,}5=375$ kg CO₂ i måneden, eller 4500 kg i året.", "I tillegg sparer butikken frakt, arbeidstid og varer som ikke kan selges som nye. *(Tallene er laget for boka.)*"] },
    { tab: [["Problem", "Tiltak som virker"], ["halvtom varebil hver dag", "full bil annenhver dag"], ["varer går ut på dato", "eldst fremst, lavere pris i tide"], ["tre esker utenpå hverandre", "krav til leverandøren"], ["gratis retur av alt", "god størrelsesguide, rådgivning"], ["kø til utsikten", "buss fra parkering lenger nede"]] },
    `### Slik drøfter du

Å **drøfte** er mer enn å være enig og uenig. Finn dem som blir berørt. Gi hver av dem sitt beste argument. Skill mellom det som kan sjekkes, og det som er verdier. Si så hva du mener, og hva som veide tyngst.`,
    { eks: "Bør en bygd med 900 innbyggere ta imot store cruiseskip?", navn: "Mønstersvar: en kort drøfting", los: ["**For:** Guidene, kafeen og bussfirmaet lever av det. Uten sommerens inntekter kan butikken måtte stenge om vinteren.", "**Mot:** Et skip med 3000 passasjerer gir tre–fire ganger så mange folk som bygda har innbyggere, på noen få timer. Stien og toalettene er ikke bygget for det. Skipet slipper ut klimagasser, og mange passasjerer spiser om bord.", "**Fakta vi mangler:** Hvor mye legger hver passasjer igjen? Det kan kommunen måle.", "**Standpunkt:** Ja, men med tak på ett skip om dagen, landstrøm og besøksbidrag. Jeg legger mest vekt på at folk skal kunne bo der hele året. *(Bygda er tenkt.)*"] },
    { snakk: "Skal nettbutikker få lov til å tilby gratis retur? Fordel rollene: kunden som bor langt fra byen, butikkeieren på hjørnet, lagerarbeideren og sjåføren. Finn ut hva dere kan bli enige om." }
  ], oppg: [
    { grad: 1, sp: "Hvilken reise gir minst utslipp per person per kilometer?\na) bensinbil alene\nb) fly\nc) ekspressbuss\nd) tog på strøm", svar: "d) tog på strøm" },
    { grad: 2, sp: "Regn ut utslippet for én person på en reise på 500 km med tog, buss og bil alene.", svar: "Tog: 5 · 500 = 2500 g = 2,5 kg.\nBuss: 30 · 500 = 15 000 g = 15 kg.\nBil alene: 170 · 500 = 85 000 g = 85 kg." },
    { grad: 3, sp: "Fire venner kjører 500 km i en bensinbil som slipper ut 170 g per kilometer. Er det bedre enn buss (30 g per person per kilometer)?", svar: "Bilen: 170 · 500 = 85 000 g = 85 kg. Delt på fire: 21,25 kg hver.\nBuss: 15 kg hver.\nBussen er best, men forskjellen er mye mindre enn når man kjører alene." },
    { grad: 4, sp: "Et hotell reklamerer med «grønn helg»: gjestene får bambustannbørste, og flyplassen ligger 20 minutter unna. Forklar hva som mangler, og foreslå to tiltak som betyr mer.", svar: "Tannbørsten er noen få gram plast. En flytur på 800 km gir 160 · 800 = 128 000 g = 128 kg per person, én vei. Reklamen viser fram noe lite og tier om det store.\nBedre: rabatt for dem som kommer med tog eller buss, lengre opphold (én reise fordeles på flere netter), hente gjestene på stasjonen, mindre matsvinn på frokostbufeen." },
    { grad: 5, sp: "«Vi bør slutte å invitere turister til Norge. Det er det beste for klimaet.» Drøft påstanden på omtrent 150 ord.", svar: "Et godt svar har med:\nFor: Reisen er den største delen av utslippet, og lange flyreiser kan ikke gjøres utslippsfrie med det første. Slitasjen på noen steder er stor.\nMot: Mange bygder lever av reiseliv. Reiser folk et annet sted i stedet, blir ikke utslippet borte. Gjester fra naboland kan komme med tog, buss og ferge.\nMellomløsninger: Markedsfør mot land i nærheten, få folk til å bli lenger og komme utenom sommeren, ta besøksbidrag, still krav til skip.\nStandpunkt med begrunnelse, og et skille mellom det som kan regnes ut (utslipp per reise), og det som er verdier (hva levende bygder er verdt)." }
  ] },

  { navn: "Test deg selv", km: "KM13896 KM13940 KM13953 KM13954", inn: [
    `### Stauren til Emil

Emil spurte 120 personer som hadde meldt interesse. 60 ville ta buss, 40 ville kjøre bil, og 20 ville gå eller sykle. Busselskapet kan stille med tre busser med 50 plasser.`,
    { f: bussene(), t: "Regnestykket til Emil på én linje." },
    { eks: "Hvor mange gjester kan det komme før bussene er fulle?", los: ["Bussene tar $3\\cdot50=150$ personer.", "Andelen som vil ta buss: $\\dfrac{60}{120}=0{,}5$, altså halvparten.", "Da er de 150 på bussene halvparten av alle: $150:0{,}5=300$ gjester."], navn: "Tallet på døra: bussene" },
    { f: staurer(3), t: "Emil skriver «300 gjester». Det er lavest så langt." },
    `Hva hvis undersøkelsen bommer? 120 svar er ikke alle, og folk ombestemmer seg når det regner. Emil prøver å skru litt på tallet:

- Vil 40 prosent ta buss, holder bussene til $150:0{,}4=375$ gjester.
- Vil 60 prosent ta buss, holder de bare til $150:0{,}6=250$.

Ti prosentpoeng feil i den ene retningen koster femti gjester. Å prøve et svar slik, ved å endre forutsetningen og se hvor mye resultatet flytter seg, heter en **følsomhetsanalyse**. Ordet er stort. Arbeidet er to regnestykker til.

Han kunne latt bussene kjøre to turer. Da doblet han antallet plasser, men turen tar 50 minutter hver vei med på- og avstigning, og siste pulje ville komme etter at bandet hadde begynt. Han skriver det på stauren likevel, i parentes: *(to turer = 600, men ikke hvis alle vil hjem klokka elleve)*.

### Presentasjonen til Ivar

Rektor vil vite hvorfor skolen skal bruke 1400 kroner på en teller når noen kan stå i døra med blokk og blyant. Ivar får tre minutter. Slik åpner han:`,
    { eks: "«Problemet er at 300 personer går ut og inn flere ganger i løpet av en kveld. …»", navn: "Mønstersvar: legge fram en teknologi", los: ["**Problemet:** «En vakt med blokk klarer å telle inn, eller ut, men ikke begge deler når det er kø.»", "**Slik virker det:** «To lysstråler i døråpningen. Brytes A før B, kommer noen inn. Motsatt vei er det ut. Datamaskinen legger til eller trekker fra.»", "**Slik vet jeg at det virker:** «Jeg testet den med 50 passeringer. Den fikk med 47. Med smalere åpning fikk den med 50 av 50.»", "**Svakheten:** «Den kan ikke se forskjell på et menneske og en hund. Og mister den strømmen, glemmer den tallet. Derfor skriver en vakt det ned hvert kvarter.»", "**Vurderingen:** «Den lagrer ingen bilder, så ingen blir overvåket. Delene kan skrus fra hverandre og brukes i faget vårt neste år.»"] },
    `Rektor sier ja. Det som avgjorde saken, sier hun etterpå, var ikke at telleren virket. Det var at Ivar visste når den *ikke* gjorde det.

### Blomstene til Linnea

En låve i november er brun. Linnea har fått 3000 kroner til pynt og tre forslag på bordet:

- **Roser** til hele beløpet. De er flotte, men flys inn og er ferdige på søndag.
- **Kunstige blomster** av plast. De kan brukes igjen, hvis noen tar vare på dem. Regnestykket fra skålene gjelder: Hvor mange ganger blir de *egentlig* brukt?
- **Rognebær, einer, halm og tørkede blomster** fra gården. De er gratis, kortreist og blir jord igjen etterpå.

Hun heller mot det siste. Så stopper hun ved ordet *halm*. Tørr halm tar fyr av en gnist, og låven skal ha 300 mennesker og strøm til scenelys. Da hjelper det ikke hvor bærekraftig den er.

Løsningen blir rognebær og einer i bøtter med vann, vekk fra lamper og rømningsveier, og ull i stedet for halm. Ull er vanskelig å tenne og slokker gjerne av seg selv. Yusuf får beskjed om hvor bøttene står, så ingen kabel ender i dem.

Tre tusen kroner ble til fire hundre. Resten går til hørselsvern.

Se hva hun gjorde: Hun sammenlignet livsløp, og så spurte hun hva som kan gå galt. Bærekraft og sikkerhet hører sammen, for et tiltak som skader noen, er ikke bærekraftig.

### Blandede oppgaver`,
    { regel: "- Er det noe som måler og svarer? Tegn sløyfa.\n- Er det en miljøpåstand? Spør *sammenlignet med hva*.\n- Er det to produkter? Finn samme nytte, og sett uttrykkene lik hverandre.\n- Er det en reise? Gram per kilometer ganger kilometer, delt på dem som sitter i bilen.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hva er de tre sidene av bærekraft?", svar: "Natur og klima, folk (det sosiale) og økonomi." },
    { grad: 2, sp: "To busser med 45 plasser kjører til en messe. En tredel av gjestene tar buss. Hvor mange gjester kan det komme før bussene er fulle?", svar: "2 · 45 = 90 plasser. En tredel av gjestene er 90, så alle er 90 · 3 = 270." },
    { grad: 3, sp: "En termos gir 2400 g CO₂ når den lages, og 5 g per vask. En kaffekopp av papp gir 20 g. Når er termosen best?", svar: "20n = 2400 + 5n\n15n = 2400\nn = 160.\nEtter 160 kopper er de like. Fra kopp 161 er termosen best. Med en kopp på hver av 190 skoledager er det gjort på under ett skoleår." },
    { grad: 3, sp: "Hvorfor kan samme hårføner ha svært ulikt klimautslipp i to land?", svar: "Fordi det meste av utslippet kommer fra strømmen den bruker. Vannkraft gir omtrent 11 g per kWh, kullkraft omtrent 1000 g." },
    { grad: 4, sp: "Et lager vil bytte ut plukkere med roboter. Roboten koster 900 000 kr og sparer 300 000 kr i året. Vurder forslaget etter natur, folk og økonomi. Hva ville du spurt om før du bestemte deg?", svar: "Økonomi: Tilbakebetalingstid 900 000 : 300 000 = 3 år. Det ser bra ut.\nFolk: Færre tunge løft og mindre gåing, men noen kan miste jobben. De som blir, får andre oppgaver.\nNatur: Roboten må produseres og bruker strøm. Den kan plukke riktigere, så færre varer sendes feil.\nSpørsmål: Hvor lenge varer den, og hvem reparerer den? Hva skjer når den stopper en fredag i desember? Får de som jobber der, opplæring til nye oppgaver? Har noen spurt dem?" },
    { grad: 5, sp: "Velg enten en festival, et idrettsarrangement eller en skoletur. Lag en plan med fire tiltak som gir minst mulig belastning. Ranger dem etter hvor mye du tror de betyr, og begrunn rekkefølgen med tall der du kan.", svar: "Et godt svar har reisen høyt på lista, for den er som regel størst. Eksempel for en skoletur med 60 elever, 200 km tur-retur:\n1. Buss i stedet for private biler: bil med to i hver gir 85 g per person per km, buss 30. 60 · 200 · 55 = 660 000 g = 660 kg spart.\n2. Vegetarisk lunsj i stedet for 100 g storfe: 60 · 0,1 · 99 ≈ 594 kg med verdenssnittet, mindre med norsk kjøtt.\n3. Påmelding til maten, så det ikke kastes.\n4. Låne utstyr i stedet for å kjøpe.\nRangeringen bør begrunnes, og svaret bør si hvor usikre tallene er." }
  ] }
  ],
  sam: [
    "En sensor måler, en styring bestemmer, en utfører gjør noe, og så måles det på nytt. Det er en reguleringssløyfe.",
    "Tilbakebetalingstid er prisen delt på det du sparer i året.",
    "Bærekraft har tre sider: natur, folk og økonomi. Best er å unngå avfall, så ombruk og reparasjon, så gjenvinning.",
    "Påstander i reklame skal kunne dokumenteres. Vage ord uten sammenligning er et tegn på grønnvasking.",
    "Finn fasen i livsløpet som belaster mest, og sett inn tiltaket der. Sammenlign alltid samme nytte.",
    "En reise er gram per kilometer ganger antall kilometer, delt på dem som sitter i bilen."
  ],
  samf: kortfire()
}
]];
}
