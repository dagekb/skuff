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

const heltall = x => tall(x, 0);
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
const LSTOFF = [["KNO3", "kaliumnitrat"], ["KCl", "kaliumklorid"], ["NH4Cl", "ammoniumklorid"], ["sukrose", "sukker"]];
const omkO = (n, r) => { const [f, navn] = r.av(LSTOFF), hoy = r.av([50, 60, 70, 80]), lav = r.av([10, 20]), a = F.losetall(f, hoy), b = F.losetall(f, lav), v = n < 3 ? 100 : r.av([50, 150, 200, 250]), x = (a - b) * v / 100, fig = F.loselighet([f], { temp: hoy, les: f, punkt: [[lav, b]] }), ds = y => tall(y, y % 1 ? 1 : 0);
  if (n >= 4 && r.sjanse(.5)) { const m = rs(a * v / 100, 3); return reg(`${ds(m)} g ${navn} er løst i ${v} g vann ved ${hoy} °C, så løsningen er mettet. Den avkjøles til ${lav} °C, der ${ds(b)} g løses i 100 g vann.\n\nHvor mange prosent av stoffet får vi tilbake som krystaller?`, (m - b * v / 100) / m * 100, 3, "%", [[`\\text{løst ved ${lav} °C: } ${ds(b)}\\text{ g} \\cdot \\frac{${v}}{100} = ${tall(b * v / 100, 2)}\\text{ g}`], [`m(\\text{krystaller}) = ${ds(m)} - ${tall(b * v / 100, 2)} = ${tall(m - b * v / 100, 2)}\\text{ g}`], [`\\frac{${tall(m - b * v / 100, 2)}}{${ds(m)}} \\cdot 100\\,\\% = ${gf((m - b * v / 100) / m * 100, 3)}\\,\\%`]], { tol: .6, hint: "Det som fortsatt er løst i det kalde vannet, får vi ikke tilbake.", fig, t: "Noe går alltid tapt i den kalde løsningen.", kt: "omk2" }); }
  return reg(`En mettet løsning av ${navn} i **${v} g** vann avkjøles fra ${hoy} °C til ${lav} °C. I 100 g vann løses ${ds(a)} g ved ${hoy} °C og ${ds(b)} g ved ${lav} °C.\n\nHvor mye krystalliserer?`, x, 3, "g", [[`m = (${ds(a)} - ${ds(b)})\\text{ g} \\cdot \\frac{${v}}{100}`], [`= ${ds(rs(a - b, 6))}\\text{ g}${v === 100 ? "" : ` \\cdot ${tall(v / 100, 1)} = ${tall(x, 2)}\\text{ g}`}`]], { hel: true, tol: Math.max(.06, x * .006), hint: "Det som ikke lenger får plass i løsningen, blir til krystaller.", feil: [[a * v / 100, "Det er alt som var løst. Noe er fortsatt løst når det er kaldt."], [b * v / 100, "Det er det som fortsatt er løst."]], fig, t: "Differansen mellom det som kan løses varmt og kaldt, faller ut:", kt: "omk1" }); };
