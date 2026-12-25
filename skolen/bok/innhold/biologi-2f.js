/* Biologi 2, kapittel 6. Evolusjon. Kilder: Hardy 1908, PKU: Oslo universitetssykehus. Grants finker 1977: Open University og National Geographic. Bjørkemåleren: Cook m.fl. 2012. Røya i Fjellfrøsvatnet: Klemetsen m.fl. 1997, Knudsen m.fl. 2006. Småblank: Sandlund m.fl. 2014. Oppdrettslaks i elv: Fleming m.fl. 2000, Diserud m.fl. 2023. Mennesker: Lewontin 1972, Rosenberg m.fl. 2002, Kyllingstad 2021 (Sannhets- og forsoningskommisjonen). Tana: Czorlich m.fl. 2018 og 2022. Simuleringen er kjørt (sim6.py), og kurvene er utskriften. Tegnesakene kommer fra biologi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart } = BOKER["biologi-2"].v;
const DRIFT = [["5045404554595959504040596469544054405445353530304030404574847969746974799489798484", "5040405459455069747464594545455040200500000000000000000000000000000000000000000000", "5064646474646974949494948994949999999999999999999999999999999999999999999999999999", "5054596969697964595050505469645954646974695450504550452020252530202525153020353059", "5025150510100000000000000000000000000000000000000000000000000000000000000000000000"], ["5051514941363937363731333030353935414848535355595553545454525148434850465151464243", "5049505251464446434141393536363641434949505148555556605959585045514848505256596059", "5049505055555855545347464745444443463843393232333740414238404146464444454244414344", "5051515353555256554844464340444344464747484851504950505656616564605660636570717270", "5051565558555557606160565150535258586065625957526053474740464645464041383330343237"], ["5049494748474746464646464746444443434443414040393938393838383940403938363738373738", "5050484645474645444545444645464546464647454544434343434243434443434344444546474545", "5048494949485051525152514950494951505048485049484744424343434344444443424142434141", "5049484950504950484949505050495251515352525253535252515150494746474545454446434344", "5049494949494848454647474847504948474747474849494848495051515151525049504949505253"]];
const driftfig = i => { const p = DRIFT[i], N = [10, 100, 1000][i], X = g => 46 + g * 8.6, Y = v => 172 - v * 132, f = ["#2d6db3", "#e07b2c", "#3f8a57", "#c4402f", "#6b56a8"]; return fig(400, 214, R(46, 40, 344, 132, "#fff", 0, 0) + [0, .5, 1].map(v => strek(`M46 ${Y(v)}H390`, S, 1, 'opacity=".25"') + TX(38, Y(v) + 6, tall(v), { s: 17, a: "end", v: 500 })).join("") + p.map((k, j) => strek("M" + Array.from({ length: 41 }, (_, g) => `${rd(X(g))} ${rd(Y(+k.slice(2 * g, 2 * g + 2) / 99))}`).join("L"), f[j], 2.4)).join("") + strek("M46 34V172H394", S, 2) + TX(46, 20, `N = ${N}`, { s: 20, a: "start" }) + [0, 20, 40].map(g => TX(X(g), 194, g, { s: 17, v: 500 })).join("") + TX(300, 210, "generasjon", { s: 17, v: 500 }), `Fem kurver over allelfrekvensen i 40 generasjoner med ${N} individer`, 430); };
const hwrute = (p = .6) => { const q = 1 - p, A = 300, a = A * p, b = A * q, X = 78, Y = 58; const c = (x, y, w, h, t, v, f) => R(x, y, w, h, f, 0, 2) + TX(x + w / 2, y + h / 2 - 3, t, { s: 21 }) + TX(x + w / 2, y + h / 2 + 22, v, { s: 18, v: 500 }); return fig(430, 372, TX(X + A / 2, 18, "egget får", { s: 18, v: 500 }) + TX(X + a / 2, 46, `A (${tall(p)})`, { s: 19 }) + TX(X + a + b / 2, 46, `a (${tall(q)})`, { s: 19 }) + TX(X - 8, Y + a / 2, "A", { s: 19, a: "end" }) + TX(X - 8, Y + a / 2 + 22, `(${tall(p)})`, { s: 18, a: "end" }) + TX(X - 8, Y + a + b / 2, "a", { s: 19, a: "end" }) + TX(X - 8, Y + a + b / 2 + 22, `(${tall(q)})`, { s: 18, a: "end" }) + c(X, Y, a, a, "AA", tall(rd(p * p)), "#cfe0f2") + c(X + a, Y, b, a, "Aa", tall(rd(p * q)), "#f6e2bd") + c(X, Y + a, a, b, "Aa", tall(rd(p * q)), "#f6e2bd") + c(X + a, Y + a, b, b, "aa", tall(rd(q * q)), "#f3c6b8"), `Kvadrat delt i fire. AA ${tall(rd(p * p))}, Aa to ganger ${tall(rd(p * q))} og aa ${tall(rd(q * q))}`, 430); };
const utvalgfig = () => { const k = (m, s, h) => x => h * Math.exp(-((x - m) ** 2) / 2 / s / s), v = (f, x0, fyll, st, dash = "") => { const l = Array.from({ length: 61 }, (_, i) => [x0 + i * 3.1, 150 - f(i / 60)]); return P("M" + l.map(([x, y]) => `${rd(x)} ${rd(y)}`).join("L"), fyll, 3, st, dash); }; const r = [["rettet", k(.42, .12, 78), k(.6, .12, 78)], ["stabiliserende", k(.5, .16, 62), k(.5, .085, 100)], ["splittende", k(.5, .13, 74), x => k(.28, .09, 62)(x) + k(.72, .09, 62)(x)]]; return fig(640, 196, r.map(([n, a, b], i) => { const x = 10 + i * 214; return v(a, x, "none", GRA, 'stroke-dasharray="6 6"') + v(b, x, "rgba(224,123,44,.18)", ORANSJE) + strek(`M${x - 4} 150h194`, S, 2) + TX(x + 93, 176, n, { s: 19 }); }).join("") + strek("M14 14h30", GRA, 3, 'stroke-dasharray="6 6"') + TX(52, 20, "før", { s: 17, a: "start", v: 500 }) + strek("M100 14h30", ORANSJE, 3) + TX(138, 20, "etter", { s: 17, a: "start", v: 500 }), "Tre kurver over en egenskap. Rettet: kurven flytter seg. Stabiliserende: den blir smalere. Splittende: den får to topper", 620); };
const roye = (x, y, m) => G(x, y, m, P("M22 40C40 14 84 6 128 14C152 18 170 28 184 34L212 14C206 32 206 48 212 66L184 48C168 60 146 68 118 70C80 73 40 66 22 40Z", "#5f7567", 2.4 / m) + P("M30 50C60 60 110 58 184 46C168 60 146 68 118 70C84 73 48 68 30 50Z", "#e2703a", 0) + P("M92 11C100 -4 116 -4 126 13Z", "#4d6154", 2 / m) + P("M96 70L88 88L112 72Z", "#e2703a", 2 / m) + strek("M88 88L112 72", "#fff", 2.6 / m) + [[70, 28], [92, 24], [84, 38], [112, 30], [134, 26], [124, 40], [150, 34], [104, 44], [66, 42]].map(([a, b]) => C(a, b, 2.6, "#f1e7c4", 0)).join("") + strek("M56 24C62 34 62 48 56 60", S, 1.8 / m) + C(40, 34, 3.6, "#fff", 1.6 / m) + C(40, 34, 1.6, S, 0));
const royefig = () => fig(640, 268, P("M4 40H636V140C560 150 500 170 440 214C400 244 360 258 320 258C270 258 230 236 190 200C130 150 70 140 4 132Z", "#cfe3ee", 0) + P("M4 132C70 140 130 150 190 200C230 236 270 258 320 258C360 258 400 244 440 214C500 170 560 150 636 140V264H4Z", "#cdbfa3", 2) + strek("M4 40H636", BLA, 2.4) + roye(48, 52, .92) + roye(282, 206, .33) + TX(268, 74, "strandrøye: gyter i september", { s: 18, a: "start" }) + TX(268, 98, "blir opptil 40 cm", { s: 17, a: "start", v: 500 }) + TX(320, 162, "dypvannsrøye: gyter i februar", { s: 18 }) + TX(320, 186, "blir opptil 14 cm", { s: 17, v: 500 }) + TX(12, 24, "Fjellfrøsvatnet i Troms", { s: 18, a: "start" }), "Snitt av en innsjø. En stor røye ved stranda og en liten på dypet", 600);
const variasjon = () => { const rad = (y, t, v, f) => { const w = v * 5.8; return TX(4, y - 8, t, { s: 18, a: "start", v: 500 }) + R(4, y, 580, 40, "#e48a8a", 4, 2) + R(4, y, w, 40, f, 4, 2) + TX(4 + w / 2, y + 27, `${v === 94 ? "93–95" : v} % inne i hver gruppe`, { s: 18 }); }; return fig(640, 176, rad(30, "1972: blodtyper og andre proteiner", 85, "#a9cbe8") + rad(120, "2002: 377 steder i DNA-et, 52 folkegrupper", 94, "#a9cbe8"), "To søyler. I 1972 lå 85 prosent av variasjonen inne i gruppene, i 2002 var det 93 til 95 prosent", 620); };
const tanafig = () => { const X = [150, 250, 420, 520], v = [[2.2, "1972"], [1.3, "2014"], [3, "1972"], [2.7, "2014"]], f = ["#7fa9d4", "#2d6db3", "#f0b98a", "#e07b2c"], Y = y => 196 - y * 52; return fig(640, 256, [0, 1, 2, 3].map(y => strek(`M96 ${Y(y)}H600`, S, 1, 'opacity=".2"') + TX(88, Y(y) + 6, y, { s: 17, a: "end", v: 500 })).join("") + v.map(([a, t], i) => R(X[i] - 32, Y(a), 64, a * 52, f[i], 2, 2) + TX(X[i], Y(a) - 8, tall(a), { s: 19 }) + TX(X[i], 218, t, { s: 17, v: 500 })).join("") + strek("M96 30V196H604", S, 2.2) + TX(200, 246, "hanner", { s: 19 }) + TX(470, 246, "hunner", { s: 19 }) + TX(4, 18, "år i havet før første gyting", { s: 17, a: "start" }), "Søyler. Hanner gikk fra 2,2 til 1,3 år i havet, hunner fra 3,0 til 2,7", 560); };
const flaskehals = () => { const r = terning(77), f = ["#2d6db3", "#e07b2c", "#3f8a57", "#eeb43a"]; const klynge = (cx, cy, n, a, b, valg) => seri(n, i => { const v = i * 2.39996, d = Math.sqrt((i + .5) / n); return C(cx + Math.cos(v) * a * d, cy + Math.sin(v) * b * d, 7.5, valg(i), 1.4); }); const m = [0, 0, 0, 0, 1, 1, 1, 2, 2, 3]; return fig(640, 210, klynge(100, 100, 40, 82, 74, () => f[m[Math.floor(r() * 10)]]) + pil(196, 100, 262, 100) + klynge(310, 100, 5, 30, 28, i => f[[0, 1, 1, 0, 1][i]]) + pil(360, 100, 426, 100) + klynge(530, 100, 40, 82, 74, () => f[r() < .4 ? 0 : 1]) + TX(100, 204, "før", { s: 18 }) + TX(310, 204, "fem igjen", { s: 18 }) + TX(530, 204, "mange, men like", { s: 18 }), "Mange kuler i fire farger, så fem kuler i to farger, så mange kuler i bare to farger", 600); };
const laksetre = () => { const Y = i => 26 + i * 40, n = ["laks", "ørret", "røye", "pukkellaks", "regnbueørret"]; return fig(560, 246, strek(`M20 ${(Y(.5) + Y(2.75)) / 2}H60M60 ${Y(.5)}V${Y(2.75)}M60 ${Y(.5)}H260M260 ${Y(0)}V${Y(1)}M260 ${Y(0)}H380M260 ${Y(1)}H380M60 ${Y(2.75)}H150M150 ${Y(2)}V${Y(3.5)}M150 ${Y(2)}H380M150 ${Y(3.5)}H250M250 ${Y(3)}V${Y(4)}M250 ${Y(3)}H380M250 ${Y(4)}H380`, S, 3) + n.map((t, i) => TX(392, Y(i) + 6, t, { s: 19, a: "start" })).join("") + [[60, (Y(.5) + Y(2.75)) / 2], [260, Y(.5)], [150, Y(2.75)], [250, Y(3.5)]].map(([x, y]) => C(x, y, 5, "#eeb43a", 1.8)).join("") + pil(60, 226, 380, 226, GRA, 2.2) + TX(60, 216, "før", { s: 16, a: "start", v: 500 }) + TX(380, 216, "nå", { s: 16, a: "end", v: 500 }), "Slektstre. Laks og ørret er nærmest i slekt. Pukkellaks og regnbueørret er nærmest i slekt, og røye er nærmere dem enn laksen", 560); };
BOKER["biologi-2"].mer = [...(BOKER["biologi-2"].mer || []), () => [

/* ==================== 6 EVOLUSJON ==================== */
{ navn: "Evolusjon", f: tanafig(),
  laer: ["regne på alleler i en hel bestand med Hardy–Weinberg, og si når loven gjelder", "forklare hvordan utvalg, drift, genflyt og mutasjon endrer en bestand", "bruke og tolke en simulering i Python", "forklare hvordan én art blir til to", "forklare hvorfor mennesker ikke kan deles i raser"],
  inn: [
    `Skjellene fra Tana ble samlet inn hvert år fra 1970-tallet. Leser du ringene, får du figuren over. Hannene kom tilbake fra havet etter 2,2 år i snitt da de første prøvene ble tatt. Litt over førti år senere var det 1,3 år.

Ingen laks har bestemt seg for å bli mindre. Ingen har lært det av foreldrene. Likevel er bestanden en annen. Det er det **evolusjon** er: at arveanleggene i en bestand endrer seg fra generasjon til generasjon.

I dette kapitlet skal du lære å *regne* på det. Da må du slutte å se på én familie om gangen og se på hele elva.`
  ],
  del: [
  { navn: "Et felles genlager", ferd: ["bi2-hardyweinberg"], antall: [2, 1, 1, 1, 0], inn: [
    `Mange tror at dominante alleler blir vanligere og vanligere til de tar over. En britisk statistiker lurte på nettopp det i 1908: Hvis korte fingre er dominant, hvorfor har ikke tre av fire korte fingre?

Biologen Reginald Punnett tok spørsmålet med til en venn han spilte cricket med, matematikeren G.H. Hardy. Hardy løste det på noen linjer og skrev nesten unnskyldende i tidsskriftet *Science* at han hadde trodd biologer kjente dette enkle poenget fra før. Legen Wilhelm Weinberg i Stuttgart hadde kommet fram til det samme noen måneder tidligere.

### Kast alt i en bolle

Tenk at alle laksene i en elv legger allelene sine i en bolle. Det er **genlageret**. Andelen A kaller vi $p$, og andelen a kaller vi $q$. Finnes det bare to, er

$$p + q = 1$$

En ny laks er to tilfeldige trekk fra bollen, ett til egget og ett til melken. Sjansen for A begge ganger er $p \\cdot p$. Sjansen for a begge ganger er $q \\cdot q$. Én av hver kan skje på to måter.`,
    { f: hwrute(), t: "Et kvadrat med side 1. De to gule rutene er samme genotype, så Aa er 0,24 + 0,24 = 0,48." },
    { regel: "$$p^2 + 2pq + q^2 = 1$$\n\n- $p^2$ er andelen AA\n- $2pq$ er andelen Aa\n- $q^2$ er andelen aa\n\nUten ytre påvirkning er $p$ og $q$ de samme i neste generasjon. Og i den neste.", navn: "Hardy–Weinberg" },
    `Er det sant at det står stille? Prøv med tallene i figuren. Blant ungene er 0,36 AA og 0,48 Aa. AA gir bare A videre, og Aa gir A halvparten av gangene. Da er andelen A i den nye bollen

$$0{,}36 + \\frac{0{,}48}{2} = 0{,}60$$

Det er akkurat det vi startet med. Dominans i seg selv endrer altså ingenting. Den bestemmer hva du *ser*, ikke hva som arves videre.

### To slags oppgaver

**Du kjenner genotypene.** Da teller du. Hver AA har to A, og hver Aa har én.

$$p = \\frac{2 \\cdot \\text{AA} + \\text{Aa}}{2 \\cdot \\text{alle}}$$

**Du ser bare fenotypene.** Da begynner du *alltid* med de recessive. Bare der vet du genotypen. Andelen aa er $q^2$, så $q$ er kvadratroten.`,
    { eks: "Fenylketonuri (PKU) er en recessiv sykdom som ble oppdaget av den norske legen Asbjørn Følling i 1934. Omtrent 1 av 12 500 nyfødte i Norge har den. Hvor mange er bærere?", navn: "Den skjulte flokken", los: ["**aa:** $q^2 = \\frac{1}{12\\,500} = 0{,}00008$.", "**q:** $\\sqrt{0{,}00008} \\approx 0{,}0089$. **p:** $1 - 0{,}0089 = 0{,}9911$.", "**Bærere:** $2pq = 2 \\cdot 0{,}9911 \\cdot 0{,}0089 \\approx 0{,}018$.", "**Svar:** Omtrent 1,8 %, eller 1 av 56.", "**Tenk etter:** For hver som har sykdommen, er det over 200 som har allelet uten å vite det. De fleste a-ene er gjemt i friske folk. Derfor forsvinner sjeldne recessive alleler nesten aldri av seg selv."] },
    `Alle nyfødte i Norge blir testet for PKU med noen dråper blod fra hælen. Med riktig mat fra første uke utvikler de seg som andre barn. Regnestykket over er en god grunn til at testen er for *alle*: De fleste som får et barn med PKU, har aldri hørt om sykdommen i familien.

### Fem betingelser

Tallene står stille bare hvis

1. bestanden er stor
2. alle parer seg tilfeldig, uten å se på genet
3. ingen mutasjoner lager nye alleler
4. ingen kommer utenfra eller drar
5. ingen genotype gir flere avkom enn andre

Det stemmer nesten aldri helt. Hvorfor er loven da så mye brukt? Fordi den er **nullhypotesen** til biologene. Den sier hvordan det ville sett ut hvis *ingenting* foregikk. Avvik er et spor.`,
    { eks: "Mathias får genotypen til 200 laks fanget i samme elv: 48 er EE, 64 er EL og 88 er LL. Er bestanden i Hardy–Weinberg-likevekt?", navn: "Et avvik som forteller noe", los: ["**p for E:** $\\frac{2 \\cdot 48 + 64}{400} = 0{,}4$. **q for L:** 0,6.", "**Forventet:** $0{,}16 \\cdot 200 = 32$ EE, $0{,}48 \\cdot 200 = 96$ EL, $0{,}36 \\cdot 200 = 72$ LL.", "**Test:** $\\chi^2 = \\frac{16^2}{32} + \\frac{32^2}{96} + \\frac{16^2}{72} = 8 + 10{,}7 + 3{,}6 \\approx 22{,}2$.", "**Frihetsgrader:** Her er det 1, ikke 2. Vi brukte tallene våre til å finne $p$ også, og det koster én til. Kritisk verdi er 3,84.", "**Svar:** Nei. Det mangler heterozygoter.", "**Hva kan det være?** Kanskje er det *to* stammer i elva som gyter hver for seg, en med mest E og en med mest L. Da er hver for seg i likevekt, men blandingen er det ikke."] },
    { feil: "«9 % har den recessive egenskapen, så $q = 0{,}09$.»", rett: "9 % er *individer* med aa, altså $q^2$. Da er $q = 0{,}3$. Spør deg alltid: Er tallet en andel av individene eller av allelene?" },
    { tenk: "Kan du se på p og q alene om bestanden er i likevekt?", svar: "Nei. p og q finnes alltid og er alltid 1 til sammen. Du må sammenligne *genotypene* med $p^2$, $2pq$ og $q^2$, eller følge p over flere generasjoner." }
  ], oppg: [
    { grad: 1, sp: "I en bestand er $p = 0{,}9$. Regn ut $q$ og andelen AA, Aa og aa. Sjekk at summen er 1.", svar: "$q = 0{,}1$. AA: 0,81. Aa: 0,18. aa: 0,01. Sum: 1,00." },
    { grad: 2, sp: "Av 400 snegler har 64 gult hus, som er recessivt. Hvor mange av de andre er bærere, hvis bestanden er i likevekt?", svar: "$q^2 = \\frac{64}{400} = 0{,}16$, $q = 0{,}4$, $p = 0{,}6$. Bærere: $2 \\cdot 0{,}6 \\cdot 0{,}4 = 0{,}48$, altså $0{,}48 \\cdot 400 = 192$ av de 336 andre." },
    { grad: 3, sp: "I en prøve på 200 fisk er 52 EE, 96 EL og 52 LL. Finn p og q, og test om bestanden er i likevekt.", svar: "$p = \\frac{104 + 96}{400} = 0{,}5$ og $q = 0{,}5$. Forventet: 50, 100 og 50.\n$\\chi^2 = \\frac{4}{50} + \\frac{16}{100} + \\frac{4}{50} = 0{,}32$. Mindre enn 3,84 (1 frihetsgrad). Tallene passer med likevekt." },
    { grad: 4, sp: "Omtrent 8 % av menn har rød-grønn fargesynssvakhet, som er X-bundet og recessiv.\na) Hvorfor kan du lese $q$ rett av tallet for menn, uten kvadratrot?\nb) Hvor stor andel av kvinnene er bærere?\nc) Hvor mange kvinnelige bærere er det for hver kvinne med egenskapen?", svar: "a) Menn har bare ett X. Andelen menn med egenskapen er derfor lik andelen X-kromosomer med allelet: $q = 0{,}08$.\nb) $2 \\cdot 0{,}92 \\cdot 0{,}08 \\approx 0{,}147$, altså omtrent 15 %.\nc) Kvinner med egenskapen: $0{,}08^2 = 0{,}0064$. $\\frac{0{,}147}{0{,}0064} = 23$." },
    { grad: 5, sp: "I mellomkrigstiden mente mange at arvelige sykdommer kunne utryddes ved å nekte dem som hadde dem, å få barn. Bruk en recessiv sykdom med $q = 0{,}01$ og vis hvorfor regnestykket ikke går opp. Trekk også inn etikk.", svar: "Andelen syke er $q^2 = 0{,}0001$, altså 1 av 10 000. Bærere er $2 \\cdot 0{,}99 \\cdot 0{,}01 \\approx 0{,}0198$, altså 198 av 10 000. For hver syk er det nesten 200 friske bærere.\nAv alle a-alleler sitter bare 1 % hos de syke (andelen er $q$). Selv om ingen av dem fikk barn, ville $q$ bare gå fra 0,01 til omtrent 0,0099 på én generasjon ($\\frac{q}{1+q}$). Det tar 100 generasjoner å halvere $q$.\nEtikk: Tiltaket krenket mennesker grovt og gav nesten ingen virkning. Og selv om regnestykket hadde gått opp, ville det vært galt. Menneskers rett til å bestemme over egen kropp og familie avhenger ikke av genene deres." }
  ] },

  { navn: "Når tilfeldighetene bestemmer", km: "KM6286", inn: [
    `Kast en mynt ti ganger. Får du sju kron, er det ikke rart. Kast den tusen ganger. Får du sju hundre kron, er det noe galt med mynten.

Slik er det med alleler også. Hvilke av dem som havner i de eggene som overlever, er delvis tilfeldig. I en stor bestand jevner det seg ut. I en liten kan et allel bli borte bare fordi tre fisk møtte en oter. Slike tilfeldige endringer heter **genetisk drift**.

### Prøv selv

Programmet under lar en bestand på $N$ individer leve i mange generasjoner. For hver generasjon trekkes $2N$ alleler fra genlageret. Ingen genotype er bedre enn en annen.`,
    { f: F.kode(["import random", "random.seed(6)", "", "def drift(N, p, generasjoner):", "    kurve = [p]", "    for g in range(generasjoner):", "        antall = 0", "        for i in range(2 * N):", "            if random.random() < p:", "                antall = antall + 1", "        p = antall / (2 * N)", "        kurve.append(p)", "    return kurve", "", "for N in [10, 100, 1000]:", "    for forsok in range(5):", "        k = drift(N, 0.5, 40)", "        print(N, k[10], k[40])"], { ut: ["10 0.4 0.85", "10 0.65 0.0", "10 0.95 1.0", "…"] }), t: "Linjen som begynner med «if random.random()», er hele biologien: Hvert allel i neste generasjon er A med sannsynlighet $p$. Tallet i «seed» gjør at du får de samme tilfeldige tallene hver gang." },
    { f: driftfig(0) },
    { f: driftfig(1) },
    { f: driftfig(2), t: "Programmet er kjørt fem ganger for hver størrelse. Alle startet med $p = 0{,}5$, og ingen av allelene var bedre enn det andre." },
    `Se på $N = 10$. Etter førti generasjoner har to kurver truffet 0 og én truffet 1. Der blir de. Når et allel er borte, kommer det ikke tilbake uten en ny mutasjon. Vi kjørte programmet to tusen ganger til med $N = 10$, og i 81 prosent av dem var det ene allelet borte etter førti generasjoner. Med $N = 100$ skjedde det i en halv prosent.

Driften har ingen retning. De fem kurvene gjorde fem ulike ting. Men den har et *resultat*: Små bestander mister variasjon, og de blir ulike hverandre.`,
    { f: flaskehals(), t: "En flaskehals. Gult og grønt forsvant, og de kommer ikke tilbake selv om bestanden vokser." },
    `### Flaskehals og grunnleggere

Blir en stor bestand plutselig liten, heter det en **flaskehals**. Få overlever, og hvilke alleler de har, er flaks. Starter noen få individer en ny bestand, kalles det **grunnleggereffekt**. Fram til 2008 stammet *hele* den skandinaviske ulvebestanden fra bare tre dyr. Forskere har lest DNA-et til 76 av ulvene og funnet at mellom 10 og 24 prosent av arvestoffet fra de tre var gått tapt etter omtrent tjue år.

**Innavl** betyr at slektninger får avkom sammen. Det endrer ikke $p$ og $q$ i seg selv, men gir færre heterozygoter. Da møtes skjulte, skadelige alleler oftere.

Det er heller ikke alle i bestanden som teller. Går det 500 laks opp en elv, men bare 80 av dem gyter, og noen få store hanner er far til de fleste ungene, blir driften like sterk som i en bestand på langt under 80. Forskere kaller det tallet den **effektive** bestandsstørrelsen. Den er nesten alltid mindre enn det du teller, og det er den som avgjør hvor fort variasjonen forsvinner.

### Genflyt

Individer som kommer utenfra, tar med seg alleler. Det heter **genflyt**. Den gjør bestander *likere* hverandre. Litt genflyt kan redde en liten bestand fra innavl. Mye kan viske ut det som gjorde den spesiell.`,
    { eks: "I en elv er et allel 80 % av genlageret. Hos rømt oppdrettslaks er det 30 %. I hver generasjon er 5 % av gytefiskene rømte. Hvor vanlig er allelet etter 1 og etter 10 generasjoner? Vi antar at de gyter like godt som villaksen.", navn: "Litt, om og om igjen", los: ["**Én generasjon:** $0{,}95 \\cdot 0{,}8 + 0{,}05 \\cdot 0{,}3 = 0{,}775$.", "**Forskjellen** til oppdrettslaksen var 0,5. Hver generasjon blir 95 % av den igjen.", "**Ti generasjoner:** $0{,}3 + 0{,}5 \\cdot 0{,}95^{10} \\approx 0{,}3 + 0{,}5 \\cdot 0{,}60 = 0{,}60$.", "**Svar:** 0,775 etter én, omtrent 0,60 etter ti. Det ser lite ut hvert år, men det går bare én vei.", "**Er antagelsen god?** Nei. Rømt laks gyter dårligere enn vill. Da går det saktere. Men avkommet kan også klare seg dårligere, og det koster villaksen plass og mat."] },
    { feil: "«Drift er det samme som naturlig utvalg, bare saktere.»", rett: "Utvalg skjer fordi noen *passer* bedre. Drift skjer uansett. Du skiller dem ved å se om det samme skjer flere steder. Mister ti små bestander det samme allelet, er det neppe tilfeldig." },
    { tenk: "Hva ville skjedd i programmet hvis du skrev «if random.random() < 0.5» i stedet for «if random.random() < p»?", svar: "Da ville hver generasjon blitt trukket fra en bolle med halvparten av hvert, uansett hva forrige generasjon var. Kurven ville hoppet rundt 0,5 uten å huske noe. Ingen alleler ville gått tapt for godt. Arven er borte." }
  ], oppg: [
    { grad: 1, sp: "Hvilken kraft er det? Velg mellom drift, genflyt, utvalg og mutasjon.\na) En storm tar halvparten av fuglene på en øy, tilfeldig valgt.\nb) Pollen fra en åker blåser over til ville planter.\nc) Mus med lys pels blir oftere tatt av ugler.\nd) En base blir byttet ut i en eggcelle.", svar: "a) drift\nb) genflyt\nc) utvalg\nd) mutasjon" },
    { grad: 2, sp: "Et allel finnes i ett eksemplar i en bestand på 50 dyr. Hva er $p$? Hva er sjansen for at det *ikke* blir trukket én eneste gang når 100 alleler skal trekkes til neste generasjon?", svar: "$p = \\frac{1}{100} = 0{,}01$. Sjansen for å bomme hver gang er $0{,}99^{100} \\approx 0{,}37$. I mer enn én av tre tilfeller er allelet borte alt etter én generasjon." },
    { grad: 3, sp: "Aila endrer programmet slik at $p$ starter på 0,1 og $N$ er 20. Hun kjører det hundre ganger og finner at allelet er borte i de fleste. Hun sier: «Allelet var skadelig.» Hva svarer du?", svar: "Nei. I programmet har ingen genotype noen fordel. Allelet forsvant fordi det var sjeldent og bestanden liten. Et sjeldent allel er nærmere 0 enn 1, så drift tar det oftest bort. For å vise at noe er skadelig må hun sammenligne med det drift alene ville gitt." },
    { grad: 4, sp: "En elv har 40 gytelaks i året, en annen 4000. Begge har fått 3 % rømt oppdrettslaks hvert år. Drøft hvilken elv som er mest sårbar, og bruk både drift og genflyt.", svar: "Genflyten er like stor målt i prosent, så forskyvningen av allelene er omtrent like rask i begge. Men 3 % er omtrent 1 fisk i den lille elva og 120 i den store. I den lille kan det være 0 ett år og 4 et annet, så resultatet svinger mer.\nDrift er mye sterkere i den lille. Den mister sjeldne alleler som kunne vært nyttige, og blir mer innavlet. Da har utvalget mindre å velge i, og det er vanskeligere å «rette opp» innblandingen.\nDen lille er mest sårbar. Samtidig kan litt genflyt fra *nabo-elver* hjelpe den, mens gener fra oppdrett er valgt for et liv i merd." },
    { grad: 5, sp: "Utvid programmet på papir slik at E-allelet har en fordel. La sjansen for å trekke E være $\\frac{p(1 + s)}{1 + ps}$, der $s$ er fordelen.\na) Hvilken linje må endres, og til hva?\nb) Regn ut $p$ etter én generasjon når $p = 0{,}34$ og $s = 0{,}1$, uten drift.\nc) Hvordan ville du brukt programmet til å finne ut om endringen i en virkelig elv kan være drift alene?", svar: "a) Linjen «if random.random() < p:» blir «if random.random() < p * (1 + s) / (1 + p * s):». $s$ må inn som en parameter i funksjonen.\nb) $\\frac{0{,}34 \\cdot 1{,}1}{1 + 0{,}034} = \\frac{0{,}374}{1{,}034} \\approx 0{,}362$.\nc) Sett $s = 0$, bruk elvas egen størrelse og startfrekvens, og kjør like mange generasjoner som i virkeligheten. Gjør det for eksempel 10 000 ganger. Tell hvor ofte endringen blir minst like stor som den du har målt. Skjer det i mindre enn 5 % av kjøringene, er drift alene en dårlig forklaring. Det er samme tankegang som p-verdien. Usikkert er særlig hvor mange fisk som faktisk gyter." }
  ] },
  { navn: "Naturlig utvalg", ferd: ["bi2-seleksjon"], antall: [2, 1, 1, 1, 1], inn: [
    `I 1977 regnet det nesten ikke på den lille øya Daphne Major i Galápagos. Plantene satte få frø. De små, myke frøene tok slutt først. Igjen lå de store og harde.

Forskerne Rosemary og Peter Grant hadde fanget, målt og merket finkene på øya i flere år. Nå kunne de følge hver enkelt fugl. Omtrent 85 prosent døde. De som overlevde, hadde kraftigere nebb enn snittet fra før: rundt 9,9 mm høyt mot 9,2. Og ungene deres, klekket året etter, hadde nebb på rundt 9,7 mm. Evolusjon var målt på ett år.`,
    { f: F.bilde("finker", { anim: false }), t: "Finkene på Galápagos har ulike nebb til ulik mat." },
    `### Fire ting må være på plass

1. **Variasjon.** Fuglene hadde ulike nebb *før* tørken.
2. **Arv.** Foreldre med store nebb får unger med store nebb.
3. **Flere enn det er plass til.** Noen må dø eller la være å få unger.
4. **Forskjell i suksess.** Hvem som klarer seg, er ikke tilfeldig.

Da skjer **naturlig utvalg**, også kalt seleksjon, helt av seg selv. Ingen fugl fikk større nebb av å strekke seg. De med små nebb ble færre.

**Fitness** er hvor mange levedyktige avkom et individ bidrar med, sammenlignet med de andre. Den sterkeste i skogen har fitness null hvis den ikke får unger. Og fitness gjelder *der og da*. Noen år senere kom det svært mye regn på Daphne. Da var det de små frøene det ble mye av, og utvalget snudde.`,
    { f: utvalgfig(), t: "Tre retninger utvalget kan ta. Den vannrette aksen er en egenskap, for eksempel størrelse." },
    `**Rettet** utvalg flytter hele fordelingen, slik tørken gjorde. **Stabiliserende** utvalg gjør at midten klarer seg best. Fødselsvekt er et eksempel. **Splittende** utvalg favoriserer begge ytterkantene. Hanner av laks er nær det siste: Noen blir store og slåss om hunnene. Andre blir kjønnsmodne som små parr i elva og sniker seg til å befrukte egg. De middels store hannene gjør det dårligst av begge deler. (*Rettet seleksjon* betyr det samme som rettet utvalg.)

**Seksuelt utvalg** gjelder egenskaper som gir flere partnere, som kroken på kjeven til en laksehann. **Kunstig utvalg** er når mennesker velger foreldrene. Slik er oppdrettslaksen blitt til. Siden 1970-tallet har avlen valgt de som vokser raskest.`,
    { eks: "E-allelet har frekvensen 0,7 i en elv og L 0,3. Et år overlever 60 % av EE fram til gyting, 80 % av EL og 100 % av LL (målt mot den beste). Hva er frekvensen av L blant dem som gyter?", navn: "Regn ut ett år med utvalg", los: ["**Før:** EE $0{,}49$, EL $0{,}42$, LL $0{,}09$.", "**Gang med overlevelsen:** EE $0{,}49 \\cdot 0{,}6 = 0{,}294$. EL $0{,}42 \\cdot 0{,}8 = 0{,}336$. LL $0{,}09 \\cdot 1 = 0{,}09$.", "**Sum:** $0{,}294 + 0{,}336 + 0{,}09 = 0{,}72$. Så stor del er igjen.", "**L blant de gjenlevende:** hele LL og halve EL: $\\frac{0{,}09 + 0{,}168}{0{,}72} \\approx 0{,}358$.", "**Svar:** Fra 0,30 til 0,36 på én generasjon. Fortsetter det likt, er L over 0,60 etter fem generasjoner."] },
    `### Slik ble et berømt forsøk prøvd om igjen

Bjørkemåleren finnes i en lys og en mørk form. Da sot fra fabrikkene gjorde trærne svarte i England på 1800-tallet, ble den mørke vanligst. Da lufta ble renere, kom den lyse tilbake. Forklaringen var at fugler spiser dem de ser. Bernard Kettlewell viste det med forsøk på 1950-tallet.

Så kom kritikken. Han hadde satt ut for mange på en gang, på steder der de vanligvis ikke sitter. Var svaret galt? Genetikeren Michael Majerus gjorde alt om igjen med færre dyr om gangen, på riktige steder, og satte ut 4864 bjørkemålere over seks år. Fuglene tok flest av de mørke på de rene trærne. Forskjellen var stor nok til å forklare tilbakegangen. Majerus døde før han fikk skrevet det ned, og fire kolleger gav det ut i 2012.

Slik ser god kritikk ut: Noen peker på en svakhet, og noen andre lager et bedre forsøk.`,
    { feil: "«Bakteriene ble resistente fordi de måtte forsvare seg mot antibiotika.»", rett: "Behov lager ikke mutasjoner. Noen få var tilfeldigvis resistente fra før. Medisinen drepte de andre, og de få ble til mange. Variasjonen kommer først, utvalget etterpå." },
    { tenk: "Allelet for sigdcelleanemi gir alvorlig sykdom hos dem som har to. Likevel er det vanlig i områder med mye malaria. Forklar.", svar: "Ett allel gir beskyttelse mot alvorlig malaria uten å gi sykdommen. Heterozygoten klarer seg best av de tre. Da holder utvalget på *begge* allelene. Det heter **heterozygot fordel**. Der det ikke er malaria, forsvinner fordelen, og allelet blir sjeldnere." }
  ], oppg: [
    { grad: 1, sp: "Hvilken type utvalg er det?\na) Lam med middels fødselsvekt overlever oftest.\nb) Harer med hvit vinterpels blir oftere tatt når snøen kommer senere og senere.\nc) Mus på lys sand og mørk lava blir enten lyse eller mørke. De mellombrune blir tatt.", svar: "a) stabiliserende\nb) rettet (mot mindre hvitt, eller senere skifte)\nc) splittende" },
    { grad: 2, sp: "Skriv om setningen slik at den blir riktig: «Giraffene strakte seg etter høye blader, og derfor fikk de lang hals.»", svar: "For eksempel: Noen giraffer hadde litt lengre hals enn andre, og det var delvis arvelig. De fikk mer mat eller flere partnere, og fikk flere unger. Etter mange generasjoner var lange halser vanligst." },
    { grad: 3, sp: "I et felt er 40 % av sneglene brune og 60 % gule. En trost knuser 90 av dem mot en stein: 21 brune og 69 gule. Test om trosten tar dem tilfeldig, og si hva slags utvalg det kan føre til.", svar: "Forventet: $0{,}4 \\cdot 90 = 36$ brune og 54 gule. $\\chi^2 = \\frac{15^2}{36} + \\frac{15^2}{54} = 6{,}25 + 4{,}17 = 10{,}4$. Over 3,84 (1 frihetsgrad). Trosten tar flere gule enn tilfeldighet skulle tilsi.\nDet kan gi rettet utvalg mot flere brune, hvis fargen er arvelig og trosten er en viktig dødsårsak. Om høsten kan det være omvendt, når bakken har gule blader." },
    { grad: 4, sp: "Et allel gir $q = 0{,}4$ i en bestand. Alle med aa dør før de får avkom. AA og Aa klarer seg likt.\na) Regn ut $q$ blant de gjenlevende.\nb) Hva blir andelen aa i neste generasjon?\nc) Forklar hvorfor nedgangen går saktere og saktere.", svar: "a) AA 0,36, Aa 0,48, aa 0,16. Etter: sum 0,84. $q = \\frac{0{,}24}{0{,}84} \\approx 0{,}286$.\nb) $0{,}286^2 \\approx 0{,}082$, altså omtrent 8 %, ned fra 16 %.\nc) Jo sjeldnere a blir, jo større del av dem er gjemt i Aa, der utvalget ikke ser dem. Til slutt rammes nesten ingen." },
    { grad: 5, sp: "Et garn med store masker tar fisk over 5 kg, mens de mindre slipper gjennom. Det brukes i en elv i femti år.\na) Hva slags utvalg er det, og hva venter du skjer?\nb) En fisker sier: «Fisken er blitt mindre fordi det er dårlig med mat i havet.» Hvordan kan du skille de to forklaringene med skjell og DNA?\nc) Et forslag er å *bare* tillate fangst av fisk mellom 3 og 5 kg. Drøft.", svar: "a) Rettet utvalg mot små og tidlig kjønnsmodne. Alleler for sen modning blir sjeldnere, og snittstørrelsen går ned.\nb) Er det *mat*, vokser fisken saktere: Ringene fra havet ligger tettere hos alle, også hos dem med samme genotype, og det kan snu fort. Er det *utvalg*, endrer allelfrekvensen seg over tiårene, og en fisk med samme genotype er like stor som før. Begge kan være sanne samtidig, og da ser du begge deler.\nc) Fordel: De største hunnene, som har mest rogn, får leve. De minste får vokse. Ulempe: Mellomstørrelsen er rammet, og utvalget kan bli splittende. Det er vanskelig å gjennomføre med garn, og fisk som slippes, kan dø. Også et slikt vindu er kunstig utvalg. Et godt svar foreslår å følge med på allelene og endre reglene underveis." }
  ] },

  { navn: "Fra én art til to", ferd: ["bi2-artsdanning"], antall: [2, 1, 1, 1, 1], inn: [
    `I Fjellfrøsvatnet i Troms lever det to slags røye. Den ene holder til ved stranda og i de øvre vannlagene, gyter i september og blir opptil 40 cm. Den andre lever hele livet på dypet, blir aldri over 14 cm og gyter i *februar*, under isen. De svømmer i samme vann, men møtes aldri når det gjelder.

Vannet ble til etter siste istid, for omtrent ti tusen år siden. Er det to arter? Eller én art på vei til å bli to?`,
    { f: royefig(), t: "To former av røye. De spiser ulikt, bor ulikt og gyter med fem måneders mellomrom." },
    `### Hva er en art?

Etter det **biologiske artsbegrepet** er en art en gruppe som kan få *fruktbare avkom* med hverandre i naturen. Det er et godt begrep for mange dyr. Men det sliter:

- Bakterier får ikke avkom med hverandre i det hele tatt.
- Fossiler kan ikke testes.
- Ørret og laks er to arter, men krysser seg av og til, og noen av krysningene kan få avkom.
- Røyene i Fjellfrøsvatnet *kunne* kanskje fått avkom, men gjør det ikke.

Derfor brukes også andre begreper, som går på utseende eller på slektstre. Naturen har ikke skrevet grensene. Vi har satt dem.

### Genflyten må stoppe

Så lenge alleler flyter fritt mellom to grupper, holder de seg like. Skal én art bli til to, må genflyten stoppe.

**Allopatrisk** artsdanning skjer når noe skiller gruppene fysisk: et hav, en isbre, en foss. **Sympatrisk** skjer på samme sted, når gruppene slutter å pare seg med hverandre av andre grunner. Røya i Fjellfrøsvatnet kan være et eksempel på det siste.`,
    { f: F.bilde("artsdanning", { anim: false }), t: "1: én bestand. 2: noe skiller dem. 3: ulikt utvalg, drift og mutasjoner. 4: Møtes de igjen, får de ikke lenger avkom sammen." },
    `**Småblanken** er et norsk eksempel på det første. Øverst i Namsen lever en laks som aldri drar til havet. De voksne er vanligvis 15–20 cm lange. Da landet hevet seg etter istiden, ble fossene for høye til å passere, og bestanden har vært stengt inne i omtrent 9500 år. Den har bare omtrent halvparten så mye genetisk variasjon som sjølaksen lenger nede i samme elv. Forskjellen mellom de to er omtrent like stor som mellom laks fra Europa og laks fra Nord-Amerika.

Likevel regnes den som *samme art*. Den kan få avkom med sjølaks, og det vet vi fordi det har skjedd. Da det ble bygd laksetrapper, kom de sammen igjen. På én strekning falt andelen småblank fra 21 prosent til under 3 på omtrent tjue år.

### Det som holder arter fra hverandre

**Før** befruktning: ulik tid, ulikt sted, ulik sang eller duft, eller kjønnsceller som ikke kjenner hverandre igjen. **Etter:** Fosteret dør, eller avkommet er svakt eller sterilt, som muldyret.

### Én blir mange

Kommer en art til et sted med mange ledige nisjer, kan den bli til flere arter på kort tid. Det heter **adaptiv radiasjon**. Finkene på Galápagos stammer fra én art som kom dit for rundt to millioner år siden. Nå er de rundt sytten, med hvert sitt nebb.

To arter kan også forme *hverandre*, som en parasitt og verten den lever på. Det heter **koevolusjon**. Blir den ene litt bedre, får den andre et nytt press på seg.

### Når kromosomene dobles

Hos planter kan en ny art oppstå nesten på én dag. Hvis alle kromosomene dobles, heter det **polyploidi**. Planten kan da ikke lenger få fruktbare avkom med dem den kom fra. Brødhvete er blitt til slik, i to omganger. Hos dyr er det sjeldent. Men forfaren til alle laksefisker fikk hele arvestoffet doblet for rundt 80–100 millioner år siden, og sporene ligger i genene deres ennå.`,
    { eks: "En hvetetype med 28 kromosomer krysses med et vilt gress med 14. Hvor mange kromosomer får hybriden, hvorfor er den steril, og hva skjer hvis kromosomtallet dobles?", navn: "Slik ble brødhveten til", los: ["**Kjønnscellene** har halvparten: 14 og 7.", "**Hybriden** får $14 + 7 = 21$.", "**Steril:** De sju fra gresset har ingen maker å stille opp med i meiosen. Kjønnscellene får ujevne sett.", "**Doblet:** $2 \\cdot 21 = 42$. Nå har alle en maker, og planten er fruktbar.", "**Svar:** 42 kromosomer. Det er akkurat det brødhvete har."] },
    { f: laksetre(), t: "Slektstreet til noen laksefisker, laget ut fra DNA. Hver prikk er en felles forfar. Les greinene, ikke rekkefølgen på navnene." },
    `### Et tre av bokstaver

Mutasjoner hoper seg opp. Jo lenger siden to arter skilte lag, jo flere forskjeller i DNA-et. Slik kan man tegne slektstrær uten et eneste fossil, og sjekke dem mot fossilene etterpå. At to helt ulike metoder gir samme tre, er noe av det sterkeste som finnes av bevis for evolusjon.

I treet er pukkellaksen nærmere i slekt med *regnbueørreten* enn med laksen vår. Navn sier lite.`,
    { feil: "«Laksen stammer fra ørreten.»", rett: "De har en felles forfar som verken var laks eller ørret. Begge har utviklet seg like lenge siden. Ingen nålevende art er «eldre» enn en annen." },
    { tenk: "Hva kan skje hvis klimaet gjør at strandrøya i Fjellfrøsvatnet gyter senere og dypvannsrøya tidligere?", svar: "Da kan gytetidene overlappe. Er det ingen andre hindre, kan de krysse seg, og genflyten starter igjen. Forskjellene kan viskes ut på noen generasjoner. Eller krysningene kan være dårlig tilpasset begge steder, og da vil utvalget favorisere dem som holder seg til sine egne." }
  ], oppg: [
    { grad: 1, sp: "Allopatrisk eller sympatrisk?\na) En isbre deler en bestand av biller i to.\nb) To former av en insektart lever på hvert sitt frukttre i samme hage.\nc) Noen få fugler blåser ut til en øy.\nd) En plante får doblet kromosomtallet.", svar: "a) allopatrisk\nb) sympatrisk\nc) allopatrisk\nd) sympatrisk" },
    { grad: 2, sp: "Skjer isolasjonen før eller etter befruktning?\na) Froskene kvekker ulikt.\nb) Muldyret er sterilt.\nc) Pollenet vokser ikke på feil arr.\nd) Hybridene dør som larver.", svar: "a) før\nb) etter\nc) før\nd) etter" },
    { grad: 3, sp: "Forskere teller forskjeller i et stykke DNA på 600 baser. A og B: 12. A og C: 48. B og C: 46.\na) Tegn slektstreet.\nb) Fossiler viser at A og B skilte lag for 3 millioner år siden. Når skilte C lag med dem, hvis klokken går jevnt?\nc) Hva kan gjøre anslaget galt?", svar: "a) A og B sitter på samme grein. C går ut lenger nede.\nb) Snitt mot C: 47 forskjeller. $\\frac{47}{12} \\cdot 3 \\approx 12$ millioner år.\nc) Klokken går ikke alltid jevnt: Arter med kort generasjonstid og ulike gener muterer ulikt fort. Samme base kan ha mutert to ganger, så vi teller for få. Fossilet kan være yngre enn selve delingen." },
    { grad: 4, sp: "Er de to røyene i Fjellfrøsvatnet to arter? Argumenter for begge syn, og si hva du ville undersøkt.", svar: "To arter: De gyter til ulik tid og på ulikt sted, og utveksler derfor lite eller ingen gener. De er ulike i størrelse, utseende og mat, og forskjellene er arvelige.\nÉn art: De kan kanskje få fruktbare avkom, og det finnes ikke noe tegn til at krysninger er sterile. Skillet er bare noen tusen år gammelt og kan forsvinne.\nUndersøk: DNA fra mange av begge, for å se om det finnes krysninger. Kunstig befruktning i laboratoriet for å se om avkommet er friskt og fruktbart. Se om de velger egen type når de får velge." },
    { grad: 5, sp: "Laksetrapper har gitt sjølaksen mer plass, men småblanken er i ferd med å bli visket ut. Noen vil stenge trappene. Andre sier: «Det er samme art, så ingenting går tapt.» Drøft med minst tre begreper fra kapitlet.", svar: "«Samme art» er riktig etter det biologiske artsbegrepet, siden de får fruktbare avkom. Men det følger ikke at ingenting går tapt.\nGenflyt: Trappene åpner for alleler fra en mye større bestand. Småblankens særtrekk, som å bli kjønnsmoden uten å dra til havet, kan forsvinne.\nUtvalg: Den er formet av 9500 år i ferskvann. Det kan ikke lages på nytt.\nDrift og innavl: Bestanden er liten og har lite variasjon. Noen vil si at nye gener kan styrke den. Mot det: Den har klart seg lenge, og genene som kommer, er tilpasset et annet liv.\nMotargument: Sjølaksen er også truet, og flere gyteplasser hjelper den. Elveeiere har inntekter av den.\nLøsninger mellom ytterpunktene: stenge noen trapper, sortere fisk i trappa, eller verne en strekning.\nKonklusjonen avhenger av om man vil bevare *arter* eller *variasjon innen arter*. Naturmangfoldloven § 5 sier at målet er at «artene og deres genetiske mangfold ivaretas på lang sikt»." }
  ] },
  { navn: "Kan mennesker deles i raser?", km: "KM6286", inn: [
    `I 1914 og 1921 kom forskerne Kristian og Alette Schreiner til Hellemo i Tysfjord og målte 210 mennesker, de fleste av dem samer. De målte hodeskaller og ansikter. I Valle i Setesdal målte de 261. Stedene var valgt på forhånd: Hellemo skulle være et «kjerneområde» for en «lappisk» rase, Valle for en «nordisk».

Legg merke til rekkefølgen. De *begynte* med rasene og lette etter tegn på dem. Dette var ledende norsk vitenskap. Slike inndelinger ble brukt til å rangere mennesker, og rundt om i Europa til å rettferdiggjøre undertrykking og folkemord.

I dag kan vi stille spørsmålet på riktig måte: Finnes det klare biologiske grupper av mennesker? Med det du har lært i dette kapitlet, kan du svare selv.

### 1. Det meste av variasjonen er inne i gruppene

I 1972 så genetikeren Richard Lewontin på blodtyper og andre proteiner hos folk fra hele verden. Omtrent 85 prosent av variasjonen fantes *inne i* hver folkegruppe. Tretti år senere ble det gjort med 377 steder i DNA-et hos 1056 personer fra 52 folkegrupper. Da var svaret 93 til 95 prosent. Bare 3 til 5 prosent lå mellom de store verdensdelene.`,
    { f: variasjon(), t: "Blått er variasjon mellom folk i samme gruppe. Rødt er det som skiller gruppene fra hverandre." },
    `Ser du på ett tilfeldig sted i DNA-et, er altså to nordmenn nesten like ofte ulike som en nordmann og en japaner.

### 2. Grensene finnes ikke

Går du til fots fra Sør-Europa til Sentral-Afrika, passerer du ingen linje der huden plutselig blir mørk. Den endrer seg litt og litt. Slik gradvis endring kalles en **kline**. Hudfargen følger UV-strålingen: Mørk hud beskytter der sola er sterk, og lys hud lager lettere vitamin D der den er svak.

Blodtyper endrer seg også gradvis, men i *andre retninger*. Det samme gjelder evnen til å tåle melk som voksen, og sigdcelleallelet, som følger malaria og ikke hudfarge. Deler du folk etter hud, får du én inndeling. Deler du etter blodtype, får du en helt annen. Ingen av dem er riktigere enn de andre.

### 3. Vi er en ung og blandet art

Mennesket har levd i Afrika i omtrent 300 000 år. De fleste som bor utenfor, stammer fra grupper som dro ut for rundt 60 000 år siden. Det er kort tid. Og folk har flyttet, handlet og fått barn med hverandre hele veien. Genflyten har aldri stoppet lenge nok.

Afrika har den største genetiske variasjonen av alle verdensdeler. To mennesker fra hver sin kant av Afrika kan være mer ulike i arvestoffet enn en fra Norge og en fra Japan. Å samle alle med mørk hud i én gruppe gir derfor liten mening biologisk, selv om inndelingen virker selvsagt for mange.`,
    { eks: "To grupper er like store. Et allel har frekvensen 0,6 i den ene og 0,5 i den andre. Hvor stor del av variasjonen ligger *mellom* dem? Sammenlign med to grupper der den er 0,9 og 0,2.", navn: "Regn ut hvor ulike to grupper er", los: ["**Mål variasjon** med andelen heterozygote, $2pq$.", "**Inne i gruppene:** $2 \\cdot 0{,}6 \\cdot 0{,}4 = 0{,}48$ og $2 \\cdot 0{,}5 \\cdot 0{,}5 = 0{,}50$. Snitt 0,49.", "**Slått sammen:** $p = 0{,}55$ gir $2 \\cdot 0{,}55 \\cdot 0{,}45 = 0{,}495$.", "**Mellom:** $\\frac{0{,}495 - 0{,}49}{0{,}495} \\approx 0{,}01 = 1\\,\\%$. Gruppene er nesten like.", "**Den andre:** Inne i: 0,18 og 0,32, snitt 0,25. Slått sammen: 0,495. Mellom: $\\frac{0{,}245}{0{,}495} \\approx 49\\,\\%$.", "**Til sammenligning:** Mellom småblank og sjølaks i Namsen er tallet 24 %. Mellom mennesker fra ulike verdensdeler er det 3–5 % med lignende målinger."] },
    `### Hva er sant, og hva er ikke?

Dette betyr *ikke* at alle er like, eller at DNA ikke kan si noe om hvor forfedrene dine kom fra. Bruker du hundrevis av steder samtidig, kan du ofte finne ut hvilken del av verden noen har slekt fra. Men det er et spørsmål om *mer eller mindre*, ikke om bokser. Hvor mange grupper du får, avhenger av hvor mange du ber om.

Det betyr heller ikke at rasisme ikke finnes. Den er virkelig nok, og bygger på en idé uten biologisk grunnlag. Norsk lov forbyr diskriminering på grunn av etnisitet, som blant annet er «nasjonal opprinnelse, avstamning, hudfarge og språk». Ordet rase er ikke med.

### Hva med medisin?

Leger spør av og til hvor familien din kommer fra. Det kan være nyttig, for noen sykdommer er vanligere i enkelte områder. Men *område* er ikke rase. Sigdcelleanemi er vanlig i deler av Afrika, India, Midtøsten og rundt Middelhavet, og sjelden i Sør-Afrika. Den som ser etter hudfarge, kan overse en syk greker og mistenke en frisk xhosa. Best er å se på personens egne gener.`,
    { feil: "«Det finnes hunderaser, så det finnes menneskeraser.»", rett: "Hunderaser er laget av mennesker. Vi har styrt hvem som får valper med hvem, i mange generasjoner, med svært få foreldre. Det er kunstig utvalg og stengt genflyt. Ingen har gjort det med mennesker, og naturen har heller ikke gjort det." },
    { tenk: "En gentest på nett sier at du er «23 % skandinavisk». Hva kan det egentlig bety?", svar: "At omtrent 23 % av stedene de har sett på, ligner mest på folk som bor i Skandinavia *i dag*, i deres egen samling av prøver. Det sier ikke at 23 % av forfedrene dine var skandinaver. Et annet firma med andre prøver kan gi et annet tall. Og «skandinavisk» er en gruppe firmaet har bestemt grensene for." }
  ], oppg: [
    { grad: 1, sp: "Hva er en kline? Gi ett eksempel fra mennesker og ett fra dyr eller planter.", svar: "En egenskap som endrer seg gradvis over et område. Mennesker: hudfarge fra ekvator mot nord. Dyr: Elger er ofte større lenger nord. Planter: Samme art blir lavere jo høyere opp i fjellet den vokser." },
    { grad: 2, sp: "Bruk figuren med de to søylene. Hvor mange prosent av variasjonen lå mellom gruppene i 1972 og i 2002? Hvorfor er ikke tallene like?", svar: "15 % i 1972 og 5–7 % i 2002.\nDe så på ulike deler av arvestoffet (proteiner mot DNA-steder) og på ulike folkegrupper. Steder i DNA-et som varierer svært mye, gir en større andel inne i gruppene. Begge er enige om det viktige: Det aller meste ligger inne i." },
    { grad: 3, sp: "Frekvensen av et allel er 0,3 i en gruppe og 0,4 i en like stor. Regn ut hvor stor andel av variasjonen som er mellom gruppene.", svar: "Inne i: $2 \\cdot 0{,}3 \\cdot 0{,}7 = 0{,}42$ og $2 \\cdot 0{,}4 \\cdot 0{,}6 = 0{,}48$. Snitt 0,45.\nSlått sammen: $p = 0{,}35$, $2 \\cdot 0{,}35 \\cdot 0{,}65 = 0{,}455$.\n$\\frac{0{,}005}{0{,}455} \\approx 1{,}1\\,\\%$." },
    { grad: 4, sp: "«Løpere fra Kenya vinner så mye at det må være genetisk.» Bruk det du kan om utvalg, gruppe og miljø til å vurdere påstanden.", svar: "Gener betyr noe for hvor god en løper kan bli. Men påstanden hopper fra enkeltpersoner til et helt land.\nDe fleste topploperne kommer fra ett lite høydeområde, ikke fra hele Kenya. Variasjonen inne i landet er stor, og Kenya har mange folkegrupper.\nMiljøet er også spesielt: høyde, mye løping fra barndommen, sterke treningsgrupper, forbilder og penger å tjene.\nFor å vise at det er genetisk, måtte man finne varianter som henger sammen med prestasjon *og* er vanligere der, og skille dem fra trening og oppvekst. Det er ikke gjort på en overbevisende måte.\nDet samme argumentet har vært brukt om nordmenn og langrenn. De færreste tror at forklaringen der er et skigen." },
    { grad: 5, sp: "Noen sier at menneskegrupper *må* være raser siden forskerne i 2002 fant fem–seks grupper som passet med verdensdelene. Forklar hva de fant, og hvorfor det likevel ikke betyr at det finnes raser. Bruk minst tre momenter.", svar: "De brukte 377 svært variable steder samtidig og lot et program sortere personene. Når programmet ble bedt om fem eller seks grupper, fulgte de omtrent verdensdelene. Det stemmer.\nMen: 1. Antallet grupper var valgt. Ber man om tre eller ti, får man det. 2. Forskjellen mellom gruppene var bare 3–5 % av variasjonen. Mange små forskjeller sammen kan avsløre opphav, uten at gruppene er særlig ulike. 3. Menneskene var hentet fra steder langt fra hverandre. Med flere prøver fra områdene mellom blir overgangene gradvise. 4. Mange personer hørte delvis til flere grupper.\nEn rase er en gruppe med klare grenser og store forskjeller. Det er ikke det de fant. De skrev selv at det aller meste av variasjonen er inne i gruppene." }
  ] },

  { navn: "Test deg selv", km: "KM6286", inn: [
    `I evolusjon er det lett å fortelle en god historie og vanskelig å vise at den er sann. Derfor er det tallene som teller i dette kapitlet.`,
    { tab: [["Du ser …", "Spør …"], ["andel *individer* med recessiv egenskap", "er det $q^2$? Ta kvadratroten"], ["færre heterozygoter enn ventet", "to stammer blandet? innavl?"], ["samme endring i mange bestander", "utvalg"], ["ulik endring i små bestander", "drift"], ["to bestander blir likere", "genflyt"], ["to grupper møtes, men parer seg ikke", "artsdanning"]], t: "Fra spor til spørsmål." },
    { eks: "Et arkiv har skjell fra 150 laks i en elv i 1980: 24 EE, 72 EL, 54 LL. Fra 2010 finnes 150 til: 44 EE, 74 EL, 32 LL. Har genlageret endret seg, og kan det være drift?", navn: "Fra to konvoluttbunker til et svar", los: ["**L i 1980:** $\\frac{2 \\cdot 54 + 72}{300} = 0{,}60$. **L i 2010:** $\\frac{2 \\cdot 32 + 74}{300} = 0{,}46$.", "**Tell alleler:** 1980: 180 L og 120 E. 2010: 138 L og 162 E. Til sammen 318 L og 282 E av 600.", "**Forventet hvis ingenting er endret:** 159 L og 141 E begge årene.", "**Test:** $\\chi^2 = \\frac{21^2}{159} \\cdot 2 + \\frac{21^2}{141} \\cdot 2 \\approx 11{,}8$. Over 3,84 (1 frihetsgrad).", "**Tolk:** Endringen er ikke bare flaks i hvilke *skjell* vi trakk. Men den kan være drift i *elva*.", "**Simuler:** Tretti år er omtrent fem laksegenerasjoner. Med $N = 200$ og start på 0,6 ble endringen så stor i omtrent 1 % av 4000 kjøringer. Med $N = 50$ skjedde det i 22 %.", "**Svar:** Genlageret har endret seg. I en stor bestand er drift en dårlig forklaring. I en svært liten er den god nok. Vi må vite hvor mange som gyter."] },
    `### Fire forklaringer, i rekkefølge

Når en oppgave spør *hvorfor* en bestand har endret seg, gå gjennom de fire kreftene og skriv hva som taler for og mot hver av dem: mutasjon (nesten alltid for sakte alene), drift (hvor stor er bestanden?), genflyt (kommer det noen utenfra?) og utvalg (hvem får flest avkom, og hvorfor?). Da viser du at du ikke har grepet den første forklaringen som passet.

Får du en graf over en allelfrekvens, så se etter tre ting. Hvor mye spriker punktene fra år til år? Det forteller om drift og om hvor mange som er målt. Er det en retning over lang tid? Og skjer det samme i andre bestander? En kurve som går jevnt nedover i ti elver, er noe helt annet enn en som hopper i én.

Skriv aldri at noe skjer «for at arten skal overleve». Utvalget ser ikke framover, og det bryr seg ikke om arten.

### Konvolutten: hvem flyttet bokstavene?

Forskerne tok fram 1166 skjellprøver fra hovedelva i Tana, fra 1970-tallet til 2014, og leste vgll3 i hver av dem. L-allelet hadde falt fra 66 til 54 prosent. De regnet på om det kunne være drift. Sannsynligheten var 0,4 prosent. I sideelva Inarijoki fant de ingen endring. Noe hadde *valgt*, og det hadde valgt i hovedelva.

De fleste ville gjettet på garna. Store masker tar store fisk, ikke sant? Da de samme forskerne lette etter årsaken, fant de to krefter som dro hver sin vei. Garnfisket i elva hadde virket mot dem som kom *tidlig*. Det bremset utviklingen. Den andre kraften var langt borte: fisket etter lodde i Barentshavet. Når det er lite lodde, straffer det seg å være lenge ute. Og en god del av lodda blir til fôr, også til oppdrettslaks.

Ingen som sto med stang i Tana på 1980-tallet, kunne se det. Det trengtes førti år med konvolutter.

I kapittel 4 fikk du vite at genene i mange elver er blitt likere oppdrettslaksens. Nå kan du si hvorfor det betyr noe. Forskere slapp gytemoden oppdrettslaks og villaks i elva Imsa. Målt over hele livet fikk oppdrettslaksen 16 prosent så mange avkom som den ville. Genene dens er valgt for et liv i merd. I 2023 var det funnet innblanding i 160 av 236 undersøkte bestander, og i 74 av dem var den over 10 prosent. Utvalget kan rydde opp, men det tar tid, og det krever at tilsiget stopper.`,
    { tab: [["En art", "En stamme", "Et sted"], ["Laks fra hele Atlanterhavet kan få avkom med hverandre.", "Småblank og sjølaks i samme elv er like ulike som laks fra to verdensdeler.", "Det er elva som velger. Gener fra et annet sted klarer seg dårligere."]], t: "Tre svar, etter kapittel 6." },
    `Så langt har skjellene snakket om laksen. Men en elv er mer enn laks. I neste kapittel går vi ut og teller det andre.`
  ], oppg: [
    { grad: 1, sp: "Skriv en setning med hvert ordpar.\na) drift, liten bestand\nb) genflyt, likere\nc) utvalg, fitness", svar: "For eksempel:\na) I en liten bestand kan drift ta bort et allel helt tilfeldig.\nb) Genflyt gjør at to bestander blir likere hverandre.\nc) Utvalg fører til at genotyper med høy fitness blir vanligere." },
    { grad: 2, sp: "En recessiv blomsterfarge finnes hos 25 av 100 planter. Finn $q$, $p$ og andelen heterozygote. Hvor mange av de 75 andre plantene er homozygote?", svar: "$q^2 = 0{,}25$, $q = 0{,}5$, $p = 0{,}5$. Heterozygote: 0,50, altså 50 planter. Homozygote dominante: 25." },
    { grad: 3, sp: "En bestand på 20 øgler havner på en ny øy. Etter femti år har alle på øya blå strupe, mens bare 30 % har det på fastlandet. Gi to forklaringer, og et forsøk eller en måling som kan skille dem.", svar: "1. Grunnleggereffekt og drift: De 20 hadde tilfeldigvis mange blå alleler, og resten forsvant.\n2. Utvalg: Blå strupe er en fordel på øya, for eksempel fordi hunnene ser den bedre der.\nSkille dem: Se på andre øyer med samme natur. Er strupen blå på alle, er det utvalg. Se også på DNA som ikke har med fargen å gjøre. Er variasjonen lav overalt, taler det for drift. Eller sett ut like mange av hver på en liten øy og tell unger." },
    { grad: 4, sp: "Et allel i en elv faller fra 0,50 til 0,47 på fire generasjoner. Bestanden er 60 gytefisk. En journalist skriver: «Naturlig utvalg påvist i elva.» Skriv et kort svar til avisen, og si hva som mangler.", svar: "Endringen er 0,03. I en bestand på 60 er det svært vanlig at et allel flytter seg så mye av ren tilfeldighet på fire generasjoner: Usikkerheten er omtrent $\\sqrt{\\frac{0{,}25}{120} \\cdot 4} \\approx 0{,}09$. Funnet kan altså godt være drift.\nDet mangler: hvor mange fisk som ble målt, en test eller simulering mot drift, tall fra flere elver, og en grunn til at allelet skulle være en ulempe.\nSvaret bør være høflig og si hva som *kan* sies: Allelet er litt sjeldnere enn før, og det er ikke vist hvorfor." },
    { grad: 5, sp: "Rømt laks fra oppdrett utgjør ett år 10 % av gytefisken i en elv og null årene etter. Den har allelet M med frekvensen 0,1, mens villaksen har 0,7. Anta at rømt laks får 16 % så mange avkom som vill.\na) Hvor stor del av avkommet stammer fra rømt laks (regn som om de bare parer seg med sine egne)?\nb) Hva blir frekvensen av M i neste generasjon?\nc) Hvorfor er det likevel ikke riktig å si at «naturen ordner opp»? Gi argumenter for begge syn.", svar: "a) Vill: $0{,}90 \\cdot 1 = 0{,}90$. Rømt: $0{,}10 \\cdot 0{,}16 = 0{,}016$. Andel: $\\frac{0{,}016}{0{,}916} \\approx 1{,}7\\,\\%$.\nb) $0{,}983 \\cdot 0{,}7 + 0{,}017 \\cdot 0{,}1 \\approx 0{,}69$. Nesten uendret.\nc) For: Med ett uhell og stor fordel for vill fisk blir virkningen liten, og utvalget fjerner mer hver generasjon.\nMot: I virkeligheten krysser de seg med villaks, og krysningene klarer seg bedre enn rent oppdrett, så genene sprer seg lenger. Rømming skjer ofte flere ganger. Avkommet tar plass og mat selv om det dør, så elva produserer færre. Og i små bestander er utvalget svakt mot drift. Hvor mye som ordner seg, avhenger av hvor ofte det skjer, og hvor stor elva er." }
  ] }
  ],
  samf: flytkort([["mutasjon\nlager nytt", "#e7ebf1"], ["drift\ntrekker lodd", "#dbe8f5"], ["genflyt\nblander", "#cfe3d2"], ["utvalg\nvelger", "#f6e2bd"], ["isolasjon\ngir nye arter", "#f3d3c4"]], { alt: "Mutasjon lager nytt, drift trekker lodd, genflyt blander, utvalg velger, og isolasjon gir nye arter" }),
  sam: [
    "Evolusjon er at allelfrekvensene i en bestand endrer seg fra generasjon til generasjon.",
    "Hardy–Weinberg: p + q = 1 og p² + 2pq + q² = 1. Start med de recessive: q er kvadratroten av andelen aa.",
    "Loven gjelder i stor bestand, med tilfeldig paring, uten mutasjon, vandring og utvalg. Avvik er et spor.",
    "Drift er tilfeldige endringer og er sterkest i små bestander. Et tapt allel kommer ikke tilbake av seg selv.",
    "Genflyt gjør bestander likere. Stopper den, kan én art bli til to.",
    "Utvalg krever variasjon, arv, overskudd og ulik suksess. Variasjonen kommer først, tilfeldig. Utvalget er ikke tilfeldig.",
    "Det meste av menneskers variasjon er inne i hver folkegruppe, og resten er gradvis. Det finnes ikke biologisk grunnlag for raser.",
    "I Tana falt L-allelet fra 66 til 54 prosent på rundt førti år, mer enn drift kan forklare."
  ] }
]];
}
