/* Matte 5, kapittel 8 og 9: penger i regneark, og programmering. Figurene og hjelperne ligger i matte-5.js. */
{
const { fr, bl, M, FR, O, TX, G, R, P, C, svg, BR, TB, stang, linje, logg, rens, LAGET } = BOKER["matte-5"].hent();
const HV = "var(--kort)";
/* Kapittelbildet til regneark: PC, pengeskrin og vafler */
const kassa = () => { const B = 640, H = 330; const rad = (i, a, b, f = "#1d1a2f", bak = "") => `${bak ? `<rect x="121" y="${66 + i * 24}" width="278" height="24" fill="${bak}"/>` : ""}<path d="M92 ${66 + i * 24}H400" stroke="#b9c0cf" stroke-width="1.4"/>` + TX(106, 83 + i * 24, String(i + 1), { s: 12, f: "#5b6075" }) + TX(130, 84 + i * 24, a, { s: 15, a: "start", f }) + TX(390, 84 + i * 24, b, { s: 15, a: "end", f, v: 800 });
  const mynt = (x, y, r, f, t) => `<ellipse cx="${x}" cy="${y + 5}" rx="${r}" ry="${r * .55}" fill="#8d6b1c"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .55}" fill="${f}" stroke="#1d1a2f" stroke-width="2"/><text x="${x}" y="${y + 5}" font-size="${r * .75}" font-weight="800" text-anchor="middle" fill="#1d1a2f">${t}</text>`;
  const vaffel = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 6C-10 -14 -34 -8 -28 10C-26 20 -10 26 0 34C10 26 26 20 28 10C34 -8 10 -14 0 6z" fill="#e2a653" stroke="#1d1a2f" stroke-width="2.4" stroke-linejoin="round"/><path d="M-24 4L6 28M-18 -4L14 22M22 4L-6 28M18 -4L-14 22M-8 -2L22 14M8 -2L-22 14" stroke="#b67a2c" stroke-width="2"/></g>`;
  return svg(B, H, `<rect width="${B}" height="${H}" rx="12" fill="#cfe0ee"/><path d="M0 262H${B}V318a12 12 0 0 1 -12 12H12a12 12 0 0 1 -12 -12z" fill="#b98d60"/><path d="M0 262H${B}" stroke="#1d1a2f" stroke-width="2.4"/><rect x="74" y="22" width="344" height="226" rx="12" fill="#2b2f40" stroke="#1d1a2f" stroke-width="2.6"/><rect x="92" y="40" width="308" height="190" fill="#fff"/><rect x="92" y="40" width="308" height="26" fill="#dfe6ef"/>` + TX(230, 59, "A", { s: 14, f: "#5b6075" }) + TX(358, 59, "B", { s: 14, f: "#5b6075" }) + `<rect x="92" y="66" width="28" height="164" fill="#dfe6ef"/>` + rad(0, "Penger inn", "5600", "#1d6f3f") + rad(1, "Ballong", "1200") + rad(2, "Helium", "2400") + rad(3, "Kamera", "900") + rad(4, "Alt det andre", "1360") + rad(5, "Igjen", "−260", "#c22f1f", "#fde3df") + `<path d="M120 40V230M322 40V230" stroke="#b9c0cf" stroke-width="1.6"/><rect x="324" y="187" width="75" height="22" fill="none" stroke="#c22f1f" stroke-width="3"/><path d="M40 252H452l22 26H18z" fill="#8a8fa3" stroke="#1d1a2f" stroke-width="2.6" stroke-linejoin="round"/><path d="M70 259H424M64 266H430" stroke="#4a5068" stroke-width="4" stroke-dasharray="14 4"/>
  <g transform="translate(0 6)"><path d="M462 182L482 128H606L626 182z" fill="#c9402f" stroke="#1d1a2f" stroke-width="2.6" stroke-linejoin="round"/><path d="M476 174L492 136H596L612 174z" fill="#8c2a1f"/><rect x="462" y="182" width="164" height="68" rx="5" fill="#d8452f" stroke="#1d1a2f" stroke-width="2.6"/><rect x="532" y="204" width="24" height="22" rx="4" fill="#f2c94c" stroke="#1d1a2f" stroke-width="2.2"/><circle cx="544" cy="213" r="3" fill="#1d1a2f"/><path d="M544 214v7" stroke="#1d1a2f" stroke-width="2.4"/></g>` + mynt(506, 296, 20, "#f2c94c", "20") + mynt(552, 304, 17, "#f2c94c", "10") + mynt(594, 292, 15, "#d5dae3", "5") + `<ellipse cx="546" cy="76" rx="74" ry="20" fill="#fff" stroke="#1d1a2f" stroke-width="2.4"/>` + vaffel(520, 46) + vaffel(566, 44) + `<path d="M470 92H622" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/>`, "En bærbar PC med et regneark: penger inn 5600, ballong 1200, helium 2400, kamera 900, alt det andre 1360, igjen minus 260. Ved siden av står et pengeskrin, mynter og en tallerken med vafler.", 640); };
/* Kapittelbildet til programmering: datamaskinkortet med ledninger til kamera, radio og termometer */
const kortet = () => { const B = 640, H = 330, pin = (x, y, n) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * 13}" cy="${y}" r="3.6" fill="#f2c94c" stroke="#1d1a2f" stroke-width="1.2"/>`).join(""), led = (x, y, f) => `<circle cx="${x}" cy="${y}" r="6" fill="${f}" stroke="#1d1a2f" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="12" fill="${f}" opacity=".25"/>`, mono = (x, y, t, f = "#d7f5df", s = 16) => `<text x="${x}" y="${y}" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="${s}" font-weight="700" fill="${f}" xml:space="preserve">${t}</text>`;
  return svg(B, H, `<rect width="${B}" height="${H}" rx="12" fill="#e7dcc8"/><path d="M0 60H640M0 130H640M0 200H640M0 270H640M80 0V330M160 0V330M240 0V330M320 0V330M400 0V330M480 0V330M560 0V330" stroke="#d6c8ae" stroke-width="1.6"/>
  <path d="M356 118C410 60 420 40 470 52M356 160C420 150 430 170 484 168M356 204C410 250 430 262 480 262" fill="none" stroke="#1d1a2f" stroke-width="8" stroke-linecap="round"/><path d="M356 118C410 60 420 40 470 52" fill="none" stroke="#d8452f" stroke-width="4.6"/><path d="M356 160C420 150 430 170 484 168" fill="none" stroke="#2f7ad8" stroke-width="4.6"/><path d="M356 204C410 250 430 262 480 262" fill="none" stroke="#e9b820" stroke-width="4.6"/>
  <rect x="42" y="38" width="318" height="252" rx="14" fill="#2f7a4a" stroke="#1d1a2f" stroke-width="2.8"/><circle cx="60" cy="56" r="6" fill="#e7dcc8" stroke="#1d1a2f" stroke-width="2"/><circle cx="342" cy="56" r="6" fill="#e7dcc8" stroke="#1d1a2f" stroke-width="2"/><circle cx="60" cy="272" r="6" fill="#e7dcc8" stroke="#1d1a2f" stroke-width="2"/><circle cx="342" cy="272" r="6" fill="#e7dcc8" stroke="#1d1a2f" stroke-width="2"/><path d="M86 262V232H120M150 262V240H200V232M230 262V244H300V210M340 118H318V96M340 160H322M340 204H322" fill="none" stroke="#7fc295" stroke-width="2.4"/>${pin(86, 264, 18)}${pin(86, 50, 14)}
  <rect x="78" y="76" width="244" height="154" rx="8" fill="#14231a" stroke="#1d1a2f" stroke-width="2.6"/>` + mono(92, 102, "bilder = 0") + mono(92, 126, "for i in range(3):", "#ffd23f") + mono(92, 150, "    ta_bilde()") + mono(92, 174, "    bilder = bilder + 1") + mono(92, 206, "bilder: 3", "#7fe39a") + led(336, 78, "#ff5a4a") + led(336, 240, "#5fe07f") +
  `<g transform="translate(468 18)"><rect x="24" y="0" width="42" height="18" rx="4" fill="#3a3f55" stroke="#1d1a2f" stroke-width="2.4"/><rect width="122" height="78" rx="9" y="14" fill="#4a5068" stroke="#1d1a2f" stroke-width="2.6"/><circle cx="62" cy="54" r="29" fill="#2b2f40" stroke="#1d1a2f" stroke-width="2.6"/><circle cx="62" cy="54" r="16" fill="#8fc3f5" stroke="#1d1a2f" stroke-width="2"/><circle cx="56" cy="48" r="5" fill="#fff" opacity=".8"/></g>
  <g transform="translate(480 134)"><path d="M108 4V-22" stroke="#1d1a2f" stroke-width="3.4"/><circle cx="108" cy="-24" r="4.4" fill="#d8452f" stroke="#1d1a2f" stroke-width="1.6"/><rect width="122" height="64" rx="8" fill="#d8452f" stroke="#1d1a2f" stroke-width="2.6"/><path d="M14 18H56M14 30H56M14 42H56" stroke="#1d1a2f" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="32" r="15" fill="#f6f7fa" stroke="#1d1a2f" stroke-width="2.2"/><path d="M90 32L98 24" stroke="#1d1a2f" stroke-width="2.6"/></g>
  <g transform="translate(478 236)"><rect width="128" height="56" rx="8" fill="#f6f7fa" stroke="#1d1a2f" stroke-width="2.6"/><rect x="12" y="12" width="70" height="32" rx="4" fill="#cde6d2" stroke="#1d1a2f" stroke-width="2"/>${TX(47, 35, "−18", { s: 19, v: 800, f: "#1d1a2f" })}<path d="M102 12v18" stroke="#c22f1f" stroke-width="5" stroke-linecap="round"/><circle cx="102" cy="37" r="7" fill="#c22f1f" stroke="#1d1a2f" stroke-width="1.8"/></g>`, "Et grønt datamaskinkort med en liten skjerm. På skjermen står et kort program som tar bilder i en løkke, og nederst står det bilder: 3. Ledninger går til et kamera, en rød radiosender og et termometer som viser minus 18.", 640); };
