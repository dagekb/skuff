/* Kjemi 1, kapittel 4: Stoffmengde. Mol, balansering, reaksjonstyper, støkiometri, begrensende reaktant, utbytte og atomøkonomi.
   Kilder: avogadrokonstanten er fastsatt til 6,022 140 76 · 10²³ siden 2019 (SI). Folldal: 578 tonn sulfat, 130 tonn jern og 8,9 tonn kobber i året 2016–2019 (NGI 2020, i Helhetlig tiltaksplan, DMF 4.1.2022).
   Kobberpris 8700 USD per tonn i mars 2021 (Folldal kommunes handlingsplan 2021), drift av renseanlegg anslått til 210 000 USD (1,9 mill. kr) i året i tiltaksplanen. Alle tall er regnet med r4.py. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, soylediagram, etikett, ion, vannmol, beger, trippel, sym } = BOKER["kjemi-1"].v;
/* ---------- Ett mol av hver ---------- */
const haug = (x, y, b, h, f, k, fro) => { const t = terning(fro); return P(`M${x - b / 2} ${y}Q${x - b * .28} ${y - h * .5} ${x - b * .1} ${y - h * .93}Q${x} ${y - h * 1.05} ${x + b * .1} ${y - h * .93}Q${x + b * .28} ${y - h * .5} ${x + b / 2} ${y}Z`, f, 2, k) + seri(26, () => { const u = t() * .92, w = (t() - .5) * b * (1 - u) * .8; return C(x + w, y - 5 - u * h * .84, 1.7, k, 0, k, 'opacity=".45"'); }); };
const ettmol = () => { const spi = (x, y, v) => G(x, y, 1, R(-24, -2.4, 46, 4.8, "#8e98a2", 1, 1.2, "#3c434a") + R(20, -6, 5, 12, "#8e98a2", 1, 1.2, "#3c434a") + P("M-24 -2.4L-33 0L-24 2.4Z", "#8e98a2", 1.2, "#3c434a"), v), ka = (x, a, b) => TX(x, 246, a, { s: 19, f: "#fff" }) + TX(x, 270, b, { s: 18, f: "#fff", v: 500 });
  return fig(640, 284, `<clipPath id="k4a"><rect width="640" height="284" rx="6"/></clipPath><g clip-path="url(#k4a)">` + R(0, 0, 640, 284, "#e7e2ef", 0, 0) + R(0, 206, 640, 80, "#6f5a86", 0, 0) + strek("M0 206H640", "#43335a", 3) + beger(62, 216, 58, 74, "#bfe0f2", .3) + spi(186, 212, -4) + spi(200, 204, 8) + spi(180, 200, -14) + spi(204, 194, 3) + spi(190, 189, -9) + haug(316, 216, 106, 40, "#fbfbfb", "#9aa3ab", 3) + seri(4, i => E(438, 208 - i * 10, 38, 11, "none", 7.5, "#7c3f1e") + E(438, 208 - i * 10, 38, 11, "none", 4.4, "#d9804a")) + haug(562, 216, 142, 98, "#fffdf6", "#b7ab8c", 8) + ka(62, "vann", "18,0 g") + ka(190, "jern", "55,9 g") + ka(316, "salt", "58,4 g") + ka(438, "kobber", "63,6 g") + ka(562, "sukker", "342 g") + "</g>" + TX(320, 40, "ett mol av hver", { s: 24, f: MORK }), "Fem prøver på en benk, ett mol av hver: vann 18,0 gram, jern 55,9 gram, salt 58,4 gram, kobber 63,6 gram og sukker 342 gram", 640); };
const molkart = () => { const boks = (x, y, a, b, f) => R(x - (y < 150 ? 74 : 84), y - 34, y < 150 ? 148 : 168, 68, f, 8, 2.2) + TX(x, y - 6, a, { s: 20, f: MORK }) + TX(x, y + 20, b, { s: 18, f: MORK, v: 500 }), to = (x1, y1, x2, y2, dx, dy) => pil(x1 + dx, y1 + dy, x2 + dx, y2 + dy, S, 2.6) + pil(x2 - dx, y2 - dy, x1 - dx, y1 - dy, S, 2.6);
  return fig(640, 300, C(320, 92, 50, "#ffe9a8", 2.6) + TX(320, 88, "mol", { s: 24, f: MORK }) + TX(320, 114, "n", { s: 21, f: MORK, v: 500 }) + boks(76, 92, "masse", "m, i gram", LYSBLA) + boks(564, 92, "antall", "N, partikler", LYSROD) + boks(320, 258, "gassvolum", "V, i liter", LYSGRONN) + to(154, 92, 266, 92, 0, -9) + to(374, 92, 486, 92, 0, -9) + to(320, 144, 320, 222, 9, 0) + TX(209, 70, "del på M", { s: 17 }) + TX(209, 128, "gang med M", { s: 17 }) + TX(431, 70, "gang med Nₐ", { s: 17 }) + TX(431, 128, "del på Nₐ", { s: 17 }) + TX(342, 194, "gang med 24,5 L/mol", { s: 17, a: "start" }) + TX(300, 194, "del på 24,5 L/mol", { s: 17, a: "end" }), "Kart med stoffmengden n i midten. Del massen på M for å få mol, gang med avogadrokonstanten for å få antall partikler, og gang med 24,5 liter per mol for å få gassvolumet", 620); };
