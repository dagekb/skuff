/* Stjernereisen: KRLE, 6. trinn, del 2: mangfold, familie, forbilder, Aristoteles, livets store spørsmål og klimaet. Se krle-6.js. */
{
/* ---------- Hjelpere (de samme står i alle filene for 5. og 6. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 12.
   Q spørsmål:   grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur
   B begreper:   ord # forklaring
   T situasjoner som hører til i en kurv: kurv (fra 0) # ting # hvorfor # 1 lett eller 2 vanskeligere
   S påstander:  grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   K rekkefølge: grad # spørsmål # a|b|c|d # hint # forklaring
   L setninger:  grad # tekst med [riktig|feil|feil] # forklaring # hint
   H hendelser:  [år, "kort navn", "forklaring"]
   DEL tegninger: { g: "123", b: "moske", k: "mihrab minbar" (delene det spørres om), t: { mihrab: "egen beskrivelse" } }
   (former: ["besk"] når tegningen er en fortelling i ruter)
   Figurer: et navn i FIG, b:kirke (hele tegningen), b:kirke?alter (delen får et spørsmålstegn), r:moses.tavler (én rute), s:islam (symbol), f:sokrates (portrett) eller en emoji */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor = s => s[0].toUpperCase() + s.slice(1), punktum = s => /[.!?»]$/.test(s) ? s : s + ".";
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesT = s => R(s).map(([k, t, h, v]) => ({ k: +k, t, h: h || "", v: +(v || 1) }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const FIG = {}, ALT = { alt: "Tegning til spørsmålet" };
const em = (e, s = 62) => { const k = [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length; return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const m = /^([brsf]):([\w-]+)(?:[?.](\w+))?$/.exec(f); if (!m) { if (/^[a-z]/i.test(f)) throw new Error("ukjent figur: " + f); return em(f); } const [, s, a, b] = m; return s === "b" ? F.bilde(a, { ...ALT, anim: false, ...(b ? { spor: b } : {}) }) : s === "r" ? F.rute(a, b, { ...ALT, maks: 260 }) : s === "s" ? F.symbol(a, { b: 110, alt: "Symbol" }) : F.filosof(a, { ...ALT, maks: 170 }); };

const spmO = (Q, n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint, hvis }; };
const begrepO = (B, n, r, k = r.av([["ord", "ord", "par"], ["ord", "par", "hva"], ["hva", "par"], ["hva", "par"], ["par"]][n - 1])) => {
  if (k === "par") { const l = r.trekk(B, n < 2 ? 3 : n < 4 ? 4 : 5); return { type: "par", sp: "Hvilket ord hører til hvilken forklaring?", par: l.map(x => [x[0], x[1]]), hint: "Ta ordet du er sikrest på først. Da blir det færre igjen å velge mellom.", losning: l.map(x => `**${stor(x[0])}**: ${punktum(x[1])}`).join("\n") }; }
  const [x, ...f] = r.trekk(B, 4), los = `**${stor(x[0])}** betyr: ${punktum(x[1])}`;
  return k === "ord" ? { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:${stor(x[1])}}`, svar: x[0], feil: f.map(y => y[0]), hint: "Finn det viktigste ordet i forklaringen. Hvilket svar handler om akkurat det?", losning: los }
    : { type: "valg", sp: `Hva betyr **${x[0]}**?`, svar: stor(x[1]), feil: f.map(y => stor(y[1])), hint: "Se om du kjenner igjen en del av ordet.", losning: los, hvis: Object.fromEntries(f.map(y => [stor(y[1]), `Det er «${y[0]}».`])) };
};
/* T = { sp: "Hvor hører dette til?", kurver: ["Tro", "Praksis"], hva: ["er noe kristne tror", …] (brukes i «Velg alle som …»), hint, ting: "…", fra: grad, utvalg: 3 (bare noen av kurvene om gangen), enkel: true (bare «hvilken» og sortering) } */
const sortO = (t0, n, r) => {
  let t = t0; if (t0.utvalg) { const v = r.trekk(t0.kurver.map((_, i) => i), t0.utvalg); t = { ...t0, kurver: v.map(i => t0.kurver[i]), hva: t0.hva && v.map(i => t0.hva[i]), ting: t0.ting.filter(x => v.includes(x.k)).map(x => ({ ...x, k: v.indexOf(x.k) })) }; }
  const l = n < 3 ? t.ting.filter(x => x.v < 2) : t.ting, m = t.kurver.length, hv = x => `«${x.t}»: **${t.kurver[x.k]}**${x.h ? ". " + punktum(x.h) : "."}`;
  const k = t.enkel || !t.hva ? r.av(["valg", "sorter"]) : r.av([["valg", "valg", "sorter"], ["valg", "sorter", "sorter"], ["sorter", "sorter", "alle"], ["sorter", "alle", "ut"], ["sorter", "alle", "ut", "ut"]][n - 1]);
  if (k === "valg") { const x = r.av(l); return { type: "valg", sp: `${t.sp}\n\n{lilla:${x.t}}`, valg: t.kurver, svar: t.kurver[x.k], hint: t.hint, losning: hv(x) }; }
  if (k === "alle") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), r.hel(2, 3)), b = r.trekk(l.filter(x => x.k !== i), 5 - a.length); return { type: "flervalg", sp: `Velg alle som **${t.hva[i]}**.`, riktige: a.map(x => x.t), feil: b.map(x => x.t), hint: t.hint, losning: [...a, ...b.slice(0, 1)].map(hv).join("\n") }; }
  if (k === "ut") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), 3), x = r.av(l.filter(y => y.k !== i)); if (a.length === 3) return { type: "valg", sp: `Tre av disse **${t.hva[i]}**. Hvilken passer **ikke** inn?`, svar: x.t, feil: a.map(y => y.t), hint: t.hint, losning: hv(x) }; }
  const ut = t.kurver.flatMap((_, i) => r.trekk(l.filter(x => x.k === i), 1)); for (const x of r.bland(l)) if (ut.length < Math.max(m + 1, n + 3) && !ut.includes(x)) ut.push(x);
  const g = ut.filter(x => x.h).slice(0, 3); return { type: "sorter", sp: t.sort || "Sorter i riktig kurv.", kurver: t.kurver, ting: r.bland(ut).map(x => [x.t, x.k]), hint: t.hint, losning: t.kurver.map((q, i) => `**${q}:** ${ut.filter(x => x.k === i).map(x => x.t).join(" · ")}`).join("\n") + (g.length ? "\n" + g.map(x => punktum(x.h)).join(" ") : "") };
};
const santO = (S, n, r) => { const l0 = S.filter(x => Math.abs(x.n - n) < 2), l = r.trekk(l0.length > 5 ? l0 : S.filter(x => Math.abs(x.n - n) < 3), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint: "Ta én påstand om gangen. Ett galt ord er nok til at den ikke stemmer.", losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const rekkeO = (K, n, r) => { const [, sp, l, hint, los] = r.av(K.filter(x => x[0].includes(n))), sv = D(l); return { type: "rekke", sp, svar: sv, hint, losning: `${los ? los + "\n" : ""}${sv.map((t, i) => `${i + 1}. ${punktum(t)}`).join("\n")}` }; };
const fyllO = (L, n, r) => { const [, tekst, los, hint] = r.av(L.filter(x => x[0].includes(n))); return { type: "fyll", sp: "Velg ordene som passer.", tekst, hint: hint || "Les hele setningen med hvert av ordene. Hvilket gir mening?", losning: `${tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${los ? "\n" + los : ""}` }; };
// Delene i en tegning: hva heter den, trykk på den, eller finn den ut fra en beskrivelse
const delO = (DL, n, r) => {
  const d = r.av(DL.filter(x => x.g.includes(n))), Bi = BILDER[d.b], l = d.k.split(" "), k = r.av(l), navn = x => Bi.deler[x][0].replace(/-\n/g, "").replace(/\n/g, " "), bes = x => (d.t && d.t[x]) || Bi.deler[x][3], form = r.av(d.former || (n < 2 ? ["navn", "trykk"] : n < 3 ? ["navn", "trykk", "besk", "besk"] : ["besk", "besk", "hva"]));
  const o = { ...ALT, anim: false, ...(d.o || {}) }, fas = { t: `**${stor(navn(k))}:** ${bes(k)}`, f: F.bilde(d.b, { ...o, lys: [k], navn: [k] }) }, hint = d.hint || "Se godt på hele tegningen først. Stryk delene du er sikker på at det ikke er.";
  if (form === "navn") return { type: "valg", sp: "Hva heter det som er merket med spørsmålstegn?", fig: F.bilde(d.b, { ...o, spor: k }), svar: navn(k), feil: r.trekk(l.filter(x => x !== k), 3).map(navn), hint, losning: fas };
  if (form === "hva") return { type: "valg", sp: "Hva passer til det som er merket med spørsmålstegn?", fig: F.bilde(d.b, { ...o, spor: k }), svar: bes(k), feil: r.trekk(l.filter(x => x !== k), n > 3 ? 3 : 2).map(bes), hint, losning: fas };
  return { type: "trykk", bilde: d.b, blant: l, svar: k, sp: form === "trykk" ? `Trykk på **${navn(k)}**.` : `Finn det som passer, og trykk på det.\n\n«${bes(k)}»`, hint, losning: fas, o };
};
// Sann når ingen strek på tidslinjen går tvers over teksten til et annet årstall (samme regnestykke som F.tidslinje)
const ren = (l, b = 420) => {
  const a = l[0][0], c = l[l.length - 1][0], luft = (c - a) * .06 || 5, X = v => 14 + (v - a + luft) / (c - a + 2 * luft) * (b - 28), rader = [], ut = [];
  for (const [v, t] of l) { const o = bryt(t, 17), br = Math.max(36, ...o.map(q => q.length * 7.4)), x = X(v), x0 = Math.max(2, Math.min(b - br - 2, x - br / 2)); let r = 0; while ((rader[r] || []).some(([p, q]) => x0 < q + 8 && x0 + br > p - 8)) r++; (rader[r] = rader[r] || []).push([x0, x0 + br]); ut.push({ x, x0, br, r, o: o.length }); }
  return !ut.some(s => ut.some(m => { if (m.r >= s.r) return false; const h = 22 + s.r * 60, ved = y => s.x + (s.x0 + s.br / 2 - s.x) * Math.min(1, y / h), i = y => ved(y) > m.x0 - 3 && ved(y) < m.x0 + m.br + 3; return i(22 + m.r * 60) || i(40 + m.r * 60 + m.o * 16); }));
};
const tidO = (H, n, r) => {
  const antall = n < 3 ? 3 : n < 5 ? 4 : 5, velg = k => { const l = []; for (const h of r.bland(H)) if (l.length < k && !l.some(y => y[0] === h[0])) l.push(h); return l.sort((a, b) => a[0] - b[0]); };
  let form = r.av(n < 3 ? ["aar", "rekke"] : ["rekke", "linje", "aar"]), l = velg(antall); if (form === "linje") { for (let i = 0; i < 60 && !ren(l); i++) l = velg(Math.max(3, antall - (i >> 4))); if (!ren(l)) form = "rekke"; }
  const fas = l.map(h => `**${aar(h[0])}:** ${punktum(h[2] || h[1])}`).join("\n");
  if (form === "rekke") return { type: "rekke", sp: "Hva skjedde først? Sett hendelsene i riktig rekkefølge.", svar: l.map(h => h[1]), hint: "Finn den eldste og den nyeste først. Tenk på hva som måtte skje før noe annet kunne skje.", losning: fas };
  const x = r.av(l), andre = [...new Set(H.map(h => h[0]).filter(a => !l.some(h => h[0] === a)))];
  if (form === "linje") return { type: "valg", sp: "Hvilket årstall mangler på tidslinjen?", fig: F.tidslinje(l.map(h => [h[0], h[1]]), { skjul: [x[0]] }), svar: aar(x[0]), feil: r.trekk(andre, 3).concat([x[0] - 47, x[0] + 56, x[0] - 113].filter(a => !H.some(h => h[0] === a))).slice(0, 3).map(aar), hint: x === l[0] ? "Svaret er tidligere enn alle årstallene du ser." : x === l[l.length - 1] ? "Svaret er senere enn alle årstallene du ser." : "Se på årstallene på hver side. Svaret ligger mellom dem.", losning: fas };
  return { type: "valg", sp: `Når skjedde dette?\n\n{lilla:${x[2] || x[1]}}`, svar: aar(x[0]), feil: r.trekk([...new Set(H.map(h => h[0]).filter(a => a !== x[0]))], 3).map(aar), hint: "Tenk på hva som skjedde før og etter. Stryk årstallene som er helt umulige.", losning: `${punktum(x[2] || x[1])} Det var i **${aar(x[0])}**.` };
};
// Trykk på et sted på kartet: P = [navn, bredde, lengde, hva som er spesielt med stedet, grad]
const stedO = (kart, P, n, r, valg = {}) => { const l = P.filter(p => p[4].includes(n)), p = r.av(l); return { type: "kart", kart, ...valg, punkt: r.bland(P).map(x => x.slice(0, 3)), svar: p[0], sp: n < 3 ? `Trykk på **${p[0]}**.` : `Hvilket sted er dette? Trykk på kartet.\n\n«${p[3]}»`, hint: n < 3 ? p[3] : "Finn først ut hva stedet heter. Tenk så på hvor det ligger.", losning: { t: `**${p[0]}:** ${p[3]}`, f: F.kart(kart, { ...valg, punkt: [p.slice(0, 3)] }) } }; };
/* Ferdighet av lister. E = egne oppgaver: [fra grad, til grad, vekt, (n, r) => oppgave]. RA = hurtigtrening: spørsmål # svar # feil|feil|feil */
const lag = TRINN => ({ Q, B, T = [], S, K, L, H, DEL, E = [], RA, vekt = 7, ...f }) => {
  const q = lesQ(Q), b = B && R(B), t = T.map(x => ({ ...x, ting: lesT(x.ting) })), s = S && lesS(S), k = K && R(K), fy = L && R(L), ra = RA && R(RA);
  ferdighet({ fag: "krle", trinn: TRINN, kap: "KRLE", ...f, ...(ra ? { rask: r => { const x = r.av(ra); return { q: x[0], svar: x[1], feil: r.trekk(D(x[2]), 3) }; } } : {}), oppgave(n, r) {
    const v = [[vekt, () => spmO(q, n, r)]]; if (b) v.push([[2.5, 2.2, 1.6, 1.2, .8][n - 1], () => begrepO(b, n, r)]); t.forEach(x => { if (n >= (x.fra || 1) && n <= (x.til || 5)) v.push([(x.vekt || 4) / (t.length > 1 ? 1.6 : 1.4), () => sortO(x, n, r)]); });
    if (s) v.push([[1, 1.6, 1.8, 1.8, 1.6][n - 1], () => santO(s, n, r)]); if (k && k.some(x => x[0].includes(n))) v.push([1.3, () => rekkeO(k, n, r)]); if (fy && fy.some(x => x[0].includes(n))) v.push([1.3, () => fyllO(fy, n, r)]);
    if (H) v.push([[1.2, 1.5, 1.8, 1.8, 1.5][n - 1], () => tidO(H, n, r)]); if (DEL && DEL.some(x => x.g.includes(n))) v.push([[3.2, 3, 2.2, 1.6, 1][n - 1], () => delO(DEL, n, r)]);
    E.forEach(([a, z, w, g]) => { if (n >= a && n <= z) v.push([w, () => g(n, r)]); });
    let p = r.hel(0, 9999) / 1e4 * v.reduce((a, x) => a + x[0], 0); for (const [w, g] of v) if ((p -= w) < 0) return g(); return v[0][1]();
  } });
};
const sjette = lag(6);

/* ============================== KRISTNE TROSSAMFUNN ============================== */
Object.assign(FIG, {
  tregrener: () => F.flyt(["Kirkene i øst og vest glir fra hverandre", "Delt rundt 1054: katolsk i vest og ortodoks i øst", "Protestantiske kirker skiller seg fra den katolske på 1500-tallet"]),
  kirketab: () => F.tabell([["", "Katolsk", "Ortodoks", "Luthersk"], ["Leder", "pave", "patriark", "biskop"], ["Dåp av", "barn", "barn", "barn"], ["I kirken", "helgener", "ikonvegg", "talerstol"], ["Gifte prester?", "som regel ikke", "ja", "ja"]]),
  frikirker: () => F.tabell([["Trossamfunn", "Kjent for"], ["pinsebevegelsen", "Den hellige ånd og livlig lovsang"], ["baptistene", "dåp av ungdom og voksne"], ["metodistene", "et liv i bønn og hjelp til andre"], ["Frelsesarmeen", "uniformer, musikk og sosialt arbeid"], ["adventistene", "hviledag på lørdag"]]),
  maria: () => F.kilde("Messen er på polsk klokka ni og på norsk klokka elleve. I benken min sitter det folk fra Filippinene, Vietnam og Bergen.", { slag: "intervju", hvem: "Maria, 12 år, katolikk", tenkt: true }),
  petros: () => F.kilde("Vi står nesten hele gudstjenesten. Mamma kysser ikonet når vi kommer inn. Påsken vår er ofte senere enn den i kalenderen på skolen.", { slag: "intervju", hvem: "Petros, 11 år, ortodoks", tenkt: true }),
  daniel: () => F.kilde("Jeg ble ikke døpt som baby, men velsignet. Da jeg var 14 år, ble jeg dyppet helt under vann. Jeg ville velge det selv.", { slag: "intervju", hvem: "Daniel, 15 år, baptist", tenkt: true }),
  ssbk: () => F.soyler([["Den norske kirke", 3430], ["Andre kristne", 391], ["Islam", 202], ["Livssyn", 159]], { over: true }),
  tidk: () => F.tidslinje([[1054, "Kirken deles i øst og vest"], [1517, "Reformasjonen begynner"], [1906, "Pinsebevegelsen til Norge"]], { skjul: [1054] })
});
sjette({
  id: "kr6-retninger", navn: "Kristne kirker side om side", ikon: "⛪", om: "Katolikker, ortodokse, lutheranere, pinsevenner og flere: hva er felles, og hva er ulikt?",
  forklar: () => [
    { t: "Det finnes over to milliarder kristne i verden, og de hører til i mange ulike kirker. Alle de store kirkene tror på **én Gud**, på **Jesus** som Guds sønn og på **Bibelen**. Men de feirer, leder og pynter ulikt. En kirke eller menighet kalles også et *trossamfunn*.", f: FIG.tregrener() },
    { t: "Den første store delingen regnes ofte fra **1054**, men kirkene i øst og vest hadde glidd fra hverandre lenge. I vest fikk vi den **katolske** kirken med paven i Roma, og i øst de **ortodokse** kirkene. Et ortodokst kirkerom har en vegg av ikoner foran alteret. Den heter *ikonostase*. Mange ortodokse bruker en eldre kalender, så påsken kan komme på en annen dato. Trykk deg rundt.", f: F.bilde("ortodoks", { utforsk: true }) },
    { t: "Den **katolske** kirken er den største av alle, og omtrent halvparten av verdens kristne hører til der. Katolikker har sju *sakramenter*, hellige handlinger. De ærer Maria og helgenene, men de *tilber* bare Gud. Sammenlign med rommet du så nettopp.", f: F.bilde("katolsk", { utforsk: true }) },
    { t: "De **protestantiske** kirkene kom med reformasjonen, som begynte i *1517*. Den norske kirke er *luthersk*. Den legger vekt på ordet, dåpen og nattverden, og den har to sakramenter. Kvinner kan bli prester og biskoper: *Ingrid Bjerkås* ble den første kvinnelige presten i 1961, og *Rosemarie Köhn* ble biskop i 1993.", f: FIG.kirketab() },
    { t: "Mange mindre kirker vokste fram fordi folk savnet noe. De som aldri har vært styrt av staten, kalles **frikirker**. Metodistene fikk sin første menighet i Norge i 1856. **Baptistene** mener at man skal være gammel nok til å velge dåpen selv. **Pinsebevegelsen** kom til Norge med T.B. Barratt i 1906. En *pinsevenn* legger ekstra vekt på Den hellige ånd, sang og bønn. **Frelsesarmeen** kom i 1888 og hjelper folk som har det vanskelig.", f: FIG.frikirker() },
    { t: "**Hvor mange er med?** Den norske kirke hadde litt over 3,4 millioner medlemmer ved årsskiftet 2025–2026. Andre kristne trossamfunn hadde rundt 391 000. Mange av dem er katolikker og ortodokse som har flyttet hit fra andre land. Søylene viser medlemmer i tusen (tall fra SSB). Husk: Å være medlem er ikke alltid det samme som å tro.", f: FIG.ssbk() },
    { t: "Kirkene har kriget mot hverandre før i tiden. I dag samarbeider de. Det kalles **økumenikk**. I Norges Kristne Råd sitter mange kirker ved samme bord. **Vanlig feil:** å si «kristne og katolikker». Katolikker *er* kristne! Si heller «katolikker og andre kristne».", f: F.bilde("samtale", { navn: true }) }
  ],
  DEL: [{ g: "123", b: "ortodoks", k: "ikonostase kors nattverd dorer lys" }, { g: "123", b: "katolsk", k: "krusifiks tabernakel skriftestol maria vievann" }, { g: "2", b: "kirke", k: "prekestol altering dopefont orgel" }],
  H: [[1054, "Kirken blir delt i øst og vest", "Kirken blir delt i en katolsk del i vest og en ortodoks del i øst"], [1517, "Luther skriver tesene", "Luther skriver tesene, og reformasjonen begynner"], [1856, "Metodistkirke i Norge", "Den første metodistmenigheten i Norge blir til i Sarpsborg"], [1888, "Frelsesarmeen til Norge", "Frelsesarmeen holder sitt første møte i Norge"], [1906, "Pinsebevegelsen til Norge", "Presten T.B. Barratt tar med seg pinsebevegelsen til Norge"], [1961, "Første kvinnelige prest", "Ingrid Bjerkås blir prest i Den norske kirke"], [1993, "Første kvinnelige biskop", "Rosemarie Köhn blir biskop på Hamar"]],
  B: `trossamfunn # gruppe av mennesker som deler en tro og er organisert sammen
katolsk # hører til kirken som blir ledet av paven
ortodoks # hører til de gamle kirkene i øst
protestantisk # hører til kirkene som kom etter reformasjonen
patriark # øverste biskop i en ortodoks kirke
ikonostase # vegg av ikoner foran alteret
sakrament # hellig handling, som dåp og nattverd
skriftestol # stedet der katolikker kan snakke med presten om det de angrer på
frikirke # kristen kirke som aldri har vært styrt av staten
økumenikk # samarbeid mellom ulike kirker
baptist # kristen som mener at bare de som velger det selv, skal døpes
pinsevenn # kristen som legger ekstra vekt på Den hellige ånd
Frelsesarmeen # kirke med uniformer, musikk og hjelpearbeid
helgen # et forbilde i troen som katolikker og ortodokse ærer`,
  Q: `1 # Hvem leder den katolske kirken? # Paven # En patriark ~ Patriarker leder ortodokse kirker.|Kongen ~ Kongen ledet før den lutherske kirken i Norge.|En general ~ Frelsesarmeen har en general som leder. # Han bor i Vatikanet i Roma. # Han bor i Roma.
1 # Hva kalles veggen med bilder i en **ortodoks** kirke? # Ikonostase # Altering ~ Alteringen er der folk kneler ved nattverd.|Prekestol ~ Fra prekestolen taler presten.|Tabernakel ~ Tabernaklet er et skap i katolske kirker. # Midt i veggen er de kongelige dørene. # Det første ordet i navnet er «ikon». # b:ortodoks
1 # Hvilken retning hører Den norske kirke til? # Luthersk # Katolsk ~ Det var den til 1537.|Ortodoks ~ Ortodokse kirker er størst i Øst-Europa.|Baptistisk ~ Baptister er en egen, mindre kirke. # Kirken følger tankene til Martin Luther fra reformasjonen. # Tenk på hva som skjedde i 1537.
1 # Hvilken kirke er kjent for **uniformer**, musikk og suppe til dem som trenger det? # Frelsesarmeen # Den ortodokse kirken|Pinsebevegelsen|Den katolske kirken # Den ble startet av William og Catherine Booth i London i 1865. # Navnet handler om en slags hær.
1 # Hva er en **frikirke**? # En kirke som aldri har vært statens # En kirke som er gratis å besøke|En kirke der alle har fri på søndager|En kirke som ligger ute i det fri # Baptister, metodister og pinsevenner er eksempler. # Fri fra hvem?
2 # Når ble kirken delt i en vestlig og en østlig del? # 1054 # 1349 ~ Da kom svartedauden til Norge.|1537 ~ Da ble Norge luthersk.|1814 ~ Da fikk Norge Grunnloven. # Paven i Roma og patriarken i Konstantinopel ble uenige om makt og lære. # Se på tidslinjen. Delingen kom nesten fem hundre år før reformasjonen. # tidk
2 # Hva er spesielt med dåpen hos **baptistene**? # Man velger den selv når man er stor nok # Man blir døpt på nytt hvert år|Man blir døpt av paven i Roma|Man bruker sand i stedet for vann # Spedbarn blir i stedet velsignet. Ordet baptist kommer av det greske ordet for å dyppe. # Hva sier navnet på den andre raden? # frikirker
2 # Hvor mange **sakramenter** har den katolske kirken? # Sju # To ~ Den lutherske kirken har to: dåp og nattverd.|Fem ~ Fem er antallet søyler i islam.|Tolv ~ Tolv var antallet disipler. # Dåp, konfirmasjon, nattverd, bot, sykesalving, prestevigsel og ekteskap. # Det er flere enn i den lutherske kirken.
2 # Hvem var den første kvinnen som ble prest i Den norske kirke? # Ingrid Bjerkås # Rosemarie Köhn ~ Hun ble den første kvinnelige biskopen i 1993.|Catherine Booth ~ Hun startet Frelsesarmeen sammen med mannen sin.|Hanna Winsnes ~ Hun skrev en kjent kokebok. # Hun ble ordinert i 1961 og ble prest på Senja. Mange var imot den gangen. # Det skjedde i 1961.
2 # Hva heter det når ulike kirker samarbeider? # Økumenikk # Økologi ~ Økologi handler om natur.|Økonomi ~ Økonomi handler om penger.|Reformasjon # Ordet kommer fra gresk og handler om hele den bebodde verden. # Ordet begynner på øku-.
2 # Hvorfor feirer mange ortodokse påsken på en **annen dato**? # De bruker en eldre kalender # De har glemt når påsken er|De vil ha fri lenger enn andre|De venter til snøen er borte # Kalenderen kalles den julianske. Noen år faller påsken likevel på samme dag. # Hva må man bruke for å regne ut en dato?
3 # Petros sier at moren **kysser ikonet**. Hva betyr det for mange ortodokse? # Hun hilser den som er på bildet # Hun tilber malingen og treet|Hun vasker ikonet for støv|Hun skal kjøpe det og prøver det # Mange sier at ikonet er som et vindu mot himmelen. Æren går til den som er avbildet. # Hvem er på bildet? # petros
3 # Hva kan vi lese ut av fortellingen til Maria om den **katolske kirken i Norge**? # Den samler folk fra mange land # Den er bare for folk fra Polen|Den har messe på bare ett språk|Den har ingen medlemmer i Bergen # Den katolske kirken i Norge har vokst mye de siste tiårene, særlig fordi mange har flyttet hit. # Hvem sitter i benken hennes? # maria
3 # Hvorfor ville Daniel vente med dåpen? # Han ville velge den selv # Han var redd for kaldt vann|Han hadde ikke råd til fest|Han var døpt en gang før # I kirker med barnedåp er tanken at Gud gir en gave til barnet, også før det kan velge. # Les den siste setningen. # daniel
3 # Katolikker sier at de **ærer** Maria, men **tilber** Gud. Hva er forskjellen? # Å ære er å vise respekt, å tilbe er bare for Gud # Å ære gjør man i kirken, å tilbe gjør man hjemme|Å ære er for barn, å tilbe er for voksne|Å ære er forbudt, å tilbe er tillatt # Man kan be Maria om å be for seg, slik man kan be en venn. # Hvem er Gud, og hvem er et forbilde?
3 # Se på tabellen. Hva har de tre kirkene **til felles**? # De døper barn # De har paven som leder|De har den samme pynten i kirken|De lar alle prester gifte seg når de vil # Mange tror at de er helt ulike, men dåpen er felles. Kirkene godtar som regel dåpen til hverandre. # Hvilken rad er mest lik? # kirketab
4 # Søylene viser medlemmer i tusen ved starten av 2026. Hvorfor er slike tall ikke et **sikkert mål** på hvor mange som tror? # Noen er medlem uten å tro, og andre tror uten å være medlem # Tallene er hemmelige og finnes ikke i noen bok|Alle i Norge er medlem av alle kirkene|Statistisk sentralbyrå teller bare menn og kvinner over 70 # Mange ble meldt inn som barn. SSB skriver selv at medlemstall ikke måler tro. # Kan man stå på en liste uten å mene noe om den? # ssbk
4 # Mange frikirker ble til fordi noen **savnet** noe i den store kirken. Hvilket mønster ligner det mest på? # Luther, som også ville forbedre kirken # Olav, som gjorde Norge kristent med makt|Snorre, som skrev ned gamle sagaer|Hypatia, som underviste i matematikk # Fornyere begynner ofte innenfor kirken. Når de ikke blir hørt, starter de noe nytt. # Hvem kjenner du som ville forbedre kirken han var i?
4 # Kirker er uenige om kvinner kan være prester. Hva er den mest **rettferdige** måten å skrive om det på? # Forklare hvordan hver side begrunner synet sitt # Bare skrive om den siden som er størst|Si at uenigheten ikke finnes|Skrive at katolikker ikke er ordentlige kristne # Den katolske kirken viser til at Jesus valgte tolv menn. Lutherske kirker viser til at alle er like for Gud. Det finnes også katolikker som ønsker en endring. # Hvordan får begge sider en ærlig sjanse?
4 # Hva er grunnen til at det står «katolikker **og andre** kristne» i en god fagtekst? # Katolikker er også kristne # Katolikker er ikke kristne|Det finnes bare to slags kristne|«Andre» betyr dem som ikke tror # Skriver man «kristne og katolikker», høres det ut som om katolikker er noe annet. # Er eple en frukt? Hva blir da «epler og frukt»?
5 # To kirker låner bygning av hverandre. Den ene vil dekke til et bilde av Maria. Hva er en **økumenisk** måte å løse det på? # Snakke om hva bildet betyr for hver av dem # La den som er sterkest, bestemme|Male over bildet når ingen ser på|Slutte å snakke med hverandre # Økumenikk betyr ikke at alle må bli like. Man prøver å forstå og finner en løsning begge kan leve med. # Hva er første skritt når noe betyr mye for noen?
5 # Hvilken påstand om kristendommen er **mest presis**? # De store kirkene deler mye, men er uenige om ledelse og skikker # Alle kirker er helt like, bare med ulike navn|Det finnes bare én ekte kirke, og resten er feil|Kristendom og katolsk tro er to ulike religioner # Den gir både det felles og det ulike, uten å dømme. # Hvilken setning ville både en katolikk og en pinsevenn kunne godta?
5 # Hvorfor kan man si at **innvandring** har gjort kristendommen i Norge mer mangfoldig? # Mange nye medlemmer er katolikker og ortodokse # Alle som flytter til Norge, blir lutheranere|Innvandrere har stengt de gamle kirkene|Kristendommen kom til Norge først i vår tid # Mange tenker mest på islam, men et stort antall av dem som flytter hit, er kristne fra blant annet Polen, Filippinene, Eritrea og Ukraina. # Hvor kom familiene til Maria og Petros fra?
5 # Hva er en **svakhet** ved å tegne kirkehistorien som tre bokser etter hverandre? # Den viser ikke alle de små kirkene og uenighetene # Den viser for mange detaljer på en gang|Den kan bare leses av prester|Den sier at det aldri har vært noen deling # En modell forenkler. I virkeligheten finnes tusenvis av kirker, og noen gamle kirker, som den koptiske, skilte seg ut enda før 1054. # Hva får du ikke se på figuren? # tregrener`,
  T: [{ sp: "Hvilken kirke passer dette best til?", kurver: ["Katolsk", "Ortodoks", "Luthersk"], hva: ["passer best til den katolske kirken", "passer best til en ortodoks kirke", "passer best til den lutherske kirken"], hint: "Pave og skriftestol, ikonvegg og patriark, eller Luther og prekestol?", ting: `0 # paven i Roma er leder
0 # skriftestol langs veggen
0 # sju sakramenter og messe
0 # tabernakel med en lampe som alltid brenner
0 # St. Olav domkirke i Oslo # # 2
1 # ikonostase foran alteret
1 # en patriark er leder
1 # kors med tre tverrstreker
1 # man står nesten hele gudstjenesten
1 # den eldre, julianske kalenderen # # 2
2 # Den norske kirke
2 # kvinner kan bli biskoper
2 # to sakramenter: dåp og nattverd
2 # katekismen som ble skrevet i Wittenberg` }, { fra: 2, vekt: 3, sp: "Hvilket trossamfunn er dette?", kurver: ["Baptistene", "Pinsebevegelsen", "Frelsesarmeen"], hva: ["passer til baptistene", "passer til pinsebevegelsen", "passer til Frelsesarmeen"], hint: "Navn etter dåpen, vekt på Den hellige ånd, eller uniform og hjelpearbeid?", ting: `0 # navnet betyr å dyppe
0 # den første menigheten ble startet i Amsterdam i 1609
0 # Martin Luther King jr. var prest i en slik kirke
0 # har navn etter måten de døper på
1 # legger ekstra vekt på Den hellige ånd
1 # kom til Norge med T.B. Barratt
1 # har navn etter en høytid femti dager etter påske
1 # begynte i Los Angeles i 1906
2 # medlemmene kan ha uniform
2 # samler inn penger i gryter før jul
2 # startet av William og Catherine Booth
2 # gir suppe og en seng til dem som trenger det` }, { fra: 1, til: 4, vekt: 2.5, sp: "Er dette felles for de store kirkene, eller er det noe de er uenige om?", kurver: ["Felles", "Uenige"], hva: ["er felles for de store kirkene", "er noe kirkene er uenige om"], hint: "Tenk på hva både en katolikk, en ortodoks og en lutheraner ville sagt ja til.", ting: `0 # troen på én Gud
0 # Jesus som Guds sønn
0 # Bibelen som hellig bok
0 # påsken som den største høytiden
0 # dåp med vann
0 # bønnen Fadervår
1 # om paven skal være leder for alle
1 # om kvinner kan være prester
1 # hvor mange sakramenter det er
1 # om man bør be Maria om forbønn
1 # om prester kan gifte seg` }],
  S: `1 # Katolikker er kristne. # Katolikker og kristne er to ulike religioner.
1 # Den norske kirke er luthersk. # Den norske kirke blir ledet av paven.
2 # Ortodokse kirker har ofte en ikonostase. # Ortodokse kirker har ingen bilder.
2 # Baptister døper ikke spedbarn. # Baptister døper bare spedbarn.
3 # Kirken ble delt i 1054. # Det har alltid vært mange ulike kirker, helt fra første dag.
3 # Katolikker ærer Maria. # Katolikker tror at Maria er en gud.
4 # Medlemstall måler ikke tro nøyaktig. # Alle medlemmer av en kirke tror på nøyaktig det samme.
4 # Kirkene samarbeider mer nå enn før. # Kirkene har sluttet å snakke med hverandre.
5 # Mange innvandrere til Norge er kristne. # Ingen innvandrere til Norge er kristne.
5 # Økumenikk betyr å samarbeide selv om man er uenig. # Økumenikk betyr at alle kirker må bli helt like.`,
  K: `245 # Sett hendelsene i rekkefølge fra eldst til nyest. # Kirken deles i øst og vest|Luther starter reformasjonen|Frelsesarmeen kommer til Norge|Pinsebevegelsen kommer til Norge|Den første kvinnen blir biskop i Norge # Delingen i øst og vest kom i 1054. # 1054, 1517, 1888, 1906 og 1993.`,
  L: `1 # Paven leder den [katolske|lutherske] kirken. Den norske kirke er [luthersk|ortodoks].
2 # I ortodokse kirker står det en vegg av [ikoner|orgelpiper]. Den kalles [ikonostase|skriftestol].
3 # I [1054|1814] ble kirken delt i en vestlig og en [østlig|nordlig] del.
4 # Kirker som aldri har vært styrt av staten, kalles [frikirker|statskirker]. Samarbeid mellom kirker heter [økumenikk|økonomi].
5 # Medlemstall viser hvor mange som er [registrert|troende], men ikke hva hver enkelt [tror|heter].`,
  E: [[1, 4, 1, (n, r) => {
    const P = [["Roma", 41.9, 12.5, "Her bor paven, som leder den katolske kirken."], ["Istanbul", 41.01, 28.98, "Byen het Konstantinopel. Her har en av de viktigste ortodokse patriarkene sitt sete."], ["London", 51.51, -0.13, "Her startet Frelsesarmeen i 1865."], ["Wittenberg", 51.87, 12.65, "Her begynte den lutherske reformasjonen."]].map(x => [...x, "1234"]);
    return stedO("europa", P, n, r, { utsnitt: [34, -10, 60, 36] });
  }]],
  RA: `Leder for katolikker # paven # patriarken|kongen|generalen
Vegg av ikoner # ikonostase # tabernakel|altering|minbar
Kirken delt # 1054 # 1517|1814|1349
Den norske kirke er # luthersk # ortodoks|katolsk|baptistisk
Uniform og gryte # Frelsesarmeen # pinsevenner|baptister|metodister
Voksendåp # baptister # katolikker|ortodokse|lutheranere
Den hellige ånd # pinsevenner # kvekere|adventister|humanister
Samarbeid # økumenikk # økonomi|økologi|misjon
Katolske sakramenter # sju # to|fem|ti
Lutherske sakramenter # to # sju|fem|ti
Første kvinnelige prest # Bjerkås # Köhn|Booth|Winsnes
Leder i øst # patriark # pave|rabbiner|imam`
});

/* ============================== MANGFOLD INNENFOR ============================== */
Object.assign(FIG, {
  grener: () => F.tabell([["Religion", "Noen retninger"], ["islam", "sunni, sjia"], ["jødedom", "ortodoks, konservativ, reform"], ["buddhisme", "theravada, mahayana, tibetansk"], ["hinduisme", "vishnuisme, shivaisme, shaktisme"], ["kristendom", "katolsk, ortodoks, protestantisk"]]),
  ssbm: () => F.soyler([["Islam", 202], ["Buddhisme", 23], ["Hinduisme", 15], ["Sikhisme", 5], ["Jødedom", 1]], { over: true }),
  aisha: () => F.kilde("Jeg bruker hijab, og det gjør ikke søsteren min. Begge ber vi. Folk spør meg oftere enn henne hva muslimer mener. Det kan jeg jo ikke svare på!", { slag: "intervju", hvem: "Aisha, 14 år", tenkt: true }),
  ulikejoder: () => F.kilde("Jeg spiser kosher og går i synagogen hver sabbat. Fetteren min tenner bare lys til hanukka. Vi er begge jøder.", { slag: "intervju", hvem: "Miriam, 13 år", tenkt: true }),
  gruppechat: () => F.chat([["Jon", "Buddhister spiser ikke kjøtt!"], ["Linh", "Jeg er buddhist og spiser kylling."], ["Jon", "Da er du ikke ordentlig buddhist."], ["Linh", "Det er ikke du som bestemmer."]]),
  uke: () => F.tabell([["Familien Ali", "I løpet av en vanlig uke"], ["mor", "ber fem ganger om dagen"], ["far", "ber på fredager"], ["storebror", "ber når han har det vanskelig"], ["bestemor", "ber og leser i Koranen hver kveld"]]),
  lag: () => F.flyt(["Religionen: det mange er enige om", "Retningen: for eksempel sunni eller reform", "Landet og familien: mat, musikk og språk", "Hvert menneske: det du selv tror og velger"]),
  overskrift: () => F.kilde("DETTE MENER MUSLIMENE OM JULEFERIEN", { slag: "Overskrift i en avis", hvem: "tre personer er intervjuet i saken", tenkt: true })
});
sjette({
  id: "kr6-mangfold", navn: "Mangfold i religionene", ikon: "🧩", om: "Hvorfor vi sier «mange» og ikke «alle», og hvilke retninger som finnes.",
  forklar: () => [
    { t: "Er alle elevene i klassen like? Nei. Slik er det med religioner også. **Mangfold** betyr at noe finnes i mange ulike former. Innenfor hver religion finnes det **retninger**, ulike land og familier, og til slutt hvert enkelt menneske. Tenk på det som lag på lag:", f: FIG.lag() },
    { t: "**Islam:** Mellom 85 og 90 av 100 muslimer er *sunni*, og de fleste andre er *sjia*. Delingen begynte med uenighet om hvem som skulle lede etter Muhammed. *Sufisme* finnes i begge og handler om å komme nær Gud, ofte med dikt, musikk og bønn. *Ahmadiyya* er en mindre gruppe med en stor moske på Furuset i Oslo. De regner seg selv som muslimer, men mange andre muslimer er uenige i det.", f: FIG.grener() },
    { t: "**Jødedom:** *Ortodokse* jøder følger de gamle reglene nøye. *Reformjøder* tilpasser flere av dem til vår tid og har kvinnelige rabbinere. *Konservative* er midt imellom. Mange jøder er *sekulære*, altså ikke religiøse, men holder på høytider, mat og historie. Synagogen i Oslo er ortodoks, men medlemmene lever på mange måter.", f: FIG.ulikejoder() },
    { t: "**Buddhisme:** *Theravada* er vanligst i Thailand og på Sri Lanka og legger vekt på munkene og de eldste tekstene. *Mahayana* er vanligst i Kina, Japan og Vietnam. Der hjelper *bodhisattvaer* andre på veien. *Tibetansk* buddhisme har lamaer og fargerike mandalaer.", f: F.bilde("kunst", { navn: true }) },
    { t: "**Religion og kultur** er flettet sammen. En muslim fra Indonesia og en fra Bosnia spiser ulik mat til id. En kristen fra Etiopia og en fra Voss synger helt forskjellig. Klær kan være religion, tradisjon eller bare noe man liker. Trykk på plaggene.", f: F.bilde("klaer", { utforsk: true }) },
    { t: "**Hvordan skrive riktig?** Bruk ord som *noen, mange, de fleste, ofte* og *i denne retningen*. Pass deg for *alle, aldri* og *egentlig*. Å gå fra noen få til alle heter å **generalisere**. Et forenklet bilde av en hel gruppe er en **stereotypi**. En person kan fortelle om *sitt* liv, men kan ikke svare for hundre millioner andre.", f: FIG.aisha() },
    { t: "**Husk:** Forskjellene *innenfor* en religion kan være større enn forskjellene *mellom* to religioner. **Vanlig feil:** å si at noen «ikke er en ordentlig» muslim, kristen eller buddhist fordi de lever annerledes enn du trodde. Det er ikke utenforstående som bestemmer det.", f: FIG.gruppechat() }
  ],
  DEL: [{ g: "123", b: "klaer", k: "hijab kippa turban alba kofte", former: ["besk", "trykk"], hint: "Hodeplagg eller drakt? Hvem bruker det?" }, { g: "12", b: "kunst", k: "mosaikk ikon mandala arabesk", former: ["besk", "trykk", "gruppe"] }],
  B: `retning # gruppe innenfor en religion som tenker likt om noe viktig
sunni # den største retningen i islam
sjia # den nest største retningen i islam
ahmadiyya # mindre gruppe med røtter i islam og en stor moske på Furuset
sufisme # mystisk tradisjon i islam med vekt på nærhet til Gud
theravada # den eldste buddhistiske retningen som finnes i dag, vanlig i Thailand
mahayana # stor retning i buddhismen, vanlig i Japan og Vietnam
bodhisattva # en som venter med nirvana for å hjelpe andre
reformjødedom # retning som tilpasser reglene til vår tid
generalisere # å si at noe gjelder alle ut fra noen få
stereotypi # et forenklet bilde av en hel gruppe
mangfold # at noe finnes i mange ulike former
lama # lærer i tibetansk buddhisme
sekulær # ikke-religiøs`,
  Q: `1 # Hva er den største retningen i **islam**? # Sunni # Sjia ~ Sjia er den nest største.|Reform ~ Reform er en retning i jødedommen.|Theravada ~ Theravada er en retning i buddhismen. # Mellom 85 og 90 av 100 muslimer er sunnimuslimer. # Den begynner på samme måte som den nest største.
1 # Hvilket ord gjør setningen riktigst? «… muslimer faster i ramadan.» # Mange # Alle ~ Noen er syke, små eller velger å la være.|Ingen ~ Det er jo svært mange som faster.|Bare # Ord som «mange» og «de fleste» gir plass til forskjeller. # Pass på ordet som ikke gir plass til unntak.
1 # Hvilken religion har retningene **theravada** og **mahayana**? # Buddhismen # Islam|Jødedommen|Sikhismen # Theravada er vanligst i Sør- og Sørøst-Asia, mahayana i Øst-Asia. # Se på den tredje raden under overskriften. # grener
1 # Hva betyr **mangfold**? # At noe finnes i mange former # At noe er helt likt overalt|At noe er brettet mange ganger|At noe er feil # Mangfold finnes i naturen, i klassen og i religionene. # Hør på begynnelsen av ordet.
1 # Miriam og fetteren hennes lever ulikt. Hva har de **felles**? # Begge er jøder # Begge spiser kosher|Begge går i synagogen hver uke|Begge er kristne # Man kan være jøde på mange måter. For noen handler det mest om tro, for andre om familie og historie. # Les den siste setningen. # ulikejoder
2 # Hva var **sunni** og **sjia** uenige om i begynnelsen? # Hvem som skulle lede etter Muhammed # Hvilken by som er hellig|Om det finnes én eller flere guder|Hvilket språk Koranen er skrevet på # Sjiamuslimene mente at lederen skulle være fra familien til Muhammed, og at Ali var den rette. # Det handlet om ledelse.
2 # Hva kjennetegner **reformjødedommen**? # Reglene tilpasses vår tid # Reglene følges nøyaktig som før|Man har byttet ut Toraen med Koranen|Man har ingen rabbinere i det hele tatt # Her kan kvinner bli rabbinere, og menn og kvinner sitter sammen. # Hva betyr det å reformere noe?
2 # Hva er en **stereotypi**? # Et forenklet bilde av en hel gruppe # Et musikkanlegg med to høyttalere|En ekte beskrivelse av ett menneske|En type skrift på en gammel plakat # «Alle nordmenn elsker å gå på ski» er en stereotypi. Mange gjør det, men langt fra alle. # Tenk på setninger som begynner med «Alle …».
2 # Hva er en **bodhisattva**? # En som hjelper andre før seg selv # En munk som aldri får snakke|Et tempel med sju etasjer|En fest når det er fullmåne # I mahayana er bodhisattvaen et stort forbilde i medfølelse. # Hva venter den med, for andres skyld?
2 # Søylene viser medlemmer i Norge i tusen, ved starten av 2026. Hvilken religion er størst **etter kristendommen**? # Islam # Buddhismen ~ Den hadde rundt 23 000 medlemmer.|Hinduismen ~ Den hadde rundt 15 000 medlemmer.|Jødedommen ~ Den hadde under tusen medlemmer. # Muslimske trossamfunn hadde rundt 202 000 medlemmer ved starten av 2026. # Finn den høyeste søylen. # ssbm
2 # Hva er en **lama** i religionsfaget? # En lærer i tibetansk buddhisme # Et dyr fra Sør-Amerika ~ Det finnes også, men det er noe annet!|Et teppe man ber på|En sang i moskeen # Den mest kjente er Dalai Lama. Han fikk Nobels fredspris i 1989. # Han som er mest kjent, har ordet i tittelen sin.
3 # Se på familien Ali. Hva er en **riktig** slutning? # De er muslimer på ulike måter # Bare bestemor er en ekte muslim|Far har sluttet å være muslim|Storebror ber mer enn moren # Selv i én familie er det forskjeller. Da må det være mange flere blant rundt to milliarder. # Finn ut hvor ofte hver av dem ber. # uke
3 # Aisha synes det er vanskelig å svare på hva «muslimer mener». **Hvorfor**? # Hun kan bare svare for seg selv # Hun har ikke lov til å si det|Hun har glemt hva hun mener|Hun er ikke muslim lenger # Ingen kan snakke for alle. Spør heller: Hva betyr dette for deg? # Hvor mange muslimer finnes det? # aisha
3 # Hva er **galt** med det Jon skriver først? # Han sier noe om alle ut fra det noen gjør # Han skriver med for små bokstaver|Han nevner et land som ikke finnes|Han sier at buddhister ikke er snille # Mange buddhister er vegetarianere, men langt fra alle. Det varierer med land og retning. # Hvilket lite ord mangler i setningen hans? # gruppechat
3 # Hvorfor feirer muslimer i ulike land **id** med ulik mat? # Kultur og religion er flettet sammen # Koranen har en egen meny for hvert land|De feirer egentlig helt ulike høytider|Maten blir bestemt av paven # Bønnen og gleden er felles, men maten kommer fra stedet og familien. # Hva er likt, og hva kommer fra stedet?
3 # Hva mener vi med «å **generalisere**»? # Å gå fra noen få til alle # Å være sjef i en hær|Å skrive for hånd|Å gjøre noe helt nytt # Av og til må vi generalisere for å forklare. Da må vi si at det finnes unntak. # «Naboen min er hyggelig, så alle naboer er hyggelige.» Hva skjedde der?
4 # Tre personer er intervjuet i avisen. Hva ville vært en **bedre** overskrift? # Tre muslimer om juleferien # Muslimene hater juleferien|Alle er enige om juleferien|Muslimene har endelig bestemt seg # Overskriften må ikke love mer enn saken holder. Tre personer kan ikke svare for alle. # Hvor mange har avisen snakket med? # overskrift
4 # Synagogen i Oslo er ortodoks, men mange av medlemmene lever ikke ortodokst. Hva kan være **grunnen**? # Den må fungere for alle jødene i byen # Medlemmene vet ikke hvor de går|Det er forbudt å være ortodoks i Norge|Ortodoks betyr at man ikke er religiøs # Det er få jøder i Norge. Når reglene følges nøye i synagogen, kan alle bruke den, også de strengeste. # Hvor mange jøder bor det i Norge?
4 # Hva er **farligst** med stereotypier? # Folk blir behandlet som en gruppe og ikke som seg selv # Det tar lang tid å skrive dem ned|De gjør at vi husker for mange detaljer|De kan bare brukes om folk i andre land # Under andre verdenskrig ble stereotypier om jøder brukt til å forsvare forferdelige overgrep. # Hva forsvinner når man bare ser gruppen?
4 # Hva er forskjellen på å spørre «Hva mener **dere**?» og «Hva mener **du**?» # Den ene gjør personen til talsperson for en gruppe # Den ene er på bokmål og den andre på nynorsk|Den ene er mye høfligere enn den andre|Det er ingen forskjell, for alle mener det samme # Med «du» får personen svare for seg selv. Det er både mer rettferdig og mer interessant. # Hvem må svare for hvem?
4 # «Forskjellene innenfor kan være større enn forskjellene mellom.» Hvilket **eksempel** passer? # En reformjøde og en liberal kristen kan ligne mer enn to jøder # Alle jøder ligner hverandre og ingen kristne|En kristen og en muslim kan aldri være enige|To mennesker fra samme by har alltid samme tro # De to kan for eksempel være enige om likestilling og hvordan gamle tekster skal leses. # Finn et eksempel der to fra ulike religioner er mer like enn to fra samme.
5 # En forsker spør hundre muslimer i én by. Hva kan hun **si** etterpå? # Noe om hva mange der svarte # Hva alle muslimer i verden mener|Hva som er riktig tolkning av Koranen|Ingenting, for hundre er for få # Resultatet gjelder dem hun spurte. For å si mer må hun spørre flere og på flere steder. # Hvem har hun spurt, og hvem har hun ikke spurt?
5 # Hvorfor kan det også være **feil** å si at alt er så ulikt at vi ikke kan si noe om en religion? # Mye er felles, som tekster og høytider # Da blir læreboka for kort og billig|Da må alle få den samme troen|Da kan ingen lenger skifte religion # Vi trenger både det felles og det ulike. Nesten alle muslimer regner Koranen som hellig. # Finnes det noe nesten alle i en religion deler?
5 # Lag en regel for klassen: Hva er den **beste**? # Vi sier hvem det gjelder, og hvor mange # Vi snakker aldri om religion på skolen|Vi lar den som er religiøs, svare på alt|Vi sier «alle» så setningen blir enkel # «I følge SSB …», «mange i denne retningen …» og «for henne betyr det …» er presise måter å begynne på. # Hvilken regel gir presise setninger uten å stenge munnen på noen?
5 # Søylene viser medlemmer i tusen. Medlemstallet for jødedom i Norge er under tusen. Hvorfor kan tallet på **jøder** likevel være høyere? # Ikke alle er medlem av et trossamfunn # Statistikken er laget for hundre år siden|Barn under femten blir telt to ganger|Tallet er i kilo og ikke i personer # Man kan være jøde gjennom familie og historie uten å være medlem. SSB teller bare medlemmer. # Hvem blir telt i en medlemsliste? # ssbm`,
  T: [{ sp: "Hvilken religion hører retningen eller ordet til?", kurver: ["Islam", "Jødedom", "Buddhisme"], hva: ["hører til islam", "hører til jødedommen", "hører til buddhismen"], hint: "Tenk på moske, synagoge og tempel. Hvor passer ordet?", ting: `0 # sunni
0 # sjia
0 # fredagsbønn med en imam
0 # sufisme
0 # hun er imam # Noen få steder leder også kvinner bønnen # 2
1 # reform
1 # hun er rabbiner
1 # konservative menigheter
1 # Det Mosaiske Trossamfund i Oslo
2 # theravada
2 # mahayana
2 # en lama fra Tibet
2 # bodhisattva
2 # zen # Zen er en retning i Japan med mye meditasjon # 2` }, { vekt: 4, sp: "Er setningen presis, eller er den en generalisering?", kurver: ["Presis", "Generalisering"], hva: ["er presis", "er en generalisering"], hint: "Let etter ord som «alle», «aldri» og «egentlig». Eller mangler det et lite ord som «mange»?", ting: `0 # «Mange hinduer er vegetarianere.»
0 # «Noen kristne faster før påske.»
0 # «I denne synagogen sitter menn og kvinner hver for seg.»
0 # «De fleste muslimer er sunnimuslimer.»
0 # «For Aisha er hijaben viktig.»
0 # «Ifølge SSB er det over to hundre tusen medlemmer i muslimske trossamfunn i Norge.»
1 # «Buddhister blir aldri sinte.»
1 # «Alle katolikker er enige med paven.»
1 # «Samer er flinke med reinsdyr.»
1 # «Jøder liker ikke skinke.»
1 # «En ekte hindu spiser ikke kjøtt.»
1 # «Kristne går i kirken hver søndag.»
1 # «Humanister bryr seg bare om seg selv.»` }],
  S: `1 # Det finnes flere retninger i islam. # Alle muslimer er sunnimuslimer.
1 # Mange buddhister bor i Asia. # Alle buddhister er munker.
2 # Reformjøder kan ha kvinnelige rabbinere. # Reformjøder har ingen rabbinere.
2 # Theravada er en retning i buddhismen. # Theravada er en retning i kristendommen.
3 # To fra samme familie kan tro ulikt. # Alle i en familie tror nøyaktig det samme.
3 # En person kan bare svare for seg selv. # En person kan svare for hele religionen sin.
4 # Kultur og religion er ofte flettet sammen. # Alt religiøse mennesker gjør, kommer fra en hellig bok.
4 # Overskrifter kan gi et galt bilde. # Overskrifter er alltid presise.
5 # Vi kan si noe felles om en religion og likevel ta med forskjeller. # Ingenting er felles for folk i samme religion.
5 # Medlemstall er ikke det samme som antall troende. # Medlemstall viser nøyaktig hvor mange som tror.`,
  K: `345 # Du skal skrive om en religion. Sett arbeidet i rekkefølge. # Velg et spørsmål|Finn flere kilder fra ulike retninger|Noter hva som er felles, og hva som er ulikt|Skriv med ord som «mange» og «noen»|La en annen sjekke om det er rettferdig # Du må vite hva du lurer på før du leter. # Å la andre lese er lurt, særlig en som kjenner religionen innenfra.`,
  L: `1 # De fleste muslimer er [sunnimuslimer|sjiamuslimer]. Den nest største retningen er [sjia|reform].
2 # I [reformjødedommen|ortodoks jødedom] er mange regler tilpasset vår tid. Der kan [kvinner|bare menn] bli rabbinere.
3 # Et forenklet bilde av en hel gruppe kalles en [stereotypi|bodhisattva]. Da glemmer man [enkeltmennesket|landkartet].
45 # Å gå fra noen få til alle kalles å [generalisere|meditere]. Derfor bruker vi heller ord som [mange|alle].`,
  RA: `Største i islam # sunni # sjia|reform|mahayana
Nest størst i islam # sjia # sunni|zen|theravada
Reform hører til # jødedom # islam|buddhisme|sikhisme
Theravada hører til # buddhisme # islam|jødedom|hinduisme
Vanlig i Thailand # theravada # sunni|reform|ahmadiyya
Lærer i Tibet # lama # imam|rabbi|pave
Hjelper andre først # bodhisattva # rabbiner|noaide|patriark
Fra noen til alle # generalisere # meditere|konfirmere|reformere
Forenklet bilde # stereotypi # ikon|mandala|arabesk
Bedre enn «alle» # mange # aldri|alltid|ingen
Mystikk i islam # sufisme # zen|shaktisme|økumenikk
Ikke-religiøs # sekulær # ortodoks|sjia|konservativ`
});

/* ============================== FAMILIE, KJØNN OG SAMLIV ============================== */
Object.assign(FIG, {
  konvensjon: () => F.kilde("Barn har rett til å si det de mener, og bli hørt. Barnets beste skal være viktig når voksne bestemmer.", { slag: "Barnekonvensjonen", hvem: "fra artikkel 3 og 12, fritt gjenfortalt", naar: "1989" }),
  tresyn: () => F.tabell([["", "Tradisjonelt syn", "Liberalt syn"], ["Hjemme", "mor og far har ulike oppgaver", "man deler etter hva som passer"], ["Ekteskap", "mellom mann og kvinne", "mellom to voksne som vil det"], ["Grunn", "slik er tekstene forstått før", "tekstene må forstås i vår tid"]]),
  sofia: () => F.kilde("Hos oss er søndagen hellig. Da spiser vi sammen, og ingen får ha telefon ved bordet. Jeg klager, men jeg liker det egentlig.", { slag: "intervju", hvem: "Sofia, 12 år, katolikk", tenkt: true }),
  bilal: () => F.kilde("Hjemme hos oss lager pappa maten i ramadan. Han sier at profeten også hjalp til i huset.", { slag: "intervju", hvem: "Bilal, 11 år, muslim", tenkt: true }),
  emma: () => F.kilde("Jeg har to mammaer. Da jeg ble født, hadde vi navnefest. Den ene mammaen min er kristen, og den andre er humanist.", { slag: "intervju", hvem: "Emma, 12 år", tenkt: true }),
  hode: () => F.kilde("Hedre din far og din mor.", { slag: "Fra de ti bud", hvem: "felles for jøder og kristne" }),
  vigsel17: () => F.tidslinje([[1972, "Slutt på straff for homofile menn"], [1993, "Partnerskap blir lov"], [2009, "Ekteskap"], [2017, "Vigsel i kirken"]])
});
sjette({
  id: "kr6-familiesyn", navn: "Familie, kjønn og samliv", ikon: "👪", om: "Ulike familier og ulike syn, i og utenfor religionene, og rettighetene som gjelder alle.",
  forklar: () => [
    { t: "En **familie** er mennesker som hører sammen og tar vare på hverandre. Noen bor med mamma og pappa, noen med én, noen med to mammaer eller pappaer, og noen har fosterfamilie. Trykk deg rundt. Finner du en familie som ligner din, eller en vennens?", f: F.bilde("familier", { utforsk: true }) },
    { t: "Alle de store religionene er opptatt av familien. I de ti bud står det at man skal **hedre** foreldrene sine. I islam er det en plikt å ta vare på gamle foreldre, og i hinduismen ærer man de eldre. Humanister legger vekt på at omsorgen kommer av kjærlighet og ansvar.", f: FIG.hode() },
    { t: "Hvem gjør hva hjemme? Noen mener at **menn og kvinner** har ulike oppgaver, og viser til gamle tekster. Andre mener at man skal dele likt, og de finnes også i alle religioner. Et *tradisjonelt* syn holder på det gamle. Et *liberalt* syn vil tilpasse det til vår tid. Mange er midt imellom. Forventninger til hvordan jenter og gutter skal være, kalles *kjønnsroller*. **Likestilling** betyr at alle kjønn har de samme mulighetene.", f: FIG.tresyn() },
    { t: "**Samliv:** Noen gifter seg, noen er samboere, og noen lever alene. Før 1972 kunne menn i Norge bli straffet for å ha et forhold til en annen mann. Nå kan to av samme kjønn gifte seg, og siden 2017 kan de også gjøre det i Den norske kirke. Noen andre trossamfunn sier nei, og innenfor dem finnes det mange meninger. Skeive finnes i alle religioner og livssyn.", f: FIG.vigsel17() },
    { t: "I noen familier *foreslår* foreldrene hvem man kan gifte seg med. Det kalles **arrangert ekteskap**, og de unge kan si nei. Får man ikke si nei, er det **tvang**. Tvangsekteskap er forbudt i Norge, og alle de store religionene har ledere som sier klart fra mot det.", f: F.bilde("samtale", { navn: true }) },
    { t: "Uansett hva familien tror på, har **barn** rettigheter. FNs *barnekonvensjon* sier at barn skal høres, få gå på skole og være trygge. Ingen har lov til å slå eller tvinge et barn. Skjer det, er det aldri din skyld. Da kan du ringe *Alarmtelefonen* på **116 111**, hele døgnet.", f: FIG.konvensjon() },
    { t: "**Husk:** Folk kan være uenige om familie og likevel vise hverandre respekt. Men menneskerettighetene gjelder alle. **Vanlig feil:** å tro at alle i en religion mener det samme om kjønn og ekteskap, eller å blande arrangert ekteskap med tvang.", f: FIG.emma() }
  ],
  DEL: [{ g: "12", b: "familier", k: "morfar mammaer pappaer alene storfamilie tohjem", former: ["navn", "trykk", "besk"] }],
  B: `familie # mennesker som hører sammen og tar vare på hverandre
samliv # måten voksne lever sammen på
samboere # to som bor sammen som par uten å være gift
ekteskap # avtale mellom to voksne om å leve sammen, godkjent ved lov
arrangert ekteskap # foreldrene foreslår, men de unge kan si nei
tvangsekteskap # en blir presset til å gifte seg, og det er forbudt
likestilling # at alle kjønn har de samme mulighetene
kjønnsroller # forventninger til hvordan jenter og gutter skal være
Barnekonvensjonen # avtalen om barns rettigheter i FN
omsorg # å ta vare på noen
tradisjonelt syn # vil holde på det som har vært vanlig før
liberalt syn # vil tilpasse regler til tiden vi lever i
skeiv # fellesord for blant andre homofile, bifile og transpersoner`,
  Q: `1 # Hva er **mest** viktig for at noen skal kalles en familie? # At de hører sammen og tar vare på hverandre # At de er minst fire personer|At de ligner på hverandre i ansiktet|At de bor i et stort hus # Familier kan være store, små, nye og gamle. # Hva gjør en familie for hverandre? # b:familier
1 # Hva heter FNs avtale om barns rettigheter? # Barnekonvensjonen # Grunnloven ~ Det er den norske loven fra 1814.|Katekismen ~ Det er en bok om kristen tro.|De ti bud ~ De står i Bibelen og Toraen. # Den ble vedtatt i 1989, og Norge sluttet seg til i 1991. # Navnet forteller hvem den er for.
1 # Hva kalles to som bor sammen som par **uten** å være gift? # Samboere # Naboer|Ektefeller|Forlovere # Mange i Norge er samboere, noen for alltid og noen til de gifter seg. # De bor sammen.
1 # Hva handler **likestilling** om? # At alle kjønn har like muligheter # At alle må gå med like klær|At alle må gjøre de samme tingene|At man skal stå stille på linje # Det betyr ikke at alle er like, men at ingen blir stengt ute på grunn av kjønn. # Hva skal være likt: menneskene eller mulighetene?
1 # Hvilket nummer kan barn ringe hvis noen gjør dem vondt eller de er utrygge hjemme? # 116 111 # 110 ~ Det er brannvesenet.|113 ~ Det er ambulansen.|911 ~ Det er nødnummeret i USA. # Alarmtelefonen for barn og unge er gratis og åpen hele døgnet. Er det akutt fare, ringer du politiet på 112. # Nummeret har mange ettall.
2 # Hva er forskjellen på **arrangert** ekteskap og **tvang**? # Om man fritt kan si nei # Om bryllupet er stort eller lite|Om man gifter seg i en kirke eller ikke|Om foreldrene kjenner hverandre fra før # Foreldrene kan foreslå, men de to som skal gifte seg, må bestemme selv. # Hvem har det siste ordet?
2 # Hvilken setning står i **de ti bud**? # Hedre din far og din mor # Alle barn skal ha eget rom|Den eldste bestemmer alltid|Vi fordeler husarbeidet likt # Budet er felles for jøder og kristne, og lignende råd finnes i islam. # Hva heter det å vise stor respekt? # hode
2 # Hva kan to av **samme kjønn** gjøre i Den norske kirke siden 2017? # Gifte seg # Synge i kor ~ Det kunne alle gjøre før også.|Bli døpt på nytt ~ Man blir bare døpt én gang.|Stemme ved valg ~ Det handler ikke om kjønn. # Prester som er uenige, kan la være å gjøre det selv, men kirken skal ha et tilbud. # Hva er det siste punktet på linjen? # vigsel17
2 # Hva sier Barnekonvensjonen om det **barn mener**? # De skal bli hørt # De skal alltid få det som de vil|De må vente til de er atten|De kan bare si det til en lærer # Voksne har fremdeles ansvaret, men de må lytte og ta meningen på alvor. # Les den første setningen. # konvensjon
2 # Hva er **kjønnsroller**? # Forventninger til jenter og gutter # Roller i et skuespill på skolen|Navn på ulike familier|Regler i Grunnloven fra 1814 # Forventningene er ulike i ulike land og tider. For hundre år siden kunne få tenke seg en pappa hjemme med baby. # Tenk på setningen «Gutter gråter ikke».
2 # Hvem har lov til å **slå** et barn i Norge? # Ingen # Bare foreldrene|Bare en trener|Bare en besteforelder # Loven gjelder alle, uansett hvilken religion eller kultur familien har. # Tenk på det barn har rett til.
3 # Bilal forteller hvem som lager maten. Hvordan **begrunner** faren det? # Med et forbilde i religionen # Med en lov fra Stortinget|Med at han taper hvis han lar være|Med at mor ikke kan lage mat # Den samme religionen kan brukes til å begrunne ulike måter å dele arbeidet på. # Hvem viser han til? # bilal
3 # Emma har to mammaer med ulike livssyn. Hva kan **navnefesten** fortelle oss? # At de fant noe begge kunne være med på # At bare den ene fikk bestemme|At kristne ikke får komme på fest|At barnet må velge livssyn med en gang # Mange familier er satt sammen av flere tradisjoner og finner sine egne løsninger. # Hvilken feiring passer når de to tror ulikt? # emma
3 # Sofia sier at hun klager, men liker det. Hva tror du regelen **gjør** for familien? # Gir dem tid sammen # Sparer dem for penger til strøm|Straffer henne for noe hun har gjort|Gjør at de slipper å gå i kirken # Mange religiøse skikker handler også om fellesskap. # Hva skjer når alle legger bort telefonen? # sofia
3 # To kristne leser de samme tekstene, men er **uenige** om likekjønnet ekteskap. Hvordan kan det skje? # De tolker tekstene ulikt # De har ikke samme mor og far|Den ene har lest en bok fra islam|Tekstene skifter ord hvert år # Den ene legger mest vekt på enkelte vers, den andre på budet om å elske. # Hva gjør man når man skal forstå en gammel tekst?
3 # Hvorfor er det **feil** å si at «i islam er det mor som lager mat»? # Det varierer fra familie til familie # Det er bare imamen som lager mat|Muslimer spiser aldri middag hjemme|Det står i loven at far må gjøre det # Hvem som gjør hva, kommer ofte an på land, tid og hva folk selv velger. # Hva forteller Bilal? # bilal
4 # En bestemor sier: «Jeg vil at du gifter deg med en som deler troen vår.» Hva gjør dette til et **ønske** og ikke tvang? # At barnebarnet kan velge noe annet uten straff # At hun sier det med lav og rolig stemme|At hun er eldre enn seksti år|At hun har gitt barnebarnet en gave # Grensen går der noen blir truet, straffet eller mister friheten til å si nei. # Hva skjer hvis svaret er nei?
4 # Hvilket argument bygger på **tradisjon**? # Slik har familien vår alltid gjort det # Forskning viser at barn trenger trygghet|Barnekonvensjonen gir barn rett til å bli hørt|Alle får det bedre hvis vi deler arbeidet # Tradisjon kan gi trygghet, men at noe er gammelt, er ikke alene nok til å gjøre det rett. # Hvilket av dem viser bakover i tid?
4 # Hva er det **sterkeste** argumentet for at staten skal ha en ekteskapslov som er lik for alle? # Loven skal gjelde borgere, ikke én tro # Alle religioner har den samme vigselen|Prester vil gjerne slippe å jobbe|Ekteskap er en oppfinnelse fra 1814 # Trossamfunn kan ha sine egne regler for vigsel, men staten må behandle folk likt. Ikke alle er enige i hvor grensen skal gå. # Hvem er staten til for?
4 # Hvordan kan man **balansere** disse to: et trossamfunn vil bestemme egne regler, og et medlem vil bli behandlet likt? # Folk må fritt kunne melde seg ut og si fra # Medlemmet må tie stille for husfreden|Trossamfunnet må legges ned med en gang|Man må kaste mynt om hvem som har rett # Religionsfrihet gjelder både gruppen og den enkelte. Ingen kan bli holdt igjen med tvang. # Hvem sin frihet er det snakk om?
4 # I tabellen begrunner de to synene seg ulikt. Hva er de egentlig uenige om? # Hvordan gamle tekster skal brukes i dag # Hvem som skrev tekstene først|Om familier bør være glad i hverandre|Om det finnes religioner i verden # Begge kan mene at familien er viktig og bygge på de samme tekstene. # Se på den nederste raden. # tresyn
5 # «Barn har rettigheter, men foreldre bestemmer.» Hvordan kan **begge deler** være sant? # Foreldre bestemmer innenfor det som er best for barnet # Foreldre bestemmer på hverdager og barn i helgene|Rettighetene gjelder bare når foreldrene er borte|Rettighetene er bare forslag som ingen må følge # Foreldre har ansvar og må bestemme mye. Men de kan ikke bryte rettighetene til barnet. # Hva setter grensen for hva foreldre kan bestemme? # konvensjon
5 # Hvilket spørsmål viser mest **respekt** når en venn forteller om familien sin? # Hva liker du best med familien din? # Hvem av dem er den ekte moren din?|Hvorfor er dere ikke en vanlig familie?|Er det ikke egentlig litt feil å bo sånn? # Et respektfullt spørsmål dømmer ikke og lar vennen velge hva som blir fortalt. # Hvilket spørsmål ville du selv likt å få?
5 # For hundre år siden var det uvanlig med kvinnelige prester og pappaer i permisjon. Hva kan vi **lære** av det? # Det som virker selvsagt, kan forandre seg # Alt var mye bedre før i tiden|Alt var mye verre før i tiden|Folk før i tiden tenkte aldri på familien # Synet på kjønn endrer seg også innenfor religionene, og ofte i ulik fart. # Hva var vanlig da, og hva er vanlig nå?
5 # Fire elever sier hva de mener om familie. Hvem bruker **menneskerettighetene** som grunn? # Ada: «Alle har rett til å velge ektefelle selv.» # Bo: «Bibelen sier at vi skal hedre foreldre.»|Cem: «Vi blir lykkeligst når vi er sammen.»|Dina: «Sånn har det alltid vært hos oss.» # Verdenserklæringen artikkel 16 sier at ekteskap bare kan inngås når begge vil det fritt. # Hvem bruker ordet rett?`,
  T: [{ sp: "Er dette arrangert ekteskap, tvang eller fritt valg uten hjelp?", kurver: ["Fritt valg", "Arrangert", "Tvang"], hva: ["er et helt fritt valg", "er arrangert ekteskap", "er tvang"], hint: "Hvem foreslo? Og kan man trygt si nei?", ting: `0 # to som traff hverandre på jobben, bestemmer seg for å gifte seg
0 # et par fra samme by vil være samboere først og så gifte seg
0 # to venner blir kjærester og frir til hverandre
1 # foreldrene foreslår noen, og de to blir kjent og sier ja
1 # en tante inviterer to familier på te, og alle kan si nei
1 # moren viser et bilde, og datteren sier: «Nei takk», og det er greit
2 # en person får beskjed om at familien vil kutte ham ut hvis han sier nei
2 # noen tar passet fra en ung kvinne til hun sier ja
2 # noen blir truet med straff hvis de ikke gifter seg
2 # en ung person blir sendt til utlandet for å gifte seg mot sin vilje` }, { fra: 2, vekt: 4, sp: "Hvilken begrunnelse bruker personen?", kurver: ["Hellig tekst", "Tradisjon", "Rettigheter", "Følger"], utvalg: 3, hva: ["viser til en hellig tekst", "viser til tradisjon", "viser til rettigheter", "viser til følgene"], hint: "Viser personen til en bok, til det som er vanlig, til det alle har krav på, eller til hva som vil skje?", ting: `0 # «Det står i Bibelen at vi skal hedre foreldrene våre.»
0 # «I Koranen står det at man skal være god mot foreldrene.»
0 # «Vi følger budet i Toraen.»
1 # «Bestemor gjorde det slik, og det gjør vi også.»
1 # «I familien vår har den eldste alltid holdt talen.»
1 # «Sånn har bryllup vært her i bygda i alle år.»
2 # «Barn har krav på å bli hørt.»
2 # «Alle må få velge fritt hvem de gifter seg med.»
2 # «Loven sier at ingen kan slå et barn.»
3 # «Alle blir mindre slitne hvis vi deler på husarbeidet.»
3 # «Hvis vi krangler, sover lillesøster dårlig.»
3 # «Når vi spiser sammen, får vi et bedre forhold.»` }],
  S: `1 # Familier kan se ulike ut. # Alle familier har to voksne og to barn.
1 # Barn har rettigheter. # Bare voksne har rettigheter.
2 # Tvangsekteskap er forbudt i Norge. # Tvangsekteskap er lov når foreldrene er enige.
2 # I et arrangert ekteskap kan man si nei. # Arrangert ekteskap og tvang er det samme.
3 # Folk i samme religion kan være uenige om ekteskap. # Alle i samme religion er enige om ekteskap.
3 # Noen foreldre er samboere. # Alle foreldre er gift.
4 # Synet på kjønn har endret seg over tid. # Synet på kjønn har alltid vært det samme.
4 # Skeive finnes i alle religioner og livssyn. # Skeive finnes bare blant folk uten religion.
5 # Foreldre bestemmer mye, men ikke alt. # Foreldre kan bestemme hvem barna må gifte seg med.
5 # Religionsfriheten gjelder også dem som vil ut av et trossamfunn. # Et trossamfunn kan nekte folk å melde seg ut.`,
  K: `2345 # En venn forteller at han blir tvunget til noe hjemme. Sett i rekkefølge hva du kan gjøre. # Lytt uten å avbryte|Si at det ikke er hans skyld|Bli enige om en voksen dere stoler på|Gå sammen og fortell det|Følg med på hvordan han har det etterpå # Først må han få fortelle. # Du skal ikke ordne opp alene. En lærer, en helsesykepleier eller Alarmtelefonen 116 111 kan hjelpe.`,
  L: `1 # En familie er mennesker som [hører sammen|er like gamle] og tar vare på hverandre.
2 # Når foreldrene foreslår, og de unge kan si [nei|noe morsomt], kalles det [arrangert ekteskap|tvangsekteskap].
3 # Et [tradisjonelt|liberalt] syn vil holde på det gamle. Et [liberalt|tradisjonelt] syn vil tilpasse det til vår tid.
45 # Barnekonvensjonen sier at barn skal bli [hørt|overhørt]. Religionsfrihet betyr at man også kan [melde seg ut|tvinge andre].`
});

/* ============================== FORBILDER ============================== */
Object.assign(FIG, {
  king: () => F.kilde("Jeg har en drøm om at mine fire små barn en dag skal leve i et land der de ikke blir dømt etter hudfargen, men etter hvem de er.", { slag: "Fra en tale, fritt oversatt", hvem: "Martin Luther King jr.", naar: "1963" }),
  hillel: () => F.kilde("Er jeg ikke for meg selv, hvem er da for meg? Er jeg bare for meg selv, hva er jeg da? Og hvis ikke nå, når?", { slag: "Fra Fedrenes ord", hvem: "rabbi Hillel", naar: "for omtrent 2000 år siden" }),
  konfu: () => F.kilde("Å gjøre en feil og ikke rette den, det er den virkelige feilen.", { slag: "Fra samtalene til Konfucius, fritt oversatt" }),
  malalaf: () => F.tidslinje([[1997, "Født i Pakistan"], [2009, "Skriver blogg om skolen"], [2014, "Får fredsprisen"]]),
  nansenf: () => F.kilde("Hundretusener var på flukt uten papirer. Fridtjof Nansen fikk laget et pass som mange land godtok. Slik kunne flyktningene reise videre og få arbeid.", { slag: "Fra historien", naar: "1922" }),
  ideer: () => F.tabell([["Person", "Viktig idé"], ["Jesus", "elsk også fienden"], ["Buddha", "vis medfølelse, og unngå ytterpunkter"], ["Muhammed", "gi til de fattige, og vær rettferdig"], ["Guru Nanak", "alle er like mye verdt"], ["Gandhi", "kjemp uten vold"]])
});
sjette({
  id: "kr6-forbilder", navn: "Etiske forbilder", ikon: "🌟", om: "Fra Jesus og Buddha til Gandhi, King og Malala: Hvilke ideer hadde de, og hva kan vi bruke?",
  forklar: () => [
    { t: "Et **etisk forbilde** er en person som viser hvordan man kan leve godt. I religionene er det ofte grunnleggeren. Jesus snakket om *nestekjærlighet* og *tilgivelse*. Muhammed lærte at de som kan, skal gi til de fattige, og det heter *zakat*. Se hva flere er kjent for. Du trenger ikke dele troen for å lære av tanken.", f: FIG.ideer() },
    { t: "Mange av ideene ligner. **Den gylne regel** finnes i en eller annen form nesten overalt. Rabbi *Hillel* sa den for omtrent 2000 år siden, og *Konfucius* sa noe lignende i Kina 500 år før det. Trykk deg rundt, og les hvordan de sier det.", f: F.bilde("gyldenregel", { utforsk: true }) },
    { t: "**Mahatma Gandhi** (1869–1948) var hindu og brukte *ahimsa*, ikke-vold, i kampen for et fritt India. I **1930** gikk han til havet og laget salt, selv om det var forbudt. Å bryte en lov åpent og uten vold fordi man mener den er urett, heter **sivil ulydighet**. Han hentet også ideer fra Jesus og fra jainismen. Presten **Martin Luther King jr.** (1929–1968) i USA lærte av ham. Han ledet store marsjer mot *rasisme* og for *rettferdighet*, uten vold.", f: FIG.king() },
    { t: "**Malala Yousafzai** er muslim og fra Pakistan. Hun skrev om jenters rett til skole, og i 2012 ble hun skutt for det. Hun overlevde og fortsatte. I 2014 fikk hun *Nobels fredspris*, bare 17 år gammel. **Dalai Lama**, som er buddhist, fikk prisen i 1989.", f: FIG.malalaf() },
    { t: "Et forbilde trenger ikke være religiøst. **Fridtjof Nansen** var polfarer og forsker, og ble så en stor hjelper for flyktninger. Han sto bak *Nansenpasset*, et reisepapir for dem som ikke hadde noe land. Han fikk fredsprisen i 1922. Han sto utenfor kirken og mente at vi mennesker må hjelpe hverandre her og nå.", f: FIG.nansenf() },
    { t: "Slik lærer du av et forbilde: **1.** Hva gjorde personen? **2.** Hvilken *idé* ligger bak? **3.** Hvordan kan jeg bruke ideen hos meg? Du kan ikke gå til havet for å lage salt, men du kan si fra uten å slå tilbake.", f: F.flyt(["Handling: Gandhi gikk til havet uten våpen", "Idé: kjemp mot urett uten vold", "Hos meg: si fra med ord, sammen med andre"]) },
    { t: "**Husk:** Forbilder er mennesker, og mennesker gjør feil. Vi kan beundre én idé uten å være enig i alt. **Vanlig feil:** å tro at et forbilde må være perfekt eller berømt. Naboen som alltid hjelper til, er også et forbilde.", f: FIG.konfu() }
  ],
  DEL: [{ g: "1234", b: "gyldenregel", k: "kristendom jodedom islam hinduisme buddhisme sikhisme humanisme", former: ["besk", "trykk"], hint: "Se etter navn og ord som avslører hvor regelen kommer fra." }],
  H: [[1922, "Nansen får fredsprisen", "Fridtjof Nansen får Nobels fredspris for å ha hjulpet flyktninger"], [1930, "Saltmarsjen", "Gandhi går til havet i India uten å bruke vold"], [1963, "Kings tale", "Martin Luther King jr. holder den berømte talen sin om en drøm"], [1989, "Dalai Lama får fredsprisen", "Dalai Lama får Nobels fredspris"], [2014, "Malala får fredsprisen", "Malala Yousafzai blir den yngste som har fått Nobels fredspris"]],
  B: `forbilde # person man ønsker å ligne på
den gylne regel # vær mot andre slik du vil at de skal være mot deg
ikke-vold # å kjempe mot urett uten å skade noen
nestekjærlighet # å hjelpe andre, også dem man ikke kjenner
medfølelse # å kjenne at andre har det vondt, og ville hjelpe
rettferdighet # at alle får det de har krav på
sivil ulydighet # å bryte en lov åpent og uten vold fordi man mener den er urett
Nobels fredspris # pris som deles ut i Oslo hvert år i desember
zakat # å gi en del av det man eier til fattige
rasisme # å behandle noen dårligere på grunn av hudfarge eller opphav
Nansenpass # reisepapir for flyktninger uten land
tilgivelse # å slutte å bære på sinne mot en som har gjort deg vondt`,
  Q: `1 # Hvem ledet kampen for et fritt India uten vold? # Mahatma Gandhi # Martin Luther King jr. ~ King kjempet mot rasisme i USA.|Fridtjof Nansen ~ Nansen var norsk og hjalp flyktninger.|Rabbi Hillel ~ Hillel var en jødisk lærer for 2000 år siden. # Han kalte metoden for kraften i sannheten. # Han gikk til havet for å lage salt.
1 # Hva kjempet **Malala Yousafzai** for? # At jenter skal få gå på skole # At alle skal få billig salt|At flyktninger skal få pass|At India skal bli fritt # Hun er født i 1997 og kommer fra Swat-dalen i Pakistan. # Hvor var hun på vei hjem fra i 2012?
1 # Hva sier **den gylne regel**? # Vær mot andre som du vil de skal være mot deg # Gi bort alt gullet ditt hver nyttårsaften|Den som er eldst, skal bestemme mest|Gjør som du vil så lenge ingen ser det # Regelen finnes i nesten alle religioner og livssyn. # Hvordan vil du bli behandlet?
1 # Hvem sa: «Jeg har en drøm»? # Martin Luther King jr. # Martin Luther ~ Han levde på 1500-tallet i Tyskland.|Buddha|Guru Nanak # Talen ble holdt i Washington i 1963 for omtrent 250 000 mennesker. # Han har nesten samme navn som en munk fra 1500-tallet.
1 # Hvilken pris fikk Nansen, Dalai Lama og Malala? # Nobels fredspris # En olympisk medalje|Abelprisen ~ Abelprisen er for matematikk.|Nobelprisen i kjemi # Den blir delt ut i Oslo den 10. desember hvert år. # Den handler om noe som er det motsatte av krig.
2 # Hva var et **Nansenpass**? # Et reisepapir for flyktninger # Et pass over et fjell i Norge|Et adgangskort til Nordpolen|En medalje for lange skiturer # Mange hadde mistet landet sitt og kunne ikke reise uten papirer. # Hva manglet flyktningene? # nansenf
2 # Hva er **sivil ulydighet**? # Å bryte en lov åpent og uten vold # Å slå tilbake når noen slår|Å krangle med foreldrene sine|Å stjele når man trenger noe # De som gjør det, er villige til å ta straffen. Rosa Parks nektet å gi fra seg setet på bussen i 1955. # Tenk på Gandhi og saltet.
2 # Hvilken **idé** er Buddha særlig kjent for? # Medfølelse med alt som lever # Øye for øye, tann for tann|At noen er født bedre enn andre|At man skal bli så rik som mulig # Han lærte også om middelveien mellom luksus og sult. # Se på raden med navnet hans. # ideer
2 # Hva mente Jesus med «elsk fienden»? # Ønsk det gode også for dem som er imot deg # Bli kjæreste med den du liker minst|La alle gjøre hva de vil med deg|Kjemp hardere enn motstanderen # Det er et av de mest kjente og vanskeligste rådene i Det nye testamentet. # Hva er lett: å være snill mot venner eller mot uvenner?
2 # Hvilken plikt i islam bygger på tanken om å hjelpe de **fattige**? # Zakat # Hijra ~ Hijra er flyttingen til Medina.|Salat ~ Salat er bønnen fem ganger om dagen.|Hadj ~ Hadj er pilegrimsreisen til Mekka. # Mange gir 2,5 prosent av det de har spart. # Det er en av de fem søylene.
3 # Hva mener Konfucius er **verst**? # Å la være å rette opp en feil # Å gjøre en feil én gang|Å innrømme at man tok feil|Å be noen om hjelp # Alle gjør feil. Det viktige er hva du gjør etterpå. # Les setningen en gang til. Hva er «den virkelige feilen»? # konfu
3 # Hillel stiller tre spørsmål. Hva handler det **midterste** om? # At man ikke bare kan tenke på seg selv # At man aldri må tenke på seg selv|At man bør vente til i morgen|At man må vite hva man heter # Først må du ta vare på deg selv, så også på andre, og så er det på tide å handle. # Hva skjer hvis man bare er for seg selv? # hillel
3 # Hvorfor brukte King ordet **drøm** om noe han ville forandre? # For å få folk til å se en bedre framtid # For å vise at det aldri kunne skje|Fordi han hadde sovet dårlig|Fordi han ikke mente det alvorlig # Et bilde av hvordan det kan bli, gir håp og får folk til å handle. # Hva kjenner du når noen beskriver noe vakkert? # king
3 # Hva er **likheten** mellom Gandhi og King? # Begge kjempet uten vold mot urett # Begge var prester i USA|Begge var hinduer fra India|Begge fikk Nobels fredspris # King fikk fredsprisen i 1964. Gandhi fikk den aldri, og mange mener at han burde ha fått den. # Hvilken metode brukte de?
3 # Nansen, King og Malala hadde ulikt livssyn. Hva viser det? # Ulike livssyn kan føre til gode handlinger # Livssyn har ingenting å si for noen|Bare religiøse kan være forbilder|Alle tre mente det samme om Gud # Nansen sto utenfor kirken, King var baptistprest, og Malala er muslim. # Se på handlingene og på hva de trodde.
4 # En i klassen blir ertet. Hvilken handling bygger på ideen til **Gandhi**? # Stille seg ved siden av ham og si høyt at det er galt # Erte den som erter, enda litt verre|Gå en annen vei så man slipper å se det|Vente til noen andre gjør noe med det # Ikke-vold er ikke å være passiv. Man gjør motstand, men uten å skade. # Er å se bort det samme som ikke-vold?
4 # Hvilken handling bygger på ideen til **Guru Nanak**? # La alle få være med, uansett hvem de er # La bare den beste vennen få være med|Spørre læreren hvem som er viktigst|Velge lag etter hvem som har finest klær # Nanak lærte at alle er like mye verdt, og han satte seg til å spise med folk fra alle grupper. # Hva sto ved navnet hans? # ideer
4 # Skal vi slutte å **beundre** en person hvis vi finner ut at han eller hun gjorde noe galt? Hvilket svar er mest gjennomtenkt? # Man kan beholde ideen og si fra om feilen # Man bør late som om feilen aldri skjedde|Man må kaste alt personen har sagt|Man bør aldri ha forbilder i det hele tatt # Historien blir ærligere når vi tar med begge deler. # Må det være alt eller ingenting?
4 # Hva er den største forskjellen på **sivil ulydighet** og vanlig lovbrudd? # Man gjør det åpent for å endre noe urettferdig # Man gjør det om natten når ingen ser|Man tjener mer penger på det|Man blir aldri straffet for det # Gandhi og King sto fram, sa hvorfor og tok straffen. Folk er likevel uenige om når det er riktig å bryte en lov. # Hvorfor gjør de det, og skjuler de det?
4 # Hvilket råd ligner **mest** på Hillels «hvis ikke nå, når?» # Ikke utsett det som er rett # Tenk alltid på deg selv først|Vent til du er voksen|Alt ordner seg av seg selv # Mange kjenner uretten, men venter på et bedre tidspunkt. # Hva sier han om tiden? # hillel
5 # Den gylne regel har en **svakhet**. Hvilken? # Andre kan ønske seg noe annet enn du selv # Den er for lang til å huske|Den gjelder bare på søndager|Den finnes bare i én religion # Liker du å bli klemt når du er lei deg? Det er ikke sikkert vennen din gjør det. Spør! # Vil alle ha det på samme måte som deg?
5 # Hillel sier «det du selv hater, skal du ikke gjøre mot andre», og Jesus sier «gjør mot andre det du vil at de skal gjøre». Hva er **forskjellen**? # Den ene sier hva du skal la være, den andre hva du skal gjøre # Den ene handler om venner, den andre handler om dyr|Den ene er for barn, den andre er for voksne|Den ene er sann, den andre er usann # Den første hindrer deg i å skade. Den andre ber deg også om å ta et skritt og hjelpe. # Se på ordene «ikke gjøre» og «gjør». # b:gyldenregel
5 # Hvordan kan man bruke Malala som forbilde **uten** å bli kjent i hele verden? # Si fra når noen ikke får en rettighet # Reise til Pakistan i sommerferien|Skrive om livet sitt hver dag|Bli yngst til å vinne en pris # Man bruker ideen, ikke hele livet til personen. # Hva er ideen bak det hun gjorde? # malalaf
5 # Hvorfor er det nyttig å skille mellom **personen** og **ideen**? # En idé kan være god uansett hvem som sa den # En idé er alltid bedre enn et menneske|En person kan ikke ha mer enn én idé|En idé er sann når en kjent person sier den # Vi må prøve ideen selv: Er den rettferdig? Hva skjer hvis alle følger den? # Blir noe sant fordi en berømt person sier det?`,
  T: [{ sp: "Hvilken idé passer best til handlingen?", kurver: ["Ikke-vold", "Rettferdighet", "Medfølelse"], hva: ["viser ikke-vold", "viser rettferdighet", "viser medfølelse"], hint: "Å la være å slå tilbake, å dele riktig, eller å føle med noen?", ting: `0 # å bli stående rolig med plakaten når noen roper
0 # å si «slutt» i stedet for å dytte tilbake
0 # å streike uten å ødelegge noe
0 # å nekte å bli med på hevn
1 # å passe på at alle får like mye spilletid
1 # å kreve at jenter og gutter får den samme skolen
1 # å innrømme at det var en annen sin tur
1 # å gi samme straff for samme feil
2 # å trøste en som har mistet kjæledyret sitt
2 # å sette seg ved siden av en som er alene
2 # å bære veska til en med vond rygg
2 # å sende en melding til en som er syk` }, { fra: 1, vekt: 3, sp: "Hvem handler dette om?", kurver: ["Gandhi", "King", "Malala", "Nansen"], utvalg: 3, hva: ["handler om Gandhi", "handler om King", "handler om Malala", "handler om Nansen"], hint: "Tenk på land og sak: India, rasisme i USA, skole for jenter, eller flyktninger?", ting: `0 # gikk til havet for å lage salt
0 # var hindu og brukte ahimsa
0 # kjempet for et fritt India
1 # var baptistprest i USA
1 # ledet marsjer mot rasisme
1 # holdt talen om en drøm
2 # skrev blogg om skolen da hun var elleve år
2 # er den yngste som har fått fredsprisen
2 # er muslim og født i Pakistan
3 # gikk på ski over Grønland
3 # fikk laget et pass for flyktninger
3 # fikk fredsprisen i 1922` }],
  S: `1 # Den gylne regel finnes i mange religioner. # Den gylne regel finnes bare i Norge.
1 # Malala kjempet for at jenter skal få gå på skole. # Malala kjempet for at jenter skal slippe skolen.
2 # King lærte av Gandhi. # Gandhi lærte av King.
2 # Nansen hjalp flyktninger. # Nansen var konge i Norge.
3 # Ikke-vold er en måte å gjøre motstand på. # Ikke-vold betyr å godta all urett.
3 # Forbilder kan også gjøre feil. # Et forbilde har aldri gjort noe galt.
4 # Man kan være enig i en idé uten å dele troen til personen. # Man må ha samme tro som forbildet sitt.
4 # Sivil ulydighet skjer åpent og uten vold. # Sivil ulydighet er å stjele i skjul.
5 # En idé må prøves, også når en kjent person har sagt den. # Alt en berømt person sier, er sant.
5 # Vanlige folk kan være forbilder. # Bare berømte folk kan være forbilder.`,
  K: `135 # Sett hendelsene i rekkefølge fra eldst til nyest. # Konfucius underviser i Kina|Hillel lærer bort den gylne regel|Gandhi leder saltmarsjen|King holder talen sin i Washington|Malala får fredsprisen # De to første levde for over 2000 år siden. # Konfucius levde rundt 500 år før vår tidsregning.
24 # Slik lærer du av et forbilde. Sett i rekkefølge. # Finn ut hva personen gjorde|Finn ideen bak handlingen|Tenk over om ideen er god|Bruk ideen i ditt eget liv # Begynn med det du kan se. # Du kopierer ikke handlingen. Du bruker ideen.`,
  L: `1 # Den gylne regel sier at du skal være mot andre slik du vil at de skal være mot [deg|læreren].
2 # Gandhi kjempet uten [vold|venner]. Martin Luther King jr. kjempet mot [rasisme|reformasjonen].
3 # Malala fikk Nobels [fredspris|kjemipris] i 2014. Nansen fikk den fordi han hjalp [flyktninger|polfarere].
45 # Å bryte en lov åpent og uten vold kalles sivil [ulydighet|vigsel]. Da må man være villig til å ta [straffen|pengene].`,
  RA: `Saltmarsjen # Gandhi # King|Nansen|Hillel
Hadde en drøm # King # Gandhi|Luther|Nansen
Skole for jenter # Malala # Hypatia|Nanak|Maria
Pass til flyktninger # Nansen # Amundsen|King|Hauge
Elsk fienden # Jesus # Sokrates|Aristoteles|Olav
Yngst med fredspris # Malala # King|Nansen|Dalai Lama
Kjempe uten skade # ikke-vold # hevn|tvang|avlat
Gi til fattige # zakat # hijra|salat|sura
Buddhist, pris 1989 # Dalai Lama # Gandhi|Nansen|King
Hvis ikke nå, når? # Hillel # Paulus|Nanak|Luther
Kinesisk lærer # Konfucius # Sokrates|Gandhi|Hillel`
});

/* ============================== ARISTOTELES ============================== */
// Middelveien: [for lite, passe, for mye, hva det gjelder, tre eksempler på det som gjøres]
const MIDT = [
  ["feighet", "mot", "overmot", "farer", ["rømmer selv om en venn trenger hjelp", "henter en voksen og blir hos vennen", "hopper ut på tynn is for å imponere"]],
  ["gjerrighet", "gavmildhet", "sløseri", "penger og ting", ["deler aldri godteriet sitt", "deler godteriet og har litt igjen selv", "gir bort alle ukepengene på en dag og må låne"]],
  ["selvforakt", "ærlig selvtillit", "skryt", "det man kan", ["sier «jeg får ikke til noe» etter et godt løp", "sier «jeg har øvd mye og ble bedre»", "sier «jeg er best i alt, og dere er elendige»"]],
  ["likegyldighet", "omtanke", "innblanding", "andre menneskers problemer", ["går forbi en som sitter alene og gråter", "spør om den andre vil ha selskap", "ordner opp i alt uten å spørre den andre"]],
  ["latskap", "flid", "overarbeid", "skolearbeid", ["åpner aldri boka", "øver litt hver dag og tar pauser", "øver til midnatt og blir syk av det"]],
  ["taushet", "ærlighet", "sårende åpenhet", "det man sier", ["sier ingenting når noen spør om hjelp med teksten", "sier hva som er bra, og hva som kan bli bedre", "roper ut at teksten er den dårligste i klassen"]],
  ["hissighet", "tålmodighet", "ettergivenhet", "sinne", ["kaster brettet når tårnet faller", "puster, sier fra og prøver igjen", "lar andre ødelegge tårnet uten å si noe"], true]
];
const midtO = (n, r) => {
  const [a, b, c, om, ek] = r.av(MIDT), navn = [a, b, c], i = r.hel(0, 2), x = ["for lite", "passe", "for mye"], hint = "Tenk på en vippe: Den ene enden er for lite, den andre er for mye, og dyden er et sted i midten.";
  const los = `Når det gjelder ${om}:\n**Dyden** er ${b}. Den ligger mellom ${a} og ${c}.`;
  const andre = r.trekk(MIDT.filter(m => m[1] !== b), 3);
  const k = r.av(n < 2 ? ["dyd"] : n < 3 ? ["dyd", "hvilken"] : n < 4 ? ["hvilken", "hvilken", "sorter"] : ["hvilken", "sorter", "rek"]);
  if (k === "dyd") return { type: "valg", sp: `Hvilken dyd ligger i midten mellom **${a}** og **${c}**?`, svar: stor(b), feil: andre.map(m => stor(m[1])), hint, losning: los };
  if (k === "hvilken") return { type: "valg", sp: `Hva ville Aristoteles kalt dette?\n\n{lilla:En elev ${ek[i]}.}`, valg: navn.map(stor), svar: stor(navn[i]), hint, losning: los };
  if (k === "sorter") return { type: "sorter", sp: `Det gjelder ${om}. Sorter handlingene.`, kurver: navn.map(stor), ting: r.bland(ek.map((t, j) => [stor(t), j])), hint, losning: los };
  return { type: "flervalg", sp: "Velg alle som er **dyder**, altså i midten.", riktige: [b, andre[0][1]].map(stor), feil: [a, c, andre[1][r.av([0, 2])]].map(stor), hint: "Stryk alt som er for lite eller for mye.", losning: `**${stor(b)}** ligger mellom ${a} og ${c}.\n**${stor(andre[0][1])}** ligger mellom ${andre[0][0]} og ${andre[0][2]}.` };
};
Object.assign(FIG, {
  midttab: () => F.tabell([["For lite", "Dyden", "For mye"], ["feighet", "mot", "overmot"], ["gjerrighet", "gavmildhet", "sløseri"], ["latskap", "flid", "overarbeid"]]),
  venn3: () => F.tabell([["Vennskap for", "Hva man liker", "Hva skjer når det forandrer seg?"], ["nytte", "det den andre kan hjelpe med", "vennskapet slutter ofte"], ["glede", "det er gøy å være sammen", "varer så lenge det er gøy"], ["det gode", "den andre som menneske", "varer lenge"]]),
  arilinje: () => F.tidslinje([[-470, "Sokrates blir født"], [-428, "Platon blir født"], [-384, "Aristoteles blir født"], [-322, "Aristoteles dør"]]),
  vane: () => F.flyt(["Du gjør det én gang, og det er vanskelig", "Du gjør det mange ganger", "Det blir en vane", "Du er blitt en som gjør det"]),
  svale: () => F.kilde("Én svale gjør ingen sommer, og det gjør heller ikke én dag. Slik blir heller ingen lykkelig på én dag.", { slag: "Fra Den nikomakiske etikk, fritt oversatt", hvem: "Aristoteles" }),
  ovelse: () => F.kilde("Vi blir rettferdige ved å gjøre rettferdige ting, og modige ved å gjøre modige ting.", { slag: "Fra Den nikomakiske etikk, fritt oversatt", hvem: "Aristoteles" })
});
sjette({
  id: "kr6-aristoteles", navn: "Aristoteles og det gode livet", ikon: "🏺", om: "Mot, vennskap og den gylne middelvei: Hvordan blir man et godt menneske?",
  forklar: () => [
    { t: "**Aristoteles** (384–322 f.Kr.) kom til Aten som syttenåring og ble elev av *Platon*, som igjen hadde vært elev av *Sokrates*. Senere startet han sin egen skole, *Lykeion*. Han skrev om nesten alt: dyr, stjerner, teater, politikk, *logikk* (å trekke riktige slutninger) og hvordan vi bør leve. Trykk på portrettene, og finn de tre som underviste i Aten.", f: F.bilde("filosofer", { utforsk: true }) },
    { t: "Han stilte et stort spørsmål: Hva er målet med livet? Svaret hans var **eudaimonia**. Det blir ofte oversatt med *lykke*, men betyr mer enn å være glad akkurat nå. Det er å leve et helt liv der du bruker evnene dine og er et godt menneske.", f: FIG.svale() },
    { t: "For å få det til trenger vi **dyder**, gode egenskaper som *mot*, *ærlighet* og *gavmildhet*. Vi blir ikke født med dem. Vi må **øve**, akkurat som når man lærer å spille piano. Trykk på de fire tenkemåtene, og finn den som Aristoteles er kjent for.", f: F.bilde("etikk", { utforsk: true }) },
    { t: "Hvordan vet man hva som er riktig egenskap? Se etter **den gylne middelvei**. For lite mot er *feighet*, og for mye er *overmot*. Midten er ikke nøyaktig halvparten. Den kommer an på personen og situasjonen, og derfor trenger vi **klokskap**.", f: FIG.midttab() },
    { t: "Slik blir en god handling til en god egenskap. Første gang du sier unnskyld, er det vondt. Tiende gang er det lettere. Til slutt er du blitt *en som sier unnskyld*. Det du gjør ofte, former *karakteren* din, summen av egenskapene dine.", f: FIG.vane() },
    { t: "Aristoteles mente at ingen kan ha et godt liv uten **venner**. Han delte vennskap i tre: for *nytte*, for *glede* og for *det gode*. Det siste er sjeldnest, for det tar tid å bli ordentlig kjent.", f: FIG.venn3() },
    { t: "**Slik bruker du metoden:** 1. Hvilken egenskap gjelder det? 2. Hva er for lite og for mye? 3. Hva er klokt akkurat her? **Vanlig feil:** å tro at middelveien alltid er «litt av alt». Du skal ikke være litt slem! Husk også at Aristoteles tok feil i noe: Han mente at kvinner og slaver ikke var like mye verdt.", f: F.filosof("aristoteles") }
  ],
  DEL: [{ g: "1", b: "filosofer", k: "sokrates platon aristoteles konfucius", former: ["besk", "trykk"] }, { g: "2345", b: "etikk", k: "plikt konsekvens dyd naerhet", former: ["besk", "hva"], t: { plikt: "Noen handlinger er rette eller gale i seg selv.", konsekvens: "Det rette er det som gir best resultat for flest mulig.", dyd: "Spør hva slags menneske du vil være, og øv på det.", naerhet: "Når du møter et annet menneske, får du ansvar for det." }, hint: "Regler, følger, egenskaper eller møtet med et annet menneske?" }],
  B: `dyd # en god egenskap man øver seg opp til
eudaimonia # et helt liv som går godt fordi man er et godt menneske
den gylne middelvei # det kloke punktet mellom for lite og for mye
klokskap # å se hva som er rett i akkurat denne situasjonen
vane # noe man gjør så ofte at det går nesten av seg selv
overmot # å ta farlige sjanser uten å tenke
feighet # å la være å gjøre det rette av frykt
gavmildhet # å gi gjerne, men ikke mer enn det er klokt
Lykeion # skolen Aristoteles startet i Aten
dydsetikk # etikk som spør hva slags menneske man vil være
karakter # summen av egenskapene til et menneske
logikk # læren om å trekke riktige slutninger`,
  Q: `1 # Hvem var læreren til Aristoteles? # Platon # Sokrates ~ Sokrates var læreren til Platon og døde før Aristoteles ble født.|Hypatia ~ Hypatia levde mange hundre år senere.|Konfucius ~ Konfucius levde i Kina. # Aristoteles var på skolen til Platon i omtrent tjue år. # Rekken er Sokrates, P… og Aristoteles. # arilinje
1 # Hva er en **dyd**? # En god egenskap # En straff for en feil|En gresk mynt|En regel i et spill # Mot, ærlighet og rettferdighet er eksempler. # Aristoteles mente at vi kan øve på den.
1 # Hva het skolen til Aristoteles? # Lykeion # Akademiet ~ Akademiet var skolen til Platon.|Parthenon ~ Parthenon er et tempel i Aten.|Kolosseum ~ Kolosseum ligger i Roma. # Det franske ordet for videregående skole, *lycée*, kommer herfra. # Navnet begynner på L.
1 # Hvordan får man gode egenskaper, ifølge Aristoteles? # Ved å øve # Ved å arve dem|Ved å kjøpe dem|Ved å be om dem # Man blir ikke god til å spille fløyte av å lese om fløyter. Slik er det med mot også. # Hvordan blir man god til å spille piano?
1 # Hva het målet med livet, ifølge Aristoteles? # Eudaimonia # Nirvana ~ Nirvana er målet i buddhismen.|Moksha ~ Moksha er målet i hinduismen.|Ramadan ~ Ramadan er fastemåneden i islam. # Ordet blir ofte oversatt med lykke eller et godt liv. # De andre ordene hører til i religioner.
2 # Hva ligger **midt mellom** feighet og overmot? # Mot # Latskap|Sinne|Skryt # Den modige kjenner frykten, men gjør det som er klokt. # Se på den øverste raden. # midttab
2 # Hva kalles vennskap der man liker den andre **som menneske**? # Vennskap for det gode # Vennskap for nytte ~ Der liker man det den andre kan hjelpe med.|Vennskap for glede ~ Der liker man det man gjør sammen.|Vennskap på avstand # Slike vennskap tar tid og varer lenge. # Finn raden i tabellen. # venn3
2 # Hva mener Aristoteles med at «én svale gjør ingen sommer»? # Én god dag er ikke nok til et godt liv # Svaler er late fugler om sommeren|Sommeren er for kort i Hellas|Man blir lykkelig av å se på fugler # Lykke handler om hele livet og ikke om et øyeblikk. # Hva gjelder for svalen, og hva gjelder for lykken? # svale
2 # Hvordan blir man **modig**, ifølge kilden? # Ved å gjøre modige ting # Ved å tenke lenge på mot|Ved å ha modige foreldre|Ved å unngå alt som er farlig # Først kommer handlingen, så kommer egenskapen. # Les den siste delen av sitatet. # ovelse
2 # Hva spør **dydsetikken** om? # Hva slags menneske vil jeg være? # Hva er mest nyttig for flest mulig? ~ Det spør konsekvensetikken om.|Hvilken regel gjelder for alle? ~ Det spør pliktetikken om.|Hvem kan jeg skylde på nå? # Man ser på egenskapene bak handlingen. # Ordet dyd betyr god egenskap. # b:etikk?dyd
3 # Hvorfor holder det ikke å gjøre **én** god handling for å få en dyd? # Egenskaper vokser fram når vi gjør noe ofte # Den første handlingen blir aldri lagt merke til|Man må først få lov av læreren sin|Gode handlinger virker bare i helgene # Se for deg en sti i skogen. Den blir tydelig først når mange har gått der mange ganger. # Følg pilene. Hva må skje før det blir en vane? # vane
3 # En brannmann går inn i et brennende hus, men bare når det er trygt nok. Hvorfor kaller vi det **mot** og ikke overmot? # Han bruker klokskap og ser an faren # Han er aldri redd for noe som helst|Han får betalt for å gjøre det|Han har på seg uniform og hjelm # Mot er ikke å være uten frykt. Det er å gjøre det rette på en klok måte. # Hva tenker han på før han går inn?
3 # Er den gylne middelvei den samme for alle? # Nei, den kommer an på person og situasjon # Ja, den er nøyaktig halvparten av alt|Ja, for Aristoteles skrev den ned i tall|Nei, den gjelder bare for grekere # En som er god til å svømme, kan gjøre modige ting i vannet som ville vært overmot for andre. # Kan noe være mot for én og overmot for en annen?
3 # To er venner fordi de spiller i samme lag. Så slutter den ene, og de snakker aldri mer. Hvilket vennskap var det trolig? # For glede # For det gode ~ Da ville de trolig ha holdt kontakten.|For alltid|For nytte ~ De hjalp ikke hverandre med noe særlig, de hadde det gøy. # Slike vennskap er også fine, men de slutter ofte når aktiviteten slutter. # Hva var det de hadde sammen? # venn3
3 # Hvordan passer det norske ordtaket «øvelse gjør mester» med tanken til Aristoteles? # Man blir god av å gjøre det gode igjen og igjen # Man trenger en mester for å kunne øve|Man bør slutte når man er blitt god nok|Man må øve på det man allerede er best i # Aristoteles sammenlignet dyder med håndverk: Man blir byggmester av å bygge. # Bytt ut «mester» med «et godt menneske».
4 # «Litt juks er greit, for det er en middelvei mellom mye juks og ingen juks.» Hva ville Aristoteles **svart**? # Noe er galt uansett mengde # Ja, litt av alt er alltid det beste|Ja, så lenge læreren ikke ser det|Nei, man bør jukse mye eller slett ikke # Middelveien gjelder egenskaper som mot og gavmildhet. Å jukse, stjele og hate har ikke noen god mengde. # Finnes det en passe mengde tyveri?
4 # Hva er forskjellen på hvordan en **pliktetiker** og **Aristoteles** ville begrunnet at man skal si sannheten? # Regel hos den ene, karakter hos den andre # Følger hos den ene, flaks hos den andre|Straff hos den ene, belønning hos den andre|Gud hos den ene, kongen hos den andre # Pliktetikeren sier at det er galt å lyve. Aristoteles sier at du blir et ærlig menneske av å si sannheten. # Hva spør de to om: hva er lov, eller hvem vil jeg være?
4 # Hvorfor mente Aristoteles at vi trenger **venner** for å leve godt? # Vi blir bedre sammen med gode mennesker # Vi får flere gaver på bursdagen|Vi slipper å ta egne valg|Vi kan låne penger av dem # Venner gir glede, men de er også som et speil. De kan si fra når du tar feil. # Hva kan en god venn gjøre for deg som du ikke klarer alene?
4 # Aristoteles mente at kvinner ikke kunne styre like godt som menn. Hvordan bør vi **bruke** ham i dag? # Prøve ideene hans én for én # Slutte å lese alt han har skrevet|Godta alt, siden han var så klok|Late som om han aldri skrev det # Også store tenkere var preget av tiden sin. Vi kan bruke det som holder, og forkaste det som ikke gjør det. # Hva gjør man med et godt eple som har en dårlig flekk?
4 # Kari er snill mot andre bare når læreren ser det. Hva mangler for at det skal være en **dyd**? # Hun gjør det ikke fordi hun selv vil det gode # Hun gjør det for sakte og for stille|Hun gjør det mot feil personer i klassen|Hun har ikke skrevet det ned i en bok # For Aristoteles teller også grunnen. En dydig person er glad for å gjøre det gode. # Hva ville Kari gjort når ingen så på?
5 # Hva er en god **innvending** mot dydsetikken? # Den sier ikke alltid tydelig hva man skal gjøre # Den er skrevet av en som er død|Den bruker for mange vanskelige ord på gresk|Den handler om noe ingen mennesker bryr seg om # I et vanskelig valg kan to dyder peke hver sin vei, som ærlighet og omtanke. Da må man bruke klokskap. # Hva gjør du når ærlighet og omtanke sier ulike ting?
5 # En venn viser deg en tegning hun er usikker på. Hva er den **gylne middelvei** her? # Si noe ekte som er bra, og et råd hvis hun vil ha det # Si at den er perfekt, selv om du ikke mener det|Si alt som er feil med en gang, så hun lærer det|Si ingenting og begynne å snakke om noe annet # Det ligger mellom smiger og sårende åpenhet. # Hva er for lite ærlighet, og hva er for mye?
5 # Hva har Aristoteles og Buddha **til felles** når de snakker om en vei i midten? # Begge advarer mot ytterpunkter # Begge ville avskaffe alle religioner|Begge mente at gudene bestemmer alt|Begge var elever hos Platon i Aten # Buddhas middelvei går mellom luksus og sult, og målet er å bli fri fra lidelse. Aristoteles tenkte på gode egenskaper. De kjente neppe til hverandre. # Hva var galt med både slottet og sultingen?
5 # Hvilket spørsmål ville Aristoteles **helst** stilt om mobilbruk? # Hva slags vaner gir deg et godt liv? # Hvor mye koster den nyeste modellen?|Hvem fant opp telefonen, og når?|Hvilken farge har dekselet ditt? # Han ville nok sett på om du styrer vanen, eller om vanen styrer deg. # Hva var han opptatt av: ting, tall eller vaner?`,
  T: [{ til: 4, vekt: 2.5, sp: "Hvilket slags vennskap ligner dette mest på?", kurver: ["Nytte", "Glede", "Det gode"], hva: ["er vennskap for nytte", "er vennskap for glede", "er vennskap for det gode"], hint: "Får man hjelp til noe, har man det gøy, eller er man glad i den andre som den er?", ting: `0 # Vi er bare sammen når jeg trenger hjelp til leksene.
0 # Jeg er hyggelig mot ham fordi han har den nyeste konsollen.
0 # Vi bytter kort med hverandre, men snakker ellers aldri.
0 # Hun får sitte på med oss til trening, og ellers ses vi ikke.
1 # Vi ler hele tiden når vi hopper på trampoline.
1 # Vi synes at de samme spillene er gøy.
1 # Vi har det morsomt på fotballaget, men kjenner ikke hverandre så godt.
1 # Vi danser sammen fordi det er stilig.
2 # Vi har kranglet og blitt venner igjen mange ganger, og hun er seg selv sammen med meg.
2 # Han sier fra når jeg gjør noe dumt, fordi han vil meg vel.
2 # Hun flyttet til en annen by, men vi snakker sammen hver uke.
2 # Jeg vil at det skal gå godt med ham, også når jeg ikke er med.` }],
  S: `1 # Aristoteles var elev av Platon. # Aristoteles var læreren til Sokrates.
1 # Aristoteles levde i Hellas. # Aristoteles levde i Norge.
2 # Mot ligger mellom feighet og overmot. # Mot ligger mellom latskap og sinne.
2 # Dyder må øves. # Dyder er noe man bare er født med.
3 # En modig person kan være redd. # En modig person er aldri redd.
3 # Klokskap er å se hva som passer her og nå. # Klokskap er å gjøre det samme uansett hva som skjer.
4 # Middelveien er ikke alltid nøyaktig halvparten. # Middelveien er alltid nøyaktig halvparten.
4 # Tyveri har ingen gyllen middelvei. # Litt tyveri er en gyllen middelvei.
5 # Aristoteles tok feil i synet på kvinner. # Alt Aristoteles mente, er riktig i dag.
5 # Dydsetikk ser på hva slags menneske man blir. # Dydsetikk ser bare på hvilke regler som gjelder.`,
  K: `123 # Du vil bli mer tålmodig. Sett i rekkefølge slik Aristoteles tenkte. # Velg egenskapen du vil øve på|Gjør det én gang, selv om det er vanskelig|Gjør det igjen og igjen|Det blir en vane|Du er blitt et mer tålmodig menneske # Først må du bestemme deg. # Handlinger blir til vaner, og vaner blir til karakter.
45 # Du skal finne den gylne middelvei. Sett i rekkefølge. # Finn ut hvilken egenskap det gjelder|Tenk ut hva som er for lite, og hva som er for mye|Spør hva som er klokt akkurat her|Gjør det, og lær av hvordan det gikk # Ytterpunktene må være klare før du kan finne midten. # Klokskap kommer av erfaring, så det siste punktet er viktig.`,
  L: `1 # Aristoteles var elev av [Platon|Luther]. Han mente at gode egenskaper må [øves|kjøpes].
2 # For lite mot er [feighet|overmot], og for mye er [overmot|feighet].
3 # Det kloke punktet mellom for lite og for mye heter [den gylne middelvei|den gylne regel].
45 # Det vi gjør ofte, blir til [vaner|lover], og de former [karakteren|skoene] vår.`,
  vekt: 6, E: [[1, 5, 3.5, midtO]],
  RA: `Læreren hans # Platon # Kant|Hypatia|Konfucius
Skolen hans # Lykeion # Parthenon|Khalsa|Stiklestad
God egenskap # dyd # synd|vane|regel
Et godt liv # eudaimonia # samsara|liturgi|avlat
For lite mot # feighet # flid|skryt|sløseri
For mye mot # overmot # feighet|flid|ærlighet
For mye giverglede # sløseri # gjerrighet|latskap|skryt
Midt i mellom # middelvei # snarvei|pilegrimsvei|omvei
Det man gjør ofte # vane # dyd|lov|flaks
Vennskap som varer # for det gode # for nytte|for glede|for moro
Ser hva som er rett # klokskap # flaks|styrke|alder`
});

/* ============================== LIVETS STORE SPØRSMÅL OG LEVEKÅR ============================== */
const FRIT = [
  ["Hva gjør et liv til et **godt liv**? Skriv minst to grunner, og ta med noe en annen kunne ment.", ["Jeg har skrevet hva jeg selv mener.", "Jeg har gitt minst to grunner.", "Jeg har tatt med et syn som er annerledes enn mitt."], "Jeg tror et godt liv er å ha noen som er glad i deg, for da klarer man det som er vanskelig. Det er også viktig å gjøre noe som betyr noe for andre. En kristen kunne sagt at det viktigste er å være nær Gud, og det kan jeg forstå selv om jeg tenker annerledes."],
  ["Er det **rettferdig** at noen blir født i et rikt land og andre i et fattig? Skriv hva du mener, hvorfor, og hva noen kunne svart deg.", ["Jeg har forklart hva jeg legger i ordet rettferdig.", "Jeg har gitt en grunn.", "Jeg har svart på en innvending."], "Jeg mener at det er urettferdig, for ingen har valgt hvor de blir født. Noen kan si at det bare er flaks og ikke noens feil. Det er sant, men vi kan likevel velge å dele, og da blir det mer rettferdig."]
];
// Fire slag spørsmål: hvordan kan de besvares?
Object.assign(FIG, {
  slag: () => F.tabell([["Spørsmål", "Hvordan kan vi svare?"], ["Hvor mange sulter?", "undersøke og telle"], ["Bør vi dele mer?", "gi grunner og diskutere"], ["Finnes det et liv etter døden?", "tro, håpe eller la det stå åpent"]]),
  lidelse: () => F.tabell([["Noen svar på hvorfor det finnes lidelse", "Hvem kan si det?"], ["Mennesket er fritt og kan velge det onde", "mange kristne, jøder og muslimer"], ["Vi klamrer oss til ting som forandrer seg", "mange buddhister"], ["Handlinger får følger, også fra før", "mange hinduer"], ["Naturen har ingen mening med det, men vi kan hjelpe", "mange humanister"]]),
  amal: () => F.kilde("Jeg henter vann før skolen. Det tar en time. I regntiden kommer jeg ofte for sent. Jeg vil bli ingeniør og bygge brønner.", { slag: "intervju", hvem: "Amal, 12 år", tenkt: true }),
  jonas: () => F.kilde("Mamma sier at vi ikke har råd til skoleturen. Jeg sa til de andre at jeg ikke hadde lyst.", { slag: "Tenkt dagbok", hvem: "Jonas, 11 år", tenkt: true }),
  mening: () => F.chat([["Theo", "Hva er vitsen med alt når vi skal dø?"], ["Sara", "Kanskje det er derfor det betyr noe."], ["Ravi", "Jeg tror vi får flere liv."], ["Ella", "Jeg vet ikke. Men i dag er det fint."]]),
  brod: () => F.kilde("La oss dele brødet i like store deler. Eller skal den som er mest sulten, få mest?", { slag: "Spørsmål ved et bord", tenkt: true }),
  krigbarn: () => F.kilde("Alle barn har rett til mat, helsehjelp, skole og beskyttelse i krig.", { slag: "Barnekonvensjonen", hvem: "fra flere artikler, kort gjenfortalt", naar: "1989" })
});
sjette({
  id: "kr6-sporsmaal", navn: "Livets store spørsmål", ikon: "❓", om: "Mening, lidelse, rettferdighet og levekår: spørsmål uten fasit, men med gode grunner.", lang: true, uprovd: true,
  forklar: () => [
    { t: "Hvorfor er vi til? Finnes det noe etter døden? Hvorfor har noen det så vondt? Slike spørsmål kalles **eksistensielle**, for de handler om det å eksistere, å være til. Mennesker i alle tider har stilt dem. Ingen kan slå opp svaret, men vi kan tenke godt sammen.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "Først må du vite **hva slags** spørsmål du har. Noen kan vi *undersøke*. Noen må vi *begrunne* og diskutere. Og noen handler om *tro*. Mye krangel kommer av at folk blander dem.", f: FIG.slag() },
    { t: "**Hva er meningen med livet?** En kristen kan si: å elske Gud og andre. En muslim: å tjene Gud og gjøre godt. En buddhist: å våkne og bli fri fra lidelse. En humanist: å skape mening selv. Mange svarer noe helt eget, og noen lar spørsmålet stå åpent.", f: FIG.mening() },
    { t: "**Hvorfor finnes det lidelse?** Dette er kanskje det vanskeligste spørsmålet i alle religioner. Her er noen svar. Legg merke til at nesten alle er enige om én ting: Når noen lider, skal vi *hjelpe*.", f: FIG.lidelse() },
    { t: "**Levekår** er måten folk har det på: mat, vann, helse, skole og trygghet. Omtrent én av ti mennesker i verden lever i *ekstrem fattigdom* (2025). Det er langt færre enn for femti år siden, men fremgangen har gått saktere de siste årene. Også i Norge vokser noen barn opp i familier med for lite penger. Å leve seg inn i hvordan andre har det, heter **empati**. Å stå sammen med dem som har det vanskelig, heter *solidaritet*.", f: FIG.amal() },
    { t: "**Hva er rettferdig?** Det finnes flere måter å dele på: *likt* til alle, etter *behov* (mest til den som trenger det mest) eller etter *innsats* (mest til den som har gjort mest). Alle tre kan være gode grunner. Hvilken som passer, kommer an på hva som skal deles. Noen har også fått en fordel uten å ha gjort noe for den. Det kalles et *privilegium*.", f: FIG.brod() },
    { t: "**Slik tenker du godt:** Si hva du mener. Gi en *begrunnelse*. Finn en *innvending*, en grunn til å være uenig, og prøv å forstå den. **Vanlig feil:** å tro at når det ikke finnes fasit, er alle svar like gode. Et svar med gode grunner er sterkere enn et uten. Blir tankene tunge, så del dem med en voksen du stoler på, eller ring *116 111*.", f: F.bilde("samtale", { navn: ["lytter", "ulike", "ring"] }) }
  ],
  DEL: [{ g: "12", b: "samtale", k: "snakker lytter ulike ring", former: ["besk", "hva"] }, { g: "1", b: "livssyn", k: "himmel sporsmal menneske jord", former: ["besk", "trykk"] }],
  B: `eksistensielt spørsmål # spørsmål om det å være til
levekår # hvordan folk har det med mat, helse, skole og trygghet
ekstrem fattigdom # å mangle det mest nødvendige, som nok mat
rettferdighet # at alle får det de bør ha
behov # det man trenger for å leve godt
begrunnelse # grunnen til at man mener noe
innvending # en grunn til å være uenig
empati # å leve seg inn i hvordan andre har det
privilegium # en fordel man har fått uten å ha gjort noe for den
solidaritet # å stå sammen med dem som har det vanskelig
åpent spørsmål # spørsmål som kan ha flere gode svar
håp # troen på at noe kan bli bedre`,
  Q: `1 # Hvilket av disse er et **eksistensielt** spørsmål? # Hvorfor er vi til? # Hva er klokka nå?|Hvor ligger Bergen?|Hvem vant kampen i går? # Det handler om selve livet, og ingen kan slå opp svaret. # Hvilket kan du ikke finne i et leksikon?
1 # Hva er **levekår**? # Hvordan folk har det # Hvor lenge en fisk lever|Hvor fort noen løper|Hva slags hår noen har # Mat, vann, helse, skole, bolig og trygghet hører med. # Del ordet: leve + kår.
1 # Hva må du ta med for at en mening skal bli **sterkere**? # En grunn # Et utropstegn|En høyere stemme|Et vanskelig ord # «Fordi …» er et av de viktigste ordene i en samtale. # Hva kommer etter ordet «fordi»?
1 # Hvilket spørsmål kan vi svare på ved å **undersøke** og telle? # Hvor mange barn i verden går ikke på skole? # Hva er meningen med livet?|Finnes det en gud?|Er det lov å være lykkelig når andre lider? # FN og andre samler inn slike tall hvert år. # Hvilket begynner med «hvor mange»?
1 # Hva er **empati**? # Å leve seg inn i hvordan andre har det # Å alltid være enig med andre|Å være flink med tall|Å få det som man vil # Empati er ikke det samme som å være enig. # Hva gjør du når du «går i skoene til en annen»?
2 # Hvor stor del av verdens mennesker lever i **ekstrem fattigdom** (2025)? # Omtrent én av ti # Omtrent ni av ti|Nesten ingen|Omtrent halvparten # Andelen har falt mye siden 1990, men de siste årene har det gått saktere. # Det er færre enn mange tror, men fremdeles hundrevis av millioner.
2 # Amal vil bygge brønner. Hvilket **levekår** vil det gjøre bedre? # Vann # Klær|Sport|Musikk # Kortere vei til vann gir også mer tid til skole. # Hva bruker hun en time på? # amal
2 # Hva kan en **buddhist** svare på hvorfor vi lider? # Vi klamrer oss til det som forandrer seg # Kongen har bestemt det|Vi har for lite sukker i maten|Lidelse finnes ikke # Dette er den andre av de fire edle sannhetene. # Finn raden i tabellen. # lidelse
2 # Hva er en **innvending**? # En grunn til å være uenig # En dør på innsiden|En måte å snu på|En slutt på samtalen # Å lytte til innvendinger gjør at du kan tenke enda bedre. # Når noen sier «men hva med …»?
2 # Hva kaller vi en fordel man har fått **uten** å ha gjort noe for den? # Et privilegium # En belønning|En dyd|En rettferdig lønn # Å bli født i et trygt land er et eksempel. # Er det noe man har gjort seg fortjent til?
3 # Hvorfor er det **ikke** nok å si «alle har rett til sin mening» og så slutte å snakke? # Meninger kan være godt eller dårlig begrunnet # Meninger er forbudt når det gjelder religion|Bare én person kan ha en mening om gangen|Det er uhøflig å mene noe som helst # Alle har rett til å mene, men det gjør ikke alle grunner like gode. # Hva er forskjellen på å få mene noe og å ha gode grunner?
3 # Jonas sier til de andre at han ikke hadde **lyst**. Hva er trolig grunnen? # Han vil ikke at de skal vite at familien har lite penger # Han misliker alle turer og liker best å være inne|Han har glemt når turen er|Han vil at moren skal bli lei seg # Mange skammer seg selv om de ikke har gjort noe galt. Skolen skal være gratis, og derfor skal ingen måtte stå utenfor. # Hva vet vi som de andre ikke vet? # jonas
3 # Hvem i chatten har et syn som ligner på **hinduismen** eller **buddhismen**? # Ravi # Theo|Sara|Ella # Ravi tror på flere liv. Sara mener at livet blir viktig fordi det tar slutt. # Let etter tanken om gjenfødsel. # mening
3 # Hva mener Sara? # At livet betyr mer fordi det ikke varer evig # At det er for sent å gjøre noe med det|At hun ikke bryr seg om hva som skjer|At alle kommer til å leve like lenge # Mange, både religiøse og ikke-religiøse, har tenkt den tanken. # Hva er «derfor» i setningen hennes? # mening
3 # Tre barn har tegnet. To har tegnet like lenge, og ett kom rett fra sykehuset og er sulten. Hvem bør få den siste bollen, hvis vi deler etter **behov**? # Den som er sulten # Den som tegnet lengst ~ Da deler man etter innsats.|Alle får en tredel ~ Da deler man likt.|Den som er høyest # Behov, innsats og likhet er tre ulike måter å dele på. # Hvem trenger den mest?
4 # «Hvis Gud er god, hvorfor finnes det jordskjelv?» Hvilket svar viser at man har **forstått** spørsmålet? # Det er vanskelig, og troende svarer ulikt # Jordskjelv skjer mest i andre land|Spørsmålet er dumt, så la oss skifte tema|Jordskjelv måles med en egen skala # Noen sier at vi ikke kan forstå Guds plan, andre at Gud lider sammen med oss. Noen mister troen, og andre finner den. # Svarer alle fire på det som blir spurt om?
4 # Bollen deles etter **innsats**. Hvem kan komme dårlig ut av det? # En som er syk og ikke kan gjøre så mye # En som er sterk og har god tid|En som har øvd i mange år|En som liker boller godt # Derfor bruker samfunnet flere måter å dele på. Lønn går ofte etter innsats, og sykehjelp etter behov. # Hva om noen ikke *kan* yte like mye?
4 # «Det er ikke min skyld at andre er fattige.» Hva er det beste **svaret**? # Man kan ha ansvar for å hjelpe uten å ha skyld # Det er alltid din skyld når noen er fattige|Fattige kan bare flytte til et annet land|Da er det heller ingen andre som trenger å hjelpe # Ser du noen falle i vannet, er det ikke din skyld. Men hvis du kan hjelpe, bør du. # Er skyld og ansvar det samme?
4 # Hva er forskjellen på **veldedighet** og **rettighet**? # Veldedighet er en gave, en rettighet har man krav på # Veldedighet er for barn, rettighet er for voksne|Veldedighet er i Norge, rettighet er i utlandet|Det er bare to ord for å gi bort penger # Skole er en rettighet for alle barn. Da slipper man å være avhengig av at noen er snille. # Hva skjer hvis den snille slutter å gi? # krigbarn
4 # Et spørsmål er uten fasit. Hva gjør at ett svar likevel kan være **bedre** enn et annet? # Det har gode grunner og tåler motspørsmål # Det er sagt av den som er eldst i rommet|Det er kortest og lettest å huske|Det er det første man kommer på # Sokrates brukte nettopp motspørsmål for å prøve om et svar holdt. # Tenk på det Sokrates gjorde.
5 # Tenk deg at du skal lage reglene for et samfunn **før** du vet om du blir født rik, fattig, frisk eller syk. Hva ville de fleste trolig valgt? # Regler som også er gode for dem som har det verst # Regler som bare er gode for de rikeste|Ingen regler, så alle kan gjøre som de vil|Regler som gjelder annenhver dag # Dette er et tankeeksperiment av filosofen John Rawls. Når du ikke vet hvem du blir, må du tenke på alle. # Hva om det var du som endte nederst?
5 # Hvorfor er det **vanskelig** å svare på om verden blir bedre? # Noe går fram, og noe går tilbake # Ingen har noen gang samlet inn tall|Det er forbudt å mene noe om det|Verden er nøyaktig slik den alltid har vært # Flere går på skole og færre dør som små enn før. Samtidig er det kriger og klimaendringer. # Må svaret være ja eller nei?
5 # En klasse diskuterer om man kan være lykkelig når andre lider. Hvilket innlegg **bygger på** det en annen sa? # «Du sa at vi må hjelpe først. Men orker vi det hvis vi aldri er glade?» # «Jeg mener det samme som jeg sa i sted, og nå gidder jeg ikke mer.»|«Kan vi ikke heller snakke om hva vi skal ha til lunsj?»|«Det der er bare tull, og det skjønner jo alle.» # Den gjentar poenget til den andre og stiller et nytt spørsmål. # Hvem viser at de har lyttet?
5 # Hva er den **mest presise** måten å si det på? # Mange religioner lærer at man skal hjelpe den som lider # Alle religioner har det samme svaret på hvorfor vi lider|Religiøse mennesker lider mindre enn andre|Bare religiøse mennesker bryr seg om fattige # Rådet om å hjelpe er felles, men forklaringene på lidelsen er ulike. Humanister og andre hjelper også. # Hva er likt, og hva er ulikt? # lidelse`,
  T: [{ sp: "Hvordan kan vi best svare på dette spørsmålet?", kurver: ["Undersøke", "Begrunne", "Tro"], hva: ["kan besvares ved å undersøke", "må begrunnes og diskuteres", "handler om hva man tror"], hint: "Kan det telles eller måles? Handler det om hva vi *bør*? Eller kan ingen sjekke det?", ting: `0 # Hvor mange mennesker bor det på jorda?
0 # Hvor lenge lever folk i ulike land?
0 # Blir barn sykere av skittent vann?
0 # Hvor mange familier i Norge har lite penger?
0 # Hvor mye mat blir kastet hvert år?
1 # Bør alle ha like mye?
1 # Er det rett å kaste mat?
1 # Skal vi hjelpe først her hjemme eller der det er verst?
1 # Bør barn få stemme ved valg?
1 # Er det greit å bli veldig rik?
2 # Finnes det et liv etter døden?
2 # Har Gud en plan med alt?
2 # Har vi levd før?
2 # Finnes det en himmel?` }, { fra: 2, vekt: 3.5, sp: "Hvilken måte å dele på er dette?", kurver: ["Likt", "Etter behov", "Etter innsats"], hva: ["er å dele likt", "er å dele etter behov", "er å dele etter innsats"], hint: "Får alle det samme, får den mest som trenger det, eller får den mest som har gjort mest?", ting: `0 # Hver elev får to epler.
0 # Alle får én stemme ved valget.
0 # Kaken blir delt i seks like biter til seks barn.
0 # Alle får fem minutter hver på huska.
1 # Den som er mest syk, får komme først til legen.
1 # Eleven med dårlig syn får sitte foran.
1 # Den som ikke har mat med, får av de andre.
1 # Familien med minst penger slipper å betale for turen.
2 # Den som plukket flest flasker, får mest av panten.
2 # Den som øvde mest, får hovedrollen.
2 # Den som måkte hele innkjørselen, får hele lønnen.
2 # Laget som scorer flest mål, får pokalen.` }],
  S: `1 # Noen spørsmål har ingen fasit. # Alle spørsmål har ett riktig svar i en bok.
1 # Levekår handler om hvordan folk har det. # Levekår handler om hårklipp.
2 # Andelen svært fattige i verden er lavere enn i 1990. # Andelen svært fattige i verden er høyere enn noen gang.
2 # Noen barn i Norge vokser opp med lite penger. # Ingen i Norge har for lite penger.
3 # En god mening har en begrunnelse. # En god mening er den som blir sagt høyest.
3 # Religioner har ulike svar på hvorfor vi lider. # Alle religioner har nøyaktig det samme svaret på hvorfor vi lider.
4 # Man kan ha ansvar uten å ha skyld. # Man har bare ansvar for det man har skyld i.
4 # Det finnes flere rettferdige måter å dele på. # Å dele likt er alltid det mest rettferdige.
5 # Et svar uten fasit kan likevel være godt eller dårlig begrunnet. # Når det ikke finnes fasit, er alle svar like gode.
5 # Humanister og religiøse kan hjelpe sammen. # Bare religiøse mennesker hjelper andre.`,
  K: `345 # Dere skal ha en god samtale om et stort spørsmål. Sett i rekkefølge. # Velg et spørsmål alle lurer på|La alle tenke litt i stillhet|Del tanker og grunner|Prøv tankene med eksempler og innvendinger|Oppsummer hva dere er enige og uenige om # Man trenger tid til å tenke før man deler. # Målet er ikke å vinne, men å forstå mer enn da dere begynte.`,
  L: `12 # Spørsmål om det å være til kalles [eksistensielle|matematiske]. De har ofte [ingen fasit|bare ett svar].
3 # Mat, helse, skole og trygghet er en del av folks [levekår|livssyn].
45 # Å dele etter [behov|innsats] betyr at den som trenger mest, får mest. Å dele etter [innsats|behov] betyr at den som har gjort mest, får mest.`,
  E: [[4, 5, 2, (n, r) => { const [sp, sjekk, eks] = r.av(FRIT); return { type: "fri", sp, min: 25, sjekk, eksempel: eks, hint: "Skriv først det du mener. Skriv så «fordi», og fortsett." }; }]]
});

/* ============================== KLIMA, NATUR OG ANSVAR ============================== */
Object.assign(FIG, {
  synpaa: () => F.tabell([["Hvem?", "En viktig tanke om naturen"], ["kristendom og jødedom", "mennesket skal dyrke og passe jorda"], ["islam", "mennesket er forvalter, khalifa"], ["hinduisme og buddhisme", "skad ikke noe levende"], ["samisk tradisjon", "ta ikke mer enn du trenger"], ["humanisme", "ansvar for dem som kommer etter oss"]]),
  temp: () => F.flyt(["Vi brenner olje, kull og gass", "Det blir mer CO₂ i lufta", "Jorda holder på mer varme", "Is smelter, og været blir villere"]),
  hage: () => F.kilde("Gud satte mennesket i Edens hage for at det skulle dyrke og passe den.", { slag: "Fra 1. Mosebok, fritt gjenfortalt", hvem: "felles for jøder og kristne" }),
  naessk: () => F.kilde("Et tre er verdifullt i seg selv. Det trenger ikke være nyttig for oss.", { slag: "Tenkt gjenfortelling", hvem: "slik Arne Næss tenkte", tenkt: true }),
  fjell: () => F.chat([["Mikkel", "Vindmøller gir strøm uten utslipp. Vi må bygge flere!"], ["Elle", "Men ikke der reinen beiter. Da mister vi levebrødet."], ["Tor", "Kan vi bruke mindre strøm først?"], ["Aida", "Eller bygge dem der det alt er fabrikker?"]]),
  elv: () => F.kilde("I 2017 fikk elven Whanganui på New Zealand rettigheter som en person. Maoriene der sier: Jeg er elven, og elven er meg.", { slag: "Fra nyhetene, gjenfortalt" }),
  ulikt: () => F.kilde("Øya vår blir mindre for hvert år. Vi har nesten ikke biler her. Likevel er det vi som må flytte først.", { slag: "Tenkt brev", hvem: "en jente på en lav øy i Stillehavet", tenkt: true }),
  jordtab: () => F.tabell([["Tenkemåte", "Spørsmål om klima"], ["pliktetikk", "Hva skylder vi dem som kommer etter oss?"], ["konsekvensetikk", "Hva hjelper mest?"], ["dydsetikk", "Hva gjør et måteholdent menneske?"], ["nærhetsetikk", "Hvem trenger meg akkurat nå?"]])
});
sjette({
  id: "kr6-klima", navn: "Klima, natur og ansvar", ikon: "🌱", om: "Hva sier religioner, livssyn og filosofer om kloden, og hvem har ansvaret?",
  forklar: () => [
    { t: "Først det vi **vet**: Jorda er over én grad varmere enn for 150 år siden, og det er menneskene som er hovedårsaken. Når vi brenner olje, kull og gass, slipper vi ut CO₂ som holder på varmen. Forskere over hele verden er enige om dette.", f: FIG.temp() },
    { t: "Så det vi må **diskutere**: Hva bør vi gjøre, hvem skal betale, og hva må vi gi avkall på? Det er *verdispørsmål*. Der kan kloke folk være uenige. Religioner, livssyn og filosofi gir oss ulike grunner å tenke med. Her er noen av dem:", f: FIG.synpaa() },
    { t: "I Bibelen og Toraen får mennesket ansvar for hagen. Kristne kaller det **forvalteransvar**. Jøder har regelen *bal tashchit*, «du skal ikke ødelegge», og en egen nyttårsdag for trærne, *tu bisjvat*. I islam er mennesket **khalifa**, Guds forvalter på jorda. I 2015 skrev paven brevet *Laudato si'* om å ta vare på jorda.", f: F.rute("skapelsen", "d3", { alt: "Tørt land med gress, blomster og trær" }) },
    { t: "I hinduismen og buddhismen er **ahimsa** viktig: ikke skad noe levende. I samisk tradisjon skal man ikke ta mer enn man trenger, og mange lærer å be om lov før de slår leir. En humanist sier at vi skylder *kommende generasjoner*, de som skal leve etter oss, en god klode. Det som dekker behovene i dag uten å ødelegge for dem, kaller vi **bærekraftig**. *Måtehold*, å nøye seg med det som er nok, kan hjelpe.", f: F.bilde("sieidi", { navn: ["fjell", "vann", "vern"] }) },
    { t: "Den norske filosofen **Arne Næss** (1912–2009) skapte *dypøkologien*. Han mente at naturen har **egenverdi**, verdi i seg selv. Andre legger mest vekt på **nytteverdien**: Naturen er verdifull fordi mennesker og dyr trenger den. Et eksempel er elven *Whanganui* på New Zealand. Den fikk rettigheter som en person i 2017. Hvilken av de to tankene passer det med?", f: F.filosof("naess") },
    { t: "Klima handler også om **rettferdighet**. Noen har sluppet ut mye, og andre blir rammet først. *Klimarettferdighet* betyr at ansvar og hjelp blir delt på en rettferdig måte. Og gode ting kan krasje: Vindmøller gir strøm uten utslipp, men de kan ødelegge natur og beiteland for rein. Da må man høre på alle og veie grunnene.", f: FIG.fjell() },
    { t: "**Husk:** Fakta sier hva som *skjer*. Verdier sier hva vi *bør* gjøre. **Vanlig feil:** å tro at én person må redde alt. Du har ansvar for ditt, men de største valgene tas av mange sammen: familier, bedrifter og land. Mye går framover, og blir du urolig, hjelper det å snakke med noen.", f: F.flyt(["Hva vet vi?", "Hva er viktig for oss?", "Hvem blir rammet?", "Hva kan vi gjøre sammen?"]) }
  ],
  DEL: [{ g: "2345", b: "etikk", k: "plikt konsekvens dyd naerhet", former: ["besk"], t: { plikt: "Vi skylder dem som kommer etter oss en god klode, uansett hva andre gjør.", konsekvens: "Vi bør velge det tiltaket som kutter mest utslipp.", dyd: "Jeg vil være en som tar vare på ting og ikke sløser.", naerhet: "Når jeg møter en som har mistet huset i flommen, må jeg hjelpe." }, hint: "Handler argumentet om en plikt, om følger, om egenskaper eller om et møte?" }],
  B: `forvalteransvar # tanken om at mennesket skal passe på jorda for Gud
khalifa # forvalter eller stedfortreder for Gud på jorda i islam
bal tashchit # jødisk regel om ikke å ødelegge uten grunn
tu bisjvat # nyttårsdagen for trærne i jødedommen
ahimsa # å ikke skade noe levende
dypøkologi # tanken om at naturen har verdi i seg selv
egenverdi # at noe er verdifullt uten å være nyttig
nytteverdi # at noe er verdifullt fordi vi kan bruke det
bærekraftig # som dekker behovene i dag uten å ødelegge for dem som kommer etter
klimarett­ferdighet # at ansvar og hjelp blir delt på en rettferdig måte
utslipp # gasser og avfall som slippes ut i naturen
måtehold # å nøye seg med det som er nok
kommende generasjoner # de som skal leve etter oss`,
  Q: `1 # Hva er **hovedårsaken** til at jorda blir varmere nå? # Utslipp fra mennesker # At sola kommer nærmere|At det bor flere dyr på jorda|At vi har fått flere vulkaner # Vi brenner olje, kull og gass, og da kommer det mer CO₂ i lufta. # Hva brenner vi? # temp
1 # Hvilken norsk filosof er kjent for **dypøkologien**? # Arne Næss # Kristian Horn ~ Han var den første lederen for Human-Etisk Forbund.|Henrik Wergeland ~ Han kjempet for at jøder skulle få komme til Norge.|Thomas von Westen ~ Han var misjonær. # Han var også fjellklatrer og bodde lange tider i en hytte høyt oppe under fjellet Hallingskarvet. # Du så portrettet hans. # f:naess
1 # Hva heter tanken om at mennesket skal passe på jorda for Gud? # Forvalteransvar # Fornorsking|Overlevering|Skriftemål # En forvalter passer på noe som tilhører en annen. # Hva gjør en som forvalter noe?
1 # Hva betyr det at noe er **bærekraftig**? # Det kan fortsette uten å ødelegge # Det er sterkt nok til å bære stein|Det er laget av bær|Det er dyrt å kjøpe # De som lever etter oss, skal også ha det godt. # Tenk på dem som kommer etter oss.
1 # Hva feirer mange jøder på **tu bisjvat**? # Trærnes nyttår # Lysene i tempelet ~ Det er hanukka.|Utferden fra Egypt ~ Det er pesach.|At skolen begynner # Mange spiser frukt og planter trær. # Det er noe som vokser i skogen.
2 # Hva betyr **khalifa** når det handler om naturen? # Forvalter for Gud # Fiende av Gud|Et tre i ørkenen|En pilegrimsreise # Koranen sier at Gud satte mennesket til khalifa på jorda. Ordet er også brukt om ledere, kalifer. # Se på raden om islam. # synpaa
2 # Hva skulle mennesket gjøre i **Edens hage**, ifølge kilden? # Dyrke og passe den # Selge den og flytte|Hugge ned alle trærne|Bygge en stor by # Mange kristne og jøder bruker dette som grunn til å verne naturen. # Hvilke to ord beskriver oppgaven? # hage
2 # Hva mener vi med at noe har **egenverdi**? # Det er verdifullt i seg selv # Det er verdt mye penger|Det er noe man eier selv|Det er nyttig for bønder # Arne Næss mente at en elv eller en bille har slik verdi. # Trenger treet å være nyttig? # naessk
2 # Hva sier samisk tradisjon ofte om å **høste** fra naturen? # Ta ikke mer enn du trenger # Ta alt før noen andre gjør det|Ta bare det som er rødt|Ta ingenting, for alt er farlig # Tanken henger sammen med respekt for steder, dyr og dem som kommer etter. # Finn raden om samisk tradisjon. # synpaa
2 # Hvilket av disse er et **faktum** og ikke en mening? # Jorda er over én grad varmere enn for 150 år siden # Alle bør slutte å fly med en gang|Vindmøller er stygge i landskapet|Norge bør betale mest # Temperaturen kan måles. Hva vi *bør* gjøre, må vi diskutere. # Hvilken setning kan måles?
3 # Jenta på øya synes det er **urettferdig**. Hvorfor? # De slipper ut lite, men rammes først # De slipper ut mest av alle i verden|De får for mye regn om vinteren|De har ikke lov til å ha biler # Dette kalles klimarettferdighet. # Hvem har laget problemet, og hvem merker det? # ulikt
3 # Hva er forskjellen på **egenverdi** og **nytteverdi** når det gjelder en skog? # Den ene gjelder skogen selv, den andre hva vi får av den # Den ene gjelder om vinteren, den andre om sommeren|Den ene gjelder små skoger, den andre store skoger|Den ene er for kristne, den andre er for muslimer # Vi får tømmer, bær og frisk luft av skogen. Næss ville sagt at den er verdifull også uten det. # Hva er skogen verdt hvis ingen mennesker fantes?
3 # Hvorfor er **vindmøller i beiteland** et ekte dilemma? # Begge sider vil beskytte noe viktig # Ingen av dem har noen gode grunner|Den ene siden lyver om alt|Det finnes en regel som løser det helt # Strøm uten utslipp er viktig. Det er også natur, og retten samer har til å drive med rein. # Hva vil Mikkel verne, og hva vil Elle verne? # fjell
3 # Hva gjør Tor og Aida i samtalen som er **nyttig**? # De leter etter flere løsninger # De sier at de andre er dumme|De skifter tema til noe annet|De bestemmer hvem som har vunnet # I et dilemma er det lurt å spørre: Finnes det en tredje mulighet? # Er det bare to valg? # fjell
3 # En hindu, en kristen og en humanist rydder en strand sammen. Hva er **sant**? # De kan ha ulike grunner for det samme # De må først bli enige om hvem som skapte havet|Bare den ene gjør det av en ekte grunn|De må ha samme livssyn for å samarbeide # Den ene tenker kanskje på ahimsa, den andre på forvalteransvar og den tredje på barnebarna. # Må man være enig om hvorfor for å gjøre noe sammen?
4 # «Vi skylder barna våre en god klode, uansett hva det koster.» Hvilken **tenkemåte** bygger det på? # Pliktetikk # Konsekvensetikk ~ Da ville man regnet på hva som gir best resultat.|Dydsetikk ~ Da ville man spurt hva slags menneske man vil være.|Nærhetsetikk ~ Da ville man tatt utgangspunkt i et møte med et menneske. # Ordet «skylder» og «uansett» peker mot en plikt. # Se etter ordene «skylder» og «uansett». # jordtab
4 # «Vi bør velge det som kutter mest utslipp for pengene.» Hvilken **tenkemåte**? # Konsekvensetikk # Pliktetikk ~ Da ville man snakket om hva som er rett uansett resultat.|Dydsetikk ~ Da ville man snakket om å være måteholden.|Nærhetsetikk ~ Da ville man snakket om et menneske man møter. # Her er det resultatet som teller. # Er det følgene som teller? # jordtab
4 # Elven fikk rettigheter som en person. Hvilken **tanke** passer det med? # At naturen har verdi i seg selv # At elver kan snakke i telefonen|At elven må gå på skole|At mennesker ikke trenger vann # To mennesker taler på vegne av elven når noen vil gjøre noe med den. # Hva ville Arne Næss sagt? # elv
4 # Noen leser «legg jorden under dere» i Bibelen som en **tillatelse** til å bruke alt. Andre leser det som et **ansvar**. Hva viser det? # Den samme teksten kan tolkes på ulike måter # Den ene har lest i feil bok|Bibelen handler ikke om naturen|Alle kristne er enige om klima # I 2015 skrev pave Frans et langt brev, *Laudato si'*, der han sa at teksten ikke gir oss lov til å herje med jorda. # Hva gjør mennesker med gamle tekster?
4 # Hva er **svakheten** ved å si: «Det nytter ikke at jeg gjør noe, for jeg er bare én»? # Alle kan si det samme, og da skjer ingenting # Det er ikke lov å si noe slikt på skolen|Det er bare voksne som kan gjøre noe|Én person kan stoppe alle utslipp alene # Mange små valg blir store sammen, og folk påvirker hverandre. Men de største valgene må land og bedrifter ta. # Hva om alle tenkte slik?
5 # Skal land som har sluppet ut mest **før**, eller land som slipper ut mest **nå**, gjøre mest? Hvilket argument passer til det **første**? # Den som har laget problemet, bør rydde opp # Det er dagens utslipp vi kan stoppe|Alle land bør gjøre nøyaktig like mye|De som er flest, bør bestemme # Begge syn har gode grunner, og landene i verden forhandler om dette hvert år. # Hvem har ansvaret når man ser bakover i tid?
5 # Hvem kan **ikke** være med i diskusjonen, selv om den handler om dem? # De som ikke er født ennå # De som bor på landet|De som er imot vindmøller|De som er over atten år # Derfor spør filosofer om hvem som skal tale på vegne av kommende generasjoner. # Hvem blir berørt om hundre år?
5 # Hvilken setning **blander** fakta og verdier? # Det er blitt varmere, og derfor er det galt å fly # Det er mer CO₂ i lufta nå enn for hundre år siden|Isbreer i Norge er blitt mindre|Jeg synes at vi bør ta tog når vi kan # Den går rett fra et faktum til en dom. Imellom mangler en begrunnelse: Hvorfor er akkurat det galt, og for hvem? # Hvor mangler det et ledd?
5 # Hva er det **beste** motargumentet mot at naturen bare er til for mennesker? # Andre levende vesener kan også ha det godt eller vondt # Mennesker liker best å være inne når det regner|Naturen er mye større enn et hus|Det finnes naturprogrammer på TV # Den som er uenig, kan svare at det likevel er vi mennesker som må velge og ta ansvaret. # Hva om noe annet enn oss også kan lide?`,
  T: [{ sp: "Er dette fakta eller en verdi?", kurver: ["Fakta", "Verdi"], hva: ["er fakta", "er en verdi"], hint: "Kan det måles eller sjekkes? Eller sier setningen hva som er godt, viktig eller rett?", ting: `0 # Det blir mer CO₂ i lufta når vi brenner kull.
0 # Isbreene i Norge er mindre enn for hundre år siden.
0 # Havet stiger.
0 # Et tog slipper ut mindre enn et fly på samme tur.
0 # Vindmøller lager strøm av vind.
0 # Rein trenger store områder for å finne mat. # # 2
1 # Vi bør tenke på dem som kommer etter oss.
1 # Natur er viktigere enn strøm.
1 # Billig strøm er viktigere enn fin utsikt.
1 # Rike land bør betale mest.
1 # Det er galt å utrydde en dyreart.
1 # Alle bør få bestemme selv hva de spiser. # # 2` }, { fra: 2, vekt: 3.5, sp: "Hvilken begrunnelse for å ta vare på naturen er dette?", kurver: ["Gud har gitt oss ansvaret", "Naturen har egenverdi", "Vi trenger den selv"], hva: ["viser til at Gud har gitt oss ansvaret", "viser til at naturen har egenverdi", "viser til at vi trenger naturen"], hint: "Handler det om Gud, om naturen for dens egen skyld, eller om nytte for mennesker?", ting: `0 # «Jorda er skapt, og vi er satt til å passe den.»
0 # «Mennesket er khalifa på jorda.»
0 # «Vi eier ikke jorda. Vi har fått den til låns av Skaperen.»
0 # «I Edens hage fikk vi en oppgave.»
1 # «Elven har rett til å renne fritt for sin egen skyld.»
1 # «En bille er verdifull selv om ingen ser den.»
1 # «Skogen er ikke til for oss. Den bare er.»
1 # «Et fjell trenger ikke være nyttig.»
2 # «Uten bier får vi mindre mat.»
2 # «Rent vann gjør at vi holder oss friske.»
2 # «Skogen gir oss tømmer og hindrer ras.»
2 # «Turister kommer for å se fossen.»` }],
  S: `1 # Mennesker er hovedårsaken til at jorda blir varmere nå. # Mennesker har ingenting med klimaendringene å gjøre.
1 # Mange religioner lærer at man skal ta vare på naturen. # Ingen religioner sier noe om naturen.
2 # Arne Næss mente at naturen har verdi i seg selv. # Arne Næss mente at naturen bare er til for å brukes.
2 # Ahimsa betyr å ikke skade. # Ahimsa betyr å hugge skog.
3 # Folk kan være enige om fakta og uenige om løsninger. # Den som er enig om fakta, er alltid enig om løsningene.
3 # Noen land blir rammet hardere enn andre. # Klimaendringene rammer alle land helt likt.
4 # Den samme teksten kan tolkes ulikt. # En hellig tekst kan bare forstås på én måte.
4 # Å bygge ut ren energi kan også skade natur. # Ren energi har ingen ulemper.
5 # De som ikke er født ennå, kan ikke stemme. # De som ikke er født ennå, bestemmer klimapolitikken.
5 # Å ta ansvar er ikke det samme som å ha all skylden. # Den som tar ansvar, har all skylden.`,
  K: `345 # Kommunen skal velge hvor den skal bygge kraftverk. Sett en god prosess i rekkefølge. # Finn ut hva vi vet|Fortell det til dem som blir berørt, og lytt|Lag flere forslag|Vei fordeler og ulemper|Bestem og begrunn valget # Man bør vite og lytte før man foreslår. # Folk kan godta et valg de er uenige i hvis de er blitt hørt.`,
  L: `1 # Tanken om at mennesket skal passe jorda for Gud, heter [forvalteransvar|avlat]. I islam brukes ordet [khalifa|kippa].
2 # Arne Næss mente at naturen har [egenverdi|bare nytteverdi]. Tanken hans heter [dypøkologi|økumenikk].
3 # Noe som er [bærekraftig|tilfeldig], ødelegger ikke for dem som kommer [etter|før] oss.
45 # At jorda blir varmere, er et [faktum|ønske]. Hva vi bør gjøre, er et [verdispørsmål|regnestykke].`,
  RA: `Dypøkologi # Næss # Kant|Platon|Luther
Forvalter i islam # khalifa # imam|khanda|halal
Trærnes nyttår # tu bisjvat # pesach|holi|vaisakhi
Ikke skade # ahimsa # avlat|zakat|samsara
Verdi i seg selv # egenverdi # pris|nytte|lønn
Verdi fordi vi bruker # nytteverdi # egenverdi|menneskeverd|dyd
Holder over tid # bærekraftig # gammeldags|dyrt|hellig
Brev fra paven 2015 # Laudato si' # Koranen|Talmud|katekismen
Elv med rettigheter # Whanganui # Ganges|Glomma|Jordan
Gass som varmer # CO₂ # oksygen|helium|nitrogen
Nok er nok # måtehold # overmot|sløseri|skryt`
});

}
