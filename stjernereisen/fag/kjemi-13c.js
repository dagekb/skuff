/* Stjernereisen: kjemi 2 (VG3), del 3: mekanismer, syntese, analyse, biokjemi, materialer og egen undersøkelse. Formatet står i OPPSKRIFT.md, og planen i plan/kjemi-13.js. */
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
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1], stor = s => /^pH/.test(s) ? s : s[0].toUpperCase() + s.slice(1), punktum = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const [, k, id, d] = /^([bsfm]):([^?]+)(?:\?(.*))?$/.exec(f) || []; if (!k) throw new Error("ukjent figur: " + f); return k === "b" ? F.bilde(id, d ? { spor: d } : {}) : k === "m" ? F.molekyl(id) : F.strek(id, { type: k === "f" ? "full" : "strek" }); };
// Tall med n gjeldende siffer: 0,0250 eller 1,8 · 10⁻⁵. gf er det samme som formel
const hev = n => [...String(n)].map(c => ({ "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" }[c])).join(""), rs = (x, n = 3) => +(+x).toPrecision(n), eks = x => x ? Math.floor(Math.log10(Math.abs(x)) + 1e-9) : 0;
const tier = (x, n) => { const e = eks(rs(x, n)); return e < -2 || e > n - 1 && e > 1 ? e : 0; }, gd = (x, n) => tall(rs(x, n), Math.max(0, n - 1 - eks(rs(x, n))));
const gs = (x, n = 3) => { const e = tier(x, n); return e ? gd(x / 10 ** e, n) + " · 10" + hev(e) : gd(x, n); }, gf = (x, n = 3) => { const e = tier(x, n); return (e ? gd(x / 10 ** e, n) + ` \\cdot 10^{${e}}` : gd(x, n)).replace("−", "-"); };
// Utregning linje for linje, der Δ står tett inntil bokstaven
// Lange reaksjonslikninger deles ved pilen, så de får plass på mobil
const steg = l => F.steg(l.flatMap(([a, ...b]) => { const m = /^\\text\{([^{}]{22,}?) ([→⇌]) ([^{}]+)\}$/.exec(a) || (/^\\text\{[^{}]{23,}\}$/.test(a) && /^\\text\{([^{}]+) ([→⇌]) ([^{}]+)\}$/.exec(a)); return m ? [[`\\text{${m[1]}}`], [`\\text{${m[2]} ${m[3]}}`, ...b]] : [[a.replace(/Δ/g, "\\Delta "), ...b]]; }));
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

