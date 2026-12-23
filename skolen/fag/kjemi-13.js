/* Stjernereisen: kjemi 2 (VG3), del 1: fagspråk, metode, elektrokjemi og likevekt. Formatet står i OPPSKRIFT.md, og planen i plan/kjemi-13.js. */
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

/* ============================== FAGSPRÅK ============================== */
// Tre måter å snakke om det samme på: det vi ser, partiklene og symbolene
FIG.nivaa = () => F.svg(360, 236, [["Det vi ser", "Et blått salt løser seg i vann.", "bla"], ["Partiklene", "Ionene blir omgitt av vannmolekyler.", "oransje"], ["Symbolene", kjem("CuSO4(s) -> Cu^2+(aq) + SO4^2-(aq)"), "lilla"]].map(([a, b, f], i) => A.vis(`<rect x="8" y="${8 + i * 76}" width="344" height="66" rx="14" fill="${fv(f)}" fill-opacity=".16" stroke="${fv(f)}" stroke-width="2.4"/>` + F.tx(24, 35 + i * 76, a, { s: 17, a: "start", f }) + F.tx(24, 60 + i * 76, b, { s: 15, a: "start", v: 600 }), .2 + i * .9)).join(""), { alt: "Tre nivåer: det vi ser, partiklene og symbolene" });
lag({
  id: "kj2-fagsprak", navn: "Fagspråket i kjemi 2", ikon: "Aa", om: "Ordene, symbolene og enhetene du trenger for å lese og skrive kjemi presist.",
  forklar: () => [
    { t: "Kjemikere snakker om den samme hendelsen på tre nivåer. **Det vi ser**: noe skifter farge eller bobler. **Partiklene**: hva atomer, ioner og molekyler gjør. **Symbolene**: formler og likninger. En god forklaring går fra det ene nivået til det andre, og blander dem ikke.", f: FIG.nivaa() },
    { t: `Små tegn betyr mye. Klammer betyr alltid konsentrasjon i mol/L: ${kjem("[H3O^+]")} er ikke det samme som ${kjem("H3O^+")}. Tilstanden står i parentes, og «aq» betyr løst i vann.`, f: F.tabell([["Tegn", "Betyr"], [kjem("[Cl^-]"), "konsentrasjonen av kloridioner"], ["(s) (l) (g) (aq)", "fast, væske, gass, løst i vann"], ["⇌", "reaksjonen går begge veier"], ["Δ", "endring: slutt minus start"], ["°", "målt ved standardtilstand"], ["δ+ og δ−", "litt positiv og litt negativ"]]) },
    { t: "Mange fagord er satt sammen av de samme delene. Kan du delene, kan du gjette ordet: **hydro** er vann og **lyse** er spalting, så hydrolyse er å spalte med vann. **Elektro-lyse** er å spalte med strøm.", f: F.tabell([["Ledd", "Betyr", "Eksempel"], ["-lyse", "spalting", "hydrolyse"], ["-fil", "liker", "nukleofil"], ["-fob", "skyr", "hydrofob"], ["poly-", "mange", "polymer"], ["ekso-, endo-", "ut, inn", "endoterm"], ["iso-", "lik", "isomer"]]) },
    { t: "I organisk kjemi snakker vi om **funksjonelle grupper**: den delen av molekylet som bestemmer hvordan det reagerer. Dette er acetylsalisylsyre, virkestoffet i mange smertestillende tabletter. Det har både en karboksylgruppe og en estergruppe.", f: F.strek("aspirin", { gruppe: true, maks: 300 }) },
    { t: "Vær presis når du skriver. En **sterk** syre er fullstendig protolysert, mens en **konsentrert** syre har mye stoff per liter. **Mengde** er uklart: skriv masse, stoffmengde, volum eller konsentrasjon.", f: F.tabell([["Upresist", "Presist"], ["Syren er sterk (2 mol/L)", "Syren er konsentrert"], ["Saltet smelter i vannet", "Saltet løser seg i vannet"], ["Løsningen er full", "Løsningen er mettet"], ["Likevekten stopper", "Reaksjonene går like fort begge veier"]]) },
    { t: "Mange av ordene i kjemi 2 hører til en tegning. Her er en reaksjon mellom eten og hydrogenbromid. Trykk på delene og lær deg ordene: dem får du bruk for senere.", f: F.bilde("addisjon", { utforsk: true }) },
    { t: "Husk: si alltid **hva** som skjer (observasjonen), **hvorfor** (partiklene), og vis det med **symboler**. Skriv enheter bak alle tall, og bruk ett fagord riktig heller enn tre omtrent." }
  ],
  B: R`oksidasjon # avgivelse av elektroner, slik at oksidasjonstallet øker
reduksjon # opptak av elektroner, slik at oksidasjonstallet minker
buffer # løsning som holder pH nesten konstant når litt syre eller base tilsettes
ekvivalenspunkt # punktet i en titrering der stoffene har reagert i samme forhold som i likningen
nukleofil # partikkel med ledig elektronpar som søker et atom med for få elektroner
elektrofil # partikkel som mangler elektroner og tar imot et elektronpar
entropi # mål på hvor mange måter partiklene og energien kan være fordelt på
katalysator # stoff som gir reaksjonen en vei med lavere aktiveringsenergi, uten å brukes opp
overgangstilstand # den mest energirike og ustabile oppstillingen på veien fra reaktant til produkt
løselighetsprodukt # likevektskonstanten for et tungtløselig salt i en mettet løsning
monomer # lite molekyl som kan bindes sammen med mange andre til en lang kjede
polymer # svært langt molekyl som er bygget av mange like biter
karbokation # ion der et karbonatom har positiv ladning
radikal # partikkel med et enslig, uparet elektron
isomerer # stoffer med samme molekylformel, men ulik struktur
hydrolyse # reaksjon der vann spalter et molekyl i to deler
kondensasjon # reaksjon der to molekyler kobles sammen og et lite molekyl spaltes av
denaturering # endring av formen på et protein, slik at det mister funksjonen
retensjonstid # tiden et stoff bruker gjennom kolonnen i en kromatograf
protolyse # reaksjon der et proton går fra en syre til en base
elektrolytt # stoff som gir ioner i løsning eller smelte, slik at strøm kan ledes
aktivt sete # området i et enzym der substratet binder seg og reagerer`,
  Q: R`1 # Hva betyr hakeparentesen i ~[H3O^+]~? # konsentrasjonen i mol/L # massen i gram per liter | antall ioner i løsningen | stoffmengden i mol i kolben # Hakeparentes rundt en formel betyr alltid konsentrasjonen av stoffet, målt i mol/L. # Tenk på et likevektsuttrykk: hva setter vi inn der?
1 # Hva betyr (aq) bak en formel? # løst i vann # flytende stoff | fast stoff | gass # «aq» kommer av det latinske ordet for vann, aqua. Rent, flytende vann skrives derimot (l). # Ordet akvarium har samme opphav.
1 # Hva sier dobbeltpilen ⇌ i en likning? # Reaksjonen går begge veier # Reaksjonen går dobbelt så fort | Reaksjonen trenger varme for å gå | Reaksjonen er ferdig og har stoppet # Dobbeltpilen viser en likevekt: både reaksjonen mot høyre og reaksjonen mot venstre går hele tiden. # Se på spissene.
1 # Hvilken funksjonell gruppe har etansyre? # karboksylgruppe # estergruppe | aminogruppe | aldehydgruppe # Karboksylgruppen er COOH: et karbonatom med dobbeltbinding til O og enkeltbinding til OH. Den gir organiske syrer. # Navnet slutter på «syre». # s:etansyre
1 # Hva er enheten for stoffmengde? # mol # gram | mol/L | gram per mol # Stoffmengden n måles i mol. Mol/L er konsentrasjon, og g/mol er molar masse. # Ett av disse inneholder 6,02 · 10²³ partikler.
1 # Hva betyr endelsen «-lyse» i elektrolyse og hydrolyse? # spalting # lysutvikling | oppvarming | oppløsning ^^ Å løse seg opp er noe annet: da brytes ikke stoffet ned til andre stoffer. # Elektrolyse er spalting med strøm, og hydrolyse er spalting med vann. # Hva skjer med stoffet i begge tilfellene?
2 # Hva er forskjellen på en sterk og en konsentrert syre? # Sterk sier noe om protolysen, konsentrert om mol/L # Det er to ord for det samme, nemlig lav pH i løsningen | Sterk betyr mange mol per liter, konsentrert at alt er protolysert ^^ Du har byttet om de to ordene. | Sterke syrer er alltid mer konsentrerte enn svake syrer # En sterk syre er fullstendig protolysert i vann, uansett hvor tynn løsningen er. En konsentrert syre har mye løst stoff per liter. # Kan en sterk syre være fortynnet?
2 # Hva betyr tegnet ° i ΔH°? # målt ved standardtilstand # målt i grader celsius | målt ved likevekt | målt ved 0 °C # Ved standardtilstand er gassene ved 1 bar og løsningene 1 mol/L. Tabellverdiene gjelder som regel ved 25 °C. # Verdiene i en tabell må være målt under samme betingelser.
2 # Hva er riktig enhet for entropi i tabellene? # J/(K·mol) # kJ/mol | J/mol | mol/(L·s) # Entropi er energi per kelvin og mol. Derfor må du passe på: entalpi oppgis i kJ, men entropi i J. # Det må være med en temperatur.
2 # En elev skriver: «Sukkeret smeltet i teen.» Hva er presist? # Sukkeret løste seg i teen # Sukkeret ble spaltet av teen | Sukkeret kondenserte i teen | Sukkeret reagerte med teen # Å smelte er å gå fra fast til flytende stoff. Her blir sukkermolekylene spredt mellom vannmolekylene: sukkeret løser seg. # Blir sukkeret til en egen væske?
2 # Hva menes med at en gruppe er hydrofob? # Den blander seg dårlig med vann # Den binder seg lett til hydrogen | Den spaltes når vann kommer til | Den tiltrekkes av vannmolekyler ^^ Det er det motsatte: hydrofil. # Hydro er vann, og fob er en som skyr. Lange kjeder av karbon og hydrogen er hydrofobe. # Tenk på ordet fobi.
2 # Hvilken gruppe er felles for alle aminosyrer, i tillegg til karboksylgruppen? # aminogruppen, ~NH2~ # estergruppen, COOC | hydroksylgruppen, OH | aldehydgruppen, CHO # Navnet forteller det: en aminosyre har både en aminogruppe og en syregruppe (karboksylgruppen). # Se på første del av navnet. # >s:alanin
3 # Hvilken setning forklarer på partikkelnivå? # Kobberionene tar imot elektroner og blir atomer # Den blå løsningen blir svakere i fargen | Det legger seg et rødbrunt belegg på platen | ~Cu^2+(aq) + 2 e^- -> Cu(s)~ # Partikkelnivået handler om hva ioner, atomer og molekyler gjør. De to første er det vi ser, og den siste er symboler. # Hvilken setning sier hva partiklene gjør?
3 # Hva er mest presist om en reaksjon ved likevekt? # Reaksjonen går like fort begge veier # Alle reaksjonene i kolben har stoppet | Det er like mye av reaktanter og produkter | Alle reaktantene er brukt opp # Ved likevekt er farten den samme i begge retninger, så konsentrasjonene er konstante. De trenger ikke å være like store. # Hva er det som er likt?
3 # Hva er forskjellen på ekvivalenspunkt og endepunkt i en titrering? # Endepunktet er der indikatoren skifter farge # Ekvivalenspunktet er der byretten er helt tom | Endepunktet er der pH er nøyaktig sju i kolben | Det er to navn på akkurat det samme punktet # Ekvivalenspunktet er der stoffmengdene passer med likningen. Endepunktet er det vi ser. Med riktig indikator ligger de svært nær hverandre. # Det ene kan regnes ut, det andre kan ses.
3 # Hva heter gruppen COO mellom de to karbonkjedene i dette stoffet? # estergruppe # etergruppe ^^ En eter har bare ett oksygenatom, C–O–C. | karboksylgruppe ^^ Da måtte det stått et H på det ene oksygenatomet. | karbonylgruppe # En ester har C(=O)–O–C. I etyletanoat binder den sammen en rest av etansyre og en rest av etanol. # Den dannes av en syre og en alkohol. # s:etyletanoat
3 # Hva er oksidasjonsmiddelet i en redoksreaksjon? # Stoffet som selv blir redusert # Stoffet som selv blir oksidert | Stoffet som avgir elektroner | Stoffet som inneholder oksygen # Oksidasjonsmiddelet oksiderer noe annet. Da tar det imot elektronene, og blir selv redusert. # Et rengjøringsmiddel blir selv skittent.
4 # En rapport sier: «Vi tilsatte en mengde syre til mengden base.» Hva er den viktigste mangelen? # Det går ikke fram om det er masse, volum eller stoffmengde # Ordet syre burde stått med stor forbokstav | Det mangler hvem som utførte forsøket | Ordet base burde vært byttet ut med lut # Andre må kunne gjenta forsøket. Da må de vite volum og konsentrasjon, eller masse. «Mengde» sier ikke hvilken av dem det er. # Kunne du ha gjentatt forsøket?
4 # Hvilket ord beskriver best at vann spalter en ester? # hydrolyse # hydrering ^^ Hydrering er at vann legges til en dobbeltbinding, eller at vannmolekyler omgir ioner. | dehydrering | kondensasjon ^^ Det er den motsatte reaksjonen. # Hydrolyse er spalting ved hjelp av vann. Esteren blir til syre og alkohol igjen. # Vann og spalting: sett sammen ordleddene.
4 # Hva er feil i setningen «Katoden er alltid den positive polen»? # Katoden er negativ i en elektrolyse # Katoden er negativ i et galvanisk element | Katoden har ingen ladning i det hele tatt | Det er anoden som alltid er positiv # Katoden er alltid stedet for reduksjon. I en galvanisk celle er den positiv, men i en elektrolyse er den koblet til minuspolen. # Hva er det som alltid gjelder for katoden?
4 # Hva sier symbolet ‡ over en tegnet struktur? # At den er en overgangstilstand # At den er giftig ved innånding | At den finnes i to isomere former | At den er målt ved standardtilstand # Tegnet ‡ (dobbeltkors) markerer overgangstilstanden: toppen på energikurven. Den kan ikke isoleres. # Den står ofte i store klammer sammen med stiplede bindinger.
5 # En forklaring lyder: «Eddik lukter fordi [~CH3COOH~] er flyktig.» Hva er feil i fagspråket? # Klammene betyr konsentrasjon, ikke stoffet # Formelen for etansyre er skrevet feil | Eddik har ingen flyktige stoffer i seg | Flyktig betyr at stoffet løses lett i vann # Skriv enten «etansyre» eller formelen uten klammer. En konsentrasjon kan ikke være flyktig, men et stoff kan. # Hva er det som kan være flyktig?
5 # Hvilken overskrift på y-aksen er god nok i en graf? # ~[I2]~ (mmol/L) # Mengde jod | Konsentrasjon | Jod # Aksen må ha både størrelse og enhet. Da kan leseren bruke tallene uten å gjette. # Hva må du vite for å lese av et tall?
5 # «Reaksjonen er spontan, så den går fort.» Hva er innvendingen? # Spontan sier noe om retningen, ikke om farten # Spontane reaksjoner går alltid svært langsomt | Spontane reaksjoner må alltid ha en katalysator | Bare endoterme reaksjoner kan kalles spontane # Spontan betyr at reaksjonen kan gå uten tilført arbeid (ΔG er negativ). Diamant blir spontant til grafitt, men det tar ufattelig lang tid. # Tenk på jern som ruster.
5 # To grupper oppgir utbyttet som «godt» og «82 %». Hvorfor er det siste bedre fagspråk? # Det kan kontrolleres og sammenlignes # Det viser at stoffet er helt rent | Det er alltid riktigere enn et ord | Det viser hvor fort reaksjonen gikk # Et tall med enhet kan andre etterprøve. Prosenten sier likevel ikke noe om renheten: et urent stoff kan veie for mye. # Hva trenger en som skal gjenta forsøket?`,
  T: [{ sp: "Hvilket nivå hører beskrivelsen til?", kurver: ["Det vi ser", "Partiklene", "Symbolene"], hva: ["det vi ser", "beskrivelser av partiklene", "symboler"], hint: "Kan du se det med øynene, må du tenke deg det, eller er det skrevet med formler?", ting: R`0 # Løsningen blir rosa # Farge er en observasjon # 1
0 # Det bobler ved elektroden # Vi ser gassen # 1
0 # Det dannes et hvitt bunnfall # Bunnfallet er synlig # 1
0 # Temperaturen stiger fra 21 til 34 °C # Det leser vi av på et termometer # 2
0 # Sinkplaten blir tynnere # Det kan vi se og veie # 2
0 # Væsken deler seg i to lag # Lagene er synlige # 1
1 # Sinkatomer gir fra seg elektroner # Atomer og elektroner kan vi ikke se # 1
1 # Et proton går fra syren til vannet # Det handler om én partikkel # 1
1 # Vannmolekyler legger seg rundt ionene # Dette er en modell av det som skjer # 1
1 # Substratet passer inn i det aktive setet # Det handler om formen på molekyler # 2
1 # Dobbeltbindingen åpner seg # En binding er noe mellom atomer # 2
1 # Flere partikler kolliderer hvert sekund # Kollisjonene er på partikkelnivå # 2
2 # ~Ag^+(aq) + Cl^-(aq) -> AgCl(s)~ # Det er en reaksjonslikning # 1
2 # ~Zn -> Zn^2+ + 2 e^-~ # Det er en halvreaksjon # 1
2 # ΔG = ΔH − TΔS # Det er en formel med symboler # 2
2 # pH = −lg[~H3O^+~] # Det er en definisjon skrevet med symboler # 1
2 # ~HA + H2O <=> A^- + H3O^+~ # Dobbeltpil og formler er symboler # 2` },
  { sp: "Hvilken størrelse måles i denne enheten?", fra: 2, til: 3, utvalg: 3, enkel: true, kurver: ["Energi", "Konsentrasjon", "Entropi", "Ladning"], hint: "Se på hva det deles på: per liter, per mol eller per kelvin.", ting: R`0 # kJ/mol # Entalpi og Gibbs-energi er energi per mol # 1
0 # J # Joule er enheten for energi # 1
0 # kWh # Kilowattimer brukes om elektrisk energi. 1 kWh er 3,6 MJ # 2
1 # mol/L # Stoffmengde per liter løsning # 1
1 # mg/L # Masse per liter er også et mål på konsentrasjon # 2
1 # ppm # Deler per million er en svært lav konsentrasjon # 2
2 # J/(K·mol) # Energi per kelvin og mol # 1
2 # J/K # Entropien til en bestemt mengde stoff # 2
3 # C # Coulomb er enheten for elektrisk ladning # 1
3 # A·s # Én ampere i ett sekund er én coulomb # 2
3 # mAh # Milliamperetimer brukes om batterier. 1 mAh er 3,6 C # 2` }],
  L: R`2 # En syre som er fullstendig protolysert, kaller vi [sterk|konsentrert|mettet]. Er det mye av den per liter, er løsningen [konsentrert|sterk|spontan]. # Sterk og konsentrert er to ulike ting.
3 # Stoffet som avgir elektroner, blir [oksidert|redusert|hydrolysert] og er selve [reduksjonsmiddelet|oksidasjonsmiddelet|løsemiddelet]. # Reduksjonsmiddelet reduserer det andre stoffet.
4 # Reaksjonen er [spontan|rask|endoterm] fordi ΔG er negativ, men den går langsomt fordi [aktiveringsenergien|entropien|entalpien] er høy. # Spontan er retning, ikke fart.
5 # I en [mettet|konsentrert|sterk] løsning er det likevekt mellom fast stoff og ioner, og produktet av ionekonsentrasjonene er lik [løselighetsproduktet|syrekonstanten|oppløsningstallet]. # Mettet betyr at det ikke kan løses mer.`,
  S: R`1 # (aq) betyr løst i vann # (aq) betyr flytende vann
1 # Stoffmengde måles i mol # Stoffmengde måles i gram
1 # Hydrofobe stoffer blander seg dårlig med vann # Hydrofobe stoffer blander seg lett med vann
2 # En fortynnet syre kan være en sterk syre # En fortynnet syre er alltid en svak syre
2 # Δ betyr verdien etterpå minus verdien før # Δ betyr verdien før minus verdien etterpå
3 # Isomerer har samme molekylformel # Isomerer har ulik molekylformel
3 # Et radikal har et uparet elektron # Et radikal har et ekstra proton
4 # Reduksjonsmiddelet blir selv oksidert # Reduksjonsmiddelet blir selv redusert
4 # Ved likevekt er konsentrasjonene konstante # Ved likevekt er konsentrasjonene alltid like store
5 # En overgangstilstand kan ikke isoleres # En overgangstilstand kan samles på et filter
5 # Et mellomprodukt ligger i en bunn på energikurven # Et mellomprodukt ligger på en topp på energikurven`,
  RA: R`Tar opp elektroner # reduksjon # oksidasjon|protolyse|hydrolyse
Avgir elektroner # oksidasjon # reduksjon|kondensasjon|addisjon
Spalting med vann # hydrolyse # hydrering|elektrolyse|kondensasjon
Spalting med strøm # elektrolyse # hydrolyse|protolyse|pyrolyse
Liker vann # hydrofil # hydrofob|nukleofil|amfoter
Skyr vann # hydrofob # hydrofil|elektrofil|flyktig
Søker positiv ladning # nukleofil # elektrofil|hydrofob|isomer
Gruppen COOH # karboksyl # hydroksyl|amino|aldehyd
Gruppen OH # hydroksyl # karboksyl|amino|keton
Gruppen NH₂ # amino # nitro|amid|ester
Enheten for entropi # J/(K·mol) # kJ/mol|mol/L|V
Enheten for ladning # coulomb # volt|ampere|joule
Uparet elektron # radikal # kation|anion|dipol
C med pluss # karbokation # radikal|anion|nukleofil
Mange monomerer # polymer # isomer|dimer|ester`
});

