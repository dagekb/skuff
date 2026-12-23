/* KRLE 9: «Lånt». Tegnehjelperne, ordlista og kapittel 1 står her, ett kapittel per fil i krle-9b.js til krle-9k.js.
   Rammen: På den oppdiktede Haugmyr ungdomsskole finner tre elever et skap med ting som en lærer lånte og aldri leverte tilbake, og en lånebok.
   Det går over åtte uker fra tirsdag 18. august til torsdag 8. oktober 2026, men året nevnes ikke. Alle långiverne er diktet opp og snakker bare for seg selv.
   Boka har en gåte om lån nummer 12. Løsningen står bare i siste delkapittel (11D). Den skal ikke røpes i ordlista, i kapittelnavn, i fasit, i
   figurtekster eller på baksiden. Kildene til tallene står ved tallene. Ingen profet i islam er tegnet. */
{
let lager = null;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const S = "#2b2622", FA = { brun: "#83492a", oker: "#d99a3a", rust: "#b5533f", sjo: "#3c6e71", natt: "#284b63", salvie: "#8aa17a", krem: "#f7f0e0", kort: "#fbf5e4", linje: "#d8cba9", blekk: "#28406b", skap: "#5f7a70", skapm: "#46605a", hylle: "#7c958a", papp: "#d9b98a", messing: "#d2a03c", messingm: "#8d6218", graa: "#a9a59b", hvit: "#fffdf8", lilla: "#7d62a8" };
const rd = x => Math.round(x * 10) / 10, INK = "var(--ink)", SVAK = "var(--svak)", SERIF = "Kildeserif,Georgia,serif";
const mork = (f, k = .8) => { const n = parseInt((f || "#000000").slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.min(255, Math.round(c * k)).toString(16).padStart(2, "0")).join(""); };
const lys = (f, a = .3) => { const n = parseInt(f.slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.round(c + (255 - c) * a).toString(16).padStart(2, "0")).join(""); };
const P = (d, f, w = 0, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${rd(w)}" stroke-linejoin="round" stroke-linecap="round"` : ""}${x ? " " + x : ""}/>`;
const L = (d, s = S, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${rd(w)}" stroke-linejoin="round" stroke-linecap="round"${x ? " " + x : ""}/>`;
const C = (x, y, r, f, w = 0, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, a, b, f, w = 0, s = S, e = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${e ? " " + e : ""}/>`;
const R = (x, y, b, h, f, r = 0, w = 0, s = S, e = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}"${r ? ` rx="${r}"` : ""}${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${e ? " " + e : ""}/>`;
const G = (x, y, k, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""} scale(${k})">${inni}</g>`;
const TX = (x, y, t, o = {}) => `<text x="${rd(x)}" y="${rd(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 17}" font-weight="${o.v || 600}" fill="${o.f || INK}"${o.h ? ` font-family="${o.h}"` : ""}${o.k ? ` font-style="italic"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}${o.r ? ` transform="rotate(${o.r} ${rd(x)} ${rd(y)})"` : ""}>${t}</text>`;
const TL = (x, y, l, o = {}) => [].concat(l).map((t, i) => TX(x, y + i * (o.lh || (o.s || 17) * 1.28), t, o)).join("");
let nr = 0;
const klipp = (form, inni) => { const id = "k9k" + ++nr; return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
const toning = (a, b, form, o = {}) => { const id = "k9t" + ++nr; return `<defs><linearGradient id="${id}" x1="${o.x1 || 0}" y1="${o.y1 || 0}" x2="${o.x2 || 0}" y2="${o.y2 === undefined ? 1 : o.y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${form(`url(#${id})`)}`; };
const fig = (b, h, inni, o = {}) => `<svg class="fig" viewBox="0 0 ${rd(b)} ${rd(h)}" style="max-width:${Math.round(o.maks || b)}px;width:100%" role="img" aria-label="${(o.alt || "Tegning").replace(/([.!?…])\./g, "$1").replace(/"/g, "&quot;")}">${inni}</svg>`;
const brytt = (t, n) => { const l = [""]; for (const o of String(t).split(" ")) (l[l.length - 1] + " " + o).trim().length > n ? l.push(o) : l[l.length - 1] = (l[l.length - 1] + " " + o).trim(); return l; };

/* ---------- De tolv tingene ----------  Hver ting står på y = 0, midt på x = 0, og er rundt 130 høy */
const M = FA.messing, MM = FA.messingm, ML = "#f1cf7a", flamme = (x, y, k = 1) => P(`M${x} ${y - 17 * k}Q${x + 7 * k} ${y - 6 * k} ${x} ${y}Q${x - 7 * k} ${y - 6 * k} ${x} ${y - 17 * k}Z`, "#f39a2b") + P(`M${x} ${y - 10 * k}Q${x + 3 * k} ${y - 4 * k} ${x} ${y}Q${x - 3 * k} ${y - 4 * k} ${x} ${y - 10 * k}Z`, "#ffe08a");
const TING = {
  // Stående messinglampe med fem veker, slik den brukes i mange tamilske hjem
  lampe: (o = {}) => P("M-36 0Q-36 -8 -26 -10Q-12 -14 -8 -20H8Q12 -14 26 -10Q36 -8 36 0Z", M, 2, MM) + L("M-28 -5H28", ML, 2.4) + P("M-6 -20Q-10 -28 -5 -32Q-9 -40 -4 -46V-66Q-10 -72 -4 -78V-88H4V-78Q10 -72 4 -66V-46Q9 -40 5 -32Q10 -28 6 -20Z", M, 2, MM) + L("M-1.6 -84V-24", ML, 2.6) + P("M-46 -97Q-42 -101 -34 -99H34Q42 -101 46 -97Q38 -84 14 -82H-14Q-38 -84 -46 -97Z", M, 2, MM) + E(0, -99, 34, 5, mork(M, .72), 1.6, MM) + L("M-34 -91Q0 -84 34 -91", ML, 2) + P("M-4 -99Q-9 -108 -3 -114Q-7 -121 0 -134Q7 -121 3 -114Q9 -108 4 -99Z", M, 2, MM) + (o.tent === false ? "" : [[-42, -100, .9], [-22, -103, .8], [22, -103, .8], [42, -100, .9]].map(a => flamme(...a)).join("")),
  // Trefisk (mõ) på pute, med kølle
  fisk: () => P("M-50 -4Q-54 -16 -40 -18H40Q54 -16 50 -4Q48 0 40 0H-40Q-48 0 -50 -4Z", "#b23c3a", 2, "#6d1f20") + L("M-44 -9H44", "#d9a33a", 2.2, `stroke-dasharray="2 5"`) + P("M-42 -50Q-44 -92 -4 -96Q40 -98 44 -56Q46 -18 0 -17Q-40 -18 -42 -50Z", "#a5632f", 2.4, "#54290f") + P("M-34 -62Q-28 -86 -4 -88Q14 -88 24 -80Q0 -82 -14 -74Q-26 -68 -34 -62Z", "#c98a50") + P("M-40 -40Q-6 -52 43 -46L43 -37Q-6 -42 -38 -31Z", "#2c140a", 1.4, "#54290f") + C(-16, -66, 7.5, "#fbf3df", 2, "#54290f") + C(-16, -66, 3.4, S) + [[6, -76], [20, -72], [32, -64], [10, -62], [24, -58]].map(([x, y]) => L(`M${x - 6} ${y - 4}q7 4 0 9`, "#54290f", 2)).join("") + P("M-6 -95Q-14 -112 2 -114Q18 -112 8 -96Z", "#a5632f", 2.2, "#54290f") + C(1, -105, 3.6, "#2c140a") + L("M22 -24L62 -106", "#7b4a26", 5.4) + G(64, -111, 1, E(0, 0, 9, 12, "#7d2a2a", 2, "#4a1616"), 28),
  lupe: () => L("M20 -52L48 -14", "#5b3a22", 14) + L("M21 -54L47 -18", "#8a5c38", 6) + L("M13 -62L22 -50", MM, 9) + C(-10, -92, 42, "#e3eef0", 8, MM) + C(-10, -92, 42, "none", 3.4, ML) + P("M-38 -104Q-32 -124 -10 -126Q-26 -116 -30 -98Z", "#ffffff") + L("M12 -72q8 -8 8 -20", "#fff", 3),
  // Ametyst: krystallgruppe på grå stein
  krystall: () => P("M-50 0Q-56 -18 -36 -24L36 -26Q56 -18 50 0Z", "#8d8791", 2, "#4b4552") + [[-30, -22, -16, 26, 60, 0], [28, -22, 17, 24, 54, 0], [-6, -22, -4, 32, 104, 0], [12, -20, 9, 22, 74, 0], [-20, -16, -24, 18, 34, 0], [38, -14, 26, 16, 30, 0]].map(([x, y, v, b, h]) => G(x, y, 1, P(`M${-b / 2} 0V${-h * .72}L0 ${-h}L${b / 2} ${-h * .72}V0Z`, "#8f6cc0", 2, "#48306e") + P(`M${-b / 2} 0V${-h * .72}L0 ${-h}L${-b * .12} ${-h * .66}V0Z`, "#c3a8e3") + P(`M${b * .2} 0V${-h * .67}L0 ${-h}L${b / 2} ${-h * .72}V0Z`, "#6a4a9c") + L(`M${-b * .12} 0V${-h * .66}L0 ${-h}L${b * .2} ${-h * .67}V0`, "#48306e", 1.2), v)).join(""),
  // Stein med lav og en lys åre
  stein: () => P("M-52 -6Q-58 -34 -34 -56Q-14 -76 18 -66Q48 -56 54 -26Q58 -4 42 0H-40Q-50 0 -52 -6Z", "#8b8a84", 2.4, "#4a4945") + P("M-34 -50Q-14 -72 18 -62Q36 -56 44 -42Q14 -52 -34 -50Z", "#aaa9a2") + L("M-50 -18Q-20 -26 0 -14T50 -18", "#e9e6da", 4.4) + L("M-10 -20Q-4 -36 8 -44", "#e9e6da", 2.6) + [[-26, -38, 8, "#c9a437"], [-15, -42, 5, "#c9a437"], [27, -40, 7, "#7f9468"], [-34, -28, 4, "#7f9468"], [20, -8, 5, "#c9a437"], [35, -34, 4, "#7f9468"]].map(([x, y, r, f]) => C(x, y, r, f) + C(x + r * .4, y - r * .5, r * .6, f)).join(""),
  // Komsekule: sølvkule med ringer, i et vevd bånd
  kule: () => L("M-7 -132Q-12 -104 -3 -86M7 -132Q12 -104 3 -86", "#b8332f", 6.5) + L("M-7 -130Q-12 -104 -3 -88M7 -130Q12 -104 3 -88", "#f2c33f", 1.8, `stroke-dasharray="4 5"`) + C(0, -84, 7, "none", 3.4, "#6f757c") + C(0, -48, 31, "#c9ced3", 2.4, "#555b62") + P("M-22 -60Q-14 -76 4 -76Q-10 -68 -15 -48Z", "#f4f6f7") + L("M-31 -48Q0 -38 31 -48M-29 -38Q0 -27 29 -38", "#6f757c", 2) + L("M-28 -44Q0 -34 28 -44", "#8b9198", 2.6, `stroke-dasharray=".1 5.4"`) + [[-14, -62], [2, -66], [16, -60], [-4, -56], [10, -53]].map(([x, y]) => C(x, y, 2.3, "#8b9198")).join("") + [[-24, -24], [-9, -17], [9, -17], [24, -24]].map(([x, y]) => C(x, y, 5, "none", 2.4, "#6f757c") + E(x, y + 11, 4.6, 6.6, "#dfe3e6", 1.8, "#555b62")).join(""),
  // Drømmefanger, masseprodusert
  fanger: () => { const n = 10, r = 40, cx = 0, cy = -88, p = (i, q) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return [rd(cx + q * Math.cos(a)), rd(cy + q * Math.sin(a))]; }; let u = L(`M0 ${cy - r}V-138`, "#6a4a38", 3); const ring = [[r, 0], [r * .74, .5], [r * .5, 1], [r * .3, 1.5]];
    for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) { const [a, b] = p(i + ring[k][1], ring[k][0]), [c, d] = p(i + ring[k + 1][1], ring[k + 1][0]), [e, f] = p(i + 1 + ring[k][1], ring[k][0]); u += L(`M${a} ${b}L${c} ${d}L${e} ${f}`, "#8b7f72", 1.6); }
    u += C(cx, cy, r, "none", 7, "#7b3f58") + C(cx, cy, r, "none", 2, "#c78ba3") + C(9, -96, 4, "#3aa0a8", 1.2);
    return u + [[-26, -56, -8], [0, -48, 0], [26, -56, 8]].map(([x, y, v]) => L(`M${x} ${y}v14`, "#6a4a38", 2.6) + C(x, y + 9, 4.4, "#3aa0a8", 1.2) + C(x, y + 16, 3.6, "#d9a33a", 1.2) + G(x, y + 20, 1, P("M0 0Q10 10 7 26Q4 36 0 42Q-5 34 -7 24Q-9 10 0 0Z", "#b9869c", 1.8, "#7b3f58") + L("M0 2V40M0 12l5 5M0 20l5 5M0 12l-5 5M0 20l-5 5", "#7b3f58", 1.3), v)).join(""); },
  ring: () => P("M-44 0V-34H44V0Z", "#6b2f3a", 2.2, "#35141b") + P("M-44 -34L-36 -84Q0 -94 36 -84L44 -34Z", "#843c49", 2.2, "#35141b") + P("M-34 -40L-29 -77Q0 -84 29 -77L34 -40Z", "#f4ecdf", 1.4, "#cbbda8") + P("M-38 -34Q0 -48 38 -34L34 -26H-34Z", "#efe4d3", 1.6, "#cbbda8") + E(0, -46, 21, 22, "none", 8, "#8d6218") + E(0, -46, 21, 22, "none", 5, "#e3b64c") + L("M-15 -60Q-8 -66 2 -65", "#fff3cf", 2.6) + P("M-26 -34Q0 -41 26 -34L24 -27H-24Z", "#efe4d3"),
  // Telysholder i gips, kjøpt på tilbud. Tegnet enkelt
  buddha: () => P("M-50 0Q-56 -16 -34 -20H34Q56 -16 50 0Z", "#c9c5bb", 2, "#7f7a6f") + P("M-46 -14Q-44 -32 -20 -34H20Q44 -32 46 -14Q24 -6 0 -8Q-24 -6 -46 -14Z", "#d9d5cb", 2, "#7f7a6f") + P("M-24 -34Q-32 -66 -14 -78H14Q32 -66 24 -34Z", "#d9d5cb", 2, "#7f7a6f") + L("M-14 -78Q0 -54 22 -44M-24 -38Q-14 -26 0 -26T24 -38", "#7f7a6f", 2) + P("M-7 -76V-86H7V-76Z", "#c9c5bb") + E(0, -100, 17, 20, "#d9d5cb", 2, "#7f7a6f") + P("M-17 -104Q-14 -124 0 -124T17 -104Q0 -113 -17 -104Z", "#b9b4a8", 2, "#7f7a6f") + C(0, -126, 6, "#b9b4a8", 2, "#7f7a6f") + L("M-9 -99Q-6 -96 -3 -99M3 -99Q6 -96 9 -99M-4 -88Q0 -86 4 -88", "#7f7a6f", 1.8) + P("M-13 -40H13L11 -28H-11Z", "#e9ebec", 1.6, "#8b9198") + E(0, -40, 13, 3.6, "#f7f1de", 1.4, "#8b9198") + L("M0 -40V-46", S, 1.6),
  merke79: () => TING.buddha() + L("M20 -60Q38 -64 44 -52", "#8a8274", 1.8) + G(52, -40, 1, P("M-20 -14H16L24 0L16 14H-20Z", "#f2c33f", 1.8, "#8a6420") + TX(-1, 6, "79,-", { s: 17, v: 800, f: S }), 8),
  salt: () => P("M-30 -8Q-32 0 -22 0H22Q32 0 30 -8V-76Q30 -88 18 -92V-100H-18V-92Q-30 -88 -30 -76Z", "#dcebee", 2.4, "#6d8b93") + P("M-27 -8Q-28 -3 -21 -3H21Q28 -3 27 -8V-50Q10 -58 -4 -52Q-18 -47 -27 -52Z", "#fbfaf5") + [[-18, -20], [-6, -34], [8, -16], [18, -36], [-14, -42], [4, -44], [14, -24], [-4, -14]].map(([x, y]) => R(x, y, 4, 4, "#d8d5cb")).join("") + P("M-15 -100L-13 -118H13L15 -100Z", "#b9855a", 2, "#6a4322") + R(-24, -44, 48, 28, "#f7edd0", 2, 1.4, "#a48d57") + TX(0, -32, "Dandi", { s: 12.5, v: 700, k: 1, h: SERIF, f: FA.blekk }) + TX(0, -20, "1930", { s: 12, v: 700, k: 1, h: SERIF, f: FA.blekk }) + L("M-23 -72Q-24 -62 -23 -56", "#fff", 4),
  ball: () => { const f5 = (x, y, r, v, kx = 1) => P("M" + [0, 1, 2, 3, 4].map(i => { const a = (v + i * 72) * Math.PI / 180; return `${rd(x + kx * r * Math.sin(a))} ${rd(y - r * Math.cos(a))}`; }).join("L") + "Z", "#4a4642", 1.6); const c = -54;
    return C(0, c, 52, "#efe7d6", 2.6) + klipp(`<circle cx="0" cy="${c}" r="51"/>`, f5(0, c, 17, 0) + [0, 72, 144, 216, 288].map(a => { const t = a * Math.PI / 180, x = 46 * Math.sin(t), y = c - 46 * Math.cos(t); return L(`M${rd(17 * Math.sin(t))} ${rd(c - 17 * Math.cos(t))}L${rd(32 * Math.sin(t))} ${rd(c - 32 * Math.cos(t))}`, "#6b6459", 2) + f5(x, y, 15, a + 180); }).join("") + [36, 108, 180, 252, 324].map(a => { const t = a * Math.PI / 180, q = (r, d) => `${rd(r * Math.sin(t + d))} ${rd(c - r * Math.cos(t + d))}`; return L(`M${q(32, -.63)}L${q(37, -.18)}L${q(37, .18)}L${q(32, .63)}M${q(37, -.18)}L${q(52, -.1)}M${q(37, .18)}`, "#6b6459", 2); }).join("") + P(`M-52 ${c + 10}Q-20 ${c + 44} 30 ${c + 40}L20 ${c + 60}H-60Z`, "#8a6a42", 0, S, `opacity=".18"`)) + L(`M-36 ${c - 27}q6 -10 16 -15`, "#fff", 3); }
};
const REKKE = ["lampe", "fisk", "lupe", "krystall", "stein", "kule", "fanger", "ring", "buddha", "salt", "ball", null];
const lapp = (x, y, n, k = 1, v = 0) => G(x, y, k, L("M-3 -26Q2 -14 0 -6", "#8a8274", 2) + P("M-19 -6Q-19 -9 -16 -9H16Q19 -9 19 -6V18H-19Z", FA.papp, 1.8, "#7d6238") + C(0, -4, 2.6, "#7d6238") + TX(0, 13.5, String(n), { s: 17, v: 800, f: S }), v);
// Skapet: tolv rom, elleve ting og en tom plass
const skap = (o = {}) => { const b = 186, h = 176, X = 26, Y = 34, W = b * 3 + 36, H = h * 4 + 57; let u = R(8, 10, W + 36, H + 40, FA.skap, 6, 3, "#2f4540") + R(X, Y, W, H, FA.skapm, 2, 2, "#2f4540");
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const i = r * 3 + k, x = X + 6 + k * (b + 12), y = Y + 6 + r * (h + 11), t = REKKE[i]; u += R(x, y, b, h, mork(FA.skapm, .78)) + P(`M${x} ${y + h}L${x + 12} ${y + h - 22}H${x + b - 12}L${x + b} ${y + h}Z`, lys(FA.skapm, .12)) + R(x, y + h - 1, b, 12, FA.hylle, 0, 1.2, "#2f4540") + (t ? E(x + b / 2 - 8, y + h - 9, 56, 7, "#22332f", 0, S, `opacity=".55"`) + G(x + b / 2 - 8, y + h - 10, 1.08, t === "lampe" ? TING.lampe({ tent: false }) : t === "fanger" ? G(0, -14, 1, TING.fanger()) : TING[t]()) : "") + lapp(x + b - 26, y + h - 26, i + 1, .98, i % 2 ? 4 : -5); }
  u += [[-1, .3], [1, .3], [-1, .72], [1, .72]].map(([s, q]) => R(s < 0 ? 4 : W + 42, 10 + H * q, 7, 34, "#b9bfc0", 2, 1.4, "#5d6668")).join("");
  return fig(W + 53, H + 60, u, { maks: o.maks || 520, alt: "Et åpent, grønt skap med tolv rom. I elleve av dem står en ting med nummerlapp: messinglampe, trefisk, lupe, lilla krystall, stein, sølvkule, drømmefanger, ring i eske, telysholder, glass med salt og fotball. Rom 12 er tomt, men har også lapp." }); };
