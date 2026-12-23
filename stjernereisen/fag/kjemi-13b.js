/* Stjernereisen: kjemi 2 (VG3), del 2: entropi, Gibbs-energi, syrer og baser, løselighet, katalyse og reaksjonstyper. Formatet står i OPPSKRIFT.md, og planen i plan/kjemi-13.js. */
{
/* ---------- Hjelpere (de samme står i alle filene for kjemi 2) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. Formler mellom ~ og ~ går gjennom kjem().
   Q spørsmål:   grad # spørsmål # svar # feil|feil|feil # forklaring # hint # figur      (en feil kan ha en egen kommentar: «feil ^^ kommentar»)
   B begreper:   ord # forklaring
   T ting som hører til i en kurv: kurv (fra 0) # ting # hvorfor # 1 lett eller 2 vanskeligere
   S påstander:  grad # sann # usann       K rekkefølge: grad # spørsmål # a|b|c|d # hint # forklaring       L setninger: grad # tekst med [riktig|feil|feil] # forklaring # hint
   Figur i en liste: et navn i FIG, eller b:bilde, b:bilde?del (spørsmålstegn), s:molekyl (strekformel), f:molekyl (alle atomene), m:molekyl (modell). «>» foran: bare i løsningen */
const R = String.raw, kj = s => s.replace(/~([^~]+)~/g, (_, x) => kjem(x));
const rader = s => kj(s).trim().split("\n").map(l => l.split("#").map(x => x.trim())), D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1], stor = s => s[0].toUpperCase() + s.slice(1), punktum = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const [, k, id, d] = /^([bsfm]):([^?]+)(?:\?(.*))?$/.exec(f) || []; if (!k) throw new Error("ukjent figur: " + f); return k === "b" ? F.bilde(id, d ? { spor: d } : {}) : k === "m" ? F.molekyl(id) : F.strek(id, { type: k === "f" ? "full" : "strek" }); };
// Tall med n gjeldende siffer: 0,0250 eller 1,8 · 10⁻⁵. gf er det samme som formel
const hev = n => [...String(n)].map(c => ({ "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" }[c])).join(""), rs = (x, n = 3) => +(+x).toPrecision(n), eks = x => x ? Math.floor(Math.log10(Math.abs(x)) + 1e-9) : 0;
const tier = (x, n) => { const e = eks(rs(x, n)); return e < -2 || e > n - 1 && e > 1 ? e : 0; }, gd = (x, n) => tall(rs(x, n), Math.max(0, n - 1 - eks(rs(x, n))));
const gs = (x, n = 3) => { const e = tier(x, n); return e ? gd(x / 10 ** e, n) + " · 10" + hev(e) : gd(x, n); }, gf = (x, n = 3) => { const e = tier(x, n); return (e ? gd(x / 10 ** e, n) + ` \\cdot 10^{${e}}` : gd(x, n)).replace("−", "-"); };
// Utregning linje for linje, der Δ står tett inntil bokstaven
const steg = l => F.steg(l.map(([a, ...b]) => [a.replace(/Δ/g, "\\Delta "), ...b]));
const SIFF = ["", "", "Svar med to gjeldende siffer.", "Svar med tre gjeldende siffer.", "Svar med fire gjeldende siffer."];
/* Regneoppgave: reg(spørsmål, svar, gjeldende siffer (eller "d2" = to desimaler), enhet, [stegene i utregningen], { hint, t: teksten i løsningen, feil: [[tall, kommentar], …], fig, hel: true = ingen tierpotens }).
   Er svaret svært lite eller stort, står tierpotensen ferdig ved siden av svarfeltet */
