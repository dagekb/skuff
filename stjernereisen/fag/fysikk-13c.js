/* Stjernereisen: fysikk 2, VG3 (relativitet, kvantefysikk, forskning og egne undersøkelser). Formatet står i OPPSKRIFT.md, og planen i plan/fysikk-13.js. */
{
/* ---------- Hjelpere (like i fysikk-13.js, 13b og 13c) ---------- */
const R = String.raw, HEV = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" }, hev = n => [...String(n)].map(c => HEV[c]).join("");
const rs = (x, n = 3) => x ? +x.toPrecision(n) : 0, tier = x => Math.floor(Math.log10(Math.abs(x)) + 1e-9);   // avrundet til n gjeldende siffer, og tierpotensen
// Tall med n gjeldende siffer: g3(0.045) -> «0,0450», g3(5.97e24) -> «5,97 · 10²⁴». f3 er det samme som formel
const siff = (x, n, tex) => { const y = rs(x, n), e = y ? tier(y) : 0; if (e > n || e < -3) { const m = tall(y / 10 ** e, n - 1); return tex ? `${m} \\cdot 10^{${e}}`.replace("−", "-") : `${m} · 10${hev(e)}`; } const s = tall(y, Math.max(0, n - 1 - e)); return tex ? s.replace("−", "-").replace(/\u00a0/g, " ") : s; };
const g3 = x => siff(x, 3), g2 = x => siff(x, 2), f3 = x => siff(x, 3, true), f2 = x => siff(x, 2, true), AV = ["", "", " Svar med to gjeldende siffer.", " Svar med tre gjeldende siffer."];
// Tallsvar med n gjeldende siffer. p = tierpotensen som står ferdig foran enheten. Litt avrunding underveis godtas. hvis: [[galt svar, kommentar], …]
const sv = (x, enhet, { n = 3, p = 0, hvis = [] } = {}) => { const y = x / 10 ** p, u = 10 ** (tier(rs(y, n)) - n + 1), a = Math.abs(y), sl = .006 * a, naer = Math.abs(a / u - Math.floor(a / u) - .5) * u < sl, tol = +(naer ? 1.05 * u : Math.max(.55 * u, .5 * u + sl)).toPrecision(3), svar = rs(y, n), h = {};
  hvis.forEach(([v, t]) => { const q = rs(v / 10 ** p, n); if (isFinite(q) && Math.abs(q - svar) > tol * 1.5) h[tall(q)] = t; }); return { type: "tall", svar, tol, enhet: (p ? `· 10${hev(p)} ` : "") + enhet, ...(Object.keys(h).length ? { hvis: h } : {}) }; };
const M = s => "$" + s + "$", U = s => R`\text{ ${s}}`, st = (t, ...l) => ({ t: t.replace(/\.$/, ":"), f: F.steg(l) });
// Plukker et av oppgavelagene som hører til graden: plan = ["ab", "bc", …], én streng per grad (samme bokstav flere ganger = oftere)
const lag = (n, r, plan, l) => l[r.av([...plan[n - 1]])]();
// Spørsmålsbank: [grader, spørsmål, svar, [gale svar, eller [galt svar, kommentar]], forklaring, { fig, hint }]
const bank = (n, r, l) => { const [, sp, svar, feil, losning, mer = {}] = r.av(l.filter(q => String(q[0]).includes(n))), h = {}, fl = feil.map(x => { if (Array.isArray(x)) { h[x[0]] = x[1]; return x[0]; } return x; }); return { type: "valg", sp, svar, feil: r.trekk(fl, 3), losning, ...mer, ...(mer.fig ? { fig: mer.fig() } : {}), ...(Object.keys(h).length ? { hvis: h } : {}) }; };
// Påstander: [grader, tekst, sann, forklaring]. Blir til sortering, «velg alle» eller «velg den riktige»
const utsagn = (n, r, l, om, former = "abc") => { const m = r.bland(l.filter(q => String(q[0]).includes(n))), ja = m.filter(q => q[2]), nei = m.filter(q => !q[2]), f = r.av([...former]), k = r.hel(2, 3), valgt = f === "a" ? r.bland([...ja.slice(0, k), ...nei.slice(0, 5 - k)]) : f === "b" ? [...ja.slice(0, k), ...nei.slice(0, 5 - k)] : [ja[0], ...nei.slice(0, 3)];
  const losning = valgt.filter(q => f !== "c" || q === ja[0] || q[3]).slice(0, 5).map(q => `**${q[2] ? "Riktig" : "Galt"}:** ${q[1]}${q[3] ? " " + q[3] : ""}`);
  return f === "a" ? { type: "sorter", sp: `Stemmer påstandene om ${om}?`, kurver: ["Stemmer", "Stemmer ikke"], ting: valgt.map(q => [q[1], q[2] ? 0 : 1]), losning } : f === "b" ? { type: "flervalg", sp: `Hvilke påstander om ${om} er riktige? Velg alle som stemmer.`, riktige: valgt.filter(q => q[2]).map(q => q[1]), feil: valgt.filter(q => !q[2]).map(q => q[1]), losning } : { type: "valg", sp: `Hvilken påstand om ${om} er riktig?`, svar: ja[0][1], feil: nei.slice(0, 3).map(q => q[1]), losning }; };
const parene = (r, sp, l, k = 4) => { const v = r.trekk(l, k); return { type: "par", sp, par: v.map(q => [q[0], q[1]]), losning: v.map(q => `${q[0]}: ${q[1]}${q[2] ? ". " + q[2] : "."}`) }; };
const trykkP = (r, bilde, l, mer = {}) => { const [k, sp, los] = r.av(l); return { type: "trykk", bilde, svar: k, sp, losning: los, ...mer }; };
const svaret = (x, enhet, n = 3) => `**Svar: ${siff(x, n)}${enhet ? " " + enhet : ""}.**`;
const runde = (x, d) => Math.round(x * 10 ** d + 1e-9) / 10 ** d, rad = v => v * Math.PI / 180, gr = v => v * 180 / Math.PI, GT = 9.81, stor = s => s[0].toUpperCase() + s.slice(1), f3p = x => f3(x).includes("cdot") ? `(${f3(x)})` : f3(x), kl = s => s.replace(/\*/g, "\\*");   // kl: kodelinje som tekst (stjernene skal vises)
}
