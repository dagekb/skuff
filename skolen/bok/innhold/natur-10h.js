/* Naturfag 10, kapittel 8: teknologi. Værstasjonen på Surtsey (nr. 6012, siden 2009) måler hvert tiende minutt og sender i sanntid; tallene er fra islandske Veðurstofa og artikkelen om været 2020–2024.
   Alle programmene er kjørt i Python 3 (sender og mottaker mot en etterlignet micro:bit). Kolonimodellen: 100 mulige arter, inn 0,006 før 1985 og 0,035 etter, ut 0,01. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, LILLA, BRUN, LAVA, HAV, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, diagram, soylediagram } = BOKER["natur-10"].v;
const LEV = [[1975, 13], [1985, 11], [1990, 23], [1995, 35], [2000, 47], [2005, 50], [2007, 64], [2013, 59], [2015, 64], [2021, 66]];
const buer = (x, y, f, v) => G(x, y, 1, seri(3, i => strek(`M${10 + i * 11} ${-8 - i * 7}A${14 + i * 12} ${14 + i * 12} 0 0 1 ${10 + i * 11} ${8 + i * 7}`, f || ROD, 3)), v || 0);
const reise = () => fig(640, 250, `<rect width="640" height="250" rx="6" fill="#dcebf2"/>` + P("M0 196H640V244Q640 250 634 250H6Q0 250 0 244Z", "#8fb7cc", 0) + P("M6 198C40 168 84 158 128 166C168 172 190 186 206 198Z", LAVA, 2.4) + strek("M108 164V92", S, 4) + strek("M96 98H120", S, 2.8) + C(96, 94, 4.5, "#c4402f", 1.6) + C(120, 94, 4.5, "#c4402f", 1.6) + buer(118, 118) + P("M382 198C410 150 452 132 486 136C530 140 566 170 590 198Z", "#8aa77a", 2.4) + strek("M474 136V76M464 136L474 84L484 136", S, 3) + G(462, 92, 1, "<g transform=\"scale(-1 1)\">" + seri(3, i => strek(`M${10 + i * 11} ${-8 - i * 7}A${14 + i * 12} ${14 + i * 12} 0 0 1 ${10 + i * 11} ${8 + i * 7}`, BLA, 2.4)) + "</g>") + strek("M150 106C230 78 330 72 440 88", S, 2, 'stroke-dasharray="7 7"') + strek("M486 100C540 74 574 80 594 98", S, 2, 'stroke-dasharray="7 7"') + R(582, 102, 34, 60, "#fff", 5, 2.4) + TX(599, 130, "22,6", { s: 14 }) + TX(599, 146, "°C", { s: 13 }) + TX(106, 224, "sensorer og sender", { s: 18 }) + TX(478, 224, "mottaker (forenklet)", { s: 18 }) + TX(296, 62, "18 km over åpent hav", { s: 17.5, v: 500 }), "En værstasjon på en lav øy sender radiobølger over havet til en mast på naboøya, og derfra går målingen til en telefon", 600);
const sikt = () => fig(640, 230, P("M0 150Q320 92 640 150V226H0Z", "#8fb7cc", 2.4) + strek("M70 138V74", S, 5) + strek("M572 138V106", S, 5) + C(70, 70, 6, ROD, 2) + C(572, 102, 6, BLA, 2) + strek("M70 70L350 121", ROD, 2.6, 'stroke-dasharray="8 6"') + strek("M350 121L620 170", ROD, 1.6, 'stroke-dasharray="4 6" opacity=".5"') + TX(84, 62, "høy antenne", { s: 18, a: "start" }) + TX(556, 92, "ser den ikke", { s: 18 }) + TX(350, 106, "horisonten", { s: 17.5 }) + TX(320, 200, "jordas krumning (sterkt overdrevet)", { s: 17, v: 500 }), "Fra en høy antenne går en rett linje til den treffer horisonten på det krumme havet. En mast lenger borte ligger under linjen", 580);
const rutenett = () => { const B = ["1011", "0110", "1001", "1101"].map(r => [...r].map(Number)), rp = B.map(r => r.reduce((a, b) => a + b) % 2), kp = [0, 1, 2, 3].map(j => B.reduce((a, r) => a + r[j], 0) % 2), v = B.map(r => r.slice()); v[2][1] ^= 1; const nett = (x0, D, feil) => seri(4, i => seri(4, j => R(x0 + j * 40, 34 + i * 40, 36, 36, feil && i === 2 && j === 1 ? "#f3b3a6" : "#fff", 3, feil && i === 2 && j === 1 ? 3 : 1.8) + TX(x0 + j * 40 + 18, 59 + i * 40, String(D[i][j]), { s: 19 })) + R(x0 + 172, 34 + i * 40, 36, 36, feil && i === 2 ? "#f3d3c8" : "#dbe8f5", 3, 1.8) + TX(x0 + 190, 59 + i * 40, String(rp[i]), { s: 19, f: feil && i === 2 ? ROD : BLA })) + seri(4, j => R(x0 + j * 40, 206, 36, 36, feil && j === 1 ? "#f3d3c8" : "#dbe8f5", 3, 1.8) + TX(x0 + j * 40 + 18, 231, String(kp[j]), { s: 19, f: feil && j === 1 ? ROD : BLA }));
  return fig(560, 252, TX(94, 22, "sendt", { s: 18 }) + nett(14, B) + pil(240, 114, 300, 114, S, 3) + TX(270, 100, "støy", { s: 17 }) + TX(400, 22, "mottatt", { s: 18 }) + nett(320, v, 1), "To rutenett med fire ganger fire bit og en kontrollbit for hver rad og kolonne. I det mottatte stemmer ikke rad 3 og kolonne 2", 540); };
const batteri = () => { const sol = [.1, .6, 1.8, 3.5, 4.9, 5.3, 5, 3.7, 2.2, .9, .2, .05], k = bruk => { let b = 1000; const p = [[0, 1000]]; [6, 7, 8, 9, 10, 11, 0, 1, 2].forEach((m, i) => { for (let d = 1; d <= 30; d++) { b = Math.max(0, Math.min(1000, b + 30 * sol[m] - bruk)); if (d % 10 === 0) p.push([i + d / 30, b]); } }); return p; }; return diagram({ x: [0, 9, 1], y: [0, 1000, 250], xt: v => ["jul", "aug", "sep", "okt", "nov", "des", "jan", "feb", "mar", ""][v], xn: "starten av måneden", yn: "energi i batteriet (Wh)", b: 490, h: 290, L: 50, serier: [{ p: k(12), f: BLA, punkt: false, glatt: false, navn: "bare sensorer", sted: [5.1, 860], a: "start" }, { p: k(48), f: ROD, punkt: false, glatt: false, navn: "også kamera", sted: [3.05, 180], a: "end" }], alt: "Batteriet med bare sensorer faller fra 1000 til omtrent 235 wattimer i slutten av januar og stiger igjen. Med kamera er det tomt tidlig i november og kommer ikke opp igjen før i mars" }); };
/* ---------- Sammendraget: hvert ledd kan svikte ---------- */
const svikt = () => { const kort = (i, y, h, t, f, k = S, b = 2) => R(i * 132, y, 106, h, f, 8, b, k) + TX(i * 132 + 53, y + h / 2 + 6 - (t.split("\n").length - 1) * 10.5, t, { s: 16.5 }), ledd = ["måle", "kode", "sende", "motta", "bestemme"], F5 = ["#e3eed3", "#dbe8f5", "#fdf0c8", "#e4e0f2", "#f3d3c8"];
  const ikon = [strek("M53 82V26M34 34H72", S, 4) + C(32, 28, 6, "#c4402f", 2) + C(74, 28, 6, "#c4402f", 2) + R(44, 52, 18, 20, "#fff", 2, 2), TX(185, 48, "1 0 1", { s: 24 }) + TX(185, 76, "0 1 1", { s: 24 }), strek("M300 82V34", S, 4) + C(300, 30, 5, ROD, 1.8) + buer(306, 32), strek("M446 82L434 82L449 26L464 82L452 82M439 62H459", S, 3) + buer(438, 34, BLA, 180), R(556, 24, 50, 56, "#fff", 5, 2.6) + TX(581, 60, "22,6", { s: 18 })].join("");
  return fig(634, 344, ikon + ledd.map((t, i) => kort(i, 92, 46, t, F5[i]) + (i ? pil(i * 132 - 24, 115, i * 132 - 3, 115, S, 2.8) : "")).join("") + TX(0, 168, "Dette kan svikte:", { s: 17, a: "start" }) + ["salt på\nsensoren", "for grove\ntrinn", "jorda er\ni veien", "en bit er\nsnudd", "det blir\nstille"].map((t, i) => kort(i, 178, 58, t, "#fdf3ef", ROD)).join("") + TX(0, 266, "Dette hjelper:", { s: 17, a: "start" }) + ["prøv mot\nkjent svar", "flere bit", "høyere\nantenne", "kontroll-\nbit", "vis et\n«?»"].map((t, i) => kort(i, 276, 58, t, "#eff6ea", GRONN)).join(""), "Fem ledd med piler: måle, kode, sende, motta, bestemme. Under hvert ledd står det hva som kan svikte, og hva som hjelper: salt på sensoren og prøving mot kjent svar, for grove trinn og flere bit, jorda i veien og høyere antenne, en snudd bit og kontrollbit, stillhet og et spørsmålstegn", 600); };
