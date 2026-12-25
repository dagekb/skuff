/* Fysikk 1, kapittel 3. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 3 ---------- */
const promille = () => { const x0 = 20, B = 600, h = B * .017, y1 = 118, yv = x => y1 - h + (x - x0) / B * h * 0; const Yb = x => y1 - (1 - (x - x0) / B) * 0 - (x - x0) / B * h; let u = R(0, 0, 640, 214, "#eef2f7", 10, 0) + P(`M${x0} ${y1}L${x0 + B} ${rd(y1 - h)}V${y1}Z`, "#b59a7f", 1.6) + strek(`M${x0} ${y1}L${x0 + B} ${rd(y1 - h)}`, S, 2.4);
  const v = -Math.atan(.017) * 180 / Math.PI, m = B / 1000; u += G(x0 + 60, Yb(x0 + 60) - 1.5, 1, R(0, -5, 45.8 * m, 4, "#3d4f66", 0, .8) + R(45.8 * m, -4, 700.4 * m, 3, "#7b4a3a", 0, .8), v); u += maalpil(x0, 140, x0 + B, 140, S, 1.8) + TX(320, 164, "1000 m", { s: 18, halo: "#eef2f7" }) + strek(`M${x0 + B + 6} ${y1 - h}h8M${x0 + B + 6} ${y1}h8`, S, 1.6) + TX(x0 + B - 4, y1 - h - 34, "17 m", { s: 18, a: "end" }) + pil(x0 + B - 14, y1 - h - 28, x0 + B + 8, y1 - h - 2, S, 1.8) + TX(20, 40, "17 promille i riktig målestokk", { s: 19, a: "start" }) + TX(20, 66, "vinkelen er 0,97 grader", { s: 18, a: "start", v: 500 }) + TX(20, 198, "Toget på 746 m er tegnet i samme målestokk.", { s: 17.5, a: "start", v: 500 });
  return fig(640, 214, u, "En bakke på 17 promille tegnet i riktig målestokk: tusen meter bortover og sytten meter opp. Den er nesten flat"); };
const startkraft = () => { let u = strek("M10 150H630", S, 3) + tog(166, 148, .5, 4) + pil(166, 134, 26, 134, KF.F, 6) + TX(30, 118, "F = 1200 kN", { s: 19, f: KF.F, a: "start" }) + pil(560, 134, 566, 134, KF.R, 5) + TX(570, 118, "motstand 50 kN", { s: 18, f: KF.R, a: "end", halo: "#fff" }) + pil(96, 60, 36, 60, S, 2.6) + TX(104, 66, "a", { s: 21, i: true, a: "start" }); return fig(640, 134, G(0, -36, 1, u), "Toget sett fra siden. En lang pil framover viser trekkraften på 1200 kilonewton, og en svært kort pil bakover viser motstanden på 50 kilonewton"); };
const kobling = () => diagram({ b: 600, h: 320, x: [0, 68, 10], y: [0, 1200, 200], xt: v => v ? `${v}` : "lok", xn: "vogner foran koblingen", yn: "kraft i koblingen (kN)", serier: [{ p: [[0, 1148], [68, 0]], f: "#a3722b", areal: true }], ekstra: (X, Y) => C(X(34), Y(574), 6, ROD) + TX(X(34) + 12, Y(574) - 8, "midt i toget: 574 kN", { s: 18, a: "start", halo: "#fff" }) + TX(X(6), Y(1078), "bak lokomotivet: 1148 kN", { s: 18, a: "start", halo: "#fff" }), alt: "Kraften i koblingene bakover i toget når det starter. Den synker rettlinjet fra 1148 kilonewton bak lokomotivet til null bak den siste vogna" });
const person = (x, y) => C(x, y - 78, 11, "#e6b58c", 2) + P(`M${x - 13} ${y - 64}h26l-3 34h-20Z`, "#4f7cac", 2) + strek(`M${x - 6} ${y - 30}L${x - 7} ${y - 8}M${x + 6} ${y - 30}L${x + 7} ${y - 8}`, "#26313f", 7) + R(x - 24, y - 8, 48, 7, "#c9d1da", 2, 1.8);
const heisvekt = () => { const H = (x, n, t, t2, a) => G(x, 0, 1, R(0, 40, 200, 186, "#f5f7fa", 6, 2.4) + person(100, 218) + krefter([[72, 140, 270, 687, "G", KF.G, { a: "end", dx: -8 }], [134, 214, 90, n, "N", KF.N]], .1) + TX(100, 24, t, { s: 18 }) + TX(100, 252, `N = ${n} N`, { s: 19, f: KF.N }) + TX(100, 278, t2, { s: 18, v: 500 }) + (a ? (a > 0 ? pil(24, 110, 24, 62, ORANSJE, 4) : pil(24, 62, 24, 110, ORANSJE, 4)) + TX(38, 82, "a", { s: 19, f: ORANSJE, i: true, a: "start" }) : "")); return fig(640, 284, H(0, 757, "starter oppover", "vekta viser 77 kg", 1) + H(220, 687, "konstant fart", "vekta viser 70 kg", 0) + H(440, 617, "bremser", "vekta viser 63 kg", -1), "Tre bilder av en person på en badevekt i en heis på vei opp. Normalkraften er størst når heisen starter, lik tyngden når farten er konstant og minst når heisen bremser"); };
const skraadrag = () => { const x = 314, y = 168, k = 2, F = 80, r = Math.PI / 6; return fig(560, 300, strek("M10 208H550", S, 3) + P("M150 196H290C312 196 318 182 316 168M170 196V178M270 196V178M150 178H296", "none", 5, "#7b5a3a") + krefter([[x, y, 30, F, "F = 80 N", KF.F, { dy: -8 }]], k) + pil(x, y, x + F * Math.cos(r) * k, y, "#e9a56b", 4) + pil(x + F * Math.cos(r) * k, y, x + F * Math.cos(r) * k, y - 40 * k, "#e9a56b", 4) + TX(x + 86, y + 26, "F_x = 69 N", { s: 18, f: KF.F, halo: "#fff" }) + TX(x + F * Math.cos(r) * k + 10, y - 26, "F_y = 40 N", { s: 18, f: KF.F, a: "start" }) + strek(`M${x + 46} ${y}A46 46 0 0 0 ${rd(x + 46 * Math.cos(r))} ${rd(y - 23)}`, S, 1.8) + TX(x + 62, y - 10, "30°", { s: 17 }) + pil(470, 280, 540, 280, S, 2.4) + TX(460, 286, "positiv x-retning", { s: 17.5, a: "end", v: 500 }), "En slede som dras med en snor på skrå oppover. Kraften på 80 newton er delt i en vannrett komponent på 69 newton og en loddrett på 40 newton"); };
const lampe = () => { const x = 300, y = 130, v = 20 * Math.PI / 180, L = 250; return fig(600, 262, strek(`M${rd(x - L * Math.cos(v))} ${rd(y - L * Math.sin(v))}L${x} ${y}L${rd(x + L * Math.cos(v))} ${rd(y - L * Math.sin(v))}`, S, 2) + R(30, 20, 32, 40, "#c9d1da", 2, 2) + R(538, 20, 32, 40, "#c9d1da", 2, 2) + strek(`M${x - 140} ${y}H${x + 140}`, S, 1.4, 'stroke-dasharray="5 5"') + P(`M${x - 16} ${y + 8}h32l14 26h-60Z`, "#eeb43a", 2) + krefter([[x, y, 160, 34.4, "S", KF.S, { dy: -10 }], [x, y, 20, 34.4, "S", KF.S, { dy: -10 }], [x, y + 30, 270, 23.5, "G = 23,5 N", KF.G]], 3.6) + TX(x + 96, y - 8, "20°", { s: 17.5, a: "start", halo: "#fff" }), "En lampe henger midt på en line mellom to vegger. Lina danner 20 grader med vannrett på begge sider. Kreftene i lina er lengre enn tyngden"); };
const friksjonsgraf = () => diagram({ b: 600, h: 330, x: [0, 300, 50], y: [0, 250, 50], xn: "hvor hardt du skyver (N)", yn: "friksjon (N)", serier: [{ p: [[0, 0], [196, 196]], f: ROD }, { p: [[196, 196], [198, 157]], f: ROD, stiplet: true, w: 2 }, { p: [[198, 157], [300, 157]], f: ROD }], ekstra: (X, Y) => TX(X(88), Y(118), "kassa står i ro", { s: 18, a: "end", halo: "#fff" }) + TX(X(250), Y(172), "kassa glir", { s: 18, halo: "#fff" }) + TX(X(196), Y(210), "største hvilefriksjon 196 N", { s: 18, halo: "#fff" }) + TX(X(250), Y(132), "157 N", { s: 18, f: ROD }), alt: "Friksjonen mot skyvekraften. Den følger skyvekraften rett opp til 196 newton, faller til 157 newton når kassa begynner å gli, og er så konstant" });
const RN = [[4, 1.1], [6, 1.6], [8, 2.2], [10, 2.7], [12, 3.3], [14, 3.8]];
const rngraf = () => diagram({ b: 580, h: 330, x: [0, 16, 2], y: [0, 5, 1], xn: "normalkraft N (N)", yn: "friksjon R (N)", serier: [{ p: [[0, -.0057], [15.5, 4.2236]].map(([a, b]) => [a, Math.max(0, b)]), f: ROD, w: 2.6, navn: "stigningstall 0,27", sted: [5.4, 2.9] }, { p: RN, linje: false, punkt: true, feil: .1, f: BLA }], alt: "Friksjonen mot normalkraften. Seks målepunkter ligger på en rett linje gjennom origo med stigningstall 0,27" });
const vinkelrigg = () => { const v = 19.4, r = v * Math.PI / 180, L = 430, x0 = 60, y0 = 230; return fig(600, 260, strek("M20 236H580", S, 3) + G(x0, y0, 1, R(0, -8, L, 8, "#d8b57a", 1, 2) + R(230, -40, 104, 32, "#4f7cac", 3, 2) + R(262, -52, 60, 11, "#2c2e36", 3, 1.6) + TX(292, -62, `19,4°`, { s: 18 }), -v) + R(x0 + L * Math.cos(r) - 26, y0 - L * Math.sin(r) + 8, 44, L * Math.sin(r) - 2, "#c9d1da", 2, 2) + strek(`M${x0 + 110} ${y0}A110 110 0 0 0 ${rd(x0 + 110 * Math.cos(r))} ${rd(y0 - 110 * Math.sin(r))}`, S, 1.8) + TX(x0 + 126, y0 - 12, "α", { s: 21, i: true, a: "start" }), "Et brett ligger med den ene enden høyt. På brettet ligger en bok med en telefon oppå. Telefonen viser 19,4 grader"); };
const planet = (o = {}) => { const v = 25, r = v * Math.PI / 180, x0 = 40, y0 = 290, L = 500, d = 290, bx = x0 + d * Math.cos(r), by = y0 - d * Math.sin(r), k = o.k || .42, m = 392; const cx = bx - 26 * Math.sin(r), cy = by - 26 * Math.cos(r); let u = P(`M${x0} ${y0}H${rd(x0 + L * Math.cos(r))}V${rd(y0 - L * Math.sin(r))}Z`, "#e6dccb", 2.4) + G(bx, by, 1, R(-38, -52, 76, 52, "#c99a62", 3, 2.4), -v) + strek(`M${x0 + 74} ${y0}A74 74 0 0 0 ${rd(x0 + 74 * Math.cos(r))} ${rd(y0 - 74 * Math.sin(r))}`, S, 1.8) + TX(x0 + 88, y0 - 12, "α", { s: 21, i: true, a: "start" });
  const g1 = m * Math.sin(r), g2 = m * Math.cos(r); u += pil(cx, cy, cx - g1 * k * Math.cos(r), cy + g1 * k * Math.sin(r), "#7fb0e0", 4) + pil(cx, cy, cx + g2 * k * Math.sin(r), cy + g2 * k * Math.cos(r), "#7fb0e0", 4) + strek(`M${rd(cx - g1 * k * Math.cos(r))} ${rd(cy + g1 * k * Math.sin(r))}L${rd(cx)} ${rd(cy + m * k)}L${rd(cx + g2 * k * Math.sin(r))} ${rd(cy + g2 * k * Math.cos(r))}`, "#7fb0e0", 1.8, 'stroke-dasharray="5 5"') + krefter([[cx, cy, 270, m, "G", KF.G, { a: "end", dx: -8, dy: 0 }], [cx, cy, 90 + v, g2, "N", KF.N, { a: "end", dx: -10 }]], k) + TX(cx - g1 * k * Math.cos(r) - 12, cy + g1 * k * Math.sin(r) + 4, "G_∥", { s: 20, f: "#3f7fc0", a: "end", halo: "#fff" }) + TX(cx + g2 * k * Math.sin(r) + 12, cy + g2 * k * Math.cos(r) + 4, "G_⊥", { s: 20, f: "#3f7fc0", a: "start", halo: "#fff" });
  if (o.R) u += krefter([[cx, cy, v, o.R, "R", KF.R, { dy: -6 }]], k); return fig(560, 330, u, o.alt || "En kasse på et skråplan. Tyngden peker rett ned og er delt i en komponent langs planet og en vinkelrett på planet. Normalkraften peker vinkelrett ut fra planet"); };
