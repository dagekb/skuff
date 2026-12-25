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
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1], stor = s => /^(pH|[α-ωµ])/.test(s) ? s : s[0].toUpperCase() + s.slice(1), punktum = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const [, k, id, d] = /^([bsfm]):([^?]+)(?:\?(.*))?$/.exec(f) || []; if (!k) throw new Error("ukjent figur: " + f); return k === "b" ? F.bilde(id, d ? { spor: d } : {}) : k === "m" ? F.molekyl(id) : F.strek(id, { type: k === "f" ? "full" : "strek" }); };
// Tall med n gjeldende siffer: 0,0250 eller 1,8 · 10⁻⁵. gf er det samme som formel
const hev = n => [...String(n)].map(c => ({ "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" }[c])).join(""), rs = (x, n = 3) => +(x * (1 + 1e-12)).toPrecision(n), eks = x => x ? Math.floor(Math.log10(Math.abs(x)) + 1e-9) : 0;
const tier = (x, n) => { const e = eks(rs(x, n)); return e < -2 || e > n - 1 && e > 1 ? e : 0; }, gd = (x, n) => tall(rs(x, n), Math.max(0, n - 1 - eks(rs(x, n))));
const gs = (x, n = 3) => { const e = tier(x, n); return e ? gd(x / 10 ** e, n) + " · 10" + hev(e) : gd(x, n); }, gf = (x, n = 3) => { const e = tier(x, n); return (e ? gd(x / 10 ** e, n) + ` \\cdot 10^{${e}}` : gd(x, n)).replace("−", "-"); };
// Utregning linje for linje, der Δ står tett inntil bokstaven
// Lange reaksjonslikninger deles ved pilen, så de får plass på mobil
const steg = l => F.steg(l.flatMap(([a, ...b]) => { const m = /^\\text\{([^{}]{22,}?) ([→⇌]) ([^{}]+)\}$/.exec(a) || (/^\\text\{[^{}]{23,}\}$/.test(a) && /^\\text\{([^{}]+) ([→⇌]) ([^{}]+)\}$/.exec(a)); return m ? [[`\\text{${m[1]}}`], [`\\text{${m[2]} ${m[3]}}`, ...b]] : [[a.replace(/Δ/g, "\\Delta ").replace(/\} ([→⇌]) /g, "}\\,\\,$1\\,\\,").replace(/^([→⇌]) (?=\\text)/, "$1\\,\\,"), ...b]]; }));
const SIFF = ["", "", "Svar med to gjeldende siffer.", "Svar med tre gjeldende siffer.", "Svar med fire gjeldende siffer."];
// Flere molekyler ved siden av hverandre i samme målestokk (under hverandre når de er lange)
const molRad = (...l) => { const q = l.map(x => { const s = F.strek(x, { navn: true }), [w, h] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s).slice(1).map(Number); return { w, h, inn: s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "") }; }), W = q.reduce((a, x) => a + x.w, 0) + 26 * (l.length - 1), H = Math.max(...q.map(x => x.h)), sett = (x, a, b, k) => `<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${k.toFixed(3)})">${x.inn}</g>`; if (W < 372) { const k = Math.min(1.35, 366 / W); let x = (372 - W * k) / 2; return F.svg(372, Math.ceil(H * k), q.map(m => { const s = sett(m, x, (H - m.h) * k, k); x += (m.w + 26) * k; return s; }).join(""), { alt: "Strukturformlene til " + og(l), maks: 480 }); } let y = 0; const B = Math.max(...q.map(x => x.w)); return F.svg(Math.ceil(B), Math.ceil(q.reduce((a, x) => a + x.h + 10, 0)), q.map(m => { const s = sett(m, (B - m.w) / 2, y, 1); y += m.h + 10; return s; }).join(""), { alt: "Strukturformlene til " + og(l), maks: 480 }); };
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
  const [id, s, o = {}] = r.av(P), k = s.split(" "), nv = x => delNavn(id, x), om = x => BILDER[id].deler[x][3].replace(/R_f/g, "$R_f$$"), lekk = x => om(x).toLowerCase().includes(nv(x).toLowerCase().replace(/^\d\. /, "").slice(0, 6)), x = r.av(k), form = r.av([["navn", "trykk"], ["navn", "trykk", "tall"], ["trykkom", "om", "tall"], ["trykkom", "om", "tall"], ["trykkom", "om"]][n - 1]);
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
CaCO3(s) # 93 # -1208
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
4 # En kuldepose med ammoniumnitrat og vann blir kald av seg selv. Hva driver prosessen? # Entropien i systemet øker mye # Reaksjonen avgir varme til posen | Entropien i omgivelsene øker mye | Vannet fordamper ut av posen # Prosessen er endoterm, så omgivelsene mister entropi. Ionene som sprer seg, gir mer enn nok til å veie opp for det. # Varmen går feil vei. Hva er igjen?
4 # Diamant har *S*° = 2,4 og grafitt 5,7 J/(K·mol). Hva kan forklare forskjellen? # Atomene i diamant sitter i et stivere gitter # Diamant er dyrere og sjeldnere enn grafitt | Grafitt er en væske ved romtemperatur | Diamant har flere atomer per mol # Lagene i grafitt kan svinge mer. Flere mulige svingninger gir flere mikrotilstander. # Hvem har mest å bevege seg på?
4 # Hvorfor kan vi ikke bruke *S*° i J og Δ*H* i kJ i samme regnestykke? # Tallene blir tusen ganger feil i forhold til hverandre # Joule og kilojoule måler ulike ting | Entropi kan ikke gjøres om til kJ | Entalpi gjelder bare per gram # Gjør alltid om til samme enhet først. Dette er en av de vanligste feilene i termokjemi. # Hva betyr kilo?
5 # En elev sier: «Evolusjon strider mot entropiloven, for organismer blir mer ordnet.» Hva er feil? # Jorda får energi fra sola, så omgivelsene må regnes med # Organismer har høyere entropi enn gass | Entropiloven gjelder bare for kjemiske reaksjoner | Entropien i jorda er konstant # Loven gjelder den samlede entropien. Sola sprer enorme mengder energi, og det gir rom for lokal orden. # Er jorda et isolert system?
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
const dgO = (n, r) => { const x = r.av(GRX), T = n < 3 ? 298 : r.av(/\(l\)/.test(x.l) ? [278, 298, 310, 330] : [298, 350, 400, 500, 600, 800, 1000]), G = x.dH - T * x.dS / 1000; if (Math.abs(G) < 4) return dgO(n, r); return reg(`{lilla:${kjem(x.l)}}\n\nΔ*H*° = ${heltall(x.dH)} kJ og Δ*S*° = ${heltall(x.dS)} J/K. Hva er Δ*G*° ved ${T} K?`, G, "d0", "kJ", [["ΔG° = ΔH° - T \\cdot ΔS°"], [`ΔS° = ${mn(x.dS / 1000)}\\text{ kJ/K}`, "gjør om fra J til kJ"], [`ΔG° = ${x.dH} - ${T} \\cdot (${mn(x.dS / 1000)})`], [`= ${tall(G, 0).replace("−", "-")}\\text{ kJ}`]], { tol: 1.1, hint: "Entropien er i joule og entalpien i kilojoule. Gjør om først.", feil: [[x.dH - T * x.dS, "Du glemte å gjøre om entropien fra J til kJ."], [x.dH + T * x.dS / 1000, "Det skal være minus TΔS. Pass på fortegnet til ΔS."]], t: `Δ*G*° er ${G < 0 ? "negativ, så reaksjonen er **spontan**" : "positiv, så reaksjonen er **ikke spontan**"} ved ${T} K.`, kt: "dg" }); };
const tgO = (n, r) => { const x = r.av(GRX.filter(y => y.dH * y.dS > 0 && y.dH / y.dS * 1000 < (/\(l\)/.test(y.l) ? 400 : 4000))), T = x.dH / x.dS * 1000; return reg(`{lilla:${kjem(x.l)}}\n\nΔ*H*° = ${heltall(x.dH)} kJ og Δ*S*° = ${heltall(x.dS)} J/K. Ved hvilken temperatur er Δ*G*° lik null?`, T, 3, "K", [["0 = ΔH° - T \\cdot ΔS°"], [`T = \\frac{ΔH°}{ΔS°} = \\frac{${x.dH * 1000}\\text{ J}}{${x.dS}\\text{ J/K}} = ${tall(rs(T, 3), 0)}\\text{ K}`]], { hel: true, hint: "Sett ΔG lik null og løs for T. Bruk samme energienhet i begge.", feil: [[T / 1000, "Gjør om entalpien fra kJ til J."], [1 / T * 1e6, "Du delte motsatt vei."]], t: `Reaksjonen er spontan ${x.dS > 0 ? "over" : "under"} denne temperaturen. Vi regner som om Δ*H*° og Δ*S*° ikke endrer seg med temperaturen.`, kt: "tg" }); };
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
    { t: `Eksempel: Kalkstein, ${kjem("CaCO3")}, blir til brent kalk og karbondioksid i en ovn. Δ*H*° = 179 kJ og Δ*S*° = 161 J/K. **Gjør om entropien til kJ/K**, ellers blir svaret helt feil.`, f: steg([["ΔG° = 179 - 298 \\cdot 0,161"], ["= 131\\text{ kJ}", "ikke spontan ved 25 °C"], ["T = \\frac{179\\,000}{161} = 1110\\text{ K}", "her blir ΔG° null, omtrent 840 °C"]]) },
    { t: "Grafen viser det samme. Linjen starter i Δ*H* når *T* = 0, og heller nedover når Δ*S* er positiv. Der den krysser nullinjen, snur reaksjonen.", f: F.gibbs({ dH: 179, dS: 161, T: 1200, til: 1600 }) },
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
5 # En elev regner ut Δ*G* = 179 − 298 · 161 = −47 800 kJ. Hvordan burde eleven sett at det er galt? # Tallet er urimelig stort for en reaksjon # Svaret har feil enhet, det skulle vært K | Δ*G* kan aldri være negativ | 298 K er for høy temperatur # Reaksjoner har typisk titalls til noen tusen kJ. Entropien var i J/K og måtte deles på 1000. Riktig svar er +131 kJ. # Er størrelsen rimelig?
5 # Et stoff kan finnes i to krystallformer. A → B har Δ*H* = +2 kJ/mol og Δ*S* = +7 J/(K·mol). Hvilken form er mest stabil ved 25 °C? # B, for *T* er over 286 K # A, for *T* er under 286 K | A, for reaksjonen er endoterm | de er like stabile ved alle temperaturer # 2000 : 7 = 286 K, altså 13 °C. Over den er omdanningen til B spontan. Slik kan tinn endre form når det blir kaldt. # Finn temperaturen der ΔG er null.`,
  T: [{ sp: "Når er en reaksjon av denne typen spontan?", kurver: ["Alltid", "Aldri", "Når det er varmt", "Når det er kaldt"], enkel: true, fra: 2, til: 5, hint: "Tenk på ΔG = ΔH − TΔS. Hva skjer med siste ledd når T er stor?", ting: R`0 # Eksoterm, og det dannes mer gass # Begge leddene gjør ΔG negativ # 1
0 # ΔH = −196 kJ og ΔS = +125 J/K # Slik er det for ~2 H2O2 -> 2 H2O + O2~ # 1
0 # Forbrenning der både ΔH < 0 og ΔS > 0 # Temperaturen betyr ingenting for fortegnet # 2
1 # Endoterm, og gass blir til fast stoff # Begge leddene gjør ΔG positiv # 1
1 # ΔH = +286 kJ og ΔS = −137 J/K # Slik er det for ~3 O2 -> 2 O3~ # 2
1 # ΔH > 0 og ΔS < 0 # Den kan bare drives av energi utenfra # 1
2 # Smelting av et fast stoff # Det krever varme og gir mer frihet # 1
2 # Spalting av kalkstein: ΔH = +179 kJ og ΔS = +161 J/K # Det skjer i en ovn # 1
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

/* ============================== SVAKE SYRER OG BASER ============================== */
const lg = x => Math.log10(x), KW = 1e-14, pk2 = x => tall(x, 2), pt = x => tall(x, 2).replace("−", "-");
// Svake syrer: navn # syren # basen # pKa
const SYR = rader(R`metansyre # HCOOH # HCOO^- # 3.75
etansyre # CH3COOH # CH3COO^- # 4.76
propansyre # C2H5COOH # C2H5COO^- # 4.87
benzosyre # C6H5COOH # C6H5COO^- # 4.20
melkesyre # C3H6O3 # C3H5O3^- # 3.86
hydrogenfluorid # HF # F^- # 3.17
hypoklorsyrling # HClO # ClO^- # 7.40
ammonium # NH4^+ # NH3 # 9.25
salpetersyrling # HNO2 # NO2^- # 3.25`).map(([navn, a, b, p]) => ({ navn, a, b, p: +p, K: rs(10 ** -p, 2) }));
const BAS = rader(R`ammoniakk # NH3 # NH4^+ # 1.8e-5
metylamin # CH3NH2 # CH3NH3^+ # 4.6e-4
trimetylamin # (CH3)3N # (CH3)3NH^+ # 6.3e-5
etanation # CH3COO^- # CH3COOH # 5.7e-10
karbonation # CO3^2- # HCO3^- # 2.1e-4`).map(([navn, b, a, K]) => ({ navn, b, a, K: +K }));
const konsS = r => r.av([.05, .1, .1, .15, .2, .25, .3, .5, .8, 1]), eksakt = (K, c) => (-K + Math.sqrt(K * K + 4 * K * c)) / 2;
const phSyreO = (n, r) => { const s = r.av(SYR), c = konsS(r), x = Math.sqrt(s.K * c); if (x / c > .05) return phSyreO(n, r); const pH = -lg(x); return reg(`Hva er pH i ${gd(c, 2)} mol/L ${kjem(s.a)}?\n\n*K*ₐ = ${gs(s.K, 2)}`, pH, "d2", "", [[ktx(`${s.a} + H2O <=> ${s.b} + H3O^+`)], [`K_a = \\frac{${kc(s.b)} \\cdot ${kc("H3O^+")}}{${kc(s.a)}} = \\frac{x^{2}}{${gd(c, 2)} - x}`], [`x ≈ \\sqrt{${gf(s.K, 2)} \\cdot ${gd(c, 2)}}`, `x er liten sammenlignet med ${gd(c, 2)}`], [`= ${gf(x, 2)}`], [`\\text{pH} = -\\lg(${gf(x, 2)}) = ${pt(pH)}`]], { tol: .025, hint: "Konsentrasjonen av H₃O⁺ er omtrent kvadratroten av Kₐ · c.", feil: [[-lg(c), "Dette er en svak syre. Bare en liten del er protolysert."], [-lg(s.K * c), "Du mangler å ta kvadratroten."], [s.p, "Det er pKₐ. pH avhenger også av konsentrasjonen."]], kt: "phs" }); };
const kaO = (n, r) => { const s = r.av(SYR), c = konsS(r), x0 = eksakt(s.K, c), pH = Math.round(-lg(x0) * 100) / 100, x = 10 ** -pH, K = x * x / (c - x); return reg(`En løsning av en svak syre HA har konsentrasjonen ${gd(c, 2)} mol/L og pH = ${pk2(pH)}. Hva er *K*ₐ?`, K, 2, "", [[`${kc("H3O^+")} = 10^{-${pt(pH)}} = ${gf(x, 2)}`], [`K_a = \\frac{(${gf(x, 2)})^{2}}{${gd(c, 2)}${x / c > .03 ? ` - ${gf(x, 2)}` : ""}} = ${gf(K, 2)}`, x / c > .03 ? "syren som er protolysert, trekkes fra" : "det som er protolysert, er så lite at vi ikke trekker det fra"]], { hint: "Finn konsentrasjonen av H₃O⁺ fra pH. Den er lik konsentrasjonen av A⁻.", feil: [[x / c, "Husk at H₃O⁺ ganges med A⁻, så det blir i andre."]], tol: Math.max(.16, .04 * K / 10 ** eks(K)), kt: "kas" }); };
const pkaO = (n, r) => { const s = r.av(SYR), K = r.des(1.1, 9.8, 1) * 10 ** -r.hel(3, 10), k = r.hel(0, 2); if (k === 0) return reg(`En syre har *K*ₐ = ${gs(K, 2)}. Hva er p*K*ₐ?`, -lg(K), "d2", "", [["\\text{p}K_a = -\\lg K_a"], [`= -\\lg(${gf(K, 2)}) = ${pt(-lg(K))}`]], { hint: "p betyr −lg, akkurat som i pH.", feil: [[-Math.log(K), "Bruk lg, ikke ln."]], kt: "pka" }); if (k === 1) { const p = r.des(2.5, 10.5, 2); return reg(`En syre har p*K*ₐ = ${pk2(p)}. Hva er *K*ₐ?`, 10 ** -p, 2, "", [["K_a = 10^{-\\text{p}K_a}"], [`= 10^{-${pt(p)}} = ${gf(10 ** -p, 2)}`]], { hint: "Det omvendte av −lg er 10 opphøyd i minus tallet.", kt: "kap" }); } return reg(`${stor(s.navn)} har *K*ₐ = ${gs(s.K, 2)}. Hva er $K_b$ for den korresponderende basen ${kjem(s.b)}?\n\n$K_w$ = 1,0 · 10⁻¹⁴`, KW / s.K, 2, "", [["K_a \\cdot K_b = K_w"], [`K_b = \\frac{1,0 \\cdot 10^{-14}}{${gf(s.K, 2)}} = ${gf(KW / s.K, 2)}`]], { hint: "Produktet av de to konstantene er alltid K_w.", kt: "kb" }); };
const phBaseO = (n, r) => { const b = r.av(BAS), c = konsS(r), x = Math.sqrt(b.K * c); if (x / c > .05 || x < 3e-7) return phBaseO(n, r); const pOH = -lg(x), pH = 14 - pOH; return reg(`Hva er pH i ${gd(c, 2)} mol/L ${kjem(b.b)}?\n\n$K_b$ = ${gs(b.K, 2)}`, pH, "d2", "", [[ktx(`${b.b} + H2O <=> ${b.a} + OH^-`)], [`${kc("OH^-")} ≈ \\sqrt{${gf(b.K, 2)} \\cdot ${gd(c, 2)}}`], [`= ${gf(x, 2)}`], [`\\text{pOH} = -\\lg(${gf(x, 2)}) = ${pt(pOH)}`], [`\\text{pH} = 14,00 - ${pt(pOH)} = ${pt(pH)}`]], { tol: .025, hint: "En base gir OH⁻. Finn pOH først, og trekk fra 14.", feil: [[pOH, "Det er pOH. Trekk fra 14."]], kt: "phb" }); };
const gradO = (n, r) => { const s = r.av(SYR.slice(0, 7)), c = r.av([.01, .02, .05, .1, .2, .5]), x = rs(eksakt(s.K, c), 2), g = x / c * 100; return reg(`I ${gd(c, 2)} mol/L ${kjem(s.a)} er ${kjem("[H3O^+]")} = ${gs(x, 2)} mol/L. Hvor mange prosent av syren er protolysert?`, g, 2, "%", [[`\\frac{${gf(x, 2)}}{${gd(c, 2)}} \\cdot 100\\,\\% = ${gf(g, 2)}\\,\\%`]], { hint: "Hvor stor del av syremolekylene har gitt fra seg protonet?", feil: [[x / c, "Gang med 100 for å få prosent."]], tol: Math.max(.15 * 10 ** (eks(g) - 0), g * .03), t: "Hvert protolysert syremolekyl har gitt ett H₃O⁺.", kt: "pgr" }); };
const formO = (n, r) => { const s = r.av(SYR), d = r.av([-2.5, -1.5, 1.5, 2.5, 0]), pH = Math.round((s.p + d) * 10) / 10; if (pH > 13) return formO(n, r); const sv = d === 0 ? "omtrent like mye av begge" : d < 0 ? kjem(s.a) : kjem(s.b); return { type: "valg", sp: `${stor(s.navn)} har p*K*ₐ = ${pk2(s.p)}. Hva er det mest av i en løsning med pH ${tall(pH, 1)}?`, valg: [kjem(s.a), kjem(s.b), "omtrent like mye av begge"], svar: sv, hint: "Er det mye eller lite H⁺ sammenlignet med pKₐ?", losning: d === 0 ? "Når pH er lik p*K*ₐ, er det like mye av syren og basen." : `pH er ${d < 0 ? "lavere" : "høyere"} enn p*K*ₐ. ${d < 0 ? "Det er mange protoner til stede, så syreformen dominerer." : "Det er få protoner til stede, så syren har gitt fra seg sitt."} Forholdet er omtrent ${heltall(10 ** Math.abs(d))} : 1.` }; };
const sterkO = (n, r) => { const [a, b, c] = r.trekk(SYR, 3), l = [a, b, c].sort((x, y) => x.p - y.p); return r.sjanse(.5) ? { type: "valg", sp: "Hvilken syre er sterkest?", fig: F.tabell([["Syre", "pKₐ"], ...r.bland(l).map(x => [kjem(x.a), pk2(x.p)])]), valg: l.map(x => kjem(x.a)), svar: kjem(l[0].a), hint: "p betyr −lg. Hva betyr en lav verdi da?", losning: `Lavest p*K*ₐ gir høyest *K*ₐ, og da er syren sterkest. **${kjem(l[0].a)}** har p*K*ₐ = ${pk2(l[0].p)}.` } : { type: "valg", sp: "Hvilken base er sterkest?", fig: F.tabell([["Syre", "Base", "pKₐ for syren"], ...r.bland(l).map(x => [kjem(x.a), kjem(x.b), pk2(x.p)])]), valg: l.map(x => kjem(x.b)), svar: kjem(l[2].b), hint: "En svak syre har en sterk korresponderende base.", losning: `Den svakeste syren har høyest p*K*ₐ. Basen dens holder best på protonet. **${kjem(l[2].b)}** er sterkest.` }; };
// Begerglass med sterk og svak syre
FIG.sterkSvak = () => F.svg(366, 226, ["Sterk syre: HCl", "Svak syre: HA"].map((t, i) => { const x = 10 + i * 184, dot = (a, b, f, s, r = 13) => `<circle cx="${x + a}" cy="${b}" r="${r}" fill="${f}" stroke="#2c2a45" stroke-width="1.5"/>` + F.tx(x + a, b + 4.5, s, { s: 12, f: "#1d1a2f" }), P = [[26, 92], [62, 80], [100, 90], [136, 78], [40, 130], [80, 124], [120, 130], [28, 166], [66, 168], [106, 170], [140, 160], [146, 118]];
  const inn = i ? [[30, 88], [88, 84], [136, 96], [40, 132], [96, 128], [66, 166], [128, 162]].map(([a, b], j) => j === 4 ? dot(a - 14, b, "#8fb8ff", "A⁻") + dot(a + 24, b + 4, "#ff9a8c", "H⁺", 11) : `<g>${dot(a - 7, b, "#8fb8ff", "A")}${dot(a + 11, b, "#ff9a8c", "H", 9)}</g>`) : P.map(([a, b], j) => j % 2 ? dot(a, b, "#b9e3a4", "Cl⁻") : dot(a, b, "#ff9a8c", "H⁺", 11));
  return `<path d="M${x + 4} 34V188Q${x + 4} 196 ${x + 12} 196H${x + 158}Q${x + 166} 196 ${x + 166} 188V34" fill="none" stroke="#5b6b95" stroke-width="3"/><path d="M${x + 6} 58H${x + 164}V188Q${x + 164} 194 ${x + 158} 194H${x + 12}Q${x + 6} 194 ${x + 6} 188Z" fill="#dff1fb"/>` + inn.map((g, j) => A.inn(g, .2 + i * .6 + j * .05)).join("") + F.tx(x + 85, 218, t, { s: 15 }); }).join(""), { alt: "I sterk syre er alle molekylene delt i ioner. I svak syre er bare få av dem delt.", maks: 480 });
lag({
  id: "kj2-svaksyre", navn: "Svake syrer og baser", ikon: "pKₐ", om: "Bruke syrekonstanten til å regne ut pH når bare litt av syren er protolysert.",
  forklar: () => [
    { t: `Saltsyre og eddiksyre med samme konsentrasjon har svært ulik pH: 1,0 og 2,9 i 0,1 mol/L. I saltsyre er *alle* molekylene protolysert. I eddiksyre er det bare omtrent ett av hundre. Resten er hele molekyler.`, f: FIG.sterkSvak() },
    { t: `Protolysen av en svak syre er en **likevekt**. Da kan vi bruke massevirkningsloven. Konstanten heter **syrekonstanten** *K*ₐ. Vann er løsemiddel og er ikke med i uttrykket.`, f: steg([[ktx("HA + H2O <=> A^- + H3O^+")], [`K_a = \\frac{${kc("A^-")} \\cdot ${kc("H3O^+")}}{${kc("HA")}}`]]) },
    { t: `Tallene er små, så vi bruker ofte p*K*ₐ, som er −lg *K*ₐ. Det virker som pH: lav p*K*ₐ betyr **sterkere** syre. Etansyre har *K*ₐ = 1,7 · 10⁻⁵ og p*K*ₐ = 4,76.`, f: F.tabell([["Syre", "Kₐ", "pKₐ"], ...SYR.filter(x => ["HF", "HCOOH", "CH3COOH", "NH4^+"].includes(x.a)).sort((a, b) => a.p - b.p).map(x => [kjem(x.a), gs(x.K, 2), pk2(x.p)])]) },
    { t: `Hvor sur er 0,10 mol/L etansyre? Det dannes like mye ${kjem("A^-")} som ${kjem("H3O^+")}, og vi kaller det *x*. Siden *x* er svært liten, er 0,10 − *x* nesten 0,10.`, f: steg([["\\frac{x \\cdot x}{0,10 - x} = 1,7 \\cdot 10^{-5}"], ["x ≈ \\sqrt{1,7 \\cdot 10^{-5} \\cdot 0,10}"], ["= 1,3 \\cdot 10^{-3}", "forenklingen er god nok når x er under 5 % av 0,10"], ["\\text{pH} = -\\lg(1,3 \\cdot 10^{-3}) = 2,88"]]) },
    { t: `Mål pH selv i tankene: trykk på delene og se hvordan pH-meteret virker. Kjenner vi pH og konsentrasjonen, kan vi regne baklengs og finne *K*ₐ for en ukjent syre.`, f: F.bilde("phmeter", { utforsk: true }) },
    { t: `Når syren har gitt fra seg protonet, er resten en **base**. Jo svakere syren er, jo sterkere er basen. De to konstantene henger sammen med vannets ioneprodukt.`, f: steg([["K_a \\cdot K_b = K_w = 1,0 \\cdot 10^{-14}"], ["\\text{p}K_a + \\text{p}K_b = 14,00"], [`K_b(${ktx("CH3COO^-")}) = \\frac{1,0 \\cdot 10^{-14}}{1,7 \\cdot 10^{-5}} = 5,9 \\cdot 10^{-10}`]]) },
    { t: `Derfor kan et **salt** gi sur eller basisk løsning. Natriumetanat er svakt basisk, for etanationet tar opp protoner fra vannet. Ammoniumklorid er svakt surt, for ${kjem("NH4^+")} er en svak syre. Natriumklorid er nøytralt.`, f: F.tabell([["Salt", "Ionet som reagerer", "Løsningen"], [kjem("NaCl"), "ingen", "nøytral"], [kjem("CH3COONa"), kjem("CH3COO^-") + " (base)", "basisk"], [kjem("NH4Cl"), kjem("NH4^+") + " (syre)", "sur"]]) },
    { t: "Husk: **sterk** handler om hvor mye som er protolysert, **konsentrert** om hvor mye det er i alt. For en svak syre er [H₃O⁺] omtrent √(Kₐ · c). Er pH lik pKₐ, er det like mye av syren og basen." }
  ],
  B: R`syrekonstant # likevektskonstanten for protolysen av en syre i vann
basekonstant # likevektskonstanten når en base tar opp et proton fra vann
protolysegrad # hvor stor del av syremolekylene som har avgitt protonet
korresponderende syre-base-par # to stoffer som bare skiller seg med ett proton
vannets ioneprodukt # produktet av konsentrasjonene av H₃O⁺ og OH⁻, 1,0 · 10⁻¹⁴ ved 25 °C
amfolytt # stoff som kan være både syre og base
flerprotisk syre # syre som kan avgi flere protoner, ett om gangen
svak syre # syre som bare delvis er protolysert i vann`,
  Q: R`1 # Hva kjennetegner en svak syre? # Bare en del av molekylene er protolysert # Konsentrasjonen er lav | pH er alltid over 7 | Den er ufarlig å søle med # Ordet svak handler om likevekten, ikke om konsentrasjonen. En konsentrert svak syre kan være sterkt etsende. # Se på det høyre begerglasset. # sterkSvak
1 # Hvilken p*K*ₐ hører til den sterkeste syren? # 2,0 # 4,8 | 7,2 | 9,3 # Lav p*K*ₐ betyr høy *K*ₐ. # p betyr −lg.
1 # Hva er den korresponderende basen til ~CH3COOH~? # ~CH3COO^-~ # ~OH^-~ | ~CH3COOH2^+~ | ~H2O~ # Ta bort ett proton, ~H^+~, fra syren. # Hva er igjen når protonet er borte?
1 # Hva er pH i en nøytral løsning ved 25 °C? # 7,00 # 0 | 1,00 | 14,00 # Da er ~[H3O^+]~ og ~[OH^-]~ begge 1,0 · 10⁻⁷ mol/L. # Midt på skalaen.
2 # To syrer har samme konsentrasjon. Den ene har pH 1,0 og den andre 3,1. Hva betyr det? # Den med pH 3,1 er svakest # Den med pH 3,1 er mest konsentrert | Den med pH 1,0 er mest fortynnet | De er like sterke, men måles ulikt # Like mye syre, men færre ~H3O^+~. Da er en mindre del protolysert. # Hvem har gitt fra seg flest protoner?
2 # Hvorfor er ikke vann med i uttrykket for *K*ₐ? # Konsentrasjonen av vannet er nesten konstant # Vann reagerer ikke med syren | Vann er en gass | Vann har verken syre- eller baseegenskaper # Det er over 55 mol vann per liter, og bare en ørliten del reagerer. Den konstanten er bakt inn i *K*ₐ. # Hvor mye vann er det i forhold til syren?
2 # Hva skjer med ~[OH^-]~ når ~[H3O^+]~ blir ti ganger større? # Den blir ti ganger mindre # Den blir ti ganger større | Den er uendret | Den blir null # Produktet er alltid 1,0 · 10⁻¹⁴ ved 25 °C. # Hva er konstant?
2 # Hvilket salt gir en basisk løsning? # natriumkarbonat # natriumklorid | ammoniumklorid | kaliumnitrat # ~CO3^2- + H2O <=> HCO3^- + OH^-~. Karbonat er en svak base. # Hvilket negativt ion kommer fra en svak syre?
3 # En svak syre fortynnes ti ganger. Hva skjer med protolysegraden? # Den øker # Den minker | Den er uendret | Den blir 100 % # Fortynning favoriserer siden med flest partikler. En større andel protolyseres, men ~[H3O^+]~ minker likevel. # Hva sier Le Chatelier om flere partikler?
3 # pH øker ikke med 1, men med omtrent 0,5, når en svak syre fortynnes ti ganger. Hvorfor? # ~[H3O^+]~ følger kvadratroten av konsentrasjonen # p*K*ₐ endres med 0,5 når vi tynner ut | Halvparten av syren fordamper når den fortynnes | Vannet nøytraliserer halvparten av syren # √10 er omtrent 3,2, og lg 3,2 er 0,5. For en sterk syre ville pH økt med 1. # Se på formelen √(Kₐ · c).
3 # Hvorfor er kloretansyre sterkere enn etansyre? # Klor trekker elektroner og gjør A⁻ mer stabil # Klor avgir et ekstra proton til vannet | Klor gjør molekylet lettere å løse i vann | Klor binder seg til hydroksidioner # Når ladningen i anionet spres og dempes, blir det lettere å gi fra seg protonet. # Hva gjør et elektronegativt atom i nærheten?
3 # ~HCO3^-~ kan både ta opp og avgi et proton. Hva kaller vi det? # en amfolytt # en indikator | en sterk syre | en katalysator # Det blir ~H2CO3~ når det tar opp et proton, og ~CO3^2-~ når det avgir ett. # Det greske ordleddet betyr «begge deler».
4 # Et legemiddel er en svak syre med p*K*ₐ 3,5. Den nøytrale formen går lettest gjennom cellemembraner. Hvor er det mest av denne formen? # i magesekken, der pH er rundt 2 # i tynntarmen, der pH er rundt 7 | like mye begge steder | bare der pH er nøyaktig 3,5 # Når pH er lavere enn p*K*ₐ, er det mest av den protonerte formen HA, som er uten ladning. (Likevel tas mye opp i tarmen, for den har svært stor overflate.) # Når er syren hel?
4 # Når kan vi ikke forenkle *c* − *x* til *c*? # Når syren er ganske sterk og svært fortynnet # Når syren er svært svak og konsentrert | Når temperaturen er 25 °C | Når syren er løst i vann # Da er *x* en stor del av *c*. Er *x* over omtrent 5 % av *c*, må andregradslikningen løses. # Når blir protolysegraden høy?
4 # ~HCO3^-~ har p*K*ₐ 10,3 og er en svært svak syre. Hva kan vi si om ~CO3^2-~? # Det er en nokså sterk base # Det er en nokså sterk syre | Det er nøytralt i vann | Det har samme styrke som ~HCO3^-~ # Svak syre betyr at basen holder godt på protonet. # Hva er sammenhengen mellom styrken til syren og basen?
4 # Regn vil naturlig ha pH omtrent 5,6. Hva er forklaringen? # ~CO2~ fra lufta gir en svak syre # Skyene inneholder saltsyre fra havet | Regnvann har høyere temperatur enn 25 °C | Oksygen protolyseres i vannet # ~CO2 + 2 H2O <=> HCO3^- + H3O^+~. Forurensning med ~SO2~ og ~NO2~ kan gi enda lavere pH. # Hvilken gass i lufta reagerer med vann?
5 # En syre har pH 2,6 når den er 0,10 mol/L, og pH 2,1 når den er 1,0 mol/L. Hva er syren? # svak, for ti ganger mer syre senker pH med bare 0,5 # sterk, for pH synker når konsentrasjonen øker | sterk, for begge verdiene er under 3 | svak, for pH burde vært over 7 # En sterk syre ville endret pH med 1,0. For en svak syre følger ~[H3O^+]~ kvadratroten av konsentrasjonen. # Hvor mye ville en sterk syre endret pH?
5 # Vann på 60 °C har pH 6,5, men er nøytralt. Hvordan kan det stemme? # $K_w$ øker med temperaturen # Vann blir en syre når det varmes | pH-meteret viser alltid feil i varmt vann | Det er mer ~H3O^+~ enn ~OH^-~ i varmt vann # Protolysen av vann er endoterm, så det er mer av begge ionene når det er varmt. Nøytralt betyr at det er like mye av dem. # Hva betyr nøytral egentlig?
5 # Tre sure løsninger med samme pH titreres. Prøve C trenger dobbelt så mye base. Hva kan forklare det? # C inneholder en svakere syre i høyere konsentrasjon # C er en sterkere syre i samme konsentrasjon | C har lavere stoffmengde syre enn de andre | C er blitt varmere under titreringen # pH viser bare de frie protonene. Titreringen teller alle, også de som sitter fast i hele molekyler. # Hva måler pH, og hva måler en titrering?`,
  T: [{ sp: "Hva slags løsning gir saltet i vann?", kurver: ["Sur", "Nøytral", "Basisk"], hva: ["salter som gir sur løsning", "salter som gir nøytral løsning", "salter som gir basisk løsning"], fra: 1, til: 5, hint: "Kommer ett av ionene fra en svak syre eller en svak base? Det er det som reagerer med vannet.", ting: R`0 # ~NH4Cl~ # ~NH4^+~ er en svak syre # 1
0 # ~NH4NO3~ # ~NH4^+~ er en svak syre, og nitrat reagerer ikke # 1
0 # ~NaHSO4~ # ~HSO4^-~ avgir et proton # 2
0 # ~FeCl3~ # Små ioner med høy ladning gjør vannet rundt seg surt # 2
0 # ~AlCl3~ # ~Al^3+~ trekker så sterkt på vannet at det avgir protoner # 2
1 # ~NaCl~ # Ingen av ionene reagerer med vann # 1
1 # ~KNO3~ # Ingen av ionene reagerer med vann # 1
1 # ~KBr~ # Begge kommer fra en sterk syre og en sterk base # 1
1 # ~NaClO4~ # Perklorat kommer fra en svært sterk syre # 2
1 # ~LiCl~ # Ingen av ionene reagerer med vann # 1
2 # ~CH3COONa~ # Etanat er en svak base # 1
2 # ~Na2CO3~ # Karbonat er en svak base # 1
2 # ~NaF~ # Fluorid er basen til den svake syren HF # 2
2 # ~Na3PO4~ # Fosfat er en ganske sterk base # 1
2 # ~NaClO~ # Hypokloritt er basen til en svak syre # 2` }, { sp: "Er syren sterk eller svak i vann?", kurver: ["Sterk syre", "Svak syre"], hva: ["sterke syrer", "svake syrer"], til: 3, hint: "Det er bare noen få sterke syrer, og de er uorganiske.", ting: R`0 # ~HCl~ # Saltsyre er fullstendig protolysert # 1
0 # ~HNO3~ # Salpetersyre er fullstendig protolysert # 1
0 # ~H2SO4~ # Det første protonet er helt avgitt # 1
0 # ~HBr~ # Hydrogenbromid er en sterk syre # 2
0 # ~HI~ # Hydrogenjodid er en sterk syre # 2
0 # ~HClO4~ # Perklorsyre er en av de sterkeste # 2
1 # ~CH3COOH~ # Etansyre er bare delvis protolysert # 1
1 # ~HF~ # Bindingen mellom H og F er svært sterk # 2
1 # ~H2CO3~ # Karbonsyre er svak # 1
1 # ~H3PO4~ # Fosforsyre er middels svak # 2
1 # ~HCOOH~ # Metansyre finnes i maur # 1
1 # ~NH4^+~ # Ammonium er en svært svak syre # 1
1 # ~C6H5COOH~ # Benzosyre er et konserveringsmiddel # 2` }],
  S: R`1 # Lav pKₐ betyr sterkere syre # Høy pKₐ betyr sterkere syre
1 # En svak syre er delvis protolysert # En svak syre er alltid fortynnet
2 # I et par er pKₐ for syren pluss pK for basen lik 14 # I et par er pKₐ for syren pluss pK for basen lik 7
2 # En svak syre har en sterkere korresponderende base # En svak syre har en svakere korresponderende base
3 # Protolysegraden øker når syren fortynnes # Protolysegraden minker når syren fortynnes
3 # Natriumetanat gir en basisk løsning # Natriumetanat gir en nøytral løsning
4 # Kₐ endres ikke når vi tynner ut syren # Kₐ blir mindre når vi tynner ut syren
5 # Når pH er lik pKₐ, er det like mye syre og base # Når pH er lik pKₐ, er all syren protolysert`,
  vekt: 5, E: [[2, 5, 3.4, phSyreO], [3, 5, 2, kaO], [1, 5, 2.6, pkaO], [3, 5, 1.8, phBaseO], [2, 4, 1.4, gradO], [2, 5, 1.6, formO], [1, 3, 2.4, sterkO]]
});

/* ============================== BUFFERLØSNINGER ============================== */
const BUF = [...SYR.filter(x => ["CH3COOH", "HCOOH", "NH4^+", "C3H6O3", "C6H5COOH"].includes(x.a)), { navn: "dihydrogenfosfat", a: "H2PO4^-", b: "HPO4^2-", p: 7.21 }, { navn: "hydrogenkarbonat", a: "HCO3^-", b: "CO3^2-", p: 10.33 }];
const bufL = (s, A, B, enh = "") => [["\\text{pH} = \\text{p}K_a + \\lg \\frac{" + kc(s.b) + "}{" + kc(s.a) + "}"], [`= ${pt(s.p)} + \\lg \\frac{${A}}{${B}} = ${pt(s.p + lg(+String(A).replace(",", ".") / +String(B).replace(",", ".")))}`]];
const bufO = (n, r) => { const s = r.av(BUF), cs = r.des(.1, .6, 2), cb = r.des(.1, .6, 2); if (cs === cb && n > 1) return bufO(n, r); const pH = s.p + lg(cb / cs);
  if (n < 4 || r.sjanse(.4)) return reg(`En buffer inneholder ${tall(cs, 2)} mol/L ${kjem(s.a)} og ${tall(cb, 2)} mol/L ${kjem(s.b)}. Hva er pH?\n\np*K*ₐ = ${pk2(s.p)}`, pH, "d2", "", bufL(s, tall(cb, 2), tall(cs, 2)), { tol: .011, hint: "Basen over, syren under i brøken. Bruk bufferlikningen.", feil: [[s.p - lg(cb / cs), "Du har snudd brøken. Basen skal stå øverst."], [s.p + Math.log(cb / cs), "Bruk lg, ikke ln."]], kt: "buf" });
  const V1 = r.av([25, 50, 75, 100, 150, 200]), V2 = r.av([25, 50, 75, 100, 150, 200]), ns = cs * V1, nb = cb * V2, p2 = s.p + lg(nb / ns); return reg(`Vi blander ${V1} mL ${tall(cs, 2)} mol/L ${kjem(s.a)} med ${V2} mL ${tall(cb, 2)} mol/L ${kjem(s.b)}. Hva er pH?\n\np*K*ₐ = ${pk2(s.p)}`, p2, "d2", "", [[`n(${ktx(s.a)}) = ${tall(cs, 2)} \\cdot ${V1} = ${tall(ns, 2)}\\text{ mmol}`], [`n(${ktx(s.b)}) = ${tall(cb, 2)} \\cdot ${V2} = ${tall(nb, 2)}\\text{ mmol}`], [`\\text{pH} = ${pt(s.p)} + \\lg \\frac{${tall(nb, 2)}}{${tall(ns, 2)}} = ${pt(p2)}`, "volumet er felles og forkortes"]], { tol: .015, hint: "Regn ut stoffmengdene først. Volumet er det samme for begge i blandingen.", feil: [[pH, "Du må ta hensyn til at volumene er ulike."], [s.p - lg(nb / ns), "Du har snudd brøken."]], kt: "bufv" }); };
const bufTilO = (n, r) => { const s = r.av(BUF), a = r.des(.1, .5, 2), b = r.des(.1, .5, 2), sur = r.sjanse(.5), x = r.des(.01, .06, 2), a2 = a + (sur ? x : -x), b2 = b + (sur ? -x : x), pH = s.p + lg(b2 / a2); return reg(`En buffer inneholder ${tall(a, 2)} mol ${kjem(s.a)} og ${tall(b, 2)} mol ${kjem(s.b)}. Vi tilsetter ${tall(x, 2)} mol ${sur ? "HCl" : "NaOH"}. Hva blir pH?\n\np*K*ₐ = ${pk2(s.p)}`, pH, "d2", "", [[sur ? ktx(`${s.b} + H3O^+ -> ${s.a} + H2O`) : ktx(`${s.a} + OH^- -> ${s.b} + H2O`), "alt som tilsettes, reagerer"], [`n(${ktx(s.b)}) = ${tall(b, 2)} ${sur ? "-" : "+"} ${tall(x, 2)} = ${tall(b2, 2)}\\text{ mol}`], [`n(${ktx(s.a)}) = ${tall(a, 2)} ${sur ? "+" : "-"} ${tall(x, 2)} = ${tall(a2, 2)}\\text{ mol}`], [`\\text{pH} = ${pt(s.p)} + \\lg \\frac{${tall(b2, 2)}}{${tall(a2, 2)}} = ${pt(pH)}`]], { tol: .012, hint: `${sur ? "Syren spiser av basen i bufferen" : "Basen spiser av syren i bufferen"}. Hvor mye er det igjen av hver?`, feil: [[s.p + lg(b / a), "Det er pH før du tilsatte noe."], [s.p + lg((b + (sur ? x : -x)) / (a + (sur ? -x : x))), "Du la til og trakk fra på feil sted."]], kt: "buft" }); };
const forholdO = (n, r) => { const s = r.av(BUF), d = r.des(-.9, .9, 2); if (Math.abs(d) < .1) return forholdO(n, r); const pH = Math.round((s.p + d) * 100) / 100, q = 10 ** (pH - s.p); return reg(`Du skal lage en buffer med pH ${pk2(pH)} av ${kjem(s.a)} og ${kjem(s.b)}. Hva må forholdet mellom basen og syren være?\n\np*K*ₐ = ${pk2(s.p)}`, q, 2, "", [[`\\lg \\frac{${kc(s.b)}}{${kc(s.a)}} = \\text{pH} - \\text{p}K_a = ${pt(pH)} - ${pt(s.p)} = ${pt(pH - s.p)}`], [`\\frac{${kc(s.b)}}{${kc(s.a)}} = 10^{${pt(pH - s.p)}} = ${gf(q, 2)}`]], { hint: "Sett inn pH og pKₐ i bufferlikningen, og løs for brøken.", feil: [[1 / q, "Det er forholdet mellom syren og basen. Snu det."], [Math.abs(pH - s.p), "Det er lg av forholdet. Ta 10 opphøyd i tallet."]], kt: "bufq" }); };
const velgBufO = (n, r) => { const s = r.av(BUF), pH = Math.round((s.p + r.av([-.5, -.3, -.2, .2, .3, .5])) * 10) / 10, f = r.bland(BUF.filter(x => Math.abs(x.p - pH) > 1.1)).slice(0, 3), nv = x => `${kjem(x.a)} og ${kjem(x.b)} (pKₐ ${pk2(x.p)})`; return { type: "valg", sp: `Hvilket syre-base-par er best til en buffer med pH ${tall(pH, 1)}?`, svar: nv(s), feil: f.map(nv), hint: "En buffer virker best når pKₐ er nær den pH-en du vil ha.", losning: `Parets p*K*ₐ bør ligge innenfor omtrent én enhet fra pH. **${pk2(s.p)}** er nærmest ${tall(pH, 1)}. Da er det mye av både syren og basen.` }; };
const simBufO = (n, r) => { const [sp, lo, hi, svn, los] = r.av([["Tilsett **syre** til pH i bufferen er mellom 4,30 og 4,45.", 4.3, 4.45, -45, "Rundt 45 mmol syre har gjort 45 mmol etanat om til etansyre. pH har likevel sunket bare med 0,4."], ["Tilsett **base** til pH i bufferen er mellom 5,20 og 5,40.", 5.2, 5.4, 55, "Rundt 55 mmol base må til før pH har steget en halv enhet. I vannet er pH over 12."], ["Finn hvor mye base som skal til før pH i bufferen er **over 5,76**.", 5.76, 6.4, 85, "Da er forholdet mellom base og syre større enn 10 : 1, og bufferen er nesten brukt opp."], ["Finn hvor mye syre som skal til før pH i bufferen er **under 3,76**.", 3, 3.76, -85, "Da er forholdet mellom syre og base større enn 10 : 1, og bufferen er nesten brukt opp."]]); return { type: "sim", sim: "buffersim", sp: `Bufferen har 100 mmol ${kjem("CH3COOH")} og 100 mmol ${kjem("CH3COO^-")} (pKₐ = 4,76). ${sp}`, start: { n: 0 }, maal: { buffer: [lo, hi] }, riktige: { n: svn }, avlesning: n < 4, hint: "Syre gjør basen i bufferen om til syre. Base gjør det motsatte. Se på forholdet mellom dem.", losning: los }; };
FIG.blod = () => F.svg(360, 176, `<rect x="12" y="52" width="336" height="44" rx="22" fill="#f4b4ac" stroke="#a8322a" stroke-width="2.4"/>` + [[60, 74], [118, 68], [178, 78], [236, 70], [300, 76]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="11" fill="#d9483b" stroke="#8f2a1d" stroke-width="1.6"/><ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#b5372b"/>`).join("") + F.tx(62, 30, "fra cellene: CO₂", { s: 15 }) + F.tx(290, 30, "puster ut CO₂", { s: 15 }) + A.vis(F.linje(62, 36, 62, 54, { b: 3, pil: true, f: "rod" }), .3) + A.vis(F.linje(290, 56, 290, 38, { b: 3, pil: true, f: "bla" }), 1) + F.tx(180, 124, kjem("CO2 + 2 H2O <=> HCO3^- + H3O^+"), { s: 16 }) + F.tx(180, 150, "20 ganger mer HCO₃⁻ enn CO₂ gir pH 7,4", { s: 14, f: "lilla" }), { alt: "Karbondioksid og hydrogenkarbonat holder pH i blodet på 7,4", maks: 460 });
lag({
  id: "kj2-buffer", navn: "Bufferløsninger", ikon: "🛡️", om: "Løsninger som holder pH stabil, i blodet, i havet og på laboratoriet.",
  forklar: () => [
    { t: "En klemme sitron i et glass vann senker pH med flere enheter. Drikker du det samme, endrer pH i blodet seg nesten ikke. Blodet er en **buffer**: en løsning som tåler litt syre eller base uten at pH endrer seg særlig.", f: FIG.blod() },
    { t: `Hemmeligheten er å ha **mye av både en svak syre og basen dens**. Kommer det ${kjem("H3O^+")}, tar basen imot. Kommer det ${kjem("OH^-")}, gir syren fra seg protoner. Trykk på delene.`, f: F.bilde("buffer", { utforsk: true }) },
    { t: "Sammenlign med vann. Tilsett litt syre eller base med glideren. Hva skjer med pH i vannet, og hva skjer i bufferen? Dra helt ut til siden. Når gir bufferen opp?", f: F.sim("buffersim") },
    { t: `pH i en buffer bestemmes av **forholdet** mellom basen og syren. **Bufferlikningen** er bare uttrykket for *K*ₐ skrevet om med −lg.`, f: steg([[`K_a = \\frac{${kc("A^-")} \\cdot ${kc("H3O^+")}}{${kc("HA")}}`], [`\\text{pH} = \\text{p}K_a + \\lg \\frac{${kc("A^-")}}{${kc("HA")}}`, "basen øverst, syren nederst"]]) },
    { t: "Er det like mye av begge, er brøken 1 og lg 1 = 0. Da er pH lik p*K*ₐ. Bufferen virker best der. Er forholdet mer skjevt enn 10 : 1, er det for lite igjen av den ene. Derfor virker en buffer i området p*K*ₐ ± 1.", f: F.tabell([["Base : syre", "pH"], ["1 : 10", "pKₐ − 1"], ["1 : 1", "pKₐ"], ["10 : 1", "pKₐ + 1"]]) },
    { t: `Eksempel: 0,20 mol etanat og 0,20 mol etansyre. Vi tilsetter 0,050 mol HCl. **Først** reagerer alt fullstendig med etanat, **så** bruker vi likningen.`, f: steg([[`n(${ktx("CH3COO^-")}) = 0,20 - 0,050 = 0,15`], [`n(${ktx("CH3COOH")}) = 0,20 + 0,050 = 0,25`], ["\\text{pH} = 4,76 + \\lg \\frac{0,15}{0,25} = 4,54", "bare 0,22 lavere enn før"]]) },
    { t: `**Bufferkapasiteten** er hvor mye syre eller base bufferen tåler. Den er større jo mer konsentrert bufferen er. En buffer kan lages på tre måter: bland syren og saltet av den, tilsett litt sterk base til mye svak syre, eller litt sterk syre til mye svak base.`, f: F.flyt(["Mye svak syre", "litt sterk base", "noe av syren blir til base", "buffer"], { farger: ["rod", "bla", "lilla", "gronn"] }) },
    { t: "Husk: en buffer trenger **et korresponderende par i brukbare mengder**. pH = pKₐ + lg(base/syre). Tilsett først, la det reagere, og regn ut pH etterpå." }
  ],
  B: R`buffer # løsning av en svak syre og basen dens, som holder pH nesten stabil
bufferkapasitet # hvor mye syre eller base bufferen tåler før pH endrer seg mye
bufferområde # pH-området der bufferen virker, omtrent pKₐ pluss eller minus én
bufferlikningen # pH er lik pKₐ pluss lg av forholdet mellom base og syre
sur komponent # den delen av bufferen som reagerer med tilsatt base
basisk komponent # den delen av bufferen som reagerer med tilsatt syre`,
  Q: R`1 # Hva består en buffer av? # en svak syre og den korresponderende basen # en sterk syre og en sterk base | bare en svak syre i vann | en sterk syre og saltet av den # Begge må være til stede i brukbare mengder. Den ene tar seg av tilsatt base, den andre av tilsatt syre. # Den må tåle både syre og base.
1 # Hva skjer med pH når vi tilsetter litt syre til en buffer? # Den synker litt # Den synker flere enheter | Den stiger litt | Den blir 7 # Basen i bufferen tar imot protonene. Litt av basen blir til syre, så pH synker bare svakt. # Hvem tar imot protonene?
1 # Når er pH i en buffer lik p*K*ₐ? # når det er like mye syre og base # når det er mest syre | når det er mest base | når bufferen er fortynnet # Da er brøken 1, og lg 1 = 0. # Hva er lg 1?
1 # Hvilken del av bufferen reagerer når vi tilsetter NaOH? # syren # basen | vannet alene | natriumionene # ~HA + OH^- -> A^- + H2O~. # Hydroksid er en base. Hva reagerer den med? # b:buffer
2 # Vi fortynner en buffer til dobbelt volum. Hva skjer med pH? # Den er nesten uendret # Den dobles | Den halveres | Den blir 7 # Forholdet mellom base og syre er det samme, så pH er lik. Kapasiteten blir derimot mindre per liter. # Hva skjer med brøken i bufferlikningen?
2 # Hvilken blanding gir en buffer? # 0,2 mol ~CH3COOH~ og 0,1 mol NaOH # 0,1 mol ~CH3COOH~ og 0,2 mol NaOH | 0,2 mol HCl og 0,1 mol NaOH | 0,2 mol NaCl og 0,1 mol HCl # Halvparten av etansyren blir til etanat. Da er det 0,1 mol av hver igjen. # Det må være både svak syre og base igjen etter reaksjonen.
2 # Hva kalles mengden syre eller base en buffer tåler? # bufferkapasitet # syrekonstant | protolysegrad | bufferområde ^^ Bufferområdet er hvilke pH-verdier den virker ved. # Jo mer stoff det er av syren og basen, jo større kapasitet. # Ordet betyr hvor mye noe rommer.
2 # Hvilket system er viktigst for å holde pH i blodet stabil? # karbondioksid og hydrogenkarbonat # etansyre og etanat | ammoniakk og ammonium | saltsyre og klorid # I tillegg hjelper fosfat og proteiner. Lungene fjerner ~CO2~, og nyrene styrer ~HCO3^-~. # Du puster ut den ene delen. # blod
3 # Hvorfor kan ikke HCl og NaCl være en buffer? # ~Cl^-~ er for svak til å ta imot protoner # HCl er for svak til å avgi protoner | NaCl løser seg for dårlig i vann | De reagerer med hverandre og gir vann # Den korresponderende basen til en sterk syre er svært svak. Da er det ingen som tar seg av tilsatt syre. # Hva må basen kunne gjøre?
3 # En buffer med p*K*ₐ 4,8 har pH 5,8. Hva er forholdet mellom base og syre? # 10 : 1 # 1 : 10 | 1 : 1 | 2 : 1 # Forskjellen er 1, og 10¹ = 10. Høyere pH enn p*K*ₐ betyr mest base. # Forskjellen er lg av forholdet.
3 # Du holder pusten lenge. Hva skjer med pH i blodet? # Den synker, for ~CO2~ hoper seg opp # Den synker, for oksygen er en syre | Den stiger, for ~CO2~ blir borte | Den er helt konstant, for blodet er en buffer # Mer ~CO2~ gir mer ~H3O^+~. Kroppen merker det og gir deg trang til å puste. # Hvilken vei forskyves likevekten når det blir mer CO₂?
3 # En bakterie i yoghurt lager melkesyre. Hvorfor synker pH langsomt i starten? # Proteiner og fosfat i melken virker som buffer # Melkesyre er en base når den er fersk | Bakteriene spiser opp syren de lager | Melk inneholder natriumhydroksid # Bufferne tar opp de første protonene. Når de er brukt opp, faller pH raskere, og proteinene stivner. # Hva i melken kan ta imot protoner?
4 # Når havet tar opp ~CO2~, minker mengden karbonat. Hvorfor? # ~CO3^2-~ tar opp protonene som dannes # ~CO3^2-~ fordamper som ~CO2~ | ~CO3^2-~ oksideres av oksygen | ~CO3^2-~ felles ut som salt # ~CO2 + CO3^2- + H2O <=> 2 HCO3^-~. Havet er en buffer, men skjell og koraller mister karbonat de trenger. # Hvem er basen i denne bufferen?
4 # To buffere har pH 4,76. A har 0,010 mol/L av hver del, B har 0,50 mol/L. Hva er forskjellen? # B tåler mye mer syre og base # B har mye lavere pH når den fortynnes | A har høyere p*K*ₐ enn B | A tåler mer, fordi den er tynnere # Samme forhold gir samme pH, men B har femti ganger så mye å reagere med. # Hva er likt, og hva er ulikt?
4 # Du trenger en buffer med pH 7,2 til et enzymforsøk. Hvilket par er best? # ~H2PO4^-~/~HPO4^2-~ (p*K*ₐ 7,21) # ~CH3COOH~/~CH3COO^-~ (p*K*ₐ 4,76) | ~NH4^+~/~NH3~ (p*K*ₐ 9,25) | ~HCOOH~/~HCOO^-~ (p*K*ₐ 3,75) # Bufferen virker best når p*K*ₐ er nær ønsket pH. # Sammenlign pKₐ med 7,2.
4 # Hva gjør vi først når sterk syre tilsettes en buffer i et regnestykke? # lar syren reagere fullstendig med basen # setter syren rett inn i bufferlikningen | legger syrens konsentrasjon til ~[H3O^+]~ | regner ut en ny p*K*ₐ # Reaksjonen med en sterk syre går praktisk talt helt ferdig. Etterpå brukes de nye stoffmengdene. # Hvor blir protonene av?
5 # En buffer med 0,10 mol av hver del får tilsatt 0,12 mol HCl. Hva skjer? # Bufferen er brukt opp, og pH faller brått # pH synker med omtrent 0,12 | pH blir lik p*K*ₐ | pH er uendret, for det er en buffer # Det var bare 0,10 mol base. De siste 0,02 mol HCl har ingen å reagere med. # Er det nok base til all syren?
5 # En vannprøve fra et kalkrikt område får nesten ingen pH-endring av litt sur nedbør, mens vann fra et granittområde får stor endring. Hvorfor? # Kalk gir ~HCO3^-~, som virker som buffer # Kalk gjør vannet kaldere og tregere | Granitt er en sterk syre i vann | Granitt inneholder mye natriumklorid # Mange innsjøer på Sørlandet hadde lite hydrogenkarbonat og ble forsuret av sur nedbør. Derfor ble de kalket. # Hvilken base kommer fra kalkstein?
5 # Du skal lage en etanatbuffer med høyere pH enn 4,76. Hva gjør du? # bruker mer etanat enn etansyre # bruker mer etansyre enn etanat | tynner ut bufferen med vann | bruker like mye av begge, men mer konsentrert # Brøken base/syre må være større enn 1. Da er lg positiv. # Hva må være størst i brøken?`,
  T: [{ sp: "Er blandingen en buffer?", kurver: ["Buffer", "Ikke buffer"], hva: ["buffere", "blandinger som ikke er buffere"], hint: "Se hva som er igjen når det som kan reagere, har reagert. Finnes både en svak syre og basen dens?", ting: R`0 # ~CH3COOH~ og ~CH3COONa~ # Svak syre og basen dens # 1
0 # ~NH3~ og ~NH4Cl~ # Svak base og syren dens # 1
0 # ~HCOOH~ og ~HCOONa~ # Svak syre og basen dens # 1
0 # ~NaH2PO4~ og ~Na2HPO4~ # Det brukes ofte i biokjemi # 1
0 # ~NaHCO3~ og ~Na2CO3~ # Hydrogenkarbonat og karbonat er et par # 1
0 # 0,2 mol ~CH3COOH~ og 0,1 mol NaOH # Halvparten blir til etanat # 2
0 # 0,3 mol ~NH3~ og 0,1 mol HCl # Det blir 0,1 mol ammonium og 0,2 mol ammoniakk # 2
0 # Blod # Karbondioksid og hydrogenkarbonat holder pH på 7,4 # 1
1 # HCl og NaCl # Klorid kan ikke ta opp protoner # 1
1 # NaOH og NaCl # Det er ingen svak syre # 1
1 # ~HNO3~ og ~KNO3~ # Salpetersyre er en sterk syre # 1
1 # Rent vann # Det er nesten ingen syre eller base å reagere med # 1
1 # 0,1 mol ~CH3COOH~ og 0,1 mol NaOH # All syren blir til etanat # 2
1 # 0,1 mol ~NH3~ og 0,3 mol HCl # Det er ikke noe ammoniakk igjen # 2
1 # ~CH3COOH~ og HCl # Det er to syrer og ingen base # 2` }],
  K: R`3 # Hva skjer når litt HCl tilsettes en etanatbuffer? # saltsyren protolyseres | ~H3O^+~ møter ~CH3COO^-~ | det dannes ~CH3COOH~ og vann | forholdet base/syre blir litt mindre | pH synker litt # Følg protonet.
4 # Hvordan regner du ut pH i en buffer etter at NaOH er tilsatt? # finne stoffmengdene av syren og basen | trekke NaOH fra syren | legge NaOH til basen | sette de nye tallene inn i bufferlikningen # Reaksjonen kommer før likningen.`,
  S: R`1 # En buffer tåler litt syre og litt base # En buffer tåler uendelig mye syre
1 # Blod er en buffer # Destillert vann er en god buffer
2 # pH i en buffer endres lite når den fortynnes # pH i en buffer halveres når den fortynnes til dobbelt volum
2 # Tilsatt syre reagerer med basen i bufferen # Tilsatt syre reagerer med syren i bufferen
3 # Mer base enn syre gir pH over pKₐ # Mer base enn syre gir pH under pKₐ
3 # Konsentrerte buffere har størst kapasitet # Fortynnede buffere har størst kapasitet
4 # En buffer virker best innenfor pKₐ ± 1 # En buffer virker best når pH er 7
5 # En buffer kan lages av en svak syre og litt sterk base # En buffer kan lages av en sterk syre og litt sterk base`,
  P: [["buffer", "syre base tilsattsyre tilsattbase"]], vP: 1.2, vekt: 5,
  E: [[2, 5, 3.4, bufO], [3, 5, 2.4, bufTilO], [3, 5, 1.8, forholdO], [2, 5, 1.8, velgBufO], [1, 4, 1.6, simBufO]]
});

/* ============================== TITRERKURVER ============================== */
const TK = { saltsyre: ["HCl", "saltsyre"], etansyre: ["CH3COOH", "etansyre"], metansyre: ["HCOOH", "metansyre"], melkesyre: ["C3H6O3", "melkesyre"], ammoniakk: ["NH3", "ammoniakk"], natriumhydroksid: ["NaOH", "natriumhydroksid"] };
const INDT = [["metyloransje", 3.1, 4.4], ["metylrødt", 4.4, 6.2], ["bromtymolblått", 6, 7.6], ["fenolftalein", 8.2, 10]];
const kurveO = (n, r) => { const st = r.av(["saltsyre", "etansyre", "ammoniakk", "natriumhydroksid"]), V = r.av([10, 15, 20, 25]), nv = { saltsyre: "en sterk syre med sterk base", etansyre: "en svak syre med sterk base", ammoniakk: "en svak base med sterk syre", natriumhydroksid: "en sterk base med sterk syre" }; return { type: "valg", sp: "Hva er titrert her?", fig: F.titrerkurve({ stoff: st, V }), svar: nv[st], feil: Object.values(nv).filter(x => x !== nv[st]), hint: "Se på pH i starten og på pH midt i det bratte stykket.", losning: { t: { saltsyre: "Kurven starter lavt, rundt pH 1, og det bratte stykket er midt rundt **7**.", etansyre: "Kurven starter over 2, har et slakt bufferområde, og ekvivalenspunktet er **over 7**.", ammoniakk: "Kurven starter rundt 11, har et slakt bufferområde, og ekvivalenspunktet er **under 7**.", natriumhydroksid: "Kurven starter høyt, rundt pH 13, og det bratte stykket er midt rundt **7**." }[st], f: F.titrerkurve({ stoff: st, V, merk: ["ekvivalens"] }) } }; };
const pkKurveO = (n, r) => { const st = r.av(["etansyre", "metansyre", "melkesyre"]), V = r.av([10, 15, 20, 25]), p = { etansyre: 4.76, metansyre: 3.75, melkesyre: 3.86 }[st]; return r.sjanse(.5) ? { type: "tall", sp: "En svak syre er titrert med NaOH. Les av p*K*ₐ for syren så godt du kan.", fig: F.titrerkurve({ stoff: st, V, merk: ["ekvivalens"] }), svar: p, tol: .55, desimaler: true, hint: `Ekvivalenspunktet er ved ${V} mL. Hvor er halvparten av syren blitt til base?`, losning: { t: `Halvveis til ekvivalenspunktet, ved ${tall(V / 2, 1)} mL, er det like mye syre og base. Der er pH = p*K*ₐ, omtrent **${tall(p, 1)}**.`, f: F.titrerkurve({ stoff: st, V, merk: ["halv", "ekvivalens"] }) } } : { type: "tall", sp: "En svak syre er titrert med NaOH, og ekvivalenspunktet er merket. Hvor mange mL var tilsatt da pH var lik p*K*ₐ?", fig: F.titrerkurve({ stoff: st, V, merk: ["ekvivalens"] }), svar: V / 2, tol: .8, enhet: "mL", hint: "Da er halvparten av syren nøytralisert.", losning: { t: `Ekvivalenspunktet er ved ${V} mL. Halvparten er **${tall(V / 2, 1)} mL**.`, f: F.titrerkurve({ stoff: st, V, merk: ["halv", "ekvivalens"] }) } }; };
const konsTO = (n, r) => { const st = r.av(Object.keys(TK).slice(0, n < 3 ? 2 : 6)), syre = !["ammoniakk", "natriumhydroksid"].includes(st), V = r.av([10, 20, 25, 50]), ct = r.av([.1, .1, .12, .2, .25]), v = r.des(8, 38, 1), c = ct * v / V, t = syre ? "NaOH" : "HCl"; return reg(`${V},0 mL ${TK[st][1]} titreres med ${tall(ct, 3).padEnd(5, "0")} mol/L ${t}. Ekvivalenspunktet er ved ${tall(v, 1)} mL. Hva er konsentrasjonen av ${TK[st][1]}?`, c, 3, "mol/L", [[`n(${ktx(t)}) = ${tall(ct, 3).padEnd(5, "0")} \\cdot ${tall(v, 1)}\\text{ mL} = ${gf(ct * v, 3)}\\text{ mmol}`], [`n(${ktx(TK[st][0])}) = ${gf(ct * v, 3)}\\text{ mmol}`, "de reagerer 1 : 1"], [`c = \\frac{${gf(ct * v, 3)}\\text{ mmol}}{${V},0\\text{ mL}} = ${gf(c, 3)}\\text{ mol/L}`]], { hel: true, hint: "Stoffmengden er like stor av syre og base i ekvivalenspunktet.", feil: [[ct * V / v, "Du har byttet om på volumene."]], kt: "titk" }); };
const phTO = (n, r) => { const st = r.av(["saltsyre", "etansyre"]), V = 25, v = st === "saltsyre" ? r.av([0, 5, 10, 15, 20, 30, 35, 40]) : r.av([5, 10, 15, 20, 30, 40]), hv = v > 25, sv = st === "saltsyre", tot = V + v;
  if (v === 0) return reg("25,0 mL 0,100 mol/L saltsyre skal titreres med 0,100 mol/L NaOH. Hva er pH før noe er tilsatt?", 1, "d2", "", [["\\text{pH} = -\\lg 0,100 = 1,00", "saltsyre er en sterk syre"]], { hint: "Sterk syre er fullstendig protolysert.", kt: "phk" });
  const nh = 2.5 - .1 * v, H = hv ? 14 + lg((.1 * v - 2.5) / tot) : sv ? -lg(nh / tot) : 4.76 + lg(.1 * v / nh);
  return reg(`25,0 mL 0,100 mol/L ${st} titreres med 0,100 mol/L NaOH. Hva er pH når ${v},0 mL er tilsatt?${sv || hv ? "" : "\n\np*K*ₐ = 4,76"}`, H, "d2", "", hv ? [[`n(${ktx("OH^-")}) = ${tall(.1 * v, 2)} - 2,50 = ${tall(.1 * v - 2.5, 2)}\\text{ mmol}`, "all syren er brukt opp"], [`${kc("OH^-")} = \\frac{${tall(.1 * v - 2.5, 2)}}{${tot},0} = ${gf((.1 * v - 2.5) / tot, 3)}`], [`\\text{pH} = 14,00 + \\lg(${gf((.1 * v - 2.5) / tot, 3)}) = ${pt(H)}`]] : sv ? [[`n(${ktx("H3O^+")}) = 2,50 - ${tall(.1 * v, 2)} = ${tall(nh, 2)}\\text{ mmol}`], [`${kc("H3O^+")} = \\frac{${tall(nh, 2)}}{${tot},0} = ${gf(nh / tot, 3)}`, "volumet er blitt større"], [`\\text{pH} = -\\lg(${gf(nh / tot, 3)}) = ${pt(H)}`]] : [[`n(${ktx("CH3COO^-")}) = ${tall(.1 * v, 2)}\\text{ mmol}`], [`n(${ktx("CH3COOH")}) = 2,50 - ${tall(.1 * v, 2)} = ${tall(nh, 2)}\\text{ mmol}`], [`\\text{pH} = 4,76 + \\lg \\frac{${tall(.1 * v, 2)}}{${tall(nh, 2)}} = ${pt(H)}`]], { tol: .02, hint: hv ? "All syren er brukt opp. Hvor mye OH⁻ er det for mye?" : sv ? "Hvor mye syre er igjen? Del på det nye volumet." : "Du er midt i bufferområdet.", feil: hv || !sv ? [] : [[-lg(nh / 25), "Volumet er blitt større. Del på det samlede volumet."]], kt: "phk" }); };
const ekvO = (n, r) => { const s = r.av(SYR.slice(0, 7)), c = r.av([.05, .1, .1, .2]), cs = c / 2, Kb = KW / s.K, x = Math.sqrt(Kb * cs), pH = 14 + lg(x); return reg(`25,0 mL ${gd(c, 2)} mol/L ${kjem(s.a)} titreres med ${gd(c, 2)} mol/L NaOH. Hva er pH i ekvivalenspunktet?\n\n*K*ₐ = ${gs(s.K, 2)}`, pH, "d2", "", [[`${kc(s.b)} = \\frac{${gd(c, 2)}}{2} = ${gd(cs, 2)}`, "volumet er doblet, og all syren er blitt til base"], [`K_b = \\frac{1,0 \\cdot 10^{-14}}{${gf(s.K, 2)}} = ${gf(Kb, 2)}`], [`${kc("OH^-")} ≈ \\sqrt{${gf(Kb, 2)} \\cdot ${gd(cs, 2)}}`], [`= ${gf(x, 2)}`], [`\\text{pH} = 14,00 + \\lg(${gf(x, 2)}) = ${pt(pH)}`]], { tol: .03, hint: "I ekvivalenspunktet er det bare basen igjen. Regn ut pH i en svak base, og husk at volumet er doblet.", feil: [[7, "Det gjelder bare når både syren og basen er sterke."], [14 + lg(Math.sqrt(Kb * c)), "Husk at volumet er doblet."]], kt: "ekv" }); };
const indO = (n, r) => { const st = r.av(["saltsyre", "etansyre", "metansyre", "ammoniakk"]), ph = { saltsyre: 7, etansyre: 8.7, metansyre: 8.2, ammoniakk: 5.3 }[st], ok = { saltsyre: "bromtymolblått", etansyre: "fenolftalein", metansyre: "fenolftalein", ammoniakk: "metylrødt" }[st], f = { saltsyre: [], etansyre: ["metyloransje", "metylrødt"], metansyre: ["metyloransje", "metylrødt"], ammoniakk: ["fenolftalein", "metyloransje"] }[st]; if (st === "saltsyre") return { type: "valg", sp: "Saltsyre titreres med NaOH. Hvorfor kan både bromtymolblått og fenolftalein brukes?", fig: F.titrerkurve({ stoff: st, indikator: r.av(["fenolftalein", "bromtymolblatt"]) }), svar: "Kurven er svært bratt fra pH 4 til 10", feil: ["Begge skifter farge nøyaktig ved pH 7", "Indikatoren nøytraliserer resten av syren", "Ekvivalenspunktet ligger ved pH 9"], hint: "Se på det bratte stykket. Hvor mye base skal til for å gå fra pH 4 til 10?", losning: "En dråpe eller to er nok til å gå gjennom hele området. Derfor blir feilen svært liten med begge." }; return { type: "valg", sp: `Hvilken indikator passer best når ${TK[st][1]} (0,1 mol/L) titreres med ${st === "ammoniakk" ? "HCl" : "NaOH"}?`, fig: F.titrerkurve({ stoff: st, merk: ["ekvivalens"] }) + F.tabell([["Indikator", "Skifter farge ved pH"], ...INDT.filter(x => [ok, ...f].includes(x[0])).map(x => [x[0], `${tall(x[1], 1)}–${tall(x[2], 1)}`])]), valg: [ok, ...f], svar: ok, hint: "Fargeskiftet må ligge i det bratte stykket, rundt ekvivalenspunktet.", losning: { t: `Ekvivalenspunktet er ved pH omtrent ${tall(ph, 1)}. **${stor(ok)}** skifter farge der kurven er bratt.`, f: F.titrerkurve({ stoff: st, merk: ["ekvivalens"], indikator: ok === "metylrødt" ? "metylrodt" : ok }) } }; };
const flerO = (n, r) => { const st = r.av(["oksalsyre", "fosforsyre"]), k = r.hel(0, 2); if (k === 0) return { type: "valg", sp: "Kurven viser titrering av en syre med NaOH. Hva forteller formen?", fig: F.titrerkurve({ stoff: "fosforsyre", V: 15, til: 50 }), svar: "Syren avgir protoner i flere trinn", feil: ["Syren er blitt forurenset med salt", "Basen er tilsatt altfor fort", "Syren er sterk og helt protolysert"], hint: "Hvor mange bratte stykker ser du?", losning: "Hvert bratt stykke er et ekvivalenspunkt. Fosforsyre, H₃PO₄, har tre protoner, men det siste sitter så hardt at det tredje spranget ikke syns i vann." };
  if (k === 1) { const [f, z, nv] = r.av([["H2C2O4", 2, "oksalsyre"], ["H2SO4", 2, "svovelsyre"], ["H3PO4", 3, "fosforsyre"]]), V = r.av([10, 20, 25]), c = r.av([.05, .1, .15, .2]), ct = r.av([.1, .2, .25]), v = z * c * V / ct; return reg(`${V},0 mL ${gd(c, 3)} mol/L ${kjem(f)} skal nøytraliseres helt. Hvor mye ${gd(ct, 3)} mol/L NaOH trengs?`, v, 3, "mL", [[`n(${ktx(f)}) = ${gd(c, 3)} \\cdot ${V},0 = ${gf(c * V, 3)}\\text{ mmol}`], [`n(${ktx("NaOH")}) = ${z} \\cdot ${gf(c * V, 3)} = ${gf(z * c * V, 3)}\\text{ mmol}`, `${z} protoner per molekyl`], [`V = \\frac{${gf(z * c * V, 3)}}{${gd(ct, 3)}} = ${gf(v, 3)}\\text{ mL}`]], { hel: true, hint: "Hvor mange protoner kan hvert molekyl gi fra seg?", feil: [[v / z, "Hvert molekyl gir fra seg flere protoner."]], kt: "fler" }); }
  return { type: "valg", sp: "Fosforsyre har p*K*ₐ 2,16, 7,21 og 12,32. Hvilket stoff er det mest av ved pH 7,4, som i cellene?", valg: ["H3PO4", "H2PO4^-", "HPO4^2-", "PO4^3-"].map(kjem), svar: kjem("HPO4^2-"), hint: "pH 7,4 er like over den andre pKₐ-verdien.", losning: `Ved pH 7,21 er det like mye ${kjem("H2PO4^-")} og ${kjem("HPO4^2-")}. Ved 7,4 er det litt mer av **${kjem("HPO4^2-")}**.` }; };
const simTO = (n, r) => { const [stoff, sp, lo, hi, v, los] = r.av([["etansyre", "Tilsett NaOH til pH er lik pKₐ for etansyre, altså **4,6 til 4,9**.", 4.6, 4.9, 12, "Halvveis til ekvivalenspunktet, rundt 12,5 mL, er det like mye syre og base. Da er pH = pKₐ = 4,76."], ["saltsyre", "Tilsett NaOH til du er like etter ekvivalenspunktet, med pH **mellom 10 og 11,6**.", 10, 11.6, 26, "Ekvivalenspunktet er ved 25 mL. Én mL til gir pH over 11, for nå er det sterk base til overs."], ["ammoniakk", "Tilsett HCl til halvparten av ammoniakken er blitt til ammonium. Da er pH **mellom 9,1 og 9,4**.", 9.1, 9.4, 12, "Ved halvtitrering er pH = pKₐ for ammonium, 9,25."], ["etansyre", "Tilsett NaOH til pH er **mellom 5,3 og 5,8**.", 5.3, 5.8, 21, "Ved 21 mL er forholdet mellom base og syre 21 : 4, og bufferen er snart brukt opp."], ["saltsyre", "Tilsett NaOH til pH er **mellom 1,9 og 2,4**.", 1.9, 2.4, 21, "Selv om over 80 % av syren er nøytralisert, har pH bare steget med omtrent 1. Slik er det for en sterk syre."]]); return { type: "sim", sim: "titrering", vis: ["v"], sp: `I kolben er det 25 mL 0,10 mol/L ${stoff}. ${sp}`, start: { stoff, ind: "fenolftalein", v: 0 }, maal: { pH: [lo, hi] }, riktige: { stoff, ind: "fenolftalein", v }, avlesning: true, hint: "Ekvivalenspunktet er ved 25 mL, for konsentrasjonene er like.", losning: los }; };
lag({
  id: "kj2-titrerkurver", navn: "Titrerkurver", ikon: "📈", om: "Lese en titrerkurve: ekvivalenspunkt, bufferområde, pKₐ og valg av indikator.",
  forklar: () => [
    { t: "Hvor mye syre er det i eddiken på kjøkkenet? Vi kan **titrere**: slippe ned base med kjent konsentrasjon til all syren er brukt opp. Måler vi pH hele veien, får vi en kurve som forteller mye mer enn bare svaret. Trykk på delene i oppsettet.", f: F.bilde("titreroppsett", { utforsk: true }) },
    { t: "Titrer selv. Velg etansyre, og dra glideren sakte. Hvor stiger pH nesten ikke? Hvor går det svært fort? Prøv så saltsyre og ammoniakk.", f: F.sim("titrering") },
    { t: "Kurven for en **svak syre** (hel linje) og en **sterk syre** (stiplet) starter ulikt, men begge har et bratt stykke ved samme volum. Der er **ekvivalenspunktet**: stoffmengden base er lik stoffmengden syre. Stoffmengden, ikke styrken, bestemmer volumet.", f: F.titrerkurve({ stoff: "etansyre", sammen: ["saltsyre"], merk: ["ekvivalens"] }) },
    { t: "Før ekvivalenspunktet er den svake syren blitt til en **buffer**, så kurven er slak. **Halvveis** er det like mye syre og base, og da er pH lik p*K*ₐ. Slik kan du lese p*K*ₐ rett av kurven.", f: F.titrerkurve({ stoff: "etansyre", merk: ["halv", "ekvivalens"] }) },
    { t: `Hvorfor er ikke pH 7 i ekvivalenspunktet? Da er all etansyren blitt til etanat, og **etanat er en svak base**. For en svak base som ammoniakk blir det omvendt: der er bare ammonium igjen, og løsningen er sur.`, f: F.tabell([["Titrering", "pH i ekvivalenspunktet"], ["sterk syre + sterk base", "7"], ["svak syre + sterk base", "over 7"], ["svak base + sterk syre", "under 7"]]) },
    { t: "En **indikator** er selv en svak syre som har ulik farge i de to formene. Den må skifte farge der kurven er bratt. Fenolftalein (8,2–10) passer til etansyre. Metyloransje ville skiftet farge altfor tidlig.", f: F.titrerkurve({ stoff: "etansyre", merk: ["ekvivalens"], indikator: "fenolftalein" }) },
    { t: `En **flerprotisk** syre avgir protonene ett om gangen, og kurven får flere trinn. Fosforsyre, ${kjem("H3PO4")}, har tre p*K*ₐ-verdier: 2,16, 7,21 og 12,32. Vi ser to tydelige sprang.`, f: F.titrerkurve({ stoff: "fosforsyre", V: 15, til: 50 }) },
    { t: "Husk: det **bratte** stykket gir ekvivalenspunktet, og **halvveis** dit er pH = pKₐ. Svak syre: pH over 7. Svak base: pH under 7. Indikatoren velges etter pH i ekvivalenspunktet." }
  ],
  B: R`ekvivalenspunkt # punktet der stoffmengdene syre og base passer nøyaktig sammen
endepunkt # punktet der indikatoren skifter farge
halvtitrerpunkt # punktet der halvparten av syren er omdannet, og pH er lik pKₐ
titrant # løsningen med kjent konsentrasjon i byretten
bufferområde på kurven # den slake delen der pH endrer seg lite
indikator # svak syre som har ulik farge når den er protonert og ikke
omslagsområde # pH-området der en indikator skifter farge
potensiometrisk titrering # titrering der vi følger pH med et pH-meter`,
  Q: R`1 # Hva er ekvivalenspunktet? # Når syre og base har reagert akkurat opp # Når pH er lik 7 i kolben | Når byretten er tom for løsning | Når indikatoren er helt fargeløs # Stoffmengdene passer sammen etter reaksjonslikningen. pH kan være noe annet enn 7. # Tenk på stoffmengde.
1 # Hvor på kurven finner du ekvivalenspunktet? # midt i det bratteste stykket # helt i starten | i den slake delen | helt til slutt # Der skal det bare noen dråper til før pH endrer seg mye. # Hvor endrer pH seg raskest?
1 # Hva er i byretten når vi titrerer en syre? # base med kjent konsentrasjon # syre med ukjent konsentrasjon | rent vann | indikator # Titranten må være nøyaktig kjent, ellers kan vi ikke regne ut svaret. # b:titreroppsett
1 # Hva brukes fenolftalein til? # å vise når pH passerer 8 til 10 # å gjøre syren sterkere | å måle temperaturen | å senke pH i kolben # Den er fargeløs når det er surt og rosa når det er basisk. # Det skifter farge.
2 # Hva er pH ved halvtitrering av en svak syre? # lik p*K*ₐ # alltid 7 | halvparten av p*K*ₐ | lik startverdien # Da er ~[HA] = [A^-]~, og lg 1 = 0. # Sett like mengder i bufferlikningen.
2 # Hvorfor er pH over 7 i ekvivalenspunktet når etansyre titreres med NaOH? # Etanat er en svak base # Det er for mye NaOH i kolben | Etansyre er en sterk syre | Fenolftalein er basisk # All syren er blitt til ~CH3COO^-~, som tar litt protoner fra vannet og lager ~OH^-~. # Hvilket stoff er igjen i kolben?
2 # 25 mL sterk syre og 25 mL svak syre har samme konsentrasjon. Hvem trenger mest NaOH? # De trenger like mye # Den sterke trenger mest | Den svake trenger mest | Den svake kan ikke titreres # Basen tar protonene fra begge til det ikke er flere igjen. Det er stoffmengden som teller. # Hva reagerer 1 : 1?
2 # Hvorfor snurrer en magnetrører i kolben? # så basen blandes med en gang # så løsningen blir varmere | så indikatoren ikke løser seg | så syren fordamper raskere # Uten god blanding får vi farge lokalt, og vi kan stoppe for tidlig. # Hva ville skjedd der dråpen lander?
3 # Hva er forskjellen på ekvivalenspunkt og endepunkt? # Endepunktet er der fargen skifter # Endepunktet er alltid ved pH 7 | De er to ord for nøyaktig det samme | Ekvivalenspunktet er der fargen skifter # Er indikatoren godt valgt, ligger de svært nær hverandre. # Hva kan vi se, og hva regner vi med?
3 # Hvorfor stiger pH fort helt i starten når en svak syre titreres? # Det er ikke nok base til å være buffer ennå # Syren fordamper i starten | Indikatoren reagerer først | NaOH er mest konsentrert i starten # Når litt mer syre er omdannet, er det nok av begge delene, og kurven flater ut. # Hva må til for at bufferen virker?
3 # Hvorfor passer ikke metyloransje (3,1–4,4) til titrering av etansyre? # Den skifter farge lenge før ekvivalenspunktet # Den reagerer med etansyren og bruker den opp | Den er giftig for basen i byretten | Den har samme farge ved alle pH-verdier # Ekvivalenspunktet er ved pH 8,7. Fargen ville skiftet mens mye syre fortsatt var igjen. # Hvor ligger 3,1–4,4 på kurven?
3 # En svak base titreres med saltsyre. Hva er pH ved halvtitrering? # p*K*ₐ for den korresponderende syren # 7, for halvparten er nøytralisert | p*K*ₐ for saltsyre | 14 minus pH i starten # Da er det like mye av basen og syren dens, og bufferlikningen gir pH = p*K*ₐ. # Hvilket par er i kolben?
4 # Hvorfor titreres svake syrer med *sterk* base, og ikke med en svak? # Da blir spranget i pH tydelig # Svake baser er mye dyrere å kjøpe | Svake baser reagerer ikke med syrer | Sterke baser har høyere molar masse # Med svak syre og svak base blir kurven slak hele veien, og endepunktet er vanskelig å finne. # Tenk på hvor bratt kurven blir.
4 # Byretten ble skylt med vann, men ikke med NaOH før den ble fylt. Hva skjer med den utregnede syrekonsentrasjonen? # Den blir for høy # Den blir for lav | Den blir riktig | Den blir negativ # NaOH er blitt litt fortynnet. Det trengs større volum, og regnestykket tror det betyr mer syre. # Trenger du mer eller mindre volum av en fortynnet base?
4 # Vi heller 20 mL ekstra vann i kolben før vi titrerer. Hva skjer med ekvivalensvolumet? # Det er uendret # Det øker med 20 mL | Det halveres | Det dobles # Stoffmengden syre er den samme. Vannet endrer pH litt, men ikke hvor mye base som trengs. # Endres antall mol syre?
4 # Kurven for en ukjent syre har ekvivalenspunkt ved 24,0 mL, og pH er 3,9 ved 12,0 mL. Hvilken syre er det trolig? # melkesyre (p*K*ₐ 3,86) # etansyre (p*K*ₐ 4,76) | benzosyre (p*K*ₐ 4,20) | hydrogenfluorid (p*K*ₐ 3,17) # 12,0 mL er halvveis. Da er pH = p*K*ₐ. # Hva er spesielt med 12,0 mL?
5 # En elev får tre titreringer: 23,95, 24,00 og 25,10 mL. Hva er mest fornuftig? # se bort fra 25,10 og gjøre en ny måling # bruke gjennomsnittet av alle tre | bruke bare den høyeste verdien | bruke bare den siste verdien # To verdier stemmer godt overens. Den siste tyder på at det ble tilsatt for mye, eller at en luftboble i byretten ga feil volum. # Hvilke tall ligner på hverandre?
5 # Kurven til en ukjent syre har to like store sprang, ved 10 og 20 mL. Hva er mest sannsynlig? # Syren kan avgi to protoner # Syren er forurenset med en base | Syren er dobbelt så sterk som etansyre | Titreringen ble gjort to ganger # Like store sprang tyder på at det første protonet tas fra alle molekylene før det andre. # Hvorfor trengs like mye base begge gangene?
5 # Hvordan finner du ekvivalenspunktet mest nøyaktig fra målinger med pH-meter? # finne hvor pH endrer seg mest per mL # finne hvor pH er nøyaktig 7,00 | finne den høyeste pH-verdien | finne der pH er dobbelt så høy som i starten # Tegner du endringen i pH per mL mot volumet, får du en spiss topp i ekvivalenspunktet. # Hva kjennetegner det bratteste punktet?`,
  T: [{ sp: "Hva er pH i ekvivalenspunktet?", kurver: ["Under 7", "7", "Over 7"], hva: ["titreringer med ekvivalenspunkt under 7", "titreringer med ekvivalenspunkt ved 7", "titreringer med ekvivalenspunkt over 7"], hint: "Hvilket salt er igjen, og reagerer ionene med vann?", ting: R`0 # ~NH3~ titrert med HCl # Det er ~NH4^+~ igjen # 1
0 # ~CH3NH2~ titrert med ~HNO3~ # Den svake basen er blitt til en svak syre # 2
0 # ~Na2CO3~ titrert med HCl til ~H2CO3~ # Karbonsyre er en svak syre # 2
0 # Etanat titrert med HCl # Det er etansyre igjen # 2
1 # HCl titrert med NaOH # Det er bare NaCl og vann igjen # 1
1 # ~HNO3~ titrert med KOH # Det er bare ~KNO3~ og vann igjen # 1
1 # NaOH titrert med HCl # Det er bare NaCl og vann igjen # 1
1 # HBr titrert med KOH # Det er bare KBr og vann igjen # 2
2 # ~CH3COOH~ titrert med NaOH # Det er etanat igjen # 1
2 # ~HCOOH~ titrert med KOH # Det er metanat igjen # 1
2 # Melkesyre titrert med NaOH # Det er laktat igjen, som er en svak base # 1
2 # HF titrert med NaOH # Det er fluorid igjen, som er en svak base # 2
2 # Benzosyre titrert med NaOH # Det er benzoat igjen, som er en svak base # 2` }],
  K: R`2 # Du titrerer en syre med NaOH. Sett trinnene i rekkefølge. # pipettere syren i kolben | tilsette noen dråper indikator | tilsette NaOH til fargen skifter | lese av volumet | regne ut konsentrasjonen # Prøven må være klar først.
4 # Hva er det mest av i kolben når etansyre titreres med NaOH? Start med det første. # ~CH3COOH~ | like mye ~CH3COOH~ og ~CH3COO^-~ | bare ~CH3COO^-~ | ~CH3COO^-~ og ~OH^-~ til overs # Følg kurven fra venstre mot høyre.`,
  S: R`1 # Ekvivalenspunktet er i den bratte delen av kurven # Ekvivalenspunktet er i den slake delen av kurven
2 # Svake og sterke syrer trenger like mye base # Sterke syrer trenger mer base enn svake
2 # Ved halvtitrering er pH lik pKₐ # Ved halvtitrering er pH lik 7
3 # Endepunktet er der indikatoren skifter farge # Endepunktet er der pH er høyest
3 # Fenolftalein passer til svak syre og sterk base # Metyloransje passer til svak syre og sterk base
4 # Vann i kolben endrer ikke ekvivalensvolumet # Vann i kolben øker ekvivalensvolumet
5 # En indikator er selv en svak syre # En indikator er en katalysator`,
  P: [["titreroppsett", "byrette kran titrant kolbe prove rorer pinne stativ klemme"]], vP: 1.3, vekt: 5,
  E: [[1, 4, 2.4, kurveO], [2, 5, 2.4, pkKurveO], [1, 5, 2.4, konsTO], [3, 5, 2.4, phTO], [5, 5, 2.4, ekvO], [3, 5, 2, indO], [3, 5, 1.6, flerO], [1, 4, 1.4, simTO]]
});

/* ============================== LØSELIGHETSPRODUKT ============================== */
// Tungt løselige salter: formel # kation # anion # antall kation # antall anion # Ksp # molar masse
const KSP = rader(R`AgCl # Ag^+ # Cl^- # 1 # 1 # 1.8e-10 # 143.3
AgBr # Ag^+ # Br^- # 1 # 1 # 5.4e-13 # 187.8
AgI # Ag^+ # I^- # 1 # 1 # 8.5e-17 # 234.8
BaSO4 # Ba^2+ # SO4^2- # 1 # 1 # 1.1e-10 # 233.4
CaSO4 # Ca^2+ # SO4^2- # 1 # 1 # 4.9e-5 # 136.1
PbSO4 # Pb^2+ # SO4^2- # 1 # 1 # 2.5e-8 # 303.3
CaCO3 # Ca^2+ # CO3^2- # 1 # 1 # 3.4e-9 # 100.1
BaCO3 # Ba^2+ # CO3^2- # 1 # 1 # 2.6e-9 # 197.3
SrSO4 # Sr^2+ # SO4^2- # 1 # 1 # 3.4e-7 # 183.7
PbCl2 # Pb^2+ # Cl^- # 1 # 2 # 1.7e-5 # 278.1
PbI2 # Pb^2+ # I^- # 1 # 2 # 9.8e-9 # 461.0
CaF2 # Ca^2+ # F^- # 1 # 2 # 3.5e-11 # 78.1
MgF2 # Mg^2+ # F^- # 1 # 2 # 5.2e-11 # 62.3
Mg(OH)2 # Mg^2+ # OH^- # 1 # 2 # 5.6e-12 # 58.3
Fe(OH)2 # Fe^2+ # OH^- # 1 # 2 # 4.9e-17 # 89.9
Ag2CrO4 # Ag^+ # CrO4^2- # 2 # 1 # 1.1e-12 # 331.7`).map(([f, k, a, p, q, K, M]) => ({ f, k, a, p: +p, q: +q, K: +K, M: +M }));
const losLik = s => `${s.f}(s) <=> ${s.p > 1 ? s.p + " " : ""}${s.k}(aq) + ${s.q > 1 ? s.q + " " : ""}${s.a}(aq)`, kspF = s => `K_{sp} = ${kc(s.k)}${s.p > 1 ? "^" + s.p : ""} \\cdot ${kc(s.a)}${s.q > 1 ? "^" + s.q : ""}`, kspT = s => `[${kjem(s.k)}]${s.p > 1 ? "²" : ""} · [${kjem(s.a)}]${s.q > 1 ? "²" : ""}`;
const uttrO = (n, r) => { const s = r.av(KSP), snu = (p, q) => `[${kjem(s.k)}]${p > 1 ? "²" : ""} · [${kjem(s.a)}]${q > 1 ? "²" : ""}`, l = [snu(1, 1), snu(1, 2), snu(2, 1), snu(2, 2)], sv = snu(s.p, s.q), br = `[${kjem(s.k)}] / [${kjem(s.a)}]`; return { type: "valg", sp: `Hva er løselighetsproduktet for ${kjem(s.f)}?`, svar: sv, feil: r.bland(l.filter(x => x !== sv)).slice(0, 2).concat(br), hint: "Skriv likningen for løsing først. Tallene foran ionene blir eksponenter.", losning: { t: "Det faste stoffet er ikke med i uttrykket.", f: steg([[ktx(losLik(s))], [kspF(s)]]) } }; };
const sFraO = (n, r) => { const s = r.av(n < 3 ? KSP.slice(0, 9) : KSP), en = s.p + s.q === 2, x = en ? Math.sqrt(s.K) : Math.cbrt(s.K / 4), ma = n > 3 && r.sjanse(.4), sv = ma ? x * s.M : x; return reg(`${kjem(s.f)} har $K_{sp}$ = ${gs(s.K, 2)}. Hva er løseligheten i rent vann i ${ma ? "g/L" : "mol/L"}?${ma ? `\n\n*M* = ${tall(s.M, 1)} g/mol` : ""}`, sv, 2, ma ? "g/L" : "mol/L", [[ktx(losLik(s))], [en ? `K_{sp} = s \\cdot s = s^{2}` : `K_{sp} = ${s.q > 1 ? "s \\cdot (2s)^{2}" : "(2s)^{2} \\cdot s"} = 4s^{3}`, en ? undefined : "det blir to av det ene ionet"], [en ? `s = \\sqrt{${gf(s.K, 2)}} = ${gf(x, 2)}` : `s = \\sqrt[3]{\\frac{${gf(s.K, 2)}}{4}} = ${gf(x, 2)}`], ...(ma ? [[`${gf(x, 2)}\\text{ mol/L} \\cdot ${tall(s.M, 1)}\\text{ g/mol} = ${gf(sv, 2)}\\text{ g/L}`]] : [])].map(l => l.filter(y => y !== undefined)), { hint: "La s være antall mol salt som løses per liter. Hvor mye blir det av hvert ion?", feil: en ? [[s.K / 2 * (ma ? s.M : 1), "Ta kvadratroten, ikke halvparten."]] : [[Math.sqrt(s.K) * (ma ? s.M : 1), "Det dannes to av det ene ionet, så det blir 4s³."], [Math.cbrt(s.K) * (ma ? s.M : 1), "Husk å dele på 4 før du tar tredjeroten."]], kt: "sksp" }); };
const kspFraO = (n, r) => { const s = r.av(n < 3 ? KSP.slice(0, 9) : KSP), en = s.p + s.q === 2, s0 = rs(en ? Math.sqrt(s.K) : Math.cbrt(s.K / 4), 2), K = en ? s0 * s0 : 4 * s0 ** 3; return reg(`Løseligheten til ${kjem(s.f)} er ${gs(s0, 2)} mol/L. Hva er $K_{sp}$?`, K, 2, "", [[`${kc(s.k)} = ${s.p > 1 ? "2 \\cdot " + gf(s0, 2) + " = " + gf(2 * s0, 2) : gf(s0, 2)}`], [`${kc(s.a)} = ${s.q > 1 ? "2 \\cdot " + gf(s0, 2) + " = " + gf(2 * s0, 2) : gf(s0, 2)}`], [kspF(s)], [`= ${gf(K, 2)}`]], { hint: "Finn konsentrasjonen av hvert ion først.", feil: en ? [] : [[s0 * s0, "Bruk eksponentene i uttrykket."], [s0 ** 3, "Det er dobbelt så mye av det ene ionet."]], tol: .16, kt: "kspf" }); };
const fellO = (n, r) => { const s = r.av(KSP.slice(0, 12)), en = s.p + s.q === 2, f = r.av([.02, .1, .3, 4, 20, 100]), ck = rs(Math.pow(s.K, 1 / (s.p + s.q)) * r.des(.5, 2, 1), 2), ca = rs(Math.pow(s.K * f / ck ** s.p, 1 / s.q), 2), Q = ck ** s.p * ca ** s.q; if (Q / s.K > .5 && Q / s.K < 2) return fellO(n, r); const ja = Q > s.K; return { type: "valg", sp: `En løsning har ${kjem(`[${s.k}]`)} = ${gs(ck, 2)} mol/L og ${kjem(`[${s.a}]`)} = ${gs(ca, 2)} mol/L. Felles ${kjem(s.f)} ut?\n\n$K_{sp}$ = ${gs(s.K, 2)}`, valg: ["Ja, Q er større enn Kₛₚ", "Nei, Q er mindre enn Kₛₚ"], svar: ja ? "Ja, Q er større enn Kₛₚ" : "Nei, Q er mindre enn Kₛₚ", hint: "Sett konsentrasjonene inn i uttrykket, og sammenlign med Kₛₚ.", losning: { t: ja ? "Ioneproduktet er for stort. Det dannes **bunnfall** til Q er lik Kₛₚ." : "Løsningen er **umettet**, så alt holder seg løst.", f: steg([[kspF(s).replace("K_{sp}", "Q")], [`= ${gf(Q, 2)}`, `${ja ? "større" : "mindre"} enn ${gs(s.K, 2)}`]]) }, kt: "fell" }; };
const mestLosO = (n, r) => { const l = r.trekk(KSP.filter(x => x.p + x.q === 2), 3), t = [...l].sort((a, b) => a.K - b.K), minst = r.sjanse(.5), sv = minst ? t[0] : t[2]; return { type: "valg", sp: `Hvilket salt er ${minst ? "minst" : "mest"} løselig i rent vann?`, fig: F.tabell([["Salt", "Kₛₚ"], ...l.map(x => [kjem(x.f), gs(x.K, 2)])]), valg: l.map(x => kjem(x.f)), svar: kjem(sv.f), hint: "Alle har like mange ioner per formelenhet. Se på tierpotensen.", losning: `Saltene gir like mange ioner, så vi kan sammenligne rett fram. **${kjem(sv.f)}** har ${minst ? "lavest" : "høyest"} $K_{sp}$.` }; };
FIG.mettet = () => F.svg(366, 210, `<path d="M96 24V176Q96 190 110 190H256Q270 190 270 176V24" fill="none" stroke="#5b6b95" stroke-width="3"/><path d="M98 48H268V176Q268 188 256 188H110Q98 188 98 176Z" fill="#dff1fb"/>` + [0, 1, 2].map(j => Array.from({ length: 8 - j * 2 }, (_, i) => `<circle cx="${123 + j * 17 + i * 17}" cy="${178 - j * 16}" r="8.5" fill="${(i + j) % 2 ? "#9be08a" : "#c9ccd8"}" stroke="#2c2a45" stroke-width="1.3"/>`).join("")).join("") + [[122, 76, 0], [160, 98, 1], [206, 70, 0], [246, 104, 1], [134, 122, 1], [230, 134, 0]].map(([x, y, c], i) => A.inn(`<circle cx="${x}" cy="${y}" r="11" fill="${c ? "#9be08a" : "#c9ccd8"}" stroke="#2c2a45" stroke-width="1.4"/>` + F.tx(x, y + 4, c ? "Cl⁻" : "Ag⁺", { s: 11, f: "#1d1a2f" }), .2 + i * .12)).join("") + A.vis(F.linje(174, 138, 174, 112, { b: 3, f: "bla", pil: true }), 1) + A.vis(F.linje(192, 112, 192, 138, { b: 3, f: "rod", pil: true }), 1.3) + F.tx(48, 104, "løses", { s: 15, f: "bla" }) + F.tx(318, 104, "felles", { s: 15, f: "rod" }) + F.tx(318, 122, "ut", { s: 15, f: "rod" }) + F.tx(183, 208, "like fort begge veier", { s: 14 }), { alt: "Mettet løsning av sølvklorid der ioner løses og felles ut like fort", maks: 440 });
lag({
  id: "kj2-ksp", navn: "Løselighetsprodukt", ikon: "🧂", om: "Regne ut hvor mye av et tungt løselig salt som løses, og om det blir bunnfall.",
  forklar: () => [
    { t: "Kalk i dusjen og vannkokeren er et salt som nesten ikke løser seg i vann. Men bare *nesten*. Litt løses alltid. Hvor mye? Det kan vi regne ut, fordi løsing av et salt også er en **likevekt**.", f: FIG.mettet() },
    { t: "I en **mettet** løsning løses ioner fra bunnfallet like fort som andre ioner setter seg fast. Bruker vi massevirkningsloven, er det faste stoffet ikke med. Konstanten heter **løselighetsproduktet**, $K_{sp}$.", f: steg([[ktx("AgCl(s) <=> Ag^+(aq) + Cl^-(aq)")], [`K_{sp} = ${kc("Ag^+")} \\cdot ${kc("Cl^-")} = 1,8 \\cdot 10^{-10}`]]) },
    { t: "Tallene foran ionene blir **eksponenter**, akkurat som før. Ett kalsiumfluorid gir to fluoridioner.", f: steg([[ktx("CaF2(s) <=> Ca^2+(aq) + 2 F^-(aq)")], [`K_{sp} = ${kc("Ca^2+")} \\cdot ${kc("F^-")}^2`]]) },
    { t: "Hvor mye sølvklorid løses i vann? Kall løseligheten *s*. Da får vi *s* av hvert ion.", f: steg([["K_{sp} = s \\cdot s = s^{2}"], ["s = \\sqrt{1,8 \\cdot 10^{-10}} = 1,3 \\cdot 10^{-5}", "mol per liter, omtrent 2 mg"]]) },
    { t: "For et salt med tre ioner må vi huske at det blir **dobbelt så mye** av det ene. Fluorid-konsentrasjonen er 2*s*, og den skal i andre.", f: steg([["K_{sp} = s \\cdot (2s)^{2} = 4s^{3}"], ["s = \\sqrt[3]{\\frac{3,5 \\cdot 10^{-11}}{4}} = 2,1 \\cdot 10^{-4}", "mol per liter"]]) },
    { t: "Blir det bunnfall når to løsninger blandes? Regn ut **ioneproduktet** *Q* med konsentrasjonene du har, og sammenlign.", f: F.tabell([["Sammenligning", "Løsningen er", "Bunnfall?"], ["Q < Kₛₚ", "umettet", "nei"], ["Q = Kₛₚ", "mettet", "akkurat på grensen"], ["Q > Kₛₚ", "overmettet", "ja"]]) },
    { t: "Pass på når du sammenligner salter. Har de **like mange ioner**, er det med høyest $K_{sp}$ mest løselig. Har de ulikt antall, må du regne ut *s* for hvert av dem.", f: F.tabell([["Salt", "Kₛₚ", "s (mol/L)"], [kjem("AgCl"), "1,8 · 10⁻¹⁰", "1,3 · 10⁻⁵"], [kjem("Ag2CrO4"), "1,1 · 10⁻¹²", "6,5 · 10⁻⁵"]]) },
    { t: "Husk: skriv likningen, sett opp $K_{sp}$ med eksponenter, og uttrykk alt med *s*. **To like ioner gir 4s³**. Er Q større enn $K_{sp}$, felles saltet ut." }
  ],
  B: R`løselighetsprodukt # likevektskonstanten for løsing av et salt i vann
molar løselighet # antall mol av et salt som løses i én liter mettet løsning
mettet løsning # løsning der løsing og utfelling skjer like fort
umettet løsning # løsning som kan løse mer av saltet
overmettet løsning # løsning med mer løst stoff enn det er plass til ved likevekt
ioneprodukt # samme uttrykk som løselighetsproduktet, men med konsentrasjonene vi har nå
utfelling # når ioner går sammen og danner et fast stoff i en løsning
hydratisering # vannmolekyler legger seg rundt ionene`,
  Q: R`1 # Hva betyr en svært lav verdi for løselighetsproduktet? # Saltet er tungt løselig # Saltet er lettløselig | Saltet er en syre | Saltet løses svært fort # Da er det få ioner i løsningen når den er mettet. # Mange eller få ioner?
1 # Hvorfor er ikke det faste stoffet med i uttrykket? # Konsentrasjonen i et fast stoff er konstant # Fast stoff deltar ikke i reaksjonen | Fast stoff har ingen masse | Det finnes ikke fast stoff ved likevekt # Mer bunnfall gir ikke flere ioner i løsningen. # Hva skjer med «konsentrasjonen» i en krystall når du deler den i to?
1 # Hva er det som skjer i en mettet løsning med bunnfall? # Salt løses og felles ut like fort # Ingenting beveger seg lenger | Alt saltet blir til gass | Bunnfallet blir stadig større # Det er en dynamisk likevekt. # mettet
1 # Hva skjer når *Q* er større enn $K_{sp}$? # Det dannes bunnfall # Mer salt løses | Vannet begynner å koke | Ingenting skjer # Ioner går sammen til fast stoff til *Q* er lik $K_{sp}$. # Er det for mange eller for få ioner?
2 # Hva er riktig for ~PbCl2~ i en mettet løsning i rent vann? # Det er dobbelt så mye ~Cl^-~ som ~Pb^2+~ # Det er like mye av hvert ion | Det er dobbelt så mye ~Pb^2+~ som ~Cl^-~ | Det er bare ~Cl^-~ i løsningen # Hver formelenhet gir ett blyion og to kloridioner. # Se på formelen.
2 # Løseligheten av ~Ag2CrO4~ er *s*. Hva er $K_{sp}$ uttrykt med *s*? # 4*s*³ # *s*² | *s*³ | 2*s*³ # ~[Ag^+]~ = 2*s*, og (2*s*)² · *s* = 4*s*³. # Hvor mange sølvioner gir én formelenhet?
2 # Vi rører i en mettet løsning med bunnfall. Hva skjer med konsentrasjonen av ioner? # Den er uendret # Den øker sakte | Den minker sakte | Den dobles # Røring gjør at likevekten nås raskere, men flytter den ikke. # Er løsningen allerede full?
2 # Hvilken enhet oppgis molar løselighet i? # mol/L # g/mol | mol | uten enhet # Den kan regnes om til g/L med molar masse. # «Molar» gir et hint.
3 # ~BaSO4~ brukes som kontraststoff ved røntgen, enda ~Ba^2+~ er giftig. Hvorfor går det bra? # Saltet er så tungt løselig at få ioner frigjøres # Kroppen trenger barium til skjelettet | ~BaSO4~ er en gass i magen | Magesyren gjør barium om til kalsium # Med $K_{sp}$ = 1,1 · 10⁻¹⁰ er det bare omtrent 10⁻⁵ mol/L ~Ba^2+~. # Hvor mange frie ioner finnes det?
3 # Hvorfor kan vi ikke sammenligne $K_{sp}$ for AgCl og ~Ag2CrO4~ rett fram? # De gir ulikt antall ioner # De har ulik farge i vann | De har ulik molar masse | De har ulik temperatur # Det ene gir *s*², det andre 4*s*³. Vi må regne ut *s* for begge. # Se på formlene.
3 # Et salt har $K_{sp}$ = 2,5 · 10⁻⁹ og formelen AB. Hva er løseligheten? # 5,0 · 10⁻⁵ mol/L # 1,3 · 10⁻⁹ mol/L | 2,5 · 10⁻⁹ mol/L | 5,0 · 10⁻³ mol/L # √(25 · 10⁻¹⁰) = 5,0 · 10⁻⁵. # Skriv tallet som 25 · 10⁻¹⁰, og ta kvadratroten.
3 # Løsing av de fleste salter er endoterm. Hva skjer med $K_{sp}$ når vi varmer opp? # Den øker # Den minker | Den er uendret | Den blir null # Varme favoriserer den endoterme retningen. Derfor kan vi omkrystallisere mange salter. # Hva sier Le Chateliers prinsipp?
4 # Vann fra springen setter kalk i vannkokeren, men ikke i kaldtvannsrøret. Hvorfor? # ~Ca(HCO3)2~ spaltes til ~CaCO3~ når det blir varmt # Kalken er i vannkokeren fra før | Kaldt vann inneholder ikke kalsiumioner | ~CaCO3~ blir til gass i kaldt vann # ~Ca^2+ + 2 HCO3^- -> CaCO3 + CO2 + H2O~. ~CO2~ forsvinner når vannet koker, og likevekten går mot høyre. # Hvilken gass slipper ut når vannet koker?
4 # En løsning inneholder 0,010 mol/L av både ~Cl^-~, ~Br^-~ og ~I^-~. Vi drypper i ~AgNO3~. Hva felles først? # AgI # AgCl | AgBr | alle samtidig # AgI har lavest $K_{sp}$ (8,5 · 10⁻¹⁷), så *Q* passerer verdien først der. # Hvilket salt er tyngst løselig?
4 # ~Q~ regnes ut etter at to løsninger er blandet. Hva er lettest å glemme? # at begge løsningene er blitt fortynnet # at vann har en konsentrasjon | at *Q* alltid er lik $K_{sp}$ | at ionene bytter ladning # Blander du like store volumer, halveres begge konsentrasjonene. # Hva skjer med volumet?
4 # Hvorfor kan ikke $K_{sp}$ brukes på NaCl i vanlig skoleregning? # Løsningen er for konsentrert for modellen # NaCl er ikke et salt | NaCl løser seg ikke i vann | NaCl har ingen ioner i løsning # I svært konsentrerte løsninger påvirker ionene hverandre så mye at konsentrasjon ikke lenger er et godt mål. # Når gjelder enkle modeller?
5 # En elev fant løseligheten til ~PbI2~ ved å fordampe 100 mL av den gjennomsiktige væsken over bunnfallet. Hva er den største feilkilden? # partikler av bunnfall som ble med # at vannet fordampet raskere enn ventet | at blyjodid er gult og lett å se | at løsningen var mettet # En liten bit fast stoff kan veie mer enn alt det løste. Løsningen må filtreres godt. # Hva kan bli med over i skålen?
5 # Løseligheten av et salt måles til 1,0 · 10⁻⁴ mol/L. En tabell sier 7,0 · 10⁻⁵. Hva kan forklare forskjellen? # Vannet var varmere enn i tabellen # Det ble brukt for mye bunnfall | Bunnfallet ble rørt for lite | Begeret var for stort # Tabellen gjelder 25 °C. Mer bunnfall og større beger endrer ikke konsentrasjonen ved likevekt. For lite røring ville gitt en for *lav* verdi. # Hva kan endre selve konstanten?
5 # I et forsøk øker ledningsevnen i en AgCl-suspensjon sakte før den flater ut. Hva betyr det at den flater ut? # Løsningen er mettet # Alt AgCl er løst | Elektrodene er ødelagt | Ionene er blitt nøytrale # Ledningsevnen viser hvor mange ioner som er løst. Når den er stabil, løses og felles det like mye. # Hva måler ledningsevnen?`,
  T: [{ sp: "Er saltet lett eller tungt løselig i vann?", kurver: ["Lettløselig", "Tungtløselig"], hva: ["lettløselige salter", "tungtløselige salter"], til: 4, hint: "Salter med natrium, kalium, ammonium og nitrat er lettløselige.", ting: R`0 # ~NaCl~ # Natriumsalter er lettløselige # 1
0 # ~KNO3~ # Nitrater er lettløselige # 1
0 # ~AgNO3~ # Alle nitrater er lettløselige # 2
0 # ~NH4Cl~ # Ammoniumsalter er lettløselige # 1
0 # ~Na2CO3~ # Natriumsalter er lettløselige # 1
0 # ~CuSO4~ # De fleste sulfater er lettløselige # 2
0 # ~Pb(NO3)2~ # Alle nitrater er lettløselige # 2
0 # ~K2CrO4~ # Kaliumsalter er lettløselige # 2
1 # ~AgCl~ # Hvitt bunnfall # 1
1 # ~BaSO4~ # Hvitt bunnfall, brukes ved røntgen # 1
1 # ~CaCO3~ # Kalkstein, skjell og marmor # 1
1 # ~PbI2~ # Kraftig gult bunnfall # 1
1 # ~Cu(OH)2~ # Lyseblått bunnfall # 2
1 # ~Fe(OH)3~ # Rustbrunt bunnfall # 1
1 # ~AgI~ # Lysegult og svært tungt løselig # 2
1 # ~CaF2~ # Mineralet flusspat # 2` }],
  S: R`1 # Lav Kₛₚ betyr at saltet er tungt løselig # Lav Kₛₚ betyr at saltet er lettløselig
1 # Det faste stoffet er ikke med i Kₛₚ # Det faste stoffet er med i Kₛₚ
2 # Q større enn Kₛₚ gir bunnfall # Q mindre enn Kₛₚ gir bunnfall
2 # CaF₂ gir to fluoridioner per kalsiumion # CaF₂ gir to kalsiumioner per fluoridion
3 # Mer bunnfall endrer ikke konsentrasjonen av ioner # Mer bunnfall gir høyere konsentrasjon av ioner
4 # Kₛₚ avhenger av temperaturen # Kₛₚ er lik ved alle temperaturer
5 # Et salt med lavere Kₛₚ kan ha høyere løselighet # Lavest Kₛₚ gir alltid lavest løselighet`,
  vekt: 5, E: [[1, 4, 2.4, uttrO], [2, 5, 3, sFraO], [3, 5, 2, kspFraO], [2, 5, 2.2, fellO], [1, 3, 1.6, mestLosO]]
});

/* ============================== LØSELIGHET OG ANDRE LIKEVEKTER ============================== */
const fionO = (n, r) => { const s = r.av(KSP.filter(x => !/OH/.test(x.f) && x.K < 1e-6)), c = r.av([.01, .02, .05, .1, .15, .2, .5]), en = s.p + s.q === 2, felA = s.p > 1 ? r.sjanse(.5) : s.q > 1 ? true : r.sjanse(.5), KIL = { "Cl^-": "NaCl", "Br^-": "KBr", "I^-": "KI", "SO4^2-": "Na2SO4", "CO3^2-": "Na2CO3", "F^-": "NaF", "CrO4^2-": "K2CrO4", "Ag^+": "AgNO3", "Ba^2+": "Ba(NO3)2", "Ca^2+": "Ca(NO3)2", "Pb^2+": "Pb(NO3)2", "Sr^2+": "Sr(NO3)2", "Mg^2+": "Mg(NO3)2" }, x = felA ? (s.p > 1 ? Math.sqrt(s.K / c) / 2 : s.K / c ** s.q) : s.K / c ** s.p, ion = felA ? s.a : s.k, salt = KIL[ion], ren = en ? Math.sqrt(s.K) : Math.cbrt(s.K / 4); if (x * s.q * (felA ? 1 : 1) > c * .012) return fionO(n, r);
  const l = felA ? (s.p > 1 ? [[`K_{sp} = (2s)^{2} \\cdot ${gd(c, 2)}`], [`s = \\frac{1}{2} \\sqrt{\\frac{${gf(s.K, 2)}}{${gd(c, 2)}}} = ${gf(x, 2)}`]] : [[`K_{sp} = s \\cdot ${s.q > 1 ? `${gd(c, 2)}^{2}` : gd(c, 2)}`, `${kjem(s.a)} fra ${kjem(s.f)} er så lite at vi ser bort fra det`], [`s = \\frac{${gf(s.K, 2)}}{${s.q > 1 ? `${gd(c, 2)}^{2}` : gd(c, 2)}} = ${gf(x, 2)}`]]) : [[`K_{sp} = ${s.p > 1 ? `${gd(c, 2)}^{2}` : gd(c, 2)} \\cdot s`, `${kjem(s.k)} fra ${kjem(s.f)} er så lite at vi ser bort fra det`], [`s = \\frac{${gf(s.K, 2)}}{${s.p > 1 ? `${gd(c, 2)}^{2}` : gd(c, 2)}} = ${gf(x, 2)}`]];
  return reg(`Hva er løseligheten til ${kjem(s.f)} i ${gd(c, 2)} mol/L ${kjem(salt)}?\n\n$K_{sp}$ = ${gs(s.K, 2)}`, x, 2, "mol/L", [[ktx(losLik(s))], ...l], { hint: `Løsningen inneholder ${kjem(ion)} fra før. Bare den andre konsentrasjonen er ukjent.`, feil: [[ren, "Det er løseligheten i rent vann. Her finnes det ene ionet fra før."]], t: `I rent vann er løseligheten ${gs(ren, 2)} mol/L. Fellesionet gjør den ${heltall(rs(ren / x, 2))} ganger mindre.`, kt: "fion" }); };
const ohO = (n, r) => { const s = r.av([["Mg(OH)2", "Mg^2+", 5.6e-12], ["Fe(OH)2", "Fe^2+", 4.9e-17], ["Ca(OH)2", "Ca^2+", 5.0e-6]]), c = r.av([.001, .005, .01, .02, .05, .1]), oh = Math.sqrt(s[2] / c), pH = 14 + lg(oh); if (oh > .1) return ohO(n, r); return reg(`En løsning har ${kjem(`[${s[1]}]`)} = ${gd(c, 2)} mol/L. Ved hvilken pH begynner ${kjem(s[0])} å felles ut?\n\n$K_{sp}$ = ${gs(s[2], 2)}`, pH, "d2", "", [[`K_{sp} = ${kc(s[1])} \\cdot ${kc("OH^-")}^2`], [`${kc("OH^-")} = \\sqrt{\\frac{${gf(s[2], 2)}}{${gd(c, 2)}}} = ${gf(oh, 2)}`], [`\\text{pH} = 14,00 + \\lg(${gf(oh, 2)}) = ${pt(pH)}`]], { tol: .03, hint: "Finn først hvor mye OH⁻ som skal til for at Q skal bli lik Kₛₚ.", feil: [[-lg(oh), "Det er pOH. Trekk fra 14."]], kt: "ohf" }); };
const retnO = (n, r) => { const [sys, gjort, svar, hv] = r.av([["CaCO3(s) <=> Ca^2+(aq) + CO3^2-(aq)", "tilsetter saltsyre", 1, "H₃O⁺ tar opp CO₃²⁻, og likevekten går mot høyre."], ["CaCO3(s) <=> Ca^2+(aq) + CO3^2-(aq)", "tilsetter kalsiumklorid", -1, "Ca²⁺ er et fellesion. Mer av det felles ut."], ["AgCl(s) <=> Ag^+(aq) + Cl^-(aq)", "tilsetter ammoniakk", 1, "Ag⁺ bindes i komplekset [Ag(NH₃)₂]⁺, og mer AgCl løses."], ["AgCl(s) <=> Ag^+(aq) + Cl^-(aq)", "tilsetter koksalt", -1, "Cl⁻ er et fellesion, så mer AgCl felles ut."], ["Mg(OH)2(s) <=> Mg^2+(aq) + 2 OH^-(aq)", "tilsetter syre", 1, "Syren fjerner OH⁻. Slik virker et syrenøytraliserende middel mot halsbrann."], ["Mg(OH)2(s) <=> Mg^2+(aq) + 2 OH^-(aq)", "øker pH med NaOH", -1, "OH⁻ er et fellesion."], ["BaSO4(s) <=> Ba^2+(aq) + SO4^2-(aq)", "tilsetter natriumsulfat", -1, "Sulfat er et fellesion. Det brukes ved bariumforgiftning."], ["BaSO4(s) <=> Ba^2+(aq) + SO4^2-(aq)", "tilsetter mer fast bariumsulfat", 0, "Fast stoff er ikke med i uttrykket, så ingenting endres."], ["CaF2(s) <=> Ca^2+(aq) + 2 F^-(aq)", "tilsetter saltsyre", 1, "F⁻ er en svak base og tar opp protoner. Da løses mer."], ["AgCl(s) <=> Ag^+(aq) + Cl^-(aq)", "tilsetter salpetersyre", 0, "Cl⁻ er for svak base til å ta opp protoner, og nitrat reagerer ikke."], ["AgCl(s) <=> Ag^+(aq) + Cl^-(aq)", "rører kraftigere", 0, "Røring flytter ikke likevekten."], ["CaSO4(s) <=> Ca^2+(aq) + SO4^2-(aq)", "tilsetter kalsiumnitrat", -1, "Ca²⁺ er et fellesion."], ["Fe(OH)3(s) <=> Fe^3+(aq) + 3 OH^-(aq)", "senker pH", 1, "Lavere pH betyr mindre OH⁻, så mer jern går i løsning. Derfor finnes det mer løste metaller i sure innsjøer."]]); return { type: "valg", sp: `En mettet løsning med bunnfall:\n\n{lilla:${kjem(sys)}}\n\nVi ${gjort}. Hva skjer med mengden **fast stoff**?`.replace("Vi tilsetter mer fast bariumsulfat. Hva skjer med mengden **fast stoff**?", "Vi tilsetter mer fast bariumsulfat. Hva skjer med **konsentrasjonen av ioner**?"), valg: gjort.includes("mer fast") ? ["Den øker", "Den minker", "Den er uendret"] : ["Det blir mindre", "Det blir mer", "Det er uendret"], svar: gjort.includes("mer fast") ? "Den er uendret" : svar > 0 ? "Det blir mindre" : svar < 0 ? "Det blir mer" : "Det er uendret", hint: "Blir det mer eller mindre av et av ionene? Bruk Le Chateliers prinsipp.", losning: hv }; };
lag({
  id: "kj2-felles", navn: "Fellesion, pH og løselighet", ikon: "🐚", om: "Hvorfor salter løses dårligere eller bedre når andre stoffer er til stede.",
  forklar: () => [
    { t: "Tennene dine er laget av et tungt løselig salt. Likevel kan de løses opp av brus. Skjell og koraller får det samme problemet når havet blir surere. For å forstå det må vi se hva som skjer med løselighetslikevekten når vi **endrer omgivelsene**.", f: steg([[ktx("Ca5(PO4)3OH(s)"), "tannemalje, hydroksyapatitt"], [ktx("<=> 5 Ca^2+ + 3 PO4^3- + OH^-").replace("<=>", "⇌"), "både fosfat og hydroksid tar opp protoner fra syre"]]) },
    { t: "Begynn med det enkle: AgCl i en løsning som alt inneholder klorid. Kloridet er et **fellesion**. Le Chatelier sier at likevekten går mot venstre. Mer felles ut, og løseligheten blir mindre.", f: steg([[ktx("AgCl(s) <=> Ag^+ + Cl^-"), "mer klorid flytter likevekten mot venstre"]]) },
    { t: "Hvor mye mindre? I 0,10 mol/L NaCl er kloridkonsentrasjonen allerede 0,10. Det lille som kommer fra AgCl, kan vi se bort fra.", f: steg([["K_{sp} = s \\cdot 0,10 = 1,8 \\cdot 10^{-10}"], ["s = \\frac{1,8 \\cdot 10^{-10}}{0,10} = 1,8 \\cdot 10^{-9}", "mol per liter, over 7000 ganger mindre enn i rent vann"]]) },
    { t: `Grafen viser løseligheten av AgCl når klorid tilsettes. Den faller brått, og allerede svært lite salt er nok. Dette bruker vi når vi vil ha **alt** av et ion ut av en løsning: vi tilsetter litt for mye av det andre.`, f: F.graf({ x: [0, 1], y: [0, 14], steg: .2, stegY: 2, h: 230, tallvis: "alle", xnavn: "Cl⁻ (10⁻⁴ mol/L)", ynavn: "løselighet (10⁻⁶ mol/L)", f: [{ f: x => (-x * 1e-4 + Math.sqrt(x * x * 1e-8 + 4 * 1.8e-10)) / 2 * 1e6, farge: "bla" }], punkt: [{ x: 0, y: 13.4 }], tekst: [{ x: .22, y: 12.4, t: "rent vann", s: 14 }] }) },
    { t: `Nå **syre**. Er det negative ionet en svak base, slik ${kjem("CO3^2-")}, ${kjem("PO4^3-")}, ${kjem("F^-")} og ${kjem("OH^-")} er, tar det opp protoner fra syren. Da forsvinner ionet fra likevekten, og mer salt løses.`, f: steg([[ktx("CaCO3(s) <=> Ca^2+ + CO3^2-")], [ktx("CO3^2- + H3O^+ -> HCO3^- + H2O"), "karbonat fjernes, så mer kalk løses"]]) },
    { t: `Havet tar opp mer ${kjem("CO2")} enn før, og pH har sunket fra omtrent 8,2 til 8,1 siden industrialiseringen. Da er det mindre karbonat til skjell og koraller. Trykk på delene.`, f: F.bilde("forsuring", { utforsk: true }) },
    { t: `Løseligheten kan også øke fordi ionet bindes i et **kompleks**. AgCl er nesten uløselig i vann, men løses i ammoniakk, for sølvionet bindes til to ammoniakkmolekyler. Slik kan vi skille AgCl fra AgI.`, f: steg([[ktx("AgCl(s) + 2 NH3 <=> Ag(NH3)2^+ + Cl^-")]]) },
    { t: "Husk: et **fellesion** gjør saltet tyngre å løse. **Syre** løser salter der det negative ionet er en svak base. **Komplekser** gjør at mer løses. $K_{sp}$ er den samme hele tiden." }
  ],
  B: R`fellesion # et ion som finnes både i saltet og i løsningen fra før
fellesioneffekt # løseligheten blir mindre fordi et av ionene finnes i løsningen fra før
kompleks # et metallion med molekyler eller ioner bundet rundt seg
ligand # molekyl eller ion som binder seg til et metallion
selektiv utfelling # å felle ut ett ion om gangen fra en blanding
havforsuring # pH i havet synker fordi havet tar opp karbondioksid
hydroksyapatitt # mineralet i tenner og skjelett`,
  Q: R`1 # Hva er et fellesion? # et ion som saltet og løsningen har felles # et ion som alle salter har | et ion som er bundet i vann | et ion med to ladninger # For eksempel er ~Cl^-~ felles for AgCl og NaCl. # Hva betyr «felles»?
1 # Hva skjer med løseligheten til AgCl når vi tilsetter NaCl? # Den minker # Den øker | Den er uendret | Den blir uendelig # Mer klorid flytter likevekten mot fast AgCl. # Hvilken vei går likevekten når det blir mer klorid?
1 # Hvorfor bruser kalkstein når vi drypper syre på den? # Det dannes ~CO2~ # Det dannes ~H2~ | Vannet i syren koker | Kalken fordamper # ~CaCO3 + 2 H3O^+ -> Ca^2+ + CO2 + 3 H2O~. # Hvilken gass kan komme fra karbonat?
1 # Hva skjer med pH i havet når det tar opp ~CO2~? # Den synker # Den stiger | Den er uendret | Den blir 0 # ~CO2~ og vann gir litt ~H3O^+~. Havet er fortsatt basisk, men mindre enn før. # b:forsuring
2 # Hva skjer med $K_{sp}$ når vi tilsetter et fellesion? # Den er uendret # Den minker | Den øker | Den blir null # Det er løseligheten som endrer seg. Konstanten endres bare med temperaturen. # Hva kan endre en likevektskonstant?
2 # Hvilket salt løses mye bedre i syre enn i vann? # ~CaCO3~ # ~AgCl~ | ~AgI~ | ~PbCl2~ # Karbonat er en base og tar opp protoner. Klorid og jodid gjør ikke det. # Hvilket negativt ion er en base?
2 # Fluor i tannkrem gjør emaljen sterkere. Hva er forklaringen? # Det dannes fluorapatitt, som løses dårligere i syre # Fluor er en base som nøytraliserer all syren | Fluor dreper alle bakterier i munnen | Fluor gjør tennene hardere enn diamant # ~F^-~ bytter plass med ~OH^-~ i mineralet. ~F^-~ er en svakere base, så saltet tåler mer syre. # Hvilket ion blir byttet ut?
2 # Hva kan løse opp kalkbelegg i en vannkoker? # sitronsyre # koksalt | natron | sukker # Syren tar opp karbonat fra likevekten, og mer kalk løses. # Hva fjerner karbonat?
3 # Vi vil felle ut mest mulig ~Ba^2+~ fra en løsning. Hva er lurt? # tilsette litt for mye ~Na2SO4~ # tilsette litt for lite ~Na2SO4~ | tilsette nøyaktig like mye ~Na2SO4~ | tilsette mye mer vann # Et overskudd av sulfat virker som fellesion og gjør løseligheten til ~BaSO4~ svært liten. # Hva gjør et fellesion med løseligheten?
3 # Hvorfor løses ~Mg(OH)2~ i magesyre, men nesten ikke i vann? # Syren fjerner hydroksidionene # Syren varmer opp tabletten | Magnesium blir til en gass | Klorid er et fellesion # Når ~OH^-~ blir til vann, må mer ~Mg(OH)2~ løses. # Hva reagerer ~H3O^+~ med?
3 # Løseligheten til ~CaF2~ i 0,10 mol/L NaF er 3,5 · 10⁻⁹ mol/L. Hvorfor deler vi på 0,10²? # Fluorid har eksponent 2 i uttrykket # NaF gir to fluoridioner | Løsningen er blitt fortynnet to ganger | Kalsium har ladning 2 # $K_{sp}$ = ~[Ca^2+]~ · ~[F^-]~². # Se på tallet foran F⁻ i likningen.
3 # Nyrestein er ofte kalsiumoksalat. Hvorfor er rådet å drikke mye vann? # Da blir *Q* mindre enn $K_{sp}$ # Da blir $K_{sp}$ høyere | Da blir urinen surere og løser alt | Vann reagerer med oksalat # Lavere konsentrasjoner av begge ionene gir lavere ioneprodukt, og da felles det ikke ut. # Hva skjer med konsentrasjonene?
4 # En løsning har ~Fe^3+~ og ~Mg^2+~. Ved pH 4 felles nesten alt ~Fe(OH)3~, men ikke ~Mg(OH)2~. Hvorfor? # ~Fe(OH)3~ har mye lavere $K_{sp}$ # ~Fe^3+~ har større masse enn ~Mg^2+~ | ~Mg^2+~ er en base ved pH 4 | ~Mg(OH)2~ er en gass # Det trengs svært lite ~OH^-~ for å felle ut jernet. Slik kan metaller skilles ved å styre pH. # Hvilket hydroksid er tyngst løselig?
4 # I industrien renses avløpsvann for tungmetaller ved å heve pH. Hva skjer? # Metallene felles ut som hydroksider # Metallene fordamper fra vannet | Metallene blir til edelgasser | Metallene blir mer løselige # Mer ~OH^-~ gjør at *Q* passerer $K_{sp}$. Slammet kan filtreres fra. # Hva dannes når metallioner møter mye OH⁻?
4 # AgCl løses i ammoniakk, men ikke AgI. Hvorfor? # AgI har altfor lav $K_{sp}$ # AgI er for lettløselig fra før | Jodid ødelegger ammoniakken | Sølvionet i AgI er et annet ion # Det er så få ~Ag^+~ fra AgI at ammoniakken ikke klarer å flytte likevekten nok. # Sammenlign de to konstantene.
4 # Regnvann former grotter i kalkstein. Hvilken reaksjon er viktigst? # ~CaCO3 + CO2 + H2O <=> Ca^2+ + 2 HCO3^-~ # ~CaCO3 -> CaO + CO2~ | ~Ca + 2 H2O -> Ca(OH)2 + H2~ | ~CaO + H2O -> Ca(OH)2~ # Karbondioksid i vannet løser kalken. Når ~CO2~ slipper ut i grotten, går reaksjonen baklengs og lager dryppsteiner. # Hva er oppløst i regnvann?
5 # To prøver AgCl ristes i vann. I prøve B er det også litt NaCl. Hvordan kan du vise fellesioneffekten? # måle ~[Ag^+]~ i begge løsningene # veie begerglassene etterpå | måle temperaturen i begge | se hvilken som har mest skum # Er effekten til stede, er det mindre ~Ag^+~ i prøve B. # Hvilken konsentrasjon skal bli mindre?
5 # Løseligheten av AgCl øker igjen når det er svært mye klorid. Hva kan forklare det? # Det dannes ~AgCl2^-~ i løsningen # Fellesioneffekten blir negativ | $K_{sp}$ øker med mengden klorid | Klorid oksiderer sølvet # Sølvionet danner et kompleks med flere klorid. Modellen med bare $K_{sp}$ er da for enkel. # Hvilket kompleks kan Ag⁺ lage med Cl⁻?
5 # Skjellprøver lå i sjøvann med pH 8,1 og 7,6 i seks uker. De ved 7,6 mistet masse. Hva må forskerne holde likt for å kunne si at pH er årsaken? # temperatur, saltinnhold og type skjell # bare hvor lenge forsøket varte | bare fargen på karet | ingenting, for resultatet er tydelig # Alt annet som kan påvirke skjellene, må være likt. Da er det bare pH som skiller gruppene. # Hva heter variablene som ikke skal endres?`,
  T: [{ sp: "Øker eller minker løseligheten til kalk, ~CaCO3~, når …", kurver: ["Øker", "Minker", "Uendret"], hva: ["endringer som øker løseligheten av kalk", "endringer som minker løseligheten av kalk", "endringer som ikke betyr noe"], enkel: true, hint: "Blir det mer eller mindre av Ca²⁺ eller CO₃²⁻?", ting: R`0 # vi tilsetter saltsyre # Karbonat fjernes # 1
0 # vi bobler inn ~CO2~ # Karbonat blir til hydrogenkarbonat # 2
0 # vi tilsetter eddik # Karbonat tar opp protoner # 1
0 # pH i sjøvannet synker # Det blir mindre karbonat # 1
0 # vi tilsetter et stoff som binder ~Ca^2+~ i et kompleks # Slik virker noen vaskemidler # 2
1 # vi tilsetter ~CaCl2~ # Ca²⁺ er et fellesion # 1
1 # vi tilsetter ~Na2CO3~ # Karbonat er et fellesion # 1
1 # vi tilsetter ~Ca(NO3)2~ # Ca²⁺ er et fellesion # 1
1 # ~CO2~ slipper ut av vannet # Hydrogenkarbonat blir til karbonat, og kalk felles ut # 2
1 # pH stiger i vannet # Mer av karbonatet er fritt # 2
2 # vi rører i løsningen # Røring gjør bare at det går fortere # 1
2 # vi legger i mer fast ~CaCO3~ # Fast stoff er ikke med i uttrykket # 1
2 # vi knuser kalken til pulver # Det går fortere, men like mye løses til slutt # 2`.replace(/# Ca²⁺ er/g, "# ~Ca^2+~ er") }],
  S: R`1 # Et fellesion gjør at mindre salt løses # Et fellesion gjør at mer salt løses
2 # Kₛₚ er uendret når vi tilsetter et fellesion # Kₛₚ minker når vi tilsetter et fellesion
2 # Kalk løses bedre i syre enn i vann # Kalk løses dårligere i syre enn i vann
3 # Mer CO₂ i havet gir mindre karbonat # Mer CO₂ i havet gir mer karbonat
3 # Høy pH feller ut metallhydroksider # Lav pH feller ut metallhydroksider
4 # AgCl løses ikke bedre i salpetersyre # AgCl løses mye bedre i salpetersyre
5 # Et kompleks kan øke løseligheten # Et kompleks kan bare minke løseligheten`,
  P: [["forsuring", "luft reak foer etter ph"]], vP: 1, vekt: 5,
  E: [[2, 5, 3.4, fionO], [4, 5, 2.2, ohO], [1, 5, 3, retnO]]
});

/* ============================== KATALYSE ============================== */
const profO = (n, r) => { const H = r.av([-1, -1, 1]) * r.hel(3, 14) * 10, Ea = Math.max(H, 0) + r.hel(5, 14) * 10; if (H > 0 && H / Ea < .34) return profO(n, r); const kat = Math.max(H + 10, 10, Math.round(Ea * r.des(.4, .75, 2) / 5) * 5), k = r.av([["fram"], ["fram", "dh"], ["bak", "kat"], ["bak", "bakkat"], ["bak", "bakkat", "lavere"]][n - 1]);
  const D = { fram: ["Hvor stor er aktiveringsenergien **uten** katalysator?", Ea, ["Ea"], `Den er forskjellen fra reaktantene opp til toppen av den hele kurven: **${Ea} kJ/mol**.`], dh: ["Hva er reaksjonsentalpien Δ*H*?", H, ["dH"], `Δ*H* er energien til produktene minus energien til reaktantene: **${heltall(H)} kJ/mol**.`], kat: ["Hvor mye lavere blir aktiveringsenergien med katalysator?", Ea - kat, [], `${Ea} − ${kat} = **${Ea - kat} kJ/mol**. Δ*H* er den samme.`], lavere: ["Hvor mye lavere blir aktiveringsenergien for den **motsatte** reaksjonen med katalysator?", Ea - kat, [], `Toppen senkes like mye for begge retningene: ${Ea} − ${kat} = **${Ea - kat} kJ/mol**. Derfor flytter ikke katalysatoren likevekten.`], bak: ["Hva er aktiveringsenergien for den **motsatte** reaksjonen uten katalysator?", Ea - H, [], `Fra produktene opp til toppen: ${Ea} − ${H < 0 ? `(${heltall(H)})` : heltall(H)} = **${Ea - H} kJ/mol**.`], bakkat: ["Hva er aktiveringsenergien for den **motsatte** reaksjonen **med** katalysator?", kat - H, [], `Fra produktene opp til den lave toppen: ${kat} − ${H < 0 ? `(${heltall(H)})` : heltall(H)} = **${kat - H} kJ/mol**.`] }[k];
  return { type: "tall", sp: (k === "fram" ? `Reaktantene har energien 100 kJ/mol, og toppen ligger på ${Ea + 100} kJ/mol. ` : k === "dh" ? `Reaktantene har energien 200 kJ/mol, og produktene ${200 + H} kJ/mol. ` : "") + D[0], fig: F.energiprofil({ dH: H, Ea, kat, skjul: D[2], ...(k === "fram" || k === "dh" ? { kat: 0 } : {}) }), svar: D[1], tol: 1, enhet: "kJ/mol", hint: "Hvor starter pilen, og hvor ender den? Den motsatte reaksjonen starter hos produktene.", hvis: k === "bak" ? { [heltall(Ea)]: "Det er for reaksjonen mot høyre.", [heltall(Ea + H)]: "Pass på fortegnet til ΔH." } : k === "bakkat" ? { [heltall(kat)]: "Det er for reaksjonen mot høyre.", [heltall(Ea - H)]: "Det er uten katalysator." } : k === "dh" ? { [heltall(-H)]: "Pass på fortegnet. Går kurven opp eller ned totalt?" } : {}, losning: D[3], kt: "prof" }; };
const KOLL = () => [["Øk temperaturen til farten er **2 til 3 ganger** så høy som ved 25 °C.", { T: 25, n: 12, kat: "nei" }, { fart: [2, 3] }, { T: 40, n: 12, kat: "nei" }, ["T"], "Omtrent 15 grader varmere gir mer enn dobbel fart her. Det er fordi mange flere partikler har **nok energi**, ikke bare fordi de støter oftere."], ["Senk temperaturen til farten er **under en firedel** av farten ved 25 °C.", { T: 40, n: 12, kat: "nei" }, { fart: [0, .24] }, { T: 0, n: 12, kat: "nei" }, ["T"], "Når det er kaldt, er det svært få partikler med nok energi. Derfor holder mat seg lenger i kjøleskap."], ["Endre antall partikler til farten er **4 ganger** så høy, uten å endre temperaturen.", { T: 25, n: 12, kat: "nei" }, { fart: [3.9, 4.1] }, { T: 25, n: 24, kat: "nei" }, ["n"], "Dobbelt så mange av *hvert* slag gir 2 · 2 = 4 ganger så mange støt mellom dem."], ["Endre antall partikler til farten er **omtrent en firedel** av den du starter med.", { T: 25, n: 12, kat: "nei" }, { fart: [.2, .3] }, { T: 25, n: 6, kat: "nei" }, ["n"], "Halvparten av hvert slag gir en firedel så mange støt mellom dem."], ["Ved 25 °C gjør katalysatoren farten omtrent 11 ganger så høy. Nå er den slått **av**. Øk temperaturen til farten er **10 til 12 ganger** så høy uten katalysator.", { T: 25, n: 12, kat: "nei" }, { fart: [10, 12] }, { T: 65, n: 12, kat: "nei" }, ["T"], "Det må være omtrent 65 °C. Katalysatoren gir altså den samme farten 40 grader kaldere, og det sparer mye energi."], ["Katalysatoren er **på**, og farten er omtrent 11 ganger så høy som uten. Senk temperaturen til farten er **4 til 5 ganger** så høy.", { T: 25, n: 12, kat: "ja" }, { fart: [4, 5] }, { T: 10, n: 12, kat: "ja" }, ["T"], "Selv ved 10 °C går det fortere med katalysator enn det gjør ved 40 °C uten. Aktiveringsenergien er lavere, så flere støt lykkes også når det er kaldt."]];
const simKO = (n, r) => { const [sp, start, maal, riktige, vis, los] = r.av(KOLL().slice(0, n < 2 ? 4 : 6)); return { type: "sim", sim: "kollisjon", vis, sp, start, maal, riktige, hint: "Farten avhenger av hvor ofte partiklene støter, og av hvor mange som har nok energi.", losning: los }; };
const FARTF = rader(R`en katalysator tilsettes # Øker # Aktiveringsenergien blir lavere, så flere støt lykkes.
temperaturen økes # Øker # Flere partikler har nok energi, og de støter oftere.
et fast stoff knuses til pulver # Øker # Større overflate gir flere støt.
en katalysator blir dekket av svovel # Minker # De aktive stedene er blokkert. Katalysatoren er forgiftet.
løsningen fortynnes med vann # Minker # Partiklene er lenger fra hverandre og støter sjeldnere.
platinaplaten byttes med like mye platinapulver # Øker # Det er mer overflate reaksjonen kan skje på.
trykket på reagerende gasser økes # Øker # Partiklene er tettere sammen.
temperaturen senkes # Minker # Færre støt har nok energi.
en enzymløsning kokes før bruk # Minker # Enzymet er denaturert og virker ikke mer.
katalysatoren varmes så mye at kornene smelter sammen # Minker # Overflaten blir mindre. Det kalles sintring.`);
const fartO = (n, r) => { const [t, s, l] = r.av(FARTF); return { type: "valg", sp: `Hva skjer med reaksjonsfarten når ${t}?`, valg: ["Øker", "Minker", "Er uendret"], svar: s, hint: "Blir det flere eller færre vellykkede støt per sekund?", losning: l }; };
lag({
  id: "kj2-katalyse", navn: "Katalyse", ikon: "⚡", om: "Hvordan en katalysator gir en raskere vei uten å bli brukt opp selv.",
  forklar: () => [
    { t: "Skal du over et fjell, kan du gå over toppen eller kjøre gjennom en tunnel. Du starter og ender på samme sted, men tunnelen krever mye mindre energi. En **katalysator** er kjemiens tunnel: den gir en ny vei med lavere **aktiveringsenergi**.", f: F.energiprofil({ dH: -90, Ea: 110, kat: 55 }) },
    { t: "Legg merke til hva som *ikke* endres: reaktantene, produktene og Δ*H*. En katalysator gir altså **ikke** mer produkt ved likevekt. Den gjør bare at likevekten nås raskere, for toppen er senket like mye fra begge sider.", f: F.bilde("energiprofilen", { utforsk: true }) },
    { t: "Hvorfor hjelper det så mye? Bare de partiklene som har **nok energi** når de støter sammen, reagerer. Slå på katalysatoren og se på det oransje området under kurven: her blir kravet senket fra 50 til 44 kJ/mol, og farten blir omtrent 11 ganger så høy. Slå den av igjen, og øk temperaturen i stedet. Da er det kurven som flytter seg, og du må helt opp i 65 °C for å få den samme farten.", f: F.sim("kollisjon") },
    { t: "I **heterogen** katalyse er katalysatoren i en annen fase enn reaktantene, ofte et fast metall. Molekylene fester seg til overflaten, bindingene svekkes, de reagerer og slipper taket. Trykk på delene.", f: F.bilde("katalysator", { utforsk: true }) },
    { t: `I **homogen** katalyse er alt i samme fase. Syre i en forestring er et eksempel. Også ozonlaget ble brutt ned slik: kloratomer fra KFK-gasser ødelegger ozon og dannes på nytt, igjen og igjen.`, f: steg([[ktx("Cl + O3 -> ClO + O2")], [ktx("ClO + O -> Cl + O2"), "kloratomet er tilbake og kan ta et nytt ozonmolekyl"], [ktx("O3 + O -> 2 O2"), "det samlede resultatet"]]) },
    { t: `Industrien er avhengig av katalysatorer. Omtrent ni av ti kjemiske prosesser bruker en. Uten jern i **Haber-Bosch-prosessen** ville ammoniakk til gjødsel dannes altfor sakte ved en temperatur der utbyttet er brukbart.`, f: F.tabell([["Produkt", "Katalysator"], ["ammoniakk (Haber-Bosch)", "jern"], ["salpetersyre (Ostwald)", "platina og rhodium"], ["svovelsyre (kontaktprosessen)", "vanadium(V)oksid"], ["renere eksos i bilen", "platina, palladium og rhodium"]]) },
    { t: "En katalysator brukes ikke opp, men den kan bli ødelagt. Bly og svovel fester seg til overflaten og **forgifter** den. Derfor måtte blyet ut av bensinen da bilene fikk katalysator.", f: F.flyt(["Overflaten er ledig", "svovel fester seg", "ingen plass til reaktantene", "katalysatoren er forgiftet"], { farger: ["gronn", "gul", "oransje", "rod"] }) },
    { t: "Husk: en katalysator **senker aktiveringsenergien**, øker farten begge veier og **brukes ikke opp**. Den endrer verken Δ*H*, Δ*G* eller *K*." }
  ],
  B: R`katalysator # stoff som øker reaksjonsfarten uten å bli brukt opp
aktiveringsenergi # energien et støt minst må ha for at partiklene skal reagere
homogen katalyse # katalysatoren er i samme fase som reaktantene
heterogen katalyse # katalysatoren er i en annen fase enn reaktantene
adsorpsjon # molekyler fester seg til en overflate
katalysatorgift # stoff som blokkerer de aktive stedene på en katalysator
overgangstilstand # den ustabile tilstanden på toppen av energikurven
autokatalyse # et produkt i reaksjonen virker selv som katalysator`,
  Q: R`1 # Hva gjør en katalysator? # Den senker aktiveringsenergien # Den tilfører varme til reaksjonen | Den gir mer produkt ved likevekt | Den blir til et av produktene # Flere støt får nok energi, og reaksjonen går raskere. # Tenk på tunnelen gjennom fjellet.
1 # Hva skjer med mengden katalysator under reaksjonen? # Den er den samme etterpå # Den halveres | Den brukes helt opp | Den dobles # Den deltar underveis, men dannes på nytt. # Hva skiller en katalysator fra en reaktant?
1 # Hvilket metall er katalysator i Haber-Bosch-prosessen? # jern # gull | natrium | aluminium # Jern med litt aluminiumoksid og kaliumoksid er billig og virker godt. # Et billig og vanlig metall.
1 # Hva er katalysatoren på bildet laget av? # platina # aluminiumoksid i pulverform | glass | grafitt # Edelmetaller kan binde gassmolekyler passe sterkt til overflaten. # Trykk på bildet i forklaringen. # b:katalysator
2 # Hva skjer med Δ*H* når vi bruker en katalysator? # Den er uendret # Den blir mer negativ | Den blir mindre negativ | Den blir null # Δ*H* avhenger bare av start og slutt, ikke av veien. # Flytter tunnelen byene?
2 # Hvorfor er metallet i en katalysator ofte fordelt som små korn på en porøs flate? # Da blir overflaten stor # Da smelter det lettere | Da ser vi det bedre | Da løses det i gassen # Reaksjonen skjer bare på overflaten. Atomer inne i en klump gjør ingen nytte. # Hvor skjer reaksjonen?
2 # Svovelsyre brukes når alkohol og karboksylsyre blir til ester. Hva slags katalyse er det? # homogen # heterogen | enzymatisk | fotokjemisk # Syren er løst i samme væske som reaktantene. # Er alt i samme fase?
2 # Hvorfor kan ikke en bil med katalysator bruke blyholdig bensin? # Blyet legger seg på metallet og blokkerer det # Blyet reagerer eksplosivt med platina i eksosen | Blyet gjør eksosen for kald for katalysatoren | Blyet gjør at motoren slutter å lage CO # Overflaten blir forgiftet, og eksosen blir ikke renset. # Hva må molekylene ha ledig?
3 # Hvorfor gir en katalysator ikke høyere utbytte ved likevekt? # Den øker farten like mye begge veier # Den blir brukt opp før likevekt er nådd | Den virker bare på reaktantene | Den gjør *K* mindre # Toppen senkes like mye sett fra begge sider. Likevekten er den samme, men nås raskere. # Hva skjer med den motsatte reaksjonen?
3 # Hvorfor er 400–500 °C valgt i Haber-Bosch-prosessen, når lav temperatur gir høyest utbytte? # Katalysatoren trenger varme for å virke raskt nok # Ammoniakk er bare stabil over 400 °C | Jern er flytende ved den temperaturen | *K* er størst ved den temperaturen # Det er et kompromiss mellom fart og utbytte. Høyt trykk hjelper på utbyttet. # Hvilke to hensyn trekker hver sin vei?
3 # En reaksjon går i to trinn, og stoffet X brukes i trinn 1 og dannes igjen i trinn 2. Hva er X? # en katalysator # et mellomprodukt | en reaktant | et produkt # Et mellomprodukt er omvendt: det dannes først og brukes opp etterpå. # Hva er igjen når alt er ferdig?
3 # Hvorfor kan ett kloratom ødelegge tusenvis av ozonmolekyler? # Det dannes på nytt etter hver runde # Det deler seg i mange mindre atomer | Det er mye større enn ozon | Det får mer energi for hvert støt # Kloratomet er en katalysator. KFK-gassene ble faset ut med Montrealprotokollen fra 1987. # Følg kloratomet gjennom begge likningene.
4 # Hydrogenperoksid spaltes. Uten katalysator er *E*ₐ 75 kJ/mol, med jodid 56 og med enzymet katalase omtrent 8 kJ/mol. Hva kan vi si? # Katalase gir raskest reaksjon # Jodid gir mest oksygen til slutt | Uten katalysator blir Δ*H* større | Alle tre går like fort # Lavest aktiveringsenergi gir høyest fart. Mengden oksygen til slutt er den samme. # Hva bestemmer farten?
4 # Permanganat og oksalsyre reagerer sakte i starten og så fortere, enda konsentrasjonene minker. Hva er forklaringen? # Produktet ~Mn^2+~ er en katalysator # Oksalsyre blir sterkere etter hvert | Temperaturen synker under reaksjonen | Permanganat blir brukt opp først # Det kalles autokatalyse: reaksjonen lager sin egen katalysator. # Hva finnes det mer og mer av?
4 # Hva er et godt argument for at katalysatorer er viktige i grønn kjemi? # Reaksjonene kan gå ved lavere temperatur # Reaksjonene gir alltid 100 % utbytte | De gjør alle løsemidler ufarlige | De gjør at atomene ikke bevares # Lavere temperatur og færre bireaksjoner sparer energi og gir mindre avfall. # Hva trenger vi mindre av når Eₐ er lav?
4 # Binder et metall reaktantene *for* sterkt, blir det en dårlig katalysator. Hvorfor? # Produktene slipper ikke taket # Reaktantene fester seg ikke | Metallet blir varmt og smelter | Metallet blir en gass # De beste katalysatorene binder passe sterkt: nok til å svekke bindinger, men ikke så mye at overflaten blir full. # Hva må skje i det siste trinnet?
5 # Du skal undersøke om et stoff virkelig er en katalysator. Hva må du vise? # at farten øker, og at stoffet er uendret etterpå # at farten øker, og at stoffet er brukt opp | at det blir mer produkt til slutt | at temperaturen stiger i løsningen # Vei stoffet før og etter, og prøv det på nytt i en ny porsjon. # Hvilke to egenskaper hører til definisjonen?
5 # Et forsøk måler oksygen fra ~H2O2~ med 0,1 g og 0,2 g ~MnO2~. Kurvene har ulik helning, men flater ut på samme høyde. Hva viser det? # Mer katalysator øker farten, men ikke mengden produkt # Mer katalysator gir både høyere fart og mer produkt | Den ene katalysatoren er blitt brukt opp | Det var ulik mengde ~H2O2~ i de to forsøkene # Helningen i starten er farten. Høyden til slutt avhenger bare av mengden ~H2O2~. # Hva betyr helning, og hva betyr høyde?
5 # Zeolitter har porer i molekylstørrelse. Hvorfor kan de gi bare ett av flere mulige produkter? # Bare molekyler med passende form får plass # Porene varmer opp noen av molekylene | De senker Δ*G* for ett av produktene | De løser seg opp og reagerer med resten # Det kalles formselektivitet og ligner på hvordan enzymer virker. # Hva slags «lås» er en pore?`,
  T: [{ sp: "Hva slags katalyse er det?", kurver: ["Homogen", "Heterogen"], hva: ["eksempler på homogen katalyse", "eksempler på heterogen katalyse"], hint: "Er katalysatoren og reaktantene i samme fase?", ting: R`0 # Svovelsyre i en blanding av etanol og etansyre # Alt er i væsken # 1
0 # Kloratomer som bryter ned ozon # Alt er gass # 1
0 # Jodidioner løst i hydrogenperoksid # Alt er i samme løsning # 1
0 # ~H^+~ som spalter en ester i vann # Alt er i samme løsning # 2
0 # Fe²⁺-ioner i en vannløsning av to ioner # Alt er i samme løsning # 2
1 # Platina i en bilkatalysator # Fast metall og gass # 1
1 # Jern i Haber-Bosch-prosessen # Fast metall og gass # 1
1 # Brunstein, ~MnO2~(s), i hydrogenperoksid # Fast stoff i en løsning # 1
1 # Nikkel når planteolje hydrogeneres # Fast metall, væske og gass # 1
1 # ~V2O5~(s) når ~SO2~ blir til ~SO3~ # Fast stoff og gass # 2
1 # Et platinanett når ammoniakk oksideres # Fast metall og gass # 2
1 # Zeolitt som deler lange hydrokarboner # Fast stoff med porer og gass # 2`.replace("Fe²⁺-ioner", "~Fe^2+~-ioner") }],
  K: R`2 # Sett trinnene på en metalloverflate i rekkefølge. # molekylene treffer overflaten | de fester seg til metallet | bindinger svekkes og brytes | nye bindinger dannes | produktene slipper taket # Først feste, så reagere, så slippe.`,
  S: R`1 # En katalysator øker farten # En katalysator øker mengden produkt ved likevekt
1 # En katalysator brukes ikke opp # En katalysator må fylles på etter hver runde
2 # En katalysator endrer ikke ΔH # En katalysator gjør ΔH mer negativ
2 # Stor overflate gir raskere heterogen katalyse # Stor overflate gir langsommere heterogen katalyse
3 # En katalysator senker Eₐ for begge retninger # En katalysator senker Eₐ bare mot høyre
4 # En katalysator kan ikke gjøre en reaksjon med positiv ΔG spontan # En katalysator kan gjøre alle reaksjoner spontane
5 # En katalysator deltar i reaksjonen underveis # En katalysator er aldri i kontakt med reaktantene`,
  P: [["katalysator", "fest reager slipp metall"], ["energiprofilen", "topp Ea kat dH"]], vP: 1.8, vekt: 5.5,
  E: [[1, 5, 3, profO], [1, 3, 1.4, fartO], [1, 4, 1.3, simKO]]
});

/* ============================== ENZYMER ============================== */
const ENZ = { amylase: [37, 7, "spytt"], pepsin: [37, 2, "magesekk"], trypsin: [37, 8, "tynntarm"] };
const simEO = (n, r) => { const e = r.av(["amylase", "pepsin", "trypsin"]), k = r.hel(0, 3), ph = ENZ[e][1], nv = { amylase: "amylase fra spytt", pepsin: "pepsin fra magesekken", trypsin: "trypsin fra tynntarmen" }[e]; if (k === 0) return { type: "sim", sim: "enzymfart", vis: ["temp", "ph"], sp: `Finn forholdene der **${nv}** arbeider raskest. Farten skal bli minst 90.`, start: { temp: 10, ph: e === "pepsin" ? 8 : 4, enzym: e }, maal: { fart: [90, 100] }, riktige: { temp: 38, ph, enzym: e }, avlesning: true, hint: "Tenk på hvor i kroppen enzymet finnes. Hvilken temperatur og pH er det der?", losning: `${stor(e)} virker best rundt 37–40 °C og pH omtrent ${ph}. Det passer med forholdene i ${ENZ[e][2] === "spytt" ? "munnen" : ENZ[e][2] + "en"}.` };
  if (k === 1) return { type: "sim", sim: "enzymfart", vis: ["temp"], sp: `Øk temperaturen til **${nv}** er denaturert. Farten skal være under 5.`, start: { temp: 37, ph, enzym: e }, maal: { fart: [0, 4.9], temp: [45, 80] }, riktige: { temp: 65, ph, enzym: e }, avlesning: true, hint: "Hva skjer med et protein når det blir for varmt?", losning: "Over omtrent 50 °C mister enzymet formen sin. Det aktive setet blir ødelagt, og farten kommer ikke tilbake når det kjøles ned." };
  if (k === 2) return { type: "sim", sim: "enzymfart", vis: ["temp"], sp: `Finn en **lav** temperatur der ${nv} arbeider med omtrent en tredel av full fart (28 til 38).`, start: { temp: 37, ph, enzym: e }, maal: { fart: [28, 38], temp: [0, 34] }, riktige: { temp: 20, ph, enzym: e }, avlesning: true, hint: "Farten blir omtrent halvert for hver tiende grad nedover.", losning: "Rundt 20 °C er farten omtrent en tredel. Enzymet er ikke ødelagt, bare tregt. Derfor holder mat seg lenger i kjøleskapet." };
  return { type: "sim", sim: "enzymfart", vis: ["ph"], sp: `Still inn pH så **${nv}** nesten stopper. Farten skal være under 2.`, start: { temp: 37, ph, enzym: e }, maal: { fart: [0, 1.9] }, riktige: { temp: 37, ph: e === "pepsin" ? 9 : 2, enzym: e }, avlesning: true, hint: "Hvilken pH er langt unna den enzymet er vant til?", losning: "Feil pH endrer ladningene på sidegruppene. Da holder ikke formen seg, og substratet passer ikke lenger." }; };
const metF = (V, K, o = {}) => F.graf({ x: [0, 10], y: [0, 100], steg: 2, stegY: 20, h: 240, tallvis: "alle", xnavn: "[S] (mmol/L)", ynavn: "fart", f: [{ f: x => V * x / (K + x), farge: "bla", fra: 0, til: 10 }, ...(o.hem ? [{ f: o.hem, farge: "rod", fra: 0, til: 10 }] : [])], ...(o.rest || {}) });
const metO = (n, r) => { const V = r.av([60, 80, 90]), K = r.av([.5, 1, 1.5]), k = r.hel(0, 2); if (k === 0) return { type: "valg", sp: "Grafen viser hvor fort et enzym arbeider ved ulik konsentrasjon av substrat, [S]. Hvorfor flater den ut?", fig: metF(V, K), svar: "Alle enzymene er opptatt", feil: ["Enzymet blir brukt opp", "Substratet er brukt opp", "Enzymet er denaturert"], hint: "Tenk på en butikk med tre kasser og stadig flere kunder.", losning: "Når alle de aktive setene er i bruk, hjelper det ikke med mer substrat. Enzymet er **mettet**." };
  if (k === 1) return { type: "valg", sp: "Den røde kurven viser samme enzym med en hemmer. Hva slags hemmer er det?", fig: metF(V, K, { hem: x => V * x / (K * 4 + x) }), valg: ["En som konkurrerer om det aktive setet", "En som fester seg et annet sted", "En som ødelegger enzymet for godt"], svar: "En som konkurrerer om det aktive setet", hint: "Hva skjer med forskjellen når det blir mye substrat?", losning: "De to kurvene nærmer seg hverandre når det blir mye substrat. Da vinner substratet kampen om plassen. Det er **konkurrerende** hemming." };
  return { type: "valg", sp: "Den røde kurven viser samme enzym med en hemmer. Hva slags hemmer er det?", fig: metF(V, K, { hem: x => V * .45 * x / (K + x) }), valg: ["En som konkurrerer om det aktive setet", "En som fester seg et annet sted", "En som gjør enzymet raskere"], svar: "En som fester seg et annet sted", hint: "Hjelper det med mer substrat?", losning: "Den røde kurven når aldri opp til den blå, uansett hvor mye substrat det er. Da er en del av enzymene satt ut av spill. Hemmingen er **allosterisk**." }; };
const talltO = (n, r) => { const E = r.av([[4e7, "Katalase", "hydrogenperoksid"], [6e5, "Karbonsyreanhydrase", "karbondioksid"], [1.4e4, "Acetylkolinesterase", "acetylkolin"], [15, "DNA-polymerase I", "nukleotider"]]), t = r.av([2, 5, 10, 30, 60]), x = E[0] * t; return reg(`Ett molekyl **${E[1].toLowerCase().replace("dna", "DNA").replace("polymerase i", "polymerase I")}** kan omdanne omtrent ${E[0] > 1e5 ? gs(E[0], 1) : tall(E[0])} molekyler ${E[2]} per sekund. Hvor mange blir det på ${t === 60 ? "ett minutt" : t + " sekunder"}?`, x, 2, "molekyler", [[`${E[0] > 1e5 ? gf(E[0], 1) : tall(E[0])} \\cdot ${t} = ${gf(x, 2)}`]], { hint: "Gang antallet per sekund med antall sekunder.", hel: x < 1e4, t: "Slike tall kalles omsetningstall. De forteller hvor effektivt enzymet er.", kt: "oms" }); };
lag({
  id: "kj2-enzymer", navn: "Enzymer", ikon: "🧫", om: "Kroppens katalysatorer: aktivt sete, temperatur, pH, metning og hemming.",
  forklar: () => [
    { t: "Hydrogenperoksid på et sår bruser kraftig. Det er enzymet **katalase** i blodet som spalter stoffet, millioner av molekyler i sekundet. Uten enzymer ville reaksjonene i kroppen gått så sakte at vi ikke kunne levd.", f: steg([[ktx("2 H2O2 -> 2 H2O + O2"), "med katalase går det på et øyeblikk"]]) },
    { t: "Et enzym er et stort **protein** med en lomme, det **aktive setet**. Der passer et bestemt stoff, **substratet**. Trykk på delene og følg det gjennom reaksjonen.", f: F.bilde("enzymkatalyse", { utforsk: true }) },
    { t: "Emil Fischer sammenlignet det i 1894 med en **nøkkel i en lås**. Nå vet vi at låsen er litt myk: enzymet former seg rundt substratet når det kommer inn (**indusert tilpasning**). Der strekkes og bøyes bindinger, og aktiveringsenergien blir lavere.", f: F.energiprofil({ dH: -60, Ea: 120, kat: 40, tallvis: false }) },
    { t: "Test et enzym selv. Finn temperaturen og pH-en der det arbeider raskest. Bytt så enzym. Hvorfor har pepsin og trypsin så ulik pH?", f: F.sim("enzymfart") },
    { t: "Når det blir varmere, støter molekylene oftere og hardere, og farten øker. Men blir det *for* varmt, brytes de svake bindingene som holder proteinet i form. Enzymet er **denaturert**. Det samme skjer med eggehvite i steikepanna, og det kan ikke gjøres om.", f: F.flyt(["Riktig form", "for varmt eller feil pH", "svake bindinger brytes", "det aktive setet er ødelagt"], { farger: ["gronn", "gul", "oransje", "rod"] }) },
    { t: "Får enzymet mer substrat, går det fortere, men bare til et punkt. Når alle setene er opptatt, er enzymet **mettet**. Tenk på en butikk der alle kassene er i bruk: lengre kø gir ikke flere kunder ut per minutt.", f: metF(80, 1) },
    { t: "Et enzym kan bremses. En **konkurrerende** hemmer ligner på substratet og tar plassen. En **allosterisk** hemmer fester seg et annet sted og endrer formen. Mange medisiner virker slik.", f: F.bilde("enzymhemming", { utforsk: true }) },
    { t: "Husk: enzymer er **proteiner** som senker aktiveringsenergien for **én bestemt** reaksjon. De har en temperatur og en pH der de virker best, og de mister formen når det blir for varmt." }
  ],
  B: R`enzym # et protein som katalyserer en bestemt reaksjon
substrat # stoffet et enzym virker på
aktivt sete # lommen i enzymet der reaksjonen skjer
indusert tilpasning # enzymet endrer form litt når substratet fester seg
denaturering # proteinet mister den romlige formen sin
kofaktor # ion eller molekyl enzymet trenger for å virke
konkurrerende hemmer # stoff som ligner på substratet og tar plassen i det aktive setet
allosterisk hemmer # stoff som fester seg utenfor det aktive setet og endrer formen
metning # tilstanden når alle de aktive setene er opptatt`,
  Q: R`1 # Hva slags stoff er de fleste enzymer? # proteiner # karbohydrater | fettstoffer | salter # Aminosyrekjeden er foldet slik at det dannes et aktivt sete. (Noen få enzymer er laget av RNA.) # De mister formen når de kokes.
1 # Hva kalles stoffet et enzym virker på? # substrat # produkt | hemmer | kofaktor # Substratet passer inn i det aktive setet. # b:enzymkatalyse
1 # Hva ender ofte navnet på et enzym på? # -ase # -ose | -ol | -syre # Laktase spalter laktose, og lipase spalter fett (lipider). # Tenk på laktase.
1 # Hvor i enzymet skjer reaksjonen? # i det aktive setet # over hele overflaten | i midten av aminosyrekjeden | i en ende av proteinet # Resten av enzymet holder formen på plass. # Lommen har et eget navn.
2 # Hvorfor virker et enzym på bare én eller noen få reaksjoner? # Bare noen stoffer passer i det aktive setet # Enzymet finnes bare ett sted i kroppen | Enzymet er brukt opp etter én reaksjon | Alle andre stoffer er for tunge # Formen og ladningene i setet må passe til substratet. # Tenk på nøkkel og lås.
2 # Pepsin virker i magesekken. Hvilken pH virker det best ved? # omtrent 2 # omtrent 7 | omtrent 9 | omtrent 12 # Magesyren er saltsyre. Når maten kommer til tynntarmen, blir pepsin inaktivt. # Hvordan er det i magesekken?
2 # Hvorfor er det farlig med svært høy feber? # Enzymer begynner å miste formen # Blodet begynner å koke | Alle enzymer stopper ved 38 °C | Kroppen slutter å lage proteiner # Over omtrent 41–42 °C blir viktige proteiner ustabile. # Hva skjer med proteiner når det blir varmt?
2 # Hva skjer med et enzym når det fryses og tines forsiktig? # Det virker som regel igjen # Det er alltid ødelagt for godt | Det blir til et karbohydrat | Det arbeider raskere enn før # Kulde bremser, men bryter ikke formen slik varme gjør. Derfor gjæres deig igjen når den er tint. # Er kulde det samme som denaturering?
3 # En pasient er forgiftet av metanol og får etanol på sykehus. Hvorfor kan det hjelpe? # Etanol tar plassen i det samme enzymet # Etanol gjør metanol om til vann | Etanol ødelegger enzymet for godt | Etanol gjør at metanol fordamper # Enzymet gjør metanol om til giftige stoffer. Etanol konkurrerer om det aktive setet, så metanol rekker å bli skilt ut. # Hva har de to alkoholene felles?
3 # Hvorfor hjelper det ikke å tilsette mer substrat når enzymet er mettet? # Alle de aktive setene er i bruk # Substratet blir ødelagt når det er mye av det | Enzymet er blitt brukt opp av substratet | Løsningen er blitt for sur # Da er det enzymet som er flaskehalsen. Mer enzym ville gitt høyere fart. # Hva er flaskehalsen?
3 # Mange enzymer trenger ~Zn^2+~, ~Mg^2+~ eller et vitamin for å virke. Hva kaller vi disse? # kofaktorer # substrater | produkter | hemmere # Derfor trenger vi mineraler og vitaminer i maten, men bare i små mengder. # Ordet betyr «medhjelper».
3 # Hvorfor bløtlegger vi frukt i sitronsaft for at den ikke skal bli brun? # Lav pH hemmer enzymet som gir fargen # Sitronsaft løser opp enzymet | Syren er en katalysator for bruning | Saften varmer opp frukten # Enzymet polyfenoloksidase virker dårlig når det er surt. # Hva påvirker enzymer foruten temperatur?
4 # Vaskemiddel med enzymer virker godt på 40 °C, men dårlig på 90 °C. Hvorfor? # Enzymene denatureres på 90 °C # Skitten løses ikke i varmt vann | Enzymene fordamper fra vannet | Såpen blir sur på 90 °C # Enzymene deler opp fett, stivelse og proteiner i flekker. Lavere temperatur sparer dessuten strøm. # Hva er enzymer laget av?
4 # Laktosefri melk smaker søtere enn vanlig melk. Hvorfor? # Laktose er spaltet til glukose og galaktose # Det er tilsatt vanlig sukker i melken | Laktosen er fjernet, så fettet smaker mer | Enzymet laktase smaker søtt # Laktase er tilsatt på meieriet. Glukose og galaktose smaker til sammen søtere enn laktose. # Hva blir et disakkarid til når det spaltes?
4 # En hemmer binder seg til et annet sted enn det aktive setet. Hjelper det å tilsette mer substrat? # Nei, formen på enzymet er endret uansett # Ja, for substratet skyver hemmeren ut av det aktive setet | Ja, for hemmeren blir fortynnet av alt substratet | Nei, for substratet er for stort til å komme inn # De enzymene som har bundet hemmeren, er satt ut av spill. Slik styrer cellen ofte sine egne enzymer. # Konkurrerer de om samme plass?
4 # Aspirin fester en gruppe permanent i det aktive setet til et enzym. Hva betyr det for virkningen? # Den varer til cellen har laget nytt enzym # Den varer bare noen sekunder | Den blir opphevet av mer substrat | Den gjør enzymet raskere enn før # Hemmingen er irreversibel. Derfor virker én tablett på blodplatene i flere dager. # Kan enzymet bli kvitt gruppen?
5 # En elev måler farten til katalase ved 5, 20, 37 og 60 °C, men heller enzymet rett fra kjøleskapet i alle glassene. Hva er problemet? # Enzymet har ikke fått riktig temperatur # Enzymet er denaturert av kulden | Forsøket mangler en indikator | Fire temperaturer er for mange # Enzymløsningen og substratet må stå i vannbadet først, hver for seg, ellers måles farten ved en annen temperatur enn den på etiketten. # Hvilken variabel er ikke under kontroll?
5 # Du vil vise at et enzym er denaturert og ikke bare kaldt. Hva gjør du? # kjøler eller varmer tilbake til 37 °C og måler på nytt # måler pH i løsningen før og etter | tilsetter mer substrat ved samme temperatur | veier enzymet før og etter forsøket # Kommer farten tilbake, var enzymet bare tregt. Gjør den ikke det, er formen ødelagt. # Hva er forskjellen på tregt og ødelagt?
5 # Forskere bruker enzymer fra bakterier i varme kilder til å kopiere DNA i PCR. Hvorfor akkurat dem? # De tåler temperaturer over 90 °C # De arbeider uten substrat | De er mye mindre enn andre enzymer | De virker bare på DNA fra bakterier # DNA-trådene må skilles med varme i hver runde. Et vanlig enzym ville blitt ødelagt. # Hva må til for å skille DNA-trådene?`,
  T: [{ sp: "Hva gjør enzymet?", kurver: ["Spalter stivelse", "Spalter protein", "Spalter fett", "Noe annet"], enkel: true, til: 3, hint: "Navnet ligner ofte på stoffet det virker på.", ting: R`0 # Amylase i spytt # Derfor smaker brød søtt når du tygger lenge # 1
0 # Amylase fra bukspyttkjertelen # Den fortsetter arbeidet i tynntarmen # 1
1 # Pepsin i magesekken # Det trives i sur løsning # 1
1 # Trypsin i tynntarmen # Det trives ved pH rundt 8 # 1
1 # Papain fra papaya # Det brukes til å gjøre kjøtt mørt # 2
2 # Lipase i tynntarmen # Lipid er et annet ord for fettstoff # 1
2 # Lipase i vaskemiddel # Det tar fettflekker # 1
3 # Katalase i leveren # Det spalter hydrogenperoksid # 1
3 # Laktase i tynntarmen # Det spalter melkesukker # 1
3 # DNA-polymerase # Det bygger nye DNA-tråder # 2
3 # Cellulase i sopp # Det spalter cellulose # 2` }],
  K: R`1 # Sett trinnene i en enzymreaksjon i rekkefølge. # substratet møter enzymet | substratet fester seg i det aktive setet | bindinger brytes og dannes | produktene går ut | enzymet er klart for et nytt substrat # Start med at de møtes.
3 # Hva skjer når et enzym varmes langt over optimum? # molekylene vibrerer kraftigere | hydrogenbindinger i proteinet brytes | enzymet mister formen | substratet passer ikke lenger | reaksjonen stopper nesten helt # Fra bevegelse til form til virkning.`,
  S: R`1 # Et enzym brukes ikke opp i reaksjonen # Et enzym blir en del av produktet
1 # Enzymer senker aktiveringsenergien # Enzymer øker aktiveringsenergien
2 # Høy temperatur kan ødelegge et enzym # Lav temperatur ødelegger alltid et enzym
3 # Et mettet enzym arbeider med full fart # Et mettet enzym har sluttet å virke
3 # Mye substrat kan motvirke en konkurrerende hemmer # Mye substrat kan motvirke en allosterisk hemmer
4 # Enzymer endrer ikke likevekten # Enzymer flytter likevekten mot produktene
5 # Formen på et enzym holdes oppe av mange svake bindinger # Formen på et enzym holdes oppe bare av kovalente bindinger`,
  P: [["enzymkatalyse", "substrat aktiv enzym kompleks produkt"], ["enzymhemming", "vanlig konk allo endret"]], vP: 1.8, vekt: 5.5,
  E: [[1, 5, 2.2, simEO], [3, 5, 2, metO], [2, 4, 1, talltO]]
});

/* ============================== ISOMERI ============================== */
// Cis og trans: to grupper på samme eller motsatt side av en dobbeltbinding
FIG.cistrans = (navn = true, bare, g = ["R", "R"]) => { const en = (x, tr) => { const p = [[x - 34, 86], [x + 34, 86]], li = (a, b, f = "ink") => F.linje(a[0], a[1], b[0], b[1], { b: 3, f }), gr = (a, b, t, f) => `<circle cx="${a}" cy="${b}" r="17" fill="${fv(f)}" fill-opacity=".22" stroke="${fv(f)}" stroke-width="2.4"/>` + F.tx(a, b + 5, t, { s: 15 }), h = (a, b) => F.tx(a, b + 5, "H", { s: 16 }), op = [x - 72, 46], op2 = [x + 72, 46], ne = [x - 72, 126], ne2 = [x + 72, 126]; return li([x - 24, 82], [x + 24, 82]) + li([x - 24, 90], [x + 24, 90]) + F.tx(p[0][0], 92, "C", { s: 18 }) + F.tx(p[1][0], 92, "C", { s: 18 }) + [[p[0], op], [p[1], op2], [p[0], ne], [p[1], ne2]].map(([a, b]) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; return li([a[0] + ux * 13, a[1] + uy * 13], [b[0] - ux * 18, b[1] - uy * 18]); }).join("") + gr(...op, g[0], "bla") + (tr ? h(...op2) + gr(...ne2, g[1], "rod") + h(...ne) : gr(...op2, g[1], "rod") + h(...ne) + h(...ne2)) + (navn ? F.tx(x, 168, tr ? "trans: motsatt side" : "cis: samme side", { s: 15, f: "lilla" }) : ""); }; return bare === undefined ? F.svg(372, navn ? 178 : 150, en(93, 0) + en(279, 1), { alt: "Cis- og trans-isomer", maks: 480 }) : F.svg(186, 150, en(93, bare), { alt: "Et alken med to ulike grupper", maks: 260 }); };
// To speilbilder av et karbonatom med fire ulike grupper
const tetra = (x, y, G, s = 1) => { const L = [[0, -58], [s * -52, 26], [s * 14, 56], [s * 56, 14]], F4 = ["bla", "rod", "gronn", "gul"]; return `<path d="M${x} ${y}L${x + L[2][0] - 7} ${y + L[2][1]}L${x + L[2][0] + 7} ${y + L[2][1]}Z" fill="${FARGE.ink || "var(--ink)"}"/>` + F.linje(x, y, x + L[0][0], y + L[0][1], { b: 3 }) + F.linje(x, y, x + L[1][0], y + L[1][1], { b: 3 }) + F.linje(x, y, x + L[3][0], y + L[3][1], { b: 3, stiplet: true }) + `<circle cx="${x}" cy="${y}" r="13" fill="#4a4f66" stroke="#1d1a2f" stroke-width="1.5"/>` + F.tx(x, y + 5, "C", { s: 14, f: "#ffffff" }) + G.map((g, i) => `<circle cx="${x + L[i][0]}" cy="${y + L[i][1]}" r="${g.length > 2 ? 21 : 16}" fill="${["#8fb8ff", "#ff9a8c", "#9be08a", "#ffd76a"][i]}" stroke="#1d1a2f" stroke-width="1.6"/>` + F.tx(x + L[i][0], y + L[i][1] + 5, g, { s: g.length > 3 ? 11 : 13, f: "#1d1a2f" })).join(""); };
FIG.speil = (G = ["COOH", "CH₃", "OH", "H"]) => F.svg(366, 190, tetra(94, 92, G) + F.linje(183, 12, 183, 168, { b: 2.4, f: "lilla", stiplet: true }) + F.tx(183, 184, "speil", { s: 14, f: "lilla" }) + A.inn(tetra(272, 92, G, -1), .6), { alt: "Et molekyl og speilbildet av det", maks: 470 });
FIG.hender = () => F.svg(300, 120, `<text x="86" y="92" font-size="78" text-anchor="middle">🤚</text><g transform="translate(300 0) scale(-1 1)"><text x="86" y="92" font-size="78" text-anchor="middle">🤚</text></g>` + F.linje(150, 8, 150, 112, { b: 2.4, f: "lilla", stiplet: true }), { alt: "To hender som er speilbilder", maks: 360 });
const isoParO = (n, r) => { const PAR = [["butan", "metylpropan"], ["propan-1-ol", "propan-2-ol"], ["etanol", "metoksymetan"], ["glukose", "fruktose"], ["metyletanoat", "propansyre"], ["etyletanoat", "butansyre"], ["oljesyre", "elaidinsyre"]].slice(0, n < 3 ? 5 : 7), IKKE = [["etanol", "metanol"], ["propanon", "propan-2-ol"], ["butan", "pentan"], ["etansyre", "metyletanoat"], ["eten", "etan"], ["benzen", "sykloheksan"], ["etylamin", "etanamid"], ["glysin", "alanin"], ["propen", "propan"]], er = r.sjanse(.5), [a, b] = r.bland(r.av(er ? PAR : IKKE)), fo = x => F.mol(x).formel; if (er && fo(a) !== fo(b)) return isoParO(n, r); return { type: "valg", sp: `Er ${a} og ${b} isomerer?`, fig: molRad(a, b), valg: ["Ja", "Nei"], svar: er ? "Ja" : "Nei", hint: "Tell karbon, hydrogen og oksygen i hvert av dem.", losning: er ? `Begge har formelen **${kjem(fo(a))}**, men molekylene er bygd opp ulikt.` : `${stor(a)} er ${kjem(fo(a))}, og ${b} er ${kjem(fo(b))}. Isomerer må ha **samme** molekylformel.` }; };
const antIsoO = (n, r) => { const [f, a, l] = r.av([["C4H10", 2, "butan og metylpropan"], ["C5H12", 3, "pentan, metylbutan og dimetylpropan"], ["C3H8", 1, "bare propan"], ["C3H7Br", 2, "1-brompropan og 2-brompropan"], ["C3H8O", 3, "propan-1-ol, propan-2-ol og metoksyetan"], ["C2H6O", 2, "etanol og metoksymetan"], ["C2H4Cl2", 2, "1,1-dikloretan og 1,2-dikloretan"], ["C4H9Cl", 4, "1-klorbutan, 2-klorbutan, 1-klor-2-metylpropan og 2-klor-2-metylpropan"], ["C6H14", 5, "heksan, 2-metylpentan, 3-metylpentan, 2,2-dimetylbutan og 2,3-dimetylbutan"]].slice(0, n < 4 ? 7 : 9)); return { type: "tall", sp: `Hvor mange **strukturisomerer** finnes det med molekylformelen {lilla:${kjem(f)}}?`, svar: a, tol: 0, hint: "Tegn karbonkjeden først, uten og med forgreninger. Flytt så på gruppene. Pass på at to tegninger ikke er det samme molekylet snudd.", losning: `Det finnes **${a}**: ${l}.` }; };
const ctO = (n, r) => { const [g1, g2] = r.av([["CH₃", "CH₃"], ["Cl", "Cl"], ["Br", "Br"], ["CH₃", "Cl"], ["Cl", "Br"], ["F", "F"]]), tr = r.hel(0, 1); return { type: "valg", sp: "Hvilken isomer er dette?", fig: FIG.cistrans(false, tr, [g1, g2]), valg: ["cis", "trans", "ingen av delene"], svar: tr ? "trans" : "cis", hint: "Trekk en strek langs dobbeltbindingen. Er de to fargede gruppene på samme side?", losning: { t: tr ? "Gruppene er på **motsatt** side av dobbeltbindingen: trans." : "Gruppene er på **samme** side av dobbeltbindingen: cis.", f: FIG.cistrans() } }; };
const KIR = rader(R`CH3-CHOH-COOH # melkesyre # 1 # H, OH, ~CH3~ og COOH
CH3-CHNH2-COOH # alanin # 1 # H, ~NH2~, ~CH3~ og COOH
CH3-CHBr-CH2-CH3 # 2-brombutan # 1 # H, Br, ~CH3~ og ~C2H5~
CH3-CHOH-CH2-CH3 # butan-2-ol # 1 # H, OH, ~CH3~ og ~C2H5~
CHFClBr # bromklorfluormetan # 1 # H, F, Cl og Br
CH2NH2-COOH # glysin # 0 # to like H-atomer
CH3-CHOH-CH3 # propan-2-ol # 0 # to like ~CH3~-grupper
CH3-CH2-COOH # propansyre # 0 # to like H-atomer på karbonet i midten
CH3-CH2-OH # etanol # 0 # to eller tre like H-atomer på hvert karbon
CH3-CHBr-CH3 # 2-brompropan # 0 # to like ~CH3~-grupper
CH2Cl2 # diklormetan # 0 # to like H og to like Cl`);
const kirO = (n, r) => { const [f, navn, k, hv] = r.av(KIR); return { type: "valg", sp: `Finnes **${navn}** i to former som er speilbilder av hverandre?\n\n{lilla:${kjem(f).replace(/-/g, "–")}}`, valg: ["Ja", "Nei"], svar: +k ? "Ja" : "Nei", hint: "Let etter et karbonatom som er bundet til fire ulike grupper.", losning: +k ? { t: `Ett karbonatom er bundet til fire ulike grupper: ${hv}. Det er et **kiralt senter**.`, f: n > 2 && navn === "melkesyre" ? FIG.speil() : navn === "alanin" ? FIG.speil(["COOH", "CH₃", "NH₂", "H"]) : undefined } : `Ingen karbonatomer har fire ulike grupper. Her er det ${hv}.` }; };
lag({
  id: "kj2-isomeri", navn: "Isomeri", ikon: "🪞", om: "Samme atomer, ulikt molekyl: strukturisomerer, cis og trans, og speilbilder.",
  forklar: () => [
    { t: `Etanol er alkoholen i øl. Metoksymetan er en gass som brukes i spraybokser. Begge har formelen ${kjem("C2H6O")}. Samme atomer, men satt sammen ulikt, gir helt ulike stoffer. Slike par kalles **isomerer**.`, f: molRad("etanol", "metoksymetan") },
    { t: "**Strukturisomerer** har atomene bundet sammen i ulik rekkefølge. Det kan være kjeden som er forgrenet, gruppen som sitter et annet sted, eller en helt annen funksjonell gruppe.", f: molRad("propan-1-ol", "propan-2-ol") },
    { t: "Forgrening betyr noe for egenskapene. Butan koker ved −1 °C og metylpropan ved −12 °C. Det forgrenede molekylet er mer rundt, så det blir mindre kontaktflate og svakere krefter mellom molekylene.", f: molRad("butan", "metylpropan") },
    { t: "Rundt en enkeltbinding kan delene snurre fritt. Rundt en **dobbeltbinding** er det låst. Da betyr det noe om to grupper er på samme side (**cis**) eller motsatt side (**trans**). Hvert av de to karbonatomene må ha to *ulike* grupper.", f: FIG.cistrans() },
    { t: "Dette merkes i maten. Naturlige umettede fettsyrer er oftest **cis** og har en knekk, så de pakker seg dårlig. Derfor er olivenolje flytende. **Transfett** er rette, ligner på mettet fett og er uheldig for hjertet.", f: F.tabell([["Fettsyre", "Form", "Smelter ved"], ["oljesyre (cis)", "knekk", "13 °C"], ["elaidinsyre (trans)", "rett", "45 °C"], ["stearinsyre (mettet)", "rett", "69 °C"]]) },
    { t: "Se på hendene dine. De er like, men du kan ikke legge dem oppå hverandre med samme side opp. Slik er det med noen molekyler også. De kalles **speilbildeisomerer**.", f: FIG.hender() },
    { t: "Det skjer når et karbonatom er bundet til **fire ulike grupper**. Karbonatomet er et **kiralt senter**. Her er melkesyre. Snur du speilbildet, passer aldri alle fire gruppene samtidig.", f: FIG.speil() },
    { t: "Speilbildene har samme smeltepunkt og løselighet, men kroppen merker forskjell, for enzymer og reseptorer er selv «hender». Den ene formen av ibuprofen virker smertestillende, den andre nesten ikke. Karvon lukter karve i den ene formen og grønnmynte i den andre.", f: F.tabell([["Stoff", "Ene formen", "Andre formen"], ["ibuprofen", "smertestillende", "nesten uten virkning"], ["karvon", "lukter karve", "lukter grønnmynte"]]) },
    { t: "Husk: **samme molekylformel, ulik oppbygning**. Struktur: ulik rekkefølge. Cis/trans: dobbeltbinding og to ulike grupper på hvert karbon. Speilbilder: fire ulike grupper på ett karbon." }
  ],
  B: R`isomerer # ulike stoffer med samme molekylformel
strukturisomerer # stoffer med samme formel der atomene er bundet i ulik rekkefølge
cis # to grupper på samme side av en dobbeltbinding
trans # to grupper på motsatt side av en dobbeltbinding
kiralt senter # et karbonatom som er bundet til fire ulike grupper
speilbildeisomerer # to molekyler som er speilbilder og ikke kan legges oppå hverandre
racemat # blanding med like mye av de to speilbildene
stereoisomerer # stoffer med samme bindinger, men ulik plassering i rommet`,
  Q: R`1 # Hva har to isomerer felles? # molekylformelen # kokepunktet | strukturformelen | den funksjonelle gruppen # De har like mange atomer av hvert slag, men oppbygningen er ulik. # «Iso» betyr lik. Hva er likt?
1 # Hva må et molekyl ha for å ha cis- og trans-form? # en dobbeltbinding # en OH-gruppe | bare enkeltbindinger | et oksygenatom # Rundt en dobbeltbinding kan ikke delene snurre fritt. # Hvilken binding låser molekylet?
1 # Hva betyr cis? # på samme side # på motsatt side | i midten | i en ring # Trans betyr på den andre siden, slik som i ordet transport. # Tenk på de to gruppene.
1 # Hvor mange ulike grupper må et kiralt karbonatom ha? # fire # to | tre | seks # Er to av gruppene like, er molekylet likt speilbildet sitt. # Karbon lager fire bindinger.
2 # Hvilket stoff er isomer med butan, ~C4H10~? # metylpropan # butan-1-ol | propan | but-1-en # Metylpropan er også ~C4H10~, men kjeden er forgrenet. # Tell karbon og hydrogen.
2 # Hvorfor har ikke eten cis- og trans-form? # Karbonatomene har to like H-atomer hver # Eten har ikke en dobbeltbinding | Eten er en gass | Eten har bare ett karbonatom # Når de to gruppene på samme karbon er like, gir det samme molekyl uansett. # Hva sitter på hvert karbon?
2 # Hvorfor er olivenolje flytende, mens smør er fast i romtemperatur? # Knekken i cis-fettsyrer gir dårlig pakking # Olivenolje inneholder vann | Olivenolje har lengre fettsyrer | Smør har flere dobbeltbindinger # Molekyler som ikke ligger tett, holder dårlig sammen. Da smelter fettet ved lavere temperatur. # Hvilken form har fettsyrene?
2 # Hva er forskjellen på propan-1-ol og propan-2-ol? # hvor OH-gruppen sitter # antall karbonatomer | antall OH-grupper | hvor mange bindinger karbon har # Tallet forteller hvilket karbon gruppen er festet til. # Hva betyr tallene i navnet?
3 # Hva er spesielt med alle de vanlige aminosyrene i proteiner, unntatt glysin? # De har et kiralt senter # De har en dobbeltbinding mellom to karbon | De har ingen OH-gruppe i strukturen | De har samme molekylformel # Kroppen bruker bare den ene formen, L. I glysin er sidegruppen bare H, så det er to like atomer. # Hvilke fire grupper sitter på det midterste karbonet?
3 # Hvorfor kan et enzym skille mellom to speilbilder? # Det aktive setet er selv kiralt # Enzymet måler kokepunktet til stoffene | Speilbildene har ulik molar masse | Enzymet ser bare på molekylformelen # En høyrehånd passer bare i en høyrehanske. Enzymer er bygd av L-aminosyrer. # Tenk på en hanske.
3 # But-2-en finnes som cis og trans. Hva med but-1-en? # Nei, ett av karbonatomene har to H # Ja, alle alkener har to slike former | Ja, for kjeden har fire karbonatomer | Nei, but-1-en har ingen dobbeltbinding # ~CH2=CH-CH2-CH3~ har to like H på det første karbonet. # Se på hvert karbon i dobbeltbindingen.
3 # En reaksjon på laboratoriet gir like mye av de to speilbildene. Hva kalles blandingen? # et racemat # en legering | en emulsjon | en buffer # Uten noe kiralt i reaksjonen er sjansen like stor for begge. Legemiddelfirmaer bruker mye arbeid på å skille dem. # Sjansen er 50/50.
4 # ~C5H12~ har tre isomerer. Hvilken koker ved lavest temperatur? # den mest forgrenede # den rette kjeden | den med lengst kjede | alle koker likt # Dimetylpropan er nesten kuleformet og koker ved 10 °C. Pentan koker ved 36 °C. # Hvem har minst kontaktflate?
4 # Hvordan kan du skille butan-1-ol fra butan-2-ol kjemisk? # oksidere dem forsiktig og se på produktene # tilsette bromvann og se etter fargeskifte | måle molar masse | brenne dem og veie vannet # Den primære alkoholen gir et aldehyd, den sekundære gir et keton. # Hva blir primære og sekundære alkoholer til?
4 # To stoffer har samme formel, ~C3H6O2~. Det ene lukter surt og reagerer med natron, det andre lukter fruktig. Hva er de? # propansyre og metyletanoat # to karboksylsyrer | propan-1-ol og propan-2-ol | cis- og trans-propensyre # Karboksylsyrer og estere med like mange karbonatomer er isomerer. # Hvilke to stoffgrupper har to oksygenatomer?
4 # Et legemiddel ble først solgt som racemat og senere som ett rent speilbilde. Hva kan være fordelen? # Dosen kan bli mindre # Medisinen får høyere kokepunkt | Molar masse blir halvert | Medisinen slipper å løses i kroppen # Halvparten av racematet var kanskje virkningsløst eller ga bivirkninger. # Hvor mye av racematet virker?
5 # En løsning av melkesyre dreier planpolarisert lys, en annen løsning gjør det ikke. Begge inneholder melkesyre. Hva er forklaringen? # Den andre er et racemat # Den andre er for varm | Den andre er en strukturisomer | Den første er mer basisk # De to speilbildene dreier lyset like mye hver sin vei. Med like mye av begge blir summen null. # Hva skjer når to like virkninger går hver sin vei?
5 # Delvis hydrogenering av planteolje ga transfett. Hvorfor? # Dobbeltbindinger kan åpnes og lukkes på nytt # Hydrogen bryter karbonkjeden i to | Hydrogen er kiralt | Varmen gjør fettsyren til et salt # Hydrogen fester seg til metallet og karbonet, men kan slippe igjen. Når dobbeltbindingen dannes på nytt, blir den ofte trans, som er mest stabil. # Er reaksjonen på katalysatoren reversibel?
5 # Et stoff ~C4H8~ avfarger bromvann og finnes ikke i cis- og trans-form. Det har en uforgrenet kjede. Hvilket stoff er det? # but-1-en # but-2-en | syklobutan | metylpropen # Bromvann viser dobbeltbindingen. But-2-en har cis og trans, og metylpropen er forgrenet. # Bruk utelukkelse.`,
  T: [{ sp: "Hva slags isomerer er paret?", kurver: ["Strukturisomerer", "Cis/trans", "Speilbilder", "Ikke isomerer"], enkel: true, fra: 2, hint: "Sjekk formelen først. Er den lik, se på rekkefølgen av atomene.", ting: R`0 # butan og metylpropan # Ulik karbonkjede # 1
0 # propan-1-ol og propan-2-ol # Gruppen sitter ulikt # 1
0 # etanol og metoksymetan # Ulik funksjonell gruppe # 1
0 # glukose og fruktose # Den ene er et aldehyd, den andre et keton # 2
0 # propanal og propanon # Aldehyd og keton med formelen ~C3H6O~ # 2
1 # oljesyre og elaidinsyre # Samme bindinger, men ulik side av dobbeltbindingen # 1
1 # cis-but-2-en og trans-but-2-en # Metylgruppene er på samme eller motsatt side # 1
1 # maleinsyre og fumarsyre # COOH-gruppene er på samme eller motsatt side # 2
2 # L-alanin og D-alanin # Fire ulike grupper på ett karbon # 1
2 # de to formene av karvon # De lukter ulikt # 1
2 # L-melkesyre og D-melkesyre # Bakterier og muskler lager ulike former # 1
3 # etanol og etansyre # ~C2H6O~ og ~C2H4O2~ # 1
3 # pentan og butan # Ulikt antall karbon # 1
3 # propan og propen # Propen har to H færre # 2` }],
  S: R`1 # Isomerer har samme molekylformel # Isomerer har samme strukturformel
1 # Cis betyr på samme side # Cis betyr på motsatt side
2 # Rundt en enkeltbinding kan delene snurre fritt # Rundt en dobbeltbinding kan delene snurre fritt
2 # Forgrenede alkaner koker ved lavere temperatur # Forgrenede alkaner koker ved høyere temperatur
3 # Et kiralt karbon har fire ulike grupper # Et kiralt karbon har en dobbeltbinding
4 # Speilbilder har samme smeltepunkt # Speilbilder har alltid ulikt smeltepunkt
5 # Et racemat dreier ikke planpolarisert lys # Et racemat dreier lyset dobbelt så mye`,
  vekt: 5, E: [[1, 5, 2.4, isoParO], [2, 5, 2, antIsoO], [1, 4, 2, ctO], [2, 5, 2, kirO]]
});

/* ============================== ORGANISKE REAKSJONSTYPER ============================== */
// reaktanter -> produkter # type # hvorfor # grad
const RTY = ["Addisjon", "Substitusjon", "Eliminasjon", "Kondensasjon", "Hydrolyse", "Oksidasjon", "Reduksjon"];
const ORG = rader(R`CH2=CH2 + Br2 -> CH2BrCH2Br # 0 # Dobbeltbindingen åpnes, og to atomer legges til. # 1
CH2=CH2 + H2O -> CH3CH2OH # 0 # Vann legges til dobbeltbindingen. # 1
CH2=CH2 + H2 -> CH3CH3 # 0 # Hydrogen legges til dobbeltbindingen. Det kalles også hydrogenering. # 1
CH3CH=CH2 + HBr -> CH3CHBrCH3 # 0 # H og Br legges til dobbeltbindingen. # 2
CH2=CH2 + HCl -> CH3CH2Cl # 0 # H og Cl legges til dobbeltbindingen. # 1
C6H10 + Br2 -> C6H10Br2 # 0 # Sykloheksen avfarger bromvann. # 2
CH4 + Cl2 -> CH3Cl + HCl # 1 # Ett H-atom er byttet ut med Cl. # 1
CH3CH2Br + OH^- -> CH3CH2OH + Br^- # 1 # OH tar plassen til Br. # 1
CH3Br + CN^- -> CH3CN + Br^- # 1 # CN tar plassen til Br. Kjeden blir ett karbon lengre. # 2
C6H6 + Br2 -> C6H5Br + HBr # 1 # Ett H-atom på ringen er byttet ut med Br. # 2
CH3CH2Cl + NH3 -> CH3CH2NH2 + HCl # 1 # NH₂ tar plassen til Cl. # 2
CH3CH2OH + HBr -> CH3CH2Br + H2O # 1 # Br tar plassen til OH. # 3
CH3CH2OH -> CH2=CH2 + H2O # 2 # Vann spaltes av, og det dannes en dobbeltbinding. # 1
CH3CH2Br + OH^- -> CH2=CH2 + Br^- + H2O # 2 # HBr spaltes av, og det dannes en dobbeltbinding. # 2
CH3CHOHCH3 -> CH3CH=CH2 + H2O # 2 # Vann spaltes av, og det dannes en dobbeltbinding. # 1
C6H11OH -> C6H10 + H2O # 2 # Sykloheksanol blir til sykloheksen. # 2
CH3COOH + CH3OH -> CH3COOCH3 + H2O # 3 # To molekyler bindes sammen, og vann spaltes av. Det dannes en ester. # 1
CH3COOH + CH3NH2 -> CH3CONHCH3 + H2O # 3 # To molekyler bindes sammen til et amid, og vann spaltes av. # 2
2 CH3CH2OH -> CH3CH2OCH2CH3 + H2O # 3 # To alkoholer blir til en eter og vann. # 2
2 C6H12O6 -> C12H22O11 + H2O # 3 # To monosakkarider bindes sammen til et disakkarid. # 1
2 NH2CH2COOH -> NH2CH2CONHCH2COOH + H2O # 3 # To aminosyrer danner en peptidbinding. # 2
CH3COOCH3 + H2O -> CH3COOH + CH3OH # 4 # Vann spalter esteren. # 1
C12H22O11 + H2O -> 2 C6H12O6 # 4 # Vann spalter sukkeret i to. # 1
CH3COOCH2CH3 + OH^- -> CH3COO^- + CH3CH2OH # 4 # Esteren spaltes i basisk løsning. Med fett kalles det forsåping. # 3
CH3CONH2 + H2O -> CH3COOH + NH3 # 4 # Vann spalter amidet. # 2
2 CH3CH2OH + O2 -> 2 CH3CHO + 2 H2O # 5 # Alkoholen mister hydrogen og blir til et aldehyd. # 1
2 CH3CHO + O2 -> 2 CH3COOH # 5 # Aldehydet får et oksygenatom til og blir en karboksylsyre. # 1
2 CH3CHOHCH3 + O2 -> 2 CH3COCH3 + 2 H2O # 5 # En sekundær alkohol blir til et keton. # 2
CH3CHO + H2 -> CH3CH2OH # 6 # Aldehydet får hydrogen og blir til en alkohol. # 2
CH3COCH3 + H2 -> CH3CHOHCH3 # 6 # Ketonet blir til en sekundær alkohol. # 2`).map(([l, t, h, g]) => ({ l: kjem(l), t: +t, h, g: +g }));
const typeO = (n, r) => { const x = r.av(ORG.filter(y => y.g <= (n < 2 ? 1 : n < 4 ? 2 : 3))), nær = [[2, 1], [2, 0], [0, 4], [4, 1], [3, 1], [6, 1], [5, 0]][x.t], uklart = { 0: [6], 1: [3, 4], 3: [1], 4: [1], 6: [0] }[x.t] || [], f = [...new Set([...nær, ...r.bland([0, 1, 2, 3, 4, 5, 6])])].filter(y => y !== x.t && !uklart.includes(y)).slice(0, 3); return { type: "valg", sp: `Hva slags reaksjon er dette?\n\n{lilla:${x.l}}`, svar: RTY[x.t], feil: f.map(y => RTY[y]), hint: "Blir to molekyler til ett? Byttes noe ut? Dannes det en dobbeltbinding? Er vann med?", losning: `${x.h} Det er **${RTY[x.t].toLowerCase()}**.` }; };
const typeVelgO = (n, r) => { const t = r.hel(0, 5), a = r.trekk(ORG.filter(x => x.t === t && x.g < 3), 2), b = r.trekk(ORG.filter(x => x.t !== t && x.g < 3 && !({ 0: [6], 1: [3, 4], 3: [1, 2], 4: [1] }[t] || []).includes(x.t)), 3); return { type: "flervalg", sp: `Velg alle reaksjonene som er **${RTY[t].toLowerCase()}**.`, riktige: a.map(x => x.l), feil: b.map(x => x.l), hint: { 0: "To stoffer blir til ett, og en dobbeltbinding forsvinner.", 1: "Noe byttes ut med noe annet.", 2: "Ett stoff blir til to, og det dannes en dobbeltbinding.", 3: "To molekyler bindes sammen, og et lite molekyl spaltes av.", 4: "Vann eller hydroksid spalter et molekyl i to.", 5: "Molekylet får oksygen eller mister hydrogen." }[t], losning: [...a, b[0]].map(x => `${x.l}: ${x.h}`).join("\n") }; };
const PROD = rader(R`etanol # oksideres forsiktig # etanal # etansyre|etan|eten # En primær alkohol gir først et aldehyd.
propan-2-ol # oksideres # propanon # propansyre|propanal|propan # En sekundær alkohol gir et keton.
etanal # oksideres # etansyre # etanol|eten|metansyre # Et aldehyd gir en karboksylsyre.
eten # reagerer med vann (syre som katalysator) # etanol # etan|etanal|etansyre # Vann adderes til dobbeltbindingen.
eten # reagerer med brom # 1,2-dibrometan # brometan|etan|etanol # Brom adderes til begge karbonatomene.
etansyre og etanol # varmes med syre # etyletanoat # metyletanoat|dietyleter|etanamid # Karboksylsyre og alkohol gir en ester og vann.
etansyre og metanol # varmes med syre # metyletanoat # etyletanoat|propanon|etanal # Navnet på esteren begynner med alkoholen.
etyletanoat # hydrolyseres # etansyre og etanol # etanal og metanol|eten og vann|bare etansyre # Hydrolyse er det motsatte av forestring.
propanon # reduseres med hydrogen # propan-2-ol # propan-1-ol|propansyre|propen # Et keton gir en sekundær alkohol.
propen # reagerer med hydrogen # propan # propan-1-ol|propyn|butan # Hydrogen adderes til dobbeltbindingen.
brometan # reagerer med ammoniakk # etylamin # etanol|etan|metylamin # ~NH2~ tar plassen til Br.
etanol # mister vann ved oppvarming med syre # eten # etan|etanal|etansyre # Det er en eliminasjon.
glysin og alanin # kondenserer # et dipeptid og vann # en ester og vann|et disakkarid|to nye aminosyrer # Aminogruppen til den ene reagerer med karboksylgruppen til den andre.`);
const prodO = (n, r) => { const [a, b, s, f, l] = r.av(PROD); return { type: "valg", sp: `**${stor(a)}** ${b}. Hva er produktet?`, svar: s, feil: D(f), fig: n < 4 && !/ og /.test(a) ? F.strek(a, { navn: true }) : undefined, hint: "Bestem reaksjonstypen først. Hva skjer med den funksjonelle gruppen?", losning: { t: l, f: F.molliste.includes(s) ? F.strek(s, { navn: true }) : undefined } }; };
const markO = (n, r) => { const [s, x, hp, bp, l] = r.av([["CH3CH=CH2", "HBr", "CH3CHBrCH3", "CH3CH2CH2Br", "2-brompropan"], ["CH3CH=CH2", "HCl", "CH3CHClCH3", "CH3CH2CH2Cl", "2-klorpropan"], ["CH3CH=CH2", "H2O", "CH3CHOHCH3", "CH3CH2CH2OH", "propan-2-ol"], ["(CH3)2C=CH2", "HBr", "(CH3)3CBr", "(CH3)2CHCH2Br", "2-brom-2-metylpropan"], ["(CH3)2C=CH2", "H2O", "(CH3)3COH", "(CH3)2CHCH2OH", "2-metylpropan-2-ol"], ["CH3CH2CH=CH2", "HBr", "CH3CH2CHBrCH3", "CH3CH2CH2CH2Br", "2-brombutan"], ["CH3CH2CH=CH2", "HCl", "CH3CH2CHClCH3", "CH3CH2CH2CH2Cl", "2-klorbutan"]]), pil = `${s} + ${x} -> `; return { type: "valg", sp: `{lilla:${kjem(s + " + " + x)}}\n\nHva blir hovedproduktet?`, svar: kjem(hp), feil: [kjem(bp), kjem(hp.replace(/CH(Br|Cl|OH)/, "CH2").replace(/C(Br|Cl|OH)$/, "CH")), kjem(s)].slice(0, 2), hint: "Markovnikovs regel: hydrogen går til det karbonatomet som har flest hydrogen fra før.", losning: `H går til ${kjem("CH2")}-enden, som har flest H fra før. Da får vi det mest stabile karbokationet underveis. Hovedproduktet er **${l}**, ${kjem(hp)}.` }; };
const veiO = (n, r) => { const [a, l, los] = r.av([["Hvordan kan eten bli til etansyre?", "adder vann til eten|oksider etanol til etanal|oksider etanal videre til etansyre", "Eten, etanol, etanal, etansyre."], ["Hvordan kan etanol bli til etyletanoat, når etanol er det eneste organiske stoffet du har?", "ta ut halvparten av etanolen|oksider den til etansyre|bland syren med resten av etanolen|varm med syre som katalysator", "Etanol brukes både som alkohol og som råstoff til syren."], ["Hvordan kan propan-1-ol bli til propan-2-ol?", "spalt av vann så det blir propen|adder vann med syre som katalysator|få propan-2-ol som hovedprodukt", "Markovnikovs regel sier at OH havner på karbonet i midten."], ["Hvordan kan propen bli til propanon?", "adder vann til propen|få propan-2-ol|oksider alkoholen til propanon", "En sekundær alkohol gir et keton."], ["Sett stoffene i rekkefølge etter hvor oksidert karbonatomet er. Start med det minst oksiderte.", "etan|etanol|etanal|etansyre", "For hvert trinn får molekylet mer oksygen eller mindre hydrogen."]]); return { type: "rekke", sp: a, svar: D(l), hint: "Tenk på hvilken funksjonell gruppe du har, og hvilken du vil ha.", losning: los }; };
FIG.reakkart = () => F.svg(372, 250, (() => { const k = (x, y, t, f) => `<rect x="${x - 54}" y="${y - 17}" width="108" height="34" rx="9" fill="${fv(f)}" fill-opacity=".18" stroke="${fv(f)}" stroke-width="2"/>` + F.tx(x, y + 5, t, { s: 14 }), p = (a, b, c, d) => F.linje(a, b, c, d, { b: 2.6, pil: true, f: "lilla" }), m = (x, y, t, a = "middle") => F.tx(x, y, t, { s: 13, a }); return k(62, 36, "alken", "bla") + k(62, 130, "alkohol", "gronn") + k(306, 130, "aldehyd", "gul") + k(306, 36, "halogenalkan", "oransje") + k(306, 218, "karboksylsyre", "rod") + k(62, 218, "ester", "rosa") + p(34, 54, 34, 110) + p(54, 112, 54, 56) + m(62, 79, "+ vann", "start") + m(62, 96, "− vann", "start") + p(118, 36, 249, 36) + m(184, 28, "+ HBr") + p(262, 55, 119, 117) + m(222, 100, "+ OH⁻", "start") + p(118, 130, 249, 130) + m(184, 148, "oksidasjon") + p(306, 149, 306, 198) + m(298, 178, "oksidasjon", "end") + p(62, 149, 62, 198) + p(250, 218, 119, 218) + m(184, 210, "alkohol + syre") + m(70, 178, "+ syre, − vann", "start"); })(), { alt: "Kart over reaksjoner mellom alkener, alkoholer, aldehyder, karboksylsyrer og estere", maks: 520 });
lag({
  id: "kj2-reaksjonstyper", navn: "Organiske reaksjonstyper", ikon: "🧩", om: "Kjenne igjen addisjon, substitusjon, eliminasjon, kondensasjon, hydrolyse og oksidasjon.",
  forklar: () => [
    { t: "Det finnes millioner av organiske stoffer, men bare en håndfull måter de reagerer på. Kan du **typene**, kan du forutsi hva som skjer med stoffer du aldri har sett. Se alltid på den **funksjonelle gruppen**: det er der det skjer.", f: FIG.reakkart() },
    { t: `**Addisjon**: noe legges til en dobbeltbinding, og to stoffer blir til ett. Alkener avfarger bromvann på denne måten.`, f: steg([[ktx("CH2=CH2 + Br2 -> CH2BrCH2Br"), "den oransje bromfargen blir borte"]]) },
    { t: `**Eliminasjon** er det motsatte: et lite molekyl spaltes av, og det dannes en dobbeltbinding. **Substitusjon** betyr at en gruppe byttes ut med en annen.`, f: steg([[ktx("CH3CH2OH -> CH2=CH2 + H2O"), "eliminasjon"], [ktx("CH3CH2Br + OH^- -> CH3CH2OH + Br^-"), "substitusjon"]]) },
    { t: "**Kondensasjon**: to molekyler bindes sammen, og et lite molekyl, ofte vann, spaltes av. Slik dannes estere. Trykk på delene og se hvor vannet kommer fra.", f: F.bilde("forestring", { utforsk: true }) },
    { t: "**Hydrolyse** er kondensasjon baklengs: vann spalter en binding. Når du fordøyer brød, kjøtt og fett, er det hydrolyse. I basisk løsning blir fett til såpe og glyserol (**forsåping**).", f: steg([[ktx("CH3COOCH3 + H2O -> CH3COOH + CH3OH"), "vann spalter esteren"]]) },
    { t: "**Oksidasjon** i organisk kjemi betyr at molekylet får mer oksygen eller mister hydrogen. Hva som dannes, avhenger av hvor mange karbonatomer som sitter ved OH-gruppen.", f: F.tabell([["Alkohol", "Blir til"], ["primær", "aldehyd, så karboksylsyre"], ["sekundær", "keton"], ["tertiær", "reagerer ikke lett"]]) },
    { t: "Når HBr eller vann adderes til et usymmetrisk alken, er det to muligheter. **Markovnikovs regel**: H går til det karbonatomet som har flest H fra før. «Den som har, skal få.»", f: steg([[ktx("CH3CH=CH2 + HBr -> CH3CHBrCH3"), "hovedproduktet er 2-brompropan"]]) },
    { t: "Husk: to blir til ett = **addisjon**. Ett blir til to med dobbeltbinding = **eliminasjon**. Bytte = **substitusjon**. To pluss vann ut = **kondensasjon**. Vann inn = **hydrolyse**." }
  ],
  B: R`addisjon # atomer legges til en dobbelt- eller trippelbinding
eliminasjon # et lite molekyl spaltes av, og det dannes en dobbeltbinding
substitusjon # et atom eller en gruppe byttes ut med en annen
kondensasjon # to molekyler bindes sammen mens et lite molekyl spaltes av
hydrolyse # en binding spaltes av vann
forsåping # hydrolyse av fett i basisk løsning
hydrogenering # addisjon av hydrogen til en dobbeltbinding
Markovnikovs regel # hydrogen går til det karbonatomet som har flest hydrogen fra før
funksjonell gruppe # den delen av molekylet som bestemmer hvordan det reagerer`,
  Q: R`1 # Hva slags reaksjon er det når brom reagerer med et alken? # addisjon # eliminasjon | hydrolyse | kondensasjon # Dobbeltbindingen åpnes, og ett bromatom fester seg til hvert karbon. # To stoffer blir til ett.
1 # Hvilket lite molekyl spaltes av når en ester dannes? # vann # hydrogen | oksygen | karbondioksid # OH fra syren og H fra alkoholen blir til vann. # Se på tegningen. # b:forestring
1 # Hva er motsatt av kondensasjon? # hydrolyse # addisjon | oksidasjon | substitusjon # Den ene spalter av vann, den andre bruker vann til å spalte. # «Hydro» betyr vann og «lyse» betyr spalte.
1 # Hva blir en sekundær alkohol til når den oksideres? # et keton # et aldehyd | en karboksylsyre | en ester # Karbonet har ikke flere H å miste, så det stopper der. # Tenk på propan-2-ol.
2 # Hva kreves for at et stoff skal kunne reagere ved addisjon? # en dobbelt- eller trippelbinding # en karboksylgruppe | en lang karbonkjede | et halogenatom # De ekstra elektronene i bindingen kan danne to nye enkeltbindinger. # Hvor er det plass til nye atomer?
2 # Hvorfor reagerer alkaner nesten ikke med bromvann i mørket? # De har bare enkeltbindinger # De har for høy masse | De er alltid gasser | De løser seg for godt i vann # Det er ingen steder å addere. Med lys kan det skje en langsom substitusjon. # Hva mangler et alkan?
2 # Hva er produktene når fett kokes med lut? # såpe og glyserol # stivelse og vann | ester og vann | etanol og karbondioksid # Lut er NaOH. Fettsyrene blir til natriumsalter, og det er såpe. # Fett er en ester av glyserol.
2 # Hvilken alkohol oksideres *ikke* lett? # 2-metylpropan-2-ol # etanol | propan-2-ol | propan-1-ol # Den er tertiær. Karbonet med OH har ingen H å gi fra seg. # Hvor mange H sitter på karbonet med OH?
3 # Benzen reagerer med brom ved substitusjon og ikke addisjon. Hvorfor? # Ringen er ekstra stabil og blir bevart # Benzen har ingen karbonatomer å addere til | Brom er for lite til å feste seg til ringen | Benzen er en mettet forbindelse # Elektronene er spredt over hele ringen. En addisjon ville ødelagt dette. # Hva ville skjedd med ringen?
3 # Hva styrer om en primær alkohol blir til aldehyd eller karboksylsyre? # om aldehydet fjernes underveis # hvor mange karbon kjeden har | om alkoholen er fast eller flytende | fargen på oksidasjonsmiddelet # Aldehydet koker ved lavere temperatur og kan destilleres av. Med tilbakeløp går reaksjonen hele veien til syre. # Hva skjer med aldehydet hvis det blir værende?
3 # Et stoff reagerer med både bromvann og natron. Hvilke grupper har det? # dobbeltbinding og karboksylgruppe # OH-gruppe og aldehydgruppe | estergruppe og aminogruppe | ketongruppe og OH-gruppe # Bromvann viser dobbeltbinding. Natron bruser med karboksylsyrer. # Hva viser hver av testene?
3 # Hva er riktig navn på hovedproduktet når propen reagerer med vann? # propan-2-ol # propan-1-ol | propanal | propansyre # H går til enden, som har to H fra før. OH går til karbonet i midten. # Bruk Markovnikovs regel.
4 # Brometan og ~OH^-~ kan gi både etanol og eten. Hva kalles de to reaksjonene? # substitusjon og eliminasjon # addisjon og eliminasjon | hydrolyse og oksidasjon | kondensasjon og addisjon # Høy temperatur og en sterk base gir mest eten. De to konkurrerer. # Hva skjer med Br i hvert tilfelle?
4 # Hvorfor blir gammel aspirin sur og lukter eddik? # Esteren hydrolyseres av fukt # Aspirinen oksideres av lufta | Aspirinen adderer vann til ringen | Aspirinen kondenserer med seg selv # Aspirin er en ester. Vann spalter den til salisylsyre og etansyre, som er eddiksyre. # Hvilken gruppe i aspirin kan spaltes av vann?
4 # Hvorfor gir margarinproduksjon med hydrogen et fastere fett? # Dobbeltbindingene blir til enkeltbindinger # Fettsyrene blir kortere | Fettet mister alt vannet | Estergruppene forsvinner # Uten knekker kan fettsyrene pakke seg tettere, og smeltepunktet øker. # Hva gjør hydrogen med et alken?
4 # Hvilken type reaksjon brukes når kroppen bygger proteiner av aminosyrer? # kondensasjon # hydrolyse | eliminasjon | oksidasjon # For hver peptidbinding spaltes ett vannmolekyl av. # To molekyler bindes sammen, og noe blir igjen.
5 # Et ukjent stoff ~C3H8O~ oksideres til et stoff som ikke blir surt og ikke reagerer videre. Hva var stoffet? # propan-2-ol # propan-1-ol | metoksyetan | propanal # Bare en sekundær alkohol gir et keton, og ketoner oksideres ikke lett videre. En eter ville ikke reagert i det hele tatt. # Hvilket produkt stopper oksidasjonen ved?
5 # 1,0 mol av et hydrokarbon reagerer med akkurat 2,0 mol ~Br2~. Hva kan det være? # et dien med to dobbeltbindinger # et alkan med to forgreninger | et alken med én dobbeltbinding | sykloheksan # Hver dobbeltbinding tar opp ett ~Br2~-molekyl. # Hvor mange brommolekyler tar én dobbeltbinding opp?
5 # Du vil lage en ester med best mulig utbytte. Hva hjelper *ikke*? # mer katalysator # fjerne vannet som dannes | bruke overskudd av alkohol | destillere av esteren underveis # Katalysatoren gjør bare at likevekten nås raskere. De andre tiltakene flytter den mot høyre. # Hva flytter en likevekt?`,
  T: [{ sp: "Hva slags reaksjon er det?", kurver: ["Addisjon", "Kondensasjon", "Hydrolyse", "Oksidasjon"], enkel: true, utvalg: 3, hint: "Kommer vann inn eller ut? Blir to stoffer til ett? Kommer det til oksygen?", ting: R`0 # Et alken avfarger bromvann # Brom legges til dobbeltbindingen # 1
0 # Planteolje herdes med hydrogen # Hydrogen legges til dobbeltbindingene # 1
0 # Eten og vann blir til etanol # Vann legges til dobbeltbindingen # 1
0 # Mange etenmolekyler blir til plasten PE # Det er addisjonspolymerisasjon # 2
1 # En syre og en alkohol blir til en ester # Vann spaltes av # 1
1 # To aminosyrer danner en peptidbinding # Vann spaltes av # 1
1 # Glukose bindes sammen til stivelse # Ett vannmolekyl spaltes av for hver binding # 1
1 # En disyre og et diamin blir til nylon # Vann spaltes av # 2
2 # Stivelse fordøyes til glukose # Vann spalter bindingene # 1
2 # Aspirin i en fuktig boks blir til eddiksyre og salisylsyre # Vann spalter esteren # 2
2 # Fett blir til såpe med lut # Esterbindingene spaltes # 1
2 # Laktose deles i glukose og galaktose # Vann spalter disakkaridet # 1
3 # Vin blir til eddik # Etanol blir til etansyre # 1
3 # Et aldehyd blir til en karboksylsyre # Molekylet får et oksygenatom # 1
3 # Metanol brenner # Karbonet ender som ~CO2~ # 2
3 # Leveren gjør etanol om til etanal # Alkoholen mister hydrogen # 2` }],
  S: R`1 # I en addisjon blir to stoffer til ett # I en addisjon blir ett stoff til to
1 # Hydrolyse bruker vann # Hydrolyse spalter av vann
2 # En sekundær alkohol gir et keton # En sekundær alkohol gir et aldehyd
2 # Alkener avfarger bromvann # Alkaner avfarger bromvann raskt i mørket
3 # Eliminasjon gir en dobbeltbinding # Substitusjon gir en dobbeltbinding
4 # Forsåping er en hydrolyse # Forsåping er en addisjon
5 # H går til karbonet med flest H fra før # H går til karbonet med færrest H fra før`,
  P: [["forestring", "syre alkohol av ester vann"], ["addisjon", "dobbel hbr ion bromid produkt"], ["eliminasjon", "base hydrogen dobbel gruppe"]], vP: 1.6, vekt: 5,
  E: [[1, 5, 3.4, typeO], [2, 5, 1.6, typeVelgO], [2, 5, 2.4, prodO], [3, 5, 2, markO], [3, 5, 1.4, veiO]]
});
}
