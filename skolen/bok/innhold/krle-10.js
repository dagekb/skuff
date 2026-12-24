/* KRLE 10: «Vara». Tegnehjelperne, ordlista og kapittel 1 står her, ett kapittel per fil i krle-10b.js til krle-10k.js.
   Rammen: Den oppdiktede kommunen Elvesund har loddtrukket et folkepanel med tolv plasser. Leseren er nummer tretten, vara, og får alle sakspapirene.
   Elleve møter, torsdager fra 27. august til 10. juni i skoleåret 2026–27 (møte 5 er 10. desember). Året nevnes bare i «Slik bruker du boka».
   Stemmetallene i protokollene blir alltid 11. Forklaringen står bare i siste delkapittel (11D) og skal ikke røpes i ordlista, i kapittelnavn, i fasit,
   i figurtekster eller på baksiden. Kildene til tallene står ved tallene. Ingen profet i islam er tegnet. */
{
let lager = null;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const S = "#26303a", FA = { natt: "#24405a", fjord: "#3f7f78", rod: "#b5453a", gul: "#dca43c", papir: "#fbf8f0", linje: "#d9d2c0", tre: "#b98a5c", trem: "#7c5433", graa: "#8d9299", lysgraa: "#dfe3e6", himmel: "#c9dbe6", gronn: "#6f8f5a", lilla: "#7a5f94", blekk: "#28406b", hvit: "#fffdf8", hud: "#d9a87e" };
const rd = x => Math.round(x * 10) / 10, INK = "var(--ink)", SVAK = "var(--svak)", SERIF = "Kildeserif,Georgia,serif";
const mork = (f, k = .8) => { const n = parseInt(f.slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.min(255, Math.round(c * k)).toString(16).padStart(2, "0")).join(""); };
const lys = (f, a = .3) => { const n = parseInt(f.slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.round(c + (255 - c) * a).toString(16).padStart(2, "0")).join(""); };
const P = (d, f, w = 0, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${rd(w)}" stroke-linejoin="round" stroke-linecap="round"` : ""}${x ? " " + x : ""}/>`;
const L = (d, s = S, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${rd(w)}" stroke-linejoin="round" stroke-linecap="round"${x ? " " + x : ""}/>`;
const C = (x, y, r, f, w = 0, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, a, b, f, w = 0, s = S, e = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${e ? " " + e : ""}/>`;
const R = (x, y, b, h, f, r = 0, w = 0, s = S, e = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}"${r ? ` rx="${r}"` : ""}${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${e ? " " + e : ""}/>`;
const G = (x, y, k, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""} scale(${k})">${inni}</g>`;
const TX = (x, y, t, o = {}) => `<text x="${rd(x)}" y="${rd(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 18}" font-weight="${o.v || 600}" fill="${o.f || INK}"${o.h ? ` font-family="${o.h}"` : ""}${o.k ? ` font-style="italic"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}${o.r ? ` transform="rotate(${o.r} ${rd(x)} ${rd(y)})"` : ""}>${t}</text>`;
const TL = (x, y, l, o = {}) => [].concat(l).map((t, i) => TX(x, y + i * (o.lh || (o.s || 18) * 1.3), t, o)).join("");
let nr = 0;
const klipp = (form, inni) => { const id = "k10k" + ++nr; return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
const fig = (b, h, inni, o = {}) => `<svg class="fig" viewBox="0 0 ${rd(b)} ${rd(h)}" style="max-width:${Math.round(o.maks || b)}px;width:100%" role="img" aria-label="${(o.alt || "Tegning").replace(/<[^>]+>|\*/g, "").replace(/([.!?…])\./g, "$1").replace(/"/g, "&quot;")}">${inni}</svg>`;
const brytt = (t, n) => { const l = [""]; for (const o of String(t).split(" ")) (l[l.length - 1] + " " + o).trim().length > n ? l.push(o) : l[l.length - 1] = (l[l.length - 1] + " " + o).trim(); return l; };
const pil = (x1, y1, x2, y2, f = FA.rod, w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, v) => `${rd(x2 - d * Math.cos(a + v))} ${rd(y2 - d * Math.sin(a + v))}`; return L(`M${rd(x1)} ${rd(y1)}L${rd(x2 - 5 * Math.cos(a))} ${rd(y2 - 5 * Math.sin(a))}`, f, w) + P(`M${x2} ${y2}L${p(13, .42)}L${p(13, -.42)}Z`, f); };

/* Rommet sett ovenfra: et ovalt bord, tolv stoler og én stol inntil veggen */
const STOL = (x, y, v, f = FA.fjord, o = {}) => G(x, y, 1, R(-21, -20, 42, 40, f, 9, 2.2, mork(f, .62)) + R(-23, -27, 46, 12, mork(f, .8), 6, 2.2, mork(f, .62)) + (o.inni || ""), v);
const PERM = (x, y, k = 1, v = 0) => G(x, y, k, R(-13, -16, 26, 32, FA.rod, 2.5, 1.8, mork(FA.rod, .55)) + L("M-7 -16V16", mork(FA.rod, .7), 2) + R(-3, -9, 12, 9, FA.papir, 1), v);
const plass = i => { const a = (-90 + (i - .5) * 30) * Math.PI / 180, x = 320 + 214 * Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), .8), y = 206 + 142 * Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), .92); return [x, y, Math.atan2(y - 206, x - 320) * 180 / Math.PI + 90]; };
const bord = (o = {}) => { let u = o.gulv === false ? "" : R(4, 4, 632, 484, "#e9dfcc", 10, 2, "#c4b48f") + Array.from({ length: 11 }, (_, i) => L(`M8 ${46 + i * 41}H632`, "#dccfb4", 1.6)).join("");
  for (let i = 1; i <= 12; i++) { const [x, y, v] = plass(i); u += STOL(x, y, v, (o.lys || []).includes(i) ? FA.gul : FA.fjord); }
  u += E(320, 212, 190, 114, mork(FA.trem, .8)) + E(320, 206, 190, 114, FA.tre, 3, FA.trem) + E(320, 206, 172, 98, "none", 1.6, lys(FA.tre, .35));
  for (let i = 1; i <= 12; i++) { const [x, y] = plass(i), px = 320 + (x - 320) * .66, py = 206 + (y - 206) * .62; u += R(px - 15, py - 19, 30, 38, FA.papir, 2, 1.4, "#a99a7c") + L(`M${rd(px - 9)} ${rd(py - 10)}h18M${rd(px - 9)} ${rd(py - 3)}h18M${rd(px - 9)} ${rd(py + 4)}h12`, "#b9b2a0", 1.6) + (o.nr ? C(px, py, 13, FA.natt) + TX(px, py + 6, String(i), { s: 17, v: 800, f: "#fff" }) : ""); }
  u += E(320, 206, 26, 17, "#e9eef0", 2, FA.graa) + E(320, 203, 15, 8, "#6b4a2f") + G(566, 440, 1, STOL(0, 0, 0, FA.rod) + PERM(0, 4, .82, 8) + (o.nr ? C(34, -22, 15, FA.rod, 2, "#fff") + TX(34, -16, "13", { s: 16.5, v: 800, f: "#fff" }) : ""));
  return fig(640, 492, u, { maks: o.maks || 560, alt: o.alt || "Et ovalt møtebord sett ovenfra, med tolv stoler rundt. Nederst til høyre, inntil veggen, står en trettende stol i en annen farge, med en ringperm på setet." }); };
const PANEL = [["Johannes Pedersen", "67, fisker"], ["Mahnaz Rahimi", "44, farmasøyt"], ["Terje Krogh", "52, rørlegger"], ["Máret Olsen", "39, byggingeniør"], ["Beata Nowak", "36, regnskapsfører"], ["Oskar Dahl-Nguyen", "17, elev"], ["Sverre Hauan", "71, pensjonist"], ["Kari Falch", "58, lærer"], ["Grace Otieno", "29, sykepleier"], ["Harpreet Singh", "41, bussjåfør"], ["Wenche Lund", "63, butikkeier"], ["Mio Berg", "26, hjelpepleier"]];
const panelet = () => fig(640, 372, PANEL.map(([n, j], i) => { const x = 6 + (i % 3) * 212, y = 6 + Math.floor(i / 3) * 92; return P(`M${x} ${y + 80}L${x + 8} ${y}H${x + 196}L${x + 204} ${y + 80}Z`, FA.papir, 1.8, "#b9ad90") + C(x + 25, y + 17, 12.5, FA.natt) + TX(x + 25, y + 23, String(i + 1), { s: 17, v: 800, f: "#fff" }) + TX(x + 102, y + 50, n, { s: n.length > 16 ? 18 : 19, v: 800, f: S }) + TX(x + 102, y + 72, j, { s: 17, v: 500, f: "#4d5862" }); }).join(""), { maks: 620, alt: "Tolv navneskilt. " + PANEL.map((p, i) => `${i + 1}: ${p[0]}, ${p[1]}`).join(". ") + "." });

/* Sakspapiret som åpner hvert kapittel: saksnummer, spørsmål, forslag med ruter, og en liten tegning */
const sak = (n, t, valg, tegn, o = {}) => { const li = brytt(t, 24); let u = R(4, 4, 632, 0, FA.papir), y = 92 + li.length * 31 + 8, v = ""; for (const x of valg) { const b = brytt(x, 37); v += R(28, y, 20, 20, "#fff", 3, 2, FA.natt) + TL(60, y + 16.5, b, { a: "start", s: 18.5, v: 500, f: S, lh: 23 }); y += 12 + b.length * 23; } const h = Math.max(y + 14, 262);
  u = R(4, 4, 632, h - 8, FA.papir, 4, 2, "#c9bfa6") + R(4, 4, 632, 38, FA.natt, 4) + TX(28, 29.5, "ELVESUND KOMMUNE · FOLKEPANELET", { a: "start", s: 16.5, v: 700, f: "#fff", ls: 1 }) + TX(28, 72, o.over || "SAK " + n, { a: "start", s: 18, v: 800, f: FA.rod, ls: 2 }) + TL(28, 102, li, { a: "start", s: 25, v: 800, f: S, lh: 31 }) + v + klipp(`<rect x="430" y="62" width="184" height="${h - 90}" rx="6"/>`, R(430, 62, 184, h - 90, FA.himmel) + G(522, h - 28, 1, tegn)) + R(430, 62, 184, h - 90, "none", 6, 2, "#8c9aa5") + G(374, 63, .84, R(-46, -17, 92, 34, "none", 4, 3, FA.rod) + TX(0, 7.5, "VARA", { s: 21, v: 800, f: FA.rod, ls: 3 }), -7);
  return fig(640, h, u, { maks: 640, alt: `Sakspapir. ${o.over || "Sak " + n}: ${t} ${valg.length ? "Forslag: " + valg.join(". ") + "." : ""} Arket er stemplet «vara».` }); };
