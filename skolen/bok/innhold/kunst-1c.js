/* Kunst og håndverk 1, kapittel 4 (kjenne og forme) og 5 (klippe, lime og sy). Rammen og sporene er forklart øverst i kunst-1.js. */
BOKER["kunst-1"].mer = [...(BOKER["kunst-1"].mer || []), () => {
const T1 = BOKER["kunst-1"].v(), { S, P, C, E, R, G, lem, TX, EM, fig, klipp, hode, person, selma, selhode, ark, tegn, scene, boble, sol, sky, FF, N, midt, staa, strek, flate, felt0, U, pp, hodet, SELM, folk, kokk, steg, pil, ramme, linjer2, kort, strekark, kasser, jn, felt, vk, vt, midtN, tk, kunst,
  RAD, GUL, RO, BL, GR, OR, LI, BOKST, bst, flis, rekka, kassa, doren, pakka, bordet, arkpaa, glass, klatt, pensel, arbeid } = T1;
const papir = (b = 52, h = 74, f = "#fffef8", n = 1) => fig(90, 90, [...Array(n)].map((_, i) => R(45 - b / 2 - (n - 1) * 3 + i * 6, 45 - h / 2 - (n - 1) * 3 + i * 6, b, h, f, 2, 3)).join(""), "Papir", 90);
const LE = "#b79c8a", LEM = "#8c7363", sp = id => F.stoffprove(id);
/* ---------- Kjenne ---------- */
const posen = (f = "#7d52a8") => P("M-70 0C-96 -60 -70 -120 -40 -138H40C70 -120 96 -60 70 0Z", f, 3.4) + P("M-46 -138Q0 -122 46 -138L56 -164Q0 -148 -56 -164Z", "#9a75c4", 3.4) + strek("M-44 -138Q0 -122 44 -138", GUL, 6) + strek("M-46 -96q10 40 -4 80M40 -100q-6 40 8 84", "#5f3a88", 4);
const kjenner = () => scene(1000, 450, felt0(0, 0, 1000, 450, "#fdf0d5") + felt0(0, 320, 1000, 130, "#e2b377") + strek("M0 320H1000", S, 3) + (() => { const q = kokk("omar", 250, 320, 1.6, { oye: "lukket", munn: "smil", v: [-34, 8], h: [92, -10] }); return q[0] + G(420, 410, 1.24, posen()) + q[1] + P("M386 236Q420 226 456 238L450 262Q420 250 392 262Z", "#9a75c4", 0); })() + boble(360, 24, 300, 86, "Mykt … og litt ru!", { til: [-160, 46], s: 30 }) + kokk("leo", 720, 320, 1.5, { munn: "ler", v: [-30, 10], h: [32, 8] }).join("") + G(850, 436, 1.05, selma({ lue: null, munn: "ler" })), "Omar har øynene lukket og hånda ned i en pose. Leo og Selma venter på svaret.");
const MOTS = [["ull", "raaull", "myk"], ["stein", "stein", "hard"], ["glass", "glass", "glatt"], ["bark", "bark", "ru"]];
const kjennekart = () => kort([[sp("raaull"), "ull: myk"], [sp("stein"), "stein: hard"], [sp("glass"), "glass: glatt"], [sp("tovet"), "tovet ull: tett"], [sp("papp"), "papp: stiv"], [sp("metalltraad"), "ståltråd: kan bøyes"]], { kol: 3, h: 250, s: 31, f: ["#fff6e0", "#eaf5fb", "#f0f8ea"], alt: "Seks materialer og hvordan de kjennes" });
const blad = (x, y, s, f = "none", snu = 0, w = 3) => `<g transform="translate(${x} ${y}) rotate(${snu}) scale(${s})">` + P("M0 60C-46 34 -44 -26 0 -62C44 -26 46 34 0 60Z", f, w) + strek("M0 84V-54M0 34L-24 14M0 34L24 14M0 8L-27 -12M0 8L27 -12M0 -18L-18 -34M0 -18L18 -34", S, w) + "</g>";
const gnidd = (x, y, s, f, snu = 0, andel = 1) => `<g transform="translate(${x} ${y}) rotate(${snu}) scale(${s})">` + klipp(`<path d="M0 60C-46 34 -44 -26 0 -62C44 -26 46 34 0 60Z"/>`, strek([...Array(Math.round(22 * andel))].map((_, i) => `M-50 ${58 - i * 6}l100 -8`).join(""), f, 3.4, 'opacity=".5"')) + (andel > .9 ? strek("M0 84V-54M0 34L-24 14M0 34L24 14M0 8L-27 -12M0 8L27 -12M0 -18L-18 -34M0 -18L18 -34", f, 5) + `<path d="M0 60C-46 34 -44 -26 0 -62C44 -26 46 34 0 60Z" fill="none" stroke="${f}" stroke-width="3.500"/>` : "") + "</g>";
const BLADB = [
  steg("", {}, "", blad(90, 110, .8, "#8fc47a", -20) + blad(170, 130, .72, "#e0a23c", 14) + blad(240, 104, .6, "#d8755a", 40), { benk: 40, farge: "gronn", alt: "Tre blader ligger med undersiden opp" }),
  steg("", {}, "", blad(110, 130, .74, "#8fc47a", -14) + blad(196, 132, .7, "#e0a23c", 16) + R(46, 60, 208, 142, "#fffef8", 2, 3, 'fill-opacity=".72"') + pil("M270 40Q276 70 262 92"), { benk: 40, farge: "blaa", alt: "Et tynt ark ligger over bladene" }),
  steg("", {}, "", R(46, 60, 208, 142, "#fffef8", 2, 3) + gnidd(110, 130, .74, GR, -14) + gnidd(196, 132, .7, OR, 16, .5) + `<g transform="translate(222 100) rotate(70)">` + R(-32, -9, 64, 18, OR, 4, 2.6) + "</g>", { benk: 40, farge: "gul", alt: "Fargestiften ligger på siden og gnis over arket. Bladet kommer fram." }),
  steg("una", { munn: "ler", v: [-56, -30], h: [56, -30] }, "", R(90, 96, 120, 90, "#fffef8", 2, 3) + gnidd(126, 140, .44, GR, -14) + gnidd(172, 140, .42, OR, 16), { farge: "rosa", alt: "Una holder opp et bilde med to blader" })
];
/* ---------- Leire ---------- */
const skaal = (x, y, s = 1, prikk = false) => G(x, y, s, P("M-62 -58C-62 -12 -40 0 0 0C40 0 62 -12 62 -58Z", LE, 3) + E(0, -58, 62, 17, LE, 3) + E(0, -56, 50, 11, "#8a7060", 2.4) + (prikk ? [-40, -20, 0, 20, 40].map(q => C(q, -26 + Math.abs(q) * -.12, 4.500, "#7a6152", 0)).join("") : ""));
const SK = { skall: P("M-58 0C-58 -58 58 -58 58 0Z", LE, 3), hode: (x, y) => E(x, y, 20, 16, LE, 3), bein: (x, y) => R(x - 11, y - 12, 22, 24, LE, 8, 3) };
const skilp = (x, y, s = 1, { m = true, ansikt = true } = {}) => G(x, y, s, SK.bein(-38, -6) + SK.bein(38, -6) + P("M58 -14Q76 -18 82 -10L60 -4Z", LE, 3) + P("M-50 -12Q-84 -8 -86 -30Q-84 -48 -64 -46Q-46 -42 -44 -24Z", LE, 3) + P("M-60 -8C-60 -70 60 -70 60 -8Z", LE, 3) + (m ? [[-28, -26], [0, -38], [28, -26], [-10, -18], [14, -18]].map(([a, b]) => C(a, b, 7, "none", 0, `stroke="${LEM}" stroke-width="3"`)).join("") : "") + (ansikt ? C(-70, -34, 2.8, S, 0) + strek("M-80 -22q6 6 12 2", S, 2.4) : ""));
const riss = (x, y) => strek(`M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16M${x} ${y - 10}v20`, "#5c493d", 2.6);
const SKILP = [
  steg("", {}, "", C(66, 104, 34, LE, 3) + C(140, 112, 18, LE, 3) + [0, 1, 2, 3].map(i => C(190 + (i % 2) * 40, 96 + Math.floor(i / 2) * 40, 13, LE, 3)).join("") + C(140, 170, 9, LE, 3) + TX(66, 176, "stor", { s: 22 }) + TX(210, 184, "fire små", { s: 22 }), { benk: 40, farge: "gul", alt: "Én stor kule, én middels, fire små og en bitte liten" }),
  steg("mira", { oye: "ned", v: [-40, 20], h: [40, 20] }, G(150, 214, 1.1, SK.skall), "", { farge: "blaa", alt: "Mira trykker den store kula til et skall" }),
  steg("", {}, "", G(110, 170, 1.2, SK.skall) + riss(52, 158) + riss(168, 158) + riss(80, 164) + riss(140, 164) + C(236, 140, 20, LE, 3) + riss(230, 140) + N(vk("modellerpinner"), 180, 54, 66) + vt("slikker", 252, 200, 64), { benk: 40, farge: "gronn", alt: "Kryss er risset der delene skal møtes. Ved siden av står en kopp med slikker." }),
  steg("", {}, "", skilp(152, 188, 1.18, { m: false, ansikt: false }) + pil("M24 100Q44 104 56 122") + pil("M150 66V96"), { benk: 40, farge: "rosa", alt: "Hodet, beina og halen er trykket fast" }),
  steg("mira", { oye: "ned", v: [-52, 6], h: [38, -8] }, skilp(148, 224, .9), vt("modellerpinner", 196, 156, 40, { snu: 20 }), { farge: "lilla", alt: "Mira trykker mønster i skallet" }),
  steg("", {}, "", R(60, 168, 180, 14, "#d9a466", 3, 2.6) + skilp(150, 168, .92) + G(246, 74, .8, sol(26)) + strek("M60 74q14 -10 28 0t28 0M60 96q14 -10 28 0t28 0", "#8fb6d2", 4), { benk: 110, farge: "blaa", alt: "Skilpadden står og tørker" })
];
const leirebord = () => bordet({ l: [["una", 190, { munn: "ler", v: [-26, 12], h: [26, 12] }], ["leo", 410, { munn: "tunge", oye: "ned", v: [-24, 6], h: [24, 6] }], ["mira", 620, { munn: "smil", oye: "ned", v: [-34, 12], h: [34, 12] }], ["omar", 830, { munn: "ler", v: [-30, 6], h: [30, 4] }]], ting: C(190, 372, 32, LE, 3) + skaal(410, 400, .82) + skilp(620, 420, .82) + G(830, 402, 1, R(-86, -16, 172, 18, LE, 9, 3)) + G(60, 470, 1, R(-46, -52, 92, 52, LE, 6, 3) + strek("M-46 -40H46M-20 -52V0", LEM, 2.4)) + vt("slikker", 730, 470, 80) + vt("svamp", 500, 478, 70), alt: "Una ruller en ball av leire. Leo lager en skål, Mira en skilpadde og Omar en pølse." });
const trilyd = () => kort([[(x, y) => C(x, y, 50, LE, 3) + strek(`M${x - 26} ${y - 18}q12 -16 30 -16`, "#d5c0b1", 5), "ball"], [(x, y) => R(x - 90, y - 18, 180, 36, LE, 18, 3) + strek(`M${x - 66} ${y - 6}h80`, "#d5c0b1", 5), "pølse"], [(x, y) => E(x, y + 10, 96, 30, LEM, 3) + E(x, y, 96, 30, LE, 3), "plate"]], { h: 230, s: 38, f: "#fbf5ee", alt: "Tre former i leire: ball, pølse og plate" });
/* ---------- Klippe, lime og sy ---------- */
const sjoSelma = (x, y, s) => G(x, y, s, selma({ lue: null, munn: "ler" }));
const collage = (n = 9, x = 0, y = 0, s = 1) => G(x, y, s, felt0(0, 0, 200, 140, "#bfe3f5") + (n > 1 ? P("M0 80q16 -14 33 0t33 0t33 0t33 0t34 0t34 0V140H0Z", "#5fa8d6", 2) : "") + (n > 2 ? P("M0 104q20 -12 40 0t40 0t40 0t40 0t40 0V140H0Z", "#2f6fb5", 2) : "") + (n > 3 ? P("M70 92C64 60 84 44 102 46C122 48 132 66 126 92Z", "#a9b4c2", 2.4) + C(92, 64, 3, S, 0) + C(110, 64, 3, S, 0) + E(101, 74, 6, 4, S, 0) + strek("M92 78l-20 -4M92 82l-20 4M110 78l20 -4M110 82l20 4", S, 1.6) : "") + (n > 4 ? C(168, 28, 16, GUL, 2.4) + G(36, 118, .55, FF.fisk(OR)) : ""));
const COLL = [
  steg("", {}, "", P("M40 70l40 -10l24 14l-6 36l-40 8l-24 -20Z", "#5fa8d6", 3) + P("M122 60l44 6l10 30l-34 16l-26 -14Z", "#a9b4c2", 3) + P("M200 64l50 -4l12 34l-32 20l-36 -16Z", GUL, 3) + P("M70 140l54 -6l8 34l-44 16l-28 -16Z", "#2f6fb5", 3) + P("M170 136l60 4l4 36l-50 6l-20 -22Z", OR, 3), { benk: 40, farge: "gul", alt: "Fem biter av farget papir ligger i haug" }),
  steg("leo", { oye: "ned", v: [-24, 6], h: [30, 0] }, P("M96 196q18 -14 36 0t36 0V228H96Z", "#5fa8d6", 3), vt("saks", 186, 174, 62, { snu: 190 }), { farge: "blaa", alt: "Leo klipper en bølge" }),
  steg("", {}, "", R(48, 50, 204, 144, "#fffef8", 2, 3) + G(50, 52, 1, collage(4)) + pil("M262 90Q250 60 226 74"), { benk: 40, farge: "gronn", alt: "Alle bitene er lagt på arket, men ikke limt" }),
  steg("leo", { oye: "ned", v: [-34, 12], h: [34, 4] }, arkpaa(150, 206, 170, 62) + P("M96 208q14 -10 28 0t28 0t28 0V230H96Z", "#5fa8d6", 2.4), vt("limstift", 206, 168, 40), { farge: "rosa", alt: "Leo limer én bit om gangen" })
];
const nedibok = () => scene(1000, 460, felt0(0, 0, 1000, 460, "#fdf0d5") + felt0(0, 330, 1000, 130, "#e2b377") + strek("M0 330H1000", S, 3) + kokk("mira", 220, 330, 1.6, { oye: "ned", munn: "tunge", v: [-22, 0], h: [30, -8] }).join("") + P("M150 344l60 -14l30 40l-50 30Z", GR, 3) + vt("saks", 296, 330, 92, { snu: 190 }) + kokk("una", 520, 330, 1.6, { munn: "smil", oye: "ned", v: [-34, 14], h: [34, 10] }).join("") + arkpaa(520, 412, 220, 76, collage(4, -70, -46, .64)) + kokk("omar", 800, 330, 1.55, { munn: "ler", v: [-32, 4], h: [34, -6] }).join("") + vt("limstift", 870, 372, 58) + [[90, 420, RO], [380, 424, BL], [660, 430, GUL], [930, 430, LI]].map(([x, y, f], i) => `<g transform="translate(${x} ${y}) rotate(${i * 31})">` + P("M-24 -10L16 -16L26 8L-12 16Z", f, 2.6) + "</g>").join(""), "Mira klipper en grønn bit. Una legger biter på et ark, og Omar har limstiften.");
const klippebaner = () => ark(1000, 650, [["M120 70H880"], ["M120 210L250 150L380 210L510 150L640 210L770 150L880 200"], ["M120 340q63 -80 126 0t126 0t126 0t126 0t126 0t126 0"], ["M500 530m-170 0a170 110 0 1 1 340 0a170 110 0 1 1 -340 0"]].map(([d], i) => strek(d, S, 5, 'stroke-dasharray="16 12"') + N(vk("saks"), 14, [70, 200, 330, 530][i] - 44, 88)).join(""), "Fire stiplede linjer å klippe etter: rett, sikksakk, bølger og en rundt form");
const FI = (x, y, b, h, f, o = "") => R(x, y, b, h, f, 4, 3, o);
const sting = (x, y, b, n, f = "#fff", w = 5) => [...Array(n)].map((_, i) => strek(`M${rd(x + b * (i + .12) / n)} ${y}h${rd(b * .62 / n)}`, f, w)).join("");
const loddsting = (x, y, h, n, f = "#fff", w = 5) => [...Array(n)].map((_, i) => strek(`M${x} ${rd(y + h * (i + .16) / n)}v${rd(h * .6 / n)}`, f, w)).join("");
const pung = (x, y, s = 1, { lukket = true, knapp = true } = {}) => G(x, y, s, R(-60, 0, 120, 100, RO, 5, 3) + loddsting(-51, 6, 90, 5) + loddsting(51, 6, 90, 5) + (lukket ? R(-60, 0, 120, 58, "#c2382a", 5, 3) + (knapp ? C(0, 44, 11, GUL, 3) + C(-3, 44, 1.800, S, 0) + C(3, 44, 1.800, S, 0) : "") : R(-60, -60, 120, 60, "#c2382a", 5, 3)));
const PUNG = [
  steg("", {}, "", FI(104, 50, 72, 156, RO) + strek("M104 86H176M104 146H176", "#fff", 3, 'stroke-dasharray="7 7"') + TX(204, 75, "6 cm", { s: 20, a: "start" }) + TX(204, 123, "10 cm", { s: 20, a: "start" }) + TX(204, 183, "10 cm", { s: 20, a: "start" }) + TX(76, 134, "26", { s: 20 }), { benk: 40, farge: "gul", alt: "En lang filtbit, 12 centimeter bred og 26 centimeter lang, med to brettelinjer" }),
  steg("", {}, "", FI(100, 48, 100, 50, "#c2382a") + FI(100, 98, 100, 88, RO) + pil("M236 190Q258 146 222 112") + vt("knappenaal", 100, 140, 34) + vt("knappenaal", 200, 140, 34), { benk: 40, farge: "blaa", alt: "Den nederste delen er brettet opp til en lomme" }),
  steg("", {}, "", FI(70, 74, 160, 118, RO) + loddsting(84, 78, 60, 4) + `<g transform="translate(92 152) rotate(64)">` + strek("M-38 0H24", "#8c94a8", 6) + "</g>" + strek("M84 136Q60 160 40 130", "#fff", 4) + TX(168, 142, "opp, ned", { s: 26, f: "#fff" }), { benk: 40, farge: "gronn", alt: "En side sys med forsting, opp og ned" }),
  steg("una", { munn: "ler", v: [-40, 0], h: [40, 0] }, "", pung(150, 116, .92, { knapp: false }), { farge: "rosa", alt: "Una viser den ferdige pungen" })
];
const syrom = () => scene(1000, 460, felt0(0, 0, 1000, 460, "#e8eefb") + felt0(0, 340, 1000, 120, "#d9b07c") + strek("M0 340H1000", S, 3) + R(330, 30, 340, 150, "#fff", 8, 3) + felt0(342, 42, 316, 126, "#22335c") + [[380, 70], [450, 100], [540, 66], [610, 110], [500, 140], [400, 130]].map(([a, b]) => C(a, b, 3.4, "#fff", 0)).join("") + C(620, 72, 14, "#fdf3c8", 0) + strek("M500 30V180", "#fff", 8)
  + G(200, 446, 1.7, person("omar", { rullestol: true, oye: "ned", munn: "smil", v: [-6, -74], h: [30, -66] })) + G(236, 330, 1, `<g transform="rotate(-8)">` + R(-34, -26, 68, 52, BL, 4, 3) + sting(-30, -14, 60, 4) + "</g>") + G(520, 448, 1.55, person("una", { munn: "tunge", oye: "ned", v: [-10, -72], h: [48, -92] })) + G(518, 338, 1, R(-30, -22, 60, 48, GR, 4, 3) + sting(-26, -10, 52, 4)) + strek("M548 328Q580 320 596 304", "#fff", 4) + strek("M596 304l18 -14", "#8c94a8", 5) + G(800, 450, 1.35, selma({ lue: null, munn: "smil", v: [-50, -40], h: [56, -30] })) + N(vk("naalepute"), 660, 356, 90) + boble(700, 90, 280, 84, "Jeg teller nåler.", { til: [-20, 70], s: 30 }), "Omar og Una syr om kvelden. Selma passer på nålputa.");
const syark = () => ark(1000, 480, [90, 210].map(y => [...Array(12)].map((_, i) => C(80 + i * 76, y, 8, S, 0)).join("")).join("") + [...Array(3)].map((_, i) => strek(`M${80 + i * 152} 90h76`, RO, 9)).join("") + strek("M80 210h76", RO, 9) + "M".slice(1) + [0, 1].map(r => P(`M${150 + r * 400} 300h300v150h-300Z`, "#fff", 3) + [...Array(6)].map((_, i) => C(180 + r * 400 + i * 48, 324, 5, S, 0) + C(180 + r * 400 + i * 48, 426, 5, S, 0)).join("")).join(""), "To rader med prikker og to lapper med hull rundt kanten");
return [
{ navn: "Kjenn og form",
  laer: ["Kjenne forskjell på **materialer** med hendene.", "Forme leire til en **ball**, en **pølse** og en **plate**.", "Få to leirbiter til å **sitte sammen**."],
  inn: [
    { f: pakka("L"), t: "Den fjerde onsdagen. Kassa er tung!" },
    "Oppi ligger noe pakket inn i en våt klut. Det er en **L** av leire. Men den er i to biter.\n\nMira ser på merkene i leira. «Det er fingeravtrykk», sier Mira. «Og alle er etter den **samme** tommelen.»\n\n«En stor tommel», sier Omar og måler med sin egen."
  ],
  del: [
  { navn: "Se med hendene", ferd: ["kh1-kjenne"], km: "KM13516", antall: 0,
    inn: [
      "Lukk øynene. Ta på bordet, på genseren og på håret ditt. Er det **mykt** eller **hardt**? Er det **glatt** eller **ru**?",
      { f: kjenner(), t: "«Det er ulltøfla mi!» sier Selma." },
      "Det en ting er laget av, kaller vi **materiale**. Hvert materiale kjennes på sin måte.",
      { f: kjennekart(), t: "Seks materialer. Har dere noen av dem i rommet?" },
      { gjor: "**Dere trenger:** en pose og fem ting, for eksempel en kongle, en skje, en ulldott, en stein og en svamp.\n\n1. En av dere legger tingene i posen. Ikke noe som er spisst eller kan knuse!\n2. Stikk hånda ned. Ikke kikk.\n3. Si **to ord** om det du kjenner: mykt, hardt, glatt, ru, kaldt, varmt, tungt, lett.\n4. Gjett. Så tar du den opp.", navn: "Kjenneposen" },
      { feil: "På et museum må jeg ta på tingene for å se dem ordentlig.", rett: "På museum ser vi med **øynene**. Fingre lager merker. Hjemme og ute kan du kjenne på alt som er trygt." },
      "### Fingrene kan tegne\n\nLegg et blad under et ark, og gni. Da kommer alt det ujevne fram, også det du nesten ikke så.",
      { f: arbeid({ tittel: "Bladbildet", blir: "ett bilde", tid: "20 min", bilde: fig(200, 160, R(6, 6, 188, 148, "#fffef8", 3, 3) + gnidd(52, 78, .7, GR, -16) + gnidd(104, 82, .74, OR, 6) + gnidd(154, 80, .62, RO, 22), "Et bilde av tre blader", 200),
        trenger: [["blader som **ligger på bakken**", fig(90, 90, blad(32, 40, .5, "#8fc47a", -16) + blad(62, 44, .46, "#e0a23c", 20), "Blader", 90)], ["tynt papir, A4", papir()], ["fargestifter uten papir på", fig(90, 90, [RO, OR, GR].map((f, i) => `<g transform="translate(45 ${26 + i * 20}) rotate(${-6 + i * 5})">` + R(-32, -8, 64, 16, f, 4, 2.6) + "</g>").join(""), "Fargestifter", 90)]],
        steg: [["Legg bladene med **undersiden opp**. Der er årene tydeligst.", BLADB[0]], ["Legg arket over. Hold det stille med den ene hånda.", BLADB[1]], ["Legg fargestiften **på siden**, og gni lett. Se, der kommer det!", BLADB[2]], ["Flytt arket, bytt farge, og gni et blad til.", BLADB[3]]],
        ferdig: "du kan se åre for åre i minst to blader.", galt: "Ble det grøt? Da flyttet arket seg. Be noen holde, eller fest hjørnene med litt teip.", ditt: "Gni på andre ting: en mynt, en heklet duk, sålen på skoen. Lag et kart over alt du fant.", bytt: "En myk blyant som ligger på siden, virker også." }) },
      "Den lille, blå flodhesten er nesten **fire tusen år** gammel. Hvordan tror du den kjennes?",
      { f: kunst("flodhest", { h: 300 }) },
      { snakk: "Er den glatt eller ru? Kald eller varm? Se etter plantene på kroppen. Hvor bor en flodhest?", navn: "Se etter" },
    ],
    oppg: [
      { grad: 1, sp: "Mykt eller hardt? Trekk strek til riktig kasse.", svar: "Mykt: ull, svamp og garn. Hardt: stein, hammer og spiker.", f: kasser([sp("raaull"), sp("stein"), vk("svamp"), vk("hammer"), vk("garnnoste"), vk("spiker")], [["mykt", null, "#fdeeea"], ["hardt", null, "#e8eef5"]], { h: 380 }) },
      { grad: 2, sp: "Finn noe **glatt** og noe **ru**. Legg det under arket, og gni med blyanten i rammene.", svar: "Det ru gir mange merker. Det glatte gir nesten ingen.", f: felt(["glatt", "ru"], { h: 290 }), bred: true },
      { grad: 3, sp: "Tenk på en ting i posen: «Den er hard. Den er ru. Den vokser på et tre, og den har mange skjell.» Hva er det? Tegn den.", svar: "En kongle.", f: tegn(320), bred: true },
      { grad: 4, sp: "Hvorfor er en skje av metall og ikke av ull? Og hvorfor er en genser av ull og ikke av metall?", svar: "Skjea må være hard og tåle vann, så suppa blir der. Genseren må være myk og varm, og den må kunne bøye seg når du beveger deg." },
      { grad: 5, sp: "Lag en gåte om et materiale. Si tre ting om hvordan det kjennes, men ikke hva det er. Kan noen gjette?", svar: "For eksempel: «Det er tynt. Det kan rives. Du kan tegne på det.» Svaret er papir.", linjer: 3 }
    ] },
  { navn: "Leire i hendene", ferd: ["kh1-leire"], km: "KM13515", antall: 0,
    inn: [
      "**Leire** er myk jord fra bakken. Når den er våt, kan du forme den. Når den tørker, blir den hard.",
      { f: leirebord(), t: "Hvem ruller? Hvem klyper? Hvem triller?" },
      { f: trilyd(), t: "Nesten alt i leire begynner slik: Rull mellom hendene, trill på bordet, eller trykk flat." },
      "Leire er ikke lim. To biter løsner når de tørker, hvis du ikke gjør **alle tre** stegene:",
      { rad: [{ f: tk("skjote_leire", 1), t: "**1. Riss** kryss i begge bitene." }, { f: tk("skjote_leire", 2), t: "**2. Slikker** er leire rørt ut med vann." }, { f: tk("skjote_leire", 3), t: "**3. Trykk**, og glatt over kanten." }] },
      { regel: "- La leira tørke **sakte**, flere dager. Den er tørr når den er blitt lys og ikke lenger er kald mot kinnet.\n- Tørr leire tåler ikke vann. Skal den tåle det, må en voksen **brenne** den i en varm ovn.\n- Vask bordet med **våt klut**. Ikke kost tørt leirstøv, for det er ikke bra å puste inn.\n- Leire skal ikke i vasken. Skyll hendene i en bøtte først.", navn: "Når leira skal tørke" },
      { f: arbeid({ tittel: "Klypeskåla", blir: "én liten skål", tid: "30 min, og flere dager til å tørke", bilde: fig(200, 130, skaal(100, 112, 1.3, true), "En liten skål av leire", 200),
        trenger: [["leire så stor som en **mandarin**", fig(90, 90, C(45, 48, 30, LE, 3), "En ball av leire", 90)], ["litt vann", fig(80, 90, glass("#cfe6f5", 40, 80, 1.3), "Vannglass", 80)], ["ei plate å jobbe på", fig(90, 80, R(6, 26, 78, 34, "#d9a466", 3, 3) + strek("M16 38h40M30 48h44", "#b98a4c", 2.4), "Fjøl", 90)], ["våt svamp", vk("svamp")]],
        steg: [["Rull en ball mellom hendene.", tk("klypekopp", 1)], ["Trykk **tommelen** ned i midten. Stopp før du når bunnen.", tk("klypekopp", 2)], ["**Klyp** veggen, og drei litt. Klyp, drei, klyp, drei. Veggen skal være så tykk som lillefingeren din.", tk("klypekopp", 3)], ["Glatt sprekkene med en fuktig finger. Bank bunnen lett mot bordet, så skåla står støtt.", tk("klypekopp", 4)]],
        ferdig: "skåla står støtt, og veggen er omtrent like tykk overalt.", galt: "Ble veggen for tynn? Klem alt sammen til en ball, og begynn på nytt. Leira har ikke noe imot det.", ditt: "Trykk et mønster rundt kanten med en skrue, et skjell eller en gaffel.", bytt: "Bruk leire som tørker av seg selv. Skåla er til småting. Den tåler ikke vann eller mat." }) },
      { f: arbeid({ tittel: "Skilpadden", blir: "ett leirdyr", tid: "45 min, og flere dager til å tørke", bilde: fig(220, 130, skilp(118, 118, 1.2), "En skilpadde av leire", 220),
        trenger: [["leire så stor som et **eple**", fig(90, 90, C(45, 48, 32, LE, 3), "Leire", 90)], ["slikker", vk("slikker")], ["en pinne å **risse** med", vk("modellerpinner")]],
        steg: [["Del leira. Rull **én** stor kule, **én** middels, **fire** små og **en bitte liten**.", SKILP[0]], ["Trykk den store til et skall. Klem litt opp fra undersiden, så det ikke blir så tykt.", SKILP[1]], ["**Riss** kryss der delene skal sitte. Ta på **slikker**.", SKILP[2]], ["**Trykk** fast hodet, beina og halen. Glatt kantene.", SKILP[3]], ["Trykk mønster i skallet, og lag øyne.", SKILP[4]], ["La den tørke sakte. Ikke rør!", SKILP[5]]],
        ferdig: "du kan løfte skilpadden forsiktig uten at noe faller av.", galt: "Falt et bein av? Riss på nytt, ta på slikker, og trykk. Er leira helt tørr, kan en voksen lime.", ditt: "Skal den hete noe? Riss navnet på magen. Lag den om til et pinnsvin med pigger av små pinner.", bytt: "En gaffel kan risse like godt som en pinne." }) },
      "Denne krukka er mer enn **tre tusen år** gammel. Noen formet den av leire, malte en blekksprut på den og brente den.",
      { f: kunst("blekksprutkrukke", { maks: 250 }) },
      { snakk: "Hvor slutter armene? Følg en av dem med fingeren. Hvorfor passer en blekksprut så godt på en rund krukke?", navn: "Se etter" },
      "### L-en er ferdig\n\nRiss, slikker, trykk. Nå er L-en hel.",
      { f: rekka(4) },
      "«HUSL», leser Leo. «Det er ikke et ord.»\n\n«Ikke **ennå**», sier Una."
    ],
    oppg: [
      { grad: 1, sp: "Hva lager du først når du skal lage ei klypeskål? Skriv 1, 2, 3 og 4 i rutene.", svar: "Fra venstre: 2, 4, 1, 3. Ball, tommel, klyp, glatt.", f: kort([2, 4, 1, 3].map(n => [tk("klypekopp", n)]), { h: 300, rute: true }), bred: true },
      { grad: 2, sp: "Hva kan du lage av en ball? Og av en pølse? Tegn to ting i hver ramme.", svar: "Ball: skål, hode eller perle. Pølse: slange, hank eller bokstav.", f: felt(["av en ball", "av en pølse"], { h: 270 }), bred: true },
      { grad: 3, sp: "Hva må du huske når to biter skal sitte sammen? Tegn de tre stegene.", svar: "Riss kryss i begge, ta på slikker, og trykk sammen.", f: felt(["1", "2", "3"], { h: 200, s: 40 }), bred: true },
      { grad: 4, sp: "Leo lagde en elefant på mandag. Snabelen falt av på torsdag. Hva tror du Leo glemte?", svar: "Leo glemte å risse og ta på slikker. Når leira tørker, krymper den litt, og da slipper biter som bare er trykket sammen." },
      { grad: 5, sp: "Tenk ut en skål som er laget til **én bestemt ting**: en nøkkel, tre klinkekuler eller Selmas briller. Tegn den fra siden og ovenfra. Hvor stor må den være?", svar: "Mål tingen før du begynner. Husk at leira krymper litt når den tørker, så lag skåla litt større.", f: felt(["fra siden", "ovenfra"], { h: 240 }), bred: true }
    ] }
  ],
  sam: ["Et **materiale** kan være mykt eller hardt, glatt eller ru.", "Leire kan bli til **ball, pølse** og **plate**.", "Skal to biter sitte sammen: **riss, slikker, trykk**.", "Leire må tørke **sakte**. Tørk opp søl med våt klut."] },
{ navn: "Klippe, lime og sy",
  laer: ["Bruke **saks** på en trygg måte.", "Lage et bilde av **biter**.", "Feste tråden og sy **forsting**."],
  inn: [
    { f: pakka("A"), t: "Den femte onsdagen. Hva er rart med tråden?" },
    "Oppi ligger en **A** av filt. Noen har begynt å sy, men stoppet midtveis.\n\nUna snur A-en. «Tråden har ingen **knute**», sier Una. «Den er festet med en bit **teip**!»\n\n«Kan ikke den som bor her, knyte?» spør Leo.\n\nDe banker på. Tramp, tramp, tramp. Bort, som alltid."
  ],
  del: [
  { navn: "Saks og lim", ferd: ["kh1-klippe"], km: "KM13515", antall: 0,
    inn: [
      "Ei **saks** er to kniver som har blitt venner. Derfor har den sine egne regler.",
      { rad: [{ f: F.trygg("saks", true), t: "Slik" }, { f: F.trygg("saks", false), t: "Ikke slik" }] },
      { regel: "- **Tommelen** i det ene hullet, to fingre i det andre. Tommelen peker opp.\n- Klipp **bort** fra magen.\n- I en sving er det **arket** du dreier, ikke saksa.\n- Skal du gå? Lukk saksa, og hold rundt den lukkede delen.\n- Gir du saksa til noen, får de **håndtaket** først.", navn: "Saksereglene" },
      { f: nedibok(), t: "Et bilde av biter kaller vi en **collage**." },
      "I en **collage** limer du sammen biter av papir, stoff eller andre ting til et bilde. Det beste er at du kan flytte bitene helt til du er fornøyd.",
      { f: arbeid({ tittel: "Collage: Selma i sjøen", blir: "ett bilde", tid: "40 min", bilde: fig(200, 140, collage(9), "En collage med sel, bølger, sol og fisk", 200),
        trenger: [["farget papir og **gamle blader**", fig(90, 90, R(12, 20, 40, 54, BL, 2, 3) + R(28, 14, 40, 54, OR, 2, 3) + R(42, 26, 36, 48, GUL, 2, 3), "Farget papir", 90)], ["et stivt ark", papir(74, 52)], ["saks", vk("saks")], ["limstift", vk("limstift")]],
        steg: [["Finn farger som hører til i sjøen. Riv eller klipp dem ut av bladene.", COLL[0]], ["Klipp store biter først: himmel, bølger, sel. **Drei arket** i svingene.", COLL[1]], ["**Legg alt på plass uten lim.** Flytt på bitene. Prøv én ting til.", COLL[2]], ["Lim bitene fast. Begynn med den som ligger **bakerst**.", COLL[3]]],
        ferdig: "alle bitene sitter, og du ikke har lyst til å flytte noe mer.", galt: "Ble noe klippet feil? Den biten kan bli noe annet: en stein, en sky eller en båt.", ditt: "Hvem møter Selma der ute? Legg til en som ikke pleier å være i sjøen.", bytt: "Du kan rive alle bitene. Revne kanter ligner på skum." }) },
      "John Savio var en samisk kunstner. Savio **skar** bort tre fra ei plate. Det som ble skåret bort, ble lyst på papiret. Det som sto igjen, ble svart.",
      { f: kunst("savio_reinokser", { h: 300 }) },
      { snakk: "Hva holder de to reinoksene på med? Finn hornene. Hvem eier hvilke? Hva er de små, korte strekene på bakken?", navn: "Se etter" }
    ],
    oppg: [
      { grad: 1, sp: "Noen gir deg saksa. Hvilket bilde viser den trygge måten? Sett kryss.", svar: "Det til venstre. Du får håndtaket først, og den andre holder rundt den lukkede delen.", f: kort([["saks", true], ["saks", false]].map(([a, b]) => [F.trygg(a, b, { merke: false })]), { h: 330, rute: true }), bred: true },
      { grad: 2, sp: "Tegn av strekene på et eget ark, eller be en voksen kopiere siden. Klipp etter dem. Hvilken var vanskeligst?", svar: "Den runde er ofte vanskeligst. Klipp sakte, og drei arket med den andre hånda.", f: klippebaner(), bred: true },
      { grad: 3, sp: "Brett et ark på midten. Klipp ut en halv form ved **bretten**, og åpne. Hva fikk du? Tegn det i ramma.", svar: "Begge sidene blir like. Et halvt hjerte blir et helt hjerte.", f: tegn(280), bred: true },
      { grad: 4, sp: "Omar limte alt med en gang. Da ble det ikke plass til sola. Hva kan Omar gjøre neste gang?", svar: "Legge alle bitene på arket først, flytte på dem og lime til slutt." },
      { grad: 5, sp: "Lag en collage av noe som ellers blir **kastet**: billetter, emballasje og konvolutter. Hva ligner bitene på når du snur dem? Tegn planen din her.", svar: "Snu hver bit et par ganger før du bestemmer deg. En rund etikett kan bli hjul, sol eller øye.", f: tegn(330), bred: true }
    ] },
  { navn: "Nål og tråd", ferd: ["kh1-sy"], km: "KM13515", antall: 0,
    inn: [
      "Å sy er å feste stoff med tråd. Tråden går **opp** gjennom stoffet og **ned** igjen. Hvert hopp heter et **sting**.",
      { f: syrom(), t: "Det er stille når noen syr." },
      { regel: "- Nåla bor i **nåleputa** når du ikke syr. Aldri på bordet, i munnen eller i sofaen.\n- **Tell nålene** før og etter. Mangler det en, leter alle.\n- Sitt slik at ingen er rett ved armen din. Tråden skal være så lang som armen, ikke lenger.\n- Dra til tråden ligger **flatt**, og stopp der. Drar du hardere, rynker stoffet seg.", navn: "Nålereglene" },
      { rad: [{ f: tk("trenaal", 2), t: "1. Tråd gjennom øyet" }, { f: tk("knute", 3), t: "2. Knute i enden" }] },
      { rad: [{ f: tk("forsting", 2), t: "3. Opp" }, { f: tk("forsting", 3), t: "4. Ned. Opp. Ned." }], t: "Dette heter **forsting**." },
      { f: arbeid({ tittel: "Filtpungen", blir: "én liten pung", tid: "2 økter på 30 min", voksen: "når dere syr og teller nåler", bilde: fig(200, 150, pung(100, 22, 1.12), "En rød pung med gul knapp", 180),
        trenger: [["filt, **12 × 26 cm**", fig(90, 90, FI(26, 12, 36, 70, RO), "Filt", 90)], ["stoppenål med stort øye", vk("stoppenaal")], ["tykk tråd, som broderigarn", vk("sytraad")], ["to knappenåler", vk("knappenaal")], ["nålepute", vk("naalepute")], ["saks", vk("stoffsaks")]],
        steg: [["Mål filten: **10 cm** til fronten, **10 cm** til baksiden og **6 cm** til lokket.", PUNG[0]], ["Brett opp den nederste delen. Fest med en nål på hver side.", PUNG[1]], ["Sy sidene med forsting. Begynn med **knuten på innsiden**, og sy et par små sting på samme sted til slutt.", PUNG[2]], ["Brett ned lokket. Ta ut nålene, og **tell** dem.", PUNG[3]]],
        ferdig: "stingene er omtrent like lange, og en mynt blir liggende inni.", galt: "Falt tråden ut av nåla? Det skjer alle. Tre den på nytt. Er stingene for store, faller mynten ut: sy en rad til ved siden av.", ditt: "Sy på en knapp, som på bildet øverst. Eller sy bokstaven din på lokket før du syr sidene.", bytt: "Du kan bruke stoff fra en gammel ullgenser som er krympet i vask." }) },
      "Dette teppet ble sydd for mer enn hundre år siden. Det er satt sammen av mange **lapper**.",
      { f: kunst("amishteppe", { maks: 300 }) },
      { snakk: "Finn den store firkanten i midten. Hvor mange rammer er det rundt? Kan du se de små stingene som holder lagene sammen?", navn: "Se etter" },
      { les: "Les selv", tekst: "Nåla går ned.\n\nNåla går opp.\n\nHei, sier tråden.\n\nHer er jeg!" },
      "### A-en er ferdig\n\nUna syr de siste stingene. Med **knute**. Teipen legger Una i kassa igjen. Kanskje noen trenger den.",
      { f: rekka(5) },
      "«HUSLA», leser Omar.\n\n«Hyss-la», sier Selma. «Det betyr ingenting på selsk heller.»"
    ],
    oppg: [
      { grad: 1, sp: "Hva trenger du når du skal sy? Sett kryss.", svar: "Nål, tråd og nålepute. Og stoff, selvsagt.", f: kort([[vk("synaal"), "nål"], [vk("hammer"), "hammer"], [vk("sytraad"), "tråd"], [vk("penselflat"), "pensel"], [vk("naalepute"), "nålepute"], [vk("limstift"), "limstift"]], { kol: 3, h: 230, s: 32, rute: true }) },
      { grad: 2, sp: "Sy med blyanten. Fortsett stingene: opp, ned, opp, ned.", svar: "Hvert andre mellomrom får en strek. Slik ser forsting ut.", f: syark(), bred: true },
      { grad: 3, sp: "Hvilken rekkefølge? Skriv 1, 2 og 3.", svar: "Fra venstre: 2, 3, 1. Tråd i nåla, knute, så forsting.", f: kort([["knute", 3], ["forsting", 3], ["trenaal", 2]].map(([a, n]) => [tk(a, n)]), { h: 330, rute: true }), bred: true },
      { grad: 4, sp: "Mira sydde ti sting. Da Mira dro i tråden, forsvant alle stingene! Hva manglet?", svar: "Knuten i enden av tråden. Uten den glir tråden rett gjennom stoffet." },
      { grad: 5, sp: "Tegn en lapp til et stort teppe som hele klassen lager sammen. Lappen skal si noe om **deg**, men uten bokstaver.", svar: "Velg enkle former som går an å klippe i filt. Små detaljer kan du sy med tråd.", f: tegn(400), bred: true }
    ] }
  ],
  sam: ["Klipp **bort** fra magen, og drei arket i svingene.", "I en collage **legger** du først og **limer** til slutt.", "Lag **knute** før du syr. Forsting går opp og ned.", "Nåla bor i **nåleputa**. Tell nålene."] }
];
}];
