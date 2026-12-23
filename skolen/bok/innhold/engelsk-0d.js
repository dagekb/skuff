/* Engelsk førskole, kapittel 6 (bevegelse, rim og den røde bussen) og 7 (billedordbok). Tegnesakene står i engelsk-0.js */
{
const B0 = BOKER["engelsk-0"];
/* ---------- Kapittel 6: bildene ---------- */
function K6(V) {
const { S, P, C, E, R, G, lem, TX, fig, klipp, FOLK, hode, person, selvann, katt, hund, sol, sky, tre, gran, hus, baat, bg, sjo, scene, ark, blomst, HEX, RØD, GUL, GRO, BLA, LIL, BRU, LYS, KRE, GRA, TUR, HV, ENG, ST, OS, rot, fart, note, seq, phode, pick, pfly, GRACE, dbuss, T, GP, BARN, bilde, staar, nr, skille, rad, ring, strek, omriss, tegn, felt, helside, si, serie, barn, pic, eng, rom, vindu, hylle, teppe, by } = V;
const { strimmel, rekke } = B0.k1(), { laave } = B0.k3(), { F } = B0.k4();
const gp = (n, x, y, s = 1) => G(x, y, s, GP[n]()), bk = (n, x, y, s, h) => G(x, y, s, BARN[n](h));
const opptur = () => scene(1000, 560, bg(1000, 560, "#c9ebfb", "#a8d58e", 250) + G(890, 90, 1.2, sol(34)) + G(300, 70, 1.1, sky(HV)) + G(80, 270, 1, tre()) + G(760, 262, .7, hus({ farge: "#ffcf5a" })) + G(940, 280, 1, tre("#6cb35c")) + bk("jump", 170, 520, 1.45, "leo") + bk("clap", 340, 526, 1.45, "una") + bk("dance", 840, 526, 1.45, "mira") + barn("omar", 676, 526, { munn: "ler", v: [-46, -150], h: [46, -150] }, 1.4) + staar(508, 540, "table", 1.6) + G(508, 442, 1.35, pick({ v: "opp", munn: "gaper", oye: "glad" })) + si(500, 130, "Jump!", { til: [6, 90], s: 60 }), "Pickle står på en benk og roper jump. Barna hopper, klapper og danser");
const tolv = ["jump", "run", "walk", "stop", "clap", "wave", "dance", "sing", "sit down", "stand up", "turn around", "sleep"];
const gjor12 = () => helside(felt(tolv.map(w => d => G(d / 2 + (w === "run" ? 12 : w === "stop" ? -26 : 0), w === "sleep" ? 178 : 196, w === "climb" ? .92 : 1, GP[w]()) + TX(d / 2, 256, w, { s: 36 })), { kol: 4, h: 278, f: ["#fdf0d3", "#e3f1fb", "#e6f4df", "#fbe3ec", "#ece4fa"] }));
const roser = () => fig(1000, 262, bg(1000, 262, "#c9ebfb", "#a8d58e", 110) + G(900, 60, .9, sol(30)) + [["leo", 210, 0], ["mira", 400, 1], ["una", 600, 0], ["omar", 790, 1]].map(([n, x, i]) => barn(n, x, 252, { munn: "ler", v: [-66, -84], h: [66, -84] }, 1.24)).join("") + [60, 130, 310, 500, 700, 880, 950].map((x, i) => G(x, 256, 1.1, blomst(["#ff8cc0", "#ffd12e", "#fff"][i % 3], 26))).join(""), "Fire barn leier hverandre og går i ring");
const hvilken = () => ring([["swim", "sleep", "sing"], ["clap", "climb", "walk"], ["kick", "drink", "climb"], ["sit down", "run", "eat"]], { h: 176, s: 1.55 });
const ikke = () => ring([["run", "walk"], ["read", "sleep"], ["sit down", "stand up"]], { h: 128, s: 1.18 });
const etter = () => felt(["jump", "sit down", "clap", "turn around"].map(w => d => G(d / 2 + 6, 244, 1.05, GP[w]()) + R(12, 12, 58, 58, HV, 10, 3)), { h: 268, f: ["#fdf0d3", "#e3f1fb", "#e6f4df", "#fbe3ec"] });
const antall = () => ark(1000, 4 * 118, ["jump", "clap", "turn around", "wave"].map((w, i) => (i ? skille(i * 118) : "") + nr(44, i * 118 + 59, i + 1, ENG, 24) + bilde(190, i * 118 + 57, w, 1.08) + seq(5).map(j => C(360 + j * 130, i * 118 + 59, 36, HV, 3.4)).join("")).join(""), "Fire bevegelser med fem tomme ringer etter hver");
const dans4 = () => felt(seq(4).map(i => d => nr(40, 40, i + 1, ENG, 24)), { h: 380 });
/* Spillebrettet: 20 ruter i en slange, fra husken til huset til Pickle */
const brett = () => { const kol = 4, d = 236, h = 214, l = ["start", "jump", null, "clap", "turn around", null, "sit down", "wave", null, "dance", "stop", null, "sing", "run", null, "climb", "sleep", null, "stand up", "home"]; return helside(ark(1000, 1130, `<rect width="1000" height="1130" rx="24" fill="#a8d58e"/>` + l.map((w, i) => { const r = Math.floor(i / kol), k = r % 2 ? kol - 1 - (i % kol) : i % kol, x = 28 + k * d, y = 30 + r * h, mid = x + d / 2; return (i < 19 ? ((i % kol) < 3 ? R(r % 2 ? x - 20 : x + d - 34, y + h / 2 - 30, 54, 42, "#fdf0d3", 0, 0) : R(mid - 28, y + h - 34, 42, 54, "#fdf0d3", 0, 0)) : ""); }).join("") + l.map((w, i) => { const r = Math.floor(i / kol), k = r % 2 ? kol - 1 - (i % kol) : i % kol, x = 28 + k * d, y = 30 + r * h, cx = x + (d - 22) / 2; return R(x, y, d - 22, h - 24, w === "start" ? "#bfe6fa" : w === "home" ? "#ffe27a" : w ? HV : ["#fbe3ec", "#ece4fa", "#e3f1fb"][i % 3], 20, 3) + (w === "start" ? TX(cx, y + 108, "Start", { s: 50 }) : w === "home" ? G(cx, y + 176, .72, hus({ farge: "#e0a558", pipe: false })) : w ? G(cx + (w === "stop" ? -20 : w === "run" ? 10 : 0), y + (w === "sleep" ? 124 : 138), .73, GP[w]()) + TX(cx, y + 178, w, { s: 28 }) : G(cx, y + 92, 1.2, blomst(["#ff8cc0", "#ffd12e", "#7fb3e0"][i % 3], 24))) + nr(x + 26, y + 26, i + 1, "#5b6078", 18); }).join(""), "Et spillebrett med tjue ruter")); };
/* Letebildet: lekeplassen */
const klatre = (x, y, s) => G(x, y, s, P("M-130 0V-450M130 0V-450", "none", 18) + ST("M-130 0V-450M130 0V-450", LYS, 11) + R(-150, -320, 300, 24, LYS, 5) + P("M-160 -450L0 -550L160 -450Z", "#ffcf5a") + seq(5).map(i => OS(`M-126 ${-50 - i * 52}H-20`, "#ffcf5a", 7)).join("") + P("M-20 0V-296", "none", 12) + ST("M-20 0V-296", LYS, 6));
const lekeplass = () => helside(scene(1000, 1330, bg(1000, 1160, "#c9ebfb", "#b7dea0", 330) + G(120, 100, 1.4, sol(36)) + G(420, 90, 1.3, sky(HV)) + `<g transform="translate(-30 0)">` + by(560, 336) + "</g>" + `<path d="M0 372H1000" stroke="#7d8190" stroke-width="72"/><path d="M0 372H1000" stroke="#fff" stroke-width="4" stroke-dasharray="26 20"/>` + G(760, 396, 1.12, dbuss({ folk: false })) + barn(GRACE, 520, 440, { munn: "o", h: [44, -110] }, 1.12) + G(574, 322, 1, R(-24, -30, 48, 60, HV, 4) + G(0, 2, .62, phode({ munn: "lukket" })))
  + klatre(230, 860, 1.15) + bk("climb", 146, 800, 1.1, "una") + P("M372 520L610 852H700", "none", 40) + ST("M372 520L610 852H700", "#ffcf5a", 30) + barn("mira", 286, 496, { munn: "ler", v: [-40, -140], h: [40, -96] }, .86)
  + E(860, 690, 150, 40, "#f3dcae") + E(860, 684, 126, 30, "#e9c98c", 0) + staar(800, 700, "bucket", .9) + barn(F.adam, 900, 700, { munn: "ler", v: [-40, -50] }, 1.05) + G(806, 640, .62, pick({ v: "ned", munn: "lukket", se: 2, hale: false })) + klipp('<rect x="755" y="640" width="100" height="80"/>', staar(800, 700, "bucket", .9))
  + P("M-20 1000C140 930 350 950 390 1040C410 1110 290 1160 -20 1170Z", "#7cc4e6") + G(150, 1072, 1, selvann({ munn: "ler" })) + staar(280, 1050, "boat", 1) + staar(60, 1030, "duck", .6) + staar(290, 1126, "duck", .6)
  + G(940, 890, 1.1, tre()) + barn(F.ahkku, 700, 806, { munn: "smil", v: [-10, -92], h: [12, -92] }, 1.05) + staar(704, 746, "book", .55) + staar(94, 930, "bike", 1.1) + bk("run", 628, 1056, 1.35, "leo") + G(926, 1010, .9, hund({ munn: "ler" })) + bk("kick", 850, 1136, 1.45, F.yasmin) + staar(718, 1150, "football", .8) + barn("omar", 482, 1146, { munn: "ler", se: 1, h: [44, -124] }, 1.35)
  + strimmel(["bucket", "duck", "football", "bike", "book", "seal", "dog", "boat"], 1160), "En lekeplass der alle gjør noe. Pickle gjemmer seg i sandkassen"));
/* 6C */
const rimpar = () => felt([["cat", "hat"], ["house", "mouse"], ["star", "car"], ["snake", "cake"], ["bee", "tree"], ["dog", "frog"]].map(([a, b]) => d => bilde(d * .27, 96, a, 1.35) + bilde(d * .74, 96, b, 1.35) + TX(d * .27, 206, a, { s: 36 }) + TX(d * .74, 206, b, { s: 36 })), { kol: 3, h: 228, f: ["#fdf0d3", "#e3f1fb", "#e6f4df", "#fbe3ec", "#ece4fa", "#fdf0d3"] });
const fiolin = G(0, 0, 1, C(0, 16, 20, "#b5622c") + C(0, -8, 15, "#b5622c") + R(-4, -58, 8, 52, "#5b3b24", 2) + P("M0 -40V22", "none", 1.6));
const diddle = () => fig(1000, 420, `<rect width="1000" height="420" rx="20" fill="#27305e"/>` + P("M-10 340C200 280 460 330 700 310C860 296 960 320 1010 330V430H-10Z", "#4f7d5a") + [[70, 60], [240, 120], [380, 50], [660, 60], [930, 80], [820, 200]].map(([x, y]) => bilde(x, y, "star", .34)).join("") + C(520, 204, 78, "#ffe27a") + C(494, 190, 12, "#f0c94a", 0) + C(546, 230, 16, "#f0c94a", 0) + rot(-16, bilde(0, 0, "cow", 1.6), 520, 98) + fart(["M390 180Q420 140 440 126", "M380 214Q410 180 430 166"], "#fff") + G(150, 372, 1.7, katt({ munn: "ler" })) + rot(28, fiolin, 208, 290) + ST("M170 330L252 262", "#fff3dc", 5) + G(700, 380, 1.15, hund({ munn: "ler" })) + G(836, 366, 1, ST("M-14 20V44M14 20V44", S, 6) + C(0, -8, 38, HV) + C(0, -8, 26, "#eaf6fc", 2) + C(-9, -14, 3.6, S, 0) + C(9, -14, 3.6, S, 0) + P("M-9 -2Q0 8 9 -2", "none", 2.6)) + G(924, 366, 1, ST("M-8 20V44M8 20V44", S, 6) + R(-5, -14, 10, 38, "#dfe5ec", 4) + E(0, -34, 18, 25, "#dfe5ec") + C(-6, -36, 3, S, 0) + C(6, -36, 3, S, 0) + P("M-6 -26Q0 -20 6 -26", "none", 2.2)) + OS("M872 352Q890 340 908 352", "#dfe5ec", 4), "Kua hopper over månen, katten spiller fele, og fatet løper av sted med skjea");
const stavelser = () => felt(["cat", "tiger", "banana", "elephant", "monkey", "crocodile"].map(n => d => bilde(d / 2, 74, n, 1.12) + seq(3).map(i => C(d / 2 + (i - 1) * 62, 162, 21, HV, 3)).join("")), { kol: 3, h: 200 });
const rimstrek = () => strek(["cat", "star", "house", "bee"], ["mouse", "tree", "hat", "car"], { h: 90, s: .84 });
const samme = () => ring([["fish", "walk", "apple"], ["thirsty", "dog", "egg"], ["sun", "ball", "key"], ["star", "moon", "hat"]], { h: 82, s: .77 });
const ute = () => ring([["cat", "hat", "dog"], ["star", "fish", "car"], ["snake", "cake", "ball"], ["house", "bed", "mouse"]], { h: 82, s: .77 });
/* 6D: boka i boka */
const vei = (w, h, y) => `<rect y="${y}" width="${w}" height="${h - y}" fill="#7d8190"/>` + ST(`M0 ${(y + h) / 2 + 14}H${w}`, HV, 5).replace("stroke-linecap", 'stroke-dasharray="40 30" stroke-linecap') + P(`M0 ${y}H${w}`, "none", 3);
const TA = GRACE, buss2 = (x, y, s, inni, o = {}) => G(x, y, s, dbuss({ folk: false, ...o }) + (inni || ""));
const BOK = [
  (w, h) => bg(w, h, "#c9ebfb", "#a8d58e", 330) + G(880, 90, 1.2, sol(34)) + G(160, 80, 1.2, sky(HV)) + vei(w, h, 400) + buss2(600, 470, 1.9, klipp('<rect x="4" y="-180" width="60" height="54" rx="7"/>', G(34, -112, .52, pick({ v: "opp", munn: "aapen", oye: "glad" })))) + barn(TA, 190, 484, { munn: "ler", h: [52, -170] }, 1.62),
  (w, h) => `<rect width="${w}" height="${h}" fill="#c9ebfb"/>` + G(850, 90, 1.3, sky(HV)) + G(620, 420, 1.3, sky(HV)) + R(-20, -20, 480, 560, RØD, 0) + P("M460 0V500", "none", 4) + R(90, 90, 270, 220, "#5b6078", 16) + R(90, 90, 270, 100, "#cfeaf7", 14) + R(80, 306, 290, 22, KRE, 6) + `<rect y="380" width="458" height="34" fill="${KRE}"/>` + G(690, 262, 1.75, pfly({ munn: "aapen" })) + fart(["M470 230H560", "M440 270H540", "M470 310H556"], BLA, 5),
  (w, h) => bg(w, h, "#c9ebfb", "#a8d58e", 330) + G(120, 80, 1.1, sky(HV)) + vei(w, h, 390) + buss2(560, 470, 1.95) + G(176, 500, 1.6, person({ ...TA }, { munn: "o", se: 3, sitt: true, h: [44, -60], v: [-34, -50] })) + staar(470, 496, "cat", .8),
  (w, h) => bg(w, h, "#c9ebfb", "#a8d58e", 300) + laave(210, 420, .9) + buss2(846, 330, .56) + barn(TA, 760, 486, { munn: "o", v: [-50, -170] }, 1.6) + staar(480, 484, "cow", 3) + si(320, 60, "Moo!", { til: [70, 110], s: 56 }),
  (w, h) => bg(w, h, "#c9ebfb", "#a8d58e", 380) + G(420, 480, 2.7, tre()) + bilde(350, 200, "bird", .9) + bilde(470, 130, "bird", .9, { speil: true }) + bilde(500, 250, "bird", .9) + barn(TA, 760, 490, { munn: "smil", v: [-54, -172], se: -3 }, 1.6) + buss2(906, 384, .4),
  (w, h) => `<rect width="${w}" height="${h}" fill="#27305e"/><rect y="380" width="${w}" height="140" fill="#3f5a4c"/>` + bilde(860, 100, "moon", 1.3) + [[90, 70], [240, 130], [420, 60], [600, 110], [720, 50], [950, 210]].map(([x, y]) => bilde(x, y, "star", .3)).join("") + buss2(420, 460, 1.8, klipp('<rect x="54" y="-91" width="82" height="48" rx="8"/>', G(94, -61, .62, hode(TA, { munn: "trist", oye: "ned" }) + P("M-26 50C-24 24 24 24 26 50Z", TA.genser)) + E(86, -56, 2.6, 4.4, "#7cc7ff", 1.5))),
  (w, h) => bg(w, h, "#c9ebfb", "#a8d58e", 330) + vei(w, h, 410) + R(690, -20, 330, 440, "#f4d8a4") + R(740, 40, 90, 90, "#cfeaf7", 4) + R(880, 40, 90, 90, "#cfeaf7", 4) + R(740, 330, 90, 90, "#cfeaf7", 4) + R(880, 330, 90, 90, "#cfeaf7", 4) + G(800, 262, .92, pick({ v: "opp", munn: "gaper", oye: "lukket" })) + `<g>${rekke(700, 280, 236, 292)}</g>` + si(560, 40, "Hello! Hello!", { til: [150, 90], s: 48 }) + buss2(280, 484, 1.55, klipp('<rect x="54" y="-91" width="82" height="48" rx="8"/>', G(94, -61, .62, hode(TA, { munn: "o", se: 3 }) + P("M-26 50C-24 24 24 24 26 50Z", TA.genser)))),
  (w, h) => bg(w, h, "#fff3d6", "#a8d58e", 380) + buss2(180, 440, 1.2) + barn(TA, 560, 492, { munn: "ler", oye: "lukket", v: [-30, -150], h: [34, -150] }, 1.95) + G(560, 324, 1.35, pick({ v: "ut", munn: "aapen", oye: "glad" })) + [[340, 90], [760, 80], [850, 210], [300, 230], [700, 190]].map(([x, y], i) => G(x, y, [1, 1.3, .9, .8, .7][i], P("M0 14C-26 -4 -16 -24 0 -12C16 -24 26 -4 0 14Z", "#ff5f7e"))).join("")];
const side = i => scene(1000, 500, BOK[i](1000, 500), ["Grace, bussen og Pickle", "Pickle flyr ut av vinduet", "Grace leter under bussen", "Grace spør kua", "Grace leter i treet", "Det er natt, og Grace er lei seg", "Pickle roper hello fra balkongen", "Grace og Pickle klemmer hverandre"][i]);
const blandet = () => serie([5, 0, 7, 3].map(i => (w, h) => G(0, 0, w / 1000, BOK[i](1000, 500))), { kol: 2, h: 245, tom: true });
const malbuss = () => ark(1000, 620, omriss(G(500, 590, 2.9, dbuss({ folk: false }))), "En buss å fargelegge");
const farvel = () => helside(scene(1000, 800, bg(1000, 200, "#c9ebfb", "#c9ebfb", 200) + `<g transform="translate(0 180)">` + bg(1000, 620, "#c9ebfb", "#a8d58e", 330) + sjo(1000, 330, 270) + G(110, 0, 1.6, sol(36)) + G(860, -80, 1.6, sky(HV)) + G(420, -90, 1.2, sky(HV)) + bilde(300, 60, "bird", .5) + bilde(240, 100, "bird", .4) + G(150, 318, .55, baat(RØD)) + G(330, 322, .62, selvann({ munn: "ler" })) + `<rect y="330" width="1000" height="150" fill="#7d8190"/>` + ST("M0 446H1000", HV, 5).replace("stroke-linecap", 'stroke-dasharray="40 30" stroke-linecap') + P("M0 330H1000M0 480H1000", "none", 3) + buss2(640, 436, 1.62, klipp('<rect x="54" y="-91" width="82" height="48" rx="8"/>', G(112, -61, .62, hode(TA, { munn: "ler" }) + P("M-26 50C-24 24 24 24 26 50Z", TA.genser)) + G(72, -42, .34, pick({ v: ["opp", "ned"], munn: "aapen", oye: "glad" })))) + si(700, 8, "Goodbye!", { til: [80, 44], s: 48 }) + barn("leo", 130, 604, { munn: "ler", h: [48, -130] }, 1.4) + barn("mira", 330, 604, { munn: "ler", v: [-48, -130] }, 1.4) + barn("una", 530, 604, { munn: "ler", h: [48, -130] }, 1.4) + barn("omar", 730, 604, { munn: "ler", h: [48, -130] }, 1.35) + barn(F.adam, 890, 604, { munn: "ler", v: [-46, -146], h: [46, -146] }, 1.1) + "</g>", "Bussen kjører av sted med Grace og Pickle. Barna vinker"));
const diplom = () => ark(1000, 500, R(5, 5, 990, 490, "#fff8e4", 26, 4) + R(26, 26, 948, 448, "none", 18, 4, `style="stroke:${ENG}"`) + TX(500, 106, "Well done!", { s: 84, f: ENG }) + TX(500, 146, "Bra jobbet!", { s: 36, f: "#5b6078" }) + ST("M250 226H750", "#5b6078", 3) + G(150, 468, 1.5, pick({ v: ["ned", "opp"], munn: "aapen", oye: "glad" })) + seq(10).map(i => G(330 + (i % 5) * 124, 306 + Math.floor(i / 5) * 104, 1.05, omriss(pic("star")()) + TX(0, 12, i + 1, { s: 24 }))).join(""), "Et diplom med plass til navn og ti stjerner å fargelegge");
/* Tegninger til bokstavplakaten, i ruter på 100 x 100 */
const van = () => P("M-46 30V-26Q-46 -34 -38 -34H18Q30 -34 36 -18L46 -4V30Z", "#7fb3e0") + P("M12 -24H20Q26 -24 30 -12L34 -2H12Z", "#eaf6fc", 2.4) + R(-38, -24, 40, 24, "#fff", 4, 2.4) + `<path d="M-44 10H44" stroke="#fff" stroke-width="6"/>` + [-24, 26].map(x => C(x, 32, 12, "#3d3b52") + C(x, 32, 5, "#dfe5ec", 2)).join("");
const queen = () => G(0, 12, .84, hode({ hud: "#7a4a2c", haar: "#1f1a24", fris: "fletter" }, { munn: "smil" })) + G(0, -29, .5, T.krone());
const boks = () => P("M-36 -14L0 -28L36 -14L0 0Z", "#8a5a30") + P("M-36 -14V26L0 42V0Z", "#d9a866") + P("M36 -14V26L0 42V0Z", "#c08c4c") + P("M-36 -14L-48 -28L-10 -40L0 -28ZM36 -14L48 -28L10 -40L0 -28Z", "#e9bd80", 2.6);
const yoyo = () => ST("M-20 -46C6 -40 10 -20 8 4", S, 3) + C(6, 18, 27, "#e23b2e") + C(6, 18, 15, "#ffcf5a", 2.6) + C(6, 18, 5, S, 0) + C(-22, -44, 6, HV, 2.6);
const zebra = () => { const k = "M-28 -2Q-26 -14 -10 -14H24Q38 -14 38 0V42H28V20H-6V42H-18V20Q-28 14 -28 -2Z", h = "M-14 -8L-26 -20Q-46 -16 -46 -26Q-46 -36 -32 -42L-28 -50L-22 -44Q-10 -42 -4 -14Z"; return P("M38 -6Q48 6 44 22", "none", 5) + P(k, HV) + klipp(`<path d="${k}"/>`, [-14, -2, 10, 22, 33].map(x => `<path d="M${x} -16Q${x + 5} 0 ${x - 1} 22" stroke="#1d1a2f" stroke-width="5" fill="none"/>`).join("") + `<path d="M-20 30H-4M26 30H40" stroke="#1d1a2f" stroke-width="4"/>`) + P(k, "none", 3) + P(h, HV) + klipp(`<path d="${h}"/>`, `<path d="M-24 -46L-22 -22M-14 -46L-16 -14M-6 -36L-10 -8" stroke="#1d1a2f" stroke-width="4.500" fill="none"/>` + E(-44, -26, 9, 9, "#5b6078", 0)) + P(h, "none", 3) + C(-31, -34, 2.8, S, 0); };
const ABC = [["apple", "apple"], ["ball", "ball"], ["cat", "cat"], ["dog", "dog"], ["elephant", "elephant"], ["fish", "fish"], ["guitar", "guitar"], ["hat", "hat"], ["ice cream", "ice cream"], ["juice", "juice"], ["kite", "kite"], ["lion", "lion"], ["monkey", "monkey"], ["nose", "nose"], ["orange", "orange"], ["pizza", "pizza"], [queen, "queen"], ["robot", "robot"], ["sun", "sun"], ["tiger", "tiger"], ["umbrella", "umbrella"], [van, "van"], ["water", "water"], [boks, "box"], [yoyo, "yo-yo"], [zebra, "zebra"]];
const plakat = () => { const F5 = ["#fdf0d3", "#e3f1fb", "#e6f4df", "#fbe3ec", "#ece4fa"]; return helside(ark(1000, 1290, ABC.map(([b, t], i) => { const x = 6 + (i % 5) * 198, y = 6 + Math.floor(i / 5) * 214, L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i]; return R(x, y, 190, 204, F5[(i + Math.floor(i / 5)) % 5], 16, 3) + TX(x + 16, y + 46, L + L.toLowerCase(), { s: 44, a: "start", f: ENG }) + bilde(x + 104, y + 108, b, 1.12) + TX(x + 95, y + 192, t, { s: 30 }); }).join("") + G(500, 1270, 1.15, pick({ v: "opp", munn: "gaper", oye: "glad" })) + si(740, 1096, "A, B, C!", { til: [-170, 70], s: 50 }), "Alfabetet med et engelsk ord og et bilde til hver bokstav")); };
const munner = () => { const L = "#d9534a"; return [
  C(0, 0, 74, "#d7a172") + P("M-44 0Q-22 -22 0 -12Q22 -22 44 0Q22 28 0 28Q-22 28 -44 0Z", L) + P("M-32 0H32Q18 12 0 12T-32 0Z", "#5a1a22", 2) + R(-26, -4, 52, 8, HV, 2, 1.6) + E(0, 10, 17, 9, "#ff8fa3", 2),
  C(0, 0, 74, "#8a5a3a") + C(0, 4, 22, L) + C(0, 4, 9, "#5a1a22", 2.4) + fart(["M-42 -14l-12 -8M42 -14l12 -8M-44 12h-13M44 12h13"], HV, 4),
  C(0, 0, 74, "#f0c9a4") + P("M-44 -4Q-22 -24 0 -14Q22 -24 44 -4Z", L) + R(-24, -6, 48, 14, HV, 3, 2) + P("M-38 8Q0 0 38 8Q22 32 0 32T-38 8Z", L),
  C(0, 0, 74, "#d9a47c") + P("M-46 0Q-22 -22 0 -16Q22 -22 46 0Q22 26 0 26T-46 0Z", L) + R(-32, -6, 64, 14, HV, 4, 2) + P("M-16 -6V8M0 -6V8M16 -6V8", "none", 1.6) + fart(["M-44 48q8 -9 16 0t16 0t16 0t16 0t16 0"], HV, 4)]; };
const lyder = () => { const m = munner(); return felt([[() => TX(0, 32, "3", { s: 96, f: ENG }), "th", "three"], ["water", "w", "water"], [van, "v", "van"], [zebra, "z", "zebra"]].map(([b, l, t], i) => d => TX(26, 56, l, { s: 50, a: "start", f: ENG }) + bilde(d / 2 + 16, 118, b, 1.3) + TX(d / 2, 222, t, { s: 38 }) + G(d / 2, 322, 1, m[i])), { h: 414, f: ["#fdf0d3", "#e3f1fb", "#e6f4df", "#fbe3ec"] }); };
/* Kapittel 7 */
const ordbok = () => scene(1000, 560, rom(1000, 560, 400, "#dff2ff") + hylle(40, 180, 250) + staar(100, 180, "robot", 1) + staar(210, 180, "boat", 1) + hylle(710, 180, 250) + staar(780, 180, "teddy", 1) + staar(890, 180, "clock", .9) + teppe(500, 470, 440, 80) + P("M160 250Q330 210 500 262Q670 210 840 250V492Q670 452 500 504Q330 452 160 492Z", "#b8245f", 4) + P("M176 236Q340 200 500 252V486Q340 436 176 474Z", "#fffdf6") + P("M824 236Q660 200 500 252V486Q660 436 824 474Z", "#fffdf6") + [["cat", 250, 296], ["apple", 340, 290], ["car", 432, 308], ["duck", 250, 396], ["sun", 340, 388], ["hat", 432, 406], ["cake", 568, 308], ["ball", 660, 290], ["tree", 750, 296], ["bus", 568, 406], ["frog", 660, 388], ["star", 750, 396]].map(([n, x, y]) => bilde(x, y, n, .8)).join("") + G(500, 262, 1.15, pick({ v: "ut", munn: "aapen", oye: "glad" })) + barn("omar", 70, 540, { munn: "ler", h: [48, -100] }, 1.4) + barn("mira", 926, 546, { munn: "ler", v: [-48, -100] }, 1.4), "Pickle sitter på en stor billedordbok");
return { opptur, gjor12, roser, hvilken, ikke, etter, antall, dans4, brett, lekeplass, rimpar, diddle, stavelser, rimstrek, samme, ute, plakat, lyder, van, ordbok, side, blandet, malbuss, farvel, diplom };
}
B0.k6 = () => K6(B0.v());
/* ---------- Kapittel 6: teksten ---------- */
B0.mer = [...(B0.mer || []), () => { const V = B0.v(), B = B0.k6(), { hoyt, O, voksen, tegn, en } = V; return en([
  { navn: "Jump and sing!", f: B.opptur(), laer: ["å gjøre det noen ber deg om på engelsk", "rim, klapping og fire nye lyder", "hvem Grace er, og hvor Pickle hører til"],
    inn: ["Bamsen er funnet, rommet er ryddig, og sola skinner. «~Come on!~» roper Pickle. «Kom igjen!»\n\nPickle står på en benk i parken og bestemmer. Hva gjør barna? Kan du gjøre det samme?"],
    del: [
      { navn: "Jump, clap, stop!", ferd: ["e0-bevegelse"], antall: 0,
        inn: [
          "«~Jump!~» roper Pickle. Leo hopper så høyt han kan.\n\n«~Turn around!~» Omar tar tak i hjulene og snurrer rundt med stolen. «~Clap!~» Una klapper så det smeller.\n\n«~Stop!~» roper Pickle. Alle står bom stille. Mira står på ett bein og skjelver. Hvor lenge klarer hun det?",
          { f: B.gjor12() },
          { regel: "- ~Jump!~ Hopp!\n- ~Jump three times!~ Hopp tre ganger!\n- ~Sit down, please!~ Sett deg, er du snill!\n- ~Don't run!~ Ikke løp!", navn: "Hør, og gjør det" },
          { gjor: "Sett på musikk. Alle danser: ~Dance!~\n\nMusikken stopper. ~Stop!~ Nå står alle som statuer.\n\nSå roper én noe nytt: ~Clap! Turn around! Sit down!~ Når alle har gjort det, begynner musikken igjen. Bytt på å være den som roper.", navn: "Dance and stop" },
          voksen("Gjør bevegelsen selv også. Da skjønner barnet ordet uten at du oversetter. Alle gjør det på sin måte: Man kan danse med armene, hoppe med fingrene og snurre med en rullestol.\n\nVent med ~don't~ til de andre ordene sitter. ~Don't jump!~ er vanskelig, for barnet hører ~jump~ og er alt i lufta."),
          { les: "Ring-a-ring o' roses", tekst: "~Ring-a-ring o' roses,~\n~a pocket full of posies,~\n~A-tishoo! A-tishoo!~\n~We all fall down.~", av: "Gammel engelsk ringlek", dikt: true, f: B.roser() },
          voksen("Hold hverandre i hendene og gå i ring. ~Posies~ er små blomsterbuketter, og ~a-tishoo~ er et nys. På ~down~ setter alle seg på gulvet. Så er det opp igjen: ~Stand up!~", "Slik gjør dere det"),
          "### Hopp hjem\n\nFinn en terning og en knapp til hver. Tell på engelsk når du flytter: ~One, two, three …~ Kommer du til et bilde, sier du ordet og gjør det. På en blomst hviler du. Først hjem til huset vinner.", { f: B.brett() }
        ],
        oppg: [
          O(1, hoyt("Hva sier Pickle? Gjør det selv først. Sett så ring på bildet.", "~Sleep!~", "~Climb!~", "~Kick!~", "~Sit down!~"), B.hvilken(), "1 sove, 2 klatre, 3 sparke, 4 sette seg."),
          O(2, hoyt("Hvor mange ganger? Gjør det, og tell høyt på engelsk. Fargelegg én ring for hver gang.", "~Jump three times!~", "~Clap five times!~", "~Turn around two times!~", "~Wave four times!~"), B.antall(), "1 tre ringer, 2 fem ringer, 3 to ringer, 4 fire ringer."),
          O(3, hoyt("Hør hele beskjeden, og gjør den. Hva kom først? Skriv 1, 2, 3 og 4 i rutene.", "~First, clap. Then jump. Then turn around. Then sit down.~"), B.etter(), "Klappe er 1, hoppe er 2, snu seg rundt er 3, og sette seg er 4."),
          O(4, hoyt("Hør godt etter! Hva skal du gjøre, og hva skal du ikke gjøre? Sett ring rundt det du skal gjøre.", "~Don't run! Walk!~", "~Don't sleep! Read!~", "~Don't stand up! Sit down, please!~"), B.ikke(), "1 gå, 2 lese, 3 sette seg. ~Don't~ betyr «ikke»."),
          O(5, "Lag din egen dans! Tegn fire bevegelser i rutene. Rop dem på engelsk mens dere danser. Den voksne må være med.", B.dans4(), "For eksempel ~Jump! Clap! Turn around! Stop!~ Gjør den to ganger, så husker du den.")
        ] },
      { navn: "Where is Pickle?", km: "KM13334",
        inn: [
          "Alle løper til lekeplassen. Mira tar sklia. Una klatrer. Leo løper alt han kan, og Yasmin sparker ballen.\n\nMen ~where is Pickle?~\n\nBorte på veien har det stoppet en stor, rød buss. En dame i gul genser holder opp et ark og roper. Barna er så opptatt av å leke at de ikke ser henne. Ser du hva det er på arket?",
          { gjor: "Én gjør noe uten å si et ord. De andre gjetter på engelsk: ~Swim! Climb! Drink!~\n\nDen som gjetter riktig, er nestemann. Er dere bare to, bytter dere på. Den voksne må gjøre minst ett dyr også.", navn: "Gjett hva jeg gjør" },
          { snakk: "Hva gjør du først når du kommer til en lekeplass? Finn ordet på engelsk, eller vis det med kroppen." },
          { f: B.lekeplass(), t: "Finn tingene i raden nederst. Fargelegg ringen under når du har funnet dem." }
        ],
        oppg: [
          O(1, hoyt("Finn og pek. ~Where is …~", "~Pickle?~", "~the bike?~", "~the boat?~", "~the dog?~"), "", "Pickle sitter i bøtta i sandkassen. Sykkelen står ved klatrestativet, båten er på dammen, og hunden er bak Yasmin."),
          O(2, hoyt("Er det sant? Svar ~Yes!~ eller ~No!~", "~Leo is running.~", "~Una is sleeping.~", "~Omar is waving.~", "~Yasmin is reading.~"), "", "1 ~Yes!~ 2 ~No!~ Una klatrer. 3 ~Yes!~ 4 ~No!~ Yasmin sparker ball. Det er áhkku som har en bok."),
          O(3, "~How many ducks? How many wheels on the red bus?~ Tell på engelsk. ~Wheels~ er hjul.", "", "~Two ducks~ og ~two wheels~. Bussen har to hjul til på den andre siden, men dem ser vi ikke."),
          O(4, hoyt("~Who is it?~ Hvem er det?", "~She is climbing.~", "~Splash! Who is in the water with a red hat?~", "~She has grey hair and a yellow jumper.~"), "", "1 Una. 2 Selma, selen med rød lue. 3 Damen ved bussen. ~Jumper~ betyr genser."),
          O(5, "Tegn din egen lekeplass. Hvem er der, og hva gjør de? Fortell den voksne med engelske ord.", V.helside(tegn(1060, "My playground")), "For eksempel ~Grandpa! Jump!~ ~Playground~ betyr lekeplass.")
        ] },
      { navn: "Cat, hat, banana", km: "KM13329 KM13331",
        inn: [
          "På vei hjem finner Pickle på noe nytt. «~Cat, hat!~» sier Pickle. «~House, mouse!~»\n\n«De rimer!» sier Una. «Det går an å rime på engelsk også!»\n\nSi ordene høyt to og to. Hør hvordan de slutter.",
          { f: B.rimpar() },
          { gjor: "Klapp ordene i biter. ~Cat~ har ett klapp. ~Ti-ger~ har to. ~Ba-na-na~ har tre!\n\nHvor mange klapp har navnet ditt? Og ~di-no-saur~? Tramp dem også. Et langt ord trenger mange tramp.", navn: "Klapp og tramp" },
          { les: "Hey diddle diddle", tekst: "~Hey diddle diddle,~\n~the cat and the fiddle,~\n~the cow jumped over the moon.~\n~The little dog laughed~\n~to see such sport,~\n~and the dish ran away with the spoon.~", av: "Gammelt engelsk barnerim, trykt på 1700-tallet", dikt: true, f: B.diddle() },
          voksen("Her er det bare tull: Katten spiller fele, kua hopper over månen, den lille hunden ler, og fatet løper av sted med skjea. Pek på bildet mens du leser. Stopp før ~moon~ og ~spoon~ når dere kan det. Kanskje barnet sier ordet selv.", "Hva handler det om?"),
          "Noen engelske lyder har vi ikke på norsk. Da må munnen gjøre noe nytt. Se på munnene, og prøv foran speilet:",
          { f: B.lyder() },
          voksen("- **Th**, som i ~three~: Legg tungespissen mellom tennene, og blås.\n- **W**, som i ~water~: Lag en liten, rund munn, som når du blåser ut et lys. Tennene rører ikke leppa.\n- **V**, som i ~van~: Sett tennene på underleppa, og la det dirre godt.\n- **Z**, som i ~zebra~: Lag en s, og sett på stemmen. Da summer den som ei bie. Kjenn med en finger på halsen.\n\nFolk snakker engelsk på mange måter rundt i verden, og alle er like riktige.\n\nPå neste side er det en plakat med bokstavene. Noen har andre navn enn på norsk: A heter omtrent «ei», og E heter «i». Nesten ingen engelske ord begynner på x, så der har vi tatt et ord som slutter på x.", "Fire nye lyder"),
          { f: B.plakat(), t: "Finn den første bokstaven i navnet ditt. Hva er det bilde av der? Engelsk har 26 bokstaver, men ikke æ, ø og å." }
        ],
        oppg: [
          O(1, hoyt("Hva rimer? Si alle ordene, og trekk strek.", "~cat, star, house, bee~", "~mouse, tree, hat, car~"), B.rimstrek(), "~Cat~ og ~hat~, ~star~ og ~car~, ~house~ og ~mouse~, ~bee~ og ~tree~."),
          O(2, hoyt("Klapp ordet. Fargelegg én ring for hvert klapp.", "~cat, tiger, banana, elephant, monkey, crocodile~"), B.stavelser(), "~Cat~ har ett klapp. ~Tiger~ og ~monkey~ har to. ~Banana, elephant~ og ~crocodile~ har tre."),
          O(3, hoyt("Ett ord i hver rad rimer ikke. Sett kryss over det.", "~cat, hat, dog~", "~star, fish, car~", "~snake, cake, ball~", "~house, bed, mouse~"), B.ute(), "1 ~dog~, 2 ~fish~, 3 ~ball~, 4 ~bed~."),
          O(4, hoyt("Hvilket bilde begynner med samme lyd? Si alle ordene i raden, og sett ring.", "~Water~ begynner som … ~fish, walk, apple~", "~Thank you~ begynner som … ~thirsty, dog, egg~", "~Banana~ begynner som … ~sun, ball, key~", "~Hello~ begynner som … ~star, moon, hat~"), B.samme(), "1 ~walk~, 2 ~thirsty~, 3 ~ball~, 4 ~hat~."),
          O(5, hoyt("Lag et tullerim! Den voksne sier begynnelsen, og du finner på resten. Tegn det morsomste.", "~A cat in a …~", "~A mouse in a …~", "~A bee in a …~"), tegn(440, "A … in a …"), "For eksempel ~a cat in a hat, a mouse in a house~ og ~a bee in a tree.~ Det er lov å finne på ord som ikke finnes.")
        ] },
      { navn: "The red bus", km: "KM13336 KM13337 KM13338",
        inn: [
          "Neste morgen sitter Pickle på rekkverket hos Omar og synger. Tuut, tuut! En rød buss med to etasjer svinger inn foran blokka. Ut hopper en dame med stort, grått hår og lilla briller.\n\n«~Pickle! My Pickle!~» roper hun.\n\n«~Grace! My Grace!~» roper Pickle og stuper rett ned i armene hennes.\n\nBussen er full av bøker. Grace kjører fra by til by og leser for barn, og Pickle sitter på skulderen hennes og lager alle dyrelydene.\n\nOm kvelden tegner barna en bok om alt som har skjedd. Yasmin skriver på engelsk. Her er den:",
          { f: B.side(0) }, "~Grace is happy. Pickle is happy. They live in a big red bus.~",
          { f: B.side(1) }, "~Oh no! The window is open! Goodbye, Pickle!~",
          { f: B.side(2) }, "~Where is Pickle? Under the bus? No! It's a cat!~",
          { f: B.side(3) }, "~Where is Pickle? With the cow? “Moo!” says the cow. No!~",
          { f: B.side(4) }, "~Where is Pickle? In the tree? One, two, three birds. No Pickle!~",
          { f: B.side(5) }, "~It is night. Grace is sad. Good night, moon.~",
          { f: B.side(6) }, "~But listen! “Hello! Hello!” Who is it?~",
          { f: B.side(7) }, "~It's Pickle! Pickle is happy. Grace is happy. The end.~",
          voksen("Les boka mange ganger. Les med rolig stemme når det er natt, og rop når Pickle roper. Stopp før du blar, og la barnet gjette hva som kommer. Etter noen ganger kan barnet lese for deg ved å fortelle til bildene.\n\nDet står omtrent dette: Grace og Pickle er glade og bor i en stor, rød buss. Å nei, vinduet er åpent! Er Pickle under bussen, hos kua eller i treet? Nei. Det blir natt, og Grace er lei seg. Men hør! Hvem er det? Det er Pickle! Alle er glade. Slutt.", "Slik leser dere boka"),
          voksen("Grace vokste opp på Jamaica, ei varm øy i Karibia. Der flyr det ville papegøyer i skogen. Det offisielle språket er engelsk, og de fleste snakker også patwa, et eget språk som har vokst fram på øya. Engelsk brukes i mange land, blant annet i England, USA, India, Nigeria og Australia. Finn øya på et kart eller en globus sammen!", "Visste dere dette om Jamaica?"),
          { gjor: "Lag en hilsen på film med en mobil. Si ~Hello! I'm …~ og vis fram noe du liker: ~I like …~ Vink og si ~Goodbye!~ til slutt.\n\nSe den sammen. Send den bare til noen dere kjenner, og spør alle som er med, om det er greit.", navn: "Hello from me!" },
          "Så er det på tide å kjøre videre. Pickle flyr en siste runde over hodene på alle. «~Goodbye, Leo! Goodbye, Mira! Goodbye, Una! Goodbye, Omar!~»\n\nAdam holder bamsen høyt opp, så den også kan vinke. Kan du rope det du vil si til Pickle?",
          { f: B.farvel() }
        ],
        oppg: [
          O(1, hoyt("Fargelegg bussen slik den voksne sier.", "~The bus is red.~", "~The wheels are black.~", "~The door is yellow.~", "~The windows? You choose!~"), B.malbuss(), "Rød buss, svarte hjul og gul dør. ~You choose~ betyr «du velger»."),
          O(2, "Hele tiden mens barna lette etter Pickle, var den røde bussen i nærheten! Bla tilbake i boka, og finn den i de store bildene. ~Look! The red bus!~", "", "Bussen er på det første bildet i kapittel 1, 2, 3 og 5 og på alle de seks letebildene. Noen steder er den veldig liten."),
          O(3, "Bildene fra boka er blandet. Hva kom først? Skriv 1, 2, 3 og 4 i rutene, og fortell.", B.blandet(), "Først bussen med Pickle i vinduet (1), så kua (2), så natta (3) og til slutt klemmen (4)."),
          O(4, hoyt("Husker du boka? Svar ~Yes!~ eller ~No!~ Hva er riktig når svaret er ~No?~", "~The bus is green.~", "~The cat is under the bus.~", "~There are five birds in the tree.~", "~Pickle says “Hello! Hello!”~"), "", "1 ~No!~ Den er ~red.~ 2 ~Yes!~ 3 ~No! Three birds.~ 4 ~Yes!~"),
          O(5, hoyt("Kan du ti ting på engelsk? Fargelegg en stjerne for hver ting du klarer, og skriv navnet ditt på streken.", "**1** ~Say hello!~ **2** ~Count to five!~ **3** ~What colour is Pickle?~ **4** ~Name an animal!~ **5** ~Touch your nose!~ **6** ~Who is in your family?~ **7** ~What do you like to eat?~ **8** ~Jump three times!~ **9** ~Put a teddy under the table!~ **10** ~Say goodbye!~"), B.diplom(), "Ta gjerne noen om dagen. Pickle er ~green~ med litt rødt, blått og gult.")
        ] }
    ],
    sam: ["~Jump! Clap! Sit down! Stop!~", "~Don't run!~ Ikke løp!", "~Cat~ og ~hat~ rimer, og ~ba-na-na~ har tre klapp.", "Grace og Pickle hører sammen. ~The end!~"] }
]); }];
/* ---------- Kapittel 7: billedordboka ---------- */
B0.mer = [...(B0.mer || []), () => { const V = B0.v(), B = B0.k6(), { hoyt, O, voksen, tegn, en, kort } = V, K = (l, ...f) => ({ f: kort([...l.split(" ").map(w => w.replace(/_/g, " ")), ...f], { kol: 6 }) }); return en([
  { navn: "My picture dictionary", f: B.ordbok(), laer: ["å finne et ord når du trenger det", "å si ordene uten å kikke", "å sette sammen ord til noe nytt"],
    inn: ["Før bussen kjørte, fikk barna en pakke av Grace. «~A gift!~» sa Omar. Nå vet alle hva det betyr.\n\nInni lå det en ordbok med bilder. Pickle landet rett på den og ville lese alt på én gang. Hvor mange av bildene kan du?"],
    del: [
      { navn: "Folk, dyr, farger og tall", km: "KM13334",
        inn: [
          "Pek på et bilde og si ordet på engelsk. Husker du det ikke? Den voksne leser det for deg. Prøv så med hånda over ordet.",
          voksen("Under hvert bilde står ordet på engelsk og på norsk. Ta fem eller ti ord om gangen, helst noe barnet er opptatt av akkurat nå. Spør begge veier: ~What's this?~ og «Hva heter gris på engelsk?». Kommer barnet på et ord midt i en annen lek, er det et godt tidspunkt å slå opp."),
          "### ~Family~ (familien)", K("mum dad sister brother baby grandma grandpa"),
          voksen("~Eye~ sier dere «ai», ~knee~ «ni», ~eight~ «eit» og ~mouse~ «maus». ~Two~ låter som det norske «to», og ~one~ låter som «wan», med rund munn først. ~Giraffe~ begynner med «dj».", "Ord som låter annerledes enn de ser ut"),
          "### ~Body~ (kroppen)", K("head hair eye ear nose mouth neck shoulder arm hand finger tummy leg knee foot"),
          "### ~Feelings~ (hvordan du har det)", K("happy sad angry scared tired surprised hungry thirsty cold hot ill"),
          "### ~Animals~ (dyr)", K("cat dog cow pig horse sheep hen cockerel duck rabbit mouse fish bird frog bee spider butterfly lion tiger elephant monkey giraffe snake bear penguin crocodile seal parrot"),
          "### ~Colours~ (farger)", K("red blue yellow green orange_(colour) pink purple black white brown grey"),
          "### ~Numbers~ (tall)", K("one two three four five six seven eight nine ten")
        ],
        oppg: [
          O(1, "Den voksne sier et dyr på engelsk. Hvor fort finner du det? Bytt på å spørre.", "", "Begynn med ~cat, dog~ og ~fish~. Ta så de vanskelige, som ~cockerel~ og ~butterfly~."),
          O(2, "Finn tre dyr som er flinke til å svømme. Si dem på engelsk.", "", "For eksempel ~fish, duck, seal, penguin, frog~ og ~crocodile.~"),
          O(3, hoyt("Hvilket dyr er det?", "~It's black and white. It says moo.~", "~It has a very long neck.~", "~It has eight legs.~"), "", "1 ~cow~, 2 ~giraffe~, 3 ~spider~."),
          O(4, "Velg ett tall, én farge og ett dyr, for eksempel ~three blue cats.~ Den voksne må tegne det du sier.", tegn(300, "Three blue …"), "Det blir morsomst når fargen er helt feil: ~two green horses!~"),
          O(5, "Kjedeleken: Den første sier ~I can see a cat.~ Den neste sier ~I can see a cat and a dog.~ Hver gang legger dere til ett dyr. Hvor lang blir kjeden?", "", "Fire dyr er bra. Sju er kjempebra!")
        ] },
      { navn: "Mat, ting og det vi gjør", km: "KM13334",
        inn: [
          "Her er resten av ordene. Mange av dem finner du hjemme. Ta med boka på kjøkkenet, på badet og ut, og let etter det du ser på bildene. Hvert ord du finner på ordentlig, får et klapp.",
          "### ~Food and drink~ (mat og drikke)", K("apple banana orange strawberry tomato carrot bread cheese egg soup pizza cake ice_cream milk water juice"),
          "### ~Clothes~ (klær)", K("hat dress trousers sock shoe boot"),
          "### ~Toys~ (leker)", K("ball football car teddy doll robot train plane boat ship balloon drum kite bike puzzle guitar rope", [B.van, "van", "varebil"]),
          "### ~Outside~ (ute)", K("sun moon star rain rainbow sky tree flower stone house barn bus"),
          "### ~At home~ (hjemme)", K("door chair table bed sofa lamp clock key cup book bag suitcase umbrella bucket gift ring crown"),
          { gjor: "Legg tre ting i en sekk mens de andre ser en annen vei. Nå skal de kjenne på tingene uten å kikke, og gjette: ~Is it a key? Is it a cup? Is it a ball?~\n\nDen som la tingene i sekken, svarer ~Yes!~ eller ~No!~ Bytt på når alle tre er gjettet.", navn: "Hva er i sekken?" },
          { snakk: "Hvilke av tingene finnes hjemme hos dere? Pek, og si dem på engelsk." },
          "### ~Do it!~ (gjør det!)", K("jump clap stop run walk wave dance sing sit_down stand_up turn_around sleep eat drink read swim climb kick")
        ],
        oppg: [
          O(1, "Den voksne sier en ting på engelsk, for eksempel ~a cup.~ Finn den på ordentlig hjemme, og legg den på gulvet foran boka.", "", "Lette ting å finne: ~cup, book, shoe, sock, key, ball.~"),
          O(2, "Finn tre røde ting du kan spise. Si hva de heter på engelsk.", "", "~Apple, strawberry~ og ~tomato.~"),
          O(3, hoyt("Hva er det?", "~It's yellow. Monkeys like it.~", "~It has two wheels and no engine.~", "~It's raining. You need this.~"), "", "1 ~a banana~, 2 ~a bike~, 3 ~an umbrella~. ~Engine~ betyr motor."),
          O(4, "Finn ett ord som passer til hvert av disse: noe du kan ha på hodet, noe du kan sitte på, og noe du ser på himmelen om natta. Tegn dem.", V.felt([d => "", d => "", d => ""], { h: 420 }), "For eksempel ~hat~ eller ~crown~, ~chair~ eller ~sofa~, og ~moon~ eller ~star.~"),
          O(5, "Hvilket ord mangler i ordboka? Spør noen hva det heter på engelsk. Tegn det, og be den voksne skrive ordet under.", tegn(620, "My new word"), "For eksempel ~scooter~ (sparkesykkel) eller ~dinosaur~.")
        ] }
    ],
    sam: ["~What's this?~ Hva er dette?", "Ett ord er nok: ~Apple! Jump! Bus!~", "To og tre ord blir noe nytt: ~three blue cats!~", "~Goodbye! See you!~ Ha det! Vi ses!"] }
]); }];
}