/* ============================== REAKSJONSMEKANISMER ============================== */
// Halogenalkaner: formel # navn # klasse # mekanisme
const HAL = rader(R`CH3Br # brommetan # metyl # S_N2
CH3CH2Br # brometan # primær # S_N2
CH3CH2CH2Cl # 1-klorpropan # primær # S_N2
CH3CH2CH2CH2Br # 1-brombutan # primær # S_N2
(CH3)3CBr # 2-brom-2-metylpropan # tertiær # S_N1
(CH3)3CCl # 2-klor-2-metylpropan # tertiær # S_N1
CH3CH2C(CH3)2Br # 2-brom-2-metylbutan # tertiær # S_N1`).map(([f, n, k, m]) => ({ f, n, k, m: m === "S_N2" ? "Sₙ2" : "Sₙ1" }));
const halO = (n, r) => { const x = r.av(HAL), y = r.hel(0, 1); return y || n < 3 ? { type: "valg", sp: `Er **${x.n}** et primært, sekundært eller tertiært halogenalkan?\n\n{lilla:${kjem(x.f)}}`, valg: x.k === "metyl" ? ["metyl", "primært", "sekundært", "tertiært"] : ["primært", "sekundært", "tertiært"], svar: { metyl: "metyl", primær: "primært", tertiær: "tertiært" }[x.k], hint: "Hvor mange karbonatomer sitter på det karbonet som har halogenet?", losning: `Karbonatomet med halogenet er bundet til ${{ metyl: "ingen andre karbonatomer", primær: "ett annet karbonatom", tertiær: "tre andre karbonatomer" }[x.k]}.` } : { type: "valg", sp: `**${stor(x.n)}**, ${kjem(x.f)}, reagerer med ${kjem("OH^-")} eller vann. Hvilken substitusjon er mest sannsynlig?`, svar: x.m === "Sₙ2" ? "i ett trinn, der OH kommer inn bakfra" : "i to trinn, via et karbokation", feil: [x.m === "Sₙ2" ? "i to trinn, via et karbokation" : "i ett trinn, der OH kommer inn bakfra", "i en kjede av frie radikaler", "ved at vann adderes til en dobbeltbinding"], hint: "Er det plass til å komme inn bakfra? Og blir kationet stabilt?", losning: x.m === "Sₙ2" ? { t: "Det er god plass rundt karbonatomet, og et primært karbokation er lite stabilt. Da går det i **ett trinn** ($S_N2$).", f: F.bilde("sn2") } : { t: "Tre karbongrupper sperrer veien bakfra, men de gjør karbokationet stabilt. Da går det i **to trinn** ($S_N1$).", f: F.bilde("sn1") } }; };
const katO = (n, r) => { const l = [["metyl", "CH3^+"], ["primært", "CH3CH2^+"], ["sekundært", "(CH3)2CH^+"], ["tertiært", "(CH3)3C^+"]]; if (r.sjanse(.4)) return { type: "rekke", sp: "Sett karbokationene i rekkefølge etter stabilitet, **minst stabilt først**.", svar: r.trekk([0, 1, 2, 3], n < 4 ? 3 : 4).sort().map(i => kjem(l[i][1])), hint: "Karbongrupper skyver elektroner mot den positive ladningen.", losning: "Jo flere karbongrupper rundt den positive ladningen, jo mer blir den dempet." }; const [a, b, c] = r.trekk([0, 1, 2, 3], 3).sort(); return { type: "valg", sp: "Hvilket karbokation er mest stabilt?", valg: r.bland([a, b, c]).map(i => kjem(l[i][1])), svar: kjem(l[c][1]), hint: "Tell karbongruppene rundt karbonatomet med pluss.", losning: `**${kjem(l[c][1])}** er ${l[c][0]}. Karbongruppene skyver elektroner mot den positive ladningen og demper den.` }; };
const fartL = (n, r) => { const [a, b, sv, t] = r.av([["Nukleofilens konsentrasjon dobles", "Sₙ2", "Farten dobles", "Begge deltar i det ene trinnet, så farten er *k* · [RX] · [Nu]."], ["Nukleofilens konsentrasjon dobles", "Sₙ1", "Farten er uendret", "Nukleofilen kommer først etter det langsomme trinnet, så farten er *k* · [RX]."], ["Konsentrasjonen av halogenalkanet dobles", "Sₙ1", "Farten dobles", "Halogenalkanet deltar alene i det langsomme trinnet."], ["Konsentrasjonen av halogenalkanet dobles", "Sₙ2", "Farten dobles", "Halogenalkanet deltar i det ene trinnet."], ["Begge konsentrasjonene dobles", "Sₙ2", "Farten blir fire ganger så stor", "Farten er *k* · [RX] · [Nu], og 2 · 2 = 4."], ["Begge konsentrasjonene dobles", "Sₙ1", "Farten dobles", "Bare halogenalkanet er med i det langsomme trinnet."], ["Nukleofilens konsentrasjon tredobles", "Sₙ2", "Farten tredobles", "Farten er proporsjonal med konsentrasjonen av nukleofilen."]]), alle = ["Farten er uendret", "Farten dobles", "Farten blir fire ganger så stor", "Farten halveres", "Farten tredobles"]; return { type: "valg", sp: `${a} i en ${b === "Sₙ2" ? "$S_N2$" : "$S_N1$"}-reaksjon. Hva skjer med farten?`, svar: sv, feil: r.trekk(alle.filter(x => x !== sv), 3), hint: "Hvilke stoffer deltar i det langsomste trinnet?", losning: { t, f: F.bilde(b === "Sₙ2" ? "sn2" : "sn1") } }; };
const mekValg = [["sn2", "substitusjon i ett trinn ($S_N2$)", "Nukleofilen kommer bakfra samtidig som halogenet går. Det er bare én overgangstilstand."], ["sn1", "substitusjon i to trinn ($S_N1$)", "Halogenet går først, og et karbokation dannes. Så kommer nukleofilen."], ["addisjon", "addisjon til en dobbeltbinding", "Dobbeltbindingen tar H fra HBr, og bromidionet fester seg etterpå."], ["eliminasjon", "eliminasjon", "Basen tar et H-atom, og det dannes en dobbeltbinding når Br går."], ["radikalreaksjon", "substitusjon med frie radikaler", "Lys deler klormolekylet i to radikaler, som starter en kjede."]];
const mekO = (n, r) => { const x = r.av(mekValg); return { type: "valg", sp: "Hvilken mekanisme viser tegningen?", fig: F.bilde(x[0]), svar: x[1], feil: r.trekk(mekValg.filter(y => y !== x), 3).map(y => y[1]), hint: "Se på hva som er med i starten, og om det dannes et ion eller et radikal underveis.", losning: x[2] }; };
const FORL = rader(R`Hydroksid, ~OH^-~ # nukleofil # Det har et ledig elektronpar og negativ ladning.
Ammoniakk, ~NH3~ # nukleofil # Nitrogen har et ledig elektronpar.
Cyanid, ~CN^-~ # nukleofil # Det har et ledig elektronpar og negativ ladning.
Vann, ~H2O~ # nukleofil # Oksygen har ledige elektronpar.
Bromid, ~Br^-~ # nukleofil # Det har ledige elektronpar og negativ ladning.
Et karbokation, ~(CH3)3C^+~ # elektrofil # Det mangler elektroner og har positiv ladning.
Et proton, ~H^+~ # elektrofil # Det mangler elektroner helt.
Karbonet i ~CH3Br~ # elektrofil # Brom trekker elektroner, så karbonet er litt positivt.
Karbonet i en C=O-gruppe # elektrofil # Oksygen trekker elektroner, så karbonet er litt positivt.
Aluminiumklorid, ~AlCl3~ # elektrofil # Aluminium mangler to elektroner på åtte.
Et kloratom, Cl· # radikal # Det har et uparet elektron.
En metylgruppe med ett uparet elektron, ~CH3~· # radikal # Det har et uparet elektron.
Et bromatom, Br· # radikal # Det har et uparet elektron.`);
lag({
  id: "kj2-mekanismer", navn: "Reaksjonsmekanismer", ikon: "➰", om: "Følge elektronparene trinn for trinn når bindinger brytes og dannes.",
  forklar: () => [
    { t: "En reaksjonslikning er som å se første og siste bilde i en film. **Mekanismen** er selve filmen: hvilke bindinger brytes først, hva kommer inn, og hva går ut? Kan du se filmen, forstår du hvorfor noen produkter dannes og andre ikke." },
    { t: "Det meste handler om at noe med **mange elektroner** møter noe som **mangler** dem. En **nukleofil** har et ledig elektronpar å gi. En **elektrofil** har et atom som er helt eller litt positivt. **Buede piler** viser hvor elektronparene går, alltid *fra* elektronene *til* der de skal.", f: F.tabell([["", "Har", "Eksempler"], ["Nukleofil", "ledig elektronpar", kjem("OH^-") + ", " + kjem("NH3") + ", " + kjem("Br^-")], ["Elektrofil", "for få elektroner", kjem("H^+") + ", karbokation"], ["Radikal", "ett uparet elektron", "Cl·, " + kjem("CH3") + "·"]]) },
    { t: "**Substitusjon i ett trinn** ($S_N2$): nukleofilen kommer inn bakfra samtidig som halogenet går ut på den andre siden. Tall 2 betyr at to partikler er med i det trinnet som avgjør farten. Trykk på delene.", f: F.bilde("sn2", { utforsk: true }) },
    { t: "**Substitusjon i to trinn** ($S_N1$): er det trangt rundt karbonet, må halogenet gå først. Da dannes et **karbokation**. Det er langsomt. Så kommer nukleofilen raskt. Et kation med tre karbongrupper rundt er mest stabilt, fordi gruppene demper ladningen.", f: F.bilde("sn1", { utforsk: true }) },
    { t: "**Addisjon** til et alken: dobbeltbindingen er elektronrik og tar H fra HBr. Da dannes et karbokation, og bromidionet fester seg der. Fordi det mest stabile kationet dannes lettest, får vi Markovnikovs regel gratis.", f: F.bilde("addisjon", { utforsk: true }) },
    { t: "**Eliminasjon**: basen tar et H-atom i stedet for å angripe karbonet. Elektronene blir til en dobbeltbinding, og halogenet går ut. Sterk base og høy temperatur gir mest av denne reaksjonen.", f: F.bilde("eliminasjon", { utforsk: true }) },
    { t: "Noen reaksjoner går med **radikaler**. Lys deler klormolekylet i to atomer med uparet elektron. De starter en **kjede**: hvert trinn lager et nytt radikal, helt til to radikaler møtes og kjeden stopper.", f: F.bilde("radikalreaksjon", { utforsk: true }) },
    { t: "Husk: pilen går **fra elektronparet**. Primært halogenalkan: ett trinn. Tertiært: to trinn med karbokation. Det **langsomste** trinnet bestemmer farten." }
  ],
  B: R`reaksjonsmekanisme # beskrivelse av trinnene der bindinger brytes og dannes
nukleofil # partikkel med et ledig elektronpar som søker mot positiv ladning
elektrofil # partikkel som mangler elektroner og tar imot et elektronpar
karbokation # karbonatom med positiv ladning og bare tre bindinger
radikal # atom eller molekyl med et uparet elektron
utgående gruppe # atomet eller gruppen som forlater molekylet
hastighetsbestemmende trinn # det langsomste trinnet i en mekanisme
overgangstilstand # det ustabile øyeblikket der bindinger både brytes og dannes
mellomprodukt # stoff som dannes i ett trinn og brukes opp i et senere`,
  Q: R`1 # Hva viser en buet pil i en mekanisme? # hvor et elektronpar flytter seg # hvor et atom flytter seg | hvor varmen går | hvilken vei likevekten går # Pilen starter ved elektronparet eller bindingen og ender der den nye bindingen dannes. # Hva er det bindinger er laget av?
1 # Hva er en nukleofil? # en partikkel med ledig elektronpar # en partikkel uten elektroner | et atom med ekstra nøytroner | en katalysator i fast form # Ordet betyr «kjerneelskende»: den søker mot positiv ladning. # Hva trengs for å lage en ny binding?
1 # Hva kjennetegner et radikal? # et uparet elektron # en negativ ladning | en dobbeltbinding | et ekstra proton # Radikaler er svært reaktive, for elektronet vil ha en partner. # b:radikalreaksjon
1 # Hvilken ladning har et karbokation? # positiv # negativ | ingen | den varierer # Et kation er et positivt ion. Karbonatomet har bare seks elektroner ytterst. # Hva betyr kation?
2 # Hva betyr 2-tallet i $S_N2$? # to partikler er med i det langsomste trinnet # reaksjonen går i to trinn | det dannes to produkter | to atomer byttes ut # Reaksjonen går faktisk i *ett* trinn, der både nukleofilen og halogenalkanet er med. # Hvor mange stoffer møtes?
2 # Hvorfor er karbonatomet i ~CH3Br~ litt positivt? # Brom trekker mest på elektronene # Karbon har flere protoner enn brom | Hydrogen trekker mest på elektronene | Karbon har gitt fra seg et proton # Bindingen er polar, for brom er mer elektronegativt enn karbon. # Hvilket atom er mest elektronegativt?
2 # Hva starter reaksjonen mellom metan og klor? # lys deler ~Cl2~ i to radikaler # vann løser opp metan | klor tar et proton fra vann | metan deler seg i ioner # Lyset gir nok energi til å bryte Cl–Cl-bindingen. # Hva trengs for å bryte bindingen i klor?
2 # Hva er et godt eksempel på en utgående gruppe? # ~Br^-~ # ~CH3^-~ | ~H^-~ | ~NH2^-~ # Bromid er svært stabilt alene i løsningen, for det er basen til en sterk syre. # Hvilket ion klarer seg godt alene?
3 # Hvorfor reagerer 2-brom-2-metylpropan nesten ikke i ett trinn ($S_N2$)? # De tre metylgruppene sperrer veien # Brom sitter for løst på karbonatomet | Karbonatomet er allerede positivt | Molekylet har ingen elektroner å gi # Nukleofilen må inn bakfra, og der er det ikke plass. Reaksjonen går i to trinn i stedet. # Hvordan ser det ut rundt karbonet?
3 # Hvorfor er et tertiært karbokation mer stabilt enn et primært? # Karbongruppene skyver elektroner mot ladningen # Det har flere hydrogenatomer som kan gå av | Det er tyngre og beveger seg saktere | Det har en fullstendig oktett # Når ladningen spres ut, blir ionet mer stabilt. # Hva gjør naboene med ladningen?
3 # Propen reagerer med HBr. Hvorfor blir det mest 2-brompropan? # Det sekundære karbokationet er mest stabilt # Brom er for stort til å sitte ytterst | Dobbeltbindingen flytter seg til midten | 2-brompropan koker ved lavest temperatur # H fester seg ytterst, og den positive ladningen havner i midten. Der fester ~Br^-~ seg. # Hvilket kation dannes underveis?
3 # Hva kalles trinnet i en radikalreaksjon der to radikaler møtes? # avslutning # start | kjedetrinn | eliminasjon # De to uparede elektronene danner en binding, og det blir ikke noe nytt radikal. # Hva skjer med kjeden da?
4 # Farten på en substitusjon er den samme selv om ~[OH^-]~ dobles. Hva kan vi slutte? # ~OH^-~ er ikke med i det langsomme trinnet # ~OH^-~ er en katalysator i reaksjonen | Reaksjonen går i ett trinn | Reaksjonen er ved likevekt # Det tyder på $S_N1$: halogenet går av først, og det tar tid. # Hva bestemmer farten?
4 # En ren speilbildeisomer reagerer ved $S_N2$. Hva skjer med formen? # Den vendes, som en paraply i vinden # Den blir til et racemat | Den er helt uendret | Den blir flat # Nukleofilen kommer inn fra motsatt side av den gruppen som går ut. # Fra hvilken side kommer nukleofilen?
4 # En ren speilbildeisomer reagerer ved $S_N1$ og gir nesten et racemat. Hvorfor? # Karbokationet er flatt # Nukleofilen er selv et racemat | Halogenet kommer tilbake igjen | Reaksjonen går i ett trinn # Nukleofilen kan komme fra begge sider med omtrent like stor sjanse. # Hvilken form har et karbon med tre bindinger?
4 # Brometan varmes med svært sterk base i alkohol. Hva blir det mest av, eten eller etanol? # eten # etanol | like mye av begge | ingen av delene # Høy temperatur og sterk base favoriserer eliminasjon. Entropien øker også, for det blir flere molekyler. # Hva gjør en sterk base helst?
5 # Klorering av metan gir litt etan. Hvordan støtter det at reaksjonen går med radikaler? # To metylradikaler kan slå seg sammen # Etan er en forurensning i metan fra starten | Klor kan adderes til metan og lage etan | Etan dannes når metan blir varmt nok # Etan kan bare dannes hvis det finnes frie ~CH3~·. # Hvordan kan to C-atomer bli bundet sammen?
5 # Tre halogenalkaner med likt skjelett reagerer med ~OH^-~. Jodidet er raskest og kloridet tregest. Hva forklarer det? # Bindingen C–I er svakest # Jod er mest elektronegativt | Jodid er den sterkeste basen | Klor er det tyngste atomet # Det er lettere å bryte C–I enn C–Cl. Jodid er også en svært god utgående gruppe. # Hvilken binding må brytes?
5 # En energikurve for en reaksjon har to topper med en dal imellom. Hva er i dalen? # et mellomprodukt # en overgangstilstand | en katalysator | produktet # Overgangstilstandene er toppene. Et karbokation i $S_N1$ ligger i dalen. # Hva kan eksistere en liten stund?`,
  T: [{ sp: "Er partikkelen en nukleofil, en elektrofil eller et radikal?", kurver: ["Nukleofil", "Elektrofil", "Radikal"], hva: ["nukleofiler", "elektrofiler", "radikaler"], hint: "Har den et ledig elektronpar, mangler den elektroner, eller har den ett uparet?", ting: FORL.map(([a, b, c]) => `${["nukleofil", "elektrofil", "radikal"].indexOf(b)} # ${a} # ${c} # 1`).join("\n") }, { sp: "Hvilken substitusjon passer utsagnet til?", sort: "Sorter utsagnene etter hvilken substitusjon de passer til.", kurver: ["$S_N1$ (to trinn)", "$S_N2$ (ett trinn)"], enkel: true, fra: 3, hint: "Tenk på om det dannes et karbokation.", ting: R`0 # Det dannes et karbokation # Halogenet går av først # 1
0 # Vanlig for tertiære halogenalkaner # Kationet er stabilt # 1
0 # Farten avhenger bare av halogenalkanet # Nukleofilen kommer etterpå # 1
0 # Energikurven har to topper # Mellom dem ligger karbokationet # 1
1 # Nukleofilen kommer inn bakfra # Halogenet går ut på motsatt side # 1
1 # Vanlig for primære halogenalkaner # Det er god plass # 1
1 # Farten avhenger av begge stoffene # De møtes i det eneste trinnet # 1
1 # Energikurven har én topp # Det er bare én overgangstilstand # 1
1 # Formen vendes som en paraply # Gruppene slår over til den andre siden # 1` }],
  K: R`2 # Sett trinnene i $S_N1$ i rekkefølge. # halogenet går av med elektronparet | det dannes et karbokation | nukleofilen fester seg | produktet er ferdig # Halogenet må gå først.
3 # Sett trinnene i en radikalreaksjon i rekkefølge. # lys deler et klormolekyl | et klorradikal tar H fra metan | metylradikalet reagerer med et nytt klormolekyl | to radikaler møtes og kjeden stopper # Start, kjede, slutt.
4 # Hva skjer når HBr adderes til propen? # dobbeltbindingen tar H fra HBr | det dannes et sekundært karbokation | bromidionet fester seg til kationet | 2-brompropan er dannet # Det første som skjer, er at den elektronrike bindingen angriper.`,
  S: R`1 # En buet pil starter ved et elektronpar # En buet pil starter ved et proton
1 # En nukleofil har et ledig elektronpar # En nukleofil mangler elektroner
2 # Et radikal har et uparet elektron # Et radikal har to ledige elektronpar
3 # Tertiære karbokationer er mest stabile # Primære karbokationer er mest stabile
3 # Det langsomste trinnet bestemmer farten # Det raskeste trinnet bestemmer farten
4 # Sterk base og varme gir mest eliminasjon # Sterk base og varme gir mest addisjon
5 # Et mellomprodukt ligger i en dal på energikurven # Et mellomprodukt ligger på en topp på energikurven`,
  P: [["sn2", "nukleofil gruppe overgang produkt"], ["sn1", "gruppe langsom ion nukleofil rask produkt"], ["addisjon", "dobbel hbr ion bromid produkt"], ["eliminasjon", "base hydrogen dobbel gruppe"], ["radikalreaksjon", "start kjede1 kjede2 slutt"]], vP: 3, vekt: 5,
  E: [[1, 5, 2.2, mekO], [2, 5, 1.8, halO], [2, 5, 1.6, katO], [3, 5, 1.6, fartL]]
});

