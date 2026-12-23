/* Matte 6, kapittel 6: Symmetri og flytting (bane 6, Speilet). */
{
const { rens, fr, O, LAPP, TX, TK, R, P, C, L, D, svg, G, koord, monster, bane, ball, hull, flagg, tre, banebilde, TREL, FILT, form, nkant, RAD } = BOKER["matte-6"].h;
// Rutenett uten akser, y oppover. fig: [{ p, f, st, n }], linje: [x1, y1, x2, y2, farge], pil, punkt: [x, y, farge, navn, dx, dy]
const rutefig = (B, H, { m = 22, fig = [], linje = [], pil = [], punkt = [], alt = "Figurer i et rutenett", maks, ekstra = () => "" } = {}) => { const X = x => 8 + x * m, Y = y => 8 + (H - y) * m; let u = R(8, 8, B * m, H * m, "var(--kort)", { w: 0, k: "none" }); for (let i = 0; i <= B; i++) u += `<path d="M${X(i)} ${Y(0)}V${Y(H)}" stroke="var(--ink)" stroke-width=".8" opacity=".28"/>`; for (let i = 0; i <= H; i++) u += `<path d="M${X(0)} ${Y(i)}H${X(B)}" stroke="var(--ink)" stroke-width=".8" opacity=".28"/>`;
  fig.forEach(g => { u += P(D(g.p.map(q => [X(q[0]), Y(q[1])]), g.lukk !== false), g.f || "bla", { o: g.o ?? .4, w: 2.4, st: g.st ? "6 5" : "" }); const cx = g.p.reduce((a, q) => a + q[0], 0) / g.p.length, cy = g.p.reduce((a, q) => a + q[1], 0) / g.p.length; (g.n || []).forEach((n, i) => { const [a, c] = g.p[i], l = Math.hypot(a - cx, c - cy) || 1; u += TK(X(a) + (a - cx) / l * 13, Y(c) - (c - cy) / l * 13 + 5, n, { s: 15, v: 700, kant: "var(--kort)" }); }); });
  linje.forEach(([a, b, c, d, f = "rod"]) => { u += L(X(a), Y(b), X(c), Y(d), { f, b: 3, stiplet: true }); }); pil.forEach(([a, b, c, d, f = "rod"]) => { u += L(X(a), Y(b), X(c), Y(d), { f, b: 2.4, pil: true }); }); punkt.forEach(([a, b, f = "rod", n, dx = 10, dy = -8]) => { u += C(X(a), Y(b), 5, f, { w: 1.6 }) + (n ? TK(X(a) + dx, Y(b) + dy, n, { s: 15, v: 700, a: dx < 0 ? "end" : "start", kant: "var(--kort)" }) : ""); });
  return svg(B * m + 16, H * m + 16, u + ekstra(X, Y), alt, maks || B * m + 16); };
// Regulær mangekant med symmetrilinjer
const regsym = (n, { r = 56, fyll = "bla", linjer = true, snu = 0, alt } = {}) => { const c = r + 14, p = nkant(n, r, 0, -Math.PI / 2 + snu).map(q => [c + q[0], c + q[1]]); let u = P(D(p), fyll, { o: .25, w: 2.8 }); if (linjer) for (let i = 0; i < n; i++) { const v = -Math.PI / 2 + snu + Math.PI * i / n, l = r + 9; u += L(c - l * Math.cos(v), c - l * Math.sin(v), c + l * Math.cos(v), c + l * Math.sin(v), { f: "rod", b: 2, stiplet: true }); } return svg(2 * c, 2 * c, u, alt || `Regulær ${n}-kant med symmetrilinjer`, 2 * c); };
// Propell med skjeve blad: rotasjonssymmetri uten speilsymmetri
const propell = (n, { r = 56, f = "oransje", alt } = {}) => { const c = r + 8; return svg(2 * c, 2 * c, Array.from({ length: n }, (_, i) => `<g transform="translate(${c} ${c}) rotate(${360 / n * i})">${P(`M-4 0L-7 ${-r * .82}Q14 ${-r * 1.12} ${r * .42} ${-r * .62}L5 -4z`, f, { w: 2.4, o: .7 })}</g>`).join("") + C(c, c, 8, "graa"), alt || `Propell med ${n} skjeve blad`, 2 * c); };
// Åttebladsrose: 15 x 15 ruter
const rose = (() => { const l = []; for (let y = -7; y <= 7; y++) { let s = ""; for (let x = -7; x <= 7; x++) { const i = Math.min(Math.abs(x), Math.abs(y)), j = Math.max(Math.abs(x), Math.abs(y)); s += i >= 1 && i < j && i <= 8 - j ? "r" : "."; } l.push(s); } return l; })();
// Båndmønster: liste med omforminger av samme flagg
const band = (l, { b = 66, h = 74, f = "turkis", alt = "Båndmønster" } = {}) => svg(l.length * b + 8, h + 8, R(4, 4, l.length * b, h, "gul", { o: .18, w: 0, k: "none" }) + L(4, 4, l.length * b + 4, 4, { b: 2.4 }) + L(4, h + 4, l.length * b + 4, h + 4, { b: 2.4 }) + l.map((t, i) => `<g transform="translate(${4 + (i + .5) * b} ${4 + h / 2}) ${t}">${P("M-12 28V-28L18 -16L-12 -4", f, { w: 2.8, o: .75 })}</g>`).join(""), alt, 420);
// Slag via vantet. b: ball, h: hull, v: høyden på vantet
const vant = (b, h, v, { losn = true, H = 10, B = 11, treff } = {}) => rutefig(B, H, { m: 27, fig: [{ p: [[0, 0], [B, 0], [B, v], [0, v]], f: "gronn", o: .3 }, { p: [[4, .4], [4.8, .4], [4.8, 3.2], [4, 3.2]], f: "rod", o: .55 }], alt: "Banen i ruter med ball, hindring, hull og vant" + (losn ? ". Speilbildet av hullet ligger like langt på den andre siden av vantet" : ""), maks: 320, ekstra: (X, Y) => L(X(0), Y(v), X(B), Y(v), { f: "bla", b: 6 }) + TX(X(.2), Y(v) - 9, "speilet", { s: 14, a: "start", f: "bla" }) + (losn ? L(X(b[0]), Y(b[1]), X(treff), Y(v), { f: "ink", b: 2.6 }) + L(X(treff), Y(v), X(h[0]), Y(h[1]), { f: "ink", b: 2.6, pil: true }) + L(X(treff), Y(v), X(h[0]), Y(2 * v - h[1]), { f: "rod", b: 2.4, stiplet: true }) + C(X(h[0]), Y(2 * v - h[1]), 8, "var(--kort)", { k: "rod", w: 2.6 }) + TX(X(h[0]) + 14, Y(2 * v - h[1]) + 5, "H′", { a: "start", f: "rod", v: 700 }) : "") + hull(X(h[0]), Y(h[1]), 8) + TX(X(h[0]) + 14, Y(h[1]) + 6, "H", { a: "start", v: 700 }) + ball(X(b[0]), Y(b[1]), 7) });
// L-figuren i fire stillinger: A, speilet (B), skjøvet (C) og dreid (D)
const LF = [[1, 5], [3, 5], [3, 6], [2, 6], [2, 8], [1, 8]], firL = () => rutefig(10, 8, { m: 25, fig: [{ p: LF, f: "bla" }, { p: LF.map(k => [10 - k[0], k[1]]), f: "oransje" }, { p: LF.map(k => [k[0], k[1] - 5]), f: "gronn" }, { p: LF.map(k => [10 - k[0], 8 - k[1]]), f: "lilla" }], alt: "Fire like L-figurer, merket A, B, C og D", ekstra: (X, Y) => [[2.6, 6.8, "A"], [7.4, 6.8, "B"], [2.6, 1.8, "C"], [7.4, 1, "D"]].map(([x, y, t]) => TK(X(x), Y(y) + 6, t, { s: 18, v: 800, kant: "var(--kort)" })).join("") });
const flaggP = [[0, 0], [0, 4], [2, 3], [0, 2]], flytt = (p, x, y) => p.map(q => [q[0] + x, q[1] + y]);
Object.assign(BOKER["matte-6"].h, { rutefig, regsym, propell });

BOKER["matte-6"].mer = [...(BOKER["matte-6"].mer || []), () => rens([
/* ============ 6. SPEILET: SYMMETRI OG FLYTTING ============ */
{ navn: "Symmetri og flytting",
  f: banebilde(240, 6, "Speilet", bane([[84, 74], [560, 74], [560, 186], [84, 186]]) + R(150, 63, 350, 9, "#bfe3f5", { k: "#1d1a2f", w: 1.8 }) + R(302, 112, 34, 70, "#b8482f", { k: "#1d1a2f" }) + P("M302 129h34M302 147h34M302 165h34M319 112v17M311 129v18M325 129v18M319 147v18M311 165v17M325 165v17", "none", { k: "#1d1a2f", w: 1.2 }) + P("M122 158L311 78L500 158", "none", { k: "#fff", w: 2.4, st: "7 6" }) + hull(500, 158, 6) + flagg(500, 158, "6") + ball(122, 158, 6) + tre(606, 60, .9) + tre(34, 176, 1), "Bane 6, Speilet, sett ovenfra. En mur står midt i banen, og et langt speil er skrudd fast på vantet. Ballen spretter i speilet og går i hullet bak muren"),
  laer: ["Finne speilsymmetri og rotasjonssymmetri i figurer og mønstre", "Lese av og sette punkter i et koordinatsystem med negative tall", "Forskyve, speile og rotere punkter og figurer", "Forklare hva kongruent betyr, og beskrive hvordan en figur er flyttet"],
  inn: [
`Midt på bane 6 står en liten mur. Slår du rett mot hullet, treffer du den hver gang. Langs den ene siden av banen er det skrudd opp et langt speil, og under det henger et lite skilt med snirklete skrift:

*Sikt på hullet i speilet.*

Hodan legger ballen på startmerket, bøyer seg ned og ser hullet i speilet. Hun slår rett mot det. Ballen treffer glasset, spretter ut igjen, runder muren og triller i hullet.

– En gang til, sier Levi. – Det der var flaks.

Det var det ikke. Hun treffer ni av ti.`,
    { tenk: "Ballen treffer speilet og spretter tilbake. Hvorfor havner den i hullet når du sikter på noe som bare er et speilbilde? Gjett nå. Svaret kommer i 6C.", svar: "Speilbildet er like langt bak speilet som hullet er foran. Veien fra speilet til hullet er derfor en nøyaktig speiling av veien videre til speilbildet." }
  ],
  del: [
  { navn: "Symmetri i mønstre", ferd: ["m6-symmetri"], km: "KM13283", antall: [0, 1, 1, 1, 1],
    inn: [
`En figur har **speilsymmetri** når du kan brette den langs en linje, så de to halvdelene dekker hverandre helt. Linja heter **symmetrilinje**. Noen figurer har ingen, noen har én, og noen har mange.`,
      { rad: [{ f: regsym(3, { fyll: "gronn" }), t: "3 symmetrilinjer" }, { f: regsym(4, { snu: Math.PI / 4 }), t: "4 symmetrilinjer" }, { f: regsym(5, { fyll: "oransje" }), t: "5 symmetrilinjer" }] },
`Mangekantene over er **regulære**. Det betyr at alle sidene er like lange og alle vinklene like store. Da er det like mange symmetrilinjer som hjørner.

### Slik speiler du et mønster

Et speilbilde ligger alltid **like langt fra linja** på den andre siden. Tell ruter fra linja: Er ruta nummer to til venstre, skal speilbildet være nummer to til høyre, på samme rad.`,
      { rad: [{ f: monster(["b..b....", ".bb.....", "..bb....", ".b.b...."], { s: 26, linje: [["x", 4]], alt: "Et rutemønster til venstre for ei rød linje" }), t: "Halvparten er tegnet." }, { f: monster(["b..bo..o", ".bb..oo.", "..bboo..", ".b.bo.o."], { s: 26, linje: [["x", 4]], alt: "Det samme mønsteret med speilbildet på høyre side" }), t: "Rute for rute, like langt fra linja." }] },
      { feil: "Diagonalen i et rektangel deler det i to like store deler, så den er en symmetrilinje.", rett: "Like store er ikke nok. Brett et ark langs diagonalen, så ser du at hjørnene stikker ut. Et rektangel har bare to symmetrilinjer: midt på langs og midt på tvers." },
`### Når figuren kan dreies

En propell med tre skjeve blad har ingen symmetrilinje. Likevel er den jevn på en egen måte. Dreier du den litt, ser den plutselig helt lik ut igjen. Det kalles **rotasjonssymmetri**.`,
      { rad: [{ f: propell(2), t: "dekker seg selv hver **180°**" }, { f: propell(3), t: "dekker seg selv hver **120°**" }, { f: propell(4), t: "dekker seg selv hver **90°**" }] },
      { eks: "En propell har fem like blad. Hvor mange grader må den dreies før den ser lik ut igjen?", los: ["En hel omgang er 360°.", "På én omgang dekker propellen seg selv fem ganger, én gang for hvert blad.", "360° : 5 = **72°**.", "Kontroll: 72 · 5 = 360."] },
`### Mønstre med begge deler

Strikkerosen under finner du på votter og gensere. Den har fire symmetrilinjer: loddrett, vannrett og de to skrå. Den har også rotasjonssymmetri hver 90°. Den som strikker, trenger bare å huske én liten bit. Resten er speiling.`,
      { f: monster(rose, { s: 15, linje: [["x", 7.5], ["y", 7.5]], alt: "Strikkemønster med åtte blader, med en loddrett og en vannrett symmetrilinje", maks: 250, ekstra: L(2, 2, 235, 235, { f: "rod", b: 2.4, stiplet: true }) + L(235, 2, 2, 235, { f: "rod", b: 2.4, stiplet: true }) }), t: "Åttebladsrosen er brukt i mange hundre år i Norge, og i mange andre land." },
`**Båndmønstre** er lange rader der den samme figuren gjentas. Du ser dem i vevde bånd, på samiske kofter, på fliser i moskeer og langs kanten av tallerkener. Det finnes bare noen få måter å gjenta på:`,
      { f: band(["", "", "", "", "", ""], { alt: "Seks like flagg på rad" }), t: "**Forskyving:** Figuren skyves bortover." },
      { f: band(["", "scale(-1 1)", "", "scale(-1 1)", "", "scale(-1 1)"], { f: "rod", alt: "Seks flagg der annethvert er speilvendt" }), t: "**Speiling:** Annenhver er speilvendt." },
      { f: band(["", "rotate(180)", "", "rotate(180)", "", "rotate(180)"], { f: "lilla", alt: "Seks flagg der annethvert er dreid en halv omgang" }), t: "**Rotasjon:** Annenhver er dreid en halv omgang." },
      { gjor: "Brett et ark i fire, og klipp ut små figurer langs brettene. Gjett før du bretter ut: Hvor mange symmetrilinjer får mønsteret? Hvordan må du brette for å få seks? Et papir som er rundt fra starten, er lettest.", navn: "Papirstjerner" }
    ],
    oppg: [
      O(1, "Hvor mange symmetrilinjer har figuren?\na) et rektangel som ikke er et kvadrat\nb) et kvadrat\nc) en likebeint trekant som ikke er likesidet\nd) en sirkel", "a) 2   b) 4   c) 1   d) Uendelig mange. Alle linjer gjennom sentrum."),
      O(2, "Skriv ordene med store bokstaver, og hold et speil **under** dem. Tre av ordene ser like ut i speilet. Hvilke? Finn ett til.\n\nKODE   SPILL   HEI   MATTE   BOK", "KODE, HEI og BOK. Alle bokstavene i dem har en vannrett symmetrilinje. Andre: DIKE, IDE, EKKO."),
      O(2, "Tegn av mønsteret og speil det om linja.", "Rad for rad, regnet fra linja og utover til høyre: rad 1 er farget i rute 1 og 3, rad 2 i rute 2, rad 3 i rute 1, 2 og 3, rad 4 i rute 4.", { f: monster([".r.r....", "..r.....", ".rrr....", "r......."], { s: 24, linje: [["x", 4]], alt: "Rutemønster til venstre for ei rød linje" }) }),
      O(3, "Hvor mange grader må du dreie før figuren ser lik ut igjen?\na) et kvadrat\nb) en sekskantet mutter\nc) bokstaven S\nd) et hjul med ti like eiker", "a) 90°   b) 60°   c) 180°   d) 36°"),
      O(3, "Tegn et eget båndmønster på ruteark. Bruk én liten figur, og gjenta den minst seks ganger. Skriv under om du har skjøvet, speilet eller dreid.", "Sjekk ett par: Er speilbildet like langt fra linja? Er den dreide figuren opp ned og samtidig speilvendt fra side til side?"),
      O(4, "Alltid, av og til eller aldri?\na) En trekant har akkurat to symmetrilinjer.\nb) En firkant med fire symmetrilinjer er et kvadrat.\nc) En figur med rotasjonssymmetri har også speilsymmetri.", "a) Aldri. Den har 0, 1 eller 3.\nb) Alltid.\nc) Av og til. Kvadratet har begge, propellen har bare rotasjon."),
      O(4, "Fem ruter i et rutenett på 4 · 4 er farget. Du får farge **én** rute til. Hvor må den være for at mønsteret skal få en loddrett symmetrilinje midt på?", "Rad 3, rute 4 (helt til høyre). De andre fargede rutene har alt en tvilling.", { f: monster([".bb.", "....", "b...", ".bb."], { s: 30, linje: [["x", 2]], alt: "Rutenett med fire ganger fire ruter der fem er farget" }) }),
      O(5, "På en digitalklokke ser 0, 1 og 8 like ut i speilet, og 2 og 5 er speilbilder av hverandre. Klokka 12:51 ser derfor helt lik ut i speilet. Forklar hvorfor, og finn minst fem andre klokkeslett som gjør det samme. Hvor mange finnes det i løpet av et døgn?", "I speilet kommer sifrene i motsatt rekkefølge, 1 5 2 1, og 5 blir 2 og 2 blir 5: 12:51. Det finnes 11: 00:00, 01:10, 02:50, 05:20, 10:01, 11:11, 12:51, 15:21, 20:05, 21:15 og 22:55."),
      O(5, "I en regulær femkant går alle symmetrilinjene gjennom ett hjørne og midt på siden overfor. Hvordan er det i en regulær sekskant? Lag en regel for alle regulære mangekanter.", "I sekskanten går tre linjer fra hjørne til hjørne og tre fra side til side. Er antallet hjørner et oddetall, går alle fra hjørne til side. Er det et partall, går halvparten fra hjørne til hjørne og halvparten fra side til side. Antallet er alltid likt antallet hjørner.")
    ] },

  { navn: "Koordinatsystemet", ferd: ["m6-koordinat"], km: "KM13284", antall: [1, 1, 1, 0, 1],
    inn: [
`Furumo vel har et kart over hele området. Døra til boden er i midten, og derfra går to tallinjer: én bortover og én oppover. Med to tall kan du si nøyaktig hvor noe er, uten å peke.`,
      { f: koord({ x: [-5, 5], y: [-4, 4], b: 440, punkt: [{ x: 0, y: 0, navn: "Boden", farge: "gronn", dy: 20 }, { x: -4, y: 2, navn: "Brønnen" }, { x: 3, y: 2, navn: "Bane 2", dx: -20, dy: -12 }, { x: 3, y: -3, navn: "Flaggstanga", dx: -92, dy: -10 }, { x: -2, y: -3, navn: "Parkeringen", dx: -96, dy: -10 }], alt: "Kart over Furumo i et koordinatsystem, med boden i origo, brønnen, bane 2, flaggstanga og parkeringen" }), t: "Kart over Furumo. 1 rute er 10 m." },
`Tallinja som ligger, heter **x-aksen**. Tallinja som står, heter **y-aksen**. De krysser hverandre i **origo**, som er (0, 0). Et punkt har to **koordinater**: (x, y). Den første sier hvor langt du går **bortover**, den andre hvor langt du går **opp eller ned**.

- Brønnen er i (−4, 2): 4 til **venstre** og 2 opp.
- Flaggstanga er i (3, −3): 3 til høyre og 3 **ned**.`,
      { regel: "Punktet (x, y): **bortover først, så opp eller ned**.\n\nMinus foran x betyr venstre. Minus foran y betyr ned.", navn: "Koordinater" },
      { feil: "Bane 2 er i (2, 3), for jeg gikk 2 opp og 3 bort.", rett: "Rekkefølgen er bestemt. Bane 2 er i **(3, 2)**. Punktet (2, 3) er et helt annet sted. Husk: Du går inn døra før du går opp trappa." },
`Aksene deler arket i fire felt som kalles **kvadranter**. De telles mot klokka og starter øverst til høyre. Punkter **på** en akse hører ikke til noen kvadrant.`,
      { tab: [["Kvadrant", "Hvor", "x", "y", "Eksempel"], ["1.", "oppe til høyre", "pluss", "pluss", "(3, 2)"], ["2.", "oppe til venstre", "minus", "pluss", "(−4, 2)"], ["3.", "nede til venstre", "minus", "minus", "(−2, −3)"], ["4.", "nede til høyre", "pluss", "minus", "(3, −3)"]] },
      { eks: "Hvor langt er det i luftlinje fra Brønnen (−4, 2) til Bane 2 (3, 2)?", los: ["Begge har y = 2, så de ligger på samme vannrette linje.", "Fra −4 til 0 er det 4 ruter. Fra 0 til 3 er det 3 ruter. Til sammen **7 ruter**.", "Én rute er 10 m: 7 · 10 = **70 m**.", "Legg merke til at punktene ligger på hver sin side av null. Da legger du avstandene **sammen**."] },
      { eks: "A(−3, −1), B(2, −1) og C(2, 3) er tre hjørner i et rektangel. Hvor er det fjerde, D? Hvor stort er arealet?", f: koord({ x: [-4, 4], y: [-2, 4], b: 330, fig: [{ p: [[-3, -1], [2, -1], [2, 3], [-3, 3]], f: "bla", n: ["A", "B", "C", "D"] }], alt: "Et rektangel ABCD i et koordinatsystem" }), los: ["D ligger rett over A, så x er den samme: −3.", "D ligger rett til venstre for C, så y er den samme: 3.", "**D er (−3, 3).**", "Lengden er 3 + 2 = 5 ruter, og høyden er 1 + 3 = 4 ruter. Arealet er 5 · 4 = **20 ruter**."] },
      { gjor: "**To spillere.** Tegn hvert deres koordinatsystem fra −5 til 5 begge veier, og skjul det. Gjem fire «baller» i hele punkter. Annenhver gang sier dere et punkt. Svar «treff», «nær» (ballen er i et av de åtte punktene rundt) eller «bom». Merk av alle svarene. Den som finner alle fire først, vinner.", navn: "Spill: Bortkomne baller" }
    ],
    oppg: [
      O(1, "Skriv koordinatene til parkeringen og boden på kartet over Furumo.", "Parkeringen (−2, −3), boden (0, 0)."),
      O(1, "Hvilken kvadrant ligger punktet i?\na) (−2, 5)\nb) (3, −1)\nc) (−4, −4)\nd) (0, −3)", "a) 2.   b) 4.   c) 3.   d) Ingen. Det ligger på y-aksen."),
      O(2, "Tegn et koordinatsystem fra −6 til 6. Sett punktene, og trekk strek i rekkefølge.\n- (−4, −1), (−2, −3), (3, −3), (5, −1), (−4, −1)\n- Løft blyanten: (0, −1), (0, 5), (4, 0), (0, 0)", "Det blir en seilbåt."),
      O(3, "Hjørnene i et rektangel er (−4, −2), (3, −2), (3, 2) og et til. Finn det siste hjørnet, omkretsen og arealet i ruter.", "(−4, 2). Sidene er 7 og 4 ruter. Omkrets 22, areal 28 ruter."),
      O(3, "Gå fra (−3, −3): 5 til høyre, 4 opp, 6 til venstre, 3 ned. Hvor er du? Hva er den korteste veien tilbake langs rutene?", "(−4, −2). Tilbake: 1 til høyre og 1 ned, altså 2 ruter."),
      O(4, "To av hjørnene i et kvadrat er (−1, 2) og (3, 2). Hvor kan de to andre være? Det finnes tre svar.", "Over: (3, 6) og (−1, 6). Under: (3, −2) og (−1, −2). Eller punktene er hjørner rett overfor hverandre: (1, 4) og (1, 0)."),
      O(4, "Et punkt ligger 3 ruter fra x-aksen og 5 ruter fra y-aksen. Hvilke punkter kan det være? Hvilken figur får du når du trekker strek mellom dem?", "(5, 3), (−5, 3), (−5, −3) og (5, −3). De danner et rektangel."),
      O(5, "Punktene (1, 2), (2, 4) og (3, 6) ligger på en rett linje. Hva er sammenhengen mellom x og y? Finn fire punkter til på linja, også noen med minus. Går linja gjennom (50, 100)? Hva med (100, 50)?", "y er det dobbelte av x. For eksempel (0, 0), (4, 8), (−1, −2) og (−2, −4). (50, 100) er på linja. (100, 50) er det ikke.")
    ] },

  { navn: "Skyve, speile og dreie", ferd: ["m6-flytte"], km: "KM13284 KM13283", antall: [1, 1, 1, 0, 1],
    inn: [
`Det finnes tre måter å flytte en figur på uten å endre form eller størrelse. Du bruker dem hver dag, selv om du ikke tenker over navnene.`,
      { rad: [{ f: rutefig(8, 7, { fig: [{ p: flytt(flaggP, 1, 1), f: "bla" }, { p: flytt(flaggP, 5, 2), f: "oransje" }], pil: [[1, 1, 5, 2]], alt: "Et flagg som er skjøvet 4 ruter til høyre og 1 opp" }), t: "**Forskyving:** 4 til høyre og 1 opp" }, { f: rutefig(8, 7, { fig: [{ p: flytt(flaggP, 1, 1), f: "bla" }, { p: flaggP.map(q => [7 - q[0], q[1] + 1]), f: "oransje" }], linje: [[4, 0, 4, 7]], alt: "Et flagg og speilbildet på den andre siden av ei linje" }), t: "**Speiling** om den røde linja" }, { f: rutefig(8, 7, { fig: [{ p: flytt(flaggP, 2, 3), f: "bla", o: .4 }, { p: flaggP.map(q => [2 + q[1], 3 - q[0]]), f: "oransje" }], punkt: [[2, 3, "rod"]], alt: "Et flagg som er dreid en kvart omgang med klokka rundt foten", ekstra: (X, Y) => P(`M${X(3.6)} ${Y(5.4)}A${22 * 3} ${22 * 3} 0 0 1 ${X(4.9)} ${Y(4)}`, "none", { k: "rod", w: 2.4 }) + P(`M${X(4.9) - 7} ${Y(4) - 6}L${X(4.9)} ${Y(4)}L${X(4.9) + 3} ${Y(4) - 9}`, "none", { k: "rod", w: 2.4 }) }), t: "**Rotasjon:** 90° med klokka rundt den røde prikken" }] },
`- **Forskyving:** Alle punkter flytter seg like langt og samme vei.
- **Speiling:** Alle punkter havner like langt fra speillinja, på den andre siden.
- **Rotasjon:** Alle punkter dreies like mange grader rundt ett fast punkt, som kalles **dreiepunktet** eller sentrum.

### I koordinatsystemet

Se på punktet P(4, 2). Når du speiler om y-aksen, havner det like høyt, men på motsatt side: (−4, 2). Når du speiler om x-aksen, havner det rett under: (4, −2).`,
      { regel: "Speiling om **y-aksen**: x bytter fortegn, y er som før.\n\nSpeiling om **x-aksen**: y bytter fortegn, x er som før.\n\nForskyving: Legg til eller trekk fra på hver koordinat for seg.", navn: "Regler for punkter" },
      { feil: "«Speil om y-aksen» betyr at y skal bytte fortegn.", rett: "Tenk på y-aksen som et speil som **står**. Da flytter bildet seg sidelengs, og det er **x** som endrer seg. Tegn hvis du blir usikker." },
      { eks: "Punktet P(4, 2) skal dreies 90° med klokka rundt origo. Hvor havner det?", f: koord({ x: [-1, 5], y: [-5, 3], b: 270, pil: [[0, 0, 4, 0, "bla"], [4, 0, 4, 2, "bla"], [0, 0, 0, -4, "oransje"], [0, -4, 2, -4, "oransje"]], punkt: [{ x: 4, y: 2, navn: "P" , farge: "bla" }, { x: 2, y: -4, navn: "P′", farge: "oransje" }], alt: "Punktet P(4, 2) og det dreide punktet P merket i (2, −4), med veien fra origo vist med piler" }), los: ["Tenk på veien fra origo til P: 4 til **høyre** og så 2 **opp**.", "Drei hele veien en kvart omgang med klokka. Høyre blir **ned**, og opp blir **høyre**.", "Den nye veien er 4 ned og så 2 til høyre.", "**P′ er (2, −4).**", "Kontroll: Legg et ark over, tegn av, og drei med blyantspissen i origo."] },
`### Hvorfor virker speilet på bane 6?

Kall hullet H og speilbildet H′. Speilbildet ligger like langt bak speilet som hullet ligger foran. Hodan slår rett mot H′. Der ballen treffer glasset, kan den ikke fortsette, så den spretter ut. Veien fra glasset til H er den stiplede veien til H′, bare speilet.`,
      { f: vant([1, 1], [8, 2], 5, { treff: 5 }), t: "Ballen spretter ut med samme vinkel som den kom inn. Derfor treffer den hullet når du sikter på speilbildet." },
      { eks: "Ballen er i (1, 1), hullet er i (8, 2), og speilet går langs y = 5. Hvor på speilet skal ballen treffe?", los: ["Hullet er 5 − 2 = 3 ruter fra speilet. Speilbildet er 3 ruter på den andre siden: H′ er (8, 8).", "Trekk en rett linje fra (1, 1) til (8, 8).", "Den går én bort for hver opp. Den når y = 5 når x = 5.", "Ballen skal treffe i **(5, 5)**. Se på figuren, og kontroller."] },
      { visste: "I biljard brukes det samme trikset. Mange biljardbord har små merker langs kanten som hjelper spillerne med å se for seg speilbildet av bordet.", navn: "Visste du?" },
      { gjor: "Legg et speil på høykant inntil en vegg eller en bokhylle, og et mål på gulvet. Rull en ball rett mot målet du ser i speilet. Hvor mange av ti treffer? Bytt så ut speilet med en planke, og prøv å treffe fra samme sted. Bruk en myk ball, og ikke rull hardt.", navn: "Prøv det selv" }
    ],
    oppg: [
      O(1, "Forskyving, speiling eller rotasjon?\na) en skuff som trekkes ut\nb) viseren på ei klokke\nc) venstre og høyre håndflate mot hverandre\nd) et sykkelhjul som står og snurrer", "a) Forskyving   b) Rotasjon   c) Speiling   d) Rotasjon"),
      O(2, "Punktet er (−2, 3). Hvor havner det?\na) Skyv det 5 til høyre og 1 ned.\nb) Speil det om x-aksen.\nc) Speil det om y-aksen.", "a) (3, 2)   b) (−2, −3)   c) (2, 3)"),
      O(2, "Hvor mange grader dreier minuttviseren på så lang tid?\na) 15 minutter\nb) 5 minutter\nc) 1 minutt", "a) 90°   b) 30°   c) 6°"),
      O(3, "Drei punktet (1, 4) rundt origo. Tegn og finn det nye punktet.\na) 90° med klokka\nb) 90° mot klokka\nc) 180°", "a) (4, −1)   b) (−4, 1)   c) (−1, −4)"),
      O(3, "Ballen er i (1, 2), hullet er i (7, 4), og speilet går langs y = 6. Tegn, finn speilbildet av hullet, og finn ut hvor ballen skal treffe speilet.", "Hullet er 2 ruter fra speilet, så H′ er (7, 8). Linja fra (1, 2) går én bort for hver opp og treffer speilet i (5, 6)."),
      O(4, "Et punkt skyves først 4 til høyre og 2 opp, og så 6 til venstre og 5 opp. Hvilken ene forskyving gir det samme? Hvilken tar punktet tilbake til start?", "2 til venstre og 7 opp. Tilbake: 2 til høyre og 7 ned."),
      O(4, "Adil speiler (3, 1) om en linje og får (3, 7). Hvor er linja? Hva hvis han fikk (−5, 1)?", "Den vannrette linja y = 4, midt mellom 1 og 7. I det andre tilfellet: den loddrette linja x = −1."),
      O(5, "Hodan står i (0, 2). Hun skal hente vann i bekken, som renner langs x-aksen, og bære det til bane 8 i (6, 4). Hvor på bekken bør hun hente vannet for at hele turen skal bli så kort som mulig? Tips: Speil bane 8 om bekken.", "Speilbildet av bane 8 er (6, −4). Den rette linja fra (0, 2) til (6, −4) krysser x-aksen i (2, 0). Der bør hun hente vannet. Alle andre steder blir veien en knekt linje til speilbildet, og den er lengre."),
      O(5, "Du dreier en figur 90° med klokka tre ganger. Hvilken ene rotasjon gir det samme? Hva med 7 ganger? 100 ganger?", "Tre ganger er 270° med klokka, som er det samme som 90° mot klokka. 7 ganger: 4 av dem er en hel omgang, så det er også 270° med klokka. 100 går opp i 4, så figuren er tilbake der den startet.")
    ] },

  { navn: "Flytt hele figurer", ferd: ["m6-figurflytt"], km: "KM13284 KM13283", antall: [0, 0, 1, 1, 1],
    inn: [
`Skal du flytte en hel figur, flytter du **hjørnene**, ett om gangen. Så trekker du strekene mellom dem. Sidene følger med av seg selv.

Hjørnet som var A, kaller vi **A′** når det er flyttet. Det leses «A merket». Da ser du hvilke hjørner som hører sammen.`,
      { eks: "Trekant ABC har hjørnene A(−5, 1), B(−2, 1) og C(−5, 5). Skyv den 6 til høyre og 4 ned.", f: koord({ x: [-6, 5], y: [-4, 6], b: 380, fig: [{ p: [[-5, 1], [-2, 1], [-5, 5]], f: "bla", n: ["A", "B", "C"] }, { p: [[1, -3], [4, -3], [1, 1]], f: "oransje", n: ["A′", "B′", "C′"] }], pil: [[-5, 5, 1, 1]], alt: "Trekant ABC og den forskjøvne trekanten A merket, B merket, C merket" }), los: ["6 til høyre: x blir 6 større. 4 ned: y blir 4 mindre.", "A(−5, 1) → **A′(1, −3)**", "B(−2, 1) → **B′(4, −3)**", "C(−5, 5) → **C′(1, 1)**", "Kontroll: AB er 3 ruter lang, og det er A′B′ også."] },
`### Kongruente figurer

To figurer som har samme form **og** samme størrelse, er **kongruente**. Du kunne klippet ut den ene og lagt den nøyaktig oppå den andre, om nødvendig etter å ha snudd den. Forskyving, speiling og rotasjon gir alltid en kongruent figur. Alle sider, alle vinkler og arealet er som før.

Forstørrer du en figur, er formen den samme, men ikke størrelsen. Da er de **ikke** kongruente.

### Finn flyttingen

Noen ganger ser du figuren før og etter, og skal finne ut hva som har skjedd. Bruk denne rekkefølgen:

- Er den **snudd**, så en tekst på den ville blitt speilvendt? Da er det en speiling. Linja ligger midt mellom hvert hjørne og tvillingen.
- Peker alt **samme vei** som før? Da er det en forskyving. Tell fra A til A′.
- Peker den en **annen vei** uten å være snudd? Da er det en rotasjon.`,
      { feil: "«Det er 3 ruter mellom figurene, så den er skjøvet 3 til høyre.»", rett: "Tell fra et hjørne til **samme** hjørne, ikke fra kanten av den ene til kanten av den andre. Avstanden mellom figurene sier ingenting om flyttingen alene." },
      { f: rutefig(12, 5, { m: 32, fig: [{ p: [[1, 1], [4, 1], [4, 3], [1, 3]], f: "bla" }, { p: [[7, 1], [10, 1], [10, 3], [7, 3]], f: "oransje" }], pil: [[1, 3, 7, 3]], alt: "To like rektangler. Det er 3 ruter mellom dem, men fra hjørnet A til A merket er det 6", ekstra: (X, Y) => TK(X(1) - 2, Y(3) - 8, "A", { v: 700, kant: "var(--kort)" }) + TK(X(7) + 4, Y(3) - 10, "A′", { v: 700, kant: "var(--kort)" }) + TK(X(5.5), Y(3) - 8, "6", { v: 700, f: "rod", kant: "var(--kort)" }) + L(X(4), Y(1.6), X(7), Y(1.6), { f: "graa", b: 2 }) + TK(X(5.5), Y(1.6) + 18, "3", { v: 700, f: "graa", kant: "var(--kort)" }) }), t: "Rektangelet er skjøvet **6** ruter til høyre." },
      { eks: "Speil trekanten A(1, 1), B(5, 1), C(1, 3) om y-aksen, og så bildet om x-aksen. Hvilken ene flytting gir det samme?", f: koord({ x: [-6, 6], y: [-4, 4], b: 400, fig: [{ p: [[1, 1], [5, 1], [1, 3]], f: "bla", n: ["A", "B", "C"] }, { p: [[-1, 1], [-5, 1], [-1, 3]], f: "graa", st: true, o: .15 }, { p: [[-1, -1], [-5, -1], [-1, -3]], f: "oransje", n: ["A″", "B″", "C″"] }], alt: "En trekant i første kvadrant, speilbildet i andre kvadrant og speilbildet av det igjen i tredje kvadrant" }), los: ["Om y-aksen bytter x fortegn: (−1, 1), (−5, 1), (−1, 3).", "Om x-aksen bytter y fortegn: **(−1, −1), (−5, −1), (−1, −3)**.", "Begge koordinatene har byttet fortegn. Punktene ligger rett på den andre siden av origo.", "Det er det samme som å dreie trekanten **180° rundt origo**.", "To speilinger opphever at figuren er snudd. Prøv med to speil i vinkel, så ser du deg selv slik andre ser deg."] },
      { snakk: "Gulvet i kiosken på Furumo skal få nye fliser. Alle skal være like, og de skal dekke gulvet uten hull. Går det med likesidede trekanter? Kvadrater? Regulære femkanter? Sekskanter? Klipp ut og prøv. Hva må vinklene rundt ett punkt bli til sammen?", navn: "Dekk gulvet" }
    ],
    oppg: [
      O(1, "En trekant skyves, speiles og dreies. Hva er det samme hele tiden: sidelengdene, vinklene, arealet, koordinatene?", "Sidelengdene, vinklene og arealet. Koordinatene endrer seg."),
      O(1, "Er figurene kongruente?\na) to ark i samme skrivebok\nb) et bilde og en forstørrelse av det\nc) venstre og høyre hanske i et par\nd) to kvadrater med sidene 5 cm og 6 cm", "a) Ja   b) Nei   c) Ja, den ene er et speilbilde   d) Nei"),
      O(2, "Trekanten har hjørnene A(1, 1), B(4, 1) og C(4, 3). Finn de nye hjørnene.\na) Skyv trekanten 5 til venstre og 2 opp.\nb) Speil den første trekanten om x-aksen.", "a) A′(−4, 3), B′(−1, 3), C′(−1, 5)\nb) A′(1, −1), B′(4, −1), C′(4, −3)"),
      O(2, "Hvilken flytting er brukt? Beskriv den så nøyaktig at en annen kan gjøre det samme.\na) A til B\nb) A til C\nc) A til D", "a) Speiling om den loddrette linja midt mellom dem.\nb) Forskyving 5 ned.\nc) Rotasjon 180° rundt punktet midt mellom dem, 5 ruter fra venstre kant og 4 fra bunnen.", { f: firL() }),
      O(3, "Et rektangel har hjørnene (1, 2), (5, 2), (5, 4) og (1, 4). Drei det 90° mot klokka rundt origo. Tegn, og skriv de nye hjørnene.", "(−2, 1), (−2, 5), (−4, 5) og (−4, 1)"),
      O(4, "Speil punktene (−1, 3) og (4, 1) om den loddrette linja x = 2. Finn en regel for x-koordinaten: Hva blir x og den nye x til sammen?", "(5, 3) og (0, 1). Summen av den gamle og den nye x-koordinaten er alltid 4, altså det dobbelte av 2."),
      O(5, "Speil et punkt om y-aksen, og så om linja x = 3. Prøv med (−2, 1), (1, 4) og et du velger selv. Hvilken ene flytting gir det samme hver gang? Hva hvis linja er x = 5?", "(−2, 1) → (2, 1) → (4, 1). (1, 4) → (−1, 4) → (7, 4). Punktet er alltid skjøvet 6 til høyre, dobbelt så langt som avstanden mellom linjene. Med x = 5 blir det 10."),
      O(5, "Hvilke regulære mangekanter kan dekke et gulv alene? Bruk vinklene: trekant 60°, firkant 90°, femkant 108°, sekskant 120°, åttekant 135°.", "Vinklene rundt et punkt må bli 360°. 6 · 60, 4 · 90 og 3 · 120 går opp, så trekant, kvadrat og sekskant virker. 108 og 135 går ikke opp i 360. Åttekanter og kvadrater **sammen** virker: 135 + 135 + 90 = 360.")
    ] },

  { navn: "Siste slag: Bruk symmetri", ferd: [], km: "KM13283",
    inn: [
`Er noe symmetrisk, trenger du bare å gjøre halve jobben. Det gjelder ikke bare figurer. Tall kan også være symmetriske, når du ser dem på riktig måte. Spør deg selv: Er det to deler her som er like, eller som passer sammen? Da holder det å regne på den ene.`,
      { eks: "Regn ut 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 uten å legge sammen ett og ett tall.", f: svg(232, 214, Array.from({ length: 110 }, (_, k) => { const i = k % 11, j = Math.floor(k / 11); return R(6 + i * 19, 6 + j * 19, 19, 19, i <= j ? "bla" : "oransje", { o: .55, w: .9 }); }).join("") + P(D(Array.from({ length: 21 }, (_, k) => [6 + (Math.floor((k + 1) / 2)) * 19, 6 + Math.floor(k / 2) * 19]).slice(1).concat([[196 + 6 + 0, 196]]).slice(0, 20), false), "none", { w: 2.4 }), "En blå trapp med 1 til 10 ruter og en like stor oransje trapp som er dreid en halv omgang. Sammen blir de et rektangel", 232), los: ["Tegn summen som en trapp: 1 rute øverst, 10 nederst. Det er den blå.", "Lag en kopi, og drei den 180°. Det er den oransje.", "Sammen blir de et rektangel med 10 rader og 11 ruter i hver: 110 ruter.", "Trappa er halvparten: 110 : 2 = **55**.", "Uten tegning: 1 + 10 = 11, 2 + 9 = 11, 3 + 8 = 11 … Fem par på 11 er 55."] },
`Det morsomme er at det virker med hundre tall også. Da er det 50 par på 101, altså 5050. Det sies at matematikeren Carl Friedrich Gauss fant det ut som skolegutt på 1700-tallet, mens læreren trodde at klassen skulle regne lenge.

Hodan tar ned speilet på bane 6 for å pusse det. På baksiden er det teipet fast en lapp. Skriften er helt uleselig, til Mathea holder den opp foran glasset.`,
      { f: svg(420, 74, R(8, 8, 180, 58, "#f6ecd2", { k: "#5b3a1d", r: 4 }) + `<g transform="translate(98 0) scale(-1 1)">${TX(0, 45, "HULLET ER HER", { s: 20, v: 800, f: "#5b3a1d" })}</g>` + L(212, 4, 212, 70, { f: "bla", b: 5 }) + R(236, 8, 180, 58, "#f6ecd2", { k: "#5b3a1d", r: 4, o: .6 }) + TX(326, 45, "HULLET ER HER", { s: 20, v: 800, f: "#5b3a1d" }), "En lapp i speilskrift til venstre, og den samme lappen lest i speilet til høyre", 420) },
      LAPP("F", "Bak speilet på bane 6", "Tegn et koordinatsystem på planen. Origo er hjørnet nederst til venstre i Sneglehuset, og én rute er 40 cm.\n\nStart i (−3, −6). Speil om y-aksen. Skyv så 2 til høyre og 10 opp.\n\nF er punktet der hullet skal være."),
      { tenk: "Finn F, og skriv koordinatene på planen. Hvor mange meter er det fra veggen til venstre (y-aksen) til hullet?", svar: "(−3, −6) speilet om y-aksen er (3, −6). 2 til høyre og 10 opp gir **F = (5, 4)**. 5 ruter på 40 cm er 200 cm = 2 m." }
    ],
    oppg: [
      O(1, "Et **palindromtall** er likt forfra og bakfra, som 1221. Skriv tre andre med fire sifre. Hva er det neste etter 2002?", "For eksempel 1331, 4554 og 9009. Etter 2002 kommer 2112."),
      O(2, "Regn ut 1 + 2 + 3 + … + 20 med par.", "10 par på 21 = 210"),
      O(3, "Du har funnet B, C og D. Skriv lengden på alle veggene i Sneglehuset i meter, fra den lengste til den korteste. Finn summen ved å pare den første med den siste.", "4,0, 3,6, 3,2, 2,8, 2,4, 2,0, 1,6 og 1,2. Hvert par er 5,2 m, og det er fire par: 4 · 5,2 = 20,8 m."),
      O(4, "To spillere legger etter tur en krone på et rundt bord. Myntene får ikke ligge oppå hverandre eller utenfor kanten. Den som ikke får plass, taper. Hvordan kan den som begynner, alltid vinne? Prøv på en tallerken.", "Legg den første mynten midt på bordet. Etterpå legger du alltid din mynt rett overfor motstanderens, like langt fra midten. Er det plass til motstanderens mynt, er det også plass til din."),
      O(5, "Velg fire ulike palindromtall med fire sifre, og del dem på 11. Hva ser du? Kan du forklare det? Tips: 3443 = 3 · 1001 + 4 · 110.", "Alle går opp. 1001 = 11 · 91 og 110 = 11 · 10, så begge delene er med i 11-gangen. Da er summen det også.")
    ] }
  ],
  sam: ["Speilsymmetri: Figuren kan brettes langs en symmetrilinje. Rotasjonssymmetri: Figuren ser lik ut før den er dreid en hel omgang.", "Speilbildet ligger alltid like langt fra linja på den andre siden.", "Et punkt skrives (x, y): bortover først, så opp eller ned. Minus betyr venstre eller ned.", "Forskyving, speiling og rotasjon endrer verken form eller størrelse. Figurene er kongruente.", "Speiling om y-aksen bytter fortegn på x. Speiling om x-aksen bytter fortegn på y.", "Flytt hjørnene ett om gangen, og tell alltid fra A til A′."] }
])];
}
