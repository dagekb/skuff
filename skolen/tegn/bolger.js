/*
bolger.js: bølger, lyd, lys, elektrisitet, magnetisme, stråling og moderne fysikk, fra 5. trinn til fysikk 2.

Faste farger: strøm I rød, magnetfelt B blå, elektrisk felt oransjebrun, kraft F grønn, fart v oransje. Pluss rød, minus blå. Nordpol rød, sørpol blå.
Strømretningen er alltid fra pluss til minus utenfor batteriet (røde piler). Elektronene går motsatt vei (blå kuler).

F.krets({ ... }) tegner et koblingsskjema med symbolene som brukes i norske lærebøker, og regner ut strømmer og spenninger.
  serie: [...]          deler etter hverandre. En del er et navn ("paere") eller { t: "motstand", r: 20, navn: "R1" }
  parallell: [a, b, …]  grener ved siden av hverandre. En gren er en del eller en liste med deler i serie
  Blanding: { parallell: [...] } og { serie: [...] } kan stå inni listene, f.eks. serie: ["paere", { parallell: ["paere", ["bryter", "paere"]] }]
  Deler: batteri vekselspenning paere bryter motstand varmotstand sikring amperemeter voltmeter motor diode lysdiode ldr termistor kondensator spole ledning jord ukjent
  På en del: r (ohm, ellers 10), navn, verdi: true/tekst, skjul: true (viser «?»), apen: true (bryter, det samme som "apenbryter"), volt: true (voltmeter over delen), tekst
  Kilden: spenning (volt, eller) kilde: "vekselspenning" | { u, navn, celler, volt, skjul }
  Valg: lys: true (pærene lyser etter effekten), strom: true (røde strømpiler), elektroner: true, maal: true (måleinstrumentene viser riktig tall), sider: { v, t, h, b } (deler på bestemte sider), maks, alt
  F.krets({ serie: ["amperemeter", { t: "motstand", r: 10, navn: "R1", volt: true }, { t: "motstand", r: 20, navn: "R2" }], spenning: 9, maal: true })
F.kretsregn(samme) gir { R, U, I, P, kortslutning, deler: [{ t, navn, R, U, I, P }] }, så fasiten kan regnes ut.
F.kretssymbol("paere", { b: 90 }) gir ett symbol alene. F.kretssymbol.navn["paere"] er det norske navnet.
F.ladning(2, -1, { avstand: 120, kraft: true, navn: ["+2q", "−q"] }) tegner to ladninger og kreftene mellom dem (like store og motsatt rettet).

Modeller med tall: SIM.<id>.verdi(valgene) gir svaret, f.eks. SIM.brytning.verdi({ … }), SIM.linse, SIM.ohm, SIM.transformator, SIM.bohr, SIM.halvering.
Valg i bilder: stromkrets { apen: true } (åpen bryter, lampa er slukket), serieparallell { loes: true } (én pære er skrudd ut).
*/
(() => {
/* ---------- Hjelpere (bare i denne filen) ---------- */
const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, atan2 = Math.atan2, rad = g => g * PI / 180, gr = r => r * 180 / PI;
const fra = (n, f) => Array.from({ length: n }, (_, i) => f(i)), alle = (n, f) => fra(n, f).join(""), r1 = x => Math.round(x * 10) / 10, en = (x, d = 1) => tall(Math.round(x * 10 ** d) / 10 ** d);
const INK = "#1d1a2f", ROD = "#e8482f", BLA = "#2f6fe0", GRONN = "#1f9d55", ORA = "#f08c1a", LIL = "#7a3fd0", GUL = "#ffc93c";
// Farger: strøm I rød, magnetfelt B blått, kraft F grønn, fart v oransje. Pluss er rød, minus er blå. Nordpol rød, sørpol blå.
const strek = (d, f = INK, b = 2, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${x ? " " + x : ""}/>`;
const flate = (d, f, k, b = 1.6, x = "") => `<path d="${d}" fill="${f}"${k ? ` stroke="${k}" stroke-width="${b}" stroke-linejoin="round"` : ""}${x ? " " + x : ""}/>`;
const ring = (x, y, r, f, k, b = 1.4, e = "") => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${f}"${k ? ` stroke="${k}" stroke-width="${b}"` : ""}${e ? " " + e : ""}/>`;
const boks = (x, y, b, h, rx, f, k, s = 1.6, e = "") => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(b)}" height="${r1(h)}" rx="${rx}" fill="${f}"${k ? ` stroke="${k}" stroke-width="${s}"` : ""}${e ? " " + e : ""}/>`;
const oval = (x, y, a, b, f, k, s = 1.4, e = "") => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${f}"${k ? ` stroke="${k}" stroke-width="${s}"` : ""}${e ? " " + e : ""}/>`;
const flytt = (x, y, s, v = 0, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)})${v ? ` rotate(${r1(v)})` : ""}${k !== 1 ? ` scale(${k})` : ""}">${s}</g>`;
const linjer = p => "M" + p.map(q => r1(q[0]) + " " + r1(q[1])).join("L");
const funk = (x0, x1, n, f) => linjer(fra(n + 1, i => { const x = x0 + (x1 - x0) * i / n; return [x, f(x)]; }));
// Myk kurve gjennom punktene. Et punkt med 1 på tredje plass er et hjørne
const K = (p, lukket = true, k = .36) => {
  const n = p.length, t = p.map((q, i) => { if (q[2]) return [0, 0]; const a = p[lukket ? (i + n - 1) % n : Math.max(0, i - 1)], b = p[lukket ? (i + 1) % n : Math.min(n - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
  let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 0; i < (lukket ? n : n - 1); i++) { const j = (i + 1) % n, a = p[i], b = p[j], l = hyp(b[0] - a[0], b[1] - a[1]) * k; d += `C${r1(a[0] + t[i][0] * l)} ${r1(a[1] + t[i][1] * l)} ${r1(b[0] - t[j][0] * l)} ${r1(b[1] - t[j][1] * l)} ${r1(b[0])} ${r1(b[1])}`; }
  return d + (lukket ? "Z" : "");
};
const txt = (x, y, t, { s = 14, f = INK, a = "middle", v = 700, halo = "", k = "" } = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${halo ? ` stroke="${halo}" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke"` : ""}${k ? ` font-style="${k}"` : ""}>${escT(t)}</text>`;
// Symbol med indeks: sym(x, y, "U", "1")
const sym = (x, y, t, i, { s = 15, f = INK, a = "middle", halo = "", kursiv = true } = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${f}"${halo ? ` stroke="${halo}" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke"` : ""}><tspan${kursiv ? ` font-style="italic"` : ""}>${escT(t)}</tspan>${i ? `<tspan dy="4" font-size="${r1(s * .72)}">${escT(i)}</tspan>` : ""}</text>`;
const spiss = (x, y, v, f, l = 11) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - l * cos(v - .45))} ${r1(y - l * sin(v - .45))}L${r1(x - l * .78 * cos(v))} ${r1(y - l * .78 * sin(v))}L${r1(x - l * cos(v + .45))} ${r1(y - l * sin(v + .45))}Z" fill="${f}" stroke="${f}" stroke-width="1" stroke-linejoin="round"/>`;
const pil = (x1, y1, x2, y2, f = INK, b = 3, { halo = "", l, x = "" } = {}) => { const L = hyp(x2 - x1, y2 - y1); if (L < 3) return ""; const v = atan2(y2 - y1, x2 - x1), h = Math.min(l || 6 + b * 2.2, L * .8), ex = x2 - h * .7 * cos(v), ey = y2 - h * .7 * sin(v), d = `M${r1(x1)} ${r1(y1)}L${r1(ex)} ${r1(ey)}`; return (halo ? strek(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, halo, b + 4, `opacity=".75"`) : "") + strek(d, f, b, x) + spiss(x2, y2, v, f, h); };
const dpil = (x1, y1, x2, y2, f = INK, b = 2.4) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return pil(mx, my, x1, y1, f, b) + pil(mx, my, x2, y2, f, b); };
// Pil langs en bane: siste punkt og retningen der gis for spissen
const kpil = (d, x, y, v, f = INK, b = 3, l) => strek(d, f, b) + spiss(x + 2 * cos(v), y + 2 * sin(v), v, f, l || 6 + b * 2.2);
// Buepil rundt et sentrum fra vinkel a til b (grader, 0 = høyre, med klokka)
const buepil = (x, y, r, a, b, f = INK, w = 3, ry = r) => { const p = g => [x + r * cos(rad(g)), y + ry * sin(rad(g))], n = Math.max(6, Math.round(Math.abs(b - a) / 8)), s = Math.sign(b - a), l = 6 + w * 2.2, bs = b - s * Math.min(Math.abs(b - a) * .4, gr(l * .7 / Math.max(r, ry))), q = fra(n + 1, i => p(a + (bs - a) * i / n)), [ex, ey] = p(b), v = atan2(ey - q[n][1], ex - q[n][0]); return strek(linjer(q), f, w) + spiss(ex, ey, v, f, l); };
const bue = (x, y, r, a, b) => `M${r1(x + r * cos(rad(a)))} ${r1(y + r * sin(rad(a)))}A${r1(r)} ${r1(r)} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 1 : 0} ${r1(x + r * cos(rad(b)))} ${r1(y + r * sin(rad(b)))}`;
// Skal bildet stå stille? (når deler som flytter seg, får navn eller merke)
const stille = o => !!(o.navn || o.tall || o.spor || o.lys || o.utforsk);
// Svinger fram og tilbake rundt (x, y) med utslag (ax, ay): fase i radianer, v sekunder
const sving = (h, x, y, ax, ay, fase, v, s, ro) => { const p = t => { const u = sin(fase - 2 * PI * t); return `${r1(x + ax * u)} ${r1(y + ay * u)}`; }; return `<g transform="translate(${p(0)})">${s}${h.anim && !ro ? `<animateTransform attributeName="transform" type="translate" values="${fra(13, i => p(i / 12)).join(";")}" dur="${v}s" repeatCount="indefinite"/>` : ""}</g>`; };
// Et merke som følger med bølgen én bølgelengde og så begynner på nytt
const medbolge = (h, s, lam, v, ro, x0 = 0) => h.anim && !ro ? `<g>${s}<animateTransform attributeName="transform" type="translate" values="${x0} 0;${x0 + lam} 0" dur="${v}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="${v}s" repeatCount="indefinite"/></g>` : s;
const kulef = (h, f) => h.rad([h.lys(f, .62), [f, .5], h.mork(f, .38)], { x: .34, y: .3, r: .78 });
const kule = (h, x, y, r, f, g) => ring(x, y, r, g || kulef(h, f), h.mork(f, .45), Math.max(.8, Math.min(1.6, r * .14)));
// Fortegn i hvitt: +1 eller −1
const tegn = (x, y, r, t, f = "#fff", b) => strek(t > 0 ? `M${r1(x - r)} ${r1(y)}h${r1(2 * r)}M${r1(x)} ${r1(y - r)}v${r1(2 * r)}` : `M${r1(x - r)} ${r1(y)}h${r1(2 * r)}`, f, b || Math.max(1.4, r * .5));
const EL = "#3f7fe8", PR = "#e8482f", NO = "#9aa1b5";
const elektron = (h, x, y, r = 6, g) => kule(h, x, y, r, EL, g) + tegn(x, y, r * .5, -1);
const proton = (h, x, y, r = 6, g) => kule(h, x, y, r, PR, g) + tegn(x, y, r * .5, 1);
// Farge på lys med en bølgelengde i nm (utenfor det synlige: null)
const nmFarge = nm => { if (nm < 380 || nm > 750) return null; let r = 0, g = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1; const k = nm < 420 ? .45 + .55 * (nm - 380) / 40 : nm > 690 ? .45 + .55 * (750 - nm) / 60 : 1; return "#" + [r, g, b].map(v => Math.round(255 * (v * k) ** .8).toString(16).padStart(2, "0")).join(""); };
const fargenavn = nm => nm < 380 ? "ultrafiolett" : nm < 430 ? "fiolett" : nm < 490 ? "blått" : nm < 560 ? "grønt" : nm < 590 ? "gult" : nm < 625 ? "oransje" : nm <= 750 ? "rødt" : "infrarødt";
// Høydekurver: områdene der f(ix, iy) > nivå, som én bane (fylles med evenodd). Rutene er d brede, og kantene lukkes.
function omraade(V, nx, ny, d, niv, x0 = 0, y0 = 0) {
  const g = (i, j) => i < 0 || j < 0 || i >= nx || j >= ny ? -9 : V[j * nx + i] - niv, X = i => x0 + klem(i, 0, nx - 1) * d, Y = j => y0 + klem(j, 0, ny - 1) * d, neste = new Map();
  const nk = (i, j, l) => (j + 1) * (nx + 3) * 2 + (i + 1) * 2 + l; const P = new Map();   // kantene: l 0 = vannrett fra (i,j), 1 = loddrett
  const pk = (i, j, l) => { const k = nk(i, j, l); if (!P.has(k)) { const a = g(i, j), b = l ? g(i, j + 1) : g(i + 1, j), t = klem(a / (a - b), 0, 1); P.set(k, l ? [X(i), Y(j) + (Y(j + 1) - Y(j)) * t] : [X(i) + (X(i + 1) - X(i)) * t, Y(j)]); } return k; };
  const legg = (a, b) => neste.set(a, b);
  for (let j = -1; j < ny; j++) for (let i = -1; i < nx; i++) {
    const a = g(i, j) > 0, b = g(i + 1, j) > 0, c = g(i + 1, j + 1) > 0, e = g(i, j + 1) > 0, m = (a ? 8 : 0) | (b ? 4 : 0) | (c ? 2 : 0) | (e ? 1 : 0); if (!m || m === 15) continue;
    const o = () => pk(i, j, 0), hh = () => pk(i + 1, j, 1), u = () => pk(i, j + 1, 0), v = () => pk(i, j, 1);
    switch (m) { case 8: legg(v(), o()); break; case 4: legg(o(), hh()); break; case 2: legg(hh(), u()); break; case 1: legg(u(), v()); break; case 12: legg(v(), hh()); break; case 6: legg(o(), u()); break; case 3: legg(hh(), v()); break; case 9: legg(u(), o()); break; case 14: legg(v(), u()); break; case 13: legg(u(), hh()); break; case 11: legg(hh(), o()); break; case 7: legg(o(), v()); break; case 10: legg(v(), o()); legg(hh(), u()); break; case 5: legg(o(), hh()); legg(u(), v()); break; }
  }
  let s = ""; while (neste.size) { const [k0] = neste.keys(); let k = k0; const p = []; while (neste.has(k)) { p.push(P.get(k)); const nn = neste.get(k); neste.delete(k); k = nn; if (p.length > 9999) break; }
    // Punkter som ligger på linja mellom naboene, tas bort, så tegningen blir lett
    let sist = p[0]; const ut = [sist]; for (let i = 1; i < p.length; i++) { const q = p[i], r = p[(i + 1) % p.length], a = r[0] - sist[0], b = r[1] - sist[1], L = hyp(a, b); if (L < 1 || L > 26 || Math.abs((q[0] - sist[0]) * b - (q[1] - sist[1]) * a) / L > .3) { ut.push(q); sist = q; } } let ar = 0; ut.forEach((q, i) => { const r = ut[(i + 1) % ut.length]; ar += q[0] * r[1] - r[0] * q[1]; }); if (ut.length > 2 && Math.abs(ar) > 24) s += "M" + ut.map(q => Math.round(q[0] * 2) / 2 + " " + Math.round(q[1] * 2) / 2).join("L") + "Z"; }
  return s;
}
// Et bølgefelt som vann eller lys: nivåer lagt oppå hverandre
const felt = (V, nx, ny, d, lag, x0 = 0, y0 = 0) => lag.map(([n, f, o = 1]) => { const s = omraade(V, nx, ny, d, n, x0, y0); return s ? `<path d="${s}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ""} fill-rule="evenodd"/>` : ""; }).join("");
/* ---------- Ting som går igjen ---------- */
// En person forfra (hode og skuldre). (0, 0) er midt i ansiktet. munn: smil, rop, noytral, trist
function person(h, { x = 0, y = 0, s = 1, hud = "#f0c49c", har = "#5b3a22", frisyre = "kort", genser = "#3f8fd6", munn = "smil", briller = false, krage = "", bein = 0, kinn = true, blikk = 0 } = {}) {
  const hk = h.mork(hud, .32), hs = h.mork(hud, .16), H = h.lin([h.lys(har, .22), har, h.mork(har, .25)]), HK = h.mork(har, .35), G = h.lin([h.lys(genser, .2), genser, h.mork(genser, .25)]), GK = h.mork(genser, .4), F0 = h.rad([h.lys(hud, .28), hud, hs], { x: .36, y: .3, r: .85 });
  let b = "", f = "";
  if (frisyre === "langt") { b = flate("M-31 -8C-34 -46 34 -46 32 -8C33 14 37 30 33 48Q22 54 10 46L-10 46Q-24 54 -34 47C-37 30 -31 12 -31 -8Z", H, HK); f = flate("M-28 -4C-31 -44 31 -44 29 -3Q27 -14 19 -19Q2 -14 -10 -22Q-24 -18 -28 -4Z", H, HK); }
  else if (frisyre === "kort") f = flate("M-28 -4C-33 -26 -24 -41 -4 -41C20 -43 32 -27 28 -4Q25 -8 24 -17Q10 -14 -3 -23Q-14 -15 -23 -17Q-25 -9 -28 -4Z", H, HK);
  else if (frisyre === "kroll") f = flate("M-28 0Q-38 -8 -31 -17Q-38 -27 -26 -32Q-26 -43 -13 -41Q-5 -50 5 -43Q17 -49 22 -38Q35 -35 31 -23Q39 -14 28 0Q26 -10 22 -17Q14 -14 8 -19Q0 -14 -8 -19Q-15 -14 -22 -16Q-26 -9 -28 0Z", H, HK) + alle(7, i => strek(`M${-24 + i * 8} ${-30 - (i % 2) * 5}q4 -5 7 0`, h.lys(har, .3), 1.4));
  else if (frisyre === "hestehale") { b = flate("M22 -28Q46 -34 47 -8Q48 14 38 26Q36 8 28 -4Z", H, HK); f = flate("M-28 -3C-33 -28 -20 -42 0 -42C22 -42 33 -26 28 -3Q26 -14 18 -20Q-4 -26 -20 -16Q-26 -12 -28 -3Z", H, HK); }
  else if (frisyre === "graa") f = flate("M-28 0C-33 -14 -30 -34 -14 -38C0 -44 24 -42 30 -20Q32 -8 28 0Q28 -12 21 -22Q8 -32 -8 -29Q-22 -25 -24 -12Q-26 -5 -28 0Z", H, HK);
  else if (frisyre === "hijab") { b = flate("M-37 2C-40 -52 40 -52 37 2C38 30 44 44 46 58Q0 74 -46 58C-42 44 -38 28 -37 2Z", H, HK); }
  const armer = `<path d="M-13 32L-14 44Q-44 48 -50 70L-53 92H53L50 70Q44 48 14 44L13 32Z" fill="${G}" stroke="${GK}" stroke-width="1.8" stroke-linejoin="round"/>`;
  const oye = X => oval(X + blikk, 1, 3.1, 4, "#2a2033") + ring(X - 1 + blikk, -.6, 1.1, "#fff"), m = munn === "rop" ? `<ellipse cx="0" cy="19.5" rx="7.5" ry="8" fill="#7c2730" stroke="${hk}" stroke-width="1.4"/><path d="M-5.6 24.5Q0 20.5 5.6 24.5Q0 28.6 -5.6 24.5Z" fill="#e9808a"/><path d="M-5.5 14.6Q0 12.6 5.5 14.6Q0 16.8 -5.5 14.6Z" fill="#fff"/>` : munn === "noytral" ? strek("M-6 19Q0 20.5 6 19", h.mork(hud, .55), 2) : munn === "trist" ? strek("M-7 21Q0 15 7 21", h.mork(hud, .55), 2.2) : `<path d="M-9 15.5Q0 25.5 9 15.5Q0 19 -9 15.5Z" fill="#fff" stroke="${h.mork(hud, .55)}" stroke-width="1.6" stroke-linejoin="round"/>`;
  return `<g transform="translate(${r1(x)} ${r1(y)})${s !== 1 ? ` scale(${s})` : ""}">${b}${bein ? "" : armer}<path d="M-11 22V40Q0 52 11 40V22Z" fill="${hs}" stroke="${hk}" stroke-width="1.4"/>${bein ? "" : `<path d="M-15 43Q0 58 15 43" fill="none" stroke="${krage || GK}" stroke-width="3.4" stroke-linecap="round"/>`}${frisyre === "hijab" ? "" : `<path d="M-26 -4Q-35 -9 -34 3Q-33 13 -26 11Z" fill="${hud}" stroke="${hk}" stroke-width="1.4"/><path d="M26 -4Q35 -9 34 3Q33 13 26 11Z" fill="${hud}" stroke="${hk}" stroke-width="1.4"/><path d="M-30 0Q-31 5 -28 7M30 0Q31 5 28 7" fill="none" stroke="${hk}" stroke-width="1.2" stroke-linecap="round"/>`}<path d="M-27 -8C-28 -36 28 -36 27 -8C28 8 24 20 14 28Q0 38 -14 28C-24 20 -28 8 -27 -8Z" fill="${F0}" stroke="${hk}" stroke-width="1.6"/>${kinn ? `<ellipse cx="-16" cy="12" rx="5.5" ry="3.8" fill="#ee7f6d" opacity=".28"/><ellipse cx="16" cy="12" rx="5.5" ry="3.8" fill="#ee7f6d" opacity=".28"/>` : ""}${oye(-10.5)}${oye(10.5)}<path d="M-15.5 -7.5Q-10.5 -10.5 -6 -8M15.5 -7.5Q10.5 -10.5 6 -8" fill="none" stroke="${HK}" stroke-width="2.1" stroke-linecap="round"/><path d="M-.5 4Q-3 9.6 1.4 9.8" fill="none" stroke="${hk}" stroke-width="1.6" stroke-linecap="round"/>${m}${briller ? `<g fill="#ffffff" fill-opacity=".25" stroke="#3b3550" stroke-width="2"><circle cx="-10.8" cy="1" r="8"/><circle cx="10.8" cy="1" r="8"/><path d="M-2.8 0Q0 -2 2.8 0M-18.8 -1L-27 -3M18.8 -1L27 -3" fill="none"/></g>` : ""}${f}${frisyre === "hijab" ? `<path d="M-27 -9C-28 -36 28 -36 27 -9C28 8 24 20 14 28Q0 38 -14 28C-24 20 -28 8 -27 -9Z" fill="none" stroke="${h.lys(har, .2)}" stroke-width="6"/><path d="M-26 22Q-6 48 28 30" fill="none" stroke="${HK}" stroke-width="1.6"/>` : ""}</g>`;
}
// Stavmagnet med nordpolen til høyre (v = 180 snur den). (0, 0) er midten
const stavmagnet = (h, x, y, l, t, v = 0, bokstav = true) => { const d = Math.max(3, t * .18), snu = Math.abs(((v % 360) + 360) % 360 - 180) < 1; return `<g transform="translate(${r1(x)} ${r1(y)})${v ? ` rotate(${v})` : ""}"><rect x="${-l / 2}" y="${-t / 2}" width="${l / 2}" height="${t}" fill="${h.lin(snu ? ["#1d4ba6", "#2f6fe0", "#7fb0ff"] : ["#7fb0ff", "#2f6fe0", "#1d4ba6"])}"/><rect y="${-t / 2}" width="${l / 2}" height="${t}" fill="${h.lin(snu ? ["#a52a17", "#e8482f", "#ff9c86"] : ["#ff9c86", "#e8482f", "#a52a17"])}"/><rect x="${-l / 2}" y="${-t / 2}" width="${l}" height="${t}" rx="${r1(d / 2)}" fill="none" stroke="#2b2440" stroke-width="1.8"/><path d="M${-l / 2 + 4} ${snu ? t / 2 - d : -t / 2 + d}h${l - 8}" stroke="#fff" stroke-width="${r1(d * .55)}" stroke-linecap="round" opacity=".5"/>${bokstav ? [["S", -l / 4], ["N", l / 4]].map(([b, p]) => `<text transform="translate(${r1(p)} 0)${v ? ` rotate(${-v})` : ""}" y="${r1(Math.min(t * .62, 26) * .36)}" font-size="${r1(Math.min(t * .62, 26))}" font-weight="800" fill="#fff" text-anchor="middle">${b}</text>`).join("") : ""}</g>`; };
// Glødelampe med sokkelen ned. (0, 0) er midt i kolben, styrke 0–1
const lampe = (h, x, y, s = 1, styrke = 1, v = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${v ? ` rotate(${v})` : ""} scale(${s})">${styrke > .02 ? `<circle r="${r1(30 + 38 * styrke)}" fill="${h.rad([["#ffe89a", 0, r1(.25 + .65 * styrke)], ["#ffd23f", .45, r1(.35 * styrke)], ["#ffd23f", 1, 0]], { x: .5, y: .5, r: .5 })}"/>` : ""}<path d="M-9 21C-9 14 -21 9 -21 -4A21 21 0 0 1 21 -4C21 9 9 14 9 21Z" fill="${h.rad(styrke > .02 ? ["#ffffff", h.bland("#eef6fb", "#fff3b8", styrke), h.bland("#b9d3e2", "#ffcf4a", styrke)] : ["#ffffff", "#e6f1f7", "#b4cfdf"], { x: .4, y: .35, r: .75 })}" fill-opacity=".9" stroke="#8aa5b8" stroke-width="1.8"/><path d="M-4 21V5L-8 -4M4 21V5L8 -4" fill="none" stroke="#6b7488" stroke-width="1.5"/><path d="M-8 -4q2 -6 4 0t4 0t4 0t4 0" fill="none" stroke="${styrke > .02 ? h.bland("#c65a1e", "#ff8a00", styrke) : "#6b5a52"}" stroke-width="2" stroke-linecap="round"/><path d="M-14 -11Q-10 -19 -2 -20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M-10 21H10V24L-10 27V30L10 27V31L-10 34V21M-10 27L10 24V27M-10 34L10 31V35L6 39H-6L-10 36Z" fill="${h.lin(["#eef1f7", "#aab3c6", "#6f7a92"], 0)}" stroke="#59627a" stroke-width="1.3" stroke-linejoin="round"/><path d="M-4 39H4V42Q0 44 -4 42Z" fill="#3b3f52"/></g>`;
// Sylinderbatteri med plusspolen til høyre. (0, 0) er midten
const batteri = (h, x, y, l = 90, t = 34, v = 0, tekst = true) => `<g transform="translate(${r1(x)} ${r1(y)})${v ? ` rotate(${v})` : ""}"><rect x="${l / 2 - 1}" y="${-t * .2}" width="7" height="${t * .4}" rx="2" fill="${h.lin(["#f4f6fa", "#b4bccd", "#737d95"])}" stroke="#59627a" stroke-width="1.3"/><rect x="${-l / 2}" y="${-t / 2}" width="${l}" height="${t}" rx="5" fill="${h.lin(["#5b6480", "#363c55", "#1f2338"])}" stroke="#15182a" stroke-width="1.6"/><path d="M${l * .2} ${-t / 2}H${l / 2 - 5}Q${l / 2} ${-t / 2} ${l / 2} ${-t / 2 + 5}V${t / 2 - 5}Q${l / 2} ${t / 2} ${l / 2 - 5} ${t / 2}H${l * .2}Z" fill="${h.lin(["#ffd9a3", "#ef9a34", "#a85f12"])}"/><path d="M${l * .2} ${-t / 2}Q${l * .24} 0 ${l * .2} ${t / 2}" fill="none" stroke="#15182a" stroke-width="1.4"/><path d="M${-l / 2 + 5} ${-t * .3}H${l / 2 - 5}" stroke="#fff" stroke-width="${r1(t * .1)}" stroke-linecap="round" opacity=".45"/>${tekst ? tegn(l * .35, t * .06, 5, 1, "#fff", 2.8) + tegn(-l * .36, t * .06, 5, -1, "#fff", 2.8) : ""}</g>`;
// Måleinstrument med viser: utslag −1 til 1
const viser = (h, x, y, s, u, bokstav = "V") => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><rect x="-40" y="-34" width="80" height="68" rx="9" fill="${h.lin(["#4a5474", "#2b3150"])}" stroke="#171b30" stroke-width="2"/><path d="M-33 8V-20Q-33 -27 -26 -27H26Q33 -27 33 -20V8Z" fill="#fdfaf0" stroke="#171b30" stroke-width="1.4"/>${alle(11, i => { const a = rad(-140 + i * 10); return strek(`M${r1(34 * cos(a))} ${r1(12 + 34 * sin(a))}L${r1((i % 5 ? 30 : 27) * cos(a))} ${r1(12 + (i % 5 ? 30 : 27) * sin(a))}`, "#4c4766", i % 5 ? 1 : 1.8); })}<path d="M0 12L${r1(31 * cos(rad(-90 + 50 * klem(u, -1, 1))))} ${r1(12 + 31 * sin(rad(-90 + 50 * klem(u, -1, 1))))}" stroke="#e8482f" stroke-width="2.4" stroke-linecap="round"/><path d="M-33 8H33V26Q33 28 30 28H-30Q-33 28 -33 26Z" fill="#2b3150"/><circle cy="10" r="4" fill="#171b30"/><text y="24" font-size="15" font-weight="800" fill="#fff" text-anchor="middle">${bokstav}</text></g>`;
/* ================= BØLGER OG LYD ================= */
const and = h => `<path d="M-19 1Q-24 -8 -18 -10Q-12 -5 -4 -5Q-1 -8 -2 -13A11 11 0 1 1 17 -13Q17 -7 13 -3Q21 4 17 12Q12 19 -4 18Q-19 17 -19 1Z" fill="${h.rad(["#fff3a8", "#ffd23f", "#eda51f"], { x: .4, y: .25, r: .8 })}" stroke="#bd7a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-9 3Q-2 -1 6 3Q4 12 -4 11Q-9 9 -9 3Z" fill="#f3b52b" stroke="#c98715" stroke-width="1.2"/><path d="M17 -16Q25 -16 26 -12Q22 -8 16 -9Z" fill="#f2762b" stroke="#b34c12" stroke-width="1.2" stroke-linejoin="round"/><circle cx="10" cy="-17" r="2.3" fill="#231d35"/><circle cx="9.3" cy="-17.8" r=".8" fill="#fff"/>`;
bilde("bolge", {
  navn: "Delene av en bølge", b: 380, h: 262, bunn: "himmel",
  deler: {
    topp: ["bølgetopp", [95, 98], [70, 34], "Det høyeste punktet på bølgen."],
    bunn: ["bølgebunn", [170, 186], [170, 226], "Det laveste punktet på bølgen."],
    bolgelengde: ["bølgelengde", [170, 72], [196, 54], "Avstanden fra en bølgetopp til den neste. Den skrives med den greske bokstaven λ (lambda)."],
    amplitude: ["amplitude\n(utslag)", [245, 120], [304, 88], "Hvor langt bølgen svinger ut fra likevektslinjen. Høy bølge betyr stor amplitude og mye energi."],
    likevekt: ["likevektslinjen", [40, 142], [8, 166, "start"], "Der vannet ligger når det er helt stille."],
    retning: ["bølgens retning", [330, 236], [372, 220, "end"], "Bølgen og energien går bortover. Vannet, og anda, svinger bare opp og ned."]
  },
  tegn: h => {
    const y = x => 142 - 44 * cos(2 * PI * (x - 95) / 150), d = funk(0, 380, 95, y);
    return h.pynt(`<path d="M0 118Q50 100 110 112T230 104T380 112V262H0Z" fill="#bfe0ea"/><g fill="#fff" opacity=".9"><path d="M286 40q3 -12 15 -10q6 -11 18 -5q13 -3 14 9q9 2 7 9h-52q-7 0 -2 -3Z"/></g>`) +
      h.pynt(flate(d + "V262H0Z", h.lin(["#7fd0ec", "#3a9fd6", "#1f6fb0", "#164f88"])) + flate(funk(0, 380, 60, x => y(x) + 14 + 5 * cos(x / 30)) + "V262H0Z", "#1a639f", "", 0, `opacity=".28"`) + flate(funk(0, 380, 60, x => y(x) * .6 + 88 + 5 * cos(x / 24)) + "V262H0Z", "#123f73", "", 0, `opacity=".3"`) + strek(d, "#e9f9ff", 3.4) + alle(3, i => strek(funk(112 + i * 150 - 150, 148 + i * 150 - 150, 9, x => y(x) + 11), "#fff", 2.2, `opacity=".55"`))) +
      h.pynt(flytt(322, 180, and(h), -2)) +
      h.d("likevekt", strek("M6 142H374", "#1d1a2f", 1.8, `stroke-dasharray="7 6"`)) +
      h.d("topp", ring(95, 98, 5.5, "#fff", ROD, 3)) + h.d("bunn", ring(170, 186, 5.5, "#fff", LIL, 3)) +
      h.d("bolgelengde", strek("M95 90V64M245 90V64", "#7a1d0f", 1.4, `stroke-dasharray="3 4"`) + dpil(96, 72, 244, 72, ROD, 3) + sym(170, 92, "λ", "", { s: 20, f: "#b52c16", halo: "#fff" })) +
      h.d("amplitude", dpil(245, 100, 245, 141, GRONN, 3)) +
      h.d("retning", pil(284, 238, 364, 238, "#fff", 4));
  }
});
sim("bolgesim", {
  navn: "Bølge på et tau", b: 380, h: 240, bunn: "lab",
  styr: { a: ["Amplitude", 5, 50, 5, "cm"], f: ["Frekvens", .5, 4, .5, "Hz"], v: ["Bølgefart", 1, 6, .5, "m/s"] }, start: { a: 30, f: 1, v: 2 }, tid: () => Infinity,
  verdi: o => ({ bolgelengde: o.v / o.f, periode: 1 / o.f, frekvens: o.f, fart: o.v, amplitude: o.a }),
  les: o => [["Bølgelengde", en(o.v / o.f, 2) + " m"], ["Svingetid", en(1 / o.f, 2) + " s"], ["Svingninger per sekund", en(o.f)]],
  tegn: (h, o, t) => {
    const X = m => 34 + m * 53.5, Y = c => 108 - c * 1.45, l = o.v / o.f, y = m => o.a * sin(2 * PI * (o.f * t - m / l)), n = Math.min(300, Math.max(60, Math.round(6 / l * 26))), d = funk(0, 6, n, m => y(m)).replace(/[ML][-\d.]+ [-\d.]+/g, s => { const [m, c] = s.slice(1).split(" ").map(Number); return s[0] + r1(X(m)) + " " + r1(Y(c)); });
    const p = linjer(fra(n + 1, i => { const m = 6 * i / n; return [X(m), Y(y(m))]; })), m0 = 3, kj = kulef(h, "#f08c1a"), kr = kulef(h, "#e8482f"), hy = Y(y(0)), fase = ((o.f * t) % 1 + 1) % 1, x1 = X((fase + .75) % 1 * l + (l < .9 ? l : 0) * 0), topp = [x1, X(((fase + .75) % 1) * l + l)];
    return `<g stroke="#c9d0e4" stroke-width="1">${alle(7, i => `<path d="M${X(i)} 22V196"/>`)}<path d="M34 35.5H355M34 180.5H355" stroke-dasharray="3 5"/></g>` + strek(`M${X(0)} 108H355`, "#8d96b3", 1.6, `stroke-dasharray="6 6"`) +
      alle(7, i => `<path d="M${X(i)} 196v6" stroke="${INK}" stroke-width="1.6"/>` + txt(X(i), 217, i + (i === 6 ? " m" : ""), { s: 13 })) + strek(`M${X(0)} 196H355`, INK, 1.8) +
      (topp[1] < 358 ? `<g>${strek(`M${r1(topp[0])} ${r1(Y(o.a) - 4)}V17M${r1(topp[1])} ${r1(Y(o.a) - 4)}V17`, "#b52c16", 1.2, `stroke-dasharray="3 3"`)}${dpil(topp[0] + 1, 20, topp[1] - 1, 20, ROD, 2.4)}</g>` : "") +
      strek(p, "#6b3f1d", 7) + strek(p, "#d89b5c", 4.4) + strek(p, "#ffe2b8", 1.4, `stroke-dasharray="3 5"`) +
      `<path d="M${r1(X(m0))} ${r1(Y(o.a))}V${r1(Y(-o.a))}" stroke="${GRONN}" stroke-width="2" stroke-dasharray="4 4"/>` + ring(X(m0), Y(y(m0)), 9, kr, "#7a1d0f", 1.8) +
      `<g transform="translate(${X(0)} ${r1(hy)})"><path d="M-40 -9H-14V11H-40Z" fill="${h.lin(["#5aa7ea", "#2d6fb5"])}" stroke="#1c4675" stroke-width="1.6"/><path d="M-15 -8Q-4 -12 6 -7Q10 -4 6 -1Q10 2 6 5Q8 9 2 10Q-6 12 -15 10Z" fill="${h.lin(["#f7d3b0", "#d99c6f"])}" stroke="#96603a" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3 -1H6M-3 5H6" stroke="#96603a" stroke-width="1.2" stroke-linecap="round"/></g>` + ring(X(6), 108, 0.1, kj);
  }
});
bilde("langs", {
  navn: "Tverrbølge og langsbølge", b: 380, h: 300, bunn: "lab",
  deler: {
    tverr: ["tverrbølge", [214, 60], [70, 24], "Fjæra svinger på tvers av retningen bølgen går i. Lys og bølger på et tau er tverrbølger."],
    langsb: ["langsbølge", [60, 226], [70, 180], "Fjæra svinger fram og tilbake langs retningen bølgen går i. Lyd er en langsbølge."],
    fortetning: ["fortetning", [195, 226], [195, 282], "Her er vindingene presset sammen. I lyd er lufta tettest her."],
    fortynning: ["fortynning", [262, 226], [300, 282], "Her er vindingene dratt fra hverandre. I lyd er lufta tynnest her."],
    svingt: ["svinger opp og ned", [37, 84], [118, 146], "Hånden, og hver vinding, beveger seg opp og ned."],
    svingl: ["svinger fram\nog tilbake", [36, 252], [56, 276], "Hånden, og hver vinding, beveger seg fram og tilbake."],
    gaar: ["bølgen går denne veien", [334, 38], [366, 24, "end"], "Begge bølgene flytter energi mot høyre. Selve fjæra blir værende."]
  },
  tegn: (h, o) => {
    const ro = stille(o), n = 34, x0 = 52, dx = 9.06, lam = 135, kk = 2 * PI / lam, v = 2.6, G = h.lin(["#f3f6fb", "#a9b3c9", "#626d88"]), vind = `<path d="M0 -21C-9 -21 -9 21 0 21S7 -21 0 -21" stroke="#4c5670" stroke-width="3.6"/><path d="M0 -21C-9 -21 -9 21 0 21S7 -21 0 -21" stroke="#c3ccde" stroke-width="1.7"/>`;
    const haand = `<path d="M-34 -11H-14V13H-34Z" fill="${h.lin(["#6cc08b", "#2f8a53"])}" stroke="#1e5c37" stroke-width="1.6"/><path d="M-15 -10Q-4 -14 7 -9Q11 -6 7 -2Q12 1 7 5Q10 10 3 12Q-6 14 -15 12Z" fill="${h.lin(["#a9714a", "#7c4b2b"])}" stroke="#4d2c17" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3 -2H7M-3 5H7" stroke="#4d2c17" stroke-width="1.2" stroke-linecap="round"/>`, vegg = y => boks(362, y - 34, 18, 68, 2, h.lin(["#c79a6b", "#94683f"], 0), "#6b4626");
    const f1 = x => kk * (x - x0) + PI * .15, f2 = x => PI - kk * (x - 195);
    // tverr: y svinger. Bølgen går mot høyre når fasen er (kx − ωt)
    const tverr = alle(n, i => { const x = x0 + i * dx, d = Math.min(1, (n - 1 - i) / 4); return sving(h, x, 84, 0, 24 * d, f1(x), v, vind, ro); }), langs = alle(n, i => { const x = x0 + i * dx, d = Math.min(1, (n - 1 - i) / 4); return sving(h, x, 226, 14 * d, 0, -f2(x), v, vind, ro); });
    return h.pynt(`<path d="M0 158H380" stroke="#ccd3e6" stroke-width="1.6"/>` + vegg(84) + vegg(226)) + h.d("tverr", `<g fill="none">${tverr}</g>`) + h.d("langsb", `<g fill="none">${langs}</g>`) + h.pynt(sving(h, 38, 84, 0, 24, f1(38), v, haand, ro) + sving(h, 36, 226, 14, 0, -f2(36), v, haand, ro)) +
      h.d("fortetning", medbolge(h, strek("M178 254Q195 262 212 254", ROD, 2.6), lam, v, ro)) + h.d("fortynning", medbolge(h, strek("M242 254Q262 262 282 254", BLA, 2.6), lam, v, ro, -lam)) + h.d("svingt", dpil(14, 60, 14, 116, GRONN, 2.8)) + h.d("svingl", dpil(10, 254, 62, 254, GRONN, 2.8)) + h.d("gaar", pil(256, 38, 340, 38, ORA, 3.4) + pil(256, 180, 340, 180, ORA, 3.4));
  }
});
bilde("lyd", {
  navn: "Lyden går fra kilden til øret", b: 380, h: 288, bunn: "lab",
  deler: {
    kilde: ["lydkilden", [48, 84], [48, 24], "Noe som svinger, lager lyd. Her er det en stemmegaffel."],
    fortetning: ["fortetning", [150, 92], [150, 40], "Her er luftpartiklene presset tett sammen."],
    fortynning: ["fortynning", [186, 176], [180, 226], "Her er det lenger mellom luftpartiklene."],
    luft: ["luftpartikler", [222, 184], [226, 244], "Partiklene svinger bare fram og tilbake. De blir ikke med helt til øret."],
    ore: ["øret", [296, 128], [292, 44], "Trommehinnen i øret begynner å svinge i takt med lufta. Da hører vi lyden."],
    retning: ["lyden går denne veien", [120, 258], [92, 279], "Lyden går omtrent 340 meter på ett sekund i luft."]
  },
  tegn: (h, o) => {
    const ro = stille(o), lam = 72, k = 2 * PI / lam, a = 9, N = 24, xs = 84, w = 196 / N, g = kulef(h, "#5b8def"), prikk = fra(N, i => { let s = ""; for (let j = 0; j < 11; j++) s += `<circle cx="${r1((h.r.tall() - .5) * w)}" cy="${r1(62 + j * 12.4 + h.r.tall() * 9)}" r="3.1" fill="${g}"/>`; return s; });
    // forskyvning s = a·sin(k(x − x₀) − ωt). Tettest der s går mest nedover: k(x − x₀) = π
    const luft = prikk.map((s, i) => { const x = xs + (i + .5) * w; return sving(h, x, 0, a, 0, k * (x - 150) + PI, 1.8, s, ro); }).join("");
    const gren = s => `<path d="M${s * 9} 0V-52" stroke="#5a647e" stroke-width="10" stroke-linecap="round"/><path d="M${s * 9} 0V-52" stroke="${"#c9d1e0"}" stroke-width="6.4" stroke-linecap="round"/><path d="M${s * 9 - 1.4} -2V-51" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`;
    const gaffel = flytt(48, 124, `<g${h.anim && !ro ? ` class="b-vugg" style="--v:.5s;--a:1.5deg;transform-origin:50% 100%"` : ""}>${gren(-1)}${gren(1)}</g><path d="M-9 -2Q-9 14 0 15Q9 14 9 -2" fill="none" stroke="#5a647e" stroke-width="10"/><path d="M-9 -2Q-9 14 0 15Q9 14 9 -2" fill="none" stroke="#c9d1e0" stroke-width="6.4"/><path d="M0 16V50" stroke="#5a647e" stroke-width="9" stroke-linecap="round"/><path d="M0 14V50" stroke="#c9d1e0" stroke-width="5.4" stroke-linecap="round"/>`);
    const tre = `<path d="M8 176L22 166H92L78 176Z" fill="#e2b27a" stroke="#8d5c2c" stroke-width="1.6" stroke-linejoin="round"/><path d="M78 176L92 166V200L78 212Z" fill="#a56e38" stroke="#8d5c2c" stroke-width="1.6" stroke-linejoin="round"/><rect x="8" y="176" width="70" height="36" fill="${h.lin(["#d79c5e", "#b67b40"])}" stroke="#8d5c2c" stroke-width="1.6"/><ellipse cx="43" cy="194" rx="14" ry="10" fill="#5a3516"/>`;
    return h.d("luft", luft) + h.d("fortetning", medbolge(h, boks(135, 56, 30, 146, 13, "#e8482f", "", 0, `opacity=".12"`) + strek("M135 52V46H165V52", ROD, 2.4), lam, 1.8, ro)) + h.d("fortynning", medbolge(h, boks(171, 56, 30, 146, 13, "#2f6fe0", "", 0, `opacity=".08"`) + strek("M171 206V212H201V206", BLA, 2.4), lam, 1.8, ro)) +
      h.d("kilde", tre + gaffel + strek("M26 66q-5 7 0 14M18 62q-8 11 0 22M70 66q5 7 0 14", ROD, 2.2)) + h.pynt(person(h, { x: 331, y: 130, s: 1.16, hud: "#c98d5e", har: "#2b1c16", frisyre: "kroll", genser: "#e0862f" })) +
      h.d("ore", `<path d="M301 125Q290 118 291 134Q292 146 302 143Z" fill="#d99b6b" stroke="#7a4a28" stroke-width="2.2"/><path d="M298 130Q294 135 298 139" fill="none" stroke="#7a4a28" stroke-width="1.8" stroke-linecap="round"/>`) + h.d("retning", pil(20, 258, 150, 258, ORA, 3.4));
  }
});
// Høyttaler fra siden. u = membranens utslag (−1 til 1)
const hoyttaler = (h, x, y, s, u = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><path d="M-30 -48H4V48H-30Q-34 48 -34 44V-44Q-34 -48 -30 -48Z" fill="${h.lin(["#6a5140", "#4a3529", "#33231a"])}" stroke="#21150f" stroke-width="1.8"/><path d="M4 -41L${r1(-14 + u * 4)} -11V11L4 41Z" fill="${h.lin(["#3f4660", "#1f2338"])}" stroke="#14172a" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 -41Q9 -36 4 -31M4 41Q9 36 4 31" fill="none" stroke="#8b93ad" stroke-width="3"/><path d="M${r1(-14 + u * 4)} -11Q${r1(-2 + u * 4)} 0 ${r1(-14 + u * 4)} 11Z" fill="${h.lin(["#d5dbe8", "#8b93ad"])}" stroke="#14172a" stroke-width="1.4"/><rect x="0" y="-48" width="5" height="96" rx="1.5" fill="#21150f" opacity=".5"/></g>`;
sim("tone", {
  navn: "Høy og lav tone, sterk og svak lyd", b: 380, h: 262, bunn: "lab",
  styr: { f: ["Frekvens (tonehøyde)", 100, 2000, 50, "Hz"], a: ["Lydstyrke", 0, 10, 1] }, start: { f: 400, a: 6 }, tid: () => Infinity,
  verdi: o => ({ frekvens: o.f, svingetid: 1000 / o.f, bolgelengde: 340 / o.f, styrke: o.a }),
  les: o => [["Svingetid", en(1000 / o.f, 2) + " ms"], ["Bølgelengde i luft", en(340 / o.f, 2) + " m"], ["Tonen er", o.a === 0 ? "helt stille" : (o.f < 300 ? "mørk" : o.f < 900 ? "middels høy" : "lys") + " og " + (o.a < 4 ? "svak" : o.a < 8 ? "tydelig" : "sterk")]],
  tegn: (h, o, t) => {
    const w = 2 * PI * (.35 + o.f / 1400), fa = w * t, A = o.a / 10, x0 = 118, B = 246, midt = 96, H = 74, y = x => midt - 56 * A * sin(2 * PI * o.f * .01 * (x - x0) / B - fa), g = kulef(h, "#5b8def"), lam = klem(1.7 * 34000 / o.f * .62, 11, 210), k = 2 * PI / lam;
    const luft = alle(300, i => { const q = i => { const z = Math.abs(sin(i * 12.9898) * 43758.5453); return z - Math.floor(z); }, x = 98 + (i + q(i)) / 300 * 268, s = klem(lam * .16, 1, 9) * A * sin(k * (x - 98) - fa); return `<circle cx="${r1(x + s)}" cy="${r1(196 + q(i + 700) * 52)}" r="2.1"/>`; });
    return boks(x0 - 8, midt - H - 8, B + 16, 2 * H + 16, 12, h.lin(["#4a5474", "#2b3150"]), "#171b30", 2) + h.klipp(`<rect x="${x0}" y="${midt - H}" width="${B}" height="${2 * H}" rx="7"/>`, boks(x0, midt - H, B, 2 * H, 7, h.rad(["#12402f", "#0a2a20", "#061a15"], { x: .5, y: .4, r: .8 })) + `<g stroke="#2f7a5d" stroke-width="1" opacity=".55">${alle(9, i => `<path d="M${r1(x0 + B * (i + 1) / 10)} ${midt - H}v${2 * H}"/>`)}${alle(5, i => `<path d="M${x0} ${r1(midt - H + 2 * H * (i + 1) / 6)}h${B}"/>`)}</g>` + strek(funk(x0, x0 + B, Math.min(420, 60 + Math.round(o.f / 5)), y), "#39ff9c", 6, `opacity=".22"`) + strek(funk(x0, x0 + B, Math.min(420, 60 + Math.round(o.f / 5)), y), "#8dffc6", 2.4)) +
      `<path d="M${x0 + 4} ${midt - H + 6}H${x0 + B - 40}" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/>` + txt(x0 + B - 6, midt + H - 7, "10 ms", { s: 13, f: "#9ff0cb", a: "end" }) + strek(`M${x0 + 8} ${midt + H - 11}H${x0 + B - 52}`, "#9ff0cb", 1.4) +
      `<g fill="${g}">${luft}</g>` + `<path d="M110 60C70 60 44 80 44 132" fill="none" stroke="#2b3150" stroke-width="3"/>` + hoyttaler(h, 62, 190, 1.25, A * sin(-fa));
  }
});
const fjellvegg = h => `<path d="M380 0H330Q318 22 326 44Q306 58 312 86Q296 100 302 128Q288 144 294 172Q282 190 286 216L380 216Z" fill="${h.lin(["#a9a3b8", "#837b97", "#5f5876"], 60)}" stroke="#4a4460" stroke-width="2" stroke-linejoin="round"/><path d="M326 44L346 60L340 92L358 112M312 86L330 100L322 132L342 156M302 128L318 144L312 176L330 200M346 60L372 66M330 100L352 98M318 144L346 140" fill="none" stroke="#4a4460" stroke-width="1.6" opacity=".6" stroke-linejoin="round"/><path d="M330 2Q321 22 329 42Q311 60 316 84L324 90Q318 64 338 46Q330 24 340 2Z" fill="#fff" opacity=".22"/>`;
bilde("ekko", {
  navn: "Ekko", b: 380, h: 256, bunn: "himmel",
  deler: {
    roper: ["den som roper", [70, 160], [8, 74, "start"], "Stemmebåndene svinger og lager lyd."],
    ut: ["lyden går ut", [176, 104], [146, 34], "Lyden går omtrent 340 meter hvert sekund."],
    vegg: ["fjellveggen", [318, 84], [300, 22, "end"], "En stor, hard flate kaster lyden tilbake. Det heter refleksjon."],
    tilbake: ["ekkoet kommer tilbake", [186, 196], [184, 242], "Lyden går fram og tilbake. Kommer ekkoet etter 2 sekunder, er fjellet 340 meter unna."]
  },
  tegn: (h, o) => {
    const ro = stille(o), front = (x, y, r, v, f, n = 1) => { const a = v ? [150, 210] : [-30, 30]; return strek(bue(x, y, r, a[0], a[1]), f, 3.6 - r / 90); };
    const ut = alle(4, i => { const s = `<path d="${bue(-34, 0, 34, -34, 34)}" fill="none" stroke="${ROD}" stroke-width="3.2" stroke-linecap="round"/>`; return !ro && h.anim ? h.folg("M112 124H296", s, { v: 3.2, d: i * .8 }) : front(76, 124, 44 + i * 48, 0, ROD); }), inn = alle(4, i => { const s = `<path d="${bue(34, 0, 34, 146, 214)}" fill="none" stroke="${BLA}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="7 5"/>`; return !ro && h.anim ? h.folg("M290 176H112", s, { v: 3.2, d: i * .8 }) : strek(bue(326, 176, 48 + i * 46, 160 + i * 2, 200 - i * 2), BLA, 3.2, `stroke-dasharray="7 5"`); });
    return h.pynt(`<circle cx="42" cy="34" r="17" fill="${h.rad(["#fff7c2", "#ffd23f"])}"/><path d="M0 170L46 128L84 156L128 112L176 158L214 136L260 172V220H0Z" fill="#c4d6ea"/><path d="M128 112L142 126L132 130L122 124L114 126ZM46 128L56 137L46 140L38 136Z" fill="#fff"/><path d="M0 176Q90 156 190 174T380 176V256H0Z" fill="${h.lin(["#a9d98a", "#6fb353", "#4f8f3c"])}"/>${alle(26, i => { const x = h.r.tall() * 280, y = 186 + h.r.tall() * 60; return `<path d="M${r1(x)} ${r1(y)}q1 -5 -1 -8M${r1(x)} ${r1(y)}q2 -4 4 -6" stroke="#3d7a2c" stroke-width="1.3" fill="none" stroke-linecap="round"/>`; })}`) +
      h.d("vegg", fjellvegg(h)) + h.d("ut", ut + (ro || !h.anim ? pil(230, 124, 278, 124, ROD, 3) : "")) + h.d("tilbake", inn + (ro || !h.anim ? pil(150, 176, 112, 176, BLA, 3) : "")) +
      h.d("roper", person(h, { x: 62, y: 134, s: .92, hud: "#f2c6a0", har: "#c9772b", frisyre: "hestehale", genser: "#d9485f", munn: "rop", blikk: 1.2 }) + flytt(40, 146, `<path d="M0 20Q-14 6 2 -10L10 -4Q4 6 12 16Z" fill="#f2c6a0" stroke="#a36a43" stroke-width="1.5" stroke-linejoin="round"/>`, -14, .8) + flytt(84, 146, `<path d="M0 20Q14 6 -2 -10L-10 -4Q-4 6 -12 16Z" fill="#f2c6a0" stroke="#a36a43" stroke-width="1.5" stroke-linejoin="round"/>`, 14, .8));
  }
});
const fisk = (h, x, y, s, f, v = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${v * s} ${s})"><path d="M-14 0Q-20 -8 -25 -8Q-22 0 -25 8Q-20 8 -14 0Z" fill="${h.mork(f, .15)}"/><path d="M-16 0Q-4 -11 10 -6Q17 -3 18 0Q17 4 10 6Q-4 10 -16 0Z" fill="${f}" stroke="${h.mork(f, .4)}" stroke-width="1.2"/><circle cx="12" cy="-1.5" r="1.6" fill="#1d1a2f"/><path d="M6 -5Q3 0 6 5" fill="none" stroke="${h.mork(f, .4)}" stroke-width="1"/></g>`;
sim("ekkolodd", {
  navn: "Ekkolodd: lyden måler dybden", b: 380, h: 270,
  bunn: "hav", styr: { d: ["Dybde", 30, 300, 15, "m"] }, start: { d: 150 }, tid: o => 2 * o.d / 1500 * 10,
  verdi: o => ({ dybde: o.d, tid: 2 * o.d / 1500 }),
  les: (o, t) => [["Tid fram og tilbake", en(2 * o.d / 1500, 3) + " s"], ["Lydfart i sjøvann", "1500 m/s"], ["Lyden har gått", tall(Math.round(Math.min(2 * o.d, t / 10 * 1500))) + " m"]],
  tegn: (h, o, t) => {
    const Y = m => 74 + m * .57, b = Y(o.d), gaatt = t / 10 * 1500, ned = gaatt < o.d, dyp = ned ? gaatt : Math.max(0, 2 * o.d - gaatt), y = Y(dyp), bunn = x => b + 5 * sin(x / 26) * cos(x / 71) * Math.min(1, Math.abs(x - 170) / 60), igang = t > 0 && gaatt < 2 * o.d;
    const front = r => strek(bue(170, 78, r, 66, 114), ned ? "#fff" : "#ffe58a", 3), fr = ned ? alle(3, i => { const r = y - 78 - i * 9; return r > 6 ? strek(bue(170, 78, r, 90 - 24, 90 + 24), "#ffffff", 3 - i * .7, `opacity="${1 - i * .3}"`) : ""; }) : alle(3, i => { const yy = y + i * 9; return yy < b ? strek(bue(170, 2 * b - 78, 2 * b - 78 - yy, -90 - 14, -90 + 14), "#ffd86b", 3 - i * .7, `opacity="${1 - i * .3}" stroke-dasharray="7 4"`) : ""; });
    return boks(0, 0, 380, 76, 0, h.lin(["#dff1ff", "#f7fcff"])) + boks(0, 74, 380, 196, 0, h.lin(["#6cc6e6", "#2b86bd", "#12517f", "#0b2f55"])) + flate(funk(0, 380, 40, bunn) + "V270H0Z", h.lin(["#d8b98a", "#9c7a4e"]), "#7d5f3a", 2) + alle(12, i => ring(20 + i * 31.7, bunn(20 + i * 31.7) + 9 + (i * 7 % 9), 2.2 + i % 3, "#b8956a", "#7d5f3a", 1)) +
      `<path d="M170 78L${r1(170 - (b - 78) * .42)} ${r1(b)}H${r1(170 + (b - 78) * .42)}Z" fill="#fff" opacity=".1"/>` + (o.d > 60 ? fisk(h, 246, Y(o.d * .45), .9, "#b9c6d6") + fisk(h, 274, Y(o.d * .45) + 12, .8, "#a9b8cb") + fisk(h, 60, Y(o.d * .62), .9, "#e39a5c", -1) : "") + (igang ? fr : "") +
      strek(funk(0, 380, 60, x => 75 + 2 * sin(x / 14 + t * 2)), "#eafaff", 2.6) +
      `<path d="M96 56H250Q240 82 226 84H122Q104 78 96 56Z" fill="${h.lin(["#e8503a", "#a92b1a"])}" stroke="#6e180c" stroke-width="2" stroke-linejoin="round"/><path d="M98 61H248" stroke="#fff" stroke-width="3"/><path d="M130 56V34H188L196 56Z" fill="${h.lin(["#ffffff", "#dbe3ee"])}" stroke="#7d879f" stroke-width="1.8" stroke-linejoin="round"/><path d="M138 41H152V50H138ZM158 41H181L185 50H158Z" fill="#7cc6ea" stroke="#4b7f9e" stroke-width="1.2"/><path d="M160 34V12M160 18L146 34M160 18L176 34" stroke="#59627a" stroke-width="1.8"/><path d="M160 12L174 16L160 20Z" fill="#e8503a"/><path d="M160 84H180L176 90H164Z" fill="#2b3150"/>` +
      `<g>${dpil(352, 78, 352, b - 3, "#fff", 2.4)}${txt(346, (76 + b) / 2 + 5, o.d + " m", { f: "#fff", a: "end", s: 16, halo: "#12517f" })}</g>`;
  }
});
const ambulanse = h => `<g><path d="M-46 14V-22Q-46 -27 -41 -27H16Q22 -27 25 -22L36 -5L45 -2Q49 0 49 5V14Z" fill="${h.lin(["#fffbe0", "#ffe14a", "#e6b51d"])}" stroke="#8a6a08" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 -21H18L29 -4H12Z" fill="#8fd0ee" stroke="#4b7f9e" stroke-width="1.4"/><path d="M-46 0H49V6H-46Z" fill="#e23b2e"/><path d="M-40 -20H4V-5H-40Z" fill="#fff" opacity=".65"/><path d="M-22 -18V-7M-27.5 -12.5H-16.5" stroke="#e23b2e" stroke-width="4"/><rect x="-6" y="-33" width="18" height="6" rx="2.5" fill="#2f7bff" stroke="#143f8f" stroke-width="1.2"/><g fill="#2b2838" stroke="#15131f" stroke-width="1.4"><circle cx="-27" cy="15" r="9"/><circle cx="30" cy="15" r="9"/></g><circle cx="-27" cy="15" r="4" fill="#c9cfdd"/><circle cx="30" cy="15" r="4" fill="#c9cfdd"/></g>`;
const lytter = (h, x, y, o, s = .52) => person(h, { x, y, s, ...o });
sim("doppler", {
  navn: "Dopplereffekten: en ambulanse kjører forbi", b: 380, h: 268, bunn: "gress",
  styr: { u: ["Farten til ambulansen", 0, 100, 5, "m/s"], f: ["Frekvensen til sirenen", 400, 1200, 50, "Hz"] }, start: { u: 60, f: 800 }, tid: () => Infinity,
  verdi: o => ({ foran: o.f * 340 / (340 - o.u), bak: o.f * 340 / (340 + o.u), fart: o.u }),
  les: o => [["Bak bilen høres", tall(Math.round(o.f * 340 / (340 + o.u))) + " Hz"], ["Sirenen sender ut", tall(o.f) + " Hz"], ["Foran bilen høres", tall(Math.round(o.f * 340 / (340 - o.u))) + " Hz"]],
  tegn: (h, o, t) => {
    // Vi ser bilen stå midt i bildet. Bølgene blir laget der bilen var, og vokser med lydfarten
    const x0 = 190, y0 = 128, c = 44, m = o.u / 340, T0 = 23 / c * 800 / o.f, fase = (t % T0) / T0, n = 14;
    const r = alle(n, i => { const a = (i + fase) * T0, R = c * a, x = x0 - m * R; return R > 250 || R < 3 ? "" : `<circle cx="${r1(x)}" cy="${y0}" r="${r1(R)}" fill="none" stroke="#b52c16" stroke-width="2.2" opacity="${r1(Math.max(.25, 1 - R / 260))}"/>`; }), sk = ((-m * c * t * 3) % 40 + 40) % 40;
    return h.klipp(`<rect width="380" height="268"/>`, `<rect y="0" width="380" height="268" fill="${h.lin(["#d6efc4", "#b9e09f"])}"/><rect y="98" width="380" height="66" fill="${h.lin(["#7c8296", "#646a80"])}"/><path d="M0 100H380M0 162H380" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M${r1(sk - 40)} 131H420" stroke="#fff" stroke-width="3" stroke-dasharray="22 18" opacity=".85"/>` + r) +
      flytt(x0, y0, ambulanse(h)) + ring(x0 + 3, y0 - 30, 11, h.rad([["#9fd0ff", 0, .8], ["#2f7bff", 1, 0]], { x: .5, y: .5, r: .5 })) + (o.u ? pil(x0 + 54, y0, x0 + 58 + o.u * .42, y0, ORA, 4, { halo: "#fff" }) : "") +
      lytter(h, 36, 206, { hud: "#8a5a3a", har: "#241812", frisyre: "kroll", genser: "#7a4fc9" }) + lytter(h, 344, 206, { hud: "#f4cfae", har: "#c9a25a", frisyre: "kort", genser: "#2b8f7a", briller: true }) +
      txt(100, 222, "lengre bølger", { s: 14, halo: "#fff" }) + txt(100, 240, "dypere tone", { s: 14, halo: "#fff", f: "#1d5fd6" }) + txt(280, 222, "kortere bølger", { s: 14, halo: "#fff" }) + txt(280, 240, "lysere tone", { s: 14, halo: "#fff", f: "#b52c16" });
  }
});
const jetfly = h => `<path d="M-46 -3L-52 -20H-42L-28 -6Q14 -9 34 -5Q50 -2 56 2Q48 7 30 8H-34Q-46 8 -46 -3Z" fill="${h.lin(["#ffffff", "#c9d1e0", "#8a94ac"])}" stroke="#59627a" stroke-width="1.8" stroke-linejoin="round"/><path d="M28 -5Q36 -11 42 -3Z" fill="#5fb6e2" stroke="#3b6f8d" stroke-width="1.2"/><path d="M8 3L-24 18H-36L-18 3Z" fill="${h.lin(["#aeb8cc", "#737d95"])}" stroke="#59627a" stroke-width="1.6" stroke-linejoin="round"/><path d="M-46 -1H-54V6H-46Z" fill="#59627a"/>`;
sim("overlyd", {
  navn: "Fra under til over lydfarten", b: 380, h: 270, bunn: "himmel",
  styr: { m: ["Farten til flyet i forhold til lyden (Mach)", 0, 2, .1] }, start: { m: .8 }, tid: () => Infinity,
  verdi: o => ({ mach: o.m, fart: 340 * o.m, vinkel: o.m > 1 ? gr(Math.asin(1 / o.m)) : 0 }),
  les: o => [["Fart", tall(Math.round(340 * o.m)) + " m/s"], ["Det er", o.m < 1 ? "under lydfarten" : o.m === 1 ? "akkurat lydfarten" : "over lydfarten"], ["Lydbølgene foran", o.m === 0 ? "ligger jevnt" : o.m < 1 ? "presses sammen" : o.m === 1 ? "hoper seg opp" : "finnes ikke"]],
  tegn: (h, o, t) => {
    const x0 = 268, y0 = 96, c = 40, T0 = .5, fase = (t % T0) / T0, r = alle(24, i => { const R = c * (i + fase) * T0, x = x0 - o.m * R; return R < 2 || x + R < -10 ? "" : `<circle cx="${r1(x)}" cy="${y0}" r="${r1(R)}" fill="none" stroke="#1f63b8" stroke-width="1.8" opacity=".55"/>`; }), v = o.m > 1 ? Math.asin(1 / o.m) : 0, L = 400;
    const kegle = o.m > 1 ? strek(`M${r1(x0 - L * cos(v))} ${r1(y0 - L * sin(v))}L${x0} ${y0}L${r1(x0 - L * cos(v))} ${r1(y0 + L * sin(v))}`, ROD, 4) : o.m === 1 ? strek(`M${x0} -10V228`, ROD, 4) : "";
    return h.klipp(`<rect width="380" height="270"/>`, `<g fill="#fff" opacity=".8"><path d="M40 60q4 -14 18 -11q8 -12 21 -5q15 -3 16 10q10 3 8 10h-61q-8 0 -2 -4Z"/><path d="M300 190q4 -12 15 -10q6 -10 18 -4q13 -3 14 8q9 3 7 9h-52q-7 0 -2 -3Z"/></g>` + r + kegle + `<path d="M0 236Q100 224 200 236T380 234V270H0Z" fill="${h.lin(["#9ad07a", "#5d9f48"])}"/>`) +
      flytt(x0 - 50, y0, jetfly(h)) + (o.m ? pil(x0 + 12, y0, x0 + 16 + o.m * 38, y0, ORA, 4, { halo: "#fff" }) : "") + lytter(h, 92, 216, { hud: "#e3a77a", har: "#3a2418", frisyre: "langt", genser: "#d9485f" }, .42) + (o.m > 1 ? txt(250, 256, "Smellet høres når kjeglen treffer bakken", { s: 13, halo: "#fff" }) : "");
  }
});
const VANN = [[-1.1, "#1a5c94"], [-.55, "#2a7ab5"], [-.05, "#4a9fd2"], [.5, "#8ccdea"], [1.05, "#d9f3fb"]];
sim("interferens", {
  navn: "Interferens: to bølger møtes", b: 380, h: 252, bunn: "hav",
  styr: { l: ["Bølgelengde", 2.5, 6, .5, "cm"], d: ["Avstand mellom kildene", 4, 12, 1, "cm"], p: ["Flytt punktet P", -9, 9, .5, "cm"] }, start: { l: 3, d: 8, p: 3 }, tid: () => Infinity,
  verdi: o => { const a = hyp(24, o.p + o.d / 2), b = hyp(24, o.p - o.d / 2); return { veiforskjell: Math.abs(a - b), bolger: Math.abs(a - b) / o.l, sterk: Math.abs(cos(PI * (a - b) / o.l)) }; },
  les: o => { const v = SIM.interferens.verdi(o); return [["Veiforskjell", en(v.veiforskjell) + " cm"], ["I bølgelengder", en(v.bolger, 2)], ["I punktet P", v.sterk > .9 ? "sterk bølge" : v.sterk < .3 ? "nesten stille" : "middels bølge"]]; },
  tegn: (h, o, t) => {
    const s = 11, d = 4, nx = 96, ny = 64, x0 = 46, m = 126, y1 = m - o.d / 2 * s, y2 = m + o.d / 2 * s, k = 2 * PI / (o.l * s), w = 2 * PI * .9 * t, V = new Float32Array(nx * ny), D = r => cos(k * r - w) * Math.min(1.1, 9 / Math.sqrt(r + 40)) * 1.35;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * d - x0; V[j * nx + i] = D(hyp(x, j * d - y1)) + D(hyp(x, j * d - y2)); }
    const px = x0 + 24 * s, py = m - o.p * s, hode = (x, y) => ring(x, y, 9, h.rad(["#ffd9a3", "#ef9a34", "#a85f12"]), "#5c3208", 1.8) + ring(x, y, 3.4, "#5c3208"), a = hyp(24, o.p + o.d / 2), b = hyp(24, o.p - o.d / 2);
    const bak = `<rect width="380" height="252" fill="#10436f"/>` + felt(V, nx, ny, d, VANN), nr = [[y1, "#ffd23f", b, "r₁"], [y2, "#ff9c86", a, "r₂"]];
    return h.klipp(`<rect width="380" height="252"/>`, bak) + nr.map(([y, f]) => strek(`M${x0} ${r1(y)}L${px} ${r1(py)}`, "#0b2f55", 5, `opacity=".55"`) + strek(`M${x0} ${r1(y)}L${px} ${r1(py)}`, f, 2.6)).join("") + nr.map(([y, f, l], i) => { const q = .42, x = x0 + (px - x0) * q, yy = y + (py - y) * q; return txt(x, yy + (i ? 19 : -9), tall(Math.round(l * 10) / 10) + " cm", { f, halo: "#0b2f55", s: 14 }); }).join("") +
      hode(x0, y1) + hode(x0, y2) + ring(px, py, 8, "#fff", INK, 2.4) + txt(px, py + 4.8, "P", { s: 13, v: 800 }) + (() => { const st = SIM.interferens.verdi(o).sterk; return strek(`M${px + 22} ${r1(py - 26 * st)}V${r1(py + 26 * st)}`, "#fff", 6) + strek(`M${px + 22} ${r1(py - 26 * st)}V${r1(py + 26 * st)}`, GRONN, 3.4); })();
  }
});
// Bølge gjennom en åpning (Huygens' prinsipp): komplekse amplituder, husket for siste valg
let difHusk = null;
sim("diffraksjon", {
  navn: "Bølger gjennom en åpning (diffraksjon)", b: 380, h: 252, bunn: "hav",
  styr: { w: ["Bredden på åpningen", 1, 16, 1, "cm"], l: ["Bølgelengde", 2, 6, .5, "cm"] }, start: { w: 3, l: 3 }, tid: () => Infinity,
  verdi: o => ({ forhold: o.w / o.l, bredde: o.w, bolgelengde: o.l, vinkel: o.l < o.w ? gr(Math.asin(o.l / o.w)) : 90 }),
  les: o => [["Åpningen er", en(o.w / o.l) + (o.w === o.l ? " bølgelengde" : " bølgelengder")], ["Bølgene bak åpningen", o.w / o.l <= 1.2 ? "sprer seg ut til alle sider" : o.w / o.l <= 3 ? "sprer seg en god del" : "går mest rett fram"]],
  tegn: (h, o, t) => {
    const s = 11, d = 4, nx = 96, ny = 64, xb = 116, m = 126, k = 2 * PI / (o.l * s), w = 2 * PI * .9 * t, nk = o.w + "|" + o.l;
    if (!difHusk || difHusk.nk !== nk) { const M = Math.max(6, Math.round(o.w * 2.4)), Re = new Float32Array(nx * ny), Im = new Float32Array(nx * ny), ds = o.w * s / M, N = 1 / Math.sqrt(o.l * s); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * d - xb; if (x < 0) continue; let a = 0, b = 0; for (let q = 0; q < M; q++) { const y = j * d - m + o.w * s / 2 - (q + .5) * ds, r = Math.max(4, hyp(x, y)), g = N * ds * (.5 + .5 * x / r) / Math.sqrt(r), f = k * r - PI / 4; a += g * cos(f); b += g * sin(f); } Re[j * nx + i] = a; Im[j * nx + i] = b; } difHusk = { nk, Re, Im }; }
    const V = new Float32Array(nx * ny), c = cos(w), z = sin(w); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * d - xb, q = j * nx + i; V[q] = x < 0 ? 1.25 * cos(k * x - w) : 1.6 * (difHusk.Re[q] * c + difHusk.Im[q] * z); }
    const a = o.w * s / 2, G = h.lin(["#c3bccb", "#8b8399", "#5f5876"], 0), mur = (y, hh) => hh > 0 ? boks(xb - 8, y, 16, hh, 4, G, "#413b55", 1.8) + alle(Math.floor(hh / 16), i => strek(`M${xb - 7} ${r1(y + 14 + i * 16)}q8 3 14 0`, "#413b55", 1, `opacity=".5"`)) : "";
    return h.klipp(`<rect width="380" height="252"/>`, `<rect width="380" height="252" fill="#10436f"/>` + felt(V, nx, ny, d, VANN)) + mur(-6, m - a + 6) + mur(m + a, 258 - m - a) + pil(18, 26, 74, 26, ORA, 4, { halo: "#fff" }) + (o.w > 1 ? dpil(xb, m - a + 2, xb, m + a - 2, "#fff", 2.4) : "") + txt(xb + 14, m + 5, o.w + " cm", { a: "start", halo: "#fff", s: 14 });
  }
});
sim("staaende", {
  navn: "Stående bølger på en streng", b: 380, h: 220, bunn: "varm",
  styr: { n: ["Antall buker", 1, 6, 1], v: ["Bølgefarten på strengen", 100, 400, 20, "m/s"] }, start: { n: 2, v: 260 }, tid: () => Infinity,
  verdi: o => ({ bolgelengde: 1.3 / o.n, frekvens: o.n * o.v / 1.3, knuter: o.n + 1 }),
  les: o => [["Bølgelengde", en(1.3 / o.n, 2) + " m"], ["Frekvens", tall(Math.round(o.n * o.v / 1.3)) + " Hz"], ["Knuter", o.n + 1]],
  tegn: (h, o, t) => {
    const x0 = 34, x1 = 346, L = x1 - x0, y0 = 96, A = 46 - o.n * 2.6, u = cos(2 * PI * t * .55), f = (k, s = 1) => funk(x0, x1, 96, x => y0 - s * A * k * sin(o.n * PI * (x - x0) / L)), sad = x => `<path d="M${x - 9} 128L${x - 4} ${y0 - 2}Q${x} ${y0 - 7} ${x + 4} ${y0 - 2}L${x + 9} 128Z" fill="${h.lin(["#fff8e6", "#e4d2a6"], 0)}" stroke="#9a8147" stroke-width="1.6" stroke-linejoin="round"/>`;
    return `<rect x="-4" y="126" width="388" height="58" fill="${h.lin(["#e0a45f", "#b8752f", "#8c5520"])}" stroke="#6b3f14" stroke-width="2"/>${alle(5, i => strek(`M0 ${135 + i * 10}Q95 ${131 + i * 10 + (i % 2) * 5} 190 ${136 + i * 10}T380 ${134 + i * 10}`, "#7a4a19", 1.2, `opacity=".45"`))}<path d="M0 129H380" stroke="#ffe0b0" stroke-width="2" opacity=".7"/>` +
      `<path d="${f(1)}L${linjer(fra(97, i => { const x = x1 - L * i / 96; return [x, y0 + A * sin(o.n * PI * (x - x0) / L)]; })).slice(1)}Z" fill="#6b5cff" opacity=".13" fill-rule="evenodd"/>` + strek(f(1), "#6b5cff", 1.6, `stroke-dasharray="5 5" opacity=".7"`) + strek(f(1, -1), "#6b5cff", 1.6, `stroke-dasharray="5 5" opacity=".7"`) +
      sad(x0) + sad(x1) + strek(`M0 ${y0 + 2}L${x0} ${y0 - 3}M${x1} ${y0 - 3}L380 ${y0 + 2}`, "#59627a", 3) + strek(f(u), "#3b3f52", 5) + strek(f(u), "#e9edf5", 2.4) +
      alle(o.n + 1, i => ring(x0 + L * i / o.n, y0, 5.5, "#fff", ROD, 3)) + txt(x0 + L / o.n / 2, 28, "buk", { f: "#4a35c9", halo: "#fff", s: 15 }) + strek(`M${r1(x0 + L / o.n / 2)} 33V${r1(y0 - A - 5)}`, "#4a35c9", 1.6) + txt(x0 + L / o.n * (o.n > 1 ? 1 : 0) + (o.n > 1 ? 0 : 6), 28, "knute", { f: "#b52c16", halo: "#fff", s: 15, a: o.n > 1 ? "middle" : "start" }) + strek(`M${r1(x0 + L / o.n * (o.n > 1 ? 1 : 0))} 33V${y0 - 10}`, "#b52c16", 1.6) +
      dpil(x0, 204, x1, 204, INK, 2.2) + `<rect x="152" y="194" width="76" height="20" fill="#fffaf1"/>` + txt(190, 209, "0,65 m", { s: 15 });
  }
});
/* ================= LYS ================= */
const laser = (h, x, y, v = 0, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(v)}) scale(${s})"><rect x="-52" y="-10" width="46" height="20" rx="4" fill="${h.lin(["#6d7894", "#3a425e", "#222842"])}" stroke="#14182b" stroke-width="1.6"/><rect x="-8" y="-6" width="8" height="12" rx="2" fill="${h.lin(["#eef1f7", "#9aa3b9"])}" stroke="#14182b" stroke-width="1.3"/><path d="M-46 -6H-14" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/><circle cx="-40" cy="2" r="2.6" fill="#ff5a45"/></g>`;
const straale = (d, f, b = 3, o = 1) => o < .02 ? "" : strek(d, f, b + 5, `opacity="${r1(.25 * o * 100) / 100}"`) + strek(d, f, b, `opacity="${Math.round(o * 100) / 100}"`) + (o > .5 ? strek(d, "#fff", Math.max(.8, b * .32), `opacity=".8"`) : "");
sim("dobbeltspalte", {
  navn: "Dobbeltspalten: lys er bølger", b: 380, h: 286, bunn: "natt",
  styr: { l: ["Bølgelengde", 400, 700, 10, "nm"], d: ["Avstand mellom spaltene", .1, .3, .02, "mm"], a: ["Avstand til skjermen", 1, 3, .5, "m"] }, start: { l: 630, d: .1, a: 2 },
  verdi: o => ({ avstand: o.l * 1e-6 * o.a / o.d * 1e3, vinkel: gr(Math.asin(o.l * 1e-6 / o.d)) }),
  les: o => [["Fra lysflekk til lysflekk", en(o.l * 1e-3 * o.a / o.d) + " mm"], ["Fargen er", fargenavn(o.l)]],
  tegn: (h, o) => {
    const f = nmFarge(o.l), dy = o.l * 1e-3 * o.a / o.d, S = 8, I = y => { const a = PI * .035 * y / (o.l * 1e-3 * o.a), e = Math.abs(a) < 1e-6 ? 1 : (sin(a) / a) ** 2; return cos(PI * y / dy) ** 2 * e; }, E = y => { const a = PI * .035 * y / (o.l * 1e-3 * o.a); return Math.abs(a) < 1e-6 ? 1 : (sin(a) / a) ** 2; };
    const cx = 190, B = 340, n = 136, str = boks(cx - B / 2, 196, B, 46, 3, h.lin(fra(n + 1, i => [f, i / n, Math.round(Math.min(1, I((i / n - .5) * B / S) * 1.1) * 100) / 100]), 0));
    const xs = 128, xp = 318, my = 88, px = 3.6, M = Math.floor(19 / dy), straal = fra(2 * M + 1, i => i - M).map(q => { const y = my + q * dy * px; return strek(`M${xs + 4} ${my}L${xp} ${r1(y)}`, f, 2.2, `opacity="${Math.round((.2 + .75 * E(q * dy)) * 100) / 100}"`) + oval(xp + 3, y, 3.4, 5, f, "", 0, `opacity="${Math.round((.25 + .75 * E(q * dy)) * 100) / 100}"`) + (q ? "" : oval(xp + 3, y, 1.8, 3, "#fff")); }).join("");
    const pl = h.lin(["#c5ccdd", "#7d879f", "#4c5670"], 0), sp = Math.max(5, o.d * 60);
    return strek(`M54 ${my}H${xs}`, f, 14, `opacity=".25"`) + strek(`M54 ${my}H${xs}`, f, 7) + strek(`M54 ${my}H${xs}`, "#fff", 2, `opacity=".8"`) + laser(h, 62, my) + `<path d="M${xp} 10L${xp + 18} 22V170L${xp} 158Z" fill="${h.lin(["#5a5a80", "#3c3b63"], 0)}" stroke="#8b8cb0" stroke-width="1.6" stroke-linejoin="round"/>` + straal +
      alle(4, i => [-1, 1].map(s => strek(bue(xs + 3, my + s * sp / 2, 10 + i * 9, -48, 48), "#fff", 1.4, `opacity="${.55 - i * .12}"`)).join("")) +
      [[14, my - sp / 2 - 2.4], [my - sp / 2 + 2.4, my + sp / 2 - 2.4], [my + sp / 2 + 2.4, 162]].map(([a, b]) => boks(xs - 3, a, 6, b - a, 1, pl, "#232a42", 1)).join("") +
      dpil(xs + 6, 177, xp, 177, "#cfd2f5", 1.8) + `<rect x="194" y="166" width="54" height="20" fill="#262158"/>` + txt(221, 182, tall(o.a) + " m", { f: "#fff" }) +
      boks(cx - B / 2 - 4, 192, B + 8, 54, 7, "#0c0a1f", "#8b8cb0", 1.6) + str + strek(`M${cx - B / 2} 254H${cx + B / 2}`, "#cfd2f5", 1.6) + alle(9, i => { const mm = (i - 4) * 5, x = cx + mm * S; return strek(`M${x} 254v6`, "#cfd2f5", 1.6) + txt(x, 275, (mm < 0 ? "−" + -mm : mm) + (i === 8 ? " mm" : ""), { s: 13, f: "#fff" }); });
  }
});
bilde("lysstraler", {
  navn: "Lys og skygge", b: 380, h: 250, bunn: "natt",
  deler: {
    lyskilde: ["lyskilden", [42, 110], [10, 40, "start"], "Noe som lager lys selv. Sola og en lampe er lyskilder."],
    straaler: ["lysstråler", [112, 72], [112, 26], "Lyset går i rette linjer. Derfor kommer det ikke rundt ballen."],
    ting: ["ballen", [176, 112], [176, 222], "Ballen slipper ikke lys gjennom. Den er ugjennomsiktig."],
    skygge: ["kjerneskyggen", [342, 112], [318, 122, "end"], "Hit kommer det ikke noe lys fra lampen."],
    halv: ["halvskyggen", [341, 172], [312, 214, "end"], "Hit kommer det bare noe av lyset fra lampen. Kanten av skyggen blir myk."],
    skjerm: ["veggen", [352, 28], [330, 24, "end"], "Skyggen faller på veggen bak."]
  },
  tegn: h => {
    // Lampen er en kule med radius rl i (lx, my), ballen har radius rb i (bx, my). Tangentene gir kjerne- og halvskygge
    const my = 110, lx = 42, rl = 15, bx = 176, rb = 36, sx = 332, D = bx - lx, ya = Math.asin((rb - rl) / D), ib = Math.asin((rb + rl) / D), ky = my + rl / cos(ya) + (sx - lx) * Math.tan(ya), hy = my - rl / cos(ib) + (sx - lx) * Math.tan(ib), kj = ky - my, ha = hy - my;
    const stro = (y0, y1, o) => strek(`M${lx} ${r1(y0)}L${sx} ${r1(y1)}`, "#ffe58a", 1.8, `opacity="${o}"`), t1 = s => { const nx = -sin(ya) * -1, x = bx + rb * sin(-ya) , y = rb * cos(ya); return [x, my + s * y]; };
    const beam = `<path d="M${lx} ${my}L${sx} -90V${r1(my - ha)}L${r1(bx - rb * sin(ib))} ${r1(my - rb * cos(ib))}L${lx} ${my - rl}ZM${lx} ${my}L${sx} 320V${r1(my + ha)}L${r1(bx - rb * sin(ib))} ${r1(my + rb * cos(ib))}L${lx} ${my + rl}Z" fill="#ffe58a" opacity=".16"/>`;
    return h.pynt(`<rect y="214" width="380" height="36" fill="${h.lin(["#3a3470", "#221d4a"])}"/>`) + h.d("skjerm", `<path d="M${sx} 6L${sx + 26} 22V228L${sx} 212Z" fill="${h.lin(["#fff3c4", "#f4dfa0", "#cdb87a"])}" stroke="#a08c50" stroke-width="1.8" stroke-linejoin="round"/>`) +
      h.klipp(`<rect y="0" width="${sx + 12}" height="214"/>`, beam) + h.d("halv", oval(sx + 12, my + 7, 10, ha, "#6b5f7a", "", 0, `opacity=".62"`)) + h.d("skygge", oval(sx + 12, my + 7, 8.5, kj, "#171331")) +
      h.d("straaler", stro(my - 12, my - 230, .55) + stro(my - 14, my - 165, .75) + stro(my + 12, my + 165, .75) + strek(`M${lx} ${my + rl}L${sx} ${r1(my - ha)}M${lx} ${my - rl}L${sx} ${r1(my + ha)}`, "#ffd23f", 2.2) + strek(`M${lx} ${my - rl}L${sx} ${r1(my - kj)}M${lx} ${my + rl}L${sx} ${r1(my + kj)}`, "#ffb02e", 2.2) + pil(lx + 40, my - 38, lx + 78, my - 63, "#ffd23f", 2) + pil(lx + 40, my + 38, lx + 78, my + 63, "#ffd23f", 2)) +
      h.d("ting", ring(bx, my, rb, h.rad([["#ffb3a3", 0], ["#e8482f", .5], ["#8a1f10", 1]], { x: .2, y: .42, r: .8 }), "#6b160a", 1.8) + `<path d="M${bx - 30} ${my - 19}Q${bx} ${my - 4} ${bx + 30} ${my - 19}M${bx - 30} ${my + 19}Q${bx} ${my + 4} ${bx + 30} ${my + 19}" fill="none" stroke="#fff" stroke-width="4" opacity=".75"/>${oval(bx - 20, my - 8, 4, 8, "#fff", "", 0, `opacity=".6"`)}<path d="M${bx - 5} ${my + rb}L${bx - 9} 214H${bx + 9}L${bx + 5} ${my + rb}Z" fill="${h.lin(["#8d95ab", "#4c5670"], 0)}" stroke="#2b3150" stroke-width="1.4"/><ellipse cx="${bx}" cy="215" rx="26" ry="5" fill="#59627a" stroke="#2b3150" stroke-width="1.4"/>`) +
      h.d("lyskilde", ring(lx, my, 46, h.rad([["#fff6cf", 0, .9], ["#ffd23f", .45, .35], ["#ffd23f", 1, 0]], { x: .5, y: .5, r: .5 })) + `<path d="M${lx - 6} ${my + 14}H${lx + 6}L${lx + 8} 206H${lx - 8}Z" fill="${h.lin(["#8d95ab", "#4c5670"], 0)}" stroke="#2b3150" stroke-width="1.4"/><path d="M${lx - 24} 214Q${lx - 24} 204 ${lx} 204Q${lx + 24} 204 ${lx + 24} 214Z" fill="#59627a" stroke="#2b3150" stroke-width="1.4"/>` + ring(lx, my, rl, h.rad(["#ffffff", "#fff6cf", "#ffd86b"]), "#e0a51f", 1.6));
  }
});
const figur = (h, f, skygge) => { const p = (d, c) => skygge ? `<path d="${d}" fill="${skygge}"/>` : `<path d="${d}" fill="${c}" stroke="${h.mork(c, .4)}" stroke-width="1.6" stroke-linejoin="round"/>`; return p("M-11 0V-30H-2V0ZM2 0V-30H11V0Z", "#38507e") + p("M-13 -28V-52Q-13 -60 0 -60Q13 -60 13 -52V-28Z", f) + p("M-13 -53L-27 -76L-21 -80L-7 -59ZM13 -53L27 -76L21 -80L7 -59Z", f) + p("M-28 -76a4.5 4.5 0 1 1 8 -5a4.5 4.5 0 1 1 -8 5ZM28 -76a4.5 4.5 0 1 0 -8 -5a4.5 4.5 0 1 0 8 5Z", "#e3a77a") + p("M-11 -72a11 12 0 1 1 22 0a11 12 0 1 1 -22 0Z", "#e3a77a") + p("M-12 -72Q-14 -87 0 -87Q14 -87 12 -72Q8 -79 0 -78Q-8 -79 -12 -72Z", "#3a2418") + p("M-14 0Q-14 -6 -3 -5V0ZM14 0Q14 -6 3 -5V0Z", "#2b2838"); };
sim("skygge", {
  navn: "Hvor stor blir skyggen?", b: 380, h: 250, bunn: "natt",
  styr: { d: ["Avstand fra lampen til figuren", 40, 180, 5, "cm"] }, start: { d: 100 },
  verdi: o => ({ skygge: 20 * 200 / o.d, avstand: o.d, forstorring: 200 / o.d }),
  les: o => [["Figuren", "20 cm høy"], ["Skyggen", en(20 * 200 / o.d) + " cm høy"], ["Så mye større", en(200 / o.d, 2) + " ganger"]],
  tegn: (h, o) => {
    const lx = 34, X = lx + o.d * 1.36, S = lx + 200 * 1.36, g = 222, ly = g - 6, H = 42 * 1.0, k = 200 / o.d, f = H / 88, skh = (g + 13 - (ly - (ly - (g - H)) * (200 + 25) / o.d)) / 88;
    return `<path d="M0 ${g}H380V250H0Z" fill="${h.lin(["#6b5a8c", "#3a3160"])}"/><path d="M${S} 0V${g}L380 250V0Z" fill="${h.lin(["#fff0bd", "#efd692"], 0)}" stroke="#a08c50" stroke-width="1.8"/>` +
      `<path d="M${lx} ${ly}L${S} ${r1(ly - (ly - (g - H)) * k)}V-400H${lx}Z" fill="#ffe58a" opacity=".13"/>` + strek(`M${lx} ${ly}L${S + 40} ${r1(ly - (ly - (g - H)) * (200 + 29) / o.d)}`, "#ffd23f", 2.2) + strek(`M${lx} ${ly}L${S + 34} -60M${lx} ${ly}L${lx + 130} -10`, "#ffd23f", 1.4, `opacity=".5"`) +
      h.klipp(`<path d="M${S} 0V${g}L380 250V0Z"/>`, `<g transform="translate(${S + 34} ${g + 15}) skewY(21) scale(${r1(skh * .7 * 100) / 100} ${r1(skh * 100) / 100})" opacity=".8">${figur(h, "#d9485f", "#2a2145")}</g>`) +
      `<g transform="translate(${r1(X)} ${g + 4}) scale(${r1(f * 100) / 100})">${figur(h, "#d9485f")}</g>` + ring(lx, ly, 30, h.rad([["#fff6cf", 0, .95], ["#ffd23f", .5, .3], ["#ffd23f", 1, 0]], { x: .5, y: .5, r: .5 })) + `<path d="M${lx - 24} ${ly + 12}V${ly - 4}Q${lx - 24} ${ly - 11} ${lx - 14} ${ly - 11}L${lx - 2} ${ly - 11}V${ly + 12}Z" fill="${h.lin(["#6d7894", "#3a425e"])}" stroke="#14182b" stroke-width="1.6"/>` + oval(lx, ly, 4, 9.5, "#fff9dc", "#e0a51f", 1.4) + dpil(lx, 240, X, 240, "#fff", 2) + txt((lx + X) / 2, 236, o.d + " cm", { f: "#fff", halo: "#3a3160", s: 14 });
  }
});
sim("refleksjon", {
  navn: "Lys treffer et speil", b: 380, h: 244, bunn: "natt",
  styr: { v: ["Innfallsvinkel", 0, 80, 5, "°"], flate: ["Overflaten er", { blank: "Blank (speil)", matt: "Ujevn (papir)" }] }, start: { v: 40, flate: "blank" },
  verdi: o => ({ innfall: o.v, refleksjon: o.v }),
  les: o => o.flate === "blank" ? [["Innfallsvinkel", o.v + "°"], ["Refleksjonsvinkel", o.v + "°"]] : [["Innfallsvinkel", o.v + "°"], ["Lyset spres", "i alle retninger"]],
  tegn: (h, o) => {
    const cx = 190, cy = 196, L = 168, a = rad(o.v), inn = [cx - L * sin(a), cy - L * cos(a)], ut = [cx + L * sin(a), cy - L * cos(a)], blank = o.flate === "blank", R = "#ff5a45", ang = (s, r, f) => o.v ? strek(bue(cx, cy, r, -90, -90 + s * o.v), f, 3) : "", ujevn = x => 5 * sin(x / 7.3) + 4 * sin(x / 3.9 + 1) + 3 * sin(x / 13);
    const skilt = (s, f) => txt(cx + s * (o.v < 14 ? 26 : 62 * sin(a / 2)), cy - (o.v < 14 ? 74 : 72 * cos(a / 2)) + 5, o.v + "°", { f, s: 16, halo: "#1b1c48" });
    const matt = () => { const dx = 7 / Math.max(.3, cos(a)); return fra(7, i => { const x = cx + (i - 3) * dx, y = cy + ujevn(x), n = Math.atan(-(ujevn(x + .5) - ujevn(x - .5))) , ra = a + 2 * n * .8, l = 96 + (i * 37 % 40), u = klem(ra, -1.4, 1.4); return strek(`M${r1(x - L * sin(a))} ${r1(y - L * cos(a))}L${r1(x)} ${r1(y)}`, R, 1.8) + pil(x, y, x + l * sin(u), y - l * cos(u), "#ffb4a8", 1.8); }).join(""); };
    return (blank ? boks(24, cy, 332, 14, 2, h.lin(["#f3fbff", "#a9cfe4", "#6d9dbb"]), "#4b7f9e", 1.6) + boks(24, cy + 14, 332, 10, 2, h.lin(["#7a5233", "#4f321d"]), "#2f1c0e", 1.4) + strek(alle(9, i => `M${50 + i * 36} ${cy + 3}l-8 8`), "#fff", 2, `opacity=".7"`) : flate(funk(24, 356, 166, x => cy + ujevn(x)) + `V${cy + 26}H24Z`, h.lin(["#fffdf4", "#d8cfb8"]), "#8a7f63", 1.6)) +
      strek(`M${cx} 24V${cy}`, "#cfd2f5", 1.8, `stroke-dasharray="6 6"`) + txt(cx, 17, "innfallsloddet", { f: "#cfd2f5", s: 14 }) +
      (blank ? straale(linjer([inn, [cx, cy]]), R) + straale(linjer([[cx, cy], ut]), R, 3, .85) + pil(...[inn, inn].flat().map((v, i) => i < 2 ? v + ((i ? cy : cx) - v) * .3 : v + ((i % 2 ? cy : cx) - v) * .52), R, 3) + pil(cx + L * .4 * sin(a), cy - L * .4 * cos(a), cx + L * .62 * sin(a), cy - L * .62 * cos(a), R, 3) + ang(-1, 50, "#ffd23f") + ang(1, 50, "#6fe29a") + skilt(-1, "#ffd23f") + (o.v ? skilt(1, "#6fe29a") : "") : matt() + ang(-1, 50, "#ffd23f") + skilt(-1, "#ffd23f")) + (blank ? laser(h, inn[0], inn[1], 90 - o.v, .8) : `<g transform="translate(${r1(inn[0])} ${r1(inn[1])}) rotate(${90 - o.v})"><path d="M-46 -11H-20L-6 -25H0V25H-6L-20 11H-46Z" fill="${h.lin(["#6d7894", "#3a425e", "#222842"])}" stroke="#14182b" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="4" ry="24" fill="#ffb4a8"/></g>`);
  }
});
const MEDIUM = { luft: ["Luft", 1, ["#eaf6ff", "#d3ebfb"], "#1d1a2f"], vann: ["Vann", 1.33, ["#a5dcf2", "#5fb4dc"], "#0d3b5c"], glass: ["Glass", 1.5, ["#cdeee2", "#8fd0bd"], "#114a3b"], diamant: ["Diamant", 2.42, ["#e3d9fb", "#b9a5ec"], "#33206b"] }, medvalg = Object.fromEntries(Object.entries(MEDIUM).map(([k, v]) => [k, v[0]]));
const snell = (n1, n2, a) => { const s = n1 / n2 * sin(a); if (s > 1) return { b: null, R: 1 }; const b = Math.asin(s), c = cos(a), d = cos(b), rs = (n1 * c - n2 * d) / (n1 * c + n2 * d), rp = (n1 * d - n2 * c) / (n1 * d + n2 * c); return { b, R: (rs * rs + rp * rp) / 2 }; };
sim("brytning", {
  navn: "Lyset brytes (Snells lov)", b: 380, h: 270, bunn: "lab",
  styr: { v: ["Innfallsvinkel", 0, 85, 1, "°"], fra: ["Lyset kommer fra", medvalg], til: ["Lyset går inn i", medvalg] }, start: { v: 45, fra: "luft", til: "vann" },
  verdi: o => { const a = MEDIUM[o.fra][1], b = MEDIUM[o.til][1], s = snell(a, b, rad(o.v)); return { brytning: s.b === null ? 90 : gr(s.b), total: s.b === null, grense: a > b ? gr(Math.asin(b / a)) : 90, n1: a, n2: b, reflektert: s.R * 100 }; },
  les: o => { const v = SIM.brytning.verdi(o); return [["Brytningsvinkel", v.total ? "ingen" : en(v.brytning) + "°"], [v.total ? "Lyset" : "Brytningsindekser", v.total ? "totalreflekteres" : en(v.n1, 2) + " og " + en(v.n2, 2)], ...(v.n1 > v.n2 ? [["Grensevinkel", en(v.grense) + "°"]] : [])]; },
  tegn: (h, o) => {
    const m1 = MEDIUM[o.fra], m2 = MEDIUM[o.til], cx = 190, cy = 134, a = rad(o.v), s = snell(m1[1], m2[1], a), L = 220, f = "#e8230f", inn = [cx - 106 * sin(a), cy - 106 * cos(a)], klipp = i => h.klipp(`<rect width="380" height="270"/>`, i);
    const refl = [cx + L * sin(a), cy - L * cos(a)], ut = s.b === null ? null : [cx + L * sin(s.b), cy + L * cos(s.b)], str = (p, q, w) => w < .015 ? "" : strek(linjer([p, q]), f, 9, `opacity="${r1(w * 20) / 100}"`) + strek(linjer([p, q]), f, 3.4, `opacity="${Math.round((.18 + .82 * w) * 100) / 100}"`), midt = (p, q, k) => pil(p[0] + (q[0] - p[0]) * (k - .1), p[1] + (q[1] - p[1]) * (k - .1), p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, f, 3.4);
    const vin = (r, a0, a1, fa, t, tx, ty) => Math.abs(a1 - a0) < .5 ? "" : strek(bue(cx, cy, r, a0, a1), fa, 3.2) + txt(tx, ty, t, { f: fa, s: 16, halo: "#fff" });
    return boks(0, 0, 380, cy, 0, h.lin(m1[2])) + boks(0, cy, 380, 270 - cy, 0, h.lin(m2[2])) + strek(`M0 ${cy}H380`, h.mork(m2[2][1], .35), 2.4) + `<path d="M0 ${cy + 3}H380" stroke="#fff" stroke-width="2" opacity=".6"/>` + strek(`M${cx} 16V254`, INK, 1.6, `stroke-dasharray="6 6" opacity=".65"`) +
      txt(370, cy - 28, m1[0], { a: "end", f: m1[3], s: 17 }) + txt(370, cy - 10, "n = " + en(m1[1], 2), { a: "end", f: m1[3], s: 14 }) + txt(370, cy + 24, m2[0], { a: "end", f: m2[3], s: 17 }) + txt(370, cy + 42, "n = " + en(m2[1], 2), { a: "end", f: m2[3], s: 14 }) +
      klipp((ut ? str([cx, cy], ut, 1 - s.R) + midt([cx, cy], ut, .42) : "") + str([cx, cy], refl, s.R) + (s.R > .3 ? midt([cx, cy], refl, .42) : "")) + str(inn, [cx, cy], 1) + midt(inn, [cx, cy], .6) +
      vin(46, -90, -90 - o.v, "#a05a00", o.v + "°", cx - Math.max(22, 68 * sin(a / 2)), cy - 68 * cos(a / 2) + 6) + (ut ? vin(46, 90, 90 - gr(s.b), "#13683a", en(gr(s.b)) + "°", cx - 30, cy + 52) : vin(46, -90, -90 + o.v, "#a05a00", o.v + "°", cx + 70 * sin(a / 2), cy - 70 * cos(a / 2) + 6)) + laser(h, inn[0], inn[1], 90 - o.v, .75);
  }
});
bilde("totalrefleksjon", {
  navn: "Totalrefleksjon i en optisk fiber", b: 380, h: 270, bunn: "natt",
  deler: {
    straale: ["lyset", [72, 126], [72, 26], "Lyspulser bærer nettsider, film og samtaler gjennom fiberen."],
    kjerne: ["kjernen", [206, 146], [206, 26], "Klart glass med høy brytningsindeks. Lyset holder seg her inne."],
    kappe: ["kappen", [294, 114], [294, 72], "Glass med litt lavere brytningsindeks. Derfor blir lyset kastet tilbake inn i kjernen."],
    plast: ["beskyttelse", [66, 179], [66, 222], "Et lag av plast som beskytter glasset mot riper og vann."],
    totalr: ["totalrefleksjon", [327, 172], [300, 250], "Treffer lyset kanten på skrå nok, slipper ikke noe ut. Alt blir reflektert."]
  },
  tegn: h => {
    // Midtlinjen i fiberen, og lyset regnet ut punkt for punkt: det speiles når det når kanten av kjernen
    const m = x => 122 + 34 * sin((x - 40) / 118), dm = x => 34 / 118 * cos((x - 40) / 118), n = x => { const d = dm(x), l = hyp(1, d); return [-d / l, 1 / l]; }, kant = (r, s) => fra(66, i => { const x = -8 + i * 6.1, [a, b] = n(x); return [x + a * r * s, m(x) + b * r * s]; }), rør = (r, f, k, w = 1.6) => flate(linjer([...kant(r, -1), ...kant(r, 1).reverse()]) + "Z", f, k, w);
    let x = -6, y = m(-6), v = rad(52), p = [[x, y]], treff = []; const R = 27, av = (x, y) => { let q = x; for (let i = 0; i < 6; i++) { const g = dm(q); q -= ((q - x) + (m(q) - y) * g) / (1 + g * g); } return [q, (y - m(q)) * Math.sign(1) * hyp(x - q, y - m(q)) / Math.max(1e-6, Math.abs(y - m(q)))]; };
    for (let i = 0; i < 4000 && x < 386; i++) { const x2 = x + cos(v) * .5, y2 = y + sin(v) * .5, [q, d] = av(x2, y2); if (Math.abs(d) >= R) { const t = Math.atan(dm(q)); v = 2 * t - v; p.push([x, y]); treff.push([x, y, t]); } else { x = x2; y = y2; } } p.push([x, y]);
    const t = treff.find(q => q[0] > 170 && q[1] > m(q[0])) || treff[1];
    const lys = linjer(p);
    return h.d("plast", rør(56, h.lin(["#ff9d57", "#e36a1c", "#a5430c"]), "#7a2f06", 2) + strek(linjer(kant(48, -1)), "#ffd2ad", 3, `opacity=".6"`)) + h.d("kappe", rør(43, h.lin(["#6f95c9", "#456aa3", "#2f4d80"]), "#1f355c")) + h.d("kjerne", rør(R + 2, h.lin(["#dff4ff", "#b7def3", "#8cc3e2"]), "#5d96b8") + strek(linjer(kant(22, -1)), "#fff", 3, `opacity=".7"`)) +
      h.d("straale", strek(lys, "#ff2d16", 9, `opacity=".22"`) + strek(lys, "#ff2d16", 3.4) + (h.anim ? alle(3, i => h.folg(lys, `<circle r="6" fill="#fff" stroke="#ff2d16" stroke-width="2.4"/>`, { v: 4.5, d: i * 1.5 })) : [.3, .62].map(k => { const i = 1 + Math.floor((p.length - 2) * k); return ring((p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2, 6, "#fff", "#ff2d16", 2.4); }).join(""))) +
      h.d("totalr", `<g transform="translate(${r1(t[0])} ${r1(t[1])}) rotate(${r1(gr(t[2]))})">${strek("M0 0V-26", "#1d1a2f", 1.6, `stroke-dasharray="4 4"`)}${strek("M-13 -11A17 17 0 0 1 13 -11", "#1d1a2f", 2)}<circle r="8" fill="none" stroke="#ffd23f" stroke-width="3"/></g>`);
  }
});
const stearinlys = (h, s, o = 1) => `<g transform="scale(${s} ${s})"${o < 1 ? ` opacity="${o}"` : ""}><rect x="-6" y="-30" width="12" height="30" rx="2" fill="${h.lin(["#ffffff", "#f3e3c3", "#d6bd8c"], 0)}" stroke="#a88d57" stroke-width="1.3"/><path d="M-6 -28Q-5 -20 -3 -22Q-2 -26 1 -24Q3 -18 6 -22V-30H-6Z" fill="#fffaf0"/><path d="M0 -30V-35" stroke="#3b3550" stroke-width="1.6"/><path d="M0 -52Q9 -40 4 -34Q0 -30 -4 -34Q-9 -40 0 -52Z" fill="${h.lin(["#ffef9a", "#ffb02e", "#ff6a1f"])}" stroke="#d9641a" stroke-width="1"/></g>`;
sim("linse", {
  navn: "Bildet i en linse", b: 380, h: 262, bunn: "lab",
  styr: { a: ["Avstand fra lyset til linsen", 6, 56, 1, "cm"], f: ["Brennvidde", 8, 20, 1, "cm"], type: ["Linse", { samle: "Samlelinse", spre: "Spredelinse" }] }, start: { a: 20, f: 12, type: "samle" },
  verdi: o => { const f = o.type === "samle" ? o.f : -o.f, b = o.a === f ? Infinity : 1 / (1 / f - 1 / o.a); return isFinite(b) ? { b, m: Math.abs(b / o.a), snudd: b > 0, f } : { b: 0, m: 0, snudd: false, f, uendelig: true }; },
  les: o => { const v = SIM.linse.verdi(o); return v.uendelig ? [["Bildet", "finnes ikke, strålene går parallelt"]] : [["Avstand til bildet", en(Math.abs(v.b)) + " cm"], ["Bildet er", v.snudd ? "opp ned og virkelig" : "rett vei og virtuelt"], ["Forstørring", en(v.m, 2) + " ganger"]]; },
  tegn: (h, o) => {
    const V = SIM.linse.verdi(o), k = 3.2, cx = 190, cy = 132, hO = 40, X = c => cx + c * k, xo = X(-o.a), yo = cy - hO, sam = o.type === "samle", f = V.f, xi = X(V.b), yi = cy + hO * V.b / o.a, klipp = s => h.klipp(`<rect width="380" height="262"/>`, s), far = ["#e8482f", "#1f9d55", "#7a3fd0"];
    // Tre stråler fra toppen av flammen: parallelt med aksen, gjennom midten, og gjennom det nære brennpunktet
    const y3 = Math.abs(o.a - f) < .01 ? null : cy + hO * f / (o.a - f), tref = [yo, cy, y3], ut = tref.map((y, i) => { if (y === null) return null; const st = i === 0 ? (cy - yo) / (f * k) : i === 1 ? hO / (o.a * k) : 0; return [y, st]; });
    let s = ""; const pu = V.b > 0 ? klem((V.b + f) * k / 2, 26, 120) : 62; ut.forEach((q, i) => { if (!q || Math.abs(q[0] - cy) > 125) return; const [y, st] = q; s += strek(`M${r1(xo)} ${yo}L${cx} ${r1(y)}L${cx + 230} ${r1(y + st * 230)}`, far[i], 2.4); if (V.b < 0) s += strek(`M${cx} ${r1(y)}L${cx - 240} ${r1(y - st * 240)}`, far[i], 1.6, `stroke-dasharray="5 5" opacity=".75"`); const mx = (xo + cx) / 2; s += spiss(mx + 6, yo + (y - yo) * .5 + (y - yo) / (cx - xo) * 6, atan2(y - yo, cx - xo), far[i], 11) + spiss(cx + pu, y + st * pu, Math.atan(st), far[i], 11); if (i === 2 && f < 0) s += strek(`M${cx} ${r1(y)}L${r1(X(-f))} ${cy}`, far[i], 1.4, `stroke-dasharray="4 5" opacity=".6"`); });
    const glass = h.lin([["#bfe6fa", 0, .85], ["#ffffff", .45, .75], ["#8cc6e6", 1, .9]], 0), t = 5 + 90 / o.f, linse = sam ? `<path d="M${cx} 34Q${r1(cx + 2 * t)} 132 ${cx} 230Q${r1(cx - 2 * t)} 132 ${cx} 34Z" fill="${glass}" stroke="#4b8fb5" stroke-width="2"/>` : `<path d="M${r1(cx - 5 - t)} 34H${r1(cx + 5 + t)}Q${r1(cx + 3 - t)} 132 ${r1(cx + 5 + t)} 230H${r1(cx - 5 - t)}Q${r1(cx - 3 + t)} 132 ${r1(cx - 5 - t)} 34Z" fill="${glass}" stroke="#4b8fb5" stroke-width="2" stroke-linejoin="round"/>`;
    const merk = (c, t) => ring(X(c), cy, 4.4, "#fff", INK, 2.2) + txt(X(c), cy + 22, t, { s: 15, halo: "#f1f3fb" }), bilde = V.uendelig ? "" : `<g transform="translate(${r1(xi)} ${cy}) scale(1 ${V.snudd ? -1 : 1})">${stearinlys(h, r1(V.m * hO / 52 * 100) / 100, V.snudd ? .9 : .5)}</g>`;
    return strek(`M0 ${cy}H380`, "#8d96b3", 1.8) + linse + strek(`M${cx} 14V250`, "#4b8fb5", 1.2, `stroke-dasharray="4 6" opacity=".7"`) + klipp(s + bilde) + merk(-Math.abs(f), "F") + merk(Math.abs(f), "F") + flytt(xo, cy, stearinlys(h, hO / 52)) + (V.uendelig ? "" : xi > 378 || xi < 2 ? txt(xi > 0 ? 372 : 8, 254, "Bildet er utenfor tegningen", { a: xi > 0 ? "end" : "start", s: 13 }) : txt(klem(xi, 24, 356), V.snudd ? 20 : 254, "bildet", { s: 14, halo: "#f1f3fb" }) + strek(`M${r1(xi)} ${V.snudd ? 26 : 240}V${V.snudd ? cy - 5 : cy + 6}`, INK, 1.2, `stroke-dasharray="2 4"`));
  }
});
bilde("prisme", {
  navn: "Et prisme deler hvitt lys i farger", b: 380, h: 256, bunn: "natt",
  deler: {
    hvitt: ["hvitt lys", [62, 162], [54, 204], "Hvitt lys er en blanding av alle fargene."],
    prisme: ["prismet", [166, 70], [84, 40], "En trekant av glass. Lyset brytes både på vei inn og på vei ut."],
    rodt: ["rødt lys", [318, 125], [330, 84], "Rødt lys har lengst bølgelengde og brytes minst."],
    fiolett: ["fiolett lys", [306, 142], [280, 206], "Fiolett lys har kortest bølgelengde og brytes mest."],
    spekter: ["spekteret", [354, 160], [342, 228], "Alle fargene ligger etter hverandre, etter bølgelengden."]
  },
  tegn: h => {
    const A = [170, 32], B = [88, 184], C = [252, 184], nv = (p, q) => { const l = hyp(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; }, bryt = (d, n, e) => { const c = -(d[0] * n[0] + d[1] * n[1]), k = 1 - e * e * (1 - c * c); if (k < 0) return null; const s = e * c - Math.sqrt(k); return [e * d[0] + s * n[0], e * d[1] + s * n[1]]; }, kryss = (p, d, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], D = d[0] * y - d[1] * x, t = ((a[0] - p[0]) * y - (a[1] - p[1]) * x) / D; return [p[0] + d[0] * t, p[1] + d[1] * t]; };
    const inn = [119, 126], v = rad(-29), d0 = [cos(v), sin(v)], n1 = nv(B, A), n2 = nv(A, C), N = 34, r = fra(N + 1, i => { const nm = 700 - i * (700 - 400) / N, n = 1.47 + .13 * ((700 - nm) / 300) ** 1.25, d1 = bryt(d0, n1, 1 / n), p = kryss(inn, d1, A, C), d2 = bryt(d1, [-n2[0], -n2[1]], n) || d1; return { f: nmFarge(nm), p, u: [p[0] + d2[0] * 260, p[1] + d2[1] * 260], x: q => [p[0] + d2[0] * (q - p[0]) / d2[0], p[1] + d2[1] * (q - p[0]) / d2[0]] }; });
    const vifte = f => alle(N, i => { const a = r[i], b = r[i + 1]; return f(a, b, i); }), X = 344, st = [inn[0] - d0[0] * 128, inn[1] - d0[1] * 128], ut = vifte((a, b) => { const p = a.x(X), q = b.x(X + 0); return `<path d="M${r1(a.p[0])} ${r1(a.p[1])}L${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1] + .6)}L${r1(b.p[0])} ${r1(b.p[1] + .3)}Z" fill="${a.f}"/>`; }), y0 = r[0].x(X)[1], y1 = r[N].x(X)[1];
    return h.d("prisme", `<path d="M${A}L${C}L${B}Z" fill="${h.lin([["#dff1ff", 0, .55], ["#8fb8e8", 1, .3]], 60)}" stroke="#e6f3ff" stroke-width="2.4" stroke-linejoin="round"/><path d="M${A}L186 26L268 176L${C}Z" fill="#b9d6f5" opacity=".35" stroke="#e6f3ff" stroke-width="1.6" stroke-linejoin="round"/><path d="M162 58L108 158" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>`) +
      h.pynt(vifte((a, b) => `<path d="M${inn}L${r1(a.p[0])} ${r1(a.p[1])}L${r1(b.p[0])} ${r1(b.p[1] + .4)}Z" fill="${a.f}" opacity=".75"/>`)) + h.pynt(ut) + h.d("rodt", strek(linjer([r[1].p, r[1].x(X)]), "#ff5a45", 3)) + h.d("fiolett", strek(linjer([r[N - 1].p, r[N - 1].x(X)]), "#9a5cff", 3)) +
      h.d("hvitt", strek(linjer([st, inn]), "#fff", 13, `opacity=".25"`) + strek(linjer([st, inn]), "#fff", 6) + pil(62, 157.5, 80, 147.5, "#7d86b8", 3)) +
      h.d("spekter", `<path d="M${X} ${r1(y0 - 16)}L${X + 22} ${r1(y0 - 6)}V${r1(y1 + 26)}L${X} ${r1(y1 + 14)}Z" fill="#f7f5ff" stroke="#8b8cb0" stroke-width="1.6" stroke-linejoin="round"/>` + vifte((a, b) => { const p = a.x(X)[1], q = b.x(X)[1]; return `<path d="M${X + 3} ${r1(p + 1)}L${X + 19} ${r1(p + 9)}V${r1(q + 9.6)}L${X + 3} ${r1(q + 1.6)}Z" fill="${a.f}"/>`; })) + h.pynt(laser(h, st[0], st[1], -29, .8));
  }
});
bilde("regnbue", {
  navn: "Slik blir en regnbue til", b: 380, h: 300, bunn: "himmel",
  deler: {
    rod: ["rødt ytterst", [44, 124], [8, 76, "start"], "I den vanlige regnbuen er rødt alltid ytterst. Rødt lys brytes minst."],
    fiolett: ["fiolett innerst", [106, 156], [66, 196, "start"], "Fiolett lys brytes mest og havner innerst i buen."],
    dem: ["den som ser", [100, 262], [8, 254, "start"], "Du ser regnbuen bare når sola er bak deg og regnet er foran deg."],
    sol: ["sollys", [222, 100], [204, 74, "start"], "Hvitt sollys treffer regndråpen."],
    brytning: ["lyset brytes", [265, 100], [276, 36], "Når lyset går inn i vannet, skifter det retning, og fargene skilles litt fra hverandre."],
    refleks: ["lyset\nspeiles", [361, 128], [376, 178, "end"], "På baksiden av dråpen blir noe av lyset kastet tilbake."],
    ut: ["fargene\nkommer ut", [276, 242], [368, 260, "end"], "Lyset brytes en gang til på vei ut. Rødt kommer ut i 42 graders vinkel med sollyset, fiolett i 40 grader."]
  },
  tegn: h => {
    const F0 = ["#ee3b2e", "#f78f1e", "#ffd92e", "#4bb648", "#2c8fe0", "#4a4fc4", "#8a3fc0"], cx = 128, cy = 232, R0 = 124, w = 6.2;
    const baand = (i, s) => strek(bue(cx, cy, R0 - i * w, 180, 360), F0[i], w + .8, s);
    // Regndråpen forstørret: en stråle inn, brytes, speiles bakpå og brytes ut. Regnet ut med brytningsindeks for hver farge (skilnaden er gjort større)
    const D = [302, 150], R = 62, inn = 100, b = Math.asin((D[1] - inn) / R), gjennom = n => { const i = b, r = Math.asin(sin(i) / n), a0 = PI + i, p0 = [D[0] + R * cos(a0), D[1] + R * sin(a0)], a1 = a0 + PI - 2 * r, p1 = [D[0] + R * cos(a1), D[1] + R * sin(a1)], a2 = a1 + PI - 2 * r, p2 = [D[0] + R * cos(a2), D[1] + R * sin(a2)], v = a2 + i; return [p0, p1, p2, [p2[0] + 92 * cos(v), p2[1] + 92 * sin(v)]]; }, st = fra(7, i => gjennom(1.31 + i * .012));
    return h.pynt(`<path d="M20 26q4 -20 28 -17q14 -18 40 -7q30 -8 38 13q24 0 22 17q-2 12 -20 11H38q-24 0 -18 -17Z" fill="${h.lin(["#a9b4c8", "#7c89a3"])}"/>` + alle(34, i => { const x = 26 + h.r.tall() * 116, y = 44 + h.r.tall() * 110; return strek(`M${r1(x)} ${r1(y)}l-2 7`, "#6fa3cc", 1.3, `opacity=".7"`); })) +
      `<g>${h.pynt(fra(5, i => baand(i + 1, `opacity=".82"`)).join("")) + h.d("rod", baand(0, `opacity=".9"`)) + h.d("fiolett", baand(6, `opacity=".9"`)) + h.pynt(`<path d="M0 226Q50 206 104 220T260 222T380 214V300H0Z" fill="${h.lin(["#a5d785", "#5d9f48"])}"/><path d="M0 232Q30 224 60 230" stroke="#4b8439" stroke-width="2" fill="none" opacity=".4"/>`)}</g>` +
      h.pynt(`<path d="M138 122L196 60M138 126L196 262" stroke="#6b86a8" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M138 116q6 8 0 11q-6 -3 0 -11Z" fill="#6cc6e6" stroke="#2b6f99" stroke-width="1.2"/>` + boks(194, 50, 180, 240, 14, h.lin(["#f4fbff", "#dcecf7"]), "#6b86a8", 1.8)) +
      h.d("dem", `<ellipse cx="116" cy="290" rx="26" ry="5" fill="#2f6a22" opacity=".45"/>` + `<g transform="translate(116 288) scale(.62)"><path d="M-10 0V-34H-1V0ZM1 0V-34H10V0Z" fill="#3b4a6b" stroke="#222c44" stroke-width="2"/><path d="M-17 -32Q-20 -66 -10 -70H10Q20 -66 17 -32Z" fill="${h.lin(["#ffd84a", "#eea81c"])}" stroke="#a36d07" stroke-width="2"/><path d="M-14 -64L-27 -40M14 -64L27 -42" stroke="#a36d07" stroke-width="9" stroke-linecap="round"/><path d="M-14 -64L-27 -40M14 -64L27 -42" stroke="#f9c630" stroke-width="6" stroke-linecap="round"/><circle cy="-82" r="14" fill="#5a3a22" stroke="#33200f" stroke-width="2"/><path d="M-13 -78Q0 -62 13 -78" fill="#4a2e19"/><path d="M-13 0Q-14 6 -2 5V-3H-12ZM13 0Q14 6 2 5V-3H12Z" fill="#c93d2b" stroke="#7a1d0f" stroke-width="1.4"/></g>`) +
      h.pynt(`<circle cx="${D[0]}" cy="${D[1]}" r="${R + 0}" fill="${h.rad([["#ffffff"], ["#d3effc"], ["#8ccbeb"]], { x: .35, y: .28, r: .85 })}" stroke="#3d8fbd" stroke-width="2.4"/>${strek(bue(D[0], D[1], R - 9, 200, 250), "#fff", 6, `opacity=".9"`)}`) +
      h.d("sol", strek(`M200 ${inn}H${r1(st[3][0][0])}`, "#e0a51f", 8) + strek(`M200 ${inn}H${r1(st[3][0][0])}`, "#fffbe3", 5) + pil(208, inn, 234, inn, "#c98715", 2.4)) +
      h.d("refleks", st.map((p, i) => strek(linjer([p[0], p[1], p[2]]), F0[i], 2.2)).join("") + strek(bue(D[0], D[1], R + 1, -33, -9), "#1d1a2f", 4)) + h.d("ut", st.map((p, i) => strek(linjer([p[2], p[3]]), F0[i], 3)).join("")) + h.d("brytning", ring(st[3][0][0], st[3][0][1], 6, "none", "#1d1a2f", 2.2));
  }
});
const FMIX = (r, g, b) => "#" + [r, g, b].map(v => Math.round(255 * Math.pow(klem(v, 0, 1), .62)).toString(16).padStart(2, "0")).join("");
const mixnavn = (r, g, b) => { const m = Math.max(r, g, b); if (m < .06) return "svart (ikke noe lys)"; const a = [r, g, b].map(v => v / m > .72 ? 2 : v / m > .28 ? 1 : 0).join(""); return { "200": "rødt", "020": "grønt", "002": "blått", "220": "gult", "202": "magenta", "022": "cyan", "222": "hvitt", "210": "oransje", "120": "gulgrønt", "201": "rosarødt", "102": "fiolett", "021": "sjøgrønt", "012": "himmelblått", "211": "lyserødt", "121": "lysegrønt", "112": "lyseblått", "221": "lysegult", "212": "lys magenta", "122": "lys cyan" }[a] || "en blanding"; };
sim("farger", {
  navn: "Farget lys blandes", b: 380, h: 262, bunn: "natt",
  styr: { r: ["Rødt lys", 0, 100, 5, "%"], g: ["Grønt lys", 0, 100, 5, "%"], b: ["Blått lys", 0, 100, 5, "%"] }, start: { r: 100, g: 100, b: 100 },
  verdi: o => ({ rod: o.r, gronn: o.g, bla: o.b, lys: (o.r + o.g + o.b) / 3 }),
  les: o => [["I midten ser vi", mixnavn(o.r / 100, o.g / 100, o.b / 100)], ["Rødt + grønt", mixnavn(o.r / 100, o.g / 100, 0)], ["Grønt + blått", mixnavn(0, o.g / 100, o.b / 100)], ["Rødt + blått", mixnavn(o.r / 100, 0, o.b / 100)]],
  tegn: (h, o) => {
    const c = [[190, 92, o.r / 100, 0], [150, 160, o.g / 100, 1], [230, 160, o.b / 100, 2]], R = 66, sk = i => `<circle cx="${c[i][0]}" cy="${c[i][1]}" r="${R}"/>`, fyll = (l, f) => `<rect x="60" y="10" width="260" height="230" fill="${f}"/>`, f = l => FMIX(l.includes(0) ? c[0][2] : 0, l.includes(1) ? c[1][2] : 0, l.includes(2) ? c[2][2] : 0), snitt = l => l.reduceRight((s, i) => h.klipp(sk(i), s), fyll(l, f(l)));
    const lamp = (x, y, v, fa, s) => `<g transform="translate(${x} ${y}) rotate(${v})"><path d="M8 -9L${s > .02 ? 78 : 8} -40V40L8 9Z" fill="${h.lin([[fa, 0, r1(.6 * s)], [fa, 1, 0]], 0)}"/><rect x="-26" y="-11" width="24" height="22" rx="5" fill="${h.lin(["#6d7894", "#3a425e", "#222842"])}" stroke="#0d1020" stroke-width="1.6"/><path d="M-4 -12L8 -15V15L-4 12Z" fill="${h.lin(["#8d95ab", "#4c5670"])}" stroke="#0d1020" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="8" rx="4" ry="14" fill="${h.bland("#2b2838", fa, s)}" stroke="#0d1020" stroke-width="1.4"/></g>`;
    const l0 = "#0d0b1c";
    return `<rect x="58" y="10" width="264" height="230" rx="10" fill="#0d0b1c" stroke="#4a4580" stroke-width="2"/>` + [[0], [1], [2], [0, 1], [1, 2], [0, 2], [0, 1, 2]].map(l => f(l) === "#000000" ? "" : snitt(l)).join("") + c.map((q, i) => ring(q[0], q[1], R, "none", "#ffffff", 1, `opacity=".25"`)).join("") +
      txt(190, 50, "R", { f: o.r > 60 ? "#fff" : "#ff9c92", s: 17 }) + txt(110, 192, "G", { f: o.g > 60 ? "#0a3d1e" : "#8ff0ae", s: 17 }) + txt(270, 192, "B", { f: "#fff", s: 17 }) + lamp(34, 60, 12, "#ff2a1f", o.r / 100) + lamp(28, 232, -26, "#2dff4a", o.g / 100) + lamp(352, 232, 206, "#3b5bff", o.b / 100);
  }
});
const TING = { eple: ["Rødt eple", [1, .12, .1]], blad: ["Grønt blad", [.15, .85, .15]], ball: ["Blå ball", [.12, .25, 1]], banan: ["Gul banan", [1, .85, .1]], snoball: ["Hvit snøball", [1, 1, 1]] }, LYSF = { hvitt: ["Hvitt", [1, 1, 1]], rodt: ["Rødt", [1, 0, 0]], gront: ["Grønt", [0, 1, 0]], blatt: ["Blått", [0, 0, 1]] };
sim("fargesyn", {
  navn: "Hvorfor har ting farge?", b: 380, h: 262, bunn: "natt",
  styr: { ting: ["Ting", Object.fromEntries(Object.entries(TING).map(([k, v]) => [k, v[0]]))], lys: ["Lyset fra lampen", Object.fromEntries(Object.entries(LYSF).map(([k, v]) => [k, v[0]]))] }, start: { ting: "eple", lys: "hvitt" },
  verdi: o => { const a = TING[o.ting][1], b = LYSF[o.lys][1]; return { rodt: a[0] * b[0] > .5 ? 1 : 0, gront: a[1] * b[1] > .5 ? 1 : 0, blatt: a[2] * b[2] > .5 ? 1 : 0 }; },
  les: o => { const a = TING[o.ting][1], b = LYSF[o.lys][1], n = ["rødt", "grønt", "blått"], til = n.filter((_, i) => a[i] * b[i] > .5), sl = n.filter((_, i) => b[i] && a[i] < .5), l = x => x.length === 0 ? "ingenting" : x.length === 1 ? x[0] : x.slice(0, -1).join(", ") + " og " + x[x.length - 1], s = a.map((v, i) => v * b[i]); return [["Kastes tilbake", l(til)], ["Slukes av tingen", l(sl)], ["Vi ser fargen", Math.max(...s) < .3 ? "nesten svart" : mixnavn(...s)]]; },
  tegn: (h, o) => {
    const a = TING[o.ting][1], b = LYSF[o.lys][1], s = a.map((v, i) => v * b[i]), f0 = FMIX(...s.map(v => v * .78 + .012)), fl = FMIX(...s.map(v => v * .95 + .1 * b.reduce((x, y) => x + y) / 3)), fm = FMIX(...s.map(v => v * .28 + .004)), G = h.rad([fl, [f0, .5], fm], { x: .36, y: .28, r: .8 }), kant = h.mork(fm, .5), C = ["#ff3b2e", "#2fd84f", "#4a74ff"], lysf = FMIX(...b), cx = 206, cy = 162;
    const form = { eple: `<path d="M0 -26C-14 -40 -48 -34 -46 0C-45 28 -24 46 -8 42Q0 39 8 42C24 46 45 28 46 0C48 -34 14 -40 0 -26Z" fill="${G}" stroke="${kant}" stroke-width="2"/><path d="M0 -26Q0 -40 8 -50" fill="none" stroke="${FMIX(...b.map(v => v * .16 + .01))}" stroke-width="5" stroke-linecap="round"/>`, blad: `<path d="M-50 30Q-46 -34 48 -40Q44 40 -30 36Q-40 36 -50 30Z" fill="${G}" stroke="${kant}" stroke-width="2"/><path d="M-60 40Q-20 10 40 -34M-22 14L-24 -14M-2 -1L-4 -28M-22 14L8 26M-2 -1L30 6" fill="none" stroke="${fm}" stroke-width="2.4" stroke-linecap="round"/>`, ball: `<circle r="44" fill="${G}" stroke="${kant}" stroke-width="2"/><path d="M-40 -18Q0 10 40 -18M-40 20Q0 48 40 20" fill="none" stroke="${fl}" stroke-width="4" opacity=".6"/>`, banan: `<path d="M-52 -14Q-44 34 6 38Q44 38 54 6L48 -6Q34 12 6 10Q-26 6 -38 -24L-44 -34L-52 -30Z" fill="${G}" stroke="${kant}" stroke-width="2" stroke-linejoin="round"/><path d="M-46 -14Q-34 22 6 26Q36 26 48 6" fill="none" stroke="${fm}" stroke-width="2"/>`, snoball: `<path d="M-42 4Q-46 -24 -24 -36Q0 -50 24 -36Q48 -20 42 10Q34 42 2 42Q-36 42 -42 4Z" fill="${G}" stroke="${kant}" stroke-width="2"/><path d="M-20 -14q6 -5 12 -1M8 6q7 -4 12 1M-16 18q5 -4 10 0" fill="none" stroke="${fm}" stroke-width="2" opacity=".6"/>` }[o.ting];
    const inn = [0, 1, 2].map(i => b[i] ? pil(64 + i * 6, 74 - i * 14, 160 + i * 6, 136 - i * 14, C[i], 4.6) : "").join(""), ut = [0, 1, 2].filter(i => s[i] > .5), pl = ut.map((i, n) => { const y = 92 + (n - (ut.length - 1) / 2) * 13; return pil(252, y + 24, 318, y - 12, C[i], 4.6); }).join("");
    return `<path d="M0 206H380V262H0Z" fill="${h.lin(["#3f3a78", "#221d4a"])}"/>` + `<path d="M46 58L120 206H300L230 86Z" fill="${lysf}" opacity=".09"/>` + oval(cx, 208, 58, 8, "#0c0a1f", "", 0, `opacity=".55"`) + flytt(cx, cy, form) + inn + pl + `<g transform="translate(40 44) rotate(33)"><rect x="-30" y="-14" width="30" height="28" rx="6" fill="${h.lin(["#6d7894", "#3a425e", "#222842"])}" stroke="#0d1020" stroke-width="1.6"/><path d="M-2 -15L14 -22V22L-2 15Z" fill="${h.lin(["#8d95ab", "#4c5670"])}" stroke="#0d1020" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="14" rx="5" ry="21" fill="${lysf}" stroke="#0d1020" stroke-width="1.4"/></g>` +
      `<g transform="translate(346 66)"><path d="M-26 6Q0 -26 26 2Q4 24 -26 6Z" fill="#fff" stroke="#c9a08a" stroke-width="2"/><circle cx="-5" cy="1" r="11" fill="${h.rad(["#7cc6ea", "#2d7fb5"])}" stroke="#1c4a6b" stroke-width="1.4"/><circle cx="-7" cy="1" r="5" fill="#14121f"/><circle cx="-9" cy="-2" r="1.8" fill="#fff"/><path d="M-27 3Q0 -30 28 0" fill="none" stroke="#8a5a3f" stroke-width="4" stroke-linecap="round"/></g>`;
  }
});
bilde("emspekter", {
  navn: "Det elektromagnetiske spekteret", b: 390, h: 326, bunn: "natt",
  deler: {
    radio: ["radiobølger", [52, 160], [6, 206, "start"], "Lengst bølgelengde og minst energi. Brukes til radio, mobil og wifi."],
    mikro: ["mikrobølger", [120, 160], [120, 224], "Varmer mat i mikrobølgeovnen. Brukes også til radar, wifi og satellitter."],
    infra: ["infrarødt", [190, 160], [190, 206], "Varmestråling. Vi kjenner det på huden, og fjernkontrollen bruker det."],
    synlig: ["synlig lys", [211, 160], [232, 244], "Det eneste vi kan se: fra rødt (750 nm) til fiolett (380 nm).", [194, 276]],
    uv: ["ultrafiolett", [231, 160], [272, 224], "Gir solbrenthet. Tar livet av bakterier. Solkrem og ozonlaget beskytter oss."],
    rontgen: ["røntgen", [304, 160], [302, 206], "Går gjennom huden, men stoppes mer av bein. Brukes på sykehus."],
    gamma: ["gamma", [362, 160], [384, 224, "end"], "Kortest bølgelengde og mest energi. Kommer fra radioaktive stoffer, og brukes mot kreft."]
  },
  tegn: h => {
    const x = l => 17 + (3 - l) * 21, by = 146, bh = 34, reg = [["radio", 3, 0, ["#8a3b2a", "#b9503a"]], ["mikro", 0, -3, ["#b9503a", "#cf6a2e"]], ["infra", -3, Math.log10(7.5e-7), ["#a3231f", "#e0281e"]], ["uv", Math.log10(3.8e-7), -8, ["#8a4be0", "#5b3fc4"]], ["rontgen", -8, -11, ["#3f56c9", "#2f7fc0"]], ["gamma", -11, -14, ["#2f8fae", "#2fae8d"]]], xa = x(Math.log10(7.5e-7)), xb = x(Math.log10(3.8e-7));
    let fase = 0; const bol = [[10, 40]]; for (let X = 10; X <= 380; X += .8) { const L = 46 * Math.pow(.028, (X - 10) / 370) + 2.2; fase += .8 / L * 2 * PI; bol.push([X, 40 - 19 * sin(fase)]); }
    const ik = { radio: `<path d="M0 22V-10M-9 22L0 -8L9 22M-6 12H6M-3.5 3H3.5" fill="none" stroke="#dfe4f5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-12" r="3" fill="#ff6a55"/>${strek("M-7 -18q-4 6 0 12M7 -18q4 6 0 12M-12 -22q-7 10 0 20M12 -22q7 10 0 20", "#ff9c86", 2)}`,
      mikro: `<rect x="-21" y="-15" width="42" height="30" rx="4" fill="${h.lin(["#f4f6fa", "#b4bccd"])}" stroke="#59627a" stroke-width="1.6"/><rect x="-17" y="-11" width="25" height="22" rx="2" fill="#2b3150"/><path d="M-12 5H3M-9 5Q-9 -3 -4.5 -3Q0 -3 0 5" stroke="#ffd23f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="14.5" cy="-6" r="2.6" fill="#59627a"/><circle cx="14.5" cy="3" r="2.6" fill="#59627a"/>`,
      infra: `<g transform="rotate(24)"><rect x="-8" y="-20" width="16" height="40" rx="5" fill="${h.lin(["#5b6480", "#2b3150"], 0)}" stroke="#14182b" stroke-width="1.6"/><circle cy="-12" r="3" fill="#ff5a45"/><g fill="#c9d1e0"><circle cx="-3" cy="-3" r="1.8"/><circle cx="3" cy="-3" r="1.8"/><circle cx="-3" cy="3" r="1.8"/><circle cx="3" cy="3" r="1.8"/><circle cx="-3" cy="9" r="1.8"/><circle cx="3" cy="9" r="1.8"/></g></g>${strek("M12 -22q6 2 7 8M15 -28q9 3 11 12", "#ff7a63", 2)}`,
      uv: `<circle r="9" fill="${h.rad(["#fff7c2", "#ffd23f"])}" stroke="#e0a51f" stroke-width="1.4"/>${strek(alle(8, i => `M${r1(13 * cos(i * PI / 4))} ${r1(13 * sin(i * PI / 4))}L${r1(18 * cos(i * PI / 4))} ${r1(18 * sin(i * PI / 4))}`), "#ffd23f", 2.6)}`,
      rontgen: `<rect x="-19" y="-20" width="38" height="40" rx="4" fill="#0e2036" stroke="#7fa6cc" stroke-width="1.6"/><path d="M-3 15V6M3 15V6M-8 5Q0 9 8 5M-8 4V-4M-3 4V-7M3 4V-7M8 4V-4M-8 -6V-10M-3 -9V-14M3 -9V-14M8 -6V-10M-13 6L-10 0" stroke="#e6f1ff" stroke-width="2.6" stroke-linecap="round" fill="none"/>`,
      gamma: `<circle r="17" fill="#ffd23f" stroke="#5c4a00" stroke-width="1.8"/><circle r="3.2" fill="#1d1a2f"/>${alle(3, i => { const a = -90 + 60 + i * 120, p = (r, g) => `${r1(r * cos(rad(g)))} ${r1(r * sin(rad(g)))}`; return `<path d="M${p(5, a - 30)}L${p(13.5, a - 30)}A13.5 13.5 0 0 1 ${p(13.5, a + 30)}L${p(5, a + 30)}A5 5 0 0 0 ${p(5, a - 30)}Z" fill="#1d1a2f"/>`; })}` }, plass = { radio: 48, mikro: 113, infra: 181, uv: 249, rontgen: 304, gamma: 356 };
    const s2 = 26, s3 = 338, spekt = h.lin(fra(20, i => nmFarge(748 - i * 366 / 19)), 0);
    return h.pynt(strek(linjer(bol), "#ffe58a", 2.4)) + reg.map(([k, a, b, f]) => h.d(k, boks(x(a), by, x(b) - x(a), bh, 0, h.lin(f, 0)) + flytt(plass[k], 92, ik[k], 0, 1))).join("") +
      h.d("synlig", boks(xa, by - 5, xb - xa, bh + 10, 1, spekt, "#fff", 1.4) + boks(s2, 264, s3, 26, 5, spekt, "#fff", 1.8)) + h.pynt(strek(`M${r1(xa)} ${by + bh + 5}L${s2 + 1} 263M${r1(xb)} ${by + bh + 5}L${s2 + s3 - 1} 263`, "#fff", 1.2, `opacity=".45"`) + txt(s2, 309, "750 nm", { f: "#fff", a: "start", s: 13 }) + txt(s2 + s3, 309, "380 nm", { f: "#fff", a: "end", s: 13 }) + txt(195, 311, "mer energi  →", { f: "#ffd23f", s: 14 }) + boks(17, by, 357, bh, 4, "none", "#fff", 1.4)) +
      h.pynt([[3, "1 km"], [0, "1 m"], [-3, "1 mm"], [-6, "1 µm"], [-9, "1 nm"], [-12, "1 pm"]].map(([l, t]) => strek(`M${x(l)} ${by}v-7`, "#cfd2f5", 1.6) + txt(x(l) - (l === 3 ? 4 : 0), by - 11, t, { s: 13, f: "#cfd2f5", a: l === 3 ? "start" : "middle" })).join(""));
  }
});
/* ================= KOMMUNIKASJON ================= */
const mast = (h, s = 1, f = "#e8503a") => `<g transform="scale(${s})"><path d="M-22 0L-4 -118H4L22 0M-18.5 -22H18.5M-15 -46H15M-11.5 -70H11.5M-8 -94H8M-22 0L15 -46M22 0L-15 -46M-15 -46L8 -94M15 -46L-8 -94" fill="none" stroke="#3a4260" stroke-width="5" stroke-linejoin="round"/><path d="M-22 0L-4 -118H4L22 0M-18.5 -22H18.5M-15 -46H15M-11.5 -70H11.5M-8 -94H8M-22 0L15 -46M22 0L-15 -46M-15 -46L8 -94M15 -46L-8 -94" fill="none" stroke="#c3ccde" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 -118V-138" stroke="#3a4260" stroke-width="3.4" stroke-linecap="round"/><circle cy="-140" r="4" fill="${f}" stroke="#7a1d0f" stroke-width="1.2"/><path d="M-30 0H30V7H-30Z" fill="#8d95ab" stroke="#3a4260" stroke-width="1.6"/></g>`;
const mobil = (h, x, y, s = 1, v = 0, skjerm = "") => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${v}) scale(${s})"><rect x="-15" y="-29" width="30" height="58" rx="6" fill="${h.lin(["#4a5474", "#1f2338"])}" stroke="#14182b" stroke-width="1.6"/><rect x="-12" y="-24" width="24" height="46" rx="2.5" fill="${h.lin(["#dff4ff", "#8ccdea"])}"/>${skjerm}<path d="M-3 25.5H3" stroke="#8d95ab" stroke-width="2" stroke-linecap="round"/><path d="M-10 -22H-2L-10 -4Z" fill="#fff" opacity=".55"/></g>`;
bilde("radio", {
  navn: "Fra radiostudio til radio", b: 390, h: 300, bunn: "himmel",
  deler: {
    studio: ["mikrofonen", [44, 74], [8, 20, "start"], "Gjør lyden om til et elektrisk signal."],
    sender: ["senderen", [150, 104], [158, 20, "start"], "Legger signalet på en radiobølge med høy frekvens (bærebølgen) og sender den ut."],
    bolger: ["radiobølger", [259, 66], [240, 30, "start"], "Går med lysets fart: 300 000 kilometer på ett sekund."],
    mottaker: ["radioen", [338, 134], [382, 180, "end"], "Antennen fanger bølgen. Radioen henter ut signalet og gjør det om til lyd igjen."],
    am: ["AM", [118, 228], [24, 233, "start"], "Amplitudemodulasjon: signalet gjør bærebølgen høyere og lavere."],
    fm: ["FM", [118, 274], [24, 279, "start"], "Frekvensmodulasjon: signalet gjør at bølgene kommer tettere og lenger fra hverandre."]
  },
  tegn: (h, o) => {
    const ro = stille(o), sig = x => sin((x - 70) / 300 * 4 * PI), am = funk(70, 374, 500, x => 228 - 17 * (.56 + .42 * sig(x)) * sin((x - 70) * .82)); let f = 0; const fm = linjer(fra(501, i => { const x = 70 + 304 * i / 500; f += .608 * (.86 + .5 * sig(x)); return [x, 274 - 12 * sin(f)]; }));
    const ringer = fra(4, i => { const s = (r, op) => strek(bue(150, 18, r, -34, 44), LIL, 3, `opacity="${op}"`); return s(40 + i * 40, 1 - i * .2); }).join("");
    return h.pynt(`<path d="M0 162Q90 142 190 160T390 154V196H0Z" fill="${h.lin(["#a5d785", "#76b559"])}"/><rect y="194" width="390" height="106" fill="#eef0fa"/><path d="M0 194H390" stroke="#c3c9e2" stroke-width="1.6"/>`) +
      h.d("bolger", ringer) + h.d("sender", flytt(150, 162, mast(h, 1.02))) + h.pynt(strek("M50 146C70 176 104 172 126 168", "#2b3150", 3)) +
      h.d("studio", `<g transform="translate(46 84)"><path d="M0 28V60M-20 62H20" stroke="#3a4260" stroke-width="5" stroke-linecap="round"/><path d="M-19 -6V8A19 19 0 0 0 19 8V-6" fill="none" stroke="#3a4260" stroke-width="4"/><rect x="-13" y="-40" width="26" height="56" rx="13" fill="${h.lin(["#dfe4f0", "#9aa3b9", "#5b6480"], 0)}" stroke="#2b3150" stroke-width="1.8"/><path d="M-13 -20H13M-13 -12H13M-13 -4H13M-7 -38V-2M0 -40V-2M7 -38V-2" stroke="#2b3150" stroke-width="1.1" opacity=".7"/><rect x="-13" y="0" width="26" height="5" fill="#e8503a"/></g>` + strek("M14 60q-7 12 0 24M6 54q-12 18 0 36", ROD, 2.4)) +
      h.d("mottaker", `<g transform="translate(326 134)"><path d="M34 -24L58 -78" stroke="#59627a" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="-79" r="3" fill="#59627a"/><rect x="-46" y="-26" width="92" height="56" rx="9" fill="${h.lin(["#f2a04a", "#d9741f", "#a34f0e"])}" stroke="#6b3207" stroke-width="2"/><circle cx="-20" cy="2" r="19" fill="#4a2c14" stroke="#6b3207" stroke-width="1.6"/>${alle(5, i => strek(`M${-34 + i * 7} -8V12`, "#c98a4a", 1.6))}<rect x="6" y="-16" width="33" height="13" rx="2" fill="#fff6d8" stroke="#6b3207" stroke-width="1.3"/><path d="M12 -5v-5M19 -5v-7M26 -5v-5M33 -5v-7" stroke="#6b3207" stroke-width="1.2"/><path d="M24 -4V-15" stroke="#e8230f" stroke-width="2"/><circle cx="14" cy="13" r="6" fill="#fff0cf" stroke="#6b3207" stroke-width="1.4"/><circle cx="32" cy="13" r="6" fill="#fff0cf" stroke="#6b3207" stroke-width="1.4"/><path d="M-40 -21H36" stroke="#fff" stroke-width="2.4" opacity=".5" stroke-linecap="round"/></g>`) +
      h.d("am", strek(funk(70, 374, 80, x => 228 - 17 * (.56 + .42 * sig(x))), ROD, 1.8, `stroke-dasharray="5 4"`) + strek(am, "#1d5fd6", 1.9)) + h.d("fm", strek(fm, "#1f8a4c", 1.9));
  }
});
sim("modulasjon", {
  navn: "Signal, bærebølge og AM eller FM", b: 380, h: 262, bunn: "lab",
  styr: { type: ["Modulasjon", { am: "AM (amplitude)", fm: "FM (frekvens)" }], f: ["Frekvensen til signalet", 1, 5, 1], a: ["Styrken på signalet", 0, 100, 10, "%"] }, start: { type: "am", f: 2, a: 80 }, tid: () => Infinity,
  verdi: o => ({ signal: o.f, styrke: o.a }),
  les: o => [["Endrer seg", o.type === "am" ? "høyden på bærebølgen" : "tettheten på bærebølgen"], ["Er lik hele tiden", o.type === "am" ? "frekvensen" : "amplituden"]],
  tegn: (h, o, t) => {
    const x0 = 24, x1 = 356, L = x1 - x0, k = 2 * PI * o.f / L, m = o.a / 100, s = x => sin(k * (x - x0) - t * 2.2), n = 520, kc = 2 * PI / 9; let f = 0;
    const ut = linjer(fra(n + 1, i => { const x = x0 + L * i / n; f += kc * L / n * (o.type === "fm" ? 1 + .55 * m * s(x) : 1); return [x, 214 - (o.type === "am" ? 17 * (1 + .95 * m * s(x)) : 26) * sin(f - t * 7)]; })), bak = (y, hh) => boks(x0 - 12, y - hh / 2, L + 24, hh, 8, "#ffffff", "#cfd5ea", 1.4) + strek(`M${x0 - 6} ${y}H${x1 + 6}`, "#cfd5ea", 1.2);
    return txt(x0 - 10, 18, "Signalet (lyden)", { a: "start", f: "#b52c16" }) + bak(48, 48) + strek(funk(x0, x1, 120, x => 48 - 19 * m * s(x)), ROD, 3) + txt(x0 - 10, 92, "Bærebølgen", { a: "start", f: "#4c4766" }) + bak(118, 40) + strek(funk(x0, x1, 420, x => 118 - 14 * sin(kc * (x - x0) - t * 7)), "#7d86a5", 1.8) +
      txt(x0 - 10, 160, "Det antennen sender ut", { a: "start", f: "#1d4ba6" }) + bak(214, 84) + (o.type === "am" ? strek(funk(x0, x1, 90, x => 214 - 17 * (1 + .95 * m * s(x))), ROD, 1.8, `stroke-dasharray="5 4"`) + strek(funk(x0, x1, 90, x => 214 + 17 * (1 + .95 * m * s(x))), ROD, 1.8, `stroke-dasharray="5 4" opacity=".5"`) : "") + strek(ut, "#1d5fd6", 2);
  }
});
const bittall = (v, n) => v.toString(2).padStart(n, "0");
const signalF = x => .5 + .34 * sin(2 * PI * x * 1.15 + .3) + .13 * sin(2 * PI * x * 3.1 + 1);
bilde("digital", {
  navn: "Fra analogt til digitalt", b: 380, h: 270, bunn: "lab",
  deler: {
    analogt: ["analogt signal", [80, 69], [92, 22, "start"], "Endrer seg jevnt og kan ha alle verdier."],
    maaling: ["måling", [142, 104], [178, 58, "start"], "Datamaskinen måler signalet mange tusen ganger i sekundet. Det heter sampling."],
    trinn: ["trinn", [19, 82], [26, 22], "Hver måling rundes av til nærmeste trinn. Her er det åtte trinn, fra 0 til 7."],
    bits: ["nuller og enere", [208, 226], [190, 262], "Hvert trinn skrives med tre siffer: 000 er 0 og 111 er 7. Det er det digitale signalet.", [208, 249]]
  },
  tegn: h => {
    const x0 = 52, x1 = 366, y0 = 192, H = 146, Y = v => y0 - v / 7 * H, n = 9, X = i => x0 + 18 + i * (x1 - x0 - 34) / (n - 1), f = x => signalF((x - x0) / (x1 - x0)) * 7, q = fra(n, i => klem(Math.round(f(X(i))), 0, 7));
    return h.pynt(boks(x0 - 8, 34, x1 - x0 + 14, y0 - 28, 8, "#ffffff", "#cfd5ea", 1.4)) + h.d("trinn", alle(8, i => strek(`M${x0} ${r1(Y(i))}H${x1}`, "#cfd5ea", 1.3, `stroke-dasharray="4 5"`) + txt(x0 - 16, Y(i) + 5, i, { s: 14, f: "#4c4766" }))) +
      h.d("analogt", strek(funk(x0, x1, 100, x => Y(f(x))), ROD, 3.4)) + h.d("maaling", q.map((v, i) => strek(`M${r1(X(i))} ${y0}V${r1(Y(v))}`, BLA, 3) + ring(X(i), Y(v), 5.4, "#fff", BLA, 2.8)).join("")) +
      h.d("bits", q.map((v, i) => boks(X(i) - 15.5, 206, 31, 26, 5, i % 2 ? "#e6eefe" : "#d5e2fd", "#2f6fe0", 1.4) + txt(X(i), 224, bittall(v, 3), { s: 14, f: "#1d3f86" })).join(""));
  }
});
sim("digitalisering", {
  navn: "Hvor mange målinger og bit trengs?", b: 380, h: 246, bunn: "lab",
  styr: { m: ["Målinger", 4, 40, 1], b: ["Bit per måling", 1, 6, 1] }, start: { m: 12, b: 3 },
  verdi: o => ({ trinn: 2 ** o.b, bit: o.m * o.b, malinger: o.m }),
  les: o => [["Antall trinn", 2 ** o.b], ["Bit til sammen", o.m * o.b], ["Første måling", bittall(klem(Math.round(signalF(.5 / o.m) * (2 ** o.b - 1)), 0, 2 ** o.b - 1), o.b)]],
  tegn: (h, o) => {
    const x0 = 22, x1 = 360, y0 = 218, H = 184, N = 2 ** o.b - 1, Y = v => y0 - v / N * H, w = (x1 - x0) / o.m, q = fra(o.m, i => klem(Math.round(signalF((i + .5) / o.m) * N), 0, N));
    return boks(x0 - 8, 22, x1 - x0 + 16, H + 22, 8, "#ffffff", "#cfd5ea", 1.4) + (N < 33 ? alle(N + 1, i => strek(`M${x0} ${r1(Y(i))}H${x1}`, "#dbe0f0", 1.1)) : "") + q.map((v, i) => `<rect x="${r1(x0 + i * w)}" y="${r1(Y(v))}" width="${r1(w)}" height="${r1(y0 - Y(v) + 2)}" fill="${i % 2 ? "#cfe0ff" : "#dfeaff"}"/>`).join("") + strek(funk(x0, x1, 120, x => y0 - signalF((x - x0) / (x1 - x0)) * H), ROD, 3) +
      strek("M" + q.map((v, i) => `${r1(x0 + i * w)} ${r1(Y(v))}H${r1(x0 + (i + 1) * w)}`).join("L"), "#1d5fd6", 3) + q.map((v, i) => ring(x0 + (i + .5) * w, Y(v), Math.min(4, w * .3), "#fff", "#1d5fd6", 2)).join("") + txt(x0 + 4, 16, "analogt", { a: "start", f: "#b52c16" }) + txt(x0 + 78, 16, "digitalt", { a: "start", f: "#1d4ba6" });
  }
});
bilde("mobilnett", {
  navn: "Slik når en melding fram", b: 390, h: 300, bunn: "himmel",
  deler: {
    fra: ["mobilen din", [52, 238], [8, 292, "start"], "Sender radiobølger til den nærmeste basestasjonen."],
    base: ["basestasjon", [110, 128], [72, 52], "Antenner som fanger signalet fra mobilene i området sitt."],
    celle: ["celle", [158, 236], [158, 292], "Området én basestasjon dekker. Går du videre, tar neste celle over."],
    fiber: ["fiberkabel", [242, 213], [244, 292], "Mellom basestasjonene går det meste som lys i kabler under bakken."],
    sentral: ["sentralen", [196, 146], [196, 52], "Finner ut hvor mottakeren er, og sender meldingen dit."],
    til: ["den som får\nmeldingen", [344, 238], [384, 278, "end"], "Mobilen tar imot radiobølgene og gjør dem om til tekst, lyd og bilde."]
  },
  tegn: (h, o) => {
    const ro = stille(o), sekskant = (x, y, r, f) => `<path d="${linjer(fra(6, i => [x + r * cos(i * PI / 3), y + r * .42 * sin(i * PI / 3)]))}Z" fill="${f}" stroke="#4b8439" stroke-width="2" stroke-linejoin="round"/>`;
    const base = (x, y) => flytt(x, y, `<path d="M-5 0L-2.5 -86H2.5L5 0Z" fill="${h.lin(["#eef1f7", "#9aa3b9"], 0)}" stroke="#3a4260" stroke-width="1.6"/>${[-11, -3.5, 4].map((d, i) => `<rect x="${d}" y="-92" width="7" height="26" rx="2" fill="${h.lin(["#ffffff", "#c3ccde"], 0)}" stroke="#3a4260" stroke-width="1.4"/>`).join("")}<path d="M-10 -62H10" stroke="#3a4260" stroke-width="2.4"/><ellipse cy="0" rx="13" ry="4" fill="#8d95ab" stroke="#3a4260" stroke-width="1.4"/>`);
    const fib = "M110 216C120 246 150 210 196 198C240 212 270 246 282 216", bol = (x, y, s) => strek([0, 1, 2].map(i => bue(x, y, 14 + i * 10, s ? 130 : -30, s ? 190 : 50)).join(""), LIL, 2.8);
    return h.pynt(`<path d="M0 168Q80 150 190 164T390 158V300H0Z" fill="${h.lin(["#bfe3a2", "#8cc56b"])}"/>` + sekskant(196, 192, 66, "#a7d587") + `<g opacity=".95">${sekskant(295, 233.6, 66, "#a7d587")}</g>`) + h.d("celle", sekskant(97, 233.6, 66, "#c9ecaf")) +
      h.d("fiber", strek(fib, "#5c3208", 6) + strek(fib, "#ff9d3c", 3) + (h.anim && !ro ? alle(2, i => h.folg(fib, ring(0, 0, 4.4, "#fff", "#ff5a1f", 2), { v: 3, d: i * 1.5 })) : ring(150, 214.5, 4.4, "#fff", "#ff5a1f", 2) + ring(238, 212, 4.4, "#fff", "#ff5a1f", 2))) +
      h.d("sentral", `<g transform="translate(196 200)"><path d="M-30 -8L0 4V-50L-30 -62Z" fill="${h.lin(["#dfe4f0", "#a9b3c9"])}" stroke="#3a4260" stroke-width="1.6" stroke-linejoin="round"/><path d="M30 -8L0 4V-50L30 -62Z" fill="${h.lin(["#aab4ca", "#747f99"])}" stroke="#3a4260" stroke-width="1.6" stroke-linejoin="round"/><path d="M-30 -62L0 -74L30 -62L0 -50Z" fill="#f4f6fa" stroke="#3a4260" stroke-width="1.6" stroke-linejoin="round"/>${alle(4, i => `<path d="M-24 ${-49 + i * 11}L-6 ${-42 + i * 11}M6 ${-42 + i * 11}L24 ${-49 + i * 11}" stroke="${["#2fae8d", "#3b82f6", "#f08c1a", "#2fae8d"][i]}" stroke-width="3.4" stroke-linecap="round"/>`)}</g>`) +
      h.d("base", base(110, 216) + bol(110, 142, 1)) + h.pynt(base(282, 216) + bol(282, 142, 0)) + h.d("fra", mobil(h, 50, 236, .86, -10, `<rect x="-9" y="-12" width="15" height="9" rx="3" fill="#fff" stroke="#2b6f99" stroke-width="1"/><rect x="-5" y="2" width="14" height="9" rx="3" fill="#6fe29a" stroke="#1f7a45" stroke-width="1"/>`)) + h.d("til", mobil(h, 344, 234, .86, 10, `<rect x="-9" y="-10" width="16" height="10" rx="3" fill="#6fe29a" stroke="#1f7a45" stroke-width="1"/>`));
  }
});
const satellitt = (h, x, y, s, v) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${v}) scale(${s})"><path d="M-46 -9H-14V9H-46ZM14 -9H46V9H14Z" fill="${h.lin(["#4f7fd6", "#27488f"])}" stroke="#14264f" stroke-width="1.6"/><path d="M-38 -9V9M-30 -9V9M-22 -9V9M22 -9V9M30 -9V9M38 -9V9M-46 0H-14M14 0H46" stroke="#9fc0ff" stroke-width="1"/><rect x="-13" y="-12" width="26" height="24" rx="3" fill="${h.lin(["#fff0c4", "#e5b94c", "#a87a18"])}" stroke="#5c4208" stroke-width="1.6"/><path d="M-9 12Q0 24 9 12Z" fill="#eef1f7" stroke="#59627a" stroke-width="1.4"/><path d="M0 18V25" stroke="#59627a" stroke-width="2"/></g>`;
bilde("gps", {
  navn: "Satellitter finner ut hvor du er", b: 390, h: 310, bunn: "natt",
  deler: {
    satellitt: ["satellitt", [70, 52], [8, 22, "start"], "Går rundt jorda omtrent 20 000 kilometer over oss, og sender hele tiden ut tid og sted."],
    signal: ["radiosignal", [126, 117], [112, 92, "end"], "Går med lysets fart. Tiden det bruker, forteller hvor langt unna satellitten er."],
    avstand: ["samme avstand", [322, 138], [384, 106, "end"], "Alle steder på sirkelen er like langt fra satellitten. Du er der sirklene møtes."],
    mottaker: ["mottakeren", [198, 204], [198, 290], "Mobilen bruker signaler fra minst fire satellitter for å regne ut stedet og tiden nøyaktig."],
    jorda: ["jorda", [70, 256], [40, 296], "Satellittene ligger så langt ute at flere av dem kan ses fra alle steder på jorda."]
  },
  tegn: h => {
    const M = [198, 200], S = [[70, 52, -28], [196, 40, 4], [326, 62, 32]], F0 = ["#ff8d7d", "#6fe29a", "#8dbbff"], cx = 195, cy = 520, R = 320, jord = `<circle cx="${cx}" cy="${cy}" r="${R}"/>`;
    return h.pynt(alle(46, () => ring(h.r.tall() * 390, h.r.tall() * 200, .5 + h.r.tall() * .9, "#fff", "", 0, `opacity="${r1(.4 + h.r.tall() * .6)}"`))) +
      h.d("jorda", `<circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="#7cc6ff" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${h.lin([["#5fb6ea", 0], ["#2b7fc4", .12], ["#164f88", .35]])}"/>` + h.klipp(jord, `<path d="M96 236Q118 214 150 220Q166 206 196 210Q226 204 236 220Q262 226 252 246Q262 268 236 274Q214 292 186 280Q150 290 132 268Q96 268 96 236Z" fill="${h.lin(["#9ad07a", "#5d9f48"])}" stroke="#3f7a30" stroke-width="1.6"/><path d="M300 236Q330 232 350 252Q386 262 390 300H320Q292 268 300 236ZM0 262Q30 250 42 270Q60 286 40 310H0Z" fill="${h.lin(["#8cc56b", "#528f3f"])}" stroke="#3f7a30" stroke-width="1.6"/><path d="M130 236q20 -10 34 2M206 226q18 -4 26 8" stroke="#fff" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/>`)) +
      h.d("avstand", h.klipp(`<rect width="390" height="310"/>`, S.map(([x, y], i) => ring(x, y, hyp(M[0] - x, M[1] - y), F0[i], F0[i], 2.4, `fill-opacity=".05" stroke-dasharray="7 6"`)).join(""))) +
      h.d("signal", S.map(([x, y], i) => { const v = atan2(M[1] - y, M[0] - x), L = hyp(M[0] - x, M[1] - y); return pil(x + 24 * cos(v), y + 24 * sin(v), x + (L - 24) * cos(v), y + (L - 24) * sin(v), F0[i], 2.8); }).join("")) + h.d("satellitt", S.map(([x, y, v]) => satellitt(h, x, y, .72, v)).join("")) + h.d("mottaker", ring(M[0], M[1] + 4, 20, "#fff", "", 0, `opacity=".25"`) + mobil(h, M[0], M[1] + 4, .72, 0, `<path d="M0 12C-9 0 -8 -10 0 -10C8 -10 9 0 0 12Z" fill="#e8482f" stroke="#7a1d0f" stroke-width="1.2"/><circle cy="-2.6" r="2.6" fill="#fff"/>`));
  }
});
/* ================= ELEKTRISITET ================= */
/* ---- F.krets: koblingsskjema med symbolene som brukes i norske lærebøker (IEC) ---- */
const KNAVN = { paere: "lyspære", motstand: "motstand", varmotstand: "variabel motstand", bryter: "bryter", batteri: "batteri", vekselspenning: "vekselspenning", amperemeter: "amperemeter", voltmeter: "voltmeter", motor: "motor", diode: "diode", lysdiode: "lysdiode", kondensator: "kondensator", spole: "spole", sikring: "sikring", ldr: "lysfølsom motstand", termistor: "termistor", ledning: "ledning", ukjent: "ukjent del", jord: "jord" };
const KALIAS = { "pære": "paere", lampe: "paere", "lyspære": "paere", resistor: "motstand", A: "amperemeter", V: "voltmeter", led: "lysdiode", "apenbryter": "bryter" };
// Halv bredde og halv høyde på symbolene
const KMAAL = { paere: [15, 15], motstand: [21, 8.5], varmotstand: [21, 16], bryter: [17, 14], batteri: [4, 15], vekselspenning: [15, 15], amperemeter: [15, 15], voltmeter: [15, 15], motor: [15, 15], diode: [11, 11], lysdiode: [11, 20], kondensator: [4.5, 13], spole: [22, 9], sikring: [19, 7.5], ldr: [21, 21], termistor: [21, 15], ledning: [0, 2], ukjent: [21, 13], jord: [9, 9] };
const KINK = "var(--ink,#1d1a2f)";
function ksymbol(t, { rot = 0, apen = false, lyser = false, celler = 1, f = KINK } = {}) {
  const s = (d, b = 2.6) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`, bok = b => `<text transform="rotate(${-rot})" y="6" font-size="17" font-weight="800" text-anchor="middle" fill="${f}">${b}</text>`, c = (fy = "none") => `<circle r="15" fill="${fy}" stroke="${f}" stroke-width="2.6"/>`;
  switch (t) {
    case "paere": return (lyser ? `<circle r="25" fill="#ffd23f" opacity=".35"/>` : "") + `<circle r="15" fill="${lyser ? "#ffd23f" : "none"}" stroke="${f}" stroke-width="2.6"/><path d="M-10.6 -10.6L10.6 10.6M-10.6 10.6L10.6 -10.6" stroke="${lyser ? "#1d1a2f" : f}" stroke-width="2.4"/>`;
    case "motstand": return `<rect x="-21" y="-8.5" width="42" height="17" fill="none" stroke="${f}" stroke-width="2.6"/>`;
    case "varmotstand": return `<rect x="-21" y="-8.5" width="42" height="17" fill="none" stroke="${f}" stroke-width="2.6"/>` + s("M-15 16L14 -14", 2.2) + spiss(16, -16, atan2(-30, 29), f, 10);
    case "bryter": return `<circle cx="-15" r="3.2" fill="${f}"/><circle cx="15" r="3.2" fill="${f}"/>` + s(apen ? "M-15 0L11 -14" : "M-15 0L15 0", apen ? 2.8 : 4.6);
    case "batteri": { const n = klem(celler, 1, 3), p = fra(n, i => (i - (n - 1) / 2) * 13); return p.map(x => s(`M${x + 4} -15V15`, 2.4) + s(`M${x - 4} -8V8`, 5)).join("") + `<g transform="translate(${p[n - 1] + 13} -12)"><path d="M-4 0H4M0 -4V4" stroke="#d92d1c" stroke-width="2.2" stroke-linecap="round"/></g>`; }
    case "vekselspenning": return c() + s("M-8 0C-5 -9 -3 -9 0 0C3 9 5 9 8 0", 2.4);
    case "amperemeter": return c() + bok("A"); case "voltmeter": return c() + bok("V"); case "motor": return c() + bok("M");
    case "diode": case "lysdiode": return `<path d="M-10 -10L10 0L-10 10Z" fill="${t === "lysdiode" && lyser ? "#ffd23f" : "none"}" stroke="${f}" stroke-width="2.6" stroke-linejoin="round"/>` + s("M10 -10V10") + s("M-10 0H10", 1.6) + (t === "lysdiode" ? [0, 9].map(x => s(`M${x - 2} -11L${x + 5} -19`, 1.8) + spiss(x + 6.5, -20.7, atan2(-8, 7), f, 7)).join("") : "");
    case "kondensator": return s("M-4.5 -13V13M4.5 -13V13", 3); case "spole": return s("M-22 0a5.5 6.5 0 0 1 11 0a5.5 6.5 0 0 1 11 0a5.5 6.5 0 0 1 11 0a5.5 6.5 0 0 1 11 0");
    case "sikring": return `<rect x="-19" y="-7.5" width="38" height="15" fill="none" stroke="${f}" stroke-width="2.6"/>` + s("M-19 0H19", 2);
    case "ldr": return `<rect x="-21" y="-8.5" width="42" height="17" fill="none" stroke="${f}" stroke-width="2.6"/>` + [-7, 4].map(x => s(`M${x - 6} -22L${x + 1} -13.5`, 1.8) + spiss(x + 2, -12, atan2(8.5, 7), f, 7)).join("");
    case "termistor": return `<rect x="-21" y="-8.5" width="42" height="17" fill="none" stroke="${f}" stroke-width="2.6"/>` + s("M-22 15H-14L14 -15", 2.2) + `<text transform="translate(-16 -13) rotate(${-rot})" font-size="13" font-weight="700" text-anchor="middle" fill="${f}">t°</text>`;
    case "ukjent": return `<rect x="-21" y="-13" width="42" height="26" rx="4" fill="none" stroke="${f}" stroke-width="2.6" stroke-dasharray="5 4"/>` + bok("?"); case "jord": return s("M0 -9V0M-9 0H9M-5.5 4.5H5.5M-2 9H2"); case "ledning": return "";
  }
  throw new Error("F.krets: ukjent komponent «" + t + "». Bruk " + Object.keys(KNAVN).join(", "));
}
const knorm = (c, maal) => {
  if (Array.isArray(c)) return c.length === 1 ? knorm(c[0], maal) : { serie: c.map(x => knorm(x, maal)) }; if (typeof c === "string") c = { t: c };
  if (c.volt) { const { volt, ...r } = c; return { parallell: [knorm(r, maal), { t: "voltmeter", verdi: typeof volt === "string" ? volt : undefined, maal: volt === true && maal }], maaler: 1 }; }
  if (c.parallell) return { parallell: c.parallell.map(x => knorm(x, maal)) }; if (c.serie) return { serie: c.serie.map(x => knorm(x, maal)) };
  const t = KALIAS[c.t] || c.t; if (!KMAAL[t]) ksymbol(t); return { ...(c.t === "apenbryter" ? { apen: true } : {}), ...c, t, maal: c.maal === undefined ? maal : c.maal };
};
// Motstanden i en del: bryter åpen, voltmeter og kondensator slipper ikke strøm gjennom
const kohm = c => c.serie ? c.serie.reduce((s, x) => s + kohm(x), 0) : c.parallell ? (() => { let g = 0; for (const x of c.parallell) { const r = kohm(x); if (r === 0) return 0; g += 1 / r; } return g ? 1 / g : Infinity; })() : c.t === "bryter" ? (c.apen ? Infinity : 0) : c.t === "voltmeter" || c.t === "kondensator" ? Infinity : /^(amperemeter|ledning|sikring|spole|diode|batteri)$/.test(c.t) ? c.r || 0 : c.r === undefined ? 10 : c.r;
const kloes = (c, I, U) => { c.I = I; c.U = U; if (c.serie) { const R = kohm(c); c.serie.forEach(x => { const r = kohm(x); isFinite(R) ? kloes(x, I, I * r) : kloes(x, 0, isFinite(r) ? 0 : U); }); } else if (c.parallell) { let tatt = false; const kort = c.parallell.some(x => kohm(x) === 0); c.parallell.forEach(x => { const r = kohm(x); if (kort) { kloes(x, r === 0 && !tatt ? I : 0, 0); if (r === 0) tatt = true; } else kloes(x, isFinite(r) ? U / r : 0, U); }); } };
function kbygg(o) {
  const alle0 = [...(o.serie || []), ...(o.parallell ? [{ parallell: o.parallell }] : [])]; if (!alle0.length) throw new Error("F.krets trenger serie eller parallell");
  const k0 = typeof o.kilde === "string" ? { t: o.kilde } : { t: "batteri", ...(o.kilde || {}) }, kilde = { ...k0, u: k0.u !== undefined ? k0.u : o.spenning, celler: k0.celler || o.celler }, l = alle0.map(c => knorm(c, o.maal)), hel = { serie: l }, R = kohm(hel), U = kilde.u === undefined ? 9 : kilde.u, kort = R === 0, I = kort ? Infinity : U / R; if (!kort) kloes(hel, I, U); return { l, kilde, R, U, I, kort };
}
// Regner ut kretsen: { R, U, I, P, kortslutning, deler: [{ t, navn, R, U, I, P }] }. Strømmen i ampere, spenningen i volt
F.kretsregn = o => { const K0 = kbygg(o), ut = [], gaa = c => c.serie || c.parallell ? (c.serie || c.parallell).forEach(gaa) : ut.push({ t: c.t, navn: c.navn, R: kohm(c), U: c.U, I: c.I, P: c.U * c.I }); K0.l.forEach(gaa); return { R: K0.R, U: K0.U, I: K0.I, P: K0.kort ? Infinity : K0.U * K0.I, kortslutning: K0.kort, deler: ut }; };
F.krets = (o = {}) => {
  const { l, kilde, I, kort } = kbygg(o), S = 14, ledn = [], ting = [], rund = x => tall(Math.round(x * 1000) / 1000), ordbredde = t => navnBredde(t, 15);
  const etikett = c => { if (c.tekst !== undefined) return c.tekst; const e = c.t === "batteri" || c.t === "vekselspenning" ? (c.u === undefined ? "" : rund(c.u) + " V") : c.t === "amperemeter" ? (c.maal && isFinite(c.I) ? rund(c.I) + " A" : "") : c.t === "voltmeter" ? (c.maal && isFinite(c.U) ? rund(c.U) + " V" : "") : c.r === undefined ? "" : rund(c.r) + " Ω", v = c.skjul ? "?" : c.verdi !== undefined ? c.verdi : e; return [c.navn, v].filter(Boolean).join(" = "); };
  const maal = c => { if (c.serie) { c.serie.forEach(maal); c.w = c.serie.reduce((s, x) => s + x.w, 0); c.o = Math.max(...c.serie.map(x => x.o)); c.i = Math.max(...c.serie.map(x => x.i)); } else if (c.parallell) { c.parallell.forEach(maal); c.w = Math.max(...c.parallell.map(x => x.w)) + 2 * S; let v = 0; c.rad = c.parallell.map((x, j) => { if (j) v += Math.max(38, c.parallell[j - 1].i + x.o + 4); return v; }); c.o = c.parallell[0].o; c.i = v + c.parallell[c.parallell.length - 1].i; } else { const [b, h0] = KMAAL[c.t], hh = c.t === "paere" && (o.lys || c.lys) && c.lys !== false && c.I > 1e-9 ? 24 : h0; c.e = etikett(c); c.hb = b + (c.t === "batteri" ? (klem(c.celler || 1, 1, 3) - 1) * 6.5 : 0); c.hh = hh; c.w = c.t === "ledning" ? 24 : Math.max(2 * c.hb + 2 * S, c.e ? ordbredde(c.e) + 14 : 0); c.o = hh + (c.e ? 22 : 4); c.i = Math.max(12, c.t === "ldr" || c.t === "lysdiode" ? 12 : hh + 2); } return c; };
  l.forEach(maal); const K1 = maal(knorm({ ...kilde }, false)), kb = K1.parallell ? K1.parallell[0] : K1; [K1, kb].forEach(c => { c.I = I; }); if (K1.parallell) { K1.parallell[1].U = kort ? 0 : kilde.u; K1.parallell[1].maal = o.maal; maal(K1); }
  // Fordel delene rundt: venstre side, topp, høyre side (i rekkefølge med strømmen, fra plusspolen)
  let side = { v: [], t: [...l], h: [], b: [] }; if (o.sider) { let i = 0; for (const k of ["v", "t", "h", "b"]) { side[k] = l.slice(i, i + (o.sider[k] || 0)); i += o.sider[k] || 0; } side.t.push(...l.slice(i)); } else { const br = () => side.t.reduce((s, x) => s + x.w, 0), enk = c => c && !c.serie && !c.parallell; if (br() > 230 && side.t.length > 2 && enk(side.t[side.t.length - 1])) side.h.push(side.t.pop()); if (br() > 230 && side.t.length > 2 && enk(side.t[0])) side.v.push(side.t.shift()); if (br() > 270 && side.t.length > 3 && enk(side.t[side.t.length - 1])) { side.b.unshift(...side.h.splice(0)); side.h.push(side.t.pop()); } }
  const sum = (a, k) => a.reduce((s, x) => s + x[k], 0), maks = (a, k, d = 0) => a.reduce((s, x) => Math.max(s, x[k]), d), bunn = [...side.b, K1], ty = c => c.serie ? c.serie.forEach(ty) : 0;
  const lu = a => a.some(c => c.serie || c.parallell) ? 24 : 6, ev = side.v.length ? maks(side.v, "i") + 4 : 0, eh = side.h.length ? maks(side.h, "i") + 4 : 0, W = Math.max(o.b ? o.b - 60 : 150, sum(side.t, "w") + lu(side.t) * (side.t.length + 1) + ev + eh, sum(bunn, "w") + lu(bunn) * (bunn.length + 1) + ev + eh), H = Math.max(96, maks(side.t, "i") + maks(bunn, "i") + 16, sum(side.v, "w") + 14, sum(side.h, "w") + 14);
  const eb = c => c.e ? ordbredde(c.e) + 12 : 6, m = { v: 16 + side.v.reduce((s, c) => Math.max(s, c.hh !== undefined ? c.hh + eb(c) : c.o), 0), h: 16 + side.h.reduce((s, c) => Math.max(s, c.hh !== undefined ? c.hh + eb(c) : c.o), 0), t: 6 + maks(side.t, "o", 8), b: 6 + maks(bunn, "o", 8) }, x0 = m.v, y0 = m.t, x1 = x0 + W, y1 = y0 + H;
  const M = { v: [(u, v) => [x0 + v, y1 - u], -90], t: [(u, v) => [x0 + u, y0 + v], 0], h: [(u, v) => [x1 - v, y0 + u], 90], b: [(u, v) => [x1 - u, y1 - v], 180] }; const prikk = [], piler = [];
  const strekk = (P, u0, u1, v) => { if (u1 - u0 > .1) ledn.push([P(u0, v), P(u1, v)]); };
  const pilen = (P, u, v, a, c) => { if (o.strom && !kort && c.I > 1e-9) { const [x, y] = P(u, v); piler.push(spiss(x + 6 * cos(rad(a)), y + 6 * sin(rad(a)), rad(a), "#e8482f", 12)); } };
  const legg = (c, u0, w, v, si) => { const [P, a] = M[si], p = (w - c.w) / 2; if (p > .1) { strekk(P, u0, u0 + p, v); strekk(P, u0 + w - p, u0 + w, v); } let u = u0 + p;
    if (c.serie) c.serie.forEach(x => { legg(x, u, x.w, v, si); u += x.w; });
    else if (c.parallell) { const ua = u, ub = u + c.w, vs = c.rad.map(r => v + r), sist = vs[vs.length - 1]; ledn.push([P(ua, v), P(ua, sist)], [P(ub, v), P(ub, sist)]); prikk.push(P(ua, v), P(ub, v)); vs.slice(1, -1).forEach(r => prikk.push(P(ua, r), P(ub, r))); c.parallell.forEach((x, j) => { legg(x, ua, c.w, vs[j], si); if (x.t !== "voltmeter" && !c.maaler) pilen(P, ua + (c.w - x.w) / 2 + 2, vs[j], a, x); }); }
    else { const uc = u + c.w / 2, [X, Y] = P(uc, v), lyser = (o.lys || c.lys) && c.lys !== false && c.I > 1e-9 && /^(paere|lysdiode)$/.test(c.t); strekk(P, u, uc - c.hb, v); strekk(P, uc + c.hb, u + c.w, v); ting.push(`<g transform="translate(${r1(X)} ${r1(Y)}) rotate(${a})">${ksymbol(c.t, { rot: a, apen: c.apen, lyser, celler: c.celler })}</g>`); if (c.e) { const d = c.hh + 8, q = si === "t" ? [X, Y - d, "middle"] : si === "b" ? [X, Y + d + 11, "middle"] : si === "h" ? [X + d, Y + 5, "start"] : [X - d, Y + 5, "end"], md = /^([A-ZÆØÅa-zæøå]+)(\d+)(.*)$/.exec(c.e); ting.push(`<text x="${r1(q[0])}" y="${r1(q[1])}" font-size="15" font-weight="700" text-anchor="${q[2]}" fill="${KINK}">${md && !/^\d/.test(c.e) ? `${escT(md[1])}<tspan font-size="11" dy="4">${md[2]}</tspan><tspan dy="-4">${escT(md[3]) || " "}</tspan>` : escT(c.e)}</text>`); } }
  };
  const rekke = (a, L, si, e0 = 0, e1 = 0) => { const w = sum(a, "w"), luft = (L - w - e0 - e1) / (a.length + 1), [P, v] = M[si]; let u = e0; if (!a.length) strekk(P, 0, L, 0); else strekk(P, 0, e0, 0),  a.forEach((c, i) => { strekk(P, u, u + luft, 0); u += luft; legg(c, u, c.w, 0, si); u += c.w; if (i === a.length - 1) strekk(P, u, L, 0); }); if (o.strom && (si === "v" || si === "h") && !a.length) pilen(P, L / 2 + 4, 0, v, { I }); if (o.strom && si === "t" && a.length === 1 && a[0].t) pilen(P, e0 + luft * .55, 0, v, { I }); };
  rekke(side.v, H, "v"); rekke(side.t, W, "t", ev, eh); rekke(side.h, H, "h"); rekke(bunn, W, "b", eh, ev);
  // Elektronene går motsatt vei av strømretningen
  let el = ""; if (o.elektroner && !kort && I > 1e-9) { const q = (x, y, v) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="7" fill="#3f7fe8" stroke="#1c3f86" stroke-width="1.4"/><path d="M${r1(x - 3.4)} ${r1(y)}h6.8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` + pil(x + 14 * cos(v), y + 14 * sin(v), x + 34 * cos(v), y + 34 * sin(v), "#2f6fe0", 2.4), d = 13; el = (side.v.length ? "" : q(x0 + d, y0 + H * .3, PI / 2)) + (side.h.length ? "" : q(x1 - d, y1 - H * .3, -PI / 2)); }
  // Slå sammen ledningene til én strek med runde hjørner
  return F.svg(x1 + m.h, y1 + m.b, `<path d="${ledn.map(([a, b]) => `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`).join("")}" fill="none" stroke="${KINK}" stroke-width="2.6" stroke-linecap="round"/>` + prikk.map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="4" fill="${KINK}"/>`).join("") + piler.join("") + ting.join("") + el, { alt: o.alt || "Koblingsskjema med " + (() => { const n = {}; const g = c => c.serie || c.parallell ? (c.serie || c.parallell).forEach(g) : n[c.t] = (n[c.t] || 0) + 1; [K1, ...l].forEach(g); return Object.entries(n).filter(([t]) => t !== "ledning").map(([t, a]) => a > 1 ? a + " × " + KNAVN[t] : KNAVN[t]).join(", "); })(), maks: o.maks || Math.round((x1 + m.h) * 1.2) });
};
// Ett symbol med korte ledninger: F.kretssymbol("motstand", { b: 90, apen, lyser })
F.kretssymbol = (t, { b = 90, apen = false, lyser = false, celler = 1, alt } = {}) => { if (t === "apenbryter") apen = true; t = KALIAS[t] || t; const [w] = KMAAL[t] || [ksymbol(t)], hb = w + (t === "batteri" ? (celler - 1) * 6.5 : 0); return F.svg(90, 60, (t === "jord" ? "" : `<path d="M6 32H${r1(45 - hb)}M${r1(45 + hb)} 32H84" stroke="${KINK}" stroke-width="2.6" stroke-linecap="round"/>`) + `<g transform="translate(45 32)">${ksymbol(t, { apen, lyser, celler })}</g>`, { alt: alt === undefined ? "Et kretssymbol" : alt, maks: b }); };
F.kretssymbol.navn = KNAVN;
(() => { const l = [["batteri", "batteri", "Driver strømmen rundt. Den lange streken er plusspolen."], ["paere", "lyspære", "Lyser når det går strøm gjennom den."], ["bryter", "bryter", "Åpner og lukker kretsen. Her er den åpen."], ["motstand", "motstand", "Gjør strømmen mindre. Måles i ohm (Ω)."], ["varmotstand", "variabel motstand", "En motstand du kan stille på, som en lysdimmer."], ["sikring", "sikring", "Bryter kretsen hvis strømmen blir for stor."], ["amperemeter", "amperemeter", "Måler strømmen. Kobles i serie."], ["voltmeter", "voltmeter", "Måler spenningen. Kobles i parallell."], ["motor", "motor", "Gjør elektrisk energi om til bevegelse."], ["lysdiode", "lysdiode", "Lyser, men slipper bare strømmen gjennom én vei: i pilretningen."], ["ldr", "fotomotstand", "Motstanden blir mindre når det kommer mer lys på den."], ["termistor", "termistor", "Motstanden endrer seg med temperaturen."], ["kondensator", "kondensator", "Lagrer ladning på to plater."], ["spole", "spole", "Ledning viklet i ring. Lager magnetfelt når det går strøm."], ["vekselspenning", "vekselspenning", "En spenningskilde som skifter retning hele tiden, som stikkontakten."]], p = i => [66 + (i % 3) * 124, 36 + Math.floor(i / 3) * 66];
  bilde("kretssymboler", { navn: "Symboler i koblingsskjema", b: 380, h: 348, bunn: "lab", deler: Object.fromEntries(l.map(([k, n, t], i) => { const [x, y] = p(i); return [k, [n, [x, y + 20], [x, y + 36], t]]; })),
    tegn: h => l.map(([k], i) => { const [x, y] = p(i), hb = KMAAL[k][0]; return h.d(k, boks(x - 58, y - 28, 116, 48, 8, "#ffffff", "#d3d9ec", 1.2) + strek(`M${x - 46} ${y - 2}H${x - hb}M${x + hb} ${y - 2}H${x + 46}`, INK, 2.6) + `<g transform="translate(${x} ${y - 2})">${ksymbol(k, { apen: k === "bryter", f: INK })}</g>`); }).join("") }); })();
// Lampe i en holder med to skruer. Skruene står i (±22·s, 46·s)
const holder = (h, x, y, s, styrke) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><path d="M-32 44H32L36 58H-36Z" fill="${h.lin(["#6d7894", "#3a425e"])}" stroke="#1f2338" stroke-width="1.8" stroke-linejoin="round"/><path d="M-15 30H15V46H-15Z" fill="${h.lin(["#4a5474", "#2b3150"])}" stroke="#1f2338" stroke-width="1.6"/></g>` + lampe(h, x, y, s, styrke) + `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">${[-23, 23].map(d => `<circle cx="${d}" cy="46" r="5" fill="${h.lin(["#fff0c4", "#c99a35"])}" stroke="#6b4b0c" stroke-width="1.3"/><path d="M${d - 3} 44L${d + 3} 48" stroke="#6b4b0c" stroke-width="1.4"/>`).join("")}</g>`;
const knivbryter = (h, x, y, apen, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><path d="M-38 6H38L42 18H-42Z" fill="${h.lin(["#d9a46a", "#a56e38"])}" stroke="#6b4320" stroke-width="1.8" stroke-linejoin="round"/>${[-26, 26].map(d => `<path d="M${d - 4} 8V-3H${d + 4}V8Z" fill="${h.lin(["#ffe9b8", "#c99a35"], 0)}" stroke="#6b4b0c" stroke-width="1.3"/>`).join("")}<g transform="translate(-26 -3) rotate(${apen ? -38 : 0})"><path d="M-2 -3H52V3H-2Z" fill="${h.lin(["#fff0c4", "#d9a93f", "#a87a18"])}" stroke="#6b4b0c" stroke-width="1.4" stroke-linejoin="round"/><path d="M50 -5H66Q70 0 66 5H50Z" fill="${h.lin(["#ff8d7d", "#c93d2b"])}" stroke="#7a1d0f" stroke-width="1.4"/></g><circle cx="-26" cy="-3" r="3" fill="#6b4b0c"/></g>`;
const kabel = (d, f, b = 5) => strek(d, mork(f, .5), b + 2.4) + strek(d, f, b) + strek(d, "#fff", b * .24, `opacity=".45"`);
bilde("stromkrets", {
  navn: "En enkel strømkrets", b: 380, h: 286, bunn: "varm",
  deler: {
    batteri: ["batteriet", [190, 236], [190, 278], "Har en plusspol og en minuspol. Skyver elektronene rundt i kretsen."],
    bryter: ["bryteren", [76, 122], [8, 84, "start"], "Når den er lukket, er kretsen hel, og strømmen går. Når den er åpen, stopper alt."],
    paere: ["lyspæra", [212, 62], [226, 22, "start"], "Den tynne tråden inni blir så varm at den lyser."],
    ledning: ["ledningen", [330, 204], [374, 262, "end"], "Kobber som leder strømmen, med plast utenpå som ikke leder strøm."],
    elektroner: ["elektroner", [32, 190], [8, 232, "start"], "De går fra minuspolen, gjennom lampa og til plusspolen."],
    strom: ["strømretningen", [290, 98], [374, 82, "end"], "Vi har blitt enige om å tegne den fra pluss til minus: motsatt vei av elektronene."]
  },
  // apen: true åpner bryteren
  tegn: (h, o) => {
    const ap = !!o.apen, ro = stille(o) || ap, v1 = "M133 236C70 246 30 236 32 190C33 158 34 128 50 124", v2 = "M102 124C130 124 140 116 163 116", v3 = "M217 116C260 118 330 112 334 160C338 214 312 240 250 236", el = (h.anim, kulef(h, EL)), e = ring(0, 0, 6, el, "#1c3f86", 1.2) + tegn(0, 0, 3, -1, "#fff", 1.8), st = (d, n, v) => ro || !h.anim ? "" : alle(n, i => h.folg(d, e, { v, d: i * v / n }));
    const fast = ro || !h.anim ? [[108, 238], [66, 232], [33, 196], [34, 158], [140, 118], [262, 117], [308, 126], [334, 164], [330, 204], [290, 235]].map(p => flytt(p[0], p[1], e)).join("") : "";
    return h.pynt(`<path d="M0 214Q190 200 380 214V286H0Z" fill="#e9c795" opacity=".45"/><ellipse cx="190" cy="258" rx="78" ry="6" fill="#a8793f" opacity=".3"/>`) + h.d("ledning", kabel(v1, "#4a5474") + kabel(v2, "#4a5474") + kabel(v3, "#e0402f")) + h.d("bryter", knivbryter(h, 76, 124, ap, 1)) + h.d("batteri", batteri(h, 190, 236, 108, 40)) + h.d("paere", holder(h, 190, 62, 1.18, ap ? 0 : 1)) +
      h.d("elektroner", fast + st(v1, 5, 4) + st(v2, 1, 1.2) + st(v3, 5, 4)) + h.d("strom", ap ? "" : pil(316, 98, 262, 98, ROD, 4.4) + txt(330, 103, "I", { s: 18, f: "#b52c16", k: "italic" }));
  }
});
bilde("serieparallell", {
  navn: "Seriekobling og parallellkobling", b: 390, h: 262, bunn: "varm",
  deler: {
    serie: ["seriekobling", [97, 212], [97, 250], "Pærene står etter hverandre i samme vei. De deler på spenningen og lyser svakere. Går én i stykker, slukner begge."],
    parallell: ["parallellkobling", [292, 212], [292, 250], "Hver pære har sin egen vei. Begge får hele spenningen og lyser sterkt. Går én i stykker, lyser den andre."],
    delt: ["samme strøm\ngjennom begge", [97, 108], [97, 20], "I en seriekobling er det bare én vei, så strømmen er lik overalt."],
    knute: ["strømmen\ndeler seg", [243, 150], [236, 28, "end"], "I en parallellkobling fordeler strømmen seg på grenene og samles igjen."]
  },
  // loes: true skrur ut den ene pæra i hver krets
  tegn: (h, o) => {
    const L = o.loes, r = "#e0402f", s = "#4a5474", bt = x => batteri(h, x, 196, 74, 28, 180), tom = (x, y) => holder(h, x, y, .62, 0).replace(/<g transform="translate\([^)]*\) scale\(0?\.62\)"><path d="M-9 21C.*?<\/g>/, "");
    const P = (x, y, st, ut, lx = x + 6, ly = y + 88) => ut ? tom(x, y) + `<g opacity=".95">${lampe(h, lx, ly, .6, 0, 96)}</g>` : holder(h, x, y, .62, st);
    // Venstre krets: serie. Høyre krets: to grener
    return h.pynt(strek("M195 34V232", "#dcbf90", 1.6, `stroke-dasharray="6 6"`)) + h.d("serie", kabel(`M58 196H18V108H40`, r, 3.6) + kabel(`M69 108H126`, s, 3.6) + kabel(`M155 108H177V196H137`, s, 3.6) + bt(97) + P(54, 80, L ? 0 : .38) + P(141, 80, L ? 0 : .38, L)) +
      h.d("parallell", kabel(`M254 196H214V152H278M244 152V74H278`, r, 3.6) + kabel(`M306 152H370V196H332M340 152V74H306`, s, 3.6) + bt(292) + P(292, 45, 1) + P(292, 123, 1, L, 340, 230) + ring(244, 152, 4.6, r, "#5c1a10", 1.6)) + h.d("knute", ring(340, 152, 4.6, s, "#1f2338", 1.6) + ring(340, 108, 0.1, s)) + h.d("delt", L ? "" : pil(84, 124, 112, 124, ROD, 3.2)) + h.pynt(L ? "" : pil(252, 90, 270, 90, ROD, 3) + pil(252, 168, 270, 168, ROD, 3));
  }
});
sim("ohm", {
  navn: "Ohms lov: spenning, motstand og strøm", b: 380, h: 250, bunn: "lab",
  styr: { u: ["Spenning U", 0, 12, .5, "V"], r: ["Motstand R", 10, 100, 5, "Ω"] }, start: { u: 6, r: 20 }, tid: () => Infinity,
  verdi: o => ({ strom: o.u / o.r, effekt: o.u * o.u / o.r, spenning: o.u, motstand: o.r }),
  les: o => [["Strøm I = U : R", en(o.u / o.r, 3) + " A"], ["Effekt P = U · I", en(o.u * o.u / o.r, 2) + " W"]],
  tegn: (h, o, t) => {
    const I = o.u / o.r, xa = 34, xb = 226, ya = 52, yb = 196, L = 2 * (xb - xa + yb - ya), P = s => { s = ((s % L) + L) % L; const b = xb - xa, hh = yb - ya; return s < b ? [xb - s, ya] : s < b + hh ? [xa, ya + s - b] : s < 2 * b + hh ? [xa + s - b - hh, yb] : [xb, yb - (s - 2 * b - hh)]; }, g = kulef(h, EL), n = 20, varme = klem(o.u * o.u / o.r / 7, 0, 1);
    const kr = `M${xa} ${ya}H${xb}V${yb}H${xa}Z`, el = alle(n, i => { const [x, y] = P(i * L / n + t * I * 130); return ring(x, y, 5.2, g, "#1c3f86", 1) + tegn(x, y, 2.6, -1, "#fff", 1.6); }), G = [266, 364, 192, 60], X = u => G[0] + u / 12 * (G[1] - G[0]), Y = i => G[2] - i / 1.2 * (G[2] - G[3]);
    return strek(kr, "#8a4a1c", 11) + strek(kr, "#e29a5c", 8) + el +
      `<rect x="92" y="32" width="76" height="40" rx="9" fill="${h.lin([h.bland("#f4e3c3", "#ffb08a", varme), h.bland("#d9bd8a", "#f0562e", varme), h.bland("#b39257", "#b0300f", varme)])}" stroke="#6b4f22" stroke-width="2"/>${varme > .25 ? alle(3, i => strek(`M${108 + i * 22} 26q-5 -6 0 -11t0 -11`, "#e8482f", 2, `opacity="${r1(varme)}"`)) : ""}` + txt(130, 58, o.r + " Ω", { s: 16 }) +
      boks(80, 172, 100, 50, 8, h.lin(["#4a5474", "#2b3150"]), "#171b30", 2) + boks(98, 180, 64, 24, 4, "#0e2a1f", "#0a1a14", 1.4) + txt(130, 198, tall(o.u) + " V", { f: "#8dffc6", s: 16 }) + tegn(90, 212, 4.4, 1, "#ff8d7d", 2.4) + tegn(170, 212, 4.4, -1, "#9cc4ff", 2.4) +
      `<g transform="translate(${xa + 2} 124)"><circle r="24" fill="${h.lin(["#4a5474", "#2b3150"])}" stroke="#171b30" stroke-width="2"/><rect x="-20" y="-11" width="40" height="17" rx="3" fill="#0e2a1f"/><text y="3" font-size="13" font-weight="700" text-anchor="middle" fill="#8dffc6">${en(I, 2)}</text><text y="18" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">A</text></g>` +
      boks(236, 36, 140, 200, 8, "#ffffff", "#cfd5ea", 1.4) + `<g stroke="#e3e7f3" stroke-width="1">${alle(4, i => `<path d="M${r1(X(3 * i + 3))} ${G[2]}V${G[3]}M${G[0]} ${r1(Y(.3 * i + .3))}H${G[1]}"/>`)}</g>` + pil(G[0], G[2], G[1] + 6, G[2], INK, 1.8) + pil(G[0], G[2], G[0], G[3] - 10, INK, 1.8) + txt(X(9), G[2] + 33, "U (V)", { s: 13 }) + txt(X(12), G[2] + 17, "12", { s: 13, v: 600 }) + txt(G[0] + 8, G[3] - 8, "I (A)", { a: "start", s: 13 }) + txt(G[0] - 5, Y(1.2) + 5, "1,2", { a: "end", s: 13, v: 600 }) + txt(X(6), G[2] + 17, "6", { s: 13, v: 600 }) + strek(`M${X(0)} ${Y(0)}L${r1(X(12))} ${r1(Y(12 / o.r))}`, ROD, 2.6) + strek(`M${r1(X(o.u))} ${G[2]}V${r1(Y(I))}H${G[0]}`, "#8d96b3", 1.4, `stroke-dasharray="4 4"`) + ring(X(o.u), Y(I), 6, "#fff", ROD, 3) +
      txt(130, 118, I ? "strømretning" : "ingen strøm", { f: "#b52c16", s: 13 }) + (I ? pil(96, 130, 164, 130, ROD, 3) : "") + (I ? txt(130, 158, "elektroner", { f: "#1d4ba6", s: 13 }) + pil(164, 142, 96, 142, BLA, 2) : "");
  }
});
bilde("leder", {
  navn: "Elektroner i en kobberledning", b: 380, h: 280, bunn: "varm",
  deler: {
    ion: ["metallionene", [104, 78], [104, 22], "Kobberatomer som har gitt fra seg et elektron. De sitter fast og vibrerer."],
    elektron: ["frie elektroner", [212, 95], [212, 22], "Kan bevege seg fritt mellom ionene. Derfor leder metaller strøm."],
    e: ["elektronene går denne veien", [168, 166], [30, 188, "start"], "Mot plusspolen. De beveger seg sakte, bare brøkdelen av en millimeter i sekundet, men alle starter samtidig."],
    strom: ["strømretning", [322, 166], [364, 188, "end"], "Fra pluss til minus. Den ble bestemt før noen visste om elektronene."],
    batteri: ["batteriet", [190, 240], [282, 268, "start"], "Minuspolen dytter elektronene ut, og plusspolen trekker dem til seg."]
  },
  tegn: (h, o) => {
    const ro = stille(o), G = kulef(h, "#e8944a"), E = kulef(h, EL), ioner = alle(4, j => alle(10, i => { const x = 48 + i * 31.5 + (j % 2) * 12, y = 62 + j * 23; return x > 348 ? "" : `<g${h.anim && !ro ? ` class="b-flyt" style="--v:${r1(.5 + ((i * 7 + j * 3) % 5) * .08)}s;--ax:1.4px;--ay:-1.4px"` : ""}>${ring(x, y, 9.4, G, "#8a4a14", 1.2) + tegn(x, y, 4, 1, "#fff", 2.2)}</g>`; }));
    const e = ring(0, 0, 5.4, E, "#1c3f86", 1.1) + tegn(0, 0, 2.7, -1, "#fff", 1.7), el = alle(13, i => { const y0 = 73.5 + (i % 3) * 23, n = 11, p = fra(n + 1, k => [30 + k * 29, y0 + (k % 2 ? 6 : -6) * (h.r.tall() < .5 ? 1 : -.4)]), v = 9; if (h.anim && !ro) return h.folg(linjer(p), e, { v, d: i * v / 13 }); const k = 1 + (i * 3.1 % 9.4), q = p[Math.floor(k)]; return flytt(q[0] + 8, y0 - 1, e) + pil(q[0] + 15, y0 - 1, q[0] + 25, y0 - 1, "#1d5fd6", 1.8, { l: 6 }); });
    const F1 = "M34 97C-6 100 6 226 60 240H136", F2 = "M352 97C388 100 376 226 322 240H246";
    return h.pynt(kabel(F1, "#4a5474", 6) + kabel(F2, "#e0402f", 6) + `<rect x="24" y="48" width="336" height="98" rx="16" fill="${h.lin(["#fbd9b4", "#f0b27a", "#cf8240"])}" stroke="#8a4a14" stroke-width="2.2"/><path d="M40 55H344" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`) + h.d("ion", ioner) + h.d("elektron", el) + h.d("batteri", batteri(h, 190, 240, 100, 36)) + h.d("e", pil(40, 166, 170, 166, BLA, 3.6)) + h.d("strom", pil(350, 166, 226, 166, ROD, 3.6));
  }
});
bilde("statisk", {
  navn: "Statisk elektrisitet", b: 380, h: 286, bunn: "varm",
  deler: {
    ballong: ["ballongen", [262, 64], [372, 26, "end"], "Har tatt med seg elektroner fra håret da den ble gnidd. Den er negativt ladd."],
    minus: ["elektroner (−)", [243, 122], [374, 154, "end"], "Negative ladninger. Det er elektronene som flytter seg, aldri protonene."],
    har: ["håret", [92, 122], [40, 66], "Har mistet elektroner og er positivt ladd."],
    pluss: ["positiv ladning (+)", [134, 90], [100, 26], "Det er flere protoner enn elektroner igjen i håret."],
    kraft: ["tiltrekning", [186, 112], [226, 196], "Ulike ladninger trekker på hverandre. Derfor strekker håret seg mot ballongen."]
  },
  tegn: h => {
    const px = 128, py = 190, s = 1.22, bx = 246, by = 82, har = "#c98a3a", strå = fra(30, i => { const a = rad(196 + i * 5.1), x = px + 32 * s * .94 * cos(a), y = py - 6 * s + 34 * s * .94 * sin(a), v = atan2(by + 12 - y, bx - 34 - x), l = 34 + 26 * Math.pow(i / 29, .8) + h.r.tall() * 14, u = a * 1 + ((v - (a - 2 * PI)) * (.35 + .5 * i / 29)), u2 = a - 2 * PI + (v - (a - 2 * PI)) * (.45 + .5 * i / 29), cx = x + l * .5 * cos(a), cy = y + l * .5 * sin(a), ex = cx + l * .72 * cos(u2), ey = cy + l * .72 * sin(u2); return [x, y, cx, cy, ex, ey]; });
    const E = kulef(h, EL), P = kulef(h, PR), m = [[210, 104], [217, 120], [229, 131], [207, 84], [226, 104], [243, 122], [212, 64], [228, 82]], pl = [3, 8, 12, 16, 20, 24, 28].map(i => [strå[i][4], strå[i][5]]);
    return h.pynt(`<path d="M0 246Q190 232 380 246V286H0Z" fill="#e9c795" opacity=".45"/>`) + h.d("har", strå.map(([a, b, c, d, e, f], i) => strek(`M${r1(a)} ${r1(b)}Q${r1(c)} ${r1(d)} ${r1(e)} ${r1(f)}`, i % 3 ? har : h.mork(har, .25), 2.6)).join("")) + h.pynt(person(h, { x: px, y: py, s, hud: "#f2c9a4", har, frisyre: "kort", genser: "#5b8f3a", munn: "smil" })) +
      h.d("ballong", `<path d="M${bx + 24} ${by + 56}C${bx + 40} ${by + 80} ${bx + 34} ${by + 92} ${bx + 58} ${by + 100}Q${bx + 74} ${by + 130} ${bx + 62} ${by + 158}" fill="none" stroke="#8d95ab" stroke-width="2"/><g transform="translate(${bx} ${by}) rotate(-24)"><path d="M0 60L-6 68H6Z" fill="#c2257a" stroke="#7a1450" stroke-width="1.4" stroke-linejoin="round"/><path d="M0 -58C34 -58 48 -30 46 -4C43 28 18 56 0 60C-18 56 -43 28 -46 -4C-48 -30 -34 -58 0 -58Z" fill="${h.rad(["#ff9ecf", "#ec4899", "#a81a66"], { x: .4, y: .25, r: .8 })}" stroke="#8a1555" stroke-width="2"/></g><path d="M${bx - 18} ${by - 38}Q${bx - 2} ${by - 50} ${bx + 14} ${by - 44}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".65"/>`) +
      h.pynt(`<path d="M296 178Q298 168 310 170L338 176V200L312 200Q296 200 296 190Z" fill="${h.lin(["#a9714a", "#7c4b2b"])}" stroke="#4d2c17" stroke-width="1.6" stroke-linejoin="round"/><path d="M297 180H312M296 187H313M298 194H312" stroke="#4d2c17" stroke-width="1.3" stroke-linecap="round"/><path d="M300 171Q306 163 318 167L324 173Q314 178 303 177Z" fill="#a9714a" stroke="#4d2c17" stroke-width="1.5" stroke-linejoin="round"/><path d="M334 170L380 180V214L334 204Z" fill="${h.lin(["#6fb0e8", "#2d6fb5"])}" stroke="#1c4675" stroke-width="1.6" stroke-linejoin="round"/>`) +
      h.d("minus", m.map(([x, y]) => ring(x, y, 6.6, E, "#1c3f86", 1.2) + tegn(x, y, 3.2, -1, "#fff", 2)).join("")) + h.d("pluss", pl.map(([x, y]) => ring(x, y, 6.6, P, "#7a1d0f", 1.2) + tegn(x, y, 3.2, 1, "#fff", 2)).join("")) + h.d("kraft", pil(172, 118, 198, 106, GRONN, 3.6, { halo: "#fff" }));
  }
});
/* ---- F.ladning(q1, q2): to ladninger og kreftene mellom dem ---- */
const ladkule = (h, x, y, q) => { const r = 17 + Math.min(5, Math.abs(q)) * 2.4, f = q > 0 ? PR : q < 0 ? EL : NO, n = Math.min(5, Math.abs(q)), pl = [[], [[0, 0]], [[-7, 0], [7, 0]], [[-7, 5], [7, 5], [0, -7]], [[-7, -7], [7, -7], [-7, 7], [7, 7]], [[-9, -8], [9, -8], [-9, 8], [9, 8], [0, 0]]][Math.ceil(n)] || []; return ring(x, y, r, kulef(h, f), h.mork(f, .45), 1.8) + pl.map(([a, b]) => tegn(x + a, y + b, 4.6, q, "#fff", 2.8)).join("") + oval(x - r * .4, y - r * .5, r * .28, r * .16, "#fff", "", 0, `opacity=".55"`); };
const ladpar = (h, cx, y, d, q1, q2, kraft = true) => { const F0 = Math.abs(q1 * q2) / (d / 90) ** 2, L = q1 * q2 ? klem(12 + 13 * Math.sqrt(F0), 14, 62) : 0, s = q1 * q2 > 0 ? -1 : 1, a = cx - d / 2, b = cx + d / 2, r = q => 17 + Math.min(5, Math.abs(q)) * 2.4 + 4, M = Math.min(L, s > 0 ? (d - r(q1) - r(q2)) / 2 - 3 : 200); return (kraft && L ? pil(a + s * r(q1), y, a + s * (r(q1) + M), y, GRONN, 5) + pil(b - s * r(q2), y, b - s * (r(q2) + M), y, GRONN, 5) : "") + ladkule(h, a, y, q1) + ladkule(h, b, y, q2); };
F.ladning = (q1 = 1, q2 = 1, { avstand = 120, kraft = true, navn, alt, maks = 380 } = {}) => { const h = bildeHjelp(5), n = navn || [], hh = n.length ? 108 : 84, s = ladpar(h, 180, 42, klem(avstand, 80, 220), q1, q2, kraft) + n.map((t, i) => `<text x="${180 + (i ? 1 : -1) * klem(avstand, 80, 220) / 2}" y="96" font-size="15" font-weight="700" text-anchor="middle" fill="${KINK}">${escT(t)}</text>`).join(""); return F.svg(360, hh, `<defs>${h.defs.join("")}</defs>${s}`, { alt: alt || "To ladninger", maks }); };
bilde("ladning", {
  navn: "Like og ulike ladninger", b: 380, h: 268, bunn: "lab",
  deler: {
    pluss: ["pluss og pluss", [190, 42], [246, 53, "start"], "Like ladninger frastøter hverandre: de dyttes fra hverandre."],
    minus: ["minus og minus", [190, 128], [246, 139, "start"], "To negative ladninger frastøter hverandre også."],
    ulike: ["pluss og minus", [190, 214], [246, 225, "start"], "Ulike ladninger trekker på hverandre."],
    kraft: ["krefter", [38, 48], [40, 84], "Kreftene er alltid like store og har motsatt retning. De blir svakere når avstanden øker."]
  },
  tegn: h => h.pynt(strek("M14 91H366M14 177H366", "#d3d9ec", 1.4)) + h.d("kraft", `<g></g>`) + [["pluss", 48, 1, 1], ["minus", 134, -1, -1], ["ulike", 220, 1, -1]].map(([k, y, a, b]) => h.d(k, ladpar(h, 128, y, 108, a, b))).join("")
});
bilde("sikring", {
  navn: "Sikringsskapet hjemme", b: 390, h: 340, bunn: "varm",
  deler: {
    inntak: ["inntakskabel", [44, 92], [8, 40, "start"], "Strømmen fra nettet kommer inn her."],
    maaler: ["strømmåler", [144, 84], [144, 22], "Måler hvor mye energi huset bruker, i kilowattimer (kWh)."],
    hoved: ["hovedsikring", [222, 88], [240, 22], "Bryter strømmen til hele huset hvis det brukes for mye på en gang."],
    automat: ["jordfeilautomat", [138, 170], [8, 142, "start"], "Slår ut hvis strømmen i kursen blir for stor, og hvis strøm lekker ut til jord."],
    kurs: ["kurs", [264, 243], [280, 238, "start"], "En egen krets med ledning til for eksempel kjøkkenet. Hver kurs har sin egen sikring."],
    jord: ["jordledning", [335, 180], [384, 142, "end"], "Gul og grønn. Leder strømmen trygt ned i bakken hvis noe er galt med et apparat."]
  },
  tegn: h => {
    const aut = (x, y, b, hh, på = 1, test = 1) => `<g transform="translate(${x} ${y})"><rect width="${b}" height="${hh}" rx="3" fill="${h.lin(["#ffffff", "#dfe4ee", "#b9c1d3"])}" stroke="#7d879f" stroke-width="1.5"/><rect x="${b / 2 - 6}" y="${hh * .34}" width="12" height="${hh * .3}" rx="2" fill="#2b3150"/><rect x="${b / 2 - 4.5}" y="${på ? hh * .36 : hh * .5}" width="9" height="${hh * .13}" rx="1.6" fill="#ff6a3d"/>${test ? `<rect x="${b / 2 - 4}" y="${hh * .74}" width="8" height="6" rx="1.4" fill="#ffd23f" stroke="#8a6a08" stroke-width="1"/>` : ""}<circle cx="${b / 2}" cy="7" r="2.6" fill="#7d879f"/></g>`;
    const xs = [116, 156, 196, 236], F0 = "#5b6480", last = [[56, "komfyr"], [142, "kontakt"], [222, "lampe"], [300, "vask"]], kab = (i, f) => { const x = xs[i] + 14, X = last[i][0]; return `M${x} 200V${228 + (i === 0 || i === 3 ? 0 : 6)}Q${x} 246 ${(x + X) / 2} 248T${X} 268`; };
    const komfyr = `<path d="M-22 -16H22V22H-22Z" fill="${h.lin(["#ffffff", "#ccd3e2"])}" stroke="#59627a" stroke-width="1.6"/><path d="M-22 -16H22V-8H-22Z" fill="#3a425e"/><rect x="-16" y="-2" width="32" height="18" rx="2" fill="#2b3150" stroke="#59627a" stroke-width="1.2"/><path d="M-13 2H13" stroke="#fff" stroke-width="1.6" opacity=".6"/><circle cx="-14" cy="-12" r="1.8" fill="#fff"/><circle cx="-7" cy="-12" r="1.8" fill="#fff"/><circle cx="14" cy="-12" r="1.8" fill="#ff6a3d"/>`, kontakt = `<rect x="-20" y="-18" width="40" height="40" rx="6" fill="${h.lin(["#ffffff", "#dfe4ee"])}" stroke="#7d879f" stroke-width="1.6"/><circle cy="2" r="14" fill="#eef1f7" stroke="#9aa3b9" stroke-width="1.6"/><circle cx="-6" cy="2" r="2.6" fill="#2b3150"/><circle cx="6" cy="2" r="2.6" fill="#2b3150"/><path d="M-2.6 -11.6H2.6V-8H-2.6ZM-2.6 12H2.6V15.6H-2.6Z" fill="#c99a35"/>`, vask = `<path d="M-20 -18H20V22H-20Z" fill="${h.lin(["#ffffff", "#ccd3e2"])}" stroke="#59627a" stroke-width="1.6"/><circle cy="6" r="12" fill="#8ccdea" stroke="#59627a" stroke-width="3"/><path d="M-10 9Q-4 4 0 8T10 7A11 11 0 0 1 -10 9Z" fill="#3a9fd6"/><rect x="-16" y="-15" width="14" height="5" rx="1.4" fill="#aeb8cc"/><circle cx="13" cy="-12" r="2.4" fill="#59627a"/>`;
    const gg = d => strek(d, "#1d6b2f", 6.4) + strek(d, "#35a24e", 4.6) + strek(d, "#ffd23f", 4.6, `stroke-dasharray="6 6"`);
    return h.pynt(`<path d="M0 300H390V340H0Z" fill="${h.lin(["#b98a5c", "#7d5230"])}"/><path d="M0 300H390" stroke="#5c3a1f" stroke-width="2"/>`) + h.d("inntak", kabel("M-4 92H112", "#2b3150", 9)) +
      h.pynt(boks(88, 36, 212, 176, 9, h.lin(["#f6f7fb", "#d5dbe8"]), "#7d879f", 2.4) + boks(97, 45, 194, 158, 5, "#eef1f7", "#b9c1d3", 1.4) + strek("M172 92H206", "#2b3150", 4) + strek("M222 116V128H130M130 128H250M130 128V146M170 128V146M210 128V146M250 128V146", "#8a3b1a", 3)) +
      h.d("maaler", boks(110, 56, 64, 62, 5, h.lin(["#ffffff", "#cfd6e4"]), "#59627a", 1.8) + boks(117, 64, 50, 20, 2, "#c5dcc0", "#59627a", 1.2) + txt(142, 79, "4821", { s: 14 }) + txt(142, 100, "kWh", { s: 13 }) + ring(163, 109, 2.6, "#e8482f")) + h.d("hoved", aut(204, 58, 36, 60, 1, 0)) + h.d("automat", xs.map(x => aut(x, 146, 28, 56)).join("")) +
      h.d("kurs", xs.map((_, i) => kabel(kab(i), "#dfe4ee", 5)).join("")) + h.pynt(flytt(56, 278, komfyr) + flytt(142, 278, kontakt) + lampe(h, 222, 282, .62, 1, 180) + flytt(300, 278, vask)) +
      h.d("jord", gg("M280 190H308Q335 190 335 160V206V300") + `<path d="M268 184H288V196H268Z" fill="${h.lin(["#ffe9b8", "#c99a35"])}" stroke="#6b4b0c" stroke-width="1.4"/>` + strek("M335 300V330", "#59627a", 6) + strek("M335 300V330", "#c3ccde", 3) + strek("M319 306H351M324 315H346M329 324H341", "#ffe9b8", 2.6));
  }
});
bilde("vekselstrom", {
  navn: "Vekselspenning i stikkontakten", b: 390, h: 280, bunn: "lab",
  deler: {
    kurve: ["vekselspenning", [241, 222], [292, 242], "Spenningen skifter retning 100 ganger i sekundet. Det gir 50 hele svingninger: 50 Hz."],
    topp: ["toppverdi", [290, 48], [302, 24, "start"], "Den høyeste spenningen: 325 V."],
    effektiv: ["effektivverdi", [237, 74], [237, 60], "230 V. Så stor måtte en likespenning vært for å gi like mye varme."],
    periode: ["periode", [130, 246], [130, 274], "Tiden for én hel svingning: 20 millisekunder."],
    snur: ["strømmen\nsnur", [211, 136], [239, 106], "Når kurven krysser null, skifter strømmen retning."]
  },
  tegn: h => {
    const x0 = 50, y0 = 136, X = t => x0 + 6 * t * 0.96 * .927, Y = u => y0 - u * .27, per = X(20) - X(0), f = x => Y(325 * sin(2 * PI * (x - x0) / per));
    return h.pynt(boks(x0 - 2, 26, 330, 222, 8, "#ffffff", "#d3d9ec", 1.4) + alle(5, i => strek(`M${x0} ${r1(Y(-300 + i * 150))}H374`, "#e3e7f3", 1.2) + txt(x0 - 7, Y(-300 + i * 150) + 5, tall(-300 + i * 150).replace("-", "−"), { a: "end", s: 13, v: 600 })) + pil(x0, y0, 380, y0, INK, 2) + pil(x0, 244, x0, 22, INK, 2) + txt(x0 + 6, 20, "U (V)", { a: "start", s: 13 }) + txt(376, y0 + 18, "t", { s: 14, k: "italic" })) +
      h.d("kurve", `<path d="${funk(x0, X(60), 150, f)}L${X(60)} ${y0}H${x0}Z" fill="#2f6fe0" opacity=".1" fill-rule="evenodd"/>` + strek(funk(x0, X(60), 150, f), BLA, 3.6)) + h.d("effektiv", strek(`M${x0} ${r1(Y(230))}H374`, GRONN, 2.6, `stroke-dasharray="8 6"`)) + h.d("topp", ring(X(45), Y(325), 5, "#fff", ROD, 3) + ring(X(25), Y(325), 5, "#fff", ROD, 3) + ring(X(5), Y(325), 5, "#fff", ROD, 3)) + h.d("snur", ring(X(30), y0, 5.4, "#fff", LIL, 3)) + h.d("periode", strek(`M${r1(X(5))} ${r1(Y(325) + 8)}V248M${r1(X(25))} ${r1(Y(325) + 8)}V248`, "#b85c00", 1.3, `stroke-dasharray="4 4"`) + dpil(X(5), 244, X(25), 244, ORA, 2.8));
  }
});
/* ---- Felt fra punktladninger eller poler: l = [[x, y, q], …] ---- */
const feltet = (l, x, y) => { let a = 0, b = 0; for (const [X, Y, q] of l) { const dx = x - X, dy = y - Y, r = Math.max(3, hyp(dx, dy)); a += q * dx / r ** 3; b += q * dy / r ** 3; } return [a, b]; };
// Følger feltet fra (x, y). ret = 1 med feltet, −1 mot. Stopper ved en ladning (radius stopp) eller langt utenfor ramma [x0, y0, x1, y1]
const feltlinje = (l, x, y, ret, [x0, y0, x1, y1], stopp = 10, ds = 3) => { const p = [[x, y]]; let ut = 0; for (let i = 0; i < 900; i++) { let [a, b] = feltet(l, x, y), m = hyp(a, b) || 1; const mx = x + ret * a / m * ds / 2, my = y + ret * b / m * ds / 2; [a, b] = feltet(l, mx, my); m = hyp(a, b); if (m < 1e-9) break; x += ret * a / m * ds; y += ret * b / m * ds; p.push([x, y]); if (l.some(([X, Y, q]) => q * ret < 0 && hyp(x - X, y - Y) < stopp)) return { p, traff: true }; if (x < x0 || y < y0 || x > x1 || y > y1) { if (++ut > 260) break; } else ut = 0; if (x < x0 - 500 || x > x1 + 500 || y < y0 - 500 || y > y1 + 500) break; } return { p, traff: false }; };
// Tegner en feltlinje med pil. Bare det som er innenfor ramma, blir med
const tegnlinje = (p, ret, ram, f, b = 1.8, pilpaa = true, k = .5) => { const [x0, y0, x1, y1] = ram, inne = q => q[0] >= x0 - 4 && q[0] <= x1 + 4 && q[1] >= y0 - 4 && q[1] <= y1 + 4; let s = "", pa = false, sist = null, syn = []; p.forEach((q, i) => { const n = inne(q); if (n) syn.push(i); if (n && (!pa || i % 3 === 0 || i === p.length - 1 || !inne(p[Math.min(p.length - 1, i + 1)]))) { s += (pa ? "L" : "M") + Math.round(q[0] * 2) / 2 + " " + Math.round(q[1] * 2) / 2; pa = true; } if (!n) pa = false; }); if (!s) return ""; let pi = ""; if (pilpaa && syn.length > 16) { const i = syn[Math.floor(syn.length * k)], a = p[Math.max(0, i - 1)], c = p[Math.min(p.length - 1, i + 1)], v = atan2((c[1] - a[1]) * ret, (c[0] - a[0]) * ret); pi = spiss(p[i][0] + 4 * cos(v), p[i][1] + 4 * sin(v), v, f, 10); } return strek(s, f, b) + pi; };
sim("efelt", {
  navn: "Elektrisk felt rundt to ladninger", b: 380, h: 270, bunn: "lab",
  styr: { q1: ["Venstre ladning", -3, 3, 1], q2: ["Høyre ladning", -3, 3, 1], d: ["Avstand", 8, 16, 1, "cm"] }, start: { q1: 1, q2: -1, d: 12 },
  verdi: o => ({ kraft: 8.99e9 * Math.abs(o.q1 * o.q2) * 1e-18 / (o.d / 100) ** 2 * 1e6, avstand: o.d }),
  les: o => { const k = 8.99e9 * Math.abs(o.q1 * o.q2) * 1e-18 / (o.d / 100) ** 2; return [["Ladningene", [o.q1, o.q2].map(q => (q > 0 ? "+" : q < 0 ? "−" : "") + Math.abs(q) + " nC").join(" og ")], ["Kraften mellom dem", en(k * 1e6, 2) + " µN"], ["De", o.q1 * o.q2 > 0 ? "frastøter hverandre" : o.q1 * o.q2 < 0 ? "trekker på hverandre" : "påvirker ikke hverandre"]]; },
  tegn: (h, o) => {
    const s = 13, cx = 190, cy = 135, a = [cx - o.d * s / 2, cy, o.q1], b = [cx + o.d * s / 2, cy, o.q2], l = [a, b].filter(q => q[2]), R = [0, 0, 380, 270], per = 8, F0 = "#b85c00", like = o.q1 * o.q2 > 0;
    const fraQ = (q, bareUt) => alle(per * Math.abs(q[2]), i => { const n = per * Math.abs(q[2]), v = (i + .5) * 2 * PI / n + (q === b ? PI : 0), r = Math.sign(q[2]), f = feltlinje(l, q[0] + 9 * cos(v), q[1] + 9 * sin(v), r, R, 12); if (bareUt && f.traff) return ""; return tegnlinje(f.p, r, R, F0, 1.8, true, f.traff ? .5 : .55); });
    const st = l.length < 2 ? l : like ? l : [Math.abs(o.q1) >= Math.abs(o.q2) ? a : b], F1 = like || !(o.q1 * o.q2) ? 0 : 1, kr = o.q1 * o.q2 ? klem(16 + 9 * Math.sqrt(Math.abs(o.q1 * o.q2)) * 12 / o.d, 18, like ? 60 : o.d * s / 2 - 28) : 0, sg = like ? -1 : 1;
    return boks(0, 0, 380, 270, 0, "#fbfcff") + st.map(q => fraQ(q)).join("") + (F1 ? fraQ(st[0] === a ? b : a, true) : "") + (kr ? pil(a[0], cy, a[0] + sg * (kr + 24), cy, GRONN, 5, { halo: "#fff" }) + pil(b[0], cy, b[0] - sg * (kr + 24), cy, GRONN, 5, { halo: "#fff" }) : "") + ladkule(h, a[0], cy, o.q1) + ladkule(h, b[0], cy, o.q2) + (l.length ? "" : txt(190, 60, "Ingen ladning, ikke noe felt"));
  }
});
const plate = (h, x, y, b, hh, sk, f) => `<path d="M${x} ${y}L${x + b} ${y - sk}V${y - sk + hh}L${x} ${y + hh}Z" fill="${h.lin([h.lys(f, .45), f, h.mork(f, .3)], 60)}" stroke="${h.mork(f, .5)}" stroke-width="2" stroke-linejoin="round"/><path d="M${x + 5} ${y + 6}L${x + b - 5} ${y - sk + 9}" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>`;
bilde("kondensator", {
  navn: "Kondensator", b: 380, h: 286, bunn: "lab",
  deler: {
    pluss: ["positiv plate", [96, 78], [70, 24], "Mangler elektroner. Platen er koblet til plusspolen."],
    minus: ["negativ plate", [292, 78], [304, 24], "Har fått like mange ekstra elektroner som den andre platen mangler."],
    felt: ["elektrisk felt", [190, 88], [190, 46], "Går fra pluss til minus. Midt mellom platene er feltet like sterkt overalt: det er homogent."],
    luft: ["isolator", [190, 160], [190, 200], "Luft, plast eller et annet stoff som ikke leder strøm, holder ladningene fra hverandre."],
    batteri: ["batteriet", [190, 246], [296, 278, "start"], "Flytter elektroner fra den ene platen til den andre til spenningen er like stor som i batteriet."]
  },
  tegn: h => {
    const E = kulef(h, EL), P = kulef(h, PR), q = (x, y, t) => ring(x, y, 7, t > 0 ? P : E, t > 0 ? "#7a1d0f" : "#1c3f86", 1.2) + tegn(x, y, 3.4, t, "#fff", 2.1), rad0 = fra(5, i => 66 + i * 24);
    return h.pynt(kabel("M92 166C92 210 60 246 134 246", "#e0402f", 5) + kabel("M296 160C296 210 330 246 246 246", "#4a5474", 5)) + h.d("minus", plate(h, 276, 56, 36, 128, 16, "#8fa3c4") + rad0.map((y, i) => q(290 + (i % 2) * 10, y + 6, -1)).join("")) + h.d("luft", `<path d="M128 40H270V168H128Z" fill="#7cc6ff" opacity=".08"/>`) +
      h.d("felt", rad0.map(y => pil(126, y + 6, 268, y + 6, "#b85c00", 2.6)).join("") + strek("M118 48Q190 10 272 40", "#b85c00", 1.8, `stroke-dasharray="5 4" opacity=".6"`) + strek("M118 182Q190 214 276 186", "#b85c00", 1.8, `stroke-dasharray="5 4" opacity=".6"`)) + h.d("pluss", plate(h, 78, 56, 36, 128, 16, "#c9a08f") + rad0.map((y, i) => q(92 + (i % 2) * 10, y + 6, 1)).join("")) + h.d("batteri", batteri(h, 190, 246, 104, 36, 180));
  }
});
sim("platefelt", {
  navn: "Ladning i feltet mellom to plater", b: 380, h: 256, bunn: "natt",
  styr: { u: ["Spenning mellom platene", -400, 400, 25, "V"], v: ["Startfart", 10, 30, 1, "Mm/s"] }, start: { u: 200, v: 20 }, tid: o => 2.4,
  verdi: o => { const E = o.u / .05, a = 1.759e11 * E, t = .1 / (o.v * 1e6), y = a * t * t / 2; return { felt: Math.abs(E), avboyning: Math.min(2.5, Math.abs(y) * 100), akselerasjon: Math.abs(a), treffer: Math.abs(y) > .025 }; },
  les: o => { const v = SIM.platefelt.verdi(o); return [["Feltstyrke E = U : d", tall(Math.round(v.felt)) + " V/m"], [v.treffer ? "Elektronet" : "Avbøyning", v.treffer ? "treffer platen" : en(v.avboyning, 2) + " cm"]]; },
  tegn: (h, o, t) => {
    const k = 2300, x0 = 84, cy = 128, L = .1, d = .05, X = m => x0 + m * k, a = 1.759e11 * o.u / d, v = o.v * 1e6, f = x => { const xi = klem(x, 0, L), tt = xi / v, y = a * tt * tt / 2, w = a * (L / v) / v; return y + (x > L ? w * (x - L) : 0); }, xt = Math.abs(f(L)) > d / 2 ? Math.sqrt(d / Math.abs(a)) * v : .1287, xs = -.034, x = xs + (xt - xs) * Math.min(1, t / 2.4), Y = m => cy - f(m) * k, opp = o.u > 0;
    const pl = (y, pos) => boks(X(0), y - 6, L * k, 12, 2, h.lin(pos ? ["#ff9c86", "#e8482f", "#a52a17"] : ["#8dbbff", "#3f7fe8", "#1d4ba6"]), "#0d1020", 1.6) + alle(8, i => tegn(X(0) + 16 + i * 28.4, y, 4, pos ? 1 : -1, "#fff", 2.2)), n = Math.round(Math.abs(o.u) / 400 * 9) + (o.u ? 2 : 0), spor = m0 => linjer(fra(50, i => { const m = xs + (m0 - xs) * i / 49; return [X(m), Y(m)]; })), kraft = o.u && x > 0 && x < L ? klem(12 + Math.abs(o.u) / 9, 14, 56) : 0;
    return alle(n, i => { const xx = X(0) + (i + .5) * L * k / n, y1 = cy - d * k / 2 + 10, y2 = cy + d * k / 2 - 10; return opp ? pil(xx, y1, xx, y2, "#ffb866", 1.6) : pil(xx, y2, xx, y1, "#ffb866", 1.6); }) + (o.u ? pl(cy - d * k / 2 - 6, opp) + pl(cy + d * k / 2 + 6, !opp) : boks(X(0), cy - d * k / 2 - 12, L * k, 12, 2, "#8d95ab", "#0d1020", 1.6) + boks(X(0), cy + d * k / 2, L * k, 12, 2, "#8d95ab", "#0d1020", 1.6)) +
      strek(spor(xt), "#9fe8ff", 2, `stroke-dasharray="5 6" opacity=".7"`) + strek(spor(x), "#9fe8ff", 3) + `<g transform="translate(${r1(X(xs))} ${cy})"><rect x="-10" y="-14" width="20" height="28" rx="4" fill="${h.lin(["#6d7894", "#3a425e", "#222842"])}" stroke="#0d1020" stroke-width="1.6"/></g>` + (kraft ? pil(X(x), Y(x), X(x), Y(x) - Math.sign(o.u) * kraft, "#5ce08f", 3.6) : "") + pil(X(x), Y(x), X(x) + 14 + o.v * .9, Y(x) - (14 + o.v * .9) * (x > 0 ? a * Math.min(x, L) / v / v : 0), ORA, 3.4) + elektron(h, X(x), Y(x), 8) +
      txt(12, 24, "10 cm lange plater, 5 cm mellom dem", { a: "start", f: "#cfd2f5", s: 13 }) + txt(12, 246, "E", { a: "start", f: "#ffb866", s: 15, k: "italic" }) + txt(30, 246, "kraft", { a: "start", f: "#5ce08f", s: 14 }) + txt(74, 246, "fart", { a: "start", f: "#ffb14d", s: 14 });
  }
});
const PART = { elektron: ["Elektron", 9.109e-31, -1], proton: ["Proton", 1.673e-27, 1], alfa: ["Alfapartikkel", 6.644e-27, 2] };
sim("partikkelbane", {
  navn: "Ladd partikkel i et magnetfelt", b: 380, h: 270, bunn: "natt",
  styr: { p: ["Partikkel", Object.fromEntries(Object.entries(PART).map(([k, v]) => [k, v[0]]))], v: ["Fart", 1, 10, .5, "· 10⁶ m/s"], b: ["Magnetfelt inn i arket (+) eller ut (−)", -1, 1, .1, "T"] }, start: { p: "proton", v: 4, b: .5 }, tid: () => Infinity,
  verdi: o => { const [, m, q] = PART[o.p], B = Math.abs(o.b) * (o.p === "elektron" ? 1e-3 : 1), r = B ? m * o.v * 1e6 / (Math.abs(q) * 1.602e-19 * B) : 0; return { radius: r * 100, omlop: B ? 2 * PI * m / (Math.abs(q) * 1.602e-19 * B) : 0, kraft: Math.abs(q) * 1.602e-19 * o.v * 1e6 * B }; },
  les: o => { const v = SIM.partikkelbane.verdi(o); return o.b ? [["Radius r = mv : (qB)", en(v.radius) + " cm"], ["Partikkelen svinger", (PART[o.p][2] * o.b > 0) ? "mot klokka" : "med klokka"], ...(o.p === "elektron" ? [["For elektronet er B", en(Math.abs(o.b), 1) + " mT"]] : [])] : [["Uten magnetfelt", "rett fram"]]; },
  tegn: (h, o, t) => {
    // Skalaen: 1 cm = 4,6 punkter. Positiv ladning mot høyre i et felt inn i arket får kraft oppover: v × B = x × (−z) = +y
    const [, , q] = PART[o.p], R = SIM.partikkelbane.verdi(o).radius * 4.6, s = Math.sign(q * o.b), x0 = 96, y0 = 135 + s * 40, om = (30 + o.v * 14), kors = alle(6, j => alle(9, i => { const x = 22 + i * 42, y = 22 + j * 45; return o.b === 0 ? "" : o.b > 0 ? strek(`M${x - 5} ${y - 5}l10 10M${x - 5} ${y + 5}l10 -10`, "#8dbbff", 1.4 + Math.abs(o.b) * 1.6, `opacity=".65"`) : ring(x, y, 6, "none", "#8dbbff", 1.2 + Math.abs(o.b), `opacity=".65"`) + ring(x, y, 1.6 + Math.abs(o.b), "#8dbbff", "", 0, `opacity=".8"`); }));
    let px, py, v, bane; if (!s) { const l = 400; px = 20 + (om * t + 76) % l; py = 135; v = 0; bane = `M0 135H380`; } else { const w = om / R, a = s * w * t; v = -a; const lang = Math.min(R, 4000); px = x0 + lang * sin(a) * s; py = y0 - s * lang + s * lang * cos(a); v = atan2(-sin(a) * 1, cos(a)); if (R > 260) { const T = 330 / om, tt = t % T, aa = s * w * tt; px = x0 + lang * sin(aa) * s; py = y0 - s * lang + s * lang * cos(aa); v = atan2(-sin(aa), cos(aa)); } bane = `M${r1(x0 - lang)} ${r1(y0 - s * lang)}a${r1(lang)} ${r1(lang)} 0 1 0 ${r1(2 * lang)} 0a${r1(lang)} ${r1(lang)} 0 1 0 ${r1(-2 * lang)} 0`; }
    const nx = s ? sin(v) * s : 0, ny = s ? -cos(v) * s : 0, rk = o.p === "elektron" ? 8 : o.p === "proton" ? 10 : 11, F0 = klem(18 + Math.abs(q * o.b) * o.v * 3.2, 18, 58), kul = o.p === "alfa" ? kule(h, -6, -4, 7.5, PR) + kule(h, 6, 5, 7.5, PR) + kule(h, 6, -5, 7.5, NO) + kule(h, -5, 6, 7.5, NO) + tegn(-6, -4, 3.4, 1, "#fff", 2) + tegn(6, 5, 3.4, 1, "#fff", 2) : o.p === "proton" ? proton(h, 0, 0, 10) : elektron(h, 0, 0, 8);
    return h.klipp(`<rect width="380" height="270"/>`, kors + strek(bane, "#fff", 2, `stroke-dasharray="6 6" opacity=".6"`)) + (s ? pil(px, py, px + nx * (rk + F0), py + ny * (rk + F0), "#5ce08f", 4) : "") + pil(px, py, px + cos(v) * (rk + 16 + o.v * 3), py + sin(v) * (rk + 16 + o.v * 3), ORA, 4) + flytt(px, py, kul) + boks(8, 240, 172, 22, 6, "#0c0a1f", "", 0, `opacity=".75"`) + txt(16, 256, "kraft", { a: "start", f: "#5ce08f" }) + txt(60, 256, "fart", { a: "start", f: "#ffb14d" }) + txt(98, 256, o.b > 0 ? "B inn i arket" : o.b < 0 ? "B ut av arket" : "B = 0", { a: "start", f: "#8dbbff", s: 13 });
  }
});
/* ---------- Magnetisme ---------- */
// Kompass sett ovenfra. v = retningen den røde nordenden peker (grader, 0 = mot høyre, med klokka)
const kompasset = (h, x, y, r, v) => { const n = r * .74, b = r * .2; return `<g transform="translate(${r1(x)} ${r1(y)})">${ring(0, 0, r, h.lin(["#ffe7a8", "#c9983a", "#8a5f14"]), "#5c3f0a", Math.max(1, r * .07)) + ring(0, 0, r * .84, "#fdfaf0", "#8a6a2a", 1)}<g transform="rotate(${r1(v)})"><path d="M${r1(n)} 0L0 ${r1(b)}V${r1(-b)}Z" fill="#e8482f" stroke="#7a1d0f" stroke-width=".8" stroke-linejoin="round"/><path d="M${r1(-n)} 0L0 ${r1(b)}V${r1(-b)}Z" fill="#cfd6e4" stroke="#59627a" stroke-width=".8" stroke-linejoin="round"/></g>${ring(0, 0, Math.max(1.4, r * .08), "#5c3f0a")}</g>`; };
// Polene i en stavmagnet som små ladninger, så feltlinjene får riktig form
const polene = (x, y, l, t, snu = 1, st = 1) => [-1, 0, 1].flatMap(i => [[x + snu * (l / 2 - t * .3), y + i * t * .32, st], [x - snu * (l / 2 - t * .3), y + i * t * .32, -st]]);
// Halve stavmagneten: 0 = sørpolen (venstre), 1 = nordpolen (høyre)
const stavhalv = (h, x, y, l, t, n) => { const w = l / 2, b = Math.min(t * .62, 26); return `<g transform="translate(${r1(x)} ${r1(y)})"><path d="${n ? `M0 ${-t / 2}H${w - 4}Q${w} ${-t / 2} ${w} ${-t / 2 + 4}V${t / 2 - 4}Q${w} ${t / 2} ${w - 4} ${t / 2}H0Z` : `M0 ${-t / 2}H${4 - w}Q${-w} ${-t / 2} ${-w} ${-t / 2 + 4}V${t / 2 - 4}Q${-w} ${t / 2} ${4 - w} ${t / 2}H0Z`}" fill="${h.lin(n ? ["#ff9c86", "#e8482f", "#a52a17"] : ["#7fb0ff", "#2f6fe0", "#1d4ba6"])}" stroke="#2b2440" stroke-width="1.8" stroke-linejoin="round"/><path d="M${n ? 3 : 6 - w} ${-t / 2 + 6}h${w - 10}" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".5"/><text x="${(n ? .5 : -.5) * w}" y="${r1(b * .36 + 1)}" font-size="${r1(b)}" font-weight="800" fill="#fff" text-anchor="middle">${n ? "N" : "S"}</text></g>`; };
// Feltlinje som ikke når den andre polen innenfor bildet, tegnes også speilvendt på den andre siden
const speil = (f, cx, R, farge, b) => f.traff ? tegnlinje(f.p, 1, R, farge, b) : tegnlinje(f.p, 1, R, farge, b, true, .62) + tegnlinje(f.p.map(([x, y]) => [2 * cx - x, y]), -1, R, farge, b, true, .62);
bilde("magnet", {
  navn: "Stavmagnet med feltlinjer", b: 390, h: 286, bunn: "lab",
  deler: {
    nord: ["nordpol", [246, 135], [270, 24], "Den røde enden. En magnet som henger fritt, snur nordpolen mot nord."],
    sor: ["sørpol", [144, 135], [120, 24], "To like poler frastøter hverandre, og to ulike trekker på hverandre."],
    linjer: ["feltlinjer", [195, 61], [195, 24], "Viser retningen til magnetfeltet: ut fra nordpolen og inn i sørpolen."],
    sterk: ["sterkest her", [303, 161], [384, 268, "end"], "Feltet er sterkest ved polene, der linjene ligger tettest."],
    kompass: ["kompassnål", [92, 232], [92, 275], "Nåla stiller seg langs feltlinjene. Rød ende peker samme vei som pilene."]
  },
  tegn: h => {
    const cx = 195, cy = 143, l = 150, t = 40, P = polene(cx, cy, l, t), R = [0, 0, 390, 286], X = cx + l / 2 - t * .3, li = [16, 34, 52, 72, 94, 118, 148].flatMap(g => [g, -g]).concat([0]).map(g => { const f = feltlinje(P, X + 17 * cos(rad(g)), cy + 23 * sin(rad(g)), 1, R, 9, 3.4); return speil(f, cx, R, BLA, 2); }).join("");
    const kp = (x, y, r) => { const [a, b] = feltet(P, x, y); return kompasset(h, x, y, r, gr(atan2(b, a))); };
    return h.d("linjer", li) + h.d("sterk", [[284, 150]].map(([x, y]) => ring(x, y, 26, "none", ORA, 2.4, `stroke-dasharray="5 5"`)).join("")) + h.d("sor", stavhalv(h, cx, cy, l, t, 0)) + h.d("nord", stavhalv(h, cx, cy, l, t, 1)) + h.d("kompass", kp(92, 232, 17) + kp(298, 232, 17) + kp(195, 226, 17));
  }
});
bilde("magnetpar", {
  navn: "Magneter som tiltrekker og frastøter", b: 390, h: 300, bunn: "lab",
  deler: {
    tiltrekker: ["ulike poler tiltrekker", [195, 74], [195, 20], "Nordpol mot sørpol: feltlinjene går rett over fra den ene til den andre."],
    frastoter: ["like poler frastøter", [195, 224], [195, 290], "Nordpol mot nordpol: feltlinjene bøyer unna hverandre."]
  },
  tegn: h => {
    const rad2 = (cy, snu, id) => { const l = 112, t = 34, a = 84, b = 306, P = [...polene(a, cy, l, t), ...polene(b, cy, l, t, snu)], R = [0, cy - 66, 390, cy + 66], X = a + l / 2 - t * .3, st = [12, 32, 54, 80, 112].flatMap(g => [g, -g]), e = v => { const f = feltlinje(P, v[0], v[1], v[2], R, 8, 3); return tegnlinje(f.p, v[2], R, BLA, 1.9, true, v[3] || .5); };
      const N = [], S2 = b + l / 2 - t * .3; st.forEach(g => N.push([X + 15 * cos(rad(g)), cy + 20 * sin(rad(g)), 1])); if (snu > 0) [20, 50, 82, 116].flatMap(g => [g, -g]).forEach(g => N.push([S2 + 15 * cos(rad(g)), cy + 20 * sin(rad(g)), 1, .4])); else st.forEach(g => N.push([b - l / 2 + t * .3 - 15 * cos(rad(g)), cy + 20 * sin(rad(g)), 1])); if (snu > 0) [20, 50].flatMap(g => [g, -g]).forEach(g => N.push([a - l / 2 + t * .3 - 15 * cos(rad(g)), cy + 20 * sin(rad(g)), -1, .5]));
      const s = snu > 0 ? 1 : -1, kx = 40; return h.d(id, h.klipp(`<rect x="0" y="${cy - 66}" width="390" height="132"/>`, N.map(e).join("")) + stavmagnet(h, a, cy, l, t) + stavmagnet(h, b, cy, l, t, snu > 0 ? 0 : 180) + pil(a + (s > 0 ? 0 : 0) - s * 22, cy - 30, a + s * 22, cy - 30, GRONN, 5, { halo: "#fff" }) + pil(b + s * 22, cy - 30, b - s * 22, cy - 30, GRONN, 5, { halo: "#fff" })); };
    return h.pynt(strek("M20 150H370", "#cfd6ea", 1.4, `stroke-dasharray="6 6"`)) + rad2(84, 1, "tiltrekker") + rad2(214, -1, "frastoter");
  }
});
bilde("kompass", {
  navn: "Jorda som magnet", b: 390, h: 330, bunn: "natt",
  deler: {
    geo: ["geografisk nordpol", [190, 65], [150, 18], "Punktet jorda snurrer rundt."],
    mag: ["magnetisk nordpol", [204, 66], [384, 40, "end"], "Hit peker kompassnåla. Den ligger litt unna den geografiske polen og flytter seg hvert år."],
    felt: ["magnetfeltet", [318, 122], [384, 92, "end"], "Lages av strømmer i flytende jern i jordas ytre kjerne. Det beskytter oss mot partikler fra sola."],
    inni: ["sørpol øverst", [196, 124], [8, 84, "start"], "Ulike poler tiltrekker hverandre. Når nordenden av nåla peker mot nord, må jordas magnetiske sørpol ligge der."],
    kompass: ["kompass", [42, 176], [42, 236], "Den røde enden peker mot nord, langs feltlinjene."],
    akse: ["jordas akse", [190, 300], [256, 316, "start"], "Magnetfeltet er litt på skrå i forhold til aksen."]
  },
  tegn: h => {
    const cx = 190, cy = 170, R0 = 104, tl = 9.5, R = [0, 0, 390, 330], u = [sin(rad(tl)), -cos(rad(tl))], P = [[cx + u[0] * 34, cy + u[1] * 34, -1], [cx - u[0] * 34, cy - u[1] * 34, 1]], lin = [22, 36, 50, 64].flatMap(g => [g, -g]).map(g => { const a = rad(tl + 90 + g), f = feltlinje(P, cx + R0 * .99 * cos(a), cy + R0 * .99 * sin(a), 1, R, 20, 3.4), p = f.p.filter(([x, y], i) => i < 4 || hyp(x - cx, y - cy) > R0 - 2); return tegnlinje(p, 1, R, "#8dbbff", 2, true, Math.abs(g) < 40 ? .3 : .5); }).join("") + [6].map(g => { const a = rad(tl + 90 + g); return pil(cx + R0 * cos(a), cy + R0 * sin(a), cx + (R0 + 40) * cos(a), cy + (R0 + 40) * sin(a), "#8dbbff", 2) + pil(cx - (R0 + 42) * cos(a), cy - (R0 + 42) * sin(a), cx - (R0 + 6) * cos(a), cy - (R0 + 6) * sin(a), "#8dbbff", 2); }).join("");
    const land = K([[-34, -72], [-20, -84], [2, -90], [28, -86], [52, -76], [66, -60], [74, -40], [70, -22], [58, -30], [46, -26], [40, -40], [24, -42], [10, -52], [-6, -46], [-20, -50], [-32, -58]]), afr = K([[-34, -30], [-14, -40], [14, -36], [34, -28], [42, -6], [54, 2], [40, 22], [32, 48], [16, 66], [4, 60], [-2, 34], [-8, 10], [-28, 8], [-42, -8]]), ant = `M-70 78Q-40 66 0 72T72 76Q40 108 0 108T-70 78Z`;
    const kv = (() => { const [a, b] = feltet(P, 42, 176); return gr(atan2(b, a)); })();
    return h.pynt(alle(38, () => { const x = h.r.tall() * 390, y = h.r.tall() * 330; return ring(x, y, .5 + h.r.tall() * .9, "#fff", "", 0, `opacity="${r1(.3 + h.r.tall() * .5)}"`); })) + h.d("akse", strek("M190 34V306", "#ffd98a", 2.4, `stroke-dasharray="7 5"`)) + h.d("felt", lin) +
      h.pynt(ring(cx, cy, R0 + 7, "#7cc6ff", "", 0, `opacity=".16"`) + ring(cx, cy, R0, h.rad(["#7fd0f5", "#2c86cf", "#123f86"], { x: .35, y: .28, r: .8 }), "#0b2550", 1.8) + h.klipp(ring(cx, cy, R0, "#000"), flytt(cx, cy, flate(land, h.lin(["#8ccf6e", "#4c9a45"]), "#2f6a2c", 1.2) + flate(afr, h.lin(["#d9c46a", "#7fae4a", "#4c9a45"]), "#2f6a2c", 1.2) + flate(ant, "#f1f7fc", "#a9bfd2", 1.2)) + `<circle cx="${cx + 26}" cy="${cy + 24}" r="${R0 + 34}" fill="none" stroke="#051633" stroke-width="52" opacity=".22"/>`)) +
      h.d("inni", `<g transform="translate(${cx} ${cy}) rotate(${tl})" opacity=".92"><rect x="-15" y="-58" width="30" height="58" fill="${h.lin(["#7fb0ff", "#2f6fe0", "#1d4ba6"], 0)}"/><rect x="-15" width="30" height="58" fill="${h.lin(["#ff9c86", "#e8482f", "#a52a17"], 0)}"/><rect x="-15" y="-58" width="30" height="116" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><text y="-23" font-size="21" font-weight="800" fill="#fff" text-anchor="middle">S</text><text y="37" font-size="21" font-weight="800" fill="#fff" text-anchor="middle">N</text></g>`) +
      h.d("geo", ring(190, cy - R0 - 1, 4.6, "#ffd98a", "#5c3f0a", 1.4)) + h.d("mag", ring(cx + R0 * u[0] * 1.0, cy + R0 * u[1], 5, "#ff6a55", "#fff", 1.6)) + h.d("kompass", kompasset(h, 42, 176, 32, kv));
  }
});
// Spole tegnet fra siden: baksiden av vindingene og forsiden hver for seg, så noe kan ligge inni
const spolen = (x0, x1, cy, R, n, f = "#d9813a", b = 3.4, e = R * .3) => { const d = (x1 - x0) / n, p = t => [x0 + d * t / (2 * PI) + e * sin(t), cy - R * cos(t)], m = t => [d / (2 * PI) + e * cos(t), R * sin(t)], bit = (a, c) => { const k = (c - a) / 3, [x, y] = p(a), [u, v] = m(a), [X, Y] = p(c), [U, V] = m(c); return `C${r1(x + u * k)} ${r1(y + v * k)} ${r1(X - U * k)} ${r1(Y - V * k)} ${r1(X)} ${r1(Y)}`; }, halv = t => { const [x, y] = p(t); return `M${r1(x)} ${r1(y)}` + bit(t, t + PI / 2) + bit(t + PI / 2, t + PI); }; return { p, bak: strek(alle(n, i => halv(2 * PI * i + PI)), mork(f, .42), b), front: alle(n, i => { const q = halv(2 * PI * i); return strek(q, mork(f, .5), b + 1.8) + strek(q, f, b) + strek(q, "#ffe0bd", b * .3, `opacity=".8"`); }) }; };
const binders = (x, y, v = 0, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(v)}) scale(${s})"><path d="M-4 4V-7A4 4 0 0 1 4 -7V9A5.4 5.4 0 0 1 -6.8 9V-9" fill="none" stroke="#454d66" stroke-width="3" stroke-linecap="round"/><path d="M-4 4V-7A4 4 0 0 1 4 -7V9A5.4 5.4 0 0 1 -6.8 9V-9" fill="none" stroke="#c9d1e2" stroke-width="1.5" stroke-linecap="round"/></g>`;
sim("elektromagnet", {
  navn: "Elektromagnet", b: 390, h: 286, bunn: "lab",
  styr: { i: ["Strøm", -3, 3, .5, "A"], n: ["Vindinger", 5, 25, 5], kjerne: ["Jernkjerne", { ja: "med jern", nei: "uten" }] }, start: { i: 1.5, n: 15, kjerne: "ja" },
  verdi: o => ({ binders: Math.round(Math.abs(o.i) * o.n * (o.kjerne === "ja" ? .24 : .006)), nord: o.i > 0 ? "høyre" : o.i < 0 ? "venstre" : "ingen" }),
  les: o => { const v = SIM.elektromagnet.verdi(o); return [["Strøm · vindinger", en(Math.abs(o.i) * o.n)], ["Løfter", v.binders + " binders"], ["Nordpolen er til", o.i ? v.nord : "ingen poler"]]; },
  tegn: (h, o) => {
    // Høyrehåndsregelen: strømmen går ned foran spolen når i > 0, og da er nordpolen til høyre
    const cx = 195, cy = 104, x0 = 122, x1 = 268, R = 27, S = spolen(x0, x1, cy, R, o.n, "#d9813a", o.n > 20 ? 2.6 : 3.4), kj = o.kjerne === "ja", st = Math.abs(o.i) * o.n * (kj ? 1 : .25) / 75, s = Math.sign(o.i), nb = SIM.elektromagnet.verdi(o).binders, L = kj ? 218 : 152, P = polene(cx, cy, L, 34, s || 1), Rm = [0, 0, 390, 232];
    const lin = s ? [14, 36, 60, 90, 124].flatMap(g => [g, -g]).slice(0, 4 + 2 * Math.round(klem(st * 3, 0, 3))).map(g => { const X = cx + s * (L / 2 - 10), f = feltlinje(P, X + s * 15 * cos(rad(g)), cy + 20 * sin(rad(g)), 1, Rm, 9, 3.4); return speil(f, cx, Rm, BLA, 1.2 + 1.6 * Math.sqrt(st)); }).join("") : "";
    const kjerne = kj ? `<rect x="${cx - 109}" y="${cy - 17}" width="218" height="34" rx="5" fill="${h.lin(["#d3d9e6", "#8e98b0", "#525c76"])}" stroke="#2b3150" stroke-width="1.8"/><path d="M${cx - 102} ${cy - 10}H${cx + 102}" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".6"/>` : "";
    const ex = kj ? 109 : 80, fest = fra(nb, i => { const v = i % 2 ? 1 : -1, k = i >> 1, kol = k % 4, r = (k >> 2); return binders(cx + v * (ex - 9 - kol * 13 + (r % 2) * 5), cy + (kj ? 27 : 38) + r * 17, (h.r.tall() - .5) * 40, 1); }).join(""), igjen = fra(Math.max(0, 22 - nb), i => binders(22 + (i * 17.3) % 348, 262 + (i % 3) * 5, 60 + h.r.tall() * 70)).join("");
    const pilL = s ? [.18, .5, .82].map(k => { const [x, y] = S.p(2 * PI * Math.round(k * o.n - .5) + PI / 2); return spiss(x, y + s * 7, s > 0 ? PI / 2 : -PI / 2, ROD, 13); }).join("") : "", pol = (x, t) => txt(x, cy + 7, t, { s: 21, v: 800, f: "#fff", halo: t === "N" ? "#c93d2b" : "#1d4ba6" });
    return `<path d="M0 246H390V286H0Z" fill="${h.lin(["#e0b98a", "#b98a5c"])}"/>` + strek("M0 246H390", "#8a5f35", 2) + `<g opacity="${r1(.35 + .65 * Math.min(1, st * 1.4))}">${lin}</g>` + S.bak + kjerne + strek(`M${x0} ${cy - R}V34H150M${x1} ${cy - R}V34H240`, mork("#d9813a", .5), 5.2) + strek(`M${x0} ${cy - R}V34H150M${x1} ${cy - R}V34H240`, "#d9813a", 3.4) + S.front + pilL + (s && kj ? pol(cx + s * 98, "N") + pol(cx - s * 98, "S") : s ? pol(cx + s * 94, "N") + pol(cx - s * 94, "S") : "") +
      batteri(h, 195, 34, 78, 28, o.i < 0 ? 0 : 180) + igjen + fest + (s ? sym(o.i > 0 ? 108 : 282, 58, "I", "", { s: 17, f: "#b52c16", halo: "#fff" }) + (o.i > 0 ? spiss(x0, 58, PI / 2, ROD, 13) + spiss(x1, 52, -PI / 2, ROD, 13) : spiss(x0, 52, -PI / 2, ROD, 13) + spiss(x1, 58, PI / 2, ROD, 13)) : "");
  }
});
sim("ledningsfelt", {
  navn: "Magnetfeltet rundt en rett leder", b: 380, h: 280, bunn: "lab",
  styr: { i: ["Strøm (+ er ut av arket)", -20, 20, 2, "A"], r: ["Avstand fra ledningen", 1, 10, .5, "cm"] }, start: { i: 10, r: 4 },
  verdi: o => ({ felt: 2e-7 * Math.abs(o.i) / (o.r / 100) * 1e6 }),
  les: o => [["Magnetfeltet der kula er", en(SIM.ledningsfelt.verdi(o).felt) + " µT"], ["Retning", o.i > 0 ? "mot klokka" : o.i < 0 ? "med klokka" : "ikke noe felt"]],
  tegn: (h, o) => {
    const cx = 190, cy = 140, k = 12.4, s = Math.sign(o.i), st = Math.abs(o.i) / 20, ringer = [2.4, 4, 6, 8.6].map((r, j) => s ? ring(cx, cy, r * k, "none", BLA, 1.2 + 2.2 * st * 2.4 / r, `opacity="${r1(.45 + .5 * st)}"`) + [j === 3 ? 0 : 20, j === 3 ? 90 : 140, j === 3 ? 180 : 260, ...(j === 3 ? [270] : [])].map(g => { const a = rad(j === 3 ? g : g + j * 34), e = a - s * 6 / (r * k); return spiss(cx + r * k * cos(e), cy + r * k * sin(e), a - s * PI / 2, BLA, 11); }).join("") : "").join("");
    const nal = fra(8, i => rad(i * 45 + 22)).map(a => { const R = 118; return kompasset(h, cx + R * 1.28 * cos(a), cy + R * .98 * sin(a), 15, s ? gr(a) - s * 90 : -90); }).join(""), a = rad(-38), px = cx + o.r * k * cos(a), py = cy + o.r * k * sin(a), B = 2e-7 * Math.abs(o.i) / (o.r / 100) * 1e6, L = B ? klem(14 + B * .55, 16, 90) : 0;
    return ringer + nal + strek(`M${cx} ${cy}L${r1(px)} ${r1(py)}`, "#6b4a1c", 1.8, `stroke-dasharray="4 4"`) + txt((cx + px) / 2 + 2, (cy + py) / 2 + 20, "r", { k: "italic", s: 16, halo: "#fff", a: "start" }) + ring(cx, cy, 17, h.rad(["#ffcf9e", "#d9813a", "#8a4a14"], { x: .35, y: .3, r: .8 }), "#5c2f0a", 2) + (s > 0 ? ring(cx, cy, 5, "#fff", "#5c2f0a", 1) : s < 0 ? strek(`M${cx - 8} ${cy - 8}l16 16M${cx - 8} ${cy + 8}l16 -16`, "#fff", 3.6) : "") + (L ? pil(px, py, px + s * sin(a) * L, py - s * cos(a) * L, "#1d4ba6", 4.6, { halo: "#fff" }) : "") + ring(px, py, 6, GUL, "#6b4a0c", 1.6) + (s ? txt(cx - 25, cy - 18, "I", { s: 17, k: "italic", f: "#b52c16", halo: "#fff" }) : "") + (L ? txt(px + s * sin(a) * (L + 14), py - s * cos(a) * (L + 14) + 5, "B", { s: 17, k: "italic", f: "#1d4ba6", halo: "#fff" }) : "");
  }
});
/* Induksjon: magneten svinger langs aksen til spolen. x(t) er midten av magneten målt fra enden av spolen. Fluksen følger formen til feltet på aksen. */
const IND = { maks: 17, fluks: x => 1 / Math.pow(1 + (x / 62) ** 2, 1.5), dfluks: x => -3 * x / 62 ** 2 / Math.pow(1 + (x / 62) ** 2, 2.5), x: (o, t) => -118 - 62 * cos(o.v * t), dx: (o, t) => 62 * o.v * sin(o.v * t) };
sim("induksjon", {
  navn: "Magnet inn og ut av en spole", b: 390, h: 300, bunn: "lab",
  styr: { v: ["Hvor fort magneten beveges", 0, 4, .5], n: ["Vindinger", 5, 15, 5], pol: ["Først inn", { nord: "nordpol", sor: "sørpol" }] }, start: { v: 2, n: 10, pol: "nord" }, tid: () => Infinity,
  verdi: o => ({ topp: Math.max(...fra(200, i => Math.abs(o.n * IND.dfluks(IND.x(o, i * .1)) * IND.dx(o, i * .1)))) }),
  les: (o, t = 0) => { const v = SIM.induksjon.verdi(o); return [["Magneten", o.v ? "er i bevegelse" : "ligger stille"], ["Spenning på det meste", en(v.topp * .8) + " mV"]]; },
  tegn: (h, o, t) => {
    const cy = 92, x0 = 244, x1 = 336, R = 40, S = spolen(x0, x1, cy, R, o.n, "#d9813a", o.n > 15 ? 3 : 3.8, 12), cs = (x0 + x1) / 2, q = o.pol === "nord" ? 1 : -1, U = tt => -q * o.n * IND.dfluks(IND.x(o, tt)) * IND.dx(o, tt), u = o.v ? U(t) : 0, X = cs + IND.x(o, t), fart = IND.dx(o, t), inn = fart > 0, mx = 13;
    // Nordpol mot spolen på vei inn (q = 1, u < 0): spolen lager selv en nordpol på venstre side, så strømmen går opp foran
    const st = Math.min(1, Math.abs(u) / 5), opp = u < 0, pilL = Math.abs(u) > .12 ? [.14, .5, .86].map(k => { const [x, y] = S.p(2 * PI * Math.round(k * o.n - .5) + PI / 2); return spiss(x, y + (opp ? -8 : 8), opp ? -PI / 2 : PI / 2, ROD, 10 + 6 * st); }).join("") : "";
    const gx = 16, gb = 256, gy = 222, gh = 44, T0 = Math.max(0, t - 6), G = tt => [gx + (tt - T0) / 6.4 * gb, gy - klem(U(tt) / IND.maks, -1, 1) * gh], n = Math.max(2, Math.ceil((t - T0) * 22)), kurve = t > .05 && o.v ? strek(linjer(fra(n + 1, i => G(T0 + (t - T0) * i / n))), LIL, 2.8) + ring(...G(t), 4.6, "#fff", LIL, 2.6) : strek(`M${gx} ${gy}H${gx + 4}`, LIL, 2.8);
    const [xa] = S.p(0), [xb] = S.p(2 * PI * o.n), led = `M${r1(xa)} ${cy - R}V34H${x0 - 0}M${r1(xb)} ${cy - R}V34`;
    return S.bak + `<g>${stavmagnet(h, X, cy, 116, 36, q > 0 ? 0 : 180)}</g>` + kabel(`M${r1(xa)} ${cy - R - 1}V22H372V222H362`, "#d9813a", 3) + kabel(`M${r1(xb)} ${cy - R - 1}V36H352V160H300V188`, "#d9813a", 3) + S.front + pilL +
      (Math.abs(fart) > 6 ? pil(X - (inn ? 22 : -22), cy - 34, X + (inn ? 22 : -22), cy - 34, ORA, 4.6, { halo: "#fff" }) : "") + (Math.abs(u) > .12 ? txt(x0 - 4, cy + 62, (u < 0) ? "N" : "S", { s: 19, v: 800, f: "#fff", halo: u < 0 ? "#c93d2b" : "#1d4ba6" }) + txt(x1 - 6, cy + 62, (u < 0) ? "S" : "N", { s: 19, v: 800, f: "#fff", halo: u < 0 ? "#1d4ba6" : "#c93d2b" }) : "") + viser(h, 322, 222, 1, u / IND.maks, "mV") +
      boks(gx - 8, gy - gh - 12, gb + 16, 2 * gh + 24, 8, "#ffffff", "#cfd5ea", 1.4) + strek(`M${gx} ${gy - gh / 2}h${gb}M${gx} ${gy + gh / 2}h${gb}`, "#e3e7f3", 1.1) + pil(gx, gy, gx + gb, gy, INK, 1.8) + kurve + txt(gx + 2, gy - gh + 4, "U", { a: "start", s: 15, k: "italic" }) + txt(gx + gb - 4, gy + 17, "t", { s: 15, k: "italic" });
  }
});
sim("transformator", {
  navn: "Transformator", b: 390, h: 280, bunn: "lab",
  styr: { u: ["Spenning inn (vekselspenning)", 10, 240, 10, "V"], n1: ["Vindinger primær", 100, 1000, 100], n2: ["Vindinger sekundær", 50, 1000, 50] }, start: { u: 230, n1: 1000, n2: 100 }, tid: () => Infinity,
  verdi: o => ({ ut: o.u * o.n2 / o.n1, forhold: o.n2 / o.n1 }),
  les: o => [["Spenning ut", en(o.u * o.n2 / o.n1) + " V"], ["Den transformerer spenningen", o.n2 > o.n1 ? "opp" : o.n2 < o.n1 ? "ned" : "ikke"], ["Strøm ut : strøm inn", en(o.n1 / o.n2, 2)]],
  tegn: (h, o, t) => {
    const x0 = 118, x1 = 272, y0 = 56, y1 = 222, w = 38, s = sin(2.2 * t), k = h.lin(["#c3cbdc", "#8e98b0", "#5b6683"], 20), n1 = Math.max(2, Math.round(o.n1 / 60)), n2 = Math.max(1, Math.round(o.n2 / 60));
    const lam = alle(4, i => strek(`M${x0 + 7 + i * 8} ${y0 + 7 + i * 8}H${x1 - 7 - i * 8}V${y1 - 7 - i * 8}H${x0 + 7 + i * 8}Z`, "#4a5474", 1, `opacity=".5"`));
    // Vindinger rundt et loddrett bein: forsiden er skrå streker over kjernen
    const vik = (cx, n, f) => { const L = 120, d = Math.min(12, L / n), H = n * d, b = Math.min(7, d * .78), ya = 139 - H / 2; return { t: ya, b: ya + H, s: alle(n, i => { const y = ya + i * d, q = `M${cx - w / 2 - 6} ${r1(y + 1)}Q${cx} ${r1(y + 5)} ${cx + w / 2 + 6} ${r1(y + d - 1)}`; return strek(q, mork(f, .5), b + 1.4) + strek(q, f, b) + strek(q, "#fff", b * .25, `opacity=".5"`); }) }; };
    const a = vik(x0 + w / 2, n1, "#d9813a"), b = vik(x1 - w / 2, n2, "#c0603a"), st = .3 + .7 * Math.abs(s), fl = Math.abs(s) > .12 ? [[195, y0 + w / 2, s > 0 ? 0 : PI], [195, y1 - w / 2, s > 0 ? PI : 0]].map(([x, y, v]) => spiss(x + 8 * cos(v), y, v, "#1d5fd6", 16)).join("") : "";
    const inni = x0 + w / 2, ut = x1 - w / 2, u2 = o.u * o.n2 / o.n1, bol = (x, y, amp, f) => strek(funk(x - 24, x + 24, 24, q => y - amp * sin((q - x + 24) / 48 * 4 * PI - 2.2 * t)), f, 2.6), A = u => klem(3 + Math.sqrt(u) * .62, 2, 19);
    return kabel(`M${inni - w / 2 - 6} ${r1(a.t + 1)}H88V126H70M${inni - w / 2 - 6} ${r1(a.b)}H88V152H70`, "#d9813a", 3) + kabel(`M${ut + w / 2 + 6} ${r1(b.t + 1)}H302V126H320M${ut + w / 2 + 6} ${r1(b.b)}H302V152H320`, "#c0603a", 3) + `<path d="M${x0} ${y0}H${x1}V${y1}H${x0}ZM${x0 + w} ${y0 + w}V${y1 - w}H${x1 - w}V${y0 + w}Z" fill="${k}" fill-rule="evenodd" stroke="#2b3150" stroke-width="2.2" stroke-linejoin="round"/>` + lam + strek(`M${x0 + w / 2} ${y0 + w / 2}H${x1 - w / 2}V${y1 - w / 2}H${x0 + w / 2}Z`, BLA, 2 + 6 * Math.abs(s), `opacity="${r1(.25 + .5 * Math.abs(s))}"`) + fl + a.s + b.s +
      boks(6, 114, 66, 50, 8, "#fff", "#cfd5ea", 1.4) + bol(39, 139, A(o.u), ROD) + boks(318, 114, 66, 50, 8, "#fff", "#cfd5ea", 1.4) + bol(351, 139, A(u2), ROD) + txt(39, 106 - Math.max(0, 0), en(o.u) + " V", { s: 16, halo: "#fff" }) + txt(351, 106, en(u2) + " V", { s: 16, halo: "#fff" }) + sym(inni, 44, "N", "1", { s: 17 }) + sym(ut, 44, "N", "2", { s: 17 }) + txt(inni, 246, tall(o.n1), { s: 15 }) + txt(ut, 246, tall(o.n2), { s: 15 }) + txt(195, 266, "vindinger", { s: 14, v: 600, f: "#4c4766" });
  }
});
/* ---- Spole som roterer mellom to magneter. Skrå projeksjon: x mot høyre, y opp, z mot deg (ned til venstre). Feltet går mot +x (fra N til S). ---- */
const Q3 = (cx, cy, k) => (x, y, z) => [cx + k * (x - .36 * z), cy + k * (-y + .46 * z)];
const blokk = (h, q, x0, x1, y0, y1, z0, z1, f, t, ts = 30) => { const F = (...p) => linjer(p.map(a => q(...a))) + "Z", kant = h.mork(f, .55); return flate(F([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]), h.lys(f, .42), kant, 1.8) + flate(F([x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]), h.lin([h.mork(f, .12), h.mork(f, .36)]), kant, 1.8) + flate(F([x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]), h.lin([h.lys(f, .2), f, h.mork(f, .2)]), kant, 1.8) + (t ? txt(q((x0 + x1) / 2, 0, z1)[0], q(0, (y0 + y1) / 2, z1)[1] + ts * .36, t, { s: ts, v: 800, f: "#fff" }) : ""); };
const SR = 44, SL = 46;
const sloyfebane = (q, v) => { const c = cos(v), s = sin(v), p = (r, z) => q(r * c, r * s, z); return linjer([p(7, 76), p(7, SL), p(SR, SL), p(SR, -SL), p(-SR, -SL), p(-SR, SL), p(-7, SL), p(-7, 76)]); };
// I bildene roterer spolen med en animert bane. om = sekunder per runde
const sloyfe = (h, q, v, om, k) => { const an = om ? `<animate attributeName="d" values="${fra(25, i => sloyfebane(q, v + i * PI / 12)).join(";")}" dur="${om}s" repeatCount="indefinite"/>` : "", l = (f, b, o = 1) => `<path d="${sloyfebane(q, v)}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}>${an}</path>`; return l("#6b3410", 8.6 * k) + l("#d9813a", 5.8 * k) + l("#ffe0bd", 1.6 * k, .8); };
const akse3 = (h, q, z0, z1, k) => { const [a, b] = q(0, 0, z0), [c, d] = q(0, 0, z1), p = `M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}`; return strek(p, "#2b3150", 6 * k) + strek(p, "#aeb8cc", 3.6 * k); };
const sylinder = (h, q, z0, z1, r, k, f) => { const [a, b] = q(0, 0, z0), [c, d] = q(0, 0, z1), p = `M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}`, o = `stroke-linecap="butt"`; return ring(a, b, r * k + 1, h.mork(f, .5)) + `<path d="${p}" stroke="${h.mork(f, .5)}" stroke-width="${r1(2 * r * k + 2)}"/><path d="${p}" stroke="${f}" stroke-width="${r1(2 * r * k - 1)}"/><path d="${p}" stroke="${h.lys(f, .5)}" stroke-width="${r1(r * k * .5)}" transform="translate(${r1(r * k * .3)} ${r1(-r * k * .3)})"/>` + ring(c, d, r * k, h.lin([h.lys(f, .4), f]), h.mork(f, .5), 1.4); };
const kommutator = (h, q, v, om, k) => { const [c, d] = q(0, 0, 98), r = 12 * k, g = -gr(v); return sylinder(h, q, 74, 98, 12, k, "#e0a13a") + `<g transform="translate(${r1(c)} ${r1(d)})"><g transform="rotate(${r1(g)})"><path d="M0 ${r1(-r - 1)}V${r1(r + 1)}" stroke="#fdf3e0" stroke-width="${r1(3.4 * k)}"/><path d="M0 ${r1(-r - 1)}V${r1(r + 1)}" stroke="#6b3410" stroke-width="1"/>${om ? `<animateTransform attributeName="transform" type="rotate" values="${r1(g)};${r1(g - 360)}" dur="${om}s" repeatCount="indefinite"/>` : ""}</g>${ring(0, 0, 3.4 * k, "#aeb8cc", "#2b3150", 1.2)}</g>`; };
const borste = (h, x, y, k) => boks(x - 5 * k, y - 8 * k, 10 * k, 16 * k, 2, h.lin(["#6d7894", "#2b3150"], 0), "#171b30", 1.4);
const feltpiler = (q, k, n = 3) => alle(n, i => { const y = -26 + i * 26, [a, b] = q(-72, y, 0), [c, d] = q(72, y, 0); return pil(a, b, c, d, BLA, 2.2, { x: `opacity=".75"` }); });
// Kreftene: høyre side opp og venstre side ned når i > 0 (strømmen kommer mot deg på høyre side)
const sidekraft = (q, v, s, L, f = GRONN) => [1, -1].map(e => { const x = e * SR * cos(v), y = e * SR * sin(v), [a, b] = q(x, y, -14), u = x * s > 0 ? -1 : 1; return pil(a, b, a, b + u * L, f, 5, { halo: "#fff" }); }).join("");
const sidestrom = (q, v, e, k, f = ROD) => { const p = z => q(e * SR * cos(v), e * SR * sin(v), z); return s => { const [a, b] = p(26 - 14 * s), [c, d] = p(26 + 9 * s); return spiss(c, d, atan2(d - b, c - a), f, 15 * k); }; };
const rundtpil = (q, s, r = 59) => { const p = fra(13, i => q(r * cos(rad(90 + s * (i * 5 - 36))), r * sin(rad(90 + s * (i * 5 - 36))), 0)), [a, b] = p[11], [c, d] = p[12]; return strek(linjer(p), ORA, 4) + spiss(c + (c - a) * .8, d + (d - b) * .8, atan2(d - b, c - a), ORA, 15); };
bilde("motor", {
  navn: "Elektromotor", b: 390, h: 300, bunn: "lab",
  deler: {
    magnet: ["magnet", [66, 126], [56, 24], "To magneter lager et felt fra nordpolen til sørpolen."],
    spole: ["spole", [200, 76], [184, 20], "Ledningen som roterer. Strømmen i den gjør at magnetfeltet dytter på den."],
    kraft: ["kraft", [249, 88], [272, 24], "Den ene siden dyttes opp og den andre ned. Da snurrer spolen."],
    kommutator: ["kommutator", [160, 160], [30, 238, "start"], "Snur strømmen for hver halve runde, så spolen fortsetter i samme retning."],
    borster: ["børster", [185, 150], [262, 206, "start"], "Ligger inntil kommutatoren og leder strømmen inn i spolen mens den snurrer."],
    batteri: ["batteriet", [195, 262], [270, 288, "start"], "Gir strømmen som driver motoren."]
  },
  tegn: (h, o) => {
    const k = 1.14, cx = 200, cy = 108, q = Q3(cx, cy, k), v = rad(-24), om = h.anim && !stille(o) ? 5 : 0, [bx, by] = q(0, 0, 86);
    return h.pynt(feltpiler(q, k)) + h.d("magnet", blokk(h, q, -134, -80, -42, 42, -32, 32, "#e8482f", "N")) + h.pynt(akse3(h, q, -66, 116, k)) + h.d("spole", sloyfe(h, q, v, om, k)) + (om ? "" : h.pynt(sidestrom(q, v, 1, k)(1) + sidestrom(q, v, -1, k)(-1))) + h.d("magnet", blokk(h, q, 80, 134, -42, 42, -32, 32, "#2f6fe0", "S")) +
      h.d("kommutator", kommutator(h, q, v, om, k)) + h.pynt(kabel(`M${r1(bx - 20)} ${r1(by)}H128V262H146`, "#e0402f", 3.6) + kabel(`M${r1(bx + 20)} ${r1(by)}H212V218H262V262H240`, "#4a5474", 3.6)) + h.d("borster", borste(h, bx - 16.4, by, k) + borste(h, bx + 16.4, by, k)) + h.d("batteri", batteri(h, 195, 262, 90, 34, 180)) + h.d("kraft", om ? "" : sidekraft(q, v, 1, 40)) + h.pynt(rundtpil(q, 1));
  }
});
const sveiv = (h, q, v, om, k) => { const [c, d] = q(0, 0, 122), g = -gr(v); return `<g transform="translate(${r1(c)} ${r1(d)})"><g transform="rotate(${r1(g)})"><path d="M0 0H${r1(27 * k)}" stroke="#2b3150" stroke-width="${r1(9 * k)}" stroke-linecap="round"/><path d="M0 0H${r1(27 * k)}" stroke="#aeb8cc" stroke-width="${r1(6 * k)}" stroke-linecap="round"/>${ring(0, 0, 5 * k, "#6d7894", "#2b3150", 1.4) + ring(27 * k, 0, 8 * k, h.rad(["#ff9c86", "#c93d2b"]), "#7a1d0f", 1.5)}${om ? `<animateTransform attributeName="transform" type="rotate" values="${r1(g)};${r1(g - 360)}" dur="${om}s" repeatCount="indefinite"/>` : ""}</g></g>`; };
bilde("generator", {
  navn: "Generator", b: 390, h: 300, bunn: "lab",
  deler: {
    magnet: ["magnet", [66, 126], [56, 24], "Lager magnetfeltet som spolen roterer i."],
    spole: ["spole", [200, 76], [184, 20], "Når den roterer i magnetfeltet, blir det spenning i den. Det kalles induksjon."],
    ringer: ["sleperinger", [166, 148], [250, 206, "start"], "Følger med spolen rundt. Hver ende av spolen har sin egen ring."],
    borster: ["børster", [138, 158], [24, 206, "start"], "Ligger inntil ringene og leder strømmen videre."],
    sveiv: ["sveiv", [146, 200], [24, 238, "start"], "Noe må snurre spolen: vind, vann, damp eller en arm."],
    lampe: ["lampe", [270, 252], [316, 252, "start"], "Bevegelsesenergien er blitt til elektrisk energi."]
  },
  tegn: (h, o) => {
    const k = 1.14, q = Q3(200, 108, k), v = rad(-24), om = h.anim && !stille(o) ? 4 : 0, a = q(0, 0, 70), b = q(0, 0, 92);
    return h.pynt(feltpiler(q, k)) + h.d("magnet", blokk(h, q, -134, -80, -42, 42, -32, 32, "#e8482f", "N")) + h.pynt(akse3(h, q, -66, 122, k)) + h.d("spole", sloyfe(h, q, v, om, k)) + h.d("magnet", blokk(h, q, 80, 134, -42, 42, -32, 32, "#2f6fe0", "S")) + h.d("ringer", sylinder(h, q, 65, 75, 12, k, "#e0a13a") + akse3(h, q, 77, 86, k) + sylinder(h, q, 87, 97, 12, k, "#e0a13a")) + h.pynt(akse3(h, q, 99, 122, k)) +
      h.pynt(kabel(`M${r1(a[0] + 20)} ${r1(a[1])}H222V232H228V262H254`, "#4a5474", 3.6) + kabel(`M${r1(b[0] - 20)} ${r1(b[1])}H130V278H290V262H286`, "#e0402f", 3.6)) + h.d("borster", borste(h, a[0] + 17, a[1], k) + borste(h, b[0] - 17, b[1], k)) + h.d("sveiv", sveiv(h, q, v - rad(70), om, k)) + h.d("lampe", holder(h, 270, 238, .62, 1)) + h.pynt(rundtpil(q, 1));
  }
});
sim("elmotor", {
  navn: "Elektromotor: strøm og magnetfelt", b: 390, h: 270, bunn: "lab",
  styr: { i: ["Strøm", -4, 4, 1, "A"], b: ["Magnetfelt", 0, .5, .1, "T"] }, start: { i: 2, b: .3 }, tid: () => Infinity,
  verdi: o => ({ kraft: Math.abs(o.i) * o.b * .08 * 50 }),
  les: o => { const F0 = SIM.elmotor.verdi(o).kraft; return [["Kraft på hver side", en(F0, 2) + " N"], ["Dreier", !F0 ? "ikke" : o.i > 0 ? "mot klokka" : "med klokka"]]; },
  tegn: (h, o, t) => {
    const k = 1.14, q = Q3(200, 104, k), F0 = SIM.elmotor.verdi(o).kraft, s = Math.sign(o.i) * (o.b ? 1 : 0), si = Math.sign(o.i), v = rad(-24) + s * t * (.5 + F0 * .55), [bx, by] = q(0, 0, 86), hs = cos(v) > 0 ? 1 : -1, L = F0 ? klem(12 + F0 * 7, 14, 66) : 0, naer = Math.abs(cos(v)) < .16;
    // Høyre side (x > 0) har alltid strøm mot deg når i > 0: kommutatoren sørger for det
    const pi = naer || !si ? "" : sidestrom(q, v, hs, k)(si) + sidestrom(q, v, -hs, k)(-si);
    return (o.b ? feltpiler(q, k, o.b > .25 ? 3 : 2) : "") + blokk(h, q, -134, -80, -42, 42, -32, 32, h.bland("#a9a4b8", "#e8482f", .25 + o.b * 1.5), o.b ? "N" : "") + akse3(h, q, -66, 116, k) + sloyfe(h, q, v, 0, k) + pi + blokk(h, q, 80, 134, -42, 42, -32, 32, h.bland("#a9a4b8", "#2f6fe0", .25 + o.b * 1.5), o.b ? "S" : "") + kommutator(h, q, v, 0, k) +
      kabel(`M${r1(bx - 20)} ${r1(by)}H128V244H146`, o.i >= 0 ? "#e0402f" : "#4a5474", 3.6) + kabel(`M${r1(bx + 20)} ${r1(by)}H212V204H262V244H240`, o.i >= 0 ? "#4a5474" : "#e0402f", 3.6) + borste(h, bx - 16.4, by, k) + borste(h, bx + 16.4, by, k) + (o.i ? batteri(h, 195, 244, 90, 34, o.i > 0 ? 180 : 0) : boks(150, 234, 90, 20, 5, "#e7e3ef", "#a9a4b8", 1.4)) + (L && !naer ? sidekraft(q, v, s, L) : "") +
      txt(300, 226, "kraft", { f: "#167a41", a: "start" }) + txt(300, 244, "strøm", { f: "#b52c16", a: "start" }) + txt(300, 262, "magnetfelt", { f: "#1d4ba6", a: "start" });
  }
});
sim("vekselgenerator", {
  navn: "Generator og vekselspenning", b: 390, h: 330, bunn: "lab",
  styr: { f: ["Omdreininger per sekund", 0, 1.5, .25], b: ["Magnetfelt", .1, .5, .1, "T"] }, start: { f: .75, b: .4 }, tid: () => Infinity,
  verdi: o => ({ topp: 100 * o.b * .02 * 2 * PI * o.f, frekvens: o.f }),
  les: o => [["Toppspenning", en(SIM.vekselgenerator.verdi(o).topp, 2) + " V"], ["Frekvens", en(o.f, 2) + " Hz"]],
  tegn: (h, o, t) => {
    // 100 vindinger, 200 cm². Φ = −BA·sin v, så U = BAω·cos v: størst når spolen ligger flatt i feltet
    const k = .96, q = Q3(180, 84, k), v = 2 * PI * o.f * t, a = q(0, 0, 70), b = q(0, 0, 92), u = cos(v) * (o.f ? 1 : 0), U0 = SIM.vekselgenerator.verdi(o).topp, hs = cos(v) > 0 ? 1 : -1, pi = Math.abs(u) > .15 ? sidestrom(q, v, hs, k)(-1) + sidestrom(q, v, -hs, k)(1) : "", x0 = 44, xb = 330, y0 = 268, A = U0 / 9.43 * 42, T0 = Math.max(0, t - 3.2), X = tt => x0 + (tt - T0) / 3.6 * xb, Y = tt => y0 - A * cos(2 * PI * o.f * tt) * (o.f ? 1 : 0);
    return feltpiler(q, k) + blokk(h, q, -134, -80, -42, 42, -32, 32, h.bland("#a9a4b8", "#e8482f", .4 + o.b * 1.2), "N", 26) + akse3(h, q, -66, 122, k) + sloyfe(h, q, v, 0, k) + pi + blokk(h, q, 80, 134, -42, 42, -32, 32, h.bland("#a9a4b8", "#2f6fe0", .4 + o.b * 1.2), "S", 26) + sylinder(h, q, 65, 75, 12, k, "#e0a13a") + akse3(h, q, 77, 86, k) + sylinder(h, q, 87, 97, 12, k, "#e0a13a") + akse3(h, q, 99, 122, k) +
      kabel(`M${r1(a[0] + 16)} ${r1(a[1])}H232V166H296`, "#4a5474", 3.4) + kabel(`M${r1(b[0] - 16)} ${r1(b[1])}H118V206H262V196H296`, "#e0402f", 3.4) + borste(h, a[0] + 14.5, a[1], k) + borste(h, b[0] - 14.5, b[1], k) + sveiv(h, q, v - rad(70), 0, k) + viser(h, 330, 182, .86, u * U0 / 10, "V") +
      boks(8, 218, 374, 104, 8, "#fff", "#cfd5ea", 1.4) + strek(`M${x0} ${y0 - 40}H${x0 + xb}M${x0} ${y0 + 40}H${x0 + xb}`, "#e3e7f3", 1.1) + pil(x0, y0, x0 + xb, y0, INK, 1.8) + pil(x0, 316, x0, 224, INK, 1.8) + txt(x0 - 8, 236, "U", { a: "end", s: 15, k: "italic" }) + txt(x0 + xb - 6, y0 + 17, "t", { s: 15, k: "italic" }) + strek(t > .02 ? linjer(fra(Math.ceil((t - T0) * 40) + 2, (i, n = Math.ceil((t - T0) * 40) + 1) => { const tt = T0 + (t - T0) * i / n; return [X(tt), Y(tt)]; })) : `M${x0} ${Y(0)}h.1`, LIL, 3) + ring(X(t), Y(t), 5, "#fff", LIL, 2.8);
  }
});
/* ---- Hender. Alle delene får omriss først og farge etterpå, så det ikke blir streker mellom dem ---- */
const handform = (h, deler, hud = "#e8b48c") => { const k = h.mork(hud, .55), lag = (f, e) => deler.map(([d, b]) => b ? strek(d, f, b + e) : `<path d="${d}" fill="${f}" stroke="${f}" stroke-width="${e || .1}" stroke-linejoin="round"/>`).join(""); return lag(k, 3.4) + lag(hud, 0); };
// Åpen høyrehånd med håndflaten mot deg: fingrene mot venstre, tommelen opp
const flathand = (h, x, y, s, hud) => { const m = h.mork(hud, .32), l = h.lys(hud, .35), F0 = [["M14 -23C-10 -27 -34 -30 -60 -30", 16.5], ["M10 -7C-18 -9 -44 -10 -72 -10", 17], ["M12 9C-14 10 -38 11 -66 11", 16.5], ["M18 23C-4 26 -24 28 -46 29", 14.5], ["M50 -12C42 -30 34 -42 31 -60C30 -70 30 -78 31 -86", 18]]; return `<g transform="translate(${x} ${y}) scale(${s})">` + handform(h, [["M2 -30C20 -34 48 -30 62 -22C74 -16 80 -18 92 -18L92 20C80 20 70 24 58 29C40 35 16 34 4 28Z"], ...F0], hud) +
  `<path d="M36 -20C52 -14 62 0 58 20C50 26 36 22 30 10C26 -2 28 -14 36 -20Z" fill="${l}" opacity=".5"/>` + strek("M34 -26C22 -14 20 4 30 20M4 -4C18 -14 34 -16 42 -24M4 8C18 2 32 2 40 6M88 -14C84 -6 84 8 88 16", m, 1.7) + strek("M1 -15.5L-14 -16.5M1 1L-14 1M4 17L-10 19M-24 -36.5v13M-44 -37v13M-30 -17v14M-52 -17v13M-26 3v14M-48 4v13M-14 20v12M-31 21.5v12M24 -56l14 -3M22 -70h16", m, 1.4, `opacity=".75"`) +
  `<path d="M88 -26H140V28H88Q82 0 88 -26Z" fill="${h.lin(["#6fb0e8", "#3f86cc", "#28619c"])}" stroke="#1c4675" stroke-width="1.8" stroke-linejoin="round"/><path d="M94 -25Q89 0 94 27" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/></g>`; };
// Høyrehånd som griper rundt en loddrett ledning med tommelen opp. ledning(del) tegnes mellom håndflaten og fingrene
const gripehand = (h, x, y, s, hud, ledning) => { const m = h.mork(hud, .32), fingre = [[-27, 17, 20], [-9, 17.5, 23], [9, 17, 21], [25.5, 15, 16]].map(([Y, b, X]) => [`M${-25 + Math.abs(Y) * .1} ${Y}L${X} ${Y + 1.5}`, b]); return `<g transform="translate(${x} ${y}) scale(${s})">` + handform(h, [["M-22 -34C6 -40 40 -38 56 -26C66 -18 78 -17 92 -17V21C76 21 66 28 52 34C30 40 0 38 -22 32Z"]], hud) + ledning + handform(h, [["M40 -22C36 -34 28 -44 22 -54C17 -64 14 -76 12 -90", 18.5], ["M24 -34C42 -36 56 -26 58 -8C58 12 48 28 30 32C38 12 38 -14 24 -34Z"]], hud) + handform(h, fingre, hud) +
  strek("M-20 -18.5L18 -17.5M-22 0L20 1M-20 17.5L16 18.5", m, 1.8) + strek("M-15 -34v14M-15 -15v13M-14 3v13M-13 20v11", m, 1.3, `opacity=".6"`) + `<path d="M24 -32q5 4 4 9M27 -14q5 4 3.500 10M25 4q5 4 3 9" fill="none" stroke="${m}" stroke-width="1.4" stroke-linecap="round"/>` + strek("M21 -62l12 -5M17 -76l12 -3M44 -16C52 -4 50 14 40 24", m, 1.5, `opacity=".8"`) + `<path d="M6 -84Q8 -98 15 -96Q22 -94 20 -84Q13 -81 6 -84Z" fill="${h.lys(hud, .55)}" stroke="${m}" stroke-width="1.1"/>` +
  `<path d="M88 -26H116V30H88Q82 0 88 -26Z" fill="${h.lin(["#f2a65a", "#dd7f2a", "#a8571a"])}" stroke="#6e3410" stroke-width="1.8" stroke-linejoin="round"/><path d="M94 -25Q89 0 94 29" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/></g>`; };
bilde("hoyrehand", {
  navn: "Høyrehåndsreglene", b: 390, h: 268, bunn: "lab",
  deler: {
    tommel: ["tommelen:\nstrømmen", [97, 62], [152, 20], "Grep om ledningen med høyre hånd, med tommelen i strømretningen."],
    fingre: ["fingrene:\nmagnetfeltet", [98, 160], [146, 236], "Fingrene krøller seg rundt ledningen samme vei som magnetfeltet."],
    f: ["tommelen:\nkraften", [303, 92], [348, 40], "Med flat høyre hånd peker tommelen i retningen til kraften på ledningen."],
    i: ["fingrene:\nstrømmen", [232, 152], [244, 222], "Strekk fingrene i strømretningen. For en positiv ladning er det fartsretningen."],
    b: ["håndflaten:\nmagnetfeltet", [298, 172], [340, 222], "Feltet peker ut av håndflaten, slik at du kan bøye fingrene mot feltretningen."]
  },
  tegn: h => {
    const led = strek("M-8 -130V128", "#6b3410", 11) + strek("M-8 -130V128", "#d9813a", 8) + strek("M-10 -128V126", "#ffe0bd", 2, `opacity=".8"`), x = 84, y = 136, rng = (cy, fr) => { const rx = 50, ry = 13; return fr ? strek(`M${x - 8 - rx} ${cy}A${rx} ${ry} 0 0 0 ${x - 8 + rx} ${cy}`, BLA, 3.4) + spiss(x + 8, cy + ry - .5, -.03, BLA, 15) : strek(`M${x - 8 - rx} ${cy}A${rx} ${ry} 0 0 1 ${x - 8 + rx} ${cy}`, BLA, 3, `opacity=".6"`); };
    const prikk = (a, b) => ring(a, b, 7, "#fff", BLA, 2.4) + ring(a, b, 2.4, BLA);
    return h.pynt(strek("M196 20V248", "#cfd6ea", 1.6, `stroke-dasharray="6 6"`)) + h.d("fingre", rng(50, 0) + rng(206, 0)) + gripehand(h, x, y, .92, "#e8b48c", led) + h.d("fingre", rng(50, 1) + rng(206, 1)) + h.d("tommel", pil(76, 40, 76, 4, ROD, 5, { halo: "#fff" }) + txt(92, 22, "I", { s: 19, k: "italic", f: "#b52c16", halo: "#fff" })) + txt(140, 60, "B", { s: 19, k: "italic", f: "#1d4ba6", halo: "#fff" }) +
      h.pynt(flathand(h, 276, 142, .8, "#8f5b3a")) + h.d("i", pil(300, 132, 208, 132, ROD, 5, { halo: "#fff" }) + txt(212, 118, "I", { s: 19, k: "italic", f: "#b52c16", halo: "#fff" })) + h.d("f", pil(301, 78, 301, 22, GRONN, 5, { halo: "#fff" }) + txt(284, 34, "F", { s: 19, k: "italic", f: "#167a41", halo: "#fff" })) + h.d("b", [[288, 156], [312, 160], [306, 138]].map(p => prikk(...p)).join("") + txt(328, 128, "B", { s: 19, k: "italic", f: "#1d4ba6", halo: "#fff" }));
  }
});
/* ---- Ledning som henger i gapet på en hesteskomagnet. Strøm mot deg og felt nedover gir kraft mot høyre. ---- */
const hesteskoleder = (h, i, B, { d = (k, s) => s, snu = 1 } = {}) => {
  const k = 1.05, q = Q3(160, 168, k), P = (...p) => linjer(p.map(a => q(...a))) + "Z", F0 = i * .06 * B, s = Math.sign(F0) * snu, v = Math.atan(Math.abs(F0) / .12) * s, L = 118, X = 4 + L * sin(v), Y = L - L * cos(v), top = L, z = 52, g = 24, kr = "#7a1d0f", kb = "#12306e", N = snu > 0;
  const a1 = N ? "#e8482f" : "#2f6fe0", a2 = N ? "#2f6fe0" : "#e8482f", k1 = N ? kr : kb, k2 = N ? kb : kr, ophF = P([-78, 62, g], [44, 62, g], [44, 30, g], [-44, 30, g], [-44, 0, g], [-78, 0, g]), nedF = P([-78, 0, g], [-44, 0, g], [-44, -30, g], [44, -30, g], [44, -62, g], [-78, -62, g]);
  const wire = (a, b) => { const [x, y] = q(...a), [X1, Y1] = q(...b), p = `M${r1(x)} ${r1(y)}L${r1(X1)} ${r1(Y1)}`; return strek(p, "#6b3410", 7) + strek(p, "#d9813a", 4.8) + strek(p, "#ffe0bd", 1.3, `opacity=".8"`); }, st = [q(4, top, -z), q(4, top, z)], pw = q(X, Y, 0), si = Math.sign(i), e1 = q(X, Y, -z), e2 = q(X, Y, z), KF = Math.abs(F0) ? klem(20 + Math.abs(F0) * 640, 22, 72) : 0;
  const stativ = `<path d="M${r1(st[0][0] - 14)} ${r1(st[0][1] - 5)}L${r1(st[0][0] + 14)} ${r1(st[0][1] - 5)}L${r1(st[1][0] + 14)} ${r1(st[1][1] - 5)}L${r1(st[1][0] - 14)} ${r1(st[1][1] - 5)}Z" fill="${h.lin(["#d9a46a", "#a56e38"])}" stroke="#6b4320" stroke-width="1.8" stroke-linejoin="round"/>`;
  const strøm = si ? [[[X, Y, -z], [X, Y, z]], [[4, top, z], [X, Y, z], 1], [[X, Y, -z], [4, top, -z], 1]].map(([a, b, t]) => { const [x, y] = q(...a), [x2, y2] = q(...b), u = t ? .5 : .8, o = si * (t ? -1 : 1), an = atan2(y2 - y, x2 - x) + (o < 0 && !t ? PI : t && si < 0 ? 0 : t ? PI : 0), px = x + (x2 - x) * (si < 0 && !t ? .26 : u), py = y + (y2 - y) * (si < 0 && !t ? .26 : u); return spiss(px, py, an, ROD, 15); }) : [];
  return d("magnet", flate(P([-44, 30, g], [-44, 30, -g], [-44, -30, -g], [-44, -30, g]), h.lin([h.mork(a1, .45), h.mork(a2, .45)]), k2, 1.6) + flate(P([-44, -30, g], [44, -30, g], [44, -30, -g], [-44, -30, -g]), h.lys(a2, .35), k2, 1.6)) + d("felt", (B ? alle(3, j => { const x = -22 + j * 24, [a, b] = q(x, 28, 0), [c, e] = q(x, -28, 0); return N ? pil(a, b, c, e, BLA, 1.6 + B * 6) : pil(c, e, a, b, BLA, 1.6 + B * 6); }) : "")) + d("ledning", stativ + wire([4, top, -z], [X, Y, -z]) + wire([X, Y, -z], [X, Y, z])) +
    d("magnet", flate(P([-78, 62, g], [44, 62, g], [44, 62, -g], [-78, 62, -g]), h.lys(a1, .42), k1, 1.8) + flate(P([44, 62, g], [44, 62, -g], [44, 30, -g], [44, 30, g]), h.mork(a1, .28), k1, 1.8) + flate(P([44, -30, g], [44, -30, -g], [44, -62, -g], [44, -62, g]), h.mork(a2, .28), k2, 1.8) + flate(ophF, h.lin([h.lys(a1, .2), a1]), k1, 1.8) + flate(nedF, h.lin([a2, h.mork(a2, .2)]), k2, 1.8) + txt(...(p => [p[0], p[1] + 9])(q(-22, 46, g)), N ? "N" : "S", { s: 25, v: 800, f: "#fff" }) + txt(...(p => [p[0], p[1] + 9])(q(-22, -46, g)), N ? "S" : "N", { s: 25, v: 800, f: "#fff" })) +
    d("ledning", wire([X, Y, z * .5], [X, Y, z]) + wire([X, Y, z], [4, top, z]) + strek(`M${r1(st[1][0])} ${r1(st[1][1])}L${r1(st[1][0])} ${r1(st[1][1] - 12)}M${r1(st[0][0])} ${r1(st[0][1])}L${r1(st[0][0])} ${r1(st[0][1] - 12)}`, "#d9813a", 4)) + d("strom", strøm[0] ? strøm[0] + strøm[1] : "") + d("kraft", KF ? pil(pw[0], pw[1], pw[0] + s * KF, pw[1], GRONN, 6, { halo: "#fff" }) : "");
};
bilde("kraftleder", {
  navn: "Kraft på en strømførende ledning", b: 390, h: 268, bunn: "lab",
  deler: {
    magnet: ["hesteskomagnet", [94, 200], [100, 260], "Feltet går fra nordpolen og rett ned til sørpolen."],
    ledning: ["ledning", [216, 92], [262, 70, "start"], "Henger fritt og kan svinge når noe dytter på den."],
    strom: ["strømmen", [189, 188], [262, 232, "start"], "Her kommer strømmen mot deg gjennom gapet i magneten."],
    kraft: ["kraften", [244, 160], [292, 136, "start"], "Ledningen dyttes ut av magneten. Snur du strømmen, dyttes den innover."],
    felt: ["magnetfeltet", [139, 180], [22, 48, "start"], "Kraften står vinkelrett på både strømmen og feltet."]
  },
  tegn: h => hesteskoleder(h, 5, .16, { d: (k, s) => h.d(k, s) })
});
sim("lederkraft", {
  navn: "Kraft på en ledning i et magnetfelt", b: 390, h: 268, bunn: "lab",
  styr: { i: ["Strøm", -5, 5, 1, "A"], b: ["Magnetfelt", 0, 200, 20, "mT"], l: ["Lengde i feltet", 2, 8, 1, "cm"] }, start: { i: 3, b: 100, l: 5 },
  verdi: o => ({ kraft: Math.abs(o.i) * o.b * o.l / 100 }),
  les: o => { const v = SIM.lederkraft.verdi(o).kraft; return [["Kraften F = I · l · B", en(v) + " mN"], ["Ledningen dyttes", !v ? "ikke" : o.i > 0 ? "utover" : "innover"]]; },
  tegn: (h, o) => hesteskoleder(h, o.i * o.l / 6, o.b / 1000) + txt(376, 214, "I  strøm", { a: "end", f: "#b52c16" }) + txt(376, 234, "B  magnetfelt", { a: "end", f: "#1d4ba6" }) + txt(376, 254, "F  kraft", { a: "end", f: "#167a41" })
});
sim("fluks", {
  navn: "Magnetisk fluks gjennom en flate", b: 380, h: 256, bunn: "lab",
  styr: { b: ["Magnetfelt B", 0, 1, .1, "T"], a: ["Areal A", 20, 100, 10, "cm²"], v: ["Vinkel mellom feltet og normalen", 0, 90, 5, "°"] }, start: { b: .6, a: 60, v: 30 },
  verdi: o => ({ fluks: o.b * o.a / 10 * cos(rad(o.v)) }),
  les: o => [["Fluksen Φ = B · A · cos α", en(SIM.fluks.verdi(o).fluks, 2) + " mWb"]],
  tegn: (h, o) => {
    const q = Q3(190, 124, 1), R = 8.6 * Math.sqrt(o.a), al = rad(o.v), n = [cos(al), 0, sin(al)], u = [-sin(al), 0, cos(al)], disk = linjer(fra(48, i => { const f = i * PI / 24; return q(R * cos(f) * u[0], R * sin(f), R * cos(f) * u[2]); })) + "Z", steg = 27, bak = [], fram = [];
    for (let j = -3; j <= 3; j++) for (let m = -1; m <= 1; m++) { const y = j * steg, z = m * 39; if (!o.b) continue; const c = Math.abs(cos(al)) > .02 ? z / cos(al) : 1e9, inne = hyp(c, y) < R, x = -z * Math.tan(al), f = inne ? BLA : "#a9bde6", w = (inne ? 1.4 : 1) + o.b * 1.6, l = 150, a = q(-l, y, z), e = q(l, y, z), mid = q(inne ? x : l, y, z); bak.push([z, strek(`M${r1(a[0])} ${r1(a[1])}L${r1(mid[0])} ${r1(mid[1])}`, f, w) + (inne ? "" : spiss(e[0], e[1], 0, f, 9))]); if (inne) fram.push([z, strek(`M${r1(mid[0])} ${r1(mid[1])}L${r1(e[0])} ${r1(e[1])}`, f, w) + spiss(e[0], e[1], 0, f, 12)]); }
    const c0 = q(0, 0, 0), c1 = q(74 * n[0], 0, 74 * n[2]), c2 = q(78, 0, 0), va = gr(atan2(c1[1] - c0[1], c1[0] - c0[0]));
    return bak.sort((a, b) => a[0] - b[0]).map(p => p[1]).join("") + flate(disk, h.lin(["#ffe08a", "#f5b63c", "#d98f1c"]), "#7a4a08", 3.4, `fill-opacity=".86"`) + fram.sort((a, b) => a[0] - b[0]).map(p => p[1]).join("") + (o.v > 4 ? flate(`M${r1(c0[0])} ${r1(c0[1])}L${r1(c0[0] + 34)} ${r1(c0[1])}A34 34 0 0 1 ${r1(c0[0] + 34 * cos(rad(va)))} ${r1(c0[1] + 34 * sin(rad(va)))}Z`, "#fff", LIL, 2, `fill-opacity=".85"`) : "") + pil(...c0, ...c1, LIL, 4.4, { halo: "#fff" }) + ring(...c0, 4.4, LIL, "#fff", 1.4) + (o.b ? txt(362, 40, "B", { s: 19, k: "italic", f: "#1d4ba6", halo: "#fff" }) : "") + (o.v > 4 ? txt(...(va > 45 ? [c0[0] + 21 * cos(rad(va / 2)), c0[1] + 21 * sin(rad(va / 2)) + 5] : [c0[0] + 27, c0[1] - 8]), "α", { s: 17, k: "italic", f: "#5a2aa0", halo: "#fff" }) : "") + txt(...(p => [p[0] + 14, p[1] + 16])(c1), "normal", { s: 14, f: "#5a2aa0", halo: "#fff" });
  }
});
/* ---------- Stråling og kjernefysikk ---------- */
// Atomkjerne med z protoner og n nøytroner, pakket som kuler. Returnerer tegningen med sentrum i (x, y)
const kjerne = (h, x, y, z, n, r = 7, uro = 1) => { const N = z + n, gz = kulef(h, PR), gn = kulef(h, NO), R = r * 1.02 * Math.sqrt(N) * (N < 6 ? .8 : .86), p = fra(N, i => { const a = i * 2.39996 + 1, d = R * Math.sqrt((i + .5) / N); return [d * cos(a), d * sin(a) * .98]; }), t = fra(N, i => i < z), g = fra(N, i => ((i * 7919) % N)); const ut = p.map((q, i) => [q, (Math.floor((i + 1) * z / N) - Math.floor(i * z / N)) > 0]).sort((a, b) => hyp(...b[0]) - hyp(...a[0])); return flytt(x, y, ut.map(([[a, b], pr]) => ring(a, b, r, pr ? gz : gn, pr ? "#8a2412" : "#5f667c", Math.max(.7, r * .13)) + (pr && r >= 5 ? tegn(a, b, r * .42, 1, "#fff", Math.max(1.1, r * .26)) : "")).join("")); };
const kjerneR = (N, r = 7) => r * 1.02 * Math.sqrt(N) * (N < 6 ? .8 : .86) + r;
const boelgepil = (x1, y1, x2, y2, f, b = 2.6, amp = 6, bl = 13) => { const L = hyp(x2 - x1, y2 - y1), v = atan2(y2 - y1, x2 - x1), n = Math.round((L - 12) * 1.2), p = fra(n + 1, i => { const s = i / n * (L - 12), a = amp * sin(s / bl * 2 * PI) * Math.min(1, s / 8, (L - 12 - s) / 8 + .1); return [x1 + s * cos(v) - a * sin(v), y1 + s * sin(v) + a * cos(v)]; }); return strek(linjer(p.filter((_, i) => i % 2 === 0 || i === n)), f, b) + spiss(x2, y2, v, f, 13); };
bilde("radioaktiv", {
  navn: "Alfa-, beta- og gammastråling", b: 390, h: 280, bunn: "lab",
  deler: {
    alfa: ["alfa (α)", [96, 60], [96, 24], "En heliumkjerne: to protoner og to nøytroner. Stoppes av et papirark eller av huden."],
    beta: ["beta (β)", [96, 140], [96, 116], "Et raskt elektron fra kjernen. Stoppes av noen millimeter aluminium."],
    gamma: ["gamma (γ)", [96, 220], [96, 196], "Elektromagnetisk stråling med mye energi. Tykt bly gjør den mye svakere, men litt slipper gjennom."],
    papir: ["papir", [178, 226], [178, 270], "Stopper alfastråling."],
    aluminium: ["aluminium", [246, 232], [246, 270], "Stopper betastråling."],
    bly: ["bly", [326, 236], [326, 270], "Demper gammastråling. Jo tykkere bly, desto mindre slipper gjennom."]
  },
  tegn: h => {
    const r = [60, 140, 220], vegg = (x, b, f, sk = 10) => `<path d="M${x} 38L${x + sk} 28V240L${x} 250Z" fill="none"/><path d="M${x - b} 40L${x - b + sk} 30H${x + sk}L${x} 40Z" fill="${h.lys(f, .5)}" stroke="${h.mork(f, .5)}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x} 40L${x + sk} 30V236L${x} 248Z" fill="${h.mork(f, .25)}" stroke="${h.mork(f, .5)}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x - b} 40H${x}V248H${x - b}Z" fill="${h.lin([h.lys(f, .3), f, h.mork(f, .12)], 0)}" stroke="${h.mork(f, .5)}" stroke-width="1.6" stroke-linejoin="round"/>`;
    const treff = (x, y, f) => alle(5, i => { const a = rad(125 + i * 27); return strek(`M${r1(x + 7 * cos(a))} ${r1(y + 7 * sin(a))}L${r1(x + 14 * cos(a))} ${r1(y + 14 * sin(a))}`, f, 2.2); });
    return h.pynt(r.map(y => kjerne(h, 30, y, 9, 11, 5.4)).join("")) + h.d("alfa", strek("M66 60H168", "#e8482f", 2, `stroke-dasharray="3 6" opacity=".7"`) + kjerne(h, 126, 60, 2, 2, 7.5) + pil(142, 60, 166, 60, PR, 3.4)) + h.d("papir", vegg(178, 4, "#f3ead2")) + h.d("alfa", treff(171, 60, PR)) +
      h.d("beta", strek("M66 140H232", EL, 2, `stroke-dasharray="3 6" opacity=".7"`) + elektron(h, 130, 140, 7) + pil(141, 140, 166, 140, EL, 3.4) + elektron(h, 208, 140, 7)) + h.d("aluminium", vegg(250, 14, "#b9c6d8")) + h.d("beta", treff(233, 140, EL)) +
      h.d("gamma", boelgepil(58, 220, 166, 220, "#7a3fd0", 3, 7, 12) + strek(funk(190, 232, 40, x => 220 + 7 * sin((x - 58) / 12 * 2 * PI)), "#7a3fd0", 3) + strek(funk(262, 298, 36, x => 220 + 7 * sin((x - 58) / 12 * 2 * PI)), "#7a3fd0", 3)) + h.d("bly", vegg(340, 38, "#6a7086", 14)) + h.d("gamma", boelgepil(356, 220, 387, 220, "#7a3fd0", 1.6, 2.6, 9));
  }
});
const ISO = { c14: ["Karbon-14", 5730, "år"], i131: ["Jod-131", 8, "døgn"], cs137: ["Cesium-137", 30, "år"], tc99: ["Technetium-99m", 6, "timer"] };
sim("halvering", {
  navn: "Halveringstid", b: 390, h: 292, bunn: "lab",
  styr: { stoff: ["Stoff", Object.fromEntries(Object.entries(ISO).map(([k, v]) => [k, v[0]]))], n: ["Antall halveringstider", 0, 6, .25] }, start: { stoff: "i131", n: 1 },
  verdi: o => ({ andel: Math.pow(.5, o.n), tid: o.n * ISO[o.stoff][1], kjerner: Math.round(256 * Math.pow(.5, o.n)) }),
  les: o => { const v = SIM.halvering.verdi(o); return [["Tid som er gått", tall(Math.round(v.tid * 10) / 10) + " " + ISO[o.stoff][2]], ["Igjen av det radioaktive stoffet", en(v.andel * 100, v.andel < .1 ? 2 : 1) + " %"], ["Halveringstid", tall(ISO[o.stoff][1]) + " " + ISO[o.stoff][2]]]; },
  tegn: (h, o) => {
    const n = 256, igjen = SIM.halvering.verdi(o).kjerner, T12 = ISO[o.stoff][1], ga = h.rad(["#ffe08a", "#f5a623", "#b8650c"], { x: .35, y: .3, r: .8 }), rekke = (() => { const a = fra(n, i => i); let s = 77; for (let i = n - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = Math.floor(s / 2147483647 * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; })(), pl = new Array(n); rekke.forEach((p, i) => { pl[p] = i < igjen; });
    let lev = "", dod = ""; pl.forEach((l, i) => { const x = 23 + (i % 16) * 9.6, y = 62 + Math.floor(i / 16) * 9.6; if (l) lev += `M${r1(x - 4)} ${r1(y)}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`; else dod += `M${r1(x - 3)} ${r1(y)}a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`; });
    const x0 = 228, y0 = 232, b = 142, hh = 176, X = t => x0 + t / 6 * b, Y = a => y0 - a * hh;
    return boks(10, 48, 172, 172, 10, "#fff", "#cfd5ea", 1.4) + `<path d="${dod}" fill="#c9ccd9"/>` + `<path d="${lev}" fill="#f5a623" stroke="#8a4a08" stroke-width="1"/>` + txt(96, 34, igjen + " av 256 kjerner igjen", { s: 14 }) + ring(24, 240, 5, "#f5a623", "#8a4a08", 1.2) + txt(34, 245, "radioaktiv", { a: "start", s: 13 }) + ring(114, 240, 4, "#c9ccd9") + txt(123, 245, "omdannet", { a: "start", s: 13 }) +
      boks(192, 22, 190, 258, 10, "#fff", "#cfd5ea", 1.4) + [.25, .5, .75, 1].map(a => strek(`M${x0} ${r1(Y(a))}H${x0 + b}`, "#e3e7f3", 1.2) + txt(x0 - 4, Y(a) + 5, tall(a * 100), { a: "end", s: 13, v: 600 })).join("") + alle(6, i => strek(`M${r1(X(i + 1))} ${y0}V${Y(1)}`, "#eef0f8", 1.2) + txt(X(i + 1), y0 + 16, tall(i + 1), { s: 13, v: 600 })) + flate(funk(X(0), X(o.n), 40, x => Y(Math.pow(.5, (x - x0) / b * 6))) + `L${r1(X(o.n))} ${y0}H${x0}Z`, "#f5a623", "", 0, `opacity=".22"`) + strek(funk(X(0), X(6), 60, x => Y(Math.pow(.5, (x - x0) / b * 6))), "#d9780c", 3) + pil(x0, y0, x0 + b + 9, y0, INK, 1.8) + pil(x0, y0, x0, 42, INK, 1.8) + txt(x0 + 8, 40, "% igjen", { a: "start", s: 13 }) + txt(x0 + b / 2, y0 + 36, "halveringstider", { s: 13 }) +
      strek(`M${r1(X(o.n))} ${y0}V${r1(Y(Math.pow(.5, o.n)))}H${x0}`, "#7a3fd0", 1.6, `stroke-dasharray="4 4"`) + ring(X(o.n), Y(Math.pow(.5, o.n)), 6, "#fff", LIL, 3);
  }
});
bilde("fisjon", {
  navn: "Fisjon: en tung kjerne deler seg", b: 390, h: 280, bunn: "natt",
  deler: {
    noytron: ["nøytron", [32, 140], [32, 178], "Treffer urankjernen og gjør den ustabil."],
    uran: ["uran-235", [114, 178], [114, 214], "En tung kjerne med 92 protoner og 143 nøytroner."],
    kr: ["krypton-92", [258, 84], [258, 28], "En av de to kjernene uranet kan deles i. Den er radioaktiv."],
    ba: ["barium-141", [250, 198], [250, 258], "Den andre kjernen. Den er også radioaktiv."],
    nye: ["nye nøytroner", [320, 112], [384, 66, "end"], "Kan treffe nye urankjerner. Da får vi en kjedereaksjon."],
    energi: ["energi", [188, 112], [178, 66], "Litt av massen blir til energi: ca. 200 MeV for hver kjerne."]
  },
  tegn: h => {
    const n = (x, y, r = 7) => kule(h, x, y, r, NO), stj = linjer(fra(20, i => { const a = i * PI / 10, r = i % 2 ? 22 : 40; return [186 + r * cos(a), 140 + r * sin(a)]; })) + "Z";
    return h.d("energi", ring(186, 140, 62, h.rad([["#ffe89a", 0, .75], ["#ff9d2e", .5, .3], ["#ff9d2e", 1, 0]], { x: .5, y: .5, r: .5 })) + `<g${h.anim ? ` class="b-puls" style="--v:2.4s"` : ""}>${flate(stj, "#ffd23f", "#e8710a", 2)}</g>`) + h.d("noytron", pil(42, 140, 70, 140, "#cfd2f5", 3) + n(30, 140, 8)) + h.d("uran", kjerne(h, 114, 140, 24, 37, 5.2)) + h.d("kr", pil(214, 122, 230, 108, "#cfd2f5", 3.4) + kjerne(h, 262, 88, 10, 15, 5.2)) + h.d("ba", pil(210, 158, 222, 170, "#cfd2f5", 3.4) + kjerne(h, 254, 194, 14, 21, 5.2)) + h.d("nye", [[330, 140, 0], [318, 116, -.42], [318, 164, .42]].map(([x, y, v]) => pil(x + 12 * cos(v), y + 12 * sin(v), x + 38 * cos(v), y + 38 * sin(v), "#cfd2f5", 3) + n(x, y, 7.5)).join(""));
  }
});
bilde("kjedereaksjon", {
  navn: "Kjedereaksjon", b: 390, h: 300, bunn: "natt",
  deler: {
    start: ["nøytron", [22, 150], [30, 190], "Ett nøytron starter det hele."],
    uran: ["urankjerne", [74, 150], [84, 96], "Deler seg når den blir truffet."],
    nye: ["nye nøytroner", [153, 197], [104, 246], "To eller tre nøytroner blir til overs ved hver deling."],
    flere: ["flere og flere", [290, 258], [290, 291], "I et kraftverk bremses reaksjonen med kontrollstaver, så den går jevnt."]
  },
  tegn: h => {
    const U = kulef(h, "#f08c1a"), G = kulef(h, NO), node = (x, y, r) => ring(x, y, r * 1.8, h.rad([["#ffd23f", 0, .5], ["#ff9d2e", 1, 0]], { x: .5, y: .5, r: .5 })) + ring(x, y, r, U, "#7a3a08", 1.6) + strek(`M${r1(x - r * .2)} ${r1(y - r)}Q${r1(x + r * .3)} ${r1(y - r * .4)} ${r1(x - r * .2)} ${y}T${r1(x - r * .1)} ${r1(y + r)}`, "#fff3b8", 2.4), nn = (x, y) => ring(x, y, 5, G, "#5f667c", 1), L1 = [82, 218].map(y => [186, y]), L2 = L1.flatMap(([, y]) => [y - 36, y + 36]).map(y => [290, y]), fra2 = (a, b, r, R) => { const v = atan2(b[1] - a[1], b[0] - a[0]), d = hyp(b[0] - a[0], b[1] - a[1]), x = a[0] + (d - R - 20) * cos(v), y = a[1] + (d - R - 20) * sin(v); return strek(`M${r1(a[0] + (r + 4) * cos(v))} ${r1(a[1] + (r + 4) * sin(v))}L${r1(x)} ${r1(y)}`, "#cfd2f5", 1.6, `stroke-dasharray="4 5" opacity=".7"`) + pil(x, y, x + 17 * cos(v), y + 17 * sin(v), "#cfd2f5", 2.2) + nn(x, y); };
    const R0 = [80, 150], ut = (a, v, l, r) => { const x = a[0] + l * cos(v), y = a[1] + l * sin(v); return pil(x, y, x + 17 * cos(v), y + 17 * sin(v), "#cfd2f5", 2.2) + nn(x, y); };
    return h.d("start", pil(26, 150, 52, 150, "#cfd2f5", 2.6) + nn(22, 150)) + h.d("nye", L1.map(b => fra2(R0, b, 22, 19)).join("") + ut(R0, 0, 46)) + h.d("flere", L1.flatMap(([x, y], i) => [L2[2 * i], L2[2 * i + 1]].map(b => fra2([x, y], b, 19, 15))).join("") + L1.map(a => ut(a, 0, 40)).join("") + L2.map(a => [-.6, 0, .6].map(v => ut(a, v, 32)).join("")).join("") + L2.map(a => node(...a, 15)).join("")) + h.d("nye", L1.map(a => node(...a, 19)).join("")) + h.d("uran", node(...R0, 22));
  }
});
bilde("fusjon", {
  navn: "Fusjon: lette kjerner smelter sammen", b: 390, h: 268, bunn: "natt",
  deler: {
    d: ["deuterium", [62, 78], [62, 28], "Hydrogen med ett proton og ett nøytron."],
    t: ["tritium", [62, 194], [62, 244], "Hydrogen med ett proton og to nøytroner."],
    energi: ["energi", [190, 110], [190, 40], "Heliumkjernen og nøytronet veier litt mindre enn kjernene vi startet med. Resten er blitt til energi: 17,6 MeV."],
    he: ["helium-4", [312, 82], [312, 28], "To protoner og to nøytroner. Det er dette sola lager av hydrogen."],
    n: ["nøytron", [316, 194], [316, 244], "Tar med seg det meste av energien."]
  },
  tegn: h => { const stj = linjer(fra(24, i => { const a = i * PI / 12, r = i % 2 ? 26 : 46; return [190 + r * cos(a), 136 + r * sin(a)]; })) + "Z"; return h.d("energi", ring(190, 136, 82, h.rad([["#fff3b8", 0, .9], ["#ffb52e", .45, .45], ["#ff7a1a", 1, 0]], { x: .5, y: .5, r: .5 })) + `<g${h.anim ? ` class="b-puls" style="--v:2.2s"` : ""}>${flate(stj, "#fff0a8", "#f5a623", 2)}</g>`) + h.d("d", kjerne(h, 62, 78, 1, 1, 14) + pil(94, 92, 134, 111, "#cfd2f5", 4)) + h.d("t", kjerne(h, 62, 194, 1, 2, 14) + pil(94, 180, 134, 161, "#cfd2f5", 4)) + h.d("he", pil(242, 112, 276, 98, "#cfd2f5", 4) + kjerne(h, 312, 82, 2, 2, 14)) + h.d("n", pil(242, 160, 294, 184, "#cfd2f5", 4) + kule(h, 316, 194, 14, NO)); }
});
const STABILE = "1:1,2;2:3,4;3:6,7;4:9;5:10,11;6:12,13;7:14,15;8:16-18;9:19;10:20-22;11:23;12:24-26;13:27;14:28-30;15:31;16:32-34,36;17:35,37;18:36,38,40;19:39,41;20:40,42-44,46;21:45;22:46-50;23:51;24:50,52-54;25:55;26:54,56-58;27:59;28:58,60-62,64;29:63,65;30:64,66-68,70;31:69,71;32:70,72-74;33:75;34:74,76-78,80;35:79,81;36:80,82-84,86;37:85;38:84,86-88;39:89;40:90-92,94;41:93;42:92,94-98;44:96,98-102,104;45:103;46:102,104-106,108,110;47:107,109;48:106,108,110-112,114;49:113;50:112,114-120,122,124;51:121,123;52:120,122-126;53:127;54:126,128-132,134;55:133;56:132,134-138;57:139;58:136,138,140,142;59:141;60:142,143,145,146,148;62:144,149,150,152,154;63:153;64:154-158,160;65:159;66:156,158,160-164;67:165;68:162,164,166-168,170;69:169;70:168,170-174,176;71:175;72:176-180;73:181;74:182-184,186;75:185;76:184,187-190,192;77:191,193;78:192,194-196,198;79:197;80:196,198-202,204;81:203,205;82:204,206-208";
bilde("kjernekart", {
  navn: "Kjernekart: hvilke kjerner er stabile?", b: 390, h: 306, bunn: "lab",
  deler: {
    stabil: ["stabile kjerner", [196, 154], [108, 62], "De svarte rutene. Lette kjerner har omtrent like mange nøytroner som protoner, tunge har flere nøytroner."],
    pluss: ["for mange\nprotoner", [164, 158], [94, 98], "Her blir et proton til et nøytron. Kjernen sender ut et positron (β⁺) eller fanger et elektron."],
    minus: ["for mange nøytroner", [252, 152], [312, 214], "Her blir et nøytron til et proton, og kjernen sender ut et elektron (β⁻)."],
    alfa: ["for tunge kjerner", [310, 74], [322, 24], "De tyngste kjernene sender ofte ut en alfapartikkel."],
    linje: ["like mange av hver", [226, 80], [186, 28], "Linja viser kjerner med like mange protoner som nøytroner."]
  },
  tegn: h => {
    const x0 = 46, y0 = 262, k = 2.02, X = n => x0 + n * k, Y = z => y0 - z * k, P = l => linjer(l.map(([n, z]) => [X(n), Y(z)])) + "Z", akse = [[2, 2], [10, 9], [20, 18], [31, 27], [42, 35], [56, 45], [70, 52], [82, 60], [98, 69], [112, 76], [124, 82]];
    let s = ""; STABILE.split(";").forEach(d => { const [z, l] = d.split(":"); l.split(",").forEach(m => { const [a, b = a] = m.split("-").map(Number); s += `M${r1(X(a - z - .5))} ${r1(Y(+z))}h${r1((b - a + 1) * k)}`; }); });
    return h.pynt(boks(x0, 40, 336, 222, 0, "#fff") + alle(3, i => strek(`M${X(50 * (i + 1))} ${y0}V40`, "#eceff7", 1.2) + txt(X(50 * (i + 1)), y0 + 17, 50 * (i + 1), { s: 13, v: 600 })) + alle(2, i => strek(`M${x0} ${Y(50 * (i + 1))}H382`, "#eceff7", 1.2) + txt(x0 - 6, Y(50 * (i + 1)) + 5, 50 * (i + 1), { s: 13, v: 600, a: "end" }))) +
      h.d("pluss", flate(P([[0, 1], [3, 7], [8, 14], [18, 24], [28, 33], [38, 44], [48, 52], [60, 62], [76, 73], [90, 82], [100, 88], [124, 84], ...akse.slice().reverse()]), "#ff9c86", "#c2412b", 1.2)) + h.d("minus", flate(P([...akse, [130, 84], [138, 84], [134, 79], [122, 70], [108, 60], [94, 52], [82, 45], [62, 34], [50, 26], [34, 18], [24, 11], [16, 8], [8, 3], [5, 2]]), "#8dbbff", "#2a5cb8", 1.2)) + h.d("alfa", flate(P([[90, 82], [104, 92], [120, 100], [146, 109], [158, 108], [156, 98], [148, 90], [138, 84], [124, 82]]), "#ffd968", "#b07a08", 1.2)) + h.d("stabil", strek(s, "#16132a", k, "").replace(/stroke-linecap="round"/, `stroke-linecap="butt"`)) + h.d("linje", strek(`M${x0} ${y0}L${X(106)} ${Y(106)}`, "#7a3fd0", 2, `stroke-dasharray="6 5"`)) +
      h.pynt(pil(x0, y0, 386, y0, INK, 2) + pil(x0, y0, x0, 34, INK, 2) + txt(214, 298, "nøytroner (N)", { s: 14 }) + `<text transform="translate(15 150) rotate(-90)" font-size="14" font-weight="700" text-anchor="middle" fill="${INK}">protoner (Z)</text>`);
  }
});
bilde("ionisering", {
  navn: "Ioniserende stråling", b: 390, h: 262, bunn: "natt",
  deler: {
    straale: ["stråling med\nmye energi", [48, 170], [58, 220], "For eksempel røntgen, gamma, alfa eller beta."],
    atom: ["atomet", [206, 72], [206, 28], "Hadde like mange elektroner som protoner."],
    ut: ["elektronet\nslås løs", [312, 78], [332, 26], "Strålingen gir elektronet nok energi til å rive seg løs."],
    ion: ["blir et ion", [138, 72], [74, 34], "Atomet mangler et elektron og er blitt positivt ladd. Skjer det i cellene våre, kan DNA bli skadet."]
  },
  tegn: h => { const cx = 200, cy = 134; return h.d("atom", ring(cx, cy, 34, "none", "#8f8ad0", 1.8) + ring(cx, cy, 66, "none", "#8f8ad0", 1.8) + kjerne(h, cx, cy, 5, 6, 5) + [[34, 200], [34, 20], [66, 100], [66, 172]].map(([r, g]) => elektron(h, cx + r * cos(rad(g)), cy + r * sin(rad(g)), 7)).join("")) + h.d("ion", ring(cx + 66 * cos(rad(-26)), cy + 66 * sin(rad(-26)), 8, "#1c1840", "#ffb866", 2, `stroke-dasharray="3 3"`)) + h.d("straale", boelgepil(18, 186, 246, 108, "#ffd23f", 3.4, 7, 14)) + h.d("ut", pil(268, 98, 330, 68, "#8dbbff", 3) + elektron(h, 300, 82.5, 9)) + h.d("ion", ring(cx - 62, cy - 62, 11, "#e8482f", "#ffd9d2", 1.6) + tegn(cx - 62, cy - 62, 5.4, 1, "#fff", 2.8)); }
});
bilde("rontgen", {
  navn: "Røntgenbilde", b: 390, h: 300, bunn: "natt",
  deler: {
    ror: ["røntgenrør", [84, 32], [92, 16, "start"], "Et glassrør uten luft."],
    elektroner: ["elektroner", [100, 62], [16, 104, "start"], "Får stor fart av høy spenning og smeller inn i metallet."],
    metall: ["metallplate", [152, 64], [190, 40, "start"], "Når elektronene bremses brått her, blir det røntgenstråling."],
    straaler: ["røntgen-\nstråler", [150, 142], [193, 118], "Går lett gjennom hud og muskler, men stoppes mer av knokler."],
    plate: ["detektor", [64, 262], [24, 288, "start"], "Måler hvor mye stråling som slipper gjennom."],
    bildet: ["bildet", [302, 170], [302, 288], "Knoklene stopper mest stråling og blir lyse. Det som er gjennomsiktig, blir mørkt."]
  },
  tegn: h => {
    const F4 = [["M14 -23C-10 -27 -34 -30 -60 -30", 16.5], ["M10 -7C-18 -9 -44 -10 -72 -10", 17], ["M12 9C-14 10 -38 11 -66 11", 16.5], ["M18 23C-4 26 -24 28 -46 29", 14.5], ["M50 -12C42 -30 34 -42 31 -60C30 -70 30 -78 31 -86", 18]], pal = "M2 -30C20 -34 48 -30 62 -22C74 -16 80 -18 92 -18L92 20C80 20 70 24 58 29C40 35 16 34 4 28Z", kno = (d, b) => strek(d, "#f1f6ff", b) + d.split("M").slice(1).map(q => { const t = q.match(/-?[\d.]+/g).map(Number), n = t.length; return ring(t[0], t[1], b * .72, "#f1f6ff") + ring(t[n - 2], t[n - 1], b * .72, "#f1f6ff"); }).join("");
    const myk = `<g opacity=".9">${strek(pal + F4.map(f => f[0]).join(""), "#5d6f96", 1) + F4.map(([d, b]) => strek(d, "#5d6f96", b + 2)).join("")}<path d="${pal}" fill="#5d6f96" stroke="#5d6f96" stroke-width="3"/></g>`, bein = kno("M-58 -30L-45 -30M-39 -29.500L-22 -28M-14 -27L12 -24M-70 -10L-56 -10M-49 -10L-30 -9.500M-22 -9L10 -7M-64 11L-51 11M-44 11L-26 10.500M-18 10L10 9M-44 29L-34 28.500M-28 28L-13 27M-6 26L16 22M31 -84L31 -70M32 -62L38 -43", 4.2) + kno("M24 -21L48 -12M20 -6L47 -4M20 8L47 5M25 20L49 12M40 -35L52 -18M72 -6L100 -7M72 8L100 9", 5) + [[56, -9, 6], [56, 3, 6.500], [57, 13, 5], [65, -4, 6], [65, 7, 6]].map(([a, b, r]) => ring(a, b, r, "#f1f6ff", "#8fa3c4", 1)).join("");
    const strål = [-2, -1, 0, 1, 2].map(i => boelgepil(142 + i * 3, 90, 112 + i * 27, 196, "#ffd23f", 2, 3.4, 9)).join("");
    return h.d("ror", `<path d="M34 32H172Q190 32 190 50V74Q190 92 172 92H34Q22 92 22 80V44Q22 32 34 32Z" fill="#bfe6ff" fill-opacity=".2" stroke="#d6efff" stroke-width="2.4"/><path d="M36 40H168" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>`) + h.d("elektroner", `<path d="M10 52H40V74H10Z" fill="${h.lin(["#c3cbdc", "#5b6683"])}" stroke="#171b30" stroke-width="1.6"/>` + strek("M40 57h6q5 0 5 3t-4 3t4 3t-5 3h-6", "#ff9d2e", 2.4) + alle(4, i => elektron(h, 66 + i * 21, 63 + (i % 2 ? 3 : -3), 5.5)) + pil(60, 78, 130, 78, "#8dbbff", 2.6)) + h.d("metall", `<path d="M146 48L158 48L158 80L134 80Z" fill="${h.lin(["#ffb866", "#c56a1c", "#6e3410"], 60)}" stroke="#3a1a08" stroke-width="1.8" stroke-linejoin="round"/><path d="M158 56H202V72H158Z" fill="${h.lin(["#c3cbdc", "#5b6683"])}" stroke="#171b30" stroke-width="1.6"/>`) +
      h.d("plate", `<path d="M24 236H196L212 262H8Z" fill="${h.lin(["#d3d9e6", "#8e98b0"])}" stroke="#2b3150" stroke-width="2" stroke-linejoin="round"/><path d="M8 262H212V272H8Z" fill="#525c76" stroke="#2b3150" stroke-width="2" stroke-linejoin="round"/><path d="M36 241H184L195 257H25Z" fill="#1b2140"/>`) + h.d("straaler", strål) + h.pynt(`<g transform="translate(92 232) scale(1 .52)">${flathand(h, 0, 0, .84, "#b77950")}</g>`) + h.d("bildet", boks(224, 62, 156, 200, 8, h.lin(["#0b0f22", "#161d3a"]), "#8fa3c4", 2.6) + flytt(298, 142, `<g transform="rotate(90) scale(.86)">${myk + bein}</g>`));
  }
});
const METALL = { cs: ["Cesium", 1.95], na: ["Natrium", 2.36], zn: ["Sink", 3.63], cu: ["Kobber", 4.53] };
sim("fotoelektrisk", {
  navn: "Fotoelektrisk effekt", b: 390, h: 280, bunn: "natt",
  styr: { m: ["Metall", Object.fromEntries(Object.entries(METALL).map(([k, v]) => [k, v[0]]))], l: ["Bølgelengden til lyset", 200, 700, 10, "nm"], n: ["Lysstyrke", 1, 5, 1] }, start: { m: "na", l: 400, n: 3 }, tid: () => Infinity,
  verdi: o => { const E = 1239.84 / o.l, W = METALL[o.m][1]; return { foton: E, arbeid: W, kinetisk: Math.max(0, E - W), grense: 1239.84 / W, slipper: E > W }; },
  les: o => { const v = SIM.fotoelektrisk.verdi(o); return [["Energien til hvert foton", en(v.foton, 2) + " eV"], ["For å rive løs et elektron", en(v.arbeid, 2) + " eV"], ["Elektronene", v.slipper ? "får " + en(v.kinetisk, 2) + " eV" : "blir sittende"]]; },
  tegn: (h, o, t) => {
    const v = SIM.fotoelektrisk.verdi(o), f = nmFarge(o.l) ? h.lys(nmFarge(o.l), .22) : (o.l < 380 ? "#c9a6ff" : "#ff5a5a"), px = 40, py = 210, pb = 196, W = METALL[o.m][0], mf = { cs: "#e2c56a", na: "#d3d9e6", zn: "#a9b6c9", cu: "#d9813a" }[o.m], d = [.62, .785];   // lyset kommer skrått ned fra høyre
    const nf = o.n * 2, foton = alle(nf, i => { const T = 1.5, u = ((t / T + i / nf + (i % 2) * .11) % 1), tx = px + 26 + ((i * 53) % 144), s = (1 - u) * 230, x = tx + s * .62, y = py - s * .785; if (y < 0) return ""; const bl = klem(o.l / 700 * 15, 5, 15), a = atan2(.785, -.62), p = fra(25, j => { const q = -22 + j * 44 / 24, am = 6 * sin(q / bl * 2 * PI) * Math.exp(-q * q / 180); return [x + q * cos(a) - am * sin(a), y + q * sin(a) + am * cos(a)]; }); return u > .955 ? "" : strek(linjer(p.filter(q => q[1] < py)), f, 2.6); });
    const fart = v.slipper ? Math.sqrt(v.kinetisk) : 0, el = v.slipper ? alle(nf, i => { const T = 1.5, u = ((t / T + i / nf + (i % 2) * .11) % 1), tx = px + 26 + ((i * 53) % 144), r = (26 + 74 * fart) * u * T * .9, a = rad(-128 + ((i * 47) % 60)), x = tx + r * cos(a), y = py - 6 + r * sin(a); return x < 8 || y < 10 || x > 262 ? "" : (r > 14 ? pil(x, y, x + (8 + 15 * fart) * cos(a), y + (8 + 15 * fart) * sin(a), "#8dbbff", 2) : "") + elektron(h, x, y, 6); }) : "";
    const X = 306, y0 = 236, k = 31, bar = (x, a, b, fa, kant) => boks(x, y0 - b * k, 24, (b - a) * k, 2, fa, kant, 1.4), E = Math.min(v.foton, 6.2);
    return `<path d="M${px} ${py}H${px + pb}L${px + pb + 14} ${py - 12}H${px + 14}Z" fill="${h.lys(mf, .4)}" stroke="${h.mork(mf, .6)}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${px} ${py}H${px + pb}V${py + 34}H${px}Z" fill="${h.lin([mf, h.mork(mf, .4)])}" stroke="${h.mork(mf, .6)}" stroke-width="1.8"/>` + alle(9, i => elektron(h, px + 14 + i * 21, py + 11 + (i % 2) * 11, 5)) + foton + el + txt(px + pb / 2, py + 54, W, { f: "#fff", s: 15 }) +
      boks(276, 22, 106, 246, 8, "#ffffff", "#8f8ad0", 1.4) + strek(`M288 ${y0}H372`, INK, 1.8) + bar(290, 0, E, f === "#ff5a5a" ? f : f, "#1d1a2f") + (v.slipper ? bar(338, 0, v.arbeid, "#a9b0c4", "#1d1a2f") + bar(338, v.arbeid, E, "#8dbbff", "#1d1a2f") : bar(338, 0, v.arbeid, "#a9b0c4", "#1d1a2f")) + strek(`M286 ${r1(y0 - v.arbeid * k)}H374`, ROD, 2, `stroke-dasharray="5 4"`) + txt(302, y0 + 17, "hf", { s: 14, k: "italic" }) + txt(350, y0 + 17, "W", { s: 14, k: "italic" }) + (v.slipper && (E - v.arbeid) * k > 12 ? sym(350, y0 - (v.arbeid + E) / 2 * k + 5, "E", "k", { s: 14 }) : "") + txt(329, 40, "energi", { s: 13 });
  }
});
bilde("foton", {
  navn: "Fotoner: små pakker med energi", b: 390, h: 296, bunn: "natt",
  deler: {
    rod: ["rødt lys", [110, 54], [22, 24, "start"], "Lang bølgelengde og lav frekvens: lite energi i hvert foton."],
    gronn: ["grønt lys", [110, 120], [22, 90, "start"], "Frekvensen er høyere, så hvert foton har mer energi."],
    fiolett: ["fiolett lys", [110, 186], [22, 156, "start"], "Mest energi av fargene vi kan se."],
    uv: ["ultrafiolett", [110, 252], [22, 222, "start"], "Så mye energi at det kan skade huden. Derfor bruker vi solkrem."],
    energi: ["energien E = hf", [244, 46], [292, 24], "h er Plancks konstant. Dobbelt så høy frekvens gir dobbelt så mye energi."]
  },
  tegn: h => [["rod", 54, 700, "#ff5a4a"], ["gronn", 120, 530, "#4ade5c"], ["fiolett", 186, 410, "#a06bff"], ["uv", 252, 250, "#d9c9ff"]].map(([k, y, l, f], i) => { const bl = l / 700 * 26, p = fra(101, j => { const q = -62 + j * 1.24; return [120 + q, y - 20 * sin(q / bl * 2 * PI) * Math.exp(-q * q / 900)]; }), E = 1239.84 / l; return h.d(k, ring(120, y, 56, h.rad([[f, 0, .28], [f, 1, 0]], { x: .5, y: .5, r: .5 })) + strek(linjer(p), f, 3) + pil(184, y, 208, y, f, 3)) + h.d("energi", boks(224, y - 11, E * 23, 22, 4, h.lin([h.lys(f, .3), h.mork(f, .2)]), "#0d1020", 1.6) + txt(230 + E * 23, y + 5, en(E) + " eV", { a: "start", f: "#fff", s: 14 }).replace(/x="([\d.]+)"/, (m, x) => `x="${Math.min(+x, 344)}"`)); }).join("")
});
/* ---------- Moderne fysikk ---------- */
const EN = n => -13.6057 / n ** 2;
const SERIE = { 1: "Lyman, ultrafiolett", 2: "Balmer, synlig lys", 3: "Paschen, infrarødt", 4: "Brackett, infrarødt", 5: "Pfund, infrarødt" };
sim("bohr", {
  navn: "Energinivåene i hydrogen", b: 390, h: 300, bunn: "natt",
  styr: { fra: ["Elektronet starter i nivå", 1, 6, 1], til: ["og hopper til nivå", 1, 6, 1] }, start: { fra: 3, til: 2 }, tid: () => 4,
  verdi: o => { const E = Math.abs(EN(o.fra) - EN(o.til)); return { energi: E, bolgelengde: E ? 1239.84 / E : 0, frekvens: E / 4.13567e-15 }; },
  les: o => { const v = SIM.bohr.verdi(o); return v.energi ? [[o.fra > o.til ? "Sender ut et foton med" : "Må få et foton med", en(v.energi, 2) + " eV"], ["Bølgelengde", tall(Math.round(v.bolgelengde)) + " nm"], ["Lyset er", fargenavn(v.bolgelengde)]] : [["Elektronet", "blir i nivå " + o.fra]]; },
  tegn: (h, o, t) => {
    const v = SIM.bohr.verdi(o), R = n => 15 + n * 17, cx = 122, cy = 150, ned = o.fra > o.til, f = v.energi ? (nmFarge(v.bolgelengde) ? h.lys(nmFarge(v.bolgelengde), .15) : v.bolgelengde < 380 ? "#d9c9ff" : "#ff9a8a") : "", tj = ned ? 1.2 : 2, naa = t < tj ? o.fra : o.til, glid = klem((t - tj) / .35, 0, 1), r = R(o.fra) + (R(o.til) - R(o.fra)) * (glid < 1 && t >= tj ? glid : t >= tj ? 1 : 0), a = -2.2 + t * .7, ex = cx + r * cos(a), ey = cy + r * sin(a);
    const aj = -2.2 + tj * .7, bl = v.energi ? klem(v.bolgelengde / 700 * 15, 6, 22) : 10, pakke = (x, y, w) => { const p = fra(41, i => { const q = -28 + i * 1.4; return [x + q * cos(w) - 8 * sin(q / bl * 2 * PI) * Math.exp(-q * q / 260) * sin(w), y + q * sin(w) + 8 * sin(q / bl * 2 * PI) * Math.exp(-q * q / 260) * cos(w)]; }); return strek(linjer(p), f, 3) + spiss(x + 34 * cos(w), y + 34 * sin(w), w, f, 12); };
    let fo = ""; if (v.energi) { if (ned && t >= tj) { const s = R(o.til) + 20 + (t - tj) * 70, w = -2.36; fo = pakke(cx + s * cos(w) * 1, cy + s * sin(w), w); } if (!ned && t < tj) { const s = (tj - t) * 70, px = cx + R(o.fra) * cos(aj), py = cy + R(o.fra) * sin(aj); fo = pakke(px + (s + 16) * cos(aj), py + (s + 16) * sin(aj), aj + PI); } }
    const X0 = 262, X1 = 338, Y = e => 40 + (-e) / 13.6057 * 232, Yn = n => Y(EN(n)) - (n > 3 ? 0 : 0), yn = { 1: Yn(1), 2: Yn(2), 3: Yn(3), 4: Yn(4), 5: Yn(5) - 1, 6: Yn(6) - 3 };
    const ly = { 1: 0, 2: 0, 3: 5, 4: 0, 5: 0, 6: 0 }, m = X0 + 26 + 34 * .5, yt = t < tj ? yn[o.fra] : t > tj + .35 ? yn[o.til] : yn[o.fra] + (yn[o.til] - yn[o.fra]) * glid;
    return `<g>${alle(6, i => ring(cx, cy, R(i + 1), "none", i + 1 === naa ? "#ffd98a" : "#5f5aa8", i + 1 === naa ? 2.4 : 1.4))}</g>` + ring(cx, cy, 20, h.rad([["#ff9c86", 0, .5], ["#ff9c86", 1, 0]], { x: .5, y: .5, r: .5 })) + proton(h, cx, cy, 9) + alle(6, i => txt(cx, cy + R(i + 1) + 4.5, i + 1, { s: 13, f: i + 1 === naa ? "#ffd98a" : "#cfd2f5", halo: "#211d4f" })) + fo + elektron(h, ex, ey, 8) +
      strek(`M${X0 - 12} 280V30`, "#cfd2f5", 1.6) + spiss(X0 - 12, 24, -PI / 2, "#cfd2f5", 11) + txt(X0 - 4, 22, "E (eV)", { a: "start", f: "#cfd2f5", s: 13 }) + alle(6, i => { const n = i + 1; return strek(`M${X0} ${r1(yn[n])}H${X1}`, n === naa ? "#ffd98a" : "#cfd2f5", n === naa ? 3 : 1.8); }) + [1, 2, 3].map(n => txt(X0 + 2, yn[n] + (n === 3 ? 15 : 17), "n = " + n, { a: "start", f: "#fff", s: 13 }) + txt(384, yn[n] + 5 + (n === 3 ? 5 : 0), en(EN(n), 1).replace("-", "−"), { a: "end", f: "#fff", s: 13 })).join("") + txt(384, 45, "4, 5, 6", { a: "end", f: "#cfd2f5", s: 13 }) +
      (v.energi ? pil(m + 26, yn[o.fra], m + 26, yn[o.til], f, 3.4) : "") + elektron(h, m + 6, yt, 6);
  }
});
const rakett = (h, x, y, s, k = 1, flamme = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r1(s * k * 100) / 100} ${s})">${flamme ? `<path d="M-52 -9Q-84 -6 -96 0Q-84 6 -52 9Z" fill="${h.lin(["#ffe89a", "#ff8a1a"], 0)}"/>` : ""}<path d="M-46 -12L-62 -28H-40L-22 -15ZM-46 12L-62 28H-40L-22 15Z" fill="${h.lin(["#ff8d7d", "#c93d2b"])}" stroke="#7a1d0f" stroke-width="1.8" stroke-linejoin="round"/><path d="M-54 -13Q-50 -16 -40 -17H16Q48 -14 64 0Q48 14 16 17H-40Q-50 16 -54 13Z" fill="${h.lin(["#ffffff", "#d3d9e6", "#8e98b0"])}" stroke="#3a425e" stroke-width="2" stroke-linejoin="round"/><path d="M34 -14.500Q52 -10 64 0Q52 10 34 14.500Q40 0 34 -14.500Z" fill="${h.lin(["#ff8d7d", "#c93d2b"])}" stroke="#7a1d0f" stroke-width="1.6" stroke-linejoin="round"/>${[-28, -6, 16].map(q => ring(q, -2, 6.4, h.rad(["#d9f1ff", "#5aa9dd"]), "#3a425e", 1.8)).join("")}</g>`;
const gamma = b => 1 / Math.sqrt(1 - b * b);
sim("tidsutvidelse", {
  navn: "Lysklokka: tiden går langsommere i fart", b: 390, h: 316, bunn: "natt",
  styr: { v: ["Farten til romskipet", 0, .95, .05, "av lysfarten"] }, start: { v: .6 }, tid: () => Infinity,
  verdi: o => ({ gamma: gamma(o.v), jord: 10 * gamma(o.v) }),
  les: o => [["Gammafaktoren γ", en(gamma(o.v), 2)], ["10 år i romskipet er på jorda", en(10 * gamma(o.v)) + " år"]],
  tegn: (h, o, t) => {
    // Lyset går like fort i begge klokkene (c punkter per sekund). I romskipet blir veien lengre, så klokka tikker sjeldnere sett fra jorda.
    const H = 78, c = 78, T = 2 * H / c, g = gamma(o.v), n1 = Math.floor(t / T), n2 = Math.floor(t / (T * g)), zig = u => { const q = ((u % 2) + 2) % 2; return q < 1 ? q : 2 - q; }, W = 330, speil = (x, y, b, opp) => `<path d="M${r1(x - b)} ${y}h${2 * b}v${opp ? -7 : 7}h${-2 * b}Z" fill="${h.lin(["#d6efff", "#7fb4d6", "#3f6f92"])}" stroke="#12203a" stroke-width="1.5"/>`;
    const y1 = 42, x1 = 60, yb = y1 + H, p1 = yb - H * zig(t / T * 2), y2 = 178, yc = y2 + H, u2 = t / (T * g) * 2, px = 150 - 0, vx = o.v * c, x2 = 60 + ((vx * t) % 250), p2 = yc - H * zig(u2);
    const spor = (() => { const dt = T * g / 2, p = [[x2, p2]]; let tt = t; for (let i = 0; i < 12; i++) { const forr = Math.floor((tt - 1e-6) / dt) * dt; if (forr < 0 || tt <= 1e-6) break; const x = x2 - vx * (t - forr); p.push([x, Math.round(forr / dt) % 2 ? y2 : yc]); if (x < 60) break; tt = forr; } return p; })();
    const klokke = (x, y, n) => boks(x - 40, y - 15, 80, 30, 6, "#0e2a1f", "#8dffc6", 1.6) + txt(x, y + 6, n + " tikk", { s: 17, f: "#8dffc6", v: 800 });
    return strek("M0 150H390", "#5f5aa8", 1.4, `stroke-dasharray="6 6"`) + speil(x1, y1, 24, 1) + speil(x1, yb, 24, 0) + strek(`M${x1} ${yb}V${y1}`, "#ffd23f", 1.6, `stroke-dasharray="4 5" opacity=".5"`) + ring(x1, p1, 12, h.rad([["#fff3b8", 0, .9], ["#ffd23f", 1, 0]], { x: .5, y: .5, r: .5 })) + ring(x1, p1, 5, "#fff", GUL, 2) + txt(104, 74, "Klokka på jorda", { a: "start", f: "#fff", s: 15 }) + txt(104, 94, "Lyset går rett opp og ned.", { a: "start", f: "#cfd2f5", s: 13, v: 600 }) + klokke(338, 80, n1) +
      `<path d="M${r1(x2 - 34)} ${y2 - 14}H${r1(x2 + 30)}Q${r1(x2 + 62)} ${y2 + H / 2} ${r1(x2 + 30)} ${yc + 14}H${r1(x2 - 34)}Q${r1(x2 - 26)} ${y2 + H / 2} ${r1(x2 - 34)} ${y2 - 14}Z" fill="#8fa3c4" fill-opacity=".22" stroke="#cfd9ee" stroke-width="2.2" stroke-linejoin="round"/>` + strek(linjer(spor), "#ffd23f", 2.4, `opacity=".8"`) + speil(x2, y2, 24, 1) + speil(x2, yc, 24, 0) + ring(x2, p2, 12, h.rad([["#fff3b8", 0, .9], ["#ffd23f", 1, 0]], { x: .5, y: .5, r: .5 })) + ring(x2, p2, 5, "#fff", GUL, 2) + (o.v ? pil(x2 + 54, y2 + H / 2, x2 + 60 + o.v * 34, y2 + H / 2, ORA, 4) : "") + klokke(338, 294, n2) + txt(12, 299, "Klokka i romskipet, sett fra jorda", { a: "start", f: "#fff", s: 14 });
  }
});
sim("lengdekontraksjon", {
  navn: "Lengdekontraksjon", b: 390, h: 292, bunn: "natt",
  styr: { v: ["Farten til romskipet", 0, .99, .01, "av lysfarten"] }, start: { v: .8 },
  verdi: o => ({ lengde: 100 / gamma(o.v), gamma: gamma(o.v) }),
  les: o => [["Gammafaktoren γ", en(gamma(o.v), 2)], ["Lengden sett fra jorda", en(100 / gamma(o.v)) + " m"]],
  tegn: (h, o) => {
    const g = gamma(o.v), xa = 40, maal = (x0, x1, y, t) => strek(`M${r1(x0)} ${y - 9}V${y + 9}M${r1(x1)} ${y - 9}V${y + 9}`, "#cfd2f5", 1.8) + dpil(x0, y, x1, y, "#cfd2f5", 2) + txt(x1 + 10, y + 5, t, { f: "#fff", s: 16, a: "start" }), S = 1.65, L0 = 126 * S, r = (y, u) => rakett(h, xa + 62 * S * u, y, S, u, 0);
    return alle(30, () => ring(h.r.tall() * 390, h.r.tall() * 268, .5 + h.r.tall(), "#fff", "", 0, `opacity=".5"`)) + txt(376, 26, "Romskipet i ro", { a: "end", f: "#fff", s: 15 }) + r(62, 1) + maal(xa, xa + L0, 124, "100 m") + strek("M0 146H390", "#5f5aa8", 1.4, `stroke-dasharray="6 6"`) + txt(376, 172, o.v ? "I " + en(o.v * 100, 0) + " % av lysfarten" : "I ro", { a: "end", f: "#fff", s: 15 }) + r(208, 1 / g) + (o.v ? pil(xa + L0 / g + 10, 208, xa + L0 / g + 18 + o.v * 48, 208, ORA, 5) : "") + maal(xa, xa + L0 / g, 270, en(100 / g) + " m");
  }
});
bilde("romtid", {
  navn: "Masse krummer romtiden", b: 390, h: 290, bunn: "natt",
  deler: {
    sol: ["sola", [195, 128], [195, 24], "Den store massen lager en grop i romtiden."],
    krum: ["krum romtid", [140, 176], [66, 262], "Jo større masse, desto mer krummes rommet og tiden."],
    planet: ["planet", [307, 158], [350, 214], "Følger den retteste veien den kan. Fordi romtiden er krum, blir det en bane rundt sola."],
    flat: ["nesten flat", [74, 90], [48, 44], "Langt fra massen er romtiden nesten flat."],
    lys: ["lysstråle", [302, 134], [336, 46], "Også lyset bøyer av når det går forbi en stor masse."]
  },
  tegn: (h, o) => {
    const dyp = (x, y) => 74 / Math.sqrt(1 + (x * x + y * y) / 2.2), P = (x, y) => [195 + x * 29 * (1 + y * .035), 138 + y * 15.5 + dyp(x, y)], n = 13, li = (f, op) => fra(n, i => { const a = -6 + i; return [0, 1].map(d => { const p = fra(29, j => { const b = -6 + j * 12 / 28; return d ? P(a, b) : P(b, a); }); return strek(linjer(p), f, 1.4, `opacity="${op}"`); }).join(""); }).join(""), kant = linjer([...fra(20, j => P(-6 + j * 12 / 19, -6)), ...fra(20, j => P(6, -6 + j * 12 / 19)), ...fra(20, j => P(6 - j * 12 / 19, 6)), ...fra(20, j => P(-6, 6 - j * 12 / 19))]) + "Z";
    const ba = fra(41, i => { const a = i * PI / 20; return P(3.9 * cos(a), 3.9 * sin(a)); }), bp = linjer(ba) + "Z", lp = fra(31, i => { const x = -6 + i * .4, y = -3.1 + .055 * Math.max(0, x + 1.2) ** 2 * .9; return P(x, y); }), [mx, my] = P(0, 0), pl = kule(h, 0, 0, 9, "#3f9fe0"), [qx, qy] = P(3.9 * cos(.05), 3.9 * sin(.05));
    return h.d("flat", flate(kant, h.rad(["#5a3fc0", "#2c2470", "#1d1a52"], { x: .5, y: .5, r: .6 }), "#8f8ad0", 1.6)) + h.d("krum", li("#a9a4f0", .75)) + h.d("lys", strek(linjer(lp), "#ffd23f", 3) + spiss(...lp[30], atan2(lp[30][1] - lp[29][1], lp[30][0] - lp[29][0]), "#ffd23f", 13)) + h.d("planet", strek(bp, "#7fd0f5", 2, `stroke-dasharray="6 5"`)) + h.d("sol", ring(mx, my - 26, 58, h.rad([["#ffe89a", 0, .6], ["#ff9d2e", 1, 0]], { x: .5, y: .5, r: .5 })) + ring(mx, my - 26, 27, h.rad(["#fff8d0", "#ffd23f", "#f08c1a"], { x: .4, y: .35, r: .75 }), "#b85c00", 1.8)) + h.d("planet", h.anim && !stille(o) ? h.folg(bp, pl, { v: 9 }) : flytt(qx, qy, pl));
  }
});
bilde("tvilling", {
  navn: "Tvillingparadokset", b: 390, h: 306, bunn: "natt",
  deler: {
    start: ["begge er 20 år", [64, 84], [66, 150], "Tvillingene er like gamle når den ene reiser."],
    jorda: ["blir på jorda: 30 år", [322, 214], [300, 296], "På jorda går det 10 år."],
    reise: ["reiser i 80 % av lysfarten", [212, 60], [252, 116], "Klokkene i romskipet går langsommere sett fra jorda."],
    hjem: ["kommer hjem: 26 år", [206, 214], [140, 296], "For den som reiste, har det bare gått 6 år. Det er sant, og det er målt med nøyaktige klokker i fly."]
  },
  tegn: h => {
    const p = (x, y, s, har, genser, eldre) => person(h, { x, y, s, hud: "#b9794d", har: har, frisyre: eldre ? "langt" : "langt", genser, munn: "smil" });
    return h.pynt(alle(34, () => ring(h.r.tall() * 390, h.r.tall() * 170, .5 + h.r.tall(), "#fff", "", 0, `opacity=".55"`)) + `<path d="M0 270Q190 236 390 270V306H0Z" fill="${h.lin(["#3f7f5a", "#1f4a3a"])}"/>`) + h.d("start", h.klipp(ring(66, 82, 47, "#000"), ring(66, 82, 47, "#5b6fb8") + p(44, 92, .62, "#2b1a12", "#e0762b") + p(88, 92, .62, "#2b1a12", "#2f9d8a")) + ring(66, 82, 47, "none", "#cfd2f5", 2.4)) + h.d("reise", strek("M124 70Q212 8 330 60", "#8f8ad0", 2, `stroke-dasharray="6 6"`) + `<g transform="rotate(-4 236 58)">${rakett(h, 236, 58, .92)}</g>`) +
      h.d("hjem", p(176, 214, 1, "#2b1a12", "#e0762b")) + h.d("jorda", p(292, 214, 1, "#4a3a34", "#2f9d8a", 1) + strek("M280 207q-5 1 -8 4M304 207q5 1 8 4M283 226q-3 4 -2 8M301 226q3 4 2 8", "#7d4a2a", 1.4, `opacity=".7"`)) + h.d("hjem", boks(98, 176, 42, 28, 6, "#0e2a1f", "#ffb866", 1.8) + txt(119, 196, "6 år", { s: 15, f: "#ffb866" })) + h.d("jorda", boks(336, 176, 46, 28, 6, "#0e2a1f", "#8dffc6", 1.8) + txt(359, 196, "10 år", { s: 15, f: "#8dffc6" }));
  }
});
sim("usikkerhetsrelasjon", {
  navn: "Uskarphetsrelasjonen", b: 390, h: 270, bunn: "natt",
  styr: { dx: ["Uskarphet i posisjon Δx", .05, .5, .05, "nm"] }, start: { dx: .2 }, tid: () => Infinity,
  verdi: o => ({ dp: 1.0546e-34 / (2 * o.dx * 1e-9) * 1e25 }),
  les: o => [["Uskarphet i posisjon", en(o.dx, 2) + " nm"], ["Minste uskarphet i bevegelsesmengde", en(SIM.usikkerhetsrelasjon.verdi(o).dp, 1) + " · 10⁻²⁵ kg·m/s"]],
  tegn: (h, o, t) => {
    const s = o.dx * 110, dp = SIM.usikkerhetsrelasjon.verdi(o).dp, sp = dp * 4.6, cx = 195, y1 = 92, A = 46 * Math.pow(.2 / o.dx, .1), psi = x => A * Math.exp(-((x - cx) ** 2) / (4 * s * s)), y2 = 236, B = 60 * Math.pow(2.6 / dp, .5), merke = (y, w, tekst) => strek(`M${r1(cx - w)} ${y - 8}v16M${r1(cx + w)} ${y - 8}v16`, "#ffd23f", 2) + (w > 8 ? dpil(cx - w, y, cx + w, y, "#ffd23f", 2) : "") + txt(cx + w + 10, y + 5, tekst, { a: "start", f: "#ffd23f", s: 16, k: "italic", halo: "#1b1844" });
    return strek("M0 140H390", "#5f5aa8", 1.4, `stroke-dasharray="6 6"`) + txt(12, 24, "Hvor er partikkelen?", { a: "start", f: "#fff", s: 14 }) + `<path d="${funk(20, 370, 70, x => y1 - psi(x))}L370 ${y1}${funk(20, 370, 70, x => y1 + psi(390 - x)).replace("M", "L").split("L").slice(1).map(q => { const [a, b] = q.split(" "); return "L" + r1(390 - a) + " " + b; }).join("")}Z" fill="#7fd0f5" opacity=".2"/>` + strek(funk(20, 370, 260, x => y1 - psi(x) * cos((x - cx) / 4.2 - t * 3)), "#7fd0f5", 2.4) + merke(126, s, "Δx") +
      txt(12, 164, "Hvor stor er farten?", { a: "start", f: "#fff", s: 14 }) + `<path d="${funk(10, 380, 90, x => y2 - B * Math.exp(-((x - cx) ** 2) / (2 * sp * sp)))}V${y2}H10Z" fill="${h.lin(["#ffb866", "#c2571a"])}" opacity=".85"/>` + strek(`M10 ${y2}H380`, "#cfd2f5", 1.6) + merke(254, sp, "Δp");
  }
});
bilde("elektronsky", {
  navn: "Elektronskyen", b: 390, h: 262, bunn: "natt",
  deler: {
    kjerne: ["kjernen", [100, 124], [30, 214, "start"], "Bitte liten: hele atomet er rundt 100 000 ganger så bredt."],
    sky: ["elektronsky (1s)", [140, 88], [104, 24], "Prikkene viser hvor elektronet kan bli funnet. Tett med prikker betyr stor sannsynlighet."],
    p: ["2p-orbital", [292, 78], [292, 24], "Elektronskyer kan ha andre former, for eksempel som to dråper."],
    null: ["aldri her", [292, 124], [352, 214, "end"], "Kjernen sitter midt i 2p-orbitalen. Akkurat der er sannsynligheten for å finne elektronet null."]
  },
  tegn: h => {
    // r trekkes fra r²·e^(−2r/a) (1s) og r⁴·e^(−r/a)·cos²θ (2p), så prikkene ligger der fysikken sier
    const g = k => { let s = 0; for (let i = 0; i < k; i++) s -= Math.log(1 - h.r.tall() * .9999); return s; }, prikk = (n, f) => { let d = ""; for (let i = 0; i < n; i++) { const q = f(); if (q) d += `M${r1(q[0])} ${r1(q[1])}h0`; } return d; }, kule3 = () => { const c = 2 * h.r.tall() - 1, f = 2 * PI * h.r.tall(); return [c, f]; };
    const s1 = prikk(620, () => { const r = g(3) * 13.5, [c, f] = kule3(), q = Math.sqrt(1 - c * c); return r > 88 ? null : [100 + r * q * cos(f), 124 + r * c]; }), p2 = prikk(620, () => { let c, f; do { [c, f] = kule3(); } while (h.r.tall() > c * c); const r = g(5) * 9.6, q = Math.sqrt(1 - c * c); return r > 92 ? null : [292 + r * q * cos(f), 124 + r * c]; });
    return h.d("sky", ring(100, 124, 74, h.rad([["#7fd0f5", 0, .5], ["#4a8fe0", .5, .18], ["#4a8fe0", 1, 0]], { x: .5, y: .5, r: .5 })) + strek(s1, "#bfe6ff", 2.2, `opacity=".85"`)) + h.d("kjerne", ring(100, 124, 4.6, PR, "#fff", 1.4)) + h.d("p", [-1, 1].map(s => oval(292, 124 + s * 40, 32, 38, h.rad([["#c9a6ff", 0, .5], ["#8a5cf0", .55, .2], ["#8a5cf0", 1, 0]], { x: .5, y: .5, r: .5 }))).join("") + strek(p2, "#e2d2ff", 2.2, `opacity=".85"`)) + h.d("null", ring(292, 124, 4.6, PR, "#fff", 1.4)) + h.pynt(strek("M196 44V200", "#5f5aa8", 1.4, `stroke-dasharray="6 6"`));
  }
});
sim("tunnel", {
  navn: "Tunneleffekten", b: 390, h: 250, bunn: "natt",
  styr: { e: ["Energien til elektronet", .5, 4.5, .5, "eV"], v: ["Høyden på veggen", 5, 10, .5, "eV"], l: ["Tykkelsen på veggen", .1, 1, .05, "nm"] }, start: { e: 3, v: 5, l: .2 }, tid: () => Infinity,
  verdi: o => { const k = 5.123 * Math.sqrt(o.v - o.e), s = Math.sinh(k * o.l); return { sjanse: 1 / (1 + o.v * o.v * s * s / (4 * o.e * (o.v - o.e))) }; },
  les: o => { const T = SIM.tunnel.verdi(o).sjanse * 100; return [["Sjansen for å komme gjennom", T >= .01 ? en(T, T < 1 ? 2 : 1) + " %" : "under 0,01 %"]]; },
  tegn: (h, o, t) => {
    // Den nøyaktige løsningen av Schrödingerlikningen for en firkantet vegg
    const q = 5.123 * Math.sqrt(o.v - o.e), k = 5.123 * Math.sqrt(o.e), X = 130, x0 = 150, L = o.l, cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], cd = (a, b) => { const n = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
    // Bølgen er 1 rett bak veggen. A og B er de to delene inni, målt fra bakkanten. Så deles alt på den innkommende bølgen.
    const A = [.5, .5 * k / q], B = [.5, -.5 * k / q], inni = x => { const a = Math.exp(q * (x - L)), b = Math.exp(-q * (x - L)); return [A[0] * a + B[0] * b, A[1] * a + B[1] * b]; }, d0 = (() => { const a = Math.exp(-q * L), b = Math.exp(q * L); return [q * (A[0] * a - B[0] * b), q * (A[1] * a - B[1] * b)]; })(), p0 = inni(0), inn = [(p0[0] + d0[1] / k) / 2, (p0[1] - d0[0] / k) / 2], ref = [p0[0] - inn[0], p0[1] - inn[1]];
    const psi = x => { let p; if (x < 0) { const a = cm(inn, [cos(k * x), sin(k * x)]), b = cm(ref, [cos(k * x), -sin(k * x)]); p = [a[0] + b[0], a[1] + b[1]]; } else if (x <= L) p = inni(x); else p = [cos(k * (x - L)), sin(k * (x - L))]; return cd(p, inn); }, abs = x => 21 * hyp(...psi(x)), pkt = l => l.map(q => r1(q[0]) + " " + r1(q[1])).join("L"), w = t * 3, y0 = 212, sk = 15.5, Ye = y0 - o.e * sk, re = X1 => { const x = (X1 - x0) / X, p = psi(x); return Ye - 21 * (p[0] * cos(w) + p[1] * sin(w)); }, xL = x0 + L * X, top = y0 - o.v * sk, hylle = `M${pkt(Array.from({ length: 79 }, (_, i) => [i * 5, Ye - abs((i * 5 - x0) / X)]))}L${pkt(Array.from({ length: 79 }, (_, i) => [390 - i * 5, Ye + abs((390 - i * 5 - x0) / X)]))}Z`;
    return `<path d="M0 ${y0}H390V250H0Z" fill="${h.lin(["#3a3570", "#221e4c"])}"/>` + strek(`M0 ${y0}H390`, "#8f8ad0", 1.8) + boks(x0, top, L * X, y0 - top, 2, h.lin(["#ffb866", "#c2571a"]), "#ffe0bd", 1.6, `fill-opacity=".62"`) + strek(`M0 ${r1(Ye)}H390`, "#ffd23f", 1.6, `stroke-dasharray="6 5" opacity=".8"`) + `<path d="${hylle}" fill="#7fd0f5" opacity=".2"/>` + strek(funk(0, x0, 110, re), "#7fd0f5", 3) + strek(funk(x0, xL, 30, re), "#fff", 3) + strek(funk(xL, 390, 110, re), "#7fd0f5", 3) + txt(10, Ye + 40 > y0 - 6 ? Ye - 30 : Ye + 40, "E", { a: "start", s: 16, k: "italic", f: "#ffd23f", halo: "#1b1844" }) + txt((x0 + xL) / 2, Math.min(top - 8, Ye - 50), "vegg", { s: 14, f: "#ffd9b0" }) + txt(70, 28, "elektronet kommer", { s: 13, f: "#cfd2f5" }) + txt(318, 28, "slipper gjennom", { s: 13, f: "#cfd2f5" });
  }
});
const SPALTE = (x, l, m) => { const b = PI * x / 46, e = b ? (sin(b) / b) ** 2 : 1; return m ? e : e * cos(PI * x / 14.5) ** 2; };
sim("elektronspalte", {
  navn: "Ett og ett elektron gjennom to spalter", b: 390, h: 286, bunn: "natt",
  styr: { n: ["Antall elektroner", { "1": "1", "20": "20", "200": "200", "2000": "2000" }], m: ["Måler vi hvilken spalte?", { nei: "nei", ja: "ja" }] }, start: { n: "200", m: "nei" },
  verdi: o => ({ antall: +o.n }),
  les: o => [["Mønsteret", +o.n < 100 ? "ser tilfeldig ut" : o.m === "ja" ? "én bred stripe" : "striper: elektronene er bølger"]],
  tegn: (h, o) => {
    const m = o.m === "ja", n = +o.n, r = (() => { let s = 12345; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), cy = 124, px = 262, hits = []; while (hits.length < n) { const x = (r() - .5) * 180, u = r(); if (u < SPALTE(x, 0, m)) hits.push([x, r()]); }
    const pr = hits.map(([x, u]) => `M${r1(px + 8 + u * 58)} ${r1(cy + x)}h0`).join(""), bin = new Array(36).fill(0); hits.forEach(([x]) => bin[Math.min(35, Math.floor((x + 90) / 5))]++); const mk = Math.max(...bin, 3);
    return `<g>${boks(10, cy - 15, 40, 30, 6, h.lin(["#6d7894", "#2b3150"]), "#0d1020", 1.8) + boks(48, cy - 5, 10, 10, 2, "#aeb8cc", "#0d1020", 1.4)}</g>` + elektron(h, 84, cy, 6) + pil(94, cy, 116, cy, "#8dbbff", 2.4) + [[24, cy - 15], [cy - 5, cy + 5], [cy + 15, 224]].map(([a, b]) => boks(138, a, 10, b - a, 1.5, h.lin(["#aeb8cc", "#525c76"], 0), "#0d1020", 1.4)).join("") +
      (m ? [-10, 10].map(d => `<path d="M126 ${cy + d + Math.sign(d) * 14}q7 -8 14 0q-7 8 -14 0Z" fill="#fff" stroke="#0d1020" stroke-width="1.2"/>` + ring(133, cy + d + Math.sign(d) * 14, 2.6, "#2f6fe0", "#0d1020", .8)).join("") : alle(6, i => [-10, 10].map(d => strek(bue(150, cy + d, 14 + i * 16, -52, 52), "#8dbbff", 1.5, `opacity="${r1(.62 - i * .09)}"`)).join(""))) +
      `<path d="M${px} 34H${px + 74}V214H${px}Z" fill="#0b0f22" stroke="#8fa3c4" stroke-width="2.2"/>` + strek(pr, "#a9f0ff", n > 1000 ? 2 : n > 100 ? 2.6 : 4) + `<path d="${linjer([[px + 80, cy - 90], ...bin.flatMap((b, i) => [[px + 80 + b / mk * 38, cy - 90 + i * 5], [px + 80 + b / mk * 38, cy - 85 + i * 5]]), [px + 80, cy + 90]])}Z" fill="#ffb866" opacity="${n > 100 ? .9 : .45}"/>` +
      txt(34, 164, "kilde", { s: 13, f: "#cfd2f5" }) + txt(143, 244, "to spalter", { s: 13, f: "#cfd2f5" }) + txt(299, 244, "skjerm", { s: 13, f: "#cfd2f5" }) + (o.tekst === false ? "" : txt(195, 272, m ? "Når vi måler veien, blir stripene borte." : "Hvert elektron treffer ett sted. Sammen lager de striper.", { s: 13.5, f: "#fff", v: 600 }));
  }
});
bilde("sammenfiltring", {
  navn: "Sammenfiltrede fotoner", b: 390, h: 256, bunn: "natt",
  deler: {
    kilde: ["kilde", [195, 128], [195, 210], "Lager to fotoner på en gang. De har en felles tilstand, uansett hvor langt fra hverandre de kommer."],
    par: ["sammenfiltret par", [130, 108], [195, 26], "Ingen av fotonene har en bestemt retning på svingningen før en av dem måles."],
    a: ["måling A", [52, 128], [52, 226], "Svaret er helt tilfeldig: halvparten av gangene slipper fotonet gjennom."],
    b: ["måling B", [338, 128], [338, 226], "Måler man på samme måte, passer svaret alltid sammen med svaret i A. Det kan likevel ikke brukes til å sende beskjeder."]
  },
  tegn: h => {
    const f = "#7ee6a8", maaler = x => { const d = x < 195 ? -1 : 1; return `<g transform="translate(${x} 128)">${oval(0, 0, 17, 46, h.lin(["#d6efff", "#7fb4d6"], 0), "#12203a", 2, `fill-opacity=".55"`) + alle(5, i => strek(`M${-12 + i * 6} ${r1(-38 * Math.sqrt(1 - ((i - 2) / 3.2) ** 2))}V${r1(38 * Math.sqrt(1 - ((i - 2) / 3.2) ** 2))}`, "#12203a", 1.4)) + dpil(0, -74, 0, -52, "#ffd23f", 2.4) + `<g transform="translate(${d * 34} 0)">${ring(0, 0, 13, "#0e2a1f", "#8dffc6", 2) + strek("M-6 0l4.500 5l8 -10", "#8dffc6", 3.2)}</g>`}</g>`; }, bp = d => { const p = fra(61, i => { const q = i * 1.55; return [195 + d * (30 + q), 128 - 13 * sin(q / 11 * 2 * PI) * sin(PI * i / 60)]; }); return strek(linjer(p), f, 3) + spiss(195 + d * 128, 128, d < 0 ? PI : 0, f, 13); };
    const lenke = strek(fra(81, i => { const x = 82 + i * 2.825; return [x, 96 + 6 * sin(i / 80 * 14 * PI)]; }).reduce((s, q, i) => s + (i ? "L" : "M") + r1(q[0]) + " " + r1(q[1]), ""), "#c9a6ff", 1.8, `opacity=".85" stroke-dasharray="2 5"`) + strek(fra(81, i => { const x = 82 + i * 2.825; return [x, 96 - 6 * sin(i / 80 * 14 * PI)]; }).reduce((s, q, i) => s + (i ? "L" : "M") + r1(q[0]) + " " + r1(q[1]), ""), "#c9a6ff", 1.8, `opacity=".85" stroke-dasharray="2 5"`);
    return h.d("par", lenke + bp(-1) + bp(1)) + h.d("kilde", ring(195, 128, 40, h.rad([["#c9a6ff", 0, .7], ["#c9a6ff", 1, 0]], { x: .5, y: .5, r: .5 })) + `<path d="M195 106L217 128L195 150L173 128Z" fill="${h.lin(["#f0e6ff", "#a06bff", "#5a2aa0"], 60)}" stroke="#2b1460" stroke-width="2" stroke-linejoin="round"/><path d="M195 106L203 128L195 150M173 128H217" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6"/>`) + h.d("a", maaler(52)) + h.d("b", maaler(338));
  }
});
bilde("standardmodell", {
  navn: "Standardmodellen", b: 390, h: 384, bunn: "natt",
  deler: Object.fromEntries([["u", "opp", 0, 0, "Kvark. Protonet er to opp og én ned."], ["c", "sjarm", 1, 0, "En tyngre slektning av opp-kvarken."], ["t", "topp", 2, 0, "Den tyngste partikkelen vi kjenner. Funnet i 1995."], ["d", "ned", 0, 1, "Kvark. Nøytronet er én opp og to ned."], ["s", "sær", 1, 1, "Kvark i kortlivede partikler fra blant annet kosmisk stråling."], ["b", "bunn", 2, 1, "En tung kvark."], ["e", "elektron", 0, 2, "Går rundt atomkjernen og lager strøm."], ["mu", "myon", 1, 2, "Som elektronet, men rundt 200 ganger så tungt. Regner ned på oss fra atmosfæren."], ["tau", "tau", 2, 2, "Den tyngste av de tre."], ["ne", "elektron-\nnøytrino", 0, 3, "Nesten uten masse. Billioner går gjennom deg hvert sekund uten at du merker det."], ["nmu", "myon-\nnøytrino", 1, 3, "Hører sammen med myonet."], ["ntau", "tau-\nnøytrino", 2, 3, "Hører sammen med tau."], ["g", "gluon", 3, 0, "Holder kvarkene sammen: den sterke kraften."], ["foton", "foton", 3, 1, "Lyspartikkelen: den elektromagnetiske kraften."], ["z", "Z-boson", 3, 2, "Den svake kraften."], ["w", "W-boson", 3, 3, "Den svake kraften, som virker når et nøytron blir til et proton."], ["higgs", "Higgs", 4, 0, "Hører til feltet som gir partiklene masse. Funnet i CERN i 2012."]].map(([k, n, a, b, t]) => { const x = 49 + a * 74, y = 62 + b * 80; return [k, [n, [x - 3, y + 16], [x, y + 36], t]]; })),
  tegn: h => {
    const S = { u: ["u"], c: ["c"], t: ["t"], d: ["d"], s: ["s"], b: ["b"], e: ["e"], mu: ["μ"], tau: ["τ"], ne: ["ν", "e"], nmu: ["ν", "μ"], ntau: ["ν", "τ"], g: ["g"], foton: ["γ"], z: ["Z"], w: ["W"], higgs: ["H"] }, pl = [["u", 0, 0], ["c", 1, 0], ["t", 2, 0], ["d", 0, 1], ["s", 1, 1], ["b", 2, 1], ["e", 0, 2], ["mu", 1, 2], ["tau", 2, 2], ["ne", 0, 3], ["nmu", 1, 3], ["ntau", 2, 3], ["g", 3, 0], ["foton", 3, 1], ["z", 3, 2], ["w", 3, 3], ["higgs", 4, 0]], F2 = ([k, a, b]) => k === "higgs" ? "#ffd23f" : a === 3 ? "#ff7a66" : b < 2 ? "#a98bff" : "#5fd08a", lad = { u: "+⅔", c: "+⅔", t: "+⅔", d: "−⅓", s: "−⅓", b: "−⅓", e: "−1", mu: "−1", tau: "−1" };
    return h.pynt(txt(123, 24, "materiepartikler", { f: "#cdbcff", s: 14 }) + txt(271, 24, "krefter", { f: "#ffb3a6", s: 14 }) + txt(345, 24, "masse", { f: "#ffe39a", s: 14 }) + strek("M12 30H234", "#a98bff", 2) + strek("M238 30H304", "#ff7a66", 2) + strek("M312 30H378", "#ffd23f", 2) + boks(312, 214, 14, 14, 3, "#a98bff") + txt(331, 226, "kvark", { a: "start", s: 13, f: "#fff" }) + boks(312, 238, 14, 14, 3, "#5fd08a") + txt(331, 250, "lepton", { a: "start", s: 13, f: "#fff" }) + boks(312, 262, 14, 14, 3, "#ff7a66") + txt(331, 274, "boson", { a: "start", s: 13, f: "#fff" })) +
      pl.map(q => { const [k, a, b] = q, x = 49 + a * 74, y = 62 + b * 80, f = F2(q); return h.d(k, boks(x - 33, y - 26, 66, b === 3 && a < 3 ? 86 : 72, 9, "#2f2a66", f, 1.8) + ring(x - 3, y, 19, kulef(h, f), h.mork(f, .5), 1.6) + sym(x - 3 - (S[k][1] ? 1 : 0), y + 6, S[k][0], S[k][1], { s: 20, f: "#1d1a2f" }) + (lad[k] ? txt(x + 29, y - 13, lad[k], { s: 13, a: "end", f: "#fff", v: 600 }) : "")); }).join("");
  }
});
bilde("cern", {
  navn: "Partikkelakseleratoren LHC ved CERN", b: 390, h: 292, bunn: "himmel",
  deler: {
    lhc: ["LHC", [321, 128], [352, 96], "En ringformet tunnel på 27 kilometer, rundt 100 meter under bakken. Protonene går nesten like fort som lyset."],
    sps: ["SPS", [150, 181], [150, 154], "En mindre ring på 7 kilometer som gir partiklene fart før de slippes inn i LHC."],
    atlas: ["ATLAS", [195, 238], [195, 282], "En av de to store detektorene som fant Higgs-partikkelen i 2012."],
    cms: ["CMS", [195, 92], [195, 24], "Den andre detektoren som fant Higgs-partikkelen."],
    alice: ["ALICE", [84, 205], [28, 168, "start"], "Studerer hvordan stoffet var rett etter det store smellet."],
    lhcb: ["LHCb", [306, 205], [366, 238, "end"], "Leter etter grunnen til at det finnes mer materie enn antimaterie."],
    straaler: ["protonstråler", [118, 104], [70, 62], "To stråler går hver sin vei rundt. De krysses og kolliderer inne i detektorene."]
  },
  tegn: (h, o) => {
    const cx = 195, cy = 162, a = 148, b = 74, det = (x, y, s, f) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><path d="M-14 -20H22V20H-14Z" fill="${h.lin([h.lys(f, .45), f, h.mork(f, .4)])}" stroke="${h.mork(f, .6)}" stroke-width="1.8"/>${oval(22, 0, 8, 20, h.mork(f, .25), h.mork(f, .6), 1.8) + oval(-14, 0, 8, 20, h.lys(f, .4), h.mork(f, .6), 1.8) + oval(-14, 0, 5.6, 14, "#f0b93a", "#7a4a08", 1.4) + oval(-14, 0, 3.6, 8.5, "#d9e6f7", "#525c76", 1.3) + oval(-14, 0, 1.6, 3.6, "#1d1a2f")}</g>`;
    const p = g => [cx + a * cos(rad(g)), cy + b * sin(rad(g))], ell = (rx, ry, x = cx, y = cy) => `M${x - rx} ${y}a${rx} ${ry} 0 1 1 ${2 * rx} 0a${rx} ${ry} 0 1 1 ${-2 * rx} 0`, ro = stille(o), pr = f => ring(0, 0, 5, h.rad([h.lys(f, .7), f]), h.mork(f, .4), 1), e1 = ell(a, b - 3), e2 = `M${cx + a} ${cy + 3}a${a} ${b} 0 1 0 ${-2 * a} 0a${a} ${b} 0 1 0 ${2 * a} 0`, fly = (e, f) => h.anim && !ro ? alle(3, i => h.folg(e, pr(f), { v: 3.2, d: i * 3.2 / 3 })) : "", tre = (x, y, s) => `<path d="M${x} ${y - 13 * s}L${x + 5 * s} ${y}H${x - 5 * s}Z" fill="#3f8a4a" stroke="#235a2c" stroke-width="1" stroke-linejoin="round"/>`;
    const bygg = (x, y, w, hh, f) => `<path d="M${x} ${y}V${y - hh}L${x + w / 2} ${y - hh - 5}L${x + w} ${y - hh}V${y}Z" fill="${f}" stroke="#59627a" stroke-width="1"/>`;
    return h.pynt(`<path d="M0 84L34 58L66 74L112 46L160 70L204 52L252 72L300 48L346 68L390 54V120H0Z" fill="${h.lin(["#8fa6c9", "#a9c3b4"])}"/><path d="M112 46L122 54L116 60L106 54ZM300 48L311 55L302 62L293 54Z" fill="#fff" opacity=".85"/><path d="M0 84Q100 70 200 78T390 80V292H0Z" fill="${h.lin(["#b7dd92", "#7fbf6a", "#4f9a55"])}"/><path d="M390 104Q350 108 340 92Q352 84 390 86Z" fill="#6fb6e6" stroke="#3f86b8" stroke-width="1.2"/>` + tre(26, 118, 1) + tre(40, 124, 1.1) + tre(372, 152, 1.2) + tre(20, 268, 1.5) + tre(368, 272, 1.5) + tre(352, 280, 1.3) + tre(182, 142, .9) + tre(230, 178, 1) + tre(150, 176, 1) + bygg(238, 262, 16, 12, "#fff") + bygg(258, 266, 20, 14, "#f3d9b8") + bygg(136, 266, 18, 12, "#fff")) +
      h.d("sps", strek(ell(38, 17, 152, 198), "#3a425e", 8) + strek(ell(38, 17, 152, 198), "#ffd23f", 4.4)) + h.pynt(strek("M120 207Q112 212 104 218M184 207Q196 218 200 232", "#ffd23f", 3)) + h.d("lhc", strek(ell(a, b), "#1f3a2a", 17, `opacity=".25" transform="translate(0 5)"`) + strek(ell(a, b), "#3a425e", 14) + strek(ell(a, b), "#aeb8cc", 10.4) + strek(ell(a, b), "#e9eef7", 3, `opacity=".9"`)) +
      h.d("straaler", strek(ell(a, b - 3), ROD, 1.6) + strek(ell(a, b + 3), BLA, 1.6) + [[-152, 1], [-28, 1], [66, 1]].map(([g]) => { const [x, y] = p(g), v = atan2(b * cos(rad(g)), -a * sin(rad(g))); return spiss(x + 6 * cos(v), y - 3 + 6 * sin(v), v, ROD, 13); }).join("") + [[-122], [-58], [114]].map(([g]) => { const [x, y] = p(g), v = atan2(-b * cos(rad(g)), a * sin(rad(g))); return spiss(x + 6 * cos(v), y + 3 + 6 * sin(v), v, BLA, 13); }).join("") + fly(e1, "#ff6a55") + fly(e2, "#4f8bff")) +
      h.d("cms", det(cx - 3, cy - b, .8, "#e0503a")) + h.d("alice", det(...p(143), .92, "#3fae9a")) + h.d("lhcb", det(p(37)[0] - 4, p(37)[1], .92, "#8a5cf0")) + h.d("atlas", det(cx - 4, cy + b, 1.25, "#3f7fe8"));
  }
});
bilde("desibel", {
  navn: "Hvor høyt er lyden?", b: 390, h: 300, bunn: "varm",
  deler: {
    hviske: ["hvisking\n30 dB", [96, 198], [76, 158], "Så vidt vi hører det."],
    prat: ["samtale\n60 dB", [168, 198], [152, 92], "Vanlig prat på en meters avstand."],
    bil: ["trafikk\n80 dB", [216, 198], [214, 146], "En travel vei. Litt støy er greit, men ikke hele dagen."],
    musikk: ["konsert\n105 dB", [276, 198], [276, 108], "Kan skade hørselen på noen få minutter. Bruk ørepropper."],
    jet: ["jetfly\n130 dB", [336, 198], [342, 158], "Gjør vondt i ørene, og hørselen kan bli skadet med en gang."],
    grense: ["85 dB", [228, 222], [228, 290], "Over denne grensen bør man bruke hørselsvern når lyden varer lenge."]
  },
  tegn: h => {
    const pp = (x, y, hud, har, frisyre, genser, munn, blikk) => person(h, { x, y, s: .44, hud, har, frisyre, genser, munn, blikk }), X = d => 24 + d * 2.4, stolpe = (d, y, f) => strek(`M${r1(X(d))} ${y}V200`, f, 2.4) + ring(X(d), 198, 4.6, "#fff", f, 2.4), bil = `<path d="M-34 8V-6Q-33 -11 -27 -12L-18 -13L-9 -25Q-7 -28 -3 -28H15Q19 -28 21 -25L27 -13Q34 -11 34 -4V8Z" fill="${h.lin(["#ff9c86", "#e0503a", "#a52a17"])}" stroke="#6e1a0c" stroke-width="1.8" stroke-linejoin="round"/><path d="M-12 -13L-5 -23H4V-13ZM8 -13V-23H14L20 -13Z" fill="#cfeaff" stroke="#6e1a0c" stroke-width="1.2" stroke-linejoin="round"/>${[-19, 19].map(x => ring(x, 9, 7.5, "#2b3150", "#12162c", 1.6) + ring(x, 9, 3, "#cfd6e4")).join("")}`;
    return h.pynt(`<path d="M${X(0)} 210H${X(140)}V232H${X(0)}Z" fill="${h.lin([["#4cc06a", 0], ["#a9d44a", .4], ["#ffd23f", .56], ["#ff8a2a", .72], ["#d9281a", 1]], 0)}" stroke="#4c3a2a" stroke-width="1.8" stroke-linejoin="round"/>` + fra(8, i => strek(`M${X(i * 20)} 232v6`, "#4c3a2a", 1.6) + txt(X(i * 20), 253, i * 20, { s: 13 })).join("") + txt(376, 272, "desibel (dB)", { a: "end", s: 13 })) +
      h.d("hviske", stolpe(30, 176, "#2f9e52") + pp(52, 98, "#e8b48c", "#7a4a26", "hestehale", "#e0762b", "noytral", 3) + pp(100, 100, "#8f5b3a", "#1f140e", "kroll", "#5b6fb8", "smil", -1) + strek("M73 104q3 3 0 6", "#1f7a3c", 2.4)) + h.d("prat", stolpe(60, 106, "#8fb52a") + pp(142, 34, "#c98d5e", "#2b1a12", "langt", "#2f9d8a", "rop", 3) + pp(192, 34, "#f2c9a4", "#d9a43a", "kort", "#7a5cd0", "smil", -3) + strek("M163 38q4 5 0 10M168 34q7 9 0 18", "#6f8f1c", 2.4)) + h.d("bil", stolpe(80, 176, "#c99a12") + flytt(214, 116, bil)) + h.d("musikk", stolpe(105, 90, "#e8761a") + [250, 292].map(x => boks(x - 18, 14, 36, 72, 4, h.lin(["#4a5474", "#23294a"]), "#12162c", 2) + ring(x, 32, 9, h.rad(["#6d7894", "#1c213c"]), "#aeb8cc", 1.6) + ring(x, 62, 14, h.rad(["#6d7894", "#1c213c"]), "#aeb8cc", 1.8) + ring(x, 62, 5, "#0d1020")).join("") + strek("M225 34q-6 9 0 18M219 28q-10 15 0 30M317 34q6 9 0 18M323 28q10 15 0 30", "#c2571a", 2.4)) + h.d("jet", stolpe(130, 176, "#d9281a") + flytt(348, 122, jetfly(h), -14, .68)) + h.d("grense", strek(`M${X(85)} 206V240`, "#1d1a2f", 3));
  }
});
})();