/* ============================== SYNTESE OG UTBYTTE ============================== */
// reaktant # M # produkt # M # antall mol reaktant per likning # antall mol produkt # likning
const SYNT = rader(R`etanol # 46.07 # etyletanoat # 88.11 # 1 # 1 # CH3CH2OH + CH3COOH <=> CH3COOCH2CH3 + H2O
butansyre # 88.11 # metylbutanoat # 102.13 # 1 # 1 # C3H7COOH + CH3OH <=> C3H7COOCH3 + H2O
sykloheksanol # 100.16 # sykloheksen # 82.14 # 1 # 1 # C6H11OH -> C6H10 + H2O
salisylsyre # 138.12 # aspirin # 180.16 # 1 # 1 # C7H6O3 + C4H6O3 -> C9H8O4 + CH3COOH
kalsiumkarbonat # 100.09 # kalsiumoksid # 56.08 # 1 # 1 # CaCO3 -> CaO + CO2
eten # 28.05 # etanol # 46.07 # 1 # 1 # C2H4 + H2O -> C2H5OH
glukose # 180.16 # etanol # 46.07 # 1 # 2 # C6H12O6 -> 2 C2H5OH + 2 CO2
jern(III)oksid # 159.69 # jern # 55.85 # 1 # 2 # Fe2O3 + 3 CO -> 2 Fe + 3 CO2
nitrogen # 28.01 # ammoniakk # 17.03 # 1 # 2 # N2 + 3 H2 <=> 2 NH3`).map(([a, Ma, b, Mb, na, nb, l]) => ({ a, Ma: +Ma, b, Mb: +Mb, na: +na, nb: +nb, l }));
const utbO = (n, r) => { const s = r.av(SYNT.slice(0, n < 3 ? 6 : 9)), m = r.des(2, 25, 2), teo = m / s.Ma * s.nb / s.na * s.Mb, pr = r.des(42, 94, 1), f = rs(teo * pr / 100, 3), k = n < 3 ? r.hel(0, 1) : r.hel(0, 3);
  if (k === 0) { const t2 = rs(r.des(3, 30, 2), 3), f2 = rs(t2 * pr / 100, 3); return reg(`Teoretisk utbytte av ${s.b} er ${gd(t2, 3)} g. Vi fikk ${gd(f2, 3)} g. Hva er utbyttet i prosent?`, f2 / t2 * 100, 3, "%", [["\\text{utbytte} = \\frac{\\text{faktisk masse}}{\\text{teoretisk masse}} \\cdot 100\\,\\%"], [`= \\frac{${gd(f2, 3)}\\text{ g}}{${gd(t2, 3)}\\text{ g}} \\cdot 100\\,\\% = ${gf(f2 / t2 * 100, 3)}\\,\\%`]], { hint: "Det du fikk, delt på det du kunne fått.", feil: [[t2 / f2 * 100, "Du har snudd brøken. Utbyttet kan ikke bli over 100 %."]], kt: "utb1" }); }
  const linje = [[ktx(s.l)], [`n(\\text{${s.a}}) = \\frac{${gd(m, 3)}\\text{ g}}{${tall(s.Ma, 2)}\\text{ g/mol}} = ${gf(m / s.Ma, 4)}\\text{ mol}`], ...(s.nb > 1 ? [[`n(\\text{${s.b}}) = ${s.nb} \\cdot ${gf(m / s.Ma, 4)} = ${gf(m / s.Ma * s.nb, 4)}\\text{ mol}`, `forholdet er 1 : ${s.nb}`]] : []), [`m = ${gf(m / s.Ma * s.nb, 4)}\\text{ mol} \\cdot ${tall(s.Mb, 2)}\\text{ g/mol} = ${gf(teo, 3)}\\text{ g}`, "teoretisk utbytte"]], mol = `*M*: ${s.a} ${tall(s.Ma, 2)} g/mol, ${s.b} ${tall(s.Mb, 2)} g/mol`;
  if (k === 1) return reg(`{lilla:${kjem(s.l)}}\n\nHva er det teoretiske utbyttet av ${s.b} fra ${gd(m, 3)} g ${s.a}? Det er nok av det andre stoffet.\n\n${mol}`, teo, 3, "g", linje, { hel: true, hint: "Finn stoffmengden først. Bruk så forholdet i likningen.", feil: [[m / s.Ma * s.Mb, "Se på tallene foran formlene i likningen."], [m, "Massen er ikke bevart når bare ett av stoffene regnes med. Gå via mol."]], t: "Går alt perfekt, blir det så mye:", kt: "utb2" });
  const mf = rs(m, 3), fa = rs(mf / s.Ma * s.nb * s.Mb * pr / 100, 3), te = mf / s.Ma * s.nb * s.Mb; if (k === 2) return reg(`{lilla:${kjem(s.l)}}\n\nFra ${gd(mf, 3)} g ${s.a} får vi ${gd(fa, 3)} g ${s.b}. Hva er utbyttet i prosent?\n\n${mol}`, fa / te * 100, 3, "%", [[`n(\\text{${s.a}}) = \\frac{${gd(mf, 3)}}{${tall(s.Ma, 2)}} = ${gf(mf / s.Ma, 4)}\\text{ mol}`], [`m_{\\text{teoretisk}} = ${s.nb > 1 ? s.nb + " \\cdot " : ""}${gf(mf / s.Ma, 4)} \\cdot ${tall(s.Mb, 2)} = ${gf(te, 3)}\\text{ g}`, s.nb > 1 ? `forholdet er 1 : ${s.nb}` : undefined].filter(Boolean), [`\\frac{${gd(fa, 3)}\\text{ g}}{${gf(te, 3)}\\text{ g}} \\cdot 100\\,\\% = ${gf(fa / te * 100, 3)}\\,\\%`]], { tol: .6, hint: "Finn det teoretiske utbyttet først.", feil: [[fa / mf * 100, "Du kan ikke dele massene på hverandre. De to stoffene har ulik molar masse."]], kt: "utb3" });
  const p2 = r.hel(8, 19) * 5; const til = r.des(5, 40, 1); return reg(`{lilla:${kjem(s.l)}}\n\nUtbyttet er vanligvis ${p2} %. Hvor mye ${s.a} trengs for å få ${gd(til, 3)} g ${s.b}?\n\n${mol}`, til / (p2 / 100) / s.Mb / s.nb * s.Ma, 3, "g", [[`m_{\\text{teoretisk}} = \\frac{${gd(til, 3)}}{${tall(p2 / 100, 2)}} = ${gf(til / p2 * 100, 4)}\\text{ g}`, "så mye måtte vi laget hvis alt gikk perfekt"], [`n(\\text{${s.b}}) = \\frac{${gf(til / p2 * 100, 4)}}{${tall(s.Mb, 2)}} = ${gf(til / p2 * 100 / s.Mb, 4)}\\text{ mol}`], [`m(\\text{${s.a}}) = ${gf(til / p2 * 100 / s.Mb, 4)}${s.nb > 1 ? " : " + s.nb : ""} \\cdot ${tall(s.Ma, 2)} = ${gf(til / p2 * 100 / s.Mb / s.nb * s.Ma, 3)}\\text{ g}`]], { hel: true, hint: "Regn baklengs: finn først det teoretiske utbyttet du trenger.", feil: [[til * p2 / 100 / s.Mb / s.nb * s.Ma, "Du må dele på utbyttet, ikke gange. Vi trenger mer, ikke mindre."], [til / s.Mb / s.nb * s.Ma, "Du glemte at utbyttet ikke er 100 %."]], kt: "utb4" }); };
