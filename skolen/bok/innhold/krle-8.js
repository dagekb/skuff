/* KRLE 8: «Rom 114». Tegnehjelperne og kapittel 1 står her, ett kapittel per fil i krle-8b.js til krle-8h.js.
   Rammen: ungdomsrådet ved det oppdiktede Skarvik sykehus skal innrede ett rom på 6,0 x 5,0 m som alle skal kunne bruke. Møtene er tirsdager
   i 2027, men året nevnes ikke. Alle personer, brev og tall fra sykehuset er diktet opp. Tall om religion i Norge og verden er ekte, med kilde og år.
   Boka har en gåte om det slitte gulvet og «lyset» i gjesteboka. Løsningen står bare i siste delkapittel (8C). Den skal ikke røpes i ordlista,
   i kapittelnavn, i fasit, i figurtekster eller på baksiden. Ingen profet i islam er tegnet, og heller ikke Jesus. */
{
let lager = null;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const S = "#2b2622", FA = { brun: "#83492a", oker: "#d99a3a", rust: "#b5533f", sjo: "#3c6e71", natt: "#284b63", salvie: "#8aa17a", krem: "#f7f0e0", lin: "#cbd2bd", linm: "#a9b299", slitt: "#e9e6d0", vegg: "#f5f0e7", vegg2: "#e8e0d2", topp: "#b7aa95", tre: "#bf8f5c", hvit: "#fffdf8", graa: "#b8b4aa" };
const rd = x => Math.round(x * 10) / 10, INK = "var(--ink)", SVAK = "var(--svak)", SERIF = "Kildeserif,Georgia,serif";
const mork = (f, k = .8) => { const n = parseInt((f || "#000000").slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.min(255, Math.round(c * k)).toString(16).padStart(2, "0")).join(""); };
const lys = (f, a = .3) => { const n = parseInt(f.slice(1), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(c => Math.round(c + (255 - c) * a).toString(16).padStart(2, "0")).join(""); };
const P = (d, f, w = 0, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${rd(w)}" stroke-linejoin="round" stroke-linecap="round"` : ""}${x ? " " + x : ""}/>`;
const L = (d, s = S, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${rd(w)}" stroke-linejoin="round" stroke-linecap="round"${x ? " " + x : ""}/>`;
const C = (x, y, r, f, w = 0, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const R = (x, y, b, h, f, r = 0, w = 0, s = S, e = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}"${r ? ` rx="${r}"` : ""}${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${e ? " " + e : ""}/>`;
const TX = (x, y, t, o = {}) => `<text x="${rd(x)}" y="${rd(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 17}" font-weight="${o.v || 600}" fill="${o.f || INK}"${o.h ? ` font-family="${o.h}"` : ""}${o.k ? ` font-style="italic"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}${o.r ? ` transform="rotate(${o.r} ${rd(x)} ${rd(y)})"` : ""}>${t}</text>`;
const TL = (x, y, l, o = {}) => [].concat(l).map((t, i) => TX(x, y + i * (o.lh || (o.s || 17) * 1.28), t, o)).join("");
let nr = 0;
const klipp = (form, inni) => { const id = "k8k" + ++nr; return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
const toning = (a, b, form, o = {}) => { const id = "k8t" + ++nr; return `<defs><linearGradient id="${id}" x1="${o.x1 || 0}" y1="${o.y1 || 0}" x2="${o.x2 || 0}" y2="${o.y2 === undefined ? 1 : o.y2}"><stop offset="0" stop-color="${a}"${o.a !== undefined ? ` stop-opacity="${o.a}"` : ""}/><stop offset="1" stop-color="${b}"${o.b !== undefined ? ` stop-opacity="${o.b}"` : ""}/></linearGradient></defs>${form(`url(#${id})`)}`; };
const fig = (b, h, inni, o = {}) => `<svg class="fig" viewBox="0 0 ${rd(b)} ${rd(h)}" style="max-width:${Math.round(o.maks || b)}px;width:100%" role="img" aria-label="${(o.alt || "Tegning").replace(/([.!?…])\./g, "$1").replace(/"/g, "&quot;")}">${inni}</svg>`;

/* ---------- Rom 114 sett på skrå ovenfra ----------  x går langs altervegen (0–6 m), y ut mot oss (0–5 m), z opp. Døra er i veggen x = 0, vinduet og alteret ved y = 0 */
const rom = (k = 58, ox = 300, oy = 150) => {
  const c = .88 * k, s = .46 * k, u = .9 * k, p = (x, y, z = 0) => [ox + (x - y) * c, oy + (x + y) * s - z * u];
  const d = l => "M" + l.map(q => { const [a, b] = p(...q); return rd(a) + " " + rd(b); }).join("L"), flate = (l, f, w = 0, st = S, x = "") => P(d(l) + "Z", f, w, st, x), strek = (l, st, w, x) => L(d(l), st, w, x);
  const boks = (x, y, z, b, dy, h, f, o = {}) => { const w = o.w ?? k * .012, st = o.st || mork(f, .55);
    return flate([[x, y + dy, z], [x + b, y + dy, z], [x + b, y + dy, z + h], [x, y + dy, z + h]], o.v || mork(f, .9), w, st) + flate([[x + b, y, z], [x + b, y + dy, z], [x + b, y + dy, z + h], [x + b, y, z + h]], o.h || mork(f, .76), w, st) + flate([[x, y, z + h], [x + b, y, z + h], [x + b, y + dy, z + h], [x, y + dy, z + h]], o.t || lys(f, .12), w, st); };
  const RET = { n: [0, -1], s: [0, 1], v: [-1, 0], o: [1, 0], so: [.72, -.72], nv: [-.72, .72] };
  const stol = (x, y, r = "n", f = FA.tre) => { const [fx, fy] = RET[r], b = .44, bak = (r === "n" || r === "so") ? boks(x - b / 2, y + b / 2 - .05, .42, b, .05, .46, f) : r === "s" ? boks(x - b / 2, y - b / 2, .42, b, .05, .46, f) : r === "v" ? boks(x + b / 2 - .05, y - b / 2, .42, .05, b, .46, f) : boks(x - b / 2, y - b / 2, .42, .05, b, .46, f), g = .19;
    const bein = [[-g, -g], [g, -g], [-g, g], [g, g]].map(([a, e]) => strek([[x + a, y + e, 0], [x + a, y + e, .42]], mork(f, .5), k * .035)).join(""), sete = boks(x - b / 2, y - b / 2, .4, b, b, .06, f);
    return bein + (r === "s" || r === "o" ? bak + sete : sete + bak); };
  const stabel = (x, y, n, f = FA.tre) => stol(x, y, "n", f) + Array.from({ length: n - 1 }, (_, i) => boks(x - .22, y - .22, .5 + i * .1, .44, .44, .05, f)).join("");
  const bord = (x, y, b, dy, h, f, duk) => [[.06, .06], [b - .06, .06], [.06, dy - .06], [b - .06, dy - .06]].map(([a, e]) => strek([[x + a, y + e, 0], [x + a, y + e, h]], mork(f, .55), k * .05)).join("") + (duk ? boks(x - .04, y - .04, h - .3, b + .08, dy + .08, .34, duk) : boks(x, y, h, b, dy, .05, f));
  const lysK = (x, y, z, h = .22, f = "#fbf6e6") => { const [a, b] = p(x, y, z + h); return strek([[x, y, z], [x, y, z + h]], mork(f, .8), k * .075) + strek([[x, y, z], [x, y, z + h]], f, k * .055) + C(a, b - k * .1, k * .13, "#ffd87a66") + P(`M${rd(a)} ${rd(b - k * .17)}Q${rd(a + k * .06)} ${rd(b - k * .05)} ${rd(a)} ${rd(b)}Q${rd(a - k * .06)} ${rd(b - k * .05)} ${rd(a)} ${rd(b - k * .17)}Z`, "#f0a02c"); };
  // Folk: et lite skjelett i rommet, tegnet med tykke streker. Ingen ansikter
  const folk = (x, y, o = {}) => { const [fx, fy] = RET[o.r || "s"], sx = -fy, sy = fx, z0 = o.z || 0, q = (f, r, z) => [x + fx * f + sx * r, y + fy * f + sy * r, z0 + z], kl = o.klaer || FA.sjo, bu = o.bukse || "#3a4654", hud = o.hud || "#e9bf9d", ha = o.haar || "#4a3526", naer = sx + sy > 0 ? 1 : -1, pose = o.pose || "staa", m = o.h || 1;
    const Q = (f, r, z) => q(f * m, r * m, z * m), T = { staa: { hofte: [0, .86], kne: [.02, .46], fot: [0, .04], skulder: [0, 1.36], hode: [.02, 1.62], alb: [-.02, 1.08], haand: [.03, .84], ut: .25 }, sitt: { hofte: [0, .54], kne: [.42, .54], fot: [.42, .05], skulder: [.02, 1.04], hode: [.05, 1.3], alb: [.1, .76], haand: [.34, .64] }, lut: { hofte: [0, .54], kne: [.42, .54], fot: [.4, .05], skulder: [.22, .98], hode: [.36, 1.2], alb: [.38, .7], haand: [.52, .66] }, gulv: { hofte: [0, .1], kne: [.38, .46], fot: [.6, .05], skulder: [-.02, .62], hode: [.03, .88], alb: [.16, .42], haand: [.36, .44] }, kne: { hofte: [-.08, .26], kne: [.34, .1], fot: [-.14, .06], skulder: [0, .78], hode: [.05, 1.03], alb: [.12, .5], haand: [.26, .34] }, legg: { hofte: [-.1, .42], kne: [.12, .06], fot: [-.32, .06], skulder: [.36, .22], hode: [.58, .16], alb: [.34, .08], haand: [.58, .04] }, bukk: { hofte: [0, .88], kne: [.02, .46], fot: [0, .04], skulder: [.42, .98], hode: [.64, 1.02], alb: [.3, .72], haand: [.1, .5] } }[pose];
    const v = (n, r) => Q(T[n][0], r, T[n][1]), lem = (a, b, c2, f, w, r) => strek([v(a, r), v(b, r), v(c2, r)], f, k * w * m), rr = .1, side = n => lem("hofte", "kne", "fot", bu, .15, n * rr) + (o.skjort ? "" : ""), arm = n => { const sk = T.skulder; return strek([Q(sk[0], n * .17, sk[1] - .05), Q(T.alb[0], n * .23, T.alb[1]), Q(T.haand[0], n * (T.ut || .16), T.haand[1])], mork(kl, .86), k * .105 * m) + (() => { const [a, b] = p(...Q(T.haand[0], n * (T.ut || .16), T.haand[1])); return C(a, b, k * .055 * m, hud); })(); };
    const kropp = strek([pose === "staa" ? Q(0, 0, .97) : v("hofte", 0), Q(T.skulder[0], 0, T.skulder[1] - .1)], kl, k * .38 * m) + (o.kjole && pose === "staa" ? (() => { const [a, b] = p(...Q(0, 0, 1)), [e, g] = p(...Q(0, 0, .12)), w = k * .17 * m, w2 = k * .25 * m; return P(`M${rd(a - w)} ${rd(b)}L${rd(e - w2)} ${rd(g)}Q${rd(e)} ${rd(g + k * .07)} ${rd(e + w2)} ${rd(g)}L${rd(a + w)} ${rd(b)}Z`, kl, k * .04, kl); })() : o.kjole ? flate([Q(T.hofte[0] - .02, -.2, T.hofte[1] + .12), Q(T.hofte[0] - .02, .2, T.hofte[1] + .12), Q(T.kne[0] + .1, .24, T.kne[1] - (pose === "staa" ? .24 : .02)), Q(T.kne[0] + .1, -.24, T.kne[1] - (pose === "staa" ? .24 : .02))], kl, k * .1, kl) : "");
    const [hx, hy] = p(...v("hode", 0)), rh = k * .135 * m, [gx, gy] = [fx - fy, fx + fy].map((a, i) => a * (i ? .46 : .88)), mot = fx + fy > 0;
    const hode = o.hijab ? C(hx, hy + rh * .1, rh * 1.18, o.hijab) + P(`M${rd(hx - rh * 1.05)} ${rd(hy + rh * .3)}Q${rd(hx)} ${rd(hy + rh * 2.4)} ${rd(hx + rh * 1.05)} ${rd(hy + rh * .3)}Z`, o.hijab) + (mot ? `<ellipse cx="${rd(hx + gx * rh * .22)}" cy="${rd(hy + rh * .08)}" rx="${rd(rh * .62)}" ry="${rd(rh * .76)}" fill="${hud}"/>` : "") : C(hx, hy, rh, hud) + (mot ? P(`M${rd(hx - rh)} ${rd(hy - rh * .05)}A${rd(rh)} ${rd(rh)} 0 0 1 ${rd(hx + rh)} ${rd(hy - rh * .05)}Q${rd(hx + gx * rh * .3)} ${rd(hy - rh * .75)} ${rd(hx - rh)} ${rd(hy - rh * .05)}Z`, ha, k * .03, ha) : C(hx - gx * rh * .12, hy - rh * .1, rh * 1.04, ha)) + (o.langt ? P(`M${rd(hx - rh * 1.05)} ${rd(hy)}L${rd(hx - rh * .95)} ${rd(hy + rh * 1.7)}H${rd(hx + rh * .95)}L${rd(hx + rh * 1.05)} ${rd(hy)}Z`, mot ? "none" : ha) + (mot ? L(`M${rd(hx - rh * .98)} ${rd(hy)}V${rd(hy + rh * 1.3)}M${rd(hx + rh * .98)} ${rd(hy)}V${rd(hy + rh * 1.3)}`, ha, rh * .42) : "") : "") + (o.knute ? C(hx - gx * rh * .7, hy - rh * .7, rh * .5, ha) : "") + (o.kalott ? P(`M${rd(hx - rh * .8)} ${rd(hy - rh * .62)}A${rd(rh)} ${rd(rh)} 0 0 1 ${rd(hx + rh * .8)} ${rd(hy - rh * .62)}Z`, o.kalott, 1, mork(o.kalott, .7)) : "");
    const hals = strek([Q(T.skulder[0], 0, T.skulder[1] - .02), v("hode", 0)], mork(hud, .88), k * .1 * m);
    return side(-naer) + arm(-naer) + (pose === "legg" ? hode : "") + kropp + side(naer) + hals + (pose === "legg" ? "" : hode) + arm(naer); };
  const skygge = (x, y, r = .3) => { const [a, b] = p(x, y); return `<ellipse cx="${rd(a)}" cy="${rd(b)}" rx="${rd(r * c * 1.2)}" ry="${rd(r * s * 1.2)}" fill="#2b2622" opacity=".13"/>`; };
  // Et teppe som ligger på gulvet, dreid v grader
  const teppe = (x, y, b, l, v, f, o = {}) => { const t = v * Math.PI / 180, q = (a, e) => [x + a * Math.cos(t) - e * Math.sin(t), y + a * Math.sin(t) + e * Math.cos(t), .012], r = (m, fi, w, st) => flate([q(-b / 2 + m, -l / 2 + m), q(b / 2 - m, -l / 2 + m), q(b / 2 - m, l / 2 - m), q(-b / 2 + m, l / 2 - m)], fi, w, st);
    return r(0, f, k * .015, mork(f, .6)) + r(.07, "none", k * .02, lys(f, .55)) + (o.nisje ? strek([q(-b / 2 + .17, l / 2 - .15), q(-b / 2 + .17, -l / 2 + .5), q(0, -l / 2 + .17), q(b / 2 - .17, -l / 2 + .5), q(b / 2 - .17, l / 2 - .15), q(-b / 2 + .17, l / 2 - .15)], lys(f, .7), k * .025) : ""); };
  const skall = (o = {}) => { const g = o.gulv || FA.lin, H = o.H || 2.5, t = .16, n = o.natt, vg = n ? "#56617a" : FA.vegg, vg2 = n ? "#485269" : FA.vegg2;
    let u1 = flate([[0, 5, 0], [6, 5, 0], [6, 5, -.22], [0, 5, -.22]], mork(g, .62)) + flate([[6, 0, 0], [6, 5, 0], [6, 5, -.22], [6, 0, -.22]], mork(g, .5)) + flate([[0, 0], [6, 0], [6, 5], [0, 5]], g);
    if (o.fuger !== false) for (let i = 1; i < 6; i++) u1 += strek([[i, 0, .001], [i, 5, .001]], mork(g, .93), k * .012);
    u1 += flate([[0, 0, 0], [6, 0, 0], [6, 0, H], [0, 0, H]], vg) + flate([[0, 0, 0], [0, 5, 0], [0, 5, H], [0, 0, H]], vg2) + flate([[-t, -t, H], [6, -t, H], [6, 0, H], [0, 0, H], [0, 5, H], [-t, 5, H]], n ? "#2d3448" : FA.topp) + flate([[6, -t, 0], [6, 0, 0], [6, 0, H], [6, -t, H]], n ? "#232a3b" : mork(FA.topp, .84)) + flate([[-t, 5, 0], [0, 5, 0], [0, 5, H], [-t, 5, H]], n ? "#232a3b" : mork(FA.topp, .92));
    u1 += flate([[0, 0, 0], [6, 0, 0], [6, 0, .1], [0, 0, .1]], mork(vg, .86)) + flate([[0, 0, 0], [0, 5, 0], [0, 5, .1], [0, 0, .1]], mork(vg2, .86)); return u1; };
  const vindu = (o = {}) => { const [a, b] = o.x || [4.1, 5.5]; return flate([[a, 0, .95], [b, 0, .95], [b, 0, 2.15], [a, 0, 2.15]], o.natt ? "#1c2940" : "#cfe3ea", k * .06, o.natt ? "#8b8f9b" : FA.hvit) + (o.natt ? [[.2, .8], [.5, .55], [.75, .9], [.35, .3], [.85, .4]].map(([m, n]) => { const [e, g] = p(a + (b - a) * m, 0, .95 + 1.2 * n); return C(e, g, k * .022, "#fff3c4"); }).join("") : flate([[a + .05, 0, 1.0], [b - .05, 0, 1.0], [b - .05, 0, 1.3], [a + .05, 0, 1.45]], "#a9c4b0")) + strek([[(a + b) / 2, 0, .95], [(a + b) / 2, 0, 2.15]], o.natt ? "#8b8f9b" : FA.hvit, k * .05) + flate([[a - .05, 0, .92], [b + .05, 0, .92], [b + .05, .12, .92], [a - .05, .12, .92]], FA.hvit, 1, FA.graa); };
  const dor = (o = {}) => { const [a, b] = [3.5, 4.5], h = 2.05, f = o.f || "#a8753f"; return flate([[0, a - .07, 0], [0, b + .07, 0], [0, b + .07, h + .07], [0, a - .07, h + .07]], mork(f, .7)) + (o.apen ? flate([[0, a, 0], [0, b, 0], [0, b, h], [0, a, h]], o.gang || "#d9d3c6") + flate([[0, a, .01], [o.apen, a - Math.sqrt(Math.max(0, 1 - o.apen * o.apen)) * 0 + (1 - o.apen) * .9, .01], [o.apen, a + (1 - o.apen) * .9, h], [0, a, h]], f, k * .02, mork(f, .55)) : flate([[0, a, 0], [0, b, 0], [0, b, h], [0, a, h]], f, k * .02, mork(f, .55)) + strek([[.02, a + .14, 1.02], [.02, a + .28, 1.02]], "#e8e4da", k * .06)); };
  const kors = (x, z = 1.55, f = "#7a4a28") => boks(x - .045, 0, z - .1, .09, .06, .85, f) + boks(x - .27, 0, z + .4, .54, .06, .09, f);
  const alter = (x = 2, o = {}) => boks(x - .75, .32, 0, 1.5, .62, .92, "#a9764a") + (o.duk === false ? "" : boks(x - .8, .28, .88, 1.6, .7, .06, "#fbf8ef") + flate([[x - .35, .985, .9], [x + .35, .985, .9], [x + .35, .985, .45], [x - .35, .985, .45]], o.f || "#fbf8ef", 1, "#cfc8b6")) + (o.lys === false ? "" : lysK(x - .55, .6, .94) + lysK(x + .55, .6, .94));
  const piano = (x, y) => boks(x, y, 0, .6, 1.45, .62, "#4c3a30") + boks(x, y, .62, .3, 1.45, .55, "#4c3a30") + flate([[x + .3, y + .06, .64], [x + .54, y + .06, .64], [x + .54, y + 1.39, .64], [x + .3, y + 1.39, .64]], "#fbf8ef", 1, "#2b2622") + Array.from({ length: 11 }, (_, i) => flate([[x + .3, y + .14 + i * .115, .645], [x + .43, y + .14 + i * .115, .645], [x + .43, y + .18 + i * .115, .645], [x + .3, y + .18 + i * .115, .645]], "#2b2622")).join("");
  const slitt = (o = {}) => { const e = (x, y, a, b, f, op) => { const l = Array.from({ length: 28 }, (_, i) => { const t = i / 28 * 2 * Math.PI, r = 1 + .06 * Math.sin(i * 2.3); return [x + a * r * Math.cos(t), y + b * r * Math.sin(t), .004]; }); return flate(l, f, 0, S, op ? `opacity="${op}"` : ""); }; return e(.95, 4, .74, .66, FA.slitt, .75) + e(.95, 4, .5, .46, "#f3f0e0", .9) + (o.merker === false ? "" : [[.72, 3.62], [1.02, 3.6], [.74, 4.32], [1.05, 4.36], [1.3, 3.86], [1.32, 4.12], [.6, 3.9], [.62, 4.1]].map(([x, y]) => { const [a, b] = p(x, y, .005); return C(a, b, k * .028, "#8f8a72"); }).join("")); };
  const skap = (x, y, o = {}) => { const h = 2, b = 1.5, f = o.f || "#c79a66"; return boks(x, y, 0, b, .42, h, f, o.apent ? { v: "#6f5336" } : {}) + (o.apent ? [.42, .82, 1.22, 1.6].map(z => flate([[x + .04, y + .42, z], [x + b - .04, y + .42, z], [x + b - .04, y + .42, z + .04], [x + .04, y + .42, z + .04]], lys(f, .2))).join("") + (o.hyller || []).map(([z, l]) => l.map(([m, w, hh, fa]) => flate([[x + m, y + .42, z], [x + m + w, y + .42, z], [x + m + w, y + .42, z + hh], [x + m, y + .42, z + hh]], fa, 1, mork(fa, .6))).join("")).join("") : strek([[x + b / 2, y + .425, .05], [x + b / 2, y + .425, h - .05]], mork(f, .55), k * .015) + strek([[x + b / 2 - .08, y + .43, 1], [x + b / 2 - .08, y + .43, 1.15]], "#5a4a3a", k * .03) + strek([[x + b / 2 + .08, y + .43, 1], [x + b / 2 + .08, y + .43, 1.15]], "#5a4a3a", k * .03)); };
  const eske = (x, y, b = .5, d2 = .4, h = .34, z = 0) => boks(x, y, z, b, d2, h, "#c9a271") + flate([[x, y + d2 / 2 - .04, z + h + .002], [x + b, y + d2 / 2 - .04, z + h + .002], [x + b, y + d2 / 2 + .04, z + h + .002], [x, y + d2 / 2 + .04, z + h + .002]], "#e4cfa4");
  const lyskjegle = () => flate([[4.1, 0, .01], [5.5, 0, .01], [4.9, 3.1, .01], [2.9, 2.9, .01]], "#fff8d8", 0, S, `opacity=".5"`);
  const sett = l => l.map((e, i) => [e[0], i, e[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(e => e[2]).join("");
  return { p, d, flate, strek, boks, stol, stabel, bord, lysK, folk, skygge, teppe, skall, vindu, dor, kors, alter, piano, slitt, skap, eske, lyskjegle, sett, k };
};

/* ---------- Folkene i saken ---------- */
const HVEM = {
  teodor: { klaer: "#7f9468", bukse: "#4d5158", haar: "#d3ab6a", hud: "#f3d3ba", h: .94 }, sumaya: { klaer: "#2f4a63", bukse: "#2f4a63", kjole: 1, hijab: "#c9803a", hud: "#a87650", h: .95 },
  elias: { klaer: "#4b87a0", bukse: "#3a4250", haar: "#5a3d28", hud: "#efc9a8" }, lidia: { klaer: "#94404a", bukse: "#33383f", haar: "#231b1a", hud: "#9a6a48", knute: 1, h: .92 },
  vetle: { klaer: "#d0a13c", bukse: "#47505a", haar: "#a8532a", hud: "#f4d5bf", h: 1.05 }, bergljot: { klaer: "#3f5f78", bukse: "#2f3c49", haar: "#bdbab3", hud: "#ecc7ab", h: .98 },
  a: { klaer: "#6d7f8f", bukse: "#3c4148", haar: "#6b5544", hud: "#ecc4a2" }, b: { klaer: "#a3684a", bukse: "#454b52", haar: "#2c2422", hud: "#c08e66" }, c: { klaer: "#5d7a63", bukse: "#3a3f45", haar: "#c8c4bb", hud: "#efcdb3" }, d: { klaer: "#8a6f96", bukse: "#3c3f4a", haar: "#3a2a22", hud: "#d9a883", langt: 1 }
};
const F1 = (r, n, x, y, o = {}) => r.folk(x, y, { ...HVEM[n], ...o });
const skrad = (inni, o = {}) => fig(o.b || 640, o.h || 442, inni, { maks: o.maks || 600, alt: o.alt });
const stolrader = (r, f = FA.tre) => [1.75, 2.55, 3.35, 4.15].flatMap(y => [2.1, 2.8, 3.5, 4.2, 4.9].map(x => [x + y, r.stol(x, y, "n", f)]));
const SCENE = {
  // Slik rommet ser ut når saken starter
  naa: (o = {}) => { const r = rom(56, 296, 150); return skrad(r.skall() + r.lyskjegle() + r.flate([[1.75, .01, 1.45], [1.84, .01, 1.45], [1.84, .01, 2.28], [1.75, .01, 2.28]], "#fffdf6") + r.flate([[1.53, .01, 1.94], [2.06, .01, 1.94], [2.06, .01, 2.03], [1.53, .01, 2.03]], "#fffdf6") + r.vindu() + r.dor({ apen: .75, gang: "#d8d2c4" }) + r.slitt() +
    r.sett([[1, r.stabel(.75, .5, 5)], [1.6, r.stabel(1.35, .5, 6)], [2.3, r.eske(2.5, .3)], [2.35, r.eske(2.56, .33, .42, .34, .28, .34)], [5.9, r.eske(5.1, .5, .6, .6, .5)], [6.6, r.stol(4.4, 2.3, "s")], ...(o.folk || [])]), { alt: o.alt || "Rom 114 slik det er nå, sett på skrå ovenfra: et nesten tomt rom med stoler i stabler, pappesker, et vindu og ei åpen dør. Gulvet er slitt lyst rett innenfor døra." }); },
  kapell: (o = {}) => { const r = rom(56, 296, 150); return skrad(r.skall({ gulv: "#b9c3a4" }) + r.lyskjegle() + r.vindu() + r.kors(1.8) + r.dor() + r.sett([[2, r.alter(1.8)], [2.4, r.piano(.12, 1.5)], ...stolrader(r)]), { alt: "Rommet i 1974, som kapell: alter med hvit duk, et kors på veggen, piano og tjue stoler i fire rader vendt mot alteret." }); },
  sabbat: () => { const r = rom(56, 296, 150); const bx = 2.1, by = 1.9; return skrad(r.skall({ natt: 1, gulv: "#8f9a92" }) + r.vindu({ natt: 1 }) + r.dor({ f: "#6b4a34" }) + r.teppe(3, 2.6, 3, 2.3, 0, "#6e4a5a") + r.sett([[3.6, r.stol(2.6, 1.55, "s")], [4.4, r.stol(3.5, 1.55, "s")], [5.2, r.bord(bx, by, 1.9, .95, .74, FA.tre, "#f4efe2") + (() => { const z = .8, [a, b] = r.p(bx + 1.15, by + .45, z), [e, g] = r.p(bx + 1.5, by + .55, z); return r.lysK(bx + .55, by + .35, z, .24) + r.lysK(bx + .85, by + .35, z, .24) + `<ellipse cx="${rd(a)}" cy="${rd(b - 3)}" rx="17" ry="8" fill="#c98f4a" stroke="#7d5326" stroke-width="1.4"/>` + L(`M${rd(a - 9)} ${rd(b - 8)}l5 6M${rd(a - 1)} ${rd(b - 10)}l5 7`, "#7d5326", 1.3) + P(`M${rd(e - 6)} ${rd(g - 18)}h12l-2 10h-3v6h4v3h-10v-3h4v-6h-3z`, "#c9ccd2", 1.2, "#6b7079"); })()], [6.6, r.stol(2.6, 3.3, "n")], [7.4, r.stol(3.5, 3.3, "n")]]), { alt: "Rommet en fredag kveld: et bord med hvit duk, to tente lys, et beger og et flettet brød. Ute er det mørkt." }); },
  bonn: () => { const r = rom(56, 296, 150); return skrad(r.skall() + r.vindu() + r.dor() + [[1.7, 3.3], [2.62, 2.38], [3.54, 1.46]].map(([x, y], i) => r.teppe(x, y, .8, 1.25, 45, ["#8d3f3a", "#2f5d6b", "#6d5a2d"][i], { nisje: 1 })).join("") + r.sett([[5, r.folk(1.75, 3.25, { ...HVEM.a, r: "so", pose: "kne", klaer: "#4f6f7f" })], [5.01, r.folk(3.5, 1.5, { ...HVEM.b, r: "so", pose: "legg" })], [1.1, r.stabel(.6, .5, 6)]]), { alt: "Rommet med tre bønnetepper på skrå, i retning sørøst. En person sitter på knærne, en annen bøyer seg helt ned. Den tredje plassen er ledig." }); },
  // Møtet i kapittel 7
  mote: () => { const r = rom(56, 296, 150); return skrad(r.skall() + r.lyskjegle() + r.vindu() + r.dor() + r.slitt() + r.sett([[1.1, r.stabel(.6, .5, 6)], [4.2, r.stol(2.6, 1.6, "s") + F1(r, "teodor", 2.6, 1.6, { pose: "sitt", r: "s" })], [5.2, r.stol(3.6, 1.6, "s") + F1(r, "sumaya", 3.6, 1.6, { pose: "sitt", r: "s" })], [4.6, r.stol(1.7, 2.5, "o") + F1(r, "lidia", 1.7, 2.5, { pose: "sitt", r: "o" })], [5.6, r.bord(2.1, 2, 2.1, 1, .72, "#d2ab78") + r.flate([[2.5, 2.2, .78], [2.8, 2.2, .78], [2.8, 2.6, .78], [2.5, 2.6, .78]], "#fffdf8", 1, "#bbb") + r.flate([[3.3, 2.3, .78], [3.6, 2.25, .78], [3.65, 2.65, .78], [3.35, 2.7, .78]], "#fffdf8", 1, "#bbb")], [7.2, F1(r, "vetle", 4.75, 2.6, { pose: "staa", r: "v" })], [6.3, F1(r, "elias", 2.7, 3.5, { pose: "sitt", r: "n" }) + r.stol(2.7, 3.55, "n")], [7.1, F1(r, "bergljot", 3.6, 3.5, { pose: "sitt", r: "n" }) + r.stol(3.6, 3.55, "n")]]), { alt: "Gruppa samlet rundt et bord i Rom 114. Fem sitter, og én har reist seg." }); },
  natt: () => { const r = rom(56, 296, 150); return skrad(r.skall({ natt: 1, gulv: "#76817c" }) + r.vindu({ natt: 1 }) + r.dor({ apen: .75, gang: "#ffe9ac", f: "#6b4a34" }) + r.flate([[0, 3.5, .01], [0, 4.5, .01], [3.2, 5, .01], [3.2, 3, .01]], "#ffe9ac", 0, S, `opacity=".35"`) + r.sett([[1.1, r.stabel(.6, .5, 6)], [4.4, r.stol(3.3, 1.2, "n", "#8b6a48") + ""], [4.3, F1(r, "c", 3.3, 1.15, { pose: "sitt", r: "n" })]]), { alt: "Rommet om natta. Én person sitter på en stol og ser ut av vinduet mot stjernene. Det kommer lys inn fra gangen." }); },
  // Kapittel 2: tre pasienter bruker rommet på hver sin måte
  trePasienter: () => { const r = rom(56, 296, 150); return skrad(r.skall() + r.lyskjegle() + r.vindu() + r.dor() + r.slitt() + r.sett([[2.6, F1(r, "c", .75, 1.5, { r: "o", klaer: "#a7b7c4" })], [2.7, F1(r, "a", 1.4, 1.5, { r: "v", klaer: "#2b2b30", kjole: 1 })], ...[[2.7, 2.5, "s"], [3.35, 2.75, "s"], [2.3, 3.1, "o"], [3.75, 3.35, "v"], [2.75, 3.75, "n"], [3.45, 3.95, "n"]].map(([x, y, d], i) => [x + y, F1(r, ["b", "d", "a", "b", "c", "d"][i], x, y, { r: d, klaer: ["#a3684a", "#8a6f96", "#4b87a0", "#7f9468", "#c79a4a", "#3c6e71"][i] })]), [6.2, r.stol(5, 1.1, "n") + F1(r, "c", 5, 1.05, { pose: "sitt", r: "n", klaer: "#94404a" })]]), { alt: "Rom 114 med tre slags bruk på en gang: to som snakker lavt i hjørnet, seks som står i ring, og en som sitter alene ved vinduet." }); }
};
// De seks i gruppa, med navn
const gruppa = () => { const l = [["teodor", "Teodor", "fører referat"], ["sumaya", "Sumaya", "måler og tegner"], ["elias", "Elias", "spiller trommer"], ["lidia", "Lidia", "legger merke til ting"], ["vetle", "Vetle", "vil stemme over alt"], ["bergljot", "Bergljot", "drifter huset"]];
  return fig(660, 300, l.map(([id, n, t], i) => { const x = 55 + i * 110, r = rom(100, x, 214); return `<ellipse cx="${x}" cy="216" rx="34" ry="9" fill="${S}" opacity=".12"/>` + r.folk(0, 0, { ...HVEM[id], r: i % 2 ? "s" : "o" }) + TX(x, 250, n, { s: 18, v: 800 }) + (([a, b]) => TX(x, 270, a, { s: 14.5, v: 500, f: SVAK }) + (b ? TX(x, 288, b, { s: 14.5, v: 500, f: SVAK }) : ""))(t.length > 13 ? [t.slice(0, t.lastIndexOf(" ", 14)), t.slice(t.lastIndexOf(" ", 14) + 1)] : [t]); }).join(""), { maks: 640, alt: "Seks personer på rad: Teodor, Sumaya, Elias, Lidia, Vetle og driftslederen Bergljot." }); };
// Plantegning. x går mot høyre (sør), y nedover (vest). 66 punkter per meter
const plan = (o = {}) => { const k = 66, X = 150, Y = 62, x = m => X + m * k, y = m => Y + m * k, st = "#4a443c", stol = (a, b, v = 0) => `<g transform="translate(${rd(x(a))} ${rd(y(b))}) rotate(${v})">` + R(-14, -12, 28, 26, "#e9d8bd", 4, 1.6, "#8a6a42") + L("M-14 14H14", "#8a6a42", 4) + `</g>`;
  let u = R(X - 8, Y - 8, 6 * k + 16, 5 * k + 16, st) + R(X, Y, 6 * k, 5 * k, "#fffdf8") + R(X - 9, y(3.5), 10, k, "#fffdf8") + L(`M${X} ${y(3.5)}h${k}`, st, 3) + L(`M${X + k} ${y(3.5)}A${k} ${k} 0 0 1 ${X} ${y(4.5)}`, st, 1.4, `stroke-dasharray="4 4"`) + R(x(4.1), Y - 9, 1.4 * k, 10, "#d5e6ec", 0, 1.4, st);
  if (o.slitt) u += `<ellipse cx="${x(.95)}" cy="${y(4)}" rx="${.72 * k}" ry="${.62 * k}" fill="#efe3bb" stroke="${FA.oker}" stroke-width="2" stroke-dasharray="6 4"/>`;
  if (o.alter) u += R(x(1.05), y(.32), 1.5 * k, .62 * k, "#d8b48a", 3, 1.6, "#7a5330") + TX(x(1.8), y(.32) + 27, "alter", { s: 17, f: "#4a3018" });
  if (o.piano) u += R(x(.12), y(1.2), .55 * k, 1.45 * k, "#4c3a30", 3) + TX(x(.4), y(1.92), "piano", { s: 15, f: "#fff", r: -90 });
  if (o.stoler) u += [1.75, 2.55, 3.35, 4.15].map(b => [2.1, 2.8, 3.5, 4.2, 4.9].map(a => stol(a, b)).join("")).join("");
  if (o.dorstoler) u += [[.62, 3.75, -90], [1.12, 3.72, -90], [.62, 4.3, -90], [1.12, 4.33, -90]].map(a => stol(...a)).join("");
  if (o.retning) { const cx = x(o.retning[0] || 3), cy = y(o.retning[1] || 2.6); u += L(`M${cx - 80} ${cy + 80}L${cx + 72} ${cy - 72}`, FA.sjo, 5) + P(`M${cx + 88} ${cy - 88}l-9 28l-19 -19z`, FA.sjo) + TX(cx + 24, cy + 28, "sørøst", { s: 18, f: FA.sjo, a: "start" }); }
  if (o.tepper) u += o.tepper.map(([a, b]) => `<g transform="translate(${x(a)} ${y(b)}) rotate(45)">` + R(-.36 * k, -.6 * k, .72 * k, 1.2 * k, "#c98f7d", 2, 1.6, "#7d3a30") + L(`M${-.22 * k} ${.46 * k}V${-.2 * k}L0 ${-.44 * k}L${.22 * k} ${-.2 * k}V${.46 * k}`, "#fff", 2) + `</g>`).join("");
  u += TX(X - 74, y(2.4), "Gangen", { s: 18, f: SVAK, r: -90 }) + L(`M${X - 52} ${Y - 8}V${y(5) + 8}`, "#b9b2a4", 1.4, `stroke-dasharray="6 6"`);
  if (o.mal !== false) u += L(`M${X} ${y(5) + 26}H${x(6)}M${X} ${y(5) + 19}v14M${x(6)} ${y(5) + 19}v14M${x(6) + 26} ${Y}V${y(5)}M${x(6) + 19} ${Y}h14M${x(6) + 19} ${y(5)}h14`, INK, 1.6) + TX(x(3), y(5) + 48, "6,0 m", { s: 18 }) + TX(x(6) + 46, y(2.5), "5,0 m", { s: 18, r: 90 });
  u += `<g transform="translate(50 46)">` + C(0, 0, 25, "none", 1.6, "#8a8274") + P("M-21 0L8 -8L3 0L8 8Z", FA.rust) + `</g>` + TX(94, 53, "N", { s: 18, v: 800, f: FA.rust }).replace('x="94"', 'x="14"') + (o.ekstra ? o.ekstra(x, y, k) : "");
  return fig(640, 456, u, { maks: o.maks || 520, alt: o.alt || "Plantegning av Rom 114, 6,0 ganger 5,0 meter. Døra er i veggen mot gangen." }); };
// Åpen gjestebok: to sider med linjer [dato, tekst]
const bokside = (l, x, b) => { let y = 58, u = ""; for (const [d, t, f] of l) { const ord = t.split(" "), li = [""]; for (const o of ord) (li[li.length - 1] + " " + o).length > 31 ? li.push(o) : li[li.length - 1] = (li[li.length - 1] + " " + o).trim(); u += TX(x, y, d, { a: "start", s: 14, v: 600, f: "#8a7f6c" }); li.forEach((s, i) => { u += TX(x, y + 21 + i * 21, s, { a: "start", s: 18, v: 400, k: 1, h: SERIF, f: f || "#28406b" }); }); y += 36 + li.length * 21; } return [u, y]; };
const gjestebok = (a, b, alt) => { const [u, h1] = bokside(a, 44), [v, h2] = bokside(b, 352), h = Math.max(h1, h2, 200) + 12; return fig(640, h + 14, R(6, 12, 628, h - 2, "#7a4a30", 8) + P(`M16 22Q170 8 318 26V${h}Q170 ${h - 16} 16 ${h - 2}Z`, "#fbf5e4", 1.2, "#c9bc9c") + P(`M624 22Q470 8 322 26V${h}Q470 ${h - 16} 624 ${h - 2}Z`, "#fbf5e4", 1.2, "#c9bc9c") + L(`M320 26V${h}`, "#b7a884", 2) + u + v, { maks: 620, alt: alt || "En oppslått gjestebok med korte, håndskrevne linjer." }); };
const skilt = (l, o = {}) => fig(640, 176, l.map(([aar, t], i) => { const x = 10 + i * 212; return R(x, 12, 196, 104, ["#e6dcc6", "#dfe5e2", "#f4f1ea"][i], 8, 2, "#8a8274") + [[12, 24], [184, 24], [12, 104], [184, 104]].map(([a, b]) => C(x + a, b, 3, "#8a8274")).join("") + TX(x + 98, 60, "114", { s: 34, v: 800, f: S }) + TX(x + 98, 96, t, { s: 21, v: 600, f: S, ls: 1 }) + TX(x + 98, 148, aar, { s: 18, f: SVAK }); }).join(""), { maks: 600, alt: o.alt || "Tre dørskilt med nummer 114: " + l.map(x => `${x[0]} ${x[1]}`).join(", ") + "." });
// Vannrette stolper: [navn, verdi, farge, tekst]
const stolper = (l, o = {}) => { const m = o.maks || Math.max(...l.map(r => r[1])), v = o.venstre || 190, b = 640 - v - (o.hoyre || 92), h = o.rad || 38; return fig(640, l.length * h + 8 + (o.topp ? 28 : 0), (o.topp ? TX(v, 20, o.topp, { a: "start", s: 17, f: SVAK, v: 500 }) : "") + l.map(([n, x, f, t], i) => { const y = 6 + i * h + (o.topp ? 28 : 0), w = Math.max(2, b * x / m); return TX(v - 12, y + h / 2 + 2, n, { a: "end", s: 18 }) + R(v, y, w, h - 12, f || FA.brun, 3) + TX(v + w + 9, y + h / 2 + 2, t || String(x).replace(".", ","), { a: "start", s: 18, v: 800 }); }).join(""), { maks: o.bredde || 620, alt: o.alt || "Stolpediagram: " + l.map(r => `${r[0]} ${r[3] || r[1]}`).join(", ") + "." }); };
// Livssyn og religion som mengder
const mengder = () => fig(640, 260, `<ellipse cx="300" cy="130" rx="290" ry="120" fill="#e3ebdc" stroke="#7f9468" stroke-width="2.4"/><ellipse cx="196" cy="146" rx="164" ry="80" fill="#f2ddc4" stroke="${FA.brun}" stroke-width="2.4"/>` + TX(300, 42, "LIVSSYN", { s: 20, v: 800, ls: 1.5, f: "#46583a" }) + TX(196, 96, "religiøse livssyn", { s: 19, v: 800, f: "#6b3a20" }) + TL(196, 128, ["kristendom · islam · jødedom", "hinduisme · buddhisme", "sikhisme og mange flere"], { s: 17, v: 500, f: S, lh: 25 }) + TX(470, 96, "sekulære livssyn", { s: 19, v: 800, f: "#46583a" }) + TL(476, 128, ["humanisme", "andre livssyn", "uten religion"], { s: 17, v: 500, f: S, lh: 25 }), { maks: 600, alt: "En stor ring merket livssyn. Inni den ligger en mindre ring med religiøse livssyn, og ved siden av den de sekulære livssynene, som humanismen." });
// Verden som hundre mennesker
const hundre = () => { const g = [["kristne", 29, FA.brun], ["muslimer", 26, FA.sjo], ["uten tilhørighet", 24, "#b8b4aa"], ["hinduer", 15, FA.oker], ["buddhister", 4, FA.rust], ["alle andre", 2, FA.natt]], f = g.flatMap(x => Array(x[1]).fill(x[2])); return fig(640, 250, f.map((c, i) => C(24 + Math.floor(i / 5) * 31, 22 + i % 5 * 31, 11.5, c)).join("") + g.map(([n, a, c], i) => { const x = 14 + i % 3 * 212, y = 196 + Math.floor(i / 3) * 32; return R(x, y - 13, 16, 16, c, 3) + TX(x + 25, y + 1, `${a} ${n}`, { a: "start", s: 18 }); }).join(""), { maks: 600, alt: "Hundre prikker: 29 kristne, 26 muslimer, 24 uten tilhørighet, 15 hinduer, 4 buddhister og 2 for alle andre." }); };
// Delte stolper: hvor kristne og muslimer bor
const delt = (navn, l, y) => { let x = 0; const sum = l.reduce((a, b) => a + b[1], 0); return TX(4, y, navn, { a: "start", s: 19, v: 800 }) + l.map(([n, v, f, li]) => { const b = 632 * v / sum, u = R(4 + x, y + 12, b - 2, 44, f, 3) + TX(4 + x + b / 2, y + 41, `${v} %`, { s: 18, v: 800, f: li ? S : "#fff" }) + TL(4 + x + b / 2, y + 76, n.split("|"), { s: 15.5, v: 500, lh: 18 }); x += b; return u; }).join(""); };
const hvor = () => fig(640, 250, delt("Kristne", [["Afrika sør|for Sahara", 31, FA.brun], ["Latin-|Amerika", 24, "#a86a45"], ["Europa", 22, "#c08d69"], ["Nord-|Amerika", 10, "#d9b79a", 1], ["resten", 13, "#e8d9c8", 1]], 22) + delt("Muslimer", [["Asia og|Oseania", 59, FA.sjo], ["Midtøsten og|Nord-Afrika", 20, "#6d9799"], ["resten", 21, "#c7d8d8", 1]], 146), { maks: 620, alt: "Kristne: 31 prosent i Afrika sør for Sahara, 24 i Latin-Amerika, 22 i Europa, 10 i Nord-Amerika og 13 i resten av verden. Muslimer: 59 prosent i Asia og Oseania, 20 i Midtøsten og Nord-Afrika og 21 i resten av verden." });
return { ...SCENE, rom, HVEM, F1, skrad, FA, S, INK, SVAK, SERIF, P, L, C, R, TX, TL, rd, mork, lys, klipp, toning, fig, stolrader, gruppa, plan, gjestebok, skilt, stolper, mengder, hundre, hvor, delt };
}
const ORD = {
  "agnostiker": "En som mener at vi ikke vet, eller ikke kan vite, om det finnes en gud.",
  "andel": "Hvor stor del av noe, ofte i prosent. 15 av 60 er en andel på 25 prosent.",
  "antisemittisme": "Hat mot, eller fordommer om, jøder.",
  "ateist": "En som ikke tror at det finnes noen gud.",
  "avlat": "Et løfte fra den katolske kirken om mindre straff for synder. På 1500-tallet ble slike løfter solgt som brev, og det protesterte Luther mot.",
  "behov": "Det noen trenger. Et behov kan ofte dekkes på flere måter.",
  "beskrivende": "Som forteller hvordan noe er. Det motsatte av normativ.",
  "dialog": "En samtale der målet er å forstå den andre.",
  "diaspora": "At et folk lever spredt i mange land, utenfor det landet de regner som sitt opphav.",
  "dilemma": "Et valg der noe viktig går tapt uansett hva du velger.",
  "dyd": "En god egenskap som øves opp, for eksempel mot eller ærlighet.",
  "dydsetikk": "Tankegang i etikken som spør: Hva slags menneske vil jeg være?",
  "eksistensiell": "Som handler om det å være til, for eksempel frihet, mening og død.",
  "etikk": "Å tenke grundig over hva som er rett og galt, og begrunne det.",
  "falskt dilemma": "Å late som det bare finnes to muligheter når det finnes flere.",
  "frikirke": "En kirke som aldri har vært statens, for eksempel en pinsemenighet eller en metodistkirke.",
  "generalisering": "Å si noe om alle ut fra noen få.",
  "hadith": "Fortelling om noe Muhammed sa eller gjorde.",
  "hajj": "Pilegrimsferden til Mekka.",
  "halakha": "Jødisk lov og praksis: reglene for hvordan man lever etter budene.",
  "halal": "Tillatt etter islamske regler. Brukes ofte om mat.",
  "hanukka": "Jødisk lysfest om vinteren som varer i åtte dager.",
  "hijra": "Muhammeds reise fra Mekka til Medina i 622. Der begynner den islamske kalenderen.",
  "holocaust": "Nazistenes folkemord på rundt seks millioner jøder under andre verdenskrig.",
  "identitet": "Svaret på hvem du er, for deg selv og for andre.",
  "ikon": "Hellig bilde i ortodokse kirker.",
  "imam": "Leder av bønnen i en moské. I sjiaislam også en av de rette lederne etter Muhammed.",
  "inkarnasjonen": "Den kristne læren om at Gud ble menneske i Jesus.",
  "innenfra": "Å beskrive en religion slik den oppleves av dem som er med i den.",
  "jom kippur": "Den jødiske forsoningsdagen, med faste og bønn.",
  "kanon": "De tekstene som er med i en hellig bok.",
  "kompromiss": "En løsning der alle får noe, og ingen får alt.",
  "konsekvensetikk": "Tankegang i etikken som spør: Hva gir best resultat for alle som blir berørt?",
  "konventikkelplakaten": "Lov fra 1741 som forbød kristne møter uten at presten visste om det. Opphevet i 1842.",
  "kosher": "Tillatt etter jødiske regler. Brukes mest om mat.",
  "krav": "Det noen sier at de vil ha.",
  "livssyn": "Tanker om verden, mennesket og hva som er rett. Kan være religiøst eller ikke.",
  "livssynsnøytral": "Som ikke viser eller støtter noe livssyn.",
  "livssynsåpen": "Som gir plass til mange livssyn side om side.",
  "manipulere": "Å få noen til å handle før de har fått tenkt seg om, for eksempel med press eller falske bilder.",
  "Messias": "Betyr «den salvede». Kristne mener at det er Jesus. Mange jøder venter fortsatt på Messias.",
  "mitsva": "Et bud i jødedommen. Brukes også om en god gjerning.",
  "monoteisme": "Troen på én gud.",
  "moral": "Det du mener er rett og galt, og det du gjør.",
  "nasjonal minoritet": "En gruppe med lang historie i landet og særlig vern. I Norge er blant andre jøder, kvener og romer nasjonale minoriteter.",
  "nattverd": "Kristent måltid med brød og vin til minne om Jesu siste måltid.",
  "normativ": "Som sier hvordan noe bør være. Det motsatte av beskrivende.",
  "nærhetsetikk": "Tankegang i etikken som begynner med mennesket du har foran deg.",
  "oppstandelsen": "Den kristne troen på at Jesus sto opp fra de døde.",
  "pakt": "En avtale som binder begge parter. I jødedommen: mellom Gud og folket.",
  "personangrep": "Å gå på personen i stedet for saken.",
  "pesach": "Den jødiske påsken, til minne om utgangen fra Egypt.",
  "pliktetikk": "Tankegang i etikken som spør: Hvilken regel gjelder, og kunne alle ha fulgt den?",
  "polyteisme": "Troen på flere guder.",
  "primærkilde": "En kilde fra den tida eller hendelsen du undersøker.",
  "prioritering": "Å bestemme hva eller hvem som skal komme først.",
  "prosentpoeng": "Forskjellen mellom to prosenttall. Fra 80 til 60 prosent er 20 prosentpoeng.",
  "rabbiner": "Jødisk lærer og veileder som er utdannet i halakha.",
  "ramadan": "Den islamske fastemåneden.",
  "reformasjonen": "Delingen av kirken på 1500-tallet, da de protestantiske kirkene ble til.",
  "ritual": "En handling som gjøres på en bestemt måte og har en betydning.",
  "rosh hashana": "Det jødiske nyttåret, om høsten.",
  "sabbat": "Jødisk hviledag fra fredag kveld til lørdag kveld.",
  "sakrament": "Hellig handling i kirken, for eksempel dåp og nattverd.",
  "sekularisering": "At religion får mindre å si i samfunnet eller i folks liv.",
  "sekulær": "Ikke-religiøs.",
  "sekundærkilde": "En kilde som bygger på andre kilder.",
  "sharia": "«Veien»: det muslimer mener er Guds vilje med hvordan de skal leve. Må tolkes av mennesker.",
  "sjiamuslimer": "Den nest største retningen i islam. De mener at Ali og hans etterkommere skulle lede etter Muhammed.",
  "stråmann": "Å svare på noe den andre ikke har sagt.",
  "sufisme": "Retning i islam som legger vekt på nærhet til Gud, for eksempel gjennom musikk og gjentatt bønn.",
  "sunnimuslimer": "Den største retningen i islam. De legger vekt på Muhammeds eksempel og fellesskapets valg av ledere.",
  "synagoge": "Jødisk hus for bønn, lesing og møter.",
  "Talmud": "Stor samling jødiske diskusjoner om budene, ferdig for rundt 1500 år siden.",
  "Tanakh": "Den jødiske bibelen. Toraen er den første delen.",
  "toleranse": "Å godta at andre tenker og lever annerledes enn deg, også når du er uenig.",
  "treenigheten": "Den kristne læren om én Gud som er Far, Sønn og Hellig Ånd.",
  "utenfra": "Å beskrive en religion slik en forsker eller en annen som ikke er med, kan gjøre det.",
  "zakat": "Den pliktige gaven til fattige i islam.",
  "økumenikk": "Arbeid for at ulike kirker skal samarbeide og komme nærmere hverandre."
};
bok("krle-8", { navn: "KRLE 8", under: "Rom 114", fag: ["krle"], trinn: 8, sett: ["krle-10"], tegn: ["tro"], v: V, forside: () => V().naa(),
  om: `På Skarvik sykehus står et rom ingen vet hva de skal gjøre med. Det har vært kapell og heter nå Stillerom. Overlegen vil ha kontor, et firma vil selge møbler i tre jordfarger, og en pårørende gikk ut og ba i bilen i stedet.

Ungdomsrådet får saken: tretti kvadratmeter, 180 000 kroner og fem måneder på å lage et rom som passer for alle. I en eske finner de en gammel gjestebok. Igjen og igjen har folk skrevet om et lys som ingen på sykehuset husker.

Følg møtene fra januar til juni gjennom det du skal kunne i KRLE på 8. trinn: fagets redskaper, kristendommen, jødedommen og islam, religion i endring, etikk, uenighet og de store spørsmålene. Alle vedleggene ligger i boka, så du kan løse saken selv.

Med kilder, tall, dilemmaer og oppgaver på fem nivåer. Fasit og ordliste bakerst.`,
  bruk: `Boka følger en sak på et sykehus gjennom åtte møter. Hvert kapittel begynner med referatet, og hvert kapittel har noe i seg som gruppa trenger for å komme videre.

- **Dette er diktet opp:** Skarvik sykehus, ungdomsrådet, brevene, gjesteboka, tegningene, tallene fra sykehuset og alle som snakker i boka.
- **Dette er ekte:** religionene og livssynene, historien, lovene, filosofene og tallene med kilde og årstall. Tall som endrer seg, har år, så du kan finne nyere.
- **Alle snakker bare for seg selv.** Når Sumaya forteller hva hun gjør, vet du noe om Sumaya. Andre muslimer kan gjøre det annerledes.
- **Du trenger ikke si hva du tror.** Ingen oppgaver krever det. Spør en oppgave hva *du* mener, bestemmer du selv hvor mye du vil fortelle.
- **Følg med på vedleggene.** Sporene ligger der fra første kapittel. I kapittel 1 skriver du ned en teori. Ta vare på den.
- **Skriv i skrivebok.** Mange spørsmål har flere gode svar. Da gir fasiten et eksempel, og ditt svar kan være like godt eller bedre.
- **Noen sider er alvorlige.** Kapittel 3 handler blant annet om holocaust i Norge, kapittel 4 om et terrorangrep, og kapittel 8 om sorg og død. Trenger du noen å snakke med, er Alarmtelefonen for barn og unge på 116 111 og Mental Helse på 116 123 åpne hele døgnet.

De viktigste fagordene er forklart i ordlista bakerst.`,
  ord: ORD }, () => [
/* ============================== 1 FAGETS REDSKAPER ============================== */
{ navn: "Fagets redskaper", f: V().naa(),
  laer: ["å forklare hva som skiller en religion fra andre livssyn", "å beskrive en religion fra sju sider i stedet for én", "å lese tall om religion uten å bli lurt av dem", "å vurdere kilder som er laget innenfra og utenfra"],
  inn: [
    { les: "Referat, møte 1", av: "Rom 114, tirsdag 12. januar. Til stede: Teodor Lie (referent), Sumaya Warsame, Elias Haugland, Lidia Tesfay, Vetle Bråten og Bergljot Nes fra driftsavdelingen", tekst: `**Sak 1: Hva er saken?** Skarvik sykehus har et rom som ingen bruker. De voksne har vært uenige om det i to år. Nå har sykehuset gitt saken til ungdomsrådet, som ifølge brevet «representerer mangfoldet». Vetle spurte hvem av oss som var mangfoldet. Ingen meldte seg.

**Sak 2: Oppdraget.** Rommet skal kunne brukes av alle pasienter, pårørende og ansatte, uansett tro og livssyn. Vi har 180 000 kroner. Forslaget skal være ferdig 8. juni.

**Sak 3: Befaring.** Rommet er 6,0 ganger 5,0 meter. Her er tolv stoler, tre esker og en lukt av støv. På den ene veggen er malingen lysere i form av et kors. Der har det hengt et ekte et. Lidia så at gulvet er slitt helt lyst på ett sted. Det er ikke foran korset. Det er rett innenfor døra.

**Sak 4: Eventuelt.** I den ene esken lå en gjestebok. Den første linja er fra 1974. På nesten hver side står det noe om et lys. Ingen av oss vet hvilket lys det er. Bergljot sa at hun har jobbet her siden 1991 og aldri har sett noe lys i dette rommet, bortsett fra det i taket.` },
    { f: V().gruppa(), t: "Gruppa som skal lage forslaget. Alle seks snakker for seg selv, ikke for en hel religion eller et helt livssyn." },
    `Et rom for alle høres ut som en grei oppgave helt til noen spør hva «alle» tror på, hva de gjør, og hvem som har sagt det. De voksne på sykehuset hadde ikke manglet meninger. De hadde manglet redskaper.

    Faget har noen. Du trenger **ord** som er presise nok til at to personer mener det samme når de bruker dem. Du trenger **tall**, og du må vite hva tallene måler. Og du trenger **kilder** du kan stole på til akkurat det du skal bruke dem til. Resten av boka handler om religioner, livssyn og etikk. Redskapene i dette kapitlet følger med hele veien.`
  ],
  del: [
  { navn: "Hva er en religion?", ferd: ["kr8-religion"], inn: [
    `Vetle begynte med en liste. Øverst på tavla skrev han «Religioner som trenger plass», og under skrev han fem navn: kristendom, islam, jødedom, hinduisme, buddhisme. Så spurte Lidia om humanismen skulle stå der. Elias spurte om yoga. Teodor, som er på sykehuset oftere enn de andre, sa at han kjenner folk som hører på fotballkamp når de er redde. Lista ble visket ut etter elleve minutter.

    Problemet var ikke at de manglet kunnskap. De manglet et begrep, altså et ord med en klar grense rundt.

    ### Livssyn er det vide ordet
    Et **livssyn** er det et menneske tenker om verden, om hva et menneske er, og om hva som er rett og galt. Noen livssyn er religiøse. Andre er **sekulære**, som betyr at de ikke har med religion å gjøre. Humanismen er et sekulært livssyn: Den bygger på fornuft, erfaring og menneskeverd og regner ikke med noen gud.`,
    { f: V().mengder(), t: "Alle religioner er livssyn, men ikke alle livssyn er religioner. Fotball og hobbyer kan bety mye uten å være noen av delene." },
    `Dermed blir den første setningen i oppdraget mer presis enn den ser ut til. Rommet skal kunne brukes «uansett tro og livssyn». Den som ikke tror på noen gud, er ikke et unntak fra regelen. Hen er en del av den.`,
    { feil: "Mange tror at folk uten religion ikke har noe livssyn.", rett: "De fleste har tanker om hva som er viktig, hva som er rett, og hva døden er. Det er et livssyn, også når det ikke har noe navn og ingen forening. Derfor heter faget KRLE: kristendom, religion, livssyn og etikk." },
    `### To måter å trekke grensen på
    Men hva gjør et livssyn til en *religion*? Forskere har svart på to måter.

    Den ene ser på **innholdet**: En religion er tro på noe som er større enn mennesker, for eksempel én Gud, mange guder eller noe annet hellig. Den andre ser på **funksjonen**, altså hva religionen *gjør* for folk: Den gir mening, fellesskap og regler å leve etter. En slik kort forklaring på hva et ord skal bety, kalles en **definisjon**. Begge definisjonene treffer noe viktig, og begge bommer på noe.`,
    { tab: [["Definisjon", "Spør", "Treffer", "Bommer"], ["Innhold", "Hva tror de på?", "Religioner med en gud eller guder", "Kan stenge ute buddhister som ikke regner med noen skapergud"], ["Funksjon", "Hva gjør den for folk?", "Fellesskapet, trøsten og reglene", "Kan slippe inn et fotballag"]], t: "To definisjoner og hva de koster" },
    { eks: "Er supporterne til Skarvik Fotballklubb en religion? Prøv begge definisjonene.", los: ["**Funksjon først.** De synger de samme sangene hver kamp, har egne klær og farger, kjenner historiene om heltene og trøster hverandre når det går dårlig. Det gir fellesskap og mening. Her er det mye som ligner.", "**Så innhold.** Regner de med noe hellig, en gud eller en virkelighet bak den vi ser? Nei. De regner med en ny trener.", "**Konklusjon.** Etter funksjonsdefinisjonen er grensen uklar. Etter innholdsdefinisjonen er det ikke en religion. Det viser hvorfor du må si *hvilken* definisjon du bruker før du svarer."] },
    `### Sju sider i stedet for én
    Religionsforskeren Ninian Smart (1927–2001) mente at man lærer mer av å se på religioner fra flere sider på én gang enn av å lete etter den ene, perfekte definisjonen. Hver side kalte han en **dimensjon**, og han endte med sju.`,
    { f: F.bilde("krle8-dimensjoner", { navn: true, anim: false }), t: "Smarts sju dimensjoner. De fleste religioner har noe av alt, men de legger vekt på ulike ting." },
    `**Læren** er det tilhengerne holder for sant, ofte samlet i en trosbekjennelse. **Fortellingene** forklarer hvordan ting ble til, eller hva viktige personer gjorde. **Etikken** er idealene og reglene for livet. **Ritualene** er faste handlinger med en dypere mening, som bønn, dåp eller faste. **Opplevelsen** er det folk kjenner: fred, ærefrykt, håp, av og til frykt. **Fellesskapet** er menighetene, familiene og lederne. Og så er det **tingene og stedene**: bygninger, klær, bøker, trær, elver.

    For gruppa var dette nyttig med en gang. Hver dimensjon stiller sitt eget krav til et rom.`,
    { tab: [["Side", "Hva kan det kreve av Rom 114?"], ["Lære og fortelling", "Bøker, og en hylle der de står trygt"], ["Ritual", "Gulvplass, en retning, vann i nærheten"], ["Opplevelse", "Stillhet og et lys som ikke er lysrør"], ["Fellesskap", "Plass til flere enn én"], ["Etikk", "At den som sitter der, får være i fred"]], t: "Sumayas første notater" },
    { regel: "Skal du beskrive en religion eller en høytid, går du gjennom sidene: lære, fortelling, etikk, ritual, opplevelse, fellesskap, ting og steder. Spør til slutt: Hvilken side er *viktigst for dem det gjelder*? Det er ikke alltid læren.", navn: "Redskap 1: sju sider" },
    `### Noen ord om gud
    Det finnes egne ord for hva folk tenker om gud. **Monoteisme** er tro på én Gud (*mono* betyr én). **Polyteisme** er tro på flere guder (*poly* betyr mange). **Panteisme** er tanken om at Gud og naturen er det samme. En **ateist** tror ikke på noen gud. En **agnostiker** mener at man ikke kan vite det.

    Virkeligheten er mer rotete enn ordene. Mange hinduer ber til flere guder og mener samtidig at alle er sider av den samme virkeligheten. Hvilken boks er det? Når et menneske ikke passer i boksen, er det som regel boksen det er noe galt med.

    To andre ord må du også ha i orden. Et **ritual** er ikke bare en vane. Du pusser tennene hver kveld, men det *betyr* ingenting ut over rene tenner. Og en **myte** er i dette faget ikke noe som er feil. Det er en fortelling som forklarer noe viktig, for eksempel hvordan verden ble til. Ordet sier ingenting om fortellingen er sann eller usann.`,
    { tenk: "Teodor skrev «vet ikke» da gruppa fylte ut et skjema om livssyn. Vetle mente at det ikke var et svar. Hvilket fagord ligger nærmest, og hvorfor er det ikke sikkert at det passer?", svar: "Agnostiker ligger nærmest. Men en agnostiker mener at man *ikke kan vite* om det finnes en gud. Teodor kan mene noe annet: at han ikke har bestemt seg, eller at han ikke vil si det. «Vet ikke» er et svar." },
    `### Ingen snakker for alle
    To mennesker kan høre til den samme religionen og leve helt ulikt. Den ene ber hver dag, den andre bare når noen er syk. Derfor skriver vi «mange kristne» og «noen muslimer», og sjelden «alle». Legg også merke til hvem som er subjektet i setningen. «Islam sier at …» er en snarvei. Religioner snakker ikke. Det er mennesker som leser, tolker, ber, tviler og bestemmer, og de er ikke alltid enige.`,
    { visste: `Norske sykehus har mange navn på slike rom: kapell, stillerom, refleksjonsrom, bønnerom, livssynsrom. På Haukeland i Bergen heter to av dem «Stillerom», og de er alltid åpne for alle. Navnet er ikke bare et skilt. Det forteller hvem som er ventet.` }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordet *sekulær*? Skriv en setning der du bruker det.", svar: "Sekulær betyr at noe ikke har med religion å gjøre. For eksempel: Humanismen er et sekulært livssyn." },
    { grad: 3, sp: "Velg én av disse: julefeiring, begravelse eller 17. mai. Finn minst fire av de sju sidene i den.", svar: "For eksempel 17. mai: ritual (toget, flagget heises), fortelling (Eidsvoll 1814), fellesskap (skolen og familien), ting (flagg, bunad, sløyfer), opplevelse (glede og høytid). Læren mangler, og det er ingen gud med. Derfor er 17. mai ikke en religion, selv om mange av sidene er der." },
    { grad: 4, sp: "Elias sier: «Kristendom er å tro på Jesus.» Lidia sier: «For bestemor er det å tenne lys, faste og lage mat til dem som kommer.» Hvilke dimensjoner snakker de to om? Forklar hvorfor begge kan ha rett.", svar: "Elias snakker om læren. Lidia snakker om ritualer, fellesskap, etikk og ting. En religion har flere sider, og folk legger vekt på ulike av dem. De beskriver den samme religionen fra hver sin side." },
    { grad: 5, sp: "Lag din egen definisjon av *religion* på høyst to setninger. Prøv den på buddhismen, humanismen og fotballsupporterne. Hva slipper den inn, og hva stenger den ute?", svar: "For eksempel: «En religion er et fellesskap med lære, ritualer og en forestilling om noe hellig.» Den slipper inn buddhismen hvis «hellig» ikke må bety en gud, og stenger ute humanismen og fotballsupporterne. Men den stenger også ute en person som tror helt alene. Et godt svar viser at også din egen definisjon har en svakhet." }
  ] },

  { navn: "Hva tallene sier, og hva de ikke sier", ferd: ["kr8-utbredelse"], inn: [
    `Vetle liker rettferdighet, og han liker enda bedre rettferdighet med desimaler. Forslaget hans var at skapet i Rom 114 skulle deles etter størrelse. Hver religion og hvert livssyn fikk hylleplass etter hvor mange medlemmer de har i Norge.

    Sumaya regnet på det. Med en hylle på 2 meter fikk Den norske kirke 162 centimeter. Muslimene fikk 9,5 centimeter. De jødiske menighetene fikk 0,4 millimeter.

    «Det er plass til et ark», sa Sumaya. «Så lenge det ikke står noe på det.»

    Tallene var riktige. Likevel hadde de svart på et spørsmål ingen trengte svar på. Før du bruker et tall om religion, må du vite hva det måler, hvem som har telt, og om det passer til det du vil finne ut.

    ### Verden som hundre mennesker`,
    { f: V().hundre(), t: "Verden i 2020, tenkt som 100 mennesker. Tallene er avrundet. *Kilde: Pew Research Center, 2025.*" },
    `I 2020 var omtrent 29 av 100 mennesker kristne og 26 muslimer. 24 hadde ingen religiøs tilhørighet, 15 var hinduer og 4 buddhister. De to siste prikkene må deles av alle andre: sikher, bahá'íer, jøder, folk med lokale religioner og flere til. Jødene er rundt 15 millioner, eller 0,2 prosent av verdens folk. Jødedommen er altså en av de minste verdensreligionene, men den har hatt stor betydning for to av de største.

    Hvem har telt? Ingen har ringt på hos alle. Forskerne har satt sammen folketellinger, spørreundersøkelser og registre fra 201 land og områder. Resultatet er **anslag**, tall man har regnet seg fram til uten å vite helt sikkert. I noen land tør folk heller ikke svare ærlig.`,
    { feil: "Mange tror at «ingen religiøs tilhørighet» betyr at folk er ateister.", rett: "Det betyr bare at de ikke regner seg som en del av en religion. Noen er ateister. Andre tror på Gud eller noe større, men hører ikke til noe sted. Tallet måler tilhørighet, ikke tro." },
    `### Hvor bor de?
    Mange ser for seg en europeer når de tenker på en kristen og en araber når de tenker på en muslim. Begge bildene er gamle. Det bor flere kristne i Afrika sør for Sahara enn i Europa. Og bare omtrent en av fem muslimer bor i Midtøsten og Nord-Afrika. Landet med flest muslimer er Indonesia. *Araber* sier noe om språk og kultur. *Muslim* sier noe om religion.`,
    { f: V().hvor(), t: "Hvor kristne og muslimer bor, i prosent. *Kilde: Pew Research Center, tall for 2020.*" },
    { f: F.kart("asia", { farg: { IN: "oransje", NP: "oransje", ID: "gronn", PK: "gronn", BD: "gronn", TH: "gul", KH: "gul", LA: "gul", MM: "gul", LK: "gul", BT: "gul", MN: "gul" }, navn: ["IN", "ID", "PK", "TH", "MN"], alt: "Kart over Asia der noen land er farget" }), t: "Oransje: flertallet er hinduer. Gult: flertallet er buddhister. Grønt: tre av landene med flest muslimer." },
    `### Antall og andel
    *Antall* er hvor mange det er. *Andel* er hvor stor del av alle det er. De kan gå hver sin vei. Fra 2010 til 2020 ble det 122 millioner flere kristne i verden. Samtidig sank andelen, fordi folketallet vokste enda fortere. Overskriftene «Kristendommen vokser» og «Kristendommen krymper» kan stå over den samme tabellen.

    ### Norge
    Den norske kirke er størst, med 3,4 millioner medlemmer. Den var en gang nesten enerådende. Ved starten av 2026 var 800 697 mennesker medlemmer i andre tros- og livssynssamfunn, og omtrent en av fire var ikke medlem noe sted.`,
    { f: V().stolper([["andre kristne", 391292, "#83492a", "391 000"], ["islam", 201899, "#3c6e71", "202 000"], ["livssynssamfunn", 159275, "#8aa17a", "159 000"], ["buddhisme", 22802, "#d99a3a", "23 000"], ["hinduisme", 14903, "#b5533f", "15 000"], ["sikhisme", 4518, "#284b63", "4 500"], ["bahá'í", 1030, "#6c6f7f", "1 030"], ["jødedom", 770, "#6c6f7f", "770"]], { hoyre: 100 }), t: "Medlemmer i tros- og livssynssamfunn utenfor Den norske kirke 1. januar 2026. «Andre kristne» er blant annet katolikker, ortodokse og pinsevenner. *Kilde: SSB.*" },
    `Et **trossamfunn** er en organisasjon for folk med samme religion, og et **livssynssamfunn** er en organisasjon for folk med et sekulært livssyn. Human-Etisk Forbund er det største av dem i Norge.

    ### Medlem, tilhører, tror
    Nå kommer det viktigste. Hvor kristent er Norge? Det kommer helt an på hva du spør om.`,
    { f: V().stolper([["er medlem i Den norske kirke (2025)", 61, "#83492a", "61 %"], ["sier de tilhører en religion (2020)", 47, "#b5794f", "47 %"], ["svarer ja på om de tror på Gud (2020)", 30, "#d9a883", "30 %"]], { maks: 100, venstre: 346, hoyre: 60 }), t: "Tre spørsmål, tre svar. Det første gjelder hele befolkningen, de to andre voksne. *Kilder: SSB og Norsk Monitor.*" },
    `Noen er medlemmer fordi foreldrene meldte dem inn, og har aldri tenkt over det siden. Andre tror sterkt uten å stå i noe register. Noen går i kirken fordi de liker musikken. **Medlemskap**, **tro** og **praksis** (det folk faktisk gjør) er tre ulike ting, og ingen av dem kan brukes i stedet for de andre.

    For Rom 114 betyr det noe. En pasient som ikke er medlem noe sted, kan ha større bruk for rommet enn en som er det. Og et trossamfunn med 770 medlemmer trenger ikke mindre fordi det er lite. Det er tvert imot de små som ikke har et eget rom i nærheten.`,
    { eks: "I 1994 var 85 prosent av folket i Norge medlemmer i Den norske kirke. I 2025 var det 61 prosent. Hvor mye har andelen sunket, og hvorfor?", los: ["Vi trekker fra: $85-61=24$. Andelen har sunket med 24 **prosentpoeng**. Det er ordet for forskjellen mellom to prosenttall.", "Pass på: Det er ikke det samme som 24 prosent. 24 er omtrent 28 prosent av 85.", "Årsaker: Noen melder seg ut. Færre barn blir døpt, 52 prosent av dem som ble født i 2025. Mange som flytter til Norge, har en annen tro eller en annen kirke.", "Hva tallet *ikke* sier: om de som er igjen, tror mer eller mindre enn før."] },
    { regel: "**Hva** er telt: medlemmer, tro eller det folk gjør?\n\n**Hvem** har telt, og **når**?\n\nEr det et **antall** eller en **andel**, og av hva?\n\nSkriv alltid kilde og år ved siden av tallet.", navn: "Redskap 2: spør hva tallet måler" },
    { tenk: "Sykehuset har en gammel oversikt der det står at 80 prosent av pasientene er kristne. Den er regnet ut fra hvor mange av innbyggerne som var medlemmer i Den norske kirke i 2008. Nevn to grunner til at gruppa ikke bør bruke tallet.", svar: "Tallet er gammelt. Det måler medlemskap, ikke tro eller hva folk trenger. Det gjelder innbyggerne og ikke pasientene, som ofte er eldre enn gjennomsnittet. Og andre kristne enn Den norske kirke er ikke talt med." }
  ], oppg: [
    { grad: 2, sp: "Forklar forskjellen på *antall* og *andel* med klassen din som eksempel.", svar: "For eksempel: Det er 6 som spiller i korps i klassen (antall). Vi er 24, så andelen er en firedel, eller 25 prosent." },
    { grad: 3, sp: "Bruk stolpene over tros- og livssynssamfunn i Norge. Omtrent hvor mange ganger så mange medlemmer har de muslimske trossamfunnene som de buddhistiske?", svar: "Omtrent ni ganger så mange: 202 000 er nesten 9 · 23 000 = 207 000." },
    { grad: 4, sp: "En avis skriver: «Bare tre av ti nordmenn er kristne.» En annen skriver: «Seks av ti nordmenn er kristne.» Begge bruker ekte tall. Forklar hvordan det er mulig, og skriv en overskrift som er mer presis.", svar: "Den første bruker tro (30 prosent svarte ja på om de tror på Gud i 2020), den andre medlemskap i Den norske kirke (61 prosent i 2025). For eksempel: «Seks av ti er medlemmer i Den norske kirke, men færre sier at de tror på Gud.»" },
    { grad: 5, sp: "Vetle vil dele ut hylleplass etter medlemstall. Sumaya vil gi alle like mye. Lidia vil spørre hvem som trenger hva. Forklar hva hvert av forslagene regner som rettferdig, og velg ett. Begrunn.", svar: "Vetle: Rettferdig er i forhold til størrelse. Sumaya: Rettferdig er likt til alle. Lidia: Rettferdig er etter behov. Et godt svar sier hva som taler *mot* det forslaget du velger, for eksempel at behov er vanskeligst å måle, og at noen må avgjøre hvem som har rett." }
  ] },

  { navn: "Kildene: Hvem sier det, og hvordan vet de det?", ferd: ["kr8-kilder"], inn: [
    `Lidia var den første som leste gjesteboka fra begynnelsen til slutten. Det tok to timer. Boka har 412 linjer, skrevet av folk hun aldri kommer til å møte, og omtrent halvparten er signert.`,
    { f: V().gjestebok([["2.11.1974", "Det lyser ennå."], ["12.2.1976", "Kl. 02.15: lyser. Kl. 04.10: slukna. Takk."], ["30.5.1979", "Fin stillhet her. Gud, hjelp oss."]], [["24.12.1986", "To timer på en trestol. Lyset og jeg."], ["7.6.1996", "Jeg tror ikke på noe. Satt her likevel."], ["2.3.2003", "Lyste hele natta."]]), t: "Vedlegg 1: seks linjer fra gjesteboka i kapellet ved Skarvik sykehus." },
    `«Et alterlys», sa Elias. «Noen tente et lys på alteret og ba til det var brent ned.» Det var en rimelig tolkning. Den ble likevel hengende i lufta, for Bergljot hadde nettopp sagt at hun aldri hadde sett noe lys der. To kilder, to svar. Hva gjør man da?

    ### Rett fra stedet, eller via noen andre
    En **primærkilde** kommer rett fra personen, stedet eller tiden du undersøker: et brev, en bønn, en bygning, et intervju, en gjestebok. En **sekundærkilde** er laget av noen som har brukt andre kilder, for eksempel et leksikon eller denne boka. En primærkilde er ikke «bedre». Den er nærmere, og derfor må du gjøre mer av jobben selv. Gjesteboka forklarer ikke hva lyset var. De som skrev, tok for gitt at alle visste det.

    ### Innenfra og utenfra
    En kilde **innenfra** er laget av noen som selv er med i det de skriver om. En kilde **utenfra** er laget av noen som ser på, for eksempel en forsker eller en journalist. Sier en buddhist hvordan det er å meditere, er det innenfra. Skriver en religionsforsker om meditasjon i ti land, er det utenfra. Den første vet hvordan det kjennes. Den andre vet om det er vanlig. Du trenger begge.`,
    { tab: [["", "Innenfra", "Utenfra"], ["Gir deg", "mening, følelser, detaljer", "oversikt, sammenligning"], ["Kan mangle", "det som er selvsagt for dem selv", "hva det betyr for dem det gjelder"], ["Spør", "Gjelder det flere enn deg?", "Har du snakket med noen av dem?"]], t: "To blikk på det samme" },
    { feil: "Mange tror at en kilde utenfra er nøytral, og at en kilde innenfra er partisk og derfor ubrukelig.", rett: "Alle kilder er laget av noen med et formål. En forsker velger også hva hen spør om. Og en som forteller om sin egen tro, er den beste kilden som finnes til akkurat det." },
    `### Hvordan det skal være, og hvordan det er
    Dette skillet er det viktigste i hele kapitlet. En **normativ** kilde sier hvordan noe *bør* være. En **beskrivende** kilde sier hvordan noe *er*. En hellig tekst som sier at man skal be, er normativ. En undersøkelse av hvor mange som ber, er beskrivende. De to kan si helt ulike ting uten at noen av dem lyver.

    I eskene lå også en tegning. Arkitekten laget den i 1974, og der står alteret, pianoet og stolene akkurat der de skulle stå.`,
    { f: V().plan({ alter: 1, piano: 1, stoler: 1, slitt: 1, alt: "Plantegning av kapellet fra 1974 med alter, piano og tjue stoler i fire rader. Et slitt felt er tegnet inn rett innenfor døra." }), t: "Vedlegg 2: arkitektens tegning fra 1974. Sumaya har tegnet inn det slitte feltet på gulvet med gult." },
    `Tegningen er en normativ kilde. Den sier hvor folk skulle sitte. Gulvet er en beskrivende kilde. Det sier hvor de satt. Ingen har noen gang tegnet stoler rett innenfor døra, og likevel er det der linoleumen er slitt gjennom fargen.`,
    { regel: "**Hvem** har laget kilden? Innenfra eller utenfra?\n\n**Når** og hvor ble den laget?\n\n**Hvorfor?** Vil den lære bort, overbevise, selge eller trøste?\n\n**Hvem** er den laget for?\n\n**Hva mangler?** Hvem får ikke komme til orde?\n\nSpør til slutt: Sier kilden hvordan det *bør* være, eller hvordan det *er*?", navn: "Redskap 3: fem spørsmål til en kilde" },
    { eks: "Er gjesteboka en god kilde til hva folk brukte rommet til?", navn: "Redskap 3 i bruk", los: ["**Hvem?** Folk som satt der. Innenfra, og en primærkilde.", "**Når?** Fra 1974 til 2008, mens de var der eller rett etter. Det er bra. Ingen har pyntet på det tretti år senere.", "**Hvorfor?** Ikke for å overbevise noen. Mange skrev trolig for å ha noe å gjøre, eller for å si takk.", "**Hvem for?** De som kom etter, kanskje, eller Gud, eller ingen. Derfor forklarer de ikke hva de mener.", "**Hva mangler?** Alle som satt der uten å skrive. Alle som ikke gikk inn, fordi det sto «Kapell» på døra. Ansatte som hadde det travelt. Og 412 linjer på 34 år er bare rundt tolv i året.", "**Konklusjon:** Boka er god til å fortelle hva *noen* opplevde. Den kan ikke fortelle hvor mange som brukte rommet, eller hvem som lot være."] },
    `### Når kilden er hellig
    En hellig tekst kan leses på to måter. Den troende leser for å møte Gud eller finne veiledning. Historikeren spør når teksten ble til, hvem som skrev den, og hvem den var for. Mange mennesker gjør begge deler, gjerne på samme dag. De to lesemåtene svarer på ulike spørsmål, og den ene ødelegger ikke den andre.

    Ta Jesus som eksempel. Historikere flest regner med at han levde, og at han ble korsfestet i Jerusalem mens Pontius Pilatus styrte der. Det står i kristne tekster, og den romerske historikeren Tacitus, som ikke likte de kristne, skrev også om henrettelsen omkring år 116. At Jesus *sto opp fra de døde*, er et spørsmål om tro. Historiefaget kan verken bevise eller motbevise det.`,
    `### Maskinen som alltid svarer
    Vetle spurte en KI-tjeneste om lyset i gjesteboka. Svaret kom på fire sekunder. Det handlet om «Lukaslampen, en nordisk sykehusskikk fra 1400-tallet, der et lys brant til pasienten var frisk». Det var vakkert, det passet perfekt, og det fantes ingen andre spor av det noe sted. Vetle lette i to dager. Så strøk han hele avsnittet.

    En KI-tjeneste lager tekst som *ligner* på riktige svar. Den kan finne på sitater, bøker og skikker, og den høres like sikker ut når den tar feil. Bruk den gjerne til å få ideer til hvor du kan lete. Det den sier, må du finne igjen hos en kilde som et menneske står ansvarlig for. Finner du det ikke, kan du ikke bruke det.`,
    { snakk: "Finn et bilde av «religion» på nettet, i ei avis eller i en gammel skolebok. Hvem er med på bildet: menn eller kvinner, unge eller gamle, hverdag eller fest? Hvem mangler? Hvordan ville bildet sett ut hvis en på din alder hadde tatt det?", navn: "Hva mangler?" },
    { gjor: "Les de seks linjene fra gjesteboka en gang til, og se på tegningen. Skriv ned hva du tror «lyset» var, og hva du bygger det på. Legg lappen bakerst i boka. Du kan endre den når det kommer flere vedlegg, men ikke kast den første.", navn: "Din egen teori" }
  ], oppg: [
    { grad: 1, sp: "Er dette primærkilder eller sekundærkilder til hvordan folk feirer jul i Norge i dag? a) et intervju med naboen b) en artikkel i et leksikon c) bilder folk har tatt av sitt eget julebord", svar: "a) primærkilde b) sekundærkilde c) primærkilde" },
    { grad: 3, sp: "På skolen din finnes det både ordensregler og folk som bryter dem. Skriv én normativ og én beskrivende setning om det samme på skolen din.", svar: "For eksempel: «Mobilen skal ligge i skapet» (normativ). «I går så jeg sju mobiler i gangen» (beskrivende)." },
    { grad: 4, sp: "Bergljot sier at det aldri har vært noe lys i rommet. Gjesteboka sier at det lyste. Betyr det at en av dem lyver? Gi minst to andre forklaringer.", svar: "Nei. De kan mene ulike ting med «lys». Bergljot begynte i 1991 og jobber på dagtid, så hun kan ikke vite alt. Hun kan ha glemt noe, eller tatt for gitt hva spørsmålet gjaldt. Det kan også være et bilde, slik man sier at noen «er et lys». Godt svar uansett: Begge kildene kan være ærlige og likevel ikke passe sammen." },
    { grad: 5, sp: "Du skal finne ut om unge i Norge ber. Foreslå tre ulike kilder: én innenfra, én utenfra og én med tall. Skriv hva hver av dem kan svare på, og hva den ikke kan svare på.", svar: "For eksempel: Et intervju med en på 15 år (innenfra) kan fortelle hvordan og hvorfor, men ikke om det er vanlig. En forsker som har fulgt en ungdomsgruppe (utenfra), kan se mønstre, men bare der hen har vært. En spørreundersøkelse kan si hvor mange som svarer ja, men ikke hva de mener med «be»." }
  ] },

  { navn: "Test deg selv", inn: [
    `Før møtet i februar ba gruppa folk på sykehuset si hva de mente om rommet. Tre av svarene står her. Ingen av oppgavene sier hvilket redskap du skal bruke. Det må du finne ut selv.`,
    { les: "Vedlegg 3: tre svar", av: "Oppdiktede kilder. De er skrevet for denne boka", tekst: `**Svar A.** *Fra en overlege som har vært her i nitten år*

    Jeg har aldri sett noen inne i det rommet. Pasientene våre er moderne mennesker, og de fleste er ikke religiøse. Rommet bør bli kontor. Vi mangler elleve kontorer, og det kan jeg dokumentere.

    **Svar B.** *Fra en pårørende, uten navn*

    Da mannen min lå her, gikk jeg og lette etter et sted å be. Jeg fant døra, men det sto «Stillerom», og jeg visste ikke om det var lov å be høyt der. Så jeg satte meg i bilen. Jeg er kristen. Søsteren min er det ikke, og hun satt også i en bil.

    **Svar C.** *Fra en brosjyre fra et firma som selger møbler til slike rom*

    Alle mennesker har behov for ro. Undersøkelser viser at moderne stillerom gir fornøyde brukere. Vår serie «Stille» er livssynsnøytral, vaskbar og leveres i tre jordfarger. Religiøse symboler skaper konflikt og bør unngås.` },
    `Slike svar er vanlige i ekte saker også. De blander det folk har sett, det de tror, det de vil, og det de selger. Å skille disse fra hverandre er halve faget. Den andre halvparten er å gjøre det uten å bli frekk. Folk som svarer på en lapp på veggen, har tross alt brukt tid på deg.

    Legg merke til hvem som *ikke* har svart. Ingen barn. Ingen som ligger i en seng de ikke kommer ut av. Ingen av dem som vasker. Når en undersøkelse mangler noen, skal du ikke gjette hva de ville ha sagt. Du skal skrive at de mangler, og så finne en måte å spørre på.

    Gruppa delte svarene i tre bunker: «sett», «ment» og «ønsket». Overlegen har *sett* at rommet var tomt når hen gikk forbi, og det kan man stole på. At «de fleste ikke er religiøse», har hen derimot *ment*, og det kan sjekkes. At rommet bør bli kontor, er *ønsket*. Det er en verdi, og den kan ingen måle seg fram til. Prøv det samme med svar B og C før du går løs på oppgavene. Setningene i en kilde hører sjelden til i samme bunke, og de er ofte lettere å være uenig i når de er sortert. Da kan du si hva du er uenig i.

    Arbeid gjerne to og to: Én leser svarene slik avsenderen helst vil bli forstått, den andre leter etter det som ikke er sagt. Bytt etterpå. Til slutt sammenligner dere med kildene dere har brukt før i kapitlet: gjesteboka, tegningen fra 1974, medlemstallene og Bergljots hukommelse. Hvilken av dem ville dere ha stolt mest på hvis spørsmålet var hvor mange som trenger et slikt rom? Og hvilken hvis spørsmålet var hva det betyr for dem? Det er ikke sikkert at svaret er det samme, og det er nettopp poenget med å ha flere kilder.`,
    { f: V().skilt([["1974–2008", "KAPELL"], ["2008–", "STILLEROM"], ["fra juni", "?"]]), t: "Tre skilt på den samme døra. Det siste er ikke laget ennå." }
  ], oppg: [
    { grad: 1, sp: "Hvilke av de tre svarene er fra noen som har noe å tjene på det de sier? Hva vil hver av dem?", svar: "Tydeligst er C, som vil selge møbler. A vil ha kontorplass og har også en interesse. B vil bare fortelle, og kanskje at andre skal slippe det samme." },
    { grad: 2, sp: "Svar A sier: «Jeg har aldri sett noen inne i det rommet.» Er det bevis for at ingen trenger rommet? Forklar.", svar: "Nei. Det er en beskrivelse av hva én person har sett. Hen har kanskje ikke vært der om natta. Folk som trengte et rom, kan ha gått et annet sted, slik B gjorde." },
    { grad: 3, sp: "Svar C skriver at «undersøkelser viser». Hvilke to eller tre spørsmål vil du stille til den setningen?", svar: "Hvilke undersøkelser? Hvem har laget dem, og hvem betalte? Hvor mange ble spurt? Hva ble de sammenlignet med? Hva betyr «fornøyde brukere»?" },
    { grad: 3, sp: "Finn en setning i svarene som er normativ, og en som er beskrivende.", svar: "Normativ: «Rommet bør bli kontor» eller «Religiøse symboler … bør unngås». Beskrivende: «Vi mangler elleve kontorer» eller «jeg satte meg i bilen»." },
    { grad: 4, sp: "Overlegen skriver at de fleste pasientene «ikke er religiøse». Hvilke tall fra kapitlet kan brukes for og mot påstanden? Hva mangler vi uansett?", svar: "For: 30 prosent svarte i 2020 at de tror på Gud. Mot: 61 prosent er medlemmer i Den norske kirke, 47 prosent sa i 2020 at de tilhører en religion, og 80 prosent av gravferdene i 2025 var kirkelige. Uansett mangler vi tall for pasientene på dette sykehuset, og «religiøs» må defineres før noen kan telle." },
    { grad: 4, sp: "Søsteren i svar B er ikke kristen, men satt også i en bil. Hva forteller det om hva slags rom det er behov for? Bruk ordet *livssyn* i svaret.", svar: "For eksempel: Behovet for et sted å være når noen er syk, følger ikke religionen. Også folk med et sekulært livssyn trenger et sted. Et rom som bare er tenkt som bønnerom, vil gå glipp av dem." },
    { grad: 5, sp: "Skriv tre spørsmål gruppa kan stille til pasienter og pårørende. Spørsmålene skal ikke røpe hva gruppa håper å høre, og folk skal kunne svare uten å fortelle hva de tror på.", svar: "For eksempel: «Har du hatt bruk for et sted å være alene på sykehuset? Hvor gikk du?» «Hva måtte vært i rommet for at du skulle brukt det?» «Er det noe som ville fått deg til å snu i døra?» Spørsmålene er åpne, spør om det folk har gjort, og krever ikke at noen oppgir tro." },
    { grad: 5, sp: "Et rom kan kalles *livssynsnøytralt* (ingen symboler) eller *livssynsåpent* (plass til alles symboler). Begge ordene er blitt brukt om slike rom i Norge. Hva er forskjellen i praksis? Hvem kan føle seg utenfor i hvert av dem?", svar: "I et livssynsnøytralt rom er veggene tomme. Den som trenger et kors, en bønneretning eller en menora (en sjuarmet lysestake), finner ingenting. I et livssynsåpent rom kan alt finnes, men den som vil slippe religion, kan føle seg som gjest. Et godt svar ser at «tomt» heller ikke er helt nøytralt: Det er også et valg." }
  ] }
  ],
  sam: ["**Livssyn** er det vide ordet: hva du tenker om verden, mennesket og rett og galt. Alle religioner er livssyn, men noen livssyn er **sekulære**.", "En religion kan defineres etter **innhold** (hva de tror på) eller **funksjon** (hva den gjør for folk). Begge har svakheter.", "**Redskap 1:** Smarts sju dimensjoner er lære, fortelling, etikk, ritual, opplevelse, fellesskap, ting og steder.", "I 2020 var omtrent 29 prosent av verden kristne, 26 prosent muslimer, 24 prosent uten tilhørighet, 15 prosent hinduer og 4 prosent buddhister (Pew).", "**Redskap 2:** Spør hva tallet måler. Medlemskap, tro og praksis er tre ulike ting. *Antall* er hvor mange, *andel* er hvor stor del.", "**Redskap 3:** Hvem, når, hvorfor, for hvem, og hva mangler? Bruk kilder både **innenfra** og **utenfra**.", "En **normativ** kilde sier hvordan det bør være. En **beskrivende** sier hvordan det er. De svarer på ulike spørsmål."] }
]);
}
