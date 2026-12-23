/* Matte 7, kapittel 11: Vinkler, sirkler og volum. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, MESS, MESSM, STAAL, BLEKK, STEIN, STEINM, PAPIR, hjul, hjulpar, skive, kl, vfig, trek, parallell, hjornebue } = BOKER["matte-7"].h;
// Sektor med spiss i (x, y), fra vinkel a til b i grader (0 = høyre, mot klokka)
const kile = (x, y, r, a, b, f, t, o = {}) => { const q = v => [x + r * Math.cos(v * Math.PI / 180), y - r * Math.sin(v * Math.PI / 180)], [x1, y1] = q(a), [x2, y2] = q(b), m = (a + b) / 2 * Math.PI / 180, k = o.k || .62; return P(`M${rd(x)} ${rd(y)}L${rd(x1)} ${rd(y1)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${rd(x2)} ${rd(y2)}z`, f, { o: o.o || .6, w: o.w ?? 2 }) + (t ? TX(x + r * k * Math.cos(m), y - r * k * Math.sin(m) + 5, t, { s: o.s || 14, v: 800 }) : ""); };
// Trekant der hjørnene er farget, og de samme hjørnene lagt inntil hverandre på en rett linje
const rivehjorner = () => { const [A, B, Q] = trek(65, 45, 190, 20, 176), t = 180 - 65 - 45; return svg(520, 200, P(D([A, B, Q]), "var(--kort)", { w: 0, k: "none" }) + kile(...A, 42, 0, 65, "rod", "65°") + kile(...Q, 42, 135, 180, "bla", "45°", { k: .66, s: 13 }) + kile(...B, 42, 245, 315, "gul", "70°") + P(D([A, B, Q]), "none", { w: 3 }) + L(236, 120, 282, 120, { pil: true, b: 3 }) + kile(406, 150, 82, 0, 45, "bla", "45°") + kile(406, 150, 82, 45, 115, "gul", "70°") + kile(406, 150, 82, 115, 180, "rod", "65°") + L(300, 150, 512, 150, { b: 3 }) + TX(406, 180, "65° + 70° + 45° = 180°", { s: 15, v: 700 }), "En trekant med hjørner på 65, 70 og 45 grader. Til høyre ligger de tre hjørnene inntil hverandre på en rett linje", 540); };
// Sirkel delt i n biter, og bitene lagt annenhver vei
const sirkelbiter = (n = 16) => { const r = 78, v = 360 / n, w = 2 * r * Math.sin(Math.PI / n); let u = Array.from({ length: n }, (_, i) => kile(90, 96, r, i * v, (i + 1) * v, i % 2 ? "bla" : "oransje", "", { o: .7, w: 1.6 })).join(""); for (let i = 0; i < n; i++) { const x = 226 + i * w / 2; u += i % 2 ? kile(x + w / 2, 56, r, 270 - v / 2, 270 + v / 2, "bla", "", { o: .7, w: 1.6 }) : kile(x + w / 2, 56 + r * Math.cos(Math.PI / n), r, 90 - v / 2, 90 + v / 2, "oransje", "", { o: .7, w: 1.6 }); } const B = 226 + (n + 1) * w / 2; return svg(B + 50, 190, u + L(182, 96, 214, 96, { pil: true, b: 3 }) + maal(228, 154, B - 4, 154, "", { f: "rod" }) + TX((228 + B) / 2, 176, "halve omkretsen = π · r", { f: "rod", v: 700, s: 15 }) + maal(B + 12, 56, B + 12, 134, "", { f: "bla" }) + TX(B + 20, 100, "r", { a: "start", f: "bla", v: 800, s: 18 }), "En sirkel delt i 16 biter. Bitene er lagt annenhver vei så de nesten blir et rektangel med sidene pi ganger r og r", 560); };
// Sylinder. r og h i punkter
const syl = (x, y, r, h, f, { k = .3, skjul = true } = {}) => P(`M${x - r} ${y}V${y + h}A${r} ${rd(r * k)} 0 0 0 ${x + r} ${y + h}V${y}`, f, { o: .55, w: 2.4 }) + `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${rd(r * k)}" fill="${fv(f)}" fill-opacity=".85" stroke="var(--ink)" stroke-width="2.4"/>` + (skjul ? P(`M${x - r} ${y + h}A${r} ${rd(r * k)} 0 0 1 ${x + r} ${y + h}`, "none", { w: 1.6, st: "5 5" }) : "");
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Vinkler, sirkler og volum",
  f: svg(640, 266, `<rect width="640" height="266" rx="12" fill="#dfe7ee"/><rect y="214" width="640" height="52" fill="#b89b72"/>` + skive(148, 122, 92, kl(10, 10)) + `<path d="M148 122L${rd(148 + 60 * Math.sin(305 * Math.PI / 180))} ${rd(122 - 60 * Math.cos(305 * Math.PI / 180))}A60 60 0 0 1 ${rd(148 + 60 * Math.sin(Math.PI / 3))} 92z" fill="${FARGE.gul}" opacity=".45"/>` + G(330, 0, 1, L(0, 0, 0, 78, { b: 5 }) + `<path d="M-46 96V196A46 13 0 0 0 46 196V96" fill="${STAAL}" stroke="${BLEKK}" stroke-width="3"/><ellipse cx="0" cy="96" rx="46" ry="13" fill="#dfe5ec" stroke="${BLEKK}" stroke-width="3"/><path d="M-9 94V82a9 9 0 0 1 18 0v12" fill="none" stroke="${BLEKK}" stroke-width="4"/><path d="M-32 116V188" stroke="#fff" stroke-width="5" opacity=".5"/>`) + G(498, 134, 1, hjul(0, 0, 40, 4, { eiker: 5 }) + maal(0, 0, 80, 0, "", { f: "rod" }) + TK(44, -10, "r", { f: "rod", v: 800, s: 20 })), "En urskive med vinkelen mellom viserne farget, et sylinderformet lodd som henger i en snor, og et tannhjul med radien merket", 640),
  laer: ["Finne ukjente vinkler i trekanter og firkanter", "Bruke nabovinkler, toppvinkler og samsvarende vinkler", "Regne ut omkretsen og arealet av en sirkel", "Regne ut volum og overflate av esker og sylindere"],
  inn: [
`HAVN. Fire bokstaver, slått inn i messing med en liten hammer. Hjulene var ingen feil. De var laget med vilje, av en som kunne regne. Men **hva** skulle de være til?

– Vi ser på hjulene, sier Eira. – Kanskje vi skal se på viserne. Det er jo de folk ser på.

En viser går rundt i en sirkel og lager vinkler. Et tannhjul er en sirkel med hakk i, og loddet som driver uret, er en sylinder. Når du er ferdig med dette kapitlet, kan du regne på alt sammen. Og da ser du kanskje det samme som Nadia.`
  ],
  del: [
  { navn: "Vinkelsum", ferd: ["m7-vinkelsum"], km: "", antall: 1,
    inn: [
`Tegn en trekant på et ark. Hvilken som helst, gjerne skjev. Klipp den ut, riv av de tre hjørnene, og legg dem inntil hverandre med spissene i samme punkt. Hva blir det?`,
      { f: rivehjorner(), t: "Hjørnene danner alltid en **rett linje**." },
`En rett linje er en halv runde, altså 180°. Derfor er **vinkelsummen i en trekant 180°**. Prøv med en ny trekant. Det virker hver gang. I neste del får du se *hvorfor* det må være slik for alle trekanter, også dem du ikke har klippet.

En **firkant** kan alltid deles i to trekanter med en strek fra hjørne til hjørne. Da må vinkelsummen være 2 · 180° = **360°**.`,
      { eks: "Finn den ukjente vinkelen i trekanten og i firkanten.", f: svg(500, 190, (() => { const a = trek(58, 47, 180, 16, 160), q = [[290, 160], [312, 34], [430, 20], [470, 160]], v = (i) => { const p = q[i], n = q[(i + 1) % 4], f = q[(i + 3) % 4], w = Math.atan2(n[1] - p[1], n[0] - p[0]) - Math.atan2(f[1] - p[1], f[0] - p[0]); let d = Math.abs(w * 180 / Math.PI); return d > 180 ? 360 - d : d; }; return P(D(a), "bla", { o: .14, w: 0, k: "none" }) + hjornebue(a[0], a[1], a[2], "58°") + hjornebue(a[2], a[0], a[1], "47°") + hjornebue(a[1], a[2], a[0], "x", { f: "lilla" }) + P(D(a), "none", { w: 3 }) + P(D(q), "gronn", { o: .14, w: 0, k: "none" }) + [0, 1, 2, 3].map(i => hjornebue(q[i], q[(i + 1) % 4], q[(i + 3) % 4], i === 2 ? "y" : ["80°", "107°", "", "74°"][i], { f: i === 2 ? "lilla" : "rod" })).join("") + P(D(q), "none", { w: 3 }); })(), "En trekant med vinklene 58 grader, 47 grader og x, og en firkant med vinklene 80, 107, 74 og y", 520), los: ["Trekanten: 58° + 47° = 105°, og 180° − 105° = **75°**.", "Firkanten: 80° + 107° + 74° = 261°, og 360° − 261° = **99°**."] },
      { tab: [["Trekant", "Kjennetegn", "Vinkler"], ["Likesidet", "alle sidene er like lange", "60°, 60° og 60°"], ["Likebeint", "to sider er like lange", "to vinkler er like store"], ["Rettvinklet", "én vinkel er 90°", "de to andre er 90° til sammen"]] },
      { eks: "Gavlen på taket til Latifa er en likebeint trekant. Vinkelen på toppen er 70°. Hvor bratt er taket?", f: (() => { const p = trek(55, 55, 210, 20, 172); return vfig(p, { v: ["x", ["70°", "bla"], "x"], b: 250, h: 186, alt: "Likebeint trekant med 70 grader på toppen og to like vinkler x nederst", maks: 270 }); })(), los: ["De to nederste vinklene er like store. Til sammen er de 180° − 70° = 110°.", "Hver av dem er 110° : 2 = **55°**. Taket heller 55°."] },
`### Klokka er full av vinkler

Minuttviseren går en hel runde, 360°, på 60 minutter. Det blir 6° for hvert minutt. Mellom to timetall er det 360° : 12 = 30°. Kl. 4.00 peker viserne på 12 og 4, og det er fire slike mellomrom. Vinkelen mellom dem er 4 · 30° = 120°.`,
      { f: svg(170, 170, skive(85, 85, 76, kl(4)) + `<path d="M85 85V${85 - 34}A34 34 0 0 1 ${rd(85 + 34 * Math.sin(2 * Math.PI / 3))} ${rd(85 - 34 * Math.cos(2 * Math.PI / 3))}z" fill="${FARGE.gul}" opacity=".6"/>` + TK(110, 74, "120°", { s: 14, v: 800, f: "rod", kant: "#fffdf5" }), "En urskive som viser klokka fire. Vinkelen mellom viserne er 120 grader", 190) },
      { regel: "**Når du skal finne en vinkel**\n1. Er det en trekant (180°), en firkant (360°) eller en rett linje (180°)?\n2. Er noen vinkler like? Se etter like lange sider.\n3. Legg sammen det du vet, og trekk fra.\n4. Ser svaret rimelig ut? En spiss vinkel kan ikke bli 130°.", navn: "Slik går du fram" },
      { feil: "«Trekanten er tegnet stor, så vinkelsummen må være større.»", rett: "Vinkler måler **retning**, ikke lengde. Forstørrer du en trekant, blir sidene lengre, men hjørnene er like spisse. Summen er 180° uansett." }
    ],
    oppg: [
      O(1, "To vinkler i en trekant er gitt. Finn den tredje.\na) 40° og 60°\nb) 90° og 35°\nc) 25° og 25°", "a) 80°   b) 55°   c) 130°"),
      O(2, "En trekant er likebeint.\na) Toppvinkelen er 50°. Hvor store er de to andre?\nb) De to like vinklene er 72° hver. Hvor stor er den tredje?", "a) 65° hver   b) 36°"),
      O(2, "Tre av vinklene i en firkant er 85°, 95° og 100°. Finn den fjerde.", "80°"),
      O(2, "Hvor stor er den minste vinkelen mellom viserne?\na) Kl. 3.00\nb) Kl. 5.00\nc) Kl. 8.00", "a) 90°   b) 150°   c) 120°. Det er 30° mellom to timetall."),
      O(3, "Vinklene i en trekant er x, x + 20° og x + 40°. Sett opp en likning og finn vinklene.", "3x + 60 = 180 gir x = 40. Vinklene er 40°, 60° og 80°."),
      O(3, "Kan en trekant ha to stumpe vinkler? Kan den ha to rette? Forklar.", "Nei. To stumpe er mer enn 180° til sammen. To rette er 180°, og da blir det ingenting igjen til den tredje."),
      O(4, "Hvor stor er vinkelen mellom viserne kl. 3.30? Husk at timeviseren også har flyttet seg.", "Timeviseren har gått 3,5 · 30° = 105°. Minuttviseren står på 180°. Vinkelen er 75°."),
      O(4, "Del en femkant og en sekskant i trekanter fra ett hjørne. Hva er vinkelsummene? Lag en formel for en mangekant med n hjørner.", "540° og 720°. Det blir to trekanter færre enn antall hjørner: (n − 2) · 180°."),
      O(5, "Kl. 12 ligger viserne oppå hverandre. Minuttviseren går 6° i minuttet, og timeviseren 0,5°. Når ligger de oppå hverandre neste gang?", "Minuttviseren må gå en hel runde mer enn timeviseren. Den vinner 5,5° i minuttet, og 360 : 5,5 ≈ 65,5 minutter. Altså omtrent kl. 1.05 og et halvt minutt.")
    ] },

  { navn: "Vinkler ved parallelle linjer", ferd: ["m7-parallelle"], km: "", antall: 1,
    inn: [
`Langs trappa i tårnet står det loddrette stolper, og et rekkverk går på skrå over dem. Birk har målt vinkelen mellom den første stolpen og rekkverket til 52°. Må han måle ved alle de andre også?

Stolpene er **parallelle**: De har samme retning og møtes aldri. Da krysser rekkverket hver av dem på nøyaktig samme måte. Han trenger ikke måle mer.`,
      { rad: [{ f: parallell(62, { a: ["118°", "bla"], b: ["62°", "rod"] }, { b: 250, h: 210, alt: "To vinkler ved siden av hverandre på en linje: 118 og 62 grader" }), t: "**Nabovinkler** ligger ved siden av hverandre på en rett linje. Sammen er de 180°." }, { f: parallell(62, { b: ["62°", "rod"], d: ["62°", "rod"] }, { b: 250, h: 210, alt: "To vinkler rett overfor hverandre i et kryss, begge 62 grader" }), t: "**Toppvinkler** ligger rett overfor hverandre. De er like store." }] },
`Hvorfor er toppvinkler like? Begge er **nabo til den samme** vinkelen, den på 118°. Begge må altså være 180° − 118° = 62°.`,
      { f: parallell(62, { b: ["62°", "rod"], f: ["62°", "rod"] }, { b: 320, h: 214, alt: "To parallelle linjer krysset av en skrå linje. Vinkelen over til høyre er 62 grader i begge kryssene" }), t: "**Samsvarende vinkler** har samme plass i hvert sitt kryss. Når linjene er parallelle, er de like store. Små piler på linjene betyr at de er parallelle." },
`Se for deg at du skyver det øverste krysset nedover langs den skrå linja. Det passer nøyaktig oppå det nederste. Derfor finnes det bare **to** størrelser i hele figuren: Alle de spisse er like, og alle de stumpe er like. En spiss og en stump er alltid 180° til sammen.

Slik kan du også **sjekke** om to linjer er parallelle. Trekk en strek på tvers, og mål de samsvarende vinklene. Er de like, er linjene parallelle. Snekkere bruker det når de skal sette opp planker med samme helling.`,
      { regel: "- **Nabovinkler:** 180° til sammen.\n- **Toppvinkler:** like store.\n- **Samsvarende vinkler** ved parallelle linjer: like store.\n\nVet du én av de åtte vinklene, vet du alle.", navn: "Tre regler" },
      { gjor: "Brett et ark på midten to ganger, samme vei, og brett det ut igjen. Du har tre bretter som er parallelle. Tegn en skrå strek tvers over alle sammen, og mål de tolv vinklene med gradskive.\n\nHvor mange **forskjellige** tall får du? Spriker målingene med en grad eller to, er det gradskiva og øyet ditt, ikke matematikken.", navn: "Brett og mål" },
      { eks: "Hvorfor er vinkelsummen i en trekant alltid 180°?", f: (() => { const [A, B, Q] = trek(62, 48, 230, 60, 172); return svg(350, 196, L(16, B[1], 334, B[1], { b: 2.6, f: "graa", stiplet: true }) + hjornebue(A, B, Q, "a", { f: "rod" }) + hjornebue(Q, A, B, "c", { f: "bla" }) + hjornebue(B, Q, A, "b", { f: "gronn", r: 30 }) + hjornebue(B, A, [16, B[1]], "a", { f: "rod" }) + hjornebue(B, [334, B[1]], Q, "c", { f: "bla" }) + P(D([A, B, Q]), "none", { w: 3 }), "Trekant med vinklene a, b og c. En stiplet linje gjennom toppen er parallell med grunnlinja. Ved toppen ligger vinklene a, b og c ved siden av hverandre", 370); })(), los: ["Tegn en linje gjennom toppen, parallell med grunnlinja.", "Venstre side av trekanten krysser de to parallelle linjene. Da er vinkel a nederst like stor som vinkelen til venstre på toppen: Den er toppvinkel til den som er samsvarende. Det samme gjelder c på høyre side.", "Nå ligger a, b og c ved siden av hverandre på en rett linje. Altså er **a + b + c = 180°**. Vi brukte ingen tall, så det gjelder for **alle** trekanter."] },
      { feil: "«Vinklene ligger ved siden av hverandre, så de er like store.»", rett: "Naboer er 180° til sammen. De er bare like store når begge er 90°." }
    ],
    oppg: [
      O(1, "a) Hva er nabovinkelen til 35°?\nb) Hva er toppvinkelen til 112°?\nc) Hva er nabovinkelen til 90°?", "a) 145°   b) 112°   c) 90°"),
      O(2, "Linjene er parallelle. Finn vinklene x, y og z.", "x = 74° (toppvinkel), y = 106° (nabo til 74°) og z = 74° (samsvarende).", { f: parallell(74, { b: ["74°", "rod"], d: ["x", "bla"], e: ["y", "gronn"], f: ["z", "lilla"] }, { b: 300, h: 214, alt: "To parallelle linjer krysset av en skrå linje. Øverst til høyre er 74 grader. x er rett overfor. Nederst er y til venstre og z til høyre" }) }),
      O(3, "To nabovinkler er 3x og 2x. Finn x og de to vinklene.", "5x = 180 gir x = 36. Vinklene er 108° og 72°."),
      O(3, "En skrå linje krysser to andre linjer. To samsvarende vinkler er 71° og 73°. Er de to linjene parallelle? Hva skjer hvis du forlenger dem?", "Nei. Da ville vinklene vært like. Linjene vil møtes et sted langt unna."),
      O(3, "I et parallellogram er én vinkel 65°. Finn de tre andre, og forklar med reglene.", "115°, 65° og 115°. Sidene er parallelle to og to. Naboene i figuren blir 180° til sammen, og de motsatte er like."),
      O(4, "En stige står på flatt gulv og lener seg mot en loddrett vegg. Vinkelen mellom stigen og gulvet er 72°. Hvor stor er vinkelen mellom stigen og veggen? Så spennes et tau fra stigen til veggen, parallelt med gulvet. Hvor stor er den spisse vinkelen mellom tauet og stigen? Hvilken regel brukte du?", "180° − 90° − 72° = 18°. Tauet og gulvet er parallelle, så vinkelen er 72° der også. Det er samsvarende vinkler."),
      O(4, "Finn vinkel x. Tips: Tegn en hjelpelinje gjennom spissen, parallell med de to andre.", "Hjelpelinja deler x i to: 40° og 35°. x = 75°.", { f: svg(300, 190, L(16, 24, 284, 24, { b: 3 }) + L(16, 166, 284, 166, { b: 3 }) + (() => { const S = [92, 24 + 0], y = 24 + 142 * .53, p1 = [92, 24], k = [92 + (y - 24) / Math.tan(40 * Math.PI / 180), y], p2 = [k[0] - (166 - y) / Math.tan(35 * Math.PI / 180), 166]; return hjornebue(p1, [200, 24], k, "40°", { f: "rod", r: 30, ut: 20 }) + hjornebue(p2, k, [250, 166], "35°", { f: "bla", r: 30, ut: 20 }) + hjornebue(k, p1, p2, "x", { f: "lilla", r: 26 }) + P(D([p1, k, p2], false), "none", { w: 3 }); })(), "To parallelle linjer. En knekt strek går fra den øverste til et punkt mellom dem og videre til den nederste. Vinklene ved linjene er 40 og 35 grader, og vinkelen i knekken er x", 320) }),
      O(5, "Tegn to linjer som ikke er parallelle, og en tredje som krysser begge. Mål alle åtte vinklene. Hvilke av de tre reglene gjelder fortsatt, og hvilken gjelder ikke?", "Reglene om naboer og toppvinkler gjelder alltid, for de handler om ett kryss. Regelen om samsvarende vinkler gjelder bare når linjene er parallelle.")
    ] },

  { navn: "Sirkelen og tallet pi", ferd: ["m7-sirkel"], km: "", antall: 1,
    inn: [
`Finn noe rundt: en boks, en tallerken, et sykkelhjul. Mål tvers over gjennom midten. Det er **diameteren**. Legg så en snor rundt kanten, og mål snora. Det er **omkretsen**. Del omkretsen på diameteren.`,
      { tab: [["Ting", "Diameter", "Omkrets", "Omkrets : diameter"], ["Kakeboks", "10,0 cm", "31,4 cm", "3,14"], ["Tallerken", "26,5 cm", "83,3 cm", "3,14"], ["Sykkelhjul", "68 cm", "213,5 cm", "3,14"], ["Urskiva", "2,40 m", "7,54 m", "3,14"]], t: "Målingene til de fire, avrundet." },
`Alle sirkler gir det samme tallet, store og små. Det heter **pi**, skrives **π** og er omtrent **3,14**. Desimalene tar aldri slutt, og de gjentar seg aldri i et fast mønster: 3,141592653 … Når omkrets : diameter er π, må omkretsen være **π · d**.

Hvorfor blir det litt mer enn 3? Tegn seks likesidede trekanter rundt midten. Alle sidene er like lange som radien, så veien rundt sekskanten er 6 · r = 3 · d. Sirkelen går utenfor og må være litt lengre.`,
      { f: svg(200, 176, C(100, 88, 78, "bla", { o: .15, w: 3 }) + [0, 1, 2, 3, 4, 5].map(i => { const q = v => [100 + 78 * Math.cos(v * Math.PI / 3), 88 - 78 * Math.sin(v * Math.PI / 3)]; return P(D([[100, 88], q(i), q(i + 1)]), i % 2 ? "gul" : "oransje", { o: .45, w: 1.8 }); }).join("") + TK(142, 82, "r", { f: "rod", v: 800 }) + TK(159, 50, "r", { f: "rod", v: 800 }), "En sekskant av seks likesidede trekanter inni en sirkel", 210), t: "Sekskanten er 3 · d rundt. Sirkelen er litt mer." },
`### Arealet: et triks med pizzabiter

Del en sirkel i mange like biter, og legg dem annenhver vei.`,
      { f: sirkelbiter(), t: "Jo smalere biter, desto rettere blir kantene. **Radien** r er halve diameteren." },
`Det blir nesten et rektangel. Høyden er r. Lengden er halvparten av kanten på sirkelen, altså halve omkretsen: π · d : 2 = π · r. Arealet må være π · r · r.`,
      { regel: "**Omkrets:** O = π · d\n\n**Areal:** A = π · r · r = π · $r^2$\n\nd = 2 · r. Omkrets måles i cm eller m, og areal i cm² eller m².", navn: "Sirkelen" },
      { eks: "Minuttviseren er 1,1 m fra midten til spissen. Hvor langt går spissen på én runde? Og hvor stort er arealet av hele urskiva, som er 2,4 m tvers over?", los: ["Spissen går rundt en sirkel med diameter 2 · 1,1 = 2,2 m. O = 3,14 · 2,2 ≈ **6,9 m**.", "Skiva har radius 2,4 : 2 = 1,2 m.", "A = 3,14 · 1,2 · 1,2 = 3,14 · 1,44 ≈ **4,52 m²**."] },
      { eks: "Hjulene med 57 og 59 tenner har radius 57 mm og 59 mm. Hvor langt er det fra tann til tann på hvert av dem?", los: ["57 tenner: O = 3,14 · 114 = 357,96 mm. Per tann: 357,96 : 57 = **6,28 mm**.", "59 tenner: O = 3,14 · 118 = 370,52 mm. Per tann: 370,52 : 59 = **6,28 mm**.", "Tennene er like store. Derfor griper de to hjulene perfekt inn i hverandre."] },
      { visste: "Arkimedes regnet på pi for over 2200 år siden. Han brukte mangekanter med 96 sider, både inni og utenpå sirkelen, og viste at pi ligger mellom $3\\frac{10}{71}$ og $3\\frac{1}{7}$. Det er riktig til to desimaler. I november 2025 ble rekorden 314 billioner desimaler, regnet ut med datamaskin." },
      { feil: "«Radien er 5, og $5^2$ er 10. Arealet er 31,4.»", rett: "$5^2$ er 5 · 5 = **25**, ikke 5 · 2. Arealet er 3,14 · 25 = **78,5**. Og pass på: Står det diameter på figuren, må du dele på 2 først." }
    ],
    oppg: [
      O(1, "a) Radien er 6 cm. Hva er diameteren?\nb) Diameteren er 9 m. Hva er radien?", "a) 12 cm   b) 4,5 m"),
      O(2, "Finn omkretsen. Bruk 3,14.\na) Diameter 20 cm\nb) Radius 3 m", "a) 62,8 cm   b) 18,84 m"),
      O(2, "Finn arealet. Bruk 3,14.\na) Radius 4 cm\nb) Diameter 20 cm", "a) 50,24 cm²   b) 314 cm²"),
      O(3, "Et sykkelhjul er 70 cm i diameter.\na) Hvor langt ruller sykkelen på én runde?\nb) Omtrent hvor mange runder går hjulet på 1 km?", "a) 219,8 cm, omtrent 2,2 m   b) 1000 : 2,198 ≈ 455"),
      O(3, "En pizza på 30 cm koster 149 kr. En på 20 cm koster 89 kr. Målene er diametere. Hvilken gir mest pizza for pengene?", "Arealene er 706,5 og 314 cm². Prisen per 100 cm² er omtrent 21,09 kr og 28,34 kr. Den store er best."),
      O(3, "Omkretsen av et tre er 1,57 m. Hvor tykt er det, tvers igjennom?", "1,57 : 3,14 = 0,5 m"),
      O(4, "Et vindu er satt sammen av et rektangel på 80 cm · 100 cm og en halvsirkel på toppen med diameter 80 cm. Finn arealet.", "8000 + 3,14 · 40 · 40 : 2 = 8000 + 2512 = 10 512 cm²", { f: svg(170, 216, P("M37 192V72A48 48 0 0 1 133 72V192z", "turkis", { o: .3, w: 3 }) + L(37, 72, 133, 72, { b: 2, stiplet: true }) + TX(85, 210, "80 cm", { f: "rod", v: 700, s: 15 }) + TK(85, 138, "100 cm høyt", { f: "bla", v: 700, s: 14 }), "Et vindu med rett bunn og sider og en halvsirkel på toppen", 180) }),
      O(4, "Hva skjer med omkretsen og arealet når du dobler radien? Prøv med r = 3 og r = 6.", "Omkretsen dobles (18,84 og 37,68). Arealet blir fire ganger så stort (28,26 og 113,04), for begge faktorene i r · r dobles."),
      O(5, "Tenk deg et tau stramt rundt hele jorda ved ekvator. Så skjøter du på 1 meter og løfter tauet like mye overalt. Hvor høyt over bakken kommer det? Kan en katt krype under? Du trenger ikke vite hvor stor jorda er.", "O = 2 · 3,14 · r. Når O øker med 1 m, øker r med 1 : 6,28 ≈ 0,16 m. Det er 16 cm, uansett hvor stor sirkelen er. En katt kommer under!")
    ] },

  { navn: "Volum og overflate", ferd: ["m7-volum"], km: "", antall: 1,
    inn: [
`Ta to like A4-ark. Rull det ene til et høyt, smalt rør og det andre til et lavt, tykt. Papiret er like stort. Er det plass til like mye popkorn i begge? Tenk først. Svaret kommer om litt.`,
      { f: svg(430, 176, R(16, 26, 84, 119, "gul", { o: .5 }) + TX(58, 90, "A4", { s: 16, v: 700 }) + R(120, 44, 119, 84, "gul", { o: .5 }) + TX(179, 91, "A4", { s: 16, v: 700 }) + L(256, 86, 288, 86, { pil: true, b: 3 }) + syl(322, 28, 13.4, 119, "gul") + syl(384, 63, 18.9, 84, "gul"), "To A4-ark. Det ene er rullet til et høyt og smalt rør, det andre til et lavt og tykt", 440), t: "Rullet på hver sin vei. Hvilket rør rommer mest?" },
`

**Volum** er hvor mye plass det er **inni** noe. Vi måler det i cm³, dm³ eller m³. **Overflate** er hvor stort alt **utenpå** er, som papiret rundt en gave. Den måles i cm² eller m².`,
      { eks: "De gamle hjulene skal i en treeske på 25 cm · 15 cm · 10 cm. Hvor stort er volumet, og hvor mye maling trengs til utsiden?", f: svg(420, 208, (() => { const m = 5, x = 10 + 15 * m, y = 4 + 15 * m, del = (px, py, a, b, f, t) => R(px + 1, py + 1, a * m - 2, b * m - 2, f, { o: .4 }) + TX(px + a * m / 2, py + b * m / 2 + 5, t, { v: 700, s: 15 }); return del(x, y, 25, 10, "bla", "25 · 10") + del(x, y - 15 * m, 25, 15, "gronn", "25 · 15") + del(x, y + 10 * m, 25, 15, "gronn", "25 · 15") + del(x - 15 * m, y, 15, 10, "oransje", "15 · 10") + del(x + 25 * m, y, 15, 10, "oransje", "15 · 10") + del(x + 40 * m, y, 25, 10, "bla", "25 · 10"); })(), "Esken brettet ut. Sidene er parvis like: 25 ganger 10, 25 ganger 15 og 15 ganger 10", 440), los: ["Volum: 25 · 15 · 10 = **3750 cm³**, som er 3,75 dm³ eller 3,75 liter.", "Overflate: Brett ut esken. Det er seks sider, to og to like: 25 · 15 = 375, 25 · 10 = 250 og 15 · 10 = 150.", "2 · (375 + 250 + 150) = 2 · 775 = **1550 cm²**."] },
`### Sylinderen

En eske er grunnflaten ganger høyden: Først finner du ut hvor mange terninger det er plass til i bunnen, og så hvor mange lag. Slik er det med en **sylinder** også. Grunnflaten er bare en sirkel.`,
      { regel: "**Eske:** V = lengde · bredde · høyde\n\n**Sylinder:** V = π · r · r · h\n\n1 dm³ = 1000 cm³ = 1 liter, og 1 m³ = 1000 liter.", navn: "Volum" },
      { eks: "Loddet som driver uret, er en sylinder av støpejern. Den er 30 cm i diameter og 50 cm høy. Hvor mye veier den, når 1 dm³ støpejern veier 7,2 kg?", f: svg(420, 226, syl(58, 64, 28.5, 95, "graa") + maal(29.5, 184, 86.5, 184, "", { f: "rod" }) + TX(58, 204, "30 cm", { f: "rod", v: 700, s: 14 }) + TX(94, 116, "50 cm", { a: "start", f: "bla", v: 700, s: 14 }) + L(156, 112, 196, 112, { pil: true, b: 3 }) + R(224, 65, 179, 95, "graa", { o: .4 }) + C(268, 35.5, 28.5, "graa", { o: .7 }) + C(268, 189.5, 28.5, "graa", { o: .7 }) + TX(313, 108, "94,2 cm lang", { s: 14, v: 700 }) + TX(313, 128, "50 cm høy", { s: 14, v: 700 }), "Loddet er en sylinder. Brettet ut er den to sirkler og et rektangel som er 94,2 cm langt og 50 cm høyt", 440), los: ["Radien er 15 cm. Grunnflaten: 3,14 · 15 · 15 = 706,5 cm².", "Volum: 706,5 · 50 = 35 325 cm³ ≈ 35,3 dm³.", "Vekt: 35,3 · 7,2 ≈ **254 kg**. Stå aldri under det!"] },
`Skal loddet males, trenger du overflaten: to sirkler og et rektangel som er rullet rundt. Lengden på rektanglet er **omkretsen** av sirkelen: 3,14 · 30 = 94,2 cm. Til sammen: 2 · 706,5 + 94,2 · 50 = 1413 + 4710 = 6123 cm².

Hva du skal regne ut, kommer an på spørsmålet. Skal noe **fylles**, veies eller rommes, trenger du volumet. Skal noe **males**, kles eller pakkes inn, trenger du overflaten.

Og popkornet? Det **lave, tykke** røret rommer mest, omtrent 1475 cm³ mot 1043 cm³. Radien telles to ganger i r · r, men høyden bare én.`,
      { feil: "«35 325 cm³ er 35 325 liter.»", rett: "Det ville vært et helt basseng! En liter er 1000 cm³, så du må dele på 1000: **35,3 liter**. Sjekk alltid om svaret kan være sant." }
    ],
    oppg: [
      O(1, "Finn volumet.\na) En eske på 4 cm · 3 cm · 5 cm\nb) En terning med side 6 cm", "a) 60 cm³   b) 216 cm³"),
      O(2, "Finn overflaten. I b) blir tallet det samme som volumet. Betyr det at de er like store?\na) En eske på 4 cm · 3 cm · 5 cm\nb) En terning med side 6 cm", "a) 94 cm²   b) 216 cm². Nei, cm² og cm³ måler helt forskjellige ting og kan ikke sammenlignes. Med side 5 cm blir tallene 150 og 125."),
      O(2, "Finn volumet av sylinderen.\na) Radius 3 cm og høyde 10 cm\nb) Diameter 8 cm og høyde 5 cm", "a) 282,6 cm³   b) 251,2 cm³"),
      O(3, "Et akvarium er 60 cm langt, 30 cm bredt og 40 cm høyt. Vannet står 5 cm fra kanten. Hvor mange liter er det i?", "60 · 30 · 35 = 63 000 cm³ = 63 liter"),
      O(3, "En hermetikkboks er 7,5 cm i diameter og 11 cm høy.\na) Hvor mye rommer den, i desiliter?\nb) Hvor stor er etiketten som går rundt hele boksen?", "a) 3,14 · 3,75 · 3,75 · 11 ≈ 486 cm³, altså nesten 4,9 dl   b) 3,14 · 7,5 · 11 ≈ 259 cm²"),
      O(4, "Det faller 25 mm regn på et flatt tak på 120 m².\na) Hvor mange liter vann er det?\nb) Vannet samles i sylinderformede tønner som er 60 cm i diameter og 90 cm høye. Hvor mange tønner blir fulle?", "a) 120 · 0,025 = 3 m³ = 3000 liter   b) En tønne rommer 3,14 · 3 · 3 · 9 ≈ 254 liter. 3000 : 254 ≈ 11,8, så 11 blir fulle."),
      O(4, "Alle sidene i en eske blir dobbelt så lange. Hva skjer med volumet? Med overflaten? Prøv med 1 cm · 2 cm · 3 cm.", "Volumet går fra 6 til 48 cm³, åtte ganger så stort. Overflaten går fra 22 til 88 cm², fire ganger så stor."),
      O(5, "En fabrikk skal lage en beholder på 1 liter med så lite metall som mulig. Sammenlign en terning med side 10 cm og en sylinder med radius 5,42 cm og høyde 10,84 cm.", "Begge rommer 1 liter (sylinderen 3,14 · 5,42 · 5,42 · 10,84 ≈ 1000 cm³). Terningen: 600 cm². Sylinderen: 2 · 92,2 + 34,04 · 10,84 ≈ 553 cm². Sylinderen bruker omtrent 8 % mindre."),
      O(5, "Prøv popkornoppgaven med to A4-ark (21,0 cm · 29,7 cm). Mål radien, regn ut begge volumene, og kontroller med ris eller popkorn. Hvor mange ganger så mye rommer det største?", "Omtrent 1,4 ganger så mye. Det høye: O = 21 gir r ≈ 3,34 cm og V ≈ 1043 cm³. Det lave: O = 29,7 gir r ≈ 4,73 cm og V ≈ 1475 cm³.")
    ] },

  { navn: "Loggboka: Fire bokstaver", ferd: [], km: "",
    inn: [
`– Glem at det er en klokke, sier Eira. – Hva er det egentlig timeviseren gjør? Den går rundt. Hvor lang tid bruker den på én runde?`,
      { eks: "Hvor lang tid bruker timeviseren på en hel runde på tårnuret?", los: ["På en vanlig klokke går den 360° på 12 timer, altså 30° i timen.", "Tårnuret går $\\frac{57}{59}$ så fort: 30° · 57 : 59 ≈ 28,98° i timen.", "Hele runden: 360 : 28,98 ≈ 12,42 timer. 0,42 · 60 ≈ 25. Det er **12 timer og 25 minutter**."] },
`Nadia blir helt stille. Så blar hun bakover i loggboka, til tabellen fra kaia.

– 12 timer og 25 minutter, sier hun. – Det tallet har jeg sett før.`,
      { eks: "Den 11. september var det flo kl. 12.13. Den 11. oktober var det flo kl. 12.19. I mellomtida hadde det vært 58 nye flo. Hvor lang tid er det mellom to flo?", los: ["30 døgn og 6 minutter er 30 · 1440 + 6 = 43 206 minutter.", "43 206 : 58 ≈ 745 minutter.", "745 = 12 · 60 + 25. Det er **12 timer og 25 minutter**."] },
      { f: svg(420, 232, skive(104, 102, 92, kl(12), { ff: false }) + skive(316, 102, 92, kl(6), { ff: false }) + TX(104, 224, "viser 12: FLO", { f: "bla", v: 800, s: 17 }) + TX(316, 224, "viser 6: FJÆRE", { f: "bla", v: 800, s: 17 }), "To urskiver. Når viserne står på 12, er det flo. Når de står på 6, er det fjære", 440), t: "Uret viser ikke hvor mye klokka er. Det viser hvor høyt **havet** står." },
      LOGG("Torsdag 22. oktober", `**Tårnuret er et tidevannsur.** Når det viser 12, er det flo. Når det viser 6, er det fjære. Så går det rundt igjen.

Vi løp ned til Anton. «Selvfølgelig,» sa han. «Skarvøy fikk det laget til oss som gikk på fiske. Vi så på tårnet og visste om det var vann nok over skjæret. Hver nyttårsdag går jeg opp og stiller det et kvarters tid.» Hvorfor hadde han aldri sagt noe? «Jeg har da sagt det. Den klokka er det ingenting i veien med.»

**Men hvorfor sto det ikke på skiva? Og hvorfor går klokka på torget likt?** På avispapiret rundt de gamle hjulene står det med blyant: «Nye hjul **kun til havneskiven**. P. S.» Ved hver skive er det to like hjul med 58 tenner. I kassa er det også to like hjul med 58 tenner. Montøren byttet **feil par**. I kassa styrer hjulene begge skivene.

Feilen var ikke hjulene. Feilen var **plassen**.`)
    ],
    oppg: [
      O(2, "Tårnuret viser 3. Er vannet på vei opp eller ned? Hva om det viser 10?", "Ved 3 er det halvveis fra flo til fjære, så vannet synker. Ved 10 er det på vei opp mot flo."),
      O(3, "Uret viser 8.00. Omtrent hvor lenge er det til neste flo i virkelig tid? Uret trenger fire av sine egne timer på å komme til 12.", "4 · 59 : 57 ≈ 4,14 timer, omtrent 4 timer og 8 minutter."),
      O(4, "Hvilke hjul må flyttes for at torgskiva skal vise vanlig tid og havneskiva tidevannet? Kontroller med brøk for hver av skivene.", `De to gamle hjulene med 58 tenner skal tilbake i kassa. 57 og 59 skal inn ved havneskiva, med 57 som driver, i stedet for det like paret der. Det paret blir til overs. Torget: ${fr(58, 58)} · ${fr(58, 58)} = 1, altså riktig fart. Havna: ${fr(58, 58)} · ${fr(57, 59)} = ${fr(57, 59)}.`),
      O(4, "Lag en ny skive til havna. Hvilke ord skal stå ved 12, 3, 6 og 9 i stedet for tall? Tegn den, og regn ut hvor mange grader viseren går på én virkelig time.", "For eksempel flo, synker, fjære og stiger. Viseren går omtrent 29° i timen."),
      O(5, "Månen bruker i snitt 12,42060 timer mellom to flo. Uret bruker 12,42105 timer på en runde.\na) Hvor mange sekunder blir uret for sent på én runde?\nb) Det er omtrent 706 flo i året. Hvor mange minutter må Anton stille det hver nyttårsdag?", "a) 0,00045 · 3600 ≈ 1,6 sekunder   b) 706 · 1,6 ≈ 1130 sekunder, altså omtrent 19 minutter.")
    ] }
  ],
  samf: (() => { const [A, B, Q] = trek(62, 48, 150, 24, 132), c = [320, 82]; return svg(640, 196, P(D([A, B, Q]), "gul", { w: 3, o: .35 }) + hjornebue(A, B, Q, "a", { f: "rod", r: 22, ut: 12 }) + hjornebue(B, Q, A, "b", { f: "gronn", r: 22, ut: 14 }) + hjornebue(Q, A, B, "c", { f: "bla", r: 22, ut: 13 }) + TX(99, 168, "a + b + c = 180°", { s: 16, v: 700 }) + C(...c, 62, "bla", { w: 3, o: .2 }) + L(c[0], c[1], c[0] + 62, c[1], { b: 3, f: "rod" }) + C(...c, 3.5, "ink") + TX(c[0] + 30, c[1] - 8, "r", { s: 17, f: "rod", v: 700 }) + TX(c[0], 168, "O = π · d", { s: 16, v: 700 }) + TX(c[0], 189, "A = π · r · r", { s: 16, v: 700 }) + syl(530, 38, 48, 90, "gronn", { k: .26 }) + L(530, 38, 578, 38, { b: 3, f: "rod" }) + TX(553, 32, "r", { s: 17, f: "rod", v: 700 }) + TX(592, 88, "h", { s: 17, f: "bla", v: 700, a: "start" }) + TX(530, 168, "V = π · r · r · h", { s: 16, v: 700 }), "En trekant der vinklene a, b og c er 180 grader til sammen, en sirkel med radius r og en sylinder med radius r og høyde h", 600); })(),
  sam: ["Vinkelsummen er 180° i en trekant og 360° i en firkant.", "Nabovinkler er 180° til sammen. Toppvinkler er like, og samsvarende vinkler er like når linjene er parallelle.", "π ≈ 3,14. Omkrets: O = π · d. Areal: A = π · r · r.", "Volum er grunnflaten ganger høyden. For en sylinder: V = π · r · r · h. Overflaten finner du ved å brette ut figuren.", "1 dm³ = 1 liter = 1000 cm³.", "Timeviseren på tårnet går rundt på 12 timer og 25 minutter, akkurat som tida mellom to flo. Uret er et tidevannsur, men hjulene sitter på feil plass."] }
])];
}