const reg = (sp, x, n, enhet, linjer, { t = "", feil = [], tol, hel, ...mer } = {}) => {
  const d = String(n)[0] === "d" ? +n[1] : -1, e = d < 0 && !hel ? tier(x, n) : 0, svar = d < 0 ? rs(x / 10 ** e, n) : Math.round(x * 10 ** d) / 10 ** d || 0, T0 = tol !== undefined ? tol : d < 0 ? Math.max(1.15 * 10 ** (eks(svar) - n + 1), Math.abs(svar) * .006) : 1.6 * 10 ** -d;
  const hvis = Object.fromEntries(feil.map(([v, k]) => [rs(v / 10 ** e, d < 0 ? n : 4), k]).filter(([v]) => isFinite(v) && Math.abs(v - svar) > T0 * 1.3).map(([v, k]) => [tall(d < 0 ? v : Math.round(v * 10 ** d) / 10 ** d), k]));
  return { type: "tall", sp: `${sp}\n\n${d < 0 ? SIFF[n] : ["Rund av til et helt tall.", "Rund av til én desimal.", "Rund av til to desimaler.", "Rund av til tre desimaler."][d]}`, svar, tol: +T0.toPrecision(3), ...(enhet || e ? { enhet: (e ? `· 10${hev(e)} ` : "") + (enhet || "") } : {}), hvis, losning: { t: t || "Slik regner du:", f: steg(linjer) }, ...mer };
};
// Formler: ktx("H3O^+") er stoffet som tekst i en formel, kc("H3O^+") er konsentrasjonen [H₃O⁺]
const ktx = s => `\\text{${kjem(s)}}`, kc = s => `[${ktx(s)}]`;
const lesQ = s => rader(s).map(([n, sp, svar, feil, los, hint, fig]) => { const f = D(feil).map(x => x.split("^^").map(y => y.trim())); return { n: +n, sp, svar, feil: f.map(x => x[0]), hvis: Object.fromEntries(f.filter(x => x[1])), los, hint, fig }; });
const lesT = s => rader(s).map(([k, t, h, v]) => ({ k: +k, t, h: h || "", v: +(v || 1) })), lesS = s => rader(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const spmO = (Q, n, r) => { const q = r.av(Q.filter(x => x.n === n)), bak = (q.fig || "")[0] === ">"; return { type: "valg", sp: q.sp, svar: q.svar, feil: r.trekk(q.feil, 3), fig: bak ? undefined : figur(q.fig), losning: bak ? { t: q.los, f: figur(q.fig.slice(1)) } : q.los, hint: q.hint, hvis: q.hvis }; };
const begrepO = (B, n, r, k = r.av([["ord", "ord", "par"], ["ord", "par", "hva"], ["hva", "par"], ["hva", "par"], ["par"]][n - 1])) => {
  if (k === "par") { const l = r.trekk(B, n < 2 ? 3 : n < 4 ? 4 : 5); return { type: "par", sp: "Hvilket ord hører til hvilken forklaring?", par: l.map(x => [x[0], x[1]]), hint: "Ta ordet du er sikrest på først. Da blir det færre igjen å velge mellom.", losning: l.map(x => `**${stor(x[0])}**: ${punktum(x[1])}`).join("\n") }; }
  const [x, ...f] = r.trekk(B, 4), los = `**${stor(x[0])}**: ${punktum(x[1])}`;
  return k === "ord" ? { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:${stor(x[1])}}`, svar: x[0], feil: f.map(y => y[0]), hint: "Finn det viktigste ordet i forklaringen, og tenk på hvor i kjemien det hører hjemme.", losning: los }
    : { type: "valg", sp: `Hva betyr **${x[0]}**?`, svar: stor(x[1]), feil: f.map(y => stor(y[1])), hint: "Se om du kjenner igjen en del av ordet.", losning: los };
};
/* Ting i kurver. T = { sp: "Hva er dette?", kurver: ["Årsak", "Virkning"], hva: ["årsaker", "virkninger"] (brukes i «Velg alle …»), hint, ting: lesT(…), fra og til: grad, enkel: true hvis «alle som er …» ikke passer, utvalg: antall kurver om gangen } */
const sortO = (t0, n, r) => {
  let t = t0; if (t0.utvalg) { const v = r.trekk(t0.kurver.map((_, i) => i), t0.utvalg); t = { ...t0, kurver: v.map(i => t0.kurver[i]), hva: t0.hva && v.map(i => t0.hva[i]), ting: t0.ting.filter(x => v.includes(x.k)).map(x => ({ ...x, k: v.indexOf(x.k) })) }; }
  const l = n < 3 ? t.ting.filter(x => x.v < 2) : t.ting, m = t.kurver.length, hv = x => `«${x.t}»: **${t.kurver[x.k]}**${x.h ? ". " + punktum(x.h) : "."}`, hva = t.hva || t.kurver.map(k => k[0].toLowerCase() + k.slice(1));
  const k = t.enkel ? r.av(["valg", "sorter"]) : r.av([["valg", "valg", "sorter"], ["valg", "sorter", "sorter"], ["sorter", "sorter", "alle"], ["sorter", "alle", "ut"], ["sorter", "alle", "ut", "ut"]][n - 1]);
  if (k === "valg") { const x = r.av(l); return { type: "valg", sp: `${t.sp}\n\n{lilla:${x.t}}`, valg: t.kurver, svar: t.kurver[x.k], hint: t.hint, losning: hv(x) }; }
  if (k === "alle") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), r.hel(2, 3)), b = r.trekk(l.filter(x => x.k !== i), 5 - a.length); return { type: "flervalg", sp: `Velg alle som er **${hva[i]}**.`, riktige: a.map(x => x.t), feil: b.map(x => x.t), hint: t.hint, losning: [...a, ...b.slice(0, 1)].map(hv).join("\n") }; }
  if (k === "ut") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), 3), x = r.av(l.filter(y => y.k !== i)); if (a.length === 3) return { type: "valg", sp: `Tre av disse er **${hva[i]}**. Hvilken er **ikke** det?`, svar: x.t, feil: a.map(y => y.t), hint: t.hint, losning: hv(x) }; }
  const ut = t.kurver.flatMap((_, i) => r.trekk(l.filter(x => x.k === i), 1)); for (const x of r.bland(l)) if (ut.length < Math.max(m + 1, n + 3) && !ut.includes(x)) ut.push(x);
  const g = ut.filter(x => x.h).slice(0, 3); return { type: "sorter", sp: t.sort || "Sorter i riktig kurv.", kurver: t.kurver, ting: r.bland(ut).map(x => [x.t, x.k]), hint: t.hint, losning: t.kurver.map((q, i) => `**${q}:** ${ut.filter(x => x.k === i).map(x => x.t).join(" · ")}`).join("\n") + (g.length ? "\n" + g.map(x => punktum(x.h)).join(" ") : "") };
};
const santO = (S, n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint: "Ta én påstand om gangen. Ett galt ord er nok til at den ikke stemmer.", losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const rekkeO = (K, n, r) => { const [, sp, l, hint, los] = r.av(K.filter(x => +x[0] === n)), sv = D(l); return { type: "rekke", sp, svar: sv, hint, losning: `${los ? los + "\n" : ""}${sv.map((t, i) => `${i + 1}. ${punktum(t)}`).join("\n")}` }; };
const fyllO = (L, n, r) => { const [, tekst, los, hint] = r.av(L.filter(x => +x[0] === n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst, hint: hint || "Les hele setningen med hvert av ordene. Hvilket gir mening?", losning: `${tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${los ? "\n" + los : ""}` }; };
/* Oppgaver om delene i en tegning. P = [[bildet, "del del del", { valg til F.bilde }], …] */
const bildeO = (P, n, r) => {
  const [id, s, o = {}] = r.av(P), k = s.split(" "), nv = x => delNavn(id, x), om = x => BILDER[id].deler[x][3], lekk = x => om(x).toLowerCase().includes(nv(x).toLowerCase().replace(/^\d\. /, "").slice(0, 6)), x = r.av(k), form = r.av([["navn", "trykk"], ["navn", "trykk", "tall"], ["trykkom", "om", "tall"], ["trykkom", "om", "tall"], ["trykkom", "om"]][n - 1]);
  const los = { t: `**${stor(nv(x))}**: ${om(x)}`, f: F.bilde(id, { ...o, navn: [x], lys: [x], anim: false }) }, hint = "Tenk på hva delen gjør, og følg prosessen gjennom tegningen fra start til slutt.", andre = r.trekk(k.filter(y => y !== x), 3).map(nv);
  if (form === "tall" && k.length > 3) { const l = r.trekk(k, 4); return { type: "par", sp: "Hvilket tall på tegningen hører til hvilken del?", fig: F.bilde(id, { ...o, tall: l }), par: l.map((y, i) => [String(i + 1), nv(y)]), hint, losning: { t: l.map((y, i) => `**${i + 1}** er ${nv(y)}.`).join("\n"), f: F.bilde(id, { ...o, navn: l, anim: false }) } }; }
  if (form === "om" && !lekk(x)) return { type: "valg", sp: `Hvilken del av tegningen er dette?\n\n{lilla:${om(x)}}`, fig: F.bilde(id, o), svar: nv(x), feil: andre, hint, losning: los };
  if (form === "trykk" || form === "trykkom") return { type: "trykk", bilde: id, svar: x, blant: k, o, sp: form === "trykk" || lekk(x) ? `Finn denne delen, og trykk på den: **${nv(x)}**.` : `Trykk på delen som passer til beskrivelsen.\n\n{lilla:${om(x)}}`, hint, losning: los };
  return { type: "valg", sp: "Hva heter delen med spørsmålstegn?", fig: F.bilde(id, { ...o, spor: x }), svar: nv(x), feil: andre, hint, losning: los };
};
/* Ferdighet av lister. P = tegninger med deler. E = egne oppgaver: [fra grad, til grad, vekt, (n, r) => oppgave]. RA = hurtigtrening: spørsmål # svar # feil|feil|feil */
const lag = ({ Q, B, T = [], S, K, L, P, E = [], RA, vekt = 7, vP = 2.4, ...f }) => {
  const q = Q && lesQ(Q), b = B && rader(B), t = T.map(x => ({ ...x, kurver: x.kurver.map(kj), ting: lesT(x.ting) })), s = S && lesS(S), k = K && rader(K), fy = L && rader(L), ra = RA && rader(RA);
  ferdighet({ fag: "kjemi", trinn: 13, kap: "Kjemi 2", ...f, ...(ra ? { rask: r => { const x = r.av(ra); return { q: x[0], svar: x[1], feil: r.trekk(D(x[2]), 3) }; } } : {}), oppgave(n, r) {
    const v = []; if (q && q.some(x => x.n === n)) v.push([vekt, () => spmO(q, n, r)]); if (b) v.push([[2.5, 2.2, 1.6, 1.2, .8][n - 1], () => begrepO(b, n, r)]); t.forEach(x => { if (n >= (x.fra || 1) && n <= (x.til || 5)) v.push([2.2, () => sortO(x, n, r)]); });
    if (s && s.filter(x => Math.abs(x.n - n) < 2).length > 4) v.push([[1, 1.6, 1.8, 1.8, 1.6][n - 1], () => santO(s, n, r)]); if (k && k.some(x => +x[0] === n)) v.push([1.3, () => rekkeO(k, n, r)]); if (fy && fy.some(x => +x[0] === n)) v.push([1.3, () => fyllO(fy, n, r)]); if (P) v.push([vP, () => bildeO(P, n, r)]);
    E.forEach(([a, z, w, g]) => { if (n >= a && n <= z) v.push([w, () => g(n, r)]); });
    let p = r.hel(0, 9999) / 1e4 * v.reduce((a, x) => a + x[0], 0); for (const [w, g] of v) if ((p -= w) < 0) return g(); return v[0][1]();
  } });
};

/* ============================== ENTROPI ============================== */
// Standard entropi i J/(K·mol) og dannelsesentalpi i kJ/mol ved 25 °C, avrundet
const ST = Object.fromEntries(rader(R`H2(g) # 131 # 0
O2(g) # 205 # 0
N2(g) # 192 # 0
Cl2(g) # 223 # 0
H2O(l) # 70 # -286
H2O(g) # 189 # -242
CO2(g) # 214 # -394
CO(g) # 198 # -111
NH3(g) # 193 # -46
CH4(g) # 186 # -75
C(s) # 6 # 0
HCl(g) # 187 # -92
CaCO3(s) # 93 # -1207
CaO(s) # 40 # -635
SO2(g) # 248 # -297
SO3(g) # 257 # -396
NO(g) # 211 # 90
NO2(g) # 240 # 33
N2O4(g) # 304 # 9
O3(g) # 239 # 143
C2H4(g) # 219 # 52
C2H6(g) # 230 # -85
C3H8(g) # 270 # -104
C2H5OH(l) # 161 # -278
CH3OH(l) # 127 # -239
C6H12O6(s) # 212 # -1273
H2O2(l) # 110 # -188
Fe(s) # 27 # 0
Fe2O3(s) # 87 # -824
Al(s) # 28 # 0
Al2O3(s) # 51 # -1676
Mg(s) # 33 # 0
MgO(s) # 27 # -602`).map(([f, s, h]) => [f, { S: +s, H: +h }]));
const RXT = rader(R`N2(g) + 3 H2(g) -> 2 NH3(g)
2 H2(g) + O2(g) -> 2 H2O(l)
CaCO3(s) -> CaO(s) + CO2(g)
2 SO2(g) + O2(g) -> 2 SO3(g)
N2O4(g) -> 2 NO2(g)
CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(l)
2 H2O2(l) -> 2 H2O(l) + O2(g)
C2H4(g) + H2(g) -> C2H6(g)
C(s) + CO2(g) -> 2 CO(g)
N2(g) + O2(g) -> 2 NO(g)
2 NO(g) + O2(g) -> 2 NO2(g)
C2H5OH(l) + 3 O2(g) -> 2 CO2(g) + 3 H2O(l)
Fe2O3(s) + 3 CO(g) -> 2 Fe(s) + 3 CO2(g)
2 Fe2O3(s) -> 4 Fe(s) + 3 O2(g)
C3H8(g) + 5 O2(g) -> 3 CO2(g) + 4 H2O(l)
2 Mg(s) + O2(g) -> 2 MgO(s)
4 Al(s) + 3 O2(g) -> 2 Al2O3(s)
CO(g) + 2 H2(g) -> CH3OH(l)
CH4(g) + H2O(g) -> CO(g) + 3 H2(g)
C(s) + H2O(g) -> CO(g) + H2(g)
H2(g) + Cl2(g) -> 2 HCl(g)
2 O3(g) -> 3 O2(g)
C6H12O6(s) + 6 O2(g) -> 6 CO2(g) + 6 H2O(l)
CO(g) + H2O(g) -> CO2(g) + H2(g)`).map(([l]) => { const [v, h] = l.split("->").map(s => s.split(" + ").map(x => { const m = /^(\d+)?\s*(.+)$/.exec(x.trim()); return { k: +(m[1] || 1), f: m[2] }; })), sum = q => h.reduce((a, x) => a + x.k * ST[x.f][q], 0) - v.reduce((a, x) => a + x.k * ST[x.f][q], 0), g = s => s.filter(x => x.f.endsWith("(g)")).reduce((a, x) => a + x.k, 0); return { l, v, h, dS: sum("S"), dH: sum("H"), gass: g(h) - g(v) }; });
const heltall = x => tall(x, 0), leddT = (l, q) => l.map(x => (x.k > 1 ? x.k + " \\cdot " : "") + (ST[x.f][q] < 0 ? `(${ST[x.f][q]})` : ST[x.f][q])).join(" + "), stTab = (x, q) => x.v.length + x.h.length > 3 ? F.tabell([["Stoff", q === "S" ? "S° (J/(K·mol))" : "ΔHf° (kJ/mol)"], ...[...x.v, ...x.h].map(y => [kjem(y.f), heltall(ST[y.f][q])])]) : F.tabell([["Stoff", ...[...x.v, ...x.h].map(y => kjem(y.f))], [q === "S" ? "S° (J/(K·mol))" : "ΔHf° (kJ/mol)", ...[...x.v, ...x.h].map(y => heltall(ST[y.f][q]))]]);
const snudd = (x, q) => { const v = x.v.reduce((a, y) => a + y.k * ST[y.f][q], 0), h = x.h.reduce((a, y) => a + y.k * ST[y.f][q], 0), u = x.h.reduce((a, y) => a + ST[y.f][q], 0) - x.v.reduce((a, y) => a + ST[y.f][q], 0); return { v, h, u }; };
const dsO = (n, r) => { const x = r.av(RXT.slice(0, n < 3 ? 11 : 24)), { v, h, u } = snudd(x, "S"); return { type: "tall", sp: `{lilla:${kjem(x.l)}}\n\nHva er Δ*S*° for reaksjonen?`, fig: stTab(x, "S"), svar: x.dS, tol: Math.max(1, Math.abs(x.dS) * .004), enhet: "J/K", hvis: Object.fromEntries([[-x.dS, "Du trakk produktene fra reaktantene. Det skal være omvendt."], [u, "Husk å gange med tallene foran formlene."]].filter(([y]) => Math.abs(y - x.dS) > 3).map(([y, k]) => [heltall(y), k])), hint: "Produkter minus reaktanter. Gang hver verdi med tallet foran formelen.", losning: { t: `Produktene minus reaktantene. Δ*S*° er ${x.dS > 0 ? "positiv" : "negativ"}${x.gass ? `, og det passer med at det blir ${x.gass > 0 ? "flere" : "færre"} gassmolekyler` : ""}.`, f: steg([[`ΔS° = (${leddT(x.h, "S")}) - (${leddT(x.v, "S")})`], [`= ${h} - ${v} = ${x.dS}\\text{ J/K}`]]) }, kt: "ds" }; };
const wO = (n, r) => { const k = n < 3 ? r.hel(2, 6) : r.hel(3, 12); if (r.sjanse(.5)) return { type: "tall", sp: `En beholder har to like store rom med åpning mellom. Hvor mange måter kan **${k}** ulike gassmolekyler fordele seg på mellom rommene?`, svar: 2 ** k, tol: 0, hint: "Hvert molekyl har to muligheter. Da ganger vi 2 med seg selv.", hvis: { [String(2 * k)]: "Mulighetene ganges med hverandre, de legges ikke sammen." }, losning: `Hvert molekyl kan være i to rom: 2 · 2 · 2 … = 2${hev(k)} = **${tall(2 ** k)}** måter. Bare én av dem har alle molekylene til venstre.` };
  return { type: "valg", sp: `Hva er sannsynligheten for at alle **${k}** molekylene er i det venstre rommet samtidig?`, svar: `1/${tall(2 ** k)}`, feil: [`1/${2 * k}`, `1/${k}`, `1/${tall(2 ** (k + 1))}`].filter((y, i, l) => l.indexOf(y) === i && y !== `1/${tall(2 ** k)}`), hint: "Hvor mange like sannsynlige fordelinger finnes det, og hvor mange av dem har alle til venstre?", losning: `Det finnes 2${hev(k)} = ${tall(2 ** k)} like sannsynlige fordelinger. Bare én har alle til venstre: **1/${tall(2 ** k)}**. Med et helt mol er det i praksis umulig.` }; };
const omgO = (n, r) => { const H = r.av([-1, 1]) * r.hel(20, 600), T = r.av([298, 298, 350, 400, 500]), x = -H * 1000 / T; return reg(`En reaksjon har Δ*H* = ${heltall(H)} kJ ved ${T} K. Hvor mye endrer entropien i **omgivelsene** seg?`, x, 3, "J/K", [["ΔS_{\\text{omg}} = \\frac{-ΔH}{T}"], [`= \\frac{${-H * 1000}\\text{ J}}{${T}\\text{ K}} = ${gf(x, 3)}\\text{ J/K}`, "gjør om fra kJ til J"]], { hint: "Varmen reaksjonen avgir, går til omgivelsene. Del på temperaturen, og husk J.", feil: [[-x, "Fortegnet er feil. Avgir reaksjonen varme, øker entropien rundt."], [x / 1000, "Gjør om ΔH til joule."]], t: `Reaksjonen ${H < 0 ? "avgir varme, så entropien i omgivelsene øker" : "tar varme fra omgivelsene, så entropien der minker"}.`, kt: "omg" }); };
const sfortO = (n, r) => { const x = r.av(RXT.filter(y => Math.abs(y.dS) > 100 && y.gass !== 0)); return { type: "valg", sp: `Hva blir fortegnet på Δ*S*° her? Prøv uten å regne.\n\n{lilla:${kjem(x.l)}}`, valg: ["Positivt", "Negativt"], svar: x.dS > 0 ? "Positivt" : "Negativt", hint: "Tell mol gass på hver side. Gass har mye høyere entropi enn væske og fast stoff.", losning: `Det blir ${x.gass > 0 ? "flere" : "færre"} mol gass (${x.gass > 0 ? "+" : "−"}${Math.abs(x.gass)}). Δ*S*° er **${heltall(x.dS)} J/K**.` }; };
Object.assign(FIG, { faser: () => F.svg(366, 170, [["fast", Array.from({ length: 16 }, (_, i) => [24 + (i % 4) * 21, 48 + (i >> 2) * 21])], ["væske", [[20, 110], [41, 100], [62, 112], [84, 102], [27, 88], [50, 80], [73, 90], [94, 82], [34, 66], [60, 60], [85, 66], [18, 72], [92, 112], [12, 92], [72, 72], [45, 114]]], ["gass", [[18, 30], [74, 22], [96, 74], [34, 84], [58, 56], [86, 108], [16, 112]]]].map(([navn, l], i) => { const x = 6 + i * 122; return `<rect x="${x}" y="12" width="110" height="114" rx="10" fill="${["#e6ebff", "#dff3ff", "#fff1df"][i]}" stroke="#5b6b95" stroke-width="2"/>` + l.map(([a, b], j) => A.inn(`<circle cx="${x + a + (i ? 0 : -1)}" cy="${b + (i ? 0 : 4)}" r="9" fill="${["#5b8def", "#35a7c9", "#f0903c"][i]}" stroke="#1f2b4d" stroke-width="1.4"/>`, .1 + i * .4 + j * .02)).join("") + F.tx(x + 55, 148, navn, { s: 16 }) + (i < 2 ? F.tx(x + 116, 74, "<", { s: 20 }) : ""); }).join("") + F.tx(183, 167, "entropien øker", { s: 14, f: "lilla" }) + F.linje(246, 162, 340, 162, { b: 2.4, f: "lilla", pil: true }), { alt: "Partikler i fast stoff, væske og gass", maks: 460 }) });
lag({
  id: "kj2-entropi", navn: "Entropi", ikon: "🎲", om: "Hvorfor noe skjer av seg selv, og hvordan vi regner ut endringen i entropi.",
  forklar: () => [
    { t: "Slipper du en dråpe konditorfarge i et glass vann, sprer fargen seg. Den samler seg aldri til en dråpe igjen, selv om ingen lov forbyr hvert enkelt molekyl å svømme tilbake. Hvorfor går det bare én vei? Svaret er **sannsynlighet**.", f: F.sim("entropi", { n: 10 }) },
    { t: "Med ett molekyl i to rom er sjansen for at det er til venstre, 1 av 2. Med ti molekyler er den 1 av 1024. Med et helt mol er den så liten at det aldri skjer. Gå gjerne tilbake til glideren i forrige steg, og se hvor fort tallet på mulige fordelinger vokser.", f: F.tabell([["Molekyler", "Fordelinger", "Sjanse for alle til venstre"], ["1", "2", "1/2"], ["2", "4", "1/4"], ["4", "16", "1/16"], ["10", "1024", "1/1024"], ["100", "omtrent 10³⁰", "omtrent 1/10³⁰"]]) },
    { t: "**Entropi**, *S*, er et mål på hvor mange måter partiklene og energien kan være fordelt på. Flere måter gir høyere entropi. Derfor har gass mye høyere entropi enn væske, og væske høyere enn fast stoff.", f: FIG.faser() },
    { t: "Vi kan ofte se fortegnet på Δ*S* uten å regne. Entropien **øker** når det blir flere gassmolekyler, når noe smelter, fordamper eller løses, og når temperaturen stiger. Entropien **minker** når gass blir til væske eller fast stoff.", f: steg([[ktx("CaCO3(s) -> CaO(s) + CO2(g)"), "gass dannes: ΔS er positiv"], [ktx("N2(g) + 3 H2(g) -> 2 NH3(g)"), "4 mol gass blir 2: ΔS er negativ"]]) },
    { t: `Tabellene gir **standard entropi** *S*° i J/(K·mol). Her er grunnstoffene *ikke* null, for også de har partikler som kan fordele seg. Vi regner produkter minus reaktanter, og ganger med tallene i likningen.`, f: stTab(RXT[0], "S") + steg([["ΔS° = 2 \\cdot 193 - (192 + 3 \\cdot 131)"], ["= 386 - 585 = -199\\text{ J/K}"]]) },
    { t: "Men ammoniakk dannes jo, selv om entropien minker? Ja, for vi må regne med **omgivelsene** også. Reaksjonen avgir varme, og varmen gir omgivelsene høyere entropi. Termodynamikkens andre lov sier at den *samlede* entropien alltid øker når noe skjer av seg selv.", f: steg([["ΔS_{\\text{omg}} = \\frac{-ΔH}{T} = \\frac{92\\,000}{298} = 309\\text{ J/K}"], ["ΔS_{\\text{total}} = -199 + 309 = +110\\text{ J/K}", "positiv, så reaksjonen er spontan ved 25 °C"]]) },
    { t: "Slik kan livet finnes: en plante bygger opp ordnede molekyler og senker sin egen entropi, men bare fordi sola sprer langt mer energi rundt seg. Lokal orden må betales med større spredning et annet sted.", f: steg([[ktx("6 CO2(g) + 6 H2O(l)")], [`→ ${ktx("C6H12O6(s) + 6 O2(g)")}`, "ΔS = −262 J/K for selve reaksjonen"]]) },
    { t: "Husk: entropi handler om **antall måter**, ikke bare om rot. Gass har høyest entropi. Regn produkter minus reaktanter, i **joule**, ikke kilojoule." }
  ],
  B: R`entropi # mål på hvor mange måter partiklene og energien kan være fordelt på
mikrotilstand # én bestemt måte partiklene og energien kan være fordelt på
standard entropi # entropien til ett mol av et stoff ved 1 bar, oftest oppgitt ved 25 °C
termodynamikkens andre lov # den samlede entropien øker i alle spontane prosesser
system # den delen vi ser på, for eksempel stoffene i kolben
omgivelser # alt som er rundt systemet og kan ta imot varme
spontan prosess # noe som kan skje uten at vi tilfører arbeid utenfra
entalpi # energiinnhold, der endringen er varmen som avgis eller tas opp ved konstant trykk`,
  Q: R`1 # Hvilken tilstand har høyest entropi for samme stoff? # gass # fast stoff | væske | alle har like mye # Gassmolekylene kan være hvor som helst og bevege seg i alle retninger. Det gir flest mulige fordelinger. # Hvor har partiklene mest frihet? # faser
1 # Hva skjer med entropien når is smelter? # Den øker # Den minker | Den er uendret | Den blir null # Vannmolekylene løsner fra faste plasser og kan fordele seg på flere måter. # Får molekylene mer eller mindre frihet?
1 # Hvilken enhet har *S*° i tabellene? # J/(K·mol) # kJ/mol | J/mol | K/(J·mol) # Entropi er energi per kelvin og mol, og den oppgis i joule. # Kelvin må være med.
1 # Hva sier termodynamikkens andre lov? # Den samlede entropien øker når noe skjer spontant # Energien i verden minker hele tiden | Alle reaksjoner avgir varme til omgivelsene | Entropien i systemet kan aldri minke # Systemet kan godt få lavere entropi, bare omgivelsene får enda mer. # Må vi regne med mer enn stoffene i kolben?
2 # Hvilken reaksjon har størst økning i entropi? # ~2 H2O2(l) -> 2 H2O(l) + O2(g)~ # ~N2(g) + 3 H2(g) -> 2 NH3(g)~ | ~2 Mg(s) + O2(g) -> 2 MgO(s)~ | ~H2O(g) -> H2O(l)~ # Bare den første lager gass av en væske. De andre bruker opp gass. # Tell gassmolekyler.
2 # Hvorfor er ikke *S*° null for ~O2~(g), slik dannelsesentalpien er? # Molekylene kan fordele seg på mange måter # Oksygen er et grunnstoff med stor masse | Oksygen reagerer med mange stoffer | Tabellen er laget ved feil temperatur # Entropi er en virkelig størrelse med et nullpunkt: en perfekt krystall ved 0 K. Entalpi har ikke et slikt nullpunkt. # Står molekylene stille?
2 # Hvilket stoff har høyest *S*° per mol ved 25 °C? # ~C3H8~(g) # ~CH4~(g) | ~H2O~(l) | ~Fe~(s) # Gasser har høyest entropi, og store molekyler kan svinge og vri seg på flere måter enn små. # Se på både tilstand og størrelse.
2 # Et salt løses i vann. Hva skjer som regel med entropien? # Den øker, for ionene sprer seg # Den minker, for ionene forsvinner | Den er lik, for ingenting reagerer | Den blir negativ, for saltet blir borte # Ionene går fra faste plasser i en krystall til å bevege seg fritt i løsningen. # Hvor mange plasser har ionene før og etter?
3 # Vann fryser av seg selv ved −10 °C, enda entropien i vannet minker. Hvordan er det mulig? # Varmen som avgis, øker entropien i omgivelsene mer # Loven om entropi gjelder ikke for vann | Entropien i is er høyere enn i vann | Frysing krever at vi tilfører energi # Når vann fryser, avgis varme til kald luft. Ved lav temperatur betyr den varmen mye for entropien rundt. # Hva skjer med varmen?
3 # Hvorfor betyr samme varmemengde mest for entropien når det er kaldt? # Δ*S* = varme delt på temperatur # Kalde stoffer har mer varme i seg | Varme går lettere fra kaldt til varmt | Kalde stoffer har høyere entropi # Litt mer uro merkes godt i et stille bibliotek, men ikke på en konsert. Varme gjør større forskjell der det er lite bevegelse fra før. # Se på formelen for omgivelsene.
3 # Hva er mest presist om hva entropi er? # et mål på antall mulige fordelinger # et mål på hvor rotete det ser ut | et mål på hvor mye varme stoffet har | et mål på hvor fort en reaksjon går # «Uorden» er en grei huskeregel, men den kan lure deg. Det er antall mikrotilstander som teller. # Hva telte vi med molekylene i to rom?
3 # Gassen i en flaske slippes ut i et tomt rom. Temperaturen er konstant. Hva driver prosessen? # Entropien øker # Energien i gassen minker | Vakuumet suger på molekylene | Gassen blir tyngre når den sprer seg # Ingen varme avgis. Gassen sprer seg fordi det finnes langt flere måter å være spredt på enn samlet. # Er det noen energiforskjell?
4 # ~2 NO(g) + O2(g) -> 2 NO2(g)~ har Δ*S*° = −147 J/K, men går spontant ved romtemperatur. Hva må gjelde? # Reaksjonen er eksoterm # Reaksjonen er endoterm | Δ*S*° er regnet feil | Det må være en katalysator til stede # Omgivelsene må få mer enn 147 J/K. Det krever at reaksjonen avgir varme. # Hva må skje med omgivelsene?
4 # En kald pose med ammoniumnitrat og vann blir kald av seg selv. Hva driver prosessen? # Entropien i systemet øker mye # Reaksjonen avgir varme til posen | Entropien i omgivelsene øker mye | Vannet fordamper ut av posen # Prosessen er endoterm, så omgivelsene mister entropi. Ionene som sprer seg, gir mer enn nok til å veie opp for det. # Varmen går feil vei. Hva er igjen?
4 # Diamant har *S*° = 2,4 og grafitt 5,7 J/(K·mol). Hva kan forklare forskjellen? # Atomene i diamant sitter i et stivere gitter # Diamant er dyrere og sjeldnere enn grafitt | Grafitt er en væske ved romtemperatur | Diamant har flere atomer per mol # Lagene i grafitt kan svinge mer. Flere mulige svingninger gir flere mikrotilstander. # Hvem har mest å bevege seg på?
4 # Hvorfor kan vi ikke bruke *S*° i J og Δ*H* i kJ i samme regnestykke? # Tallene blir tusen ganger feil i forhold til hverandre # Joule og kilojoule måler ulike ting | Entropi kan ikke gjøres om til kJ | Entalpi gjelder bare per gram # Gjør alltid om til samme enhet først. Dette er en av de vanligste feilene i termokjemi. # Hva betyr kilo?
5 # En elev sier: «Evolusjon strider mot entropiloven, for organismer blir mer ordnet.» Hva er feil? # Jorda får energi fra sola, så omgivelsene må regnes med # Organismer har høyere entropi enn gass | Entropiloven gjelder bare for kjemiske reaksjoner | Entropien i jorda er konstant # Loven gjelder den samlede entropien. Sola sprer enorme mengder energi, og det gir rom for lokal orden. # Er jorda et lukket system?
5 # Hvilken måling kan vise at omgivelsene får høyere entropi når vann fryser? # at temperaturen rundt stiger litt # at isen veier mindre enn vannet | at isen får større volum enn vannet | at vannet blir mer gjennomsiktig # Når vannet avgir varme, må den kunne spores som en liten temperaturøkning i omgivelsene. # Hva går fra vannet til omgivelsene?
5 # To like flasker har hver sin gass. Når ventilen mellom dem åpnes, blander gassene seg. Hva skjer hvis begge flaskene har samme gass og samme trykk? # Ingenting endrer seg som kan måles # Entropien øker like mye som før | Gassen samler seg i den ene flasken | Trykket dobles i begge flaskene # Når molekylene er helt like, gir ikke blandingen noen nye fordelinger vi kan skille fra de gamle. # Kan du se forskjell på før og etter?`,
  T: [{ sp: "Hva skjer med entropien i systemet?", kurver: ["Øker (ΔS > 0)", "Minker (ΔS < 0)"], hva: ["prosesser der entropien øker", "prosesser der entropien minker"], hint: "Får partiklene flere eller færre måter å fordele seg på?", ting: R`0 # Vann fordamper # Væske blir til gass # 1
0 # Is smelter # Molekylene løsner fra faste plasser # 1
0 # Sukker løses i te # Molekylene sprer seg # 1
0 # ~CaCO3(s) -> CaO(s) + CO2(g)~ # Det dannes gass # 1
0 # ~2 H2O2(l) -> 2 H2O(l) + O2(g)~ # Det dannes gass # 1
0 # ~N2O4(g) -> 2 NO2(g)~ # Ett mol gass blir to # 1
0 # En gass utvider seg til dobbelt volum # Hvert molekyl får flere plasser # 2
0 # Tørris går over til gass # Fast stoff blir til gass # 1
0 # ~2 O3(g) -> 3 O2(g)~ # Flere mol gass # 2
0 # En bit jern varmes opp # Atomene svinger mer # 2
1 # Vanndamp blir til dugg # Gass blir til væske # 1
1 # ~Ag^+(aq) + Cl^-(aq) -> AgCl(s)~ # Ioner får faste plasser i en krystall # 2
1 # ~N2(g) + 3 H2(g) -> 2 NH3(g)~ # Fire mol gass blir to # 1
1 # ~2 Mg(s) + O2(g) -> 2 MgO(s)~ # Gass bindes i et fast stoff # 1
1 # ~NH3(g) + HCl(g) -> NH4Cl(s)~ # To gasser blir til et fast stoff # 1
1 # Vann fryser til is # Molekylene får faste plasser # 1
1 # Mange små molekyler blir til én lang polymer # Færre partikler som kan bevege seg fritt # 2
1 # Gass presses sammen til halvt volum # Hvert molekyl får færre plasser # 2` }],
  K: R`2 # Sett stoffene i rekkefølge etter entropi per mol, lavest først. # ~C~(s, diamant) | ~Fe~(s) | ~H2O~(l) | ~H2O~(g) # Fast, væske, gass. Hardt gitter gir lavest entropi. # Tallene er omtrent 2, 27, 70 og 189 J/(K·mol).
3 # Sett gassene i rekkefølge etter entropi per mol, lavest først. # ~H2~ | ~CH4~ | ~C2H6~ | ~C3H8~ # Små, enkle molekyler har lavest entropi. # Tallene er omtrent 131, 186, 230 og 270 J/(K·mol).
4 # Hvordan finner du ut om en reaksjon er spontan ved hjelp av entropi? # regne ut Δ*S* for systemet | regne ut Δ*S* for omgivelsene fra varmen | legge dem sammen | se om summen er positiv # Systemet og omgivelsene må regnes ut hver for seg først.`,
  S: R`1 # Gass har høyere entropi enn væske # Væske har høyere entropi enn gass
1 # Entropien øker når noe fordamper # Entropien minker når noe fordamper
2 # Entropi oppgis i joule per kelvin # Entropi oppgis i kilojoule per mol
2 # Grunnstoffer har S° større enn null ved 25 °C # Grunnstoffer har S° lik null ved 25 °C
3 # Entropien i systemet kan minke i en spontan prosess # Entropien i systemet må øke i en spontan prosess
3 # Den samlede entropien øker i spontane prosesser # Den samlede entropien er konstant i spontane prosesser
4 # En eksoterm reaksjon øker entropien i omgivelsene # En eksoterm reaksjon minker entropien i omgivelsene
4 # Varme betyr mer for entropien når temperaturen er lav # Varme betyr mer for entropien når temperaturen er høy
5 # En perfekt krystall ved 0 K har entropi null # En perfekt krystall ved 0 °C har entropi null`,
  vekt: 5, E: [[1, 5, 3.4, dsO], [1, 4, 2, wO], [1, 4, 2, sfortO], [4, 5, 2.4, omgO]]
});

/* ============================== GIBBS-ENERGI ============================== */
const RG = 8.31, kJ = x => tall(x, 1), mn = x => String(x).replace(".", ",");
const GRX = RXT.filter(x => Math.abs(x.dS) >= 100 && Math.abs(x.dH) < 900);
const dgO = (n, r) => { const x = r.av(GRX), T = n < 3 ? 298 : r.av([298, 350, 400, 500, 600, 800, 1000]), G = x.dH - T * x.dS / 1000; if (Math.abs(G) < 4) return dgO(n, r); return reg(`{lilla:${kjem(x.l)}}\n\nΔ*H*° = ${heltall(x.dH)} kJ og Δ*S*° = ${heltall(x.dS)} J/K. Hva er Δ*G*° ved ${T} K?`, G, "d0", "kJ", [["ΔG° = ΔH° - T \\cdot ΔS°"], [`ΔS° = ${mn(x.dS / 1000)}\\text{ kJ/K}`, "gjør om fra J til kJ"], [`ΔG° = ${x.dH} - ${T} \\cdot (${mn(x.dS / 1000)})`], [`= ${tall(G, 0).replace("−", "-")}\\text{ kJ}`]], { tol: 1.1, hint: "Entropien er i joule og entalpien i kilojoule. Gjør om først.", feil: [[x.dH - T * x.dS, "Du glemte å gjøre om entropien fra J til kJ."], [x.dH + T * x.dS / 1000, "Det skal være minus TΔS. Pass på fortegnet til ΔS."]], t: `Δ*G*° er ${G < 0 ? "negativ, så reaksjonen er **spontan**" : "positiv, så reaksjonen er **ikke spontan**"} ved ${T} K.`, kt: "dg" }); };
const tgO = (n, r) => { const x = r.av(GRX.filter(y => y.dH * y.dS > 0 && y.dH / y.dS * 1000 < 4000)), T = x.dH / x.dS * 1000; return reg(`{lilla:${kjem(x.l)}}\n\nΔ*H*° = ${heltall(x.dH)} kJ og Δ*S*° = ${heltall(x.dS)} J/K. Ved hvilken temperatur er Δ*G*° lik null?`, T, 3, "K", [["0 = ΔH° - T \\cdot ΔS°"], [`T = \\frac{ΔH°}{ΔS°} = \\frac{${x.dH * 1000}\\text{ J}}{${x.dS}\\text{ J/K}} = ${tall(rs(T, 3), 0)}\\text{ K}`]], { hel: true, hint: "Sett ΔG lik null og løs for T. Bruk samme energienhet i begge.", feil: [[T / 1000, "Gjør om entalpien fra kJ til J."], [1 / T * 1e6, "Du delte motsatt vei."]], t: `Reaksjonen er spontan ${x.dS > 0 ? "over" : "under"} denne temperaturen. Vi regner som om Δ*H*° og Δ*S*° ikke endrer seg med temperaturen.`, kt: "tg" }); };
const dhO = (n, r) => { const x = r.av(RXT), { u } = snudd(x, "H"); return { type: "tall", sp: `{lilla:${kjem(x.l)}}\n\nHva er Δ*H*° for reaksjonen?`, fig: stTab(x, "H"), svar: x.dH, tol: Math.max(1, Math.abs(x.dH) * .003), enhet: "kJ", hint: "Produkter minus reaktanter. Grunnstoffer har null.", hvis: Object.fromEntries([[-x.dH, "Du trakk produktene fra reaktantene. Det skal være omvendt."], [u, "Husk å gange med tallene foran formlene."]].filter(([y]) => Math.abs(y - x.dH) > 9).map(([y, k]) => [heltall(y), k])), losning: { t: `Produkter minus reaktanter. Reaksjonen er ${x.dH < 0 ? "eksoterm" : "endoterm"}.`, f: steg([[`ΔH° = (${leddT(x.h, "H")}) - (${leddT(x.v, "H")})`], [`= ${x.dH}\\text{ kJ}`]]) }, kt: "dh" }; };
const lnkO = (n, r) => { const T = r.av([298, 298, 350, 400, 500]), G = r.av([-1, 1]) * r.des(3, 45, 1), lnK = -G * 1000 / RG / T, K = Math.exp(lnK); if (r.sjanse(.5)) return reg(`En reaksjon har Δ*G*° = ${kJ(G)} kJ/mol ved ${T} K. Hva er likevektskonstanten?\n\nR = 8,31 J/(K·mol).`, K, 2, "", [["\\ln K = \\frac{-ΔG°}{R \\cdot T}"], [`= \\frac{${mn(-G * 1000)}}{8,31 \\cdot ${T}} = ${gf(lnK, 4)}`], [`K = e^{${gf(lnK, 4)}} = ${gf(K, 2)}`]], { hint: "Gjør om ΔG° til joule. Finn ln K, og ta så e opphøyd i svaret.", feil: [[1 / K, "Pass på minustegnet."]], tol: undefined, t: `Δ*G*° er ${G < 0 ? "negativ, så K er større enn 1" : "positiv, så K er mindre enn 1"}.`, kt: "lnk" });
  const K2 = r.av([.0002, .005, .02, .05, .2, 4, 12, 50, 150, 900, 25000]), G2 = -RG * T * Math.log(K2) / 1000; return reg(`En likevekt har *K* = ${gs(K2, 2)} ved ${T} K. Hva er Δ*G*°?\n\nR = 8,31 J/(K·mol).`, G2, 2, "kJ/mol", [["ΔG° = -R \\cdot T \\cdot \\ln K"], [`= -8,31 \\cdot ${T} \\cdot \\ln(${gf(K2, 2)})`], [`= ${gf(G2 * 1000, 3)}\\text{ J/mol} = ${gf(G2, 2)}\\text{ kJ/mol}`]], { hint: "Sett inn i ΔG° = −RT ln K. Svaret kommer i joule.", feil: [[-G2, "Pass på minustegnet i formelen."], [G2 * 1000, "Det er svaret i J/mol. Del på 1000."], [G2 / Math.LN10, "Bruk ln, ikke lg."]], kt: "glnk" }); };
const FIRE = [["alltid spontan", "negativ", "positiv"], ["aldri spontan", "positiv", "negativ"], ["spontan ved høy temperatur", "positiv", "positiv"], ["spontan ved lav temperatur", "negativ", "negativ"]];
const fireO = (n, r) => { const x = r.av(FIRE), H = (x[1] === "negativ" ? -1 : 1) * r.hel(4, 18) * 10, S = (x[2] === "negativ" ? -1 : 1) * r.hel(6, 28) * 10, los = { t: `Δ*H* er ${x[1]} og Δ*S* er ${x[2]}. ${x[0] === "alltid spontan" ? "Begge leddene trekker Δ*G* nedover." : x[0] === "aldri spontan" ? "Begge leddene trekker Δ*G* oppover." : x[2] === "positiv" ? "−*T*Δ*S* vinner over Δ*H* når det blir varmt nok." : "Δ*H* vinner når det er kaldt nok."}`, f: F.gibbs({ dH: H, dS: S, til: 1000 }) };
  if (n > 2 && r.sjanse(.5)) return { type: "valg", sp: "Grafen viser Δ*G* mot temperaturen. Hva er riktig om reaksjonen?", fig: F.gibbs({ dH: H, dS: S, til: 1000 }), svar: `Δ*H* er ${x[1]} og Δ*S* er ${x[2]}`, feil: FIRE.filter(y => y !== x).map(y => `Δ*H* er ${y[1]} og Δ*S* er ${y[2]}`), hint: "Der linjen begynner (T = 0), er ΔG lik ΔH. Synker linjen, er ΔS positiv.", losning: `Ved 0 K er Δ*G* = Δ*H*, og den er ${x[1]}. Stigningstallet er −Δ*S*. Linjen ${S > 0 ? "synker" : "stiger"}, så Δ*S* er ${x[2]}.` };
  return { type: "valg", sp: `En reaksjon har Δ*H* = ${heltall(H)} kJ og Δ*S* = ${heltall(S)} J/K. Når er den spontan?`, svar: { "alltid spontan": "Ved alle temperaturer", "aldri spontan": "Aldri", "spontan ved høy temperatur": "Bare ved høy temperatur", "spontan ved lav temperatur": "Bare ved lav temperatur" }[x[0]], feil: ["Ved alle temperaturer", "Aldri", "Bare ved høy temperatur", "Bare ved lav temperatur"].filter(y => y !== { "alltid spontan": "Ved alle temperaturer", "aldri spontan": "Aldri", "spontan ved høy temperatur": "Bare ved høy temperatur", "spontan ved lav temperatur": "Bare ved lav temperatur" }[x[0]]), hint: "ΔG = ΔH − TΔS skal være negativ. Hva gjør en svært høy T med det siste leddet?", losning: los }; };
const simGO = (n, r) => { const [H, S] = r.av([[120, 160], [60, 150], [90, 180], [-100, -200], [-60, -100], [150, 250], [-80, -100], [180, 300], [40, 100], [-120, -160], [70, 100], [-90, -300], [80, 200], [-50, -100]]), T = H / S * 1000; if (n > 3) { const over = S > 0; return { type: "sim", sim: "gibbsenergi", vis: ["T"], sp: `Δ*H* = ${heltall(H)} kJ/mol og Δ*S* = ${heltall(S)} J/(K·mol). Still inn en temperatur der Δ*G* er **mellom −20 og −5 kJ/mol**.`, start: { H, S, T: over ? 100 : 990 }, maal: { G: [-20, -5] }, riktige: { H, S, T: Math.round((T + (over ? 1 : -1) * 12000 / Math.abs(S)) / 10) * 10 }, avlesning: n < 5, hint: "Finn først temperaturen der ΔG er null. Hvilken vei må du gå derfra?", losning: `Δ*G* er null ved ${heltall(T)} K. Reaksjonen er spontan ${over ? "over" : "under"} denne temperaturen.` }; }
  return { type: "sim", sim: "gibbsenergi", vis: ["T"], sp: `Δ*H* = ${heltall(H)} kJ/mol og Δ*S* = ${heltall(S)} J/(K·mol). Dra til temperaturen der reaksjonen er **ved likevekt**.`, start: { H, S, T: T > 500 ? 100 : 900 }, maal: { G: [-2.1, 2.1] }, riktige: { H, S, T }, hint: "Ved likevekt er ΔG lik null. Det skjer når T er ΔH delt på ΔS.", losning: `Δ*G* = 0 når *T* = Δ*H*/Δ*S* = ${heltall(H * 1000)} J/mol : ${heltall(S)} J/(K·mol) = **${heltall(T)} K**.` }; };
// Bålet og isen: begge går av seg selv, men varmen går hver sin vei
FIG.baalIs = () => F.svg(360, 158, [["🔥", "avgir varme", "ΔH < 0", "rod", 1], ["🧊", "tar opp varme", "ΔH > 0", "bla", -1]].map(([e, t, h, f, v], i) => { const x = 92 + i * 176; return `<rect x="${x - 82}" y="6" width="164" height="146" rx="14" fill="${fv(f)}" fill-opacity=".1" stroke="${fv(f)}" stroke-width="2"/>` + `<text x="${x}" y="74" font-size="50" text-anchor="middle">${e}</text>` + [-1, 1].map(s => A.vis(v > 0 ? F.linje(x + s * 36, 56, x + s * 68, 44, { b: 3.4, f, pil: true }) : F.linje(x + s * 70, 44, x + s * 40, 56, { b: 3.4, f, pil: true }), .3 + i * .5)).join("") + F.tx(x, 104, t, { s: 15 }) + F.tx(x, 122, h, { s: 15, f }) + F.tx(x, 143, "ΔS > 0", { s: 15, f: "lilla" }); }).join(""), { alt: "Et bål avgir varme, og is som smelter, tar opp varme. Entropien øker i begge.", maks: 440 });
lag({
  id: "kj2-gibbs", navn: "Gibbs-energi", ikon: "ΔG", om: "Avgjøre om en reaksjon kan gå av seg selv, og ved hvilken temperatur.",
  forklar: () => [
    { t: "Et bål avgir varme, og går av seg selv. Men is smelter også av seg selv, og det *tar opp* varme. Varmen alene kan altså ikke avgjøre hva som skjer. Vi må veie **entalpi** og **entropi** mot hverandre. Da får vi én størrelse: **Gibbs-energi**, *G*.", f: FIG.baalIs() + steg([["ΔG = ΔH - T \\cdot ΔS", "T er temperaturen i kelvin"]]) },
    { t: "Regelen er enkel: er **ΔG negativ**, er reaksjonen spontan. Er den positiv, går reaksjonen motsatt vei. Er den **null**, er det likevekt.", f: F.tabell([["ΔG", "Betyr"], ["ΔG < 0", "spontan"], ["ΔG = 0", "likevekt"], ["ΔG > 0", "ikke spontan"]]) },
    { t: "Bruk modellen. Sett Δ*H* og Δ*S* til positive verdier, og dra opp temperaturen. Når blir reaksjonen spontan? Prøv så med begge negative.", f: F.sim("gibbsenergi") },
    { t: "Det finnes fire muligheter. Har Δ*H* og Δ*S* **ulikt fortegn**, bestemmer ikke temperaturen noe. Har de **samme fortegn**, blir det en temperatur der reaksjonen snur.", f: F.tabell([["ΔH", "ΔS", "Spontan"], ["−", "+", "alltid"], ["+", "−", "aldri"], ["+", "+", "når det er varmt"], ["−", "−", "når det er kaldt"]]) },
    { t: `Eksempel: Kalkstein, ${kjem("CaCO3")}, blir til kalk og karbondioksid i en ovn. Δ*H*° = 178 kJ og Δ*S*° = 161 J/K. **Gjør om entropien til kJ/K**, ellers blir svaret helt feil.`, f: steg([["ΔG° = 178 - 298 \\cdot 0,161"], ["= 130\\text{ kJ}", "ikke spontan ved 25 °C"], ["T = \\frac{178\\,000}{161} = 1110\\text{ K}", "her blir ΔG° null, omtrent 830 °C"]]) },
    { t: "Grafen viser det samme. Linjen starter i Δ*H* når *T* = 0, og heller nedover når Δ*S* er positiv. Der den krysser nullinjen, snur reaksjonen.", f: F.gibbs({ dH: 178, dS: 161, T: 1200, til: 1600 }) },
    { t: "Δ*G*° henger også sammen med likevektskonstanten. En negativ Δ*G*° gir *K* større enn 1, altså mest produkter. *R* er gasskonstanten, 8,31 J/(K·mol).", f: steg([["ΔG° = -R \\cdot T \\cdot \\ln K"], ["\\ln K = \\frac{-ΔG°}{R \\cdot T}"], ["K = e^{\\frac{-ΔG°}{R \\cdot T}}"]]) },
    { t: "Husk: **negativ ΔG betyr spontan, men ikke nødvendigvis rask**. Diamant kan bli til grafitt av seg selv, men det tar uendelig lang tid. Farten bestemmes av aktiveringsenergien." }
  ],
  B: R`Gibbs-energi # størrelsen som avgjør om en reaksjon er spontan ved konstant temperatur og trykk
spontan reaksjon # reaksjon med negativ ΔG
entalpiendring # varmen som avgis eller tas opp ved konstant trykk
dannelsesentalpi # energiendringen når ett mol av et stoff dannes av grunnstoffene
gasskonstanten # 8,31 J/(K·mol), brukes sammen med temperaturen i kelvin
kelvin # temperaturskala der null er det absolutte nullpunktet
eksergon reaksjon # reaksjon der Gibbs-energien minker
koblet reaksjon # spontan reaksjon som driver en annen som ikke er spontan`,
  Q: R`1 # Hva må gjelde for at en reaksjon skal være spontan? # Δ*G* er negativ # Δ*G* er positiv | Δ*H* er positiv | Δ*S* er negativ # Fortegnet på Δ*G* avgjør alene. Δ*H* og Δ*S* bidrar hver for seg. # Hvilken størrelse veier alt sammen?
1 # Hvilken enhet skal temperaturen ha i Δ*G* = Δ*H* − *T*Δ*S*? # kelvin # grader celsius | joule | det spiller ingen rolle # Legg til 273 for å gjøre om fra °C til K. # Entropien har denne enheten i nevneren.
1 # Hva er Δ*G* når en reaksjon er ved likevekt? # null # negativ | positiv | lik Δ*H* # Da er det ingen drivkraft i noen av retningene. # Går det netto noe vei?
1 # Hva gjør vi om før vi regner ut Δ*G*? # entropien fra J til kJ # entalpien fra kJ til mol | temperaturen fra K til °C | entropien fra mol til gram # Δ*H* er i kJ og Δ*S* i J/K. Del Δ*S* på 1000. # Hvilken av verdiene står i en annen energienhet?
2 # Δ*H* er negativ og Δ*S* er positiv. Når er reaksjonen spontan? # ved alle temperaturer # bare når det er varmt | bare når det er kaldt | aldri # Begge leddene i Δ*G* = Δ*H* − *T*Δ*S* blir negative. # Hva gjør hvert ledd med ΔG?
2 # Is smelter over 0 °C. Hva må gjelde for Δ*H* og Δ*S*? # begge er positive # begge er negative | Δ*H* negativ og Δ*S* positiv | Δ*H* positiv og Δ*S* negativ # Smelting krever varme og gir mer frihet. Derfor skjer den bare når det er varmt nok. # Trengs det varme? Får molekylene mer frihet?
2 # Hva blir 25 °C i kelvin? # 298 K # 248 K | 25 K | 273 K # 25 + 273 = 298. # Legg til 273.
2 # En reaksjon har Δ*G*° = −50 kJ, men ingenting skjer når stoffene blandes. Hva er grunnen? # Aktiveringsenergien er høy # Δ*G*° er regnet ut feil | Reaksjonen er ikke spontan likevel | Entropien i stoffene er null # Spontan betyr at reaksjonen *kan* gå. Hvor fort avhenger av aktiveringsenergien, så her trengs det varme eller en katalysator. # Sier ΔG noe om fart?
3 # Koking av vann har Δ*H* = 41 kJ/mol og Δ*S* = 109 J/(K·mol). Hva er *T* når Δ*G* = 0? # omtrent 376 K, altså kokepunktet # omtrent 298 K, altså romtemperatur | omtrent 0,38 K, nær det absolutte nullpunktet | omtrent 109 K, langt under frysepunktet # 41 000 : 109 = 376 K, eller 103 °C. Små avvik kommer av avrundede verdier. # Del 41 000 J på 109 J/K.
3 # Δ*G*° er stor og negativ. Hva er riktig om *K*? # *K* er mye større enn 1 # *K* er mye mindre enn 1 | *K* er lik null | *K* er negativ # Δ*G*° = −*RT* ln *K*. Når Δ*G*° er negativ, må ln *K* være positiv. # Hvilket fortegn må ln K ha?
3 # Hvorfor lages jern av malm ved høy temperatur? # Da blir Δ*G* negativ og farten høy # Da blir jernet edlere enn karbon | Da blir entropien i jernet null | Da blir reaksjonen mer eksoterm # Reduksjonen med karbon gir gass, så Δ*S* er positiv. Høy *T* gjør −*T*Δ*S* stor, og i tillegg går alt raskere. # Hva skjer med leddet −TΔS?
3 # Kan *K* være negativ? # Nei, den er en brøk av positive tall # Ja, når Δ*G*° er positiv | Ja, når reaksjonen er endoterm | Nei, for den er alltid større enn 1 # *K* mellom 0 og 1 gir negativ ln *K* og positiv Δ*G*°. Selve *K* er alltid positiv. # Kan konsentrasjoner være negative?
4 # I kroppen drives mange reaksjoner med positiv Δ*G* framover. Hvordan? # De kobles til spaltingen av ATP # Enzymene gjør Δ*G* negativ ^^ Et enzym senker aktiveringsenergien, men endrer ikke ΔG. | Kroppstemperaturen stiger lokalt | Entropien i cellene er null # Spaltingen av ATP har stor, negativ Δ*G*. Summen av de to reaksjonene blir negativ. # Hva kan legges til for å få en negativ sum?
4 # ~N2 + 3 H2 -> 2 NH3~ er spontan ved 25 °C, men ikke ved 400 °C ved standardtilstand. Hva er forklaringen? # −*T*Δ*S* blir stor og positiv når det er varmt # Δ*H* skifter fortegn når det blir varmt | Ammoniakk brenner opp ved 400 °C | Katalysatoren slutter å virke # Δ*S*° er −199 J/K. Ved 673 K er −*T*Δ*S*° = +134 kJ, som er mer enn −92 kJ. # Regn ut TΔS ved 673 K.
4 # Δ*G* og Δ*G*° er ikke det samme. Hva er forskjellen? # Δ*G* gjelder de konsentrasjonene vi har akkurat nå # Δ*G* gjelder bare for gasser | Δ*G*° er alltid null ved likevekt | Δ*G*° gjelder bare når det er kaldt # Δ*G*° er en fast verdi ved standardtilstand. Ved likevekt er Δ*G* = 0, mens Δ*G*° gir *K*. # Hva betyr tegnet °?
4 # Plast er laget av små molekyler med negativ Δ*H* og negativ Δ*S*. Hva kan skje ved høy temperatur? # Polymeren kan spaltes til monomerer igjen # Polymeren blir enda lengre og sterkere | Polymeren får høyere *K* for å dannes | Ingenting, for binding er for alltid # Når *T* er høy nok, blir Δ*G* for dannelsen positiv. Da går reaksjonen baklengs. Det utnyttes i kjemisk gjenvinning. # Hvilken vei er spontan når T er stor?
5 # ln *K* ble plottet mot 1/*T* og ga en rett linje som stiger mot høyre. Hva forteller det? # Reaksjonen er eksoterm # Reaksjonen er endoterm | Entropien er null | *K* er uavhengig av temperaturen # Mot høyre er 1/*T* større, altså kaldere. *K* øker når det blir kaldere, og da er reaksjonen eksoterm. # Er høy 1/T varmt eller kaldt?
5 # En elev regner ut Δ*G* = 178 − 298 · 161 = −47 800 kJ. Hvordan burde eleven sett at det er galt? # Tallet er urimelig stort for en reaksjon # Svaret har feil enhet, det skulle vært K | Δ*G* kan aldri være negativ | 298 K er for høy temperatur # Reaksjoner har typisk titalls til noen tusen kJ. Entropien var i J/K og måtte deles på 1000. Riktig svar er +130 kJ. # Er størrelsen rimelig?
5 # Et stoff kan finnes i to krystallformer. A → B har Δ*H* = +2 kJ/mol og Δ*S* = +7 J/(K·mol). Hvilken form er mest stabil ved 25 °C? # B, for *T* er over 286 K # A, for *T* er under 286 K | A, for reaksjonen er endoterm | de er like stabile ved alle temperaturer # 2000 : 7 = 286 K, altså 13 °C. Over den er omdanningen til B spontan. Slik kan tinn endre form når det blir kaldt. # Finn temperaturen der ΔG er null.`,
  T: [{ sp: "Når er en reaksjon av denne typen spontan?", kurver: ["Alltid", "Aldri", "Når det er varmt", "Når det er kaldt"], enkel: true, fra: 2, til: 5, hint: "Tenk på ΔG = ΔH − TΔS. Hva skjer med siste ledd når T er stor?", ting: R`0 # Eksoterm, og det dannes mer gass # Begge leddene gjør ΔG negativ # 1
0 # ΔH = −196 kJ og ΔS = +125 J/K # Slik er det for ~2 H2O2 -> 2 H2O + O2~ # 1
0 # Forbrenning der både ΔH < 0 og ΔS > 0 # Temperaturen betyr ingenting for fortegnet # 2
1 # Endoterm, og gass blir til fast stoff # Begge leddene gjør ΔG positiv # 1
1 # ΔH = +286 kJ og ΔS = −137 J/K # Slik er det for ~3 O2 -> 2 O3~ # 2
1 # ΔH > 0 og ΔS < 0 # Den kan bare drives av energi utenfra # 1
2 # Smelting av et fast stoff # Det krever varme og gir mer frihet # 1
2 # Spalting av kalkstein: ΔH = +178 kJ og ΔS = +161 J/K # Det skjer i en ovn # 1
2 # Fordamping av en væske # Over kokepunktet er den spontan ved 1 bar # 1
2 # ΔH > 0 og ΔS > 0 # Entropien vinner når T er stor # 1
3 # Vann som fryser # ΔH og ΔS er begge negative # 1
3 # Dannelse av ammoniakk: ΔH = −92 kJ og ΔS = −199 J/K # Varmen vinner bare når T er liten # 1
3 # Vanndamp som blir til dugg # Gass blir til væske og avgir varme # 1
3 # ΔH < 0 og ΔS < 0 # Entropien ødelegger når T blir stor # 1` }],
  S: R`1 # Negativ ΔG betyr spontan reaksjon # Positiv ΔG betyr spontan reaksjon
1 # Temperaturen må være i kelvin # Temperaturen må være i grader celsius
2 # En endoterm reaksjon kan være spontan # En endoterm reaksjon kan aldri være spontan
2 # ΔG er null ved likevekt # ΔG er størst ved likevekt
3 # Negativ ΔG° gir K større enn 1 # Negativ ΔG° gir K mindre enn 1
3 # ΔG sier ingenting om farten # Svært negativ ΔG betyr at reaksjonen går fort
4 # En katalysator endrer ikke ΔG # En katalysator gjør ΔG mer negativ
4 # Når ΔH og ΔS har samme fortegn, betyr temperaturen mye # Når ΔH og ΔS har samme fortegn, betyr temperaturen ingenting
5 # ΔG° og K gir den samme informasjonen # ΔG° og K kan peke i hver sin retning`,
  vekt: 5, vP: 1, E: [[2, 5, 3, dgO], [3, 5, 2, tgO], [1, 3, 2, dhO], [4, 5, 2.4, lnkO], [2, 5, 2.4, fireO], [1, 5, 1.8, simGO]]
});
}
