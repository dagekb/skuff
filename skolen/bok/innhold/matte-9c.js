/* Matte 9, kapittel 3: Trekanter og Pytagoras. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Kvadrater med ruter på sidene i en 3-4-5-trekant
const PYT = () => { const s = 24, x0 = 80, y0 = 176, u = [1, 0]; let r = ""; const rute = (o, a, b, n, f) => { let q = `<path d="M${o[0]} ${o[1]}l${a[0] * n} ${a[1] * n}l${b[0] * n} ${b[1] * n}l${-a[0] * n} ${-a[1] * n}z" fill="${fv(f)}" fill-opacity=".26" stroke="${K}" stroke-width="2"/>`; for (let i = 1; i < n; i++) q += L(o[0] + a[0] * i, o[1] + a[1] * i, o[0] + a[0] * i + b[0] * n, o[1] + a[1] * i + b[1] * n, { b: .9 }) + L(o[0] + b[0] * i, o[1] + b[1] * i, o[0] + b[0] * i + a[0] * n, o[1] + b[1] * i + a[1] * n, { b: .9 }); return q; };
  const A = [x0, y0], B = [x0 + 4 * s, y0], CC = [x0, y0 - 3 * s]; r += rute(A, [s, 0], [0, s], 4, "bla") + rute(CC, [0, s], [-s, 0], 3, "gronn") + rute(CC, [4 * s / 5, 3 * s / 5], [3 * s / 5, -4 * s / 5], 5, "rod") + P(`M${A.join(" ")}L${B.join(" ")}L${CC.join(" ")}z`, "gul", { o: .5, w: 3 }) + tx(x0 + 2 * s, y0 + 2 * s + 6, "16", { s: 20 }) + tx(x0 - 1.5 * s, y0 - 1.5 * s + 6, "9", { s: 20 }) + tx(x0 + 3.5 * s, y0 - 3.5 * s + 7, "25", { s: 20 }); return svg(260, 278, r, "Rettvinklet trekant med sidene 3, 4 og 5 og et kvadrat med ruter på hver side: 9, 16 og 25 ruter", 330); };
// Beviset: samme store kvadrat, samme fire trekanter
const BEVIS = (nr, a = 44, b = 84) => { const s = a + b, o = 8, T3 = (p, f = "gul") => P(`M${p.map(q => (o + q[0]) + " " + (o + q[1])).join("L")}z`, f, { o: .5 }); let u = R(o, o, s, s, "var(--kort)", { o: 1, w: 2.4 });
  if (nr === 1) u += T3([[0, 0], [a, 0], [0, b]].map(([x, y]) => [x, y])) + T3([[a, 0], [s, 0], [s, a]]) + T3([[s, a], [s, s], [b, s]]) + T3([[b, s], [0, s], [0, b]]) + tx(o + s / 2, o + s / 2 + 7, "c²", { s: 22, f: "rod" }) + tx(o + a / 2 + 3, o + b / 2 + 2, "c", { s: 15, f: "rod" });
  else u += R(o, o, a, a, "gronn", { o: .3 }) + R(o + a, o + a, b, b, "bla", { o: .26 }) + T3([[a, 0], [s, 0], [s, a]]) + T3([[a, 0], [s, a], [a, a]]) + T3([[0, a], [a, a], [a, s]]) + T3([[0, a], [a, s], [0, s]]) + tx(o + a / 2, o + a / 2 + 7, "a²", { s: 20 }) + tx(o + a + b / 2, o + a + b / 2 + 7, "b²", { s: 22 });
  return svg(s + 16, s + 16, u, nr === 1 ? "Kvadrat med fire like trekanter i hjørnene. Midt i er det et skrått kvadrat, c i andre" : "Samme kvadrat med trekantene flyttet. Nå er det to kvadrater igjen, a i andre og b i andre", 220); };
// Horisonten: jorda og en høyde, ikke i riktige forhold
const HOR = () => { const cx = 190, cy = 268, r = 190, v = .62, tx1 = cx + r * Math.sin(0), Tx = cx - r * Math.sin(v), Ty = cy - r * Math.cos(v), d = r / Math.cos(v), Px = cx, Py = cy - d; return svg(380, 278, P(`M${n1(cx - r * Math.sin(1.35))} ${n1(cy - r * Math.cos(1.35))}A${r} ${r} 0 0 1 ${n1(cx + r * Math.sin(1.35))} ${n1(cy - r * Math.cos(1.35))}L${cx} ${cy}z`, "turkis", { o: .14, w: 1.6 }) + L(cx, cy, cx, cy - r, { f: "ink" }) + L(cx, cy - r, Px, Py, { f: "bla", b: 4 }) + L(cx, cy, Tx, Ty, { f: "ink" }) + L(Px, Py, Tx, Ty, { f: "rod", b: 2.8 }) + P(`M${n1(Tx + 12 * Math.sin(v))} ${n1(Ty + 12 * Math.cos(v))}l${n1(12 * Math.cos(v))} ${n1(-12 * Math.sin(v))}l${n1(-12 * Math.sin(v))} ${n1(-12 * Math.cos(v))}`, "none", { k: "oransje" }) + tx(cx + 10, cy - r - (d - r) / 2 + 5, "h", { f: "bla", a: "start", s: 18 }) + tx(cx + 10, cy - r / 2, "R", { a: "start", s: 18 }) + tx((cx + Tx) / 2 - 12, (cy + Ty) / 2, "R", { a: "end", s: 18 }) + tx((Px + Tx) / 2 - 10, (Py + Ty) / 2 - 6, "s", { f: "rod", s: 18, a: "end" }) + tx(Tx - 10, Ty - 6, "horisonten", { s: 15, f: "graa", a: "end" }), "Jorda med en høyde h over overflaten. Siktelinja s treffer jorda i en rett vinkel på radien R", 400); };
// Kartet slik juryen tenkte seg det, med siktelinjer til fyret
const SIKT = () => kart({ vis: ["logg", "pos"], k: 13, ekstra: (X, Y, q) => { const Fy = NM(230, 24); let s = ""; [[0, "16°"], [11.25, "30°"], [17.5, "50°"]].forEach(([d, t]) => { const p = NM(214, d), a = q(p), b = q(Fy), w = Math.atan2(b[1] - a[1], b[0] - a[0]), l = d ? (d > 12 ? 52 : 66) : 76; s += L(...a, ...b, { f: "bla", b: 1.8, stiplet: true }); const kv = (214 - 90) * Math.PI / 180, m = d ? (kv + w) / 2 : (kv + w) / 2; s += tx(a[0] + l * Math.cos(m), a[1] + l * Math.sin(m) + 5, t, { s: 15, f: "bla" }); }); return s; }, alt: "Kartet med siktelinjer til fyret fra tre steder på linja etter loggen. Vinkelen vokser fra 16 til 30 og 50 grader" });
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Trekanter og Pytagoras", laer: [
    "Avgjøre om tre lengder kan bli en trekant, og hva slags trekant det blir",
    "Forklare og bevise Pytagoras-setningen",
    "Finne en ukjent side i en rettvinklet trekant",
    "Bruke Pytagoras til avstander du ikke kan måle direkte",
    "Bruke de faste forholdene i trekanter med 30°, 45° og 60°"],
  inn: [
    { les: "Bilag 3: Loggen", av: "«Terna», lørdag 20. juni 1959. Astri Vollans egen håndskrift", tekst: D`- *09.00* Start. Logg 0. Vind NV, laber bris. Styrer 214.
      - *10.00* Logg 5,0.
      - *11.15* Logg 11,3. Fyret i sikte i kikkerten, litt om styrbord.
      - *12.10* Øste 23 pøser.
      - *12.30* Logg 17,5. Fyret står der det sto.
      - *13.50* Skodde. Holder kursen.
      - *14.00* Logg 25,0. Rundet, hørte tåkeluren tett på. Ny kurs 66.
      - *19.00* Logg 50,0. I mål.` },
    D`Loggen er et lite apparat med en propell på en line etter båten. Det teller hvor mange nautiske mil vann som har passert. *Styrbord* er høyre side når du ser framover.

    I margen ved 11.15 har noen skrevet med blyant: «Umulig. Ingen ser et fyr på så langt hold fra en liten båt. K. S.» Det er denne påstanden vi skal prøve. Til det trenger vi en gammel setning om rettvinklede trekanter.`],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Sidene i en trekant", ferd: ["m9-trekant-sider"], antall: [1, 1, 0, 1, 0], inn: [
      D`Ta tre pinner på 3 cm, 4 cm og 9 cm, og prøv å legge en trekant. Det går ikke. De to korte er 7 cm til sammen og når ikke hverandre når den lange ligger mellom.`,
      { rad: [{ f: geo({ p: { A: [0, 0], B: [9, 0], C: [2.9, .75], D: [5.1, 1] }, l: [["AB", "9"], ["AC", "3", { f: "bla", ved: 1 }], ["DB", "4", { f: "gronn" }]], n: { A: "", B: "", C: "", D: "" }, b: 230, hoy: 110, kant: 24, alt: "To pinner som ikke når hverandre" }), t: "3 + 4 er mindre enn 9: ingen trekant." }, { f: geo({ p: { A: [0, 0], B: [6, 0], C: [2.4167, 1.7776] }, l: [["AB", "6"], ["AC", "3", { f: "bla" }], ["BC", "4", { f: "gronn" }]], n: { A: "", B: "", C: "" }, b: 230, hoy: 130, kant: 26, alt: "Trekant med sidene 3, 4 og 6" }), t: "3 + 4 er mer enn 6: en trekant." }] },
      { regel: D`To sider i en trekant er til sammen alltid lengre enn den tredje. Det holder å sjekke de to *korteste* mot den lengste.`, navn: "Trekantulikheten" },
      D`Grunnen er at en rett linje er den korteste veien mellom to punkter. Å gå fra $A$ til $B$ om $C$ er en omvei. Blir summen nøyaktig lik den lengste siden, ligger $C$ på linja, og trekanten er klappet sammen.`,
      { eks: D`To sider i en trekant er 5 cm og 8 cm. Hvor lang kan den tredje være?`, los: [
        D`Kall den $x$. Er $x$ lengst, må $5+8>x$, altså $x<13$.`,
        D`Er 8 lengst, må $5+x>8$, altså $x>3$.`,
        D`Den tredje siden er mellom 3 cm og 13 cm. Tenk på en dør på hengsler: Lukket er avstanden $8-5$, og helt åpen er den $8+5$.`] },
      D`### Hva sidene sier om vinklene
      Hold to av sidene faste og åpne vinkelen mellom dem. Da vokser den tredje siden. Derfor ligger den lengste siden alltid overfor den største vinkelen, og den korteste overfor den minste.

      Et sted på veien er vinkelen nøyaktig 90°. Der er kvadratene av sidene i balanse: $a^2+b^2=c^2$, der $c$ er den lengste siden. (Hvorfor får du se i neste avsnitt.) Er vinkelen mindre enn 90°, er $c$ kortere, og $c^2$ blir mindre enn $a^2+b^2$. Er den større, blir $c^2$ størst.`,
      { rad: [{ f: geo({ p: { A: [0, 0], B: [4, 0], C: [.9, 2.862] }, l: [["AB", "4"], ["AC", "3"], ["BC", "4,2", { f: "rod" }]], n: { A: "", B: "", C: "" }, v: [["BAC", ""]], b: 170, hoy: 160, kant: 24, alt: "Spissvinklet trekant" }), t: "Spiss: 4,2² = 17,64, og det er mindre enn 25." }, { f: geo({ p: { A: [0, 0], B: [4, 0], C: [0, 3] }, l: [["AB", "4"], ["AC", "3"], ["BC", "5", { f: "rod" }]], n: { A: "", B: "", C: "" }, v: [["BAC", "90"]], b: 170, hoy: 160, kant: 24, alt: "Rettvinklet trekant" }), t: "Rett: 5² = 25." }, { f: geo({ p: { A: [0, 0], B: [4, 0], C: [-1.375, 2.666] }, l: [["AB", "4"], ["AC", "3"], ["BC", "6", { f: "rod" }]], n: { A: "", B: "", C: "" }, v: [["BAC", ""]], b: 200, hoy: 160, kant: 24, alt: "Stumpvinklet trekant" }), t: "Stump: 6² = 36, og det er mer enn 25." }] },
      { regel: D`La $c$ være den lengste siden i en trekant.
        - $c^2=a^2+b^2$: trekanten er **rettvinklet**.
        - $c^2<a^2+b^2$: alle vinklene er **spisse** (under 90°).
        - $c^2>a^2+b^2$: vinkelen overfor $c$ er **stump** (over 90°).`, navn: "Hva slags trekant?" },
      { eks: D`En trekant har sidene 7, 9 og 12. Finnes den? Hva slags trekant er det?`, los: [
        D`$7+9=16>12$, så den finnes.`,
        D`$7^2+9^2=49+81=130$, og $12^2=144$.`,
        D`$144>130$, så vinkelen overfor siden på 12 er stump.`] },
      { tenk: D`Et turhefte sier at det er 12 km fra hytta til butikken, 5 km fra butikken til bensinstasjonen og 19 km fra hytta til bensinstasjonen, alt i luftlinje. Hvordan vet du at minst ett av tallene er galt, uten å se på et kart?`, svar: D`$12+5=17$, og det er mindre enn 19. Da ville det vært kortere å kjøre om butikken enn å dra rett dit, og det er umulig i luftlinje.` },
      { feil: D`3, 4 og 7 blir en rettvinklet trekant, for $3+4=7$.`, rett: D`$3+4=7$ betyr at det *ikke* blir noen trekant. Skal du undersøke vinkelen, må du bruke kvadratene: $3^2+4^2=25$, og det er $5^2$.` }
    ], oppg: [
      O(1, D`Hvilke av disse kan bli trekanter? a) 4, 6, 9 b) 2, 5, 8 c) 7, 7, 13 d) 6, 9, 15`, D`a og c. I b er $2+5<8$, og i d er $6+9=15$, så den er flat.`),
      O(2, D`I trekant $ABC$ er vinkel $A=50°$ og vinkel $B=72°$. Hvilken side er lengst, og hvilken er kortest?`, D`Vinkel $C$ er 58°. Lengst er siden overfor $B$, altså $AC$. Kortest er siden overfor $A$, altså $BC$.`),
      O(2, D`Er trekantene spissvinklet, rettvinklet eller stumpvinklet? a) 8, 15, 17 b) 6, 7, 9 c) 5, 8, 10`, D`a) $64+225=289=17^2$: rettvinklet. b) $36+49=85$ og $81<85$: spissvinklet. c) $25+64=89$ og $100>89$: stumpvinklet.`),
      O(3, D`To sider er 6 cm og 11 cm. Den tredje er et helt antall centimeter. Hvor mange ulike trekanter er mulig?`, D`Mellom 5 og 17, altså fra 6 til 16: elleve trekanter.`),
      O(3, D`Tre byer ligger slik at det er 40 km fra A til B og 25 km fra B til C i luftlinje. Hva er den korteste og lengste avstanden det kan være fra A til C?`, D`Minst 15 km og mest 65 km. Her er endene også mulige, for tre byer kan ligge på linje.`),
      O(4, D`Du har en 24 cm lang ståltråd og vil bøye den til en trekant der sidene er hele centimeter. Hvor lang kan den lengste siden bli? Hvor mange ulike likebeinte trekanter kan du lage? (En likesidet er også likebeint.)`, D`Lengst 11 cm, for de to andre må være mer enn halvparten. De like sidene kan være 7, 8, 9, 10 eller 11: (7, 7, 10), (8, 8, 8), (9, 9, 6), (10, 10, 4) og (11, 11, 2). Fem.`),
      O(4, D`En trekant har sidene 9, 12 og $x$. For hvilke hele tall $x$ er den stumpvinklet, når $x$ er den lengste siden?`, D`$9^2+12^2=225=15^2$. Stump når $x>15$, og den må være under $9+12=21$. Altså 16, 17, 18, 19 og 20.`),
      O(5, D`Vis at i alle firkanter er summen av de to diagonalene mindre enn omkretsen. Bruk trekantulikheten.`, D`Kall sidene $a,\;b,\;c,\;d$ og diagonalene $e$ og $f$. $e$ er kortere enn $a+b$ og kortere enn $c+d$. Altså $2e<a+b+c+d$, og det samme gjelder $f$. Legger vi sammen: $2e+2f$ er mindre enn to omkretser, så $e+f$ er mindre enn én.`)
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Pytagoras-setningen", ferd: ["m9-pytagoras"], antall: [1, 1, 1, 0, 1], inn: [
      D`I en rettvinklet trekant heter den lengste siden **hypotenus**. Den ligger overfor den rette vinkelen. De to andre sidene heter **kateter**.

      Tegn et kvadrat på hver side av en trekant med sidene 3, 4 og 5, og tell ruter.`,
      { f: PYT(), t: "9 + 16 = 25. De to små kvadratene har like mange ruter som det store." },
      D`Er det tilfeldig, eller stemmer det for alle rettvinklede trekanter? Et eksempel beviser ingenting. Her er et bevis som ikke bruker tall. Ta fire like rettvinklede trekanter med kateter $a$ og $b$ og hypotenus $c$, og legg dem i et kvadrat med side $a+b$ på to måter:`,
      { rad: [{ f: BEVIS(1), t: "Trekantene i hjørnene: Hullet i midten er et kvadrat med side c." }, { f: BEVIS(2), t: "Trekantene to og to: Hullene er kvadrater med side a og side b." }] },
      D`Det store kvadratet er like stort begge gangene, og de fire gule trekantene er de samme. Da må det hvite og fargede som er igjen, også være like stort: $c^2$ til venstre og $a^2+b^2$ til høyre.

      Er hullet til venstre virkelig et kvadrat? Alle sidene er $c$. I hvert hjørne på kanten møtes de to spisse vinklene i trekanten og én vinkel i hullet, og det blir 180°. De to spisse er 90° til sammen, så vinkelen i hullet er 90°.`,
      { regel: D`I en rettvinklet trekant med kateter $a$ og $b$ og hypotenus $c$ er

        $$a^2+b^2=c^2$$

        Det virker også motsatt: Er $a^2+b^2=c^2$, *er* trekanten rettvinklet.`, navn: "Pytagoras-setningen" },
      { eks: D`Finn den ukjente siden i hver trekant.`, f: `<div style="display:flex;gap:18px;justify-content:center;align-items:flex-end">${geo({ p: { A: [0, 0], B: [8, 0], C: [8, 6] }, l: [["AB", "8 cm"], ["BC", "6 cm"], ["AC", "x", { f: "rod" }]], v: [["ABC", "90"]], n: { A: "", B: "", C: "" }, b: 246, hoy: 180, kant: 44 })}${geo({ p: { A: [0, 0], B: [12, 0], C: [0, 5] }, l: [["AB", "y", { f: "rod" }], ["BC", "13 cm"], ["AC", "5 cm"]], v: [["BAC", "90"]], n: { A: "", B: "", C: "" }, b: 284, hoy: 160, kant: 46 })}</div>`, los: [
        D`Til venstre er $x$ hypotenusen: $x^2=8^2+6^2=64+36=100$, så $x=\sqrt{100}=10$ cm.`,
        D`Til høyre er hypotenusen kjent: $5^2+y^2=13^2$. Da er $y^2=169-25=144$ og $y=12$ cm.`,
        D`Kontroller mot figuren: Hypotenusen skal være lengst, men kortere enn katetene til sammen. $10<8+6$ og $13>12$.`] },
      D`Det er bare to regnestykker å velge mellom. Skal du finne hypotenusen, *legger du sammen* kvadratene. Skal du finne en katet, *trekker du fra*. Finn derfor alltid den rette vinkelen først.

      Som regel blir ikke rota et helt tall. Er katetene 4 cm og 7 cm, er hypotenusen $\sqrt{16+49}=\sqrt{65}\approx 8,1$ cm. Vent med å runde av til slutten.`,
      { feil: D`Katetene er 3 og 4. Hypotenusen er $\sqrt{3^2+4^2}=3+4=7$.`, rett: D`Rota av en sum er ikke summen av røttene. Regn ut det som står under rottegnet først: $\sqrt{9+16}=\sqrt{25}=5$. Trekantulikheten sier fra: 3, 4 og 7 er ikke en trekant.` },
      { visste: D`Setningen var kjent lenge før den greske tenkeren Pytagoras levde på 500-tallet f.Kr. På en leirtavle fra Babylonia, som er nesten 4000 år gammel, står det rader med tall som passer i rettvinklede trekanter, blant dem 119 og 169. Den siste siden er da 120.` }
    ], oppg: [
      O(1, D`Finn hypotenusen når katetene er a) 5 og 12, b) 9 og 12, c) 1 og 2.`, D`a) 13 b) 15 c) $\sqrt{5}\approx 2,24$`),
      O(2, D`Hypotenusen er 25 cm og den ene kateten 7 cm. Finn den andre kateten og arealet.`, D`$\sqrt{625-49}=\sqrt{576}=24$ cm. Arealet er $\frac{7\cdot 24}{2}=84$ cm².`),
      O(2, D`Er trekantene rettvinklet? a) 20, 21, 29 b) 7, 8, 11`, D`a) $400+441=841=29^2$: ja. b) $49+64=113$ og $11^2=121$: nei.`),
      O(3, D`En likebeint trekant har sidene 10, 10 og 12. Finn høyden og arealet. Hvorfor kan du bruke Pytagoras, enda trekanten ikke er rettvinklet?`, D`Høyden deler den i to rettvinklede trekanter med katet 6 og hypotenus 10. Høyden er $\sqrt{100-36}=8$, og arealet $\frac{12\cdot 8}{2}=48$.`),
      O(3, D`En elev regner slik for hypotenus 10 og katet 6: $\sqrt{10^2+6^2}\approx 11,7$. Hvordan ser du med en gang at det er feil?`, D`11,7 er lengre enn hypotenusen, og ingen katet kan være det. Kvadratene skulle vært trukket fra hverandre: $\sqrt{100-36}=8$.`),
      O(4, D`Forklar med egne ord hvorfor setningen også virker motsatt vei. Hint: Tegn en ny trekant med rett vinkel mellom sidene $a$ og $b$, og bruk SSS.`, D`Den nye trekanten har hypotenus $\sqrt{a^2+b^2}$, og det er $c$. Da har de to trekantene tre like sider og er kongruente. Den nye har en rett vinkel, så det har den gamle også.`),
      O(4, D`Et kvadrat har diagonal 10 cm. Finn arealet på to måter: med Pytagoras, og ved å dele kvadratet i trekanter langs diagonalene.`, D`Pytagoras: $2s^2=100$, så $s^2=50$, og det *er* arealet: 50 cm². Trekanter: Diagonalene gir fire trekanter med kateter 5 og 5, $\;4\cdot \frac{25}{2}=50$ cm².`),
      O(5, D`Velg to hele tall $m$ og $n$ der $m$ er størst. Regn ut $m^2-n^2$, $\;2mn$ og $m^2+n^2$. Undersøk med minst fire valg hva slags trekanter du får. Hvilke valg gir 7, 24, 25? Kan du lage en trekant der alle sidene er partall?`, D`Alle blir rettvinklede: $(2,1)$ gir 3, 4, 5, $\;(3,2)$ gir 5, 12, 13, $\;(4,1)$ gir 15, 8, 17. $m=4$ og $n=3$ gir 7, 24, 25. Partall: for eksempel $(3,1)$, som gir 8, 6, 10.`)
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Pytagoras i praksis", ferd: ["m9-pytagoras-praksis"], antall: [0, 1, 0, 0, 1], inn: [
      D`Pytagoras er nyttig når du kan måle to lengder, men ikke den tredje. Kunsten er å finne den rettvinklede trekanten. Den er sjelden tegnet for deg. Let etter ting som er loddrette mot bakken, rutenett, kanter på skjermer og bygninger, og retninger som nord og øst.`,
      D`### Er vinkelen rett?
      Når en grunnmur skal bli rettvinklet, bruker håndverkere 3-4-5-regelen. De måler 3 m langs den ene kanten og 4 m langs den andre. Er avstanden mellom merkene 5 m, er hjørnet rett. Med 6, 8 og 10 meter blir det enda mer nøyaktig, for da betyr små målefeil mindre.`,
      { eks: D`En stige er 5,0 m lang. Den skal stå med foten 1,3 m fra veggen. Hvor høyt når den? Hvor mye lavere når den hvis foten sklir ut til 2,0 m?`, f: geo({ p: { A: [0, 0], B: [1.3, 0], C: [1.3, 4.828] }, l: [["AB", "1,3 m"], ["BC", "h", { f: "bla" }], ["AC", "5,0 m", { f: "oransje" }]], v: [["ABC", "90"]], n: { A: "", B: "", C: "" }, b: 170, hoy: 215, kant: 26, ekstra: (X, Y) => L(X(1.3), Y(0), X(1.3), Y(5.3), { b: 4 }) + L(X(-.6), Y(0), X(1.7), Y(0), { b: 3 }), alt: "Stige mot en vegg" }), los: [
        D`Stigen er hypotenusen: $h=\sqrt{5,0^2-1,3^2}=\sqrt{25-1,69}=\sqrt{23,31}\approx 4,8$ m.`,
        D`Med 2,0 m: $\sqrt{25-4}=\sqrt{21}\approx 4,6$ m.`,
        D`Foten flytter seg 70 cm, men toppen bare omtrent 25 cm. I begynnelsen merker du det knapt. Jo flatere stigen ligger, desto fortere går det.`] },
      { eks: D`I et koordinatsystem er $A=(-2,1)$ og $B=(4,5)$. Hvor langt er det mellom dem?`, f: graf({ x: [-3, 5], y: [0, 6], b: 330, h: 230, steg: 1, f: [], linje: [{ x1: -2, y1: 1, x2: 4, y2: 5, farge: "rod" }, { x1: -2, y1: 1, x2: 4, y2: 1, farge: "bla" }, { x1: 4, y1: 1, x2: 4, y2: 5, farge: "gronn" }], punkt: [{ x: -2, y: 1, navn: "A" }, { x: 4, y: 5, navn: "B" }] }, M => tx(M.X(1), M.Y(1) + 20, "6", { f: "bla" }) + tx(M.X(4) + 9, M.Y(3) + 5, "4", { f: "gronn", a: "start" })), los: [
        D`Bortover: $4-(-2)=6$. Oppover: $5-1=4$.`,
        D`Avstanden er $\sqrt{6^2+4^2}=\sqrt{52}\approx 7,2$.`] },
      D`### Hvor langt kan du se?
      Tilbake til blyantnotatet. Jorda er rund, så havet krummer seg ned bak horisonten. Siktelinja di *streifer* jordoverflaten. Der den treffer, står den vinkelrett på jordradien. Da har vi en rettvinklet trekant på over seks tusen kilometer.`,
      { f: HOR(), t: "Ikke i riktige forhold: I virkeligheten er h noen meter og R er 6371 km." },
      { eks: D`Lykta på Gråskallen står 36 m over havet. Astris øyne var 1,44 m over vannet. På hvor langt hold kunne hun se lykta?`, los: [
        D`Fra figuren: $s^2+R^2=(R+h)^2$, så $s=\sqrt{(R+h)^2-R^2}$. Alt må være i kilometer.`,
        D`Fra lykta til horisonten: $h=0,036$. $s=\sqrt{6371,036^2-6371^2}\approx 21,4$ km.`,
        D`Fra Astri til horisonten: $h=0,00144$. $s=\sqrt{6371,00144^2-6371^2}\approx 4,3$ km.`,
        D`De to siktelinjene kan møtes i samme punkt på horisonten, så avstanden kan være $21,4+4,3=25,7$ km. Det er $25,7:1,852\approx 13,9$ nautiske mil.`] },
      D`Etter 11,3 nautiske mil var det omtrent 13,5 igjen til fyret, om du måler fra punktet på juryens eget kart. Lykta var altså så vidt over horisonten. I klart vær og med kikkert kunne hun akkurat se den, og ikke mye før. Tidspunktet i loggen er nesten mistenkelig godt.`,
      { tenk: D`I virkeligheten ser man ofte litt lenger enn dette regnestykket sier. Hva kan være grunnen, og hva kan gjøre at man ser kortere?`, svar: D`Lufta bøyer lyset litt langs jordoverflaten, og det gir noen prosent lenger sikt. Dis, regn, bølger og svakt lys gjør at man ser kortere. Også tidevann og hvor båten ligger i en bølge betyr litt.` },
      { feil: D`En fotballbane er 105 m x 68 m. Diagonalen er $105+68=173$ m.`, rett: D`Det er veien langs kanten. Diagonalen er $\sqrt{105^2+68^2}=\sqrt{15\,649}\approx 125$ m.` }
    ], oppg: [
      O(1, D`En skjerm er 88 cm bred og 50 cm høy. Hvor lang er diagonalen, i centimeter og i tommer (1 tomme = 2,54 cm)?`, D`$\sqrt{88^2+50^2}\approx 101$ cm, og $101:2,54\approx 40$ tommer.`),
      O(1, D`Finn avstanden mellom $(1,2)$ og $(7,10)$.`, D`$\sqrt{6^2+8^2}=10$`),
      O(2, D`Du går 900 m mot øst og 400 m mot nord. Hvor langt er det rett hjem? Hvor mye sparer du på snarveien?`, D`$\sqrt{900^2+400^2}\approx 985$ m. Du sparer omtrent $1300-985=315$ m.`),
      O(3, D`Et kabelstrekk mellom to master er 80 m. Den ene masta er 12 m høyere enn den andre, og bakken er flat. Hvor langt er det mellom mastene langs bakken, hvis vi later som kabelen er helt rett?`, D`$\sqrt{80^2-12^2}=\sqrt{6256}\approx 79,1$ m.`),
      O(3, D`En rullestolrampe skal opp 45 cm. Stigningen skal være høyst 1 : 15 (1 m opp på 15 m bort). Hvor lang blir rampen bortover, og hvor lang er selve flaten?`, D`Bortover: $0,45\cdot 15=6,75$ m. Flaten: $\sqrt{6,75^2+0,45^2}\approx 6,76$ m, altså bare 1,5 cm lenger.`),
      O(4, D`Hva er den lengste stanga som får plass inni en eske på 30 cm x 40 cm x 120 cm? Tegn to rettvinklede trekanter.`, D`Diagonalen i bunnen: $\sqrt{30^2+40^2}=50$ cm. Diagonalen gjennom esken: $\sqrt{50^2+120^2}=130$ cm.`),
      O(4, D`Kall avstanden til horisonten $s$ kilometer og øyehøyden $h$ meter. En tommelregel sier $s\approx 3,57\cdot \sqrt{h}$. Prøv den mot eksemplet for 36 m og 1,44 m. Hvor høyt må du opp for å se 50 km? Hvor mye lenger ser du når høyden blir firedoblet?`, D`$3,57\cdot 6\approx 21,4$ km og $3,57\cdot 1,2\approx 4,3$ km. Det stemmer. $\sqrt{h}=50:3,57\approx 14$, så $h\approx 196$ m. Dobbelt så langt.`),
      O(5, D`Mål en figur på skolen eller hjemme der du kan kontrollere en rett vinkel med Pytagoras: en dør, et bord, en bane. Skriv målene, regn ut hva diagonalen skal være, og mål den. Hvor stort avvik er rimelig, og hva kan det skyldes?`, D`Åpen oppgave. Med et vanlig målebånd er noen millimeter avvik på et bord normalt. Større avvik betyr at hjørnet er skjevt, eller at båndet ikke var stramt.`)
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "To trekanter du bør kjenne", ferd: ["m9-spesielle"], antall: [1, 1, 1, 0, 0], inn: [
      D`Som regel må du kjenne to sider for å finne den tredje. I to slags trekanter holder det med én, for formen er alltid den samme. Du finner dem ved å dele en likesidet trekant og et kvadrat i to.

      ### 30°, 60° og 90°
      I en likesidet trekant er alle vinklene 60°. Høyden deler den i to kongruente halvdeler. Hver av dem har vinklene 30°, 60° og 90°, og den korteste kateten er halve siden.`,
      { rad: [{ f: geo({ p: { A: [0, 0], B: [2, 0], C: [1, 1.732], M: [1, 0] }, l: [["AM", "1"], ["MB", "1"], ["AC", "2", { f: "bla" }], ["BC", "2", { f: "bla" }], ["CM", "√3", { f: "rod", stiplet: true, ved: -1, midt: .62 }]], v: [["MAC", "60°"], ["ACM", "30°", { R: 34, rt: 60 }], ["AMC", "90"]], flate: [["AMC", "gul", .35]], n: { A: "", B: "", C: "", M: "" }, b: 230, hoy: 220, kant: 26, alt: "Likesidet trekant med side 2, delt i to av høyden" }), t: "Forholdet er 1 : √3 : 2." }, { f: geo({ p: { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] }, l: [["AB", "1"], ["BC", "1"], ["CD", ""], ["DA", ""], ["AC", "√2", { f: "rod" }]], v: [["BAC", "45°", { R: 32 }], ["ACB", "45°", { R: 32 }], ["ABC", "90"]], flate: [["ABC", "gul", .35]], n: { A: "", B: "", C: "", D: "" }, b: 220, hoy: 210, kant: 28, alt: "Kvadrat med side 1 delt i to av diagonalen" }), t: "Forholdet er 1 : 1 : √2." }] },
      D`Med side 2 er kateten nederst 1. Pytagoras gir høyden: $\sqrt{2^2-1^2}=\sqrt{3}\approx 1,73$. Alle trekanter med disse vinklene er formlike, så forholdet mellom sidene er alltid $1:\sqrt{3}:2$.

      ### 45°, 45° og 90°
      Diagonalen deler et kvadrat i to like trekanter. Med side 1 er diagonalen $\sqrt{1^2+1^2}=\sqrt{2}\approx 1,41$.`,
      { regel: D`- **30°, 60°, 90°:** Hypotenusen er dobbelt så lang som den korteste kateten. Den lengste kateten er $\sqrt{3}\approx 1,73$ ganger den korteste.
        - **45°, 45°, 90°:** Katetene er like lange. Hypotenusen er $\sqrt{2}\approx 1,41$ ganger en katet.`, navn: "Faste forhold" },
      { eks: D`Et tak har 30° helning. Taksperra er 6 m fra raft til møne. Hvor høyt er taket, og hvor bredt er huset?`, f: geo({ p: { A: [0, 0], B: [10.392, 0], C: [5.196, 3], M: [5.196, 0] }, l: [["AB", ""], ["AC", "6 m", { f: "bla" }], ["BC", ""], ["CM", "h", { f: "rod", stiplet: true }]], v: [["MAC", "30°", { R: 40 }], ["BMC", "90"]], n: { A: "", B: "", C: "", M: "" }, b: 360, hoy: 160, kant: 26, alt: "Takvinkel på 30 grader" }), los: [
        D`Taksperra er hypotenusen. Høyden ligger overfor 30° og er den korteste kateten: $h=6:2=3$ m.`,
        D`Halve bredden er den lengste kateten: $3\cdot \sqrt{3}\approx 5,2$ m.`,
        D`Huset er omtrent $2\cdot 5,196\approx 10,4$ m bredt.`] },
      { eks: D`Et ark på 20 cm x 20 cm brettes langs diagonalen. Hvor lang er brettekanten? Hvor stort kvadrat må du ha for at diagonalen skal bli 20 cm?`, los: [
        D`Diagonalen: $20\cdot \sqrt{2}\approx 28,3$ cm.`,
        D`Den andre veien *deler* du: $20:\sqrt{2}\approx 14,1$ cm.`] },
      { gjor: D`Brett en likesidet trekant uten passer: Ta et ark, og brett det i to på langs så du får en midtstrek. Brett så hjørnet nederst til venstre opp, slik at det treffer midtstreken og bretten går gjennom hjørnet nederst til høyre. Punktet på streken er toppen i en likesidet trekant med den nederste kanten som side. Mål vinklene, og forklar hvorfor det må bli slik.`, navn: "60° med et ark" },
      { feil: D`Hypotenusen er dobbelt så lang som kateten, så diagonalen i et kvadrat med side 10 er 20.`, rett: D`Det dobbelte gjelder bare trekanten med 30°, og bare den *korteste* kateten. I kvadratet er vinkelen 45°, og diagonalen er $10\cdot \sqrt{2}\approx 14,1$. Å gå om hjørnet er 20.` },
      D`Når lønner det seg å bruke de faste forholdene i stedet for Pytagoras? Når du kjenner én side og vinklene. Da har ikke Pytagoras nok å gå på, for den trenger to sider. Kjenner du to sider, er Pytagoras greiest. For andre vinkler enn disse trenger du sinus og cosinus, og dem lærer du på videregående. Fram til da kan du tegne i målestokk og måle.`
    ], oppg: [
      O(1, D`I en 30-60-90-trekant er den korteste kateten 7 cm. Finn de andre sidene.`, D`Hypotenusen er 14 cm. Den andre kateten er $7\cdot \sqrt{3}\approx 12,1$ cm.`),
      O(1, D`Katetene i en 45-45-90-trekant er 5 cm. Finn hypotenusen.`, D`$5\cdot \sqrt{2}\approx 7,1$ cm`),
      O(2, D`En likesidet trekant har side 8 cm. Finn høyden og arealet.`, D`Høyden er $4\cdot \sqrt{3}\approx 6,9$ cm. Arealet er $\frac{8\cdot 6,93}{2}\approx 27,7$ cm².`),
      O(3, D`En akebakke er 60 m lang og har 30° helning. Hvor mange høydemeter er det? Hvor langt er den på et kart i 1 : 2000?`, D`30 høydemeter. Bortover er den $30\cdot \sqrt{3}\approx 52$ m, og det blir 2,6 cm på kartet. Kartet viser ikke de 60 meterne.`),
      O(3, D`Den *lengste* kateten i en 30-60-90-trekant er 9 cm. Finn de andre.`, D`Den korteste er $9:\sqrt{3}\approx 5,2$ cm, og hypotenusen er omtrent 10,4 cm.`),
      O(4, D`En regulær sekskant har side 6 cm. Del den i seks trekanter fra midten. Hva slags trekanter er det? Finn arealet av sekskanten.`, D`Likesidede, for vinkelen i midten er $360°:6=60°$ og de to linjene ut er like lange. Høyden er $3\cdot \sqrt{3}\approx 5,20$, hver trekant er omtrent 15,6 cm², og sekskanten omtrent 93,5 cm².`),
      O(4, D`En drone står 40 m over bakken. Du ser den i 45° vinkel over horisonten. Så flyr den rett bort fra deg i samme høyde til vinkelen er 30°. Hvor langt har den fløyet? (Se bort fra din egen høyde.)`, D`Ved 45° er den 40 m bort. Ved 30° er høyden den korteste kateten, så den er $40\cdot \sqrt{3}\approx 69,3$ m bort. Den har fløyet omtrent 29 m.`),
      O(5, D`Lag en figur av 45-45-90-trekanter der hypotenusen i den første er kateten i den neste. Start med katet 1. Hvor lang er hypotenusen etter 2, 4 og 6 trekanter? Beskriv mønsteret.`, D`Hver gang ganges det med $\sqrt{2}$. Etter to trekanter er lengden $\sqrt{2}\cdot \sqrt{2}=2$, etter fire 4 og etter seks 8. Lengden dobles for hver andre trekant.`)
    ] },
/* ---------------------------------------------------------------- 3E */
  { navn: "Test deg selv", inn: [
      D`Pytagoras virker bare i rettvinklede trekanter, men svært mange figurer kan deles i slike. Da finner du gjerne én lengde først og bruker den til å finne den neste. I eksemplet under må du dessuten bruke setningen begge veier: først til å finne en side, og så til å vise at en vinkel er rett.`,
      { eks: D`En tomt har form som en firkant $ABCD$. $AB=15$ m, $\;BC=20$ m, $\;CD=7$ m og $DA=24$ m. Vinkelen ved $B$ er 90°. Vis at vinkelen ved $D$ også er 90°, og finn arealet.`, f: geo({ p: { A: [0, 0], B: [15, 0], C: [15, 20], D: [8.448, 22.464] }, l: [["AB", "15 m"], ["BC", "20 m"], ["CD", "7 m"], ["DA", "24 m"], ["AC", "", { f: "bla", stiplet: true, b: 2 }]], v: [["ABC", "90"]], n: {}, b: 260, hoy: 260, kant: 34, alt: "Firkant ABCD med diagonalen AC" }), los: [
        D`Trekk diagonalen $AC$: $AC=\sqrt{15^2+20^2}=\sqrt{625}=25$ m.`,
        D`I trekant $ACD$ er sidene 7, 24 og 25. $7^2+24^2=49+576=625=25^2$, så vinkelen ved $D$ er rett.`,
        D`Arealet: $\frac{15\cdot 20}{2}+\frac{7\cdot 24}{2}=150+84=234$ m².`] },
      D`### Protokollen, linje 3
      Sand skriver med blyant: *Fyret kunne ikke ses kl. 11.15.*

      Du har regnet ut at lykta kommer over horisonten på 13,9 nautiske mils hold, og loggen sier at det var omtrent så langt igjen. Skriv *holder ikke*.

      Du har kanskje sett noe mer. Tallene i eksemplet over er de samme som på kartet: 24 og 25 nautiske mil fra Tangnes, og 7 mellom endepunktene. $7^2+24^2=25^2$. Feilen til Astri, hvis det er en feil, peker *nøyaktig* på tvers av veien til fyret. En som roter med kursen, roter ikke så pent. Ingen av bilagene så langt sier hvorfor.

      Se også på linja kl. 12.30: «Fyret står der det sto.» Hvis båten virkelig fulgte linja på avisas kart, skulle fyret ha glidd stadig lenger ut til høyre:`,
      { f: SIKT(), t: "Vinkelen mellom baugen og fyret, hvis båten fulgte den heltrukne linja: 16° ved start, 30° kl. 11.15 og 50° kl. 12.30." },
      D`50° er ikke «litt om styrbord», og det er ikke der det sto. Loggen og kartet er altså uenige, enda kartet er laget av loggen. Begge kan ikke være riktige. Før det opp, og gå videre.

      Når papirer ikke stemmer overens, er slurv den enkleste forklaringen. Men slurv gir feil i alle retninger. Har feilen et mønster, slik som en rett vinkel, er det bedre å lete etter en årsak.

      ### Før du begynner
      - Finn den rette vinkelen først. Hypotenusen ligger overfor den.
      - Legg sammen kvadratene for hypotenusen, trekk fra for en katet.
      - Sjekk med trekantulikheten: Hypotenusen er lengst, men kortere enn katetene til sammen.
      - Finnes det ingen rett vinkel, kan du ofte lage en med en høyde eller en diagonal.
      - Rund av til slutt, ikke underveis.`
    ], oppg: [
      O(1, D`Finn den ukjente siden: a) kateter 12 og 16 b) hypotenus 17 og katet 8`, D`a) 20 b) 15`),
      O(1, D`Kan 5 cm, 5 cm og 11 cm bli en trekant? Hvorfor?`, D`Nei, $5+5=10$, og det er mindre enn 11.`),
      O(2, D`En flaggstang er festet med en 13 m lang line fra 12 m opp på stanga. Hvor langt fra stanga er linen festet i bakken?`, D`$\sqrt{169-144}=5$ m`),
      O(2, D`Sidene i en trekant er 9, 10 og 13. Er den spissvinklet eller stumpvinklet?`, D`$81+100=181$ og $13^2=169$. $169<181$, så den er spissvinklet.`),
      O(3, D`Et rektangel er 24 cm langt og har diagonal 26 cm. Finn omkretsen.`, D`Bredden er $\sqrt{676-576}=10$ cm. Omkretsen er 68 cm.`),
      O(3, D`Finn omkretsen av trekanten med hjørnene $(0,0)$, $(6,0)$ og $(3,4)$. Hva slags trekant er det?`, D`Sidene er 6, 5 og 5, så omkretsen er 16. Likebeint, og $6^2=36<50$, så den er spissvinklet.`),
      O(4, D`En båt går 9 nm rett sør og så 12 nm rett øst. En annen går rett til samme sted i 5 knop. Begge starter samtidig. Hvor fort må den første gå for å komme fram like tidlig?`, D`Rett linje: $\sqrt{81+144}=15$ nm, og det tar 3 timer. Den første går 21 nm på 3 timer: 7 knop.`),
      O(4, D`«I en rettvinklet trekant kan du bytte kvadratene på sidene med halvsirkler, og setningen stemmer fortsatt.» Undersøk med en trekant med sidene 6, 8 og 10. Hvorfor virker det?`, D`Arealene er $\frac{\pi\cdot 3^2}{2}\approx 14,1$, $\;\frac{\pi\cdot 4^2}{2}\approx 25,1$ og $\frac{\pi\cdot 5^2}{2}\approx 39,3$, og $14,1+25,1\approx 39,3$ (avrundet). Alle arealene er det samme tallet ($\frac{\pi}{8}$) ganger kvadratet av siden, så faktoren er felles.`),
      O(5, D`En rektangulær plass er $a$ meter lang og $b$ meter bred. Hvor mange prosent av veien sparer du på å gå på skrå i stedet for langs kanten, når plassen er kvadratisk? Når den er tre ganger så lang som den er bred? Når sparer du mest?`, D`Kvadrat: $1-\frac{\sqrt{2}}{2}\approx 0,29$, altså 29 %. $3:1$: $1-\frac{\sqrt{10}}{4}\approx 0,21$, altså 21 %. Du sparer mest når den er kvadratisk, og nesten ingenting når den er lang og smal.`),
      O(5, D`Lag en tekstoppgave fra virkeligheten der svaret blir nøyaktig 2,5 m, og der man må bruke Pytagoras to ganger. Løs den selv.`, D`For eksempel: diagonalen i en kasse på 1,5 m x 1,2 m x 1,6 m. $\sqrt{1,2^2+1,6^2}=2$ og $\sqrt{2^2+1,5^2}=2,5$ m.`)
    ] }
  ],
  sam: [
    D`I en trekant er to sider til sammen alltid lengre enn den tredje. Den lengste siden ligger overfor den største vinkelen.`,
    D`I en rettvinklet trekant er $a^2+b^2=c^2$, der $c$ er hypotenusen. Stemmer likningen, er trekanten rettvinklet.`,
    D`Finn hypotenusen ved å legge sammen kvadratene, og en katet ved å trekke fra. Ta kvadratrota til slutt.`,
    D`Avstanden mellom to punkter i et koordinatsystem er hypotenusen i en trekant med sidene bortover og oppover.`,
    D`I en trekant med 30°, 60° og 90° er sidene $1:\sqrt{3}:2$. Med 45°, 45° og 90° er de $1:1:\sqrt{2}$.`,
    D`Avstanden til horisonten følger av Pytagoras, for siktelinja står vinkelrett på jordradien.`] }
]];
}
