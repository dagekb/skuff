/* Matte 7, kapittel 10: Forhold og målestokk. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, pilpar, MESS, MESSM, STAAL, BLEKK, STEIN, STEINM, PAPIR, hjul, hjulpar, KODE } = BOKER["matte-7"].h;
// Like store bokser: l = [[antall, farge, navn], …]
const deler = (l, { b = 460, alt = "Like store deler", etter = "", w = 44 } = {}) => { const n = l.reduce((a, q) => a + q[0], 0), W = Math.min(w, (b - 20) / n); let x = 10, u = ""; l.forEach(([k, f, t]) => { for (let i = 0; i < k; i++) u += R(x + i * W, 10, W, 40, f, { o: .75, w: 2 }); u += TX(x + k * W / 2, 70, t, { s: 15, v: 700 }); x += k * W; }); return svg(b, 82, u + (etter ? TX(x + 12, 36, etter, { a: "start", s: 15 }) : ""), alt, b); };
// Kart over Ullersund: 1 rute = 1 cm på kartet
const kart = () => { const m = 40, X = v => 10 + v * m, Y = v => 290 - v * m; let u = `<clipPath id="m7ka"><rect x="10" y="10" width="480" height="280"/></clipPath><g clip-path="url(#m7ka)"><rect x="10" y="10" width="480" height="280" fill="#bfe0f0"/><path d="M10 10H210Q190 70 150 92Q120 116 138 152Q170 190 128 214Q84 236 96 290H10z" fill="#dcd9a8" stroke="${BLEKK}" stroke-width="2"/><path d="M340 10Q330 44 376 52Q420 58 446 40Q470 22 490 34V10z" fill="#dcd9a8" stroke="${BLEKK}" stroke-width="2"/><path d="M276 246q12 -16 28 -4q6 14 -10 18q-18 2 -18 -14z" fill="#b9b39a" stroke="${BLEKK}" stroke-width="2"/>`;
  for (let i = 0; i <= 12; i++) u += `<path d="M${X(i)} 10V290" stroke="${BLEKK}" stroke-width=".7" opacity=".3"/>`; for (let i = 0; i <= 7; i++) u += `<path d="M10 ${Y(i)}H490" stroke="${BLEKK}" stroke-width=".7" opacity=".3"/>`;
  u += `</g>` + R(10, 10, 480, 280, "none", { w: 2.4 }).replace(/fill="[^"]*"/, 'fill="none"') + L(X(3), Y(4), X(9), Y(6.5), { f: "rod", b: 2.6, stiplet: true }) + L(X(3), Y(4), X(7), Y(1), { f: "bla", b: 2.6, stiplet: true }) + TK(X(5.8), Y(5.5), "6,5 cm", { f: "rod", v: 800 }) + TK(X(5.6), Y(2.6), "5 cm", { f: "bla", v: 800 });
  u += [[3, 4, "Tårnet", -12, 5, "end"], [9, 6.5, "Fyret", 14, 6, "start"], [7, 1, "Skjæret", 22, 6, "start"]].map(([x, y, t, dx, dy, a]) => C(X(x), Y(y), 6.5, "gul", { w: 2.2 }) + TK(X(x) + dx, Y(y) + dy, t, { a, s: 15, v: 700 })).join("") + TX(10, 312, "Målestokk 1 : 50 000. En rute er 1 cm på kartet.", { a: "start", s: 14 }); return svg(500, 322, u, "Kart over havna med rutenett. Fra tårnet til fyret er det 6,5 cm, og fra tårnet til skjæret 5 cm", 450); };
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Forhold og målestokk",
  f: svg(640, 262, `<rect width="640" height="262" rx="12" fill="#e4d6b8"/><g transform="rotate(-2 320 130)">` + R(46, 26, 548, 214, "#f8f2e0", { k: BLEKK, w: 2.4 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(i => `<path d="M${46 + i * 32} 26v214" stroke="#9db3c9" stroke-width=".8"/>`).join("") + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M46 ${26 + i * 32}h548" stroke="#9db3c9" stroke-width=".8"/>`).join("") + hjul(206, 138, 40, 3.6, { v0: 0, eiker: 5 }) + hjul(206 + 3.6 * 30, 138, 20, 3.6, { v0: 189, f: STAAL, eiker: 0 }) + maal(134, 226, 278, 226, "", { f: "bla" }) + maal(278, 226, 350, 226, "", { f: "rod" }) + G(486, 210, .3, R(-62, -262, 124, 262, STEIN, { k: BLEKK, w: 6 }) + R(-66, -384, 132, 124, STEIN, { k: BLEKK, w: 6 }) + `<circle cx="0" cy="-322" r="46" fill="#fff" stroke="${BLEKK}" stroke-width="8"/><path d="M-70 -386L0 -520L70 -386z" fill="#5fa08a" stroke="${BLEKK}" stroke-width="6"/>`) + maal(540, 54, 540, 210, "", { f: "rod" }) + `</g><path d="M560 250L624 186L634 196L570 258z" fill="${FARGE.gul}" stroke="${BLEKK}" stroke-width="2.4"/><path d="M560 250l10 8l-16 6z" fill="#f1d7b0" stroke="${BLEKK}" stroke-width="2"/>`, "Et tegneark med ruter. To tannhjul og tårnet er tegnet i forskjellig målestokk, med målpiler", 640),
  laer: ["Bruke forhold til å blande og dele", "Regne mellom kart eller tegning og virkelighet", "Kjenne igjen proporsjonale størrelser i tabell, formel og graf"],
  inn: [
`Nå gjenstår kassa. Dekselet er klinket fast med fire nagler, og Ragnhild vil ikke bore dem ut på en følelse.

– Det er bare én gang vi kan gjøre det første hullet, sier hun. – Si meg hva dere venter å finne der inne. Så åpner jeg og ser om dere har rett.

Slik jobber forskere også. En forklaring er mye verd hvis den kan fortelle noe du **ikke** har sett ennå.

For å klare det må de fire bli gode på forhold: hvordan to størrelser hører sammen.`
  ],
  del: [
  { navn: "Forhold og blanding", ferd: ["m7-forhold"], km: "", antall: 1,
    inn: [
`Mens de tenker, hjelper Birk til med å tette sprekker i tårnveggen. Mørtelen blandes i forholdet **1 : 3**. Det leses «én til tre» og betyr 1 del kalk og 3 deler sand.`,
      { f: deler([[1, "oransje", "kalk"], [3, "gul", "sand"]], { alt: "Fire like store bokser: én med kalk og tre med sand", etter: "4 deler i alt", b: 360, w: 56 }), t: "En del kan være en kopp, en bøtte eller en lastebil. Det viktige er at alle delene er like store." },
`Et **forhold** sammenligner to mengder. Tar Birk 2 bøtter kalk, må han ha 6 bøtter sand. 1 : 3 og 2 : 6 er det samme forholdet, akkurat som $\\frac{1}{3}$ og $\\frac{2}{6}$ er den samme brøken. Forhold kan altså **utvides og forkortes** som brøker: Gang eller del begge tallene med det samme.

Det virker også når du bare kjenner den ene mengden. Har Birk 10 liter kalk, er én del 10 liter. Da trenger han 3 · 10 = 30 liter sand. Har han 12 liter sand, er tre deler 12 liter, og én del er 4 liter. Da skal han ha 4 liter kalk. Finn alltid ut hvor stor **én del** er først.

### Når du vet hvor mye det skal bli til sammen`,
      { eks: "Birk skal ha 24 liter mørtel i forholdet 1 : 3. Hvor mye kalk og sand trenger han?", los: ["1 + 3 = 4 deler til sammen.", "24 : 4 = 6. Hver del er **6 liter**.", "Kalk: 1 · 6 = **6 liter**. Sand: 3 · 6 = **18 liter**. Kontroll: 6 + 18 = 24."] },
      { eks: "Nadia og Vetle har malt gjerdet til Latifa og får 1500 kr. Nadia jobbet 3 timer og Vetle 2. De deler i forholdet 3 : 2. Hvor mye får hver?", f: deler([[3, "bla", "Nadia 900 kr"], [2, "gronn", "Vetle 600 kr"]], { alt: "Fem deler på 300 kroner: tre til Nadia og to til Vetle", b: 340, w: 60 }), los: ["Det er 5 deler, og hver er 1500 : 5 = 300 kr.", "Nadia: 3 · 300 = **900 kr**. Vetle: 2 · 300 = **600 kr**.", "Begge får 300 kr i timen, så det er rettferdig."] },
      { regel: "**Dele i et forhold**\n1. Legg sammen delene.\n2. Del det hele på antall deler, så vet du hvor stor én del er.\n3. Gang opp igjen.\n\nHusk rekkefølgen: 1 : 3 kalk og sand er noe helt annet enn 3 : 1.", navn: "Oppskrift" },
`### Forhold i et ur

To tannhjul som griper i hverandre, flytter alltid like mange **tenner**. Har det lille hjulet 10 tenner og det store 30, må det lille gå tre runder mens det store går én. Tennene står i forholdet 10 : 30 = 1 : 3, og rundene står i forholdet 3 : 1. Færre tenner gir flere runder.`,
      { f: svg(300, 208, hjulpar(68, 104, 10, 30, 6, { t: "10", ts: 20, eiker: 0 }, { t: "30", ts: 20, v0: 186, eiker: 0 }), "Et hjul med 10 tenner griper inn i et hjul med 30 tenner", 300), t: "Det lille hjulet går tre runder for hver runde det store går." },
      { feil: "«I forholdet 1 : 3 er $\\frac{1}{3}$ av blandingen kalk.»", rett: "Det er **4** deler i alt, og én av dem er kalk. Da er $\\frac{1}{4}$ av blandingen kalk." }
    ],
    oppg: [
      O(1, "Forkort forholdet så mye du kan.\na) 4 : 8\nb) 15 : 10\nc) 60 : 45", "a) 1 : 2   b) 3 : 2   c) 4 : 3"),
      O(2, "Saft og vann blandes 1 : 5.\na) Hvor mye vann skal du ha til 3 dl saft?\nb) Hvor mye blir det i alt?", "a) 15 dl   b) 18 dl"),
      O(2, "Du skal ha 3 liter ferdig saft i forholdet 1 : 5. Hvor mye saft og hvor mye vann?", "Hver del er 0,5 liter. 0,5 liter saft og 2,5 liter vann."),
      O(3, "Tre søsken deler 1200 kr i forholdet 1 : 2 : 3. Hvor mye får hver?", "200 kr, 400 kr og 600 kr"),
      O(3, "I en klasse på 28 er forholdet mellom dem som spiller et instrument, og dem som ikke gjør det, 3 : 4. Hvor mange spiller?", "12 elever"),
      O(3, "Gjør om til et forhold med hele tall, så små som mulig.\na) 1,5 : 2\nb) 2,5 : 3,5\nc) $\\frac{1}{2}$ : 3", "a) 3 : 4   b) 5 : 7   c) 1 : 6"),
      O(4, "Hvilken saft er sterkest?\n- A er blandet 1 : 4.\n- B er blandet 2 : 7.\n- C er 3 dl saft i 15 dl ferdig blanding.", "A er $\\frac{1}{5}$ saft, altså 20 %. B er $\\frac{2}{9}$, omtrent 22 %. C er $\\frac{3}{15}$ = 20 %. B er sterkest, og A og C er like sterke."),
      O(4, "Et hjul med 12 tenner driver et hjul med 42 tenner. Hvor mange runder går det lille hjulet mens det store går fire?", "12 : 42 = 2 : 7. Det lille går $\\frac{7}{2}$ runder per runde på det store: 4 · 3,5 = 14 runder."),
      O(5, "Du har 10 dl saft blandet 1 : 4, men den er for svak. Hvor mye ren saft må du helle i for at forholdet skal bli 1 : 3?", "Det er 2 dl saft og 8 dl vann. Med 8 dl vann må det være $\\frac{8}{3}$ = $2\\frac{2}{3}$ dl saft. Du må helle i $\\frac{2}{3}$ dl.")
    ] },

  { navn: "Målestokk", ferd: ["m7-maalestokk"], km: "", antall: 1,
    inn: [
`Et kart er en tegning der **alle** avstander er krympet like mye. **Målestokken** er forholdet mellom tegningen og virkeligheten. Målestokk 1 : 50 000 betyr at 1 cm på kartet er 50 000 cm ute i terrenget.`,
      { f: kart(), t: "Kart over innløpet til Ullersund." },
      { eks: "Hvor langt er det fra tårnet til fyret i luftlinje?", los: ["På kartet er det 6,5 cm. I virkeligheten: 6,5 · 50 000 = 325 000 cm.", "Gjør om: 325 000 cm = 3250 m = **3,25 km**.", "Raskere: 1 cm på kartet er 50 000 cm = 500 m = 0,5 km. Da er 6,5 cm lik 6,5 · 0,5 = 3,25 km."] },
`Knepet er å gjøre om målestokken **først**, til en enhet du kan se for deg. Stryk to nuller for å komme fra centimeter til meter, og tre til for å komme til kilometer.`,
      { tab: [["Målestokk", "1 cm er", "Brukes til"], ["1 : 50", "50 cm = 0,5 m", "rom og møbler"], ["1 : 1000", "1000 cm = 10 m", "kart over en gate"], ["1 : 50 000", "500 m", "turkart"], ["1 : 1 000 000", "10 000 m = 10 km", "kart over en landsdel"]] },
`### Fra virkelighet til tegning: del

Tårnet er 32 m høyt. Eira vil tegne det i målestokk 1 : 200. Da må høyden deles på 200: 32 m = 3200 cm, og 3200 : 200 = **16 cm**.

### Finne målestokken selv

Vet du begge lengdene, kan du finne målestokken. Skriv dem i **samme enhet**, og forkort til det står 1 foran.`,
      { eks: "Brygga er 45 m lang. På en tegning er den 9 cm. Hva er målestokken?", los: ["45 m = 4500 cm.", "Forholdet er 9 : 4500. Del begge på 9: **1 : 500**."] },
`### Når kartet kopieres

Tar du bilde av et kart og gjør det dobbelt så stort på skjermen, blir 1 cm til 2 cm. Da stemmer ikke 1 : 50 000 lenger! Derfor har mange kart en **målestokklinje**: en strek som viser hvor lang for eksempel 1 km er. Den blir større og mindre sammen med kartet, så den stemmer alltid.`,
      { f: svg(360, 62, [0, 1, 2, 3, 4, 5].map(i => R(30 + i * 50, 14, 50, 13, i % 2 ? "var(--kort)" : "ink", { w: 2 })).join("") + [0, 1, 2, 3].map(i => TX(30 + i * 100, 48, i + (i === 3 ? " km" : ""), { s: 15, v: 700 })).join(""), "Målestokklinje fra 0 til 3 kilometer, delt i halve kilometer", 360), t: "En målestokklinje. Mål den med et papir, og flytt papiret bort på kartet." },
`### Større enn i virkeligheten

Noen ting er så små at de må forstørres. Da står det største tallet **først**. Ragnhild har tegnet en tann på et hjul i målestokk **20 : 1**. Den er 6 cm bred på tegningen og 6 : 20 = 0,3 cm = 3 mm i virkeligheten.`,
      { regel: "- Fra tegning til virkelighet: **gang** med tallet i målestokken.\n- Fra virkelighet til tegning: **del** på tallet i målestokken.\n- Ved forstørrelse, som 20 : 1, er det omvendt.\n- Begge lengdene må være i samme enhet. 1 m = 100 cm, og 1 km = 100 000 cm.", navn: "Målestokk" },
      { feil: "«På et kart i 1 : 100 000 er alt mye større enn på et i 1 : 10 000, for 100 000 er størst.»", rett: "Omvendt! I 1 : 100 000 er alt krympet **mest**. Et kart med **stort** tall viser et stort område med få detaljer." }
    ],
    oppg: [
      O(1, "En tegning er i målestokk 1 : 100. Hvor langt er det i virkeligheten?\na) 4 cm\nb) 7,5 cm\nc) 12 cm", "a) 4 m   b) 7,5 m   c) 12 m"),
      O(2, "Bruk kartet over Ullersund. Hvor langt er det fra tårnet til skjæret?", "5 · 0,5 = 2,5 km"),
      O(2, "Hvor langt er 1 cm i virkeligheten? Svar i en enhet som passer.\na) 1 : 25 000\nb) 1 : 200\nc) 1 : 5 000 000", "a) 250 m   b) 2 m   c) 50 km"),
      O(3, "Et rom er 4,2 m langt og 3,6 m bredt. Hvor stort blir det på en tegning i 1 : 50?", "8,4 cm · 7,2 cm"),
      O(3, "Det er omtrent 390 km i luftlinje fra Oslo til Trondheim. Hvor langt blir det på et kart i 1 : 5 000 000?", "1 cm er 50 km. 390 : 50 = 7,8 cm"),
      O(3, "En maur er 4 mm lang. I en bok er den tegnet 6 cm lang. Hva er målestokken?", "6 cm = 60 mm. 60 : 4 = 15 : 1."),
      O(4, "En tur er 7 cm på et kart i 1 : 50 000. Hvor lang tid tar den når du går 4 km i timen?", "3,5 km. 3,5 : 4 = 0,875 timer = 52,5 minutter."),
      O(4, "En vanlig type modelljernbane har målestokk 1 : 87. Et lokomotiv er 17,4 m langt. Hvor langt blir det som modell?", "1740 : 87 = 20 cm"),
      O(5, "På en tegning i 1 : 100 er et rom 5 cm langt og 4 cm bredt. Hvor stort er arealet på tegningen og i virkeligheten? Hvor mange ganger så stort er det? Forklar hvorfor det ikke er 100.", "20 cm² og 20 m². 20 m² er 200 000 cm², altså 10 000 ganger så stort. Både lengden og bredden er 100 ganger så store, og 100 · 100 = 10 000."),
      O(5, "Mål rommet ditt eller klasserommet, og tegn det i en målestokk som får plass på et A4-ark. Tegn inn dører, vinduer og tre møbler. Skriv målestokken på.", "1 : 50 passer til et soverom, og 1 : 100 til et klasserom. Kontroller ved å måle en lengde på tegningen og regne tilbake.")
    ] },

  { navn: "Proporsjonale størrelser", ferd: ["m7-proporsjonal"], km: "", antall: 1,
    inn: [
`Se på hvor mye uret har tapt etter ett, to, tre og fire døgn. Tallene er fra loggen. Del tapet på antall døgn, og se hva som skjer.`,
      { tab: [["Døgn", "1", "2", "3", "4"], ["Tapt, minutter", "49", "98", "146", "195"], ["Tapt : døgn", "49", "49", "48,7", "48,8"]] },
`Dobbelt så mange døgn gir dobbelt så stort tap. Og deler vi, får vi nesten det samme hver gang. At det ikke blir helt likt, kommer av at uret bare er lest av i hele minutter. Da sier vi at tapet og tida er **proporsjonale**. Tallet som går igjen, omtrent 48,8, kalles **proporsjonalitetskonstanten**.

Kaller vi døgnene x og tapet y, blir formelen **y = 48,8x**. Alle proporsjonale størrelser kan skrives slik: y = et fast tall · x.`,
      { eks: "Latifa bruker 1,2 kg mel til 30 boller. Hvor mye trenger hun til 50?", los: ["Mel og boller er proporsjonale. Hvor mye går det til **én**? 1,2 : 30 = 0,04 kg, altså 40 g.", "50 boller: 50 · 0,04 = **2 kg**.", "Formelen er y = 0,04x, der x er antall boller."] },
`### Grafen er en rett linje fra origo`,
      { rad: [{ f: F.graf({ x: [0, 6], y: [0, 120], stegY: 20, b: 290, h: 240, xnavn: "kg", ynavn: "kr", linje: [{ x1: 0, y1: 0, x2: 6, y2: 120, farge: "gronn" }], punkt: [{ x: 0, y: 0, farge: "gronn" }, { x: 2, y: 40, farge: "gronn" }, { x: 4, y: 80, farge: "gronn" }] }), t: "**Gulrøtter til 20 kr per kilo.** Null kilo koster null kroner. y = 20x." }, { f: F.graf({ x: [0, 6], y: [0, 200], stegY: 20, b: 290, h: 240, xnavn: "km", ynavn: "kr", linje: [{ x1: 0, y1: 60, x2: 6, y2: 180, farge: "rod" }], punkt: [{ x: 0, y: 60, farge: "rod" }, { x: 2, y: 100, farge: "rod" }, { x: 4, y: 140, farge: "rod" }] }), t: "**En taxi med startpris 60 kr.** Linja er rett, men begynner ikke i origo. **Ikke** proporsjonal." }] },
`Hvorfor må grafen gjennom **origo**, punktet (0, 0)? Fordi et fast tall ganget med 0 alltid blir 0. Kjøper du ingenting, betaler du ingenting. Taxien koster 60 kr før den har kjørt en meter. Da blir 4 km (140 kr) ikke dobbelt så dyrt som 2 km (100 kr).`,
      { regel: "To størrelser er proporsjonale når\n- y : x gir **det samme tallet** hver gang, eller\n- formelen er **y = k · x**, eller\n- grafen er en **rett linje gjennom origo**.\n\nEr én av dem sann, er alle tre det.", navn: "Tre kjennetegn" },
      { eks: "Timeviseren på en vanlig klokke går en hel runde på 12 timer. Lag en formel for hvor mange grader den har gått etter x minutter.", los: ["En runde er 360°. På én time går den 360 : 12 = 30°.", "På ett minutt går den 30 : 60 = 0,5°.", "Formelen er **y = 0,5x**. Etter 50 minutter har den gått 25°."] },
      { feil: "«Når det ene øker, øker det andre. Da er de proporsjonale.»", rett: "Det er ikke nok. Du blir høyere når du blir eldre, men en på 12 år er ikke dobbelt så høy som en på 6. De må øke **i samme takt**: dobbelt gir dobbelt." }
    ],
    oppg: [
      O(1, "Er størrelsene proporsjonale?\na) Antall like boller og prisen, uten rabatt\nb) Alder og høyde\nc) Sidelengden og omkretsen i et kvadrat\nd) Antall kilometer og prisen med taxi som har startpris", "a) Ja   b) Nei   c) Ja, O = 4s   d) Nei"),
      O(2, "Fyll ut tabellen når y = 12x.", "y: 12, 36, 60 og 120", { f: F.tabell([["x", "1", "3", "5", "10"], ["y", "", "", "", ""]]) }),
      O(2, "3 m tau koster 43,50 kr. Hva koster 7 m av det samme tauet?", "43,50 : 3 = 14,50 kr per meter. 7 · 14,50 = 101,50 kr"),
      O(3, "Er y proporsjonal med x? Finn konstanten hvis den er det.", "A: Ja, 7 : 2 = 17,5 : 5 = 28 : 8 = 3,5. Formelen er y = 3,5x.   B: Nei, 9 : 2 = 4,5, men 18 : 5 = 3,6.", { f: F.tabell([["x", "2", "5", "8"], ["A: y", "7", "17,5", "28"], ["B: y", "9", "18", "27"]]) }),
      O(3, "Grafen viser prisen på nøtter.\na) Hva koster 4 hg?\nb) Hva er prisen per hekto?\nc) Skriv formelen.", "a) 60 kr   b) 15 kr   c) y = 15x", { f: F.graf({ x: [0, 6], y: [0, 100], stegY: 10, b: 300, h: 240, xnavn: "hg", ynavn: "kr", linje: [{ x1: 0, y1: 0, x2: 6, y2: 90, farge: "bla" }], punkt: [{ x: 4, y: 60, farge: "bla" }] }) }),
      O(3, "Lyd går omtrent 340 m på ett sekund.\na) Lag en formel for hvor langt lyden har gått etter x sekunder.\nb) Du ser et lyn og hører tordenen 5 sekunder etter. Omtrent hvor langt unna slo det ned?", "a) y = 340x   b) 1700 m = 1,7 km. Lyset er så raskt at vi kan se bort fra tida det bruker."),
      O(4, "Er arealet av et kvadrat proporsjonalt med sidelengden? Lag en tabell for sidene 1, 2, 3 og 4 cm, og begrunn.", "Nei. Arealene er 1, 4, 9 og 16, og areal : side blir 1, 2, 3 og 4. Dobbel side gir fire ganger så stort areal."),
      O(4, "Et rør fyller 18 liter på 4 minutter. En tønne tar 200 liter, og det er alt 38 liter i den. Hvor lang tid tar det å fylle den helt?", "18 : 4 = 4,5 liter per minutt. 200 − 38 = 162 liter. 162 : 4,5 = 36 minutter."),
      O(5, "Seks malere bruker 4 dager på et hus. Hvor lang tid bruker tre malere? Og hvor lang tid bruker åtte? Er antall malere og tid proporsjonale? Hva er likt hver gang?", "8 dager og 3 dager. De er ikke proporsjonale, for dobbelt så mange malere gir halvparten av tida. Det som er likt, er malere · dager = 24.")
    ] },

  { navn: "Loggboka: Under dekselet", ferd: [], km: "",
    inn: [
`Birk begynner med det de fant i almanakken. Uret viser riktig hvert 14,75. døgn. På den tida går timeviseren på en **riktig** klokke to runder i døgnet, altså 14,75 · 2 = 29,5 runder. Men tårnuret er da blitt nøyaktig én hel runde etter. Det har gått **28,5** runder.`,
      { eks: "Hvilket forhold mellom to hjul gir 28,5 runder når det skulle vært 29,5?", los: ["Forholdet er 28,5 : 29,5. Men et hjul kan ikke ha en halv tann.", "Gang begge med 2, så blir det hele tall: **57 : 59**.", "Kontroll mot tapet: 1440 · 57 : 59 ≈ 1391,2 minutter i døgnet. 1440 − 1391,2 = **48,8**. Det stemmer med loggen!"] },
`– Og hør her, sier Vetle. – I boka fra 1876 står det at de to hjulene i kassa hadde 58 tenner hver. 58 + 58 er 116. Og 57 + 59 er …

– 116, sier Eira.

Alle blir stille. For på disse hjulene er radien i millimeter like stor som tallet på tenner. Avstanden mellom akslene er de to radiene lagt sammen.`,
      { f: svg(560, 176, [[62, 58, 58, "58 + 58 = 116"], [336, 57, 59, "57 + 59 = 116"]].map(([x, a, b2, t]) => hjulpar(x, 72, a, b2, 1.9, { t: String(a), ts: 19 }, { t: String(b2), ts: 19 }) + maal(x, 148, x + 1.9 * 58, 148, "", { f: "rod" }) + TX(x + 55, 170, t + " mm", { s: 15, v: 700 })).join(""), "To par tannhjul. I det ene har begge 58 tenner. I det andre har de 57 og 59. Avstanden mellom akslene er 116 mm i begge", 580), t: "Et par med 57 og 59 tenner passer på **de samme akslene** som et par med 58 og 58. Den som byttet, trengte ikke flytte noe. Og ingen kunne se det utenfra." },
      LOGG("Tirsdag 20. oktober", `**Vi sier på forhånd:** I kassa sitter det to hjul. Det ene har 57 tenner, og det andre har 59.

**Kl. 16.40:** Ragnhild ser på regnestykket i fem minutter. Så sier hun: «Det er god nok grunn.» Hun borer ut fire nagler.

**Kl. 17.05:** Dekselet er av. Vi teller hver for oss, tre ganger, med en strek av kritt på første tann.

**57 og 59.**

**På begge hjulene** er det slått inn fire bokstaver med stempel: HAVN. I bunnen av kassa ligger to hjul pakket inn i avispapir fra mai 1976. De har 58 tenner hver.

**Det vi ikke skjønner:** Hvorfor ta vare på de gamle hjulene? Og hvorfor HAVN?`)
    ],
    oppg: [
      O(2, "Skriv paret i kassa som en brøk, slik det var i 1876 og slik det er nå. Hvor mange prosent saktere går uret nå?", `${fr(58, 58)} = 1 og ${fr(57, 59)} ≈ 0,966. Det går omtrent 3,4 % saktere, akkurat som de regnet ut i kapittel 4.`),
      O(2, "Hjulet med 57 tenner driver hjulet med 59. Hvor mange runder har det med 59 gått når det med 57 har gått 59 runder?", "57 runder. Da har 57 · 59 = 3363 tenner gått forbi på begge."),
      O(3, "Kunne havnefogden brukt hjul med 114 og 118 tenner av samme slag? Forklar.", "Forholdet er det samme, 57 : 59. Men radiene ville vært 114 mm og 118 mm, til sammen 232 mm. De ville ikke fått plass på akslene."),
      O(4, "Hva gjør programmet? Hvorfor er det nok å prøve ett tall for hvert par?", "Det prøver alle par der tennene er 116 til sammen, og skriver ut dem som gir et tap mellom 48 og 49 minutter i døgnet. Bare 57 og 59 passer. Når a er valgt, må b være 116 − a.", { f: KODE(["for a in range(30, 87):", "    b = 116 - a", "    tap = 1440 - 1440 * a / b", "    if 48 < tap < 49:", "        print(a, b)"], ["57 59"], { skjul: true }) }),
      O(5, "Hva om de hadde satt hjulene motsatt vei, så 59 drev 57? Regn ut hvor mange minutter uret ville gått for fort eller for sakte i døgnet.", "1440 · 59 : 57 ≈ 1490,5. Uret ville gått omtrent 50,5 minutter for fort. Det er ikke like mye som tapet, for vi deler på 57 i stedet for 59."),
      O(4, "Et annet ur har to like hjul med 40 tenner i kassa. Noen bytter dem med 39 og 41.\na) Passer de på de samme akslene?\nb) Hvor mange minutter taper uret i døgnet hvis 39 driver 41?", "a) Ja, 39 + 41 = 80 = 40 + 40.   b) 1440 · 39 : 41 ≈ 1369,8. Det taper omtrent 70,2 minutter."),
      O(5, "Hvorfor var det viktig at de skrev ned hva de ventet å finne, **før** de åpnet kassa?", "Da kan de ikke tilpasse forklaringen etterpå. Når noe du har sagt på forhånd, slår til, er det et mye sterkere bevis enn en forklaring som er laget etter at du har sett svaret.")
    ] }
  ],
  samf: svg(640, 262, G(0, 0, 1, hjulpar(66, 212, 57, 59, 1.5, { t: "57", ts: 17 }, { t: "59", ts: 17 })) + TX(262, 206, "57 : 59 ≈ 0,966", { a: "start", s: 21, v: 700 }) + TX(262, 235, "Uret taper 48,8 minutter i døgnet.", { a: "start", s: 19 }) + pilpar("kart", "virkelighet", "gang med 50 000", "del på 50 000", 0, 8, 112, 172) + L(452, 128, 632, 128, { b: 2.6, pil: true }) + L(470, 144, 470, 8, { b: 2.6, pil: true }) + L(470, 128, 606, 30, { b: 4, f: "rod" }) + TX(540, 48, "y = k · x", { s: 17, f: "rod", v: 700 }) + TX(628, 146, "x", { s: 15 }) + TX(458, 22, "y", { s: 15 }), "Fra kart til virkelighet: gang med 50 000. Tilbake: del på 50 000. Ved siden av står en graf som er en rett linje gjennom origo, y = k · x. Under er tannhjulene med 57 og 59 tenner: 57 : 59 er omtrent 0,966", 600),
  sam: ["Et forhold sammenligner to mengder. Det kan utvides og forkortes som en brøk.", "Dele i et forhold: Legg sammen delene, finn én del, og gang opp.", "Målestokk 1 : 50 000 betyr at 1 cm er 50 000 cm = 500 m. Gang fra kart til virkelighet, og del den andre veien.", "Proporsjonale størrelser: y : x er det samme tallet hver gang, y = k · x, og grafen er en rett linje gjennom origo.", "I kassa sitter to hjul med 57 og 59 tenner, merket HAVN. De fire regnet det ut før dekselet ble åpnet."] }
])];
}