const ATOM = rader(R`etyletanoat # CH3COOH + CH3CH2OH -> CH3COOCH2CH3 + H2O # 88.11 # 106.12
etanol av eten # C2H4 + H2O -> C2H5OH # 46.07 # 46.07
etanol av glukose # C6H12O6 -> 2 C2H5OH + 2 CO2 # 92.14 # 180.16
aspirin # C7H6O3 + C4H6O3 -> C9H8O4 + CH3COOH # 180.16 # 240.21
sykloheksen # C6H11OH -> C6H10 + H2O # 82.14 # 100.16
jern av malm # Fe2O3 + 3 CO -> 2 Fe + 3 CO2 # 111.70 # 243.72
ammoniakk # N2 + 3 H2 -> 2 NH3 # 34.06 # 34.06
kalsiumoksid # CaCO3 -> CaO + CO2 # 56.08 # 100.09
1,2-dibrometan # C2H4 + Br2 -> C2H4Br2 # 187.86 # 187.86
hydrogen av metan # CH4 + H2O -> CO + 3 H2 # 6.05 # 34.06`);
const atomO = (n, r) => { const [navn, l, p, t] = r.av(ATOM), x = +p / +t * 100; return reg(`{lilla:${kjem(l)}}\n\nHva er **atomøkonomien** for ${navn}?\n\nØnsket produkt: ${tall(+p, 2)} g. Alle reaktantene: ${tall(+t, 2)} g (per mol reaksjon).`, x, 3, "%", [["\\text{atomøkonomi} = \\frac{m(\\text{ønsket produkt})}{m(\\text{alle reaktantene})} \\cdot 100\\,\\%"], [`= \\frac{${tall(+p, 2)}}{${tall(+t, 2)}} \\cdot 100\\,\\% = ${gf(x, 3)}\\,\\%`]], { hel: true, hint: "Hvor stor del av massen du starter med, havner i det du vil ha?", t: x > 99 ? "Det er bare ett produkt, så alle atomene brukes." : "Resten av atomene havner i biproduktet.", kt: "atom" }); };
const serieO = (n, r) => { const k = r.hel(2, n < 4 ? 3 : 4), p = Array.from({ length: k }, () => r.hel(10, 19) * 5), x = p.reduce((a, y) => a * y / 100, 1) * 100; return reg(`En syntese har ${["", "", "to", "tre", "fire"][k]} trinn med utbytte ${og(p.map(y => y + " %"))}. Hva er det samlede utbyttet?`, x, 3, "%", [[p.map(y => tall(y / 100, 2)).join(" \\cdot ") + ` = ${gf(x / 100, 4)}`], [`${gf(x / 100, 4)} \\cdot 100\\,\\% = ${gf(x, 3)}\\,\\%`]], { hel: true, hint: "Hvert trinn beholder bare en del av det forrige. Gang delene med hverandre.", feil: [[p.reduce((a, y) => a + y, 0) / k, "Det er gjennomsnittet. Tapene samler seg opp, så delene må ganges."]], t: "Tapene samler seg opp for hvert trinn. Derfor er korte synteser best.", kt: "serie" }); };
lag({
  id: "kj2-syntese", navn: "Syntese og utbytte", ikon: "⚗️", om: "Planlegge en syntese, regne ut utbytte og vurdere hvor god den er.",
  forklar: () => [
    { t: "Lukten av banan, pære og ananas i godteri er ofte **estere** laget på fabrikk. Å bygge et bestemt stoff av andre stoffer heter **syntese**. En god syntese gir mye av det vi vil ha, lite avfall, og et rent produkt.", f: F.strek("etyletanoat", { navn: true, gruppe: true }) },
    { t: "En organisk reaksjon må ofte varmes lenge. Da ville reaktantene fordampet. Løsningen er **tilbakeløp** (refluks): dampen kjøles ned og drypper tilbake i kolben. Trykk på delene. Hvorfor må kjøleren være åpen i toppen?", f: F.bilde("refluks", { utforsk: true }) },
    { t: "Forestring er en **likevekt**, så vi får aldri alt. Men vi kan flytte den mot høyre: bruke for mye av den billigste reaktanten, eller fjerne vannet etter hvert. Syren er bare katalysator.", f: steg([[ktx("CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O"), "mer etanol eller mindre vann flytter likevekten mot høyre"]]) },
    { t: "**Teoretisk utbytte** er det vi ville fått hvis alt gikk perfekt. I virkeligheten blir noe igjen i kolben, noe reagerer til andre stoffer, og noe tapes når vi renser. **Prosentutbyttet** forteller hvor nær vi kom.", f: steg([["\\text{utbytte} = \\frac{\\text{faktisk masse}}{\\text{teoretisk masse}} \\cdot 100\\,\\%"]]) },
    { t: "Eksempel: 9,21 g etanol gir 13,2 g etyletanoat. Gå alltid **via mol**, aldri rett fra masse til masse.", f: steg([["n = \\frac{9,21\\text{ g}}{46,07\\text{ g/mol}} = 0,200\\text{ mol}"], ["m = 0,200 \\cdot 88,11 = 17,6\\text{ g}", "teoretisk utbytte"], ["\\frac{13,2}{17,6} \\cdot 100\\,\\% = 75,0\\,\\%"]]) },
    { t: "En reaksjon kan ha 100 % utbytte og likevel gi mye avfall. **Atomøkonomien** forteller hvor stor del av atomene som havner i produktet. Addisjoner er best: der går alt inn i produktet.", f: F.tabell([["Reaksjonstype", "Atomøkonomi"], ["addisjon", "100 %"], ["kondensasjon", "litt under 100 %"], ["eliminasjon og substitusjon", "ofte lavere"]]) },
    { t: "Har syntesen flere trinn, **ganges** utbyttene. Tre trinn med 80 % gir bare 51 %. Derfor leter kjemikere etter korte veier, og de gjør gjerne det dårligste trinnet tidlig, mens stoffene er billige.", f: steg([["0,80 \\cdot 0,80 \\cdot 0,80 = 0,51"]]) },
    { t: "Husk: gå via **mol**, finn teoretisk utbytte, og del det faktiske på det. Blir det over 100 %, er produktet ikke rent eller ikke tørt." }
  ],
  B: R`syntese # å lage et bestemt stoff av andre stoffer
teoretisk utbytte # massen vi ville fått hvis alt reagerte og ingenting gikk tapt
prosentutbytte # faktisk utbytte delt på teoretisk utbytte, i prosent
begrensende reaktant # stoffet som blir brukt opp først
tilbakeløp # koking der dampen kjøles og drypper tilbake i kolben
atomøkonomi # hvor stor del av massen til reaktantene som havner i produktet
bireaksjon # reaksjon som gir andre stoffer enn det vi vil ha
råprodukt # produktet før det er renset`,
  Q: R`1 # Hva betyr det at utbyttet er 80 %? # Vi fikk 80 % av det vi kunne fått # Produktet er 80 % rent | 80 % av kolben er full | Reaksjonen tok 80 % av tiden # Utbytte handler om mengde, ikke renhet. # Sammenlign med det teoretiske.
1 # Hva brukes kjøleren i et tilbakeløp til? # å gjøre dampen til væske igjen # å fryse produktet i kolben | å øke trykket i kolben | å filtrere ut vannet # Da kan vi varme lenge uten å miste reaktanter. # b:refluks
1 # Hva er riktig rekkefølge når vi regner ut teoretisk utbytte? # masse, mol, mol, masse # masse, masse, mol, mol | mol, masse, masse, mol | mol, mol, masse, masse # Fra masse til mol av reaktanten, så til mol av produktet, og til slutt til masse. # Reaksjonslikningen forteller om mol.
1 # Kan prosentutbyttet bli over 100 % for et rent, tørt produkt? # Nei, masse kan ikke oppstå # Ja, hvis reaksjonen er rask | Ja, med en god katalysator | Ja, hvis vi varmer lenge nok # Får vi over 100 %, er det vann eller andre stoffer i produktet, eller vi har veid feil. # Hva sier loven om massens bevaring?
2 # Hvorfor må toppen på en refluksoppsats være åpen? # Ellers kan trykket bli farlig høyt # Ellers slipper ikke lys inn | Ellers blir kjølevannet for kaldt | Ellers fordamper alt produktet # En lukket kolbe som varmes, kan sprekke. Kjøleren sørger for at dampen ikke slipper ut. # Hva skjer med en lukket beholder som varmes?
2 # Hvor skal kjølevannet inn i kjøleren? # nederst # øverst | midt på | begge steder samtidig # Da fylles kappen helt, og det kaldeste vannet møter dampen først. # Hvordan unngår vi luftlommer?
2 # Hva kan øke utbyttet i en forestring? # å bruke overskudd av alkoholen # å tilsette mer vann | å bruke mindre av begge | å stoppe før likevekt # Le Chateliers prinsipp: mer reaktant flytter likevekten mot produktene. # Hva flytter likevekten mot høyre?
2 # Hvilken reaksjonstype har alltid 100 % atomøkonomi? # addisjon # kondensasjon | eliminasjon | hydrolyse # Alle atomene i reaktantene havner i det ene produktet. # Hvor mange produkter blir det?
3 # Eleven regner ut 112 % utbytte. Hva er mest sannsynlig? # Produktet var ikke helt tørt # Reaksjonen gikk svært godt | Katalysatoren laget ekstra produkt | Reaktanten var begrensende # Vann eller løsemiddel har veid med. Tørk videre til massen er konstant. # Hva kan ha veid med?
3 # Hvorfor er det lurt å ha et trinn med lavt utbytte tidlig i en lang syntese? # Da går det til spille stoff som er billig ennå # Da blir det samlede utbyttet høyere i prosent | Da går alle de senere trinnene raskere | Da trengs det ingen rensing til slutt # Det samlede utbyttet er det samme, men et tap sent rammer stoff vi har brukt mye arbeid på. # Når er stoffet mest verdifullt?
3 # Hvorfor tilsettes noen dråper konsentrert syre i en forestring? # Den er katalysator # Den er en av reaktantene | Den gjør løsningen nøytral | Den kjøler ned blandingen # I tillegg binder konsentrert svovelsyre litt av vannet. # Blir syren brukt opp?
3 # Utbyttet er 90 %, men atomøkonomien er 40 %. Hva forteller det? # Reaksjonen lager mye biprodukt # Reaksjonen går for langsomt | Produktet er bare 40 % rent | Vi har regnet feil, de skal være like # Nesten alt reagerer slik vi vil, men over halvparten av massen havner i andre stoffer. # Hva måler hvert av tallene?
4 # Hvordan kan du flytte likevekten i en forestring uten å bruke mer av noen reaktant? # fjerne vannet etter hvert som det dannes # tilsette mer katalysator | bruke en større kolbe | røre raskere i blandingen # Når et produkt fjernes, må det dannes mer for å gjenopprette likevekten. # Hvilket produkt vil vi ikke ha?
4 # Et firma kan lage et stoff på to måter: A gir 95 % utbytte i fem trinn (hvert), B gir 85 % i to trinn (hvert). Hva gir høyest samlet utbytte? # A gir høyest # B gir høyest | de er like | det kan ikke regnes ut # 0,95⁵ = 0,77 og 0,85² = 0,72. B kan likevel være best hvis tid og løsemidler teller. # Regn ut 0,95⁵ og 0,85².
4 # Hvorfor kan ikke etyletanoat renses ved bare å fordampe væsken? # Etanol fordamper ved nesten samme temperatur # Etyletanoat er et fast stoff | Etansyre er en gass i romtemperatur | Esteren spaltes av luften # Etyletanoat koker ved 77 °C og etanol ved 78 °C. Etanol må vaskes ut med vann først. # Sammenlign kokepunktene.
4 # Hvilken opplysning mangler for å regne ut utbyttet: 5,0 g reaktant, 6,1 g produkt og reaksjonslikningen? # molare masser # temperaturen i kolben | hvor lang tid det tok | volumet av kolben # Uten molare masser kan vi ikke gå mellom masse og stoffmengde. # Hva trenger du for å gå fra gram til mol?
5 # To grupper lager samme ester. Gruppe 1 stopper etter 20 minutter og gruppe 2 etter 90. Gruppe 2 får høyere utbytte. Etter 180 minutter er utbyttet det samme som etter 90. Hva kan du slutte? # Likevekten var nådd innen 90 minutter # Katalysatoren var brukt opp etter 90 minutter | Esteren er blitt spaltet etter 90 minutter | Reaksjonen går fortere jo lenger den varer # Når utbyttet ikke øker lenger, er blandingen ved likevekt. # Hva betyr det at ingenting endrer seg?
5 # Hvordan kan du vise at tapet skjedde under rensingen og ikke i reaksjonen? # analysere råproduktet før rensing # veie reaktantene en gang til | måle temperaturen i kolben | gjenta rensingen med mer løsemiddel # Er det mye produkt i råproduktet, men lite etter rensing, vet du hvor det ble av. # Hva må du måle, og når?
5 # En syntese har to mulige begrensende reaktanter: 0,20 mol A og 0,30 mol B. Likningen er A + 2 B → C. Hvor mye C kan dannes? # 0,15 mol # 0,20 mol | 0,30 mol | 0,60 mol # 0,20 mol A trenger 0,40 mol B, men det er bare 0,30. B er begrensende: 0,30 : 2 = 0,15. # Hvem blir brukt opp først?`,
  T: [{ sp: "Hva skjer med utbyttet av ester i en forestring?", kurver: ["Øker", "Minker", "Er uendret"], hva: ["tiltak som øker utbyttet", "tiltak som minker utbyttet", "tiltak som ikke endrer utbyttet"], fra: 2, enkel: true, hint: "Bare det som flytter likevekten, endrer utbyttet når reaksjonen er ferdig.", ting: R`0 # overskudd av alkohol # Mer reaktant # 1
0 # fjerne vann underveis # Mindre produkt på høyre side # 1
0 # destillere av esteren etter hvert # Et produkt fjernes # 1
1 # tilsette vann # Mer produkt på høyre side flytter likevekten mot venstre # 1
1 # søle under filtrering # Noe går tapt # 1
1 # bireaksjoner som bruker opp alkohol # Mindre blir til ester # 1
2 # dobbelt så mye katalysator # Likevekten nås bare raskere # 1
2 # røre raskere etter at likevekten er nådd # Ingenting flyttes # 1
2 # koke lenger etter at likevekten er nådd # Ingenting flyttes # 1` }],
  K: R`2 # Sett trinnene i en syntese i rekkefølge. # planlegge og vurdere risiko | la stoffene reagere | skille ut råproduktet | rense produktet | kontrollere renheten | regne ut utbyttet # Du kan ikke rense før du har laget noe.
3 # Hvordan regner du ut prosentutbyttet? # finne stoffmengden av reaktanten | bruke forholdet i likningen | regne ut teoretisk masse av produktet | dele faktisk masse på teoretisk # Begynn med det du veide inn.`,
  S: R`1 # Prosentutbytte er faktisk delt på teoretisk # Prosentutbytte er teoretisk delt på faktisk
1 # Tilbakeløp hindrer at reaktantene fordamper bort # Tilbakeløp fjerner produktet etter hvert
2 # Over 100 % utbytte tyder på forurensning # Over 100 % utbytte tyder på en god reaksjon
3 # Utbytter i flere trinn ganges sammen # Utbytter i flere trinn legges sammen
3 # Addisjon har høy atomøkonomi # Eliminasjon har alltid 100 % atomøkonomi
4 # En katalysator endrer ikke utbyttet ved likevekt # En katalysator øker utbyttet ved likevekt
5 # Den begrensende reaktanten bestemmer teoretisk utbytte # Reaktanten med størst masse bestemmer teoretisk utbytte`,
  P: [["refluks", "kjoler apen ut inn drape damp kolbe blanding varme stativ"]], vP: 1.3, vekt: 5,
  E: [[1, 5, 3.6, utbO], [2, 5, 1.6, atomO], [3, 5, 1.6, serieO]]
});

