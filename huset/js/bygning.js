// Selve huset: gulv, vegger, vinduer, dører, trapper, listverk og tak. Naboens halvdel bygges bare utenfra.
import {
  THREE, PI, GK, GH, GL, KNE, LOFTTAK, TANH, MONE, BF, M, boks, rboks, skraa, skraaX, prisme, grunnflate, ror, mo, kol, flate,
  dor, APNINGER, SKJUL, klemme, rnd,
} from './grunn.js';

const S = 'hoyre', V = 'venstre';

// ---------- Vegger med åpninger ----------
// hull: [{ a, b, y0, y1 }] langs veggens lengderetning.
export function vegg(o) {
  const langsX = (o.x1 - o.x0) >= (o.d1 - o.d0);
  const A0 = langsX ? o.x0 : o.d0, A1 = langsX ? o.x1 : o.d1;
  const hull = (o.hull || []).map(h => ({ a: Math.max(A0, h.a), b: Math.min(A1, h.b), y0: Math.max(o.y0, h.y0), y1: Math.min(o.y1, h.y1) }))
    .filter(h => h.b > h.a && h.y1 > h.y0).sort((p, q) => p.a - q.a);
  const biter = [];
  let a = A0;
  for (const h of hull) {
    if (h.a > a) biter.push([a, h.a, o.y0, o.y1]);
    if (h.y0 > o.y0) biter.push([h.a, h.b, o.y0, h.y0]);
    if (h.y1 < o.y1) biter.push([h.a, h.b, h.y1, o.y1]);
    a = Math.max(a, h.b);
  }
  if (a < A1) biter.push([a, A1, o.y0, o.y1]);
  for (const [p, q, y0, y1] of biter) {
    if (langsX) boks(p, q, y0, y1, o.d0, o.d1, o.m, o.kol !== false, o.kast !== false, true);
    else boks(o.x0, o.x1, y0, y1, p, q, o.m, o.kol !== false, o.kast !== false, true);
  }
}

// ---------- Vinduer ----------
// lang: veggens retning ('x' eller 'd'), c: midten av veggen, inn: +1/-1 = retningen inn i rommet langs normalen.
// o (dybde) måles fra innsiden av veggen og utover: 0 = innvendig flate, t = utvendig flate.
export function vindu({ lang, c, a0, a1, y0, y1, n = 1, inn = 1, t = 0.2, glass = 'klart', bareUte = false, sprosser = 0, karmInne = true, tre = false }) {
  const fi = c + inn * t / 2;
  const innSide = lang === 'x' ? (inn > 0 ? 'bak' : 'foran') : (inn > 0 ? 'hoyre' : 'venstre');
  const RM = tre ? { alle: M.ramme, [innSide]: M.furuBeis } : M.ramme;
  const LM = tre ? M.furuBeis : M.list;
  const B = (p, q, yy0, yy1, o0, o1, m, k = false, kast = true) => {
    const z0 = fi - inn * o0, z1 = fi - inn * o1;
    if (lang === 'x') boks(p, q, yy0, yy1, Math.min(z0, z1), Math.max(z0, z1), m, k, kast);
    else boks(Math.min(z0, z1), Math.max(z0, z1), yy0, yy1, p, q, m, k, kast);
  };
  const ut = bareUte ? t : 0;               // naboens vinduer sitter utenpå en tett vegg
  const k0 = bareUte ? t - 0.01 : 0.07, k1 = bareUte ? t + 0.04 : 0.17;
  const f = 0.045;
  // Karm (fast ramme) rundt hele åpningen
  B(a0, a0 + f, y0, y1, k0, k1, RM); B(a1 - f, a1, y0, y1, k0, k1, RM);
  B(a0, a1, y1 - f, y1, k0, k1, RM); B(a0, a1, y0, y0 + f, k0, k1, RM);
  // Rammer (sprosser mellom feltene) og glass
  const g0 = bareUte ? t + 0.012 : 0.115;
  for (let i = 0; i < n; i++) {
    const p = a0 + f + (a1 - a0 - 2 * f) * i / n, q = a0 + f + (a1 - a0 - 2 * f) * (i + 1) / n, s = 0.05;
    const r0 = bareUte ? t : 0.085, r1 = bareUte ? t + 0.03 : 0.145;
    B(p, p + s, y0 + f, y1 - f, r0, r1, RM); B(q - s, q, y0 + f, y1 - f, r0, r1, RM);
    B(p, q, y1 - f - s, y1 - f, r0, r1, RM); B(p, q, y0 + f, y0 + f + s, r0, r1, RM);
    const gp = p + s, gq = q - s, gy0 = y0 + f + s, gy1 = y1 - f - s;
    if (bareUte) B(gp, gq, gy0, gy1, g0 - 0.004, g0, M.glassMork, false, false);
    else if (glass === 'frost') B(gp, gq, gy0, gy1, g0 - 0.004, g0, M.glassFrost, true, false);
    else if (glass === 'halvfrost') {
      const m = gy0 + (gy1 - gy0) * 0.55;
      B(gp, gq, gy0, m, g0 - 0.004, g0, M.glassFrost, true, false); B(gp, gq, m, gy1, g0 - 0.004, g0, M.glass, true, false);
    } else B(gp, gq, gy0, gy1, g0 - 0.004, g0, M.glass, true, false);
    for (let k = 1; k <= sprosser; k++) { const yy = gy0 + (gy1 - gy0) * k / (sprosser + 1); B(gp, gq, yy - 0.012, yy + 0.012, g0 - 0.02, g0 + 0.01, RM); }
    // Vrider på innsiden (ikke på det første feltet i brede vinduer: det er fast)
    if (!bareUte && (n === 1 || i > 0 || (a1 - a0) < 1.8)) {
      const hx = i % 2 ? p + 0.025 : q - 0.025, hy = (y0 + y1) / 2;
      B(hx - 0.012, hx + 0.012, hy - 0.04, hy + 0.04, 0.07, 0.085, M.plastHvit);
      B(hx - 0.008, hx + 0.008, hy - 0.11, hy, 0.05, 0.065, M.plastHvit);
    }
  }
  if (!bareUte && karmInne) {
    // Vinduskarm (brett) og gerikt innvendig
    const g = 0.065;
    B(a0 - 0.05, a1 + 0.05, y0 - 0.028, y0, 0.08, -0.045, LM);
    B(a0 - 0.04, a1 + 0.04, y0 - 0.028 - 0.055, y0 - 0.028, 0, -0.012, LM, false, false);
    B(a0 - g, a0, y0, y1 + g, 0, -0.014, LM, false, false); B(a1, a1 + g, y0, y1 + g, 0, -0.014, LM, false, false);
    B(a0 - g, a1 + g, y1, y1 + g, 0, -0.014, LM, false, false);
    // Smyg (lysning) mellom karm og vegg
    B(a0 - 0.002, a0, y0, y1, 0, 0.07, LM, false, false); B(a1, a1 + 0.002, y0, y1, 0, 0.07, LM, false, false);
    B(a0, a1, y1, y1 + 0.002, 0, 0.07, LM, false, false);
  }
  // Utvendig belistning, vannbrett over og beslag under
  const u = 0.1;
  B(a0 - u, a0, y0 - 0.02, y1 + u, t + ut * 0, t + 0.025, M.ramme); B(a1, a1 + u, y0 - 0.02, y1 + u, t, t + 0.025, M.ramme);
  B(a0 - u, a1 + u, y1, y1 + u, t, t + 0.025, M.ramme);
  B(a0 - u - 0.01, a1 + u + 0.01, y1 + u, y1 + u + 0.022, t, t + 0.06, M.ramme);
  B(a0 - u - 0.01, a1 + u + 0.01, y1 + u + 0.022, y1 + u + 0.028, t, t + 0.065, M.takrenne);
  B(a0 - 0.02, a1 + 0.02, y0 - 0.035, y0, bareUte ? t : 0.16, t + 0.06, M.takrenne);
}

