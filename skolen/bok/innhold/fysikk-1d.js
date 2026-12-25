/* Fysikk 1, kapittel 4. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 4 ---------- */
const loft = () => { const k = .5, y0 = 292, Y = h => y0 - h * k, x = 520; let u = R(0, 0, 640, 320, "#e9f0f7", 10, 0) + P(`M0 ${y0}H640V310Q640 320 630 320H10Q0 320 0 310Z`, "#c9d3c0", 0) + strek(`M0 ${y0}H640`, S, 2.4);
  u += P(`M${x - 40} ${y0}Q${x - 14} ${y0 - 60} ${x - 5} ${Y(300)}L${x} ${Y(330)}L${x + 5} ${Y(300)}Q${x + 14} ${y0 - 60} ${x + 40} ${y0}H${x + 24}Q${x} ${y0 - 34} ${x - 24} ${y0}Z`, "#8a7663", 2) + strek(`M${x - 22} ${y0 - 45}H${x + 22}M${x - 12} ${y0 - 92}H${x + 12}`, S, 3) + TX(x, Y(330) - 10, "Eiffeltårnet 330 m", { s: 18 });
  u += G(56, Y(476), 1, R(0, 0, 23, 7, "#3d4f66", 1, 1) + R(24, 1, 350, 6, "#7b4a3a", 1, 1)) + TX(56, Y(476) - 12, "toget: 8312 tonn, 746 m langt", { s: 18, a: "start" }) + maalpil(90, y0 - 2, 90, Y(476) + 12, BLA, 2.4) + TX(102, Y(230), "476 m", { s: 20, f: BLA, a: "start" }) + pil(300, Y(440), 300, Y(330), KF.G, 6) + TX(314, Y(370), "81,5 MN", { s: 18, f: KF.G, a: "start" });
  return fig(640, 320, u, "Et tog i 476 meters høyde ved siden av Eiffeltårnet, som er 330 meter. Alt er tegnet i samme målestokk"); };
const trekkraft = () => diagram({ b: 600, h: 340, x: [0, 60, 10], y: [0, 1400, 200], xn: "fart (km/h)", yn: "største trekkraft (kN)", serier: [{ p: [[0, 1200], [32.4, 1200]], f: KF.F, w: 3.4 }, { p: pkt(v => 38880 / v, 32.4, 60, 30), f: KF.F, w: 3.4 }], ekstra: (X, Y) => strek(`M${rd(X(32.4))} ${rd(Y(1200))}V${rd(Y(0))}`, S, 1.6, 'stroke-dasharray="5 5"') + TX(X(16), Y(1200) - 12, "friksjonen er grensen", { s: 18, halo: "#fff" }) + TX(X(48.5), Y(1060), "motoren er grensen", { s: 18, halo: "#fff" }) + C(X(50), Y(777.6), 6, KF.F) + TX(X(33.6), Y(640), "778 kN i 50 km/h", { s: 18, a: "start", halo: "#fff" }) + TX(X(32.4) + 8, Y(60), "32 km/h", { s: 18, a: "start" }), alt: "Den største trekkraften mot farten. Den er 1200 kilonewton opp til 32 kilometer i timen og synker så langs en krum kurve til 648 kilonewton ved 60" });
const buegraf = () => diagram({ b: 560, h: 300, x: [0, .7, .1], y: [0, 200, 50], xn: "hvor langt strengen er trukket (m)", yn: "kraft (N)", serier: [{ p: [[0, 0], [.6, 180]], f: BLA, areal: true, punkt: false }], ekstra: (X, Y) => TX(X(.4), Y(48), "areal = arbeid", { s: 18, f: BLA }) + strek(`M${rd(X(.6))} ${rd(Y(180))}V${rd(Y(0))}`, BLA, 2) + TX(X(.6), Y(180) - 10, "180 N", { s: 18 }), alt: "Kraften mot hvor langt buestrengen er trukket. Den øker rettlinjet fra null til 180 newton ved 0,60 meter, og arealet under er en trekant" });
const energisoyler = () => { const l = [["Riksgränsen", 10781, 223], ["Katterat", 7406, 223], ["Rombak", 4938, 223], ["Narvik", 0, 223]], T = 11004, k = 230 / 12000, y0 = 282, B = 104; let u = strek("M64 282H636", S, 2.4) + [0, 2000, 4000, 6000, 8000, 10000, 12000].map(v => strek(`M64 ${rd(y0 - v * k)}H636`, "#cfd4da", 1.2) + TX(56, y0 - v * k + 6, v ? tall(v) : "0", { s: 17, a: "end", v: 500 })).join("") + TX(4, 28, "kWh", { s: 18, a: "start" });
  l.forEach(([n, p, e], i) => { const x = 86 + i * 140, r = T - p - e; let y = y0; const b = (v, f) => { y -= v * k; return v ? R(x, y, B, v * k, f, 0, 1.6) : ""; }; u += b(p, BLA) + b(e, ORANSJE) + b(r, "#d98a7c") + TX(x + B / 2, y0 + 24, n, { s: 18 }); });
  u += R(66, 324, 18, 18, BLA, 2, 1.4) + TX(92, 340, "stilling", { s: 18, a: "start", v: 500 }) + R(186, 324, 18, 18, ORANSJE, 2, 1.4) + TX(212, 340, "bevegelse", { s: 18, a: "start", v: 500 }) + R(332, 324, 18, 18, "#d98a7c", 2, 1.4) + TX(358, 340, "tatt av bremser og motstand", { s: 18, a: "start", v: 500 }); return fig(640, 354, u, "Fire like høye søyler for fire steder langs banen. Den blå delen for stillingsenergi krymper fra 10 781 kilowattimer til null. Den oransje delen for bevegelse er hele tida smal, og resten er tatt av bremser og motstand"); };