/* ============================== RENSING OG RENHET ============================== */
const LSTOFF = [["KNO3", "kaliumnitrat"], ["KClO3", "kaliumklorat"], ["CuSO4", "kobbersulfat"], ["NH4Cl", "ammoniumklorid"]];
const omkO = (n, r) => { const [f, navn] = r.av(LSTOFF.filter(x => x[0] !== "KClO3")), hoy = r.av([50, 60, 70, 80]), lav = r.av([10, 20]), a = F.losetall(f, hoy), b = F.losetall(f, lav), v = n < 3 ? 100 : r.av([50, 150, 200, 250]), x = (a - b) * v / 100, fig = F.loselighet([f], { temp: hoy, les: f, punkt: [[lav, b]] }), ds = y => tall(y, y % 1 ? 1 : 0);
  if (n >= 4 && r.sjanse(.5)) { const m = rs(a * v / 100, 3); return reg(`${ds(m)} g ${navn} er løst i ${v} g vann ved ${hoy} °C, så løsningen er mettet. Den avkjøles til ${lav} °C, der ${ds(b)} g løses i 100 g vann.\n\nHvor mange prosent av stoffet får vi tilbake som krystaller?`, (m - b * v / 100) / m * 100, 3, "%", [[`\\text{løst ved ${lav} °C: } ${ds(b)}\\text{ g} \\cdot \\frac{${v}}{100} = ${tall(b * v / 100, 2)}\\text{ g}`], [`m(\\text{krystaller}) = ${ds(m)} - ${tall(b * v / 100, 2)} = ${tall(m - b * v / 100, 2)}\\text{ g}`], [`\\frac{${tall(m - b * v / 100, 2)}}{${ds(m)}} \\cdot 100\\,\\% = ${gf((m - b * v / 100) / m * 100, 3)}\\,\\%`]], { tol: .6, hint: "Det som fortsatt er løst i det kalde vannet, får vi ikke tilbake.", fig, t: "Noe går alltid tapt i den kalde løsningen.", kt: "omk2" }); }
  return reg(`En mettet løsning av ${navn} i **${v} g** vann avkjøles fra ${hoy} °C til ${lav} °C. I 100 g vann løses ${ds(a)} g ved ${hoy} °C og ${ds(b)} g ved ${lav} °C.\n\nHvor mye krystalliserer?`, x, 3, "g", [[`m = (${ds(a)} - ${ds(b)})\\text{ g} \\cdot \\frac{${v}}{100}`], [`= ${ds(rs(a - b, 6))}\\text{ g}${v === 100 ? "" : ` \\cdot ${tall(v / 100, 1)} = ${tall(x, 2)}\\text{ g}`}`]], { hel: true, tol: Math.max(.06, x * .006), hint: "Det som ikke lenger får plass i løsningen, blir til krystaller.", feil: [[a * v / 100, "Det er alt som var løst. Noe er fortsatt løst når det er kaldt."], [b * v / 100, "Det er det som fortsatt er løst."]], fig, t: "Differansen mellom det som kan løses varmt og kaldt, faller ut:", kt: "omk1" }); };