// Karm (listverk) rundt en døråpning på begge sider av veggen, med foring i åpningen og terskel.
export function karm(lang, c, t, a0, a1, y0, y1, terskel = true) {
  const b = 0.07, s = 0.014;
  for (const side of [-1, 1]) {
    const q0 = c + side * (t / 2), q1 = q0 + side * s;
    const Bx = (p, q, yy0, yy1) => lang === 'x' ? boks(p, q, yy0, yy1, Math.min(q0, q1), Math.max(q0, q1), M.list, false, false)
      : boks(Math.min(q0, q1), Math.max(q0, q1), yy0, yy1, p, q, M.list, false, false);
    Bx(a0 - b, a0, y0, y1 + b); Bx(a1, a1 + b, y0, y1 + b); Bx(a0 - b, a1 + b, y1, y1 + b);
  }
  const F = (p, q, yy0, yy1, m = M.list) => lang === 'x' ? boks(p, q, yy0, yy1, c - t / 2, c + t / 2, m, false, false) : boks(c - t / 2, c + t / 2, yy0, yy1, p, q, m, false, false);
  F(a0, a0 + 0.015, y0, y1); F(a1 - 0.015, a1, y0, y1); F(a0, a1, y1 - 0.015, y1);
  if (terskel) F(a0 + 0.015, a1 - 0.015, y0, y0 + 0.012, M.eik);
}
export function apning(lang, c, a0, a1, y0) { APNINGER.push({ lang, c, a0, a1, y0 }); }

// ---------- Listverk ----------
// Gulvlister (og eventuelt taklister) rundt et rom, avbrutt ved åpningene i veggene.
function langs(lang, c, a0, a1, y, inn, h, dyp, m, avbryt) {
  let biter = [[a0, a1]];
  if (avbryt) for (const o of APNINGER) {
    if (o.lang !== lang || Math.abs(o.c - c) > 0.16 || Math.abs(o.y0 - y) > 0.35) continue;
    const p = o.a0 - 0.07, q = o.a1 + 0.07;
    biter = biter.flatMap(([s, e]) => (q <= s || p >= e) ? [[s, e]] : [[s, p], [q, e]].filter(([u, v]) => v - u > 0.02));
  }
  for (const [s, e] of biter) {
    if (lang === 'x') boks(s, e, y, y + h, Math.min(c, c + inn * dyp), Math.max(c, c + inn * dyp), m, false, false);
    else boks(Math.min(c, c + inn * dyp), Math.max(c, c + inn * dyp), y, y + h, s, e, m, false, false);
  }
}
export function lister(x0, x1, d0, d1, y, { hopp = [], tak = null, m = M.list } = {}) {
  const sider = { foran: ['x', d0, x0, x1, 1], bak: ['x', d1, x0, x1, -1], venstre: ['d', x0, d0, d1, 1], hoyre: ['d', x1, d0, d1, -1] };
  for (const [navn, [lang, c, a, b, inn]] of Object.entries(sider)) {
    if (hopp.includes(navn)) continue;
    langs(lang, c, a, b, y, inn, 0.075, 0.013, m, true);
    langs(lang, c, a, b, y + 0.075, inn, 0.006, 0.016, m, true);
    if (tak !== null) { langs(lang, c, a, b, tak - 0.04, inn, 0.04, 0.012, m, false); langs(lang, c, a, b, tak - 0.012, inn, 0.012, 0.03, m, false); }
  }
}

// ---------- Trapper ----------
// Fra A (dA, hA) til B (dB, hB) i n trinn. Gangflaten er en jevn rampe, trinnene er pynt.
export function trapp({ x0, x1, dA, hA, dB, hB, n, tM = M.list, oM = M.list, massiv = false, bunn = null, kolTrinn = false, opptrinn = true, neser = true }) {
  const dd = (dB - dA) / n, dh = (hB - hA) / n;
  for (let i = 0; i < n; i++) {
    const top = hA + (i + 1) * dh;
    if (dh < 0 && i === n - 1) break;
    const p = dA + i * dd, q = dA + (i + 1) * dd, lo = Math.min(p, q), hi = Math.max(p, q);
    if (massiv) boks(x0, x1, bunn ?? Math.min(hA, hB), top, lo, hi, tM, kolTrinn);
    else {
      // Trinn med nese som stikker litt ut over opptrinnet
      const nese = neser ? 0.025 * Math.sign(dd) * (dh > 0 ? -1 : 1) : 0;
      const e0 = dh > 0 ? p : q;
      boks(x0, x1, top - 0.04, top, Math.min(lo, e0 + nese), Math.max(hi, e0 + nese), tM, false);
      if (opptrinn) boks(x0, x1, top - Math.abs(dh), top - 0.04, Math.min(e0, e0 + 0.018 * Math.sign(dd)), Math.max(e0, e0 + 0.018 * Math.sign(dd)), oM, false);
    }
  }
  const lav = Math.min(hA, hB), hoy = Math.max(hA, hB);
  flate(x0, x1, Math.min(dA, dB), Math.max(dA, dB), (x, d) => klemme(hA + (d - dA) / (dB - dA) * (hB - hA) + dh / 2, lav, hoy));
}

// ---------- Stikkontakter og brytere ----------
export function stikk(lang, c, a, y, inn, dobbel = true) {
  const o = lang === 'x' ? mo(a, y, c, inn > 0 ? 180 : 0) : mo(c, y, a, inn > 0 ? 90 : 270);
  const w = dobbel ? 0.075 : 0.042;
  o.r(-0.042, 0.042 + (dobbel ? 0.08 : 0), -0.042, 0.042, -0.013, 0, M.plastHvit, 0.006);
  for (const dx of dobbel ? [0, 0.08] : [0]) { o.s(0.018, 0.018, 0.004, dx, -0.0, 0.002, M.plastHvit, 14); o.b(dx - 0.009, dx - 0.005, -0.003, 0.003, -0.018, -0.013, M.svart); o.b(dx + 0.005, dx + 0.009, -0.003, 0.003, -0.018, -0.013, M.svart); }
  return w;
}

