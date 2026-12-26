/* Mat og helse 1, kapittel 4: Rundt bordet (januar og februar). Matpakker, å dekke bord, å spise sammen og mat fra mange hjem. Merket blir løst: et bord sett ovenfra, der én sitter alene.
   Barna lister opp de voksne på skolen og glemmer én, som står i døra bak dem. Navnet nevnes ikke før i kapittel 6. */
BOKER["mathelse-1"].mer = [...(BOKER["mathelse-1"].mer || []), () => {
const T1 = BOKER["mathelse-1"].v(), { oppskrift, S, P, C, E, R, G, lem, TX, EM, fig, klipp, person, selma, ark, scene, boble, midt, N, staa, mat, rett, red, strek, flate, felt0, damp, U, gerd, pp, hodet, SELM, hode, selhode, folk, kokk, steg, klokke, skaal, merke, skje, skjerekke, vindu, snofnugg, nokler, kort, strekark, kasser, jn, felt, linjer2, ramme, m, rt, k } = T1;
const stigen = (x, y, l, v = 0) => `<g transform="translate(${x} ${y}) rotate(${v})">` + strek(`M0 -13H${l}M0 13H${l}`, S, 9) + strek(`M0 -13H${l}M0 13H${l}`, "#d7b27a", 5) + [...Array(Math.floor(l / 26))].map((_, i) => strek(`M${14 + i * 26} -11V11`, S, 7) + strek(`M${14 + i * 26} -11V11`, "#d7b27a", 3.4)).join("") + "</g>";
// Matboks sett ovenfra i en scene: bunnen midt i (x, y), 150 bred
const boksen4 = (x, y, f, inni) => G(x, y, 1, R(-76, -40, 152, 44, f, 9, 3) + R(-68, -48, 136, 40, "#fff", 8, 2.4) + inni);
const spade = (x, y) => G(x, y, 1, strek("M0 0L34 -96", S, 9) + strek("M0 0L34 -96", "#d7b27a", 5) + P("M-26 -10L12 4L2 34L-38 20Z", "#d8432a"));
const kap4 = () => { const l = [["una", 180, { v: [-34, 10], h: [30, -26], munn: "nam" }], ["leo", 380, { v: [-30, -30], h: [34, 10], munn: "ler" }], ["mira", 590, { v: [-34, 10], h: [32, 6], munn: "ler" }], ["omar", 800, { v: [-32, 10], h: [30, 10], munn: "rolig", oye: "ned" }]].map(([n, x, o]) => kokk(n, x, 420, 1.36, { forkle: "", ...o }));
  return scene(1000, 620, felt0(0, 0, 1000, 620, "#fdeecb") + vindu(70, 40, "vinter", G(214, 186, .7, gerd({ v: [-34, -72], h: [-12, -98] })) + G(172, 164, .62, spade(0, 0)) + flate("M0 172Q60 150 130 170V200H0Z", "#fff") + strek("M0 172Q60 150 130 170", S, 1.6)) + R(520, 50, 380, 176, "#3f7a5c", 6, 4) + R(508, 40, 404, 196, "none", 8, 6) + TX(710, 118, "Matpause", { s: 44, f: "#fff" }) + EM(710, 196, "🥪", 50) + l.map(q => q[0]).join("")
    + felt0(0, 420, 1000, 200, "#d9a05f") + felt0(0, 420, 1000, 16, "#f0c58a") + strek("M0 420H1000", S, 3) + strek("M60 590h180M420 600h240M740 585h150", "#c08643", 3)
    + boksen4(180, 520, "#7a5bd0", rett("brodskiver", -26, -6, 84) + mat("eplebater", 38, -8, 56)) + boksen4(380, 520, "#ffb52e", rett("stektris", -28, -6, 82) + mat("paprika", 38, -8, 46)) + boksen4(590, 520, "#2bb3a3", mat("lompe", -30, -6, 76) + mat("gulrot", 36, -8, 56)) + boksen4(800, 520, "#4caf50", mat("pita", -30, -6, 72) + mat("hummus", 36, -8, 60))
    + l.map(q => q[1]).join("") + G(490, 616, .86, selma({ lue: null, munn: "nam", v: [-50, -84], h: [50, -84], over: G(0, -92, 1, mat("fisk", 0, 16, 70, { snu: -14 })) })), "Matpause i 1B. Fire barn har fire ulike matpakker, og Selma har en fisk. Ute snør det, og en voksen i blå kjeledress måker."); };
// Fire deler og vann: hva en matpakke kan ha
const delene = () => kort([[m("grovbrod"), "brød og korn"], [m("gulrot"), "grønnsaker"], [m("eple"), "frukt og bær"], [m("egg"), "noe du\nvokser av"], [m("vann"), "vann"]], { kol: 5, h: 270, s: 27, f: ["#fbe7bf", "#dff0cf", "#ffd9c9", "#fff0b0", "#cfe3f8"], alt: "Fem deler i en matpakke" });
const paalegg = () => kort([[m("hvitost"), "ost"], [m("hummus"), "hummus"], [m("koktegg"), "egg"], [m("makrell"), "makrell"], [m("banan"), "banan"], [m("avokado"), "avokado"]], { kol: 6, h: 210, s: 25, alt: "Seks slags pålegg" });
const brodskive = (x, y, s = 1, f = "") => G(x, y, s, P("M-44 0V-56C-58 -66 -46 -88 -22 -86H22C46 -88 58 -66 44 -56V0Z", "#a56a35", 3) + P("M-36 -7V-56C-46 -64 -36 -78 -20 -77H20C36 -78 46 -64 36 -56V-7Z", "#e2b37a", 0) + f);
const PAKKE = [
  steg("una", { oye: "ned", v: [-36, 12], h: [30, -10] }, brodskive(104, 232, .8) + brodskive(192, 232, .8, P("M-30 -14V-54C-36 -62 -28 -70 -16 -70H14C28 -70 36 -62 30 -54V-14Z", "#ead9a8", 0)), red("smorekniv", 206, 176, 60, { snu: -10 }), { farge: "gul", alt: "Una smører pålegg på to skiver" }),
  steg("mira", { oye: "ned", v: [-34, 16], h: [32, 16] }, "", brodskive(150, 236, .94, "") + strek("M106 236L190 158", "#fff", 5, 'stroke-dasharray="10 9"'), { farge: "blaa", alt: "Skivene er lagt sammen og skal deles" }),
  steg("laerer", { oye: "ned", v: [-34, 26], h: [26, 12] }, red("skjaerefjol", 150, 238, 180) + [0, 1, 2, 3, 4].map(i => R(92 + i * 12, 186, 8, 34, "#f0803a", 3, 2)).join("") + mat("eplebater", 200, 220, 62), red("gronnsakskniv", 178, 196, 70), { s: .94, farge: "gronn", alt: "En voksen skjærer gulrot og eple" }),
  steg("omar", { munn: "ler", v: [-44, 16], h: [44, 16] }, R(62, 176, 130, 58, "#4caf50", 9, 3) + R(70, 168, 114, 56, "#fff", 8, 2.4) + brodskive(98, 220, .5) + [0, 1, 2].map(i => R(130 + i * 9, 186, 6, 30, "#f0803a", 3, 1.6)).join("") + mat("eplebater", 168, 220, 34) + R(222, 158, 34, 74, "#5fa3dd", 8, 3) + R(228, 142, 22, 18, "#2f6fae", 4, 3), "", { farge: "rosa", alt: "Omar har matboksen ferdig, med vannflaske ved siden av" })
];
const tomboks = () => ark(1000, 430, R(20, 20, 720, 390, "#4caf50", 40, 5) + R(46, 46, 668, 338, "#fff", 28, 3.4) + strek("M430 46V384M430 200H714", "#9aa3b5", 5) + R(804, 110, 140, 300, "#cfe3f8", 26, 5) + R(830, 40, 88, 72, "#5fa3dd", 12, 5) + TX(874, 280, "vann", { s: 34 }), "Tom matboks med tre rom og en vannflaske");
/* ---------- Dekke bord ---------- */
const selmaduk = () => scene(1000, 360, felt0(0, 0, 1000, 360, "#fdeecb") + R(170, 214, 660, 26, "#d9a05f", 6, 3) + strek("M230 240V352M770 240V352", S, 16) + strek("M230 240V352M770 240V352", "#c08643", 10) + `<g transform="translate(500 212) rotate(0)">` + P("M-250 0C-262 -40 -210 -74 -120 -78C20 -86 160 -62 236 -20C262 -26 292 -44 300 -24C306 -8 290 0 268 2C290 6 300 20 286 28C262 34 238 16 222 4Q0 8 -250 0Z", "#8fa3bd", 3) + G(-222, -44, 1.5, selhode({ lue: null, munn: "ler" })) + P("M-90 -10C-70 20 -40 34 -22 24C-20 6 -40 -10 -60 -22Z", "#7c91ad", 2.6) + "</g>" + G(890, 350, 1.25, person("mira", { munn: "o", oye: "stor" })) + boble(300, 16, 290, 72, "Bordet er dekket!", { til: [-90, 44], s: 32 }), "Selma ligger oppå bordet og sier: Bordet er dekket");
// Et bord dekket til én, sett ovenfra. feil: ting på feil plass
const gaf = (x, y, s = 1) => staa(k("gaffel"), x, y, 40 * s), kni = (x, y, s = 1) => staa(k("kniv"), x, y, 30 * s), sk = (x, y, s = 1) => staa(k("skje"), x, y, 40 * s);
const lang = (id, x, y, h) => { const q = k(id), [, , vb, vh] = T1.boksen(q); return `<g transform="translate(${x} ${y})">` + (vb > vh ? `<g transform="rotate(-90)">${N(q, -h / 2, -h * vh / vb / 2, h)}</g>` : N(q, -h * vb / vh / 2, -h / 2, h * vb / vh)) + "</g>"; };
const duk = (l, { navn = false } = {}) => ark(1000, 560, R(10, 10, 980, 540, "#e8d3a8", 26, 4) + R(70, 50, 860, 460, "#e9f3ea", 18, 3) + l.map(([t, x, y, id]) => t === "T" ? C(x, y, 148, "#fff", 4) + C(x, y, 104, "#fbfdff", 2.4) : t === "G" ? C(x, y, 52, "#cfe9f7", 4) + C(x, y, 36, "#eaf7fd", 2.4) : t === "S" ? R(x - 34, y - 110, 68, 220, "#f3a48f", 6, 3) : lang(id, x, y, 260)).join("") + (navn ? [["tallerken", 500, 306], ["serviett", 158, 200], ["gaffel", 276, 500], ["kniv", 706, 500], ["skje", 846, 500], ["glass", 862, 118]].map(([t, x, y]) => R(x - t.length * 10 - 12, y - 28, t.length * 20 + 24, 42, "#fff", 10, 2) + TX(x, y + 3, t, { s: 32 })).join("") : ""), navn ? "Et bord dekket til én, med navn på tingene" : "Et bord sett ovenfra");
const RIKTIG = [["S", 158, 330], ["B", 276, 330, "gaffel"], ["T", 500, 296], ["B", 720, 330, "kniv"], ["B", 826, 330, "skje"], ["G", 740, 108]];
// Hånda som viser L: venstre
const lhaand = (f, x, y, s, speil) => G(x, y, s, P("M-26 70V22C-40 14 -46 -2 -40 -12C-34 -18 -28 -12 -24 -4V-54C-24 -66 -8 -66 -8 -54V-60C-8 -72 8 -72 8 -60V-54C8 -66 24 -64 24 -52V-38C24 -48 38 -46 38 -34V18C38 34 34 44 30 50V70Z", f, 3) + strek("M-8 -50V-14M8 -50V-14M24 -38V-10", S, 2), { speil });
const venstre = () => fig(1000, 380, `<rect width="1000" height="380" rx="22" fill="#eaf5fb"/>` + `<g transform="translate(300 214) scale(1.9)">` + P("M-34 78V10C-34 0 -32 -4 -30 -10V-70C-30 -86 -10 -86 -10 -70V-14H-2C6 -16 30 -18 62 -18C78 -18 78 2 62 2C48 3 34 6 26 14C32 34 26 56 20 78Z", "#d7a172", 2.4) + strek("M-10 -14V4M-28 14C-14 6 -4 10 0 20M-26 32C-14 26 -6 28 -2 38", S, 1.8) + "</g>" + `<path d="M266 66V212H424" fill="none" stroke="#d8432a" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 24"/>` + TX(690, 160, "L", { s: 130, f: "#d8432a" }) + TX(690, 236, "for venstre", { s: 44 }) + TX(690, 300, "Der ligger gaffelen.", { s: 34, v: 600 }), "Venstre hånd sett fra baksiden. Pekefingeren og tommelen lager en L.");
const lista = () => scene(1000, 470, felt0(0, 0, 1000, 470, "#fdeecb") + felt0(0, 380, 1000, 90, "#d9a05f") + strek("M0 380H1000", S, 2.6) + R(690, 60, 200, 322, "#cfe0ea", 4, 4) + G(792, 380, 1.62, gerd({ v: [-26, -78], h: [30, -118] })) + stigen(640, 176, 300, -4) + felt0(886, 40, 114, 344, "#fdeecb") + strek("M890 60V382", S, 4)
  + G(140, 454, 1.42, person("leo", { munn: "ler", h: [36, -96] })) + G(280, 454, 1.42, person("mira", { munn: "rolig", v: [-26, -64], h: [28, -110] })) + G(560, 454, 1.42, person("omar", { munn: "o" })) + G(420, 454, 1.42, person("una", { oye: "ned", v: [-26, -66], h: [26, -70], over: R(-26, -104, 50, 58, "#fffdf6", 3, 2.4) + strek("M-18 -92H14M-18 -81H8M-18 -70H12M-18 -59H4", "#7d869c", 3) + (() => strek("M22 -66L34 -88", "#d8432a", 5))() })) + boble(60, 24, 400, 96, "Læreren, rektor,\nbibliotekaren, SFO …", { til: [30, 60], s: 30 }), "Una skriver ei liste over de voksne på skolen. I døra bak barna går en voksen i blå kjeledress forbi med en stige.");
const ovenfra = (x, y, r, n, { f = "#e6b877", hode: hf = "#7a5bd0" } = {}) => C(x, y, r, f, 4) + [...Array(n)].map((_, i) => { const a = Math.PI / 2 + i * 2 * Math.PI / n, q = r + 34; return C(x + q * Math.cos(a), y + q * Math.sin(a), 21, n > 1 ? ["#ffc93c", "#2bb3a3", "#4caf50", "#7a5bd0", "#8fa3bd"][i % 5] : hf, 3); }).join("");
const losning = () => ark(1000, 440, ramme(6, 6, 480, 428, "#fff6e0") + ramme(514, 6, 480, 428, "#eaf5fb") + merke(246, 170, 92, { n: 1, w: 13 }) + ovenfra(754, 170, 104, 1, { hode: "#c98f5c" }) + R(728, 226, 52, 26, "#fff", 13, 2.6) + TX(246, 398, "merket på skjea", { s: 34 }) + TX(754, 398, "et bord ovenfra", { s: 34 }), "Til venstre merket: en ring med en prikk. Til høyre et rundt bord sett ovenfra, med én som sitter der.");
const miraduk = () => scene(1000, 400, felt0(0, 0, 1000, 400, "#fdeecb") + felt0(0, 300, 1000, 100, "#d9a05f") + strek("M0 300H1000", S, 2.6) + G(170, 392, 1.5, person("mira", { oye: "stor", munn: "o", v: [-28, -56], h: [54, -72] })) + R(290, 90, 400, 276, "#fff", 8, 3.4) + ovenfra(490, 220, 66, 5) + skje("briller", { s: .82, x: 800, y: 150, snu: 14 }) + G(900, 392, 1.3, person("omar", { munn: "o" })), "Mira har tegnet et rundt bord ovenfra med fem prikker rundt. Ved siden av ligger skjea.");
const plass = ([a, b, c]) => (x, y, bb, h) => G(x - 150, y - 90, .3, `<g>${R(10, 10, 980, 540, "#e9f3ea", 26, 6) + [["B", 276, a], ["T", 500], ["B", 740, b]].map(q => q[0] === "T" ? C(500, 290, 150, "#fff", 7) + C(500, 290, 104, "#fbfdff", 4) : q[2] ? lang(q[2], q[1], 290, 340) : "").join("") + (c || "")}</g>`);
const mangler = () => kort([[plass(["gaffel", "kniv"])], [plass(["", "kniv"])], [plass(["gaffel", ""])]], { h: 230, alt: "Tre plasser ved bordet" });
const tomplass = () => ark(1000, 420, R(10, 10, 980, 400, "#e9f3ea", 26, 4) + C(500, 210, 140, "#fff", 4) + C(500, 210, 98, "#fbfdff", 2.4), "En tallerken på en tom duk");
/* ---------- Sammen ---------- */
const hjulskje = () => scene(1000, 420, felt0(0, 0, 1000, 420, "#fdeecb") + felt0(0, 320, 1000, 100, "#d9a05f") + strek("M0 320H1000", S, 3) + G(400, 404, 1.6, person("omar", { munn: "ler", oye: "stor", v: [-32, -52], h: [54, -108] })) + skje("hjul", { s: .92, x: 520, y: 146, snu: 10 }) + G(680, 406, 1.3, person("leo", { munn: "ler", v: [-40, -110], h: [40, -110] })) + G(820, 406, 1.3, person("una", { munn: "ler" })) + G(150, 404, 1.35, person("mira", { munn: "ler", h: [38, -90] })), "Omar holder en treskje. Øverst er det et hjul.");
const kortet = (t = ["Til deg som lager skjeene", "Vil du spise med oss?", "Hilsen 1B"], n = 9) => fig(1000, 560, `<rect width="1000" height="560" rx="22" fill="#e6b877"/>` + `<g transform="rotate(-2 500 280)">` + R(130, 40, 740, 480, "#fffdf6", 10, 4) + TX(500, 112, t[0], { s: 42 }) + merke(500, 272, 76, { n, w: 11, f: "#3f86c9" }) + TX(500, 452, t[1], { s: 38 }) + TX(500, 498, t[2], { s: 32, v: 600 }) + "</g>", "Et kort med en ring og mange prikker rundt. Det står: Til deg som lager skjeene. Vil du spise med oss? Hilsen 1B", 560);
const FRUKT = [
  steg("omar", { oye: "ned", v: [-34, 18], h: [34, 18] }, red("dorslag", 150, 236, 150) + mat("eple", 126, 190, 56) + mat("blabaer", 180, 192, 54), "", { farge: "blaa", alt: "Omar skyller epler og bær" }),
  steg("laerer", { oye: "ned", v: [-34, 26], h: [26, 12] }, red("skjaerefjol", 150, 238, 180) + mat("eplebater", 110, 218, 62) + mat("banan", 194, 218, 60), red("gronnsakskniv", 176, 196, 72), { s: .94, farge: "gronn", alt: "En voksen skjærer frukten i biter" }),
  steg("mira", { munn: "ler", v: [-38, 10], h: [30, -8] }, rett("fruktsalat", 150, 236, 160), red("sleiv", 186, 178, 70), { farge: "gul", alt: "Mira rører i fruktsalaten" }),
  steg("una", { munn: "ler", v: [-44, 4], h: [44, 4] }, [80, 150, 220].map(x => red("bolle", x, 232, 62)).join(""), [80, 150, 220].map(x => red("skje", x + 26, 226, 26)).join(""), { farge: "rosa", alt: "Una setter fram skåler og skjeer" })
];
/* ---------- Mat fra mange hjem ---------- */
const lavvo = (x, y, s = 1) => G(x, y, s, strek("M-8 -150L-20 -176M4 -150L14 -178M0 -150L-2 -180", "#8a5a34", 6) + P("M-92 0L-8 -152H8L92 0Q0 14 -92 0Z", "#efe2c8", 3) + P("M-16 4L0 -74L18 4Z", "#5b3b24", 2.6) + strek("M-46 4L-6 -146M46 4L6 -146", "#cbb890", 2.4));
const ailo = () => scene(1000, 440, felt0(0, 0, 1000, 440, "#cfe2f4") + flate("M0 250Q200 200 420 244T1000 226V440H0Z", "#f4f8fd") + strek("M0 250Q200 200 420 244T1000 226", S, 2.4) + G(150, 90, .8, T1.sky()) + lavvo(790, 330, 1.35) + G(470, 420, 1.6, pp("ailo", { munn: "ler", v: [-30, -56], h: [38, -92] })) + G(300, 420, 1.5, person("ahkku", { munn: "smil", v: [-30, -70], h: [30, -70], over: G(0, -74, 1, rett("gahkku", 0, 14, 82)) })) + boble(520, 34, 260, 84, "Lihkku beivviin!", { til: [-60, 56], s: 31 }), "Ailo sier: Lihkku beivviin! Ved siden av står bestemora til Ailo med et fat gáhkku. Bak står en lávvu i snøen.");
const brodene = () => kort([[m("grovbrod"), "grovbrød\nNorge"], [rt("gahkku"), "gáhkku\nSápmi"], [m("pita"), "pitabrød\nLibanon"], [m("naan"), "naan\nIndia"], [m("maistortilla"), "tortilla\nMexico"], [rt("injera"), "injera\nEtiopia"]], { kol: 3, h: 250, s: 32, f: ["#fff6e0", "#eaf5fb", "#fdeeea", "#f0f8ea", "#fff0b0", "#f3ecfb"], alt: "Seks slags brød fra ulike steder" });
const kul = (x, y, r, w = 2.6) => E(x, y - r * .5, r, r * .62, "#f1d9a8", w);
const flatt = (x, y, r, f = "#f1d9a8") => E(x, y, r, r * .36, f, 2.6) + [[-.4, 0], [0, -.1], [.4, .02], [.15, .14], [-.18, .12]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="2" fill="#a8783a"/>`).join("");
const GAH = [
  steg("laerer", { oye: "ned", v: [-54, 16], h: [26, -8] }, felt0(64, 214, 172, 14, "#2b2f3a") + red("kasserolle", 150, 222, 140), red("sleiv", 176, 172, 66), { s: .94, farge: "gul", alt: "En voksen varmer melk og smør" }),
  steg("mira", { oye: "ned", v: [-36, 14], h: [30, -8] }, red("bakebolle", 150, 236, 160) + mat("gjaer", 256, 228, 56), red("sleiv", 182, 178, 70), { farge: "blaa", alt: "Mira rører gjæren inn i melka" }),
  steg("leo", { munn: "tunge", oye: "ned", v: [-22, 12], h: [22, 12], flekk: "#fff" }, red("bakebolle", 150, 236, 160) + E(150, 176, 52, 15, "#f1d9a8", 2.6) + mat("hvetemel", 254, 230, 66), "", { farge: "gronn", alt: "Leo elter deigen" }),
  steg("", {}, red("bakebolle", 136, 236, 176) + P("M56 176Q60 116 136 114Q212 116 216 176Q200 190 136 190T56 176Z", "#e9f3fb", 3) + strek("M74 176Q80 136 136 132M196 176Q190 140 150 132", "#9cc6ea", 4) + klokke("1 t", 246, 62, 40), "", { farge: "rosa", benk: 170, alt: "Deigen hever under et klede i en time" }),
  steg("una", { munn: "ler", v: [-26, 14], h: [30, 6], flekk: "#fff" }, flatt(110, 214, 42) + flatt(204, 220, 42) + kul(150, 186, 17), red("gaffel", 196, 206, 52, { snu: 20 }), { farge: "lilla", alt: "Una prikker de flate brødene med en gaffel" }),
  steg("laerer", { oye: "ned", v: [-44, 16], h: [30, -6] }, felt0(64, 214, 172, 14, "#2b2f3a") + red("stekepanne", 160, 226, 176) + flatt(142, 196, 40, "#d9a566"), red("stekespade", 196, 178, 66), { s: .94, farge: "gul", alt: "En voksen steker brødet i en tørr panne" })
];
const snakkefelt = () => ark(1000, 420, R(310, 20, 660, 250, "#fff", 40, 4) + P("M380 266L270 330L450 266", "#fff", 4) + strek("M384 266H446", "#fff", 8) + G(170, 412, 1.75, person("una", { munn: "ler", h: [40, -92] })) + "", "Una med en tom snakkeboble");
const DEL2 = () => [
  { navn: "Sammen om maten", ferd: ["mh1-sammen"], km: "KM13619 KM13624", antall: 0,
    inn: [
      "Fredag morgen er Omar først inn døra. Det blir så stille at de andre tror noe er galt.\n\nSå ser de hva Omar har i hånda.",
      { f: hjulskje(), t: "«Den er **veldig** fin», sier Omar til slutt." },
      "Ei skje med hjul! Og på bladet er den samme ringen, med den samme ene prikken.\n\nNå vet barna hva den betyr. Og de har veldig lyst til å gjøre noe med det.",
      "### Slik blir det hyggelig",
      { f: F.bilde("maltid", { navn: true, anim: false }), t: "Hva gjør folkene rundt bordet?" },
      "- Vi **venter** til alle har fått mat.\n- Vi **sender** fatet videre, og tar litt om gangen.\n- Vi **forteller**, og vi hører på de andre.\n- Vi **takker** den som har laget maten.\n- Vi **rydder** sammen.",
      "### Mange måter å spise på",
      { f: F.bilde("bordskikk", { navn: true, anim: false }), t: "Pinner, hendene, kniv og gaffel eller et felles fat." },
      "I Kina, Japan og Korea spiser mange med **pinner**. I mange land i Asia og Afrika spiser folk med **hånda**, og da vasker de hendene godt først. I Etiopia og Eritrea er det vanlig å dele **ett stort fat**. Alle spiser fra sin egen side.\n\nIngen måte er riktigere enn en annen. Det som er vanlig for deg, er nytt for noen andre.",
      { gjor: "Hold pinnene slik bildene viser. Flytt fem pastabiter fra en skål til en annen. Den nederste pinnen ligger i ro. Bare den øverste beveger seg.\n\nVanskelig? Mange barn øver i flere år før de får det til.", navn: "Prøv med pinner", f: `<div style="max-width:470px;margin:auto">${F.bilde("spisepinner", { navn: true, anim: false })}</div>` },
      { f: oppskrift({ tittel: "Fruktsalat", tid: "15 min", voksen: "med kniven", bilde: rt("fruktsalat"), ting: [[2, "", "epler", m("eple")], [2, "", "bananer", m("banan")], [2, "", "appelsiner", m("appelsin")], [1, "dl", "ferske bær", m("blabaer")]], utstyr: [["skjærefjøl", k("skjaerefjol")], ["kniv til den voksne", k("gronnsakskniv")], ["bolle", k("bakebolle")], ["sleiv", k("sleiv")]], steg: [["**Vaskeren** skyller eplene og bærene.", FRUKT[0]], ["**Skjæreren** er voksen. Skrell bananer og appelsiner, og del alt i biter.", FRUKT[1]], ["**Røreren** blander alt forsiktig.", FRUKT[2]], ["**Dekkeren** setter fram skåler og skjeer.", FRUKT[3]]], tips: "Bruk den frukten dere tåler og liker. Appelsinen gir saft, så eplet ikke blir brunt så fort." }) },
      "### En plass til\n\nNoen sitter alene fordi de vil ha litt ro. Andre sitter alene fordi ingen har spurt dem. Du kan ikke **se** hva som er hva. Men du kan spørre: «Vil du sitte sammen med oss?»",
      { snakk: "Hvordan kjennes det når noen spør om du vil være med? Hva kan du gjøre hvis noen sier nei takk?" },
      "Una tegner et kort. Det har den samme ringen. Men Una lager **mange** prikker.",
      { f: kortet(), t: "Kortet er ferdig. Men hvem skal ha det?" }
    ],
    oppg: [
      { grad: 1, sp: "Er det hyggelig ved bordet? Sett kryss.", svar: "Ja, nei, ja, nei.", f: jn([[(x, y, b, h) => EM(x, y + 26, "🙂", 74), "Vi sender fatet videre."], [(x, y, b, h) => EM(x, y + 26, "📢", 74), "Vi roper over bordet."], [(x, y, b, h) => EM(x, y + 26, "🙏", 74), "Vi takker for maten."], [m("eple"), "Vi tar alt før de andre\nhar fått."]]) },
      { grad: 2, sp: "Hva kommer først? Skriv 1, 2, 3 og 4 i rutene.", svar: "Fra venstre: 3, 1, 4, 2. Først koker vi, så spiser vi, så vasker vi opp, og til slutt tørker vi.", f: kort([[k("oppvaskkost"), "vaske opp"], [k("gryte"), "koke"], [k("kjokkenhandkle"), "tørke"], [rt("suppe"), "spise"]], { h: 290, rute: true, s: 31 }) },
      { grad: 3, sp: "Tegn et måltid du husker godt. Hvem var der? Hvor var dere? Hva spiste dere?", svar: "Fortell om bildet ditt. Kanskje det var på tur, på en bursdag eller en helt vanlig dag.", f: felt([""], { h: 360 }) },
      { grad: 4, sp: "Det er en ny i klassen. Den nye sitter alene i matpausen. Hva kan Una si? Skriv eller fortell.", svar: "For eksempel: «Hei! Vil du sitte her sammen med oss?» Hvis den nye vil ha litt ro, er det også greit.", f: snakkefelt() },
      { grad: 5, sp: "Lag tre regler for matpausen i klassen din. Alle reglene skal begynne med **Vi** og si hva dere **gjør**, ikke hva som er forbudt.", svar: "For eksempel: Vi venter på hverandre. Vi snakker med lav stemme. Vi spør om flere vil sitte sammen med oss.", linjer: 3 }
    ] },
  { navn: "Mat fra mange hjem", km: "KM13624",
    inn: [
      "Det er den 6. februar. Ailo i 1A har med seg bestemora sin. På nordsamisk heter bestemor **áhkku**.",
      { f: ailo(), t: "«Lihkku beivviin!» er nordsamisk. Det betyr «gratulerer med dagen»." },
      "I dag er det **samefolkets dag**. Samene er et folk med egne språk, egen musikk og egen mat. Området der samene har bodd lenge, heter **Sápmi**. Det ligger i Norge, Sverige, Finland og Russland.\n\n«Hjemme hos oss spiser vi pizza og taco», sier Ailo. «Og **bidos**. Det er suppe med reinkjøtt, potet og gulrot. Den spiser vi når det er fest.»",
      { rad: [{ f: rt("bidos"), t: "bidos" }, { f: rt("gahkku"), t: "gáhkku" }, { f: m("molte"), t: "multer" }] },
      { snakk: "Har dere en rett hjemme som dere spiser når det er fest? Hvem har lært dere å lage den?" },
      "Áhkku baker brød som heter **gáhkku**. Det er rundt og mykt. Áhkku steker det ofte på bålet når familien er på tur. Da sitter alle rundt ildstedet, som heter **árran**.",
      { f: oppskrift({ tittel: "Gáhkku", til: 15, enhet: "brød", tid: "2 t", voksen: "ved komfyren", bilde: rt("gahkku"), ting: [[5, "dl", "melk", m("melk")], [50, "g", "smør", m("smor")], [25, "g", "gjær", m("gjaer")], [650, "g", "hvetemel", m("hvetemel")], [1, "ss", "sirup", T1.sirup()], [.5, "ts", "salt", m("salt")]], utstyr: [["kjele", k("kasserolle")], ["bolle", k("bakebolle")], ["klede", k("kjokkenhandkle")], ["gaffel", k("gaffel")], ["stekepanne", k("stekepanne")]], steg: [["Den voksne varmer smør og melk til det er lunkent.", GAH[0]], ["Rør ut gjæren. Ha i sirup og salt.", GAH[1]], ["Ha i melet. Elt til deigen er myk.", GAH[2]], ["La deigen heve under et klede i en time.", GAH[3]], ["Lag 15 boller. Klem dem flate, og prikk med gaffel.", GAH[4]], ["Den voksne steker i tørr panne, 2–3 minutter per side.", GAH[5]]], tips: "Bruk havredrikk og margarin uten melk hvis noen ikke tåler melk. Tåler noen ikke hvete, kan dere bake en glutenfri brødblanding slik det står på pakken." }) },
      "«Den smaker litt som brødet til bestemora mi», sier Omar.\n\nDet er ikke så rart. Nesten overalt i verden lager folk brød av korn.",
      { f: brodene(), t: "Seks brød. Hvilke har du smakt?" },
      { f: skjerekke(4) }
    ],
    oppg: [
      { grad: 1, sp: "Hva er **brød**? Sett ring rundt fire ting.", svar: "Gáhkku, naan, pitabrød og grovbrød.", f: kort([[rt("gahkku")], [m("tomat")], [m("naan")], [m("pita")], [m("fisk")], [m("grovbrod")]], { kol: 3, h: 180 }) },
      { grad: 2, sp: "Hva sier vi på samefolkets dag? Sett kryss ved det som er riktig.", svar: "Lihkku beivviin!", f: jn([["", "Lihkku beivviin!"], ["", "God jul!"], ["", "Gratulerer med\nbursdagen!"]], { h: 90 }) },
      { grad: 3, sp: "Tegn en rett som er vanlig hjemme hos deg, eller hos noen du kjenner. Hva heter den? Hvem lager den?", svar: "Fortell om retten din. Kanskje du kan lære bort hva den heter på et annet språk.", f: felt([""], { h: 600 }) },
      { grad: 4, sp: "Noor spiser ris med hånda. Jonas sier: «Må du ikke ha gaffel?» Hva kan Noor svare?", svar: "For eksempel: «Hjemme hos oss spiser vi ofte med hånda. Jeg har vasket den. Vil du prøve?» Folk spiser på mange måter." },
      { grad: 5, sp: "Spør en som er mye eldre enn deg: Hva spiste du til middag da du var seks år? Hva er likt, og hva er annerledes nå?", svar: "Mange vil fortelle om fisk, poteter og grøt, eller om mat fra et annet land. Pizza og taco var ikke så vanlig før.", f: felt(["før", "nå"], { h: 300 }) }
    ] }
];
return [
{ navn: "Rundt bordet",
  laer: ["Lage en matpakke som gir krefter hele dagen.", "Dekke et bord.", "Gjøre det hyggelig for alle som spiser sammen.", "Fortelle om mat fra ulike hjem."],
  inn: [
    { f: kap4(), t: "Matpause i januar. Hvilken matpakke ligner mest på din?" },
    "Omar venter.\n\nHver torsdag setter Una skåla i kjøleskapet. Hver fredag er den tom og vasket. Men det ligger **ingen skje** i den.",
    "«Kanskje et hjul er vanskelig å lage», sier Leo. Omar nikker. Men det er ikke lett å vente."
  ],
  del: [
  { navn: "Matpakka mi", ferd: ["mh1-matpakke"], km: "KM13620 KM13623", antall: 0,
    inn: [
      "Una har brødskiver. Leo har stekt ris fra middagen i går. Mira har lomper. Omar har pitabrød med hummus. Selma har fisk, og ingen er overrasket.\n\nMatpakkene er ulike, for hjemmene er ulike. Alle fire er **gode matpakker**.",
      { f: delene(), t: "En god matpakke har gjerne litt fra hver rute." },
      "Kroppen er som en liten motor. Den bruker krefter når du løper, leser, ler og regner. Maten i matpausen gir deg nye krefter, så du orker resten av dagen.",
      { f: paalegg(), t: "Pålegg er det vi har på brødet. Hva liker du?" },
      { f: oppskrift({ tittel: "Matpakke", til: 1, enhet: "matboks", tid: "10 min", voksen: "med kniven", bilde: rt("matpakke"), ting: [[2, "skiver", "grovt brød", m("grovbrod")], ["", "", "pålegg du liker", m("hvitost")], [.5, "", "gulrot", m("gulrot")], [.5, "", "eple", m("eple")], ["", "", "vann", m("vann")]], utstyr: [["smørekniv", k("smorekniv")], ["skjærefjøl", k("skjaerefjol")], ["kniv til den voksne", k("gronnsakskniv")], ["matboks", k("matboks")]], steg: [["Ha pålegg på den ene skiva.", PAKKE[0]], ["Legg skivene sammen, og del dem i to.", PAKKE[1]], ["Den voksne skjærer gulrot og eple i biter.", PAKKE[2]], ["Pakk alt i boksen. Husk drikkeflaska!", PAKKE[3]]], tips: "Bruk glutenfritt brød, lompe eller rester fra middagen. Legg et kaldt kjøleelement ved siden av boksen når dere har med fisk, egg eller kjøtt." }) },
      "### Ro i matpausen\n\nMat smaker best når vi har god tid. Derfor sitter vi ned, spiser i ro og prater med lav stemme.",
      { regel: "Ikke bytt mat med andre. Noen har **allergi**, og kan bli veldig syke av for eksempel egg, melk, nøtter eller hvete. Selv en liten smule kan være nok.\n\nBlir noen dårlige av maten? Hent en voksen **med en gang**.", navn: "Allergi er alvor", f: kort([[m("egg")], [m("melk")], [m("peanott")], [m("hvetemel")]], { h: 170 }) }
    ],
    oppg: [
      { grad: 1, sp: "Hva kan være i en matpakke? Sett ring rundt fire ting.", svar: "Brød, eple, gulrot og ost.", f: kort([[m("grovbrod")], [k("sape")], [m("eple")], [m("gulrot")], ["⚽"], [m("hvitost")]], { kol: 3, h: 176 }) },
      { grad: 2, sp: "Rydd i matboksen. Trekk strek til riktig rom.", svar: "Brød og korn: grovbrød og knekkebrød. Grønt: gulrot og agurk. Noe du vokser av: egg og hummus.", f: kasser([m("egg"), m("gulrot"), m("grovbrod"), m("hummus"), m("knekkebrod"), m("agurk")], [["brød og korn", "", "#fbe7bf"], ["grønt", "", "#dff0cf"], ["noe du\nvokser av", "", "#fff0b0"]], { s: 31 }), bred: true },
      { grad: 3, sp: "Tegn drømmematpakka di. Fyll alle tre rommene.", svar: "For eksempel lompe med ost i det store rommet, paprika i det ene lille og druer i det andre.", f: tomboks(), bred: true },
      { grad: 4, sp: "Linh tåler ikke egg. Jonas har eggebrødskive og vil gi Linh halvparten. Jonas mener det godt. Hva bør Jonas gjøre?", svar: "Jonas bør ikke gi bort eggebrødskiva, for Linh kan bli veldig syk. Jonas kan heller spørre om de skal sitte sammen. Det er også godt vasket når Jonas tørker bort smulene og vasker hendene." },
      { grad: 5, sp: "Samme brød tre dager på rad, men tre helt ulike matpakker. Klarer du det? Tegn eller skriv.", svar: "For eksempel ost og paprika på mandag, hummus og gulrot på tirsdag, makrell og agurk på onsdag.", f: felt(["mandag", "tirsdag", "onsdag"], { h: 330 }), bred: true }
    ] },
  { navn: "Vi dekker bordet", ferd: ["mh1-dekkebord"], km: "KM13619", antall: 0,
    inn: [
      "«Vi burde be den som lager skjeene, på **mat**», sier Una.\n\nAlle blir stille. Det er jo den beste ideen noen har hatt!\n\n«Da må vi øve på å dekke bordet», sier Mira.",
      { f: selmaduk(), t: "Selma øver." },
      "Å **dekke bordet** er å legge fram det vi trenger når vi skal spise. Da kan alle sette seg samtidig.",
      { f: `<div style="max-width:540px;margin:auto">${duk(RIKTIG, { navn: true })}</div>`, t: "Tallerkenen er i midten. Glasset står over kniven." },
      "1. **Tallerkenen** først, midt foran stolen.\n2. **Gaffelen** til venstre.\n3. **Kniven** til høyre. Den skarpe siden vender inn mot tallerkenen.\n4. **Skjea** til høyre for kniven.\n5. **Glasset** over kniven, og **servietten** ved gaffelen.",
      { regel: "Hold hendene opp foran deg, med håndbaken mot ansiktet. Strekk ut tommelen og pekefingeren. Den hånda som lager en riktig **L**, er den **venstre**.", navn: "Hva er venstre?", f: venstre() },
      "### Hvem skal vi be?\n\n«Det må være en voksen», sier Leo. «En som drikker kaffe.»\n\nUna skriver ei liste over alle de voksne på skolen. Så går de rundt og spør. Læreren? Nei. Rektor? Nei. Bibliotekaren? Nei. Ingen av dem lager skjeer.\n\n«Da er det ikke flere», sier Leo.",
      { f: lista(), t: "Har de husket alle?" },
      "### En ring og en prikk\n\nMira tegner et bord for å vise hvor alle skal sitte. Mira tegner det **ovenfra**, slik en fugl ser det. Bordet blir en ring. Hver person blir en prikk.\n\nSå stopper blyanten.",
      { f: miraduk(), t: "Mira ser på tegningen. Så ser Mira på skjea." },
      { tenk: "Hva er det Mira har skjønt? Se på tegningen og på merket før du leser videre.", svar: "Merket er et bord, sett ovenfra. Prikken er en som sitter der. Det er bare én." },
      { f: losning(), t: "Det er ikke et speilegg. Det er et bord." },
      "«Og det er bare **én** som sitter der», sier Omar sakte."
    ],
    oppg: [
      { grad: 1, sp: "Hvor er både kniv og gaffel på plass? Sett ring rundt.", svar: "Den første plassen. På den andre mangler gaffelen, og på den tredje mangler kniven.", f: mangler() },
      { grad: 2, sp: "Dekk ferdig. Tegn **gaffel**, **kniv** og **glass** der de skal være.", svar: "Gaffelen til venstre, kniven til høyre og glasset over kniven.", f: tomplass(), bred: true },
      { grad: 3, sp: "Tegn bordet hjemme hos deg **ovenfra**. Lag en prikk for hver som pleier å sitte der.", svar: "Et rundt bord blir en ring, og et vanlig bord blir en firkant. Prikkene er de som sitter der.", f: felt([""], { h: 380 }) },
      { grad: 4, sp: "Seks skal spise suppe. På benken står det seks tallerkener, fire skjeer og fem glass. Hva mangler?", svar: "To skjeer og ett glass." },
      { grad: 5, sp: "Lag et bordkort til en du vil spise sammen med. Hva kan du tegne på kortet, så den som kommer, ser at det er til akkurat **den**?", svar: "Tegn noe den personen liker eller er god til. Slik gjør den som lager skjeene også.", f: felt([""], { h: 260 }) }
    ] },
  ...DEL2()
  ],
  sam: ["En god **matpakke** har brød eller korn, noe grønt, frukt, noe du vokser av, og vann.", "Vi bytter ikke mat, for noen har **allergi**.", "Gaffelen til venstre, kniven til høyre, glasset over kniven.", "Når alle venter, sender og takker, blir det hyggelig rundt bordet.", "Mat er ulik fra hjem til hjem. Ingen måte er riktigere enn en annen."] }
];
}];
