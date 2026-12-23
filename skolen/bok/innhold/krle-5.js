/* KRLE 5: «Laget som manglet én». Kapittel 1 står her sammen med tegnehjelperne, resten i krle-5b.js til krle-5i.js.
   Rammen er Hov IL, et oppdiktet sjuerlag i Trøndelag, og protokollen til oppmann Arvid: hvem som manglet i hver kamp, og hvorfor.
   Hver spiller snakker bare for seg selv. Ingen profet i islam er tegnet, heller ikke Nuh, Ibrahim, Musa og Isa: der vises bare steder, ting og dyr. */
{
let lager = null;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const S = "#2a2433", FA = { drakt: "#1f6f78", draktm: "#14525a", gul: "#f2b632", rod: "#cf4a36", bla: "#3b6fb3", gronn: "#4f8a4c", bane: "#5f9a57", brun: "#83492a", papir: "#f7efdc", linje: "#c9b98f", lilla: "#7a5a9e", graa: "#8a8794", sand: "#e6cfa3", hvit: "#fffdf7" };
const rd = x => Math.round(x * 10) / 10;
const G = (x, y, k, s, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${k === 1 ? "" : ` scale(${Array.isArray(k) ? k.join(" ") : k})`}">${s}</g>`;
const P = (d, f, w = 2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""}${x ? " " + x : ""}/>`;
const L = (d, s = S, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${x ? " " + x : ""}/>`;
const C = (x, y, r, f, w = 2, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, a, b, f, w = 2, s = S, v = 0) => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${a}" ry="${b}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${v ? ` transform="rotate(${v} ${rd(x)} ${rd(y)})"` : ""}/>`;
const R = (x, y, b, h, f, r = 0, w = 0, s = S) => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}"${r ? ` rx="${r}"` : ""}${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const TX = (x, y, t, o = {}) => `<text x="${rd(x)}" y="${rd(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 18}" font-weight="${o.v || 700}" fill="${o.f || S}"${o.h ? ` font-family="${o.h}"` : ""}${o.i ? ` font-style="italic"` : ""}${o.r ? ` transform="rotate(${o.r} ${rd(x)} ${rd(y)})"` : ""}>${t}</text>`;
const TL = (x, y, l, o = {}) => l.map((t, i) => TX(x, y + i * (o.lh || (o.s || 18) * 1.28), t, o)).join("");
const PENN = "'Kildeserif',Georgia,serif";
let nr = 0;
const toning = (b, h, a, c, x = 0, y = 0) => { const id = "k5t" + ++nr; return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect x="${x}" y="${y}" width="${b}" height="${h}" fill="url(#${id})"/>`; };
const klipp = (form, inni) => { const id = "k5k" + ++nr; return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
const fig = (b, h, inni, o = {}) => `<svg class="fig" viewBox="0 0 ${b} ${h}" style="max-width:${o.maks || b}px;width:100%" role="img" aria-label="${(o.alt || "Tegning").replace(/"/g, "&quot;")}">${inni}</svg>`;
// Bilde med egen bakgrunn og avrundede hjørner
const scene = (b, h, inni, o = {}) => fig(b, h, klipp(`<rect width="${b}" height="${h}" rx="${o.rx === undefined ? 14 : o.rx}"/>`, inni), o);
const slump = fro => { let a = fro * 2654435761 >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

/* ---------- Folk ----------  hode og skuldre (portrettene) */
const mork = (f, k = .78) => { const n = parseInt(f.slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.round(c * k).toString(16).padStart(2, "0")).join(""); };
const FOLK = {
  ingrid: { hud: "#f3cfae", haar: "#d9a441", fris: "hestehale", nr: 1, drakt: "#e2a21f", munn: "smil" },
  yusuf: { hud: "#b97a4e", haar: "#241b1b", fris: "kroll", nr: 7, munn: "smil" },
  rakel: { hud: "#eec39f", haar: "#5a3523", fris: "langkroll", nr: 10, munn: "ler" },
  minh: { hud: "#e8bb8c", haar: "#1d1a22", fris: "lugg", nr: 4, munn: "rett", briller: 1 },
  sindre: { hud: "#f5d6bd", haar: "#b5623a", fris: "kort", nr: 5, munn: "skjev", fregner: 1 },
  zofia: { hud: "#f1cbaa", haar: "#8a5a34", fris: "bob", nr: 9, munn: "smil" },
  jovna: { hud: "#eec6a2", haar: "#3a2a22", fris: "side", nr: 3, munn: "skjev" },
  anjali: { hud: "#a96b43", haar: "#1c1719", fris: "flette", nr: 8, munn: "ler" },
  lukas: { hud: "#7d4d32", haar: "#1a1414", fris: "tett", nr: 6, munn: "smil" },
  bodil: { hud: "#eec7a6", haar: "#a39c9c", fris: "bobgraa", drakt: "#33475f", munn: "smil", briller: 2, voksen: 1 },
  arvid: { hud: "#e9bd9b", haar: "#d8d3cc", fris: "skallet", drakt: "#7b3f34", munn: "skjev", bart: 1, voksen: 1 },
  reinert: { hud: "#efc8a6", haar: "#8a6239", fris: "side", drakt: "#4a5a70", munn: "rett", nr: 11 },
  reinertg: { hud: "#e8bfa0", haar: "#cfcac4", fris: "side", drakt: "#5b6f58", munn: "smil", briller: 1, voksen: 1 },
};
// Hode med hals og skuldre. Origo er der halsen møter genseren. Ca. 160 bredt og 185 høyt (fra -122 til 66)
const byste = (o = {}) => {
  const q = typeof o === "string" ? FOLK[o] : o, h = q.haar, hud = q.hud, m = mork(hud, .84), d = q.drakt || FA.drakt, hm = mork(h, .72);
  const bak = { hestehale: P("M22 -106C58 -112 70 -70 58 -34C54 -20 44 -14 40 -22C48 -46 44 -70 26 -84Z", h) , langkroll: P("M-44 -66C-62 -40 -58 -4 -44 12C-30 22 -20 6 -22 -8L22 -8C20 6 30 22 44 12C60 -6 62 -42 44 -66Z", h), bob: P("M-42 -70C-52 -40 -48 -18 -40 -10L40 -10C48 -18 52 -40 42 -70Z", h), bobgraa: P("M-42 -70C-50 -44 -46 -24 -38 -16L38 -16C46 -24 50 -44 42 -70Z", h), flette: P("M-34 -80C-48 -60 -46 -30 -38 -14L-20 -20L20 -20L38 -14C46 -30 48 -60 34 -80Z", h) }[q.fris] || "";
  const topp = {
    hestehale: P("M-37 -58C-44 -92 -22 -112 2 -111C28 -110 42 -92 37 -60C32 -78 22 -88 4 -90C-14 -90 -30 -80 -37 -58Z", h),
    kroll: P("M-38 -56C-48 -66 -44 -80 -36 -84C-38 -98 -22 -108 -14 -104C-6 -116 12 -114 16 -106C28 -108 40 -96 36 -86C46 -78 46 -64 38 -56C36 -66 34 -74 26 -78C18 -72 10 -80 2 -76C-8 -82 -16 -74 -24 -78C-32 -74 -36 -66 -38 -56Z", h),
    langkroll: P("M-39 -52C-54 -72 -40 -106 -10 -110C16 -116 46 -98 42 -66C42 -60 40 -54 38 -50C36 -70 24 -84 4 -90C-8 -78 -30 -76 -39 -52Z", h),
    lugg: P("M-38 -54C-46 -90 -26 -112 0 -112C28 -112 46 -90 38 -54C36 -62 34 -68 30 -72L-28 -72C-34 -68 -36 -62 -38 -54Z", h),
    kort: P("M-37 -60C-46 -92 -22 -112 4 -110C28 -110 44 -90 37 -60C34 -72 30 -80 24 -82C10 -76 -16 -78 -24 -84C-32 -78 -35 -70 -37 -60Z", h),
    bob: P("M-39 -40C-48 -90 -26 -112 0 -112C28 -112 48 -90 39 -40C38 -62 32 -76 14 -86C-4 -74 -30 -72 -39 -40Z", h),
    bobgraa: P("M-39 -40C-50 -88 -28 -113 0 -113C30 -113 50 -88 39 -40C38 -60 30 -78 -10 -90C-26 -80 -36 -66 -39 -40Z", h),
    side: P("M-37 -58C-46 -92 -24 -113 6 -112C32 -110 44 -90 37 -58C35 -70 30 -76 24 -80C4 -76 -18 -84 -26 -94C-32 -82 -36 -72 -37 -58Z", h),
    flette: P("M-38 -52C-48 -90 -26 -112 0 -112C28 -112 48 -90 38 -52C36 -72 22 -86 0 -92C-22 -86 -36 -72 -38 -52Z", h) + L("M0 -110V-93", hm, 2) + G(38, -20, 1, [0, 1, 2, 3].map(i => E(0 + i * 1.5, i * 14, 9 - i, 9, h, 1.8)).join("") + R(0, 50, 10, 5, FA.gul, 2, 1.4)),
    tett: P("M-37 -60C-46 -94 -22 -110 0 -110C24 -110 46 -94 37 -60C35 -74 28 -84 0 -84C-28 -84 -35 -74 -37 -60Z", h),
    skallet: P("M-38 -48C-46 -62 -42 -78 -34 -84C-36 -70 -34 -60 -34 -50Z", h) + P("M38 -48C46 -62 42 -78 34 -84C36 -70 34 -60 34 -50Z", h) + L("M-16 -104Q0 -110 18 -103", h, 3),
  }[q.fris] || "";
  const sk = q.voksen ? 1.06 : 1;
  const oye = q.oye === "lukket" ? L("M-20 -50Q-14 -45 -8 -50M8 -50Q14 -45 20 -50", S, 2.6) : E(-14, -50, 3.6, 4.6, S, 0) + E(14, -50, 3.6, 4.6, S, 0) + C(-12.8, -51.6, 1.3, "#fff", 0) + C(15.2, -51.6, 1.3, "#fff", 0);
  const munn = { smil: L("M-11 -27Q0 -18 11 -27", S, 2.6), ler: P("M-12 -29Q0 -27 12 -29Q8 -15 0 -15Q-8 -15 -12 -29Z", "#8e2f2f", 2) + P("M-9 -28.4Q0 -27 9 -28.4L7 -24Q0 -23 -7 -24Z", "#fff", 0), rett: L("M-9 -24H9", S, 2.6), skjev: L("M-9 -24Q2 -21 11 -28", S, 2.6), o: E(0, -23, 5, 6, "#8e2f2f", 2), trist: L("M-10 -20Q0 -28 10 -20", S, 2.6) }[q.munn || "smil"];
  return G(0, 0, sk, bak + P("M-76 66C-76 28 -54 12 -24 6L24 6C54 12 76 28 76 66Z", d) + P("M-14 -22V6Q0 20 14 6V-22Z", m, 0) + L("M-14 -8V6M14 -8V6", S, 2) + (q.voksen ? P("M-24 6L0 30L24 6L16 0L0 16L-16 0Z", mork(d, .7)) : P("M-22 6Q0 30 22 6L15 2Q0 18 -15 2Z", FA.gul))
    + (q.nr ? TX(0, 58, q.nr, { s: 27, f: "#fff", v: 800 }) : "")
    + E(-38, -48, 7, 9, hud) + E(38, -48, 7, 9, hud) + P("M-37 -62C-37 -92 -22 -104 0 -104C22 -104 37 -92 37 -62C37 -30 20 -8 0 -8C-20 -8 -37 -30 -37 -62Z", hud)
    + (q.fregner ? [[-24, -38], [-18, -34], [-27, -32], [24, -38], [18, -34], [27, -32]].map(p => C(p[0], p[1], 1.5, mork(hud, .72), 0)).join("") : "")
    + oye + L("M-21 -61Q-14 -65 -8 -61M8 -61Q14 -65 21 -61", hm, 2.8) + L("M0 -48Q5 -38 -1 -36", mork(hud, .6), 2.2) + munn
    + (q.bart ? P("M-16 -30Q-8 -38 0 -33Q8 -38 16 -30Q8 -27 0 -28Q-8 -27 -16 -30Z", "#cfc9c1", 1.6) : "")
    + (q.voksen ? L("M-30 -42l-5 3M30 -42l5 3", mork(hud, .68), 1.6) : "") + topp
    + (q.briller === 2 ? L("M-36 -52H-24M24 -52H36M-4 -52H4", S, 2) + C(-14, -50, 10.5, "none", 2.2) + C(14, -50, 10.5, "none", 2.2) : q.briller ? L("M-36 -53H-25M25 -53H36M-4 -52H4", S, 2) + R(-25, -60, 21, 18, "none", 5, 2.2) + R(4, -60, 21, 18, "none", 5, 2.2) : ""));
};
const portrett = (n, o = {}) => fig(170, 170, klipp(`<rect width="170" height="170" rx="${o.rund ? 85 : 12}"/>`, R(0, 0, 170, 170, o.bg || "#dcecea") + G(85, 124, .94, byste(typeof n === "string" ? { ...FOLK[n], nr: 0, ...o } : n))) + `<rect x="1" y="1" width="168" height="168" rx="${o.rund ? 84 : 11}" fill="none" stroke="${S}" stroke-width="2"/>`, { maks: o.maks || 130, alt: o.alt || "Portrett" });
// Spillerkort: portrett, nummer, navn og to korte linjer
const spillerkort = (n, navn, linjer, o = {}) => fig(230, 266, R(2, 2, 226, 262, FA.papir, 12, 2.4) + klipp(`<rect x="12" y="12" width="206" height="176" rx="7"/>`, R(12, 12, 206, 176, o.bg || "#cfe3df") + L("M12 150H218M115 150V188", "#fff", 3) + G(115, 128, .92, byste(n))) + `<rect x="12" y="12" width="206" height="176" rx="7" fill="none" stroke="${S}" stroke-width="2"/>` + R(12, 196, 206, 32, FA.drakt, 5) + TX(115, 219, navn, { s: 20, f: "#fff", v: 800 }) + TL(115, 250, linjer, { s: 15.5, v: 600, lh: 21 }), { maks: 210, alt: "Spillerkort: " + navn });

/* ---------- Hele kropper, sett bakfra eller forfra ----------  origo mellom føttene, ca. 190 høy */
// arm: [vinkel for overarm, vinkel for underarm] i grader fra rett ned, positiv ut fra kroppen
const lem = (x, y, a, b, l1, l2, f, hud, w, side) => { const r = Math.PI / 180, x1 = x + side * Math.sin(a * r) * l1, y1 = y + Math.cos(a * r) * l1, x2 = x1 + side * Math.sin(b * r) * l2, y2 = y1 + Math.cos(b * r) * l2; return L(`M${rd(x)} ${rd(y)}L${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, S, w + 4) + L(`M${rd(x)} ${rd(y)}L${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, hud, w) + L(`M${rd(x)} ${rd(y)}L${rd(x + (x1 - x) * .72)} ${rd(y + (y1 - y) * .72)}`, S, w + 7) + L(`M${rd(x)} ${rd(y)}L${rd(x + (x1 - x) * .72)} ${rd(y + (y1 - y) * .72)}`, f, w + 3); };
const kropp = (q, o = {}) => { if (typeof q === "string") q = FOLK[q]; const d = o.drakt || q.drakt || FA.drakt, h = q.haar, bukse = o.bukse || "#e9e6da", v = o.v || [14, 6], hh = o.h || [14, 6], bakfra = !!o.bak, ben = o.ben || [0, 0], bl = o.bl || 26;
  const hode = bakfra ? (q.fris === "langkroll" ? P("M-26 -168C-38 -150 -34 -124 -24 -116H24C34 -124 38 -150 26 -168Z", h) : q.fris === "bob" ? P("M-26 -168C-32 -150 -30 -136 -25 -132H25C30 -136 32 -150 26 -168Z", h) : "") + E(-24, -158, 4, 6, q.hud) + E(24, -158, 4, 6, q.hud) + P("M-24 -160C-26 -186 -12 -194 0 -194C14 -194 26 -184 24 -160C23 -142 12 -134 0 -134C-12 -134 -23 -142 -24 -160Z", h) + (q.fris === "hestehale" ? P("M-7 -176C-14 -150 -12 -128 0 -112C12 -128 14 -150 7 -176Z", mork(h, .92)) + R(-7, -178, 14, 6, FA.rod, 2, 1.4) : q.fris === "flette" ? [0, 1, 2, 3, 4].map(i => E(0, -140 + i * 12, 8 - i * .8, 8, h, 1.6)).join("") + R(-5, -90, 10, 5, FA.gul, 2, 1.4) : q.fris === "kroll" ? [[-18, -178], [-8, -188], [8, -188], [18, -178], [0, -176], [-20, -164], [20, -164]].map(p => C(p[0], p[1], 9, h, 1.4)).join("") : "")
    : G(0, -124, .64, byste({ ...q, drakt: d }).replace(/<path d="M-76 66.*?\/>/, "").replace(/<path d="M-22 6Q0 30.*?\/>/, "").replace(/<text.*?<\/text>/, ""));
  return E(0, 2, 40, 6, "#00000026", 0) + [-1, 1].map((s, i) => { const x = s * 12 + s * ben[i], sk = q.hud; return L(`M${s * 11} -66L${x} -10`, S, 17) + L(`M${s * 11} -66L${x} -10`, sk, 13) + L(`M${rd(s * 11 + (x - s * 11) * .52)} -36L${x} -10`, S, 18) + L(`M${rd(s * 11 + (x - s * 11) * .52)} -36L${x} -10`, o.sokk || FA.gul, 14) + E(x + s * 3, -4, 12, 6.5, S, 0); }).join("")
    + P(`M-25 -82L-27 -50Q-13 -46 -2 -50L0 -64L2 -50Q13 -46 27 -50L25 -82Z`, bukse) + (o.armBak ? lem(-27, -122, v[0], v[1], bl, 24, d, q.hud, 9, -1) + lem(27, -122, hh[0], hh[1], bl, 24, d, q.hud, 9, 1) : "")
    + P("M-12 -134Q-30 -130 -33 -118L-28 -74Q0 -68 28 -74L33 -118Q30 -130 12 -134Q0 -126 -12 -134Z", d) + (q.nr ? TX(0, bakfra ? -88 : -92, o.nr || q.nr, { s: bakfra ? 32 : 20, f: "#fff", v: 800 }) : "") + (bakfra ? P("M-12 -134Q0 -124 12 -134L9 -138Q0 -130 -9 -138Z", FA.gul, 1.6) : "") + hode
    + (o.armBak ? "" : lem(-28, -121, v[0], v[1], bl, 24, d, q.hud, 9, -1) + lem(28, -121, hh[0], hh[1], bl, 24, d, q.hud, 9, 1)); };
const ball = (x, y, k = 1) => G(x, y, k, C(0, 0, 13, "#fff") + P("M0 -6L6 -2L4 5L-4 5L-6 -2Z", S, 0) + L("M0 -6V-13M6 -2L12 -5M4 5L8 10M-4 5L-8 10M-6 -2L-12 -5", S, 1.8));
// En tom drakt på en knagg
const drakt = (x, y, k, nr, f = FA.drakt, o = {}) => G(x, y, k, (o.knagg === false ? "" : L("M0 -14V-26Q0 -32 6 -30", S, 3) + L("M-30 0L0 -14L30 0", S, 3)) + P("M-20 -2Q0 14 20 -2L36 4L58 34L38 48L30 38V92Q0 98 -30 92V38L-38 48L-58 34L-36 4Z", f, 2.6) + P("M-20 -2Q0 14 20 -2L14 -6Q0 6 -14 -6Z", FA.gul) + (nr ? TX(0, 62, nr, { s: 38, f: "#fff", v: 800 }) : ""));

/* ---------- Taktikktavla (kapittelfigurene) ----------  sju ringer på banen, én av dem tom med et tegn for grunnen */
const TEGN = {
  spm: TX(0, 15, "?", { s: 44, f: "#fff", v: 800 }), kors: L("M0 -20V22M-13 -7H13", "#fff", 6), hammer: P("M-18 -20H18V-6H5V20H-5V-6H-18Z", "#fff", 0),
  maane: P("M8 -19A19 19 0 1 0 14 14A15 15 0 1 1 8 -19Z", "#fff", 0) + P("M15 -8l2.4 5 5.4 .6-4 3.8 1.1 5.4-4.9-2.7-4.9 2.7 1.1-5.4-4-3.8 5.4-.6z", "#fff", 0), stjerne: L("M0 -21L18 11H-18ZM0 21L-18 -11H18Z", "#fff", 3.6),
  hjul: C(0, 0, 18, "none", 4, "#fff") + L("M0 -18V18M-18 0H18M-12.7 -12.7L12.7 12.7M12.7 -12.7L-12.7 12.7", "#fff", 2.8), hjerte: P("M0 19C-24 2 -21 -17 -10 -17C-4 -17 0 -12 0 -8C0 -12 4 -17 10 -17C21 -17 24 2 0 19Z", "#fff", 0), snakk: P("M-20 -14Q-20 -19 -15 -19H15Q20 -19 20 -14V4Q20 9 15 9H-2L-12 19V9H-15Q-20 9 -20 4Z", "#fff", 0), vekt: L("M0 -18V18M-10 18H10M-20 -12H20M-20 -12L-26 4H-14ZM20 -12L14 4H26Z", "#fff", 3.2), bok: P("M-22 -14Q-10 -20 0 -12Q10 -20 22 -14V14Q10 8 0 16Q-10 8 -22 14Z", "#fff", 0) + L("M0 -12V15", FA.bane, 2.4),
};
const tavle = (bokst, tom, pil = [], o = {}) => { const b = 1000, h = 250, plass = o.plass || [[90, 125], [270, 60], [270, 190], [470, 125], [660, 55], [660, 195], [840, 125]];
  return scene(b, h, R(0, 0, b, h, "#2f4a44") + R(14, 14, b - 28, h - 28, "none", 8, 3, "#ffffff99") + L("M500 14V236", "#ffffff99", 3) + C(500, 125, 52, "none", 3, "#ffffff99") + L("M14 66H110V184H14M986 66H890V184H986", "#ffffff99", 3)
    + pil.map(d => L(d, "#f7d774", 4, 'stroke-dasharray="11 9"')).join("")
    + plass.map(([x, y], i) => i === o.i ? "" : C(x, y, 31, FA.gul, 3) + TX(x, y + 10, bokst[i] || "", { s: 28, v: 800 })).join("")
    + (o.i === undefined ? "" : (([x, y]) => `<circle cx="${x}" cy="${y}" r="40" fill="${FA.brun}" stroke="#fff" stroke-width="3.5" stroke-dasharray="9 7"/>` + G(x, y, 1, TEGN[tom]))(plass[o.i])), { alt: "Taktikktavle med lagets plasser. Én plass er tom.", maks: 1000 }); };

/* ---------- Protokollen ----------  rader: [dato, motstander, resultat, mangler, grunn] */
const protokoll = (tittel, hode, bredder, rader, o = {}) => { const lh = o.lh || 40, b = bredder.reduce((a, c) => a + c, 0) + 56, h = 96 + rader.length * lh + 26, x = bredder.reduce((a, c) => (a.push(a[a.length - 1] + c), a), [42]), f = o.gammel ? "#ecdcb4" : FA.papir;
  return fig(b, h, R(6, 8, b - 12, h - 10, "#3f5f46", 8) + R(12, 4, b - 24, h - 14, f, 5, 2) + L(`M34 6V${h - 12}`, "#d08a7a", 1.8) + TX(46, 38, tittel, { a: "start", s: 21, v: 700, h: PENN, i: 1 }) + hode.map((t, i) => TX(x[i], 76, t, { a: "start", s: 14.5, v: 700, f: "#7a5a3a" })).join("") + L(`M20 85H${b - 20}`, S, 1.8)
    + rader.map((r, j) => { const y = 85 + (j + 1) * lh; return L(`M20 ${y}H${b - 20}`, "#b8a67c", 1) + r.map((t, i) => t === "?" ? `<rect x="${x[i] - 4}" y="${y - lh + 7}" width="${bredder[i] - 12}" height="${lh - 14}" rx="5" fill="#fff8" stroke="${FA.rod}" stroke-width="2.4" stroke-dasharray="6 5"/>` : TX(x[i], y - 12, t, { a: "start", s: o.s || 18.5, v: 400, f: o.gammel ? "#2f3f74" : "#26356b", h: PENN, i: 1 })).join(""); }).join(""), { maks: o.maks || b, alt: o.alt || "En side i protokollen" }); };

/* ---------- Småting ---------- */
const kortrad = (l, o = {}) => { const n = l.length, k = o.kol || n, w = o.w || 220, h = o.h || 200, g = 16, r = Math.ceil(n / k); return fig(k * w + (k - 1) * g, r * h + (r - 1) * g, l.map((q, i) => G((i % k) * (w + g), Math.floor(i / k) * (h + g), 1, R(1.5, 1.5, w - 3, h - 3, q.f || FA.papir, 10, 2) + (q.t ? TL(w / 2, 32, [].concat(q.t), { s: q.ts || 18, v: 800, lh: 21 }) : "") + (q.i ? G(w / 2, h * .54, q.k || 1, q.i) : "") + (q.u ? TL(w / 2, h - 12 - ([].concat(q.u).length - 1) * 19, [].concat(q.u), { s: 15, v: 600, lh: 19 }) : ""))).join(""), { maks: o.maks || 900, alt: o.alt || "Kort" }); };
const flamme = (x, y, k = 1) => G(x, y, k, P("M0 0C-9 -7 -5 -17 0 -26C6 -17 9 -7 0 0Z", "#ffb52e", 0) + P("M0 -2C-4 -6 -2 -11 0 -15C3 -11 4 -6 0 -2Z", "#fff3c0", 0));
const gran = (x, y, k, f = "#3c6b4c") => G(x, y, k, R(-4, -14, 8, 14, "#6a4a34") + P("M0 -100L22 -62H11L30 -34H14L36 -8H-36L-14 -34H-30L-11 -62H-22Z", f, 0));
const kirkespir = (x, y, k, f = "#fff") => G(x, y, k, R(-16, -70, 32, 70, f, 0, 2) + R(16, -40, 74, 40, f, 0, 2) + P("M16 -40L30 -66H96L90 -40Z", "#6d4c41") + P("M-20 -70L0 -140L20 -70Z", "#6d4c41") + L("M0 -140V-158M-6 -152H6", S, 2.6) + P("M-6 -44V-54Q0 -62 6 -54V-44Z", "#7ea3c4", 1.6) + [34, 54, 74].map(q => P(`M${q - 5} -14V-26Q${q} -32 ${q + 5} -26V-14Z`, "#7ea3c4", 1.4)).join(""));
const flomlys = (x, y, k, v = 1) => G(x, y, k, L("M0 0V-250", "#4a4654", 7) + G(0, -256, 1, R(-34, -22, 68, 34, "#4a4654", 4, 2) + [[-20, -13], [0, -13], [20, -13], [-20, 3], [0, 3], [20, 3]].map(p => C(p[0], p[1], 7, "#fff6d2", 1.4)).join("")));
// Bokser på rekke med piler mellom. o.ring: siste peker tilbake til første
const pilrad = (l, o = {}) => { const n = l.length, w = o.w || 190, h = o.h || 74, g = o.g || 44, fa = o.farger || ["#cfe0ef", "#f7dcb0", "#cfe5cc", "#dfd3ec", "#f3cdc4", "#cbe5e2"], b = n * w + (n - 1) * g + 8;
  return fig(b, h + 8 + (o.ring ? 46 : 0), l.map((t, i) => { const r = [].concat(t), x = 4 + i * (w + g); return R(x, 4, w, h, fa[i % fa.length], 9, 2) + TL(x + w / 2, 4 + h / 2 + 6 - (r.length - 1) * 11, r, { s: o.s || 18, lh: 22 }) + (i < n - 1 ? L(`M${x + w + 7} ${4 + h / 2}H${x + w + g - 8}m-9 -8l9 8l-9 8`, S, 3) : ""); }).join("") + (o.ring ? L(`M${b - 4 - w / 2} ${h + 10}V${h + 36}H${4 + w / 2}V${h + 14}m-8 9l8 -9l8 9`, S, 3) : ""), { maks: o.maks || Math.min(b, 760), alt: l.map(t => [].concat(t).join(" ")).join(", så ") }); };
// To ringer med en del felles. Listene er korte linjer
const toRinger = (na, a, nb, c, begge, o = {}) => fig(860, 330, E(290, 180, 270, 142, "#cfe0ef", 2.4) + `<ellipse cx="570" cy="180" rx="270" ry="142" fill="#f7dcb0" fill-opacity=".75" stroke="${S}" stroke-width="2.4"/>` + TX(150, 24, na, { s: 23, v: 800, f: "var(--ink)" }) + TX(710, 24, nb, { s: 23, v: 800, f: "var(--ink)" }) + TX(430, 24, "Begge", { s: 21, v: 800, f: "var(--ink)" })
  + [[162, a], [698, c], [430, begge]].map(([x, l]) => TL(x, 186 - (l.length - 1) * 14, l, { s: 18.5, v: 600, lh: 28 })).join(""), { maks: 720, alt: o.alt || `${na}: ${a.join(", ")}. ${nb}: ${c.join(", ")}. Begge: ${begge.join(", ")}.` });
// Tidslinje med tekst over og under annenhver gang: [[år, [linjer]], …]
const tid = (l, o = {}) => { const b = o.b || 1000, n = l.length, h = o.h || 250, m = h / 2, x = i => 92 + i * (b - 184) / (n - 1); return fig(b, h, L(`M20 ${m}H${b - 24}m-12 -9l12 9l-12 9`, "var(--ink)", 4) + l.map(([a, t], i) => { const opp = i % 2 === 0, r = [].concat(t), f = ["#cf4a36", "#3b6fb3", "#4f8a4c", "#7a5a9e", "#c9822a", "#1f6f78"][i % 6]; return L(`M${rd(x(i))} ${m}V${opp ? m - 26 : m + 26}`, f, 3) + C(x(i), m, 9, f, 2.4, "var(--ink)") + TX(x(i), opp ? m - 36 - r.length * 20 : m + 48, a, { s: 22, v: 800, f }) + TL(x(i), opp ? m - 14 - r.length * 20 : m + 70, r, { s: 16, v: 600, lh: 20, f: "var(--ink)" }); }).join(""), { maks: o.maks || 900, alt: l.map(([a, t]) => `${a}: ${[].concat(t).join(" ")}`).join(". ") }); };
/* ---------- Forsiden ---------- */
const forside = () => { const b = 794, h = 740, n = ["ingrid", "minh", "zofia", "yusuf", null, "rakel", "jovna", "anjali", "lukas"], x = i => 52 + i * 78 + (i > 4 ? 64 : i === 4 ? 32 : 0), y = 690, k = [1.16, 1.1, 1.2, 1.2, 0, 1.14, 1.2, 1.12, 1.2];
  const lys = (cx, cy, r) => { const id = "k5l" + ++nr; return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff6d2" stop-opacity=".75"/><stop offset="1" stop-color="#fff6d2" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`; };
  return fig(b, h, toning(b, 520, "#2f3a6b", "#f0a067") + P("M0 440L90 372L170 404L290 332L400 398L500 350L610 408L720 352L794 392V520H0Z", "#5a4f7d", 0) + P("M0 470L120 410L260 452L420 398L560 452L700 408L794 440V540H0Z", "#3f4a63", 0)
    + kirkespir(560, 470, .82, "#efe6df") + [[20, 500, .8], [60, 508, 1], [104, 500, .75], [300, 500, .7], [336, 506, .9], [690, 504, .8], [730, 508, 1], [774, 502, .8]].map(q => gran(q[0], q[1], q[2], "#2b4a41")).join("")
    + lys(118, 210, 150) + lys(700, 210, 150) + flomlys(118, 512, 1.18) + flomlys(700, 512, 1.18)
    + toning(b, 240, "#5d9a58", "#2f6b45", 0, 500) + L("M0 540H794", "#ffffffaa", 4) + P("M0 540", "#fff", 0) + L("M280 540Q397 610 514 540", "#ffffff77", 4)
    + G(x(4), y + 6, 1, E(0, 4, 40, 9, "#0000002e", 0)) + n.map((q, i) => q ? G(x(i), y, k[i], kropp(q, { bak: 1, armBak: 1, bl: 30, v: i ? (i === 5 ? [52, 62] : [96, 98]) : [10, 4], h: i === 8 ? [10, 4] : i === 3 ? [52, 62] : [96, 98] })) : "").join("")
    + ball(x(4), y - 14, 1.5), { alt: "Et fotballag sett bakfra, arm i arm i kveldslys. Midt i rekken er det en åpen plass, og der ligger ballen." }); };
return { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, klipp, fig, scene, slump, mork, FOLK, byste, portrett, spillerkort, kropp, lem, ball, drakt, TEGN, tavle, protokoll, kortrad, flamme, gran, kirkespir, flomlys, forside, pilrad, toRinger, tid };
}

bok("krle-5", { navn: "KRLE 5", under: "Laget som manglet én", fag: ["krle"], trinn: 5, sett: ["krle-7"], tegn: ["tro"], v: V, forside: () => V().forside(),
  om: `Hov IL har ni spillere. Likevel mangler det én i nesten hver kamp. Ingrid er i dåp. Rakel har nyttår i september. Yusuf har ikke spist siden før sola sto opp, og Minh skal helle vann over en liten statue.

Oppmann Arvid skriver opp alle som mangler, og hvorfor. Bare tre linjer i protokollen er blanke. De er fra 1966.

Bli med laget gjennom et helt år. Du får møte kristendommen, islam, jødedommen og buddhismen, konger og helgener, ei tromme som var borte i tre hundre år, og en filosof som spurte så mye at byen fikk nok. Og du får finne ut hva som sto der det ikke sto noe.`,
  bruk: `Boka følger et fotballag gjennom ett år. Hvert kapittel begynner med noen på laget, men det de lærer deg, er ekte.

- **Hov og spillerne er diktet opp.** Religionene, tekstene, høytidene og historien er ikke det.
- **Følg med på Reinert.** Han står i protokollen fra 1966. Skriv ned sporene når du finner dem. Svaret kommer i siste kapittel.
- **Bruk ei skrivebok.** Mange av oppgavene spør hva du mener. Der gir fasiten hjelp til å tenke videre. Den forteller deg ikke hva du skal mene.
- **Snakk med noen.** Du trenger minst én som er uenig med deg.
- **Noen sider er alvorlige.** Kapittel 5 forteller om krig og drap, og kapittel 6 og 7 om folk som dør. Les dem gjerne sammen med en voksen, og ta en pause når du vil.

Ord med tykk skrift står ofte i ordlista bakerst.`,
  ord: {
    "agnostiker": "En som mener at vi ikke kan vite om det finnes en gud.",
    "almisse": "En gave til noen som trenger den.",
    "antisemittisme": "Hat eller fordommer mot jøder.",
    "argument": "En påstand med en grunn bak.",
    "ateist": "En som ikke tror at det finnes noen gud.",
    "bar mitsva og bat mitsva": "Når en jødisk gutt er 13 år og ei jente 12 eller 13, blir de regnet som voksne i religionen. Dagen feires ofte i synagogen.",
    "begrunnelse": "Det du sier når du forklarer hvorfor du mener noe.",
    "Bibelen": "Den hellige boka i kristendommen. Den har to deler: Det gamle testamentet og Det nye testamentet.",
    "blot": "Fest i norrøn tid der gudene fikk gaver, ofte dyr. Kjøttet ble spist av gjestene.",
    "bokstavelig": "Når noe skal forstås akkurat slik det står, ord for ord.",
    "billedlig": "Når ordene er bilder på noe annet. «Hun er en løve» handler ikke om et dyr.",
    "buddha": "Betyr «den som har våknet». Navnet på læreren Siddharta Gautama etter at han forsto hvordan lidelse kan ta slutt.",
    "definisjon": "En nøyaktig forklaring på hva et ord betyr.",
    "dharma": "Læren til Buddha. I hinduismen betyr ordet plikt og rett måte å leve på.",
    "dialog": "Samtale der begge vil forstå, ikke bare vinne.",
    "diakoni": "Hjelpearbeidet i kirken.",
    "dilemma": "Et valg der det finnes gode grunner på flere sider, og der noe går tapt uansett.",
    "dåp": "Handling med vann som viser at noen hører til den kristne kirken.",
    "disippel": "En som følger en lærer. De tolv nærmeste vennene til Jesus kalles disiplene.",
    "dogme": "En læresetning som en religion regner som sikker og viktig.",
    "erkebiskop": "Sjefen for biskopene i et stort område.",
    "etikk": "Å tenke over hva som er rett og galt, og hvorfor.",
    "evangelium": "Betyr «godt budskap». De fire bøkene i Bibelen som forteller om livet til Jesus.",
    "faddere": "Voksne som lover å be for et barn som døpes, og være der for det.",
    "faste": "Å la være å spise, eller å spise mindre, av en grunn som er viktig for deg.",
    "filosofi": "Betyr «kjærlighet til visdom». Å tenke nøye over store spørsmål.",
    "fordom": "Å mene noe om en person før du kjenner personen, bare fordi han eller hun hører til en gruppe.",
    "fristelse": "Når du vet hva som er rett, men har lyst til noe annet.",
    "følge": "Det som skjer etterpå. Kalles også konsekvens.",
    "gievrie": "Sørsamisk ord for den samiske tromma.",
    "gudstjeneste": "Når kristne samles for å be, synge og høre fra Bibelen.",
    "hadith": "Fortelling om noe Muhammed sa eller gjorde.",
    "hajj": "Pilegrimsreisen til Mekka.",
    "halal": "Det som er tillatt i islam.",
    "helgen": "Et menneske som blir regnet som spesielt hellig etter at det er dødt.",
    "hellig": "Noe som er satt til side for det guddommelige, og som skal behandles med ærefrykt.",
    "hov": "Hus der de norrøne gudene ble dyrket.",
    "humanisme": "Livssyn som setter mennesket, fornuften og ansvaret vi har for hverandre, i sentrum, uten tro på noen gud.",
    "id": "Fest i islam. Id al-fitr feires når ramadan er over, og id al-adha under pilegrimsreisen til Mekka.",
    "iftar": "Måltidet som bryter fasten når sola har gått ned i ramadan.",
    "ikon": "Hellig bilde i en ortodoks kirke.",
    "imam": "Den som leder bønnen i moskeen.",
    "innvending": "En grunn til at en påstand kanskje ikke stemmer.",
    "jordmormetoden": "Å hjelpe andre med å tenke selv ved å stille spørsmål, slik Sokrates gjorde.",
    "karma": "Tanken om at handlinger får følger, også for den som handler.",
    "kilde": "Noe som kan fortelle oss om fortiden eller om hva folk tror og gjør. Det kan være en tekst, en ting eller en fortelling.",
    "kirkeåret": "Året i kirken. Det begynner i advent og følger høytidene.",
    "konfirmasjon": "Betyr bekreftelse. Feiring når man går fra barn til ungdom. I kirken bekrefter man dåpen.",
    "konvertere": "Å gå over til en annen religion.",
    "Koranen": "Den hellige boka i islam. Muslimer tror at den er Guds ord.",
    "kosher": "Mat som følger de jødiske matreglene.",
    "kremasjon": "Å brenne kroppen til en som er død, og ta vare på asken.",
    "kulturarv": "Det vi har fått fra dem som levde før oss: bygninger, ting, sanger, skikker og fortellinger.",
    "liknelse": "En kort fortelling som skal vise noe viktig.",
    "livssyn": "Det du tenker om de store spørsmålene i livet, med eller uten en gud.",
    "lojal": "Å holde sammen med noen og stå ved dem.",
    "mandala": "Rundt mønster som blant annet buddhister lager. Det er et bilde på helheten i alt.",
    "meditasjon": "Å øve på å samle tankene, for eksempel ved å følge pusten.",
    "menighet": "Gruppa av folk som hører til en kirke, en moské, en synagoge eller et tempel.",
    "menneskeverd": "At alle mennesker er like mye verdt, bare fordi de er mennesker.",
    "minjan": "De ti voksne som må være til stede for at jøder skal kunne holde hele gudstjenesten.",
    "minoritet": "En gruppe som er mindre enn de andre i et samfunn.",
    "misjon": "Å spre en religion til andre.",
    "moské": "Huset der muslimer samles for å be.",
    "moteksempel": "Et eksempel som viser at en påstand om «alle» eller «alltid» er feil.",
    "monoteist": "En som tror på én gud.",
    "nattverd": "Måltid med brød og vin eller druesaft til minne om det siste måltidet til Jesus.",
    "nirvana": "Målet i buddhismen: friheten når begjær, hat og uvitenhet er borte.",
    "noaide": "Religiøs leder og hjelper i den gamle samiske religionen.",
    "norrøn religion": "Troen på Odin, Tor, Frøya og de andre gamle gudene i Norden.",
    "overgangsritual": "Handling som markerer at livet går inn i noe nytt, for eksempel dåp, bryllup eller begravelse.",
    "pakt": "En høytidelig avtale. I jødedommen: avtalen mellom Gud og folket.",
    "pilegrim": "En som reiser til et hellig sted.",
    "polyteist": "En som tror på flere guder.",
    "preken": "Tale som forklarer en tekst fra Bibelen.",
    "profet": "En som bringer et budskap fra Gud.",
    "protokoll": "Bok der noen skriver ned hva som har skjedd og hva som er bestemt.",
    "påstand": "Noe du sier at er slik.",
    "rabbiner": "Lærer og leder i en jødisk menighet.",
    "ramadan": "Fastemåneden i islam.",
    "religionsfrihet": "Retten til å tro på det du vil, skifte tro eller la være å tro.",
    "ritual": "Handling som gjøres på en bestemt måte fordi den betyr noe.",
    "sabbat": "Den jødiske hviledagen, fra solnedgang fredag til det er mørkt lørdag kveld.",
    "sakrament": "Hellig handling i en kirke, for eksempel dåp og nattverd.",
    "samsara": "Ringen av liv, død og nytt liv i hinduismen og buddhismen.",
    "sangha": "Fellesskapet av munker og nonner i buddhismen. Mange bruker ordet om alle buddhister.",
    "sekulær": "Uten religion, eller uavhengig av religion.",
    "sjia": "Den nest største retningen i islam.",
    "slutning": "Når du går fra noe du vet, til noe som må følge av det.",
    "stupa": "Rund bygning med minner om Buddha. Man går rundt den med klokka.",
    "sunni": "Den største retningen i islam.",
    "symbol": "Et tegn eller en ting som står for noe mer enn seg selv.",
    "synagoge": "Huset der jøder samles til bønn, lesing og fellesskap.",
    "Tanakh": "Den jødiske bibelen. Den har tre deler: Toraen, Profetene og Skriftene.",
    "tankeeksperiment": "Å prøve ut en idé i hodet ved å spørre «hva om …?».",
    "tilgivelse": "Å slutte å ville ta igjen for noe galt som er gjort mot deg.",
    "tolke": "Å finne ut hva noe betyr.",
    "Toraen": "De fem Mosebøkene. Den viktigste delen av den jødiske bibelen.",
    "treenighet": "Den kristne troen på én Gud som er Faderen, Sønnen og Den hellige ånd.",
    "vesak": "Høytid ved fullmåne i mai. Buddhister minnes livet til Buddha.",
    "vigsel": "Handlingen der to blir gift.",
    "ytringsfrihet": "Retten til å si det du mener, uten å true eller spre hat.",
    "zakat": "Plikten til å gi en del av det du eier, til dem som trenger det. En av de fem søylene i islam."
  }
}, () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, byste, FOLK, portrett, spillerkort, kropp, ball, drakt, tavle, protokoll, kortrad, gran, kirkespir, pilrad, toRinger } = V();
const kortet = (n, navn, tall, t) => ({ f: spillerkort(n, navn, [tall]), t });
const hostside = () => protokoll("Hov IL, høsten", ["Dato", "Mot", "Res.", "Mangler", "Grunn"], [134, 84, 76, 112, 200], [["søn. 23. aug.", "Vik", "4–2", "Ingrid", "Lillebror døpes"], ["lør. 12. sept.", "Nes", "1–3", "Rakel", "Nyttår"], ["ons. 14. okt.", "Berg", "2–2", "Sindre", "Bestefar begraves"], ["søn. 8. nov.", "Vik (hall)", "3–5", "Anjali", "Tante gifter seg"]], { maks: 640, alt: "Protokollen fra høsten. Fire kamper, og i hver av dem mangler én spiller av en grunn." });
const side66 = () => protokoll("Hov IL, smågutter 1966", ["Dato", "Mot", "Res.", "Mål", "Mangler", "Grunn"], [118, 72, 62, 176, 104, 110], [["ons. 4. mai", "Vik", "3–1", "Reinert 2, Arvid", "–", ""], ["lør. 7. mai", "Nes", "0–2", "", "Reinert", "?"], ["tor. 12. mai", "Berg", "4–2", "Reinert 3, Kåre", "–", ""], ["lør. 14. mai", "Vik", "1–3", "Kåre", "Reinert", "?"], ["ons. 18. mai", "Lo", "5–0", "Reinert 4, Odd", "–", ""], ["lør. 21. mai", "Nes", "1–4", "Arvid", "Reinert", "?"], ["tor. 26. mai", "Berg", "1–2", "Odd", "–", ""]], { gammel: 1, maks: 680, alt: "Protokollen fra mai 1966. Reinert mangler i tre kamper, og grunnen er ikke skrevet ned." });
// Greske orddeler som klosser
const klosser = () => { const kl = (x, y, b, t, u, f) => G(x, y, 1, R(0, 0, b, 58, f, 7, 2) + TX(b / 2, 30, t, { s: 23, v: 800 }) + TX(b / 2, 49, u, { s: 14.5, v: 600 })); return fig(760, 214, kl(10, 10, 110, "mono", "én", "#f7d58a") + kl(130, 10, 110, "poly", "mange", "#f7d58a") + kl(250, 10, 110, "a", "uten, ikke", "#f7d58a") + kl(370, 10, 110, "filo", "venn av", "#f7d58a") + kl(500, 10, 110, "teos", "gud", "#a9d3cf") + kl(620, 10, 130, "sofia", "visdom", "#a9d3cf")
  + L("M20 98H740", FA.linje, 2) + kl(60, 128, 100, "mono", "én", "#f7d58a") + kl(160, 128, 100, "teist", "gudstro", "#a9d3cf") + TX(284, 165, "=", { s: 30 }) + TX(310, 165, "en som tror på én gud", { s: 21, a: "start", v: 700 }), { maks: 700, alt: "Greske orddeler: mono betyr én, poly mange, a uten, filo venn av, teos gud og sofia visdom." }); };
const sirkelrop = () => scene(1000, 330, toning(1000, 330, "#aecbd6", "#dfe9d9") + P("M0 210L160 130L330 190L520 110L700 180L860 130L1000 190V260H0Z", "#8fa9a4", 0) + kirkespir(800, 232, .62) + [[60, 238, .8], [110, 240, 1], [900, 238, .9], [950, 242, 1.1]].map(q => gran(...q)).join("") + R(0, 226, 1000, 110, "#6da565") + L("M0 246H1000", "#ffffffaa", 4) + ["ingrid", "yusuf", "zofia", "minh", "bodil", "jovna", "anjali", "lukas", "sindre"].map((q, i) => G(150 + i * 88, 314 + (i % 2) * 5, .98, kropp(q, { v: [i % 2 ? 150 : 100, i % 2 ? 170 : 96], h: [i % 2 ? 100 : 150, i % 2 ? 96 : 170], bukse: q === "bodil" ? "#394150" : undefined }))).join(""), { alt: "Laget står på rekke med armene i været før kampen." });

const kap1 = { navn: "Ni navn og en tom linje", f: tavle(["I", "M", "Z", "Y", "", "J", "A"], "spm", ["M318 60H424", "M508 104L616 66"], { i: 4 }), inn: [
  `Arvid er 71 år og vasker draktene til Hov IL. Det er han som fører **protokollen** også. Den er ei tykk, grønn bok som lukter garderobe. Etter hver kamp skriver Arvid ned datoen, motstanderen og resultatet. Helt til høyre har han laget to rubrikker som ingen andre lag i serien har. I den ene står det «Mangler». I den andre står det «Grunn».

«Hvorfor skriver du opp dem som *ikke* er her?» spurte Minh.

«Fordi det er det mest interessante i hele boka», sa Arvid.`,
  { f: hostside(), t: "Fire kamper fra høsten. **Hva har de fire grunnene til felles?**" },
  `Ingen av de fire var syke. Ingen hadde glemt kampen, og ingen syntes at fotball var kjedelig. De manglet fordi noe annet var viktigere akkurat den dagen.

Hva er viktig nok til å slå en kamp mot Nes? Det handler denne boka om. For noen er svaret Gud. For andre er det bestefar, slekten eller et løfte. Og noen ganger er to ting viktige samtidig, og da må du velge.`,
  `### Ni navn
Hov IL er et sjuerlag. Sju spiller om gangen, og laget har ni spillere. Her er kortene deres. Les dem godt, for du skal være sammen med de ni i et helt år.`,
  { rad: [kortet("ingrid", "Ingrid", "1 · keeper", "«Jeg er døpt i Hov kirke. Vi går der noen ganger i året. Jeg vet ikke helt hva jeg tror, men jeg liker salmene.»"), kortet("zofia", "Zofia", "9 · spiss", "«Vi er katolikker, og familien min kommer fra Polen. På søndager går vi til messe. Der hører du tre språk på kirkekaffen.»"), kortet("lukas", "Lukas", "6 · back", "«Vi går i pinsemenigheten. Der er det trommer og gitar. Mamma synger, og hun synger *høyt*.»")] },
  { rad: [kortet("yusuf", "Yusuf", "7 · midtbane", "«Jeg er muslim. Jeg ber noen av bønnene hver dag. Storesøsteren min ber alle fem.»"), kortet("rakel", "Rakel", "10 · spiss", "«Jeg er jødisk. Fra fredag kveld til lørdag kveld spiller jeg ikke kamp. Ellers vil jeg spille hele tiden.»"), kortet("minh", "Minh", "4 · stopper", "«Bestemor er buddhist og har et lite alter i stua. Jeg har ansvaret for vannskåla.»")] },
  { rad: [kortet("anjali", "Anjali", "8 · ving", "«Vi er hinduer. Jeg kan navnet på flere guder enn laget har spillere.»"), kortet("sindre", "Sindre", "5 · back", "«Pappa er humanist. Mamma sier at hun ikke er noe spesielt. Jeg har ikke bestemt meg.»"), kortet("jovna", "Jovna", "3 · stopper", "«Jeg er sørsamisk, og vi har rein. Bestemor går i kirka. Oldefaren til oldefaren hennes hadde ei tromme.»")] },
  { regel: `Yusuf kan fortelle hva *han* gjør. Han kan ikke svare for to milliarder andre muslimer. Slik er det med alle på laget. Når Ingrid sier «jeg», er det Ingrid som snakker, og ikke kristendommen.

Derfor står det **«mange kristne»**, **«noen jøder»** og **«buddhister flest»** i denne boka. Ordene er små, men de er viktige.`, navn: "Én spiller, én stemme" },
  `### De blanke linjene
Den kvelden de vant over Vik, satt Rakel og bladde bakover i protokollen. Hun bladde forbi tjue år, så førti. Til slutt var skriften en annen. Den var pen og litt for stor, slik skriften er når en elleveåring gjør seg flid.

«Det er meg», sa Arvid. «Jeg førte protokollen da jeg spilte selv.»`,
  { f: side66(), t: "Småguttelaget til Hov i mai 1966. De røde rammene viser hvor det skulle stått en grunn." },
  `«Hvem er Reinert?» spurte Rakel.

Arvid så på siden. Så så han på klokka, og så lukket han boka.

«Det kan vi ta en annen gang», sa han.

Hun rakk å bla om før han lukket. På neste side sto det nye kamper og nye mål. Navnet Reinert sto ikke noe sted. Han var ikke skrevet opp som mangler heller. Han var bare borte.`,
  { tenk: `Se en gang til på siden fra 1966. Hva kan du finne ut om Reinert bare av det som står der? Finn minst tre ting.`, svar: `Han scoret mye (ni mål på tre kamper). Han manglet i tre kamper, og grunnen er ikke skrevet ned. Hov vant alle kampene han spilte, og tapte alle han manglet i. Du kan kanskje finne et mønster til. Skriv det opp, og ta vare på det.` },
  { gjor: `Tegn din egen protokoll for ei uke, med rubrikkene *dag*, *hva jeg skulle*, *kom jeg?* og *grunn*. Skriv så ned tre ting som er viktig nok til at du ville stått over en kamp, en bursdag eller en skoletur. Vis lista til noen du kjenner, og be om å få se deres.`, navn: "Din egen protokoll" }
], laer: ["hva fagord som monoteist, ateist, ritual, symbol og sekulær betyr", "å stille fire spørsmål til en kilde, også når kilden er en hellig tekst eller en ting", "forskjellen på å tolke bokstavelig og billedlig", "å sammenligne den samme fortellingen i to hellige bøker"], del: [
  { navn: "Ord til en busstur", ferd: ["kr5-begreper"], km: "KM14607", inn: [
    `Bussen til Nes bruker førti minutter. Plassen ved siden av Ingrid var tom, for Rakel hadde nyttår.

«Hvem har nyttår i *september*?» sa Sindre.

«Jøder», sa Yusuf. «Vårt flytter seg. Det kommer omtrent elleve dager tidligere for hvert år.»

«Bestemor feirer i januar eller februar», sa Minh.

«Vi har flere å velge mellom», sa Anjali. «Det kommer an på hvor i India du er fra.»

Sindre tenkte seg om. «Så det er nyttår nesten hele tiden?»

Det tok ti minutter før de skjønte at de også brukte *ord* på hver sin måte. Lukas sa «kirke» om alle hus folk ber i. Sindre trodde at en ateist var det samme som en humanist. Og ingen visste hva Yusufs storesøster mente da hun kalte familien sin **monoteister**. Fagord er til for slikt. De gjør at du kan spørre om akkurat det du lurer på.`,
    `### Ord bygd av klosser
Mange av ordene om tro er satt sammen av greske deler. Kan du delene, kan du ofte gjette hele ordet.`,
    { f: klosser(), t: "De gule klossene står først i ordet, de grønne står sist. **Hvilket ord får du av «poly» og «teist»?**" },
    { tab: [["Ordet", "Hva det betyr"], ["monoteist", "tror på **én** gud. Jødedom, kristendom og islam er monoteistiske religioner."], ["polyteist", "tror på **flere** guder, slik folk gjorde i norrøn tid"], ["ateist", "tror **ikke** at det finnes noen gud"], ["agnostiker", "mener at vi **ikke kan vite** om det finnes en gud"], ["filosof", "«venn av visdom», en som tenker nøye over store spørsmål"]] },
    { feil: "Mange tror at «ateist» og «agnostiker» er to ord for det samme.", rett: "Ateisten svarer på spørsmålet «Finnes det en gud?» med «det tror jeg ikke». Agnostikeren svarer «det går ikke an å vite». Noen er begge deler: De tror ikke, men sier samtidig at ingen kan være helt sikker." },
    `Ordene passer ikke alltid perfekt. Anjali kan navnet på mange guder, så er familien hennes polyteister? «Pappa sier ja», fortalte hun. «Mamma sier at alle gudene er ulike former av den samme.» Begge er hinduer. Og i buddhismen er det ingen gud som har skapt verden, men mange buddhister ærer likevel guder. Fagordet er et kart. Det er til god hjelp, men det er ikke landskapet.`,
    `### Religion, livssyn og sekulær
En **religion** har oftest med noe guddommelig å gjøre, og den har fortellinger, høytider, regler og fellesskap. Et **livssyn** er det du tenker om de store spørsmålene, enten du tror på en gud eller ikke. Humanismen er et livssyn uten gud. **Sekulær** betyr at noe er uavhengig av religion. Fotballreglene er sekulære. Det er også trafikkreglene og matteprøven.`,
    { f: `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px">${[["kristendom", "kristendom"], ["islam", "islam"], ["jodedom", "jødedom"], ["hinduisme", "hinduisme"], ["buddhisme", "buddhisme"], ["humanisme", "humanisme"]].map(([s, n]) => `<div style="text-align:center;font-family:var(--bhode);font-weight:600;font-size:.86em">${F.symbol(s, { b: 74 })}<br>${n}</div>`).join("")}</div>`, t: "Et **symbol** står for noe mer enn seg selv. Korset er to streker, men for kristne minner det om Jesus som døde og sto opp." },
    `### Er det et ritual?
Rett før hver kamp legger alle på Hov hendene oppå hverandre, teller til tre og roper «HOV!». Ingen vet hvem som fant på det. Da de glemte det én gang, tapte de 0–6, og siden har ingen turt å hoppe over.

Er det et **ritual**? Et ritual er en handling som gjøres på en bestemt måte fordi den *betyr* noe. Å pusse tennene er en **vane**. Du gjør det likt hver kveld, men det betyr ikke noe mer enn rene tenner. Bønn, dåp og nattverd er ritualer i religioner. Bryllup på rådhuset er et ritual uten religion.`,
    { f: sirkelrop(), t: "«HOV!» **Vane, ritual eller bare bråk? Hva ville du svart, og hvorfor?**" },
    { eks: "Er det en vane eller et ritual at laget til Ingrid roper «HOV!» før kampen?", los: ["**Gjøres det på en bestemt måte?** Ja: hender i midten, tell til tre, rop.", "**Betyr det noe mer enn det du ser?** Ja. Det sier: Nå er vi et lag.", "**Ville noe manglet hvis dere lot være?** Ja, det ville kjennes feil, selv om kampen kunne begynt likevel.", "**Konklusjon:** Det ligner mest på et ritual. Men det er ikke et *religiøst* ritual, for det handler ikke om noe hellig."], navn: "Slik bruker du et fagord" },
    `### Folk og handlinger
Noen ord handler om hvem folk er, og hva de gjør sammen. En **profet** bringer et budskap fra Gud. En **menighet** er folkene som hører til en kirke, en moské, en synagoge eller et tempel. **Misjon** er å spre troen sin til andre. Å **konvertere** er å gå over til en annen religion. Et **dogme** er en læresetning som en religion regner som helt sikker.

To ord til trenger du på bussen, uansett hva du tror. En **fordom** er å ha bestemt seg for hvordan noen er, før du kjenner dem. En **dialog** er en samtale der begge vil forstå. Sindre begynte turen med en fordom om nyttår. Den varte i to kilometer.`,
    { visste: `Ordet **hellig** er i slekt med ordet *hel*. Noe hellig er satt til side fra alt det vanlige. Det kan være et sted, en tekst, en dag eller en gjenstand. Derfor tar mange av seg skoene i moskeen, og derfor er det mange som senker stemmen når de går inn i ei kirke.` }
  ], oppg: [
    { grad: 1, sp: `Sett sammen ord av delene, og skriv hva de betyr.\na) a + teist\nb) mono + teist\nc) filo + sof (av *sofia*)`, svar: `a) ateist: en som ikke tror på noen gud b) monoteist: en som tror på én gud c) filosof: venn av visdom` },
    { grad: 2, sp: `Vane eller ritual? Skriv én grunn til hvert svar.\na) Du legger alltid nøkkelen i samme lomme.\nb) Familien tenner et lys for bestemor hver julaften.\nc) Du tar på venstre strømpe først.\nd) En klasse synger den samme sangen for alle som har bursdag.`, svar: `a) Vane. b) Ritual: det betyr at de husker henne. c) Vane. (Men gjør du det fordi du tror at det gir hell, begynner det å ligne på et ritual.) d) Det ligner mest på et ritual: sangen sier at i dag feirer vi deg.` },
    { grad: 3, sp: `Anjalis pappa sier at hinduer tror på mange guder. Mammaen hennes sier at alle gudene er former av den samme. Hvorfor er det vanskelig å sette ett fagord på hinduismen? Skriv to–tre setninger.`, svar: `For eksempel: Hinduer er ikke enige om hvordan gudene henger sammen. Noen kan kalles polyteister, og andre ligner mer på monoteister. Et fagord passer på noen, men ikke på alle.`, linjer: 3 },
    { grad: 4, sp: `Sindre sier: «Vi på laget er sekulære.» Yusuf sier: «Laget er sekulært, men ikke jeg.» Forklar hva Yusuf mener.`, svar: `Fotballaget bygger ikke på noen religion. Reglene er de samme for alle. Men spillerne kan ha en religion, og det har Yusuf. Et sekulært fellesskap kan være fullt av folk som tror.`, linjer: 3 },
    { grad: 5, sp: `Lag en test på tre spørsmål som kan avgjøre om noe er et ritual. Prøv testen på tre ting du gjør hver uke. Var det noe du måtte endre på i testen?`, svar: `For eksempel: 1 Gjøres det på samme måte hver gang? 2 Betyr det noe mer enn det man ser? 3 Ville noe manglet hvis vi lot være? En god test skal si nei til tannpuss og ja til dåp. Får du et rart svar, er det testen du skal se på først.`, linjer: 4 }
  ] },
  { navn: "Fire spørsmål til en gammel side", ferd: ["kr5-tekster"], km: "KM14600", antall: [1, 2, 1, 2, 2], inn: [
    `Rakel fikk ikke fred for de blanke linjene. Hun tok bilde av siden fra 1966 og viste det til læreren sin.

«Det er en **kilde**», sa læreren. «Da kan du stille de fire spørsmålene.»`,
    { f: pilrad(["Hva er det?", ["Når er det", "laget?"], ["Hvem har", "laget det?"], ["Hva ble det", "brukt til?"]]), t: "De fire spørsmålene virker på en fotballprotokoll, en runestein og en hellig bok." },
    { eks: "Hva kan Rakel få vite av siden fra 1966?", los: ["**Hva er det?** En protokoll. Den er skrevet for hånd.", "**Når?** I mai 1966, trolig samme dag som kampene. Da husker man godt.", "**Hvem?** Arvid, som var elleve år og spilte på laget selv.", "**Hva til?** For at laget skulle huske resultatene. Den var ikke laget for å forklare noe til Rakel seksti år senere.", "**Hva kan den ikke svare på?** Hvorfor Reinert manglet. Men at det er *blankt*, er også en opplysning. Noen lot være å skrive."], navn: "Fire spørsmål til protokollen" },
    `### Tekster, ting og stemmer
Protokollen er en **tekst**. Kilder kan også være **ting**: ei kirke, et kors av sølv, et bønneteppe. Og de kan være **muntlige**, altså noe folk forteller. En muntlig kilde kan glemme og pynte. Men den kan også vite det som aldri ble skrevet ned. Den kilden Rakel trengte mest, satt i garderoben og brettet drakter.`,
    `### Hellige bøker
Mange religioner har tekster som er hellige. De blir lest høyt, sunget, lært utenat og diskutert. Noen av dem er flere tusen år gamle.`,
    { rad: [{ f: F.rute("helligeboker", "bibelen"), t: "**Bibelen** (kristendommen)" }, { f: F.rute("helligeboker", "koranen"), t: "**Koranen** (islam)" }, { f: F.rute("helligeboker", "toraen"), t: "**Toraen** (jødedommen)" }] },
    { rad: [{ f: F.rute("helligeboker", "vedaene"), t: "**Vedaene** (hinduismen)" }, { f: F.rute("helligeboker", "tripitaka"), t: "**Tripitaka** (buddhismen)" }, { f: F.rute("helligeboker", "guru"), t: "**Guru Granth Sahib** (sikhismen)" }] },
    `Zofia og Ingrid la biblene sine ved siden av hverandre på bussen. Zofias var tykkest. «Skriften er like stor», sa Ingrid. «Hva er det dere har som ikke vi har?»

Svaret er at **Bibelen** ikke er *én* bok. Den er et lite bibliotek, skrevet av mange mennesker over omtrent tusen år. Bibelen til Ingrid har 66 bøker. Den katolske har 73. Kirkene er ikke enige om nøyaktig hvilke gamle skrifter som skal være med.

Biblioteket har to hyller. **Det gamle testamentet** er for det meste de samme tekstene som jødene har i sin bibel, **Tanakh**. Der står det om skapelsen, Moses og kong David. **Det nye testamentet** handler om Jesus og de første kristne.`,
    { tab: [["Slags tekst", "Eksempel fra Bibelen", "Hva brukes den til?"], ["fortelling", "Noa og den store flommen", "å fortelle hvem Gud er, og hvem folket er"], ["lov", "de ti bud", "å si hva man skal og ikke skal"], ["sang", "Salme 23: «Herren er min hyrde»", "å synge og be, og å trøste, ofte i begravelser"], ["liknelse", "den barmhjertige samaritanen", "å vise noe viktig med en liten fortelling"], ["brev", "brevene fra Paulus", "å svare menigheter som spurte om noe"]], t: "Fem slags tekster. Et brev og en sang må ikke leses på samme måte." },
    `### Ord for ord, eller som bilde?
«Herren er min hyrde», står det i Salme 23. En hyrde er en som passer sauer. Er den som ber, en sau?

Leser du ordene akkurat slik de står, tolker du dem **bokstavelig**. Leter du etter meningen bak bildet, tolker du **billedlig**. De fleste leser Salme 23 billedlig: Gud passer på meg slik en gjeter passer på flokken sin. Regelen «Du skal ikke stjele» leser de fleste bokstavelig.

Andre ganger er de som tror, uenige. Noen leser at verden ble skapt på seks dager, og mener at det var akkurat slik. Andre leser det samme som et bilde på at Gud står bak alt. Begge kan sitte på samme benk i kirka.`,
    { snakk: `Bodil, som trener laget, sier at Zofia «flyr» ned langs kanten. Aviser skriver at et lag ble «knust». Hvordan vet du at du ikke skal ta det bokstavelig? Kan du bruke det samme når du leser en hellig tekst, eller er det vanskeligere der?`, navn: "Når flyr noen på ordentlig?" },
    `### Ting som forteller
Ikke alle har fortalt med ord. I moskeer ser du sjelden bilder av mennesker. Der er kunsten vakker skrift, som heter **kalligrafi**, og mønstre som kan fortsette i det uendelige. I ortodokse kirker henger **ikoner**, hellige bilder som mange kysser og ber foran. Buddhistmunker i Tibet lager **mandalaer** av farget sand. De bruker dager og uker på dem, og så feier de alt sammen bort.`,
    { rad: [{ f: F.rute("kunst", "arabesk"), t: "Mønster uten slutt" }, { f: F.rute("kunst", "ikon"), t: "Ikon" }, { f: F.rute("kunst", "mandala"), t: "Mandala av sand" }] },
    { tenk: `Hvorfor tror du munkene feier bort mandalaen når den er ferdig? Hva kan det fortelle om det de tror på?`, svar: `Mange buddhister vil minne seg selv på at ingenting varer. Alt som blir til, forandrer seg og blir borte. Da er det å gi slipp en del av kunstverket. Du får vite mer i kapittel 6.` },
    `Bygninger, bilder, sanger og skikker som vi har fått fra dem før oss, heter **kulturarv**. Språket hører også med. Hele Bibelen kom på nordsamisk i 1895 og på nynorsk i 1921. Koranen blir lest på arabisk i hele verden, også av folk som ikke snakker arabisk til vanlig. Mange muslimer mener at en oversettelse bare kan *forklare* Koranen. Selve Koranen er den arabiske.`
  ], oppg: [
    { grad: 1, sp: `Tekst, ting eller muntlig kilde?\na) en dåpskjole fra 1890\nb) oldemor som forteller om dåpen sin\nc) en salmebok\nd) ei lysestake fra en synagoge`, svar: `a) ting b) muntlig c) tekst d) ting. Salmeboka kan også være en ting-kilde: Er den slitt på én side, har noen sunget mye fra den siden.` },
    { grad: 2, sp: `Velg en ting hjemme som er eldre enn deg. Svar på de fire spørsmålene. Hva kan tingen *ikke* fortelle?`, svar: `Du skal ha svart på hva det er, når det er laget, hvem som laget eller brukte det, og hva det ble brukt til. Det siste spørsmålet er det viktigste: Ei gammel bryllupsbunad kan ikke fortelle om bruden var glad.`, linjer: 4 },
    { grad: 3, sp: `Bokstavelig eller billedlig? Hvordan ville *du* lest setningene?\na) «Du skal ikke lyve.»\nb) «Dere er jordens salt.»\nc) «Ordet ditt er ei lykt for foten min.»\nd) «Det finnes en tid for å tie og en tid for å tale.»`, svar: `a) Bokstavelig. b) Billedlig: Folk er ikke salt, men kan gjøre livet bedre for andre, slik salt gjør med mat. c) Billedlig: Ordet hjelper den som ikke vet hvor han skal gå. d) Den kan leses rett fram: Noen ganger bør du snakke, andre ganger ikke. Alle fire setningene bygger på ord i Bibelen.` },
    { grad: 4, sp: `Du vil finne ut hvordan jula var i Hov for hundre år siden. Skriv opp tre ulike kilder du kunne brukt, og hva hver av dem kan og ikke kan fortelle.`, svar: `For eksempel: Et brev kan fortelle hva én person syntes, men ikke hvordan naboen hadde det. En regning fra butikken viser hva folk kjøpte, men ikke om de koste seg. Et bilde viser rommet, men er kanskje pyntet for fotografen.`, linjer: 4 },
    { grad: 5, sp: `«Det som ikke står i en kilde, kan være like viktig som det som står der.» Forklar hva det kan bety. Bruk protokollen fra 1966 og ett eksempel du finner på selv.`, svar: `I protokollen mangler grunnen tre ganger på rad. Det tyder på at noen visste noe, men ikke ville skrive det. Et annet eksempel: En klasse skriver om en tur og glemmer å nevne at én ble igjen hjemme. Noe som mangler, er ikke et bevis, men det er en god grunn til å spørre.`, linjer: 4 }
  ] },
  { navn: "Én flom, to bøker", km: "KM14600 KM14609", inn: [
    `På vei hjem fra Nes regnet det så hardt at bussen måtte stoppe. «Noa!» sa Ingrid. «**Nuh**!» sa Yusuf. De mente den samme mannen.

Kristne, jøder og muslimer forteller alle om en mann som bygde et skip før en stor flom. Men fortellingene er ikke helt like. Når du legger dem ved siden av hverandre, ser du mer i begge.`,
    { f: F.bilde("noa", { navn: false, anim: false }), t: "Skipet på vannet. I islam lar mange være å tegne profetene, så her er det bare skip, dyr og hav." },
    { les: "Noa bygger på tørt land", av: "Fra Første Mosebok, som både jøder og kristne leser. Gjenfortalt.", tekst: `Gud så at menneskene var blitt onde mot hverandre, og han angret på at han hadde laget dem. Bare Noa fant han noe godt hos.

«Bygg en ark», sa Gud. «Den skal være tre etasjer høy. Ta med deg familien din, og ta med dyr av alle slag.»

Noa gjorde det. Han gikk om bord med kona, de tre sønnene og konene deres. Så regnet det i førti dager og førti netter. Vannet steg over de høyeste fjellene.

Da regnet stoppet, sendte Noa ut en ravn, og så ei due. Første gang kom dua tilbake uten å ha funnet et sted å hvile. Andre gang hadde hun et friskt olivenblad i nebbet. Tredje gang kom hun ikke tilbake. Da visste Noa at jorda var tørr.

Gud satte regnbuen på himmelen som tegn på en pakt: Aldri mer skulle en flom ødelegge jorda.` },
    { les: "Nuh roper på sønnen sin", av: "Fra Koranen, mest fra sure 11. Gjenfortalt.", tekst: `I mange hundre år ba Nuh folket sitt om å tilbe den ene Gud. De lo av ham. De lo enda mer da han begynte å bygge skip. «Le dere bare», sa Nuh. «En dag får dere se.»

Så kom vannet. Det veltet opp av jorda og falt fra himmelen. Nuh tok med seg et par av hvert dyr, og alle som ville tro.

Bølgene var som fjell. Da fikk Nuh øye på en av sønnene sine. Han sto et stykke unna, for seg selv.

«Gutten min!» ropte Nuh. «Kom om bord til oss!»

«Jeg klatrer opp på et fjell», ropte sønnen. «Det redder meg fra vannet.»

«I dag finnes det ingen redning uten Guds nåde», ropte Nuh. Da kom bølgene mellom dem, og sønnen druknet.

Til slutt sa Gud til jorda at den skulle svelge vannet, og til himmelen at den skulle holde opp. Skipet ble stående på fjellet Judi. Nuh sørget over sønnen sin, og han ba til Gud.` },
    { f: toRinger("Bibelen", ["regnbuen", "dua og bladet", "tre sønner", "er med"], "Koranen", ["Nuh advarer folk", "de ler av ham", "en sønn", "drukner"], ["en stor flom", "et skip", "dyr om bord", "Gud redder"]), t: "Midten er større enn du kanskje trodde. Forskjellene er til gjengjeld lette å huske." },
    `### Hva gjør forskjellene?
Det holder ikke å *finne* forskjellene. Du må også spørre hva de betyr for dem som leser.

I Bibelen slutter fortellingen med et løfte. Regnbuen er for alle, og for mange kristne og jøder handler teksten om at Gud ikke gir opp menneskene. I Koranen er Nuh en **profet**. Han advarer og roper, og folk må velge selv. Ikke engang en far kan velge for sønnen sin.

«Det er litt fælt at sønnen står der alene», sa Ingrid.

«Ja», sa Yusuf. «Men jeg liker at Nuh ikke later som han ikke er lei seg.»`,
    { eks: "Hvordan sammenligner du to fortellinger fra hver sin hellige bok?", los: ["**Les begge helt ut** før du bestemmer deg for noe.", "**Finn det som er likt.** Flommen, skipet, dyrene.", "**Finn det som er ulikt.** Hvem snakker? Hvem mangler? Hvordan slutter det?", "**Spør hva forskjellen betyr** for dem som bruker teksten.", "**La begge stå.** Du skal forklare tekstene. Du skal ikke kåre en vinner."], navn: "Slik sammenligner du to tekster" },
    { visste: `Folk i Mesopotamia, i dagens Irak, fortalte om en stor flom lenge før Bibelen ble skrevet ned. På leirtavler fra **Gilgamesj-fortellingen** står det om en mann som bygger skip, tar med dyr og sender ut ei due, ei svale og en ravn. Forskere tror at fortellingene er i slekt.` },
    { tenk: `I begge fortellingene er det noen som *ikke* er med om bord. Hvorfor tror du at det blir fortalt?`, svar: `Her finnes det flere gode svar. Kanskje skal det vise at valgene våre har noe å si. Kanskje skal leseren kjenne at det er alvor. Og kanskje er det for at vi skal spørre det samme som Ingrid: Hva med dem som står utenfor?` }
  ], oppg: [
    { grad: 1, sp: `Bibelen, Koranen eller begge?\na) Skipet står på fjellet Judi.\nb) Dyr er med om bord.\nc) Ei due kommer med et blad.\nd) En sønn vil heller klatre opp på et fjell.\ne) En regnbue er tegn på et løfte.`, svar: `a) Koranen b) begge c) Bibelen d) Koranen e) Bibelen` },
    { grad: 2, sp: `Hvorfor er det ingen mennesker på tegningen av skipet?`, svar: `Noa, eller Nuh, er en profet i islam. Mange muslimer mener at profeter ikke skal tegnes. Når ett bilde skal passe til begge fortellingene, er det fint å vise skipet, dyrene og havet i stedet.`, linjer: 2 },
    { grad: 3, sp: `Fortell om Nuhs sønn fra hans side. Hva så han, og hvorfor ville han ikke være med? Skriv fem–seks setninger. Ikke bestem at han var dum.`, svar: `Det finnes mange mulige svar. Kanskje hadde han hørt vennene le av skipet så lenge at han skammet seg. Kanskje stolte han mer på fjellet, som hadde stått der hele livet hans. En god tekst får leseren til å forstå ham, uten å være enig med ham.`, linjer: 6 },
    { grad: 4, sp: `Lukas leser fortellingen om flommen bokstavelig. Pappaen til Zofia, som også er kristen, leser den billedlig. Skriv en kort samtale der de forklarer hverandre hvordan de tenker. Ingen av dem skal vinne.`, svar: `Lukas kan si at Bibelen forteller om noe som skjedde. Faren kan si at fortellingen er sann på en annen måte, fordi den viser hvordan Gud er mot menneskene. Begge kan være enige om at løftet er viktig. Se om du har latt begge få sin beste grunn.`, linjer: 6 },
    { grad: 5, sp: `Samme fortelling kan ha ulik slutt i to religioner. Er det et problem, eller er det spennende? Skriv én grunn for hver mening før du sier hva du selv synes.`, svar: `Et problem: Begge kan vanskelig stemme på akkurat samme måte, og for den som leser bokstavelig, betyr det noe. Spennende: Forskjellene viser hva hver religion legger vekt på, og at fortellinger har reist mellom folk. Det er grunnene dine som teller.`, linjer: 4 }
  ] }
], sam: ["En **monoteist** tror på én gud, en **polyteist** på flere, en **ateist** på ingen, og en **agnostiker** mener at vi ikke kan vite.", "Et **ritual** gjøres på en bestemt måte fordi det betyr noe. Et **symbol** står for noe mer enn seg selv.", "Spør alltid en kilde: Hva er det? Når er det laget? Hvem har laget det? Hva ble det brukt til?", "Hellige tekster kan leses **bokstavelig** eller **billedlig**, og troende er ofte uenige om hva som passer.", "Når du sammenligner tekster, skal du finne både det som er likt og det som er ulikt, og spørre hva forskjellen betyr.", "Spor om Reinert: Han var god, han manglet tre ganger, og så forsvant han fra lista."] };
return [kap1];
});
}