// =====================================================================
//  HUSET
// =====================================================================
// Vår halvdel: venstre sett fra veien. Planen er speilet av naboens, med rom og flater etter bildene.
// Hovedetasjen: kjøkken mot veien (mot skilleveggen), entré med tretrapp langs gavlen, stue mot hagen med peis i hjørnet.
// Loftet: bad og soverom mot veien, to soverom mot hagen, gang i midten. Kjelleren: vaskerom, gang med trapp og stor bod.
export const T0 = 0.7;   // der hovedtrappa starter (avstand fra ytterveggen mot veien)
// Hovedtrappa: rett løp langs gavlen til DV, så tre svingtrinn som dreier 90° mot gangen på loftet.
export const RT = GL / 12, DV = 2.48;
export const LOFT = {
  bad: [0, 2.4, 0, 2.35], badGang: [0, 0.75, 2.35, 3.45], sov3: [2.5, 4.4, 0, 2.35], gang: [0.85, 4.45, 2.45, 3.45],
  sov1: [0, 3.05, 3.55, 7.5], sov2: [3.15, 5.4, 3.55, 7.5],
};
export function byggHuset() {
  // ----- Gulv (toppen er gulvet, undersiden er taket i etasjen under) -----
  const gulv = (x0, x1, d0, d1, y, mTopp, mBunn, gaa = true) => {
    boks(x0, x1, y - 0.2, y, d0, d1, { alle: M.hvit, topp: mTopp, bunn: mBunn }, false);
    SKJUL.push({ x0, x1, d0, d1, y0: y - 0.2, y1: y });
    if (gaa) flate(x0, x1, d0, d1, y);
  };
  // Kjeller: betong overalt
  gulv(0, 3.0, 0, 3.7, GK, M.betongGulv, M.betong);
  gulv(3.0, 5.4, 0, 3.7, GK, M.betongGulv, M.betong);
  gulv(0, 5.4, 3.7, 7.5, GK, M.betongGulv, M.betong);
  // Hovedetasjen (hull for kjellertrappa under hovedtrappa). Undersiden er taket i kjelleren.
  gulv(0, 2.95, 0, 3.7, GH, M.parkett, M.malt);
  gulv(2.95, 4.5, 0, 3.7, GH, M.parkett, M.himling);
  gulv(4.5, 5.4, 0, 0.9, GH, M.parkett, M.himling);   // reposet foran trappa
  gulv(4.5, 5.4, 2.9, 3.7, GH, M.parkett, M.himling);
  gulv(0, 5.4, 3.7, 7.5, GH, M.parkett, M.fiber);
  boks(2.85, 4.45, 0, 0.007, 0, 1.25, M.entreFlis, false);  // fliser innenfor ytterdøra
  // Loftet (hull for trappa). Undersiden er taket i hovedetasjen: furu i kjøkkenet, hvitt panel ellers.
  gulv(0, 2.8, 0, 3.5, GL, M.badGulvBla, M.furu);
  boks(0, 2.45, GL - 0.001, GL + 0.0005, 0, 2.4, M.badGulvBla, false, false);
  gulv(2.8, 4.45, 0, 3.5, GL, M.laminat, M.himling);
  boks(0.8, 2.8, GL - 0.002, GL + 0.002, 2.4, 3.5, M.laminat, false, false);
  boks(2.45, 2.8, GL - 0.002, GL + 0.002, 0, 2.4, M.laminat, false, false);
  gulv(4.45, 5.4, 0, 1.0, GL, M.laminat, M.himling, false);
  gulv(0, 5.4, 3.5, 7.5, GL, M.laminat, M.himlingX);
  // Himling på loftet: flatt i midten, skrått ned mot kneveggene foran og bak. Furu over badet og soverom 2.
  const himling = (x0, x1, m) => {
    boks(x0, x1, LOFTTAK, LOFTTAK + 0.05, 0.85, 3.5, m.f, false);
    boks(x0, x1, LOFTTAK, LOFTTAK + 0.05, 3.5, 6.65, m.b, false);
    skraa(x0, x1, 0, KNE, 0.85, LOFTTAK, 0.04, m.f);
    skraa(x0, x1, 6.65, LOFTTAK, 7.5, KNE, 0.04, m.b);
  };
  himling(0, 2.45, { f: M.furu, b: M.tak }); himling(2.45, 3.1, { f: M.tak, b: M.tak }); himling(3.1, 5.4, { f: M.tak, b: M.furu });
  for (const d of [0.85, 6.65]) boks(0, 5.4, LOFTTAK - 0.03, LOFTTAK, d - 0.02, d + 0.02, M.list, false, false);

  // ----- Yttervegger -----
  const ute = M.kledning;
  const front = [
    { a: 1.5, b: 2.3, y0: -1.0, y1: -0.55, n: 1 },                       // vaskerommet
    { a: 0.85, b: 2.0, y0: 0.95, y1: 2.05, n: 2, tre: true },             // kjøkkenvindu
    { a: 2.95, b: 3.75, y0: 0, y1: 2.05 },                                // ytterdør
    { a: 0.75, b: 1.4, y0: 3.55, y1: 4.15, n: 1, glass: 'halvfrost' },    // badet
    { a: 2.7, b: 3.95, y0: 3.55, y1: 4.15, n: 2 },                        // kontoret
  ];
  const bak = [
    { a: 1.15, b: 2.5, y0: 0.85, y1: 2.05, n: 2, sprosser: 1 },           // stua
    { a: 2.6, b: 3.95, y0: 0.85, y1: 2.05, n: 2, sprosser: 1 },
    { a: 4.3, b: 5.15, y0: 0, y1: 2.05 },                                 // terrassedør
    { a: 0.4, b: 1.4, y0: 3.2, y1: 4.15, n: 2 },                          // soverom 1
    { a: 1.6, b: 2.6, y0: 3.2, y1: 4.15, n: 2 },
    { a: 3.6, b: 4.4, y0: 3.2, y1: 4.15, n: 2 },                          // soverom 2
  ];
  const gavl = [
    { a: 0.8, b: 1.5, y0: -1.0, y1: -0.55, n: 1 },                        // kjellergangen
    { a: 5.3, b: 6.0, y0: -1.0, y1: -0.55, n: 1 },                        // boden
    { a: 1.3, b: 2.1, y0: 3.25, y1: 4.2, n: 2 },                          // trappa
    { a: 4.3, b: 5.1, y0: 3.3, y1: 4.25, n: 2, tre: true },               // soverom 2
  ];
  const SOKKEL = -0.55;
  const band = [[-2.45, SOKKEL, M.mur], [SOKKEL, -0.2, ute], [-0.2, 2.4, ute], [2.4, KNE, ute]];
  // Innsiden har ulik flate per rom
  const frontInne = [[-2.45, -0.2, [[-0.1, 3.0, M.malt], [3.0, 5.4, M.panel]]], [-0.2, 2.4, [[-0.1, 2.8, M.hvit], [2.8, 5.4, M.panel]]], [2.4, KNE, [[-0.1, 2.45, M.badHvit], [2.45, 4.4, M.kremPanel], [4.4, 5.4, M.panel]]]];
  const bakInne = [[-2.45, -0.2, [[-0.1, 5.4, M.brunPanel]]], [-0.2, 2.4, [[-0.1, 5.4, M.graVegg]]], [2.4, KNE, [[-0.1, 3.1, M.kremVegg], [3.1, 5.4, M.gulVegg]]]];
  const gavlInne = [[-2.45, -0.2, [[-0.2, 3.7, M.panel], [3.7, 7.7, M.brunPanel]]], [-0.2, 2.4, [[-0.2, 3.5, M.panel], [3.5, 7.7, M.graVegg]]], [2.4, KNE, [[-0.2, 3.5, M.panel], [3.5, 7.7, M.gulVegg]]]];
  const ytre = (y0, y1) => band.filter(([a, b]) => b > y0 && a < y1).map(([a, b, m]) => [Math.max(a, y0), Math.min(b, y1), m]);
  for (const [Y0, Y1, deler] of frontInne) for (const [x0, x1, inne] of deler) for (const [y0, y1, m] of ytre(Y0, Y1))
    vegg({ x0, x1, d0: -0.2, d1: 0, y0, y1, hull: front, m: { alle: M.hvit, foran: m, bak: inne } });
  for (const [Y0, Y1, deler] of bakInne) for (const [x0, x1, inne] of deler) for (const [y0, y1, m] of ytre(Y0, Y1))
    vegg({ x0, x1, d0: 7.5, d1: 7.7, y0, y1, hull: bak, m: { alle: M.hvit, bak: m, foran: inne } });
  for (const [Y0, Y1, deler] of gavlInne) for (const [d0, d1, inne] of deler) for (const [y0, y1, m] of ytre(Y0, Y1))
    vegg({ x0: 5.4, x1: 5.6, d0, d1, y0, y1, hull: gavl, m: { alle: M.hvit, [S]: m, [V]: inne } });
  boks(5.38, 5.4, KNE, LOFTTAK, 0, 3.5, M.panel, false); boks(5.38, 5.4, KNE, LOFTTAK, 3.5, 7.5, M.gulVegg, false);
  for (const h of front) h.n !== undefined && vindu({ lang: 'x', c: -0.1, a0: h.a, a1: h.b, y0: h.y0, y1: h.y1, n: h.n, inn: 1, glass: h.glass, tre: h.tre });
  for (const h of bak) h.n !== undefined && vindu({ lang: 'x', c: 7.6, a0: h.a, a1: h.b, y0: h.y0, y1: h.y1, n: h.n, inn: -1, sprosser: h.sprosser || 0 });
  for (const h of gavl) vindu({ lang: 'd', c: 5.5, a0: h.a, a1: h.b, y0: h.y0, y1: h.y1, n: h.n, inn: -1, tre: h.tre });
  // Lyssjakter for boden mot hagen (terrenget ligger høyere bak)
  // Utvendig: vannbrett over grunnmuren og hjørnekasser
  boks(-0.1, 5.68, SOKKEL - 0.02, SOKKEL + 0.02, -0.28, -0.2, M.ramme, false); boks(-0.1, 5.68, SOKKEL - 0.02, SOKKEL + 0.02, 7.7, 7.78, M.ramme, false);
  boks(5.6, 5.68, SOKKEL - 0.02, SOKKEL + 0.02, -0.28, 7.78, M.ramme, false);
  for (const [d0, d1] of [[-0.23, -0.2], [7.7, 7.73]]) boks(5.48, 5.63, SOKKEL + 0.02, KNE - 0.05, d0, d1, M.ramme, false);
  for (const [d0, d1] of [[-0.23, -0.08], [7.58, 7.73]]) boks(5.6, 5.63, SOKKEL + 0.02, KNE - 0.05, d0, d1, M.ramme, false);
  // Gavltrekant med lufteluke
  prisme([[-0.2, KNE], [7.7, KNE], [3.75, MONE]], 5.4, 5.6, ute);
  boks(5.6, 5.625, MONE - 1.35, MONE - 0.85, 3.55, 3.95, M.glassMork, false); boks(5.6, 5.64, MONE - 1.39, MONE - 0.81, 3.51, 3.99, M.ramme, false);
  // Skilleveggen mot naboen (innsiden har ulik flate per rom)
  const skille = [
    [-2.45, -0.2, 0, 3.7, M.malt], [-2.45, -0.2, 3.7, 7.5, M.brunPanel],
    [-0.2, 2.4, 0, 3.5, M.hvit], [-0.2, 2.4, 3.5, 7.5, M.blaVegg],
    [2.4, LOFTTAK, 0, 3.45, M.badHvit], [2.4, LOFTTAK, 3.45, 3.5, M.hvit], [2.4, LOFTTAK, 3.5, 7.5, M.kremVegg],
  ];
  for (const [y0, y1, d0, d1, m] of skille) { boks(-0.2, 0, y0, y1, d0, d1, { alle: M.hvit, [S]: m }, true, true, true); }
  // Pipa langs skilleveggen, gjennom alle etasjene og opp av taket
  boks(0, 0.32, GK, GH, 3.55, 4.1, { alle: M.malt, foran: M.malt });
  boks(0, 0.32, GL, LOFTTAK, 3.55, 4.1, { alle: M.kremVegg, foran: M.hvit });
  boks(-0.32, 0.32, LOFTTAK, MONE + 0.85, 3.5, 4.15, M.pipe);
  boks(-0.36, 0.36, MONE + 0.85, MONE + 0.92, 3.46, 4.19, M.pipeBeslag, false);
  const ph = mo(0, MONE + 0.92, 3.825); ph.s(0.11, 0.11, 0.18, 0, 0, 0, M.pipeBeslag, 16); ph.l([[0, 0.34], [0.26, 0.22], [0.22, 0.2], [0, 0.3]], 0, 0, 0, M.pipeBeslag, 20);

  // ----- Innervegger -----
  const P = M.panel, H = M.hvit;
  // Kjeller: vaskerom mot veien, gang med trapp mot gavlen, bod mot hagen
  vegg({ x0: 0, x1: 5.4, d0: 3.65, d1: 3.75, y0: GK, y1: -0.2, hull: [{ a: 3.6, b: 4.35, y0: GK, y1: GK + 1.95 }], m: { alle: P, foran: P, bak: M.brunPanel } });
  vegg({ x0: 2.95, x1: 3.05, d0: 0, d1: 3.65, y0: GK, y1: -0.2, hull: [{ a: 1.6, b: 2.4, y0: GK, y1: GK + 1.95 }], m: { alle: P, [V]: M.malt, [S]: P } });
  karm('x', 3.7, 0.1, 3.6, 4.35, GK, GK + 1.95); karm('d', 3.0, 0.1, 1.6, 2.4, GK, GK + 1.95);
  // Hovedetasjen: veggen mellom kjøkken/entré og stua, med stuedøra fra entreen
  vegg({ x0: 0.32, x1: 2.8, d0: 3.45, d1: 3.55, y0: 0, y1: 2.4, m: { alle: H, foran: H, bak: M.blaVegg } });
  vegg({ x0: 2.8, x1: 5.4, d0: 3.45, d1: 3.55, y0: 0, y1: 2.4, hull: [{ a: 3.4, b: 4.3, y0: 0, y1: 2.05 }], m: { alle: H, foran: P, bak: M.graVegg } });
  karm('x', 3.5, 0.1, 3.4, 4.3, 0, 2.05);
  // Døråpning mellom kjøkkenet og entreen (karm i tre, uten dør)
  vegg({ x0: 2.75, x1: 2.85, d0: 0, d1: 3.45, y0: 0, y1: 2.4, hull: [{ a: 1.95, b: 2.75, y0: 0, y1: 2.05 }], m: { alle: H, [V]: H, [S]: P } });
  {
    const B = (d0, d1, y0, y1, x0 = 2.73, x1 = 2.87) => boks(x0, x1, y0, y1, d0, d1, M.furuBeis, false, false);
    B(1.88, 1.95, 0, 2.12); B(2.75, 2.82, 0, 2.12); B(1.88, 2.82, 2.05, 2.12);
    B(1.95, 1.965, 0, 2.05, 2.75, 2.85); B(2.735, 2.75, 0, 2.05, 2.75, 2.85); B(1.95, 2.75, 2.035, 2.05, 2.75, 2.85);
    apning('d', 2.8, 1.95, 2.75, 0);
  }
  // Veggen mellom entreen og trappa: under trappa ligger kjellertrappa, med dør fra entreen.
  // Trappa starter T0 fra ytterveggen, så det er et repos foran den der man kommer inn fra entreen.
  // Lav vegg med rekkverk langs det rette løpet, og hel vegg der rekkverket når taket i entreen.
  const TN = 8, TR = (DV - T0) / TN, D1 = 2.2;
  const s = d => klemme((d - T0) / TR * RT, 0, TN * RT);  // høyden på det rette løpet
  prisme([[0.9, GK], [3.7, GK], [3.7, 0], [0.9, 0]], 4.45, 4.5, P); kol(4.45, 4.5, GK, 0, 0.9, 3.7, true);
  prisme([[T0, 0], [D1, 0], [D1, s(D1)], [T0, s(T0)]], 4.45, 4.5, P);
  prisme([[D1, 0], [2.9, 0], [2.9, GL], [D1, GL]], 4.45, 4.5, P);
  prisme([[2.9, 1.95], [3.45, 1.95], [3.45, GL], [2.9, GL]], 4.45, 4.5, P);
  kol(4.45, 4.5, 0, GL + 1.0, T0, 2.45, true);
  kol(4.45, 4.5, 0, GL, 2.45, 2.9, true); kol(4.45, 4.5, 1.95, GL, 2.9, 3.45, true);
  // Gulvet på loftet går helt fram til trappa der man går av mot gangen
  boks(4.44, 4.5, GL - 0.2, GL, D1, 3.45, { alle: M.hvit, topp: M.laminat, bunn: M.himling }, false); flate(4.44, 4.51, 2.45, 3.45, GL);
  karm('d', 4.475, 0.05, 2.9, 3.45, 0, 1.95);
  // Loftet: badet foran mot skilleveggen og rundt enden av gangen (døra rett fram når man kommer opp trappa),
  // kontoret foran mot gavlen, to soverom mot hagen.
  const [sx0, sx1] = LOFT.sov3, KD = [3.25, 3.95], BD = [2.62, 3.3];
  vegg({ x0: 0.75, x1: 4.45, d0: 2.35, d1: 2.45, y0: GL, y1: LOFTTAK, hull: [{ a: KD[0], b: KD[1], y0: GL, y1: GL + 2.0 }], m: { alle: H, foran: H, bak: H } });
  vegg({ x0: 0.75, x1: 0.85, d0: 2.45, d1: 3.45, y0: GL, y1: LOFTTAK, hull: [{ a: BD[0], b: BD[1], y0: GL, y1: GL + 2.0 }], m: { alle: H, [V]: M.badHvit, [S]: H } });
  boks(0.75, 2.4, GL, LOFTTAK, 2.345, 2.35, M.badHvit, false, false);                // fliser på badsiden
  boks(0, 0.75, GL, LOFTTAK, 3.445, 3.45, M.badHvit, false, false);
  for (const [p, q, y0] of [[sx0, KD[0], GL], [KD[1], sx1, GL], [KD[0], KD[1], GL + 2.0]]) boks(p, q, y0, LOFTTAK, 2.345, 2.35, M.kremPanel, false, false);
  for (const [p, q, y0] of [[2.45, BD[0], GL], [BD[1], 3.45, GL], [BD[0], BD[1], GL + 2.0]]) boks(0.745, 0.75, y0, LOFTTAK, p, q, M.badHvit, false, false);
  karm('d', 0.8, 0.1, BD[0], BD[1], GL, GL + 2.0, false); karm('x', 2.4, 0.1, KD[0], KD[1], GL, GL + 2.0);
  boks(0.75, 0.85, GL, GL + 0.015, BD[0] + 0.02, BD[1] - 0.02, M.eik, false, false); flate(0.7, 0.9, BD[0], BD[1], GL + 0.015);
  vegg({ x0: 2.4, x1: 2.5, d0: 0, d1: 2.35, y0: GL, y1: LOFTTAK, m: { alle: H, [V]: M.badHvit, [S]: M.kremPanel } });
  vegg({ x0: 4.4, x1: 4.45, d0: 0, d1: 2.35, y0: GL, y1: LOFTTAK, m: { alle: H, [V]: M.kremPanel, [S]: P } });
  boks(4.45, 5.4, GL, LOFTTAK, 0.95, 1.0, P, true, true, true);  // skapet over trappa
  const loftDorer = [{ a: 1.6, b: 2.35, y0: GL, y1: GL + 2.0 }, { a: 3.55, b: 4.25, y0: GL, y1: GL + 2.0 }];
  vegg({ x0: 0, x1: 3.1, d0: 3.45, d1: 3.55, y0: GL, y1: LOFTTAK, hull: loftDorer, m: { alle: H, foran: H, bak: M.kremVegg } });
  vegg({ x0: 3.1, x1: 5.4, d0: 3.45, d1: 3.55, y0: GL, y1: LOFTTAK, hull: loftDorer, m: { alle: H, foran: H, bak: M.gulVegg } });
  karm('x', 3.5, 0.1, 1.6, 2.35, GL, GL + 2.0); karm('x', 3.5, 0.1, 3.55, 4.25, GL, GL + 2.0);
  vegg({ x0: 3.05, x1: 3.15, d0: 3.55, d1: 7.5, y0: GL, y1: LOFTTAK, m: { alle: H, [V]: P, [S]: M.gulVegg } });

  // ----- Trapper -----
  // Hovedtrappa (tretrapp): fra reposet i entreen rett opp langs gavlen, og så tre svingtrinn som dreier 90° mot
  // skilleveggen, så man kommer opp i enden av gangen og ser rett på baderomsdøra. Trinn i lakkert furu, hvite vanger og spiler.
  trapp({ x0: 4.5, x1: 5.4, dA: T0, hA: GH, dB: DV, hB: TN * RT, n: TN, tM: M.heltre, oM: M.list });
  {
    // Svingtrinnene går ut fra hjørnet C ved veggen mot entreen. Gangflaten stiger med vinkelen rundt C.
    const C = [4.5, DV], ytre = [[5.4, DV], [5.4, 2.96], [5.4, 3.45], [4.94, 3.45], [4.5, 3.45]];
    const kiler = [[ytre[0], ytre[1]], [ytre[1], ytre[2], ytre[3]], [ytre[3], ytre[4]]];
    kiler.forEach((k, i) => {
      const h = (TN + 1 + i) * RT;
      grunnflate([C, ...k], h - 0.04, h, M.heltre, false);
      // Opptrinn langs forkanten av kilen
      const [px, pd] = k[0], L = Math.hypot(px - C[0], pd - C[1]), nx = (pd - C[1]) / L * 0.018, nd = -(px - C[0]) / L * 0.018;
      grunnflate([C, [px, pd], [px + nx, pd + nd], [C[0] + nx, C[1] + nd]], h - RT, h - 0.04, M.list, false);
    });
    flate(4.5, 5.4, DV, 3.45, (x, d) => klemme(TN * RT + Math.atan2(d - C[1], x - C[0]) / (PI / 2) * 4 * RT + RT / 2, TN * RT, GL));
  }
  skraa(4.5, 5.4, T0 + 0.25, 0.0, DV, TN * RT - 0.27, 0.03, M.list);   // undersiden
  skraa(4.5, 4.56, T0, 0.22, DV, TN * RT + 0.22, 0.24, M.list);         // vanger
  skraa(5.36, 5.4, T0, 0.22, DV, TN * RT + 0.22, 0.24, M.list);
  skraa(5.36, 5.4, DV, TN * RT + 0.22, 3.45, (TN + 2) * RT + 0.22, 0.24, M.list);
  skraaX(5.4, (TN + 2) * RT + 0.22, 4.5, GL + 0.02, 3.41, 3.45, 0.24, M.list);
  const hl = (d) => 0.95 + s(d);
  for (let i = 1; i < TN; i++) { const d = T0 + (i + 0.5) * TR, y = (i + 1) * RT; if (d < D1) boks(4.512, 4.548, y, hl(d) - 0.03, d - 0.018, d + 0.018, M.list, false); }
  ror([4.53, hl(T0) + 0.05, T0], [4.53, hl(DV - 0.1), DV - 0.1], 0.027, M.heltre, 12);
  for (const d of [D1 + 0.06, DV - 0.15]) boks(4.5, 4.53, hl(d) - 0.04, hl(d) - 0.02, d - 0.01, d + 0.01, M.stal, false, false);
  // Stolpe nederst ved reposet
  boks(4.45, 4.56, 0, hl(T0) + 0.13, T0 - 0.06, T0 + 0.05, M.list); boks(4.44, 4.57, hl(T0) + 0.13, hl(T0) + 0.17, T0 - 0.07, T0 + 0.06, M.heltre, false);
  // Håndløper på gavlveggen, rundt hjørnet og langs veggen mot hagen
  const hv = [[5.34, 0.9, T0], [5.34, 0.9 + TN * RT, DV], [5.34, 0.9 + (TN + 2) * RT, 3.39], [4.62, 0.9 + (TN + 3.3) * RT, 3.39]];
  for (let i = 0; i < 3; i++) ror(hv[i], hv[i + 1], 0.022, M.heltre, 10);
  for (const [x, y, d] of [[5.34, 0.9 + 1.5 * RT, 1.2], [5.34, 0.9 + 5.7 * RT, 2.1], [5.0, 0.9 + 10.8 * RT, 3.39]])
    if (d < 3) boks(5.34, 5.4, y - 0.08, y - 0.06, d - 0.01, d + 0.01, M.stal, false, false); else boks(x - 0.01, x + 0.01, y - 0.08, y - 0.06, 3.39, 3.45, M.stal, false, false);
  // Kjellertrappa under hovedtrappa: fra døra i entreen (d 2,9) ned til kjellergangen (d 0,9)
  const kb = d => GK + (d - 0.9) / 2.0 * (GH - GK);
  trapp({ x0: 4.5, x1: 5.4, dA: 2.9, hA: GH, dB: 0.9, hB: GK, n: 10, opptrinn: false, tM: M.heltre, neser: false });
  skraa(5.35, 5.4, 2.9, -0.1, 0.9, GK - 0.1, 0.25, M.list);
  skraa(4.5, 4.55, 2.9, -0.1, 0.9, GK - 0.1, 0.25, M.list);
  ror([5.33, kb(2.8) + 0.9, 2.8], [5.33, kb(1.0) + 0.9, 1.0], 0.02, M.heltre, 10);

  // ----- Dører -----
  dor({ lang: 'x', c: -0.1, a0: 2.95, a1: 3.75, y0: 0, h: 2.05, hengsel: 'b', mot: '+', type: 'ytter', navn: 'ytterdøra' });
  dor({ lang: 'x', c: 3.5, a0: 3.4, a1: 4.3, y0: 0, h: 2.05, hengsel: 'b', mot: '-', apen: true, navn: 'stuedøra' });
  dor({ lang: 'd', c: 4.475, a0: 2.9, a1: 3.45, y0: 0, h: 1.95, hengsel: 'b', mot: '+', apen: true, navn: 'kjellerdøra' });
  dor({ lang: 'x', c: 7.6, a0: 4.3, a1: 5.15, y0: 0, h: 2.05, hengsel: 'b', mot: '+', type: 'glass', navn: 'terrassedøra' });
  dor({ lang: 'd', c: 0.8, a0: BD[0], a1: BD[1], y0: GL, h: 2.0, hengsel: 'b', mot: '-', apen: true, navn: 'baderomsdøra' });
  dor({ lang: 'x', c: 2.4, a0: KD[0], a1: KD[1], y0: GL, h: 2.0, hengsel: 'b', mot: '-', apen: true, navn: 'kontordøra' });
  dor({ lang: 'x', c: 3.5, a0: 1.6, a1: 2.35, y0: GL, h: 2.0, hengsel: 'a', mot: '+', apen: true, navn: 'døra til soverom 1' });
  dor({ lang: 'x', c: 3.5, a0: 3.55, a1: 4.25, y0: GL, h: 2.0, hengsel: 'b', mot: '+', apen: true, navn: 'døra til soverom 2' });
  dor({ lang: 'x', c: 3.7, a0: 3.6, a1: 4.35, y0: GK, h: 1.95, hengsel: 'b', mot: '+', apen: true, navn: 'boddøra' });
  dor({ lang: 'd', c: 3.0, a0: 1.6, a1: 2.4, y0: GK, h: 1.95, hengsel: 'a', mot: '-', apen: true, navn: 'døra til vaskerommet' });
  // Terskler i eik ved ytterdøra og terrassedøra, med gulv i veggtykkelsen så man ikke faller gjennom
  boks(2.95, 3.75, -0.02, 0.012, -0.2, 0, M.eik, false); flate(2.9, 3.8, -0.25, 0.05, 0.012);
  boks(4.3, 5.15, -0.02, 0.012, 7.5, 7.7, M.eik, false); flate(4.25, 5.2, 7.45, 7.75, 0.012);
  // Karmer rundt ytterdørene og terrassedøra
  karm('x', -0.1, 0.2, 2.95, 3.75, 0, 2.05, true); karm('x', 7.6, 0.2, 4.3, 5.15, 0, 2.05, true);
  for (const [a0, a1, y0, y1, d] of [[2.95, 3.75, 0, 2.05, -0.2], [4.3, 5.15, 0, 2.05, 7.7]]) {
    const z0 = d < 0 ? d - 0.025 : d, z1 = d < 0 ? d : d + 0.025;
    boks(a0 - 0.1, a0, y0, y1 + 0.1, z0, z1, M.ramme, false); boks(a1, a1 + 0.1, y0, y1 + 0.1, z0, z1, M.ramme, false);
    boks(a0 - 0.1, a1 + 0.1, y1, y1 + 0.1, z0, z1, M.ramme, false);
    boks(a0 - 0.11, a1 + 0.11, y1 + 0.1, y1 + 0.125, d < 0 ? d - 0.06 : d, d < 0 ? d : d + 0.06, M.takrenne, false);
  }

  // ----- Listverk (etter dørene, så listene stopper ved åpningene) -----
  // Kjøkken, stue og soverom 2 har lister i eik/furu; resten hvite
  lister(0, 2.75, 0, 3.45, GH, { tak: 2.4, m: M.furuBeis });                     // kjøkkenet
  lister(2.85, 4.45, 0, 3.45, GH, { tak: 2.4, hopp: ['hoyre'] });                 // entreen
  lister(4.5, 5.4, 0, T0, GH, { hopp: ['bak', 'venstre'] });
  lister(0.32, 5.4, 3.55, 7.5, GH, { tak: 2.4, hopp: ['venstre'], m: M.heltre });  // stua
  lister(0, 0.32, 4.1, 7.5, GH, { tak: 2.4, hopp: ['foran', 'hoyre'], m: M.heltre });
  lister(0.85, 4.45, 2.45, 3.45, GL, { hopp: ['hoyre'] });                        // gangen på loftet
  lister(2.5, 4.4, 0, 2.35, GL, {});                                              // kontoret
  lister(0, 3.05, 3.55, 7.5, GL, {});                                             // soverom 1
  lister(3.15, 5.4, 3.55, 7.5, GL, { m: M.furuBeis });                            // soverom 2
  lister(3.05, 5.4, 0, 3.65, GK, { hopp: ['hoyre'] });                            // kjellergangen
  // Bad: blått flisbord nederst, hvite fliser over
  for (const [x0, x1, d0, d1] of [[0, 2.4, 0, 0.012], [2.388, 2.4, 0, 2.35], [0.75, 2.4, 2.338, 2.35], [0, 0.75, 3.438, 3.45], [0.738, 0.75, 2.35, BD[0] - 0.07], [0.738, 0.75, BD[1] + 0.07, 3.45]]) boks(x0, x1, GL, GL + 0.1, d0, d1, M.badBla, false, false);

  // ----- Taket -----
  byggTak();

  // ----- Naboens halvdel (bare utsiden) -----
  byggNabo(SOKKEL);
}
const lerp2 = (a, b, t) => a + (b - a) * t;