const SMP = rader(R`benzosyre # 122
acetanilid # 114
salisylsyre # 159
naftalen # 80
aspirin # 135
vanillin # 82
paracetamol # 169`).map(([s, t]) => [s, +t]);
const smpO = (n, r) => { const [s, t] = r.av(SMP), k = r.hel(0, 2), m = k === 0 ? [t - 1, t] : k === 1 ? [t - r.hel(9, 14), t - r.hel(4, 6)] : (() => { const u = r.av(SMP.filter(x => Math.abs(x[1] - t) > 15))[1]; return [u - 1, u]; })(), sv = ["det rene stoffet", "stoffet, men med urenheter", "et annet stoff"]; return { type: "valg", sp: `Vi tror vi har laget ${s}, som smelter ved ${t} °C. Prøven smelter mellom ${m[0]} og ${m[1]} °C. Hva har vi mest sannsynlig?`, valg: sv, svar: sv[k], hint: "Se på to ting: ligger intervallet riktig, og er det smalt?", losning: ["Smeltepunktet stemmer, og intervallet er smalt. Det tyder på et **rent** stoff.", "Urenheter gir **lavere** smeltepunkt og et **bredere** intervall.", "Intervallet er smalt, så stoffet er trolig rent, men det ligger på feil sted. Det er **et annet stoff**."][k] }; };
const KOKE = rader(R`propanon # 56
metanol # 65
heksan # 69
etyletanoat # 77
etanol # 78
vann # 100
toluen # 111
etansyre # 118
butan-1-ol # 118
pentan # 36
sykloheksanol # 161
dietyleter # 35`).map(([s, t]) => [s, +t]);
const kokO = (n, r) => { let l; do { l = r.trekk(KOKE, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); } while (l.some((x, i) => i && x[1] - l[i - 1][1] < 5)); if (n >= 3 && r.sjanse(.5)) { const [a, b] = l, stor2 = b[1] - a[1] >= 30; return { type: "valg", sp: `Vi vil skille ${a[0]} (${a[1]} °C) og ${b[0]} (${b[1]} °C) ved destillasjon. Hva passer best?`, valg: ["enkel destillasjon", "fraksjonert destillasjon"], svar: stor2 ? "enkel destillasjon" : "fraksjonert destillasjon", hint: "Er forskjellen mellom kokepunktene stor eller liten?", losning: stor2 ? `Forskjellen er ${b[1] - a[1]} °C. Da holder det med **enkel** destillasjon.` : `Forskjellen er bare ${b[1] - a[1]} °C. Vi trenger en **fraksjoneringskolonne**, der dampen kondenserer og fordamper mange ganger.` }; } return { type: "rekke", sp: `Blandingen destilleres. I hvilken rekkefølge kommer stoffene over?\n\n${l.slice().sort((a, b) => a[0] < b[0] ? -1 : 1).map(x => `${x[0]}: ${x[1]} °C`).join("\n")}`, svar: l.map(x => x[0]), hint: "Stoffet med lavest kokepunkt fordamper lettest.", losning: "Det som koker ved lavest temperatur, kommer først over i forlaget." }; };
const renO = (n, r) => { const [navn, M] = r.av([["aspirin", 180.16], ["benzosyre", 122.12], ["salisylsyre", 138.12]]), c = r.av([.1, .05, .2]), ren = r.des(82, 99, 1), V = r.des(8, 24, 2), nn = c * V / 1000, m = rs(nn * M / ren * 100, 3), x = nn * M / m * 100; return reg(`En prøve på ${gd(m, 3)} g uren ${navn} titreres med ${gd(c, 3)} mol/L NaOH. Det går med ${tall(V, 2)} mL. ${stor(navn)} gir fra seg ett proton ved titreringen, og *M* = ${tall(M, 2)} g/mol.\n\nHva er renheten i masseprosent?`, x, 3, "%", [[`n(\\text{NaOH}) = ${gd(c, 3)} \\cdot ${tall(V / 1000, 5)} = ${gf(nn, 4)}\\text{ mol}`, "like mye som syren"], [`m(\\text{${navn}}) = ${gf(nn, 4)} \\cdot ${tall(M, 2)} = ${gf(nn * M, 4)}\\text{ g}`], [`\\frac{${gf(nn * M, 4)}}{${gd(m, 3)}} \\cdot 100\\,\\% = ${gf(x, 3)}\\,\\%`]], { tol: .6, hint: "Finn stoffmengden NaOH. Den er lik stoffmengden syre.", kt: "ren" }); };
const ekO = (n, r) => { const K = r.hel(2, 6), m = r.des(1, 8, 1), to = r.sjanse(.5), ett = m / (1 + K), t2 = m / (1 + K / 2) ** 2; return reg(`${tall(m, 1)} g av et stoff er løst i 100 mL vann. Det løser seg ${K} ganger bedre i et organisk løsemiddel, altså er $K_D = \\frac{c(\\text{organisk})}{c(\\text{vann})} = ${K}$.\n\nVi rister med ${to ? "**to porsjoner på 50 mL**" : "**én porsjon på 100 mL**"}. Hvor mye er igjen i vannet?`, to ? t2 : ett, 3, "g", to ? [["\\frac{m(\\text{vann})}{m(\\text{før})} = \\frac{V_v}{V_v + K_D \\cdot V_o}", "andelen som blir igjen hver gang"], [`= \\frac{100}{100 + ${K} \\cdot 50} = ${gf(1 / (1 + K / 2), 4)}`], [`${tall(m, 1)}\\text{ g} \\cdot ${gf(1 / (1 + K / 2), 4)}^2 = ${gf(t2, 3)}\\text{ g}`]] : [["\\frac{m(\\text{vann})}{m(\\text{før})} = \\frac{V_v}{V_v + K_D \\cdot V_o}", "andelen som blir igjen i vannet"], [`= \\frac{100}{100 + ${K} \\cdot 100} = ${gf(1 / (1 + K), 4)}`], [`${tall(m, 1)}\\text{ g} \\cdot ${gf(1 / (1 + K), 4)} = ${gf(ett, 3)}\\text{ g}`]], { hel: true, tol: Math.max(.006, (to ? t2 : ett) * .01), hint: "Kall mengden i vannet *x*. Resten er i det organiske laget.", feil: [[to ? ett : m / K, to ? "Det er svaret for én porsjon på 100 mL. To små porsjoner tar ut mer." : "Husk at alt fordeler seg på begge lagene: *K* deler i det organiske og 1 del i vannet."]], t: to ? `Med én porsjon på 100 mL ville ${gd(ett, 3)} g vært igjen. **To små porsjoner er bedre enn én stor.**` : `Med to porsjoner på 50 mL ville bare ${gd(t2, 3)} g vært igjen.`, kt: "ekstr" }); };
lag({
  id: "kj2-renhet", navn: "Rensing og renhet", ikon: "💎", om: "Rense et produkt og finne ut hvor rent det ble.",
  forklar: () => [
    { t: "Råproduktet fra en syntese er som kaffe med grut i: det vi vil ha, er der, men blandet med annet. Vi skiller stoffer ved å bruke noe som er **forskjellig** mellom dem: kokepunkt, løselighet eller hvor godt de fester seg.", f: F.tabell([["Metode", "Bruker forskjell i"], ["destillasjon", "kokepunkt"], ["omkrystallisering", "løselighet ved ulik temperatur"], ["ekstraksjon", "løselighet i to væsker"], ["kromatografi", "hvor godt stoffene fester seg"]]) },
    { t: "**Omkrystallisering** renser faste stoffer. De fleste stoffer løser seg bedre varmt enn kaldt. Vi løser alt i så lite varmt løsemiddel som mulig og kjøler sakte. Det rene stoffet blir krystaller, og urenhetene blir igjen i væsken. Trykk på trinnene.", f: F.bilde("krystallisering", { utforsk: true }) },
    { t: "Løselighetskurven viser hvor mye vi får. 100 g vann løser 110 g KNO₃ ved 60 °C, men bare 32 g ved 20 °C. Da må 78 g ut av løsningen. NaCl har nesten flat kurve, så det kan ikke renses på denne måten.", f: F.loselighet(["KNO3", "NaCl"], { temp: 60, les: "KNO3", punkt: [[20, F.losetall("KNO3", 20)]], maks: 160 }) },
    { t: "Krystallene samles med **sugfilter**. Vannstrålen gir lavt trykk i kolben, så væsken suges fort gjennom. Skyll med litt *iskaldt* løsemiddel. Varmt løsemiddel ville løst opp produktet igjen. Trykk på delene.", f: F.bilde("sugfilter", { utforsk: true }) },
    { t: "Væsker renses ofte med **destillasjon**. Stoffet med lavest kokepunkt kommer først over. Følg med på termometeret: når temperaturen står stille, er det ett stoff som koker. Er kokepunktene nære hverandre, trengs en fraksjoneringskolonne.", f: F.bilde("destillasjonsoppsett", { utforsk: true }) },
    { t: "**Ekstraksjon** er å riste løsningen med en væske som ikke blander seg med vann. Upolare stoffer går over i den organiske væsken, og salter og syrer blir i vannet. Flere små porsjoner tar ut mer enn én stor.", f: F.flyt(["rist forsiktig, slipp ut trykk", "la lagene skille seg", "tapp ut det nederste laget", "gjenta med nytt løsemiddel"]) },
    { t: "Ble det rent? Et rent fast stoff smelter i et **smalt** intervall, på riktig sted. Urenheter forstyrrer krystallen, så smeltepunktet blir **lavere** og intervallet **bredere**.", f: F.tabell([["Prøve", "Smelter ved", "Tolkning"], ["1", "121–122 °C", "ren benzosyre"], ["2", "112–118 °C", "uren"]]) },
    { t: "Husk: finn en **egenskap som er forskjellig**, og bruk den til å skille. Rensing koster alltid litt produkt, så du må velge mellom høyt utbytte og høy renhet." }
  ],
  B: R`omkrystallisering # løse et stoff varmt og la det bli til krystaller igjen når det kjøles
sugfiltrering # filtrering der lavt trykk suger væsken gjennom
filtrat # væsken som har gått gjennom filteret
destillat # væsken som samles opp etter destillasjon
ekstraksjon # å trekke et stoff over i en annen væske
fraksjonert destillasjon # destillasjon med kolonne for væsker med nesten samme kokepunkt
smelteintervall # temperaturene fra prøven begynner å smelte til alt er flytende
tørkemiddel # vannfritt salt som binder vann i en organisk væske`,
  Q: R`1 # Hva utnytter destillasjon? # ulikt kokepunkt # ulik farge | ulik tetthet | ulikt smeltepunkt # Stoffet med lavest kokepunkt fordamper mest og kommer over først. # Hva må til for at en væske skal bli til damp? # b:destillasjonsoppsett
1 # Hvordan smelter et urent stoff sammenlignet med det rene? # lavere og over et bredere intervall # høyere og over et bredere intervall | høyere og over et smalere intervall | ved nøyaktig samme temperatur # Urenheter forstyrrer mønsteret i krystallen. # Tenk på salt på en isete vei.
1 # Hvor er produktet etter sugfiltrering av krystaller? # på filterpapiret # i kolben under | i slangen | i vannstrålen # Væsken (filtratet) går gjennom, og krystallene blir igjen. # Hva slipper gjennom et filter? # b:sugfilter
1 # Hvorfor er omkrystallisering dårlig egnet for NaCl i vann? # Løseligheten er nesten den samme ved alle temperaturer # NaCl løser seg ikke i vann | NaCl smelter i varmt vann | NaCl reagerer med vannet # Det faller nesten ingenting ut når løsningen kjøles. # Se på kurven til NaCl. # b:krystallisering
2 # Hvorfor bruker vi så lite varmt løsemiddel som mulig? # Ellers blir for mye av stoffet igjen i løsningen # Ellers koker løsemiddelet over | Ellers løser ikke urenhetene seg | Ellers blir krystallene for store # Jo mer løsemiddel, jo mer stoff er fortsatt løst når det er kaldt. # Hva skjer med stoffet i den kalde væsken?
2 # Hvorfor skyller vi krystallene med kaldt løsemiddel? # Kaldt løser opp minst av produktet # Kaldt tørker krystallene raskere | Kaldt gjør krystallene større | Kaldt fjerner filterpapiret # Vi vil bare fjerne den urene væsken på overflaten. # Hva skjer hvis vi bruker varmt?
2 # Hvor skal termometerkulen være i en destillasjon? # ved utløpet til kjøleren # nede i væsken | inne i forlaget | utenfor kolben # Da måler vi temperaturen i den dampen som går over. # Hvilken temperatur er vi interessert i? # b:destillasjonsoppsett
2 # Hva gjør et tørkemiddel som vannfritt magnesiumsulfat? # binder vann i den organiske væsken # fordamper det organiske løsemiddelet | gjør produktet surt | feller ut produktet # Saltet tar opp vannet som krystallvann og filtreres fra. # Hva betyr vannfritt?
3 # Hvorfor bør en varm løsning kjøles sakte? # Store krystaller stenger ute urenheter # Små krystaller er rene, men vanskelige å se | Løsningen kan fryse til is | Ellers fordamper produktet # Når krystallene vokser fort, blir urenheter fanget inni dem. # Hva kan bli med når det går fort?
3 # Etter omkrystallisering er utbyttet lavere, men smeltepunktet høyere. Hva forteller det? # Produktet er blitt renere # Noe av produktet er brutt ned | Det er mer vann i produktet | Et nytt stoff er dannet # Vi mistet litt produkt i væsken, men også urenhetene. # Hva gjør urenheter med smeltepunktet?
3 # Råproduktet av en ester inneholder litt etansyre. Hvordan fjernes syren enklest? # vaske med natriumhydrogenkarbonatløsning # filtrere blandingen | tilsette mer etansyre | fryse blandingen # Syren blir til etanat, som løser seg i vann. Esteren blir i det organiske laget. # Gjør syren om til et ion.
3 # Hva er fordelen med lavt trykk når vi destillerer et stoff med høyt kokepunkt? # Stoffet koker ved lavere temperatur # Stoffet koker ved høyere temperatur | Destillatet blir varmere | Vi trenger ikke kjøler # Da unngår vi at stoffet brytes ned av varmen. # Hvordan henger trykk og kokepunkt sammen?
4 # En elev får et smelteintervall på 118–121 °C for benzosyre (122 °C) som ikke er helt tørr. Hva bør eleven gjøre først? # tørke prøven og måle på nytt # kaste prøven og begynne på nytt | omkrystallisere fem ganger | øke temperaturen raskere # Vann er også en urenhet og senker smeltepunktet. # Hva er den enkleste forklaringen?
4 # Hvorfor er det lurt å måle smeltepunktet til en blanding av produktet og kjent rent stoff? # Synker det ikke, er stoffene de samme # Da blir produktet renere av seg selv | Da kan vi regne ut utbyttet | Da slipper vi å varme sakte # Er det to ulike stoffer med samme smeltepunkt, vil blandingen smelte lavere. # Hva gjør et fremmed stoff med smeltepunktet?
4 # Du har en blanding av sand, salt og jod (jod løser seg i heksan). Hva kan du gjøre først for å skille ut jodet? # riste med heksan og helle av # tilsette vann og filtrere | destillere sanden | bruke en magnet # Verken sand eller salt løser seg i heksan. # Hva er spesielt med jod?
4 # Kravet er 99,5 % renhet for et legemiddel, men 95 % holder for et rensemiddel. Hvorfor er det slik? # Urenheter kan skade pasienten # Rene stoffer er billigst å lage | Rensemidler er ikke kjemikalier | Legemidler må ha et høyt kokepunkt # Rensing koster tid, energi og produkt, så vi renser så mye som bruken krever. # Hva skal stoffene brukes til?
5 # Etter to omkrystalliseringer er smeltepunktet det samme som etter én. Hva bør du gjøre? # stoppe, for stoffet er rent nok # omkrystallisere til intervallet er null | blande inn mer råprodukt | bytte til et varmere løsemiddel # Flere runder gir bare lavere utbytte. # Hva vinner du på en runde til?
5 # Termometeret i en destillasjon står stille på 78 °C, stiger så til 100 °C og står stille igjen. Hva har skjedd? # først kom etanol, så vann # først kom vann, så etanol | destillatet begynte å koke | kjøleren sluttet å virke # To flate områder betyr to stoffer med hvert sitt kokepunkt. # Hvilke stoffer koker ved de temperaturene?
5 # Du skal rense et fast stoff og kan velge løsemiddel. Hvilket er best? # løser 60 g varmt og 3 g kaldt # løser 60 g varmt og 50 g kaldt | løser 4 g varmt og 3 g kaldt | løser 90 g varmt og 80 g kaldt # Da får du tilbake 57 av 60 g, altså 95 %. # Regn ut hvor stor del som blir til krystaller.`,
  T: [{ sp: "Hvilken metode passer best for å skille stoffene?", kurver: ["Filtrering", "Destillasjon", "Ekstraksjon"], hva: ["filtrering", "destillasjon", "ekstraksjon"], enkel: true, hint: "Er noe fast? Er det to væsker som blander seg? Eller skal et løst stoff over i en annen væske?", ting: R`0 # krystaller av aspirin i kaldt vann # Krystallene er faste # 1
0 # bunnfall av bariumsulfat i en løsning # Bunnfallet er fast # 1
0 # tørkemiddel i en ester # Saltet er fast # 1
1 # etanol og vann etter gjæring # To væsker som blander seg, med ulikt kokepunkt # 1
1 # propanon og toluen # Kokepunktene er 56 og 111 °C # 1
1 # ferskvann fra sjøvann # Bare vannet fordamper # 1
2 # koffein fra te over i et organisk løsemiddel # Koffein løser seg bedre i det organiske laget # 1
2 # etansyre ut av en ester med basisk vann # Syren går over i vannet som ion # 1
2 # jod fra vann over i heksan # Jod er upolart # 1` }],
  K: R`1 # Sett trinnene i en omkrystallisering i rekkefølge. # løs stoffet i litt varmt løsemiddel | filtrer den varme løsningen | avkjøl sakte | samle krystallene og tørk dem # Løs først, kjøl etterpå.
2 # Hva gjør du når du skal sjekke om et fast produkt er rent? # tørk prøven | varm sakte nær smeltepunktet | les av når det begynner og slutter å smelte | sammenlign med tabellen # En våt prøve gir feil svar.
3 # Sett arbeidet med å rense en ester i rekkefølge. # vask med hydrogenkarbonat for å fjerne syre | skill lagene | tørk med vannfritt salt | filtrer fra saltet | destiller esteren # Vannet må bort før destillasjonen.`,
  S: R`1 # Urenheter senker smeltepunktet # Urenheter øker smeltepunktet
1 # Stoffet med lavest kokepunkt destillerer først # Stoffet med høyest kokepunkt destillerer først
2 # Vi bruker så lite varmt løsemiddel som mulig # Vi bruker så mye varmt løsemiddel som mulig
3 # Flere små ekstraksjoner er bedre enn én stor # Én stor ekstraksjon er bedre enn flere små
4 # Rensing gir ofte lavere utbytte # Rensing gir alltid høyere utbytte
5 # To rene stoffer kan ha samme smeltepunkt # Et smeltepunkt er nok til å bevise hvilket stoff det er`,
  P: [["krystallisering", "los filtrer kjol samle"], ["sugfilter", "trakt krystaller papir pakning kolbe filtrat slange pumpe"], ["destillasjonsoppsett", "termometer damp kolbe varme kjoler inn ut destillat"]], vP: 2.2, vekt: 5,
  E: [[1, 5, 2, omkO], [1, 5, 1.4, smpO], [1, 5, 1.4, kokO], [3, 5, 1.4, renO], [4, 5, 1.2, ekO]]
});