/* Stemmesedlene lagt i bunker */
const stemmer = (l, o = {}) => { const h = 58, H = l.length * h + 16; return fig(640, H, l.map(([n, x], i) => { const y = 10 + i * h; return R(4, y, 632, h - 8, i % 2 ? "#eef1f0" : FA.papir, 5, 1.4, "#cfd3cf") + TX(20, y + 31, n, { a: "start", s: 18.5, v: 700, f: S }) + Array.from({ length: x }, (_, k) => G(296 + k * 31, y + 25, 1, R(-11, -15, 22, 30, "#fffefa", 2, 1.6, FA.natt) + L("M-6 -7H6M-6 -1H6M-6 5H2", "#a8b3bd", 1.8), (k * 37) % 13 - 6)).join("") + TX(612, y + 33, String(x), { a: "end", s: 24, v: 800, f: FA.rod }); }).join(""), { maks: o.maks || 620, alt: "Stemmesedler i bunker: " + l.map(r => `${r[0]} ${r[1]}`).join(", ") + "." }); };
const stolper = (l, o = {}) => { const m = o.topptall || Math.max(...l.map(r => r[1])), v = o.venstre || 210, b = 640 - v - (o.hoyre || 84), h = o.rad || 40, t0 = o.topp ? 30 : 0; return fig(640, l.length * h + 6 + t0, (o.topp ? TX(v, 20, o.topp, { a: "start", s: 17.5, f: SVAK, v: 500 }) : "") + l.map(([n, x, f, t], i) => { const y = 4 + i * h + t0, w = Math.max(2, b * x / m); return TX(v - 12, y + h / 2 + 2, n, { a: "end", s: 18.5 }) + R(v, y, w, h - 12, f || FA.natt, 3) + TX(v + w + 9, y + h / 2 + 3, t || String(x).replace(".", ","), { a: "start", s: 19, v: 800 }); }).join(""), { maks: o.bredde || 620, alt: o.alt || "Stolpediagram: " + l.map(r => `${r[0]} ${r[3] || r[1]}`).join(", ") + "." }); };
const tidslinje = (l, o = {}) => { const W = 640, y = o.y || 100; return fig(W, o.h || 204, L(`M16 ${y}H${W - 16}`, FA.graa, 5) + l.map(([aar, t, x], i) => { const px = 20 + x * (W - 40), opp = i % 2 === 0, li = t.split("|"), a = px < 80 ? "start" : px > W - 80 ? "end" : "middle", tx = a === "start" ? px - 10 : a === "end" ? px + 10 : px; return L(`M${rd(px)} ${y}v${opp ? -18 : 18}`, FA.graa, 2) + C(px, y, 8.5, o.f || FA.rod, 2.4, "#fffdf8") + (opp ? TL(tx, y - 26 - (li.length - 1) * 20, li, { s: 17, v: 500, lh: 20, a }) + TX(tx, y - 28 - li.length * 20, aar, { s: 19, v: 800, a }) : TX(tx, y + 38, aar, { s: 19, v: 800, a }) + TL(tx, y + 59, li, { s: 17, v: 500, lh: 20, a })); }).join(""), { maks: o.maks || 620, alt: o.alt || "Tidslinje: " + l.map(r => `${r[0]} ${r[1].replace(/\|/g, " ")}`).join(", ") + "." }); };
/* Kort med overskrift og noen linjer: l = [[tittel, [linjer], farge], …] */
const kort = (l, o = {}) => { const n = o.n || l.length, b = (640 - (n - 1) * 12) / n, ant = Math.max(...l.map(k => k[1].length)), h = 52 + ant * 24 + 8, rader = Math.ceil(l.length / n); return fig(640, rader * (h + 12) - 10, l.map(([t, li, f], i) => { const x = (i % n) * (b + 12), y = Math.floor(i / n) * (h + 12) + 1; return R(x + 1, y, b - 2, h - 2, "#fffefa", 7, 2, f || FA.natt) + P(`M${rd(x + 1)} ${y + 36}V${y + 7}Q${rd(x + 1)} ${y} ${rd(x + 8)} ${y}H${rd(x + b - 8)}Q${rd(x + b - 1)} ${y} ${rd(x + b - 1)} ${y + 7}V${y + 36}Z`, f || FA.natt) + TX(x + b / 2, y + 25, t, { s: o.ts || 18.5, v: 800, f: "#fff" }) + TL(x + b / 2, y + 62, li, { s: o.s || 17.5, v: 500, f: S, lh: 24 }); }).join(""), { maks: o.maks || 640, alt: o.alt || l.map(k => `${k[0]}: ${k[1].join(" ")}`).join(". ") + "." }); };
/* Håndskrevet notat på linjert ark */
const notat = (l, o = {}) => { const li = l.flatMap(t => brytt(t, o.n || 52)), h = li.length * 33 + 34; return fig(640, h, R(4, 4, 632, h - 8, "#fdf9e8", 4, 1.8, "#cfc49c") + li.map((_, i) => L(`M14 ${45 + i * 33}H626`, "#cddbe4", 1.4)).join("") + L("M42 6V" + (h - 6), "#e3a79b", 1.4) + li.map((t, i) => TX(56, 38 + i * 33, t, { a: "start", s: 21, v: 400, k: 1, h: SERIF, f: FA.blekk })).join(""), { maks: o.maks || 600, alt: o.alt || "Håndskrevet: " + l.join(" ") }); };