/* ============================== USIKKERHET OG FEILKILDER ============================== */
// Blinken: spredning er tilfeldige feil, avstand fra midten er systematiske feil
const BLINK = { begge: [[-5, 3], [4, 6], [2, -6], [-6, -5], [6, -1]], presis: [[27, -26], [34, -21], [30, -33], [37, -29], [26, -34]], riktig: [[-30, 8], [25, 22], [8, -34], [-14, -22], [12, 30]], ingen: [[38, 4], [10, -38], [46, -34], [22, 24], [50, 22]] };
const blink = (l, d = .3) => F.svg(l.length > 1 ? 340 : 170, l.length > 2 ? 336 : 168, l.map((k, i) => { const x = 85 + (i % 2) * 170, y = 78 + (i >> 1) * 168; return `<g transform="translate(${x} ${y})">${[64, 46, 28, 11].map((q, j) => `<circle r="${q}" fill="${["#dbe7fb", "#ffffff", "#dbe7fb", "#ff9a8c"][j]}" stroke="#5b6b95" stroke-width="1.5"/>`).join("")}${BLINK[k].map(([a, b], j) => A.inn(`<circle cx="${a}" cy="${b}" r="5" fill="#1d1a2f" stroke="#fff" stroke-width="1.4"/>`, d + i * .5 + j * .12)).join("")}</g>` + (l.length > 1 ? F.tx(x, y + 84, "ABCD"[i], { s: 17 }) : ""); }).join(""), { alt: "Blinker med fem treff hver", maks: l.length > 1 ? 420 : 230 });
Object.assign(FIG, { blink4: () => blink(["begge", "presis", "riktig", "ingen"]), blinkPresis: () => blink(["presis"]), blinkRiktig: () => blink(["riktig"]) });
const d2 = x => tall(x, 2);
// Avlesninger fra en byrette: den første er en grovtitrering som ligger for høyt
const titreringer = (r, v) => { const l = [0, 1, 2].map(() => Math.round((v + r.hel(-3, 3) / 100) * 100) / 100); return l; };
const snittO = (n, r) => { const v = r.des(14, 33, 2), grov = Math.round((v + r.des(.6, 1.4, 2)) * 100) / 100; let l = titreringer(r, v); if (new Set(l).size < 2) l[2] = Math.round((l[2] + .03) * 100) / 100; const s = l.reduce((a, b) => a + b) / 3, alle = (l.reduce((a, b) => a + b) + grov) / 4;
  return reg(`En titrering ble gjort fire ganger. Hvilket volum bør brukes i utregningen?`, s, "d2", "mL", [[`\\frac{${l.map(d2).join("+")}}{3}`, "den første var en grovtitrering, og tas ikke med"], [`= ${d2(s)}\\text{ mL}`]], { fig: F.tabell([["Titrering", "Volum (mL)"], ["1", d2(grov)], ...l.map((x, i) => [String(i + 2), d2(x)])]), tol: .011, hint: "Ett av resultatene skiller seg klart ut. Hvorfor kan det være slik med det første?", feil: [[alle, "Du tok med den første titreringen. Den går vanligvis fort, for å finne ut omtrent hvor endepunktet er."]], t: "Den første titreringen er en rask prøve og bommer ofte. De tre andre ligger tett, så gjennomsnittet av dem er best." }); };
const relO = (n, r) => { const [navn, u, lav, hoy, e, d] = r.av([["En byrette har usikkerheten ±0,05 mL. Volumet som ble tilsatt, er", .05, 8, 40, "mL", 2], ["En vekt har usikkerheten ±0,01 g. Prøven veier", .01, .4, 6, "g", 2], ["En målesylinder har usikkerheten ±0,5 mL. Volumet er", .5, 12, 95, "mL", 1], ["En temperaturstigning er målt med usikkerheten ±0,2 °C. Den var på", .2, 4, 30, "°C", 1], ["En pipette har usikkerheten ±0,03 mL. Volumet er", .03, 5, 25, "mL", 2]]), x = r.des(lav, hoy, d);
  return reg(`${navn} ${tall(x, d)} ${e}. Hvor stor er den relative usikkerheten i prosent?`, u / x * 100, 2, "%", [[`\\frac{${tall(u)}}{${tall(x, d)}} \\cdot 100\\,\\%`, "usikkerheten delt på verdien"], `= ${gf(u / x * 100, 2)}\\,\\%`], { hint: "Relativ usikkerhet er usikkerheten delt på selve verdien.", feil: [[u / x, "Du mangler å gange med 100 for å få prosent."], [x / u, "Du delte motsatt vei."]], t: "Relativ usikkerhet forteller hvor stor usikkerheten er sammenlignet med verdien. Jo større verdi, jo mindre betyr den samme usikkerheten." }); };
const siffO = (n, r) => { const m = r.hel(1, 4), siff = r.hel(1, 9) + Array.from({ length: m - 1 }, (_, i) => i === m - 2 && r.sjanse(.5) ? "0" : r.hel(0, 9)).join(""), form = n < 2 ? r.hel(0, 1) : r.hel(0, 2), s = form === 0 ? (m > 1 ? siff[0] + "," + siff.slice(1) : siff) : form === 1 ? "0," + "0".repeat(r.hel(0, 3)) + siff : (m > 1 ? siff[0] + "," + siff.slice(1) : siff) + " · 10" + hev(r.av([-9, -5, -4, -3, 4, 5]));
  return { type: "valg", sp: `Hvor mange gjeldende siffer har tallet **${s}**?`, valg: ["1", "2", "3", "4", "5"], svar: String(m), hint: "Begynn å telle ved det første sifferet som ikke er null. Nuller til slutt teller med.", losning: `Nuller foran det første sifferet viser bare hvor kommaet står, og teller ikke. Nuller bak teller. ${form === 2 ? "Tierpotensen teller heller ikke. " : ""}Tallet har **${m}** gjeldende siffer.` }; };
const presO = (n, r) => { const v = r.des(18, 32, 2), sm = r.av([2, 3, 4]), lag2 = k => Array.from({ length: 4 }, () => Math.round((v + r.hel(-k, k) / 100) * 100) / 100), l = [lag2(sm), lag2(sm * 9), lag2(sm * 16)], br = x => Math.max(...x) - Math.min(...x); if (!(br(l[0]) + .1 < br(l[1]) && br(l[1]) + .1 < br(l[2]))) return presO(n, r); const o = r.bland([0, 1, 2]), mest = r.sjanse(.5);
  return { type: "valg", sp: `Tre grupper titrerte samme prøve fire ganger. Hvilken gruppe har ${mest ? "best" : "dårligst"} presisjon?`, fig: F.tabell([["Gruppe", "Volum (mL)"], ...o.map((x, i) => ["ABC"[i], l[x].map(d2).join("  ·  ")])]), valg: ["Gruppe A", "Gruppe B", "Gruppe C"], svar: "Gruppe " + "ABC"[o.indexOf(mest ? 0 : 2)], hint: "Presisjon handler om hvor tett målingene ligger på hverandre. Se på største og minste verdi.", losning: `Forskjellen mellom største og minste måling:\n${o.map((x, i) => `**Gruppe ${"ABC"[i]}:** ${d2(br(l[x]))} mL`).join("\n")}\n${mest ? "Minst" : "Størst"} spredning gir ${mest ? "best" : "dårligst"} presisjon.` }; };
lag({
  id: "kj2-usikkerhet", navn: "Forsøk, risiko og usikkerhet", ikon: "±", om: "Planlegge trygt, finne feilkildene og si hvor sikkert svaret er.",
  forklar: () => [
    { t: "Ingen måling er helt nøyaktig. Titrerer du den samme prøven tre ganger, får du 24,35, 24,40 og 24,30 mL. Det betyr ikke at du har gjort noe galt. Det viktige er å vite **hvor stor** usikkerheten er, og hva den kommer av.", f: F.bilde("volumetrisk", { navn: ["pipette", "maalekolbe", "byrette", "menisk"] }) },
    { t: "**Presisjon** er hvor tett målingene ligger på hverandre. **Nøyaktighet** er hvor nær de er den sanne verdien. I A er begge gode. I B er presisjonen god, men alle bommer på samme måte. I C er spredningen stor, men gjennomsnittet treffer nesten. I D er ingen av delene gode.", f: FIG.blink4() },
    { t: "**Tilfeldige feil** gir spredning til begge sider, for eksempel når du leser av menisken litt ulikt hver gang. De blir mindre når du måler flere ganger og tar gjennomsnittet. **Systematiske feil** drar alle målingene samme vei, for eksempel en vekt som viser 0,2 g for mye. Da hjelper det ikke å måle flere ganger: utstyret må kalibreres.", f: F.bilde("phmeter", { navn: ["knapper", "buffere", "elektrode"] }) },
    { t: "Den **relative usikkerheten** er usikkerheten delt på verdien. En byrette med ±0,05 mL gir liten relativ usikkerhet når du bruker 25 mL, men stor når du bare bruker 2 mL. Derfor velger vi fortynningen slik at volumet blir passe stort.", f: steg([["\\frac{0,05}{25,00}\\cdot 100\\,\\% = 0,2\\,\\%", "25 mL: liten usikkerhet"], ["\\frac{0,05}{2,00}\\cdot 100\\,\\% = 2,5\\,\\%", "2 mL: mye større"]]) },
    { t: "Svaret skal ha like mange **gjeldende siffer** som det minst nøyaktige tallet i regnestykket. Nuller foran teller ikke, nuller bak teller. Rund bare av til slutt, ellers blir avrundingen en egen feilkilde.", f: F.tabell([["Tall", "Gjeldende siffer"], ["0,0250", "3"], ["24,35", "4"], ["1,8 · 10⁻⁵", "2"], ["0,0250 · 24,35", "3 i svaret"]]) },
    { t: "Når du drøfter en feilkilde, skal du si **hvilken vei** den drar svaret. Eksempel: en luftboble i spissen av byretten slipper ut under titreringen. Da leser du av et for stort volum, og konsentrasjonen du regner ut, blir for høy. Trykk på delene og tenk ut hva som kan gå galt ved hver av dem.", f: F.bilde("titreroppsett", { utforsk: true }) },
    { t: "Før forsøket gjør du en **risikovurdering**: hva kan gå galt, hvor sannsynlig er det, og hvor alvorlig blir det? Velg tiltakene ovenfra i lista. Verneutstyr er siste utvei, ikke den første.", f: F.flyt(["Bytt ut med noe mindre farlig", "Avtrekk og riktig utstyr", "Gode rutiner og små mengder", "Briller, frakk og hansker"], { farger: ["gronn", "bla", "oransje", "rod"] }) },
    { t: "Husk: spredning er tilfeldige feil, skjevhet er systematiske feil. En god feilkilde i en rapport har tre deler: **hva** som var usikkert, **hvilken vei** det drar svaret, og **hvordan** det kan bli bedre neste gang." }
  ],
  B: R`presisjon # hvor tett gjentatte målinger ligger på hverandre
nøyaktighet # hvor nær målingene er den sanne verdien
tilfeldig feil # feil som varierer og drar noen målinger opp og andre ned
systematisk feil # feil som drar alle målingene i samme retning
kalibrering # å stille inn måleutstyret mot noe med kjent verdi
blindprøve # prøve uten stoffet vi leter etter, behandlet helt likt som de andre
relativ usikkerhet # usikkerheten delt på verdien, ofte i prosent
parallell # gjentatt måling av den samme prøven på samme måte
risikovurdering # gjennomgang av hva som kan gå galt, og hvor sannsynlig og alvorlig det er
standardavvik # tall som sier hvor mye målingene sprer seg rundt gjennomsnittet
sikkerhetsdatablad # dokument om farer, vern og førstehjelp for et kjemikalium
standardløsning # løsning med nøyaktig kjent konsentrasjon`,
  Q: R`1 # Hvilken blink viser god presisjon, men dårlig nøyaktighet? # B # A | C | D # Treffene i B ligger tett sammen, men alle er på samme feil sted. Det er tegn på en systematisk feil. # Presisjon er at treffene ligger tett. # blink4
1 # Hvilken blink viser at spredningen er stor, men at gjennomsnittet treffer omtrent? # C # A | B | D # I C ligger treffene spredt rundt midten. Tar vi gjennomsnittet, havner vi nær sentrum. # Se etter treff på alle sider av midten. # blink4
1 # Hvorfor gjør vi en titrering flere ganger? # For å gjøre de tilfeldige feilene mindre # For å bli kvitt de systematiske feilene | For at reaksjonen skal bli helt ferdig | For at indikatoren skal få sterkere farge # Når vi tar gjennomsnittet av flere målinger, jevner de tilfeldige feilene seg ut. En systematisk feil blir der like fullt. # Hvilke feil drar noen ganger opp og andre ganger ned?
1 # Hvor på menisken skal volumet av vann leses av? # på det laveste punktet # på kanten langs glasset | midt mellom kanten og bunnen | på det høyeste punktet # Vann kryper litt oppover glasset. Skalaen er laget for bunnen av buen, og øyet må være i samme høyde. # Se på buen i forstørrelsen. # b:volumetrisk
2 # Hva gjør du med en vekt som viser 0,15 g når den er tom? # nullstiller og kalibrerer den # tar flere målinger og regner gjennomsnitt ^^ Alle målingene blir 0,15 g for høye, så gjennomsnittet blir også feil. | veier inn mindre hver gang | bruker den som den er, men runder av # Det er en systematisk feil. Den går ikke bort ved å gjenta målingen. # Er feilen den samme hver gang?
2 # Hvilket tiltak skal vurderes først i en risikovurdering? # å bytte til et mindre farlig stoff # å bruke tykkere hansker | å ha vernebriller lett tilgjengelig | å sette opp skilt om faren # Det beste er å fjerne faren. Verneutstyr hjelper bare den som har det på, og bare hvis det brukes riktig. # Hva fjerner selve faren?
2 # Hva er en blindprøve? # en prøve uten stoffet som skal måles # en prøve der eleven ikke får se fargen | en prøve som er tatt i et mørkt rom | en prøve der navnet på stoffet er skjult # Blindprøven behandles likt som de andre. Gir den utslag, kommer signalet fra noe annet enn stoffet vi leter etter. # Hva kan den avsløre?
2 # En byrette skylles til slutt med titrerløsningen, og ikke med vann. Hvorfor? # Vannrester ville fortynnet løsningen # Vann ville reagert kraftig med glasset | Løsningen ville ellers fått feil farge | Vannet ville tettet igjen kranen # Henger det vann igjen, blir titrerløsningen tynnere enn vi tror. Da trengs det mer av den, og svaret blir for høyt. # Hva skjer med konsentrasjonen?
3 # 0,0250 mol/L ganges med 24,3 mL. Hvor mange gjeldende siffer skal svaret ha? # 3 # 2 | 4 | 5 # Begge tallene har tre gjeldende siffer: nullene foran 25 teller ikke, men nullen bak gjør det. # Tell hvert tall for seg.
3 # Konsentrasjonen ble 0,1042 mol/L med usikkerheten 0,003 mol/L. Hvordan bør svaret oppgis? # 0,104 ± 0,003 mol/L # 0,1042 ± 0,003 mol/L | 0,1 ± 0,003 mol/L | 0,10420 ± 0,00300 mol/L # Siste siffer i svaret skal stå på samme plass som usikkerheten. Flere siffer later som om vi vet mer enn vi gjør. # Hvilken desimal er usikker?
3 # Hvor bør du bruke den minst nøyaktige målingen, en målesylinder, i en titrering? # til vannet som tynner ut prøven i kolben # til prøven av syren som skal undersøkes | til å måle volumet fra byretten | til å lage standardløsningen # Ekstra vann endrer ikke stoffmengden av syre i kolben. De andre volumene går rett inn i utregningen. # Hvilket volum er ikke med i utregningen?
3 # Du måler temperaturstigningen i et isoporbeger. Hva er den viktigste systematiske feilen? # Noe varme går tapt til omgivelsene # Termometeret leses av litt ulikt | Romtemperaturen svinger litt opp og ned | Stoffmengden blir forskjellig hver gang # Varmen lekker alltid samme vei: ut. Derfor blir temperaturstigningen for lav hver gang. # Hvilken feil drar alltid samme vei? # b:kalorimeter
4 # En elev titrerer med natriumhydroksid som har stått åpent og tatt opp ~CO2~. Hva skjer med svaret? # Konsentrasjonen av syren blir for høy # Konsentrasjonen av syren blir for lav | Svaret blir riktig, men mer usikkert | Indikatoren skifter farge før tiden # Noe av ~OH^-~ har reagert med ~CO2~, så konsentrasjonen på flasken er for høy. Vi må bruke mer av løsningen, og regner ut for mye syre. # Må vi bruke mer eller mindre fra byretten?
4 # Hvilken forbedring gir minst relativ usikkerhet i volumet fra byretten? # Å fortynne titrerløsningen, så det trengs 20 mL i stedet for 2 mL # Å bruke en sterkere titrerløsning, så det trengs bare 1 mL | Å bruke en større kolbe til prøven | Å dryppe raskere, så målingen går fortere # Usikkerheten i avlesningen er den samme, men den deles på et større volum. # Usikkerheten er fast. Hva bør da være stort?
4 # En gruppe damper inn en mettet løsning og veier saltet for å finne løseligheten. Verdien blir for høy hver gang. Hva kan være grunnen? # Saltet var ikke helt tørt da det ble veid # Romtemperaturen varierte litt fra gang til gang ^^ Det ville gitt spredning til begge sider. | Prøvene ble veid i tilfeldig rekkefølge | De gjorde forsøket flere ganger enn de andre # Er det vann igjen i saltet, blir massen for stor hver gang. Det er en systematisk feil. # Hva får alt til å veie for mye?
4 # Hvorfor er det dumt å runde av hvert mellomsvar til to siffer? # Avrundingene legger seg oppå hverandre # Kalkulatoren regner feil med to siffer | Svaret får for mange gjeldende siffer | Enhetene faller bort underveis # Hver avrunding gir en liten feil. Ta med minst ett siffer ekstra underveis, og rund av til slutt. # Hva skjer etter fem avrundinger på rad?
5 # Tre skoler måler samme vannprøve: 41,2 ± 0,2, 41,3 ± 0,3 og 44,8 ± 0,2 mg/L. Hva er mest rimelig å gjøre først? # sjekke om den tredje skolen har en systematisk feil # ta gjennomsnittet av de tre og oppgi 42,4 mg/L | stryke de to første, siden de er like | bruke den siste, siden usikkerheten er minst # To uavhengige målinger er enige innenfor usikkerheten. Den tredje ligger langt unna, så noe systematisk kan være galt, for eksempel kalibreringen. # Overlapper måleområdene?
5 # Et forsøk skal vise om en katalysator virker. Gruppen bruker finere pulver i prøven med katalysator enn i prøven uten. Hva er problemet? # To ting er endret samtidig # Pulver kan ikke brukes i slike forsøk | Katalysatoren brukes opp underveis | Det er for få målepunkter i forsøket # Større overflate øker også farten. Da vet vi ikke hva som er årsaken. Bare katalysatoren skulle vært forskjellig. # Hvor mange variabler er ulike?
5 # Standardavviket er 0,04 mL i serie A og 0,40 mL i serie B. Gjennomsnittene er like. Hva kan vi si sikkert? # A har mindre tilfeldige feil enn B # A er nærmere den sanne verdien enn B | B har en systematisk feil, men ikke A | Begge seriene er like nøyaktige som fasiten # Standardavviket måler bare spredningen. En systematisk feil kan finnes i begge uten at tallene viser det. # Hva sier standardavviket ingenting om?`,
  T: [{ sp: "Hva slags feil er dette?", kurver: ["Tilfeldig feil", "Systematisk feil"], hva: ["tilfeldige feil", "systematiske feil"], hint: "Drar feilen alltid samme vei, eller hopper den fram og tilbake?", ting: R`0 # Menisken leses av litt ulikt hver gang # Noen ganger for høyt, andre ganger for lavt # 1
0 # Dråpene fra byretten er litt ulike i størrelse # Det varierer til begge sider # 1
0 # Tallet på vekten hopper litt opp og ned # Det gir spredning # 1
0 # Endepunktet oppfattes litt forskjellig fra gang til gang # Fargen vurderes ulikt hver gang # 2
0 # Trekk i rommet får vekten til å svinge # Svingningene går begge veier # 2
0 # Stoppeklokka startes litt for sent eller litt for tidlig # Reaksjonstiden varierer # 1
1 # Vekten viser 0,2 g for mye # Alle massene blir like mye for store # 1
1 # pH-meteret er ikke kalibrert # Alle verdiene forskyves samme vei # 1
1 # Standardløsningen er svakere enn det står på flasken # Alle svarene blir for høye # 1
1 # Isoporkoppen slipper alltid ut litt varme # Temperaturstigningen blir for lav hver gang # 2
1 # Øyet er alltid høyere enn menisken når volumet leses av # Skrå avlesning den samme veien gir den samme feilen # 2
1 # Bunnfallet er fuktig når det veies # Massen blir for stor hver gang # 2` },
  { sp: "En syre titreres med natriumhydroksid. Hva skjer med konsentrasjonen av syre som vi regner ut?", sort: "En syre titreres med natriumhydroksid. Hva skjer med den utregnede konsentrasjonen av syren?", fra: 3, enkel: true, kurver: ["Blir for høy", "Blir for lav", "Påvirkes ikke"], hint: "Spør først: leser vi av et for stort eller for lite volum fra byretten? Eller er det for lite syre i kolben?", ting: R`0 # En luftboble i byretten slipper ut underveis # Volumet vi leser av, blir for stort # 1
0 # Det titreres forbi endepunktet # Vi har brukt for mye base # 1
0 # Byretten er skylt med vann rett før bruk # Basen blir fortynnet, så vi trenger mer av den # 2
0 # En dråpe base havner utenfor kolben # Den er med i volumet, men har ikke reagert # 2
1 # Pipetten er skylt med vann rett før prøven tas ut # Prøven blir fortynnet, så det er mindre syre i kolben # 2
1 # Litt av prøven spruter opp på glasset og blir der # Den syren reagerer ikke # 2
1 # Titreringen stoppes før fargeskiftet # Vi har brukt for lite base # 1
1 # Det renner ut litt av prøven før titreringen # Det er mindre syre igjen # 1
2 # Kolben er våt av rent vann før prøven tas i # Stoffmengden av syre er den samme # 2
2 # Vi skyller ned kanten av kolben med vann underveis # Vann endrer ikke stoffmengden syre # 2
2 # Vi tilsetter litt ekstra vann, så fargen synes bedre # Vannet reagerer ikke med basen # 1
2 # Byretten starter på 1,20 mL i stedet for 0,00 mL # Vi bruker forskjellen mellom to avlesninger # 2` }],
  K: R`2 # Sett tiltakene i den rekkefølgen de bør vurderes. # bytte ut stoffet med et mindre farlig | bruke avtrekk | lage gode rutiner for arbeidet | bruke briller og hansker # Det som fjerner faren helt, kommer først. # Jo høyere oppe i rekka, jo mindre avhengig er vi av at hver enkelt gjør alt riktig.
3 # Sett stegene i en titrering i riktig rekkefølge. # skylle byretten med titrerløsningen | fylle byretten og fjerne luftbobler | pipettere prøven over i kolben | dryppe til fargen skifter | lese av volumet til slutt # Byretten må være klar før prøven tas ut.
4 # Hvordan drøfter du en feilkilde i en rapport? # si hva som var usikkert | forklare hvordan det påvirket målingen | si om svaret ble for høyt eller for lavt | foreslå en forbedring # Gå fra årsak til virkning, og så til løsning.`,
  S: R`1 # Flere målinger gjør de tilfeldige feilene mindre # Flere målinger fjerner de systematiske feilene
1 # Nuller foran det første sifferet teller ikke som gjeldende # Alle nuller i et tall teller som gjeldende siffer
2 # En kalibrert vekt kan likevel gi tilfeldige feil # En kalibrert vekt gir alltid helt nøyaktige målinger
2 # God presisjon betyr ikke at svaret er riktig # God presisjon betyr at svaret alltid er riktig
3 # Den relative usikkerheten blir mindre når verdien er større # Den relative usikkerheten blir større når verdien er større
3 # Verneutstyr er det siste tiltaket vi støtter oss på # Verneutstyr er det første og viktigste tiltaket
4 # Ekstra vann i kolben endrer ikke stoffmengden av syre # Ekstra vann i kolben gir for lav stoffmengde av syre
4 # Et stort standardavvik betyr stor spredning # Et stort standardavvik betyr stor systematisk feil
5 # To målinger er enige hvis områdene med usikkerhet overlapper # To målinger er enige bare hvis tallene er helt like
5 # En blindprøve kan avsløre forurensning i kjemikaliene # En blindprøve viser hvor flink den som måler, er`,
  P: [["titreroppsett", "byrette kran titrant kolbe prove rorer stativ"], ["volumetrisk", "pipette ballong merke1 maalekolbe byrette menisk"]], vP: 1.6,
  E: [[1, 3, 2.2, siffO], [2, 5, 2.4, relO], [2, 5, 2, snittO], [1, 4, 1.8, presO], [4, 5, 1.4, siffO]]
});

/* ============================== MODELLER OG TEORIER ============================== */
const SYREHIST = [[1887, "Arrhenius: syrer gir H⁺"], [1923, "Brønsted og Lowry: syrer gir fra seg protoner"], [1923, "Lewis: syrer tar imot elektronpar"]];
FIG.syrer = () => F.tabell([["Modell", "En syre …", "En base …"], ["Arrhenius", `gir ${kjem("H^+")} i vann`, `gir ${kjem("OH^-")} i vann`], ["Brønsted", "avgir et proton", "tar opp et proton"], ["Lewis", "tar imot et elektronpar", "gir et elektronpar"]]);
FIG.atomer = () => F.bilde("modeller", { navn: true });
FIG.laas = () => F.bilde("enzymkatalyse", { navn: ["substrat", "aktiv", "kompleks"] });
FIG.tidslinje = () => F.tidslinje([[1864, "Massevirkningsloven"], [1887, "Syrer gir H⁺"], [1923, "Protonmodellen"], [1953, "DNA-spiralen"]]);
lag({
  id: "kj2-modeller", navn: "Slik blir kunnskap til", ikon: "🧩", om: "Hvorfor modeller endrer seg, og hvordan forskere samarbeider om dem.",
  forklar: () => [
    { t: "Ingen har sett et elektron gå fra sink til kobber. Likevel forklarer vi batterier med det. En **modell** er et forenklet bilde av virkeligheten som forklarer det vi observerer, og som kan forutsi noe nytt. En modell er ikke sann eller falsk: den er mer eller mindre **nyttig**.", f: F.molekyl("vann", { stil: "kule" }) },
    { t: "Atommodellen er byttet ut flere ganger, og hver gang fordi et forsøk ikke passet. Rutherford skjøt små partikler mot gullfolie. Noen få spratt tilbake, og det kunne ikke rosinbollen forklare. Trykk på modellene og les om dem.", f: F.bilde("modeller", { utforsk: true }) },
    { t: `Den nye modellen gjør ikke alltid den gamle ubrukelig. Arrhenius forklarte syrer i vann. Brønsted og Lowry kom hver for seg i 1923 fram til en videre modell, som også dekker ${kjem("NH3")} og reaksjoner uten vann. Lewis gikk enda lenger. Vi velger den enkleste modellen som er god nok.`, f: FIG.syrer() },
    { t: "**Massevirkningsloven** kom fra Norge. I 1864 la Cato Guldberg og Peter Waage fram hvordan likevekter avhenger av stoffmengdene. Den ene var matematiker, den andre kjemiker. De skrev på norsk, så arbeidet ble lite kjent før det ble oversatt. Kunnskap må deles for å få betydning.", f: FIG.tidslinje() },
    { t: "Strukturen til DNA ble funnet i 1953 ved å sette sammen bidrag fra mange: Rosalind Franklin og Raymond Gosling tok røntgenbilder, Erwin Chargaff målte mengden av basene, og James Watson og Francis Crick bygde modellen. Franklins data ble brukt uten at hun visste det. Åpenhet og ærlig kreditering er en del av god forskning.", f: F.bilde("dnakjemi", { navn: ["ryggrad", "to", "tre"] }) },
    { t: "Slik blir en ny idé til kunnskap: andre må kunne **etterprøve** den. I 1989 meldte to forskere at de hadde fått til kjernefusjon i et beger ved romtemperatur. Laboratorier over hele verden prøvde å gjenta forsøket, og klarte det ikke. Da ble påstanden forkastet.", f: F.flyt(["En observasjon passer ikke", "Ny hypotese", "Forsøk og data", "Fagfeller vurderer", "Andre gjentar forsøket"], { ring: true }) },
    { t: "Modeller finnes også i datamaskiner. Kunstig intelligens kan forutsi formen på proteiner ut fra rekkefølgen av aminosyrer, og ga Nobelprisen i kjemi i 2024. Programmet hadde lært av mange tusen strukturer som forskere hadde målt og delt åpent gjennom flere tiår.", f: F.bilde("proteinstruktur", { navn: ["primar", "tertiar"] }) },
    { t: "Husk: spør alltid **hva modellen forklarer**, **hva den ikke kan forklare**, og **hvilke data** som ligger bak. En teori i naturfag er ikke en gjetning, men en forklaring som har tålt mange forsøk på å velte den." }
  ],
  B: R`modell # forenklet bilde av virkeligheten som forklarer og forutsier
hypotese # mulig forklaring som kan testes med forsøk
teori # forklaring som er prøvd mange ganger og støttes av mye data
naturlov # beskrivelse av en sammenheng som alltid er observert, ofte skrevet som en formel
fagfellevurdering # andre eksperter leser og kritiserer arbeidet før det publiseres
etterprøvbarhet # at andre kan gjenta forsøket og få det samme resultatet
falsifisering # å vise med data at en hypotese ikke stemmer
simulering # å la en datamaskin regne ut hva en modell forutsier
paradigmeskifte # stor endring i hvordan et helt fagfelt tenker
korrelasjon # to størrelser som varierer sammen, uten at den ene må være årsaken
tverrfaglig # samarbeid mellom forskere med ulik fagbakgrunn
åpne data # måleresultater som alle kan hente og bruke`,
  Q: R`1 # Hva er en modell i kjemi? # et forenklet bilde som forklarer det vi observerer # et nøyaktig fotografi av hvordan atomene ser ut | en påstand som ingen har undersøkt ennå | en gjenstand av plast som brukes i undervisningen # Kuler og pinner, formler og likninger er alle modeller. De tar med det viktige og utelater resten. # Hva skal den brukes til?
1 # Hvem formulerte massevirkningsloven? # Guldberg og Waage # Watson og Crick | Brønsted og Lowry | Marie og Pierre Curie # Cato Guldberg og Peter Waage la fram loven i Kristiania (Oslo) i 1864. # De var norske. # >tidslinje
1 # Hva betyr det at et forsøk er etterprøvbart? # at andre kan gjenta det og få samme resultat # at det bare kan gjøres én gang | at resultatet er bestemt på forhånd | at det er utført av en kjent forsker # Metoden må være beskrevet så godt at andre kan gjøre det samme. Først da kan vi stole på resultatet. # Å etterprøve er å prøve på nytt.
1 # Hva er forskjellen på en hypotese og en teori? # En teori er støttet av mye data # En hypotese er alltid feil | En teori er bare en løs gjetning | En hypotese er bevist en gang for alle # En hypotese er et forslag vi kan teste. En teori har tålt mange tester og forklarer mange observasjoner. # Hvilken av dem er mest prøvd?
1 # Hvilken modell sier at elektronene går i bestemte baner rundt kjernen? # skallmodellen til Bohr # kulemodellen til Dalton | rosinbollemodellen til Thomson | elektronskyen fra kvantefysikken # Bohr foreslo i 1913 at elektronene har bestemte energinivåer. Det forklarte linjene i spekteret til hydrogen. # Ordet skall er en god hjelp. # b:modeller
2 # Hvorfor ble rosinbollemodellen forkastet? # Noen partikler spratt tilbake fra gullfolien # Elektronet ble oppdaget og veid | Ingen likte navnet på modellen | Atomene viste seg å være helt massive # Var den positive ladningen smurt utover, skulle alle partiklene gått rett gjennom. At noen spratt tilbake, viste at atomet har en liten, tung kjerne. # Tenk på forsøket til Rutherford.
2 # Hva sier protonmodellen til Brønsted og Lowry at en syre er? # et stoff som avgir protoner # et stoff som gir ~OH^-~ i vann | et stoff som tar imot elektronpar ^^ Det er modellen til Lewis. | et stoff som inneholder oksygen # En syre er en protongiver, og en base er en protonmottaker. Modellen virker også uten vann. # Navnet på modellen forteller det. # >syrer
2 # Hvorfor bruker vi fremdeles skallmodellen, når vi har en bedre? # Den er enkel og forklarer mye # Den er den nyeste modellen vi har | Den viser nøyaktig hvor elektronene er | Den er vedtatt ved lov # Skallmodellen forklarer periodesystemet og enkle bindinger. Til formen på molekyler trenger vi en bedre modell. # Hva er en modell til for?
2 # Hvem tok røntgenbildene som var avgjørende for å finne strukturen til DNA? # Rosalind Franklin og Raymond Gosling # James Watson og Francis Crick | Emil Fischer og Daniel Koshland | Erwin Chargaff og Linus Pauling # Bildene viste at DNA er en spiral. Watson og Crick brukte dem da de bygde modellen i 1953. # Bidraget ble lenge lite omtalt.
2 # Hva gjør en fagfelle når en artikkel skal publiseres? # vurderer metode og konklusjon kritisk # gjentar alle forsøkene på nytt | bestemmer hvem som får Nobelprisen | retter bare skrivefeil og kommaer # En fagfelle er en annen ekspert som ser etter svakheter. Det fanger ikke opp alt, så resultatene må også gjentas av andre. # Hva kan man oppdage ved å lese?
3 # Emil Fischer sammenlignet enzym og substrat med nøkkel og lås. Hva klarer ikke modellen å forklare? # at enzymet endrer form når substratet binder seg # at bare noen stoffer passer i enzymet | at enzymet kan brukes flere ganger | at det finnes et bestemt sted der stoffet binder seg # En lås er stiv, men et protein er bevegelig. Daniel Koshland foreslo derfor i 1958 at setet former seg etter substratet. # Hva gjør en lås ikke? # laas
3 # Lewis' modell for syrer regnes som videre enn Brønsteds. Hva betyr det? # Den dekker flere reaksjoner # Den er vanskeligere å forstå | Den ble publisert mye senere | Den gjelder bare i vann # ~BF3~ har ingen protoner å gi, men tar imot et elektronpar. Bare Lewis' modell kaller det en syre. # Hva med stoffer uten hydrogen?
3 # Guldberg var matematiker og Waage kjemiker. Hva viser det om forskning? # Ulike fag kan løse noe sammen som ett fag ikke klarer # Matematikk er viktigere enn kjemi i forskning | Kjemikere kan ikke regne uten hjelp fra andre | Store oppdagelser gjøres alltid av to personer # Waage kunne utføre og forstå forsøkene, og Guldberg fant det matematiske uttrykket. Vi kaller det tverrfaglig samarbeid. # Hva kunne hver av dem bidra med?
3 # En modell forutsier at et grunnstoff mangler, og det blir funnet 17 år senere. Hva gjør det med modellen? # Den blir styrket # Den blir bevist for alltid | Den blir unødvendig | Den må skrives om # Mendelejev lot det stå åpne plasser i periodesystemet i 1869. Germanium, som passet i en av dem, ble funnet i 1886. En vellykket forutsigelse styrker modellen, men er ikke et endelig bevis. # Hva er det beste en modell kan gjøre?
3 # Hvorfor ble påstanden om kald fusjon i 1989 forkastet? # Andre laboratorier klarte ikke å gjenta resultatet # Forskerne trakk seg før noen rakk å prøve | Forsøket ble forbudt av myndighetene | Resultatet stemte for godt med teorien # Etterprøving er den strengeste testen. Når mange gjør det samme og ingen får det til, må påstanden vike. # Hva er kravet til et forsøk?
4 # Et program forutsier at et nytt molekyl binder seg til et enzym. Hva er neste steg? # å teste det i et forsøk # å publisere det som et bevist resultat | å forkaste det, fordi maskiner tar feil | å gi det til pasienter med en gang # En simulering er en hypotese. Den kan spare mye tid, men må prøves mot virkeligheten. # Er en forutsigelse det samme som en måling?
4 # Hvilket utsagn viser best forståelse av hva en modell er? # Ideell gassmodell virker godt ved lavt trykk, men dårlig ved høyt # Ideell gassmodell er feil og bør ikke brukes | Ideell gassmodell er sann, siden den står i læreboka | Ideell gassmodell beviser at gasser ikke har volum # En god bruker av modeller kjenner grensene: når den passer, og når den ikke gjør det. # Hvem nevner når modellen gjelder?
4 # Hvorfor er det viktig at forskere deler rådataene sine? # Andre kan kontrollere og bruke dem videre # Da trenger ingen å gjøre egne forsøk | Da blir resultatene automatisk riktige | Da slipper de å beskrive metoden # Databaser med proteinstrukturer har gjort det mulig å lære opp programmer som forutsier nye strukturer. # Hva kan andre gjøre med tallene?
4 # Oslo-kjemikeren Odd Hassel viste med elektrondiffraksjon at sykloheksan ikke er flatt. Hva var virkningen? # Modellen av ringformede molekyler måtte endres # Metoden hans ble forkastet av andre forskere | Sykloheksan ble omdøpt til benzen | Kjemikere sluttet å tegne ringer # Ringen har form som en stol. Hassel delte Nobelprisen i kjemi i 1969 for arbeidet med formen på molekyler. # Hva gjør vi når data ikke passer med modellen?
5 # To modeller forklarer de samme dataene like godt. Hvordan velger forskere mellom dem? # ved å finne et forsøk der de forutsier ulike ting # ved å velge den som er publisert først | ved å stemme over hvem som virker flinkest | ved å bruke gjennomsnittet av de to # Et slikt forsøk kan felle den ene. Er de like gode også da, foretrekkes gjerne den enkleste. # Hva kan skille dem?
5 # En studie fra et firma viser at firmaets egen plast er helt nedbrytbar. Hva er den beste reaksjonen? # sjekke metoden og se etter uavhengige studier # avvise den, fordi firmaer alltid lyver | godta den, fordi firmaet kjenner plasten best | vente til firmaet har solgt mer av den # En interessekonflikt gjør ikke resultatet feil, men det er en grunn til å se nøye på betingelsene. Brytes plasten ned i naturen, eller bare ved 60 °C i et anlegg? # Hva er bedre enn å stole på eller avvise?
5 # Franklins data ble vist til Watson uten at hun fikk vite det. Hvilken norm for god forskning ble brutt? # å kreditere og spørre den som har gjort arbeidet # å gjenta forsøket minst tre ganger | å publisere på engelsk | å bruke det nyeste utstyret # Forskere bygger på hverandres data, men skal oppgi kilden og ha lov til å bruke upubliserte resultater. # Hva skylder du den som har gjort jobben?
5 # Målinger av reaksjonsvarmen passer dårlig med modellen ved høy temperatur, men godt ved lav. Hva er den mest nyttige konklusjonen? # Modellen har et begrenset gyldighetsområde # Modellen er bevist å være riktig | Målingene ved høy temperatur må være feil | Reaksjonen følger ingen naturlover # Vi oppgir hvor modellen gjelder, og leter etter det den mangler, for eksempel at varmekapasiteten endrer seg med temperaturen. # Må vi kaste en modell som virker noen steder?`,
  T: [{ sp: "Hva er dette et eksempel på?", kurver: ["Observasjon", "Hypotese", "Modell eller teori"], hva: ["observasjoner", "hypoteser", "modeller eller teorier"], hint: "Er det noe vi ser eller måler, et forslag som skal testes, eller en forklaring som er godt prøvd?", ting: R`0 # Magnesium gir kraftigere bobling enn jern i saltsyre # Det kan vi se # 1
0 # pH steg fra 4,7 til 8,9 # Det er målt # 1
0 # Løsningen ble varmere da saltet ble løst # Det er målt med termometer # 1
0 # To topper kom ut av kolonnen # Det vises i kromatogrammet # 2
1 # Kanskje går det fortere hvis vi knuser tabletten # Det er et forslag vi kan teste # 1
1 # Vi tror at fargen kommer av jernioner # Det kan testes med en påvisning # 1
1 # Hvis aluminium er katalysator, skal massen være uendret # Den sier hva vi venter å måle # 2
1 # Trolig er utbyttet lavt fordi esteren fordamper # Det er en mulig forklaring som ikke er testet # 2
2 # Partikler må kollidere med nok energi for å reagere # Det er kollisjonsteorien # 1
2 # Syrer er stoffer som avgir protoner # Det er modellen til Brønsted og Lowry # 1
2 # Elektronene finnes i skall rundt kjernen # Det er skallmodellen # 1
2 # Elektronpar rundt et atom frastøter hverandre # Det er modellen for formen på molekyler # 2` }],
  K: R`2 # Sett atommodellene i riktig rekkefølge, eldst først. # massiv kule (Dalton) | rosinbolle (Thomson) | liten kjerne (Rutherford) | skall (Bohr) # Elektronet måtte oppdages før det kunne være med i en modell. # Dalton kom rundt 1803, Thomson i 1904, Rutherford i 1911 og Bohr i 1913.
3 # Hvordan blir en idé til godtatt kunnskap? # noen observerer noe uventet | det settes fram en hypotese | hypotesen testes med forsøk | fagfeller vurderer arbeidet | andre gjentar forsøket # Arbeidet må finnes før noen kan vurdere det.
3 # Sett hendelsene i riktig rekkefølge, eldst først. # massevirkningsloven (Guldberg og Waage) | protonmodellen (Brønsted og Lowry) | DNA-spiralen (Watson og Crick) | KI som forutsier proteiner # Den norske loven er eldst. # Årstallene er 1864, 1923, 1953 og 2020-årene.
4 # Hvordan utviklet synet på enzymer seg? # man ser at gjær omdanner sukker | Fischer foreslår nøkkel og lås | enzymer viser seg å være proteiner | Koshland foreslår at setet tilpasser seg # Først kommer observasjonen, og den mest bevegelige modellen kommer sist. # Fischer kom i 1894, urease ble krystallisert i 1926, og Koshland kom i 1958.`,
  L: R`2 # En [hypotese|teori|naturlov] er et forslag som kan testes. Når den har tålt mange tester, kan den bli en del av en [teori|gjetning|observasjon].
4 # En modell som ikke passer med nye data, må [endres eller avgrenses|bevises på nytt|holdes hemmelig]. At andre får samme resultat, kaller vi [etterprøvbarhet|korrelasjon|kalibrering].`,
  S: R`1 # En teori bygger på mange observasjoner og forsøk # En teori er en gjetning uten data
1 # En modell er en forenkling # En modell er en nøyaktig kopi av virkeligheten
2 # Massevirkningsloven ble formulert av to nordmenn # Massevirkningsloven ble formulert av to dansker
2 # En gammel modell kan fortsatt være nyttig # En gammel modell må alltid kastes når det kommer en ny
3 # Fagfellevurdering kan overse feil # Fagfellevurdering garanterer at resultatet er riktig
3 # Et eneste godt forsøk kan felle en hypotese # En hypotese kan bare felles av mange tusen forsøk
4 # At to ting varierer sammen, beviser ikke årsak # At to ting varierer sammen, beviser at den ene er årsak til den andre
4 # Simuleringer må prøves mot målinger # Simuleringer kan erstatte alle målinger
5 # Et resultat som strider mot modellen, bør undersøkes nærmere # Et resultat som strider mot modellen, bør utelates fra rapporten
5 # Interessekonflikter bør oppgis i en artikkel # Interessekonflikter er uten betydning hvis metoden er beskrevet`
});

/* ============================== OKSIDASJONSTALL OG REDOKS ============================== */
const fort = x => x > 0 ? "+" + x : x < 0 ? "−" + -x : "0";
// grad # formel # grunnstoffet # oksidasjonstallet (testen regner det ut på nytt) # avvik fra de vanlige reglene
const OXTALL = rader(R`1 # O2 # O # 0
1 # Fe # Fe # 0
1 # S8 # S # 0
1 # Cu^2+ # Cu # 2
1 # Fe^3+ # Fe # 3
1 # I^- # I # -1
1 # Cl2 # Cl # 0
1 # Al^3+ # Al # 3
1 # Ag^+ # Ag # 1
1 # S^2- # S # -2
1 # P4 # P # 0
1 # H2 # H # 0
2 # CO2 # C # 4
2 # CO # C # 2
2 # SO2 # S # 4
2 # SO3 # S # 6
2 # NO2 # N # 4
2 # NO # N # 2
2 # NH3 # N # -3
2 # CH4 # C # -4
2 # H2S # S # -2
2 # Fe2O3 # Fe # 3
2 # FeO # Fe # 2
2 # MnO2 # Mn # 4
2 # TiO2 # Ti # 4
2 # PbO2 # Pb # 4
2 # Cu2O # Cu # 1
2 # Cr2O3 # Cr # 3
2 # FeCl3 # Fe # 3
2 # N2O # N # 1
3 # H2SO4 # S # 6
3 # HNO3 # N # 5
3 # H3PO4 # P # 5
3 # SO4^2- # S # 6
3 # SO3^2- # S # 4
3 # NO3^- # N # 5
3 # NO2^- # N # 3
3 # MnO4^- # Mn # 7
3 # CO3^2- # C # 4
3 # NH4^+ # N # -3
3 # ClO^- # Cl # 1
3 # ClO3^- # Cl # 5
3 # IO3^- # I # 5
3 # CrO4^2- # Cr # 6
3 # PO4^3- # P # 5
3 # HClO # Cl # 1
3 # V2O5 # V # 5
4 # KMnO4 # Mn # 7
4 # K2Cr2O7 # Cr # 6
4 # Cr2O7^2- # Cr # 6
4 # Na2S2O3 # S # 2
4 # C2O4^2- # C # 3
4 # N2H4 # N # -2
4 # NaClO # Cl # 1
4 # KIO3 # I # 5
4 # C2H4 # C # -2
4 # C2H6 # C # -3
4 # H2C2O4 # C # 3
4 # HCOOH # C # 2
4 # Na2SO3 # S # 4
4 # CH3OH # C # -2
5 # H2O2 # O # -1 # I peroksider er oksygen bundet til oksygen. Da er oksidasjonstallet til oksygen −1, ikke −2.
5 # Na2O2 # O # -1 # I peroksider er oksygen bundet til oksygen. Da er oksidasjonstallet til oksygen −1, ikke −2.
5 # NaH # H # -1 # I metallhydrider har hydrogen oksidasjonstall −1, fordi hydrogen trekker sterkest på elektronene.
5 # OF2 # O # 2 # Fluor er mer elektronegativt enn oksygen og har alltid −1 i forbindelser. Derfor får oksygen +2 her.
5 # CaH2 # H # -1 # I metallhydrider har hydrogen oksidasjonstall −1, fordi hydrogen trekker sterkest på elektronene.
5 # C2H5OH # C # -2
5 # CH3CHO # C # -1
5 # CH3COOH # C # 0
5 # C6H12O6 # C # 0
5 # Cu(NH3)4^2+ # Cu # 2 # Ammoniakk er et nøytralt molekyl og bidrar med null til summen.`).map(([n, f, g, x, h]) => ({ n: +n, f, g, x: +x, h }));
const OXKJENT = { H: 1, O: -2, F: -1, K: 1, Na: 1, Ca: 2, Cl: -1 }, oxLikn = o => { const a = { ...atomer(o.f) }, q = a["+"] || 0; delete a["+"]; const m = a[o.g], and = Object.entries(a).filter(([k]) => k !== o.g); if (!and.length) return null; if (o.f.startsWith("Cu(NH3)4")) return [["x + 4 \\cdot 0 = 2", "fire nøytrale molekyler, og ladningen er 2+"], ["x = 2"]];
  const sum = and.reduce((s, [k, c]) => s + c * OXKJENT[k], 0), ledd = and.map(([k, c]) => `${c > 1 ? c + " \\cdot " : ""}(${fort(OXKJENT[k]).replace("−", "-")})`).join(" + "), v = q - sum; return [[`${m > 1 ? m : ""}x + ${ledd} = ${q}`, `${and.map(([k]) => k + " har " + fort(OXKJENT[k])).join(", ")}, og summen er lik ladningen`], [`${m > 1 ? m : ""}x = ${v}`], ...(m > 1 ? [[`x = ${o.x}`, "per atom"]] : [])]; };
const oxO = (n, r) => { const o = r.av(OXTALL.filter(x => n < 2 ? x.n < 3 : n > 3 ? x.n >= n - 1 : x.n === n)), navn = (delNavnG[o.g] || o.g), sp = `Hvilket oksidasjonstall har ${navn} i ${kjem(o.f)}?`, li = oxLikn(o), a = atomer(o.f), tekst = o.h || (li ? "" : a["+"] ? "I et ion av ett grunnstoff er oksidasjonstallet lik ladningen." : "Et grunnstoff som ikke er bundet til andre grunnstoffer, har oksidasjonstallet 0."), losning = li ? { t: tekst || "Summen av oksidasjonstallene er lik ladningen til hele partikkelen.", f: steg(li) } : tekst, hint = "H er som regel +1 og O som regel −2. Summen av alle atomene skal bli lik ladningen.";
  if (n > 2 && r.sjanse(.6)) return { type: "tall", sp, svar: o.x, tol: 0, hint, losning, hvis: { ...(a[o.g] > 1 && o.x ? { [tall(o.x * a[o.g], 0)]: "Det er summen for alle atomene. Del på hvor mange det er." } : {}) } };
  const f = r.trekk([-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].filter(y => y !== o.x && Math.abs(y - o.x) < 6), 3); return { type: "valg", sp, svar: fort(o.x), feil: f.map(fort), hint, losning }; };
const delNavnG = { O: "oksygen", Fe: "jern", S: "svovel", Cu: "kobber", I: "jod", Cl: "klor", Al: "aluminium", Ag: "sølv", P: "fosfor", H: "hydrogen", C: "karbon", N: "nitrogen", Mn: "mangan", Ti: "titan", Pb: "bly", Cr: "krom", V: "vanadium" };
// likning # stoffet som oksideres # stoffet som reduseres # endring i det som oksideres # endring i det som reduseres
const REDOKS = rader(R`2 Mg + O2 -> 2 MgO # Mg # O2 # Mg: 0 → +2 # O: 0 → −2
Zn + Cu^2+ -> Zn^2+ + Cu # Zn # Cu^2+ # Zn: 0 → +2 # Cu: +2 → 0
Cl2 + 2 Br^- -> 2 Cl^- + Br2 # Br^- # Cl2 # Br: −1 → 0 # Cl: 0 → −1
Fe2O3 + 3 CO -> 2 Fe + 3 CO2 # CO # Fe2O3 # C: +2 → +4 # Fe: +3 → 0
CH4 + 2 O2 -> CO2 + 2 H2O # CH4 # O2 # C: −4 → +4 # O: 0 → −2
N2 + 3 H2 -> 2 NH3 # H2 # N2 # H: 0 → +1 # N: 0 → −3
4 NH3 + 5 O2 -> 4 NO + 6 H2O # NH3 # O2 # N: −3 → +2 # O: 0 → −2
2 Fe^3+ + 2 I^- -> 2 Fe^2+ + I2 # I^- # Fe^3+ # I: −1 → 0 # Fe: +3 → +2
Cu + 2 Ag^+ -> Cu^2+ + 2 Ag # Cu # Ag^+ # Cu: 0 → +2 # Ag: +1 → 0
Zn + 2 H^+ -> Zn^2+ + H2 # Zn # H^+ # Zn: 0 → +2 # H: +1 → 0
2 Na + Cl2 -> 2 NaCl # Na # Cl2 # Na: 0 → +1 # Cl: 0 → −1
CuO + H2 -> Cu + H2O # H2 # CuO # H: 0 → +1 # Cu: +2 → 0
Sn^2+ + 2 Fe^3+ -> Sn^4+ + 2 Fe^2+ # Sn^2+ # Fe^3+ # Sn: +2 → +4 # Fe: +3 → +2
2 SO2 + O2 -> 2 SO3 # SO2 # O2 # S: +4 → +6 # O: 0 → −2
WO3 + 3 H2 -> W + 3 H2O # H2 # WO3 # H: 0 → +1 # W: +6 → 0
C + O2 -> CO2 # C # O2 # C: 0 → +4 # O: 0 → −2
MnO2 + 2 Cl^- + 4 H^+ -> Mn^2+ + Cl2 + 2 H2O # Cl^- # MnO2 # Cl: −1 → 0 # Mn: +4 → +2
MnO4^- + 5 Fe^2+ + 8 H^+ -> Mn^2+ + 5 Fe^3+ + 4 H2O # Fe^2+ # MnO4^- # Fe: +2 → +3 # Mn: +7 → +2
SO2 + I2 + 2 H2O -> SO4^2- + 2 I^- + 4 H^+ # SO2 # I2 # S: +4 → +6 # I: 0 → −1
3 Cu + 2 NO3^- + 8 H^+ -> 3 Cu^2+ + 2 NO + 4 H2O # Cu # NO3^- # Cu: 0 → +2 # N: +5 → +2
2 S2O3^2- + I2 -> S4O6^2- + 2 I^- # S2O3^2- # I2 # S: +2 → +2,5 # I: 0 → −1
H2O2 + 2 I^- + 2 H^+ -> I2 + 2 H2O # I^- # H2O2 # I: −1 → 0 # O: −1 → −2
ClO^- + 2 I^- + 2 H^+ -> Cl^- + I2 + H2O # I^- # ClO^- # I: −1 → 0 # Cl: +1 → −1
2 Al + 3 Cu^2+ -> 2 Al^3+ + 3 Cu # Al # Cu^2+ # Al: 0 → +3 # Cu: +2 → 0`.replace(/^([^#]+)#([^#]+)#([^#]+)#/gm, (_, a, b, c) => `${a}#${b}#${c}#`)).map(([l, o, red, eo, er]) => ({ l, o, red, eo, er, v: l.split("->").map(s => s.split(" + ").map(x => x.trim().replace(/^\d+ /, ""))) }));
const mBest = s => s.replace(/^([A-Z][a-z]?): /, (_, g) => `${stor(delNavnG[g] || ({ Mg: "magnesium", Zn: "sink", Br: "brom", Na: "natrium", Sn: "tinn", W: "wolfram" })[g])} går fra `).replace("→", "til");
const redoksO = (n, r) => { const x = r.av(REDOKS.slice(0, n < 3 ? 16 : 24)), ox = r.sjanse(.5), hint = "Sett oksidasjonstall på atomene før og etter. Øker tallet, er stoffet oksidert.", losning = `${mBest(x.eo)}: ${kjem(x.o)} avgir elektroner og blir **oksidert**.\n${mBest(x.er)}: ${kjem(x.red)} tar opp elektroner og blir **redusert**.`, lik = `\n\n{lilla:${kjem(x.l)}}`, andre = r.bland([...x.v[0], ...x.v[1]].filter((y, i, l) => l.indexOf(y) === i));
  const [sp, sv, etter] = r.av(n < 2 ? [["Hvilket stoff blir **oksidert**?", x.o], ["Hvilket stoff blir **redusert**?", x.red]] : [["Hvilket stoff blir **oksidert**?", x.o], ["Hvilket stoff blir **redusert**?", x.red], ["Hvilket stoff er **oksidasjonsmiddelet**?", x.red, "\nOksidasjonsmiddelet er det som selv blir redusert."], ["Hvilket stoff er **reduksjonsmiddelet**?", x.o, "\nReduksjonsmiddelet er det som selv blir oksidert."]]);
  const motsatt = sv === x.o ? x.red : x.o, rest = andre.filter(y => y !== sv && y !== motsatt); return { type: "valg", sp: sp + lik, svar: kjem(sv), feil: [motsatt, ...rest.slice(0, 2)].map(kjem), hint, losning: losning + (etter || "") }; };
const elTallO = (n, r) => { const x = r.av(REDOKS.filter(y => !y.eo.includes(","))), o = r.sjanse(.5) ? x.eo : x.er, [g, a, b] = /^(\w+): (\S+) → (\S+)$/.exec(o).slice(1), t = s => +s.replace("−", "-").replace("+", ""), e = Math.abs(t(b) - t(a)), navn = delNavnG[g] || ({ Mg: "magnesium", Zn: "sink", Br: "brom", Na: "natrium", Sn: "tinn", W: "wolfram" })[g];
  return { type: "tall", sp: `Hvor mange elektroner ${t(b) > t(a) ? "avgir" : "tar"} hvert ${navn}atom ${t(b) > t(a) ? "" : "opp "}i denne reaksjonen?\n\n{lilla:${kjem(x.l)}}`.replace("  ", " "), svar: e, tol: 0, hint: "Finn oksidasjonstallet før og etter. Forskjellen er antall elektroner per atom.", losning: `Oksidasjonstallet til ${navn} går fra **${a}** til **${b}**. Endringen er ${e}, så hvert atom ${t(b) > t(a) ? "avgir" : "tar opp"} **${e}** elektron${e > 1 ? "er" : ""}.` }; };
// To elektroner flytter seg fra sink til kobber
FIG.elflytt = () => { const kule = (x, y, r, f, t, s = 20) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#3b4a6b" stroke-width="2"/><ellipse cx="${x - r * .32}" cy="${y - r * .42}" rx="${r * .3}" ry="${r * .17}" fill="#fff" opacity=".6"/>` + F.tx(x, y + 7, t, { s, f: "#1d1a2f" }), e = (x, d) => A.flytt(`<circle cx="0" cy="0" r="11" fill="#2f6fd6" stroke="#173a7a" stroke-width="1.6"/>` + F.tx(0, 5, "−", { s: 18, f: "#ffffff" }), { fra: [100, x], til: [236, x], d, v: 1.6 });
  return F.svg(360, 188, kule(74, 82, 42, "#c3cbdc", "Zn") + kule(286, 82, 34, "#8fb8ff", kjem("Cu^2+"), 18) + `<path d="M126 82H238" stroke="#6d6890" stroke-width="2.4" stroke-dasharray="5 6"/>` + e(68, .5) + e(96, .9) + F.tx(74, 152, "avgir elektroner", { s: 15 }) + F.tx(74, 174, "oksidasjon", { s: 16, f: "rod" }) + F.tx(286, 152, "tar opp elektroner", { s: 15 }) + F.tx(286, 174, "reduksjon", { s: 16, f: "bla" }), { alt: "To elektroner går fra et sinkatom til et kobberion", maks: 420 }); };
lag({
  id: "kj2-redoks", navn: "Oksidasjonstall og redoks", ikon: "±e", om: "Finne ut hvem som gir og hvem som tar elektroner, også i store molekyler.",
  forklar: () => [
    { t: `Et eple som blir brunt, en spiker som ruster og et bål som brenner, har noe felles: elektroner flytter seg. Å **avgi** elektroner er **oksidasjon**, og å **ta opp** elektroner er **reduksjon**. Det ene skjer aldri uten det andre.`, f: FIG.elflytt() },
    { t: "I ioner er det lett å se. Men hva med karbon som brenner? Der deles elektronene. Da bruker vi **oksidasjonstall**: ladningen atomet *ville* hatt hvis det mest elektronegative atomet fikk alle elektronene i bindingen.", f: F.lewis("karbondioksid") },
    { t: "Reglene brukes ovenfra. Går to regler mot hverandre, gjelder den øverste. Summen av alle oksidasjonstallene er alltid lik **ladningen** til hele partikkelen.", f: F.tabell([["Regel", "Oksidasjonstall"], ["Rent grunnstoff", "0"], ["Ion av ett atom", "lik ladningen"], ["Fluor", "−1"], ["Hydrogen", "+1 (−1 i metallhydrider)"], ["Oksygen", "−2 (−1 i peroksider)"]]) },
    { t: `Hva har mangan i ${kjem("MnO4^-")}? Kall det ukjente tallet *x*, og sett opp summen.`, f: steg([["x + 4 \\cdot (-2) = -1", "fire O med −2 hver, og ladningen er 1−"], ["x - 8 = -1"], ["x = 7", "mangan har oksidasjonstall +7"]]) },
    { t: `Nå kan vi følge elektronene. Øker oksidasjonstallet, er stoffet **oksidert**. Minker det, er stoffet **redusert**. Når jernmalm blir til jern, går karbon fra +2 til +4 og jern fra +3 til 0.`, f: F.tabell([["", "Før", "Etter", ""], ["Fe", kjem("Fe2O3") + ": +3", "Fe: 0", "redusert"], ["C", "CO: +2", kjem("CO2") + ": +4", "oksidert"]]) },
    { t: `**Oksidasjonsmiddelet** er stoffet som oksiderer det andre, og blir selv redusert. **Reduksjonsmiddelet** er omvendt. Ordene beskriver hva stoffet gjør med de andre, akkurat som et rengjøringsmiddel selv blir skittent. I masovnen er karbonmonoksid reduksjonsmiddelet. Trykk på delene og finn ut hvor jernet blir redusert.`, f: F.bilde("jern", { utforsk: true }) },
    { t: `Noen ganger blir **samme stoff** både oksidert og redusert. Det heter **disproporsjonering**. Når hydrogenperoksid brytes ned, går noen av oksygenatomene opp fra −1 til 0, og andre ned til −2.`, f: steg([[ktx("2 H2O2 -> 2 H2O + O2")], [`\\text{O: } -1 → -2`, "i vann: redusert"], [`\\text{O: } -1 → 0`, "i oksygengass: oksidert"]]) },
    { t: "Husk: sett oksidasjonstall, og se hvem som endrer seg. **Opp er oksidasjon, ned er reduksjon.** Endrer ingen tall seg, er det ikke en redoksreaksjon." }
  ],
  B: R`oksidasjon # å avgi elektroner, slik at oksidasjonstallet øker
reduksjon # å ta opp elektroner, slik at oksidasjonstallet minker
oksidasjonstall # ladningen et atom ville hatt hvis det mest elektronegative atomet fikk alle bindingselektronene
oksidasjonsmiddel # stoff som tar elektroner fra et annet stoff
reduksjonsmiddel # stoff som gir elektroner til et annet stoff
disproporsjonering # reaksjon der samme grunnstoff både oksideres og reduseres
elektronegativitet # evnen et atom har til å trekke på elektronene i en binding
peroksid # forbindelse der to oksygenatomer er bundet til hverandre
metallhydrid # forbindelse mellom metall og hydrogen, der hydrogen har −1`,
  Q: R`1 # Hva skjer med oksidasjonstallet når et stoff blir oksidert? # Det øker # Det minker | Det blir null | Det er uendret # Elektroner er negative. Når atomet mister dem, blir det mer positivt. # Hva skjer med ladningen når noe negativt forsvinner?
1 # Hva må alltid skje samtidig med en oksidasjon? # en reduksjon # en forbrenning | en protonoverføring | en temperaturstigning # Elektronene som avgis, må tas opp av noe annet. # Hvor blir det av elektronene?
1 # Hva er summen av oksidasjonstallene i et nøytralt molekyl? # 0 # +1 | antall atomer | antall bindinger # Summen er alltid lik ladningen, og et molekyl har ingen ladning. # Hva er ladningen til hele molekylet?
1 # Hvilket grunnstoff har alltid oksidasjonstallet −1 i forbindelser? # fluor # oksygen | hydrogen | karbon # Fluor er det mest elektronegative grunnstoffet og vinner alltid kampen om elektronene. # Hvilket atom trekker sterkest på elektroner?
2 # Hvilket stoff blir redusert når kobber(II)oksid varmes opp i hydrogengass? # ~CuO~ # ~H2~ | ~H2O~ | ~Cu~ # Kobber går fra +2 til 0. Hydrogen går fra 0 til +1 og er reduksjonsmiddelet. # Likningen er ~CuO + H2 -> Cu + H2O~.
2 # Hvorfor har oksygen oksidasjonstallet −1 i ~H2O2~? # De to O-atomene er bundet til hverandre # Hydrogen har byttet til +2 her | Molekylet har én negativ ladning | Oksygen avgir ett elektron til hydrogen # Bindingen O–O er mellom like atomer, så elektronene der deles likt. Hvert O får bare ett ekstra elektron, fra bindingen til H. # Tegn molekylet: H–O–O–H.
2 # Når natrium og klorgass reagerer, blir ~NaCl~ dannet. Hvem er reduksjonsmiddelet? # natrium # klor | natriumklorid | ingen av dem # Natrium gir fra seg ett elektron og blir oksidert. Da er det natrium som reduserer kloret. # Hvem gir bort elektroner?
2 # Hva kan en kjemiker si om reaksjonen ~Ag^+ + Cl^- -> AgCl~? # Den er en felling, ikke redoks # Sølv blir redusert til sølvmetall | Klor blir oksidert til klorgass | Begge ionene bytter oksidasjonstall # Sølv har +1 og klor −1 både før og etter. Ionene bare finner sammen i et fast stoff. # Sett oksidasjonstall på begge sider.
3 # Hvorfor er ~MnO4^-~ et sterkt oksidasjonsmiddel? # Mangan har +7 og tar gjerne imot elektroner # Mangan har −1 og avgir gjerne elektroner | Oksygen har mange elektroner å gi bort | Ionet har mange protoner å avgi # Mangan er i sitt høyeste oksidasjonstrinn og kan bare gå ned. I sur løsning ender det som ~Mn^2+~. # Kan oksidasjonstallet +7 bli høyere?
3 # Kan ~SO2~ både oksideres og reduseres? # Ja, for svovel har +4, som ligger midt imellom # Nei, for svovel har sitt høyeste tall i ~SO2~ | Nei, for bare metaller kan reduseres | Ja, for alle gasser kan begge deler # Svovel kan ha tall fra −2 til +6. Fra +4 kan det gå opp til ~SO4^2-~ eller ned til S. # Hvilke oksidasjonstall kan svovel ha?
3 # I cellene dine blir glukose til ~CO2~ og vann. Hva skjer med karbonet? # Det oksideres fra 0 til +4 # Det reduseres fra +4 til 0 ^^ Det skjer i fotosyntesen. | Det beholder oksidasjonstallet 0 | Det oksideres fra −4 til 0 # I ~C6H12O6~ er summen av H og O null, så karbon har 0 i gjennomsnitt. I ~CO2~ har det +4. # Regn ut tallet for C i ~C6H12O6~.
3 # Hvilken av disse kan bare virke som reduksjonsmiddel? # ~I^-~ # ~I2~ | ~IO3^-~ | ~HIO~ # Jod har −1 i jodidionet, og det er det laveste mulige. Det kan bare gå opp. # Hvem har det laveste oksidasjonstallet?
4 # Klorgass i vann: ~Cl2 + H2O -> HCl + HClO~. Hva kalles dette? # disproporsjonering # nøytralisering | hydrering | katalyse # Klor går både opp fra 0 til +1 (~HClO~) og ned fra 0 til −1 (~HCl~). Samme stoff blir oksidert og redusert. # Sett oksidasjonstall på klor i alle tre stoffene.
4 # Etanol oksideres til etanal. Hva skjer med oksidasjonstallet til karbon i gjennomsnitt? # Det øker fra −2 til −1 # Det øker fra −2 til 0 | Det minker fra −1 til −2 | Det er −2 hele tiden # ~C2H5OH~: 2x + 6 − 2 = 0, altså −2. ~CH3CHO~: 2x + 4 − 2 = 0, altså −1. # Regn ut x for ~C2H6O~ og ~C2H4O~.
4 # En elev sier: «~CO3^2-~ + ~2 H^+~ → ~CO2~ + ~H2O~ er en redoksreaksjon, for det lages gass.» Hva er riktig svar? # Karbon har +4 på begge sider, så det er en syre-basereaksjon # Karbon går fra −2 til +4, så eleven har rett | Hydrogen går fra +1 til 0, så eleven har rett | Alle reaksjoner som gir gass, er redoksreaksjoner # Gassutvikling sier ingenting om elektroner. Ingen av grunnstoffene bytter oksidasjonstall. # Ladningen til ionet er ikke oksidasjonstallet til C.
4 # Vitamin C tilsettes i ferdig oppskåret frukt. Hva er den kjemiske grunnen? # Det oksideres lettere enn stoffene i frukten # Det nøytraliserer oksygenet i lufta | Det hindrer at vannet fordamper fra frukten | Det reduseres lettere enn stoffene i frukten # Vitamin C er et reduksjonsmiddel. Det ofrer seg og reagerer med oksygenet først. Derfor kalles det en antioksidant. # Hva reagerer oksygenet med først?
5 # I ~S4O6^2-~ får svovel oksidasjonstallet +2,5. Hva betyr det? # Det er et gjennomsnitt av atomer med ulike tall # Formelen må være skrevet feil | Svovel har avgitt et halvt elektron | Ionet er en blanding av to ulike stoffer # Atomene sitter ulikt til i ionet. To av dem får +5 og to får 0, og gjennomsnittet blir +2,5. # Kan alle de fire atomene ha samme omgivelser?
5 # Et ukjent stoff avfarger både brunt jodvann og fiolett ~MnO4^-~. Hva er den beste tolkningen? # Stoffet er et reduksjonsmiddel # Stoffet er et oksidasjonsmiddel | Stoffet er en sterk syre | Stoffet løser fargestoffer uten å reagere # Både ~I2~ og ~MnO4^-~ mister fargen når de tar opp elektroner. Da må det ukjente stoffet gi dem. # Hva må ~I2~ ta imot for å bli til fargeløst ~I^-~?
5 # Hvilken rekkefølge viser karbon fra mest redusert til mest oksidert? # ~CH4~, ~CH3OH~, ~HCOOH~, ~CO2~ # ~CO2~, ~HCOOH~, ~CH3OH~, ~CH4~ | ~CH3OH~, ~CH4~, ~CO2~, ~HCOOH~ | ~HCOOH~, ~CO2~, ~CH4~, ~CH3OH~ # Tallene er −4, −2, +2 og +4. Jo flere bindinger til oksygen, jo høyere oksidasjonstall. # Regn ut tallet for C i hver av dem.
5 # Jern i blodet må ha oksidasjonstallet +2 for å frakte oksygen. I methemoglobin er det +3. Hva slags stoff kan hjelpe kroppen? # et reduksjonsmiddel # et oksidasjonsmiddel | en sterk base | en katalysatorgift # ~Fe^3+~ må ta opp ett elektron for å bli ~Fe^2+~ igjen. Det trengs et stoff som gir elektroner. # Skal tallet opp eller ned?`,
  T: [{ sp: "Er dette en redoksreaksjon?", kurver: ["Redoksreaksjon", "Ikke redoks"], hva: ["redoksreaksjoner", "reaksjoner uten elektronoverføring"], hint: "Se etter et rent grunnstoff på bare den ene siden. Da må noe ha endret oksidasjonstall.", ting: R`0 # ~2 Mg + O2 -> 2 MgO~ # Magnesium går fra 0 til +2 # 1
0 # ~Zn + 2 HCl -> ZnCl2 + H2~ # Sink går fra 0 til +2 # 1
0 # ~N2 + 3 H2 -> 2 NH3~ # Nitrogen går fra 0 til −3 # 1
0 # ~2 H2O2 -> 2 H2O + O2~ # Oksygen går både opp og ned # 2
0 # ~CH4 + 2 O2 -> CO2 + 2 H2O~ # All forbrenning er redoks # 1
0 # ~Cl2 + 2 Br^- -> 2 Cl^- + Br2~ # Klor går fra 0 til −1 # 1
0 # ~2 Fe^3+ + Sn^2+ -> 2 Fe^2+ + Sn^4+~ # Jern går fra +3 til +2 # 2
0 # ~C2H4 + H2 -> C2H6~ # Karbon går fra −2 til −3 # 2
1 # ~HCl + NaOH -> NaCl + H2O~ # Bare et proton flytter seg # 1
1 # ~Ag^+ + Cl^- -> AgCl~ # En felling, der ingen tall endres # 1
1 # ~CaCO3 -> CaO + CO2~ # Karbon har +4 hele tiden # 1
1 # ~NH3 + H2O <=> NH4^+ + OH^-~ # Protonoverføring # 1
1 # ~SO3 + H2O -> H2SO4~ # Svovel har +6 på begge sider # 2
1 # ~CO2 + H2O <=> H2CO3~ # Karbon har +4 på begge sider # 1
1 # ~2 CrO4^2- + 2 H^+ <=> Cr2O7^2- + H2O~ # Krom har +6 på begge sider, selv om fargen skifter # 2
1 # ~Cu^2+ + 4 NH3 -> Cu(NH3)4^2+~ # Kobber har +2 på begge sider # 2` }],
  S: R`1 # Oksidasjon er å avgi elektroner # Oksidasjon er å ta opp elektroner
1 # Et rent grunnstoff har oksidasjonstallet 0 # Et rent grunnstoff har oksidasjonstallet +1
1 # Oksygen har som regel −2 # Oksygen har som regel +2
2 # Oksidasjonsmiddelet blir selv redusert # Oksidasjonsmiddelet blir selv oksidert
2 # Summen av oksidasjonstallene er lik ladningen til partikkelen # Summen av oksidasjonstallene er alltid null
3 # Et grunnstoff i sitt høyeste oksidasjonstrinn kan bare reduseres # Et grunnstoff i sitt høyeste oksidasjonstrinn kan bare oksideres
3 # Forbrenning er en redoksreaksjon # Forbrenning er en syre-basereaksjon
4 # I en disproporsjonering blir samme grunnstoff både oksidert og redusert # I en disproporsjonering blir to ulike grunnstoffer oksidert
4 # Oksidasjonstall er en regnemåte, ikke en virkelig ladning i molekyler # Oksidasjonstall er den målte ladningen på hvert atom i et molekyl
5 # Antall elektroner avgitt er lik antall elektroner tatt opp # Antall elektroner avgitt er større enn antall tatt opp når det frigis energi
5 # Et stoff kan være både oksidasjons- og reduksjonsmiddel # Et stoff er enten oksidasjonsmiddel eller reduksjonsmiddel, aldri begge deler`,
  E: [[1, 5, 6, oxO], [1, 5, 5, redoksO], [2, 5, 3, elTallO]], vekt: 5,
  RA: R`S i ~H2SO4~ # +6 # +4|−2|+2
Mn i ~MnO4^-~ # +7 # +4|+2|+8
Mn i ~MnO2~ # +4 # +2|+7|−2
N i ~NO3^-~ # +5 # +3|+6|−3
N i ~NH3~ # −3 # +3|0|−1
C i ~CO2~ # +4 # +2|−4|0
C i ~CH4~ # −4 # +4|0|−2
Cr i ~Cr2O7^2-~ # +6 # +7|+3|+12
S i ~SO2~ # +4 # +6|+2|−2
O i ~H2O2~ # −1 # −2|0|+1
H i ~NaH~ # −1 # +1|0|−2
Cl i ~ClO^-~ # +1 # −1|+2|0
Fe i ~Fe2O3~ # +3 # +2|+6|−3
Oksidert: tallet går # opp # ned|til null|ingen vei
Tar elektroner fra andre # oks.middel # red.middel|katalysator|indikator
O i ~O2~ # 0 # −2|−1|+2`
});

/* ============================== HALVREAKSJONER ============================== */
// Balansering med pluss og minus av en likning som er skrevet ferdig: tallene tas ut
const balO = (l, mer = {}) => { const s = l.split("->").map(x => x.split(" + ").map(y => { const m = /^(\d+)?\s*(.+)$/.exec(y.trim()); return [+(m[1] || 1), m[2]]; })); return { type: "balanser", sp: "Balanser likningen. Både atomene og ladningen må stemme.", venstre: s[0].map(x => x[1]), hoyre: s[1].map(x => x[1]), svar: [...s[0], ...s[1]].map(x => x[0]), ...mer }; };
// oksidasjonsform # reduksjonsform # antall av stoffet til venstre, H⁺, elektroner, stoffet til høyre, H₂O # hva som endres
const HALV = rader(R`2 # MnO2 # Mn^2+ # 1 4 2 1 2 # Mn: +4 → +2
2 # O2 # H2O2 # 1 2 2 1 0 # O: 0 → −1
2 # ClO^- # Cl^- # 1 2 2 1 1 # Cl: +1 → −1
2 # NO3^- # NO2 # 1 2 1 1 1 # N: +5 → +4
2 # PbO2 # Pb^2+ # 1 4 2 1 2 # Pb: +4 → +2
2 # VO2^+ # VO^2+ # 1 2 1 1 1 # V: +5 → +4
3 # MnO4^- # Mn^2+ # 1 8 5 1 4 # Mn: +7 → +2
3 # NO3^- # NO # 1 4 3 1 2 # N: +5 → +2
3 # SO4^2- # SO2 # 1 4 2 1 2 # S: +6 → +4
3 # MnO4^- # MnO2 # 1 4 3 1 2 # Mn: +7 → +4
3 # ClO3^- # Cl^- # 1 6 6 1 3 # Cl: +5 → −1
3 # BrO3^- # Br^- # 1 6 6 1 3 # Br: +5 → −1
4 # Cr2O7^2- # Cr^3+ # 1 14 6 2 7 # Cr: +6 → +3
4 # IO3^- # I2 # 2 12 10 1 6 # I: +5 → 0
4 # NO3^- # NH4^+ # 1 10 8 1 3 # N: +5 → −3
4 # CO2 # CH4 # 1 8 8 1 2 # C: +4 → −4
4 # CH3COOH # C2H5OH # 1 4 4 1 1 # C: 0 → −2
4 # CO2 # H2C2O4 # 2 2 2 1 0 # C: +4 → +3
4 # N2 # NH4^+ # 1 8 6 2 0 # N: 0 → −3
4 # CO2 # C2H5OH # 2 12 12 1 3 # C: +4 → −2`).map(([n, a, b, t, e]) => { const [ka, h, el, kb, v] = t.split(" ").map(Number); return { n: +n, a, b, ka, h, el, kb, v, e }; });
const kf = (k, s) => (k > 1 ? k + " " : "") + s, halvT = x => `${ktx(kf(x.ka, x.a))} + ${ktx(kf(x.h, "H^+"))} + ${x.el > 1 ? x.el + "\\," : ""}\\text{e⁻} → ${ktx(kf(x.kb, x.b))}${x.v ? " + " + ktx(kf(x.v, "H2O")) : ""}`;
const q0 = s => atomer(s)["+"] || 0, halvSteg = x => { const vq = x.ka * q0(x.a) + x.h, hq = x.kb * q0(x.b); return [[`${ktx(kf(x.ka, x.a))} → ${ktx(kf(x.kb, x.b))}`, "likt antall av grunnstoffet som endrer seg"], ...(x.v ? [[`… → … + ${ktx(kf(x.v, "H2O"))}`, "vann gir likt antall O"]] : []), [`… + ${ktx(kf(x.h, "H^+"))} → …`, "H⁺ gir likt antall H"], [`${fort(vq).replace("−", "-")} - ${x.el} = ${fort(hq).replace("−", "-")}`, `ladningen stemmer med ${x.el} elektron${x.el > 1 ? "er" : ""} til venstre`], [halvT(x)]]; };
const halvO = (n, r) => { const x = r.av(HALV.filter(y => n < 2 ? y.n < 3 : n > 3 ? y.n >= 3 : y.n <= n)), [hva, sv, hint] = r.av([["elektroner", x.el, "Gjør først atomene ferdig med vann og H⁺. Tell så ladningen på hver side."], [kjem("H^+") + "-ioner", x.h, "Sett inn vann slik at det blir like mange O. Tell så H."], ...(x.v ? [["vannmolekyler", x.v, "Hvor mange oksygenatomer må gjøre av seg?"]] : [])]);
  return { type: "tall", sp: `Halvreaksjonen balanseres i sur løsning. Hvor mange **${hva}** må være med?\n\n{lilla:${kjem(kf(x.ka, x.a) + " -> " + kf(x.kb, x.b))}}`, svar: sv, tol: 0, hint, losning: { t: `Endringen er ${x.e.replace(": ", " fra ").replace("→", "til")}.`, f: steg(halvSteg(x)) } }; };
// likning # elektroner som flyttes i alt # grad
const TOTAL = rader(R`2 Ag^+ + Cu -> 2 Ag + Cu^2+ # 2 # 1
2 Fe^3+ + Sn^2+ -> 2 Fe^2+ + Sn^4+ # 2 # 1
2 Al + 6 H^+ -> 2 Al^3+ + 3 H2 # 6 # 2
2 Al + 3 Cu^2+ -> 2 Al^3+ + 3 Cu # 6 # 2
2 Fe^3+ + 2 I^- -> 2 Fe^2+ + I2 # 2 # 1
2 Cr + 3 Ni^2+ -> 2 Cr^3+ + 3 Ni # 6 # 2
2 S2O3^2- + I2 -> S4O6^2- + 2 I^- # 2 # 1
Mg + 2 H^+ -> Mg^2+ + H2 # 2 # 1
2 Al + 3 Cl2 -> 2 Al^3+ + 6 Cl^- # 6 # 2
2 Fe^2+ + Cl2 -> 2 Fe^3+ + 2 Cl^- # 2 # 1
H2O2 + 2 I^- + 2 H^+ -> I2 + 2 H2O # 2 # 3
H2O2 + 2 Fe^2+ + 2 H^+ -> 2 Fe^3+ + 2 H2O # 2 # 3
MnO2 + 2 Cl^- + 4 H^+ -> Mn^2+ + Cl2 + 2 H2O # 2 # 3
ClO^- + 2 I^- + 2 H^+ -> Cl^- + I2 + H2O # 2 # 3
Cu + 2 NO3^- + 4 H^+ -> Cu^2+ + 2 NO2 + 2 H2O # 2 # 3
SO2 + I2 + 2 H2O -> SO4^2- + 2 I^- + 4 H^+ # 2 # 3
MnO4^- + 5 Fe^2+ + 8 H^+ -> Mn^2+ + 5 Fe^3+ + 4 H2O # 5 # 4
3 Cu + 2 NO3^- + 8 H^+ -> 3 Cu^2+ + 2 NO + 4 H2O # 6 # 4
Cr2O7^2- + 3 SO2 + 2 H^+ -> 2 Cr^3+ + 3 SO4^2- + H2O # 6 # 4
IO3^- + 5 I^- + 6 H^+ -> 3 I2 + 3 H2O # 5 # 4
2 MnO4^- + 5 H2C2O4 + 6 H^+ -> 2 Mn^2+ + 10 CO2 + 8 H2O # 10 # 5
2 MnO4^- + 5 SO2 + 2 H2O -> 2 Mn^2+ + 5 SO4^2- + 4 H^+ # 10 # 5
4 Zn + NO3^- + 10 H^+ -> 4 Zn^2+ + NH4^+ + 3 H2O # 8 # 5
2 MnO4^- + 5 SO3^2- + 6 H^+ -> 2 Mn^2+ + 5 SO4^2- + 3 H2O # 10 # 5
2 MnO4^- + 3 SO3^2- + H2O -> 2 MnO2 + 3 SO4^2- + 2 OH^- # 6 # 5
3 Cl2 + 6 OH^- -> 5 Cl^- + ClO3^- + 3 H2O # 5 # 5
2 Al + 2 OH^- + 6 H2O -> 2 Al(OH)4^- + 3 H2 # 6 # 5`).map(([l, e, n]) => ({ l, e: +e, n: +n }));
const totalO = (n, r) => { const x = r.av(TOTAL.filter(y => n < 3 ? y.n <= n : y.n <= n && y.n >= n - 1)); return balO(x.l, { hint: "Finn hvor mange elektroner hvert stoff gir eller tar. Gang slik at like mange avgis og tas opp. Tell til slutt ladningen.", losning: `${kjem(x.l)}\nDet flyttes **${x.e}** elektroner i alt, og summen av ladningene er lik på begge sider.` }); };
const mfm = (a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return a * b / x; };
const DONOR = [["Fe^2+", "Fe^3+", 1, 1, 1], ["2 I^-", "I2", 2], ["Zn", "Zn^2+", 2], ["Al", "Al^3+", 3], ["Cu", "Cu^2+", 2], ["Sn^2+", "Sn^4+", 2], ["Ag", "Ag^+", 1], ["Cr", "Cr^3+", 3], ["Mg", "Mg^2+", 2]], AKSEPTOR = [["MnO4^-", 5], ["Cr2O7^2-", 6], ["NO3^-", 3], ["O2", 4], ["Cl2", 2], ["Ce^4+", 1], ["H2O2", 2]];
const gangO = (n, r) => { const d = r.av(DONOR), a = r.av(AKSEPTOR.filter(y => n > 2 ? y[1] > 2 : y[1] < 6)), m = mfm(d[2], a[1]), eR = d[2] > 1 ? d[2] + "\\," : "", eA = a[1] > 1 ? a[1] + "\\," : "", don = r.sjanse(.5);
  return { type: "tall", sp: `Halvreaksjonen ${kjem(d[0] + " -> " + d[1])} avgir ${d[2]} elektron${d[2] > 1 ? "er" : ""}. ${kjem(a[0])} tar opp ${a[1]}. Hva må halvreaksjonen for **${don ? kjem(d[0].replace(/^\d /, "")) : kjem(a[0])}** ganges med før vi legger dem sammen?`, svar: don ? m / d[2] : m / a[1], tol: 0, hint: "Finn det minste tallet som både det ene og det andre elektrontallet går opp i.", losning: { t: `Det må avgis like mange elektroner som det tas opp. Det minste felles tallet er **${m}**.`, f: steg([[`${m} : ${d[2]} = ${m / d[2]}`, "ganger for den som avgir"], [`${m} : ${a[1]} = ${m / a[1]}`, "ganger for den som tar opp"]]) } }; };
// Redokstitrering: stoffmengden av det ene gir stoffmengden av det andre
const RTIT = [["jern(II)", "Fe^2+", "permanganat", "MnO4^-", 5, 1, "MnO4^- + 5 Fe^2+ + 8 H^+ -> Mn^2+ + 5 Fe^3+ + 4 H2O"], ["oksalsyre", "H2C2O4", "permanganat", "MnO4^-", 5, 2, "2 MnO4^- + 5 H2C2O4 + 6 H^+ -> 2 Mn^2+ + 10 CO2 + 8 H2O"], ["jod", "I2", "tiosulfat", "S2O3^2-", 1, 2, "I2 + 2 S2O3^2- -> 2 I^- + S4O6^2-"], ["hydrogenperoksid", "H2O2", "permanganat", "MnO4^-", 5, 2, "2 MnO4^- + 5 H2O2 + 6 H^+ -> 2 Mn^2+ + 5 O2 + 8 H2O"]];
const rtitO = (n, r) => { const [p, pf, t, tf, a, b, l] = r.av(RTIT), vp = r.av([10, 20, 25]), ct = r.av([.02, .025, .05, .1]), v = r.des(12, 28, 1), nt = ct * v / 1000, np = nt * a / b, c = np / vp * 1000;
  return { ...reg(`${tall(vp, 1)} mL av en løsning med ${kjem(pf)} titreres med ${tall(ct, ct < .1 ? 4 : 3)} mol/L ${kjem(tf)}. Det går med ${tall(v, 1)} mL. Hva er konsentrasjonen av ${kjem(pf)}?\n\n{lilla:${kjem(l)}}`, c, 3, "mol/L", [[`n(${ktx(tf)}) = ${gf(ct, 3)} \\cdot ${gf(v / 1000, 3)} = ${gf(nt, 3)}\\text{ mol}`, "volumet i liter"], [`n(${ktx(pf)}) = ${b > 1 || a > 1 ? `\\frac{${a}}{${b}} \\cdot ` : ""}${gf(nt, 3)} = ${gf(np, 3)}\\text{ mol}`, "forholdet står i likningen"], [`c = \\frac{${gf(np, 3)}}{${gf(vp / 1000, 3)}} = ${gf(c, 3)}\\text{ mol/L}`]], { hint: `Finn først stoffmengden ${t}. Bruk så forholdet mellom tallene i likningen.`, feil: [[nt / vp * 1000, "Du brukte ikke forholdet mellom stoffene i likningen."], [nt * b / a / vp * 1000, "Du har snudd forholdet mellom stoffene."]] }), kt: "rtit" }; };
lag({
  id: "kj2-halvreaksjoner", navn: "Balansere redoks", ikon: "e⁻", om: "Halvreaksjoner, ladning og regning med permanganat og jod.",
  forklar: () => [
    { t: `Hvorfor får ${kjem("MnO4^-")} fem ganger så mange jernioner til å reagere som det selv er? Fordi det trenger **fem** elektroner, og hvert jernion har bare **ett** å gi. Å balansere redoks er å holde regnskap med elektroner.`, f: F.tabell([["Tar opp", "Avgir"], ["1 " + kjem("MnO4^-") + ": 5 e⁻", "5 " + kjem("Fe^2+") + ": 5 · 1 e⁻"]]) },
    { t: "Vi deler reaksjonen i to **halvreaksjoner**: én oksidasjon og én reduksjon. Hver av dem gjøres ferdig for seg, og så legger vi dem sammen. I sur løsning finnes det alltid vann og H⁺ som vi kan bruke.", f: F.flyt(["Likt antall av det som endrer seg", "Vann gir likt antall O", "H⁺ gir likt antall H", "Elektroner gir lik ladning"], { farger: ["bla", "turkis", "rod", "lilla"] }) },
    { t: `Vi prøver med ${kjem("MnO4^- -> Mn^2+")}. Det er fire O til venstre, så vi setter fire vann til høyre. Da trengs åtte H⁺ til venstre. Nå er ladningen +7 til venstre og +2 til høyre, så fem elektroner må inn til venstre.`, f: steg([[`${ktx("MnO4^-")} → ${ktx("Mn^2+")} + 4\\,${ktx("H2O")}`, "O stemmer"], [`${ktx("MnO4^-")} + 8\\,${ktx("H^+")} → ${ktx("Mn^2+")} + 4\\,${ktx("H2O")}`, "H stemmer"], [`${ktx("MnO4^-")} + 8\\,${ktx("H^+")} + 5\\,\\text{e⁻} → ${ktx("Mn^2+")} + 4\\,${ktx("H2O")}`, "ladningen er +2 på begge sider"]]) },
    { t: "Kontroller alltid med oksidasjonstallet: mangan går fra +7 til +2, altså **fem** elektroner. Får du to ulike svar, er det en regnefeil et sted.", f: steg([["\\text{Mn: } +7 → +2", "endringen er 5"], ["(-1) + 8 - 5 = +2", "ladningen stemmer også"]]) },
    { t: "Så gjør vi antall elektroner likt. Jern avgir ett, og mangan tar opp fem. Derfor ganger vi jernreaksjonen med 5. Elektronene står nå på hver sin side og kan strykes. **I den ferdige likningen skal det aldri stå elektroner.**", f: steg([[`5\\,${ktx("Fe^2+")} → 5\\,${ktx("Fe^3+")} + 5\\,\\text{e⁻}`, "ganget med 5"], [ktx("MnO4^- + 5 Fe^2+ + 8 H^+")], [`→ ${ktx("Mn^2+ + 5 Fe^3+ + 4 H2O")}`, "lagt sammen"]]) },
    { t: `I **basisk** løsning finnes det nesten ikke H⁺. Balanser først som om løsningen var sur. Legg så til like mange ${kjem("OH^-")} på begge sider som det er H⁺. H⁺ og OH⁻ blir til vann.`, f: steg([[`${ktx("MnO4^- + 4 H^+")} + 3\\,\\text{e⁻} → ${ktx("MnO2 + 2 H2O")}`, "som i sur løsning"], [`${ktx("MnO4^- + 4 H2O")} + 3\\,\\text{e⁻} → ${ktx("MnO2 + 2 H2O + 4 OH^-")}`, "4 OH⁻ på begge sider"], [`${ktx("MnO4^- + 2 H2O")} + 3\\,\\text{e⁻} → ${ktx("MnO2 + 4 OH^-")}`, "stryk 2 vann på begge sider"]]) },
    { t: `Permanganat er fiolett og gir et nesten fargeløst ion. Derfor er det sin egen indikator i en titrering: den første dråpen for mye farger løsningen svakt rosa. Slik kan vi finne hvor mye jern det er i en jerntablett.`, f: F.bilde("titreroppsett", { navn: ["titrant", "prove", "kolbe"] }) },
    { t: "Husk rekkefølgen: **stoffet, O, H, ladning**. Gang så halvreaksjonene til elektronene går opp i opp, og stryk alt som står på begge sider." }
  ],
  B: R`halvreaksjon # den ene delen av en redoksreaksjon, skrevet med elektroner
totalreaksjon # summen av to halvreaksjoner, der elektronene er strøket
ladningsbalanse # at summen av ladningene er lik på begge sider av pilen
tilskuerion # ion som er til stede, men som ikke deltar i reaksjonen
permanganat # fiolett ion med mangan i oksidasjonstrinn +7
tiosulfat # ion som brukes til å titrere jod
dikromat # oransje ion med krom i oksidasjonstrinn +6
redokstitrering # måling av stoffmengde ved hjelp av en reaksjon der elektroner overføres`,
  Q: R`1 # På hvilken side står elektronene i en oksidasjon? # på høyre side, sammen med produktet # på venstre side, sammen med reaktanten | på begge sider, like mange | de skrives ikke i det hele tatt # Stoffet avgir elektroner, så de er et produkt. # Er elektronene noe som går inn eller kommer ut?
1 # Hva må være likt på begge sider av en ferdig redokslikning? # atomene og ladningen # atomene, men ikke ladningen | antall molekyler og ioner | volumet av løsningene # Atomer kan ikke forsvinne, og det kan ikke elektroner heller. # To ting skal telles.
1 # Hva gjør vi med elektronene når to halvreaksjoner legges sammen? # stryker dem, for det skal være like mange på hver side # skriver dem på høyre side | gjør dem om til protoner | ganger dem med ladningen # Alle elektronene som avgis, tas opp. Derfor står det ingen elektroner i totalreaksjonen. # Skal det være elektroner igjen til slutt?
1 # Hvilket ion bruker vi for å få likt antall H i sur løsning? # ~H^+~ # ~OH^-~ | ~Na^+~ | ~Cl^-~ # I en sur løsning er det mye ~H^+~ (egentlig ~H3O^+~). # Hva finnes det mye av i en syre?
2 # Hvorfor kan vi sette inn vann i en halvreaksjon? # Reaksjonen skjer i vann, så det er nok av det # Vann er alltid et oksidasjonsmiddel | Vann har ingen atomer som må telles | Vann gjør reaksjonen raskere # Løsemiddelet er vann, og det kan både bruke og gi oksygen uten at det blir merkbart mindre av det. # Hva er stoffene løst i?
2 # ~Zn -> Zn^2+~ mangler elektroner. Hvordan skal det se ut? # ~Zn~ → ~Zn^2+~ + 2 e⁻ # ~Zn~ + 2 e⁻ → ~Zn^2+~ | ~Zn~ → ~Zn^2+~ + e⁻ | ~Zn~ + e⁻ → ~Zn^2+~ # Ladningen er 0 til venstre. Til høyre må +2 utlignes av to elektroner. # Summen av ladningene skal bli 0 på begge sider.
2 # ~Cu + Ag^+ -> Cu^2+ + Ag~ har like mange atomer på begge sider. Hvorfor er den likevel feil? # Ladningen er +1 til venstre og +2 til høyre # Kobber skal stå på høyre side | Det mangler vann på venstre side | Sølv kan ikke være et ion # To sølvioner må til for å ta imot de to elektronene fra ett kobberatom: ~Cu + 2 Ag^+ -> Cu^2+ + 2 Ag~. # Legg sammen ladningene på hver side.
2 # Hvor mange elektroner avgir to aluminiumatomer til sammen når de blir ~Al^3+~? # 6 # 3 | 2 | 5 # Hvert atom avgir tre elektroner, og 2 · 3 = 6. # Hvert atom blir 3+.
3 # Hvor mange ~Fe^2+~ trengs for å redusere ett ~Cr2O7^2-~ til ~Cr^3+~? # 6 # 3 | 2 | 7 # Hvert krom går fra +6 til +3, og det er to av dem: 2 · 3 = 6 elektroner. Hvert ~Fe^2+~ gir ett. # Husk at det er to kromatomer.
3 # En elev balanserer i basisk løsning og får ~H^+~ i likningen. Hva bør gjøres? # legge til like mange ~OH^-~ på begge sider # stryke ~H^+~, siden løsningen er basisk | bytte ut alle ~H^+~ med ~OH^-~ på samme side | gange hele likningen med to # ~H^+~ og ~OH^-~ blir til vann. Legger vi til like mye på begge sider, stemmer likningen fortsatt. # Det du gjør på den ene siden, må du gjøre på den andre.
3 # Hvorfor trengs det ingen egen indikator når vi titrerer med permanganat? # Overskuddet av ~MnO4^-~ gir fiolett farge # ~Mn^2+~ er sterkt rosa i små mengder | pH endrer seg svært mye ved endepunktet | Permanganat reagerer med glasset i kolben # Så lenge det er noe igjen å oksidere, forsvinner fargen. Den første dråpen i overskudd gjør løsningen svakt rosa. # Hvilken farge har løsningen i byretten?
3 # Hva er feil i ~Cl2 + I^- -> 2 Cl^- + I2~? # Det mangler et 2-tall foran ~I^-~ # Det mangler et 2-tall foran ~Cl2~ | Klor skal bli oksidert, ikke redusert | Elektronene mangler på høyre side # Med ~2 I^-~ stemmer både jodatomene og ladningen: −2 på begge sider. # Tell I på begge sider.
4 # I sur løsning bruker permanganat fem elektroner, i nøytral bare tre. Hva er grunnen? # Produktet er ~MnO2~ i nøytral løsning, ikke ~Mn^2+~ # Det er færre elektroner i nøytrale løsninger | Mangan har +5 i nøytral løsning fra før | Reaksjonen stopper før den er ferdig # Mangan går fra +7 til +4 i stedet for til +2. For å fjerne alle oksygenatomene trengs mye ~H^+~. # Hvor langt ned går oksidasjonstallet?
4 # Hvorfor må løsningen være sur når jern(II) titreres med permanganat? # ~H^+~ brukes opp i halvreaksjonen til permanganat # Syren gjør at jernet får sterkere farge | Syren reduserer jernet til metall | ~H^+~ avgir elektroner til permanganat # Åtte ~H^+~ går med per ~MnO4^-~. Er det for lite syre, dannes brunt ~MnO2~, og utregningen blir feil. # Se på halvreaksjonen: hva står på venstre side?
4 # Halvreaksjonen for etanol er ~C2H5OH + H2O -> CH3COOH~ + 4 ~H^+~ + 4 e⁻. Hvor mange etanolmolekyler kan tre ~O2~ oksidere? # 3 # 4 | 1 | 6 # Hvert ~O2~ tar opp fire elektroner, og hver etanol avgir fire. Forholdet er 1 : 1. # Hvor mange elektroner tar ett ~O2~ opp?
4 # To halvreaksjoner overfører 2 og 3 elektroner. Hvor mange elektroner overføres i totalreaksjonen med minste hele tall? # 6 # 5 | 1 | 3 # Minste tall som både 2 og 3 går opp i, er 6. Den ene ganges med 3 og den andre med 2. # Ikke legg sammen, finn minste felles multiplum.
5 # 0,010 mol av et ion ~X^2+~ avfarger 0,0040 mol ~MnO4^-~ i sur løsning. Hvilket ion er X blitt til? # ~X^4+~ # ~X^3+~ | X | ~X^5+~ # Permanganat tar opp 5 · 0,0040 = 0,020 mol elektroner. Hvert X avgir da 0,020 : 0,010 = 2 elektroner. # Regn ut hvor mange mol elektroner permanganatet tar.
5 # En likning har summen av ladninger lik −3 til venstre og −1 til høyre, men alle atomene stemmer. Hva er mest sannsynlig feil? # Halvreaksjonene er ikke ganget til like mange elektroner # Noen har glemt å skrive tilstandene | Vannet er satt på feil side av pilen | Reaksjonen går bare i basisk løsning # Forskjellen på to ladninger betyr at to elektroner er blitt borte på veien. # Hva har elektronene med ladningen å gjøre?
5 # Alkometre brukte før oransje dikromat, som blir grønt ~Cr^3+~. Hvorfor sier fargen noe om mengden alkohol? # Hver etanol gir et bestemt antall elektroner til krom # Etanol er grønt når det løses i svovelsyre | Etanol løser opp det oransje fargestoffet | Varmen fra pusten gjør dikromat grønt # Etanol oksideres til etansyre og avgir fire elektroner per molekyl. Jo mer etanol, jo mer krom blir redusert. # Fargen skifter når krom tar opp elektroner.`,
  T: [{ sp: "Er halvreaksjonen en oksidasjon eller en reduksjon?", kurver: ["Oksidasjon", "Reduksjon"], hva: ["oksidasjoner", "reduksjoner"], fra: 1, til: 4, hint: "Tenk deg elektronene inn i likningen: må de stå til høyre (avgis) eller til venstre (tas opp)?", ting: R`0 # ~Zn -> Zn^2+~ # Ladningen øker # 1
0 # ~Fe^2+ -> Fe^3+~ # Jern avgir ett elektron # 1
0 # ~2 I^- -> I2~ # Jod går fra −1 til 0 # 1
0 # ~SO2 -> SO4^2-~ # Svovel går fra +4 til +6 # 2
0 # ~C2H5OH -> CH3COOH~ # Karbon går fra −2 til 0 # 2
0 # ~H2C2O4 -> 2 CO2~ # Karbon går fra +3 til +4 # 2
0 # ~H2 -> 2 H^+~ # Hydrogen går fra 0 til +1 # 1
0 # ~2 S2O3^2- -> S4O6^2-~ # Svovel går fra +2 til +2,5 # 2
1 # ~Cu^2+ -> Cu~ # Kobber tar opp to elektroner # 1
1 # ~Cl2 -> 2 Cl^-~ # Klor går fra 0 til −1 # 1
1 # ~MnO4^- -> Mn^2+~ # Mangan går fra +7 til +2 # 1
1 # ~Cr2O7^2- -> 2 Cr^3+~ # Krom går fra +6 til +3 # 2
1 # ~NO3^- -> NO~ # Nitrogen går fra +5 til +2 # 2
1 # ~O2 -> 2 H2O~ # Oksygen går fra 0 til −2 # 1
1 # ~H2O2 -> 2 H2O~ # Oksygen går fra −1 til −2 # 2
1 # ~2 H^+ -> H2~ # Hydrogen går fra +1 til 0 # 1` }],
  K: R`2 # I hvilken rekkefølge balanserer vi en halvreaksjon i sur løsning? # grunnstoffet som endrer oksidasjonstall | O, ved hjelp av vann | H, ved hjelp av H⁺ | ladningen, ved hjelp av elektroner # Elektronene settes inn når alle atomene er på plass. # Ladningen kan først telles når alle atomene er på plass.
3 # Sett stegene i riktig rekkefølge når du lager en hel redokslikning. # finne hva som oksideres og reduseres | balansere hver halvreaksjon | gange til like mange elektroner | legge sammen og stryke elektronene | kontrollere atomer og ladning # Du må ha to ferdige halvreaksjoner før du kan gange dem.
4 # Hvordan finner du stoffmengden jern i en tablett med permanganat? # løse tabletten i syre | titrere til svakt rosa farge | regne ut stoffmengden permanganat | gange med fem for å få stoffmengden jern # Tenk på hva som gjøres på laboratoriet, og hva som regnes ut etterpå.`,
  S: R`1 # Elektronene står til venstre i en reduksjon # Elektronene står til høyre i en reduksjon
1 # Ladningen må være lik på begge sider # Ladningen må være null på begge sider
2 # Det skal ikke stå elektroner i totalreaksjonen # Det skal stå like mange elektroner som atomer i totalreaksjonen
2 # Vann brukes for å få likt antall O # Oksygengass brukes for å få likt antall O
3 # Tilskuerioner kan utelates fra ionelikningen # Tilskuerioner må alltid være med i ionelikningen
3 # Antall elektroner kan kontrolleres med oksidasjonstallet # Antall elektroner er alltid lik antall H⁺
4 # I basisk løsning legger vi til like mange OH⁻ på begge sider # I basisk løsning bytter vi H⁺ med OH⁻ på den ene siden
4 # Permanganat tar opp fem elektroner i sur løsning # Permanganat avgir fem elektroner i sur løsning
5 # Stoffmengdeforholdet i en titrering kommer fra den balanserte likningen # Stoffmengdeforholdet i en titrering er alltid 1 : 1`,
  E: [[1, 5, 5, totalO], [1, 5, 5, halvO], [2, 5, 2.4, gangO], [4, 5, 3.5, rtitO]], vekt: 5
});

/* ============================== GALVANISKE CELLER ============================== */
// Halvceller i vann: oksidert form # redusert form # E° i volt # elektroner # navnet på den reduserte formen
const HC = rader(R`Mg^2+ # Mg # -2.37 # 2 # magnesium
Al^3+ # Al # -1.66 # 3 # aluminium
Zn^2+ # Zn # -0.76 # 2 # sink
Cr^3+ # Cr # -0.74 # 3 # krom
Fe^2+ # Fe # -0.45 # 2 # jern
Ni^2+ # Ni # -0.26 # 2 # nikkel
Sn^2+ # Sn # -0.14 # 2 # tinn
Pb^2+ # Pb # -0.13 # 2 # bly
Cu^2+ # Cu # 0.34 # 2 # kobber
Ag^+ # Ag # 0.80 # 1 # sølv`).map(([o, red, e, z, navn]) => ({ o, red, e: +e, z: +z, navn }));
const HC2 = [...HC, { o: "2 H^+", red: "H2", e: 0, z: 2, navn: "hydrogen" }, { o: "I2", red: "2 I^-", e: .54, z: 2, navn: "jodid" }, { o: "Fe^3+", red: "Fe^2+", e: .77, z: 1, navn: "jern(II)" }, { o: "Br2", red: "2 Br^-", e: 1.07, z: 2, navn: "bromid" }, { o: "Cl2", red: "2 Cl^-", e: 1.36, z: 2, navn: "klorid" }];
const ev = x => (x > 0 ? "+" : "") + tall(x, 2), eS = z => (z > 1 ? z + " " : "") + "e⁻", halvL = h => `${kjem(h.o)} + ${eS(h.z)} → ${kjem(h.red)}`, etab = l => F.tabell([["Halvreaksjon", "E° (V)"], ...l.map(h => [halvL(h), ev(h.e)])]), eT = x => tall(x, 2).replace("−", "-");
const parH = (r, l, d = .15) => { let a, b; do [a, b] = r.trekk(l, 2); while (Math.abs(a.e - b.e) < d); return a.e < b.e ? [a, b] : [b, a]; };   // [anoden, katoden]
const celleO = (n, r) => { const [a, k] = parH(r, n < 3 ? HC : HC2), E = k.e - a.e; return reg(`Hva blir cellespenningen når disse halvcellene kobles sammen ved standardtilstand?`, E, "d2", "V", [["E° = E°_{\\text{katode}} - E°_{\\text{anode}}", "katoden er den med høyest E°"], [`= ${eT(k.e)} - (${eT(a.e)}) = ${eT(E)}\\text{ V}`, `${kjem(k.o)} reduseres, og ${kjem(a.red.replace(/^\d /, ""))} oksideres`]], { fig: etab(r.bland([a, k])), tol: .006, hint: "Halvcellen med høyest E° blir katode. Trekk fra den andre, og pass på fortegnet.", feil: [[Math.abs(k.e + a.e), "Du la sammen i stedet for å trekke fra. Pass på fortegnene."], [Math.abs(k.e) - Math.abs(a.e), "Husk at minus et negativt tall blir pluss."], [k.z !== a.z ? Math.abs(k.e * a.z - a.e * k.z) : NaN, "E° skal ikke ganges med antall elektroner. Spenningen er energi per ladning."]], kt: "celle" }); };
const polO = (n, r) => { const [a, k] = parH(r, HC, .1), f = r.av(["anode", "katode", "tynnere", "tyngre", "minus", "fra"]), sv = { anode: a, katode: k, tynnere: a, tyngre: k, minus: a, fra: a }[f], sp = { anode: "Hvilket metall blir **anode**?", katode: "Hvilket metall blir **katode**?", tynnere: "Hvilken metallplate blir **tynnere** mens cellen gir strøm?", tyngre: "Hvilken metallplate blir **tyngre** mens cellen gir strøm?", minus: "Hvilket metall er den **negative polen**?", fra: "Fra hvilket metall går elektronene ut i ledningen?" }[f];
  return { type: "valg", sp: `${stor(a.e < k.e && r.sjanse(.5) ? a.navn + " og " + k.navn : k.navn + " og " + a.navn)} brukes i en galvanisk celle, hver i en løsning av sitt eget ion. ${sp}`, valg: r.bland([stor(a.navn), stor(k.navn)]), svar: stor(sv.navn), fig: n < 4 ? etab(r.bland([a, k])) : undefined, hint: "Metallet med lavest E° gir lettest fra seg elektroner.", losning: { t: `${stor(a.navn)} har lavest E° og oksideres: det er **anoden**, den negative polen, og platen løses opp. ${stor(k.navn)} er **katoden**. Der blir ionene redusert og legger seg på platen.`, f: F.spenningsrekka({ merk: [a.red, k.red], tall: true }) } }; };
const skjerO = (n, r) => { const [a, k] = parH(r, HC.concat([HC2[10]]), .1), skjer = r.sjanse(.55), [met, ion] = skjer ? [a, k] : [k, a]; if (met.red === "H2" || met.red === "Pb" && ion.red === "H2") return skjerO(n, r); const ja = `Ja, ${met.navn} går i løsning`, nei = "Nei, det skjer ingenting";
  return { type: "valg", sp: `En bit ${met.navn} legges i en løsning med ${ion.red === "H2" ? "saltsyre" : kjem(ion.o)}. Skjer det en reaksjon?`, fig: n < 4 ? etab(r.bland([a, k])) : undefined, valg: [ja, nei, `Ja, ${met.navn} blir redusert`], svar: skjer ? ja : nei, hint: "Metallet må avgi elektroner til ionet i løsningen. Er E°(ion) høyere enn E°(metall)?", losning: { t: skjer ? `${kjem(ion.o)} har høyere E° enn ${kjem(met.o)}, så det tar elektroner fra metallet. Cellespenningen ville vært ${tall(ion.e - met.e, 2)} V, som er positivt. ${stor(met.navn)} blir oksidert til ${kjem(met.o)}.` : `E° = ${tall(ion.e, 2)} V − (${tall(met.e, 2)} V) = ${tall(ion.e - met.e, 2)} V. Tallet er negativt, så reaksjonen er ikke spontan. ${stor(met.navn)} er edlere og beholder elektronene.`, f: F.spenningsrekka({ merk: [a.red, k.red], tall: true }) } }; };
const FAR = 96500, energiO = (n, r) => { const [a, k] = parH(r, n < 5 ? HC : HC2, .2), E = Math.round((k.e - a.e) * 100) / 100, z = mfm(a.z, k.z), G = -z * FAR * E / 1000;
  return reg(`Cellespenningen er ${tall(E, 2)} V når ${kjem(a.red.replace(/^\d /, ""))} reagerer med ${kjem(k.o.replace(/^\d /, ""))}. I totalreaksjonen overføres det ${z} mol elektroner. Hvor stor er Δ*G*°?\n\nFaradays konstant er 96 500 C/mol.`, G, 3, "kJ", [["ΔG° = -z \\cdot F \\cdot E°"], [`= -${z} \\cdot 96\\,500 \\cdot ${eT(E)}\\text{ J} = ${gf(G * 1000, 3)}\\text{ J}`, "volt ganger coulomb er joule"], [`= ${gf(G, 3)}\\text{ kJ}`, "del på 1000"]], { hint: "Bruk ΔG° = −zFE°, og gjør om fra J til kJ.", feil: [[-G, "En spontan reaksjon har negativ ΔG."], [G * 1000, "Det er svaret i J. Del på 1000."], [G / z, "Du glemte å gange med antall mol elektroner."]], t: "Positiv cellespenning gir negativ ΔG°. Da er reaksjonen spontan.", kt: "gfe" }); };
const simCelleO = (n, r) => { const m = ["Mg", "Zn", "Fe", "Cu", "Ag"], l = []; m.forEach((v, i) => m.slice(i + 1).forEach(k => { if (v + k !== "ZnAg") l.push([v, k, SIM.cellespenning.verdi({ v, k }).U]); })); const [v, k, U] = r.av(l), h = x => HC.find(y => y.red === x);
  return { type: "sim", sim: "cellespenning", sp: `Bygg en celle som gir **${tall(U, 2)} V**.${n > 2 ? " Regn ut hvilke to metaller du trenger." : ""}`, start: { v: "Zn", k: "Ag" }, maal: { U: [U - .005, U + .005] }, riktige: { v, k }, avlesning: n < 3, fig: n > 1 ? etab(m.map(h)) : undefined, hint: "Spenningen er forskjellen mellom de to E°-verdiene. Langt fra hverandre i rekka gir høy spenning.", losning: `${h(k).navn[0].toUpperCase() + h(k).navn.slice(1)} og ${h(v).navn}: ${tall(h(k).e, 2)} V − (${tall(h(v).e, 2)} V) = **${tall(U, 2)} V**. Metallene kan stå på hvilken side du vil.` }; };
Object.assign(FIG, { rekka: () => F.spenningsrekka({ tall: true }), rekkaTom: () => F.spenningsrekka(), daniell: () => F.bilde("galvanisk") });
lag({
  id: "kj2-galvanisk", navn: "Galvaniske celler", ikon: "🔋", om: "Hvordan en kjemisk reaksjon gir strøm, og hvor høy spenningen blir.",
  forklar: () => [
    { t: `Legger du sink i en kobberløsning, hopper elektronene rett over fra sink til kobberionene, og alt blir til litt varme. Men hvis vi **skiller** de to halvreaksjonene, må elektronene gå gjennom en ledning. Da kan de gjøre arbeid på veien. Det er et batteri.`, f: FIG.elflytt() },
    { t: "Her er en **galvanisk celle**. Trykk på delene, og følg elektronene fra sink til kobber. Legg merke til saltbroen: uten den ville den ene løsningen blitt positiv og den andre negativ, og strømmen hadde stoppet med en gang.", f: F.bilde("galvanisk", { utforsk: true }) },
    { t: "**Anoden** er der oksidasjonen skjer, og **katoden** er der reduksjonen skjer. Det gjelder alltid. I en galvanisk celle er anoden den negative polen, fordi det er der elektronene blir til overs.", f: F.tabell([["", "Anode", "Katode"], ["Skjer", "oksidasjon", "reduksjon"], ["Pol", "negativ (−)", "positiv (+)"], ["Platen", "blir tynnere", "blir tyngre"], ["Tiltrekker", "anioner", "kationer"]]) },
    { t: `Hvor hardt trekker en halvcelle på elektronene? Det kan bare måles mot en annen halvcelle. Alle er målt mot hydrogen, som har fått verdien 0 V. Det kalles **standard reduksjonspotensial**, *E*°. Høyt tall betyr at ionet gjerne vil bli redusert.`, f: F.spenningsrekka({ tall: true }) },
    { t: "Cellespenningen er forskjellen. Halvcellen med **høyest** *E*° blir katode. Du skal *ikke* gange *E*° når du ganger halvreaksjonen: spenning er energi *per* ladning, og den blir ikke større av at det er mer stoff.", f: steg([["E° = E°_{\\text{katode}} - E°_{\\text{anode}}"], ["= 0,34 - (-0,76)", "kobber og sink"], ["= 1,10\\text{ V}"]]) },
    { t: "Prøv selv. Hvilke to metaller gir høyest spenning? Hva skjer når du velger to som står nær hverandre?", f: F.sim("cellespenning") },
    { t: "Er cellespenningen **positiv**, er reaksjonen spontan. Energien vi høyst kan få ut som arbeid, er Gibbs-energien: Δ*G*° = −*zFE*°. Her er *z* antall mol elektroner, og *F* er ladningen til ett mol elektroner, 96 500 C.", f: steg([["ΔG° = -z \\cdot F \\cdot E°"], ["= -2 \\cdot 96\\,500 \\cdot 1,10"], ["= -212\\,000\\text{ J} = -212\\text{ kJ}"]]) },
    { t: "Husk: **an**oden avgir, k**a**toden tar imot. Elektronene går alltid i ledningen fra anode til katode, og ionene går i løsningen. Verdiene for *E*° gjelder ved 1 mol/L, 1 bar og 25 °C. Endres konsentrasjonene, endres spenningen litt." }
  ],
  B: R`anode # elektroden der oksidasjonen skjer
katode # elektroden der reduksjonen skjer
saltbro # forbindelse med ioner som holder løsningene elektrisk nøytrale
halvcelle # en elektrode i en løsning, der den ene halvreaksjonen skjer
standard reduksjonspotensial # spenningen til en halvcelle målt mot hydrogen ved standardtilstand
cellespenning # forskjellen mellom potensialene til katoden og anoden
Faradays konstant # ladningen til ett mol elektroner, 96 500 C
spontan # som kan gå av seg selv, uten at vi tilfører arbeid
spenningsrekka # metallene ordnet etter hvor lett de avgir elektroner
inert elektrode # elektrode av for eksempel platina, som leder strøm uten å reagere`,
  Q: R`1 # Hva skjer ved anoden? # oksidasjon # reduksjon | nøytralisering | felling # Anoden er alltid stedet for oksidasjon, både i batterier og i elektrolyse. # Vokalene hører sammen: anode og oksidasjon.
1 # Hvilken vei går elektronene i ledningen? # fra anoden til katoden # fra katoden til anoden | gjennom saltbroen til katoden | fram og tilbake mellom polene # De frigis i oksidasjonen ved anoden og brukes i reduksjonen ved katoden. # Hvor blir elektronene avgitt? # daniell
1 # Hvilken halvcelle er valgt til å ha 0 V? # hydrogen # sink | kobber | oksygen # Standard hydrogenelektrode er nullpunktet på skalaen, slik havnivå er nullpunkt for høyder. # Den er midt i spenningsrekka.
1 # Hva er jobben til saltbroen? # å holde løsningene elektrisk nøytrale # å lede elektronene over til katoden ^^ Elektronene går i ledningen. I løsningen er det ioner som flytter seg. | å gi salt til reaksjonen | å holde løsningene varme # Ved anoden kommer det nye positive ioner, og ved katoden blir de borte. Ioner fra saltbroen utligner det. # Hva ville skjedd med ladningen uten den?
2 # Hvorfor blir kobberplaten tyngre når Daniell-cellen brukes? # Kobberioner blir til kobber på platen # Sinkioner legger seg på platen | Platen trekker til seg vann | Elektronene samler seg på platen og veier mye # ~Cu^2+~ + 2 e⁻ → ~Cu~ skjer ved katoden, så det legges stadig nytt kobber på platen. # Hvilken halvreaksjon skjer der?
2 # En halvreaksjon ganges med 3 før de legges sammen. Hva skjer med *E*°? # Den er uendret # Den ganges med 3 | Den deles på 3 | Den skifter fortegn # Spenning er energi per ladning. Mer stoff gir mer ladning og mer energi, men forholdet er det samme. # Blir spenningen i et batteri høyere når det er større?
2 # Hvilket ion tar lettest opp elektroner? # ~Ag^+~ (*E*° = +0,80 V) # ~Cu^2+~ (*E*° = +0,34 V) | ~Zn^2+~ (*E*° = −0,76 V) | ~Mg^2+~ (*E*° = −2,37 V) # Høyest reduksjonspotensial betyr at reduksjonen skjer lettest. # Se etter det høyeste tallet.
2 # Hvilket metall er det sterkeste reduksjonsmiddelet? # Mg (*E*° = −2,37 V) # Zn (*E*° = −0,76 V) | Cu (*E*° = +0,34 V) | Ag (*E*° = +0,80 V) # Et godt reduksjonsmiddel gir lett fra seg elektroner. Det gjør metallet med lavest *E*°. # Hvem gir lettest fra seg elektroner?
3 # Daniell-cellen har stått på i lang tid, og spenningen faller mot null. Hvorfor? # Reaksjonen nærmer seg likevekt # Elektronene er brukt opp | Saltbroen har blitt for varm | Platene er blitt like tunge # Når ~Cu^2+~ blir borte og ~Zn^2+~ hoper seg opp, minker drivkraften. Ved likevekt er spenningen 0 V. # Hva skjer med konsentrasjonene underveis?
3 # Hvorfor trenger halvcellen ~Fe^3+~/~Fe^2+~ en platinaelektrode? # Ingen av stoffene er et metall som kan lede strømmen # Platina gir elektroner til jernionene | Jern ville ha smeltet i løsningen | Platina hindrer at jernionene felles ut # Begge ionene er løst i vannet. Platina leder elektronene inn og ut uten å reagere selv. # Hva skal ledningen kobles til?
3 # Hva skjer om ~KNO3~ i saltbroen byttes ut med KCl når det er ~Ag^+~ i den ene løsningen? # Det felles ~AgCl~, og strømmen svekkes # Cellen får høyere spenning av kloridet | Sølvionene blir oksidert av kloridet | Ingenting, alle salter er like gode # Ionene i saltbroen må ikke reagere med stoffene i cellen. Nitrat danner ingen tungtløselige salter. # Kjenner du et tungtløselig salt med ~Ag^+~?
3 # Kan ~Cl2~ (*E*° = +1,36 V) oksidere ~Br^-~ (*E*° = +1,07 V for ~Br2~)? # Ja, cellespenningen er +0,29 V # Ja, cellespenningen er +2,43 V | Nei, cellespenningen er −0,29 V | Nei, begge verdiene er positive # Klor reduseres (katode), og bromid oksideres (anode): 1,36 − 1,07 = 0,29 V, altså spontant. # Hvem har høyest *E*°?
4 # Konsentrasjonen av ~Cu^2+~ i Daniell-cellen økes. Hva skjer med spenningen? # Den øker litt # Den synker litt | Den er helt uendret | Den dobles # Mer av en reaktant driver reaksjonen ~Zn + Cu^2+ -> Zn^2+ + Cu~ mot høyre. Det er Le Chateliers prinsipp brukt på et batteri. # Er ~Cu^2+~ en reaktant eller et produkt?
4 # To halvceller med kobber har 1,0 mol/L og 0,010 mol/L ~Cu^2+~. Er det spenning mellom dem? # Ja, til konsentrasjonene er like # Nei, for *E*° er den samme på begge sider | Nei, for det er samme metall på begge sider | Ja, og den varer evig # Det er ulik konsentrasjon, og systemet vil jevne den ut. Slike konsentrasjonsceller finnes også i nervecellene dine. # Hva vil naturen gjøre med en forskjell i konsentrasjon?
4 # Hvorfor er *E*° for et metall i vann ikke det samme som hvor fort det reagerer? # *E*° sier noe om energi, ikke om fart # *E*° gjelder bare for gasser | *E*° er målt uten vann til stede | *E*° er høyest for de raskeste metallene # Aluminium har svært lav *E*°, men et tett oksidlag gjør at det reagerer sakte. # Hva skiller termodynamikk fra kinetikk?
4 # Tre celler på 1,5 V kobles etter hverandre (i serie). Hva blir spenningen? # 4,5 V # 1,5 V | 0,5 V | 3,0 V # I serie legges spenningene sammen. Større celler gir derimot ikke mer spenning, bare mer ladning. # Hvert batteri løfter elektronene ett trinn til.
5 # Du måler 1,05 V i en Daniell-celle som skulle gitt 1,10 V. Hva er den mest rimelige forklaringen? # ~Zn^2+~ har høyere konsentrasjon enn ~Cu^2+~ # Du har byttet om de to ledningene ^^ Da ville du fått minus foran det samme tallet. | Sinkplaten er for stor | Kobber er edlere enn det tabellen sier # Avvik fra standardtilstand endrer spenningen. Mye produkt og lite reaktant gir lavere drivkraft. Motstand i saltbroen kan også bidra. # Hva forutsetter *E*°?
5 # Metall X i ~X^2+~ mot en sølvhalvcelle gir 1,06 V, og X er anode. *E*°(~Ag^+~/Ag) er 0,80 V. Hvilket metall er X? # nikkel (−0,26 V) # jern (−0,45 V) | tinn (−0,14 V) | sink (−0,76 V) # 0,80 − x = 1,06 gir x = −0,26 V. # Sett opp *E*°(celle) = *E*°(katode) − *E*°(anode).
5 # Hvorfor er det nesten umulig å lage et vannbasert batteri med litium som metall? # Litium reduserer vannet og gir hydrogengass # Litium er for edelt til å avgi elektroner | Litium leder ikke strøm i vann | Litium løses ikke, men flyter på vannet # Litium har *E*° på omtrent −3 V. Det gir elektronene rett til vannet i stedet for gjennom ledningen. Derfor brukes organiske løsemidler. # Hva skjer når et svært uedelt metall møter vann?`,
  T: [{ sp: "Skjer det ved anoden eller katoden i en galvanisk celle?", kurver: ["Anoden", "Katoden"], hva: ["noe som gjelder anoden", "noe som gjelder katoden"], til: 4, hint: "Begynn med oksidasjonen: den er ved anoden. Hva følger av det?", ting: R`0 # Oksidasjon # Det er selve definisjonen # 1
0 # Elektroner avgis # Å avgi elektroner er oksidasjon # 1
0 # Den negative polen # Her hoper elektronene seg opp # 1
0 # Metallet løses opp # Atomer blir til ioner # 1
0 # Anioner vandrer hit # De utligner de nye positive ionene # 2
0 # ~Zn -> Zn^2+~ # Sink avgir elektroner # 1
0 # Halvcellen med lavest *E*° # Den avgir lettest elektroner # 2
1 # Reduksjon # Det er selve definisjonen # 1
1 # Elektroner tas opp # Å ta opp elektroner er reduksjon # 1
1 # Den positive polen # Elektronene trekkes hit # 1
1 # Metall legger seg på platen # Ioner blir til atomer # 1
1 # Kationer vandrer hit # De erstatter ionene som blir til metall # 2
1 # ~Cu^2+ -> Cu~ # Kobber tar opp elektroner # 1
1 # Halvcellen med høyest *E*° # Den tar lettest imot elektroner # 2` }],
  K: R`2 # Følg elektronene i en Daniell-celle. # sinkatomer avgir elektroner | elektronene går gjennom ledningen | elektronene når kobberplaten | kobberioner tar opp elektronene | kobber legger seg på platen # Begynn ved anoden.
3 # Hvordan regner du ut cellespenningen? # finne de to halvreaksjonene i tabellen | velge den med høyest *E*° som katode | trekke fra *E*° for anoden | sjekke at svaret er positivt # Du må vite hvem som er katode før du trekker fra.`,
  S: R`1 # Elektronene går i ledningen, og ionene går i løsningen # Elektronene går både i ledningen og i løsningen
1 # Anoden er negativ i en galvanisk celle # Anoden er positiv i en galvanisk celle
2 # En positiv cellespenning betyr en spontan reaksjon # En negativ cellespenning betyr en spontan reaksjon
2 # Edle metaller har høy E° # Edle metaller har lav E°
3 # E° endres ikke når vi ganger halvreaksjonen # E° dobles når vi ganger halvreaksjonen med to
3 # Et utladet batteri er ved likevekt # Et utladet batteri er tomt for elektroner
4 # Et større batteri av samme type gir mer ladning, men samme spenning # Et større batteri av samme type gir høyere spenning
4 # E° sier ingenting om hvor fort reaksjonen går # Høy E° betyr at reaksjonen går fort
5 # Når cellespenningen er positiv, er ΔG negativ # Når cellespenningen er positiv, er ΔG også positiv`,
  P: [["galvanisk", "venstre hoyre bro voltmeter elektroner kation anion"]], vP: 2.2, vekt: 5,
  E: [[1, 5, 3.4, celleO], [1, 5, 2.4, polO], [2, 5, 2.4, skjerO], [4, 5, 2.4, energiO], [1, 4, 1.6, simCelleO]],
  RA: R`Oksidasjon skjer ved # anoden # katoden|saltbroen|voltmeteret
Reduksjon skjer ved # katoden # anoden|saltbroen|ledningen
E° for hydrogen # 0 V # 1 V|0,34 V|−0,76 V
0,34 − (−0,76) # 1,10 # 0,42|−1,10|−0,42
0,80 − 0,34 # 0,46 # 1,14|−0,46|0,54
0,80 − (−0,76) # 1,56 # 0,04|−1,56|1,46
0,34 − (−0,45) # 0,79 # −0,11|0,11|−0,79
0 − (−0,76) # 0,76 # −0,76|0|1,52
Edlest av disse # Ag # Zn|Fe|Mg
Lettest oksidert # Mg # Cu|Ag|Fe
Spontan når E° er # positiv # negativ|null|under −1
Den tynnere platen # anoden # katoden|begge|ingen
Går i saltbroen # ioner # elektroner|atomer|protoner
Enheten V er det samme som # J/C # C/s|J/s|A·s`
});

/* ============================== ELEKTROLYSE ============================== */
// metall # ion # ladning # molar masse # hvor det brukes
const GALV = rader(R`kobber # Cu^2+ # 2 # 63.55
sølv # Ag^+ # 1 # 107.9
nikkel # Ni^2+ # 2 # 58.69
sink # Zn^2+ # 2 # 65.38
krom # Cr^3+ # 3 # 52.00
gull # Au^3+ # 3 # 197.0
tinn # Sn^2+ # 2 # 118.7
aluminium # Al^3+ # 3 # 26.98`).map(([navn, ion, z, M]) => ({ navn, ion, z: +z, M: +M }));
const mM = x => tall(x, x < 100 ? 2 : 1), tid = r => { const m = r.av([10, 15, 20, 25, 30, 40, 45, 50, 60, 75, 90, 120]); return [m, `${m} minutter`, m * 60]; };
const masseO = (n, r) => { const g = r.av(GALV), I = r.des(.5, n < 4 ? 6 : 25, 2), [m, ts, s] = tid(r), Q = I * s, ne = Q / FAR, x = ne / g.z * g.M, sted = g.navn === "aluminium" ? `I en smelte med ${kjem(g.ion)}` : `I en løsning med ${kjem(g.ion)}`;
  return reg(`${sted} går det en strøm på ${tall(I, 2)} A i ${ts}. Hvor mye ${g.navn} dannes ved katoden?\n\nM(${kjem(g.ion.replace(/\^.*/, ""))}) = ${mM(g.M)} g/mol og F = 96 500 C/mol.`, x, 3, "g", [[`Q = I \\cdot t = ${gf(I, 3)} \\cdot ${s} = ${gf(Q, 4)}\\text{ C}`, `${m} min er ${s} s`], [`n(\\text{e⁻}) = \\frac{${gf(Q, 4)}}{96\\,500} = ${gf(ne, 4)}\\text{ mol}`], ...(g.z > 1 ? [[`n = \\frac{${gf(ne, 4)}}{${g.z}} = ${gf(ne / g.z, 4)}\\text{ mol}`, `${g.z} elektroner per atom`]] : []), [`m = ${gf(ne / g.z, 4)} \\cdot ${mM(g.M)} = ${gf(x, 3)}\\text{ g}`]], { hint: "Finn ladningen i coulomb, så stoffmengden elektroner, så stoffmengden metall, og til slutt massen.", feil: [[x * g.z, "Du glemte å dele på antall elektroner per ion."], [x / 60, "Tiden må være i sekunder."], [x * g.z * g.z, "Du ganget med antall elektroner. Du skal dele."]], kt: "elm" }); };
const tidO = (n, r) => { const g = r.av(GALV.slice(0, 7)), x = r.des(.3, 5, 2), I = r.des(.8, 8, 1), ne = x / g.M * g.z, s = ne * FAR / I, min = s / 60; if (min > 400 || min < 3) return tidO(n, r);
  return reg(`En gjenstand skal få et belegg på ${tall(x, 2)} g ${g.navn} fra ${kjem(g.ion)}. Strømmen er ${tall(I, 1)} A. Hvor mange minutter tar det?\n\nM(${kjem(g.ion.replace(/\^.*/, ""))}) = ${mM(g.M)} g/mol og F = 96 500 C/mol.`, min, 2, "min", [[`n = \\frac{${gf(x, 3)}}{${mM(g.M)}} = ${gf(x / g.M, 3)}\\text{ mol}`], [`n(\\text{e⁻}) = ${g.z} \\cdot ${gf(x / g.M, 3)} = ${gf(ne, 3)}\\text{ mol}`, `${g.z} elektron${g.z > 1 ? "er" : ""} per ion`], [`t = \\frac{n(\\text{e⁻}) \\cdot F}{I} = \\frac{${gf(ne, 3)} \\cdot 96\\,500}{${tall(I, 1)}} = ${gf(s, 3)}\\text{ s}`], [`= ${gf(min, 2)}\\text{ min}`]], { hint: "Regn motsatt vei: masse, stoffmengde metall, stoffmengde elektroner, ladning, tid.", feil: [[s, "Det er svaret i sekunder. Del på 60."], [min / g.z, "Hvert ion trenger flere elektroner. Gang med ladningen."]], kt: "elt" }); };
const gassO = (n, r) => { const [f, navn, z, hv] = r.av([["H2", "hydrogengass", 2, "katoden"], ["O2", "oksygengass", 4, "anoden"], ["Cl2", "klorgass", 2, "anoden"]]), I = r.des(1, 12, 1), [m, ts, s] = tid(r), ne = I * s / FAR, V = ne / z * 24.5;
  return reg(`En elektrolyse går i ${ts} med ${tall(I, 1)} A. Hvor mye ${navn} dannes ved ${hv}?\n\nMolart volum er 24,5 L/mol, og F = 96 500 C/mol.`, V, 2, "L", [[`n(\\text{e⁻}) = \\frac{${tall(I, 1)} \\cdot ${s}}{96\\,500} = ${gf(ne, 3)}\\text{ mol}`], [`n(${ktx(f)}) = \\frac{${gf(ne, 3)}}{${z}} = ${gf(ne / z, 3)}\\text{ mol}`, `${z} elektroner per molekyl`], [`V = ${gf(ne / z, 3)} \\cdot 24,5 = ${gf(V, 2)}\\text{ L}`]], { hint: `Hvor mange elektroner trengs for å lage ett molekyl ${kjem(f)}?`, feil: [[V * z, "Du glemte å dele på antall elektroner per molekyl."], [V * z / (z === 4 ? 2 : 1), "Tell elektronene per molekyl, ikke per atom."]], kt: "elg" }); };
const stromO = (n, r) => { const g = r.av(GALV.slice(0, 5)), x = r.des(.5, 12, 2), h = r.av([.5, 1, 1.5, 2, 3]), I = x / g.M * g.z * FAR / (h * 3600); return reg(`En fabrikk vil ha ${tall(x, 2)} kg ${g.navn} på ${h === 1 ? "én time" : tall(h, 1).replace(",0", "") + " timer"} fra ${kjem(g.ion)}. Hvor stor må strømmen være?\n\nM(${kjem(g.ion.replace(/\^.*/, ""))}) = ${mM(g.M)} g/mol og F = 96 500 C/mol.`, I * 1000, 2, "A", [[`n = \\frac{${gf(x * 1000, 3)}}{${mM(g.M)}} = ${gf(x * 1000 / g.M, 3)}\\text{ mol}`], [`Q = ${g.z} \\cdot ${gf(x * 1000 / g.M, 3)} \\cdot 96\\,500 = ${gf(x * 1000 / g.M * g.z * FAR, 3)}\\text{ C}`], [`I = \\frac{Q}{t} = \\frac{${gf(x * 1000 / g.M * g.z * FAR, 3)}}{${h * 3600}} = ${gf(I * 1000, 2)}\\text{ A}`]], { hint: "Finn ladningen som trengs, og del på tiden i sekunder.", feil: [[I * 1000 / g.z, "Hvert ion trenger flere elektroner."]], kt: "eli" }); };
// stoffet # det som dannes ved katoden # det som dannes ved anoden # hvorfor
const ELPROD = rader(R`smeltet ~NaCl~ # Na # Cl2 # I en smelte er det bare natrium- og kloridioner til stede.
en sterk løsning av ~NaCl~ # H2 # Cl2 # Vann reduseres mye lettere enn ~Na^+~. Ved anoden vinner klorid når løsningen er sterk.
en løsning av ~CuCl2~ # Cu # Cl2 # ~Cu^2+~ reduseres lettere enn vann.
en løsning av ~Na2SO4~ # H2 # O2 # Verken ~Na^+~ eller ~SO4^2-~ reagerer. Da er det vannet som spaltes.
en løsning av ~CuSO4~ # Cu # O2 # ~Cu^2+~ reduseres lettere enn vann, men ~SO4^2-~ kan ikke oksideres, så vannet må til.
en løsning av ~AgNO3~ # Ag # O2 # Sølvioner reduseres lett. Nitrat kan ikke oksideres videre.
en løsning av KI # H2 # I2 # Vann reduseres lettere enn ~K^+~, og jodid oksideres lettere enn vann.
fortynnet svovelsyre # H2 # O2 # ~H^+~ reduseres ved katoden, og vann oksideres ved anoden.
smeltet ~MgCl2~ # Mg # Cl2 # I smelten finnes det bare ~Mg^2+~ og ~Cl^-~.
en løsning av KBr # H2 # Br2 # Vann reduseres lettere enn ~K^+~, og bromid oksideres lettere enn vann.`);
const prodO = (n, r) => { const [st, k, a, h] = r.av(ELPROD), kat = r.sjanse(.5), sv = kat ? k : a, f = [kat ? a : k, ...r.bland(["H2", "O2", "Cl2", "Cu", "Na", "K", "SO2", "NH3"]).filter(x => x !== k && x !== a)].slice(0, 3); return { type: "valg", sp: `Strøm sendes gjennom ${st}, med elektroder som ikke reagerer. Hva dannes ved **${kat ? "katoden (−)" : "anoden (+)"}**?`, svar: kjem(sv), feil: f.map(kjem), hint: kat ? "Ved katoden vinner det som er lettest å redusere: metallionet eller vannet." : "Ved anoden vinner det som er lettest å oksidere: anionet eller vannet.", losning: `${h} Ved katoden dannes ${kjem(k)}, og ved anoden dannes ${kjem(a)}.` }; };
const kwhO = (n, r) => { const [navn, f, z, M, U] = r.av([["aluminium", "Al^3+", 3, 26.98, r.av([4.2, 4.4, 4.6])], ["sink", "Zn^2+", 2, 65.38, r.av([3.3, 3.5])], ["kobber", "Cu^2+", 2, 63.55, r.av([.25, .3, .35])], ["nikkel", "Ni^2+", 2, 58.69, r.av([3.4, 3.6])]]), n0 = 1000 / M, Q = n0 * z * FAR, E = Q * U / 3.6e6;
  return reg(`Hvor mye elektrisk energi trengs for å lage 1,00 kg ${navn} fra ${kjem(f)} når spenningen er ${tall(U)} V?\n\nM = ${mM(M)} g/mol, F = 96 500 C/mol og 1 kWh = 3,6 · 10⁶ J.`, E, 2, "kWh", [[`n(\\text{e⁻}) = ${z} \\cdot \\frac{1000}{${mM(M)}} = ${gf(n0 * z, 3)}\\text{ mol}`], [`Q = ${gf(n0 * z, 3)} \\cdot 96\\,500 = ${gf(Q, 3)}\\text{ C}`], [`E = U \\cdot Q = ${tall(U)} \\cdot ${gf(Q, 3)} = ${gf(Q * U, 3)}\\text{ J}`], [`= ${gf(E, 2)}\\text{ kWh}`, "del på 3,6 · 10⁶"]], { hint: "Energi er spenning ganger ladning. Finn ladningen først.", feil: [[E / z, "Hvert ion trenger flere elektroner."]], kt: "elk" }); };
lag({
  id: "kj2-elektrolyse", navn: "Elektrolyse", ikon: "⚡", om: "Bruke strøm til å drive reaksjoner som ikke går av seg selv, og regne på hvor mye det blir.",
  forklar: () => [
    { t: "Natrium og klor blir salt helt av seg selv. Men hvordan får vi dem **tilbake** fra saltet? Da må vi tvinge elektronene feil vei, og det gjør vi med strøm. Det er **elektrolyse**: en redoksreaksjon som drives av en strømkilde.", f: F.flyt([`Salt: ${kjem("NaCl")}`, "Elektrolyse: strøm inn", `Natrium og klor: Na og ${kjem("Cl2")}`, "Reaksjon av seg selv: energi ut"], { ring: true, farger: ["bla", "rod", "gronn", "oransje"] }) },
    { t: "Trykk på delene. Strømkilden skyver elektroner inn på katoden. Der blir kobberioner til kobber. Ved anoden drar den elektroner ut av kloridionene.", f: F.bilde("elektrolyse", { utforsk: true }) },
    { t: "**Oksidasjon ved anoden og reduksjon ved katoden gjelder fortsatt.** Det som skifter, er fortegnet på polene. I en elektrolyse er katoden negativ, fordi den er koblet til minuspolen på strømkilden.", f: F.tabell([["", "Galvanisk celle", "Elektrolyse"], ["Reaksjonen", "spontan", "ikke spontan"], ["Energi", "gir strøm", "bruker strøm"], ["Anode", "negativ", "positiv"], ["Katode", "positiv", "negativ"], ["ΔG", "negativ", "positiv"]]) },
    { t: `I en løsning konkurrerer ionene med **vannet**. Uedle metaller som natrium, magnesium og aluminium får vi ikke ut av en vannløsning, for vannet reduseres lettere, og det kommer ${kjem("H2")} i stedet. De må lages fra **smelter**.`, f: F.bilde("vannelektrolyse", { navn: ["hydrogen", "oksygen", "katode", "anode"] }) },
    { t: "Hvor mye blir det? Strøm er ladning per sekund, så ladningen er strøm ganger tid. Ett mol elektroner har ladningen 96 500 C. Da kan vi telle elektroner med en strømmåler og en klokke.", f: steg([["Q = I \\cdot t", "ladning i coulomb, tid i sekunder"], ["n(\\text{e⁻}) = \\frac{Q}{F}", "F = 96 500 C/mol"], ["n(\\text{metall}) = \\frac{n(\\text{e⁻})}{z}", "z elektroner per ion"]]) },
    { t: "Eksempel: 2,00 A går i 30 minutter gjennom en løsning med kobber(II)ioner. Hvor mye kobber blir det?", f: steg([["Q = 2,00 \\cdot 1800 = 3600\\text{ C}", "30 min er 1800 s"], ["n(\\text{e⁻}) = \\frac{3600}{96\\,500} = 0,0373\\text{ mol}"], ["n(\\text{Cu}) = \\frac{0,0373}{2} = 0,0187\\text{ mol}", "to elektroner per kobberion"], ["m = 0,0187 \\cdot 63,55 = 1,19\\text{ g}"]]) },
    { t: "Elektrolyse er stor industri i Norge, fordi vi har mye vannkraft. Aluminium lages fra smeltet elektrolytt med aluminiumoksid, og sink og nikkel fra vannløsninger. Hydrogen kan lages av vann og strøm. Alle bruker mye energi, så strømmens pris og opphav betyr mye.", f: F.bilde("aluminium", { navn: ["anode", "katode", "elektrolytt", "al"] }) },
    { t: "Husk rekken: **ladning → elektroner → stoff → masse**. Tiden må være i sekunder, og du må dele på hvor mange elektroner hvert ion trenger." }
  ],
  B: R`elektrolyse # redoksreaksjon som drives av en strømkilde
elektrolytt # løsning eller smelte med ioner som leder strøm
elektrisk ladning # strøm ganget med tid, målt i coulomb
smelteelektrolyse # elektrolyse av et smeltet salt eller oksid, uten vann
elektroplettering # å legge et tynt metallbelegg på en gjenstand ved hjelp av strøm
raffinering # å rense et metall, for eksempel ved elektrolyse
anodeslam # edle metaller som faller til bunns når kobber raffineres
inert elektrode # elektrode som leder strøm uten å delta i reaksjonen`,
  Q: R`1 # Hva er elektrolyse? # en redoksreaksjon som drives av strøm # en reaksjon som lager strøm av seg selv ^^ Det er en galvanisk celle. | oppvarming av et stoff med strøm | en måling av hvor godt en løsning leder # Vi tilfører elektrisk energi for å få til en reaksjon som ikke er spontan. # Hvem gir energien?
1 # Hvilket fortegn har katoden i en elektrolyse? # minus # pluss | den har ingen ladning | det veksler hele tiden # Katoden er koblet til minuspolen på strømkilden. Elektronene skyves inn, og det skjer en reduksjon. # Den må gi bort elektroner til kationene. # b:elektrolyse
1 # Hvor mange coulomb er 2 A i 10 s? # 20 # 5 | 12 | 0,2 # Q = I · t = 2 · 10 = 20 C. # Ladning er strøm ganger tid.
1 # Hva samles ved katoden når en løsning av ~CuCl2~ elektrolyseres? # kobber # klorgass | oksygen | hydrogenklorid # ~Cu^2+~ er et kation og trekkes mot den negative katoden, der det blir redusert. # Hvilket ion er positivt?
2 # Hvor mange mol elektroner trengs for å lage ett mol aluminium fra ~Al^3+~? # 3 # 1 | 2 | 6 # Hvert ion må ta opp tre elektroner. # Se på ladningen til ionet.
2 # Hvorfor blir det dobbelt så mye hydrogen som oksygen når vann spaltes? # ~H2~ trenger to elektroner, ~O2~ trenger fire # Oksygenet løser seg bort i vannet | Hydrogen er lettere og tar mer plass per mol | Katoden er dobbelt så stor som anoden # De samme elektronene går gjennom begge elektrodene. Fire elektroner gir to ~H2~ eller ett ~O2~. # Se på formelen for vann. # b:vannelektrolyse
2 # Hvorfor tilsettes et salt når vann skal elektrolyseres? # Rent vann har nesten ingen ioner som leder strøm # Saltet gjør at vannet koker ved lavere temperatur | Saltet blir til hydrogen og oksygen | Saltet hindrer at det dannes gass # Natriumsulfat gir ioner som kan flytte ladning, men de blir ikke brukt opp. # Hva må til for å lede strøm i en væske?
2 # En skje skal få et sølvbelegg. Hvor skal den kobles? # til minuspolen, som katode # til plusspolen, som anode | til begge polene etter tur | til ingen av polene # ~Ag^+~ må reduseres på skjeen. Reduksjon skjer ved katoden, som er negativ i elektrolyse. # Hvor blir metallioner til metall?
3 # Hvorfor får vi ikke natrium når en løsning av koksalt elektrolyseres? # Vann reduseres lettere enn natriumioner # Natrium er en gass og forsvinner ut i lufta | Natriumionene går til anoden | Natriumionene er allerede redusert # Det dannes hydrogengass og ~OH^-~ ved katoden i stedet. Natrium lages fra smeltet salt. # Hvem andre er til stede i løsningen?
3 # Kobber raffineres med en anode av urent kobber. Hva skjer med sølv og gull i anoden? # De faller til bunns som slam # De løses og legger seg på katoden | De blir til gass ved anoden | De oksideres før kobberet # Sølv og gull er edlere enn kobber og blir ikke oksidert ved den spenningen som brukes. De ligger igjen, og er verdifulle. # Er de lettere eller vanskeligere å oksidere enn kobber?
3 # Kobberplater brukes både som anode og katode i ~CuSO4~. Hva skjer med konsentrasjonen av ~Cu^2+~? # Den er omtrent uendret # Den synker jevnt til null | Den øker hele tiden | Den dobles ved katoden # Like mange kobberatomer løses ved anoden som det felles ved katoden. Slik blir belegget jevnt. # Hva skjer ved de to platene samtidig?
3 # Strømmen dobles og tiden halveres. Hva skjer med massen av metall? # Den blir den samme # Den dobles | Den halveres | Den firedobles # Q = I · t er uendret, og da er det like mange elektroner. # Regn ut I · t før og etter.
4 # Like mye ladning sendes gjennom ~Ag^+~ og ~Al^3+~. Hvordan blir stoffmengdene? # tre ganger så mye Ag som Al # tre ganger så mye Al som Ag | like mye av begge | ni ganger så mye Ag som Al # Ett mol elektroner gir ett mol sølv, men bare en tredel mol aluminium. # Hvor mange elektroner trenger hvert ion?
4 # Ved klorproduksjon skiller en membran anoden fra katoden. Hva hindrer den? # at ~Cl2~ reagerer med ~OH^-~ # at natriumioner når katoden | at vannet fryser | at strømmen går gjennom løsningen # Klor og hydroksidioner ville reagert med hverandre og ødelagt begge produktene. Membranen slipper bare ~Na^+~ gjennom. # Hva dannes ved de to elektrodene?
4 # Hvorfor er anodene i aluminiumsovnen et klimaproblem? # Karbonet i dem blir til ~CO2~ # De lekker aluminium ut i lufta | De lages av smeltet is | De bruker opp alt oksygenet i hallen # Oksygenet fra oksidet reagerer med karbonanoden. Det forskes på anoder som ikke brukes opp, og som gir ~O2~ i stedet. # Hva er anodene laget av? # b:aluminium
4 # Utbyttet av kobber i et forsøk er bare 92 % av det beregnede. Hva er en rimelig forklaring? # Noe av strømmen gikk til å lage hydrogen # Noen elektroner forsvant i ledningen | Kobber har lavere molar masse i løsning | Faradays konstant endrer seg med tiden # Sidereaksjoner stjeler elektroner. Det kan også falle av litt kobber når platen skylles. # Kan elektronene ha gjort noe annet ved katoden?
5 # Hvilke målinger trengs for å finne ladningen til et ukjent metallion ~X^n+~ med kjent molar masse? # strøm, tid og masseøkning # spenning, volum og temperatur | bare masseøkningen | strøm, farge og pH # Strøm og tid gir stoffmengden elektroner. Masse og molar masse gir stoffmengden metall. Forholdet er n. # Hva må du dele på hva?
5 # Hydrogen fra elektrolyse brukes til å lage strøm igjen i en brenselcelle. Hvorfor får vi ikke all energien tilbake? # Noe blir til varme i begge prosessene # Brenselcellen bruker færre elektroner per hydrogen | Vannet blir borte underveis | Hydrogen har mindre masse enn vann # Elektrolysen krever høyere spenning enn den teoretiske, og brenselcellen gir lavere. Forskjellen blir varme. # Er noen prosess helt uten tap?
5 # 0,010 mol elektroner gir 0,66 g av et metall med molar masse 197 g/mol. Hva er ladningen til ionet? # 3+ # 1+ | 2+ | 4+ # n = 0,66 : 197 = 0,0034 mol. 0,010 : 0,0034 er omtrent 3. # Finn stoffmengden metall først.`,
  T: [{ sp: "Gjelder det galvanisk celle eller elektrolyse?", kurver: ["Galvanisk celle", "Elektrolyse"], hva: ["noe som gjelder galvaniske celler", "noe som gjelder elektrolyse"], til: 4, hint: "Gir den strøm, eller bruker den strøm?", ting: R`0 # Reaksjonen er spontan # Den går av seg selv # 1
0 # Anoden er negativ # Elektronene kommer derfra # 1
0 # Kjemisk energi blir til elektrisk energi # Slik virker et batteri i bruk # 1
0 # Et batteri i en lommelykt # Det gir strøm # 1
0 # ΔG er negativ # Reaksjonen kan gjøre arbeid # 2
0 # En brenselcelle i en buss # Den lager strøm av hydrogen # 2
1 # Reaksjonen drives av en strømkilde # Den går ikke av seg selv # 1
1 # Anoden er positiv # Den er koblet til plusspolen # 1
1 # Elektrisk energi blir til kjemisk energi # Slik lades et batteri # 1
1 # Produksjon av aluminium # Det krever mye strøm # 1
1 # Et batteri som lades # Da går reaksjonen baklengs # 2
1 # ΔG er positiv for reaksjonen # Vi må tilføre arbeid # 2
1 # Forgylling av et smykke # Gullioner tvinges ut på overflaten # 1` }],
  K: R`2 # Hvordan regner du ut massen av metall fra strøm og tid? # gjøre om tiden til sekunder | regne ut ladningen | regne ut stoffmengden elektroner | dele på ladningen til ionet | gange med molar masse # Strøm og tid gir ladning først.
4 # Følg kobberet når det raffineres. # kobberatomer i den urene anoden avgir elektroner | kobberioner går ut i løsningen | ionene vandrer mot katoden | rent kobber legger seg på katoden # Kobberet må bli til ioner før det kan vandre.`,
  S: R`1 # Reduksjon skjer ved katoden også i elektrolyse # Oksidasjon skjer ved katoden i elektrolyse
1 # Ladning er strøm ganger tid # Ladning er strøm delt på tid
2 # Ett mol elektroner har ladningen 96 500 C # Ett mol elektroner har ladningen 6,02 C
2 # Aluminium lages fra en smelte # Aluminium lages fra en løsning i vann
3 # Dobbelt så lang tid gir dobbelt så mye stoff # Dobbelt så lang tid gir fire ganger så mye stoff
3 # Vann kan bli redusert i stedet for metallionet # Vann kan aldri reagere under en elektrolyse
4 # Like mye ladning gir mindre stoffmengde av ioner med høy ladning # Like mye ladning gir like mye stoff uansett ion
5 # Elektrolyse kan lagre energi fra vind og sol som hydrogen # Elektrolyse kan lage mer energi enn den bruker`,
  P: [["elektrolyse", "kilde elektroner katode anode kobber klorgass pluss minus"], ["vannelektrolyse", "hydrogen oksygen vann katode anode kilde"], ["aluminium", "anode oksid elektrolytt al katode"]], vP: 2, vekt: 5,
  E: [[2, 5, 3.6, masseO], [3, 5, 2, tidO], [2, 5, 2, gassO], [4, 5, 1.6, stromO], [1, 5, 2.4, prodO], [5, 5, 2, kwhO]]
});

/* ============================== BATTERIER, BRENSELCELLER OG KORROSJON ============================== */
const mahO = (n, r) => { const C = r.av([600, 850, 1200, 1500, 2000, 2400, 2800, 3000, 3500, 4000, 4500, 5000]), Q = C * 3.6, ne = Q / FAR; return n < 4 && r.sjanse(.5) ? reg(`Et batteri har kapasiteten ${tall(C)} mAh. Hvor stor ladning er det i coulomb?`, Q, 3, "C", [[`${tall(C)}\\text{ mAh} = ${tall(C / 1000)}\\text{ Ah}`], [`Q = ${tall(C / 1000)}\\text{ A} \\cdot 3600\\text{ s} = ${gf(Q, 3)}\\text{ C}`, "én time er 3600 s"]], { hint: "1 Ah er 1 A i 3600 s.", feil: [[C, "Det er tallet i mAh. Gjør om til ampere og sekunder."]], kt: "mah" }) : reg(`Et batteri har kapasiteten ${tall(C)} mAh. Hvor mange mol elektroner kan det levere?\n\nF = 96 500 C/mol.`, ne, 2, "mol", [[`Q = ${tall(C / 1000)} \\cdot 3600 = ${gf(Q, 3)}\\text{ C}`], [`n(\\text{e⁻}) = \\frac{${gf(Q, 3)}}{96\\,500} = ${gf(ne, 2)}\\text{ mol}`]], { hint: "Gjør om til coulomb først, og del på Faradays konstant.", feil: [[C / FAR, "Gjør om mAh til coulomb først."]], kt: "mahn" }); };
const whO = (n, r) => { const [navn, U] = r.av([["mobilbatteri", 3.7], ["litiumionbatteri", 3.6], ["alkalisk batteri", 1.5], ["bilbatteri av bly", 12]]), Ah = navn.startsWith("bil") ? r.hel(40, 90) : r.des(1.2, 5, 1); return reg(`Et ${navn} har spenningen ${tall(U)} V og kapasiteten ${tall(Ah)} Ah. Hvor mye energi kan det gi?`, U * Ah, 2, "Wh", [["E = U \\cdot Q"], [`= ${tall(U)}\\text{ V} \\cdot ${tall(Ah)}\\text{ Ah} = ${gf(U * Ah, 2)}\\text{ Wh}`]], { hint: "Volt ganger ampere er watt. Volt ganger amperetimer er wattimer.", feil: [[Ah / U, "Du delte. Energien er spenning ganger ladning."]], kt: "wh" }); };
const stoffbatO = (n, r) => { const [navn, f, z, M] = r.av([["sink", "Zn", 2, 65.38], ["litium", "Li", 1, 6.94], ["bly", "Pb", 2, 207.2], ["magnesium", "Mg", 2, 24.31]]), Ah = r.des(1, 6, 1), x = Ah * 3600 / FAR / z * M; return reg(`Hvor mange gram ${navn} må oksideres i et batteri for å gi ${tall(Ah)} Ah?\n\nM(${f}) = ${tall(M)} g/mol, F = 96 500 C/mol og ${z} elektron${z > 1 ? "er" : ""} per atom.`, x, 2, "g", [[`Q = ${tall(Ah)} \\cdot 3600 = ${gf(Ah * 3600, 3)}\\text{ C}`], [`n(\\text{e⁻}) = \\frac{${gf(Ah * 3600, 3)}}{96\\,500} = ${gf(Ah * 3600 / FAR, 3)}\\text{ mol}`], [`m = ${z > 1 ? `\\frac{${gf(Ah * 3600 / FAR, 3)}}{${z}}` : gf(Ah * 3600 / FAR, 3)} \\cdot ${tall(M)} = ${gf(x, 2)}\\text{ g}`]], { hint: "Amperetimer til coulomb, så mol elektroner, så mol metall.", feil: [[x * z, "Hvert atom gir flere elektroner, så det trengs færre atomer."]], kt: "bat" }); };
const offerO = (n, r) => { const [navn, f, z, M] = r.av([["sink", "Zn", 2, 65.38], ["magnesium", "Mg", 2, 24.31], ["aluminium", "Al", 3, 26.98]]), m = r.av([2, 3, 4, 5, 8, 10]), I = r.des(.05, .4, 2), s = m * 1000 / M * z * FAR / I, aar = s / 31536000; if (aar < .4 || aar > 30) return offerO(n, r); return reg(`En offeranode av ${navn} veier ${m} kg og gir ${tall(I, 2)} A til skroget. Hvor mange år varer den hvis alt metallet brukes?\n\nM(${f}) = ${tall(M)} g/mol, F = 96 500 C/mol og ett år er 3,15 · 10⁷ s.`, aar, 2, "år", [[`n(\\text{e⁻}) = ${z} \\cdot \\frac{${m * 1000}}{${tall(M)}} = ${gf(m * 1000 / M * z, 3)}\\text{ mol}`], [`t = \\frac{${gf(m * 1000 / M * z, 3)} \\cdot 96\\,500}{${tall(I, 2)}} = ${gf(s, 3)}\\text{ s}`], [`= ${gf(aar, 2)}\\text{ år}`]], { hint: "Finn hvor mye ladning metallet kan gi. Tiden er ladning delt på strøm.", feil: [[aar / z, `Hvert atom gir ${z} elektroner.`]], kt: "offer" }); };
const korrO = (n, r) => { const [a, k] = parH(r, HC.filter(x => x.navn !== "aluminium" && x.navn !== "krom"), .25), a2 = r.sjanse(.6) ? "ruster eller løses opp" : "beskyttes mot korrosjon", sv = a2[0] === "r" ? a : k; return { type: "valg", sp: `${stor(r.sjanse(.5) ? a.navn + " og " + k.navn : k.navn + " og " + a.navn)} er skrudd sammen og står i sjøvann. Hvilket metall ${a2}?`, valg: r.bland([stor(a.navn), stor(k.navn)]), svar: stor(sv.navn), fig: n < 4 ? etab(r.bland([a, k])) : undefined, hint: "To metaller i kontakt i saltvann blir en galvanisk celle. Hvem er anode?", losning: { t: `${stor(a.navn)} har lavest E° og blir anode: det oksideres. ${stor(k.navn)} blir katode og holder seg helt så lenge det er ${a.navn} igjen.`, f: F.spenningsrekka({ merk: [a.red, k.red], tall: true }) } }; };
lag({
  id: "kj2-batterier", navn: "Batterier og korrosjon", ikon: "🔌", om: "Litiumbatterier, brenselceller og hvorfor metaller ruster.",
  forklar: () => [
    { t: "Mobilen din, bilen i garasjen og et høreapparat går alle på det samme: to stoffer som vil bytte elektroner, men som må sende dem gjennom en ledning. Et batteri er en galvanisk celle som er bygget for å være praktisk.", f: F.bilde("litiumbatteri", { navn: ["anode", "katode", "separator", "elektroner"] }) },
    { t: "I et **litiumionbatteri** ligger litium mellom lagene i grafitten når batteriet er fullt. Dra i glideren, og bytt mellom bruk og lading. Litiumionene flytter seg gjennom elektrolytten, mens elektronene må gå rundt i ledningen.", f: F.sim("litiumlading") },
    { t: `Et **blybatteri** i en bil har en annen type reaksjon. Både anoden (Pb) og katoden (${kjem("PbO2")}) blir til blysulfat, og svovelsyren brukes opp. Når vi lader, går reaksjonen baklengs. Seks celler på omtrent 2 V gir 12 V.`, f: steg([[`${ktx("Pb + SO4^2-")} → ${ktx("PbSO4")} + 2\\,\\text{e⁻}`, "anoden"], [`${ktx("PbO2 + SO4^2- + 4 H^+")} + 2\\,\\text{e⁻}`, "katoden"], [`→ ${ktx("PbSO4 + 2 H2O")}`]]) },
    { t: "En **brenselcelle** blir aldri tom, for den får nytt drivstoff hele tiden. Trykk på delene, og finn ut hvorfor protonene og elektronene går hver sin vei.", f: F.bilde("brenselcelle", { utforsk: true }) },
    { t: "Et batteri kan også oppstå uten at vi vil det. Under en vanndråpe på jern blir midten **anode** og kanten **katode**, fordi det er mer oksygen ved kanten. Elektronene går gjennom metallet, og jernet løses opp. Det er **korrosjon**.", f: F.bilde("korrosjon", { navn: ["anode", "katode", "elektroner", "rust"] }) },
    { t: "Vi kan stoppe korrosjon på tre måter: **stenge ute** vann og oksygen, **ofre** et mer uedelt metall, eller bruke et metall som lager sin egen **tette hinne**. Aluminium og rustfritt stål gjør det siste. Rust er derimot porøs, så jernet under fortsetter å ruste.", f: F.bilde("korrosjonsvern", { navn: true }) },
    { t: "Kapasiteten står på batteriet i mAh. Energien er spenning ganger ladning. Et batteri på 3,7 V og 4,0 Ah har 14,8 Wh, omtrent nok til å koke halvannen desiliter vann.", f: steg([["1\\text{ Ah} = 3600\\text{ C}"], ["E = U \\cdot Q = 3,7 \\cdot 4,0 = 14,8\\text{ Wh}"]]) },
    { t: "Husk: anoden oksideres når batteriet er i bruk. Korrosjon er en galvanisk celle vi ikke ønsker oss, og det **uedleste** metallet går i stykker først." }
  ],
  B: R`primærbatteri # batteri som ikke kan lades opp igjen
sekundærbatteri # batteri som kan lades, fordi reaksjonen kan snus
brenselcelle # galvanisk celle som får tilført drivstoff hele tiden
kapasitet # hvor mye ladning et batteri kan gi, målt i Ah eller mAh
energitetthet # hvor mye energi batteriet har per kilogram
separator # membran som holder elektrodene fra hverandre, men slipper ioner gjennom
korrosjon # at et metall oksideres av stoffer i omgivelsene
offeranode # klump av uedelt metall som løses opp i stedet for konstruksjonen
galvanisering # å dekke jern eller stål med et lag sink
passivering # at metallet får en tett oksidhinne som beskytter det videre`,
  Q: R`1 # Hva skiller en brenselcelle fra et vanlig batteri? # Den får tilført drivstoff mens den er i bruk # Den kan bare brukes én gang | Den lager strøm uten en kjemisk reaksjon | Den trenger ingen elektroder # Hydrogen og oksygen strømmer inn, og vann strømmer ut. Reaksjonen er den samme redoksreaksjonen hele tiden. # Hva må fylles på? # b:brenselcelle
1 # Hva trengs for at jern skal ruste? # vann og oksygen # bare vann | bare oksygen | salt og varme # Salt gjør at det går fortere, men er ikke nødvendig. Spikere holder seg blanke i kokt vann uten luft. # To stoffer må være til stede.
1 # Hvilket ion flytter seg i batteriet på en mobiltelefon? # ~Li^+~ # ~Pb^2+~ | ~Zn^2+~ | ~H^+~ # Litiumioner vandrer mellom grafitten og metalloksidet. # Navnet på batteritypen forteller det.
1 # Hva er avfallet fra en hydrogenbrenselcelle? # vann # karbondioksid | natriumhydroksid | hydrogenperoksid # Totalreaksjonen er ~2 H2 + O2 -> 2 H2O~. # Hva blir hydrogen og oksygen til?
2 # Hvorfor beskytter sink jernet selv om det er en ripe i belegget? # Sink oksideres lettere enn jern # Sink er edlere enn jern | Sink stenger ute alt vannet | Sink lager en legering med rusten # Sink har lavest *E*° og blir anode. Jernet blir katode og holder seg helt. # Hvem gir lettest fra seg elektroner? # b:korrosjonsvern
2 # Hvorfor ruster ikke aluminium bort, enda det er mer uedelt enn jern? # Det får en tett hinne av oksid # Det reagerer ikke med oksygen | Det leder strøm for dårlig til å ruste | Det er dekket med sink fra fabrikken # Hinnen av ~Al2O3~ er tynn, men tett. Rust er porøs og slipper vann og luft videre inn. # Hva legger seg på overflaten?
2 # Hva er det som begrenser et batteri til å bli brukt bare én gang? # Reaksjonen lar seg ikke snu på en trygg måte # Elektronene er brukt opp for alltid | Spenningen er for lav til å måles | Metallet har fordampet ut av batteriet # I et oppladbart batteri går stoffene tilbake til utgangspunktet når vi lader. I et engangsbatteri endrer elektrodene seg slik at det ikke går. # Hva skjer kjemisk når vi lader?
2 # Hvor er det størst fare for rust på en stålpæl i sjøen? # i sonen der bølgene skvalper # dypt nede i vannet | høyt oppe i tørr luft | nede i sanden på bunnen # I skvalpesonen er det rikelig med både vann, salt og oksygen. # Hvor møtes luft og saltvann?
3 # Hvorfor er elektrolytten i et litiumbatteri ikke løst i vann? # Litium ville redusert vannet # Vann leder strømmen altfor godt | Vann ville fryst når batteriet lades | Litiumioner kan ikke løses i vann # Potensialet er så lavt at vann blir til hydrogengass. Derfor brukes organiske løsemidler, som til gjengjeld kan brenne. # Hva skjer når litiummetall møter vann?
3 # Hva er grunnen til at et bilbatteri er dårligere i sterk kulde? # Reaksjonene og ionene går langsommere # Svovelsyren blir sterkere når den er kald | Elektronene fryser fast i ledningen | Blyet krymper så mye at kontakten brytes # Lav temperatur gir lavere reaksjonsfart og tregere elektrolytt. Batteriet gir mindre strøm, selv om energien er der. # Hvordan påvirker temperatur reaksjonsfarten?
3 # Hvorfor er en skrue av kobber et dårlig valg i en plate av jern ute? # Jernet blir anode og ruster fortere # Kobberet blir anode og løses opp | Kobberet lager en tett hinne på jernet | De to metallene smelter sammen # Kontakt mellom et edelt og et uedelt metall i fuktighet gir en galvanisk celle. Jern har lavest *E*°. # Hvem er edlest av de to?
3 # Hvor er oksygenet reaktant i korrosjon av jern? # ved katoden, der det reduseres til ~OH^-~ # ved anoden, der det oksiderer jernet direkte | midt under dråpen, der det blir til ~H2~ | inne i metallet, der det lager ~Fe^2+~ # ~O2 + 2 H2O~ + 4 e⁻ → ~4 OH^-~ skjer der det er mest oksygen, ved kanten av dråpen. # Hva tar imot elektronene? # b:korrosjon
4 # En buss kan gå på batteri eller hydrogen. Hvilket argument er faglig riktig for hydrogen? # Hydrogen har mer energi per kilogram, så tanken blir lett # Hydrogen gir tilbake mer energi enn det tok å lage det | Hydrogen finnes fritt i naturen og er gratis | Hydrogenbrenselceller trenger ingen katalysator # Hydrogen må lages, og på veien fra strøm til hydrogen og tilbake går mye energi tapt som varme. Batterier er mer effektive, men tyngre. # Tenk på både vekt og tap.
4 # Et skip får en strømkilde som skyver elektroner inn i skroget. Hvorfor virker det mot rust? # Skroget blir katode og kan ikke oksideres # Skroget blir anode og danner en tett hinne | Strømmen varmer opp vannet rundt skroget | Elektronene fjerner saltet fra sjøvannet # Når jernet får nok elektroner utenfra, trenger det ikke å avgi sine egne. Det kalles katodisk beskyttelse. # Hva er det motsatte av å miste elektroner?
4 # Hvorfor gjenvinnes litiumbatterier, selv om de er brukt opp? # Metaller som kobolt, nikkel og litium kan brukes om igjen # Elektronene i dem kan tømmes over i nye batterier | De inneholder rent hydrogen under trykk | De løser seg opp i jorden til næringssalter # Utvinning av metallene krever energi og påvirker natur og mennesker. Batterier som ligger i søpla, kan dessuten ta fyr. # Hva er verdifullt i et tomt batteri?
4 # Hvorfor blir det gradvis mindre kapasitet i et mobilbatteri? # Sidereaksjoner binder litium for hver lading # Elektronene slites ut etter mange runder | Spenningen fra laderen blir lavere for hvert år | Batteriet får mer litium enn det har plass til # Det bygges opp en hinne på grafitten som bruker opp litium og elektrolytt. Høy temperatur og full lading over lang tid gjør det verre. # Er alle ionene fortsatt tilgjengelige?
5 # To jernspiker ligger i saltvann. Den ene har kobbertråd rundt, den andre sinktråd. Hva ventes etter en uke? # Spikeren med kobber har rustet mest # Spikeren med sink har rustet mest | Begge har rustet like mye | Ingen av dem har rustet # Med kobber er jernet det uedleste metallet og blir anode. Med sink er det sinken som ofres. # Hvem er anode i hvert av parene?
5 # Et nytt batteri bruker natrium i stedet for litium. Hva er den viktigste grunnen til å godta lavere energitetthet? # Natrium er billig og finnes overalt # Natrium har lavere atommasse enn litium | Natrium gir høyere spenning enn litium | Natrium reagerer ikke med vann # Til lagring av strøm i en bygning betyr vekten lite. I et fly eller en telefon betyr den mye. # Når spiller vekten liten rolle?
5 # En rapport viser at spikeren i kokt vann under et lag olje er blank etter en måned. Hva er den beste konklusjonen? # Uten løst oksygen ruster ikke jernet # Uten vann ruster ikke jernet | Olje reagerer med rusten og fjerner den | Kokt vann er ikke lenger en elektrolytt # Koking driver ut oksygenet, og oljen hindrer nytt i å løse seg. Vann er det derimot nok av. # Hvilken faktor er fjernet?`,
  T: [{ sp: "Hvilken type vern mot korrosjon er dette?", kurver: ["Stenger ute vann og luft", "Et annet metall ofres", "Metallet får en tett hinne"], enkel: true, fra: 1, til: 4, hint: "Virker vernet fortsatt hvis det kommer en ripe?", ting: R`0 # Maling på et stakitt # Maling er en tett overflate # 1
0 # Olje på en sykkelkjede # Oljen holder vannet borte # 1
0 # Plastbelegg på en ståltråd # Plasten er tett # 1
0 # Fett på en skrue # Fettet holder fuktigheten borte # 1
0 # Lakk på en bil # Kommer det en ripe, begynner det å ruste # 1
1 # Sinkklumper på et skipsskrog # De løses opp i stedet for stålet # 1
1 # Galvanisert spiker # Sink oksideres før jernet # 2
1 # Magnesiumstav i en varmtvannstank # Den må byttes når den er brukt opp # 2
1 # Aluminiumsblokker på et rør på havbunnen # Aluminium er uedlere enn stål # 2
2 # Aluminiumsfelger uten lakk # Det blir en hinne av aluminiumoksid # 2
2 # Vask i rustfritt stål # Krom gir en tynn, tett hinne av oksid # 1
2 # Titan i en hofteprotese # Titanoksid beskytter metallet # 2
2 # Et kobbertak som blir grønt # Laget av kobbersalter beskytter kobberet under # 2` },
  { sp: "Hvilken strømkilde passer beskrivelsen til?", kurver: ["Litiumionbatteri", "Blybatteri", "Brenselcelle"], enkel: true, fra: 2, til: 5, hint: "Tenk på hva som beveger seg, og om det må fylles på noe.", ting: R`0 # Grafitt og metalloksid som elektroder # Ionene legger seg mellom lagene # 1
0 # Organisk løsemiddel i elektrolytten # Vann ville reagert # 1
0 # Brukes i telefoner og elbiler # Det er lett og har mye energi per kilogram # 1
0 # Ionene vandrer fram og tilbake uten å bli til metall # Slik er det i vanlig bruk # 2
1 # Svovelsyre som elektrolytt # Den blir tynnere når batteriet lades ut # 1
1 # Begge elektrodene blir til sulfat # Det dannes ~PbSO4~ på begge # 2
1 # Seks celler gir 12 V # Hver celle gir omtrent 2 V # 1
1 # Tungt, men kan gi en svært stor strøm i startøyeblikket # Derfor brukes det til å starte biler # 1
2 # Trenger en tank med drivstoff # Hydrogen må fylles på # 1
2 # Vann er det eneste produktet # Hydrogen og oksygen blir til vann # 1
2 # Protoner går gjennom en membran # Elektronene må gå rundt # 1
2 # Platina som katalysator på elektrodene # Platinaet spalter hydrogenet # 2` }],
  K: R`2 # Følg det som skjer når jern ruster under en vanndråpe. # jern avgir elektroner midt under dråpen | elektronene går gjennom metallet | oksygen tar opp elektroner ved kanten | jernioner og hydroksidioner møtes | det dannes rust # Begynn ved anoden.
3 # Følg hydrogenet gjennom en brenselcelle. # hydrogengass strømmer inn ved anoden | molekylene spaltes i protoner og elektroner | protonene går gjennom membranen | de møter oksygen ved katoden | vann strømmer ut # Hydrogenet må spaltes før protonene kan vandre.`,
  S: R`1 # Salt i vannet gjør at jern ruster fortere # Salt i vannet hindrer at jern ruster
1 # Et oppladbart batteri bruker strøm når det lades # Et oppladbart batteri gir strøm når det lades
2 # En offeranode må byttes når den er brukt opp # En offeranode varer evig
2 # Energien i batteriet er spenning ganger ladning # Energien i batteriet er spenning delt på ladning
3 # Rust er porøs og beskytter ikke jernet # Rust er en tett hinne som beskytter jernet
3 # Oksygen reduseres når jern ruster # Oksygen oksideres når jern ruster
4 # Det uedleste metallet blir anode når to metaller er i kontakt # Det edleste metallet blir anode når to metaller er i kontakt
4 # Hydrogen er en energibærer som må lages # Hydrogen er en energikilde som vi pumper opp
5 # Katodisk beskyttelse gir metallet elektroner utenfra # Katodisk beskyttelse fjerner elektroner fra metallet`,
  P: [["litiumbatteri", "anode katode ioner separator elektroner"], ["brenselcelle", "hydrogen anode membran katode oksygen vann elektroner protoner"], ["korrosjon", "drape anode ioner elektroner katode oksygen rust"]], vP: 2.6, vekt: 6,
  E: [[2, 5, 1.6, mahO], [2, 5, 1.2, whO], [3, 5, 1.6, stoffbatO], [1, 5, 2, korrO], [5, 5, 1.4, offerO]]
});

/* ============================== MASSEVIRKNINGSLOVEN ============================== */
// Likevekter: likning med tilstander # ΔH i kJ (− er eksoterm mot høyre). Faste stoffer og rene væsker er ikke med i uttrykket
const LV = rader(R`N2(g) + 3 H2(g) <=> 2 NH3(g) # -92
2 SO2(g) + O2(g) <=> 2 SO3(g) # -198
N2O4(g) <=> 2 NO2(g) # 57
H2(g) + I2(g) <=> 2 HI(g) # -9
CO(g) + H2O(g) <=> CO2(g) + H2(g) # -41
PCl5(g) <=> PCl3(g) + Cl2(g) # 88
CO(g) + 2 H2(g) <=> CH3OH(g) # -91
N2(g) + O2(g) <=> 2 NO(g) # 180
CaCO3(s) <=> CaO(s) + CO2(g) # 179
C(s) + H2O(g) <=> CO(g) + H2(g) # 131
C(s) + CO2(g) <=> 2 CO(g) # 172
CH4(g) + H2O(g) <=> CO(g) + 3 H2(g) # 206
4 NH3(g) + 5 O2(g) <=> 4 NO(g) + 6 H2O(g) # -905
2 NO(g) + O2(g) <=> 2 NO2(g) # -114
C2H4(g) + H2O(g) <=> C2H5OH(g) # -46
C2H4(g) + H2(g) <=> C2H6(g) # -137
COCl2(g) <=> CO(g) + Cl2(g) # 108
Fe3O4(s) + 4 H2(g) <=> 3 Fe(s) + 4 H2O(g) # 151
4 HCl(g) + O2(g) <=> 2 H2O(g) + 2 Cl2(g) # -114
Fe^3+(aq) + SCN^-(aq) <=> FeSCN^2+(aq) # 
HF(aq) + H2O(l) <=> F^-(aq) + H3O^+(aq) # 
NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq) # 
Ag^+(aq) + 2 NH3(aq) <=> Ag(NH3)2^+(aq) # 
AgCl(s) <=> Ag^+(aq) + Cl^-(aq) # 
PbI2(s) <=> Pb^2+(aq) + 2 I^-(aq) # 
2 CrO4^2-(aq) + 2 H^+(aq) <=> Cr2O7^2-(aq) + H2O(l) # `.replace(/COCl2\(g\) <=> CO\(g\) \+ Cl2\(g\) # 108\n/, "")).map(([l, h]) => { const del = s => s.split(" + ").map(x => { const m = /^(\d+)?\s*(.+)\((s|l|g|aq)\)$/.exec(x.trim()); return { k: +(m[1] || 1), f: m[2], t: m[3] }; }), [v, hs] = l.split("<=>").map(del); return { l, v, h: hs, dH: h ? +h : null, gass: hs.filter(x => x.t === "g").reduce((a, x) => a + x.k, 0) - v.filter(x => x.t === "g").reduce((a, x) => a + x.k, 0) }; });
const iK = x => x.t === "g" || x.t === "aq", prodT = (l, { eks = true, alle = false, sum = false } = {}) => { const u = l.filter(x => alle || iK(x)); return u.length ? u.map(x => (sum && x.k > 1 ? x.k : "") + kc(x.f) + (eks && x.k > 1 && !sum ? `^{${x.k}}` : "")).join(sum ? " + " : " \\cdot ") : "1"; };
const KU = (e, o) => { const t = prodT(e.h, o), n = prodT(e.v, o); return n === "1" ? t : `\\frac{${t}}{${n}}`; }, snuU = e => { const t = prodT(e.v), n = prodT(e.h); return n === "1" ? t : `\\frac{${t}}{${n}}`; };
const uttrykkO = (n, r) => { const fast = e => [...e.v, ...e.h].some(x => !iK(x)), e = r.av(LV.filter(x => n < 2 ? !fast(x) && x.gass > -3 && [...x.v, ...x.h].length < 4 : n < 3 ? !fast(x) : true)), sv = KU(e), f = [...new Set([snuU(e), KU(e, { eks: false }), KU(e, { sum: true }), KU(e, { alle: true }), snuU({ v: e.v.map(x => ({ ...x, k: 1 })), h: e.h.map(x => ({ ...x, k: 1 })) })])].filter(x => x !== sv);
  return { type: "valg", sp: `Hvilket uttrykk er likevektskonstanten *K* for denne likevekten?\n\n{lilla:${kjem(e.l)}}`, svar: `$${sv}$`, feil: f.slice(0, 3).map(x => `$${x}$`), hint: "Produktene står over brøkstreken. Tallene foran formlene blir eksponenter. Faste stoffer og rent vann skal ikke være med.", losning: { t: `Produkter over, reaktanter under, og koeffisientene som eksponenter.${fast(e) ? " Faste stoffer og løsemiddelet har konstant konsentrasjon og er ikke med." : ""}`, f: steg([[`K = ${sv}`]]) } }; };
const forskyvO = (n, r) => { const e = r.av(LV.filter(x => x.dH !== null)), gv = e.v.filter(x => x.t === "g"), gh = e.h.filter(x => x.t === "g"), valg = ["mer", "bort", "volum", "volum", "kat"]; if (Math.abs(e.dH) > 30) valg.push("temp", "temp"); if (n > 2 && [...e.v, ...e.h].some(x => x.t === "s")) valg.push("fast"); if (n > 3) valg.push("edel"); const k = r.av(valg);
  let sp, ret, hv; const M = ["mot høyre", "mot venstre", "ingen vei"];
  if (k === "mer") { const vs = r.sjanse(.5) || !gh.length, x = r.av(vs ? gv.length ? gv : e.h.filter(iK) : gh), iv = e.v.includes(x); sp = `Vi tilsetter mer ${kjem(x.f)}.`; ret = iv ? 0 : 1; hv = `${kjem(x.f)} står på ${iv ? "venstre" : "høyre"} side. Systemet bruker opp noe av det vi tilsatte.`; }
  if (k === "bort") { const x = r.av([...gh, ...(gv.length ? gv : [])]), iv = e.v.includes(x); sp = iv ? `Vi fjerner noe av ${kjem(x.f)}.` : `Vi fjerner ${kjem(x.f)} etter hvert som det dannes.`; ret = iv ? 1 : 0; hv = `Systemet lager mer av det som blir borte, altså ${kjem(x.f)}.`; }
  if (k === "volum") { const opp = r.sjanse(.6); sp = opp ? "Volumet halveres, så trykket øker." : "Volumet dobles, så trykket synker."; ret = e.gass === 0 ? 2 : (e.gass < 0) === opp ? 0 : 1; const a = gv.reduce((q, x) => q + x.k, 0), b = gh.reduce((q, x) => q + x.k, 0); hv = `Det er ${a} mol gass til venstre og ${b} til høyre. ` + (e.gass === 0 ? "Like mange på begge sider, så trykket har ingen virkning." : `${opp ? "Høyere" : "Lavere"} trykk favoriserer siden med ${opp ? "færrest" : "flest"} gassmolekyler.`); }
  if (k === "temp") { const opp = r.sjanse(.6); sp = opp ? "Temperaturen økes." : "Temperaturen senkes."; ret = (e.dH > 0) === opp ? 0 : 1; hv = `Reaksjonen mot høyre er ${e.dH > 0 ? "endoterm" : "eksoterm"}. ${opp ? "Når vi varmer, går den endoterme veien" : "Når vi kjøler, går den eksoterme veien"} fortest. Da endrer også *K* seg.`; }
  if (k === "kat") { sp = "Vi tilsetter en katalysator."; ret = 2; hv = "En katalysator gjør begge reaksjonene raskere, like mye. Likevekten nås fortere, men ligger på samme sted."; }
  if (k === "fast") { const x = [...e.v, ...e.h].find(y => y.t === "s"); sp = `Vi tilsetter mer ${kjem(x.f)}(s).`; ret = 2; hv = "Konsentrasjonen i et fast stoff er konstant og er ikke med i *K*. Mengden betyr ingenting så lenge det er noe til stede."; }
  if (k === "edel") { sp = "Vi pumper inn argon, uten å endre volumet."; ret = 2; hv = "Argon reagerer ikke, og konsentrasjonene av de andre gassene er de samme. Da endrer ingenting seg."; }
  return { type: "valg", sp: `{lilla:${kjem(e.l)}}${k === "temp" || n > 3 ? `\n\nΔ*H*° = ${tall(e.dH, 0)} kJ` : ""}\n\n${sp} Hvilken vei forskyves likevekten?`, valg: M.map(stor), svar: stor(M[ret]), hint: "Hvilken retning motvirker endringen? Sjekk konsentrasjon, antall gassmolekyler eller varme.", losning: `${hv}\nSvar: **${M[ret]}**.` }; };
const qkO = (n, r) => { const [l, K, f] = r.av([["H2(g) + I2(g) <=> 2 HI(g)", 50, (a, b, c) => c * c / a / b], ["N2O4(g) <=> 2 NO2(g)", .36, (a, b, c) => c * c / a], ["CO(g) + H2O(g) <=> CO2(g) + H2(g)", 5.1, (a, b, c, d) => c * d / a / b], ["PCl5(g) <=> PCl3(g) + Cl2(g)", .042, (a, b, c, d) => c * d / a]]), e = LV.find(x => x.l === l), alle = [...e.v, ...e.h], c = alle.map(() => r.des(.02, .9, 2)), q = alle.length === 2 ? f(c[0], 0, c[1]) : alle.length === 3 && e.v.length === 1 ? f(c[0], 0, c[1], c[2]) : f(...c); if (q > K / 1.6 && q < K * 1.6 || q > K * 300 || q < K / 300) return qkO(n, r);
  const over = alle.map((x, i) => [x, c[i]]), del = s => over.filter(([x]) => s.includes(x)).map(([x, v]) => tall(v, 2) + (x.k > 1 ? `^{${x.k}}` : "")).join(" \\cdot ");
  return { type: "valg", sp: `{lilla:${kjem(l)}}\n\n*K* = ${tall(K)} ved denne temperaturen. Hvilken vei går reaksjonen når konsentrasjonene er slik?`, fig: F.tabell([["Stoff", ...alle.map(x => kjem(x.f))], ["mol/L", ...c.map(x => tall(x, 2))]]), valg: ["Mot høyre", "Mot venstre", "Den er ved likevekt"], svar: q < K ? "Mot høyre" : "Mot venstre", hint: "Sett tallene inn i det samme uttrykket som for K. Kall svaret Q, og sammenlign.", losning: { t: `*Q* er ${q < K ? "mindre" : "større"} enn *K*. Da må det bli ${q < K ? "mer" : "mindre"} produkt, og reaksjonen går **${q < K ? "mot høyre" : "mot venstre"}**.`, f: steg([[`Q = \\frac{${del(e.h)}}{${del(e.v)}} = ${gf(q, 2)}`], [`${gf(q, 2)} ${q < K ? "<" : ">"} ${tall(K)}`]]) } }; };
const simLvO = (n, r) => { const N = kjem("[NO2]"), M = kjem("[N2O4]"), [sp, maal, rik, hint, los, start] = r.av([
  [`Still inn sprøyten slik at ${N} blir **mindre enn 0,005 mol/L**.`, { no2: [0, .005] }, { T: 0, V: 4, m: 0 }, "Hvilken vei avgir varme? Kjøling favoriserer den veien.", `Når det er kaldt, favoriseres den eksoterme veien, og den går mot ${kjem("N2O4")}. Den brune fargen forsvinner nesten. Stort volum tynner gassen ut i tillegg.`, { T: 60, V: 2, m: 0 }],
  ["Still inn sprøyten slik at *K* blir **større enn 0,15**.", { K: [.15, 9] }, { T: 80, V: 2, m: 0 }, "Bare én av gliderne kan endre K. Reaksjonen mot høyre er endoterm.", "Bare temperaturen endrer *K*. Reaksjonen er endoterm mot høyre, så *K* blir større når det blir varmere. Ved 80 °C er *K* omtrent 0,18.", { T: 25, V: 3, m: 0 }],
  [`Still inn sprøyten slik at ${M} blir **større enn 0,12 mol/L**.`, { n2o4: [.12, 1] }, { T: 0, V: 1, m: .1 }, `Tre ting hjelper: lav temperatur, høyt trykk og mer ${kjem("NO2")}.`, `Kjøling, lite volum og mer ${kjem("NO2")} forskyver alle likevekten mot ${kjem("N2O4")}.`, { T: 60, V: 3, m: 0 }],
  [`Still inn sprøyten slik at ${N} blir **større enn 0,09 mol/L**.`, { no2: [.09, 1] }, { T: 80, V: 1, m: .1 }, "Varm opp. Tenk på hvordan konsentrasjonen endrer seg når gassen presses sammen.", `Varme forskyver likevekten mot ${kjem("NO2")}. Mindre volum gir høyere konsentrasjon av begge, selv om likevekten forskyves litt tilbake.`, { T: 25, V: 2, m: 0 }]]);
  return { type: "sim", sim: "likevekt", sp: `{lilla:${kjem("N2O4(g) <=> 2 NO2(g)")}}\n\n${sp}`, start, maal, riktige: rik, hint, losning: los }; };
// To rom med åpen dør: like mange går hver vei
FIG.toRom = () => { const p = (x, y, f, i) => A.vis(`<g transform="translate(${x} ${y})"><circle cy="-13" r="6.5" fill="#f2c79b" stroke="#6d4a2a" stroke-width="1.3"/><path d="M-9 10C-9 -8 9 -8 9 10Z" fill="${f}" stroke="#2c2a45" stroke-width="1.3"/></g>`, i * .05), B = "#5b8def", G = "#f0a03c", l = [[38, 74], [70, 96], [44, 128], [92, 62], [86, 134]], h = [[226, 66], [256, 96], [288, 68], [318, 98], [230, 130], [272, 136], [312, 134], [338, 64], [256, 60]];
  return F.svg(370, 194, `<rect x="10" y="26" width="146" height="130" rx="8" fill="#eaf1ff" stroke="#5b6b95" stroke-width="3"/><rect x="204" y="26" width="156" height="130" rx="8" fill="#fff3e2" stroke="#8a6a3c" stroke-width="3"/><path d="M156 62V122M204 62V122" stroke="#ffffff" stroke-width="7"/><path d="M152 62H208M152 122H208" stroke="#5b6b95" stroke-width="3"/>` + l.map((q, i) => p(...q, B, i)).join("") + h.map((q, i) => p(...q, G, i + 5)).join("") + A.flytt(p(0, 0, B, 0), { fra: [128, 86], til: [212, 86], d: .8, v: 2.4 }) + A.flytt(p(0, 0, G, 0), { fra: [212, 112], til: [140, 112], d: .8, v: 2.4 }) + F.tx(83, 180, "6 i rommet", { s: 15, f: "bla" }) + F.tx(282, 180, "10 i rommet", { s: 15, f: "oransje" }), { alt: "To rom med en åpen dør. Én går hver vei, så antallet er det samme.", maks: 440 }); };
const tidG = (f, mer = {}) => F.graf({ x: [0, 10], y: [0, 1], stegY: .2, h: 240, tallvis: false, xnavn: "tid", ynavn: "mol/L", f, ...mer });
FIG.likevektstid = () => tidG([{ f: x => .3 + .6 * Math.exp(-x * .6), farge: "bla" }, { f: x => .68 * (1 - Math.exp(-x * .6)), farge: "rod" }], { asymptote: [{ x: 6.4 }], tekst: [{ x: 8.2, y: .1, t: "likevekt", s: 15 }, { x: 8.2, y: .77, t: "produkt", s: 15 }, { x: 8.2, y: .4, t: "reaktant", s: 15 }] });
// Hva ble gjort? A ⇌ 2 B (endoterm mot høyre) blir forstyrret ved den stiplede linjen: [svar, A og B rett etter, A og B til slutt, forklaring]
const FORSTYR0 = [["Det ble tilsatt mer A", .85, .37, 1, "A hopper opp med en gang. Så blir det mindre A og mer B, for reaksjonen går mot høyre."], ["Det ble tilsatt mer B", .43, .72, 1, "B hopper opp med en gang. Så går reaksjonen mot venstre: B minker, og A øker."], ["Noe av B ble fjernet", .43, .1, 1, "B faller brått. Så lages det mer B av A."], ["Volumet ble halvert", .86, .74, 1, "Begge konsentrasjonene dobles med en gang. Så forskyves likevekten mot A, siden med færrest molekyler."], ["Volumet ble doblet", .215, .185, 1, "Begge konsentrasjonene halveres med en gang. Så forskyves likevekten mot B, siden med flest molekyler."], ["Temperaturen ble økt", .43, .37, 4, "Ingen av kurvene hopper. Den endoterme veien, mot B, blir favorisert."], ["Temperaturen ble senket", .43, .37, .15, "Ingen av kurvene hopper. Den eksoterme veien, mot A, blir favorisert."], ["Det ble tilsatt en katalysator", .43, .37, 1, "Ingenting endrer seg. En katalysator flytter ikke en likevekt som alt er nådd."]];
// Løser (b + 2x)² = K(a − x). f: hvor mange ganger større K er etterpå
const FORSTYR = FORSTYR0.map(([t, a, b, f, h]) => { const K = f * .37 ** 2 / .43, p = 4 * b + K, x = (-p + Math.sqrt(p * p - 16 * (b * b - K * a))) / 8; return [t, a, b, a - x, b + 2 * x, h]; });
const forstyrO = (n, r) => { const x = r.av(FORSTYR), [sv, a1, b1, a2, b2, h] = x, kurve = (v1, v2, v0) => t => t < 4 ? v0 : v2 + (v1 - v2) * Math.exp(-(t - 4) * .9), fA = kurve(a1, a2, .43), fB = kurve(b1, b2, .37), nv = (y, over) => over ? Math.min(y + .065, .99) : y - .075, fig = () => tidG([{ f: fA, farge: "bla" }, { f: fB, farge: "rod" }], { asymptote: [{ x: 4 }], tekst: [{ x: 1, y: nv(.43, true), t: "A", s: 16, farge: "bla" }, { x: 1, y: nv(.37), t: "B", s: 16, farge: "rod" }, { x: 9.2, y: nv(fA(9.2), a2 > b2), t: "A", s: 16, farge: "bla" }, { x: 9.2, y: nv(fB(9.2), a2 <= b2), t: "B", s: 16, farge: "rod" }] });
  return { type: "valg", sp: `{lilla:A(g) ⇌ 2 B(g)}\n\nReaksjonen er endoterm mot høyre. Hva ble gjort ved den stiplede linjen?`, fig: fig(), svar: sv, feil: r.trekk(FORSTYR.filter(y => y !== x), 3).map(y => y[0]), hint: "Se om en av kurvene hopper, om begge hopper, eller om ingen gjør det. Se så hvilken vei de går videre.", losning: h }; };
lag({
  id: "kj2-massevirkning", navn: "Massevirkningsloven", ikon: "⇌", om: "Sette opp K, og forutsi hvilken vei likevekten forskyver seg.",
  forklar: () => [
    { t: "Tenk deg to rom med en åpen dør mellom. Går det like mange inn som ut hvert minutt, er antallet i hvert rom konstant, selv om folk hele tiden bytter plass. Slik er en **kjemisk likevekt**: begge reaksjonene går, like fort.", f: FIG.toRom() },
    { t: "Farten mot høyre avtar når reaktantene blir færre, og farten mot venstre øker når det blir mer produkt. Til slutt er de like, og kurvene flater ut. Legg merke til at de *ikke* trenger å bli like høye.", f: FIG.likevektstid() },
    { t: "Cato Guldberg og Peter Waage fant i 1864 at det er en fast sammenheng mellom konsentrasjonene ved likevekt. **Massevirkningsloven** sier at denne brøken alltid får samme verdi ved samme temperatur. Vi kaller den **likevektskonstanten** *K*.", f: steg([["a\\text{A} + b\\text{B} ⇌ c\\text{C} + d\\text{D}"], ["K = \\frac{[\\text{C}]^{c} \\cdot [\\text{D}]^{d}}{[\\text{A}]^{a} \\cdot [\\text{B}]^{b}}", "produkter over, reaktanter under"]]) },
    { t: `Koeffisientene blir eksponenter. **Faste stoffer og rene væsker** er ikke med, for konsentrasjonen i dem er konstant. Vann er bare med når det er en gass eller ett av flere stoffer i en blanding, ikke når det er løsemiddelet. Vi skriver *K* uten enhet, men noen bøker setter på enhet.`, f: steg([[ktx("N2 + 3 H2 <=> 2 NH3")], [`K = \\frac{${kc("NH3")}^{2}}{${kc("N2")} \\cdot ${kc("H2")}^{3}}`], [ktx("CaCO3(s) <=> CaO(s) + CO2(g)")], [`K = ${kc("CO2")}`, "bare gassen er med"]]) },
    { t: "Er *K* mye større enn 1, er det mest produkter. Er *K* mye mindre enn 1, er det mest reaktanter. Er vi ikke ved likevekt ennå, setter vi inn tallene i det samme uttrykket og kaller svaret **Q**. Er *Q* mindre enn *K*, går reaksjonen mot høyre.", f: F.tabell([["Sammenlign", "Reaksjonen går"], ["Q < K", "mot høyre"], ["Q = K", "ved likevekt"], ["Q > K", "mot venstre"]]) },
    { t: `**Le Chateliers prinsipp**: forstyrrer vi en likevekt, forskyves den i den retningen som motvirker endringen. Prøv med ${kjem("NO2")} (brun) og ${kjem("N2O4")} (fargeløs). Varm opp, trykk sammen og tilsett mer. Bare én av de tre gliderne endrer selve konstanten *K*. Hvilken tror du?`, f: F.sim("likevekt") },
    { t: "Bare **temperaturen** endrer *K*. Trykk og konsentrasjon flytter blandingen, men til slutt får brøken samme verdi igjen. En **katalysator** gjør at likevekten kommer raskere, men flytter den ikke.", f: F.tabell([["Endring", "Forskyves", "K"], ["mer reaktant", "mot høyre", "lik"], ["høyere trykk", "færrest gassmolekyler", "lik"], ["varmere", "den endoterme veien", "endres"], ["katalysator", "ingen vei", "lik"]]) },
    { t: "Husk: **produkter over reaktanter, koeffisienter som eksponenter, og ingen faste stoffer**. *Q* sier hvor vi er, og *K* sier hvor vi skal." }
  ],
  B: R`likevektskonstant # tallet K, som er konstant for en reaksjon ved en bestemt temperatur
reaksjonskvotient # brøken Q, regnet ut med konsentrasjonene akkurat nå
dynamisk likevekt # at begge reaksjonene går like fort, så ingenting ser ut til å skje
Le Chateliers prinsipp # en likevekt forskyves slik at endringen motvirkes
homogen likevekt # likevekt der alle stoffene er i samme fase
heterogen likevekt # likevekt der stoffene er i ulike faser, for eksempel fast stoff og gass
endoterm reaksjon # reaksjon som tar opp varme fra omgivelsene
eksoterm reaksjon # reaksjon som avgir varme til omgivelsene`,
  Q: R`1 # Hva kjennetegner en kjemisk likevekt? # Konsentrasjonene er konstante # Reaksjonene har stoppet | Det er like mye av alle stoffene | Reaktantene er brukt opp # Reaksjonene går fortsatt, men like fort begge veier. Da endrer ikke konsentrasjonene seg. # Hva kan vi måle?
1 # Hva kan endre verdien av *K*? # temperaturen # trykket | konsentrasjonene | en katalysator # *K* er konstant så lenge temperaturen er konstant. # Hvilken faktor påvirker de to reaksjonene ulikt?
1 # *K* er 5 · 10¹⁵. Hva betyr det? # Ved likevekt er det nesten bare produkter # Reaksjonen går svært raskt | Ved likevekt er det nesten bare reaktanter | Reaksjonen er endoterm # Når brøken er enorm, må telleren (produktene) være mye større enn nevneren. *K* sier ingenting om fart. # Hva står over brøkstreken?
1 # Hvem formulerte massevirkningsloven i 1864? # Guldberg og Waage # Le Chatelier og Haber | Brønsted og Lowry | Bosch og Ostwald # De to nordmennene Cato Guldberg og Peter Waage la fram loven i Kristiania. # De var fra Norge.
2 # Hvorfor er ikke ~CaO~(s) med i *K* for spaltingen av kalkstein? # Konsentrasjonen i et fast stoff er konstant # Faste stoffer reagerer ikke | Det er for lite av det til å måles | Det står på høyre side av likningen # Dobbelt så mye kalk har dobbelt så stort volum, så mol per liter er uendret. Den konstanten bakes inn i *K*. # Hva skjer med tettheten når du får mer av det faste stoffet?
2 # Likningen snus, slik at produkter blir reaktanter. Hva blir den nye konstanten? # 1/*K* # −*K* | *K* | *K*² # Brøken snus på hodet. Er *K* = 50 den ene veien, er den 0,020 den andre. # Hva skjer med teller og nevner?
2 # Hva skjer først når vi tilsetter mer ~N2~ til ~N2 + 3 H2 <=> 2 NH3~? # *Q* blir mindre enn *K* # *Q* blir større enn *K* | *K* blir større | *K* blir mindre # ~N2~ står i nevneren, så brøken blir mindre. Reaksjonen går mot høyre til *Q* er lik *K* igjen. # Hvor i brøken står ~N2~?
2 # Hvilken likevekt er heterogen? # ~CaCO3(s) <=> CaO(s) + CO2(g)~ # ~N2(g) + 3 H2(g) <=> 2 NH3(g)~ | ~H2(g) + I2(g) <=> 2 HI(g)~ | ~2 NO(g) + O2(g) <=> 2 NO2(g)~ # Den har både faste stoffer og en gass. I de andre er alle stoffene gasser. # Se på tilstandene.
3 # Ammoniakk lages ved høyt trykk. Hvorfor? # Det er færre gassmolekyler på produktsiden # Ammoniakk er tyngre enn nitrogen | Reaksjonen er endoterm | Høyt trykk gjør *K* større # Fire mol gass blir til to. Høyt trykk forskyver likevekten mot høyre, men *K* er den samme. # Tell gassmolekylene på hver side.
3 # Ammoniakkproduksjonen er eksoterm. Hvorfor brukes likevel omtrent 450 °C? # Ellers går reaksjonen for sakte # Ellers blir *K* for liten | Ellers blir trykket for lavt | Ellers blir ammoniakken til is # Lav temperatur gir større *K*, men for lav fart. 450 °C er et kompromiss mellom utbytte og fart. # Hva sier *K* ingenting om?
3 # Løsningen med ~Fe^3+~, ~SCN^-~ og det røde ~FeSCN^2+~ blir mørkere rød når mer ~SCN^-~ tilsettes. Hva viser det? # Det var ~Fe^3+~ igjen som kunne reagere # Reaksjonen var ferdig og hadde stoppet | ~SCN^-~ er rødt når det er løst i vann | *K* ble større da vi tilsatte ~SCN^-~ # Ved likevekt finnes alle stoffene. Tilsetter vi en reaktant, dannes det mer av produktet. # Hvor kom den ekstra fargen fra?
3 # En blanding av ~NO2~ og ~N2O4~ blir lysere i isvann. Hva kan vi slutte? # Reaksjonen mot ~N2O4~ avgir varme # Reaksjonen mot ~N2O4~ tar opp varme | Gassen har lekket ut i isvannet | *K* er den samme ved begge temperaturene # Kjøling favoriserer den eksoterme veien. Når den brune ~NO2~ forsvinner, er det dannelsen av ~N2O4~ som er eksoterm. # Hvilken vei motvirker kjøling?
4 # Volumet halveres i likevekten ~N2O4 <=> 2 NO2~. Først blir fargen mørkere, så litt lysere. Hvorfor? # Gassen presses sammen, og så dannes mer ~N2O4~ # Først dannes ~N2O4~, og så presses gassen sammen | Temperaturen synker, og så stiger den igjen | *K* blir først mindre, og så større # Når volumet blir mindre, øker konsentrasjonen av brun ~NO2~ med en gang. Så forskyves likevekten mot færrest gassmolekyler, og noe av fargen forsvinner. # Hva skjer umiddelbart, og hva skjer etterpå?
4 # *K* er 0,50 for ~A <=> B~ og 6,0 for ~B <=> C~. Hva er *K* for ~A <=> C~? # 3,0 # 6,5 | 12 | 5,5 # Legger vi sammen likninger, ganger vi konstantene: 0,50 · 6,0 = 3,0. # Gang [B]/[A] med [C]/[B]. Hva blir borte?
4 # I et lukket glass er det is og vann ved 0 °C. Hva skal til for å forskyve likevekten? # å tilføre varme # å tilsette mer is | å riste glasset | å bytte til et større glass # Mengden fast stoff eller væske påvirker ikke likevekten. Varme får mer is til å smelte, uten at temperaturen endres. # Er is og vann med i et uttrykk for *K*?
4 # Lungene dine tar opp oksygen, og musklene får det. Hva styrer hvilken vei ~Hb + 4 O2 <=> Hb(O2)4~ går? # konsentrasjonen av oksygen # mengden hemoglobin i blodet alene | en katalysator i lungene | at *K* skifter fortegn # Mye oksygen i lungene forskyver likevekten mot høyre. Lite oksygen i musklene gjør at det slippes igjen. # Hvor er det mye, og hvor er det lite oksygen?
5 # En fabrikk fjerner ammoniakk fra blandingen hele tiden. Hvorfor kan utbyttet bli nesten 100 %, selv om *K* er liten? # Likevekten blir aldri nådd # *K* blir større når ammoniakk fjernes | Nitrogenet blir til en katalysator | Trykket faller til null i reaktoren # *Q* holdes under *K*, så reaksjonen går videre mot høyre. Resten av gassen sendes rundt på nytt. # Hva skjer med *Q* når et produkt fjernes?
5 # To elever starter i hver sin ende: den ene med bare ~N2O4~, den andre med tilsvarende mengde ~NO2~. Hva finner de ved samme temperatur og volum? # de samme konsentrasjonene ved likevekt # mest ~N2O4~ hos den første, mest ~NO2~ hos den andre | at bare den første når likevekt | at *K* er omvendt hos den andre # Likevekten er den samme uansett hvilken side vi starter fra, når det er like mye av atomene i alt. # Avhenger *K* av hvor vi starter?
5 # *K* for en reaksjon er 60 ved 300 K og 4 ved 500 K. Hva kan vi si om Δ*H*? # Reaksjonen er eksoterm # Reaksjonen er endoterm | Δ*H* er null | Det kan vi ikke si noe om # Når det blir varmere, forskyves likevekten mot reaktantene. Da må den endoterme veien være mot venstre. # Hvilken vei går likevekten når det varmes opp?`,
  S: R`1 # Ved likevekt går reaksjonene like fort begge veier # Ved likevekt går ingen av reaksjonene
1 # En katalysator endrer ikke K # En katalysator gjør K større
2 # Er Q mindre enn K, går reaksjonen mot høyre # Er Q større enn K, går reaksjonen mot høyre
2 # Faste stoffer er ikke med i uttrykket for K # Faste stoffer står alltid i nevneren i uttrykket for K
3 # Høyt trykk favoriserer siden med færrest gassmolekyler # Høyt trykk favoriserer siden med flest gassmolekyler
3 # Oppvarming favoriserer den endoterme reaksjonen # Oppvarming favoriserer den eksoterme reaksjonen
4 # En stor K sier ingenting om hvor fort reaksjonen går # En stor K betyr at reaksjonen går fort
4 # Når en likning ganges med to, blir K opphøyd i andre # Når en likning ganges med to, blir K dobbelt så stor
5 # En edelgass ved konstant volum forskyver ikke likevekten # En edelgass ved konstant volum forskyver likevekten mot færrest molekyler`,
  K: R`3 # Hva skjer når vi tilsetter mer reaktant til en likevekt? # konsentrasjonen av reaktanten øker | farten mot høyre blir størst | det dannes mer produkt | farten mot venstre øker | farten er lik begge veier igjen # Følg farten i hver retning.`,
  L: R`2 # I uttrykket for *K* står [produktene|reaktantene|de faste stoffene] over brøkstreken, og tallene foran formlene blir [eksponenter|faktorer|ledd].
4 # Øker vi temperaturen i en [endoterm|eksoterm|heterogen] likevekt, blir *K* større. Øker vi trykket, blir *K* [uendret|større|mindre].`,
  vekt: 5, E: [[1, 5, 3.4, uttrykkO], [2, 5, 4, forskyvO], [3, 5, 2.4, qkO], [3, 5, 2, forstyrO], [1, 4, 1.6, simLvO]]
});

/* ============================== REGNE MED LIKEVEKT ============================== */
const ice = (navn, r) => F.tabell([["mol/L", ...navn.map(x => kjem(x))], ...r]);
const fc = (x, n = 3) => gs(x, n);
// K ut fra konsentrasjonene ved likevekt
const kFraO = (n, r) => { const e = r.av(LV.filter(x => ["N2(g) + 3 H2(g) <=> 2 NH3(g)", "2 SO2(g) + O2(g) <=> 2 SO3(g)", "N2O4(g) <=> 2 NO2(g)", "H2(g) + I2(g) <=> 2 HI(g)", "CO(g) + H2O(g) <=> CO2(g) + H2(g)", "PCl5(g) <=> PCl3(g) + Cl2(g)", "CO(g) + 2 H2(g) <=> CH3OH(g)"].slice(n < 2 ? 2 : 0, n < 2 ? 6 : 7).includes(x.l))), alle = [...e.v, ...e.h], c = alle.map(() => r.des(.1, .95, 2)), pr = l => l.reduce((a, x) => a * c[alle.indexOf(x)] ** x.k, 1), K = pr(e.h) / pr(e.v), t = l => l.map(x => tall(c[alle.indexOf(x)], 2) + (x.k > 1 ? `^{${x.k}}` : "")).join(" \\cdot "); if (K > 900 || K < .001 || Math.min(...c) < .1 && n < 3) return kFraO(n, r);
  return reg(`{lilla:${kjem(e.l)}}\n\nHva er *K* når dette er konsentrasjonene ved likevekt?`, K, 2, "", [[`K = ${KU(e)}`], [`= \\frac{${t(e.h)}}{${t(e.v)}} = ${gf(K, 2)}`]], { fig: ice(alle.map(x => x.f), [["likevekt", ...c.map(x => tall(x, 2))]]), hint: "Sett opp brøken først. Husk eksponentene.", feil: [[1 / K, "Du har snudd brøken. Produktene skal stå øverst."], [e.h.reduce((a, x) => a * c[alle.indexOf(x)], 1) / e.v.reduce((a, x) => a * c[alle.indexOf(x)], 1), "Tallene foran formlene skal være eksponenter."]], kt: "kfra" }); };
// En ukjent konsentrasjon når K og resten er kjent
const ukjentO = (n, r) => { const [l, i] = r.av([["H2(g) + I2(g) <=> 2 HI(g)", 2], ["N2O4(g) <=> 2 NO2(g)", 1], ["N2O4(g) <=> 2 NO2(g)", 0], ["CO(g) + H2O(g) <=> CO2(g) + H2(g)", 2], ["PCl5(g) <=> PCl3(g) + Cl2(g)", 0], ["H2(g) + I2(g) <=> 2 HI(g)", 0], ["CO(g) + 2 H2(g) <=> CH3OH(g)", 2]]), e = LV.find(x => x.l === l), alle = [...e.v, ...e.h], K0 = rs({ H: 50, N: r.des(.1, .9, 2), C: r.des(1.5, 9, 1), P: r.des(.02, .09, 3) }[l[0]], 2), c = alle.map(() => r.des(.1, .6, 2)), x = alle[i], pr = q => q.filter(y => y !== x).reduce((a, y) => a * c[alle.indexOf(y)] ** y.k, 1), over = e.h.includes(x), pot = over ? K0 * pr(e.v) / pr(e.h) : pr(e.h) / pr(e.v) / K0, sv = x.k > 1 ? Math.sqrt(pot) : pot; if (sv > 6 || sv < .003) return ukjentO(n, r);
  const u = kc(x.f), k2 = x.k > 1 ? "^{2}" : "", tx = (q, yy) => q.filter(y => y !== x).map(y => tall(c[alle.indexOf(y)], 2) + (y.k > 1 ? `^{${y.k}}` : "")).join(" \\cdot "), inn = over ? `${tall(K0)} \\cdot ${tx(e.v)}` : tx(e.h);
  return reg(`{lilla:${kjem(l)}}\n\n*K* = ${tall(K0)}. Hva er ${kjem("[" + x.f + "]")} ved likevekt?`, sv, 2, "mol/L", [[`K = ${KU(e)}`], [`${u}${k2} = ${over ? (tx(e.h) ? `\\frac{${inn}}{${tx(e.h)}}` : inn) : `\\frac{${inn}}{${tall(K0)}${tx(e.v) ? " \\cdot " + tx(e.v) : ""}}`} = ${gf(pot, 3)}`], ...(x.k > 1 ? [[`${u} = \\sqrt{${gf(pot, 3)}} = ${gf(sv, 2)}\\text{ mol/L}`, "ta kvadratroten"]] : [])], { fig: ice(alle.map(y => y.f), [["likevekt", ...alle.map((y, j) => j === i ? "?" : tall(c[j], 2))]]), hint: "Sett inn det du vet i uttrykket for K, og løs likningen for det ukjente.", feil: x.k > 1 ? [[pot, "Du mangler å ta kvadratroten."]] : [[over ? pr(e.v) / pr(e.h) / K0 : pr(e.h) / pr(e.v) * K0, "Sjekk om du skal gange eller dele med K."]], kt: "kukj" }); };
// Fra start til likevekt med tabell
const iceO = (n, r) => { const [l, va] = r.av([["H2(g) + I2(g) <=> 2 HI(g)", 0], ["N2O4(g) <=> 2 NO2(g)", 0], ["PCl5(g) <=> PCl3(g) + Cl2(g)", 0], ["CO(g) + H2O(g) <=> CO2(g) + H2(g)", 0], ["2 SO2(g) + O2(g) <=> 2 SO3(g)", 0], ["N2(g) + 3 H2(g) <=> 2 NH3(g)", 0]].slice(0, n < 3 ? 4 : 6)), e = LV.find(x => x.l === l), alle = [...e.v, ...e.h], st = e.v.map(x => x.k > 2 ? r.des(1.2, 3, 2) : r.des(.4, 1.5, 2)), maks = Math.min(...e.v.map((x, i) => st[i] / x.k)), x = Math.round(maks * r.des(.2, .8, 2) * 100) / 100, slutt = [...e.v.map((q, i) => st[i] - q.k * x), ...e.h.map(q => q.k * x)]; if (x < .04 || Math.min(...slutt) < .04) return iceO(n, r);
  const pr = q => q.reduce((a, y) => a * slutt[alle.indexOf(y)] ** y.k, 1), K = pr(e.h) / pr(e.v), t2 = v => tall(v, 2), kjent = e.h[0], endr = alle.map(y => (e.v.includes(y) ? "−" : "+") + t2(y.k * x)), t = q => q.map(y => t2(slutt[alle.indexOf(y)]) + (y.k > 1 ? `^{${y.k}}` : "")).join(" \\cdot "), fig = ice(alle.map(y => y.f), [["start", ...st.map(t2), ...e.h.map(() => "0")], ["likevekt", ...alle.map(y => y === kjent ? t2(slutt[alle.indexOf(y)]) : "?")]]), losF = ice(alle.map(y => y.f), [["start", ...st.map(t2), ...e.h.map(() => "0")], ["endring", ...endr], ["likevekt", ...slutt.map(t2)]]);
  if (n < 3 || r.sjanse(.4)) { const y = r.av(e.v), i = alle.indexOf(y); return { ...reg(`{lilla:${kjem(l)}}\n\nHva er ${kjem("[" + y.f + "]")} ved likevekt?`, slutt[i], "d2", "mol/L", [], { fig, tol: .011, hint: "Hvor mye har det kommet av produktet? Bruk forholdet mellom tallene i likningen.", feil: [[y.k !== kjent.k ? st[i] - slutt[alle.indexOf(kjent)] : NaN, "Endringene følger tallene i likningen, de er ikke like store."], [y.k * x, "Det er endringen. Trekk den fra det du startet med."]] }), losning: { t: `Det er dannet ${t2(slutt[alle.indexOf(kjent)])} mol/L ${kjem(kjent.f)}. Endringene følger tallene i likningen, så ${kjem(y.f)} minker med ${t2(y.k * x)}.`, f: losF }, kt: "ice1" }; }
  return { ...reg(`{lilla:${kjem(l)}}\n\nFinn *K*. Fyll ut resten av tabellen først.`, K, 2, "", [], { fig, hint: "Finn endringen for hvert stoff. Den følger tallene i likningen. Sett så inn i K.", feil: [[1 / K, "Du har snudd brøken."], [e.h.reduce((a, y) => a * slutt[alle.indexOf(y)], 1) / e.v.reduce((a, y) => a * slutt[alle.indexOf(y)], 1), "Husk eksponentene."]] }), losning: { t: `Tabellen blir slik:`, f: losF + steg([[`K = ${KU(e)} = \\frac{${t(e.h)}}{${t(e.v)}}`], [`= ${gf(K, 2)}`]]) }, kt: "ice2" }; };
// H₂ + I₂ med like mye av begge: kvadratroten gjør likningen enkel. N₂O₄: andregradslikning
const xO = (n, r) => { if (r.sjanse(.5)) { const c = r.av([.1, .2, .25, .4, .5, 1, 2]), K = r.av([16, 25, 36, 49, 50, 54, 64]), q = Math.sqrt(K), x = c * q / (2 + q), hi = 2 * x; return reg(`{lilla:${kjem("H2(g) + I2(g) <=> 2 HI(g)")}}\n\n*K* = ${K}. Vi starter med ${gd(c, 2)} mol/L av både ${kjem("H2")} og ${kjem("I2")}, og ikke noe HI. Hva blir ${kjem("[HI]")} ved likevekt?`, hi, 2, "mol/L", [[`K = \\frac{(2x)^{2}}{(${gd(c, 2)} - x)^{2}} = ${K}`, "x er det som reagerer av hver"], [`\\frac{2x}{${gd(c, 2)} - x} = \\sqrt{${K}} = ${gf(q, 3)}`, "kvadratroten på begge sider"], [`x = \\frac{${gf(q, 3)} \\cdot ${gd(c, 2)}}{2 + ${gf(q, 3)}} = ${gf(x, 3)}`], [`${kc("HI")} = 2x = ${gf(hi, 2)}\\text{ mol/L}`]], { fig: ice(["H2", "I2", "HI"], [["start", gd(c, 2), gd(c, 2), "0"], ["endring", "−x", "−x", "+2x"], ["likevekt", `${gd(c, 2)} − x`, `${gd(c, 2)} − x`, "2x"]]), hint: "Sett inn uttrykkene med x. Du kan ta kvadratroten på begge sider.", feil: [[x, "Du fant x. Det dannes 2x HI."]], kt: "xhi" }); }
  const c = r.av([.1, .2, .25, .4, .5, .8, 1]), K = r.av([.004, .0058, .01, .02, .05, .1, .36]), x = (-K + Math.sqrt(K * K + 16 * K * c)) / 8, y = 2 * x; return reg(`{lilla:${kjem("N2O4(g) <=> 2 NO2(g)")}}\n\n*K* = ${gd(K, 2)}. Vi starter med ${gd(c, 2)} mol/L ${kjem("N2O4")}. Hva blir ${kjem("[NO2]")} ved likevekt?`, y, 2, "mol/L", [[`\\frac{(2x)^{2}}{${gd(c, 2)} - x} = ${gd(K, 2)}`], [`4x^{2} + ${gd(K, 2)}x - ${tall(rs(K * c, 4))} = 0`, "gang med nevneren og samle på én side"], [`x = \\frac{-${gd(K, 2)} + \\sqrt{${gd(K, 2)}^{2} + 16 \\cdot ${tall(rs(K * c, 4))}}}{8} = ${gf(x, 3)}`, "abc-formelen. Den negative løsningen kan ikke brukes"], [`${kc("NO2")} = 2x = ${gf(y, 2)}\\text{ mol/L}`]], { fig: ice(["N2O4", "NO2"], [["start", gd(c, 2), "0"], ["endring", "−x", "+2x"], ["likevekt", `${gd(c, 2)} − x`, "2x"]]), hint: "Det blir en andregradslikning. Bruk abc-formelen.", feil: [[x, `Du fant x. Det dannes 2x ${kjem("NO2")}.`], [Math.sqrt(K * c), "Du forenklet med at c − x er lik c. Her er x for stor til det."]], kt: "xno" }); };
// Ester: volumet faller bort når det er like mange mol på begge sider
const esterO = (n, r) => { const a = r.av([1, 2, 3]), b = a, K = 4, x = a * 2 / 3; if (n < 5) return reg(`{lilla:${kjem("CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O")}}\n\nVi blander ${tall(a, 1)} mol av hver reaktant. *K* = 4,0. Hvor mange mol ester er det ved likevekt?`, x, 2, "mol", [[`K = \\frac{x \\cdot x}{(${gd(a, 2)} - x)(${gd(a, 2)} - x)} = 4,0`, "volumet forkortes bort"], [`\\frac{x}{${gd(a, 2)} - x} = 2,0`, "kvadratroten på begge sider"], [`x = 2,0 \\cdot ${gd(a, 2)} - 2,0x`], [`x = \\frac{${gd(2 * a, 2)}}{3,0} = ${gf(x, 2)}\\text{ mol}`]], { hint: "Like mange mol på begge sider: volumet forkortes. Ta kvadratroten på begge sider.", feil: [[a, "All syren reagerer ikke. Det er en likevekt."], [a / 2, "Det er ikke halvparten. Sett opp uttrykket for K."]], kt: "ester" });
  const c = r.av([2, 3, 4, 5]), D = (1 + c) ** 2 * 16 - 4 * 3 * 4 * c, y = (4 * (1 + c) - Math.sqrt(D)) / 6; return reg(`{lilla:${kjem("CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O")}}\n\nVi blander 1,0 mol syre med ${c},0 mol etanol. *K* = 4,0. Hvor mange mol ester er det ved likevekt?`, y, 2, "mol", [[`\\frac{x^{2}}{(1,0 - x)(${c},0 - x)} = 4,0`], [`3x^{2} - ${4 * (1 + c)}x + ${4 * c} = 0`, "gang ut og samle på én side"], [`x = \\frac{${4 * (1 + c)} - \\sqrt{${(4 * (1 + c)) ** 2} - ${48 * c}}}{6} = ${gf(y, 2)}\\text{ mol}`, "den andre løsningen er større enn 1,0 mol"]], { hint: "Andregradslikning. Bare den ene løsningen er mindre enn stoffmengden syre.", feil: [[2 / 3, "Det er svaret når det er like mye av begge. Et overskudd av etanol gir mer ester."]], kt: "ester2" }); };
// Stolper: 1,00 N₂O₄ blir til 0,80 N₂O₄ og 0,40 NO₂
FIG.stolper = () => { const s = (x, v, f, t, i) => A.voks(`<rect x="${x}" y="${150 - v * 118}" width="44" height="${Math.max(2, v * 118)}" rx="4" fill="${fv(f)}" stroke="#2c2a45" stroke-width="1.6"/>`, "opp", .2 + i * .35) + F.tx(x + 22, 142 - v * 118, t, { s: 15 }) + F.tx(x + 22, 170, kjem(f === "bla" ? "N2O4" : "NO2"), { s: 14 }); return F.svg(360, 208, `<path d="M20 150H158M206 150H344" stroke="${FARGE.ink}" stroke-width="2"/>` + s(36, 1, "bla", "1,00", 0) + s(98, 0, "rod", "0", 0) + s(222, .8, "bla", "0,80", 1) + s(284, .4, "rod", "0,40", 1) + F.linje(164, 96, 200, 96, { b: 3, pil: true }) + F.tx(89, 198, "start", { s: 16 }) + F.tx(275, 198, "likevekt", { s: 16 }), { alt: "Konsentrasjonene ved start og ved likevekt", maks: 440 }); };
lag({
  id: "kj2-k", navn: "Regne med likevekt", ikon: "K", om: "Finne K, og regne ut hva som er igjen når likevekten er nådd.",
  forklar: () => [
    { t: "En fabrikk vil vite på forhånd hvor mye produkt det blir. Har de *K*, kan de regne det ut uten å gjøre forsøket. Alt vi trenger, er uttrykket for *K* og en tabell som viser hvordan vi kommer fra start til likevekt.", f: FIG.stolper() },
    { t: `Er konsentrasjonene ved likevekt kjent, er det bare å sette inn. Her er det ${tall(.2, 2)} mol/L ${kjem("H2")}, ${tall(.1, 2)} mol/L ${kjem("I2")} og ${tall(1, 2)} mol/L HI.`, f: steg([[`K = \\frac{${kc("HI")}^{2}}{${kc("H2")} \\cdot ${kc("I2")}}`], ["= \\frac{1,00^{2}}{0,20 \\cdot 0,10} = 50"]]) },
    { t: `Ofte vet vi bare hva vi startet med, og én konsentrasjon til slutt. Da bruker vi en tabell: **start, endring, likevekt**. Endringene følger tallene i likningen. Når ${kjem("NO2")} øker med 0,40, har ${kjem("N2O4")} minket med halvparten.`, f: ice(["N2O4", "NO2"], [["start", "1,00", "0"], ["endring", "−0,20", "+0,40"], ["likevekt", "0,80", "0,40"]]) },
    { t: "Nå er hele nederste rad kjent, og vi setter inn.", f: steg([[`K = \\frac{${kc("NO2")}^{2}}{${kc("N2O4")}}`], ["= \\frac{0,40^{2}}{0,80} = 0,20"]]) },
    { t: `Er *K* kjent, men ikke endringen, kaller vi den ***x***. Med like mye ${kjem("H2")} og ${kjem("I2")} fra start blir det et kvadrat både over og under, og da kan vi ta kvadratroten på begge sider.`, f: ice(["H2", "I2", "HI"], [["start", "1,0", "1,0", "0"], ["endring", "−x", "−x", "+2x"], ["likevekt", "1,0 − x", "1,0 − x", "2x"]]) + steg([["\\frac{(2x)^{2}}{(1,0 - x)^{2}} = 49"], ["\\frac{2x}{1,0 - x} = 7,0", "kvadratroten"], ["x = \\frac{7,0}{9,0} = 0,78"], [`${kc("HI")} = 2x = 1,6\\text{ mol/L}`]]) },
    { t: "Ellers får vi en **andregradslikning**, og bruker abc-formelen. Den gir to svar, men bare ett er mulig: ingen konsentrasjon kan være negativ. Kontroller alltid ved å sette svaret inn i *K*.", f: steg([["\\frac{4x^{2}}{0,50 - x} = 0,10"], ["4x^{2} + 0,10x - 0,050 = 0"], ["x = \\frac{-0,10 + \\sqrt{0,010 + 0,80}}{8} = 0,10"], ["\\frac{4 \\cdot 0,10^{2}}{0,40} = 0,10", "kontrollen stemmer"]]) },
    { t: `Er det **like mange mol** oppløst eller i gass på begge sider, faller volumet bort. Da kan du sette inn stoffmengder rett i *K*. Slik er det for estere: ${kjem("CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O")}.`, f: steg([["K = \\frac{\\frac{x}{V} \\cdot \\frac{x}{V}}{\\frac{a - x}{V} \\cdot \\frac{b - x}{V}}"], ["= \\frac{x^{2}}{(a - x)(b - x)}", "V forkortes"]]) },
    { t: "Husk: **start, endring, likevekt**. Endringen følger likningen, bare nederste rad skal inn i *K*, og svaret skal kontrolleres." }
  ],
  Q: R`1 # Hvilken rad i tabellen skal settes inn i *K*? # likevekt # start | endring | start og endring lagt sammen med produktene # Loven gjelder bare konsentrasjonene ved likevekt. # Når gjelder massevirkningsloven?
1 # ~N2O4~ minker med 0,10 mol/L i ~N2O4 <=> 2 NO2~. Hvor mye øker ~NO2~? # 0,20 mol/L # 0,10 mol/L | 0,05 mol/L | 0,01 mol/L # Hvert ~N2O4~ gir to ~NO2~. # Se på tallet foran ~NO2~.
1 # Hvordan finner vi konsentrasjonen når vi har stoffmengde og volum? # deler mol på liter # ganger mol med liter | deler liter på mol | legger dem sammen # c = n/V. Glem ikke å gjøre om mL til L. # Enheten er mol/L.
2 # 0,60 mol ~PCl5~ legges i en beholder på 2,0 L. Hva er startkonsentrasjonen? # 0,30 mol/L # 1,2 mol/L | 0,60 mol/L | 2,6 mol/L # c = 0,60 mol : 2,0 L = 0,30 mol/L. # Del på volumet før du fyller ut tabellen.
2 # Hva betyr minustegnet i raden for endring? # At stoffet brukes opp # At konsentrasjonen er negativ | At reaksjonen er eksoterm | At det er regnet feil # Reaktantene minker, og produktene øker, når reaksjonen går mot høyre. # Hva skjer med reaktantene?
2 # ~N2 + 3 H2 <=> 2 NH3~: ~NH3~ øker med 0,40. Hvor mye minker ~H2~? # 0,60 # 0,40 | 0,27 | 1,20 # Forholdet er 3 : 2, så 0,40 · 3/2 = 0,60. # Hvor mange ~H2~ går med til to ~NH3~?
3 # Når kan vi sette stoffmengder rett inn i *K* i stedet for konsentrasjoner? # Når summen av eksponentene er lik over og under # Når alle stoffene er gasser | Når beholderen er større enn én liter | Når *K* er mye større enn 1 # Da er det like mange V over og under brøkstreken, og volumet forkortes bort. # Prøv å sette inn n/V for hvert stoff.
3 # En andregradslikning gir *x* = 0,12 og *x* = −0,35. Startkonsentrasjonen er 0,20. Hvilken velger vi? # 0,12, for −0,35 gir negativ konsentrasjon av produktet # −0,35, for reaksjonen går mot venstre | begge, for de skal legges sammen | 0,12, for den er alltid den som er nærmest null # Produktet er 2x eller x, og det kan ikke være negativt når vi startet med null. # Hva blir konsentrasjonen av produktet?
3 # *K* er 1,0 · 10⁻⁶ og startkonsentrasjonen 0,50. Hvorfor kan vi forenkle 0,50 − *x* til 0,50? # Svært lite reagerer, så *x* er liten # *x* er alltid null ved likevekt | 0,50 er større enn 1 | *K* endres ikke av *x* # Når *K* er svært liten, er *x* mye mindre enn 0,50. Sjekk til slutt at *x* er under omtrent 5 % av startverdien. # Hva sier en liten *K* om hvor mye som reagerer?
4 # Hva skjer med stoffmengden ester hvis vi tar dobbelt så mye etanol, men samme mengde syre? # Den øker, men dobles ikke # Den dobles, for *K* dobles | Den er lik, for *K* er konstant | Den halveres, for etanol tynner ut # Mer reaktant forskyver likevekten mot høyre. Syren setter likevel grensen for hvor mye ester det kan bli. # Kan det bli mer ester enn det er syre?
4 # Fra 1,00 mol/L ~N2O4~ er det 0,80 mol/L igjen ved likevekt. Hvor stor del er spaltet? # 20 % # 80 % | 25 % | 40 % # Spaltet: 0,20 av 1,00, altså 20 %. Vi kaller det spaltningsgraden. # Hvor mye er borte?
4 # Hvordan kan du kontrollere at svaret på en likevektsoppgave er riktig? # sette konsentrasjonene inn i *K* # legge sammen konsentrasjonene til 1 | sjekke at reaktantene er brukt opp | sjekke at alle endringene er like # Får du tilbake *K*, er regningen riktig. Små avvik kommer av avrunding. # Hva skal stemme ved likevekt?
5 # En elev får *x* = 0,85 mol/L når startkonsentrasjonen av reaktanten er 0,60. Hva bør eleven gjøre? # forkaste svaret og sjekke regningen # godta svaret, siden det er positivt | sette konsentrasjonen av reaktanten til 0 | gange *K* med 0,60 # Det kan ikke reagere mer enn det var fra start. 0,60 − 0,85 er negativt. # Hva blir igjen av reaktanten?
5 # Samme reaksjon gir *K* = 0,20 i ett forsøk og 0,21 i et annet med andre startverdier. Hva viser det? # Det støtter massevirkningsloven # Ett av forsøkene må være gjort feil | *K* avhenger av startkonsentrasjonene | Temperaturen har vært svært ulik # Verdiene er like innenfor måleusikkerheten, selv om startverdiene var ulike. Det er nettopp det loven sier. # Hva skal være konstant?`,
  S: R`1 # Endringene følger tallene i likningen # Endringene er like store for alle stoffene
2 # Bare verdiene ved likevekt settes inn i K # Startverdiene settes inn i K
2 # Konsentrasjonen er stoffmengde delt på volum # Konsentrasjonen er volum delt på stoffmengde
3 # En konsentrasjon kan ikke være negativ # En konsentrasjon er negativ når reaksjonen går mot venstre
4 # Er K svært liten, reagerer bare litt av reaktanten # Er K svært liten, reagerer nesten all reaktanten
4 # Overskudd av én reaktant øker utbyttet av den andre # Overskudd av én reaktant gjør K større
5 # x må være mindre enn det som var av reaktanten fra start # x kan være større enn det som var av reaktanten fra start`,
  K: R`2 # Sett stegene i riktig rekkefølge når du skal finne konsentrasjonene ved likevekt. # skrive den balanserte likningen | lage tabell med start, endring og likevekt | sette nederste rad inn i *K* | løse likningen for *x* | kontrollere svaret # Du må ha likningen for å vite endringene.`,
  vekt: 3, E: [[1, 5, 4, kFraO], [1, 5, 4, iceO], [2, 5, 3, ukjentO], [4, 5, 3.6, xO], [4, 5, 1.6, esterO]]
});
}
