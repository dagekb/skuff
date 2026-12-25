/* Kjemi 1, kapittel 2: Bindinger. Det samme kobberet som metall, mineral og ion: Det er bindingen som gir egenskapene.
   Kilder: ioniserings- og bindingsdata, smelte- og kokepunkter er vanlige tabellverdier. Kobberkis CuFeS₂, svovelkis FeS₂ (Helhetlig tiltaksplan, DMF 2022). Mpemba o.l. er ikke med. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, soylediagram, etikett, ion, vannmol, kappe, beger, trippel, sym } = BOKER["kjemi-1"].v;
/* ---------- Kobber tre ganger ---------- */
const kis = (x, y, s) => G(x, y, s, P("M-70 0L-78 -34L-52 -70L-16 -84L30 -78L66 -48L74 -12L58 0Z", "#8d8a86", 2.6, "#2c2a28") + P("M-52 -70L-16 -84L-6 -52L-38 -40Z", "#e7c04a", 1.8, "#6d5312") + P("M-16 -84L30 -78L26 -48L-6 -52Z", "#cda033", 1.8, "#6d5312") + P("M-38 -40L-6 -52L4 -18L-30 -8Z", "#d9ae3b", 1.8, "#6d5312") + P("M26 -48L66 -48L58 -20L30 -14Z", "#efd06a", 1.8, "#6d5312") + P("M-6 -52L26 -48L30 -14L4 -18Z", "#b98a2a", 1.8, "#6d5312") + strek("M-14 -76l8 14M10 -70l6 10M40 -40l10 6", "#fff6d0", 2.4));
const kveil = (x, y, s) => G(x, y, s, seri(6, i => E(0, -14 - i * 15, 62, 17, "none", 9, "#7c3f1e") + E(0, -14 - i * 15, 62, 17, "none", 5.4, "#d9804a")) + strek("M62 -90C92 -96 96 -60 118 -66", "#7c3f1e", 9) + strek("M62 -90C92 -96 96 -60 118 -66", "#d9804a", 5.4));
const kobbertre = () => fig(640, 300, `<clipPath id="k2a"><rect width="640" height="300" rx="6"/></clipPath><g clip-path="url(#k2a)">` + R(0, 0, 640, 300, "#eae4d6", 0, 0) + R(0, 206, 640, 94, "#a97b52", 0, 0) + strek("M0 206H640", "#6e4c2f", 3) + strek("M0 236H640M0 268H640", "#96683f", 2) + kveil(110, 226, 1.02) + kis(330, 228, 1.12) + beger(536, 230, 124, 136, CUBLA, .66) + "</g>" + TX(110, 288, "metall", { s: 21, f: "#fff" }) + TX(330, 288, "kobberkis", { s: 21, f: "#fff" }) + TX(536, 288, "løst i vann", { s: 21, f: "#fff" }), "Tre ting på en benk: en kveil rød kobbertråd, en stein med gullaktige flater av kobberkis, og et beger med blå løsning", 640);
/* ---------- To hydrogenatomer og avstanden mellom dem ---------- */
const energikurve = () => { const p = []; for (let r = 32; r <= 300; r += 4) { const e = 436 * (Math.pow(1 - Math.exp(-.0194 * (r - 74)), 2) - 1); if (e < 200) p.push([r, e]); } return diagram({ x: [0, 300, 50], y: [-500, 200, 100], xn: "avstand mellom kjernene (pm)", yn: "energi (kJ/mol)", b: 560, h: 330, L: 62, serier: [{ p, f: BLA, punkt: false }, { p: [[74, -436]], f: ROD, linje: false }], ekstra: (X, Y) => TX(X(118), Y(-436) + 6, "74 pm, −436 kJ/mol", { s: 17, a: "start", f: ROD }) + TX(X(120), Y(120), "for nær: kjernene frastøter", { s: 17, a: "start" }) + pil(X(116), Y(130), X(46), Y(100), S, 2.2) + TX(X(178), Y(-170), "for langt unna:\nlite å hente", { s: 17, a: "start" }), alt: "Energien til to hydrogenatomer mot avstanden mellom dem. Den er null langt unna, synker til minus 436 kilojoule per mol ved 74 pikometer og stiger bratt når de kommer nærmere" }); };
const enskala = () => { const X = v => 40 + v / 3.3 * 560, m = [[.35, "H–C", 0], [.75, "Fe–S", 0], [1.24, "H–O", 0], [2.23, "Na–Cl", 0], [3.05, "Na–F", 0]]; return fig(640, 172, `<defs><linearGradient id="k2en">${[["0", "#cfe0f0"], [".15", "#cfe0f0"], [".5", "#f2dfb0"], ["1", "#e9a08b"]].map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect x="40" y="52" width="580" height="44" rx="4" fill="url(#k2en)" stroke="${S}" stroke-width="2"/>` + strek(`M${rd(X(.5))} 52v44M${rd(X(1.7))} 52v44`, S, 2, 'stroke-dasharray="5 5"') + m.map(([v, n]) => strek(`M${rd(X(v))} 46v56`, S, 2.4) + TX(X(v), 123, tall(v), { s: 17, v: 500 }) + TX(X(v), 36, n, { s: 18 })).join("") + TX(40, 160, "upolar", { s: 18, a: "start", f: BLA }) + TX(X(1.1), 160, "polar", { s: 18, f: "#96701a" }) + TX(620, 160, "mest ionebinding", { s: 18, a: "end", f: ROD }), "Skala for forskjellen i elektronegativitet, fra 0 til 3,3. Hydrogen og karbon 0,35, jern og svovel 0,75, hydrogen og oksygen 1,24, natrium og klor 2,23, natrium og fluor 3,05. Stiplede grenser ved 0,5 og 1,7", 620); };
const lewissteg = () => { const at = (x, y, t) => TX(x, y + 8, t, { s: 26 }), pk = (x, y, v) => { const a = v * Math.PI / 180, dx = 5 * Math.cos(a), dy = 5 * Math.sin(a); return C(x - dx, y - dy, 3, BLA, 0) + C(x + dx, y + dy, 3, BLA, 0); }, bind = (x1, x2, y) => strek(`M${x1} ${y}H${x2}`, S, 2.8);
  const rute = (x, y, n, t, i) => R(x, y, 306, 132, "none", 8, 1.6, GRA) + TX(x + 12, y + 24, n + ". " + t, { s: 18, a: "start" }) + G(x + 153, y + 82, 1, i), O = (x, sider) => at(x, 0, "O") + sider.map(q => q === "o" ? pk(x, -21, 0) : q === "u" ? pk(x, 21, 0) : q === "v" ? pk(x - 21, 0, 90) : pk(x + 21, 0, 90)).join("");
  return fig(640, 280, rute(2, 2, 1, "sett sammen atomene", at(0, 0, "C") + O(-74, []) + O(74, []) + bind(-56, -16, 0) + bind(16, 56, 0)) + rute(324, 2, 2, "fyll opp ytterst", at(0, 0, "C") + O(-74, ["o", "u", "v"]) + O(74, ["o", "u", "h"]) + bind(-56, -16, 0) + bind(16, 56, 0)) + rute(2, 146, 3, "karbon har bare fire", at(0, 0, "C") + O(-74, ["o", "u", "v"]) + O(74, ["o", "u", "h"]) + bind(-56, -16, 0) + bind(16, 56, 0) + strek("M-74 -30C-60 -46 -44 -40 -38 -12", ROD, 2.6) + pil(-39, -16, -37, -7, ROD, 2.6) + strek("M74 30C60 46 44 40 38 12", ROD, 2.6) + pil(39, 16, 37, 7, ROD, 2.6)) + rute(324, 146, 4, "to dobbeltbindinger", at(0, 0, "C") + O(-74, ["u", "v"]) + O(74, ["o", "h"]) + bind(-56, -16, -4) + bind(-56, -16, 4) + bind(16, 56, -4) + bind(16, 56, 4)), "Fire steg for å tegne lewisstrukturen til karbondioksid. Først atomene med enkeltbindinger, så ledige par på oksygen, så flyttes ett par fra hvert oksygen inn i bindingen, og til slutt har karbon to dobbeltbindinger", 620); };
