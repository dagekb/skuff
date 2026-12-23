/* Matte 6, kapittel 7: Areal og omkrets (bane 7, Vinkelen) og kapittel 8: Sirkelen (bane 8, Vindmølla). */
{
const { rens, fr, bl, O, LAPP, TX, TK, R, P, C, L, D, svg, G, riss, maal, bane, ball, hull, flagg, tre, gran, banebilde, molle, TREL, FILT, SNEGL, SNEGLGULV, form, nkant, delrekt } = BOKER["matte-6"].h;
const PI = Math.PI;
// Sirkel med strekninger: linjer = [[vinkel1, vinkel2 | "s", farge, tekst, dx, dy]] der "s" er senteret
const sirk = (l = [], { r = 74, fyll = "bla", prikk = true, tekst = [], alt = "Sirkel", ekstra = () => "", marg = 26, maks } = {}) => { const c = r + marg, p = v => v === "s" ? [c, c] : [c + r * Math.cos(v * PI / 180), c - r * Math.sin(v * PI / 180)]; let u = C(c, c, r, fyll, { o: .16, w: 3 }); l.forEach(([a, b, f = "rod", t, dx = 0, dy = -8]) => { const A = p(a), B = p(b); u += L(...A, ...B, { f, b: 3.2 }); if (t) u += TK((A[0] + B[0]) / 2 + dx, (A[1] + B[1]) / 2 + dy, t, { s: 16, v: 700, f, kant: "var(--kort)" }); }); if (prikk) u += C(c, c, 4.5, "#1d1a2f", { w: 0, k: "none" }); tekst.forEach(([x, y, t, o]) => { u += TX(c + x, c + y, t, o); }); return svg(2 * c, 2 * c, u + ekstra(c, p), alt, maks || 2 * c); };
// Parallellogram der den skrå biten flyttes
const flyttpar = (g, h, s, { m = 26, etter = false } = {}) => { const X = x => 10 + x * m, Y = y => 26 + (h - y) * m, W = X(g + s) + 12; let u = ""; if (!etter) u = P(D([[X(s), Y(0)], [X(g), Y(0)], [X(g + s), Y(h)], [X(s), Y(h)]]), "bla", { o: .25, w: 0, k: "none" }) + P(D([[X(0), Y(0)], [X(s), Y(0)], [X(s), Y(h)]]), "oransje", { o: .5, w: 0, k: "none" }) + P(D([[X(0), Y(0)], [X(g), Y(0)], [X(g + s), Y(h)], [X(s), Y(h)]]), "none", { w: 2.8 }) + L(X(s), Y(0), X(s), Y(h), { f: "rod", b: 2.6, stiplet: true }) + P(`M${X(s) + 12} ${Y(0)}v-12h-12`, "none", { k: "rod", w: 2 }); else u = P(D([[X(s), Y(0)], [X(g), Y(0)], [X(g + s), Y(h)], [X(s), Y(h)]]), "bla", { o: .25, w: 0, k: "none" }) + P(D([[X(g), Y(0)], [X(g + s), Y(0)], [X(g + s), Y(h)]]), "oransje", { o: .5, w: 0, k: "none" }) + P(D([[X(s), Y(0)], [X(g + s), Y(0)], [X(g + s), Y(h)], [X(s), Y(h)]]), "none", { w: 2.8 }) + L(X(g), Y(0), X(g + s), Y(h), { b: 1.8, stiplet: true }) + P(D([[X(0), Y(0)], [X(s), Y(0)], [X(s), Y(h)]]), "none", { w: 1.4, st: "4 4", o: 1 }); return svg(W, Y(0) + 30, u + TX(X(etter ? s + g / 2 : g / 2), Y(0) + 21, `${g} cm`, { f: "rod", v: 700 }) + (etter ? "" : TK(X(s) + 8, Y(h / 2) + 5, `${h} cm`, { f: "rod", v: 700, a: "start", kant: "var(--kort)" })), etter ? "Den skrå biten er flyttet til den andre siden, og figuren er blitt et rektangel" : "Et parallellogram med grunnlinje, høyde og en skrå bit merket", W); };
// Trekant med høyde: grunnlinje g, høyde h, toppen over x = t
const tri = (g, h, t, { m = 26, mg = `${g} cm`, mh = `${h} cm`, dobbel = false, skra = "", fyll = "gronn", alt } = {}) => { const x0 = Math.min(0, t), X = x => 16 + (x - x0) * m, Y = y => 22 + (h - y) * m, xm = Math.max(g, t, dobbel ? g + t : 0); let u = dobbel ? P(D([[X(g), Y(0)], [X(g + t), Y(h)], [X(t), Y(h)]]), "graa", { o: .25, w: 2, st: "6 5" }) : ""; u += P(D([[X(0), Y(0)], [X(g), Y(0)], [X(t), Y(h)]]), fyll, { o: .3, w: 2.8 }) + L(X(t), Y(0), X(t), Y(h), { f: "rod", b: 2.6, stiplet: true }) + (t > g || t < 0 ? L(X(t < 0 ? t : g), Y(0), X(t < 0 ? 0 : t), Y(0), { f: "graa", b: 1.8, stiplet: true }) : "") + P(`M${X(t) + (t >= g ? -11 : 11)} ${Y(0)}v-11h${t >= g ? 11 : -11}`, "none", { k: "rod", w: 2 }) + TX(X(g / 2), Y(0) + 21, mg, { f: "rod", v: 700 }) + TK(X(t) + (t > g ? 8 : 7), Y(h * .38) + 5, mh, { f: "rod", v: 700, a: "start", kant: "var(--kort)" }) + (skra ? TK(X(t * .45) - 8, Y(h * .5) - 2, skra, { v: 700, a: "end", kant: "var(--kort)" }) : ""); return svg(X(xm) + (t > g ? 62 : 26), Y(0) + 30, u, alt || "Trekant med grunnlinje og høyde", X(xm) + (t > g ? 62 : 26)); };
// Gulvet i Sneglehuset uten spiral
const gulvG = () => riss(SNEGLGULV.map(q => [q[0] * .4, q[1] * .4]), { m: 31, sider: ["4 m", "3,6 m", "", "", "", ""], fyll: FILT, o: .75, marg: [62, 24, 66, 28], alt: "Gulvet i Sneglehuset: et rektangel på 4 m ganger 3,6 m der det mangler en stripe på 0,8 m ganger 2,8 m øverst til venstre", inni: (X, Y) => P(D([[X(0), Y(.8)], [X(0), Y(3.6)], [X(.8), Y(3.6)]], false), "none", { w: 1.8, st: "6 5" }) + TX(X(.4), Y(3.6) - 9, "0,8 m", { f: "rod", v: 700 }) + TX(X(0) - 8, Y(2.2) + 5, "2,8 m", { f: "rod", v: 700, a: "end" }) });
Object.assign(BOKER["matte-6"].h, { sirk, tri });

BOKER["matte-6"].mer = [...(BOKER["matte-6"].mer || []), () => rens([
/* ============ 7. VINKELEN: AREAL OG OMKRETS ============ */
{ navn: "Areal og omkrets",
  f: banebilde(246, 7, "Vinkelen", bane([[90, 66], [560, 66], [560, 214], [496, 214], [496, 130], [90, 130]]) + P("M556 70v44l-44 -44z", TREL, { k: "#1d1a2f", w: 2 }) + P("M122 98H528V176", "none", { k: "#fff", w: 2.2, st: "7 6" }) + hull(528, 190, 6) + flagg(528, 190, "7") + ball(118, 98, 6) + tre(300, 196, 1.1) + tre(360, 210, .7) + tre(608, 60, .8) + tre(30, 196, .9), "Bane 7, Vinkelen, sett ovenfra. Banen er formet som en L, med en skrå kloss i hjørnet"),
  laer: ["Skille mellom omkrets og areal, og velge det du trenger", "Dele opp store gangestykker og rare figurer i enkle deler", "Finne arealet av parallellogrammer og trekanter, og forklare hvorfor det virker", "Regne ut hva det koster å dekke noe"],
  inn: [
`Bane 7 går først rett fram og svinger så brått til høyre. Filten er så slitt at gulvplatene synes. Den må byttes, og listen rundt kanten må males.

– Hvor mye trenger vi? spør Gry. – Banen er 5 meter lang og 3 meter bred.

– Da er det 15 kvadratmeter, sier Levi.

– Ikke i nærheten, sier Mathea. Hun står midt i det bortskårne hjørnet, der det bare er gress.`,
    { tenk: "Hvorfor kan ikke Levi bare gange 5 med 3? Er det riktige tallet større eller mindre enn 15?", svar: "Mindre. 5 · 3 er hele rektangelet, men banen er en L. Den store biten i hjørnet er ikke bane. Den må trekkes fra, eller så må du regne ut de to delene hver for seg." }
  ],
  del: [
  { navn: "Rundt kanten, eller hele flaten?", ferd: ["m6-omkrets"], km: "KM13281", antall: [1, 1, 1, 0, 1],
    inn: [
`**Omkretsen** er hvor langt det er **rundt** en figur. Den måles i lengder: cm eller m. **Arealet** er hvor stor **flaten** er. Det måles i ruter: cm² eller m².

Spør deg selv: Skal jeg gå **rundt**, eller skal jeg **dekke**? Et gjerde går rundt. Maling dekker.`,
      { f: riss([[0, 2], [4, 2], [4, 0], [5, 0], [5, 3], [0, 3]], { m: 62, rute: 1, sider: ["4 m", "2 m", "1 m", "3 m", "5 m", "1 m"], alt: "Bane 7 med mål på alle sidene: 5 m, 3 m, 1 m, 2 m, 4 m og 1 m. Hver rute er 1 kvadratmeter" }), t: "Bane 7. Hver rute er 1 m²." },
      { eks: "Hvor mye list trengs rundt bane 7, og hvor mye filt? Filten koster 174,30 kr per kvadratmeter.", los: ["**Rundt:** Start i ett hjørne, og gå hele veien: 5 + 3 + 1 + 2 + 4 + 1 = **16 m** list.", "**Dekke:** Tell rutene. 5 i den lange delen og 2 i den korte: **7 m²** filt.", "Filten koster 7 · 174,30 = **1220,10 kr**.", "Kontroll: 7 er mindre enn 15, som er hele rektangelet. Det stemmer."] },
`### Hjørnet som ikke betyr noe

Se på omkretsen av hele rektangelet: 5 + 3 + 5 + 3 = 16 m. Den er **den samme** som for vinkelen! Hvordan kan det ha seg, når vi har skåret bort et stort stykke?

De to nye sidene er 4 m og 2 m. De er akkurat like lange som de to bitene vi skar bort fra kanten. Listen går bare en annen vei. Arealet derimot har minket fra 15 til 7.`,
      { feil: "«Mindre areal betyr mindre omkrets.»", rett: "De to henger ikke sammen på den måten. Du kan skjære bort nesten hele flaten og likevel ha like lang kant. Klipp små hakk i et ark, så blir kanten til og med **lengre**." },
      { regel: "Rektangel med lengde l og bredde b:\n\nOmkrets = 2 · (l + b)\n\nAreal = l · b", navn: "To regler for rektangler" },
`### Samme areal, ulik omkrets

Levi har 36 heller på 1 m · 1 m. Han skal legge dem som et rektangel og sette list rundt. Hvordan får han minst mulig list?`,
      { tab: [["Lengde", "Bredde", "Areal", "Omkrets"], ["36 m", "1 m", "36 m²", "74 m"], ["18 m", "2 m", "36 m²", "40 m"], ["12 m", "3 m", "36 m²", "30 m"], ["9 m", "4 m", "36 m²", "26 m"], ["6 m", "6 m", "36 m²", "**24 m**"]], t: "Jo nærmere et kvadrat, desto kortere vei rundt." },
      { eks: "Rundt et grønnsaksbed på 6 m · 4 m skal det være en gangvei som er 1 m bred. Hvor stort areal har gangveien?", f: riss([[0, 0], [8, 0], [8, 6], [0, 6]], { m: 34, rute: 1, fyll: "gul", o: .5, sider: ["8 m", "6 m"], alt: "Et bed på 6 m ganger 4 m med en gangvei på 1 m rundt", inni: (X, Y) => R(X(1), Y(5), 6 * 34, 4 * 34, "gronn", { w: 2.6 }) + TX(X(4), Y(3) + 6, "bed 6 m · 4 m", { s: 17, v: 700, f: "#fff" }) }), los: ["Gangveien kommer på **begge** sider. Utvendig blir det 6 + 2 = 8 m og 4 + 2 = 6 m.", "Hele flaten: 8 · 6 = 48 m². Bedet: 6 · 4 = 24 m².", "Gangveien: 48 − 24 = **24 m²**. Den er like stor som bedet!", "Kontroll: Tell de gule rutene."] },
      { gjor: "Lag omrisset av en lukket figur av 24 fyrstikker. Hver fyrstikk er 1 lengde. Omkretsen er alltid 24. Hvem klarer å lage figuren med **størst** areal? Hvem klarer den **minste** (men større enn null) uten å knekke noen fyrstikker? Tell ruter på et rutenett dere tegner etterpå.", navn: "24 fyrstikker" }
    ],
    oppg: [
      O(1, "Finn omkrets og areal av rektangelet.\na) 9 m og 4 m\nb) 2,5 m og 2 m\nc) et kvadrat med side 7 cm", "a) 26 m og 36 m²   b) 9 m og 5 m²   c) 28 cm og 49 cm²"),
      O(2, "Et rektangel har omkrets 30 cm. Den ene siden er 9 cm. Hvor lang er den andre? Hvor stort er arealet?", "Halve omkretsen er 15 cm, så den andre siden er 15 − 9 = 6 cm. Arealet er 54 cm²."),
      O(2, "Tegn to ulike figurer på ruteark som begge har areal 10 ruter. Den ene skal ha omkrets 14 og den andre 22.", "For eksempel et rektangel på 5 · 2 (omkrets 14) og et på 10 · 1 (omkrets 22)."),
      O(3, "En klatrevegg er 6 m bred og 4,5 m høy. Den skal males to ganger. Én liter maling dekker 8 m². Boksene er på 3 liter. Hvor mange bokser trengs?", "6 · 4,5 = 27 m². To strøk er 54 m². 54 : 8 = 6,75 liter, altså 3 bokser."),
      O(3, "Hvor langt er det rundt trappefiguren? Er det nok opplysninger?", "Ja. De vannrette stykkene er til sammen 6 m, og de loddrette er 4 m. Omkrets: 2 · (6 + 4) = 20 m.", { f: riss([[0, 0], [6, 0], [6, 1], [4.6, 1], [4.6, 2.2], [2.5, 2.2], [2.5, 3.3], [1.2, 3.3], [1.2, 4], [0, 4]], { m: 28, sider: ["6 m", "", "", "", "", "", "", "", "", "4 m"], fyll: "oransje", alt: "En trapp i profil, 6 m lang og 4 m høy" }) }),
      O(4, "Du har 12 m gjerde og skal lage en rektangulær innhegning **inntil en lang husvegg**. Veggen er den ene siden, så gjerdet trengs bare på tre sider. Lag en tabell, og finn det største arealet.", "Bredde 1: lengde 10, areal 10. Bredde 2: 8, 16. Bredde 3: 6, **18 m²**. Bredde 4: 4, 16. Best er 3 m ut fra veggen og 6 m langs den."),
      O(4, "Finn feilen. «Jeg doblet både lengden og bredden på bildet, så det ble dobbelt så stort.»", "Omkretsen ble dobbelt så lang, men arealet ble **fire** ganger så stort. Fire av de små bildene får plass i det store."),
      O(5, "Finnes det rektangler med hele tall i sidene der omkretsen (i cm) og arealet (i cm²) er samme tall? Finn alle.", "Det finnes to: 4 · 4 (begge 16) og 6 · 3 (begge 18). Prøv med kortsiden 3: 3 · l = 6 + 2 · l gir l = 6. Er kortsiden 1 eller 2, går det aldri. Er begge sidene større enn 4, blir arealet alltid størst.")
    ] },

  { navn: "Del opp", ferd: ["m6-oppdeling"], km: "KM13285 KM13281", antall: [1, 1, 1, 0, 1],
    inn: [
`Et gangestykke er et rektangel. 7 · 23 er 7 rader med 23 ruter i hver. Rektangelet er like stort om vi deler det i biter. Så hvorfor ikke dele det der det er lettest å regne?`,
      { f: delrekt([20, 3], [7], { m: 15 }), t: "7 · 23 = 7 · 20 + 7 · 3 = 140 + 21 = 161" },
`Dette kalles den **distributive loven**. Det er et langt ord for noe enkelt: Når du ganger en sum, må **hver del** av summen ganges.`,
      { regel: "7 · (20 + 3) = 7 · 20 + 7 · 3\n\nDet virker også med minus: 7 · 98 = 7 · 100 − 7 · 2", navn: "Den distributive loven" },
      { eks: "Regn ut 14 · 23.", f: delrekt([20, 3], [10, 4], { m: 16 }), los: ["Del begge tallene: 14 er 10 + 4, og 23 er 20 + 3.", "Nå blir det **fire** rektangler: 200, 30, 80 og 12.", "200 + 30 + 80 + 12 = **322**.", "Overslag: 14 · 23 er omtrent 15 · 20 = 300. Det passer."] },
      { feil: "14 · 23 = 10 · 20 + 4 · 3 = 212", rett: "Se på figuren. Da har du bare tatt to av de fire rutene. 10 · 3 og 4 · 20 mangler, og de er til sammen 110." },
`Er tallet like under et rundt tall, er det smartere å ta litt for mye og trekke fra. Tenk deg 6 rader med 49 stoler. Hadde det vært 50 i hver rad, ville det blitt 300. Men det mangler én stol i **hver** av de 6 radene: 300 − 6 = **294**.

### Figurer som ikke er rektangler

De fleste rom er ikke rene rektangler. Da har du to måter å gjøre det på: **legg sammen** delene, eller ta **hele** rektangelet og **trekk fra** det som mangler.`,
      { eks: "Finn arealet av gulvet i klubbhuset.", f: riss([[0, 0], [8, 0], [8, 3], [5, 3], [5, 6], [0, 6]], { m: 36, rute: 1, fyll: "bla", sider: ["8 m", "3 m", "3 m", "", "5 m", "6 m"], alt: "Et L-formet gulv. 8 m langs bunnen, 6 m til venstre, 5 m øverst og 3 m til høyre", inni: (X, Y) => L(X(0), Y(3), X(5), Y(3), { f: "rod", b: 2.6, stiplet: true }) + P(D([[X(5), Y(6)], [X(8), Y(6)], [X(8), Y(3)]], false), "none", { w: 1.6, st: "5 5" }) + TX(X(6.5), Y(4.5) + 6, "mangler", { s: 14, f: "ink" }) }), los: ["**Legg sammen:** Del langs den røde streken. Nede 8 · 3 = 24 m². Oppe 5 · 3 = 15 m². Til sammen **39 m²**.", "**Trekk fra:** Hele rektangelet er 8 · 6 = 48 m². Det som mangler, er 3 · 3 = 9 m². 48 − 9 = **39 m²**.", "To måter og samme svar. Bruk gjerne den ene til å kontrollere den andre."] },
      { snakk: "Hvordan ville dere regnet disse i hodet? Finn minst to måter på hver, og bli enige om den smarteste.\n\n- 8 · 27\n- 15 · 12\n- 25 · 36\n- 19 · 21", navn: "Hvor mange måter?" }
    ],
    oppg: [
      O(1, "Regn ut ved å dele opp.\na) 6 · 34\nb) 4 · 58\nc) 9 · 21", "a) 180 + 24 = 204   b) 200 + 32 = 232   c) 180 + 9 = 189, eller 10 · 21 − 21"),
      O(2, "Regn ut ved å ta litt for mye og trekke fra.\na) 5 · 99\nb) 8 · 48\nc) 3 · 197", "a) 500 − 5 = 495   b) 400 − 16 = 384   c) 600 − 9 = 591"),
      O(2, "Finn arealet på to måter.", "Legg sammen: 9 · 2 + 3 · 4 = 18 + 12 = 30 m². Trekk fra: 9 · 6 − 2 · (3 · 4) = 54 − 24 = 30 m².", { f: riss([[0, 0], [9, 0], [9, 2], [6, 2], [6, 6], [3, 6], [3, 2], [0, 2]], { m: 24, rute: 1, sider: ["9 m", "2 m", "", "4 m", "3 m", "", "3 m"], fyll: "lilla", alt: "En T opp ned: 9 m ganger 2 m nederst og 3 m ganger 4 m midt på" }) }),
      O(3, "Regn ut 26 · 34 med en tegning av fire rektangler. Skriv tallene i hvert av dem.", "600, 80, 180 og 24. Til sammen 884."),
      O(3, "Regn i hodet. Hva er likt i stykkene?\na) 7 · 13 + 7 · 7\nb) 18 · 6 − 8 · 6\nc) 2,5 · 9 + 2,5 · 11", "I alle er det et tall som ganges begge ganger.\na) 7 · 20 = 140   b) 10 · 6 = 60   c) 2,5 · 20 = 50"),
      O(4, "Finn feilen. Levi regner 9 · 58 slik: «9 · 60 = 540. 540 − 2 = 538.»", "Han har tatt 2 for mye i **hver** av de 9 radene. Han må trekke fra 9 · 2 = 18: 540 − 18 = 522."),
      O(4, "Veggen er 7,5 m lang og 2,4 m høy. Den har to vinduer på 1,2 m · 1 m og en dør på 0,9 m · 2 m. Hvor stort areal skal males?", "7,5 · 2,4 = 18 m². Vinduer: 2 · 1,2 = 2,4 m². Dør: 1,8 m². 18 − 4,2 = 13,8 m²"),
      O(5, "Regn ut 12 · 12 og 11 · 13. Så 20 · 20 og 19 · 21. Så 7 · 7 og 6 · 8. Hva ser du? Tegn et kvadrat på ruteark, og klipp og flytt for å forklare.", "144 og 143, 400 og 399, 49 og 48. Det andre er alltid 1 mindre. Klipp av én rad i kvadratet og sett den på siden. Da passer den nesten, men én rute blir til overs."),
      O(5, "Bruk mønsteret fra forrige oppgave, og regn 29 · 31 og 99 · 101 i hodet.", "30 · 30 − 1 = 899 og 100 · 100 − 1 = 9999")
    ] },

  { navn: "Parallellogram og trekant", ferd: ["m6-areal"], km: "KM13281 KM13285", antall: [1, 1, 0, 0, 1],
    inn: [
`Hvordan teller du ruter i en skrå figur? Mange av rutene er delt på skrå. Det finnes en bedre måte. **Klipp og flytt.**`,
      { rad: [{ f: flyttpar(7, 4, 2), t: "Klipp langs den røde linja." }, { f: flyttpar(7, 4, 2, { etter: true }), t: "Flytt biten til høyre side." }] },
`Parallellogrammet er blitt et rektangel. Ingenting er kastet, så arealet er det samme. Rektangelet har like lang **grunnlinje** og samme **høyde** som parallellogrammet: 7 · 4 = 28 cm².

**Høyden** er avstanden rett opp fra grunnlinja, altså vinkelrett. Den skrå siden er lengre enn høyden, og den hører ikke med i regnestykket.`,
      { regel: "Areal av parallellogram = **grunnlinje · høyde**\n\nAreal av trekant = **grunnlinje · høyde : 2**", navn: "To formler" },
`### Hvorfor deler vi på 2?

Ta to helt like trekanter. Drei den ene en halv omgang, og legg dem inntil hverandre. Da får du alltid et parallellogram. Trekanten er altså nøyaktig **halvparten**. Det gjelder alle trekanter, også de skjeve.`,
      { rad: [{ f: tri(5, 3.5, 0, { dobbel: true, mh: "3,5 cm", alt: "En rettvinklet trekant og en lik trekant som er dreid, som sammen blir et rektangel" }), t: "rettvinklet" }, { f: tri(5, 3.5, 2, { dobbel: true, mh: "3,5 cm", alt: "En spissvinklet trekant og en lik trekant som er dreid, som sammen blir et parallellogram" }), t: "spissvinklet" }] },
      { eks: "En vimpel er en trekant med grunnlinje 30 cm og høyde 45 cm. Hvor mye stoff går med til ti vimpler?", los: ["Én vimpel: 30 · 45 : 2 = 1350 : 2 = **675 cm²**.", "Ti vimpler: 6750 cm².", "Kan svaret stemme? Rektangelet rundt vimpelen er 1350 cm², og vimpelen dekker halvparten. Ja.", "Tips: Er ett av tallene et partall, kan du dele det på 2 først: 15 · 45 = 675."] },
      { f: tri(6, 4, 3, { m: 30, skra: "5 cm", fyll: "oransje", alt: "En trekant med grunnlinje 6 cm, skrå side 5 cm og høyde 4 cm" }), t: "Grunnlinja er 6 cm, høyden er 4 cm, og de to skrå sidene er 5 cm." },
      { feil: "Arealet av trekanten er 6 · 5 : 2 = 15, for den skrå siden er 5 cm.", rett: "Høyden står **vinkelrett** på grunnlinja. Her er den 4 cm, så arealet er 6 · 4 : 2 = 12 cm². Den skrå siden brukes bare når du skal finne omkretsen." },
      { eks: "Hvor stort areal har trekanten? Høyden havner utenfor.", f: tri(4, 3, 6, { m: 32, fyll: "lilla", alt: "En stumpvinklet trekant der høyden ligger utenfor. Grunnlinja er 4 cm og høyden 3 cm" }), los: ["Forleng grunnlinja med en stiplet strek, og mål rett opp til toppen: 3 cm.", "Grunnlinja er fortsatt bare 4 cm. Forlengelsen er ikke med.", "4 · 3 : 2 = **6 cm²**.", "Du kan også dreie trekanten, så den lengste siden ligger nederst. Da får du en annen grunnlinje og en annen høyde, men samme areal."] },
      { gjor: "Fest en strikk i to spikre på et brett, eller rundt to fingre. Trekk ut midten av strikken til en trekant, og beveg spissen **langs en rett linje** parallelt med de to festene. Trekanten ser helt ulik ut hver gang. Hva skjer med arealet? Hva skjer med omkretsen?\n\nTegn tre av trekantene på ruteark, og regn.", navn: "Strikktrekanten" }
    ],
    oppg: [
      O(1, "Finn arealet av parallellogrammet.\na) grunnlinje 8 cm, høyde 5 cm\nb) grunnlinje 3,5 m, høyde 2 m", "a) 40 cm²   b) 7 m²"),
      O(1, "Finn arealet av trekanten.\na) grunnlinje 6 cm, høyde 4 cm\nb) grunnlinje 9 m, høyde 6 m", "a) 12 cm²   b) 27 m²"),
      O(2, "Hvilken av trekantene har størst areal? Alle har grunnlinje 5 ruter.", "Alle er like store. De har samme grunnlinje og samme høyde (4 ruter), så arealet er 10 ruter.", { bred: true, f: svg(560, 158, (() => { const m = 22; let u = ""; const X = x => 8 + x * m, Y = y => 118 - y * m; for (let i = 0; i <= 24; i++) u += `<path d="M${X(i)} ${Y(4)}V${Y(0)}" stroke="var(--ink)" stroke-width=".8" opacity=".3"/>`; for (let i = 0; i <= 4; i++) u += `<path d="M${X(0)} ${Y(i)}H${X(24)}" stroke="var(--ink)" stroke-width=".8" opacity=".3"/>`; [[1, 1, "bla", "A"], [9, 12, "gronn", "B"], [16, 23, "oransje", "C"]].forEach(([a, t, f, n]) => { u += P(D([[X(a), Y(0)], [X(a + 5), Y(0)], [X(t), Y(4)]]), f, { o: .45, w: 2.6 }) + TX(X(a + 2.5), 144, n, { s: 18, v: 800 }); }); return u; })(), "Tre trekanter i et rutenett, alle med grunnlinje 5 ruter og høyde 4 ruter", 540) }),
      O(2, "En trekant har areal 20 cm² og grunnlinje 8 cm. Hvor høy er den?", "Rektangelet rundt er 40 cm². 40 : 8 = 5 cm."),
      O(3, "Tegn tre ulike trekanter på ruteark som alle har areal 12 ruter. Minst én skal være stumpvinklet.", "Grunnlinje ganger høyde må bli 24: for eksempel 6 og 4, 8 og 3, eller 12 og 2. Toppen kan stå hvor som helst i riktig høyde."),
      O(3, "Hjørneklossene i Sneglehuset har rettvinklede trekanter som grunnflate. De to sidene ved den rette vinkelen er 0,8 m. Finn arealet av én, og av alle sju.", "0,8 · 0,8 : 2 = 0,32 m². Sju: 2,24 m²."),
      O(4, "Et trapes har parallelle sider på 8 m og 5 m og høyde 4 m. Del det i to trekanter med en diagonal, og finn arealet.", "8 · 4 : 2 = 16 og 5 · 4 : 2 = 10. Til sammen 26 m²."),
      O(4, "Et kvadrat med side 10 cm har fått alle fire hjørner skåret av. Hvert hjørne er en trekant der begge kortsidene er 3 cm. Hvor stort areal er igjen? Hva heter figuren?", "100 − 4 · (3 · 3 : 2) = 100 − 18 = 82 cm². Det er en åttekant, men den er ikke regulær, for sidene er 4 cm og omtrent 4,2 cm."),
      O(5, "Et punkt P ligger et sted inne i et rektangel på 10 cm · 6 cm. Trekk streker fra P til alle hjørnene. Legg sammen arealet av trekanten øverst og trekanten nederst. Prøv med tre ulike plasseringer av P. Hva ser du? Hvorfor?", "Summen er alltid 30 cm², halve rektangelet. De to høydene er til sammen 6 cm, så summen er 10 · 6 : 2.")
    ] },

  { navn: "Siste slag: Del opp", ferd: [], km: "KM13281 KM13285",
    inn: [
`Et stort problem er ofte bare flere små problemer på rad. Arbeidsmåten på bane 7 er å **dele opp**: Finn biter du kan regne på, regn dem én for én, og sett dem sammen igjen. Det krever orden. Skriv ned hva hver bit er, ikke bare tallene. Still deg tre spørsmål underveis:

- Hvilke biter kan jeg regne på med det jeg kan?
- Skal biten være med, eller skal den trekkes fra?
- Har jeg tatt med hver bit nøyaktig én gang?

Farg gjerne bitene i hver sin farge på skissen. Da ser du lett om noe er glemt eller tatt med to ganger.`,
      { eks: "Gavlveggen på boden skal males to ganger. Én liter dekker 8 m². Hvor mange liter trengs?", f: svg(400, 262, (() => { const m = 62, X = x => 60 + x * m, Y = y => 240 - y * m; return P(D([[X(0), Y(0)], [X(4), Y(0)], [X(4), Y(2.4)], [X(2), Y(3.6)], [X(0), Y(2.4)]]), "gul", { o: .4, w: 3 }) + L(X(0), Y(2.4), X(4), Y(2.4), { b: 2, stiplet: true }) + R(X(2.6), Y(2), .9 * m, 2 * m, "#b8482f", { w: 2.4 }) + TX(X(1.2), Y(0) + 18, "4 m", { f: "rod", v: 700 }) + TX(X(0) - 9, Y(1.2) + 5, "2,4 m", { f: "rod", v: 700, a: "end" }) + L(X(2), Y(2.4), X(2), Y(3.6), { f: "rod", b: 2.4, stiplet: true }) + TX(X(2) + 7, Y(2.75), "1,2 m", { f: "rod", v: 700, a: "start" }) + TX(X(3.05), Y(1) + 2, "0,9 m", { s: 17, v: 700, f: "#fff" }) + TX(X(3.05), Y(1) + 18, "· 2 m", { s: 17, v: 700, f: "#fff" }); })(), "Gavlvegg: et rektangel på 4 m ganger 2,4 m med en trekant på 1,2 m høyde over, og en dør på 0,9 m ganger 2 m", 300), los: ["**Rektangelet:** 4 · 2,4 = 9,6 m².", "**Trekanten:** 4 · 1,2 : 2 = 2,4 m².", "**Døra** skal ikke males: 0,9 · 2 = 1,8 m².", "**Sett sammen:** 9,6 + 2,4 − 1,8 = 10,2 m².", "To strøk: 20,4 m². 20,4 : 8 = 2,55 liter. De bør kjøpe **3 liter**."] },
`Når den gamle filten på bane 7 rulles opp, henger noe igjen på undersiden. En lapp, tynn som silkepapir og gul av lim. Skriften er trykt av på gulvplata under, speilvendt.

– Teppet! sier Mathea. – Det er der pengene blir av. Filten er det dyreste på hele banen.`,
      LAPP("G", "Under filten på bane 7", "Gulvet i Sneglehuset passer akkurat inni et rektangel på 4 m · 3,6 m. Men en stripe på 0,8 m · 2,8 m ligger utenfor den ytterste veggen. Den skal ikke ha teppe. G er arealet av teppet, i kvadratmeter."),
      { f: gulvG() },
      { tenk: "Finn G. Regn på to måter: først ved å trekke fra, så ved å dele gulvet i to rektangler.", svar: "Trekk fra: 4 · 3,6 − 0,8 · 2,8 = 14,4 − 2,24 = **12,16 m²**. Legg sammen: nederst 4 · 0,8 = 3,2 og oppe 3,2 · 2,8 = 8,96. 3,2 + 8,96 = 12,16. **G = 12,16.**" }
    ],
    oppg: [
      O(1, "Del opp og regn i hodet.\na) 7 · 45\nb) 12 · 15\nc) 4 · 125", "a) 280 + 35 = 315   b) 10 · 15 + 2 · 15 = 180   c) 400 + 100 = 500"),
      O(2, "Et hus på en tegning er et kvadrat med side 6 cm og et tak som er en trekant med høyde 3 cm. Hvor stort areal har hele huset?", "36 + 6 · 3 : 2 = 36 + 9 = 45 cm²"),
      O(3, "Filten koster 174,30 kr per kvadratmeter. Hvor mye koster teppet i Sneglehuset (G)? Hvor mye er igjen av 5354,80 kr?", "12,16 · 174,30 = 2119,488, altså 2119,49 kr. Igjen: 3235,31 kr."),
      O(4, "Filten kommer på en rull som er 2 m bred. Tegn hvordan du ville klippet teppet i Sneglehuset i to stykker. Hvor mange meter av rullen trenger du? Hvor mye blir til overs?", "For eksempel ett stykke på 4 m · 2 m til den nederste delen og ett på 3,2 m langs den øverste. Det blir 7,2 m av rullen, altså 14,4 m². Til overs: 14,4 − 12,16 = 2,24 m². Klipper du på langs i stedet, blir det også 7,2 m."),
      O(5, "Figuren er satt sammen av tre like kvadrater. Del den i **fire** deler som er helt like. Tips: De har samme form som hele figuren.", "Hver del er en liten vinkel av tre små kvadrater. Del hvert kvadrat i fire små, til sammen 12. Én del ligger midt i, og én i hvert av de tre hjørnene.", { f: riss([[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]], { m: 52, fyll: "turkis", o: .35, marg: [10, 10, 10, 10], alt: "En vinkel satt sammen av tre like kvadrater" }) })
    ] }
  ],
  sam: ["Omkrets er veien rundt (m). Areal er flaten (m²). Skal du gå rundt eller dekke?", "Skjærer du bort et hjørne, minker arealet, men omkretsen er den samme.", "Den distributive loven: 7 · 23 = 7 · 20 + 7 · 3. Hver del må ganges.", "Rare figurer: Legg sammen deler, eller ta hele rektangelet og trekk fra.", "Parallellogram: grunnlinje · høyde. Trekant: grunnlinje · høyde : 2. Høyden står vinkelrett på grunnlinja."] },

/* ============ 8. VINDMØLLA: SIRKELEN ============ */
{ navn: "Sirkelen",
  f: banebilde(270, 8, "Vindmølla", bane([[84, 146], [420, 146], [420, 206], [84, 206]]) + C(478, 176, 68, FILT, { k: "#1d1a2f", w: 12 }) + C(478, 176, 68, FILT, { k: TREL, w: 8 }) + R(404, 151, 30, 50, FILT, { k: "none", w: 0 }) + molle(300, 182, .9, { snu: 24 }) + hull(504, 176, 6) + flagg(504, 176, "8") + ball(116, 176, 6) + tre(596, 60, .9) + gran(40, 110, .7) + tre(610, 232, .8), "Bane 8, Vindmølla. En vindmølle med fire vinger står over banen, som ender i en rund plass med hullet"),
  laer: ["Bruke ordene senter, radius, diameter, korde og omkrets", "Tegne og konstruere med passer", "Utforske og forklare hvorfor omkretsen alltid er litt mer enn tre diametere", "Regne ut omkretsen av en sirkel, og finne diameteren når du vet omkretsen"],
  inn: [
`Vindmølla på bane 8 er den vanskeligste på Furumo. Vingene går rundt og rundt, og hver gang en vinge passerer åpningen, stenger den veien. På den andre siden venter en rund plass med hullet.

Vingene har stått stille siden kiosken ble stengt. En av dem er brukket. – Vi trenger å vite hvor lang den var, sier Adil. Han ser på de tre andre. – Det er jo bare å måle.

– Og så trenger vi en ny list rundt den runde plassen, sier Hodan. – **Den** er ikke så lett å måle med en rett planke.`,
    { tenk: "Den runde plassen er 3 meter tvers over. Gjett hvor lang listen rundt må være. Skriv gjetningen, og se på den igjen når du har lest 8B.", svar: "Omtrent 9,4 m. Du kan være sikker på at den er mer enn 6 m, for det er 3 m bort og 3 m tilbake. Og mindre enn 12 m, for så langt er det rundt et kvadrat på 3 m." }
  ],
  del: [
  { navn: "Radius og diameter", ferd: ["m6-sirkel"], km: "KM13279 KM13278", antall: [1, 1, 0, 1, 1],
    inn: [
`Slå en pinne ned i sanda, fest et tau i den, og gå rundt med tauet stramt. Sporet ditt blir en sirkel. Det er hele hemmeligheten: En **sirkel** er alle punktene som ligger **like langt fra ett punkt**. Punktet i midten heter **senteret**.`,
      { rad: [{ f: sirk([["s", 0, "rod", "r"]], { alt: "Sirkel med radius tegnet inn" }), t: "**Radius** (r): fra senteret til kanten" }, { f: sirk([[180, 0, "bla", "d"]], { fyll: "gronn", alt: "Sirkel med diameter tegnet inn" }), t: "**Diameter** (d): tvers over, gjennom senteret" }, { f: sirk([[205, 60, "gronn", "", 0, 0]], { fyll: "oransje", alt: "Sirkel med en korde som ikke går gjennom senteret" }), t: "**Korde**: fra kant til kant, hvor som helst" }] },
      { regel: "En diameter er to radier etter hverandre.\n\nd = 2 · r og r = d : 2", navn: "Radius og diameter" },
`Diameteren er den lengste korden som finnes i sirkelen. Alle korder som ikke går gjennom senteret, er kortere. Det kan du bruke når du skal måle noe rundt: Beveg linjalen fram og tilbake. Det **største** tallet du får, er diameteren.`,
      { feil: "Sirkelen skal være 10 cm bred, så jeg åpner passeren 10 cm.", rett: "Åpningen på passeren er **radius**. Skal sirkelen bli 10 cm tvers over, åpner du den 5 cm." },
`### Konstruere med passer

Å **konstruere** betyr å tegne helt nøyaktig med bare passer og linjal, uten å måle vinkler. Passeren er smartere enn den ser ut til. Den kan flytte en avstand uten at du trenger å vite hvor lang den er.`,
      { eks: "Konstruer en regulær sekskant.", f: (() => { const r = 82, c = 112, p = nkant(6, r, 0).map(q => [c + q[0], c + q[1]]); return svg(224, 224, C(c, c, r, "none", { k: "bla", w: 2.4 }) + P(D(p), "gul", { o: .35, w: 3 }) + p.map(q => L(c, c, q[0], q[1], { f: "graa", b: 1.6, stiplet: true })).join("") + p.map((q, i) => { const n = p[(i + 1) % 6], v = Math.atan2(n[1] - q[1], n[0] - q[0]), a = [q[0] + r * Math.cos(v - .16), q[1] + r * Math.sin(v - .16)], b = [q[0] + r * Math.cos(v + .16), q[1] + r * Math.sin(v + .16)]; return P(`M${rd(a[0])} ${rd(a[1])}A${r} ${r} 0 0 1 ${rd(b[0])} ${rd(b[1])}`, "none", { k: "rod", w: 2.4 }); }).join("") + C(c, c, 4, "#1d1a2f", { w: 0, k: "none" }), "En regulær sekskant i en sirkel, med merkene etter passeren", 224); })(), los: ["Slå en sirkel. **Ikke** endre åpningen på passeren etterpå.", "Sett spissen et sted på sirkelen, og lag et lite merke på sirkelen.", "Sett spissen i merket, og lag et nytt. Fortsett rundt.", "Etter nøyaktig seks merker er du tilbake der du startet. Trekk strekene.", "**Hvorfor seks?** Hver stiplet trekant har tre sider som alle er like lange som radius. Da er den likesidet, og vinkelen ved senteret er 60°. 6 · 60° = 360°."] },
      { eks: "Finn midten av en strek uten å måle, og tegn en linje som står vinkelrett på den.", f: (() => { const A = [60, 110], B = [260, 110], r = 126, dy = Math.sqrt(r * r - 100 * 100), bue = (c, s) => { const v = Math.atan2(dy, 100), pt = (a) => [c[0] + s * r * Math.cos(a), c[1] - r * Math.sin(a)], q = [pt(v - .22), pt(v + .22), pt(-v - .22), pt(-v + .22)]; return P(`M${D([q[0]], false).slice(1)}A${r} ${r} 0 0 ${s > 0 ? 0 : 1} ${D([q[1]], false).slice(1)}M${D([q[2]], false).slice(1)}A${r} ${r} 0 0 ${s > 0 ? 0 : 1} ${D([q[3]], false).slice(1)}`, "none", { k: s > 0 ? "rod" : "bla", w: 2.4 }); }; return svg(320, 220, L(...A, ...B, { b: 3.4 }) + bue(A, 1) + bue(B, -1) + L(160, 110 - dy - 22, 160, 110 + dy + 22, { f: "gronn", b: 2.6 }) + P("M160 97h13v13", "none", { k: "oransje", w: 2.4 }) + C(...A, 5, "#1d1a2f") + C(...B, 5, "#1d1a2f") + C(160, 110, 5, "gronn") + TX(42, 116, "A", { v: 700 }) + TX(278, 116, "B", { v: 700 }) + TX(146, 130, "M", { v: 700, f: "gronn" }), "Streken AB med to par buer som krysser hverandre over og under, og en loddrett linje gjennom krysningene", 320); })(), los: ["Åpne passeren mer enn halve streken. Sett spissen i A, og slå en bue over og en under streken.", "Behold åpningen. Sett spissen i B, og gjør det samme.", "Trekk en linje gjennom de to stedene der buene krysser hverandre. Der linja treffer AB, er **midten, M**.", "**Hvorfor?** Begge krysningene er like langt fra A som fra B. Da må hele linja mellom dem være det også. Linja kalles **midtnormalen**."] },
      { visste: "Et hjul er rundt fordi navet i midten da alltid er like høyt over bakken. Med firkantede hjul ville sykkelen hoppet opp og ned for hvert hjørne.", navn: "Visste du?" }
    ],
    oppg: [
      O(1, "Fyll ut det som mangler.\na) r = 4 cm, d = ___\nb) d = 15 cm, r = ___\nc) r = 0,6 m, d = ___", "a) 8 cm   b) 7,5 cm   c) 1,2 m"),
      O(1, "Hva heter A, B, C og D på figuren?", "A er senteret, B er en radius, C er en diameter, og D er en korde.", { f: sirk([["s", 60, "rod"], [160, 340, "bla"], [250, 10, "gronn"]], { alt: "En sirkel med senter og tre strekninger merket A, B, C og D", ekstra: (c, p) => TK(c - 14, c - 7, "A", { v: 800, kant: "var(--kort)" }) + TK(c + 30, c - 26, "B", { v: 800, f: "rod", kant: "var(--kort)" }) + TK(c - 40, c + 2, "C", { v: 800, f: "bla", kant: "var(--kort)" }) + TK(c + 33, c + 50, "D", { v: 800, f: "gronn", kant: "var(--kort)" }) }) }),
      O(2, "Tegn en sirkel med radius 4 cm. Tegn en korde på 6 cm i den. Hvor lang er den lengste korden du kan tegne?", "Den lengste er diameteren, 8 cm."),
      O(2, "Tre bokser med radius 4 cm står på rad i en pappeske og rører hverandre og sidene. Hvor lang og bred er bunnen i esken innvendig?", "Hver boks er 8 cm bred. Bunnen er 24 cm · 8 cm."),
      O(3, "Merk av to punkter A og B som er 5 cm fra hverandre. En skatt ligger 4 cm fra A og 3 cm fra B. Bruk passeren og finn den. Hvor mange steder kan den ligge?", "To steder, der de to sirklene krysser hverandre: ett på hver side av AB."),
      O(3, "Konstruer en likesidet trekant med side 6 cm med bare passer og linjal.", "Tegn AB = 6 cm. Slå buer med radius 6 cm fra A og fra B. Der de krysser hverandre, er C."),
      O(4, "Et kumlokk er nesten alltid rundt. Hvorfor kan ikke et rundt lokk falle ned i hullet det dekker, mens et firkantet kan det?", "En sirkel er like bred samme hvilken vei du snur den, så et rundt lokk er alltid litt for bredt. Diagonalen i et kvadrat er lengre enn siden. Snur du det firkantede lokket på høykant, passer det gjennom på skrå."),
      O(4, "Et kvadrat ligger tett rundt en sirkel med radius 3,5 cm. Hvor stort er kvadratet? Del det i fire like kvadrater. Hvor lang er siden i hvert av dem?", "Siden er lik diameteren, 7 cm, og arealet er 49 cm². De små har side 3,5 cm, lik radius."),
      O(5, "Legg en kopp på et ark og tegn rundt. Finn senteret på to helt ulike måter. Prøv den ene uten å brette.", "Brett arket så kanten av sirkelen møter seg selv, to ganger. Der brettene krysser, er senteret. Uten bretting: Tegn to korder, og konstruer midtnormalen på begge. De krysser hverandre i senteret, for senteret er like langt fra alle punkter på sirkelen.")
    ] },

  { navn: "Tallet π", ferd: ["m6-pi"], km: "KM13279 KM13281", antall: [1, 1, 1, 0, 1],
    inn: [
`Hodan har funnet et målebånd av den myke typen og måler alt hun ser som er rundt. For hver ting skriver hun **omkretsen** (O), altså veien rundt, og **diameteren** (d). Så deler hun O på d.`,
      { tab: [["Ting", "Omkrets", "Diameter", "O : d"], ["kaffekopp", "25,8 cm", "8,2 cm", "3,15"], ["tallerken", "83,3 cm", "26,5 cm", "3,14"], ["malingsspann", "91 cm", "29 cm", "3,14"], ["sykkelhjul", "207 cm", "66 cm", "3,14"]] },
`Koppen er liten og sykkelhjulet stort. Likevel blir svaret det samme: litt mer enn 3. De små forskjellene kommer av at ingen klarer å måle helt nøyaktig.

Tallet har fått et eget navn. Det heter **pi** og skrives med den greske bokstaven **π**.`,
      { f: svg(600, 214, (() => { const d = 130, x = 90, y = 152; return C(x, y - d / 2, d / 2, "bla", { o: .14, w: 3.4, k: "bla" }) + L(x - d / 2, y - d / 2, x + d / 2, y - d / 2, { f: "rod", b: 3 }) + TX(x, y - d / 2 - 8, "d", { f: "rod", v: 700 }) + L(x, y, x + PI * d, y, { b: 5, f: "bla" }) + [0, 1, 2, 3].map(i => L(x + i * d, y - 9, x + i * d, y + 40, { b: 1.8 })).join("") + L(x + PI * d, y - 9, x + PI * d, y + 40, { b: 1.8 }) + [0, 1, 2].map(i => maal(x + i * d + 2, y + 24, x + (i + 1) * d - 2, y + 24, "d", { f: "rod", dy: 20 })).join("") + TX(x + PI * d + 9, y + 30, "litt til", { f: "rod", v: 700, a: "start", s: 15 }) + TX(x + 2 * d, y - 14, "omkretsen, rullet ut", { f: "bla", v: 700, s: 15 }); })(), "En sirkel er rullet ut til en strek. Streken er like lang som tre diametere og litt til", 580), t: "Rull ut omkretsen. Det blir plass til tre diametere og litt til." },
`### Hvorfor litt mer enn 3?

Se på de to figurene. Sekskanten ligger **inni** sirkelen. Sidene er like lange som radius, så omkretsen er 6 · r, og det er det samme som **3 · d**. Sirkelen tar omveien utenfor hver side, så den må være litt lengre. Kvadratet ligger **utenpå**. Omkretsen er **4 · d**, og sirkelen tar snarveien i hvert hjørne.`,
      { rad: [{ f: sirk([[180, 0, "rod", "d", -30]], { alt: "En sekskant inni en sirkel", ekstra: (c, p) => P(D([0, 60, 120, 180, 240, 300].map(p)), "gul", { o: .45, w: 2.6 }) }), t: "Sekskant: 3 · d" }, { f: sirk([[180, 0, "rod", "d", -30]], { alt: "Et kvadrat utenpå en sirkel", ekstra: (c, p) => R(c - 74, c - 74, 148, 148, "none", { w: 2.6 }) }), t: "Kvadrat: 4 · d" }] },
`Så π ligger mellom 3 og 4, og nærmest 3. Grekeren Arkimedes gjorde det samme for over 2200 år siden, men med mangekanter som hadde **96** sider. Da fant han at π ligger mellom ${bl(3, 10, 71)} og ${bl(3, 1, 7)}.

Og hvorfor er det likt for alle sirkler? Fordi alle sirkler har samme form. Blir diameteren dobbelt så lang, blir omkretsen også dobbelt så lang. Da endrer ikke svaret seg når du deler.`,
      { regel: "**O = π · d**, der π er omtrent 3,14\n\nKjenner du radius, dobler du den først: O = π · 2 · r", navn: "Omkretsen av en sirkel" },
      { eks: "Den runde plassen på bane 8 er 3 m tvers over. Hvor lang må listen rundt være? Åpningen inn er 0,9 m.", los: ["Overslag: 3 · 3 = 9 m, og litt til.", "O = 3,14 · 3 = 9,42 m.", "Trekk fra åpningen: 9,42 − 0,9 = **8,52 m**.", "Sammenlign med gjetningen din fra starten av kapitlet."] },
      { eks: "Adil sykler 6 km til Furumo. Hjulene er 70 cm i diameter. Hvor mange ganger går et hjul rundt?", los: ["På én runde ruller hjulet like langt som omkretsen: 3,14 · 70 = 219,8 cm, altså omtrent 2,2 m.", "6 km er 6000 m.", "6000 : 2,2 ≈ **2700 runder**.", "Vi runder av til slutt, for både π og hjulet er omtrentlige tall."] },
      { feil: "Radius er 5 cm, så omkretsen er 3,14 · 5 = 15,7 cm.", rett: "Diameteren er 10 cm, så omkretsen er 3,14 · 10 = 31,4 cm. Kontroller alltid med 3 · d. Er svaret nær 3 · **r**, har du brukt feil tall." },
      { eks: "En tømmerstokk måler 94,2 cm rundt. Hvor tykk er den?", los: ["Nå kjenner vi O og skal finne d. O = 3,14 · d, så da må vi gjøre det motsatte: dele.", "94,2 : 3,14 = **30 cm**.", "Kontroll: 3 · 30 = 90, og litt til. Det stemmer med 94,2."] },
      { visste: "Desimalene i π tar aldri slutt, og de gjentar seg aldri i et fast mønster: 3,14159265358979 … Walisiske William Jones brukte tegnet π om tallet i 1706. I november 2025 ble rekorden 314 billioner desimaler. Maskinen regnet i nesten fire måneder. Til en minigolfbane holder det med to.", navn: "Et tall uten slutt" },
      { gjor: "Finn seks runde ting i ulik størrelse. Mål omkretsen med hyssing eller målebånd, og diameteren med linjal. Lag en tabell, og regn O : d med to desimaler. Regn ut gjennomsnittet for hele klassen. Hvor nær 3,14 kommer dere? Hvilke ting ga dårligst svar, og hvorfor?", navn: "Finn π selv" }
    ],
    oppg: [
      O(1, "Finn omkretsen. Bruk π ≈ 3,14.\na) d = 10 cm\nb) d = 4 m\nc) d = 25 cm", "a) 31,4 cm   b) 12,56 m   c) 78,5 cm"),
      O(2, "Radius er oppgitt. Finn omkretsen.\na) r = 6 cm\nb) r = 2,5 m\nc) r = 50 cm", "a) 3,14 · 12 = 37,68 cm   b) 3,14 · 5 = 15,7 m   c) 3,14 · 100 = 314 cm"),
      O(2, "Gjør overslag med 3 i stedet for π. Hvilket svar kan stemme?\na) Hjul med diameter 60 cm: 94 cm, 188 cm eller 377 cm?\nb) Dam med radius 4 m: 12,6 m, 25,1 m eller 50,2 m?", "a) 188 cm   b) 25,1 m (diameteren er 8 m)"),
      O(3, "Et klatretre er 157 cm rundt stammen. Hvor tykt er det tvers gjennom?", "157 : 3,14 = 50 cm"),
      O(3, "En løpebane har to rette strekker på 80 m og en halvsirkel i hver ende. Halvsirklene har diameter 50 m. Hvor lang er én runde?", "To halvsirkler er én hel: 3,14 · 50 = 157 m. 157 + 160 = 317 m.", { f: svg(290, 130, P("M75 15H195a50 50 0 0 1 0 100H75a50 50 0 0 1 0 -100z", "oransje", { o: .3, w: 3 }) + L(75, 15, 75, 115, { stiplet: true, b: 1.8 }) + L(195, 15, 195, 115, { stiplet: true, b: 1.8 }) + TX(135, 34, "80 m", { f: "rod", v: 700 }) + TX(82, 70, "50 m", { f: "rod", v: 700, a: "start" }), "En løpebane med to rette strekker og to halvsirkler", 290) }),
      O(4, "Finn feilen. «En halvsirkel har diameter 10 cm. Omkretsen av halvsirkelen er 31,4 : 2 = 15,7 cm.»", "Han har glemt den rette kanten. Hele veien rundt er 15,7 + 10 = 25,7 cm."),
      O(4, "Spissen av en møllevinge er 1,2 m fra midten. Vingene går rundt 5 ganger i minuttet. Hvor langt beveger spissen seg på ett minutt? Hvor langt beveger et punkt midt på vingen seg?", "Diameteren er 2,4 m. 3,14 · 2,4 = 7,536 m på én runde og 37,68 m på fem. Et punkt midt på vingen har halv diameter og går halvparten så langt, 18,84 m."),
      O(5, "Mauren kan gå langs den store halvsirkelen eller langs de tre små. Hvilken vei er kortest? Regn, og forklar hvorfor.", "De er like lange. Stor: 3,14 · 12 : 2 = 18,84 cm. Hver liten: 3,14 · 4 : 2 = 6,28 cm, og 3 · 6,28 = 18,84 cm. Diameterne til de små er til sammen like lange som den store.", { f: svg(280, 156, P("M20 130a120 120 0 0 1 240 0", "none", { k: "bla", w: 4 }) + P("M20 130a40 40 0 0 1 80 0a40 40 0 0 1 80 0a40 40 0 0 1 80 0", "none", { k: "rod", w: 4 }) + L(20, 130, 260, 130, { stiplet: true, b: 1.8 }) + TX(60, 150, "4 cm") + TX(140, 150, "4 cm") + TX(220, 150, "4 cm"), "En stor halvsirkel med diameter 12 cm og tre små halvsirkler med diameter 4 cm langs den samme streken", 280) }),
      O(5, "Et tau ligger stramt rundt en fotball. Et annet ligger stramt rundt hele jorda. Begge tauene gjøres 1 meter lengre og løftes like mye opp hele veien rundt. Under hvilket tau blir det størst mellomrom? Gjett først, og regn så.", "Det blir like stort! 1 m lengre omkrets gir 1 : 3,14 ≈ 0,32 m større diameter, samme hvor stor sirkelen er. Halvparten på hver side blir omtrent 16 cm.")
    ] },

  { navn: "Siste slag: Lag en tabell", ferd: [], km: "KM13279",
    inn: [
`Når du ikke ser løsningen med en gang, kan du begynne i det små. Løs den enkleste utgaven, så den nest enkleste, og skriv svarene i en **tabell**. Ofte dukker det opp et mønster som viser veien videre. Skriv tallene i rekkefølge, og hopp ikke over noen. Se både på selve svarene og på hvor mye de **øker** for hver gang.`,
      { eks: "Åtte punkter ligger på en sirkel. Mellom alle parene av punkter tegnes en korde. Hvor mange korder blir det?", f: svg(560, 160, [2, 3, 4, 5].map((n, k) => { const r = 54, c = [70 + k * 140, 66], p = nkant(n, r, 0, -PI / 2).map(q => [c[0] + q[0], c[1] + q[1]]); let u = C(...c, r, "none", { w: 2 }); p.forEach((q, i) => p.slice(i + 1).forEach(s => { u += L(...q, ...s, { f: "rod", b: 2.4 }); })); return u + p.map(q => C(...q, 5, "bla", { w: 1.6 })).join("") + TX(c[0], 146, `${n} punkter`, { s: 15, v: 700 }); }).join(""), "Fire sirkler med 2, 3, 4 og 5 punkter der alle punktene er forbundet med korder", 560), los: ["Start i det små, og tell: 2 punkter gir 1 korde, 3 gir 3, 4 gir 6, og 5 gir 10.", "Se på økningen: + 2, + 3, + 4. Det nye punktet får én korde til hvert av de gamle.", "Da kan vi fortsette uten å tegne: 6 punkter gir 10 + 5 = 15, 7 gir 21, og 8 gir **28**.", "Kontroll: Hvert av de 8 punktene har 7 korder, 8 · 7 = 56. Da er hver korde talt to ganger. 56 : 2 = 28."] },
      { tab: [["Punkter", "2", "3", "4", "5", "6", "7", "8"], ["Korder", "1", "3", "6", "10", "15", "21", "28"]] },
`Når Adil skrur løs den brukne vingen på mølla, faller det en liten rull ut av akslingen. Det er en hyssing, og rundt den er det surret en lapp.`,
      LAPP("H", "I akslingen på Vindmølla", "Hullet i Sneglehuset er rundt. Hyssingen går akkurat én gang rundt kanten. Mål den, så ser du at den er 31,4 cm.\n\nH er diameteren på hullet, i cm."),
      { tenk: "Lag en tabell over diameter og omkrets for d = 8, 9, 10, 11 og 12 cm. Finn H. Reglene for minigolf sier at hullet ikke skal være mer enn 12 cm. Holder det?", svar: "25,12, 28,26, **31,4**, 34,54 og 37,68 cm. **H = 10 cm**, og det er mindre enn 12 cm. Du kan også regne 31,4 : 3,14." }
    ],
    oppg: [
      O(1, "En lampe på mølla blinker 3 ganger på 10 sekunder. Lag en tabell for 10, 20, 30, 40, 50 og 60 sekunder. Hvor mange blink er det på ett minutt?", "3, 6, 9, 12, 15 og 18. Det er 18 blink i minuttet."),
      O(2, "Åtte lag skal spille mot alle de andre lagene én gang. Hvor mange kamper blir det? Hva har oppgaven å gjøre med korder i en sirkel?", "28 kamper. Hvert lag er et punkt, og hver kamp er en korde."),
      O(3, "En voksenbillett koster 60 kr og en barnebillett 40 kr. En familie har betalt 260 kr. Lag en tabell, og finn alle muligheter.", "1 voksen og 5 barn (60 + 200) eller 3 voksne og 2 barn (180 + 80)."),
      O(4, "Hvor mange kvadrater er det i et rutenett på 5 · 5 når du teller alle størrelser? Begynn med 1 · 1, 2 · 2 og 3 · 3.", "1, 5, 14 … Et nett på 5 · 5 har 25 + 16 + 9 + 4 + 1 = 55 kvadrater."),
      O(5, "Tegn en sirkel. Med 1 punkt på kanten er det 1 område inni. Med 2 punkter og en korde er det 2 områder. Fortsett med 3, 4 og 5 punkter, og trekk alle kordene. Lag en tabell. Hva tror du det blir med 6 punkter? Tegn stort, sørg for at aldri tre korder møtes i samme punkt, og tell nøye.", "1, 2, 4, 8, 16 … Det ser ut som en dobling, men med 6 punkter blir det **31**, ikke 32! Et mønster i en tabell er en god ide, men ikke et bevis.")
    ] }
  ],
  sam: ["En sirkel er alle punktene som ligger like langt fra senteret. Radius er avstanden til kanten, og diameteren er dobbelt så lang.", "Passeren åpnes like mye som radius. Med den kan du konstruere sekskanter, likesidede trekanter og midtnormaler.", "Omkretsen delt på diameteren er π, omtrent 3,14, for alle sirkler.", "O = π · d. Kjenner du omkretsen, deler du på π for å finne diameteren.", "Kontroller med 3 · d. Svaret skal være litt større.", "En tabell gjør det lett å se mønstre, men pass på at mønsteret virkelig fortsetter."] }
])];
}