const bakketog = () => { const v = 7; return fig(640, 222, G(0, -78, 1, P("M10 278L630 202V292H10Z", "#e6dccb", 0) + strek("M10 278L630 202", S, 3) + G(214, 252, 1.05, lok({ ned: true }) + G(229, 0, 1, vogn({ last: true })), -v) + krefter([[400, 190, 180 + v, 1386, "G_∥", KF.G, { dy: 26, dx: 10 }], [330, 176, v, 1319, "bremser", KF.R, { a: "start", dy: -12, dx: -70 }], [546, 149, v, 67, "", KF.R]], .16) + TX(596, 130, "motstand", { s: 17.5, f: KF.R }) + pil(140, 118, 40, 130, S, 2.6) + TX(150, 122, "v, konstant", { s: 19, i: true, a: "start" })), "Toget i nedoverbakke. Tyngdekomponenten langs banen er like lang som bremsekraften og motstanden til sammen"); };
const samfig3 = () => samfig([
  { t: "1. Velg én ting og tegn", f: "#e7eff7", u: C(156, 96, 9, "#5f6b78") + krefter([[156, 96, 270, 1, "G", KF.G], [156, 96, 90, 1, "N", KF.N], [156, 96, 0, 1.5, "F", KF.F], [156, 96, 180, .8, "R", KF.R]], 50) },
  { t: "2. Del i to retninger", f: "#e7eff7", u: TX(16, 72, "langs bevegelsen: ΣF = ma", { s: 18, a: "start" }) + TX(16, 106, "på tvers: ΣF = 0", { s: 18, a: "start" }) + TX(16, 140, "skråplan: mg sin α og mg cos α", { s: 17.5, a: "start", v: 500 }) },
  { t: "3. Finn N før R", f: "#fbf0d8", u: TX(16, 72, "N av likevekten på tvers", { s: 18, a: "start", v: 500 }) + TX(16, 106, "i ro: R så stor som den må", { s: 18, a: "start", v: 500 }) + TX(16, 140, "glir: R = μN", { s: 18, a: "start" }) },
  { t: "4. Regn ut og vurder", f: "#fbf0d8", u: TX(16, 72, "a = ΣF : m", { s: 18, a: "start" }) + TX(16, 106, "så bevegelseslikningene", { s: 18, a: "start", v: 500 }) + TX(16, 140, "rett fortegn, rimelig tall?", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: Velg én ting og tegn kreftene, del i to retninger, finn normalkraften før friksjonen, regn ut akselerasjonen og vurder svaret");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Krefter", f: promille(),
  laer: ["forklare og bruke Newtons tre lover", "tegne kreftene på en ting og regne ut akselerasjonen", "dele krefter i komponenter", "skille mellom hvilefriksjon og glidefriksjon, og måle friksjonstallet", "regne på bevegelse i skråplan med og uten friksjon"],
  inn: [
    `En bakke på 17 promille stiger 17 meter på en kilometer. På sykkel merker du den knapt. Tegnet i riktig målestokk, som i figuren, ser den flat ut. Ingen ville kalt det en bakke.

For et tog på åtte tusen tonn er det en bakke. Tyngden drar toget nedover med en kraft på nesten 1,4 millioner newton. Det er mer enn begge lokomotivene klarer å trekke med til sammen. Slår noen av bremsene, går det ikke fort med en gang, men det går fortere og fortere, og det gir seg ikke.

Verktøyet som gjør at vi kan si slikt med tall, er tre setninger fra 1687.`
  ],
  del: [
  { navn: "Newtons lover", ferd: ["fy1-newton"], antall: [1, 1, 1, 1, 1], inn: [
    `Dytt en bok bortover bordet, og ta bort hånda. Boka stopper. I to tusen år trakk folk den samme slutningen av dette som Aristoteles gjorde: Ting stopper av seg selv, så det må en kraft til for å holde noe i bevegelse.

Det er feil, og det er en dyp feil. Boka stopper ikke av seg selv. Den stopper fordi bordet bremser den. På glatt is ville den gått lenger, og på en luftputebenk enda lenger. Uten noe som bremser, ville den aldri stoppet.

### Første lov

**En ting der summen av kreftene er null, fortsetter med konstant fart i en rett linje. Er den i ro, blir den i ro.**

Legg merke til at loven sier *summen* av kreftene. Den sier ikke at det ikke virker krefter. En bil i jevne 80 km/h på rett vei har motor, luftmotstand, tyngde og normalkraft, og summen er null. Å stå stille og å kjøre jevnt er det samme sett med Newtons øyne. Det er *endringen* som krever en forklaring.`,
    { f: F.bilde("newton1", { navn: true }), t: "En puck på glatt is. Tyngden og normalkraften opphever hverandre, og ingenting virker langs isen. Da er farten konstant." },
    `### Andre lov

Når summen av kreftene *ikke* er null, får tingen en akselerasjon i samme retning som summen. Dobbelt så stor kraft gir dobbelt så stor akselerasjon. Dobbelt så stor masse gir halvparten så stor. Det samles i én likning:

$$\\Sigma F = m \\cdot a$$

Tegnet $\\Sigma$ (sigma) betyr «summen av». Kreftene har fortegn, akkurat som farten, så før du legger sammen, må du ha valgt en positiv retning. Enheten for kraft er definert av loven: Én **newton** er kraften som gir 1 kilogram akselerasjonen 1 m/s². Massen er altså et mål på hvor vanskelig det er å endre farten til noe. Den er den samme på månen som i Narvik.`,
    { eks: "To lokomotiver kan trekke med til sammen 1200 kN når toget starter. Et lastet malmtog har massen 8312 tonn, og motstanden er 50 kN når det så vidt ruller. Hvor stor akselerasjon får toget på flat bane, og hvor lang tid tar det å nå 50 km/h med denne akselerasjonen?", navn: "Toget starter", los: [
      { t: "**Figur.** Positiv retning er fartsretningen. Loddrett er summen av kreftene null, så de kreftene trenger vi ikke her.", f: startkraft() },
      "**Newtons andre lov:** $\\Sigma F = F - R = ma$, så $a = \\frac{F - R}{m}$.",
      "**Tall:** $a = \\frac{1\\,200\\,000\\text{ N} - 50\\,000\\text{ N}}{8\\,312\\,000\\text{ kg}} = 0{,}138\\text{ m/s}^2$.",
      "**Tida:** $t = \\frac{v}{a} = \\frac{13{,}9\\text{ m/s}}{0{,}138\\text{ m/s}^2} = 100\\text{ s}$.",
      "**Rimelig?** Det er tallet vi brukte i kapittel 2, og nå vet du hvor det kom fra. Men det gjelder bare så lenge lokomotivene klarer å trekke med full kraft. Det gjør de ikke når farten øker, og grunnen til det kommer i neste kapittel."] },
    `Hva med koblingen mellom lokomotivet og den første vogna? Der må det virke en kraft som gir *alle* vognene den samme akselerasjonen. Vi ser bort fra lokomotivet og bruker andre lov på vognene alene. De veier 7952 tonn og har en motstand på 48 kN:

$$K = m_{\\text{vogner}} \\cdot a + R_{\\text{vogner}} = 7\\,952\\,000 \\cdot 0{,}1383\\text{ N} + 48\\,000\\text{ N} = 1{,}15\\text{ MN}$$

Midt i toget er det bare halvparten så mange vogner bak, og kraften er halvparten så stor. Bak den siste vogna er den null.

Dette er et triks du får mye bruk for: *Du* velger hva som er «tingen». Hele toget, bare vognene, eller én vogn. Loven gjelder for alle valgene, og du velger det som gir deg kraften du er ute etter.`,
    { f: kobling(), t: "Hver kobling drar bare det som er bak den. Derfor er det den fremste som ryker hvis noe ryker." },
    `### Tredje lov

**Når A virker på B med en kraft, virker B på A med en like stor kraft i motsatt retning.** Krefter finnes bare i par.

De to kreftene er like store, men de virker på *hver sin* ting. Derfor opphever de aldri hverandre. Lokomotivet drar i den første vogna med 1,15 MN framover, og vogna drar i lokomotivet med 1,15 MN bakover. Vogna akselererer likevel, for på *vogna* er det trekket framover som er størst.`,
    { f: F.bilde("newton3", { navn: true }), t: "Dytter Ada på Bo, dytter Bo på Ada. Begge glir hver sin vei. Den letteste får størst akselerasjon, for kreftene er like store." },
    { feil: "«Normalkraften er motkraften til tyngden.» De er ofte like store og motsatt rettet, men de virker på *samme* ting.", rett: "Motkraften til tyngden på en bok er tyngden boka virker på *jorda* med. Motkraften til normalkraften fra bordet på boka er kraften fra boka på bordet. Bytt om på A og B i setningen «kraften fra A på B», så har du motkraften." },
    { tenk: "Jorda drar i deg med 700 N. Du drar i jorda med 700 N. Hvorfor merker ingen at jorda faller mot deg når du hopper ned fra en stol?", svar: "Den gjør det. Men massen til jorda er 5,97 · 10²⁴ kg, så akselerasjonen er 700 N : 5,97 · 10²⁴ kg = 1,2 · 10⁻²² m/s². I løpet av hoppet flytter jorda seg mye kortere enn diameteren til en atomkjerne. Kreftene er like store. Akselerasjonene er det ikke." }
  ], oppg: [
    { grad: 1, sp: "En buss kjører med konstant fart på rett vei. Motoren gir en kraft framover på 3,2 kN. Hvor stor er motstanden? Hvordan vet du det?", svar: "3,2 kN bakover. Farten er konstant, så akselerasjonen er null, og da er summen av kreftene null (første lov)." },
    { grad: 3, sp: "Bruk tallene for toget. Et *tomt* tog har massen 1829 tonn og motstanden 23 kN. Lokomotivene trekker igjen med 1200 kN på flat bane. Finn akselerasjonen, og sammenlign med det lastede toget. Hvorfor blir ikke forholdet mellom akselerasjonene nøyaktig det samme som forholdet mellom massene?", svar: "$a = \\frac{1200 - 23}{1829}$ m/s² = 0,644 m/s². Det er 4,7 ganger så mye som 0,138.\nMassene har forholdet 8312 : 1829 = 4,54. Hadde summen av kreftene vært den samme, ville akselerasjonene hatt nøyaktig det forholdet. Men motstanden er mindre på det tomme toget, så summen av kreftene er litt større (1177 mot 1150 kN)." },
    { grad: 4, sp: "En elev sier: «Hesten drar i vogna, og vogna drar like hardt i hesten. Da er summen null, og de kan aldri komme i gang.» Forklar feilen med kraftfigurer for hesten og for vogna hver for seg.", svar: "Han legger sammen krefter som virker på to forskjellige ting. På *vogna* virker draget fra hesten framover og friksjonen bakover. Er draget størst, akselererer vogna. På *hesten* virker draget fra vogna bakover og friksjonen fra bakken på hovene framover. Er friksjonen størst, akselererer hesten. De to dragkreftene er like store, men står i hver sin figur.\nSer vi på hest og vogn som én ting, er dragkreftene indre krefter, og det som får det hele i gang, er at friksjonen fra bakken framover på hesten er større enn friksjonen bakover på vogna." },
    { grad: 5, sp: "Et tog med like vogner rygger, altså skyver lokomotivet vognene foran seg. Hvor i toget er kraften i koblingene størst nå? Hva slags kraft er det? Hvorfor er lange godstog mer utsatt for å spore av når de skyves i en sving enn når de trekkes? Tegn og forklar.", svar: "Kraften er fortsatt størst nærmest lokomotivet, for den koblingen må skyve alle vognene. Men nå er det trykk i stedet for strekk.\nI en sving ligger koblingene ikke på linje. Når toget *trekkes*, drar strekket vognene inn mot innsiden av svingen. Når det *skyves*, presser trykket dem utover, som når du skyver en lang kjede bortover et bord: Den bretter seg. Er kraften stor nok, løftes hjulet over skinnen. Derfor er det grenser for hvor hardt et langt tog kan skyves eller bremses bare fra den ene enden." }
  ] },
  { navn: "Finn kreftene", ferd: ["fy1-krefter"], antall: [1, 1, 1, 1, 1], inn: [
    `Still deg på en badevekt i en heis. Når heisen starter oppover, viser vekta flere kilo mer enn vanlig. Like før den stopper, viser den for lite. Du har ikke rukket å legge på deg. Vekta måler nemlig ikke massen din, og heller ikke tyngden. Den måler hvor hardt den må dytte på deg.

### Fire krefter du trenger

- **Tyngden** $G = mg$ er kraften fra jorda. Den peker rett ned og virker alltid.
- **Normalkraften** $N$ er kraften fra et underlag. Den står vinkelrett på flaten og er *akkurat så stor som den må være* for at tingen ikke skal synke ned i den.
- **Snordraget** $S$ er kraften fra en snor, et tau eller en kobling. Det peker alltid langs snora, bort fra tingen. En snor kan ikke dytte.
- **Friksjonen** $R$ virker langs flaten og får sin egen del. Luftmotstanden $L$ kommer i kapittel 5.

Alle krefter kommer fra noe. Kan du ikke si *hva* som virker med kraften, finnes den ikke. Det er den beste testen på kraftfigurer. «Kraften framover fra farten» består den ikke.`,
    { f: F.bilde("fri", { navn: true }), t: "Situasjonen til venstre og kraftfiguren til høyre. I figuren er sleden bare et punkt, og alt som ikke er en kraft på sleden, er borte." },
    { regel: "1. Velg **én ting**, og tegn den som et punkt.\n2. Tegn alle kreftene *på* den, med navn. Spør: Hva berører den? Så legger du til tyngden.\n3. Velg positiv retning langs bevegelsen, og en på tvers.\n4. Del skrå krefter i komponenter.\n5. Sett opp $\\Sigma F = ma$ i hver retning. Der det ikke skjer noe, er $a = 0$.", navn: "Oppskrift på kraftoppgaver" },
    { feil: "Å tegne en kraft framover på en puck som glir bortover isen, fordi den beveger seg den veien.", rett: "Køllen virket med en kraft mens den var borti pucken, og den er over. Nå er det bare tyngden, normalkraften og litt friksjon *bakover*. Fart er ikke en kraft." },
    { eks: "En person på 70 kg står på en badevekt i en heis. Hva viser vekta når heisen starter oppover med akselerasjonen 1,0 m/s², når den går med konstant fart, og når den bremser med 1,0 m/s²?", navn: "Badevekta i heisen", f: heisvekt(), los: [
      "**Kreftene på personen:** Tyngden $G = mg = 70 \\cdot 9{,}81\\text{ N} = 687\\text{ N}$ ned, og normalkraften $N$ fra vekta opp. Positiv retning er oppover.",
      "**Andre lov:** $N - mg = ma$, så $N = m(g + a)$.",
      "**Starter:** $a = +1{,}0$ gir $N = 70 \\cdot 10{,}81\\text{ N} = 757\\text{ N}$.",
      "**Konstant fart:** $a = 0$ gir $N = 687\\text{ N}$.",
      "**Bremser på vei opp:** $a = -1{,}0$ gir $N = 70 \\cdot 8{,}81\\text{ N} = 617\\text{ N}$.",
      "**Vekta** er laget for å stå stille. Den deler på 9,81 og viser 77 kg, 70 kg og 63 kg.",
      "**Rimelig?** Ta det til ytterpunktet: Ryker heisen og faller fritt, er $a = -9{,}81$, og $N$ blir null. Personen svever. Det er slik astronauter blir vektløse: ikke fordi tyngden er borte, men fordi både de og romstasjonen er i fritt fall."] },
    `### Krefter på skrå

Drar du en slede med en snor på skrå, gjør kraften to ting på en gang: Den drar sleden framover, og den løfter litt. Vi **dekomponerer** kraften, altså erstatter den med to krefter som til sammen gjør nøyaktig det samme: $F_x$ langs bakken og $F_y$ rett opp. I den rettvinklede trekanten er $F$ hypotenusen:

$$F_x = F\\cos\\alpha \\qquad F_y = F\\sin\\alpha$$`,
    { f: skraadrag(), t: "De to lyse pilene kan erstatte den mørke. Husk å ikke ta med begge deler." },
    { eks: "En slede med last har massen 25 kg og dras med 80 N i en snor som danner 30° med bakken. Finn normalkraften fra snøen.", navn: "Normalkraften er ikke alltid mg", los: [
      "**På tvers av bevegelsen** (loddrett) er akselerasjonen null: $N + F\\sin\\alpha - mg = 0$.",
      "$N = mg - F\\sin\\alpha = 25 \\cdot 9{,}81\\text{ N} - 80\\text{ N} \\cdot \\sin 30° = 245\\text{ N} - 40\\text{ N} = 205\\text{ N}$.",
      "**Hva betyr det?** Snora bærer 40 N av tyngden, så snøen slipper unna med resten. Skyver du sleden nedover på skrå i stedet, blir normalkraften *større* enn tyngden. Det er en av grunnene til at det er lettere å dra enn å skyve."] },
    `### Likevekt i to retninger

Henger noe i ro, er summen av kreftene null i *begge* retninger. En lampe på 2,4 kg henger midt på en line mellom to hus, og lina danner 20° med vannrett på hver side. De to snordragene er like store. Loddrett må de bære tyngden:

$$2S\\sin 20° = mg \\quad\\text{gir}\\quad S = \\frac{2{,}4 \\cdot 9{,}81\\text{ N}}{2\\sin 20°} = 34\\text{ N}$$`,
    { f: lampe(), t: "Hvert snordrag er større enn hele tyngden på 23,5 N, for bare en liten del av det peker oppover." },
    `Jo strammere lina er, desto mindre er vinkelen, og desto større er kraften. Ved 1° er den 674 N. Helt vannrett kan den aldri bli, for da er $\\sin 0° = 0$, og ingen kraft i verden er stor nok. Ledningen over sporet på Ofotbanen henger under en bæreline av akkurat denne grunnen: Bærelina får lov til å henge i en bue, og kontaktledningen blir holdt vannrett av mange korte tråder.`,
    { tenk: "Du henger klesvask midt på en stram snor. Hvorfor ryker snora lettere når den er stram enn når den henger slakt?", svar: "Den loddrette delen av de to snordragene må bære tøyet. Når snora er stram, er vinkelen med vannrett liten, og bare en liten del av hvert drag peker opp. Draget må da være mye større enn tyngden. Henger snora slakt, er vinkelen stor, og draget trenger ikke være stort." }
  ], oppg: [
    { grad: 2, sp: "En lampe på 1,5 kg henger i en ledning fra taket. Tegn kreftene på lampa, og finn størrelsen på dem. Hva er motkraften til tyngden?", svar: "Tyngden $G = 1{,}5 \\cdot 9{,}81 = 14{,}7$ N ned, og snordraget fra ledningen 14,7 N opp (lampa er i ro).\nMotkraften til tyngden er kraften fra lampa på jorda, 14,7 N oppover. Den virker på jorda og er ikke med i figuren." },
    { grad: 3, sp: "En heis på 850 kg henger i en kabel. Finn kraften i kabelen i fire tilfeller:\na) Heisen står stille\nb) Den går opp med 2,0 m/s\nc) Den starter nedover med akselerasjonen 1,2 m/s²\nd) Den bremser på vei ned med 1,2 m/s²", svar: "a) 850 · 9,81 = 8,34 kN\nb) Det samme, 8,34 kN, for farten er konstant.\nc) Positiv retning opp: $a = -1{,}2$. $S = 850 \\cdot (9{,}81 - 1{,}2) = 7{,}32$ kN\nd) Farten er negativ og blir mindre negativ, så $a = +1{,}2$. $S = 850 \\cdot 11{,}01 = 9{,}36$ kN" },
    { grad: 4, sp: "En vogn på 2,0 kg står på et bord uten friksjon og er bundet til et lodd på 0,50 kg i en snor over en lett trinse. En elev påstår at akselerasjonen er $\\frac{0{,}50 \\cdot 9{,}81}{2{,}0} = 2{,}5$ m/s². Finn feilen, regn riktig, og finn snordraget.", svar: "Tyngden av loddet skal akselerere *både* vogna og loddet selv, til sammen 2,50 kg: $a = \\frac{0{,}50 \\cdot 9{,}81}{2{,}50} = 1{,}96$ m/s².\nSnordraget er den eneste kraften på vogna langs bordet: $S = 2{,}0 \\cdot 1{,}96 = 3{,}9$ N. Det er *mindre* enn tyngden av loddet (4,9 N), og det må det være, ellers ville loddet ikke akselerert nedover. Eleven har brukt 4,9 N som snordrag." },
    { grad: 5, sp: "En klatrer på 70 kg henger midt på et tau mellom to fjellvegger som står 10,0 m fra hverandre. Tauet tåler 12 kN før det ryker, men sikkerhetsregelen er at det skal være minst ti ganger så sterkt som kraften i det. Hvor mye må midten av tauet henge under festene? Hvor langt må tauet være?", svar: "Største tillatte snordrag: 1,2 kN. $2S\\sin\\alpha = mg$ gir $\\sin\\alpha = \\frac{687}{2400} = 0{,}286$, $\\alpha = 16{,}6°$.\nHenget: $5{,}0 \\cdot \\tan 16{,}6° = 1{,}49$ m ≈ 1,5 m.\nLengden: $2 \\cdot \\frac{5{,}0}{\\cos 16{,}6°} = 10{,}4$ m. Bare 44 cm lengre enn avstanden.\nEt tau som er strammet helt, er altså farlig. (Dynamiske belastninger, som når noen faller, gir enda større krefter. Dette er ikke en oppskrift på å rigge tau.)" }
  ] },
  { navn: "Friksjon", ferd: ["fy1-friksjon"], antall: [1, 1, 1, 1, 1], inn: [
    `To lokomotiver på til sammen 360 tonn drar et tog på over åtte tusen. Det eneste som holder dem fast i bakken, er 24 stålhjul på glatte stålskinner. Hvert hjul berører skinnen på en flate som er omtrent så stor som en lillefingernegl. At det går i det hele tatt, skyldes friksjonen. At det går *lett*, skyldes at den er liten.

### To slags friksjon

Skyv på en tung kasse. Først skjer det ingenting. Skyver du med 50 newton, svarer gulvet med 50 newton den andre veien. Skyver du med 100, svarer det med 100. Denne **hvilefriksjonen** er alltid akkurat så stor som den må være for å holde kassa i ro. Men den har en grense. Skyver du hardere enn grensen, glipper taket, og kassa begynner å gli. Fra da av er det **glidefriksjonen** som virker, og den er som regel litt mindre og omtrent like stor uansett fart.`,
    { f: friksjonsgraf(), t: "En kasse på 40 kg på et gulv med friksjonstallet 0,50 i ro og 0,40 når den glir." },
    `Begge grensene er proporsjonale med hvor hardt flatene presses mot hverandre, altså med normalkraften:

$$R = \\mu N$$

Tallet $\\mu$ (my) er **friksjonstallet**. Det har ingen enhet, for det er en kraft delt på en kraft. Det avhenger av *begge* materialene og av om det er tørt, vått eller fett mellom dem.`,
    { tab: [["Flater", "$\\mu$ (omtrent)"], ["gummi mot tørr asfalt", "0,7–1,0"], ["gummi mot is", "0,1"], ["tre mot tre", "0,3–0,5"], ["stål mot stål, tørt", "0,3–0,6"], ["stål mot stål, vått eller med løv", "0,05–0,2"], ["ski mot snø", "0,03–0,1"]], t: "Friksjonstall varierer mye. Bruk dem til anslag, og mål selv når det betyr noe." },
    { regel: "- **I ro:** $R$ er så stor som den trenger å være. Finn den av $\\Sigma F = 0$. Den er *ikke* lik $\\mu N$, bare *høyst* $\\mu N$.\n- **Glir:** $R = \\mu N$, og den peker mot glideretningen.\n- Finn alltid $N$ først. På flatt gulv uten skrå krefter er $N = mg$. Ellers er den ikke det.", navn: "Slik bruker du friksjon" },
    `At friksjonen ikke avhenger av hvor stor flaten er, virker rart. Forklaringen er at to flater bare berører hverandre i små topper. Legger du kassa på høykant, blir flaten mindre, men trykket større, og da presses toppene hardere sammen. Den virkelige berøringen blir omtrent den samme. Modellen er god for harde, tørre ting. For myk gummi og for lim er den dårlig.

### Friksjon er det som driver deg framover

Når du går, skyver du bakken bakover med foten. Bakken skyver deg framover (Newtons tredje lov). Det er friksjon, og den er grunnen til at du kommer noe sted. På blank is ser du hva som skjer uten den. Det samme gjelder drivhjulene på et lokomotiv. Så lenge de ruller uten å slure, er det *hvilefriksjon* mellom hjul og skinne, og den kan høyst være $\\mu N$.`,
    { eks: "Lokomotivene har massen 360 tonn og trekker med 1200 kN. Hvor stort må friksjonstallet mellom hjul og skinner minst være? Hva skjer når skinnene er våte og $\\mu = 0{,}15$?", navn: "Hvor hardt kan et lokomotiv trekke?", los: [
      "**Loddrett:** Banen er flat, så $N = mg = 360\\,000 \\cdot 9{,}81\\text{ N} = 3{,}53\\text{ MN}$.",
      "**Kravet:** $\\mu N \\ge F$, så $\\mu \\ge \\frac{F}{N} = \\frac{1{,}20\\text{ MN}}{3{,}53\\text{ MN}} = 0{,}34$.",
      "**Våte skinner:** Største trekkraft blir $0{,}15 \\cdot 3{,}53\\text{ MN} = 0{,}53\\text{ MN}$, under halvparten.",
      "**Rimelig?** Ja, og det forklarer to ting. Lokomotiver er tunge *med vilje*, for tyngden gir friksjon. Og de har med seg sand, som blåses ned foran hjulene når det er glatt."] },
    `At et hjul *ruller*, er en helt annen sak. Da glir ingenting mot noe annet, og motstanden er liten. For malmtoget er den 50 kN på 81,5 MN tyngde. Det er seks *titusendeler*. Skulle du dratt den samme lasten bortover som en slede, måtte du brukt flere hundre ganger så stor kraft.`,
    { gjor: "Dette kan gjøres hjemme eller på skolen.\n\n**Utstyr:** et brett på minst 80 cm, en bok med stivt omslag, telefon med vater eller vinkelmåler.\n\n**Slik gjør du:**\n\n1. Legg boka på brettet med telefonen oppå (bruk to gummistrikker rundt, så den ikke faller).\n2. Løft den ene enden av brettet *sakte* til boka så vidt begynner å gli. Stopp, og les av vinkelen.\n3. Gjør det fem ganger. Finn middelverdien og usikkerheten.\n4. Regn ut $\\mu = \\tan\\alpha$. Hvorfor det blir slik, står i neste del.\n5. Prøv igjen med dobbel masse (to bøker). Hva venter du?\n\n**Risiko:** liten. Ha noe mykt i enden av brettet, og hold føttene unna.\n\n**Feilkilder:** Rister du på brettet, begynner boka å gli for tidlig. Løfter du fort, leser du av for sent.", navn: "Forsøk: Når begynner den å gli?" },
    { f: vinkelrigg(), t: "Fem forsøk ga 19,0°, 20,5°, 18,8°, 19,6° og 19,1°. Middelverdien er 19,4° med usikkerheten 0,9°, så friksjonstallet i ro er $\\tan 19{,}4° = 0{,}35 \\pm 0{,}02$. (Målingene er laget for boka.)" },
    `På skolen kan dere også måle *glidefriksjonen*: Dra en kloss bortover bordet med en kraftmåler, med konstant fart. Da er draget lik friksjonen. Legg på lodd, mål på nytt, og tegn friksjonen mot normalkraften. Stigningstallet er $\\mu$.`,
    { f: rngraf(), t: "Seks målinger med en trekloss på en benk (laget for boka). Linja går gjennom origo, og $\\mu = 0{,}27 \\pm 0{,}02$." },
    { feil: "Å regne ut $\\mu N$ for en ting som står i ro, og bruke det som friksjonen.", rett: "Finn først ut om tingen glir. Er skyvekraften mindre enn $\\mu N$, står den i ro, og friksjonen er lik skyvekraften." }
  ], oppg: [
    { grad: 2, sp: "En kasse på 25 kg står på et gulv. Friksjonstallet er 0,45 i ro og 0,35 når den glir. Finn friksjonen og akselerasjonen når du skyver vannrett med denne kraften:\na) 80 N\nb) 130 N", svar: "$N = 245$ N. Største hvilefriksjon: $0{,}45 \\cdot 245 = 110$ N.\na) 80 N < 110 N: Kassa står i ro. Friksjonen er 80 N og akselerasjonen null.\nb) 130 N > 110 N: Kassa glir. $R = 0{,}35 \\cdot 245 = 86$ N, og $a = \\frac{130 - 86}{25} = 1{,}8$ m/s²." },
    { grad: 3, sp: "Vis at bremselengden for en bil med låste hjul på flat vei er $s = \\frac{v_0^2}{2\\mu g}$. Regn ut for 80 km/h på tørr asfalt ($\\mu = 0{,}8$) og på is ($\\mu = 0{,}1$). Hvorfor er massen ikke med?", svar: "Friksjonen er den eneste vannrette kraften: $ma = -\\mu mg$, så $a = -\\mu g$. Den tidløse likningen med $v = 0$ gir $s = \\frac{v_0^2}{2\\mu g}$.\n80 km/h = 22,2 m/s. Tørt: $\\frac{494}{2 \\cdot 0{,}8 \\cdot 9{,}81} = 31$ m. Is: 0,25 km (252 m).\nMassen forsvinner fordi en tyngre bil har både større friksjon og er vanskeligere å stoppe, og de to øker like mye. I praksis bremser tunge kjøretøy ofte dårligere fordi bremsene og dekkene er annerledes." },
    { grad: 4, sp: "Et tomt malmtog (1829 t) skal starte oppover fra Narvik. Lokomotivene kan trekke med 1200 kN når det er tørt. Noen foreslår å bytte dem ut med lettere lokomotiver med like sterke motorer, for å spare energi. Drøft forslaget.", svar: "Trekkraften er begrenset av friksjonen, $\\mu mg$, ikke bare av motorene. Halveres massen til lokomotivene, halveres den største trekkraften ved samme friksjonstall, uansett hvor sterke motorene er.\nFor det tomme toget kan det likevel gå, for motstanden og tyngdekomponenten er mye mindre. Men de samme lokomotivene skal hente det lastede toget over de svenske bakkene, og der trengs kraften. Man sparer dessuten lite: Lokomotivene er 360 av 8312 tonn, altså 4 %, på veien ned." },
    { grad: 5, sp: "Du drar en kasse på 30 kg med konstant fart bortover gulvet i en snor med vinkelen $\\alpha$ over vannrett. $\\mu = 0{,}40$. Vis at $F = \\frac{\\mu mg}{\\cos\\alpha + \\mu\\sin\\alpha}$. Regn ut $F$ for 0°, 10°, 20°, 30° og 40°, og finn omtrent hvilken vinkel som krever minst kraft. Forklar hvorfor det ikke er 0°.", svar: "Loddrett: $N = mg - F\\sin\\alpha$. Vannrett: $F\\cos\\alpha = \\mu N = \\mu mg - \\mu F\\sin\\alpha$. Samler vi $F$: $F(\\cos\\alpha + \\mu\\sin\\alpha) = \\mu mg$.\n$\\mu mg = 117{,}7$ N. 0°: 118 N, 10°: 112 N, 20°: 109 N, 30°: 110 N, 40°: 115 N. Minst rundt 20–25° (nøyaktig der $\\tan\\alpha = \\mu$, altså 21,8°).\nLøfter du litt, blir normalkraften mindre og dermed friksjonen, og du taper nesten ingenting på komponenten framover, for $\\cos\\alpha$ er nær 1 for små vinkler." }
  ] },
  { navn: "Skråplan", ferd: ["fy1-skraplan"], antall: [1, 1, 1, 1, 1], inn: [
    `Fra Riksgränsen til Narvik faller banen 476 meter på 39 kilometer. Det er 12 promille i snitt og opptil 17. Vi begynte kapitlet med å si at det er nesten flatt. Nå skal vi regne ut hvorfor det likevel er nok.

### Velg aksene lurt

En kasse ligger på et skråplan. Tyngden peker rett ned, men kassa kan ikke bevege seg rett ned. Den kan bare bevege seg *langs* planet. Derfor velger vi aksene langs planet og vinkelrett på det, og deler tyngden i de to retningene.`,
    { f: planet(), t: "Tyngden er delt i to: $G_\\parallel$ langs planet og $G_\\perp$ vinkelrett på det. Pilene er tegnet i riktig forhold for 25°." },
    `Vinkelen mellom tyngden og normalen på planet er den samme som helningen $\\alpha$. (De to rettvinklede trekantene i figuren er formlike.) Det gir

$$G_\\parallel = mg\\sin\\alpha \\qquad G_\\perp = mg\\cos\\alpha$$

Er du usikker på hvem som er sinus, så prøv ytterpunktene. På flat mark er $\\alpha = 0$, og ingenting skal dra kassa bortover: $\\sin 0° = 0$ passer.

Vinkelrett på planet skjer det ingenting, så $N = mg\\cos\\alpha$. Langs planet er summen av kreftene uten friksjon $mg\\sin\\alpha$, og da er

$$ma = mg\\sin\\alpha \\quad\\text{som gir}\\quad a = g\\sin\\alpha$$

Massen er borte. En lett kjelke og en tung glir like fort, av samme grunn som at ting faller likt.

### Med friksjon

Glir kassa *nedover*, peker friksjonen oppover:

$$ma = mg\\sin\\alpha - \\mu mg\\cos\\alpha \\quad\\text{så}\\quad a = g(\\sin\\alpha - \\mu\\cos\\alpha)$$

Glir den *oppover* etter en dytt, peker friksjonen nedover, og begge leddene får samme fortegn. Da bremser den hardere på vei opp enn den øker farten på vei ned.

Når begynner en ting i ro å gli? Akkurat på grensen er $mg\\sin\\alpha = \\mu mg\\cos\\alpha$. Vi deler på $mg\\cos\\alpha$:

$$\\mu = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\tan\\alpha$$

Det var det du brukte i forsøket med boka. Massen faller bort her også, så to bøker skal begynne å gli ved samme vinkel som én.`,
    { eks: "En kasse på 40 kg glir ned en lasterampe med helning 25°. Glidefriksjonstallet er 0,30. Finn akselerasjonen, og farten etter 3,0 m når den starter fra ro.", navn: "Kassa på rampa", los: [
      { t: "**Figur:** Tre krefter: tyngden (delt i to), normalkraften og friksjonen, som peker opp langs planet. Positiv retning er nedover langs planet.", f: planet({ R: 107, alt: "Den samme kassa med friksjonen tegnet inn. Den peker oppover langs planet" }) },
      "$G_\\parallel = 40 \\cdot 9{,}81 \\cdot \\sin 25°\\text{ N} = 166\\text{ N}$ og $N = 40 \\cdot 9{,}81 \\cdot \\cos 25°\\text{ N} = 356\\text{ N}$.",
      "$R = \\mu N = 0{,}30 \\cdot 356\\text{ N} = 107\\text{ N}$.",
      "$a = \\frac{166\\text{ N} - 107\\text{ N}}{40\\text{ kg}} = 1{,}48\\text{ m/s}^2$.",
      "**Farten** av den tidløse likningen: $v = \\sqrt{2as} = \\sqrt{2 \\cdot 1{,}48 \\cdot 3{,}0}\\text{ m/s} = 3{,}0\\text{ m/s}$.",
      "**Rimelig?** Uten friksjon ville akselerasjonen vært 4,1 m/s². Kontroll: $\\tan 25° = 0{,}47$ er større enn $\\mu$, så den skal gli."] },
    { eks: "Et lastet malmtog på 8312 tonn kjører ned en bakke på 17 promille. Hvor stor er tyngdekomponenten langs banen? Hvor stor bremsekraft trengs for å holde konstant 50 km/h, når motstanden da er 72 kN?", navn: "Toget i bakken", los: [
      "**Vinkelen:** 17 promille betyr $\\tan\\alpha = 0{,}017$, så $\\alpha = 0{,}974°$.",
      "**Tyngdekomponenten:** $G_\\parallel = mg\\sin\\alpha = 8{,}312 \\cdot 10^{6} \\cdot 9{,}81 \\cdot \\sin 0{,}974°\\text{ N} = 1386\\text{ kN}$.",
      { t: "**Konstant fart** betyr $\\Sigma F = 0$: $B + 72\\text{ kN} = 1386\\text{ kN}$, så bremsekraften er $B = 1314\\text{ kN}$.", f: bakketog() },
      "**Rimelig?** For så små vinkler er $\\sin\\alpha \\approx \\tan\\alpha$, så du kan bare gange tyngden på 81,5 MN med 0,017. Svaret blir det samme.",
      "**Hva betyr det?** Lokomotivene kan bremse elektrisk med høyst 750 kN. Det er ikke nok i den bratteste bakken. Resten må tas av bremseklosser på vognene."] },
    `Hva om ingen bremser? Da er akselerasjonen $\\frac{1386 - 50}{8312} = 0{,}16$ m/s². Det høres lite ut. Men etter ett minutt har farten økt med 9,6 m/s, altså 35 km/h, og toget er fortsatt i bakken. Små akselerasjoner blir farlige når de får holde på lenge.

Snu spørsmålet også: Kunne toget kjørt den andre veien, *opp* fra Narvik med full last? Lokomotivene klarer 1200 kN. Tyngden drar med 1386. Svaret er nei. Banen virker fordi den tunge lasten skal ned og de lette, tomme vognene opp.

Legg merke til hvilken vei vi gikk. Vi valgte toget som én ting, delte tyngden i to retninger, brukte $\\Sigma F = 0$ langs banen og sammenlignet med det lokomotivene klarer. Det er den samme oppskriften som for kassa på 40 kg. Tallene er 200 000 ganger større, men det er ingen ny fysikk i dem. Det er hele poenget med en lov.`,
    { snakk: "Diskuter: Hva er forskjellen på å si at friksjonen «alltid er til hinder» og å si at den «alltid virker mot at flatene glir mot hverandre»? Finn tre eksempler der den siste setningen er riktig og den første er feil." }
  ], oppg: [
    { grad: 1, sp: "En kjelke på 12 kg står i en bakke på 10°. Finn tyngdekomponentene langs og vinkelrett på bakken. Kontroller med Pytagoras.", svar: "$G = 117{,}7$ N. $G_\\parallel = 117{,}7 \\cdot \\sin 10° = 20{,}4$ N. $G_\\perp = 117{,}7 \\cdot \\cos 10° = 115{,}9$ N.\n$\\sqrt{20{,}4^2 + 115{,}9^2} = 117{,}7$ N. Stemmer." },
    { grad: 3, sp: "En skiløper starter fra ro og står på ski ned en bakke på 6,0° med friksjonstallet 0,050. Se bort fra luftmotstanden.\na) Finn akselerasjonen.\nb) Hvor fort går det etter 100 m?\nc) Bakken flater ut. Hvor langt glir løperen på flatmark?", svar: "a) $a = 9{,}81(\\sin 6° - 0{,}050\\cos 6°) = 0{,}54$ m/s².\nb) $v = \\sqrt{2 \\cdot 0{,}538 \\cdot 100} = 10{,}4$ m/s.\nc) På flatmark er $a = -\\mu g = -0{,}49$ m/s². $s = \\frac{10{,}4^2}{2 \\cdot 0{,}49} = 110$ m. (I virkeligheten kortere, for ved 10 m/s er luftmotstanden ikke til å se bort fra.)" },
    { grad: 4, sp: "En kloss får en dytt og glir 1,20 m opp et skråplan på 30° før den stopper. Startfarten var 4,0 m/s. Finn friksjonstallet. Kommer klossen til å gli ned igjen, og hvor fort går den i så fall når den er tilbake?", svar: "Opp: $a = -\\frac{4{,}0^2}{2 \\cdot 1{,}20} = -6{,}67$ m/s². Både tyngden og friksjonen peker nedover: $g(\\sin 30° + \\mu\\cos 30°) = 6{,}67$, så $\\mu = \\frac{0{,}680 - 0{,}500}{0{,}866} = 0{,}21$.\n$\\tan 30° = 0{,}58 > 0{,}21$, så den glir ned igjen.\nNed: $\\frac{a}{g} = 0{,}500 - 0{,}208 \\cdot 0{,}866 = 0{,}320$, så $a = 3{,}14$ m/s², og $v = \\sqrt{2 \\cdot 3{,}14 \\cdot 1{,}20} = 2{,}7$ m/s. Den kommer tilbake saktere enn den dro." },
    { grad: 5, sp: "Hvor bratt bakke kan det lastede toget *så vidt* starte i, og hvor bratt kan det tomme? Bruk 1200 kN, motstand 50 kN og 23 kN, og massene 8312 t og 1829 t. Uttrykk svaret i promille. Bruk resultatet til å drøfte hvorfor en jernbane i fjellet må legges i lange slynger og tunneler, mens en vei kan gå rett opp.", svar: "Lastet: $\\sin\\alpha = \\frac{1200 - 50}{81\\,540} = 0{,}0141$, altså 14 promille. Tomt: $\\frac{1200 - 23}{17\\,940} = 0{,}0656$, altså 66 promille.\nTrekkraften er begrenset av friksjonen på drivhjulene, og bare lokomotivene har drivhjul. For hele toget er forholdet mellom trekkraft og tyngde høyst 1200 : 81 540 = 1,5 %. En bil med drift på alle hjul har $\\mu \\approx 0{,}8$ på hele tyngden og kan teoretisk klatre i $\\tan\\alpha = 0{,}8$. Derfor må banen vinne høyde over en lang strekning, og det går bare med slynger, bruer og tunneler." }
  ] },
  { navn: "Test deg selv", km: "KM5134", inn: [
    `I disse oppgavene må du selv finne ut hvilke krefter som virker. Tegn alltid. De fleste feil i kraftoppgaver er ikke regnefeil. Det er en kraft som mangler, en kraft som er tegnet på feil ting, eller en komponent som peker feil vei. Alt det ser du i en figur, og ingenting av det ser du i en formel.

### Krefter og bevegelse i samme oppgave

Krefter gir akselerasjon, og akselerasjonen gir bevegelsen. De to kapitlene henger sammen i ett ledd: $a$. Får du oppgitt krefter og spørsmål om fart, går veien $\\Sigma F \\to a \\to v$. Får du oppgitt en bevegelse og spørsmål om en kraft, går den motsatt.

En kraftfigur er riktig når den består tre prøver. Kan du si hva hver kraft kommer *fra*? Peker summen av pilene samme vei som akselerasjonen, og er de like lange der ingenting endrer seg? Og har du bare tatt med krefter *på* tingen, ikke krefter fra den? Den midterste prøven avslører mest. Bremser bilen, skal pilene bakover være lengst, selv om bilen kjører framover. Og gjør bilen en sving med jevn fart, er summen *ikke* null, for retningen endrer seg. Slike bevegelser hører til Fysikk 2, der loven er den samme.`,
    { eks: "En bil på 1400 kg kjører i 90 km/h og bremser jevnt til 50 km/h på 60 m, på flat vei. Hvor stor er bremsekraften? Hva er det minste friksjonstallet mellom dekk og vei som gjør dette mulig?", navn: "Fra bevegelse til kraft", los: [
      "**Bevegelsen først.** $v_0 = 25{,}0$ m/s, $v = 13{,}9$ m/s, $s = 60$ m. Tida mangler, så vi bruker den tidløse: $a = \\frac{v^2 - v_0^2}{2s} = \\frac{193 - 625}{120}\\text{ m/s}^2 = -3{,}6\\text{ m/s}^2$.",
      "**Så kreftene.** Den eneste store vannrette kraften er friksjonen fra veien: $R = m|a| = 1400 \\cdot 3{,}6\\text{ N} = 5{,}0\\text{ kN}$, bakover.",
      "**Friksjonstallet:** $R \\le \\mu N = \\mu mg$, så $\\mu \\ge \\frac{|a|}{g} = \\frac{3{,}6}{9{,}81} = 0{,}37$.",
      "**Rimelig?** På tørr asfalt er det ingen sak. På snø med $\\mu = 0{,}2$ er det umulig, uansett hvor gode bremsene er."] },
    { tab: [["Situasjon", "Det som er lett å glemme"], ["heis, trinse, lodd", "$a$ er lik for alt som henger sammen"], ["snor på skrå", "$N$ er ikke $mg$"], ["ting i ro med friksjon", "$R$ er ikke $\\mu N$"], ["skråplan", "$N = mg\\cos\\alpha$, og friksjonen snur når bevegelsen snur"], ["konstant fart", "$\\Sigma F = 0$, også i en bakke"], ["to ting som virker på hverandre", "kreftene er like store, men på hver sin ting"]] },
    `### To svar på samme spørsmål

*«Et lastet tog ruller nedover med konstant fart. Hvilke krefter virker, og hvordan vet du at de er i balanse?»*`,
    { les: "Middels svar", tekst: "Tyngden drar toget nedover, og bremsene holder igjen. Siden toget går nedover, er tyngden litt større enn bremsene, ellers ville det stoppet." },
    { les: "Godt svar", tekst: "På toget virker tyngden, normalkraften fra skinnene, bremsekraften og motstanden fra luft og lagre. Jeg deler tyngden i en komponent langs banen og en vinkelrett på den. Vinkelrett på banen er det ingen bevegelse, så normalkraften er like stor som den komponenten. Langs banen er farten konstant, altså er akselerasjonen null, og etter Newtons første lov er summen av kreftene null. Bremsekraften og motstanden er derfor til sammen *nøyaktig* like store som tyngdekomponenten. Toget trenger ikke noe overskudd av kraft nedover for å fortsette å rulle. Et overskudd ville gitt økende fart." },
    "Det første svaret er det Aristoteles ville gitt. Det forutsetter at bevegelse krever en kraft i fartsretningen. Akkurat den misforståelsen er så vanlig at en sensor gjerne spør om den. Se også hvordan det gode svaret er bygd: Det velger én ting, nevner alle kreftene på den, deler i to retninger og viser til en lov hver gang det trekker en slutning. Det er oppskriften fra delkapittel 3B, sagt med ord.",
    { les: "Togets regnskap, etter kapittel 3", tekst: `**Sikkert:** I bakken ned mot Narvik er det tyngden som driver toget. Lokomotivene trenger ikke trekke i det hele tatt. De må holde igjen.

**Nytt:** Det finnes to måter å holde igjen på. Den elektriske bremsen i lokomotivene klarer høyst 750 kN. Bremseklossene på vognene tar resten, og de kan alene ta alt. Førerne kan altså *velge* hvor mye de bruker av hver.

**Mangler:** Hvor mye energi som er med i spillet. En kraft er ikke energi. Den må virke over en strekning.` }
  ], oppg: [
    { grad: 2, sp: "En fallskjermhopper med utstyr har massen 95 kg og faller med konstant fart. Hvor stor er luftmotstanden? Er svaret et annet før skjermen er åpnet enn etter?", svar: "Konstant fart betyr at luftmotstanden er lik tyngden: 95 · 9,81 = 932 N ≈ 0,93 kN. Det gjelder både før og etter, så lenge farten er konstant. Forskjellen er *hvilken* fart som gir 932 N: rundt 200 km/h uten skjerm, og 20 km/h med." },
    { grad: 3, sp: "To klosser på 3,0 kg og 1,0 kg ligger inntil hverandre på et bord uten friksjon. Du skyver på den største med 8,0 N, så den skyver den minste foran seg. Finn akselerasjonen og kraften mellom klossene. Hva blir kraften mellom dem hvis du skyver på den minste i stedet?", svar: "$a = \\frac{8{,}0}{4{,}0} = 2{,}0$ m/s². Kraften på den minste: $1{,}0 \\cdot 2{,}0 = 2{,}0$ N.\nSkyver du på den minste, må den skyve den store: $3{,}0 \\cdot 2{,}0 = 6{,}0$ N. Akselerasjonen er den samme." },
    { grad: 4, sp: "En kasse på 50 kg står på lasteplanet til en bil. Friksjonstallet er 0,40 i ro. Bilen bremser. Hvor stor kan akselerasjonen være uten at kassa glir framover? Hvor lang blir da den korteste trygge bremselengden fra 60 km/h? Endrer svaret seg om kassa er dobbelt så tung? Hvorfor må last likevel alltid sikres?", svar: "Friksjonen fra planet er det som bremser kassa: $ma \\le \\mu mg$, så $a \\le 0{,}40 \\cdot 9{,}81 = 3{,}9$ m/s².\n$s = \\frac{16{,}7^2}{2 \\cdot 3{,}92} = 35$ m.\nMassen faller bort, så en dobbelt så tung kasse glir ved samme akselerasjon.\nEn nødbremsing kan gi 8 m/s², humper gjør normalkraften mindre et øyeblikk, og et vått eller isete plan har mye lavere friksjonstall. Da er 0,40 ikke lenger riktig." },
    { grad: 4, sp: "En kloss på 2,0 kg ligger på et bord med $\\mu = 0{,}25$ (samme tall i ro og glidende). Den er bundet til et lodd over en lett trinse. Hvor tungt må loddet minst være for at det skal begynne å bevege seg? Finn akselerasjonen og snordraget når loddet har massen 1,0 kg.", svar: "Det starter når tyngden av loddet er større enn $\\mu mg = 0{,}25 \\cdot 2{,}0 \\cdot 9{,}81 = 4{,}9$ N, altså når massen er over 0,50 kg.\nMed 1,0 kg: $a = \\frac{9{,}81 - 4{,}905}{3{,}0} = 1{,}64$ m/s² ≈ 1,6 m/s².\nSnordraget fra loddet: $S = 1{,}0 \\cdot (9{,}81 - 1{,}64) = 8{,}2$ N. Kontroll fra klossen: $S = 4{,}905 + 2{,}0 \\cdot 1{,}635 = 8{,}2$ N." },
    { grad: 5, sp: "Havarikommisjonen skriver at den bratteste delen av banen er 25 promille, på et lite stykke nær havna i Narvik. Et lastet tog skal ned der. Bremseklossene på vognene kan ta 1420 kN med den svakeste bremsingen (0,5 bar trykkfall), og mer med sterkere. Undersøk om den svakeste bremsingen er nok til å holde konstant fart, om den elektriske bremsen på 750 kN kan ta resten, og hva som skjer med toget hvis den elektriske bremsen faller ut. Hva ville du som fører gjort *før* denne bakken?", svar: "$G_\\parallel = 81{,}5\\text{ MN} \\cdot 0{,}025 = 2{,}04$ MN. Motstanden er omtrent 0,05–0,07 MN. Bremsene må ta nesten 2,0 MN.\n1,42 MN fra klossene er ikke nok alene. Med 0,75 MN elektrisk i tillegg blir det 2,17 MN, som så vidt holder.\nFaller den elektriske bort, mangler nesten 0,6 MN, og toget akselererer med $\\frac{0{,}57}{8{,}31} = 0{,}07$ m/s². Etter ett minutt har det økt farten med 4 m/s, med mindre føreren bremser hardere med klossene.\nGod praksis er å ha lav fart før bakken og prøve bremsene i god tid, så det er noe å gå på. (Et tog er dessuten så langt at bare en del av det er i den bratteste bakken om gangen.)" }
  ] }
  ],
  sam: ["Er summen av kreftene null, er farten konstant. Bevegelse trenger ingen kraft. Endring gjør det.", "$\\Sigma F = ma$, med fortegn og med alle kreftene *på* den ene tingen du har valgt.", "Kraft og motkraft er like store og virker på hver sin ting.", "Normalkraften finner du av likevekten på tvers. Den er bare $mg$ når underlaget er flatt og ingen andre krefter har en loddrett komponent.", "Hvilefriksjonen er så stor som den må være, inntil $\\mu N$. Glidefriksjonen er $\\mu N$.", "I et skråplan drar $mg\\sin\\alpha$ langs planet, og $N = mg\\cos\\alpha$. Grensevinkelen gir $\\mu = \\tan\\alpha$.", "Et tog på 8312 tonn dras nedover med 1386 kN i en bakke på 17 promille. Den største trekkraften er 1200 kN."],
  samf: samfig3() }
]];
}