/* ============================== KROMATOGRAFI ============================== */
const rfPl = r => { const N = r.trekk(["A", "B", "C", "D"], 3).sort(), fr = r.av([5, 8, 10]), alle = []; while (alle.length < 3) { const d = r.hel(fr === 5 ? 3 : 4, fr * 5 - 3) / 5; if (alle.every(x => Math.abs(x - d) >= .16 * fr)) alle.push(d); } return { fr, prover: N.map((x, i) => [x, alle[i]]) }; };
const rfO = (n, r) => { const p = rfPl(r), [a, da] = r.av(p.prover), rf = da / p.fr; if (n < 3 || r.sjanse(.45)) return reg(`Hva er $R_f$ for stoff **${a}**? Les av avstandene på platen.`, rf, "d2", "", [["R_f = \\frac{\\text{avstanden til flekken}}{\\text{avstanden til væskefronten}}"], [`= \\frac{${tall(da, 1)}\\text{ cm}}{${tall(p.fr, 1)}\\text{ cm}} = ${tall(rf, 2)}`]], { tol: .025, hint: "Mål begge avstandene fra startlinjen.", feil: [[p.fr / da, "Du har snudd brøken. $R_f$ er alltid mellom 0 og 1."]], fig: F.tynnsjikt({ prover: p.prover.map(([x, d]) => [x, [d / p.fr]]), front: p.fr }), kt: "rf" });
  const m = r.trekk(p.prover, 2), navn = m.map(x => x[0]).sort(), par = (x, y) => [x, y].sort().join(" og "), u = p.prover.map(x => x[0]), valg = [par(u[0], u[1]), par(u[0], u[2]), par(u[1], u[2]), `${u.slice(0, 2).join(", ")} og ${u[2]}`]; return { type: "valg", sp: "Hva inneholder prøven **X**?", fig: F.tynnsjikt({ prover: [...p.prover.map(([x, d]) => [x, [d / p.fr]]), ["X", m.map(x => x[1] / p.fr)]], front: p.fr, linjal: false }), valg, svar: par(...navn), hint: "Flekker i samme høyde har samme $R_f$.", losning: `X har to flekker. De er i samme høyde som **${navn[0]}** og **${navn[1]}**.` }; };
const POLR = rader(R`heksan # 1 # Det har bare C og H og fester seg nesten ikke til den polare silikaen.
toluen # 2 # Det er nesten upolart.
etyletanoat # 3 # Estergruppen er litt polar.
propanon # 4 # C=O-gruppen er polar.
butan-1-ol # 5 # OH-gruppen gir hydrogenbinding til silikaen.
etansyre # 6 # Karboksylgruppen binder seg sterkt til silikaen.`).map(([s, p, f]) => [s, +p, f]);
const polKr = (n, r) => { const l = r.trekk(POLR, 3).sort((a, b) => a[1] - b[1]); return r.sjanse(.5) ? { type: "valg", sp: `Stoffene ${og(l.map(x => x[0]).sort())} settes på en silikaplate. Hvilket går **lengst**?`, valg: r.bland(l.map(x => x[0])), svar: l[0][0], hint: "Silika er polar. Hva fester seg dårligst?", losning: l[0][2] } : { type: "rekke", sp: "En søyle med silika brukes til å skille stoffene. Sett dem i rekkefølgen de kommer ut, **først til sist**.", svar: l.map(x => x[0]), hint: "Det som fester seg dårligst til den polare silikaen, kommer først ut.", losning: "De minst polare følger det organiske løsemiddelet. De mest polare holdes igjen." }; };
const gcO = (n, r) => { const N = r.trekk(["etanol", "propan-1-ol", "butan-1-ol", "etyletanoat", "toluen"], 3), t = [r.des(1.4, 2.2, 1), r.des(3.1, 4, 1), r.des(5.2, 6.4, 1)], A = [0, 0, 0].map(() => r.hel(6, 30) * 4), h = Math.max(...A), sum = A.reduce((a, b) => a + b), i = r.hel(0, 2), fig = F.kromatogram(N.map((x, j) => [["A", "B", "C"][j], t[j], A[j] / h * 100, .16]), { til: 8, tall: true });
  if (n < 3 && r.sjanse(.6)) { const tab = N.map((x, j) => `${x}: ${tall(t[j], 1)} min`).sort().join("\n"); return { type: "valg", sp: `Vi har målt de rene stoffene for seg:\n\n${tab}\n\nHvilket stoff gir toppen **${"ABC"[i]}**?`, fig, svar: N[i], feil: N.filter(x => x !== N[i]), hint: "Les av retensjonstiden til toppen.", losning: `Toppen **${"ABC"[i]}** kommer etter ${tall(t[i], 1)} min, som er retensjonstiden til **${N[i]}**.` }; }
  return reg(`Arealet under toppene er A: ${A[0]}, B: ${A[1]} og C: ${A[2]}. Regn med at detektoren er like følsom for alle. Hvor mange prosent av blandingen er stoff **${"ABC"[i]}**?`, A[i] / sum * 100, 3, "%", [[`\\text{sum} = ${A.join(" + ")} = ${sum}`], [`\\frac{${A[i]}}{${sum}} \\cdot 100\\,\\% = ${gf(A[i] / sum * 100, 3)}\\,\\%`]], { fig, tol: .15, hint: "Del arealet på summen av arealene.", kt: "gc" }); };
