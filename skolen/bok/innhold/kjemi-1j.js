/* Kjemi 1, kapittel 10: Analyse. Titrering (volumetrisk og gravimetrisk), gravimetrisk analyse og fotometri.
   Kilder: total surhet i gruvevann måles ved å oksidere med hydrogenperoksid, koke, kjøle og titrere til pH 8,3 (Standard Methods 2310; Kirby og Cravotta, USGS 2005).
   Fe²⁺ og fenantrolin: ε = 11 100 L/(mol·cm) ved 510 nm. Komplementærfargene er de samme som i fag/kjemi-12.
   Vannet: middelverdier fra DMF tiltaksplan 4.1.2022 (SRK 2021: 68 mg/L Cu, 961 Fe, 48 Zn, 200 Al, 4418 sulfat). SRK etterlyser en full analyse av vannet samme sted (avsnitt 11.1).
   Målingene i klasserommet er laget for boka. Kurven er regnet ut fra løselighetsproduktene for hydroksidene, HSO₄⁻ og innholdet over i en prøve på 10 mL fortynnet til 62 mL, og stemmer med 13,0 g titrerløsning. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, blande, etikett, ion, vannmol, beger, trippel, sym } = BOKER["kjemi-1"].v;
const kolbe = (x, y, s, f, n = .5) => { const w = 34 + 30 * (1 - n); return G(x, y, s, P(`M-${rd(17 + 47 * (1 - n))} ${rd(-100 * n)}H${rd(17 + 47 * (1 - n))}L62 -8Q64 -2 58 -2H-58Q-64 -2 -62 -8Z`, f, 0) + strek("M-14 -128V-102L-62 -10Q-66 0 -56 0H56Q66 0 62 -10L14 -102V-128", S, 3) + strek("M-19 -128H19", S, 3.4)); };
const vekt = (x, y, t, s = 1) => G(x, y, s, R(-78, -34, 156, 34, "#dfe5ea", 6, 2.4) + R(-66, -44, 132, 10, "#aab4bc", 3, 2) + R(-44, -28, 88, 22, "#22313a", 3, 0) + TX(0, -11, t, { s: 18, f: "#9ff0c0" }));
const dryppfl = (x, y, s, f = "#d7e9f3", n = 1) => G(x, y, s, P("M-24 0V-54Q-24 -64 -12 -68V-76H12V-68Q24 -64 24 -54V0Z", "#fff", 2.6) + P(`M-23 -1V${rd(-44 * n)}H23V-1Z`, f, 0) + P("M-9 -76L-4 -102H4L9 -76Z", "#e8edf0", 2.2) + strek("M-24 0H24", S, 2.6));
const tre = () => fig(640, 236, R(0, 200, 640, 36, "#37474f", 0, 0) + strek("M0 200H640", "#20292e", 3)
  + strek("M52 198V14M30 198H110", "#8b98a1", 6) + strek("M52 60H112", "#8b98a1", 5) + R(105, 4, 14, 104, "#fff", 2, 2.4) + R(106.4, 34, 11.2, 74, "#d7e9f3", 0, 0) + strek("M112 108V126", S, 3) + R(100, 110, 24, 7, "#3f7fb3", 2, 1.4) + kolbe(124, 198, .52, "#f4b8cf", .4) + C(112, 134, 2.6, "#8fc0da", 0)
  + vekt(320, 200, "0,2655 g", 1.15) + P("M276 148Q290 136 320 138T364 148Z", "#fff", 2) + strek("M262 148H378", S, 3)
  + R(448, 118, 44, 48, "#5b6671", 4, 2.2) + P("M492 136H532V150H492Z", "#7ed0a6", 0) + R(532, 104, 34, 76, "#fff", 2, 2.4) + R(533.4, 122, 31.2, 56.6, "#e8935a", 0, 0) + P("M566 140H596V146H566Z", "#7ed0a6", 0, S, 'opacity=".55"') + R(596, 118, 30, 48, "#5b6671", 4, 2.2) + strek("M440 198V184H632V198", S, 2.4)
  + [["dråper", 112], ["masse", 320], ["lys", 536]].map(([t, x]) => TX(x, 224, t, { s: 20, f: "#fff" })).join(""), "Tre måter å telle partikler på: en byrette som drypper i en kolbe, en vekt med et hvitt pulver, og lys som går gjennom et glass med oransje løsning", 640);
const vektitr = () => fig(640, 246, dryppfl(96, 122, .95) + vekt(96, 160, "84,62 g") + pil(188, 134, 236, 134, S, 3.6) + G(322, 16, .95, dryppfl(0, 0, 1), 180) + kolbe(322, 236, .62, "#f4b8cf", .36) + C(322, 132, 3.8, "#8fc0da", 1) + pil(410, 134, 458, 134, S, 3.6) + dryppfl(546, 122, .95, "#d7e9f3", .4) + vekt(546, 160, "71,60 g") + TX(96, 196, "før", { s: 19 }) + TX(546, 196, "etter", { s: 19 }) + TX(546, 226, "brukt: 13,02 g", { s: 19, f: ROD }), "Dryppflasken veies før, 84,62 gram. Det dryppes i kolben til fargen skifter. Flasken veies etterpå, 71,60 gram. Brukt er 13,02 gram", 620);
const KP = [[0, 2.42], [1, 2.48], [2, 2.55], [3, 2.63], [4, 2.74], [5, 2.88], [6, 3.07], [6.5, 3.22], [7, 3.42], [7.5, 3.81], [8, 3.83], [9, 3.88], [10, 3.94], [11, 4.03], [11.5, 4.11], [12, 4.29], [12.25, 4.74], [12.3, 6.09], [12.4, 6.15], [12.5, 6.23], [12.6, 6.36], [12.7, 6.69], [12.8, 7.8], [12.9, 7.94], [13, 8.3], [13.1, 9.73], [13.5, 10.5]];
const flaskekurve = () => diagram({ x: [0, 14, 2], y: [0, 12, 2], xn: "titrerløsning (g)", yn: "pH", b: 600, h: 340, soner: [[0, 7.7, "#f5dfcf"], [7.7, 12.35, "#e6e9ee"], [12.35, 13.02, "#d9ecf5"]], serier: [{ p: KP, f: ROD, linje: true, punkt: false, glatt: false }], ekstra: (X, Y) => strek(`M${rd(X(.632))} ${rd(Y(0))}V${rd(Y(7))}`, BLA, 2.4, 'stroke-dasharray="6 5"') + TX(X(.632) + 6, Y(7.3), "her skulle det vært slutt,\nifølge pH-meteret", { s: 17, a: "start", f: BLA }) + strek(`M${rd(X(0))} ${rd(Y(8.3))}H${rd(X(13.02))}`, GRA, 1.8, 'stroke-dasharray="4 5"') + TX(X(6.6), Y(8.3) - 8, "pH 8,3", { s: 17, v: 500 }) + TX(X(4), Y(.5), "jern", { s: 19, f: RUST }) + TX(X(10), Y(.5), "aluminium", { s: 19, f: "#5b6671" }) + TX(X(11.8), Y(5.7), "kobber\nog sink", { s: 17, a: "end", f: "#1f6a93" }), alt: "pH i vannet fra flaska mens det tilsettes natriumhydroksid. pH stiger fra 2,4 til 3,4 fram til 7 gram mens jernet felles ut, ligger rundt 3,9 fra 8 til 12 gram mens aluminium felles, rundt 6 ved 12,5 gram for kobber og sink, og går så rett opp. pH 8,3 nås ved 13,0 gram" });
const syrelager = () => { const d = [["H₃O⁺", 3.2, "#d9584a"], ["jern", 34.4, "#e3a15f"], ["aluminium", 22.2, "#c5ccd3"], ["kobber, sink", 3.6, "#8fc3df"]], sk = 9.2; let x = 14; return fig(640, 190, TX(14, 26, "Dette ser pH-meteret:", { s: 18, a: "start" }) + R(14, 36, 3.2 * sk, 40, "#d9584a", 1, 2) + TX(54, 63, "3,2 mmol/L", { s: 19, a: "start", f: ROD }) + TX(14, 108, "Dette må basen ta seg av:", { s: 18, a: "start" }) + d.map(([n, v, f], i) => { const u = R(x, 118, v * sk, 40, f, 1, 2) + (i === 0 || i === 3 ? "" : TX(x + v * sk / 2, 145, n, { s: 18, f: MORK })) + (i === 3 ? TX(x + v * sk + 4, 182, "kobber og sink", { s: 17, a: "end", v: 500 }) : ""); x += v * sk; return u; }).join("") + TX(14, 182, "til sammen 63 mmol OH⁻ per liter", { s: 18, a: "start" }), "To stolper. pH-meteret ser 3,2 millimol H3O+ per liter. Basen må i tillegg ta seg av jern 34,4, aluminium 22,2 og kobber og sink 3,6 millimol per liter, til sammen 63", 620); };
/* ---------- Gravimetri ---------- */
const felling = () => { const ba = (x, y) => ion(x, y, 17, "Ba²⁺", "#e8c65a", { s: 14 }), so = (x, y) => ion(x, y, 21, "SO₄²⁻", "#f0a59a", { s: 14 }); return trippel(beger(102, 186, 96, 132, "#e6eef3", .74, { inni: P("M57 184V160Q80 150 104 156T147 160V184Z", "#fff", 1.4) }) + TX(102, 40, "hvitt, tungt pulver", { s: 17, v: 500 }), ba(42, 40) + so(98, 34) + ba(160, 48) + so(48, 92) + seri(8, i => (i + (i >> 2)) % 2 ? so(46 + (i % 4) * 38, 142 + (i >> 2) * 36) : ba(46 + (i % 4) * 38, 142 + (i >> 2) * 36)), sym(["Ba²⁺(aq)", "+ SO₄²⁻(aq)", "↓", "BaSO₄(s)"], { y: 58, d: 36, s: 20 }), "Felling av sulfat. Det vi ser: et hvitt pulver på bunnen. Partiklene: Bariumioner og sulfationer legger seg annethvert i et gitter. Symbolene: Ba2+ + SO4 2− gir BaSO4"); };
const konst = () => diagram({ x: [0, 5, 1], y: [.26, .32, .01], xn: "timer i tørkeskapet", yn: "masse (g)", b: 560, h: 270, serier: [{ p: [[1, .3124], [2, .2758], [3, .2661], [4, .2655], [5, .2655]], f: BLA, linje: true, punkt: true, glatt: false }], ekstra: (X, Y) => TX(X(4.5), Y(.2655) - 16, "konstant masse", { s: 18, f: GRONN }), alt: "Massen av bunnfallet etter 1 til 5 timer: 0,3124, 0,2758, 0,2661, 0,2655 og 0,2655 gram. De to siste er like" });
const krystallvann = () => { const kl = (x, y, f) => P(`M${x - 34} ${y}L${x - 18} ${y - 26}H${x + 20}L${x + 36} ${y}L${x + 16} ${y + 20}H${x - 20}Z`, f, 2) + strek(`M${x - 18} ${y - 26}L${x - 6} ${y}H${x + 36}M${x - 6} ${y}L${x - 20} ${y + 20}`, S, 1.4); return trippel(kl(102, 52, "#3f8fd0") + pil(102, 84, 102, 112, ROD, 3.4) + P("M50 170Q76 134 102 138T154 170Z", "#f3f6f8", 2) + TX(102, 194, "hvitt pulver", { s: 17, v: 500 }), ion(54, 58, 19, "Cu²⁺", "#7db8e0", { s: 14 }) + ion(112, 40, 21, "SO₄²⁻", "#f0a59a", { s: 14 }) + vannmol(28, 26, .85, -30) + vannmol(24, 86, .85, -140) + vannmol(84, 88, .85, 160) + vannmol(82, 20, .85, 20) + vannmol(150, 74, .85, 120) + strek("M18 116H186", GRA, 1.6) + ion(50, 158, 19, "Cu²⁺", "#dfe8ef", { s: 14 }) + ion(92, 158, 21, "SO₄²⁻", "#f0a59a", { s: 14 }) + vannmol(140, 142, .85) + vannmol(172, 160, .85, 40) + vannmol(140, 182, .85, 80) + vannmol(176, 130, .85, 10) + vannmol(168, 188, .85, -30), sym(["CuSO₄·5H₂O(s)", "↓ varme", "CuSO₄(s)", "+ 5 H₂O(g)"], { y: 58, d: 36, s: 20 }), "Krystallvann. Et blått krystall av kobbersulfat blir hvitt pulver når det varmes. Fem vannmolekyler per formelenhet går bort som damp"); };
const ladninger = () => { const sk = 5.7; const d = [["Fe", 34.4, "#e3a15f"], ["Al", 22.2, "#c5ccd3"], ["", 6.8, "#8fc3df"]]; let x = 60; return fig(640, 172, TX(48, 46, "+", { s: 30, a: "end", f: ROD }) + d.map(([n, v, f]) => { const u = R(x, 18, v * sk, 44, f, 1, 2) + TX(x + v * sk / 2, 47, n, { s: 19, f: MORK }); x += v * sk; return u; }).join("") + R(x, 18, 28.6 * sk, 44, "none", 1, 2.4, ROD, 'stroke-dasharray="7 5"') + TX(x + 14.3 * sk, 47, "mangler: 29", { s: 19, f: ROD }) + TX(48, 112, "−", { s: 30, a: "end", f: BLA }) + R(60, 82, 92 * sk, 44, "#f0a59a", 1, 2) + TX(60 + 46 * sk, 111, "sulfat: 92", { s: 19, f: MORK }) + TX(60, 158, "mmol ladning per liter. Lyseblått er kobber, sink og H₃O⁺.", { s: 17, a: "start", v: 500 }), "Ladningene i en liter vann. Pluss: jern 34,4, aluminium 22,2, resten 6,8. Minus: sulfat 92. Det mangler 29 millimol pluss", 620); };
/* ---------- Fotometri ---------- */
const lysvei = () => fig(640, 200, R(8, 62, 70, 64, "#5b6671", 6, 2.4) + C(43, 94, 17, "#ffe9a8", 2) + TX(43, 154, "lampe", { s: 18 }) + P("M78 82H164V106H78Z", "#fff3c9", 1.2, GRA) + P("M164 128L194 60L224 128Z", "#eef4f7", 2.4) + TX(194, 154, "velger farge", { s: 18 }) + ["#8b5bb8", "#4a7fc9", "#d9584a"].map((f, i) => strek(`M208 ${92 + i * 8}L258 ${[50, 72, 132][i]}`, f, 5, 'opacity=".75"')).join("") + strek("M208 96L286 96", "#35a06b", 12) + R(270, 40, 8, 48, KULL, 0, 0) + R(270, 104, 8, 48, KULL, 0, 0) + strek("M286 96H372", "#35a06b", 12) + R(372, 40, 70, 100, "#fff", 2, 2.6) + R(374, 58, 66, 80, "#e8935a", 0, 0, S, 'opacity=".85"') + TX(407, 164, "prøve", { s: 18 }) + strek("M442 96H532", "#35a06b", 4.4) + R(532, 62, 100, 64, "#dfe5ea", 6, 2.4) + R(544, 76, 76, 34, "#22313a", 3, 0) + TX(582, 100, "A 0,733", { s: 18, f: "#9ff0c0" }) + TX(582, 154, "måler", { s: 18 }) + TX(330, 82, "I₀", { s: 19 }) + TX(488, 82, "I", { s: 19 }), "Lys fra en lampe går gjennom et prisme. En spalte slipper bare gjennom grønt lys. Det går gjennom prøven, og en måler registrerer hvor mye som er igjen", 640);
const kuler = () => fig(640, 180, [[100, 0], [50, 1], [25, 2], [12.5, 3]].map(([p, i]) => { const x = 14 + i * 150; return R(x, 78 - p * .56, 74, p * 1.12, "#7ed0a6", 0, 1.4, "#35a06b") + TX(x + 37, 156, tall(p) + " %", { s: 19 }) + TX(x + 37, 178, i ? "A = " + tall(rd(i * .30103)) : "A = 0", { s: 17, v: 500 }) + (i < 3 ? R(x + 86, 14, 46, 128, "#e8935a", 2, 2, S, 'opacity=".8"') + TX(x + 109, 84, "1 cm", { s: 17 }) : ""); }).join(""), "Lys gjennom tre like glass etter hverandre. Hvert glass slipper gjennom halvparten: 100, 50, 25 og 12,5 prosent. Absorbansen øker like mye hver gang: 0, 0,30, 0,60 og 0,90", 620);
const std = () => diagram({ x: [0, 5, 1], y: [0, 1, .2], xn: "Fe²⁺ (mg/L)", yn: "absorbans", b: 580, h: 320, serier: [{ p: [[0, 0], [5, .995]], f: BLA, linje: true, punkt: false }, { p: [[0, 0], [1, .201], [2, .396], [3, .601], [4, .792], [5, .996]], f: BLA, punkt: true, linje: false }], ekstra: (X, Y) => strek(`M${rd(X(0))} ${rd(Y(.733))}H${rd(X(3.68))}V${rd(Y(0))}`, ROD, 2.4, 'stroke-dasharray="7 5"') + C(X(3.68), Y(.733), 6, ROD, 1.6) + TX(X(.15), Y(.733) - 9, "prøven: 0,733", { s: 18, a: "start", f: ROD }) + TX(X(3.62), Y(.1), "3,7 mg/L", { s: 18, a: "end", f: ROD }), alt: "Standardkurve. Absorbansen øker rett fram fra 0 til 0,996 når konsentrasjonen av jern(II) øker fra 0 til 5 milligram per liter. Prøven har absorbans 0,733, og det svarer til 3,7 milligram per liter" });
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 10 ANALYSE ==================== */
{ navn: "Analyse", f: tre(),
  laer: ["finne en ukjent konsentrasjon ved titrering, både med volum og med masse", "skrive en rapport der usikkerheten blir brukt til noe", "bestemme innholdet i en prøve ved å felle, filtrere, tørke og veie", "bruke absorbans og standardkurve", "velge metode etter spørsmålet"],
  inn: [
    `Ingen kan telle partiklene i en vannprøve. Likevel kan du slå opp at vannet i Skarbekken har 68 mg kobber per liter. Noen har funnet det ut, og de har gjort det med en omvei. Alle metodene i dette kapitlet er slike omveier: Du måler noe du *kan* måle, som masse, volum eller lys, og bruker en likning for å komme til det du lurer på.

Det finnes ingen beste metode. Titrering er rask og svarer på hvor mye som reagerer. Gravimetri er langsom og svært nøyaktig. Fotometri finner så lite at de to andre ikke ville merket noe. En kjemiker velger etter spørsmålet, og kontrollerer gjerne med en metode som kan ta feil på en *annen* måte.`
  ],
  del: [
  { navn: "Dråpe for dråpe", ferd: ["kj1-titrering"], km: "KM6233 KM6238", antall: [1, 1, 1, 1, 1], inn: [
    `I en **titrering** finner du ut hvor mye det er av et stoff ved å la det reagere med en løsning du kjenner. Den kjente løsningen, **titrerløsningen**, drypper du i til alt er brukt opp, verken mer eller mindre. Så måler du hvor mye som gikk med.`,
    { f: F.bilde("titreroppsett", { navn: true, anim: false }), t: "Kranen styres med den ene hånda. Den andre er fri til å svinge kolben, hvis du ikke har rører." },
    `**Ekvivalenspunktet** er der stoffene har reagert i nøyaktig det forholdet likningen sier. Det kan ikke ses. **Endepunktet** er der indikatoren skifter farge, og det kan ses. Kunsten er å velge en indikator som gjør at de to havner på nesten samme dråpe.

### Hvorfor det går an

I forrige kapittel så du at pH endrer seg lite før nesten all syren er borte. Her er hele kurven, for en sterk og en svak syre.`,
    { f: F.titrerkurve({ stoff: "etansyre", sammen: ["saltsyre"], indikator: "fenolftalein" }), t: "25 mL 0,10 mol/L syre med 0,10 mol/L NaOH. Heltrukket: etansyre. Stiplet: saltsyre. Båndet er omslagsområdet til fenolftalein." },
    `Rundt ekvivalenspunktet er kurven nesten loddrett. Én dråpe kan flytte pH med flere enheter, og derfor er det ikke så nøye om indikatoren skifter ved 8 eller 9. Begge kurvene trenger like mye base, for det er like mange protoner i kolbene.

Men se hvor de går rett opp. For saltsyre er ekvivalenspunktet ved pH 7. For etansyre er det over, rundt 8,7. Når all etansyren er brukt opp, er det acetationer igjen, og de er en svak base. Bruker du metyloransje på eddik, skifter den altfor tidlig, og du får et svar som er presist og galt.`,
    { regel: `1. **Regn ut** stoffmengden titrerstoff: $n = c \\cdot V$
2. **Bruk likningen:** Hvor mange mol av det ukjente svarer det til?
3. **Del** på volumet av prøven: $c = \\dfrac{n}{V}$
4. **Gang opp** hvis prøven var fortynnet.`, navn: "Regningen, hver gang" },
    { eks: "5,00 mL eddik fortynnes til 100 mL i en målekolbe. 20,0 mL av dette trenger 11,75 mL 0,100 mol/L NaOH. Stemmer det at eddiken er på 7 prosent? Tettheten er 1,01 g/mL.", los: ["$n(\\text{NaOH}) = 0{,}100 \\cdot 11{,}75 = 1{,}175$ mmol", "Forholdet er 1 : 1. Fortynnet eddik: $\\dfrac{1{,}175 \\text{ mmol}}{20{,}0 \\text{ mL}} = 0{,}05875$ mol/L", "Fortynnet 20 ganger: $0{,}05875 \\cdot 20 = 1{,}175$ mol/L", "Masse per liter: $1{,}175 \\cdot 60{,}06 = 70{,}6$ g. En liter eddik veier 1010 g.", "$\\dfrac{70{,}6}{1010} = 7{,}0 \\text{ %}$. Etiketten stemmer."] },
    `### Bytt byretten med en vekt

En byrette er et vakkert instrument med noen svakheter. Den er dyr, den knuser, og det beste øyet klarer, er å lese av til 0,02–0,05 mL. En vanlig skolevekt viser 0,01 g. Det svarer til 0,01 mL vann.

I en **gravimetrisk titrering** har du titrerløsningen i en liten dryppflaske. Den veies før og etter. Forskjellen er det du har brukt.`,
    { f: vektitr(), t: "Ingen menisk og ingen kran. Alt som har forlatt flasken, er med i regnestykket." },
    `Konsentrasjonen må da oppgis som stoffmengde *per gram løsning*, for eksempel 0,0500 mmol/g, og formelen blir $n = c \\cdot m$. Massen endrer seg heller ikke om løsningen blir varmere, og det gjør volumet. Ulempen er at du ikke ser underveis hvor mye du har brukt, og at det du søler utenfor kolben, blir talt med.

Begge måtene brukes i industrien, der en maskin drypper og en datamaskin leser av pH. Vinprodusenter titrerer syre, meierier titrerer melk, og vannverk titrerer hvor mye syre vannet tåler. Metoden passer når du har nok stoff og en reaksjon som er rask, fullstendig og kjent. Er noe av det uoppfylt, må du velge noe annet.

### Et helt forsøk: hvor sur er flaska?

På tavla står tallet fra pH-meteret: 2,5, altså 3,2 mmol H₃O⁺ i hver liter. Birk mener at det er alt som er å si. Oda mener at jernet og aluminiumet må regnes med. De blir enige om et spørsmål som kan avgjøres: *Hvor mye base må til før alt vannet i flaska er ferdig nøytralisert?*

Hvis Birk har rett, trengs det 3,2 mmol OH⁻ per liter. Oda har regnet på etiketten: 3,2 for det som er fritt, to for hvert jern, tre for hvert aluminium og to for kobber og sink.`,
    { f: syrelager(), t: "Odas forutsigelse, regnet ut fra tallene på etiketten." },
    `Reidun kjenner metoden fra litteraturen om gruvevann. Først må alt jernet være Fe³⁺, ellers går siste del av reaksjonen så sakte at pH synker igjen mens man skriver. Derfor koker hun prøven noen minutter med litt hydrogenperoksid. Så kjøles den, og det titreres til pH er 8,3. Da har alle fire metallene felt ut.`,
    { gjor: `**På skolen med lærer.** Briller, frakk og avtrekk når det kokes.

1. Pipetter 10,0 mL filtrert vann fra flaska i et begerglass. Tilsett 50 mL destillert vann og 2 mL 3 prosent H₂O₂. Læreren koker i fem minutter. Kjøl til romtemperatur.
2. Kalibrer pH-meteret mot pH 4,00, 7,00 og 10,00. Sett elektroden og en magnetrører i glasset.
3. Vei dryppflasken med 0,0500 mmol/g NaOH.
4. Drypp til pH står stille på 8,3 i et halvt minutt. Vei flasken igjen.
5. Gjør det tre ganger, og én gang med bare destillert vann og peroksid. Det er **blindprøven**.
6. Bunnfall og væske samles i dunken for tungmetaller.`, navn: "Slik gjorde de det" },
    { tab: [["Parallell", "Før (g)", "Etter (g)", "Brukt (g)"], ["1", "84,62", "71,60", "13,02"], ["2", "88,15", "75,19", "12,96"], ["3", "75,19", "62,14", "13,05"], ["blind", "62,14", "62,10", "0,04"]], t: "Blindprøven brukte én dråpe. Det er mindre enn forskjellen mellom parallellene." },
    `Hvis Birk hadde hatt rett, ville det gått med 0,63 g. Det gikk med 13. Yonas skrev også ned pH underveis i den første parallellen, og det ble den fineste grafen på hele året.`,
    { f: flaskekurve(), t: "pH stopper opp hver gang et nytt metall begynner å felle ut. Ionene gir fra seg H⁺ like fort som basen tar det." },
    { eks: "Regn ut hvor mye base en liter av vannet trenger, med usikkerhet.", los: ["Snitt: $\\dfrac{13{,}02 + 12{,}96 + 13{,}05}{3} = 13{,}01$ g", "$n(\\text{OH}^-) = 0{,}0500 \\text{ mmol/g} \\cdot 13{,}01 \\text{ g} = 0{,}6505$ mmol", "I 10,0 mL prøve: $\\dfrac{0{,}6505 \\text{ mmol}}{0{,}0100 \\text{ L}} = 65{,}0$ mmol/L", "Usikkerhet: spredningen 0,05 : 13,01 = 0,4 %, titrerløsningen 1 %, pipetten 0,2 %. Sammen 1,6 %, og det er 1 mmol/L.", "**65 ± 1 mmol OH⁻ per liter.** Det er 20 ganger så mye som pH-meteret viste."] },
    `Oda forutsa 63 og fikk 65. Avviket er litt større enn usikkerheten, så noe skal forklares. Etiketten bruker middelverdier fra mange år, mens flaska er fylt én dag i august. I tillegg har noe av syren gjemt seg som HSO₄⁻. Begge deler trekker i riktig retning.

### Den samme målingen, to rapporter`,
    { les: "Birks diskusjon", tekst: `Vi fant ut at vannet trengte 65 mmol/L. Dette er mye mer enn det vi trodde. Hypotesen stemte derfor ikke. Forsøket gikk stort sett bra, og vi fikk tre nesten like resultater, så det er nøyaktig.

Feilkilder kan være at vi leste av feil på vekta, at vi sølte, eller at utstyret ikke var helt rent. Hvis vi skulle gjort det igjen, ville vi vært mer nøye.`, av: "Middels. Han svarer på hypotesen, men tre like tall er presise, og ikke nødvendigvis nøyaktige. Feilkildene mangler retning og størrelse, og resultatet mangler usikkerhet." },
    { les: "Odas diskusjon", tekst: `Vannet trengte 65 ± 1 mmol OH⁻ per liter. Fra pH alene ventet vi 3, og fra metallinnholdet 63. Den første hypotesen kan avvises: Forskjellen er seksti ganger usikkerheten. Den andre passer bedre, men avviket på 2 mmol/L er litt mer enn måleusikkerheten kan forklare.

Den største kilden til usikkerhet er konsentrasjonen i titrerløsningen (1 %), som vi ikke kontrollerte selv. NaOH tar opp CO₂ fra lufta. Var den mer fortynnet enn det stod, er det riktige svaret *lavere* enn 65, og avviket ville krympet. Vi foreslår å stille den mot et kjent stoff først.

Vi titrerte én flaske fra én dag. Resultatet gjelder den, og ikke bekken i sin alminnelighet.`, av: "God. Hun bruker usikkerheten til å velge mellom to hypoteser, sier hvilken vei den største feilen virker, og hva tallet ikke kan brukes til. Den er ikke lengre enn den må være." },
    `Tallet er ikke bare en karakter i en rapport. Ganger vi 65 mmol/L med 130 800 kubikkmeter i året, trengs det 315 tonn lesket kalk om alt skal nøytraliseres. Hadde noen planlagt anlegget med pH-meteret, ville de bestilt 15.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor skal byretten skylles med titrerløsningen, mens kolben bare trenger destillert vann?", svar: "Vann i byretten fortynner titrerløsningen, så konsentrasjonen blir feil. Vann i kolben endrer ikke hvor mange mol syre som er der." },
    { grad: 1, sp: "Hva er forskjellen på volumetrisk og gravimetrisk titrering?", svar: "Hvordan du måler titrerløsningen: med volum i en byrette, eller med masse på en vekt." },
    { grad: 2, sp: "20,0 mL saltsyre trenger 15,6 mL 0,100 mol/L NaOH. Hva er konsentrasjonen av syren?", svar: "1,56 mmol : 20,0 mL = 0,0780 mol/L." },
    { grad: 2, sp: "2,00 g sitronsaft trenger 16,2 g NaOH-løsning med 0,100 mmol/g. Sitronsyre, C₆H₈O₇, gir fra seg tre protoner. Hvor mange masseprosent sitronsyre er det i saften?", svar: "n(NaOH) = 1,62 mmol. n(syre) = 0,540 mmol. m = 0,540 · 192,1 = 104 mg. 0,104 : 2,00 = 5,2 %." },
    { grad: 3, sp: "Bruk grafen med pH i flaska.\na) Hvor mange gram trengs for å felle jernet?\nb) Hva er pH når nesten alt jernet er borte, men kobberet er i behold?\nc) Hvorfor er dette interessant for noen som vil *tjene* på vannet?", svar: "a) Omtrent 7,5 g. b) Rundt 3,5. c) Da kan jernet filtreres bort først. Kobberet felles for seg senere og kan selges, i stedet for å bli blandet inn i et slam med alt mulig." },
    { grad: 3, sp: "Blir resultatet for høyt, for lavt eller uendret?\na) En luftboble i spissen på byretten løsner underveis.\nb) Kolben var våt.\nc) Noen glemte å koke med peroksid, og stoppet da pH var 8,3 et øyeblikk.\nd) To dråper titrerløsning havnet på bordet i en gravimetrisk titrering.", svar: "a) For høyt: Avlest volum er større enn det som kom i kolben. b) Uendret. c) For lavt: Fe²⁺ rakk ikke å reagere ferdig. d) For høyt." },
    { grad: 4, sp: "To bekker skal renses. Bekk A har pH 3,0, og titrering gir 1,1 mmol OH⁻ per liter. Bekk B har pH 3,6 og trenger 38 mmol per liter.\na) Hvilken er surest? Hvilken er dyrest å rense?\nb) Hva forteller forskjellen om innholdet?\nc) En politiker vil begynne med A «fordi den har lavest pH». Skriv et kort svar.", svar: "a) A er surest, B er dyrest, med omtrent 35 ganger så mye base per liter. b) A er nesten bare sterk syre: pH 3,0 svarer til 1,0 mmol/L. B har 0,25 mmol/L fritt H₃O⁺, og resten er metallioner. c) pH sier hvor surt vannet er nå, og ikke hvor mye syre det har på lager. B fører trolig med seg mest metall. Vannmengden må også med, og hva som lever nedstrøms." },
    { grad: 5, sp: "Du skal undersøke om to typer eddik holder det etiketten lover.\na) Lag en plan med utstyr, framgangsmåte, sikkerhet og avfall.\nb) Hvilken indikator velger du, og hvorfor?\nc) Hvor mange paralleller, og hvordan avgjør du om forskjellen fra etiketten er reell?\nd) Lag en tom resultattabell.", svar: "En god plan har fortynning i målekolbe (rundt 20 ganger), 0,1 mol/L NaOH, briller, og minst tre paralleller av hver. b) Fenolftalein, for ekvivalenspunktet er rundt pH 8,7. c) Regn ut usikkerheten. Er avviket større, er det reelt. Er det mindre, kan du ikke si noe. Avfallet er nesten nøytralt saltvann og kan i vasken. d) Kolonner for produkt, parallell, startvolum, sluttvolum, forbruk og konsentrasjon med enheter." }
  ] },
  { navn: "Vekta har siste ord", ferd: ["kj1-gravimetri"], km: "KM6233 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `Titreringen svarte på hvor mye base vannet trenger. Den sa ingenting om sulfat, for sulfat reagerer nesten ikke med base. Til det trengs et annet triks: Få ionet til å bli et fast stoff, og legg det på en vekt. Metoden heter **gravimetrisk analyse**, og den er blant de mest nøyaktige som finnes. I over hundre år var det slik atommassene ble bestemt.

### Felle, filtrere, vaske, tørke, veie

Fra kapittel 6 vet du at bariumsulfat er svært tungtløselig. Har du bariumioner i en prøve med sulfat, blir sulfatet til et hvitt pulver.`,
    { f: felling(), t: "Pulveret er så tungtløselig at pasienter kan drikke det før en røntgenundersøkelse. Løselige bariumsalter er derimot giftige." },
    `Hvert steg finnes for å unngå en bestemt feil:

- **Overskudd av fellingsreagens.** Det må være nok Ba²⁺ til alt sulfatet. Sjekk med en dråpe til når bunnfallet har lagt seg: Kommer det mer hvitt, er du ikke ferdig.
- **Varm løsning og god tid.** Da vokser krystallene seg store nok til at filteret holder på dem.
- **Sugfiltrering.** En pumpe suger væsken gjennom, og bunnfallet blir tørrere.
- **Vask med litt kaldt vann.** Ellers veier du med andre salter som tørker inn.
- **Tørk til konstant masse.** Vei, tørk en time til, og vei igjen. Når to veiinger er like, er vannet borte.`,
    { f: F.bilde("sugfilter", { navn: true, anim: false }), t: "Filteret veies tomt på forhånd. Det glemmer alle én gang." },
    { f: konst(), t: "Etter én time ser pulveret helt tørt ut. Det var det ikke." },
    { eks: "Reidun tilsetter BaCl₂ i overskudd til 25,0 mL av vannet i flaska. Tørt BaSO₄ veier 0,2655 g. Hvor mange gram sulfat er det i en liter?", los: ["$n(\\text{BaSO}_4) = \\dfrac{0{,}2655 \\text{ g}}{233{,}39 \\text{ g/mol}} = 1{,}138 \\cdot 10^{-3}$ mol", "Ett sulfation i hver formelenhet: $n(\\text{SO}_4^{2-}) = 1{,}138 \\cdot 10^{-3}$ mol", "$c = \\dfrac{1{,}138 \\text{ mmol}}{0{,}0250 \\text{ L}} = 45{,}5$ mmol/L", "$45{,}5 \\cdot 10^{-3} \\cdot 96{,}06 = 4{,}37$ g/L", "Rapporten fra gruva har 4,42 g/L som middel. Forskjellen er 1 prosent."] },
    { feil: "Vi finner sulfatet ved å veie bunnfallet: 0,2655 g sulfat i 25 mL.", rett: "Bunnfallet er BaSO₄, og mer enn halvparten av massen er barium. Gå alltid veien om stoffmengden: gram bunnfall → mol bunnfall → mol ion → gram ion." },
    `### Vann som er bygget inn

Mange krystaller har **krystallvann**: vannmolekyler med fast plass i gitteret. De er med i formelen etter et punkt på halv høyde, som i CuSO₄·5H₂O. Varmer du forsiktig, går vannet, og massetapet røper hvor mye det var. Det er også gravimetri, bare uten felling.`,
    { f: krystallvann(), t: "Drypper du vann på det hvite pulveret, blir det blått igjen, og du kjenner varmen med fingeren utenpå glasset." },
    { eks: "2,503 g blått kobbersulfat varmes til konstant masse, 1,602 g. Finn x i CuSO₄·xH₂O.", los: ["Vann: $2{,}503 - 1{,}602 = 0{,}901$ g, og $\\dfrac{0{,}901}{18{,}02} = 0{,}0500$ mol", "CuSO₄: $\\dfrac{1{,}602}{159{,}61} = 0{,}01004$ mol", "$x = \\dfrac{0{,}0500}{0{,}01004} = 4{,}98 \\approx 5$", "x må være et helt tall. Er svaret 4,5, har du ikke varmet nok."] },
    `### Regnskapet som ikke gikk opp

Yonas har fått en idé. Vannet i flaska er elektrisk nøytralt, ellers ville den gitt støt. Da må summen av plussladninger være lik summen av minusladninger. Nå som de har målt sulfatet selv, kan han kontrollere hele etiketten.

Han teller ladninger i en liter: to for hvert jern, tre for hvert aluminium, to for kobber og sink, én for H₃O⁺. På den andre siden er det nesten bare sulfat, med to hver.`,
    { f: ladninger(), t: "En liter gruvevann, ført som et regnskap." },
    `63 på den ene siden og 92 på den andre. Avviket er 29 mmol, og det er altfor stort til å være målefeil. At noe av sulfatet er HSO₄⁻, med bare én ladning, forklarer noen få av dem. Resten har bare én forklaring: Det er noe i vannet som ikke står på etiketten. Det er positivt ladd, det er mye av det, og det feller ikke ut før pH 8,3, for da ville titreringen ha merket det.

Reidun lar dem gruble en dag før hun gir dem et hint: Hva slags ioner slipper *vanlig* stein når syre renner over den? Det er trolig kalsium og magnesium. De er ufarlige, og derfor står de ikke i oversiktene over forurensning. Men konsulentene som tegnet et renseanlegg for Folldal i 2021, skrev at en fullstendig analyse av vannet måtte til før noen kunne bygge. Nå vet du hvorfor. Kalsium og sulfat blir gips, og gips tetter rør.

En kontroll som **ladningsbalansen** koster ingenting. Den bruker tall du allerede har, og den kan avsløre noe ingen lette etter.`,
    { tenk: "Kan ikke Yonas bare ha regnet feil på sulfatet? Hvor mye måtte sulfattallet vært for at regnskapet gikk opp uten et ukjent ion?", svar: "Da måtte det vært 63 : 2 = 32 mmol/L, eller 3,0 g/L. De målte 4,37 g/L, og rapporten sier 4,42. To uavhengige målinger er enige. Da må feilen ligge på den andre siden." }
  ], oppg: [
    { grad: 1, sp: "Hvorfor tørker du bunnfallet helt til to veiinger er like?", svar: "Da vet du at alt vannet er borte. Ellers veier du vann og får for høyt svar." },
    { grad: 1, sp: "Hvilket ion kan du bruke for å felle ut:\na) klorid?\nb) sulfat?\nc) karbonat?", svar: "a) Ag⁺. b) Ba²⁺. c) Ca²⁺ (eller Ba²⁺)." },
    { grad: 2, sp: "5,00 mL sjøvann gir 0,391 g AgCl. Finn konsentrasjonen av klorid i mol/L og g/L.", svar: "0,391 : 143,32 = 2,73 mmol. c = 0,546 mol/L. 0,5456 · 35,45 = 19,3 g/L." },
    { grad: 2, sp: "2,465 g MgSO₄·xH₂O blir til 1,204 g når det varmes. Finn x.", svar: "Vann: 1,261 g = 0,0700 mol. MgSO₄: 1,204 : 120,37 = 0,01000 mol. x = 7." },
    { grad: 3, sp: "Tenk deg at Reidun hadde veid bunnfallet etter én time (0,3124 g).\na) Hvilken sulfatkonsentrasjon ville hun fått?\nb) Hvor stor ble feilen i prosent?\nc) Er dette en tilfeldig eller en systematisk feil?", svar: "a) 0,3124 : 233,39 : 0,0250 = 53,5 mmol/L. b) 18 %. c) Systematisk: Vann gjør alltid svaret for høyt." },
    { grad: 3, sp: "En vannprøve inneholder 23,0 mg/L Na⁺, 40,1 mg/L Ca²⁺, 35,5 mg/L Cl⁻, 48,0 mg/L SO₄²⁻ og HCO₃⁻.\na) Regn ut ladningene i mmol/L for de fire første.\nb) Hvor mye HCO₃⁻ må det være for at regnskapet skal gå opp?", svar: "a) Na⁺: 1,00. Ca²⁺: 2 · 1,00 = 2,00. Cl⁻: 1,00. SO₄²⁻: 2 · 0,500 = 1,00. b) Pluss 3,00, minus 2,00. Det mangler 1,00 mmol/L HCO₃⁻, og det er 61 mg/L." },
    { grad: 4, sp: "Kommunen vil følge sulfat i Folla gjennom et helt år, med én prøve hver uke. Tre metoder er foreslått: gravimetri, teststriper (± 25 %), og et laboratorium som bruker ionekromatografi (± 5 %, pris per prøve).\na) Hva er fordelene og ulempene med hver?\nb) Hva anbefaler du, og hvordan ville du kontrollert den?", svar: "a) Gravimetri er nøyaktig, men tar et døgn per prøve, trenger giftige bariumsalter og mye vann når det er lite sulfat. Striper er raske og billige, men så unøyaktige at de bare fanger store endringer. Laboratoriet er nøyaktig og tåler lave konsentrasjoner, men koster. b) For eksempel laboratoriet hver uke, eller striper hver uke og laboratorium én gang i måneden som kontroll. Begrunnelsen må handle om hva tallene skal brukes til." },
    { grad: 5, sp: "Oda vil finne jernet i flaska gravimetrisk. Hun vil oksidere til Fe³⁺, felle Fe(OH)₃ med base, gløde det til Fe₂O₃ og veie.\na) Hvor mange milligram Fe₂O₃ skal 25,0 mL vann med 17,2 mmol/L jern gi?\nb) Hun feller ved pH 8. Hvorfor blir svaret for høyt?\nc) Foreslå en endring som løser problemet, og en kontroll som viser om den virket.", svar: "a) 0,430 mmol Fe gir 0,215 mmol Fe₂O₃, og 0,215 · 159,7 = 34 mg. b) Aluminium, kobber og sink feller også ut, og hydroksidene veies med. c) Felle ved pH 3–3,5, der bare jern(III) er tungtløselig, og filtrere. Kontroll: måle jern med en annen metode, eller sjekke at det er lite aluminium i det som er veid." }
  ] },
  { navn: "Lys som blir borte", ferd: ["kj1-fotometri"], km: "KM6224 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `Kobberet i Folla er 17,8 mikrogram per liter. For å få et bunnfall på et tidels gram måtte du ha filtrert flere tusen liter elv. Så lite må måles på en annen måte, og den vanligste er lys.

I kapittel 1 så du at elektroner bare kan ta opp bestemte porsjoner energi. Et stoff som tar opp noen av fargene i hvitt lys, får farge av dem som er igjen. Tar det opp oransje, ser det blått ut. De to er **komplementærfarger**.`,
    { tab: [["Vi ser", "Stoffet tar opp", "Bølgelengde"], ["gul", "fiolett", "420 nm"], ["oransje", "blå", "470 nm"], ["rødfiolett", "grønn", "530 nm"], ["blå", "oransje", "610 nm"], ["blågrønn", "rød", "660 nm"]], t: "Omtrentlige verdier. Et stoff tar som regel opp et bredt bånd, ikke én linje." },
    `Et **fotometer** bruker dette til å telle. Det sender lys med én bestemt farge gjennom prøven og måler hvor mye som kommer ut på den andre siden.`,
    { f: lysvei(), t: "Lyset som måles, har fargen prøven tar opp, og ikke fargen den har." },
    `Andelen som slipper gjennom, kalles **transmisjon**, $T$. Den er lett å forstå, men vanskelig å regne med. Setter du to like glass etter hverandre, og hvert av dem slipper gjennom halvparten, kommer det en firedel ut. Tre glass gir en åttedel. Derfor bruker vi en størrelse som øker like mye for hvert glass.`,
    { f: kuler(), t: "Dobbelt så mye stoff i veien gir dobbelt så stor absorbans." },
    { regel: `**Absorbans:** $A = -\\lg T$

**Beers lov:** $A = \\varepsilon \\cdot c \\cdot l$

Her er $c$ konsentrasjonen, $l$ er bredden på glasset (oftest 1 cm), og $\\varepsilon$ (epsilon) sier hvor sterkt stoffet tar opp lys ved den bølgelengden.`, navn: "Fra lys til konsentrasjon" },
    `Loven kalles også Lambert–Beers lov. Den gjelder for fortynnede løsninger. Blir absorbansen mer enn omtrent 1, kommer det mindre enn ti prosent av lyset fram, og måleren får for lite å arbeide med. Da må prøven fortynnes.

### Slik ble mandagene til

I kapittel 8 målte klassen jern(II) i tre flasker hver mandag i åtte uker. Fe²⁺ har nesten ingen farge, så de måtte lure den fram. Stoffet fenantrolin binder seg til jern(II), tre molekyler rundt hvert ion, og komplekset er sterkt oransje. Fe³⁺ gir ikke denne fargen. Metoden *velger ut* det ene ionet, midt blant alt det andre i vannet.

Først lager de en **standardkurve**: fem løsninger der de vet konsentrasjonen, målt på samme måte. Fotometeret nullstilles med en **blindprøve** som har alt unntatt jern. Da trekkes fargen til vannet, kjemikaliene og glasset fra.`,
    { f: std(), t: "Fem kjente løsninger gir linjen. Så leses den ukjente av." },
    { eks: "Vann fra flaske B fortynnes 250 ganger og måles med fenantrolin. Standardkurven er $A = 0{,}199 \\cdot c$, med $c$ i mg/L. Prøven gir $A = 0{,}733$. Hvor mange mmol/L Fe²⁺ er det i flaska?", los: ["I den fortynnede prøven: $c = \\dfrac{0{,}733}{0{,}199} = 3{,}683$ mg/L", "I flaska: $3{,}683 \\cdot 250 = 921$ mg/L", "$\\dfrac{921 \\text{ mg/L}}{55{,}85 \\text{ g/mol}} = 16{,}5$ mmol/L", "Det er dette tallet som står først i grafen over de tre flaskene."] },
    `Hvorfor 250 ganger? Uten fortynning ville absorbansen vært over 180, og det betyr at ikke ett eneste foton slapp gjennom. Hele serien må holde seg mellom omtrent 0,1 og 1. De siste mandagene, da det var lite jern igjen i flaske B, fortynnet de bare 100 ganger.`,
    { feil: "Absorbansen er 1,9 og standardkurven slutter på 1,0, så vi forlenger linjen med linjal.", rett: "Du vet ikke at den fortsetter rett. Fortynn prøven til den havner *innenfor* de punktene du har målt, og gang opp etterpå." },
    `### Når det er enda mindre

Fotometri på farger klarer jern og kobber ned til noen tideler av et milligram per liter. Folla har nesten fire tusen ganger mindre kobber enn flaska, og da må laboratoriene lese atomene selv. I **atomabsorpsjon** sprayes prøven inn i en flamme, slik at stoffet blir til frie atomer. Lampen er laget av det grunnstoffet man leter etter. En kobberlampe sender ut nøyaktig de linjene som kobberatomer tar opp, og alt annet i vannet er usynlig for den. Andre instrumenter gjør prøven om til ioner i et svært varmt plasma og sorterer dem etter masse. De kan finne milliarddeler.

Spektroskopi svarer altså på to spørsmål. **Hvor** linjene ligger, sier hva som er der. **Hvor mye** lys som er borte, sier hvor mye det er. Det første er kvalitativt og det andre kvantitativt, og det er de samme sprangene mellom energinivåer som ligger bak.`,
    { gjor: `Du trenger seks like glass, en mørk saft eller te, vann, et hvitt ark og en mobil.

1. Lag løsninger med 1, 2, 3, 4 og 5 spiseskjeer te i like mye vann til sammen. Det er standardene.
2. Få noen til å lage en ukjent uten å si hvor mye de tok.
3. Ta bilde av alle på hvitt ark i jevnt lys, og finn hvor den ukjente hører hjemme.
4. Bruk gjerne en app som leser av fargeverdier. Lag en graf. Blir den rett?
5. Hvor presist traff du? Hva må være likt for at sammenligningen skal holde?`, navn: "Øyet som fotometer" },
    `### Etiketten så langt`,
    { f: etikett(10), t: "Den siste linjen er fylt ut. Nå vet klassen hva som er i flaska, og hva som skal til for å gjøre noe med det." }
  ], oppg: [
    { grad: 1, sp: "En løsning er blå. Hvilken farge bør lyset i fotometeret ha?", svar: "Oransje, rundt 610 nm. Det er det stoffet tar opp." },
    { grad: 1, sp: "Finn absorbansen når det slipper gjennom:\na) 10 prosent\nb) 50 prosent\nc) 1 prosent", svar: "a) 1. b) 0,30. c) 2." },
    { grad: 2, sp: "For Cu²⁺ i vann er ε = 12 L/(mol · cm) ved 800 nm.\na) Finn A når c = 0,050 mol/L og l = 1,0 cm.\nb) Hvor mye av lyset slipper gjennom?", svar: "a) 0,60. b) T = 10⁻⁰·⁶ = 0,25, altså 25 prosent." },
    { grad: 2, sp: "En prøve er fortynnet 50 ganger og gir A = 0,455 på standardkurven A = 0,199 · c (mg/L). Hvor mye jern var det i den opprinnelige prøven?", svar: "0,455 : 0,199 = 2,29 mg/L. Ganger 50: 114 mg/L." },
    { grad: 3, sp: "Etter fire uker gir flaske B, fortynnet 250 ganger, A = 0,489.\na) Regn ut Fe²⁺ i mmol/L.\nb) Sammenlign med grafen i kapittel 8.\nc) Etter åtte uker var det 6,1 mmol/L. Hvilken absorbans ville det gitt med samme fortynning? Hvorfor valgte de 100 ganger?", svar: "a) 2,457 mg/L · 250 = 614 mg/L, altså 11,0 mmol/L. b) Det stemmer. c) 6,1 · 55,85 : 250 = 1,36 mg/L gir A = 0,27. Med 100 ganger blir den 0,68. Da er utslaget større og den relative usikkerheten mindre." },
    { grad: 3, sp: "Yonas vil måle kobberet i flaska (1,07 mmol/L) direkte, med ε = 12 L/(mol · cm) og 1 cm glass.\na) Hva blir absorbansen?\nb) Fotometeret viser ± 0,005. Hvor stor blir den relative usikkerheten?\nc) Foreslå to måter å gjøre det bedre på.", svar: "a) 0,013. b) Nesten 40 prosent. c) Lengre lysvei, eller et stoff som binder kobber og gir sterkere farge. Jernet i vannet har også farge og må fjernes først. Eller en helt annen metode, som atomabsorpsjon." },
    { grad: 4, sp: "En app lover å «måle vannkvaliteten med mobilkameraet». Du legger en teststripe på et kort og tar bilde.\na) Hva kan appen faktisk måle?\nb) Nevn tre ting som kan gi feil svar, og si hvilke som er systematiske.\nc) Hvordan kan du teste den med det du har på skolen?", svar: "a) Fargen på stripen, og bare det stripen reagerer på. b) Lyset i rommet, kameraets automatiske farger, gammel stripe, for kort ventetid. Lys og kamera gir ofte samme feil hver gang, altså systematisk. c) Lag kjente løsninger, for eksempel med ulik pH, mål dem med appen og med kalibrert utstyr, og lag en graf over forskjellen." },
    { grad: 5, sp: "Du skal finne ut om vannet i et kobberrør hjemme inneholder mer kobber om morgenen enn etter at det har rent en stund.\na) Skriv spørsmål, hypotese og begrunnelse.\nb) Velg metode. Grensen i drikkevann er 2,0 mg/L. Er fotometri av Cu²⁺ uten fargestoff godt nok?\nc) Beskriv prøvetaking, standarder, blindprøve og paralleller.\nd) Hva kan du konkludere hvis begge prøvene er under det du kan måle?", svar: "a) For eksempel: Vann som har stått, har vært lenger i kontakt med røret. b) Nei: 2,0 mg/L er 0,031 mmol/L og gir A = 0,0004. Det må et fargestoff eller et laboratorium til. c) Første glass om morgenen og etter to minutter, over flere dager, samme type flaske, blindprøve av destillert vann. d) Bare at begge er lavere enn deteksjonsgrensen. Ikke at de er like, og ikke at de er null." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6233 KM6235 KM6238", antall: 0, inn: [
`De tre foregående delene har hver sin metode, og oppgavene der sa alltid hvilken. Her må du velge selv. Begynn med hva du *vil* vite, og hvor mye det omtrent er av det. Som regel blir det bare én metode igjen.`,
    { tab: [["Du vil vite …", "metode", "trenger omtrent"], ["hvor mye syre eller base", "titrering", "1 mmol/L eller mer"], ["hvor mye sulfat eller klorid", "gravimetri", "nok til 0,1 g bunnfall"], ["hvor mye krystallvann", "varme og veie", "et par gram"], ["lite av et stoff med farge", "fotometri", "noen tideler mg/L"], ["svært lite av et metall", "atomabsorpsjon", "mikrogram per liter"], ["om noe *er* der", "flammeprøve, felling", "noen dråper"]] },
    { eks: "1,000 g av et hvitt pulver er en blanding av NaCl og Na₂CO₃. Det løses til 100 mL. Hvordan finner du ut hvor mye Na₂CO₃ det er i det?", navn: "To metoder på samme pulver", los: ["**Hva skiller de to?** Karbonat er en base, og det felles av Ba²⁺. Klorid gjør ingen av delene. Da finnes det to veier.", "**Titrering:** 20,0 mL trenger 15,08 mL 0,100 mol/L HCl. $\\text{CO}_3^{2-} + 2\\,\\text{H}^+ \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O}$", "$n = \\dfrac{1{,}508}{2} = 0{,}754$ mmol i 20 mL, altså 3,77 mmol i 100 mL. Ganget med 105,99 g/mol blir det 0,400 g.", "**Indikator:** Løsningen er sur av CO₂ når alt karbonatet er brukt opp. Metyloransje passer, fenolftalein skifter for tidlig.", "**Felling:** 50,0 mL gir 0,3731 g BaCO₃. Det er 1,891 mmol, og 3,78 mmol i alt: 0,401 g.", "**Svar:** 40 masseprosent. To metoder som kan ta feil på ulike måter, er enige."] },
    `Var de *uenige*, hadde du lært enda mer. Hadde fellingen gitt mye mer enn titreringen, kunne det vært sulfat i pulveret. Det felles også av barium, men er nesten ikke en base.

### Hvilken vei går feilen?

Det er lite verdt å si at noe «kan ha påvirket resultatet». Si hvilken vei.`,
    { tab: [["Det som skjedde", "Svaret blir"], ["NaOH har stått åpent og tatt opp CO₂", "for høyt"], ["Bunnfallet var ikke helt tørt", "for høyt"], ["Litt bunnfall gikk gjennom filteret", "for lavt"], ["Fingeravtrykk på glasset i fotometeret", "for høyt"], ["Kolben var våt da prøven ble tilsatt", "uendret"], ["Pipetten var våt av vann", "for lavt"]] },
    `### To svar på samme spørsmål

*«Dere fikk 0,98 mol/L, og på flasken står det 1,00. Hva gjorde dere galt?»*`,
    { les: "Middels svar", tekst: `Vi har nok lest av feil eller sølt litt. Neste gang skal vi være mer nøye.` },
    { les: "Godt svar", tekst: `Kanskje ingenting. Avviket er 2 prosent. Titrerløsningen er oppgitt med 1 prosent usikkerhet, og pipetten og avlesningen gir omtrent 1 til. Da er 0,98 og 1,00 samme svar innenfor det vi kan måle. Var avviket like stort og samme vei hver gang, ville jeg sett etter noe systematisk: at titrerløsningen er mer konsentrert enn det som står, eller at vi stopper for tidlig. Det kan prøves med en ny løsning. Søl tror jeg ikke på, for da ville parallellene sprikt.` },
    `Den første innrømmer en feil som kanskje ikke finnes. Den andre regner først, og spør etterpå. Legg merke til at den også *avviser* en forklaring, og sier hvorfor.

### Fire feller

- **Å glemme å gange opp.** Er prøven fortynnet 20 ganger, er svaret 20 ganger større enn det du målte.
- **Å bruke 1 : 1 på alt.** Svovelsyre gir fra seg to protoner, og sitronsyre tre.
- **Å forlenge standardkurven.** Du vet bare noe om området du har målt i.
- **Å blande presis og nøyaktig.** Tre like svar kan være like gale alle tre.

### Arket på veggen

Oda har funnet noe i en fotnote. I rapportene står det hvor mye kobber det er i vannet *i alt*. Instrumentet sprayer prøven inn i noe så varmt at alt blir til frie atomer, og så teller det dem.

«Men i elva er det jo ikke atomer», sier hun. «Noe er Cu²⁺, noe sitter på rustkorn, og noe henger fast i humus. Maskinen ser ikke forskjell.»

Yonas ser på streken han satte i høst, under **(aq)**. Så skriver han et nytt spørsmål på arket: **Hvor mye av kobberet er løst og fritt?**

Det er ikke en forklaring. Det er noe bedre, for nå vet de hva de skal lete etter.`
  ], oppg: [
    { grad: 1, sp: "Skriv hva du måler i:\na) en volumetrisk titrering\nb) en gravimetrisk titrering\nc) en gravimetrisk analyse\nd) fotometri", svar: "a) Volumet av titrerløsningen. b) Massen av titrerløsningen. c) Massen av et bunnfall eller et massetap. d) Hvor mye lys som blir tatt opp." },
    { grad: 2, sp: "Velg metode, og begrunn med én setning:\na) hvor mye syre det er i en flaske eplejuice\nb) hvor mye krystallvann det er i et salt\nc) hvor mye jern det er i drikkevann (rundt 0,1 mg/L)\nd) om det er natrium i en prøve.", svar: "a) Titrering: nok stoff og en kjent reaksjon. b) Gravimetri: varm og vei. c) Fotometri med fargestoff eller atomabsorpsjon: for lite til de andre. d) Flammeprøve: spørsmålet er bare om det er der." },
    { grad: 2, sp: "«Vi fikk 12,31, 12,29 og 12,30 mL, så svaret er helt sikkert riktig.» Hva mangler i resonnementet?", svar: "Tallene er presise. Er titrerløsningen feil laget, eller indikatoren feil valgt, er alle tre like gale. En kontroll med en kjent prøve eller en annen metode må til." },
    { grad: 3, sp: "20,0 mL fortynnet svovelsyre trenger 14,60 mL 0,100 mol/L NaOH. Fra en like stor prøve av den samme syren felles 0,170 g BaSO₄.\na) Regn ut konsentrasjonen på begge måter.\nb) Stemmer de overens?", svar: "a) Titrering: 1,460 mmol NaOH, 0,730 mmol syre, 0,0365 mol/L. Felling: 0,170 : 233,39 = 0,728 mmol, 0,0364 mol/L. b) Ja, forskjellen er 0,2 prosent. To metoder med ulike feil gir samme svar, og det er et sterkt argument." },
    { grad: 3, sp: "En gruppe skal titrere eddik og har glemt å fortynne. De bruker 5,00 mL eddik (1,2 mol/L) og 0,100 mol/L NaOH i en byrette på 50 mL.\na) Hva går galt?\nb) Hva gjør de?", svar: "a) 6,0 mmol syre trenger 60 mL, og byretten er tom før de er i mål. b) Fortynne eddiken ti eller tjue ganger i målekolbe, eller bruke sterkere base." },
    { grad: 4, sp: "Hvorfor måtte prøven fra flaska kokes med peroksid før titreringen? Forklar med kunnskap fra kapittel 8 og 9.", svar: "Fe²⁺ oksideres svært sakte i surt vann (høy aktiveringsenergi). Ved pH 8,3 går det raskere, men fortsatt sakte nok til at pH synker mens man venter. Fe³⁺ feller ut med en gang og gir fra seg H⁺. Med alt som Fe³⁺ blir endepunktet stabilt." },
    { grad: 5, sp: "Du får en flaske med ukjent innhold: klart, fargeløst vann med pH 3,2. Du har titrerutstyr, sølvnitrat, bariumklorid, en vekt og en flamme til flammeprøve.\na) Lag en rekkefølge for undersøkelsene, og begrunn den. Tenk på hvor mye av prøven hver av dem bruker.\nb) Hvordan kan ladningsbalansen brukes til slutt?\nc) Hva kan du ikke finne ut med dette utstyret?", svar: "a) Først det som bruker minst: flammeprøve med noen dråper. Så prøvene med Ag⁺ og Ba²⁺ i små mengder, for å se hvilke anioner som er der. Deretter titrering, og til slutt gravimetri på det anionet du fant. b) Summen av plussladningene du kjenner, skal være lik summen av minusladningene. Er den ikke det, mangler det et ion. c) For eksempel metaller i små mengder, stoffer uten ladning, og hvilken syre det er hvis den er svak." }
  ] }
  ],
  sam: [
"**Titrering:** $n = cV$ for den kjente løsningen, så likningen, så prøven. Husk fortynningen.",
    "**Ekvivalenspunktet** er der mengdene stemmer. **Endepunktet** er der fargen skifter.",
    "Med svak syre er ekvivalenspunktet over pH 7. Velg indikator etter det.",
    "**Gravimetri:** felle, filtrere, vaske, tørke til konstant masse, veie. Gå alltid veien om stoffmengden.",
    "**Fotometri:** $A = -\\lg T$ og $A = \\varepsilon c l$. Lag standardkurve, og fortynn til du havner innenfor den.",
    "En **blindprøve** har alt unntatt det du leter etter.",
    "**Ladningsbalansen** kan avsløre ioner ingen har målt.",
    "En feilkilde skal ha et navn, en retning og en størrelse. Like svar er **presise**, men ikke nødvendigvis **nøyaktige**."
  ],
  samf: fig(640, 300, [["titrering", "drypp til alt har reagert", "n = c · V, eller n = c · m", LYSROD], ["felling", "felle, filtrere, tørke, veie", "gram → mol → mol ion → gram", LYSGRA], ["fotometri", "A = ε · c · l", "les av på en standardkurve", LYSGRONN], ["balanse", "pluss skal være lik minus", "avslører ioner du ikke målte", LYSBLA], ["flaska", "65 ± 1 mmol OH⁻ per liter", "tjue ganger det pH viser", "#f3d3b8"]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 20, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: titrering, felling, fotometri, ladningsbalanse og resultatet for flaska")
}
]];
}