Object.assign(BOKER["natur-10"].v, { batteri });
/* --- programmene --- */
const mod = (i1, i2, slutt) => { const p = []; let n = 0; for (let a = 1965; a <= 2025; a++) { n += (a < 1985 ? i1 : i2) * (100 - n) - .01 * n; if ((a - 1965) % 4 === 0) p.push([a, n]); } return p; };
const modell = o => diagram({ x: [1965, 2025, 10], y: [0, 80, 20], xt: v => String(v), xn: "år", yn: "levende plantearter", b: 490, h: 290, L: 40, serier: [{ p: mod(.02, .02), f: o ? GRA : ORANSJE, punkt: false, stiplet: o, navn: "modell 1", sted: [1983, o ? 44 : 41] }, ...(o ? [{ p: mod(.006, .035), f: BLA, punkt: false, navn: "modell 2", sted: [1999, 27] }] : []), { p: LEV, f: GRONN, linje: false, navn: "talt på øya", sted: [2012, 74] }], alt: o ? "Modell 2 er lav til 1985, stiger så fort og følger punktene som er talt på øya" : "Modell 1 stiger jevnt fra starten og ligger langt over de talte punktene i 1975 og 1985" });
const tusen = () => soylediagram([["54–59", 58, "#9ec3e0"], ["60–63", 146, "#9ec3e0"], ["64–67", 287, "#5b8fc4"], ["68–71", 312, "#5b8fc4"], ["72–75", 165, "#9ec3e0"], ["76–83", 32, "#9ec3e0"]], { yn: "antall av 1000 kjøringer", xn: "plantearter i 2025", b: 520, h: 270, alt: "Fordelingen av 1000 kjøringer. De fleste gir mellom 60 og 75 arter i 2025, og ingen gir under 54 eller over 83" });
const VIND = [[0, 9.3], [.67, 9.6], [1.33, 10.1], [2, 8.9], [2.67, 7.8], [3.33, 9.6], [4, 9.3], [4.67, 8.3], [5.33, 8.5], [6, 8.3], [6.67, 10], [7.33, 8.3], [8, 8.2], [8.67, 10.5], [9.33, 11], [10, 12.5], [10.67, 13.6], [11.33, 16], [12, 21.5], [12.67, 24.7]], VIND2 = [[16.67, 29.8], [17.33, 24.8], [18, 19.4], [18.67, 17.6], [19.33, 14.2], [20, 11], [20.67, 11.8], [21.33, 9.7], [22, 9.1], [22.67, 10.3], [23.33, 8.1]];
const hull = () => diagram({ x: [0, 24, 4], y: [0, 40, 10], xn: "klokka", yn: "vind (m/s)", b: 480, h: 280, L: 38, soner: [[13.2, 16.4, "#c9b3a0", ""]], serier: [{ p: VIND, f: BLA, punkt: false }, { p: VIND2, f: BLA, punkt: false }], ekstra: (X, Y) => TX(X(14.8), Y(18), "ingen\ndata", { s: 16.5 }) + TX(X(14.8), Y(33), "?", { s: 26 }), alt: "Vinden ligger rundt 9 meter i sekundet til klokka 9, stiger bratt til 25 klokka 13, mangler til halv fem, er så 30 og faller til 10" });
const fugletelling = () => { const r = terning(12), f = [[70, 60], [118, 92], [176, 52], [214, 118], [96, 142], [158, 150], [248, 72], [262, 146]], fugl = (x, y) => G(x, y, .8, E(0, 0, 17, 10, "#fff", 2) + C(15, -7, 6.5, "#fff", 2) + P("M21 -8L30 -6L21 -4Z", "#eeb43a", 1.2) + P("M-15 -4C-8 -9 4 -7 8 0C0 6 -10 4 -15 -4Z", "#8a93a0", 1.2)), stein = (x, y) => E(x, y, 15, 9, "#eceae4", 2); return fig(600, 214, R(10, 10, 300, 190, "#7f9a5c", 5, 2) + f.map(([x, y]) => fugl(x, y)).join("") + stein(290, 40) + stein(38, 176) + f.filter((_, i) => i !== 4).map(([x, y]) => R(x - 22, y - 20, 46, 32, "none", 2, 2.6, ROD)).join("") + R(268, 24, 44, 32, "none", 2, 2.6, ROD) + [["8 måker på bildet"], ["7 funnet av programmet"], ["1 oversett"], ["1 stein talt som måke"]].map(([t], i) => TX(334, 56 + i * 36, t, { s: 18, a: "start" })).join(""), "Et bilde ovenfra av åtte måker og to steiner. Programmet har satt ramme rundt sju av måkene og én stein", 580); };
BOKER["natur-10"].mer = [...(BOKER["natur-10"].mer || []), () => [
{ navn: "Teknologi", f: reise(), laer: [
    "forklare hvert ledd i et system med sender og mottaker, og regne på bølgelengde, datamengde og energi",
    "planlegge, bygge og teste et slikt system, også for når noe svikter",
    "skrive og endre programmer som modellerer naturen, og sammenligne dem med målinger",
    "vurdere data med hull og feil, og hva et program ikke kan vite"
  ], inn: [
    `14. juli 2025 ble det 22,6 grader på Surtsey, det varmeste som er målt der. Det var trolig ingen på øya. Likevel vet vi tallet, for stasjonen sendte det hjem av seg selv.

Stasjonen har stått der siden 2009. Den måler hvert tiende minutt, i sol og i orkan, og noen ser til den omtrent én gang i året. Ryker en kabel i oktober, er den røket til juli. Så hvordan bygger du noe som skal si sant om verden, helt alene, uten at noen passer på? Og hva gjør du med tallene når de kommer?`
  ], del: [
  { navn: "Fra sensor til svar", ferd: ["nf10-signalteknologi"], antall: [1, 1, 0, 1, 0], inn: [
    `Alle slike systemer er kjeder. Du kjenner leddene fra åttende. Her er de med spørsmålet hvert ledd må tåle.`,
    { tab: [["Ledd", "Gjør", "Spør"], ["**sensor**", "gjør noe i naturen om til en spenning", "Hvor nøyaktig? Tåler den salt?"], ["**koder**", "gjør spenningen til 0 og 1", "Hvor mange trinn?"], ["**sender**", "lager en bølge", "Når den fram?"], ["**mottaker**", "tar imot og sjekker", "Er meldingen hel?"], ["**program**", "lagrer og bestemmer", "Hva hvis det blir stille?"]] },
    `### Trinn på en trapp

En temperatur er **analog**: Den kan være hva som helst. En datamaskin trenger trinn. Med 8 bit har du $2^8=256$ trinn å fordele på.`,
    { f: F.bilde("digital", { navn: true, anim: false }), t: "Målingen blir tatt med jevne mellomrom og rundet av til nærmeste trinn." },
    { eks: "En sensor skal måle fra −40 til 40 °C. Hvor fint kan den måle med 8 bit? Med 10?", los: ["8 bit: 256 trinn, altså 255 mellomrom. $\\frac{80}{255}\\approx0,31$ °C.", "10 bit: 1024 trinn. $\\frac{80}{1023}\\approx0,08$ °C.", "**Hva trengs?** Et varsel om frost klarer seg med 0,3. En serie som skal vise at klimaet endrer seg 0,02 grader i året, gjør ikke det uten mange målinger.", "**Merk:** Små trinn er ikke det samme som riktig svar. En sensor i solsteiken måler feil med mange desimaler."] },
    `### Bølgen

Trådløse signaler er **elektromagnetiske bølger**, i slekt med lys, og de går med lysfarten.`,
    { f: F.bilde("emspekter", { navn: true, anim: false }), t: "Radiobølgene har lengst bølgelengde." },
    { regel: "$$\\lambda=\\frac{v}{f}$$\n\nBølgelengden er farten delt på frekvensen. I luft er $v\\approx300\\,000\\,000$ m/s.\n\n**Lang bølge:** når langt og kommer rundt hindringer, men frakter lite.\n\n**Kort bølge:** frakter mye, men stoppes lett av vegger, fjell og regn.", navn: "Bølgelengden bestemmer mye" },
    `På 868 MHz, en frekvens som mange små sensorer bruker, er bølgen $\\frac{300\\,000\\,000}{868\\,000\\,000}\\approx0,35$ m. En antenne er gjerne en fjerdedel av det, altså åtte–ni centimeter. Nå vet du hvorfor stumpen på en ruter er så lang som den er.

Så korte bølger går nesten rett fram. Da er det jorda selv som er i veien.`,
    { f: sikt(), t: "Tommelfingerregel for åpent hav: horisonten ligger $3,6\\cdot\\sqrt{h}$ km unna når antennen står $h$ meter over havet." },
    `Toppen av Surtsey er 155 meter over havet. Horisonten er da $3,6\\cdot\\sqrt{155}\\approx45$ km unna. Til Heimaey er det 18. Det er fri sikt.

### Støyen

På veien kan en bit bli snudd. Mottakeren må merke det. Den enkleste måten er en **kontrollbit**: Senderen legger til en 0 eller 1 så antall enere blir et partall. Er det et oddetall når meldingen kommer fram, har noe gått galt.

Én kontrollbit sier *at* det er feil. Med flere kan mottakeren finne ut *hvor*.`,
    { f: rutenett(), t: "Hver rad og hver kolonne har sin kontrollbit (blå). Feilen ligger der den røde raden og den røde kolonnen møtes." },
    `Da trenger den ikke spørre om igjen. Den kan bare snu biten tilbake. Slik får Voyager 1 beskjeder hjem fra ett lysdøgn unna, der en ny forespørsel ville tatt to døgn. Det samme prinsippet gjør at en ripet QR-kode virker.

### Hvem lytter?

Radiobølger går i alle retninger, og hvem som helst med en mottaker kan fange dem. Derfor blir meldinger **kryptert** med en nøkkel. Julius Cæsar flyttet hver bokstav noen plasser. Med norsk alfabet finnes det 28 slike nøkler, og en tålmodig motstander prøver alle på et kvarter. En vanlig nøkkel i dag har 128 bit: $2^{128}\\approx3,4\\cdot10^{38}$ muligheter. Å prøve alle er ikke vanskelig. Det er bare ikke tid.`,
    { tab: [["Teknologi", "Når", "Data", "Strøm"], ["Blåtann", "ca. 10 m", "middels", "lite"], ["trådløst nett", "ca. 50 m", "mye", "mye"], ["LoRa", "flere km", "svært lite", "svært lite"], ["mobilnett", "der det er dekning", "mye", "mye"], ["satellitt", "overalt med fri himmel", "lite til mye", "middels til mye"]], t: "Rekkevidde, data og strøm. Du får sjelden det beste av alle tre." },
    `En temperatur er to byte. Åtte målinger hvert tiende minutt blir $8\\cdot2\\cdot144=2304$ byte i døgnet. Et bilde fra et webkamera kan være 200 000 byte. Ett eneste bilde er altså like mye som 87 døgn med vær. Ikke rart at kameraet er det første som slås av når strømmen er knapp.`
  ], oppg: [
    { grad: 1, sp: "Hvilket ledd er det?\na) et termometer som gir en spenning\nb) en app som varsler når det er under 3 °C\nc) en antenne på taket av skolen som fanger opp målingene", svar: "a) sensor\nb) program\nc) mottaker" },
    { grad: 2, sp: "En fil er 60 MB. Nettet gir 40 Mbit i sekundet. Hvor lang tid tar det å sende den?", svar: "60 MB · 8 = 480 Mbit. 480 : 40 = 12 sekunder." },
    { grad: 3, sp: "Hvor lang er bølgen fra en ruter på 5 GHz? Hvorfor rekker den kortere gjennom huset enn en på 2,4 GHz, som har bølgelengde 12,5 cm?", svar: "300 000 000 : 5 000 000 000 = 0,06 m = 6 cm.\nKortere bølger blir lettere stoppet av vegger og møbler. Til gjengjeld kan det sendes mer data." },
    { grad: 4, sp: "Mottakeren får disse fire radene med kontrollbit til høyre: 1100|0, 0111|1, 1010|0, 0001|0. Kontrollbitene nederst er 0 1 0 0. Hver rad og kolonne, med kontrollbiten, skal ha et partall med enere. Finn feilen.", svar: "Rad 1: 2 enere, ok. Rad 2: 3 + 1 = 4, ok. Rad 3: 2, ok. Rad 4: 1 + 0 = 1, oddetall. Feilen er i rad 4.\nKolonne 1: 1 + 0 + 1 + 0 = 2, + 0 = 2, ok. Kolonne 2: 1 + 1 + 0 + 0 = 2, + 1 = 3, oddetall. Kolonne 3: 0 + 1 + 1 + 0 = 2, + 0, ok. Kolonne 4: 0 + 1 + 0 + 1 = 2, + 0, ok.\nBiten i rad 4, kolonne 2 er feil. Raden skal være 0101." },
    { grad: 5, sp: "En smartklokke sender puls og posisjon til et selskap i et annet land hvert minutt. Drøft hvem som kan ha nytte av dataene, hva som kan gå galt selv om alt er kryptert, og hvilke tre krav du ville stilt til selskapet.", svar: "Nytte: deg selv, legen din, forskere, og selskapet, som kan selge tjenester eller reklame.\nKryptering beskytter meldingen *på veien*. Selskapet kan fortsatt lese den når den er framme. Data kan lekke, selges videre eller kreves utlevert. Posisjon sammen med klokkeslett viser hvor du bor og sover, også uten navn.\nKrav, for eksempel: samle bare det som trengs, slette etter en fast tid, og la brukeren se, hente ut og slette alt. Dessuten at andre bruk krever nytt samtykke." }
  ] },
  { navn: "Bygg noe som sier fra", antall: [0, 0, 0, 0, 0], inn: [
    `Å forstå et system er ikke det samme som å lage et. Her er en framgangsmåte som ingeniører bruker, uansett om det er en alarm i et drivhus eller en romsonde.`,
    { f: flytkort([["behov", "#fdf0c8"], ["krav", "#dbe8f5"], ["skisse", "#e4e0f2"], ["prøve", "#e3eed3"], ["test", "#f3d3c8"]], { alt: "Fem kort med piler: behov, krav, skisse, prøve, test", h: 60 }), t: "Etter testen går du tilbake. Hvor langt tilbake, kommer an på hva som gikk galt." },
    `**Behovet** sier hva som er problemet: «Tomatplantene dør hvis det blir for kaldt om natta.»

**Kravene** sier hva løsningen må klare, og de må kunne *måles*: «Varsle innen 5 minutter når det er under 3 °C. Virke i 14 døgn uten lading. Rekke 40 meter gjennom to vegger.» Et krav som «må være bra» kan ingen teste.

### Senderen og mottakeren

Her er systemet på to micro:biter, små kort med sensor og radio som mange skoler har. Det første programmet er senderen.`,
    { f: F.kode(["from microbit import *", "import radio", "radio.on()", "radio.config(group=7)", "while True:", "    radio.send(str(temperature()))", "    sleep(60000)"]), t: "Senderen: Mål, send, vent i 60 000 millisekunder. Gruppenummeret skiller deres kort fra naboens." },
    { f: F.kode(["from microbit import *", "import radio", "radio.on()", "radio.config(group=7)", "sist = running_time()", "while True:", "    melding = radio.receive()", "    if melding:", "        sist = running_time()", "        if int(melding) < 3:", "            display.show(\"!\")", "        else:", "            display.show(melding)", "    if running_time() - sist > 180000:", "        display.show(\"?\")", "    sleep(1000)"]), t: "Mottakeren. Se spesielt på de tre siste linjene før pausen." },
    `Hva gjør linjen med **180000**? Den er den viktigste i hele programmet. Uten den viser mottakeren «8» når det er åtte grader, og den viser også «8» når senderen har gått tom for strøm, falt i en bøtte eller blitt stjålet. Stillhet ligner på at alt er bra. Med den linjen betyr tre minutters stillhet et spørsmålstegn.`,
    { regel: "Et godt system sier fra når noe er galt med *verden*, og når noe er galt med *systemet*. De to beskjedene må være ulike.", navn: "Ikke stol på stillheten" },
    { eks: "Slik ble systemet testet. Senderen målte 8, 6, 4 og 2 grader, ett tall i minuttet. Så ble batteriet tatt ut. Hva viste mottakeren?", los: ["0 min: 8. Etter 1 min: 6. Etter 2 min: 4.", "Etter 3 min: **!**, for 2 er mindre enn 3.", "Senderen er stille. Etter 6 minutter har det gått mer enn 3 minutter siden siste melding: **?**", "**Er det godt nok?** Alarmen sto på i tre minutter og ble så til et spørsmålstegn. Den som kommer inn da, vet ikke at det *var* kaldt. En bedre utgave husker alarmen til noen kvitterer.", "**Dette er poenget med en test:** Den fant en feil ingen så i koden."] },
    `### Strømmen

På Surtsey er det nesten ikke sol fra november til februar. Et solcellepanel som er mer enn stort nok i juli, gir nesten ingenting i desember. Derfor må batteriet bære hele vinteren. Med tall laget for boka ser det slik ut:`,
    { f: batteri(), t: "Et batteri på 1000 Wh og et lite panel. Sensorene bruker 12 Wh i døgnet. Med kamera blir det 48." },
    `Den blå kurven er nede på omtrent 235 Wh i slutten av januar. Det holder, men en uvanlig mørk vinter eller et batteri som er blitt gammelt, kan velte det. Den røde er tom i begynnelsen av november. Løsningen er ikke nødvendigvis et større batteri. Det kan være å ta ett bilde i døgnet i stedet for hundre.`,
    { gjor: "Lag et system som sender en beskjed fra ett rom til et annet. Velg det dere har:\n\n**A) To micro:biter:** Bruk programmene over. Endre dem så de måler lys, bevegelse eller lyd.\n\n**B) Uten datamaskin:** En lommelykt, et speil og en egen kode med korte og lange blink. Finn på en kontrollbit.\n\n1. Skriv behovet og tre krav som kan måles.\n2. Tegn kjeden med alle leddene.\n3. Bygg det enkleste som *kan* virke. Prøv det.\n4. Prøv å ødelegge det: avstand, vegg, lukket dør, forstyrrelser, tomt batteri. Skriv ned når det svikter, og hvordan.\n5. Rett det viktigste, og test på nytt.\n\n**Rapporten:** Hvilke krav ble møtt? Hvilke ble det ikke? Hva ville du gjort med en uke til?", navn: "Bygg: Sender og mottaker" },
    `Et system kan også virke for godt. En sensor som teller elever i en gang, er nyttig for ventilasjonen. En som kjenner dem igjen, er noe annet. Spør derfor alltid ett spørsmål til når du skriver kravene: *Hva skal det ikke kunne?*`
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse er krav som kan testes?\na) Systemet skal være brukervennlig.\nb) Batteriet skal vare i minst 30 døgn.\nc) Meldingen skal komme fram innen 10 sekunder.", svar: "b og c. For a må du si hva brukervennlig betyr, for eksempel at ni av ti klarer å starte det uten hjelp." },
    { grad: 2, sp: "I programmet for mottakeren: Hva må endres for at den skal varsle ved under 10 grader, og for at den skal vente ti minutter før den viser spørsmålstegn?", svar: "Endre «int(melding) < 3» til «int(melding) < 10», og 180000 til 600000 (10 · 60 · 1000 millisekunder)." },
    { grad: 3, sp: "En sensor bruker 0,5 W hele tiden. Hvor stort batteri (i Wh) trengs for 120 døgn helt uten sol? Hvor mye trengs hvis den sover og bare er våken ett minutt i hver tiende?", svar: "0,5 W · 24 h · 120 = 1440 Wh.\nVåken 1/10 av tiden: omtrent 144 Wh, pluss litt for det den bruker mens den sover." },
    { grad: 4, sp: "En røykvarsler piper kort når batteriet begynner å bli tomt. Sammenlign med regelen «Ikke stol på stillheten». Finnes det en feil den *ikke* kan varsle om? Hvordan løser et sykehus det?", svar: "Pipet er en beskjed om systemet, ulik beskjeden om brann. Det følger regelen.\nEr batteriet helt tomt eller tatt ut, er den stille, og det ligner på at alt er bra. Sensoren kan også være dekket av støv.\nPå et sykehus er varslerne koblet til en sentral som spør hver av dem jevnlig. Svarer en ikke, blir *det* en alarm. I tillegg testes de etter en fast plan." }
  ] }
,
  { navn: "En øy på ti linjer", ferd: ["nf10-programmer"], antall: [1, 1, 1, 1, 1], inn: [
    `Kan vi lage Surtsey på nytt, bare i en datamaskin? Ikke steinene, men *spillet*: Planter kommer, og planter forsvinner. I niende brukte du programmer til å regne snitt og simulere en tur. Nå skal vi bygge en modell, se den ta feil og gjøre den bedre.

### Ideen

I 1967, det samme året som utbruddet sluttet, ga Robert MacArthur og Edward O. Wilson ut en bok om hvorfor store øyer har flere arter enn små. Kjernen er enkel. Hvert år kommer noen nye arter. Jo flere som alt er der, desto færre er det igjen som *kan* være nye. Hvert år dør noen ut. Jo flere som er der, desto flere *kan* dø ut. Før eller siden er de to like store.`,
    { regel: "**nye i året** = innvandring · (mulige arter − arter på øya)\n\n**borte i året** = utdøing · arter på øya\n\nNeste år: arter + nye − borte", navn: "Øymodellen" },
    `### Modell 1

Vi antar at 100 arter er i stand til å komme, at sjansen for hver er 2 prosent i året, og at 1 prosent av dem som er der, dør ut hvert år.`,
    { f: F.kode(["arter = 0", "for aar in range(1965, 2026):", "    nye = 0.02 * (100 - arter)", "    borte = 0.01 * arter", "    arter = arter + nye - borte", "    if aar % 20 == 5:", "        print(aar, round(arter))"], { ut: ["1965 2", "1985 32", "2005 48", "2025 56"] }), t: "aar % 20 er resten når årstallet deles på 20. Slik skrives bare hvert tjuende år ut." },
    { eks: "Regn ut de to første årene for hånd, og sjekk programmet.", los: ["1965: arter er 0. Nye: $0,02\\cdot100=2$. Borte: 0. Arter blir 2. Programmet skrev 2.", "1966: nye: $0,02\\cdot98=1,96$. Borte: $0,01\\cdot2=0,02$. Arter blir $2+1,96-0,02=3,94$.", "**Hvorfor gjøre dette?** Et program som kjører uten feilmelding, kan likevel regne feil. To runder for hånd avslører det meste."] },
    `Så kommer det viktige: Vi legger modellen over de ekte tallene.`,
    { f: modell(0), t: "Punktene er arter som faktisk levde på øya da de ble talt." },
    `Den treffer omtrent ved 2005, men i 1985 sier den 32, og forskerne talte 11. Det er ikke litt feil. Formen er feil. Øya sto nesten stille i ti år, og så skjøt det fart.

Her er det fristende å skru på tallene til kurven passer bedre. Prøv gjerne. Du får den aldri riktig, for modellen antar at sjansen for å komme er *den samme hvert år*. Når formen er feil, er det ikke et tall som er feil. Det er en tanke.

### Modell 2

Hva skjedde i midten av 1980-årene? Måkene begynte å hekke i flokk. De bar med seg frø, og de gjødslet. Vi lar innvandringen få ett tall før 1985 og et annet etter.`,
    { f: F.kode(["arter = 0", "for aar in range(1965, 2026):", "    if aar < 1985:", "        inn = 0.006", "    else:", "        inn = 0.035", "    arter = arter + inn * (100 - arter) - 0.01 * arter", "    if aar % 20 == 5:", "        print(aar, round(arter))"], { ut: ["1965 1", "1985 13", "2005 52", "2025 68"] }), t: "Fire nye linjer: en hypotese om måker, skrevet som kode." },
    { f: modell(1), t: "Modell 2 følger punktene. Talt: 11 i 1985, 50 i 2005 og 66 i 2021." },
    `Den passer mye bedre. Er det da *bevist* at det var måkene? Nei. Vi valgte tallene 0,006 og 0,035 fordi de passer, og en modell med flere tall å skru på, passer alltid bedre. Det som gjør oss tryggere, er det vi vet fra andre steder: frø i måkemøkk, nitrogen i jorda, og at de nye artene først dukket opp *inne i* kolonien.

En ærlig prøve er å bruke modellen på noe den ikke er stilt inn etter. For eksempel: Hva sier den om 2050, og hva teller de da?

### Modell 3: med terning

I virkeligheten kommer det ikke 0,6 arter på et år. Det kommer én, eller ingen. **random.random()** gir et tilfeldig tall mellom 0 og 1, og er tallet mindre enn sjansen, skjer det.`,
    { f: F.kode(["import random", "arter = 0", "for aar in range(1965, 2026):", "    if aar < 1985:", "        inn = 0.006", "    else:", "        inn = 0.035", "    for i in range(100 - arter):", "        if random.random() < inn:", "            arter = arter + 1", "    for i in range(arter):", "        if random.random() < 0.01:", "            arter = arter - 1", "print(arter)"], { ut: ["69"] }), t: "Fem kjøringer på rad ga 69, 64, 68, 66 og 65." },
    { f: tusen(), t: "Programmet kjørt 1000 ganger. Hver kjøring er én mulig øy." },
    `Dette er noe virkeligheten ikke kan gi oss. Vi har bare én Surtsey. Kunne den fått 55 arter, eller 80? Ja, sier modellen, men ikke 30. Da vet vi at en forskjell på fem arter mellom to øyer kan være ren flaks, mens en forskjell på tretti trenger en forklaring.`,
    { gjor: "**A) Med datamaskin:** Skriv inn modell 2.\n1. Endre én ting om gangen og se hva som skjer: dobbelt så mange mulige arter, dobbel utdøing.\n2. La en katastrofe skje i 2030: halvparten av artene blir borte. Hvor lang tid tar det å komme tilbake?\n3. Lag en modell 4 med din egen hypotese.\n\n**B) Uten datamaskin:** Bruk to terninger og 20 brikker. En art kommer hvis du får sum 4 eller mindre, og en art på øya dør ut hvis du får sum 2. Spill 20 år for hver gruppe i klassen, og lag ett felles søylediagram.\n\n**Svar:** Hva kan du si etter én kjøring? Hva kan du si etter tjue?", navn: "Utforsk: Din egen øy" }
  ], oppg: [
    { grad: 1, sp: "Hva skriver programmet ut?", f: F.kode(["arter = 10", "for aar in range(3):", "    arter = arter + 2", "print(arter)"]), svar: "16. Løkka går tre ganger og legger til 2 hver gang." },
    { grad: 2, sp: "I modell 1: Hvor mange arter kommer det i året når det alt er 50 der? Hvor mange dør ut? Øker eller minker tallet?", svar: "Nye: 0,02 · (100 − 50) = 1. Borte: 0,01 · 50 = 0,5. Det øker med 0,5 i året." },
    { grad: 3, sp: "Hvor mange arter ender modell 1 på hvis den får gå uendelig lenge? (Hint: Da er nye og borte like store.)", svar: "0,02 · (100 − n) = 0,01 · n\n2 − 0,02n = 0,01n\n2 = 0,03n\nn ≈ 67\nØya ender på omtrent 67 arter, selv om 100 kan komme." },
    { grad: 4, sp: "Programmet skal simulere radioaktive atomer der halvparten blir borte i hver runde. Det skriver alltid ut 0. Finn feilen.", f: F.kode(["import random", "igjen = 1000", "for runde in range(3):", "    for atom in range(igjen):", "        if random.random() < 5:", "            igjen = igjen - 1", "print(igjen)"]), svar: "random.random() gir et tall mellom 0 og 1, og det er alltid mindre enn 5. Derfor blir alle atomene borte i første runde. Det skal stå 0.5 (med punktum). Da ender det på omtrent 125." },
    { grad: 5, sp: "En klassevenn sier: «Modell 2 passer med tallene, så måkene er årsaken.» Skriv et svar som bruker ordene *tilpasset*, *andre forklaringer* og *uavhengige data*. Foreslå også en måling på en annen øy som kunne støttet eller svekket ideen.", svar: "For eksempel: Modellen er tilpasset de samme tallene den blir sammenlignet med, så at den passer, er ikke overraskende. Andre forklaringer kan gi samme kurve, for eksempel at jorda først måtte bli dyp nok, eller at klimaet ble mildere. Det som støtter måkene, er uavhengige data: frø i møkka, nitrogen i jorda og hvor på øya artene dukket opp.\nPå en annen ny øy, eller en del av kysten uten hekkende fugl, kan vi telle arter over tid. Øker de like fort uten fugl, er ideen svekket. Skyter det fart nettopp når fuglene kommer, er den styrket." }
  ] },
  { navn: "Når tallene mangler", antall: [0, 0, 0, 0, 0], inn: [
    `Av de seksti månedene fra 2020 til 2024 har stasjonen på Surtsey fullstendig nedbør for bare 25. Resten har hull. Det er ikke dårlig arbeid. Det er slik ekte data ser ut. Lærebøker har pene tabeller fordi noen har ryddet.

Her er et døgn med vind, laget for boka. Stasjonen har skrevet ett tall på hver linje i en fil, og en strek når den ikke fikk svar fra sensoren.`,
    { f: F.kode(["vind = []", "mangler = 0", "for linje in open(\"vind.txt\"):", "    if linje.strip() == \"-\":", "        mangler = mangler + 1", "    else:", "        vind.append(float(linje))", "print(len(vind), mangler)", "print(max(vind))", "print(round(sum(vind) / len(vind), 1))"], { ut: ["125 19", "29.8", "12.7"] }), t: "strip() fjerner linjeskiftet, og append legger et tall til i lista." },
    `Programmet virker. Det hopper over hullene, teller dem og regner snittet av resten. Høyeste vind var 29,8 m/s, og snittet var 12,7. Skriver du det i rapporten, er det feil.`,
    { f: hull(), t: "Det samme døgnet som graf." },
    `Målingene mangler ikke på et tilfeldig sted. De mangler *midt i stormen*, sannsynligvis fordi det var storm. Det sterkeste er borte. Da er både toppen og snittet for lave, og det hjelper ikke å ha tusen flere målinger fra rolige dager.`,
    { regel: "1. **Hvor mye mangler?** Tell, og skriv det i rapporten.\n2. **Hvor mangler det?** Tegn grafen før du regner.\n3. **Hvorfor mangler det?** Henger det sammen med det du måler?\n4. **Hva gjør du?** La hullet stå, eller fyll det og *si fra*. Aldri sett inn 0.", navn: "Fire spørsmål til et hull" },
    { eks: "Et program setter 0 når en måling mangler. Hva blir snittet for døgnet da, og hvorfor er det enda verre?", los: ["Summen av de 125 målingene er omtrent $125\\cdot12,7\\approx1590$.", "Med 19 nuller deles det på 144: $\\frac{1590}{144}\\approx11,0$ m/s.", "Nå ser det ut som om det var *vindstille* da det blåste som mest.", "Verst av alt: Ingen som får filen etterpå, kan se at noe mangler. En strek er en ærlig beskjed. En null er en løgn."] },
    `Dette er ikke en teoretisk bekymring. På 1970- og 1980-tallet ble ozonlaget målt med satellitt, og verdier som virket umulig lave, ble merket som mulige feil. Det var forskere med et instrument på bakken i Antarktis som i 1985 meldte om **ozonhullet**. Så gikk man tilbake til satellittdataene, og der var det. Avviket var ikke støy. Det var funnet.

### Feilsøking

Det finnes tre slags feil i et program.

- **Skrivefeil:** Programmet starter ikke. Du får en melding med linjenummer. Den er plagsom og ufarlig.
- **Kjørefeil:** Det stopper underveis, for eksempel fordi filen mangler.
- **Tankefeil:** Det kjører fint og gir et galt svar. Ingen sier fra. Det er den du må lete etter.

Mot den siste finnes det bare én medisin: Prøv med tall der du vet svaret.

### Når programmet lærer selv

Forskere tar bilder av fuglekolonier fra droner. Å telle tusen måker på et bilde tar timer. Derfor lar de et program lære det: Mennesker merker fuglene på mange hundre bilder, og programmet stiller inn seg selv til det gir samme svar. Det kalles **maskinlæring**, og er en form for kunstig intelligens.`,
    { f: fugletelling(), t: "Sju av åtte måker funnet, og én stein for mye. Tallet, åtte, ble helt riktig. (Laget for boka.)" },
    `Se på det en gang til. Programmet *svarte åtte*, og det var åtte måker. Likevel tok det feil to ganger. Den som bare sammenligner totalen, vil tro at det er perfekt.

Et slikt program kjenner bare det det er vist. Er det trent på bilder i sol, kan det bomme i tåke. Er det trent på måker, vil det finne måker, også der det er steiner. Og det kan ikke si *hvorfor*. Derfor må noen fortsatt telle for hånd, på et utvalg, hver gang.`,
    { feil: "«Datamaskinen har regnet det ut med ti desimaler, så da er det nøyaktig.»", rett: "Desimalene sier hvor nøye den *regnet*. Usikkerheten kommer fra målingene og modellen, og den må du finne selv." }
  ], oppg: [
    { grad: 1, sp: "Skrivefeil, kjørefeil eller tankefeil?\na) Programmet deler på 3, men det er fire tall.\nb) Du har glemt et kolon, og programmet starter ikke.\nc) Programmet stopper fordi filen heter noe annet.", svar: "a) tankefeil\nb) skrivefeil\nc) kjørefeil" },
    { grad: 2, sp: "Hva skriver programmet ut?", f: F.kode(["tall = [4, 6, 8, 10]", "total = 0", "for t in tall:", "    total = total + t", "print(total / len(tall))"]), svar: "7.0. Summen er 28, og 28 : 4 = 7." },
    { grad: 3, sp: "En sensor for temperatur slutter å virke når den er kaldere enn −20 °C. Hva skjer med snittet for vinteren? Hva skjer med snittet for sommeren?", svar: "Vinteren: De kaldeste målingene mangler, så snittet blir for høyt.\nSommeren: ingen virkning, for da er det aldri så kaldt." },
    { grad: 4, sp: "Et program teller sel på bilder. Mennesker har talt de samme bildene. Bilde 1: 40 sel, programmet 38. Bilde 2: 12 sel, programmet 12. Bilde 3 (tåke): 55 sel, programmet 21. Regn ut hvor mange prosent det fant i hvert bilde. Hva ville du skrevet i rapporten, og hva ville du gjort før du brukte det på 5000 nye bilder?", svar: "Bilde 1: 38 : 40 = 95 prosent. Bilde 2: 100 prosent. Bilde 3: 21 : 55 ≈ 38 prosent. (Vi vet dessuten ikke om noe er talt feil og noe oversett.)\nRapport: Programmet virker godt i klart vær og dårlig i tåke. Tre bilder er for få til å si hvor godt.\nFør bruk: teste på flere bilder fra ulikt vær, trene det med tåkebilder, eller sortere ut tåkebildene og telle dem for hånd." }
  ] },
  { navn: "Test deg selv", km: "KM13859 KM13860", inn: [
    `En dag vil stasjonen på Surtsey falle i havet. Kysten rykker nærmere for hvert år. Hvor skal den neste stå, og hva skal den kunne?

Se på det som et oppdrag. Du skal foreslå en utvidelse av dagens stasjon. Du får **2 kg**, **15 Wh i døgnet** og **5000 byte i døgnet**. Her er menyen (tall laget for boka):`,
    { tab: [["Utstyr", "kg", "Wh/døgn", "byte/døgn"], ["temperatur i jord", "0,2", "1", "300"], ["mikrofon som teller fugler", "0,5", "4", "1500"], ["kamera, 1 bilde", "0,8", "5", "200 000"], ["kamera med program som teller", "1,0", "9", "200"], ["bølgemåler", "0,9", "5", "2000"], ["bevegelse i bakken", "0,6", "6", "4000"]] },
    { eks: "Velg utstyr innenfor grensene, og begrunn.", navn: "Mønstersvar: å velge under tre grenser", los: ["**Hva er spørsmålet?** Jeg vil vite hvordan kysten forsvinner og hva det gjør med kolonien. Da trenger jeg bølger og fugler.", "**Forslag 1:** bølgemåler og mikrofon: 1,4 kg, 9 Wh, 3500 byte. Innenfor alle tre.", "**Plass til mer?** Jordtemperatur: 1,6 kg, 10 Wh, 3800 byte. Fortsatt innenfor.", "**Hva valgte jeg bort?** Ett kamerabilde i døgnet ville alene brukt 40 ganger datamengden. Kameraet som teller selv, passer på data, men da er det plass til lite annet.", "**Svakhet:** Mikrofonen hører ikke forskjell på ti måker som skriker mye, og tjue som skriker lite. Jeg må sammenligne med telling for hånd når noen er der.", "**Det viktigste:** Valget kom av spørsmålet, ikke av hva som var mest imponerende."] },
    { regel: "- **«Forklar systemet»** Sensor, koder, sender, mottaker, program. Ett ord om hva som kan svikte i hvert ledd.\n- **«Finn bølgelengden»** Fart delt på frekvens. MHz er millioner, GHz er milliarder.\n- **«Hvor lang tid?»** Byte ganger 8 er bit. Så deler du på farten.\n- **«Velg teknologi»** Rekkevidde, data, strøm. Si hva du ofrer.\n- **«Hva skriver programmet ut?»** Lag en tabell med én linje for hver runde.\n- **«Finn feilen»** Regn ut et svar du kjenner, og se hvor det skiller lag.\n- **«Vurder modellen»** Hva antar den? Hva er den stilt inn etter? Hva kunne vist at den tar feil?", navn: "Kjenn igjen oppgaven" },
    `Den vanligste feilen er å blande byte og bit. Nettfart er i *bit*, filer er i *byte*. Glemmer du 8-tallet, blir svaret åtte ganger for lite.

Den nest vanligste er å beskrive et program ved å lese det høyt: «Først settes arter til 0, så kommer det en løkke …» Den som spør, kan lese. Si hva programmet *gjør*, og hva det *antar*: «Det regner ut hvor mange arter øya har hvert år, og går ut fra at sjansen for å komme er lik hele tiden.»

Og skal du feilsøke, så ikke stirr på koden. Skriv ut en mellomverdi. Et ekstra **print** midt i løkka viser på et sekund hvor tallet begynner å bli rart.`,
    { gjor: "1. **Hva skal måles når du ikke er der?** Velg ett eller to målinger som går av seg selv.\n2. **Tegn kjeden** fra sensor til svar.\n3. **Regn ut:** hvor mange byte i døgnet, og hvor mye energi i desember.\n4. **Når det svikter:** Hvordan merker du det? Hva skjer med dataene fra tiden før? Hva gjør du med hullet?\n5. **Koden:** Skriv ti linjer, eller ti setninger på vanlig norsk, som gjør målingene om til ett svar på spørsmålet ditt.\n6. **Det vanskelige spørsmålet:** Hvis det meste kan måles herfra, *hvorfor må du gå i land?* Skriv et ærlig svar. Det kommer til å bli stilt.", navn: "Søknaden, punkt 8: Teknikken" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange bit er det i 500 byte?", svar: "500 · 8 = 4000 bit" },
    { grad: 2, sp: "Hvor lang er bølgen fra en radiokanal på 100 MHz?", svar: "300 000 000 : 100 000 000 = 3 meter" },
    { grad: 3, sp: "Lag en tabell med verdien av n etter hver runde. Hva skrives ut?", f: F.kode(["n = 100", "for aar in range(3):", "    n = n + 0.5 * n * (1 - n / 400)", "print(round(n))"]), svar: "Start: 100\nRunde 1: 100 + 50 · 0,75 = 137,5\nRunde 2: 137,5 + 68,75 · 0,65625 ≈ 182,6\nRunde 3: 182,6 + 91,3 · 0,5435 ≈ 232,2\nProgrammet skriver ut 232. Veksten er størst når n er omtrent halvparten av 400." },
    { grad: 3, sp: "En sensor sender en måling hvert 10. minutt. En dag kommer det 131 målinger. Hvor mange mangler, og hvor mange prosent er det?", svar: "Et helt døgn er 24 · 6 = 144. Det mangler 13, altså 13 : 144 ≈ 9 prosent." },
    { grad: 4, sp: "En antenne står 20 meter over havet. Hvor langt ser den? Mottakeren ligger på en øy 25 km unna, med en mast som er 30 meter over havet. Kan de nå hverandre? (Legg sammen rekkevidden til de to.)", svar: "Antennen: 3,6 · √20 ≈ 16 km. Masten: 3,6 · √30 ≈ 20 km.\nTil sammen 36 km, som er mer enn 25. Ja, det er fri sikt over havet hvis ingen øy er i veien." },
    { grad: 5, sp: "Et helseforetak vil bruke et program til å velge hvem som skal få time først. Det er trent på hvem som fikk time de siste ti årene. Bruk det du har lært om modeller, hull i data og systemer som svikter, og skriv hva du ville krevd før det ble tatt i bruk.", svar: "Programmet lærer hva som *ble* gjort, ikke hva som var riktig. Fikk noen grupper sjeldnere time før, vil det fortsette slik.\nHull: De som aldri tok kontakt, er ikke i dataene. Det henger sammen med det vi vil måle, for de kan være blant de sykeste.\nKrav, for eksempel:\n1. Test på et utvalg der leger har vurdert uten å se svaret, og se på hver gruppe for seg, ikke bare totalen.\n2. Et menneske bestemmer, og kan overprøve.\n3. Systemet sier fra når det er usikkert eller får opplysninger det ikke er trent på.\n4. Pasienten får vite at det brukes, og kan klage.\n5. Målinger etterpå: Gikk det bedre med folk?" }
  ] }
  ],
  sam: [
    "Et system med sender og mottaker er en kjede: sensor, koder, sender, mottaker, program. Kjeden er så sterk som det svakeste leddet.",
    "Bølgelengden er farten delt på frekvensen. Lange bølger når langt, korte frakter mye.",
    "Et godt system sier fra også når det selv svikter. Stillhet er ikke det samme som at alt er bra.",
    "En modell er en tanke skrevet som kode. Når formen på kurven er feil, er det tanken som må endres, ikke bare tallene.",
    "Hull i data er sjelden tilfeldige. Tell dem, tegn dem og si fra om dem."
  ],
  samf: svikt()
}
]];
}