// Låneseddelen som åpner hvert kapittel: tingen til venstre og det som står i låneboka til høyre
const seddel = (n, ting, o) => { const l = [["Lånt av", o.av], ["Dato", o.dato], ["Skal leveres tilbake", o.naar]]; let y = 74, h = ""; for (const [k, t] of l) { h += TX(262, y, k.toUpperCase(), { a: "start", s: 13.5, v: 700, f: "#8a7f6c", ls: 1 }); const li = brytt(t, 30); li.forEach((x, i) => { h += TX(262, y + 27 + i * 25, x, { a: "start", s: 22, v: 400, k: 1, h: SERIF, f: FA.blekk }); }); y += 34 + li.length * 25 + 12; }
  const H = Math.max(292, y + 6); return fig(640, H + 12, R(6, 6, 628, H, FA.kort, 10, 2, "#c9bc9c") + L(`M240 6V${H + 6}`, "#d98f80", 1.6) + L(`M254 40H618`, "#d98f80", 1.6) + TX(262, 31, "HAUGMYR UNGDOMSSKOLE · LÅNEBOK", { a: "start", s: 13.5, v: 700, f: "#8a7f6c", ls: 1 }) + R(20, 20, 206, H - 28, "#efe5cb", 6) + E(118, H - 34, 78, 10, "#c9bc9c") + (ting ? G(118, H - 36, o.k || 1.62, (typeof ting === "string" ? TING[ting] : ting)()) : "") + C(598, 25, 0, "none") + G(592, H - 30, 1, R(-26, -20, 52, 38, "none", 4, 2.4, "#b5533f") + TX(0, 8, String(n), { s: 26, v: 800, f: "#b5533f" }), -6) + h, { maks: 620, alt: o.alt || `Låneseddel nummer ${n}. Lånt av: ${o.av}. Dato: ${o.dato}. Skal leveres tilbake: ${o.naar}` }); };