const pendelrigg = () => { const x = 300, y = 26, L = 190, a = 42 * Math.PI / 180, bx = x - L * Math.sin(a), by = y + L * Math.cos(a), hy = y + L; return fig(600, 262, R(200, 8, 200, 14, "#b9c1cb", 2, 2) + strek(`M${x} ${y}L${rd(bx)} ${rd(by)}`, S, 2) + strek(`M${x} ${y}V${hy}`, S, 1.5, 'stroke-dasharray="6 5"') + C(bx, by, 13, "#8a93a0") + C(x, hy, 13, "#c9d1da") + strek(`M60 ${rd(by)}H${rd(bx - 18)}M60 ${hy}H282`, S, 1.4, 'stroke-dasharray="4 5"') + maalpil(84, by, 84, hy, BLA, 2.2) + TX(74, (by + hy) / 2 + 6, "h", { s: 21, f: BLA, i: true, a: "end" }) + pil(x + 18, hy, x + 96, hy, "#b0267a", 4) + TX(x + 104, hy + 7, "v", { s: 21, f: "#b0267a", i: true, a: "start" }) + R(x - 10, hy + 22, 20, 14, "#e3a73a", 2, 1.8) + TX(x + 18, hy + 36, "lysport eller mobil fra siden", { s: 18, a: "start", v: 500 }), "En pendel trukket ut til siden, en høyde h over det laveste punktet. Nederst måles farten"); };
const VH = [[.05, .92], [.10, 1.93], [.15, 2.79], [.20, 3.80], [.25, 4.67], [.30, 5.66]];
const vhgraf = () => diagram({ b: 580, h: 340, x: [0, .35, .05], y: [0, 7, 1], xt: v => v ? t3(v).padEnd(4, "0") : "0", xn: "høyde h (m)", yn: "v² (m²/s²)", serier: [{ p: [[0, 0], [.33, 6.2106]], f: ROD, w: 2.6 }, { p: VH, linje: false, punkt: true, feil: .19, f: BLA }], ekstra: (X, Y) => TX(X(.17), Y(5), "stigningstall 18,8 m/s²", { s: 18, f: ROD, a: "end", halo: "#fff" }), alt: "Kvadratet av farten mot høyden. Seks punkter ligger på en rett linje gjennom origo med stigningstall 18,8" });
const egg = () => { const E = (x, y, k) => P(`M${x} ${y - 22 * k}C${x + 16 * k} ${y - 22 * k} ${x + 20 * k} ${y + 18 * k} ${x} ${y + 18 * k}C${x - 20 * k} ${y + 18 * k} ${x - 16 * k} ${y - 22 * k} ${x} ${y - 22 * k}Z`, "#f6e6d2", 2); return fig(640, 210, G(0, 0, 1, R(4, 4, 306, 202, "#f3f5f8", 8, 2) + R(250, 24, 40, 150, "#aeb6bf", 2, 2) + E(120, 100, 1) + pil(146, 100, 226, 100, "#b0267a", 4) + TX(186, 86, "10 m/s", { s: 18, f: "#b0267a" }) + TX(18, 196, "vegg: 0,002 s, 300 N", { s: 18.5, a: "start" })) + G(326, 0, 1, R(4, 4, 306, 202, "#f3f5f8", 8, 2) + strek("M226 22Q292 100 226 166", "#5b88b5", 7) + E(110, 100, 1) + pil(136, 100, 216, 100, "#b0267a", 4) + TX(176, 86, "10 m/s", { s: 18, f: "#b0267a" }) + TX(18, 196, "laken: 0,10 s, 6 N", { s: 18.5, a: "start" })), "Et egg på vei mot en hard vegg og et egg på vei mot et laken, begge i 10 meter per sekund. Veggen gir 300 newton, lakenet 6"); };
const krafttid = () => diagram({ b: 580, h: 320, x: [0, .1, .02], y: [0, 1000, 200], xt: v => v ? t3(v).padEnd(4, "0") : "0", xn: "tid (s)", yn: "kraft (N)", serier: [{ p: pkt(t => t <= .02 ? 900 * Math.sin(Math.PI * t / .02) : 0, 0, .02, 40), f: ROD, areal: true }, { p: pkt(t => 200 * Math.sin(Math.PI * t / .09), 0, .09, 40), f: BLA, areal: true }], ekstra: (X, Y) => TX(X(.018), Y(780), "kort og hardt", { s: 18, f: ROD, a: "start" }) + TX(X(.05), Y(240), "langt og mykt", { s: 18, f: BLA, a: "start" }), alt: "To grafer av kraft mot tid. Den ene er høy og smal, den andre lav og bred. Arealene er like store" });
const vognstot = (l, alt) => { const H = 112; return fig(640, l.length * H, l.map(([t, v], i) => G(0, i * H, 1, strek("M10 88H630", S, 2.6) + TX(12, 26, t, { s: 18, a: "start" }) + v.map(([x, m, b, fart, f, w = 70]) => R(x, 46, w, 30, f, 4, 2) + C(x + 14, 80, 7, "#5f6b78", 1.8) + C(x + w - 14, 80, 7, "#5f6b78", 1.8) + TX(x + w / 2, 67, m, { s: 17.5, f: "#fff" }) + (fart ? (fart > 0 ? pil(x + w / 2, 36, x + w / 2 + fart * b, 36, "#b0267a", 3.6) + TX(x + w / 2 + fart * b + 8, 42, tall(fart) + " m/s", { s: 18, f: "#b0267a", a: "start" }) : "") : "")).join(""))).join(""), alt); };
const rangering = () => vognstot([["før", [[150, "115 t", 100, 1.2, "#7b4a3a"], [380, "115 t", 100, 0, "#7b4a3a"], [452, "115 t", 100, 0, "#7b4a3a"], [524, "115 t", 100, 0, "#7b4a3a"]]], ["etter", [[308, "115 t", 100, 0, "#7b4a3a"], [380, "115 t", 100, .3, "#7b4a3a"], [452, "115 t", 100, 0, "#7b4a3a"], [524, "115 t", 100, 0, "#7b4a3a"]]]], "Før støtet ruller en vogn i 1,2 meter per sekund mot tre vogner som står. Etter støtet henger alle fire sammen og ruller i 0,3 meter per sekund");
const elastisk = () => vognstot([["før", [[90, "0,20 kg", 160, .6, "#4f7cac", 90], [340, "0,10 kg", 160, 0, "#c0482f", 78]]], ["etter", [[250, "0,20 kg", 160, .2, "#4f7cac", 90], [386, "0,10 kg", 150, .8, "#c0482f", 78]]]], "Før støtet ruller en tung vogn i 0,6 meter per sekund mot en lett som står. Etterpå ruller den tunge i 0,2 og den lette i 0,8 meter per sekund");
const ballistisk = () => fig(640, 262, R(250, 8, 220, 12, "#b9c1cb", 2, 2) + strek("M330 20V150M390 20V150", S, 1.6) + R(312, 150, 96, 56, "#c99a62", 3, 2.2) + strek("M382 20L436 132M442 20L496 132", S, 1.4, 'stroke-dasharray="5 5"') + `<rect x="418" y="132" width="96" height="56" rx="3" fill="none" stroke="${S}" stroke-width="1.6" stroke-dasharray="6 5"/>` + strek("M60 178H150", "#7b5a3a", 5) + P("M150 170L170 178L150 186Z", "#5f6b78", 1.6) + pil(180, 178, 290, 178, "#b0267a", 4) + TX(234, 164, "v", { s: 21, f: "#b0267a", i: true }) + TX(60, 160, "pil 25 g", { s: 18, a: "start" }) + TX(360, 236, "blokk 1,8 kg", { s: 18 }) + strek("M516 188H560M412 206H560", S, 1.4, 'stroke-dasharray="4 5"') + maalpil(552, 187, 552, 207, BLA, 1.6) + TX(564, 204, "3,5 cm", { s: 18, f: BLA, a: "start" }), "En pil flyr mot en treblokk som henger i to snorer. Etter treffet svinger blokka opp 3,5 centimeter");
const samfig4 = () => samfig([
  { t: "Arbeid: kraft langs en vei", f: "#e7eff7", u: TX(16, 72, "W = F · s · cos α", { s: 19, a: "start" }) + TX(16, 106, "effekt: P = W : t = F · v", { s: 18, a: "start" }) + TX(16, 140, "på tvers gjør en kraft null", { s: 18, a: "start", v: 500 }) },
  { t: "Energi før = energi etter", f: "#e7eff7", u: TX(16, 72, "stilling mgh", { s: 18, a: "start" }) + TX(16, 106, "bevegelse ½mv²", { s: 18, a: "start" }) + TX(16, 140, "husk det friksjonen tar: Rs", { s: 18, a: "start", v: 500 }) },
  { t: "Bevegelsesmengde p = mv", f: "#fbf0d8", u: TX(16, 72, "har fortegn", { s: 18, a: "start", v: 500 }) + TX(16, 106, "impuls: F · Δt = Δp", { s: 18, a: "start" }) + TX(16, 140, "lang tid gir liten kraft", { s: 18, a: "start", v: 500 }) },
  { t: "Støt", f: "#fbf0d8", u: TX(16, 72, "p er bevart i alle", { s: 18, a: "start", v: 500 }) + TX(16, 106, "½mv² bare i elastiske", { s: 18, a: "start", v: 500 }) + TX(16, 140, "aldri mer enn før, uten hjelp", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: Arbeid og effekt, energi før og etter, bevegelsesmengde og impuls, og støt");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Energi og bevegelsesmengde", f: loft(),
  laer: ["regne ut arbeid og effekt, også når kraften er på skrå", "bruke bevaring av energi til å finne fart og høyde", "regne ut hvor mye energi friksjonen tar", "bruke bevegelsesmengde og impuls til å finne krefter i støt", "bruke bevaring av bevegelsesmengde i støt, og avgjøre om støtet er elastisk"],
  inn: [
    `Tenk deg malmtoget løftet rett opp til det henger halvannen gang så høyt som Eiffeltårnet. Så høyt oppe er det faktisk når det passerer Riksgränsen, bare at det har skinner under seg.

På 39 kilometer skal det ned til havet. Da mister det like mye høyde som om det hadde falt rett ned, og noe må ta imot energien. Det er mer enn ti tusen kilowattimer på hver tur, og omtrent ti tog går hvert døgn.

Med krefter og akselerasjon måtte vi fulgt toget gjennom hver sving og hver bakke. I dette kapitlet får du to regnskap som hopper over alt det. Det ene er for energi, det andre for bevegelsesmengde. De bryr seg bare om *før* og *etter*.`
  ],
  del: [
  { navn: "Arbeid og effekt", ferd: ["fy1-arbeid"], antall: [1, 1, 1, 1, 1], inn: [
    `Hold ei bøtte med vann ut fra kroppen med strak arm. Etter et minutt skjelver du. Hvor mye arbeid har du gjort på bøtta? Null.

Det høres urettferdig ut. Men bøtta er akkurat der den var, i samme høyde og med samme fart. Ingen energi er overført til den. Et bord kunne holdt den like lenge uten å bli sliten. Musklene dine bruker energi på å trekke seg sammen om og om igjen, og den ender som varme i *deg*.

### Arbeid er kraft langs en vei

I fysikk gjør en kraft **arbeid** når den virker på noe *mens det flytter seg*. Virker kraften i samme retning som bevegelsen, er arbeidet kraft ganger strekning. Er kraften på skrå, teller bare komponenten langs bevegelsen, $F\\cos\\alpha$:

$$W = F \\cdot s \\cdot \\cos\\alpha$$

Enheten er newton ganger meter, som kalles **joule** (J). Arbeid er energi på vei fra ett sted til et annet. En joule er ikke mye: Det er omtrent det som skal til for å løfte et eple fra gulvet til bordet. En porsjon havregrøt inneholder nesten en million.`,
    { f: F.bilde("arbeid", { navn: true }), t: "Bare den delen av kraften som ligger langs gulvet, gjør arbeid." },
    { tab: [["Vinkel", "$\\cos\\alpha$", "Betyr", "Eksempel"], ["0°", "1", "gir energi", "lokomotivet trekker"], ["60°", "0,5", "halv nytte", "bratt snor"], ["90°", "0", "ingenting", "normalkraften"], ["180°", "−1", "tar energi", "friksjonen"]], t: "Vinkelen er mellom kraften og bevegelsen. Arbeidet får fortegn av den." },
    { eks: "Sleden fra kapittel 3 dras 25 m med 80 N i en vinkel på 30°. Friksjonen er 20,5 N. Finn arbeidet til hver av kreftene, og det samlede arbeidet.", navn: "Fire krefter, to arbeid", los: [
      "**Snora:** $W_F = 80\\text{ N} \\cdot 25\\text{ m} \\cdot \\cos 30° = 1732\\text{ J}$.",
      "**Friksjonen** peker rett bakover: $W_R = 20{,}5\\text{ N} \\cdot 25\\text{ m} \\cdot \\cos 180° = -513\\text{ J}$.",
      "**Tyngden og normalkraften** står på tvers av bevegelsen: $\\cos 90° = 0$, så de gjør ikke arbeid.",
      "**Sum:** $1732\\text{ J} - 513\\text{ J} = 1{,}2\\text{ kJ}$.",
      "**Rimelig?** Summen er positiv, så sleden får mer energi enn den mister. Den må altså øke farten. Hvor mye, finner du ut i neste del."] },
    `### Når kraften endrer seg

Formelen $W = Fs$ krever at kraften er den samme hele veien. Er den ikke det, gjør du som med fartsgrafen: Tegn kraften mot strekningen og finn *arealet* under grafen. En bue er et godt eksempel. Det er lett å begynne å trekke og tungt til slutt.`,
    { f: buegraf(), t: "Arealet er en trekant: $W = \\frac{1}{2} \\cdot 0{,}60\\text{ m} \\cdot 180\\text{ N} = 54\\text{ J}$. Så mye energi ligger i den spente buen." },
    `### Effekt er hvor fort det går

Bærer du ei kasse opp trappa på ett minutt eller på fem, er arbeidet det samme. Men det kjennes ikke likt ut. **Effekt** er arbeid per tid:

$$P = \\frac{W}{t}$$

Enheten er joule per sekund, eller **watt** (W). Går noe med konstant fart $v$, er $\\frac{s}{t} = v$, og da får vi en form som er svært nyttig for alt som kjører:

$$P = \\frac{F \\cdot s}{t} = F \\cdot v$$

Les den slik: En motor med en gitt effekt kan trekke hardt *eller* fort, ikke begge deler. Her ligger svaret på et spørsmål fra kapittel 3. De to lokomotivene har til sammen 10,8 MW og kan trekke med 1200 kN. Regner vi ut $v = \\frac{P}{F}$, får vi 9,0 m/s, altså 32 km/h. Over den farten må trekkraften ned.`,
    { f: trekkraft(), t: "Opp til 32 km/h er det grepet mellom hjul og skinner som setter grensen. Over den er det effekten: Kraft ganger fart er 10,8 MW overalt på den krumme delen." },
    { eks: "Hvor bratt bakke kan det lastede toget kjøre opp i jevne 50 km/h? Motstanden er da 72 kN, og tyngden er 81,5 MN.", navn: "Oppover med full effekt", los: [
      "**Trekkraften** ved full effekt: $F = \\frac{P}{v} = \\frac{10{,}8 \\cdot 10^{6}\\text{ W}}{13{,}9\\text{ m/s}} = 778\\text{ kN}$.",
      "**Konstant fart** gir $F = G_\\parallel + 72\\text{ kN}$, så $G_\\parallel = 706\\text{ kN}$.",
      "**Stigningen:** $\\sin\\alpha = \\frac{706}{81\\,500} = 0{,}0087$, altså 8,7 promille.",
      "**Rimelig?** I ro kunne toget så vidt greid 14 promille (oppgave i 3D). I fart klarer det mindre. Er bakken brattere enn dette, taper toget fart til kraft og effekt passer sammen igjen."] },
    { feil: "«En tyngre kasse krever mer effekt å løfte.»", rett: "Den krever mer *arbeid*. Effekten avhenger også av tida. En svak motor kan løfte hva som helst med riktig gir. Det tar bare lengre tid." },
    { tenk: "Med en talje som halverer kraften, må du dra dobbelt så mye tau. Hvor mye arbeid sparer du?", svar: "Ingenting. Halv kraft ganger dobbel vei er det samme arbeidet. (I praksis blir det litt mer, på grunn av friksjon i trinsene.) Det du sparer i kraft, taper du i vei. Det gjelder også for lange, slake bakker." }
  ], oppg: [
    { grad: 2, sp: "En person på 65 kg løper opp fire etasjer, til sammen 12 m, på 15 s. Finn arbeidet mot tyngden og effekten. Hvor mange hestekrefter er det? (1 hk = 735,5 W)", svar: "$W = 65 \\cdot 9{,}81 \\cdot 12 = 7{,}7$ kJ. $P = \\frac{7652}{15} = 0{,}51$ kW, eller 0,69 hk." },
    { grad: 3, sp: "I bakken på 17 promille drar tyngden malmtoget nedover med 1386 kN. Farten er 50 km/h.\na) Hvor stor effekt leverer tyngden?\nb) Den elektriske bremsen kan holde igjen med 750 kN. Hvor stor effekt er det?\nc) Sammenlign svaret i b med effekten lokomotivene kan trekke med.", svar: "a) $P = Fv = 1{,}386 \\cdot 10^{6} \\cdot 13{,}9 = 19$ MW\nb) $0{,}750 \\cdot 10^{6} \\cdot 13{,}9 = 10{,}4$ MW\nc) Nesten det samme som 10,8 MW. Det er ikke tilfeldig: Det er de samme motorene som brukes begge veier." },
    { grad: 4, sp: "En bil med massen 1500 kg har motoreffekten 85 kW. I 110 km/h på flat vei er motstanden 700 N. Hvor bratt bakke kan bilen teoretisk kjøre opp i 110 km/h? Hvorfor klarer den ikke det i praksis? Gi minst to grunner.", svar: "$v = 30{,}6$ m/s. $F = \\frac{85\\,000}{30{,}6} = 2{,}78$ kN. Til bakken: 2,08 kN. $\\sin\\alpha = \\frac{2080}{14\\,715} = 0{,}14$, altså rundt 8° eller 14 %.\nGrunner: Motoren gir bare full effekt ved ett bestemt turtall. En del av effekten går tapt mellom motor og hjul. En elbil kan gi full effekt bare en kort stund før batteri og motor blir for varme." },
    { grad: 5, sp: "En bue trekkes 0,60 m, og kraften øker jevnt til 180 N. En pil på 25 g skytes ut. Anta at 70 % av energien i buen går til pila. Hvor fort går den? En produsent påstår at en ny buetype «gir pila mer energi med samme største kraft», fordi kraften stiger raskt i starten og så holder seg nesten konstant. Er det mulig? Begrunn med grafen.", svar: "Energien i buen er 54 J. Pila får 38 J. $\\frac{1}{2}mv^2 = 37{,}8$ gir $v = \\sqrt{\\frac{75{,}6}{0{,}025}} = 55$ m/s.\nJa, det er mulig. Arbeidet er *arealet* under grafen. Stiger kraften raskt til nesten 180 N og holder seg der, nærmer arealet seg et rektangel, som er dobbelt så stort som trekanten. Slik virker buer med trinser. Største kraft er den samme, men skytteren gjør mer arbeid. Energien kommer ikke gratis." }
  ] },
  { navn: "Bevaring av energi", ferd: ["fy1-energi"], antall: [1, 1, 1, 1, 1], inn: [
    `To akebakker er like høye. Den ene er kort og bratt, den andre lang og slak med tre svinger. Begge er helt glatte. Hvor går det fortest nederst? Prøver du å løse det med krefter, må du kjenne formen på hver bakke. Med energi er det gjort på én linje, og svaret er: Det går like fort.

### Stillingsenergi

Løfter du noe med massen $m$ opp høyden $h$, må du bruke en kraft på $mg$ over strekningen $h$. Arbeidet er lagret som **stillingsenergi** (potensiell energi):

$$E_p = mgh$$

Du velger selv hvor høyden er null. Det er bare *forskjellen* i høyde som betyr noe.

### Bevegelsesenergi

Hvor mye arbeid må til for å få noe fra ro til farten $v$? Bruk en konstant kraft, så er $F = ma$, og den tidløse likningen sier at $v^2 = 2as$, altså $as = \\frac{v^2}{2}$:

$$W = F s = m \\cdot a s = m \\cdot \\frac{v^2}{2}$$

Dette arbeidet ligger nå i farten som **bevegelsesenergi** (kinetisk energi):

$$E_k = \\frac{1}{2}mv^2$$

Farten er kvadrert. I 100 km/h har en bil fire ganger så mye bevegelsesenergi som i 50, og den bruker fire ganger så lang vei på å bremse. Det var akkurat det bremselengden viste i kapittel 2.

Utledningen gir noe mer. Starter tingen med farten $v_0$, er det samlede arbeidet lik *endringen* i bevegelsesenergi: $\\Sigma W = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2$. Sleden i forrige del fikk 1219 J netto på 25 m. Startet den fra ro, er farten $\\sqrt{\\frac{2 \\cdot 1219}{25}}\\text{ m/s} = 9{,}9\\text{ m/s}$.

### Regnskapet

Når bare tyngden gjør arbeid, går energien fram og tilbake mellom de to formene, og summen endrer seg ikke. Den **mekaniske energien** er bevart:

$$mgh_1 + \\frac{1}{2}mv_1^2 = mgh_2 + \\frac{1}{2}mv_2^2$$

Slippes noe fra ro i høyden $h$, blir dette $mgh = \\frac{1}{2}mv^2$. Massen strykes, og $v = \\sqrt{2gh}$. Formen på bakken er ikke med. Normalkraften står alltid på tvers av bevegelsen og gjør ikke arbeid.`,
    { sim: "energiskate", o: { H: 3, m: 50, f: "litt" }, tid: 1, t: "Skateren startet i 3 meters høyde. Nesten all stillingsenergien er blitt bevegelsesenergi, og litt er blitt varme." },
    `### Med friksjon

Virker det friksjon, minker den mekaniske energien. Den er ikke borte. Den er blitt **indre energi**: Hjul, bane og luft er litt varmere enn før. Er friksjonen $R$ og veien $s$, er det $Rs$ joule. Da skriver vi regnskapet slik:

$$E_{\\text{før}} = E_{\\text{etter}} + Rs$$

**Energi kan aldri skapes og aldri forsvinne. Den kan bare gå over i andre former.** Ingen har noen gang funnet et unntak, og fysikere har lett. Stemmer ikke regnskapet, har du glemt en post.`,
    { eks: "En skiløper på 70 kg starter fra ro og kjører ned en 80 m lang bakke med høydeforskjellen 12 m. Nederst måles farten til 13 m/s. Hvor mye energi ble til varme, og hvor stor var den samlede motstanden i gjennomsnitt?", navn: "Hva tok friksjonen?", los: [
      "**Før:** $E_p = mgh = 70 \\cdot 9{,}81 \\cdot 12\\text{ J} = 8240\\text{ J}$. Farten er null.",
      "**Etter:** Vi setter høyden null nederst. $E_k = \\frac{1}{2} \\cdot 70 \\cdot 13^2\\text{ J} = 5915\\text{ J}$.",
      "**Forskjellen:** $8240 - 5915 = 2325$, altså 2,3 kJ til varme.",
      "**Motstanden:** $R = \\frac{2325\\text{ J}}{80\\text{ m}} = 29\\text{ N}$.",
      "**Rimelig?** Uten motstand ville farten vært $\\sqrt{2 \\cdot 9{,}81 \\cdot 12} = 15$ m/s, så 13 er troverdig. 29 N er rundt 4 % av tyngden, og det passer med ski på snø og litt luft."] },
    `### Togets energi

Nå setter vi tall på toget. Stillingsenergien ved Riksgränsen, regnet fra Narvik stasjon 476 meter lavere, er

$$mgh = 8{,}312 \\cdot 10^{6} \\cdot 9{,}81 \\cdot 476\\text{ J} = 3{,}88 \\cdot 10^{10}\\text{ J}$$

Så store tall er lettere å lese i kilowattimer. Én kilowattime er 1000 W i 3600 s, altså 3,6 MJ. Da er det 10 781 kWh. Bevegelsesenergien i 50 km/h er til sammenligning 223 kWh. Det er 2 %.`,
    { f: energisoyler(), t: "Hele energien i toget fire steder på veien, når farten hele tida er 50 km/h. Søylene er like høye, for ingen energi blir borte." },
    `Uten noe som holdt igjen, ville all stillingsenergien blitt til fart, og toget ville kommet til Narvik i $\\sqrt{2 \\cdot 9{,}81 \\cdot 476}$ = 97 m/s, altså 350 km/h. Det skjer ikke, og figuren viser hvor energien blir av. Omtrent 760 kWh går til motstand i hjul og luft. Resten, rundt 10 000 kWh, må bremsene ta. Det er omtrent så mye strøm som en norsk husholdning bruker på åtte måneder.`,
    `Gjelder dette også i klasserommet? Det kan dere måle. Trekk et lodd i ei snor ut til siden, slipp det, og sammenlign farten nederst med høyden det mistet.`,
    { f: pendelrigg(), t: "Høyden $h$ måles loddrett til midten av loddet." },
    { gjor: "**Utstyr:** en tung mutter eller et lodd i ei snor på 60–100 cm, linjal, og en lysport eller en mobil som filmer med 240 bilder i sekundet.\n\n**Slik gjør dere (skolen, eller hjemme med mobil):**\n\n1. Fest snora høyt. Mål høyden på loddet når det henger i ro.\n2. Trekk det ut med stram snor til det er 5,0 cm høyere. Slipp uten å dytte.\n3. Finn farten i bunnen. Lysport: bredden på loddet delt på tida det skygger. Mobil: hvor langt loddet flytter seg mellom noen få bilder rundt bunnen.\n4. Gjenta for 10, 15, 20, 25 og 30 cm, tre ganger for hver.\n5. Tegn $v^2$ mot $h$, og finn stigningstallet.\n\n**Risiko:** liten. Sørg for at ingen står i svingeplanet, og at festet tåler loddet.", navn: "Forsøk: Er energien bevart i en pendel?" },
    { feil: "Å bruke $v^2 - v_0^2$ som $(v - v_0)^2$.", rett: "Øker en bil farten fra 20 til 30 m/s, er endringen i $v^2$ lik 900 − 400 = 500, ikke 10² = 100. De siste 10 m/s koster fem ganger så mye energi som du får med den gale formelen." },
    { f: vhgraf(), t: "Målinger laget for boka: $h$ i meter er 0,05, 0,10, 0,15, 0,20, 0,25 og 0,30, og farten i m/s er 0,96, 1,39, 1,67, 1,95, 2,16 og 2,38." },
    `Energibevaring sier at $v^2 = 2g \\cdot h$, så stigningstallet skal være $2g = 19{,}6$ m/s². Linja ga $18{,}8 \\pm 1{,}1$ m/s². Den riktige verdien ligger innenfor usikkerheten, så forsøket *støtter* modellen. Verdien er litt lav, og det er den veien luftmotstand og treghet i snora ville dratt den. Men med denne usikkerheten kan vi ikke påstå at vi har målt noe tap.`,
  ], oppg: [
    { grad: 1, sp: "Et eple på 0,15 kg henger 2,8 m over bakken. Finn stillingsenergien, og farten når det treffer bakken.", svar: "$E_p = 0{,}15 \\cdot 9{,}81 \\cdot 2{,}8 = 4{,}1$ J. $v = \\sqrt{2 \\cdot 9{,}81 \\cdot 2{,}8} = 7{,}4$ m/s." },
    { grad: 3, sp: "En tennisball slippes fra 1,50 m og spretter til 0,84 m.\na) Hvor stor andel av energien er igjen etter ett sprett?\nb) Hvor høyt spretter den etter tre sprett, hvis andelen er den samme?\nc) Hvor ble energien av?", svar: "a) $\\frac{mg \\cdot 0{,}84}{mg \\cdot 1{,}50} = 0{,}56$, altså 56 %.\nb) $1{,}50 \\cdot 0{,}56^3 = 0{,}26$ m\nc) Ball, gulv og luft ble litt varmere, og litt ble til lyd." },
    { grad: 4, sp: "En vogn i en berg-og-dal-bane skal gå gjennom et toppunkt i 18 m høyde med minst 6,0 m/s. Banen er 95 m lang fram til dit, og motstanden er i gjennomsnitt 3 % av tyngden. Hvor høyt må vogna starte fra ro? Hvorfor trenger du ikke massen?", svar: "$mgh = mg \\cdot 18 + \\frac{1}{2}m \\cdot 6{,}0^2 + 0{,}03mg \\cdot 95$. Del på $mg$:\n$h = 18 + \\frac{18}{9{,}81} + 2{,}85 = 22{,}7$ m. Den må starte fra minst 23 m.\nAlle leddene inneholder $m$, også motstanden, siden den er oppgitt som en andel av tyngden." },
    { grad: 5, sp: "De to turene med malmtoget hadde en forskjell i last på 6 tonn, og snittfartene var 48,2 og 46,7 km/h. Regn ut hvor stor forskjell i energi hver av delene kan gi: stillingsenergien til 6 tonn over 476 m, og forskjellen i bevegelsesenergi mellom de to fartene. Turene skilte seg med 4026 kWh. Hva kan du nå utelukke som forklaring?", svar: "Lasten: $6000 \\cdot 9{,}81 \\cdot 476 = 28$ MJ = 7,8 kWh.\nFarten: 207 kWh − 194 kWh = 13 kWh.\nTil sammen rundt 20 kWh, altså en halv prosent av forskjellen. Verken lasten eller farten kan være forklaringen. (Høyere fart gir også litt mer motstand, men den øker med bare 1–2 kN, og det gir omtrent 60 kWh på hele turen.) Forskjellen må ligge i hvordan energien ble tatt ut av toget, eller i hvor ofte det ble trukket." }
  ] },
  { navn: "Bevegelsesmengde", ferd: ["fy1-bevegelsesmengde"], antall: [1, 1, 1, 1, 1], inn: [
    `Kast et rått egg mot en vegg, så vet du hva som skjer. Kast det like hardt mot et laken som to holder løst mellom seg, og det overlever. Det er samme egg, samme fart og samme stopp. Det eneste som er forskjellig, er hvor lang *tid* stoppet tar.`,
    { f: egg(), t: "Et egg på 60 g i 10 m/s. Kreftene er gjennomsnitt, regnet ut fra hvor lenge stoppet varer." },
    `### Bevegelsesmengde

Hvor vanskelig noe er å stoppe, avhenger av både massen og farten. Derfor definerer vi **bevegelsesmengden** $p$:

$$p = m \\cdot v$$

Enheten er kg·m/s. Bevegelsesmengden har samme retning som farten, og på en rett linje viser vi retningen med fortegn. Et lastet malmtog i 50 km/h har $p = 8{,}312 \\cdot 10^{6} \\cdot 13{,}9 = 1{,}15 \\cdot 10^{8}$ kg·m/s.

### Impuls: kraft ganger tid

Hvordan endrer du bevegelsesmengden? Vi bytter ut akselerasjonen i Newtons andre lov med $\\frac{\\Delta v}{\\Delta t}$ og ganger med $\\Delta t$:

$$\\Sigma F = m\\frac{\\Delta v}{\\Delta t} \\quad\\text{gir}\\quad \\Sigma F \\cdot \\Delta t = m\\,\\Delta v = \\Delta p$$

Venstresiden kalles **impulsen**. Den er kraft ganger *tid*, mens arbeid er kraft ganger *vei*. Setningen sier: *Skal du endre bevegelsesmengden med en bestemt størrelse, kan du velge mellom stor kraft i kort tid og liten kraft i lang tid.*

For egget er $\\Delta p = 0{,}060 \\cdot 10 = 0{,}60$ kg·m/s begge ganger. Veggen stopper det på 0,002 s og må bruke 300 N. Lakenet bruker 0,10 s og 6 N. Et egg tåler det siste, men ikke det første.`,
    { f: krafttid(), t: "Samme ball stoppet på to måter. Arealet under grafen er impulsen, og de to arealene er like store (11,5 N·s)." },
    `Nesten alt som beskytter mennesker i en ulykke, gjør én ting: Det forlenger tida. Bilens front krøller seg sammen, beltet gir litt etter, kollisjonsputen tømmes langsomt, og skummet i hjelmen trykkes sammen. Bevegelsesmengden din blir den samme. Kraften blir det ikke.

Hvor lang tid blir det snakk om? Stopper du jevnt fra farten $v$ på strekningen $s$, er snittfarten $\\frac{v}{2}$, og da er $\\Delta t = \\frac{2s}{v}$. En bil i 50 km/h som krøller seg sammen 60 cm mot en fjellvegg, bruker 0,086 s. Det gir en akselerasjon på 161 m/s², omtrent 16 $g$. Et menneske i belte overlever som regel det. Var bilen helt stiv og ga etter bare 5 cm, ville akselerasjonen blitt nesten 200 $g$. En gammel bil som ser uskadd ut etter en kollisjon, har altså gjort jobben sin dårlig: Energien og bevegelsesmengden måtte tas et sted, og stedet var passasjerene.`,
    { eks: "En håndball på 0,45 kg treffer en vegg med 20 m/s og spretter rett tilbake med 14 m/s. Kontakten varer 8,0 ms. Hvor stor er kraften fra veggen i gjennomsnitt?", navn: "Når noe spretter tilbake", los: [
      "**Positiv retning** er ut fra veggen. Da er $v_0 = -20$ m/s og $v = +14$ m/s.",
      "**Endringen:** $\\Delta p = m(v - v_0) = 0{,}45 \\cdot (14 - (-20)) = 0{,}45 \\cdot 34 = 15{,}3$ kg·m/s.",
      "**Kraften:** $F = \\frac{\\Delta p}{\\Delta t} = \\frac{15{,}3}{0{,}0080}\\text{ N} = 1{,}9\\text{ kN}$, ut fra veggen.",
      "**Rimelig?** Det er tyngden av rundt 190 kg, men bare i åtte tusendels sekund. En ball som bare stoppet, ville fått $\\Delta p = 9{,}0$. Spretten gjør kraften nesten dobbelt så stor."] },
    { feil: "Å si at farten endret seg med 6 m/s, fordi den gikk fra 20 til 14.", rett: "Farten skiftet *retning*. Med fortegn er endringen 14 − (−20) = 34 m/s." },
    `### Hvilket regnskap?

Bevegelsesmengde og bevegelsesenergi handler begge om masse og fart, men de svarer på hvert sitt spørsmål. Vet du hvor lenge en kraft virker, bruker du impuls. Vet du hvor *langt* den virker, bruker du arbeid. Den ene har retning, den andre har ikke. Legger du dem sammen i samme likning, har du gjort en feil, for de har ikke engang samme enhet. To like biler mot hverandre har bevegelsesmengden null til sammen, men slett ikke energien null.`,
    { eks: "Hvor lang tid og hvor lang vei trenger malmtoget for å stoppe fra 50 km/h på flat bane, når bare den elektriske bremsen på 750 kN brukes?", navn: "Tid og vei", los: [
      "**Tida av impulsen:** $\\Delta t = \\frac{\\Delta p}{F} = \\frac{1{,}154 \\cdot 10^{8}}{7{,}50 \\cdot 10^{5}}\\text{ s} = 154\\text{ s}$.",
      "**Veien av energien:** $E_k = \\frac{1}{2}mv^2 = 8{,}02 \\cdot 10^{8}\\text{ J}$, og $s = \\frac{E_k}{F} = \\frac{8{,}02 \\cdot 10^{8}}{7{,}50 \\cdot 10^{5}}\\text{ m} = 1069\\text{ m}$.",
      "**Kontroll:** Snittfarten er halvparten av 13,9 m/s, og $6{,}94 \\cdot 154 = 1069$. To ulike veier gir samme svar.",
      "**Rimelig?** To og et halvt minutt og over en kilometer. Derfor bruker toget også klossene på vognene når det haster."] },
    { tenk: "Hvorfor bøyer du knærne når du lander etter et hopp?", svar: "Bevegelsesmengden din i det du treffer bakken, er gitt. Bøyer du knærne, varer stoppet lenger, og kraften på kroppen blir mindre. Lander du med strake bein, stopper du på en brøkdel av tida, og kraften kan bli mange ganger så stor." }
  ], oppg: [
    { grad: 2, sp: "En fotball på 0,43 kg ligger i ro og sparkes til 25 m/s. Foten er i kontakt med ballen i 10 ms. Finn impulsen og den gjennomsnittlige kraften.", svar: "Impulsen er $0{,}43 \\cdot 25 = 10{,}75$, altså 11 N·s. Kraften: $\\frac{10{,}75}{0{,}010} = 1{,}1$ kN." },
    { grad: 3, sp: "En person på 75 kg i en bil stopper fra 54 km/h. Hvor stor er den gjennomsnittlige kraften i de to tilfellene?\na) Stoppet tar 0,12 s, med belte og kollisjonspute.\nb) Stoppet tar 0,010 s, mot dashbordet.", svar: "54 km/h = 15 m/s, så $\\Delta p = 1125$ kg·m/s.\na) $\\frac{1125}{0{,}12} = 9{,}4$ kN\nb) $\\frac{1125}{0{,}010} = 113$ kN. Det er tyngden av over elleve tonn." },
    { grad: 4, sp: "En vannstråle treffer en vegg vinkelrett og renner av. Slangen gir 0,50 kg vann i sekundet med farten 20 m/s. Hvor stor kraft får veggen? Hva ville kraften vært om vannet spratt tilbake med samme fart? Forklar hvorfor turbinblader i et vannkraftverk er formet som skåler som snur strålen.", svar: "På ett sekund stoppes 0,50 kg fra 20 m/s: $F = \\frac{0{,}50 \\cdot 20}{1{,}0} = 10$ N.\nSpretter vannet tilbake, er endringen i fart 40 m/s, og kraften blir 20 N.\nEn skål som snur strålen, gir altså nesten dobbelt så stor kraft som en flat plate. (Bladet må i tillegg bevege seg, ellers gjør ikke kraften arbeid.)" },
    { grad: 5, sp: "Du skal lage en eske som beskytter et egg (60 g, tåler omtrent 50 N) i et fall fra 10 m ned på asfalt. Regn ut hvor lang tid stoppet minst må ta, og hvor mye esken må kunne trykkes sammen. Se bort fra luftmotstanden. Foreslå hvordan du vil bygge den, og forklar hvilken av de to størrelsene det er lettest å planlegge etter.", svar: "Farten nederst: $\\sqrt{2 \\cdot 9{,}81 \\cdot 10} = 14{,}0$ m/s. $\\Delta p = 0{,}84$ kg·m/s.\nSummen av kreftene oppover kan være høyst $50 - 0{,}6 = 49{,}4$ N, så $\\Delta t \\ge \\frac{0{,}84}{49{,}4} = 0{,}017$ s.\nVeien: snittfarten er 7,0 m/s, så $s = 7{,}0 \\cdot 0{,}017 = 0{,}12$ m.\nEsken må altså kunne gi etter minst 12 cm med nesten konstant kraft, for eksempel med mange tynne rør av papir som brettes sammen. Skumgummi blir hard når den er trykt helt sammen. Veien er lettest å planlegge etter, for den kan måles med linjal." }
  ] },
  { navn: "Støt", ferd: ["fy1-stot"], antall: [1, 1, 1, 1, 1], inn: [
    `I en kollisjon virker det store krefter i kort tid, og de endrer seg hele veien. Ingen klarer å regne dem ut på et ark. Likevel kan du si nøyaktig hva farten blir etterpå. Det er noe av det vakreste i mekanikken: Du slipper å vite hva som skjer *underveis*.

### Hvorfor summen er bevart

To vogner, A og B, støter sammen. Mens de berører hverandre, virker A på B med en kraft, og B på A med en like stor motsatt kraft (Newtons tredje lov). De virker i nøyaktig like lang tid. Da er impulsene like store og motsatte:

$$\\Delta p_A = -\\Delta p_B \\quad\\text{så}\\quad \\Delta p_A + \\Delta p_B = 0$$

Det den ene mister, får den andre. Med $v$ for farten før og $u$ for farten etter er

$$m_1 v_1 + m_2 v_2 = m_1 u_1 + m_2 u_2$$

**Bevegelsesmengden er bevart** når summen av kreftene *utenfra* er null, eller så liten at den ikke rekker å gjøre noe i det korte støtet. Loven gjelder for biljardkuler, biler, atomer og galakser. Den sier ingenting om hva støtet kostet i bulker.

### Når de henger sammen

Sitter de fast i hverandre etterpå, får de felles fart $u$, og likningen har bare én ukjent. Slik kobles jernbanevogner: Én ruller sakte inn i de andre, og koblingen låser seg.`,
    { eks: "En lastet malmvogn på 115 tonn ruller i 1,2 m/s inn i tre like vogner som står, og kobles til. Finn farten etterpå, og hvor mye av bevegelsesenergien som blir igjen.", navn: "Vogner som kobles", f: rangering(), los: [
      "**Positiv retning** er mot høyre. $m_1 v_1 = (m_1 + m_2)\\,u$.",
      "$u = \\frac{115 \\cdot 1{,}2}{4 \\cdot 115}\\text{ m/s} = 0{,}30\\text{ m/s}$.",
      "**Energi før:** $\\frac{1}{2} \\cdot 115\\,000 \\cdot 1{,}2^2\\text{ J} = 83\\text{ kJ}$.",
      "**Energi etter:** $\\frac{1}{2} \\cdot 460\\,000 \\cdot 0{,}30^2\\text{ J} = 21\\text{ kJ}$.",
      "**Hva betyr det?** Tre fjerdedeler, 62 kJ, er blitt til varme, lyd og rystelser i koblingene. Bevegelsesmengden er bevart, bevegelsesenergien er det ikke.",
      "**Rimelig?** Ja. Fire ganger så stor masse med samme bevegelsesmengde må ha en firedel av farten."] },
    `Et støt der bevegelsesenergi blir til andre former, kalles **uelastisk**. Henger tingene sammen, er det **fullstendig uelastisk**, og da tapes så mye som mulig. Men sjelden alt: Hadde all bevegelsesenergien forsvunnet, måtte alle vognene stått stille, og da ville bevegelsesmengden også vært borte. Det går bare når summen var null fra før.

### Når de spretter fra hverandre

I et **elastisk** støt er også bevegelsesenergien bevart. Stålkuler, luftputevogner med magneter og partikler i en gass kommer nær. Da har vi to likninger:

$$m_1(v_1 - u_1) = m_2(u_2 - v_2) \\quad\\text{og}\\quad m_1(v_1^2 - u_1^2) = m_2(u_2^2 - v_2^2)$$

Den andre er energien, ganget med 2. Vi deler den andre på den første og bruker konjugatsetningen, $a^2 - b^2 = (a - b)(a + b)$. Da blir det bare igjen

$$v_1 + u_1 = v_2 + u_2 \\quad\\text{altså}\\quad u_2 - u_1 = v_1 - v_2$$

Ordet for det er: *Tingene går fra hverandre like fort som de nærmet seg.* Det er mye lettere å bruke enn energilikningen.`,
    { eks: "En vogn på 0,20 kg i 0,60 m/s treffer en på 0,10 kg som står i ro. Støtet er elastisk. Finn farten til begge etterpå.", navn: "Et elastisk støt", f: elastisk(), los: [
      "**Bevegelsesmengde:** $0{,}20 \\cdot 0{,}60 = 0{,}20\\,u_1 + 0{,}10\\,u_2$. Del på 0,10: $1{,}20 = 2u_1 + u_2$.",
      "**Relativ fart:** $u_2 - u_1 = 0{,}60$, så $u_2 = u_1 + 0{,}60$.",
      "**Sett inn:** $1{,}20 = 3u_1 + 0{,}60$ gir $u_1 = 0{,}20\\text{ m/s}$ og $u_2 = 0{,}80\\text{ m/s}$.",
      "**Kontroll av energien:** før $\\frac{1}{2} \\cdot 0{,}20 \\cdot 0{,}60^2 = 0{,}036$ J. Etter $0{,}004 + 0{,}032 = 0{,}036$ J. Stemmer.",
      "**Rimelig?** Den lette vogna får større fart enn den tunge hadde. Det er lov. Den har likevel mindre energi enn den tunge hadde før."] },
    `Er massene like, bytter tingene fart. Det ser du på et biljardbord når en ball treffer en annen midt på: Den første stopper, og den andre overtar.

### Støt baklengs

Loven gjelder også når noe *skyves fra hverandre*. To skøyteløpere står i ro og dytter. Summen er null før, og da må den være null etter: $m_1 u_1 = -m_2 u_2$. Den letteste får størst fart. En rakett er det samme om og om igjen. Gassen slynges bakover, og raketten får like stor bevegelsesmengde framover. Den trenger ingenting å dytte *fra*. Derfor virker den i tomt rom.`,
    { snakk: "En fange på en iskald, helt glatt innsjø uten friksjon vil i land. Har personen noen mulighet? Hva må han eller hun gjøre, og hvor lang tid tar det med det dere har i lommene nå? Gjør et anslag." },
    { gjor: "**Utstyr:** to like mynter, én tyngre mynt, et glatt bord.\n\n1. Legg en mynt i ro, og skyt en lik mynt rett midt på den. Hva skjer med den første?\n2. Skyt den tunge mot den lette, og så den lette mot den tunge. Hvem av dem spretter tilbake?\n3. Forklar det du så, med de to reglene for elastiske støt. Hvilke av observasjonene stemmer *ikke* helt, og hvorfor?\n\n**Risiko:** ingen.", navn: "Prøv: mynter som støter" }
  ], oppg: [
    { grad: 1, sp: "En handlevogn på 20 kg i 1,5 m/s treffer en vogn på 30 kg som står i ro. De henger seg fast i hverandre. Finn farten etterpå.", svar: "$u = \\frac{20 \\cdot 1{,}5}{50} = 0{,}60$ m/s." },
    { grad: 3, sp: "To vogner kjører mot hverandre. A: 0,30 kg i 0,80 m/s mot høyre. B: 0,50 kg i 0,40 m/s mot venstre. Etterpå går A mot venstre med 0,45 m/s. Finn farten til B, og avgjør om støtet er elastisk.", svar: "Mot høyre er positivt. Før: $0{,}24 - 0{,}20 = 0{,}04$ kg·m/s. Etter: $-0{,}135 + 0{,}50u = 0{,}04$, så $u = 0{,}35$ m/s mot høyre.\nEnergi før: $0{,}096 + 0{,}040 = 0{,}136$ J. Etter: $0{,}030 + 0{,}031 = 0{,}061$ J. Støtet er uelastisk.\nRaskere kontroll: De nærmet seg med 1,20 m/s og går fra hverandre med 0,80." },
    { grad: 4, sp: "En vogn på $m_1$ treffer en vogn på $m_2$ som står i ro, og de henger sammen. Vis at andelen av bevegelsesenergien som er igjen, er $\\frac{m_1}{m_1 + m_2}$. Bruk resultatet til å forklare hvorfor en smed bruker en tung ambolt når jernet skal *formes*, men at den som slår inn en spiker, vil ha en tung hammer.", svar: "$u = \\frac{m_1 v}{m_1 + m_2}$. $\\frac{E_{\\text{etter}}}{E_{\\text{før}}} = \\frac{(m_1 + m_2)u^2}{m_1 v^2} = \\frac{m_1}{m_1 + m_2}$.\nSmeden vil at mest mulig energi skal gå til å forme jernet, altså at lite er igjen som bevegelse. Da må $m_2$ (ambolten) være stor.\nMed spikeren vil du at mest mulig skal bli igjen som bevegelse *inn i treet*. Da må $m_1$ (hammeren) være stor i forhold til spikeren." },
    { grad: 5, sp: "En bil på 1200 kg kjører inn i en stillestående bil på 1500 kg. De henger sammen og sklir 9,0 m før de stopper. Friksjonstallet er målt til 0,70. Føreren sier at farten var 50 km/h. Undersøk påstanden. Drøft usikkerheten: Hvilken av tallene betyr mest?", svar: "Etter støtet: $u = \\sqrt{2\\mu gs} = \\sqrt{2 \\cdot 0{,}70 \\cdot 9{,}81 \\cdot 9{,}0} = 11{,}1$ m/s.\nI støtet: $v = \\frac{2700}{1200} \\cdot 11{,}1 = 25{,}0$ m/s, altså 90 km/h. Påstanden stemmer dårlig.\nFriksjonstallet er mest usikkert, men det står under rottegnet: Er det 0,60 i stedet, blir farten 83 km/h. Sklilengden måtte vært under 3 m for at 50 km/h skulle stemme. Massene er lettest å måle. Beregningen forutsetter at alle hjulene var låst etter støtet. Rullet noen av dem, var friksjonen mindre og farten lavere, så det må undersøkes." }
  ] },
  { navn: "Test deg selv", km: "KM5132 KM5134", inn: [
    `Nå har du tre måter å løse mekanikkoppgaver på: krefter og bevegelseslikninger, energi, og bevegelsesmengde. Ofte virker to av dem. Da velger du den korteste, og bruker den andre som kontroll. Men i støt er det bare én som er trygg.`,
    { tab: [["Det du vet eller vil vite", "Velg", "Fordi"], ["en kraft og en *vei*", "energi", "$W = Fs$"], ["en kraft og en *tid*", "impuls", "$F\\Delta t = \\Delta p$"], ["fart og høyde, ingen tid", "energi", "formen på banen er uten betydning"], ["noe treffer noe annet", "bevegelses\u00admengde", "kreftene er ukjente"], ["akselerasjon eller tid i en bakke", "Newtons andre lov", "energi vet ingenting om tid"]], t: "Spør etter hva du *mangler*, ikke etter hva oppgaven ligner på." },
    `### Tre feller

- **Fortegn i støt.** Energi har ikke retning, bevegelsesmengde har. Skriv «mot høyre er positivt» øverst, og gi hver fart fortegn før du setter inn.
- **Glemt post.** Står det «jevn motstand», «ru» eller «i virkeligheten», skal $Rs$ være med. Står det «glatt» eller «se bort fra», skal det ikke det.
- **Feil system.** Bevegelsesmengden til *ballen* er ikke bevart når den spretter i gulvet, for gulvet virker utenfra. Bevegelsesmengden til ballen og jorda til sammen er bevart, men jorda er så tung at farten dens ikke kan måles.`,
    `### En kjede med to lover

Oppgaver med støt må ofte deles i trinn. Bevegelsesmengden gjelder i selve støtet, energien gjelder før eller etter. Den vanligste feilen er å skrive én energilikning tvers gjennom støtet.`,
    { eks: "En pil på 25 g skytes inn i en treblokk på 1,8 kg som henger i to lange snorer. Pila setter seg fast, og blokka svinger opp til den er 3,5 cm høyere. Hvor fort gikk pila?", navn: "Fart målt med linjal", f: ballistisk(), los: [
      "**Del i to:** støtet (veldig kort) og svingen opp (uten tap). Begynn bakfra, der du har tall.",
      "**Svingen:** energien er bevart. $\\frac{1}{2}(m + M)u^2 = (m + M)gh$, så $u = \\sqrt{2 \\cdot 9{,}81 \\cdot 0{,}035}\\text{ m/s} = 0{,}829\\text{ m/s}$.",
      "**Støtet:** bevegelsesmengden er bevart. $mv = (m + M)u$, så $v = \\frac{1{,}825}{0{,}025} \\cdot 0{,}829\\text{ m/s} = 60\\text{ m/s}$.",
      "**Hva om du brukte energi tvers gjennom?** Pila hadde 46 J. Blokka med pila fikk 0,63 J. Nesten 99 % ble til varme og knust tre, så svaret ville blitt helt galt.",
      "**Rimelig?** 60 m/s er 220 km/h, og det passer med en kraftig bue. Slik målte man farten på kuler lenge før det fantes elektronikk."] },
    `### To svar på samme spørsmål

*«To like biler i 50 km/h frontkolliderer og blir stående. Er bevegelsesmengden bevart? Er energien det?»*`,
    { les: "Middels svar", tekst: "Bevegelsesmengden er ikke bevart, for begge bilene stopper, så den går fra noe til null. Energien er heller ikke bevart, den forsvinner i krasjet." },
    { les: "Godt svar", tekst: "Bevegelsesmengde har retning. Bilene er like tunge og har like stor fart hver sin vei, så summen er null også *før* støtet. Etterpå er den fortsatt null, og bevegelsesmengden er altså bevart. Det følger av Newtons tredje lov: Bilene virker på hverandre med like store og motsatte krefter like lenge. Kreftene fra veien er små i forhold og rekker lite på så kort tid. Den totale energien er også bevart, men *bevegelsesenergien* er det ikke. All sammen er gått med til å bøye metall og er blitt til varme og litt lyd. Støtet er fullstendig uelastisk. Det er meningen: En bil som krøller seg, forlenger tida stoppet tar, og gjør kraften på dem som sitter i den, mindre." },
    "Det gode svaret skiller mellom tre ting som lett flyter sammen: bevegelsesmengde, bevegelsesenergi og energi i alt. Det sier også *når* loven gjelder, og det bruker fysikken til å forklare noe i virkeligheten. Det trenger ingen tall for å være godt.",
    { les: "Togets regnskap, etter kapittel 4", tekst: `**Sikkert:** Fra Riksgränsen til Narvik stasjon mister toget 10 781 kWh stillingsenergi. Bevegelsesenergien i 50 km/h er 223 kWh.

**Utelukket:** Forskjellen i last mellom de to turene er verdt 8 kWh. Forskjellen i snittfart er verdt noen titalls. Vi leter etter 4026.

**Nytt:** Omtrent 10 000 kWh må tas av bremsene på hver tur. Det finnes to slags bremser.

**Mangler:** Hva som skjer med energien i hver av dem. Og oversikt over hele turen, for toget kjører også 129 kilometer gjennom Sverige før det kommer til den lange bakken.` }
  ], oppg: [
    { grad: 1, sp: "Hvilken lov ville du brukt? Du skal ikke regne.\na) Hvor høyt kommer en ball som kastes rett opp i 12 m/s?\nb) Hvor stor kraft virker på en hammer som stopper på 2 ms?\nc) Hvor fort går to klumper leire som smelter sammen i lufta?\nd) Hvor lang tid bruker en kasse ned en rampe?", svar: "a) Bevaring av energi (bevegelseslikningene går også).\nb) Impuls\nc) Bevaring av bevegelsesmengde\nd) Newtons andre lov og bevegelseslikningene. Energi gir farten, men ikke tida direkte." },
    { grad: 2, sp: "En kasse på 12 kg skyves 4,0 m bortover gulvet med en vannrett kraft på 60 N. Friksjonen er 35 N, og kassa startet i ro. Finn farten på to måter: med energi og med krefter.", svar: "Energi: $(60 - 35) \\cdot 4{,}0 = 100$ J $= \\frac{1}{2} \\cdot 12v^2$, så $v = 4{,}1$ m/s.\nKrefter: $a = \\frac{25}{12} = 2{,}08$ m/s², $v = \\sqrt{2 \\cdot 2{,}08 \\cdot 4{,}0} = 4{,}1$ m/s." },
    { grad: 3, sp: "En golfkølle med hode på 200 g treffer en ball på 46 g i ro med farten 45 m/s. Anta et elastisk støt der bare kølla og ballen virker på hverandre. Hvor stor fart får ballen? I virkeligheten blir den rundt 65 m/s. Hva forteller det?", svar: "$200 \\cdot 45 = 200u_1 + 46u_2$ og $u_2 = u_1 + 45$ gir $246u_1 = 9000 - 2070$, $u_1 = 28{,}2$ m/s og $u_2 = 73$ m/s.\nFarten er i virkeligheten lavere, så støtet er ikke helt elastisk: Ballen klemmes sammen, og noe energi blir varme." },
    { grad: 4, sp: "En basketball med en tennisball oppå slippes sammen fra 1,0 m. Tennisballen spretter mye høyere enn 1,0 m. Betyr det at energien ikke er bevart? Forklar med støt. Hvor høyt kan den *høyst* komme, hvis basketballen er veldig mye tyngre og alle støtene er elastiske?", svar: "Nei. Basketballen gir fra seg energi til tennisballen og spretter selv lavere.\nBegge treffer gulvet med $v$. Basketballen snur først og går opp med $v$ idet tennisballen kommer ned med $v$. De nærmer seg hverandre med $2v$ og må gå fra hverandre med $2v$. Den tunge fortsetter nesten uendret med $v$ opp, så tennisballen får $3v$ opp. Høyden går som $v^2$, altså høyst 9 ganger 1,0 m. I praksis blir det mye mindre, for støtene er ikke elastiske og basketballen ikke uendelig tung." },
    { grad: 5, sp: "En gruppe vil redusere energibruken til en berg-og-dal-bane og har tre forslag:\na) lettere vogner\nb) lavere første bakke\nc) hjul med halvparten så stor motstand\n\nBanen er 800 m lang, den høyeste bakken er 30 m, vogna veier 2000 kg med passasjerer, og motstanden er 300 N. Regn ut energien for én runde i dag, og vurder forslagene mot hverandre. Hvilke opplysninger mangler du?", svar: "Løft: $2000 \\cdot 9{,}81 \\cdot 30 = 589$ kJ. Motstanden tar $300 \\cdot 800 = 240$ kJ. Resten, 349 kJ, tas av bremsene til slutt.\na) 10 % lettere sparer 59 kJ på løftet, og motstanden synker også litt.\nb) Banen trenger bare 240 kJ, altså $\\frac{240\\,000}{19\\,620} = 12$ m, pluss det som trengs for å komme over de andre bakkene med fart. Her er det mest å hente, men turen blir en annen.\nc) Halv motstand sparer 120 kJ *bare* hvis den første bakken også gjøres lavere. Ellers bremses energien bort til slutt.\nDu mangler høyden på de andre bakkene, kravene til fart i toppene, virkningsgraden til heisen og om bremseenergien kan brukes. (Hvordan det siste kan gå til, kommer i kapittel 6.)" }
  ] }
  ],
  sam: ["Arbeid er $W = Fs\\cos\\alpha$. En kraft på tvers av bevegelsen gjør ikke arbeid.", "Effekt er arbeid per tid. I konstant fart er $P = Fv$.", "$E_p = mgh$ og $E_k = \\frac{1}{2}mv^2$. Summen er bevart når bare tyngden gjør arbeid. Friksjonen tar $Rs$.", "Bevegelsesmengden $p = mv$ har retning. Impulsen $F\\Delta t$ er endringen i $p$.", "Bevegelsesmengden er bevart i alle støt uten krefter utenfra. Bevegelsesenergien er bare bevart i elastiske støt.", "Går oppgaven gjennom et støt, del den i trinn og bruk bevegelsesmengde i støtet.", "Malmtoget mister 10 781 kWh stillingsenergi mellom Riksgränsen og Narvik."],
  samf: samfig4() }
]];
}