/* ---------- Reaksjonstypene på tre nivåer ---------- */
const spiker = (x, y, h, cu) => R(x - 5, y - h, 10, h - 12, "#9aa4ad", 0, 1.8) + R(x - 11, y - h - 6, 22, 7, "#9aa4ad", 1, 1.8) + P(`M${x - 5} ${y - 12}L${x} ${y}L${x + 5} ${y - 12}Z`, "#9aa4ad", 1.8) + (cu ? P(`M${x - 5} ${y - 12}L${x} ${y}L${x + 5} ${y - 12}V${y - cu}H${x - 5}Z`, "#c56a35", 1.8, "#6e3314") + seri(7, i => C(x + (i % 2 ? 6 : -6), y - 14 - i * (cu - 22) / 7, 4.4, "#c56a35", 1.2, "#6e3314")) : "");
const felling = () => trippel(beger(102, 176, 104, 124, "#dfeaf0", .72, { inni: "" }) + P("M52 176V158Q76 146 102 154T152 156V172Q150 176 146 176H58Z", "#ffffff", 1.6, "#9aa3ab") + seri(9, i => C(64 + (i * 29) % 78, 102 + (i * 23) % 44, 2.6, "#fff", 1, "#9aa3ab")), seri(12, i => { const k = i % 4, r = i / 4 | 0, p = (k + r) % 2; return ion(54 + k * 32, 104 + r * 32, p ? 14 : 18, p ? "+" : "−", p ? "#f3c9b0" : "#f6e58d", { s: 20 }); }) + ion(40, 40, 14, "+", "#f3c9b0", { s: 20 }) + pil(50, 54, 62, 78, S, 2) + ion(158, 38, 18, "−", "#f6e58d", { s: 20 }) + pil(150, 58, 142, 78, S, 2), sym(["Ba²⁺(aq)", "+ SO₄²⁻(aq)", "→ BaSO₄(s)"], { y: 78, s: 21 }), "Felling. I begeret ligger et hvitt bunnfall. Positive og negative ioner går sammen i et gitter. Bariumioner og sulfationer blir fast bariumsulfat", { h: 236 });
const syrebase = () => { const H = (x, y) => C(x, y, 9, "#fff", 1.8), O = (x, y) => C(x, y, 17, "#f0907f", 2); return trippel(beger(78, 176, 88, 118, "#f1a9cf", .6) + pil(130, 118, 158, 118, S, 2.4) + TX(102, 30, "rosa blir\nfargeløst", { s: 17, v: 500 }) + beger(178, 176, 40, 118, "#eef5f8", .6), H(24, 64) + H(62, 64) + H(43, 90) + O(43, 68) + TX(74, 46, "+", { s: 20, f: ROD }) + strek("M58 96C82 118 118 116 142 84", ROD, 2.6) + pil(138, 90, 145, 78, ROD, 2.6) + TX(102, 132, "H⁺", { s: 19, f: ROD }) + O(160, 66) + H(182, 62) + TX(186, 42, "−", { s: 22, f: BLA }) + G(66, 158, 1, vannmol(0, 0, 1.35, 0)) + G(140, 158, 1, vannmol(0, 0, 1.35, 0)), sym(["H₃O⁺(aq)", "+ OH⁻(aq)", "→ 2 H₂O(l)"], { y: 78, s: 21 }), "Syre-base-reaksjon. En rosa løsning blir fargeløs. Et H⁺ går fra H₃O⁺ til OH⁻, og det blir to vannmolekyler", { h: 236 }); };
const redoks = () => trippel(beger(102, 176, 104, 124, "#8cc3e6", .7) + spiker(102, 168, 138, 78), ion(46, 78, 25, "Fe", "#c3cad1", { s: 19 }) + ion(156, 78, 25, "Cu²⁺", CUBLA, { s: 17 }) + strek("M60 54C84 26 118 26 138 52", ROD, 2.6) + pil(134, 46, 142, 58, ROD, 2.6) + TX(101, 24, "2 e⁻", { s: 19, f: ROD }) + pil(102, 104, 102, 126, S, 2.4) + ion(46, 158, 25, "Fe²⁺", "#dfe8c9", { s: 17 }) + ion(156, 158, 25, "Cu", "#d9804a", { s: 19 }), sym(["Fe(s)", "+ Cu²⁺(aq)", "→ Fe²⁺(aq)", "+ Cu(s)"], { y: 62, s: 21 }), "Redoksreaksjon. En jernspiker i blå løsning får belegg av rødt kobber. To elektroner går fra jernatomet til kobberionet", { h: 236 });
/* ---------- Ett døgn i fjellet ---------- */
const dogn = () => { const so = (x, l) => { let y = 256; return l.map(([kg, n, f]) => { const h = kg / 2061 * 224; y -= h; return R(x, y, 130, h, f, 0, 2) + (h > 26 ? TX(x + 65, y + h / 2 + 6, tall(kg) + " kg", { s: 18, f: MORK }) : "") + (x < 300 ? TX(x - 10, y + h / 2 + (h < 12 ? 2 : 6), n, { s: 19, a: "end" }) : TX(x + 140, y + h / 2 + (h < 12 ? 2 : 6), n + (h < 26 ? ", " + tall(kg) + " kg" : ""), { s: 19, a: "start" })); }).join(""); }; return fig(640, 290, so(150, [[989, "svovelkis, FeS₂", "#e3bd55"], [923, "oksygen, O₂", "#f0907f"], [148, "vann, H₂O", "#a9cfe8"]].map(([a, b, c]) => [a, b.replace(", ", ",\n"), c])).replace(/font-size="19"/g, 'font-size="18"') + so(364, [[460, "Fe²⁺", "#dfa06f"], [1584, "SO₄²⁻", "#f6e58d"], [17, "H⁺", "#d9584a"]]) + pil(292, 140, 352, 140, S, 3.4) + strek("M130 256H510", S, 2.4) + TX(215, 282, "inn", { s: 19 }) + TX(429, 282, "ut", { s: 19 }), "Masseregnskap for ett døgn. Inn går 989 kilo svovelkis, 923 kilo oksygen og 148 kilo vann. Ut kommer 460 kilo jernioner, 1584 kilo sulfat og 17 kilo hydrogenioner. Søylene er like høye", 620); };
const bru = () => { const b = (x, y, a, c, f) => R(x - 92, y, 184, 62, f, 8, 2.2) + TX(x, y + 26, a, { s: 19, f: MORK }) + TX(x, y + 50, c, { s: 18, f: MORK, v: 500 }), t = (x, y, n, s, a) => C(x, y, 14, MORK, 0) + TX(x, y + 6, n, { s: 17, f: "#fff" }) + TX(x + (a === "end" ? -22 : 22), y + 6, s, { s: 18, a }); return fig(640, 236, b(130, 4, "masse av A", "det du har målt", LYSBLA) + b(130, 166, "mol A", "n(A)", "#ffe9a8") + b(510, 166, "mol B", "n(B)", "#ffe9a8") + b(510, 4, "masse av B", "det du vil vite", LYSGRONN) + pil(130, 72, 130, 160, S, 3) + pil(228, 197, 412, 197, S, 3) + pil(510, 160, 510, 72, S, 3) + t(158, 116, "1", "del på M(A)", "start") + t(262, 176, "2", "molforholdet", "start") + t(482, 116, "3", "gang med M(B)", "end"), "Tre steg som en bru. Fra masse av A ned til mol A ved å dele på molmassen, over til mol B med molforholdet, og opp til masse av B ved å gange med molmassen", 600); };
/* ---------- Bokser med molekyler ---------- */
const mol2 = (x, y, f, r = 9, v = 0) => G(x, y, 1, C(-r * .85, 0, r, f, 1.7) + C(r * .85, 0, r, f, 1.7), v);
const bokser = () => { const h2 = [[44, 40], [102, 78], [48, 118], [150, 36]], o2 = [[196, 70], [92, 160], [160, 130], [218, 168], [226, 26]], h2o = [[50, 50], [148, 64], [90, 118], [196, 148]], o3 = [[210, 44], [44, 160], [150, 116]]; return fig(640, 236, R(2, 2, 258, 196, "#fff", 6, 2) + R(376, 2, 258, 196, "#fff", 6, 2) + h2.map(([x, y], i) => mol2(x, y, "#fff", 9, i * 40)).join("") + o2.map(([x, y], i) => mol2(x + 4, y + 4, "#e4523b", 12, i * 55)).join("") + G(374, 0, 1, h2o.map(([x, y], i) => vannmol(x, y, 1.25, i * 70)).join("") + o3.map(([x, y], i) => mol2(x + 4, y, "#e4523b", 12, 20 + i * 60)).join("")) + pil(276, 100, 360, 100, S, 3.4) + TX(131, 226, "4 H₂ og 5 O₂", { s: 19 }) + TX(505, 226, "4 H₂O og 3 O₂", { s: 19 }), "Til venstre fire hydrogenmolekyler og fem oksygenmolekyler. Til høyre fire vannmolekyler og tre oksygenmolekyler til overs", 600); };
const knekk = () => diagram({ x: [0, 8, 1], y: [0, 1.6, .4], xn: "natron (g)", yn: "karbondioksid (L)", b: 560, h: 300, L: 56, serier: [{ p: [[0, 0], [4.9, 1.43], [8, 1.43]], f: BLA, glatt: false, punkt: false }], ekstra: (X, Y) => strek(`M${rd(X(4.9))} ${rd(Y(1.43))}V${rd(Y(0))}`, ROD, 2, 'stroke-dasharray="6 5"') + TX(X(4.9) - 8, Y(.14), "4,9 g", { s: 18, a: "end", f: ROD }) + TX(X(2) - 6, Y(1.02), "natron\nbegrenser", { s: 18, f: S }) + TX(X(6.5), Y(1.02), "eddiken\nbegrenser", { s: 18 }), alt: "Volumet av karbondioksid mot mengden natron i 50 milliliter eddik. Linjen stiger jevnt til 1,43 liter ved 4,9 gram natron og er flat etter det" });
const atomokonomi = () => { const rad = (y, n, d) => { let x = 148; return TX(140, y + 34, n, { s: 18, a: "end" }) + d.map(([v, t, f]) => { const w = v * 4.8, r = R(x, y, w, 54, f, 0, 2) + TX(x + w / 2, y + 24, t, { s: 18, f: MORK }) + TX(x + w / 2, y + 46, tall(v) + " %", { s: 18, f: MORK, v: 500 }); x += w; return r; }).join(""); }; return fig(640, 158, rad(4, "med CO", [[45.8, "jern", "#c3cad1"], [54.2, "CO₂", "#c4b7ae"]]) + rad(74, "med H₂", [[67.4, "jern", "#c3cad1"], [32.6, "vann", "#a9cfe8"]]) + TX(148, 154, "andel av massen til reaktantene", { s: 17, a: "start", v: 500 }), "Atomøkonomi for jern laget av jernoksid. Med karbonmonoksid havner 45,8 prosent av massen i jernet og resten i karbondioksid. Med hydrogen havner 67,4 prosent i jernet og resten i vann", 620); };
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 4 STOFFMENGDE ==================== */
{ navn: "Stoffmengde", f: ettmol(),
  laer: ["regne mellom masse, stoffmengde, antall partikler og gassvolum", "balansere reaksjonslikninger, også med ladninger", "kjenne igjen felling, syre-base og redoks på det du ser, på partiklene og på likningen", "regne ut hvor mye som reagerer og dannes", "finne begrensende reaktant, utbytte og atomøkonomi"],
  inn: [
    `På tavla under gåten står det et nytt regnestykke. Reidun har skrevet tallene fra analysen: 961 mg jern og 68 mg kobber i hver liter.

«Hva er det mest av?» spør Reidun.

«Jern», sier Yonas. «Fjorten ganger så mye.»

«I gram, ja. Men fisk teller ikke gram, og det gjør ikke reaksjoner heller. Hvor mange **ioner** er det av hver?»

Det er et rimelig spørsmål, og svaret krever at vi kan telle ting vi ikke ser. Atomer reagerer ett og ett. Vekta viser gram. Dette kapitlet er bruen mellom de to, og du kommer til å gå over den i nesten hver eneste oppgave resten av året.`
  ],
  del: [
  { navn: "Å telle ved å veie", ferd: ["kj1-mol"], km: "KM6235", antall: [1, 1, 1, 1, 1], inn: [
    `I banken teller de ikke småmynter én for én. De veier dem. Vet du hva én mynt veier, vet du hvor mange det er i posen. Kjemikere gjør det samme.

### Mol

**Mol** er et antall, som dusin. Ett dusin er 12. Ett mol er $6{,}022 \\cdot 10^{23}$. Tallet per mol kalles avogadrokonstanten, $N_A$. Størrelsen vi måler i mol, heter **stoffmengde** og har symbolet $n$.

Tallet er vanskelig å forestille seg. Ett mol vannmolekyler er en stor slurk, 18 gram. Ett mol sandkorn på en halv millimeter ville dekket hele Fastlands-Norge med et lag på omtrent 200 meter. Forskjellen er ikke tallet, men hvor små atomene er. Det er derfor vi trenger en så stor pakke for å få noe som kan veies.

Tallet er valgt slik at regningen blir enkel: Veier ett atom 12,01 u, så veier ett mol av dem 12,01 gram. Massene i periodesystemet er altså også **molmasser**, med enheten g/mol.`,
    { regel: `$$n = \\dfrac{m}{M} \\qquad m = n \\cdot M$$

$n$ er stoffmengde i mol, $m$ er masse i gram, og $M$ er molmasse i g/mol. Molmassen til en forbindelse finner du ved å legge sammen atomene i formelen.`, navn: "Den viktigste formelen i boka" },
    { eks: "Hvor mange mol er det i 5,00 g kobbersulfat med krystallvann, CuSO₄ · 5 H₂O?", los: ["$M = 63{,}55 + 32{,}06 + 4 \\cdot 16{,}00 + 5 \\cdot 18{,}02 = 249{,}71$ g/mol", "$n = \\dfrac{5{,}00 \\text{ g}}{249{,}71 \\text{ g/mol}} = 0{,}0200$ mol", "**Sjekk enheten:** g delt på g/mol gir mol.", "Tre siffer i målingen gir tre siffer i svaret."] },
    `Har du glemt om du skal gange eller dele, så la enhetene avgjøre. Skal du ha gram, må mol forsvinne: mol · g/mol = g. Blir enheten noe rart, som $\\text{g}^2\\text{/mol}$, har du brukt formelen feil vei. Dette trikset redder flere poeng enn noe annet i kjemien, og det virker på alle formlene du møter.

Så til tavla. Vi regner i **millimol**, tusendels mol, for det passer godt med milligram.

- Jern: 961 mg/L : 55,85 g/mol = 17,2 mmol/L
- Kobber: 68 mg/L : 63,55 g/mol = 1,07 mmol/L

Det er 16 jernioner for hvert kobberion. Yonas sa 14, og bommet fordi kobberatomene er litt tyngre. I halvliteren til klassen er det omtrent $5 \\cdot 10^{21}$ jernioner. Det høres ut som mye. For hvert av dem er det over tre tusen vannmolekyler.

### Tre veier ut fra mol`,
    { f: molkart(), t: "Alle veier går gjennom mol. Har du kommet dit, kan du gå hvor du vil." },
    `**Antall partikler:** $N = n \\cdot N_A$. Pass på hva du teller. Ett mol O₂ er ett mol molekyler, men to mol atomer. Ett mol CuSO₄ · 5 H₂O gir ett mol kobberioner, ett mol sulfationer og fem mol vann. «Ett mol oksygen» er en setning som kan bety to ting, og da må du spørre.

**Gasser:** Ett mol av hvilken som helst gass tar omtrent samme plass, fordi avstanden mellom molekylene er så stor at størrelsen deres ikke teller. **Molvolumet** er 24,5 L/mol ved 25 °C og vanlig lufttrykk, og 22,4 L/mol ved 0 °C. Et utpust på en halv liter er altså omtrent 0,02 mol, og det gjelder uansett om lufta er tørr, fuktig eller full av karbondioksid. For væsker og faste stoffer finnes det ikke noe slikt felles tall. Der ligger partiklene inntil hverandre, og da betyr størrelsen alt.

### Hvor mye av massen er kobber?

**Masseprosenten** av et grunnstoff er massen av det delt på hele massen, regnet med ett mol. Kobberkis, CuFeS₂, har $M = 183{,}52$ g/mol, og 63,55 av dem er kobber: 34,6 %. Resten er jern og svovel. Alt det måtte skilles fra med varme, og derfor forsvant skogen rundt mange norske kobberverk.

Du kan også gå motsatt vei. Kjenner du masseprosentene, deler du hver på atommassen og får forholdet mellom antall atomer. Det gir den **empiriske formelen**, det enkleste forholdet. Slik fant kjemikerne formler lenge før noen kunne se et atom: De brente, løste og veide, og regnet seg tilbake. Det enkleste forholdet er ikke alltid hele sannheten. Etyn, C₂H₂, og benzen, C₆H₆, har samme empiriske formel, CH. Da må man i tillegg kjenne molmassen.`,
    { eks: "Et mineral fra gruva inneholder 46,6 % jern og 53,4 % svovel. Hva er den empiriske formelen?", los: ["Tenk 100 g: 46,6 g Fe og 53,4 g S.", "$n(\\text{Fe}) = \\dfrac{46{,}6}{55{,}85} = 0{,}834$ mol, $n(\\text{S}) = \\dfrac{53{,}4}{32{,}06} = 1{,}67$ mol", "Del på det minste: $1{,}67 : 0{,}834 = 2{,}00$.", "Det er to svovel per jern: **FeS₂**, svovelkis."] },
    { regel: `- Sifrene foran komma og bak teller, men ikke nullene helt foran: 0,0500 har **tre**.
- Når du ganger og deler, har svaret like mange siffer som det minst nøyaktige tallet.
- Når du legger sammen, er det antall desimaler som teller: 12,1 + 0,234 = 12,3.
- Antall og koeffisienter er nøyaktige og begrenser ikke.
- Regn med alle sifrene. Rund av til slutt.`, navn: "Gjeldende siffer" },
    { visste: "Fram til 2019 var ett mol knyttet til 12 gram av karbon-12, og kilogrammet var et metallstykke i en safe utenfor Paris. Nå er det omvendt: Avogadrokonstanten er bestemt til å være nøyaktig 6,022 140 76 · 10²³. Et tall kan ikke mistes i gulvet.", navn: "Tallet er fastsatt" }
  ], oppg: [
    { grad: 1, sp: "Finn molmassen til:\na) CO₂\nb) Ca(OH)₂\nc) Al₂(SO₄)₃", svar: "a) 44,01 g/mol. b) 74,10 g/mol. c) 342,14 g/mol." },
    { grad: 1, sp: "Hvor mange gram er 0,250 mol natriumklorid?", svar: "0,250 mol · 58,44 g/mol = 14,6 g." },
    { grad: 2, sp: "a) Hvor mange mol er 10,0 g vann?\nb) Hvor mange molekyler er det?\nc) Hvor mange hydrogenatomer?", svar: "a) 10,0 : 18,02 = 0,555 mol. b) 3,34 · 10²³. c) Dobbelt så mange: 6,68 · 10²³." },
    { grad: 2, sp: "Et vanlig utpust inneholder omtrent 20 mL karbondioksid. Hvor mange mol og hvor mange milligram er det ved 25 °C?", svar: "n = 0,020 L : 24,5 L/mol = 8,2 · 10⁻⁴ mol. m = 8,2 · 10⁻⁴ · 44,01 g/mol = 0,036 g = 36 mg." },
    { grad: 3, sp: "I hver liter vann fra Skarbekken er det 200 mg aluminium, 48 mg sink og 4418 mg sulfat.\na) Regn om til mmol/L.\nb) Hvilket av metallene jern, aluminium, kobber og sink er det flest ioner av?", svar: "a) Al: 7,41 mmol/L. Zn: 0,73 mmol/L. SO₄²⁻: 46,0 mmol/L. b) Jern, 17,2 mmol/L. Deretter aluminium, som er nesten halvparten så mye i antall, selv om det bare er en femdel av massen." },
    { grad: 3, sp: "Et salt med krystallvann har formelen Na₂CO₃ · x H₂O. 2,86 g av det blir til 1,06 g når alt vannet er drevet ut. Finn x.", svar: "Vann: 1,80 g, 1,80 : 18,02 = 0,0999 mol. Na₂CO₃: 1,06 : 105,99 = 0,0100 mol. Forholdet er 10. x = 10." },
    { grad: 4, sp: "Summen av ladningene i en løsning må være null. Bruk tallene for jern (som Fe²⁺), aluminium, kobber, sink, sulfat og H⁺ (3,2 mmol/L) i Skarbekken.\na) Regn ut positiv og negativ ladning i mmol/L.\nb) Hvor mye mangler, og på hvilken side?\nc) Hva kan forklaringen være?", svar: "a) Positiv: 2 · 17,2 + 3 · 7,41 + 2 · 1,07 + 2 · 0,73 + 3,2 = 63. Negativ: 2 · 46,0 = 92. b) Det mangler omtrent 29 mmol/L positiv ladning. c) Det må være positive ioner som ikke står i lista. De mest sannsynlige er Mg²⁺ og Ca²⁺, som løses ut av bergarten rundt, og noe mangan og natrium. I tillegg kan en del av jernet være Fe³⁺, noe av sulfaten er HSO₄⁻ med bare én ladning, og målingene er tatt på ulike dager. En slik ladningsbalanse er en vanlig kontroll av vannanalyser." },
    { grad: 5, sp: "«Homøopatisk kobber D30» lages ved å fortynne en kobberløsning én til ti, tretti ganger etter hverandre.\na) Du starter med 1,00 L som inneholder 1,00 mol kobberioner. Hvor mange mol er det i hver liter etter 30 fortynninger?\nb) Hvor mange ioner er det i en liter?\nc) Hvor mange liter måtte du drukket for å få i deg ett eneste kobberion?\nd) Skriv en kort, saklig kommentar til en som mener at preparatet virker.", svar: "a) 10⁻³⁰ mol. b) 6,0 · 10⁻⁷ ioner, altså nesten helt sikkert ingen. c) Omtrent 1,7 millioner liter. d) For eksempel: «Regnestykket viser at det ikke er kobber igjen i flasken. Virker det, må det være av en annen grunn enn kobberet, og da bør det prøves mot et preparat uten.» Vis regningen, og la være å gjøre narr." }
  ] },
  { navn: "Likninger og reaksjonstyper", ferd: ["kj1-balansering", "kj1-reaksjonstyper"], km: "KM6235", antall: [1, 1, 1, 0, 0], inn: [
    `### Ingenting blir borte

Atomer blir ikke skapt eller ødelagt i en kjemisk reaksjon. De bytter naboer. Likningen må derfor ha like mange av hvert slag på begge sider, og det er tallene foran formlene, **koeffisientene**, du får lov til å endre. De små tallene nede i formelen rører du aldri. Gjør du H₂O om til H₂O₂ for å få regnskapet til å gå opp, har du laget blekemiddel.`,
    { f: F.bilde("massebevaring", { navn: true, anim: false }), t: "Brusetabletten i det lukkede glasset veier like mye før og etter." },
    { regel: `1. Skriv riktige formler for alle stoffene. Dette steget er ofte det vanskeligste.
2. Begynn med det grunnstoffet som står i færrest formler. Ta oksygen og hydrogen til slutt.
3. Sammensatte ioner som er like på begge sider, teller du som én enhet.
4. Får du en halv, ganger du alt med to.
5. Er det ioner, må også **summen av ladninger** være lik.
6. Tell opp på nytt til slutt.`, navn: "Slik balanserer du" },
    { eks: "Svovelkis reagerer med oksygen og vann og gir jern(II)ioner, sulfat og hydrogenioner. Balanser likningen.", los: ["Formler: FeS₂ + O₂ + H₂O → Fe²⁺ + SO₄²⁻ + H⁺", "Svovel: 2 til venstre krever 2 SO₄²⁻.", "Ladning til høyre: 2 − 4 = −2. Til venstre er den 0. Da trengs 2 H⁺.", "Hydrogen: 2 H⁺ passer med 1 H₂O.", "Oksygen: 8 til høyre, 1 fra vann, så 7 må komme fra O₂. Det er 3,5 O₂. Gang alt med to:", "$$2\\,\\text{FeS}_2 + 7\\,\\text{O}_2 + 2\\,\\text{H}_2\\text{O}$$ $$\\rightarrow 2\\,\\text{Fe}^{2+} + 4\\,\\text{SO}_4^{2-} + 4\\,\\text{H}^+$$", "**Sjekk:** 2 Fe, 4 S, 16 O og 4 H på hver side. Ladning: 0 og 4 − 8 + 4 = 0."] },
    `Dette er likningen som laget bekken. Svovelkis, luft og vann blir til jern, sulfat og syre. Den trenger ingen fabrikk.

### Hva en likning sier, og hva den tier om

En balansert likning forteller hvilke stoffer som går inn og ut, og i hvilket forhold. Med **tilstandssymbolene** (s), (l), (g) og (aq) forteller den også hva slags form de har. Det er ganske mye på én linje.

Men den sier ikke *hvor fort* det går. Reaksjonen over tar uhyre lang tid for en knyttneve stein, og mye kortere tid for fint pulver. Den sier ikke *om* det går helt til alt er brukt opp, og ikke hva som må til for å få det i gang. Vedkubben og lufta i stua står i en helt riktig likning uten at det brenner. Og den sier ikke hvordan det skjer. Ingen tror at to enheter FeS₂, sju oksygenmolekyler og to vannmolekyler møtes på ett sted samtidig. Likningen er et regnskap over start og slutt. Alt i midten kommer vi tilbake til i kapittel 8.

### Ioner som bare ser på

Heller du en løsning av bariumklorid i en løsning av natriumsulfat, blir det et hvitt bunnfall. Med hele formler ser det slik ut:

$$\\text{BaCl}_2 + \\text{Na}_2\\text{SO}_4 \\rightarrow \\text{BaSO}_4 + 2\\,\\text{NaCl}$$

Den er riktig balansert, men den skjuler noe. I begeret finnes det ikke noe BaCl₂. Der er det løse bariumioner og løse kloridioner. Etterpå er natriumionene og kloridionene nøyaktig like løse som før. De har ikke gjort noe som helst, og kalles **tilskuerioner**. Stryk dem på begge sider, og du får **ionelikningen**, som viser det som faktisk skjer:

$$\\text{Ba}^{2+}\\text{(aq)} + \\text{SO}_4^{2-}\\text{(aq)}$$ $$\\rightarrow \\text{BaSO}_4\\text{(s)}$$

Bruk hele formler når du skal veie opp stoffer fra et glass. Bruk ionelikningen når du skal forklare. Den gjelder dessuten for mer enn dette ene forsøket. Hvilke bariumsalter og hvilke sulfater du begynner med, spiller ingen rolle, så lenge de er løst. Ionelikningen er den samme.

### Tre familier

De fleste reaksjonene i år hører til én av tre typer. Det som skiller dem, er hva som bytter plass: hele ioner, protoner eller elektroner. Se på hver av dem på tre nivåer: det du ser i begeret, det partiklene gjør, og det vi skriver.

**Felling:** Ioner i to løsninger finner sammen i et salt som nesten ikke løser seg. Det blir et bunnfall.`,
    { f: felling(), t: "Felling: Ioner blir til et fast stoff. Ladningene er de samme før og etter." },
    `**Syre-base:** Et proton, H⁺, går fra én partikkel til en annen. Den som gir, er syre. Den som tar imot, er base. H⁺ er et hydrogenatom som har mistet det eneste elektronet sitt, altså bare et proton. Så smått og ladd kan det ikke være alene i vann, men sitter på et vannmolekyl. Vi skriver H⁺ når vi vil ha det kort, og H₃O⁺ når vi vil vise hvor det er.`,
    { f: syrebase(), t: "Syre-base: Et H⁺ bytter eier. Uten en indikator ville du ikke sett noe som helst." },
    `**Redoks:** Elektroner går fra ett stoff til et annet. Det som avgir elektroner, blir **oksidert**. Det som tar imot, blir **redusert**. De to skjer alltid samtidig, for elektronene må komme fra et sted. Navnet er gammelt. Oksidasjon betydde opprinnelig å reagere med oksygen, og reduksjon å få metallet tilbake fra malmen. I dag er det elektronene som gjelder. I figuren blir jernet oksidert av kobberioner, og det er ikke oksygen i nærheten.`,
    { f: redoks(), t: "Redoks: To elektroner går fra jern til kobber. Spikeren får et rødt belegg, og blåfargen blekner." },
    `Vi kan dele redoksreaksjonen i to **halvreaksjoner**. Da blir elektronene synlige:

$$\\text{Fe(s)} \\rightarrow \\text{Fe}^{2+}\\text{(aq)} + 2\\,\\text{e}^-$$

$$\\text{Cu}^{2+}\\text{(aq)} + 2\\,\\text{e}^- \\rightarrow \\text{Cu(s)}$$

Antall elektroner som avgis, må være likt antallet som tas opp. Stemmer det ikke, ganger du den ene halvreaksjonen til det gjør det. Regnemetodene for vanskeligere redoksreaksjoner hører til neste års kjemi. I år holder det at du kan peke på hvem som gir og hvem som får.

All forbrenning er redoks med oksygen. Det er også rust, batterier og pusten din, og det er svovelkisen i Folldal: Svovelet gir fra seg elektroner til oksygenet i lufta.

### Alle tre i samme bekk

Du trenger ikke et laboratorium for å se de tre familiene. Skarbekken har dem på rekke og rad. Inne i haugene går redoksreaksjonen der svovelkis blir til sulfat. Lenger nede møter det sure vannet grunnvann og småbekker med hydrogenkarbonat, HCO₃⁻, og da går H⁺ over til dem: syre-base. Når syren er delvis nøytralisert, kan ikke jernet lenger holde seg løst. Det blir til rustfargede, faste stoffer på steinene: felling.

Å kjenne igjen typen er mer enn en øvelse i å sette navn. Typen forteller hva du kan gjøre med reaksjonen. En redoksreaksjon med luft stopper du ved å stenge luft ute. En syre-base-reaksjon styrer du med å tilsette base. Og vil du ha metall ut av vann, må du få til en felling, eller gi det elektroner. Alle tre grepene er prøvd eller vurdert i Folldal, og vi skal innom hvert av dem.`,
    { regel: `Spør i denne rekkefølgen:

1. Er det et rent grunnstoff på bare den ene siden? **Redoks.**
2. Blir ioner i (aq) til et (s) uten at ladningen deres endres? **Felling.**
3. Har et H⁺ byttet eier? **Syre-base.**

Noen reaksjoner er to ting på en gang, og da sier du begge.`, navn: "Hvilken type er det?" },
    { feil: "Det bobler, altså er det en syre-base-reaksjon.", rett: "Bobler betyr bare at det dannes en gass. Natron i eddik gir CO₂ og er syre-base. Sink i saltsyre gir H₂ og er redoks: Et fritt metall går inn, og en fri gass kommer ut. Skriv likningen før du bestemmer typen." },
    { tab: [["Du ser", "Det kan være", "Sjekk"], ["bunnfall", "felling", "var begge løsningene klare først?"], ["bobler", "CO₂, H₂ eller O₂", "slukker, smeller eller tenner gassen?"], ["ny farge", "redoks, eller et ion med nye naboer", "er det et fritt metall med?"], ["varme", "nesten hva som helst", "sier lite alene"]], t: "En observasjon er et hint. Først når den passer med stoffene du vet er der, er den et argument." },
    { tenk: "Når vannet fra Skarbekken får lut (OH⁻) i seg, blir det blågrønt grums av kobber, Cu(OH)₂. Skriv likningen med ioner. Hvilken type er det?", svar: "Cu²⁺(aq) + 2 OH⁻(aq) → Cu(OH)₂(s). Felling. Kobber er 2+ både før og etter. Samtidig reagerer OH⁻ med syren i vannet, og det er en syre-base-reaksjon. Begge skjer i samme beger." }
  ], oppg: [
    { grad: 1, sp: "Balanser.\na) Mg + O₂ → MgO\nb) Al + Cl₂ → AlCl₃\nc) N₂ + H₂ → NH₃", svar: "a) 2 Mg + O₂ → 2 MgO. b) 2 Al + 3 Cl₂ → 2 AlCl₃. c) N₂ + 3 H₂ → 2 NH₃." },
    { grad: 2, sp: "Balanser.\na) C₂H₅OH + O₂ → CO₂ + H₂O\nb) Fe₂O₃ + CO → Fe + CO₂\nc) Al₂(SO₄)₃ + Ca(OH)₂ → Al(OH)₃ + CaSO₄", svar: "a) C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O. b) Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂. c) Al₂(SO₄)₃ + 3 Ca(OH)₂ → 2 Al(OH)₃ + 3 CaSO₄." },
    { grad: 2, sp: "Hvilken type er det?\na) Ag⁺ + Cl⁻ → AgCl\nb) Zn + 2 H⁺ → Zn²⁺ + H₂\nc) HCO₃⁻ + H⁺ → H₂O + CO₂\nd) CH₄ + 2 O₂ → CO₂ + 2 H₂O", svar: "a) Felling. b) Redoks. c) Syre-base. d) Redoks (forbrenning)." },
    { grad: 3, sp: "Balanser atomer og ladning.\na) Al + H⁺ → Al³⁺ + H₂\nb) Fe²⁺ + O₂ + H⁺ → Fe³⁺ + H₂O\nc) Fe + Fe³⁺ → Fe²⁺", svar: "a) 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂. b) 4 Fe²⁺ + O₂ + 4 H⁺ → 4 Fe³⁺ + 2 H₂O. c) Fe + 2 Fe³⁺ → 3 Fe²⁺. Ladning: 6+ på hver side." },
    { grad: 3, sp: "Yonas blander to klare løsninger. Det blir hvitt bunnfall, og temperaturen stiger litt.\na) Hva kan han si sikkert om reaksjonstypen?\nb) Hvilken opplysning trenger han for å skrive likningen?", svar: "a) At det er felt ut et fast stoff. Om det også skjer noe annet, vet han ikke. b) Hvilke ioner som var i de to løsningene, og hvilke salter av dem som er lite løselige." },
    { grad: 4, sp: "Jern(III)ioner kan også løse opp svovelkis, og det trengs ikke luft:\nFeS₂ + 14 Fe³⁺ + 8 H₂O → 15 Fe²⁺ + 2 SO₄²⁻ + 16 H⁺:\na) Kontroller atomer og ladning.\nb) Hva slags reaksjon er det, og hvilket stoff tar opp elektroner?\nc) Reaksjonen går dypt inne i steinhauger der det nesten ikke er oksygen. Hva betyr det for dem som vil stoppe den ved å dekke til haugen?", svar: "a) Fe: 15 og 15. S: 2 og 2. O: 8 og 8. H: 16 og 16. Ladning: 42+ til venstre, 30 − 4 + 16 = 42+ til høyre. b) Redoks. Fe³⁺ tar opp elektroner og blir Fe²⁺. Svovelet avgir dem. c) At tildekking ikke virker med en gang. Så lenge det er Fe³⁺ i vannet inne i haugen, går det videre. Men Fe³⁺ blir brukt opp, og skal det dannes nytt, trengs det oksygen. Dekket virker derfor på lang sikt." },
    { grad: 5, sp: "Planlegg en serie på tre små forsøk som viser en klassekamerat de tre reaksjonstypene. Bruk stoffer dere har på skolen eller hjemme.\na) Skriv likning og observasjon for hver.\nb) Hva kan den andre misforstå ut fra det han eller hun ser?\nc) Hvilke av forsøkene kan gjøres hjemme, og hvilke må gjøres med lærer?", svar: "a) For eksempel: kalsiumklorid og natriumkarbonat (hvitt bunnfall, felling), natron og eddik (bobler, syre-base), stålull i kobbersulfat (rødt belegg og varme, redoks). Likninger: Ca²⁺ + CO₃²⁻ → CaCO₃, HCO₃⁻ + CH₃COOH → CH₃COO⁻ + H₂O + CO₂, Fe + Cu²⁺ → Fe²⁺ + Cu. b) At bobler betyr redoks, at belegget er rust, eller at bunnfallet er noe som ikke ble løst. c) Natron og eddik kan gjøres hjemme. Kobbersulfat er skadelig for vannlevende organismer og irriterende, og hører hjemme på skolen med lærer og avfallsdunk." }
  ] },
  { navn: "Oppskrifter i mol", ferd: ["kj1-stokiometri"], km: "KM6235", antall: [1, 1, 0, 1, 0], inn: [
    `En balansert likning er en oppskrift, og mengdene er oppgitt i mol. $\\text{N}_2 + 3\\,\\text{H}_2 \\rightarrow 2\\,\\text{NH}_3$ sier at ett mol nitrogen trenger tre mol hydrogen og gir to mol ammoniakk. Den sier ingenting direkte om gram. Å regne ut mengder fra en likning heter **støkiometri**, og det går alltid i tre steg.

Hvorfor kan vi ikke bare bruke gram? Fordi partiklene veier ulikt. Ett nitrogenmolekyl veier 14 ganger så mye som ett hydrogenmolekyl. 28 gram nitrogen passer nøyaktig til 6 gram hydrogen, og det finnes ingen måte å se det på uten å gå om antallet. Vekta alene avslører det ikke. Tenk på en oppskrift som sier «to egg per kopp mel». Har du bare en vekt, må du først vite hva ett egg veier.`,
    { f: bru(), t: "Du kan ikke gå rett over på toppen. Gram av A og gram av B har ikke noe enkelt forhold." },
    { regel: `**Steg 0:** Skriv balansert likning. Skriv opp det du vet, med enheter.

**Steg 1:** Regn om det du har målt, til mol.

**Steg 2:** Gang med molforholdet. Det du søker, står øverst:

$$n(\\text{B}) = n(\\text{A}) \\cdot \\dfrac{\\text{koeffisienten til B}}{\\text{koeffisienten til A}}$$

**Steg 3:** Regn om fra mol til det du vil ha: gram, liter eller antall.

**Til slutt:** riktig enhet, riktig antall siffer, og et blikk på om svaret er rimelig.`, navn: "Metoden, hver gang" },
    { eks: "Hvor stor masse karbondioksid dannes når 22,0 g propan brenner fullstendig?", los: ["$\\text{C}_3\\text{H}_8 + 5\\,\\text{O}_2 \\rightarrow 3\\,\\text{CO}_2 + 4\\,\\text{H}_2\\text{O}$", "**Steg 1:** $n(\\text{C}_3\\text{H}_8) = \\dfrac{22{,}0 \\text{ g}}{44{,}11 \\text{ g/mol}} = 0{,}4988$ mol", "**Steg 2:** $n(\\text{CO}_2) = 0{,}4988 \\text{ mol} \\cdot \\dfrac{3}{1} = 1{,}496$ mol", "**Steg 3:** $m(\\text{CO}_2) = 1{,}496 \\text{ mol} \\cdot 44{,}01 \\text{ g/mol} = 65{,}9$ g", "Gassen veier tre ganger så mye som brenselet. Oksygenet kom fra lufta, og det veier også."] },
    `Er stoffet en gass, bytter du ut molmassen med molvolumet i steg 1 eller 3: $V = n \\cdot V_m$. Er begge stoffene gasser ved samme temperatur og trykk, kan du til og med hoppe over mol. Like store volumer inneholder like mange molekyler, så én liter nitrogen trenger tre liter hydrogen. Det gjelder bare gasser. For væsker og faste stoffer må du alltid om mol.

### Hvor mye fjell løser seg?

Så kan vi bruke metoden på noe ingen har veid. Tiltaksplanen fra 2022 sier at det i snitt renner 578 tonn sulfat ut av Folldal gruver i året. Alt svovelet må ha kommet fra sulfidene i fjellet og haugene. Hvor mye svovelkis må løse seg for å gi så mye?`,
    { eks: "Finn massen av svovelkis som gir 578 tonn sulfat. To mol sulfat kommer fra ett mol FeS₂.", los: ["$m = 578$ tonn $= 5{,}78 \\cdot 10^8$ g", "**Steg 1:** $n(\\text{SO}_4^{2-}) = \\dfrac{5{,}78 \\cdot 10^8 \\text{ g}}{96{,}06 \\text{ g/mol}} = 6{,}017 \\cdot 10^6$ mol", "**Steg 2:** $n(\\text{FeS}_2) = 6{,}017 \\cdot 10^6 \\text{ mol} \\cdot \\dfrac{1}{2} = 3{,}009 \\cdot 10^6$ mol", "**Steg 3:** $m(\\text{FeS}_2) = 3{,}009 \\cdot 10^6 \\text{ mol} \\cdot 119{,}97 \\text{ g/mol} = 3{,}61 \\cdot 10^8$ g", "Det er **361 tonn i året**, eller nesten ett tonn svovelkis i døgnet."] },
    `Ett tonn i døgnet, hver dag, også 1. juledag. Gruva ble lagt ned i Folldal sentrum i 1941, men reaksjonen har ikke fått beskjed.`,
    { f: dogn(), t: "Masseregnskapet for ett døgn, regnet fra sulfaten. Nesten halvparten av det som går inn, er oksygen fra lufta." },
    `### Stemmer det?

Et regnestykke som ikke kan sjekkes, er en påstand. Her har vi en sjekk. Hvis all sulfaten kommer fra FeS₂, skal det følge ett mol jern med hvert andre mol sulfat. Det blir 168 tonn jern i året. Målt er 130 tonn.

Vi mangler altså nesten en firedel av jernet. Hva kan ha skjedd med det? Noe av svovelet kan ha kommet fra andre sulfider, som sinkblende (ZnS), og de gir sulfat uten jern. Og noe jern kan ha falt ut som rust før det rakk fram til målestedet. Bunnen av bekken er oransje, og det er et ganske godt hint.

Slik bruker kjemikere støkiometri i praksis. Regnestykket sier hva som *skulle* vært der. Avviket forteller hvor det er verdt å lete, og det er ofte mer interessant enn om tallene hadde vært like.`,
    { feil: "2 mol hydrogen gir 2 mol vann, så 2 gram hydrogen gir 2 gram vann.", rett: "Forholdet 2 : 2 gjelder antall, ikke gram. 2 g hydrogen er 1 mol (M = 2,02 g/mol). Det gir 1 mol vann, som veier 18 g. De 16 grammene ekstra er oksygen." },
    { tenk: "Et tre på 1000 kg tørr ved er omtrent halvparten karbon. Hvor mye CO₂ tok treet opp fra lufta for å lage det karbonet?", svar: "500 kg C : 12,01 g/mol = 4,16 · 10⁴ mol. Like mange mol CO₂ veier 4,16 · 10⁴ · 44,01 g = 1830 kg. Treet har altså hentet nesten to tonn gass ut av lufta og gitt oksygenet tilbake." }
  ], oppg: [
    { grad: 1, sp: "Likningen er 2 Mg + O₂ → 2 MgO. Du brenner 0,30 mol magnesium.\na) Hvor mange mol MgO blir det?\nb) Hvor mange mol O₂ går med?", svar: "a) 0,30 mol. b) 0,15 mol." },
    { grad: 1, sp: "Skriv de tre stegene for å finne massen av et produkt når du kjenner massen av en reaktant. Bruk egne ord.", svar: "Del massen på molmassen og få mol. Gang med forholdet fra likningen. Gang med molmassen til produktet." },
    { grad: 2, sp: "Sink løses i saltsyre: Zn + 2 HCl → ZnCl₂ + H₂. Du bruker 1,31 g sink.\na) Hvor mange liter hydrogen dannes ved 25 °C?\nb) Hvor mange mol HCl går med?", svar: "a) n(Zn) = 1,31 : 65,38 = 0,0200 mol. n(H₂) = 0,0200 mol. V = 0,0200 · 24,5 = 0,491 L. b) 0,0401 mol." },
    { grad: 2, sp: "Kalkstein blir til brent kalk ved oppvarming: CaCO₃ → CaO + CO₂. Hvor mye CO₂ slippes ut for hvert tonn CaO som lages?", svar: "n(CaO) = 1,00 · 10⁶ g : 56,08 g/mol = 1,783 · 10⁴ mol. Like mye CO₂: 1,783 · 10⁴ · 44,01 = 7,85 · 10⁵ g = 785 kg. Og da er ikke brenselet med." },
    { grad: 3, sp: "En bil bruker 40 L bensin på en ferietur. Regn bensinen som oktan, C₈H₁₈, med tetthet 0,70 kg/L.\na) Skriv balansert likning.\nb) Hvor mange kilo CO₂ blir det?", svar: "a) 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O. b) m = 28 kg, n = 28 000 : 114,26 = 245 mol. n(CO₂) = 8 · 245 = 1960 mol, m = 86 kg." },
    { grad: 3, sp: "Hvor mange tonn oksygen fra lufta bruker svovelkisen i Folldal i året? Bruk at det går med 7 mol O₂ for hvert 2 mol FeS₂, og at det løses 3,01 · 10⁶ mol FeS₂.", svar: "n(O₂) = 3,01 · 10⁶ · 7/2 = 1,05 · 10⁷ mol. m = 1,05 · 10⁷ · 32,00 g = 3,37 · 10⁸ g = 337 tonn." },
    { grad: 4, sp: "Oda har regnet: «5,00 g CaCO₃ gir 5,00 : 100,09 = 0,0500 mol. Da blir det 0,0500 · 24,5 = 1,22 L CO₂. Vi samlet opp 1,05 L, så målingen er feil.»\na) Er regningen riktig?\nb) Er konklusjonen riktig? Foreslå to grunner til at volumet ble mindre.\nc) Hvordan kan hun finne ut hvilken grunn som er viktigst?", svar: "a) Ja. b) Ikke nødvendigvis. Tallet er det meste som kan dannes. Noe CO₂ løser seg i vannet, noe kan lekke ut før slangen er på, og kalken kan være uren eller ikke ferdig reagert. c) Ved å endre én ting om gangen: samle gassen over vann som er mettet med CO₂, sjekke for lekkasje, og veie kolben før og etter i stedet for å måle volumet." },
    { grad: 5, sp: "Du vil vite hvor mye kalk som må til for å gjøre saltsyren i magen ufarlig etter et uhell på skolen.\na) Hvorfor er det farlig å gi noen kalk eller natron når de har svelget syre? Bruk støkiometri i svaret: 10 g natron reagerer fullstendig med syre.\nb) Hva er riktig førstehjelp?\nc) Skriv en advarsel på to setninger som ville fått en på din alder til å la det være.", svar: "a) 10 g NaHCO₃ er 0,119 mol og gir like mye CO₂, omtrent 2,9 L gass ved 25 °C. Gassen kan sprenge i en magesekk som allerede er skadet, og reaksjonen kan gi varme og brekninger. b) Skyll munnen, drikk litt vann eller melk hvis personen er våken, ikke framkall brekninger, og ring Giftinformasjonen, 22 59 13 00, eller 113 hvis personen er dårlig. c) Egen tekst. Den bør si hva som skjer (gass i en skadet mage) og hva man gjør i stedet." }
  ] },
  { navn: "Det som tar slutt først", ferd: ["kj1-utbytte"], km: "KM6235 KM6226", antall: [1, 1, 1, 1, 1], inn: [
    `Du har ti brødskiver og tre osteskiver, og hvert smørbrød skal ha to brød og én ost. Det blir tre smørbrød. Osten **begrenser**, og fire brødskiver er i **overskudd**. Ingen blir lurt av dette på kjøkkenet. På laben skjer det hele tiden, for der ser vi bare gram.`,
    { f: bokser(), t: "2 H₂ + O₂ → 2 H₂O. Det var flest oksygenmolekyler fra start, og det er fortsatt tre igjen. Hydrogenet begrenser." },
    { regel: `1. Regn begge reaktantene om til mol.
2. Del hver på koeffisienten sin i likningen.
3. Den som får **lavest tall**, begrenser. All videre regning går ut fra den.`, navn: "Finn den begrensende reaktanten" },
    `Det du regner ut fra den begrensende reaktanten, er det **teoretiske utbyttet**: det meste du kan få. I virkeligheten får du mindre. Noe henger igjen i filteret, noe reagerer til andre ting, og noen reaksjoner stopper før alt er brukt opp. **Prosentvis utbytte** sammenligner:

$$\\text{utbytte} = \\dfrac{\\text{det du fikk}}{\\text{det du kunne fått}} \\cdot 100 \\,\\%$$`,
    { eks: "Klassen løser 1,00 g CuSO₄ · 5 H₂O i vann og rører inn 0,500 g jernpulver. De filtrerer fra kobberet, løser bort jernrestene med litt syre, tørker og veier: 0,231 g kobber. Hva er utbyttet?", los: ["$\\text{Fe(s)} + \\text{Cu}^{2+}\\text{(aq)} \\rightarrow \\text{Fe}^{2+}\\text{(aq)} + \\text{Cu(s)}$", "$n(\\text{Cu}^{2+}) = \\dfrac{1{,}00}{249{,}71} = 0{,}004005$ mol, $n(\\text{Fe}) = \\dfrac{0{,}500}{55{,}85} = 0{,}00895$ mol", "Begge har koeffisient 1. Kobberionene er det minst av, og de begrenser.", "Teoretisk: $0{,}004005 \\text{ mol} \\cdot 63{,}55 \\text{ g/mol} = 0{,}254$ g", "$$\\text{utbytte} = \\dfrac{0{,}231 \\text{ g}}{0{,}254 \\text{ g}} \\cdot 100\\,\\% = 90{,}9\\,\\%$$", "Jernet er med vilje i overskudd. Da får du med deg nesten alle kobberionene, og resten av jernet er lett å fjerne."] },
    { feil: "Utbyttet ble 112 prosent. Reaksjonen gikk ekstra bra.", rett: "Du kan ikke få mer enn atomene tillater. Produktet er vått eller inneholder noe annet, for eksempel jern som ikke ble løst opp. Tørk og vei igjen til massen ikke endrer seg." },
    { gjor: `Du trenger en halvliters flaske, en ballong, natron, 7 % eddik, en kjøkkenvekt og en trakt.

1. Hell 50 mL eddik i flasken. Ha 1 g natron i ballongen, træ den over halsen og vipp natronet ned.
2. Mål omkretsen av ballongen når det slutter å bruse. Regn ut volumet som om den er en kule.
3. Gjenta med 2, 3, 4, 5, 6 og 7 g natron, og ny eddik hver gang. Ta av ballongen forsiktig. Ikke skru kork på.
4. Tegn volumet mot mengden natron. Hvor knekker linjen, og hva betyr det?
5. Sammenlign med grafen under. Hvorfor ligger punktene dine trolig lavere?`, navn: "Finn knekken" },
    { f: knekk(), t: "Det kjemien sier: 50 mL eddik med 7 % etansyre holder til 4,9 g natron og gir 1,43 L gass ved 25 °C." },
    `### Et godt utbytte kan fortsatt gi mye avfall

Utbyttet sier hvor godt du fikk det til. Det sier ingenting om hvor mye reaksjonen *må* kaste. Til det bruker vi **atomøkonomi**: hvor stor del av massen til reaktantene som ender i produktet du ville ha, hvis alt går perfekt.

$$\\text{atomøkonomi} = \\dfrac{M(\\text{ønsket produkt})}{M(\\text{alle reaktantene})} \\cdot 100 \\,\\%$$

Husk koeffisientene. Når jern lages i en masovn, er reaksjonen Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂. Mer enn halvparten av massen blir CO₂, uansett hvor flink du er. Bruker du hydrogen i stedet, blir avfallet vann.`,
    { f: atomokonomi(), t: "Samme malm, to oppskrifter. Hydrogenet må også lages, og det koster strøm eller gass." },
    `En reaksjon der alt havner i produktet, som $\\text{C}_2\\text{H}_4 + \\text{H}_2\\text{O} \\rightarrow \\text{C}_2\\text{H}_5\\text{OH}$, har 100 prosent atomøkonomi. Dette er ett av de tolv prinsippene for grønn kjemi, som vi kommer tilbake til i kapittel 11.

### Birks forretningsplan

Birk har regnet. Det renner 8,9 tonn kobber ut av gruva i året. I kommunens handlingsplan fra 2021 står det at kobber koster 8700 dollar tonnet. «Det er 77 000 dollar. I bekken.»

Oda har også regnet. Skal kobberet hentes ut med jernskrap, slik det faktisk ble gjort ved mange gamle gruver, trengs det minst 7,8 tonn jern, for forholdet er 1 : 1 i mol. I virkeligheten går det mye mer, for syren og jern(III)ionene i vannet spiser også jern. Og i den samme bunken papirer står det at et renseanlegg er anslått å koste 210 000 dollar i året bare å drive.

«Så vi taper 133 000 i året», sier Birk.

«Eller så betaler vi 133 000 for en elv», sier Oda.

Det er ikke et kjemisk spørsmål lenger, men uten kjemien hadde de ikke hatt tallene.`,
    `### Etiketten så langt`,
    { f: etikett(4), t: "Nå vet vi hvor mange det er, ikke bare hvor mye de veier." }
  ], oppg: [
    { grad: 1, sp: "En oppskrift på vafler til fire trenger 3 egg og 6 dl melk. Du har 5 egg og 18 dl melk.\na) Hva begrenser?\nb) Hvor mange kan du lage vafler til?", svar: "a) Eggene: 5 : 3 = 1,67 mot 18 : 6 = 3. b) 4 · 1,67 = 6,7, altså seks." },
    { grad: 1, sp: "En reaksjon kan gi 12,0 g produkt. Du får 9,0 g. Hva er utbyttet?", svar: "9,0 : 12,0 · 100 % = 75 %." },
    { grad: 2, sp: "2 Al + 3 Cl₂ → 2 AlCl₃. Du har 0,40 mol Al og 0,45 mol Cl₂.\na) Hvilken reaktant begrenser?\nb) Hvor mange mol AlCl₃ kan du få?\nc) Hvor mye er igjen av den andre?", svar: "a) Al: 0,40 : 2 = 0,20. Cl₂: 0,45 : 3 = 0,15. Klor begrenser. b) 0,45 · 2/3 = 0,30 mol. c) Det går 0,30 mol Al, så 0,10 mol er igjen." },
    { grad: 2, sp: "Kobber(II)karbonat spaltes ved oppvarming: CuCO₃ → CuO + CO₂. Du varmer 2,50 g og får 1,45 g CuO. Hva er utbyttet?", svar: "M(CuCO₃) = 123,56 g/mol, n = 0,02023 mol. Teoretisk: 0,02023 · 79,55 = 1,61 g. Utbytte: 90,1 %." },
    { grad: 3, sp: "Du blander en løsning med 1,50 g BaCl₂ og en med 1,00 g Na₂SO₄.\na) Skriv likningen.\nb) Hvilken reaktant begrenser?\nc) Du filtrerer, tørker og veier 1,38 g BaSO₄. Hva er utbyttet?", svar: "a) BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl. b) 0,00720 mol BaCl₂ og 0,00704 mol Na₂SO₄. Natriumsulfat begrenser, så vidt. c) Teoretisk: 0,00704 · 233,39 = 1,643 g. Utbytte 84,0 %." },
    { grad: 3, sp: "Regn ut atomøkonomien når ønsket produkt er CaO i CaCO₃ → CaO + CO₂. Kan den bli høyere hvis du er flinkere?", svar: "56,08 : 100,09 · 100 % = 56,0 %. Nei. Den er bestemt av reaksjonen. Den eneste måten er å finne en annen reaksjon, eller å bruke CO₂ til noe." },
    { grad: 4, sp: "Et anlegg skal hente kobber ut av gruvevann i tre trinn. Utbyttet er 92 % i det første, 85 % i det andre og 97 % i det tredje.\na) Hva er det samlede utbyttet?\nb) Hvor mange tonn kobber gir det av 8,9 tonn i året?\nc) Hvilket trinn lønner det seg å forbedre, og hvorfor?", svar: "a) 0,92 · 0,85 · 0,97 = 0,76, altså 76 %. b) 6,8 tonn. c) Det andre har mest å gå på. Å løfte det til 95 % gir 85 % samlet, mens et perfekt tredje trinn bare gir 78 %. Men prisen på forbedringen teller også." },
    { grad: 5, sp: "Hydrogenperoksid brukes til å bleke papir i stedet for klor: 2 H₂O₂ → 2 H₂O + O₂ (oksygenet er det som virker).\na) Regn ut atomøkonomien når oksygenet er det ønskede produktet.\nb) Tallet er lavt. Er reaksjonen likevel grønn? Drøft hva atomøkonomi ikke fanger opp.\nc) Foreslå ett tall til som burde stått sammen med atomøkonomien i en miljørapport.", svar: "a) 32,00 : (2 · 34,02) · 100 % = 47,0 %. b) Ja, det kan den være. Resten blir vann, som er ufarlig. Atomøkonomi teller all masse likt og sier ikke noe om avfallet er giftig, om stoffene er fornybare, eller hvor mye energi som går med. c) For eksempel mengden farlig avfall per kilo produkt, energibruk, CO₂-utslipp eller giftighet for vannlevende organismer." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6235 KM6209", antall: 0, inn: [
`Regneoppgaver i kjemi ser forskjellige ut, men de er det samme huset med ulike dører. Du kommer inn med gram, liter eller et antall, går gjennom mol, og ut igjen et annet sted. Det som skiller en lett oppgave fra en vanskelig, er sjelden regningen. Det er om du ser hvilken dør du står foran. Les derfor oppgaven to ganger, og skriv opp det du vet, med enheter, før du velger formel.`,
    { tab: [["Ser du …", "trenger du …"], ["bare ett stoff", "$n = m/M$, og ingen likning"], ["ett stoff inn og et annet ut", "balansert likning og molforhold"], ["mengden av *to* reaktanter", "hvilken som begrenser, før alt annet"], ["«du får bare …»", "utbytte: det du fikk delt på det mulige"], ["prosent av hvert grunnstoff", "tenk 100 g, og del på atommassen"], ["en gass", "molvolum, og temperaturen det gjelder ved"]] },
    { eks: "En brusetablett inneholder 1,00 g natron, NaHCO₃, og 0,700 g sitronsyre, C₆H₈O₇, som kan gi fra seg tre H⁺. Hvor mye gass gir den i et glass vann ved 25 °C, og hva er igjen?", navn: "Ingen har sagt hvilken metode", los: ["**Se etter ordene:** To reaktanter, en gass og en rest. Det er altså begrensende reaktant *og* molvolum.", "**Likningen:** $\\text{C}_6\\text{H}_8\\text{O}_7 + 3\\,\\text{HCO}_3^-$ $\\rightarrow \\text{C}_6\\text{H}_5\\text{O}_7^{3-} + 3\\,\\text{H}_2\\text{O} + 3\\,\\text{CO}_2$", "**Mol:** Natron: $1{,}00 : 84{,}01 = 0{,}0119$. Sitronsyre: $0{,}700 : 192{,}12 = 0{,}00364$.", "**Del på koeffisienten:** $0{,}0119 : 3 = 0{,}00397$ mot $0{,}00364 : 1$. Sitronsyren er lavest og begrenser.", "**Gass:** $3 \\cdot 0{,}00364 = 0{,}0109$ mol, og $0{,}0109 \\cdot 24{,}5 = 0{,}268$ L. Litt over en kvart liter, mer enn hele glasset.", "**Igjen:** $0{,}0119 - 0{,}0109 = 0{,}0010$ mol natron, omtrent 0,08 g. Derfor smaker slike drikker litt såpe."] },
    `Fabrikken kunne truffet nøyaktig. At de har i litt for mye natron, er trolig et valg: En rest av syre er surere enn de fleste liker.

### To svar på samme spørsmål

*«10,0 g jern og 10,0 g svovel varmes til de danner FeS. Hvor mye jernsulfid blir det?»*`,
    { les: "Middels svar", tekst: `n = 10,0 : 55,85 = 0,179. m = 0,179 · 87,91 = 15,7 g.` },
    { les: "Godt svar", tekst: `Fe + S → FeS, så de reagerer én til én.

Jern: 10,0 g : 55,85 g/mol = 0,179 mol. Svovel: 10,0 g : 32,06 g/mol = 0,312 mol. Det er minst jern, og jernet begrenser.

Det blir 0,179 mol FeS, som veier 0,179 mol · 87,91 g/mol = 15,7 g.

Kontroll: Det blir 0,133 mol svovel til overs, altså 4,3 g. 15,7 + 4,3 = 20,0 g, det samme som jeg startet med.` },
    `Begge har riktig svar. Men i det første ser vi ikke om eleven *visste* at jernet begrenset, eller bare begynte med det stoffet som sto først. Hadde oppgaven begynt med svovel, kunne svaret blitt 27,4 gram. Det andre viser valget, har enheter på alt og kontrollerer med massen. Den siste linjen tar ti sekunder.

### Når likningen mangler

Ofte får du bare en setning, og må lage likningen selv. Da hjelper det å kjenne igjen noen faste vendinger.

- «Brenner fullstendig» betyr at stoffet reagerer med O₂. Karbon blir CO₂, og hydrogen blir H₂O.
- «Løses i syre» om et uedelt metall betyr at metallet blir til ioner, og at det dannes H₂.
- «Bruser med syre» om et salt betyr som regel karbonat. Da får du CO₂ og H₂O.
- «Bunnfall» betyr at to ioner har funnet hverandre. Skriv bare dem.
- «Varmes opp til massen er konstant» betyr at noe går bort som gass, ofte vann eller CO₂.

Skriv formlene først, og sett inn tallene etterpå. En vakkert balansert likning med feil formel er bortkastet arbeid.

### Tre kontroller på ti sekunder

- **Enheten.** Blir det gram når du venter gram?
- **Størrelsen.** Et stoff med molmasse rundt 60 har omtrent 0,02 mol per gram. Får du 60 mol av ett gram, har du ganget i stedet for å dele.
- **Regnskapet.** Massen av alt som går inn, er massen av alt som kommer ut, medregnet gass og rester.

### Arket på veggen

Birk har sett på tallene fra regnestykket på tavla og skriver: **Det er jernet. Det er mest av det.** 961 milligram i literen er mer enn alle de andre metallene til sammen, og hele bekken er farget av det.

«*Mest* er ikke det samme som *verst*», sier Oda.

«Nei», sier Yonas, «men det er et sted å begynne.»

Forslaget blir stående med et spørsmålstegn. De vet hvor mange jernioner det er. Hva som er mye for en fisk, står ikke i periodesystemet. For å finne ut det må noen ha undersøkt det, og det må finnes et sted det er skrevet ned.`
  ], oppg: [
    { grad: 1, sp: "Hva regner du ut når du:\na) deler gram på g/mol?\nb) ganger mol med 24,5 L/mol?\nc) ganger mol med 6,022 · 10²³ per mol?", svar: "a) Stoffmengden i mol. b) Volumet av en gass ved 25 °C. c) Antallet partikler." },
    { grad: 2, sp: "Aluminiumsfolie inneholder nesten rent aluminium. Et stykke veier 0,540 g.\na) Hvor mange mol er det?\nb) Hvor mange atomer?\nc) Det reagerer med oksygen til Al₂O₃. Hvor mye oksid kan det bli?", svar: "a) 0,540 : 26,98 = 0,0200 mol. b) 1,21 · 10²². c) 0,0100 mol Al₂O₃ · 101,96 g/mol = 1,02 g." },
    { grad: 2, sp: "Du har to hvite pulver, NaCl og NaHCO₃, i umerkede glass på et øvingsrom. Foreslå en test, skriv likningen, og si hvilken reaksjonstype det er.", svar: "Drypp på litt eddik. NaHCO₃ bruser: HCO₃⁻ + CH₃COOH → CH₃COO⁻ + H₂O + CO₂. Syre-base. Man smaker aldri på kjemikalier." },
    { grad: 3, sp: "Når svovelkis røstes, brennes den: FeS₂ + O₂ → Fe₂O₃ + SO₂.\na) Balanser.\nb) Hvor mye SO₂ kommer fra 100 kg FeS₂?\nc) Hvilken type reaksjon er det?", svar: "a) 4 FeS₂ + 11 O₂ → 2 Fe₂O₃ + 8 SO₂. b) 833,5 mol FeS₂ gir 1667 mol SO₂, som er 107 kg. c) Redoks." },
    { grad: 4, sp: "8,40 g nitrogen og 1,50 g hydrogen reagerer til ammoniakk. Det dannes 6,33 g. Finn begrensende reaktant, teoretisk utbytte og prosentvis utbytte.", svar: "0,2998 mol N₂ og 0,7426 mol H₂. H₂ delt på 3 gir 0,2475, så hydrogen begrenser. Teoretisk: 0,4950 mol NH₃ = 8,44 g. Utbytte: 75,0 %." },
    { grad: 4, sp: "Birk sier at jernet i Skarbekken veier 14 ganger så mye som kobberet, og at det derfor er 14 ganger så farlig for fisk. Finn to feil i resonnementet.", svar: "Antall ioner er 16 ganger så stort, for atommassene er ulike. Og farlighet følger ikke mengden: Ulike ioner virker helt ulikt i kroppen, så man må sammenligne hver av dem med hva fisken tåler av akkurat det ionet." },
    { grad: 5, sp: "Hvor mange kobberatomer er det i en ledning på 1,00 m med diameter 1,0 mm? Tettheten til kobber er 8,96 g/cm³.\na) Lag et overslag i hodet først, bare med tierpotenser.\nb) Regn ut.\nc) Hvor nær kom du, og hvilket av tallene i overslaget var dårligst?", svar: "a) For eksempel: volumet er litt under 1 cm³, massen litt under 10 g, omtrent 0,1 mol, og altså rundt 10²³ atomer. b) Volum: π · 0,050² · 100 = 0,785 cm³. Masse: 7,04 g. n = 7,04 : 63,55 = 0,111 mol. N = 6,7 · 10²². c) Et overslag som treffer riktig tierpotens, er godt nok til å avsløre et komma på feil plass." }
  ] }
  ],
  sam: [
"**Ett mol** er 6,022 · 10²³ partikler. $n = \\dfrac{m}{M}$ er formelen alt annet bygger på.",
    "Gasser: **24,5 L/mol** ved 25 °C, uansett hvilken gass det er.",
    "En **balansert** likning har like mange atomer av hvert slag og lik ladning på begge sider. Endre bare tallene foran.",
    "**Felling:** ioner blir til fast stoff. **Syre-base:** et proton flytter seg. **Redoks:** elektroner flytter seg.",
    "**Støkiometri:** til mol, gang med forholdet, fra mol.",
    "Den reaktanten som gir lavest tall når du deler på koeffisienten, **begrenser**.",
    "**Utbytte** er det du fikk delt på det du kunne fått. **Atomøkonomi** er hvor mye av massen som *kan* havne i produktet.",
    "Avvik mellom regning og måling er et sted å lete, og ikke et nederlag."
  ],
  samf: fig(640, 300, [["mol", "n = m : M", "N = n · Nₐ,  V = n · 24,5 L/mol", LYSGUL], ["likning", "like atomer, lik ladning", "koeffisientene er antall mol", LYSBLA], ["type", "felling · syre-base · redoks", "ioner · H⁺ · elektroner", LYSGRONN], ["mengde", "g → mol → mol → g", "det du søker, står øverst", LYSROD], ["utbytte", "det som tar slutt først, styrer", "fått delt på mulig", LYSLILLA]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 20, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: mol, likning, reaksjonstype, mengdeberegning og utbytte")
}
]];
}