/* Kode midt på siden */
const K = (l, o) => `<div style="display:flex;justify-content:center">${F.kode(l, o)}</div>`;
/* Flytdiagram for if og else */
const veivalg = (sp, ja, nei, { b = 460 } = {}) => svg(b, 196, P(`M${b / 2} 8V26`, "none", { w: 2.6 }) + P(`M${b / 2} 26L${b / 2 + 108} 66L${b / 2} 106L${b / 2 - 108} 66z`, "gul", { o: .5, w: 2.6 }) + TX(b / 2, 72, sp, { s: 17 }) + P(`M${b / 2 - 108} 66H76V128M70 120L76 130L82 120`, "none", { w: 2.6 }) + P(`M${b / 2 + 108} 66H${b - 76}V128M${b - 82} 120L${b - 76} 130L${b - 70} 120`, "none", { w: 2.6 }) + TX(98, 58, "sant", { s: 15, f: "gronn" }) + TX(b - 98, 58, "usant", { s: 15, f: "rod" }) + R(6, 132, 140, 40, "gronn", { o: .22, r: 6 }) + TX(76, 158, ja, { s: 15 }) + R(b - 146, 132, 140, 40, "rod", { o: .18, r: 6 }) + TX(b - 76, 158, nei, { s: 15 }), `Et veivalg: ${sp}. Er det sant, går du til ${ja}. Er det usant, går du til ${nei}.`, b);
/* Klossprogram: linjer med innrykk som fargede klosser */
const klosser = l => { const s = 34; let u = ""; l.forEach(([inn, t, f], i) => { u += R(6 + inn * 22, 6 + i * s, 236 - inn * 22, s, f, { o: .55, r: 5 }) + TX(18 + inn * 22, 28 + i * s, t, { s: 15, a: "start" }); if (inn) u += R(6, 6 + i * s, 22, s, "oransje", { o: .55, w: 0, k: "none" }) + F.linje(6, 6 + i * s, 6, 6 + (i + 1) * s, { b: 2 }); }); return svg(250, 12 + l.length * s, u, "Klosser under hverandre: " + l.map(q => q[1]).join(", "), 250); };
/* Sporet etter en robot som tegner. l: [[gå, snu til høyre], …] */
const spor = (l, { s = 1, b = 130, h = 120, x = 20, y = 100, a = 0, maks = 130, alt = "En figur tegnet av en robot" } = {}) => { let d = `M${x} ${y}`, X = x, Y = y, v = a; l.forEach(([g, t]) => { X += g * s * Math.cos(v * Math.PI / 180); Y -= g * s * Math.sin(v * Math.PI / 180); d += `L${rd(X)} ${rd(Y)}`; v += t; }); return svg(b, h, P(d, "none", { k: "bla", w: 3.4 }) + C(x, y, 5, "rod"), alt, maks); };