// Taket: takstein, vindskier, renner, nedløp, snøfangere og takstige
function byggTak() {
  const tm = { alle: M.ramme, topp: M.takstein };
  const t = 0.18, l = t / 2 / Math.cos(38 * PI / 180);
  const X0 = -6.1, X1 = 5.9;
  skraa(X0, X1, -0.65, KNE - 0.45 * TANH + l, 3.75, MONE + l, t, tm);
  skraa(X0, X1, 3.75, MONE + l, 8.15, KNE - 0.45 * TANH + l, t, tm);
  const topp = d => d < 3.75 ? KNE + (d + 0.2) * TANH + 2 * l : KNE + (7.7 - d) * TANH + 2 * l;
  // Mønet: avrundet mønepanne
  const mone = mo(0, MONE + 2 * l - 0.02, 3.75); mone.sl(0.12, X1 - X0 + 0.04, (X0 + X1) / 2, 0, 0, 'x', M.takrenne, 14);
  // Steinrader: tynne skygger langs takflaten, så raden synes også på avstand
  const yb = KNE - 0.45 * TANH;
  // Lukket takutstikk (gesims) med vindski
  for (const [dv, dw, df] of [[-0.65, -0.2, -0.68], [7.7, 8.15, 8.18]]) {
    boks(X0, X1, yb - 0.13, yb - 0.11, Math.min(dv, dw), Math.max(dv, dw), M.ramme, false);
    boks(X0, X1, yb - 0.15, yb + 0.23, Math.min(df, df + (df < 0 ? 0.03 : -0.03)), Math.max(df, df + (df < 0 ? 0.03 : -0.03)), M.ramme, false);
  }
  // Renner med holdere og nedløp ned langs veggen
  for (const [dr, dv] of [[-0.78, -0.26], [8.28, 7.76]]) {
    const r = mo(0, yb - 0.08, dr);
    r.sl(0.065, X1 - X0 + 0.1, (X0 + X1) / 2, 0, 0, 'x', M.takrenne, 12);
    for (let x = X0 + 0.2; x < X1; x += 0.7) r.b(x - 0.01, x + 0.01, -0.07, 0.07, -0.08, 0.08, M.takrenne);
    for (const xs of [5.52, -5.72]) {
      const s = dr < 0 ? 1 : -1;
      ror([xs, yb - 0.1, dr], [xs, yb - 0.3, dr + s * 0.15], 0.045, M.takrenne, 10);
      ror([xs, yb - 0.3, dr + s * 0.15], [xs, yb - 0.6, dv], 0.045, M.takrenne, 10);
      ror([xs, yb - 0.6, dv], [xs, BF + 0.35, dv], 0.045, M.takrenne, 10);
      ror([xs, BF + 0.35, dv], [xs, BF + 0.12, dv - s * 0.18], 0.045, M.takrenne, 10);
      for (let y = BF + 0.6; y < yb - 0.6; y += 1.25) {
        const h = mo(xs, y, dv); h.t(0.05, 0.008, 0, 0, 0, M.takrenne, true, 12);
        h.b(-0.006, 0.006, -0.01, 0.01, dv < 1 ? 0.03 : -0.06, dv < 1 ? 0.06 : -0.03, M.takrenne);
      }
    }
  }
  // Vindskier langs gavlene
  for (const x of [5.87, -6.07]) {
    skraa(x - 0.03, x + 0.03, -0.68, yb - 0.15, 3.75, MONE - 0.08, 0.26, M.ramme);
    skraa(x - 0.03, x + 0.03, 3.75, MONE - 0.08, 8.18, yb - 0.15, 0.26, M.ramme);
    for (const dd of [[-0.68, 3.75], [3.75, 8.18]]) {
      const [a, b] = dd, ya = a < 0 ? yb + 0.03 : MONE + 0.18, yb2 = b > 8 ? yb + 0.03 : MONE + 0.18;
      skraa(x - 0.045, x + 0.045, a, ya + 0.04, b, yb2 + 0.04, 0.03, M.takrenne);
    }
  }
  // Snøfangere langs takfoten foran og bak
  for (const [dS, s] of [[0.25, 1], [7.25, -1]]) {
    const y = topp(dS);
    for (const k of [0, 1]) ror([X0 + 0.1, y + 0.1 + k * 0.08, dS - s * k * 0.065], [X1 - 0.1, y + 0.1 + k * 0.08, dS - s * k * 0.065], 0.016, M.takrenne, 8);
    for (let x = X0 + 0.4; x < X1; x += 0.9) boks(x - 0.012, x + 0.012, y - 0.02, y + 0.22, dS - 0.06, dS + 0.06, M.takrenne, false);
  }
  // Takstige fra takfoten opp til pipa, og gangbru langs mønet
  const stige = (x, dA, dB) => {
    const off = 0.08;
    for (const dx of [-0.2, 0.2]) {
      ror([x + dx, topp(dA) + off, dA], [x + dx, topp(dB) + off, dB], 0.017, M.takrenne, 8);
      for (let d = dA + 0.1; d < dB; d += 0.6) ror([x + dx, topp(d), d], [x + dx, topp(d) + off, d], 0.01, M.takrenne, 6);
    }
    const L = (dB - dA) / Math.cos(38 * PI / 180), n = Math.floor(L / 0.3);
    for (let i = 1; i < n; i++) { const d = dA + (dB - dA) * i / n; ror([x - 0.2, topp(d) + off, d], [x + 0.2, topp(d) + off, d], 0.013, M.takrenne, 6); }
  };
  stige(0.9, 0.0, 3.35);
  const gb = mo(0.5, MONE + 2 * l + 0.1, 3.6); gb.b(-0.4, 0.4, 0, 0.03, -0.12, 0.12, M.takrenne); for (const dx of [-0.35, 0.35]) gb.b(dx - 0.01, dx + 0.01, -0.12, 0, -0.01, 0.01, M.takrenne);
  // Luftehatt og ventilasjonsrør over badet
  const lr = mo(2.2, topp(1.2) - 0.05, 1.2); lr.s(0.055, 0.055, 0.55, 0, 0, 0, M.takrenne, 14); lr.s(0.08, 0.075, 0.04, 0, 0.55, 0, M.takrenne, 14);
  boks(2.0, 2.4, topp(1.2) - 0.02, topp(1.2) + 0.01, 1.0, 1.4, M.takrenne, false);
}

