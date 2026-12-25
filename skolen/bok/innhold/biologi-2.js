/* Biologi 2 (VG3): «Elva i konvolutten». Den røde tråden er villaksen og skjellkonvoluttene: fiskere har sendt inn skjell fra laks siden 1989 (Tana 1972), og hvert kapittel stiller skjellene ett spørsmål. ALT i tråden er ekte.
   Spørsmålet er hva en laks er: en art, en stamme eller et sted. Det som skjedde i 2025 og 2026, og hvem som egentlig lagde arkivet, kommer først i kapittel 10, og skal ikke røpes i ordlista, på baksiden, i kapittelnavn, i figurer eller i fasiten før det.
   fr 21.6.2024 pressemeldingen, stans fra midnatt til sø 23.6 (33 elver) | 1907–1909 Knut Dahl leser skjell, boka 1910 | 1989 drivgarnsfisket slutt og skjellprøvene begynner | Tana stengt siden 2021
   Kilder: Vitenskapelig råd for lakseforvaltning (rapport 22, juni 2026), Miljødirektoratet, NINA, SSB, Vollset m.fl. 2016 (lus, 118 forsøk) og 2022 (skjell, 180 elver), Barson m.fl. 2015, Czorlich m.fl. 2018 og 2022, Sandlund m.fl. 2014 (småblank), Diserud m.fl. 2023, Fleming m.fl. 2000, Jonsson m.fl. 1991, Naturen 1938 (Knut Dahl),
   Global Carbon Budget 2026, Lovdata (genteknologiloven, bioteknologiloven, naturmangfoldloven, friluftsloven, lakse- og innlandsfiskloven), forordning (EU) 2026/1388, Bioteknologirådet 2026.
   Funnet på (og sagt i «Slik bruker du boka»): Aila, Mathias og Noor, bekken deres og alle målingene de gjør, og innholdet i konvoluttene som er tegnet. Tegnesakene deles gjennom BOKER["biologi-2"].v. Ett kapittel per fil. */
{
const S = "var(--ink)", BLA = "#2d6db3", ROD = "#c4402f", GRONN = "#3f8a57", GUL = "#eeb43a", GRA = "#8b96a0", ORANSJE = "#e07b2c", LILLA = "#6b56a8", BRUN = "#8a6a4f", MORK = "#22272e", HVIT = "#f7f9fb", HAV = "#c3dce8", JORD = "#dcd5c4", SERIF = "Kildeserif,Georgia,serif";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "", serif = false, halo = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.2)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""}${halo ? ` stroke="${halo}" stroke-width="${rd(s * .24)}" stroke-linejoin="round" paint-order="stroke"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.8) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h, ekstra = "") => svg.replace(/^<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}" ${ekstra}>`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const terning = fro => { let k = fro; return () => (k = (k * 16807) % 2147483647) / 2147483647; };
const flytkort = (l, o = {}) => { const n = l.length, b = o.b || 640 / n - 22, h = o.h || 84, H = h + 8, sk = o.s || rd(Math.min(18, (b - 14) / (.54 * Math.max(...l.flatMap(x => x[0].split("\n").map(t => t.length)))))); return fig(n * (b + 26) - 26, H, l.map(([t, f], i) => R(i * (b + 26), 4, b, h, f, 8, 2) + TX(i * (b + 26) + b / 2, 4 + h / 2 + 6 - (t.split("\n").length - 1) * 11, t, { s: sk }) + (i ? pil(i * (b + 26) - 24, 4 + h / 2, i * (b + 26) - 3, 4 + h / 2, S, 2.8) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så "), o.maks || 600); };
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const lapper = (l, alt) => fig(640, l.length * 58 + 4, l.map(([a, b, f], i) => R(2, 4 + i * 58, 176, 50, f, 7, 2) + TX(90, 35 + i * 58, a, { s: 19, f: MORK }) + TX(194, b.includes("\n") ? 24 + i * 58 : 35 + i * 58, b, { s: 18, a: "start", v: 500 })).join(""), alt, 620);
/* Diagram: { x: [fra, til, steg], y: […], xn, yn, serier: [{ p, f, navn, sted, punkt, linje, glatt, stiplet, feil }], b, h, soner: [[x0, x1, farge, navn]], xt } */
const diagram = o => {
  const b = o.b || 460, h = o.h || 290, L = o.L || 62, T0 = 32, X1 = b - 16, Y1 = h - 48, [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, X = v => L + (v - xa) / (xb - xa) * (X1 - L), Y = v => o.ned ? T0 + (v - ya) / (yb - ya) * (Y1 - T0) : Y1 - (v - ya) / (yb - ya) * (Y1 - T0); let u = "";
  for (const [a, c, f, n] of o.soner || []) u += `<rect x="${rd(X(a))}" y="${T0}" width="${rd(X(c) - X(a))}" height="${Y1 - T0}" fill="${f}" opacity=".35"/>` + (n ? TX((X(a) + X(c)) / 2, T0 + 17, n, { s: 15 }) : "");
  for (let v = ya; v <= yb + 1e-9; v += ys) u += strek(`M${L} ${rd(Y(v))}H${X1}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 1000) / 1000), { s: 15, a: "end", v: 500 });
  for (let v = xa; v <= xb + 1e-9; v += xs) u += strek(`M${rd(X(v))} ${Y1}v6`, S, 1.6) + TX(X(v), Y1 + 22, o.xt ? o.xt(v) : tall(Math.round(v * 1000) / 1000), { s: 15, v: 500 });
  const glatt = p => p.map(([x, y], i) => { if (!i) return `M${rd(X(x))} ${rd(Y(y))}`; const q = p[i - 1], e = p[i - 2] || q, n = p[i + 1] || p[i]; return `C${rd(X(q[0] + (x - e[0]) / 6))} ${rd(Y(q[1] + (y - e[1]) / 6))} ${rd(X(x - (n[0] - q[0]) / 6))} ${rd(Y(y - (n[1] - q[1]) / 6))} ${rd(X(x))} ${rd(Y(y))}`; }).join("");
  for (const s of o.serier) { const f = s.f || BLA; if (s.linje !== false) u += strek(s.glatt === false ? "M" + s.p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L") : glatt(s.p), f, 3, s.stiplet ? 'stroke-dasharray="7 7"' : ""); if (s.feil) u += s.p.map(([x, y]) => strek(`M${rd(X(x))} ${rd(Y(y - s.feil))}V${rd(Y(y + s.feil))}M${rd(X(x) - 6)} ${rd(Y(y - s.feil))}h12M${rd(X(x) - 6)} ${rd(Y(y + s.feil))}h12`, S, 1.8)).join(""); if (s.punkt !== false) u += s.p.map(([x, y]) => C(X(x), Y(y), 5, f, 1.8)).join(""); if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 16, f, halo: "#fff", a: s.a || "middle" }); }
  return fig(b, h, R(L, T0, X1 - L, Y1 - T0, "#fff", 0, 0) + u + (o.ekstra ? o.ekstra(X, Y) : "") + strek(`M${L} ${T0 - 6}V${Y1}H${X1 + 4}`, S, 2.2) + TX(4, 17, o.yn, { s: 15.5, a: "start" }) + TX(X1, h - 5, o.xn, { s: 15.5, a: "end" }), o.alt, o.maks || b);
};
/* ---------- Søyler med feilstrek: [[navn, verdi, feil, farge]] ---------- */
const soyler = (l, o = {}) => { const b = o.b || 560, h = o.h || 280, L = o.L || 58, Y1 = h - (o.xn ? 50 : 32), m = o.maks, Y = v => Y1 - v / m * (Y1 - 34), B = (b - L - 12) / l.length, bb = Math.min(B * .62, o.bb || 90); let u = "";
  for (let v = 0; v <= m + 1e-9; v += o.steg) u += strek(`M${L} ${rd(Y(v))}H${b - 8}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 1000) / 1000), { s: 16, a: "end", v: 500 });
  u += l.map(([n, v, f, k], i) => { const x = L + B * (i + .5); return R(x - bb / 2, Y(v), bb, Y1 - Y(v), k || "#7fa9d4", 2, 1.8) + (f ? strek(`M${rd(x)} ${rd(Y(v - f))}V${rd(Y(v + f))}M${rd(x - 9)} ${rd(Y(v - f))}h18M${rd(x - 9)} ${rd(Y(v + f))}h18`, S, 2.2) : "") + (o.verdi === false ? "" : TX(f ? x + bb / 2 + 5 : x, Y(v) - (f ? -5 : 8), tall(v), { s: 17, a: f ? "start" : "middle" })) + TX(x, Y1 + 21, n, { s: 17 }); }).join("");
  return fig(b, h + (l.some(x => x[0].includes("\n")) ? 14 : 0), u + strek(`M${L} 28V${Y1}H${b - 6}`, S, 2.2) + TX(4, 17, o.yn, { s: 16.5, a: "start" }) + (o.xn ? TX(b - 8, h - 6, o.xn, { s: 16.5, a: "end" }) : ""), o.alt, o.bredde || b); };
/* ---------- Laksen, skjellet og konvolutten (går igjen i hele boka) ---------- */
// Skjell: elv = antall vintre i elva, sjo = antall vintre i havet, vekst = hvor stor hver sesong er (valgfritt). Gir { tegning, r } der r er radiene til vintersonene
const skjell = (x, y, R0, elv, sjo, o = {}) => {
  const l = []; let r = 2; const vint = [];
  for (let i = 0; i < elv; i++) { for (let k = 0; k < 6; k++) l.push([r += 1.5, 0]); for (let k = 0; k < 3; k++) l.push([r += .8, 1]); vint.push(r - .8); }
  l.push([r += 1.4, 0]); const ut = r;
  for (let i = 0; i < sjo; i++) { const f = (o.vekst || [])[i] || 1; for (let k = 0; k < 10; k++) l.push([r += 3.1 * f, 0]); for (let k = 0; k < 4; k++) l.push([r += 1.5, 1]); vint.push(r - 2.2); }
  for (let k = 0; k < (o.siste ?? 5); k++) l.push([r += 3.1, 0]); const m = R0 / (r + 2), q = a => 1 + .045 * Math.cos(2 * a) - .03 * Math.cos(a);
  const bue = (rr, a0, a1) => { let d = ""; for (let i = 0; i <= 40; i++) { const a = a0 + (a1 - a0) * i / 40; d += `${i ? "L" : "M"}${rd(x + Math.cos(a) * rr * q(a) * .92)} ${rd(y + Math.sin(a) * rr * q(a))}`; } return d; };
  const t = P(bue(R0, 0, Math.PI * 2) + "Z", o.f || "#efe5cd", 2.4, "#8a7450") + P(bue(R0 - 3, Math.PI * .72, Math.PI * 1.28) + `L${x} ${y}Z`, "#e2d5b6", 0) + l.map(([a, v]) => strek(bue(a * m, -Math.PI * .74, Math.PI * .74), v ? "#5d4a2c" : "#a48c62", v ? 2 : 1.1)).join("") + C(x, y, 2.4, "#5d4a2c", 0);
  return { t, r: vint.map(v => v * m), ut: ut * m, R0 };
};
const skjellfig = (o = {}) => { const s = skjell(190, 190, 172, 3, 2), pek = (r, a, yy, t, f = S) => { const xx = 190 + Math.cos(a) * r * .9, y1 = 190 + Math.sin(a) * r * 1.02; return strek(`M${rd(xx)} ${rd(y1)}L392 ${yy - 6}`, f, 2) + C(xx, y1, 4, f, 0) + TX(400, yy, t, { s: 18, a: "start", f }); };
  return fig(640, 380, s.t + pek(s.R0, -.9, 34, "kanten: der den ble fanget") + pek(s.r[4], -.55, 84, "andre vinter i havet", BLA) + pek(s.r[3], -.32, 140, "første vinter i havet", BLA) + pek((s.ut + s.r[3]) / 2, -.05, 196, "sommer i havet:\nstor avstand mellom ringene", ORANSJE) + pek(s.ut, .5, 266, "her svømte den ut i havet") + pek(s.r[1], 1.0, 316, "tre vintre i elva:\ntette, små ringer", GRONN), "Et lakseskjell tegnet stort. Innerst ligger tre tette grupper av små ringer fra årene i elva. Utenfor ligger ringene lenger fra hverandre, med to tette bånd, ett for hver vinter i havet. Den bakerste delen av skjellet mangler ringer", 620); };
const konvolutt = (felt, o = {}) => { const h = 58 + Math.ceil(felt.length / 2) * 54 + 14; return fig(620, h, R(2, 2, 616, h - 4, "#f3ead6", 6, 2.4, "#8a7450") + strek(`M2 6L310 40L618 6`, "#b9a680", 2) + TX(310, 30, "SKJELLPRØVE", { s: 19, f: "#6d5a3c" }) + felt.map(([n, v], i) => { const x = i % 2 ? 330 : 24, y = 86 + Math.floor(i / 2) * 54; return TX(x, y, n, { s: 16, a: "start", v: 500, f: "#6d5a3c" }) + strek(`M${x} ${y + 26}h${i % 2 ? 266 : 280}`, "#b9a680", 1.6) + TX(x + 8, y + 21, v, { s: 19, a: "start", v: 500, serif: true, f: "#233a66", k: 'font-style="italic"' }); }).join(""), o.alt || "En liten papirkonvolutt med felter: " + felt.map(([n, v]) => n + (v ? ": " + v : ", ikke fylt ut")).join(". "), 580); };
const KFELT = [["elv", "(navnet på elva)"], ["dato", "14. juli 1998"], ["lengde", "84 cm"], ["vekt", "5,9 kg"], ["kjønn", "hunn"], ["redskap", "flue"]];
const stengtkart = () => F.kart("norge", { punkt: [["Glomma", 59.2, 10.95, "rod", "h"], ["Otra", 58.15, 8.0, "rod", "h"], ["Figgjo", 58.8, 5.55, "rod", "h"], ["Nausta", 61.52, 5.72, "rod", "h"], ["Surna", 62.97, 8.65, "rod", "v"], ["Gaula", 63.34, 10.2, "rod", "h"], ["Namsen", 64.46, 11.5, "rod", "h"], ["Tana", 70.5, 28.4, "bla", "h"]], navn: [], d: -1, maks: 400, alt: "Norgeskart med sju av elvene som ble stengt i juni 2024: Glomma, Otra, Figgjo, Nausta, Surna, Gaula og Namsen. Lengst nord ligger Tana, som har vært stengt siden 2021" });
const SK1 = [44, 46, 47, 48, 48, 49, 50, 52], SK2 = [37, 39, 41, 41, 42, 43, 45, 48];
const skprikker = () => { const X = v => 40 + (v - 36) / 18 * 560, rad = (y, l, n, f, m, s) => R(X(m - s), y - 60, X(m + s) - X(m - s), 60, f, 0, 0, S, 'opacity=".16"') + strek(`M40 ${y}H600`, S, 2) + l.map((v, i) => C(X(v), y - 12 - l.slice(0, i).filter(q => q === v).length * 17, 7, f, 1.8)).join("") + strek(`M${rd(X(m))} ${y - 64}V${y}`, f, 3) + TX(40, y - 74, n, { s: 18, a: "start" }); return fig(640, 266, rad(100, SK1, "gikk ut i havet 2000–2003: snitt 48,0 cm, s = 2,4 cm", BLA, 48, 2.449) + rad(218, SK2, "gikk ut i havet 2008–2011: snitt 42,0 cm, s = 3,4 cm", ORANSJE, 42, 3.423) + [36, 39, 42, 45, 48, 51, 54].map(v => TX(X(v), 242, tall(v), { s: 17, v: 500 })).join("") + TX(600, 262, "lengde etter første vinter i havet (cm)", { s: 17, a: "end", v: 500 }), "To rader med åtte målinger. Den øverste gruppen ligger rundt 48 centimeter, den nederste rundt 42. Et skravert felt viser ett standardavvik til hver side", 600); };
const sdsefig = () => { const Y = v => 214 - (v - 36) / 18 * 172, rute = (x0, t, ff) => TX(x0 + 150, 20, t, { s: 18 }) + [36, 42, 48, 54].map(v => strek(`M${x0 + 34} ${Y(v)}H${x0 + 280}`, S, 1, 'opacity=".2"') + TX(x0 + 26, Y(v) + 6, tall(v), { s: 16, a: "end", v: 500 })).join("") + [[48, ff[0], BLA, "2000–2003"], [42, ff[1], ORANSJE, "2008–2011"]].map(([m, s, f, n], i) => { const x = x0 + 96 + i * 118; return strek(`M${x} ${rd(Y(m - s))}V${rd(Y(m + s))}M${x - 11} ${rd(Y(m - s))}h22M${x - 11} ${rd(Y(m + s))}h22`, S, 2.6) + C(x, Y(m), 8, f, 2) + TX(x, 238, n, { s: 17 }); }).join("") + strek(`M${x0 + 34} 34V214H${x0 + 282}`, S, 2.2); return fig(640, 246, rute(4, "± standardavvik", [2.449, 3.423]) + rute(336, "± standardfeil", [.866, 1.21]), "Gjennomsnittene 48 og 42 centimeter tegnet to ganger. Til venstre er feilfeltene standardavvik og lange. Til høyre er de standardfeil og korte", 620); };
const lusforsok = () => { const boks = (x, y, b, h, f, t, s = 17) => R(x, y, b, h, f, 8, 2) + TX(x + b / 2, y + h / 2 + 6 - (t.split("\n").length - 1) * 10, t, { s }); return fig(640, 236, boks(2, 84, 136, 70, "#e8eef3", "smolt fra\nsamme klekkeri", 16) + pil(138, 108, 184, 62) + pil(138, 130, 184, 178) + TX(158, 24, "loddtrekning", { s: 16, v: 500 }) + strek("M160 32V74", GRA, 1.6, 'stroke-dasharray="4 4"') + boks(188, 28, 170, 64, "#dcead4", "medisin mot lus") + boks(188, 146, 170, 64, "#fdf0c8", "ingen medisin\n(kontroll)") + pil(362, 60, 408, 60) + pil(362, 178, 408, 178) + boks(410, 28, 104, 182, "#c3dce8", "samme elv,\nsamme dag,\nsamme hav", 16) + pil(517, 60, 550, 60) + pil(517, 178, 550, 178) + boks(552, 28, 84, 64, "#fff", "tell\nretur") + boks(552, 146, 84, 64, "#fff", "tell\nretur"), "Smolt fra samme klekkeri deles tilfeldig i to grupper. Den ene får medisin mot lus, den andre får det ikke. Begge slippes i samme elv samme dag og svømmer i samme hav. Til slutt telles hvor mange som kommer tilbake i hver gruppe", 620); };
const treskjell = () => fig(640, 226, [[104, 2, 1, "A"], [320, 4, 2, "B"], [536, 3, 3, "C"]].map(([x, e, s, n]) => skjell(x, 96, 60 + s * 11, e, s, { siste: 4 }).t + TX(x, 212, "skjell " + n, { s: 19 })).join(""), "Tre lakseskjell. Skjell A har to tette grupper i midten og ett mørkt bånd utenfor. Skjell B har fire tette grupper og to bånd. Skjell C har tre tette grupper og tre bånd", 620);
/* ---------- Forsiden: ringene i skjellet er også ringer i vannet ---------- */
const forside = () => { const r = terning(63); let u = `<defs><linearGradient id="b2h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3a4c"/><stop offset=".62" stop-color="#1f6270"/><stop offset="1" stop-color="#3c7a72"/></linearGradient><clipPath id="b2c"><rect width="1000" height="850" rx="10"/></clipPath></defs><g clip-path="url(#b2c)">` + R(0, 0, 1000, 850, "url(#b2h)", 0, 0);
  let k = 8; for (let i = 0; i < 74; i++) { const v = i % 15 > 10 || i < 24 && i % 8 > 5; k += v ? 5 : i < 24 ? 5.5 : 12; const p = seri(73, j => { const a = -Math.PI * .8 + j / 72 * Math.PI * 1.6, q = 1 + .05 * Math.cos(2 * a); return `${j ? "L" : "M"}${rd(610 + Math.cos(a) * k * q)} ${rd(330 + Math.sin(a) * k * q * .94)}`; }); u += strek(p, v ? "#f0d9a4" : "#cfe6df", v ? 3.6 : 1.6, `opacity="${rd(v ? .62 : .34)}"`); }
  u += seri(150, i => { const y = 742 + r() * 110, x = r() * 1000, b = 16 + r() * 30 + (y - 742) * .12; return E(x, y, b, b * (.5 + r() * .22), ["#8c8272", "#a89c86", "#6f6a60", "#b9ad95", "#7d8a86"][Math.floor(r() * 5)], 1.6, "#4a463e"); });
  u += seri(9, i => { const x = 180 + i * 21 + (i % 2) * 6, y = 770 + (i % 3) * 9; return C(x, y, 9.5, "#f08a4b", 1.4, "#a84a1c") + C(x + 2.6, y - 2.4, 2.8, "#ffd3ae", 0); });
  u += E(520, 742, 330, 16, "#143c40", 0, S, 'opacity=".34"') + F.dyr("laks", { b: 760, x: 120, y: 420, tett: true, skygge: false });
  return fig(1000, 850, u + "</g>", "En laks svømmer over grusbunnen i en elv. Bak den brer det seg ringer som både ligner ringene i et lakseskjell og ringer i vann. I grusen ligger det rogn", 1000); };
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart, skprikker, sdsefig, lusforsok, treskjell, forside };
const ORD = {
  "abiotisk faktor": "Noe ikke-levende i miljøet som påvirker livet, som temperatur og pH.",
  "acetyl-CoA": "Stoffet som bringer to karbonatomer inn i krebssyklusen.",
  "acetylgruppe": "Kjemisk merke på histoner som gjør pakkingen løsere, så gener kan leses.",
  "akklimatisering": "At én kropp venner seg til nye forhold. Går ikke i arv.",
  "aktiveringsenergi": "Energien som må til for at en reaksjon skal komme i gang.",
  "aktivt sete": "Gropen i enzymet der substratet passer og reaksjonen skjer.",
  "allel": "Variant av et gen.",
  "allelfrekvens": "Hvor stor andel et allel utgjør av alle allelene for genet i en bestand.",
  "allemannsretten": "Retten til å ferdes og oppholde seg i utmark når man tar hensyn.",
  "allmenningens tragedie": "At noe mange bruker, men ingen eier, blir brukt for hardt.",
  "allopatrisk artsdanning": "Artsdanning der gruppene er skilt av noe fysisk.",
  "allosterisk hemmer": "Stoff som fester seg utenfor det aktive setet og endrer formen på enzymet.",
  "alternativ spleising": "At eksonene i ett gen settes sammen på ulike måter og gir ulike proteiner.",
  "ammonifikasjon": "At nedbrytere gjør nitrogen i døde rester og urin om til ammonium.",
  "anabol": "Om reaksjoner som bygger opp stoffer og krever energi.",
  "analog": "Om deler som ligner fordi de gjør samme jobb, uten felles opphav.",
  "antikodon": "Tre baser på tRNA som passer til et kodon på mRNA.",
  "arkiv": "Samling av prøver eller data fra tidligere år, som kan undersøkes på nytt.",
  "artsbegrep": "En regel for hva som regnes som én art.",
  "artsrikdom": "Hvor mange arter det er.",
  "ASPT": "Snittet av poengene til bunndyrfamiliene i en prøve. Viser vannkvalitet.",
  "ATP": "Molekylet cellen bruker som energivaluta. Energi frigjøres når den ytterste fosfatgruppen spaltes av.",
  "ATP-syntase": "Protein i en membran som lager ATP når hydrogenioner strømmer gjennom det.",
  "autosom": "Kromosom som ikke er et kjønnskromosom.",
  "avhengig variabel": "Det du måler i et forsøk.",
  "bakenforliggende variabel": "En årsak som ligger bak to ting, så de ser ut til å henge sammen.",
  "base": "Den delen av et nukleotid som bærer informasjonen: A, T (U i RNA), G eller C.",
  "begrensende faktor": "Det det er minst av i forhold til behovet, og som derfor bestemmer farten.",
  "bestandsmål": "Hvor mange dyr eller kull samfunnet vil ha.",
  "bestandsplan": "Plan for hvor mange av hver type dyr som kan felles over flere år.",
  "bestemmelsesnøkkel": "Spørsmål med to svar som fører fram til navnet på en art eller gruppe.",
  "biomagnifikasjon": "At et stoff blir mer konsentrert for hvert ledd i næringskjeden.",
  "bioteknologiloven": "Norsk lov om medisinsk bruk av bioteknologi på mennesker.",
  "brutto fotosyntese": "All fotosyntesen i en plante, også den delen planten selv bruker opp i celleåndingen.",
  "brutto primærproduksjon": "All energi eller alt karbon plantene binder. Forkortes BPP.",
  "bunndyr": "Små dyr som lever på bunnen av elver og innsjøer.",
  "bæreevne": "Antallet av en art et område kan holde over tid. Skrives K.",
  "bærer": "Person med ett recessivt allel som ikke synes, men som kan arves.",
  "Calvinsyklusen": "Den delen av fotosyntesen der CO₂ blir til sukker ved hjelp av ATP og NADPH.",
  "cDNA": "DNA laget fra ferdig mRNA, uten introner.",
  "celleånding": "Nedbrytning av næringsstoffer som gir ATP. Med oksygen dannes CO₂ og vann.",
  "centimorgan": "Avstand mellom gener: 1 cM er 1 prosent rekombinasjon.",
  "CRISPR": "Verktøy som klipper DNA på et bestemt sted. Guide-RNA finner stedet, Cas9 klipper.",
  "denaturert": "Om et protein som har mistet formen sin, og derfor ikke virker.",
  "denitrifikasjon": "At bakterier uten oksygen gjør nitrat om til N₂ og litt lystgass.",
  "diversitetsindeks": "Et tall som måler både antall arter og hvor jevnt de er fordelt.",
  "DNA-profil": "Mønster av lengder på mange steder i DNA-et som skiller individer fra hverandre.",
  "dominant": "Om et allel som synes når det bare er ett av det.",
  "eDNA": "Miljø-DNA: arvestoff som organismer har lagt igjen i vann, jord eller luft.",
  "ekson": "Del av et gen som blir med i det ferdige mRNA-et.",
  "eksponentiell vekst": "Vekst med en fast andel per tid, så kurven blir stadig brattere.",
  "elektrontransportkjede": "Rekke av proteiner i en membran som sender elektroner videre og pumper hydrogenioner.",
  "elvemusling": "Fredet musling som trenger laks eller ørret for å få unger.",
  "enzym": "Protein som får en bestemt kjemisk reaksjon til å gå raskere uten å bli brukt opp.",
  "epigenetikk": "Kjemiske merker som endrer hvordan gener brukes, uten at rekkefølgen på basene endres.",
  "eutrofiering": "At vann får for mye næring, så alger blomstrer og oksygenet blir brukt opp.",
  "evolusjon": "At allelfrekvensene i en bestand endrer seg over generasjoner.",
  "fagfellevurdering": "At andre forskere leser en artikkel kritisk før den blir publisert.",
  "fangst–gjenfangst": "Metode som anslår antall ved å merke dyr og fange på nytt.",
  "feilvandrer": "Laks som gyter i en annen elv enn den den vokste opp i. De fleste finner tilbake til sin egen.",
  "fenotype": "Egenskapene som synes eller kan måles.",
  "koevolusjon": "At to arter former utviklingen til hverandre.",
  "adaptiv radiasjon": "At én art gir opphav til flere på kort tid, i ulike nisjer.",
  "gyldighet": "Om du måler det du faktisk lurer på. Kalles også validitet.",
  "pålitelighet": "Om du får omtrent samme svar når målingen gjentas. Kalles også reliabilitet.",
  "systematisk feil": "En feil som trekker alle målingene samme vei.",
  "fitness": "Hvor mange levedyktige avkom et individ bidrar med, sammenlignet med de andre.",
  "flaskehals": "At en bestand en tid er svært liten og mister variasjon.",
  "forvaltning": "Å bestemme hvordan naturen skal brukes og tas vare på.",
  "fotorespirasjon": "Når rubisko fester oksygen i stedet for CO₂, slik at planten taper energi.",
  "fremmed art": "Art som mennesker har flyttet til et sted den ikke hører hjemme.",
  "frihetsgrader": "Hvor mange av tallene i en test som kan variere fritt. Ofte antall grupper minus 1.",
  "føre var-prinsippet": "At mangel på sikker kunnskap ikke er grunn til å la være å beskytte seg mot alvorlig, varig skade.",
  "gelelektroforese": "Metode som sorterer DNA etter lengde ved hjelp av strøm.",
  "gen": "Stykke DNA som koder for et protein eller et RNA med en oppgave.",
  "genbank": "Nedfryst melke eller rogn fra en bestand, lagret for å kunne bygge den opp igjen.",
  "genetisk drift": "Tilfeldige endringer i allelfrekvensene, størst i små bestander.",
  "genflyt": "Alleler som følger med individer mellom bestander.",
  "genlager": "Alle allelene i en bestand til sammen.",
  "genotype": "Hvilke alleler et individ har.",
  "genredigering": "Å endre arvestoffet på ett valgt sted, for eksempel med CRISPR.",
  "genregulering": "At gener slås av og på etter behov.",
  "genspleising": "Å sette et gen inn i et annet DNA, for eksempel et plasmid.",
  "genteknologiloven": "Norsk lov om genmodifiserte planter, dyr og mikroorganismer.",
  "genterapi": "Å behandle sykdom ved å endre gener.",
  "gjentak": "At det samme blir målt eller gjort flere ganger. Kalles også replikat.",
  "gjæring": "Nedbrytning av glukose uten oksygen, der pyruvat eller et stoff laget av det tar imot elektronene.",
  "glykolyse": "Første del av celleåndingen: Glukose deles i to pyruvat i cytosolen.",
  "GMO": "Genmodifisert organisme: Arvestoffet er endret på en måte som ikke skjer naturlig.",
  "grunnleggereffekt": "At få individer starter en ny bestand med et tilfeldig utvalg alleler.",
  "gytebestandsmål": "Den mengden hunnlaks som må gyte for at elva skal fylles med smolt.",
  "gytemerke": "Ujevnt bånd i et lakseskjell som viser at fisken har gytt før.",
  "Hardy–Weinberg-likevekt": "At genotypene fordeler seg som p², 2pq og q² når ingenting påvirker dem.",
  "helikase": "Enzymet som åpner DNA-spiralen.",
  "heterozygot": "Med to ulike alleler av et gen.",
  "heterozygot fordel": "At individer med to ulike alleler klarer seg best.",
  "histon": "Protein som DNA er surret rundt.",
  "homolog": "Om deler med samme opphav, selv om de brukes ulikt.",
  "homozygot": "Med to like alleler av et gen.",
  "hypotese": "Et mulig svar som kan prøves, og som kan vise seg å være feil.",
  "høstbart overskudd": "Det vi kan ta av en bestand uten at den går ned.",
  "innavl": "At nære slektninger får avkom sammen.",
  "innblanding": "Gener fra en annen bestand, for eksempel fra rømt oppdrettslaks. Kalles også introgresjon.",
  "innsig": "Laksen som kommer hjem fra havet for å gyte et år.",
  "intron": "Del av et gen som klippes ut av RNA-et før det blir til protein.",
  "isolasjonsmekanisme": "Noe som hindrer to grupper i å få fruktbare avkom sammen.",
  "isotoper": "Atomer av samme grunnstoff med ulik masse, for eksempel ¹²C og ¹³C.",
  "jevnhet": "Hvor likt individene er fordelt på artene.",
  "kalking": "Å tilsette kalk i vann for å heve pH, så giftig aluminium bindes og fisken tåler vannet.",
  "kantskog": "Trærne langs en bekk eller elv.",
  "karbonsluk": "Et lager som tar opp mer karbon enn det slipper ut.",
  "katabol": "Om reaksjoner som bryter ned stoffer og frigjør energi.",
  "kjemiosmose": "At en forskjell i hydrogenioner over en membran brukes til å lage ATP.",
  "kjikvadrattest": "Test som viser om tellinger avviker mer fra det forventede enn flaks kan forklare.",
  "klebrige ender": "Utstikkende baser som passer sammen etter at et enzym har klippet skjevt.",
  "kline": "En egenskap som endrer seg gradvis over et område.",
  "klon": "Individ med samme arvestoff i kjernen som et annet.",
  "klorofyll": "Det grønne fargestoffet som fanger lys i fotosyntesen.",
  "koblede gener": "Gener på samme kromosom som ofte arves sammen.",
  "kodominans": "At begge allelene synes fullt ut hos heterozygoten.",
  "kodon": "Tre baser på rad i mRNA som betyr en aminosyre, start eller stopp.",
  "koenzym": "Organisk molekyl som et enzym trenger for å virke. Mange lages av vitaminer.",
  "kompensasjonspunkt": "Lysstyrken der fotosyntesen akkurat dekker celleåndingen, så netto opptak er null.",
  "konkurrerende hemmer": "Stoff som ligner substratet og tar plassen i det aktive setet.",
  "kontrollgruppe": "Gruppen som får alt det samme som forsøksgruppen, bortsett fra det du undersøker.",
  "konvergent evolusjon": "At ulike slekter blir like fordi de lever likt.",
  "korrelasjon": "At to størrelser varierer sammen. Det er ikke det samme som at den ene er årsak til den andre.",
  "krebssyklus": "Rekke av reaksjoner i mitokondriet som bryter acetyl-CoA helt ned til CO₂ og laster elektroner over på bærere.",
  "kritisk verdi": "Grensen testverdien må over før nullhypotesen forkastes.",
  "leserammemutasjon": "Mutasjon der baser faller ut eller kommer til, slik at alle kodonene etterpå forskyves.",
  "ligase": "Enzymet som limer sammen biter av DNA.",
  "livsstrategi": "Hvordan en art fordeler kreftene på egen vekst og på avkom.",
  "logistisk vekst": "Vekst som bremses når bestanden nærmer seg bæreevnen.",
  "lysreaksjonene": "Den delen av fotosyntesen der lys gir ATP og NADPH, og vann spaltes til oksygen.",
  "lystgass": "Gassen N₂O. Varmer rundt 270 ganger så mye som CO₂ per kilo.",
  "metaanalyse": "En studie som regner sammen resultatene fra mange tidligere studier.",
  "metabolisme": "Alle de kjemiske reaksjonene i en celle. Kalles også stoffskifte.",
  "metylgruppe": "Kjemisk merke som kan sitte på DNA, ofte der gener er slått av.",
  "mikrosatellitt": "Et kort DNA-avsnitt som gjentas ulikt mange ganger, mye brukt til å skille bestander.",
  "mRNA": "Avskriften av et gen, som ribosomet leser.",
  "mutagen": "Noe som øker antallet mutasjoner, som UV-stråling.",
  "mutasjon": "Endring i rekkefølgen på basene i DNA.",
  "NADH": "Elektronbærer i celleåndingen. Tom form: NAD⁺.",
  "NADPH": "Elektronbærer i fotosyntesen. Tom form: NADP⁺.",
  "naturlig utvalg": "At arvelige forskjeller gir ulikt antall avkom. Også kalt seleksjon.",
  "negativ tilbakekobling": "At sluttproduktet bremser sin egen produksjon.",
  "netto fotosyntese": "Fotosyntesen minus celleåndingen. Det er dette vi måler utenfor bladet.",
  "netto primærproduksjon": "Det som er igjen av plantenes produksjon etter celleåndingen. Forkortes NPP.",
  "nisje": "Alt en art trenger og gjør i miljøet sitt.",
  "nitrifikasjon": "At bakterier med oksygen gjør ammonium om til nitrat.",
  "nitrogenfiksering": "At N₂ fra lufta gjøres om til ammonium, av bakterier eller i fabrikk.",
  "nukleotid": "Byggesteinen i DNA og RNA: fosfat, sukker og base.",
  "nullhypotese": "Påstanden om at det ikke er noen forskjell eller sammenheng.",
  "Okazaki-fragment": "Kort bit av den nye DNA-tråden på lagtråden.",
  "operator": "Stedet på DNA der repressoren fester seg.",
  "operon": "Gruppe av gener hos bakterier med felles bryter.",
  "optimum": "Forholdene der en art klarer seg best.",
  "overlevelseskurve": "Graf som viser hvor mange som fortsatt lever ved ulike aldre.",
  "p-verdi": "Sannsynligheten for å få minst så stor forskjell hvis nullhypotesen er sann.",
  "patent": "Enerett til å bruke en oppfinnelse i en begrenset periode.",
  "PCR": "Metode som lager svært mange kopier av et bestemt stykke DNA.",
  "penetrans": "Hvor stor andel av dem med en genvariant som får egenskapen.",
  "plasmid": "Liten DNA-ring i bakterier. Brukes til å flytte gener.",
  "polymerase": "Enzym som setter sammen DNA eller RNA etter en mal.",
  "polyploidi": "Å ha mer enn to sett med kromosomer.",
  "primer": "Kort bit som viser hvor kopieringen av DNA skal starte.",
  "promotor": "Stedet på DNA der RNA-polymerasen fester seg.",
  "pseudoreplikasjon": "Å telle flere målinger fra samme sted som uavhengige.",
  "punktmutasjon": "Mutasjon der én base byttes med en annen.",
  "Q₁₀": "Hvor mange ganger raskere en reaksjon går når temperaturen øker med 10 °C.",
  "recessiv": "Om et allel som bare synes når det er to av det.",
  "rekombinant": "Avkom med en ny kombinasjon av alleler etter overkrysning.",
  "repressor": "Protein som hindrer at et gen leses.",
  "restriksjonsenzym": "Enzym fra bakterier som klipper DNA ved en bestemt rekkefølge.",
  "ribosom": "Der proteiner bygges i cellen.",
  "rotknoller": "Knuter på røttene til blant annet erter, kløver og or, der bakterier fikserer nitrogen.",
  "rubisko": "Enzymet som fester CO₂ til RuBP i Calvinsyklusen.",
  "sekvensering": "Å lese rekkefølgen på basene i DNA.",
  "semikonservativ": "Om kopieringen av DNA: Hver ny spiral har én gammel og én ny tråd.",
  "signifikant": "At en forskjell neppe er tilfeldig. Grensen settes ofte ved p = 0,05.",
  "slektstavle": "Kart over en familie som viser hvem som har en egenskap.",
  "smolt": "Lakseunge som er klar til å gå ut i havet og tåle saltvann.",
  "sosial bæreevne": "Hvor mange dyr folk godtar, uavhengig av hvor mange det er mat til.",
  "spalteåpning": "Liten åpning i bladet der CO₂ kommer inn og vanndamp går ut.",
  "sparkeprøve": "Prøve av bunndyr der man roter opp bunnen foran en håv.",
  "spleising": "At intronene klippes ut av RNA-et og eksonene settes sammen.",
  "stamcelle": "Celle som kan dele seg og bli til flere celletyper.",
  "stamme": "Laksen som hører til én elv, formet av mange generasjoners utvalg akkurat der.",
  "standardavvik": "Mål på hvor mye målingene spriker rundt gjennomsnittet.",
  "standardfeil": "Mål på hvor sikkert gjennomsnittet er: standardavviket delt på kvadratroten av antallet.",
  "substrat": "Stoffet et enzym virker på.",
  "sympatrisk artsdanning": "Artsdanning på samme sted, uten fysisk skille.",
  "templattråd": "DNA-tråden som RNA-polymerasen leser.",
  "testkrysning": "Krysning med en homozygot recessiv for å finne en ukjent genotype.",
  "tetthetsavhengig": "Om en faktor som virker sterkere jo flere det er.",
  "tetthetsuavhengig": "Om en faktor som rammer likt uansett hvor mange det er.",
  "tilbakekobling": "At en virkning påvirker sin egen årsak og forsterker eller demper den.",
  "tilpasning": "Arvelig egenskap som er blitt vanlig fordi den gav flere avkom i miljøet.",
  "transekt": "Linje der man undersøker ruter med jevn avstand.",
  "transgen": "Som har fått et gen fra en annen art.",
  "transkripsjon": "Avskrift av DNA til RNA.",
  "transkripsjonsfaktor": "Protein som fester seg til DNA og styrer om et gen leses.",
  "translasjon": "Oversettelse av mRNA til en kjede av aminosyrer på ribosomet.",
  "triploid": "Med tre kromosomsett i stedet for to.",
  "trisomi": "At det er tre av et kromosom i stedet for to.",
  "tRNA": "RNA som frakter aminosyrer til ribosomet.",
  "trofisk nivå": "Leddet en organisme står på i næringskjeden.",
  "uavhengig variabel": "Det du endrer eller sammenligner i en undersøkelse.",
  "ufullstendig dominans": "At heterozygoten blir en mellomting.",
  "utvalg": "De individene du faktisk måler, og som skal si noe om resten.",
  "vekstrate": "Hvor stor andel en bestand øker med per tid når det er god plass.",
  "Vmaks": "Den høyeste farten en bestemt mengde enzym kan ha.",
  "X-bundet": "Om gener på X-kromosomet.",
  "árbediehtu": "Samisk tradisjonell kunnskap, lært gjennom bruk over generasjoner."
};
bok("biologi-2", {
  navn: "Biologi 2", under: "Elva i konvolutten", fag: ["biologi"], trinn: 13, sett: ["bio-2"], tegn: ["natur", "dyr", "celle", "jord"], v: V, forside,
  om: "En fredag i juni 2024 stenges laksefisket i 33 norske elver. Laksen kommer ikke hjem, og ingen vet sikkert hvorfor. Men i et arkiv ligger det tusenvis av små papirkonvolutter med lakseskjell, sendt inn av folk som fisket.\n\nBoka stiller konvoluttene ett spørsmål i hvert kapittel, og svarene er ekte. Underveis lærer du biologien på VG3: metode og statistikk, enzymer, celleånding og fotosyntese, gener og genteknologi, arv, evolusjon, feltarbeid, forvaltning og de store kretsløpene. Til slutt møter du et helt øvingssett til eksamen, og spørsmålet boka har spart på: Hva er egentlig en laks?",
  bruk: "Boka har ti kapitler. De ni første følger læreplanen i biologi 2. Hver del begynner med forklaringer og eksempler og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», der du må finne ut hva oppgavene handler om. Det tiende kapitlet har et øvingssett til skriftlig eksamen med løsninger, et eksempel på muntlig-praktisk eksamen og slutten på historien om laksen. Fasiten står bakerst, sammen med en ordliste.\n\nPå eksamen har du ikke datamaskin. Derfor regner vi for hånd og med enkel kalkulator, og tabellene du trenger, står i boka.\n\n**Hva som er ekte:** Alt om villaksen, elvene, forskningen og lovene. Tall, datoer og sitater er hentet fra forskere og myndigheter, blant andre Vitenskapelig råd for lakseforvaltning, NINA og Lovdata. Tall som endrer seg, har årstall. Boka er skrevet i desember 2026.\n\n**Hva som er funnet på:** Aila, Mathias og Noor, som går i samme biologigruppe, bekken deres og alle målingene de gjør. Også konvoluttene som er tegnet, er fylt ut for boka. Tallene er laget så du kan øve, og de er omtrent slik du kunne ha fått dem selv.",
  ord: ORD
}, () => [

/* ==================== 1 Å FORSKE I BIOLOGI ==================== */
{ navn: "Å forske i biologi", f: skjellfig(),
  laer: ["gjøre en undring om til en problemstilling, en hypotese og en nullhypotese", "begrunne valget mellom forsøk, feltmålinger, arkiv og modell", "regne ut standardavvik og standardfeil, og lese feilfelt riktig", "forklare hva en p-verdi sier, og hva den ikke sier", "drøfte funn så leseren ser hva som er sikkert og hva som er usikkert"],
  inn: [
    `Fredag 21. juni 2024 sendte Miljødirektoratet ut en pressemelding. Laksefisket skulle stanse i 33 elver, og i sjøen, fra svenskegrensen til og med Trøndelag. Stansen gjaldt fra midnatt natt til søndag. «Nå teller rett og slett hver laks», sa direktøren.

Så tidlig i sesongen, og i så mange elver, hadde det aldri skjedd før. Fangstene lå langt under halvparten av det vanlige i mange av elvene der det pleier å komme stor laks. Hvorfor, visste ingen sikkert.

Et sted ligger det likevel spor. Siden 1989 har fiskere i omkring hundre norske elver sendt inn små papirkonvolutter til forskerne. I hver konvolutt ligger noen skjell fra én laks. I Tana, elva som skiller Norge og Finland, har fiskere gjort det samme siden 1972.`,
    { f: konvolutt(KFELT), t: "En skjellkonvolutt. Denne er fylt ut for boka, men feltene er de samme som på de ekte." },
    `Et lakseskjell vokser i takt med fisken, og legger på seg ringer hele livet. I elva er det lite mat, og ringene blir små og tette. I havet blir de brede. Hver vinter går veksten langsommere, og ringene ligger så tett at de blir et mørkt bånd. Figuren øverst viser et skjell fra en laks som var tre vintre i elva og to i havet.

I denne boka stiller vi konvoluttene ett spørsmål i hvert kapittel. Noen av svarene ligger i ringene, noen i arvestoffet i huden som henger ved. De som samlet inn skjellene, kunne ikke vite hva noen kom til å spørre om.

På konvolutten er det felt for elv, dato, lengde, vekt og kjønn. Det er ikke noe felt for hva en laks *er*. Er den en **art**, som det finnes hundretusener av? En **stamme**, som bare finnes i én elv? Eller hører elva selv med, så laksen er et **sted** like mye som et dyr? Det høres kanskje ut som ordkløveri. Men svaret avgjør hva som er borte når en elv blir tom, og om det kan erstattes.`
  ],
  del: [
  { navn: "Fra undring til forsøk", ferd: ["bi2-problemstilling"], antall: [2, 1, 1, 1, 0], inn: [
    { f: stengtkart(), side: true, t: "Sju av de 33 elvene (rødt). Tana har vært stengt siden 2021." },
    `Hvorfor kommer det færre laks tilbake fra havet? Spørsmålet er viktig, og det er umulig å svare på. Det er for vidt.

En **problemstilling** er avgrenset. Den sier hva som skal *sammenlignes*, og hva som skal *måles*. «Vokser laksen dårligere i havet nå enn før?» er på vei. «Er laksen kortere etter den første vinteren i havet når den gikk ut etter 2005, enn når den gikk ut før?» kan besvares med et mål og en gammel konvolutt.

### Flere hypoteser på en gang

En **hypotese** er et mulig svar som kan vise seg å være feil. Har du bare én, er det lett å bli glad i den. Skriv ned flere, og si hva hver av dem *forutsier*:`,
    { tab: [["Hypotese", "Da venter vi å se …"], ["Det er mindre mat i havet.", "Mindre vekst det første året, hos laks fra mange elver samtidig."], ["Lakselus dreper smolten på vei ut.", "Størst tap i fjorder med mye lus. Behandlet smolt klarer seg bedre."], ["Rømt oppdrettslaks har endret stammene.", "Størst tap i elver med mye innblanding."], ["Det fiskes for mye.", "Mange kommer hjem, men for få blir igjen og gyter."]], t: "Hypoteser som gir ulike forutsigelser, kan skilles fra hverandre. De utelukker ikke hverandre: Alle fire kan være litt riktige." },
    `### Nullhypotesen

Statistikk virker baklengs. Vi kan sjelden regne ut hvor sannsynlig en hypotese er. Derimot kan vi regne ut hvor sannsynlige *målingene* er hvis det ikke er noen forskjell i det hele tatt. Påstanden om ingen forskjell kalles **nullhypotesen**, $H_0$.

Er målingene svært usannsynlige under nullhypotesen, **forkaster** vi den. Er de ikke det, kan vi ikke forkaste den. Da har vi ikke vist at nullhypotesen er sann. Vi har bare ikke funnet noe som taler sterkt nok mot den.

### Et forsøk med 657 624 fisk

Hvordan finner man ut om lus dreper laks ute i havet, der ingen kan se det? I Norge har forskere gjort det slik: De tar **smolt**, ungfisk som er klar for havet, fra samme klekkeri. Halvparten får medisin mot lus. Så slippes alle samtidig og merkes, slik at man kan se hvem som kommer tilbake.`,
    { f: lusforsok(), t: "Alt er likt for de to gruppene, bortsett fra medisinen." },
    { regel: "**Uavhengig variabel:** det du bestemmer. *Medisin eller ikke.*\n\n**Avhengig variabel:** det du måler. *Andelen som kommer tilbake.*\n\n**Kontrollerte variabler:** det som holdes likt. *Opphav, størrelse, elv og dato.*\n\n**Kontrollgruppe:** får alt unntatt det du undersøker.\n\n**Gjentak (replikater):** det samme gjort flere ganger, så du ser hvor mye naturen varierer av seg selv.", navn: "Delene av et forsøk" },
    `Vannet, været, rovfisken og maten varierer voldsomt fra år til år. Det gjør ingenting her, for begge gruppene møter det samme havet. Det er hele poenget med en kontrollgruppe: Den bærer alt du ikke har tenkt på.

Forsøket ble gjentatt 118 ganger mellom 1996 og 2011, i ulike elver og år. Til sammen 657 624 fisk ble sluppet, og 3989 ble funnet igjen. Forskerne slo sammen alle forsøkene i en **metaanalyse**. Sjansen for å komme tilbake var 1,18 ganger så stor for behandlet smolt, med en usikkerhet fra 1,07 til 1,30.`,
    { eks: "Hva betyr 1,18? Regn om til fisk, og si om tallet er stort eller lite.", navn: "Fra forholdstall til fisk", los: ["**Alle sammen:** $\\frac{3989}{657\\,624} \\approx 0{,}0061$. Omtrent 61 av 10 000 kom tilbake.", "**Del på gruppene.** Er gruppene like store, og $k$ er andelen i kontrollgruppen, blir snittet $\\frac{k + 1{,}18k}{2} = 1{,}09k = 0{,}61\\,\\%$. Da er $k \\approx 0{,}56\\,\\%$.", "**Behandlet:** $1{,}18 \\cdot 0{,}56\\,\\% \\approx 0{,}66\\,\\%$.", "**Per 10 000 smolt:** 56 uten medisin og 66 med. Ti fisk høres lite ut, men det er 18 % flere som kommer hjem.", "**Er det sikkert?** Usikkerheten går fra 1,07 til 1,30. Den inneholder ikke 1,00, som ville betydd «ingen forskjell»."] },
    `Så kom det mest interessante. I år da mange kom tilbake også uten medisin, hjalp medisinen nesten ikke. I år da få kom tilbake, var tallet 1,7. Lus er altså verst for laks som har det vanskelig fra før. Svaret på «dreper lus laks?» er ikke ja eller nei, men *når* og *hvor mye*.

### Når noe tredje gjemmer seg

Forsøk er dyre, og noen er umulige. Da må vi observere, og da finner vi **korrelasjoner**: To ting varierer sammen. Fjorder med mye lus har ofte lite laks. Men slike fjorder har også mye oppdrett, og derfor flere rømte fisk, og ofte vannkraft i elvene. En årsak som ligger bak begge deler, kalles en **bakenforliggende variabel**.`,
    { tenk: "En student foreslår å teste medisinen slik: Smolten i 2024 får medisin, smolten i 2025 får ikke, og så sammenlignes de to årene. Det er mye enklere enn å dele i to. Hva er galt?", svar: "Da endres to ting på en gang: medisinen og året. Var 2025 et dårligere år i havet, ser medisinen ut til å virke selv om den ikke gjør det. Begge gruppene må ut samtidig." },
    { feil: "Mange skriver at et forsøk uten forskjell er mislykket.", rett: "Det er et resultat. Hadde ingen fortalt om årene da medisinen ikke virket, ville alle trodd at lus alltid betyr like mye. At bare «vellykkede» forsøk blir publisert, er et kjent problem i forskning." }
  ], oppg: [
    { grad: 1, sp: "Sett navn på delene i luseforsøket: uavhengig variabel, avhengig variabel, kontrollert variabel eller gjentak.\na) om smolten får medisin\nb) hvor mange som kommer tilbake\nc) at begge gruppene slippes samme dag\nd) at det ble gjort 118 ganger", svar: "a) uavhengig variabel\nb) avhengig variabel\nc) kontrollert variabel\nd) gjentak" },
    { grad: 2, sp: "Gjør undringen om til en problemstilling som sier hva som skal sammenlignes, og hva som skal måles.\na) Er det dårligere luft ved veien?\nb) Trives bier i byen?", svar: "For eksempel:\na) Er det færre lavarter på trestammer 10 meter fra veien enn 200 meter fra veien?\nb) Hvor mange humler besøker et kløverfelt på 1 m² i løpet av ti minutter i en park i byen, sammenlignet med en eng utenfor byen?" },
    { grad: 3, sp: "En oppdretter sier: «Medisinen gav 10 flere fisk per 10 000. Det er en tidels prosent. Lus er ikke et problem.» En elveeier sier: «Medisinen gav 18 % mer laks.» Bruk tallene i eksemplet. Hvem har rett?", svar: "Begge tallene stemmer. 0,66 % − 0,56 % = 0,10 prosentpoeng, og $\\frac{0{,}66}{0{,}56} \\approx 1{,}18$. Det første er forskjellen i prosentpoeng av alle som slippes, det andre er den relative forskjellen blant dem som kommer hjem.\nFor en elv er det den relative forskjellen som teller, for elva lever av dem som kommer hjem. Men tallet er et gjennomsnitt: Noen år var det mye større, andre år nær null. En god drøfting oppgir begge tallene." },
    { grad: 4, sp: "Medisinen virker noen uker. Smolten kan altså få lus senere. I tillegg er smolten fra klekkeri, og den overlever dårligere enn vill smolt. Drøft hvilken vei hver av disse to svakhetene trekker resultatet når vi vil vite hva lus gjør med *vill* laks.", svar: "At medisinen slutter å virke, gjør at gruppene blir likere. Da blir virkningen av lus *undervurdert*.\nKlekkerismolt overlever dårligere. Siden medisinen hjalp mest når overlevelsen var lav fra før, kan virkningen være *overvurdert* sammenlignet med sterk, vill smolt.\nDe to trekker hver sin vei, og vi vet ikke hvilken som er størst. Derfor bør tallet 1,18 brukes som et anslag for klekkerismolt, ikke som fasit for all laks." },
    { grad: 5, sp: "Du skal undersøke om skygge fra trær gjør at det er flere døgnfluelarver i en bekk. Skriv problemstilling, hypotese, nullhypotese, variabler, hvor mange steder du vil måle, og en bakenforliggende variabel som kan lure deg. Forklar hvordan du ville tatt høyde for den.", svar: "Eksempel. Problemstilling: Er det flere døgnfluelarver per kvadratmeter på strekninger med trær langs bredden enn på åpne strekninger?\nHypotese: Det er flere larver der det er trær, fordi vannet er kaldere og bladene er mat for smådyr.\nNullhypotese: Det er like mange larver på begge typer strekninger.\nUavhengig: trær eller ikke. Avhengig: larver per m². Kontrollert: dybde, strøm, bunntype, dato, tid per prøve.\nSteder: minst fem strekninger av hver type, gjerne i ulike bekker, og flere prøver på hver.\nBakenforliggende variabel: Åpne strekninger ligger ofte ved jorder, og avrenning av gjødsel kan være det som virker. Mål nitrat i vannet, eller velg par av strekninger der jordbruket er likt, men trærne er ulike." }
  ] },

  { navn: "Tall som spriker", ferd: ["bi2-dataanalyse"], antall: [2, 1, 1, 1, 1], inn: [
    `Aila, Mathias og Noor går i samme biologigruppe. De får seksten gamle skjell å måle på. Halvparten er fra laks som gikk ut i havet i årene 2000–2003, resten fra 2008–2011. Spørsmålet er om fisken vokste dårligere den første tiden i havet.

Men fisken er borte. Alt de har, er skjellet og lengden som står på konvolutten.`,
    { regel: "Skjellet vokser omtrent like fort som fisken. Er skjellet $R$ langt fra midten til kanten, og $r$ langt til en vinterring, var fisken\n\n$$\\text{lengde da} = \\text{lengde nå} \\cdot \\frac{r}{R}$$", navn: "Å regne seg bakover i et skjell" },
    { eks: "En laks var 74 cm da den ble fanget. Skjellet måler 3,7 mm fra midten til kanten, og 2,4 mm til den første vinterringen i havet. Hvor lang var laksen da?", navn: "Lengden etter første vinter", los: ["**Forholdet på skjellet:** $\\frac{2{,}4}{3{,}7} \\approx 0{,}649$.", "**Samme forhold på fisken:** $74 \\text{ cm} \\cdot 0{,}649 \\approx 48 \\text{ cm}$.", "**Hva har vi antatt?** At skjellet og fisken vokser i takt. Det stemmer godt, men ikke helt. Feilen er den samme for alle fiskene, så den ødelegger ikke sammenligningen mellom to grupper."] },
    { f: skprikker(), t: "Målingene er laget for boka. Snittene ligger nær det forskere har funnet hos laks fra Sørvestlandet." },
    `### Hvor mye spriker det?

Snittet er 48 cm før og 42 cm etter. Det holder ikke som svar, for gruppene overlapper. **Standardavviket** $s$ forteller hvor langt målingene vanligvis ligger fra snittet $\\bar{x}$:

$$s = \\sqrt{\\frac{\\sum (x - \\bar{x})^2}{n - 1}}$$

Vi deler på $n - 1$ fordi avvikene måles fra utvalgets *eget* snitt. Det ligger alltid litt nærmere målingene enn det sanne snittet gjør. Uten den lille rettelsen ville spredningen blitt anslått for liten.`,
    { eks: "Regn ut standardavviket for den første gruppen: 44, 46, 47, 48, 48, 49, 50, 52 cm.", navn: "Standardavvik for hånd", los: ["**Snitt:** $\\frac{384}{8} = 48$.", "**Avvik fra snittet:** −4, −2, −1, 0, 0, 1, 2, 4. Summen skal bli null. Den er en gratis kontroll.", "**Kvadrer og legg sammen:** $16 + 4 + 1 + 0 + 0 + 1 + 4 + 16 = 42$.", "**Del på $n - 1$:** $\\frac{42}{7} = 6$.", "**Kvadratroten:** $s = \\sqrt{6} \\approx 2{,}4$ cm. Den andre gruppen gir på samme måte $s = \\sqrt{\\frac{82}{7}} \\approx 3{,}4$ cm."] },
    `Er målingene **normalfordelte**, altså formet som en klokke rundt snittet, ligger omtrent 68 % innenfor ett standardavvik og 95 % innenfor to. Med 48 ± 2,4 cm ventet vi altså at 95 % av fiskene fra den første perioden var mellom 43 og 53 cm.

### Hvor sikkert er snittet?

Standardavviket sier hvor ulike *fiskene* er. Det blir ikke mindre av å måle flere fisk, for fiskene blir ikke likere av det. Hvor sikkert *snittet* er, står i **standardfeilen**:

$$SE = \\frac{s}{\\sqrt{n}}$$

For den første gruppen er den $\\frac{2{,}45}{\\sqrt{8}} \\approx 0{,}87$ cm. Det sanne snittet ligger med omtrent 95 % sikkerhet innenfor to standardfeil, altså 48,0 ± 1,7 cm. (To er en tommelfingerregel som passer best for større utvalg. Med bare åtte fisk er spennet egentlig litt bredere.) Skal du halvere usikkerheten, må du måle fire ganger så mange, for det er kvadratroten av $n$ som teller.`,
    { f: sdsefig(), t: "De samme tallene med to slags feilfelt. Figurteksten må si hvilket du har brukt." },
    { feil: "Mange velger det korteste feilfeltet fordi det ser best ut.", rett: "Standardavviket viser hvor ulike individene er. Standardfeilen viser hvor sikkert snittet er. Begge er riktige, men de svarer på hvert sitt spørsmål. Uten forklaring er feilfeltet verdiløst." },
    `### Kan det være flaks?

Tenk deg at årene ikke betyr noe. Da er det tilfeldig hvilke åtte av de seksten fiskene som havnet i hvilken gruppe. Åtte av seksten kan velges på 12 870 måter. Et dataprogram gikk gjennom alle, og bare 32 av dem gir en forskjell på 6 cm eller mer. Det er 0,25 %.

Dette tallet er **p-verdien**: sannsynligheten for å få minst så stor forskjell hvis nullhypotesen er sann. Her er $p \\approx 0{,}0025$. Grensen settes gjerne på 0,05. Er p mindre, kalles forskjellen **signifikant**, og nullhypotesen forkastes.`,
    { regel: "**Signifikant** betyr at forskjellen neppe er tilfeldig. Det betyr *ikke* at den er stor eller viktig.\n\n$p = 0{,}03$ betyr *ikke* at det er 97 % sannsynlig at hypotesen din er riktig.\n\nSpør alltid om begge deler: Er forskjellen sikker? Og er den stor nok til å bety noe for dyret?", navn: "Hva p-verdien sier" },
    { tenk: "Noor tester om laksens lengde henger sammen med 20 ulike ting: månefase, ukedag, bokstaven elvenavnet begynner på, og 17 andre. Én av dem gir p = 0,04. Er det et funn?", svar: "Nei, ikke uten videre. Med grensen 0,05 slår tilfeldighetene til i én av tjue tester. Tester du 20 ting som ikke betyr noe, er sjansen $1 - 0{,}95^{20} \\approx 64\\,\\%$ for minst ett falskt «funn». Hypotesen må være bestemt før du ser på tallene, eller prøves på nytt med nye data." },
    `### Det ekte svaret

I 2022 kom studien som gjorde dette på ordentlig, med 52 384 skjell fra 180 norske elver. Laks fra Sørvestlandet målte i snitt 47,9 cm etter den første vinteren i havet før forandringen, og 41,2 cm etter. På Sørøstlandet falt lengden fra 45,7 til 41,4 cm. Den falt ikke litt for hvert år. Den falt brått, fra 2004 til 2005, og ble liggende lavt.

Fiskerne som la skjellene i konvolutten i 1995, trodde kanskje at noen ville vite hvor gammel fisken var. De hadde laget en måling av hele Norskehavet.`
  ], oppg: [
    { grad: 1, sp: "Finn gjennomsnitt, median og variasjonsbredde for disse skjellbreddene i millimeter: 2,8 · 3,1 · 3,1 · 3,4 · 5,1. Hvilken av verdiene trekker snittet opp?", svar: "Snitt: $\\frac{17{,}5}{5} = 3{,}5$ mm. Median: 3,1 mm. Variasjonsbredde: 5,1 − 2,8 = 2,3 mm.\n5,1 mm trekker snittet opp. Medianen merker den nesten ikke." },
    { grad: 2, sp: "En laks er 90 cm lang. Skjellet måler 4,5 mm fra midten til kanten. Avstanden til ringen der den gikk ut i havet, er 0,7 mm, og til første vinter i havet 2,2 mm. Hvor lang var laksen begge gangene?", svar: "Ut i havet: $90 \\cdot \\frac{0{,}7}{4{,}5} = 14$ cm.\nEtter første vinter: $90 \\cdot \\frac{2{,}2}{4{,}5} = 44$ cm." },
    { grad: 3, sp: "Seks laksunger veier 12, 14, 15, 17, 18 og 20 gram. Regn ut gjennomsnitt, standardavvik og standardfeil. Hvor mange unger måtte du veid for å få standardfeilen ned til omtrent 0,6 gram?", svar: "Snitt: $\\frac{96}{6} = 16$ g. Kvadratsum: $16 + 4 + 1 + 1 + 4 + 16 = 42$. $s = \\sqrt{\\frac{42}{5}} = \\sqrt{8{,}4} \\approx 2{,}9$ g.\n$SE = \\frac{2{,}9}{\\sqrt{6}} \\approx 1{,}2$ g.\nHalv standardfeil krever fire ganger så mange: 24 unger." },
    { grad: 4, sp: "En avis skriver: «Forskere har bevist at varmere vann gir mindre laks (p = 0,03).» Skriv setningen om så den er riktig, og forklar hva som var galt med den. Finn minst tre ting.", svar: "Eksempel: «I undersøkelsen var laksen kortere i år med varmere vann. Forskjellen er neppe tilfeldig (p = 0,03), men studien viser ikke alene at varmen er årsaken.»\n- «Bevist» er for sterkt. Dataene støtter en hypotese.\n- «Gir» sier at det er en årsak. En korrelasjon kan skyldes noe tredje, for eksempel mindre dyreplankton.\n- «Mindre laks» kan bety både kortere fisk og færre fisk.\n- p-verdien sier ikke hvor stor forskjellen er, og den burde vært oppgitt." },
    { grad: 5, sp: "Mathias sier: «Vi målte bare laks som kom tilbake til elva. De som døde i havet, er ikke med.» Drøft hva det betyr for konklusjonen om at laksen vokser dårligere. Kan det sanne fallet være større eller mindre enn det vi måler?", svar: "Utvalget består av overlevere. Dette kalles utvalgsskjevhet.\nHvis små fisk dør oftere, mangler de minste i begge gruppene. Er det blitt farligere å være liten etter 2005, mangler det *flere* små nå enn før. Da er snittet blant overleverne trukket opp, og det sanne fallet er *større* enn målt.\nDet motsatte er også tenkelig: Dør store fisk oftere etter 2005, for eksempel fordi de tas av fiske, er fallet overdrevet.\nEn god drøfting sier hva som er mest rimelig, og hvordan det kan prøves: Fang unglaks ute i havet, og sammenlign skjellene deres med skjellene fra dem som kom hjem." }
  ] },
  { navn: "Velge metode", km: "KM6291", inn: [
    `Et forsøk er ofte best når du vil vite om noe er en *årsak*. Men ingen kan gjøre et forsøk med Norskehavet. Vi har bare ett, og det finnes ingen kontroll.

Biologer har derfor flere måter å finne ut ting på, og en god drøfting begynner med å si hvorfor du valgte den du valgte.`,
    { tab: [["Metode", "Styrke", "Svakhet"], ["**Forsøk:** smolt med og uten medisin", "Skiller årsak fra tilfeldig sammenheng", "Kunstig. Gjelder kanskje ikke vill fisk"], ["**Felt:** telle laks på gyteplassen", "Ekte forhold", "Mye varierer samtidig"], ["**Arkiv:** skjell siden 1970- og 80-tallet", "Ser tilbake i tid", "Du kan ikke velge hva som ble samlet"], ["**Modell:** regne på bestanden", "Kan prøve det som ikke har skjedd", "Er ikke bedre enn antagelsene"]], t: "Fire måter å vite noe på. De beste svarene kommer når flere av dem peker samme vei." },
    `### Hva mønsteret utelukker

Skjellene viste at laksen brått vokste dårligere fra 2005. Hva kan det skyldes? Uten et forsøk kan du likevel komme langt, hvis du spør: *Hvor* skjedde det, og *når*?

- Det skjedde samtidig i elver over hele Sør- og Midt-Norge. Da kan det ikke skyldes noe i én elv, som et kraftverk eller et utslipp.
- Det skjedde brått. Da passer det dårlig med noe som øker litt hvert år.
- Det gjaldt lengden i *havet*. Da må årsaken trolig ligge der.

Forskerne lette så etter noe som hadde endret seg brått i Norskehavet omtrent samtidig. De fant det: Det kom mindre kaldt, arktisk vann inn, våren ble varmere der smolten svømmer ut, og mengden dyreplankton falt til omtrent det halve. Noen år senere ble også makrellen i samme hav mindre.

Dette er ikke et bevis. Men det er en kjede der hvert ledd kunne ha brutt sammen, og ingen av dem gjorde det.`,
    { f: flytkort([["mindre arktisk\nvann", "#c3dce8"], ["mindre\ndyreplankton", "#dcead4"], ["mindre mat\nfor smolten", "#fdf0c8"], ["kortere fisk,\nsmale ringer", "#f6dccb"]], { h: 78 }), t: "Den mest sannsynlige forklaringen på det brå fallet i 2005. Pilene er hypoteser." },
    `### Hvem havnet i utvalget?

Et **utvalg** er dem du faktisk måler. Alt du sier om resten av bestanden, bygger på at utvalget ligner den. Skjellene er samlet av folk som fisket. Fisker de med grove garn, tar de mest stor laks. Fiskes det bare i juli, mangler laksen som kom i mai. Sender noen bare inn skjell fra fisk de er stolte av, er de små borte.

Det beste er et **tilfeldig utvalg**, der alle har like stor sjanse for å komme med. Går det ikke, må du kjenne skjevheten og si hvilken vei den trekker. Er skjevheten den *samme* hele tiden, kan du likevel sammenligne år med år.`,
    { regel: "**Tilfeldige feil** går litt opp og litt ned: Linjalen legges ikke likt hver gang. Flere målinger hjelper.\n\n**Systematiske feil** går samme vei hver gang: Vekten viser alltid 2 gram for mye. Flere målinger hjelper *ikke*.\n\nEn måling er **pålitelig** (*reliabel*) når du får omtrent det samme om igjen. Den er **gyldig** (*valid*) når den måler det du faktisk lurer på. Den kan være pålitelig uten å være gyldig.", navn: "To slags feil og to krav" },
    `### Å lese en forskningsartikkel

Du trenger ikke å forstå alt. Les i denne rekkefølgen:

1. **Sammendraget:** Hva fant de?
2. **Figurene:** Ser du det samme selv? Hva er feilfeltene?
3. **Metoden:** Hvor mange, hvor, når? Fantes det en kontroll?
4. **Drøftingen:** Hva sier de selv er usikkert?
5. **Til slutt:** Hvem betalte, og har noen andre funnet det samme?

En artikkel i et vitenskapelig tidsskrift er **fagfellevurdert**: Andre forskere har lest den kritisk før den kom ut. Det luker bort mye, men ikke alt. Et **forhåndstrykk** (*preprint*) er lagt ut før vurderingen. Det kan være like godt, men ingen har kontrollert det ennå.`,
    { regel: "1. **Svar** på problemstillingen med tall og usikkerhet.\n2. **Forklar** funnet med biologi: Hva er mekanismen?\n3. **Andre forklaringer:** Hva mer kan gi det samme resultatet?\n4. **Den viktigste svakheten**, og hvilken vei den trekker.\n5. **Rekkevidde:** Hvem og hva gjelder det for?\n6. **Neste steg:** Hvilken måling ville skilt forklaringene fra hverandre?", navn: "Oppskrift på en drøfting" },
    { les: "Aila drøfter skjellmålingene", av: "utkast til rapport, laget for boka", tekst: "Laksen som gikk ut i 2008–2011, var i snitt 6,0 cm kortere etter den første vinteren i havet enn laksen fra 2000–2003 (42,0 mot 48,0 cm, åtte fisk i hver gruppe). Bare 0,25 % av alle tilfeldige delinger av fiskene gir så stor forskjell. Vi forkaster derfor nullhypotesen.\n\nEn rimelig forklaring er at det var mindre mat i havet. Fisk som spiser mindre, legger på seg færre og smalere ringer. Det kan også være at laksen kom ut til feil tid, da maten alt var borte. Det ville gitt samme lengde, men andre avstander mellom de første ringene.\n\nDen viktigste svakheten er at vi bare har fisk som overlevde og ble fanget. Døde de minste oftere etter 2005, er forskjellen egentlig større enn vi fant. Vi har også lest av ringene selv, og vi visste hvilket år konvolutten var fra. Neste gang bør en annen måle uten å se årstallet.\n\nVi har skjell fra én elv. Resultatet sier ikke noe om resten av landet, men det passer med en studie av 180 elver." },
    { gjor: "**Les et skjell selv.** Du trenger et stykke fersk laks med skinn, en lupe eller et mikroskop og to objektglass.\n\n1. Skrap løs noen skjell med en smørekniv og skyll dem i vann.\n2. Legg to–tre skjell mellom glassene mens de er våte, og la dem tørke flate.\n3. Se på dem med svak forstørrelse. Finn midten, og tell mørke bånd utover.\n\nLaks fra butikken er nesten alltid oppdrettslaks. Den får mat hele året, så ringene ligger jevnt, og vinterbåndene er vanskelige å se. Slik kjenner forskerne igjen rømt laks. Vask kniven, benken og hendene etterpå.", navn: "Prøv selv" }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode passer best: forsøk, feltmåling, arkiv eller modell?\na) Hvor mye varmere var innsjøen i 1950 enn nå?\nb) Hindrer et nytt gjødselslag at frø spirer?\nc) Hvor mange orrfugl spiller på myra i år?\nd) Hva skjer med bestanden hvis vi fisker dobbelt så mye?", svar: "a) arkiv (gamle målinger eller bunnprøver)\nb) forsøk\nc) feltmåling\nd) modell" },
    { grad: 2, sp: "En klasse vil vite hva elevene på skolen spiser til lunsj. De spør alle som står i kantinekøen klokka tolv. Hvem mangler i utvalget, og hvilken vei trekker det svaret?", svar: "De som har matpakke, de som går ut og kjøper mat, og de som ikke spiser lunsj, mangler. Svaret vil si at flere kjøper mat i kantina enn det som er sant. Et tilfeldig trekk fra klasselistene ville vært bedre." },
    { grad: 3, sp: "Veksten falt samtidig i mange elver. Hvilken av disse forklaringene svekkes mest av det, og hvorfor?\na) kaldere vann fra et kraftverk i én av elvene\nb) mindre dyreplankton i Norskehavet\nc) mer makrell som spiser det samme som laksen", svar: "a) svekkes mest. Et kraftverk i én elv kan ikke gi mindre vekst hos laks fra andre elver, og det var veksten i havet som falt.\nb) og c) passer begge med mønsteret. De kan til og med virke sammen. For å skille dem trenger vi tall for makrellen i de samme årene." },
    { grad: 4, sp: "Les drøftingen til Aila. Finn stedet for hvert av de seks punktene i oppskriften. Hvilket punkt er svakest dekket, og hva ville du ha lagt til?", svar: "1 Svar: første avsnitt. 2 Mekanisme: «Fisk som spiser mindre …». 3 Andre forklaringer: at laksen kom ut til feil tid. 4 Svakhet: bare overlevere, med retning. 5 Rekkevidde: én elv. 6 Neste steg: en annen måler uten å se årstallet.\nNeste steg er svakest når det gjelder forklaringene: Det bedrer målingen, men skiller ikke lite mat fra feil tidspunkt. Hun kunne foreslått å måle avstanden mellom de aller første ringene i havet, eller sammenligne med mengden dyreplankton de samme årene." },
    { grad: 5, sp: "En forsker foreslår: «Slutt å samle skjell. Vi har målestasjoner, kameraer og DNA-analyser nå. Skjellarkivet er gammeldags, koster penger og er samlet av amatører.» Skriv et svar på 120–150 ord som tar med det beste argumentet for forslaget og to argumenter imot.", svar: "Eksempel: «Det stemmer at skjellprøvene har svakheter. De er samlet av folk som fisker på ulike måter, og utvalget er ikke tilfeldig. Kameraer teller alle fiskene som passerer, også dem ingen fanger. Likevel vil jeg beholde arkivet. For det første er det en tidsserie. Et kamera fra i dag sier ingenting om 1995, og hvis vi bytter metode, kan vi ikke lenger sammenligne nå med før. For det andre vet vi ikke hva vi kommer til å lure på. Ingen som sendte inn skjell på 1980-tallet, tenkte på DNA. Et kamera svarer bare på det det er laget for. Et skjell kan svare på nye spørsmål. Den beste løsningen er å bruke begge deler i noen år, slik at vi kan regne om fra den ene til den andre.»\nEt godt svar gjengir motargumentet slik at den som mener det, ville vært fornøyd." }
  ] },

  { navn: "Test deg selv", km: "KM6291", inn: [
    `Her er oppgavene blandet, og det står ikke hvilken del de hører til. Spør først hva slags spørsmål det er.`,
    { tab: [["Ser du …", "tenk på …"], ["«påvirker», «fører til»", "årsak eller sammenheng? Kontroll?"], ["± og streker på figuren", "standardavvik eller standardfeil?"], ["«signifikant», p", "sikkerhet, ikke størrelse"], ["«vi fant ikke»", "hvor mange ble målt?"], ["«de som kom tilbake»", "hvem mangler i utvalget?"]] },
    { eks: "To klasser har målt hvor høyt bønneplanter vokser med og uten gjødsel. Klasse A har fem planter i hver gruppe og får en forskjell på 6 cm med p = 0,09. Klasse B har femti i hver gruppe og får en forskjell på 1 cm med p = 0,01. Hvilken klasse har vist at gjødselen er verdt å kjøpe?", navn: "Slik tenker du når tallene drar i hver sin retning", los: ["**Hva spør de om?** «Verdt å kjøpe» handler om størrelsen, ikke bare om sikkerheten.", "**Klasse A:** Forskjellen er stor, men usikker. Med fem planter kan flaks gi 6 cm.", "**Klasse B:** Forskjellen er sikker, men liten. Det er neppe tilfeldig, men 1 cm betyr kanskje ingenting for den som dyrker.", "**Motsier de hverandre?** Nei. Den sanne forskjellen kan være 1–2 cm, og A kan ha hatt flaks.", "**Svar:** Ingen av dem. B viser at gjødselen virker litt. Vil vi vite om den er verdt prisen, må A gjøre forsøket på nytt med flere planter."] },
    `### Å lese et skjell

Noor får en konvolutt der feltene er visket ut av vann. Bare skjellet er igjen. Hun kan likevel si mye om fisken, hvis hun leser i riktig rekkefølge:

1. **Finn midten.** Der er skjellet fra da fisken var noen få centimeter lang.
2. **Tell de tette gruppene innerst.** De gir antall vintre i elva.
3. **Finn overgangen** der avstanden mellom ringene brått blir større. Der gikk fisken ut i havet.
4. **Tell de mørke båndene utenfor.** De gir antall vintre i havet.
5. **Se på kanten.** Er ringene ytterst vide, ble fisken fanget om sommeren. Er kanten slitt og ujevn, har fisken vært i elva og gytt før.

Så må hun skrive ned hvor sikker hun er. To personer som leser det samme skjellet, blir ikke alltid enige, og forskere lar derfor flere lese de vanskeligste. Er de uenige, er det i seg selv en måling: Den viser hvor stor lesefeilen er.`,
    { f: treskjell(), t: "Tre skjell fra tre laks. Du får bruk for dem i oppgavene." },
    `### Konvolutten: ringene

Skjellesing er eldre enn oppdrett, DNA-analyser og datamaskiner. I årene 1907–1909 satt zoologen Knut Dahl og leste skjell fra norsk laks. Før det visste nesten ingen hvor gammel en laks var. Livet i havet var «ukjent og gåtefullt», skrev han senere.

Dahl telte ringer. Han fant at laksungene er to til fem år når de går ut, «sørpå yngre, nordpå eldre». Etter én vinter i havet veide laksen fra Vestlandet omtrent 2 kg, etter to vintre 5 kg og etter tre 10 kg. Og laksen i ulike elver var «meget forskjellig både av form og av størrelse».

Han fortalte også om et eldre merkeforsøk. I 1890-årene lot fiskeriinspektør Landmark merke 6708 gytelaks i norske elver. 221 ble fanget igjen. Noen ble tatt i sjøen. De som ble tatt i en elv, hadde nesten alle gått tilbake til den de var merket i.

Så: Hva er en laks? Vi lar de tre svarene stå ved siden av hverandre, og fyller på etter hvert kapittel.`,
    { tab: [["En art", "En stamme", "Et sted"], ["All laks fra Sør- og Midt-Norge fikk dårligere vekst samtidig. De deler hav og skjebne.", "Laksen er lenger i elva i nord enn i sør, og ulik fra elv til elv.", "Merket laks blir nesten alltid funnet igjen i sin egen elv."]], t: "Tre svar, etter kapittel 1." },
    `Legg merke til at de tre svarene ikke motsier hverandre ennå. Laksen kan dele hav med alle andre laks og likevel ha en elv som er dens egen. Det blir vanskeligere når vi må velge: Skal vi redde arten, stammen eller elva først? Og hvis en elv står tom, er det nok å sette ut laks fra en annen?

Før vi kan svare på det, må vi vite hva som holder en laks i live. Neste kapittel begynner i kroppen til en fisk som har sluttet å spise.`
  ], oppg: [
    { grad: 1, sp: "Se på de tre skjellene over. Hvor mange vintre har hver av laksene vært i elva og i havet? Hvilken av dem var trolig størst da den ble fanget?", svar: "A: to vintre i elva og én i havet. B: fire i elva og to i havet. C: tre i elva og tre i havet.\nC var trolig størst, for det er i havet laksen vokser mest. Hvor stor den ble, avhenger også av hvor fort den vokste." },
    { grad: 1, sp: "Skriv nullhypotesen til denne hypotesen: «Karse som får musikk, vokser fortere enn karse som ikke får det.»", svar: "Karse som får musikk, vokser like fort som karse som ikke får det. (Musikk har ingen virkning på veksten.)" },
    { grad: 2, sp: "En gruppe måler 25 blader og får s = 10 mm. Hva er standardfeilen? Hva blir den omtrent hvis de måler 100 blader med samme spredning?", svar: "$\\frac{10}{\\sqrt{25}} = 2$ mm. Med 100 blader: $\\frac{10}{\\sqrt{100}} = 1$ mm. Fire ganger så mange målinger gir halv standardfeil." },
    { grad: 3, sp: "I merkeforsøket fra 1890-årene ble 221 av 6708 laks fanget igjen. Hvor mange prosent er det? Av dem som ble tatt i en elv, var nesten alle tilbake i elva der de var merket. Kan vi være sikre på at de andre 6487 også dro hjem?", svar: "$\\frac{221}{6708} \\approx 3{,}3\\,\\%$.\nNei. De andre ble ikke funnet. De kan ha dødd, mistet merket, blitt fanget uten at noen meldte fra, eller dratt til en annen elv der det var få fiskere. Fiskes det mest i elver der det alt er merket laks, finner man også flest der. Resultatet støtter at laksen vender hjem, men det beviser det ikke alene." },
    { grad: 4, sp: "En kaffeprodusent betaler en studie som viser at de som drikker kaffe, lever lenger. 400 000 mennesker er med, og p < 0,001. Skriv tre kritiske spørsmål, og si for hvert hva som ville gjort deg tryggere.", svar: "Eksempel:\n1. Er det årsak? De som er syke, slutter ofte å drikke kaffe. Tryggere hvis de syke er holdt utenfor, og folk er fulgt over tid.\n2. Hvor stor er forskjellen? Med 400 000 deltakere blir selv en bitteliten forskjell signifikant. Tryggere hvis tallet er oppgitt i år eller prosent.\n3. Hvem betalte? Det gjør ikke resultatet galt, men uvelkomne funn kan ha blitt liggende i skuffen. Tryggere hvis studien var meldt inn på forhånd og andre uten bånd til bransjen har funnet det samme." },
    { grad: 5, sp: "«Nå teller rett og slett hver laks», sa direktøren da elvene ble stengt. Direktoratet stengte uten høring og før de var sikre på hvorfor det kom lite laks. Drøft om det var riktig å stenge da, ut fra det man visste 21. juni 2024. Hva taler for, hva taler imot, og hva slags kunnskap ville ha endret svaret ditt?", svar: "For: Fangstene var langt under halvparten av det vanlige i mange elver, selv om forholdene for fiske var gode. Laks som drepes i juni, kan ikke gyte i oktober, og det kan ikke gjøres om. Å vente til vanlig vurdering i juli kunne vært for sent.\nImot: Laksen kunne være forsinket og ikke borte. Stengingen rammer folk som lever av fisket eller har betalt for det, og den fjerner ikke årsaken hvis den ligger i havet. Uten høring fikk de berørte ikke sagt sitt.\nKunnskap som ville endret svaret: tellinger fra kameraer i elvene, om laksen kom sent i naboland, og hvor nær elvene var målet for gytefisk.\nEt godt svar skiller mellom det som var *kjent* da, og det man vet etterpå, og sier hvilken verdi som veier tyngst." }
  ] }
  ],
  samf: flytkort([["undring", "#e8eef3"], ["hypoteser", "#dbe8f5"], ["metode", "#dcead4"], ["måling", "#fdf0c8"], ["drøfting", "#f6dccb"]], { h: 70 }),
  sam: [
    "En problemstilling sier hva som sammenlignes, og hva som måles. Sett opp flere hypoteser, og skriv ned hva hver av dem forutsier.",
    "Nullhypotesen sier at det ikke er noen forskjell. Statistikken regner ut hvor sannsynlige målingene er hvis den er sann.",
    "En kontrollgruppe møter alt det samme som forsøksgruppen, også det du ikke har tenkt på. Gjentak viser hvor mye naturen varierer.",
    "Standardavviket viser hvor ulike individene er. Standardfeilen $\\frac{s}{\\sqrt{n}}$ viser hvor sikkert snittet er.",
    "$p < 0{,}05$ kalles signifikant. Det betyr at forskjellen neppe er tilfeldig, ikke at den er stor eller viktig.",
    "En korrelasjon kan skyldes en bakenforliggende variabel. Spør hvor og når mønsteret oppstod, og hva det utelukker.",
    "Forsøk viser årsak, feltmålinger viser virkeligheten, arkiv viser fortiden, og modeller viser det som kunne skjedd.",
    "Si alltid hvem som mangler i utvalget, og hvilken vei det trekker svaret."
  ] }
]);
}