const kiler = () => { const A = (x, y, t, f) => TX(x, y + 8, t, { s: 26, f: f || S }), ledd = (x, y, m, opp, l) => A(x, y, m) + (opp ? strek(`M${x} ${y - 18}V${y - 54}`, S, 2.8) + A(x, y - 72, "H") : l) + strek(`M${x - 16} ${y + 8}L${x - 50} ${y + 26}`, S, 2.8) + A(x - 66, y + 34, "H") + P(`M${x + 6} ${y + 18}L${x + 14} ${y + 60}L${x + 28} ${y + 55}Z`, S, 1) + A(x + 26, y + 76, "H") + seri(6, i => { const t = i / 5, a = x + 18 + t * 34, c = y + 6 + t * 12, w = 2 + t * 6; return strek(`M${rd(a - w * .35)} ${rd(c + w)}L${rd(a + w * .35)} ${rd(c - w)}`, S, 2.6); }) + A(x + 70, y + 26, "H"); return fig(560, 200, ledd(130, 92, "C", true) + ledd(420, 92, "N", false, C(412, 70, 3.4, BLA, 0) + C(428, 70, 3.4, BLA, 0)) + TX(238, 40, "strek: i papiret\nfylt kile: mot deg\nstiplet: bort fra deg", { s: 17, a: "start", v: 500 }), "Metan og ammoniakk tegnet med kiler. En vanlig strek ligger i papiret, en fylt kile kommer mot deg, og en stiplet går bort fra deg", 540); };
/* ---------- Dipoler ---------- */
const dipoler = () => { const kul = (x, y, r, t, f) => C(x, y, r, f, 2) + TX(x, y + 7, t, { s: 20, f: MORK }), d = (x1, y1, x2, y2) => { const v = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(v) * 7, ny = Math.cos(v) * 7, kx = x1 + Math.cos(v) * 8, ky = y1 + Math.sin(v) * 8; return pil(x1, y1, x2, y2, ROD, 3) + strek(`M${rd(kx - nx)} ${rd(ky - ny)}L${rd(kx + nx)} ${rd(ky + ny)}`, ROD, 3); };
  return fig(640, 232, kul(66, 96, 20, "H", "#fff") + kul(120, 96, 30, "Cl", "#a9d8a0") + d(62, 46, 130, 46) + TX(58, 146, "δ+", { s: 19, f: BLA }) + TX(124, 156, "δ−", { s: 19, f: ROD }) + TX(94, 196, "polart", { s: 20 }) + TX(94, 222, "én dipol", { s: 17, v: 500 })
    + kul(258, 96, 27, "O", "#f0907f") + kul(320, 96, 25, "C", "#c5ccd4") + kul(382, 96, 27, "O", "#f0907f") + d(310, 46, 246, 46) + d(330, 46, 394, 46) + TX(320, 196, "upolart", { s: 20 }) + TX(320, 222, "de opphever hverandre", { s: 17, v: 500 })
    + kul(500, 124, 19, "H", "#fff") + kul(584, 124, 19, "H", "#fff") + kul(542, 88, 29, "O", "#f0907f") + d(474, 112, 508, 68) + d(610, 112, 576, 68) + pil(542, 54, 542, 8, "#7a4fc0", 5) + TX(556, 24, "samlet", { s: 17, a: "start", f: "#7a4fc0" }) + TX(542, 196, "polart", { s: 20 }) + TX(542, 222, "de legges sammen", { s: 17, v: 500 }), "Tre molekyler med røde piler mot det atomet som trekker mest. Hydrogenklorid har én pil og er polart. I karbondioksid peker to like piler hver sin vei, og molekylet er upolart. I vann peker begge skrått opp mot oksygen, og molekylet er polart", 620); };
const kapper = () => fig(640, 236, kappe(130, 104, 62, 6, true, 1.25) + ion(130, 104, 26, "Na⁺", "#f3d9a4", { s: 20 }) + kappe(330, 104, 72, 6, false, 1.25) + ion(330, 104, 36, "Cl⁻", "#bfe3c6", { s: 22 }) + kappe(536, 104, 56, 6, true, 1.25) + ion(536, 104, 18, "Al³⁺", "#d5dbe2", { s: 15 }) + TX(130, 206, "oksygen inn", { s: 18 }) + TX(330, 206, "hydrogen inn", { s: 18 }) + TX(536, 206, "oksygen inn, og nær", { s: 18 }) + TX(130, 230, "102 pm", { s: 17, v: 500 }) + TX(330, 230, "181 pm", { s: 17, v: 500 }) + TX(536, 230, "54 pm", { s: 17, v: 500 }), "Et natriumion, et kloridion og et aluminiumion med vannmolekyler rundt. Rundt de positive ionene peker oksygenet i vannet innover, rundt kloridionet peker hydrogenet innover. Aluminiumionet er minst, og vannet ligger tettest", 620);
/* ---------- Kokepunkt for hydrogenforbindelsene ---------- */
const hydrider = () => { const p = [2, 3, 4, 5], l = [["gruppe 14", [-161, -112, -88, -52], GRA, "CH₄"], ["gruppe 15", [-33, -88, -63, -17], GRONN, "NH₃"], ["gruppe 16", [100, -60, -41, -2], ROD, "H₂O"], ["gruppe 17", [20, -85, -67, -35], BLA, "HF"]], X = q => 92 + (q - 2) * 138, Y = v => 300 - (v + 215) / 335 * 270;
  return fig(640, 356, [-200, -150, -100, -50, 0, 50, 100].map(v => strek(`M66 ${rd(Y(v))}H540`, S, 1, 'opacity=".18"') + TX(58, Y(v) + 6, String(v).replace("-", "−"), { s: 16, a: "end", v: 500 })).join("") + TX(4, 18, "kokepunkt (°C)", { s: 17, a: "start" }) + l.map(([n, v, f, f1]) => strek("M" + v.map((q, i) => rd(X(p[i])) + " " + rd(Y(q))).join("L"), f, 3) + v.map((q, i) => C(X(p[i]), Y(q), 5.5, f, 1.6)).join("") + TX(X(2) + 14, Y(v[0]) + (f1 === "CH₄" ? 24 : 0) - 2, f1, { s: 18, f, a: "start", halo: "#fff" })).join("") + [[4, "H₂O-gruppa", 0]].map(() => "").join("") + TX(548, Y(-2) - 6, "H₂Te", { s: 17, a: "start", f: ROD }) + TX(548, Y(-17) + 8, "SbH₃", { s: 17, a: "start", f: GRONN }) + TX(548, Y(-35) + 10, "HI", { s: 17, a: "start", f: BLA }) + TX(548, Y(-52) + 14, "SnH₄", { s: 17, a: "start", f: "#6a757f" }) + strek("M66 300H540", S, 2.2) + p.map(q => TX(X(q), 324, String(q), { s: 17, v: 500 })).join("") + TX(540, 350, "periode", { s: 17, a: "end" }), "Kokepunkt for hydrogenforbindelsene i gruppe 14 til 17 mot perioden. Fra periode 3 til 5 stiger alle. Metan følger mønsteret, men ammoniakk, hydrogenfluorid og særlig vann ligger langt over i periode 2", 600); };
const smelte = () => { const l = [["stearin", 60, "#cfe0f0"], ["jod", 114, "#cfe0f0"], ["bly", 327, "#c9d1d9"], ["salt, NaCl", 801, "#f2dfb0"], ["kobber", 1085, "#c9d1d9"], ["jern", 1538, "#c9d1d9"], ["kvarts, SiO₂", 1710, "#e0a071"], ["magnesiumoksid", 2852, "#f2dfb0"]], k = 370 / 2852; return fig(640, 296, l.map(([n, v, f], i) => TX(158, 24 + i * 32, n, { s: 18, a: "end", v: 500 }) + R(166, 8 + i * 32, v * k, 23, f, 2, 1.8) + TX(174 + v * k, 26 + i * 32, tall(v) + " °C", { s: 18, a: "start" })).join("") + [["molekyler", "#cfe0f0", 4], ["metall", "#c9d1d9", 158], ["ioner", "#f2dfb0", 280], ["nettverk av atomer", "#e0a071", 390]].map(([t, f, x]) => R(x, 270, 20, 20, f, 2, 1.6) + TX(x + 28, 287, t, { s: 18, a: "start", v: 500 })).join(""), "Smeltepunkter: stearin omtrent 60, jod 114, bly 327, salt 801, kobber 1085, jern 1538, kvarts 1710 og magnesiumoksid 2852 grader", 620); };
const skyv = () => { const a = (x, y, t, f) => C(x, y, 15, f, 1.8) + TX(x, y + 7, t, { s: 20, f: MORK }), ionr = (x, y, s) => seri(4, i => (i + s) % 2 ? a(x + i * 32, y, "−", "#a9c9e8") : a(x + i * 32, y, "+", "#f3b9a6")), met = (x, y) => seri(4, i => a(x + i * 32, y, "+", "#d5dbe2")), e = (x, y) => C(x, y, 4, BLA, 0), hav = (x, y, d) => seri(4, i => e(x + 16 + i * 32, y + 18 + (i % 2) * 4) + e(x + 4 + i * 32 + d, y + 52 - (i % 2) * 5));
  return fig(640, 250, TX(4, 20, "salt", { s: 19, a: "start" }) + ionr(30, 56, 0) + ionr(30, 88, 1) + pil(168, 72, 214, 72, S, 3) + ionr(282, 40, 0) + ionr(250, 88, 1) + strek("M236 64H400", ROD, 2.6, 'stroke-dasharray="7 6"') + TX(420, 46, "like ladninger møtes,\nog krystallen sprekker", { s: 18, a: "start", v: 500 }) + TX(4, 146, "metall", { s: 19, a: "start" }) + met(30, 176) + met(30, 212) + hav(30, 176, 0) + pil(168, 194, 214, 194, S, 3) + met(282, 176) + met(250, 212) + hav(258, 176, 10) + TX(420, 182, "elektronene flyter med,\nog metallet bøyer seg", { s: 18, a: "start", v: 500 }), "Øverst to lag ioner. Når det øverste laget skyves ett hakk, havner like ladninger over hverandre, og krystallen sprekker. Nederst to lag metallioner med frie elektroner. Når laget skyves, holder elektronene det fortsatt sammen", 620); };
