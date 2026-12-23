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
const steg3 = (l, o) => F.flyt(l, o);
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
const fartL = (n, r) => { const [a, b, sv, t] = r.av([["Nukleofilens konsentrasjon dobles", "Sₙ2", "Farten dobles", "Begge deltar i det ene trinnet, så farten er *k* · [RX] · [Nu]."], ["Nukleofilens konsentrasjon dobles", "Sₙ1", "Farten er uendret", "Nukleofilen kommer først etter det langsomme trinnet, så farten er *k* · [RX]."], ["Konsentrasjonen av halogenalkanet dobles", "Sₙ1", "Farten dobles", "Halogenalkanet deltar alene i det langsomme trinnet."], ["Konsentrasjonen av halogenalkanet dobles", "Sₙ2", "Farten dobles", "Halogenalkanet deltar i det ene trinnet."], ["Begge konsentrasjonene dobles", "Sₙ2", "Farten blir fire ganger så stor", "Farten er *k* · [RX] · [Nu], og 2 · 2 = 4."], ["Begge konsentrasjonene dobles", "Sₙ1", "Farten dobles", "Bare halogenalkanet er med i det langsomme trinnet."], ["Nukleofilens konsentrasjon tredobles", "Sₙ2", "Farten tredobles", "Farten er proporsjonal med konsentrasjonen av nukleofilen."]]), alle = ["Farten er uendret", "Farten dobles", "Farten blir fire ganger så stor", "Farten halveres", "Farten tredobles"]; return { type: "valg", sp: `${a} i en **${b.replace("Sₙ", "S").replace(/S(\d)/, "$S_N$1$").replace(/\$S_N(\d)\$/, "$S_N$1$")}**-reaksjon. Hva skjer med farten?`.replace(/\*\*\$S_N\$?(\d)\$\*\*/, "$S_N$1$").replace(/\*\*(.*?)\*\*-reaksjon/, () => `${b === "Sₙ2" ? "$S_N2$" : "$S_N1$"}-reaksjon`), svar: sv, feil: r.trekk(alle.filter(x => x !== sv), 3), hint: "Hvilke stoffer deltar i det langsomste trinnet?", losning: { t, f: F.bilde(b === "Sₙ2" ? "sn2" : "sn1") } }; };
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
5 # Klorering av metan gir litt etan. Hva er det beste beviset for radikaler i dette? # To metylradikaler kan slå seg sammen # Etan er en forurensning i metan fra starten | Klor kan adderes til metan og lage etan | Etan dannes når metan blir varmt nok # Etan kan bare dannes hvis det finnes frie ~CH3~·. # Hvordan kan to C-atomer bli bundet sammen?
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
const serieO = (n, r) => { const k = r.hel(2, n < 4 ? 3 : 4), p = Array.from({ length: k }, () => r.hel(10, 19) * 5), x = p.reduce((a, y) => a * y / 100, 1) * 100; return reg(`En syntese har ${["", "", "to", "tre", "fire"][k]} trinn med utbytte ${og(p.map(y => y + " %"))}. Hva er det samlede utbyttet?`, x, 3, "%", [[p.map(y => tall(y / 100, 2)).join(" \\cdot ") + ` = ${gf(x / 100, 3)}`], [`${gf(x / 100, 3)} \\cdot 100\\,\\% = ${gf(x, 3)}\\,\\%`]], { hel: true, hint: "Hvert trinn beholder bare en del av det forrige. Gang delene med hverandre.", feil: [[p.reduce((a, y) => a + y, 0) / k, "Det er gjennomsnittet. Tapene samler seg opp, så delene må ganges."]], t: "Tapene samler seg opp for hvert trinn. Derfor er korte synteser best.", kt: "serie" }); };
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
}