/* Små bilder til sakspapirene. Står på y = 0, midt på x = 0, og er 184 brede */
const VANN = (y, h, f = "#5b8ea3") => R(-100, y, 200, h, f) + L(`M-90 ${y + 12}q8 -5 16 0t16 0M-20 ${y + 20}q8 -5 16 0t16 0M40 ${y + 11}q8 -5 16 0t16 0`, "#a9cad6", 2.4);
const FJELL = (f = "#8fa6b1", y = -30) => P(`M-100 ${y}L-62 ${y - 58}L-36 ${y - 30}L2 ${y - 82}L44 ${y - 26}L70 ${y - 50}L104 ${y}Z`, f) + P(`M2 ${y - 82}L-10 ${y - 65}L0 ${y - 68}L6 ${y - 62}L15 ${y - 65}Z M-62 ${y - 58}L-71 ${y - 44}L-61 ${y - 47}L-52 ${y - 46}Z`, "#fff");
const KIRKE = () => R(-46, -52, 78, 52, "#f7f5ee", 0, 2.2) + P("M-54 -50L-40 -84H26L40 -50Z", "#7c4a3f", 2.2) + R(26, -96, 32, 96, "#f7f5ee", 0, 2.2) + P("M22 -94L42 -142L62 -94Z", "#7c4a3f", 2.2) + L("M42 -142V-158M36 -152H48", S, 2.6) + P("M34 0V-24Q42 -36 50 -24V0Z", "#6b4a2f", 1.8) + [-34, -14, 6].map(x => P(`M${x} -16V-36Q${x + 6} -44 ${x + 12} -36V-16Z`, "#9fc0cf", 1.8)).join("") + R(36, -76, 12, 16, "#5b6a75", 6, 1.6);
const TEGN = {
  kirke: () => FJELL("#9fb3bd", -34) + R(-100, -40, 200, 40, "#8aa574") + G(-2, -14, 1, KIRKE()),
  krone: () => R(-100, -200, 200, 200, "#e7dcc3") + L("M-62 -46H62", FA.graa, 5) + [[-60, "1030"], [60, "2030"]].map(([x, t]) => C(x, -46, 9, FA.rod, 2.4, "#fff") + TX(x, -14, t, { s: 18, v: 800, f: S })).join("") + G(0, -78, 1, P("M-44 0L-52 -46L-24 -20L0 -58L24 -20L52 -46L44 0Z", FA.gul, 2.6, "#8a6420") + R(-44, -4, 88, 14, FA.gul, 2, 2.6, "#8a6420") + C(-52, -48, 5, FA.gul, 2, "#8a6420") + C(0, -61, 6, FA.gul, 2, "#8a6420") + C(52, -48, 5, FA.gul, 2, "#8a6420")),
  fjell: () => P("M-100 0V-40L-46 -120L-28 -104L6 -168L40 -100L56 -112L104 -30V0Z", "#7c8f9a") + P("M6 -168L-10 -138L2 -144L10 -132L24 -134Z", "#fff") + R(-100, -20, 200, 24, "#7f9a68") + L("M44 -98L88 -112", "#c0c7cc", 9) + L("M44 -98L88 -112", S, 2) + L("M52 -100V-84M70 -106V-92", S, 3) + L("M46 -108L88 -122", FA.rod, 3),
  kai: () => FJELL("#6f8797", -56) + VANN(-60, 70, "#3f6f86") + G(-20, -52, 1, P("M-46 -6H44L32 14H-34Z", "#c24b3d", 2.2) + R(-22, -28, 30, 22, "#f7f5ee", 0, 2.2) + R(-16, -23, 9, 9, "#9fc0cf", 0, 1.4) + L("M18 -6V-52M18 -48L-20 -30", S, 2.4)) + R(-100, -14, 200, 16, "#8a6a48", 0, 2) + L("M-60 -14V4M-10 -14V4M40 -14V4M80 -14V4", "#5a4028", 4) + G(66, -14, 1, C(0, -24, 13, "none", 7, "#f2efe6") + C(0, -24, 13, "none", 2, FA.rod)),
  basseng: () => R(-100, -220, 200, 160, "#dfe9ea") + P("M-100 0V-70H100V0Z", "#58a5bd") + [-34, 34].map(x => L(`M${x} 0V-70`, "#fff", 4, `stroke-dasharray="8 7"`)).join("") + L("M-86 -20q8 -5 16 0t16 0M-14 -36q8 -5 16 0t16 0M48 -16q8 -5 16 0t16 0", "#bfe0e9", 2.6) + R(-100, -76, 200, 10, "#f3efe2", 0, 2) + L("M56 -76V-112Q56 -120 64 -120M74 -76V-112Q74 -120 82 -120M56 -96H74M56 -86H74", FA.graa, 4) + C(-52, -124, 24, "#fff", 3) + L("M-52 -124V-140M-52 -124L-40 -118", S, 3),
  scene: () => R(-100, -220, 200, 220, "#5a2f3a") + R(-100, -26, 200, 26, "#a8764a", 0, 2) + P("M-46 -26L-20 -200H20L46 -26Z", "#f7e7b2", 0, S, `opacity=".55"`) + P("M-100 -220H-52Q-60 -120 -76 -26H-100ZM100 -220H52Q60 -120 76 -26H100Z", FA.rod, 2.4, "#5c1f1b") + L("M-84 -210Q-82 -110 -90 -30M84 -210Q82 -110 90 -30", "#8d2f28", 3) + G(-2, -40, 1, L("M0 14V-54", S, 4) + E(0, -62, 8, 12, "#59636c", 2) + L("M-16 14H16", S, 5)),
  robot: () => R(-100, -220, 200, 220, "#e9e1cf") + R(-90, -30, 180, 12, "#a8764a", 0, 2) + R(-34, -98, 68, 68, "#f4f6f7", 16, 2.6) + R(-24, -86, 48, 30, FA.natt, 9) + C(-10, -71, 4.6, "#8fe0d8") + C(10, -71, 4.6, "#8fe0d8") + L("M-7 -62Q0 -57 7 -62", "#8fe0d8", 2.4) + L("M-12 -44H12", FA.graa, 4) + G(64, -30, 1, R(-14, -46, 28, 46, "#c9a26b", 0, 2.4) + R(-9, -41, 18, 36, "#dfe9ea", 0, 1.4) + C(0, -26, 6, "#b98a5c") + P("M-8 -6Q0 -20 8 -6Z", "#8a6f9c")) + R(-84, -48, 22, 18, "#fff", 3, 2) + L("M-62 -43q8 3 0 9", S, 2),
  vindu: () => R(-100, -220, 200, 220, "#cfc3aa") + R(-70, -186, 140, 150, "#41586a", 4, 6, "#f3efe2") + L("M0 -186V-36M-70 -112H70", "#f3efe2", 6) + L("M-60 -176l16 34M-34 -178l18 38M18 -178l16 34M44 -176l16 34M-58 -98l14 30M-26 -100l14 30M14 -98l14 30M42 -96l16 34M-50 -60l8 16M30 -62l8 16", "#a9c1cf", 3) + R(-86, -34, 172, 10, "#f3efe2", 0, 2) + G(-36, -36, 1, R(-9, -26, 18, 26, "#f4ecd2", 2, 1.8) + P("M0 -46Q7 -36 0 -28Q-7 -36 0 -46Z", FA.gul, 1.4, "#a8641c")),
  tak: () => C(56, -150, 22, FA.gul) + L("M56 -184V-194M22 -150H12M90 -150H100M32 -174L25 -181M80 -174L87 -181M32 -126L25 -119", FA.gul, 4) + R(-100, -12, 200, 14, "#8aa574") + R(-74, -76, 148, 66, "#e8dcc6", 0, 2.4) + [-60, -30, 30, 60].map(x => R(x - 9, -52, 18, 20, "#9fc0cf", 0, 1.8)).join("") + R(-10, -44, 20, 34, "#6b4a2f", 0, 2) + P("M-88 -74L-62 -124H88L74 -74Z", "#7d868d", 2.4) + [0, 1, 2, 3].map(i => P(`M${-70 + i * 36} -80L${-56 + i * 36} -118H${-26 + i * 36}L${-38 + i * 36} -80Z`, FA.natt, 2, "#cfe0ea") + L(`M${-54 + i * 36} -80L${-41 + i * 36} -118M${-63 + i * 36} -99H${-32 + i * 36}`, "#7fa3bd", 1.6)).join(""),
  mobil: () => R(-100, -220, 200, 220, "#ece7da") + G(0, -8, 1, R(-44, -168, 88, 164, S, 12) + R(-38, -158, 76, 142, "#fff", 4) + C(-22, -142, 9, FA.graa) + L("M-8 -146H26M-8 -138H12", FA.graa, 4) + R(-30, -126, 60, 50, "#c9ced3", 3) + L("M-20 -84L-4 -106L8 -94L16 -102L26 -84Z", FA.graa, 3) + L("M-30 -64H30M-30 -54H22M-30 -44H28", "#b8bec4", 4) + G(-22, -28, 1, P("M0 8Q-12 -2 -6 -8Q-1 -10 0 -5Q1 -10 6 -8Q12 -2 0 8Z", FA.rod)) + TX(14, -22, "412", { s: 17, v: 800, f: S })),
  stol: () => R(-100, -220, 200, 220, "#e4dac4") + R(-100, -26, 200, 28, "#c9b48d") + G(0, -20, 1.5, P("M-24 0V-84Q-24 -92 -16 -92H16Q24 -92 24 -84V0", "none", 5, FA.rod) + R(-21, -88, 42, 30, FA.rod, 5, 2, "#6d241d") + R(-26, -40, 52, 11, FA.rod, 4, 2, "#6d241d") + L("M-24 -30V4M24 -30V4", "#6d241d", 5))
};
return { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, rd, mork, lys, klipp, fig, brytt, pil, bord, panelet, PANEL, PERM, STOL, sak, stemmer, stolper, tidslinje, kort, notat, TEGN, KIRKE, FJELL, VANN };
}
/*ORD*/
const ORD = {
  "absolutte rettigheter": "Rettigheter som ikke kan veies mot noe annet, som retten til å slippe tortur.",
  "agape": "Kristent ord for kjærlighet som gir uten å kreve noe tilbake.",
  "agnostiker": "En som mener at vi ikke vet, eller ikke kan vite, om det finnes en gud.",
  "allusjon": "En skjult henvisning til noe leseren forventes å kjenne, for eksempel en bibelfortelling.",
  "apokalypse": "Fortelling om verdens ende. Ordet betyr egentlig «avsløring».",
  "arrangert ekteskap": "Ekteskap der familien foreslår en partner, og der begge kan si nei.",
  "assimilering": "At en gruppe blir presset til å gi opp språk og kultur og bli lik flertallet.",
  "ateist": "En som ikke tror at det finnes noen gud.",
  "bakenforliggende årsak": "En årsak som har virket lenge før noe skjer.",
  "beskrivende": "Som sier hvordan noe er. Det motsatte av normativ.",
  "blasfemi": "Å håne eller krenke det som er hellig for noen. Har ikke vært forbudt i Norge siden 2015.",
  "bærekraft": "Å dekke behovene våre uten å ødelegge for dem som kommer etter.",
  "deepfake": "Bilde, lyd eller film laget med kunstig intelligens for å se ekte ut.",
  "diakoni": "Kirkens arbeid med å hjelpe mennesker som trenger det.",
  "dialog": "Samtale der målet er å forstå hverandre, og ikke å vinne.",
  "det ondes problem": "Spørsmålet om hvordan det kan finnes så mye vondt hvis Gud er god og allmektig.",
  "dogme": "En læresetning som regnes som grunnleggende i en religion.",
  "eksistensielle spørsmål": "Spørsmål om det å være menneske, som mening, frihet, skyld og død.",
  "ekstremisme": "Holdning som godtar vold eller tvang for å nå et mål.",
  "engasjert buddhisme": "Å bruke buddhismens tanker til å arbeide for fred og rettferdighet i samfunnet.",
  "erklæring": "Et felles løfte mellom land. Ikke bindende slik en konvensjon er.",
  "folkereligiøsitet": "Troen og skikkene slik folk lever dem til daglig, også når de ikke følger den offisielle læren.",
  "formell likhet": "At den samme regelen gjelder for alle.",
  "fornorsking": "Statens politikk for at samer, kvener og andre skulle gi opp språket og kulturen sin.",
  "forsoning": "Arbeidet med å leve sammen igjen etter en urett. Krever mer enn en unnskyldning.",
  "fri vilje": "Tanken om at vi kunne ha valgt noe annet enn det vi gjorde.",
  "fundamentalisme": "Å holde fast ved noe man mener er grunnleggende sannheter som ikke kan tolkes på nytt.",
  "funksjonell definisjon": "Sier hva religion gjør for mennesker, og ikke hva den går ut på.",
  "hellig": "Skilt ut fra det vanlige og behandlet etter egne regler.",
  "identitet": "Det som gjør at du er deg, både for deg selv og for andre.",
  "individualisert": "Om religion: at den enkelte setter sammen sin egen tro og sine egne skikker.",
  "inhabil": "For nær en sak til å være med på å avgjøre den.",
  "innenfra": "Sett fra noen som selv hører til.",
  "integrering": "At en gruppe blir med i samfunnet og kan beholde sitt eget.",
  "kjønnsidentitet": "Opplevelsen av hvilket kjønn man er.",
  "kjønnsroller": "Forventningene til hvordan kvinner og menn skal være.",
  "kolonialisme": "At et land tar makten over et annet område og folkene der.",
  "kommunikasjonsetikk": "Spørsmålet om hva vi skylder hverandre når vi snakker, skriver, deler og tier.",
  "kontrafaktisk spørsmål": "Et spørsmål om hva som ville ha skjedd hvis noe hadde vært annerledes.",
  "konvensjon": "Avtale mellom land. Er bindende for dem som har godtatt den.",
  "konventikkelplakaten": "Lov fra 1741 som forbød religiøse møter uten prestens tillatelse. Opphevet i 1842.",
  "konvertere": "Å gå over til en annen religion.",
  "krysspress": "Å bli dratt mellom ulike forventninger, for eksempel hjemme og blant venner.",
  "kulturkristen": "En som ikke nødvendigvis tror, men som kjenner seg hjemme i kristen kultur.",
  "lashon hara": "«Ond tunge». Jødisk uttrykk for å snakke nedsettende om noen, også når det er sant.",
  "livssynshumanisme": "Livssyn uten gud, bygget på menneskeverd, fornuft og medfølelse.",
  "livssynsnøytral": "Uten tegn fra noen religion eller noe livssyn.",
  "livssynsåpen": "Der alle kan bruke sine egne symboler og skikker.",
  "læstadianisme": "Kristen vekkelse i Nord-Norge, Sverige og Finland fra 1840-årene, særlig blant samer og kvener.",
  "materialisme": "Synet på at alt som finnes, består av materie.",
  "messiasfigur": "Person i en fortelling som ligner på en frelser og ofrer seg for andre.",
  "misjon": "Arbeid for å spre en religion.",
  "mystikk": "Å søke en direkte opplevelse av det guddommelige.",
  "nasjonale minoriteter": "Grupper med lang tilknytning til landet og særlig vern. I Norge: jøder, kvener/norskfinner, rom, romanifolket/tatere og skogfinner.",
  "nedkjølingseffekt": "At folk lar være å si noe lovlig fordi de har sett at det koster for mye.",
  "negativ sosial kontroll": "Press, overvåking eller trusler som skal få noen til å leve slik familien eller gruppen vil.",
  "normativ": "Som sier hvordan noe bør være. Det motsatte av beskrivende.",
  "ortodoksi": "Vekt på rett tro.",
  "ortopraksi": "Vekt på rett handling.",
  "premiss": "Noe et argument bygger på og tar for gitt.",
  "profan": "Hverdagslig. Det motsatte av hellig.",
  "reell likhet": "At alle har samme mulighet i praksis, også når det krever ulik behandling.",
  "reformasjonen": "Bruddet med paven på 1500-tallet. I Norge ble den innført av kongen i 1537.",
  "resonnement": "En rekke tanker der hvert ledd bygger på det forrige.",
  "satire": "Humor som vil avsløre eller kritisere noe.",
  "sekularisering": "At religion mister innflytelse over tid.",
  "sekularisme": "Synet på at staten ikke skal favorisere noen religion.",
  "sieidi": "Samisk ord for en stein eller et sted der folk har ofret.",
  "skam": "Følelsen av at det er noe galt med hvem du er. Skyld handler om hva du har gjort.",
  "skråplan": "Tankefeil: å påstå at ett lite skritt vil føre til en katastrofe, uten å vise hvorfor.",
  "spontant minnested": "Lys, blomster og hilsener som folk legger ned selv etter en ulykke eller et angrep.",
  "stråmann": "Tankefeil: å svare på noe den andre ikke har sagt.",
  "substansiell definisjon": "Sier hva religion er, for eksempel tro på guder eller noe overnaturlig.",
  "synkretisme": "At elementer fra ulike religioner blandes til noe nytt.",
  "tendens": "At en kilde trekker i en bestemt retning, for eksempel fordi avsenderen vil oppnå noe.",
  "teshuva": "Jødisk ord for å vende om: angre, be den man har såret om tilgivelse, og endre seg.",
  "toleransens paradoks": "Karl Poppers tanke om at et samfunn som tåler absolutt alt, kan miste toleransen.",
  "tvangsekteskap": "Ekteskap der minst én ikke har samtykket fritt. Forbudt i Norge.",
  "uenighetsfellesskap": "Mennesker med ulike meninger som må løse noe sammen.",
  "urfolk": "Folk som bodde i et område før staten fikk dagens grenser, og som har egen kultur og egne rettigheter.",
  "utenfra": "Sett fra noen som ikke hører til, for eksempel en forsker.",
  "utløsende årsak": "Hendelsen som får noe til å skje akkurat da.",
  "validering": "Å bekrefte følelsen til en person med demens uten å si noe som ikke er sant.",
  "vararepresentant": "En som er klar til å møte hvis en av de faste ikke kan.",
  "varsle": "Å si fra om noe kritikkverdig, for eksempel på en arbeidsplass.",
  "zakat": "Pliktig gave til dem som trenger det. En av de fem søylene i islam.",
  "økumenikk": "Arbeid for at de kristne kirkene skal komme nærmere hverandre."
};
bok("krle-10", { navn: "KRLE 10", under: "Vara", fag: ["krle"], trinn: 10, sett: ["krle-10"], tegn: ["tro"], v: V, forside: () => V().bord({ maks: 640 }),
  om: `Elvesund kommune har trukket lodd om tolv plasser i et folkepanel. Du ble nummer tretten. Det heter vara, og betyr at du skal kunne alt og gjøre ingenting.

Du får alle sakspapirene: en kirke ingen går i, en utsiktsrampe på et hellig fjell, en svømmetime bare for kvinner, en robot som blir tatt for å være en død søster. Du stemmer i skriveboka di, én gang før hver sak og én gang etter.

På veien får du det du trenger fra faget: begrepene, historien, urfolk og livssyn, etikken og filosofien, kildene, og måten å være uenig på uten å ødelegge noe. Til slutt øver du på muntlig eksamen.

*Du trenger ikke møte. Skriver sekretæren.*`,
  bruk: `Boka følger elleve møter gjennom skoleåret 2026–27. Hvert kapittel begynner med et brev og en sak. Du stemmer før du har lest kapitlet, og en gang til når du er ferdig. Skriv datoen ved begge stemmene. Det er lov å skifte mening, og det er lov å la være.

- **Dette er diktet opp:** Elvesund kommune og alle som bor der, folkepanelet, Kråkvåg kirke, fjellet Bassevárri og selskapet Varden Opplevelser, båten «Havdis» og de tre om bord, sketsjen «Bussen til paradis», roboten Embla, tilbudene på solceller og kontoen «Elvesund usensurert».
- **Dette er ekte:** religionene og livssynene, historien, lovene, filosofene, forbildene og tallene med kilde og årstall. Tall og lover endrer seg. Boka ble ferdig i desember 2026, så sjekk om det har skjedd noe siden.
- **Alle snakker bare for seg selv.** Når Harpreet Singh forteller hva han mener, vet du noe om Harpreet Singh. Andre sikher kan mene noe annet.
- **Du trenger ikke si hva du tror.** Ingen oppgaver krever det. Spør en oppgave hva *du* mener, bestemmer du selv hvor mye du vil ta med.
- **Skriv i skrivebok.** Mange spørsmål har flere gode svar. Da gir fasiten et eksempel, og ditt svar kan være like godt eller bedre.
- **Noen sider er alvorlige.** Kapittel 3 handler blant annet om overgrep mot minoriteter, kapittel 4 om død og sorg, kapittel 5 om press og tvang, kapittel 8 om tunge tanker og kapittel 10 om hets. Trenger du noen å snakke med, er Alarmtelefonen for barn og unge på 116 111 og Mental Helse på 116 123 åpne hele døgnet.

De viktigste fagordene er forklart i ordlista bakerst.`,
  ord: ORD }, () => { const v = V(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, pil, mork, lys, klipp, brytt, sak, stemmer, stolper, tidslinje, kort, notat, TEGN, KIRKE } = v;
const M = "#fffefa";
// Den samme bygningen tre ganger, med nytt tegn over døra
const lane = () => fig(640, 250, [["1743", "Kirke", "for franske flyktninger", "kristendom"], ["1897", "Synagoge", "for østeuropeiske jøder", "jodedom"], ["1976", "Moské", "for bangladeshiske familier", "islam"]].map(([aar, n, hv, s], i) => { const x = 107 + i * 213; return R(x - 92, 60, 184, 118, "#b98a6a", 0, 2.4, "#5c3b28") + P(`M${x - 98} 62L${x} 24L${x + 98} 62Z`, "#a2714f", 2.4, "#5c3b28") + [-70, -36, 14, 48].map(d => R(x + d, 76, 22, 34, "#dfe9ea", 0, 2, "#5c3b28")).join("") + R(x - 13, 128, 26, 50, "#4d5f3c", 0, 2, "#5c3b28") + [-70, -40, 24, 50].map(d => R(x + d, 126, 20, 32, "#dfe9ea", 0, 2, "#5c3b28")).join("") + C(x, 48, 10, "#f6ecd2", 1.8, "#5c3b28") + L(`M${x} 48l5 5`, "#5c3b28", 1.8) + TX(x, 204, aar, { s: 21, v: 800, f: FA.rod }) + TX(x, 226, n, { s: 18.5, v: 800 }) + TX(x, 246, hv, { s: 16.5, v: 500, f: SVAK }) + (i < 2 ? pil(x + 96, 150, x + 118, 150, FA.rod, 4) : ""); }).join(""), { maks: 620, alt: "Den samme mursteinsbygningen tegnet tre ganger. 1743: kirke for franske flyktninger. 1897: synagoge for østeuropeiske jøder. 1976: moské for bangladeshiske familier. Soluret i gavlen er det samme hele tiden." });
// To spørsmål som ikke er det samme: tro og stat
const rutenett = () => { const f = (x, y, n, t, fa) => R(x, y, 222, 104, lys(fa, .78), 6, 2, fa) + TX(x + 111, y + 32, n, { s: 19, v: 800, f: S }) + TL(x + 111, y + 58, t, { s: 17, v: 500, f: S, lh: 22 }); return fig(640, 300, TX(306, 22, "Tror på en gud", { s: 18.5, v: 800 }) + TX(536, 22, "Tror ikke på en gud", { s: 18.5, v: 800 }) + TL(92, 74, ["Staten skal", "ikke favorisere", "noen tro"], { s: 18, v: 700, lh: 23 }) + TL(92, 190, ["Staten bør", "støtte én", "religion"], { s: 18, v: 700, lh: 23 }) + f(194, 36, "Harpreet", ["Ber hver morgen. Vil at", "staten holder seg unna."], FA.fjord) + f(424, 36, "Terje", ["Ateist. Vil det samme", "som Harpreet."], FA.natt) + f(194, 152, "Johannes", ["Kristen. Vil at staten", "tar vare på kirken."], FA.rod) + f(424, 152, "Wenche", ["Tror ikke, men mener", "kirken er kulturen vår."], FA.gul) + L("M194 276H646", SVAK, 0) + TX(420, 288, "Sekularist: øverste rad. Ateist: høyre spalte.", { s: 17, v: 600, f: SVAK }), { maks: 620, alt: "Rutenett med to spørsmål. Harpreet tror på Gud og vil ha en nøytral stat. Terje er ateist og vil ha en nøytral stat. Johannes er kristen og vil at staten tar vare på kirken. Wenche tror ikke, men mener at kirken er kulturen vår. Sekularist handler om radene, ateist om spaltene." }); };
// Hvor kristne bor: 1910, 2010, 2020
const flytt = () => { const b = (y, aar, l) => { let x = 82, u = TX(66, y + 28, aar, { a: "end", s: 19, v: 800 }); for (const [n, a, f] of l) { const w = a * 5.4; u += R(x, y, w, 42, f, 0, 1.4, "#fff") + TX(x + w / 2, y + 27, a + " %", { s: 18, v: 800, f: "#fff" }); x += w; } return u; }; const t = [["Europa", FA.natt], ["Afrika sør for Sahara", FA.rod], ["Resten av verden", FA.graa]]; return fig(640, 206, t.map(([n, f], i) => R([82, 186, 412][i], 6, 18, 18, f, 3) + TX([106, 210, 436][i], 21, n, { a: "start", s: 17.5, v: 600 })).join("") + b(38, "1910", [["", 66, FA.natt], ["", 1, FA.rod], ["", 33, FA.graa]].filter(a => a[1] > 2)) + b(94, "2010", [["", 26, FA.natt], ["", 25, FA.rod], ["", 49, FA.graa]]) + b(150, "2020", [["", 22, FA.natt], ["", 31, FA.rod], ["", 47, FA.graa]]), { maks: 620, alt: "Hvor verdens kristne bodde. 1910: 66 prosent i Europa. 2010: 26 prosent i Europa og 25 prosent i Afrika sør for Sahara. 2020: 22 prosent i Europa og 31 prosent i Afrika sør for Sahara." }); };
return [
/* ============================== 1 ============================== */
{ navn: "Ord som holder", f: sak(1, "Hva skal vi gjøre med Kråkvåg kirke?", ["Gjøre den om til klatrehall", "Gjøre den om til et felles seremonirom", "La den stå som den er"], TEGN.kirke()),
  laer: ["å bruke fagord presist, og å drøfte hva de betyr", "å forklare hva som kan gjøre et sted hellig, og hvordan det kan slutte å være det", "å sammenligne tradisjoner på samme punkt", "å gjøre rede for hvor i verden folk tror hva, og hvordan kartet har endret seg"],
  inn: [
    { les: "Brev, torsdag 20. august", av: "Fra Birger Solli, sekretær for folkepanelet. Til vara, plass 13", tekst: `Hei.

    Du er trukket ut til folkepanelet i Elvesund. Nesten. Panelet har tolv plasser, og du ble nummer tretten. Det heter **vararepresentant**. Det betyr at du skal kunne alt og gjøre ingenting.

    Bakgrunnen er denne: Kommunestyret har noen saker de ikke blir ferdige med. De handler om tro, livssyn og hva som er rett. Politikerne har merket at de er uenige om dem på kryss og tvers av partiene, og det er de ikke vant til. Derfor har de trukket lodd blant alle innbyggere fra tiende klasse og oppover. De tolv skal få god tid, gode papirer og kaffe.

    Du får de samme papirene som de andre. Jeg foreslår at du stemmer i skriveboka di før hvert møte, og en gang til når du har lest ferdig. Ingen samler inn svarene.

    Første møte er torsdag 27. august klokka 18.00 på kommunehuset. Du trenger ikke møte.` },
    { f: v.panelet(), t: "De tolv faste. Hva de tror på, står ikke på skiltene. «Det spurte ingen om», skriver Birger." },
    `Kråkvåg er en bygd ytterst i kommunen. Det bor 61 mennesker der. Kirken er fra 1888 og har plass til 180. Den siste søndagen i mai satt det fire i benkene, medregnet organisten.

    Kirken er ikke kommunens. Den tilhører soknet, altså menigheten på stedet, og skal den selges, må Kirkerådet si ja. Men soknet har spurt kommunen om råd, og kommunen har spurt panelet. Klatreklubben vil gjerne ha huset, for det er høyt under taket. Andre vil gjøre det om til et rom der alle kan holde vielser, gravferder og bønn. Den islamske foreningen i Elvesund har 94 medlemmer og leier et klasserom på fredager. Humanistene leier det samme på lørdager.`,
    { gjor: "Skriv **Sak 1, før** i skriveboka. Sett opp hva du stemmer, og én setning om hvorfor. Skriv også ett spørsmål du ville ha stilt før du bestemte deg.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Hva gjør et hus hellig?", km: "KM14616 KM14612", inn: [
    `«Det er jo et hellig hus», sa Wenche Lund. Hun driver butikken i sentrum og går i kirken hver julaften.

    «Det er planker», sa Terje Krogh. «Jeg har byttet rørene der. Det er helt vanlige planker.»

    Begge hadde rett, og derfor kom de ikke videre. De brukte ordet *hellig* på hver sin måte. Terje så etter noe i plankene. Wenche snakket om hva huset *betyr*.

    ### Hellig betyr skilt ut
    Sosiologen **Émile Durkheim** (1858–1917) la merke til at religioner deler verden i to. Noe er **hellig**: Det er skilt ut fra det vanlige og har egne regler. Resten er **profant**, altså hverdagslig. Du tar av deg på hodet eller setter noe på det, du senker stemmen, du vasker hendene. Reglene er ulike, men *at* det er regler, går igjen.

    Slik kan ordet brukes av alle, også av den som ikke tror. Å si «dette stedet er hellig *for dem*» er en faglig beskrivelse. Å si «dette stedet *er* hellig» er en trosbekjennelse. Den første setningen er sett **utenfra**, den andre **innenfra**. Begge er lov. Det er bare greit å vite hvilken av dem du nettopp sa.

    ### Tre veier inn
    Et sted kan bli hellig på flere måter:

    - **Noen har gjort noe.** En kirke blir *vigslet*, altså innviet i en gudstjeneste. I et hindutempel blir guden bedt om å ta bolig i gudebildet.
    - **Noe har hendt der.** Tenk på fødselskirken i Betlehem, elva Ganges eller treet i Bodh Gaya, der Buddha ifølge tradisjonen våknet.
    - **Noen har brukt det lenge.** Der generasjoner har bedt, giftet seg og fulgt sine døde, blir stedet ladet, også for mange som ikke tror.`,
    { tenk: "Hvilken av de tre veiene passer på Kråkvåg kirke? Passer mer enn én?", svar: "Den første passer: Kirken ble vigslet da den var ny. Den tredje passer også: Folk er døpt og begravet der siden 1888. Den andre passer dårlig, så langt vi vet." },
    `### Og hvordan kommer man ut igjen?
    Her er tradisjonene uenige, og det er dette saken i Kråkvåg egentlig handler om.

    I **Den katolske kirke** kan biskopen bestemme at en kirke ikke lenger skal være kirke. Kirkeretten sier at den da kan få «profan, men ikke usømmelig» bruk. Et bibliotek går an. En nattklubb gjør det neppe.

    I **jødedommen** er det rullen med Toraen som er helligst, ikke huset. Den gamle samlingen Misjna, fra omkring år 200, sier at man kan selge en synagoge og kjøpe noe helligere for pengene, for eksempel en Tora-rull. Motsatt vei går det ikke. Hellighet kan økes, men ikke senkes.

    I **islam** er det vanlig å si at man kan be hvor som helst der det er rent. Likevel mener mange muslimer at et hus som er gitt bort for alltid til å være moské, fortsetter å være det, også om det står tomt.

    I **Den norske kirke** vigsles kirkene, men mange prester vil si at det er menigheten som er kirken, og at huset er et hus. Så enkelt er det ikke når det er *ditt* hus. Folk som ikke har vært innom på tjue år, kan bli svært lei seg når kirken stenger.`,
    { f: lane(), t: "Hjørnet av Brick Lane i London. Soluret i gavlen er fra 1743 og har innskriften «Umbra sumus»: Vi er skygger. *Kilde: Historic England.*" },
    `Huset i London har hatt minst tre menigheter, og hver gang flyttet det inn noen som selv nettopp hadde flyttet. Andre steder har byttet vært hardere. **Hagia Sofia** i Istanbul ble bygd som kirke og sto ferdig i 537. Den ble moské da osmanene erobret byen i 1453, museum i 1934 og moské igjen i 2020. For noen var det siste en gjenreising. For andre var det et tap. Når et hellig hus skifter eier, spør derfor alltid: Ble det *gitt*, *solgt* eller *tatt*?

    I Maastricht i Nederland er en kirke fra 1294 blitt bokhandel. Der alteret var, kan du kjøpe kaffe. Mange mener at det er en av de vakreste bokhandlene i verden. Noen synes fortsatt det er litt rart å sitte der med en kanelbolle.`,
    { regel: "**Hellig** er det som er skilt ut fra det vanlige og har egne regler. Skriv *hellig for* og si hvem. Da kan du beskrive det uten å måtte være enig, og uten å gjøre narr av det.", navn: "Slik bruker du ordet" },
    { feil: "«Steder er enten hellige eller ikke hellige.»", rett: "Det samme fjellet, huset eller treet kan være hellig for noen, vakkert for andre og i veien for en tredje. Hellighet er et forhold mellom mennesker og et sted. Derfor holder det ikke å undersøke plankene." }
  ], oppg: [
    { grad: 1, sp: "Hva er motsetningen til *hellig* i religionsfaget, og hva betyr ordet?", svar: "Profan. Det betyr hverdagslig, altså noe som ikke er skilt ut med egne regler." },
    { grad: 2, sp: "Nevn tre måter et sted kan bli hellig på, og finn ett eksempel til hver.", svar: "For eksempel: Noen gjør noe (en kirke blir vigslet). Noe har hendt der (treet i Bodh Gaya). Noen har brukt det lenge (en gravplass der slekten har ligget i flere hundre år)." },
    { grad: 3, sp: "Hvilke av setningene er sett innenfra, og hvilke utenfra? a) «Ganges er en gudinne.» b) «Mange hinduer regner Ganges som en gudinne.» c) «Dette er Guds hus.» d) «Kirken ble vigslet i 1888.»", svar: "a) Innenfra. b) Utenfra. c) Innenfra. d) Utenfra: Det er en opplysning som kan sjekkes, også av en som ikke tror." },
    { grad: 4, sp: "«Hellighet kan økes, men ikke senkes.» Hva ville en slik regel bety hvis den gjaldt for Kråkvåg kirke? Hvilke av de tre forslagene ville den stanse?", svar: "Den ville stanse klatrehallen, for da går huset fra gudstjeneste til trening. Et felles seremonirom er mer usikkert: Noen vil mene at det er å gå ned, fordi rommet ikke lenger er bare for gudstjeneste, andre at det fortsatt er bønn der. Å la den stå er i tråd med regelen. Regelen er jødisk og gjelder ikke for en luthersk kirke, men den viser hvordan man kan tenke." },
    { grad: 5, sp: "Kan et sted være hellig for en som ikke tror på noen gud? Skriv et avsnitt der du bruker ordene *hellig*, *profan* og ett eksempel du selv velger, for eksempel en krigsgrav, en fotballstadion eller et barnerom som står urørt.", svar: "For eksempel: «Ja, hvis hellig betyr skilt ut med egne regler. På en krigsgrav løper man ikke og hører ikke på musikk, også om man ikke tror på noe liv etter døden. Stedet er ikke profant som parkeringsplassen utenfor. Den som er religiøs, kan svare at det mangler noe viktig, nemlig Gud, og at vi heller bør kalle det *verdig*. Da er vi uenige om ordet, men kanskje ikke om hvordan man skal oppføre seg der.»" }
  ] },

  { navn: "Ord som blir blandet", ferd: ["kr10-begreper"], antall: [2, 2, 1, 1, 2], inn: [
    `«Vi bor i et ateistisk land», sa Terje. «La klubben få henge i taket.»

    «Da må jeg være en ateist med turban», sa Harpreet Singh.

    Terje mente ikke det han sa. Han mente at religionen har mindre å si enn før. Det finnes et eget ord for det, og hadde han brukt det, ville Harpreet ha vært enig med ham.

    ### Fire ord om å tro mindre
    **Sekularisering** er en *prosess*: Religionen mister innflytelse. Det kan skje i **samfunnet**, for eksempel når kirken ikke lenger styrer skolen. Det kan skje i **organisasjoner**, for eksempel når et kristent sykehus blir et vanlig sykehus. Og det kan skje hos **enkeltmennesker**, for eksempel når noen slutter å be. De tre følger ikke alltid hverandre.

    **Sekulær** betyr ikke-religiøs. Det brukes om ting, steder og mennesker.

    **Sekularisme** er et *syn*: Staten skal ikke bygge på eller favorisere én religion. Man kan være dypt troende og sekularist. Mange er det nettopp fordi de vil ha troen sin i fred for staten.

    **Ateist** er en som ikke tror at det finnes noen gud. **Agnostiker** er en som mener at vi ikke vet det, eller ikke kan vite det. Det første ordet handler om *tro*, det andre om *kunnskap*, og derfor finnes det folk som er begge deler.`,
    { f: rutenett(), t: "To spørsmål og fire svar. Den som bare har ordet «ateist», ser bare halve bordet." },
    { tenk: "Terje og Harpreet stemmer ofte likt når saken gjelder staten. Hvorfor er de likevel ikke enige om religion?", svar: "De er enige om hva *staten* skal gjøre: ikke favorisere noen. De er uenige om det finnes en gud. Det er to ulike spørsmål, og man kan godt svare likt på det ene og ulikt på det andre." },
    `### Hva med Norge?
    I 1994 var 85 prosent av innbyggerne medlemmer i Den norske kirke. I 2016 var det 72 prosent, og i 2025 var det 61. *Kilde: Statistisk sentralbyrå.* Siden 2017 er kirken ikke lenger en del av staten. Begge deler er sekularisering, den første hos enkeltmennesker og den andre i samfunnet.

    Men bildet er ikke enkelt. Det er langt flere som går i moskeen eller i katolsk messe i dag enn for femti år siden. Religionen forsvinner ikke. Den flytter på seg, og den blir mer noe man *velger*.

    ### Rett tro eller rett handling
    I noen tradisjoner er spørsmålet «Hva tror du?» det første man stiller. Det heter **ortodoksi**, rett tro. I andre er spørsmålet «Hva gjør du?» viktigere. Det heter **ortopraksi**, rett praksis. Mange kristne kirker har en trosbekjennelse som sier hva man skal mene. I jødedommen og hinduismen er det ofte viktigere hva du gjør på en sabbat eller foran et husalter. De fleste religioner har begge deler. Ordene er til for å vise hvor *tyngden* ligger.

    Pass på at ortodoksi som fagord ikke blir blandet med *ortodokse jøder* eller *Den ortodokse kirke*. Der er ordet blitt et navn.

    ### Ord med ladning
    **Fundamentalisme** er å holde fast ved noen grunnleggende sannheter som ikke skal tolkes på nytt, ofte ut fra en hellig tekst. **Ekstremisme** er å godta vold eller tvang for å nå et mål, religiøst eller politisk. De fleste fundamentalister er helt fredelige, og mange ekstremister er ikke religiøse. Blander du de to, har du gjort naboen din til terrorist på grunn av bordbønnen hans.

    ### To par fra kirkelivet
    **Misjon** er å spre troen. **Diakoni** er å hjelpe folk som trenger det, uten å kreve at de tror. **Økumenikk** er at kristne kirker samarbeider på tvers. **Synkretisme** er at elementer fra ulike religioner smelter sammen til noe nytt.

    Tre ord til dukker opp i oppgavene. Et **dogme** er en lære som et trossamfunn regner som fast og bindende. **Mystikk** er å søke en direkte opplevelse av det guddommelige. Å **konvertere** er å gå over fra én religion til en annen.`,
    { tab: [["Ordet", "Svarer på", "Ikke bland med"], ["Sekularisering", "Hva skjer?", "Sekularisme"], ["Sekularisme", "Hva bør staten gjøre?", "Ateisme"], ["Ateist", "Hva tror du?", "Agnostiker"], ["Ortopraksi", "Hva gjør du?", "Ortodoksi"], ["Fundamentalisme", "Kan sannheten tolkes?", "Ekstremisme"], ["Økumenikk", "Hvem samarbeider?", "Synkretisme"]], t: "Seks ord som kan endre hva setningen din sier" },
    `### Når definisjonen koster penger
    Du kjenner de to måtene å definere religion på. En **substansiell** definisjon ser på innholdet: Tror de på en gud eller noe overnaturlig? En **funksjonell** definisjon ser på hva religionen gjør: Gir den mening, fellesskap og regler?

    Det høres ut som noe bare lærere er opptatt av. Men i Norge får tros- og livssynssamfunn penger fra staten, og da må noen bestemme hva som regnes med. Loven fra 2020 sier *tros- og livssynssamfunn*, så humanistene er med, selv om de ikke tror på noen gud. Samfunnet må være ordentlig organisert, og fra 2026 må det ha minst 100 medlemmer. En fotballklubb med åtte tusen medlemmer, sanger, hvite og røde drakter og årlig lidelse får ingenting.`,
    { eks: "Rett opp denne setningen fra Elvesund Blad: «Det sekulariserte partiet mener at muslimer ikke bør ha bønnerom, siden Norge er ateistisk.»", los: ["**Sekularisert** er noe som *er blitt* mindre religiøst. Partiet har et *syn*: det er *sekularistisk*.", "**Ateistisk** passer ikke på et land der flertallet er medlem av et trossamfunn. *Sekulær stat* er nærmere, for staten har ingen offisiell religion lenger.", "**Slutningen holder ikke:** En sekularist vil at staten ikke skal favorisere noen. Det er noe annet enn å si nei til bønnerom.", "**Rettet:** «Partiet er sekularistisk og mener at det offentlige ikke bør betale for bønnerom til noen religion.»"] }
  ], oppg: [
    { grad: 3, sp: "Sett inn riktig ord: *sekularisering, sekularisme, agnostiker, diakoni*. a) Kirkens suppekjøkken er et eksempel på … b) «Jeg vet ikke, og jeg tror ikke noen kan vite det», sier en … c) At færre blir døpt, er et tegn på … d) Kravet om at staten skal være nøytral, heter …", svar: "a) diakoni b) agnostiker c) sekularisering d) sekularisme" },
    { grad: 4, sp: "«Norge er mindre religiøst enn før.» Finn ett tegn som støtter påstanden, og ett som gjør den mer usikker. Hvilke av de tre nivåene, samfunn, organisasjon og enkeltmennesker, handler hvert tegn om?", svar: "For eksempel: Andelen medlemmer i Den norske kirke gikk fra 85 prosent i 1994 til 61 i 2025 (enkeltmennesker), og kirken ble skilt fra staten i 2017 (samfunn). Men andre tros- og livssynssamfunn vokser, og mange som ikke er medlemmer noe sted, kan ha en tro. Da ser det mer ut som at religionen endrer form." }
  ] },

  { navn: "Sammenlign på samme punkt", ferd: ["kr10-sammenligne"], antall: [2, 1, 1, 1, 2], km: "KM14612 KM14616", inn: [
    `Panelet ville vite om ett rom kunne brukes av alle. Kari Falch, som er lærer, ba dem lage en liste over hva hver gruppe trenger. Etter ti minutter så den slik ut:`,
    { f: notat(["Kristne: alter, orgel, salmer om sommeren.", "Muslimer: Ber fem ganger om dagen.", "Humanister: ikke gud.", "Sikher: turban??"]), t: "Første forsøk. Harpreet har skrevet spørsmålstegnene på siste linje." },
    `Det er ingen sammenligning. Det er fire ting som står under hverandre. Den ene sier noe om møbler, den andre om tid, den tredje om tro og den fjerde om klær. Skal du sammenligne, må du velge **ett punkt** og spørre alle om det samme.

    «Hva må være i rommet?» spurte Kari, og de begynte på nytt.`,
    { tab: [["", "Midtpunkt", "Slik er man der", "Leder"], ["Kirke", "Alteret", "Sitter på benker, ofte", "Prest eller pastor"], ["Moské", "Retningen mot Mekka", "Uten sko, på teppet", "Imam"], ["Synagoge", "Skapet med Tora-rullene", "Mange dekker hodet", "Rabbiner, forsanger"], ["Gurdwara", "Boka Guru Granth Sahib", "Uten sko, dekket hode, på gulvet", "Granthi"]], t: "Fire gudshus, tre spørsmål. Nå går det an å lese både bortover og nedover." },
    { rad: [{ f: F.bilde("synagoge", { navn: ["skap", "lys", "bima"], anim: false }), t: "I synagogen peker alt mot skapet med Tora-rullene." }, { f: F.bilde("gurdwara", { navn: ["bok", "gulv"], anim: false }), t: "I en gurdwara ligger boka høyest, og alle sitter lavere." }] },
    `Les tabellen nedover, og du ser noe du ikke ser når du leser om én religion om gangen: Alle fire har et punkt som rommet samler seg om. I tre av dem er det *ord*: en retning man ber i, en rull, en bok. I kirken er det et bord. Det sier noe om hva som skjer der. En **sammenligning** er ferdig først når du har sagt *hva den viser*.

    ### Tre feller
    **Falske likheter.** Samme ord, ulikt innhold. Kristne og muslimer snakker begge om Jesus, men for kristne er han Guds sønn, og for muslimer er han en profet. Hinduer og buddhister snakker begge om gjenfødsel. I hinduismen er det gjerne et selv, *atman*, som går videre. I buddhismen er det ikke noe fast selv som kan gå noe sted.

    **For store grupper.** Forskjellene *innenfor* en religion kan være større enn forskjellene mellom to. En liberal jøde og en liberal lutheraner kan være enige om kvinnelige ledere, mens to kristne i samme gate er rykende uenige. Skriv *Den katolske kirke*, *sunniislam* eller *reformjødedommen* når det er det du mener.

    **Skjult dommer.** «Buddhismen er mer fredelig enn andre religioner.» Det ser ut som en sammenligning, men det er en karakterutskrift. Og den stemmer dårlig: Alle de store religionene har både fredsstiftere og folk som har brukt troen til vold. Målet er å forstå, ikke å kåre en vinner.`,
    { eks: "Skriv en god sammenligning av en kirke og en moské.", los: ["**Velg punkt:** Hvordan rommet er møblert, og hva det sier om det som skjer der.", "**Likhet:** «Både kirken og moskeen er bygd rundt en retning. Mange gamle kirker vender mot øst, mens moskeen vender mot Mekka.»", "**Forskjell:** «I de fleste norske kirker sitter folk på benker. I moskeen er gulvet derimot åpent, fordi man står, bøyer seg og kneler tett sammen i bønnen.»", "**Hva viser det?** «Begge husene hjelper folk å samle seg om noe felles, men kroppen brukes mer i moskeens bønn. Derfor kan ikke det samme rommet uten videre møbleres for begge.»"] },
    { regel: "**Punkt, likhet, forskjell, hva det viser.** Bind det sammen med ord som *både … og*, *derimot*, *mens* og *i motsetning til*. Mangler det siste leddet, har du laget en liste.", navn: "Oppskrift på en sammenligning" },
    `Listen til Kari ble ferdig klokka 20.40. Den viste at muslimene trenger åpent gulv og et sted å vaske seg, humanistene stoler og et mikrofonanlegg, katolikkene et alter, og at alle uten unntak trenger parkeringsplass og toalett.

    «Dette er den mest religiøse setningen vi har skrevet i kveld», sa Mahnaz Rahimi. «Alle trenger toalett.»`
  ], oppg: [
    { grad: 3, sp: "Hvorfor er dette ingen sammenligning: «Jøder har hviledag på lørdag, mens buddhister mediterer»? Skriv den om til en som virker.", svar: "Den bruker to ulike punkter, en dag og en handling. For eksempel: «Mange jøder holder sabbat fra fredag kveld til lørdag kveld hver uke. Buddhister har ingen fast ukentlig hviledag, men mange går i tempelet på månedens fullmånedag.» Nå handler begge deler om hvilke dager som er spesielle." },
    { grad: 5, sp: "Velg to tradisjoner og ett punkt fra listen: *hvem kan lede, hva man gjør når noen dør, hva maten betyr*. Skriv en sammenligning på 80–120 ord etter oppskriften. Vis minst én forskjell innenfor den ene tradisjonen.", svar: "For eksempel, om hvem som kan lede: «Både i kristendommen og i jødedommen er det uenighet om kvinner kan lede gudstjenesten. Den katolske kirke lar bare menn bli prester, mens Den norske kirke har hatt kvinnelige prester siden 1961. I ortodoks jødedom er rabbineren vanligvis en mann. I reformjødedommen kan derimot kvinner være rabbinere. Uenigheten går altså tvers gjennom begge religionene og ikke mellom dem. Det viser at det ofte er synet på de gamle tekstene, om de kan leses på nytt, som skiller, mer enn hvilken religion man hører til.» Sjekk at ditt svar har punkt, likhet, forskjell og en setning om hva det viser." }
  ] },

  { navn: "Kartet har flyttet på seg", km: "KM14612", inn: [
    `Grace Otieno er sykepleier og oppvokst i Kisumu i Kenya. Da Wenche spurte når misjonærene kom dit, svarte hun: «Lenge før jeg ble født. Nå er det vi som sender folk til dere.»

    Hun spøkte bare halvveis. I 1910 bodde 66 av 100 kristne i Europa. I 2020 bodde 22 av 100 der. Den største gruppen bor nå i Afrika sør for Sahara, med omtrent 700 millioner kristne.`,
    { f: flytt(), t: "Hvor i verden kristne bor. *Kilde: Pew Research Center.*" },
    `Det er ikke først og fremst fordi europeerne ble færre. Befolkningen i Afrika har vokst raskt, og mange er blitt kristne, både gjennom misjon og gjennom egne kirker som afrikanere startet selv. Samtidig har europeere sluttet å regne seg som kristne. Når noen sier «kristne land», tenker mange på Norge. Statistisk sett burde de heller tenke på Kongo, Nigeria og Brasil.

    ### Fire ting folk ofte tar feil av
    - **De fleste muslimer er ikke arabere.** Omtrent seks av ti bor i Asia og på øyene i Stillehavet. Indonesia var landet med flest muslimer i 2020.
    - **De fleste hinduer bor i India**, omtrent 95 av 100. Men India har også en av verdens største muslimske befolkninger.
    - **Buddhismen oppsto i India**, men er i dag størst i Øst- og Sørøst-Asia.
    - **«Uten religion» er en stor gruppe.** I 2020 var det omkring 24 av 100, og en stor del av dem bor i Kina. Mange i gruppen tror likevel på noe, for eksempel forfedre eller en høyere makt.`,
    { f: F.kart("verden", { farg: { CD: "bla", NG: "gul", BR: "bla", US: "bla", MX: "bla", PH: "bla", KE: "bla", ID: "gronn", PK: "gronn", BD: "gronn", EG: "gronn", TR: "gronn", IR: "gronn", IN: "oransje", NP: "oransje", TH: "rosa", MM: "rosa", KH: "rosa", LK: "rosa", CN: "turkis", CZ: "turkis" }, alt: "Verdenskart der noen land er farget etter største gruppe. Kristne: Kongo, Kenya, Brasil, USA, Mexico og Filippinene. Muslimer: Indonesia, Pakistan, Bangladesh, Egypt, Tyrkia og Iran. Hinduer: India og Nepal. Buddhister: Thailand, Myanmar, Kambodsja og Sri Lanka. Uten religion: Kina og Tsjekkia. Nigeria har en egen farge fordi det bor svært mange av både kristne og muslimer." }), t: "Noen land etter største gruppe: kristne (blått), muslimer (grønt), hinduer (oransje), buddhister (rosa) og uten religion (turkis). I Nigeria (gult) bor det svært mange av både kristne og muslimer.", stor: true },
    `Et slikt kart lyver litt, som alle kart. Det gir hvert land én farge, enda det bor mange slags folk i alle landene. Og det viser ingenting om hvor viktig religionen er for dem som er farget.

    ### Medlem er ikke det samme som troende
    Her er to norske tall som ikke ser ut til å passe sammen:`,
    { f: stolper([["Er medlem et sted", 80, FA.natt, "ca. 80 %"], ["Sier at de tilhører en religion", 47, FA.rod, "47 %"]], { venstre: 262, hoyre: 100, topptall: 100, topp: "Folk i Norge rundt 2020" }), t: "Medlemmer i tros- og livssynssamfunn, og svaret fra folk over 16 år som ble spurt om de tilhører en religion. *Kilde: Statistisk sentralbyrå.*" },
    { tenk: "Hvordan kan så mange være medlemmer når under halvparten sier at de tilhører en religion? Finn minst to forklaringer.", svar: "For eksempel: Mange ble meldt inn som barn og har aldri meldt seg ut. Noen vil gifte seg eller begraves i kirken uten å regne seg som troende. Noen er medlem av et livssynssamfunn og ikke av en religion. Og «tilhøre» kan bety ulike ting for dem som svarer." },
    `Et medlemstall svarer på spørsmålet *Hvem står i registeret?* En spørreundersøkelse svarer på *Hva sier folk når noen spør?* Ingen av dem svarer på *Hva tror folk?* Når du bruker et tall om religion, må du derfor si hva som er talt, hvor, når og av hvem. Det er forskjellen på et tall og en opplysning.

    I Den norske kirke var det 3,4 millioner medlemmer i 2025. Utenfor den var 800 697 mennesker medlemmer i et tros- eller livssynssamfunn 1. januar 2026. Omtrent halvparten av dem var kristne, og en fjerdedel var muslimer. *Kilde: Statistisk sentralbyrå.*`,
    { snakk: "Den islamske foreningen i Elvesund har 94 medlemmer. Humanistene har 128. Klatreklubben har 310. Bør antallet avgjøre hvem som får huset? Finn ett argument for og ett mot.", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 1, sp: "Hvilken verdensdel hadde størst andel av verdens kristne i 1910, og hvilken del av verden hadde størst andel i 2020?", svar: "1910: Europa, med 66 prosent. 2020: Afrika sør for Sahara, med 31 prosent." },
    { grad: 2, sp: "Rett opp: «De fleste muslimer bor i Midtøsten.»", svar: "Omtrent seks av ti muslimer bor i Asia og Stillehavsområdet. Landet med flest muslimer i 2020 var Indonesia." },
    { grad: 3, sp: "Forklar to årsaker til at andelen kristne som bor i Europa, har falt siden 1910.", svar: "Befolkningen utenfor Europa, særlig i Afrika, har vokst mye, og mange der er blitt kristne. Samtidig har mange i Europa sluttet å regne seg som kristne." },
    { grad: 4, sp: "En klassekamerat skriver: «80 prosent av nordmenn tror på Gud. Kilde: SSB.» Hva er galt, og hvordan kan setningen rettes?", svar: "SSB har talt medlemmer i tros- og livssynssamfunn, ikke tro. Noen av samfunnene er heller ikke religiøse. Riktig: «Rundt 2020 var omtrent 80 prosent av befolkningen medlem i et tros- eller livssynssamfunn. Medlemskap sier ikke sikkert hva den enkelte tror.»" },
    { grad: 5, sp: "Hva kan det få å si for kristendommen at tyngdepunktet har flyttet fra Europa til Afrika, Latin-Amerika og Asia? Drøft minst to mulige følger, og si hva du er usikker på.", svar: "For eksempel: Flere ledere vil komme fra andre deler av verden, og spørsmålene som diskuteres, kan bli andre, som fattigdom, helbredelse og forholdet til islam. Uenigheten om blant annet kjønn og seksualitet kan bli større innad i de store kirkene. Gudstjenester og musikk kan endre seg, også i Norge, der mange innvandrere er kristne. Jeg er usikker på hvor raskt det går, og om det gir én felles utvikling, for Afrika er mange land og svært mange kirker." }
  ] },

  { navn: "Test deg selv", inn: [
    `Birger skriver referat fra hvert møte, og panelet får lese det før det legges ut. Første utkast kom tilbake med mer rødt enn svart. Birger er flink med tall og møterom, men han hadde lagt seg klokka ti i tjue år, og møtet varte til over ni. Seks av punktene inneholder én feil hver. Finn dem før du leser videre.`,
    { les: "Utkast til referat, sak 1", av: "Skrevet av Birger Solli natt til fredag 28. august", tekst: `1. Terje Krogh viste til at andelen medlemmer i Den norske kirke har falt fra 85 prosent i 1994 til 61 prosent i 2025. Han konkluderte med at 39 prosent av befolkningen er ateister.

    2. Harpreet Singh sa at han er sekularist. Sekretæren beklager på forhånd hvis dette er en overraskelse for menigheten hans, siden en sekularist ikke tror på Gud.

    3. Beata Nowak forklarte at Den katolske kirke kan ta et kirkebygg ut av bruk. Huset kan da brukes til hva som helst, også nattklubb.

    4. Mahnaz Rahimi opplyste at de fleste muslimer i verden bor i Asia og Stillehavsområdet. Hun er selv født i Iran. Dette viser at Iran er det landet i verden med flest muslimer.

    5. Grace Otieno fortalte at diakonien i menigheten hennes går ut på å dele ut traktater på torget og få folk til å bli kristne.

    6. Kari Falch påpekte at en god sammenligning har samme punkt, likhet og forskjell. Hun ga dette eksemplet: «Kirken har orgel, mens humanistene har konfirmasjon.»

    7. Wenche Lund sa at kirken er hellig for henne. Terje Krogh sa at den ikke er hellig for ham. Panelet diskuterte i elleve minutter hvem av dem som hadde rett, og kom fram til begge.

    8. Kaffen var for svak. Dette punktet er alle enige om.` },
    `Utkast nummer to var bedre. I punkt 7 var det ingen feil i det hele tatt, og det var kanskje det klokeste panelet sa den kvelden. Kari spurte om de kunne få det i ramme.

    Møtet var ferdig klokka 21.15. Birger samlet inn stemmesedlene i en kakeboks av metall. Den hadde stått på arkivet siden 1994, og på lokket var det bilde av en postbåt.`,
    { les: "Protokoll, sak 1", av: "Ført av Birger Solli, torsdag 27. august", tekst: `**Til stede:** Alle tolv.

    **Vedtak:** Panelet råder soknet til å gjøre Kråkvåg kirke om til et felles seremonirom, hvis Kirkerådet sier ja. Alterbildet blir hengende bak et forheng som kan trekkes til side. Klatreklubben får tilbud om den gamle fiskehallen, som er høyere.

    **Mindretallet** mener at et rom for alle fort blir et rom for ingen.` },
    { f: stemmer([["Klatrehall", 3], ["Felles seremonirom", 6], ["La den stå", 2]]), t: "Resultatet i sak 1" },
    { les: "Til vara", av: "Skrevet for hånd nederst på protokollen", tekst: `Ja, jeg kan telle til tolv.

    B.S.` },
    `### Øv til samtalen: ordet du ikke får gå fra
    På en muntlig prøve kommer det nesten alltid et spørsmål som begynner med «Hva mener du med …?». Et godt svar har tre ledd: Si hva ordet betyr, gi et eksempel, og si hva det *ikke* er.

    > «Med sekularisme mener jeg et syn på staten: at den ikke skal favorisere noen religion. Harpreet i panelet er et eksempel, for han er troende og vil ha en nøytral stat. Det er altså ikke det samme som å være ateist.»

    Det tar femten sekunder, og det tredje leddet er det som viser at du kan det.`,
    { gjor: "Skriv **Sak 1, etter**. Hva stemmer du nå, og hvorfor? Har du skiftet mening, skriver du hva som fikk deg til det. Har du ikke, skriver du det beste argumentet for et av de andre forslagene.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 3, sp: "Rett opp feilene i punkt 1 til 6 i referatet. Én setning til hver holder.", svar: "1) At man ikke er medlem i Den norske kirke, betyr ikke at man er ateist. Mange er katolikker, muslimer eller humanister, og noen tror uten å være medlem noe sted. 2) Sekularist handler om staten. Harpreet kan tro på Gud og samtidig ville ha en nøytral stat. 3) Huset kan få profan, men ikke usømmelig bruk. 4) Indonesia hadde flest muslimer i 2020. At mange muslimer bor i Asia, sier ikke noe om hvilket land som har flest. 5) Det hun beskriver, er misjon. Diakoni er å hjelpe folk uten å kreve at de tror. 6) Orgel og konfirmasjon er to ulike punkter. Spør heller om begges konfirmasjon, eller om musikken i begges seremonier." },
    { grad: 1, sp: "Hvilket ord betyr at religionen *mister innflytelse* over tid? Hvilket ord betyr at man *vil* at staten skal være nøytral?", svar: "Sekularisering er prosessen. Sekularisme er synet." },
    { grad: 2, sp: "Rydd i ordparene: Hva er forskjellen på a) misjon og diakoni b) ortodoksi og ortopraksi c) fundamentalisme og ekstremisme?", svar: "a) Misjon er å spre troen, diakoni er å hjelpe folk. b) Ortodoksi legger vekt på rett tro, ortopraksi på rett handling. c) Fundamentalisme er å holde fast ved grunnleggende sannheter som ikke skal tolkes om. Ekstremisme er å godta vold eller tvang for å nå målet." },
    { grad: 3, sp: "Mindretallet skrev: «Et rom for alle fort blir et rom for ingen.» Hva kan de ha ment? Bruk ordene *hellig* og *symbol*.", svar: "For eksempel: Skal alle kunne bruke rommet, må symbolene kunne tas bort. Da kan det bli så nøytralt at ingen kjenner seg hjemme. For mange er det nettopp symbolene og det at rommet er skilt ut til *deres* bruk, som gjør det hellig." },
    { grad: 4, sp: "Lag et spørsmål til en muntlig prøve om dette kapitlet. Det skal ikke kunne besvares med ett ord. Skriv også hva et godt svar bør ha med.", svar: "For eksempel: «Hvorfor er det forskjell på å si at et sted er hellig, og å si at det er hellig for noen?» Et godt svar forklarer innenfra og utenfra, har et eksempel og sier hva man vinner på å være presis." },
    { grad: 5, sp: "Hold et innlegg på ett minutt for det forslaget du *ikke* stemte på. Skriv først tre stikkord. Bruk minst to fagord fra kapitlet, og ikke ett ord som gjør motstanderne dumme.", svar: "For eksempel, for klatrehall. Stikkord: tomt hus, profan betyr ikke dårlig, 310 medlemmer. «Et profant hus er ikke et dårlig hus. Kirken er bygd for at folk i bygda skal møtes, og det gjør de ikke nå. I en katolsk kirke som blir lagt ned, kan huset få annen bruk så lenge den er verdig. Barn som klatrer der hver tirsdag, er en verdig bruk.» Prøv innlegget på noen som faktisk er enig i forslaget. Nikker de, har du klart det." }
  ] }
  ], sam: [
    "**Hellig** betyr skilt ut fra det vanlige, med egne regler. **Profan** betyr hverdagslig. Skriv *hellig for* og si hvem.",
    "**Innenfra** er med øynene til dem som tror. **Utenfra** er en faglig beskrivelse som ikke tar stilling til om troen er sann.",
    "**Sekularisering** er en prosess, **sekularisme** er et syn på staten, og **ateist** er et svar på om det finnes en gud. En troende kan være sekularist.",
    "**Ortodoksi** er rett tro, **ortopraksi** rett praksis. **Fundamentalisme** er ikke det samme som **ekstremisme**.",
    "En **sammenligning** har samme punkt, likhet, forskjell og en setning om hva den viser. Pass på falske likheter, for store grupper og skjulte dommere.",
    "I 1910 bodde de fleste kristne i Europa. I 2020 bodde flest i Afrika sør for Sahara. Omtrent seks av ti muslimer bor i Asia og Stillehavsområdet.",
    "**Medlemstall** viser hvem som står i registeret, ikke hva folk tror. Si alltid hva som er talt, hvor, når og av hvem."
  ] }
]; });
}