// Notater fra låneboka på linjert ark: [venstre, tekst]
const notat = (l, o = {}) => { const lh = 34; let y = 40, u = "", n = 0; for (const [d, t] of l) { const li = brytt(t, o.n || 46); u += TX(24, y, d, { a: "start", s: 19, v: 400, k: 1, h: SERIF, f: FA.blekk }); li.forEach((x, i) => { u += TX(o.x || 122, y + i * lh, x, { a: "start", s: 21, v: 400, k: 1, h: SERIF, f: FA.blekk }); }); y += li.length * lh; n += li.length; } const h = n * lh + 30; return fig(640, h, P(`M4 4H636V${h - 8}L620 ${h - 4}H4Z`, FA.kort, 1.6, "#c9bc9c") + Array.from({ length: n }, (_, i) => L(`M10 ${48 + i * lh}H630`, "#cfdbe6", 1.4)).join("") + L(`M${(o.x || 122) - 12} 4V${h - 4}`, "#e3a79b", 1.4) + u, { maks: o.maks || 600, alt: o.alt || "Notater fra låneboka: " + l.map(a => a.join(" ")).join(". ") + "." }); };
// Vannrette stolper: [navn, verdi, farge, tekst]
const stolper = (l, o = {}) => { const m = o.maks || Math.max(...l.map(r => r[1])), v = o.venstre || 190, b = 640 - v - (o.hoyre || 92), h = o.rad || 38; return fig(640, l.length * h + 8 + (o.topp ? 28 : 0), (o.topp ? TX(v, 20, o.topp, { a: "start", s: 17, f: SVAK, v: 500 }) : "") + l.map(([n, x, f, t], i) => { const y = 6 + i * h + (o.topp ? 28 : 0), w = Math.max(2, b * x / m); return TX(v - 12, y + h / 2 + 2, n, { a: "end", s: 18 }) + R(v, y, w, h - 12, f || FA.brun, 3) + TX(v + w + 9, y + h / 2 + 2, t || String(x).replace(".", ","), { a: "start", s: 18, v: 800 }); }).join(""), { maks: o.bredde || 620, alt: o.alt || "Stolpediagram: " + l.map(r => `${r[0]} ${r[3] || r[1]}`).join(", ") + "." }); };
// Tidslinje med punkter over og under: [år, tekst (| = ny linje), x 0–1]
const tidslinje = (l, o = {}) => { const W = 640, y = o.y || 96; return fig(W, o.h || 196, L(`M20 ${y}H${W - 20}`, "#c9b295", 5) + l.map(([aar, t, x], i) => { const px = 20 + x * (W - 40), opp = i % 2 === 0, li = t.split("|"), a = px < 80 ? "start" : px > W - 80 ? "end" : "middle", tx = a === "start" ? px - 10 : a === "end" ? px + 10 : px; return L(`M${rd(px)} ${y}v${opp ? -18 : 18}`, "#c9b295", 2) + C(px, y, 8, o.f || FA.brun, 2.4, "#fffdf8") + (opp ? TL(tx, y - 26 - (li.length - 1) * 19, li, { s: 16.5, v: 500, lh: 19, a }) + TX(tx, y - 28 - li.length * 19, aar, { s: 18.5, v: 800, a }) : TX(tx, y + 36, aar, { s: 18.5, v: 800, a }) + TL(tx, y + 56, li, { s: 16.5, v: 500, lh: 19, a })); }).join(""), { maks: o.maks || 620, alt: o.alt || "Tidslinje: " + l.map(r => `${r[0]} ${r[1].replace(/\|/g, " ")}`).join(", ") + "." }); };
// Skapet etter hvert kapittel: hva er levert, og hva står igjen?
const LEVERT = { 1: [1], 2: [1, 2], 3: [1, 2, 3], 4: [1, 2, 3, 4], 5: [1, 2, 3, 4], 6: [1, 2, 3, 4, 7], 7: [1, 2, 3, 4, 7, 8], 8: [1, 2, 3, 4, 6, 7, 8], 9: [1, 2, 3, 4, 6, 7, 8, 10], 10: [1, 2, 3, 4, 6, 7, 8, 10] };
const TALL = ["", "Én er levert", "To er levert", "Tre er levert", "Fire er levert", "Fem er levert", "Seks er levert", "Sju er levert", "Åtte er levert"];
const hylle = kap => { const ok = LEVERT[kap], w = 98, h = 104; return fig(640, 268, R(4, 4, 632, 226, FA.skap, 6, 2.4, "#2f4540") + REKKE.map((t, i) => { const x = 13 + (i % 6) * (w + 5.2), y = 13 + Math.floor(i / 6) * (h + 6), l = ok.includes(i + 1); return R(x, y, w, h, mork(FA.skapm, .78)) + R(x, y + h - 7, w, 7, FA.hylle, 0) + (l ? G(x + w / 2, y + h / 2, 1, R(-42, -16, 84, 32, "none", 4, 2.4, "#c9d6a8") + TX(0, 6.5, "levert", { s: 19, v: 800, f: "#dfe8c4" }), i % 2 ? 7 : -8) : t ? G(x + w / 2 - 6, y + h - 8, t === "lupe" ? .56 : .64, t === "lampe" ? TING.lampe({ tent: false }) : t === "fanger" ? G(0, -10, .94, TING.fanger()) : TING[t]()) : "") + TX(x + 8, y + 20, String(i + 1), { a: "start", s: 17, v: 800, f: "#c5b48c" }); }).join("") + TX(320, 258, `Skapet etter kapittel ${kap}: ${TALL[ok.length]}.`, { s: 18, v: 700, f: SVAK }), { maks: 620, alt: `Skapet etter kapittel ${kap}. Levert: nummer ${ok.join(", ")}. Resten står igjen, og rom 12 er tomt.` }); };
return { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, rd, mork, lys, klipp, toning, fig, brytt, flamme, TING, REKKE, lapp, skap, hylle, seddel, notat, stolper, tidslinje };
}
const ORD = {
  "agnostiker": "En som mener at vi ikke vet, eller ikke kan vite, om det finnes en gud.",
  "ahimsa": "Å ikke skade levende vesener. En gammel idé i hinduisme, buddhisme og jainisme.",
  "algoritme": "Oppskrift et dataprogram følger, for eksempel når det velger hva du får se på nettet.",
  "allusjon": "Skjult henvisning til en annen fortelling, som leseren selv må oppdage.",
  "alternativ behandling": "Behandling som brukes utenfor det vanlige helsevesenet.",
  "anatta": "Buddhistisk tanke om at vi ikke har noe selv som er fast og uforanderlig.",
  "anicca": "Buddhistisk ord for at alt forandrer seg.",
  "animisme": "Forskernes ord for tanken om at også dyr, steder og ting i naturen kan ha ånd eller vilje.",
  "apartheid": "Systemet i Sør-Afrika fram til 1990-årene som skilte folk etter hudfarge ved lov.",
  "assimilering": "Å presse en gruppe til å bli lik flertallet, slik at språk og skikker går tapt.",
  "ateist": "En som ikke tror at det finnes noen gud.",
  "atman": "I hinduismen: det innerste i et menneske, ofte oversatt med sjel eller selv.",
  "autonomi": "Å styre seg selv. Hos Kant: å følge en regel man selv har innsett er rett.",
  "avatar": "I hinduismen: en gud som kommer til jorda i en kropp. I spill: figuren du styrer.",
  "blasfemi": "Å krenke det som er hellig for andre, i ord, bilder eller handling.",
  "bodhisattva": "I mahayana: en som er på vei mot oppvåkning og hjelper alle andre på veien.",
  "brahman": "I hinduismen: den virkeligheten alt kommer fra og er en del av.",
  "bærekraft": "Å dekke behovene våre uten å ødelegge for dem som kommer etter oss.",
  "dana": "Å gi. En viktig øvelse for buddhister.",
  "darshan": "I hinduismen: å se guden og bli sett av den.",
  "det kategoriske imperativ": "Kants regel som gjelder uansett: Følg bare regler du kan ville at alle følger.",
  "dharma": "I hinduismen: det rette, plikten og ordenen i verden. I buddhismen: Buddhas lære.",
  "diskriminering": "At noen blir behandlet dårligere uten god grunn, for eksempel på grunn av tro eller kjønn.",
  "dukkha": "Buddhistisk ord for at livet ofte skurrer: lidelse, uro og misnøye.",
  "dydsetikk": "Etikk som spør hva slags menneske man vil være, og hvilke gode egenskaper man bør øve opp.",
  "dypøkologi": "Arne Næss' tanke om at naturen har verdi i seg selv.",
  "egenverdi": "At noe er verdifullt i seg selv, og ikke bare fordi noen har nytte av det.",
  "fornorsking": "Norsk politikk som skulle få samer, kvener og andre til å gi opp språket og kulturen sin.",
  "forsoning": "Å kunne leve sammen igjen etter en urett.",
  "forvalteransvar": "Tanken om at mennesket har jorda til låns og skal ta vare på den.",
  "gurdwara": "Sikhisk gudshus. Betyr omtrent *døra til guruen*.",
  "healing": "Behandling der noen mener å overføre eller vekke en helende kraft.",
  "hypotetisk imperativ": "Påbud som bare gjelder hvis du ønsker noe bestemt.",
  "karikatur": "Tegning som overdriver noe for å få fram et poeng.",
  "karisma": "Sterk utstråling som får folk til å følge en leder.",
  "karma": "Tanken om at handlinger får følger, også for hvilket liv man fødes til neste gang.",
  "kaste": "Gruppe man blir født inn i, i det gamle indiske samfunnssystemet.",
  "kjønnsroller": "Forventninger til hvordan folk skal være på grunn av kjønn.",
  "klimarettferdighet": "Spørsmålet om hvem som har skapt klimaproblemet, hvem som rammes, og hvem som skal betale.",
  "kolonisering": "At en stat tar makten over et område der det alt bor folk.",
  "kommersialisering": "At noe blir til en vare man kan tjene penger på.",
  "konverteringsterapi": "Forsøk på å endre eller undertrykke noens seksuelle orientering eller kjønnsidentitet. Forbudt i Norge.",
  "kulturell appropriasjon": "Å bruke noe viktig fra en gruppe med lite makt uten respekt for hva det betyr.",
  "livssyn": "Et helhetlig syn på virkeligheten, mennesket og hva som er rett.",
  "maksime": "Hos Kant: regelen du egentlig handler etter.",
  "mantra": "Ord eller lyder som gjentas i bønn eller meditasjon.",
  "meditasjon": "Øvelse der man samler oppmerksomheten, for eksempel om pusten.",
  "moksha": "I hinduismen: å bli fri fra kretsløpet av liv, død og gjenfødsel.",
  "murti": "Figur eller bilde der hinduer møter en gud.",
  "negativ sosial kontroll": "Press og tvang som skal få noen til å leve slik familien eller gruppa krever.",
  "nirvana": "I buddhismen: målet, at begjær, hat og uvitenhet er sluknet.",
  "noaidi": "Samisk religiøs ekspert som kunne ha kontakt med åndene.",
  "nyreligiøsitet": "Samleord for nye måter å være åndelig på, ofte satt sammen fra flere tradisjoner.",
  "nytteprinsippet": "Den rette handlingen er den som gir mest lykke og minst lidelse for alle som blir berørt.",
  "pliktkollisjon": "Når to plikter ikke kan følges samtidig.",
  "populærkultur": "Film, musikk, spill og annen kultur som når mange.",
  "prasad": "Mat som er gitt til guden og så delt ut til dem som er i tempelet.",
  "puja": "Hinduistisk tilbedelse, med for eksempel lys, blomster og mat.",
  "representasjon": "Hvordan en gruppe blir vist fram, for eksempel i film og nyheter.",
  "rettighet": "Noe du har krav på, ikke noe du må takke for.",
  "samsara": "Kretsløpet av fødsel, liv, død og ny fødsel.",
  "samtykke": "At noen fritt sier ja. Et ja kan trekkes tilbake.",
  "satire": "Humor som kritiserer noe eller noen.",
  "satyagraha": "Gandhis ord for å kjempe mot urett uten vold: å holde fast ved sannheten.",
  "sekulær": "Ikke religiøs. Et sekulært livssyn bygger ikke på troen på en gud.",
  "sieidi": "Samisk ord for et hellig sted eller en stein der man ga gaver.",
  "sivil ulydighet": "Å bryte en lov man mener er urettferdig, åpent, uten vold og med vilje til å ta straffen.",
  "skadeprinsippet": "Mills regel om at samfunnet bare kan tvinge noen for å hindre skade på andre.",
  "solidaritet": "Å stå sammen med dem som har det vanskelig.",
  "stereotypi": "Et fast og for enkelt bilde av en gruppe.",
  "synkretisme": "At tro og skikker fra flere religioner blir blandet til noe nytt.",
  "theravada": "Hovedretning i buddhismen, særlig i Sri Lanka og Sørøst-Asia.",
  "ubuntu": "Ord fra det sørlige Afrika for at vi er mennesker gjennom hverandre.",
  "upartiskhet": "At alle teller like mye når man skal vurdere noe.",
  "urfolk": "Folk som bodde i et område før staten eller andre grupper tok over.",
  "utbytting": "Å tjene på andre uten å gi dem en rimelig del.",
  "uvitenhetens slør": "Rawls' tankeeksperiment: Lag reglene uten å vite hvem du selv blir.",
  "veldedighet": "Hjelp man gir av godhet, og som man kan slutte med.",
  "vinkling": "Den siden av en sak journalisten velger å legge mest vekt på.",
  "zakat": "I islam: en fast gave til fattige, som er en plikt."
};
bok("krle-9", { navn: "KRLE 9", under: "Lånt", fag: ["krle"], trinn: 9, sett: ["krle-10"], tegn: ["tro"], v: V, forside: () => V().skap(),
  om: `Bak kartene i rom 23 står et grønt skap med elleve ting, en lånebok og et tomt rom. En lærer lånte tingene for over tjue år siden: en lampe fra et tempelrom, en fisk av tre, en stein på 640 gram, en giftering som ikke kunne brukes. Hver av dem har en eier. Hver av dem har en betingelse for når den skal leveres tilbake.

Tre elever på niende trinn begynner å ringe. De møter hinduer, buddhister, humanister, en krystallselger, samer og et ektepar som måtte vente i tjue år. På veien lærer du om livssyn og nye religiøse bevegelser, urfolk, kjønn og samliv, medier, forbilder, Kant og Mill, fattigdom og klima.

Lån nummer 12 fyller en hel side i boka. Rommet er tomt. Datoen for når det skal leveres tilbake, er bare en strek.

*Hvem har vi glemt å spørre?*`,
  bruk: `Boka følger tolv lån gjennom høsten 2026. Hvert kapittel begynner med en side fra låneboka og slutter med en kvittering, og hver ting fører inn i det du skal lære.

- **Dette er diktet opp:** Haugmyr ungdomsskole, skapet, låneboka, de løse arkene, og alle som låner ut, ringer eller svarer. Avisen, filmen og spillet i kapittel 8 er også funnet på.
- **Dette er ekte:** religionene og livssynene, historien, lovene, filosofene, forbildene og tallene med kilde og årstall. Tall som endrer seg, har år, så du kan finne nyere.
- **Alle snakker bare for seg selv.** Når Hanh Tran forteller hva hun gjør, vet du noe om Hanh Tran. Andre buddhister kan gjøre det annerledes.
- **Du trenger ikke si hva du tror.** Ingen oppgaver krever det. Spør en oppgave hva *du* mener, bestemmer du selv hvor mye du vil fortelle.
- **Følg med på nr. 12.** Sporene ligger der fra første kapittel. I kapittel 1 skriver du ned en teori. Ta vare på den, og skriv dato når du endrer den.
- **Skriv i skrivebok.** Mange spørsmål har flere gode svar. Da gir fasiten et eksempel, og ditt svar kan være like godt eller bedre.
- **Noen sider er alvorlige.** Kapittel 4 handler blant annet om grupper som bestemmer for mye, kapittel 5 og 6 om overgrep mot urfolk, og kapittel 7 om press og tvang. Trenger du noen å snakke med, er Alarmtelefonen for barn og unge på 116 111 og Mental Helse på 116 123 åpne hele døgnet.

De viktigste fagordene er forklart i ordlista bakerst.`,
  ord: ORD }, () => { const v = V(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, seddel, notat, stolper, tidslinje } = v;
// De fire ordene som henger sammen, som en vei ut av ringen
const veier = () => fig(640, 214, [["Handlingens vei", "karma-yoga", ["Gjør plikten din", "uten å tenke på", "hva du får igjen."], "#c77a2c", "M-20 6l12 12l28 -32"], ["Kunnskapens vei", "jnana-yoga", ["Les, tenk og mediter", "for å forstå hva", "selvet er."], "#33658a", "M-22 -12Q-10 -18 0 -10Q10 -18 22 -12V14Q10 8 0 16Q-10 8 -22 14ZM0 -10V16"], ["Hengivenhetens vei", "bhakti-yoga", ["Elsk en gud av hele", "hjertet, med sang,", "bønn og gaver."], "#a8425f", "M0 18Q-26 0 -18 -12Q-8 -20 0 -6Q8 -20 18 -12Q26 0 0 18Z"]].map(([n, y, t, f, d], i) => { const x = 107 + i * 213; return R(x - 102, 6, 204, 202, "#fffdf8", 8, 2, f) + C(x, 40, 27, f) + G(x, 40, .8, L(d, "#fff", 4)) + TX(x, 92, n, { s: 19, v: 800, f: S }) + TX(x, 114, y, { s: 16, v: 500, k: 1, f: "#6b6459" }) + TL(x, 142, t, { s: 17, v: 500, lh: 21, f: S }); }).join(""), { maks: 620, alt: "Tre veier til frigjøring: handlingens vei, kunnskapens vei og hengivenhetens vei." });
return [
/* ============================== 1 HINDUISMEN ============================== */
{ navn: "Hinduismen", f: seddel(1, "lampe", { av: "familien Sivakumar, Lia", dato: "5. november 1990", naar: "når Nila gifter seg" }),
  laer: ["å forklare hvorfor hinduismen har så mange former og likevel ett navn", "å bruke ordene karma, dharma, samsara og moksha riktig", "å beskrive hva som skjer i et tempel og foran et husalter", "å gjøre rede for kaste, og for hinduene som har kritisert det"],
  inn: [
    { les: "Frids liste, tirsdag 18. august", av: "Rom 23, Haugmyr ungdomsskole. Til stede: Kacper Wolny, Ronja Eide og Frid Aune (fører liste)", tekst: `1. **Oppdraget.** Den gamle fløyen skal rives. Rektor ba tre stykker fra 9B om å tømme rom 23. Containeren kommer mandag 12. oktober. «Det meste kan kastes», sa hun.

2. **Funnet.** Bak kartene sto et grønt skap. Låst. Vaktmesteren, som heter Magne, hadde nøkkelen på knippet sitt. Ronja spurte hvor ofte den er i bruk. «Én gang i året», sa han, og gikk for å se til ventilasjonen.

3. **Innholdet.** Elleve ting med nummerlapp. Rom 12 er tomt, men har også lapp. På de andre hyllene er det merker i støvet der tingene sto. I rom 12 er det bare støv.

4. **Boka.** Nederst lå en lånebok. En lærer som het Aud Tveiten, har lånt tolv ting til undervisningen, fra 1978 til 2001. For hver av dem står det hvem hun lånte av, og når tingen skal leveres tilbake. Ingen av dem er levert tilbake.

5. **Rektor.** Hadde aldri hørt om noen Aud Tveiten. Fant henne i arkivet: lærer her fra 1974, sluttet sommeren 2010. «Hun er nok ikke blant oss lenger», sa rektor.

6. **Vedtak.** Kacper vil ringe eierne. Ronja spurte hvem som har sagt at vi har lov til å kaste andres ting. Det har ingen. Vi kaster ingenting.` },
    { f: v.skap(), t: "Skapet i rom 23, slik det så ut den første dagen" },
    `Elleve ting fra mange slags hjem er ikke det samme som elleve religioner i et skap. En ting sier ingenting selv. Men den kan føre deg til et menneske, og det er omtrent slik religion og livssyn finnes i verden: hos noen.

    Derfor bestemte de tre seg for å stille de samme spørsmålene til hvert lån. De kommer igjen i hvert kapittel: **Hva er det? Hvem eier det? Hvem bør spørres?** Det siste viste seg å være det vanskeligste.

    Én side i boka skilte seg ut med en gang. Alle de andre lånene har fått hver sin korte innførsel. Nummer 12 fyller en hel side. «Lånt av» sier at det er lånt *av dem som kommer etter*. Datoen er 7. mai 2001. Under «Skal leveres tilbake» står det en strek. Så kommer det én linje for hver oktober, uten årstall. Frid telte dem. Det er 25.`,
    { f: notat([["Okt.", "1,40 m. Trenger støtte."], ["Okt.", "Tålte ikke frosten så godt. Kommer seg."], ["Okt.", "Klarer seg uten støtte nå."], ["Okt.", "Har fått sår. Renset og smurt."], ["Okt.", "Stor i år. Da blir det lite neste år. Slik er det med nr. 12."]]), t: "Fem av de 25 linjene på side 12 i låneboka. Linjene står ikke etter hverandre." },
    `«Hun har lånt et barn», sa Kacper.`,
    { tenk: "Les liste og side 12 en gang til. Skriv ned hva du tror lån nummer 12 er, og hvilke opplysninger du bygger på. Er det noe som ikke stemmer med det rektor sa?", svar: "Her finnes det ikke noe fasitsvar ennå. Ta vare på teorien din, og skriv ned når du endrer den. Et godt svar skiller mellom det som *står* i boka, og det du *gjetter*." }
  ],
  del: [
  { navn: "Et navn som kom utenfra", km: "KM14612", inn: [
    `Kacper fant tre Sivakumar i Lia og ringte den siste først. Nila Sivakumar er 43 år og tannlege. Han leste opp hva som sto i boka: Lampen skal leveres tilbake når Nila gifter seg.

    «Da må dere nok vente», sa hun. «Jeg har ikke tenkt å gjøre det.»

    Hun kom likevel dagen etter. Lampen er av messing, og moren hennes hadde den med i kofferten fra Sri Lanka i 1986. «Mamma syntes alle elevene på Haugmyr fortjente å se en ordentlig lampe», sa Nila. «Og så syntes hun at jeg fortjente et par år til å finne en mann.»

    Hva er det? Det er en lampe som mange tamilske hinduer tenner foran guden om morgenen og kvelden. For å forstå det må vi begynne med ordet *hindu*.

    ### Folk bak elva
    Elva Indus heter *Sindhu* på sanskrit. Perserne, som bodde på vestsiden, sa *hindu* om folk på den andre siden. Ordet handlet først om hvor noen bodde, ikke om hva de trodde. Endelsen *-isme* kom mye senere. Omkring år 1800 begynte europeere å skrive om «hinduismen», som om alle tradisjonene de møtte i India, var én religion med én lære, slik de var vant til hjemmefra.

    **Hinduisme** er altså en **samlebetegnelse**, et felles navn på mye forskjellig. Den har ingen grunnlegger, ingen felles trosbekjennelse og ingen øverste leder. Mange hinduer bruker heller uttrykket **sanatana dharma**, «den evige ordenen».`,
    { feil: "Mange blander sammen *inder*, *hindi* og *hindu*.", rett: "Inder er en person fra India. Hindi er et språk. Hindu er en som hører til hinduismen. En inder kan være muslim, kristen, sikh eller uten tro. I 2020 var over 200 millioner av dem muslimer. Nila er hindu, men verken inder eller hinditalende. Hun er norsk, født på Sri Lanka, og snakker tamil hjemme." },
    `### Tekster som ble hørt
    De eldste hellige tekstene heter **Vedaene**. De er hymner, bønner og regler for ritualer. De eldste delene er over 3000 år gamle, og i mange hundre år fantes de bare i hodet på folk. For at ingen skulle huske feil, lærte elevene den samme teksten i flere rekkefølger: ordene forlengs, i par og flettet inn i hverandre. Et ord på feil plass ble hørt med en gang.

    Senere kom andre tekster til. I **Upanishadene** diskuterer lærere og elever hva mennesket innerst inne er. De to store fortellingene **Mahabharata** og **Ramayana** handler om krig, plikt, kjærlighet og svik, og de lever i dag som teater, tegneserier og tv-serier. For mange hinduer er disse fortellingene viktigere i hverdagen enn Vedaene.`,
    { f: tidslinje([["2600 f.Kr.", "store byer|ved Indus", .06], ["1500–500 f.Kr.", "Vedaene|blir til", .32], ["ca. 600–200 f.Kr.", "de eldste|Upanishadene", .55], ["400 f.Kr.–400", "de to store|fortellingene", .76], ["1950", "Indias grunnlov", 1]], { alt: "Tidslinje over hinduismens historie: byene ved Indus 2600 før Kristus, Vedaene 1500 til 500 før Kristus, de eldste Upanishadene ca. 600 til 200 før Kristus, Mahabharata og Ramayana 400 før Kristus til 400 etter Kristus, og Indias grunnlov 1950." }), t: "Hinduismen har ikke noe år null. Tidene er omtrentlige, linja er ikke i målestokk, og forskerne er uenige om hvor mye byene ved Indus har med hinduismen å gjøre." },
    { les: "Salt i vann", av: "Gjenfortalt etter Chandogya-upanishaden 6,13", tekst: `Faren ba Svetaketu legge en klump salt i et kar med vann og komme igjen neste morgen.

    «Gi meg saltet du la i vannet i går», sa han da.

    Gutten lette. Det var ikke noe salt der.

    «Smak på vannet øverst. Hvordan er det?» «Salt.» «Smak midt i. Smak på bunnen.» «Salt. Og salt.»

    «Du ser det ikke», sa faren, «men det er der, i alt sammen. Slik er det også med det som er innerst i alle ting. Det er det virkelige. Det er selvet. Og det er du, Svetaketu.»` },
    `Det faren kaller «det virkelige», heter **brahman**: én guddommelig virkelighet bak alt som finnes. Det innerste i hvert menneske heter **atman**. Noen hinduiske tenkere mener at de to er det samme, slik saltet er i hver dråpe. Andre mener at de hører sammen, men er to. De har diskutert det i over tusen år.

    Dermed har spørsmålet «Tror hinduer på én gud eller mange?» flere riktige svar. Mange sier at gudene er ulike sider av den ene virkeligheten. Andre dyrker én gud som den høyeste. Atter andre er mest opptatt av familien, høytidene og maten.`,
    { eks: "En elev har skrevet: «Hinduer tror på mange guder.» Hvordan kan setningen bli mer riktig uten å bli dobbelt så lang?", los: ["**Finn det som er for bastant.** Setningen sier noe om *alle* hinduer, og den svarer bare på halve spørsmålet.", "**Bytt ut «alle» med «mange» eller «noen».** «Mange hinduer ber til flere guder.» Nå stemmer den, men noe mangler.", "**Legg til det som gjør bildet riktig.** «Mange hinduer ber til flere guder, og noen av dem mener at alle gudene er sider av én virkelighet, brahman.»"] },
    { f: F.kart("asia", { farg: { IN: "oransje", NP: "oransje", LK: "gul", BD: "gul" }, navn: ["IN", "NP", "LK", "BD"], maks: 460, alt: "Kart over Asia der India og Nepal har én farge og Sri Lanka og Bangladesh en annen" }), t: "I India og Nepal er flertallet hinduer. I Sri Lanka og Bangladesh er mange det, men flertallet har en annen religion. I verden er det rundt 1,2 milliarder hinduer, omtrent 15 prosent av alle mennesker. *Kilde: Pew Research Center, tall for 2020.*" }
  ], oppg: [
    { grad: 1, sp: "Hvilken elv kommer ordet *hindu* av, og hvem var det som brukte ordet først?", svar: "Indus (Sindhu på sanskrit). Det var folk utenfra, perserne, som brukte det om dem som bodde på den andre siden av elva." },
    { grad: 1, sp: "Hva er en *samlebetegnelse*? Lag et eget eksempel som ikke handler om religion.", svar: "Et felles navn på mye forskjellig. For eksempel er «idrett» en samlebetegnelse på alt fra sjakk til skihopp, og «ungdomsmusikk» på mange stilarter." },
    { grad: 2, sp: "Forklar forskjellen på *hindi*, *hindu* og *inder* med én setning til hvert ord.", svar: "Hindi er et språk som snakkes i India. En hindu hører til hinduismen. En inder er en person fra India, uansett tro." },
    { grad: 3, sp: "Hvorfor lærte elevene Vedaene i flere rekkefølger? Hva sier det om hvordan de så på teksten?", svar: "For at ingen ord skulle bli borte eller bytte plass uten at noen la merke til det. Det viser at hvert ord og hver lyd ble regnet som hellig, og at det ikke var nok å huske omtrent hva teksten handlet om." },
    { grad: 4, sp: "Hva er saltet et bilde på i fortellingen om Svetaketu, og hva er vannet? Finn også noe som bildet *ikke* får med.", svar: "Saltet er det innerste, virkelige (brahman eller atman). Vannet er alt i verden. Bildet får blant annet ikke med at saltet kan tas ut igjen ved å koke bort vannet, eller at saltet er lagt i av noen, mens det virkelige ifølge teksten alltid har vært der." },
    { grad: 5, sp: "Europeere rundt år 1800 kalte mange tradisjoner for én religion. Nevn en fordel og en ulempe ved et slikt navn. Kjenner du et annet eksempel på at en gruppe har fått navnet sitt av noen utenfor?", svar: "Fordel: Det blir lettere å snakke om det tradisjonene har felles, og hinduer kan stå sammen under ett navn. Ulempe: Forskjellene blir borte, og det kan se ut som om alle tror det samme. Andre eksempler er «lapp», et navn andre satte på samene, og «indianer», som kom av at Columbus trodde han var i India." }
  ] },

  { navn: "Ringen, plikten og friheten", km: "KM14612", inn: [
    `Nila satte lampen på kateteret. Frid spurte om hun tror på gjenfødsel. Det var et rett-fram-spørsmål, og Ronja så ut som om hun ville under pulten.

    «Mamma gjør det», sa Nila. «Pappa sier at han får se. Jeg trekker tenner. Men jeg tenker mye på karma, for jeg ser hva folk har gjort.»

    Fire ord fra sanskrit henger sammen, og de er lettere å huske sammen enn hver for seg.

    ### Kretsløpet
    Mange hinduer mener at livet ikke er en linje med begynnelse og slutt, men en ring. Kroppen dør, og atman, det innerste selvet, blir født på nytt. Ringen av fødsel, død og gjenfødsel heter **samsara**.`,
    { f: F.bilde("samsara", { navn: true, anim: false }), t: "Samsara, og veien ut" },
    `I filmer er gjenfødsel ofte en trøst: Du får en sjanse til. I tradisjonen er det like ofte et problem. Hvert nytt liv betyr også ny sykdom, nye tap og en ny død. Derfor er målet for mange å slippe ut av ringen. Det heter **moksha**, frigjøring.

    ### Handlingen som følger med
    **Karma** betyr handling. Tanken er at det du gjør, setter spor, og at sporene får følger, i dette livet eller et senere. Ingen sitter og deler ut straff. Det blir oftere sammenlignet med en naturlov: Den som planter mango, får mango.`,
    { feil: "Mange tror at karma betyr skjebne, eller at det er noe som «tar deg» når du har vært slem.", rett: "Skjebne er bestemt på forhånd. Karma sier nesten det motsatte: Det du *gjør*, har betydning, og du kan gjøre noe annet i morgen. Å bruke ordet til å si at syke eller fattige har fått som fortjent, tar mange hinduer sterkt avstand fra." },
    `### Plikten din er ikke plikten min
    **Dharma** er den riktige ordenen, både i verden og i ditt eget liv. Ofte oversetter vi det med *plikt*. Noen plikter gjelder alle, for eksempel å være ærlig og ikke skade andre. Andre avhenger av hvem du er, hvor gammel du er, og hvem som stoler på deg. En tannlege har plikter overfor den som sitter i stolen, som du ikke har. Du har noen overfor vennene dine som tannlegen ikke har.

    Hva gjør du når to plikter står mot hverandre? Det er spørsmålet i den mest leste av alle hinduiske tekster, **Bhagavadgita**, en del av Mahabharata.`,
    { les: "Mellom to hærer", av: "Gjenfortalt etter Bhagavadgita, kapittel 1 og 2", tekst: `Hærene står oppstilt. Krigeren Arjuna ber vognføreren sin kjøre fram i midten, så han kan se hvem han skal kjempe mot. På den andre siden ser han fettere, onkler og læreren som en gang viste ham hvordan man holder en bue.

    Han slipper buen. «Jeg vil ikke vinne dette», sier han. «Hva skal jeg med et kongerike når de jeg ville delt det med, er døde?»

    Vognføreren er guden Krishna. Han sier at Arjuna er kriger, og at en kriger har en plikt. Selvet kan ikke drepes, sier han, det bytter kropp slik et menneske bytter slitte klær. Og så sier han noe som er sitert i alle år siden: Du har rett til å handle, men ikke til å eie det som kommer ut av det. Gjør det du skal, og slipp fruktene.` },
    `Teksten er blitt lest på stikk motsatte måter. Noen har brukt den til å forsvare krig. Mahatma Gandhi, som vi møter igjen i kapittel 9, leste den hver dag og mente at slagmarken var et bilde på kampen inni hvert menneske. Begge hadde den samme boka foran seg. Når noen sier hva en hellig tekst «betyr», er det alltid verdt å spørre: hvem leser?

    ### Tre veier som kan gås samtidig
    Bhagavadgita beskriver flere veier til frihet. De utelukker ikke hverandre.`,
    { f: veier(), t: "Tre av veiene til moksha. *Yoga* betyr å knytte sammen. Det du kjenner fra treningssenteret, er én liten del av noe mye eldre." },
    { regel: "**Samsara** er ringen. **Karma** er det du gjør, og følgene av det. **Dharma** er det du bør gjøre. **Moksha** er å bli fri fra ringen.", navn: "Fire ord som hører sammen" },
    { tenk: "Nila sier at hun «tenker mye på karma» på jobben, men at hun ikke vet om hun tror på gjenfødsel. Går det an å mene begge deler?", svar: "Ja. Hun kan bruke karma om at det folk gjør med tennene sine, får følger i dette livet, uten å mene noe om det neste. Mange hinduer legger vekt på ulike deler av tradisjonen. Ordet «hindu» sier ikke nøyaktig hva hver enkelt tror." }
  ], oppg: [
    { grad: 1, sp: "Skriv riktig ord: a) ringen av fødsel, død og gjenfødsel. b) frigjøring fra ringen. c) handlingene dine og følgene av dem. d) plikten og den riktige ordenen.", svar: "a) samsara b) moksha c) karma d) dharma" },
    { grad: 2, sp: "Hva er en *dharma* du har som du ikke hadde da du var fem år? Nevn også en du har felles med alle mennesker.", svar: "For eksempel: å passe på et yngre søsken eller å si fra når en venn har det vondt. Felles for alle kan være å snakke sant og ikke skade andre." },
    { grad: 3, sp: "Hvorfor kan gjenfødsel være en trøst for noen og et problem for andre? Bruk ordet *samsara* i svaret.", svar: "Som trøst: Døden er ikke slutten, og man får nye muligheter. Som problem: Samsara betyr at sykdom, tap og død også kommer igjen, liv etter liv. Derfor er målet for mange å bli fri." },
    { grad: 4, sp: "En venn stryker på en prøve og sier: «Det var bare karma.» Hva mener vennen sannsynligvis, og hva ville en som kjenner ordet godt, ha svart?", svar: "Vennen mener trolig uflaks, eller at noe «slo tilbake». En som kjenner ordet, kunne sagt at karma handler om handling og følge: Hvis vennen ikke øvde, er det en vanlig sammenheng og ikke noe mystisk, og det går an å handle annerledes før neste prøve." },
    { grad: 5, sp: "«Gjør det du skal, og slipp fruktene.» Finn en situasjon der dette er et godt råd, og en der det kan være farlig.", svar: "Godt råd: når du øver til en konsert og blir så opptatt av hva folk vil synes, at du ikke klarer å spille. Farlig: når noen får beskjed om å gjøre «plikten sin» uten å tenke på hva den fører til for andre, for eksempel en soldat som får en ulovlig ordre. Rådet hjelper mot å være selvopptatt, men det må ikke brukes til å slutte å tenke." }
  ] },

  { navn: "Når guden er på besøk", km: "KM14612", inn: [
    `«Hvor skal den stå?» spurte Frid og la hånda på lampen.

    «Foran», sa Nila. «Alltid foran. Man går ikke og setter seg med ryggen til en gjest.»

    ### Å ta imot en gjest
    Mye av det religiøse livet i hinduismen skjer hjemme. Mange har et lite alter i ei hylle, et skap eller et hjørne av stua, med bilder og figurer av en eller flere guder. Å tilbe foran det heter **puja**. Tanken er å ta imot guden slik du tar imot en æret gjest: med lys, vann, blomster, røkelse og noe godt å spise.

    Maten blir satt fram for guden og deles ut etterpå. Da heter den **prasad**, og den som får den, spiser noe guden har gitt videre. En figur eller et bilde av en gud kalles en **murti**. For mange er den mer enn et bilde: Når den er innviet, er guden til stede i den på en særlig måte. Derfor blir den vasket, kledd på og vist fram. Å se guden og selv bli sett heter **darshan**. For mange er det selve grunnen til å gå i tempelet.

    Det forklarer lampen. Den er ikke pynt, og den er ikke selv en gud. Den gjør at gjesten kan ses.`,
    { f: F.bilde("puja", { navn: true, anim: false }), t: "Puja ved et husalter. Hvem som er på bildene, og hva som settes fram, varierer fra familie til familie." },
    { f: F.bilde("hindutempel", { navn: true, anim: false }), t: "Inne i et hindutempel, en **mandir**. Prestene steller guden gjennom dagen: vekker, vasker, kler på, gir mat og sier god natt. Skoene står igjen ute." },
    `### Hvem er de?
    De tre største retningene samler seg om hver sin gud. **Vishnu** holder verden oppe. Når noe er i ferd med å gå galt, kommer han til jorda i en ny skikkelse, en **avatar**. Krishna og Rama er to av dem. **Shiva** bryter ned det gamle, så noe nytt kan bli til. Gudinnen **Devi** er kraften i alt og har mange navn og former: mild som Parvati, fryktinngytende som Durga.

    Mange av de mest populære gudene er barn eller ektefeller av disse. Ganesha har elefanthode og rydder hindringer av veien. Lakshmi gir lykke og velstand. Broren til Ganesha heter Murugan, og han betyr spesielt mye for tamiler.`,
    { f: F.bilde("hinduguder", { navn: true, anim: false }), t: "Tre av de mange. Armene og tingene de holder, forteller hva guden kan og gjør." },
    { visste: `I tegneserier og spill har mange guder fra andre religioner fått nye roller, og ordet *avatar* har gjort en egen karriere. Det betyr nå figuren som er deg i et spill. Tanken er faktisk ganske lik: noen som egentlig er et annet sted, og som viser seg i en skikkelse for å kunne gjøre noe her.` },
    `### Året har lys og farger
    **Diwali** om høsten er lysfesten. Folk vasker huset, tenner små leirlamper, lager mønstre av farget pulver foran døra og spiser søtsaker. For mange handler den om at Rama kom hjem etter fjorten år i utlendighet, og at folk tente lys så han skulle finne veien. Andre steder i India fortelles andre fortellinger på den samme dagen. **Holi** om våren er fargefesten, der folk kaster farget pulver på hverandre og et par timer glemmer hvem som er sjef.`,
    { f: F.bilde("diwali", { navn: true, anim: false }), t: "Diwali. Mønsteret foran døra heter rangoli." },
    `Mange hinduer lever etter **ahimsa**, tanken om ikke å skade noe som lever. Derfor er det mange som ikke spiser kjøtt, og kua blir vernet. Men heller ikke her er alle like: I en stor undersøkelse fra 2019 og 2020 sa 44 prosent av hinduene i India at de er vegetarianere. *Kilde: Pew Research Center.*`,
    { snakk: "Nila sier at man ikke setter seg med ryggen til en gjest. Hva gjør dere hjemme eller i vennegjengen for å vise at en gjest er viktig? Finn tre ting, og sammenlign med det som skjer i en puja." }
  ], oppg: [
    { grad: 1, sp: "Skriv ordet for: a) å tilbe en gud med lys, blomster og mat. b) maten som deles ut etterpå. c) et gudebilde eller en gudefigur. d) å se guden og bli sett.", svar: "a) puja b) prasad c) murti d) darshan" },
    { grad: 2, sp: "Hvilken gud passer til: a) elefanthode og fjernede hindringer. b) lykke og velstand. c) kommer til jorda som Krishna og Rama. d) bryter ned, så noe nytt kan bli til.", svar: "a) Ganesha b) Lakshmi c) Vishnu d) Shiva" },
    { grad: 3, sp: "En besøkende i tempelet sier: «De tilber statuer.» Hva har den besøkende sett riktig, og hva er misforstått?", svar: "Det er riktig at folk ber foran figurene, gir dem mat og steller dem. Men de fleste mener ikke at stein og metall *er* guden. En murti er innviet, og guden er til stede i den eller møter dem gjennom den. Det er forskjell på å tilbe en ting og å møte noen ved hjelp av en ting." },
    { grad: 4, sp: "Sammenlign lys i diwali med lys i en annen høytid du kjenner. Skriv én likhet og én forskjell i hva lyset *betyr*.", svar: "For eksempel advent i kristendommen: Begge steder står lyset for noe godt som vinner over mørket. I diwali fortelles det blant annet om Rama som kom hjem, mens adventslysene teller ned til Jesu fødsel. Et annet godt svar er hanukka, der lysene minner om tempelet i Jerusalem." },
    { grad: 5, sp: "Et museum har fått en murti som en gang sto i et tempel. Den er 900 år gammel. En hindu vil legge blomster foran den, men museet har regel om at ingenting skal legges foran gjenstandene. Hva mener du museet bør gjøre? Ta med minst to hensyn.", svar: "For eksempel: Blomster og vann kan skade gjenstanden og andre ting i rommet, og museet skal være likt for alle. Men for den besøkende er dette ikke bare en gjenstand. En mellomløsning kan være et fat ved siden av eller faste tider. Et godt svar spør også hvordan figuren kom til museet, og hvem som bør være med på å bestemme." }
  ] },

  { navn: "Kaste, kritikk og en tempelfest", ferd: ["kr9-hinduisme"], antall: [1, 2, 2, 0, 2], km: "KM14612", inn: [
    `Frid leste i leksikonet mens de ventet på heisen, og spurte hvilken kaste familien Sivakumar hører til.

    «Det spør vi ikke om», sa Nila. Hun var ikke sint. «Du kan spørre hva jeg tror. Det er greit. Men det der er et spørsmål som folk har mistet jobber på.»

    ### Å bli født inn i en gruppe
    **Kaste** betyr at du fødes inn i en gruppe, og at gruppa tradisjonelt har bestemt yrket, hvem du kunne gifte deg med, og hvem du kunne spise sammen med. Gamle tekster nevner fire hovedgrupper: prester, krigere, handelsfolk og bønder, og arbeidere. I virkeligheten har det vært tusenvis av mindre grupper, og de har skilt seg fra sted til sted.

    Utenfor og nederst sto mennesker som ble kalt «urørlige». De fikk det arbeidet andre regnet som urent, og kunne bli nektet å bruke den samme brønnen eller å gå inn i tempelet. Mange av dem kaller seg i dag **dalitter**, som betyr «de knuste». Navnet har de valgt selv, for å si noe om hva som er gjort mot dem.`,
    { f: F.kilde("«Urørlighet» er avskaffet, og det er forbudt å praktisere det i noen form.", { slag: "lov", tittel: "Indias grunnlov, artikkel 17", hvem: "oversatt fra engelsk", naar: "gjelder fra 1950" }) },
    `Lederen for komiteen som skrev utkastet til denne grunnloven, var B.R. Ambedkar. Han var selv dalit. Som skolegutt måtte han sitte på en sekk på gulvet, og han fikk ikke røre vannkrana. Loven forbød diskrimineringen, men den forsvant ikke. Den finnes fortsatt, i India og andre steder, og den rammer også kristne, muslimer og sikher med bakgrunn fra de samme gruppene.

    ### Hører kaste til hinduismen?
    Det er hinduer uenige om, og det er en gammel uenighet. Noen har pekt på gamle tekster som deler menneskene i grupper. Andre har pekt på like gamle tekster om at det samme selvet er i alle. Diktere som sang til gudene på folkets eget språk for flere hundre år siden, spurte hvorfor Gud skulle bry seg om hvem faren din var. Gandhi kjempet mot «urørligheten», men ble kritisert av Ambedkar for å være for forsiktig. Ambedkar endte med å forlate hinduismen. Den 14. oktober 1956 ble han buddhist, sammen med flere hundre tusen andre.`,
    { regel: "Når en religion blir kritisert, kommer den skarpeste kritikken ofte *innenfra*. Spør derfor alltid: Hvem i tradisjonen har vært uenig, og hva bygget de på?", navn: "Verdt å huske" },
    `### Hinduer i Norge
    På 1960- og 1970-tallet kom det hinduer fra India til Norge, mange for å arbeide. På 1980-tallet kom det tamiler fra Sri Lanka, der det var borgerkrig fra 1983 til 2009. Familien Sivakumar var blant dem.

    1. januar 2026 var 14 903 mennesker medlem av et hinduistisk trossamfunn i Norge. Fra kapittel 1 i boka for 8. trinn husker du kanskje at et slikt tall bare teller medlemmer. Mange som regner seg som hinduer, står ikke i noe register.`,
    { f: stolper([["Buddhistiske", 22802, FA.rust, "22 802"], ["Hinduistiske", 14903, FA.oker, "14 903"], ["Sikhiske", 4518, FA.sjo, "4 518"]], { topp: "Medlemmer i trossamfunn, 1. januar 2026", hoyre: 110 }), t: "Tre religioner fra India i norske medlemstall. *Kilde: Statistisk sentralbyrå.*" },
    `På Rommen i Oslo ligger et stort tamilsk tempel som ble innviet sommeren 2023. I 25 år før det holdt menigheten til på Ammerud, i et gammelt trykkeri. Hver sommer holder den en tempelfest som varer i godt over en uke, og folk kommer fra hele landet. Gudebildene blir tatt ut av tempelet og trukket rundt på store vogner, så gudene kan se nabolaget, og nabolaget kan se gudene.`,
    { f: (() => { const k = (x, navn, l) => R(x, 8, 304, 214, "#fffdf8", 8, 2, "#c9b295") + TX(x + 18, 40, navn, { a: "start", s: 20, v: 800, f: FA.brun }) + TL(x + 18, 70, l, { a: "start", s: 17.5, v: 500, lh: 24, f: S }); return fig(640, 230, k(6, "Nila, 43", ["«Lampen står foran Murugan.", "Jeg tenner den på fredager,", "fordi mamma gjør det.", "Om jeg tror? Jeg tror i hvert", "fall på fredager.»"]) + k(330, "Faren hennes, 74", ["«Jeg ber ikke så mye. Men", "jeg har kjørt varebilen til", "tempelfesten i tjue år.", "Det er min puja, sier kona.", "Hun mener det halvveis.»"]), { maks: 620, alt: "To utsagn. Nila, 43: Lampen står foran Murugan. Jeg tenner den på fredager, fordi mamma gjør det. Om jeg tror? Jeg tror i hvert fall på fredager. Faren hennes, 74: Jeg ber ikke så mye. Men jeg har kjørt varebilen til tempelfesten i tjue år. Det er min puja, sier kona. Hun mener det halvveis." }); })(), t: "To fra den samme familien. De snakker for seg selv." },
    { eks: "Er Nila og faren hennes religiøse? Bruk dimensjonene fra 8. trinn: lære, fortelling, etikk, ritual, opplevelse, fellesskap, ting og steder.", los: ["**Nila:** ritual (tenner lampen på fredager), ting (lampen) og fellesskap (gjør det moren gjør). Om læren er hun usikker.", "**Faren:** fellesskap (tempelfesten) og en handling han og kona kaller puja, men lite bønn.", "**Svar:** Ja, hvis religion også er det man gjør. Spør du bare «hva tror de?», mister du nesten alt det de to forteller."] },
    { les: "Kvittering nr. 1", av: "Skrevet i låneboka", tekst: `**Messinglampe med fem veker.** Levert tilbake til Nila Sivakumar onsdag 19. august.

    Betingelsen er ikke oppfylt. Eieren sier at det var morens betingelse og ikke hennes, og at hun gjerne tar imot likevel.

    *Hvem har vi glemt å spørre?* Moren. Nila ringte henne fra skolegården. Moren sa at trettifem år var lenge nok, og at tannlegen på jobben var hyggelig.` }
  ], oppg: [
    { grad: 3, sp: "Hvorfor sier Nila at man ikke spør om kaste, men at man gjerne kan spørre om tro?", svar: "Tro handler om hva hun selv mener. Kaste sier noe om hvilken gruppe hun er født inn i, og det er blitt brukt til å stenge folk ute fra yrker, ekteskap og steder. Spørsmålet kan derfor oppleves som en sortering av mennesker, også når den som spør, bare er nysgjerrig." },
    { grad: 4, sp: "Ambedkar og Gandhi ville begge ha slutt på «urørligheten», men valgte ulikt. Hva kan man oppnå ved å bli i en religion og endre den innenfra? Hva kan man oppnå ved å gå?", svar: "Den som blir, kan påvirke andre i tradisjonen, bruke tekster de kjenner og respekterer, og vise at det finnes flere måter å lese dem på. Den som går, sier tydelig fra om at noe er alvorlig galt, kan få frihet og verdighet med en gang og kan bygge noe nytt. Begge deler har en pris." },
    { grad: 4, sp: "En gutt på 16 sier: «Jeg er hindu. Jeg elsker diwali, men jeg tror ikke på gjenfødsel, og jeg har aldri lest Vedaene.» Er han hindu? Svar slik tre ulike personer kunne gjort: en som er mest opptatt av *lære*, en som er mest opptatt av *fellesskap*, og gutten selv.", svar: "Lære: «Han mangler noe viktig, for samsara og karma er kjernen for mange.» Fellesskap: «Selvsagt. Han feirer med familien, og det er slik de fleste blir hinduer.» Gutten: «Det er jeg som vet hvor jeg hører til.» Hinduismen har ingen felles trosbekjennelse og ingen leder som kan avgjøre det, så svaret kommer an på hva man mener med ordet." },
    { grad: 5, sp: "Skriv et kort oppslag (80–120 ord) om hinduismen til en utstilling. Du har ikke lov til å bruke ordet *alle*, og du må ha med minst tre fagord og én person som snakker for seg selv.", svar: "For eksempel: «Hinduismen er et felles navn på mange tradisjoner fra India. Den har ingen grunnlegger. Mange hinduer mener at livet går i ring, samsara, og at handlingene, karma, setter spor. Noen ber til flere guder, andre til én, og mange tenker at gudene er sider av den samme virkeligheten. Hjemme foran alteret tar mange imot guden som en gjest. Det heter puja. ‘Jeg tenner lampen på fredager, fordi mamma gjør det’, sier Nila (43), tannlege.» Sjekk at ditt eget oppslag sier *mange* og *noen*, og at fagordene er forklart." }
  ] },

  { navn: "Test deg selv", inn: [
    `Det lå løse ark mellom sidene i låneboka. Det første var en gammel prøve. Noen hadde klippet bort navnet, så det bare sto R.H., 9A. Svarene er skrevet med blyant. Kommentarene er Auds, med rød penn.`,
    { les: "Løst ark 1: prøve i mars 1991", av: "Oppdiktet, som alt annet i låneboka", tekst: `**Hva er karma?**

    R.H.: Karma er at Gud straffer deg hvis du har vært slem, f.eks. hvis du baktaler noen og så tråkker i en vannpytt.

    *Aud: Hvem har fortalt deg om vannpytten? Her er det ingen som straffer. Men du har skjønt at det har noe med hva du gjør, og det er halve poenget. ½ p.*

    **Hvor mange guder har hinduene?**

    R.H.: 330 millioner. Det sto i boka.

    *Aud: Har du talt? Tallet betyr omtrent «flere enn noen kan telle». Spør heller: Hvem ber de til i den familien du har møtt, og hvorfor? ½ p.*

    **Hvorfor sto lampen fra familien S. foran og ikke bak?**

    R.H.: Fordi de ikke har strøm i India.

    *Aud: De bor i Lia. 0 p.*

    **Hva burde Arjuna ha gjort?**

    R.H.: Sagt opp.

    *Aud: Dette er det beste svaret i klassen. Nå må du bare forklare det. 1 p., og 1 til når du har gjort det.*` },
    { f: (() => { const l = [["1", "Hva er riktig?", ["Noe er nesten alltid", "det. Begynn der."], FA.salvie], ["2", "Hva er galt?", ["Skill mellom feil fakta", "og et ord som er", "for bastant."], FA.rust], ["3", "Hva mangler?", ["Et fagord? Et «fordi»?", "Et menneske?"], FA.natt]]; return fig(640, 168, l.map(([n, h, t, f], i) => { const x = 6 + i * 213; return R(x, 8, 202, 152, "#fffdf8", 8, 2, f) + C(x + 26, 36, 16, f) + TX(x + 26, 43, n, { s: 19, v: 800, f: "#fff" }) + TX(x + 50, 43, h, { a: "start", s: 18.5, v: 800, f: S }) + TL(x + 14, 78, t, { a: "start", s: 17, v: 500, lh: 23, f: S }); }).join(""), { maks: 620, alt: "Tre steg når du retter: 1 Hva er riktig? 2 Hva er galt? 3 Hva mangler?" }); })(), t: "Aud rettet i en fast rekkefølge. Den virker like godt på dine egne svar." },
    `R.H. fikk to av fire poeng, kanskje tre. Likevel er det en nyttig prøve å lese, for feilene er vanlige. Den første gjør en fremmed tanke lik en man kjenner fra før: Karma blir til en gud som straffer. Den andre bytter ut forståelse med et stort tall. Det finnes en tradisjon for å si 330 millioner, og det finnes gamle tekster som snakker om 33. Ingen av tallene forteller deg hvem Nila tenner lampen for. Den tredje plasserer hinduismen langt borte, i et fattig land, selv om lampen var kjørt til skolen fra to busstopp unna.

    Det siste svaret er noe annet. «Sagt opp» er frekt, og det tar Arjunas problem på alvor. Hvis plikten din er å gjøre noe forferdelig, kan du da la være å ha den plikten? Krishna sier nei. Mange lesere har vært uenige med Krishna, også hinduer. Et kort svar kan altså være riktig tenkt. Men den som retter, kan bare gi poeng for det som står på arket, og derfor må tanken skrives helt ut.

    Legg merke til at Aud ikke bare rettet. Hun lette etter det som var riktig, og spurte videre derfra. Det er slik gode samtaler om religion også fungerer. Prøv det på deg selv: Skriv ned det du husker om karma, puja og kaste uten å bla. Rett det etterpå med de tre spørsmålene i figuren, og se etter akkurat de tre feilene som R.H. gjorde: Har du gjort noe fremmed likere det du kjenner fra før, enn det egentlig er? Har du skrevet et tall eller et navn uten å forstå det? Har du skrevet om et land når det sto om et menneske? Det tar omtrent ti minutter og virker bedre enn å lese kapitlet en gang til.

    Oppgavene under er blandet, og det står ikke hvilket delkapittel de hører til.`
  ], oppg: [
    { grad: 2, sp: "Skriv et svar som ville gitt R.H. full pott på det første spørsmålet. Bruk høyst tre setninger.", svar: "For eksempel: «Karma betyr handling. Tanken er at det du gjør, setter spor og får følger, i dette livet eller et senere. Det er en sammenheng, ikke en gud som straffer.»" },
    { grad: 4, sp: "Hjelp R.H. med å forklare «Sagt opp». Hvorfor kan det være et godt svar på Arjunas problem, og hva ville Krishna ha svart?", svar: "For eksempel: Arjuna er kriger, og da er det hans plikt å kjempe. Men hvis en rolle krever at man gjør noe man mener er galt, kan man slutte i rollen. Krishna ville svart at man ikke kan velge bort plikten sin bare fordi den er tung, og at Arjuna skal gjøre den uten å tenke på hva han selv vinner eller taper." },
    { grad: 4, sp: "Lampen til familien Sivakumar sto først hjemme foran guden, så i 35 år i et mørkt skap på en skole, og nå er den hjemme igjen. Var den hellig hele tiden? Gi to ulike svar, og si hvilket du synes er best begrunnet.", svar: "Ett svar er at det er *bruken* som teller: I skapet var den bare en lampe, og den blir hellig igjen når noen tenner den foran guden. Et annet er at den bærer med seg det den er brukt til, og at skapet derfor var et dårlig sted for den. Mange hinduer ville nok lagt vekt på puja, altså det man gjør." },
    { grad: 1, sp: "Rett eller galt? a) Hinduismen har en grunnlegger. b) Atman er det innerste selvet. c) Diwali er fargefesten om våren. d) Vedaene ble lært utenat lenge før de ble skrevet ned.", svar: "a) galt b) rett c) galt (det er holi; diwali er lysfesten om høsten) d) rett" },
    { grad: 2, sp: "Hvilke to av disse ordene handler om *hva du gjør*, og hvilke to om *hva som skjer med deg*? karma, samsara, dharma, moksha", svar: "Karma og dharma handler om det du gjør og bør gjøre. Samsara og moksha handler om ringen du er i, og å bli fri fra den." },
    { grad: 3, sp: "Finn to feil, og rett dem: «Hindi er den største religionen i India. Presten i tempelet kalles en mandir.»", svar: "Hindi er et språk. Religionen heter hinduisme. En mandir er selve tempelet, ikke presten." },
    { grad: 3, sp: "Skriv om setningen «Hinduer tror på 330 millioner guder», så Nila ville nikket når hun leste den.", svar: "For eksempel: «Mange hinduer ber til én eller noen få guder. Noen mener at alle gudene er sider av den samme virkeligheten, og et gammelt uttrykk sier at de er 330 millioner.» Den nye setningen sier *mange* og *noen*, og den forteller hva folk gjør." },
    { grad: 3, sp: "Hvorfor passer det bedre å si at hinduismen *har vokst fram*, enn at den *ble grunnlagt*?", svar: "Fordi mange tradisjoner har påvirket hverandre gjennom flere tusen år, uten én person eller ett år der det begynte. «Grunnlagt» krever en grunnlegger." },
    { grad: 4, sp: "Arjuna, Nila og Ambedkar må alle ta stilling til en plikt eller en forventning som andre har på deres vegne. Hva gjør hver av dem?", svar: "Arjuna vil først ikke gjøre det en kriger skal, men får høre at han skal gjøre plikten uten å tenke på utfallet. Nila ser bort fra betingelsen om å gifte seg, men beholder lampen og fredagene. Ambedkar godtar ikke plassen han ble født til, endrer loven og forlater til slutt religionen." },
    { grad: 5, sp: "«Karma er urettferdig, for da kan man si at de fattige har skylden selv.» Gi det beste argumentet *for* denne kritikken og det beste *svaret* en hindu kan gi. Hva mener du selv?", svar: "For: Hvis dagens liv er en følge av tidligere handlinger, kan noen bruke det til å la være å hjelpe eller til å forsvare urett. Svar: Karma handler først og fremst om hva *jeg* bør gjøre nå. Å se noen lide uten å hjelpe er i seg selv en dårlig handling, og ingen kan vite hva andre har gjort. Mange hinduer har brukt tradisjonen til å kjempe *mot* urett. Din egen mening er god når den svarer på begge sider." }
  ] }
  ],
  samf: V().hylle(1),
  sam: ["**Hinduisme** er en samlebetegnelse på mange tradisjoner fra India. Den har ingen grunnlegger, ingen felles trosbekjennelse og ingen øverste leder.", "**Vedaene** er de eldste tekstene. **Upanishadene** spør hva mennesket innerst inne er. **Bhagavadgita** er en samtale om plikt.", "**Brahman** er den ene virkeligheten bak alt, og **atman** er det innerste selvet. Hinduer er uenige om hvordan de to henger sammen.", "**Samsara** er ringen av liv og død, **karma** er handlinger og følger, **dharma** er plikten, og **moksha** er friheten.", "I **puja** blir guden tatt imot som en gjest. Mange ber til flere guder, blant andre Vishnu, Shiva og Devi.", "**Kaste** har stengt mennesker ute i lang tid. «Urørlighet» ble forbudt i India i 1950, men diskriminering finnes fortsatt. Hinduer har vært blant de sterkeste kritikerne.", "I 2020 var omtrent 15 prosent av verden hinduer. I Norge hadde de hinduistiske trossamfunnene 14 903 medlemmer 1. januar 2026."] }
]; });
}
