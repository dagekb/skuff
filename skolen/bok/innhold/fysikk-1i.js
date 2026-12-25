/* Fysikk 1, kapittel 9. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 9 ---------- */
const infra = (x1, y1, x2, y2, f = ROD, w = 3) => { const L = Math.hypot(x2 - x1, y2 - y1), v = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, d = "M" + pkt(u => -8 * Math.sin(u / (L - 16) * 5 * 2 * Math.PI), 0, L - 16, 80).map(q => q.map(rd).join(" ")).join("L"); return `<g transform="translate(${x1} ${y1}) rotate(${rd(v)})">${strek(d, f, w)}<path d="M${rd(L)} 0L${rd(L - 17)} -8V8Z" fill="${f}"/></g>`; };
const detektor = () => fig(640, 280, R(0, 0, 640, 226, "#eef4fa", 0, 0) + P("M0 226H640V280H0Z", "#c9b79f", 0) + strek("M0 224H640", "#5b5048", 8) + [120, 300].map(x => C(x, 160, 60, "#a9b1b9", 3) + C(x, 160, 50, x === 300 ? "#d0604c" : "#d5b0a2", 0) + C(x, 160, 40, "#a9b1b9", 0) + C(x, 160, 14, "#8b949d", 2.2)).join("") + R(40, 54, 340, 34, "#7b4a3a", 4, 2.2) + pil(330, 26, 440, 26, S, 4) + TX(320, 32, "50 km/h", { s: 18, a: "end" }) + R(520, 170, 86, 48, "#4a4f57", 5, 2.4) + C(522, 188, 8, "#bfe0f3", 2) + infra(364, 168, 510, 187) + TX(446, 152, "infrarødt", { s: 18, f: ROD }) + TX(563, 160, "detektor", { s: 18 }) + TX(320, 260, "to hjul på samme vogn: ett av dem er 90 grader varmere", { s: 18, v: 500 }), "Et vognhjul passerer en detektor ved siden av sporet. Hjulet sender ut infrarød stråling, og detektoren måler hvor mye");
const planck = T => l => 3.7418e8 / Math.pow(l, 5) / (Math.exp(14388 / (l * T)) - 1);   // W/m² per µm, bølgelengde i µm
const planckhjul = () => diagram({ b: 600, h: 350, x: [0, 20, 4], y: [0, 600, 100], xn: "bølgelengde (µm)", yn: "stråling (W/m² per µm)", soner: [[.38, .75, "#eeb43a"]], serier: [[523, ROD, "250 °C", 8.3, 470], [433, ORANSJE, "160 °C", 7.2, 118], [278, BLA, "5 °C", 9.8, 34]].map(([T, f, n, x, y]) => ({ p: pkt(planck(T), .4, 20, 110), f, w: 3.2, navn: n, sted: [x, y], a: "start" })), ekstra: (X, Y) => [[523, ROD], [433, ORANSJE]].map(([T, f]) => { const l = 2898 / T; return strek(`M${rd(X(l))} ${rd(Y(planck(T)(l)))}V${rd(Y(0))}`, f, 1.8, 'stroke-dasharray="5 5"'); }).join("") + TX(X(1), Y(560), "synlig lys", { s: 17.5, a: "start" }), alt: "Strålingen fra et hjul på 250 grader, et på 160 grader og lufta på 5 grader. Den varmeste kurven er høyest og har toppen ved 5,5 mikrometer. Ingen av dem gir synlig lys" });
const avstand = () => { const X0 = 40, Y0 = 130, k = (x, h) => { const y = h / 2; return P(`M${x} ${Y0 - y}l${rd(h * .34)} ${rd(-h * .2)}V${rd(Y0 + y - h * .2)}L${x} ${Y0 + y}Z`, "#fbf0d8", 2.2); }; let r = ""; const h2 = 144, x2 = 430, d = h2 * .34, s = h2 * .2; r = strek(`M${x2} ${Y0}l${rd(d)} ${rd(-s)}M${rd(x2 + d / 2)} ${rd(Y0 - 72 - s / 2)}v${h2}`, S, 1.6); return fig(640, 264, [[-72, 0], [72, 0], [-72 - s, d], [72 - s, d]].map(([y, dx]) => strek(`M${X0} ${Y0}L${rd(x2 + dx)} ${rd(Y0 + y)}`, GUL, 2)).join("") + k(235, 72) + k(x2, h2) + r + C(X0, Y0, 20, GUL, 2.4) + TX(246, 200, "avstand r", { s: 18 }) + TX(246, 224, "én rute", { s: 18, v: 500 }) + TX(456, 238, "avstand 2r", { s: 18 }) + TX(456, 262, "fire ruter", { s: 18, v: 500 }) + TX(524, 100, "samme lys,\nen firedel til\nhver rute", { s: 18, a: "start" }), "Lys fra en kilde treffer én rute i avstanden r og fire like store ruter i avstanden 2r"); };
const albedo = () => stolper([["nysnø", .85, "#dfe9f3", "0,85"], ["tørr sand", .4, "#e3c98f", "0,40"], ["snø med malmstøv", .3, "#a3968c", "0,30 (målt ved Kiruna)"], ["gress", .25, "#8cb277", "0,25"], ["åpent hav", .06, "#2f5f8f", "0,06"]], { topp: "Albedo: andelen sollys som sendes tilbake", L: 176, maksX: 1.05, r: 42, alt: "Albedo. Nysnø 0,85, tørr sand 0,40, snø med malmstøv ved Kiruna 0,30, gress 0,25 og åpent hav 0,06" });
const SV = [[0, 60], [5, 56], [10, 52.4], [15, 49.2], [20, 46.4], [25, 43.8], [30, 41.5]], BL = [[0, 60], [5, 57.5], [10, 55.2], [15, 53.1], [20, 51.1], [25, 49.2], [30, 47.5]];
const boksgraf = () => diagram({ b: 580, h: 320, x: [0, 30, 5], y: [35, 65, 5], xn: "tid (min)", yn: "temperatur (°C)", serier: [{ p: BL, f: "#5d7f9f", punkt: true, w: 2.6, navn: "blank boks", sted: [20, 54.6], a: "start" }, { p: SV, f: "#22272e", punkt: true, w: 2.6, navn: "svart boks", sted: [14, 42.6], a: "middle" }], alt: "Temperaturen i to bokser med varmt vann. Etter 30 minutter er den svarte 41,5 grader og den blanke 47,5" });
const skive = () => fig(640, 270, seri(6, i => pil(8, 58 + i * 30, 168, 58 + i * 30, GUL, 4)) + E(190, 133, 16, 82, "#fbf0d8", 2.4) + TX(84, 30, "sollys", { s: 19 }) + TX(196, 246, "skive: πR²", { s: 20 }) + `<g transform="translate(-40 0)">` + C(430, 133, 82, "#9cc4e4", 2.6) + P("M392 74C420 60 446 72 450 92C442 116 412 112 398 104Z", "#8cb277", 0) + P("M440 140C470 128 496 142 488 166C470 188 444 172 440 140Z", "#8cb277", 0) + seri(12, i => { const v = i * 30 * Math.PI / 180, c = Math.cos(v), s = Math.sin(v); return pil(430 + 90 * c, 133 + 90 * s, 430 + 122 * c, 133 + 122 * s, ROD, 3); }) + "</g>" + TX(514, 122, "varmestråling\nfra hele kula:\n4πR²", { s: 18, a: "start" }), "Til venstre treffer sollyset en skive med areal pi R i andre. Til høyre går varmestråling ut fra hele kula, som har areal fire pi R i andre");
const ettlag = () => fig(640, 330, R(0, 0, 640, 330, "#eef4fa", 0, 0) + R(0, 112, 640, 40, "#cddcea", 0, 0) + R(0, 280, 640, 50, "#b59a7f", 0, 0) + TX(626, 138, "atmosfære", { s: 18, a: "end" }) + TX(626, 312, "bakken: 288 K", { s: 19, a: "end" }) + pil(76, 16, 76, 278, GUL, 9) + TX(92, 60, "238 inn", { s: 19, a: "start" }) + pil(250, 278, 250, 154, ROD, 10) + TX(266, 226, "390 fra bakken", { s: 19, a: "start", f: ROD }) + pil(222, 110, 222, 18, ROD, 4) + TX(210, 60, "86", { s: 19, a: "end", f: ROD }) + pil(330, 110, 330, 18, ORANSJE, 6) + TX(346, 60, "152 opp", { s: 19, a: "start", f: "#b35c1e" }) + pil(460, 154, 460, 278, ORANSJE, 6) + TX(476, 206, "152 ned", { s: 19, a: "start", f: "#b35c1e" }), "En modell med ett lag atmosfære. 238 watt per kvadratmeter kommer inn. Bakken sender ut 390, og 86 av dem slipper rett ut. Laget tar opp resten og sender 152 opp og 152 ned");
const hoyde = () => diagram({ b: 600, h: 380, x: [215, 295, 10], y: [0, 10, 2], xn: "temperatur (K)", yn: "høyde (km)", serier: [{ p: [[288, 0], [223, 10]], f: BLA, w: 3.2, navn: "før", sted: [231, 7.8], a: "end" }, { p: [[290, 0], [225, 10]], f: ROD, w: 3.2, navn: "etter", sted: [240, 8.6], a: "start" }], ekstra: (X, Y) => strek(`M${rd(X(255))} ${rd(Y(10))}V${rd(Y(0))}`, S, 1.6, 'stroke-dasharray="6 6"') + C(X(255), Y(5.08), 6.5, BLA, 2) + C(X(255), Y(5.38), 6.5, ROD, 2) + TX(X(257), Y(9.2), "255 K: herfra slipper\nstrålingen ut", { s: 18, a: "start", halo: "#fff" }) + TX(X(253.4), Y(4.2), "5,1 km", { s: 18, a: "end", f: BLA, halo: "#fff" }) + TX(X(257.5), Y(5.55), "litt høyere", { s: 18, a: "start", f: ROD, halo: "#fff" }) + TX(X(253.6), Y(.9), "bakken: fra 288 til 290 K", { s: 18, a: "end", halo: "#fff" }) + pil(X(256), Y(1), X(286.4), Y(.12), S, 2), alt: "Temperaturen synker med høyden, 6,5 grader per kilometer. Strålingen slipper ut der det er 255 kelvin. Når det nivået flytter seg oppover, flytter hele linja seg, og bakken blir varmere" });
const CO2 = [316, 317, 318, 318, 319, 320, 320, 321, 322, 323, 325, 326, 326, 327, 330, 330, 331, 332, 334, 335, 337, 339, 340, 341, 343, 345, 346, 348, 349, 352, 353, 354, 356, 357, 357, 359, 361, 363, 364, 367, 369, 370, 371, 373, 376, 378, 380, 382, 384, 386, 388, 390, 392, 394, 397, 399, 401, 404, 407, 409, 412, 414, 416, 419, 421, 425, 427];   // NOAA, Mauna Loa, årsmiddel 1959–2025
const TEMP = [.03, -.02, .06, .03, .05, -.2, -.11, -.06, -.02, -.08, .05, .03, -.08, .01, .16, -.07, -.01, -.1, .18, .07, .16, .26, .32, .14, .31, .16, .12, .18, .32, .39, .27, .45, .41, .22, .23, .31, .45, .33, .47, .61, .38, .39, .54, .63, .62, .54, .68, .64, .67, .55, .66, .73, .61, .65, .68, .75, .9, 1.01, .92, .85, .98, 1.01, .85, .89, 1.17, 1.28, 1.19];   // NASA GISTEMP v4, avvik fra 1951–1980, 1959–2025
const aarpkt = l => l.map((v, i) => [1959 + i, v]);
const co2graf = () => diagram({ b: 600, h: 290, x: [1960, 2030, 10], xt: String, y: [300, 440, 20], yn: "CO₂ i lufta (ppm), Mauna Loa", serier: [{ p: aarpkt(CO2).slice(1), f: "#5d666f", w: 3.4 }], alt: "CO₂-innholdet i lufta har økt fra 317 ppm i 1960 til 427 ppm i 2025, og det går brattere og brattere" });
const tempgraf = () => diagram({ b: 600, h: 310, x: [1960, 2030, 10], xt: String, y: [-.4, 1.4, .2], yn: "avvik fra snittet 1951–1980 (°C)", serier: [{ p: aarpkt(TEMP).slice(1), f: ROD, w: 2.4, punkt: false }], alt: "Global middeltemperatur. Den svinger fra år til år, men har steget omtrent en grad siden 1975" });
const kirsebaer = () => fig(640, 262, [[0, 1998, 2008, "«Det blir kaldere»"], [326, 1975, 2025, "Hele rekka"]].map(([x, a, b, n]) => { const L = 44, W = 262, X = v => L + (v - a) / (b - a) * W, Y = v => 216 - (v + .2) / 1.6 * 164, p = aarpkt(TEMP).filter(q => q[0] >= a && q[0] <= b); return G(x, 0, 1, TX(L + W / 2, 24, n, { s: 19 }) + [0, .4, .8, 1.2].map(v => strek(`M${L} ${rd(Y(v))}h${W}`, S, 1, 'opacity=".2"') + TX(L - 6, Y(v) + 6, t3(v), { s: 17, a: "end", v: 500 })).join("") + strek(`M${L} 44V216H${L + W}`, S, 2) + strek("M" + p.map(([t, v]) => `${rd(X(t))} ${rd(Y(v))}`).join("L"), ROD, 2.8) + (x ? "" : pil(X(1998), Y(.61) - 26, X(2008), Y(.55) - 26, S, 3)) + TX(X(a), 240, String(a), { s: 17, a: "start", v: 500 }) + TX(X(b), 240, String(b), { s: 17, a: "end", v: 500 })); }).join(""), "To grafer av de samme temperaturmålingene. Den ene viser bare 1998 til 2008 og ser nesten flat ut. Den andre viser 1975 til 2025 og stiger omtrent en grad");
const samfig9 = () => samfig([
  { t: "Alt stråler", f: "#e7eff7", u: TX(16, 72, "mengde: M = σ · T⁴", { s: 19, a: "start" }) + TX(16, 106, "topp: λ · T = 2,90 mm·K", { s: 18, a: "start" }) + TX(16, 140, "alltid i kelvin", { s: 18, a: "start", v: 500 }) },
  { t: "Overflaten", f: "#e7eff7", u: TX(16, 72, "albedo: andel sendt tilbake", { s: 18, a: "start", v: 500 }) + TX(16, 106, "god mottaker, god sender", { s: 18, a: "start", v: 500 }) + TX(16, 140, "E = P : (4πr²)", { s: 18, a: "start" }) },
  { t: "Balansen til jorda", f: "#fbf0d8", u: TX(16, 72, "inn: 340 − 100 = 240 W/m²", { s: 18, a: "start", v: 500 }) + TX(16, 106, "ut: 240 W/m²", { s: 18, a: "start", v: 500 }) + TX(16, 140, "uten atmosfære: 255 K", { s: 18, a: "start" }) },
  { t: "Mer drivhusgass", f: "#fbf0d8", u: TX(16, 72, "strålingen slipper ut høyere", { s: 18, a: "start", v: 500 }) + TX(16, 106, "der er det kaldere: mindre ut", { s: 18, a: "start", v: 500 }) + TX(16, 140, "det varmes til ut = inn", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: stråling og temperatur, overflaten, strålingsbalansen til jorda, og hva mer drivhusgass gjør");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Stråling og jorda", f: detektor(),
  laer: ["bruke Wiens forskyvningslov og Stefan–Boltzmanns lov på varme ting", "forklare hva overflaten og avstanden betyr for strålingen", "regne ut temperaturen til en planet med strålingsbalanse", "forklare drivhuseffekten riktig, og hva som skjer når det blir mer CO₂", "bruke fysikk til å vurdere påstander om klima og energi"],
  inn: [
    `Et tog farer forbi med 68 vogner. Ett av de 544 hjulene er for varmt. Ingen står og ser på, og man ser det heller ikke: Hjulet er like grått som de andre. Likevel vet togledelsen det noen sekunder senere, og toget blir stoppet før noe går galt.

Et apparat ved sporet har målt temperaturen uten å ta på hjulet. Det samme prinsippet forteller oss hvor varm sola er, hvor varm jorda *burde* være, og hvorfor den er varmere enn det. Vi begynner ved skinnene og ender med hele kloden.`
  ],
  del: [
  { navn: "Stråling", ferd: ["fy1-straling"], antall: [1, 1, 1, 1, 1], inn: [
    `Du lyser. Akkurat nå, i mørket under dyna også, sender du ut omtrent 500 watt per kvadratmeter hud. Grunnen til at ingen har klaget, er at øynene våre ikke ser det.

### Alt som har en temperatur, stråler

Partiklene i alle ting dirrer, og noen av dem har ladning. Ladninger som svinger, sender ut **elektromagnetisk stråling**. Det er samme slags bølger som radio, lys og røntgen. Forskjellen er bare **bølgelengden**.`,
    { f: F.bilde("emspekter", { navn: true }), t: "Øynene våre ser bare et svært smalt bånd, 380–750 nm. Resten må vi ha apparater til." },
    `Hvilken stråling noe sender ut, avhenger av temperaturen. For å finne reglene begynner fysikerne med den enkleste tingen som finnes: et **svart legeme**, som tar opp all stråling som treffer det. En slik ting er også den beste utstråleren. Navnet er litt uheldig, for sola er nesten et svart legeme. «Svart» betyr bare at den ikke sender tilbake lys som kommer utenfra.`,
    { f: planckhjul(), t: "Stråling fra et svart legeme ved tre temperaturer: et hjul der bremsen henger, et vanlig bremset hjul og lufta. De stiplede linjene viser toppene." },
    `Figuren viser to ting på en gang. Den varmeste kurven er *mye* høyere, og toppen ligger lenger til *venstre*. Hver av dem har sin egen lov.`,
    { regel: "**Wiens forskyvningslov** gir bølgelengden der strålingen er sterkest:\n\n$$\\lambda_{\\text{topp}} \\cdot T = a, \\qquad a = 2{,}90 \\cdot 10^{-3}\\text{ m·K}$$\n\n**Stefan–Boltzmanns lov** gir effekten per kvadratmeter, *utstrålingstettheten*:\n\n$$M = \\sigma T^4, \\qquad \\sigma = 5{,}67 \\cdot 10^{-8}\\text{ W/(m}^2\\text{·K}^4)$$\n\n$T$ må være i kelvin i begge.", navn: "To lover om stråling" },
    `Josef Stefan fant fjerde potens i målinger i 1879, og Ludwig Boltzmann viste fem år senere at den følger av varmelæren. Wilhelm Wien kom med sin lov i 1893. Men hvorfor kurven har akkurat denne formen, klarte ingen å forklare før Max Planck i 1900 antok at energien kommer i porsjoner. Den ideen trenger vi i neste kapittel.

Fjerde potens er dramatisk. Dobler du temperaturen, blir strålingen $2^4 = 16$ ganger så stor.`,
    { eks: "Et vanlig bremset hjul er 160 °C, og et hjul der bremsen henger, er 250 °C. Hvor stråler de mest, og hvor mye mer stråler det varmeste?", navn: "To hjul, sett fra sporet", los: [
      "**Kelvin først:** 433 K og 523 K.",
      "**Toppen:** $\\lambda = \\frac{2{,}90 \\cdot 10^{-3}}{433}\\text{ m} = 6{,}7\\text{ µm}$ og $\\frac{2{,}90 \\cdot 10^{-3}}{523}\\text{ m} = 5{,}5\\text{ µm}$. Begge er infrarøde. Synlig lys slutter ved 0,75 µm, så hjulene ser like grå ut.",
      "**Mengden:** $M = 5{,}67 \\cdot 10^{-8} \\cdot 433^4\\text{ W/m}^2 = 2{,}0\\text{ kW/m}^2$ og $5{,}67 \\cdot 10^{-8} \\cdot 523^4\\text{ W/m}^2 = 4{,}2\\text{ kW/m}^2$.",
      "**Forholdet:** $\\left(\\frac{523}{433}\\right)^4 = 2{,}1$.",
      "**Rimelig?** Temperaturen i kelvin er bare 21 % høyere, men strålingen er mer enn doblet. Derfor er dette en god målemetode: En liten forskjell i temperatur gir et stort utslag."] },
    `Detektorene langs svenske spor slår alarm ved 250 °C på hjulet. De ser også på lagrene, der akselen går inn i vogna, og slår alarm hvis de er 80 grader varmere enn lufta. Et så varmt lager er et tegn på at noe er slitt eller at smøringen har sviktet, og da kan akselen i verste fall brekke.

### Sola er et termometer

Vi kan snu på Wiens lov. Finner vi toppen, finner vi temperaturen, uansett hvor langt unna tingen er. Strålingen fra sola er sterkest ved omtrent 502 nm:

$$T = \\frac{2{,}90 \\cdot 10^{-3}}{502 \\cdot 10^{-9}}\\text{ K} = 5{,}78 \\cdot 10^{3}\\text{ K}$$

Ingen har vært der med et termometer. Likevel er vi sikrere på dette tallet enn på temperaturen i de fleste stuer.

### Fra en kvadratmeter til hele tingen

$M$ gjelder én kvadratmeter. Hele tingen sender ut effekten $P = MA$, der $A$ er overflaten. For sola er radien $6{,}96 \\cdot 10^8$ m, og en kule har overflaten $4\\pi r^2$:

$$M = 5{,}67 \\cdot 10^{-8} \\cdot 5780^4\\text{ W/m}^2 = 6{,}33 \\cdot 10^7\\text{ W/m}^2$$

$$P = 6{,}33 \\cdot 10^7 \\cdot 4\\pi \\cdot (6{,}96 \\cdot 10^8)^2\\text{ W} = 3{,}85 \\cdot 10^{26}\\text{ W}$$

Det stemmer med det satellittene finner når de måler sollyset her hos oss, $3{,}83 \\cdot 10^{26}$ W. To helt ulike veier, og samme svar innenfor en prosent. Slikt er med på å gjøre en fysiker trygg. Legg også merke til at effekten kommer an på både temperaturen og størrelsen. En liten, varm ting kan sende ut like mye som en stor og lunken.`,
    { feil: "Å sette inn 250 i stedet for 523 i Stefan–Boltzmanns lov.", rett: "Du får $\\left(\\frac{250}{523}\\right)^4 = 0{,}05$, altså 20 ganger for lite. Blir svaret rart, sjekk kelvin først og fjerde potens etterpå." },
    { tenk: "Du mister 500 W per kvadratmeter hud i stråling. Hvorfor fryser du ikke i hjel på noen minutter?", svar: "Fordi veggene, møblene og andre mennesker også stråler. Vegger på 20 °C sender deg 418 W/m². Det du merker, er forskjellen, rundt 80 W/m², og klærne gjør den mindre." }
  ], oppg: [
    { grad: 2, sp: "Finn toppbølgelengden for:\na) en glødetråd på 2900 K\nb) huden din, 306 K\nc) stjernen Betelgeuse, 3600 K\n\nHvor i spekteret ligger de?", svar: "a) 1,0 µm, infrarødt. Derfor er glødepærer så lite effektive.\nb) 9,5 µm, infrarødt\nc) 810 nm, så vidt infrarødt. Den ser rød ut fordi det synlige vi får, er mest rødt." },
    { grad: 3, sp: "En jernkule med radius 5,0 cm gløder ved 1000 K. Regn den som et svart legeme.\na) Hvor stor effekt sender den ut?\nb) Hvor stor blir effekten når den er kjølt til 500 K?", svar: "a) $A = 4\\pi \\cdot 0{,}050^2 = 0{,}0314$ m²\n$P = 5{,}67 \\cdot 10^{-8} \\cdot 1000^4 \\cdot 0{,}0314 = 1{,}8$ kW\nb) En sekstendedel: 0,11 kW" },
    { grad: 4, sp: "En detektor tolker strålingen fra et hjul som om hjulet var et svart legeme. Et nytt, blankt hjul på 250 °C sender ut bare 10 % av det et svart legeme gjør. Hva vil detektoren vise? (Se bort fra stråling som speiles fra omgivelsene.) Forklar hvorfor flatene den ser på, bør være matte og mørke.", svar: "$T^4 = 0{,}10 \\cdot 523^4$, så $T = 523 \\cdot 0{,}10^{0{,}25} = 294$ K $= 21$ °C.\nDetektoren ville trodd at alt var i orden. En matt, mørk flate stråler nesten som et svart legeme, og da stemmer regningen. I praksis er hjul rustne og skitne, og det er bra for målingen." },
    { grad: 5, sp: "Vi ser en stjerne som er like varm som sola, men sender ut 100 ganger så mye lys. Hva må være annerledes, og hvor mye? Lag selv en oppgave av samme slag, der temperaturen er forskjellig og størrelsen den samme, og løs den.", svar: "Samme temperatur gir samme $M$. Da må overflaten være 100 ganger så stor, og radien 10 ganger så stor.\nEksempel: To stjerner er like store, og den ene er dobbelt så varm. Da sender den ut 16 ganger så mye, og toppen ligger ved halve bølgelengden." }
  ] },
  { navn: "Overflate og avstand", ferd: ["fy1-overflate"], antall: [1, 1, 1, 1, 1], inn: [
    `Et redningsteppe veier rundt 60 gram og er tynnere enn et hårstrå. Det isolerer nesten ikke. Likevel kan det holde en skadet person varm, for det er blankt. Hvor mye en ting stråler, kommer an på mer enn temperaturen.

### Tre ting kan skje

Når stråling treffer en flate, blir den *absorbert* (tatt opp), *reflektert* (sendt tilbake) eller sluppet gjennom. Andelen av sollyset som reflekteres, kalles **albedoen**. Resten varmer flaten.

Langs malmbanen er dette synlig. Fra gruver, lasteplasser og tog kommer det støv av mørk malm, og målinger ved Kiruna våren 2025 viste at albedoen i nedstøvet snø kunne være helt nede i 0,3. Da tar snøen opp 70 % av sollyset, mot 15 % når den er ny.`,
    { f: albedo(), t: "Omtrentlige verdier. Albedo har ingen enhet, og ligger alltid mellom 0 og 1." },
    { eks: "En klar dag i april får en flat snøflate 4,0 kWh sol per kvadratmeter. Snøen holder 0 °C. Hvor mye kan smelte per kvadratmeter når albedoen er 0,85, og når den er 0,30?", navn: "Støv på snøen", los: [
      "**Absorbert energi,** ren snø: $(1 - 0{,}85) \\cdot 4{,}0\\text{ kWh} = 0{,}60\\text{ kWh}$. Med støv: $0{,}70 \\cdot 4{,}0\\text{ kWh} = 2{,}8\\text{ kWh}$.",
      "**Smeltet masse:** $m = \\frac{Q}{l}$ gir $\\frac{0{,}60 \\cdot 3{,}6 \\cdot 10^6}{334 \\cdot 10^3}\\text{ kg} = 6{,}5\\text{ kg}$ og $\\frac{2{,}8 \\cdot 3{,}6 \\cdot 10^6}{334 \\cdot 10^3}\\text{ kg} = 30\\text{ kg}$.",
      "**Rimelig?** 30 kg vann er 3 cm vann, eller rundt 10 cm tung vårsnø på én dag. Det er mye, men vi har regnet uten varmen snøen selv stråler ut. Forholdet mellom de to er sikrere enn tallene: nesten fem ganger så mye."] },
    `### God mottaker, god sender

En flate som er god til å ta opp stråling ved en bølgelengde, er like god til å sende den ut. Blankt metall er dårlig til begge deler. Vi tar det med i loven med en faktor $\\epsilon$ (epsilon), **emissiviteten**:

$$M = \\epsilon\\sigma T^4$$

Hud, stein, vann, is og maling har $\\epsilon \\approx 0{,}95$. Blankpolert metall har $\\epsilon \\approx 0{,}05$. Derfor er termoser sølvblanke inni, og derfor virker redningsteppet: Det kaster strålingen fra kroppen tilbake, og selv sender det nesten ingenting videre.

Legg merke til at *hvit* og *blank* er to forskjellige ting. Hvit maling reflekterer synlig lys, men i det infrarøde er den omtrent like «svart» som svart maling. Nysnø er nesten et svart legeme for varmestråling.`,
    { gjor: `**Du trenger:** to like hermetikkbokser uten etikett, matt svart maling, lokk av papp med hull, to termometre, lunkent vann fra springen (ikke over 60 °C).

1. Mal den ene boksen svart dagen før. Puss den andre blank.
2. Fyll like mye vann med samme temperatur i begge. Sett dem på hvert sitt stykke papp, med avstand, uten trekk.
3. Les av hvert femte minutt i en halv time. Rør om først.
4. Tegn begge kurvene i samme koordinatsystem.

**Risiko:** Skarpe kanter på boksene. Bruk hansker når du pusser, og fil ned kanten.`, navn: "To bokser med vann" },
    { f: boksgraf(), t: "Slik kan målingene bli med 3,3 dL vann i hver boks. Etter en halv time skiller det 6,0 grader." },
    `Stemmer det med teorien? I snitt er vannet rundt 50 °C og rommet 20 °C, og boksen har en overflate på 0,031 m². Den svarte skal stråle netto $0{,}9 \\cdot \\sigma \\cdot (323^4 - 293^4) \\cdot 0{,}031\\text{ W}$, altså 5,6 W, og den blanke bare 0,3 W. Forskjellen er omtrent 5 W. Fra grafen: Den svarte boksen mistet $0{,}33 \\cdot 4180 \\cdot 6{,}0\\text{ J} = 8{,}3\\text{ kJ}$ mer på 1800 s, altså 4,6 W. Det er godt samsvar.

Merk at *begge* boksene mister mye varme til lufta også. Forsøket virker fordi det tapet er omtrent likt i begge. Forskjellen er strålingen.

### Dobbel avstand, en firedel`,
    { f: avstand(), t: "Strålingen sprer seg. I dobbel avstand skal den dekke en flate som er to ganger så bred og to ganger så høy." },
    `En kilde som sender ut effekten $P$ likt i alle retninger, har i avstanden $r$ fordelt den på en kuleflate med areal $4\\pi r^2$. Effekten per kvadratmeter kalles **innstrålingstettheten** $E$:

$$E = \\frac{P}{4\\pi r^2}$$

Sola sender ut $3{,}83 \\cdot 10^{26}$ W, og jorda er $1{,}496 \\cdot 10^{11}$ m unna:

$$E = \\frac{3{,}83 \\cdot 10^{26}}{4\\pi \\cdot (1{,}496 \\cdot 10^{11})^2}\\text{ W/m}^2 = 1{,}36 \\cdot 10^3\\text{ W/m}^2$$

Tallet kalles **solarkonstanten** og måles av satellitter til 1361 W/m². Det gjelder utenfor atmosfæren, på en flate som vender rett mot sola.

### Alt går mot balanse

En flate som får mer enn den sender ut, blir varmere. Da sender den ut mer, og til slutt er det like mye. Det heter **strålingsbalanse**. En tynn, svart plate i rommet, like langt fra sola som jorda, får 1361 W/m² på den ene siden og stråler fra begge. Balansen er $1361 = 2 \\cdot \\sigma T^4$, som gir 331 K, eller 58 °C. Hadde den ligget med baksiden mot noe som isolerer, ville den blitt 394 K.`,
    { feil: "«En hvit radiator varmer dårligere enn en svart.»", rett: "Den er hvit bare i synlig lys. Ved 60 °C ligger toppen på 8,7 µm, og der stråler hvit og svart maling omtrent likt. Med *blankt metall* ville påstanden vært riktig." },
    { tenk: "En klar natt i mars er bilruta iset, enda lufta aldri var under 2 °C. Hvordan er det mulig?", svar: "Ruta stråler mot en himmel som sender lite tilbake når det er klart og tørt. Den mister mer enn den får, og kan bli flere grader kaldere enn lufta. Under et carporttak, som selv stråler, er ruta isfri." }
  ], oppg: [
    { grad: 2, sp: "En panelovn sender ut 400 W som stråling, omtrent likt i alle retninger. Hvor stor er innstrålingstettheten:\na) 1,0 m unna\nb) 3,0 m unna?", svar: "a) $\\frac{400}{4\\pi} = 32$ W/m²\nb) En nidel: 3,5 W/m²" },
    { grad: 3, sp: "Mars er $2{,}28 \\cdot 10^{11}$ m fra sola.\na) Hva er «solarkonstanten» der?\nb) Hvor stort solpanel trenger en robot på Mars sammenlignet med en på månen for å få like mye sol?", svar: "a) $1361 \\cdot \\left(\\frac{1{,}496}{2{,}28}\\right)^2 = 586$ W/m²\nb) $\\frac{1361}{586} = 2{,}3$ ganger så stort" },
    { grad: 4, sp: "I forsøket med boksene bruker en gruppe vann på 90 °C uten lokk. Forklar hvorfor forskjellen mellom boksene da drukner i noe annet, og foreslå to endringer.", svar: "Ved 90 °C fordamper det mye, og hvert gram tar med seg over 2 kJ. Det tapet er stort og likt for begge, så strålingen blir en liten del.\nBruk lokk og lavere temperatur. Med 90 °C er det også fare for skålding." },
    { grad: 5, sp: "Noen foreslår å male takene i en by hvite for å gjøre byen kjøligere om sommeren. Et flatt tak på 200 m² får 600 W/m² sol midt på dagen. Albedoen økes fra 0,10 til 0,70.\na) Hvor mye mindre effekt tar taket opp?\nb) Drøft om det er en god idé i Oslo, der man fyrer om vinteren.", svar: "a) $0{,}60 \\cdot 600 \\cdot 200$ W $= 72$ kW\nb) For: kjøligere om sommeren, mindre kjøling. Mot: mindre gratis varme vår og høst. Men om vinteren er sola lav og svak, og taket er ofte dekket av snø. Med god isolasjon merkes begge deler lite inne. Et godt svar ber om tall for hele året." }
  ] },
  { navn: "Balansen til jorda", ferd: ["fy1-jordbalanse"], antall: [1, 1, 1, 1, 1], inn: [
    `Sola har skint på jorda i fire og en halv milliard år. Hvert sekund kommer det mer energi inn enn menneskeheten bruker på en time. Hvorfor er ikke jorda glødende for lengst?

Fordi den stråler. Jorda er en ting med en temperatur, akkurat som hjulet på toget, og i det lange løp må den sende ut like mye som den tar opp. Med den ene setningen kan vi regne ut hvor varm den skal være.

### Inn på en skive, ut fra en kule`,
    { f: skive(), t: "Jorda fanger lyset som en skive på størrelse med skyggen sin, men stråler fra hele overflaten." },
    `**Inn:** Lyset som treffer jorda, er det som ellers ville gått gjennom en skive med radius $R$. Effekten er $S \\cdot \\pi R^2$, der $S = 1361\\text{ W/m}^2$. En andel $A$, albedoen, sendes rett tilbake.

**Ut:** Hele kula stråler, også nattsiden: $\\sigma T^4 \\cdot 4\\pi R^2$.

I balanse er de like, og radien forsvinner:`,
    { regel: "En planet uten atmosfære er i **strålingsbalanse** når\n\n$$(1 - A)\\frac{S}{4} = \\sigma T^4$$\n\nTemperaturen dette gir, kalles den **effektive temperaturen**. Det er den planeten ser ut til å ha på avstand.", navn: "Balansen til en planet" },
    { eks: "Jorda har albedoen 0,30. Hva er den effektive temperaturen?", navn: "Jorda sett utenfra", los: [
      "**Absorbert:** $0{,}70 \\cdot \\frac{1361}{4}\\text{ W/m}^2 = 238\\text{ W/m}^2$",
      "**Løs for $T$:** $T = \\left(\\frac{238}{5{,}67 \\cdot 10^{-8}}\\right)^{\\frac{1}{4}}\\text{ K} = 255\\text{ K}$. På kalkulatoren: ta kvadratroten to ganger.",
      "**Svar:** 255 K, som er $-18$ °C.",
      "**Rimelig?** Satellittene måler omtrent 240 W/m² ut fra jorda, så *sett fra rommet* er svaret riktig. Men ved bakken er snittet 15 °C."] },
    `Regningen er god, men forskjellen er på 33 grader. Da er det ikke loven som svikter. Modellen mangler noe. Stiller vi opp naboene våre, ser vi hva.`,
    { tab: [["Klode", "Albedo", "Beregnet", "Målt"], ["Mars", "0,25", "210 K", "ca. 214 K"], ["jorda", "0,30", "255 K", "288 K"], ["Venus", "0,77", "227 K", "737 K"]], t: "Tall fra NASA. «Målt» er snittet ved overflaten." },
    `Mars har svært tynn luft, og der bommer vi med noen få grader. Venus har 90 ganger så høyt trykk som vi har, nesten bare CO₂, og der bommer vi med 500 grader. (Månen og Merkur er ikke med. De har ingen luft som jevner ut, og svinger flere hundre grader mellom dag og natt, så et snitt sier lite.) Den er nærmere sola enn oss, men de hvite skyene gjør at den *tar opp* mindre sollys enn jorda. Det er altså ikke avstanden til sola som gjør Venus til en ovn.

### Ett lag luft

Vi legger til den enkleste atmosfæren vi kan tenke oss: ett lag som slipper sollyset gjennom, men tar opp andelen $e$ av varmestrålingen fra bakken. Laget blir varmt og stråler like mye opp som ned.`,
    { f: ettlag(), t: "Ett lag med e = 0,78. Alle tall i W/m². Kontroller selv: Ut til rommet går 86 + 152 = 238, og bakken får 238 + 152 = 390." },
    `Av det bakken sender ut, tar laget opp $e$, og halvparten av det går ned igjen. Til rommet slipper altså $1 - \\frac{e}{2}$:

$$\\left(1 - \\frac{e}{2}\\right)\\sigma T^4 = (1 - A)\\frac{S}{4}$$

Med $e = 0{,}78$ blir parentesen 0,61, og

$$T = \\left(\\frac{238}{0{,}61 \\cdot 5{,}67 \\cdot 10^{-8}}\\right)^{\\frac{1}{4}}\\text{ K} = 288\\text{ K}$$

Det er **drivhuseffekten**. Ingen energi er blitt til. Like mye går inn og ut som før. Men bakken må være varmere for å få de 238 wattene ut gjennom laget.

Modellen svarer også på et spørsmål som ofte dukker opp: Kan det være sola? Blir $S$ én prosent større, øker $T$ bare med en firedel prosent, for vi tar fjerderoten. Det er 0,7 grader. Satellittene har målt sola siden slutten av 1970-tallet, og den svinger med omtrent en *tidels* prosent i takt med solflekkene, altså noen hundredels grader. Sola betyr alt for hvor varmt det er her. Den har betydd lite for det som har endret seg de siste femti årene.

Vær ærlig om hva denne modellen er: Vi *valgte* $e$ slik at svaret ble 288. Modellen viser hvordan mekanismen virker. Den beviser ikke tallet, og den har samme temperatur overalt, ingen skyer og ingen vind.`,
    { feil: "Å glemme firetallet og sette $(1 - A)S = \\sigma T^4$.", rett: "Da får du 360 K, og alt vann ville nesten kokt. Den likningen gjelder et punkt der sola står rett over hodet *hele tida*." },
    { tenk: "Størrelsen på planeten forsvant fra likningen. En golfball i samme bane som jorda, med samme albedo: Hvor varm blir den?", svar: "255 K i snitt, som jorda uten atmosfære. Både det den fanger og det den sender ut, er proporsjonalt med $R^2$." }
  ], oppg: [
    { grad: 2, sp: "Jupiter får 50,3 W/m² fra sola og har albedoen 0,34. Hva blir den effektive temperaturen?", svar: "$\\frac{0{,}66 \\cdot 50{,}3}{4} = 8{,}30$ W/m²\n$T = \\left(\\frac{8{,}30}{\\sigma}\\right)^{\\frac{1}{4}} = 110$ K" },
    { grad: 3, sp: "Den målte effektive temperaturen til Jupiter er 124 K, ikke de 110 K du fant.\na) Hvor mye stråler den ut per kvadratmeter?\nb) Hva kan forklare forskjellen?", svar: "a) $\\sigma \\cdot 124^4 = 13{,}4$ W/m²\nb) Den tar bare opp 8,3 W/m² fra sola. Resten må komme innenfra: Jupiter har fortsatt varme fra den gang den ble dannet, og trekker seg langsomt sammen." },
    { grad: 4, sp: "For rundt 700 millioner år siden var trolig nesten hele jorda dekket av is, en «snøballjord».\na) Regn ut temperaturen med albedo 0,60 og $e = 0{,}78$.\nb) Forklar hvorfor en slik tilstand kan holde seg lenge.\nc) Hva kan ha tint den?", svar: "a) $\\left(\\frac{0{,}40 \\cdot 340}{0{,}61\\sigma}\\right)^{\\frac{1}{4}} = 250$ K, altså $-23$ °C\nb) Isen sender mye sollys tilbake, så det forblir kaldt, så isen blir.\nc) Vulkaner slapp ut CO₂ som ikke ble tatt opp av hav og stein under isen. Etter millioner av år var drivhuseffekten sterk nok." },
    { grad: 5, sp: "Bruk modellen med ett lag.\na) Hvor stor må $e$ være for at bakken skal bli 290 K?\nb) Hva er den høyeste temperaturen modellen kan gi?\nc) Venus er 737 K. Hva må modellen utvides med?", svar: "a) $1 - \\frac{e}{2} = \\frac{238}{\\sigma \\cdot 290^4} = 0{,}593$\n$e = 0{,}81$\nb) $e = 1$ gir 303 K, altså 30 °C.\nc) Flere lag over hverandre. Med $n$ tette lag blir $T = T_{\\text{eff}} \\cdot (n+1)^{\\frac{1}{4}}$. For Venus trengs over hundre." }
  ] },
  { navn: "Drivhuseffekten", ferd: ["fy1-drivhus"], antall: [1, 1, 1, 1, 1], inn: [
    `«Drivhusgassene ligger som et lokk og stenger varmen inne.» Det er den vanligste forklaringen, og den er for enkel. Et lokk kan være på eller av. Hvis lufta allerede stopper det meste av varmestrålingen fra bakken, hvorfor skulle *mer* CO₂ ha noe å si? Spørsmålet er godt, og svaret er selve nøkkelen til klimaendringene.

### Hvorfor akkurat disse gassene?

Et molekyl kan ta opp infrarød stråling bare hvis strålingen får ladningene i det til å svinge i takt. Vanndamp, CO₂, metan (CH₄) og lystgass (N₂O) er slike. Nitrogen og oksygen, som er 99 % av tørr luft, har to like atomer og merker ingenting. Sollyset er mest synlig, og går stort sett rett gjennom alle sammen.`,
    { f: F.bilde("energibudsjett", { navn: true }), t: "Regnskapet i W/m². Bakken får 160 fra sola og 342 fra lufta. Den sender ut 398 som stråling og 104 som fordamping og oppvarmet luft." },
    `Kontroller regnskapet to steder. Øverst: $340 - 100 = 240$ inn, og 240 ut. Ved bakken: $160 + 342 = 502$ inn, og $398 + 104 = 502$ ut. I snitt får bakken altså *mer* fra lufta enn fra sola, og strålingen fra lufta kommer også om natta. Det er derfor en overskyet vinternatt er mildere enn en klar.

### Hvor kommer strålingen ut?

Tenk på en tett skog i tåke. Du ser ikke treet 200 meter inne, bare de ytterste. Slik er atmosfæren i det infrarøde. Sett fra rommet ser man ikke bakken. Man ser den lufta som ligger så høyt at strålingen derfra slipper forbi resten. I snitt er det omtrent 5 km oppe. Der er det kaldt, for temperaturen synker med rundt 6,5 grader per kilometer. Og der oppe er det 255 K.`,
    { f: hoyde(), t: "Før og etter at det er blitt mer CO₂. Nivået der strålingen slipper ut, flytter seg opp. Helningen er den samme, så hele linja flytter seg." },
    `Nå kan vi svare på spørsmålet. Mer CO₂ gjør at strålingen slipper ut fra et *høyere* nivå. Der er det *kaldere*, og en kald ting stråler mindre. Jorda sender ut mindre enn den får, og hele systemet varmes, til det nye nivået igjen er 255 K. Når lufta er blitt varmere der oppe, er den blitt varmere hele veien ned.

At strålingen fra bakken allerede blir stoppet nede i lufta, spiller altså ingen rolle. Det er på toppen det avgjøres.

- 33 grader delt på 6,5 grader per kilometer er 5,1 km.
- Flyttes nivået 150 m opp, blir det $0{,}15 \\cdot 6{,}5 = 1{,}0$ grad varmere ved bakken.

### Pådriv og følsomhet

Hvor mye mindre jorda sender ut *før* den rekker å bli varmere, heter **strålingspådrivet** $\\Delta F$. For CO₂ er dette en god formel, der $C_0$ er mengden vi sammenligner med:

$$\\Delta F = 5{,}35 \\cdot \\ln\\frac{C}{C_0}\\text{ W/m}^2$$

Logaritmen betyr at hver *dobling* gir like mye, omtrent 4 W/m². Fra 280 til 560 ppm betyr det samme som fra 560 til 1120. (ppm er milliondeler.)

Temperaturen endrer seg til slutt med $\\Delta T = \\lambda \\cdot \\Delta F$, der $\\lambda$ her er **klimafølsomheten**, omtrent 0,76 K per W/m². FNs klimapanel (IPCC, sjette hovedrapport, 2021) anslår at en dobling gir 3 grader, sannsynlig mellom 2,5 og 4.

Uten andre endringer ville en dobling bare gitt vel én grad. Resten kommer av **tilbakekoplinger**. Noen er *forsterkende*: Varm luft holder mer vanndamp, som selv er en klimagass. Is og snø smelter, og albedoen synker. Andre er *dempende*. Den viktigste kjenner du: En varmere jord stråler mer. Skyene virker begge veier, og de er hovedgrunnen til at anslaget er så vidt.`,
    { eks: "CO₂ har økt fra 280 ppm før industrien til 427 ppm i 2025. Hvor stort er pådrivet, hvor mye varmere blir det til slutt, og stemmer det med målingene?", navn: "Teorien møter termometeret", los: [
      "**Pådriv:** $\\Delta F = 5{,}35 \\cdot \\ln\\frac{427}{280}\\text{ W/m}^2 = 2{,}26\\text{ W/m}^2$",
      "**Temperatur:** $\\Delta T = 0{,}76 \\cdot 2{,}26\\text{ K} = 1{,}7\\text{ K}$",
      "**Målt:** De ti årene 2011–2020 var 1,1 grader varmere enn 1850–1900 (IPCC). Året 2025 var 1,4 grader over (Verdens meteorologiorganisasjon).",
      "**Hvorfor ikke likt?** Regningen gir temperaturen *til slutt*. Havet er tregt å varme, og det samlet seg opp omtrent 0,8 W/m² i snitt fra 2006 til 2018, nesten alt der. Dessuten er det flere ting med: Metan og andre gasser trekker opp, og partikler fra forbrenning reflekterer sollys og trekker ned. IPCC regner det samlede pådrivet i 2019 til 2,7 W/m².",
      "**Rimelig?** Ja. En formel med én logaritme treffer målingene innenfor noen tideler, og vi vet hva som mangler."] },
    { f: co2graf(), t: "Årssnitt fra Mauna Loa på Hawaii (NOAA). Målingene begynte i 1958. Merk at aksen begynner på 300." },
    { f: tempgraf(), t: "Globalt årssnitt (NASA). De små hoppene er mest naturlige svingninger i havet. Retningen er noe annet." },
    `### Hvordan vet vi at det er oss?

At to kurver stiger samtidig, beviser ingenting. Forskerne leter derfor etter fingeravtrykk, spor som ulike årsaker ville satt *ulikt*:

- **Lufta høyt oppe kjøles.** Stratosfæren, over 10–15 km, er blitt kaldere mens lufta under er blitt varmere. Var det sola som var blitt sterkere, ville begge blitt varmere. Med mer CO₂ venter vi nettopp det vi ser, fordi gassen der oppe stråler ut mer enn den tar opp. (Nederst i stratosfæren har tapet av ozon også bidratt.)
- **Karbonet er gammelt.** CO₂ fra kull og olje har en annen blanding av karbonisotoper enn den fra vulkaner og hav, og lufta endrer seg i den retningen.
- **Regnskapet går opp.** Vi vet omtrent hvor mye som er solgt og brent. Økningen i lufta er *under* halvparten. Resten er tatt opp av hav, jord og skog.
- **Sola er målt.** Satellittene har fulgt den siden slutten av 1970-tallet uten å finne noen økning som passer.

IPCC skrev i 2021 at det er utvetydig at menneskene har varmet opp atmosfæren, havet og landjorda. Beste anslag for vår del av oppvarmingen var 1,07 grader, altså omtrent hele.`,
    { visste: "91 % av den ekstra energien er gått i havet, bare 1 % i lufta (IPCC, 1971–2018). Det er varmekapasitet: Havet er tungt, og vann har høy $c$. Den globale temperaturen vi leser om i avisene, viser altså den minste posten i regnskapet. Et varmere hav utvider seg også, og det er en stor del av grunnen til at havnivået stiger.", navn: "Der varmen blir av" },
    { feil: "«Hullet i ozonlaget slipper inn varme, og derfor blir det varmere.»", rett: "Ozonlaget stopper ultrafiolett stråling. Det er et annet problem, med en annen årsak, og det er i ferd med å bli bedre fordi verden ble enig om å slutte med de gassene som ødela det." },
    { tenk: "Drivhus i en hage blir varme mest fordi glasset hindrer den varme lufta i å stige bort. Er «drivhuseffekten» da et dårlig navn?", svar: "Ja, egentlig. Atmosfæren hindrer ikke luft i å stige, den stråler. Men navnet er innarbeidet, og begge deler handler om at det slipper ut mindre energi ved samme temperatur." }
  ], oppg: [
    { grad: 2, sp: "Forklar med ord hvilken vei temperaturen går når:\na) sotpartikler legger seg på snø og is\nb) et stort vulkanutbrudd sender svovel høyt opp\nc) mengden metan øker\n\nSi for hver om det er det som kommer *inn*, eller det som går *ut*, som endres.", svar: "a) Varmere. Albedoen synker, mer tas opp (inn).\nb) Kaldere i et år eller to. Partiklene reflekterer sollys (inn).\nc) Varmere. Mindre slipper ut (ut)." },
    { grad: 3, sp: "Regn ut pådrivet fra CO₂ når mengden øker:\na) fra 280 til 350 ppm\nb) fra 350 til 420 ppm\n\nØkningen er 70 ppm begge gangene. Hvorfor er svarene ulike?", svar: "a) $5{,}35\\ln\\frac{350}{280} = 1{,}19$ W/m²\nb) $5{,}35\\ln\\frac{420}{350} = 0{,}98$ W/m²\nDet er *forholdet* som teller. 70 ppm er mindre å legge til når det er mye fra før." },
    { grad: 4, sp: "Klimasystemet tok opp 0,79 W/m² i snitt fra 2006 til 2018 (IPCC). Overflaten av jorda er $5{,}1 \\cdot 10^{14}$ m².\na) Hvor stor effekt er det?\nb) Menneskeheten bruker omtrent $6 \\cdot 10^{20}$ J i året. Sammenlign.\nc) Er det altså varmen fra motorer og ovner som varmer jorda?", svar: "a) $4{,}0 \\cdot 10^{14}$ W\nb) På et år: $1{,}3 \\cdot 10^{22}$ J, omtrent 20 ganger så mye.\nc) Nei. Hele energibruken vår er bare 5 % av dette. Det er det CO₂ gjør med strålingen, som betyr noe." },
    { grad: 5, sp: "En klassekamerat sier: «CO₂ er bare 0,04 % av lufta. Så lite kan ikke bety noe.» Lag et svar som bruker fysikk, og som ikke er nedlatende. Ta med en størrelse du kan regne ut.", svar: "Det er antall molekyler strålingen møter, som teller, ikke andelen. 99 % av lufta er usynlig for infrarødt, så de tynner ikke ut virkningen.\nOver hver kvadratmeter ligger det 10 tonn luft. 427 ppm av molekylene er CO₂, og det blir 6–7 kg per kvadratmeter.\nSammenligning: Litt blekk farger et helt glass vann, for vannet farger ikke selv." }
  ] },
  { navn: "Argumenter om klima", ferd: ["fy1-argument"], antall: [1, 1, 1, 1, 1], inn: [
    `I kapittel 6 fant vi at det går 4026 kWh mindre strøm til en tur med malmtoget når føreren bruker elektrisk brems og lar toget rulle. Hvor mye CO₂ sparer det? Det kommer an på hvem du spør, og ingen av dem trenger å lyve.`,
    { eks: "Regn ut hvor mye CO₂ de 4026 kilowattimene står for, når strømmen kommer fra vannkraft (11 g/kWh), fra gass (430 g/kWh) og fra kull (1000 g/kWh).", navn: "Samme strøm, tre svar", los: [
      "**Vann:** $4026 \\cdot 11\\text{ g} = 44\\text{ kg}$",
      "**Gass:** $4026 \\cdot 430\\text{ g} = 1{,}7\\text{ tonn}$",
      "**Kull:** $4026 \\cdot 1000\\text{ g} = 4{,}0\\text{ tonn}$",
      "**Hvilket er riktig?** Regner du med strømmen som faktisk lages i Nord-Norge og Nord-Sverige, er det nærmest 44 kg. Men sparer toget strøm, kan den sendes til et annet land og erstatte gass eller kull. Da er 1,7–4,0 tonn et bedre svar.",
      "**Rimelig?** Svaret varierer med en faktor 90, og regningen er riktig hver gang. Forskjellen ligger i *spørsmålet*. Den som oppgir et tall, må si hvilket som er stilt."] },
    `### Fysikken sorterer påstander

En påstand kan prøves i fire trinn: Hva påstås, helt nøyaktig? Er størrelsen riktig (effekt eller energi, hva det er per, hva som er utelatt)? Hvor kommer tallet fra? Følger konklusjonen av tallet?`,
    { tab: [["Kilde", "IPCC 2014", "UNECE 2021"], ["kull", "820", "1000"], ["gass", "490", "430"], ["solceller", "48", "37"], ["vannkraft", "24", "11"], ["vind på land", "11", "12"], ["kjernekraft", "12", "5"]], t: "Utslipp gjennom hele livsløpet, i gram CO₂-ekvivalenter per kWh. Midtre anslag fra FNs klimapanel og avrundede tall fra FNs økonomiske kommisjon for Europa." },
    `Tabellen viser to seriøse kilder som ikke er enige. Det er ikke mistenkelig. De har undersøkt ulike anlegg i ulike år. Likevel er *mønsteret* likt: Kull og gass ligger i hundrevis, alt annet i titalls. Den konklusjonen tåler usikkerheten. «Vindkraft er renere enn vannkraft» gjør det ikke.

Se også etter hvilke *år* som er med. Her er den samme måleserien to ganger:`,
    { f: kirsebaer(), t: "De samme NASA-målingene. Til venstre er 1998, et uvanlig varmt år, valgt som start." },
    `Den som bare viser tiåret 1998–2008, har ikke løyet om ett eneste punkt. Å velge ut akkurat de årene som passer, kalles å **plukke kirsebær**. Lærdommen gjelder begge veier: Den som viser fram ett ekstremt varmt år som bevis, gjør den samme feilen.

En påstand som kan prøves, er ikke det samme som et **verdispørsmål**:

- «Vindparken gir strøm til 6800 husstander.» Den kan regnes ut.
- «Den er verdt inngrepet i fjellet.» Det kan ikke regnes ut. Tall på strøm, areal, reindrift og utslipp hører med i samtalen, men hvordan de skal veies, er politikk. Der kan kloke folk være uenige uten at noen har regnet feil.`,
    { tab: [["Du hører", "Spør"], ["«Det var kaldt i påsken, så klimaet blir ikke varmere.»", "Vær er én uke på ett sted. Hva sier 30 år?"], ["«Strømbruken falt 2 %. Kampanjen virket.»", "Var vinteren mildere? Økte prisen?"], ["«Vi har 200 MW vind og 200 MW vann, så det er like mye.»", "Like stor effekt. Hvor mange timer i året?"], ["«Forskerne er usikre, så vi vet ingenting.»", "Hvor stor er usikkerheten? 2,5–4 grader er ikke 0."]], t: "Fire svake resonnementer og spørsmålet som avslører dem." },
    `Vindkraft har typisk en **kapasitetsfaktor** på 0,35, og et vannkraftverk kan ha 0,50. Da gir 200 MW $200 \\cdot 8760 \\cdot 0{,}35\\text{ MWh} = 613\\text{ GWh}$ i året fra vind og 876 GWh fra vann. Vannet kan dessuten spares til en kald kveld, og det er verdt noe som ikke står i tallet.`,
    { feil: "«Kilden er en miljøorganisasjon (eller et oljeselskap), så tallet er galt.»", rett: "Hvem som sier det, er en grunn til å sjekke, ikke et motbevis. Gå til kilden de bruker, og se om andre har funnet det samme. IPCC, NASA, NOAA, NVE og SSB sier alltid hvor tallene kommer fra." },
    { snakk: "Finn en overskrift om energi eller klima fra den siste uken. Del påstanden i det som kan måles, og det som er et valg. Hva måtte du vite for å avgjøre den første delen?" },
    { tenk: "Hvorfor er en forsker som sier «2,5 til 4 grader», mer til å stole på enn en som sier «3,14 grader»?", svar: "Den første forteller hvor godt det er kjent. Den andre later som om usikkerheten er på hundredeler. Regelen fra kapittel 1 gjelder også her: Et tall uten usikkerhet er bare halve svaret." }
  ], oppg: [
    { grad: 2, sp: "Hvilke av disse kan prøves med fysikk, og hvilke er verdispørsmål?\na) En elbil bruker mindre energi per kilometer enn en bensinbil.\nb) Norge bør bygge kjernekraft.\nc) Kjernekraft har lave utslipp per kWh.\nd) Vi skylder barna våre et stabilt klima.", svar: "a) og c) kan prøves. b) og d) er verdispørsmål, men svaret på b) bør bygge på ting som kan prøves." },
    { grad: 3, sp: "En søyle viser 47 TWh ett år og 49 TWh neste. Aksen begynner på 46.\na) Hvor mange ganger så høy er den andre søylen på tegningen?\nb) Hvor stor er økningen i virkeligheten?\nc) Når er det greit å la en akse begynne et annet sted enn null?", svar: "a) 3 ganger\nb) $\\frac{2}{47} = 4{,}3$ %\nc) I en linjegraf der det er *endringen* man vil se, når aksen er tydelig merket. En søyle skal begynne på null, for der er det lengden som leses." },
    { grad: 4, sp: "«Norge slipper ut 0,1 % av verdens CO₂. Derfor har det ingenting å si hva vi gjør.» Skill mellom det som er fakta, det som er et resonnement, og det som er en verdi. Finn det beste argumentet for og det beste argumentet mot.", svar: "Fakta: Andelen kan sjekkes, og er omtrent riktig for utslipp *i* Norge. Olje og gass vi selger, telles der de brennes.\nResonnement: «Liten andel, altså ingen betydning.» Da kan alle små land og hver by si det samme.\nFor: Tiltak bør settes inn der de virker mest.\nMot: Summen består bare av små andeler, og teknologi og avtaler smitter.\nHvem som *bør* ta byrden, er en verdi." },
    { grad: 5, sp: "Et transportselskap skriver: «Malmtoget lager mer strøm enn det bruker og er derfor klimapositivt.» Vurder påstanden med det du vet fra kapittel 4, 6 og 9. Skriv et svar på 8–10 setninger.", svar: "Et godt svar har med:\nNedover med full last kan toget gi mer til ledningen enn det tar. Energien kommer fra høyden til lasten.\nTur og retur må regnes sammen, og de tomme vognene skal opp igjen.\n«Klimapositivt» betyr at utslippene totalt går ned. Da må man vite hva strømmen erstatter, og ha med bygging av tog, linje og gruve.\nEt bedre utsagn: Toget bruker svært lite netto energi per tonn, og strømmen har lave utslipp.\nHva som skal måles, og hva som er reklame." }
  ] },
  { navn: "Test deg selv", km: "KM5129 KM5130 KM5135 KM5136 KM5137", inn: [
    `Nesten alle oppgavene i dette kapitlet er den samme oppgaven: Hva kommer inn, hva går ut, og ved hvilken temperatur er de like?

### Hvilken formel?`,
    { tab: [["Du vil vite", "Bruk"], ["hvor strålingen er sterkest", "$\\lambda_{\\text{topp}}T = a$"], ["hvor mye en flate stråler ut", "$M = \\epsilon\\sigma T^4$"], ["effekten fra hele tingen", "$P = MA$"], ["effekt per m² langt unna", "$E = \\frac{P}{4\\pi r^2}$"], ["temperaturen til en planet", "$(1-A)\\frac{S}{4} = \\sigma T^4$"], ["virkningen av mer CO₂", "$\\Delta F = 5{,}35\\ln\\frac{C}{C_0}$"]], t: "I de to første og den femte må temperaturen være i kelvin. Merk at A er areal i den tredje linja og albedo i den femte." },
    `### Vanlige feller

- **Celsius i fjerde potens.** Feilen er enorm og lett å oppdage: Gjør alltid et overslag.
- **To lambdaer.** I Wiens lov er $\\lambda$ en bølgelengde. I $\\Delta T = \\lambda \\Delta F$ er det klimafølsomheten.
- **Albedo på feil side.** $A$ er det som går *tilbake*. Det som tas opp, er $1 - A$.
- **Bare den ene veien.** En ting i et rom både sender og mottar. Netto er differansen av to fjerdepotenser, *ikke* $\\sigma(T_1 - T_2)^4$.
- **Drivhuseffekt og klimaendring.** Den første er naturlig og holder jorda beboelig. Den andre er at vi forsterker den.`,
    { eks: "Et hjul på 160 °C avgir omtrent 9,3 kW når det ruller i luft på 5 °C. Regn med at overflaten er 1,6 m² (vårt anslag), og at emissiviteten for rustent stål er 0,9.\n\na) Hvor stor del av varmen går som stråling?\n\nb) Hvor varmt ville hjulet blitt hvis det ikke var luft, og bremsen ga 14,9 kW?", navn: "Et hjul uten luft", los: [
      "**Kelvin:** 433 K og 278 K.",
      "**a)** $P = 0{,}9 \\cdot 5{,}67 \\cdot 10^{-8} \\cdot (433^4 - 278^4) \\cdot 1{,}6\\text{ W} = 2{,}4\\text{ kW}$. Det er en firedel av 9,3 kW. Lufta tar resten.",
      "**b)** Uten luft må alt ut som stråling. I balanse, uten noe som stråler tilbake: $14\\,900 = 0{,}9 \\cdot 5{,}67 \\cdot 10^{-8} \\cdot 1{,}6 \\cdot T^4$.",
      "$T^4 = 1{,}82 \\cdot 10^{11}\\text{ K}^4$, og $T = 654\\text{ K} = 380$ °C.",
      "**Rimelig?** Det er varmere enn de 253 gradene vi fant med luft, og det skal det være. Forskjellen er mindre enn mange ville gjettet. Fjerde potens gjør at strålingen tar over når det blir varmt."] },
    `Dermed kan vi følge energien helt til enden. En firedel av varmen forlater hjulet som infrarødt. Den treffer snø, fjell og tunnelvegger, som er nesten svarte for slik stråling, og varmer dem litt. Resten går til lufta. Fjell og luft stråler videre, og etter noen timer eller dager går energien ut i verdensrommet fra lufta høyt oppe, som en del av de 240 wattene per kvadratmeter. Der ute er det ingenting som stopper den.

### To svar på samme spørsmål

*«Hva skjer med temperaturen på jorda hvis vi får mer CO₂ i lufta, og hvorfor?»*`,
    { les: "Middels svar", tekst: "Det blir varmere, fordi CO₂ er en drivhusgass. Sollyset kommer inn, og varmen blir reflektert tilbake av gassene i stedet for å slippe ut. Jo mer CO₂, jo mer varme blir fanget, og derfor stiger temperaturen." },
    { les: "Godt svar", tekst: "Det blir varmere. I balanse sender jorda ut like mye som den tar opp, omtrent 240 W/m². CO₂ tar opp infrarød stråling og sender ut igjen i alle retninger, så strålingen som når rommet, kommer fra luft noen kilometer oppe. Med mer CO₂ kommer den fra et høyere og kaldere lag, og kaldere luft stråler mindre. Da går det ut mindre enn det kommer inn, og jorda varmes til det er balanse igjen. En dobling gir et pådriv på omtrent 4 W/m² og rundt 3 grader, men med usikkerhet fra 2,5 til 4, særlig på grunn av skyene. At det skjer, er sikrere enn nøyaktig hvor mye." },
    "Middelssvaret får retningen riktig, men gassene *reflekterer* ikke. De tar opp og stråler ut. Det mangler også balansen, og et tall. Det gode svaret forklarer hvorfor det *stopper* ved en ny temperatur, og skiller mellom det som er sikkert og det som er usikkert.",
    { les: "Togets regnskap, etter kapittel 9", tekst: `**Løst:** Hvordan man måler på et hjul i 50 km/h. Det sender selv ut svaret, og Stefan–Boltzmanns lov oversetter.

**Løst:** Hvor varmen fra bremsene ender. Den blir infrarød stråling og forlater jorda.

**Nytt:** Støvet langs linja gjør snøen mørk. Den tar opp nesten fem ganger så mye sol som ren snø.

**Åpent:** Vi kan altså lese av temperaturen på noe uten å være der. Kan vi også lese av hva det er *laget* av? Med det spørsmålet forlater vi skinnene en stund.` }
  ], oppg: [
    { grad: 2, sp: "En kokeplate har en diameter på 18 cm og er 450 °C. Emissiviteten er 0,95.\na) Hvor ligger toppen av strålingen?\nb) Hvor stor effekt stråler den ut oppover?", svar: "a) $\\frac{2{,}90 \\cdot 10^{-3}}{723} = 4{,}0$ µm\nb) $A = \\pi \\cdot 0{,}090^2 = 0{,}0254$ m²\n$P = 0{,}95 \\cdot \\sigma \\cdot 723^4 \\cdot A = 0{,}37$ kW" },
    { grad: 3, sp: "Et vindu på 2,0 m² er 12 °C på innsiden. Du sitter ved siden av det i et rom der alt annet er 21 °C.\na) Hvor mye mindre stråling sender vinduet ut enn en like stor bit av veggen?\nb) Hvorfor føles det kaldt, enda lufta er 21 °C?", svar: "a) $0{,}95\\sigma(294^4 - 285^4) \\cdot 2{,}0 = 94$ W\nb) Huden din får mindre stråling fra den siden og mister derfor mer netto. Kald luft som synker langs glasset, kommer i tillegg." },
    { grad: 4, sp: "En planet går rundt en stjerne med halvparten av effekten til sola. Planeten har albedo 0,30, som jorda.\na) Hvor langt fra stjernen må den gå for å få like mye stråling som jorda, målt i avstander mellom jorda og sola?\nb) Er det nok til å si at planeten er beboelig? Begrunn.", svar: "a) $\\frac{0{,}5}{r^2} = 1$ gir $r = 0{,}71$ ganger avstanden.\nb) Nei. Den effektive temperaturen blir som vår, men uten å kjenne atmosfæren vet vi ikke hvor varmt det er ved bakken. Venus er et godt moteksempel." },
    { grad: 5, sp: "Planlegg et forsøk som viser at strålingen fra en lampe avtar med kvadratet av avstanden. Du har en glødepære (ikke LED), et lite solcellepanel eller en lysmåler, og et målebånd.\na) Hva måler du, og hva tegner du for å få en rett linje?\nb) Hva er de to viktigste feilkildene, og hvordan møter du dem?\nc) Hvorfor stemmer ikke loven tett inntil lampen?", svar: "a) Lysstyrken $E$ ved minst seks avstander $r$. Tegn $E$ mot $\\frac{1}{r^2}$. Rett linje gjennom origo støtter loven.\nb) Annet lys: Mål i mørke, og trekk fra det måleren viser når lampen er av. Refleks fra bord og vegger: svart papir. Avstanden måles til glødetråden, ikke til glasset.\nc) Loven gjelder en kilde som er liten sammenlignet med avstanden." }
  ] }
  ],
  sam: ["Alt stråler. $M = \\epsilon\\sigma T^4$, med $T$ i kelvin. Dobbel temperatur gir 16 ganger så mye.", "Toppen av strålingen ligger ved $\\lambda = \\frac{a}{T}$. Varmere betyr kortere bølgelengde.", "Albedo er andelen sollys som reflekteres. En god mottaker er en god utstråler.", "Uten atmosfære ville jorda vært 255 K. Den er 288 K på grunn av drivhuseffekten.", "Mer CO₂ løfter nivået der strålingen slipper ut. Der er det kaldere, så mindre går ut, og jorda varmes til ny balanse.", "Skill det som kan måles, fra det som er en verdi. Oppgi hva tallet gjelder, og hvor sikkert det er."],
  samf: samfig9() }
]];
}
