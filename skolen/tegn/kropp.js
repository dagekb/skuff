/* Stjernereisen: illustrasjoner av menneskekroppen (js/bilde.js forklarer hvordan de er laget) */
{
bilde("oye", {
  navn: "Øyet", b: 380, h: 300, bunn: "kropp",
  deler: {
    hornhinne: ["hornhinnen", [84, 160], [8, 44, "start"], "Den klare ruta foran øyet. Den slipper lyset inn og beskytter øyet."],
    pupill: ["pupillen", [104, 156], [8, 282, "start"], "Hullet midt i regnbuehinnen. Der går lyset inn. Den er stor i mørket og liten i sterkt lys."],
    iris: ["regnbuehinnen", [101, 124], [66, 22, "start"], "Den fargede ringen. Den gjør pupillen stor eller liten."],
    linse: ["linsen", [126, 156], [116, 290, "start"], "Bøyer lyset, så bildet blir skarpt på netthinnen."],
    glass: ["glasslegemet", [200, 150], [204, 154, "middle"], "En klar gelé som fyller øyet og holder det rundt."],
    netthinne: ["netthinnen", [283, 208], [374, 252, "end"], "Her sitter sansecellene som fanger lyset."],
    gulflekk: ["den gule\nflekken", [292, 156], [374, 108, "end"], "Punktet på netthinnen der vi ser skarpest."],
    nerve: ["synsnerven", [334, 186], [374, 218, "end"], "Sender beskjed fra øyet til hjernen."],
    senehinne: ["senehinnen", [232, 57], [250, 30, "start"], "Det hvite og seige skallet rundt øyet."]
  },
  tegn: h => {
    const cx = 192, cy = 156, R = 104, sirkel = r => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
    const aarer = [[286, 176, 262, 236, 214, 246], [286, 172, 280, 110, 222, 76], [284, 176, 250, 222, 190, 238], [284, 170, 262, 104, 196, 70]].map(([a, b, c, d, e, f], i) => `<path d="M${a} ${b}Q${c} ${d} ${e} ${f}" fill="none" stroke="${i % 2 ? "#d8564e" : "#b8433f"}" stroke-width="${2.2 - i * .3}" stroke-linecap="round"/>`).join("");
    return h.pynt(`<ellipse cx="200" cy="272" rx="92" ry="9" fill="#c98f80" opacity=".25"/>`) +
      h.d("nerve", `<path d="M276 158Q312 158 344 172Q366 182 380 184L380 214Q352 210 330 202Q306 192 274 194Z" fill="${h.lin(["#ffe08a", "#f0b54a", "#cf8a2c"])}" stroke="#b27421" stroke-width="2"/>${[166, 174, 182, 190].map((y, i) => `<path d="M284 ${y - 2}Q316 ${y - 2} 346 ${y + 10}Q364 ${y + 16} 380 ${y + 18}" fill="none" stroke="#b27421" stroke-width="1.2" opacity="${.35 + i * .08}"/>`).join("")}`) +
      h.d("senehinne", `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${h.rad(["#ffffff", "#f3eff2", "#d5ccd6"], { x: .4, y: .28, r: .75 })}" stroke="#b9adbd" stroke-width="2"/>`) +
      h.pynt(`<circle cx="${cx}" cy="${cy}" r="${R - 8}" fill="#c9473f"/>`) +
      h.d("netthinne", `<circle cx="${cx}" cy="${cy}" r="${R - 12}" fill="${h.lin(["#f6b06a", "#ee8b52"], 0)}"/>`) +
      h.d("glass", `<circle cx="${cx}" cy="${cy}" r="${R - 18}" fill="${h.rad([["#fffdf6"], ["#fdeedd"], ["#f7cfae"]], { x: .45, y: .4, r: .7 })}"/>`) +
      h.pynt(h.klipp(sirkel(R - 17), `<g opacity=".8">${aarer}</g>`)) +
      h.d("gulflekk", `<ellipse cx="280" cy="156" rx="5" ry="11" fill="${h.rad(["#fff3a6", "#ffc62e"])}" stroke="#d8921a" stroke-width="1.4"/>`) +
      // Fremre kammer, hornhinnen, regnbuehinnen og linsen
      h.d("hornhinne", `<path d="M112 90Q58 156 112 222Q84 156 112 90Z" fill="${h.lin([["#e9f8ff"], ["#a9dcf4"], ["#d9f2fd"]], 0)}" stroke="#6fb5d6" stroke-width="2.4" stroke-linejoin="round"/><path d="M98 118Q86 136 86 158" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>`) +
      h.d("iris", `<path d="M112 92Q100 116 101 138L109 139Q112 116 120 98Z" fill="${h.lin(["#1c6b8f", "#38a9c9", "#1c6b8f"])}" stroke="#124a66" stroke-width="1.6"/><path d="M112 220Q100 196 101 174L109 173Q112 196 120 214Z" fill="${h.lin(["#1c6b8f", "#38a9c9", "#1c6b8f"])}" stroke="#124a66" stroke-width="1.6"/>`) +
      h.pynt(`<path d="M118 100Q124 112 126 122M118 212Q124 200 126 190" stroke="#a3413c" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M118 104L126 124M121 102L130 125M118 208L126 188M121 210L130 187" stroke="#d79a93" stroke-width="1.3"/>`) +
      h.d("linse", `<path d="M127 120Q104 156 127 192Q152 156 127 120Z" fill="${h.rad([["#ffffff"], ["#d8effa"], ["#8fc4e2"]], { x: .35, y: .3, r: .8 })}" stroke="#5e9fc2" stroke-width="2"/><path d="M120 138Q114 150 115 160" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`) +
      h.d("pupill", `<path d="M105 140Q100 156 105 172" fill="none" stroke="#14121f" stroke-width="6" stroke-linecap="round" opacity=".85"/>`) +
      // Muskler på utsiden, og glans
      h.pynt(`<path d="M150 54Q196 40 262 62Q300 78 330 108L322 118Q286 88 250 74Q200 58 154 64Z" fill="${h.lin(["#f08a7e", "#cf5148"])}" stroke="#a63b35" stroke-width="1.8" opacity=".95"/><path d="M150 258Q196 272 262 250Q290 240 312 224L304 214Q284 230 250 238Q200 254 154 248Z" fill="${h.lin(["#e8776c", "#b8433b"])}" stroke="#a63b35" stroke-width="1.8" opacity=".95"/>${[0, 1, 2].map(i => `<path d="M160 ${57 + i * 2.4}Q200 ${46 + i * 4} 258 ${66 + i * 3}Q296 ${82 + i * 3} 322 ${108 + i * 2}" fill="none" stroke="#fbc0b7" stroke-width="1" opacity=".7"/>`).join("")}<path d="M128 92Q156 66 196 62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`);
  }
});

/* ---------- Hjelpere (bare i denne filen) ----------
   K(punkter, lukket)     myk kurve gjennom punktene. Et punkt med 1 på tredje plass er et hjørne
   band(punkter)          form med ulik bredde langs en linje: [x, y, bredde], runde ender
   ror(bane, bredde, f)   rør (åre, tarm, nerve) med skygge og glans
   speil(cx, svg)         tegner svg og speilbildet om loddrett linje x = cx
   pil(bane, farge, b)    pil langs en bane (siste punkt er spissen) */
const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, atan2 = Math.atan2;
const fra = (n, f) => Array.from({ length: n }, (_, i) => f(i)), alle = (n, f) => fra(n, f).join("");
const r1 = x => Math.round(x * 10) / 10;
const K = (p, lukket = true, k = .36) => {
  const n = p.length, t = p.map((q, i) => { if (q[2]) return [0, 0]; const a = p[lukket ? (i + n - 1) % n : Math.max(0, i - 1)], b = p[lukket ? (i + 1) % n : Math.min(n - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
  let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 0; i < (lukket ? n : n - 1); i++) { const j = (i + 1) % n, a = p[i], b = p[j], l = hyp(b[0] - a[0], b[1] - a[1]) * k; d += `C${r1(a[0] + t[i][0] * l)} ${r1(a[1] + t[i][1] * l)} ${r1(b[0] - t[j][0] * l)} ${r1(b[1] - t[j][1] * l)} ${r1(b[0])} ${r1(b[1])}`; }
  return d + (lukket ? "Z" : "");
};
const band = (p, rund = true) => {
  const n = p.length, nr = p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  const v = p.map((q, i) => [q[0] + nr[i][0] * q[2] / 2, q[1] + nr[i][1] * q[2] / 2]), h = p.map((q, i) => [q[0] - nr[i][0] * q[2] / 2, q[1] - nr[i][1] * q[2] / 2]).reverse();
  if (rund) { const e = (q, m, s) => [q[0] + s * m[1] * q[2] / 2, q[1] - s * m[0] * q[2] / 2]; return K([...v, e(p[n - 1], nr[n - 1], 1), ...h, e(p[0], nr[0], -1)]); }
  v[0][2] = v[n - 1][2] = h[0][2] = h[n - 1][2] = 1; return K([...v, ...h]);
};
const bane = (d, f, w, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const fyll = (d, f, s, w = 1.6, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round"` : ""} ${x}/>`;
const ror = (d, w, f, { kant = mork(f, .38), glans = .5, ende = "round" } = {}) => { const s = (g, b, x = "") => `<path d="${d}" fill="none" stroke="${g}" stroke-width="${r1(b)}" stroke-linecap="${ende}" stroke-linejoin="round"${x}/>`, m = (a, b) => ` transform="translate(${r1(a)} ${r1(b)})"`; return s(kant, w + 2.6) + s(mork(f, .12), w) + s(f, w * .74, m(-w * .09, -w * .1)) + s(lysere(f, .3), w * .34, m(-w * .16, -w * .19)) + (glans ? s("#fff", Math.max(.9, w * .1), m(-w * .22, -w * .25) + ` opacity="${glans}"`) : ""); };
const speil = (cx, s) => s + `<g transform="translate(${2 * cx} 0)scale(-1 1)">${s}</g>`;
const flytt = (x, y, s, o = "") => `<g transform="translate(${r1(x)} ${r1(y)})${o}">${s}</g>`;
const sirk = (x, y, r, f, s, w = 1.4, o = "") => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""} ${o}/>`;
const oval = (x, y, a, b, f, s, w = 1.4, o = "") => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""} ${o}/>`;
const skygge = (x, y, a, b = a * .1, o = .22) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#7a4a52" opacity="${o}"/>`;
// Pil med hvit kant, så den er tydelig oppå alt. p = [[x, y], …]
const pil = (p, f, b = 5, { spiss = b * 2.5, halo = "#fff" } = {}) => {
  const n = p.length, e = p[n - 1], a = p.length > 2 ? p[n - 2] : p[0], v = atan2(e[1] - a[1], e[0] - a[0]), q = (l, w) => [e[0] - l * cos(v) + w * sin(v), e[1] - l * sin(v) - w * cos(v)], s = p.slice(0, -1).concat([q(spiss * .8, 0)]), d = K(s, false, .4), [c1, c2] = [q(spiss, spiss * .62), q(spiss, -spiss * .62)], t = `M${r1(e[0])} ${r1(e[1])}L${r1(c1[0])} ${r1(c1[1])}Q${q(spiss * .72, 0).map(r1).join(" ")} ${r1(c2[0])} ${r1(c2[1])}Z`;
  return (halo ? `<path d="${d}" fill="none" stroke="${halo}" stroke-width="${b + 3}" stroke-linecap="round" opacity=".85"/><path d="${t}" fill="${halo}" stroke="${halo}" stroke-width="3" stroke-linejoin="round" opacity=".85"/>` : "") + `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round"/><path d="${t}" fill="${f}"/>`;
};
// Faste farger i alle bildene
const ROD = "#d8413c", BLA = "#5a63b8", NERVE = "#f2bd4a", BEIN = "#f3e6c8", BRUSK = "#bfe0e6", FETT = "#ffd97a", MUSK = "#c9483f", HUD = ["#f6c9a4", "#c98a5e", "#8d5a3b", "#ffdcc0"];
// Blodceller tegnet rundt 0 0
const rbc = (r, v = 0, sk = 1, f = ROD) => `<g transform="rotate(${r1(v)})scale(1 ${sk})"><circle r="${r}" fill="${f}" stroke="${mork(f, .35)}" stroke-width="${r1(r * .13)}"/><circle r="${r1(r * .55)}" fill="${mork(f, .22)}"/><circle cx="${r1(r * .1)}" cy="${r1(r * .12)}" r="${r1(r * .42)}" fill="${mork(f, .08)}"/><path d="M${r1(-r * .74)} ${r1(-r * .2)}A${r1(r * .78)} ${r1(r * .78)} 0 0 1 ${r1(r * .1)} ${r1(-r * .76)}" fill="none" stroke="#fff" stroke-width="${r1(r * .16)}" stroke-linecap="round" opacity=".6"/></g>`;
const hvit = (r, f = "#efe6fa", kj = "#8a5fc0") => `<path d="${K(fra(14, i => { const a = i * PI / 7, q = r * (i % 2 ? 1.05 : .95); return [cos(a) * q, sin(a) * q]; }))}" fill="${f}" stroke="${mork(f, .35)}" stroke-width="1.5"/><path d="${K([[-r * .5, -r * .1], [-r * .3, -r * .5], [r * .05, -r * .28], [r * .4, -r * .46], [r * .56, -r * .05], [r * .3, r * .2], [r * .22, r * .52], [-r * .15, r * .5], [-r * .1, r * .1]])}" fill="${kj}" stroke="${mork(kj, .3)}" stroke-width="1.3"/>${alle(9, i => { const a = i * 2.4, q = r * (.72 + (i % 3) * .06); return `<circle cx="${r1(cos(a) * q)}" cy="${r1(sin(a) * q)}" r="${r1(r * .05)}" fill="${kj}" opacity=".45"/>`; })}<path d="M${r1(-r * .78)} ${r1(-r * .25)}A${r1(r * .82)} ${r1(r * .82)} 0 0 1 ${r1(-r * .1)} ${r1(-r * .81)}" fill="none" stroke="#fff" stroke-width="${r1(r * .12)}" stroke-linecap="round" opacity=".9"/>`;
const plate = (r, v = 0) => `<g transform="rotate(${v})"><path d="${K([[-r, 0], [-r * .5, -r * .5], [r * .1, -r * .62], [r * .6, -r * .4], [r * 1.05, -r * .05], [r * .55, r * .42], [-r * .1, r * .6], [-r * .6, r * .4]])}" fill="#d9a6d8" stroke="#8f5494" stroke-width="1.3"/><circle r="${r1(r * .28)}" fill="#8f5494" opacity=".55"/><path d="M${r1(-r * .5)} ${r1(-r * .22)}Q0 ${r1(-r * .5)} ${r1(r * .4)} ${r1(-r * .24)}" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
// Beveger ting langs en bane når ingen navn eller tall vises; ellers står de på (x, y)
const lever = (h, o) => h.anim && !o.navn && !o.tall && !o.spor && !o.lys;
// Molekyler: O2 og CO2 tegnet rundt 0 0
const o2 = (r = 4) => `<circle cx="${-r * .7}" r="${r}" fill="#ef4b3f" stroke="#9c2119" stroke-width="1.1"/><circle cx="${r * .7}" r="${r}" fill="#ef4b3f" stroke="#9c2119" stroke-width="1.1"/><circle cx="${-r}" cy="${-r * .35}" r="${r1(r * .28)}" fill="#fff" opacity=".8"/>`;
const co2 = (r = 3.6) => `<circle cx="${r1(-r * 1.35)}" r="${r}" fill="#ef4b3f" stroke="#9c2119" stroke-width="1.1"/><circle cx="${r1(r * 1.35)}" r="${r}" fill="#ef4b3f" stroke="#9c2119" stroke-width="1.1"/><circle r="${r1(r * 1.05)}" fill="#565d70" stroke="#2c3040" stroke-width="1.1"/><circle cx="${r1(-r * .3)}" cy="${r1(-r * .35)}" r="${r1(r * .26)}" fill="#fff" opacity=".8"/>`;
// Kroppen forfra som én form: midt på x, toppen av hodet på y, s = størrelse (1 = 341 høy)
const KROPPH = [[10, 4], [16, 12], [17.5, 22], [16, 32], [11, 42], [8.6, 47], [8.6, 55], [14, 61], [28, 64.5], [40, 68], [47, 76], [50, 90], [53, 108], [57, 128], [62, 146], [66, 164], [69, 178], [74, 188], [78, 200], [78, 210], [74, 217], [69, 217], [66, 207], [63, 196], [60, 184], [56, 168], [50, 150], [45, 132], [41, 112], [38, 97, 1], [36.5, 112], [33, 130], [31, 142], [33, 156], [37, 170], [38.5, 186], [37, 206], [34, 228], [31, 246], [31.5, 262], [30, 280], [25, 302], [21, 320], [22, 328], [30, 336], [28, 341], [16, 341], [10, 336], [10, 322], [9, 302], [8, 282], [9.5, 262], [9.5, 246], [7, 220], [3, 192]];
const kroppD = (x, y, s) => K([[0, 1.6], ...KROPPH, [0, 183, 1], ...KROPPH.map(p => [-p[0], p[1], p[2]]).reverse()].map(p => [x + p[0] * s, y + p[1] * s, p[2]]));
// Punkter med lik avstand langs en myk kurve gjennom p
const langs = (p, steg) => { const l = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let t = 0; t < 1; t += .04) { const f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3); l.push([f(0), f(1)]); } } l.push(p[p.length - 1]); const ut = [l[0]]; let s = 0; for (let i = 1; i < l.length; i++) { s += hyp(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (s >= steg) { ut.push(l[i]); s = 0; } } return ut; };
/* ---------- Mat, tegnet rundt 0 0 og omtrent 64 x 60 stor: MATV.eple(h) ----------
   F.matvare("eple", { b: 90 }) gir én matvare som eget bilde. Navnene: Object.keys(F.matvare.navn) */
const MATV = {
  jordbaer: h => fyll(K([[0, 27], [-14, 16], [-23, 0], [-22, -13], [-10, -18], [0, -15], [10, -18], [22, -13], [23, 0], [14, 16]]), h.rad(["#ff7a6e", "#e6303a", "#ad1628"]), "#8c1020", 1.6) + [[-12, -6], [0, -5], [12, -6], [-7, 5], [6, 5], [-14, 4], [14, 4], [0, 15], [-7, 14], [7, 14]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.5" ry="2.4" fill="#ffe08a" stroke="#a5642a" stroke-width=".5"/>`).join("") + fyll("M0 -14Q-9 -8 -20 -10Q-14 -16 -10 -19Q-18 -22 -19 -26Q-8 -26 -3 -21Q-3 -28 2 -32L5 -30Q2 -26 3 -21Q10 -27 19 -25Q17 -21 10 -19Q15 -16 20 -10Q9 -8 0 -14Z", h.lin(["#7cc653", "#3f8f38"]), "#2c6a28", 1.4) + bane("M-15 -4Q-14 -10 -9 -12", "#fff", 3, `opacity=".6"`),
  sitron: h => fyll(K([[-32, 2], [-24, -4], [-14, -16], [4, -20], [20, -12], [27, -2], [32, 2], [27, 8], [18, 17], [2, 21], [-14, 17], [-24, 8]]), h.rad(["#fff59a", "#ffdb3a", "#e0a61a"]), "#b9850f", 1.6) + alle(14, i => `<circle cx="${r1(-16 + i * 7.3 % 34)}" cy="${r1(-10 + i * 5.1 % 22)}" r="1" fill="#d19a12" opacity=".6"/>`) + bane("M-16 -6Q-8 -14 4 -14", "#fff", 3.6, `opacity=".7"`),
  sitronskive: h => sirk(0, 0, 25, h.rad(["#ffe95c", "#f3c222"]), "#b9850f", 1.6) + sirk(0, 0, 21.5, "#fff9d6") + alle(8, i => `<path d="M0 0Q-8 -12 -5.5 -18.5Q0 -21 5.5 -18.5Q8 -12 0 0Z" transform="rotate(${i * 45})translate(0 -1.5)" fill="${h.rad(["#fff39a", "#ffdf4a"])}" stroke="#f0c02a" stroke-width=".8"/>`),
  eple: h => bane("M1 -18Q0 -26 5 -32", "#6b4226", 3.4) + fyll("M4 -24Q14 -35 27 -29Q19 -19 4 -24Z", h.lin(["#8bd05c", "#4a9a3c"]), "#2f6e2a", 1.3) + fyll(K([[0, -17], [-13, -22], [-26, -11], [-26, 6], [-16, 24], [-5, 28], [0, 26], [5, 28], [16, 24], [26, 6], [26, -11], [13, -22]]), h.rad(["#ff9a80", "#e23c34", "#a31a22"]), "#83131b", 1.6) + bane("M-6 -17Q0 -13 6 -17", "#83131b", 1.6) + bane("M-18 -6Q-17 -13 -11 -16", "#fff", 4.4, `opacity=".65"`),
  banan: h => fyll(K([[-29, -14], [-24, -18], [-18, -4], [-2, 8], [17, 7], [28, -4], [31, -1], [25, 14], [8, 25], [-12, 21], [-25, 6]]), h.lin(["#ffe978", "#fccf37", "#d9981c"]), "#9c6b12", 1.6) + bane("M-22 -4Q-10 16 10 17Q22 15 28 2", "#c98f1b", 1.6) + fyll("M-30 -13L-28 -22L-23 -21L-23 -16Z", "#7c5a22", "#4d3611", 1) + bane("M29 -5L32 -2", "#5c4117", 4),
  gulrot: h => `<g transform="rotate(38)">` + fyll("M-2 -14Q-12 -30 -6 -34Q0 -28 0 -18Q2 -32 9 -33Q12 -26 3 -14Z", h.lin(["#6cbc4e", "#3d8a36"]), "#2c6a28", 1.4) + fyll(K([[-9, -13], [0, -16], [9, -13], [9, 2], [4, 22], [0, 34], [-4, 22], [-9, 2]]), h.lin([["#d9661a"], ["#ff9d42", .35], ["#e0701f"]], 0), "#a84a0e", 1.6) + bane("M-7 -4h7M2 5h5M-5 12h5M0 20h3", "#b9540f", 1.3) + `</g>`,
  brokkoli: h => fyll("M-8 2Q-7 18 -11 27H11Q7 18 8 2Z", h.lin([["#a5cf75"], ["#d3eaa4", .4], ["#8bb85e"]], 0), "#4e7d35", 1.5) + [[-17, -4, 11], [17, -4, 11], [-10, -15, 12], [10, -15, 12], [0, -22, 10], [0, -4, 12]].map(([x, y, r], i) => fyll(K(fra(12, k => { const a = k * PI / 6, q = r * (k % 2 ? 1.08 : .92); return [x + cos(a) * q, y + sin(a) * q]; })), h.rad(["#7ec45a", "#3f8f3c", "#24632b"]), "#1f5526", 1.3) + alle(5, k => sirk(x - 4 + k * 2.2, y - 4 + (k * 5) % 7, .9, "#bce69a"))).join(""),
  tomat: h => fyll(K([[0, -17], [-14, -20], [-27, -8], [-26, 10], [-14, 24], [0, 27], [14, 24], [26, 10], [27, -8], [14, -20]]), h.rad(["#ff8b70", "#e33a2c", "#a81c1c"]), "#861616", 1.6) + fyll("M0 -14Q-8 -10 -17 -12Q-10 -17 -7 -19Q-10 -24 -9 -27Q-3 -25 0 -20Q3 -25 9 -27Q10 -24 7 -19Q10 -17 17 -12Q8 -10 0 -14Z", "#4a9a3c", "#2b6427", 1.3) + bane("M-18 -2Q-17 -10 -11 -13", "#fff", 4.4, `opacity=".65"`),
  agurk: h => [[-15, 6, -14], [15, 7, 12], [0, -6, 0]].map(([x, y, v]) => `<g transform="translate(${x} ${y})rotate(${v})">${sirk(0, 0, 15, "#3f8f3c", "#24632b", 1.4)}${sirk(0, 0, 12.6, h.rad(["#f1fbd0", "#cbe89a"]))}${alle(6, i => `<ellipse cx="0" cy="-5.4" rx="1.7" ry="3.2" fill="#fdfff0" stroke="#a9cf77" stroke-width=".7" transform="rotate(${i * 60})"/>`)}</g>`).join(""),
  potet: h => [[-13, 8, 17, 13, -14], [12, 10, 18, 13, 16], [0, -9, 18, 13, 4]].map(([x, y, a, b, v]) => `<g transform="translate(${x} ${y})rotate(${v})">${oval(0, 0, a, b, h.rad(["#fbe9ae", "#ecc768", "#c4933a"]), "#96702a", 1.5)}${sirk(-5, 2, 1.2, "#a57c30")}${sirk(6, -3, 1.2, "#a57c30")}${sirk(3, 6, 1, "#a57c30")}</g>`).join(""),
  brod: h => fyll(K([[-27, 22, 1], [-28, -4], [-32, -12], [-24, -22], [0, -25], [24, -22], [32, -12], [28, -4], [27, 22, 1], [0, 25]]), h.lin(["#c5813f", "#8f5426"]), "#643815", 1.6) + fyll(K([[-22.5, 18, 1], [-23.5, -5], [-26, -11], [-20, -18], [0, -20.5], [20, -18], [26, -11], [23.5, -5], [22.5, 18, 1], [0, 20.5]]), h.lin(["#ecc98f", "#d6a767"])) + [[-14, -8], [-4, -12], [8, -9], [16, -5], [-10, 3], [3, 1], [13, 7], [-15, 11], [-2, 12], [8, 14]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${i % 3 ? 1.8 : 2.8}" ry="1.3" fill="${i % 3 ? "#a8733a" : "#7c4c22"}" transform="rotate(${i * 40} ${x} ${y})"/>`).join(""),
  pasta: h => alle(12, i => { const a = i * 2.4 + 1, q = 6.4 * Math.sqrt(12 - i), x = r1(cos(a) * q), y = r1(2 + sin(a) * q * .72); return `<g transform="translate(${x} ${y})rotate(${i * 47})"><rect x="-10" y="-4" width="20" height="8" rx="1.5" fill="${h.lin(["#ffe9a8", "#efc25e"])}" stroke="#b98a2e" stroke-width="1.2"/><path d="M-9 -1.4H9M-9 1.4H9" stroke="#d3a546" stroke-width=".8"/></g>`; }),
  ris: h => alle(34, i => { const a = i * 2.4, r = Math.sqrt(i) * 5; return `<ellipse cx="${r1(cos(a) * r)}" cy="${r1(4 + sin(a) * r * .62)}" rx="4.2" ry="1.8" fill="#fffdf4" stroke="#cbbf9c" stroke-width=".8" transform="rotate(${i * 53} ${r1(cos(a) * r)} ${r1(4 + sin(a) * r * .62)})"/>`; }),
  laks: h => fyll(K([[-31, 8], [-26, -8], [-6, -17], [16, -16], [30, -5], [31, 8], [22, 18], [-4, 20], [-24, 18]]), h.rad(["#ffb98a", "#f58a5b", "#d4602f"]), "#a5431a", 1.6) + bane("M-20 -4Q-14 6 -20 14M-8 -10Q-1 3 -8 16M5 -12Q12 2 5 16M17 -11Q23 0 17 13", "#ffd9bf", 2.2) + bane("M-28 14Q-6 23 24 19", "#8d94a6", 3),
  kylling: h => `<g transform="rotate(-32)">` + fyll("M12 -5H29Q34 -11 38 -6Q40 0 36 1Q40 5 35 9Q31 10 28 5H12Z", "#fff4dc", "#b59a6a", 1.4) + fyll(K([[18, 0], [10, -13], [-8, -18], [-26, -12], [-32, 1], [-26, 13], [-8, 18], [10, 12]]), h.rad(["#f2b566", "#cf7c2d", "#934c15"]), "#6e370d", 1.6) + bane("M-24 -4Q-18 -12 -6 -12", "#ffe3b0", 3.6, `opacity=".7"`) + bane("M-14 6q5 4 10 2M0 -4q5 3 8 1", "#8a4714", 1.4) + `</g>`,
  egg: h => oval(-9, 1, 17, 22, h.rad(["#fff6ea", "#f3d9bb", "#cfa67c"]), "#a47c52", 1.5, `transform="rotate(-12 -9 1)"`) + oval(12, 8, 17, 19, h.rad(["#ffffff", "#f3f0ea"]), "#b8b1a4", 1.4) + sirk(12, 10, 8.6, h.rad(["#ffd75a", "#f29a1c"]), "#c9790e", 1.2) + sirk(9, 7, 2, "#fff", "", 0, `opacity=".8"`),
  bonner: h => alle(11, i => { const a = i * 2.4, q = 7 * Math.sqrt(i), x = r1(cos(a) * q), y = r1(2 + sin(a) * q * .8); return `<g transform="translate(${x} ${y})rotate(${i * 38})">${fyll("M-9 1Q-8 -7 0 -7Q9 -7 9 1Q8 7 3 5Q0 2 -3 5Q-9 7 -9 1Z", h.rad(i % 3 ? ["#c75a4a", "#8f2f28"] : ["#f3e2bd", "#cfae74"]), i % 3 ? "#5e1c18" : "#94743f", 1.2)}<path d="M-5 -3Q-2 -5 2 -5" stroke="#fff" stroke-width="1.4" opacity=".6" fill="none" stroke-linecap="round"/></g>`; }),
  notter: h => `<g transform="translate(-13 5)rotate(-24)">${fyll(K([[0, -17], [10, -10], [12, 4], [0, 17], [-12, 4], [-10, -10]]), h.rad(["#d99a5c", "#a8662f", "#75421a"]), "#532d0f", 1.4)}${bane("M0 -14V12M-6 -8Q-7 2 -3 9M6 -8Q7 2 3 9", "#6e3d17", 1.2)}</g><g transform="translate(14 -7)rotate(30)">${fyll(K([[-13, 0], [-9, -12], [4, -14], [14, -6], [15, 6], [6, 14], [-7, 12]]), h.rad(["#e8c08a", "#bb8447"]), "#74491f", 1.4)}${bane("M-9 0Q-4 -7 1 -1Q6 -9 12 -2M-6 7Q0 1 4 7Q9 3 12 6", "#74491f", 1.5)}</g><g transform="translate(10 17)">${fyll("M-12 0Q-12 -8 -5 -7Q0 -5 5 -7Q13 -8 13 0Q12 7 5 6Q0 4 -5 6Q-12 7 -12 0Z", h.lin(["#f2d49c", "#c99a56"]), "#8a6228", 1.3)}${bane("M-8 -2v3M-3 -1v3M4 -2v3M9 -1v3", "#a87b3c", 1.1)}</g>`,
  ost: h => fyll("M-30 8L20 -20Q32 -12 31 6V18H-30Z", h.lin(["#ffe27a", "#f7bd32"]), "#b07c12", 1.6) + fyll("M-30 8L20 -20Q32 -12 31 6Z", "#fff0a8", "#b07c12", 1.4) + `<ellipse cx="-12" cy="13" rx="5" ry="3.6" fill="#dc9a1c"/><ellipse cx="9" cy="12" rx="6" ry="4" fill="#dc9a1c"/><ellipse cx="24" cy="14" rx="3" ry="2.4" fill="#dc9a1c"/><ellipse cx="10" cy="-3" rx="6" ry="2.6" fill="#e9b53a"/>`,
  melk: h => fyll("M-15 -26H15L12 26Q0 30 -12 26Z", "#eaf5fb", "#86a7bd", 1.6, `fill-opacity=".8"`) + fyll("M-14 -14Q0 -10 14 -14L11.5 24Q0 28 -11.5 24Z", h.lin([["#e9eef4"], ["#ffffff", .4], ["#d9e2ec"]], 0)) + `<ellipse cy="-14" rx="14" ry="3.4" fill="#fff" stroke="#c4d0dc" stroke-width="1"/><ellipse cy="-26" rx="15" ry="3.6" fill="none" stroke="#86a7bd" stroke-width="1.6"/>` + bane("M-9 -6L-7.5 18", "#fff", 3),
  smor: h => fyll("M-30 14Q0 24 30 14L26 21Q0 29 -26 21Z", "#dfe6f2", "#8f9bb5", 1.4) + fyll("M-22 -4L-10 -14H24V4L14 14H-22Z", "#ffe680", "#c39a1e", 1.5) + fyll("M-22 -4H14V14H-22Z", h.lin(["#fff3ad", "#fbd952"]), "#c39a1e", 1.4) + fyll("M-22 -4L-10 -14H24L14 -4Z", "#fffbd6", "#c39a1e", 1.3) + bane("M2 -4V14", "#d9b43a", 1.2),
  olje: h => fyll("M-5 -31H5V-18Q13 -12 13 -2V24Q13 28 9 28H-9Q-13 28 -13 24V-2Q-13 -12 -5 -18Z", h.lin([["#c9a51c"], ["#ffe66a", .35], ["#d9ac22"]], 0), "#7c6410", 1.6) + `<rect x="-6.5" y="-35" width="13" height="8" rx="2" fill="#4a7a35" stroke="#2f5220" stroke-width="1.3"/><rect x="-13" y="2" width="26" height="16" fill="#fff8df" stroke="#c9b05a" stroke-width="1"/>` + fyll("M0 5Q6 10 0 15Q-6 10 0 5Z", "#7fa53a", "#4c6b1c", 1) + bane("M-8 -8V-1", "#fff", 2.6, `opacity=".8"`),
  godteri: h => `<g transform="rotate(-14)">${fyll("M-14 -4L-30 -14Q-26 0 -30 13L-14 4ZM14 -4L30 -14Q26 0 30 13L14 4Z", "#ffb3d2", "#b9487f", 1.5)}${sirk(0, 0, 16, h.rad(["#ff9cc6", "#e54890", "#a8246a"]), "#8c1f58", 1.6)}${bane("M-11 -10Q0 -2 -5 15M3 -15Q10 -2 5 14", "#ffe0ee", 4)}</g>`,
  brus: h => fyll("M-16 -20H16L12 27Q0 30 -12 27Z", h.lin([["#7c2f1c"], ["#b9512f", .35], ["#6d2414"]], 0), "#4a150a", 1.6) + `<ellipse cy="-20" rx="16" ry="4" fill="#d98a62" stroke="#4a150a" stroke-width="1.4"/>` + bane("M4 -20L13 -36H20", "#e23c34", 4) + [[-6, -4], [3, 4], [-3, 13], [7, -9], [6, 17]].map(([x, y]) => sirk(x, y, 1.8, "none", "#f0b48c", 1)).join("") + bane("M-10 -12L-8 18", "#fff", 2.4, `opacity=".55"`),
  saltboesse: h => fyll("M-12 -10H12L16 26Q0 31 -16 26Z", "#edf5fa", "#86a0b8", 1.6, `fill-opacity=".9"`) + fyll("M-14 8Q0 5 14 8L15.5 25Q0 29.5 -15.5 25Z", "#ffffff", "#cfd8e4", 1) + fyll("M-13 -10Q-13 -28 0 -28Q13 -28 13 -10Z", h.lin([["#aab4c4"], ["#eef2f7", .35], ["#8d98ab"]], 0), "#5f6a7d", 1.5) + [[-5, -20], [0, -23], [5, -20], [0, -17]].map(([x, y]) => sirk(x, y, 1.2, "#3e4757")).join("") + bane("M-9 -4L-11 16", "#fff", 2.6),
  sopp: h => fyll("M-7 0Q-6 14 -10 24Q0 29 10 24Q6 14 7 0Z", h.lin([["#e3d3ba"], ["#fffaf0", .4], ["#d9c6a6"]], 0), "#9b8259", 1.5) + fyll("M-27 2Q-26 -24 0 -25Q26 -24 27 2Q14 8 0 7Q-14 8 -27 2Z", h.rad(["#d9a772", "#a96f3c", "#7a4a22"]), "#573212", 1.6) + bane("M-17 -8Q-13 -17 -3 -18", "#fff", 3.6, `opacity=".45"`),
  kaffe: h => bane("M20 -4Q34 -6 31 7Q28 15 17 13", "#8f9bb5", 6.5) + bane("M20 -4Q34 -6 31 7Q28 15 17 13", "#fff", 3.6) + fyll("M-24 -10H24Q23 12 12 20H-12Q-23 12 -24 -10Z", h.lin([["#dfe5ef"], ["#ffffff", .35], ["#cdd5e3"]], 0), "#8f9bb5", 1.6) + `<ellipse cy="-10" rx="24" ry="6.5" fill="#fff" stroke="#8f9bb5" stroke-width="1.5"/><ellipse cy="-9.5" rx="20" ry="4.6" fill="${h.rad(["#7a4a2a", "#3c2010"])}"/><path d="M-26 22Q0 28 26 22Q22 27 0 27.5Q-22 27 -26 22Z" fill="#e9edf5" stroke="#8f9bb5" stroke-width="1.2"/>` + bane("M-7 -20q-5 -6 0 -11M4 -20q-5 -6 0 -11", "#b9a08c", 2, `opacity=".7"`),
  vann: h => fyll("M-15 -26H15L12 26Q0 30 -12 26Z", "#eef8fd", "#7fa9c4", 1.6, `fill-opacity=".8"`) + fyll("M-14 -12Q0 -8 14 -12L11.5 24Q0 28 -11.5 24Z", h.lin([["#8fcdf0"], ["#cdeafb", .4], ["#7cbfe8"]], 0)) + `<ellipse cy="-12" rx="14" ry="3.4" fill="#d9f1fd" stroke="#6fb0d9" stroke-width="1"/><ellipse cy="-26" rx="15" ry="3.6" fill="none" stroke="#7fa9c4" stroke-width="1.6"/>` + bane("M-9 -4L-7.5 18", "#fff", 3)
};
const matv = (h, k, x, y, s = 1, v = 0) => `<g transform="translate(${x} ${y})${s === 1 ? "" : `scale(${s})`}${v ? `rotate(${v})` : ""}">${MATV[k](h)}</g>`;
F.matvare = (k, o = {}) => { if (!MATV[k]) throw new Error("Ukjent matvare: " + k); const h = bildeHjelp(5), s = MATV[k](h); return `<svg viewBox="-38 -38 76 76" class="fig" style="max-width:${o.b || 120}px" role="img" aria-label="${escT(o.alt || F.matvare.navn[k])}"><defs>${h.defs.join("")}</defs>${s}</svg>`; };
F.matvare.navn = { jordbaer: "jordbær", sitron: "sitron", sitronskive: "sitronskive", eple: "eple", banan: "banan", gulrot: "gulrot", brokkoli: "brokkoli", tomat: "tomat", agurk: "agurk", potet: "poteter", brod: "grovt brød", pasta: "pasta", ris: "ris", laks: "laks", kylling: "kylling", egg: "egg", bonner: "bønner", notter: "nøtter", ost: "ost", melk: "melk", smor: "smør", olje: "planteolje", godteri: "godteri", brus: "brus", saltboesse: "salt", sopp: "sopp", kaffe: "kaffe", vann: "vann" };
/* ---------- Mennesker ----------
   ansikt(h, {...})  hode forfra, rundt 0 0 og omtrent 76 bredt og 88 høyt. hud, haar (farge), sveis, briller, app (høreapparat), munn, voksen, blikk [x, y]
   haand(hud, {...}) håndflate, rundt 0 0, fingrene peker opp, omtrent 34 x 46. tommel: 1 høyre, -1 venstre */
const HAAR = { svart: "#2b2026", brun: "#6b4329", lys: "#d9a441", rod: "#b5532a", graa: "#a9a7b0", morkbrun: "#3f2a20" };
const ansikt = (h, { hud = HUD[0], haar = HAAR.brun, sveis = "kort", briller = false, app = false, munn = "smil", voksen = false, blikk = [0, 0], bryn = [0, 0], skaut = "#3d8f9c", kinn = true } = {}) => {
  const k = mork(hud, .32), hm = mork(haar, .35), hl = lysere(haar, .22), g = h.rad([lysere(hud, .22), hud, mork(hud, .1)], { x: .36, y: .28, r: .85 }), hg = h.lin([hl, haar, hm]), [bx, by] = blikk;
  const hode = voksen ? "M0 -40C25 -40 33 -22 32 -2C31 20 20 42 0 43C-20 42 -31 20 -32 -2C-33 -22 -25 -40 0 -40Z" : "M0 -40C27 -40 37 -22 36 0C35 24 20 40 0 40C-20 40 -35 24 -36 0C-37 -22 -27 -40 0 -40Z", w = voksen ? 32 : 35.5;
  const bak = { langt: () => fyll("M0 -48C36 -48 46 -20 44 12C43 34 47 48 40 56C28 60 22 50 20 36H-20C-22 50 -28 60 -40 56C-47 48 -43 34 -44 12C-46 -20 -36 -48 0 -48Z", hg, hm), krull: () => alle(15, i => { const a = PI * .92 + i * PI * 1.16 / 14; return sirk(cos(a) * 40, -8 + sin(a) * 38, 13, haar, hm, 1.3); }), fletter: () => [-1, 1].map(s => alle(4, i => oval(s * (39 + i * 1.5), 14 + i * 13, 7.5 - i * .7, 8, hg, hm, 1.3, `transform="rotate(${s * (i % 2 ? 16 : -16)} ${s * 39} ${14 + i * 13})"`)) + sirk(s * 44, 62, 3.6, "#e94f7c", "#a12a52", 1.2)).join(""), topp: () => fyll("M-4 -44Q-14 -62 2 -64Q20 -64 12 -44Z", hg, hm), bob: () => fyll("M0 -46C34 -46 43 -22 41 4C41 18 42 28 36 34C28 34 24 26 23 14H-23C-24 26 -28 34 -36 34C-42 28 -41 18 -41 4C-43 -22 -34 -46 0 -46Z", hg, hm) }[sveis];
  const lokk = (d, o = .6) => bane(d, lysere(haar, .4), 2, `opacity="${o}"`), langt = () => fyll(`M-${w + 1} 4C-41 -30 -24 -47 2 -47C28 -46 41 -28 ${w + 1} 4C32 -10 26 -22 6 -31C-6 -20 -26 -18 -${w + 1} 4Z`, hg, hm, 1.5) + lokk("M-26 -26Q-14 -38 2 -39M14 -36Q26 -28 31 -14");
  const foran = { kort: () => fyll(`M-${w + 1} -6C-41 -34 -26 -50 2 -49C30 -48 41 -30 ${w + 1} -5C33 -12 31 -20 26 -27C12 -22 -8 -22 -20 -30C-28 -24 -32 -14 -${w + 1} -6Z`, hg, hm, 1.5) + lokk("M-22 -39Q-8 -46 8 -42M12 -41Q24 -37 30 -26"), langt, fletter: langt,
    krull: () => alle(9, i => { const a = PI * 1.08 + i * PI * .84 / 8; return sirk(cos(a) * 31, -9 + sin(a) * 29, 10.5, haar, hm, 1.2); }) + alle(7, i => { const a = PI * 1.14 + i * PI * .72 / 6; return lokk(`M${r1(cos(a) * 34 - 4)} ${r1(-11 + sin(a) * 33)}q3 -5 8 -2`, .7); }),
    skaut: () => fyll("M0 -50C36 -50 45 -22 42 6C40 30 34 50 50 66H-50C-34 50 -40 30 -42 6C-45 -22 -36 -50 0 -50ZM0 -31C-22 -31 -29 -14 -28 4C-27 24 -14 37 0 37C14 37 27 24 28 4C29 -14 22 -31 0 -31Z", h.lin([lysere(skaut, .25), skaut, mork(skaut, .2)]), mork(skaut, .35), 1.6, `fill-rule="evenodd"`) + bane("M-34 -22Q-24 -42 0 -43M32 22Q28 40 6 46M-30 30Q-20 46 0 50", mork(skaut, .3), 1.4, `opacity=".55"`),
    skall: () => fyll(`M-${w + .5} -2Q-38 -14 -33 -20Q-29 -12 -31 0ZM${w + .5} -2Q38 -14 33 -20Q29 -12 31 0Z`, haar, hm, 1.2),
    bob: () => fyll(`M-${w + 1} 2C-41 -30 -24 -47 0 -47C24 -47 41 -30 ${w + 1} 2C34 -6 32 -12 31 -17Q0 -24 -31 -17C-32 -12 -34 -6 -${w + 1} 2Z`, hg, hm, 1.5) + lokk("M-22 -34Q-8 -42 10 -39"), topp: () => fyll(`M-${w + 1} -2C-41 -32 -24 -47 0 -47C24 -47 41 -32 ${w + 1} -2C31 -20 18 -30 0 -30C-18 -30 -31 -20 -${w + 1} -2Z`, hg, hm, 1.5) + lokk("M-20 -37Q-6 -43 8 -41") }[sveis];
  const oyer = [-1, 1].map(s => { const x = s * 13.5; return `<ellipse cx="${x}" cy="-1" rx="6.4" ry="${voksen ? 5 : 6.6}" fill="#fff" stroke="${mork(hud, .55)}" stroke-width="1"/><circle cx="${r1(x + bx * 2)}" cy="${r1(-.6 + by * 2)}" r="${voksen ? 3.7 : 4.5}" fill="#6b4a32"/><circle cx="${r1(x + bx * 2.2)}" cy="${r1(-.6 + by * 2.2)}" r="2.2" fill="#1d1418"/><circle cx="${r1(x + bx * 2 - 1.4)}" cy="${r1(-2.2 + by * 2)}" r="1.3" fill="#fff"/>` + bane(`M${x - 6.8} -2.5Q${x} ${voksen ? -9 : -10.5} ${x + 6.8} -2.5`, mork(hud, .7), 1.9) + bane(`M${x - 6.5} ${(voksen ? -11 : -13) + bryn[s < 0 ? 1 : 0]}Q${x} ${(voksen ? -15.5 : -17) + (bryn[0] + bryn[1]) / 2} ${x + 6.5} ${(voksen ? -11 : -13) + bryn[s < 0 ? 0 : 1]}`, sveis === "skaut" ? "#3f2a20" : hm, 2.2, `opacity=".85"`); }).join("");
  const m = { smil: bane("M-11 18Q0 28 11 18", "#a2433f", 2.6), glad: fyll("M-13 16Q0 20 13 16Q10 31 0 31Q-10 31 -13 16Z", "#8c2f35", "#7a2730", 1.3) + `<path d="M-11 17.4Q0 20.6 11 17.4L10 21Q0 23 -10 21Z" fill="#fff"/><path d="M-6.5 28Q0 24 6.5 28Q3 30.6 0 30.6T-6.5 28Z" fill="#ee8086"/>`, rett: bane("M-8 21H8", "#a2433f", 2.6), trist: bane("M-9 24Q0 17 9 24", "#a2433f", 2.6), o: oval(0, 22, 6, 7, "#8c2f35", "#7a2730") }[munn];
  const ore = s => `<g transform="translate(${s * w} 2)scale(${s} 1)">${fyll("M-3 -9Q8 -13 9 -2Q9 8 0 12Q-4 10 -4 4Z", hud, k)}${bane("M0 -4Q5 -6 5 0Q4 5 0 6", k, 1.3, `opacity=".8"`)}</g>`;
  return (bak ? bak() : "") + (sveis === "skaut" ? "" : ore(-1) + ore(1)) + fyll(hode, g, k, 1.8) + (kinn ? `<g fill="#e8695f" opacity=".28"><ellipse cx="-21" cy="13" rx="6.5" ry="4.4"/><ellipse cx="21" cy="13" rx="6.5" ry="4.4"/></g>` : "") + oyer + bane(`M-3 ${voksen ? 10 : 9}Q0 ${voksen ? 14 : 12.5} 4 ${voksen ? 9.5 : 8.5}`, mork(hud, .4), 2) + m + (foran ? foran() : "") +
    (briller ? `<g fill="#dff1fb" fill-opacity=".28" stroke="#2f4a86" stroke-width="2.4"><circle cx="-13.5" cy="-1" r="10"/><circle cx="13.5" cy="-1" r="10"/></g>` + bane(`M-3.5 -2Q0 -4.5 3.5 -2M-23.5 -3L-${w} -4M23.5 -3L${w} -4`, "#2f4a86", 2.2) : "") + (app ? fyll(`M${w + 1} -9Q${w + 13} -14 ${w + 11} 3Q${w + 9} 9 ${w + 6} 6Q${w + 8} -5 ${w + 1} -5Z`, "#8fb7e8", "#3b62a0", 1.4) + bane(`M${w + 6} 6Q${w + 3} 11 ${w + 2} 5`, "#3b62a0", 1.7) : "");
};
const haand = (hud, { tommel = 1 } = {}) => { const k = mork(hud, .32), f = [[-11.5, -9, -15, -24], [-4, -11, -5.5, -31], [3.8, -11, 5, -30], [11, -8.5, 14.5, -22]], t = "M8 9Q17 6 23 -4", p = "M-13 -8Q0 -13 13 -7Q15 6 9 16Q0 20 -9 16Q-15 6 -13 -8Z", l = (c, w) => bane(f.map(([a, b, d, e]) => `M${a} ${b}L${d} ${e}`).join("") + t, c, w); return `<g transform="scale(${tommel} 1)">${l(k, 9.6)}<path d="${p}" fill="${hud}" stroke="${k}" stroke-width="2.6"/>${l(hud, 6.6)}<path d="${p}" fill="${hud}"/>${bane("M-9 0Q0 -6 9 -4M-8 6Q2 0 10 3M6 14Q2 8 7 3", k, 1.1, `opacity=".55"`)}</g>`; };
/* ---------- Hjerte og blod ---------- */
// Kuttet ende på en åre: x, y, bredde, vinkel, farge
const ende = (x, y, w, v, f) => `<g transform="translate(${x} ${y})rotate(${v})"><ellipse rx="${r1(w / 2 + .6)}" ry="${r1(w * .19)}" fill="${lysere(f, .34)}" stroke="${mork(f, .38)}" stroke-width="1.4"/><ellipse rx="${r1(w / 2 - 2.6)}" ry="${r1(w * .19 - 1.6)}" fill="${mork(f, .5)}"/></g>`;
bilde("hjerte", {
  navn: "Hjertet med fire kammer", b: 400, h: 352, bunn: "kropp",
  deler: {
    ovrehulvene: ["øvre\nhulvene", [126, 86], [12, 62, "start"], "Fører blod uten mye oksygen fra hodet og armene inn i høyre forkammer."],
    nedrehulvene: ["nedre\nhulvene", [124, 300], [12, 314, "start"], "Fører blod uten mye oksygen fra magen og beina inn i høyre forkammer."],
    hforkammer: ["høyre\nforkammer", [116, 204], [8, 176, "start"], "Tar imot blodet fra kroppen og sender det ned i høyre hjertekammer."],
    hkammer: ["høyre\nhjertekammer", [182, 266], [8, 240, "start"], "Pumper blodet til lungene."],
    vforkammer: ["venstre\nforkammer", [286, 172], [394, 206, "end"], "Tar imot oksygenrikt blod fra lungene."],
    vkammer: ["venstre\nhjertekammer", [280, 262], [394, 278, "end"], "Pumper blodet ut til hele kroppen. Derfor er veggen her tykkest."],
    skillevegg: ["skilleveggen", [230, 262], [214, 342, "middle"], "Holder blodet fra lungene og blodet fra kroppen fra hverandre."],
    muskel: ["hjertemuskelen", [290, 306], [394, 330, "end"], "Trekker seg sammen omtrent 100 000 ganger i døgnet."],
    seilklaff: ["seilklaff", [285, 206], [394, 250, "end"], "En klaff mellom forkammer og hjertekammer. Den slipper blodet bare én vei."],
    lommeklaff: ["lommeklaff", [211, 158], [66, 128, "middle"], "Klaffen der blodåren går ut fra hjertekammeret. Den hindrer at blodet renner tilbake."],
    lungepulsaare: ["lungepuls-\nåren", [318, 92], [394, 60, "end"], "Fører blodet fra høyre hjertekammer til lungene, der det får oksygen."],
    lungevene: ["lungevenene", [330, 146], [394, 128, "end"], "Fører oksygenrikt blod fra lungene til venstre forkammer."],
    aorta: ["hovedpulsåren", [272, 70], [394, 26, "end"], "Også kalt aorta. Det er den største blodåren, og den fører oksygenrikt blod ut til hele kroppen."]
  },
  tegn: h => {
    const mu = ["#e58a7c", "#c9584f", "#9a3436"], ytre = K([[122, 136], [96, 158], [87, 196], [96, 236], [122, 262], [158, 287], [205, 310], [252, 326], [282, 320], [306, 288], [316, 242], [306, 200], [312, 166], [298, 138], [262, 126], [222, 138], [178, 142], [150, 134]]);
    const blaa = "#6870c6", roed = "#e0544b", klaff = h.lin(["#fffbea", "#f0dcae"]);
    const strom = (d, f, v, d0, n = 3) => h.anim ? alle(n, i => h.folg(d, `<circle r="3.6" fill="${f}" stroke="#fff" stroke-width="1.1"/>`, { v, d: d0 + i * v / n })) : "";
    return h.pynt(skygge(205, 334, 96, 9)) +
      // Bak hjertet: grenene fra lungepulsåren og lungevenene på siden mot høyre lunge
      h.d("lungepulsaare", ror("M232 112Q190 104 150 112T62 106", 24, "#6c76cc", { ende: "butt" }) + ror("M92 110Q74 118 60 128", 13, "#6c76cc", { ende: "butt" }) + ende(62, 106, 24, 86, "#6c76cc") + ende(60, 129, 13, 50, "#6c76cc")) +
      h.d("lungevene", ror("M130 160Q92 148 62 152", 13, ROD, { ende: "butt" }) + ror("M130 176Q90 172 60 180", 13, ROD, { ende: "butt" }) + ende(62, 152, 13, 88, ROD) + ende(60, 180, 13, 82, ROD)) +
      h.d("nedrehulvene", ror("M130 236Q124 276 124 320", 29, "#6c76cc", { ende: "butt" }) + ende(124, 320, 29, 0, "#6c76cc")) +
      h.d("aorta", ror("M276 96L278 160", 34, ROD, { ende: "butt" })) + `<g class="b-puls" style="--v:1.1s;--a:1.012">` +
      h.d("muskel", fyll(ytre, h.rad(mu, { x: .36, y: .25, r: .85 }), "#84292e", 2) + bane("M306 206Q316 246 300 288M298 212Q305 246 292 280", "#f3b0a4", 1.4, `opacity=".55"`) + bane("M106 240Q130 268 178 292T256 317", "#f3b0a4", 1.6, `opacity=".5"`)) +
      h.d("hforkammer", fyll(K([[128, 146], [108, 168], [101, 200], [108, 230], [124, 246], [146, 240], [160, 214], [160, 180], [150, 152]]), h.lin([["#454d9c"], [blaa, .75]], 50), "#3c4288", 1.8) + bane("M112 176Q122 180 116 192M110 204Q121 206 114 218M118 226Q126 226 124 236", "#aab0ea", 1.6, `opacity=".6"`)) +
      h.d("vforkammer", fyll(K([[246, 150], [264, 137], [288, 142], [302, 160], [298, 182], [274, 192], [250, 186], [240, 168]]), h.lin([["#a92f36"], [roed, .8]], 80), "#8f262d", 1.8)) +
      h.d("vkammer", fyll(K([[230, 200], [246, 194], [272, 194], [294, 200], [298, 232], [291, 266], [274, 298], [262, 292], [250, 262], [237, 230]]), h.lin([[roed, .1], ["#a92f36"]]), "#8f262d", 1.8) + fyll("M249 180L295 180Q291 194 295 206L250 206Q253 194 249 180Z", roed)) +
      h.d("aorta", [[196, 58, 188, 20, 13], [222, 46, 222, 12, 11], [250, 52, 262, 24, 12]].map(([a, b, c, d, w]) => ror(`M${a} ${b}L${c} ${d}`, w, ROD, { ende: "butt" }) + ende(c, d, w, atan2(d - b, c - a) * 180 / PI + 90, ROD)).join("") + ror("M240 208Q214 186 194 158T180 96Q182 46 226 44Q270 46 276 92L276 108", 34, ROD, { ende: "butt" })) + h.d("hkammer", fyll("M158 212Q180 182 196 147L241 160Q228 184 228 226L190 226Z", h.lin(["#dd7265", "#b84c47"], 20), "#84292e", 1.6) + fyll(K([[146, 246], [158, 224], [176, 204], [192, 182], [205, 150, 1], [232, 158, 1], [220, 190], [219, 226], [231, 270], [247, 307], [216, 301], [176, 280], [152, 262]]), h.lin([["#7f88d6"], [blaa, .5], ["#454d9c"]]), "#3c4288", 1.8)) + h.d("hforkammer", fyll("M153 212L170 209L184 232L160 252L145 243Z", blaa)) + `</g>` +
      h.d("skillevegg", fyll(K([[218, 206], [234, 218], [246, 258], [262, 298], [256, 314], [244, 302], [226, 260], [211, 222]]), h.lin(["#dd7568", "#a33b3c"]), "#84292e", 1.4) + bane("M226 218Q240 252 254 296", "#f3b0a4", 1.3, `opacity=".6"`)) +
      // Papillemuskler og senetråder
      h.pynt(fyll("M284 276Q283 252 279 244Q272 252 274 278Z", "#c9584f", "#84292e", 1.2) + fyll("M256 270Q257 250 261 242Q267 251 264 282Z", "#c9584f", "#84292e", 1.2) + fyll("M196 288Q198 266 193 258Q186 266 184 283Z", "#b0525f", "#6a2a4a", 1.2) + bane("M279 245L287 222M279 245L274 226M261 243L257 220M261 243L267 226", "#fff6dc", 1.1) + bane("M193 259L176 250M193 259L190 234", "#fff6dc", 1.1)) +
      h.d("seilklaff", fyll("M246 192Q248 214 264 229Q268 210 261 194Z", klaff, "#b08f52", 1.4) + fyll("M296 196Q292 216 276 229Q271 210 280 195Z", klaff, "#b08f52", 1.4) + fyll("M144 240Q152 256 178 252Q172 238 155 230Z", klaff, "#b08f52", 1.4) + fyll("M163 209Q172 230 190 238Q193 220 178 203Z", klaff, "#b08f52", 1.4)) +
      h.d("ovrehulvene", ror("M126 62Q124 110 132 152", 29, "#6c76cc", { ende: "butt" }) + ende(126, 62, 29, 0, "#6c76cc")) +
      h.d("lungevene", ror("M294 156Q322 148 352 150", 14, ROD) + ror("M298 174Q324 176 350 184", 14, ROD) + ende(352, 150, 14, 92, ROD) + ende(350, 184, 14, 104, ROD)) +
      h.d("lungepulsaare", ror("M218 154Q226 126 250 110T336 92", 33, "#6c76cc", { ende: "butt" }) + ror("M300 100Q322 108 340 118", 16, "#6c76cc", { ende: "butt" }) + ende(336, 92, 33, 82, "#6c76cc") + ende(341, 118, 16, 118, "#6c76cc")) +
      h.d("lommeklaff", fyll("M200 150Q206 166 217 160Q214 150 200 150Z", klaff, "#b08f52", 1.3) + fyll("M235 158Q228 170 217 160Q222 150 235 158Z", klaff, "#b08f52", 1.3) + fyll("M226 188Q228 202 238 200Q238 190 226 188Z", klaff, "#b08f52", 1.3) + fyll("M250 194Q247 206 238 200Q240 190 250 194Z", klaff, "#b08f52", 1.3)) +
      h.pynt(pil([[128, 92], [129, 124]], "#dfe3ff", 4, { halo: null }) + pil([[124, 176], [128, 204], [146, 226], [170, 240]], "#dfe3ff", 4, { halo: null }) + pil([[214, 284], [206, 252], [200, 216], [214, 174]], "#dfe3ff", 4, { halo: null }) + pil([[248, 112], [280, 102], [316, 95]], "#dfe3ff", 4, { halo: null }) +
        pil([[276, 152], [271, 178], [269, 210]], "#ffe3dc", 4, { halo: null }) + pil([[266, 280], [252, 246], [240, 212]], "#ffe3dc", 4, { halo: null }) + pil([[181, 108], [184, 74], [206, 50]], "#ffe3dc", 4, { halo: null }) +
        strom("M126 58Q126 120 134 180Q142 214 168 236Q200 262 198 214Q210 168 224 134Q250 108 338 92", "#5a63b8", 6, 0, 5) + strom("M350 151Q300 152 278 162Q268 190 270 230Q262 280 250 228Q212 184 186 130Q176 50 226 45Q276 50 276 118", "#e0392f", 6, .4, 5));
  }
});
// Hjertet i snitt, forenklet (brukes også i andre bilder). Tegnet i 400 x 352 som i «hjerte»
const hjerteLite = h => {
  const blaa = "#6870c6", roed = "#e0544b", m = "#84292e";
  return fyll(K([[122, 136], [96, 158], [87, 196], [96, 236], [122, 262], [158, 287], [205, 310], [252, 326], [282, 320], [306, 288], [316, 242], [306, 200], [312, 166], [298, 138], [262, 126], [222, 138], [178, 142], [150, 134]]), h.rad(["#e58a7c", "#c9584f", "#9a3436"], { x: .36, y: .25, r: .85 }), m, 3.4) +
    fyll(K([[128, 146], [108, 168], [101, 200], [108, 230], [124, 246], [146, 240], [160, 214], [160, 180], [150, 152]]), h.lin([["#454d9c"], [blaa, .75]], 50), "#3c4288", 3) + fyll(K([[246, 150], [264, 137], [288, 142], [302, 160], [298, 182], [274, 192], [250, 186], [240, 168]]), h.lin([["#a92f36"], [roed, .8]], 80), "#8f262d", 3) +
    fyll(K([[230, 200], [246, 194], [272, 194], [294, 200], [298, 232], [291, 266], [274, 298], [262, 292], [250, 262], [237, 230]]), h.lin([[roed, .1], ["#a92f36"]]), "#8f262d", 3) + fyll("M249 178L295 178Q291 194 295 208L250 208Q253 194 249 178Z", roed) +
    fyll(K([[146, 246], [158, 224], [176, 204], [192, 182], [205, 150], [232, 158], [220, 190], [219, 226], [231, 270], [247, 307], [216, 301], [176, 280], [152, 262]]), h.lin([["#7f88d6"], [blaa, .5], ["#454d9c"]]), "#3c4288", 3) + fyll("M150 212L170 206L184 232L160 252L144 243Z", blaa) + bane("M250 196L268 224L291 198M150 243L182 244L171 208", "#fff3cf", 5);
};
bilde("blodomlop", {
  navn: "Blodomløpet: det lille og det store kretsløpet", b: 400, h: 384, bunn: "kropp",
  deler: {
    lunger: ["lungene", [150, 44], [72, 24, "end"], "Her får blodet oksygen og blir kvitt karbondioksid."],
    lungepuls: ["lungepulsåren", [100, 112], [8, 164, "start"], "Fører blod med lite oksygen fra hjertet til lungene."],
    lungeven: ["lungevenen", [302, 108], [392, 78, "end"], "Fører blod med mye oksygen fra lungene til hjertet."],
    lille: ["det lille\nkretsløpet", [286, 131], [392, 140, "end"], "Hjerte, lunger og tilbake til hjertet. Blodet henter oksygen.", ["lunger", "lungepuls", "lungeven"]],
    hjerte: ["hjertet", [205, 196], [318, 196, "start"], "Pumper blodet rundt i begge kretsløpene samtidig."],
    vener: ["vener", [97, 236], [8, 222, "start"], "Årer som fører blodet tilbake til hjertet."],
    arterier: ["arterier", [303, 236], [392, 232, "end"], "Årer som fører blodet bort fra hjertet."],
    store: ["det store\nkretsløpet", [303, 292], [392, 286, "end"], "Hjerte, resten av kroppen og tilbake til hjertet. Blodet gir fra seg oksygen.", ["vener", "arterier", "kapillar", "kropp"]],
    kapillar: ["hårrør\n(kapillærer)", [150, 318], [6, 280, "start"], "De tynneste årene. Her går oksygen og næring ut til cellene, og avfall går inn i blodet."],
    kropp: ["cellene i kroppen", [247, 348], [200, 377, "middle"], "Bruker oksygen og næring, og lager karbondioksid."]
  },
  tegn: (h, o) => {
    const lunge = K([[178, 14], [154, 16], [130, 34], [116, 62], [112, 94], [122, 104], [150, 98], [176, 94], [184, 66], [186, 34]]), g = lever(h, o), bl = "#6c76cc";
    const nett = (y, hh, rader, x0, x1) => alle(rader, i => { const yy = y + (i - (rader - 1) / 2) * hh, w = i % 2 ? 3 : -3, m = (x0 + x1) / 2; return `<path d="M${x0} ${y}C${x0 + 14} ${y} ${x0 + 16} ${yy} ${x0 + 38} ${yy + w}S${m - 16} ${yy} ${m} ${yy}S${x1 - 58} ${yy - w} ${x1 - 38} ${yy - w}S${x1 - 14} ${y} ${x1} ${y}" fill="none" stroke="${h.lin([[bl, .1], ["#9a5a9c", .5], [ROD, .9]], 0)}" stroke-width="4.4" stroke-linecap="round"/>`; });
    const celle = (x, y, r, i) => flytt(x, y, `<path d="${K(fra(7, k => { const a = k * PI * 2 / 7 + i, q = r * (.92 + h.r.tall() * .18); return [cos(a) * q, sin(a) * q * .8]; }))}" fill="${h.rad(["#fff2d6", "#f6cf9c"])}" stroke="#cf9455" stroke-width="1.3"/><circle r="${r1(r * .34)}" fill="#c98a5e"/>`);
    const tr = (d, v, n, d0) => g ? alle(n, i => h.folg(d, rbc(5, i * 40, .8), { v, d: d0 + i * v / n })) : "", hv = p => pil(p, "#fff", 3.6, { halo: null });
    return h.d("lunger", speil(200, fyll(lunge, h.rad(["#ffd9d3", "#f5aea9", "#dc8b8c"]), "#b96a6e", 1.8) + bane("M142 34Q126 56 124 82", "#fff", 5, `opacity=".45"`)) + bane("M200 6V34M200 34Q190 44 178 48M200 34Q210 44 222 48", "#a98a5e", 9) + bane("M200 6V34M200 34Q190 44 178 48M200 34Q210 44 222 48", "#f2dcc0", 6)) +
      h.d("kropp", [[132, 284], [166, 279], [200, 281], [234, 279], [268, 284], [118, 350], [152, 354], [186, 352], [220, 354], [254, 352], [286, 349]].map(([x, y], i) => celle(x, y, 15.5, i)).join("")) +
      h.pynt(nett(70, 17, 4, 108, 292)) + h.d("kapillar", nett(316, 15, 4, 106, 294)) +
      h.d("lungeven", ror("M290 70Q304 76 304 96Q304 132 268 138Q246 144 234 168", 12, ROD, { ende: "butt" })) +
      h.d("vener", ror("M108 316Q97 312 97 296V178Q97 158 118 158Q142 158 156 180", 15, bl, { ende: "butt" })) +
      h.d("arterier", ror("M208 186Q190 172 194 150Q200 126 236 134Q303 146 303 192V296Q303 312 292 316", 15, ROD, { ende: "butt" })) +
      h.d("hjerte", `<g class="b-puls" style="--v:1.1s;--a:1.03"><g transform="translate(103 98)scale(.49)">${hjerteLite(h)}</g></g>`) +
      h.d("lungepuls", ror("M209 178Q218 146 176 140Q96 130 96 96Q96 76 110 70", 12, bl, { ende: "butt" })) +
      h.pynt(hv([[128, 133], [106, 121], [97, 102]]) + hv([[304, 90], [302, 108], [290, 126]]) + hv([[303, 200], [303, 228]]) + hv([[97, 272], [97, 244]]) + hv([[303, 258], [303, 282]]) + tr("M176 230Q206 220 206 180Q216 146 176 140Q96 130 96 96Q96 74 112 70L200 60L288 70Q304 76 304 96Q304 132 268 138Q244 150 236 176L230 216", 9, 6, 0) + tr("M230 216Q206 186 196 168Q190 130 236 134Q303 146 303 192V296Q303 314 288 316L200 310L112 316Q97 312 97 296V178Q97 158 118 158Q142 158 156 184L176 230", 13, 9, .5));
  }
});
bilde("blod", {
  navn: "Blodet", b: 380, h: 290, bunn: "kropp",
  deler: {
    rod: ["røde blodceller", [80, 128], [10, 26, "start"], "Frakter oksygen fra lungene til hele kroppen. De er røde på grunn av stoffet hemoglobin."],
    hvit: ["hvit blodcelle", [196, 156], [206, 26, "middle"], "Er en del av immunforsvaret og kjemper mot bakterier og virus."],
    plate: ["blodplater", [262, 108], [372, 26, "end"], "Klumper seg sammen og tetter hull når du får et sår."],
    plasma: ["plasma", [204, 212], [96, 280, "middle"], "Den gulaktige væsken blodcellene flyter i. Plasma er mest vann, og frakter næring, hormoner og avfall."],
    vegg: ["veggen i blodåren", [270, 233], [372, 280, "end"], "Holder blodet inne i åren."]
  },
  tegn: (h, o) => {
    const g = lever(h, o), opp = "M-4 74Q90 48 190 62T384 60", ned = "M384 226Q290 246 190 232T-4 236", inni = opp + "L384 226Q290 246 190 232T-4 236Z";
    const vegg = (y, s) => alle(9, i => { const x = 6 + i * 46, d = y(x); return `<ellipse cx="${x}" cy="${r1(d)}" rx="9" ry="3.6" fill="#a83f49" opacity=".75"/>`; });
    const yo = x => 63 - 5 * sin(x / 60), yn = x => 235 + 4 * sin(x / 58);
    const rl = [[36, 100, 21, 20, .62], [80, 128, 24, -14, .94], [52, 176, 23, 40, .7], [112, 86, 18, -30, .5], [146, 116, 21, 24, .86], [150, 204, 20, -20, .55], [96, 214, 17, 10, .9], [248, 200, 24, -24, .9], [292, 156, 23, 30, .6], [330, 104, 24, 8, .92], [340, 194, 21, -36, .62], [226, 94, 19, 50, .55], [372, 148, 20, 16, .8], [8, 140, 18, 70, .7], [296, 82, 15, -20, .5]];
    const sv = (x, y, s, v) => g ? h.folg(`M-40 ${r1(y - 3)}Q95 ${r1(y + 5)} 190 ${r1(y)}T430 ${r1(y)}`, s, { v, d: (x + 40) / 470 * v }) : flytt(x, y, s);
    return h.d("vegg", fyll("M-4 48Q90 22 190 36T384 34V252Q290 272 190 258T-4 262Z", h.lin([["#f3a79b"], ["#d56a63", .12], ["#d56a63", .88], ["#a8454a"]]), "#8c353d", 2) + bane("M-4 62Q90 36 190 50T384 48M-4 248Q90 252 190 245T384 239", "#f9c7bd", 2, `opacity=".7"`)) +
      h.d("plasma", fyll(inni, h.lin([["#f0c98f"], ["#fff0cd", .22], ["#ffeac0", .75], ["#efc184"]]), "#8c353d", 1.6) + alle(26, i => `<circle cx="${r1(h.r.tall() * 380)}" cy="${r1(80 + h.r.tall() * 140)}" r="${r1(1 + h.r.tall() * 1.4)}" fill="#d9a24c" opacity=".6"/>`)) + h.pynt(vegg(yo) + vegg(yn)) +
      h.d("rod", rl.map(([x, y, r, v, s], i) => sv(x, y, rbc(r, v, s, i % 3 ? ROD : "#cf3a3a"), 17)).join("")) +
      h.d("hvit", sv(196, 156, `<g class="b-vugg" style="--v:6s;--a:8deg">${hvit(33)}</g>`, 21)) +
      h.d("plate", [[262, 108, 8, 10], [276, 122, 7, 70], [118, 164, 8, -20], [320, 146, 6.5, 30], [30, 212, 7.5, 40], [190, 98, 7, 0], [300, 218, 7.5, -30]].map(([x, y, r, v]) => sv(x, y, plate(r, v), 15)).join(""));
  }
});
bilde("blodprove", {
  navn: "Blod som har stått i ro i et glass", b: 340, h: 320, bunn: "lab",
  deler: {
    plasma: ["plasma", [138, 122], [222, 118, "start"], "Litt over halvparten av blodet. Det er mest vann, med salter, næring, proteiner, hormoner og avfall."],
    hvite: ["hvite blodceller\nog blodplater", [138, 173], [204, 162, "start"], "Under én prosent av blodet. De legger seg i et tynt, lyst lag."],
    rode: ["røde blodceller", [138, 232], [204, 236, "start"], "Litt under halvparten av blodet. De er tyngst og synker til bunns."]
  },
  tegn: h => {
    const ror1 = "M112 40H164V262A26 26 0 0 1 112 262Z", merke = (y, a, b, f) => `<path d="M88 ${a}H80V${b}H88" fill="none" stroke="#8c90a8" stroke-width="2"/><text x="72" y="${y}" text-anchor="end" font-size="16" font-weight="800" fill="#4a4d66">${f}</text>`;
    return h.pynt(skygge(140, 300, 66, 8) + `<path d="M74 286L88 274H190L204 286Z" fill="#e6c49b" stroke="#7d5733" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="138" cy="281" rx="24" ry="4.4" fill="#5d3d22"/>`) +
      h.klipp(`<path d="${ror1}"/>`, h.pynt(`<rect x="100" y="30" width="80" height="270" fill="#eef6fb"/>`) +
        h.d("plasma", `<rect x="108" y="74" width="60" height="98" fill="${h.lin([["#f3cf6b"], ["#ffe9a3", .35], ["#e7b84a"]], 0)}"/><ellipse cx="138" cy="74" rx="26" ry="5" fill="#fff0bd" stroke="#d3a43c" stroke-width="1.2"/>`) +
        h.d("rode", `<rect x="108" y="176" width="60" height="120" fill="${h.lin([["#a2252b"], ["#e0544b", .32], ["#8f1f27"]], 0)}"/>${alle(34, i => `<g transform="translate(${r1(112 + h.r.tall() * 52)} ${r1(184 + h.r.tall() * 98)})">${`<ellipse rx="4.4" ry="${r1(2 + h.r.tall() * 2)}" fill="#c23a3a" stroke="#7d1a20" stroke-width=".9" transform="rotate(${r1(h.r.tall() * 180)})"/>`}</g>`)}`) +
        h.d("hvite", `<path d="M108 169Q138 174 168 169V176Q138 181 108 176Z" fill="#fbf6ee" stroke="#c9b9a8" stroke-width="1"/>`)) +
      h.pynt(fyll(ror1, "none", "#7f93ab", 2.4) + `<rect x="106" y="33" width="64" height="10" rx="5" fill="${h.lin(["#ffffff", "#c9d8e6"])}" stroke="#7f93ab" stroke-width="2"/>` + bane("M121 54V256", "#fff", 5, `opacity=".65"`) + bane("M156 60V250", "#fff", 2, `opacity=".4"`) + merke(127, 76, 168, "55 %") + merke(230, 180, 270, "45 %") + `<path d="M74 286H114Q138 294 162 286H204V304H74Z" fill="${h.lin(["#d9b184", "#a97c4e"])}" stroke="#7d5733" stroke-width="1.6" stroke-linejoin="round"/>`);
  }
});
bilde("blodarer", {
  navn: "Tre slags blodårer", b: 390, h: 330, bunn: "kropp",
  deler: {
    arterie: ["arterie", [84, 214], [84, 322, "middle"], "Fører blodet bort fra hjertet. Veggen er tykk og sterk, for trykket er høyt."],
    kapillar: ["hårrør\n(kapillær)", [196, 236], [196, 304, "middle"], "Så tynn at røde blodceller går på rekke. Veggen er bare én celle tykk, så stoffer slipper gjennom."],
    vene: ["vene", [306, 214], [306, 322, "middle"], "Fører blodet tilbake til hjertet. Veggen er tynn, for trykket er lavt."],
    muskel: ["muskellag", [98, 130], [148, 74, "start"], "Tykt i arterien. Det kan trekke seg sammen, så åren blir trangere."],
    bindevev: ["bindevev", [38, 186], [10, 24, "start"], "Det ytterste laget. Det gjør åren sterk."],
    innerst: ["innerste cellelag", [103, 90], [98, 24, "start"], "Ett lag med glatte celler, så blodet glir lett."],
    klaff: ["klaff", [330, 122], [384, 30, "end"], "Hindrer at blodet renner tilbake, for eksempel ned i beina."]
  },
  tegn: (h, o) => {
    const sy = (cx, y0, y1, r, f, k = .28, x = "") => `<path d="M${cx - r} ${y0}V${y1}A${r} ${r1(r * k)} 0 0 0 ${cx + r} ${y1}V${y0}Z" fill="${h.lin([[mork(f, .12)], [lysere(f, .32), .26], [f, .55], [mork(f, .28)]], 0)}" stroke="${mork(f, .4)}" stroke-width="1.6"/>${x}`, topp = (cx, y, r, f, k = .28) => `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r1(r * k)}" fill="${lysere(f, .2)}" stroke="${mork(f, .4)}" stroke-width="1.6"/>`;
    const striper = (cx, r, y0, y1, f, n) => alle(n, i => { const y = y0 + (y1 - y0) * (i + .5) / n; return `<path d="M${cx - r + 1} ${r1(y)}A${r} ${r1(r * .28)} 0 0 0 ${cx + r - 1} ${r1(y)}" fill="none" stroke="${f}" stroke-width="1.3" opacity=".55"/>`; });
    const bv = "#f0d3b4", mu = "#d9655b", en = "#f7b9a8", g = lever(h, o), blod = (cx, y, r, f) => `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r1(r * .28)}" fill="${h.rad([mork(f, .15), mork(f, .4)])}" stroke="${mork(f, .5)}" stroke-width="1.2"/>`;
    const fiber = (cx, r, y0, y1) => alle(9, i => { const x = cx - r + 6 + i * (2 * r - 12) / 8; return `<path d="M${r1(x)} ${y0 + 12}q${i % 2 ? 4 : -4} ${(y1 - y0) / 3} 0 ${(y1 - y0) / 1.6}" fill="none" stroke="#c69a6c" stroke-width="1.2" opacity=".6"/>`; });
    return h.pynt(skygge(84, 296, 52, 8) + skygge(306, 296, 58, 8) + skygge(196, 278, 20, 4)) +
      h.d("arterie", `<g>${h.d("bindevev", sy(84, 170, 280, 50, bv) + topp(84, 170, 50, bv) + fiber(84, 50, 180, 290))}${h.d("muskel", sy(84, 112, 168, 43, mu) + striper(84, 43, 112, 172, "#8c2f30", 9) + topp(84, 112, 43, mu))}${h.d("innerst", sy(84, 76, 110, 25, en) + topp(84, 76, 25, en) + alle(3, i => `<ellipse cx="${70 + i * 14}" cy="${100 + (i % 2) * 7}" rx="4.6" ry="2.4" fill="#c4675d"/>`))}${blod(84, 76, 19, ROD)}</g>`) +
      h.d("vene", `<g>${sy(306, 206, 280, 56, bv, .3) + topp(306, 206, 56, bv, .3) + fiber(306, 56, 212, 288) + sy(306, 176, 204, 51, mu, .3) + striper(306, 51, 178, 204, "#8c2f30", 4) + topp(306, 176, 51, mu, .3)}<path d="M259 66V174A47 13 0 0 0 353 174V66Z" fill="${h.lin([["#e9a99c"], ["#ffd5c9", .25], ["#f3b5a7", .6], ["#cf8277"]], 0)}" stroke="#a5564f" stroke-width="1.6"/></g>`) +
      // Venen er åpnet, så klaffen synes
      h.d("vene", `<path d="M272 72V172A34 10 0 0 0 340 172V72Z" fill="${h.lin([["#474f9f"], ["#7d86d4", .4], ["#525bab"]], 0)}" stroke="#a5564f" stroke-width="1.6"/><ellipse cx="306" cy="66" rx="47" ry="14" fill="#f7c1b4" stroke="#a5564f" stroke-width="1.6"/><ellipse cx="306" cy="66" rx="38" ry="10" fill="${h.rad(["#5a63b8", "#363c80"])}" stroke="#363c80" stroke-width="1.2"/>`) +
      h.d("klaff", fyll("M272 112Q274 146 303 130Q292 122 284 108Q278 104 272 112Z", h.lin(["#fff6dc", "#efd3a4"]), "#a97e4a", 1.5) + fyll("M340 112Q338 146 309 130Q320 122 328 108Q334 104 340 112Z", h.lin(["#fff6dc", "#efd3a4"]), "#a97e4a", 1.5)) +
      h.pynt(pil([[306, 172], [306, 146]], "#dfe3ff", 5, { halo: null }) + pil([[84, 52], [84, 34]], "#e0392f", 6) + pil([[306, 50], [306, 30]], "#5a63b8", 6)) +
      h.d("kapillar", `<path d="M184 96V262A12 4 0 0 0 208 262V96Z" fill="${h.lin([["#f2a596"], ["#ffd9cd", .3], ["#e58d7f"]], 0)}" fill-opacity=".9" stroke="#b65e55" stroke-width="1.6"/>${[122, 164, 206, 246].map((y, i) => `<path d="M184 ${y}Q196 ${y + 7} 208 ${y}" fill="none" stroke="#b65e55" stroke-width="1.1"/><ellipse cx="${i % 2 ? 186 : 206}" cy="${y - 18}" rx="2.6" ry="6" fill="#a94c4c"/>`).join("")}<ellipse cx="196" cy="96" rx="12" ry="4" fill="#ffd9cd" stroke="#b65e55" stroke-width="1.5"/><ellipse cx="196" cy="96" rx="8" ry="2.4" fill="#8f3446"/>` + (g ? h.klipp(`<path d="M184 97V266H208V97Z"/>`, alle(5, i => h.folg("M196 280L196 86", rbc(7.4, 0, .55, h.bland(ROD, BLA, .3)), { v: 9, d: i * 1.8 }))) : [116, 150, 184, 218, 250].map((y, i) => flytt(196, y, rbc(7.4, i % 2 ? 8 : -8, .55, h.bland(ROD, BLA, .3)))).join("")));
  }
});
/* ---------- Lunger og pust ---------- */
// Luftveiene som et tre: tykkest først. Gir en liste med [d, bredde]
const luftTre = (r, x, y, v, l, w, n, ut = []) => { const v2 = v + (r.tall() - .5) * .3, x2 = x + cos(v2) * l, y2 = y + sin(v2) * l, k = (r.tall() - .5) * l * .3; ut.push([`M${r1(x)} ${r1(y)}Q${r1((x + x2) / 2 - sin(v) * k)} ${r1((y + y2) / 2 + cos(v) * k)} ${r1(x2)} ${r1(y2)}`, w, n, x2, y2]); if (n > 0) for (const s of [-1, 1]) luftTre(r, x2, y2, v2 + s * (.42 + r.tall() * .28), l * (.68 + r.tall() * .16), w * .7, n - 1, ut); return ut; };
const lungeH = K([[174, 70], [152, 72], [122, 100], [98, 146], [84, 200], [80, 246], [92, 262], [120, 250], [152, 246], [172, 252], [180, 236], [180, 190], [184, 140], [184, 94]]);
const lungeV = K([[226, 70], [248, 72], [278, 100], [302, 146], [316, 200], [320, 246], [308, 262], [282, 252], [262, 251], [248, 257], [247, 238], [238, 216], [224, 192], [221, 162], [216, 130], [216, 94]]);
bilde("lunger", {
  navn: "Lungene og luftveiene", b: 400, h: 340, bunn: "kropp",
  deler: {
    strupehode: ["strupehodet", [200, 24], [230, 20, "start"], "Øverst i luftrøret. Her sitter stemmebåndene."],
    luftror: ["luftrøret", [200, 62], [226, 52, "start"], "Fører lufta ned mot lungene. Ringer av brusk holder det åpent."],
    bronkie: ["hoved-\nbronkie", [182, 112], [98, 50, "end"], "Luftrøret deler seg i to: én hovedbronkie til hver lunge."],
    bronkioler: ["små luftrør\n(bronkioler)", [113, 170], [8, 118, "start"], "Greinene blir tynnere og tynnere, som et tre."],
    alveoler: ["lungeblærer\n(alveoler)", [122, 212], [8, 196, "start"], "Ytterst sitter rundt 300 millioner små blærer. Der går oksygen over i blodet."],
    hlunge: ["høyre lunge", [150, 238], [8, 326, "start"], "Den høyre lungen har tre lapper."],
    vlunge: ["venstre\nlunge", [288, 150], [392, 112, "end"], "Den venstre lungen har to lapper og en grop, for hjertet trenger plass."],
    hjerte: ["hjertet", [206, 222], [392, 326, "end"], "Ligger mellom lungene, litt mot venstre."],
    mellomgulv: ["mellomgulvet", [200, 286], [200, 332, "middle"], "Den viktigste pustemuskelen. Når den trekker seg sammen, trekkes lufta inn."]
  },
  tegn: (h, o) => {
    const r = tilfeldig(5), g = lever(h, o), rosa = h.rad([["#ffe0da"], ["#f8b9b2", .5], ["#db8787"]], { x: .35, y: .25, r: .9 }), tre = [...luftTre(r, 168, 128, 2.55, 30, 9, 4), ...luftTre(r, 164, 130, 1.85, 34, 9, 4)];
    const treV = [...luftTre(r, 234, 128, .6, 30, 9, 4), ...luftTre(r, 238, 132, 1.12, 36, 9, 4)];
    const kvist = (l, f, k) => l.filter(q => q[2] > 0).map(([d, w]) => bane(d, k, w + 1.8)).join("") + l.filter(q => q[2] > 0).map(([d, w]) => bane(d, f, Math.max(1.4, w))).join("");
    const druer = l => l.filter(q => q[2] === 0).map(([d, w, , x, y], i) => bane(d, "#c98a86", 1.3) + `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.6" fill="#ffc9bd" stroke="#c9736e" stroke-width="1"/><circle cx="${r1(x - 1.4)}" cy="${r1(y - 1.5)}" r="1.4" fill="#fff" opacity=".9"/>`).join("");
    const luft = (d, v, n) => g ? alle(n, i => h.folg(d, `<circle r="3.4" fill="#bfe6fb" stroke="#5aa6cf" stroke-width="1.1"/>`, { v, d: i * v / n })) : "";
    const ror1 = "M200 40V92Q200 104 186 112Q174 120 166 130M200 92Q200 104 214 112Q226 120 236 130";
    return h.d("mellomgulv", fyll("M56 304Q74 262 128 258Q170 256 200 266Q232 259 272 259Q326 262 344 304L334 307Q312 281 270 276Q232 274 200 284Q168 273 130 275Q86 279 66 307Z", h.lin(["#ee9c8d", "#c4594f", "#a5433f"]), "#8f3539", 1.8) + fyll("M150 262Q180 260 200 268Q222 262 250 261Q240 270 200 277Q164 270 150 262Z", "#f8d9c6", "", 0, `opacity=".85"`) + alle(15, i => { const a = Math.abs(i - 7), s = i < 7 ? -1 : 1; return a < 3 ? "" : bane(`M${200 + s * (18 + a * 15)} ${r1(263 + a * a * .5)}q${s * 4} 5 ${s * 5} ${10 - a * .4}`, "#f6bdb2", 1.3, `opacity=".75"`); })) +
      h.d("hjerte", ror("M208 176Q206 158 212 146", 13, ROD, { ende: "butt" }) + ror("M194 184Q192 162 193 146", 9, "#6c76cc", { ende: "butt" }) + fyll(K([[188, 186], [202, 172], [226, 172], [246, 190], [260, 220], [262, 246], [244, 253], [214, 246], [192, 230], [182, 208]]), h.rad(["#ec9686", "#cc5a51", "#9a3436"]), "#84292e", 1.8) + bane("M212 174Q222 204 246 248M221 200Q206 208 200 226M228 216Q216 222 214 238", "#8e2f38", 1.6, `opacity=".7"`) + bane("M191 192Q186 206 193 220", "#fff", 4, `opacity=".45"`)) +
      h.d("hlunge", `<g class="b-puls" style="--v:4s;--a:1.025">${fyll(lungeH, rosa, "#b4666a", 2)}</g>`) + h.d("vlunge", `<g class="b-puls" style="--v:4s;--a:1.025">${fyll(lungeV, rosa, "#b4666a", 2)}</g>`) +
      // Lappene i lungene
      h.pynt(bane("M90 178Q128 176 180 150M86 226Q120 200 146 168", "#b4666a", 1.6, `opacity=".65"`) + bane("M226 110Q262 160 316 226", "#b4666a", 1.6, `opacity=".65"`) + bane("M128 104Q104 136 98 176", "#fff", 7, `opacity=".4"`) + bane("M262 90Q284 112 296 146", "#fff", 5, `opacity=".4"`)) +
      h.klipp(`<path d="${lungeH}"/>`, h.d("bronkioler", kvist(tre, "#f6e3c4", "#b98f5e")) + h.d("alveoler", druer(tre))) + h.klipp(`<path d="${lungeV}"/>`, h.pynt(kvist(treV, "#f6e3c4", "#b98f5e") + druer(treV))) +
      h.d("bronkie", bane("M200 90Q200 104 186 112Q174 120 164 131M200 90Q200 104 214 112Q226 120 237 131", "#a9824f", 16) + bane("M200 90Q200 104 186 112Q174 120 164 131M200 90Q200 104 214 112Q226 120 237 131", "#f6e3c4", 12.6) + [[190, 109, 40], [181, 116, 48], [173, 123, 52], [210, 109, -40], [219, 116, -48], [228, 123, -52]].map(([x, y, v]) => `<path d="M${x - 5.6} ${y}Q${x} ${y + 3} ${x + 5.6} ${y}" fill="none" stroke="#a9dbe2" stroke-width="3" transform="rotate(${v} ${x} ${y})"/>`).join("")) +
      h.d("luftror", bane("M200 38V93", "#a9824f", 21) + bane("M200 38V93", h.lin([["#e9cda0"], ["#fff3dd", .35], ["#d8b27e"]], 0).startsWith("url") ? "#f6e3c4" : "", 17.6) + alle(7, i => `<path d="M191.6 ${46 + i * 7.4}Q200 ${50 + i * 7.4} 208.4 ${46 + i * 7.4}" fill="none" stroke="#7fbfca" stroke-width="4.6" stroke-linecap="round"/><path d="M192 ${45.4 + i * 7.4}Q197 ${48 + i * 7.4} 203 ${47.8 + i * 7.4}" fill="none" stroke="#e8fafc" stroke-width="1.5" stroke-linecap="round"/>`)) +
      h.d("strupehode", fyll(K([[186, 12], [200, 16], [214, 12], [217, 28], [210, 42], [200, 45], [190, 42], [183, 28]]), h.lin(["#d9f0f4", "#8fc7d1"]), "#5593a0", 1.8) + bane("M200 18V40M189 20Q190 32 196 38M211 20Q210 32 204 38", "#5593a0", 1.3, `opacity=".7"`)) +
      h.pynt(luft("M200 2V94Q200 106 184 114Q160 132 138 158Q116 184 106 214", 5, 4) + luft("M200 2V94Q200 106 216 114Q240 132 262 158Q282 190 292 222", 5, 4));
  }
});
bilde("alveole", {
  navn: "Gassutveksling i en lungeblære", b: 400, h: 330, bunn: "kropp",
  deler: {
    alveole: ["lungeblære\n(alveole)", [140, 92], [8, 24, "start"], "En liten blære med luft. Den er hul, og veggen er bare én celle tykk."],
    vegg: ["tynn vegg", [287, 96], [392, 40, "end"], "Én celle tykk, så gassene slipper lett gjennom."],
    oksygen: ["oksygen", [246, 178], [392, 98, "end"], "Går fra lufta i lungeblæren og over i blodet."],
    karbondioksid: ["karbondioksid", [128, 150], [8, 90, "start"], "Går fra blodet og ut i lungeblæren. Så puster du den ut."],
    harror: ["hårrør", [322, 200], [392, 248, "end"], "En tynn blodåre som ligger tett rundt lungeblæren."],
    blodcelle: ["rød blodcelle", [234, 244], [300, 306, "middle"], "Tar med seg oksygen til resten av kroppen."],
    fattig: ["oksygenfattig\nblod", [34, 160], [8, 246, "start"], "Kommer fra hjertet. Det har lite oksygen og mye karbondioksid."]
  },
  tegn: (h, o) => {
    const g = lever(h, o), cx = 200, cy = 128, R = 121, pk = (a, r = R) => [r1(cx + r * cos(a * PI / 180)), r1(cy + r * sin(a * PI / 180))], cel = "#f9c4b4", ytre = "M172 -6V34Q100 48 100 128A100 100 0 0 0 300 128Q300 48 228 34V-6", inn = "M182 -6V42Q111 54 111 128A89 89 0 0 0 289 128Q289 54 218 42V-6";
    const hb = `M-24 126C26 130 72 172 ${pk(135).join(" ")}A${R} ${R} 0 0 0 ${pk(45).join(" ")}C328 172 374 130 424 126`, gr = l => h.lin(l, 0), vm = (f, a, b) => `<g class="b-flyt" style="--v:2.6s;--ax:${a}px;--ay:${b}px">${f}</g>`, vei = `<path d="${hb}" fill="none" `;
    const celler = [[8, 129, 6, 0], [44, 146, 34, .04], ...[144, 128, 111, 94, 74, 56, 38].map((a, i) => [...pk(a), a - 90, [.1, .25, .5, .8, 1, 1, 1][i]]), [330, 176, -44, 1], [362, 146, -34, 1], [394, 130, -8, 1]];
    return h.d("harror", vei + `stroke="#8a3a52" stroke-width="42"/>` + vei + `stroke="${gr([["#c98fb0"], ["#f0a79f"]])}" stroke-width="38.6"/>` + vei + `stroke="${gr([["#9aa2e6", .12], ["#c4a0d2", .4], ["#f3aea8", .62], ["#f39487"]])}" stroke-width="30"/>` + alle(9, i => { const a = 150 - i * 15, [x, y] = pk(a, R + 17.4); return `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="2.3" fill="#a94f6a" transform="rotate(${a - 90} ${x} ${y})"/>`; })) +
      h.d("fattig", `<path d="M-24 126C16 129 48 152 78 178" fill="none" stroke="#8f98e0" stroke-width="30" opacity=".6"/>`) +
      h.d("vegg", `<path d="${ytre}" fill="${cel}" stroke="#b5665f" stroke-width="2"/>`) + h.d("alveole", `<path d="${inn}" fill="${h.rad([["#ffffff"], ["#eaf6fd", .5], ["#c3e2f4"]], { x: .42, y: .4, r: .7 })}" stroke="#b5665f" stroke-width="1.5"/>`) +
      h.d("vegg", alle(14, i => { const a = -46 + i * 21, [x, y] = pk(a, 94.5); return `<g transform="translate(${x} ${y})rotate(${a + 90})"><path d="M-17 -5V5" stroke="#b5665f" stroke-width="1.2"/><ellipse rx="6" ry="2.8" fill="#a94f5a"/></g>`; })) +
      h.pynt(bane("M122 104Q132 66 170 56", "#fff", 7, `opacity=".9"`)) +
      h.d("blodcelle", g ? alle(10, i => `<g>${rbc(11.5, 0, .72, ROD)}<animateMotion dur="12s" begin="${-i * 1.2}s" repeatCount="indefinite" rotate="auto" path="${hb}"/></g>`) : celler.map(([x, y, v, k]) => flytt(x, y, rbc(11.5, v, .72, h.bland("#6a5fae", ROD, k)))).join("")) +
      h.d("oksygen", [[176, 92, 0], [216, 78, 1], [226, 128, 0], [190, 134, 1], [252, 104, 1], [246, 172, 0]].map(([x, y, i]) => flytt(x, y, vm(o2(5), i ? 4 : -3, i ? -5 : 5))).join("") + flytt(262, 226, o2(4.8)) + flytt(306, 190, o2(4.8)) + pil([[232, 188], [242, 224]], "#e0392f", 5.4) + pil([[266, 160], [291, 188]], "#e0392f", 5.4)) +
      h.d("karbondioksid", [[128, 146, 0], [158, 166, 1], [150, 116, 1]].map(([x, y, i]) => flytt(x, y, vm(co2(4.6), i ? 4 : -3, i ? -5 : 4))).join("") + flytt(76, 176, co2(4.4)) + flytt(130, 228, co2(4.4)) + pil([[102, 196], [130, 170]], "#4a5470", 5.4) + pil([[158, 232], [168, 194]], "#4a5470", 5.4)) +
      h.pynt(pil([[190, 12], [190, 48]], "#4aa3d6", 5.4) + pil([[211, 48], [211, 12]], "#4a5470", 5.4));
  }
});
// En klase lungeblærer med nett av hårrør
bilde("alveoler", {
  navn: "Lungeblærer med hårrør rundt", b: 380, h: 330, bunn: "kropp",
  deler: {
    luftroer: ["lite luftrør\n(bronkiole)", [150, 52], [8, 30, "start"], "En av de ytterste greinene i lungen. Den fører lufta inn i lungeblærene."],
    blaere: ["lungeblære\n(alveole)", [118, 196], [8, 160, "start"], "Rund og hul. Til sammen har lungeblærene en overflate på størrelse med en stor leilighet."],
    apen: ["åpen lungeblære", [172, 262], [96, 322, "middle"], "Her er en lungeblære åpnet, så du ser at den er full av luft."],
    nett: ["nett av hårrør", [262, 190], [374, 316, "end"], "Tynne blodårer dekker hele blæren, så mye blod kommer nær lufta."],
    inn: ["oksygenfattig\nblod inn", [252, 60], [374, 30, "end"], "Kommer fra høyre hjertekammer."],
    ut: ["oksygenrikt\nblod ut", [300, 104], [374, 128, "end"], "Går til venstre forkammer i hjertet."]
  },
  tegn: h => {
    const kuler = [[238, 134, 27], [120, 150, 26], [276, 164, 27], [94, 190, 25], [292, 206, 26], [160, 158, 30], [206, 160, 32], [110, 228, 28], [256, 206, 30], [274, 244, 26], [142, 204, 31], [196, 208, 33], [146, 252, 27], [236, 254, 30]], b = "#b4666a";
    const kule = ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${h.rad([["#fff1ec"], ["#fbc3b8", .45], ["#d98585"]], { x: .34, y: .28, r: .78 })}" stroke="${b}" stroke-width="1.6"/>`;
    // Hårrørene går som buer over hver kule: blå fra venstre, røde mot høyre
    const nett = ([x, y, r], i) => { const q = .92 * r, f = h.lin([["#6c76cc", .1], ["#a5609c", .5], [ROD, .9]], 25), bue = (v, k) => `<g transform="translate(${x} ${y})rotate(${v})"><path d="M${-q} 0Q0 ${r1(k * r)} ${q} 0" fill="none" stroke="${f}" stroke-width="3" stroke-linecap="round"/></g>`; return bue(-18 + i * 9, .75) + bue(-18 + i * 9, -.75) + bue(62 + i * 9, .8) + bue(62 + i * 9, -.8); };
    return h.pynt(skygge(196, 298, 96, 9)) +
      h.d("inn", ror("M268 -6Q262 40 240 74Q220 104 226 130", 14, "#6c76cc") + ror("M240 74Q206 96 172 112Q140 126 128 150", 8, "#6c76cc")) + h.d("ut", ror("M318 -6Q318 60 296 108Q284 132 280 160", 15, ROD) + ror("M306 84Q292 116 258 120", 8, ROD)) +
      kuler.slice(0, 5).map((k, i) => h.d("blaere", kule(k)) + (i % 2 ? "" : h.d("nett", nett(k, i)))).join("") +
      h.d("luftroer", bane("M150 -8Q152 60 184 96Q194 112 196 136", "#a9696a", 35) + bane("M150 -8Q152 60 184 96Q194 112 196 136", "#f3b9ac", 31) + bane("M144 -8Q146 62 178 100", "#ffe3da", 9, `opacity=".9"`) + [[151, 14, 0], [154, 36, -10], [162, 58, -22], [174, 80, -34]].map(([x, y, v]) => `<path d="M${x - 15} ${y}Q${x} ${y + 8} ${x + 15} ${y}" transform="rotate(${v} ${x} ${y})" fill="none" stroke="#c9605a" stroke-width="5" stroke-linecap="round" opacity=".8"/>`).join("")) +
      kuler.slice(5).map((k, i) => h.d("blaere", kule(k)) + ([1, 3, 4, 6, 8].includes(i) ? h.d("nett", nett(k, i)) : "")).join("") +
      // En åpnet lungeblære foran
      h.d("apen", `<circle cx="180" cy="264" r="33" fill="${h.rad([["#fff1ec"], ["#fbc3b8", .5], ["#d98585"]])}" stroke="${b}" stroke-width="1.8"/><path d="${K([[158, 254], [166, 244], [180, 240], [196, 246], [203, 260], [198, 276], [184, 284], [168, 280], [158, 268]])}" fill="${h.rad([["#b9656c"], ["#e59d96", .55], ["#f6c4b8"]], { x: .4, y: .25, r: .9 })}" stroke="#a4535a" stroke-width="2.4"/><path d="M168 270Q180 280 194 270" stroke="#ffe0d8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`) +
      h.pynt(pil([[146, 6], [148, 34]], "#4aa3d6", 5) + pil([[263, 14], [255, 42]], "#fff", 4, { halo: null }) + pil([[314, 66], [317, 34]], "#fff", 4, { halo: null }));
  }
});
sim("pust", {
  navn: "Slik puster du", b: 400, h: 300, bunn: "kropp",
  styr: { v: ["Luft i hvert pust", .5, 3, .25, "L"], f: ["Pust i minuttet", 8, 48, 4, "ganger"] }, start: { v: .5, f: 16 }, tid: () => Infinity,
  verdi: o => ({ minutt: o.v * o.f, volum: o.v, frekvens: o.f }),
  les: (o, t) => { const a = 2 * PI * o.f / 60 * t, inn = sin(a) >= 0; return [["Luft per minutt", tall(Math.round(o.v * o.f * 10) / 10) + " L"], ["Luft i lungene nå", tall((2.4 + o.v * (1 - cos(a)) / 2).toFixed(1).replace(/\.0$/, "") * 1) + " L"], ["Mellomgulvet", t === 0 ? "slapper av" : inn ? "strammes" : "slapper av"]]; },
  tegn: (h, o, t) => {
    const a = 2 * PI * o.f / 60 * t, k = (1 - cos(a)) / 2 * o.v / 3, inn = sin(a) > .02, ut = sin(a) < -.02, cx = 128, u = 1 + k * .16, y0 = 232 + k * 26, dome = 34 * (1 - k * .75), S = x => r1(cx + (x - cx) * u);
    const X = (s, x) => S(cx + s * x), lunge = s => { const b = r1(y0 - dome * .75); return `M${X(s, 12)} 112C${X(s, 20)} 78 ${X(s, 42)} 84 ${X(s, 54)} 116C${X(s, 66)} 150 ${X(s, 74)} 190 ${X(s, 72)} ${r1(y0 - 6)}Q${X(s, 52)} ${r1(b - dome * .32)} ${X(s, 14)} ${b}Q${X(s, 8)} 170 ${X(s, 12)} 112Z`; };
    const krop = `M${cx - 24} -4V26Q${cx - 24} 52 ${cx - 44} 58C${cx - 88} 66 ${cx - 116} 74 ${cx - 119} 120L${cx - 124} 306H${cx + 122}L${cx + 118} 120C${cx + 116} 74 ${cx + 88} 66 ${cx + 44} 58Q${cx + 24} 52 ${cx + 24} 26V-4Z`, rib = alle(6, i => { const y = 104 + i * 22, w = [40, 56, 66, 73, 77, 78][i]; return [-1, 1].map(s => `<path d="M${X(s, 5)} ${r1(y + 6 - k * 5)}Q${X(s, w * .7)} ${r1(y - 8 - k * 7)} ${X(s, w + 5)} ${r1(y + 22 - k * 12)}" fill="none" stroke="#c9a874" stroke-width="8" stroke-linecap="round" opacity=".9"/><path d="M${X(s, 5)} ${r1(y + 5 - k * 5)}Q${X(s, w * .7)} ${r1(y - 9 - k * 7)} ${X(s, w + 5)} ${r1(y + 21 - k * 12)}" fill="none" stroke="#f7ebcf" stroke-width="5.4" stroke-linecap="round"/>`).join(""); });
    const gx = 262, gw = 124, gy = 214, gh = 120, T0 = 60 / 16 * 2, V = x => gy - (2.4 + o.v * (1 - cos(2 * PI * o.f / 60 * x)) / 2) / 6 * gh, t0 = Math.max(0, t - T0 * .8), n = 70, pkt = fra(n + 1, i => { const x = t0 + T0 * i / n; return [gx + gw * i / n, V(x), x]; }).filter(q => q[2] <= t + 1e-9), sist = [gx + gw * (t - t0) / T0, V(t)];
    const luft = alle(4, i => { const f = ((t * (inn ? 1 : -1) * .9 + i / 4) % 1 + 1) % 1; return inn || ut ? `<circle cx="${cx + (i % 2 ? 2.5 : -2.5)}" cy="${r1(10 + f * 90)}" r="3.6" fill="#bfe6fb" stroke="#4a9cca" stroke-width="1.1"/>` : ""; });
    return fyll(krop, h.lin(["#f6cfb0", "#eebd98"]), "#c98f68", 2) + bane(`M${X(-1, 92)} 146Q${X(-1, 97)} 220 ${X(-1, 96)} 306M${X(1, 92)} 146Q${X(1, 97)} 220 ${X(1, 96)} 306`, "#c98f68", 2) + `<path d="M${X(-1, 86)} 300Q${X(-1, 92)} 200 ${X(-1, 62)} 108Q${cx} 66 ${X(1, 62)} 108Q${X(1, 92)} 200 ${X(1, 86)} 300Z" fill="#e9998c" opacity=".55"/>` +
      `<path d="${lunge(-1)}" fill="${h.rad(["#ffe3dd", "#f7b4ac", "#d98383"])}" stroke="#b4666a" stroke-width="2"/><path d="${lunge(1)}" fill="${h.rad(["#ffe3dd", "#f7b4ac", "#d98383"])}" stroke="#b4666a" stroke-width="2"/>` + `<g opacity=".62">${rib}</g>` +
      `<path d="M${cx} 8V96M${cx} 94Q${cx} 108 ${cx - 26} 126M${cx} 94Q${cx} 108 ${cx + 26} 126" fill="none" stroke="#a9824f" stroke-width="17" stroke-linecap="round"/><path d="M${cx} 6V96M${cx} 94Q${cx} 108 ${cx - 26} 126M${cx} 94Q${cx} 108 ${cx + 26} 126" fill="none" stroke="#fbeed6" stroke-width="13.6" stroke-linecap="round"/>` + luft +
      // Mellomgulvet
      `<path d="M${X(-1, 82)} ${r1(y0 + 10)}Q${X(-1, 48)} ${r1(y0 - dome * 1.15)} ${cx} ${r1(y0 - dome * .55)}Q${X(1, 48)} ${r1(y0 - dome * 1.15)} ${X(1, 82)} ${r1(y0 + 10)}" fill="none" stroke="#8f3539" stroke-width="${r1(12.6 + k * 4)}" stroke-linecap="round"/><path d="M${X(-1, 82)} ${r1(y0 + 10)}Q${X(-1, 48)} ${r1(y0 - dome * 1.15)} ${cx} ${r1(y0 - dome * .55)}Q${X(1, 48)} ${r1(y0 - dome * 1.15)} ${X(1, 82)} ${r1(y0 + 10)}" fill="none" stroke="${inn ? "#e0523f" : "#e08a7c"}" stroke-width="${r1(9.4 + k * 4)}" stroke-linecap="round"/>` +
      (inn ? pil([[cx, r1(y0 + 4)], [cx, r1(y0 + 34)]], "#b3261c", 6) + pil([[cx + 34, 12], [cx + 34, 48]], "#3b94cc", 6) : ut ? pil([[cx, r1(y0 + 34)], [cx, r1(y0 + 4)]], "#b3261c", 6) + pil([[cx + 34, 48], [cx + 34, 12]], "#5b6480", 6) : "") +
      // Kurven
      `<rect x="${gx - 14}" y="54" width="${gw + 24}" height="188" rx="12" fill="#fff" opacity=".92"/><text x="${gx - 6}" y="74" font-size="13" font-weight="700" fill="#3b3a52">Luft i lungene (L)</text>` + alle(4, i => `<path d="M${gx} ${gy - i * gh / 3}H${gx + gw}" stroke="#d9dcea" stroke-width="1.2"/><text x="${gx - 3}" y="${r1(gy - i * gh / 3 + 4.4)}" font-size="13" font-weight="700" fill="#6a6c86" text-anchor="end">${i * 2}</text>`) + `<path d="M${gx} ${gy}H${gx + gw}" stroke="#6a6c86" stroke-width="1.8"/><text x="${gx + gw}" y="${gy + 18}" font-size="13" font-weight="700" fill="#6a6c86" text-anchor="end">tid</text>` + (pkt.length > 1 ? `<polyline points="${pkt.map(q => r1(q[0]) + " " + r1(q[1])).join(" ")} ${r1(sist[0])} ${r1(sist[1])}" fill="none" stroke="#3b94cc" stroke-width="3" stroke-linejoin="round"/>` : "") + `<circle cx="${r1(sist[0])}" cy="${r1(sist[1])}" r="5" fill="#e0523f" stroke="#fff" stroke-width="1.6"/>`;
  }
});
/* ---------- Fordøyelse, nyrer og urinveier ---------- */
// Tykktarmen med buler
const bulet = (p, r, f) => { const l = langs(p, r * 1.08), k = mork(f, .38); return l.map(q => sirk(q[0], q[1], r + 1.4, k)).join("") + l.map(q => sirk(q[0], q[1], r, mork(f, .1))).join("") + l.map(q => sirk(q[0] - r * .12, q[1] - r * .14, r * .78, f)).join("") + l.map(q => `<ellipse cx="${r1(q[0] - r * .3)}" cy="${r1(q[1] - r * .36)}" rx="${r1(r * .34)}" ry="${r1(r * .24)}" fill="#fff" opacity=".45" transform="rotate(-30 ${r1(q[0] - r * .3)} ${r1(q[1] - r * .36)})"/>`).join(""); };
bilde("fordoyelse", {
  navn: "Fordøyelsessystemet", b: 400, h: 392, bunn: "kropp",
  deler: {
    munn: ["munnen", [160, 63], [8, 44, "start"], "Her tygges maten i små biter."],
    spytt: ["spyttkjertler", [183, 83], [8, 98, "start"], "Lager spytt, som gjør maten myk og begynner å bryte ned stivelse."],
    spiseror: ["spiserøret", [207, 134], [392, 112, "end"], "Skyver maten ned til magesekken med muskler."],
    lever: ["leveren", [160, 192], [8, 182, "start"], "Kroppens kjemifabrikk. Den lager galle, lagrer sukker og uskadeliggjør giftstoffer."],
    galle: ["galleblæren", [170, 222], [8, 218, "start"], "Lagrer galle, som deler fettet i små dråper."],
    magesekk: ["magesekken", [246, 200], [392, 172, "end"], "Knar maten sammen med magesaft. Syren dreper bakterier."],
    bukspytt: ["bukspytt-\nkjertelen", [241, 233], [392, 214, "end"], "Lager enzymer som bryter ned maten, og hormonene insulin og glukagon."],
    tolvfinger: ["tolvfinger-\ntarmen", [181, 243], [8, 254, "start"], "Den første delen av tynntarmen. Her kommer galle og bukspytt til maten."],
    tynntarm: ["tynntarmen", [212, 312], [392, 304, "end"], "Mange meter lang, tett foldet. Her går næringen over i blodet."],
    tykktarm: ["tykktarmen", [262, 274], [392, 264, "end"], "Suger opp vann. Her bor milliarder av bakterier."],
    blindtarm: ["blindtarmen", [142, 336], [8, 316, "start"], "Den første delen av tykktarmen, med et lite vedheng som kan bli betent."],
    endetarm: ["endetarmen", [200, 362], [392, 352, "end"], "Lagrer avføringen til du går på do."]
  },
  tegn: h => {
    const T = "#ecaa94", S = "#f2b7a2", vei = "M160 64Q184 68 198 84Q206 100 206 130V164Q214 178 240 190Q256 214 232 232Q210 238 196 230Q174 232 180 252Q196 262 220 252";
    const tynn = K([[222, 254], [232, 264], [218, 274], [196, 270], [172, 276], [164, 286], [178, 292], [204, 286], [230, 284], [240, 292], [232, 301], [206, 299], [180, 304], [164, 308], [168, 317], [190, 317], [214, 313], [236, 312], [240, 322], [226, 329], [200, 329], [174, 330], [160, 332]], false);
    const hode = K([[206, 6], [178, 8], [160, 24], [156, 40], [148, 52, 0], [153, 57], [152, 62], [158, 66], [154, 72], [157, 82], [168, 88], [182, 90], [188, 100], [186, 116], [232, 116], [234, 96], [246, 74], [252, 46], [242, 20]]), kropp = K([[186, 104, 1], [182, 118], [150, 128], [112, 140], [94, 162], [84, 204], [76, 262], [70, 330], [68, 400], [104, 404, 1], [108, 330], [118, 250], [124, 200, 1], [128, 250], [130, 280], [122, 322], [114, 372], [112, 404, 1], [288, 404, 1], [286, 372], [278, 322], [270, 280], [272, 250], [276, 200, 1], [282, 250], [292, 330], [296, 404, 1], [332, 400], [330, 330], [324, 262], [316, 204], [306, 162], [288, 140], [250, 128], [236, 118], [232, 104, 1]]), hud = h.lin(["#fbdcc2", "#f3c3a0"]);
    return h.pynt(fyll(kropp + hode, "#fbdcc2", "#d8a07c", 3.6) + fyll(kropp + hode, hud) + `<path d="M172 38Q178 34 183 38" stroke="#8a5a3c" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M171 45Q176 41 182 45Q176 49 171 45Z" fill="#fff" stroke="#8a5a3c" stroke-width="1.2"/><circle cx="175" cy="45" r="2.2" fill="#4c3322"/><path d="M216 44Q228 38 228 52Q226 62 219 62Q214 58 217 52" fill="#f0b793" stroke="#c98f68" stroke-width="1.6"/><path d="M203 4C184 3 168 12 162 27C178 29 196 25 208 22C216 30 215 40 219 45C228 40 232 52 226 60C229 72 232 82 236 92C250 78 257 58 253 38C247 14 226 4 203 4Z" fill="${h.lin(["#855535", "#5d3820"])}" stroke="#4d2f1b" stroke-width="1.4"/><path d="M182 14Q206 8 226 20Q242 32 243 54M196 20Q218 18 230 36" fill="none" stroke="#a87550" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>`) +
      h.d("munn", fyll("M153 60Q176 52 194 60Q200 74 198 82Q184 78 172 74L153 66Z", "#a93f45", "#7d2a30", 1.3) + fyll("M160 67Q172 60 188 66Q196 74 197 82Q182 78 172 74Z", h.lin(["#f0948c", "#d9676a"]), "#a93f45", 1.1) + `<path d="M156 58.5h5v4h-5ZM157 65h4.6v3.6h-4Z" fill="#fff" stroke="#cbbfae" stroke-width=".8"/>`) +
      h.d("spytt", fyll("M194 84Q186 88 178 82Q184 76 192 78Z", "#f6cf63", "#b98a2c", 1.3) + fyll("M206 58Q214 62 212 74Q206 80 201 72Q202 62 206 58Z", "#f6cf63", "#b98a2c", 1.3) + fyll("M170 80Q176 76 182 80Q178 85 171 84Z", "#f6cf63", "#b98a2c", 1.2)) +
      h.d("spiseror", ror("M198 80Q207 96 207 120V166Q209 176 222 180", 9, "#e79a87", { ende: "butt" })) +
      h.d("tolvfinger", ror("M202 230Q180 224 178 240Q178 256 200 258Q214 258 224 254", 11, S)) +
      h.d("bukspytt", fyll(K([[184, 246], [190, 236], [208, 234], [228, 228], [250, 224], [264, 218], [268, 224], [256, 234], [236, 242], [212, 248], [194, 252]]), h.lin(["#ffe08d", "#e9b64c"]), "#b98a2c", 1.5) + alle(11, i => `<path d="M${192 + i * 6.4} ${r1(245 - i * 1.7)}q3 -4 6 -1" fill="none" stroke="#b98a2c" stroke-width="1.1" opacity=".7"/>`)) +
      h.d("magesekk", fyll(K([[216, 172], [224, 180], [234, 170], [252, 168], [266, 180], [268, 202], [258, 224], [236, 238], [212, 238], [200, 232], [200, 224], [214, 222], [226, 212], [224, 196], [214, 184], [204, 174]]), h.rad(["#f7b8a6", "#e58a78", "#c9655c"], { x: .55, y: .2, r: .85 }), "#9c423f", 1.8) + bane("M236 176Q254 176 258 194Q258 212 238 226M230 186Q242 192 240 206Q234 218 218 230", "#b7564f", 1.4, `opacity=".6"`) + bane("M244 174Q258 176 262 190", "#fff", 3.4, `opacity=".5"`)) +
      h.d("lever", fyll(K([[228, 170], [214, 166], [186, 162], [156, 164], [138, 178], [131, 204], [136, 222], [152, 220], [176, 212], [200, 200], [222, 188], [232, 178]]), h.rad(["#c26a55", "#9d4338", "#772c2b"], { x: .3, y: .2, r: .95 }), "#5e2022", 1.8) + bane("M194 164Q196 182 190 206", "#5e2022", 1.6, `opacity=".7"`) + bane("M146 178Q156 168 176 168", "#fff", 4, `opacity=".35"`)) +
      h.d("galle", fyll(K([[178, 208], [184, 214], [178, 226], [169, 231], [163, 225], [166, 215]]), h.rad(["#b9dc7a", "#6fa03c"]), "#446a21", 1.4) + bane("M182 212Q190 216 188 232", "#6fa03c", 2.6)) +
      h.d("tykktarm", bulet([[148, 326], [147, 300], [146, 272], [152, 262]], 10.5, T)) +
      h.d("blindtarm", ror("M146 344Q140 352 146 360", 4.4, T, { glans: 0 }) + bulet([[149, 337], [148, 330]], 10.8, T)) +
      h.d("tynntarm", bane(tynn, "#a4574c", 12.6) + bane(tynn, "#e7927f", 10.4) + bane(tynn, "#f4b7a5", 6, `transform="translate(-.6 -1.4)"`) + bane(tynn, "#fff", 1.6, `opacity=".55" transform="translate(-1 -3)"`)) +
      h.d("tykktarm", bulet([[152, 262], [172, 264], [200, 270], [228, 264], [250, 256], [260, 264], [261, 290], [260, 318], [254, 336], [236, 344], [218, 342], [206, 346]], 10.5, T)) +
      h.d("endetarm", ror("M205 347Q199 352 200 362V384", 15, T, { ende: "butt" }) + `<path d="M191 383Q200 379 209 383L207 390H193Z" fill="#c9756a" stroke="#8c3f3b" stroke-width="1.3"/>`) +
      h.pynt(h.anim ? alle(4, i => h.folg(vei, `<circle r="3.4" fill="#9ccc3c" stroke="#4f7a17" stroke-width="1.2"/>`, { v: 9, d: i * 2.25 })) : "");
  }
});
bilde("tarmtott", {
  navn: "En tarmtott i tynntarmen", b: 390, h: 350, bunn: "kropp",
  deler: {
    naering: ["næringsstoffer", [120, 74], [8, 24, "start"], "Sukker, aminosyrer og fett fra maten er små nok til å gå gjennom veggen."],
    overflate: ["mikrototter", [144, 121], [8, 126, "start"], "Bitte små hår på hver celle. De gjør overflaten enda større."],
    celle: ["ett lag med celler", [150, 190], [8, 176, "start"], "Veggen er tynn, så næringen har kort vei inn."],
    slim: ["slimcelle", [234, 110], [382, 78, "end"], "Lager slim som beskytter tarmen."],
    harror: ["hårrør", [215, 132], [382, 126, "end"], "Tar imot sukker og aminosyrer og fører dem til leveren."],
    lymfe: ["lymfeåre", [195, 210], [382, 176, "end"], "Tar imot det meste av fettet."],
    arterie: ["arterie", [330, 292], [382, 274, "end"], "Kommer med blod som er rikt på oksygen."],
    vene: ["vene", [330, 312], [382, 341, "end"], "Fører blod med mye næring videre til leveren."]
  },
  tegn: (h, o) => {
    const g = lever(h, o), form = (cx, w, t) => `M${cx - w - 14} 262Q${cx - w + 2} 250 ${cx - w} 220V${t + w}A${w} ${w} 0 0 1 ${cx + w} ${t + w}V220Q${cx + w - 2} 250 ${cx + w + 14} 262Z`;
    const cx = 195, w = 48, t = 62, side = 9, sm = [];
    // Cellene rundt tarmtotten: punkt og retning langs kanten
    for (let y = 251.5; y > t + w + 6; y -= 15.5) sm.push([cx - w, y, 180]); for (let a = 180; a <= 360; a += 18) sm.push([cx + w * cos(a * PI / 180), t + w + w * sin(a * PI / 180), a]); for (let y = t + w + 15.5; y < 254; y += 15.5) sm.push([cx + w, y, 0]);
    const cel = sm.map(([x, y, a], i) => { const gob = i === 2 || i === 11 || i === 19; return `<g transform="translate(${r1(x)} ${r1(y)})rotate(${r1(a)})">` + (gob ? h.d("slim", `<path d="M-19 -5L-1 -7.6V7.6L-19 5Z" fill="#cfe6b0" stroke="#7fa35a" stroke-width="1.2"/><ellipse cx="-6" rx="6" ry="5.4" fill="#f2fbe2" stroke="#7fa35a" stroke-width="1"/>`) : h.d("celle", `<path d="M-19 -5.6L0 -7.6V7.6L-19 5.6Z" fill="${i % 2 ? "#ffd3b8" : "#fdc9ab"}" stroke="#d08b6a" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="-12.5" rx="3.6" ry="2.8" fill="#b0647a"/>`) + h.d("overflate", alle(6, k => `<path d="M0 ${-6.4 + k * 2.56}h5.4" stroke="#c9774f" stroke-width="1.5" stroke-linecap="round"/>`))) + `</g>`; }).join("");
    const nab = x => fyll(form(x, 42, 88), h.lin(["#ffd9c2", "#f3ab8c"]), "#c98262", 1.8) + alle(9, i => alle(5, k => `<path d="M${x - 34 + i * 8.4} ${r1(106 + k * 28 + (i % 2) * 12 + Math.abs(i - 4) * 2.2)}q4 5 8 0" stroke="#d08b6a" stroke-width="1.1" fill="none" opacity=".6"/>`)) + bane(`M${x - 28} 128Q${x - 26} 106 ${x - 8} 98`, "#fff", 5, `opacity=".5"`);
    const red = "M400 292H232Q214 290 214 262V150Q212 118 195 112", blue = "M195 112Q178 118 176 150V262Q176 312 210 312H400", mol = [["#f7a823", 5, 0], ["#5cb548", 5, 1], ["#ffe45c", 6, 2]];
    const m = k => k === 0 ? `<path d="M0 -5.6L5 -2.8V2.8L0 5.6L-5 2.8V-2.8Z" fill="#ffffff" stroke="#8c94b5" stroke-width="1.6"/>` : k === 1 ? `<rect x="-4.6" y="-4.6" width="9.2" height="9.2" rx="2" fill="#6cc04a" stroke="#3c7a22" stroke-width="1.5"/>` : `<circle r="5.2" fill="#ffd84a" stroke="#b98a14" stroke-width="1.5"/>`;
    return h.pynt(nab(84) + nab(306)) + h.pynt(`<rect y="252" width="390" height="98" fill="${h.lin(["#f7c0a6", "#e79a86"])}"/><path d="M0 254Q30 262 48 252M126 252Q140 264 150 254M240 254Q250 264 264 252M348 252Q366 262 390 254" stroke="#c98262" stroke-width="2" fill="none"/><path d="M0 332Q100 322 195 332T390 332V350H0Z" fill="#c9655c"/><path d="M0 338Q100 328 195 338T390 338M0 345Q100 336 195 345T390 345" stroke="#e79a86" stroke-width="1.4" fill="none"/>`) +
      h.pynt(fyll(form(cx, w, t), h.lin(["#ffe9dc", "#fbd0bb"]), "#d08b6a", 1.4)) + cel +
      h.d("lymfe", `<path d="M186 324V150Q186 138 195 138Q204 138 204 150V324Z" fill="${h.lin([["#d9e59a"], ["#fbffdf", .4], ["#c3d27a"]], 0)}" stroke="#8b9a45" stroke-width="1.6"/>`) +
      h.d("arterie", ror("M400 292H232Q216 290 216 268", 13, ROD, { ende: "butt" })) + h.d("vene", ror("M174 266Q174 312 210 312H400", 14, "#6c76cc", { ende: "butt" })) +
      h.d("harror", `<path d="M174 270V146Q174 110 195 108Q216 110 216 146V270" fill="none" stroke="#7a3348" stroke-width="7.6"/><path d="M174 270V146Q174 110 195 108Q216 110 216 146V270" fill="none" stroke="${h.lin([["#6c76cc"], ["#6c76cc", .2], ["#b0578c", .5], [ROD, .8]], 0)}" stroke-width="5.2"/>` + [150, 176, 202, 228].map((y, i) => `<path d="M174 ${y}Q180 ${y - 8} 186 ${y - 2}M216 ${y + 8}Q210 ${y} 204 ${y + 6}" fill="none" stroke="${i % 2 ? "#8a5aa8" : "#9d5a9c"}" stroke-width="3.4" stroke-linecap="round"/>`).join("")) +
      h.d("naering", [[120, 74, 0], [140, 52, 1], [108, 100, 2], [262, 52, 0], [286, 66, 2], [128, 30, 0], [172, 34, 2], [214, 26, 1], [246, 88, 1], [240, 28, 2], [196, 44, 0]].map(([x, y, k], i) => flytt(x, y, `<g class="b-flyt" style="--v:${2.4 + i % 3 * .5}s;--ax:${i % 2 ? 4 : -3}px;--ay:5px">${m(k)}</g>`)).join("")) +
      h.pynt(pil([[128, 142], [168, 150]], "#3c7a22", 4.4) + pil([[264, 142], [210, 158]], "#b98a14", 4.4)) +
      (g ? alle(3, i => h.folg("M120 156L176 160V262Q176 312 210 312H398", m(i % 2), { v: 8, d: i * 2.7 })) + alle(2, i => h.folg("M270 160L200 170V322", m(2), { v: 6, d: i * 3 })) : h.pynt(flytt(176, 188, m(0)) + flytt(176, 236, m(1)) + flytt(195, 184, m(2)) + flytt(195, 246, m(2)) + flytt(262, 312, m(0)) + flytt(296, 312, m(1))));
  }
});
bilde("nyre", {
  navn: "En nyre i snitt", b: 390, h: 340, bunn: "kropp",
  deler: {
    bark: ["nyrebarken", [122, 62], [8, 24, "start"], "Det ytterste laget. Her renses blodet i nesten en million små filtre."],
    marg: ["nyremargen", [112, 172], [8, 332, "start"], "Det indre laget. Pyramidene fører urinen innover og henter tilbake vann."],
    kalk: ["nyrekalk", [168, 168], [8, 306, "start"], "Små begre som samler opp urinen fra pyramidene."],
    bekken: ["nyrebekkenet", [240, 182], [382, 226, "end"], "Samler urinen og leder den til urinlederen."],
    arterie: ["nyrearterien", [320, 116], [382, 92, "end"], "Fører blod som skal renses, inn i nyren."],
    vene: ["nyrevenen", [320, 150], [382, 178, "end"], "Fører det rensede blodet ut igjen."],
    urinleder: ["urinlederen", [283, 278], [382, 292, "end"], "Et tynt rør som fører urinen ned til urinblæren."],
    kapsel: ["nyrekapselen", [222, 47], [250, 24, "start"], "En tynn, sterk hinne som beskytter nyren."]
  },
  tegn: (h, o) => {
    const ut = K([[152, 28], [200, 33], [236, 64], [248, 104], [236, 134], [222, 156], [222, 180], [236, 200], [248, 230], [236, 270], [198, 302], [150, 306], [102, 280], [76, 230], [68, 167], [76, 104], [104, 54]]), hx = 208, hy = 168, P = (a, r) => [hx + r * cos(a * PI / 180), hy + r * sin(a * PI / 180)], g = lever(h, o);
    const pyr = [[78, .84], [106, 1], [135, 1], [163, 1], [197, 1], [225, 1], [254, 1], [282, .84]], stamme = (a, r0, r1_, w) => { const q = P(a, r0), z = P(a, r1_); return [q, z]; };
    const pyramide = ([a, k]) => { const t = P(a, 56 * k + 4), b1 = P(a - 12, 98 * k), b2 = P(a - 9, 108 * k), m = P(a, 112 * k), b3 = P(a + 9, 108 * k), b4 = P(a + 12, 98 * k), tt = P(a - 3, 62 * k), t2 = P(a + 3, 62 * k); return fyll(K([t, tt, b1, b2, m, b3, b4, t2]), h.rad(["#b4504d", "#8f3338"], { x: .5, y: .5, r: .7 }), "#6e2329", 1.4) + alle(5, i => { const v = a - 8 + i * 4, c = P(v, 104 * k), d = P(a - 2 + i, 66 * k); return `<path d="M${r1(c[0])} ${r1(c[1])}L${r1(d[0])} ${r1(d[1])}" stroke="#e08a7c" stroke-width="1.2" opacity=".6"/>`; }); };
    const aarer = (f, w, dv) => [92, 120.5, 149, 180, 211, 239.5, 268].map(a => { const p0 = P(a + dv, 24), p1 = P(a + dv, 70), p2 = P(a + dv, 104), k = a < 100 || a > 260 ? .9 : 1, q = P(a + dv * 1.4, 112 * k), l = P(a - 9, 116 * k), rr = P(a + 9, 116 * k); return bane(`M${p0.map(r1).join(" ")}Q${p1.map(r1).join(" ")} ${P(a + dv, 104 * k).map(r1).join(" ")}M${l.map(r1).join(" ")}Q${P(a, 119 * k).map(r1).join(" ")} ${rr.map(r1).join(" ")}`, f, w); }).join("");
    const gul = "#ffe08a", kant = "#c08f2e", kalker = pyr.map(([a, k]) => { const t = P(a, 58 * k), i = P(a, 26), l = P(a - 11, 68 * k), rr = P(a + 11, 68 * k); return [`M${i.map(r1).join(" ")}L${t.map(r1).join(" ")}`, `M${l.map(r1).join(" ")}Q${t.map(r1).join(" ")} ${rr.map(r1).join(" ")}`]; });
    const bekken = "M198 140Q226 148 244 154Q272 164 280 194Q287 236 285 346H269Q269 240 257 212Q242 198 222 188Q210 192 198 194Z", bkant = "M198 140Q226 148 244 154Q272 164 280 194Q287 236 285 346M269 346Q269 240 257 212Q242 198 222 188Q210 192 198 194";
    return h.pynt(skygge(168, 326, 96, 8) + fyll(ut, "#7d2f2f", "#5e2022", 2, `transform="translate(-7 6)"`)) +
      h.d("kapsel", fyll(ut, "#f2c4ae", "#8a3a3a", 2.4)) + h.d("bark", h.klipp(`<path d="${ut}"/>`, fyll(ut, h.rad(["#e08a78", "#cc6a60", "#b14f4c"], { x: .3, y: .25, r: .9 }), "#f2c4ae", 7) + alle(150, i => { const a = 62 + h.r.tall() * 236, q = 116 + h.r.tall() * 20, [x, y] = P(a, q); return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(1.2 + h.r.tall() * 1.2)}" fill="${i % 3 ? "#9c3c3c" : "#f3b3a4"}" opacity=".7"/>`; }))) +
      h.d("marg", pyr.map(pyramide).join("")) + h.d("arterie", aarer("#e0392f", 2.8, -2)) + h.d("vene", aarer("#5a63b8", 2.8, 2.4)) +
      h.d("kalk", kalker.map(k => bane(k[0], kant, 14.6) + bane(k[1], kant, 9.6)).join("") + kalker.map(k => bane(k[0], gul, 11.6) + bane(k[1], gul, 6.6)).join("")) +
      h.d("arterie", ror("M392 112Q330 112 292 122Q258 132 226 158", 14, ROD, { ende: "butt" }) + ende(384, 112, 14, 92, ROD)) + h.d("vene", ror("M392 148Q330 140 290 150Q258 158 226 172", 16, "#6c76cc", { ende: "butt" }) + ende(384, 147.4, 16, 96, "#6c76cc")) +
      h.d("bekken", h.klipp(`<rect width="390" height="232"/>`, fyll(bekken, h.lin([["#fff0b8"], [gul, .5], ["#efc455"]], 0)) + bane(bkant, kant, 2.2))) + h.d("urinleder", h.klipp(`<rect y="230" width="390" height="110"/>`, fyll(bekken, h.lin([["#fff0b8"], [gul, .5], ["#efc455"]], 0)) + bane(bkant, kant, 2.2) + bane("M274 226V344", "#fff", 2.6, `opacity=".6"`))) + h.pynt(bane("M206 152Q240 160 256 178", "#fff", 4, `opacity=".6"`)) +
      h.pynt(pil([[362, 113], [330, 114]], "#fff", 3.6, { halo: null }) + pil([[318, 146], [350, 143]], "#fff", 3.6, { halo: null }) + pil([[276, 286], [277, 312]], "#a8741a", 3.6, { halo: null }) + (g ? alle(3, i => h.folg("M176 168L230 172Q268 184 276 240V340", `<circle r="3" fill="#f0b429" stroke="#a8741a" stroke-width="1"/>`, { v: 6, d: i * 2 })) : ""));
  }
});
bilde("nefron", {
  navn: "Et nefron: nyrens lille filter", b: 400, h: 372, bunn: "kropp",
  deler: {
    glomerulus: ["glomerulus", [84, 96], [8, 24, "start"], "Et nøste av hårrør. Trykket presser vann og små stoffer ut av blodet."],
    kapsel: ["Bowmans\nkapsel", [119, 104], [146, 24, "start"], "Et beger som samler opp væsken fra blodet."],
    proksimal: ["proksimale\ntubulus", [156, 115], [218, 60, "start"], "Her hentes det meste av vannet, all glukosen og mye salt tilbake til blodet."],
    henle: ["Henles\nsløyfe", [152, 300], [84, 318, "end"], "Lager en salt nyremarg, så kroppen kan spare på vann."],
    distal: ["distale\ntubulus", [247, 162], [392, 112, "end"], "Finjusterer salter og surhet."],
    samleror: ["samlerør", [324, 262], [392, 324, "end"], "Hormonet ADH bestemmer hvor mye vann som hentes tilbake her."],
    harror: ["hårrør", [205, 262], [250, 356, "middle"], "Tar vann, glukose og salter tilbake til blodet."],
    inn: ["blod inn", [30, 84], [8, 128, "start"], "En liten arterie med blod som skal renses."]
  },
  tegn: (h, o) => {
    const g = lever(h, o), prox = K([[122, 100], [142, 96], [156, 78], [178, 80], [186, 98], [172, 112], [152, 116], [144, 130], [156, 144], [176, 138], [190, 126], [202, 138], [196, 156], [172, 166], [158, 184], [154, 210]], false), henle = "M154 210V300Q154 330 176 330Q198 330 198 300V206", dist = K([[198, 206], [200, 186], [214, 174], [230, 180], [246, 172], [246, 154], [232, 146], [234, 130], [252, 126], [270, 134], [286, 124], [304, 132], [322, 146]], false);
    const R0 = (d, w, f, k) => bane(d, k, w + 3) + bane(d, f, w) + bane(d, lysere(f, .45), w * .42, `transform="translate(-1.5 -1.6)"`);
    const net = "M112 62Q132 48 160 58Q206 60 214 104Q214 140 178 156Q142 168 138 200V306Q140 346 176 346Q214 346 214 306V214Q220 194 262 192Q300 184 300 210V372";
    return h.pynt(`<path d="M0 176Q100 168 200 178T400 174V372H0Z" fill="#eeb3a2" opacity=".55"/><path d="M0 176Q100 168 200 178T400 174" fill="none" stroke="#c98262" stroke-width="1.6" stroke-dasharray="6 6"/><text x="10" y="196" font-size="13" font-weight="700" fill="#8a5340">marg</text><text x="10" y="168" font-size="13" font-weight="700" fill="#8a5340">bark</text>`) +
      h.d("harror", bane(net, "#7a3348", 7.4) + bane(net, h.lin([[ROD], [ROD, .2], ["#b0578c", .55], ["#6c76cc"]], 60), 5) + bane("M138 236H214M138 270H214M160 58Q170 90 214 104M178 156Q190 170 214 214M262 192Q290 170 290 140Q270 108 238 112Q214 116 214 104", "#7a3348", 5) + bane("M138 236H214M138 270H214M160 58Q170 90 214 104M178 156Q190 170 214 214M262 192Q290 170 290 140Q270 108 238 112Q214 116 214 104", "#b8608e", 3)) +
      h.d("samleror", R0("M326 60V372", 20, "#ffd77a", "#b98a2c") + R0("M322 146L326 160M352 96L326 112M352 200L326 214", 10, "#ffd77a", "#b98a2c") + bane("M326 58V372", "#ffd77a", 17) + bane("M322 60V372", "#ffefbd", 6)) +
      h.d("distal", R0(dist, 12, "#c9b3e6", "#7a5fa8")) + h.d("henle", R0("M154 205V300Q154 330 176 330Q198 330 198 300V206", 10, "#9fd0c4", "#4b8d7f")) + h.d("proksimal", R0(prox, 14, "#ffc59b", "#c47c46")) +
      h.d("kapsel", `<path d="M124 92A44 44 0 1 0 122 114L132 112V94Z" fill="#ffe0c2" stroke="#c47c46" stroke-width="2"/><path d="M116 96A34 34 0 1 0 114 110Z" fill="#fff6e6" stroke="#c47c46" stroke-width="1.2"/>`) +
      h.d("inn", ror("M-6 76Q30 78 56 92", 13, ROD, { ende: "butt" })) + h.d("harror", ror("M66 74Q84 44 114 62", 9, "#d2475a", { ende: "butt" })) +
      h.d("glomerulus", (() => { const d = K([[56, 92], [64, 78], [78, 74], [84, 84], [74, 92], [62, 104], [68, 118], [82, 120], [84, 108], [92, 98], [102, 104], [100, 118], [90, 124], [102, 90], [96, 76], [84, 72], [72, 82], [80, 100], [72, 110], [66, 90], [70, 76]], false); return bane(d, "#8f1f2c", 10) + bane(d, "#e0544b", 7.4) + bane(d, "#f7a79a", 2.4, `transform="translate(-1.2 -1.4)"`); })()) +
      h.pynt(pil([[4, 76], [32, 80]], "#fff", 3.4, { halo: null }) + pil([[106, 112], [122, 128]], "#c47c46", 4.4) + pil([[158, 226], [138, 226]], "#3d7fc4", 4.4) + pil([[322, 290], [303, 290]], "#3d7fc4", 4.4) + pil([[176, 96], [204, 88]], "#3d7fc4", 4.4) + pil([[326, 330], [326, 358]], "#a8741a", 4.4) +
        (g ? alle(5, i => h.folg(`M96 104Q112 104 122 100${prox.slice(prox.indexOf("C"))}V300Q154 330 176 330Q198 330 198 300V206${dist.slice(dist.indexOf("C"))}Q326 160 326 200V372`, `<circle r="3" fill="#f0b429" stroke="#a8741a" stroke-width="1"/>`, { v: 14, d: i * 2.8 })) : ""));
  }
});
bilde("urinveier", {
  navn: "Nyrene og urinveiene", b: 390, h: 376, bunn: "kropp",
  deler: {
    nyre: ["nyre", [130, 112], [30, 90, "start"], "Renser blodet og lager urin. Vi har to."],
    binyre: ["binyre", [240, 58], [382, 38, "end"], "En kjertel oppå nyren. Den lager blant annet adrenalin."],
    aorta: ["hovedpulsåren", [205, 164], [382, 176, "end"], "Fører blod til nyrene."],
    hulvene: ["nedre hulvene", [181, 146], [8, 158, "start"], "Fører renset blod tilbake til hjertet."],
    urinleder: ["urinleder", [239, 226], [382, 230, "end"], "Et tynt rør med muskler som presser urinen nedover."],
    blaere: ["urinblæren", [178, 296], [8, 276, "start"], "En strekkbar pose av muskler. Den rommer omtrent en halv liter."],
    urin: ["urin", [204, 312], [382, 292, "end"], "Vann, salter og avfallsstoffet urinstoff."],
    urinror: ["urinrøret", [195, 356], [382, 356, "end"], "Fører urinen ut av kroppen."]
  },
  tegn: (h, o) => {
    const g = lever(h, o), nyre = K([[0, -44], [20, -38], [29, -16], [26, 10], [16, 34], [0, 44], [-14, 34], [-14, 16], [-8, 2], [-13, -14], [-14, -34]]), gul = "#ffe08a", kant = "#c08f2e";
    const n = (x, y, s) => `<g transform="translate(${x} ${y})scale(${s} 1)">${fyll(nyre, h.rad(["#dc8372", "#b4504a", "#8c3235"], { x: s > 0 ? .4 : .6, y: .22, r: .85 }), "#6e2329", 1.8)}<path d="M${s > 0 ? 6 : 20} -${s > 0 ? 34 : 28}Q${s > 0 ? 18 : 25} -${s > 0 ? 28 : 12} ${s > 0 ? 20 : 23} ${s > 0 ? -12 : 2}" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" opacity=".4"/></g>`;
    const kropp = K([[96, -20], [92, 40], [100, 110], [104, 150], [96, 196], [82, 240], [78, 290], [84, 390], [180, 390, 1], [195, 356], [210, 390, 1], [306, 390], [312, 290], [308, 240], [294, 196], [286, 150], [290, 110], [298, 40], [294, -20]]);
    const ul = s => `M${195 + s * 46} ${s > 0 ? 112 : 122}Q${195 + s * 30} 124 ${195 + s * 34} 160Q${195 + s * 52} 214 ${195 + s * 46} 252Q${195 + s * 42} 280 ${195 + s * 22} 300`;
    return h.pynt(fyll(kropp, h.lin(["#fbe0ca", "#f5cdb0"]), "#dca986", 1.8) + bane("M180 176Q195 184 210 176", "#dca986", 0)) +
      // Bekkenet svakt i bakgrunnen
      h.pynt(`<g opacity=".5">${speil(195, fyll(K([[190, 262], [166, 250], [138, 228], [112, 226], [98, 246], [106, 276], [128, 296], [140, 318], [158, 336], [176, 330], [188, 338], [190, 322], [174, 312], [170, 290], [184, 280]]), "#f7ecd4", "#cdb485", 1.6))}</g>`) +
      h.d("hulvene", ror("M181 -10V232Q178 246 164 262L150 280", 17, "#6c76cc", { ende: "butt" }) + ror("M181 232Q190 250 214 264L236 280", 11, "#6c76cc", { ende: "butt" }) + ror("M176 120L146 124M184 108L240 106", 9, "#6c76cc", { ende: "butt" })) +
      h.d("aorta", ror("M205 230Q198 246 172 258L158 268", 11, ROD, { ende: "butt" }) + ror("M208 122Q170 120 146 114", 6.5, ROD, { ende: "butt" }) + ror("M206 98L240 96", 6.5, ROD, { ende: "butt" }) + ror("M206 -10V228Q212 246 228 258L246 274", 15, ROD, { ende: "butt" })) + h.d("hulvene", ror("M181 -10V230", 17, "#6c76cc", { ende: "butt" })) +
      h.d("binyre", speil(195, "") + fyll("M224 66Q226 48 242 46Q262 52 266 66Q246 58 224 66Z", h.lin(["#ffdf8c", "#e5ae45"]), "#a97c26", 1.5) + fyll("M168 76Q166 58 150 56Q130 62 126 76Q146 68 168 76Z", h.lin(["#ffdf8c", "#e5ae45"]), "#a97c26", 1.5)) +
      h.d("urinleder", ["1", "-1"].map(s => bane(ul(+s), kant, 8.4) + bane(ul(+s), gul, 5.8) + bane(ul(+s), "#fff6cf", 1.8, `transform="translate(-1 -.6)"`)).join("")) + h.d("nyre", n(252, 102, 1) + n(138, 112, -1)) +
      h.d("urinror", bane("M195 326V376", kant, 12) + bane("M195 326V376", gul, 8.4)) +
      h.d("blaere", fyll(K([[195, 258], [222, 262], [244, 282], [246, 306], [226, 328], [206, 338], [195, 344], [184, 338], [164, 328], [144, 306], [146, 282], [168, 262]]), h.lin(["#f0a392", "#cf6f64"]), "#8f3f3c", 2)) + h.pynt(fyll(K([[195, 268], [218, 272], [235, 286], [236, 304], [219, 320], [202, 329], [195, 334], [188, 329], [171, 320], [154, 304], [155, 286], [172, 272]]), "#fbe3d6", "#b4605a", 1.3)) +
      h.d("urin", fyll("M154 292Q174 298 195 293T236 292Q239 304 219 320Q204 326 200 334H190Q186 326 171 320Q151 304 154 292Z", h.lin(["#ffe894", "#f0bf46"]), "#c08f2e", 1.2) + bane("M164 302Q170 312 180 317", "#fff", 3, `opacity=".6"`)) + h.pynt(`<path d="M165 308l9 4M225 308l-9 4" stroke="${kant}" stroke-width="5" stroke-linecap="round"/>`) +
      h.pynt(g ? [1, -1].map(s => alle(2, i => h.folg(ul(s), `<circle r="3" fill="#f0b429" stroke="#a8741a" stroke-width="1"/>`, { v: 5, d: i * 2.5 + (s > 0 ? .8 : 0) }))).join("") : "");
  }
});
/* ---------- Hud, tann og sansene ---------- */
bilde("hud", {
  navn: "Huden i snitt", b: 400, h: 356, bunn: "kropp",
  deler: {
    haar: ["hår", [98, 40], [118, 22, "start"], "Holder på varmen og kjenner når noe kommer nær huden."],
    pore: ["pore", [233, 98], [262, 22, "start"], "Åpningen der svetten kommer ut."],
    overhud: ["overhuden", [30, 112], [8, 60, "start"], "Det ytterste laget. Øverst ligger døde celler som beskytter og faller av."],
    laerhud: ["lærhuden", [36, 196], [8, 190, "start"], "Et seigt og elastisk lag med årer, nerver og kjertler."],
    underhud: ["underhuden", [40, 312], [8, 350, "start"], "Fettlaget. Det holder på varmen og demper støt."],
    talg: ["talgkjertel", [124, 158], [134, 122, "start"], "Lager talg, et fett som holder hår og hud myke."],
    muskel: ["hårmuskel", [70, 178], [8, 148, "start"], "Reiser håret når du fryser. Da får du gåsehud."],
    svette: ["svettekjertel", [214, 246], [168, 350, "middle"], "Lager svette. Når svetten fordamper, blir huden kjølt ned."],
    blodaare: ["blodårer", [300, 290], [392, 322, "end"], "Gir huden næring og oksygen, og hjelper til å holde riktig temperatur."],
    folelegeme: ["følelegeme", [302, 131], [392, 60, "end"], "En sansecelle som kjenner lett berøring."],
    trykk: ["trykklegeme", [352, 234], [392, 196, "end"], "Kjenner hardt trykk og vibrasjoner."]
  },
  tegn: h => {
    const topp = x => 104 + 5 * sin(x / 15) + 2 * sin(x / 6.3), x0 = 18, x1 = 382, kant = fra(74, i => [x0 + i * (x1 - x0) / 73, 0]).map(([x]) => [x, topp(x)]);
    const pap = x => 128 + 9 * sin(x / 8.6), papl = fra(100, i => x0 + i * (x1 - x0) / 99).map(x => `L${r1(x)} ${r1(pap(x))}`).join("");
    const celler = alle(3, r => alle(28, i => { const x = x0 + 8 + i * 13.2 + r % 2 * 6, y = topp(x) + 6 + r * 6.6; return x > x1 - 6 ? "" : `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r ? 5.4 : 6.6}" ry="${r ? 2.6 : 1.5}" fill="${r ? "#f7c4a2" : "#fbe2cd"}" stroke="#d2946b" stroke-width=".9"/>${r ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="1.1" fill="#a4603f"/>` : ""}`; }));
    const fett = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 17; i++) fett.push([30 + i * 22 + (r % 2) * 11 + (h.r.tall() - .5) * 6, 288 + r * 15 + (h.r.tall() - .5) * 4, 10 + h.r.tall() * 2.5]);
    const side = `V328Q${x0} 334 ${x0 + 6} 334H${x1 - 6}Q${x1} 334 ${x1} 328V`, blokk = `M${x0} ${r1(topp(x0))}${side}${r1(topp(x1))}${[...kant].reverse().map(p => `L${r1(p[0])} ${r1(p[1])}`).join("")}Z`, loop = (x, f) => `M${x - 5} 176V${r1(pap(x) + 18)}Q${x} ${r1(pap(x) + 4)} ${x + 5} ${r1(pap(x) + 18)}V176`;
    const topper = [45, 153, 207, 261, 369].map(x => { let b = x; for (let k = x - 14; k < x + 14; k++) if (pap(k) < pap(b)) b = k; return b; });
    const svett = K([[214, 236], [226, 244], [220, 256], [204, 254], [200, 242], [212, 236], [224, 250], [212, 262], [198, 254], [206, 240], [218, 240], [222, 228], [226, 210], [230, 196], [224, 184], [232, 172], [226, 160], [234, 148], [230, 136], [234, 124], [230, 112], [233, 100]], false);
    return h.pynt(skygge(200, 342, 176, 7)) +
      h.d("overhud", `<path d="M${x0} ${r1(topp(x0))}L${x0 + 26} 62Q200 54 ${x1 - 8} 62L${x1} ${r1(topp(x1))}${[...kant].reverse().map(p => `L${r1(p[0])} ${r1(p[1])}`).join("")}Z" fill="${h.lin(["#fbd7ba", "#f3b993"])}" stroke="#c98f68" stroke-width="1.6" stroke-linejoin="round"/>${alle(7, r => `<path d="M${50 + r * 48} 66q${8} 12 ${-4} 24" fill="none" stroke="#dba37d" stroke-width="1.3" opacity=".7"/>`)}`) +
      h.klipp(`<path d="${blokk}"/>`, h.d("laerhud", `<rect x="${x0}" y="100" width="${x1 - x0}" height="180" fill="${h.lin(["#f7b7a3", "#ef9f8e", "#e98f80"])}"/>` + alle(46, i => { const x = x0 + h.r.tall() * 364, y = 150 + h.r.tall() * 116; return `<path d="M${r1(x)} ${r1(y)}q${r1(8 + h.r.tall() * 8)} ${r1(-6 + h.r.tall() * 12)} ${r1(20 + h.r.tall() * 10)} ${r1(h.r.tall() * 6)}" stroke="${i % 3 ? "#fbd3c6" : "#d97f72"}" stroke-width="1.3" fill="none" opacity=".6"/>`; })) +
        h.d("underhud", `<path d="M${x0} 274Q70 266 120 276T230 274T330 272T${x1} 276V336H${x0}Z" fill="#f2c25c"/>` + fett.map(([x, y, r]) => sirk(x, y, r, h.r.tall() > .5 ? "#ffe08e" : "#ffd878", "#d9a13c", 1.1) + `<circle cx="${r1(x - r * .35)}" cy="${r1(y - r * .35)}" r="${r1(r * .26)}" fill="#fff" opacity=".7"/>`).join("")) +
        h.d("overhud", `<path d="M${x0} 90V${r1(pap(x0))}${papl}V90Z" fill="${h.lin([["#fbdfc8"], ["#f6bf9b", .5], ["#d98f6b"]])}" stroke="#b9704d" stroke-width="1.5"/>`)) +
      h.d("overhud", h.klipp(`<path d="M${x0} ${r1(topp(x0))}${kant.map(p => `L${r1(p[0])} ${r1(p[1])}`).join("")}V170H${x0}Z"/>`, celler)) +
      // Blodårer: arterie og vene nederst, hårrør opp i toppene
      h.klipp(`<path d="${blokk}"/>`, h.d("blodaare", bane("M18 268Q90 258 150 268T270 268T382 262", "#7a2030", 9.6) + bane("M18 268Q90 258 150 268T270 268T382 262", ROD, 7) + bane("M18 282Q90 274 150 284T280 288T382 280", "#30386f", 9.6) + bane("M18 282Q90 274 150 284T280 288T382 280", "#6c76cc", 7) + topper.map(x => bane(`M${x - 5} 268V176M${x + 5} 282V176`, "#8a4a66", 4.2) + bane(`M${x - 5} 268V176`, ROD, 2.6) + bane(`M${x + 5} 282V176`, "#6c76cc", 2.6) + bane(loop(x), "#8a4a66", 4.2) + bane(loop(x), h.lin([[ROD, .2], ["#6c76cc", .8]], 0), 2.6)).join(""))) +
      // Nerve med følelegeme og trykklegeme
      h.d("trykk", bane("M382 300Q340 306 326 290Q318 270 330 254", "#a9761f", 5) + bane("M382 300Q340 306 326 290Q318 270 330 254", NERVE, 3.2) + `<g transform="rotate(38 346 238)">${[17, 13.4, 9.8, 6.2].map((r, i) => oval(346, 238, r, r * .72, ["#fbe7c4", "#f7d9a4", "#f3cb86", "#e9b45c"][i], "#b98a3c", 1.1)).join("")}${bane("M330 238H350", "#8c5f17", 2)}</g>`) +
      h.d("folelegeme", bane("M326 290Q306 250 304 200V148", "#a9761f", 4.6) + bane("M326 290Q306 250 304 200V148", NERVE, 2.8) + oval(303, 137, 8, 13, h.rad(["#fff0cf", "#edbd62"]), "#a9761f", 1.4) + bane("M297 130Q303 134 309 130M296 137Q303 141 310 137M297 144Q303 147 309 143", "#a9761f", 1.2)) +
      // Hår, hårsekk, talgkjertel og muskel
      h.d("muskel", fyll(K([[34, 146], [44, 146], [62, 166], [82, 200], [88, 222], [80, 220], [66, 196], [46, 168]]), h.lin(["#e27468", "#b8453f"]), "#8c2f30", 1.4) + bane("M42 152Q62 176 82 214", "#f6b4a8", 1.2)) +
      h.d("haar", fyll(K([[88, 104], [84, 160], [80, 220], [76, 250], [84, 264], [98, 266], [106, 252], [104, 222], [105, 160], [106, 104]]), h.lin([["#e0916b"], ["#f9cba8", .4], ["#d9835f"]], 0), "#a85a3c", 1.5) + fyll(K([[83, 246], [90, 236], [99, 246], [98, 260], [84, 260]]), "#7b4a30", "#4d2b19", 1.2) + fyll("M88 262Q91 250 95 262Z", ROD) + `<path d="M91 252Q93 170 96 104Q98 50 112 6Q114 4 114 8Q104 54 101 104Q99 180 95 252Z" fill="${h.lin(["#7b4a30", "#5b3421"], 0)}" stroke="#3f2415" stroke-width="1"/>`) +
      h.d("talg", fyll(K([[103, 148], [112, 140], [124, 142], [134, 150], [140, 162], [134, 174], [122, 176], [112, 170], [104, 172]]), h.rad(["#fff3b8", "#f2cf60"]), "#b88f28", 1.5) + sirk(120, 152, 6, "#fff6cc", "#d6ae44", 1) + sirk(131, 160, 6, "#fff6cc", "#d6ae44", 1) + sirk(118, 165, 5.4, "#fff6cc", "#d6ae44", 1)) +
      h.d("svette", bane(svett, "#35678f", 8.4) + bane(svett, "#7fbde2", 5.8) + bane(svett, "#d6effb", 2, `transform="translate(-.8 -.8)"`)) +
      h.d("pore", `<ellipse cx="233" cy="${r1(topp(233) - 6)}" rx="6" ry="2.6" fill="#9a5c3c"/><path class="b-flyt" style="--v:3s;--ay:-4px" d="M232 62Q241 76 239 82Q236 90 230 89Q223 87 224 79Q226 72 232 62Z" fill="${h.lin(["#d9f2ff", "#6fb9e4"])}" stroke="#3b7fae" stroke-width="1.3"/>`) +
      h.pynt(`<path d="M${x0} 104${side}104" fill="none" stroke="#a8634a" stroke-width="1.8" stroke-linecap="round"/>`);
  }
});
const tannD = K([[128, 128], [136, 92], [158, 74], [176, 80], [190, 88], [204, 80], [222, 74], [244, 92], [252, 128], [246, 160], [242, 200], [236, 250], [222, 292], [212, 296], [206, 262], [198, 218], [190, 206], [182, 218], [174, 262], [168, 296], [158, 292], [144, 250], [138, 200], [134, 160]]);
bilde("tann", {
  navn: "En tann i snitt", b: 380, h: 350, bunn: "kropp",
  deler: {
    krone: ["kronen", [142, 100], [8, 62, "start"], "Den delen av tannen du kan se."],
    rot: ["roten", [152, 262], [8, 246, "start"], "Sitter fast i kjevebeinet."],
    emalje: ["emaljen", [236, 92], [372, 50, "end"], "Det hardeste stoffet i kroppen. Syre fra bakterier kan lage hull i den."],
    tannbein: ["tannbeinet", [222, 128], [372, 92, "end"], "Hoveddelen av tannen. Det er mykere enn emaljen."],
    pulpa: ["tannmargen\n(pulpa)", [190, 140], [8, 112, "start"], "Den levende delen inni tannen, med nerver og blodårer."],
    kjott: ["tannkjøttet", [288, 160], [372, 136, "end"], "Beskytter roten og kjevebeinet."],
    rotkanal: ["rotkanalen", [215, 240], [372, 214, "end"], "Her går nerver og blodårer inn i tannen."],
    bein: ["kjevebeinet", [306, 262], [372, 262, "end"], "Holder tannen på plass."],
    nerve: ["nerver og\nblodårer", [218, 316], [372, 322, "end"], "Gir tannen næring, og gjør at du kjenner smerte."]
  },
  tegn: h => {
    const bein = "M0 196Q60 170 112 176Q136 180 136 200L144 250Q150 300 164 306Q176 304 182 258Q186 224 190 218Q194 224 198 258Q204 304 216 306Q230 300 236 250L244 200Q244 180 268 176Q320 170 380 196V350H0Z", pul = K([[164, 132], [168, 116], [178, 122], [190, 126], [202, 122], [212, 116], [216, 132], [214, 160], [220, 200], [219, 250], [215, 292], [211, 292], [212, 250], [206, 208], [196, 184], [190, 180], [184, 184], [174, 208], [168, 250], [169, 292], [165, 292], [161, 250], [160, 200], [166, 160]]);
    const ut = "M166 288Q166 306 150 322T96 336M214 288Q214 306 230 322T290 336";
    return h.d("bein", fyll(bein, h.lin(["#f4e2bd", "#e6c995"]), "#b8935a", 1.8) + alle(70, i => { const x = h.r.tall() * 380, y = 206 + h.r.tall() * 140, m = Math.abs(x - 190) < 56 && y < 312; return m ? "" : `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(3 + h.r.tall() * 5)}" ry="${r1(2 + h.r.tall() * 3)}" fill="#d3ad70" opacity=".6" transform="rotate(${r1(h.r.tall() * 90)} ${r1(x)} ${r1(y)})"/>`; })) +
      h.d("kjott", fyll("M0 168Q50 132 96 130Q124 130 133 150Q138 168 137 204Q124 184 104 184Q60 180 0 206Z", h.lin(["#ff9f9a", "#e76f73"]), "#b84b54", 1.8) + fyll("M380 168Q330 132 284 130Q256 130 247 150Q242 168 243 204Q256 184 276 184Q320 180 380 206Z", h.lin(["#ff9f9a", "#e76f73"]), "#b84b54", 1.8) + bane("M20 162Q60 140 100 138M360 162Q320 140 284 138", "#fff", 5, `opacity=".5"`)) +
      h.klipp(`<rect y="196" width="380" height="154"/>`, h.pynt(bane(tannD, "#b8735f", 15) + bane(tannD, "#f2ab98", 12.6))) + h.d("rot", fyll(tannD, h.lin(["#fbe9bd", "#f0d190"]), "#b98a44", 2)) + h.klipp(`<path d="${tannD}"/>`, h.d("tannbein", `<rect x="120" y="60" width="140" height="240" fill="${h.rad([["#fff3cf"], ["#f8deA0".toLowerCase(), .6], ["#e9c27a"]], { x: .4, y: .25, r: .8 })}"/>` + alle(16, i => { const v = -PI + i * PI / 15; return `<path d="M${r1(190 + 34 * cos(v))} ${r1(136 + 26 * sin(v))}L${r1(190 + 70 * cos(v))} ${r1(136 + 56 * sin(v))}" stroke="#ddb566" stroke-width="1.1" opacity=".7"/>`; })) +
        h.d("krone", h.d("emalje", `<path d="M118 164Q132 158 138 150Q136 116 146 100Q158 86 172 94Q190 106 208 94Q222 86 234 100Q244 116 242 150Q248 158 262 164V50H118Z" fill="${h.lin(["#ffffff", "#eaf2fb", "#cfdff0"])}" stroke="#a9bfd6" stroke-width="1.5"/>`))) +
      h.pynt(fyll(tannD, "none", "#a07a45", 1.8) + bane("M138 118Q142 96 156 86", "#fff", 6)) +
      h.d("pulpa", fyll(pul, h.lin(["#f58f86", "#d85f63"]), "#a63b48", 1.5)) +
      h.d("nerve", ["#e0392f", "#5a63b8", "#f2bd4a"].map((f, i) => { const d = (i - 1) * 4.4, e = i * 5; return bane(`M${168 + d * .5} 290Q${166 + d} 308 150 ${322 + e - 5}T90 ${336 + e - 5}M${212 + d * .5} 290Q${214 + d} 308 230 ${322 + e - 5}T300 ${336 + e - 5}`, mork(f, .3), 5) + bane(`M${168 + d * .5} 290Q${166 + d} 308 150 ${322 + e - 5}T90 ${336 + e - 5}M${212 + d * .5} 290Q${214 + d} 308 230 ${322 + e - 5}T300 ${336 + e - 5}`, f, 3.2); }).join("")) +
      h.d("rotkanal", bane("M213 290Q219 240 213 200", "#e0392f", 1.8) + bane("M216 290Q222 240 216 200", "#f2bd4a", 1.8) + bane("M210 290Q216 240 210 206", "#5a63b8", 1.8)) + h.pynt(bane("M167 290Q161 240 167 200M182 150Q178 140 176 130M200 150Q204 140 206 130M190 160V136", "#e0392f", 1.8) + bane("M170 290Q165 240 170 204M186 156Q184 144 182 132M196 156Q198 144 200 134", "#f2bd4a", 1.8) + bane("M164 290Q158 240 164 200M192 160Q194 146 194 136", "#5a63b8", 1.8));
  }
});
bilde("karies", {
  navn: "Hull i tannen, steg for steg", b: 400, h: 210, bunn: "kropp",
  deler: {
    frisk: ["frisk tann", [52, 80], [52, 196, "middle"], "Emaljen er hel."],
    emaljehull: ["hull i\nemaljen", [150, 52], [150, 182, "middle"], "Bakterier lager syre av sukker. Syren løser opp emaljen. Du kjenner det ikke ennå."],
    tannbeinhull: ["hull i\ntannbeinet", [250, 58], [250, 182, "middle"], "Hullet vokser fortere i tannbeinet. Nå kan det ise."],
    betennelse: ["betennelse\ni tannmargen", [348, 84], [346, 182, "middle"], "Bakteriene når nervene. Da gjør det vondt, og du må til tannlegen."]
  },
  tegn: h => {
    const en = (x, k, st) => h.d(k, `<g transform="translate(${x} 0)scale(.56)translate(-190 0)">` + (st === 3 ? sirk(168, 300, 20, "#e0392f", "", 0, `opacity=".35"`) : "") + fyll(tannD, h.lin(["#fbe9bd", "#f0d190"]), "#a07a45", 3.4) + h.klipp(`<path d="${tannD}"/>`, `<path d="M118 164Q132 158 138 150Q136 116 146 100Q158 86 172 94Q190 106 208 94Q222 86 234 100Q244 116 242 150Q248 158 262 164V50H118Z" fill="${h.lin(["#ffffff", "#eaf2fb", "#cfdff0"])}" stroke="#a9bfd6" stroke-width="2.4"/>`) +
      fyll(K([[164, 132], [168, 116], [178, 122], [190, 126], [202, 122], [212, 116], [216, 132], [214, 160], [220, 200], [219, 250], [215, 290], [211, 290], [212, 250], [206, 208], [196, 184], [190, 180], [184, 184], [174, 208], [168, 250], [169, 290], [165, 290], [161, 250], [160, 200], [166, 160]]), st === 3 ? "#d8352f" : "#f0837f", st === 3 ? "#8f1f22" : "#a63b48", 2.4) + bane("M138 118Q142 96 154 88", "#fff", 7) +
      (st ? fyll(["", K([[180, 84], [190, 90], [201, 84], [199, 94], [190, 99], [182, 94]]), K([[178, 82], [190, 90], [203, 82], [204, 100], [212, 112], [200, 121], [186, 121], [172, 112], [178, 100]]), K([[176, 80], [190, 88], [206, 80], [210, 100], [214, 116], [206, 138], [190, 150], [176, 138], [168, 116], [174, 100]])][st], h.rad(["#2d1a12", "#6d452c"], { x: .5, y: .45, r: .7 }), "#4a2b1a", 2.4) : "") + `</g>`);
    return h.pynt(`<path d="M0 118Q100 108 200 114T400 112V160H0Z" fill="#f58d8d"/><path d="M0 118Q100 108 200 114T400 112" fill="none" stroke="#c75a62" stroke-width="2"/><path d="M0 158Q100 150 200 156T400 154V210H0Z" fill="#fff8f5"/>`) + [["frisk", 52], ["emaljehull", 150], ["tannbeinhull", 250], ["betennelse", 348]].map(([k, x], i) => en(x, k, i)).join("") + h.pynt([0, 1, 2].map(i => pil([[86 + i * 99, 60], [112 + i * 99, 60]], "#8a5340", 4)).join("") + (h.anim ? "" : ""));
  }
});
bilde("ore", {
  navn: "Øret", b: 400, h: 336, bunn: "kropp",
  deler: {
    ytre: ["det ytre øret", [62, 218], [8, 326, "start"], "Fanger opp lyden og sender den inn i øregangen."],
    gang: ["øregangen", [148, 162], [118, 104, "start"], "En trang gang der lyden går inn. Ørevoks beskytter den."],
    trommehinne: ["trommehinnen", [214, 178], [148, 246, "middle"], "En tynn hinne som vibrerer når lyden treffer den."],
    hammer: ["hammeren", [226, 138], [148, 22, "middle"], "Det første av tre små bein. Det sitter fast i trommehinnen."],
    ambolt: ["ambolten", [246, 134], [206, 50, "start"], "Det midterste beinet. Det sender vibrasjonene videre."],
    stigboyle: ["stigbøylen", [266, 170], [214, 302, "middle"], "Kroppens minste bein. Det dytter på sneglehuset."],
    buegang: ["buegangene", [303, 92], [392, 24, "end"], "Hjelper deg å holde balansen."],
    snegle: ["sneglehuset", [322, 194], [392, 260, "end"], "Fylt med væske og sanseceller som gjør vibrasjonene til nervesignaler."],
    nerve: ["hørselsnerven", [372, 134], [392, 80, "end"], "Sender signalene til hjernen."],
    trompet: ["øretrompeten", [316, 278], [392, 326, "end"], "En gang til svelget. Den slipper inn luft, så trykket blir likt på begge sider av trommehinnen."]
  },
  tegn: (h, o) => {
    const hud = "#f3bd97", hk = "#c4845a", g = lever(h, o), gangO = "M96 140Q130 128 160 142T216 142", gangU = "M96 178Q130 172 160 182T214 192";
    const bg = "M132 0H400V336H132Q116 300 116 250Q112 218 98 200L96 122Q110 96 112 60Q112 30 132 0Z";
    const lydb = i => { const x = 6 + i * 13, r = 20 - i * 1.5; return `<path class="b-blink" style="--v:1.5s;animation-delay:${r1(i * .22)}s" d="M${x} ${160 - r}Q${x + 10} 160 ${x} ${160 + r}" fill="none" stroke="#2f7fd1" stroke-width="3.6" stroke-linecap="round"/>`; };
    const spiral = (r0, tr) => { let d = ""; for (let i = 0; i <= 60; i++) { const a = -2.6 + i / 60 * tr * 2 * PI, r = r0 * (1 - i / 60 * .82); d += (i ? "L" : "M") + r1(322 + r * cos(a)) + " " + r1(188 + r * .92 * sin(a)); } return d; };
    return h.pynt(fyll(bg, h.lin(["#f9e0c0", "#efcb9f"]), "#c9995f", 1.8) + alle(90, i => { const x = 122 + h.r.tall() * 270, y = 8 + h.r.tall() * 322; return y > 118 && y < 212 && x < 280 ? "" : `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(2.5 + h.r.tall() * 4)}" ry="${r1(1.6 + h.r.tall() * 2.4)}" fill="#d9ab6d" opacity=".5"/>`; })) +
      // Det ytre øret
      h.d("ytre", fyll(K([[98, 118], [104, 92], [106, 64], [96, 40], [74, 30], [48, 38], [32, 64], [28, 100], [34, 140], [46, 176], [52, 210], [54, 240], [66, 262], [84, 266], [98, 250], [102, 224], [104, 204], [100, 186], [92, 178], [92, 142]]), h.rad(["#fbd8bb", hud, "#df9f75"], { x: .3, y: .25, r: .9 }), hk, 2.2) +
        bane("M92 56Q70 40 52 60Q38 84 44 122Q50 150 62 170Q68 190 68 212", hk, 2.6) + bane("M88 62Q72 54 62 72Q54 92 60 116Q64 132 76 138", "#d9946a", 5, `opacity=".6"`) + fyll(K([[78, 98], [92, 92], [98, 118], [96, 142], [96, 178], [90, 196], [78, 200], [70, 184], [66, 160], [70, 136], [68, 114]]), h.rad(["#b8714c", "#d9946a", "#eab087"], { x: .8, y: .55, r: .8 }), hk, 1.6) + bane("M44 74Q54 50 74 42", "#fff", 5, `opacity=".55"`) + bane("M64 246Q70 256 82 256", "#fff", 4, `opacity=".4"`)) +
      h.d("gang", `<path d="${gangO}L214 192Q176 186 160 182T96 178Z" fill="#f2a891" stroke="#b9694d" stroke-width="11" stroke-linejoin="round"/><path d="${gangO}L214 192Q176 186 160 182T96 178Z" fill="${h.lin(["#8f4a3a", "#c67a62", "#e0a088"])}" stroke="#f6bfa8" stroke-width="6" stroke-linejoin="round"/><path d="${gangO}L214 192Q176 186 160 182T96 178Z" fill="${h.lin(["#7d3d30", "#b86c56", "#dc9c84"])}"/>` + alle(7, i => `<path d="M${108 + i * 8} ${138 - i * .4}l3 8" stroke="#5d3a2a" stroke-width="1.3"/>`) + alle(4, i => sirk(122 + i * 15, 174 + i % 2 * 3, 3.4, "#e6b34a", "#b07f22", 1))) +
      // Mellomøret og øretrompeten
      h.d("trompet", `<path d="M262 204Q292 244 326 280T384 336" fill="none" stroke="#b9694d" stroke-width="21"/><path d="M262 204Q292 244 326 280T384 336" fill="none" stroke="#f6bfa8" stroke-width="17.6"/><path d="M262 204Q292 244 326 280T384 336" fill="none" stroke="#c67a62" stroke-width="9"/>`) +
      h.pynt(fyll(K([[216, 126], [232, 110], [256, 108], [276, 122], [284, 150], [284, 180], [276, 206], [256, 218], [236, 212], [218, 200]]), h.rad(["#fff4ee", "#fbd9cc", "#eeb4a4"], { x: .45, y: .45, r: .7 }), "#b9694d", 2.4)) +
      h.d("trommehinne", `<path d="M219 128Q204 162 217 202" fill="none" stroke="#8b7f9c" stroke-width="7.4" stroke-linecap="round"/><path d="M219 128Q204 162 217 202" fill="none" stroke="#e8e2f3" stroke-width="4.6" stroke-linecap="round"/>`) +
      `<g class="b-vugg" style="--v:.5s;--a:1.1deg">` + h.d("hammer", fyll(K([[213, 172], [218, 172], [224, 154], [232, 146], [240, 136], [238, 122], [227, 118], [219, 126], [220, 140], [217, 156]]), h.lin(["#fffdf4", "#e9d7b0"]), "#a58a55", 1.6)) + h.d("ambolt", fyll(K([[238, 124], [250, 120], [260, 124], [262, 132], [254, 138], [256, 152], [260, 166], [255, 170], [249, 156], [245, 144], [237, 138]]), h.lin(["#fff8e4", "#e2cc9c"]), "#a58a55", 1.6)) + h.d("stigboyle", `<path d="M258 170Q268 160 282 162M258 172Q268 184 282 182" fill="none" stroke="#a58a55" stroke-width="6" stroke-linecap="round"/><path d="M258 170Q268 160 282 162M258 172Q268 184 282 182" fill="none" stroke="#fbf0d3" stroke-width="3.4" stroke-linecap="round"/><path d="M284 156V188" stroke="#a58a55" stroke-width="7" stroke-linecap="round"/><path d="M284 157V187" stroke="#fbf0d3" stroke-width="4.2" stroke-linecap="round"/>${sirk(257, 171, 3.6, "#fbf0d3", "#a58a55", 1.3)}`) + `</g>` +
      // Det indre øret
      h.d("nerve", bane("M322 186Q352 176 366 148Q376 126 404 116", "#a9761f", 17) + bane("M322 186Q352 176 366 148Q376 126 404 116", NERVE, 14) + bane("M328 178Q350 170 362 146Q372 122 404 111M334 188Q360 180 372 152Q380 132 404 122", "#fff0c4", 2)) +
      h.d("buegang", ["M292 142Q262 100 292 70Q322 56 326 96Q326 122 306 142", "M296 146Q270 128 280 104Q300 84 330 104Q346 122 314 146", "M300 142Q316 72 346 84Q364 100 316 148"].map(d => bane(d, "#6d4f9c", 11) + bane(d, "#b79be0", 8) + bane(d, "#efe6ff", 2.4, `transform="translate(-1.2 -1.4)"`)).join("") + fyll(K([[286, 146], [300, 134], [318, 140], [324, 156], [314, 172], [296, 176], [286, 164]]), h.rad(["#d9c6f5", "#a98bd6"]), "#6d4f9c", 1.8)) +
      h.d("snegle", bane(spiral(31, 2.5), "#6d4f9c", 18) + bane(spiral(31, 2.5), "#b79be0", 15) + bane(spiral(31, 2.5), "#8e6fc4", 1.6) + bane(spiral(31, 2.5), "#efe6ff", 3, `transform="translate(-2.5 -3)"`)) +
      h.pynt(alle(4, lydb));
  }
});
const profil = K([[150, 336, 1], [124, 324], [110, 304], [111, 284], [119, 266], [110, 256], [108, 246], [118, 237], [104, 229], [108, 216], [103, 206], [84, 200], [76, 188], [92, 164], [112, 130], [118, 104], [114, 82], [126, 46], [168, 10], [230, -10], [420, -10, 1], [420, 330, 1]]);
bilde("nese", {
  navn: "Nesen og luktesansen", b: 400, h: 326, bunn: "varm",
  deler: {
    duft: ["duftstoffer", [66, 236], [8, 296, "start"], "Bitte små molekyler i lufta. De følger med når du puster inn gjennom nesen."],
    nesebor: ["neseboret", [100, 199], [8, 140, "start"], "Her går lufta inn. Hårene stopper støv."],
    nesehule: ["nesehulen", [170, 168], [8, 92, "start"], "Varmer, fukter og renser lufta."],
    lukt: ["luktesanseceller", [186, 108], [8, 44, "start"], "Øverst i nesehulen. Mennesket har rundt 400 slags sanseceller for lukt."],
    kolbe: ["luktekolben", [206, 86], [150, 22, "start"], "Samler signalene fra sansecellene."],
    nerve: ["luktebanen", [264, 82], [392, 122, "end"], "Sender signalene videre inn i hjernen."],
    hjerne: ["hjernen", [310, 36], [392, 28, "end"], "Kjenner igjen lukten og kobler den til minner."],
    gane: ["ganen", [186, 219], [392, 250, "end"], "Skiller nesehulen fra munnen."],
    svelg: ["svelget", [290, 204], [392, 196, "end"], "Her møtes nesen og munnen. Derfor kan du lukte maten mens du spiser."]
  },
  tegn: (h, o) => {
    const g = lever(h, o), hud = "#f3bd97", duft = (i, r = 5) => [`<circle r="${r}" fill="#b36ad1" stroke="#6f3590" stroke-width="1.2"/>`, `<circle r="${r}" fill="#46b586" stroke="#1f7552" stroke-width="1.2"/>`, `<circle r="${r}" fill="#f08a3c" stroke="#a8541a" stroke-width="1.2"/>`][i % 3] + `<circle cx="${-r * .35}" cy="${-r * .35}" r="${r * .3}" fill="#fff" opacity=".85"/>`;
    const blomst = `<g transform="translate(26 226)">${bane("M4 14Q12 60 2 104", "#3f8f4a", 5)}<path d="M8 62Q30 44 38 66Q24 78 8 62Z" fill="#5cb060" stroke="#2f7038" stroke-width="1.4"/>${alle(6, i => `<ellipse cx="0" cy="-14" rx="8" ry="12.5" fill="${h.lin(["#ffd0e6", "#ef7fb4"])}" stroke="#b9487f" stroke-width="1.3" transform="rotate(${i * 60})"/>`)}${sirk(0, 0, 7.5, h.rad(["#ffe88a", "#f0b22c"]), "#b67f12", 1.3)}</g>`;
    const hule = K([[88, 200], [98, 176], [118, 148], [134, 122], [152, 106], [186, 100], [216, 104], [238, 120], [262, 142], [284, 170], [300, 200], [304, 240], [306, 290], [288, 290], [282, 250], [268, 222], [236, 212], [186, 210], [140, 210], [118, 208], [108, 200]]);
    const konk = (d) => bane(d, "#a8504a", 15) + bane(d, "#ee9a8c", 12) + bane(d, "#ffd4ca", 3.4, `transform="translate(-1 -3)"`);
    return h.pynt(blomst + fyll(profil, h.lin(["#f9d3b3", hud, "#e9ab82"]), "#c4845a", 2.2)) +
      h.d("hjerne", fyll(K([[166, 70], [172, 40], [200, 14], [240, 0], [300, -8], [420, -8], [420, 92], [360, 92], [310, 86], [270, 76], [220, 72], [186, 76]]), h.rad(["#f9c7bf", "#e99d98"], { x: .3, y: .2 }), "#b4666a", 1.8) + bane("M186 58Q200 36 220 46T252 32M232 62Q244 44 268 54T306 40M212 18Q230 26 250 14M282 72Q296 58 320 68T364 56M326 24Q344 36 372 22M370 78Q384 66 400 74", "#c27377", 2.4)) +
      h.pynt(fyll("M150 98Q172 84 226 88Q290 92 330 112L420 122V140Q330 136 290 122Q250 104 206 102Q176 100 150 108Z", "#f6e6c2", "#b8935a", 1.6) + alle(5, i => `<path d="M${180 + i * 10} 88V104" stroke="#8c5f3a" stroke-width="2.2"/>`)) +
      h.d("nesehule", fyll(hule, h.lin(["#b5524d", "#d97b70", "#e9998c"]), "#8f3a3a", 1.8) + konk("M150 146Q186 132 220 150Q236 160 232 168") + konk("M126 176Q180 158 232 178Q252 188 246 196") + bane("M120 196Q170 188 220 200", "#f3b0a4", 4, `opacity=".7"`)) +
      h.d("nesebor", fyll("M88 200Q98 184 112 184Q116 196 112 206Q98 206 88 200Z", "#7d2f2f", "#6a2424", 1.2) + bane("M94 200l5 -9M100 203l4 -10M106 204l3 -9", "#4d2b19", 1.3)) +
      h.d("svelg", fyll(K([[266, 222], [284, 250], [288, 332], [312, 332], [308, 240], [300, 204], [288, 186], [276, 200]]), h.lin(["#dd8277", "#b5524d"]), "", 0) + bane("M300 206Q311 244 313 332M278 238Q288 272 289 332", "#8f3a3a", 1.8)) +
      h.pynt(fyll(K([[138, 254], [152, 242], [192, 238], [238, 244], [262, 262], [274, 300], [270, 340], [166, 340], [148, 312], [138, 280]]), h.lin(["#f3989a", "#d9676f"]), "#a43f4c", 1.6) + bane("M118 237Q130 240 140 238", "#a43f4c", 2) + fyll("M121 219H132V233Q126 240 122 233ZM123 262Q128 243 133 262V278H124Z", "#fff", "#b9b0a0", 1.2)) +
      h.d("gane", fyll(K([[118, 212], [150, 210], [200, 211], [244, 214], [266, 226], [276, 246], [268, 250], [252, 236], [220, 227], [170, 226], [124, 224]]), h.lin(["#f7c0b0", "#e58d80"]), "#a43f4c", 1.5)) +
      // Sansecellene i taket
      h.d("lukt", fyll("M168 104Q200 96 232 110Q232 118 226 118Q196 108 170 114Z", "#ffd76a", "#b98a2c", 1.3) + alle(6, i => { const x = 176 + i * 9.6; return `<path d="M${x} ${108 + i * .5}V88" stroke="#a9761f" stroke-width="2.6"/><path d="M${x} ${108 + i * .5}V88" stroke="${NERVE}" stroke-width="1.4"/><path d="M${x - 2} ${113 + i * .6}l-1 6M${x + 1} ${113 + i * .6}l1 6" stroke="#b98a2c" stroke-width="1.3" stroke-linecap="round"/>`; })) +
      h.d("nerve", bane("M220 84Q260 80 300 92T372 92", "#a9761f", 9) + bane("M220 84Q260 80 300 92T372 92", NERVE, 6.4)) + h.d("kolbe", fyll(K([[172, 84], [186, 76], [212, 76], [232, 82], [226, 90], [204, 92], [182, 91]]), h.lin(["#ffe08d", "#e9ad3c"]), "#a9761f", 1.6)) +
      h.d("duft", [[66, 236, 0], [84, 222, 1], [58, 212, 2], [74, 254, 2], [46, 194, 1], [94, 214, 0]].map(([x, y, i]) => flytt(x, y, `<g class="b-flyt" style="--v:${2.6 + i * .4}s;--ax:5px;--ay:-5px">${duft(i)}</g>`)).join("") + [[138, 164, 0], [156, 126, 1], [186, 122, 2], [208, 126, 0]].map(([x, y, i]) => flytt(x, y, duft(i, 4.4))).join("") + (g ? alle(3, i => h.folg("M60 240Q84 226 98 200Q116 160 146 128Q170 112 200 122", duft(i, 4.4), { v: 5, d: i * 1.7 })) : "")) +
      h.pynt(pil([[112, 190], [130, 156], [150, 130]], "#7a4fb0", 3.6));
  }
});
bilde("tunge", {
  navn: "Tunga og en smaksløk", b: 400, h: 330, bunn: "kropp",
  deler: {
    tunga: ["tunga", [70, 226], [8, 318, "start"], "En sterk muskel. Du kjenner alle smakene over hele tunga."],
    papiller: ["papiller", [128, 176], [8, 20, "start"], "De små knottene på tunga. I mange av dem sitter det smaksløker."],
    smakslok: ["smaksløk", [322, 196], [392, 318, "end"], "En liten klynge med sanseceller. Du har flere tusen."],
    stoff: ["smaksstoffer", [292, 66], [300, 20, "start"], "Små biter av maten, løst i spytt."],
    pore: ["smakspore", [288, 104], [230, 62, "end"], "En åpning der smaksstoffene kommer inn."],
    sanseceller: ["sanseceller", [277, 160], [208, 304, "middle"], "Kjenner igjen søtt, surt, salt, bittert og umami."],
    nerve: ["nerve", [290, 262], [290, 318, "middle"], "Sender signalet til hjernen."]
  },
  tegn: h => {
    const T = K([[98, 40], [128, 42], [156, 58], [168, 92], [168, 150], [162, 214], [144, 264], [122, 288], [98, 296], [74, 288], [52, 264], [34, 214], [28, 150], [28, 92], [40, 58], [68, 42]]), prikk = [], cx = 290, cy = 176, R = 96;
    for (let r = 0; r < 24; r++) for (let i = 0; i < 13; i++) { const x = 33 + i * 11 + r % 2 * 5.5, y = 112 + r * 7.6, w = y < 200 ? 64 : 64 * Math.sqrt(Math.max(0, 1 - ((y - 200) / 94) ** 2)); if (Math.abs(x - 98) < w - 4 && Math.abs(x - 98) > 3) prikk.push([x, y, (i * 7 + r * 5) % 11 === 0]); }
    const kn = [40, 54, 68, 83, 98, 113, 128, 142, 156].map((x, i) => [x, 84 + (4 - Math.abs(i - 4)) * 5.5]);
    const nv = "M290 292V262M290 262Q284 246 262 232M290 262Q288 246 278 234M290 262Q292 246 302 234M290 262Q296 246 318 232";
    const stoffer = [[262, 60, 0], [274, 38, 1], [292, 66, 2], [312, 46, 0], [334, 66, 1], [246, 40, 2], [312, 84, 0]];
    return h.d("tunga", fyll(T, h.rad(["#ff9e9c", "#ee7477", "#c94f59"], { x: .4, y: .3, r: .8 }), "#9c3543", 2) + fyll("M30 92Q30 58 66 44Q98 34 130 44Q166 58 166 92Q132 74 98 104Q64 74 30 92Z", "#d95a64", "", 0, `opacity=".55"`)) +
      h.d("papiller", prikk.map(([x, y, s]) => s ? sirk(x, y, 3, "#e0404d", "#a92c3c", .8) : `<circle cx="${r1(x)}" cy="${r1(y)}" r="1.9" fill="#ffc4bf" opacity=".85"/>`).join("") + kn.map(([x, y]) => sirk(x, y, 5.6, "#e98a8b", "#a92c3c", 1.2) + sirk(x, y, 3, "#ffc4bf")).join("")) +
      h.d("tunga", bane("M98 116Q96 190 98 276", "#b8434f", 2.4, `opacity=".7"`) + bane("M44 120Q40 190 58 246", "#fff", 6, `opacity=".35"`)) +
      h.pynt(`<circle cx="98" cy="103" r="10" fill="none" stroke="#3b3350" stroke-width="2.4"/><path d="M104 95L222 109M105 110L222 243" stroke="#3b3350" stroke-width="1.8" stroke-dasharray="5 5"/>`) +
      h.klipp(`<circle cx="${cx}" cy="${cy}" r="${R}"/>`, h.pynt(`<rect x="190" y="78" width="200" height="200" fill="#fff6f0"/><path d="M190 100Q250 92 276 104Q290 112 304 104Q340 92 392 100V280H190Z" fill="${h.lin(["#ffc3b4", "#f39c90", "#e27e78"])}"/>` + alle(5, r => alle(10, i => { const x = 198 + i * 20 + r % 2 * 10, y = 114 + r * 26; return Math.abs(x - 290) < 44 ? "" : `<rect x="${x - 9}" y="${y - 6}" width="18" height="${r < 1 ? 9 : 16}" rx="${r < 1 ? 4 : 7}" fill="#fbb5a6" stroke="#cf7467" stroke-width="1.1"/><circle cx="${x}" cy="${y + (r < 1 ? -1 : 2)}" r="2.4" fill="#a94f5a"/>`; })) + `<path d="M188 246Q290 226 394 246V280H188Z" fill="#d3696a"/>`) + h.d("nerve", bane(nv, "#a9761f", 5) + bane(nv, NERVE, 3))) +
      h.d("smakslok", fyll("M290 104C262 118 240 158 252 206Q262 232 290 236Q318 232 328 206C340 158 318 118 290 104Z", "#ffe7c2", "#b0673f", 2)) + h.d("sanseceller", [-30, -20, -10, 0, 10, 20, 30].map((x, i) => { const b = x * 1.05, f = ["#f7c873", "#9fd0c4", "#c9b3e6", "#f7a88f", "#9cc4ee", "#f7c873", "#9fd0c4"][i], X = v => r1(290 + v); return fyll(`M${X(x * .12)} 112C${X(b * 1.05 - 5)} 142 ${X(b * 1.15 - 7)} 196 ${X(x * .75)} 228C${X(b * 1.15 + 7)} 196 ${X(b * 1.05 + 5)} 142 ${X(x * .12)} 112Z`, f, mork(f, .4), 1.3) + `<ellipse cx="${X(b * 1.1)}" cy="${180 + i % 2 * 9}" rx="3.4" ry="6" fill="${mork(f, .5)}"/>`; }).join("")) +
      h.d("pore", `<ellipse cx="290" cy="104" rx="9" ry="4" fill="#8f3a3a"/>` + [-4, -1.5, 1.5, 4].map(x => bane(`M${290 + x} 108L${290 + x * 1.3} 95`, "#fbe3b4", 1.7)).join("")) + h.pynt(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#3b3350" stroke-width="3.4"/>` + bane("M212 134Q222 108 244 94", "#fff", 4, `opacity=".7"`)) +
      h.d("stoff", stoffer.map(([x, y, i], n) => flytt(x, y, `<g class="b-flyt" style="--v:${2.4 + n % 3 * .5}s;--ax:${n % 2 ? 3 : -3}px;--ay:5px">${[`<path d="M0 -6.5L5.6 -3.2V3.2L0 6.5L-5.6 3.2V-3.2Z" fill="#fff" stroke="#e0628f" stroke-width="2"/>`, `<rect x="-5" y="-5" width="10" height="10" rx="1.5" fill="#cfe6fb" stroke="#4d8fc4" stroke-width="1.8"/>`, `<path d="M0 -6L6 5H-6Z" fill="#fff0a0" stroke="#c79a12" stroke-width="1.8" stroke-linejoin="round"/>`][i]}</g>`)).join(""));
  }
});
bilde("smaker", {
  navn: "De fem grunnsmakene", b: 400, h: 164, bunn: "varm",
  deler: {
    sott: ["søtt", [44, 122], [44, 142, "middle"], "Sukker i frukt, honning og godteri. Forteller kroppen at maten gir energi."],
    surt: ["surt", [122, 122], [122, 142, "middle"], "Syre i for eksempel sitron og yoghurt."],
    salt: ["salt", [200, 122], [200, 142, "middle"], "Salt i for eksempel ost og potetgull."],
    bittert: ["bittert", [278, 122], [278, 142, "middle"], "Kaffe og mørk sjokolade. Mange giftige planter smaker bittert."],
    umami: ["umami", [356, 122], [356, 142, "middle"], "En fyldig smak i ost, sopp, tomat og kjøtt."]
  },
  tegn: h => [["sott", "jordbaer", "#ff9db0"], ["surt", "sitronskive", "#9ed08a"], ["salt", "saltboesse", "#b9d8f2"], ["bittert", "kaffe", "#c9ad93"], ["umami", "sopp", "#e8b98a"]].map(([k, m, f], i) => h.d(k, `<circle cx="${44 + i * 78}" cy="78" r="37" fill="${h.rad([lysere(f, .75), lysere(f, .35)])}" stroke="${mork(f, .15)}" stroke-width="2"/>${matv(h, m, 44 + i * 78, 78, .86)}`)).join("")
});
bilde("sanser", {
  navn: "De fem sansene", b: 400, h: 350, bunn: "gress",
  deler: {
    syn: ["synet", [184, 119], [62, 104, "middle"], "Du ser med øynene."],
    horsel: ["hørselen", [246, 124], [342, 108, "middle"], "Du hører med ørene."],
    lukt: ["luktesansen", [201, 134], [56, 150, "middle"], "Du lukter med nesen."],
    smak: ["smakssansen", [201, 154], [334, 178, "middle"], "Du smaker med tunga."],
    foles: ["følesansen", [316, 268], [342, 232, "middle"], "Du kjenner med huden, for eksempel med fingrene."]
  },
  tegn: h => {
    const hud = HUD[1], gen = "#ffcf3f", gk = "#b98a14", k = mork(hud, .32), strek = (d, f, kant, w) => bane(d, kant, w + 3.4) + bane(d, f, w), usynlig = (x, y, a, b) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff" fill-opacity=".01"/>`;
    const vinge = (f, s) => fyll(K([[0, 0], [s * 6, -16], [s * 20, -22], [s * 26, -10], [s * 18, 0], [s * 22, 10], [s * 12, 17], [s * 3, 8]]), h.rad([lysere(f, .45), f, mork(f, .2)]), mork(f, .45), 1.5) + sirk(s * 16, -11, 3.4, "#fff8d6", mork(f, .45), 1) + sirk(s * 13, 8, 2.4, "#fff8d6", mork(f, .45), 1);
    const note = ([x, y, i]) => `<g class="b-flyt" style="--v:2.2s;--ay:-5px;animation-delay:${i * .6}s">${bane(`M${x} ${y + 12}V${y - 4}${i ? `L${x + 9} ${y - 7}V${y + 9}` : `Q${x + 7} ${y - 2} ${x + 7} ${y + 5}`}`, "#5b4a9c", 2.4)}<ellipse cx="${x - 3}" cy="${y + 12}" rx="4.4" ry="3.4" fill="#5b4a9c"/>${i ? `<ellipse cx="${x + 6}" cy="${y + 9}" rx="4.4" ry="3.4" fill="#5b4a9c"/>` : ""}</g>`;
    const fing = [[306, 262, 326, 266], [307, 268, 328, 274], [305, 274, 323, 282]].map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join(""), grep = "M-3 -5H9M-3 1H9M-3 7H9";
    return h.pynt(`<path d="M0 262Q100 246 200 254T400 250V350H0Z" fill="#b9dc8e"/>` + bane("M0 262Q100 246 200 254T400 250", "#8cbc5e", 2) + alle(26, i => { const x = r1(h.r.tall() * 400), y = r1(268 + h.r.tall() * 76); return bane(`M${x} ${y}q1 -6 -2 -10M${x} ${y}q2 -5 5 -8`, "#7fb050", 1.6); })) +
      h.d("syn", `<g transform="translate(116 46)rotate(-14)"><g class="b-puls" style="--v:.9s;--a:.94">${vinge("#6f8fe8", -1)}${vinge("#6f8fe8", 1)}</g>${oval(0, 0, 2.6, 10, "#3a3550")}${bane("M-1 -9Q-5 -17 -9 -18M1 -9Q5 -17 9 -18", "#3a3550", 1.4)}</g>`) +
      h.d("horsel", bane("M397 74Q350 66 306 76", "#6b4a2d", 6) + fyll("M326 72Q320 60 312 58Q316 70 326 72Z", "#6cb04e", "#3f7a2f", 1.3) + fyll(K([[326, 38], [336, 27], [350, 28], [360, 38], [378, 46], [394, 62], [380, 62], [366, 68], [346, 70], [332, 62], [326, 50]]), h.rad(["#ffd98f", "#e88f3c", "#b4601c"], { x: .3, y: .7 }), "#7d3f10", 1.5) + fyll("M350 42Q366 44 376 58Q360 62 350 54Z", "#8a5630", "#5c3414", 1.3) + fyll("M327 38L315 34L326 43ZM327 44L317 47L328 48Z", "#f5b52a", "#a8761a", 1.2) + sirk(338, 38, 2.6, "#1d1418") + sirk(337.2, 37.2, .9, "#fff") + bane("M346 70V76M354 70V75", "#7d3f10", 2) + [[298, 34, 0], [282, 56, 1], [268, 30, 0]].map(note).join("")) +
      h.d("lukt", bane("M74 292Q72 262 80 240", "#3f8f4a", 5) + fyll("M76 270Q96 254 104 272Q92 284 76 270Z", "#5cb060", "#2f7038", 1.4) + `<g transform="translate(82 226)">${alle(8, i => `<ellipse cy="-15" rx="6.5" ry="12" fill="${i ? "#f7a6cc" : "#fbc0da"}" stroke="#b9487f" stroke-width="1.3" transform="rotate(${i * 45})"/>`)}${sirk(0, 0, 8, h.rad(["#ffe88a", "#f0b22c"]), "#b67f12", 1.3)}</g>` + fyll("M52 290H98L92 330Q75 336 58 330Z", h.lin(["#e08a5c", "#b45a30"]), "#7d3a1a", 1.6) + fyll("M48 284H102V294H48Z", "#e99a70", "#7d3a1a", 1.5) + ["M104 206Q120 196 124 182T146 160", "M108 218Q128 206 132 190T150 172"].map((d, i) => bane(d, "#d779b0", 3, `class="b-blink" style="--v:2.4s;animation-delay:${i * .8}s" stroke-dasharray="7 7"`)).join("")) +
      h.pynt(fyll("M146 352Q146 214 176 202Q201 194 226 202Q258 214 258 352Z", h.lin(["#ffdf70", gen, "#eeb02a"]), gk, 1.8) + fyll("M187 158H215V202Q201 216 187 202Z", mork(hud, .1), k, 1.5) + bane("M176 203Q201 222 226 203", gk, 2.2)) +
      `<g transform="translate(201 122)scale(1.16)">${ansikt(h, { hud, haar: HAAR.svart, sveis: "krull", munn: "glad", blikk: [-1.2, -1] })}</g>` + h.d("syn", usynlig(185, 121, 8, 8) + usynlig(217, 121, 8, 8)) + h.d("horsel", usynlig(245, 124, 8, 13)) + h.d("lukt", usynlig(201, 133, 7, 6)) +
      // Armen med is
      h.d("smak", usynlig(201, 150, 14, 9) + strek("M164 226Q140 258 144 292", gen, gk, 29) + strek("M146 292Q146 246 164 212", hud, k, 20) + bane("M144 286V300", gk, 30) + bane("M144 282V298", gen, 27) + `<g transform="translate(174 188)rotate(16)">` + fyll("M-10 -4H10L0 32Z", h.lin(["#f0b566", "#cf8636"]), "#8f5719", 1.5) + bane("M-6 4L4 16M6 4L-4 16M-8 -2L2 22", "#a9692a", 1) + sirk(0, -10, 12.5, h.rad(["#ffe0ea", "#f58bb0", "#d9588a"]), "#a5396a", 1.5) + `</g><g transform="translate(166 206)rotate(14)">${bane(grep, k, 8.6)}${bane(grep, hud, 6)}</g>`) +
      // Katten som blir klappet
      h.d("foles", bane("M352 318Q392 316 388 286Q384 270 376 280", "#a9611f", 13) + bane("M352 318Q392 316 388 286Q384 270 376 280", "#e8963f", 10) + fyll(K([[262, 326], [258, 300], [272, 280], [300, 274], [334, 278], [356, 298], [360, 324], [330, 332], [290, 332]]), h.rad(["#ffc27c", "#e8963f", "#c06f22"]), "#8a4a12", 1.7) + bane("M306 276Q310 288 304 298M322 278Q328 290 322 300M338 284Q344 294 338 304", "#b4611a", 4) + fyll(K([[256, 312], [246, 300], [246, 276], [248, 262], [260, 270], [274, 270], [286, 262], [288, 278], [288, 300], [276, 314], [266, 316]]), h.rad(["#ffcb8c", "#e8963f"]), "#8a4a12", 1.7) + bane("M262 272V280M267 270V281M272 272V280", "#b4611a", 2.6) + bane("M254 290Q258 286 262 290M272 290Q276 286 280 290", "#3a2412", 2) + fyll("M264.5 297H270L267.2 300.5Z", "#e0607a", "#8a2f44", .8) + bane("M267 301Q263 306 260 303M267 301Q271 306 274 303M250 298L238 296M250 302L239 305M284 298L296 296M284 302L295 305", "#8a4a12", 1.2) + fyll(K([[268, 334], [270, 326], [282, 324], [292, 328], [292, 334]]), "#ffcb8c", "#8a4a12", 1.5)) +
      h.d("foles", strek("M242 226Q262 246 306 268", hud, k, 19) + bane(fing, k, 9) + bane(fing, hud, 6.4) + strek("M240 224Q252 242 266 250", gen, gk, 29));
  }
});
/* ---------- Kroppsdeler, skjelett og muskler ---------- */
bilde("kroppsdeler", {
  navn: "Kroppen utenpå", b: 400, h: 388, bunn: "himmel",
  deler: {
    haar: ["hår", [178, 26], [118, 22, "end"], "Vokser på hodet og holder det varmt."],
    oye: ["øye", [186, 60], [102, 48, "end"], "Du ser med øynene."],
    nese: ["nese", [200, 71], [102, 73, "end"], "Du lukter og puster med nesen."],
    munn: ["munn", [198, 86], [102, 98, "end"], "Du snakker, spiser og smaker med munnen."],
    skulder: ["skulder", [156, 136], [86, 148, "end"], "Der armen er festet til kroppen."],
    arm: ["arm", [145, 184], [86, 178, "end"], "Går fra skulderen til hånden."],
    mage: ["mage", [200, 184], [86, 212, "end"], "Her inne blir maten fordøyd."],
    laar: ["lår", [180, 268], [86, 262, "end"], "Den øverste delen av beinet."],
    kne: ["kne", [181, 300], [86, 306, "end"], "Leddet midt på beinet."],
    ta: ["tå", [166, 366], [86, 366, "end"], "Du har fem tær på hver fot."],
    ore: ["øre", [241, 64], [330, 50, "start"], "Du hører med ørene."],
    hals: ["hals", [196, 112], [96, 123, "end"], "Holder hodet oppe."],
    finger: ["finger", [297, 72], [330, 80, "start"], "Du har fem fingrer på hver hånd."],
    haand: ["hånd", [288, 102], [334, 114, "start"], "Med hånden kan du gripe og kjenne."],
    albue: ["albue", [276, 166], [330, 184, "start"], "Leddet midt på armen."],
    bein: ["bein", [222, 322], [318, 290, "start"], "Du går, løper og hopper med beina."],
    fot: ["fot", [234, 358], [318, 350, "start"], "Du står på føttene."]
  },
  tegn: (h, o) => {
    const hud = HUD[2], k = mork(hud, .36), l = lysere(hud, .12), T = "#2fa58c", tk = "#17695a", S = "#3f5fa8", sk = "#243a70", strek = (d, f, kant, w) => bane(d, kant, w + 3.2) + bane(d, f, w), glans = (d, w = 4) => bane(d, "#fff", w, `opacity=".2"`);
    const fot = s => `<g transform="translate(${200 + s * 24} 352)scale(${s} 1)">${h.d("fot", fyll(K([[-9, -10], [9, -10], [12, 0], [24, 9], [27, 17], [18, 21], [-2, 20], [-11, 16], [-11, 2]]), hud, k, 1.7))}${h.d("ta", [[23.5, 13, 4.6], [17.5, 17, 3.9], [11, 18.6, 3.7], [4.6, 19.2, 3.5], [-1.6, 18.6, 3.3]].map(([x, y, r]) => sirk(x, y, r, l, k, 1.3)).join(""))}</g>`;
    const bein = s => `<g transform="translate(200 0)scale(${s} 1)">` + h.d("bein", fyll(K([[4, 236], [36, 236], [35.5, 262], [32, 286], [31, 298], [34, 314], [33, 332], [31, 350], [16, 350], [14, 332], [10, 314], [11, 298], [9, 286], [5, 262]]), h.lin([l, hud], 0), k, 1.7) + h.d("laar", `<path d="M4.9 237H35.1L34.7 262Q34 275 31.3 286L30.6 293H11.2L9.8 286Q7 275 5.9 262Z" fill="${h.lin([l, hud], 0)}"/>`)) + h.d("kne", oval(20.5, 299, 9, 7.6, l, "", 0) + bane("M13 303Q20 309 28 303", k, 1.6)) + `</g>`;
    return h.pynt(`<path d="M0 340Q100 326 200 332T400 330V388H0Z" fill="#b9dc8e"/>` + bane("M0 340Q100 326 200 332T400 330", "#8cbc5e", 2) + `<ellipse cx="200" cy="374" rx="62" ry="7" fill="#7da94f" opacity=".6"/>`) + bein(-1) + bein(1) + fot(-1) + fot(1) +
      h.pynt(fyll("M158 222H242Q246 246 241 274L206 276Q203 262 200 250Q197 262 194 276L159 274Q154 246 158 222Z", h.lin([lysere(S, .2), S, mork(S, .15)]), sk, 1.8) + bane("M200 230V250M166 262Q176 266 188 266M212 266Q226 266 235 262", sk, 1.4, `opacity=".6"`)) +
      h.d("hals", fyll("M187 94H213V120Q200 130 187 120Z", mork(hud, .12), k, 1.6)) +
      // Høyre arm henger ned, venstre arm vinker
      h.d("arm", strek("M160 136Q146 160 144 184T136 226", hud, k, 17)) + h.d("haand", `<g transform="translate(134 236)rotate(188)scale(.72)">${haand(hud, { tommel: -1 })}</g>`) +
      h.d("arm", strek("M240 136Q262 152 274 168Q284 146 287 116", hud, k, 17)) + h.d("haand", `<g transform="translate(289 98)rotate(6)scale(.86)">${haand(hud, { tommel: -1 })}</g>`) + h.d("finger", `<path d="M296 92L300 70" stroke="#fff" stroke-opacity=".01" stroke-width="7"/>`) + h.d("albue", bane("M268 171Q275 177 281 170", k, 1.6)) +
      h.pynt(glans("M141 180Q140 200 135 218", 3.6) + glans("M281 146Q284 132 284 120", 3.6)) +
      // T-skjorten
      h.d("mage", fyll(K([[178, 118], [164, 122], [156, 140], [159, 170], [156, 228, 1], [200, 234], [244, 228, 1], [241, 170], [244, 140], [236, 122], [222, 118], [200, 126]]), h.lin([lysere(T, .22), T, mork(T, .12)]), tk, 1.8) + `<path d="M158.5 176Q200 184 241.5 176V190Q200 198 158.5 190Z" fill="#fff3c9"/>` + bane("M178 118Q200 140 222 118", tk, 2) + bane("M178 117Q200 136 222 117", lysere(T, .45), 1.6)) +
      h.d("skulder", fyll(K([[168, 119], [152, 124], [140, 144], [136, 162], [156, 170], [164, 148]]), h.lin([lysere(T, .3), T]), tk, 1.8)) + h.pynt(fyll(K([[232, 119], [250, 126], [264, 142], [252, 162], [236, 150]]), h.lin([lysere(T, .3), T]), tk, 1.8)) +
      h.d("haar", "") + (o.lys && !["haar", "oye", "nese", "munn", "ore"].some(x => o.lys.includes(x)) ? h.pynt : x => `<g class="b-hode">${x}</g>`)(`<g transform="translate(200 62)scale(1.04)">${ansikt(h, { hud, haar: HAAR.svart, sveis: "fletter", munn: "glad" })}</g>`) +
      h.d("haar", `<path d="M166 40Q176 18 200 14Q226 14 236 40Q220 22 200 26Q180 26 166 40Z" fill="#fff" opacity=".01"/>`) + h.d("ore", oval(240, 64, 7, 11, "#fff", "", 0, `opacity=".01"`) + oval(160, 64, 7, 11, "#fff", "", 0, `opacity=".01"`)) + h.d("oye", oval(186, 61, 9, 9, "#fff", "", 0, `opacity=".01"`) + oval(214, 61, 9, 9, "#fff", "", 0, `opacity=".01"`)) + h.d("nese", oval(200, 72, 7, 6, "#fff", "", 0, `opacity=".01"`)) + h.d("munn", oval(200, 86, 14, 8, "#fff", "", 0, `opacity=".01"`));
  }
});
// Skjelettet er tegnet for høyre halvdel (x > 0) i samme mål som KROPPH, og speiles
const knokkel = (h, x1, y1, x2, y2, w, e1, e2, f) => { const p = (t, b) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, b]; return fyll(band([p(0, e1), p(.06, e1), p(.17, w * 1.05), p(.5, w * .92), p(.84, w * 1.05), p(.94, e2), p(1, e2)]), f, "#a3834e", 1); };
bilde("skjelett", {
  navn: "Skjelettet", b: 400, h: 396, bunn: "kropp",
  deler: {
    kranium: ["kraniet", [190, 22], [128, 24, "end"], "Beskytter hjernen."],
    kjeve: ["underkjeven", [205, 54], [276, 48, "start"], "Det eneste beinet i ansiktet som kan bevege seg."],
    krageben: ["kragebein", [224, 80], [284, 76, "start"], "Går fra brystbeinet til skulderen."],
    skulderblad: ["skulderblad", [170, 98], [112, 84, "end"], "Et flatt bein på ryggen, der armen er festet."],
    ribbein: ["ribbein", [168, 124], [100, 116, "end"], "Tolv par. De beskytter hjertet og lungene."],
    brystben: ["brystbein", [200, 106], [288, 106, "start"], "Holder ribbeina sammen foran."],
    overarm: ["overarmsbein", [248, 124], [292, 136, "start"], "Går fra skulderen til albuen."],
    ryggrad: ["ryggraden", [200, 152], [100, 146, "end"], "33 virvler, der de nederste er vokst sammen. Beskytter ryggmargen."],
    spolebein: ["spolebein", [266, 172], [300, 168, "start"], "Beinet i underarmen på samme side som tommelen."],
    albuebein: ["albuebein", [269, 196], [304, 200, "start"], "Beinet i underarmen på samme side som lillefingeren."],
    bekken: ["bekkenet", [172, 176], [100, 178, "end"], "Beskytter organene i magen. Beina er festet her."],
    laarbein: ["lårbein", [170, 238], [100, 252, "end"], "Kroppens lengste og sterkeste bein."],
    kneskjel: ["kneskål", [222, 280], [288, 266, "start"], "Beskytter kneleddet."],
    skinneben: ["skinnebein", [217, 320], [288, 310, "start"], "Det tykkeste beinet i leggen."],
    leggben: ["leggbein", [173, 322], [100, 318, "end"], "Det tynne beinet på utsiden av leggen."],
    fotben: ["fotbein", [226, 372], [288, 366, "start"], "26 bein i hver fot."]
  },
  tegn: h => {
    const f = h.lin(["#fffaea", "#f1e2bd", "#d9c291"]), f2 = "#dcc798", kant = "#a3834e", B = (p, x = f, w = 1) => fyll(K(p), x, kant, w), s = 1.12, W = [16, 23, 27.5, 30, 31.5, 32.5, 32.5, 31, 28.5, 24.5];
    const par = t => `<g>${t}</g><g transform="scale(-1 1)">${t}</g>`;
    const bak = par(W.map((w, i) => { const y = 62 + i * 5.7; return `<path d="M2 ${r1(y)}Q${r1(w * .8)} ${r1(y - 3)} ${w} ${r1(y + 10)}" fill="none" stroke="#a3834e" stroke-width="3.6" stroke-linecap="round"/><path d="M2 ${r1(y)}Q${r1(w * .8)} ${r1(y - 3)} ${w} ${r1(y + 10)}" fill="none" stroke="#cdb581" stroke-width="2.2" stroke-linecap="round"/>`; }).join("") + [[118, 23, 131], [124, 17, 136]].map(([y, x, z]) => `<path d="M2 ${y}Q${x * .8} ${y - 2} ${x} ${z}" fill="none" stroke="#a3834e" stroke-width="3.2" stroke-linecap="round"/><path d="M2 ${y}Q${x * .8} ${y - 2} ${x} ${z}" fill="none" stroke="#e2cf9f" stroke-width="1.9" stroke-linecap="round"/>`).join(""));
    const for1 = par(W.map((w, i) => { const y = 72 + i * 5.7, st = i < 7 ? 72 + i * 4.6 : 105.5 + (i - 7) * 6.5, sx = i < 7 ? 4 : 11 + (i - 7) * 5.5, mx = w * (i < 7 ? .62 : .62 + (i - 6) * .085), my = y + 9 + i * .7, r = `M${w} ${r1(y)}Q${r1(w * .98)} ${r1(y + 8)} ${r1(mx)} ${r1(my)}`, br = `M${r1(mx)} ${r1(my)}Q${r1(mx * .55 + 2)} ${r1(my - 1)} ${sx} ${r1(st)}`; return bane(br, "#7fa9b3", 3.4) + bane(br, "#d6ecef", 2.2) + bane(r, kant, 4) + bane(r, "#f6ead0", 2.7) + bane(r, "#fff", .8, `opacity=".7" transform="translate(-.4 -.5)"`); }).join(""));
    const virvel = (y, w, hh) => `<path d="M${-w * .5 - 2.6} ${y}L${-w * .5} ${y - hh * .3}V${y + hh * .3}ZM${w * .5 + 2.6} ${y}L${w * .5} ${y - hh * .3}V${y + hh * .3}Z" fill="${f2}" stroke="${kant}" stroke-width=".9" stroke-linejoin="round"/><rect x="${r1(-w / 2)}" y="${r1(y - hh / 2)}" width="${r1(w)}" height="${r1(hh)}" rx="1.8" fill="${f}" stroke="${kant}" stroke-width="1"/>`;
    const rygg = alle(6, i => virvel(47.5 + i * 3.1, 7 + i * .3, 2.6)) + alle(8, i => virvel(102 + i * 4, 9.4, 3.4)) + alle(5, i => virvel(130 + i * 4.6 + .5, 11 + i * .7, 4));
    const haandb = [[70.5, 190, 76.5, 199, 80, 206.5], [68.6, 192, 73, 203, 76.4, 214], [66.6, 192.6, 69.6, 204, 72, 216], [64.6, 192.4, 66.2, 203, 67.4, 214.5], [63, 191, 63, 200.6, 62.8, 209.5]].map(([a, b, c, d, e, g]) => { const x = (c + e) / 2, y = (d + g) / 2; return bane(`M${a} ${b}L${c} ${d}M${c} ${d + .6}L${x} ${y}M${x} ${y + .6}L${e} ${g}`, kant, 3) + bane(`M${a} ${b}L${r1(a + (c - a) * .9)} ${r1(b + (d - b) * .9)}M${c} ${d + .6}L${r1(c + (x - c) * .8)} ${r1(d + (y - d) * .8)}M${x} ${y + .6}L${e} ${g}`, "#fbf1d6", 1.7); }).join("") + [[65, 186.4], [68, 185.6], [70, 187.8], [66.4, 189], [68.6, 190], [63.8, 188.6]].map(([x, y]) => sirk(x, y, 1.7, "#fbf1d6", kant, .8)).join("");
    const fotb = B([[13, 321], [20, 320], [22.5, 326], [21, 331], [13.5, 331], [11.5, 326]]) + [[14, 331, 13, 340], [16.2, 331.5, 16.6, 341], [18.2, 331.5, 20, 341], [20, 331, 23.4, 340], [21.6, 329.6, 26.6, 338]].map(([a, b, c, d]) => bane(`M${a} ${b}L${(a + c) / 2} ${(b + d) / 2}M${(a + c) / 2} ${(b + d) / 2 + .8}L${c} ${d}`, kant, 3.4) + bane(`M${a} ${b}L${(a + c) / 2 - .1} ${(b + d) / 2 - .4}M${(a + c) / 2} ${(b + d) / 2 + .8}L${c} ${d}`, "#fbf1d6", 2)).join("");
    return h.pynt(skygge(200, 389, 58, 5) + `<path d="${kroppD(200, 5, s)}" fill="${h.lin(["#ffd9c0", "#fbcdb0"])}" opacity=".55" stroke="#e2a988" stroke-width="1.4"/>`) + `<g transform="translate(200 5)scale(${s})">` +
      h.d("skulderblad", par(B([[21, 69], [37, 67], [42, 73], [37, 80], [33, 92], [27, 102], [21, 86]], "#dfcb9c"))) + h.d("ribbein", bak) + h.d("ryggrad", rygg) +
      h.d("bekken", B([[-9, 152], [0, 150], [9, 152], [7, 164], [0, 176], [-7, 164]]) + [156, 161, 166].map((y, i) => sirk(-3.4 + i * .6, y, 1, "#8f7340") + sirk(3.4 - i * .6, y, 1, "#8f7340")).join("") + par(`<path fill-rule="evenodd" d="${K([[8, 154], [13, 147], [24, 143.5], [33, 148], [34.5, 156], [30, 166], [31, 175], [28, 184], [22, 192], [16, 198], [11, 194], [2, 187], [1.5, 181], [9, 180], [17, 175], [15, 167], [9, 164]])}${K([[12, 186], [19, 183], [20.5, 189], [16, 194], [12.5, 191]])}" fill="${f}" stroke="${kant}" stroke-width="1"/><path d="M15 151Q24 147 31 153" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7" stroke-linecap="round"/>`)) +
      h.d("ribbein", for1) + h.d("brystben", B([[-5.5, 67], [0, 68.5], [5.5, 67], [4.6, 74], [3.6, 80], [4, 92], [2.6, 101], [0, 107], [-2.6, 101], [-4, 92], [-3.6, 80], [-4.6, 74]])) + h.d("krageben", par(fyll(band([[4, 67.5, 4.2], [13, 66.5, 3], [24, 68, 2.8], [35, 66, 3.6], [40, 67, 4]]), f, kant, 1))) +
      h.d("overarm", par(sirk(41.5, 74, 5.4, f, kant, 1) + knokkel(h, 43, 75, 50.5, 131, 5, 8, 11, f))) + h.d("albuebein", par(knokkel(h, 49.5, 133.5, 64, 184, 3.2, 6, 4.2, f))) + h.d("spolebein", par(knokkel(h, 54.5, 135, 69, 183.5, 3.2, 5, 6.2, f))) + h.pynt(par(haandb)) +
      h.d("laarbein", par(knokkel(h, 34, 181, 20.5, 244, 6.4, 9, 14.5, f) + bane("M29 177L34.5 182", kant, 7) + bane("M29 177L34.5 182", "#f3e6c5", 5.2) + sirk(27.5, 176, 5, f, kant, 1))) + h.d("leggben", par(knokkel(h, 26, 257, 21.5, 320, 2.6, 5, 4.4, f))) + h.d("skinneben", par(knokkel(h, 18.5, 252.5, 16.5, 319, 5.6, 14, 8.6, f))) + h.d("kneskjel", par(oval(20, 246, 4.6, 5, h.rad(["#fffdf4", "#e9d6a8"]), kant, 1))) + h.d("fotben", par(fotb)) +
      h.d("kranium", B([[0, .5], [9, 2.5], [15, 10], [15.5, 20], [12.5, 27], [11.5, 33], [6, 37], [0, 38], [-6, 37], [-11.5, 33], [-12.5, 27], [-15.5, 20], [-15, 10], [-9, 2.5]]) + par(`<path d="${K([[2, 20], [5, 17.6], [9.5, 18], [10.8, 22], [8.5, 25.5], [4, 25.5], [2.2, 23]])}" fill="#4c3a22"/>`) + `<path d="M0 24.5L2.8 30.5Q0 32.5 -2.8 30.5Z" fill="#4c3a22"/><path d="M-11 9Q-6 4.5 1 4.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>`) +
      h.d("kjeve", B([[-12, 29], [-10.5, 29], [-9, 36.5], [0, 38.5], [9, 36.5], [10.5, 29], [12, 29], [11.5, 38], [6, 44.5], [0, 46], [-6, 44.5], [-11.5, 38]]) + `<path d="M-6.5 34.5Q0 36.5 6.5 34.5V39Q0 41 -6.5 39Z" fill="#fff" stroke="${kant}" stroke-width=".7"/><path d="M-6.5 36.7Q0 38.7 6.5 36.7M-4.3 35.2V39.6M-2.1 35.7V40.1M0 35.9V40.3M2.1 35.7V40.1M4.3 35.2V39.6" stroke="${kant}" stroke-width=".6" fill="none"/>`) + `</g>`;
  }
});
// Muskel med fibrer: omriss (punkter), og fibrer fra linjen a–b til linjen c–d
const mus = (h, p, a, b, c, d, n = 6, bue = 0) => { const l = i => { const t = (i + .5) / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, u = c[0] + (d[0] - c[0]) * t, v = c[1] + (d[1] - c[1]) * t, m = (t - .5) * 2 * bue; return `M${r1(x)} ${r1(y)}Q${r1((x + u) / 2 + m)} ${r1((y + v) / 2)} ${r1(u)} ${r1(v)}`; }; const D = K(p); return `<path d="${D}" fill="${h.lin(["#ec7a69", "#cf4b42", "#a93536"])}" stroke="#7d2326" stroke-width="1.2"/>` + h.klipp(`<path d="${D}"/>`, bane(alle(n, l), "#8d2a2c", .9, `opacity=".5"`) + bane(alle(n, i => i % 2 ? "" : l(i)), "#ffb4a2", .8, `opacity=".55" transform="translate(-.9 -.3)"`)); };
const sene = (p, x = "") => fyll(K(p), "#f6eedd", "#b7a27c", .9, x), parr = t => `<g>${t}</g><g transform="scale(-1 1)">${t}</g>`;
const fingerlinjer = parr(bane("M78.5 199Q79 206 76 213M75.5 200Q75.5 208 73 215M72.3 201Q71.8 209 70.5 215.5M66 186Q61 192 62.5 200Q64 203 65.5 200", "#b98264", 1.2));
const MUSKELHUD = "#f3c3a4", MUSKELKANT = "#b98264";
bilde("muskler", {
  navn: "Musklene forfra", b: 400, h: 392, bunn: "kropp",
  deler: {
    ansikt: ["ansiktsmuskler", [190, 32], [134, 26, "end"], "Over 20 små muskler på hver side. De lager ansiktsuttrykk, og tyggemuskelen lukker kjeven."],
    delta: ["skulder-\nmuskelen", [150, 92], [112, 66, "end"], "Deltamuskelen. Løfter armen ut til siden."],
    bryst: ["brystmuskelen", [220, 96], [276, 68, "start"], "Den store brystmuskelen. Trekker armen inn foran kroppen."],
    biceps: ["biceps", [253, 126], [292, 112, "start"], "Bøyer albuen."],
    skraa: ["skrå mage-\nmuskler", [226, 148], [286, 142, "start"], "Vrir og bøyer overkroppen."],
    mage: ["rett\nmagemuskel", [192, 138], [104, 124, "end"], "Bøyer overkroppen framover. Senene mellom delene gir «rutene» på magen."],
    underarm: ["underarms-\nmuskler", [140, 168], [100, 170, "end"], "Beveger hånden og fingrene med lange sener."],
    innside: ["lårets innside", [190, 218], [104, 214, "end"], "Adduktorene. Trekker beina sammen."],
    skredder: ["skredder-\nmuskelen", [224, 212], [294, 186, "start"], "Kroppens lengste muskel. Bøyer hoften og kneet."],
    laar: ["lårmusklene", [227, 246], [288, 262, "start"], "Den firehodede lårmuskelen, quadriceps. Strekker kneet."],
    knesene: ["sene", [178, 278], [104, 282, "end"], "Sener fester musklene til knoklene. De er sterke og strekker seg nesten ikke."],
    skinn: ["skinnleggs-\nmuskelen", [225, 316], [280, 306, "start"], "Løfter foten opp når du går."]
  },
  tegn: h => {
    const m = (...a) => mus(h, ...a);
    return h.pynt(skygge(200, 385, 58, 5) + `<path d="${kroppD(200, 8, 1.1)}" fill="${h.lin([lysere(MUSKELHUD, .2), MUSKELHUD])}" stroke="${MUSKELKANT}" stroke-width="1.6"/>`) + `<g transform="translate(200 8)scale(1.1)">` + h.pynt(fingerlinjer) +
      h.d("ansikt", parr(m([[2, 5], [9, 6], [13, 13], [12, 18], [2, 17]], [2, 5], [11, 7], [2, 18], [13, 18], 5) + m([[12, 24], [16, 25], [14, 34], [9, 40], [7, 38], [9, 31]], [12, 24], [16, 26], [7, 39], [11, 40], 4) + m([[6, 28], [10, 27], [7, 34], [4, 35]], [6, 28], [10, 27], [4, 35], [7, 35], 3) + `<ellipse cx="6.8" cy="20.5" rx="5.4" ry="4" fill="#d9584c" stroke="#7d2326" stroke-width=".9"/><ellipse cx="6.8" cy="20.5" rx="3.1" ry="1.9" fill="#fff" stroke="#7d2326" stroke-width=".7"/><circle cx="6.6" cy="20.5" r="1.5" fill="#4a3324"/>`) + `<path d="M0 17Q2.5 24 3.2 27Q0 30 -3.2 27Q-2.5 24 0 17Z" fill="${MUSKELHUD}" stroke="${MUSKELKANT}" stroke-width=".8"/><ellipse cy="36" rx="6" ry="3.2" fill="#d9584c" stroke="#7d2326" stroke-width=".9"/><path d="M-3.5 36Q0 37.3 3.5 36" stroke="#7d2326" stroke-width="1" fill="none"/>`) +
      h.pynt(parr(m([[8.6, 46], [9, 56], [15, 61], [29, 65], [18, 66], [9, 62], [6, 54]], [8, 46], [9, 50], [22, 66], [29, 64], 5) + m([[8.8, 38], [9, 48], [4.5, 66], [1.5, 67], [4, 54], [6, 44]], [7, 38], [10, 40], [1, 67], [5, 67], 4))) +
      h.d("bryst", parr(m([[1.5, 71], [14, 69], [29, 69], [37, 78], [41, 90], [36, 99], [24, 106], [9, 105], [2, 98]], [1, 68], [1, 108], [40, 84], [41, 92], 11, 0))) + h.d("delta", parr(m([[28, 66], [38, 67], [47, 75], [50.5, 89], [49, 103], [45, 104], [39, 92], [34, 78]], [27, 66], [48, 74], [44, 106], [50, 105], 7, 5))) +
      h.pynt(parr([0, 1, 2, 3].map(i => fyll(`M${38 - i * 1.5} ${102 + i * 7}L${27 - i * .5} ${107 + i * 7}L${35 - i * .8} ${110 + i * 7}Z`, "#d9584c", "#7d2326", 1)).join("") + m([[50.5, 98], [55, 112], [58, 130], [55, 133], [53.5, 118], [50, 106]], [50, 98], [54, 102], [55, 134], [58, 132], 3))) +
      h.d("skraa", parr(m([[17, 110], [27, 109], [32.5, 122], [30.5, 142], [32.5, 153], [22, 163], [16, 158], [15, 130]], [34, 108], [33, 154], [12, 128], [12, 172], 9))) +
      h.d("mage", `<path d="M-15 106Q0 102 15 106L14.5 140Q14 160 4 178H-4Q-14 160 -14.5 140Z" fill="#f6eedd" stroke="#b7a27c" stroke-width="1"/>` + parr([[108, 119, 14, 14], [121, 131, 14, 13.5], [133, 143, 13.5, 13], [145, 175, 13, 4]].map(([a, b, w, v]) => m([[1.5, a], [w * .6, a - .5], [w, a + 1.5], [(w + v) / 2 + (v < 9 ? 2 : .5), (a + b) / 2], [v, b - 1], [v * .5 + .7, b], [1.5, b - .5]], [1, a], [w, a], [1, b], [v, b], 4)).join(""))) +
      h.d("biceps", parr(m([[43.5, 98], [48, 101], [52.5, 114], [53.5, 127], [51, 137], [47, 128], [43, 112]], [42, 98], [49, 100], [50, 138], [52, 138], 5, 4) + sene([[50, 131], [52, 131], [54, 141], [52.5, 141]]))) +
      h.d("underarm", parr(m([[54, 132], [58, 131], [63, 146], [66.5, 164], [68.5, 178], [65.5, 178], [61, 160], [56, 146]], [54, 132], [59, 131], [66, 179], [69, 179], 4, 3) + m([[50, 137], [54, 141], [60, 158], [65, 178], [61.5, 180], [55, 162], [50, 146]], [50, 137], [55, 141], [61, 181], [65, 179], 5, 2) + bane("M62.5 178L66 188M65 177.5L69 187M67.5 177.5L72 186", "#b7a27c", 1.8) + bane("M62.5 178L66 188M65 177.5L69 187M67.5 177.5L72 186", "#f6eedd", 1))) +
      h.d("innside", parr(m([[4, 182], [14, 178], [24, 174], [17, 200], [11, 222], [8.5, 224], [5.5, 202]], [4, 180], [24, 172], [8, 230], [13, 226], 7))) + h.pynt(parr(m([[32.5, 154], [36.5, 166], [38.5, 184], [36, 196], [33, 180], [31, 164]], [32, 154], [35, 160], [35, 198], [38, 194], 3))) +
      h.d("laar", parr(m([[34, 182], [37.5, 194], [35, 218], [31, 238], [26.5, 244], [27, 222], [30, 200]], [34, 180], [38, 192], [26, 246], [31, 242], 5) + m([[14, 212], [19, 224], [19, 240], [16, 247], [10.5, 246], [9.5, 236], [11, 224]], [20, 210], [21, 236], [9, 226], [10, 250], 6) + m([[29, 166], [33.5, 186], [31, 212], [26, 234], [20, 240], [17, 226], [18, 204], [24, 180]], [28, 166], [30, 168], [19, 241], [24, 240], 7, 9))) +
      h.d("skredder", parr(m([[31.5, 156], [33.5, 162], [27, 184], [18, 206], [12, 228], [11.5, 250], [9, 250], [9, 228], [14, 206], [23, 182]], [30, 156], [34, 160], [9, 251], [12, 251], 3))) +
      h.d("knesene", parr(sene([[19, 237], [25, 235], [26, 243], [23.5, 252], [22, 262], [19.5, 262], [17.5, 252], [16.5, 244]]) + oval(20.8, 246, 4, 4.6, "#fffaf0", "#b7a27c", .9))) +
      h.d("skinn", parr(m([[23, 256], [27, 262], [26.5, 280], [22, 302], [18.5, 312], [18.5, 296], [21, 276]], [22, 256], [27, 258], [18, 314], [20, 314], 5, 3) + sene([[18, 308], [20.5, 306], [19, 322], [15.5, 334], [14, 333], [16.5, 320]]))) + h.pynt(parr(m([[28.5, 258], [31, 266], [28.5, 286], [23.5, 308], [22, 306], [26.5, 284]], [28, 256], [31, 262], [21, 310], [24, 310], 3) + m([[9.5, 258], [14.5, 260], [16.5, 276], [13.5, 296], [10, 300], [8.2, 280]], [9, 258], [15, 260], [10, 302], [13, 300], 4, 3) + bane("M19 260Q20 284 15 312", "#e9d6b4", 2.2))) + `</g>`;
  }
});
bilde("musklerbak", {
  navn: "Musklene bakfra", b: 400, h: 392, bunn: "kropp",
  deler: {
    kappe: ["kappemuskelen", [190, 82], [126, 54, "end"], "Trapezius. Trekker skuldrene opp og bakover."],
    delta: ["skulder-\nmuskelen", [249, 94], [284, 60, "start"], "Deltamuskelen. Løfter armen ut til siden."],
    skulderblad: ["muskler på\nskulderbladet", [232, 104], [286, 106, "start"], "Holder skulderleddet på plass og roterer armen."],
    triceps: ["triceps", [146, 124], [104, 112, "end"], "Strekker albuen."],
    rygg: ["den brede\nryggmuskelen", [224, 140], [290, 154, "start"], "Trekker armen ned og bakover, som når du ror eller klatrer."],
    underarm: ["underarms-\nmuskler", [138, 170], [100, 156, "end"], "Strekker håndleddet og fingrene."],
    sete: ["setemuskelen", [180, 202], [104, 206, "end"], "Kroppens største muskel. Strekker hoften når du reiser deg og går i trapper."],
    hamstring: ["hamstrings-\nmusklene", [226, 244], [290, 240, "start"], "Muskler bak på låret. De bøyer kneet."],
    legg: ["leggmuskelen", [172, 306], [104, 292, "end"], "Løfter hælen, så du kan gå og hoppe."],
    akilles: ["akillessenen", [219, 354], [282, 336, "start"], "Kroppens tykkeste sene. Fester leggmusklene til hælbeinet."]
  },
  tegn: h => {
    const m = (...a) => mus(h, ...a);
    return h.pynt(skygge(200, 385, 58, 5) + `<path d="${kroppD(200, 8, 1.1)}" fill="${h.lin([lysere(MUSKELHUD, .2), MUSKELHUD])}" stroke="${MUSKELKANT}" stroke-width="1.6"/>`) + `<g transform="translate(200 8)scale(1.1)">` + h.pynt(fingerlinjer) + h.pynt(fyll("M0 1.6C12 1.6 18 12 17 23Q16 33 11 40Q6 44 0 44T-11 40Q-16 33 -17 23C-18 12 -12 1.6 0 1.6Z", h.rad(["#8a5a3a", "#5d3a24"]), "#3f2617", 1.2) + bane("M-10 12Q-4 6 4 7M-12 22Q-6 14 0 13M8 14Q12 20 11 30", "#b07d56", 1.3, `opacity=".6"`)) +
      h.d("rygg", `<path d="M0 118Q12 134 16 150L4 166H-4L-16 150Q-12 134 0 118Z" fill="#f6eedd" stroke="#b7a27c" stroke-width="1"/>` + parr(m([[2, 112], [14, 98], [27, 97], [38, 92], [40, 102], [35, 118], [31, 136], [24, 148], [14, 151], [10, 136], [3, 122]], [1, 104], [15, 154], [40, 90], [40, 100], 11))) + h.pynt(parr(m([[16, 151], [25, 149], [31, 139], [32.5, 153], [26, 156]], [17, 151], [30, 138], [18, 158], [33, 154], 5))) +
      h.d("skulderblad", parr(m([[19, 82], [32, 74], [42, 82], [39, 92], [27, 95], [20, 92]], [18, 80], [21, 96], [42, 78], [42, 88], 6) + m([[24, 95], [40, 90], [38, 97], [27, 102]], [24, 95], [26, 102], [40, 89], [39, 96], 3))) +
      h.d("kappe", parr(m([[.8, 40], [6, 44], [9, 55], [18, 62], [33, 66], [38, 70], [30, 76], [19, 82], [9, 98], [.8, 118]], [0, 36], [0, 120], [40, 64], [28, 80], 13)) + sene([[0, 58], [3, 64], [2.4, 72], [0, 77], [-2.4, 72], [-3, 64]])) + h.d("delta", parr(m([[29, 72], [38, 67], [47, 75], [50.5, 89], [49, 103], [45, 104], [42, 90], [35, 78]], [29, 74], [47, 70], [45, 106], [50, 105], 7, 4))) +
      h.d("triceps", parr(m([[42, 92], [46, 104], [50, 102], [54.5, 114], [55.5, 126], [50, 122], [44, 112]], [42, 92], [51, 98], [48, 126], [56, 128], 6, 3) + m([[42, 100], [46, 112], [49, 124], [50, 136], [46, 128], [42.5, 114]], [41, 98], [44, 100], [48, 136], [51, 136], 3) + sene([[47.5, 116], [51, 118], [55, 130], [53, 138], [49.5, 128]]))) +
      h.d("underarm", parr(m([[56, 129], [60, 138], [65, 158], [68, 176], [65, 177], [60, 158], [55, 142]], [55, 130], [59, 134], [65, 179], [68, 178], 4, 2) + m([[51, 138], [55, 142], [60, 160], [64, 178], [61, 180], [54, 160], [50, 146]], [50, 138], [55, 142], [61, 181], [64, 179], 4, 2) + bane("M62 178L66.5 190M64.5 177.5L70 189M67 177L73 187", "#b7a27c", 1.8) + bane("M62 178L66.5 190M64.5 177.5L70 189M67 177L73 187", "#f6eedd", 1))) +
      h.d("sete", parr(m([[14, 154], [27, 157], [33, 155], [36.5, 168], [37, 178], [28, 168], [18, 160]], [16, 152], [35, 154], [34, 178], [38, 180], 5) + m([[1.5, 168], [10, 157], [22, 162], [34, 174], [37, 186], [31, 194], [18, 198], [6, 194], [1.5, 184]], [2, 160], [2, 200], [38, 178], [36, 200], 10))) +
      h.d("hamstring", parr(m([[34, 194], [37, 202], [34, 222], [31.5, 240], [29, 236], [30, 214]], [33, 194], [37, 198], [30, 242], [32, 242], 3) + m([[22, 198], [31, 195], [31, 216], [29, 238], [29.5, 252], [26.5, 254], [23, 234], [20.5, 214]], [21, 198], [31, 196], [27, 256], [30, 254], 6, 2) + m([[10, 197], [21, 198], [20.5, 218], [18, 238], [12.5, 254], [10, 252], [10, 232], [8, 212]], [9, 197], [21, 198], [10, 256], [13, 256], 6, 2) + m([[5, 194], [9, 198], [8.5, 216], [7, 214]], [5, 194], [9, 196], [7, 218], [9, 218], 2))) +
      h.d("legg", parr(m([[20.5, 250], [27, 254], [31, 268], [28.5, 286], [22, 294], [19.5, 278]], [20, 250], [28, 252], [20, 297], [27, 295], 6, 4) + m([[19.5, 250], [13, 254], [8.8, 270], [10, 288], [16, 298], [19.5, 278]], [12, 252], [20, 250], [12, 299], [19, 297], 6, 4) + m([[28.5, 288], [26, 302], [21.5, 312], [21, 298]], [22, 290], [29, 286], [20, 314], [24, 312], 3) + m([[10, 292], [15, 302], [14, 314], [10.5, 310]], [10, 290], [15, 298], [11, 314], [15, 314], 3))) +
      h.d("akilles", parr(sene([[17, 297], [21, 293], [20, 310], [18.5, 326], [19.5, 334], [12.5, 334], [13.5, 326], [15.5, 312]]))) + `</g>`;
  }
});
// Vinkelen i albuen: følger glideren, og svinger rolig mellom 0 og 130 grader når modellen spilles av
const armV = (o, t) => t ? 65 - 65 * cos(Math.acos(1 - o.v / 65) + t * 1.4) : o.v;
sim("arm", {
  navn: "Musklene som bøyer og strekker armen", b: 400, h: 300, bunn: "kropp",
  styr: { v: ["Bøy i albuen", 0, 130, 5, "°"] }, start: { v: 40 }, tid: () => Infinity,
  verdi: o => ({ vinkel: o.v, biceps: Math.round(26 - o.v * .07), triceps: Math.round(24 + o.v * .06) }),
  les: (o, t) => { const v = armV(o, t), n = t ? armV(o, t + .05) - v : 0, k = v / 130, l = x => x < .35 ? "lang og tynn" : x < .65 ? "middels lang" : "kort og tykk"; return [["Bøy", Math.round(v) + "°"], ["Biceps", l(k)], ["Triceps", l(1 - k)], ["Nå trekker", !n ? "–" : n > 0 ? "biceps" : "triceps"]]; },
  tegn: (h, o, t) => {
    const v = armV(o, t), k = v / 130, n1 = t ? armV(o, t + .05) - v : 0, S = [66, 112], E = [206, 176], a0 = atan2(64, 140), u = [cos(a0), sin(a0)], n = [sin(a0), -cos(a0)], a = a0 - v * PI / 180, f = [cos(a), sin(a)], m = [sin(a), -cos(a)];
    const P = (x, y) => [S[0] + u[0] * x + n[0] * y, S[1] + u[1] * x + n[1] * y], Q = (x, y) => [E[0] + f[0] * x + m[0] * y, E[1] + f[1] * x + m[1] * y], w = (p, b) => [...p, b], hud = HUD[0], hk = "#c98f68", hg = "#f3c7a2";
    const over = band([w(P(-26, 2), 88), w(P(10, 2), 80), w(P(64, 2 + 3 * k), 72 + 8 * Math.abs(k - .5)), w(P(118, 0), 54), w(P(150, 0), 44)]), under = band([w(Q(-8, 0), 46), w(Q(18, 1), 52), w(Q(46, 1), 48), w(Q(90, 0), 33), w(Q(122, 0), 26)]);
    const arm = `<g transform="translate(${r1(Q(118, 0)[0])} ${r1(Q(118, 0)[1])})rotate(${r1(a * 180 / PI)})">`, knok = (p, q, b, c, d) => { const g = s => [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s]; return fyll(band([w(g(0), c), w(g(.05), c), w(g(.16), b), w(g(.5), b * .9), w(g(.84), b), w(g(.95), d), w(g(1), d)]), h.lin(["#fffaea", "#ecd9ae"]), "#a3834e", 1.5); };
    const muskel = (pk, L, B) => { const c = K(pk, false, .4), mid = pk[2], x0 = pk[1], x1 = pk[3], g = s => { const q = 1 - s; return [q * q * x0[0] + 2 * q * s * (2 * mid[0] - (x0[0] + x1[0]) / 2) + s * s * x1[0], q * q * x0[1] + 2 * q * s * (2 * mid[1] - (x0[1] + x1[1]) / 2) + s * s * x1[1]]; }; const kr = fra(9, i => w(g(i / 8), Math.max(3, B * Math.pow(sin(PI * (i + .4) / 8.8), .7)))), D = band(kr); const fib = alle(5, i => { const s = (i - 2) / 2.6; const lin = kr.map((q, j) => { const e = kr[Math.min(8, j + 1)], b = kr[Math.max(0, j - 1)], l = hyp(e[0] - b[0], e[1] - b[1]) || 1; return [q[0] - (e[1] - b[1]) / l * q[2] / 2 * s, q[1] + (e[0] - b[0]) / l * q[2] / 2 * s]; }); return bane(K(lin, false), i % 2 ? "#ffb4a2" : "#8d2a2c", 1.3, `opacity=".5"`); }); return bane(c, "#b7a27c", 9) + bane(c, "#f6eedd", 6.4) + fyll(D, h.lin(["#ee7e6c", "#cf4b42", "#a93536"]), "#7d2326", 1.8) + fib; };
    const bic = [P(-6, 14), P(20 + 6 * k, 19), P(68 - 6 * k, 22 + 5 * k), P(116 - 22 * k, 16 + 3 * k), Q(30, 5)], tri = [P(4, -12), P(24 - 6 * k, -17), P(70, -20 - 5 * (1 - k)), P(112 + 6 * k, -14), Q(-15, -9)];
    const navn = (p, s) => `<text x="${r1(p[0])}" y="${r1(p[1])}" text-anchor="middle" font-size="15" font-weight="700" fill="#3b2a30" stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" transform="rotate(${r1(a0 * 57.3)} ${r1(p[0])} ${r1(p[1])})">${s}</text>`;
    const drag = (p, s) => { const x = [p[0] - u[0] * 46, p[1] - u[1] * 46], y = [p[0] + u[0] * 46, p[1] + u[1] * 46], i = q => [q[0] + (p[0] - q[0]) * .55, q[1] + (p[1] - q[1]) * .55]; return pil([x, i(x)], "#1f6fb5", 4.5) + pil([y, i(y)], "#1f6fb5", 4.5); };
    return `<g>${fyll("M-10 -10H60Q84 20 78 62L88 150Q70 190 56 310H-10Z", h.lin([lysere("#5b8fd6", .2), "#5b8fd6"]), "#2f5a98", 2)}</g>` + fyll(under, hg, hk, 4) + arm + fyll(K([[-6, -12], [8, -16], [26, -18], [40, -14], [45, 0], [42, 14], [28, 19], [8, 15], [-6, 12]]), hg, hk, 2) + `</g>` + fyll(over, hg, hk, 4) + fyll(under, hg) + fyll(over, hg) +
      // Knoklene
      fyll(K([[S[0] - 40, S[1] - 34], [S[0] - 8, S[1] - 24], [S[0] - 14, S[1] - 4], [S[0] - 12, S[1] + 12], [S[0] - 34, S[1] + 40], [S[0] - 58, S[1] + 60], [S[0] - 60, S[1] - 10]]), "#ecd9ae", "#a3834e", 1.5) +
      knok(Q(-2, -6), Q(116, -6), 7, 15, 9) + fyll(K([Q(-15, -8), Q(-13, 3), Q(-6, 6), Q(4, 1), Q(2, -13), Q(-8, -15)]), "#f7ebcb", "#a3834e", 1.5) + knok(Q(10, 6), Q(118, 5), 7, 12, 13) + knok(P(6, 0), P(148, 0), 11, 24, 24) + sirk(...S, 14, h.rad(["#fffdf4", "#ecd9ae"]), "#a3834e", 1.5) + sirk(...E, 10, h.rad(["#eefafd", "#b9dce6"]), "#6e9aa6", 1.4) +
      muskel(tri, 0, 37 - 16 * k) + muskel(bic, 0, 23 + 20 * k) +
      // Hånden, knyttet
      arm + fyll(K([[2, 0], [16, 3], [30, 4], [33, 12], [28, 19], [10, 17], [0, 10]]), hud, hk, 1.6) + bane("M14 3Q12 10 14 17M24 4Q22 11 24 18", hk, 1.4) + fyll(band([[4, -9, 13], [18, -6, 12], [30, -2, 11]]), hud, hk, 1.6) + `</g>` +
      `<path d="M${r1(E[0] + 34 * cos(a0))} ${r1(E[1] + 34 * sin(a0))}A34 34 0 0 0 ${r1(E[0] + 34 * f[0])} ${r1(E[1] + 34 * f[1])}" fill="none" stroke="#3b3350" stroke-width="${v > 4 ? 2.4 : 0}" stroke-dasharray="4 4"/>` +
      (n1 > .01 ? drag(P(62, 54)) : n1 < -.01 ? drag(P(66, -52)) : "") + navn(P(n1 > .01 ? 60 : 44, n1 > .01 ? 72 : 54), "biceps") + navn(P(70, n1 < -.01 ? -78 : -60), "triceps");
  }
});
// Gjennomskåret knokkel: svampaktig bein inni, tett bein ytterst
const svamp = (h, D, { frø = 7, kant = 11, farge = "#f6dfb6", hull = "#d9a878", boks = [0, 0, 400, 400], n = 160 } = {}) => { const r = tilfeldig(frø); return h.klipp(`<path d="${D}"/>`, `<path d="${D}" fill="${farge}"/>` + alle(n, () => `<ellipse cx="${r1(boks[0] + r.tall() * boks[2])}" cy="${r1(boks[1] + r.tall() * boks[3])}" rx="${r1(1.8 + r.tall() * 2.4)}" ry="${r1(1.2 + r.tall() * 1.6)}" fill="${hull}" opacity=".75"/>`) + bane(D, "#fbf3df", kant * 2)) + fyll(D, "none", "#a3834e", 1.8); };
const baand = (d, w, f = "#f3e4c4", k = "#b49463") => bane(d, k, w + 2.4) + bane(d, f, w) + bane(d, k, 1, `opacity=".5" stroke-dasharray="14 5"`);
bilde("ledd", {
  navn: "Kneleddet skåret gjennom, sett fra siden", b: 400, h: 330, bunn: "kropp",
  deler: {
    laarbein: ["lårbein", [206, 52], [392, 34, "end"], "Knokkelen i låret. Enden er rund, så den kan rulle i leddet."],
    sene: ["sene", [131, 78], [8, 40, "start"], "Fester den store lårmuskelen til kneskålen."],
    kneskaal: ["kneskål", [126, 130], [8, 100, "start"], "Beskytter leddet og gir lårmuskelen bedre kraft."],
    brusk: ["brusk", [247, 171], [392, 106, "end"], "Glatt og støtdempende. Dekker endene av knoklene, så de ikke gnis mot hverandre."],
    vaeske: ["leddvæske", [148, 112], [8, 158, "start"], "Smører leddet og gir brusken næring."],
    menisk: ["menisk", [260, 200], [392, 196, "end"], "En halvmåne av brusk som fordeler vekten og demper støt."],
    kapsel: ["leddkapsel", [277, 160], [392, 150, "end"], "En hinne rundt leddet som holder på leddvæsken."],
    leddbaand: ["leddbånd", [138, 208], [8, 232, "start"], "Sterkt bånd fra knokkel til knokkel. Dette går fra kneskålen til skinnebeinet."],
    skinnebein: ["skinnebein", [204, 286], [392, 304, "end"], "Den største knokkelen i leggen."]
  },
  tegn: h => {
    const fem = K([[178, -12, 1], [176, 60], [168, 98], [151, 126], [148, 156], [165, 180], [196, 189], [228, 183], [254, 163], [259, 134], [246, 106], [233, 60], [232, -12, 1]]), tib = K([[148, 212], [172, 209], [196, 212], [226, 209], [254, 213], [257, 228], [240, 256], [231, 292], [233, 346, 1], [178, 346, 1], [177, 296], [162, 262], [147, 238]]), b1 = K([[149, 124], [146, 156], [164, 182], [196, 191.5], [229, 185], [256, 164], [261, 136]], false), b2 = K([[150, 210], [172, 206.5], [196, 209.5], [226, 206.5], [252, 210.5]], false);
    const brusk = (d, w) => bane(d, "#6e9aa6", w + 2.4) + bane(d, BRUSK, w) + bane(d, "#fff", 1.8, `opacity=".7"`);
    return h.pynt(fyll("M92 -4Q84 60 88 104Q82 150 92 190Q104 240 112 334H322Q334 270 312 214Q298 176 312 120Q326 60 322 -4Z", h.lin(["#fbd6b8", "#f2bb95"], 0), "#c98f68", 2) + fyll(K([[104, -10], [98, 50], [104, 78], [122, 90], [138, 70], [150, 40], [156, -10]]), h.lin(["#e8705f", "#b93c3a"], 0), "#7d2326", 1.6) + fyll(K([[256, -10], [262, 50], [270, 96], [284, 118], [298, 96], [306, 40], [304, -10]]), h.lin(["#e8705f", "#b93c3a"], 0), "#7d2326", 1.6) + fyll(K([[272, 214], [292, 206], [308, 236], [312, 290], [306, 346], [250, 346], [252, 290], [262, 246]]), h.lin(["#e8705f", "#b93c3a"], 0), "#7d2326", 1.6) + bane("M118 0Q112 40 118 80M134 0Q128 36 128 70M276 0Q280 50 286 100M292 0Q292 50 290 100M284 224Q288 270 280 330M296 240Q300 290 292 330", "#8d2a2c", 1.3, `opacity=".5"`) + fyll(K([[136, 166], [146, 176], [146, 204], [150, 232], [142, 226], [130, 184]]), FETT, "#c99f3c", 1.4) + alle(7, i => sirk(138 + i % 2 * 5, 180 + i * 7, 3.4, "#ffe9ab", "#dcb65a", .8))) +
      h.d("vaeske", fyll(K([[140, 82], [156, 84], [166, 100], [240, 108], [264, 122], [276, 160], [272, 200], [262, 216], [146, 216], [140, 196], [146, 166], [143, 130], [138, 104]]), h.lin(["#c4ecfb", "#8fd0ee"]), "", 0)) + h.d("kapsel", bane("M140 82Q152 80 160 92M264 118Q282 158 274 200Q270 212 260 220M140 168Q144 186 142 214", "#9c5a4c", 6.4) + bane("M140 82Q152 80 160 92M264 118Q282 158 274 200Q270 212 260 220M140 168Q144 186 142 214", "#e8a793", 4)) +
      h.d("laarbein", svamp(h, fem, { boks: [140, 40, 130, 150], n: 190 }) + h.klipp(`<path d="${fem}"/>`, fyll("M193 -12H219V52Q206 74 193 52Z", "#ffd97a", "#c99f3c", 1.4))) + h.d("skinnebein", svamp(h, tib, { frø: 9, boks: [140, 206, 130, 100], n: 130 }) + h.klipp(`<path d="${tib}"/>`, fyll("M192 346V296Q206 276 219 296V346Z", "#ffd97a", "#c99f3c", 1.4))) +
      h.d("brusk", brusk(b1, 7) + brusk(b2, 6)) + h.d("menisk", fyll(K([[140, 190], [150, 184], [174, 200], [166, 205], [142, 206]]), "#8fb7c9", "#4c7788", 1.5) + fyll(K([[272, 188], [260, 182], [226, 201], [234, 205], [270, 207]]), "#8fb7c9", "#4c7788", 1.5)) +
      h.d("sene", baand("M130 66Q124 84 124 106", 12)) + h.d("leddbaand", baand("M124 156Q128 200 150 244", 12)) + h.d("kneskaal", svamp(h, K([[126, 98], [137, 104], [141, 128], [137, 152], [125, 161], [114, 148], [109, 126], [114, 106]]), { frø: 3, kant: 5, boks: [108, 98, 34, 64], n: 40 })) + h.d("brusk", brusk("M138.5 108Q143.5 128 138.5 150", 4)) + h.pynt(bane("M100 60Q94 110 96 150", "#fff", 4, `opacity=".4"`));
  }
});
bilde("kne", {
  navn: "Kneleddet forfra, uten kneskål", b: 400, h: 330, bunn: "kropp",
  deler: {
    laarbein: ["lårbein", [200, 60], [8, 30, "start"], "Den nederste enden har to runde deler."],
    fremre: ["fremre korsbånd", [209, 202], [392, 72, "end"], "Hindrer at skinnebeinet sklir framover. Kan ryke ved vridninger i fotball, håndball og på ski."],
    bakre: ["bakre korsbånd", [211, 156], [392, 30, "end"], "Hindrer at skinnebeinet sklir bakover."],
    brusk: ["brusk", [128, 169], [8, 100, "start"], "Glatt overflate på endene av knoklene."],
    menisk: ["menisk", [128, 201], [8, 160, "start"], "Det er to i hvert kne. De demper støt og gjør at knoklene passer bedre sammen."],
    ytre: ["ytre\nsidebånd", [113, 228], [8, 212, "start"], "Holder leddet stabilt på utsiden."],
    indre: ["indre\nsidebånd", [281, 200], [392, 156, "end"], "Holder leddet stabilt på innsiden."],
    skinnebein: ["skinnebein", [206, 288], [392, 300, "end"], "Den tykke knokkelen i leggen."],
    leggbein: ["leggbein", [114, 280], [8, 300, "start"], "Den tynne knokkelen på utsiden av leggen."]
  },
  tegn: h => {
    const g = h.lin(["#fffaea", "#f1e2bd", "#dcc798"], 0), kant = "#a3834e", br = d => bane(d, "#6e9aa6", 11.4) + bane(d, BRUSK, 9) + bane(d, "#fff", 2, `opacity=".7" transform="translate(0 -1.5)"`);
    return h.pynt(fyll("M96 -4Q88 60 92 110Q80 160 90 214Q98 260 96 334H304Q300 260 312 212Q318 160 306 110Q310 60 304 -4Z", h.lin(["#fbd6b8", "#f2bb95"], 0), "#c98f68", 2)) + h.d("bakre", baand("M213 146Q206 172 192 206", 11, "#e3cfa6")) +
      h.d("leggbein", fyll(K([[114, 224], [127, 230], [128, 246], [121, 262], [122, 300], [124, 346, 1], [106, 346, 1], [105, 300], [106, 260], [101, 244], [103, 230]]), g, kant, 1.8)) + h.d("skinnebein", fyll(K([[126, 214], [158, 209], [186, 213], [200, 205], [214, 213], [242, 209], [274, 214], [277, 232], [256, 254], [236, 292], [235, 346, 1], [166, 346, 1], [164, 292], [144, 254], [123, 232]]), g, kant, 1.8) + bane("M186 236Q200 254 214 236M200 252V300", kant, 1.5, `opacity=".45"`) + bane("M176 280V326", "#fff", 5, `opacity=".6"`)) + h.d("brusk", br("M132 210Q158 206 184 210M216 210Q242 206 268 210")) +
      h.d("laarbein", fyll(K([[168, -12, 1], [170, 46], [160, 82], [132, 106], [120, 136], [127, 168], [152, 182], [178, 174], [190, 152], [200, 140], [210, 152], [222, 174], [248, 182], [273, 168], [280, 136], [268, 106], [240, 82], [230, 46], [232, -12, 1]]), g, kant, 1.8) + bane("M180 10V56", "#fff", 6, `opacity=".6"`) + bane("M170 104Q200 122 230 104", kant, 1.5, `opacity=".4"`)) + h.d("brusk", br(K([[121, 146], [128, 169], [152, 183], [177, 175], [188, 156]], false)) + br(K([[279, 146], [272, 169], [248, 183], [223, 175], [212, 156]], false))) +
      h.d("menisk", fyll(K([[120, 194], [132, 190], [152, 196], [182, 200], [180, 205], [152, 206], [122, 207]]), "#8fb7c9", "#4c7788", 1.6) + fyll(K([[280, 194], [268, 190], [248, 196], [218, 200], [220, 205], [248, 206], [278, 207]]), "#8fb7c9", "#4c7788", 1.6)) +
      h.d("fremre", baand("M188 150Q200 176 212 210", 12)) + h.d("ytre", baand("M119 138Q108 188 113 236", 9)) + h.d("indre", baand("M281 138Q288 196 268 252", 13));
  }
});
bilde("knokkel", {
  navn: "En knokkel skåret gjennom", b: 400, h: 250, bunn: "kropp",
  deler: {
    brusk: ["leddbrusk", [28, 116], [8, 30, "start"], "Glatt lag som dekker enden i et ledd."],
    svamp: ["svampaktig\nbein", [72, 104], [112, 24, "start"], "Lett og sterkt, med mange små hulrom."],
    rod: ["rød beinmarg", [340, 122], [392, 40, "end"], "Lager røde blodceller, hvite blodceller og blodplater."],
    kompakt: ["tett bein", [176, 157], [150, 232, "middle"], "Det harde ytterste laget, med kalsium og fosfat."],
    marg: ["gul beinmarg", [200, 124], [214, 62, "middle"], "Inneholder mest fett."],
    hinne: ["beinhinne", [246, 172], [262, 232, "middle"], "Tynn hinne med nerver og blodårer. Her vokser knokkelen i tykkelsen."],
    aare: ["blodåre", [118, 184], [8, 214, "start"], "Knokler er levende og trenger oksygen og næring."]
  },
  tegn: h => {
    const D = K([[30, 92], [52, 76], [82, 82], [112, 94], [160, 95], [240, 95], [290, 93], [322, 78], [352, 72], [376, 92], [378, 120], [366, 134], [376, 156], [360, 176], [330, 174], [296, 158], [240, 153], [160, 153], [110, 156], [84, 174], [54, 176], [28, 156], [24, 122]]), r = tilfeldig(4);
    return h.pynt(skygge(200, 196, 170, 8)) + h.d("hinne", bane("M112 93Q200 97 292 92M112 157Q200 152 292 159", "#b06a58", 9) + bane("M112 93Q200 97 292 92M112 157Q200 152 292 159", "#f3b9a8", 6)) +
      h.d("svamp", svamp(h, D, { boks: [20, 70, 360, 110], n: 420, kant: 7, hull: "#d98a72" })) + h.d("kompakt", h.klipp(`<path d="${D}"/>`, bane("M100 92Q200 98 300 90M100 160Q200 150 300 162", "#fbf3df", 22) + bane("M104 101Q200 109 296 99M104 150Q200 139 296 152", "#cdb27a", 1.3)) + fyll(D, "none", "#a3834e", 2)) +
      h.d("marg", fyll(K([[96, 124], [112, 112], [150, 109], [250, 109], [290, 111], [304, 124], [290, 139], [250, 140], [150, 140], [112, 138]]), h.lin(["#ffe9a8", "#ffd462", "#efb93f"]), "#c99f3c", 1.6) + alle(26, i => sirk(114 + r.tall() * 176, 114 + r.tall() * 21, 2.4 + r.tall() * 2, "#fff0bd", "#e2b548", .7, `opacity=".85"`))) +
      h.d("rod", oval(341, 123, 28, 38, "#eb9a86", "", 0, `opacity=".7"`) + alle(46, i => { const a = r.tall() * 2 * PI, q = Math.sqrt(r.tall()), x = 341 + cos(a) * 26 * q, y = 123 + sin(a) * 36 * q; return sirk(x, y, 3 + r.tall() * 1.6, i % 5 ? "#d8413c" : "#efe6fa", i % 5 ? "#8f2320" : "#8a5fc0", .8); })) +
      h.d("brusk", bane(K([[48, 74], [28, 92], [21, 122], [26, 157], [50, 178]], false), "#6e9aa6", 10.4) + bane(K([[48, 74], [28, 92], [21, 122], [26, 157], [50, 178]], false), BRUSK, 8) + bane(K([[356, 70], [379, 90], [381, 120], [369, 134], [379, 157], [364, 178]], false), "#6e9aa6", 10.4) + bane(K([[356, 70], [379, 90], [381, 120], [369, 134], [379, 157], [364, 178]], false), BRUSK, 8)) +
      h.d("aare", ror("M96 208Q112 196 122 180T138 158Q142 148 146 138", 6, ROD) + bane("M146 138Q160 122 184 124M146 138Q136 126 118 126", ROD, 3)) + h.d("hinne", fyll(K([[232, 156], [292, 158], [290, 166], [268, 172], [252, 182], [238, 176]]), "#f7c9ba", "#b06a58", 1.6) + bane("M244 168Q262 166 280 163M248 174Q256 172 264 168", ROD, 1.4)) + h.pynt(bane("M112 96Q200 100 290 95", "#fff", 3, `opacity=".7"`));
  }
});
/* ---------- Hjernen og nervene ---------- */
// Bølget strek langs en linje, som vindingene i hjernebarken
const vind = (p, amp = 3.4, per = 13, fase = 0) => { const q = langs(p, per / 2); return K(q.map((a, i) => { const b = q[Math.min(q.length - 1, i + 1)], c = q[Math.max(0, i - 1)], l = hyp(b[0] - c[0], b[1] - c[1]) || 1, s = i % 2 ? 0 : ((i / 2 + fase) % 2 ? amp : -amp); return [a[0] - (b[1] - c[1]) / l * s, a[1] + (b[0] - c[0]) / l * s]; }), false); };
const vinding = (h, D, linjer, f, w = 15) => { const k = mork(f, .42), l = lysere(f, .34); return h.klipp(`<path d="${D}"/>`, `<path d="${D}" fill="${mork(f, .16)}"/>` + linjer.map((q, i) => { const d = vind(q, 2.8, 19, i); return bane(d, k, w + 3) + bane(d, f, w) + bane(d, l, w * .32, `opacity=".85" transform="translate(-1.6 -2)"`); }).join("")) + fyll(D, "none", mork(f, .5), 1.8); };
const HJERNE = {
  panne: [[[196, 27], [150, 33], [124, 44], [86, 72], [64, 112], [62, 150], [70, 168], [92, 176], [114, 170], [150, 156], [168, 149], [176, 100], [188, 62]], [[[66, 164], [70, 112], [92, 76], [130, 50], [172, 36]], [[84, 170], [87, 120], [108, 90], [138, 68], [166, 56]], [[104, 170], [104, 128], [124, 106], [156, 86]], [[124, 164], [124, 138], [152, 116]], [[142, 156], [150, 136]], [[185, 34], [178, 66], [167, 102], [159, 148]]], "#f2a09c"],
  isse: [[[196, 27], [222, 28], [270, 42], [297, 61], [290, 104], [286, 132], [256, 134], [232, 122], [196, 140], [168, 149], [176, 100], [188, 62]], [[[204, 34], [197, 66], [186, 102], [178, 144]], [[222, 36], [266, 50], [292, 68]], [[214, 58], [252, 68], [288, 88]], [[210, 82], [244, 88], [286, 108]], [[202, 108], [232, 104], [262, 118], [286, 126]], [[196, 130], [222, 118]]], "#f4c684"],
  tinning: [[[114, 170], [150, 156], [168, 149], [196, 140], [232, 122], [256, 134], [286, 132], [280, 160], [270, 189], [214, 204], [170, 212], [136, 206], [118, 188]], [[[118, 178], [160, 164], [200, 149], [234, 132], [280, 142]], [[126, 194], [166, 181], [206, 167], [244, 152], [280, 158]], [[142, 206], [176, 197], [214, 185], [250, 170], [276, 174]], [[176, 212], [214, 201], [262, 190]]], "#9ccf9d"],
  nakke: [[[297, 61], [308, 70], [330, 108], [336, 146], [322, 176], [290, 188], [270, 189], [280, 160], [286, 132], [290, 104]], [[[300, 68], [322, 106], [328, 146], [314, 172], [276, 185]], [[294, 88], [308, 116], [311, 146], [296, 164], [276, 172]], [[290, 112], [295, 138], [282, 154]]], "#9db4ea"]
};
const lillehjernen = h => { const D = K([[240, 202], [270, 191], [306, 190], [325, 204], [319, 228], [292, 245], [262, 242], [243, 226]]); return h.klipp(`<path d="${D}"/>`, `<path d="${D}" fill="#c6a0dc"/>` + alle(9, i => bane(`M236 ${200 + i * 5.4}Q280 ${190 + i * 7.2} 332 ${196 + i * 5}`, "#7c4f9a", 1.5) + bane(`M236 ${202 + i * 5.4}Q280 ${192 + i * 7.2} 332 ${198 + i * 5}`, "#ecd9f7", 1.1))) + fyll(D, "none", "#6b3f88", 1.8); };
const HJERNESTAMME = K([[194, 200], [228, 196], [242, 212], [241, 238], [232, 262], [231, 324, 1], [209, 324, 1], [208, 266], [192, 248], [184, 222]]);
const hjerneUt = (h, k) => k("stamme", fyll(HJERNESTAMME, h.lin(["#f0d0ad", "#dcae80", "#c4915f"], 0), "#8a5f35", 1.8) + bane("M190 236Q212 246 238 240M196 222Q214 230 240 224", "#8a5f35", 1.3, `opacity=".45"`)) + k("lille", lillehjernen(h)) + ["tinning", "nakke", "isse", "panne"].map(n => k(n, vinding(h, K(HJERNE[n][0]), HJERNE[n][1], HJERNE[n][2]))).join("");
bilde("hjerne", {
  navn: "Hjernen sett fra siden", b: 400, h: 326, bunn: "kropp",
  deler: {
    panne: ["pannelappen", [110, 98], [8, 28, "start"], "Planlegging, vilje, personlighet og bevegelser."],
    isse: ["isselappen", [246, 78], [284, 18, "start"], "Berøring, smerte og hvor kroppen er."],
    nakke: ["nakkelappen", [316, 118], [392, 58, "end"], "Tolker det du ser."],
    tinning: ["tinninglappen", [152, 186], [8, 238, "start"], "Hørsel, språk og hukommelse."],
    lille: ["lillehjernen", [280, 222], [392, 312, "end"], "Balanse og jevne, nøyaktige bevegelser."],
    stamme: ["hjernestammen", [214, 246], [8, 296, "start"], "Styrer pusten, hjerterytmen og søvnen, uten at du tenker på det."]
  },
  tegn: h => hjerneUt(h, (n, s) => h.d(n, s))
});
bilde("hjernekart", {
  navn: "Hva de ulike delene av hjernebarken gjør", b: 400, h: 326, bunn: "kropp",
  deler: {
    planer: ["planer og valg", [82, 112], [8, 56, "start"], "Den fremste delen av pannelappen er ikke ferdig utviklet før du er midt i 20-årene."],
    beveg: ["bevegelse", [175, 74], [128, 20, "middle"], "Den motoriske barken. Venstre side styrer høyre side av kroppen."],
    foles: ["berøring", [195, 74], [246, 18, "middle"], "Den sensoriske barken. Leppene og fingrene har størst plass."],
    tale: ["tale", [132, 146], [8, 216, "start"], "Brocas område. Sitter på venstre side hos de fleste."],
    spraak: ["forstå språk", [250, 146], [392, 52, "end"], "Wernickes område. Sitter på venstre side hos de fleste."],
    horsel: ["hørsel", [196, 160], [84, 262, "middle"], "Hørselsbarken, øverst i tinninglappen."],
    syn: ["syn", [326, 142], [392, 216, "end"], "Synsbarken. Den ligger helt bakerst."],
    balanse: ["balanse", [290, 222], [392, 296, "end"], "Lillehjernen samordner bevegelsene."]
  },
  tegn: h => { const lag = (n, D, f) => h.d(n, fyll(D, f, mork(f, .5), 1.8, `fill-opacity=".62"`)), g = "#e3d5cf"; return h.pynt(fyll(HJERNESTAMME, h.lin(["#eadccf", "#cdb7a3"], 0), "#8a7462", 1.8)) + h.d("balanse", lillehjernen(h)) + h.pynt(vinding(h, K([[196, 27], [150, 33], [124, 44], [86, 72], [64, 112], [62, 150], [70, 168], [92, 176], [112, 172], [118, 188], [136, 206], [170, 212], [214, 204], [270, 189], [290, 188], [322, 176], [336, 146], [330, 108], [308, 70], [270, 42], [222, 28]]), Object.values(HJERNE).flatMap(x => x[1]), g) + bane("M114 171Q150 158 196 141T236 123", "#7d625a", 3.4)) + lag("planer", K([[62, 150], [64, 112], [86, 72], [112, 52], [120, 80], [104, 110], [100, 150], [88, 174], [70, 168]]), "#ef7f86") + lag("beveg", K([[176, 29], [196, 27], [188, 62], [176, 100], [168, 149], [150, 155], [156, 104], [168, 62]]), "#f0913a") + lag("foles", K([[196, 27], [216, 28], [207, 64], [196, 102], [188, 142], [168, 149], [176, 100], [188, 62]]), "#f4cf3e") + lag("tale", K([[116, 146], [128, 130], [144, 136], [146, 152], [130, 162], [118, 160]]), "#d95fb2") + lag("horsel", K([[172, 160], [196, 150], [222, 140], [228, 150], [206, 164], [180, 172]]), "#4fae6e") + lag("spraak", K([[230, 134], [248, 130], [270, 136], [272, 156], [252, 164], [232, 154]]), "#3fa9b8") + lag("syn", K([[316, 88], [330, 108], [336, 146], [322, 176], [304, 183], [304, 150], [308, 116]]), "#5f86e6"); }
});
bilde("hjernesnitt", {
  navn: "Hjernen delt på midten", b: 400, h: 330, bunn: "kropp",
  deler: {
    store: ["storehjernen", [110, 82], [8, 26, "start"], "Den største delen. Her tenker, husker og føler du, og her styres bevegelsene."],
    bjelke: ["hjernebjelken", [214, 97], [392, 26, "end"], "Omtrent 200 millioner nervetråder mellom høyre og venstre halvdel."],
    thalamus: ["thalamus", [212, 141], [392, 70, "end"], "Fordeler nesten alle sansesignaler videre til hjernebarken."],
    hypothalamus: ["hypothalamus", [180, 163], [8, 210, "start"], "Styrer sult, tørst, kroppstemperatur og hormoner."],
    hypofyse: ["hypofysen", [165, 189], [8, 250, "start"], "Hormonkjertelen som styrer mange av de andre kjertlene."],
    hippocampus: ["hippocampus", [257, 157], [392, 300, "end"], "Viktig for å lagre nye minner. Ligger egentlig litt ut til siden, én i hver halvdel."],
    lille: ["lillehjernen", [304, 212], [392, 258, "end"], "Balanse og jevne, nøyaktige bevegelser."],
    stamme: ["hjernestammen", [212, 220], [8, 290, "start"], "Styrer pusten, hjerterytmen og søvnen."],
    marg: ["ryggmargen", [226, 310], [140, 324, "end"], "Fører signaler mellom hjernen og resten av kroppen."]
  },
  tegn: h => {
    const ut = [[62, 150], [64, 112], [86, 72], [124, 44], [172, 28], [222, 28], [270, 42], [308, 70], [330, 108], [336, 146], [322, 176], [292, 186], [268, 178], [262, 154], [250, 128], [226, 112], [192, 108], [158, 120], [146, 142], [142, 164], [116, 178], [82, 172]], D = K(ut), f = "#f0a8a4";
    const linjer = [[[68, 162], [70, 114], [92, 78], [128, 52], [174, 36], [222, 36], [268, 50], [302, 76], [322, 110], [328, 146], [314, 172], [290, 180]], [[86, 168], [87, 122], [106, 92], [138, 70], [178, 56], [220, 55], [258, 67], [286, 90], [304, 118], [309, 146], [298, 166], [278, 172]], [[106, 172], [104, 130], [120, 108], [148, 88], [182, 75], [218, 75], [250, 88], [272, 108], [286, 132], [286, 156]], [[126, 168], [124, 140], [140, 118], [166, 100], [190, 93], [222, 95], [250, 112], [266, 134], [272, 156]]];
    const ce = K([[246, 206], [262, 188], [296, 186], [326, 196], [330, 218], [314, 240], [282, 248], [256, 236]]), tre = "M250 214Q276 214 300 212M270 213Q284 200 296 194M276 213Q288 228 302 238M290 212Q306 204 318 202M294 213Q308 220 320 222M262 214Q268 228 274 240M258 212Q266 200 272 192";
    return h.d("store", vinding(h, D, linjer, f, 17)) + h.pynt(fyll(K([[152, 130], [172, 114], [214, 110], [246, 126], [258, 152], [252, 172], [222, 160], [190, 156], [164, 168], [150, 158]]), "#f7d9c6", "#b57d6a", 1.4) + fyll(K([[178, 124], [214, 117], [240, 130], [248, 146], [226, 128], [196, 126]]), "#8fc3e6", "#4f86ad", 1.3)) +
      h.d("bjelke", fyll(band([[156, 142, 9], [152, 126, 13], [168, 108, 13], [200, 99, 12], [232, 104, 13], [254, 122, 15], [258, 140, 15]]), h.lin(["#fff6e6", "#ecd3ae"]), "#9c7a4e", 1.7)) +
      h.d("hippocampus", bane("M206 172Q230 178 252 162Q262 150 256 142", "#2f7a5a", 11) + bane("M206 172Q230 178 252 162Q262 150 256 142", "#6cc49b", 8)) + h.d("stamme", fyll(K([[204, 162], [230, 160], [240, 178], [246, 200], [246, 226], [238, 248], [236, 262], [216, 262], [210, 250], [194, 238], [190, 214], [200, 194], [202, 178]]), h.lin(["#f0d0ad", "#dcae80", "#c4915f"], 0), "#8a5f35", 1.8) + bane("M198 200Q222 208 244 202M196 238Q220 240 240 234", "#8a5f35", 1.3, `opacity=".5"`)) + h.d("marg", fyll("M216 260H236L235 334H219Z", h.lin(["#f6dcb9", "#dcb58a"], 0), "#8a5f35", 1.8)) +
      h.d("thalamus", oval(212, 141, 25, 14, h.rad(["#ffd9a0", "#eb9f4c"]), "#96571a", 1.7)) + h.d("hypothalamus", fyll(K([[172, 150], [190, 152], [198, 164], [184, 174], [172, 172], [168, 160]]), h.rad(["#c9b3f2", "#8f6bd0"]), "#543490", 1.6)) + h.d("hypofyse", bane("M173 170L167 180", "#96285c", 5) + oval(164, 188, 8.5, 7.5, h.rad(["#ff9cc6", "#dc4a8c"]), "#8a1f54", 1.6)) +
      h.d("lille", fyll(ce, "#c6a0dc", "#6b3f88", 1.8) + bane(tre, "#6b3f88", 6.4) + bane(tre, "#fbf2ff", 4));
  }
});
bilde("nervesystem", {
  navn: "Nervesystemet", b: 400, h: 392, bunn: "kropp",
  deler: {
    hjerne: ["hjernen", [200, 22], [284, 28, "start"], "Tolker signaler og bestemmer hva kroppen skal gjøre."],
    marg: ["ryggmargen", [200, 130], [110, 104, "end"], "Hovedveien for signaler mellom hjernen og kroppen. Ligger trygt inni ryggraden."],
    nerver: ["nerver", [254, 150], [290, 122, "start"], "Bunter av nervetråder ut til hele kroppen. Noen fører sansesignaler inn, andre fører beskjeder ut til musklene."],
    isjias: ["isjiasnerven", [180, 244], [110, 262, "end"], "Kroppens tykkeste nerve. Går fra korsryggen og ned i beinet."]
  },
  tegn: (h, o) => {
    const g = lever(h, o), arm = ["M3 68Q22 70 34 80T48 122T60 164T70 200", "M3 72Q24 78 40 104T54 146T66 186T72 212", "M3 66Q26 66 40 78T52 122T64 168T76 206"], hud = ["M34 80Q44 88 47 104", "M40 104Q48 118 50 132", "M60 164Q66 178 68 192", "M52 122Q58 134 60 146"], ribb = fra(8, i => `M2 ${84 + i * 7.4}Q18 ${80 + i * 7.4} ${27 + (i < 4 ? i : 6 - i)} ${96 + i * 7.4}`), bein = ["M2 146Q12 156 18 178T21 222T20 252T17 290T15 326", "M20 252Q27 268 24 296T20 330", "M21 222Q13 240 12 268T12 310", "M2 142Q20 148 28 168T31 214T27 246", "M18 178Q9 192 9 220"], ut = [...arm, ...hud, ...ribb, ...bein], tegnN = (d, w) => bane(d, "#b57d10", w + 1.6) + bane(d, "#ffd23f", w), par = d => parr(d);
    const sig = d => h.folg(d, `<circle r="3" fill="#fff" stroke="#e0641e" stroke-width="1.6"/>`, { v: 2.6 });
    return h.pynt(skygge(200, 385, 58, 5) + `<path d="${kroppD(200, 8, 1.1)}" fill="${h.lin(["#ffe3d0", "#f8cdb2"])}" stroke="#d79f80" stroke-width="1.8"/>`) + `<g transform="translate(200 8)scale(1.1)">` + h.d("nerver", par(tegnN([...arm, ...hud, ...ribb, bein[3]].join(""), 1.5) + bane("M70 200L69 212M70 200L73 213M76 206L77 211", "#d99c1c", 1.3))) + h.d("isjias", par(tegnN(bein.filter((x, i) => i !== 3).join(""), 1.7) + tegnN(bein[0], 2.8))) + h.pynt(bane("M3 50Q8 56 14 58M-3 50Q-8 56 -14 58", "#d99c1c", 1.6)) +
      h.d("marg", bane("M0 34V146", "#a35a1c", 7.6) + bane("M0 34V146", "#f59b3c", 5.4) + bane("M-1 36V144", "#ffd09a", 1.6) + bane("M0 146V156M-1 146L-4 156M1 146L4 156", "#d99c1c", 1.4)) +
      h.d("hjerne", (() => { const D = K([[0, 3.5], [8, 4.5], [14, 11], [14.5, 19], [10, 24.5], [0, 26], [-10, 24.5], [-14.5, 19], [-14, 11], [-8, 4.5]]); return fyll(K([[0, 24], [7, 25], [8, 30], [3, 33], [-3, 33], [-8, 30], [-7, 25]]), "#c6a0dc", "#6b3f88", 1.1) + fyll(D, h.rad(["#ffc2bd", "#ee8f8c"]), "#a24a50", 1.3) + bane("M0 4V25M-4 8Q-9 9 -7 13T-11 18M4 8Q9 9 7 13T11 18M-3 16Q-6 18 -4 22M3 16Q6 18 4 22", "#a24a50", 1.1); })()) + (g ? h.pynt(`<g>${sig(arm[0])}${sig(bein[0])}</g><g transform="scale(-1 1)">${sig(arm[1])}${sig(bein[0])}</g>`) : "") + `</g>`;
  }
});
const sekk = (x, y, r = 11, n = 5, f = "#5d8fe0") => sirk(x, y, r, "#fbe9b8", "#b88a2a", 1.5) + alle(n, i => { const a = i * 2.4 + x, q = i ? r * .52 : 0; return sirk(x + cos(a) * q, y + sin(a) * q, 2.5, f, mork(f, .4), .8); });
const mitokondrie = (x, y, v = 0, s = 1) => `<g transform="translate(${x} ${y})rotate(${v})scale(${s})"><rect x="-17" y="-8.5" width="34" height="17" rx="8.5" fill="#f2a65e" stroke="#a45a1c" stroke-width="1.6"/><path d="M-12 0Q-9 -6 -6 0T0 0T6 0T12 0" fill="none" stroke="#a45a1c" stroke-width="1.6" stroke-linecap="round"/></g>`;
bilde("nervecelle", {
  navn: "En nervecelle", b: 400, h: 276, bunn: "kropp",
  deler: {
    dendritt: ["dendritter", [44, 70], [8, 24, "start"], "Korte greiner som tar imot signaler fra andre nerveceller."],
    kropp: ["cellekropp", [92, 146], [8, 262, "start"], "Legger sammen signalene og avgjør om nervecellen skal sende dem videre."],
    kjerne: ["cellekjerne", [108, 128], [130, 40, "start"], "Inneholder arvestoffet, DNA."],
    akson: ["akson", [173, 142], [146, 224, "middle"], "Nervetråden som fører signalet videre. Den kan være over en meter lang."],
    myelin: ["myelin", [240, 146], [250, 84, "middle"], "Et fettlag som isolerer aksonet, så signalet går mye fortere."],
    innsnoring: ["innsnøring", [270, 150], [262, 224, "middle"], "Signalet hopper fra innsnøring til innsnøring."],
    ende: ["endeknopper", [366, 128], [392, 60, "end"], "Her sendes signalet over til neste celle."]
  },
  tegn: (h, o) => {
    const f = "#8fb4ee", k = "#3d5f9e", g = lever(h, o), D = [[[86, 112], [70, 92], [52, 82], [30, 62]], [[62, 88], [58, 66], [46, 46]], [[78, 104], [84, 78], [80, 52], [92, 30]], [[82, 66], [66, 52]], [[72, 130], [48, 128], [30, 116], [12, 118]], [[44, 127], [28, 138], [10, 142]], [[78, 154], [56, 166], [40, 186], [22, 192]], [[52, 170], [48, 196], [36, 214]], [[94, 160], [88, 184], [92, 206], [80, 228]], [[90, 190], [104, 212]], [[104, 108], [112, 88], [128, 78]]], dd = D.map(p => K(p, false)), w = i => [8, 5, 7, 4, 8, 4, 7.5, 4, 7, 4, 6][i];
    const ax = "M124 134Q150 136 172 142T240 146T310 142Q326 140 338 138", gr = [[[334, 138], [350, 126], [360, 112]], [[336, 138], [354, 136], [372, 132]], [[336, 139], [352, 152], [364, 168]], [[334, 139], [340, 158], [342, 180]]], ende = [[364, 106], [380, 130], [369, 174], [343, 188]];
    const my = [[196, 143.5], [235, 146], [274, 145], [312, 142]].map(([x, y], i) => `<g transform="translate(${i ? x + 6 : x + 4} ${y})rotate(${[4, 2, -2, -6][i]})"><rect x="-16" y="-11" width="33" height="22" rx="10" fill="${h.lin(["#fff3cd", "#ffd97a", "#dfa93c"])}" stroke="#a9761f" stroke-width="1.7"/><path d="M-9 -4Q0 -7 9 -4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/></g>`).join("");
    return h.d("dendritt", dd.map((d, i) => bane(d, k, w(i) + 3)).join("") + dd.map((d, i) => bane(d, f, w(i))).join("")) + h.d("akson", bane(ax, k, 11) + bane(ax, f, 8) + bane("M128 132Q152 134 172 140", "#dbe8ff", 2)) + h.d("ende", gr.map(p => bane(K(p, false), k, 7.5)).join("") + ende.map(([x, y]) => sirk(x, y, 9.5, h.rad(["#c6dafb", f, "#6d95d6"]), k, 1.7)).join("") + gr.map(p => bane(K(p, false), f, 4.8)).join("") + ende.map(([x, y]) => sirk(x - 2, y - 1, 1.9, "#e0641e") + sirk(x + 3, y + 2, 1.9, "#e0641e") + sirk(x + 1.5, y - 4, 1.9, "#e0641e")).join("")) +
      h.d("kropp", fyll(K([[86, 106], [106, 100], [124, 112], [136, 130], [126, 148], [108, 164], [88, 164], [70, 150], [66, 128]]), h.rad(["#d3e2fd", f, "#6d95d6"], { x: .35, y: .3 }), k, 1.8) + dd.map((d, i) => i % 2 || i === 10 ? "" : bane(d, f, w(i) - .5, `stroke-dasharray="16 400"`)).join("") + [[84, 148], [78, 136], [118, 146], [94, 154], [124, 128]].map(([x, y]) => oval(x, y, 4, 2, "#5f86c9", "", 0, `opacity=".6"`)).join("")) + h.d("kjerne", sirk(102, 130, 15, h.rad(["#c3a6ea", "#8a5fc0"]), "#54328a", 1.6) + sirk(105, 133, 4.5, "#54328a")) +
      h.d("myelin", my) + h.d("innsnoring", [[215.5, 145], [255.5, 146.5], [296, 143.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" fill-opacity=".01"/>`).join("")) +
      (g ? h.pynt(h.folg("M12 118Q48 128 72 130T124 134Q150 136 172 142T240 146T310 142Q340 140 380 130", `<circle r="5.5" fill="#fff3a6" stroke="#e0641e" stroke-width="2"/>`, { v: 3.2 })) : "") + h.pynt(pil([[178, 184], [292, 184]], "#e0641e", 5) + `<text x="235" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#a3430f">signalet</text>`);
  }
});
// Synapsen: to nerveceller som nesten møtes. n = antall signalstoffer i spalten, rus = stoffet som tetter pumpene, sm = smalt felt
const synapseT = (h, k, { x0 = 0, b = 400, n = 14, rus = false, fro = 3, merk = true, y = 176 } = {}) => {
  const c = x0 + b / 2, H = b / 2, r = tilfeldig(fro), Y = y, f = "#8fb4ee", kf = "#3d5f9e", f2 = "#a9d3a0", kf2 = "#3f7a4a", st = "#2f6fd6", bu = H * .82;
  const topp = K([[c - H * .24, -14, 1], [c - H * .27, 22], [c - bu * .78, 62], [c - bu, 96], [c - bu * 1.02, Y - 48], [c - bu * .9, Y - 14], [c - bu * .66, Y], [c + bu * .66, Y], [c + bu * .9, Y - 14], [c + bu * 1.02, Y - 48], [c + bu, 96], [c + bu * .78, 62], [c + H * .27, 22], [c + H * .24, -14, 1]]), y2 = Y + 52, bunn = `M${c - H - 6} ${y2 + 46}Q${c - bu} ${y2 + 2} ${c - bu * .62} ${y2}H${c + bu * .62}Q${c + bu} ${y2 + 2} ${c + H + 6} ${y2 + 46}V400H${c - H - 6}Z`;
  const pl = b > 250 ? [-.62, -.3, .02, .34, .62] : [-.6, -.08, .44], pumpe = b > 250 ? [-.46, .48] : [-.34, .7], vx = b > 250 ? [[-.5, 92], [-.18, 80], [.14, 98], [.46, 84], [-.34, 124], [.02, 128], [.36, 122]] : [[-.45, 92], [.05, 82], [.5, 98], [-.18, 122], [.35, 128]];
  const molk = (x, yy) => sirk(x, yy, 3.2, st, "#173c7e", 1), tomme = fra(n, i => { const m = Math.ceil(n / 3); return [c + ((i % m + .5 + (Math.floor(i / m) % 2) * .35 - .17) / m * 1.36 - .68 + (r.tall() - .5) * .06) * bu, Y + 13 + Math.floor(i / m) * 11 + r.tall() * 5]; });
  return k("sender", fyll(topp, h.lin([lysere(f, .45), lysere(f, .1), f]), kf, 2.2)) + k("mottaker", fyll(bunn, h.lin([lysere(f2, .15), lysere(f2, .5)]), kf2, 2.2)) + (b > 250 ? k("mito", mitokondrie(c - bu * .02, 50, -14) + mitokondrie(c + bu * .72, 104, 70, .9)) : "") +
    k("sekker", vx.map(([x, yy], i) => sekk(c + x * bu, yy, b > 250 ? 12 : 11, 6, st)).join("") + (() => { const x = c + (b > 250 ? .18 : .2) * bu; return `<path d="M${x - 12} ${Y + 1.5}Q${x - 15} ${Y - 18} ${x} ${Y - 19}Q${x + 15} ${Y - 18} ${x + 12} ${Y + 1.5}Z" fill="#fbe9b8"/><path d="M${x - 11.5} ${Y}Q${x - 15} ${Y - 18} ${x} ${Y - 19}Q${x + 15} ${Y - 18} ${x + 11.5} ${Y}" fill="none" stroke="#b88a2a" stroke-width="1.7"/>` + molk(x - 4, Y - 9) + molk(x + 5, Y - 6) + molk(x, Y + 1); })()) +
    k("pumpe", pumpe.map(x => { const X = c + x * bu; return `<rect x="${r1(X - 9)}" y="${Y - 9}" width="18" height="17" rx="4" fill="#c08be0" stroke="#6b3f88" stroke-width="1.7"/><path d="M${r1(X)} ${Y + 5}V${Y - 4}M${r1(X - 3.5)} ${Y - 1}L${r1(X)} ${Y - 5}L${r1(X + 3.5)} ${Y - 1}" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }).join("")) +
    k("mottakere", pl.map(x => { const X = r1(c + x * bu); return `<path d="M${X - 9} ${y2 - 8}Q${X - 9} ${y2 - 1} ${X - 5} ${y2 + 2}V${y2 + 14}H${X + 5}V${y2 + 2}Q${X + 9} ${y2 - 1} ${X + 9} ${y2 - 8}Q${X + 4} ${y2 - 1} ${X} ${y2 - 1}T${X - 9} ${y2 - 8}Z" fill="#f29a4a" stroke="#96571a" stroke-width="1.7" stroke-linejoin="round"/>`; }).join("")) +
    k("stoff", pl.map((x, i) => i % 2 && !rus ? "" : molk(c + x * bu, y2 - 5)).join("") + tomme.map(([x, yy], i) => `<g class="b-flyt" style="--v:${r1(2 + i % 4 * .4)}s;--ax:${i % 2 ? 2 : -2}px;--ay:4px">${molk(x, yy)}</g>`).join("")) + (rus ? k("rus", pumpe.map(x => { const X = c + x * bu; return fyll(K([[X - 9, Y + 9], [X, Y + 6], [X + 9, Y + 9], [X + 10, Y + 17], [X, Y + 21], [X - 10, Y + 17]]), "#e8455d", "#8e1c30", 1.7); }).join("")) : "");
};
bilde("synapse", {
  navn: "Synapsen: der nerveceller møtes", b: 400, h: 330, bunn: "kropp",
  deler: {
    sender: ["nervecellen\nsom sender", [66, 82], [8, 26, "start"], "Et elektrisk signal kommer hit gjennom aksonet."],
    mito: ["mitokondrie", [200, 48], [392, 26, "end"], "Gir cellen energi."],
    sekker: ["blærer med\nsignalstoff", [276, 84], [392, 58, "end"], "Når signalet kommer, smelter blærene sammen med cellemembranen og tømmer seg."],
    stoff: ["signalstoff", [251, 206], [392, 200, "end"], "For eksempel dopamin, serotonin eller noradrenalin. Flyter over spalten på under et tusendels sekund.", [228, 199]],
    pumpe: ["pumpe", [124, 176], [8, 188, "start"], "Tar signalstoffet inn igjen, så signalet stopper."],
    mottakere: ["mottaker\n(reseptor)", [98, 236], [8, 272, "start"], "Signalstoffet passer som en nøkkel i en lås."],
    mottaker: ["nervecellen\nsom mottar", [240, 290], [392, 292, "end"], "Får beskjed når signalstoffet fester seg."]
  },
  tegn: (h, o) => synapseT(h, (n, s) => h.d(n, s)) + h.pynt(pil([[200, 4], [200, 24]], "#e0641e", 5, { spiss: 10 }))
});
bilde("synapserus", {
  navn: "Slik kan et rusmiddel virke i synapsen", b: 400, h: 312, bunn: "kropp",
  deler: {
    vanlig: ["vanlig", [96, 30], [96, 22, "middle"], "Pumpene henter signalstoffet tilbake, og signalet stopper."],
    medrus: ["med rusmiddel", [304, 30], [304, 22, "middle"], "Kokain tetter pumpene for dopamin. Da blir dopaminet i spalten, og signalet blir unaturlig sterkt og langvarig."],
    pumpe: ["pumpen virker", [70, 196], [96, 304, "middle"], "Her går signalstoffet inn i cellen igjen."],
    rus: ["pumpen er tett", [276, 210], [304, 304, "middle"], "Rusmiddelet sitter i veien. Etter hvert kan hjernen få færre mottakere, og da trengs det mer for å kjenne det samme."]
  },
  tegn: h => {
    const f = (n, x0, ek) => h.klipp(`<rect x="${x0}" y="34" width="184" height="246" rx="14"/>`, `<rect x="${x0}" y="34" width="184" height="246" fill="#fffaf5"/><g transform="translate(0 24)">` + synapseT(h, (m, s) => h.d(m === "pumpe" && !ek.rus ? "pumpe" : m === "rus" ? "rus" : n, s), { x0, b: 184, y: 164, ...ek }) + `</g>`) + h.pynt(`<rect x="${x0}" y="34" width="184" height="246" rx="14" fill="none" stroke="#c9a7a0" stroke-width="2"/>`);
    return f("vanlig", 4, { n: 6, fro: 5 }) + f("medrus", 212, { n: 26, fro: 8, rus: true });
  }
});
bilde("refleks", {
  navn: "Refleksbuen: hånden trekkes bort før du rekker å tenke", b: 400, h: 330, bunn: "kropp",
  deler: {
    sanse: ["sansecelle\ni huden", [66, 237], [8, 176, "start"], "Kjenner at det er varmt, og sender et signal."],
    sansenerve: ["sansenerve", [98, 142], [8, 62, "start"], "Fører signalet fra huden inn til ryggmargen."],
    marg: ["ryggmargen", [343, 92], [392, 24, "end"], "Her kobles signalet om. Det går ikke innom hjernen først, og derfor går det så fort."],
    bryter: ["bryternerve", [262, 86], [262, 172, "middle"], "En kort nervecelle inni ryggmargen som kobler sansenerven til bevegelsesnerven."],
    beveg: ["bevegelsesnerve", [172, 186], [234, 206, "start"], "Fører beskjeden fra ryggmargen ut til muskelen."],
    muskel: ["muskel", [318, 254], [392, 318, "end"], "Trekker seg sammen og bøyer armen, så hånden kommer bort fra varmen."],
    hjerne: ["til hjernen", [292, 14], [272, 22, "end"], "Hjernen får beskjed litt senere. Derfor kjenner du smerten etter at hånden er trukket bort."]
  },
  tegn: (h, o) => {
    const hud = HUD[1], k = mork(hud, .32), S = "#2f78d0", Sk = "#174680", M = "#1f9a63", Mk = "#0d5535", B = "#8a4fc4", Bk = "#4f2380", g = lever(h, o);
    const nv = (d, f, kf, w = 4) => bane(d, kf, w + 2.6) + bane(d, f, w), cel = (x, y, r, f, kf) => sirk(x, y, r, h.rad([lysere(f, .5), f]), kf, 1.7) + sirk(x, y, r * .4, kf);
    const sn = "M66 238Q86 240 96 214T98 142Q104 104 146 84Q176 68 206 52Q232 42 252 60", mn = "M256 114Q226 128 196 116Q160 104 146 130Q136 168 186 196Q230 214 286 244";
    return h.pynt(`<g>${fyll("M18 262H52V334H18Z", h.lin(["#fff6dc", "#e8cf9a"], 0), "#b08c46", 1.7)}${fyll("M18 262Q26 276 24 290Q30 280 34 266Q40 272 42 284Q48 274 52 262Q34 254 18 262Z", "#fffdf2", "#b08c46", 1.3)}${bane("M35 262V250", "#4a3a2c", 2.6)}<g class="b-vugg" style="--v:1.8s;--a:3deg"><path d="M35 200Q54 226 50 242Q46 256 35 256T20 242Q18 226 35 200Z" fill="${h.rad([["#fff7c0"], ["#ffc93a", .5], ["#f5822a"]], { x: .5, y: .75, r: .7 })}" stroke="#d9641c" stroke-width="1.5"/></g></g>`) +
      // Armen
      h.pynt(bane("M112 246Q180 268 238 296Q320 276 420 232", k, 55) + bane("M112 246Q180 268 238 296Q320 276 420 232", hud, 51.5) + fyll(K([[132, 222], [106, 216], [94, 226], [92, 250], [100, 266], [128, 272], [148, 270], [150, 230]]), hud, k, 2) + bane("M138 226Q148 248 138 268", hud, 12) + bane("M104 234Q84 234 66 238", k, 17) + bane("M112 234Q84 234 66 238", hud, 13.6) + bane("M100 252H112M102 262H114M118 224Q108 232 112 242", k, 1.7)) +
      h.d("muskel", mus(h, [[262, 262], [286, 244], [318, 230], [350, 224], [382, 222], [372, 238], [346, 256], [312, 270], [282, 274]], [262, 256], [264, 272], [384, 218], [378, 236], 6)) +
      // Ryggmargen i tverrsnitt
      h.d("marg", fyll(K([[290, 36], [316, 34], [344, 48], [356, 78], [350, 108], [328, 130], [296, 134], [262, 130], [240, 108], [234, 78], [246, 48], [272, 34]]), h.rad(["#fffaf0", "#f3e2c2", "#dcc295"]), "#a3834e", 2) + fyll(K([[295, 80], [318, 60], [330, 50], [336, 58], [324, 82], [336, 104], [330, 120], [314, 118], [295, 96], [276, 118], [260, 120], [254, 104], [266, 82], [254, 58], [260, 50], [272, 60]]), "#e3b9a6", "#a8705c", 1.6) + sirk(295, 88, 3, "#fff", "#a8705c", 1.2) + bane("M295 36V54M295 134V120", "#a3834e", 1.6)) + h.pynt(alle(7, i => bane(`M${322 + i * 4} ${72 + i % 3 * 12}h3`, "#cdb488", 1.4))) +
      // Nervene
      h.d("sansenerve", nv(sn, S, Sk) + oval(196, 56, 15, 11, h.rad([lysere(S, .6), lysere(S, .2)]), Sk, 1.7, `transform="rotate(-26 196 56)"`) + sirk(196, 56, 4.5, Sk)) + h.d("beveg", nv(mn, M, Mk) + bane("M280 240L298 238M282 242L300 250M284 243L294 258", Mk, 5.4) + bane("M280 240L298 238M282 242L300 250M284 243L294 258", M, 3) + cel(262, 112, 8.5, M, Mk)) +
      h.d("bryter", nv("M260 66V94", B, Bk, 3) + bane("M260 94L255 101M260 94L266 101M260 66L254 60M260 66L267 60", Bk, 3) + cel(260, 80, 7, B, Bk)) + h.d("sanse", `<g>${bane("M66 238L57 232M66 238L56 238M66 238L58 244", Sk, 4.4)}${bane("M66 238L57 232M66 238L56 238M66 238L58 244", S, 2.4)}</g>`) + h.d("hjerne", pil([[292, 58], [292, 8]], "#7a6c86", 4)) +
      (g ? h.pynt(h.folg(sn, `<circle r="5" fill="#fff" stroke="${S}" stroke-width="2.6"/>`, { v: 3 }) + h.folg(mn, `<circle r="5" fill="#fff" stroke="${M}" stroke-width="2.6"/>`, { v: 3, d: 1.5 })) : "");
  }
});
bilde("aksjonspotensial", {
  navn: "Et nervesignal: aksjonspotensialet", b: 400, h: 290, bunn: "lab",
  deler: {
    hvile: ["hvile", [76, 198], [90, 168, "middle"], "Innsiden er omtrent 70 millivolt mer negativ enn utsiden, mest fordi kaliumioner lekker ut. Natrium-kalium-pumpen holder forskjellen i konsentrasjon ved like."],
    terskel: ["terskel", [122, 175], [140, 122, "end"], "Kommer spenningen hit, omtrent −55 mV, går signalet av seg selv. Ellers skjer det ingenting."],
    opp: ["natrium inn", [156, 96], [140, 54, "end"], "Natriumkanalene åpner seg, og positive natriumioner strømmer inn i cellen."],
    ned: ["kalium ut", [205, 130], [240, 68, "start"], "Natriumkanalene stenger, kaliumkanalene åpner seg, og positive kaliumioner strømmer ut."],
    under: ["kort pause", [262, 214], [326, 172, "middle"], "Spenningen er litt lavere enn i hvile. Nå er det vanskelig å lage et nytt signal."]
  },
  tegn: h => {
    const y = v => 60 + (40 - v) * 1.25, x = t => 60 + t * 64, kurve = [[60, y(-70)], [112, y(-70)], [124, y(-54), 0], [146, y(0)], [168, y(28)], [178, y(32)], [190, y(20)], [212, y(-30)], [236, y(-74)], [258, y(-80)], [290, y(-74)], [330, y(-70)], [392, y(-70)]], ax = "#6a6c86", t = (X, Y, s, a = "end", f = ax) => `<text x="${X}" y="${Y}" text-anchor="${a}" font-size="13" font-weight="700" fill="${f}">${s}</text>`;
    return h.pynt([-80, -40, 0, 40].map(v => bane(`M60 ${y(v)}H392`, "#c9cbdc", 1, `opacity=".7"`) + t(53, y(v) + 4.5, tall(v))).join("") + bane(`M60 ${y(-55)}H392`, "#e0641e", 1.6, `stroke-dasharray="5 6"`) + bane(`M60 34V${y(-90)}H394`, ax, 2) + t(8, 22, "spenning (mV)", "start") + [0, 1, 2, 3, 4, 5].map(i => t(x(i), y(-90) + 18, i, "middle") + bane(`M${x(i)} ${y(-90)}v5`, ax, 2)).join("") + t(392, y(-90) + 36, "tid (ms)")) + h.d("opp", `<path d="M128 ${y(-90)}V40H178V${y(-90)}Z" fill="#f29a4a" opacity=".16"/>`) + h.d("ned", `<path d="M178 ${y(-90)}V40H236V${y(-90)}Z" fill="#4f86e0" opacity=".16"/>`) + h.d("under", `<path d="M236 ${y(-90)}V40H330V${y(-90)}Z" fill="#8a5fc0" opacity=".13"/>`) + h.d("hvile", bane(K(kurve.slice(0, 2), false), "#2f4a86", 4.5)) + h.d("terskel", bane(`M60 ${y(-55)}H140`, "#e0641e", 2.4, `stroke-dasharray="5 6"`)) + h.pynt(bane(K(kurve, false, .33), "#2f4a86", 4.5));
  }
});
/* ---------- Hormoner, blodsukker og temperatur ---------- */
bilde("hormoner", {
  navn: "Kjertlene som lager hormoner", b: 400, h: 350, bunn: "kropp",
  deler: {
    hypofyse: ["hypofysen", [200, 46], [278, 28, "start"], "Sjefskjertelen under hjernen. Lager veksthormon og styrer mange av de andre kjertlene."],
    kongle: ["konglekjertelen", [203, 34], [136, 28, "end"], "Lager melatonin, som gjør deg søvnig når det blir mørkt."],
    skjold: ["skjoldbrusk-\nkjertelen", [208, 102], [290, 84, "start"], "Styrer hvor fort stoffskiftet går."],
    binyre: ["binyrene", [181, 224], [46, 136, "middle"], "Lager adrenalin når du blir redd eller spent, og kortisol."],
    bukspytt: ["bukspytt-\nkjertelen", [212, 240], [330, 146, "start"], "Lager insulin og glukagon, som styrer blodsukkeret."],
    eggstokk: ["eggstokkene", [177, 291], [50, 322, "middle"], "Hos kvinner. Lager østrogen og progesteron."],
    testikkel: ["testiklene", [350, 296], [346, 344, "middle"], "Hos menn. Lager testosteron."]
  },
  tegn: h => {
    const f = "#f2a64a", k = "#96571a", s = 1.75;
    return h.pynt(`<path d="${kroppD(200, 6, s)}" fill="${h.lin(["#ffe3d0", "#f8cdb2"])}" stroke="#d79f80" stroke-width="2"/>` + fyll(K([[200, 14], [216, 16], [226, 28], [226, 42], [216, 50], [200, 52], [184, 50], [174, 42], [174, 28], [184, 16]]), "#f9c4bd", "#cf8f88", 1.4) + bane("M200 16V50M192 20Q184 24 188 32T180 42M208 20Q216 24 212 32T220 42", "#cf8f88", 1.3) + bane("M200 78V150M200 150Q196 164 186 172M200 150Q204 164 214 172", "#e9b9a6", 8) + speil(200, fyll(K([[180, 230], [190, 236], [188, 250], [184, 262], [172, 262], [166, 246], [170, 234]]), "#d98a78", "#9a5546", 1.4)) + fyll(K([[200, 288], [190, 290], [192, 302], [198, 314], [202, 314], [208, 302], [210, 290]]), "#f5b9b4", "#c9807c", 1.4) + bane("M192 292Q184 280 178 286M208 292Q216 280 222 286", "#c9807c", 4) + bane("M192 292Q184 280 178 286M208 292Q216 280 222 286", "#f5b9b4", 2)) +
      h.d("kongle", oval(203, 34, 4.5, 3.6, h.rad(["#d6b8f5", "#9a6bd6"]), "#5a3390", 1.4)) + h.d("hypofyse", bane("M200 40V44", "#9c2f5e", 2.6) + sirk(200, 47, 5, h.rad(["#ff9cc6", "#dc4a8c"]), "#8a1f54", 1.4)) +
      h.d("skjold", fyll(K([[200, 100], [193, 98], [189, 90], [185, 96], [186, 108], [192, 114], [198, 107], [202, 107], [208, 114], [214, 108], [215, 96], [211, 90], [207, 98]]), h.rad(["#ff9f92", "#d9534a"]), "#8a2a26", 1.6)) + h.d("binyre", speil(200, fyll(K([[166, 232], [174, 220], [183, 219], [190, 230], [180, 229]]), h.rad(["#ffe08a", "#eaae2c"]), "#97691a", 1.5))) +
      h.d("bukspytt", fyll(K([[180, 240], [186, 233], [198, 235], [212, 232], [228, 226], [236, 228], [230, 238], [214, 246], [196, 248], [188, 254], [181, 250]]), h.lin([lysere(f, .3), f]), k, 1.6) + bane("M188 243Q208 243 228 232", k, 1.2, `opacity=".6"`)) + h.d("eggstokk", speil(200, oval(178, 291, 6.5, 5, h.rad(["#ffe6ee", "#f090b4"]), "#a63d6a", 1.5) + sirk(176.5, 290, 1.5, "#fff"))) +
      h.pynt(sirk(350, 296, 32, "#fffaf5", "#c9a7a0", 2)) + h.d("testikkel", [-1, 1].map(q => `<g transform="translate(${350 + q * 12} 298)scale(${q} 1)">${oval(0, 0, 9, 12.5, h.rad(["#ffeede", "#f0c49c"]), "#a5713f", 1.5)}${bane("M5 -11Q14 -4 10 8", "#a5713f", 5.4)}${bane("M5 -11Q14 -4 10 8", "#8fb4ee", 3)}</g>`).join(""));
  }
});
// Blodsukkeret i mmol per liter t timer etter måltidet (forenklet)
const SUKKER = { frisk: (t, k) => 5 + k / 75 * 3 * (t / .75) * Math.exp(1 - t / .75) - .25 * Math.exp(-((t - 3) ** 2)), uten: (t, k) => 13 + k / 75 * 5 * (t / 1.6) * Math.exp(1 - t / 1.6), med: (t, k) => 6 + k / 75 * 3.8 * (t / .95) * Math.exp(1 - t / .95) };
const INSULIN = { frisk: (t, k) => .1 + k / 120 * .9 * (t / .85) * Math.exp(1 - t / .85), uten: () => .01, med: (t, k) => .1 + k / 120 * .88 * (t / 1.05) * Math.exp(1 - t / 1.05) }, GLUKAGON = (t, v) => v === "uten" ? .55 : .42 - .3 * (t / .8) * Math.exp(1 - t / .8) + .18 * (1 - Math.exp(-t / 2.5));
sim("blodsukker", {
  navn: "Blodsukkeret etter et måltid", b: 400, h: 330, bunn: "lab",
  styr: { k: ["Karbohydrater", 10, 120, 5, "g"], v: ["Kroppen", { frisk: "Frisk", uten: "Diabetes 1 uten insulin", med: "Diabetes 1 med insulin" }] }, start: { k: 60, v: "frisk" }, tid: () => 16,
  verdi: o => ({ topp: Math.round(Math.max(...fra(81, i => SUKKER[o.v](i / 20, o.k))) * 10) / 10, etterTo: Math.round(SUKKER[o.v](2, o.k) * 10) / 10 }),
  les: (o, t) => { const T = t / 4, s = SUKKER[o.v](T, o.k); return [["Tid etter måltidet", T < 1 ? Math.round(T * 60) + " min" : tall(Math.floor(T)) + " t " + Math.round(T % 1 * 60) + " min"], ["Blodsukker", tall(Math.round(s * 10) / 10) + " mmol/L"], ["Høyest", tall(Math.round(Math.max(...fra(81, i => SUKKER[o.v](i / 20, o.k))) * 10) / 10) + " mmol/L"]]; },
  tegn: (h, o, t) => {
    const T = t / 4, s = SUKKER[o.v](T, o.k), ins = INSULIN[o.v](T, o.k), glu = GLUKAGON(T, o.v), r = tilfeldig(4), gx = 40, gw = 348, gy = 308, gh = 138, X = q => gx + q / 4 * gw, Y = q => gy - q / 22 * gh, txt = (x, y, q, a = "start", f = "#5b5d78") => `<text x="${r1(x)}" y="${r1(y)}" font-size="13" font-weight="700" fill="${f}" text-anchor="${a}">${q}</text>`;
    const kurve = (f, til) => K(fra(41, i => [X(Math.min(til, i / 10)), f(Math.min(til, i / 10))]).filter((q, i, l) => !i || q[0] > l[i - 1][0]), false), sekskant = (x, y) => `<path d="M${r1(x)} ${r1(y - 5.5)}l4.8 2.75v5.5l-4.8 2.75l-4.8 -2.75v-5.5Z" fill="#fff" stroke="#e0862a" stroke-width="2"/>`, n = Math.round(s * 1.7);
    const strom = q => (q + t * 24) % 420 - 10, molk = fra(40, i => [r.tall() * 420, 24 + r.tall() * 46, r.tall()]);
    const celle = (x, i) => { const apen = ins > .12; return `<g>` + fyll(K([[x - 34, 100], [x, 97], [x + 34, 100], [x + 38, 116], [x + 33, 130], [x, 133], [x - 33, 130], [x - 38, 116]]), h.rad(["#ffe9dc", "#f6b79c"]), "#b56b4b", 1.8) + oval(x + 17, 117, 9, 6.5, "#b18ad9", "#6a4597", 1.3) + `<path d="M${x - 14} 93V104M${x - 4} 93V104" stroke="${apen ? "#2f9a6a" : "#9a9cb0"}" stroke-width="5" stroke-linecap="round"/>` + (apen ? "" : `<path d="M${x - 14} 95H${x - 4}" stroke="#9a9cb0" stroke-width="5" stroke-linecap="round"/>`) + (apen && t ? sekskant(x - 9, 92 + (t * 18 + i * 9) % 30) : "") + (apen ? sirk(x + 4, 92, 4, "#8a4fc4", "#4f2380", 1.2) : "") + `</g>`; };
    const alt = `<rect x="0" y="0" width="400" height="140" rx="10" fill="${h.lin(["#fff0ea", "#ffe3da"])}"/><path d="M0 14H400V80H0Z" fill="${h.lin(["#f07a70", "#fbb0a6", "#f07a70"])}"/><path d="M0 14H400M0 80H400" stroke="#a32a28" stroke-width="4"/>` +
      alle(5, i => `<g transform="translate(${r1(strom(i * 84 + 20))} ${34 + i * 17 % 34})rotate(${i * 40})" opacity=".55"><ellipse rx="13" ry="7" fill="#d8413c" stroke="#8f2320" stroke-width="1.3"/></g>`) + molk.slice(0, Math.min(40, n)).map(([x, y]) => sekskant(strom(x), y)).join("") + fra(Math.round(ins * 14), i => sirk(strom(i * 61 + 30), 26 + i * 23 % 46, 4, "#8a4fc4", "#4f2380", 1.2)).join("") + [60, 156, 252, 348].map(celle).join(""); return h.klipp(`<rect width="400" height="140" rx="10"/>`, alt) +
      `<rect x="${gx}" y="${r1(Y(7.8))}" width="${gw}" height="${r1(Y(4) - Y(7.8))}" fill="#7cc98f" opacity=".3"/>` + [0, 5, 10, 15, 20].map(q => bane(`M${gx} ${r1(Y(q))}H${gx + gw}`, "#c9cbdc", 1, `opacity=".7"`) + txt(gx - 6, Y(q) + 4.5, q, "end")).join("") + bane(`M${gx} ${gy - gh}V${gy}H${gx + gw}`, "#6a6c86", 2) + [1, 2, 3, 4].map(q => txt(X(q) - (q > 3 ? 4 : 0), gy + 17, q + " t", q > 3 ? "end" : "middle")).join("") +
      bane(kurve(q => gy - INSULIN[o.v](q, o.k) * 70, 4), "#8a4fc4", 2.6, `opacity="${t ? .35 : .9}"`) + bane(kurve(q => gy - GLUKAGON(q, o.v) * 70, 4), "#1f8a7a", 2.6, `stroke-dasharray="7 6" opacity="${t ? .35 : .9}"`) + bane(kurve(q => Y(SUKKER[o.v](q, o.k)), 4), "#e0641e", 3.6, `opacity="${t ? .3 : 1}"`) +
      (T > .02 ? bane(kurve(q => gy - INSULIN[o.v](q, o.k) * 70, T), "#8a4fc4", 2.6) + bane(kurve(q => gy - GLUKAGON(q, o.v) * 70, T), "#1f8a7a", 2.6, `stroke-dasharray="7 6"`) + bane(kurve(q => Y(SUKKER[o.v](q, o.k)), T), "#e0641e", 3.6) + sirk(X(T), Y(s), 5.5, "#fff", "#e0641e", 3) : "") +
      `<g>${bane("M112 154H130", "#e0641e", 4)}${txt(135, 158.5, "blodsukker")}${bane("M222 154H240", "#8a4fc4", 3)}${txt(245, 158.5, "insulin")}${bane("M304 154H322", "#1f8a7a", 3, `stroke-dasharray="6 5"`)}${txt(327, 158.5, "glukagon")}</g>`;
  }
});
bilde("temperatur", {
  navn: "Huden når du er varm, og når du fryser", b: 400, h: 330, bunn: "",
  deler: {
    svette: ["svette", [40, 92], [30, 20, "start"], "Når svetten fordamper, tar den med seg varme fra huden."],
    varme: ["varme ut", [150, 62], [120, 20, "start"], "Mye varmt blod nær overflaten gir fra seg varme til lufta."],
    vide: ["vide blodårer", [96, 166], [96, 318, "middle"], "Årene i huden utvider seg, så mer blod kommer opp til overflaten. Derfor blir du rød."],
    haar: ["reiste hår", [262, 62], [244, 20, "start"], "Holder på et lag med stille luft. Hos dyr med pels hjelper det mye, hos oss nesten ingenting."],
    muskel: ["hårmuskel", [283, 158], [392, 30, "end"], "Trekker seg sammen og reiser håret. Det gir gåsehud."],
    trange: ["trange blodårer", [320, 200], [304, 318, "middle"], "Årene i huden trekker seg sammen, så varmen holdes inne i kroppen."]
  },
  tegn: (h, o) => {
    const panel = (x, kald) => {
      const ov = kald ? K([[x - 10, 104], [x + 22, 104], [x + 44, 100], [x + 56, 90], [x + 70, 100], [x + 94, 105], [x + 116, 101], [x + 130, 90], [x + 144, 100], [x + 166, 104], [x + 206, 104], [x + 206, 116], [x + 144, 114], [x + 130, 106], [x + 116, 115], [x + 70, 114], [x + 56, 106], [x + 40, 115], [x - 10, 117]]) : `M${x - 10} 104Q${x + 95} 100 ${x + 206} 104V117Q${x + 95} 113 ${x - 10} 117Z`;
      const haar = (X, v) => { const rx = X, ry = 176, ex = rx + sin(v) * 118, ey = ry - cos(v) * 118, mx = rx + sin(v) * 74, my = ry - cos(v) * 74; return bane(`M${rx} ${ry}Q${r1(mx)} ${r1(my + 6)} ${r1(ex)} ${r1(ey)}`, "#5d3a24", 4.2) + bane(`M${rx} ${ry}Q${r1(mx)} ${r1(my + 6)} ${r1(ex)} ${r1(ey)}`, "#8f6240", 1.8) + oval(rx - .5, ry + 2, 6, 8, "#e8b59b", "#9a5546", 1.4); };
      const f = kald ? "#dfeefb" : "#fff0d2", w = kald ? 3.4 : 11, aare = kald ? ["M-10 224H210", "M34 224Q30 196 40 188Q52 184 52 224", "M96 224Q92 194 104 188Q116 186 116 224", "M150 224Q146 196 158 190Q170 188 170 224"] : ["M-10 226H210", "M26 226V148Q28 130 42 132Q56 134 56 150V226", "M96 226V146Q98 128 112 130Q126 132 126 148V226", "M158 226V150Q160 132 172 132Q184 134 184 150V226"];
      return h.klipp(`<rect x="${x}" y="34" width="188" height="262" rx="14"/>`, h.pynt(`<rect x="${x}" y="34" width="188" height="262" fill="${h.lin([f, "#ffffff"])}"/><rect x="${x}" y="110" width="188" height="140" fill="${h.lin(kald ? ["#f3cfc2", "#e8b5a6"] : ["#ffb9a6", "#f59c8a"])}"/><path d="M${x - 5} 250Q${x + 40} 240 ${x + 95} 248T${x + 195} 246V300H${x - 5}Z" fill="#ffdd8a"/>` + alle(16, i => sirk(x + 8 + i % 8 * 25 + (i > 7 ? 12 : 0), 262 + (i > 7 ? 20 : 0), 11, "#ffe7a8", "#dcb65a", 1.1))) +
        h.d(kald ? "trange" : "vide", `<g transform="translate(${x} 0)">${aare.map((d, i) => bane(d, "#8f2320", (i ? w : w + 6) + 3)).join("") + aare.map((d, i) => bane(d, i ? "#e2483f" : ROD, i ? w : w + 6)).join("") + aare.map((d, i) => kald ? "" : bane(d, "#ff9d8a", 3, `opacity=".7"`)).join("")}</g>`) +
        (kald ? h.d("haar", haar(x + 56, .02) + haar(x + 130, .04)) + h.d("muskel", [56, 130].map(X => fyll(band([[x + X + 3, 172, 5], [x + X + 22, 146, 11], [x + X + 32, 116, 5]]), h.lin(["#ee7e6c", "#c23f3b"]), "#7d2326", 1.5) + bane(`M${x + X + 6} 164Q${x + X + 20} 146 ${x + X + 29} 122`, "#ffb4a2", 1.4, `opacity=".7"`)).join("")) : h.pynt(haar(x + 60, .66)) + h.d("svette", bane(`M${x + 14} 226Q${x + 2} 214 ${x + 14} 208Q${x + 26} 212 ${x + 16} 220Q${x + 8} 216 ${x + 14} 204Q${x + 22} 180 ${x + 14} 160T${x + 16} 102`, "#2f78a8", 6) + bane(`M${x + 14} 226Q${x + 2} 214 ${x + 14} 208Q${x + 26} 212 ${x + 16} 220Q${x + 8} 216 ${x + 14} 204Q${x + 22} 180 ${x + 14} 160T${x + 16} 102`, "#a9dcf5", 3.6) + bane(`M${x + 144} 200Q${x + 136} 180 ${x + 142} 160T${x + 141} 102`, "#2f78a8", 6) + bane(`M${x + 144} 200Q${x + 136} 180 ${x + 142} 160T${x + 141} 102`, "#a9dcf5", 3.6)) + "") +
        h.pynt(fyll(ov, h.lin(["#fbd3b6", "#eaae8a"]), "#b9785a", 1.6)) + (kald ? "" : h.d("svette", [[16, 98, 8], [141, 98, 8], [36, 101, 5], [118, 100, 5], [168, 101, 5]].map(([X, y, r]) => fyll(`M${x + X - r} ${y + 3}Q${x + X - r} ${y - r} ${x + X} ${y - r}Q${x + X + r} ${y - r} ${x + X + r} ${y + 3}Z`, h.rad(["#ffffff", "#a9dcf5"]), "#2f78a8", 1.4)).join("") + [[24, 74], [40, 60]].map(([X, y], i) => bane(`M${x + X} ${y + 8}q-4 -6 0 -11t0 -11`, "#6db4db", 2.4, `class="b-blink" style="--v:2.4s;animation-delay:${i * .7}s"`)).join("")))) + h.pynt(`<rect x="${x}" y="34" width="188" height="262" rx="14" fill="none" stroke="${kald ? "#8db6d8" : "#e5a96a"}" stroke-width="2.4"/>`);
    };
    return panel(4, false) + panel(208, true) + h.d("varme", [[74, 0], [110, .5], [156, 1]].map(([x, d]) => `<g class="b-flyt" style="--v:2.2s;--ay:-5px;animation-delay:${d}s">${pil([[x, 88], [x, 50]], "#e8662a", 7)}</g>`).join("")) + h.pynt(pil([[362, 90], [362, 68]], "#e8662a", 3));
  }
});
/* ---------- Forsvaret mot sykdom ---------- */
const virus = (r = 11, f = "#e2574c") => alle(9, i => { const a = i * 2 * PI / 9; return `<path d="M${r1(cos(a) * r * .8)} ${r1(sin(a) * r * .8)}L${r1(cos(a) * r * 1.32)} ${r1(sin(a) * r * 1.32)}" stroke="${mork(f, .3)}" stroke-width="${r1(r * .17)}"/><circle cx="${r1(cos(a) * r * 1.4)}" cy="${r1(sin(a) * r * 1.4)}" r="${r1(r * .19)}" fill="${mork(f, .15)}"/>`; }) + `<circle r="${r}" fill="${f}" stroke="${mork(f, .4)}" stroke-width="1.5"/><circle cx="${r1(-r * .3)}" cy="${r1(-r * .35)}" r="${r1(r * .3)}" fill="#fff" opacity=".45"/>`;
const bakterie = (s = 1, f = "#7dbb45") => `<g transform="scale(${s})"><path d="M-15 2Q-24 8 -28 2T-38 4M-15 -3Q-24 -10 -30 -6" fill="none" stroke="${mork(f, .35)}" stroke-width="1.7" stroke-linecap="round"/><rect x="-16" y="-8.5" width="32" height="17" rx="8.5" fill="${f}" stroke="${mork(f, .45)}" stroke-width="1.7"/><path d="M-9 -4Q0 -6.5 8 -4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/><path d="M-6 2Q-2 -2 1 2T8 1" stroke="${mork(f, .4)}" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`;
const antistoff = (s = 1, f = "#8a4fc4") => `<g transform="scale(${s})"><path d="M0 11V0L-7 -9M0 0L7 -9" fill="none" stroke="${mork(f, .4)}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 11V0L-7 -9M0 0L7 -9" fill="none" stroke="${f}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -6.5L-7 -9M5 -6.5L7 -9" stroke="#ffd24a" stroke-width="3.4" stroke-linecap="round"/></g>`;
const sett = (x, y, s, v = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${v ? `rotate(${r1(v)})` : ""}">${s}</g>`;
const immuncelle = (h, r, f, kj = mork(f, .3)) => `<path d="${K(fra(16, i => { const a = i * PI / 8, q = r * (i % 2 ? 1.04 : .97); return [cos(a) * q, sin(a) * q]; }))}" fill="${h.rad([lysere(f, .6), f, mork(f, .1)])}" stroke="${mork(f, .4)}" stroke-width="1.9"/><circle cx="${r1(r * .1)}" cy="${r1(r * .1)}" r="${r1(r * .52)}" fill="${kj}" stroke="${mork(kj, .3)}" stroke-width="1.2"/><circle cx="${r1(-r * .05)}" cy="${r1(-r * .05)}" r="${r1(r * .18)}" fill="#fff" opacity=".35"/>`;
const makrofag = (h, r) => fyll(K([[-1, -.1], [-.86, -.55], [-.98, -.95], [-.55, -.78], [-.15, -.98], [.25, -.8], [.72, -.9], [.8, -.42], [1.05, .02], [.78, .36], [.88, .8], [.42, .74], [.05, 1], [-.32, .76], [-.8, .86], [-.78, .4]].map(([x, y]) => [x * r, y * r])), h.rad(["#fffbe6", "#ffe59a", "#eec04c"]), "#a57c1c", 2) + fyll(K([[.1, -.5], [.5, -.46], [.66, -.1], [.5, .26], [.2, .2], [.26, -.12]].map(([x, y]) => [x * r, y * r])), "#a37ad4", "#5f3a94", 1.5);
bilde("forsvar", {
  navn: "Kroppens ytre forsvar", b: 400, h: 350, bunn: "kropp",
  deler: {
    taarer: ["tårer", [184, 39], [128, 28, "end"], "Skyller øynene og inneholder et stoff som dreper bakterier."],
    slim: ["slim og\nflimmerhår", [200, 58], [272, 22, "start"], "I nesen og luftrøret. Slimet fanger støv og mikrober, og flimmerhårene frakter det opp."],
    spytt: ["spytt", [203, 71], [282, 74, "start"], "Dreper en del bakterier og skyller munnen."],
    hud: ["huden", [118, 158], [8, 108, "start"], "En tett mur av døde celler. Svetten gjør den litt sur, og det liker ikke bakterier."],
    syre: ["magesyre", [222, 214], [392, 126, "end"], "Så sur at de fleste mikrober dør."],
    gode: ["gode bakterier", [198, 262], [392, 338, "end"], "I tarmen og på huden. De tar plassen fra bakterier som kan gjøre deg syk."],
    mikrober: ["mikrober", [54, 222], [8, 300, "start"], "Bakterier og virus er overalt. De fleste kommer aldri inn."]
  },
  tegn: (h, o) => {
    const s = 1.75;
    return h.d("hud", `<path d="${kroppD(200, 6, s)}" fill="${h.lin(["#ffe3d0", "#f8cdb2"])}" stroke="#c9734d" stroke-width="4.5"/><path d="${kroppD(200, 6, s)}" fill="none" stroke="#ffd9c0" stroke-width="1.4"/>`) + h.pynt(fyll("M170 36Q168 4 200 5T230 36Q224 20 200 21T170 36Z", "#6b4329", "#3f2617", 1.4)) +
      h.d("taarer", speil(200, oval(188, 39, 6, 4, "#fff", "#7a4a32", 1.2) + sirk(188, 39, 2.6, "#4a3324") + fyll("M182 44Q178 50 182 53Q186 51 182 44Z", "#8fd0ee", "#2f78a8", 1.1))) + h.d("slim", fyll("M200 42Q205 52 207 57Q200 62 193 57Q195 52 200 42Z", "#f3b99a", "#b9785a", 1.2) + bane("M200 88V160M200 160Q196 176 182 186M200 160Q204 176 218 186", "#b56a63", 13) + bane("M200 88V160M200 160Q196 176 182 186M200 160Q204 176 218 186", "#ffd3c9", 10) + bane("M196 92V156M204 92V156", "#7cc9a4", 2.6) + alle(10, i => bane(`M196 ${96 + i * 6.4}l3 -3M204 ${96 + i * 6.4}l-3 -3`, "#8a4a44", 1.1))) +
      h.d("spytt", oval(200, 71, 11, 5, "#a33d45", "#7a2730", 1.3) + oval(200, 73, 7, 2.6, "#ee8086") + sirk(192, 71, 1.7, "#cfeefb") + sirk(208, 71, 1.7, "#cfeefb")) + h.pynt(bane("M208 88V192", "#c98a80", 5) + bane("M208 88V192", "#f0b3a8", 3)) +
      h.d("syre", fyll(K([[206, 188], [214, 192], [222, 186], [240, 190], [246, 208], [236, 228], [216, 236], [198, 232], [190, 236], [188, 228], [200, 222], [210, 214], [210, 202]]), "#f2a59a", "#9c4a42", 2) + h.klipp(`<path d="${K([[206, 188], [214, 192], [222, 186], [240, 190], [246, 208], [236, 228], [216, 236], [198, 232], [190, 236], [188, 228], [200, 222], [210, 214], [210, 202]])}"/>`, `<path d="M180 210Q200 206 220 210T260 208V250H180Z" fill="#cfe04a"/>` + [[222, 216], [232, 214], [214, 224], [226, 226]].map(([x, y]) => sirk(x, y, 2.2, "#f3fac0", "#8fa01e", .8)).join("")) + fyll(K([[206, 188], [214, 192], [222, 186], [240, 190], [246, 208], [236, 228], [216, 236], [198, 232], [190, 236], [188, 228], [200, 222], [210, 214], [210, 202]]), "none", "#9c4a42", 2)) +
      h.d("gode", ["M190 238Q160 236 158 254Q160 268 200 262T240 270Q240 284 200 280T162 288Q166 302 200 298Q214 298 206 310"].map(d => bane(d, "#9c5a4c", 14) + bane(d, "#f7c1b0", 11)).join("") + [[166, 254, 20, "#3f9ed0"], [186, 263, -6, "#7dbb45"], [212, 262, 8, "#e0862a"], [234, 272, 40, "#3f9ed0"], [212, 281, -8, "#7dbb45"], [184, 281, 4, "#e0862a"], [168, 292, 30, "#7dbb45"], [192, 299, 0, "#3f9ed0"]].map(([x, y, v, f]) => sett(x, y, `<rect x="-6" y="-3" width="12" height="6" rx="3" fill="${f}" stroke="${mork(f, .4)}" stroke-width="1"/>`, v)).join("")) +
      h.d("mikrober", [[54, 222, 0], [30, 170, 1], [344, 214, 1], [370, 260, 0], [24, 262, 1], [330, 288, 0]].map(([x, y, v], i) => `<g class="b-vugg" style="--v:${2 + i * .3}s;--a:7deg">${sett(x, y, v ? virus(9.5) : bakterie(.85), v ? 0 : 20 + i * 40)}</g>`).join("")) + h.pynt([[[72, 214], [88, 206], [78, 192]], [[322, 220], [306, 214], [316, 200]]].map(p => pil(p, "#5b5d78", 2.6)).join(""));
  }
});
bilde("immun", {
  navn: "Immunforsvaret steg for steg", b: 400, h: 384, bunn: "varm",
  deler: {
    spise: ["eteceller", [106, 80], [106, 138, "middle"], "Makrofager og andre fagocytter spiser bakterier og viser fram biter av dem."],
    hjelpe: ["T-hjelpecelle", [246, 66], [246, 20, "middle"], "Kjenner igjen biten og setter i gang resten av forsvaret."],
    b: ["B-celle", [196, 172], [264, 208, "middle"], "Hver B-celle passer til ett bestemt fremmed stoff. Den som passer, deler seg mange ganger."],
    plasma: ["plasmacelle", [112, 236], [66, 206, "middle"], "En B-celle som har blitt en fabrikk: opptil flere tusen antistoffer i sekundet."],
    antistoff: ["antistoffer", [52, 322], [60, 376, "middle"], "Fester seg til bakterien, så den ikke gjør skade og blir lettere å spise."],
    husk: ["hukommelses-\ncelle", [206, 300], [206, 354, "middle"], "Lever i mange år. Kommer den samme mikroben igjen, går alt mye fortere."],
    drepe: ["T-drepecelle", [340, 158], [394, 104, "end"], "Dreper kroppens egne celler når de er infisert av virus."],
    syk: ["infisert celle", [338, 262], [338, 330, "middle"], "En celle der virus lager nye virus."]
  },
  tegn: (h, o) => {
    const T = "#5d8fe0", TD = "#3aa39a", B = "#f08a5a", P = "#ffd24a", reseptor = (x, y, v) => sett(x, y, `<path d="M-5 -4V2Q0 7 5 2V-4" fill="none" stroke="#274f94" stroke-width="3.4" stroke-linecap="round"/>`, v), bit = (x, y) => sirk(x, y, 3.6, "#7dbb45", "#3f6a1c", 1.2), pp = p => pil(p, "#6a5a4a", 4);
    return h.pynt(sett(38, 32, bakterie(.85), 20) + sett(36, 106, bakterie(.85), -14) + pp([[150, 70], [204, 66]]) + pp([[230, 98], [214, 128]]) + pp([[276, 88], [312, 126]]) + pp([[168, 190], [146, 208]]) + pp([[202, 208], [206, 262]]) + pp([[88, 266], [70, 290]]) + pp([[340, 196], [340, 222]])) +
      h.d("spise", sett(96, 74, `<g class="b-puls" style="--v:3s;--a:1.03">` + makrofag(h, 42) + sirk(-14, 10, 14, "#fff4c4", "#a57c1c", 1.5) + sett(-14, 10, bakterie(.62), 30) + `</g>`) + bane("M136 70L144 70", "#a57c1c", 4) + bit(148, 70)) +
      h.d("hjelpe", sett(246, 66, immuncelle(h, 27, T)) + reseptor(216, 66, 90)) + h.d("drepe", sett(340, 158, immuncelle(h, 27, TD)) + sett(340, 190, `<path d="M-5 -4V2Q0 7 5 2V-4" fill="none" stroke="#15605a" stroke-width="3.4" stroke-linecap="round"/>`, 180)) +
      h.d("b", sett(196, 172, immuncelle(h, 27, B)) + [-150, -90, -30, 30, 90, 150].map(v => { const a = v * PI / 180; return sett(196 + cos(a) * 34, 172 + sin(a) * 34, antistoff(.66), v + 90); }).join("")) +
      h.d("plasma", sett(112, 236, `<path d="${K([[-36, -8], [-20, -28], [10, -30], [34, -14], [36, 10], [18, 28], [-12, 30], [-34, 16]])}" fill="${h.rad([lysere(B, .7), lysere(B, .15), B])}" stroke="${mork(B, .4)}" stroke-width="1.9"/><circle cx="14" cy="-4" r="13" fill="${mork(B, .3)}" stroke="${mork(B, .5)}" stroke-width="1.2"/>` + bane("M-24 -6Q-16 -12 -8 -6T-4 -12M-26 6Q-16 0 -6 8T6 16M-18 18Q-10 14 -2 22", mork(B, .35), 1.7))) +
      h.d("antistoff", [[42, 266, 30], [24, 288, -20], [90, 300, 60]].map(([x, y, v], i) => `<g class="b-vugg" style="--v:${2.4 + i * .4}s;--a:8deg">${sett(x, y, antistoff(.85), v)}</g>`).join("") + sett(52, 326, bakterie(1.15)) + [[36, 308, 180], [54, 306, 180], [71, 312, 215], [40, 344, 0], [60, 345, 0]].map(([x, y, v]) => sett(x, y, antistoff(.8), v)).join("")) +
      h.d("husk", sett(206, 300, immuncelle(h, 24, B) + `<circle r="29" fill="none" stroke="#e0a81e" stroke-width="3" stroke-dasharray="5 5"/>`) + [-150, -30, 90].map(v => { const a = v * PI / 180; return sett(206 + cos(a) * 32, 300 + sin(a) * 32, antistoff(.6), v + 90); }).join("")) +
      h.d("syk", sett(338, 266, `<path d="${K([[-46, -12], [-22, -32], [14, -34], [42, -20], [50, 8], [30, 32], [-6, 36], [-38, 24]])}" fill="${h.rad(["#ffe9dc", "#eebfa8", "#c98f78"])}" stroke="#93573c" stroke-width="2" stroke-dasharray="9 4"/>` + oval(14, 4, 14, 11, "#b89ad8", "#6a4597", 1.4) + sett(-22, -4, virus(7)) + sett(-8, 18, virus(6)) + sett(-2, -20, virus(5.5)) + sett(30, -8, virus(5))));
  }
});
const sproyte = (s = 1, v = 0) => `<g transform="rotate(${v})scale(${s})">${bane("M0 0V-16", "#7d8798", 2)}${fyll("M-4 -16H4L6 -22H-6Z", "#cfd8e4", "#5f6d84", 1.4)}<rect x="-8" y="-58" width="16" height="36" rx="3" fill="#f3fafe" stroke="#5f6d84" stroke-width="1.7"/><rect x="-6.5" y="-44" width="13" height="20.5" rx="2" fill="#8fd0ee"/>${bane("M-6 -30H0M-6 -36H0M-6 -42H0", "#5f6d84", 1.2)}<rect x="-6.5" y="-48" width="13" height="4.5" rx="1.5" fill="#5b5d78"/>${bane("M0 -48V-72", "#8a94a6", 4)}${bane("M-9 -73H9M-12 -58H12", "#5f6d84", 4)}</g>`;
bilde("vaksine", {
  navn: "Antistoff i blodet etter vaksine og smitte", b: 400, h: 302, bunn: "lab",
  deler: {
    dose1: ["1. dose", [92, 276], [92, 294, "middle"], "En ufarlig del av mikroben, eller oppskriften på den. Kroppen lærer den å kjenne."],
    svar1: ["første svar", [128, 193], [112, 146, "middle"], "Det tar en til to uker før det kommer mange antistoffer."],
    dose2: ["2. dose", [190, 276], [190, 294, "middle"], "Hukommelsescellene kjenner den igjen, og forsvaret blir sterkere."],
    svar2: ["sterkere svar", [220, 108], [168, 68, "middle"], "Flere antistoffer, og de varer lenger."],
    smitte: ["smittet", [300, 262], [300, 294, "middle"], "Nå kommer den ekte mikroben."],
    svar3: ["raskt svar", [326, 62], [272, 26, "middle"], "Forsvaret er klart, og du blir ikke syk eller bare litt syk."],
    uten: ["uten vaksine", [362, 184], [394, 150, "end"], "Uten vaksine starter forsvaret fra null, og du kan rekke å bli syk."]
  },
  tegn: h => {
    const ax = "#6a6c86", gy = 236, k1 = [[40, 234], [92, 234], [106, 230], [124, 200], [138, 186], [156, 194], [174, 205], [190, 210]], k2 = [[190, 210], [200, 186], [212, 126], [224, 104], [240, 108], [264, 124], [300, 138]], k3 = [[300, 138], [307, 116], [318, 72], [330, 56], [350, 58], [392, 74]], flate = (p, f) => `<path d="${K(p, false)}L${p[p.length - 1][0]} ${gy}L${p[0][0]} ${gy}Z" fill="${f}" opacity=".22"/>`;
    return h.pynt([1, 2, 3].map(i => bane(`M40 ${gy - i * 54}H392`, "#c9cbdc", 1, `opacity=".7"`)).join("") + `<text x="8" y="18" font-size="13" font-weight="700" fill="${ax}">mengde antistoff</text>`) + h.d("svar1", flate(k1, "#8a4fc4") + bane(K(k1, false), "#8a4fc4", 4.5)) + h.d("svar2", flate(k2, "#2f78d0") + bane(K(k2, false), "#2f78d0", 4.5)) + h.d("svar3", flate(k3, "#1f9a63") + bane(K(k3, false), "#1f9a63", 4.5)) + h.d("uten", bane(K([[300, 234], [322, 232], [342, 214], [360, 187], [376, 172], [392, 168]], false), "#d8413c", 3.4, `stroke-dasharray="8 6"`)) +
      h.pynt(bane(`M40 26V${gy}H394`, ax, 2) + sett(154, 160, antistoff(.8), 20) + sett(250, 84, antistoff(.8), -16) + sett(276, 100, antistoff(.8), 12) + sett(352, 34, antistoff(.8), 10) + sett(376, 48, antistoff(.8), -14) + `<text x="394" y="${gy + 40}" text-anchor="end" font-size="13" font-weight="700" fill="${ax}">tid</text>`) + h.d("dose1", sett(92, 252, "") + sproyteVed(92)) + h.d("dose2", sproyteVed(190)) + h.d("smitte", sett(300, 257, virus(9)) + bane("M300 230V242", "#a32a28", 3));
  }
});
const sproyteVed = x => sett(x, 241, sproyte(.5, 180)) + bane(`M${x} 230V240`, "#5f6d84", 3);
bilde("vaksinering", {
  navn: "Å ta vaksine", b: 400, h: 310, bunn: "lab",
  deler: {
    sproyte: ["sprøyte", [192, 232], [196, 160, "middle"], "Et lite stikk. Det gjør vondt et øyeblikk."],
    arm: ["overarmen", [146, 236], [66, 292, "middle"], "Vaksinen settes ofte i muskelen her."],
    helse: ["helsesykepleier", [300, 200], [318, 298, "middle"], "Den som gir vaksinen, har lært å gjøre det trygt."]
  },
  tegn: h => {
    const a = HUD[3], ak = mork(a, .32), b = HUD[1], bk = mork(b, .32), T = "#f2784b", G = "#4aa7b5", st = (d, f, k, w) => bane(d, k, w + 3.4) + bane(d, f, w);
    return h.pynt(`<path d="M0 250H400V310H0Z" fill="#dcd2ea"/>` + bane("M0 250H400", "#b9abd0", 2) + `<rect x="150" y="46" width="98" height="76" rx="6" fill="#fff" stroke="#b9abd0" stroke-width="2"/><path d="M199 108Q172 88 175 72Q178 60 189 62Q197 64 199 72Q201 64 209 62Q220 60 223 72Q226 88 199 108Z" fill="#f28ba0" stroke="#b8506a" stroke-width="1.7"/>`) +
      h.d("helse", fyll("M232 314Q230 218 262 200Q300 186 340 200Q374 216 374 314Z", h.lin([lysere(G, .25), G]), mork(G, .4), 1.9) + bane("M286 206L302 234L320 206", mork(G, .4), 2) + `<rect x="318" y="238" width="30" height="24" rx="3" fill="none" stroke="${mork(G, .3)}" stroke-width="1.7"/>` + `<g transform="translate(302 126)scale(1.16)">${ansikt(h, { hud: b, sveis: "skaut", skaut: "#7a5bb0", voksen: true, munn: "smil", blikk: [-1.6, 1] })}</g>`) +
      h.pynt(fyll("M52 314Q48 226 72 212Q100 200 128 212Q150 226 148 314Z", h.lin([lysere(T, .25), T]), mork(T, .4), 1.9) + fyll("M87 186H115V210Q101 224 87 210Z", mork(a, .1), ak, 1.6) + bane("M76 212Q101 234 126 212", mork(T, .4), 2) + `<path d="M56 268Q100 282 147 268V286Q100 298 55 286Z" fill="#ffd8a8"/>`) + h.d("arm", st("M134 224Q152 250 152 330", a, ak, 25) + bane("M132 218Q144 226 148 236", mork(T, .4), 34) + bane("M132 218Q143 225 147 233", T, 30.5) + bane("M150 238Q154 256 154 280", "#fff", 5, `opacity=".4"`)) +
      `<g transform="translate(101 140)scale(1.2)">${ansikt(h, { hud: a, haar: HAAR.rod, sveis: "bob", briller: true, munn: "smil", blikk: [1.4, .6] })}</g>` +
      h.d("sproyte", sett(163, 252, sproyte(.95, 62)) + "") + h.d("helse", st("M258 226Q222 262 214 238", G, mork(G, .4), 27) + st("M218 246Q214 236 212 228", b, bk, 17) + bane("M204 236L222 226M208 242L225 233", bk, 9.5) + bane("M204 236L222 226M208 242L225 233", b, 6.6)) + h.pynt(`<g transform="translate(-330 -18)rotate(-8 356 284)"><rect x="336" y="277" width="42" height="14" rx="7" fill="#f3c08c" stroke="#b07a44" stroke-width="1.5"/><rect x="349" y="278" width="16" height="12" fill="#fbe0c2"/></g>`);
  }
});
bilde("smitte", {
  navn: "Slik smitter vi, og slik stopper vi smitten", b: 400, h: 372, bunn: "",
  deler: {
    draaper: ["dråper", [96, 78], [96, 168, "middle"], "Når noen hoster eller nyser, flyr små dråper med virus gjennom lufta."],
    beroring: ["berøring", [286, 92], [304, 168, "middle"], "Virus på hendene havner på dørhåndtak, og derfra på neste hånd."],
    vask: ["vask hendene", [92, 272], [96, 360, "middle"], "Såpe løser opp fettlaget rundt mange virus og skyller bort bakterier. Vask i 40–60 sekunder."],
    albue: ["host i albuen", [310, 276], [304, 360, "middle"], "Da kommer ikke dråpene på hendene eller andre folk."]
  },
  tegn: (h, o) => {
    const rute = (x, y, f, k, n, s) => h.d(n, h.klipp(`<rect x="${x}" y="${y}" width="188" height="144" rx="14"/>`, `<rect x="${x}" y="${y}" width="188" height="144" fill="${h.lin([lysere(f, .5), f])}"/>${s}`) + `<rect x="${x}" y="${y}" width="188" height="144" rx="14" fill="none" stroke="${k}" stroke-width="2.2"/>`), kr = (x, y, f, w = 44) => fyll(`M${x - w} ${y + 90}Q${x - w} ${y + 6} ${x - w * .4} ${y}H${x + w * .4}Q${x + w} ${y + 6} ${x + w} ${y + 90}Z`, h.lin([lysere(f, .2), f]), mork(f, .4), 1.7), st = (d, f, k, w) => bane(d, k, w + 3) + bane(d, f, w), r = tilfeldig(6), H = HUD[2], hk = mork(H, .36);
    const hode = (x, y, s, e) => `<g transform="translate(${x} ${y})scale(${s})">${ansikt(h, e)}</g>`, dr = alle(24, i => { const t = .08 + i / 24 * .92, y = 87 - t * 12 + (r.tall() - .5) * 60 * t; return sirk(52 + t * 82, y, 1.4 + r.tall() * 2.2, "#bfe6f8", "#3f93c0", 1); });
    return rute(4, 6, "#ffe1b8", "#e5a96a", "draaper", kr(44, 112, "#5b8fd6") + kr(160, 112, "#5cb089") + hode(44, 70, .92, { hud: HUD[0], haar: HAAR.lys, sveis: "kort", munn: "o", blikk: [1.4, .3] }) + hode(162, 70, .92, { hud: HUD[2], haar: HAAR.svart, sveis: "topp", munn: "rett", app: false, blikk: [-1.4, 0] }) + `<g class="b-flyt" style="--v:1.6s;--ax:4px;--ay:0">${dr}</g>` + sett(92, 66, virus(5)) + sett(112, 92, virus(5)) + sett(104, 48, virus(4.5))) +
      rute(208, 6, "#e3d9f3", "#a894cc", "beroring", `<rect x="208" y="6" width="96" height="144" fill="#c98a55"/><rect x="222" y="18" width="66" height="50" rx="4" fill="none" stroke="#96602f" stroke-width="2"/><rect x="222" y="106" width="66" height="60" rx="4" fill="none" stroke="#96602f" stroke-width="2"/>` + bane("M304 0V160", "#7d4d22", 3) + `<rect x="272" y="66" width="20" height="46" rx="6" fill="${h.lin(["#f1f4f9", "#aab4c4"], 0)}" stroke="#6a7488" stroke-width="1.7"/>` + bane("M282 82H232", "#6a7488", 13) + bane("M282 82H232", "#dfe5ee", 9.5) + bane("M280 79.5H236", "#fff", 2) + st("M404 150Q360 122 312 96", HUD[3], mork(HUD[3], .32), 26) + fyll(K([[318, 80], [296, 70], [278, 72], [270, 84], [276, 100], [296, 110], [318, 106]]), HUD[3], mork(HUD[3], .32), 1.8) + bane("M262 74V96M271 72V98M280 71V99M289 71V98", mork(HUD[3], .32), 11) + bane("M262 74V96M271 72V98M280 71V99M289 71V98", HUD[3], 8) + bane("M300 76Q284 62 270 68", mork(HUD[3], .32), 12) + bane("M302 78Q284 62 270 68", HUD[3], 9) + sett(240, 74, virus(5.5)) + sett(250, 92, virus(5)) + sett(300, 92, virus(5.5)) + sett(278, 54, virus(4.5)) + sett(330, 104, virus(5))) +
      rute(4, 198, "#c8e8f7", "#7fb4d2", "vask", `<path d="M4 312H192V342H4Z" fill="#fff"/><path d="M20 300H176Q170 330 150 342H46Q26 330 20 300Z" fill="${h.lin(["#ffffff", "#dbe6ef"])}" stroke="#8fa6b8" stroke-width="2"/>` + bane("M34 196V214Q34 226 48 226H84Q96 226 96 238", "#7a8698", 14) + bane("M34 196V214Q34 226 48 226H84Q96 226 96 238", "#e3e9f1", 10.5) + `<path d="M90 246Q88 280 92 312H100Q104 280 102 246Z" fill="#8fd0ee" opacity=".85"/>` + bane("M94 250V306", "#fff", 1.8) + st("M-4 296Q30 296 58 282", H, hk, 24) + st("M200 296Q160 296 134 282", H, hk, 24) + fyll(K([[52, 270], [78, 262], [112, 268], [122, 282], [104, 294], [72, 298], [52, 294]]), H, hk, 1.8) + fyll(K([[140, 272], [116, 264], [86, 268], [74, 280], [88, 292], [120, 298], [140, 294]]), lysere(H, .08), hk, 1.8) + bane("M88 272Q98 270 110 272M84 279Q96 277 110 280M88 286Q100 285 112 288", hk, 1.8) + [[76, 264, 8], [92, 260, 6], [122, 262, 9], [108, 257, 5], [136, 276, 6], [66, 288, 7], [102, 300, 8], [124, 298, 6], [84, 302, 5], [58, 270, 4], [146, 250, 5], [156, 232, 7], [128, 240, 4]].map(([x, y, q]) => sirk(x, y, q, "#ffffff", "#8cbcd8", 1.2, `fill-opacity=".85"`) + sirk(x - q * .3, y - q * .35, q * .24, "#fff")).join("") + `<g transform="translate(160 300)"><rect x="-13" y="-34" width="26" height="34" rx="6" fill="#f7a8c4" stroke="#b0527a" stroke-width="1.7"/><rect x="-5" y="-43" width="10" height="9" fill="#fff" stroke="#b0527a" stroke-width="1.5"/>${bane("M0 -43V-48H-12", "#b0527a", 4)}</g>`) +
      rute(208, 198, "#cdeccd", "#84bf88", "albue", kr(306, 306, "#d9608a", 50) + hode(306, 254, 1.02, { hud: HUD[1], haar: HAAR.morkbrun, sveis: "langt", munn: "rett", app: true }) + bane("M344 316Q380 296 338 276", "#93315a", 32) + bane("M344 316Q380 296 338 276", "#d9608a", 28.5) + bane("M352 292Q318 262 272 292", "#93315a", 31) + bane("M352 292Q318 262 272 292", "#e67fa3", 27.5) + bane("M346 280Q318 262 288 272", "#fff", 3, `opacity=".45"`) + st("M270 293L254 306", HUD[1], mork(HUD[1], .32), 17) + bane("M330 284Q340 280 346 286M322 296Q330 290 338 292", "#93315a", 1.7));
  }
});
/* ---------- Forplantning og liv ---------- */
const eggcelle = (h, r, z = 1) => (z ? `<circle r="${r1(r * 1.28)}" fill="#ffe9f0" stroke="#e2a0b8" stroke-width="1.4" opacity=".9"/>` : "") + `<circle r="${r}" fill="${h.rad(["#fff6d8", "#ffdf94", "#f0b850"])}" stroke="#b9822a" stroke-width="1.7"/><circle cx="${r1(r * .15)}" cy="${r1(r * .1)}" r="${r1(r * .34)}" fill="#f2a08a" stroke="#b35a48" stroke-width="1.2"/>`;
const saedcelle = (s = 1, v = 0, anim = true) => `<g transform="rotate(${v})scale(${s})"><g class="${anim ? "b-vugg" : ""}" style="--v:.7s;--a:5deg"><path d="M-6 0Q-14 -5 -21 0T-36 0T-48 1" fill="none" stroke="#4d6fa8" stroke-width="2.2" stroke-linecap="round"/></g><rect x="-10" y="-2.4" width="7" height="4.8" rx="2" fill="#f2a65e" stroke="#a45a1c" stroke-width="1"/><path d="M-4 0Q-3 -5.5 4 -5Q11 -3.5 11 0Q11 3.5 4 5Q-3 5.5 -4 0Z" fill="#a9c4f2" stroke="#3d5f9e" stroke-width="1.5"/><ellipse cx="3" rx="4" ry="2.6" fill="#5f86c9"/></g>`;
bilde("livmor", {
  navn: "Livmoren, egglederne og eggstokkene", b: 400, h: 310, bunn: "kropp",
  deler: {
    eggleder: ["eggleder", [122, 76], [60, 34, "middle"], "Her møter eggcellen sædcellene. Bittesmå flimmerhår frakter egget mot livmoren."],
    eggstokk: ["eggstokk", [72, 160], [8, 236, "start"], "To stykker. Her modnes eggcellene, og her lages østrogen og progesteron."],
    egg: ["eggcelle", [344, 122], [392, 88, "end"], "Omtrent én gang i måneden løsner et modent egg. Det er eggløsning."],
    livmor: ["livmorens\nmuskelvegg", [158, 132], [104, 288, "middle"], "Livmoren er på størrelse med en liten pære. Veggen er en sterk muskel som strekker seg når fosteret vokser."],
    slimhinne: ["slimhinnen", [235, 107], [290, 34, "middle"], "Blir tykkere hver måned. Setter det seg ikke fast et befruktet egg, løsner den og kommer ut som mensen."],
    hals: ["livmorhalsen", [214, 214], [392, 226, "end"], "Den trange åpningen nederst i livmoren."],
    skjede: ["skjeden", [212, 270], [392, 288, "end"], "Et elastisk rør fra livmoren og ut."]
  },
  tegn: (h, o) => {
    const veg = h.rad(["#f7b3a8", "#e58a84", "#c25f62"], { x: .4, y: .3, r: .8 }), k = "#8e3a44", rorv = "M146 88Q124 70 96 74Q62 80 44 106", par = f => f(1) + `<g transform="translate(400 0)scale(-1 1)">${f(2)}</g>`;
    return h.d("skjede", fyll("M176 224Q180 262 172 314H228Q220 262 224 224Z", h.lin(["#f3a59e", "#dd7f80"], 0), k, 2) + fyll("M194 232Q196 266 192 314H208Q204 266 206 232Z", "#a8404e") + bane("M188 250Q190 280 184 306M212 250Q210 280 216 306", "#fff", 2, `opacity=".35"`)) +
      h.d("eggleder", par(() => bane(rorv, k, 19) + bane(rorv, "#ef9d96", 15.5) + bane("M150 92Q124 76 98 80Q68 84 52 104", "#a8404e", 4) + bane("M52 98L36 106M50 102L34 118M50 106L40 128M54 108L50 132M46 98L30 98", k, 8.5) + bane("M52 98L36 106M50 102L34 118M50 106L40 128M54 108L50 132M46 98L30 98", "#f4aba3", 5.5))) +
      h.pynt(par(() => bane("M96 160Q130 158 152 142", "#c98a80", 8) + bane("M96 160Q130 158 152 142", "#f0c3b6", 5))) +
      h.d("eggstokk", par(q => fyll(K([[46, 160], [58, 142], [82, 140], [100, 152], [98, 172], [80, 184], [58, 180]]), h.rad(["#fff3ea", "#f7cfc0", "#dda08e"]), "#9c5a4c", 1.9) + [[62, 156, 4], [74, 150, 6], [88, 158, 8], [66, 170, 7]].map(([x, y, r]) => sirk(x, y, r, "#cdeaf5", "#5f9ab5", 1.3) + sirk(x, y, r * .42, "#ffdf94", "#b9822a", .9)).join("") + (q === 2 ? fyll(K([[52, 150], [60, 138], [70, 142], [68, 152], [58, 156]]), "#ffd76a", "#a57c1c", 1.4) : ""))) +
      h.d("livmor", fyll(K([[146, 74], [172, 62], [200, 58], [228, 62], [254, 74], [262, 98], [254, 134], [236, 172], [226, 204], [228, 234], [200, 244], [172, 234], [174, 204], [164, 172], [146, 134], [138, 98]]), veg, k, 2.2) + bane("M150 92Q160 140 180 186M250 92Q240 140 220 186M160 78Q198 66 240 78", "#fff", 1.6, `opacity=".3"`)) +
      h.d("slimhinne", fyll(K([[156, 92], [178, 88], [200, 92], [222, 88], [244, 92], [236, 122], [220, 156], [210, 188], [200, 194], [190, 188], [180, 156], [164, 122]]), "#d9465a", "#8e2438", 1.6) + fyll(K([[172, 100], [200, 103], [228, 100], [218, 130], [206, 160], [200, 178], [194, 160], [182, 130]]), "#8f2338") + alle(9, i => sirk(176 + i % 5 * 12, 97 + (i > 4 ? 2 : 0), 2.4, "#ff8f98", "", 0))) + h.d("hals", bane("M200 186V236", "#8f2338", 6) + bane("M180 206Q184 224 182 236M220 206Q216 224 218 236", "#8e3a44", 1.6, `opacity=".6"`) + `<rect x="176" y="198" width="48" height="42" fill="#fff" opacity=".01"/>`) +
      h.d("egg", sett(344, 122, `<g class="b-flyt" style="--v:3s;--ay:-4px">${eggcelle(h, 6.5)}</g>`)) + h.pynt(pil([[322, 104], [306, 84], [282, 78]], "#7a4a86", 2.6));
  }
});
bilde("testikkel", {
  navn: "Testikkelen skåret gjennom, og en sædcelle", b: 400, h: 300, bunn: "kropp",
  deler: {
    kanaler: ["sædkanaler", [122, 190], [8, 288, "start"], "Mange meter tynne rør. Her lages millioner av sædceller hver dag, fra puberteten og resten av livet."],
    bitestikkel: ["bitestikkel", [178, 170], [206, 250, "start"], "Her modnes sædcellene og lagres."],
    saedleder: ["sædleder", [176, 44], [204, 24, "start"], "Fører sædcellene videre opp mot urinrøret."],
    aarer: ["blodårer", [130, 54], [8, 34, "start"], "Gir oksygen og næring, og frakter testosteron ut i kroppen."],
    pung: ["pungen", [48, 214], [8, 124, "start"], "Holder testiklene litt kjøligere enn resten av kroppen. Det trenger sædcellene."],
    hode: ["hode med DNA", [352, 128], [392, 86, "end"], "Halvparten av arvestoffet til et nytt menneske."],
    midt: ["mitokondrier", [318, 145], [392, 196, "end"], "Gir energi til svømmingen."],
    hale: ["hale", [266, 152], [262, 218, "middle"], "Driver sædcellen framover."]
  },
  tegn: (h, o) => {
    const r = tilfeldig(9), T = K([[104, 88], [140, 92], [166, 122], [170, 168], [156, 210], [122, 230], [86, 220], [64, 184], [62, 140], [76, 104]]), krus = (x0, y0, x1, y1) => vind([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + 2], [x1, y1]], 4.4, 9, 0);
    return h.d("pung", fyll(K([[98, 64], [150, 64], [196, 96], [212, 160], [190, 222], [140, 252], [88, 248], [48, 214], [38, 150], [58, 92]]), h.rad(["#f9d3b8", "#efb691", "#d99870"]), "#a8683f", 2.2)) + h.pynt(`<path d="${K([[104, 78], [150, 82], [186, 112], [194, 160], [174, 210], [128, 238], [84, 230], [54, 190], [52, 138], [70, 96]])}" fill="#fbe3d8"/>`) +
      h.d("aarer", ["M116 -6Q112 40 126 66T126 100"].map(d => bane(d, "#8f2320", 7) + bane(d, ROD, 4.5)).join("") + bane("M134 -6Q142 30 134 60T136 104", "#3b4590", 7) + bane("M134 -6Q142 30 134 60T136 104", "#6c76cc", 4.5)) +
      h.d("saedleder", bane("M184 214Q200 200 194 150Q190 96 178 60Q172 30 176 -8", "#3f6f8f", 11) + bane("M184 214Q200 200 194 150Q190 96 178 60Q172 30 176 -8", "#9cc8e2", 7.5) + bane("M184 214Q200 200 194 150Q190 96 178 60Q172 30 176 -8", "#e6f4fb", 2)) +
      h.d("bitestikkel", fyll(K([[128, 84], [156, 82], [178, 104], [188, 146], [186, 188], [176, 216], [160, 226], [158, 212], [170, 188], [174, 150], [164, 116], [146, 100], [130, 98]]), "#8fb4ee", "#3d5f9e", 2) + bane(vind([[136, 92], [158, 94], [174, 118], [181, 150], [178, 186], [166, 214]], 4, 10, 0), "#3d5f9e", 1.7)) +
      h.d("kanaler", fyll(T, "#fff3e2", "#a8683f", 2.4) + [[84, 112, 142, 140], [72, 136, 142, 150], [68, 162, 144, 160], [72, 186, 144, 168], [88, 208, 146, 178], [112, 220, 150, 188], [112, 98, 146, 130]].map(q => bane(krus(...q), "#b0713f", 5.4) + bane(krus(...q), "#f6bd85", 3)).join("") + bane("M146 126Q160 156 150 192", "#b0713f", 6) + bane("M146 126Q160 156 150 192", "#f6bd85", 3.6) + bane("M152 140Q164 128 162 112", "#b0713f", 4) + bane("M152 140Q164 128 162 112", "#f6bd85", 2)) +
      h.pynt(sirk(150, 154, 9, "none", "#3b3350", 2.2) + `<path d="M158 149L236 106M157 161L234 190" stroke="#3b3350" stroke-width="1.7" stroke-dasharray="5 5"/><rect x="230" y="98" width="164" height="78" rx="16" fill="#fffaf5" stroke="#3b3350" stroke-width="2.6"/>`) +
      h.d("hale", bane("M312 146Q300 134 288 146T264 152T242 158", "#3d5f9e", 5) + bane("M312 146Q300 134 288 146T264 152T242 158", "#a9c4f2", 2.2)) + h.d("midt", `<g transform="translate(318 144)rotate(-24)"><rect x="-13" y="-6" width="26" height="12" rx="5" fill="#f2a65e" stroke="#a45a1c" stroke-width="1.7"/>${bane("M-8 -5L-5 5M-2 -5L1 5M4 -5L7 5", "#a45a1c", 1.6)}</g>`) + h.d("hode", `<g transform="translate(350 129)rotate(-24)"><path d="M-22 0Q-20 -15 4 -15Q26 -11 27 0Q26 11 4 15Q-20 15 -22 0Z" fill="${h.rad(["#dbe8ff", "#a9c4f2", "#7ea3df"])}" stroke="#3d5f9e" stroke-width="2"/><ellipse cx="0" cy="0" rx="13" ry="9" fill="#5f86c9" stroke="#2f4f8c" stroke-width="1.3"/>${bane("M-8 0Q-4 -6 0 0T8 0", "#dbe8ff", 1.8)}</g>`);
  }
});
bilde("menssyklus", {
  navn: "Menstruasjonssyklusen i 28 dager", b: 400, h: 370, bunn: "lab",
  deler: {
    folikkel: ["egget modnes", [122, 62], [122, 20, "middle"], "I eggstokken vokser en eggblære med en eggcelle inni."],
    losning: ["eggløsning", [214, 60], [214, 20, "middle"], "Omtrent 14 dager før neste mens. I en syklus på 28 dager er det dag 14."],
    gult: ["det gule legemet", [308, 62], [318, 20, "middle"], "Det som er igjen av eggblæren. Lager progesteron i omtrent to uker."],
    ostrogen: ["østrogen", [173, 146], [100, 126, "middle"], "Får slimhinnen i livmoren til å vokse."],
    lh: ["LH", [199, 126], [240, 118, "start"], "Et hormon fra hypofysen. En kraftig topp utløser eggløsningen."],
    progesteron: ["progesteron", [300, 146], [346, 122, "middle"], "Gjør slimhinnen klar til å ta imot et befruktet egg."],
    mens: ["mens", [50, 322], [66, 364, "middle"], "De første 3–7 dagene. Slimhinnen løsner og kommer ut sammen med litt blod."],
    slimhinne: ["slimhinnen vokser", [252, 302], [252, 364, "middle"], "Blir tykk og full av blodårer, klar for et befruktet egg."]
  },
  tegn: h => {
    const X = d => 24 + (d - 1) * 13.2, ax = "#6a6c86", kur = (p, f, w = 4) => bane(K(p.map(([d, y, z]) => [X(d), y, z]), false, .34), f, w), foll = (d, r, v) => sett(X(d), 60, sirk(0, 0, r, h.rad(["#eefafe", "#bfe3f2"]), "#5f9ab5", 1.7) + (v ? sirk(-r * .3, r * .25, r * .36, "#ffdf94", "#b9822a", 1.2) : ""));
    const tykk = d => d < 5 ? 34 - d * 5.2 : d < 14 ? 9 + (d - 5) * 4.4 : d < 25 ? 48.6 + (d - 14) * 1.5 : 65 - (d - 25) * 4, topp = fra(28, i => [X(i + 1), 336 - tykk(i + 1) - (i % 2 ? 3 : 0)]);
    return h.pynt(`<rect x="24" y="32" width="${r1(X(5.5) - 24)}" height="304" fill="#f7b9b6" opacity=".35"/><rect x="${r1(X(12))}" y="32" width="${r1(X(15) - X(12))}" height="304" fill="#ffe08a" opacity=".45"/>` + bane("M24 94H392M24 222H392", "#c9cbdc", 1.4) + bane("M24 336H392", ax, 2) + [1, 5, 10, 14, 20, 25, 28].map(d => bane(`M${r1(X(d))} 222v5`, ax, 1.7) + `<text x="${r1(X(d) + (d > 27 ? 2 : 0))}" y="240" text-anchor="middle" font-size="13" font-weight="700" fill="${ax}">${d}</text>`).join("") + `<text x="8" y="240" font-size="13" font-weight="700" fill="${ax}"></text>`) +
      h.d("folikkel", foll(3, 6, 1) + foll(6, 9, 1) + foll(9, 13, 1) + foll(12, 17, 1)) + h.d("losning", sett(X(14) + 5, 66, `<path d="M-13 -6A14 14 0 1 0 8 -11" fill="#e3f4fa" stroke="#5f9ab5" stroke-width="1.8" stroke-linecap="round"/>`) + sett(X(15) + 4, 47, `<g class="b-flyt" style="--v:2.4s;--ay:-4px">${eggcelle(h, 5)}</g>`)) + h.d("gult", [[18.6, 12], [22, 15], [25.2, 11], [27.6, 7]].map(([d, r], i) => sett(X(d), 60, `<path d="${K(fra(10, j => { const a = j * PI / 5, q = r * (j % 2 ? 1.1 : .92); return [cos(a) * q, sin(a) * q]; }))}" fill="${h.rad(["#fff0a8", ["#ffd44d", "#ffcd3a", "#f0c65a", "#e6d2a0"][i]])}" stroke="#a57c1c" stroke-width="1.7"/>`)).join("")) +
      h.d("progesteron", kur([[1, 214], [12, 212], [15, 200], [18, 164], [21, 142], [23, 144], [26, 186], [28, 212]], "#1f9a63")) + h.d("ostrogen", kur([[1, 208], [5, 204], [9, 184], [12, 142], [13, 134], [15, 178], [18, 176], [21, 164], [24, 174], [28, 207]], "#e0518c")) + h.d("lh", kur([[1, 210], [10, 207], [12.6, 192], [13.3, 160], [14, 110, 1], [14.8, 160], [15.4, 194], [17, 208], [28, 212]], "#2f78d0", 3.4)) +
      h.d("slimhinne", `<path d="${K(topp, false, .3)}L${r1(X(28))} 336L24 336Z" fill="${h.lin(["#ff9aa2", "#e2576a", "#c23f55"])}" stroke="#8e2438" stroke-width="1.8"/>` + alle(11, i => { const d = 8 + i * 1.9, t = tykk(d); return bane(`M${r1(X(d))} 334Q${r1(X(d) + 5)} ${r1(334 - t * .35)} ${r1(X(d))} ${r1(334 - t * .55)}T${r1(X(d) + 1)} ${r1(334 - t * .8)}`, "#8e2438", 1.7, `opacity=".7"`); })) + h.d("mens", [[1.4, 318], [2.4, 326], [3.2, 316], [4.1, 325]].map(([d, y], i) => fyll(`M${r1(X(d))} ${y - 9}Q${r1(X(d) + 6)} ${y} ${r1(X(d))} ${y + 3}Q${r1(X(d) - 6)} ${y} ${r1(X(d))} ${y - 9}Z`, "#d8283c", "#fff", 1.2)).join("") + `<rect x="24" y="290" width="56" height="46" fill="#fff" opacity=".01"/>`);
  }
});
bilde("befruktning", {
  navn: "Fra egg og sædcelle til en liten klump av celler", b: 400, h: 330, bunn: "kropp",
  deler: {
    egg: ["eggcelle", [112, 92], [60, 30, "middle"], "Kroppens største celle, så vidt synlig for øyet. Den har halvparten av arvestoffet."],
    saed: ["sædcelle", [250, 71], [330, 26, "middle"], "Mange prøver, men bare én slipper inn. Den har den andre halvparten av arvestoffet."],
    kjerne: ["cellekjerne", [156, 114], [330, 108, "middle"], "Når de to kjernene smelter sammen, er egget befruktet."],
    en: ["1 celle", [44, 262], [44, 318, "middle"], "Det befruktede egget kalles en zygote. Her ligger oppskriften på et nytt menneske."],
    to: ["2", [120, 262], [120, 318, "middle"], "Etter omtrent ett døgn."],
    fire: ["4", [196, 262], [196, 318, "middle"], "Etter omtrent to døgn."],
    klump: ["klump", [272, 262], [272, 318, "middle"], "Etter omtrent fire døgn, på vei gjennom egglederen."],
    blastocyst: ["festes i\nlivmoren", [352, 262], [352, 308, "middle"], "Etter omtrent en uke. Cellene inni blir til fosteret, og de ytterste blir til morkaken."]
  },
  tegn: (h, o) => {
    const celle = (x, y, r) => sirk(x, y, r, h.rad(["#fff6d8", "#ffdf94", "#f0b850"]), "#b9822a", 1.5) + sirk(x + r * .1, y + r * .1, r * .3, "#f2a08a", "#b35a48", 1), hinne = (x, y, r) => sirk(x, y, r, "#ffe9f0", "#e2a0b8", 1.6), r = tilfeldig(5);
    const mot = [[-150, 0], [-105, .3], [-60, 0], [-22, .4], [20, .1], [62, .3], [104, 0], [146, .3], [178, .2]].map(([v, d]) => { const a = v * PI / 180, q = 104 + d * 26; return [156 + cos(a) * q, 116 + sin(a) * q * .92, v + 180]; }).filter(q => q[1] < 206 && q[1] > 14 && q[0] > 20);
    return h.pynt(sirk(156, 116, 94, "#ffeaf1", "", 0, `opacity=".75"`) + alle(26, i => { const a = i * 2 * PI / 26, q = 90 + (i % 2) * 7; return q > 95 && 116 + sin(a) * q > 208 ? "" : sirk(156 + cos(a) * q, 116 + sin(a) * q, 7.5, "#ffd3e0", "#e2a0b8", 1.2) + sirk(157 + cos(a) * q, 117 + sin(a) * q, 2.6, "#d77fa0"); })) +
      h.d("egg", sirk(156, 116, 80, "#ffe1ea", "#dd93ae", 2) + sirk(156, 116, 69, h.rad(["#fffbe9", "#ffe7a6", "#f3bf5c"]), "#b9822a", 2.2) + alle(34, () => { const a = r.tall() * 2 * PI, q = 60 * Math.sqrt(r.tall()); return sirk(156 + cos(a) * q, 116 + sin(a) * q, 1.4 + r.tall() * 1.6, "#e8b24c", "", 0, `opacity=".6"`); })) + h.d("kjerne", sirk(156, 114, 22, h.rad(["#ffd3c4", "#f2a08a", "#d97a62"]), "#a34a38", 1.8) + sirk(162, 119, 6, "#a34a38") + bane("M146 104Q150 110 146 116M154 100Q158 106 152 110", "#a34a38", 1.6)) +
      h.d("saed", mot.map(([x, y, v]) => sett(x, y, saedcelle(1.05), v)).join("") + sett(225, 84, saedcelle(1.15, 0), 152)) +
      h.pynt(bane("M10 214H390", "#e3b3a8", 1.4) + [[72, 92], [148, 168], [224, 242], [303, 322]].map(([a, b]) => pil([[a, 262], [b, 262]], "#a5685c", 3)).join("")) + h.d("en", hinne(44, 262, 25) + celle(44, 262, 20)) + h.d("to", hinne(120, 262, 25) + celle(111, 262, 11.5) + celle(130, 262, 11.5)) + h.d("fire", hinne(196, 262, 25) + celle(188, 253, 10) + celle(205, 255, 10) + celle(187, 270, 10) + celle(204, 272, 10)) +
      h.d("klump", hinne(272, 262, 25) + [[264, 250], [278, 249], [257, 262], [271, 262], [285, 261], [263, 275], [277, 275]].map(([x, y]) => celle(x, y, 7.6)).join("")) + h.d("blastocyst", `<path d="M322 288Q352 276 400 286V296H322Z" fill="#e2576a"/>` + bane("M322 288Q352 276 400 286", "#8e2438", 1.8) + sirk(352, 256, 25, "#cfeaf6", "#5f9ab5", 1.4) + alle(15, i => { const a = i * 2 * PI / 15; return celle(352 + cos(a) * 23, 256 + sin(a) * 23, 5.4); }) + [[345, 268], [354, 271], [363, 266], [350, 261], [359, 259]].map(([x, y]) => sirk(x, y, 5.4, "#ff9db0", "#a53a56", 1.2)).join(""));
  }
});
// Foster sett fra siden, vendt mot venstre, rundt 0 0 og omtrent 90 x 120. alder: uke 12, 20 eller 40
const foster = (h, uke, s = 1, hud = "#f3b699") => {
  const k = mork(hud, .4), g = h.rad([lysere(hud, .4), hud, mork(hud, .12)], { x: .35, y: .3, r: .9 }), lem = (p, w, f = hud) => bane(K(p, false), k, w + 3) + bane(K(p, false), f, w), l = lysere(hud, .12);
  if (uke === 5) return `<g transform="scale(${s})">${fyll(band([[-12, -16, 20], [2, -24, 21], [15, -16, 18], [20, 0, 15], [15, 16, 12], [2, 22, 9], [-10, 18, 6], [-14, 10, 4]]), g, k, 1.8)}${sirk(-16, -14, 3, "#4a3a5a")}${sirk(-6, 2, 7, "#e2574c", "#8f2320", 1.4)}${bane("M3 -4Q6 0 3 5M9 -2Q12 3 8 9", k, 1.3, `opacity=".6"`)}${sirk(1, -9, 3.4, l, k, 1.2)}${sirk(6, 15, 3, l, k, 1.2)}</g>`;
  if (uke === 8) return `<g transform="scale(${s})">${fyll(K([[-24, -30], [-8, -44], [14, -40], [24, -22], [26, -4], [30, 14], [22, 32], [4, 38], [-6, 28], [-10, 12], [-12, 0], [-24, -8], [-28, -18]]), g, k, 1.8)}${sirk(-13, -20, 4, "#3a3048", k, 1)}${bane("M6 -20Q10 -16 6 -12", k, 1.6)}${lem([[-2, 2], [-14, 8], [-20, 4]], 7)}${lem([[6, 28], [-8, 32], [-16, 28]], 8)}${bane("M-21 1L-26 -2M-22 4L-27 4M-21 7L-26 9", k, 3.6)}${bane("M-21 1L-26 -2M-22 4L-27 4M-21 7L-26 9", hud, 1.8)}${bane("M-22 -10Q-18 -8 -15 -9", k, 1.4)}</g>`;
  const w = uke > 30 ? 1.18 : uke > 15 ? 1.02 : .82;
  return `<g transform="scale(${s})">` + lem([[16, 40], [-4, 26], [-24, 20], [-18, 38], [-8, 52]], 15 * w, mork(hud, .08)) + fyll(K([[-14, -14], [8, -22], [30, -14], [42, 10], [40, 36], [24, 54], [6, 52], [-4, 38], [-12, 18], [-16, 2]]), g, k, 1.9) +
    fyll(K([[-32.5, -36], [-35, -48], [-26, -64], [-4, -72], [18, -66], [29, -48], [26, -28], [12, -14], [-8, -10], [-24, -11], [-31, -16], [-30.5, -20], [-32.5, -23], [-32, -26], [-36, -28], [-36.5, -31]]), g, k, 1.9) + bane("M-29 -36Q-25 -33 -20 -36", k, 2) + bane("M-30 -44Q-25 -48 -19 -45", k, 1.4, `opacity=".6"`) + bane("M-30 -20Q-26 -18 -23 -20", k, 1.7) + `<ellipse cx="-20" cy="-24" rx="5" ry="3.4" fill="#e8695f" opacity=".25"/>` + bane("M2 -36Q10 -40 11 -32Q10 -25 4 -26M4 -33Q8 -34 7 -29", k, 1.6) + (uke > 30 ? bane("M-20 -62Q-6 -71 10 -66M-12 -58Q2 -66 18 -58M14 -52Q22 -48 23 -38", "#8a5a3a", 1.8, `opacity=".65"`) : "") +
    lem([[10, -4], [2, 14], [-14, 10], [-27, -2]], 11 * w) + bane("M-26 -3L-31 -9M-28 -1L-35 -5M-28 2L-35 1", k, 5) + bane("M-26 -3L-31 -9M-28 -1L-35 -5M-28 2L-35 1", hud, 2.8) + lem([[22, 42], [2, 32], [-20, 30], [-10, 46], [2, 58]], 16 * w, l) + fyll(K([[-3, 54], [7, 52], [10, 60], [2, 66], [-12, 67], [-16, 62], [-8, 60]]), l, k, 1.7) + `</g>`;
};
bilde("foster", {
  navn: "Slik vokser fosteret", b: 400, h: 250, bunn: "varm",
  deler: {
    u5: ["uke 5", [36, 176], [36, 236, "middle"], "Omtrent 2 mm langt. Hjertet begynner å slå omtrent nå. Ukene telles fra første dag i siste mens."],
    u8: ["uke 8", [92, 160], [92, 236, "middle"], "Omtrent 1,5 cm. Armer, bein og øyne er på plass som små anlegg."],
    u12: ["uke 12", [158, 140], [158, 236, "middle"], "Omtrent 6 cm. Alle organene er dannet, og fosteret kan bevege seg."],
    u20: ["uke 20", [236, 120], [236, 236, "middle"], "Omtrent 25 cm fra isse til hæl. Nå kan moren ofte kjenne spark."],
    u40: ["uke 40", [334, 96], [334, 236, "middle"], "Omtrent 50 cm og 3,5 kg. Klar til å bli født."]
  },
  tegn: h => h.pynt(bane("M10 212H390", "#d9b48a", 2) + `<text x="10" y="22" font-size="13" font-weight="700" fill="#8a6a48">ikke i riktig størrelse mot hverandre</text>`) + h.d("u5", sett(36, 182, foster(h, 5, .9))) + h.d("u8", sett(94, 170, foster(h, 8, .92))) + h.d("u12", sett(160, 150, foster(h, 12, .84))) + h.d("u20", sett(238, 140, foster(h, 20, 1.02))) + h.d("u40", sett(338, 128, foster(h, 40, 1.24)))
});
bilde("gravid", {
  navn: "Fosteret i livmoren", b: 400, h: 350, bunn: "kropp",
  deler: {
    morkake: ["morkaken", [276, 78], [392, 40, "end"], "Her går oksygen og næring over til fosterets blod. Blodet til mor og foster blandes ikke."],
    snor: ["navlestrengen", [254, 134], [392, 132, "end"], "Binder fosteret til morkaken."],
    vann: ["fostervann", [104, 128], [8, 36, "start"], "Beskytter mot støt og lar fosteret bevege seg."],
    foster: ["fosteret", [166, 164], [8, 86, "start"], "De fleste ligger med hodet ned de siste ukene før fødselen."],
    livmor: ["livmoren", [104, 222], [8, 264, "start"], "En sterk muskel som trekker seg sammen under fødselen."],
    hals: ["livmorhalsen", [186, 322], [392, 328, "end"], "Åpner seg omtrent 10 cm når barnet skal fødes."]
  },
  tegn: (h, o) => {
    const ut = K([[192, 26], [240, 32], [288, 66], [310, 122], [304, 184], [272, 242], [232, 284], [210, 308], [208, 338, 1], [172, 338, 1], [168, 308], [146, 284], [106, 242], [78, 184], [76, 122], [100, 66], [144, 32]]), inn = K([[192, 46], [234, 51], [272, 78], [290, 124], [285, 180], [256, 232], [220, 270], [190, 286], [158, 270], [122, 232], [96, 180], [94, 124], [114, 78], [150, 51]]);
    return h.d("livmor", fyll(ut, h.rad(["#f7b3a8", "#e58a84", "#c25f62"], { x: .4, y: .3, r: .8 }), "#8e3a44", 2.2)) + h.d("vann", fyll(inn, h.rad(["#f4fbff", "#cdeaf7", "#a5d5ec"]), "#e9a7a0", 5) + [[116, 150], [130, 110], [270, 170], [150, 80], [258, 206]].map(([x, y], i) => sirk(x, y, 3 + i % 3, "#fff", "", 0, `opacity=".55"`)).join("")) +
      h.d("morkake", fyll(K([[222, 46], [254, 56], [282, 84], [294, 126], [290, 150], [276, 142], [266, 112], [246, 86], [222, 68], [214, 54]]), h.rad(["#e8636a", "#c23f4c", "#8f2438"]), "#6e1828", 2) + bane("M232 58Q250 70 262 88M258 70Q276 96 282 130M246 66Q262 80 272 108", "#ff9ba0", 1.7, `opacity=".7"`) + bane("M262 104Q272 112 284 110M262 104Q262 92 254 82M262 104Q272 124 280 134", "#6c76cc", 2.6)) +
      h.d("snor", bane("M262 104Q234 100 240 122Q250 134 264 138Q272 154 246 156L214 152", "#a56a78", 11) + bane("M262 104Q234 100 240 122Q250 134 264 138Q272 154 246 156L214 152", "#f3d2d6", 8) + bane(vind([[262, 104], [244, 105], [240, 122], [252, 133], [265, 142], [260, 154], [244, 156], [214, 152]], 2.2, 9, 0), "#d8413c", 2.2) + bane(vind([[262, 104], [244, 105], [240, 122], [252, 133], [265, 142], [260, 154], [244, 156], [214, 152]], 2.2, 9, 1), "#6c76cc", 2.2)) + h.d("foster", `<g transform="translate(192 176)rotate(172)"><g class="b-puls" style="--v:3.5s;--a:1.012">${foster(h, 40, 1.28)}</g></g>`) + h.d("hals", bane("M190 286V340", "#a8404e", 5) + bane("M178 306Q180 322 178 336M202 306Q200 322 202 336", "#8e3a44", 1.6, `opacity=".6"`));
  }
});
/* ---------- Mat og bevegelse ---------- */
bilde("tallerken", {
  navn: "Tallerkenmodellen", b: 400, h: 314, bunn: "",
  deler: {
    gront: ["grønnsaker", [150, 108], [70, 26, "middle"], "Minst en tredel av tallerkenen. Gir vitaminer, mineraler og fiber."],
    korn: ["poteter, fullkornspasta,\nris eller grovt brød", [268, 140], [306, 20, "middle"], "Omtrent en tredel. Gir energi som varer, og fiber."],
    protein: ["fisk, bønner, egg\neller kjøtt", [200, 212], [200, 288, "middle"], "Omtrent en tredel. Gir proteiner til muskler og celler. Fisk og bønner er bra å velge ofte."],
    vann: ["vann", [360, 98], [392, 214, "end"], "Den beste tørstedrikken."]
  },
  tegn: h => {
    const cx = 200, cy = 150, R = 98, p = a => [cx + cos(a) * R, cy + sin(a) * R], sekt = (a, b, f) => { const [x, y] = p(a), [u, v] = p(b); return `<path d="M${cx} ${cy}L${r1(x)} ${r1(y)}A${R} ${R} 0 0 1 ${r1(u)} ${r1(v)}Z" fill="${f}"/>`; }, g = PI / 180;
    return h.pynt(`<rect x="4" y="34" width="392" height="232" rx="16" fill="${h.lin(["#e9f2fb", "#d3e4f5"])}"/>` + fra(9, i => bane(`M${44 * i + 24} 39.5V260.5`, "#fff", 9, `opacity=".45"`)).join("") + oval(cx, cy + 10, 124, 118, "#8aa4c2", "", 0, `opacity=".35"`) + sirk(cx, cy, 120, h.rad(["#ffffff", "#f6f8fc", "#dfe6f0"]), "#a9b6c9", 2) + sirk(cx, cy, R + 3, "#fff", "#cbd5e3", 1.6)) +
      h.d("gront", sekt(150 * g, 270 * g, "#e3f4d3") + matv(h, "brokkoli", 152, 98, .98) + matv(h, "gulrot", 128, 150, .9, -20) + matv(h, "tomat", 176, 128, .62) + matv(h, "agurk", 168, 76, .62)) + h.d("korn", sekt(270 * g, 390 * g, "#fdf0cf") + matv(h, "potet", 236, 88, .82) + matv(h, "pasta", 268, 142, .88) + matv(h, "brod", 230, 128, .62)) + h.d("protein", sekt(30 * g, 150 * g, "#ffe3d6") + matv(h, "laks", 186, 206, 1.15) + matv(h, "bonner", 240, 192, .72) + matv(h, "egg", 222, 228, .5)) + h.pynt(bane(`M${cx} ${cy}V${cy - R}M${cx} ${cy}L${p(30 * g).map(r1)}M${cx} ${cy}L${p(150 * g).map(r1)}`, "#fff", 4)) +
      h.pynt(`<g fill="${h.lin(["#f4f7fb", "#aab6c6"], 0)}" stroke="#6f7d92" stroke-width="1.5"><path d="M32 92V124Q32 136 40 138V220Q40 228 45 228T50 220V138Q58 136 58 124V92H54V122H50V92H47V122H43V92H40V122H36V92Z"/></g>`) + h.pynt(`<path d="M330 144Q344 146 344 176V222Q344 228 339 228T334 222V188H330Z" fill="${h.lin(["#f4f7fb", "#aab6c6"], 0)}" stroke="#6f7d92" stroke-width="1.5"/>`) + h.d("vann", matv(h, "vann", 360, 92, 1.15));
  }
});
bilde("naeringsstoffer", {
  navn: "Næringsstoffene i maten", b: 400, h: 364, bunn: "varm",
  deler: {
    karbo: ["karbohydrater", [68, 130], [68, 160, "middle"], "Kroppens viktigste drivstoff. Stivelse i korn og poteter gir jevnere energi enn sukker."],
    fett: ["fett", [200, 130], [200, 160, "middle"], "Mye energi, og byggesteiner til cellene. Umettet fett fra fisk, nøtter og planteoljer er sunnest."],
    protein: ["proteiner", [332, 130], [332, 160, "middle"], "Byggesteiner til muskler, hud, enzymer og antistoffer."],
    vitamin: ["vitaminer og\nmineraler", [68, 302], [68, 332, "middle"], "Kroppen trenger bare litt, men klarer seg ikke uten. For eksempel C-vitamin, kalsium og jern."],
    fiber: ["fiber", [200, 302], [200, 332, "middle"], "Plantestoff som holder tarmen i gang og er mat for de gode bakteriene."],
    vann: ["vann", [332, 302], [332, 332, "middle"], "Over halvparten av kroppen er vann. Det frakter stoffer og kjøler deg ned."]
  },
  tegn: h => [["karbo", "#f3c35a", [["brod", -20, -18, .8], ["pasta", 20, 10, .72], ["potet", -18, 24, .62]]], ["fett", "#f2a65e", [["olje", -22, -4, .95], ["notter", 20, -16, .7], ["smor", 18, 22, .68]]], ["protein", "#e88a7a", [["egg", -20, -18, .72], ["kylling", 18, 0, .82], ["bonner", -18, 24, .62]]], ["vitamin", "#8cc863", [["brokkoli", -20, -14, .74], ["sitron", 20, -18, .62], ["jordbaer", 20, 20, .66], ["gulrot", -18, 24, .6]]], ["fiber", "#b99a78", [["eple", -20, -14, .74], ["brod", 18, 16, .74], ["bonner", -20, 26, .56], ["gulrot", 22, -20, .56]]], ["vann", "#7db9e2", [["vann", 0, 2, 1.25]]]].map(([k, f, m], i) => { const x = 68 + i % 3 * 132, y = 78 + Math.floor(i / 3) * 172; return h.d(k, `<rect x="${x - 60}" y="${y - 62}" width="120" height="124" rx="20" fill="${h.lin([lysere(f, .82), lysere(f, .5)])}" stroke="${mork(f, .12)}" stroke-width="2"/>` + m.map(([n, a, b, s]) => matv(h, n, x + a, y + b, s)).join("")); }).join("")
});
// En som løper, sett fra siden. f = hvor i steget (radianer), i = hvor hardt (0 står, 1 løper fort)
const loper = (h, x, y, f, i, { hud = HUD[1], bukse = "#3f5fa8", troye = "#e8604c", haar = HAAR.svart } = {}) => {
  const k = mork(hud, .36), A = i ? .22 + .55 * i : .06, lut = .02 + .2 * i, hopp = i > .3 ? Math.abs(sin(f)) * 7 * i : 0, H = [x, y - hopp], pol = (p, a, l) => [p[0] + sin(a) * l, p[1] + cos(a) * l], st = (p, c, w, kc = k) => bane(`M${p.map(q => q.map(r1).join(" ")).join("L")}`, kc, w + 2.8) + bane(`M${p.map(q => q.map(r1).join(" ")).join("L")}`, c, w);
  const bein = (g, m) => { const l = A * sin(g) + .1 * i, kn = pol(H, l, 40), b = l - (i ? .12 + (.25 + 1.25 * i) * Math.max(0, cos(g - .35)) : 0), an = pol(kn, b, 40), ta = [an[0] + cos(b * .8) * 14, an[1] - sin(b * .8) * 14 + 2], S = m ? mork(hud, .12) : hud; return st([H, kn], S, 15) + st([kn, an], S, 11.5) + st([H, pol(H, l, 26)], m ? mork(bukse, .18) : bukse, 20, mork(bukse, .45)) + st([[an[0] - 2, an[1] + 3], ta], m ? "#d9dde6" : "#fff", 8.5, "#4a5268"); };
  const N = [H[0] + sin(lut) * 58, H[1] - cos(lut) * 58], sk = [H[0] + sin(lut) * 50, H[1] - cos(lut) * 50], arm = (g, m) => { const a = -A * 1.15 * sin(g), al = pol(sk, a - lut * .5, 26), hd = pol(al, a + .15 + 1.35 * Math.min(1, i * 1.6), 24), S = m ? mork(hud, .12) : hud; return st([sk, al, hd], S, 9.5) + sirk(...hd, 6, S, k, 1.4) + st([sk, pol(sk, a - lut * .5, 13)], m ? mork(troye, .18) : troye, 14, mork(troye, .45)); }, hx = N[0] + 5 + 6 * i, hy = N[1] - 22;
  return arm(f + PI, 1) + bein(f + PI, 1) + bein(f, 0) + st([[N[0] - 1, N[1] + 4], [hx - 2, hy + 6]], mork(hud, .08), 10) + `<g transform="rotate(${r1(lut * 57.3)} ${r1(H[0])} ${r1(H[1])})"><path d="M${r1(H[0] - 14)} ${r1(H[1] + 3)}Q${r1(H[0] - 17)} ${r1(H[1] - 40)} ${r1(H[0] - 11)} ${r1(H[1] - 58)}Q${H[0]} ${r1(H[1] - 63)} ${r1(H[0] + 12)} ${r1(H[1] - 57)}Q${r1(H[0] + 17)} ${r1(H[1] - 36)} ${r1(H[0] + 13)} ${r1(H[1] + 3)}Z" fill="${h.lin([lysere(troye, .25), troye], 0)}" stroke="${mork(troye, .45)}" stroke-width="1.7"/></g>` +
    `<g transform="translate(${r1(hx)} ${r1(hy)})rotate(${r1(lut * 25)})">${sirk(-21 - i * 3, -4 + sin(f * 2) * 2 * i, 8, haar, mork(haar, .35), 1.3)}${fyll("M-15 -4Q-16 -20 2 -21Q17 -19 17 -5L21 2L17 4Q18 15 6 17Q-10 17 -15 -4Z", hud, k, 1.7)}${fyll("M-17 3Q-22 -23 3 -24Q18 -22 17 -11Q8 -9 2 -13Q0 -4 -6 -2Q-8 6 -17 3Z", haar, mork(haar, .35), 1.4)}${oval(-4, 1, 3, 4.2, hud, k, 1.3)}${oval(10.5, -3, 1.9, 2.7, "#1d1418")}${bane("M7 -9Q11 -11 14 -9", mork(haar, .1), 1.7)}${bane("M9 9Q13 10 15 8", "#a2433f", 1.9)}</g>` + arm(f, 0);
};
const EKG = p => { p = (p % 1 + 1) % 1; const g = (m, s, a) => a * Math.exp(-(((p - m) / s) ** 2)); return g(.18, .028, .14) + g(.285, .008, -.12) + g(.305, .01, 1) + g(.328, .009, -.24) + g(.52, .045, .26); };
const PULSHVILE = a => a < 18 ? 96 - (a - 6) * 2.1 : 70, PULSMAKS = a => 211 - .64 * a;
sim("puls", {
  navn: "Pulsen fra hvile til løping", b: 400, h: 310, bunn: "",
  styr: { i: ["Hvor hardt", 0, 100, 5, "%"], a: ["Alder", 6, 80, 1, "år"] }, start: { i: 0, a: 14 }, tid: () => Infinity,
  verdi: o => ({ puls: Math.round(PULSHVILE(o.a) + (PULSMAKS(o.a) - PULSHVILE(o.a)) * o.i / 100), maks: Math.round(PULSMAKS(o.a)), hvile: Math.round(PULSHVILE(o.a)) }),
  les: o => { const p = Math.round(PULSHVILE(o.a) + (PULSMAKS(o.a) - PULSHVILE(o.a)) * o.i / 100); return [["Puls", p + " slag i minuttet"], ["Tid mellom slagene", tall(Math.round(6000 / p) / 100) + " s"], ["Høyeste puls (omtrent)", Math.round(PULSMAKS(o.a)) + " slag i minuttet"]]; },
  tegn: (h, o, t) => {
    const p = PULSHVILE(o.a) + (PULSMAKS(o.a) - PULSHVILE(o.a)) * o.i / 100, slag = t * p / 60, q = slag % 1, i = o.i / 100, tr = q < .42 ? sin(PI * q / .42) : 0, s = 1 - (t ? tr : 0) * .1, fart = i ? 60 + 210 * i : 0, x0 = 8, b = 384, y0 = 268, T = 3, tt = Math.max(t, T);
    const u0 = tt - T, kurve = fra(Math.ceil(T * p / 60) + 2, n => [0, .1, .14, .18, .22, .27, .285, .295, .305, .316, .328, .345, .42, .47, .52, .57, .63].map(z => { const u = (Math.floor(u0 * p / 60) + n + z) * 60 / p; return [x0 + b * (u - u0) / T, y0 - EKG(z) * 52]; })).flat().filter(z => z[0] >= x0 && z[0] <= x0 + b); kurve.push([x0 + b, y0 - EKG(tt * p / 60) * 52]);
    return h.klipp(`<rect x="4" y="4" width="236" height="196" rx="14"/>`, `<rect x="4" y="4" width="236" height="196" fill="${h.lin(["#d5ecfb", "#f3fafe"])}"/>` + fra(4, j => { const X = ((j * 100 - t * fart * .15) % 400 + 400) % 400 - 60; return `<path d="M${r1(X - 60)} 150Q${r1(X)} ${104 + j % 2 * 14} ${r1(X + 60)} 150Z" fill="#a9d79a"/>`; }).join("") + `<rect x="4" y="146" width="236" height="54" fill="#e08b62"/><path d="M4 148H240" stroke="#fff" stroke-width="3"/>` + fra(5, j => bane(`M${r1(((j * 70 - t * fart) % 350 + 350) % 350 - 40)} 190h28`, "#fff", 3, `opacity=".8"`)).join("") + `<ellipse cx="118" cy="184" rx="${32 + 14 * i}" ry="5" fill="#8a4a2c" opacity=".4"/>` + `<g transform="translate(112 105)scale(.9)">${loper(h, 0, 0, i ? 1.05 + t * (4.5 + 6.5 * i) : 0, i)}</g>`) + `<rect x="4" y="4" width="236" height="196" rx="14" fill="none" stroke="#8db6d8" stroke-width="2"/>` +
      `<rect x="252" y="4" width="144" height="196" rx="14" fill="${h.lin(["#ffeae5", "#fff6f3"])}" stroke="#e2a79b" stroke-width="2"/><g transform="translate(324 88)scale(${r1(s * 100) / 100})"><g transform="translate(-60 -62)scale(1.18)">` + bane("M58 30Q56 8 66 4M46 32Q40 14 28 14", "#8f2320", 13) + bane("M58 30Q56 8 66 4", ROD, 10) + bane("M46 32Q40 14 28 14", "#6c76cc", 10) + fyll(K([[24, 44], [36, 28], [56, 30], [78, 32], [90, 50], [84, 74], [62, 100], [54, 104], [34, 86], [22, 64]]), h.rad(["#f0776b", ROD, "#9c2a2a"], { x: .35, y: .3 }), "#7d1f20", 2.2) + bane("M56 34Q50 60 62 96M34 40Q38 56 32 68M72 44Q80 56 74 70", "#8f2320", 2, `opacity=".55"`) + bane("M34 40Q30 48 30 56", "#fff", 4, `opacity=".4"`) + `</g></g><text x="324" y="186" text-anchor="middle" font-size="26" font-weight="800" fill="#a32a28">${Math.round(p)}</text>` +
      `<rect x="4" y="208" width="392" height="98" rx="12" fill="#17243c"/>` + fra(10, j => bane(`M${36 * j + 38} 210V304`, "#2c4468", 1)).join("") + fra(3, j => bane(`M6 ${232 + j * 25}H394`, "#2c4468", 1)).join("") + `<polyline points="${kurve.map(z => z.map(r1).join(",")).join(" ")}" fill="none" stroke="#5de08a" stroke-width="2.6" stroke-linejoin="round"/>`;
  }
});
/* ---------- Mer om kroppen ---------- */
// En rad kort med tittel under: [nøkkel, farge, svg rundt 0 0]
const kort = (h, l, { x0 = 68, y0 = 70, dx = 132, dy = 160, n = 3, b = 120, ho = 120 } = {}) => l.map(([k, f, s], i) => { const x = x0 + i % n * dx, y = y0 + Math.floor(i / n) * dy, R = `x="${x - b / 2}" y="${y - ho / 2}" width="${b}" height="${ho}" rx="18"`; return h.d(k, h.klipp(`<rect ${R}/>`, `<rect ${R} fill="${h.lin([lysere(f, .85), lysere(f, .55)])}"/>` + flytt(x, y, s)) + `<rect ${R} fill="none" stroke="${mork(f, .12)}" stroke-width="2"/>`); }).join("");
bilde("folelser", {
  navn: "Følelser", b: 400, h: 330, bunn: "varm",
  deler: {
    glad: ["glad", [68, 112], [68, 156, "middle"], "Kroppen kan kjennes lett og varm."],
    trist: ["trist", [200, 112], [200, 156, "middle"], "Du kan få klump i halsen og tårer i øynene."],
    sint: ["sint", [332, 112], [332, 156, "middle"], "Hjertet slår fort, og musklene strammer seg."],
    redd: ["redd", [68, 272], [68, 316, "middle"], "Kroppen lager adrenalin, så du er klar til å løpe eller be om hjelp."],
    overrasket: ["overrasket", [200, 272], [200, 316, "middle"], "Øynene blir store."],
    rolig: ["rolig", [332, 272], [332, 316, "middle"], "Pusten går sakte, og skuldrene senker seg."]
  },
  tegn: h => { const s = q => `<g transform="translate(0 6)scale(.98)">${ansikt(h, q)}</g>`; return kort(h, [["glad", "#ffcf3f", s({ hud: HUD[1], haar: HAAR.svart, sveis: "krull", munn: "glad" })], ["trist", "#7fb0e6", s({ hud: HUD[3], haar: HAAR.lys, sveis: "langt", munn: "trist", bryn: [-3, 2], blikk: [0, 1] }) + fyll("M-16 14Q-20 21 -16 24Q-12 21 -16 14Z", "#8fd0ee", "#2f78a8", 1.2)], ["sint", "#f0776b", s({ hud: HUD[0], haar: HAAR.rod, sveis: "kort", munn: "trist", bryn: [5, -2], briller: false })], ["redd", "#b79ae0", s({ hud: HUD[2], haar: HAAR.svart, sveis: "topp", munn: "o", bryn: [-5, 0], app: true })], ["overrasket", "#7fcfae", s({ hud: HUD[0], haar: HAAR.brun, sveis: "bob", munn: "o", bryn: [-5, -5], briller: true })], ["rolig", "#9ccbe0", s({ hud: HUD[1], sveis: "skaut", munn: "smil", skaut: "#c2608a" })]]); }
});
// Tannbue: type per tann fra midten og bakover, opp = 1 for overkjeven
const tannbue = (h, k, cx, cy, a, b, opp, typer, s) => { const B = { f: 11, h: 10, p: 10.5, j: 15 }, D = { f: 8, h: 11, p: 12.5, j: 15 }, N = { f: "fortenner", h: "hjornetann", p: "jeksler", j: "jeksler" }, l = langs(fra(25, i => [sin(i / 24 * 1.75) * a, -cos(i / 24 * 1.75) * b * opp]), 1); let d = 0; return typer.map(t => { const w = B[t] * s, i = Math.min(l.length - 2, Math.round(d + w / 2)), p = l[i], q = l[i + 1], v = atan2(q[1] - p[1], q[0] - p[0]); d += w; const dy = D[t] * s, form = t === "f" ? K([[-w * .47, -dy * .4], [w * .47, -dy * .4], [w * .4, dy * .45], [-w * .4, dy * .45]]) : t === "h" ? K([[0, -dy * .5], [w * .46, 0], [0, dy * .5], [-w * .46, 0]]) : K([[-w * .45, -dy * .45], [w * .45, -dy * .45], [w * .45, dy * .45], [-w * .45, dy * .45]]), fl = t === "j" ? bane(`M${r1(-w * .26)} 0H${r1(w * .26)}M0 ${r1(-dy * .26)}V${r1(dy * .26)}`, "#b9a886", 1.4) : t === "p" ? bane(`M0 ${r1(-dy * .22)}V${r1(dy * .22)}`, "#b9a886", 1.4) : ""; return h.d(k + N[t], [1, -1].map(z => `<g transform="translate(${r1(cx + z * p[0])} ${r1(cy + p[1])})scale(${z} 1)rotate(${r1(v * 57.3)})">${fyll(form, h.rad(["#ffffff", "#fbf4e2", "#e6d9b8"]), "#a8946a", 1.3)}${fl}</g>`).join("")); }).join(""); };
bilde("tenner", {
  navn: "Melketenner og voksentenner", b: 400, h: 320, bunn: "kropp",
  deler: {
    melk: ["20 melketenner", [96, 156], [96, 24, "middle"], "Løsner fra du er omtrent seks år."],
    voksen: ["32 voksentenner", [300, 156], [300, 24, "middle"], "Skal vare resten av livet. De fire bakerste er visdomstenner, og noen får dem aldri."],
    fortenner: ["fortenner", [293, 254], [168, 312, "middle"], "Biter over maten."],
    hjornetann: ["hjørnetann", [329, 248], [280, 312, "middle"], "Spiss. Holder fast og river."],
    jeksler: ["jeksler", [366, 200], [372, 302, "middle"], "Brede tenner som maler maten i små biter."]
  },
  tegn: h => { const gom = (cx, cy, a, b, o, w) => { const p = fra(13, i => [cx + sin((i - 6) / 6 * 1.72) * a, cy - cos((i - 6) / 6 * 1.72) * b * o]), d = K(p, false); return bane(d, "#b9545c", w + 3) + bane(d, "#f0989a", w) + bane(d, "#ffc2bd", w * .25, `opacity=".6"`); }, T = ["f", "f", "h", "j", "j"], V = ["f", "f", "h", "p", "p", "j", "j", "j"];
    return h.pynt(fyll(K([[96, 46], [146, 64], [166, 120], [166, 190], [146, 244], [96, 262], [46, 244], [26, 190], [26, 120], [46, 64]]), "#8f3a44") + fyll(K([[300, 38], [366, 58], [392, 120], [392, 196], [366, 256], [300, 276], [234, 256], [208, 196], [208, 120], [234, 58]]), "#8f3a44") + fyll(K([[96, 162], [120, 172], [124, 202], [96, 220], [68, 202], [72, 172]]), "#e98a8b", "#a92c3c", 1.6) + fyll(K([[300, 152], [336, 168], [340, 206], [300, 228], [260, 206], [264, 168]]), "#e98a8b", "#a92c3c", 1.6) + gom(96, 122, 44, 52, 1, 27) + gom(96, 186, 44, 52, -1, 27) + gom(300, 128, 68, 68, 1, 28) + gom(300, 186, 68, 68, -1, 28)) +
      h.d("melk", tannbue({ ...h, d: (q, s) => s }, "", 96, 122, 44, 52, 1, T, 1.22) + tannbue({ ...h, d: (q, s) => s }, "", 96, 186, 44, 52, -1, T, 1.22)) + tannbue(h, "", 300, 128, 68, 68, 1, V, 1.1) + tannbue(h, "", 300, 186, 68, 68, -1, V, 1.1) + h.d("voksen", oval(300, 156, 20, 8, "#fff", "", 0, `opacity=".01"`)); }
});
bilde("blodtyper", {
  navn: "Blodtypene i ABO-systemet", b: 400, h: 300, bunn: "varm",
  deler: {
    a: ["A", [54, 74], [54, 24, "middle"], "A-antigen på cellene og antistoff mot B i plasma. Kan få blod fra A og 0."],
    b: ["B", [151, 74], [151, 24, "middle"], "B-antigen på cellene og antistoff mot A i plasma. Kan få blod fra B og 0."],
    ab: ["AB", [249, 74], [249, 24, "middle"], "Begge antigenene og ingen av antistoffene. Kan få blod fra alle i ABO-systemet."],
    null: ["0", [346, 74], [346, 24, "middle"], "Ingen av antigenene, men begge antistoffene. Kan gi til alle i ABO-systemet, men bare få fra 0."],
    antigen: ["antigener på\nblodcellene", [86, 88], [100, 174, "middle"], "Små merker på overflaten av de røde blodcellene. Hvilke du har, arver du fra foreldrene."],
    antistoff: ["antistoffer i plasma", [171, 250], [200, 292, "middle"], "Fester seg til fremmede antigener og klumper blodet. Derfor må blodtypen passe."]
  },
  tegn: h => {
    const A = "#2f78d0", B = "#f0b22c", merke = t => t === "A" ? `<path d="M-6 -1L0 -12L6 -1Z" fill="${A}" stroke="#173c7e" stroke-width="1.3"/>` : `<rect x="-5" y="-11" width="10" height="10" rx="1.5" fill="${B}" stroke="#8a5f12" stroke-width="1.3"/>`;
    return [["a", 54, ["A"], ["B"]], ["b", 151, ["B"], ["A"]], ["ab", 249, ["A", "B"], []], ["null", 346, [], ["A", "B"]]].map(([k, x, g, s]) => h.d(k, `<rect x="${x - 45}" y="34" width="90" height="236" rx="14" fill="#fffaf5" stroke="#e0bfa0" stroke-width="2"/>` + sirk(x, 88, 25, h.rad(["#f0776b", ROD, "#b02f2c"]), "#8f2320", 2) + sirk(x, 88, 13, "#b83a34", "", 0, `opacity=".7"`)) + h.d("antigen", g.length ? alle(8, i => sett(x + cos(i * PI / 4) * 25, 88 + sin(i * PI / 4) * 25, merke(g[i % g.length]), i * 45 + 90)) : "") + h.d("antistoff", s.length ? alle(4, i => { const m = s[i % s.length]; return sett(x - 20 + i % 2 * 40, 216 + Math.floor(i / 2) * 34, antistoff(.95, m === "A" ? A : B), i * 25 - 30); }) : "")).join("");
  }
});
bilde("saar", {
  navn: "Slik gror et sår", b: 400, h: 330, bunn: "",
  deler: {
    s1: ["1. såret blør", [98, 100], [98, 160, "middle"], "Blodet skyller ut skitt og bakterier."],
    s2: ["2. blodet størkner", [302, 76], [302, 160, "middle"], "Blodplatene klumper seg sammen, og tråder av fibrin lager et nett som fanger blodcellene."],
    s3: ["3. skorpe", [98, 212], [98, 322, "middle"], "Skorpen beskytter. Under den spiser hvite blodceller bakterier, og nye hudceller vokser inn."],
    s4: ["4. ny hud", [302, 232], [302, 322, "middle"], "Skorpen faller av når huden under er ferdig. Et dypt sår kan gi arr."]
  },
  tegn: h => {
    const rute = (i, k) => { const x = 4 + i % 2 * 204, y = 6 + Math.floor(i / 2) * 162, c = x + 94, r = tilfeldig(3 + i), y0 = y + 52, hull = i < 3, V = `M${c - 34} ${y0 - 2}Q${c - 18} ${y0 + 14} ${c - 11} ${y0 + 44}Q${c} ${y0 + 56} ${c + 11} ${y0 + 44}Q${c + 18} ${y0 + 14} ${c + 34} ${y0 - 2}Z`, cel = (n, w, s, f0 = 44) => alle(n, j => { const t = r.tall(), q = (34 - t * 24) * (r.tall() * 2 - 1) * .82; return sett(c + q, y0 + 2 + t * f0, rbc(6.2, r.tall() * 180, .5 + r.tall() * .5)); });
      return h.d(k, h.klipp(`<rect x="${x}" y="${y}" width="188" height="134" rx="14"/>`, `<rect x="${x}" y="${y}" width="188" height="134" fill="#eaf5fc"/><rect x="${x}" y="${y0}" width="188" height="90" fill="${h.lin(["#ffc9b8", "#f2a08f"])}"/>` + bane(`M${x} ${y0 + 66}H${x + 188}`, "#8f2320", 13) + bane(`M${x} ${y0 + 66}H${x + 188}`, ROD, 10) + fra(9, j => sett(x + 10 + j * 22, y0 + 66, rbc(4.2, j * 50, .7))).join("") + `<path d="M${x} ${y0}H${x + 188}V${y0 + 17}Q${c} ${y0 + 13} ${x} ${y0 + 17}Z" fill="${h.lin(["#f6cfae", "#e2a883"])}" stroke="#b9785a" stroke-width="1.6"/>` + fra(19, j => bane(`M${x + 4 + j * 10} ${y0 + 13}h5`, "#a5674a", 2.2, `opacity=".5"`)).join("") +
        (hull ? fyll(V, i ? "#e9786c" : "#c9342f", "#8f2320", 1.7) : "") + (i === 0 ? cel(22) + fyll(K([[c - 34, y0 - 1], [c - 14, y0 - 13], [c + 12, y0 - 12], [c + 40, y0 - 3], [c + 62, y0 + 5], [c + 58, y0 + 12], [c + 34, y0 + 4], [c, y0 + 4]]), "#d8413c", "#8f2320", 1.5) + bane(`M${c - 16} ${y0 - 7}Q${c} ${y0 - 10} ${c + 14} ${y0 - 7}`, "#ff9d8a", 2.4) : "") +
        (i === 1 ? h.klipp(`<path d="${V}"/>`, fra(18, () => { const a = r.tall() * 90 - 45, b = r.tall() * 60; return bane(`M${r1(c + a - 16)} ${r1(y0 + b)}Q${r1(c + a)} ${r1(y0 + b - 14 + r.tall() * 28)} ${r1(c + a + 24)} ${r1(y0 + b + r.tall() * 16 - 8)}`, "#fff2c9", 1.8); }).join("")) + cel(9) + fra(9, () => { const t = r.tall(); return sett(c + (30 - t * 22) * (r.tall() * 2 - 1), y0 + 3 + t * 40, plate(5.5, r.tall() * 90)); }).join("") : "") +
        (i === 2 ? h.klipp(`<path d="${V}"/>`, `<path d="${V}" fill="#f8b3a4"/>`) + sett(c - 8, y0 + 26, hvit(9)) + sett(c + 12, y0 + 38, hvit(8)) + sett(c + 3, y0 + 14, `<g transform="scale(.42)">${bakterie(1)}</g>`, 30) + pil([[c - 48, y0 + 10], [c - 24, y0 + 16]], "#1f9a63", 3) + pil([[c + 48, y0 + 10], [c + 24, y0 + 16]], "#1f9a63", 3) + fyll(K([[c - 42, y0 - 1], [c - 26, y0 - 11], [c - 4, y0 - 9], [c + 16, y0 - 13], [c + 36, y0 - 6], [c + 42, y0], [c + 22, y0 + 6], [c - 20, y0 + 6]]), h.lin(["#a5573a", "#6e3020"]), "#4a1d12", 1.7) + bane(`M${c - 24} ${y0 - 5}l8 3M${c + 2} ${y0 - 5}l10 1M${c + 22} ${y0 - 3}l6 -3`, "#c98a68", 1.6) : "") + (i === 3 ? `<path d="M${c - 24} ${y0 + 1}Q${c} ${y0 - 4} ${c + 24} ${y0 + 1}V${y0 + 15}Q${c} ${y0 + 18} ${c - 24} ${y0 + 15}Z" fill="#fbdcc6"/>` + fra(5, j => bane(`M${c - 20 + j * 9} ${y0 + 13}h5`, "#a5674a", 2.2, `opacity=".6"`)).join("") + sett(c + 52, y0 - 13, fyll("M-20 4Q-6 -8 10 -4T24 4Q4 10 -20 4Z", "#8a4630", "#4a1d12", 1.5), 12) + bane(`M${c + 26} ${y0 - 4}q4 -8 8 -9`, "#8a94a6", 1.8) : "")) + `<rect x="${x}" y="${y}" width="188" height="134" rx="14" fill="none" stroke="#c9a7a0" stroke-width="2"/>`); };
    return ["s1", "s2", "s3", "s4"].map((k, i) => rute(i, k)).join("");
  }
});
bilde("muskelfiber", {
  navn: "Fra muskel til muskelfiber", b: 400, h: 350, bunn: "kropp",
  deler: {
    muskel: ["muskel", [54, 78], [8, 26, "start"], "Festet til knokler med sener."],
    bunt: ["bunt", [160, 84], [160, 24, "middle"], "Mange muskelfibrer samlet i en bindevevshinne."],
    fiber: ["muskelfiber", [236, 86], [250, 24, "middle"], "Én lang celle med mange cellekjerner. Den kan bli mange centimeter lang."],
    fibrill: ["myofibril", [336, 86], [392, 40, "end"], "Lange tråder inni cellen, delt i korte biter som kalles sarkomerer."],
    aktin: ["aktin", [118, 208], [8, 180, "start"], "Tynne tråder. De blir trukket inn mot midten."],
    myosin: ["myosin", [200, 236], [200, 180, "middle"], "Tykke tråder med små hoder som griper tak i aktinet og drar. Det bruker energi fra ATP."],
    kort: ["trukket sammen", [200, 304], [200, 344, "middle"], "Trådene er like lange som før, men glir inn mellom hverandre. Da blir muskelen kortere."]
  },
  tegn: (h, o) => {
    const snitt = (x, y, a, b, f, k, n, r) => oval(x, y, a, b, f, k, 1.8) + alle(n, i => { const v = i * 2.4, q = Math.sqrt(i / n) * .92; return oval(x + cos(v) * q * a * .86, y + sin(v) * q * b * .9, r * a / b * 1.1, r, lysere(f, .3), k, 1.1); }), R = "#d8534a", k = "#7d2326";
    const sark = (y, H, kn) => { const x0 = 200 - H, x1 = 200 + H, L = 74, rad = [-18, 0, 18]; return `<rect x="${x0 - 5}" y="${y - 32}" width="${2 * H + 10}" height="64" rx="4" fill="#fff8f3" stroke="#e2b7a8" stroke-width="1.4"/>` + h.d("aktin", rad.map(d => [x0, x1].map((x, i) => { const e = i ? x - L : x + L; return bane(`M${x} ${y + d}H${e}`, "#c9871c", 5) + bane(`M${x} ${y + d}H${e}`, "#ffc94d", 2.6); }).join("")).join("") + [x0, x1].map(x => bane(`M${x} ${y - 28}l4 9l-8 9l8 10l-8 9l8 9l-4 10`, "#5b5d78", 3.4)).join("")) + h.d("myosin", [-9, 9].map(d => bane(`M${200 - 56} ${y + d}H${200 + 56}`, "#7d2326", 8) + bane(`M${200 - 56} ${y + d}H${200 + 56}`, R, 5.4) + [-50, -38, -26, 26, 38, 50].map(q => [-1, 1].map(z => bane(`M${200 + q} ${y + d + z * 2}l${q < 0 ? -4 : 4} ${z * 4.5}`, "#7d2326", 3.4)).join("")).join("")).join("")); };
    return h.d("muskel", bane("M-6 92Q10 86 22 84", "#b7a27c", 15) + bane("M-6 92Q10 86 22 84", "#f6eedd", 12) + mus(h, [[14, 86], [34, 60], [66, 50], [104, 54], [112, 70], [112, 100], [102, 114], [66, 118], [34, 106]], [8, 76], [8, 96], [112, 54], [112, 114], 9)) + h.d("muskel", snitt(108, 84, 17, 31, "#c9483f", k, 13, 7)) +
      h.d("bunt", fyll("M118 66H176Q184 84 176 102H118Q110 84 118 66Z", h.lin(["#ec7a69", "#cf4b42", "#a93536"]), k, 1.7) + bane("M118 74H176M116 84H178M118 94H176", "#8d2a2c", 1.2, `opacity=".5"`) + snitt(176, 84, 10, 18.5, "#cf5248", k, 9, 4.6)) + h.d("fiber", fyll("M184 74H258Q264 84 258 94H184Q178 84 184 74Z", h.lin(["#f9a596", "#e8705f", "#c94a40"]), k, 1.6) + fra(12, i => bane(`M${190 + i * 5.8} 75q2.5 9 0 18`, "#a93536", 1.6, `opacity=".55"`)).join("") + [[202, 78], [232, 90]].map(([x, y]) => oval(x, y, 7, 2.8, "#8a5fc0", "#54328a", 1.1)).join("") + snitt(259, 84, 5.5, 10, "#e8705f", k, 6, 2.8)) +
      h.d("fibrill", fyll("M264 77H392V91H264Q260 84 264 77Z", h.lin(["#fbc4b8", "#f0998a"]), k, 1.5) + fra(4, i => `<rect x="${274 + i * 31}" y="77.7" width="17" height="12.6" fill="#c23f3b"/>` + bane(`M${267 + i * 31} 77V91`, "#5b5d78", 2)).join("")) + h.pynt(`<path d="M298 92L304 196M329 92L306 196" stroke="#3b3350" stroke-width="1.5" stroke-dasharray="4 4" opacity=".6"/>`) +
      sark(226, 104) + h.d("kort", sark(298, 78)) + h.pynt(pil([[70, 298], [106, 298]], "#1f6fb5", 5) + pil([[330, 298], [294, 298]], "#1f6fb5", 5));
  }
});
bilde("regulering", {
  navn: "Kroppen holder temperaturen på omtrent 37 °C", b: 400, h: 338, bunn: "",
  deler: {
    varm: ["for varm", [122, 60], [60, 24, "middle"], "Du løper, eller det er varmt ute."],
    svette: ["svetter, årene\nutvider seg", [302, 74], [316, 24, "middle"], "Hjernen gir beskjed til huden. Kroppen gir fra seg varme."],
    hjerne: ["hypothalamus\nmåler og styrer", [194, 165], [200, 208, "middle"], "Et lite område i hjernen virker som en termostat."],
    kald: ["for kald", [278, 262], [340, 322, "middle"], "Du mister mer varme enn du lager."],
    skjelve: ["skjelver, årene\ntrekker seg sammen", [98, 262], [86, 310, "middle"], "Musklene lager varme når de skjelver, og huden slipper ut mindre."],
    normal: ["37 °C", [66, 168], [30, 172, "middle"], "Målet. Når temperaturen er tilbake, stopper svaret. Det kalles negativ tilbakekobling."]
  },
  tegn: h => {
    const termo = (x, y, s, f, hoy) => `<g transform="translate(${x} ${y})scale(${s})"><path d="M-7 -40Q-7 -48 0 -48T7 -40V8A13 13 0 1 1 -7 8Z" fill="#fff" stroke="#5f6d84" stroke-width="2.4"/><circle cy="18" r="8.5" fill="${f}"/><path d="M0 18V${hoy}" stroke="${f}" stroke-width="5.5" stroke-linecap="round"/>${bane("M3 -34H6M3 -22H6M3 -10H6", "#5f6d84", 1.5)}</g>`, R = "#e8662a", B = "#2f78d0";
    const ark = (d, f) => bane(d, f, 6), hode = q => ansikt(h, q);
    return h.pynt(pil([[78, 142], [84, 104], [104, 82]], R, 6) + pil([[152, 56], [204, 46], [258, 58]], R, 6) + pil([[322, 100], [332, 110], [333, 127]], R, 6) + pil([[322, 196], [316, 222], [300, 238]], B, 6) + pil([[248, 270], [200, 280], [146, 270]], B, 6) + pil([[54, 236], [48, 216], [56, 196]], B, 6)) +
      h.d("normal", termo(66, 166, .72, "#1f9a63", -14)) + h.pynt(termo(332, 166, .72, "#1f9a63", -14)) + h.d("varm", termo(124, 62, .72, "#e23b2e", -40)) + h.d("kald", termo(276, 256, .72, B, 2)) +
      h.d("svette", `<g transform="translate(300 74)scale(.62)">${hode({ hud: "#f2a184", haar: HAAR.brun, munn: "o" })}</g>` + [[276, 60], [322, 66], [284, 86], [318, 88]].map(([x, y]) => fyll(`M${x} ${y - 6}Q${x + 5} ${y + 2} ${x} ${y + 5}Q${x - 5} ${y + 2} ${x} ${y - 6}Z`, "#a9dcf5", "#2f78a8", 1.2)).join("")) +
      h.d("skjelve", `<g transform="translate(98 256)scale(.62)">${hode({ hud: "#e6c9bd", haar: HAAR.brun, munn: "rett", bryn: [-3, 0] })}${fyll("M-41 -14C-42 -44 -20 -56 0 -56S42 -44 41 -14Q0 -24 -41 -14Z", "#4f7fd0", "#2a4a86", 2)}${sirk(0, -58, 9, "#fff", "#8fa6c8", 1.6)}</g>` + bane("M64 246q-5 6 0 12t0 12M132 246q5 6 0 12t0 12", "#2f78d0", 2.6)) +
      h.d("hjerne", `<g transform="translate(200 152)scale(.38)"><g transform="translate(-200 -140)">${fyll(HJERNESTAMME.replace(/324/g, "290"), "#dcae80", "#8a5f35", 3)}${lillehjernen(h)}${vinding(h, K([[196, 27], [150, 33], [124, 44], [86, 72], [64, 112], [62, 150], [70, 168], [92, 176], [118, 188], [136, 206], [170, 212], [214, 204], [270, 189], [290, 188], [322, 176], [336, 146], [330, 108], [308, 70], [270, 42], [222, 28]]), Object.values(HJERNE).flatMap(x => x[1]), "#f2a09c")}${sirk(186, 176, 17, "#8f6bd0", "#543490", 5)}</g></g>`);
  }
});
bilde("leddtyper", {
  navn: "Fire typer ledd", b: 400, h: 372, bunn: "",
  deler: {
    kule: ["kuleledd", [102, 80], [98, 170, "middle"], "Hoften og skulderen. Kan bevege seg i alle retninger."],
    hengsel: ["hengselledd", [302, 86], [302, 170, "middle"], "Albuen og fingrene. Virker som en dør: bare én vei fram og tilbake."],
    drei: ["dreieledd", [98, 262], [98, 358, "middle"], "Øverst i nakken. Lar deg vri hodet fra side til side."],
    sadel: ["sadelledd", [302, 270], [302, 358, "middle"], "Nederst i tommelen. Kan bevege seg i to retninger, så du kan gripe."]
  },
  tegn: h => {
    const f = () => h.lin(["#fffaea", "#f1e2bd", "#d9c291"], 20), k = "#a3834e", B = (p, w = 1.8) => fyll(K(p), f(), k, w), br = d => bane(d, "#6e9aa6", 8) + bane(d, BRUSK, 5.6), O = "#1f6fb5", P = p => pil(p, O, 4), P2 = ([a, m, c]) => [a, c].map(e => P([m, [(m[0] + e[0]) / 2 + (m[0] - (a[0] + c[0]) / 2) * .22, (m[1] + e[1]) / 2 + (m[1] - (a[1] + c[1]) / 2) * .22], e])).join("");
    const ru = (i, n, s) => { const x = 4 + i % 2 * 204, y = 6 + Math.floor(i / 2) * 188; return h.d(n, h.klipp(`<rect x="${x}" y="${y}" width="188" height="144" rx="14"/>`, `<rect x="${x}" y="${y}" width="188" height="144" fill="${h.lin(["#fdeae3", "#fff8f4"])}"/>${flytt(x + 94, y + 72, s)}`) + `<rect x="${x}" y="${y}" width="188" height="144" rx="14" fill="none" stroke="#dfb3a4" stroke-width="2"/>`); };
    return ru(0, "kule", B([[-96, -80], [-20, -80], [-8, -52], [22, -40], [32, -22], [20, -2], [14, 14], [-4, 26], [-18, 40], [-36, 30], [-50, 4], [-96, -10]]) + fyll("M18 -34A30 30 0 1 0 6 20L0 2A16 16 0 0 1 14 -18Z", BRUSK, "#6e9aa6", 1.6) + B([[18, -12], [32, -14], [44, -22], [60, -22], [70, -2], [67, 26], [63, 90], [40, 90], [43, 44], [35, 28], [22, 14]]) + sirk(12, -2, 24, h.rad(["#fffdf4", "#f1e2bd", "#cdb581"]), k, 1.8) + P2([[70, 58], [84, 40], [84, 18]]) + P2([[22, 62], [4, 58], [-8, 48]])) +
      ru(1, "hengsel", B([[-16, -90], [14, -90], [14, -30], [24, -10], [22, 10], [0, 18], [-22, 10], [-26, -10], [-16, -30]]) + br("M-24 4Q-14 19 0 19T23 4") + B([[-34, -2], [-28, 18], [-10, 30], [14, 30], [30, 20], [90, 34], [96, 50], [70, 54], [20, 52], [-24, 46], [-40, 24]]) + br("M-30 12Q-18 28 0 28T28 18") + P2([[78, 12], [72, -22], [48, -46]])) +
      ru(2, "drei", `<ellipse cx="0" cy="30" rx="62" ry="26" fill="${f()}" stroke="${k}" stroke-width="1.8"/><ellipse cx="0" cy="24" rx="22" ry="10" fill="#7a5f35"/><rect x="-13" y="-34" width="26" height="62" rx="12" fill="${f()}" stroke="${k}" stroke-width="1.8"/><path d="M-76 -8Q-78 -30 -34 -32Q-20 -18 0 -18T34 -32Q78 -30 76 -8Q70 14 0 16Q-70 14 -76 -8Z" fill="${f()}" stroke="${k}" stroke-width="1.8"/><ellipse cx="0" cy="-20" rx="30" ry="12" fill="#7a5f35"/><path d="M-13 -14V-32Q-13 -46 0 -46T13 -32V-14Q0 -8 -13 -14Z" fill="${f()}" stroke="${k}" stroke-width="1.8"/>` + br("M-24 -12Q0 -3 24 -12") + P2([[-58, -46], [0, -62], [58, -46]])) +
      ru(3, "sadel", B([[-46, 70], [-52, 30], [-44, 8], [-24, 16], [0, 22], [24, 16], [44, 8], [52, 30], [46, 70]]) + br("M-43 10Q0 34 43 10") + B([[-14, -92], [16, -92], [14, -44], [36, -22], [38, -4], [20, 6], [0, 11], [-20, 6], [-38, -4], [-36, -22], [-14, -44]]) + br("M-37 -4Q0 20 37 -4") + P2([[-54, -30], [-46, -52], [-26, -66]]) + P2([[56, -28], [66, -44], [54, -60]]));
  }
});
bilde("roykelunger", {
  navn: "En frisk lunge og en lunge etter mange års røyking", b: 400, h: 330, bunn: "kropp",
  deler: {
    frisk: ["frisk lunge", [98, 200], [98, 318, "middle"], "Rosa og elastisk. Flimmerhårene i luftveiene frakter ut støv."],
    royk: ["røykerens lunge", [302, 200], [302, 318, "middle"], "Tjære setter seg fast og ødelegger flimmerhårene."],
    svulst: ["svulst", [331, 163], [370, 280, "middle"], "De fleste tilfellene av lungekreft kommer av røyking."],
    kols: ["ødelagte\nlungeblærer", [276, 216], [214, 28, "middle"], "Når veggene ryker, blir det mindre plass til å ta opp oksygen. Sykdommen heter kols."]
  },
  tegn: h => {
    const lu = (x, f, k, syk) => `<g transform="translate(${x} 0)"><g transform="translate(-132 -14)scale(1.02)">` + fyll(lungeH, h.rad(f, { x: .35, y: .25, r: .9 }), k, 2.2) + bane("M90 178Q128 176 180 150M86 226Q120 200 146 168", k, 1.6, `opacity=".6"`) + `</g></g>`, r = tilfeldig(12), tr = (x, f, k) => { const g = tilfeldig(5), L = [...luftTre(g, x + 32, 114, 2.5, 34, 9, 4), ...luftTre(g, x + 30, 120, 1.95, 38, 9, 4)].filter(q => q[2] > 0); const B = `M${x + 52} 40V84Q${x + 52} 100 ${x + 30} 116`; return bane(B, k, 17) + h.klipp(`<path transform="translate(${x - 132} -14)scale(1.02)" d="${lungeH}"/>`, L.map(([d, w]) => bane(d, k, w + 1.8)).join("") + bane(B, f, 13.5) + L.map(([d, w]) => bane(d, f, Math.max(1.4, w))).join("")) + bane(B, f, 13.5); };
    return h.d("frisk", lu(98, ["#ffe0da", "#f8b9b2", "#db8787"], "#b4666a") + tr(98, "#ffd9d0", "#b56a63")) + h.d("royk", lu(302, ["#cbb3a6", "#97796d", "#5d463f"], "#3f2c28") + h.klipp(`<path transform="translate(170 -14)scale(1.02)" d="${lungeH}"/>`, alle(60, () => sirk(256 + r.tall() * 100, 66 + r.tall() * 190, 1.5 + r.tall() * 5, "#2b1f1f", "", 0, `opacity="${r1(.35 + r.tall() * .4)}"`))) + tr(302, "#b89a8c", "#4a332e")) + h.d("kols", [[272, 214, 11], [288, 226, 9], [268, 234, 8], [290, 208, 7], [282, 242, 7]].map(([x, y, q]) => sirk(x, y, q, "#3a2a2a", "#d9b9aa", 1.7)).join("")) + h.d("svulst", fyll(K([[318, 152], [330, 146], [342, 154], [344, 168], [334, 178], [320, 174], [313, 163]]), h.rad(["#fbe9c8", "#e0b87c", "#b07f45"]), "#6e4a20", 1.8) + [[324, 158, 3], [334, 155, 2.4], [337, 167, 3.4], [327, 169, 2.4]].map(q => sirk(...q, "#c9974f", "#8a5f2c", 1)).join(""));
  }
});
// Hele mennesket forfra med klær. H = høyde i punkter, sk = skulderbredde, ho = hoftebredde (halv), rundt føttene
const figur = (h, x, y, H, { hud = HUD[0], troye = "#5b8fd6", bukse = "#3b4a6b", sk = 30, ho = 22, midje = 19, sko = "#fff", langt = false, skjort = 0, stol = false, ...a } = {}) => {
  const u = H / 200, k = mork(hud, .34), st = (d, f, w, kc = mork(f, .42)) => bane(d, kc, w + 3) + bane(d, f, w), hode = .5 + .1 * u, yk = -H + 88 * hode * .5 + 44 * hode, ys = -H + 88 * hode + 12 * u, yh = -92 * u, P = q => K(q), g = h.lin([lysere(troye, .25), troye, mork(troye, .08)], 60);
  const arm = s => st(`M${s * (sk - 4)} ${r1(ys + 8)}Q${s * (sk + 8)} ${r1(ys + 40 * u)} ${s * (sk + 9)} ${r1(yh + 8 * u)}`, hud, 10 * u + 2, k) + oval(s * (sk + 9), yh + 14 * u, 6 * u + 1, 7.5 * u + 1, hud, k, 1.5) + st(`M${s * (sk - 4)} ${r1(ys + 8)}Q${s * (sk + 6)} ${r1(ys + 24 * u)} ${s * (sk + (langt ? 9 : 6.5))} ${r1(langt ? yh + 2 * u : ys + 30 * u)}`, troye, 14 * u + 2);
  const bein = s => st(`M${s * ho * .5} ${r1(yh + 14 * u)}L${s * (ho * .5 + 2)} ${r1(-12 * u)}`, bukse, ho * .82) + fyll(`M${s * (ho * .5 - 6 * u)} ${r1(-10 * u)}H${s * (ho * .5 + 9 * u)}Q${s * (ho * .5 + 17 * u)} ${r1(-6 * u)} ${s * (ho * .5 + 15 * u)} 1H${s * (ho * .5 - 7 * u)}Z`, sko, "#4a5268", 1.6);
  return `<g transform="translate(${x} ${y})">` + arm(-1) + arm(1) + bein(-1) + bein(1) + fyll(P([[-ho, yh + 4 * u], [ho, yh + 4 * u], [ho + 1, yh + 18 * u], [0, yh + 30 * u], [-ho - 1, yh + 18 * u]]), bukse, mork(bukse, .42), 1.6) + fyll(`M${-6 * hode * 1.6} ${r1(ys - 14 * u)}H${6 * hode * 1.6}V${r1(ys + 6)}H${-6 * hode * 1.6}Z`, mork(hud, .1), k, 1.5) +
    fyll(P([[-10 * u, ys - 1], [-sk + 4, ys + 3], [-sk, ys + 14 * u], [-midje - 3, ys + 34 * u], [-midje, ys + 52 * u], [-ho - 2, yh + 12 * u], [0, yh + 15 * u], [ho + 2, yh + 12 * u], [midje, ys + 52 * u], [midje + 3, ys + 34 * u], [sk, ys + 14 * u], [sk - 4, ys + 3], [10 * u, ys - 1], [0, ys + 6 * u]]), g, mork(troye, .42), 1.8) + (skjort ? bane(`M${-midje + 1} ${r1(ys + 34 * u)}Q${-midje * .5} ${r1(ys + 42 * u)} -2 ${r1(ys + 35 * u)}M${midje - 1} ${r1(ys + 34 * u)}Q${midje * .5} ${r1(ys + 42 * u)} 2 ${r1(ys + 35 * u)}`, mork(troye, .28), 1.7, `opacity=".7"`) : "") + `<g transform="translate(0 ${r1(-H + 46 * hode)})scale(${r1(hode * 100) / 100})">${ansikt(h, { hud, ...a })}</g></g>`;
};
bilde("pubertet", {
  navn: "Puberteten: kroppen blir voksen", b: 400, h: 346, bunn: "varm",
  deler: {
    hoyde: ["vokser fort", [31, 92], [60, 22, "middle"], "Mange vokser 8–10 cm på et år når det går fortest."],
    kviser: ["kviser", [111, 107], [162, 44, "middle"], "Talgkjertlene i huden lager mer fett. Helt vanlig."],
    bryst: ["bryster", [111, 181], [194, 158, "middle"], "Begynner hos jenter ofte mellom 8 og 13 år. De kan vokse i ulik takt."],
    hofter: ["bredere\nhofter", [122, 216], [192, 278, "middle"], "Skjer mest hos jenter. De får også mens."],
    stemme: ["dypere\nstemme", [292, 126], [212, 74, "middle"], "Strupehodet vokser. Det merkes mest hos gutter: stemmen kan sprekke en stund."],
    skuldre: ["bredere\nskuldre", [262, 142], [198, 212, "middle"], "Musklene vokser, mest hos gutter."],
    haar: ["hår på\nkroppen", [346, 198], [366, 262, "middle"], "Under armene, på beina og rundt kjønnsorganene. Mange gutter får skjegg."],
    svette: ["mer\nsvette", [326, 168], [368, 82, "middle"], "Svetten lukter mer enn før, så nå trengs dusj oftere."]
  },
  tegn: h => h.pynt(`<path d="M0 322Q200 312 400 322V346H0Z" fill="#f0cfa0"/>` + oval(98, 326, 44, 6, "#a87a45", "", 0, `opacity=".4"`) + oval(296, 326, 48, 6, "#a87a45", "", 0, `opacity=".4"`)) + h.d("hoyde", `<rect x="22" y="58" width="18" height="266" rx="3" fill="#fff" stroke="#c9a06a" stroke-width="1.6"/>` + fra(17, i => bane(`M22 ${320 - i * 16}h${i % 5 ? 7 : 13}`, "#8a6a48", 1.5)).join("") + pil([[31, 196], [31, 112]], "#1f9a63", 4)) +
    `<g>${h.d("hofter", figur(h, 98, 324, 252, { hud: HUD[1], haar: HAAR.svart, sveis: "langt", troye: "#e0708f", bukse: "#4a5f96", sk: 30, ho: 27, midje: 20, skjort: 1, munn: "smil" }))}</g>` + h.d("kviser", [[111, 107], [107, 111], [87, 108], [103, 89], [99, 91], [90, 112]].map(([x, y]) => sirk(x, y, 1.9, "#e2574c", "#a32a28", .8)).join("")) + h.d("bryst", oval(98, 158, 22, 10, "#fff", "", 0, `opacity=".01"`)) +
    h.d("skuldre", figur(h, 296, 324, 266, { hud: HUD[3], haar: HAAR.lys, sveis: "kort", troye: "#54a88c", bukse: "#6b5a4a", sk: 40, ho: 24, midje: 26, munn: "smil", briller: true, sko: "#e2574c" })) + h.d("stemme", bane("M292 119L296 124L300 119", mork(HUD[3], .35), 1.8) + [0, 1, 2].map(i => bane(`M${325 + i * 6} ${103 - i * 2.5}q${5 + i} ${5 + i * 2} 0 ${10 + i * 5}`, "#5b4a9c", 2.2)).join("")) + h.d("haar", alle(12, i => bane(`M${r1(340 + i * 5 % 11)} ${r1(176 + i * 2.7)}l2.4 3.6`, "#8a5f1c", 1.2))) + h.d("svette", [[322, 168], [328, 174]].map(([x, y]) => fyll(`M${x} ${y - 6}Q${x + 5} ${y + 2} ${x} ${y + 5}Q${x - 5} ${y + 2} ${x} ${y - 6}Z`, "#a9dcf5", "#2f78a8", 1.2)).join(""))
});
bilde("prevensjon", {
  navn: "Noen vanlige prevensjonsmidler", b: 400, h: 330, bunn: "",
  deler: {
    kondom: ["kondom", [68, 88], [68, 156, "middle"], "Det eneste her som også beskytter mot seksuelt overførbare infeksjoner."],
    pille: ["p-piller", [200, 92], [200, 156, "middle"], "Hormoner som hindrer eggløsning. Må tas hver dag."],
    stav: ["p-stav", [332, 72], [332, 156, "middle"], "En liten stav under huden på overarmen. Virker i flere år."],
    spiral: ["spiral", [68, 244], [68, 316, "middle"], "Settes inn i livmoren av lege eller jordmor og virker i flere år."],
    ring: ["p-ring", [200, 262], [200, 316, "middle"], "En myk ring i skjeden som gir fra seg hormoner. Byttes hver måned."],
    nod: ["nødprevensjon", [332, 250], [332, 316, "middle"], "Tas så fort som mulig hvis prevensjonen sviktet. Fås på apoteket og hos helsesykepleier."]
  },
  tegn: h => kort(h, [
    ["kondom", "#e8745f", `<g transform="rotate(-12)"><path d="M-34 -30l5 -4l5 4l5 -4l5 4l5 -4l5 4l5 -4l5 4l5 -4l5 4l5 -4l5 4l4 -4V34l-5 4l-5 -4l-5 4l-5 -4l-5 4l-5 -4l-5 4l-5 -4l-5 4l-5 -4l-5 4l-5 -4l-4 4Z" fill="${h.lin(["#ff9a86", "#e8604c", "#c2412f"])}" stroke="#8c2a1c" stroke-width="1.8" stroke-linejoin="round"/><circle r="20" cx="-2" cy="1" fill="none" stroke="#ffd0c4" stroke-width="5"/><circle r="20" cx="-2" cy="1" fill="none" stroke="#fff" stroke-width="1.5" opacity=".8"/><circle r="8" cx="-2" cy="1" fill="#ffb8a8" opacity=".8"/></g>`],
    ["pille", "#7fb0e6", `<rect x="-44" y="-30" width="88" height="60" rx="8" fill="${h.lin(["#f2f6fb", "#c3cfde"])}" stroke="#6f7d92" stroke-width="1.8"/>` + fra(21, i => sirk(-34 + i % 7 * 11.3, -17 + Math.floor(i / 7) * 17, 4.6, i < 5 ? "#9aa8ba" : h.rad(["#fff", "#ff9db8"]), "#8a6f86", 1.1)).join("")],
    ["stav", "#f0b98a", bane("M-60 22Q-20 6 64 2", mork(HUD[0], .32), 62) + bane("M-60 22Q-20 6 64 2", HUD[0], 58) + bane("M-24 6L22 -4", mork(HUD[0], .2), 12) + bane("M-24 6L22 -4", "#fff", 7) + bane("M-24 6L22 -4", "#b9c6d8", 7, `opacity=".45"`)],
    ["spiral", "#c9a7e6", bane("M-26 -22Q-14 -34 0 -26Q14 -34 26 -22M0 -26V18", "#6f5a86", 8) + bane("M-26 -22Q-14 -34 0 -26Q14 -34 26 -22M0 -26V18", "#fff", 5) + `<rect x="-5.5" y="-16" width="11" height="28" rx="3" fill="${h.lin(["#f0a56e", "#c26a34"], 0)}" stroke="#7d3f1a" stroke-width="1.5"/>` + bane("M-5 -10H5M-5 -4H5M-5 2H5M-5 8H5", "#7d3f1a", 1.2) + bane("M0 18Q-4 32 2 44M0 18Q6 30 8 42", "#5b7fd0", 1.8)],
    ["ring", "#8fd3c0", `<ellipse rx="34" ry="30" fill="none" stroke="#6b8f88" stroke-width="12"/><ellipse rx="34" ry="30" fill="none" stroke="#eefaf6" stroke-width="8.5"/><path d="M-30 -14Q-22 -28 -4 -30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
    ["nod", "#f3cf5c", `<rect x="-38" y="-26" width="76" height="52" rx="6" fill="#fff" stroke="#a8842a" stroke-width="1.8"/><path d="M-38 -8H38" stroke="#f3cf5c" stroke-width="12"/>` + sirk(0, 10, 9, h.rad(["#fff", "#e6dccb"]), "#8a7a5a", 1.5) + bane("M-6 10H6", "#8a7a5a", 1.4)]
  ])
});
}