FIG.nacl = () => F.loselighet(["KNO3", "NaCl"], { maks: 160 });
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
1 # Hvorfor er omkrystallisering dårlig egnet for NaCl i vann? # Løseligheten er nesten den samme ved alle temperaturer # NaCl løser seg ikke i vann | NaCl smelter i varmt vann | NaCl reagerer med vannet # Det faller nesten ingenting ut når løsningen kjøles. # Se på kurven til NaCl. # nacl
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
FIG.tusj = () => F.svg(360, 210, (() => { const st = (x, fl) => `<rect x="${x}" y="14" width="66" height="170" rx="5" fill="#fbfaf4" stroke="#b9b39c" stroke-width="1.6"/>` + fl, o = (x, y, f, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="${ry}" fill="${f}" opacity=".82"/>`; return st(50, `<rect x="51" y="168" width="64" height="15" fill="#cfe6f7"/>` + `<circle cx="83" cy="150" r="8" fill="#1d1a2f"/>`) + st(244, `<rect x="245" y="34" width="64" height="149" fill="#cfe6f7" opacity=".8"/>` + o(277, 52, "#2f7fd8") + o(277, 86, "#d8417e", 13) + o(277, 122, "#f0b51d", 12) + `<circle cx="277" cy="150" r="8" fill="#8d8a9c" opacity=".5"/>`) + F.linje(142, 100, 218, 100, { b: 3, pil: true, f: "lilla" }) + F.tx(180, 88, "vannet trekker opp", { s: 13 }) + F.tx(83, 203, "svart prikk", { s: 14 }) + F.tx(277, 203, "tre farger", { s: 14 }); })(), { alt: "En svart prikk med tusj på filterpapir deler seg i blått, rødt og gult når vann trekker opp", maks: 460 });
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
const gcO = (n, r) => { const GC = ["etanol", "propan-1-ol", "etyletanoat", "butan-1-ol", "toluen"], N = r.trekk(GC, 3).sort((a, b) => GC.indexOf(a) - GC.indexOf(b)), t = [r.des(1.4, 2.2, 1), r.des(3.1, 4, 1), r.des(5.2, 6.4, 1)], A = [0, 0, 0].map(() => r.hel(6, 30) * 4), h = Math.max(...A), sum = A.reduce((a, b) => a + b), i = r.hel(0, 2), fig = F.kromatogram(N.map((x, j) => [["A", "B", "C"][j], t[j], A[j] / h * 100, .16]), { til: 8, tall: true });
  if (n < 3 && r.sjanse(.6)) { const tab = N.map((x, j) => `${x}: ${tall(t[j], 1)} min`).sort().join("\n"); return { type: "valg", sp: `Vi har målt de rene stoffene for seg:\n\n${tab}\n\nHvilket stoff gir toppen **${"ABC"[i]}**?`, fig, svar: N[i], feil: N.filter(x => x !== N[i]), hint: "Les av retensjonstiden til toppen.", losning: `Toppen **${"ABC"[i]}** kommer etter ${tall(t[i], 1)} min, som er retensjonstiden til **${N[i]}**.` }; }
  return reg(`Arealet under toppene er A: ${A[0]}, B: ${A[1]} og C: ${A[2]}. Regn med at detektoren er like følsom for alle. Hvor mange prosent av blandingen er stoff **${"ABC"[i]}**?`, A[i] / sum * 100, 3, "%", [[`\\text{sum} = ${A.join(" + ")} = ${sum}`], [`\\frac{${A[i]}}{${sum}} \\cdot 100\\,\\% = ${gf(A[i] / sum * 100, 3)}\\,\\%`]], { fig, tol: .15, hint: "Del arealet på summen av arealene.", kt: "gc" }); };
const stdO = (n, r) => { const a = r.hel(12, 48) * 5, c = r.des(.1, .9, 2), A = Math.round(a * c * 10) / 10, l = [.2, .4, .6, .8, 1].map(x => [x, Math.round(a * x)]), sv = A / a; return reg(`Vi måler toppene til kjente løsninger av koffein:\n\n${l.map(([x, y]) => `${tall(x, 1)} g/L gir arealet ${y}`).join("\n")}\n\nEn prøve gir arealet ${tall(A, 1)}. Hva er konsentrasjonen?`, sv, 2, "g/L", [[`\\text{stigningstall} = \\frac{${l[4][1]}}{1,0\\text{ g/L}} = ${a}\\text{ per g/L}`, "arealet er proporsjonalt med konsentrasjonen"], [`c = \\frac{${tall(A, 1)}}{${a}} = ${gf(sv, 2)}\\text{ g/L}`]], { hel: true, tol: .012, hint: "Finn hvor stort arealet er per g/L. Del så arealet til prøven på det.", fig: F.graf({ x: [0, 1.2], y: [0, Math.ceil(a * 1.2 / 50) * 50], steg: .2, stegY: a > 150 ? 50 : 25, h: 210, tallvis: true, xnavn: "g/L", ynavn: "areal", f: [{ f: x => a * x, farge: "bla", fra: 0, til: 1.1 }], punkt: l.map(([x, y]) => ({ x, y })) }), kt: "std" }); };
lag({
  id: "kj2-kromatografi", navn: "Kromatografi", ikon: "🌈", om: "Skille stoffer i en blanding, og finne ut hva og hvor mye det er av hvert.",
  forklar: () => [
    { t: "Skriv med svart tusj på et kaffefilter og la vann trekke opp. Det svarte deler seg i blått, rødt og gult! Fargene følger vannet ulikt godt. Det er **kromatografi**, og det kan du trygt prøve hjemme med vann, filter og vannbasert tusj.", f: FIG.tusj() },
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

/* ============================== MS, IR OG NMR ============================== */
// stoff # M # funksjonell gruppe
const MSS = rader(R`metan # 16 # alkan
etanol # 46 # alkohol
propan-1-ol # 60 # alkohol
propanon # 58 # keton
propanal # 58 # aldehyd
etanal # 44 # aldehyd
etansyre # 60 # karboksylsyre
etyletanoat # 88 # ester
butan # 58 # alkan
heksan # 86 # alkan
benzen # 78 # aromat
toluen # 92 # aromat
karbondioksid # 44 # uorganisk`).map(([s, M, g]) => ({ s, M: +M, g }));
const BIT = [[15, "CH3"], [17, "OH"], [18, "H2O"], [29, "C2H5"], [31, "CH2OH"], [43, "C3H7"], [45, "COOH"]];
// Topper som skyldes at en bit er falt av: stoff, M, topp, biten
const TAP = rader(R`etanol # 46 # 31 # CH3 # C–C-bindingen ved siden av OH-gruppen ryker lett.
propanon # 58 # 43 # CH3 # Bindingen ved siden av C=O ryker lett.
propanon # 58 # 15 # C2H3O # Ladningen ble sittende på ~CH3~.
etansyre # 60 # 43 # OH # OH-gruppen faller av.
etansyre # 60 # 45 # CH3 # Igjen er ~COOH^+~.
etyletanoat # 88 # 43 # C2H5O # Bindingen mellom C=O og O ryker.
butan # 58 # 43 # CH3 # En metylgruppe faller av.
butan # 58 # 29 # C2H5 # Molekylet deles på midten.
propan-1-ol # 60 # 31 # C2H5 # Igjen er ~CH2OH^+~.
heksan # 86 # 57 # C2H5 # En etylgruppe faller av.
propanal # 58 # 29 # C2H5 # Bindingen ved siden av C=O ryker.
toluen # 92 # 91 # H # Igjen er et svært stabilt ion, ~C7H7^+~.`);
const msO = (n, r) => { const k = n < 3 ? r.hel(0, 1) : r.hel(0, 2); if (k === 0) { const x = r.av(MSS.slice(0, 12)); return { type: "tall", sp: "Hva er den molare massen til stoffet, i g/mol?", fig: F.massespektrum(x.s), svar: x.M, enhet: "g/mol", hint: "Molekylionet er hele molekylet, uten ett elektron. Hvor finner du det?", hvis: { [x.s === "toluen" ? "91" : "43"]: "Det er den høyeste toppen eller en bit. Molekylionet står lengst til høyre." }, losning: `Molekylionet $M^+$ er toppen lengst til høyre av de tydelige: *m*/*z* = **${x.M}**.` }; }
  if (k === 1) { const [s, M, t, b, f] = r.av(TAP.filter(x => x[3] !== "H" || n > 3)), sv = kjem(b); return { type: "valg", sp: `Molekylionet har *m*/*z* = ${M}, og det er en stor topp ved ${t}. Hvilken bit er falt av?`, fig: F.massespektrum(s), svar: sv, feil: r.trekk([...new Set([...BIT.map(y => y[1]), "C2H3O", "C2H5O", "H"])].filter(y => y !== b && !["COOH", "CH2OH", "C3H7"].includes(y)), 3).map(y => kjem(y)), hint: `Regn ut ${M} − ${t}, og finn en gruppe med den massen.`, losning: `${M} − ${t} = ${M - t}, og ${sv} har massen ${M - t}. ${f}` }; }
  const br = r.sjanse(.5); return { type: "valg", sp: "Spekteret er av et halogenalkan med to topper for molekylionet. Hvilket halogen er det?", fig: F.massespektrum(br ? "brommetan" : "klormetan"), valg: ["fluor", "klor", "brom", "jod"], svar: br ? "brom" : "klor", hint: "Er de to toppene omtrent like høye, eller er den ene tre ganger så høy?", losning: br ? "Toppene ved 94 og 96 er nesten **like høye**. Brom har to isotoper, ⁷⁹Br og ⁸¹Br, og det er omtrent like mye av hver." : "Toppene ved 50 og 52 har forholdet **3 : 1**. Klor har to isotoper, ³⁵Cl og ³⁷Cl, i det forholdet." }; };
const BAND = rader(R`O–H i alkohol # 3200–3550 # bred
O–H i karboksylsyre # 2500–3300 # svært bred
C–H # 2850–3000 # skarp
C≡N # 2200–2260 # skarp
C=O # 1680–1750 # sterk
C=C # 1620–1680 # middels`);
const irTab = () => F.tabell([["Binding", "Bølgetall (cm⁻¹)", "Form"], ...BAND]);
const IRS = rader(R`etanol # alkohol # Det brede båndet rundt 3300 er O–H i en alkohol, og det er ikke noe bånd ved 1700.
etansyre # karboksylsyre # Det svært brede båndet fra 3300 til 2500 sammen med C=O ved 1700 er typisk for en karboksylsyre.
propanon # keton # Det sterke båndet ved 1715 er C=O, og det er ikke noe O–H-bånd.
heksan # alkan # Det er bare C–H ved 2900 og litt under 1500.
heks-1-en # alken # Det skarpe båndet ved 1640 er C=C, og det lille over 3000 er =C–H.
etannitril # nitril # Det skarpe båndet ved 2250 er C≡N. Der er det nesten ingenting annet.
etyletanoat # ester # Her er både C=O ved 1740 og sterke C–O-bånd ved 1240 og 1050, men ikke noe O–H.`);
const irO = (n, r) => { const [s, g, f] = r.av(IRS), fig = F.ir(s, { felt: false }); if (n < 3 || s === "heksan" || r.sjanse(.5)) { const l = r.trekk(IRS.filter(x => x[1] !== g && !(["keton", "ester"].includes(g) && ["keton", "ester"].includes(x[1]))), 3).map(x => x[1]); return { type: "valg", sp: "Hvilken stoffgruppe passer best med IR-spekteret?", fig, svar: g, feil: l, hint: "Se først etter et bredt bånd over 3000, så etter et sterkt bånd ved 1700.", losning: { t: f, f: irTab() } }; }
  const har = { etanol: ["O–H", "C–H"], etansyre: ["O–H", "C–H", "C=O"], propanon: ["C–H", "C=O"], heksan: ["C–H"], "heks-1-en": ["C–H", "C=C"], etannitril: ["C–H", "C≡N"], etyletanoat: ["C–H", "C=O"] }[s], alle = ["O–H", "C–H", "C=O", "C≡N", "C=C"]; return { type: "flervalg", sp: "Hvilke av disse bindingene viser IR-spekteret?", fig, riktige: har, feil: alle.filter(x => !har.includes(x)), hint: "O–H er bred. C=O ligger ved 1700, C=C ved 1640 og C≡N ved 2250.", losning: { t: f, f: irTab() } }; };
// stoff # M # formel # signaler: H-antall, form, gruppe
const NM = { etanol: ["C2H6O", 46, [[3, "triplett", "CH3"], [2, "kvartett", "CH2"], [1, "bred singlett", "OH"]]], etansyre: ["C2H4O2", 60, [[3, "singlett", "CH3"], [1, "bred singlett", "COOH"]]], propansyre: ["C3H6O2", 74, [[3, "triplett", "CH3"], [2, "kvartett", "CH2"], [1, "bred singlett", "COOH"]]], propanon: ["C3H6O", 58, [[6, "singlett", "CH3"]]], etanal: ["C2H4O", 44, [[3, "dublett", "CH3"], [1, "kvartett", "CHO"]]], etyletanoat: ["C4H8O2", 88, [[3, "triplett", "CH3 i etylgruppen"], [3, "singlett", "CH3 ved C=O"], [2, "kvartett", "CH2"]]], metyletanoat: ["C3H6O2", 74, [[3, "singlett", "CH3 ved C=O"], [3, "singlett", "OCH3"]]], "propan-2-ol": ["C3H8O", 60, [[6, "dublett", "CH3"], [1, "septett", "CH"], [1, "bred singlett", "OH"]]], "propan-1-ol": ["C3H8O", 60, [[3, "triplett", "CH3"], [2, "sekstett", "CH2 i midten"], [2, "triplett", "CH2 ved OH"], [1, "bred singlett", "OH"]]], brometan: ["C2H5Br", 109, [[3, "triplett", "CH3"], [2, "kvartett", "CH2"]]], dietyleter: ["C4H10O", 74, [[6, "triplett", "CH3"], [4, "kvartett", "CH2"]]], benzen: ["C6H6", 78, [[6, "singlett", "CH i ringen"]]] };
const nmrA = (n, r) => { const s = r.av(Object.keys(NM)), x = NM[s]; return { type: "tall", sp: `Hvor mange signaler gir **${s}** i et ¹H-NMR-spekter?`, fig: F.strek(s, { type: "full", navn: true }), svar: x[2].length, hint: "Finn hvor mange *ulike* slags hydrogenatomer det er. De som er like, gir ett felles signal.", losning: { t: `**${x[2].length}** signal${x[2].length > 1 ? "er" : ""}: ${x[2].map(y => y[2].replace(/CH3|CH2/g, z => kjem(z)) + " (" + y[0] + " H)").join(", ")}.`, f: F.nmr(s, { merk: true, integral: false }) } }; };
// gruppen med stjerne, antall naboer
const NAB = rader(R`CH3 i brometan, CH3–CH2–Br # 2 # triplett
CH2 i brometan, CH3–CH2–Br # 3 # kvartett
CH3 i etanal, CH3–CHO # 1 # dublett
CHO i etanal, CH3–CHO # 3 # kvartett
CH3 i propanon, CH3–CO–CH3 # 0 # singlett
CH3 i etansyre, CH3–COOH # 0 # singlett
CH2 i propansyre, CH3–CH2–COOH # 3 # kvartett
CH3 i propansyre, CH3–CH2–COOH # 2 # triplett
CH3 i propan-2-ol, (CH3)2CH–OH # 1 # dublett
CH3 i klormetan, CH3–Cl # 0 # singlett
CH3 i 1,1-dikloretan, CH3–CHCl2 # 1 # dublett
CHCl2 i 1,1-dikloretan, CH3–CHCl2 # 3 # kvartett
CH2 ved oksygen i etyletanoat, CH3–COO–CH2–CH3 # 3 # kvartett
CH3 ved C=O i etyletanoat, CH3–COO–CH2–CH3 # 0 # singlett
CH2 ved klor i 1-klorpropan, CH3–CH2–CH2–Cl # 2 # triplett`);
const kjf = t => t.replace(/([A-Za-z)])(\d)/g, (m, a, b) => a + "₀₁₂₃₄₅₆₇₈₉"[b]);
const splO = (n, r) => { const [t, k, s] = r.av(NAB); return { type: "valg", sp: `Hvordan deler signalet seg for ${kjf(t)}?`, valg: ["singlett", "dublett", "triplett", "kvartett"], svar: s, hint: "Tell hydrogenatomene på karbonatomet ved siden av. Legg til 1.", losning: { t: `Det er **${k === "0" ? "ingen" : k}** H-atom${k === "1" ? "" : "er"} på nabokarbonet. ${k} + 1 = ${+k + 1}, altså en **${s}**.`, f: F.tabell([["H på nabokarbonet", "Signal"], ["0", "singlett (1)"], ["1", "dublett (2)"], ["2", "triplett (3)"], ["3", "kvartett (4)"]]) } }; };
const IRt = { etanol: "et bredt bånd ved 3350 cm⁻¹", etansyre: "et svært bredt bånd ved 2500–3300 og et sterkt ved 1715 cm⁻¹", propansyre: "et svært bredt bånd ved 2500–3300 og et sterkt ved 1715 cm⁻¹", propanon: "et sterkt bånd ved 1715 cm⁻¹, men ikke noe bredt over 3000", etanal: "et sterkt bånd ved 1730 cm⁻¹, men ikke noe bredt over 3000", etyletanoat: "et sterkt bånd ved 1740 cm⁻¹, men ikke noe bredt over 3000", metyletanoat: "et sterkt bånd ved 1740 cm⁻¹, men ikke noe bredt over 3000", "propan-2-ol": "et bredt bånd ved 3350 cm⁻¹", "propan-1-ol": "et bredt bånd ved 3350 cm⁻¹", dietyleter: "verken et bredt bånd over 3100 eller noe bånd ved 1700 cm⁻¹" };
const GR = [["etanol", ["metoksymetan", "propan-1-ol", "etansyre"]], ["etansyre", ["propan-1-ol", "propan-2-ol", "metylmetanoat"]], ["propansyre", ["metyletanoat", "dietyleter", "butan-1-ol"]], ["propanon", ["propanal", "butan", "etansyre"]], ["etyletanoat", ["butansyre", "metylpropanoat", "pentan-1-ol"]], ["metyletanoat", ["propansyre", "dietyleter", "butan-1-ol"]], ["propan-2-ol", ["propan-1-ol", "etansyre", "metoksyetan"]], ["propan-1-ol", ["propan-2-ol", "etansyre", "metoksyetan"]], ["dietyleter", ["butan-1-ol", "metyletanoat", "propansyre"]]];
const gaateO = (n, r) => { const [s, f] = r.av(GR), x = NM[s]; return { type: "valg", sp: `Hvilket stoff er dette?\n\n- Molekylionet har *m*/*z* = **${x[1]}**.\n- IR viser ${IRt[s]}.\n- ¹H-NMR ser slik ut:`, fig: F.nmr(s), svar: s, feil: f, hint: "Bruk massen først, så IR til å finne gruppen, og til slutt NMR til å skille mellom dem som er igjen.", losning: { t: `**${stor(s)}**, ${kjem(x[0])}, har massen ${x[1]}. IR passer med ${{ etanol: "en OH-gruppe", "propan-1-ol": "en OH-gruppe", "propan-2-ol": "en OH-gruppe", etansyre: "en karboksylgruppe", propansyre: "en karboksylgruppe", propanon: "en C=O-gruppe uten O–H", etyletanoat: "en ester", metyletanoat: "en ester", dietyleter: "en eter" }[s]}, og NMR har ${x[2].length} signal${x[2].length > 1 ? "er" : ""}: ${og(x[2].map(y => y[1] + " (" + y[0] + " H)"))}.${s === "etyletanoat" ? " Kvartetten ved 4,1 ppm viser at CH₂ sitter ved oksygen. I metylpropanoat ville den ligget nær 2,3 ppm." : ""}`, f: F.strek(s, { navn: true }) } }; };
lag({
  id: "kj2-spektroskopi", navn: "MS, IR og NMR", ikon: "📡", om: "Finne strukturen til et ukjent stoff ved å lese spektre.",
  forklar: () => [
    { t: "Politiet finner et hvitt pulver. Hva er det? I kjemien løser vi slike saker med **spektre**. Hvert av dem svarer på sitt spørsmål: **MS** sier hvor tungt molekylet er, **IR** sier hvilke grupper det har, og **NMR** sier hvordan hydrogenatomene sitter.", f: F.tabell([["Metode", "Svarer på"], ["MS", "Hvor tungt er molekylet, og hvilke biter har det?"], ["IR", "Hvilke bindinger og grupper finnes?"], ["NMR", "Hvor mange slags H, og hvem er nabo?"]]) },
    { t: "I et **massespektrometer** slås et elektron ut av molekylet, så det blir et positivt ion. Et magnetfelt bøyer banen: lette ioner bøyes mest. Slik sorteres de etter *m*/*z*, masse delt på ladning. Trykk på delene.", f: F.bilde("massespektrometer", { utforsk: true }) },
    { t: "Toppen lengst til høyre er som regel **molekylionet** $M^+$, altså hele molekylet. De andre er biter. Her er etanol: 46 er hele molekylet, og 31 er det som er igjen når $\\text{CH}_3$ (15) er falt av.", f: F.massespektrum("etanol", { biter: true }) },
    { t: "I **IR** sender vi infrarødt lys gjennom prøven. Bindinger vibrerer som små fjærer, og hver type tar opp lys med sitt **bølgetall**. Der kurven går *ned*, er lyset tatt opp. Det brede båndet ved 3300 røper en alkohol.", f: F.ir("etanol", { merk: true }) },
    { t: "Du trenger ikke tolke alle båndene. Se etter to ting: et **bredt** bånd over 3000 (O–H) og et **sterkt** bånd ved 1700 (C=O). Har stoffet begge deler, og O–H-båndet er svært bredt, er det en karboksylsyre.", f: F.ir("etansyre", { merk: true }) },
    { t: "**¹H-NMR** viser hydrogenatomene. *Antall signaler* er antall ulike slags H. *Arealet* viser hvor mange det er av hver. *Skiftet* viser omgivelsene: H nær oksygen havner lenger til venstre.", f: F.nmr("etyletanoat", { merk: true }) },
    { t: "Signalene deler seg etter naboene: **n + 1**-regelen. Har nabokarbonet to H, blir det tre topper (triplett). Har det tre, blir det fire (kvartett). En triplett og en kvartett sammen betyr nesten alltid en **etylgruppe**. H i OH deler seg vanligvis ikke.", f: F.tabell([["H på nabokarbonet", "Signal"], ["0", "singlett"], ["1", "dublett"], ["2", "triplett"], ["3", "kvartett"]]) },
    { t: "Husk rekkefølgen: **MS** gir massen, **IR** gir gruppen, og **NMR** skiller dem som er igjen. Ingen av metodene er sikker alene, men sammen gir de nesten alltid ett svar." }
  ],
  B: R`molekylion # hele molekylet uten ett elektron, i et massespektrum
fragment # en bit av molekylet som er brukket av i massespektrometeret
bølgetall # antall bølger per centimeter, brukt i IR
fingeravtrykksområdet # delen av IR-spekteret under 1500 cm⁻¹, som er særegen for hvert stoff
kjemisk skift # hvor på skalaen et NMR-signal ligger, i ppm
TMS # stoffet som er satt til 0 ppm i NMR
integral # arealet av et NMR-signal, som viser antall H
kvartett # signal delt i fire av tre hydrogenatomer på nabokarbonet`,
  Q: R`1 # Hva forteller toppen lengst til høyre i et massespektrum som regel? # massen til hele molekylet # den største biten som er falt av | hvor mye det er av stoffet | hvor mange H-atomer det har # Det er molekylionet. # Hva er den største biten du kan få? # b:massespektrometer
1 # Hva måler IR-spektroskopi? # hvilket lys bindingene tar opp # massen til bitene | tiden gjennom kolonnen | hvor mye strøm stoffet leder # Bindingene vibrerer og tar opp infrarødt lys med bestemte bølgetall. # Hva betyr IR?
1 # Hvor mange signaler gir propanon, ~CH3COCH3~, i ¹H-NMR? # ett # to | tre | seks # De to metylgruppene er helt like, så alle seks H gir samme signal. # Er noen av H-atomene forskjellige?
1 # Hvilket bånd ser du etter i IR for å finne en C=O-gruppe? # et sterkt bånd ved 1700 cm⁻¹ # et bredt bånd ved 3300 cm⁻¹ | et skarpt bånd ved 2250 cm⁻¹ | et svakt bånd ved 1000 cm⁻¹ # Karbonylgruppen gir et av de sterkeste båndene i IR. # Tenk på 1700.
2 # Hva betyr det at et NMR-signal er en triplett? # Nabokarbonet har to H # Det er tre H i gruppen | Nabokarbonet har tre H | Det er tre like grupper # n + 1 = 3 gir n = 2. # Bruk n + 1-regelen baklengs.
2 # Hvorfor bøyes lette ioner mest i magnetfeltet? # Det skal mindre til for å endre retningen # De har større ladning | De beveger seg langsommere | De har flere elektroner # Med samme ladning gir lav masse krappere bane. # Er det lettest å svinge med sykkel eller lastebil? # b:massespektrometer
2 # Hvorfor må det være vakuum i massespektrometeret? # Ionene må ikke kollidere med luft # Prøven må ikke bli våt | Magneten virker ikke i luft | Lyset må slippe gjennom # Luftmolekyler ville endret banen og ladningen. # Hva kan ligge i veien for ionene?
2 # Hva brukes TMS til i NMR? # som nullpunkt på skalaen # til å løse opp prøven | til å gjøre signalene høyere | til å fjerne vann # TMS gir ett skarpt signal, som er satt til 0 ppm. # Hva må en skala ha?
3 # Hvorfor er O–H-båndet i en alkohol bredt? # Hydrogenbindinger gir litt ulike O–H-bindinger # Oksygen er svært tungt | OH-gruppen roterer fort | Alkoholen er blandet med vann # Hvert molekyl har sine naboer, så bindingene vibrerer litt ulikt. # Hva skjer mellom alkoholmolekylene?
3 # Et massespektrum har $M^+$ ved 60 og en topp ved 45. Hvilken bit er falt av? # ~CH3~ # ~OH~ | ~C2H5~ | ~H2O~ # 60 − 45 = 15, som er massen til en metylgruppe. # Regn ut forskjellen.
3 # Et stoff med formelen ~C2H6O~ gir bare ett signal i ¹H-NMR. Hva er det? # metoksymetan # etanol | begge gir ett signal | ingen av dem # ~CH3OCH3~ har seks like H. Etanol har tre slags. # Tegn begge isomerene.
3 # Hvorfor kommer H ved siden av oksygen lenger til venstre i NMR-spekteret? # Oksygen trekker elektroner bort fra dem # Oksygen gjør dem tyngre | Oksygen gir dem flere naboer | Oksygen gjør signalet bredere # Med færre elektroner rundt er de mindre skjermet mot magnetfeltet. # Hva gjør et elektronegativt atom?
4 # ~C3H6O~ har C=O i IR. Hvordan kan NMR skille propanon fra propanal? # Propanon gir ett signal, propanal tre # Propanon gir tre signaler, propanal ett | Begge gir ett signal, men ulikt areal | Bare propanal synes i NMR # Propanal har i tillegg et signal nær 9,8 ppm fra CHO. # Tell hvor mange slags H hvert stoff har.
4 # Forbindelsen har $M^+$ ved 94 og 96, like høye. Hva kan vi si? # Den inneholder ett bromatom # Den inneholder ett kloratom | Den er en blanding av to stoffer | Den inneholder to oksygenatomer # Brom har to isotoper med omtrent like stor forekomst. # Hvilket grunnstoff har to like vanlige isotoper?
4 # En alkohol oksideres til en karboksylsyre. Hvordan ser vi det i IR? # Det kommer et sterkt bånd ved 1700 # Båndet ved 2900 forsvinner | Det kommer et skarpt bånd ved 2250 | Alle båndene forsvinner # C=O er ny. O–H blir samtidig mye bredere. # Hvilken binding er ny i produktet?
4 # Hvorfor brukes ofte GC og MS sammen? # GC skiller stoffene, og MS sier hva de er # MS skiller stoffene, og GC veier dem | GC gjør molekylene tyngre | MS virker bare på gasser fra GC # Da får hvert stoff i blandingen sitt eget spekter. # Hva er hver av dem god til?
5 # Et ukjent stoff har masse 74, C=O i IR og to singletter med 3 H hver i NMR. Hva er det? # metyletanoat # propansyre | dietyleter | butan-1-ol # To metylgrupper uten naboer: ~CH3COOCH3~. # Hva betyr to singletter?
5 # Du skal sjekke om en forestring har gått helt ferdig. Hva ser du etter i IR? # at det brede O–H-båndet er borte # at C=O-båndet er borte | at C–H-båndet er borte | at det kommer et bånd ved 2250 # Både syren og alkoholen har O–H, men esteren har det ikke. C=O finnes både før og etter. # Hvilken binding har reaktantene, men ikke produktet?
5 # Summen av H i spekteret er i forholdet 3 : 2, men formelen har ti H. Hva betyr det? # Det er 6 H og 4 H # Det er 3 H og 2 H, resten synes ikke | Formelen må være feil | Det er 5 H i hver gruppe # Integralet gir bare *forholdet*. Med ti H blir det 6 og 4, for eksempel i dietyleter. # Hva må forholdet ganges med?`,
  T: [{ sp: "Hvilken metode svarer på spørsmålet?", kurver: ["MS", "IR", "NMR"], hva: ["MS", "IR", "NMR"], fra: 1, til: 4, enkel: true, hint: "MS gir masse, IR gir grupper, og NMR gir hydrogenatomene.", ting: R`0 # Hva er den molare massen? # Molekylionet viser det # 1
0 # Er det brom i stoffet? # Isotopene gir to like høye topper # 1
0 # Hvilke biter brytes molekylet i? # Fragmentene gir hver sin topp # 1
1 # Finnes det en C=O-gruppe? # Den gir et sterkt bånd ved 1700 # 1
1 # Er stoffet en alkohol eller en eter? # Alkoholen har et bredt O–H-bånd # 1
1 # Er det en C≡N-gruppe i molekylet? # Den gir et skarpt bånd ved 2250 # 1
2 # Hvor mange slags hydrogenatomer er det? # Hvert slag gir et signal # 1
2 # Hvor mange H har nabokarbonet? # Splittingen viser det # 1
2 # Er det propan-1-ol eller propan-2-ol? # De har ulikt antall signaler # 1` }],
  K: R`2 # Hva skjer i et massespektrometer? # stoffet blir til gass | elektroner slås ut | ionene får fart | magnetfeltet bøyer banene | detektoren teller # Ionene må lages før de kan styres.
3 # Hvordan går du fram for å finne et ukjent stoff? # finn massen fra MS | finn gruppene fra IR | tell signalene i NMR | bruk splitting og areal | sett sammen og kontroller # Begynn med det som gir mest oversikt.`,
  S: R`1 # Molekylionet har massen til hele molekylet # Den høyeste toppen er alltid hele molekylet
1 # Like hydrogenatomer gir ett felles signal # Hvert hydrogenatom gir sitt eget signal
2 # Et bredt bånd ved 3300 tyder på en alkohol # Et bredt bånd ved 3300 tyder på et alkan
3 # Tre H på nabokarbonet gir en kvartett # Tre H på nabokarbonet gir en triplett
4 # To like høye M-topper tyder på brom # To like høye M-topper tyder på klor
5 # Integralet viser forholdet mellom antall H # Integralet viser antall naboer`,
  P: [["massespektrometer", "prove ionisering akselerasjon magnet lette tunge detektor"]], vP: 1.1, vekt: 5,
  E: [[1, 5, 2, msO], [1, 5, 1.8, irO], [2, 5, 1.4, nmrA], [2, 5, 1.5, splO], [4, 5, 2.2, gaateO]]
});

/* ============================== PROTEINER ============================== */
FIG.zwitter = () => F.svg(372, 218, [["sur løsning", "+1", kjem("H3N^+") + "–CHR–COOH", "rod", 40], ["ved pI", "0", kjem("H3N^+") + "–CHR–" + kjem("COO^-"), "gronn", 110], ["basisk løsning", "−1", kjem("H2N") + "–CHR–" + kjem("COO^-"), "bla", 180]].map(([a, q, f, c, y]) => `<rect x="4" y="${y - 31}" width="364" height="60" rx="12" fill="${fv(c)}" fill-opacity=".14" stroke="${fv(c)}" stroke-width="1.8"/>` + F.tx(16, y - 11, a, { s: 13, a: "start" }) + F.tx(16, y + 16, f, { s: 18, a: "start" }) + `<circle cx="335" cy="${y - 1}" r="19" fill="${fv(c)}" fill-opacity=".3" stroke="${fv(c)}" stroke-width="2"/>` + F.tx(335, y + 5, q, { s: 17 })).join(""), { alt: "En aminosyre har ladning pluss én i sur løsning, null ved det isoelektriske punktet og minus én i basisk løsning", maks: 480 });
const kjede = (d, f) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="${d}" fill="none" stroke="${f}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
FIG.denat = () => F.svg(372, 190, kjede("M30 120C22 60 70 30 92 58S66 112 96 118S146 92 128 60S84 40 100 84S150 140 112 146S58 140 62 100", "#2f74d6") + ["M84 66L110 78", "M80 108L104 98", "M118 116L128 96"].map(d => `<path d="${d}" stroke="${fv("rod")}" stroke-width="3" stroke-dasharray="3 4"/>`).join("") + F.linje(164, 90, 214, 90, { b: 3, pil: true, f: "lilla" }) + F.tx(189, 64, "varme", { s: 13 }) + F.tx(189, 80, "eller pH", { s: 13 }) + kjede("M230 128C246 86 254 150 270 118S286 58 300 90S312 150 328 110S346 60 358 84", "#2f74d6") + F.tx(88, 178, "foldet, virker", { s: 14 }) + F.tx(296, 178, "utfoldet, virker ikke", { s: 14 }), { alt: "Et foldet protein mister formen sin når det varmes eller pH endres mye", maks: 480 });
const elf = (ladn) => F.svg(372, 130, `<rect x="44" y="34" width="284" height="52" rx="8" fill="${fv("bla")}" fill-opacity=".1" stroke="${fv("bla")}" stroke-width="1.8"/>` + `<circle cx="22" cy="60" r="15" fill="${fv("rod")}"/><circle cx="350" cy="60" r="15" fill="#33415f"/>` + F.tx(22, 66, "+", { s: 20, f: "#fff" }) + F.tx(350, 66, "−", { s: 20, f: "#fff" }) + `<path d="M186 34V86" stroke="#8a8fa3" stroke-width="2" stroke-dasharray="4 4"/>` + F.tx(186, 108, "prøven settes på her", { s: 13 }) + (ladn === undefined ? "" : `<circle cx="${186 + (ladn < 0 ? -78 : ladn > 0 ? 78 : 0)}" cy="60" r="12" fill="${fv("lilla")}"/>` + (ladn ? F.linje(186 + (ladn < 0 ? -16 : 16), 60, 186 + (ladn < 0 ? -58 : 58), 60, { b: 3, pil: true, f: "lilla" }) : "")), { alt: "Gel mellom en positiv og en negativ pol" + (ladn === undefined ? "" : ladn < 0 ? ". Stoffet går mot den positive polen" : ladn > 0 ? ". Stoffet går mot den negative polen" : ". Stoffet står stille"), maks: 480 });
FIG.elf = () => elf();
const PI_ = rader(R`glysin # 6.0
alanin # 6.0
valin # 6.0
serin # 5.7
cystein # 5.1
histidin # 7.6
lysin # 9.7
arginin # 10.8
asparaginsyre # 2.8
glutaminsyre # 3.2`).map(([a, b]) => [a, +b]);
const ladO = (n, r) => { const [a, p] = r.av(PI_), k = r.hel(0, 3), pH = k === 0 ? p : r.av([1, 2, 4, 5, 7, 8, 9, 11, 12, 13].filter(x => Math.abs(x - p) > .8)), L = pH === p ? 0 : pH < p ? 1 : -1, tP = tall(pH, 1);
  if (n >= 2 && r.sjanse(.5)) return { type: "valg", sp: `${stor(a)} har isoelektrisk punkt ${tall(p, 1)}. Hvor beveger den seg i en elektroforese ved pH ${tP}?`, fig: elf(), valg: ["mot den positive polen", "mot den negative polen", "den står stille"], svar: L > 0 ? "mot den negative polen" : L < 0 ? "mot den positive polen" : "den står stille", hint: "Finn først ladningen. Er pH over eller under pI?", losning: { t: L ? `pH ${tP} er ${L > 0 ? "lavere" : "høyere"} enn pI, så den er mest **${L > 0 ? "positiv" : "negativ"}** og går mot motsatt ladning.` : "Ved pI er ladningen til sammen null, så den **står stille**.", f: elf(L) } };
  return { type: "valg", sp: `${stor(a)} har isoelektrisk punkt ${tall(p, 1)}. Hvilken ladning har den mest av ved pH ${tP}?`, valg: ["positiv", "null til sammen", "negativ"], svar: L > 0 ? "positiv" : L < 0 ? "negativ" : "null til sammen", hint: "I sur løsning tar aminosyren opp protoner. I basisk gir den fra seg protoner.", losning: { t: L ? `pH ${tP} er ${L > 0 ? "**under** pI: det er mange protoner, og aminosyren tar opp noen. Da blir den **positiv**" : "**over** pI: aminosyren gir fra seg protoner. Da blir den **negativ**"}.` : "pH er lik pI, og da er det like mye pluss som minus.", f: FIG.zwitter() } }; };
const AS = rader(R`glysin # Gly # 75.07
alanin # Ala # 89.09
valin # Val # 117.15
serin # Ser # 105.09
fenylalanin # Phe # 165.19
cystein # Cys # 121.16
lysin # Lys # 146.19
leucin # Leu # 131.17`).map(([a, k, m]) => ({ a, k, m: +m }));
const pepO = (n, r) => { const k = n < 3 ? r.hel(0, 1) : r.hel(0, 3); if (k === 0) { const a = r.hel(5, 95), c = n < 3 ? 1 : r.hel(1, 4), tot = a * c; return { type: "tall", sp: c === 1 ? `Hvor mange vannmolekyler spaltes av når ${a} aminosyrer blir til én kjede?` : `Et protein har ${tot} aminosyrer fordelt på ${c} kjeder. Hvor mange peptidbindinger har det?`, svar: tot - c, hint: "Tegn tre aminosyrer. Hvor mange bindinger er det mellom dem?", hvis: { [heltall(tot)]: "I hver kjede er det én binding færre enn det er aminosyrer." }, losning: { t: c === 1 ? `Det er én binding mellom hvert par av naboer: ${a} − 1 = **${a - 1}**. Hver binding gir ett vannmolekyl.` : `Hver kjede har én binding færre enn aminosyrer: ${tot} − ${c} = **${tot - c}**.`, f: F.bilde("peptidbinding") } }; }
  if (k === 1) { const l = r.trekk(AS, n < 3 ? 2 : 3), s = l.reduce((a, x) => a + x.m, 0), v = l.length - 1, x = s - v * 18.02; return reg(`${l.map(q => `${stor(q.a)}: ${tall(q.m, 2)} g/mol`).join("\n")}\n\nHva er den molare massen til ${["dipeptidet", "tripeptidet"][v - 1]} **${l.map(q => q.k).join("–")}**? Vann har 18,02 g/mol.`, x, "d2", "g/mol", [[`\\text{sum} = ${l.map(q => tall(q.m, 2)).join(" + ")} = ${tall(s, 2)}`], [`${v === 1 ? "" : v + " \\cdot "}18,02 = ${tall(v * 18.02, 2)}`, `${v === 1 ? "ett vannmolekyl" : "to vannmolekyler"} er spaltet av`], [`M = ${tall(s, 2)} - ${tall(v * 18.02, 2)} = ${tall(x, 2)}\\text{ g/mol}`]], { tol: .03, hint: "Legg sammen, og trekk fra vannet som spaltes av.", feil: [[s, "Du glemte vannet som spaltes av."], ...(v > 1 ? [[s - 18.02, "Det spaltes av ett vannmolekyl per binding."]] : [])], kt: "pep" }); }
  if (k === 2) { const m = r.hel(3, 5), f = [1, 1, 2, 6, 24, 120][m], l = r.trekk(AS, m).map(x => x.k); return { type: "tall", sp: `Hvor mange ulike kjeder kan lages av ${og(l)} når hver av dem brukes nøyaktig én gang?`, svar: f, hint: "Hvor mange valg er det for den første plassen? Og den neste?", hvis: { [String(m)]: "Det er antall aminosyrer. Tell rekkefølgene.", [String(m ** m)]: "Hver aminosyre kan bare brukes én gang." }, losning: `${Array.from({ length: m }, (_, i) => m - i).join(" · ")} = **${f}**. Gly–Ala er ikke det samme som Ala–Gly, for kjeden har en aminoende og en karboksylende.` }; }
  const a = r.hel(6, 60) * 10; return reg(`Et protein har ${a} aminosyrer. I snitt bidrar hver av dem med 110 g/mol i kjeden. Omtrent hvor stor er den molare massen?`, a * 110, 2, "g/mol", [[`M \\approx ${a} \\cdot 110\\text{ g/mol} = ${gf(a * 110, 2)}\\text{ g/mol}`]], { hel: true, tol: a * 110 * .03, hint: "Gang antallet med snittet.", kt: "prot" }); };
const BINDP = rader(R`cystein # cystein # disulfidbinding # SH-gruppene mister hydrogen og danner en ekte binding, S–S. Den er sterkest.
lysin # asparaginsyre # ionebinding # Lysin er positiv og asparaginsyre negativ ved vanlig pH.
arginin # glutaminsyre # ionebinding # Arginin er positiv og glutaminsyre negativ ved vanlig pH.
serin # serin # hydrogenbinding # Begge har en OH-gruppe.
serin # treonin # hydrogenbinding # Begge har en OH-gruppe.
valin # fenylalanin # hydrofobe krefter # Begge har upolare sidegrupper som samles inni proteinet, bort fra vannet.
leucin # valin # hydrofobe krefter # Begge har upolare sidegrupper som samles inni proteinet, bort fra vannet.`);
const SG = { cystein: "–CH₂–SH", lysin: "–(CH₂)₄–NH₃⁺", asparaginsyre: "–CH₂–COO⁻", arginin: "en lang gruppe med pluss ytterst", glutaminsyre: "–CH₂–CH₂–COO⁻", serin: "–CH₂–OH", treonin: "–CH(OH)–CH₃", valin: "–CH(CH₃)₂", fenylalanin: "–CH₂ med en benzenring", leucin: "–CH₂–CH(CH₃)₂" };
const bindO = (n, r) => { const [a, b, s, f] = r.av(BINDP); return { type: "valg", sp: `To sidegrupper kommer nær hverandre når kjeden folder seg:\n\n${stor(a)}: ${SG[a]}\n${a === b ? "En til av samme slag" : stor(b) + ": " + SG[b]}\n\nHva holder dem sammen?`, valg: ["disulfidbinding", "ionebinding", "hydrogenbinding", "hydrofobe krefter"], svar: s, hint: "Se på gruppene ytterst: ladning, OH, SH eller bare C og H?", losning: { t: f, f: F.bilde("proteinstruktur", { lys: ["tertiar"] }) } }; };
lag({
  id: "kj2-proteiner", navn: "Aminosyrer og proteiner", ikon: "🥚", om: "Hvordan aminosyrer blir til proteiner, og hva som ødelegger formen.",
  forklar: () => [
    { t: "Stek et egg, og det blennende gjennomsiktige blir hvitt og fast. Du har ikke tilført noe annet enn varme. Proteinene har mistet **formen** sin. For å skjønne hvordan det går til, må vi se hva de er bygget av.", f: FIG.denat() },
    { t: "Byggeklossene er **aminosyrer**. Alle har en aminogruppe, en karboksylgruppe og en **sidegruppe** (R). Kroppen bruker 20 ulike, og det er bare sidegruppen som skiller dem.", f: molRad("glysin", "alanin", "serin") },
    { t: "Aminosyren er både syre og base. Protonet hopper fra COOH til NH₂, så den får pluss og minus på hver sin ende. Det kalles et **zwitterion**. pH bestemmer ladningen. Ved **isoelektrisk punkt** (pI) er den null til sammen.", f: FIG.zwitter() },
    { t: "Aminosyrer kobles ved **kondensasjon**: karboksylgruppen til den ene og aminogruppen til den neste mister vann, og det dannes en **peptidbinding**. Når vi fordøyer mat, går det motsatt vei: **hydrolyse**. Trykk på delene.", f: F.bilde("peptidbinding", { utforsk: true }) },
    { t: "Et protein har opptil fire nivåer. Rekkefølgen (**primær**) bestemmer hvordan kjeden folder seg. Hydrogenbindinger gir spiraler og flak (**sekundær**). Sidegruppene trekker kjeden sammen (**tertiær**). Noen har flere kjeder (**kvartær**).", f: F.bilde("proteinstruktur", { utforsk: true }) },
    { t: "Hva holder formen på plass? **Hydrofobe** grupper gjemmer seg innerst, bort fra vannet. Motsatte ladninger tiltrekker hverandre. OH-grupper lager hydrogenbindinger. To cystein lager en ekte S–S-binding. De fleste kreftene er svake, men det er mange av dem.", f: F.tabell([["Kraft", "Mellom"], ["hydrofobe krefter", "upolare grupper"], ["hydrogenbinding", "for eksempel OH og OH"], ["ionebinding", "+ og −"], ["disulfidbinding", "to cystein"]]) },
    { t: "**Varme** får kjeden til å riste til bindingene ryker. Endret **pH** fjerner ladninger, så ionebindinger forsvinner. **Alkohol** forstyrrer det upolare innerst. Proteinet **denatureres**. Peptidbindingene er hele, så rekkefølgen er den samme.", f: F.flyt(["foldet protein", "varme, pH eller alkohol", "svake bindinger ryker", "formen er borte", "proteinet virker ikke"], { farger: ["gronn", "gul", "oransje", "rod", "rod"] }) },
    { t: "Husk: aminosyrer kobles med **peptidbindinger** og avgir vann. Rekkefølgen bestemmer formen, og **formen bestemmer hva proteinet kan gjøre**. Denaturering ødelegger formen, hydrolyse ødelegger kjeden." }
  ],
  B: R`aminosyre # molekyl med både en aminogruppe og en karboksylgruppe
peptidbinding # bindingen mellom to aminosyrer i en kjede
zwitterion # molekyl med både pluss og minus, men null ladning til sammen
isoelektrisk punkt # den pH-verdien der ladningen til sammen er null
primærstruktur # rekkefølgen av aminosyrer i kjeden
sekundærstruktur # spiraler og flak holdt sammen av hydrogenbindinger
denaturering # proteinet mister formen, men kjeden er hel
disulfidbinding # binding mellom svovelatomene i to cystein`,
  Q: R`1 # Hvilke to grupper har alle aminosyrer? # aminogruppe og karboksylgruppe # hydroksylgruppe og fosfatgruppe | aldehydgruppe og aminogruppe | karboksylgruppe og estergruppe # Navnet sier det: *amino* og *syre*. # Se på ordet aminosyre. # b:peptidbinding
1 # Hva spaltes av når to aminosyrer kobles sammen? # vann # oksygen | karbondioksid | ammoniakk # Det er en kondensasjon. # Hva pleier å gå av i en kondensasjon? # b:peptidbinding
1 # Hva skiller de 20 aminosyrene fra hverandre? # sidegruppen # aminogruppen | karboksylgruppen | antall peptidbindinger # Resten av molekylet er likt. # Hva er R i den generelle formelen?
1 # Hva skjer med et protein når det denatureres? # Det mister formen sin # Kjeden deles i aminosyrer | Rekkefølgen av aminosyrer endres | Det får en ekstra kjede # Peptidbindingene er hele, men de svake bindingene ryker. # Tenk på et stekt egg. # denat
2 # Hva holder α-heliksen sammen? # hydrogenbindinger mellom peptidbindingene # disulfidbindinger mellom cystein | ionebindinger mellom sidegruppene | peptidbindinger på tvers av spiralen # N–H i én peptidbinding binder seg til C=O lenger ned i kjeden. # Hvilken svak binding er mellom N–H og O=C? # b:proteinstruktur?sekundar
2 # Hvor finner vi helst upolare sidegrupper i et protein i vann? # inni proteinet # utenpå proteinet | bare i endene av kjeden | i vannet rundt # De skyr vannet og samler seg i midten. # Hvor er det minst vann?
2 # Hva er forskjellen på hydrolyse og denaturering av et protein? # Hydrolyse bryter peptidbindingene # Denaturering bryter peptidbindingene | Hydrolyse bryter bare hydrogenbindinger | Det er to ord for det samme # Denaturering ødelegger formen, og hydrolyse ødelegger kjeden. # Hva blir igjen etterpå?
2 # Hvorfor har glysin høyere smeltepunkt (over 230 °C) enn andre stoffer på samme størrelse? # Det består av ioner i fast form # Det har svært mange elektroner | Det har en lang karbonkjede | Det har en dobbeltbinding # Zwitterionene sitter i et gitter med pluss mot minus, nesten som et salt. # Hvilken ladning har endene?
3 # Hvorfor denatureres et protein når pH endres mye? # Sidegruppene får andre ladninger # Peptidbindingene fordamper | Aminosyrene bytter rekkefølge | Proteinet får flere karbonatomer # Når en gruppe mister ladningen sin, forsvinner ionebindingen den var med i. # Hva gjør protoner med ladde grupper?
3 # Hvorfor er proteiner minst løselige ved sitt isoelektriske punkt? # De frastøter ikke hverandre og klumper seg # De blir mye tyngre da | De mister alle hydrogenbindinger | De blir spaltet av vannet # Uten ladning til sammen er det ingenting som holder dem fra hverandre. Slik skiller melk seg når den blir sur. # Hva gjør like ladninger med hverandre?
3 # Hvorfor kan ett bytte av aminosyre ødelegge et protein? # Det kan folde seg annerledes # Kjeden blir alltid kortere | Alle de andre byttes også | Det får dobbelt så stor masse # I sigdcelleanemi er én glutaminsyre byttet med valin i hemoglobin. En ladd gruppe er blitt upolar. # Hva bestemmer formen?
3 # Hva slags binding ødelegges og lages på nytt når man tar permanent i håret? # disulfidbindinger # peptidbindinger | esterbindinger | ionebindinger mellom metaller # Hårproteinet keratin har mange S–S-bindinger, som holder på formen. # Hår inneholder mye svovel.
4 # Ceviche er rå fisk i limesaft. Fisken blir hvit og fast uten varme. Hvorfor? # Syren denaturerer proteinene # Syren koker fisken med kjemisk varme | Limesaften fjerner proteinene | Fisken fryser i syren # Lav pH endrer ladningene, så proteinene folder seg ut. Bakterier drepes ikke like sikkert som ved koking. # Hva gjør lav pH med ladde sidegrupper?
4 # Et protein har pI = 4,7. Hvilken ladning har det i blod med pH 7,4? # negativ # positiv | null | det veksler # pH er over pI, så proteinet har gitt fra seg protoner. Det gjelder albumin i blodet. # Er pH over eller under pI?
4 # Hvorfor desinfiserer en blanding av 70 % alkohol og vann bedre enn ren alkohol? # Vannet hjelper alkoholen inn i cellen # Vannet drukner bakteriene | Ren alkohol fordamper ikke | Ren alkohol mangler OH-grupper # Ren alkohol gjør at proteinene ytterst størkner fort og stenger veien. Vann gjør også denatureringen lettere. # Hvor må alkoholen for å virke?
4 # Et enzym fra en varm kilde tåler 90 °C. Hva er mest sannsynlig i det? # flere ionebindinger og S–S-bindinger # færre aminosyrer enn vanlig | bare upolare sidegrupper | ingen tertiærstruktur # Flere bindinger mellom delene av kjeden holder formen på plass ved høy temperatur. # Hva må til for å tåle mer risting?
5 # Et protein behandles med varme og kjøles. Aktiviteten kommer tilbake. Hva forteller det? # Rekkefølgen inneholder oppskriften på formen # Proteinet ble aldri påvirket av varmen | Varmen laget nye aminosyrer | Peptidbindingene ble brutt og laget igjen # Christian Anfinsen viste dette med et lite enzym, og fikk Nobelprisen i kjemi i 1972. Store proteiner klumper seg ofte i stedet. # Hva var helt hele tiden?
5 # Et tripeptid hydrolyseres delvis og gir Gly–Ala og Ala–Val. Hva er rekkefølgen? # Gly–Ala–Val # Ala–Gly–Val | Ala–Val–Gly | Val–Ala–Gly # Bitene overlapper i Ala. # Finn det som er felles i de to bitene.
5 # Du skal skille lysin (pI 9,7) og asparaginsyre (pI 2,8) med elektroforese. Hvilken pH er best? # pH 6 # pH 1 | pH 13 | pH 9,7 # Da er lysin positiv og asparaginsyre negativ, så de går hver sin vei. # Når har de motsatt ladning? # elf`,
  T: [{ sp: "Hva slags sidegruppe er dette?", kurver: ["Upolar", "Polar uten ladning", "Ladd ved pH 7"], hva: ["upolare", "polare uten ladning", "ladde ved pH 7"], fra: 2, enkel: true, hint: "Bare C og H er upolart. COOH og NH₂ er ladde ved pH 7.", ting: R`0 # ~CH3~ (alanin) # Bare C og H # 1
0 # ~CH(CH3)2~ (valin) # Bare C og H # 1
0 # en benzenring på ~CH2~ (fenylalanin) # Bare C og H # 1
1 # ~CH2OH~ (serin) # OH gir hydrogenbinding # 1
1 # ~CH(OH)CH3~ (treonin) # OH gir hydrogenbinding # 1
1 # ~CH2CONH2~ (asparagin) # Amidgruppen er polar, men ikke ladd # 1
2 # ~CH2COOH~ (asparaginsyre) # Den gir fra seg et proton og blir negativ # 1
2 # ~CH2CH2COOH~ (glutaminsyre) # Den gir fra seg et proton og blir negativ # 1
2 # ~CH2CH2CH2CH2NH2~ (lysin) # Den tar opp et proton og blir positiv # 1` }, { sp: "Hva skjer med proteinet?", sort: "Hva fører dette til for proteinet?", kurver: ["Formen endres (denaturering)", "Kjeden deles (hydrolyse)"], hva: ["denaturering", "hydrolyse"], til: 4, enkel: true, hint: "Ryker de svake bindingene, eller peptidbindingene?", ting: R`0 # egg stekes i panna # Varme bryter svake bindinger # 1
0 # eggehvite piskes til skum # Proteinene foldes ut på overflaten av boblene # 1
0 # fisk legges i sitronsaft # Lav pH endrer ladningene # 1
0 # hendene spriteres # Alkoholen denaturerer proteinene i bakteriene # 1
1 # pepsin virker på kjøtt i magen # Enzymet klipper peptidbindinger # 1
1 # vaskemiddel med protease fjerner blodflekker # Enzymet klipper proteinet i biter # 1
1 # protein kokes lenge i sterk syre # Syren er katalysator for hydrolysen # 1
1 # fersk ananas løser opp gelatin # Enzymet bromelain klipper kjeden # 1` }],
  K: R`2 # Sett nivåene i rekkefølge, fra det enkleste. # rekkefølgen av aminosyrer | spiraler og flak | hele kjedens form | flere kjeder sammen # Primær betyr først.
3 # Hva skjer når et egg stekes? # molekylene rister mer | svake bindinger ryker | kjedene folder seg ut | kjedene floker seg i hverandre # Begynn med hva varme er.`,
  S: R`1 # Peptidbindinger dannes ved kondensasjon # Peptidbindinger dannes ved hydrolyse
1 # Rekkefølgen av aminosyrer er primærstrukturen # Rekkefølgen av aminosyrer er tertiærstrukturen
2 # Under pI er aminosyren mest positiv # Under pI er aminosyren mest negativ
3 # Upolare grupper samles inni proteinet # Upolare grupper sitter helst ytterst mot vannet
4 # Denaturering lar peptidbindingene være hele # Denaturering bryter peptidbindingene
5 # Disulfidbindinger er sterkere enn hydrogenbindinger # Hydrogenbindinger er sterkere enn disulfidbindinger`,
  P: [["peptidbinding", "amino karboksyl side vann peptid"], ["proteinstruktur", "primar sekundar tertiar kvartar"]], vP: 1.5, vekt: 5,
  E: [[1, 5, 2, ladO], [1, 5, 2, pepO], [2, 5, 1.5, bindO]]
});

/* ============================== KARBOHYDRATER OG FETT ============================== */
const SUK = rader(R`glukose # monosakkarid # Én ring med seks karbonatomer
fruktose # monosakkarid # Én sukkerenhet, som finnes i frukt
galaktose # monosakkarid # Én sukkerenhet, en del av melkesukker
deoksyribose # monosakkarid # Én enhet med fem karbonatomer, i DNA
sukrose # disakkarid # Glukose og fruktose, vanlig sukker
laktose # disakkarid # Glukose og galaktose, melkesukker
maltose # disakkarid # To glukoseenheter, maltsukker
stivelse # polysakkarid # Lange kjeder av α-glukose
cellulose # polysakkarid # Lange kjeder av β-glukose
glykogen # polysakkarid # Sterkt forgrenet, lager i lever og muskler`);
const polyO = (n, r) => { const k = n < 3 ? 0 : r.hel(0, 3); if (k === 0) { const m = r.hel(3, 60); return { type: "tall", sp: r.av([`En kjede har ${m} glukoseenheter. Hvor mange vannmolekyler trengs for å dele den helt opp i glukose?`, `${m} glukosemolekyler kobles til én kjede. Hvor mange vannmolekyler spaltes av?`]), svar: m - 1, hint: "Hvor mange bindinger er det mellom enhetene?", hvis: { [String(m)]: "Det er én binding færre enn det er enheter." }, losning: { t: `Det er ${m} − 1 = **${m - 1}** glykosidbindinger, og hver av dem hører sammen med ett vannmolekyl.`, f: F.bilde("karbohydrat") } }; }
  if (k === 1) { const m = r.hel(4, 40) * 50, M = m * 162.14; return reg(`I snitt har en stivelseskjede ${m} glukoseenheter. Hver enhet i kjeden er ~C6H10O5~ med 162,14 g/mol. Hva er den molare massen til kjeden? Se bort fra endene.`.replace("~C6H10O5~", kjem("C6H10O5")), M, 3, "g/mol", [[`M = ${m} \\cdot 162,14\\text{ g/mol} = ${gf(M, 3)}\\text{ g/mol}`]], { tol: M * .006, hel: true, hint: "Enheten mangler et vannmolekyl sammenlignet med glukose.", feil: [[m * 180.16, "Du brukte fri glukose. Det er spaltet av ett vannmolekyl per enhet."]], kt: "poly" }); }
  if (k === 2) { const m = r.des(12, 95, 1), x = m / 162.14 * 180.16; return reg(`${tall(m, 1)} g stivelse hydrolyseres helt til glukose. Hvor mye glukose blir det?\n\n${kjem("C6H10O5")} i kjeden: 162,14 g/mol. Glukose: 180,16 g/mol.`, x, 3, "g", [[`n = \\frac{${tall(m, 1)}\\text{ g}}{162,14\\text{ g/mol}} = ${gf(m / 162.14, 4)}\\text{ mol}`], [`m = ${gf(m / 162.14, 4)} \\cdot 180,16 = ${gf(x, 3)}\\text{ g}`, "vannet er blitt en del av glukosen"]], { hel: true, tol: x * .006, hint: "Hver enhet gir ett glukosemolekyl og tar opp ett vannmolekyl.", feil: [[m, "Husk vannet som tas opp i hydrolysen."]], kt: "stiv" }); }
  const a = r.hel(3, 5), f = ["", "", "", "tre", "fire", "fem"][a], F0 = (c, h, o) => kjem(`C${c}H${h}O${o}`); return { type: "valg", sp: `${stor(f)} glukosemolekyler, ${kjem("C6H12O6")}, kobles til en kjede. Hva er formelen?`, svar: F0(6 * a, 12 * a - 2 * (a - 1), 6 * a - (a - 1)), feil: [F0(6 * a, 12 * a, 6 * a), F0(6 * a, 12 * a - 2 * a, 6 * a - a), F0(6 * a, 12 * a - 2, 6 * a - 1)], hint: "Gang formelen, og trekk fra ett vannmolekyl for hver binding.", losning: `${a} · ${kjem("C6H12O6")} = ${F0(6 * a, 12 * a, 6 * a)}. Så trekker vi fra ${a - 1} ${kjem("H2O")}: **${F0(6 * a, 12 * a - 2 * (a - 1), 6 * a - (a - 1))}**.` }; };
const FS = rader(R`palmitinsyre # 16 # 0 # 63
stearinsyre # 18 # 0 # 69
oljesyre # 18 # 1 # 13
linolsyre # 18 # 2 # -5
α-linolensyre # 18 # 3 # -11
laurinsyre # 12 # 0 # 44`).map(([s, c, d, t]) => ({ s, c: +c, d: +d, t: +t }));
const fettO = (n, r) => { if (r.sjanse(.5)) { const l = r.trekk(FS, 3), d = l.reduce((a, x) => a + x.d, 0); return { type: "tall", sp: `Et fettmolekyl har tre fettsyrer:\n\n${l.map(x => `${stor(x.s)}: ${x.d === 0 ? "ingen dobbeltbindinger" : x.d + " dobbeltbinding" + (x.d > 1 ? "er" : "")}`).join("\n")}\n\nHvor mange ${kjem("H2")}-molekyler trengs for å gjøre fettet helt mettet?`, svar: d, hint: "Ett hydrogenmolekyl adderes til hver dobbeltbinding.", losning: { t: `${l.map(x => x.d).join(" + ")} = **${d}**. Hver dobbeltbinding tar opp ett ${kjem("H2")} i en addisjon.`, f: F.bilde("fett") } }; }
  let l; do { l = r.trekk(FS, 3).sort((a, b) => a.t - b.t); } while (new Set(l.map(x => x.t)).size < 3); return { type: "rekke", sp: `Sett fettsyrene etter smeltepunkt, **lavest først**.\n\n${l.slice().sort((a, b) => a.s < b.s ? -1 : 1).map(x => `${stor(x.s)}: ${x.c} C, ${x.d === 0 ? "ingen C=C" : x.d + " C=C (cis)"}`).join("\n")}`, svar: l.map(x => x.s), hint: "Knekk i kjeden gir dårlig pakking. Lengre kjede gir sterkere krefter.", losning: { t: `${l.map(x => `${stor(x.s)}: ${heltall(x.t)} °C`).join("\n")}\n\nHver cis-dobbeltbinding gir en knekk, så molekylene pakker seg dårligere.`, f: F.bilde("fett") } }; };
lag({
  id: "kj2-karbohydrat", navn: "Karbohydrater og fett", ikon: "🍞", om: "Hvorfor brød gir energi, trær står rett opp og olje er flytende.",
  forklar: () => [
    { t: "Potet og papir består nesten av det samme: lange kjeder av glukose. Den ene kan du spise deg mett på, den andre går rett gjennom deg. Hele forskjellen er hvilken vei **én** binding peker.", f: F.bilde("karbohydrat") },
    { t: "Sukker finnes i tre størrelser: **monosakkarider** er én enhet, **disakkarider** er to, og **polysakkarider** er mange. Vanlig sukker er sukrose: glukose og fruktose koblet sammen.", f: F.strek("sukrose", { navn: true }) },
    { t: "I vann er glukose mest på **ringform**. Når ringen lukkes, kan OH-gruppen på karbonatom 1 havne på to måter: **α** eller **β**. Formene går over i hverandre hele tiden, så lenge glukosen er fri.", f: molRad("alfaglukose", "glukose") },
    { t: "Enhetene kobles med **glykosidbinding**, og vann spaltes av. Med α-glukose blir kjeden en spiral: **stivelse**. Med β blir den rett: **cellulose**. Rette kjeder ligger tett og holdes sammen av hydrogenbindinger. Slik blir tre sterkt. Trykk på delene.", f: F.bilde("karbohydrat", { utforsk: true }) },
    { t: "Kroppen deler stivelse med **hydrolyse**: enzymet amylase setter vann inn i bindingene. Amylase passer bare til α-bindinger, så cellulose blir til fiber. Kuer får hjelp av mikrober i vomma.", f: steg([[ktx("C12H22O11 + H2O -> 2 C6H12O6"), "maltose og vann blir til to glukose"]]) },
    { t: "Noen sukkerarter er **reduserende**: ringen kan åpne seg og få en aldehydgruppe, som kan oksideres. Glukose er det, sukrose ikke, for der er begge de aktive karbonatomene brukt i bindingen. Fehlings væske går fra blå til rødbrun.", f: F.strek("glukosekjede", { navn: true }) },
    { t: "**Fett** er ikke en polymer, men en ester av glyserol og tre fettsyrer. **Mettede** fettsyrer er rette og pakker seg tett: smør. **Umettede** har knekk: olje. Oksygen i lufta angriper dobbeltbindingene, og da blir fettet harskt.", f: F.bilde("fett", { utforsk: true }) },
    { t: "Husk: glykosidbinding og esterbinding dannes ved **kondensasjon** og brytes ved **hydrolyse**. **α** gir stivelse, **β** gir cellulose. Cis-dobbeltbindinger gir knekk og lavere smeltepunkt." }
  ],
  B: R`monosakkarid # sukker med bare én enhet, for eksempel glukose
disakkarid # to sukkerenheter koblet sammen
polysakkarid # lang kjede av sukkerenheter
glykosidbinding # bindingen mellom to sukkerenheter
reduserende sukker # sukker som kan oksideres fordi ringen kan åpnes til et aldehyd
stivelse # lager av glukose i planter, med α-bindinger
cellulose # bygger opp celleveggen i planter, med β-bindinger
triglyserid # ester av glyserol og tre fettsyrer`,
  Q: R`1 # Hva er stivelse bygget av? # glukose # fruktose | aminosyrer | fettsyrer # Stivelse og cellulose består begge bare av glukose. # Hva får du når stivelse fordøyes? # b:karbohydrat
1 # Hvorfor kan vi ikke fordøye cellulose? # Vi mangler enzymet som bryter β-bindingene # Cellulose inneholder ikke glukose | Cellulose er giftig for kroppen | Cellulose er for lett til å bli i magen # Amylase passer bare til α-bindinger. # Tenk på enzymer og form. # b:karbohydrat
1 # Hva er fett kjemisk sett? # en ester # et amid | et aldehyd | en eter # Tre fettsyrer er bundet til glyserol. # Hva får du av en syre og en alkohol? # b:fett
1 # Hva er forskjellen på en mettet og en umettet fettsyre? # Den umettede har minst én dobbeltbinding # Den mettede har flest dobbeltbindinger | Den umettede har ikke noe hydrogen | Den mettede har kortere kjede # Mettet betyr full av hydrogen. # Hva er kjeden mettet med?
2 # Hvilken test viser stivelse? # jod-kaliumjodidløsning blir blåsvart # Fehlings væske blir rødbrun | bromvann blir fargeløst | lakmus blir rødt # Jod legger seg inne i spiralen. # Hvilken test bruker formen på kjeden?
2 # Hva skjer i en hydrolyse av sukrose? # Det dannes glukose og fruktose # Det dannes to glukose | Det dannes glukose og galaktose | Det dannes stivelse # Bier gjør dette med nektar. Blandingen er søtere enn sukrosen var. # Hva er sukrose satt sammen av? # s:sukrose
2 # Hvor lagrer dyr glukose som polysakkarid? # som glykogen i lever og muskler # som cellulose i huden | som stivelse i blodet | som sukrose i beina # Glykogen er sterkt forgrenet, så mange enzymer kan arbeide samtidig. # Hva heter dyrenes stivelse?
2 # Hvorfor er olivenolje flytende og smør fast ved romtemperatur? # Oljen har flere fettsyrer med knekk # Oljen har lengre fettsyrer | Smør inneholder ikke estere | Smør har flere dobbeltbindinger # Cis-dobbeltbindinger gir knekk, så molekylene pakker seg dårlig. # Hvordan ser en umettet fettsyre ut? # b:fett
3 # Hvorfor er glykogen mer forgrenet enn stivelse? # Dyr trenger glukosen raskere # Dyr kan ikke lage lange kjeder | Glykogen er laget av β-glukose | Glykogen må være uløselig i vann # Mange ender betyr at mange glukosemolekyler kan klippes av samtidig. # Hvor festes enzymene?
3 # Hvorfor er sukrose ikke et reduserende sukker? # Ringene kan ikke åpne seg # Det inneholder ikke oksygen | Det har for få karbonatomer | Det er allerede oksidert # Bindingen går mellom de to karbonatomene som ellers kunne blitt til en aldehyd- eller ketongruppe. # Hva må til for å få en aldehydgruppe? # s:sukrose
3 # Hvorfor er bomull så sterkt? # Rette kjeder holdes sammen av hydrogenbindinger # Kjedene er korte og ligger i spiral | Bomull har S–S-bindinger mellom kjedene | Glukosen er blitt til metallioner # Bomull er nesten ren cellulose. Hver hydrogenbinding er svak, men det er svært mange. # Hva slags form har celluloseskjeden?
3 # Hvorfor blir brød søtere når du tygger lenge? # Amylase i spyttet bryter ned stivelsen # Brødet slipper ut sukker som var gjemt | Syre i munnen lager sukrose | Tennene knuser glukosen # Det dannes maltose, som smaker søtt. Dette kan du trygt prøve selv. # Hvilket enzym finnes i spytt?
4 # Margarin ble før laget ved delvis å herde olje med hydrogen. Hva var problemet? # Det ble dannet transfett # Det ble for mange dobbeltbindinger | Fettet ble til protein | Oljen ble flytende igjen # Noen cis-bindinger ble til trans. Det øker risikoen for hjerte- og karsykdom, så mengden er regulert i dag. # Hva kan skje med cis på katalysatoren?
4 # Laktoseintolerante tåler ofte laktosefri melk. Hva er gjort med melken? # Laktosen er delt i glukose og galaktose # Laktosen er byttet med stivelse | Melken er kokt til laktosen fordampet | Proteinene er tatt ut # Enzymet laktase er tilsatt. Derfor smaker melken litt søtere. # Hva gjør enzymet laktase?
4 # Hvordan påvirker lav temperatur fettet i membranen til fisk som lever i iskaldt vann? # De har mer umettet fett, som holder seg mykt # De har mer mettet fett, som holder på varmen | Membranen har ikke fett i kulde | Fettet byttes ut med stivelse # Mettet fett ville blitt stivt. Derfor er fet fisk en god kilde til omega-3. # Hva slags fett er flytende i kulde?
4 # Du varmer stivelse og vann, og det tykner. Hva skjer? # Vann trenger inn mellom kjedene # Stivelsen blir til cellulose | Stivelsen fordamper | Glukosen kobles med esterbindinger # Hydrogenbindingene mellom kjedene brytes, og de binder vann i stedet. Slik lager vi saus. # Hva holder kjedene sammen før de varmes?
5 # Et ukjent sukker gir ikke utslag med Fehlings væske. Etter koking med syre gir det utslag. Hva kan det være? # sukrose # glukose | fruktose | maltose # Syren hydrolyserer sukrose til glukose og fruktose, som begge er reduserende. # Hva gjør varm syre med en glykosidbinding?
5 # To poteter står i kjøleskap og i romtemperatur. Den kalde smaker søtere etter noen uker. Hva er en god forklaring? # Enzymer har laget sukker av stivelsen # Kulden har laget ny stivelse | Vannet har fordampet, så stivelsen smaker søtt | Fett er blitt til sukker # Planten bryter ned stivelse i kulde. Sukkeret gir også mørkere farge når poteten stekes. # Hva kan bli til sukker i en potet?
5 # Forskere vil lage drivstoff av halm. Hvorfor er det vanskeligere enn av mais? # Cellulose er tettpakket og vanskelig å hydrolysere # Halm inneholder ikke karbon | Halm består av fett | Mais inneholder ferdig etanol # Enzymene kommer dårlig til. Fordelen med halm er at den ikke er mat. # Hva er halm laget av?`,
  T: [{ sp: "Er det et mono-, di- eller polysakkarid?", kurver: ["Monosakkarid", "Disakkarid", "Polysakkarid"], hva: ["monosakkarider", "disakkarider", "polysakkarider"], til: 3, enkel: true, hint: "Én, to eller mange enheter?", ting: SUK.map(([a, b, c]) => `${["monosakkarid", "disakkarid", "polysakkarid"].indexOf(b)} # ${a} # ${c} # 1`).join("\n") }, { sp: "Passer det til stivelse eller cellulose?", kurver: ["Stivelse", "Cellulose"], hva: ["stivelse", "cellulose"], fra: 2, enkel: true, hint: "Tenk på formen til kjeden og hva stoffet brukes til.", ting: R`0 # α-bindinger # Bindingen peker ned fra karbonatom 1 # 1
0 # spiral # Kjeden krøller seg # 1
0 # blir blåsvart med jod # Jod legger seg inni spiralen # 1
0 # energilager i poteter # Planten henter ut glukose når den trenger det # 1
0 # brytes ned av amylase # Enzymet passer til α-bindinger # 1
1 # β-bindinger # Annenhver enhet er snudd # 1
1 # rette kjeder # De ligger tett i fibrer # 1
1 # celleveggen i planter # Den gjør planten stiv # 1
1 # fiber i kosten # Vi mangler enzymet # 1
1 # bomull og papir # Nesten ren cellulose # 1` }],
  K: R`2 # Hva skjer med stivelsen i brød når du spiser? # amylase i spyttet begynner å dele kjeden | stivelsen deles videre i tynntarmen | maltose deles til glukose | glukose tas opp i blodet # Det starter i munnen.
4 # Hvordan tester du om en løsning inneholder sukrose? # prøv med Fehlings væske: ikke utslag | varm en ny prøve med litt syre | nøytraliser | prøv igjen med Fehlings væske: utslag # Sukrose må deles først.`,
  S: R`1 # Cellulose er bygget av glukose # Cellulose er bygget av fettsyrer
1 # Umettet fett har dobbeltbindinger i kjeden # Mettet fett har dobbeltbindinger i kjeden
2 # Glykosidbindinger brytes ved hydrolyse # Glykosidbindinger brytes ved addisjon
3 # Cis-dobbeltbindinger senker smeltepunktet # Cis-dobbeltbindinger øker smeltepunktet
4 # Sukrose er ikke reduserende # Sukrose er et reduserende sukker
5 # α- og β-glukose går over i hverandre i vann # α- og β-glukose kan aldri gå over i hverandre`,
  P: [["karbohydrat", "stivelse alfa enhet cellulose beta snudd"], ["fett", "glyserol ester mettet umettet dobbel"]], vP: 1.6, vekt: 5,
  E: [[1, 5, 2.2, polyO], [1, 5, 1.8, fettO]]
});
}