// Naboens halvdel: vegger med kledning, vinduer og dører speilet om skilleveggen.
function byggNabo(SOKKEL) {
  // Naboens vinduer og dører (fra salgsbildene av naboens halvdel), speilet om skilleveggen
  const front = [
    { a: 1.0, b: 2.05, y0: -2.25, y1: -0.35 }, { a: 0.47, b: 2.0, y0: 0.95, y1: 2.05, n: 2 }, { a: 2.9, b: 3.75, y0: 0, y1: 2.05 },
    { a: 0.8, b: 1.35, y0: 3.55, y1: 4.15, n: 1 }, { a: 2.75, b: 4.0, y0: 3.55, y1: 4.15, n: 2 },
  ];
  const bak = [{ a: 1.35, b: 4.05, y0: 0.6, y1: 2.1, n: 2 }, { a: 4.4, b: 5.35, y0: 0, y1: 2.05 }, { a: 0.3, b: 2.9, y0: 3.2, y1: 4.15, n: 2 }];
  const gavl = [{ a: 0.8, b: 1.7, y0: -1.05, y1: -0.4, n: 1 }, { a: 4.4, b: 5.8, y0: -1.05, y1: -0.4, n: 2 }, { a: 1.9, b: 3.3, y0: 3.15, y1: 4.05, n: 1 }, { a: 4.4, b: 5.7, y0: 3.3, y1: 4.25, n: 2 }];
  const ute = M.kledning;
  boks(-5.8, -0.2, -2.45, SOKKEL, -0.2, 7.7, M.mur);
  boks(-5.8, -0.2, SOKKEL, KNE, -0.2, 7.7, { alle: M.hvit, foran: ute, bak: ute, [V]: ute });
  boks(-0.2, -0.1, -2.45, KNE, -0.2, 7.7, M.hvit, false);
  prisme([[-0.2, KNE], [7.7, KNE], [3.75, MONE]], -5.8, -5.6, ute);
  boks(-5.83, -5.8, MONE - 1.35, MONE - 0.85, 3.5, 4.0, M.glassMork, false); boks(-5.84, -5.8, MONE - 1.39, MONE - 0.81, 3.46, 4.04, M.ramme, false);
  boks(-5.88, -0.1, SOKKEL - 0.02, SOKKEL + 0.02, -0.28, -0.2, M.ramme, false); boks(-5.88, -0.1, SOKKEL - 0.02, SOKKEL + 0.02, 7.7, 7.78, M.ramme, false);
  boks(-5.88, -5.8, SOKKEL - 0.02, SOKKEL + 0.02, -0.28, 7.78, M.ramme, false);
  for (const [d0, d1] of [[-0.23, -0.2], [7.7, 7.73]]) boks(-5.83, -5.68, SOKKEL + 0.02, KNE - 0.05, d0, d1, M.ramme, false);
  for (const [d0, d1] of [[-0.23, -0.08], [7.58, 7.73]]) boks(-5.83, -5.8, SOKKEL + 0.02, KNE - 0.05, d0, d1, M.ramme, false);
  const speil = x => -0.2 - x;
  for (const h of front) {
    if (h.n !== undefined) vindu({ lang: 'x', c: -0.1, a0: speil(h.b), a1: speil(h.a), y0: h.y0, y1: h.y1, n: h.n, inn: 1, bareUte: true });
    else if (h.y0 > -1) naboDor('x', speil(h.b), speil(h.a), h.y0, h.y1, -0.2, -1);
  }
  for (const h of bak) {
    if (h.n !== undefined) vindu({ lang: 'x', c: 7.6, a0: speil(h.b), a1: speil(h.a), y0: h.y0, y1: h.y1, n: h.n, inn: -1, bareUte: true });
    else naboDor('x', speil(h.b), speil(h.a), h.y0, h.y1, 7.7, 1, true);
  }
  for (const h of gavl) vindu({ lang: 'd', c: -5.7, a0: h.a, a1: h.b, y0: h.y0, y1: h.y1, n: h.n, inn: 1, bareUte: true });
}
function naboDor(lang, a0, a1, y0, y1, flateD, ut, glass = false) {
  const z = (o0, o1) => [flateD + ut * o0, flateD + ut * o1].sort((p, q) => p - q);
  const B = (p, q, yy0, yy1, o0, o1, m) => { const [d0, d1] = z(o0, o1); boks(p, q, yy0, yy1, d0, d1, m, false); };
  B(a0, a1, y0, y1, 0, 0.02, glass ? M.glassMork : M.dor);
  if (glass) { B(a0, a1, y0, y0 + 0.2, 0, 0.03, M.ramme); B(a0, a0 + 0.1, y0, y1, 0, 0.03, M.ramme); B(a1 - 0.1, a1, y0, y1, 0, 0.03, M.ramme); B(a0, a1, y1 - 0.1, y1, 0, 0.03, M.ramme); }
  else { B(a0 + 0.14, a1 - 0.14, y0 + 0.12, y0 + 0.62, 0.02, 0.028, M.list); B(a0 + 0.14, a1 - 0.14, y0 + 0.72, y0 + 1.25, 0.02, 0.028, M.list); B(a0 + 0.25, a1 - 0.25, y0 + 1.35, y1 - 0.2, 0.02, 0.026, M.glassMork); }
  B(a0 - 0.1, a0, y0, y1 + 0.1, 0, 0.025, M.ramme); B(a1, a1 + 0.1, y0, y1 + 0.1, 0, 0.025, M.ramme); B(a0 - 0.1, a1 + 0.1, y1, y1 + 0.1, 0, 0.025, M.ramme);
  B(a0 - 0.11, a1 + 0.11, y1 + 0.1, y1 + 0.125, 0, 0.06, M.takrenne);
  const hx = Math.min(a0, a1) + 0.08; B(hx - 0.01, hx + 0.01, y0 + 1.0, y0 + 1.02, 0.02, 0.09, M.stal);
}
