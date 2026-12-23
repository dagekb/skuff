/* KRLE 7: «Helt fram». Kapittel 1 står her sammen med tegnehjelperne, resten i krle-7b.js og utover.
   Rammen: 7B fra den oppdiktede Kvernbakken skole går den ytre delen av St. Olavsleden fra Stiklestad til Nidaros. Stedene og avstandene
   stemmer omtrent med kartet. Menneskene, steinen og gapahuken er diktet opp. Datoene passer med kalenderen for 2027, men året nevnes ikke.
   Ingen profet i islam er tegnet, og heller ikke Jesus. Løsningen på gåten skal ikke stå i ordlista, i kapittelnavn eller på baksiden. */
{
let lager = null;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const S = "#1f2d3a", FA = { papir: "#f8f1e1", rust: "#bf4a2b", oker: "#e2a93b", fjord: "#4b8d98", djup: "#22505f", mose: "#7f9a55", gran: "#2f5142", lys: "#dfeae6", fersken: "#f1c9a2", stein: "#8b958f", plomme: "#79506f", sand: "#d9c49a", hvit: "#fffdf6", graa: "#b9beb8" };
const rd = x => Math.round(x * 10) / 10;
const G = (x, y, k, s, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${k === 1 ? "" : ` scale(${Array.isArray(k) ? k.join(" ") : k})`}">${s}</g>`;
const P = (d, f, w = 0, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""}${x ? " " + x : ""}/>`;
const L = (d, s = S, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${x ? " " + x : ""}/>`;
const C = (x, y, r, f, w = 0, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const El = (x, y, a, b, f, w = 0, s = S, v = 0) => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${v ? ` transform="rotate(${v} ${rd(x)} ${rd(y)})"` : ""}/>`;
const R = (x, y, b, h, f, r = 0, w = 0, s = S) => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}"${r ? ` rx="${r}"` : ""}${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const TX = (x, y, t, o = {}) => `<text x="${rd(x)}" y="${rd(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 18}" font-weight="${o.v || 700}" fill="${o.f || S}"${o.h ? ` font-family="${o.h}"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}${o.r ? ` transform="rotate(${o.r} ${rd(x)} ${rd(y)})"` : ""}>${t}</text>`;
const TL = (x, y, l, o = {}) => [].concat(l).map((t, i) => TX(x, y + i * (o.lh || (o.s || 18) * 1.28), t, o)).join("");
const HAND = "Andika,'Comic Sans MS',sans-serif", INK = "var(--ink)";
// farget tekst og strek rett på siden: blir lysere når temaet er mørkt
const PAA = f => `color-mix(in srgb,${f} 62%,var(--ink))`;
let nr = 0;
const toning = (b, h, a, c, x = 0, y = 0) => { const id = "k7t" + ++nr; return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect x="${x}" y="${y}" width="${b}" height="${h}" fill="url(#${id})"/>`; };
const klipp = (form, inni) => { const id = "k7k" + ++nr; return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
const fig = (b, h, inni, o = {}) => `<svg class="fig" viewBox="0 0 ${rd(b)} ${rd(h)}" style="max-width:${Math.round(o.maks || b)}px;width:100%" role="img" aria-label="${(o.alt || "Tegning").replace(/([.!?…])\./g, "$1").replace(/"/g, "&quot;")}">${inni}</svg>`;
const scene = (b, h, inni, o = {}) => fig(b, h, klipp(`<rect width="${b}" height="${h}" rx="${o.rx === undefined ? 10 : o.rx}"/>`, inni), o);
const slump = fro => { let a = fro * 2654435761 >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const mork = (f, k = .8) => { const n = parseInt((f || "#000000").slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.min(255, Math.round(c * k)).toString(16).padStart(2, "0")).join(""); };

/* ---------- Folk ----------  ansiktene er tegnet som linoleumstrykk: den ene halvdelen ligger i skygge */
const FOLK = {
  jorid: { hud: "#f3d2b7", haar: "#8a3f22", fris: "hale", klaer: "#bf4a2b", munn: "bestemt", bryn: -2 },
  wiktor: { hud: "#f0cbab", haar: "#7b5a37", fris: "krull", klaer: "#4c7f5c", munn: "ler" },
  hawra: { hud: "#cf9a70", haar: "#211a1a", fris: "side", klaer: "#e2a93b", munn: "skeptisk", bryn: 3 },
  brage: { hud: "#f6d9c1", haar: "#d2a95c", fris: "mopp", klaer: "#4b7fa3", munn: "o", briller: "#22303c" },
  vy: { hud: "#e8c09a", haar: "#1b1a20", fris: "bob", klaer: "#79506f", munn: "smil" },
  hallvard: { hud: "#e8bf9b", haar: "#5a4230", fris: "lue", lue: "#3d5a56", klaer: "#8a9a80", munn: "rett" },
  eivor: { hud: "#efcdb3", haar: "#b8b6b0", fris: "bolle", lue: "#d9c49a", klaer: "#22505f", munn: "smil", eldre: 1, skjerf: "#bf4a2b" },
  stian: { hud: "#eec6a4", haar: "#4a3526", fris: "caps", lue: "#e2a93b", klaer: "#38454f", munn: "ler", skjegg: "#4a3526" },
  gaute: { hud: "#efc5a1", haar: "#c07a3a", fris: "hjelm", klaer: "#7a5a3a", munn: "ler", skjegg: "#c07a3a" },
  femke: { hud: "#f4d3b8", haar: "#d9bd86", fris: "solhatt", lue: "#efe3c4", klaer: "#4b8d98", munn: "ler" },
  hogne: { hud: "#ecc3a2", haar: "#e4e0d8", fris: "skallet", klaer: "#7f6a45", munn: "smil", eldre: 1, bart: "#e4e0d8", briller: "#5a4a33" },
  astri: { hud: "#f2cfb5", haar: "#e9e4da", fris: "krull", klaer: "#4b8d98", munn: "ler", eldre: 1 },
  maajja: { hud: "#efcba9", haar: "#6d4a2c", fris: "flette", klaer: "#2f5142", munn: "smil" },
  ellen: { hud: "#f1cbad", haar: "#a3764a", fris: "kort", klaer: "#bf4a2b", munn: "ler", eldre: 1 },
  turid: { hud: "#e9bf9d", haar: "#8f8a83", fris: "bob", klaer: "#4c7f5c", munn: "bestemt", eldre: 1, briller: "#7a3a2a" },
  vebjorn: { hud: "#dfae88", haar: "#6a5440", fris: "caps", lue: "#22505f", klaer: "#e2a93b", munn: "bestemt", skjegg: "#8b7a66", eldre: 1 },
  torbjorg: { hud: "#ecc4a4", haar: "#f1eee7", fris: "flette", klaer: "#c23b2a", munn: "skjev", eldre: 1, bryn: 1 },
  hubert: { hud: "#eec7a7", haar: "#5b4632", fris: "kort", klaer: "#5f7d4a", munn: "ler", bart: "#5b4632" },
};
// Origo er nederst på halsen. Ansiktet er ca. 72 bredt, og alt går fra -128 til 56
const fjes = "M-35 -70C-36 -98 -20 -108 0 -108C20 -108 36 -98 35 -70C35 -44 25 -24 10 -13Q0 -7 -10 -13C-25 -24 -35 -44 -35 -70Z";
const byste = (n, o = {}) => {
  const q = { ...(typeof n === "string" ? FOLK[n] : n), ...o }, h = q.haar, lys = parseInt(h.slice(1, 3), 16) < 60, hs = lys ? "#ffffff30" : mork(h, .7), hud = q.hud, sk = mork(hud, .8), d = q.klaer, dm = mork(d, .72), t = q.lue || "#888888", f = q.fris, by = q.bryn || 0;
  const bak = { hale: P("M18 -98C62 -110 66 -58 50 -10C46 -34 40 -56 22 -72Z", h) + L("M34 -88Q54 -64 49 -28", hs, 2), side: P("M-37 -84C-50 -40 -46 -6 -50 22H-18V-60Z", h) + P("M37 -84C50 -40 44 -14 48 20H20V-60Z", h), bob: P("M-41 -78C-49 -46 -47 -26 -42 -14H42C47 -26 49 -46 41 -78Z", h), krull: [[-37, -72], [-41, -56], [37, -72], [41, -56]].map(p => C(p[0], p[1], 12, h)).join(""), bolle: P("M-37 -74C-44 -50 -40 -34 -36 -28H36C40 -34 44 -50 37 -74Z", h), solhatt: P("M-38 -78C-48 -44 -44 -18 -46 2H46C44 -18 48 -44 38 -78Z", h), flette: P("M-36 -84C-44 -54 -40 -30 -32 -22H32C40 -30 44 -54 36 -84Z", h) }[f] || "";
  const haarlinje = (d, ekstra = "") => P(d, h) + ekstra;
  const topp = {
    hale: haarlinje("M-37 -62C-46 -98 -24 -118 2 -118C30 -118 46 -96 36 -62C32 -82 16 -92 -8 -97C-22 -92 -34 -82 -37 -62Z", L("M-30 -88Q-8 -112 30 -92M-20 -95Q2 -112 33 -80", hs, 2)),
    krull: [[-33, -80], [-28, -95], [-15, -106], [1, -110], [17, -106], [29, -95], [34, -80], [-12, -97], [6, -98], [20, -92]].map((p, i) => C(p[0], p[1], 12.5, i % 2 ? h : mork(h, .9))).join("") + L("M-30 -96q6 -7 12 0M-2 -108q7 -6 13 1M20 -98q7 -4 10 3", hs, 2),
    side: haarlinje("M-38 -56C-48 -100 -24 -118 0 -118C26 -118 48 -100 38 -56C34 -78 22 -92 -14 -100C-20 -88 -34 -76 -38 -56Z", L("M-14 -100Q-2 -112 20 -110M-18 -98Q-32 -88 -36 -70M-6 -101Q24 -96 35 -74", hs, 2)),
    mopp: haarlinje("M-39 -60C-50 -88 -42 -112 -20 -114C-10 -124 18 -122 26 -112C44 -108 50 -84 39 -60C38 -70 34 -76 28 -80L20 -70L12 -82L2 -70L-8 -83L-18 -71L-26 -81C-34 -76 -38 -70 -39 -60Z", L("M-26 -104Q-20 -92 -18 -80M-6 -114Q-2 -96 2 -80M16 -112Q20 -96 20 -80", hs, 2)),
    bob: haarlinje("M-41 -36C-52 -96 -28 -118 0 -118C28 -118 52 -96 41 -36C39 -54 36 -66 33 -76H-33C-36 -66 -39 -54 -41 -36Z", L("M-24 -110Q-26 -94 -24 -78M-8 -115V-78M8 -115V-78M24 -110Q26 -94 24 -78", hs, 2)),
    lue: haarlinje("M-37 -58C-40 -70 -38 -78 -35 -84H35C38 -78 40 -70 37 -58L31 -78H-31Z") + P("M-39 -80C-44 -118 -20 -128 0 -128C20 -128 44 -118 39 -80Z", t) + P("M-42 -92Q0 -102 42 -92V-76Q0 -86 -42 -76Z", mork(t, .8)) + L("M-24 -92V-80M-8 -95V-83M8 -95V-83M24 -92V-80", mork(t, 1.35), 2) + L("M-18 -122Q-24 -110 -24 -100M0 -126V-101M18 -122Q24 -110 24 -100", mork(t, .8), 2),
    bolle: haarlinje("M-37 -56C-42 -76 -40 -86 -36 -92H36C40 -86 42 -76 37 -56C34 -72 28 -80 22 -84H-22C-28 -80 -34 -72 -37 -56Z") + P("M-34 -92C-36 -124 -16 -130 0 -130C16 -130 36 -124 34 -92Z", t) + P("M-34 -96C-52 -92 -58 -82 -54 -78Q0 -96 54 -78C58 -82 52 -92 34 -96Q0 -104 -34 -96Z", mork(t, .85)) + L("M-34 -98Q0 -106 34 -98", mork(t, .6), 3),
    caps: haarlinje("M-37 -58C-41 -76 -39 -86 -36 -92H36C39 -86 41 -76 37 -58L32 -80H-32Z") + P("M-38 -84C-42 -118 -20 -126 0 -126C20 -126 42 -118 38 -84Q0 -94 -38 -84Z", t) + P("M-40 -86Q0 -100 40 -86Q46 -78 40 -74Q0 -88 -40 -74Q-46 -78 -40 -86Z", mork(t, .75)) + L("M0 -126V-94", mork(t, .8), 2),
    hjelm: haarlinje("M-37 -50C-41 -76 -39 -86 -36 -92H36C39 -86 41 -76 37 -50L30 -74H-30Z") + P("M-38 -82C-40 -112 -14 -130 0 -136C14 -130 40 -112 38 -82Z", "#9aa3a4") + P("M-41 -88H41V-78H-41Z", "#6e7a7c") + P("M-5 -84H5L3 -54H-3Z", "#6e7a7c") + L("M0 -134V-88", "#6e7a7c", 5),
    solhatt: haarlinje("M-37 -58C-42 -76 -40 -88 -36 -94H36C40 -88 42 -76 37 -58L30 -80H-30Z") + P("M-32 -92C-32 -122 -16 -128 0 -128C16 -128 32 -122 32 -92Z", t) + El(0, -90, 62, 11, mork(t, .88)) + P("M-32 -98Q0 -90 32 -98V-90Q0 -82 -32 -90Z", "#bf4a2b"),
    skallet: P("M-37 -56C-44 -72 -42 -84 -36 -92C-32 -84 -33 -70 -37 -56ZM37 -56C44 -72 42 -84 36 -92C32 -84 33 -70 37 -56Z", h) + L("M-14 -100Q0 -104 12 -101", "#ffffff66", 3),
    flette: haarlinje("M-37 -56C-46 -96 -24 -116 0 -116C24 -116 46 -96 37 -56C33 -78 18 -90 2 -100C-16 -90 -33 -78 -37 -56Z", L("M2 -114V-101M-8 -112Q-26 -98 -33 -76M12 -112Q28 -98 33 -76", hs, 2)) + [0, 1, 2, 3, 4].map(i => El(-34 + i * 1.5, -24 + i * 13, 9 - i, 8.5, i % 2 ? h : mork(h, .88))).join("") + R(-33, 32, 10, 5, FA.rust, 2),
    kort: haarlinje("M-37 -60C-46 -98 -24 -116 2 -116C30 -118 46 -94 37 -60C35 -78 30 -86 22 -92C4 -84 -18 -84 -30 -92C-34 -82 -36 -74 -37 -60Z", L("M-20 -108Q-8 -98 10 -96M0 -114Q12 -104 28 -98", hs, 2)),
  }[f] || "";
  const oye = q.oye === "lukket" ? L("M-22 -61Q-15 -56 -8 -61M8 -61Q15 -56 22 -61", S, 2.8) : [-15, 15].map(x => El(x, -62, 6.6, 4.8, "#fffdf6") + C(x + .5, -62, 3.7, "#2a1f1a") + C(x + 1.8, -63.4, 1.2, "#fff") + L(`M${x - 7.5} -63Q${x} -69.5 ${x + 7.5} -63`, S, 2)).join("");
  const munn = { smil: L("M-10 -34Q1 -26 12 -35", "#7d2f28", 3), ler: P("M-12 -37Q0 -34 13 -37Q9 -22 0 -22Q-9 -22 -12 -37Z", "#6d2620") + P("M-9.5 -36Q0 -33.8 10.5 -36L9 -32Q0 -30.4 -8 -32Z", "#fff"), rett: L("M-9 -32H10", "#7d2f28", 3), bestemt: L("M-10 -31Q0 -35 11 -31", "#7d2f28", 3), skeptisk: L("M-10 -31Q0 -31 12 -36", "#7d2f28", 3), skjev: L("M-10 -33Q4 -27 13 -36", "#7d2f28", 3), o: El(1, -32, 5.5, 5, "#6d2620") }[q.munn || "smil"];
  return bak + P("M-13 -26V4Q0 16 13 4V-26Z", sk) + P("M-64 56C-62 26 -42 12 -18 3Q0 16 18 3C42 12 62 26 64 56Z", d) + P("M4 12Q14 9 18 3C42 12 62 26 64 56H22Z", dm)
    + (q.skjerf ? P("M-24 0Q0 14 24 0L28 14Q0 30 -28 14Z", q.skjerf) + P("M10 16L22 48L34 44L22 12Z", mork(q.skjerf, .8)) : L("M-20 4Q0 24 20 4", mork(d, .55), 3))
    + El(-35, -60, 6, 9, hud) + El(35, -60, 6, 9, sk) + P(fjes, hud) + klipp(`<path d="${fjes}"/>`, P("M6 -112C10 -92 -2 -84 4 -70C4 -60 12 -52 6 -46C0 -42 4 -36 2 -26Q2 -14 0 -6H44V-112Z", sk) + (q.skjegg ? P("M-37 -58C-32 -44 -22 -42 -12 -44Q0 -48 12 -44C24 -42 32 -44 37 -58V0H-37Z", q.skjegg) + P("M4 -46Q8 -46 12 -44C24 -42 32 -44 37 -58V0H3Z", mork(q.skjegg, .78)) : ""))
    + oye + L(`M-23 ${-73 + by}Q-15 ${-78 - by} -7 -73M8 ${-73}Q16 ${-78 - by} 24 ${-73 + by}`, lys ? "#211a1a" : mork(h, q.eldre ? .7 : .75), 3.6) + L("M3 -60Q9 -50 3 -46Q0 -45 -3 -46", mork(hud, .6), 2.4) + munn
    + (q.bart ? P("M-18 -36Q-9 -46 1 -41Q11 -46 20 -36Q10 -37 1 -38Q-8 -37 -18 -36Z", q.bart) : "") + (q.eldre ? L("M-29 -56l-5 -2M-29 -52l-5 1M29 -56l5 -2M29 -52l5 1M-19 -42q-4 5 -3 10M20 -42q4 5 3 10", mork(hud, .62), 1.8) : "") + topp
    + (q.briller ? C(-15, -62, 11.5, "#ffffff33", 2.8, q.briller) + C(15, -62, 11.5, "#ffffff33", 2.8, q.briller) + L("M-3.5 -63Q0 -66 3.5 -63M-26 -64L-35 -66M26 -64L35 -66", q.briller, 2.6) : "");
};
const portrett = (n, o = {}) => { const r = slump(n.length * 7 + 3); return fig(150, 150, klipp(`<rect x="3" y="3" width="144" height="144" rx="9"/>`, R(0, 0, 150, 150, o.bg || "#dbe6df") + [...Array(16)].map(() => { const y = 6 + r() * 90, x = r() * 140; return L(`M${rd(x)} ${rd(y)}h${rd(8 + r() * 22)}`, "#ffffff99", 2.4); }).join("") + G(75, 116, .84, byste(n, o.ny))) + R(3, 3, 144, 144, "none", 9, 3), { maks: o.maks || 116, alt: o.alt || "Portrett" }); };
// Kort med portrett, navn og to linjer: til persongalleriet
const kortFolk = (l, o = {}) => { const k = o.kol || 3, w = o.w || 300, h = o.h || 132, g = 14; return fig(k * w + (k - 1) * g, Math.ceil(l.length / k) * (h + g) - g, l.map(([n, navn, tekst, bg], i) => G((i % k) * (w + g), Math.floor(i / k) * (h + g), 1, R(1.5, 1.5, w - 3, h - 3, FA.papir, 8, 2) + klipp(`<path d="M10 1.5H104V${h - 1.5}H10Q1.5 ${h - 1.5} 1.5 ${h - 10}V10Q1.5 1.5 10 1.5Z"/>`, R(0, 0, 106, h, bg || ["#dbe6df", "#efdcb8", "#e6cfc4", "#cfe0e4"][i % 4]) + G(53, h - 34, .74, byste(n))) + L(`M104 2V${h - 2}`, S, 2) + TX(116, 32, navn, { a: "start", s: 21, v: 800 }) + TL(116, 56, tekst, { a: "start", s: 15.5, v: 500, lh: 20 }))).join(""), { maks: o.maks || 780, alt: "Personer: " + l.map(q => q[1]).join(", ") }); };

// Toppen av loggen: hvem som skriver, hvor langt de gikk, været og dagens store spørsmål
const dagskort = (n, dag, dato, km, vaer, sp) => fig(760, 176, R(1.5, 1.5, 757, 173, FA.papir, 9, 2) + klipp(`<path d="M10 1.5H168V174.5H10Q1.5 174.5 1.5 165V10Q1.5 1.5 10 1.5Z"/>`, R(0, 0, 170, 176, "#dbe6df") + snitt(6, 8, 156, 90, 14, dag + 2, "#ffffffaa") + G(84, 134, .96, byste(n))) + L("M168 2V174", S, 2) + TX(190, 48, "Dag " + dag, { a: "start", s: 34, v: 800, f: FA.rust }) + TX(736, 45, dato, { a: "end", s: 19, v: 700 }) + L("M190 64H736", "#d2c6a6", 2) + TX(190, 90, km, { a: "start", s: 18, v: 600 }) + TX(736, 90, vaer, { a: "end", s: 18, v: 600 }) + R(190, 106, 546, 54, FA.djup, 6) + TL(463, sp.length > 1 ? 129 : 139, sp, { s: 18.5, v: 700, f: "#fff", lh: 22 }), { maks: 640, alt: `Dag ${dag}, ${dato}. ${km}. ${vaer}. Dagens spørsmål: ${sp.join(" ")}` });
/* ---------- Folk som går ----------  sett fra siden, mot høyre. Origo er mellom føttene, og de er ca. 150 høye */
const gaar = (x, y, k, n, o = {}) => { const q = typeof n === "string" ? FOLK[n] : n, d = q.klaer, dm = mork(d, .74), bk = o.bukse || "#3d4957", fr = o.steg || 0, a = fr ? 13 : 22, sekk = o.sekk || FA.gran, lue = q.lue;
  const hode = C(4, -126, 14, q.hud) + P("M17 -128l6 5l-6 3Z", q.hud) + P("M4 -140C-14 -142 -16 -120 -9 -112C-6 -120 2 -122 6 -130C12 -130 16 -134 16 -136C14 -140 8 -141 4 -140Z", q.haar) + (["hale", "flette"].includes(q.fris) ? P("M-10 -132C-26 -128 -24 -108 -18 -98C-14 -106 -12 -114 -8 -118Z", q.haar) : ["bob", "side", "solhatt"].includes(q.fris) ? P("M-10 -134C-18 -120 -14 -108 -12 -102L2 -104L-2 -122Z", q.haar) : "") + (lue ? P("M-12 -130C-14 -148 0 -150 6 -149C16 -148 20 -138 19 -131Z", lue) + (["caps", "bolle", "solhatt"].includes(q.fris) ? P("M14 -134L30 -131L18 -128Z", mork(lue, .8)) : "") : "") + C(13, -127, 1.6, S);
  return G(x, y, k * 1, El(0, 1, 34, 4, "#0000001f") + L(`M0 -62L${-a * .5} -32L${-a - 6} -4`, mork(bk, .75), 13) + P(`M${-a - 12} -7l16 1l4 7h-20Z`, "#2c2420") + L(`M0 -62L${a * .7} -34L${a} -4`, bk, 13) + P(`M${a - 6} -7h12l8 7h-20Z`, "#3a2d26") + (o.sekk === 0 ? "" : R(-35, -112, 25, 46, sekk, 8) + R(-37, -92, 8, 20, mork(sekk, .75), 3) + L("M-30 -116h16", mork(o.matte || FA.oker, 1), 8)) + P("M-13 -108Q0 -116 12 -106L14 -58H-13Z", d) + P("M4 -110L12 -106L14 -58H4Z", dm) + (o.stav ? L("M30 -98L34 0", "#7a5a3a", 4) + L("M2 -100L14 -82L31 -80", mork(d, .62), 9) + C(31, -80, 4.6, q.hud) : o.arm === "opp" ? L("M2 -100L18 -112L26 -132", mork(d, .62), 9) + C(27, -134, 4.6, q.hud) : L("M2 -100L8 -78L20 -68", mork(d, .62), 9) + C(21, -67, 4.6, q.hud)) + (o.baerer ? pose(26, -58, .3) : "") + hode); };
const flokk = (x, y, k, l, avst = 52) => l.map((q, i) => { const [n, o] = Array.isArray(q) ? q : [q, {}]; return gaar(x + i * avst * k, y + (i % 2) * 3 * k, k, n, { steg: i % 2, sekk: [FA.gran, FA.rust, FA.djup, FA.oker, FA.plomme, "#59646b"][i % 6], ...o }); }).join("");

/* ---------- Landskapet ---------- */
const aas = (y, h, f, fro = 1, b = 1000, bunn = 400) => { const r = slump(fro), a = r() * 6, c = r() * 6; let d = `M0 ${bunn}`; for (let x = 0; x < b + 25; x += 25) d += `L${x} ${rd(y - h * (.5 + .32 * Math.sin(x / 150 + a) + .18 * Math.sin(x / 61 + c)))}`; return P(d + `L${b + 25} ${bunn}Z`, f); };
const snitt = (x, y, b, h, n, fro, f = "#ffffff88", w = 2.4) => { const r = slump(fro); return L([...Array(n)].map(() => { const l = 14 + r() * 46; return `M${rd(x + r() * (b - l))} ${rd(y + r() * h)}h${rd(l)}`; }).join(""), f, w); };
const fjord = (y, h, b = 1000, f = FA.fjord, fro = 4) => toning(b, h, f, mork(f, .78), 0, y) + snitt(0, y + 6, b, h - 10, Math.round(h / 3), fro);
const gran = (x, y, k, f = FA.gran) => G(x, y, k, R(-3, -8, 6, 10, "#5a4433") + P("M0 -96L-15 -62H-8L-22 -36H-12L-28 -6H28L12 -36H22L8 -62H15Z", f) + L("M0 -84L-6 -66M0 -60L-10 -40M0 -34L-14 -11M0 -60L9 -42", "#ffffff55", 1.8));
const skog = (y, fra, til, n, k, fro, f = FA.gran) => { const r = slump(fro); return [...Array(n)].map((_, i) => gran(fra + (til - fra) * (i + r() * .7) / n, y + r() * 9, k * (.75 + r() * .5), r() > .5 ? f : mork(f, 1.18))).join(""); };
const bjork = (x, y, k, f = "#9db35f") => G(x, y, k, L("M0 0Q3 -50 -2 -110", "#f4efe2", 8) + L("M-3 -20h5M-2 -44h5M-3 -70h4M-3 -90h4", S, 2) + [[-20, -104, 24], [16, -100, 26], [-4, -128, 26], [-26, -80, 18], [26, -76, 18]].map((p, i) => C(p[0], p[1], p[2], i % 2 ? f : mork(f, .88))).join("") + L("M-26 -108l6 8M8 -122l6 9M20 -96l5 8M-8 -138l6 8", "#ffffff66", 2));
const laave = (x, y, k, f = FA.rust) => G(x, y, k, R(0, -52, 120, 52, f) + P("M-8 -50L14 -86H106L128 -50Z", "#4a4d52") + R(44, -36, 32, 36, "#f4efe2") + L("M60 -36V0M44 -18H76", f, 2.4) + L("M10 -48V-4M22 -48V-4M34 -48V-4M88 -48V-4M100 -48V-4M112 -48V-4", mork(f, .78), 2));
const hus = (x, y, k, f = "#f4efe2") => G(x, y, k, R(0, -44, 70, 44, f) + P("M-6 -42L35 -74L76 -42Z", "#59503f") + [10, 42].map(q => R(q, -34, 16, 16, "#4b6a78", 0, 3, "#fff")).join("") + R(28, -22, 12, 22, FA.rust));
// Hvit steinkirke med tårn midt på taket
const kirke = (x, y, k, o = {}) => G(x, y, k, R(-70, -62, 140, 62, o.vegg || "#eee9da") + R(70, -48, 44, 48, mork("#eee9da", .92)) + P("M-78 -60L-62 -104H62L78 -60Z", o.tak || "#4c5358") + P("M70 -46L76 -80H108L118 -46Z", o.tak || "#4c5358") + R(-16, -132, 32, 32, "#efeadb") + P("M-20 -130L0 -190L20 -130Z", o.tak || "#4c5358") + L("M0 -190V-204M-5 -199H5", S, 2.6) + [-46, -20, 20, 46].map(q => P(`M${q - 5} -20V-38Q${q} -46 ${q + 5} -38V-20Z`, "#3f5560")).join("") + P("M84 -18V-32Q90 -40 96 -32V-18Z", "#3f5560") + snitt(-66, -56, 130, 48, 12, 5, "#00000018", 2));
// Milestein med kilometer igjen
const milstein = (x, y, k, km, o = {}) => G(x, y, k, El(0, 0, 40, 7, "#00000026") + P("M-31 0L-28 -92Q-26 -112 0 -114Q26 -112 28 -92L31 0Z", "#a9b0a6") + P("M8 -113Q26 -110 28 -92L31 0H12Q18 -60 8 -113Z", "#87908a") + L("M-22 -100h14M-24 -60h10M-24 -10h16M10 -8h12", "#ffffff77", 2.4) + C(0, -84, 14, "none", 3.4, S) + L("M0 -96V-72M-12 -84H12", S, 3.4) + (o.navn === "" ? "" : TX(0, -46, o.navn || "NIDAROS", { s: 11, v: 800 })) + TX(0, -20, km, { s: 27, v: 800 }));
// Steinen og posen. Den hvite ringen går hele veien rundt
const stein = (x, y, k, v = 0) => G(x, y, k, El(0, 40, 66, 8, "#00000022") + P("M-66 4C-68 -30 -34 -46 2 -46C42 -46 68 -26 66 6C64 34 34 42 0 42C-36 42 -64 34 -66 4Z", "#7f8f86") + P("M20 -45C50 -40 68 -22 66 6C64 34 34 42 0 42C40 30 48 -10 20 -45Z", "#66766f") + P("M-24 -42C-34 -14 -34 20 -20 41L-8 42C-22 18 -22 -14 -12 -45Z", "#f3efe4") + L("M-50 -10q6 -14 16 -18M-46 14q3 9 11 14M10 -30q14 2 22 12M4 26q12 -1 20 -8", "#ffffff55", 2.6), v);
const pose = (x, y, k) => G(x, y, k, P("M-56 60C-78 20 -58 -22 -26 -34H26C58 -22 78 20 56 60Q0 76 -56 60Z", "#8a8f94") + P("M10 -34H26C58 -22 78 20 56 60Q36 68 14 70C46 34 36 -10 10 -34Z", "#6d7378") + P("M-28 -34C-38 -52 -20 -62 0 -58C22 -62 40 -52 28 -34Q0 -24 -28 -34Z", "#9ba0a5") + L("M-46 40l8 -8l8 8l8 -8l8 8l8 -8l8 8l8 -8l8 8l8 -8l8 8M-50 14l8 -8l8 8l8 -8l8 8l8 -8l8 8l8 -8l8 8l8 -8l8 8l8 -8", "#ffffff4d", 2.4) + C(0, -30, 11, "#2f5f9a", 2) + C(-3.5, -30, 1.8, "#dfe8f2") + C(3.5, -30, 1.8, "#dfe8f2"));
const lapp = (x, y, k, l, o = {}) => { const b = o.b || 250, h = 34 + l.length * 34; return G(x, y, k, P(`M0 4L${b} 0L${b - 4} ${h}L5 ${h - 4}Z`, "#fffbee", 2) + L(`M${b / 2} 2V${h - 3}`, "#d9d0b8", 1.6) + TL(b / 2, 44, l, { s: o.s || 25, h: HAND, v: 700, lh: 34, f: o.f || S }), o.v || 0); };

/* ---------- Leden ----------  stedene med km igjen å gå til Nidaros, og en stripe som viser hvor vi er */
const STED = [[98, "Stiklestad"], [88, "Verdal"], [77, "Munkeby"], [66, "Alstadhaug"], [55, "Laberget"], [44, "Ekne"], [33, "Hellberg"], [21, "Frosta"], [10, "Tautra"], [0, "Nidaros"]];
const stripe = (dag, b = 1000, y = 0) => { const x = i => 60 + i * (b - 120) / 9, bolge = (a, z) => { let d = ""; for (let i = a * 10; i <= z * 10; i++) d += `${d ? "L" : "M"}${rd(60 + i / 10 * (b - 120) / 9)} ${rd(y + 34 + 5 * Math.sin(i / 3.2))}`; return d; };
  return R(0, y, b, 112, FA.papir) + STED.map((q, i) => i % 2 ? L(`M${rd(x(i))} ${y + 44}V${y + 76}`, "#d2c6a6", 2.4) : "").join("") + L(bolge(0, 9), "#d2c6a6", 7) + (dag > 1 ? L(bolge(0, Math.min(9, dag - 1)), FA.djup, 7) : "") + (dag < 10 ? L(bolge(dag - 1, dag), FA.rust, 9, 'stroke-dasharray="1 13"') : "") + STED.map(([km, n], i) => { const naa = i === dag, yy = y + 34 + 5 * Math.sin(i * 10 / 3.2), ferdig = i < dag; return C(x(i), yy, naa ? 13 : 9, naa ? FA.rust : ferdig ? FA.djup : FA.hvit, 2.6) + TX(i ? i > 8 ? b - 14 : x(i) : 14, y + (i % 2 ? 99 : 72), n, { s: 25, v: naa ? 800 : 600, f: naa ? FA.rust : S, a: i ? i > 8 ? "end" : "middle" : "start" }); }).join(""); };
// Bildet først i hvert kapittel: b x 330 med stripen under
const aapning = (dag, inni, alt) => scene(1000, dag === 10 ? 330 : 442, klipp(`<rect width="1000" height="330"/>`, inni) + (dag === 10 ? "" : stripe(dag, 1000, 330)), { alt });
const himmel = (a, c, h = 250) => toning(1000, h, a, c);
const strek = (x, y, k, f = "#ffffffcc") => G(x, y, k, L("M-60 0H40M-34 -9H64M-18 9H26", f, 5));   // en sky skåret i lino

/* ---------- Kartet ----------  forenklet kyst rundt Trondheimsfjorden, regnet om fra bredde- og lengdegrader */
const pkt = (lon, lat) => [(lon - 10.2) * 592.8, (63.875 - lat) * 1332];
const vei = l => l.map(([a, c], i) => { const [x, y] = pkt(a, c); return (i ? "L" : "M") + rd(x) + " " + rd(y); }).join("");
const FJORD = [[10.2, 63.62], [10.42, 63.62], [10.6, 63.67], [10.76, 63.715], [10.88, 63.785], [10.97, 63.835], [11.03, 63.9], [11.17, 63.9], [11.17, 63.85], [11.26, 63.85], [11.4, 63.835], [11.47, 63.803], [11.41, 63.78], [11.33, 63.765], [11.28, 63.75], [11.21, 63.735], [11.2, 63.715], [11.12, 63.722], [11.06, 63.7], [10.99, 63.7], [10.93, 63.67], [10.8, 63.63], [10.72, 63.61], [10.66, 63.585], [10.64, 63.563], [10.71, 63.553], [10.84, 63.578], [10.96, 63.6], [11.06, 63.617], [11.0, 63.585], [10.88, 63.55], [10.8, 63.53], [10.74, 63.5], [10.86, 63.49], [10.92, 63.468], [10.86, 63.44], [10.74, 63.42], [10.6, 63.435], [10.48, 63.44], [10.4, 63.442], [10.33, 63.445], [10.25, 63.42], [10.2, 63.42]];
const PLASS = { Stiklestad: [11.56, 63.797], Verdal: [11.455, 63.768], Munkeby: [11.415, 63.733], Alstadhaug: [11.235, 63.708], Laberget: [11.13, 63.7], Ekne: [11.05, 63.688], Hellberg: [10.97, 63.637], Frosta: [10.72, 63.568], Tautra: [10.625, 63.585], Nidaros: [10.397, 63.427] };
const LED = [[11.56, 63.797], [11.485, 63.793], [11.455, 63.768], [11.415, 63.733], [11.3, 63.742], [11.235, 63.708], [11.13, 63.7], [11.05, 63.688], [11.02, 63.65], [10.97, 63.637], [10.85, 63.6], [10.72, 63.568], [10.655, 63.572], [10.625, 63.585]];
const kartet = (o = {}) => { const b = 866, h = 640, jevn = l => l.map(q => pkt(...q)), myk = l => { const p = jevn(l); let d = `M${rd((p[0][0] + p[1][0]) / 2)} ${rd((p[0][1] + p[1][1]) / 2)}`; for (let i = 1; i < p.length; i++) { const n = p[(i + 1) % p.length]; d += `Q${rd(p[i][0])} ${rd(p[i][1])} ${rd((p[i][0] + n[0]) / 2)} ${rd((p[i][1] + n[1]) / 2)}`; } return d; };
  const kyst = FJORD.slice(), d = "M-20 " + rd(pkt(0, 63.62)[1]) + kyst.map((q, i) => { const [x, y] = pkt(...q), n = pkt(...(kyst[i + 1] || q)); return i ? `Q${rd(x)} ${rd(y)} ${rd((x + n[0]) / 2)} ${rd((y + n[1]) / 2)}` : `L${rd(x)} ${rd(y)}`; }).join("") + "L-20 " + rd(pkt(0, 63.42)[1]) + "Z", t = pkt(10.615, 63.583), yt = pkt(11.06, 63.782);
  const r = slump(9), navn = { Stiklestad: [16, -46, "end"], Verdal: [-18, -8, "end"], Munkeby: [18, 6, "start"], Alstadhaug: [4, 40, "start"], Laberget: [-8, -48, "middle"], Ekne: [-18, 2, "end"], Hellberg: [20, 14, "start"], Frosta: [6, 38, "start"], Tautra: [-24, -10, "end"], Nidaros: [22, 4, "start"] };
  return scene(b, h, R(0, 0, b, h, "#cddab0") + [...Array(70)].map(() => gran(r() * b, r() * h, .16 + r() * .08, "#8fae78")).join("") + P(d, "#7db0b8") + klipp(`<path d="${d}"/>`, snitt(0, 0, b, h, 150, 5, "#ffffff55", 2)) + El(yt[0], yt[1], 62, 13, "#cddab0", 0, S, -22) + El(t[0], t[1], 7, 26, "#cddab0", 0, S, 24)
    + L(vei(LED), "#fffdf6", 9) + L(vei(LED), FA.rust, 4.5) + L("M" + pkt(10.62, 63.578).map(rd).join(" ") + "Q" + pkt(10.5, 63.52).map(rd).join(" ") + " " + pkt(10.4, 63.445).map(rd).join(" "), FA.djup, 3.6, 'stroke-dasharray="3 9"') + (o.over || "")
    + STED.map(([km, n], i) => { const [x, y] = pkt(...PLASS[n]), [a, c, side] = navn[n]; return C(x, y, 11, o.vis && !o.vis.includes(n) ? FA.hvit : FA.oker, 2.6) + (o.uten ? "" : TX(x + a, y + c, n, { a: side, s: 26, v: 800 }) + TX(x + a, y + c + 24, km + " km", { a: side, s: 22, v: 600 })); }).join("")
    + TX(268, 222, "Trondheimsfjorden", { s: 25, v: 600, f: "#1d4a57", r: -24 }), { maks: o.maks || 680, alt: o.alt || "Forenklet kart over leden fra Stiklestad langs Trondheimsfjorden til Tautra og med båt til Nidaros. Km igjen: " + STED.map(q => q[1] + " " + q[0]).join(", ") + "." }); };

/* ---------- Oppsett for begreper ---------- */
const kortrad = (l, o = {}) => { const n = l.length, k = o.kol || n, w = o.w || 220, h = o.h || 170, g = 14, r = Math.ceil(n / k); return fig(k * w + (k - 1) * g, r * h + (r - 1) * g, l.map((q, i) => G((i % k) * (w + g), Math.floor(i / k) * (h + g), 1, R(1.5, 1.5, w - 3, h - 3, q.f || FA.papir, 8, 2) + (q.t ? P(`M1.5 10Q1.5 1.5 10 1.5H${w - 10}Q${w - 1.5} 1.5 ${w - 1.5} 10V${q.th || 36}H1.5Z`, q.tf || FA.djup) + TL(w / 2, 25, q.t, { s: q.ts || 17, v: 800, f: "#fff", lh: 20 }) : "") + (q.i ? G(w / 2, h * (o.midt || .55), q.k || 1, q.i) : "") + (q.l ? TL(w / 2, q.y || h - 14 - ([].concat(q.l).length - 1) * (o.lh || 21), q.l, { s: o.s || 16, v: 600, lh: o.lh || 21 }) : ""))).join(""), { maks: o.maks || Math.min(k * w + (k - 1) * g, 800), alt: o.alt || "Kort: " + l.map(q => [].concat(q.t || [], q.l || []).join(" ")).join(". ") }); };
// Vannrette søyler: [navn, tall, tekst]
const soyler = (l, o = {}) => { const v = o.v || 190, b = o.b || 760, rh = o.rh || 38, m = o.m || Math.max(...l.map(q => q[1])), h = l.length * rh + 8; return fig(b, h, l.map(([n, t, s, f], i) => { const w = Math.max(3, t / m * (b - v - (o.h || 130))); return TX(v - 12, i * rh + 27, n, { a: "end", s: 17, v: 600, f: INK }) + R(v, i * rh + 8, w, rh - 12, f || [FA.djup, FA.fjord, FA.mose, FA.oker, FA.rust, FA.plomme, FA.stein, "#59646b"][i % 8], 3) + TX(v + w + 8, i * rh + 27, s || t, { a: "start", s: 16, v: 700, f: INK }); }).join(""), { maks: o.maks || 640, alt: o.alt || l.map(q => q[0] + ": " + (q[2] || q[1])).join(", ") }); };
// Side fra loggboka til sammendraget
const logg = (dag, km, l, maks) => { const h = 92 + l.length * 34; return fig(720, h, R(4, 4, 712, h - 8, FA.djup, 8, 2) + R(16, 12, 692, h - 24, "#fffdf4", 3, 1.6) + l.map((_, i) => L(`M34 ${92 + i * 34}H690`, "#cfdedd", 1.4)).join("") + TX(34, 52, "Dag " + dag, { a: "start", s: 26, v: 800, f: FA.rust }) + TX(690, 52, km, { a: "end", s: 20, v: 800, f: FA.djup }) + l.map((t, i) => TX(38, 84 + i * 34, t, { a: "start", s: 19.5, v: 600, h: HAND })).join(""), { maks: maks || 620, alt: "Fra loggboka, dag " + dag + ": " + l.join(" ") }); };

/* ---------- Tegneboka til Vy ----------  én blyantskisse per dag, til sammendraget. Dag 5 er tom med vilje */
const skisse = dag => { const B = "#4a4853", l = (d, w = 2.6) => L(d, B, w), t = (x, y, q, a = "middle", s = 19) => TX(x, y, q, { a, s, h: HAND, v: 600, f: B }), skr = (x, y, b, h, n, fro) => { const r = slump(fro); return L([...Array(n)].map(() => { const X = x + r() * b, Y = y + r() * h; return `M${rd(X)} ${rd(Y)}l9 -11`; }).join(""), B + "77", 1.7); }, hv = (d, w = 2.6) => P(d, "#fffef8", w).replace(/stroke="#[0-9a-f]+"/g, `stroke="${B}"`);
  const sko = (x, y, k) => G(x, y, k, hv("M0 0V-76Q22 -84 46 -76V-40L88 -20Q104 -14 102 0Z") + hv("M-3 0H105V11H-3Z") + l("M46 -62l-14 6M48 -50l-14 6M56 -38l-12 8M66 -32l-10 9M4 -20H30", 2.2) + skr(4, -14, 40, 8, 6, 3)), ull = (x, y, k, ord) => G(x, y, k, l("M-26 28V52M-12 30V52M20 30V52M32 28V52", 4) + hv("M-40 20Q-58 14 -48 -2Q-54 -20 -36 -22Q-28 -38 -10 -32Q6 -44 20 -32Q40 -36 42 -18Q58 -8 46 8Q50 26 30 26Q20 38 4 30Q-12 40 -24 28Q-36 32 -40 20Z") + l("M-26 -6q8 -10 14 0q-6 8 -10 0M4 -14q8 -10 14 0q-6 8 -10 0M-6 10q8 -10 14 0q-6 8 -10 0M24 6q8 -8 12 0", 2) + hv("M42 -26Q62 -34 72 -20Q76 -6 64 0Q50 2 44 -8Z") + l("M44 -26q-12 -2 -14 6q8 4 14 0M58 -18v1M67 -8q-4 3 -7 1", 2.6) + (ord ? t(88, -34, ord, "start", 24) : ""));
  const S0 = {
    1: ["Dag 1. Brage med én av sine egne sko og én av Wiktors.", () => sko(190, 160, .95) + sko(340, 160, 1.5) + t(226, 196, "39") + t(414, 200, "43") + l("M210 88V40M232 88V40M352 42V18M400 42V18", 2.4) + l("M120 172H600", 2)],
    2: ["Dag 2. Osten. Den luktet historie.", () => hv("M210 96V146Q210 176 330 176T450 146V96Z") + hv("M210 96Q210 66 330 66T450 96T330 126T210 96Z") + hv("M330 96L262 122L262 172L330 150Z") + hv("M330 96L396 122V172L330 150Z") + l("M330 96V150M280 138v2M300 128v2M358 134v2M376 146v2M348 148v2", 3) + l("M270 50q-10 -10 0 -20t0 -20M330 46q-10 -10 0 -20t0 -20M390 50q-10 -10 0 -20t0 -20", 2.4) + skr(216, 118, 40, 40, 14, 5) + skr(404, 120, 40, 36, 14, 6) + G(500, 60, 1, El(0, 0, 7, 4, B, 0) + l("M-2 -3q-10 -14 -14 -4q4 6 12 5M2 -3q10 -14 14 -4q-4 6 -12 5", 1.8)) + l("M492 66q-20 16 -34 6t-20 10", 1.4)],
    3: ["Dag 3. Hælen til Femke. Belgia er tegnet litt for lite.", () => G(180, 146, 1.25, hv("M36 -104C42 -50 14 -30 22 4C26 24 60 26 124 24C172 22 206 18 200 4C194 -10 146 -16 118 -36C102 -50 98 -70 100 -104", 2.4) + l("M190 0q-6 4 -4 10M178 -4q-6 4 -4 10M166 -8q-6 4 -4 10M74 -30q10 6 20 0", 2) + hv("M10 -34L34 -40L40 -4L16 2Z", 2) + hv("M18 -28l8 -4l9 5l-1 9l3 6l-8 4l-6 -7l-6 -3Z", 1.8) + skr(110, 10, 70, 10, 12, 8)) + t(130, 66, "Belgia", "middle", 22) + l("M152 74Q180 78 196 102M196 102l-10 -4M196 102l1 -11", 2)],
    4: ["Dag 4. Astri ber høyt når ingen hører på. Noen hører på.", () => l("M60 176Q240 160 360 172T640 166", 2) + ull(160, 116, 1) + ull(330, 108, 1.15, "Bæ.") + ull(530, 122, .85) + l("M80 172l4 -12M88 172l2 -10M250 164l4 -12M258 166l0 -12M440 168l4 -12M450 170l-2 -12M610 166l4 -12", 1.8)],
    5: ["Dag 5.", () => ""],
    6: ["Dag 6. Kaka hadde fire etasjer. Brage telte dem to ganger.", () => [[0, 118, 38], [1, 88, 34], [2, 60, 30], [3, 34, 26]].reduce(([a, y], [i, b, h]) => [a + hv(`M${330 - b} ${y}V${y - h}H${330 + b}V${y}Z`) + l([...Array(4 - i + 1)].map((_, j) => { const u = 2 * b / (5 - i); return `M${330 - b + j * u} ${y - h + 4}q${u / 2} 16 ${u} 0`; }).join(""), 2), y - h], ["", 176])[0] + l("M190 176H470M200 182H460", 2.4) + G(330, 40, 1, l("M-10 7V-6M10 7V-6", 2.4) + C(-10, -12, 6, "#fffef8", 2) + C(10, -12, 6, "#fffef8", 2)) + l("M520 178L540 70M534 70q-6 -22 -2 -34M540 68V34M546 70q6 -22 4 -34", 2.6) + skr(420, 140, 24, 30, 8, 4) + ["1", "2", "3", "4"].map((q, i) => t(196 + i * 26, [160, 126, 94, 66][i], q, "end", 18)).join("")],
    7: ["Dag 7. Mannen henter post. Han er ikke pilegrim, men han har tøfler.", () => l("M80 180Q300 150 620 172", 2) + l("M430 168V86", 7) + hv("M392 88V56Q392 34 414 34H474V88Z") + hv("M392 88V56Q392 34 408 34Q426 34 426 56V88Z") + l("M474 48h14v-18h-14M400 74h18", 2.6) + hv("M418 70L456 58L462 74L426 84Z", 2) + skr(440, 40, 28, 40, 12, 7) + G(200, 164, 1, l("M8 -4V-110M34 -4V-110", 2.4) + l("M66 -8L74 -110M92 -6L98 -110", 2.4) + hv("M0 8Q-2 -16 22 -18H40Q74 -12 72 8Z") + hv("M58 10Q56 -14 80 -16H98Q132 -10 130 10Z") + l("M46 -12q6 8 2 18M104 -10q6 8 2 18", 2) + C(58, -10, 6, "#fffef8", 2) + C(116, -8, 6, "#fffef8", 2)) + l("M160 60h-40M168 84h-30", 1.8)],
    8: ["Dag 8. Oss, bakfra. Hallvard er den som sitter rett.", () => l("M40 74H640", 1.8) + l("M90 84h40M200 92h60M420 86h50M540 94h40", 1.6) + hv("M60 150H620V196H60Z", 2.4) + l("M60 172H620M120 150V172M210 150V172M300 150V172M390 150V172M480 150V172M560 150V172M90 172V196M170 172V196M260 172V196M350 172V196M440 172V196M530 172V196", 1.8) + [[150, "h"], [222, "k"], [294, "s"], [404, "l"], [476, "b"], [546, "m"]].map(([x, f], i) => G(x, 150, 1, G(0, 0, 1, hv("M-24 2Q-28 -44 0 -46Q28 -44 24 2Z") + hv(f === "s" || f === "b" ? "M-17 -34C-22 -80 -12 -90 0 -90C12 -90 22 -80 17 -34Z" : "M-15 -60C-16 -84 -8 -90 0 -90C8 -90 16 -84 15 -60C14 -48 6 -44 0 -44C-6 -44 -14 -48 -15 -60Z") + (f === "h" ? l("M0 -84Q10 -66 2 -36M0 -84Q-8 -66 2 -36") : f === "k" ? l("M-12 -80q6 -8 10 0t10 0M-14 -68q6 -8 12 0t12 0M-10 -56q6 -8 10 0t8 0", 2) : f === "l" ? l("M-16 -66H16M-10 -66V-86M0 -66V-90M10 -66V-86", 2) : f === "m" ? l("M-10 -88l-4 -8M0 -90V-100M8 -88l5 -8M-10 -76l4 10M2 -78l2 12M10 -74l-3 10", 2) : l("M-8 -84V-40M0 -86V-38M8 -84V-40", 2))).replace("<g ", f === "l" ? "<g " : `<g data-i="${i}" `))).join("") + G(350, 128, .42, hv("M-56 60C-78 20 -58 -22 -26 -34H26C58 -22 78 20 56 60Q0 76 -56 60ZM-28 -34C-38 -56 38 -56 28 -34", 5))],
    9: ["Dag 9. En annen slags pose. Den tok vi også med oss.", () => l("M60 150q20 -14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0M90 176q20 -12 40 0t40 0t40 0M360 178q20 -12 40 0t40 0t40 0", 2) + l("M560 10L322 60q-16 4 -14 -12", 5) + hv("M262 66Q268 38 290 40Q300 44 300 62Q306 40 324 46Q340 52 334 70Q356 130 330 142Q296 152 262 140Q244 112 262 66Z") + l("M276 78q10 26 2 50M300 74q8 30 0 60M320 80q8 22 2 46M270 100h14", 1.9) + l("M276 150v10M300 154v14M322 150v8", 2) + l("M120 60q14 -18 30 0q14 -18 30 0M190 30q10 -12 20 0q10 -12 20 0", 2.6)],
    10: ["Dag 10. Katten. Hun spurte ikke om lov.", () => l("M100 176H600", 2) + l("M250 176V14H262V176", 2.4) + hv("M150 6L250 14V176L150 190Z") + l("M166 26L234 30V90L166 92ZM166 108L234 106V160L166 170Z", 2) + C(160, 104, 4, "#fffef8", 2) + G(214, 172, .34, hv("M-66 4C-68 -30 -34 -46 2 -46C42 -46 68 -26 66 6C64 34 34 42 0 42C-36 42 -64 34 -66 4Z", 6) + l("M-24 -42C-34 -14 -34 20 -20 41M-12 -45C-22 -14 -22 18 -8 42", 6)) + G(400, 176, 1.1, l("M-62 -40Q-104 -56 -92 -96Q-86 -108 -80 -98", 7) + hv("M-66 -26Q-66 -58 -30 -58H24Q40 -62 44 -72L42 -96L54 -86H70L82 -96L82 -68Q80 -52 62 -48Q52 -20 48 0H36L34 -24H-32L-38 0H-52L-50 -22Z") + l("M56 -72v3M72 -72v3M62 -62q3 3 6 0M80 -62l16 -3M80 -58l15 2M46 -62l-12 -4", 2.2) + l("M-20 -56l-4 12M-6 -57l-3 13M8 -57l-3 12", 2))]
  }, [tekst, f] = S0[dag];
  return fig(720, 262, P("M6 10L712 4L716 254L10 258Z", "#fffef8", 1.6).replace(/stroke="#[0-9a-f]+"/, 'stroke="#b9b39f"') + [...Array(9)].map((_, i) => C(26, 32 + i * 25, 5, "#e8e2d2", 1.2)).join("") + G(30, 4, 1, f()) + TX(374, 238, tekst, { s: 20, h: HAND, v: 600, f: B }), { maks: 560, alt: dag === 5 ? "Fra tegneboka til Vy: en tom side der det bare står Dag 5." : "Fra tegneboka til Vy: " + tekst }); };

const dagslutt = (d, km, l) => `<div style="display:grid;gap:12px;justify-items:center;width:100%;max-height:none">${logg(d, km, l)}${skisse(d)}</div>`;
return { PAA, skisse, dagslutt, S, FA, FOLK, INK, HAND, rd, G, P, L, C, El, R, TX, TL, toning, klipp, fig, scene, slump, mork, byste, portrett, kortFolk, dagskort, gaar, flokk, aas, snitt, fjord, gran, skog, bjork, laave, hus, kirke, milstein, stein, pose, lapp, STED, pkt, vei, LED, PLASS, kartet, stripe, aapning, himmel, strek, kortrad, soyler, logg, forside };

/* ---------- Forsiden ---------- */
function forside() { const b = 794, h = 740;
  return scene(b, h, toning(b, 420, "#3b7787", "#f7d09c") + C(560, 306, 58, "#fbe3a8") + snitt(0, 40, b, 230, 46, 21, "#ffffff3d", 3) + aas(330, 60, "#6b93a0", 6, b, 420) + aas(352, 50, "#4d7a88", 11, b, 430) + fjord(352, 150, b, "#5e9aa2", 9) + R(520, 352, 80, 118, "#fbe3a866") + aas(480, 70, "#8aa35c", 3, b, h) + laave(76, 452, .5) + skog(462, 650, 794, 6, .7, 5) + aas(560, 70, "#6f8d4b", 8, b, h)
    + P("M418 470C470 500 300 520 330 560C370 610 560 600 470 740H794V740H250C330 640 180 610 210 556C240 512 420 504 404 470Z", "#e6d3a4") + P("M404 470H418C470 500 300 520 330 560C370 610 560 600 480 740H250C330 640 180 610 210 556C240 512 420 504 404 470Z", "#dcc48c")
    + snitt(0, 580, 220, 150, 26, 12, "#ffffff33", 3) + snitt(560, 560, 230, 170, 30, 14, "#ffffff33", 3)
    + flokk(300, 600, .74, [["hallvard", { stav: 1 }], "vy", "brage", "hawra", "wiktor", ["jorid", { arm: "opp" }]], 62) + gaar(222, 622, .82, "eivor", { stav: 1, sekk: FA.rust })
    + milstein(640, 716, 1.75, "?") + pose(516, 690, .56), { rx: 0, alt: "En klasse går en sti langs fjorden i kveldssol. I forgrunnen står en milestein der det står Nidaros og et spørsmålstegn, og ved siden av ligger en liten grå pose med en blå knapp." }); }
}

const ORD = {
  "agnostiker": "En som mener at vi ikke kan vite om det finnes en gud.",
  "ahimsa": "Å ikke skade noe levende. Viktig i hinduismen, buddhismen og jainismen.",
  "antisemittisme": "Hat eller fordommer mot jøder.",
  "arabesk": "Et mønster av slyngende planter eller former som går inn i hverandre.",
  "arrangert ekteskap": "Familien foreslår hvem man kan gifte seg med, og begge kan si nei.",
  "ateist": "En som ikke tror at det finnes noen gud.",
  "Barnekonvensjonen": "Avtalen fra 1989 om rettighetene alle barn har.",
  "bekreftelsesfella": "Å legge merke til det som passer med det man alt tror, og bortforklare resten.",
  "Bergprekenen": "En samling av det Jesus lærte bort, i Matteusevangeliet.",
  "blasfemi": "Å håne det andre ser på som hellig. Det var forbudt i Norge fram til 2015.",
  "blot": "En norrøn seremoni med ofring og fest.",
  "bærekraft": "Å bruke det vi trenger, uten å ødelegge for dem som kommer etter.",
  "bønn": "Å henvende seg til Gud eller til en gud, med ord eller i stillhet.",
  "chuppa": "Taket av stoff som et jødisk brudepar står under.",
  "den gylne middelvei": "Tanken om at det gode ofte ligger mellom for mye og for lite.",
  "den gylne regel": "Gjør mot andre det du vil at de skal gjøre mot deg.",
  "den åttedelte veien": "Åtte råd i buddhismen for å leve godt og komme fri fra lidelse.",
  "det dobbelte kjærlighetsbudet": "Å elske Gud og å elske nesten sin som seg selv. Mange kristne regner det som det viktigste budet.",
  "diakoni": "Kirkens arbeid for å hjelpe mennesker som har det vanskelig.",
  "dilemma": "Et valg der gode grunner står mot hverandre.",
  "dissenterloven": "Loven fra 1845 som lot andre kristne enn lutheranere danne menigheter.",
  "dogme": "En læresetning som en religion regner som sann og viktig.",
  "dyd": "En god egenskap man kan øve på, som mot eller ærlighet.",
  "dåp": "En kristen seremoni der noen blir øst over med vann eller dukket under.",
  "egenverdi": "Verdien noe har i seg selv, og ikke fordi det er nyttig for noen.",
  "eksistensiell": "Som handler om det å være til: liv, død, mening og håp.",
  "erkebiskop": "En biskop som er leder for flere andre biskoper.",
  "etikk": "Å tenke over hva som er rett og galt, og hvorfor.",
  "fadder": "En voksen som har et eget ansvar for et barn som er døpt.",
  "filosofisk samtale": "En samtale der alle undersøker et spørsmål sammen, uten at noen skal vinne.",
  "forbilde": "En man ser opp til og vil lære av.",
  "forkynne": "Å fortelle om en tro for å få andre til å tro på den.",
  "fornorsking": "Statens forsøk på å få samer, kvener og andre til å bli som nordmenn.",
  "forvalteransvar": "Tanken om at mennesket skal passe på jorda, og ikke eie den.",
  "gyldig": "Et argument er gyldig når konklusjonen må være sann hvis premissene er det.",
  "hadith": "Fortellinger om det Muhammed sa og gjorde.",
  "hedning": "Et gammelt ord kristne brukte om folk med en annen tro.",
  "helgen": "Et menneske som mange kristne mener står særlig nær Gud.",
  "hellig": "Noe som er helt spesielt og skilt ut fra det vanlige, ofte fordi det hører til Gud eller guder.",
  "holocaust": "Nazistenes drap på omtrent seks millioner jøder under andre verdenskrig.",
  "Human-Etisk Forbund": "En organisasjon for humanister i Norge, startet i 1956.",
  "humanisme": "Et livssyn der menneskeverd, fornuft og ansvar står i sentrum, uten en gud.",
  "ikkevold": "Å kjempe mot urett uten å skade noen.",
  "ikon": "Et hellig bilde, særlig viktig i ortodokse kirker.",
  "jainisme": "En gammel religion fra India der ahimsa er svært viktig.",
  "kalligrafi": "Vakker skrift laget som kunst.",
  "katekisme": "En lærebok i kristen tro, ofte med spørsmål og svar.",
  "katolsk": "Som hører til kirken der paven er leder.",
  "kipa": "En liten, rund lue som mange jødiske gutter og menn bruker.",
  "kirkeåret": "Året slik kirken feirer det, fra advent til pinse og tida etter.",
  "kleberstein": "En myk stein som er lett å hugge i.",
  "konfirmasjon": "En markering av overgangen fra barn til ungdom. Den kan være kristen eller humanistisk.",
  "konklusjon": "Det man kommer fram til i en slutning.",
  "konventikkelplakaten": "Loven fra 1741 som forbød folk å holde religiøse møter uten at presten hadde sagt ja.",
  "konvertitt": "En som har skiftet religion eller livssyn.",
  "koranskole": "En skole der barn lærer å lese Koranen.",
  "kristning": "Overgangen fra norrøn tro til kristendom i et land.",
  "Kulisteinen": "En runestein fra Smøla der ordet «kristendom» står.",
  "kulturarv": "Bygninger, ting, tekster og skikker vi har fått av dem som levde før oss.",
  "langar": "Fellesmåltidet i en gurdwara, der alle får mat.",
  "levekår": "Det du har rundt deg: fred, mat, bolig, helsehjelp og skole.",
  "levesett": "Måten du lever på.",
  "lignelse": "En kort fortelling fra hverdagen som har en mening til.",
  "livsritual": "En seremoni som markerer en ny del av livet, for eksempel dåp eller bryllup.",
  "livssyn": "Et syn på livet, mennesket og hva som er rett. Det kan være med eller uten religion.",
  "luthersk": "Som bygger på det Martin Luther lærte bort.",
  "læstadiansk": "Som hører til den kristne vekkelsen etter Lars Levi Læstadius.",
  "mahayana": "En av hovedretningene i buddhismen, mest utbredt i Øst-Asia og Vietnam.",
  "mandala": "Et mønster i en sirkel som brukes i buddhismen og hinduismen.",
  "materiell kilde": "En ting vi kan lære av, for eksempel en bygning eller et smykke.",
  "meditasjon": "Å øve på å samle tankene.",
  "menneskerettighet": "En rettighet du har bare fordi du er et menneske.",
  "misjon": "Å arbeide for at andre skal ta imot en tro.",
  "monoteisme": "Tro på én gud.",
  "moral": "Det folk faktisk mener og gjør når det gjelder rett og galt.",
  "moské": "Et hus der muslimer ber sammen.",
  "motargument": "En grunn som taler mot det du mener.",
  "moteksempel": "Et eksempel som viser at en påstand eller slutning ikke holder.",
  "myte": "En fortelling om guder, verden og de store spørsmålene. Ordet sier ikke at den er løgn.",
  "nikah": "En muslimsk vielse.",
  "nirvana": "Målet i buddhismen, der lidelsen er slutt.",
  "noaidi": "En person i samisk religion som hadde kontakt med åndeverdenen.",
  "norm": "En regel for hvordan man bør oppføre seg.",
  "norrøn": "Fra Norge og Island i vikingtiden og middelalderen.",
  "ortodoks": "Brukes om kristne kirker, særlig i Øst-Europa, og om jøder som følger reglene strengt.",
  "ozonlaget": "Et lag høyt over jorda som verner oss mot farlige stråler fra sola.",
  "paradis": "Et godt sted hos Gud etter døden.",
  "pilegrim": "En som reiser til et hellig sted.",
  "pilegrimsreise": "En reise til et hellig sted.",
  "polyteisme": "Tro på flere guder.",
  "premiss": "En påstand som en slutning bygger på.",
  "protestantisk": "Som hører til kirkene som kom etter reformasjonen.",
  "puja": "Hinduistisk gudstjeneste, hjemme eller i tempelet.",
  "reformasjonen": "Da den lutherske kirken tok over for den katolske. I Norge skjedde det i 1537.",
  "reformjøde": "En jøde som mener at mange regler kan tilpasses tida vi lever i.",
  "religionsfrihet": "Retten til å tro, ikke tro og skifte tro.",
  "relikvie": "En rest av en helgen eller noe helgenen har eid.",
  "rettferdighet": "At folk får det de har rett på, og at ingen blir forskjellsbehandlet uten grunn.",
  "ritual": "En handling som gjøres på en fast måte og har en mening.",
  "sakrament": "En hellig handling der mange kristne mener at Gud gir noe, for eksempel dåpen.",
  "salat": "Den muslimske bønnen, fem ganger om dagen.",
  "samboere": "To som bor sammen som par uten å være gift.",
  "samenes nasjonaldag": "6. februar, til minne om det første samiske landsmøtet i Trondheim i 1917.",
  "samisk religion": "Den gamle religionen til samene, der naturen er full av krefter og åndelige vesener.",
  "samsara": "Kretsløpet av fødsel, død og ny fødsel.",
  "satyagraha": "Gandhis ord for å holde fast ved sannheten uten å bruke vold.",
  "sekularisering": "At religion får mindre å si i samfunnet.",
  "sekulær": "Som ikke styres av noen religion.",
  "seva": "Å hjelpe andre uten å få betalt. Viktig for sikher.",
  "sieidi": "Et samisk hellig sted, ofte en spesiell stein eller et fjell.",
  "sivil ulydighet": "Å bryte en urettferdig lov åpent og uten vold, og ta straffen.",
  "sjel": "Det i mennesket som mange tror er mer enn kroppen.",
  "sjiamuslim": "En muslim i den retningen som mener at Ali skulle lede etter Muhammed.",
  "skapelsesfortelling": "En fortelling om hvordan verden og menneskene ble til.",
  "slutning": "Når vi går fra noe vi vet, til noe nytt.",
  "stavkirke": "En gammel trekirke bygd med store stolper.",
  "sufi": "En muslim som søker nærhet til Gud, ofte med sang, dikt og stillhet.",
  "sunnimuslim": "En muslim i den største retningen i islam.",
  "symbol": "Et tegn eller en ting som viser til noe annet enn seg selv.",
  "sølibat": "Å la være å gifte seg og ha sex av religiøse grunner.",
  "tankeeksperiment": "En oppdiktet situasjon vi bruker for å prøve ut tankene våre.",
  "tankefeil": "En måte å tenke på som ser riktig ut, men som ikke holder.",
  "theravada": "En av hovedretningene i buddhismen, mest utbredt i Sri Lanka, Thailand og Myanmar.",
  "tvangsekteskap": "Et ekteskap der minst én ikke fikk velge fritt. Det er forbudt.",
  "urfolk": "Folk som bodde i et område før dagens stater ble til, som samene.",
  "verdi": "Noe som er viktig for oss, som ærlighet eller frihet.",
  "vigsel": "Selve handlingen der to blir gift.",
  "ytringsfrihet": "Retten til å si og skrive det man mener."
};
bok("krle-7", { navn: "KRLE 7", under: "Helt fram", fag: ["krle"], trinn: 7, sett: ["krle-7"], tegn: ["tro"], v: V, forside: () => V().forside(),
  om: `7B skal gå fra Stiklestad til Nidaros på ni dager. Lag 4 kommer sist, som vanlig.

Den andre kvelden finner de en pose i en gapahuk. I den ligger en stein og en lapp med fire tall. På baksiden av lappen står det: «Den skal helt fram.» Ingen vet hvem som har lagt den der. Skal de bære den videre? Og hva betyr egentlig «helt fram»?

Følg leden dag for dag gjennom det du skal kunne i KRLE på 7. trinn: tro og livssyn i Norge gjennom tusen år, religionsfrihet og fornorsking, regler og ritualer, ting og tekster fra gamle dager, familier, tenkere og vanskelige valg. Til slutt møter du de største spørsmålene, og du skriver dine egne svar.

Full av samtaler, kilder, dilemmaer og oppgaver på fem nivåer. Med fasit og ordliste.`,
  bruk: `Boka følger en klasse på en gammel pilegrimsled. Hvert kapittel er én dag, og hver dag har ett stort spørsmål.

- **Stedene finnes. Folkene gjør det ikke.** Du kan gå leden fra Stiklestad til Nidaros selv, og avstandene i boka stemmer omtrent. Stedene klassen kommer til, finnes også. Kvernbakken skole, gapahuken, steinen, bryllupet, båten til Vebjørn og alt folk sier og gjør på stedene, er diktet opp. Religionene, livssynene, lovene, tallene og historien er ekte.
- **Alle snakker bare for seg selv.** Når Hawra forteller hva hun gjør hjemme, vet du noe om Hawra. Andre muslimer kan gjøre det annerledes.
- **Du trenger ikke si hva du tror.** Ingen oppgaver krever det. Spør en oppgave hva *du* mener, holder det å svare så langt du har lyst.
- **Følg med på steinen.** Sporene ligger der fra den første dagen. Du kan finne svaret før lag 4 gjør det.
- **Bruk ei skrivebok.** Mange spørsmål har flere gode svar. Da gir fasiten et eksempel, og ditt svar kan være like godt.
- **Noen sider er alvorlige.** Kapittel 5 handler om fornorsking, krig og drap på folk på grunn av hvem de var. Kapittel 6 handler blant annet om tvang, og kapittel 10 om døden. Les dem gjerne sammen med en voksen.

Fagord med tykk skrift står i ordlista bakerst.`,
  ord: ORD
}, () => {
const { PAA, skisse, dagslutt, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, toning, fig, scene, slump, mork, byste, portrett, kortFolk, dagskort, gaar, flokk, aas, snitt, fjord, skog, kirke, milstein, kartet, aapning, himmel, strek, kortrad, soyler, logg, laave } = V();
// Døra som åpner seg litt etter litt: v = hvor åpen den er (0 til 1)
const dor = (v, o = {}) => { const w = 60 * (1 - v * .72), y = 14 * v; return R(-38, -104, 76, 106, "#5d4a38") + R(-30, -96, 60, 98, v ? "#fbe3a8" : "#2c2420") + (v ? P(`M30 2L${30 + 26 * v} 14H${-30 - 10 * v + 40 * (1 - v)}L-30 2Z`, "#fbe3a877") : "") + P(`M-30 -96L${-30 + w} ${-96 - y * .4}V${2 + y}L-30 2Z`, o.f || FA.rust) + L(`M${-30 + w * .22} ${-84}V${-6}M${-30 + w * .78} ${-84 - y * .3}V${-6 + y * .7}`, mork(o.f || FA.rust, .72), 3) + C(-30 + w * .86, -44 + y * .3, 3.6, FA.oker) + (o.las ? R(-2, -52, 26, 20, "#8b8f94", 3, 2) + L("M4 -52V-60Q11 -70 18 -60V-52", "#5b5f63", 4) : ""); };
const dorer = l => fig(540, 436, l.map(([aar, v, t, o], i) => G(90 + i % 3 * 180, 116 + Math.floor(i / 3) * 224, 1, dor(v, o) + TX(0, 40, aar, { s: 23, v: 800, f: PAA(FA.rust) }) + TL(0, 62, t, { s: 16, v: 600, lh: 19, f: INK }))).join(""), { maks: 560, alt: "Dører som åpner seg litt etter litt: " + l.map(q => q[0] + " " + q[2].join(" ")).join(", ") });
const sikkert = l => fig(l.length * 262 - 12, 262, l.map(([t, f, r], i) => G(i * 262, 0, 1, R(1.5, 1.5, 247, 249, FA.papir, 8, 2) + P("M1.5 10Q1.5 1.5 10 1.5H240Q248.5 1.5 248.5 10V44H1.5Z", f) + TX(125, 31, t, { s: 20, v: 800, f: "#fff" }) + r.map((x, j) => C(20, 71 + x[0] * 21, 4, f) + TL(34, 76 + x[0] * 21, x[1], { a: "start", s: 16, v: 500, lh: 21 })).join(""))).join(""), { maks: 780, alt: l.map(q => q[0] + ": " + q[2].map(x => x[1].join(" ")).join(" ")).join(". ") });
const start = () => aapning(1, himmel("#a9cdd6", "#f1e6cb") + strek(200, 60, 1.2) + strek(800, 96, 1) + aas(200, 70, "#7fa0a4", 4) + aas(232, 50, "#93a964", 2) + skog(222, 20, 330, 12, .6, 3) + skog(218, 820, 990, 7, .55, 8) + kirke(700, 228, .95) + aas(262, 40, "#7d9a50", 7) + snitt(0, 270, 1000, 56, 40, 5, "#ffffff33") + milstein(880, 322, 1.2, 98) + flokk(396, 302, .8, [["wiktor"], ["hawra"], ["brage"], ["vy"], ["hallvard"], ["jorid", { arm: "opp" }]], 58) + gaar(318, 314, .86, "eivor", { stav: 1, sekk: FA.rust }), "Lag 4 og læreren Eivor er på vei ut fra Stiklestad. Bak dem ligger en hvit steinkirke, og foran står en milestein med tallet 98.");

const kap1 = { navn: "Nittiåtte kilometer igjen", f: start(), laer: [
  "fortelle om tro i Norge før og etter slaget på Stiklestad i 1030",
  "skille mellom det vi vet, det vi tror, og det som er blitt fortalt",
  "forklare hvordan tro og livssyn i Norge har endret seg gjennom tusen år",
  "fortelle hvem som ikke fikk komme inn, og hvordan religionsfriheten vokste fram",
  "lese tall om medlemmer, og si hva tallene ikke forteller"
], inn: [
  { les: "Loggbok for lag 4, dag 1", av: "Skrevet av Jorid", f: dagskort("jorid", 1, "mandag 7. juni", "10 km å gå", "Sol og lett vind", ["Hvem bestemmer hva folk skal tro?"]), tekst: `Eivor sier at den som skriver logg, skal skrive det som skjedde, og ikke det som burde ha skjedd. Det som burde ha skjedd, er at vi gikk klokka 09.00. Vi gikk klokka 09.52. Wiktor fant ikke den ene skoen sin. Den satt på foten til Brage.

7B på Kvernbakken skole har ni dager på seg fra Stiklestad til Nidaros. Det er 98 kilometer å gå, og så er det en båttur. Siden vi bor i Trondheim, går vi i grunnen hjem, og det må være den tregeste måten noen har kommet seg hjem på. Toget bruker under to timer. Jeg spurte om det.

Lag 4 er Wiktor, Hawra, Brage, Vy, Hallvard og meg. Jeg har kartet. Vi skal være først. Akkurat nå er vi sist, for Eivor går alltid bakerst, og hun går med oss. Hun sier at den som går sist, ser mest.

Før vi gikk, spurte hun hva pilegrimene gjorde da de endelig var framme. «De ba», sa Wiktor. «Og så?» sa Eivor. Det visste ingen. Nå står det øverst på lista over spørsmål vi ikke har svart på. Jeg liker ikke den lista.` },
  { f: kortFolk([["jorid", "Jorid", ["Har kartet, klokka og", "dårlig tid. Hjemme snakker", "de aldri om tro."]], ["wiktor", "Wiktor", ["Synger når det blir stille.", "Familien er katolsk. Faren,", "Hubert, kjører bagasjen."]], ["hawra", "Hawra", ["Spør: «Hvordan vet du det?»", "Håndballkeeper. Muslim,", "og familien er sjia."]], ["brage", "Brage", ["Begynner setninger med", "«egentlig». Foreldrene er", "humanister."]], ["vy", "Vy", ["Tegner alt. Mor er buddhist,", "far er katolikk, og katten", "er visst nøytral."]], ["hallvard", "Hallvard", ["Sier lite. Vil ikke fortelle", "hva han tror. Det er lov."]], ["eivor", "Eivor", ["Lærer. Går alltid sist og", "svarer på spørsmål med", "et nytt spørsmål."]], ["stian", "Stian", ["Lærer. Går alltid først og", "sier «bare litt til». Det er", "aldri litt."]]], { kol: 2, w: 350, maks: 700 }), t: "Lag 4 og de to lærerne. **Hvem ville du ha gått ved siden av?**" },
  { f: kartet({ alt: "Forenklet kart over Trondheimsfjorden. Leden går fra Stiklestad om Verdal, Munkeby, Alstadhaug, Laberget, Ekne, Hellberg og Frosta til øya Tautra, og derfra går det båt til Nidaros." }), t: "Kartet til Jorid. Tallene viser hvor mange kilometer det er igjen å gå til Nidaros fra hvert sted de skal sove. Båtturen er stiplet og ikke regnet med." },
  { tenk: "Se på kartet. a) Hvor langt skal klassen gå mellom Munkeby og Laberget? b) Omtrent hvilken himmelretning går de i, når nord er opp? c) Nidaros er det gamle navnet på en by. Hvilken?", svar: "a) 77 − 55 = 22 kilometer. b) Mot sørvest. c) Trondheim." }
], del: [
  { navn: "Mannen som har dødd 31 ganger", km: "KM14599 KM14600", inn: [
    `Gaute har dødd 31 ganger. Hver sommer, i slutten av juli, blir *Spelet om Heilag Olav* spilt ute på Stiklestad, og Gaute er kriger i hæren. Han pleier å falle på samme sted, for der er det mykt.

«Hvem kjemper du for?» spurte Wiktor. «Kongen eller bøndene?»

«Det varierer», sa Gaute. «De trodde nok på det samme, de fleste av dem. Det er ikke så lett å se på en hær hva den er uenig om.»`,
    { f: portrett("gaute"), side: true },
    `### Før kirkene kom
For litt over tusen år siden trodde mange i landet på de **norrøne** gudene, som Odin, Tor og Frøya. De hadde ikke noe eget ord for religion. De snakket om *skikk*, altså det man gjorde. De holdt **blot**, en seremoni med ofring og fest, for å få fred og et godt år.

Samene hadde sin egen **samiske religion**. Mange så hele naturen som levende. Et fjell eller en stein kunne være **hellig**, og en **noaidi** kunne snakke med kreftene i verden for de andre. Norrøne folk og samer møttes, handlet og lærte av hverandre, også her i Trøndelag.

### Da kongene bestemte
Kristendommen kom ikke på én dag. Folk møtte den på reiser, og noen tok den med hjem. Så bestemte noen konger seg for at hele landet skulle bli kristent. Olav Tryggvason og Olav Haraldsson brukte avtaler og gaver, men også trusler og vold. Å gjøre et folk kristent kalles **kristning**.

I 1028 måtte Olav Haraldsson flykte fra landet. To år etter kom han tilbake for å ta makten igjen. På Stiklestad møtte han en hær av bønder og stormenn, og der døde han. Lenge ble slaget fortalt som en kamp mellom kristne og **hedninger**, altså folk som ikke var kristne. I dag mener de fleste forskere at mange på begge sider var kristne, og at det mest handlet om makt.

Året etter ble Olav erklært for en **helgen**, et menneske mange kristne mener står særlig nær Gud. Folk fortalte om undere ved graven i Nidaros, og byen ble et av de viktigste stedene i Norden for **pilegrimer**, folk som reiser til et hellig sted. Den døde kongen fikk mer å si for troen i landet enn den levende hadde fått.`,
    { f: sikkert([["Vi vet", FA.djup, [[0, ["Olav døde i et slag", "i 1030."]], [2.6, ["Han ble regnet som", "helgen allerede i 1031."]], [5.2, ["Folk reiste til Nidaros", "på grunn av ham."]]]], ["Vi tror", FA.mose, [[0, ["Slaget sto 29. juli."]], [1.6, ["Mange på begge sider", "var kristne."]], [4.2, ["Det handlet mest", "om makt."]]]], ["Det ble fortalt", FA.rust, [[0, ["Sola ble svart midt", "under slaget."]], [2.6, ["Hår og negler vokste", "på den døde kongen."]]]]]), t: "Tre slags kunnskap om 1030. Sagaene ble skrevet rundt to hundre år etter slaget. Det som ble fortalt, er også en kilde. Det forteller hva folk mente om Olav senere." },
    { feil: "«I 1030 ble Norge kristent.»", rett: "Kristendommen kom litt etter litt, gjennom flere hundre år. Det var kristne her før slaget, og mange gamle skikker levde videre lenge etterpå. 1030 er blitt et merke vi har satt i en lang historie." },
    { snakk: "Bak alteret i Stiklestad kirke skal steinen Olav støttet seg til da han døde, være murt inn i veggen. Pilegrimer trodde lenge at den kunne gjøre folk friske. Ingen vet sikkert om det er den rette steinen.\n\n«Da er den vel ikke noe verdt», sa Brage.\n\n«For hvem?» sa Eivor.\n\nHva gjør en stein viktig? Må fortellingen om den være sann?", navn: "Steinen i veggen" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr disse ordene? Skriv en kort forklaring til hvert.\na) blot\nb) helgen\nc) pilegrim", linjer: 3, svar: "a) En norrøn seremoni med ofring og fest. b) Et menneske mange kristne mener står særlig nær Gud. c) En som reiser til et hellig sted." },
    { grad: 1, sp: "Hvor døde Olav Haraldsson, og i hvilket år?", linjer: 1, svar: "På Stiklestad i 1030." },
    { grad: 2, sp: "Hører setningen til «vi vet», «vi tror» eller «det ble fortalt»? Se på figuren.\na) Hår og negler vokste på den døde kongen.\nb) Olav ble regnet som helgen i 1031.\nc) Slaget sto 29. juli.", svar: "a) Det ble fortalt. b) Vi vet. c) Vi tror." },
    { grad: 2, sp: "Nevn to måter kristendommen kom til Norge på.", linjer: 2, svar: "Eksempel: Folk møtte den på reiser og tok den med hjem. Konger bestemte at landet skulle bli kristent, og brukte både avtaler og vold." },
    { grad: 3, sp: "Forklar hvorfor det ikke passer å kalle slaget på Stiklestad «de kristne mot hedningene».", linjer: 3, svar: "Eksempel: Mange på begge sider var trolig kristne. Striden handlet mest om hvem som skulle ha makten i landet." },
    { grad: 3, sp: "Hvorfor kan også en fortelling som neppe er sann, være en nyttig kilde?", linjer: 3, svar: "Eksempel: Fortellingen om håret og neglene sier lite om kroppen til kongen, men den viser at folk så på ham som hellig og ville overbevise andre om det." },
    { grad: 4, sp: "«De hadde ikke noe eget ord for religion. De snakket om skikk.» Hva sier det om forskjellen på religion den gangen og slik mange bruker ordet i dag?", linjer: 4, svar: "Eksempel: Den gangen var det viktigste å gjøre det samme sammen med de andre, som å blote. I dag tenker mange at religion mest er det hver enkelt tror på inni seg." },
    { grad: 5, sp: "Tenk deg at du skal skrive skiltet ved Stiklestad. Det har plass til høyst 40 ord, og det skal være sant også om femti år. Hva skriver du, og hva lar du være å skrive?", linjer: 5, svar: "Eksempel: «Her, eller nær her, døde kong Olav Haraldsson i et slag i 1030. Året etter ble han regnet som helgen, og folk begynte å reise til graven hans i Nidaros.» Jeg skriver ikke hvilken side som var kristen, for det er for enkelt." }
  ] },
  { navn: "Kongen bestemmer", ferd: ["kr7-historie"], antall: [1, 2, 2, 1, 1], inn: [
    `«Hvor mange religioner har vært lov i Norge?» spurte Hawra.

«Når da?» sa Eivor.

Det er et godt motspørsmål. I nesten åtte hundre år skulle alle i landet ha den samme troen. Historien kan deles i fire deler. Grensene mellom dem er aldri så skarpe som strekene på figuren.`,
    { f: F.tidslinje([[1030, "Stiklestad"], [1537, "Reformasjonen"], [1814, "Grunnloven"], [1964, "Religionsfrihet"]], { fra: 800, til: 2050, perioder: [[800, 1030, "Norrønt og samisk"], [1030, 1537, "Katolsk"], [1537, 1845, "Luthersk"], [1845, 2050, "Mangfold"]] }), t: "Fire deler av den samme historien. Den samiske religionen fantes lenge etter 1030, men ble mer og mer presset." },
    `### Paven og pilegrimene (til 1537)
Kirken i Norge var **katolsk**, med paven i Roma på toppen. I 1152 eller 1153 fikk Nidaros sin egen **erkebiskop**, som ledet kirken fra Isle of Man til Grønland. Det ble bygd stavkirker, steinkirker og klostre. Et av de eldste klostrene sto på øya Selja ved Stad, der fortellingen om helgenen Sunniva hører hjemme. Folk ba til Maria og helgenene, og de gikk til Nidaros.

### Alle skal være lutheranere (fra 1537)
Munken Martin Luther mente at folk ikke kunne gjøre seg fortjent til Guds nåde ved å gå til hellige steder eller gi penger til kirken. Kongen i København var enig, og i 1537 bestemte han at Norge skulle bli **luthersk**. Klostrene ble stengt, og det ble slutt på de store pilegrimsreisene.

Kongen og kirken hørte nå sammen. I 1736 måtte alle unge bli **konfirmert**. De måtte vise presten at de kunne kristendommen, og da måtte de lære å lese. I 1741 kom **konventikkelplakaten**, en lov som forbød religiøse møter uten at presten hadde sagt ja. Bonden **Hans Nielsen Hauge** gikk rundt i landet og talte likevel, og han satt mange år i fengsel for det.

### En grunnlov med en lukket dør (1814)
I 1814 fikk Norge en av de friere grunnlovene i Europa. Likevel sto det i paragraf 2 at jøder ikke fikk komme inn i landet. Jesuitter og munkeordener var også utestengt.

Ikke alle passet inn i kongens kirke, heller ikke før 1814. Samene holdt fast ved mye av det gamle, og i Neiden, helt øst i Finnmark, var skoltesamene blitt **ortodokse** kristne på 1500-tallet. Kapellet deres er knapt større enn et soverom, og det står der ennå.

Dikteren **Henrik Wergeland** kjempet for å åpne døra for jødene, men han døde før det skjedde. I 1842 ble møteforbudet fjernet. I 1845 kom **dissenterloven**, som lot kristne utenfor statskirken danne egne menigheter. I 1851 fikk jødene komme inn. Først i 1964 sto det i Grunnloven at alle har rett til å utøve sin religion fritt.`,
    { f: dorer([["1814", 0, ["Jøder, jesuitter og", "munker holdes ute"], { las: 1 }], ["1842", .18, ["Alle får holde", "møter"]], ["1845", .35, ["Andre kristne får", "egne menigheter"]], ["1851", .52, ["Jøder får komme", "til landet"]], ["1964", .8, ["Religionsfrihet i", "Grunnloven"]], ["2012", 1, ["Kongen leder ikke", "kirken lenger"]]]), t: "Døra ble åpnet litt etter litt. Munkeordener fikk komme inn i 1897, og jesuittene først i 1956." },
    { eks: "Hvorfor fikk ikke Hauge holde møter, når han var en kristen lutheraner?", los: ["Finn ut hva loven sa. Konventikkelplakaten forbød møter som presten ikke hadde godkjent.", "Finn ut hva som var viktig for dem som laget loven. Kongen og prestene ville ha kontroll med hva folk hørte.", "Da ser vi at loven handlet om **makt** like mye som om tro. Hauge trodde omtrent det samme som presten. Problemet var at en bonde talte og folk hørte på ham."] },
    { regel: "**Religionsfrihet** har flere deler: å kunne ha en tro, å kunne bytte den, å kunne la være å tro, og å kunne vise troen sin sammen med andre. I Norge kom delene til ulik tid.", navn: "Frihet på avbetaling" }
  ], oppg: [
    { grad: 2, sp: "Hvorfor førte konfirmasjonen i 1736 til at flere lærte å lese?", linjer: 2, svar: "Alle unge måtte vise presten at de kunne kristendommen, og det lærte de fra bøker. Da måtte også fattige barn lære å lese." },
    { grad: 4, sp: "Se på figuren med dørene. Velg to av årene, og forklar hvem som fikk mer frihet, og hvem som fortsatt sto utenfor.", linjer: 4, svar: "Eksempel: I 1845 fikk andre kristne enn lutheranere danne egne menigheter, men jøder fikk fortsatt ikke komme til landet. I 1851 fikk jødene komme inn, men det gikk over hundre år til før religionsfriheten sto tydelig i Grunnloven." },
    { grad: 5, sp: "«Norge har alltid vært et fritt land.» Bruk minst tre årstall fra denne delen til å forklare hva som mangler i setningen.", linjer: 5, svar: "Eksempel: I 1741 ble det forbudt å holde religiøse møter uten prestens tillatelse. I 1814 fikk ikke jøder komme inn i landet. Religionsfriheten kom tydelig inn i Grunnloven først i 1964. Friheten har altså vokst fram litt etter litt, og ikke alle fikk den samtidig." }
  ] },
  { navn: "Hvem teller vi?", km: "KM14599 KM14608", inn: [
    `«I vårt lag er det én katolikk, én muslim, én humanist, én halvt av hvert, én ingenting og én hemmelig», sa Brage.

«Jeg er ikke halvt av hvert», sa Vy. «Jeg er hele meg.»

«Og jeg er ikke hemmelig», sa Hallvard. «Jeg vil bare ikke si det.»

Eivor nikket mot Hallvard. «Du har rett til å ha en tro eller et livssyn, og du har rett til å la være å fortelle om det. Ingen lærer kan kreve svar.»

### Hvordan landet forandret seg
Fra 1960-årene kom det flere folk til Norge for å arbeide eller for å finne trygghet, og noen hadde med seg religioner som få her kjente. Den første **moskeen** i Oslo åpnet i 1974. I dag er det også gurdwaraer, buddhistiske og hinduistiske templer, synagoger og ortodokse kirker i landet.

Samtidig ble mange mindre religiøse. **Human-Etisk Forbund** ble stiftet i 1956. Medlemmene bygger på **humanisme**, et livssyn som setter mennesket, fornuften og ansvaret vårt for hverandre i sentrum, uten å bygge på en gud. Når religion får mindre å si i et samfunn, kaller vi det **sekularisering**.

I 2012 ble Grunnloven endret. Kongen var ikke lenger kirkens overhode, og fra 2017 er prestene heller ikke ansatt av staten. Den norske kirke kalles fortsatt *folkekirke* i Grunnloven, og staten skal støtte andre tros- og livssynssamfunn på lik linje.`,
    { f: soyler([["Kristne utenfor", 391, "391 000"], ["Islam", 202, "202 000"], ["Livssyn", 159, "159 000"], ["Buddhisme", 23, "23 000"], ["Hinduisme", 15, "15 000"], ["Sikhisme", 4.5, "4 500"], ["Jødedom", .77, "770"]], { alt: "Medlemmer i tros- og livssynssamfunn utenfor Den norske kirke 1. januar 2026. Kristne 391 000, islam 202 000, livssyn 159 000, buddhisme 23 000, hinduisme 15 000, sikhisme 4 500 og jødedom 770." }), t: "Medlemmer i tros- og livssynssamfunn utenfor Den norske kirke 1. januar 2026, avrundet. Den norske kirke hadde i tillegg 3,4 millioner medlemmer, omtrent 61 av 100 innbyggere. Kilde: Statistisk sentralbyrå (SSB)." },
    `### Det tallene ikke sier
Tallene viser **medlemmer**. De viser ikke hva folk tror. Noen er medlem fordi foreldrene meldte dem inn som små. Noen tror på Gud uten å være medlem noe sted. Noen går i kirken på julaften og i ingenting ellers. Og noen bytter.

En annen ting tallene kan vise, er **endring**. I 2001 ble omtrent 80 av 100 nyfødte døpt i Den norske kirke. I 2025 var det omtrent 52 av 100. Det betyr ikke at hvert barn tror mindre. Det betyr at færre familier velger dåp.`,
    { eks: "«Det er 202 000 muslimer i Norge.» Er setningen riktig?", los: ["Finn ut hva som er talt. Tallet gjelder *medlemmer* i muslimske trossamfunn.", "Hvem kan mangle? Muslimer som ikke er medlem i noe trossamfunn.", "Hvem kan være med uten at det passer helt? Medlemmer som ikke regner seg som religiøse.", "En mer nøyaktig setning er: «Muslimske trossamfunn i Norge hadde omtrent 202 000 medlemmer 1. januar 2026.»"] },
    { tenk: "Hallvard skulle fylle ut et skjema der det sto «Religion: ____». Han lot feltet stå tomt. Hva kan et tomt felt bety? Finn minst tre muligheter.", linjer: 3, svar: "Eksempel: Han vet det ikke. Han har ingen religion. Han vil ikke fortelle det. Han synes ikke spørsmålet passer. Han har flere." }
  ], oppg: [
    { grad: 1, sp: "Hva heter det når religion får mindre å si i et samfunn?", linjer: 1, svar: "Sekularisering." },
    { grad: 1, sp: "Se på søylene. Hvilken gruppe har flest medlemmer etter de kristne: islam, buddhisme eller livssyn?", svar: "Islam, med omtrent 202 000 medlemmer." },
    { grad: 2, sp: "Omtrent hvor mange flere medlemmer har muslimske trossamfunn enn livssynssamfunn i Norge?", svar: "Omtrent 43 000 flere (202 000 − 159 000)." },
    { grad: 2, sp: "Hva står i sentrum i humanismen?", linjer: 2, svar: "Mennesket, fornuften og ansvaret vi har for hverandre, uten å bygge på en gud." },
    { grad: 3, sp: "Forklar forskjellen på å være medlem i et trossamfunn og å tro.", linjer: 3, svar: "Eksempel: Å være medlem betyr at navnet ditt er meldt inn. Å tro er noe du gjør selv. Du kan være medlem uten å tro, og tro uten å være medlem." },
    { grad: 3, sp: "I 2001 ble omtrent 80 av 100 nyfødte døpt i Den norske kirke, og i 2025 omtrent 52 av 100. Gi to forklaringer på nedgangen som kan være sanne samtidig.", linjer: 3, svar: "Eksempel: Færre foreldre er kristne. Flere familier har en annen religion eller et annet livssyn. Noen velger navnefest. Noen vil at barnet skal bestemme selv når det blir større." },
    { grad: 4, sp: "Jødiske trossamfunn i Norge har omtrent 770 medlemmer. Hvilke hendelser fra norsk historie kan være med på å forklare at tallet er så lavt?", linjer: 4, svar: "Eksempel: Jøder fikk ikke komme til landet før 1851. Under andre verdenskrig ble 773 jøder sendt bort fra Norge, og færre enn 40 av dem overlevde. (Mer om dette i kapittel 5.)" },
    { grad: 5, sp: "Lag tre spørsmål som ville gitt et bedre bilde av hva folk i Norge tror, enn medlemstallene gjør. Husk at ingen skal føle seg tvunget til å svare.", linjer: 5, svar: "Eksempel: 1) Hvor viktig er religion eller livssyn i hverdagen din? 2) Hender det at du ber eller mediterer? 3) Tror du på noe du ikke kan bevise? Hvert spørsmål bør ha «vil ikke svare» og «vet ikke» som valg." }
  ] }
], sam: [
  "Før kristendommen hadde folk i Norge norrøn tro og samisk religion. Kristningen tok flere hundre år.",
  "Olav Haraldsson døde på Stiklestad i 1030. Han ble regnet som helgen, og Nidaros ble et stort pilegrimsmål.",
  "Norge var katolsk til 1537 og luthersk etterpå, fordi kongen bestemte det.",
  "Hauge ble fengslet for å tale uten lov. Grunnloven stengte jøder ute fra 1814 til 1851. Religionsfriheten kom tydelig inn i Grunnloven i 1964.",
  "I dag er det mange religioner og livssyn i Norge. Tall over medlemmer forteller ikke hva folk tror."
], samf: dagslutt(1, "98 → 88 km", ["Gikk 10 km. Tid: 4 timer og 6 minutter.", "Wiktor sang i 9 av dem.", "Spørsmål vi ikke har svart på:", "1. Hva gjorde pilegrimene da de var framme?", "2. Blir en stein mindre viktig hvis den er feil stein?"]) };
return [kap1]; });
}