const stdO = (n, r) => { const a = r.hel(12, 48) * 5, c = r.des(.1, .9, 2), A = Math.round(a * c * 10) / 10, l = [.2, .4, .6, .8, 1].map(x => [x, Math.round(a * x)]), sv = A / a; return reg(`Vi måler toppene til kjente løsninger av koffein:\n\n${l.map(([x, y]) => `${tall(x, 1)} g/L gir arealet ${y}`).join("\n")}\n\nEn prøve gir arealet ${tall(A, 1)}. Hva er konsentrasjonen?`, sv, 2, "g/L", [[`\\text{stigningstall} = \\frac{${l[4][1]}}{1,0\\text{ g/L}} = ${a}\\text{ per g/L}`, "arealet er proporsjonalt med konsentrasjonen"], [`c = \\frac{${tall(A, 1)}}{${a}} = ${gf(sv, 2)}\\text{ g/L}`]], { hel: true, tol: .012, hint: "Finn hvor stort arealet er per g/L. Del så arealet til prøven på det.", fig: F.graf({ x: [0, 1.2], y: [0, Math.ceil(a * 1.2 / 50) * 50], steg: .2, stegY: a > 150 ? 50 : 25, h: 210, tallvis: true, xnavn: "g/L", ynavn: "areal", f: [{ f: x => a * x, farge: "bla", fra: 0, til: 1.1 }], punkt: l.map(([x, y]) => ({ x, y })) }), kt: "std" }); };
lag({
  id: "kj2-kromatografi", navn: "Kromatografi", ikon: "🌈", om: "Skille stoffer i en blanding, og finne ut hva og hvor mye det er av hvert.",
  forklar: () => [
    { t: "Skriv med svart tusj på et kaffefilter og la vann trekke opp. Det svarte deler seg i blått, rødt og gult! Fargene følger vannet ulikt godt. Det er **kromatografi**, og det kan du trygt prøve hjemme med vann, filter og vannbasert tusj." },
    { t: "All kromatografi har to deler. Den **stasjonære fasen** står stille, og den **mobile fasen** beveger seg. Hvert stoff veksler mellom å henge fast og bli dratt med. Det som henger mest fast, går saktest.", f: F.flyt(["blandingen settes på", "noen stoffer følger væsken", "andre henger igjen", "stoffene er skilt"], { farger: ["bla", "gronn", "oransje", "lilla"] }) },
    { t: "**Tynnsjikt** (TLC) er raskest. Platen har et lag silika, som er polart. Polare stoffer fester seg, og upolare går langt. Trykk på delene, og finn ut hvorfor startlinjen må være *over* væsken.", f: F.bilde("tynnsjikt", { utforsk: true }) },
    { t: "Hvor langt et stoff går, avhenger av hvor lenge platen står. Derfor bruker vi **forholdet** $R_f$: avstanden til flekken delt på avstanden til væskefronten. Her har A gått 2,4 cm av 8,0 cm, så $R_f$ = 0,30. Og X må være en blanding av A og B.", f: F.tynnsjikt({ prover: [["A", [.3]], ["B", [.65]], ["X", [.3, .65]]], front: 8 }) },
    { t: "Vil vi ha tak i stoffene, bruker vi en **kolonne**. Det er samme idé, men væsken renner nedover, og hvert stoff kommer ut for seg og samles i eget glass.", f: F.bilde("kolonnekromatografi", { utforsk: true }) },
    { t: "I **gasskromatografi** (GC) er den mobile fasen en gass, og kolonnen er ofte 30 meter lang og tynn som en snor. Stoffene må kunne fordampe uten å gå i stykker. Tåler de ikke det, brukes væske under høyt trykk (**HPLC**).", f: F.bilde("gasskromatograf", { utforsk: true }) },
    { t: "Resultatet er et **kromatogram**. **Retensjonstiden** forteller *hvilket* stoff det kan være, når vi sammenligner med et kjent stoff. **Arealet** under toppen forteller *hvor mye* det er.", f: F.kromatogram([["etanol", 2.1, 100], ["propan-1-ol", 3.9, 40]], { til: 6, tall: true }) },
    { t: "Husk: hva som skiller, er **hvor godt stoffene fester seg**. $R_f$ og retensjonstid sier hva det *kan* være, og areal sier hvor mye. Sikker blir du først når du sammenligner med et kjent stoff under like forhold." }
  ],
  B: R`stasjonær fase # det som står stille i kromatografien, for eksempel silika
mobil fase # væsken eller gassen som beveger seg og drar med stoffene
$R_f$-verdi # avstanden til flekken delt på avstanden til væskefronten
retensjonstid # tiden et stoff bruker gjennom kolonnen
kromatogram # graf som viser signalet fra detektoren over tid
eluering # å skylle stoffene ut av kolonnen med den mobile fasen
HPLC # væskekromatografi med høyt trykk
standardkurve # graf laget av kjente løsninger, som brukes til å finne en ukjent mengde`,
  Q: R`1 # Hva er felles for all kromatografi? # én fase står stille og én beveger seg # stoffene må ha farge | stoffene må varmes til gass | det må brukes silika # Stoffene skilles fordi de fordeler seg ulikt mellom de to fasene. # Tenk på papiret og vannet.
1 # Hva forteller arealet under en topp i et kromatogram? # hvor mye det er av stoffet # hvor tungt stoffet er | hvilket kokepunkt stoffet har | hvor gammel prøven er # Tiden sier hvilket stoff, og arealet sier hvor mye. # Større topp, mer …?
1 # Hva kan $R_f$-verdien aldri være? # større enn 1 # mindre enn 0,5 | lik 0,5 | større enn 0,1 # Et stoff kan ikke gå lenger enn væsken som drar det med seg. # Hva er det lengste flekken kan gå?
1 # Hva er den mobile fasen i gasskromatografi? # en gass, for eksempel helium # flytende vann | silika | belegget i kolonnen # Bæregassen må ikke reagere med stoffene. # Navnet på metoden røper det. # b:gasskromatograf
2 # Hvorfor tegner vi startlinjen med blyant og ikke penn? # Blekket ville fulgt med væsken # Blyant synes bedre på platen | Blyant gjør platen polar | Penn lager hull i silikaen # Grafitt løser seg ikke i løsemiddelet. # Hva skjer med tusj på vått papir?
2 # Hvorfor må startlinjen være over væsken i karet? # Ellers løser prøvene seg ut i karet # Ellers trekker ikke væsken oppover | Ellers fordamper prøvene | Ellers blir platen for tung # Prøvene må dras med oppover platen, ikke vaskes av. # Hva skjer med en flekk under vann? # b:tynnsjikt
2 # Hvorfor settes det lokk på karet? # Lufta inni blir mettet med damp # Prøvene skal holde seg varme | Platen må ha mørke | Trykket må være høyt # Da fordamper ikke væsken fra platen, og fronten blir jevn. # Hva skjer med løsemiddelet på platen? # b:tynnsjikt
2 # Hvordan kan vi se fargeløse stoffer på en tynnsjiktplate? # med UV-lys eller et fargestoff # ved å vente til dagen etter | med en magnet | ved å veie platen # Mange plater lyser grønt i UV, og stoffene blir mørke flekker. # Hva kan gjøre noe usynlig synlig?
3 # Et stoff er mer polart enn et annet. Hva skjer på en silikaplate? # Det går kortest # Det går lengst | Det går like langt | Det går nedover # Silika er polar og holder igjen polare stoffer. # Likt fester seg til likt.
3 # Løsemiddelet byttes med et mer polart. Hva skjer med $R_f$ på silika? # Den øker for de fleste stoffer # Den minker for de fleste stoffer | Den er den samme | Den blir alltid 1 # Løsemiddelet konkurrerer om plassen på silikaen og drar stoffene med seg. # Hvem vinner kampen om silikaen?
3 # Hvorfor kan ikke glukose analyseres direkte med gasskromatografi? # Det brytes ned før det fordamper # Det er for upolart | Det er allerede en gass | Det har for lav molar masse # Glukose har mange OH-grupper og sterke krefter mellom molekylene. HPLC passer bedre. # Hva må stoffet tåle i en GC?
3 # To stoffer har samme $R_f$. Hva kan vi si? # De kan være det samme stoffet # De er helt sikkert samme stoff | De er helt sikkert ulike stoffer | De har samme molare masse # Ulike stoffer kan ha samme verdi. Prøv et annet løsemiddel. # Er samme høyde et bevis?
4 # To topper i et kromatogram overlapper. Hva er et godt tiltak i GC? # la temperaturen i ovnen stige saktere # sprøyte inn en større prøve | bruke en kortere kolonne | øke farten på gassen mye # Da får stoffene bedre tid til å skille lag. En lengre kolonne hjelper også. # Hva gir stoffene mer tid sammen med kolonnen?
4 # En tynnsjiktplate viser én lang stripe i stedet for en flekk. Hva er mest sannsynlig? # Det ble satt på for mye prøve # Det er bare ett stoff | Platen sto for kort | Væskefronten ble ikke merket # En overfylt flekk drar seg utover. Fortynn prøven. # Hva skjer når det er for mye stoff på ett sted?
4 # Hvorfor lages en standardkurve på nytt for hver måleserie? # Detektoren kan ha endret følsomhet # Konsentrasjonene i standardene øker | Stoffet blir et annet over tid | Retensjonstiden må bli null # Vi sammenligner prøve og standard under like forhold. # Hva kan endre seg fra dag til dag?
4 # Hvordan kan GC brukes i en dopingprøve? # retensjonstid sammenlignes med kjent stoff, og massespekteret bekrefter # arealet viser hvilket stoff det er | fargen på toppen viser stoffet | den høyeste toppen er alltid doping # GC koblet til MS gir både tid og «fingeravtrykk». # Hva trengs for å være sikker?
5 # En plate viser at produktet i en syntese har én flekk, mens reaktanten har en annen. Etter 30 minutter viser prøven begge flekkene. Hva betyr det? # reaksjonen er ikke ferdig # produktet er brutt ned | platen er brukt feil | reaktanten er uren # Det er både reaktant og produkt i kolben. Vent og prøv igjen. # Hva er i kolben nå?
5 # Et stoff har retensjonstid 4,2 min mandag og 4,6 min tirsdag. Hva bør du sjekke først? # temperaturen og gassfarten # fargen på prøven | massen til kolonnen | arealet under toppen # Lavere temperatur eller saktere gass gir lengre tid. Kjør et kjent stoff til sammenligning. # Hva bestemmer hvor lang tid stoffet bruker?
5 # Vi vil vite hvor mye koffein det er i te, men detektoren er dobbelt så følsom for koffein som for teobromin. Hva må vi gjøre? # lage en standardkurve for koffein # sammenligne arealene direkte | bruke toppen med lengst tid | doble alle arealene # Arealer kan bare sammenlignes direkte når stoffene gir like stort signal. # Når kan du ikke stole på areal-prosenten?`,
  T: [{ sp: "Hva forteller $R_f$ eller retensjonstiden, og hva forteller arealet?", sort: "Hva bruker vi til å svare på spørsmålet?", kurver: ["Retensjonstiden", "Arealet under toppen"], enkel: true, hint: "Tid sier hva. Areal sier hvor mye.", ting: R`0 # Hvilket stoff kan det være? # Tiden sammenlignes med et kjent stoff # 1
0 # Hvilket stoff fester seg best i kolonnen? # Det som fester seg best, bruker lengst tid # 1
0 # Er toppene fra de samme stoffene i to prøver? # Samme tid tyder på samme stoff # 1
0 # Hvilket stoff kom ut først? # Kortest tid # 1
1 # Hvor mange prosent er det av hvert stoff? # Arealene sammenlignes # 1
1 # Er det mer koffein i kaffen enn i teen? # Større areal betyr mer stoff # 1
1 # Hva er konsentrasjonen, lest fra standardkurven? # Arealet leses inn på kurven # 1
1 # Hvor uren er prøven? # Små topper viser hvor mye det er av urenhetene # 1` }, { sp: "Hvilken metode passer best?", kurver: ["Tynnsjikt (TLC)", "Gasskromatografi (GC)", "HPLC"], hva: ["tynnsjikt", "gasskromatografi", "HPLC"], enkel: true, fra: 3, hint: "Er det en rask sjekk? Kan stoffet fordampe uten å ødelegges?", ting: R`0 # rask sjekk av om en syntese er ferdig # Det tar noen minutter og krever lite utstyr # 1
0 # se hvor mange stoffer det er i en liten prøve # Hver flekk er et stoff # 1
1 # alkohol i en blodprøve # Etanol fordamper lett # 1
1 # løsemidler i lufta på en arbeidsplass # Stoffene er allerede gass # 1
1 # aromastoffer i parfyme # Små, flyktige molekyler # 1
2 # mengden koffein i brus # Koffein analyseres godt i væske, og prøven er allerede flytende # 1
2 # vitamin C i juice # Det brytes ned av varme # 1
2 # proteiner i en prøve # Store molekyler kan ikke fordampe # 1` }],
  K: R`1 # Sett trinnene i en tynnsjiktanalyse i rekkefølge. # tegn startlinje med blyant | sett på små prøver | sett platen i karet med lokk | merk væskefronten | regn ut $R_f$ # Væskefronten må merkes før platen tørker.
3 # Hvordan finner du konsentrasjonen med standardkurve? # lag løsninger med kjent konsentrasjon | mål arealet til hver av dem | tegn kurven | mål arealet til prøven | les av konsentrasjonen # Du trenger noe kjent å sammenligne med.`,
  S: R`1 # $R_f$ er alltid mellom 0 og 1 # $R_f$ er alltid over 1
1 # Den stasjonære fasen står stille # Den stasjonære fasen drar stoffene med seg
2 # Polare stoffer fester seg godt til silika # Upolare stoffer fester seg best til silika
3 # Samme $R_f$ er ikke et bevis for samme stoff # Samme $R_f$ beviser at det er samme stoff
4 # GC krever at stoffet kan fordampe # GC passer best for proteiner og sukker`,
  P: [["tynnsjikt", "kar plate front flekk start vaeske"], ["kolonnekromatografi", "mobil sand stasjonar sterk svak bomull kran fraksjoner"], ["gasskromatograf", "gass injektor kolonne ovn detektor kromatogram"]], vP: 2.2, vekt: 5,
  E: [[1, 5, 2.4, rfO], [2, 5, 1.6, polKr], [1, 5, 2, gcO], [3, 5, 1.4, stdO]]
});
}
