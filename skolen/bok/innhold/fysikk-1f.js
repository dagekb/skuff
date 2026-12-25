/* Fysikk 1, kapittel 6. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 6 ---------- */
const toturer = () => { const k = 170 / 10000, y0 = 214, T = (x, n, b, r, t) => R(x, y0 - b * k, 84, b * k, ORANSJE, 2, 2) + R(x + 116, y0, 84, r * k, GRONN, 2, 2) + TX(x + 42, y0 - b * k - 8, tall(b), { s: 18 }) + TX(x + 158, y0 + r * k + 22, tall(r), { s: 18 }) + TX(x + 100, 352, `${n}: netto ${tall(t)} kWh`, { s: 19 }); return fig(640, 364, strek(`M20 ${y0}H620`, S, 2.4) + T(70, "tur 1", 9994, 2936, 7058) + T(370, "tur 2", 8144, 5112, 3032) + TX(290, 100, "trukket", { s: 18, f: "#b35c1e", a: "middle" }) + TX(290, 122, "fra ledningen", { s: 18, f: "#b35c1e" }) + TX(120, 256, "gitt tilbake", { s: 18, f: GRONN }) + TX(420, 256, "gitt tilbake", { s: 18, f: GRONN }), "To par med søyler. På tur 1 ble det trukket 9994 kilowattimer og gitt tilbake 2936. På tur 2 ble det trukket 8144 og gitt tilbake 5112"); };
const kjede = () => { const l = [["vann i\nmagasinet", "#cfe0f0"], ["strøm fra\nverket", "#fbf0d8"], ["strøm i\nledningen", "#fbf0d8"], ["arbeid\nved hjulene", "#dcebdf"]]; let u = ""; l.forEach(([t, f], i) => { u += R(4 + i * 162, 54, 126, 70, f, 8, 2) + t.split("\n").map((q, j) => TX(67 + i * 162, 84 + j * 24, q, { s: 18 })).join(""); if (i < 3) u += pil(132 + i * 162, 89, 163 + i * 162, 89, S, 3.4) + TX(148 + i * 162, 40, ["· 0,90", "· 0,92", "· 0,89"][i], { s: 19, f: "#b35c1e" }); }); return fig(640, 190, u + TX(320, 168, "0,90 · 0,92 · 0,89 = 0,74", { s: 21 }), "En kjede fra vann i magasinet til arbeid ved hjulene. Virkningsgradene 0,90, 0,92 og 0,89 ganges sammen til 0,74"); };
const sankeytog = () => { const k = 180 / 10781, y0 = 40, h = [[763, "#9aa7b4", "motstand 763"], [383, "#e9b44c", "tap i motorene 383"], [3071, GRONN, "strøm til ledningen 3071"], [6564, "#d0604c", "varme i bremseklosser 6564"]]; let y = y0, yy = 22, u = R(10, y0, 30, 180, BLA, 0, 2) + TX(10, 268, "stillingsenergi", { s: 18, a: "start" }) + TX(10, 291, "10 781 kWh", { s: 18, a: "start" }); h.forEach(([v, f, t], i) => { const b = v * k, Y = [18, 58, 100, 178][i]; u += `<path d="M40 ${rd(y)}C170 ${rd(y)} 200 ${Y} 330 ${Y}V${rd(Y + b)}C200 ${rd(Y + b)} 170 ${rd(y + b)} 40 ${rd(y + b)}Z" fill="${f}" stroke="${S}" stroke-width="1.4"/>` + TX(344, Y + Math.max(b / 2 + 6, 12), t, { s: 18, a: "start" }); y += b; }); return fig(640, 300, u, "Energien fra Riksgränsen til Narvik på tur 2. 10 781 kilowattimer stillingsenergi deler seg i motstand, tap i motorene, strøm til ledningen og varme i bremseklossene, som er den bredeste strømmen"); };
const KOK = [[30, 12.3], [60, 26.1], [90, 39.8], [120, 53.6], [150, 67.2]];
const kokergraf = () => diagram({ b: 580, h: 340, x: [0, 160, 40], y: [0, 80, 20], xn: "tid på (s)", yn: "temperaturøkning (°C)", serier: [{ p: [[3.04, 0], [160, 71.84]], f: ROD, w: 2.6 }, { p: KOK, linje: false, punkt: true, feil: .8, f: BLA }], ekstra: (X, Y) => TX(X(82), Y(56), "stigningstall 0,458 °C/s", { s: 18, f: ROD, a: "end", halo: "#fff" }) + pil(X(44), Y(6), X(6), Y(0) - 4, S, 2) + TX(X(46), Y(6) + 6, "starter litt for sent", { s: 18, a: "start", halo: "#fff" }), alt: "Temperaturøkningen i vannet mot tida vannkokeren sto på. Fem punkter ligger på en rett linje med stigningstall 0,458 grader per sekund. Linja treffer tidsaksen ved 3 sekunder" });
const orden = () => { const t = terning(23), N = 24, P1 = (x, ordnet) => { let u = ""; for (let i = 0; i < N; i++) { const a = x + 26 + (i % 6) * 43, b = 62 + Math.floor(i / 6) * 34, v = ordnet ? 0 : t() * 2 * Math.PI, l = ordnet ? 25 : 13 + t() * 14; u += C(a, b, 5.5, ordnet ? BLA : ROD, 1.2) + pil(a, b, a + l * Math.cos(v), b + l * Math.sin(v), ordnet ? BLA : ROD, 1.8); } return u; }; return fig(640, 230, R(2, 2, 300, 226, "#eef4fa", 8, 2) + R(338, 2, 300, 226, "#fbeeea", 8, 2) + TX(152, 32, "vogna ruller", { s: 18.5 }) + TX(488, 32, "bremseklossen er varm", { s: 18.5 }) + P1(12, true) + P1(348, false) + TX(152, 214, "ordnet: samme vei", { s: 18, v: 500 }) + TX(488, 214, "uordnet: alle veier", { s: 18, v: 500 }), "Til venstre har alle partiklene fart samme vei. Til høyre peker pilene i alle retninger"); };
const svaret = () => { const k = 230 / 7500, y0 = 262, Bx = (x, a, b, f, t, u2) => R(x, y0 - b * k, 120, (b - a) * k, f, 2, 2) + TX(x + 60, y0 - b * k - 9, t, { s: 19 }) + u2.split("\n").map((q, i) => TX(x + 60, y0 + 24 + i * 22, q, { s: 17.5, v: 500 })).join(""); return fig(640, 314, strek(`M10 ${y0}H630`, S, 2.4) + strek(`M150 ${rd(y0 - 7058 * k)}H290M310 ${rd(y0 - 5208 * k)}H450M470 ${rd(y0 - 3032 * k)}H610`, S, 1.4, 'stroke-dasharray="5 5"') + Bx(20, 0, 7058, ORANSJE, "7058", "tur 1,\nnetto") + Bx(180, 5208, 7058, "#8fb6d9", "−1850", "trakk mindre:\nlot toget rulle") + Bx(340, 3032, 5208, GRONN, "−2176", "ga mer tilbake:\nbremset elektrisk") + Bx(500, 0, 3032, ORANSJE, "3032", "tur 2,\nnetto"), "Fra 7058 kilowattimer på tur 1 trekkes 1850 fordi toget fikk rulle, og 2176 fordi det bremset mer elektrisk. Da er vi på 3032, som er tur 2"); };
const kraftmiks = () => stolper([["vannkraft", 145.5, "#5b88b5", "89,9 %"], ["vindkraft", 13.9, GRONN, "8,6 %"], ["varmekraft", 2.1, "#d0604c", "1,3 %"], ["solkraft", .3, "#eeb43a", "0,2 %"]], { topp: "Strøm laget i Norge i 2025, i alt 161,8 TWh", L: 130, alt: "Strøm produsert i Norge i 2025. Vannkraft 89,9 prosent, vindkraft 8,6, varmekraft 1,3 og solkraft 0,2" });
const samfig6 = () => samfig([
  { t: "Virkningsgrad", f: "#e7eff7", u: TX(16, 72, "η = nyttig : tilført", { s: 19, a: "start" }) + TX(16, 106, "i en kjede: gang", { s: 18, a: "start", v: 500 }) + TX(16, 140, "aldri over 1", { s: 18, a: "start", v: 500 }) },
  { t: "Kvalitet", f: "#e7eff7", u: TX(16, 72, "elektrisk, fart, høyde", { s: 18, a: "start" }) + TX(16, 100, "varm damp", { s: 18, a: "start", v: 500 }) + TX(16, 128, "lunkent vann", { s: 18, a: "start", v: 500 }) + pil(290, 58, 290, 150, S, 3) },
  { t: "To lover", f: "#fbf0d8", u: TX(16, 72, "1. energien er bevart", { s: 18, a: "start", v: 500 }) + TX(16, 106, "2. kvaliteten synker", { s: 18, a: "start", v: 500 }) + TX(16, 140, "varme går fra varmt til kaldt", { s: 18, a: "start", v: 500 }) },
  { t: "Sjekk en påstand", f: "#fbf0d8", u: TX(16, 72, "kW eller kWh?", { s: 18, a: "start" }) + TX(16, 100, "per år eller per time?", { s: 18, a: "start", v: 500 }) + TX(16, 128, "hva er utelatt? hvem sier det?", { s: 17.5, a: "start", v: 500 }) }
], "Fire ruter: Virkningsgrad, energikvalitet, de to lovene og fire spørsmål til en påstand");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Energi\u00adoverganger", f: toturer(),
  laer: ["følge energien gjennom en kjede og regne ut virkningsgraden", "måle virkningsgraden til et apparat", "forklare hva energikvalitet er, og hvorfor den synker", "forklare forskjellen på virkningsgrad og varmefaktor", "sjekke en påstand om energi med tall"],
  inn: [
    `To tog. Samme spor, samme lokomotiv, samme last på noen få tonn nær, ingen stopp underveis. Figuren viser hvor mye strøm hvert av dem trakk fra ledningen, og hvor mye det ga tilbake. Det ene brukte over dobbelt så mye som det andre.

Nå har du nesten alt som trengs for å forklare det. Du vet at lasten og farten er uten betydning. Du vet hvor mye energi det er i spillet, og hvor langt et tog ruller av seg selv. Det som mangler, er å kunne si at en joule ikke er like mye verdt som en annen.`
  ],
  del: [
  { navn: "Virkningsgrad", ferd: ["fy1-virkningsgrad"], antall: [1, 1, 1, 1, 1], inn: [
    `Du har betalt strømregninger i hele ditt liv, eller noen har gjort det for deg. Likevel har du aldri brukt opp en eneste joule. Alt som kom inn gjennom veggen, gikk ut igjen gjennom vinduer, vegger og pipe. Hva var det dere betalte for?

### Nyttig og tilført

Energien er bevart. Men vi setter i gang en energiovergang for å få til noe bestemt, og bare en del av energien havner der vi ville ha den. **Virkningsgraden** $\\eta$ (eta) er denne delen:

$$\\eta = \\frac{E_{\\text{nyttig}}}{E_{\\text{tilført}}} = \\frac{P_{\\text{nyttig}}}{P_{\\text{tilført}}}$$

Den har ingen enhet og oppgis gjerne i prosent. Hva som er *nyttig*, bestemmer du ut fra hva du vil. En glødepære er en elendig lampe, men en utmerket liten ovn.`,
    { f: F.bilde("virkningsgrad", { navn: true }), t: "De to lampene gir like mye lys. LED-pæren trenger 8 J for å gi 3 J lys, glødepæren trenger 60." },
    { tab: [["Overgang", "Nyttig", "$\\eta$ (omtrent)"], ["vannkraftverk", "elektrisk", "0,90"], ["elektromotor i elbil", "bevegelse", "0,90"], ["gasskraftverk", "elektrisk", "0,55"], ["kullkraftverk", "elektrisk", "0,40"], ["vindturbin", "elektrisk", "0,45"], ["bensinmotor", "bevegelse", "0,25"], ["solcelle", "elektrisk", "0,20"], ["muskler", "bevegelse", "0,20"]], t: "Typiske verdier. Nye anlegg er gjerne litt bedre, gamle litt dårligere." },
    `Hvor blir resten av? Nesten alltid til varme. I et kraftverk som brenner gass, må mye varme ut i sjø eller luft. Det skyldes ikke dårlig håndverk. Det er en grense i naturen, og den kommer vi til i neste del.

### Kjeder

Går energien gjennom flere ledd, *ganger* du virkningsgradene. Hvert ledd tar sin andel av det som er igjen.`,
    { f: kjede(), t: "Fra vannet i et magasin til arbeid ved hjulene på et lokomotiv. Tallene er typiske verdier, bortsett fra 0,89, som er oppgitt for lokomotivene på Malmbanan." },
    `Legg merke til at rekkefølgen ikke betyr noe. En forbedring på 10 % i ett ledd gir 10 % mer til slutt, uansett hvor den gjøres. Derfor bør man starte der det er lettest og billigst, ikke der det er finest.`,
    { eks: "Skjomen kraftverk ved Narvik har fallhøyde 610 m og største effekt 313 MW. Hvor mye vann må renne gjennom hvert sekund når virkningsgraden er 90 %?", navn: "Vann gjennom et fjell", los: [
      "**Nyttig og tilført:** Det nyttige er elektrisk effekt. Det tilførte er stillingsenergien som vannet mister per sekund: $P_{\\text{tilført}} = \\frac{m}{t}gh$.",
      "**Tilført effekt:** $\\frac{313\\text{ MW}}{0{,}90} = 348\\text{ MW}$.",
      "**Vann per sekund:** $\\frac{m}{t} = \\frac{348 \\cdot 10^{6}}{9{,}81 \\cdot 610}\\text{ kg/s} = 5{,}8 \\cdot 10^{4}\\text{ kg/s}$, altså 58 m³ i sekundet.",
      "**Rimelig?** Det er som å tømme et svømmebasseng på 25 meter på sju–åtte sekunder. For et av de større kraftverkene i landet er det i riktig størrelse."] },
    { gjor: "**Du trenger:** en vannkoker, termometer til 100 °C, litermål, klokke. Effekten står under kokeren, men mål den helst med en strømmåler i stikkontakten.\n\n**Slik gjør du:**\n\n1. Fyll i 1,00 L kaldt vann. Mål temperaturen.\n2. Sett på kokeren i nøyaktig 30 s. Slå av, vent 10 s, rør om, og mål igjen.\n3. Hell ut vannet, skyll med kaldt vann, og begynn på nytt med 60, 90, 120 og 150 s.\n4. Tegn temperaturøkningen mot tida.\n\nDet trengs 4180 J for å varme 1 kg vann én grad. (Hvorfor tallet er så stort, står i kapittel 8.)\n\n**Risiko:** vann over 60 °C skolder. Hold ansiktet unna dampen, og ha kokeren på et stødig bord. Får du varmt vann på huden: kjøl med lunkent vann i 20 minutter.", navn: "Forsøk: virkningsgraden til en vannkoker" },
    { f: kokergraf(), t: "Fem forsøk med 1,00 kg vann. Målt effekt var 2130 W. (Målingene er laget for boka.)" },
    `Hvert sekund får vannet energien $\\eta P$, og da stiger temperaturen med $\\frac{\\eta P}{4180 \\cdot m}$. Stigningstallet er 0,458 ± 0,013 °C/s, så

$$\\eta = \\frac{4180 \\cdot 1{,}00 \\cdot 0{,}458}{2130} = 0{,}90 \\pm 0{,}03$$

Linja går *ikke* gjennom origo. Den treffer tidsaksen ved 3 s. Hvorfor? Først må varmeelementet og bunnen av kokeren bli varme, og den energien når aldri vannet. Hadde du regnet ut virkningsgraden av den første målingen alene, ville du fått 80 %. Grafen skiller tapet i starten fra tapet underveis. Det er grunnen til at vi måler mer enn én gang.

### Mer enn hundre prosent?

En selger lover «400 % virkningsgrad» på en varmepumpe. Det kan ikke være sant, for da kom det energi fra ingenting. Men tallet er ikke tatt ut av lufta. Det er *varmen* som er tatt ut av lufta. Pumpa bruker 1 kWh strøm til å flytte 2–3 kWh varme fra kald uteluft og inn i stua, og alt sammen ender inne.`,
    { f: F.bilde("varmepumpe", { navn: true }), t: "En varmepumpe er et kjøleskap med døra åpen ut mot hagen. Den lager lite varme selv. Den flytter den." },
    `Derfor bruker vi et annet ord. **Varmefaktoren** er varme inn i huset delt på strøm brukt, og den kan godt være 3 eller 4. Regner du med all energien som går inn, også den fra uteluften, er virkningsgraden aldri over 1.`,
    { feil: "Å legge sammen virkningsgradene i en kjede, eller ta gjennomsnittet.", rett: "Går 60 % videre i første ledd og 50 % i andre, er det halvparten av 60 % som kommer fram, altså 30 %. Du må gange." }
  ], oppg: [
    { grad: 2, sp: "En heis løfter 640 kg opp 30 m. Motoren bruker 260 kJ. Finn virkningsgraden. Hvor ble det av resten?", svar: "$E_{\\text{nyttig}} = 640 \\cdot 9{,}81 \\cdot 30 = 188$ kJ. $\\eta = \\frac{188}{260} = 0{,}72$.\n72 kJ ble til varme i motor, gir og lagre." },
    { grad: 3, sp: "Et tomt malmtog skal opp fra Narvik til Riksgränsen. Løftet krever 2372 kWh og motstanden 585 kWh. Virkningsgraden fra ledning til hjul er 88,9 %.\na) Hvor mye energi må tas fra ledningen?\nb) Hvor stor del av den er *nyttig*, hvis målet er å løfte toget?", svar: "a) $\\frac{2372 + 585}{0{,}889} = 3326$ kWh\nb) $\\frac{2372}{3326} = 0{,}71$" },
    { grad: 4, sp: "En familie varmer huset med gass. Et råd er: «Bruk heller en panelovn, den har 100 % virkningsgrad, mens gassovnen har 90 %.» Strømmen kommer fra et gasskraftverk med $\\eta = 0{,}55$, og nettet har $\\eta = 0{,}92$. Vurder rådet. Hva om de kjøper en varmepumpe med varmefaktor 3,0?", svar: "Panelovn: $0{,}55 \\cdot 0{,}92 \\cdot 1{,}00 = 0{,}51$. Halvparten av energien i gassen når stua. Gassovnen gir 0,90, så rådet er dårlig når strømmen lages av gass.\nVarmepumpe: $0{,}51 \\cdot 3{,}0 = 1{,}5$. For hver kWh i gassen får huset 1,5 kWh varme, mer enn gassovnen.\nEr strømmen laget av vann eller vind, blir regnestykket et annet. Man må alltid spørre hvor kjeden begynner." },
    { grad: 5, sp: "Planlegg et forsøk som finner virkningsgraden til en liten elektrisk motor som løfter lodd. Hva må måles? Hvilken graf vil du tegne for å skille mellom et fast tap og et tap som øker med lasten? Hva venter du at virkningsgraden blir ved svært små og svært store lodd?", svar: "Mål spenning og strøm til motoren (effekt inn), massen på loddet, høyden og tida.\nNyttig: $mgh$. Tilført: $UIt$.\nTegn for eksempel tilført energi mot nyttig energi for ulike lodd. Et fast tap gir et konstantledd, og stigningstallet over 1 viser tapet som øker med lasten.\nMed svært lite lodd går nesten alt til å drive motoren selv, og $\\eta$ er nær null. Med svært tungt lodd klarer motoren det så vidt, går sakte og blir varm, og $\\eta$ synker igjen. Den er størst et sted i mellom.\n(Du møter dette forsøket igjen, baklengs, i kapittel 11.)" }
  ] },
  { navn: "Energikvalitet", ferd: ["fy1-energikvalitet"], antall: [1, 1, 1, 1, 1], inn: [
    `Et badekar med 150 liter vann på 38 °C inneholder 3,1 kWh mer energi enn om det var like kaldt som rommet. Det er nok til å lade en mobil to hundre ganger. Prøv.

Det går ikke, og det er ikke støpselet som er problemet. Energien i badevannet er av en slags som nesten ikke kan brukes til noe annet enn å holde deg varm.

### Ordnet og uordnet

**Energikvaliteten** sier hvor stor del av energien som kan gjøre arbeid. Elektrisk energi, stillingsenergi og bevegelsesenergi har høy kvalitet: I prinsippet kan alt bli til det du vil. Varme har lavere kvalitet, og lavest av alt er varme som nesten har samme temperatur som omgivelsene.`,
    { f: F.bilde("energikvalitet", { navn: true }), t: "Trappa går bare én vei av seg selv." },
    `Forklaringen ligger i partiklene. Når en vogn ruller, går alle atomene i den samme vei. Bevegelsen er *ordnet*. Når den bremser, dyttes atomene i bremseklossene hit og dit. Energien er like stor, men bevegelsen er *uordnet*.`,
    { f: orden(), t: "Like mye energi, men bare den til venstre kan løfte noe." },
    `Å gå fra orden til uorden er lett. Den andre veien skjer det aldri av seg selv: En varm bremsekloss blir ikke plutselig kald mens vogna skyter fart, selv om energien ville stemt. Det er ikke *forbudt* av energibevaringen. Det er bare så usannsynlig at ingen noen gang vil se det.

### De to lovene

- **Termodynamikkens første lov:** Energien er bevart.
- **Termodynamikkens andre lov:** I alle virkelige prosesser synker den samlede energikvaliteten. Varme går av seg selv bare fra varmt til kaldt.

Når noen sier at vi «bruker» energi, mener de egentlig at vi bruker opp *kvaliteten*. Det var den dere betalte for på strømregningen. Den andre loven forklarer også hvorfor et gasskraftverk må slippe ut varme: Man kan ta energi av høy kvalitet ut av varm damp bare ved å la resten bli lunken.

### Det første svaret

Nå kan vi gå tilbake til toget i bakken. Det har to bremser, og de gjør helt ulike ting med energien.

*Klossene* presses mot hjulene. Stillingsenergien blir til varme på et par hundre grader i klosser og hjul, og siden til lunken luft over Ofotfjorden. Den *elektriske bremsen* bruker motorene baklengs, som generatorer. Stillingsenergien blir til elektrisk energi, går opp gjennom strømavtakeren og ut på ledningen, og kan drive et annet tog. Samme joule, høyst ulik kvalitet.`,
    { visste: "Tallene er målt i ekte tog av forskere ved KTH i Stockholm sammen med gruveselskapet LKAB, og ble publisert i 2023. Blant ti turer uten stopp valgte de de to som var likest i last og ulikest i energi. Tur 2 kom fram seks minutter senere.", navn: "Hvor tallene kommer fra" },
    { eks: "Hvorfor brukte tur 1 mer enn dobbelt så mye energi som tur 2?", navn: "To førere", f: svaret(), los: [
      "**Utelukket:** Last (8 kWh), snittfart (noen titalls) og stopp (ingen av dem stoppet).",
      "**Trukket fra ledningen:** $9994 - 8144 = 1850$ kWh. Fører 2 slo oftere av strømmen og lot toget rulle. Kapittel 5 viste hvor langt det går.",
      "**Gitt tilbake:** $5112 - 2936 = 2176$ kWh. Fører 2 brukte den elektriske bremsen jevnt og lenge, og klossene bare til det den ikke klarte. Fører 1 brukte klossene mer.",
      "**Sum:** $1850 + 2176 = 4026$ kWh, og det er hele forskjellen mellom 7058 og 3032.",
      "**Rimelig?** Ja. Begge delene er samme feil sett fra to sider: Hver gang klossene brukes, går energi av høy kvalitet over til lunken luft. Den som trekker litt for lenge før en bakke, må bremse det bort igjen etterpå."] },
    `Fører 2 var god, men ikke perfekt. Les av figuren hvor mye som *fortsatt* ble varme i klossene mellom Riksgränsen og Narvik.`,
    { f: sankeytog(), t: "Tur 2 fra Riksgränsen til Narvik, i kWh. Energien til ledningen er lest av en graf i rapporten og er omtrentlig. Resten er regnet ut." },
    `Kunne alt vært strøm? Nei. I bakken må bremsene i snitt holde igjen med over 900 kN, og den elektriske bremsen klarer høyst 750. Men i snitt brukte fører 2 bare 336. Det er med andre ord mer å hente, og svaret ligger ikke i bedre maskiner, men i hvordan de brukes.

### Bruk kvaliteten der den trengs

En panelovn gjør strøm av topp kvalitet om til 22-graders luft. Virkningsgraden er 100 %, og likevel er det sløsing. En varmepumpe bruker kvaliteten til å *flytte* varme og får to til fire ganger så mye ut av den. Fjernvarme går den andre veien: Den tar varme som alt har lav kvalitet, fra søppelforbrenning og industri, og bruker den til det den duger til.

I Norge er spørsmålet litt spesielt, for vi lager nesten all strøm av vann.`,
    { f: kraftmiks(), t: "Kilde: Statistisk sentralbyrå. Forbruket var omtrent 138 TWh. Tallene endrer seg med nedbøren, så sjekk siste år." },
    `### Fire spørsmål til en påstand

Energidebatten er full av tall. De fleste er riktige og mange er villedende. Spør:

1. Er det **effekt** (kW, MW) eller **energi** (kWh, TWh)?
2. **Per hva?** Per time, per år, per person, per krone?
3. Hva er **utelatt**? Lagring, tap, areal, natur, det som skal til for å bygge?
4. **Hvem** sier det, og hvor har de tallet fra?

Fysikken kan si hva som er mulig, og hvor mye. Hva vi *bør* gjøre, handler også om natur, pris, arbeidsplasser og hvem som må bære ulempene. Der kan to mennesker være enige om alle tallene og uenige om svaret.`,
    { eks: "«Vindparken på Nygårdsfjellet har 32 MW og kan gi strøm til 19 000 husstander.» Parken ligger rett ved jernbanen ved Bjørnfjell. I 2014 lagde den 99,4 GWh. En norsk husholdning brukte i snitt 14 700 kWh i 2024. Vurder påstanden.", navn: "Sjekk et tall", los: [
      "**Effekt eller energi?** 32 MW er det parken gir når det blåser *nok*. Husstander bruker energi per år.",
      "**Hvordan kan noen ha fått 19 000?** Full effekt hele året: $32{,}2\\text{ MW} \\cdot 8760\\text{ h} = 282\\text{ GWh}$, og $\\frac{282\\,000\\,000}{14\\,700} = 19\\,200$.",
      "**Målt energi:** $\\frac{99\\,400\\,000}{14\\,700} = 6800$ husstander.",
      "**Hvor ofte blåser det?** $\\frac{99{,}4}{282} = 0{,}35$. Parken ga 35 % av det den kunne gitt med full effekt hele året. Det er vanlig for vindkraft i Norge.",
      "**Konklusjon:** Påstanden er nesten tre ganger for høy. Den bygger på et ekte tall brukt på feil måte. Dessuten blåser det ikke alltid når folk lager middag, så noe annet må dekke resten."] },
    { snakk: "«Vi må slutte å bruke strøm til oppvarming.» Hvilke fakta trenger dere for å ta stilling? Skriv ned tre spørsmål fysikken kan svare på, og to den ikke kan svare på." }
  ], oppg: [
    { grad: 2, sp: "Regn ut hvor mye energi 150 liter badevann på 38 °C har mer enn vann på 20 °C, og hvor mange mobilladinger på 15 Wh det tilsvarer. Forklar til en som ikke har hatt fysikk, hvorfor det ikke lar seg gjøre.", svar: "$150 \\cdot 4180 \\cdot 18 = 11{,}3$ MJ $= 3{,}1$ kWh. Det er rundt 210 ladinger.\nEksempel: Partiklene i vannet beveger seg i alle retninger på en gang. Laderen trenger at de går samme vei. Å rydde i uordenen er bare mulig hvis noe er mye kaldere, og rommet er nesten like varmt som badet." },
    { grad: 3, sp: "Tenk deg at tur 1 ble kjørt på samme måte hver gang, og at ti tog går hver dag. Hvor mye energi kunne spares på ett år hvis alle ble kjørt som tur 2? Hvor mange husholdninger tilsvarer det? Hvorfor er svaret trolig for høyt?", svar: "$4026 \\cdot 10 \\cdot 365 = 14{,}7$ GWh, altså rundt 1000 husholdninger.\nTurene ble valgt ut fordi forskjellen var stor. De fleste turer ligger et sted imellom, så den virkelige gevinsten er mindre. Dessuten må tog av og til vente og bremse på grunn av andre tog." },
    { grad: 4, sp: "Den elektriske bremsen til toget klarer høyst 750 kN, og virkningsgraden er 88,9 %. Anta at den kunne vært brukt med full kraft i alle de 36,7 kilometerne der det trengs så mye.\na) Hvor mye energi kunne den gitt til ledningen?\nb) Sammenlign med tur 2 (3071 kWh).\nc) Gi minst to grunner til at føreren ikke kan eller bør gjøre det.", svar: "a) $750\\text{ kN} \\cdot 36{,}7\\text{ km} = 2{,}75 \\cdot 10^{10}$ J $= 7650$ kWh. Ganger 0,889: 6800 kWh.\nb) Mer enn dobbelt så mye.\nc) Eksempler: På våte skinner er friksjonen for liten (750 kN krever $\\mu = 0{,}21$ for lokomotivene). Alle kreftene virker foran, så vognene bak skyver på, og det kan bli farlig i svinger. Ledningen må kunne ta imot effekten, og noen må bruke den. Bremseklossene må brukes av og til for at de skal være tørre og isfrie." },
    { grad: 4, sp: "«De lastede togene lager nok strøm på vei ned til å få de tomme opp igjen.» Bruk tallene fra tur 2 (3071 kWh på strekningen) og oppgaven om det tomme toget (3326 kWh) til å vurdere påstanden. Hva om toget kjøres som tur 1?", svar: "Kjørt som tur 2 dekker det 92 % av behovet, og litt går tapt i ledningen på veien. Påstanden er altså *nesten* riktig når føreren er flink.\nPå tur 1 ga toget tilbake bare 2936 kWh på *hele* turen, og en del av det i Sverige. Da er påstanden gal.\nEt godt svar sier at det kommer an på kjøremåten, og nevner at strømmen må brukes i det samme øyeblikket den lages." },
    { grad: 5, sp: "Finn en påstand om energi i en avis, en reklame eller en kommentar på nett. Bruk de fire spørsmålene på den. Regn etter minst ett av tallene med en kilde du stoler på, og skriv en vurdering på et halvt ark. Skill tydelig mellom det som er fysikk, og det som er et valg.", svar: "En god vurdering gjengir påstanden ordrett, sier om det gjelder effekt eller energi, viser et eget regnestykke med kilde og år, peker på hva som er utelatt, og sier hva påstanden *burde* sagt. Den blander ikke sammen «tallet er galt» og «jeg er uenig»." }
  ] },
  { navn: "Test deg selv", km: "KM5131 KM5135", inn: [
    `Med dette kapitlet har du alle redskapene fra mekanikken: bevegelse, krefter, energi og nå også hva energien er *verdt*. De neste kapitlene handler om hvor strømmen til toget kommer fra, og hvor varmen fra bremsene blir av.

### Hva spør de om?`,
    { tab: [["De spør om", "Du trenger"], ["hvor mye som må tilføres", "del det nyttige på $\\eta$"], ["hvor mye du får ut", "gang det tilførte med $\\eta$"], ["hele veien fra kilde til bruk", "gang alle leddene"], ["hvorfor noe er sløsing", "energikvalitet, ikke virkningsgrad"], ["om en påstand holder", "kW eller kWh, per hva, hva mangler"]], t: "Den vanligste feilen er å gange når man skal dele. Kontroll: Det tilførte er alltid størst." },
    { eks: "En elbil på 1900 kg kjører over et fjell: 10 km opp og 10 km ned, høydeforskjell 800 m. Luft- og rullemotstanden er i snitt 500 N. Virkningsgraden fra batteri til hjul er 0,88, og fra hjul tilbake til batteri 0,80. Hvor mye energi bruker turen, og hva har fjellet kostet?", navn: "Over fjellet", los: [
      "**Hver energi for seg:** Stillingsenergi: $1900 \\cdot 9{,}81 \\cdot 800\\text{ J} = 14{,}9\\text{ MJ} = 4{,}14\\text{ kWh}$. Motstand hver vei: $500 \\cdot 10\\,000\\text{ J} = 1{,}39\\text{ kWh}$.",
      "**Opp:** $\\frac{4{,}14 + 1{,}39}{0{,}88} = 6{,}28\\text{ kWh}$ ut av batteriet. Vi deler, for det tilførte er størst.",
      "**Ned:** Motstanden bremser gratis. Resten går tilbake: $(4{,}14 - 1{,}39) \\cdot 0{,}80 = 2{,}20\\text{ kWh}$ inn i batteriet.",
      "**Turen:** $6{,}28 - 2{,}20 = 4{,}08\\text{ kWh}$.",
      "**Hva kostet fjellet?** 20 km på flat vei ville krevd $\\frac{2 \\cdot 1{,}39}{0{,}88} = 3{,}16\\text{ kWh}$. Fjellet kostet altså 0,9 kWh, ikke 4.",
      "**Rimelig?** Ja. En bil uten elektrisk brems hadde brukt 6,3 kWh, for ned trenger den ingenting. Forskjellen er energien som ville vært varme i bremseskivene."] },
    `Legg merke til at motstanden *hjelper* på vei ned, akkurat som for toget. Og at virkningsgraden brukes to ganger på den samme energien: først på vei ut av batteriet, så på vei inn. Stillingsenergien har gått rundt med $0{,}88 \\cdot 0{,}80 = 0{,}70$. Det samme gjelder et kraftverk som pumper vann opp i magasinet når strømmen er billig, og slipper det ned igjen når den er dyr. Rundt en firedel går tapt på rundturen. Det kan likevel lønne seg, både for eieren og for dem som trenger strøm en vindstille kveld.

### Vanlige feller

- **Effekt og energi.** 5 kWh er ikke «5 kW i timen». Kilowatt er allerede per tid.
- **«Virkningsgraden er 90 %, altså går 90 % tapt.»** Les en gang til hva som er nyttig.
- **Hundre prosent som bevis på kvalitet.** Alle panelovner har virkningsgrad 100 %. Det sier bare at varme er det eneste de lager.
- **Topp og snitt.** Kraftverk oppgis med største effekt. Det du får på et år, må måles.
- **Fornybar betyr ikke gjenbrukt.** Vannet kommer tilbake til fjellet fordi sola løfter det. Ikke fordi energien kan brukes to ganger.

### To svar på samme spørsmål

*«Hva mener vi med at energi har kvalitet?»*`,
    { les: "Middels svar", tekst: "Energi kan ha høy eller lav kvalitet. Strøm har høy kvalitet og varme har lav. Når man bruker energi, blir den dårligere, og til slutt blir alt varme. Derfor må vi spare på strømmen." },
    { les: "Godt svar", tekst: "Kvaliteten sier hvor stor del av energien som kan bli til arbeid. Elektrisk energi og bevegelsesenergi kan i prinsippet bli arbeid alt sammen, fordi bevegelsen er ordnet. Varme er uordnet bevegelse, og av den kan bare en del bli arbeid, og mindre jo nærmere temperaturen er omgivelsene. Et tog i en bakke er et godt eksempel. Med klossbrems blir stillingsenergien til lunken luft. Med elektrisk brems blir omtrent 89 % til strøm som et annet tog kan bruke. Energien er bevart i begge tilfeller. Det er kvaliteten som er forskjellig, og andre lov sier at den samlede kvaliteten synker uansett, bare mye mindre i det siste tilfellet." },
    "Middelssvaret har ingen feil. Det mangler en forklaring på *hvorfor* varme er dårligere, og et eksempel som viser at det betyr noe.",
    { les: "Togets regnskap, etter kapittel 6", tekst: `**Løst:** Hvorfor tur 1 brukte 4026 kWh mer. 1850 kWh ble trukket uten at det trengtes, og 2176 kWh ble varme i stedet for strøm.

**Sikkert:** Selv på den gode turen ble rundt 6600 kWh til varme i bremsene mellom Riksgränsen og Narvik.

**Mangler:** Hvordan strømmen kommer fram til toget og tilbake igjen. Og hvor varm en bremsekloss kan bli.

**Åpent:** Alt vi har regnet på, gjelder togets masse. Vi har ikke spurt hva lasten *er*, eller hvor den kom fra.` }
  ], oppg: [
    { grad: 3, sp: "Et pumpekraftverk løfter vann 400 m når det er mye vind, og lager strøm når det er stille. Pumping har virkningsgrad 0,85 og strømproduksjon 0,90.\na) Hvor mange kubikkmeter må løftes for å få ut 1,0 MWh?\nb) Hvor mye strøm krever pumpingen?", svar: "a) Vannet må miste $\\frac{1{,}0}{0{,}90} = 1{,}11$ MWh $= 4{,}0 \\cdot 10^9$ J.\n$m = \\frac{4{,}0 \\cdot 10^9}{9{,}81 \\cdot 400} = 1{,}0 \\cdot 10^6$ kg, altså rundt 1000 m³.\nb) $\\frac{1{,}11}{0{,}85} = 1{,}3$ MWh" },
    { grad: 3, sp: "Forklar forskjellen på virkningsgrad, varmefaktor og energikvalitet. Lag ett eksempel der noe har høy virkningsgrad og likevel utnytter energien dårlig.", svar: "Virkningsgrad: nyttig delt på tilført, aldri over 1. Varmefaktor: varme levert delt på strøm brukt, kan være over 1 fordi noe av varmen hentes utenfra. Kvalitet: hvor stor del som kan bli arbeid.\nEksempel: en panelovn. $\\eta = 1$, men strøm av høy kvalitet blir til lunken luft." },
    { grad: 4, sp: "«Vi kan sette en vindmølle på taket av elbilen, så lader den seg selv mens vi kjører.» Forklar med krefter og energi hvorfor det ikke virker. Finnes det en situasjon der en vindturbin på en bil faktisk kunne gitt energi?", svar: "Turbinen tar energi fra lufta ved å bremse den, og lufta skyver like hardt tilbake på bilen (Newtons tredje lov). Motoren må gjøre et ekstra arbeid som er minst like stort som energien turbinen gir, og med virkningsgrader under 1 blir det et tap.\nJa, når bilen står parkert og det blåser. Da er det vinden som gir energien, ikke motoren. Også ned en bratt bakke kunne den gitt energi, men der gjør motorbremsen det samme uten ekstra utstyr." },
    { grad: 5, sp: "Velg en energikjede hjemme hos deg, fra kilde til nytte (for eksempel fra regn til varm dusj). Anslå virkningsgraden i hvert ledd, begrunn anslagene, og regn ut hvor stor del av den første energien som når fram. Pek ut det leddet der *kvaliteten* synker mest. Er det det samme leddet som der virkningsgraden er lavest?", svar: "Eksempel: vann i magasin → strøm (0,90) → nett (0,92) → varmtvannsbereder (0,85, resten lekker ut) → dusj (0,90 i rørene). Samlet $0{,}90 \\cdot 0{,}92 \\cdot 0{,}85 \\cdot 0{,}90 = 0{,}63$.\nKvaliteten synker mest i berederen, der strøm blir til varmt vann. Virkningsgraden er også lavest der i dette eksempelet, men av en annen grunn: Den er lav på grunn av varmelekkasje, og kvaliteten hadde sunket like mye om tanken var perfekt isolert." }
  ] }
  ],
  sam: ["Virkningsgraden er $\\eta = \\frac{E_{\\text{nyttig}}}{E_{\\text{tilført}}}$. Den er aldri over 1.", "I en kjede ganges virkningsgradene. Det som mangler, er nesten alltid blitt varme.", "En varmepumpe flytter varme. Den har en varmefaktor, som godt kan være 3 eller 4.", "Energikvalitet er hvor stor del som kan bli arbeid. Ordnet bevegelse har høy kvalitet, uordnet lav.", "Første lov: Energien er bevart. Andre lov: Den samlede kvaliteten synker i alle virkelige prosesser.", "Skill mellom effekt (kW) og energi (kWh), og spør hva som er utelatt."],
  samf: samfig6() }
]];
}
