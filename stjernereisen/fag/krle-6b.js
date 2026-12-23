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
  tregrener: () => F.flyt([{ t: "Én kirke", u: "fram til 1054" }, { t: "Katolsk og ortodoks", u: "kirken deles i 1054" }, { t: "Protestantisk", u: "deles fra den katolske på 1500-tallet" }], { ned: true }),
  kirketab: () => F.tabell([["", "Katolsk", "Ortodoks", "Luthersk"], ["Øverste leder", "paven", "patriarker i flere land", "biskoper, ingen felles leder"], ["Dåp", "barn", "barn, dyppes helt under", "barn"], ["Kjennetegn i rommet", "helgener og skriftestol", "ikonvegg", "prekestol og alter"], ["Kan prester gifte seg?", "som regel nei", "ja, før de blir prester", "ja"]]),
  frikirker: () => F.tabell([["Trossamfunn", "Kjent for"], ["pinsebevegelsen", "Den hellige ånd og livlig lovsang"], ["baptistene", "dåp av ungdom og voksne"], ["metodistene", "et liv i bønn og hjelp til andre"], ["Frelsesarmeen", "uniformer, musikk og sosialt arbeid"], ["adventistene", "hviledag på lørdag"]]),
  maria: () => F.kilde("Messen er på polsk klokka ni og på norsk klokka elleve. I benken min sitter det folk fra Filippinene, Vietnam og Bergen.", { slag: "intervju", hvem: "Maria, 12 år, katolikk", tenkt: true }),
  petros: () => F.kilde("Vi står nesten hele gudstjenesten. Mamma kysser ikonet når vi kommer inn. Påsken vår er ofte senere enn den i kalenderen på skolen.", { slag: "intervju", hvem: "Petros, 11 år, ortodoks", tenkt: true }),
  daniel: () => F.kilde("Jeg ble ikke døpt som baby, men velsignet. Da jeg var 14 år, ble jeg dyppet helt under vann. Jeg ville velge det selv.", { slag: "intervju", hvem: "Daniel, 15 år, baptist", tenkt: true }),
  ssbk: () => F.stolper([["Den norske kirke", 3453], ["Andre kristne", 384], ["Islam", 197], ["Livssyn", 147]], { tittel: "Medlemmer i tusen, 1. januar 2025 (SSB)" }),
  tidk: () => F.tidslinje([[1054, "Kirken deles i øst og vest"], [1517, "Reformasjonen begynner"], [1738, "Metodismen vokser fram"], [1865, "Frelsesarmeen begynner"], [1906, "Pinsebevegelsen til Norge"]])
});
sjette({
  id: "kr6-retninger", navn: "Kristne kirker side om side", ikon: "⛪", om: "Katolikker, ortodokse, lutheranere, pinsevenner og flere: hva er felles, og hva er ulikt?",
  forklar: () => [
    { t: "Det finnes over to milliarder kristne i verden, og de hører til i mange ulike kirker. Alle de store kirkene tror på **én Gud**, på **Jesus** som Guds sønn og på **Bibelen**. Men de feirer, leder og pynter ulikt. En kirke eller menighet kalles også et *trossamfunn*.", f: FIG.tregrener() },
    { t: "I **1054** ble kirken delt i to. I vest fikk vi den **katolske** kirken med paven i Roma, og i øst de **ortodokse** kirkene. Et ortodokst kirkerom har en vegg av ikoner foran alteret. Den heter *ikonostase*. Trykk deg rundt.", f: F.bilde("ortodoks", { utforsk: true }) },
    { t: "Den **katolske** kirken er den største av alle, og omtrent halvparten av verdens kristne hører til der. Katolikker har sju *sakramenter*, hellige handlinger. De ærer Maria og helgenene, men de *tilber* bare Gud. Sammenlign med rommet du så nettopp.", f: F.bilde("katolsk", { utforsk: true }) },
    { t: "På 1500-tallet kom de **protestantiske** kirkene. Den norske kirke er *luthersk*. Den legger vekt på ordet, dåpen og nattverden, og den har to sakramenter. Kvinner kan bli prester og biskoper: *Ingrid Bjerkås* var den første presten i 1961, og *Rosemarie Köhn* ble biskop i 1993.", f: FIG.kirketab() },
    { t: "Mange mindre kirker vokste fram fordi folk savnet noe. **Baptistene** mener at man skal være gammel nok til å velge dåpen selv. **Pinsebevegelsen** kom til Norge i 1906 og legger vekt på Den hellige ånd, sang og bønn. **Frelsesarmeen** kom i 1888 og hjelper folk som har det vanskelig.", f: FIG.frikirker() },
    { t: "**Hvor mange er med?** Den norske kirke hadde nesten 3,5 millioner medlemmer ved årsskiftet 2024–2025. Andre kristne trossamfunn hadde rundt 384 000. Mange av dem er katolikker og ortodokse som har flyttet hit fra andre land. Husk: Å være medlem er ikke alltid det samme som å tro.", f: FIG.ssbk() },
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
2 # Når ble kirken delt i en vestlig og en østlig del? # 1054 # 1517 ~ Da begynte reformasjonen.|1349 ~ Da kom svartedauden til Norge.|1906 ~ Da kom pinsebevegelsen til Norge. # Paven i Roma og patriarken i Konstantinopel ble uenige om makt og lære. # Se på det første året på linjen. # tidk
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
4 # Hvorfor er tallet på medlemmer ikke et **sikkert mål** på hvor mange som tror? # Noen er medlem uten å tro, og andre tror uten å være medlem # Tallene er hemmelige og finnes ikke i noen bok|Alle i Norge er medlem av alle kirkene|Statistisk sentralbyrå teller bare menn og kvinner over 70 # Mange ble meldt inn som barn. SSB skriver selv at medlemstall ikke måler tro. # Kan man stå på en liste uten å mene noe om den? # ssbk
4 # Mange frikirker ble til fordi noen **savnet** noe i den store kirken. Hvilket mønster ligner det mest på? # Luther, som også ville forbedre kirken # Olav, som gjorde Norge kristent med makt|Snorre, som skrev ned gamle sagaer|Hypatia, som underviste i matematikk # Fornyere begynner ofte innenfor kirken. Når de ikke blir hørt, starter de noe nytt. # Hvem kjenner du som ville forbedre kirken han var i?
4 # Kirker er uenige om kvinner kan være prester. Hva er den mest **rettferdige** måten å skrive om det på? # Forklare hvordan hver side begrunner synet sitt # Bare skrive om den siden som er størst|Si at uenigheten ikke finnes|Skrive at katolikker ikke er ordentlige kristne # Den katolske kirken viser til at Jesus valgte tolv menn. Lutherske kirker viser til at alle er like for Gud. Det finnes også katolikker som ønsker en endring. # Hvordan får begge sider en ærlig sjanse?
4 # Hva er grunnen til at det står «katolikker **og andre** kristne» i en god fagtekst? # Katolikker er også kristne # Katolikker er ikke kristne|Det finnes bare to slags kristne|«Andre» betyr dem som ikke tror # Skriver man «kristne og katolikker», høres det ut som om katolikker er noe annet. # Er eple en frukt? Hva blir da «epler og frukt»?
5 # To kirker låner bygning av hverandre. Den ene vil dekke til et bilde av Maria. Hva er en **økumenisk** måte å løse det på? # Snakke om hva bildet betyr for hver av dem # La den som er sterkest, bestemme|Male over bildet når ingen ser på|Slutte å snakke med hverandre # Økumenikk betyr ikke at alle må bli like. Man prøver å forstå og finner en løsning begge kan leve med. # Hva er første skritt når noe betyr mye for noen?
5 # Hvilken påstand om kristendommen er **mest presis**? # De store kirkene deler mye, men er uenige om ledelse og skikker # Alle kirker er helt like, bare med ulike navn|Det finnes bare én ekte kirke, og resten er feil|Kristendom og katolsk tro er to ulike religioner # Den gir både det felles og det ulike, uten å dømme. # Hvilken setning ville både en katolikk og en pinsevenn kunne godta?
5 # Hvorfor kan man si at **innvandring** har gjort kristendommen i Norge mer mangfoldig? # Mange nye medlemmer er katolikker og ortodokse # Alle som flytter til Norge, blir lutheranere|Innvandrere har stengt de gamle kirkene|Kristendommen kom til Norge først i vår tid # Mange tenker mest på islam, men et stort antall av dem som flytter hit, er kristne fra blant annet Polen, Filippinene, Eritrea og Ukraina. # Hvor kom familiene til Maria og Petros fra?
5 # Hva er en **svakhet** ved å tegne kirkehistorien som tre rette bokser? # Den viser ikke alle de små kirkene og uenighetene # Den viser for mange detaljer på en gang|Den kan bare leses av prester|Den sier at det aldri har vært noen deling # En modell forenkler. I virkeligheten finnes tusenvis av kirker, og noen gamle kirker, som den koptiske, skilte seg ut enda før 1054. # Hva får du ikke se på figuren? # tregrener`,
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
2 # katekismen som ble skrevet i Wittenberg` }, { fra: 2, vekt: 3, sp: "Hvilket trossamfunn er dette?", kurver: ["Baptistene", "Pinsebevegelsen", "Frelsesarmeen"], hva: ["passer til baptistene", "passer til pinsebevegelsen", "passer til Frelsesarmeen"], hint: "Dåp som man velger selv, Den hellige ånd, eller uniform og hjelpearbeid?", ting: `0 # navnet betyr å dyppe
0 # dåpen er noe man velger selv
0 # små barn blir velsignet i stedet for døpt # Det gjør pinsevenner også, men baptistene har navn etter dåpen
1 # legger ekstra vekt på Den hellige ånd
1 # kom til Norge med T.B. Barratt
1 # har navn etter en høytid femti dager etter påske
1 # begynte i Los Angeles i 1906
2 # medlemmene kan ha uniform
2 # samler inn penger i gryter før jul
2 # startet av William og Catherine Booth
2 # leies ut senger og suppe til dem som trenger det` }, { fra: 1, til: 4, vekt: 2.5, sp: "Er dette felles for de store kirkene, eller er det noe de er uenige om?", kurver: ["Felles", "Uenige"], hva: ["er felles for de store kirkene", "er noe kirkene er uenige om"], hint: "Tenk på hva både en katolikk, en ortodoks og en lutheraner ville sagt ja til.", ting: `0 # troen på én Gud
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
  grener: () => F.tabell([["Religion", "Noen retninger"], ["islam", "sunni, sjia, ahmadiyya"], ["jødedom", "ortodoks, konservativ, reform"], ["buddhisme", "theravada, mahayana, tibetansk"], ["hinduisme", "vishnuisme, shivaisme, shaktisme"], ["kristendom", "katolsk, ortodoks, protestantisk"]]),
  ssbm: () => F.stolper([["Islam", 197], ["Livssyn", 147], ["Buddhisme", 22], ["Hinduisme", 14], ["Sikhisme", 4], ["Jødedom", 1]], { tittel: "Medlemmer i tusen, 1. januar 2025 (SSB)" }),
  aisha: () => F.kilde("Jeg bruker hijab, og det gjør ikke søsteren min. Begge ber vi. Folk spør meg oftere enn henne hva muslimer mener. Det kan jeg jo ikke svare på!", { slag: "intervju", hvem: "Aisha, 14 år", tenkt: true }),
  ulikejoder: () => F.kilde("Jeg spiser kosher og går i synagogen hver sabbat. Fetteren min tenner bare lys til hanukka. Vi er begge jøder.", { slag: "intervju", hvem: "Miriam, 13 år", tenkt: true }),
  gruppechat: () => F.chat([["Jon", "Buddhister spiser ikke kjøtt!"], ["Linh", "Jeg er buddhist og spiser kylling."], ["Jon", "Da er du ikke ordentlig buddhist."], ["Linh", "Det er ikke du som bestemmer."]]),
  uke: () => F.tabell([["Familien Ali", "I løpet av en vanlig uke"], ["mor", "ber fem ganger om dagen"], ["far", "ber på fredager"], ["storebror", "ber når han har det vanskelig"], ["bestemor", "ber og leser i Koranen hver kveld"]]),
  lag: () => F.flyt([{ t: "Religionen", u: "det mange er enige om" }, { t: "Retningen", u: "for eksempel sunni eller reform" }, { t: "Landet og familien", u: "mat, musikk, språk" }, { t: "Du", u: "det du selv tror og velger" }], { ned: true }),
  overskrift: () => F.kilde("DETTE MENER MUSLIMENE OM JULEFERIEN", { slag: "Overskrift i en avis", hvem: "tre personer er intervjuet i saken", tenkt: true })
});
sjette({
  id: "kr6-mangfold", navn: "Mangfold i religionene", ikon: "🧩", om: "Hvorfor vi sier «mange» og ikke «alle», og hvilke retninger som finnes.",
  forklar: () => [
    { t: "Er alle elevene i klassen like? Nei. Slik er det med religioner også. Innenfor hver religion finnes det **retninger**, ulike land og familier, og til slutt hvert enkelt menneske. Tenk på det som lag på lag:", f: FIG.lag() },
    { t: "**Islam:** Omtrent 85 av 100 muslimer er *sunni*, og de fleste andre er *sjia*. Delingen begynte med uenighet om hvem som skulle lede etter Muhammed. *Sufisme* finnes i begge og handler om å komme nær Gud, ofte med dikt, musikk og bønn. *Ahmadiyya* er en mindre gruppe med en stor moské i Oslo.", f: FIG.grener() },
    { t: "**Jødedom:** *Ortodokse* jøder følger de gamle reglene nøye. *Reformjøder* tilpasser flere av dem til vår tid og har kvinnelige rabbinere. *Konservative* er midt imellom. Mange jøder er lite religiøse, men holder på høytider, mat og historie. Synagogen i Oslo er ortodoks, men medlemmene lever på mange måter.", f: FIG.ulikejoder() },
    { t: "**Buddhisme:** *Theravada* er vanligst i Thailand og på Sri Lanka og legger vekt på munkene og de eldste tekstene. *Mahayana* er vanligst i Kina, Japan og Vietnam. Der hjelper *bodhisattvaer* andre på veien. *Tibetansk* buddhisme har lamaer og fargerike mandalaer.", f: F.bilde("kunst", { navn: true }) },
    { t: "**Religion og kultur** er flettet sammen. En muslim fra Indonesia og en fra Bosnia spiser ulik mat til id. En kristen fra Etiopia og en fra Voss synger helt forskjellig. Klær kan være religion, tradisjon eller bare noe man liker. Trykk på plaggene.", f: F.bilde("klaer", { utforsk: true }) },
    { t: "**Hvordan skrive riktig?** Bruk ord som *noen, mange, de fleste, ofte* og *i denne retningen*. Pass deg for *alle, aldri* og *egentlig*. En person kan fortelle om *sitt* liv, men kan ikke svare for hundre millioner andre.", f: FIG.aisha() },
    { t: "**Husk:** Forskjellene *innenfor* en religion kan være større enn forskjellene *mellom* to religioner. **Vanlig feil:** å si at noen «ikke er en ordentlig» muslim, kristen eller buddhist fordi de lever annerledes enn du trodde. Det er ikke utenforstående som bestemmer det.", f: FIG.gruppechat() }
  ],
  DEL: [{ g: "123", b: "klaer", k: "hijab kippa turban alba kofte", former: ["besk", "trykk"], hint: "Hodeplagg eller drakt? Hvem bruker det?" }, { g: "12", b: "kunst", k: "mosaikk ikon mandala arabesk", former: ["besk", "trykk", "gruppe"] }],
  B: `retning # gruppe innenfor en religion som tenker likt om noe viktig
sunni # den største retningen i islam
sjia # den nest største retningen i islam
ahmadiyya # mindre gruppe i islam med en stor moske på Furuset
sufisme # mystisk tradisjon i islam med vekt på nærhet til Gud
theravada # den eldste retningen i buddhismen, vanlig i Thailand
mahayana # stor retning i buddhismen, vanlig i Japan og Vietnam
bodhisattva # en som venter med nirvana for å hjelpe andre
reformjødedom # retning som tilpasser reglene til vår tid
generalisere # å si at noe gjelder alle ut fra noen få
stereotypi # et forenklet bilde av en hel gruppe
mangfold # at noe finnes i mange ulike former
lama # lærer i tibetansk buddhisme
sekulær # ikke-religiøs`,
  Q: `1 # Hva er den største retningen i **islam**? # Sunni # Sjia ~ Sjia er den nest største.|Reform ~ Reform er en retning i jødedommen.|Theravada ~ Theravada er en retning i buddhismen. # Omtrent 85 av 100 muslimer er sunnimuslimer. # Den begynner på samme måte som den nest største.
1 # Hvilket ord gjør setningen riktigst? «… muslimer faster i ramadan.» # Mange # Alle ~ Noen er syke, små eller velger å la være.|Ingen ~ Det er jo svært mange som faster.|Bare # Ord som «mange» og «de fleste» gir plass til forskjeller. # Pass på ordet som ikke gir plass til unntak.
1 # Hvilken religion har retningene **theravada** og **mahayana**? # Buddhismen # Islam|Jødedommen|Sikhismen # Theravada er vanligst i Sør- og Sørøst-Asia, mahayana i Øst-Asia. # Se på den tredje raden under overskriften. # grener
1 # Hva betyr **mangfold**? # At noe finnes i mange former # At noe er helt likt overalt|At noe er brettet mange ganger|At noe er feil # Mangfold finnes i naturen, i klassen og i religionene. # Hør på begynnelsen av ordet.
1 # Miriam og fetteren hennes lever ulikt. Hva har de **felles**? # Begge er jøder # Begge spiser kosher|Begge går i synagogen hver uke|Begge er kristne # Man kan være jøde på mange måter. For noen handler det mest om tro, for andre om familie og historie. # Les den siste setningen. # ulikejoder
2 # Hva var **sunni** og **sjia** uenige om i begynnelsen? # Hvem som skulle lede etter Muhammed # Hvilken by som er hellig|Om det finnes én eller flere guder|Hvilket språk Koranen er skrevet på # Sjiamuslimene mente at lederen skulle være fra familien til Muhammed, og at Ali var den rette. # Det handlet om ledelse.
2 # Hva kjennetegner **reformjødedommen**? # Reglene tilpasses vår tid # Reglene følges nøyaktig som før|Man har byttet ut Toraen med Koranen|Man har ingen rabbinere i det hele tatt # Her kan kvinner bli rabbinere, og menn og kvinner sitter sammen. # Hva betyr det å reformere noe?
2 # Hva er en **stereotypi**? # Et forenklet bilde av en hel gruppe # Et musikkanlegg med to høyttalere|En ekte beskrivelse av ett menneske|En type skrift på en gammel plakat # «Alle nordmenn elsker å gå på ski» er en stereotypi. Mange gjør det, men langt fra alle. # Tenk på setninger som begynner med «Alle …».
2 # Hva er en **bodhisattva**? # En som hjelper andre før seg selv # En munk som aldri får snakke|Et tempel med sju etasjer|En fest når det er fullmåne # I mahayana er bodhisattvaen et stort forbilde i medfølelse. # Hva venter den med, for andres skyld?
2 # Hvilken religion har flest medlemmer i Norge **etter kristendommen**? # Islam # Buddhismen ~ Den hadde rundt 22 000 medlemmer.|Hinduismen ~ Den hadde rundt 14 000 medlemmer.|Jødedommen ~ Den hadde under tusen medlemmer. # Muslimske trossamfunn hadde rundt 197 000 medlemmer ved starten av 2025. # Finn den lengste stolpen. # ssbm
2 # Hva er en **lama** i religionsfaget? # En lærer i tibetansk buddhisme # Et dyr fra Sør-Amerika ~ Det finnes også, men det er noe annet!|Et teppe man ber på|En sang i moskeen # Den mest kjente er Dalai Lama. Han fikk Nobels fredspris i 1989. # Han som er mest kjent, har ordet i tittelen sin.
3 # Se på familien Ali. Hva er en **riktig** slutning? # De er muslimer på ulike måter # Bare bestemor er en ekte muslim|Far har sluttet å være muslim|Storebror ber mer enn moren # Selv i én familie er det forskjeller. Da må det være mange flere blant nesten to milliarder. # Finn ut hvor ofte hver av dem ber. # uke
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
5 # Medlemstallet for jødedom i Norge er under tusen. Hvorfor kan tallet på **jøder** likevel være høyere? # Ikke alle er medlem av et trossamfunn # Statistikken er laget for hundre år siden|Barn under femten blir telt to ganger|Tallet er i kilo og ikke i personer # Man kan være jøde gjennom familie og historie uten å være medlem. SSB teller bare medlemmer. # Hvem blir telt i en medlemsliste? # ssbm`,
  T: [{ sp: "Hvilken religion hører retningen eller ordet til?", kurver: ["Islam", "Jødedom", "Buddhisme"], hva: ["hører til islam", "hører til jødedommen", "hører til buddhismen"], hint: "Tenk på moske, synagoge og tempel. Hvor passer ordet?", ting: `0 # sunni
0 # sjia
0 # ahmadiyya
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
0 # «Ifølge SSB er det over hundre tusen muslimske medlemmer i Norge.»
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

}