const karbonformer = () => { const a = (x, y, r = 6, f = "#3a3f4a") => C(x, y, r, f, 1.2, "#14161c"), kant = (x1, y1, x2, y2, w = 2.4, f = "#6c7482") => strek(`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, f, w);
  const dia = () => { const pr = (x, y, z) => [32 + x * 50 + y * 22, 212 - z * 50 - y * 15], fcc = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]; const l = []; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (const [u, v, w] of fcc) { l.push([2 * i + u, 2 * j + v, 2 * k + w]); l.push([2 * i + u + .5, 2 * j + v + .5, 2 * k + w + .5]); } const v = l.filter(q => q.every(c => c <= 2.01)); let s = ""; v.forEach((p, i) => v.forEach((q, j) => { if (j > i && Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - .866) < .01) { const m = pr(...p), n = pr(...q); s += kant(...m, ...n); } })); return s + v.filter(p => v.some(q => Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - .866) < .01)).map(p => { const m = pr(...p); return a(m[0], m[1], 5.6); }).join(""); };
  const lag = (cx, cy) => { const pt = [], s = 19; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x0 = c * s * 1.732 + (r % 2) * s * .866, y0 = r * s * 1.5; for (let k = 0; k < 6; k++) { const an = Math.PI / 180 * (60 * k - 90); pt.push([[x0 + s * Math.cos(an), y0 + s * Math.sin(an)], [x0 + s * Math.cos(an + Math.PI / 3), y0 + s * Math.sin(an + Math.PI / 3)]]); } } const T = ([x, y]) => [cx + x * .92 - y * .7 + 10, cy + y * .42], u = {}; let q = ""; pt.forEach(([m, n]) => { q += kant(...T(m), ...T(n), 2); u[m.map(z => Math.round(z)).join()] = T(m); }); return q + Object.values(u).map(p => a(p[0], p[1], 4.2)).join(""); };
  return fig(460, 250, TX(105, 20, "diamant", { s: 19 }) + dia() + TX(330, 20, "grafitt", { s: 19 }) + lag(290, 62) + lag(290, 122) + lag(290, 182) + [286, 330, 374].map(x => strek(`M${x} 100v20M${x} 160v20`, GRA, 1.6, 'stroke-dasharray="3 5"')).join("") + TX(105, 244, "fire naboer hver", { s: 17, v: 500 }) + TX(330, 244, "løse lag", { s: 17, v: 500 }) , "To former av rent karbon. I diamant er hvert atom bundet til fire andre i alle retninger. I grafitt ligger atomene i lag av sekskanter som bare henger løst sammen.", 460); };
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 2 BINDINGER ==================== */
{ navn: "Bindinger", f: kobbertre(),
  laer: ["forklare alle bindinger med det samme: Motsatte ladninger trekker på hverandre", "tegne lewisstrukturer og bruke dem til å finne formen på molekyler", "avgjøre om et molekyl er polart, og hvilke krefter som virker mellom molekylene", "gå fra binding til egenskaper: smeltepunkt, løselighet, ledningsevne og styrke", "si hva en modell av et molekyl viser, og hva den skjuler"],
  inn: [
    `Reidun legger tre ting på benken: en kveil kobbertråd, en stein med gullfarget skinn og et beger med noe blått i.

«Hva har de til felles?»

«Ingenting», sier Birk. Han har allerede prøvd å bøye steinen.

«Kobber», sier Oda. Hun har lest etiketten på undersiden.

Tråden er grunnstoffet kobber. Steinen er **kobberkis**, CuFeS₂, det mineralet de gikk etter i Folldal. I begeret er det kobbersulfat løst i vann. Kjernen i kobberatomene er nøyaktig den samme i alle tre. Likevel er tråden rød og seig, steinen gyllen og sprø, og væsken blå og giftig for fisk.

Egenskapene følger altså ikke grunnstoffet. De følger **bindingen**: hva kobberet sitter fast i, og hvordan. Dette kapitlet handler om akkurat det. Når du er ferdig, skal du kunne se på en formel og si omtrent hva stoffet tåler.`
  ],
  del: [
  { navn: "Det som holder sammen", ferd: ["kj1-bindinger"], km: "KM6231 KM6234", antall: [1, 1, 1, 1, 1], inn: [
    `Alle bindinger i kjemien har samme årsak: Positive og negative ladninger trekker på hverandre. Kjerner er positive, elektroner er negative. En **kjemisk binding** er en slik tiltrekning som er sterk nok til å holde partiklene sammen. Det finnes ingen egen «bindingskraft» i tillegg.

Hvorfor gidder atomer? Fordi energien blir lavere når de er sammen. Se på to hydrogenatomer som nærmer seg hverandre. Kjernene trekker på begge elektronene, og energien synker. Kommer de for nær, frastøter kjernene hverandre, og den stiger bratt. Et sted imellom ligger bunnen, og der blir de.`,
    { f: energikurve(), t: "Bunnen ligger ved 74 pm. Det er bindingslengden i H₂. For å dra atomene fra hverandre må du betale 436 kJ for hvert mol." },
    `Mange atomer i hovedgruppene ender med åtte elektroner ytterst, som edelgassene. Dette er **oktettregelen**. Bruk den, men tro ikke at atomene «ønsker» seg noe. Åtte elektroner er det som ofte gir lavest energi.

### Ionebinding

Når et metall møter et ikke-metall, går elektroner over fra det ene til det andre. Det blir positive og negative ioner, og de trekker på hverandre. Tiltrekningen virker i alle retninger. Et ion binder seg derfor til alle motsatte ioner rundt seg, og de ordner seg i et **ionegitter**.`,
    { f: F.bilde("saltgitter", { navn: true, anim: false }), t: "Det finnes ingen NaCl-molekyler. Formelen forteller bare at det er ett natriumion per kloridion." },
    `Ladningene må bli null til sammen. Det er alt du trenger for å skrive formelen til et salt.

To ting avgjør hvor sterk ionebindingen er: hvor store ladningene er, og hvor nær ionene kommer hverandre. Magnesiumoksid har små ioner med to ladninger hver og smelter først ved 2852 °C. Natriumklorid, med én ladning på hver, smelter ved 801 °C.`,
    { eks: "Hva er formelen for aluminiumsulfat, som det er mye av i flaska?", los: ["Ionene er Al³⁺ og sulfat, SO₄²⁻.", "Finn det minste tallet som både 3 og 2 går opp i: 6.", "To Al³⁺ gir 6+. Tre SO₄²⁻ gir 6−.", "Formel: $\\text{Al}_2(\\text{SO}_4)_3$. Parentesen viser at 3-tallet gjelder hele sulfationet.", "**Sjekk:** 2 · 3 + 3 · (−2) = 0."] },
    `### Kovalent binding

To ikke-metaller vil begge beholde elektronene sine. Da **deler** de dem, to og to. Et felles elektronpar mellom to kjerner blir trukket på av begge, og det holder dem sammen. Ett par er en enkeltbinding, to er en dobbeltbinding og tre er en trippelbinding. Flere par gir kortere og sterkere binding.`,
    { rad: [{ f: F.lewis("klor"), t: "Cl₂: ett par, 243 kJ/mol" }, { f: F.lewis("oksygen"), t: "O₂: to par, 498 kJ/mol" }, { f: F.lewis("nitrogen"), t: "N₂: tre par, 945 kJ/mol" }] },
    `En slik tegning kalles en **lewisstruktur**. Strekene er bindende par. De andre er **ledige par**, og de er like viktige, for de bestemmer mye av formen på molekylet.`,
    { regel: `1. Tell valenselektronene til alle atomene. Legg til ett for hver minusladning, og trekk fra ett for hver plussladning. Del på to: Det er antall par.
2. Sett ett par mellom hvert par av atomer som er bundet. Hydrogen står alltid ytterst.
3. Fordel resten som ledige par, først ytterst, til alle har åtte (hydrogen: to).
4. Har atomet i midten færre enn åtte, gjør du ledige par om til dobbelt- eller trippelbindinger.
5. Tell opp til slutt.`, navn: "Slik tegner du en lewisstruktur" },
    { eks: "Tegn lewisstrukturen til karbondioksid.", los: ["Valenselektroner: 4 + 6 + 6 = 16. Det er 8 par.", "Ett par til hver binding: 2 brukt, 6 igjen. De seks fordeles med tre på hvert oksygen.", "Karbon har nå bare to par rundt seg. Flytt ett ledig par fra hvert oksygen inn i bindingen.", "Karbon får fire par, og hvert oksygen har to bindende og to ledige. **Sjekk:** 4 bindende og 4 ledige par er 8."], f: lewissteg() },
    `Sulfationet har 6 + 4 · 6 + 2 = 32 valenselektroner, altså 16 par. Det holder nøyaktig til fire enkeltbindinger og tre ledige par på hvert oksygen. Noen bøker tegner to av bindingene doble. Begge tegningene er forenklinger: Målinger viser at de fire bindingene i sulfat er like lange. En lewisstruktur er en modell med streker, og naturen bruker ikke streker.

### Metallbinding

Metallatomer holder dårlig på de ytterste elektronene. Når mange er sammen, blir de **delokaliserte**: De hører ikke til ett atom, men beveger seg gjennom hele metallstykket. De positive ionene som er igjen, holdes sammen av den negative «elektronsjøen» imellom.`,
    { f: F.bilde("metallbinding", { navn: true, anim: false }), t: "Kobbertråden på innsiden. Elektronene er på vandring, ionene står nesten stille." },
    `### Glidende overganger

Skillet mellom å dele og å overføre er ikke skarpt. Trekker det ene atomet litt sterkere, blir elektronparet dratt over mot det. Bindingen er da **polar**. Forskjellen i elektronegativitet, ΔEN, gir en pekepinn.`,
    { f: enskala(), t: "Tommelfingerregel: under 0,5 er bindingen upolar, fra 0,5 til 1,7 er den polar kovalent, og over 1,7 er den mest ionisk. Grensene er valgt av mennesker." },
    { feil: "Jern er et metall og svovel er et ikke-metall, så FeS₂ må være et vanlig salt med rene ionebindinger.", rett: "ΔEN er 2,58 − 1,83 = 0,75. Bindingene i svovelkis er langt mer kovalente enn i bordsalt. Det merkes: Svovelkis løser seg nesten ikke i vann. Regelen «metall og ikke-metall gir ionebinding» er et godt første gjett, og ΔEN er det neste." },
    { tenk: "Finn ΔEN for bindingen mellom kobber (1,90) og svovel (2,58), og mellom kobber og oksygen (3,44). Hvilken av dem er mest ionisk? Hva kan det ha å si når kobberkis møter luft og vann?", svar: "Cu–S: 0,68. Cu–O: 1,54, som er mye mer ionisk. Når svovel blir byttet ut med oksygen rundt kobberet, går det fra å sitte fast i et mineral til å kunne bli ioner i vann." }
  ], oppg: [
    { grad: 1, sp: "Hvilken type binding er det i:\na) kalsiumklorid, CaCl₂?\nb) oksygengass, O₂?\nc) sink?\nd) vann?", svar: "a) Ionebinding. b) Kovalent binding (upolar). c) Metallbinding. d) Polar kovalent binding inne i molekylet." },
    { grad: 1, sp: "Skriv formelen for saltet av disse ionene.\na) Fe²⁺ og Cl⁻\nb) Al³⁺ og O²⁻\nc) Cu²⁺ og SO₄²⁻\nd) Fe³⁺ og SO₄²⁻", svar: "a) FeCl₂. b) Al₂O₃. c) CuSO₄. d) Fe₂(SO₄)₃." },
    { grad: 2, sp: "Tegn lewisstrukturen til ammoniakk, NH₃, og til hydrogencyanid, HCN. Hvor mange ledige par er det i hvert av dem?", svar: "NH₃: 8 valenselektroner, tre enkeltbindinger og ett ledig par på nitrogen. HCN: 10 valenselektroner, H–C≡N med ett ledig par på nitrogen. Ett ledig par i begge." },
    { grad: 2, sp: "Hvilket salt i hvert par har høyest smeltepunkt? Begrunn med ladning og størrelse.\na) NaF eller NaCl\nb) NaF eller MgO", svar: "a) NaF, for F⁻ er mindre enn Cl⁻, så ionene kommer nærmere hverandre. (993 °C mot 801 °C.) b) MgO, for ladningene er 2+ og 2− i stedet for 1+ og 1−. (2852 °C.)" },
    { grad: 3, sp: "Tegn lewisstrukturen til svoveldioksid, SO₂, uten å bruke mer enn åtte elektroner rundt noen av atomene. Hvorfor er ikke de to bindingene egentlig ulike, selv om tegningen din viser det?", svar: "18 valenselektroner, 9 par: én dobbeltbinding, én enkeltbinding, ett ledig par på svovel, to på det ene oksygenet og tre på det andre. Dobbeltbindingen kan like gjerne tegnes til det andre oksygenet. De elektronene er i virkeligheten fordelt likt på begge, og bindingene er like lange. Tegningen klarer bare å vise én av mulighetene om gangen." },
    { grad: 3, sp: "Bindingsenergiene for Cl₂, O₂ og N₂ er 243, 498 og 945 kJ/mol. Lufta er 78 prosent nitrogen, og likevel ruster det av oksygen og ikke av nitrogen. Bruk tallene til å forklare hvorfor nitrogengass er så lite reaktiv.", svar: "For at nitrogen skal reagere, må trippelbindingen brytes, og det koster 945 kJ/mol, nesten dobbelt så mye som i oksygen. Det skjer sjelden ved vanlige temperaturer." },
    { grad: 4, sp: "Yonas skriver: «Natrium gir bort et elektron fordi det ønsker å få åtte. Klor blir glad, og da er de venner.» Skriv om setningene så de holder faglig, uten at de blir lange.", svar: "For eksempel: «Et elektron går fra natrium til klor. Ionene Na⁺ og Cl⁻ trekker på hverandre og ordner seg i et gitter, og energien er lavere der enn i atomene hver for seg.» Poenget er at det er energien som avgjør. Å ta elektronet fra natrium koster faktisk energi. Det er gitteret som betaler for det." },
    { grad: 5, sp: "Oktettregelen holder ikke alltid. Undersøk BF₃, NO og PCl₅.\na) Tell valenselektronene og tegn en lewisstruktur for hvert.\nb) Beskriv de tre måtene regelen brytes på.\nc) Bør regelen læres bort når den har unntak? Svar med to argumenter.", svar: "a) BF₃: 24 elektroner, tre enkeltbindinger, bor har bare seks rundt seg. NO: 11 elektroner, et oddetall, så ett er uparet. PCl₅: 40 elektroner, fem bindinger, fosfor har ti. b) For få, oddetall og for mange. c) For eksempel: Ja, for den gir riktig struktur for det aller meste av karbon, nitrogen, oksygen og halogener. Og den er lett å sjekke, så du ser når du er ved en grense. Den må læres som en huskeregel, og sammen med hvor den gjelder." }
  ] },
  { navn: "Formen på molekyler", ferd: ["kj1-geometri"], km: "KM6231 KM6234", antall: [1, 1, 1, 1, 1], inn: [
    `Karbondioksid er rett som en linjal. Vann er bøyd. Hadde det vært omvendt, ville havet vært gass og du ikke vært her. Formen kommer av noe så enkelt som at elektronpar ikke liker trengsel.

### Elektronpar holder avstand

Elektronpar er negative og frastøter hverandre. Rundt et atom legger de seg derfor så langt fra hverandre som mulig. Knytt to ballonger sammen i enden, og de peker hver sin vei. Tre ballonger danner en trekant. Fire legger seg ikke i et kryss, men fyller rommet, som beina på et kamerastativ med ett bein rett opp. Modellen heter **VSEPR**, som er de engelske forbokstavene for «frastøting mellom elektronpar i valensskallet».`,
    { regel: `1. Tegn lewisstrukturen.
2. Tell **elektrongruppene** rundt atomet i midten. En enkeltbinding, en dobbeltbinding, en trippelbinding og et ledig par teller alle som **én** gruppe.
3. Antall grupper gir vinklene.
4. Gi formen navn etter **atomene**. De ledige parene tar plass, men navnet bryr seg ikke om dem.`, navn: "Fra tegning til form" },
    { rad: [{ f: F.geometri("lineaer"), t: "To grupper: lineær, 180°" }, { f: F.geometri("plan"), t: "Tre grupper: trigonal plan, 120°" }, { f: F.geometri("tetraeder"), t: "Fire grupper: tetraedrisk, 109,5°" }] },
    `109,5° virker som et rart tall helt til du husker at rommet har tre dimensjoner. I et flatt kryss ville vinkelen vært 90°, og det er trangere. Når du tegner slike molekyler for hånd, viser du dybden med **kiler**.`,
    { f: kiler(), t: "Metan og ammoniakk tegnet for hånd. Det ledige paret på nitrogen er tegnet som to prikker." },
    `### Når noen av parene er ledige

Ammoniakk og vann har begge fire elektrongrupper, som metan. Men i ammoniakk er én av dem et ledig par, og i vann er det to.`,
    { rad: [{ f: F.geometri("pyramide", { par: true }), t: "NH₃: trigonal pyramidal, 107°" }, { f: F.geometri("vinklet", { par: true }), t: "H₂O: vinklet, 104,5°" }] },
    `Vinkelen krymper for hvert ledige par. Et bindende par holdes av to kjerner og er strukket ut mellom dem. Et ledig par holdes av bare én, og det brer seg mer ut og skyver de andre sammen.`,
    { tab: [["Bindinger + ledige par", "Form", "Vinkel", "Eksempler"], ["2 + 0", "lineær", "180°", "CO₂, HCN"], ["3 + 0", "trigonal plan", "120°", "SO₃, CO₃²⁻"], ["2 + 1", "vinklet", "litt under 120°", "SO₂, O₃"], ["4 + 0", "tetraedrisk", "109,5°", "CH₄, SO₄²⁻"], ["3 + 1", "trigonal pyramidal", "107°", "NH₃, H₃O⁺"], ["2 + 2", "vinklet", "104,5°", "H₂O, H₂S (92°)"]], t: "Formene for to til fire elektrongrupper. H₂S viser at modellen treffer formen bedre enn vinkelen." },
    { eks: "Hvilken form har oksoniumionet, H₃O⁺? Det er det ionet som gjør vannet i flaska surt.", los: ["Valenselektroner: 6 + 3 · 1 − 1 = 8, altså 4 par. Minus én fordi ionet mangler et elektron.", "Tre par er bindinger til hydrogen. Ett er ledig på oksygen.", "Fire elektrongrupper, én av dem ledig: **trigonal pyramidal**, med vinkler litt under 109,5°.", "Det er samme form og samme antall elektroner som ammoniakk."], f: F.lewis("hydronium") },
    { feil: "Vann har to bindinger, så molekylet er lineært, akkurat som CO₂.", rett: "Tell gruppene, ikke bare bindingene. Oksygen i vann har to ledige par i tillegg: fire grupper. Karbon i CO₂ har ingen ledige par: to grupper." },
    `### Mer enn fire

Atomer fra periode 3 og nedover er store nok til å ha flere naboer enn fire. Fosforpentaklorid har fem og er **trigonal bipyramidal**. Svovelheksafluorid har seks og er **oktaedrisk**. Den siste er verdt å kjenne igjen, for metallioner i vann har ofte nettopp seks vannmolekyler rundt seg, plassert på samme måte.`,
    { rad: [{ f: F.geometri("bipyramide"), t: "Fem grupper: PCl₅" }, { f: F.geometri("oktaeder"), t: "Seks grupper: SF₆, og Cu²⁺ med seks H₂O" }] },
    `### Hva en modell av et molekyl viser

Ingen har sett en rød kule og to hvite. Likevel bruker vi dem, for hver modell får fram noe.`,
    { rad: [{ f: F.strek("etanol", { type: "full" }), t: "Strukturformel: alle bindinger, ingen form" }, { f: F.molekyl("etanol", { stil: "kule" }), t: "Kuler og pinner: vinkler, men for mye luft" }, { f: F.molekyl("etanol", { stil: "romfyll" }), t: "Romfyllende: størrelsen, men bindingene er gjemt" }], t: "Det samme molekylet, etanol, på tre måter." },
    `Velg modell etter spørsmålet. Skal du telle bindinger, tegner du strukturformel. Skal du vise at vann er vinklet, tar du kuler og pinner. Skal du forklare hvorfor to molekyler ikke får plass ved siden av hverandre, trenger du den romfyllende.

Til muntlig er det nyttig å ha en ferdig setning: «Denne modellen viser …, men den viser ikke …, og derfor bruker jeg den til ….» Den passer på alt fra ballonger til dataprogrammer.`,
    { sim: "molekyl3d", o: { mol: "ammoniakk", stil: "kule" }, tid: .6, t: "Ammoniakk i tre dimensjoner. Det ledige paret er ikke tegnet, men du ser at det er der: Hydrogenatomene er dyttet ned." },
    { gjor: `Du trenger seks ballonger, eller seks druer og tolv tannpirkere.

1. Knytt to, så tre og så fire ballonger sammen i enden. Slipp dem, og se hvilken form de velger selv.
2. Med druer: Sett tannpirkere i en drue slik at avstanden mellom spissene blir størst mulig, med to, tre og fire pirkere.
3. Mål vinklene med en gradskive på skjermen til telefonen. Kom du nærmere 109° eller 90° med fire?
4. Hva svarer til kjernen, elektronparet og frastøtingen i modellen din? Hva har den ikke med?`, navn: "Ballonger eller druer" }
  ], oppg: [
    { grad: 1, sp: "Hva heter formen når midtatomet har:\na) to bindinger og ingen ledige par?\nb) tre bindinger og ett ledig par?\nc) fire bindinger?", svar: "a) Lineær. b) Trigonal pyramidal. c) Tetraedrisk." },
    { grad: 1, sp: "Hvor mange elektrongrupper er det rundt karbon i CO₂, og rundt oksygen i H₂O?", svar: "To rundt karbon, for hver dobbeltbinding teller som én. Fire rundt oksygen: to bindinger og to ledige par." },
    { grad: 2, sp: "Finn formen og en omtrentlig vinkel for:\na) CCl₄\nb) PCl₃\nc) H₂S\nd) SO₃", svar: "a) Tetraedrisk, 109,5°. b) Trigonal pyramidal, litt under 109,5°. c) Vinklet, under 109,5° (målt til 92°). d) Trigonal plan, 120°." },
    { grad: 2, sp: "Hvilken modell ville du brukt til å vise:\na) at det er åtte bindinger i etanol?\nb) at metan ikke er flatt?", svar: "a) Strukturformel med alle bindinger. b) Kuler og pinner, eller en tegning med kiler." },
    { grad: 3, sp: "Sulfat, SO₄²⁻, og karbonat, CO₃²⁻, finnes begge i norsk elvevann. Vis med lewisstruktur og telling hvorfor det ene er tetraedrisk og det andre flatt.", svar: "Sulfat: 32 valenselektroner, svovel har fire bindinger og ingen ledige par, fire grupper: tetraedrisk. Karbonat: 4 + 18 + 2 = 24 valenselektroner, karbon har tre naboer (én dobbeltbinding og to enkle) og ingen ledige par, tre grupper: trigonal plan." },
    { grad: 3, sp: "Vinklene i CH₄, NH₃ og H₂O er 109,5°, 107° og 104,5°. Hva tror du om vinkelen i NH₄⁺? Begrunn.", svar: "109,5°. Nitrogen har da fire bindinger og ingen ledige par, som karbon i metan. Det ledige paret som klemte vinkelen sammen, er blitt en binding." },
    { grad: 4, sp: "Oda sier: «VSEPR er en dårlig modell, for den sier 109,5° for H₂S, og det riktige er 92°.» Birk sier: «Den er en god modell, for den sier at H₂S er vinklet, og det er riktig.» Hvem har rett? Skriv et svar som bruker begge.", svar: "Begge har et poeng. Modellen er laget for å forutsi formen ut fra få opplysninger, og det gjør den riktig for H₂S. Den er mindre god til nøyaktige vinkler, særlig når midtatomet er stort og bindingene er lange, for da trenger ikke parene så mye plass. En modell er god eller dårlig til noe bestemt. Trenger du vinkelen på én grad, må du måle eller bruke en mer avansert beregning." },
    { grad: 5, sp: "Xenon er en edelgass, men i 1962 ble de første forbindelsene med xenon laget, og XeF₂ og XeF₄ var blant dem.\na) Tell valenselektronene og elektrongruppene rundt xenon i begge.\nb) XeF₂ er lineært og XeF₄ er flatt og kvadratisk. Vis at det stemmer med VSEPR når de ledige parene får legge seg best mulig.", svar: "a) XeF₂: 8 + 14 = 22 elektroner, to bindinger og tre ledige par på xenon, fem grupper. XeF₄: 8 + 28 = 36, fire bindinger og to ledige par, seks grupper. b) Fem grupper gir trigonal bipyramide. De tre ledige parene tar plassene rundt midten, der de har best plass, og da står fluoratomene rett opp og rett ned: lineært. Seks grupper gir oktaeder. De to ledige parene legger seg så langt fra hverandre som mulig, rett overfor hverandre, og de fire fluoratomene blir liggende i et kvadrat." }
  ] },
  { navn: "Mellom molekylene", ferd: ["kj1-polaritet"], km: "KM6231", antall: [1, 1, 1, 1, 1], inn: [
    `Når vann koker, går ikke molekylene i stykker. Dampen er fortsatt H₂O. Det som brytes, er kreftene *mellom* molekylene, og de er mye svakere enn bindingene inni. Men de er også elektriske, og de avgjør om et stoff er gass, væske eller fast, og hva det blander seg med.

### Polare molekyler

Klor trekker sterkere på elektronene enn hydrogen. I HCl ligger det felles paret derfor nærmest klor. Klorenden blir litt negativ (δ−) og hydrogenenden litt positiv (δ+). Leddet δ, delta, betyr «litt»: Det er en brøkdel av en hel ladning. Et slikt par av pluss og minus kalles en **dipol**, og molekylet er **polart**.

Et molekyl kan ha flere polare bindinger. Da er det summen som teller, og summen avhenger av formen.`,
    { f: dipoler(), t: "Pilen peker mot det atomet som trekker mest. Streken på tvers er den positive enden, som et plusstegn." },
    { regel: `1. Er noen av bindingene polare? Hvis nei: upolart.
2. Peker dipolene slik at de opphever hverandre? Hvis ja: upolart. Hvis nei: **polart**.

Fire like bindinger i et tetraeder, tre like i en trekant eller to like på rett linje opphever hverandre. Et ledig par på midtatomet ødelegger som regel symmetrien.`, navn: "To spørsmål" },
    { eks: "Er tetraklormetan, CCl₄, polart? Hva med triklormetan, CHCl₃?", los: ["C–Cl: ΔEN = 3,16 − 2,55 = 0,61. Bindingene er polare i begge.", "CCl₄ er tetraedrisk med fire like dipoler. De opphever hverandre: **upolart**.", "I CHCl₃ er ett kloratom byttet med hydrogen. Symmetrien er brutt, og dipolene mot de tre kloratomene legges sammen: **polart**.", "Polare bindinger er altså nødvendig, men ikke nok."] },
    `### Tre slags krefter

**Londonkrefter** virker mellom alle molekyler. Elektronene er i bevegelse, og et øyeblikk er det litt flere av dem på den ene siden. Da oppstår en liten dipol, den skyver på elektronene i nabomolekylet, og et øyeblikk senere trekker de to på hverandre. Kreftene er svake hver for seg, men de øker med antall elektroner og med hvor stor flate molekylene kan ligge inntil hverandre med.

**Dipolkrefter** kommer i tillegg når molekylene er polare. Den positive enden av ett molekyl trekker på den negative enden av det neste.

**Hydrogenbinding** er den sterkeste av de tre. Den oppstår når hydrogen er bundet til nitrogen, oksygen eller fluor og møter et ledig elektronpar på nitrogen, oksygen eller fluor i et annet molekyl. Disse tre atomene er små og svært elektronegative. Hydrogenet blir nesten strippet for elektronet sitt og kommer tett innpå naboen.`,
    { f: F.bilde("hydrogenbinding", { navn: true, anim: false }), t: "I is har hvert vannmolekyl fire naboer i faste avstander, og det blir hulrom imellom. Derfor flyter is." },
    { tab: [["Kraft", "Virker mellom", "Typisk styrke"], ["London", "alle molekyler", "0,1–40 kJ/mol"], ["Dipol", "polare molekyler", "5–25 kJ/mol"], ["Hydrogenbinding", "H på N, O, F og et ledig par på N, O, F", "10–40 kJ/mol"], ["Til sammenligning: kovalent O–H", "atomene i molekylet", "463 kJ/mol"]], t: "Omtrentlige verdier. I store molekyler kan londonkreftene til sammen bli større enn hydrogenbindingene." },
    { feil: "Hydrogenbindingen er bindingen mellom hydrogen og oksygen inne i vannmolekylet.", rett: "Den bindingen er kovalent og omtrent tjue ganger så sterk. Hydrogenbindingen går fra hydrogen i ett molekyl til oksygen i et annet. Navnet er dårlig valgt, men det er for sent å bytte." },
    `### Likt løser likt

Polare stoffer løser seg i polare løsemidler, og upolare i upolare. Hell matolje i vann, og de skiller lag. Oljen blir ikke frastøtt av vannet, slik mange tror. Den blir utkonkurrert: Vannmolekylene trekker mye sterkere på hverandre enn på oljen, og klemmer den ut.

Etanol har en OH-gruppe som lager hydrogenbindinger med vann. Derfor blander vann og etanol seg i alle forhold. Alkoholer med lange karbonkjeder klarer det ikke, for da tar den upolare delen over.

### Når et salt løser seg

Hva med ioner? Legg en saltkrystall i vann. Vannmolekylene ved overflaten vender den negative siden, oksygenet, mot de positive ionene, og hydrogenet mot de negative. Mange nok av dem drar ionet løs fra gitteret og blir med videre som en frakk. Vi sier at ionet er **hydratisert**, og det skrives med (aq).`,
    { f: F.bilde("losning", { navn: true, anim: false }), t: "Hver lille tiltrekning mellom ion og vann er svak. Men det er mange av dem." },
    { f: kapper(), t: "Oksygen peker mot positive ioner, hydrogen mot negative. Et lite ion med stor ladning, som Al³⁺, holder vannet svært fast." },
    `Dette er grunnen til at vann er et så godt løsemiddel for salter. Og det er grunnen til at det ikke ligger «jern» eller «kobber» i flaska, i betydningen små metallbiter. Det ligger ioner, og hvert av dem har vann rundt seg på alle kanter.

Kobberionet i vann skrives derfor ofte $[\\text{Cu(H}_2\\text{O)}_6]^{2+}$. Det er dette ionet, med vann på, som er blått. Vannfritt kobbersulfat er hvitt. Drypper du vann på det, blir det blått med en gang, og det brukes til å påvise vann.`,
    { visste: "Kreftene mellom molekyler holder gekkoen i taket. På føttene har den hundretusenvis av små hår, og hvert av dem deler seg i hundrevis av enda mindre. Da får foten så stor kontaktflate at londonkreftene alene bærer dyret. Den trenger verken lim eller sugekopper.", navn: "Gekkoen i taket" },
    { gjor: `Du trenger en vannkran, en plastkam eller en ballong, og litt matolje.

1. La det renne en tynn stråle fra kranen. Gni kammen mot tørt hår, og hold den inntil strålen uten å ta på vannet. Hva skjer?
2. Bytt vannet med en tynn stråle matolje fra en flaske over et glass. Skjer det samme?
3. Forklar forskjellen med polare og upolare molekyler. Lag en tegning av hvordan vannmolekylene legger seg nær kammen. (Polariteten er ikke hele forklaringen. Vann leder litt strøm, og strålen blir derfor også litt ladet av kammen.)`, navn: "Bøy en vannstråle" }
  ], oppg: [
    { grad: 1, sp: "Hvilke krefter virker mellom molekylene i:\na) metan, CH₄?\nb) vann, H₂O?\nc) hydrogenklorid, HCl?", svar: "a) Bare londonkrefter. b) Hydrogenbindinger, og londonkrefter. c) Dipolkrefter og londonkrefter. Klor er ikke blant de tre som gir hydrogenbinding." },
    { grad: 1, sp: "Tegn et vannmolekyl og et ammoniakkmolekyl med en hydrogenbinding mellom. Merk δ+ og δ−.", svar: "For eksempel fra et hydrogen (δ+) i vann til det ledige paret på nitrogen (δ−) i ammoniakk, med stiplet strek." },
    { grad: 2, sp: "Avgjør om molekylet er polart. Begrunn med formen.\na) CO₂\nb) SO₂\nc) NH₃\nd) CF₄", svar: "a) Upolart, lineært med to like dipoler mot hverandre. b) Polart, vinklet. c) Polart, pyramide med ledig par på toppen. d) Upolart, symmetrisk tetraeder." },
    { grad: 2, sp: "Forklar hvorfor sukker løser seg i vann, men ikke i matolje, og hvorfor det er omvendt for smør.", svar: "Sukker har mange OH-grupper som lager hydrogenbindinger med vann. Olje kan ikke tilby noe som er like sterkt. Smør er stort sett fett med lange, upolare kjeder, som løser seg i andre upolare stoffer." },
    { grad: 3, sp: "Mange tror at vannavstøtende klær «frastøter» vann. Forklar hva som skjer mellom vannet, stoffet og lufta, med krefter mellom molekyler.", svar: "Overflaten er upolar og trekker bare svakt på vannet, med londonkrefter. Vannmolekylene trekker mye sterkere på hverandre med hydrogenbindinger. Dråpen holder derfor sammen og får minst mulig kontakt med stoffet. Ingen dytter vannet bort. Det velger bort." },
    { grad: 3, sp: "Al³⁺ holder vannmolekylene rundt seg så fast at O–H-bindingene i dem blir svekket. Hva kan skje med et av hydrogenatomene, og hva gjør det med vannet rundt? Kom med et forslag.", svar: "Et H⁺ kan løsne fra vannmolekylet og gå over til et vannmolekyl utenfor. Da dannes H₃O⁺, og vannet blir surt. Dette kommer vi tilbake til i kapittel 9. Det er slik metallsalter kan være syrer." },
    { grad: 4, sp: "En reklame for rengjøringsmiddel sier: «Fjerner både fett og salt, for det er vannbasert.»\na) Hvilken del av påstanden er riktig, ut fra det du vet?\nb) Såpemolekyler har en lang, upolar hale og en ende med ladning. Tegn hvordan de kan ordne seg rundt en fettdråpe i vann.", svar: "a) Vann løser salt, men ikke fett. For å ta fett må det være noe mer i flasken. b) Halene stikker inn i fettdråpen, og de ladde endene vender ut mot vannet. Dråpen får en ytterside som vannet kan holde i, og kan skylles bort." },
    { grad: 5, sp: "Kokepunktene for tre isomerer med formelen C₅H₁₂ er 36 °C (pentan), 28 °C (2-metylbutan) og 10 °C (2,2-dimetylpropan). De har samme antall elektroner.\na) Tegn dem.\nb) Forklar rekkefølgen.\nc) Forutsi hvor heksan, C₆H₁₄, omtrent ligger, og si hvor sikker du er.", svar: "a) En rett kjede på fem, en kjede på fire med en sidegruppe, og ett karbon med fire rundt. b) Londonkreftene øker med kontaktflaten. Den rette kjeden kan ligge inntil naboen langs hele lengden, mens den siste er nesten kuleformet. c) Høyere enn pentan, siden den er lengre og har flere elektroner. Fra butan (0 °C) til pentan (36 °C) er det 36 grader, så rundt 65 til 72 °C er et rimelig anslag. (Målt: 69 °C.)" }
  ] },
  { navn: "Fra binding til egenskap", ferd: ["kj1-egenskaper"], km: "KM6231", antall: [1, 1, 1, 1, 1], inn: [
    `Stearin smelter i hånda om du er tålmodig. Salt tåler 800 grader. Diamant risper i alt. Med bindingene på plass kan du forklare alt dette med to spørsmål: **Hvilke partikler består stoffet av?** Og **hva må løsne når det skjer noe?**

### Fire typer fast stoff`,
    { tab: [["Type", "Partikler", "Holdes sammen av", "Eksempler"], ["ionegitter", "ioner", "motsatt ladning", "NaCl, MgO, gips"], ["metallgitter", "metallioner og frie elektroner", "elektronsjøen", "Cu, Fe, messing"], ["molekylgitter", "molekyler", "svake krefter mellom dem", "is, jod, stearin"], ["atomgitter", "atomer", "kovalente bindinger overalt", "diamant, kvarts"]] },
    `### Smeltepunkt

Skal noe smelte, må partiklene løsne fra plassene sine. I et molekylgitter er det bare de svake kreftene mellom molekylene som må gi seg. I et ionegitter og et atomgitter er det sterke bindinger, og det trengs mye varme. Metallene er spredt over hele skalaen, for noen har bare ett elektron per atom i sjøen, og andre har flere.`,
    { f: smelte(), t: "Smeltepunkter. Fargen viser typen." },
    { feil: "Vann har lavt smeltepunkt, så bindingen mellom hydrogen og oksygen må være svak.", rett: "O–H-bindingen er sterk. Den brytes ikke når is smelter. Det er hydrogenbindingene mellom molekylene som gir etter." },
    `### Elektrisk ledningsevne

Strøm er ladninger som flytter seg. Da må det finnes ladninger, og de må være frie.

- **Metaller** leder både faste og flytende. Elektronene er alltid på vandring.
- **Salter** leder ikke når de er faste, for ionene står fast. Smeltet eller løst i vann leder de.
- **Molekylstoffer** leder ikke. Molekylene er nøytrale. Unntaket er de som reagerer med vann og lager ioner, slik HCl gjør.

Vannet i flaska leder strøm mange ganger bedre enn vannet i springen. Ledningsevnen er derfor en billig måte å oppdage at det kommer flere ioner i en elv. En måler på bunnen kan gjøre det døgnet rundt.

### Hardt, sprøtt og bøyelig

Slår du på en saltkrystall, sprekker den. Bøyer du en kobbertråd, bøyer den seg. Begge har faste gitter.`,
    { f: skyv(), t: "Et lite skyv på ett lag er nok til at pluss møter pluss. I metallet er det ingen forskjell på før og etter." },
    `### Kokepunkt i molekylstoffer

For molekyler av samme slag øker kokepunktet med størrelsen: Flere elektroner gir sterkere londonkrefter. Følg linjene fra periode 3 til 5 i figuren. Alle fire stiger. Så ser du på periode 2.`,
    { f: hydrider(), t: "Kokepunkt for forbindelsene med hydrogen i fire grupper. Tre stoffer bryter mønsteret, og de har H på N, O eller F." },
    `Trekker du linjen for gruppe 16 videre fra H₂Te og H₂S, skulle vann kokt et sted rundt −80 °C. Hydrogenbindingene flytter kokepunktet 180 grader opp. Vann lager flere av dem enn ammoniakk og HF, for hvert molekyl har to hydrogenatomer og to ledige par og kan være med på fire.

### Karbon på to måter

Det tydeligste eksempelet på at bindingen er viktigere enn grunnstoffet, er rent karbon.`,
    { f: karbonformer(), t: "I diamant sitter hvert atom fast i fire andre. I grafitt i tre, og lagene ligger løst på hverandre." },
    `Diamant er et nettverk uten svake punkter. Derfor er det hardt. Alle elektronene er bundet, så det leder ikke strøm. I grafitt bruker hvert karbonatom tre av valenselektronene på naboene i laget. Det fjerde er delokalisert i laget og leder strøm. Mellom lagene er det bare londonkrefter, så de glir. Det du skriver med, er lag som har falt av.

### Kobber tre ganger

Tilbake til benken til Reidun. Nå kan vi forklare den.`,
    { tab: [["", "Tråden", "Steinen", "Begeret"], ["stoff", "Cu(s)", "CuFeS₂(s)", "Cu²⁺(aq)"], ["binding", "metallbinding", "mest kovalent, i et gitter", "ion med vann rundt"], ["slår du på det", "bøyer seg", "sprekker", "spruter"], ["i vann", "løses ikke", "løses nesten ikke", "er allerede løst"], ["for fisk", "nesten uten virkning", "nesten uten virkning", "giftig"]] },
    `Den nest siste raden er hele historien om Folldal i kortform. Så lenge kobberet, sinken og jernet satt i **sulfider**, metall bundet til svovel, kunne regnet renne over dem uten at det skjedde stort. Slik hadde de ligget i fjellet i hundrevis av millioner år. Når steinen blir knust og luft og vann slipper til, blir svovelet til **sulfat**, SO₄²⁻. Sulfatene av jern, kobber, sink og aluminium er salter som løser seg lett. Metallene er de samme. De har byttet binding.`,
    { eks: "Et hvitt, fast stoff smelter ved 772 °C. Det er sprøtt, leder ikke strøm når det er fast, men leder når det er løst i vann. Hvilken type stoff er det?", los: ["Høyt smeltepunkt: ikke et molekylgitter.", "Leder ikke i fast form: ikke et metall.", "Løses i vann: ikke et atomgitter.", "Leder i løsning og er sprøtt: **ionegitter**.", "Alle opplysningene peker samme vei. (Det er kalsiumklorid, CaCl₂.)"] },
    `### Etiketten så langt`,
    { f: etikett(2), t: "Partiklene i flaska er ioner, og hvert av dem har vann rundt seg." }
  ], oppg: [
    { grad: 1, sp: "Hvilken type fast stoff er dette: ionegitter, metallgitter, molekylgitter eller atomgitter?\na) sølv\nb) tørris, CO₂\nc) kvarts, SiO₂\nd) kaliumbromid", svar: "a) Metallgitter. b) Molekylgitter. c) Atomgitter. d) Ionegitter." },
    { grad: 1, sp: "Hvorfor leder saltvann strøm, men ikke sukkervann?", svar: "Salt løses til ioner, som er ladde og kan flytte seg. Sukker løses som hele, nøytrale molekyler." },
    { grad: 2, sp: "Sett stoffene etter kokepunkt, lavest først, og forklar: metanol (CH₃OH), etan (C₂H₆), natriumfluorid (NaF).", svar: "Etan (−89 °C), metanol (65 °C), natriumfluorid (ca. 1700 °C). Etan har bare londonkrefter, metanol har hydrogenbindinger, og NaF har ionebindinger." },
    { grad: 2, sp: "Et stoff er gråsvart, mykt, blankt og leder strøm. Det smelter ikke selv ved 2500 °C. Hvilket kan det være, og hvorfor er det ikke et metall?", svar: "Grafitt. Det leder på grunn av frie elektroner i lagene, men atomene holdes sammen av kovalente bindinger, og et metall ville vært bøyelig." },
    { grad: 3, sp: "HF koker ved 20 °C, HCl ved −85, HBr ved −67 og HI ved −35.\na) Forklar økningen fra HCl til HI, selv om dipolen blir svakere.\nb) Forklar hvorfor HF er utenfor.", svar: "a) Antall elektroner øker fra 18 til 54, så londonkreftene blir sterkere. De betyr mer enn at dipolkreftene blir svakere. b) HF har hydrogenbindinger." },
    { grad: 3, sp: "Veisalt på vinterføre er NaCl. Bruk det du vet om is og salt, og foreslå hva som skjer på overflaten av isen når saltet kommer på. Lag en tegning av partiklene.", svar: "Det er alltid litt flytende vann på overflaten. Saltet løses der, og ionene blir hydratisert. Vannmolekyler som er opptatt med ioner, finner ikke så lett tilbake til isgitteret. Isen smelter fortere enn den fryser igjen, helt til det er kaldere enn omtrent −20 °C." },
    { grad: 4, sp: "En produsent lover en «diamantbelagt» stekepanne som «leder varme som et metall, fordi diamant er hardt». Diamant leder varme bedre enn kobber, det er sant. Hva er galt med begrunnelsen?", svar: "Hardhet og varmeledning er to ulike ting. Diamant er hardt og leder varme godt av beslektede grunner: Atomene sitter stivt i et lett og regelmessig nettverk, så svingninger går raskt gjennom det. Men det følger ikke av at noe er hardt, at det leder varme. Kvarts er hardt og leder dårlig. I metaller er det elektronene som frakter varmen. Et tynt lag betyr dessuten lite for hvordan hele panna leder." },
    { grad: 5, sp: "Du får fire ukjente, faste stoffer: ett metall, ett salt, ett molekylstoff og ett atomgitter. Du har vann, et batteri med lampe og ledninger, en varmeplate som går til 200 °C, og en hammer.\na) Lag en plan med så få tester som mulig som skiller alle fire.\nb) Hvilket stoff kan lure planen din? Finn minst ett.", svar: "a) For eksempel: Test strøm på det faste stoffet. Leder det, er det metallet. Prøv å løse resten i vann og test strøm i vannet. Leder det, er det saltet. Varm de to siste til 200 °C. Det som smelter, er molekylstoffet. Tre tester holder. b) Grafitt er et atomgitter som leder strøm. Bariumsulfat er et salt som nesten ikke løses i vann. Sukker løses uten å lede, og noen molekylstoffer tåler over 200 °C. Hammeren kan brukes som kontroll: Metallet bøyer seg, saltet sprekker." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6231 KM6234", antall: 0, inn: [
`Nesten alle spørsmål om binding kan løses med de to spørsmålene fra 2D: Hvilke partikler består stoffet av, og hva må løsne? Vansken er å se at det er *det* det blir spurt om. Begynn alltid med å si hva slags stoff du har foran deg. Er det feil, blir resten også feil, uansett hvor godt du regner.`,
    { tab: [["Står det …", "så spør …"], ["smelter, koker, fordamper", "Hvilke krefter *mellom* partiklene slipper taket?"], ["løser seg, blander seg", "Hva er stoffet, og hva er løsemiddelet?"], ["leder strøm", "Finnes det ladninger, og kan de flytte seg?"], ["form, vinkel, polart", "Hvordan ser lewisstrukturen ut? Tegn den først"], ["formelen til et salt", "Hvordan blir ladningene null til sammen?"]] },
    { eks: "Butan (C₄H₁₀), aceton (CH₃COCH₃) og etanol (C₂H₅OH) koker ved 0, 56 og 78 °C. Butan løser seg nesten ikke i vann, de to andre blander seg med vann i alle forhold. Forklar.", navn: "Tre væsker og ett glass vann", los: ["**Molekylstoffer alle tre.** Da handler både koking og blanding om krefter mellom molekyler.", "**Størrelse:** Butan og aceton har nesten samme masse, 58 u. Londonkreftene er omtrent like. Etanol er lettest med 46 u og har de svakeste.", "**Butan:** ΔEN mellom C og H er 0,35. Upolart. Bare londonkrefter, og ingenting å tilby vannet.", "**Aceton:** Dobbeltbindingen C=O har ΔEN 0,89, og ingenting i molekylet opphever den. Polart. Dipolkrefter gir 56 grader mer enn butan.", "**Etanol:** H bundet til O gir hydrogenbindinger. De slår de andre to, selv om molekylet er minst.", "**Og i vann?** Aceton har ingen H på oksygenet og kan ikke lage hydrogenbindinger med seg selv. Men det har ledige par som *vannet* kan binde seg til, og det holder."] },
    `Den siste linjen er den de fleste glemmer. Hydrogenbinding trenger en giver og en mottaker, og de kan høre til hvert sitt stoff.

### To svar på samme spørsmål

*«Hvorfor løser koksalt seg i vann, men ikke i matolje?»*`,
    { les: "Middels svar", tekst: `Fordi likt løser likt. Salt er polart, og vann er polart, så de løser seg i hverandre. Olje er upolart.` },
    { les: "Godt svar", tekst: `Koksalt er bygd av Na⁺ og Cl⁻ i et gitter, så det som må løsne, er ioner som trekker sterkt på hverandre. Vannmolekyler er dipoler. Mange av dem legger seg rundt hvert ion, med oksygenet mot Na⁺ og hydrogenet mot Cl⁻. Det gir til sammen omtrent like mye energi som gitteret krever, og ionene følger med ut i løsningen. Oljemolekyler er upolare. De har bare londonkrefter å tilby, og det er langt fra nok til å dra et ion løs.` },
    `Det første svaret kommer fram, men på en snarvei som ikke holder. Et salt er ikke «polart». Det har hele ladninger, og ikke en litt positiv og en litt negativ side. «Likt løser likt» er en huskeregel og forklarer ingenting. Det andre svaret sier hvilke partikler det er, hva som må brytes, og hva som kommer i stedet.

### Fire feller

- **Å bryte feil binding.** Når vann koker, holder O–H. Det er kreftene mellom molekylene som gir seg.
- **Å glemme formen.** CO₂ har to polare bindinger og er likevel upolart.
- **Å telle ledige par når du gir navn.** De bestemmer vinkelen, men formen har navn etter atomene.
- **Å snakke om NaCl-molekyler.** Et saltkorn er ett stort gitter, og formelen er et forholdstall.

### Arket på veggen

Birk har lest at det bobler i elver fordi de tar opp luft. Han skriver: **Det er for lite oksygen i vannet.**

«Oksygen er upolart», sier Oda. «Da løser det seg dårlig i vann.» Det er riktig, og det gjelder alle elver i hele verden. Fisk klarer seg med det lille som er. Spørsmålet er om det er *mindre* i Folla enn i andre elver, og det sier ikke polaritet noe om. De trenger et tall.

Yonas skriver under sitt eget forslag fra forrige gang: «Alle metallene i flaska er ioner med vann rundt seg. Fisken møter altså ikke kobber. Den møter Cu²⁺(aq).» Han setter strek under det siste, uten helt å vite hvorfor.`
  ], oppg: [
    { grad: 1, sp: "Sant eller usant? Rett på dem som er gale.\na) Alle molekyler med polare bindinger er polare.\nb) Det er hydrogenbindinger mellom molekylene i metan, for de inneholder hydrogen.\nc) Faste salter leder ikke strøm.", svar: "a) Usant. CO₂ og CCl₄ er symmetriske, og dipolene opphever hverandre. b) Usant. Hydrogenet må være bundet til N, O eller F. c) Sant. Ionene står fast i gitteret." },
    { grad: 2, sp: "Skriv formelen og type binding:\na) jern(III)oksid\nb) fosfortriklorid\nc) messing, en blanding av kobber og sink.", svar: "a) Fe₂O₃, ionebinding med en del kovalent karakter (ΔEN 1,61). b) PCl₃, polar kovalent (ΔEN 0,97). c) Ingen fast formel, metallbinding." },
    { grad: 3, sp: "Tegn lewisstrukturen til formaldehyd, CH₂O, der karbon er i midten. Hvilken form har molekylet, og er det polart?", svar: "12 valenselektroner: to C–H, en dobbeltbinding C=O og to ledige par på oksygen. Tre elektrongrupper: trigonal plan. Polart, for oksygen trekker mer enn hydrogen." },
    { grad: 3, sp: "Ammoniakk løser seg svært godt i vann, metan nesten ikke. Molekylene er omtrent like store. Forklar.", svar: "Ammoniakk er polart og kan både gi og ta imot hydrogenbindinger med vann. Metan er upolart og har bare londonkrefter. Vannet holder heller sammen med seg selv." },
    { grad: 4, sp: "Magnesiumsulfat er epsomsalt, som finnes i mange fjellbekker.\na) Skriv formelen.\nb) Hvilke bindinger er det i stoffet? Det er to slag.\nc) Hvilken form har sulfationet?\nd) Hva skjer når det løses i vann, og hva må ikke brytes?", svar: "a) MgSO₄. b) Ionebindinger mellom Mg²⁺ og SO₄²⁻, og polare kovalente bindinger mellom S og O inne i ionet. c) Tetraedrisk. d) Ionene blir hydratisert og skilles. Bindingene inne i sulfationet holder." },
    { grad: 5, sp: "En elev får spørsmålet «Hvorfor er vann flytende ved romtemperatur?» og svarer: «Fordi det har sterke bindinger.» Gi tilbakemelding, og skriv svaret du ville gitt.", svar: "Svaret sier ikke hvilke bindinger, og de sterke bindingene inne i molekylet har ikke noe med saken å gjøre. Bedre: Vannmolekyler er polare fordi de er vinklet og oksygen trekker mest på elektronene. De lager hydrogenbindinger med hverandre, opptil fire hver. De kreftene er mye sterkere enn mellom andre molekyler av samme størrelse, så det trengs 100 °C før de slipper taket." }
  ] }
  ],
  sam: [
"Alle bindinger er **tiltrekning mellom pluss og minus**, og de oppstår fordi energien blir lavere.",
    "**Ionebinding:** ioner i et gitter. **Kovalent binding:** felles elektronpar. **Metallbinding:** positive ioner i en sjø av frie elektroner.",
    "ΔEN forteller hvor skjevt elektronene er delt. Grensene er glidende.",
    "Tell **elektrongruppene** rundt midtatomet. To gir 180°, tre gir 120° og fire gir 109,5°. Ledige par klemmer vinklene litt sammen.",
    "Et molekyl er **polart** når det har polare bindinger som ikke opphever hverandre.",
    "Mellom molekyler virker **londonkrefter**, **dipolkrefter** og **hydrogenbindinger** (H på N, O eller F).",
    "Smeltepunkt, løselighet, ledningsevne og styrke følger av hvilke partikler det er, og hva som må løsne.",
    "Ioner i vann er **hydratisert**: De har vannmolekyler rundt seg."
  ],
  samf: fig(640, 330, [["ioner", "NaCl", LYSROD, "motsatt ladning", "sprøtt, høyt\nsmeltepunkt", "leder smeltet\neller løst"], ["metall", "Cu", LYSGRA, "elektronsjø", "bøyelig", "leder alltid"], ["molekyler", "H₂O", LYSBLA, "svake krefter\nimellom", "lavt\nsmeltepunkt", "leder ikke"], ["atomer", "diamant", LYSGUL, "kovalente\noveralt", "hardt, svært\nhøyt smeltep.", "leder sjelden"]].map(([a, b, f, c, d, e], i) => { const x = 2 + i * 160; return R(x, 2, 154, 326, f, 8, 2) + TX(x + 77, 32, a, { s: 20, f: MORK }) + TX(x + 77, 60, b, { s: 19, f: MORK, v: 500 }) + strek(`M${x + 16} 76H${x + 138}`, MORK, 1.6) + TX(x + 77, 106, c, { s: 18, f: MORK, v: 500 }) + TX(x + 77, 178, d, { s: 18, f: MORK, v: 500 }) + TX(x + 77, 254, e, { s: 18, f: MORK, v: 500 }); }).join("") + "", "Fire typer stoff. Ioner: motsatt ladning, sprøtt med høyt smeltepunkt, leder smeltet eller løst. Metall: elektronsjø, bøyelig, leder alltid. Molekyler: svake krefter imellom, lavt smeltepunkt, leder ikke. Atomer: kovalente bindinger overalt, hardt med svært høyt smeltepunkt, leder sjelden")
}
]];
}
