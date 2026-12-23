/* KRLE 6: «Parsell 13». Kapittel 1 står her sammen med tegnehjelperne, resten i krle-6b.js til krle-6j.js.
   Rammen er Nonnehagen, en oppdiktet parsellhage i den oppdiktede byen Lindhavn, gjennom ett år. Hver dyrker snakker bare for seg selv.
   Ingen profet i islam er tegnet, og heller ikke Jesus. Datoene i rammen passer med kalenderen for 2026, men året nevnes ikke. */
{
let lager = null;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const S = "#33291f", FA = { gress: "#8fb573", gronn: "#4f7f3f", mork: "#2f5a3a", jord: "#6b4a33", jordl: "#8d6646", tegl: "#b65a3c", sol: "#f3bd4a", himmel: "#cfe4ec", vann: "#4d92b5", papir: "#fbf4e2", kork: "#d3a873", tre: "#a9764a", trem: "#7d5434", rod: "#c9463a", lilla: "#7b5c98", rosa: "#dd8aa0", graa: "#9b958c", hvit: "#fffdf7", torr: "#cdb873" };
const rd = x => Math.round(x * 10) / 10;
const G = (x, y, k, s, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${k === 1 ? "" : ` scale(${Array.isArray(k) ? k.join(" ") : k})`}">${s}</g>`;
const P = (d, f, w = 0, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""}${x ? " " + x : ""}/>`;
const L = (d, s = S, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${x ? " " + x : ""}/>`;
const C = (x, y, r, f, w = 0, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, a, b, f, w = 0, s = S, v = 0) => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${a}" ry="${b}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${v ? ` transform="rotate(${v} ${rd(x)} ${rd(y)})"` : ""}/>`;
const R = (x, y, b, h, f, r = 0, w = 0, s = S) => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}"${r ? ` rx="${r}"` : ""}${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const TX = (x, y, t, o = {}) => `<text x="${rd(x)}" y="${rd(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 18}" font-weight="${o.v || 700}" fill="${o.f || S}"${o.h ? ` font-family="${o.h}"` : ""}${o.i ? ` font-style="italic"` : ""}${o.r ? ` transform="rotate(${o.r} ${rd(x)} ${rd(y)})"` : ""}>${t}</text>`;
const TL = (x, y, l, o = {}) => [].concat(l).map((t, i) => TX(x, y + i * (o.lh || (o.s || 18) * 1.28), t, o)).join("");
const HAND = "Andika,'Comic Sans MS',sans-serif";
let nr = 0;
const toning = (b, h, a, c, x = 0, y = 0) => { const id = "k6t" + ++nr; return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect x="${x}" y="${y}" width="${b}" height="${h}" fill="url(#${id})"/>`; };
const klipp = (form, inni) => { const id = "k6k" + ++nr; return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
const fig = (b, h, inni, o = {}) => `<svg class="fig" viewBox="0 0 ${rd(b)} ${rd(h)}" style="max-width:${Math.round(o.maks || b)}px;width:100%" role="img" aria-label="${(o.alt || "Tegning").replace(/"/g, "&quot;")}">${inni}</svg>`;
const scene = (b, h, inni, o = {}) => fig(b, h, klipp(`<rect width="${b}" height="${h}" rx="${o.rx === undefined ? 16 : o.rx}"/>`, inni), o);
const slump = fro => { let a = fro * 2654435761 >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const mork = (f, k = .8) => { const n = parseInt((f || "#000000").slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.min(255, Math.round(c * k)).toString(16).padStart(2, "0")).join(""); };

/* ---------- Folk ----------  flate portretter uten strek rundt */
const FOLK = {
  kaare: { sko: "#d8a860", hud: "#efc7a5", haar: "#cfcac2", fris: "luelugg", klaer: "#3f5f7d", munn: "rett", gammel: 1, hake: 1 },
  harleen: { hud: "#b67a4d", haar: "#1f1816", fris: "flette", klaer: "#e08a3c", munn: "ler" },
  jaswinder: { hud: "#ae7246", haar: "#2b2422", fris: "turban", turban: "#24437a", klaer: "#6e7f5a", munn: "smil", skjegg: "#2b2422", voksen: 1 },
  ruth: { hud: "#f1cfb4", haar: "#ece8e2", fris: "kroller", klaer: "#8a6aa6", munn: "smil", gammel: 1, briller: "#7a4a2a" },
  eskil: { hud: "#f4d2b3", haar: "#b98544", fris: "bust", klaer: "#4f8a5c", munn: "skjev", fregner: 1 },
  halima: { hud: "#8d5a3b", haar: "#1f1816", fris: "hijab", turban: "#1f7a78", klaer: "#2f3b52", munn: "smil", voksen: 1 },
  marisol: { sko: "#f4f1ea", hud: "#d7a072", haar: "#231c1c", fris: "knute", klaer: "#dbe9ef", munn: "smil", voksen: 1, kors: 1 },
  thivya: { hud: "#92603c", haar: "#1c1614", fris: "langt", klaer: "#d9a72e", munn: "smil" },
  ammamma: { hud: "#8a5737", haar: "#b9b3ab", fris: "midtskill", klaer: "#a83a6b", munn: "smil", gammel: 1, pottu: 1, sari: 1 },
  berit: { hud: "#f0cbab", haar: "#b8b2aa", fris: "pigg", klaer: "#c9533f", munn: "ler", gammel: 1, briller: "#b5302a", ring: 1 },
  ellemaret: { hud: "#f0caa6", haar: "#6b4527", fris: "lugg", klaer: "#2f62a0", munn: "smil", voksen: 1 },
  asmerom: { hud: "#6f452c", haar: "#2a2321", fris: "tett", klaer: "#8a9a58", munn: "rett", bart: "#2a2321", voksen: 1 },
  luwam: { hud: "#7a4c30", haar: "#1c1614", fris: "dotter", klaer: "#e6e0ee", munn: "ler" },
  nok: { hud: "#d9a878", haar: "#1f1a1c", fris: "bob", klaer: "#3f8f86", munn: "smil", voksen: 1 },
  erlend: { hud: "#f3cdb0", haar: "#a8532c", fris: "topp", klaer: "#77706a", munn: "rett", skjegg: "#a8532c", voksen: 1 },
  jonny: { hud: "#d9a67c", haar: "#2b2320", fris: "hatt", turban: "#4a382c", klaer: "#7a2f38", munn: "skjev", bart: "#2b2320", voksen: 1 },
  oddvar: { hud: "#eec3a0", haar: "#efebe4", fris: "bakover", klaer: "#a8483a", munn: "skjev", gammel: 1, bryn: 1, rutet: 1 },
  daniela: { hud: "#e3b48c", haar: "#5a3822", fris: "krollangt", klaer: "#5b7fb0", munn: "smil", voksen: 1 },
  solveig: { hud: "#f3d0b2", haar: "#d6bd8f", fris: "bob", klaer: "#4f6f9a", munn: "smil", gammel: 1 },
  janne: { hud: "#f2cdac", haar: "#8f5f33", fris: "hale", klaer: "#d28a5a", munn: "smil", voksen: 1 },
};
// Origo er nederst på halsen. Hodet er ca. 80 bredt, og alt går fra -128 til 62
const byste = (n, o = {}) => {
  const q = { ...(typeof n === "string" ? FOLK[n] : n), ...o }, h = q.haar, hm = mork(h, h === "#1c1614" || h === "#1f1816" ? 1.9 : .8), hud = q.hud, m = mork(hud, .82), d = q.klaer, dm = mork(d, .82), t = q.turban, f = q.fris;
  const bak = {
    flette: P("M-37 -84C-46 -50 -40 -16 -28 -6H28C40 -16 46 -50 37 -84Z", h), langt: P("M-38 -86C-54 -44 -50 0 -46 26H46C50 0 54 -44 38 -86Z", h), krollangt: [[-40, -70], [-46, -48], [-46, -26], [-40, -6], [40, -70], [46, -48], [46, -26], [40, -6], [-34, 8], [34, 8]].map(p => C(p[0], p[1], 15, h)).join("") + R(-36, -80, 72, 80, h),
    bob: P("M-40 -78C-48 -50 -46 -26 -40 -18H40C46 -26 48 -50 40 -78Z", h), knute: C(0, -120, 15, h), topp: C(0, -118, 12, h), hale: P("M20 -96C56 -92 56 -40 44 -14C36 -30 34 -50 24 -66Z", h), dotter: C(-38, -98, 17, h) + C(38, -98, 17, h), midtskill: C(0, -26, 0, h) + E(0, -40, 30, 14, h),
    hijab: P("M-46 -66C-46 -112 -24 -124 0 -124C24 -124 46 -112 46 -66C46 -30 56 -4 62 18H-62C-56 -4 -46 -30 -46 -66Z", t),
  }[f] || "";
  const topp = {
    luelugg: P("M-37 -72C-42 -60 -40 -50 -36 -44L-33 -62Z", h) + P("M37 -72C42 -60 40 -50 36 -44L33 -62Z", h) + P("M-42 -78C-44 -108 -22 -118 2 -118C28 -118 46 -104 44 -80Q0 -92 -42 -78Z", "#6b6f5a") + P("M-46 -76Q0 -94 50 -78Q40 -68 0 -76Q-30 -76 -46 -76Z", "#565a48"),
    flette: P("M-37 -58C-46 -96 -24 -112 0 -112C24 -112 46 -96 37 -58C32 -78 16 -92 0 -94C-16 -92 -32 -78 -37 -58Z", h) + L("M0 -110V-95", hm, 2) + G(36, -24, 1, [0, 1, 2, 3, 4].map(i => E(i * 1.6, i * 13, 9 - i * .8, 8.5, i % 2 ? h : mork(h, 1.35))).join("") + R(1, 58, 11, 5, q.sloyfe || "#e0b23c", 2)),
    turban: P("M-43 -72C-50 -104 -28 -132 0 -132C28 -132 50 -104 43 -72C34 -86 18 -92 0 -92C-18 -92 -34 -86 -43 -72Z", t) + L("M-42 -82Q-14 -104 6 -130M-40 -94Q-16 -112 -4 -129M42 -82Q14 -100 -6 -126M41 -94Q22 -106 8 -122", mork(t, 1.45), 2.4) + P("M-9 -94L0 -106L9 -94Z", mork(t, 1.7)),
    kroller: [[-34, -78], [-36, -62], [-26, -94], [-10, -104], [8, -106], [24, -98], [34, -82], [37, -64]].map(p => C(p[0], p[1], 13, h)).join("") + [[-18, -96], [0, -100], [16, -96]].map(p => C(p[0], p[1], 11, mork(h, .95))).join(""),
    bust: P("M-38 -60C-48 -90 -36 -108 -22 -108C-24 -114 -10 -120 0 -114C8 -122 26 -116 28 -106C42 -102 46 -82 38 -60C36 -72 32 -80 26 -82L18 -90L10 -80L0 -91L-10 -80L-18 -88C-30 -84 -36 -72 -38 -60Z", h),
    hijab: P("M-46 -60C-48 -112 -24 -124 0 -124C24 -124 48 -112 46 -60C44 -26 24 0 2 6C-22 2 -44 -26 -46 -60ZM-33 -62C-33 -32 -18 -9 0 -9C18 -9 33 -32 33 -62C33 -88 20 -98 0 -98C-20 -98 -33 -88 -33 -62Z", t, 0, S, 'fill-rule="evenodd"') + L("M-30 -14Q-6 18 34 14M-40 -28Q-20 8 6 18", mork(t, .8), 2.6),
    knute: P("M-38 -58C-46 -96 -24 -112 0 -112C24 -112 46 -96 38 -58C34 -84 20 -92 6 -93C-14 -92 -34 -84 -38 -58Z", h) + L("M-12 -116Q0 -106 12 -116", hm, 2.4),
    langt: P("M-38 -52C-50 -96 -26 -113 0 -113C26 -113 50 -96 38 -52C36 -76 20 -92 2 -98C-18 -92 -36 -76 -38 -52Z", h),
    midtskill: P("M-37 -60C-44 -96 -22 -110 0 -110C22 -110 44 -96 37 -60C32 -80 16 -90 0 -98C-16 -90 -32 -80 -37 -60Z", h) + L("M0 -109V-99", m, 2),
    pigg: P("M-38 -62L-46 -84L-36 -86L-38 -104L-24 -100L-18 -116L-6 -106L4 -120L12 -106L26 -114L28 -100L42 -102L38 -86L47 -80L38 -62C36 -78 24 -88 0 -88C-24 -88 -36 -78 -38 -62Z", h),
    lugg: P("M-39 -40C-50 -92 -28 -114 0 -114C28 -114 50 -92 39 -40C37 -56 35 -66 32 -72H-32C-35 -66 -37 -56 -39 -40Z", h) + L("M-38 -82Q0 -92 38 -82", "#c9463a", 6),
    tett: P("M-37 -64C-44 -98 -22 -110 0 -110C22 -110 44 -98 37 -64C34 -80 28 -87 0 -87C-28 -87 -34 -80 -37 -64Z", h),
    dotter: P("M-37 -62C-44 -98 -22 -110 0 -110C22 -110 44 -98 37 -62C32 -82 18 -90 0 -96C-18 -90 -32 -82 -37 -62Z", h) + L("M0 -108V-97", m, 2) + E(-28, -92, 6, 3.4, "#e0b23c") + E(28, -92, 6, 3.4, "#e0b23c"),
    bob: P("M-40 -36C-52 -92 -28 -114 0 -114C28 -114 52 -92 40 -36C38 -62 32 -78 12 -88C-6 -78 -32 -76 -40 -36Z", h),
    topp: P("M-37 -62C-44 -96 -22 -110 0 -110C22 -110 44 -96 37 -62C34 -84 18 -94 0 -94C-18 -94 -34 -84 -37 -62Z", h) + L("M-10 -112Q0 -104 10 -112", hm, 2.4),
    hatt: P("M-37 -58C-40 -72 -38 -84 -34 -88H34C38 -84 40 -72 37 -58L32 -76H-32Z", h) + P("M-32 -90C-34 -126 -14 -124 0 -118C14 -124 34 -126 32 -90Z", t) + R(-32, -98, 64, 9, mork(t, .6)) + E(0, -89, 54, 9, t),
    bakover: P("M-37 -64C-46 -100 -20 -112 2 -111C28 -110 44 -96 37 -64C36 -82 30 -94 10 -97C-14 -98 -32 -88 -37 -64Z", h),
    krollangt: [[-34, -80], [-28, -96], [-12, -106], [6, -107], [22, -100], [33, -84]].map(p => C(p[0], p[1], 14, h)).join(""),
    hale: P("M-38 -58C-46 -96 -24 -112 0 -112C24 -112 46 -96 38 -58C34 -78 24 -90 -6 -96C-22 -90 -34 -80 -38 -58Z", h),
  }[f] || "";
  const krage = q.sari ? P("M-58 62C-54 24 -34 10 -14 5L30 62Z", mork(d, 1.25)) + L("M-14 6L32 62", "#e6bd4e", 5) : q.kors ? P("M-18 4L0 24L18 4L12 0H-12Z", hud) + L("M-14 4Q0 26 14 4", "#c79a3c", 1.6) + L("M0 17V26M-3.5 20H3.5", "#c79a3c", 2) : q.voksen || q.gammel ? P("M-22 4L-6 22L0 12L6 22L22 4L14 -1H-14Z", dm) : P("M-20 5Q0 26 20 5L14 0H-14Z", dm);
  return bak + P("M-14 -26V8Q0 18 14 8V-26Z", m) + P("M-66 62C-66 28 -46 12 -20 4Q0 18 20 4C46 12 66 28 66 62Z", d) + (q.rutet ? L("M-44 18V62M-22 8V62M22 8V62M44 18V62M-62 40H62", mork(d, .75), 3) : "") + krage
    + (f === "hijab" ? "" : E(-37, -56, 7, 9.5, hud) + E(37, -56, 7, 9.5, hud)) + P(q.hake ? "M-37 -68C-37 -96 -22 -106 0 -106C22 -106 37 -96 37 -68C37 -38 28 -12 0 -10C-28 -12 -37 -38 -37 -68Z" : "M-37 -68C-37 -96 -22 -106 0 -106C22 -106 37 -96 37 -68C37 -36 18 -10 0 -10C-18 -10 -37 -36 -37 -68Z", hud)
    + `<g opacity=".35">${E(-22, -42, 7, 4.5, "#d9603f")}${E(22, -42, 7, 4.5, "#d9603f")}</g>` + (q.fregner ? [[-25, -46], [-19, -42], [-13, -46], [25, -46], [19, -42], [13, -46]].map(p => C(p[0], p[1], 1.4, mork(hud, .7))).join("") : "")
    + (q.skjegg ? P("M-37 -58C-38 -28 -22 -2 0 -1C22 -2 38 -28 37 -58C32 -44 24 -40 14 -41Q0 -46 -14 -41C-24 -40 -32 -44 -37 -58Z", q.skjegg) : "")
    + (q.oye === "lukket" ? L("M-21 -57Q-15 -52 -9 -57M9 -57Q15 -52 21 -57", S, 2.6) : E(-15, -58, 3.7, 4.8, "#2a211b") + E(15, -58, 3.7, 4.8, "#2a211b") + C(-13.7, -59.8, 1.4, "#fff") + C(16.3, -59.8, 1.4, "#fff")) + L("M-22 -69Q-15 -73 -8 -69M8 -69Q15 -73 22 -69", q.bryn ? h : q.gammel ? mork(h, .72) : hm === h ? S : mork(h, .9), q.bryn ? 5.5 : 3) + L("M-1 -56Q5 -45 -2 -43", mork(hud, .7), 2.4)
    + { smil: L("M-11 -31Q0 -22 11 -31", "#7a3029", 2.8), ler: P("M-12 -33Q0 -31 12 -33Q9 -20 0 -20Q-9 -20 -12 -33Z", "#7a3029") + P("M-9.5 -32.4Q0 -31 9.5 -32.4L8 -28.6Q0 -27.6 -8 -28.6Z", "#fff"), rett: L("M-9 -29H9", "#7a3029", 2.8), skjev: L("M-9 -28Q2 -25 11 -32", "#7a3029", 2.8), o: E(0, -28, 5, 6, "#7a3029"), trist: L("M-10 -26Q0 -33 10 -26", "#7a3029", 2.8) }[q.munn || "smil"]
    + (q.bart ? P("M-16 -35Q-8 -42 0 -38Q8 -42 16 -35Q8 -33 0 -35Q-8 -33 -16 -35Z", q.bart) : "") + (q.gammel ? L("M-30 -51l-5 3M30 -51l5 3M-19 -38q-4 4 -4 9M19 -38q4 4 4 9", mork(hud, .76), 1.8) : "") + topp
    + (q.pottu ? C(0, -76, 3, "#b5203a") : "") + (q.briller ? R(-27, -68, 23, 19, "#ffffff44", 8, 2.6, q.briller) + R(4, -68, 23, 19, "#ffffff44", 8, 2.6, q.briller) + L("M-4 -60H4M-27 -60L-36 -62M27 -60L36 -62", q.briller, 2.4) : "") + (q.ring ? C(-39, -42, 4.4, "none", 2.2, "#d9a72e") + C(39, -42, 4.4, "none", 2.2, "#d9a72e") : "");
};
const portrett = (n, o = {}) => fig(170, 170, klipp(`<circle cx="85" cy="85" r="83"/>`, R(0, 0, 170, 170, o.bg || "#d8e6c8") + P("M0 128Q50 112 100 126T170 118V170H0Z", "#a9c78c") + G(85, 124, .98, byste(n, o.ny))) + C(85, 85, 82, "none", 3, S), { maks: o.maks || 120, alt: o.alt || "Portrett" });
// Skiltet foran hver parsell: portrett, nummer, navn og det som vokser der
const skilt = (n, tall, navn, linjer, o = {}) => fig(230, 272, R(104, 200, 22, 72, FA.trem) + klipp(`<path d="M14 190V96C14 40 60 8 115 8S216 40 216 96V190Z"/>`, R(0, 0, 230, 200, o.bg || "#dbe9cb") + P("M0 150Q60 128 120 146T230 134V200H0Z", "#a7c589") + (n ? G(115, 146, 1.04, byste(n)) : TX(115, 140, "?", { s: 92, f: "#ffffffcc", v: 800 }))) + L("M14 190V96C14 40 60 8 115 8S216 40 216 96V190Z", S, 3) + R(4, 178, 222, 74, "#c08a58", 7, 3) + L("M56 188H214M14 243H60M170 244H216", "#a9764a", 2) + C(30, 200, 17, FA.hvit, 2.6) + TX(30, 206.5, tall, { s: 18, v: 800 }) + TX(124, 207, navn, { s: 21, v: 800 }) + TL(115, 233, linjer, { s: 15.5, v: 700 }), { maks: 210, alt: `Skilt til parsell ${tall}: ${navn}` });

/* ---------- Hele folk ----------  origo mellom føttene, ca. 200 høye. v og h: [overarm, underarm] i grader fra rett ned, positiv ut fra kroppen */
const lem = (x, y, a, b, l1, l2, f, hud, w, s) => { const r = Math.PI / 180, x1 = x + s * Math.sin(a * r) * l1, y1 = y + Math.cos(a * r) * l1, x2 = x1 + s * Math.sin(b * r) * l2, y2 = y1 + Math.cos(b * r) * l2; return L(`M${rd(x)} ${rd(y)}L${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, hud, w) + L(`M${rd(x)} ${rd(y)}L${rd(x1)} ${rd(y1)}L${rd(x1 + (x2 - x1) * .5)} ${rd(y1 + (y2 - y1) * .5)}`, f, w + 4) + C(x2, y2, w * .62, hud); };
const kropp = (n, o = {}) => { const q = { ...(typeof n === "string" ? FOLK[n] : n), ...o.ny }, d = q.klaer, v = o.v || [12, 6], h = o.h || [12, 6], bk = o.bukse || "#4a4f63", sk = o.sko || q.sko || "#3a2f28", kn = o.kne;
  const ben = kn ? P("M-26 -58Q-46 -30 -34 -8L-6 -4L0 -30L6 -4L34 -8Q46 -30 26 -58Z", bk) + E(-20, -3, 17, 6, sk) + E(20, -3, 17, 6, sk) : o.skjort ? P("M-24 -80L-34 -14Q0 -6 34 -14L24 -80Z", o.skjort) + E(-13, -5, 12, 6, sk) + E(13, -5, 12, 6, sk) : L("M-12 -76L-13 -12M12 -76L13 -12", bk, 20) + E(-16, -5, 13, 6.5, sk) + E(16, -5, 13, 6.5, sk);
  const hode = byste(q).replace(/<path d="M-66 62.*?\/>/, "");
  return E(0, 1, 40, 6, "#00000022") + ben + (o.bakarm ? lem(-27, -128, v[0], v[1], 30, 27, d, q.hud, 10, -1) : "") + P("M-14 -140Q-32 -136 -34 -120L-28 -70Q0 -62 28 -70L34 -120Q32 -136 14 -140Q0 -130 -14 -140Z", d) + (q.sari ? P("M-31 -128L26 -70L-28 -70Z", mork(d, 1.25)) + L("M-24 -134L28 -74", "#e6bd4e", 3.4) : "") + (o.forkle ? P("M-17 -118H17L22 -48H-22Z", o.forkle) : "") + G(0, -136, .62, hode) + (o.bakarm ? "" : lem(-28, -126, v[0], v[1], 30, 27, d, q.hud, 10, -1)) + lem(28, -126, h[0], h[1], 30, 27, d, q.hud, 10, 1); };

/* ---------- Planter og ting ---------- */
const blad = (x, y, k, v, f = "#5c9148") => G(x, y, k, P("M0 0C-9 -10 -8 -26 0 -36C8 -26 9 -10 0 0Z", f) + L("M0 -2V-30", mork(f, .75), 1.4), v);
const kaal = (x, y, k, f = "#7fae62") => G(x, y, k, C(0, 0, 15, mork(f, .78)) + [0, 60, 120, 180, 240, 300].map(v => `<g transform="rotate(${v})">` + E(0, -8, 7, 9, f) + "</g>").join("") + C(0, 0, 6, mork(f, 1.25)));
const lok = (x, y, k) => G(x, y, k, L("M-2 -8Q-8 -26 -14 -34M0 -8V-40M2 -8Q8 -26 13 -36", "#5f9a4c", 4) + P("M0 -12C14 -8 16 10 0 14C-16 10 -14 -8 0 -12Z", "#d59a4a") + L("M0 -10V12M-6 -7Q-9 4 -3 12M6 -7Q9 4 3 12", "#b0762f", 1.6));
const tomat = (x, y, k) => G(x, y, k, L("M0 0V-62", FA.trem, 4) + [[-12, -14, -50], [12, -22, 50], [-12, -36, -45], [11, -46, 45], [0, -56, 0]].map(q => blad(q[0] * .3, q[1], .7, q[2])).join("") + [[-11, -10], [11, -16], [-9, -32], [9, -36]].map(p => C(p[0], p[1], 6.5, "#d2452f")).join(""));
const tagetes = (x, y, k, f = "#f09a2a") => G(x, y, k, L("M0 0V-22", "#4f7f3f", 3) + [0, 45, 90, 135, 180, 225, 270, 315].map(v => `<g transform="translate(0 -26) rotate(${v})">` + E(0, -7, 4.6, 6.5, f) + "</g>").join("") + C(0, -26, 5, mork(f, .75)));
const tuster = (x, y, k, f = "#6fa052") => G(x, y, k, L("M-7 0Q-10 -14 -17 -20M-3 0Q-4 -18 -8 -27M0 0V-29M3 0Q5 -18 9 -26M7 0Q10 -13 17 -18", f, 3));
const rug = (x, y, k, f = "#d3ab52") => G(x, y, k, L("M0 0Q3 -110 -2 -190", mork(f, .9), 3) + L("M0 -60Q16 -84 26 -86M-1 -100Q-16 -124 -24 -124", mork(f, .85), 3) + G(-2, -186, 1, [0, 1, 2, 3, 4, 5].map(i => P(`M0 ${-i * 8}q-9 -5 -7 -14q8 4 7 14M0 ${-i * 8}q9 -5 7 -14q-8 4 -7 14`, f) + L(`M-6 ${-12 - i * 8}l-8 -14M6 ${-12 - i * 8}l8 -14`, mork(f, .9), 1.1)).join("") + L("M0 -46V-66", mork(f, .9), 1.2), -8));
const kanne = (x, y, k, f = "#5f8f7a", v = 0) => G(x, y, k, L("M-20 -34Q-42 -34 -36 -8L-22 -4", mork(f, .75), 5) + P("M-22 -42H20L24 0H-26Z", f) + P("M20 -14L52 -44L56 -38L24 -2Z", f) + P("M46 -50L62 -38L57 -32L42 -46Z", mork(f, .8)) + L("M-22 -42Q0 -66 20 -42", mork(f, .75), 5) + E(-1, -42, 21, 5, mork(f, .6)) + R(-24, -24, 47, 5, mork(f, .85)), v);
const botte = (x, y, k, f = "#b9c3c8") => G(x, y, k, L("M-22 -36Q0 -74 22 -36", "#6a6f72", 3) + P("M-24 -38H24L18 0H-18Z", f) + E(0, -38, 24, 6, mork(f, .7)) + L("M-22 -26H22M-20 -14H20", mork(f, .8), 2));
const sky = (x, y, k, f = "#fff", o = .9) => G(x, y, k, `<g opacity="${o}">` + E(0, 0, 60, 18, f) + C(-22, -12, 20, f) + C(8, -20, 26, f) + C(34, -8, 17, f) + "</g>");
const tre = (x, y, k, f = "#6c9a55") => G(x, y, k, P("M-7 0Q-3 -40 -5 -64H7Q3 -40 8 0Z", FA.trem) + C(0, -98, 38, mork(f, .85)) + C(-24, -84, 26, f) + C(24, -88, 28, f) + C(2, -116, 28, mork(f, 1.12)));
const muren = (x, y, b, h, fro = 3) => { const r = slump(fro), ut = [R(x, y, b, h, "#8f887c")]; for (let j = 0; j < h / 24; j++) for (let i = -1; i < b / 44; i++) { const w = 38 + r() * 8, X = x + i * 44 + (j % 2 ? 20 : 0), a = Math.max(x, X), z = Math.min(x + b, X + w); if (z - a > 6) ut.push(R(a + 1.5, y + j * 24 + 2, z - a - 3, Math.min(20, y + h - (y + j * 24) - 3), mork("#b5ada0", .88 + r() * .28), 5)); } return ut.join(""); };
const flamme = (x, y, k = 1) => G(x, y, k, P("M0 0C-9 -7 -5 -17 0 -26C6 -17 9 -7 0 0Z", "#f5a42e") + P("M0 -2C-4 -6 -2 -11 0 -15C3 -11 4 -6 0 -2Z", "#fff0b8"));
const brakka = (x, y, k) => G(x, y, k, R(0, -92, 190, 92, "#a9483a") + [...Array(10)].map((_, i) => L(`M${i * 19 + 9} -92V0`, "#8f3a2f", 2)).join("") + P("M-14 -90L95 -142L204 -90Z", "#54493f") + R(24, -66, 48, 66, "#6d5a3f", 2) + C(64, -32, 3, "#e0c070") + R(102, -68, 64, 38, "#cfe0e6", 0, 4, FA.hvit) + L("M134 -68V-30", FA.hvit, 4));
// Vanntanken: hvor mange liter som er igjen av 15 000
const tank = (l, o = {}) => { const hh = 170 * l / 15000, y = 206; return fig(330, 250, P("M34 28Q34 12 60 12H206Q232 12 232 28V210H34Z", "#dfe5e6", 3) + klipp(`<path d="M37 30Q37 15 60 15H206Q229 15 229 30V${y + 1}H37Z"/>`, R(37, y - hh, 193, hh + 2, FA.vann) + L(`M37 ${rd(y - hh)}q16 -7 32 0t32 0t32 0t32 0t32 0t32 0`, "#bfe0ee", 4)) + L("M34 80H232M34 146H232", "#a9b3b5", 2) + R(24, 208, 218, 14, FA.trem, 3) + R(40, 222, 16, 22, FA.trem) + R(210, 222, 16, 22, FA.trem) + L("M34 188H8V202", "#6a6f72", 7) + [0, 5000, 10000, 15000].map(t => L(`M232 ${y - 170 * t / 15000}h12`, "var(--ink)", 2.4) + (t || 1 ? TX(248, y - 170 * t / 15000 + (t ? 5 : -4), t ? t / 1000 + " 000" : "0", { a: "start", s: 15, f: "var(--ink)", v: 600 }) : "")).join("") + TX(133, hh > 60 ? y - hh / 2 + 8 : y - hh - 14, o.tekst || `${String(l).replace(/(\d)(\d{3})$/, "$1 $2")} liter`, { s: 23, v: 800, f: hh > 60 ? "#fff" : S }), { maks: o.maks || 300, alt: `Vanntanken med ${l} liter av 15 000` }); };

/* ---------- Hagen sett ovenfra ----------  to rader med sju parseller. o.tid gir fargene, o.vis hvilke som løftes fram */
const AARET = { mars: ["#c3b796", "#7d614a", 0], april: ["#b5bd86", "#775a42", 1], mai: ["#9fbe7c", "#70543d", 2], juni: ["#8fb96d", "#6b4f38", 3], juli: ["#d0bb77", "#9a7a55", 3], august: ["#d8bd74", "#a5835b", 2], regn: ["#8fae7a", "#5f4632", 3], hoest: ["#b9ab6a", "#6b4f38", 2] };
const BED = [null, ["bonne", "#6f9f4f"], ["lok", "#7aa85a"], ["rose", "#c95a78"], ["gresskar", "#e08a2c"], ["mynte", "#5fa87c"], ["sot", "#7f9f4c"], ["tagetes", "#f0982c"], ["blom", "#8a6cc0"], ["kvann", "#a9c25c"], ["hvitlok", "#9fb58a"], ["basil", "#4f8f4f"], ["potet", "#7f9a58"], ["tust", "#7fae5a"], ["bar", "#c43f4f"]];
const bed = (i, x, y, b, h, tid, fro) => { const [, jord, mengde] = AARET[tid], r = slump(i * 7 + fro), f = i === 13 && !["juli", "august", "regn"].includes(tid) ? null : BED[i][1], torr = ["juli", "august"].includes(tid) && i !== 13; let ut = R(x, y, b, h, i === 13 && ["juni", "juli", "august", "regn"].includes(tid) ? "#4a4038" : jord, 5) + [1, 2, 3].map(j => L(`M${x + 6} ${rd(y + h * j / 4)}H${x + b - 6}`, "#00000022", 3)).join("");
  if (f && mengde) for (let j = 0; j < 3; j++) for (let q = 0; q < 6; q++) { const X = x + b * (q + .7) / 6.4 + r() * 4, Y = y + h * (j + .8) / 3.6 + r() * 4, s = (3 + mengde * 1.5) * (.8 + r() * .4); if (i === 13) ut += L(`M${rd(X)} ${rd(Y)}l-3 -7M${rd(X)} ${rd(Y)}l1 -8M${rd(X)} ${rd(Y)}l5 -6`, f, 2); else ut += C(X, Y, rd(s), torr ? "#a89a55" : "#6d9a4e") + (mengde > 1 ? C(X + 1, Y - 1, rd(s * .5), torr ? mork(f, .92) : f) : ""); } return ut; };
const hage = (o = {}) => { const b = 1000, h = 262, tid = o.tid || "mai", [gress] = AARET[tid], vis = o.vis || [], ut = [R(0, 0, b, h, gress)], r = slump(41);
  for (let i = 0; i < 90; i++) ut.push(L(`M${rd(r() * b)} ${rd(r() * h)}l3 -6`, mork(gress, .9), 2)); ut.push(muren(0, 0, b, 24, 5), R(0, 124, 860, 24, "#dcc9a2"), R(836, 24, 24, 238, "#dcc9a2"));
  for (let i = 1; i <= 14; i++) { const k = (i - 1) % 7, x = 14 + k * 117, y = i < 8 ? 34 : 154, w = 106, hh = 86; ut.push(bed(i, x, y, w, hh, tid, 3)); if (vis.includes(i)) ut.push(R(x - 4, y - 4, w + 8, hh + 8, "none", 8, 5, "#fff"), R(x - 4, y - 4, w + 8, hh + 8, "none", 8, 2, S)); ut.push(C(x + 15, i < 8 ? y + hh - 13 : y + 14, 12, FA.hvit, 2), TX(x + 15, i < 8 ? y + hh - 8 : y + 19, i, { s: 14, v: 800 })); }
  ut.push(R(878, 40, 104, 74, "#a9483a", 3), L("M878 77H982", "#7f3329", 4), TX(930, 66, "brakka", { s: 16, f: "#fff" }), C(930, 198, 42, "#cdd5d7", 4, "#8d989b"), C(930, 198, 34, FA.vann), TX(930, 204, "tanken", { s: 16, f: "#fff" }));
  if (tid === "mars") for (let i = 0; i < 26; i++) ut.push(E(r() * b, 30 + r() * 230, 9 + r() * 15, 4 + r() * 4, "#ffffffb0")); if (tid === "regn") for (let i = 0; i < 150; i++) { const x = rd(r() * b), y = rd(r() * h); ut.push(L(`M${x} ${y}l-4 13`, "#e4f1f6cc", 1.8)); }
  return scene(b, h, ut.join("") + (o.over || ""), { alt: o.alt || "Nonnehagen sett ovenfra, med fjorten parseller, brakka og vanntanken.", maks: 1000 }); };
// Sporene ved parsell 13: hver tegning i 120 x 120, origo i midten
const SPOR = {
  tresko: L("M0 0", S, 0) + [[-18, 6], [18, -8]].map(p => G(p[0], p[1], 1, P("M-10 -24Q0 -36 10 -24Q14 -6 9 4H-9Q-14 -6 -10 -24Z", "#4a3524") + R(-9, 9, 18, 15, "#4a3524", 1))).join(""),
  hull: [[-18, 8], [18, -6]].map(p => G(p[0], p[1], 1, P("M-11 -26Q0 -36 11 -24Q14 -4 8 10Q12 28 0 28Q-12 28 -8 10Q-14 -4 -11 -26Z", "#4a3524") + [[-4, -20], [4, -20], [-5, -12], [4, -12], [0, -4], [-3, 14], [3, 14], [0, 21]].map(c => C(c[0], c[1], 2.4, "#a37a55")).join(""))).join(""),
  ring: C(0, 0, 32, "none", 6, "#4a3524") + C(0, 0, 24, "none", 1.6, "#4a352488") + [[-20, 40], [26, 36]].map(p => C(p[0], p[1], 2.5, "#4a3524")).join(""),
  knaer: E(-19, 4, 15, 20, "#4a3524") + E(19, 4, 15, 20, "#4a3524") + E(-19, 2, 9, 13, "#5e4530") + E(19, 2, 9, 13, "#5e4530"),
  mynte: L("M-26 24Q0 6 20 -22", "#3f7a55", 4) + [[-14, 14, -70], [-4, 6, 40], [4, -2, -60], [13, -12, 50], [20, -22, 20]].map(q => blad(q[0], q[1], .72, q[2], "#5fae7f")).join(""),
};
const sporkort = (navn, tekst, o = {}) => fig(190, 214, R(2, 2, 186, 210, FA.papir, 8, 2) + R(12, 12, 166, 136, "#a37a55", 5) + G(95, 80, 1.1, SPOR[navn]) + TL(95, 172, tekst, { s: 16, v: 700, lh: 21, h: HAND }), { maks: o.maks || 170, alt: "Tegning av spor: " + [].concat(tekst).join(" ") });

/* ---------- Oppslagstavla ----------  lapper: { t: tittel, l: [linjer], f: farge, w: bredde } */
const tavle = (l, o = {}) => { const g = 26, kol = o.kol || l.length, w = o.w || 250, lh = 23, rader = []; for (let i = 0; i < l.length; i += kol) rader.push(l.slice(i, i + kol)); const hoy = r => Math.max(...r.map(q => (q.t ? 34 : 8) + q.l.length * lh + 34)), b = kol * w + (kol + 1) * g; let y = g + 6; const inn = rader.map((r, j) => { const h = hoy(r), ut = r.map((q, i) => { const x = g + i * (w + g), v = [-1.6, 1.2, -.7, 1.7][(i + j) % 4], f = q.f || ["#fff6d8", "#e6f0dc", "#f9e0d6", "#dfeaf2"][(i + j) % 4]; return `<g transform="rotate(${v} ${x + w / 2} ${y + h / 2})">` + R(x + 4, y + 5, w, h, "#00000026", 3) + R(x, y, w, h, f, 3) + (q.t ? TX(x + 16, y + 34, q.t, { a: "start", s: 19, v: 800 }) : "") + TL(x + 16, y + (q.t ? 62 : 38), q.l, { a: "start", s: 17, v: 400, lh, h: HAND }) + C(x + w / 2, y + 7, 7, [FA.rod, FA.vann, FA.sol, FA.gronn][(i + j) % 4]) + "</g>"; }).join(""); y += h + g; return ut; }).join(""), r = slump(9);
  return fig(b, y + 6, R(6, 6, b - 12, y - 6, FA.kork, 8, 8, FA.trem) + [...Array(70)].map(() => C(12 + r() * (b - 24), 12 + r() * (y - 18), 1.6, "#b98a55")).join("") + inn, { maks: o.maks || Math.min(b, 820), alt: "Oppslagstavla: " + l.map(q => (q.t ? q.t + ": " : "") + q.l.join(" ")).join(". ") }); };

/* ---------- Oppsett for begreper ---------- */
const kortrad = (l, o = {}) => { const n = l.length, k = o.kol || n, w = o.w || 220, h = o.h || 190, g = 16, r = Math.ceil(n / k); return fig(k * w + (k - 1) * g, r * h + (r - 1) * g, l.map((q, i) => G((i % k) * (w + g), Math.floor(i / k) * (h + g), 1, R(1.5, 1.5, w - 3, h - 3, q.f || FA.papir, 14, 2) + (q.t ? TL(w / 2, 32, q.t, { s: q.ts || 19, v: 800, lh: 22 }) : "") + (q.i ? G(w / 2, h * (o.midt || .52), q.k || 1, q.i) : "") + (q.u ? TL(w / 2, h - 14 - ([].concat(q.u).length - 1) * 20, q.u, { s: 16, v: 600, lh: 20 }) : ""))).join(""), { maks: o.maks || 860, alt: o.alt || l.map(q => [].concat(q.t || [], q.u || []).join(" ")).join(". ") }); };
// Steg på en sti: runde felt med tall og tekst under
const sti = (l, o = {}) => { const n = l.length, w = o.w || 190, b = n * w, h = o.h || 176, r = o.r || 34; return fig(b, h, L(l.map((_, i) => `${i ? "L" : "M"}${w * (i + .5)} ${46 + (i % 2) * 14}`).join(""), "#c9a878", 13) + L(l.map((_, i) => `${i ? "L" : "M"}${w * (i + .5)} ${46 + (i % 2) * 14}`).join(""), "#fffdf7", 2.6, 'stroke-dasharray="2 11"') + l.map((q, i) => { const x = w * (i + .5), y = 46 + (i % 2) * 14, t = [].concat(q[1] === undefined ? q : q[1]); return C(x, y, r, ["#4f7f3f", "#b65a3c", "#3f7f9f", "#7b5c98", "#b9812a", "#2f6b5a"][i % 6]) + TX(x, y + 9, q[1] === undefined ? i + 1 : q[0], { s: String(q[0]).length > 2 && q[1] !== undefined ? 20 : 27, v: 800, f: "#fff" }) + TL(x, y + r + 25, t, { s: o.s || 17, v: 700, lh: 21, f: "var(--ink)" }); }).join(""), { maks: o.maks || Math.min(b, 860), alt: l.map(q => [].concat(q[1] === undefined ? q : [q[0], q[1]]).flat().join(" ")).join(", så ") }); };
// To store blader med en del felles
const toBlad = (na, a, nb, c, begge, o = {}) => fig(860, 336, P("M16 186C40 26 430 6 604 186C430 366 40 346 16 186Z", "#cfe3c0") + `<path d="M844 186C820 26 430 6 256 186C430 366 820 346 844 186Z" fill="#f3d2a4" fill-opacity=".72"/>` + TX(150, 28, na, { s: 23, v: 800, f: "var(--ink)" }) + TX(710, 28, nb, { s: 23, v: 800, f: "var(--ink)" }) + TX(430, 28, "Begge", { s: 21, v: 800, f: "var(--ink)" }) + [[176, a], [684, c], [430, begge]].map(([x, l]) => TL(x, 193 - (l.length - 1) * 14, l, { s: 18, v: 600, lh: 28 })).join(""), { maks: 740, alt: o.alt || `${na}: ${a.join(", ")}. ${nb}: ${c.join(", ")}. Begge: ${begge.join(", ")}.` });
// Tidslinje som en gren: [[år, [linjer]], …]
const gren = (l, o = {}) => { const b = o.b || 1000, n = l.length, h = o.h || 288, m = h / 2, x = i => 112 + i * (b - 224) / (n - 1); return fig(b, h, L(`M14 ${m + 4}Q${b * .3} ${m - 6} ${b * .55} ${m + 3}T${b - 14} ${m - 2}`, FA.trem, 10) + l.map(([a, t], i) => { const opp = i % 2 === 0, r = [].concat(t), f = ["#4f7f3f", "#b65a3c", "#2f7391", "#7b5c98", "#a06a14", "#2f6b5a"][i % 6]; return L(`M${rd(x(i))} ${m}V${opp ? m - 22 : m + 22}`, FA.trem, 5) + blad(x(i) + 2, opp ? m - 14 : m + 14, .7, opp ? 74 : 106, "#7fae62") + C(x(i), m, 9, f, 2.4, "#fff") + TX(x(i), opp ? m - 44 - r.length * 24 : m + 56, a, { s: 27, v: 800, f }) + TL(x(i), opp ? m - 14 - r.length * 24 : m + 82, r, { s: 20, v: 600, lh: 24, f: "var(--ink)" }); }).join(""), { maks: o.maks || 900, alt: l.map(([a, t]) => `${a}: ${[].concat(t).join(" ")}`).join(". ") }); };
// Skala fra for lite til for mye, med midten i grønt
const vekt = (l, o = {}) => { const b = 900, rh = 62, h = 44 + l.length * rh; return fig(b, h, ["For lite", "Passe", "For mye"].map((t, i) => TX(150 + i * 300, 24, t, { s: 19, v: 800, f: "var(--ink)" })).join("") + l.map((r, j) => { const y = 38 + j * rh; return R(4, y, b - 8, rh - 12, "#f0d9c6", 25) + R(300, y, 300, rh - 12, "#a9cb8c", 25) + r.map((t, i) => t === "?" ? L(`M${90 + i * 300} ${y + 36}h120`, S, 2.4) : TX(150 + i * 300, y + 32, t, { s: 20, v: 700 })).join(""); }).join(""), { maks: o.maks || 700, alt: l.map(r => r.join(", ")).join(". ") }); };
/* ---------- Forsiden ---------- */
const byen = (y, f, fro = 7) => { const r = slump(fro); let x = -10, ut = ""; while (x < 1010) { const b = 34 + r() * 46, h = 34 + r() * 74; ut += R(x, y - h, b, h + 4, f) + [...Array(Math.floor(h / 22))].map((_, j) => [...Array(Math.floor(b / 17))].map((_, i) => r() > .55 ? R(x + 7 + i * 16, y - h + 9 + j * 20, 6, 8, "#ffe3a0") : "").join("")).join(""); x += b + r() * 10; } return ut + G(300, y, 1, R(-13, -118, 26, 118, f) + P("M-16 -118L0 -178L16 -118Z", f) + L("M0 -178V-192M-5 -187H5", f, 3)) + G(610, y, 1, P("M-34 -70Q-34 -116 0 -126Q34 -116 34 -70V0H-34Z", f) + R(44, -140, 11, 140, f) + P("M42 -140Q49 -160 57 -140Z", f)); };
// Ei side fra hageboka, til sammendragene: [tekst] eller [tekst, "strek"] for overstrøket
const notat = (tittel, l, o = {}) => { const h = 96 + l.length * 38; return fig(720, h, R(6, 6, 708, h - 12, "#3f6f9a", 12, 3) + R(18, 14, 690, h - 28, "#fffdf4", 6, 2) + l.map((_, i) => L(`M30 ${98 + i * 38}H696`, "#cfdfe8", 1.6)).join("") + L(`M84 16V${h - 16}`, "#e2a79c", 2) + [0, 1, 2].map(i => C(50, 40 + i * (h - 80) / 2, 8, "#d9d2bd", 1.6)).join("") + TX(104, 56, tittel, { a: "start", s: 25, v: 700, h: HAND }) + l.map((t, i) => TX(104, 91 + i * 38, t, { a: "start", s: 21, v: 400, h: HAND })).join("") + (o.f || ""), { maks: o.maks || 560, alt: "Ei side fra hageboka. " + tittel + ". " + l.join(" ") }); };
const forside = () => { const b = 794, h = 740, r = slump(12), stjerner = [...Array(46)].map(() => C(r() * b, r() * 250, 1 + r() * 1.4, "#fff8dc")).join("");
  const rad = (x, y, k, dod) => G(x, y, k, E(0, 6, 92, 24, "#8d6a48") + [-60, -20, 20, 60].map((q, i) => dod ? L(`M${q} 4Q${q + 3} -22 ${q + 16 - i * 5} -30M${q} 0Q${q - 5} -16 ${q - 16} -12`, "#b99a56", 4) + E(q + 18 - i * 5, -30, 7, 4, "#a8843f", 0, S, 40) : "").join(""));
  return scene(b, h, toning(b, 460, "#243763", "#f0a878") + stjerner + P("M640 74A46 46 0 1 0 684 134A38 38 0 1 1 640 74Z", "#fff3cf") + sky(150, 190, 1.2, "#e9b7a4", .5) + sky(470, 250, .9, "#e9b7a4", .45) + `<g transform="translate(0 6)">` + byen(400, "#3d3a5c") + "</g>" + muren(0, 398, b, 60, 6) + toning(b, 290, "#c9b069", "#a98a4c", 0, 456)
    + brakka(560, 474, .92) + rad(110, 500, .72, 1) + rad(300, 498, .7, 1) + rad(470, 502, .72, 1) + rad(690, 540, .9, 1) + rad(110, 566, 1, 1) + E(396, 668, 300, 60, "#6d5136") + E(396, 660, 292, 54, "#443a33") + [...Array(26)].map((_, i) => { const v = i / 26 * 6.283, q = .35 + (i % 3) * .28; return tuster(396 + Math.cos(v) * 262 * q, 664 + Math.sin(v) * 42 * q, 1.25 + q * .3, i % 2 ? "#7fbb5e" : "#93cc6d"); }).sort((a, c) => +/ ([\d.]+)\)/.exec(a)[1] - +/ ([\d.]+)\)/.exec(c)[1]).join("")
    + G(120, 700, 1, R(-7, -118, 14, 128, FA.trem) + R(-52, -140, 104, 66, "#c08a58", 8, 4) + TX(0, -90, "13", { s: 48, v: 800 })) + kanne(690, 706, 1.7, "#4d8aa0") + [[620, 716], [590, 722], [560, 727]].map((p, i) => E(p[0], p[1], 5 - i, 2.6, "#4d92b5")).join(""), { alt: "En tørr parsellhage i kveldslys. Alle bedene er visne, unntatt parsell 13 foran, der det vokser grønne tuster. En vannkanne står ved siden av.", rx: 0 }); };
return { S, FA, FOLK, rd, G, P, L, C, E, R, TX, TL, HAND, toning, klipp, fig, scene, slump, mork, byste, portrett, skilt, lem, kropp, blad, kaal, lok, tomat, tagetes, tuster, rug, kanne, botte, sky, tre, muren, flamme, brakka, byen, tank, hage, SPOR, sporkort, tavle, kortrad, sti, toBlad, gren, vekt, notat, forside };
}
const ORD = {
    "aarti": "Å vifte en flamme foran et gudebilde under puja.",
    "agnostiker": "En som mener at vi ikke kan vite om det finnes en gud.",
    "ahimsa": "Å ikke skade noe levende. Viktig i hinduismen, buddhismen og jainismen.",
    "ahmadiyya": "En mindre gruppe med røtter i islam.",
    "antisemittisme": "Hat eller fordommer mot jøder.",
    "arrangert ekteskap": "Familien foreslår hvem man kan gifte seg med, og begge kan si nei.",
    "ateist": "En som mener at det ikke finnes noen gud.",
    "atman": "Sjelen eller det innerste i et menneske, i hinduismen.",
    "avatar": "Skikkelsen en gud tar når den kommer til jorda, i hinduismen.",
    "avlat": "Et brev fra kirken som skulle gjøre straffen for synder kortere.",
    "baptist": "Kristen som mener at man skal velge dåpen selv.",
    "barnekonvensjonen": "FNs avtale om rettighetene til alle under 18 år.",
    "begrunnelse": "Grunnen til at du mener noe.",
    "behov": "Det noen trenger.",
    "Bhagavadgita": "Hinduistisk tekst der Krishna gir råd om hva som er rett.",
    "bodhisattva": "I mahayana: en som venter med å nå nirvana for å hjelpe andre.",
    "borgerlig konfirmasjon": "Det gamle navnet på humanistisk konfirmasjon.",
    "brahman": "Den ene kraften bak alt, slik mange hinduer tror.",
    "bønnekrans": "Perler eller knuter på en snor, til å telle bønner med.",
    "den gylne middelvei": "Det kloke punktet mellom for lite og for mye.",
    "den gylne regel": "Vær mot andre slik du vil at de skal være mot deg.",
    "dharma": "Plikten til å leve rett, i hinduismen.",
    "dilemma": "Et valg der du må gi opp noe viktig, uansett hva du velger.",
    "diskriminering": "Å gi noen dårligere behandling på grunn av hvem de er.",
    "dyd": "En god egenskap man kan øve seg opp til.",
    "dydsetikk": "Etikk som spør hva slags menneske du vil være.",
    "dypøkologi": "Tanken til Arne Næss om at naturen har verdi i seg selv.",
    "dåp": "Kristen handling med vann, der man blir med i kirken.",
    "egenverdi": "At noe er verdt noe selv om ingen har bruk for det.",
    "eksistensielt spørsmål": "Et spørsmål om det å være til.",
    "ekstrem fattigdom": "Å mangle det mest nødvendige, som nok mat.",
    "etisk forbilde": "En person som viser hvordan man kan leve godt.",
    "eudaimonia": "Ordet Aristoteles brukte om et helt liv som går godt.",
    "fakta": "Noe som kan undersøkes og vises å være sant.",
    "familie": "Mennesker som hører sammen og tar vare på hverandre.",
    "forbønn": "En bønn for et annet menneske.",
    "fordom": "En mening om noen uten å ha sjekket om den stemmer.",
    "fornorsking": "At staten ville gjøre samer og kvener norske og få bort språket deres.",
    "forvalteransvar": "Tanken om at mennesket skal passe på jorda for Gud.",
    "Frelsesarmeen": "Kirke med uniformer, musikk og hjelpearbeid.",
    "ge'ez": "Gammelt språk som brukes i gudstjenester i Eritrea og Etiopia.",
    "generalisere": "Å si at noe gjelder alle når du bare vet om noen få.",
    "gravferd": "Avskjeden med en som er død. Kalles også begravelse.",
    "gurdwara": "Bygningen der sikher møtes for å be, synge og spise.",
    "guru": "En lærer som viser vei.",
    "Guru Granth Sahib": "Den hellige boka til sikhene.",
    "hatytring": "Ord som truer eller oppfordrer til hat mot mennesker på grunn av hvem de er. Det er forbudt.",
    "helgen": "Et menneske som katolikker og ortodokse ser opp til og ber om hjelp.",
    "holocaust": "Nazistenes drap på seks millioner jøder under andre verdenskrig.",
    "humanistisk konfirmasjon": "Kurs og seremoni for ungdom, uten religion.",
    "ikon": "Et hellig bilde i ortodokse kirker.",
    "ikonostase": "Veggen med ikoner foran alteret i en ortodoks kirke.",
    "innvending": "En grunn til å være uenig.",
    "joik": "Samisk måte å synge på.",
    "kachera": "Egen type shorts som døpte sikher bruker.",
    "kangha": "Liten kam som døpte sikher bærer.",
    "kara": "Armringen av stål som mange sikher bærer.",
    "karakter": "Summen av egenskapene til et menneske.",
    "karma": "At det du gjør, får følger senere, også i et nytt liv.",
    "kaste": "Gruppe man blir født inn i, i det gamle samfunnet i India.",
    "katekisme": "En liten bok med spørsmål og svar om kristen tro.",
    "katolsk": "Hører til kirken som blir ledet av paven.",
    "kesh": "Uklipt hår, i sikhismen.",
    "khalifa": "Guds forvalter på jorda, i islam.",
    "khalsa": "Fellesskapet av døpte sikher.",
    "kirpan": "Liten kniv eller sverd som døpte sikher bærer.",
    "klima": "Hvordan været er over mange år.",
    "klokskap": "Å se hva som er rett i akkurat denne situasjonen.",
    "kloster": "Et hus der munker eller nonner bor, arbeider og ber.",
    "kolam": "Mønster av rismel som mange tamiler lager foran døra.",
    "konfirmasjon": "Kristen handling der unge sier ja til dåpen og får forbønn.",
    "konventikkelplakaten": "Loven som gjorde det forbudt å holde kristne møter uten presten.",
    "kvener": "Nasjonal minoritet i Nord-Norge med røtter i Finland og Nord-Sverige.",
    "lama": "Lærer i tibetansk buddhisme.",
    "langar": "Det gratis måltidet i en gurdwara.",
    "lekpredikant": "En som taler om troen sin uten å være prest.",
    "levekår": "Hvordan folk har det med mat, vann, helse, skole og trygghet.",
    "liberalt syn": "Å ville tilpasse regler til den tida vi lever i.",
    "likestilling": "At alle kjønn har de samme mulighetene.",
    "livssyn": "Tankene du har om verden, om mennesket og om rett og galt.",
    "livssynshumanist": "En som bygger livssynet sitt på menneskeverd, fornuft og medfølelse, uten en gud.",
    "luthersk": "Hører til kirken som følger tankene til Martin Luther.",
    "læstadianisme": "Kristen bevegelse etter Lars Levi Læstadius.",
    "mahayana": "Stor retning i buddhismen, vanlig i Kina, Japan og Vietnam.",
    "mantra": "Et hellig ord eller en setning som gjentas.",
    "menneskerettighet": "Noe alle har rett til fordi de er mennesker.",
    "misjon": "Å reise ut for å få andre til å tro det samme som en selv.",
    "moksha": "Å bli fri fra kretsløpet av fødsel og død, i hinduismen.",
    "murti": "Et bilde eller en statue av en gud, i hinduismen.",
    "Nansenpass": "Reisepapir for flyktninger uten land.",
    "nasjonal minoritet": "Folkegruppe som har bodd lenge i landet og har sin egen kultur.",
    "navnefest": "Fest der et barn blir ønsket velkommen uten religion.",
    "noaide": "Person med særlig kunnskap om det hellige i samisk religion.",
    "nonne": "En kvinne som har gitt livet sitt til Gud og bor i kloster.",
    "nytteverdi": "At noe er verdifullt fordi vi kan bruke det.",
    "ortodoks": "Hører til de gamle kirkene i øst. I jødedommen: følger de gamle reglene nøye.",
    "parsell": "Et stykke jord som noen leier for å dyrke på.",
    "patriark": "Øverste leder i en ortodoks kirke.",
    "pave": "Lederen for den katolske kirken.",
    "pinsevenn": "Kristen som legger ekstra vekt på Den hellige ånd, sang og bønn.",
    "prasad": "Mat som er gitt til en gud og så delt ut.",
    "protestantisk": "Hører til kirkene som kom etter reformasjonen.",
    "puja": "Å gi gaver og ære til en gud, i hinduismen.",
    "rabbiner": "Jødisk lærer og leder.",
    "reformasjonen": "Forandringen på 1500-tallet da mange kirker brøt med paven.",
    "reformjøde": "Jøde som mener at reglene kan tilpasses vår tid.",
    "religionsfrihet": "Retten til å tro, bytte tro eller la være å tro.",
    "rom": "Nasjonal minoritet som kom til Norge på 1800-tallet.",
    "romanifolket": "Nasjonal minoritet som også kalles tatere.",
    "rosenkrans": "Katolsk bønnekrans.",
    "sakrament": "En hellig handling i kirken, som dåp og nattverd.",
    "samsara": "Kretsløpet av fødsel, død og ny fødsel.",
    "Sápmi": "Området der samene bor, i Norge, Sverige, Finland og Russland.",
    "sekulær": "Ikke religiøs.",
    "seremoni": "En høytidelig handling med faste deler.",
    "seremonileder": "En som leder navnefester, vigsler og andre seremonier uten religion.",
    "seva": "Å hjelpe andre uten å få noe igjen, i sikhismen.",
    "shaktisme": "Retning i hinduismen med gudinnen som den viktigste.",
    "shivaisme": "Retning i hinduismen med Shiva som den viktigste.",
    "sieidi": "Et hellig sted eller en hellig stein i samisk religion.",
    "sikh": "En som følger sikhismen. Ordet betyr elev.",
    "sivil ulydighet": "Å bryte en lov åpent og uten vold fordi man mener at den er urett.",
    "sjiamuslim": "Muslim som hører til den nest største retningen i islam.",
    "skogfinner": "Nasjonal minoritet på Østlandet, som kom fra Finland og Sverige på 1600-tallet.",
    "snublestein": "Minnestein i gata foran huset til en som ble drept av nazistene.",
    "statskirke": "En kirke som staten styrer.",
    "stereotypi": "Et forenklet bilde av en hel gruppe.",
    "sunnimuslim": "Muslim som hører til den største retningen i islam.",
    "taushetsplikt": "At du ikke har lov til å fortelle det du får vite på jobben.",
    "tese": "En påstand man vil diskutere.",
    "theravada": "Retning i buddhismen, vanlig i Thailand og på Sri Lanka.",
    "tradisjonelt syn": "Å ville holde på det som har vært vanlig før.",
    "transe": "En tilstand mellom søvn og våken.",
    "trossamfunn": "Gruppe som deler en tro og er organisert sammen.",
    "turban": "Et langt tøystykke som blir knyttet rundt hodet.",
    "tvangsekteskap": "Når noen blir presset til å gifte seg. Det er forbudt.",
    "urfolk": "Folk som bodde i et område før landegrensene ble trukket.",
    "Vedaene": "De eldste hellige tekstene i hinduismen.",
    "verdier": "Det du mener er viktig og riktig.",
    "vigsel": "Handlingen der to blir gift.",
    "vishnuisme": "Retning i hinduismen med Vishnu som den viktigste.",
    "ytringsfrihet": "Retten til å si hva du mener.",
    "zen": "Del av mahayana med vekt på stille meditasjon.",
    "økumenikk": "Samarbeid mellom ulike kirker."
};

bok("krle-6", { navn: "KRLE 6", under: "Parsell 13", fag: ["krle"], trinn: 6, sett: ["krle-7"], tegn: ["tro"], v: V, forside: () => V().forside(),
  om: `Nonnehagen har fjorten parseller, én vanntank og tretten dyrkere som nesten aldri er enige.

Så slutter det å regne. Alle får førti liter hver, og ikke en dråpe mer. Midt i tørken legger Eskil merke til noe rart: Parsell 13 er våt hver morgen. Der er det ingen som dyrker noe. Hvem bruker vann på et bed med gress?

Bli med gjennom et helt år i hagen. Du får møte hinduismen, sikhismen og humanismen fra innsiden, en konge som tok en hel kirke, ei tromme som måtte vente i tre hundre år, og en gresk filosof som lette etter midten. Og du får bestemme hva du selv ville gjort med de siste literne.`,
  bruk: `Boka følger en parsellhage gjennom ett år. Hvert kapittel begynner i hagen, men det du lærer der, er ekte.

- **Lindhavn, Nonnehagen og folkene er diktet opp.** Tørken er det også. Religionene, livssynene, lovene og historien er ekte.
- **Alle snakker bare for seg selv.** Når Halima forteller hva hun tror, vet du noe om Halima. Andre muslimer kan tenke annerledes.
- **Følg med på parsell 13.** Eskil skriver ned alt han ser. Spørsmålet får svar i siste kapittel, men sporene ligger der lenge før.
- **Bruk ei skrivebok.** Mange oppgaver spør hva du mener. Da gir fasiten et eksempel, og ditt svar kan være like godt.
- **Noen sider er alvorlige.** Kapittel 4 og 5 forteller om urett, krig og drap på folk på grunn av hvem de var. Kapittel 8 handler blant annet om tvang i familien. Les dem gjerne sammen med en voksen.

Fagord med tykk skrift står i ordlista bakerst.`,
  ord: ORD
}, () => {
const { notat, S, FA, FOLK, G, P, L, C, E, R, TX, TL, HAND, toning, klipp, fig, scene, byste, skilt, kropp, muren, hage, brakka, tavle, kortrad, sti, gren, blad, kaal, kanne, tre, sky } = V();
// Kåre, Marisol og Eskil ved muren, med funnet på et tørkle
const funnet = () => scene(1000, 372, toning(1000, 190, "#dfe9ea", "#f3ecd8") + sky(180, 60, 1) + sky(790, 74, 1.2) + muren(0, 112, 1000, 120, 8) + [[90, 232], [94, 208], [410, 232], [640, 232], [880, 232]].map(([x, y], i) => blad(x, y, .9, -40, "#6e9a52") + blad(x + 4, y, 1.1, 5, "#82ad60") + blad(x + 8, y, .9, 48, "#6e9a52") + (i % 2 ? C(x + 4, y - 40, 4.5, "#f2cf3e") + C(x + 14, y - 34, 4, "#f2cf3e") : "")).join("") + R(0, 230, 1000, 142, "#7d614a") + [...Array(24)].map((_, i) => C(20 + i * 42, 262 + (i * 37) % 92, 3 + i % 3, "#5f4835")).join("") + E(330, 330, 120, 18, "#4f3b2b") + E(292, 316, 60, 14, "#8d7057")
  + G(210, 338, 1.12, kropp("eskil", { kne: 1, bukse: "#3f5170", v: [20, 30], h: [62, 80] })) + G(600, 344, 1.16, kropp("marisol", { v: [40, -30], h: [14, 8], bukse: "#6d7f92" })) + G(800, 346, 1.2, kropp("kaare", { v: [30, 100], h: [16, 8] })) + L("M385 352L430 232", FA.tre, 8) + P("M374 346L396 354L388 384L366 376Z", "#8b9497") + L("M418 230H444", FA.tre, 8), { alt: "Eskil sitter på kne ved en gammel steinmur og har gravd et hull. Marisol og Kåre står ved siden av og ser på." });
const FUNN = { nokkel: C(-34, 0, 15, "none", 7, "#7a6248") + L("M-19 0H40M28 0V15M40 0V18", "#7a6248", 7), spiker: P("M-38 -7L-30 -9L34 6L42 10L33 11L-32 4Z", "#8a5a3c") + P("M-44 -14L-34 -16L-34 10L-42 8Z", "#734a32"), kule: C(0, 0, 14, "#e9dcc0", 2, "#b7a47e") + E(1, 0, 4.4, 5.6, "#8f7d5a") + L("M-9 -6q3 -6 9 -6", "#fffdf2", 2.4), skaar: P("M-32 14L-20 -18L10 -22L30 -4L22 18L-6 12Z", "#a8c0a8", 2, "#6f8871") + L("M-18 -8Q4 -14 22 0M-22 4Q2 -2 20 10", "#55705b", 2.4) };
const kap1 = { navn: "En nøkkel i jorda", f: hage({ tid: "mars", vis: [4] }), inn: [
  `Lørdag 14. mars klokka elleve var det årsmøte i Nonnehagen parsellhage. Det lå snø mellom bedene. Inne i brakka satt folk på hagestoler med jakka på.

Nonnehagen ligger midt i Lindhavn, bak en lav steinmur. En **parsell** er et stykke jord som noen leier for å dyrke på. Her er det fjorten av dem.

Kåre ledet møtet. Han har ledet det i nitten år, og han har med seg egen klubbe. Han går i tresko hele året, også når det snør.

«Paragraf én til seks kan dere», sa han. «Paragraf sju leser jeg høyt, for den var det bråk om i fjor: *En parsell som ikke er stelt på fire uker, går til den neste på ventelista.*»

Eskil var der fordi moren hans hadde sagt at det ble kake. Det ble kaffe. «Vi trenger en som skriver hageboka», sa Kåre og så rett på ham. Ingen andre så på noe som helst. Slik gikk det til at Eskil, som er tolv år, fikk ei blå bok, en blyant og ansvaret for å huske alt.

Innerst ved døra satt Oddvar fra parsell 13. Han er 81 og sier sjelden noe. Nå rakte han opp hånda.

«Kan jeg brenne litt granbar på min i juni?»

«Hva skal det være godt for?» spurte Kåre.

«Det er godt for jorda», sa Oddvar.

Kåre skrev at brannvesenet måtte få beskjed. Så snakket de om hageslangen i førti minutter.`,
  { rad: [{ f: skilt("kaare", 1, "Kåre", "bønner") }, { f: skilt("harleen", 2, "Harleen", "løk og spinat") }, { f: skilt("ruth", 3, "Ruth", "pepperrot og roser") }, { f: skilt("eskil", 4, "Eskil", "gresskar") }] },
  { rad: [{ f: skilt("halima", 5, "Halima", "mynte og tomat") }, { f: skilt("marisol", 6, "Marisol", "søtpotet") }, { f: skilt("thivya", 7, "Thivya", "chili og tagetes") }, { f: skilt("berit", 8, "Berit", "blomstererter") }] },
  { rad: [{ f: skilt("ellemaret", 9, "Elle Máret", "kvann og poteter") }, { f: skilt("luwam", 10, "Luwam", "hvitløk") }, { f: skilt("nok", 11, "Nok", "thaibasilikum") }, { f: skilt("jonny", 12, "Jonny", "poteter") }], t: "Skiltene i Nonnehagen. Parsell 13 har bare et tall, og parsell 14 er felles for alle." },
  `Folkene i hagen har ulik tro og ulike **livssyn**. Et livssyn er tankene et menneske har om verden, om hva et menneske er, og om hva som er rett og galt. Noen livssyn er religiøse, og andre er det ikke. Det kommer du til å merke når vannet tar slutt. Men først fant Eskil noe i jorda.`,
  { f: funnet(), t: "Lørdag 28. mars. Eskil satte spaden ned ved muren, og det sa *klink*." },
  `Det var en nøkkel. Den var lang som ei hånd og brun av rust. Rundt den lå en spiker, et skår av en krukke og en liten kule med hull i.

«Den er fra klosteret», sa Marisol.

«Hvilket kloster?» sa Eskil.

Marisol så på ham. «Hva tror du at Nonnehagen heter Nonnehagen for?»`,
  { f: kortrad([{ i: FUNN.nokkel, u: "nøkkel", k: 1.7 }, { i: FUNN.spiker, u: "spiker", k: 1.6 }, { i: FUNN.kule, u: ["liten kule", "med hull"], k: 1.9 }, { i: FUNN.skaar, u: "potteskår", k: 1.7 }], { h: 170, midt: .42, alt: "Fire funn: en nøkkel, en spiker, en liten kule med hull og et potteskår" }), t: "Tegningen i hageboka. **Hvilken av tingene ville du undersøkt først?**" }
], laer: ["hvordan kirken i Norge var før 1537", "hva Martin Luther protesterte mot", "hvordan kongen gjorde Norge luthersk", "hvorfor det tok så lang tid før alle fikk tro det de ville"], del: [
  { navn: "Før kongen bestemte", ferd: [], km: "KM14599", inn: [
    `I middelalderen fantes det rundt tretti **klostre** i Norge. Et kloster er et sted der munker eller nonner bor sammen, ber, arbeider og følger de samme reglene. De fleste var for menn. For kvinner fantes blant annet Rein og Bakke i Trøndelag, Gimsøy i Skien og to som begge het Nonneseter, ett i Oslo og ett i Bergen.

En **nonne** hadde lovet å leve uten mann og barn og å eie så lite som mulig. Hun samlet seg med de andre til bønn flere ganger om dagen, også før sola sto opp. Resten av tiden gikk til arbeid. Nonnene sydde og broderte, tok seg av gamle og syke, og noen av dem kunne lese og skrive. Det kunne nesten ingen andre kvinner på den tiden.

Mange klostre hadde en hage med kål, løk og urter som ble brukt som medisin. Ved flere klosterruiner vokser det fortsatt planter som botanikere tror at munkene og nonnene tok med seg. En av dem heter svaleurt. Den har små, gule blomster, og den stikker fram mellom steinene i muren her også.`,
    { f: (() => { const seng = (x, y, f, pl) => G(x, y, 1, R(0, 0, 150, 62, "#6b4a33", 5) + [0, 1, 2, 3].map(i => G(24 + i * 34, 42, 1, pl)).join("")); return scene(1000, 330, toning(1000, 170, "#cfe4ec", "#f3ecd4") + G(690, 176, 1, R(-90, -100, 330, 100, "#d9cdb4") + P("M-104 -100L-84 -146H234L254 -100Z", "#9a5b41") + R(-150, -160, 66, 160, "#e2d7c0") + P("M-160 -160L-117 -226L-74 -160Z", "#9a5b41") + L("M-117 -226V-246M-124 -239H-110", S, 3) + [-50, 10, 70, 130, 190].map(x => P(`M${x - 13} 0V-46Q${x} -66 ${x + 13} -46V0Z`, "#7a6a55")).join("") + P("M-126 -90V-116Q-117 -128 -108 -116V-90Z", "#7a6a55")) + R(0, 172, 1000, 158, "#a9c58a") + R(0, 226, 1000, 22, "#dcc9a2") + R(470, 172, 26, 158, "#dcc9a2") + seng(40, 184, 0, kaal(0, -6, .9)) + seng(260, 184, 0, blad(0, 0, .9, -20) + blad(0, 0, .9, 22)) + seng(560, 184, 0, blad(-3, 0, 1, -30, "#8fae7a") + blad(3, 0, 1, 30, "#8fae7a") + C(0, -34, 5, "#8a6cc0")) + seng(790, 184, 0, blad(0, 0, .8, 0) + C(0, -30, 6, "#f2cf3e")) + seng(40, 258, 0, blad(0, 0, .9, 0, "#7f9f6a") + C(0, -34, 5, "#d98aa0")) + seng(790, 258, 0, kaal(0, -6, .9, "#9c78a8"))
      + [[330, 312, 1, 0], [640, 316, 1.02, 1]].map(([x, y, k, i]) => G(x, y, k, E(0, 1, 34, 6, "#00000022") + P("M-20 -128Q-34 -60 -40 -2H40Q34 -60 20 -128Z", "#f3efe4") + P("M-9 -124L-12 -2H12L9 -124Z", "#3a3634") + L(i ? "M18 -116Q44 -92 52 -70" : "M-18 -116Q-44 -92 -50 -70", "#f3efe4", 13) + C(i ? 53 : -51, -66, 6, "#efc9a8") + P("M-21 -150Q-26 -180 0 -182Q26 -180 21 -150Q26 -126 30 -110H-30Q-26 -126 -21 -150Z", "#3a3634") + E(0, -152, 13.5, 16, "#f1cdae") + C(-5, -153, 1.8, S) + C(5, -153, 1.8, S) + L("M-4 -144Q0 -141 4 -144", "#7a3029", 1.8))).join("") + G(700, 262, .8, kanne(0, 0, 1, "#9a6a45"))
      + G(268, 276, .9, P("M-26 -20H26L20 6H-20Z", "#c99d63") + L("M-24 -12H24M-22 -3H22", "#a0743f", 2) + kaal(-8, -24, .7) + kaal(10, -26, .7)), { alt: "Et nonnekloster med hage. To nonner arbeider mellom bed med kål og urter." }); })(), t: "Slik kan en klosterhage ha sett ut. Klosteret på tegningen er diktet opp." },
    `Hele Norge hørte til **den katolske kirken**. Lederen var paven i Roma, og hos oss satt erkebiskopen i Nidaros, byen som nå heter Trondheim. Messen var på latin. Folk ba til Gud, og de ba helgener om hjelp. En **helgen** er et menneske som kirken mener har levd et hellig liv, for eksempel Olav den hellige.

### Munken som ble sint
I 1517 var **Martin Luther** munk og lærer ved universitetet i Wittenberg i Tyskland. Det han ble sint på, var et stykke papir. Kirken solgte **avlat**. Den som kjøpte et avlatsbrev, fikk høre at straffen etter døden ble kortere. Pengene gikk blant annet til å bygge den store Peterskirken i Roma.

Luther mente at ingen kan kjøpe noe slikt. Gud tilgir den som tror, og det er gratis. Han skrev ned 95 korte påstander, **teser**, og sendte dem til en erkebiskop. Det fortelles også at han slo dem opp på en kirkedør.`,
    { f: F.kilde("Den som gir til en fattig eller låner bort til en som trenger det, gjør noe bedre enn den som kjøper avlat.", { slag: "tese nummer 43 av 95", hvem: "Martin Luther, oversatt til enkelt norsk", naar: "1517" }), t: "En av tesene. **Hva tror du de som solgte avlat, syntes om den?**" },
    `Hadde Luther levd hundre år før, ville kanskje bare noen få ha hørt om ham. Men nå fantes trykkpressen. Tesene ble trykt og oversatt, og på noen uker var de lest over store deler av Tyskland.

Luther ville forbedre kirken han alt hørte til. Han ville ikke lage en ny. Men paven krevde at han tok tilbake det han hadde skrevet, og det nektet han. I 1521 ble han kastet ut. Etter det vokste det fram egne kirker som ikke fulgte paven. De som hørte til dem, ble kalt **protestanter**, og forandringen kalles **reformasjonen**.

Luther oversatte Bibelen til tysk, så folk kunne lese den selv. Han mente også at prester kunne gifte seg, og i 1525 giftet han seg med Katharina von Bora. Hun hadde rømt fra et nonnekloster. Hun drev huset deres som en liten bedrift, med åker, fiskedam, griser og eget bryggeri.`,
    { visste: "Året 1537 står i norsk lov også i dag. Finner du en ting som folk har laget *før* 1537, er den statens eiendom, og du må melde fra. Er den fra tiden etter, er reglene annerledes. Året da kirken ble luthersk, regnes som slutten på middelalderen i Norge." },
    { tenk: "Eskil skriver i hageboka: «Fant nøkkelen til klosteret.» Hva vet han egentlig, og hva gjetter han?", svar: "Han vet at han har funnet en gammel nøkkel ved muren. At den hører til et kloster, er en gjetning. Nøkkelen kan være fra en helt annen tid, og noen må undersøke den." }
  ], oppg: [
    { grad: 1, sp: "Skriv riktig ord.\na) Et sted der munker eller nonner bor sammen.\nb) Et menneske som kirken mener har levd et hellig liv.\nc) Brev som skulle gjøre straffen etter døden kortere.", svar: "a) kloster b) helgen c) avlat (avlatsbrev)" },
    { grad: 2, sp: "Hvordan var det å være nonne? Skriv to ting som kan ha vært fint, og to som kan ha vært vanskelig.", linjer: 4, svar: "Eksempel: Fint: å lære å lese, å ha en trygg plass og å gjøre nytte for syke. Vanskelig: å ikke få barn, å stå opp om natta for å be, og å måtte følge strenge regler hele livet." },
    { grad: 3, sp: "Les tese 43 en gang til. Hva mente Luther at folk burde bruke pengene på?", linjer: 2, svar: "Han mente det var bedre å gi eller låne pengene til folk som trengte dem, enn å kjøpe avlat." },
    { grad: 4, sp: "Forklar hvordan trykkpressen var med på å forandre kirken. Bruk ordene *fordi* og *derfor*.", linjer: 3, svar: "Eksempel: Fordi tesene kunne trykkes i mange eksemplarer, kunne folk i mange byer lese dem på kort tid. Derfor fikk Luther støtte fra så mange at paven ikke klarte å stoppe ham." },
    { grad: 5, sp: "En venn sier: «Luther startet en ny kirke fordi han ville bestemme selv.» Er det riktig? Skriv et svar med minst to opplysninger fra teksten.", linjer: 4, svar: "Eksempel: Det er ikke helt riktig. Luther ville først forbedre den kirken han var munk i. Han ble kastet ut i 1521 fordi han ikke ville ta tilbake det han hadde skrevet. De nye kirkene kom etter det." }
  ] },
  { navn: "Kongens kirke", ferd: ["kr6-reformasjon"], km: "KM14599", antall: [1, 2, 2, 1, 2], inn: [
    `«Så hva skjedde med nonnene her?» spurte Eskil.

«Det kom en konge», sa Marisol.

I Tyskland begynte reformasjonen nedenfra, med en munk, bøker og folk som diskuterte. I Norge kom den ovenfra. Landet var i union med Danmark, og i København satt **kong Christian 3.** Han hadde hørt Luther snakke da han var ung, og han var enig med ham. Han hadde også nettopp vunnet en dyr krig, og kirken eide enormt mye jord.

I Nidaros satt erkebiskop **Olav Engelbrektsson**. Han ville beholde den katolske kirken, og han ville at Norge skulle bestemme mer selv. Våren 1537 var kongens soldater på vei. Olav hadde altfor få selv. 1. april seilte han fra landet, og han tok med seg det han kunne av kirkens papirer og skatter. Året etter døde han i byen Lier, i det som nå er Belgia.`,
    { f: F.kart("europa", { utsnitt: [48, -4, 66, 20], punkt: [["Nidaros", 63.43, 10.4, "rod", "h"], ["København", 55.68, 12.57, "bla", "h"], ["Wittenberg", 51.87, 12.65, "gronn", "h"], ["Lier", 51.13, 4.57, "lilla", "v"]], linje: [{ p: [[63.43, 10.4], [64, 7], [61.5, 2.6], [55, 3], [51.6, 3.4], [51.13, 4.57]], farge: "rod", pil: true }], d: -1, maks: 470 }), t: "Den røde linjen viser omtrent hvor Olav Engelbrektsson seilte. **Hvor lang tid tror du turen tok?**" },
    `Samme år, i 1537, ble det bestemt at Norge skulle være **luthersk**. En luthersk kirke bygger på det Luther lærte bort. Nå skjedde mye på én gang:

- Kongen ble den øverste lederen for kirken. Vi kaller det en **statskirke**.
- Kongen tok jorda, sølvet og gården til biskopene og klostrene. Ordet for det er å **konfiskere**.
- Klostrene ble stengt.
- Prestene skulle tale så folk forsto det. Språket ble dansk, for Bibelen fantes ikke på norsk.
- Folk skulle ikke lenger be helgener om hjelp.

På Bakke kloster i Trondheim ser det ut til at noen av nonnene fikk bli boende. Den siste lederen der levde til 1561. Hun hadde vært nonne i en kirke som ikke fantes i landet mer.`,
    { f: sti([["1517", ["Luther skriver", "95 teser"]], ["1521", ["Paven kaster", "ham ut"]], ["1537", ["Olav rømmer.", "Norge blir luthersk"]], ["1736", ["Alle må lære", "og bli konfirmert"]]], { w: 215 }), t: "Fra en munk i Wittenberg til hver gård i Norge. Det tok mer enn to hundre år." },
    { feil: "«Alle i Norge ble lutheranere i 1537.»", rett: "I 1537 fikk *landet* en ny kirke. Det folk trodde på hjemme, forandret seg mye langsommere. Mange steder fortsatte de å be til Maria og helgenene i flere generasjoner, og noen steder ble den gamle katolske presten bare sittende." },
    `### Boka alle måtte kunne
Luther hadde skrevet en liten bok med de ti bud, trosbekjennelsen, Fadervår og korte forklaringer. Den heter **katekismen**. Prestene brukte den til å lære folk hva de skulle tro.

I 1736 ble **konfirmasjon** påbudt. Hver ungdom måtte møte hos presten og vise at de kunne kristendommen. Uten det fikk de ikke gifte seg. Da måtte også barna til husmenn og tjenere lære å lese, og i 1739 kom den første loven om skole for barn på landet. Tvangen førte altså med seg noe annet enn det kongen først og fremst var ute etter: Nesten alle i Norge lærte å lese.`,
    { eks: "Hva var årsaker til at Norge ble luthersk, og hva ble følgene?", los: ["**Årsaker** er det som førte til at det skjedde. Kongen var enig med Luther. Kongen trengte penger, og kirken var rik. Norge var i union med Danmark og hadde få soldater.", "**Følger** er det som kom etterpå. Klostrene ble stengt, kongen ble leder for kirken, og språket i kirken ble dansk.", "Noen følger kommer sent. At nesten alle lærte å lese, skjedde to hundre år senere.", "Legg merke til at en årsak kan handle om tro og en annen om penger, samtidig."] },
    { snakk: "Marisol er katolikk, og Kåre er lutheraner og kirketjener. «For meg er det en trist historie», sa Marisol. «Noe ble tatt.» «For meg er det både og», sa Kåre. «Jeg er glad for salmene og for at vi forstår presten. Men de kunne ha spurt.»\n\na) Hva er de enige om?\n\nb) Kan en hendelse være bra for noen og vond for andre? Finn et eksempel fra skolen eller stedet du bor.", navn: "To som ser på samme mur" }
  ], oppg: [
    { grad: 2, sp: "Hva skjedde i 1517, og hva skjedde i 1537? Skriv en setning om hvert år.", linjer: 3, svar: "I 1517 skrev Martin Luther 95 teser mot avlat i Wittenberg. I 1537 ble Norge luthersk, og kongen ble leder for kirken." },
    { grad: 3, sp: "Hvorfor sier vi at reformasjonen i Norge kom *ovenfra*?", linjer: 2, svar: "Fordi det var kongen som bestemte den. Den vokste ikke fram fordi vanlige folk i Norge krevde det." },
    { grad: 4, sp: "Hvilken av følgene er mest overraskende, synes du? Velg én og forklar hvorfor.\na) Klostrene ble stengt.\nb) Barn på fattige gårder lærte å lese.\nc) Språket i kirken ble dansk.", linjer: 3, svar: "Eksempel: b), fordi kongen ville ha lydige kristne, men folk som kan lese, kan også lese andre bøker og begynne å tenke annerledes enn kongen." }
  ] },
  { navn: "Strikketøy og fengsel", ferd: [], km: "KM14599 KM14608", inn: [
    `Kåre tørket jorda av nøkkelen med lommetørkleet. «Du sa at de kunne ha spurt», sa Eskil. «Når begynte de å spørre?»

«Det tok sin tid», sa Kåre. «Sett deg.»

I 1741 kom en lov med et langt navn: **konventikkelplakaten**. En konventikkel er et religiøst møte utenfor kirken. Slike møter ble forbudt hvis ikke presten visste om dem og hadde sagt ja. Folk kunne bli straffet for å samles hjemme i stua for å snakke om Bibelen.

### Bondesønnen som gikk
**Hans Nielsen Hauge** vokste opp på en gård i Østfold. En aprildag i 1796 gikk han på jordet og pløyde og sang en salme. Da kjente han en sterk glede og var sikker på at Gud ville bruke ham til noe. Han var 25 år.

Etter det gikk han. Han gikk fra bygd til bygd over nesten hele landet og snakket om troen sin, og mens han gikk, strikket han. En som taler uten å være prest, heter **lekpredikant**. Han hjalp også folk med å starte sagbruk, møller og papirfabrikk. I flokken hans fikk kvinner tale på møtene, og det var uhørt.

Myndighetene likte det dårlig. Hauge ble arrestert mange ganger. I 1804 ble han satt i fengsel, og der ble han i flere år. Da han slapp ut, var han syk. Men tilhengerne hans var blitt mange, og flere av dem ble valgt til Eidsvoll i 1814.`,
    { f: (() => { const v = [[70, 292], [260, 250], [430, 272], [610, 232], [820, 250], [960, 214]]; return scene(1000, 330, toning(1000, 330, "#dbe8ee", "#f4ecd2") + P("M0 210L140 120L250 180L400 84L560 190L700 110L860 200L1000 130V330H0Z", "#b7c7cf") + P("M0 240Q200 190 420 236T800 214T1000 230V330H0Z", "#9dba80") + P("M0 300Q240 262 500 288T1000 258V330H0Z", "#86a86c") + L(`M${v.map(p => p.join(" ")).join("L")}`, "#dcc9a2", 15) + L(`M${v.map(p => p.join(" ")).join("L")}`, "#b99f70", 2.4, 'stroke-dasharray="3 12"')
      + [[176, 226], [500, 226], [890, 206]].map(([x, y], i) => G(x, y, .8, R(-34, -32, 68, 32, ["#a9483a", "#9a7a55", "#a9483a"][i]) + P("M-42 -30L0 -62L42 -30Z", "#54493f") + R(-8, -22, 16, 22, "#4b3c30") + R(14, -24, 12, 12, "#ffe3a0"))).join("") + G(380, 300, 1.12, kropp({ hud: "#f0cbab", haar: "#8a6239", fris: "bakover", klaer: "#4a4a4a", munn: "smil", voksen: 1 }, { v: [22, 76], h: [22, 76], bukse: "#6b5a48", ny: {} }) + L("M-16 -96L10 -84M16 -96L-8 -82", "#8b9497", 3) + P("M-12 -90H14L12 -62Q0 -56 -10 -62Z", "#e9dcc0", 0) + L("M-9 -84H11M-9 -78H11M-9 -72H10", "#c7b48a", 1.6) + L("M8 -60Q30 -30 34 -8", "#e9dcc0", 2) + C(38, -6, 8, "#e9dcc0") + R(-44, -120, 16, 34, "#7d5434", 4)), { alt: "En mann med vandreryggsekk går på en vei mellom gårder og strikker mens han går." }); })(), t: "Hans Nielsen Hauge (1771–1824) skal ha strikket mens han gikk. Ingen vet nøyaktig hvor langt han gikk, men det var mange hundre mil." },
    `### Døra åpner seg litt etter litt
Grunnloven fra 1814 ga folk mange nye friheter. Men den sa også at staten skulle være luthersk, og at jøder, munker og jesuitter ikke fikk komme inn i landet. **Jesuittene** er en katolsk orden, altså en gruppe som lever etter felles regler.

Etter det ble døra åpnet på gløtt, én gang om gangen.`,
    { f: gren([["1842", ["Møteforbudet", "blir opphevet"]], ["1845", ["Andre kristne", "får egne kirker"]], ["1851", ["Jøder får", "komme inn"]], ["1897", ["Munkeordener", "blir lovlige"]], ["1964", ["Grunnloven sier at", "alle har rett til tro"]], ["2017", ["Kirken blir skilt", "fra staten"]]], { b: 1060 }), t: "Fra forbud til frihet. **Hvor mange år gikk det fra 1537 til 1964?**" },
    { regel: "**Religionsfrihet** betyr at alle kan ha den troen de vil, bytte tro eller ikke tro. Ingen kan tvinge deg til å tro noe, og ingen kan straffe deg for det du tror.", navn: "Religionsfrihet" },
    { visste: "I 1999 kom en gruppe katolske nonner til øya Tautra i Trøndelag og startet et nytt kloster. Der hadde det ligget et kloster for munker fra 1207. Nå bor det nonner og munker flere steder i landet igjen." },
    { tenk: "Hauge var luthersk, akkurat som kirken. Hvorfor ble han fengslet likevel?", svar: "Fordi han holdt møter og talte uten å være prest. Det var forbudt etter konventikkelplakaten. De som styrte, ville ha kontroll over hvem som fikk snakke om tro." },
    `Eskil la de fire tingene i en eske. Han ville helst beholde nøkkelen. Men hvis den var eldre enn 1537, var den ikke hans, og hvis den ikke var det, måtte noen finne ut av det. På mandag sendte moren hans esken til museet.

Kåre skrev kvittering.`
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse var *ikke* velkomne i Norge i 1814?", f: kortrad([{ t: "a", u: "jøder" }, { t: "b", u: "lutheranere" }, { t: "c", u: "munker" }, { t: "d", u: "bønder" }], { w: 150, h: 84, maks: 520 }), bred: true, svar: "a) jøder og c) munker (og jesuitter)" },
    { grad: 2, sp: "Hvor mange år var det forbudt å holde egne religiøse møter? Forbudet kom i 1741 og ble opphevet i 1842.", svar: "101 år" },
    { grad: 2, sp: "Sett i riktig rekkefølge, eldst først.\na) Jøder får komme til Norge.\nb) Hans Nielsen Hauge blir satt i fengsel.\nc) Norge blir luthersk.\nd) Kirken blir skilt fra staten.", svar: "c (1537), b (1804), a (1851), d (2017)" },
    { grad: 3, sp: "Forklar med egne ord hva en lekpredikant er, og hvorfor kvinner som talte på møtene hos Hauge, var noe nytt.", linjer: 3, svar: "En lekpredikant er en som taler om troen sin uten å være prest. I kirken var det bare menn som fikk være prester og tale. Derfor var det nytt at kvinner fikk snakke til en hel forsamling." },
    { grad: 4, sp: "Religionsfrihet er en rett til å tro det du vil, og til å *ikke* tro. Hvem i Norge i 1750 hadde trengt den retten, tror du? Gi to eksempler.", linjer: 3, svar: "Eksempel: En ungdom som ikke trodde på Gud, men som måtte konfirmeres for å få gifte seg. En katolsk sjømann som ville gå til messe. En bonde som ville snakke om Bibelen hjemme uten å spørre presten." },
    { grad: 5, sp: "Kåre sier: «Loven kan gi deg frihet på én dag. Folk trenger lengre tid.» Hva kan han mene? Bruk et eksempel fra kapitlet eller fra din egen tid.", linjer: 5, svar: "Eksempel: I 1851 ble det lov for jøder å komme til Norge, men mange hadde fortsatt fordommer mot dem. En lov kan forandres med en avstemning, men måten folk tenker på, forandrer seg langsomt." }
  ] }
], sam: [
  "Før 1537 hørte Norge til den katolske kirken. Paven var leder, og landet hadde rundt tretti klostre.",
  "I 1517 skrev Martin Luther 95 teser mot salg av avlat. Det ble begynnelsen på reformasjonen.",
  "I 1537 gjorde kong Christian 3. Norge luthersk. Erkebiskop Olav Engelbrektsson måtte rømme, og klostrene ble stengt.",
  "Konfirmasjonen ble påbudt i 1736, og da måtte nesten alle lære å lese.",
  "Hans Nielsen Hauge ble fengslet for å tale uten å være prest. Møteforbudet varte fra 1741 til 1842.",
  "Religionsfriheten kom litt etter litt. Grunnloven slo den tydelig fast i 1964."
], samf: notat("Hageboka, mars", ["Funnet ved muren: 1 nøkkel, 1 spiker, 1 skår,", "1 liten kule med hull i. Sendt til museet.", "Er det fra klosteret? VET IKKE.", "Oddvar vil brenne granbar i juni. Hvorfor?", "Det ble ikke kake."]) };
return [kap1]; });
}