BOKER["matte-5"].mer = [...(BOKER["matte-5"].mer || []), () => rens([
/* ==================== 8 PENGER I REGNEARK ==================== */
{ navn: "Penger i regneark", f: kassa(),
  laer: ["Finne fram i et regneark og skrive formler", "La formlene gjøre jobben når tallene endrer seg", "Lage budsjett og regnskap, og finne ut om det går i pluss eller minus", "Planlegge sparing og sammenligne priser"],
  inn: [
    logg("Loggbok, 19 dager igjen", `Jeg er kasserer. Det betyr at jeg passer på pengeskrinet, og at jeg får skylda.

Da det var 60 dager igjen, lagde vi en plan for alt vi skulle tjene og bruke. Ifølge planen skulle vi ha 320 kr til overs. Vi hadde bestemt at de skulle gå til pizza.

I dag skrev jeg inn det vi *virkelig* har tjent og brukt. Nederst i regnearket sto det −260.

«Minus?» sa Idris. «Som på 4000 meter?» «Verre,» sa jeg.`, "Skrevet av Johanne"),
    `Hvor ble pengene av? For å finne det ut trenger du to ting: et regneark som regner riktig, og et budsjett å sammenligne med.`
  ],
  del: [
  { navn: "Regneark", ferd: ["m5-regneark"], km: "KM13271", antall: 1, inn: [
    `Et regneark er et ruteark som kan regne. Kolonnene har bokstaver, og radene har tall. Hver rute heter en **celle**, og adressen er bokstaven først og så tallet, akkurat som rutene på et sjakkbrett.`,
    { f: F.regneark([["Vare", "Antall", "Pris", "Sum"], ["Boller", "30", "10", ""], ["Vafler", "20", "25", ""], ["Saft", "30", "5", ""]], { merk: ["C3"] }), t: "Kakesalget. Cellen med grønn ramme er **C3**: kolonne C, rad 3. Der står det 25." },
    `### Formler

Hva fikk laget inn på boller? Du kunne regne 30 · 10 i hodet og skrive 300 i D2. Men da er det bare du som regner. Skriv heller en **formel**. En formel begynner alltid med **=**, og i stedet for tallene skriver du *adressene*:

**=B2∗C2**

Det betyr: «Ta det som står i B2, og gang det med det som står i C2.» I et regneark skriver du stjerne (∗) for gange og skråstrek (/) for dele. Cellen viser svaret, 300. Formelen ligger gjemt bak.`,
    { rad: [{ f: F.regneark([["Vare", "Antall", "Pris", "Sum"], ["Boller", "30", "10", "=B2∗C2"], ["Vafler", "20", "25", "=B3∗C3"], ["Saft", "30", "5", "=B4∗C4"]]), t: "Dette skriver du …" }, { f: F.regneark([["Vare", "Antall", "Pris", "Sum"], ["Boller", "30", "10", "300"], ["Vafler", "20", "25", "500"], ["Saft", "30", "5", "150"]]), t: "… og dette ser du." }] },
    { tenk: "Hvorfor skal vi skrive =B2∗C2 og ikke =30∗10? Svaret blir jo det samme.", svar: "Det blir det samme *i dag*. Men finner du ut at det ble solgt 32 boller, retter du bare tallet i B2. Da regner =B2∗C2 ut den nye summen med en gang. =30∗10 er 300 uansett, og da lyver regnearket." },
    { feil: "I D2 står det «B2∗C2», og ikke 300.", rett: "Likhetstegnet mangler. Uten **=** tror regnearket at du skriver vanlig tekst, som «Boller». Skriv **=B2∗C2**." },
    `### Legge sammen mange på en gang

Hva fikk laget inn i alt? =D2+D3+D4 virker, men tenk om det var 200 varer. Da bruker du **SUMMER**:

**=SUMMER(D2:D4)**

Kolonet betyr «til og med». Den tar altså alle cellene fra D2 til og med D4.`,
    { eks: "Hva viser D5 når det står =SUMMER(D2:D4) der?", f: F.regneark([["Vare", "Antall", "Pris", "Sum"], ["Boller", "30", "10", "300"], ["Vafler", "20", "25", "500"], ["Saft", "30", "5", "150"], ["I alt", "", "", ""]], { merk: ["D2", "D3", "D4"] }), los: ["Cellene fra D2 til D4 har grønn ramme: 300, 500 og 150.", "300 + 500 + 150 = **950**", "Endrer du antallet vafler til 22, blir D3 550 og D5 1000, uten at du rører formlene."] },
    `### Kopier nedover

Du trenger ikke skrive =B3∗C3 og =B4∗C4 selv. Skriv den første formelen, og kopier den nedover. Regnearket flytter adressene ett hakk for hver rad: B2 blir B3, B3 blir B4. Den tenker «de to til venstre for meg».`,
    { eks: "I E2 står det =C2−D2. Du kopierer den ned til E5. Hva står det der?", los: ["E5 er tre rader lenger ned enn E2.", "Da flytter begge adressene seg tre rader: C2 blir C5, og D2 blir D5.", "**=C5−D5**"] },
    { eks: "Fire venner kjøper mat til en tur. Alt skal deles likt. Lag en formel for hva hver skal betale.", f: F.regneark([["Mat", "Kroner"], ["Pølser", "96"], ["Brød", "44"], ["Druer", "60"], ["I alt", ""], ["Hver", ""]], { merk: ["B5", "B6"] }), los: ["B5 skal ha summen: **=SUMMER(B2:B4)**. Den viser 200.", "B6 skal dele den på 4: **=B5/4**. Den viser 50.", "Kjøper de is også, trenger de bare en ny rad *mellom* 2 og 4. Da utvider summen seg."] },
    { visste: "Det første regnearket til hjemmedatamaskiner het VisiCalc og kom i 1979. Ideen fikk studenten Dan Bricklin da han så en lærer skrive en stor tabell med tall på tavla. Hver gang ett tall var galt, måtte læreren viske ut og regne alt under på nytt. Bricklin tenkte: Hva om tavla kunne gjøre det selv?" },
    { gjor: `Dere trenger minst seks personer, eller seks stoler med lapper på. Hver person er en celle.

1. Tre av dere holder hvert sitt tall: A1, A2 og A3.
2. Tre andre er formler. B1 er =A1∗2. B2 er =A2+A3. B3 er =SUMMER(A1:A3). De regner ut svaret sitt og holder det opp.
3. En leder roper: «A2 er nå 9!» Bare A2 bytter lapp. Hvilke formler må regne på nytt? Hvem kan stå stille?

Bytt roller, og lag nye formler. Klarer dere en formel som bruker svaret til en *annen* formel?`, navn: "Levende regneark" }
  ], oppg: [
    O(1, "Se på regnearket. a) Hva står i B3? b) Hvilken adresse har tallet 45? c) Hva blir =B2+B3?", "a) 60 b) B4 c) 140", { f: F.regneark([["Hva", "Kroner"], ["Bøker", "80"], ["Kino", "60"], ["Is", "45"]]) }),
    O(1, "Hva er galt? a) B2+B3 b) =2B+3B c) =B2·B3", "a) Mangler = b) Bokstaven skal stå først: =B2+B3 c) Gangetegnet skal være ∗"),
    O(2, "I B2 står det 12, og i C2 står det 5. Hva viser cellen? a) =B2+C2 b) =B2∗C2 c) =B2−C2 d) =B2/2 e) =B2+C2∗2", "a) 17 b) 60 c) 7 d) 6 e) 22, for ganging kommer først også i regneark"),
    O(2, "I A1 til A5 står tallene 4, 8, 1, 7 og 10. Hva viser cellen? a) =SUMMER(A1:A5) b) =SUMMER(A2:A4) c) =A5−A1", "a) 30 b) 16 c) 6"),
    O(3, "Skriv formlene som mangler i D2, D3 og D4. Hva viser de?", "D2: =B2∗C2, som viser 72. D3: =B3∗C3, som viser 75. D4: =SUMMER(D2:D3), som viser 147.", { f: F.regneark([["Vare", "Antall", "Pris", "Sum"], ["Blyant", "6", "12", "?"], ["Viskelær", "5", "15", "?"], ["I alt", "", "", "?"]]) }),
    O(4, "Finn feilen. Marte vil finne summen av B2, B3, B4 og B5, og skriver =SUMMER(B2:B4). Hvilken celle mangler? Rett formelen.", "B5 mangler. Riktig: =SUMMER(B2:B5)"),
    O(4, "I D2 står det =B2∗C2. Du kopierer den til D7. a) Hvilken formel står i D7? b) I D8 vil du ha summen av alt i D2 til D7. Hva skriver du?", "a) =B7∗C7 b) =SUMMER(D2:D7)"),
    O(5, "Lag et regneark, på ark eller PC, til denne oppgaven: En klasse selger lodd til 20 kr og kaffe til 15 kr. Premiene koster 400 kr. Regnearket skal vise hva klassen sitter igjen med når du skriver inn hvor mange lodd og kaffekopper som er solgt. Test med 50 lodd og 30 kopper.", "For eksempel B1 = antall lodd, B2 = antall kopper, B3 = premier, og i B4: =B1∗20+B2∗15−B3. Med 50 og 30: 1000 + 450 − 400 = 1050 kr.")
  ] },

  { navn: "Budsjett og regnskap", ferd: ["m5-budsjett"], km: "KM13271", antall: 1, inn: [
    `**Inntekt** er penger som kommer inn. **Utgift** er penger som går ut. Et **budsjett** er en *plan* for begge deler, laget før du bruker pengene. Dette budsjettet lagde laget da det var 60 dager igjen:`,
    { f: F.regneark([["Inn", "Kroner", "Ut", "Kroner"], ["Støtte", "3000", "Ballong", "1200"], ["Kakesalg", "1200", "Helium", "2400"], ["Loppemarked", "1800", "Kamera", "900"], ["", "", "Radiosender", "800"], ["", "", "Fallskjermstoff", "300"], ["", "", "Isopor", "80"], ["Sum", "6000", "Sum", "5680"]], { merk: ["B8", "D8"] }), t: "I B8 står det =SUMMER(B2:B7), og i D8 står det =SUMMER(D2:D7)." },
    `Er inntektene større enn utgiftene, blir det **overskudd**. Er de mindre, blir det **underskudd**, og da må noe gjøres. Regnestykket er alltid det samme: **inntekter − utgifter**.

6000 − 5680 = 320. Overskudd på 320 kr. Så langt alt vel.`,
    { regel: `**Budsjett:** planen. Lages *før*.

**Regnskap:** det som virkelig skjedde. Skrives *underveis og etterpå*.

Du trenger begge. Budsjettet alene er en drøm, og regnskapet alene forteller ikke hva som gikk galt.`, navn: "To lister" },
    { eks: "Sammenlign budsjettet og regnskapet. Hvor ble pengene av?", f: F.tabell([["", "Budsjett", "Regnskap", "Forskjell"], ["Støtte", "3000", "3000", "0"], ["Kakesalg", "1200", "950", "−250"], ["Loppemarked", "1800", "1650", "−150"], ["Penger inn", "6000", "5600", "−400"], ["Radiosender", "800", "860", "60 mer"], ["Tape og snor", "0", "120", "120 mer"], ["Alt annet", "4880", "4880", "0"], ["Penger ut", "5680", "5860", "180 mer"]]), los: ["Inn: 950 er 250 kr mindre enn planlagt, og 1650 er 150 mindre. Til sammen mangler det 400 kr.", "Ut: Frakten på radiosenderen var glemt (60 kr), og ingen hadde tenkt på tape og snor (120 kr). Det er 180 kr mer enn planlagt.", "Fra pluss 320: 320 − 400 − 180 = **−260**. Det stemmer med regnearket: 5600 − 5860 = −260.", "Det var ikke én stor feil. Det var fire små."] },
    { feil: "«Det er bare 35 kr. Det merkes ikke.»", rett: "En gang merkes det ikke. Men 35 kr **hver uke** er 35 · 4 = 140 kr på fire uker, og 35 · 52 = 1820 kr på et år. Små utgifter som gjentar seg, må med i budsjettet." },
    `### Spare til noe

Når du vet hva du får inn og bruker, vet du også hva du kan legge av. Da blir sparing et delestykke.`,
    { eks: "Benedikte får 100 kr i uka og bruker 60 kr. Hun vil ha en sykkelcomputer til 280 kr. Hvor lang tid tar det?", f: linje({ fra: 0, til: 7, n: 1, hopp: Array.from({ length: 7 }, (_, i) => [i, i + 1, "40", "gronn"]), heltall: v => v * 40, alt: "En linje fra 0 til 280 med sju like hopp på 40" }), los: ["Hver uke er det 100 − 60 = 40 kr igjen.", "280 : 40 = **7 uker**", "Må hun ha den om 5 uker, trenger hun 280 : 5 = 56 kr i uka. Da kan hun bare bruke 44."] },
    `### Hva er billigst?

«Fire for tre!» «Kjempepakke!» Butikken vil gjerne at du skal føle at det er billig. Regn heller ut hva **én** koster.`,
    { eks: "Batterier: 6 stk. for 90 kr, eller 4 stk. for 64 kr. Hva lønner seg?", los: ["90 : 6 = 15 kr per batteri.", "64 : 4 = 16 kr per batteri.", "Pakka med **6** er billigst per stykk.", "Men trenger du bare 4, betaler du 90 kr i stedet for 64. Det billigste er ikke alltid det du trenger."] },
    { snakk: "To søsken får 500 kr hver av en slektning. Den ene bruker alt samme dag på noe hen har ønsket seg lenge. Den andre setter alt på konto. Er det ene riktigere enn det andre? Hva ville du trengt å vite om dem før du svarte?" },
    { gjor: `Klassen (eller familien, eller vennegjengen) skal på en dagstur. Dere har **2000 kr**, og dere er **10 personer**. Alle skal ha transport, mat og minst én aktivitet.

1. Finn ekte priser. Skriv ned hvor dere fant dem.
2. Lag budsjettet i et regneark, med formler for summene.
3. Sett av en post som heter «uforutsett». Hvor stor bør den være?
4. Bytt budsjett med en annen gruppe. Let etter noe de har glemt.

Lag til slutt to oppgaver til regnearket deres, og la noen andre løse dem. For eksempel: «Hva skjer hvis det blir to personer til?»`, navn: "Dagsturen" },
    { tenk: "**Sjekkpunkt 8.** Laget mangler 260 kr. De vil holde kinokveld i gymsalen på skolen. Popkorn og plakater koster 100 kr, og billetten koster 20 kr. a) Lag et uttrykk for hva de sitter igjen med når x personer kommer. b) Hvor mange må komme for at laget skal gå akkurat i null? c) Det kom 43. Hva er det nå plass til i budsjettet?", svar: "a) 20x − 100 b) 20x − 100 = 260, 20x = 360, x = 18 personer. c) 20 · 43 − 100 = 760 kr. 760 − 260 = 500 kr i overskudd. Det blir pizza likevel." }
  ], oppg: [
    O(1, "Overskudd eller underskudd, og hvor mye? a) inn 450 kr, ut 380 kr b) inn 1200 kr, ut 1350 kr c) inn 95 kr, ut 95 kr", "a) overskudd 70 kr b) underskudd 150 kr c) ingen av delene, det går i null"),
    O(1, "Inntekt eller utgift? a) betaling for å klippe plenen b) busskort c) leie av ski d) penger for flasker du panter", "Inntekt: a, d. Utgift: b, c."),
    O(2, "Hvor mange uker må du spare? a) 360 kr med 40 kr i uka b) 500 kr med 60 kr i uka c) 900 kr når du har 300 og sparer 50 kr i uka", "a) 9 b) 500 : 60 = 8 rest 20, så 9 uker c) 600 : 50 = 12"),
    O(3, "Hva er billigst per stykk? a) 5 tennisballer for 140 kr eller 3 for 90 kr b) 12 egg for 48 kr eller 18 egg for 63 kr", "a) 28 kr mot 30 kr: 5 er billigst b) 4 kr mot 3,50 kr: 18 er billigst"),
    O(3, "Se på regnearket. a) Hva skal stå i B6 for å vise det som er igjen, uansett tall? b) Hva viser den? c) Kinobilletten går opp til 140 kr. Hva viser B6 da?", "a) =B2−SUMMER(B3:B5) b) 400 − 325 = 75 c) 65", { f: F.regneark([["", "Kroner"], ["Penger inn", "400"], ["Buss", "80"], ["Kino", "130"], ["Gave", "115"], ["Igjen", "?"]], { merk: ["B6"] }) }),
    O(4, "Budsjettet for en bursdag var 800 kr. Regnskapet ble: mat 420 kr, pynt 95 kr, kake 180 kr og bowling 160 kr. a) Hvor mye ble brukt i alt? b) Hvor mye over eller under budsjettet er det? c) Hvilken ene utgift kunne vært kuttet for å holde budsjettet? Finn alle mulighetene.", "a) 855 kr b) 55 kr over c) Alle fire er større enn 55 kr, så det holder å kutte en hvilken som helst av dem. Å kutte pynten er det som gir minst igjen: 40 kr."),
    O(4, "Finn feilen. «Jeg tjente 300 kr og brukte 340 kr. Da har jeg 40 kr i overskudd.»", "Det er brukt mer enn det som kom inn: 300 − 340 = −40. Det er underskudd på 40 kr."),
    O(5, "Lag et budsjett for én måned for en person på 15 år som du finner på. Den skal ha minst to inntekter og fem utgifter, og sette av 20 % til sparing. Skriv en formel for det som er igjen til slutt.", "Forskjellige svar. Sjekk at sparingen er en femdel av inntektene, og at formelen er inntekter minus summen av utgifter og sparing.", { linjer: 6 })
  ] }
  ],
  sam: [
    "En **celle** har en adresse, som B3: kolonne B, rad 3.",
    "En **formel** starter med =. Bruk adresser, ikke tall, så regner arket på nytt når noe endres.",
    "∗ er gange, / er dele, og **=SUMMER(B2:B6)** legger sammen fra B2 til og med B6.",
    "**Budsjett** er planen. **Regnskap** er det som virkelig skjedde.",
    "Inntekter − utgifter: Pluss er **overskudd**, minus er **underskudd**.",
    "Sparing: Del beløpet på det du legger av hver uke. Priser: Regn ut hva én koster."
  ] },
/* ==================== 9 PROGRAMMERING ==================== */
{ navn: "Programmering", f: kortet(),
  laer: ["Lese og skrive korte programmer med variabler og løkker", "La programmet velge med vilkår: hvis og ellers", "Følge et program for hånd i en tabell", "Lage egne algoritmer, og finne og rette feil"],
  inn: [
    logg("Loggbok, 12 dager igjen", `Idris har skrevet programmet som skal styre alt under turen. Det skal ta et bilde hvert femte minutt, måle temperaturen og sende posisjonen til oss.

I går kveld la vi hele boksen i fryseren og startet programmet. I morges var det tatt tre bilder. *Tre.* Alle var av den samme pakka med fiskepinner.

Vi trodde kameraet var ødelagt. Idris så på koden i omtrent ti sekunder. «Det gjorde akkurat det jeg sa,» sa Idris. «Jeg sa bare feil ting.»`, "Skrevet av Johanne. Se skjermen på bildet over."),
    `En datamaskin er veldig rask, veldig nøyaktig og helt uten sunn fornuft. Den gjør det som står, og ikke det du mente. I dette kapitlet er koden skrevet i språket **Python**. Den kan kjøres på en PC, men du kan også være datamaskinen selv, med blyant og papir. Det er slik du lærer det best.`
  ],
  del: [
  { navn: "Variabler og løkker", ferd: ["m5-kode"], km: "KM13272", antall: 1, inn: [
    `Et **program** er en oppskrift som datamaskinen følger linje for linje, ovenfra og ned. **print** betyr «skriv ut».`,
    { rad: [{ f: F.kode(["hoyde = 300", "print(hoyde)"], { ut: "300" }), t: "Programmet, og det som skrives ut." }, { f: svg(200, 120, R(50, 46, 100, 62, "gul", { o: .5, r: 6, w: 2.6 }) + P("M50 46L36 30M150 46L164 30", "none", { w: 2.6 }) + R(66, 14, 68, 28, HV, { r: 4 }) + TX(100, 34, "300", { s: 17 }) + P("M100 42V56M95 51L100 58L105 51", "none", { k: "bla", w: 2.4 }) + TX(100, 86, "hoyde", { s: 18 }), "En åpen boks merket hoyde. En lapp med tallet 300 legges ned i den.", 200), t: "Variabelen er en boks med navn på." }] },
    `**hoyde** er en **variabel**, akkurat som x og t i kapittel 6. Den er en boks der programmet gjemmer et tall. (Vi skriver «hoyde» uten ø, for noen programmer roter til æ, ø og å.)

Likhetstegnet betyr noe annet her enn i matte. I matte sier det at to ting er like. I et program er det en **beskjed**: «Legg dette i boksen.» Derfor er det helt lov å skrive noe som ville vært tull i en likning:`,
    { f: K(["hoyde = 300", "hoyde = hoyde + 200", "print(hoyde)"], { ut: "500", gul: 1 }), t: "Den gule linja: «Ta det som ligger i boksen, legg til 200, og legg svaret tilbake.»" },
    { feil: "«a = 5, så b = a, så a = 9. Da er b også 9.»", rett: "b fikk det som lå i a *akkurat da*: 5. Når a får noe nytt senere, vet ikke b om det. b er fortsatt **5**. Les alltid ovenfra og ned, én linje om gangen." },
    `### Løkker

Ballongen stiger 300 meter hvert minutt. Skulle vi skrevet hoyde = hoyde + 300 hundre ganger? Nei. Vi bruker en **løkke**:`,
    { rad: [{ f: F.kode(["hoyde = 0", "for i in range(4):", "    hoyde = hoyde + 300", "print(hoyde)"], { ut: "1200" }), t: "Python" }, { f: klosser([[0, "sett hoyde til 0", "bla"], [0, "gjenta 4 ganger", "oransje"], [1, "endre hoyde med 300", "bla"], [0, "skriv hoyde", "lilla"]]), t: "Det samme med klosser" }] },
    `**for i in range(4):** betyr «gjør dette 4 ganger». Hva er «dette»? Det er linjene som er **rykket inn**. Innrykket gjør samme jobb som gapet i gjenta-klossen. Den siste linja er ikke rykket inn, så den kjøres bare én gang, når løkka er ferdig.`,
    { eks: "Vær datamaskinen: Hva skriver programmet ut?", f: K(["poeng = 10", "for i in range(3):", "    poeng = poeng * 2", "    print(poeng)", "print(\"Ferdig\")"]), los: ["Lag en tabell med én rad for hver runde. Start: poeng er 10.", "Runde 1: 10 · 2 = 20, skriv 20. Runde 2: 40, skriv 40. Runde 3: 80, skriv 80.", "print(poeng) er rykket inn, så den skrives **hver** runde. \"Ferdig\" kommer til slutt.", "Det skrives ut: **20, 40, 80, Ferdig**"] },
    { regel: "Lag en **sporingstabell** når du står fast: én kolonne for hver variabel og én rad for hver runde. Skriv inn det som ligger i boksene *etter* hver runde.", navn: "Følg med på papir", f: F.tabell([["runde", "poeng", "skrives ut"], ["start", "10", ""], ["1", "20", "20"], ["2", "40", "40"], ["3", "80", "80"]]) },
    `### Hva er i?

Bokstaven *i* er også en variabel. Den teller rundene for deg. Men datamaskiner begynner å telle på **0**. Med range(4) er i først 0, så 1, 2 og 3. Det er fire runder, men tallet 4 kommer aldri.`,
    { eks: "Hva skrives ut?", f: K(["for i in range(5):", "    print(i * 300)"]), los: ["i er 0, 1, 2, 3 og 4.", "0 · 300 = 0. 1 · 300 = 300. Og så videre.", "**0, 300, 600, 900, 1200**. Det er høyden ved start og etter hvert av de fire første minuttene."] },
    { tenk: "Se på programmet på bildet først i kapitlet. Hvorfor ble det bare tre bilder? Idris hadde skrevet det slik med vilje, en uke tidligere. Hva tror du grunnen var?", svar: "Det står range(3), så løkka går bare tre ganger. Da Idris testet kameraet første gang, var tre bilder nok. Så ble det glemt. Det er en av de vanligste feilene som finnes, også hos voksne som programmerer." },
    { gjor: `Dere trenger tre kopper, lapper og en blyant.

1. Skriv **a**, **b** og **sum** på hver sin kopp. Det er variablene.
2. En leser et program høyt, linje for linje. En annen er datamaskinen: skriver tall på lapper og legger dem i koppene. Når en kopp får et nytt tall, kastes det gamle.
3. Begynn med dette: a = 4, b = 6, sum = a + b, a = b, b = sum, sum = a + b. Hva ligger i hver kopp til slutt? (Det skal bli 6, 10 og 16.)

Lag programmer til hverandre. Klarer dere å bytte om på tallene i a og b? Det er vanskeligere enn det høres ut som. Tips: Dere trenger en tom kopp til.`, navn: "Kopper med navn" }
  ], oppg: [
    O(1, "Hva skrives ut?", "17", { f: F.kode(["epler = 12", "epler = epler + 8", "epler = epler - 3", "print(epler)"]) }),
    O(1, "Hvor mange ganger skrives ordene ut? a) Hei b) Ha det", "a) 5 b) 1", { f: F.kode(["for i in range(5):", "    print(\"Hei\")", "print(\"Ha det\")"]) }),
    O(2, "Lag en sporingstabell. Hva skrives ut?", "Tabellen: 50, 43, 36, 29, 22. Bare det siste skrives ut: 22.", { f: F.kode(["penger = 50", "for i in range(4):", "    penger = penger - 7", "print(penger)"]) }),
    O(2, "Hva ligger i a og b til slutt? Programmet er: a = 3, b = 10, a = a + b, b = a − 5.", "a = 13 og b = 8"),
    O(3, "Skriv et program som starter på 6000 og trekker fra 300 ti ganger, og så skriver ut svaret. Hva skrives ut?", "3000. For eksempel: hoyde = 6000, for i in range(10):, (rykk inn) hoyde = hoyde - 300, print(hoyde)", { linjer: 4 }),
    O(3, "Hvilket tall skal stå i range( ) for at programmet skal skrive ut 100?", "8. Fra 20 til 100 er det 80, og 80 : 10 = 8.", { f: F.kode(["sum = 20", "for i in range(?):", "    sum = sum + 10", "print(sum)"]) }),
    O(4, "De to programmene er nesten like. Hva skriver hvert av dem ut?", "A: 5, 10, 15. B: bare 15. I B er print ikke rykket inn, så den kjøres én gang etter løkka.", { f: `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><div style="flex:1 1 170px"><div><b>A</b></div>${F.kode(["n = 0", "for i in range(3):", "    n = n + 5", "    print(n)"])}</div><div style="flex:1 1 170px"><div><b>B</b></div>${F.kode(["n = 0", "for i in range(3):", "    n = n + 5", "print(n)"])}</div></div>` }),
    O(5, "Hva skriver dette programmet ut? Hva har det egentlig regnet ut?", "10. i er 0, 1, 2, 3 og 4, og programmet har lagt dem sammen: 0 + 1 + 2 + 3 + 4 = 10.", { f: F.kode(["sum = 0", "for i in range(5):", "    sum = sum + i", "print(sum)"]) })
  ] },

  { navn: "Hvis og ellers", ferd: ["m5-kode-vilkar"], km: "KM13272", antall: 1, inn: [
    `Batteriene må ikke bli for kalde, så Tuva har lagt en liten varmepute i boksen. Men den kan ikke stå på hele tiden, for da er strømmen brukt opp. Programmet må **velge**: Er det kaldere enn 0 grader i boksen? Da på. Ellers av.`,
    { f: veivalg("temp < 0", "varme på", "varme av") },
    `«temp < 0» er et **vilkår**. Et vilkår er enten **sant** eller **usant**, aldri litt av begge. I Python heter det **if** (hvis) og **else** (ellers):`,
    { f: K(["temp = -6", "if temp < 0:", "    print(\"varme på\")", "else:", "    print(\"varme av\")"], { ut: "varme på" }), t: "−6 < 0 er sant, så linja under if kjøres. Linja under else hoppes over." },
    `Bare **én** av de to blir kjørt. Aldri begge, og aldri ingen. Legg merke til kolonet og innrykket. Det er som i løkkene: Det som er rykket inn, hører til.

### Tegnene`,
    { tab: [["Tegn", "Betyr", "Når tall = 20", ""], ["tall > 20", "større enn", "usant", "20 er ikke større enn seg selv"], ["tall >= 20", "større enn eller lik", "sant", "akkurat 20 er nok"], ["tall < 25", "mindre enn", "sant", ""], ["tall <= 19", "mindre enn eller lik", "usant", ""], ["tall == 20", "er lik", "sant", "to likhetstegn"], ["tall != 20", "er ikke lik", "usant", ""]], t: "Ett likhetstegn (=) legger noe i en boks. To (==) spør om det er likt." },
    { feil: "Regelen er: «Du må være **minst** 12 år.» Programmet: if alder > 12:", rett: "Den som er akkurat 12, slipper ikke inn, for 12 > 12 er usant. «Minst 12» betyr 12 eller mer: **alder >= 12**. Test alltid på *grensa*: Hva skjer med 11, 12 og 13?", f: F.tabell([["alder", "alder > 12", "alder >= 12"], ["11", "nei", "nei"], ["12", "nei", "ja"], ["13", "ja", "ja"]]) },
    { eks: "Skriv et program som bestemmer prisen på badebilletten: Under 16 år koster det 60 kr, ellers 110 kr.", f: K(["alder = 16", "if alder < 16:", "    pris = 60", "else:", "    pris = 110", "print(pris)"], { ut: "110" }), los: ["Hva skal programmet velge ut fra? Alderen. Det blir variabelen.", "Hva er vilkåret? «Under 16» er alder < 16.", "Hva skal skje når det er sant? pris = 60. Ellers: pris = 110.", "Test grensa: En på 16 er ikke under 16, så det blir 110. Riktig."] },
    `### To vilkår på en gang

Ballongen kan bare slippes når vinden er svak **og** sikten er god. Er bare én av delene i orden, må laget vente.

- Med **and** (og) må **begge** være sanne.
- Med **or** (eller) holder det at **minst én** er sann.`,
    { eks: "Vinden er 4 meter i sekundet, og sikten er 3 kilometer. Kan laget slippe ballongen?", f: K(["vind = 4", "sikt = 3", "if vind < 6 and sikt > 8:", "    print(\"Klar!\")", "else:", "    print(\"Vent\")"]), los: ["vind < 6: 4 < 6 er **sant**.", "sikt > 8: 3 > 8 er **usant**.", "Med and må begge være sanne. Det er de ikke, så programmet skriver **Vent**.", "Hadde det stått or, ville det skrevet Klar! Ett lite ord kan være forskjellen på en god og en dårlig dag."] },
    `### Valg inne i en løkke

Det er når du setter sammen løkker og valg at programmer blir nyttige. Her teller vi hvor mange av tallene fra 0 til 9 som er større enn 6:`,
    { rad: [{ f: F.kode(["antall = 0", "for i in range(10):", "    if i > 6:", "        antall = antall + 1", "print(antall)"], { ut: "3" }), t: "To innrykk: Den siste linja hører til if, som hører til løkka." }, { f: F.tabell([["i", "i > 6", "antall"], ["0 til 6", "usant", "0"], ["7", "sant", "1"], ["8", "sant", "2"], ["9", "sant", "3"]]), t: "Sporingen" }] },
    { visste: "At noe er enten sant eller usant, er kjernen i alle datamaskiner. Inni er det milliarder av små brytere som enten er av (0) eller på (1). Regler for å regne med sant og usant ble laget av engelskmannen George Boole i 1840- og 1850-årene, nesten hundre år før de første datamaskinene. Derfor heter sant og usant fortsatt *boolske* verdier." },
    { gjor: `Tenk på et tall fra 1 til 100. En annen skal finne det ved å stille spørsmål som er vilkår: «Er tallet > 50?» Du svarer bare «sant» eller «usant».

Tell hvor mange spørsmål det tar. Bytt.

Det finnes en framgangsmåte som *alltid* klarer det på høyst 7 spørsmål. Klarer dere å finne den? Skriv den ned som en algoritme med hvis og ellers.`, navn: "Sant eller usant" },
    { tenk: "Hva er forskjellen på disse to vilkårene, når alder er 10? A: alder > 8 and alder < 12. B: alder > 8 or alder < 12. Finnes det noe tall som gjør B usant?", svar: "Begge er sanne for 10. A er bare sant for tallene mellom 8 og 12. B er sant for *alle* tall, for et tall som ikke er over 8, er i hvert fall under 12. Et vilkår som alltid er sant, er ubrukelig." }
  ], oppg: [
    O(1, "Sant eller usant når temp = −5? a) temp < 0 b) temp > −3 c) temp == 5 d) temp <= −5", "a) sant b) usant c) usant d) sant"),
    O(1, "Hva skrives ut når poeng er dette? a) 30 b) 12 c) 25", "a) Neste nivå b) Prøv igjen c) Prøv igjen, for 25 er ikke større enn 25", { f: F.kode(["if poeng > 25:", "    print(\"Neste nivå\")", "else:", "    print(\"Prøv igjen\")"]) }),
    O(2, "Skriv vilkåret. a) Du må være høyere enn 120 cm. b) Du må ha minst 50 kr. c) Det kan være høyst 30 i bussen. d) Koden må være 4712.", "a) hoyde > 120 b) penger >= 50 c) antall <= 30 d) kode == 4712"),
    O(3, "Skriv et program som bruker variabelen klokke (0 til 23) og skriver «God natt» når den er 21 eller mer, og «God dag» ellers. Hvilke tre tall ville du testet med?", "if klokke >= 21: print(\"God natt\") else: print(\"God dag\"). Test 20, 21 og 22. (Programmet sier også «God dag» klokka 3 om natta. Kan du rette det?)", { linjer: 4 }),
    O(3, "Sant eller usant når a = 7 og b = 2? a) a > 5 and b > 5 b) a > 5 or b > 5 c) a > 5 and b < 5 d) a + b == 9", "a) usant b) sant c) sant d) sant"),
    O(4, "Programmet skal skrive «Gevinst» når et terningkast er 1 eller 6. Finn feilen.", "En terning kan ikke vise 1 og 6 samtidig, så vilkåret er alltid usant. Det skal stå or i stedet for and.", { f: F.kode(["if kast == 1 and kast == 6:", "    print(\"Gevinst\")"]) }),
    O(4, "Hva skrives ut? Lag en sporingstabell først.", "0, 1, 2, Stor, Stor", { f: F.kode(["for i in range(5):", "    if i < 3:", "        print(i)", "    else:", "        print(\"Stor\")"]) }),
    O(5, "Skriv et program som teller hvor mange av tallene 0, 1, 2 … 20 som er større enn 5 *og* mindre enn 15. Hvor mange er det?", "9 (6 til og med 14). For eksempel: antall = 0, for i in range(21):, if i > 5 and i < 15:, antall = antall + 1, print(antall)", { linjer: 5 })
  ] },

  { navn: "Lag, test og rett", ferd: ["m5-kode-bygg"], km: "KM13272", antall: 1, inn: [
    `En **algoritme** er en framgangsmåte med steg i en bestemt rekkefølge. Du kan mange fra før: å stille opp et gangestykke er en, og å bake vafler er en annen. Rekkefølgen betyr noe:`,
    { tab: [["Algoritme", "Start med 5"], ["gang med 2, og legg så til 3", "10 → **13**"], ["legg til 3, og gang så med 2", "8 → **16**"]] },
    `Et program er en algoritme skrevet så nøyaktig at en maskin kan følge den. Når du skal lage et, er dette en god måte å jobbe på:`,
    { regel: `1. **Hva skal det gjøre?** Si det med vanlige ord. Lag et eksempel der du vet svaret.
2. **Hva må det huske?** Det blir variablene. Hva starter de på?
3. **Hva skal gjentas?** Det blir løkka. **Hva skal velges?** Det blir if.
4. **Test** med eksempelet ditt, og med noe på grensa.`, navn: "Fra idé til program" },
    `### Når du ikke vet hvor mange ganger

Med *for* må du vite antall runder. Men hva med «helt til vi er framme»? Da bruker vi **while**, som betyr «så lenge». Løkka går så lenge vilkåret er sant.`,
    { eks: "Du sparer 30 kr i uka. Hvor mange uker tar det å få minst 100 kr?", f: `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:flex-start"><div style="flex:1 1 230px">${F.kode(["penger = 0", "uker = 0", "while penger < 100:", "    penger = penger + 30", "    uker = uker + 1", "print(uker)"], { ut: "4" })}</div><div style="flex:1 1 200px">${F.tabell([["uker", "penger", "penger < 100"], ["0", "0", "sant"], ["1", "30", "sant"], ["2", "60", "sant"], ["3", "90", "sant"], ["4", "120", "usant: stopp"]])}</div></div>`, los: ["Hva må huskes? Pengene og ukene. Begge starter på 0.", "Så lenge det er mindre enn 100, går det en uke til.", "Etter 3 uker er det 90. Det er fortsatt mindre enn 100. Etter 4 er det 120, og løkka stopper.", "**4 uker**"] },
    { feil: "En løkke som aldri stopper: while hoyde < 1000: med bare print(hoyde) inni.", rett: "Ingenting inne i løkka endrer hoyde, så vilkåret er sant for alltid. Datamaskinen skriver 0, 0, 0, 0 … til noen drar ut støpselet. Noe **inne i** løkka må gjøre at vilkåret til slutt blir usant, for eksempel hoyde = hoyde + 300." },
    `### Tegn med en robot

Et eksempel der du *ser* om programmet er riktig: En robot med en tusj under magen kan gå og snu seg.`,
    { rad: [{ f: spor([[70, 90], [70, 90], [70, 90], [70, 90]], { alt: "Et kvadrat" }), t: "gjenta 4 ganger: gå 70, snu 90°" }, { f: spor([[90, 120], [90, 120], [90, 120]], { alt: "En likesidet trekant" }), t: "gjenta 3 ganger: gå 90, snu 120°" }, { f: spor([[20, -90], [20, 90], [20, -90], [20, 90], [20, -90], [20, 90], [20, -90], [20, 90]], { x: 18, y: 26, b: 130, h: 120, alt: "En trapp som går nedover" }), t: "gjenta 4 ganger: gå 20, snu 90° høyre, gå 20, snu 90° venstre" }] },
    `Hvorfor 120° i trekanten, når hjørnene i den er 60°? Fordi roboten ikke måler hjørnet. Den *snur seg*. Den går rett fram, og for å komme inn på neste side må den svinge resten av veien rundt: 180 − 60 = 120. Når den er tilbake der den begynte, har den snudd en hel runde: 3 · 120 = 360, og 4 · 90 = 360.`,
    { tenk: "Hva må du skrive for at roboten skal tegne en sekskant med seks like sider? Og en femkant?", svar: "Til sammen må den snu 360°. Sekskant: gjenta 6 ganger: gå 50, snu 360 : 6 = 60°. Femkant: gjenta 5 ganger: gå 50, snu 72°." },
    `### Finn det største tallet

Termometeret har målt mange ganger, og programmet skal finne den høyeste temperaturen. Du ser det med én gang. En datamaskin ser bare *ett tall om gangen*. Den må gjøre som deg når du leter etter den største steinen på stranda med bare én ledig hånd: Hold på den beste så langt, og bytt hvis du finner en som er bedre.`,
    { f: F.tabell([["Ser på", "7", "4", "12", "9"], ["Er den større enn den jeg husker?", "–", "nei", "ja, bytt", "nei"], ["Husker", "7", "7", "12", "12"]]) },
    `### Feilsøking

En feil i et program kalles en **bug**, som betyr «insekt». Å finne og rette feil heter **feilsøking**. Alle som programmerer, bruker mye av tida på det, så det er ikke et tegn på at du er dårlig.`,
    { eks: "Programmet skal legge sammen 5 tre ganger og skrive 15. Det skriver 5. Hvor er feilen?", f: K(["for i in range(3):", "    sum = 0", "    sum = sum + 5", "print(sum)"], { ut: "5", gul: 1 }), los: ["Følg med runde for runde. Runde 1: sum blir 0, så 5.", "Runde 2: sum blir **0 igjen**, så 5. Alt som var samlet, er borte.", "Startverdien står *inne i* løkka og nullstiller boksen hver gang. Flytt **sum = 0** ut, over løkka.", "Test: 5, 10, 15. Riktig."] },
    { visste: "Ordet *algoritme* kommer fra et navn. Muhammad ibn Musa al-Khwarizmi var en matematiker som arbeidet i Bagdad på 800-tallet. Han skrev en bok om å regne med de indiske sifrene, altså dem vi bruker i dag. På latin ble navnet hans til *Algoritmi*. Han skrev også en bok om å løse likninger ved å gjøre det samme på begge sider, akkurat som i kapittel 6. Et ord i tittelen på den, *al-jabr*, har blitt til ordet *algebra*." },
    { gjor: `Dere trenger et ruteark på minst 8 · 8, en brikke som er roboten, og noen kryss som er steiner.

Roboten kan bare dette: **gå 1**, **snu høyre**, **snu venstre**, **gjenta __ ganger**, **gjenta til**, **hvis stein foran … ellers …**

1. Den ene plasserer start, mål og fem steiner.
2. Den andre skriver et program som får roboten fram, med så få linjer som mulig.
3. Den første kjører programmet *nøyaktig* slik det står, også når det er tydelig feil.

Ekstra vanskelig: Lag ett program som kommer fram på to forskjellige brett.`, navn: "Robot på ruteark" },
    { tenk: "**Sjekkpunkt 9.** Programmet skal finne ut hvor mange minutter det tar å stige til 30 000 meter. Det skriver ut 1. Laget tror ikke helt på det. Finn feilen. Hva skulle programmet ha skrevet?", f: K(["hoyde = 0", "while hoyde < 30000:", "    minutter = 0", "    hoyde = hoyde + 300", "    minutter = minutter + 1", "print(minutter)"], { ut: "1" }), svar: "minutter = 0 står inne i løkka og nullstiller telleren i hver runde. Linja må flyttes opp over while. Da skriver programmet 100, og det stemmer: 30 000 : 300 = 100 minutter." }
  ], oppg: [
    O(1, "Skriv en algoritme for å pusse tennene med minst seks steg. Bytt om på to av stegene. Hva går galt?", "Forskjellige svar. For eksempel blir det rotete hvis du skyller før du pusser, eller tar på tannkrem etterpå.", { linjer: 4 }),
    O(1, "Start på 4. Følg algoritmen: gang med 5, trekk fra 2, del på 3. Hvilket tall får du?", "4 · 5 = 20, 20 − 2 = 18, 18 : 3 = 6"),
    O(2, "Hva tegner roboten? a) gjenta 2 ganger: gå 60, snu 90°, gå 30, snu 90° b) gjenta 6 ganger: gå 40, snu 60°", "a) et rektangel, 60 · 30 b) en sekskant"),
    O(3, "Lag en sporingstabell, og finn ut hva som skrives ut.", "vann: 20, 14, 8, 2. dager: 0, 1, 2, 3. Etter 3 dager er 2 ikke større enn 5, og løkka stopper. Det skrives 3.", { f: F.kode(["vann = 20", "dager = 0", "while vann > 5:", "    vann = vann - 6", "    dager = dager + 1", "print(dager)"]) }),
    O(3, "Skriv et program som finner ut hvor mange minutter det tar å falle fra 30 000 meter til bakken, når boksen i snitt faller 600 meter i minuttet.", "50. For eksempel: hoyde = 30000, minutter = 0, while hoyde > 0:, hoyde = hoyde - 600, minutter = minutter + 1, print(minutter)", { linjer: 6 }),
    O(4, "Programmet skal skrive ut gangetabellen for 7, fra 7 til 70. Det er to feil. Finn dem.", "Det skrives ut 0, 6, 12 … Tallet skal være 7, ikke 6. Og i begynner på 0 og slutter på 9, så det må stå (i + 1) * 7.", { f: F.kode(["for i in range(10):", "    print(i * 6)"]) }),
    O(4, "Følg algoritmen for det største tallet. Tallene er 15, 9, 22, 22, 30, 4. a) Hva «husker» den etter hvert tall? b) Hva må endres for at den skal finne det minste?", "a) 15, 15, 22, 22, 30, 30 b) Spør om tallet er *mindre* enn det den husker."),
    O(5, "Hjelp Idris: Turen varer i 150 minutter. Kameraet skal ta et bilde når turen starter, og så hvert femte minutt til og med minutt 150. Skriv programmet med en while-løkke. Hvor mange bilder blir det?", "31. For eksempel: minutt = 0, bilder = 0, while minutt <= 150:, bilder = bilder + 1, minutt = minutt + 5, print(bilder). Med < i stedet for <= blir det 30.", { linjer: 6 })
  ] }
  ],
  sam: [
    "Et program følges linje for linje. **=** betyr «legg i boksen», og **==** betyr «er lik».",
    "**for i in range(4):** gjentar det som er **rykket inn** 4 ganger. i er 0, 1, 2 og 3.",
    "**if** og **else** velger. Bare én av dem kjøres. Test alltid på grensa: > eller >=?",
    "**and**: begge må være sanne. **or**: minst én må være sann.",
    "**while** gjentar så lenge vilkåret er sant. Noe inne i løkka må endre seg.",
    "Startverdien skal stå **før** løkka. Bruk en sporingstabell for å finne feil."
  ] }
])];
}
