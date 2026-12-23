/* Stjernereisen: samfunnsfag, 7. trinn, del 2: Stortinget, lov, folkene i Norge, identitet, nett, kilder og egne undersøkelser. Se samfunn-7.js. */
{
/* ---------- Hjelpere (de samme står i begge filene for 7. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Q spørsmål:   grad # spørsmål # svar # feil|feil|feil # forklaring # hint # figur (navn i FIG)
   B begreper:   ord # forklaring
   T situasjoner som hører til i en kurv: kurv (fra 0) # ting # hvorfor # 1 lett eller 2 vanskeligere
   S påstander:  grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   K rekkefølge: grad # spørsmål # a|b|c|d # hint # forklaring
   L setninger:  grad # tekst med [riktig|feil|feil] # forklaring # hint */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor = s => s[0].toUpperCase() + s.slice(1);
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => ({ n: +n, sp, svar, feil: D(feil), los, hint, fig }));
const lesT = s => R(s).map(([k, t, h, v]) => ({ k: +k, t, h: h || "", v: +(v || 1) }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const FIG = {};   // figurene som spørsmålene viser til
const figur = f => { if (!f) return undefined; if (!FIG[f]) throw new Error("ukjent figur: " + f); return typeof FIG[f] === "function" ? FIG[f]() : FIG[f]; };
const punktum = s => /[.!?»]$/.test(s) ? s : s + ".";

const spmO = (Q, n, r) => { const q = r.av(Q.filter(x => x.n === n)); return { type: "valg", sp: q.sp, svar: q.svar, feil: r.trekk(q.feil, 3), fig: figur(q.fig), losning: q.los, hint: q.hint }; };
const begrepO = (B, n, r, k = r.av([["ord", "ord", "par"], ["ord", "par", "hva"], ["hva", "par"], ["hva", "par"], ["par"]][n - 1])) => {
  if (k === "par") { const l = r.trekk(B, n < 2 ? 3 : n < 4 ? 4 : 5); return { type: "par", sp: "Hvilket ord hører til hvilken forklaring?", par: l.map(x => [x[0], x[1]]), hint: "Ta ordet du er sikrest på først. Da blir det færre igjen å velge mellom.", losning: l.map(x => `**${stor(x[0])}**: ${x[1]}.`).join("\n") }; }
  const [x, ...f] = r.trekk(B, 4), los = `**${stor(x[0])}** betyr: ${x[1]}.`;
  return k === "ord" ? { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:${stor(x[1])}}`, svar: x[0], feil: f.map(y => y[0]), hint: "Finn det viktigste ordet i forklaringen. Hvilket svar handler om akkurat det?", losning: los }
    : { type: "valg", sp: `Hva betyr **${x[0]}**?`, svar: stor(x[1]), feil: f.map(y => stor(y[1])), hint: "Se om du kjenner igjen en del av ordet.", losning: los };
};
/* Situasjoner i kurver. T = { sp: "Hva er dette?", kurver: ["Årsak", "Virkning"], hva: ["årsaker til …", "virkninger av …"] (brukes i «Velg alle …»), hint, ting: lesT(…), fra: grad, enkel: true hvis «alle som er …» og «hvilken er ikke …» ikke passer } */
const sortO = (t0, n, r) => {
  // utvalg: bruk bare noen av kurvene hver gang (når det finnes flere enn det er plass til)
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
// Sann når ingen strek på tidslinjen går tvers over teksten til et annet årstall (samme regnestykke som F.tidslinje)
const ren = (l, b = 420) => {
  const a = l[0][0], c = l[l.length - 1][0], luft = (c - a) * .06 || 5, X = v => 14 + (v - a + luft) / (c - a + 2 * luft) * (b - 28), rader = [], ut = [];
  for (const [v, t] of l) { const o = bryt(t, 17), br = Math.max(36, ...o.map(q => q.length * 7.4)), x = X(v), x0 = Math.max(2, Math.min(b - br - 2, x - br / 2)); let r = 0; while ((rader[r] || []).some(([p, q]) => x0 < q + 8 && x0 + br > p - 8)) r++; (rader[r] = rader[r] || []).push([x0, x0 + br]); ut.push({ x, x0, br, r, o: o.length }); }
  return !ut.some(s => ut.some(m => { if (m.r >= s.r) return false; const h = 22 + s.r * 60, ved = y => s.x + (s.x0 + s.br / 2 - s.x) * Math.min(1, y / h), i = y => ved(y) > m.x0 - 3 && ved(y) < m.x0 + m.br + 3; return i(22 + m.r * 60) || i(40 + m.r * 60 + m.o * 16); }));
};
// Hendelser med årstall: rekkefølge, årstall og tidslinje. H = [[år, "kort navn", "forklaring"], …]
const tidO = (H, n, r, { antall = n < 3 ? 3 : n < 5 ? 4 : 5, form = r.av(n < 3 ? ["aar", "rekke"] : ["rekke", "linje", "aar"]) } = {}) => {
  const velg = k => { const l = []; for (const h of r.bland(H)) if (l.length < k && !l.some(y => y[0] === h[0])) l.push(h); return l.sort((a, b) => a[0] - b[0]); };
  let l = velg(antall); if (form === "linje") { for (let i = 0; i < 60 && !ren(l); i++) l = velg(Math.max(3, antall - (i >> 4))); if (!ren(l)) form = "rekke"; }
  const fas = l.map(h => `**${h[0]}:** ${punktum(h[2] || h[1])}`).join("\n");
  if (form === "rekke") return { type: "rekke", sp: "Hva skjedde først? Sett hendelsene i riktig rekkefølge.", svar: l.map(h => h[1]), hint: "Finn den eldste og den nyeste først. Tenk på hva som måtte skje før noe annet kunne skje.", losning: fas };
  const x = r.av(l); if (form === "linje") return { type: "valg", sp: "Hvilket årstall mangler på tidslinjen?", fig: F.tidslinje(l.map(h => [h[0], h[1]]), { skjul: [x[0]] }), svar: String(x[0]), feil: r.trekk([...new Set(H.map(h => h[0]).filter(a => !l.some(h => h[0] === a)))], 3).concat([x[0] - 7, x[0] + 6, x[0] - 13].filter(a => !H.some(h => h[0] === a))).slice(0, 3).map(String), hint: x === l[0] ? "Svaret er tidligere enn alle årstallene du ser." : x === l[l.length - 1] ? "Svaret er senere enn alle årstallene du ser." : "Se på årstallene på hver side. Svaret ligger mellom dem.", losning: fas };
  return { type: "valg", sp: `Når skjedde dette?\n\n{lilla:${x[2] || x[1]}}`, svar: String(x[0]), feil: r.trekk([...new Set(H.map(h => h[0]).filter(a => a !== x[0]))], 3).map(String), hint: "Tenk på hva som skjedde før og etter. Stryk årstallene som er helt umulige.", losning: `${punktum(x[2] || x[1])} Det var i **${x[0]}**.` };
};
/* Ferdighet av lister. E = egne oppgaver: [fra grad, til grad, vekt, (n, r) => oppgave]. RA = hurtigtrening: spørsmål # svar # feil|feil|feil */
const lag = ({ Q, B, T = [], S, K, L, E = [], RA, vekt = 7, ...f }) => {
  const q = lesQ(Q), b = B && R(B), t = T.map(x => ({ ...x, ting: lesT(x.ting) })), s = S && lesS(S), k = K && R(K), fy = L && R(L), ra = RA && R(RA);
  ferdighet({ fag: "samfunn", trinn: 7, kap: "Samfunnsfag", ...f, ...(ra ? { rask: r => { const x = r.av(ra); return { q: x[0], svar: x[1], feil: r.trekk(D(x[2]), 3) }; } } : {}), oppgave(n, r) {
    const v = [[vekt, () => spmO(q, n, r)]]; if (b) v.push([[2.5, 2.2, 1.6, 1.2, .8][n - 1], () => begrepO(b, n, r)]); t.forEach(x => { if (n >= (x.fra || 1)) v.push([2.4, () => sortO(x, n, r)]); });
    if (s && s.filter(x => Math.abs(x.n - n) < 2).length > 4) v.push([[1, 1.6, 1.8, 1.8, 1.6][n - 1], () => santO(s, n, r)]); if (k && k.some(x => +x[0] === n)) v.push([1.3, () => rekkeO(k, n, r)]); if (fy && fy.some(x => +x[0] === n)) v.push([1.3, () => fyllO(fy, n, r)]);
    E.forEach(([a, z, w, g]) => { if (n >= a && n <= z) v.push([w, () => g(n, r)]); });
    let p = r.hel(0, 9999) / 1e4 * v.reduce((a, x) => a + x[0], 0); for (const [w, g] of v) if ((p -= w) < 0) return g(); return v[0][1]();
  } });
};

/* ============================== STORTINGET, REGJERINGEN OG DOMSTOLENE ============================== */
const tredelt = () => F.tabell([["Stortinget", "Regjeringen", "Domstolene"], ["169 representanter", "statsminister og statsråder", "dommere"], ["vedtar lover", "foreslår og setter i verk", "dømmer etter lovene"], ["bestemmer statsbudsjettet", "styrer departementene", "avgjør uenighet"]]);
const LOVVEI = ["Regjeringen foreslår en lov", "En komité på Stortinget arbeider med forslaget", "Stortinget stemmer to ganger", "Kongen i statsråd skriver under", "Loven begynner å gjelde"];
Object.assign(FIG, { tredelt, lovvei: () => F.flyt(LOVVEI) });
// Mandater: oppdiktede partier. Flertall er 85 av 169
const PARTIER = ["Parti A", "Parti B", "Parti C", "Parti D"], PFARGE = ["bla", "oransje", "gronn", "lilla"];
const mandatO = (n, r) => {
  let m, par; for (let i = 0; i < 400; i++) { const a = r.hel(48, 78), b = r.hel(35, 70), c = r.hel(12, 45), d = 169 - a - b - c; if (d < 8 || d > 45 || a <= b || new Set([a, b, c, d]).size < 4) continue; m = [a, b, c, d]; par = []; for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) par.push([x, y, m[x] + m[y]]); if (par.filter(p => p[2] > 84).length === 1 && Math.max(...m) < 85) break; m = 0; }
  if (!m) { m = [70, 40, 34, 25]; par = [[0, 1, 110], [0, 2, 104], [0, 3, 95], [1, 2, 74], [1, 3, 65], [2, 3, 59]]; }
  const fig = F.soyler(PARTIER.map((p, i) => [p.slice(-1), m[i], PFARGE[i]]), {}), ok = par.filter(p => p[2] > 84), e = p => `${PARTIER[p[0]]} og ${PARTIER[p[1]].slice(-1)}`, k = r.av(ok.length === 1 ? ["par", "mangler", "flest"] : ["mangler", "flest"]);
  if (k === "par") return { type: "valg", sp: "Diagrammet viser mandater på et storting med oppdiktede partier. Hvilke to partier har flertall sammen? (Det er 169 mandater.)", fig, svar: e(ok[0]), feil: r.trekk(par.filter(p => p[2] < 85), 3).map(e), hint: "Halvparten av 169 er 84,5. Hvor mange mandater trengs da?", losning: `Flertall er minst 85 av 169.\n${e(ok[0])}: ${m[ok[0][0]]} + ${m[ok[0][1]]} = ${ok[0][2]}. Det er nok.` };
  const i = r.hel(0, 1);
  if (k === "mangler") return { type: "tall", sp: `${PARTIER[i]} har ${m[i]} av 169 mandater. Hvor mange flere trengs for å få flertall?`, fig, svar: 85 - m[i], hint: "Flertall er mer enn halvparten. Halvparten av 169 er 84,5, så da trengs det 85.", losning: `Flertall er 85 mandater.\n85 − ${m[i]} = **${85 - m[i]}**` };
  return { type: "valg", sp: `${PARTIER[0]} har flest mandater, med ${m[0]} av 169. Hva betyr det?`, fig, svar: "Partiet er størst, men trenger støtte fra andre", feil: ["Partiet har flertall og kan bestemme alt alene", "Partiet må gå ut av Stortinget med en gang", "Partiet har færre mandater enn de tre andre hver for seg"], hint: "Er tallet mer enn halvparten av 169?", losning: `Flertall er 85 mandater. ${m[0]} er mindre enn 85, så partiet må samarbeide med noen for å få vedtatt noe.` };
};
lag({
  id: "sf7-stortinget", navn: "Stortinget og regjeringen", ikon: "🏛️", om: "Hvem lager lovene, hvem styrer, og hvem dømmer i Norge?",
  forklar: () => [
    { t: "Makten i Norge er **delt i tre**. *Stortinget* lager lovene og bestemmer hva pengene skal brukes til. *Regjeringen* styrer landet og gjør det Stortinget har bestemt. *Domstolene* dømmer etter lovene.", f: tredelt() },
    { t: "Stortinget har **169 representanter**. De blir valgt hvert fjerde år fra 19 valgdistrikter. Får et parti mange stemmer, får det mange plasser, som kalles **mandater**. For å få vedtatt noe trengs det flertall, altså minst 85 stemmer når alle er til stede.", f: F.soyler([["A", 62, "bla"], ["B", 51, "oransje"], ["C", 33, "gronn"], ["D", 23, "lilla"]], {}) },
    { t: "**Slik blir en lov til.** Oftest er det regjeringen som foreslår den. En komité på Stortinget går grundig gjennom forslaget. Så må Stortinget stemme to ganger, med noen dager mellom, så ingen skal gjøre noe forhastet.", f: F.flyt(LOVVEI) },
    { t: "**Regjeringen** ledes av statsministeren. Hver statsråd har ansvar for sitt område, for eksempel skole, helse eller forsvar. Regjeringen må ha tillit i Stortinget. Får den et **mistillitsvedtak** mot seg, må den gå av.", f: F.flyt(["Velgerne", "Stortinget", "Regjeringen", "Departementene"]) },
    { t: "**Hvem har ansvar for hva?** Staten har sykehus, politi og forsvar. Fylkene har videregående skoler. Kommunene har barnehager, grunnskoler, sykehjem og vann. Vanlig feil: å skrive til statsministeren når det er kommunen som bestemmer over skolegården din.", f: F.tabell([["Staten", "Fylket", "Kommunen"], ["sykehus", "videregående skole", "grunnskole"], ["politi", "busser", "barnehage"], ["forsvar", "tannlege for unge", "vann og avløp"]]) }
  ],
  B: `Stortinget # folkevalgte som lager lovene
regjeringen # statsministeren og statsrådene, som styrer landet
domstolene # dømmer når noen har brutt loven eller er uenige
mandat # en plass på Stortinget
statsbudsjettet # planen for hva staten skal bruke penger på
statsråd # en minister med ansvar for ett område
komité # en gruppe på Stortinget som arbeider med ett tema
departement # kontoret som hjelper en statsråd
Høyesterett # den øverste domstolen i Norge
koalisjon # to eller flere partier som styrer sammen
mistillitsvedtak # Stortinget sier at regjeringen må gå
kommunestyret # de folkevalgte i en kommune`,
  Q: `1 # Hva er den viktigste oppgaven til Stortinget? # Å vedta lover # Å dømme tyver|Å passe på slottet|Å lede politiet # Stortinget lager lovene, bestemmer statsbudsjettet og kontrollerer regjeringen. # Hvem er det som bestemmer reglene for hele landet? # tredelt
1 # Hvem leder regjeringen? # Statsministeren # Kongen|Ordføreren|Politimesteren # Statsministeren leder møtene i regjeringen og har ansvar for det den gjør. # Ordet minister er en del av svaret.
1 # Hvor ofte er det stortingsvalg? # Hvert fjerde år # Hvert år|Hvert tiende år|Når kongen vil # Det var stortingsvalg i 2021 og 2025. Midt mellom er det kommunevalg. # Fra 2021 til 2025.
1 # I hvilken by ligger Stortinget? # Oslo # Bergen|Trondheim|Eidsvoll # Stortingsbygningen ligger i Karl Johans gate i hovedstaden. # Det er hovedstaden.
1 # Hvem dømmer når noen har brutt loven? # Domstolene # Stortinget|Regjeringen|Avisene # Politiet etterforsker, men det er en domstol som avgjør om noen er skyldig. # Hvor arbeider dommere? # tredelt
1 # Hvem leder kommunestyret? # Ordføreren # Statsministeren|Rektor|Dommeren # Ordføreren er folkevalgt og leder møtene i kommunestyret. # Personen har ofte et stort kjede ved høytidelige anledninger.
2 # Hvor mange representanter har Stortinget? # 169 # 85|100|193 # 150 av dem kommer rett fra valgdistriktene. De 19 siste er utjevningsmandater som skal gjøre fordelingen mer rettferdig. # Det er et oddetall mellom 150 og 200.
2 # Hvor mange stemmer må til for å få flertall når alle 169 er til stede? # 85 # 169|84|100 # Halvparten av 169 er 84,5. Flertall er mer enn halvparten, altså 85. # Del på to, og rund opp.
2 # Hvem har ansvaret for grunnskolen der du bor? # Kommunen # Kongen|Høyesterett|FN # Kommunen driver skolen, men Stortinget lager loven om opplæring som alle skoler må følge. # Det er de folkevalgte nærmest deg.
2 # Hva er statsbudsjettet? # Planen for statens penger # Lønna til statsministeren|Listen over alle partier|Reglene for å stemme # Regjeringen legger det fram om høsten, og Stortinget bestemmer hvordan det blir til slutt. # Budsjett handler om penger inn og penger ut.
2 # Hva kaller vi en plass på Stortinget? # Et mandat # En komité|En stol|Et parti # Jo flere stemmer et parti får, jo flere mandater får det. # Det er ikke et møbel.
2 # Hva gjør en komité på Stortinget? # Går grundig gjennom et forslag # Rydder salen etter møtene|Velger ny konge når det trengs|Dømmer folk som har stjålet # Det finnes for eksempel en komité for utdanning og en for helse. De spør eksperter og folk saken gjelder. # Hva må gjøres før alle kan stemme? # lovvei
3 # Hvorfor må Stortinget stemme to ganger over en lov? # Så det blir tid til å tenke seg om # Så alle får stemt minst én gang hver|Fordi første gang bare er for moro skyld|Fordi kongen skal stemme i mellomtiden # Det må gå minst tre dager mellom. Da kan man oppdage feil. # Hva er lurt når man skal bestemme noe viktig? # lovvei
3 # Hva skjer hvis Stortinget vedtar mistillit mot regjeringen? # Regjeringen må gå av # Stortinget må gå av|Kongen må gå av|Det blir valg dagen etter # Regjeringen kan bare styre så lenge flertallet på Stortinget godtar den. I Norge kan det ikke bli nytt stortingsvalg før de fire årene er gått. # Hvem er det de ikke har tillit til?
3 # Kommunen vil legge ned et bibliotek. Hvem bør du skrive til? # Politikerne i kommunestyret # Statsministeren på kontoret sitt|Dommerne i Høyesterett|Generalsekretæren i FN # Biblioteket er kommunens ansvar. Da er det kommunestyret som bestemmer. # Hvem bestemmer over biblioteket der du bor?
3 # Hvorfor slår flere partier seg ofte sammen i Norge? # Ett parti får sjelden flertall alene # Loven sier at alle må være enige|Ingen partier har egne meninger|Det er ikke plass til alle partiene # Når partier styrer sammen, kalles det en koalisjon. Da må alle gi og ta. # Hvor mange mandater trengs for flertall?
3 # Kan statsministeren bestemme hvem som skal i fengsel? # Nei, det er bare domstolene som dømmer # Ja, hvis politiet er enig i det|Ja, men bare når det er krise|Nei, det er kongen som bestemmer det # Slik er makten delt. Politikere skal ikke bestemme over dommerne. # Hvem har den dømmende makten? # tredelt
3 # Hva er sperregrensen på 4 prosent? # Partier over grensen kan få utjevningsmandater # Partier må ha minst fire medlemmer for å stille|Bare 4 prosent av folket får lov til å stemme|Alle partier må gi fra seg 4 prosent av stemmene # Et parti under grensen kan likevel vinne mandater direkte i et valgdistrikt. # Den handler om de 19 ekstra plassene.
4 # Regjeringen vil bygge en ny vei, men Stortinget sier nei til pengene. Hva skjer? # Veien blir ikke bygd nå # Regjeringen bygger den likevel|Domstolene betaler for veien|Kongen bestemmer hvem som vinner # Stortinget bestemmer over pengene. Regjeringen må overbevise flertallet eller endre planen. # Hvem bestemmer over statsbudsjettet?
4 # Hvorfor har Finnmark flere representanter enn folketallet alene skulle tilsi? # Store områder med få folk skal også bli hørt # Folk i Finnmark stemmer to ganger hver|Finnmark har flest innbyggere i Norge|Det var en feil som ingen har oppdaget # I Norge teller både antall mennesker og hvor stort distriktet er. Noen synes det er rettferdig, andre at hver stemme burde telle helt likt. # Hvem ville ellers bestemt nesten alt?
4 # En lov er vedtatt, men mange mener den strider mot Grunnloven. Hvem kan avgjøre det til slutt? # Høyesterett # Statsministeren|Ordføreren|Den største avisen # Domstolene kan sette en lov til side hvis den bryter med Grunnloven. Grunnloven står over alle andre lover. # Hvem har siste ord i rettssaker?
4 # Hvilken rekkefølge er riktig for en ny lov? # Forslag, komité, to avstemninger, underskrift # Underskrift, forslag, komité, to avstemninger|Komité, underskrift, forslag, to avstemninger|To avstemninger, komité, forslag, underskrift # Man må ha et forslag før en komité kan arbeide med det, og kongen skriver under til slutt. # Hva må finnes før noe annet kan skje?
4 # Hvorfor er det lov for alle å høre på debattene i Stortinget? # Velgerne skal kunne se hva de folkevalgte gjør # Representantene trenger noen som klapper for dem|Publikum skal være med og stemme over lovene|Det er for å fylle opp de tomme stolene i salen # Åpenhet gjør at folk kan bestemme om de vil stemme på de samme igjen. # Hvem arbeider representantene for?
5 # Fire partier får 60, 50, 35 og 24 mandater. Det største partiet vil styre alene. Hva kan skje? # Det må søke støtte hos andre i hver sak # Det kan vedta alle lover uten hjelp fra andre|Det må bytte navn før det kan danne regjering|De andre partiene mister mandatene sine # Dette kalles en mindretallsregjering. Med 60 av 169 trengs det minst 25 stemmer til. Det er vanlig i Norge. # Er 60 mer enn halvparten av 169?
5 # Hva er en ulempe ved at mange partier må bli enige? # Det kan ta lang tid å bestemme noe # Ingen får lov til å si hva de mener|Det største partiet bestemmer alltid alt|Folk får ikke vite hva som ble bestemt # En fordel er at flere syn blir tatt hensyn til. Nesten alle ordninger har både fordeler og ulemper. # Hvordan går det når en stor familie skal velge film?
5 # Klassen skal lage sitt eget «storting». Hva må være på plass for at makten skal være delt? # Noen lager regler, noen utfører, og andre dømmer # Den som roper høyest, lager alle reglene|Læreren lager, utfører og dømmer alt selv|Alle elevene dømmer hverandre når de vil # Hvis den samme gruppen lager reglene og dømmer, kan den gi seg selv fordeler. # Hvilke tre oppgaver er delt mellom Stortinget, regjeringen og domstolene?
5 # Fem kommuner vil ha samme sykehus. Staten kan bare bygge ett. Hvordan bør det avgjøres i et demokrati? # Undersøke behovene, høre alle og stemme åpent # La kommunen med flest penger bestemme|Trekke lodd i hemmelighet, så slipper man bråk|La helseministeren velge hjemstedet sitt # Folk godtar lettere et nei når de har blitt hørt og får vite grunnen. # Hva gjør at de som taper, også kan godta svaret?
5 # En statsråd gir en jobb til fetteren sin uten å si fra. Hva er problemet? # Hun har brukt makten til fordel for sine egne # Fettere har ikke lov til å arbeide i Norge|Statsråder skal ikke snakke med familien|Jobben burde ha gått til kongen # Dette handler om habilitet. Den som er i slekt med noen, skal ikke være med og avgjøre saken deres. Pressen og Stortinget passer på. # Ville andre søkere synes at det var rettferdig?`,
  T: [{ sp: "Hvem gjør dette?", kurver: ["Stortinget", "Regjeringen", "Domstolene"], hva: ["oppgaver for Stortinget", "oppgaver for regjeringen", "oppgaver for domstolene"], hint: "Stortinget vedtar. Regjeringen styrer og foreslår. Domstolene dømmer.", ting: `0 # vedta en ny lov
0 # bestemme statsbudsjettet til slutt
0 # stille ministeren spørsmål i spørretimen
0 # endre Grunnloven med to tredels flertall
0 # vedta mistillit # Da må regjeringen gå av # 2
1 # legge fram et forslag til budsjett
1 # møte kongen i statsråd på slottet
1 # lede departementene
1 # foreslå nye lover for de folkevalgte
1 # sørge for at en ny skolelov blir fulgt
2 # avgjøre om en tiltalt er skyldig
2 # løse en krangel om en arv
2 # bestemme hvor lang en straff skal være
2 # høre på vitner og se på bevis
2 # si at en lov bryter med Grunnloven # Det kan Høyesterett gjøre # 2` }, { fra: 2, sp: "Hvem har ansvaret for dette?", kurver: ["Staten", "Fylket", "Kommunen"], hva: ["ansvaret til staten", "ansvaret til fylket", "ansvaret til kommunen"], hint: "Kommunen tar seg av det nærmeste. Staten tar seg av det som gjelder hele landet.", ting: `0 # sykehusene
0 # politiet
0 # forsvaret
0 # avtaler med andre land
0 # toll på varer over grensen
1 # videregående skoler
1 # bussene i hele fylket
1 # fylkesveiene
1 # tannlege for barn og unge
2 # barnehagene
2 # grunnskolene
2 # sykehjemmene
2 # vann i springen
2 # brannvesenet
2 # henting av søppel` }],
  S: `1 # Stortinget lager lovene i Norge. # Kongen lager lovene i Norge.
1 # Statsministeren leder regjeringen. # Statsministeren er dommer i Høyesterett.
2 # Stortinget har 169 representanter. # Stortinget har 19 representanter.
2 # Kommunen har ansvar for grunnskolen. # Høyesterett har ansvar for grunnskolen.
2 # Fylkene har ansvar for videregående skoler. # Fylkene har ansvar for forsvaret.
3 # En lov må behandles to ganger på Stortinget. # En lov gjelder straks noen har foreslått den.
3 # Høyesterett er den øverste domstolen. # Høyesterett er det største partiet.
4 # En regjering kan styre uten at partiene har flertall. # En regjering må alltid ha over 100 mandater.
4 # Stortinget kan si nei til det regjeringen foreslår. # Stortinget må si ja til alt regjeringen foreslår.
5 # Grunnloven er vanskeligere å endre enn andre lover. # Statsministeren kan endre Grunnloven når som helst.
5 # Partier må ofte gi og ta for å bli enige. # Partier får alltid alt de har lovet.`,
  K: `2 # Hvordan blir en lov til? Sett i rekkefølge. # Regjeringen foreslår en lov|En komité går gjennom forslaget|Stortinget stemmer over loven|Loven begynner å gjelde # Hva må finnes før noen kan stemme?
3 # Hvordan blir en lov til? Sett i rekkefølge. # ${LOVVEI.join("|")} # Hva må finnes før noen kan stemme? # Lover starter oftest i regjeringen, men også representantene på Stortinget kan foreslå dem.
4 # Hvordan får Norge en regjering? Sett i rekkefølge. # Folk stemmer ved stortingsvalget|Partiene får mandater etter stemmene|Partiene snakker om hvem som kan samarbeide|Statsministeren velger sine statsråder # Først velgerne, så Stortinget, så regjeringen. # Folket velger Stortinget direkte, men ikke regjeringen.
5 # En sak går gjennom rettssystemet. Sett i rekkefølge. # Politiet etterforsker|Påtalemyndigheten tar ut tiltale|Tingretten dømmer|Lagmannsretten behandler anken|Høyesterett avgjør til slutt # Tingretten er den første domstolen. # De færreste saker går helt til Høyesterett.`,
  E: [[2, 5, 2.4, mandatO]],
  RA: "Lager lovene # Stortinget # politiet|kongen|domstolen\nStyrer landet # regjeringen # Høyesterett|elevrådet|politiet\nDømmer i saker # domstolene # Stortinget|kommunen|fylket\nLeder regjeringen # statsminister # ordfører|dommer|rektor\nLeder kommunestyret # ordfører # statsråd|dommer|kongen\nRepresentanter i alt # 169 # 85|193|19\nFlertall av 169 # 85 # 84|100|169\nÅr mellom valgene # 4 # 1|2|10\nPlass på Stortinget # mandat # komité|dom|valgurne\nØverste domstol # Høyesterett # tingretten|statsråd|komité\nAnsvar for sykehus # staten # kommunen|fylket|skolen\nAnsvar for grunnskole # kommunen # staten|fylket|kongen\nAnsvar for politiet # staten # fylket|kommunen|skolen\nPlan for statens penger # statsbudsjett # lønnsslipp|lovbok|mandat\nNorges viktigste lov # Grunnloven # skoleloven|skattelov|trafikkloven"
});

/* ============================== LOVER OG REGLER ============================== */
const lovtrapp = () => F.svg(380, 178, [["Grunnloven", "rod", 130], ["Lover fra Stortinget", "oransje", 205], ["Forskrifter", "gul", 280], ["Regler på skolen og hjemme", "gronn", 360]].map(([t, f, b], i) => A.voks(`<rect x="${190 - b / 2}" y="${4 + i * 43}" width="${b}" height="38" rx="6" fill="${FARGE[f]}"/><text x="190" y="${28 + i * 43}" font-size="16" font-weight="700" text-anchor="middle" fill="${F.paa(FARGE[f])}">${t}</text>`, "opp", .2 + (3 - i) * .4)).join(""), { alt: "En pyramide. Grunnloven øverst, så lover fra Stortinget, så forskrifter, og nederst regler på skolen og hjemme." });
Object.assign(FIG, {
  lov7: () => F.kilde("Ingen kan dømmes uten etter lov eller straffes uten etter dom.", { slag: "lov", tittel: "Grunnloven § 96" }),
  gutt: () => F.kilde("Jeg tenkte ikke på at det var tyveri. Det var bare en jakke som hang der. Nå vet jeg at hun frøs hele veien hjem.", { slag: "brev", hvem: "gutt, 15 år, etter møte i konfliktrådet (oppdiktet)" }),
  lovtrapp
});
lag({
  id: "sf7-lov", navn: "Hvorfor har vi lover?", ikon: "⚖️", om: "Lover, regler og normer, og hva som skjer når noen bryter dem.",
  forklar: () => [
    { t: "**Lover** blir vedtatt av Stortinget og gjelder alle i Norge. **Regler** lages av en skole, en familie eller et lag, og gjelder bare der. **Normer** er uskrevne forventninger, som å holde døra for den som kommer bak. Bryter du en norm, får du ingen bot, men kanskje et rart blikk.", f: F.tabell([["Lov", "Regel", "Norm"], ["ikke stjele", "ikke tyggis i timen", "si takk for maten"], ["politi og domstol", "læreren sier fra", "folk reagerer"]]) },
    { t: "**Hva er lover godt for?** De beskytter folk mot vold og urett. De gjør livet forutsigbart, så vi vet hva andre kommer til å gjøre. De løser uenighet uten slåssing. Og de gjelder likt for alle, også for dem som styrer." },
    { t: "Lovene er ikke like sterke. **Grunnloven** står øverst, og ingen lov kan bryte med den. **Forskrifter** er regler som forklarer lovene nøyere. Skolen kan lage egne regler, men de må ikke bryte med lovene.", f: lovtrapp() },
    { t: "**Når noen bryter loven,** etterforsker politiet, og en domstol avgjør. Alle regnes som uskyldige til det motsatte er bevist, og alle har rett til å forsvare seg. I 2026 er den **kriminelle lavalderen 15 år**. Er man yngre, blir man ikke straffet av en domstol, men barnevernet og politiet følger opp, og foreldrene kan måtte være med på å betale for skaden.", f: F.flyt(["Noen anmelder", "Politiet undersøker", "Domstolen hører begge sider", "Dom eller frifinnelse"]) },
    { t: "I **konfliktrådet** møtes den som gjorde noe galt, og den det gikk ut over. Sammen finner de ut hvordan skaden kan gjøres god igjen. Vanlig feil: å tro at noe er greit bare fordi det ikke er ulovlig. Du kan såre noen uten å bryte en eneste lov." }
  ],
  B: `lov # regel vedtatt av Stortinget som gjelder alle
norm # uskrevet forventning til hvordan vi oppfører oss
regel # noe en skole, en familie eller et lag har bestemt
straff # det en domstol gir den som har brutt loven
vitne # en som forteller retten hva hun så eller hørte
bevis # noe som viser hva som har skjedd
tiltalt # den som må møte i retten
offer # den det gikk ut over
konfliktråd # møte der to parter ordner opp med hjelp
kriminell lavalder # alderen da man kan bli straffet
erstatning # penger for å dekke en skade man har gjort
dom # det en domstol bestemmer`,
  Q: `1 # Hvem vedtar lovene i Norge? # Stortinget # Politiet|Skolen|Avisene # Politiet passer på at lovene blir fulgt, men lager dem ikke. # Hvor sitter de folkevalgte?
1 # Hva er en norm? # En uskrevet forventning # En skrevet lov|En dommer|En bot fra politiet # Normer er for eksempel å si hei, stå i kø og ikke prate under en minnestund. # Den står ikke i noen lovbok.
1 # Hva er et eksempel på en **lov**? # Du må ikke stjele # Du bør si god morgen|Du må ta av skoene hos mormor|Du bør ikke snike i køen # Tyveri står i straffeloven. De andre er regler og normer. # Hvilken av dem kan politiet gjøre noe med?
1 # Hvor gjelder reglene i idrettslaget ditt? # Bare i idrettslaget # I hele Norge|I alle land|I alle idrettslag # Regler gjelder der de er laget. Lover gjelder for alle. # Hvem har laget reglene?
1 # Hvem avgjør om en tiltalt er skyldig? # En domstol # En nabo|En avis|En minister # Dommerne hører på begge sider og ser på bevisene. # Hvor finner du dommere?
1 # Hvorfor har vi trafikkregler? # Så folk ikke skal bli skadet # Så det skal ta lengre tid å kjøre|Så politiet skal ha noe å gjøre|Så bilene skal se like ut # Når alle vet at man skal stoppe på rødt, blir trafikken trygg og forutsigbar. # Hva ville skjedd i et kryss uten regler?
2 # Hva er den kriminelle lavalderen i Norge i 2026? # 15 år # 10 år|13 år|18 år # Fra du er 15, kan du bli straffet for lovbrudd. Politikerne diskuterer av og til om grensen skal endres. # Den er lavere enn stemmerettsalderen.
2 # Hvilken lov står over alle de andre? # Grunnloven # Straffeloven|Skoleloven|Trafikkloven # Ingen lov fra Stortinget kan være i strid med Grunnloven. # Se øverst i pyramiden. # lovtrapp
2 # Hva betyr det å være «uskyldig til det motsatte er bevist»? # At man ikke er dømt før retten har funnet bevis # At man alltid er skyldig hvis politiet har snakket med en|At ingen kan bli straffet for noe de har gjort i Norge|At man må bevise selv at man ikke har gjort noe galt # Ingen skal bli dømt på grunn av rykter. Er det tvil, skal den tiltalte frifinnes. # Hvem må bevise noe: den som anklager, eller den som blir anklaget?
2 # Hva gjør et vitne? # Forteller det hun har sett eller hørt # Bestemmer hvor lang straffen skal være|Betaler boten for den som er dømt|Fanger den som har brutt loven # Et vitne må snakke sant i retten. Det er straffbart å lyve der. # Hvem var til stede da det skjedde?
2 # Hva er et konfliktråd? # Et sted der to parter møtes for å ordne opp # Et fengsel som bare er for barn under 15|Et råd som bestemmer hvem som er uvenner|Et departement som lager nye lover # En megler hjelper til. Å delta er frivillig, og begge må være med på avtalen. # Konflikt + råd: Hva gjør de?
2 # Hvilken regel kan skolen **ikke** lage? # At elever må betale for å gå i 7. trinn # At mobilene skal ligge i sekken|At man skal gå rolig i gangen|At man skal ha innesko # Opplæringsloven sier at grunnskolen er gratis. En skoleregel kan ikke bryte med loven. # Hvilken av dem strider mot en rettighet du har? # lovtrapp
3 # Hvorfor må lover være skrevet ned? # Så alle kan vite hva som er lov # Så dommerne får noe å lese på|Så de ser mer viktige ut|Så ingen kan endre dem senere # Ingen skal bli straffet for noe som ikke var forbudt da de gjorde det. # Hvordan kan du følge en regel du ikke kjenner? # lov7
3 # Hva betyr denne setningen fra Grunnloven? # Bare en domstol kan straffe, og bare når en lov er brutt # Politiet kan straffe folk når de mener det er best|Alle som blir tiltalt, må dømmes med en gang|Stortinget dømmer, og domstolene lager lovene # Setningen beskytter deg mot at noen mektige straffer deg fordi de ikke liker deg. # Finn ordene «lov» og «dom» i teksten. # lov7
3 # Hvorfor lar vi ikke folk ta hevn selv? # Da kan feil person bli straffet, og volden fortsette # Fordi hevn er noe bare politiet har lov til|Fordi den som hevner seg, får for lite betalt|Da ville det ikke finnes nok fengsler i landet # Hevn fører ofte til ny hevn. En domstol hører på begge sider og bruker samme regler for alle. # Hva skjer etter at den første har hevnet seg?
3 # Hva er forskjellen på bot og erstatning? # Bot går til staten, erstatning til den som er skadet # Bot er for voksne, og erstatning er bare for barn|Bot er frivillig, og erstatning kommer alltid fra kongen|Bot betyr fengsel, og erstatning betyr å si unnskyld # Du kan måtte betale begge deler: en bot for å ha brutt loven og erstatning for det du ødela. # Hvem får pengene?
3 # En jente på 13 tagger på en vegg. Hva er mest sannsynlig? # Hun blir ikke straffet, men må ordne opp # Hun må i fengsel til hun fyller 18|Ingenting, for barn har ikke ansvar for noe|Foreldrene hennes mister jobbene sine # Hun er under 15. Men politiet snakker med henne og foreldrene, og familien kan måtte betale for vasken. # Hva er den kriminelle lavalderen?
3 # Hvorfor følger de fleste normer, selv om de ikke får straff? # De vil bli godtatt av de andre # De er redde for å havne i retten|Normer gir en god lønn|Normer står i Grunnloven # Vi ønsker å høre til. Derfor er normer sterke, både de gode og de dårlige. # Hva får du av andre når du bryter en norm?
4 # Gutten skrev dette etter å ha møtt eieren av jakka. Hva har han lært? # Hvordan det var for henne # Hvordan man slipper unna|At jakker er dyre å kjøpe|At tyveri er lov under 15 # I konfliktrådet får den som gjorde noe galt, høre hva det førte til. Det gjør at mange ikke gjør det igjen. # Hva skriver han om henne? # gutt
4 # Hva er en fordel med konfliktrådet sammenlignet med en bot? # Den som ble rammet, får svar og en unnskyldning # Den som gjorde det, slipper å tenke mer på saken|Det blir alltid bestemt at begge har like mye skyld|Det koster mye mer og tar derfor lengre tid # Bot kan være riktig i noen saker, men den gir ikke offeret noen forklaring. # Hva trenger den som ble rammet?
4 # Reglene i kommunen gjelder også for ordføreren. Hvorfor er det viktig? # Alle skal være like for loven # Ordføreren er strengere enn andre|Ordføreren har laget alle lovene|Ordføreren bor i kommunen selv # Kan de mektige bryte lover uten straff, mister folk tilliten. # Hva hvis den som styrer, slapp unna?
4 # Hva er et eksempel på at en **norm** har endret seg i Norge? # Før var det vanlig å røyke på kafé, nå synes folk det er rart # Før måtte alle stoppe på rødt lys, nå er det valgfritt|Før var det forbudt å stjele, nå er det bare uhøflig|Før gikk barn på skole, nå er det ingen som gjør det # Røyking på kafeer og restauranter ble forbudt i 2004. Lover og normer påvirker hverandre. # Hva reagerer folk på i dag som var helt vanlig for femti år siden?
4 # En venn har tatt noe i butikken og ber deg holde tett. Hva er en god måte å tenke på? # Jeg kan være en venn og likevel si at det var galt # Venner må alltid dekke over hverandre, uansett sak|Det er bare butikkens problem, så jeg glemmer det|Jeg bør legge det ut på nettet så alle får vite det # Du kan hjelpe vennen med å si fra selv, eller snakke med en voksen. Å henge noen ut gjør det verre. # Hva hjelper vennen din på lang sikt?
5 # Et land har en lov som sier at bare menn kan gå på skole. Kvinner åpner en hemmelig skole. Hva viser det? # At en lov kan være urettferdig # At alle lover er rettferdige|At normer er sterkere enn lover|At kvinner ikke bryr seg om skole # Lovlig og riktig er ikke alltid det samme. Mange av lovene våre er blitt bedre fordi noen protesterte. # Hva sier menneskerettighetene om skole?
5 # Klassen vil lage en regel om bursdager, fordi noen aldri blir bedt. Hvilken regel virker best? # Inviter alle, eller bare noen få, og ikke del ut kort i klassen # Det er forbudt for alle i klassen å feire bursdag noen gang|Bare den som har fått en invitasjon, må gi en invitasjon tilbake|Alle kan gjøre som de vil, så lenge ingen voksne får vite om det # En god regel løser problemet, er mulig å følge og er rettferdig. # Hvilken regel løser problemet uten å skape et nytt?
5 # Noen vil ha strengere straffer for å få færre lovbrudd. Hva bør man undersøke først? # Om strengere straff faktisk gir færre lovbrudd # Om dommerne har tid til å skrive lengre dommer|Om folk synes at ordet «straff» høres bra ut|Om nabolandene har like fine rettssaler som vi har # Folk er uenige om hva som virker best. Da trengs det kunnskap: Hva har skjedd andre steder? # Hvordan vet vi om et tiltak virker?
5 # To naboer krangler om et tre som skygger. Loven sier ikke tydelig hvem som har rett. Hva er den beste **første** løsningen? # Snakke sammen og foreslå en løsning begge kan leve med # Felle treet om natta, så slipper man flere diskusjoner|Gå rett til Høyesterett, for de avgjør alle krangler|Skrive stygge innlegg om naboen, så alle får vite det # De fleste konflikter løses uten domstol. Går det ikke, kan konfliktrådet eller forliksrådet hjelpe. # Hva koster minst og lar dem fortsatt være naboer?
5 # Hva ville trolig skje i et samfunn helt uten lover? # De sterkeste ville bestemme # Alle ville bli like rike|Ingen ville krangle mer|Det ville bli flere domstoler # Uten lover finnes det ingen som beskytter dem som har lite makt. # Hvem beskytter en svak mot en sterk?`,
  T: [{ sp: "Er dette en lov, en regel eller en norm?", kurver: ["Lov", "Regel", "Norm"], hva: ["en lov", "en regel", "en norm"], hint: "Lov: gjelder hele landet. Regel: bestemt av skolen, laget eller familien. Norm: ingen har skrevet det ned.", ting: `0 # Det er forbudt å stjele
0 # Alle barn har rett til gratis grunnskole
0 # Det er forbudt å slå andre
0 # Du må være 18 år for å stemme
0 # Man må betale skatt av lønna
0 # Ingen skal nektes jobb på grunn av hudfarge
1 # Mobilen skal ligge i sekken i timen
1 # Leggetid klokka ni på hverdager
1 # Alle på laget skal ha leggskinn på trening # Klubben har bestemt det
1 # Boka må leveres tilbake til biblioteket innen fire uker
1 # Ingen løping på flisene i svømmehallen
2 # Si unnskyld når du dytter borti noen
2 # Holde døra for den som kommer bak
2 # Ikke stirre på fremmede på bussen
2 # Takke for maten
2 # Senke stemmen i en begravelse
2 # Stille seg bakerst i køen` }, { fra: 2, sp: "Hva er dette?", kurver: ["Det noen gjorde", "En konsekvens av det"], hva: ["noe noen gjorde galt", "en konsekvens av å bryte en lov eller regel"], hint: "Kom det først, eller kom det som en følge?", ting: `0 # knuste en rute med vilje
0 # syklet på rødt lys
0 # tok penger fra en jakke
0 # truet en medelev på nettet
0 # løy som vitne i retten
0 # delte et bilde uten lov
1 # måtte betale for ny rute
1 # fikk bot
1 # møtte i konfliktrådet
1 # vennene stolte ikke på ham lenger # Konsekvenser er ikke bare straff
1 # foreldrene ble ringt
1 # ble dømt av tingretten
1 # hun turte ikke gå på skolen # Den som ble rammet, får også følger # 2` }],
  S: `1 # Lover gjelder for alle i landet. # Lover gjelder bare for barn.
1 # En norm er ikke skrevet ned. # En norm er det samme som en lov.
2 # En skoleregel kan ikke bryte med loven. # En skoleregel står over loven.
2 # Den kriminelle lavalderen er 15 år (2026). # Den kriminelle lavalderen er 7 år (2026).
2 # Konfliktrådet er frivillig. # Konfliktrådet er et slags fengsel.
3 # Alle har rett til å forsvare seg i retten. # Bare rike har rett til å forsvare seg i retten.
3 # Domstolen må ha bevis for å dømme noen. # Domstolen kan dømme noen på grunn av rykter.
4 # Lover kan endres når samfunnet endrer seg. # Lover kan aldri endres når de først er skrevet.
4 # Noe kan være galt selv om det ikke er forbudt. # Alt som ikke er forbudt, er greit å gjøre.
5 # Folk stoler mer på lover som gjelder likt for alle. # Folk stoler mest på lover som bare gjelder for noen.
5 # En konsekvens kan være at andre mister tilliten til deg. # Den eneste konsekvensen av et lovbrudd er fengsel.`,
  K: `2 # Noen stjeler en sykkel. Sett i rekkefølge. # Eieren anmelder tyveriet|Politiet undersøker saken|Den mistenkte møter i retten|Dommeren bestemmer straffen # Hvem må si fra først?
3 # Et møte i konfliktrådet. Sett i rekkefølge. # Begge sier ja til å møtes|Begge forteller hva som skjedde|De blir enige om hvordan det skal gjøres godt igjen|Avtalen blir skrevet under og fulgt # Det er frivillig. Hva må de si ja til først? # En megler hjelper dem hele veien.
4 # Hvordan kan en norm bli til en lov? Sett i rekkefølge. # Forskere viser at røyken også skader andre|Flere og flere reagerer når noen røyker inne|Stortinget diskuterer et forbud|Røyking på kafé blir forbudt # Det begynner med ny kunnskap. # Forbudet mot røyking på serveringssteder kom i 2004.
5 # Klassen skal lage en god regel. Sett arbeidet i rekkefølge. # Finne ut hva problemet er|Høre hva alle mener|Skrive en tydelig regel|Prøve regelen en måned|Endre den hvis den ikke virker # Hva må dere vite før dere skriver noe? # Lover blir laget på nesten samme måte.`,
  L: `1 # En [lov|norm] er vedtatt av Stortinget. En [norm|lov] er ikke skrevet ned. # Begge sier noe om hvordan vi bør oppføre oss.
2 # Politiet [etterforsker|dømmer], og domstolen [dømmer|etterforsker]. # Det er viktig at ikke den samme gjør begge deler.
3 # Alle regnes som [uskyldige|skyldige] til det motsatte er [bevist|påstått]. # Et rykte er ikke nok.
4 # En bot går til [staten|offeret], mens erstatning går til [offeret|staten]. # Den ene er straff, den andre skal dekke skaden.
5 # En god lov gjelder [likt|ulikt] for alle, er [kjent|hemmelig] på forhånd og [beskytter|skremmer] folk. # Ellers kan ingen stole på den.`
});

/* ============================== SAMENE: HISTORIE OG RETTIGHETER ============================== */
Object.assign(FIG, {
  sapmi: () => F.kart("europa", { utsnitt: [57, 4, 72, 46], farg: { NO: "rod", SE: "gul", FI: "bla", RU: "gronn" }, navn: ["NO", "SE", "FI", "RU"], d: 0 }),
  sameflagg: () => F.flagg("SAPMI"),
  samekart: () => F.kart("norge", { punkt: [STED("Alta"), STED("Karasjok"), STED("Kautokeino"), STED("Trondheim", "bla")], d: 0 }),
  skole1905: () => F.kilde("Læreren sa at vi bare fikk snakke norsk, også i friminuttet. Jeg kunne ikke et ord. Hjemme sluttet mor å snakke samisk med lillebroren min, så han skulle slippe det samme.", { slag: "intervju", hvem: "kvinne som gikk på skole rundt 1930 (oppdiktet, men mange har fortalt om dette)" }),
  instruks: () => F.kilde("Undervisningen skal foregå på norsk. Samisk skal bare brukes når det er helt nødvendig for å forklare noe barna ikke forstår.", { slag: "lov", tittel: "Regel for skoler i nord, 1898", hvem: "omskrevet til moderne norsk" })
});
const SAMH = [[1898, "Norsk i skolen", "En streng regel sier at undervisningen for samiske barn skal være på norsk."], [1917, "Første landsmøte", "Samer fra nord og sør møtes i Trondheim 6. februar. Derfor er dette samefolkets dag."], [1979, "Demonstrasjoner i Alta", "Samer og miljøvernere protesterer mot et kraftverk i Alta-Kautokeino-elva."], [1989, "Sametinget åpner", "Kong Olav åpner Sametinget i Karasjok."], [1997, "Kongen beklager", "Kong Harald beklager den uretten den norske staten har gjort mot samene."], [2023, "Rapport om fornorskingen", "Sannhets- og forsoningskommisjonen legger fram rapporten sin for Stortinget."]];
lag({
  id: "sf7-samer", navn: "Samene: historie og rettigheter", ikon: "☀️", om: "Et folk i fire land, fornorskingen, og rettighetene samer har i dag.",
  forklar: () => [
    { t: "Samene er et **urfolk**. Det betyr at de levde her før landegrensene ble trukket. Området heter **Sápmi** og ligger i Norge, Sverige, Finland og Russland. Ett folk, fire land. I Norge brukes flere samiske språk, og de tre største er nordsamisk, lulesamisk og sørsamisk.", f: FIG.sapmi() },
    { t: "Samer har levd av mye forskjellig: fiske, jakt, jordbruk og reindrift. **I dag** er samer lærere, ingeniører, musikere, fiskere og reineiere, og mange bor i byer. Bare et lite mindretall driver med rein. Vanlig feil: å tro at alle samer lever likt.", f: FIG.sameflagg() },
    { t: "Fra midten av 1800-tallet drev staten **fornorsking**. Samiske barn måtte snakke norsk på skolen, mange bodde på internat langt hjemmefra, og fra 1902 kunne bare de som brukte norsk, få kjøpe jord av staten i Finnmark. Mange mistet språket sitt og lærte å skjemmes over hvem de var. Skammen var ikke deres.", f: FIG.instruks() },
    { t: "Samene **organiserte seg og krevde rettighetene sine**. I 1917 møttes de i Trondheim, og Elsa Laula Renberg var en av lederne. Rundt 1980 ble det store protester da staten ville bygge ut Alta-elva. Kraftverket ble bygd, men etterpå kom Sametinget og nye lover.", f: F.tidslinje([[1898, "Skoleregel"], [1917, "Landsmøte"], [1979, "Alta"], [1989, "Sametinget"], [2023, "Rapport"]]) },
    { t: "**Rettigheter i dag:** Grunnloven sier at staten skal legge til rette for at samene kan bevare språket, kulturen og samfunnslivet sitt. Samiske elever har rett til å lære samisk uansett hvor i Norge de bor. Sametinget skal bli hørt i saker som gjelder samer. I 2024 beklaget Stortinget fornorskingen.", f: F.tabell([["Rett", "Eksempel"], ["språk", "lære samisk på skolen"], ["bli hørt", "Sametinget spørres"], ["kultur", "ta vare på joik og duodji"], ["næring", "reindrift og fiske"]]) }
  ],
  B: `Sápmi # området der samene har levd fra gammelt av
urfolk # folk som levde et sted før landegrensene kom
fornorsking # å presse folk til å bytte ut språket og kulturen sin med norsk
Sametinget # folkevalgt samisk forsamling
joik # tradisjonell samisk sang
duodji # samisk håndverk
gákti # nordsamisk ord for kofte
siida # samisk samfunn som samarbeider, for eksempel om rein
internat # skole der barna også bor
ILO-konvensjon 169 # avtale om rettighetene til urfolk
revitalisering # å få et truet språk til å leve igjen`,
  Q: `1 # Hva kalles området der samene har levd fra gammelt av? # Sápmi # Svalbard|Skandinavia|Savolaks # Sápmi er det nordsamiske navnet. # Navnet likner på ordet «same».
1 # Hvor mange land ligger Sápmi i? # Fire # Ett|To|Syv # Norge, Sverige, Finland og Russland. # Tell landene med farge på kartet. # sapmi
1 # Når er samefolkets dag? # 6. februar # 17. mai|1. mai|24. desember # Dagen er til minne om landsmøtet i Trondheim 6. februar 1917. # Det er om vinteren.
1 # Hva heter den folkevalgte samiske forsamlingen i Norge? # Sametinget # Stortinget|Generalforsamlingen|Gulatinget # Sametinget ligger i Karasjok. # Navnet består av to ord. Det ene er et folk.
1 # Hvilket folk har dette flagget? # Samene # Islendingene|Finnene|Danskene # Flagget er felles for samer i alle fire land. Sirkelen viser sol og måne. # Fargene finnes også i mange kofter. # sameflagg
1 # Hva betyr **giitu** på nordsamisk? # Takk # Ha det|God natt|Unnskyld # Lulesamisk er gijtto, og sørsamisk er gæjhtoe. Alle tre betyr takk. # Det sier man når man får noe.
2 # Hva var fornorskingen? # Staten presset samer til å bruke norsk språk # Samer lærte bort samisk til alle i Norge|Norge og Sverige gikk sammen til ett land|Nordmenn flyttet til Finland for å arbeide # Fornorskingen rammet også kvener og skogfinner. Den varte i mer enn hundre år. # Ordet har «norsk» i seg.
2 # Hva var regelen for samiske barn på skolen etter 1898? # Undervisningen skulle være på norsk # De skulle ha samisk i alle fag|De slapp å gå på skole om vinteren|De fikk velge språk fra dag til dag # Mange barn forstod ikke hva læreren sa. Slik ble det vanskelig å lære noe. # Les hva regelen sier. # instruks
2 # Hvorfor er 6. februar valgt som samefolkets dag? # Samer møttes til landsmøte den dagen i 1917 # Sametinget ble åpnet den dagen i 1989|Kong Harald ble født den dagen|Sola kommer tilbake i nord den dagen # På møtet i Trondheim samlet sørsamer og nordsamer seg for første gang om felles saker. # Tenk på Trondheim i 1917.
2 # Hvem var Elsa Laula Renberg? # En sørsamisk leder som kjempet for samers rettigheter # En norsk statsminister som stoppet Alta-saken|En svensk dronning som reiste gjennom Sápmi|En lærer som laget regelen om norsk i skolen # Hun var med på å arrangere landsmøtet i 1917 og skrev om hvordan samene ble behandlet. # Hun var med på møtet i 1917.
2 # Når ble Sametinget i Norge åpnet? # 1989 # 1814|1917|2023 # Kong Olav åpnet det første Sametinget i Karasjok i oktober 1989. Det har 39 representanter. # Det var etter Alta-saken, men før år 2000.
2 # Hvor ligger Sametinget i Norge? # I Karasjok # I Trondheim|I Oslo|I Alta # Karasjok ligger i Finnmark. Bygningen har form som blant annet minner om en lavvo. # Stedet ligger i Finnmark, langt inne i landet. # samekart
3 # Hvorfor sluttet mange samiske foreldre å snakke samisk med barna? # De ville spare dem for å bli straffet og plaget # De syntes at norsk hørtes finere ut enn samisk|De hadde glemt språket etter en lang reise|De fikk betalt av skolen for hver norske setning # Foreldrene gjorde det av omsorg. Likevel ble resultatet at språket forsvant i mange familier. # Hva hadde de selv opplevd på skolen? # skole1905
3 # Hva handlet Alta-saken om? # Protester mot å bygge ut en elv # En krangel om hvor Sametinget skulle ligge|Et forslag om å flytte byen Alta til Finland|Et møte om samefolkets dag og flagget # Utbyggingen truet reinbeite og laks. Noen sultestreiket foran Stortinget i 1979. # Byen har navn etter noe som renner der.
3 # Hva ble **resultatet** av Alta-saken? # Kraftverket kom, men samene fikk flere rettigheter # Kraftverket ble stoppet, og elva ble vernet|Alle samer flyttet fra Finnmark til Sverige|Norge gikk ut av FN etter protestene # Saken gjorde at mange fikk øynene opp for samiske rettigheter. Få år senere kom sameloven og Sametinget. # Man kan tape en sak og likevel vinne noe viktig.
3 # Hva sier Grunnloven om samene? # Staten skal legge til rette for samisk språk og kultur # Alle elever i Norge skal lære samisk på skolen|Samene skal lære norsk før de kan stemme|Staten kan ikke bestemme noe nord for Trondheim # Paragrafen kom inn i 1988 og står i dag i § 108. # Hva var det staten ødela før, og må ta vare på nå?
3 # Hvem kan stemme ved valget til Sametinget? # Samer over 18 år som står i manntallet # Alle som bor i Finnmark og er over 18|Bare samer som driver med rein|Alle som kan snakke samisk flytende # Man må selv melde seg inn i Sametingets valgmanntall. Mange gjør det ikke, så lista viser ikke hvor mange samer det er. # Man må både være same og ha meldt seg på en liste.
3 # Hvorfor sier vi at samene er **ett folk i fire land**? # Grensene ble trukket tvers gjennom området deres # De flyttet til fire land for å finne arbeid|Det finnes fire samiske land med egne grenser|De har fire ulike pass som de kan velge mellom # Da grensene kom på 1700- og 1800-tallet, levde samene der allerede. # Hva kom først: folket eller grensene? # sapmi
4 # Kvinnen forteller om skolen rundt 1930. Hva viser kilden **best**? # Hvordan fornorskingen virket i en familie # Hvor mange samer som gikk på internatskole|Hvem på Stortinget som laget reglene|Hvor mange samiske språk som finnes # En personlig fortelling viser følger av en politikk. For å vite hvor mange det gjaldt, trengs andre kilder. # Handler hun om tall, lover eller sin egen familie? # skole1905
4 # Regelen fra 1898 og fortellingen fra rundt 1930 handler om det samme. Hva kan du lære av å bruke begge? # Både hva staten bestemte, og hvordan det føltes # At den nyeste kilden alltid er den eneste riktige|At regler på papir aldri blir fulgt av lærere|At begge er skrevet av den samme personen # Lover og regler forteller hva som skulle skje. Folk forteller hva som skjedde. # Hvem snakker i den ene, og hvem i den andre? # instruks
4 # Hvorfor er det viktig at Stortinget beklaget fornorskingen i 2024? # Staten tar ansvar for uretten # Da blir alt som skjedde, borte|Da slipper staten å gjøre noe mer|Da får alle samisk som første språk # En unnskyldning endrer ikke fortiden, men den kan gi tillit. Mange mener at det også må følges av handling, for eksempel mer språkopplæring. # Hvem var det som hadde gjort noe galt?
4 # Et vindkraftverk skal bygges der en familie har reinbeite. Hvilke hensyn står mot hverandre? # Ren energi og retten til å drive med rein # Retten til å stemme og retten til å lese|Turisme i fjellet og fiske langs kysten|Norsk språk i skolen og samisk språk i skolen # Slike saker har gått helt til Høyesterett. I 2021 slo retten fast at to vindparker på Fosen brøt med rettighetene til reineierne. # Hva får samfunnet, og hva mister familien?
4 # Noen sier: «Alle samer har rein og bor i lavvo.» Hva er det **beste** svaret? # Det er en fordom. Samer lever på mange måter # Det er riktig, for det så jeg på et postkort|Det var riktig før, men nå er det ingen samer igjen|Det er riktig i Norge, men ikke i Sverige # Lavvoen brukes på tur og ved feiringer. De fleste samer bor i vanlige hus og har andre yrker. # Kan du si at alle i en gruppe gjør det samme?
5 # Ei jente i Bergen har samisk mor og vil lære samisk på skolen. Hva stemmer? # Hun har rett til det, også i Bergen # Hun må flytte til Karasjok for å få det|Hun må vente til hun har fylt 18 år|Hun kan bare få det hvis hele klassen vil # Samiske elever har rett til opplæring i samisk i hele landet. Ofte skjer det med fjernundervisning på nett. # Gjelder retten bare i Finnmark?
5 # Et språk har bare noen hundre brukere, og de fleste er gamle. Hva hjelper mest? # At barn lærer det og bruker det hver dag # At noen skriver en lapp om det på museet|At de gamle slutter å snakke norsk|At språket får et nytt og kortere navn # Et språk lever når det blir brukt. Språkbad i barnehager, bøker, serier og apper på samisk hjelper. # Hvem skal snakke språket om femti år?
5 # Hva er mest likt fornorskingen av samene? # Urfolk i Canada som måtte på internat og miste språket # Nordmenn som reiste til Amerika for å få egen jord|Elever som velger spansk som fremmedspråk på skolen|Svensker som ser norske TV-serier og lærer norske ord # Også i USA og Australia ble barn av urfolk sendt på internat. Derfor samarbeider urfolk fra hele verden i FN. # Hvor ble folk tvunget til å gi opp språket sitt?
5 # En kommune skal lage nye veiskilt der det bor mange samer. Hva er en god grunn til å ha både norsk og samisk navn? # Stedsnavnene er en del av historien til begge # Det er lettere å kjøre fort når skiltet er stort|Da slipper kommunen å spørre innbyggerne|Samiske navn er kortere og sparer maling # Mange steder i nord hadde samisk navn først. Skilting på flere språk er vanlig i områder med flere språk. # Hvem har gitt stedene navn?
5 # Hvorfor laget Stortinget en egen kommisjon om fornorskingen? # For å få fram hva som skjedde, og hvordan man kan gå videre # For å finne ut hvem av samene som hadde brutt lover|For å bestemme hvilket språk alle i Norge skal snakke|For å slippe å lære om samisk historie på skolen # Kommisjonen hørte på hundrevis av mennesker. Rapporten kom i 2023, og Stortinget beklaget året etter. # Den het Sannhets- og forsoningskommisjonen. Hva betyr de to første ordene?`,
  T: [{ sp: "Var dette en del av fornorskingen, eller styrker det samisk kultur?", kurver: ["Fornorsking", "Styrker samisk"], hva: ["en del av fornorskingen", "noe som styrker samisk språk og kultur"], hint: "Blir språket og kulturen presset bort, eller tatt vare på?", ting: `0 # Barn får ikke snakke samisk i friminuttet
0 # Bare norske navn på kartet
0 # Man må bruke norsk for å kjøpe jord # Slik var det i Finnmark fra 1902
0 # Barn blir sendt på internat langt hjemmefra
0 # Lærere får ekstra lønn når elevene lærer norsk
0 # Barn får høre at samisk er mindre verdt enn norsk
1 # Barnehage der alle snakker samisk
1 # TV-serier på samisk
1 # Skilt med både norsk og samisk navn
1 # Sametinget gir støtte til samiske bøker
1 # Apper som lærer deg sørsamisk
1 # Elever får samisk som fag på skolen
1 # Artister joiker på store scener # # 2` }],
  S: `1 # Samene er et urfolk. # Samene kom til Norge på 1900-tallet.
1 # Sápmi ligger i fire land. # Sápmi er en by i Finnmark.
2 # Det finnes flere samiske språk. # Alle samer snakker nøyaktig samme språk.
2 # Mange samer bor i byer. # Alle samer driver med rein.
2 # Sametinget ligger i Karasjok. # Sametinget ligger i Bergen.
3 # Fornorskingen varte i mer enn hundre år. # Fornorskingen varte i ett år.
3 # Samiske elever har rett til å lære samisk. # Det er forbudt å lære samisk på norske skoler.
4 # Stortinget beklaget fornorskingen i 2024. # Stortinget har aldri beklaget fornorskingen.
4 # Samisk historie er en del av Norges historie. # Samisk historie har ingenting med Norges historie å gjøre.
5 # Protestene i Alta førte til mer oppmerksomhet om samiske rettigheter. # Protestene i Alta førte til at Sametinget ble lagt ned.
5 # Et truet språk kan bli brukt av flere igjen. # Når et språk er truet, er det alltid for sent.`,
  K: `2 # Hvordan kan et språk forsvinne i en familie? Sett i rekkefølge. # Bestemor snakker bare samisk hjemme|Mor blir straffet for å snakke samisk på skolen|Mor snakker norsk med barna sine|Barna forstår ikke bestemor # Følg familien fra den eldste til den yngste. # Slik gikk det i mange familier.
3 # Hvordan kan språket komme tilbake? Sett i rekkefølge. # Ei jente får vite at oldemor var same|Hun begynner på samiskkurs|Hun lærer språket godt|Hun snakker samisk med sine egne barn # Først oppdager hun noe om familien sin. # Dette kalles revitalisering. Mange gjør det i dag.
4 # Sett hendelsene i riktig rekkefølge. # Skolen skal bare bruke norsk|Samer møtes i Trondheim|Folk protesterer i Alta|Sametinget åpner|Stortinget beklager # Uretten kom først, og unnskyldningen helt til slutt. # Regelen kom i 1898, landsmøtet var i 1917, protestene i 1979, åpningen i 1989 og beklagelsen i 2024.
5 # Staten vil bygge en vei gjennom reinbeite. Hvordan bør det gjøres? Sett i rekkefølge. # Staten forteller om planen|Sametinget og reineierne blir spurt|De prøver å bli enige om en løsning|Planen blir endret|Veien blir bygd et bedre sted # Hvem må få vite om planen først? # Staten har plikt til å spørre samene i saker som gjelder dem. Det kalles konsultasjon.`,
  L: `1 # Samene er et [urfolk|naboland]. Området deres heter [Sápmi|Karasjok]. # Karasjok er stedet der Sametinget ligger.
2 # Fornorskingen betydde at samiske barn måtte snakke [norsk|samisk] på skolen, og mange mistet [språket|skolen] sitt. # Det skjedde også med kvener og skogfinner.
3 # Etter protestene i [Alta|Trondheim] rundt 1980 fikk samene [Sametinget|landsmøtet] i 1989. # Landsmøtet var i Trondheim i 1917.
4 # Å si at alle samer driver med rein er en [fordom|rettighet]. I dag har samer [mange ulike|bare ett] yrker. # En fordom er en mening om en hel gruppe uten å vite.
5 # Staten må [spørre|unngå] Sametinget i saker som gjelder samer, og Grunnloven skal verne samisk [språk og kultur|vær og klima]. # Retten til å bli hørt er viktig for alle urfolk.`,
  E: [[1, 5, 1.4, (n, r) => tidO(SAMH, n, r)], [1, 3, 1, (n, r) => { const [k, h] = r.av([["NO", "Landet har lang kyst i vest og grense til Sverige i øst."], ["SE", "Landet ligger rett øst for Norge."], ["FI", "Landet ligger mellom Sverige og Russland."], ["RU", "Det er det største landet i verden."]]), t = { NO: "Trykk på landet der Sametinget i Karasjok ligger.", SE: "Sápmi går også gjennom nabolandet med hovedstaden Stockholm. Trykk på det.", FI: "Sápmi går også gjennom landet med hovedstaden Helsingfors. Trykk på det.", RU: "Sápmi når helt øst til Kolahalvøya. Trykk på landet Kolahalvøya ligger i." }; return { type: "kart", kart: "europa", utsnitt: [55, 0, 72, 48], svar: k, sp: t[k], hint: h, losning: "Sápmi ligger i **Norge, Sverige, Finland og Russland**." }; }]]
});

/* ============================== NASJONALE MINORITETER ============================== */
const MINO = ["Kvener/norskfinner", "Skogfinner", "Jøder", "Romanifolket/tatere", "Rom"];
Object.assign(FIG, {
  minokart: () => F.kart("norge", { punkt: [STED("Vadsø"), STED("Trondheim", "bla"), STED("Oslo", "bla"), ["Finnskogen", 60.7, 12.3, "gronn"]], d: 0 }),
  par1814: () => F.kilde("Jøder er fremdeles utelukket fra adgang til riket.", { slag: "lov", tittel: "Fra Grunnloven, 1814", hvem: "omskrevet til moderne norsk. Fjernet i 1851." }),
  sara: () => F.kilde("Bestemor lærte meg å si navnet mitt på kvensk. Mamma forstår bare noen få ord. Nå har jeg kvensk på skolen, og bestemor gråt første gang jeg skrev et kort til henne.", { slag: "intervju", hvem: "elev, 12 år, i Nord-Troms (oppdiktet)" })
});
const MINH = [[1814, "Grunnloven stenger jøder ute", "Grunnloven nekter jøder å komme inn i Norge."], [1851, "Forbudet blir fjernet", "Stortinget fjerner forbudet mot jøder. Dikteren Henrik Wergeland hadde kjempet for det."], [1934, "Rom blir stengt ute", "Norske rom på vei hjem blir nektet å komme inn i Norge."], [1942, "Jøder blir arrestert", "Jøder i Norge blir arrestert og sendt ut av landet under okkupasjonen."], [1998, "Staten beklager", "Staten beklager uretten mot romanifolket/taterne."], [2005, "Kvensk blir et eget språk", "Kvensk blir godkjent som eget språk i Norge."]];
lag({
  id: "sf7-minoriteter", navn: "De nasjonale minoritetene", ikon: "🧵", om: "Fem folkegrupper som lenge har vært en del av Norge, og rettighetene deres.",
  forklar: () => [
    { t: "Norge har alltid vært et land med **flere folk**. En *nasjonal minoritet* er en gruppe som har bodd i landet i minst hundre år og har sin egen kultur, språk eller religion. Norge har fem: kvener/norskfinner, skogfinner, jøder, romanifolket/tatere og rom. Samene er urfolk.", f: F.tabell([["Gruppe", "Kjennetegn"], ["Kvener/norskfinner", "språket kvensk, nord i landet"], ["Skogfinner", "Finnskogen på Østlandet"], ["Jøder", "jødisk religion og kultur"], ["Romanifolket/tatere", "språket romani, reisende"], ["Rom", "språket romanes"]]) },
    { t: "**Kvenene** kom fra områder i dagens Finland og Nord-Sverige til Troms og Finnmark, særlig på 1700- og 1800-tallet. De var bønder, fiskere og håndverkere. **Skogfinnene** kom på 1600-tallet til skogene langs svenskegrensen. De brente skog og sådde rug i den varme asken. Det kalles *svedjebruk*.", f: FIG.minokart() },
    { t: "**Jøder** hadde ikke lov til å komme inn i Norge før 1851. Etterpå flyttet noen jødiske familier hit og startet butikker og verksteder. Under krigen ble mange drept. I dag er det synagoger i Oslo og Trondheim.", f: FIG.par1814() },
    { t: "**Romanifolket/taterne** har reist og arbeidet i Norge i flere hundre år, med håndverk, handel og musikk. **Rom** kom på 1800-tallet. Begge gruppene ble behandlet dårlig av staten. Mange barn av romanifolket ble tatt fra foreldrene sine. Staten har senere beklaget." },
    { t: "**Rettigheter i dag:** Minoritetene skal få ta vare på språket og kulturen sin og få være med når noe blir bestemt om dem. Kvensk ble godkjent som eget språk i 2005, og elever i Troms og Finnmark med kvensk bakgrunn kan få det på skolen. Vanlig feil: å tro at man ser på folk hvilken gruppe de hører til. Man bestemmer selv hvem man er, og om man vil fortelle det.", f: F.tidslinje([[1851, "Jøder får komme"], [1934, "Rom stengt ute"], [1998, "Staten beklager"]]) }
  ],
  B: `nasjonal minoritet # gruppe som har bodd lenge i landet og har egen kultur
kvensk # språket til kvenene
romanes # språket til rom
romani # språket til romanifolket/taterne
svedjebruk # å brenne skog og så rug i asken
synagoge # jødisk gudshus
sabbat # jødisk hviledag fra fredag kveld til lørdag kveld
hanukka # jødisk lysfest om vinteren
antisemittisme # hat mot jøder
Finnskogen # skogområde langs svenskegrensen på Østlandet
diskriminering # å bli behandlet dårligere på grunn av hvem man er`,
  Q: `1 # Hvor mange nasjonale minoriteter har Norge? # Fem # To|Tolv|Hundre # Kvener/norskfinner, skogfinner, jøder, romanifolket/tatere og rom. # Tell fingrene på én hånd.
1 # Hvilken gruppe er knyttet til Finnskogen på Østlandet? # Skogfinner # Jøder|Rom|Samer # De kom på 1600-tallet og slo seg ned i skogene langs grensen til Sverige. # Navnet på gruppen og stedet likner.
1 # Hva heter det jødiske gudshuset? # Synagoge # Moské|Kirke|Tempel # I Norge er det synagoger i Oslo og Trondheim. # Det begynner på S.
1 # Hva heter språket til kvenene? # Kvensk # Romanes|Samisk|Svensk # Kvensk er i slekt med finsk. Det ble godkjent som eget språk i 2005. # Se på navnet til gruppen.
1 # Hvem er urfolk i Norge? # Samene # Skogfinnene|Kvenene|Romanifolket # Samene er urfolk. De andre er nasjonale minoriteter. # De har sitt eget ting i Karasjok.
1 # Hva er en minoritet? # En gruppe som er færre enn flertallet # En gruppe som bare består av barn|En gruppe som bestemmer over alle|En gruppe som bor i et annet land # Minoritet betyr mindretall. # Ordet likner på «mini» og «minst».
2 # Hva var **svedjebruk**? # Å brenne skog og så rug i asken # Å grave etter gull i elvene om høsten|Å fiske laks med garn i store innsjøer|Å flytte dyrene fra gård til gård # Asken ga næring til jorda. Etter noen år måtte de rydde et nytt sted. Skogfinnene var dyktige til dette. # Hva gjør aske med jorda?
2 # Hvor i Norge har kvenene mest historie? # I Troms og Finnmark # På Sørlandet|I Hardanger|I Lofoten # Mange kom fra områder i dagens Finland og Nord-Sverige på 1700- og 1800-tallet. # Hvilken del av Norge ligger nærmest Nord-Finland?
2 # Hva sa Grunnloven av 1814 om jøder? # At de ikke fikk komme inn i Norge # At de skulle få sin egen by|At de måtte betale dobbel skatt|At de skulle være med på Eidsvoll # Forbudet varte til 1851. # Les kilden nøye. Hva betyr «utelukket»? # par1814
2 # Hvem kjempet for at jøder skulle få komme til Norge? # Dikteren Henrik Wergeland # Kong Harald Hårfagre|Polfareren Roald Amundsen|Maleren Edvard Munch # Wergeland skrev dikt og forslag til Stortinget. Han døde i 1845 og fikk ikke oppleve at forbudet ble fjernet i 1851. # Han feires også 17. mai.
2 # Hva heter språket til rom? # Romanes # Rumensk|Romersk|Kvensk # Romanes er i slekt med språk i India, for rom har røtter derfra. Romani er språket til romanifolket/taterne. # Det begynner med navnet på gruppen.
2 # Hva var typiske yrker for romanifolket/taterne tidligere? # Håndverk og handel på reise # Bankarbeid i de store byene|Arbeid i oljeindustrien|Gruvedrift på Svalbard # De solgte og reparerte ting, lagde kniver og kar, og handlet med hester. Folk på gårdene trengte dem. # De reiste fra gård til gård. Hva trengte folk der?
3 # Hvorfor ble mange barn av romanifolket tatt fra foreldrene sine? # Staten mente at levemåten deres var feil # Det var for få leger på stedene der de bodde|Det var krig, og barna måtte i trygghet|Det var en regel som gjaldt alle barn i Norge # Dette var urett, og staten har beklaget. I dag vet vi at det skadet familiene i flere generasjoner. # Hvem bestemte hva som var «riktig» måte å leve på?
3 # Hva har kvener, skogfinner og samer til felles i historien? # Alle ble utsatt for fornorsking # Alle kom til Norge i 1814|Alle snakker romanes|Alle bodde i Oslo # Barna måtte snakke norsk på skolen, og språkene ble brukt av stadig færre. Stortinget beklaget dette i 2024. # Hva skjedde med språkene deres på skolen?
3 # Hvorfor må en gruppe ha bodd lenge i landet for å være nasjonal minoritet? # Den er en del av landets historie # Den må ha rukket å bygge egne byer|Bare gamle mennesker kan være med|Man må ha glemt sitt gamle språk # Norge regner omtrent hundre år. Folk som har kommet senere, har også rettigheter, men er ikke nasjonal minoritet. # Hva betyr det at de var med på å bygge landet?
3 # Hva er en rettighet de nasjonale minoritetene har i dag? # Å ta vare på språket og kulturen sin # Å slippe å følge norske lover|Å få to stemmer hver ved valg|Å bestemme over alle andre skoler # Norge har skrevet under på en europeisk avtale om dette. Rettighetene gjør at alle får samme mulighet til å være seg selv. # Hva var det de ble nektet før?
3 # Hvorfor bruker vi ofte **to navn**, som «kvener/norskfinner»? # Folk i gruppen foretrekker ulike navn # Det ene navnet er bare for barn|Ingen vet hva gruppen egentlig heter|Det ene navnet er en skrivefeil # Det er god skikk å bruke de navnene folk selv vil ha. # Hvem bør få bestemme hva en gruppe skal kalles?
3 # Hva skjedde med norske rom i 1934? # De ble nektet å reise hjem til Norge # De fikk sitt eget språk på skolen|De fikk hvert sitt hus av staten|De flyttet til Finnmark for å fiske # Mange av dem ble siden drept under krigen. I 2015 beklaget den norske regjeringen. # De var på vei hjem og kom til grensen.
4 # Eleven forteller om kvensk. Hva viser det at mor bare kan noen få ord? # At språket nesten forsvant på én generasjon # At mor ikke er interessert i språk|At kvensk er for vanskelig for voksne|At bestemor ikke ville lære det bort # Fornorskingen gjorde at mange sluttet å snakke kvensk med barna. Nå kan språket komme tilbake. # Hvem kan språket: bestemor, mor eller barnet? # sara
4 # Hvorfor bygger noen museer og lager festivaler om minoritetene? # Så historien blir kjent og kulturen holdes levende # Så folk kan se hvordan alle i gruppen ser ut i dag|Så ingen trenger å snakke om det på skolen lenger|Så gruppene kan bo inne på museet hele året # Eksempler er Finnskogdagene og de jødiske museene i Oslo og Trondheim. # Hva skjer med en historie ingen forteller?
4 # En i klassen sier: «De i den gruppa er sånn, alle sammen.» Hva er galt med setningen? # Den sier det samme om alle i en gruppe # Den er altfor kort til at folk kan forstå den|Den mangler et tall på hvor mange de er|Den burde heller handlet om en annen gruppe # Dette er en fordom. Slike setninger har vært brukt til å spre hat mot blant andre jøder og romanifolket. Folk i en gruppe er like forskjellige som i klassen din. # Kan alle i en gruppe være helt like?
4 # Hvorfor var det mulig å behandle disse gruppene så urettferdig? # Mange trodde på fordommer og sa ikke fra # Ingen i Norge visste at gruppene fantes|Det fantes ingen lover i Norge på den tiden|De var så mange at de kunne ta over landet # Når flertallet ser ned på en gruppe, kan urett bli til lov. Derfor er det viktig å kjenne historien. # Hva må til for at mange godtar urett?
4 # Hva er forskjellen på et **urfolk** og en **nasjonal minoritet**? # Urfolk levde her før statens grenser ble trukket # Urfolk er alltid færre enn hundre mennesker|Nasjonale minoriteter har ingen rettigheter|Det er ingen forskjell, bare to ord for det samme # Samene er urfolk i Norge. Nasjonale minoriteter har også lang historie her, men kom eller fikk sin plass etter at staten Norge var dannet. # Hva kom først: folket eller staten?
5 # En klasse skal lage en utstilling om rom. Hva bør de gjøre? # Bruke kilder laget av rom selv, og spørre dem # Bruke det første de finner på nettet|Bare skrive om det som har gått galt|Kle seg ut slik de tror at rom ser ut # Den som er fortalt om, bør selv få fortelle. Ellers kan man lett spre fordommer uten å mene det. # Hvem vet mest om hvordan det er å være rom?
5 # Staten sier unnskyld for noe som skjedde for 80 år siden. Noen mener det er unødvendig. Hva er et godt argument **for** å si unnskyld? # Familiene bærer fortsatt følgene med seg # Alle som gjorde det, lever fortsatt i dag|Da kan vi slutte å lære om det på skolen|Det koster ingenting og gjelder ingen nå # Mistet språk, savn og mistillit går i arv. En unnskyldning sier at uretten var virkelig. # Hvem kan kjenne på dette i dag?
5 # Hvilket tiltak er **best** for å bevare kvensk? # Tilby kvensk i barnehage og skole # Trykke én kvensk bok og låse den inne|Be de gamle om å snakke saktere|Sette opp et skilt om at språket fantes før # Språk overlever når barn bruker dem sammen med andre. # Hvilket tiltak gir flest unge som snakker språket?
5 # Hva kan dagens samfunn lære av hvordan minoritetene ble behandlet? # Å spørre hvem som ikke blir hørt nå # At problemet er løst for godt|At flertallet alltid har rett til slutt|At det er best at alle blir helt like # Historien gjentar seg sjelden helt likt. Men vi kan kjenne igjen mønstre: rykter, skam og egne regler for noen. # Hvilket svar handler om å bruke historien i dag?
5 # Amalie har tatersk slekt, men har ikke fortalt det i klassen. En venn finner det ut. Hva bør vennen gjøre? # La Amalie selv bestemme hvem som skal få vite det # Fortelle det til alle, for det er jo spennende|Spørre henne høyt i timen foran alle elevene|Slutte å være sammen med henne en stund # Å høre til en minoritet er noe å være stolt av, men det er hennes historie å fortelle. # Hvem eier historien om Amalie?`,
  T: [{ sp: "Hvilken gruppe hører dette til?", utvalg: 3, kurver: MINO, hva: ["knyttet til kvener/norskfinner", "knyttet til skogfinner", "knyttet til jøder", "knyttet til romanifolket/tatere", "knyttet til rom"], hint: "Tenk på språk, sted og historie. Er du usikker, ta det du er sikrest på først.", ting: `0 # språket kvensk
0 # kom til Troms og Finnmark fra områder i dagens Finland og Nord-Sverige
0 # feirer folkedagen sin 16. mars
0 # språket ble godkjent i 2005
0 # laget store bakerovner og badstuer i Nord-Norge # # 2
1 # svedjebruk med rug i asken
1 # bosatte seg på Finnskogen
1 # kom til skogene på Østlandet på 1600-tallet
1 # bodde i røykstuer uten pipe
1 # retten motti, laget av mel og flesk # # 2
2 # synagogene i Oslo og Trondheim
2 # var stengt ute av Grunnloven til 1851
2 # hviledag fra fredag kveld til lørdag kveld
2 # feirer hanukka med lys
2 # hebraisk brukes i bønner og sanger # # 2
3 # språket romani
3 # reiste rundt med håndverk og handel i Norge i flere hundre år
3 # mange barn ble tatt fra foreldrene av norske myndigheter
3 # navnet reisende er også mye brukt
3 # staten beklaget i 1998 # # 2
4 # språket romanes
4 # ble nektet å komme hjem til Norge i 1934
4 # kom til Norge på 1800-tallet, mange fra dagens Romania
4 # regjeringen beklaget i 2015 # # 2` }, { fra: 3, sp: "Er dette en fordom eller en opplysning som kan sjekkes?", kurver: ["Fordom", "Opplysning"], hva: ["en fordom", "en opplysning som kan sjekkes"], hint: "En fordom sier at alle i en gruppe er like. En opplysning kan du slå opp.", ting: `0 # Alle i den gruppen er late
0 # Slike folk kan man ikke stole på
0 # Alle med den religionen tenker likt
0 # De som reiser rundt, vil ikke gå på skole
0 # Folk fra den slekta er født til å synge
1 # Kvensk ble godkjent som språk i 2005
1 # Det finnes synagoger i Oslo og Trondheim # # 2
1 # Norge har fem nasjonale minoriteter
1 # Forbudet mot jøder ble fjernet i 1851
1 # Skogfinnene kom til Finnskogen på 1600-tallet
1 # Stortinget beklaget fornorskingen i 2024` }],
  S: `1 # Norge har alltid hatt flere folkegrupper. # Før 1970 bodde det bare én folkegruppe i Norge.
1 # Jøder er en nasjonal minoritet i Norge. # Jøder kom til Norge for første gang i år 2000.
2 # Skogfinnene dyrket rug i asken etter brent skog. # Skogfinnene levde av å fange hval.
2 # Kvensk er et eget språk. # Kvensk er bare et annet ord for svensk.
2 # Jøder fikk komme til Norge fra 1851. # Jøder fikk komme til Norge fra vikingtiden, men ikke etter 1851.
3 # Romani og romanes er to ulike språk i Norge. # Alle de nasjonale minoritetene snakker romanes.
3 # Staten har beklaget uretten mot romanifolket. # Staten har aldri sagt noe om uretten mot romanifolket.
4 # Man kan ikke se på folk hvilken gruppe de hører til. # Man kan alltid se på folk hvilken gruppe de hører til.
4 # En fordom sier det samme om alle i en gruppe. # En fordom bygger på nøye undersøkelser.
5 # Minoriteter bør være med når noe blir bestemt om dem. # Flertallet vet alltid best hva minoriteter trenger.
5 # Et språk kan reddes hvis barn får lære det. # Et språk kan reddes ved at ingen snakker det.`,
  K: `3 # Sett historien om jøder i Norge i rekkefølge. # Grunnloven stenger jøder ute|Forbudet blir fjernet|De første synagogene blir bygd|Jøder blir arrestert under krigen|Jøder får status som nasjonal minoritet # 1814, 1851, 1920-årene, 1942 og slutten av 1990-tallet. # Det jødiske miljøet i Norge er lite, men levende.
4 # Hvordan kan en fordom føre til urett? Sett i rekkefølge. # Et rykte om en gruppe blir spredt|Mange begynner å tro på ryktet|Politikerne lager egne regler for gruppen|Familier i gruppen blir skilt eller stengt ute # Det begynner med noe som blir sagt. # Dette kan stoppes på hvert trinn, og lettest i starten.
5 # Staten vil gjøre opp for gammel urett. Sett i rekkefølge. # Undersøke hva som skjedde|Høre på dem det gikk ut over|Beklage offentlig|Lage tiltak sammen med gruppen|Sjekke om tiltakene virker # Må man vite noe før man kan beklage? # En unnskyldning blir mer verdt når den følges av handling.`,
  L: `1 # [Samene|Skogfinnene] er urfolk, mens [kvenene|samene] er en nasjonal minoritet. # Norge har ett urfolk og fem nasjonale minoriteter.
2 # [Romanes|Kvensk] er språket til rom, og [kvensk|romanes] er språket til kvenene. # Romani er språket til romanifolket/taterne.
3 # Grunnloven stengte [jøder|samer] ute i 1814. Forbudet ble fjernet i [1851|1945]. # Henrik Wergeland kjempet mot forbudet.
4 # En [fordom|kilde] er en mening om en hel gruppe. En [opplysning|fordom] kan man sjekke. # Spør alltid: Hvordan vet du det?
5 # Når en gruppe selv får [fortelle|tie], blir bildet [riktigere|kjedeligere], og fordommer blir [svakere|sterkere]. # Derfor bør man bruke kilder laget av gruppen selv.`,
  E: [[1, 5, 1.2, (n, r) => tidO(MINH, n, r)]]
});

/* ============================== LIKEVERD OG LIKESTILLING ============================== */
Object.assign(FIG, {
  storting: () => F.soyler([["1933", 2, "lilla"], ["2017", 41, "lilla"], ["2021", 45, "lilla"], ["2025", 41, "lilla"]], {}),
  soknad: () => F.kilde("Jeg sendte to like søknader. På den ene sto det Lars Hansen, på den andre Kamran Ahmad. Lars ble ringt opp samme dag. Kamran hørte ingenting.", { slag: "avis", tittel: "Samme søknad, ulikt navn", hvem: "ung jobbsøker (oppdiktet, men forskere har funnet det samme)" }),
  innlegg: () => F.kilde("Jentelaget må trene klokka ni om kvelden fordi guttelaget alltid har fått tiden klokka fem. Vi betaler like mye. Vi ber om at tidene byttes annenhver uke.", { slag: "avis", tittel: "Rettferdig treningstid", hvem: "spillere på et lokalt lag (oppdiktet)" })
});
const LIKH = [[1882, "Første kvinne med artium", "Cecilie Thoresen blir den første kvinnen som tar examen artium i Norge."], [1913, "Stemmerett for kvinner", "Kvinner får stemme på lik linje med menn ved stortingsvalg."], [1978, "Likestillingsloven", "Norge får en egen lov om likestilling mellom kjønnene."], [1981, "Første kvinnelige statsminister", "Norge får sin første kvinnelige statsminister, Gro Harlem Brundtland."], [1993, "Fedrekvoten", "Noen uker av foreldrepermisjonen blir satt av til far."], [2009, "Felles ekteskapslov", "To av samme kjønn kan gifte seg på lik linje med andre."]];
lag({
  id: "sf7-likestilling", navn: "Likeverd og likestilling", ikon: "🤝", om: "Like rettigheter og muligheter for alle, og hva vi kan gjøre mot fordommer.",
  forklar: () => [
    { t: "**Likeverd** betyr at alle mennesker er like mye verdt. **Likestilling** betyr at alle har de samme rettighetene og mulighetene, uansett kjønn, hudfarge, tro, funksjonsevne eller hvem de er glad i. Vi trenger ikke å være like for å være likeverdige." },
    { t: "Rettighetene måtte **vinnes**. Fram til 1880-årene fikk ikke kvinner studere, og de fikk ikke stemme ved stortingsvalg. Gina Krog og mange andre skrev, holdt taler og samlet underskrifter. I 1905 samlet kvinner nesten 280 000 underskrifter på under tre uker.", f: F.tidslinje([[1882, "Artium"], [1913, "Stemmerett"], [1978, "Lov"], [2009, "Ekteskapslov"]]) },
    { t: "Et demokrati blir bedre når **alle slags mennesker** er med og bestemmer. Tallene viser hvor mange av hundre på Stortinget som var kvinner.", f: FIG.storting() },
    { t: "**Fra tanke til handling:** En *fordom* er en mening om en hel gruppe uten å kjenne folk. Blir noen behandlet dårligere på grunn av den, er det *diskriminering*. Er det på grunn av hudfarge eller opphav, kalles det *rasisme*. Diskriminering er forbudt i Norge.", f: F.flyt(["Fordom: «Slike folk er late»", "Handling: Hun får ikke jobben", "Følge: Hun får dårligere råd", "Fordommen virker sann for noen"], { ring: true }) },
    { t: "**Hva kan du gjøre?** Si «det der er ikke greit», still deg ved siden av den det gjelder, spør om det går bra etterpå, og fortell det til en voksen. Vanlig feil: å tro at likt alltid er rettferdig. Den som sitter i rullestol, trenger en rampe for å få *samme* mulighet som de andre." }
  ],
  B: `likeverd # at alle mennesker er like mye verdt
likestilling # at alle har samme rettigheter og muligheter
diskriminering # å bli behandlet dårligere på grunn av hvem man er
fordom # en mening om en hel gruppe uten å kjenne dem
rasisme # å se ned på noen på grunn av hudfarge eller opphav
stereotypi # et forenklet bilde av hvordan alle i en gruppe er
universell utforming # å lage ting slik at alle kan bruke dem
kvotering # å sikre plasser til en gruppe som det er få av
fedrekvote # uker av permisjonen som er satt av til far
kjønnsroller # forventninger til hva jenter og gutter skal gjøre
inkludere # å sørge for at alle får være med`,
  Q: `1 # Hva betyr **likeverd**? # At alle er like mye verdt # At alle ser like ut|At alle liker det samme|At alle tjener like mye # Vi er forskjellige, men ingen er mer verdt enn andre. # Ordet er satt sammen av «like» og «verd».
1 # Hva er **diskriminering**? # Å bli behandlet dårligere på grunn av hvem man er # Å tape en kamp fordi det andre laget var best|Å være uenig med en venn om hvilken film som er best|Å få en lavere karakter fordi man ikke øvde # Diskriminering handler om noe ved personen, ikke om det personen har gjort. # Hvilket svar handler om hvem man er?
1 # Hvem fikk stemme ved stortingsvalgene på 1800-tallet? # Bare menn # Bare kvinner|Alle over 18 år|Kvinner og menn # Først i 1913 fikk kvinner stemme på lik linje med menn. Likevel var Norge tidlig ute i verden. # Hvem måtte kjempe for å få stemmerett?
1 # Hvem kan bli sykepleier i Norge i dag? # Alle som tar utdanningen # Bare kvinner|Bare de over 30|Bare folk født i Norge # Før var det kvinner som var sykepleiere. I dag velger flere menn yrket, men fortsatt er de i mindretall. # Finnes det en regel om kjønn?
1 # Noen forteller en vits som gjør narr av hudfargen til en medelev. Hva kaller vi det? # Rasisme # Ytringsfrihet uten følger|Likestilling|Universell utforming # Det er rasisme også når den som sier det, kaller det en spøk. # Hva er det vitsen gjør narr av?
1 # Hva er en god ting å gjøre når en blir holdt utenfor? # Be personen med # Late som ingenting|Filme det|Le sammen med de andre # Det trenger ikke være stort. Et enkelt «vil du være med?» kan snu en hel dag. # Hva ville du selv ønsket?
2 # Hva er forskjellen på en fordom og diskriminering? # Fordommen er en tanke, diskriminering er en handling # Fordommen er forbudt ved lov, diskriminering er lov|Fordommer har bare barn, diskriminering gjør voksne|Det er to ord som betyr nøyaktig det samme # Man kan ha fordommer uten å vise dem. Når noen blir nektet noe på grunn av dem, er det diskriminering. # Den ene skjer inne i hodet.
2 # Hva viser diagrammet? # Andelen kvinner på Stortinget har økt mye # Andelen kvinner på Stortinget har vært lik|Det var flest kvinner på Stortinget i 1933|Det er bare kvinner på Stortinget nå # Fra 2 av hundre i 1933 til 45 av hundre i 2021. I 2025 gikk andelen litt ned, til 41 av hundre. # Sammenlign første og siste søyle. # storting
2 # Hva er fedrekvoten? # Uker av permisjonen som er satt av til far # Antall fedre som får arbeide på Stortinget|Penger som far må betale for barnehagen|En fridag for fedre i november # Den kom i 1993. Etter det begynte langt flere fedre å være hjemme med babyen. # Hva har foreldre når de nettopp har fått barn?
2 # Hva er universell utforming? # At bygg og nettsider kan brukes av alle # At alle hus i universet skal være like|At alle må gå med de samme klærne|At alt skal lages på fabrikker i utlandet # Ramper, teksting og god kontrast hjelper mange, også folk med barnevogn eller brukket bein. # Hvem trenger rampe i stedet for trapp?
2 # Hva heter den norske loven som forbyr å gjøre forskjell på folk? # Likestillings- og diskrimineringsloven # Straffe- og fengselsloven|Handels- og butikkloven|Skoleferieloven # Den verner blant annet kjønn, etnisitet, religion, funksjonsevne, seksuell orientering og alder. # Navnet sier hva den er for, og hva den er mot.
2 # Hva er en kjønnsrolle? # En forventning til hva jenter eller gutter skal gjøre # En rolle i et teaterstykke der alle er jenter|En regel i Grunnloven om hva menn må arbeide med|En jobb som bare finnes i filmer og dataspill # For eksempel «gutter gråter ikke». Slike forventninger kan gjøre det vanskelig å være seg selv. # Hvem har bestemt at rosa er for jenter?
3 # Hvorfor var det viktig for kvinner å få stemmerett? # De kunne være med og bestemme lovene som gjaldt dem # De fikk fri fra arbeidet på valgdagen hvert år|De kunne bestemme hva mennene deres skulle stemme|De slapp å betale skatt etter at de hadde stemt # Før 1913 bestemte menn alt om skole, arbeid og arv for kvinner. # Hvem laget lovene før 1913?
3 # To elever får hver sin pc. Den ene er svaksynt og får større skjerm. Er det rettferdig? # Ja, for da får begge samme mulighet # Nei, for alle skal ha helt like ting|Nei, for den store skjermen er dyrere|Ja, for den svaksynte er mer verdt # Likt er ikke alltid rettferdig. Målet er like muligheter. # Hva trenger hver av dem for å kunne lese?
3 # Hva er **ikke** diskriminering? # Den raskeste kommer på laget # En med utenlandsk navn blir ikke ringt opp|En kvinne får lavere lønn for samme jobb|En i rullestol kommer ikke inn på kinoen # Å velge den raskeste til løp handler om det personen kan, ikke om hvem hun er. # Hvor handler det om hva noen kan?
3 # Hvorfor kan positive fordommer også være et problem? # Folk blir ikke sett som den de er # Ingen liker å få skryt av andre|De er alltid sanne, og derfor kjedelige|De er forbudt etter Grunnloven # «Asiater er gode i matte» gir press til dem det gjelder, og gjør at andre ikke ser hvor mye de har øvd. # Hvordan er det å bli møtt med en forventning i stedet for et spørsmål?
3 # Hva kan skje med et samfunn der bare én gruppe bestemmer? # Behovene til de andre blir lett glemt # Alle får det nøyaktig like bra|Det blir flere partier å velge mellom|Lovene blir kortere og enklere # Når alle som lager busser, kan gå, er det lett å glemme dem som sitter i rullestol. # Hvem tenker på noe de aldri har opplevd?
3 # Hvorfor feirer mange land 8. mars? # Det er den internasjonale kvinnedagen # Det er dagen FN ble stiftet|Det er dagen andre verdenskrig sluttet|Det er morsdagen i hele verden # Dagen er brukt til å kreve stemmerett, lik lønn og trygghet i over hundre år. # Den handler om rettigheter for halvparten av verden.
4 # Jobbsøkeren sendte to like søknader med ulikt navn. Hva viser prøven? # At navnet kan avgjøre hvem som blir ringt # At Kamran hadde dårligere karakterer enn Lars|At arbeidsgiveren hadde mistet telefonen sin|At søknader bør skrives for hånd # Siden alt annet var likt, må navnet ha gjort forskjellen. Men én prøve er lite. Forskere sender hundrevis for å være sikre. # Hva var det eneste som var forskjellig? # soknad
4 # Jentelaget har skrevet et innlegg. Hvorfor er forslaget deres godt? # Det er en løsning som er rettferdig for begge # Det gir jentene den beste tiden hver eneste uke|Det gjør at guttelaget ikke får trene lenger|Det sier hvor dumme guttene på laget er # De forklarer problemet, begrunner det og foreslår noe begge kan leve med. # Hva skjer med tidene annenhver uke? # innlegg
4 # Hvorfor velger jenter og gutter fortsatt ofte ulike yrker, selv om alle kan velge fritt? # Forventninger og forbilder påvirker valgene # Det er forbudt å velge det samme som det andre kjønnet|Jenter og gutter går på forskjellige skoler i Norge|Yrkene trekkes ut ved loddtrekning på ungdomsskolen # Folk blir påvirket av det de ser rundt seg. Noen mener at dette bør endres, andre at det viktigste er at valget er fritt. # Hvem har du sett i yrkene du kjenner?
4 # Noen er for **kvotering**, andre er mot. Hva er et argument **mot**? # Man bør velges bare ut fra hva man kan # Da får de som er få, også en stemme|Uten hjelp går endringen svært sakte|Det trengs forbilder for dem som kommer etter # De tre andre er argumenter for. Begge syn er vanlige, og det er mulig å være enig i litt av hvert. # Hvilket svar er kritisk til å sette av plasser?
4 # En gutt slutter på dans fordi de andre ler av ham. Hva har begrenset friheten hans? # Forventninger til hva gutter skal like # En lov som sier at gutter ikke kan danse|At danseskolen bare har plass til jenter|At han ikke var flink nok til å danse # Ingen lov stoppet ham, men normene gjorde det. Likestilling handler også om slikt, for både gutter og jenter. # Hva var det de andre reagerte på?
5 # Klassen vil lage et tiltak mot rasisme på skolen. Hva har **best** sjanse for å virke? # Alle lærer å si fra, og voksne følger opp hver sak # Én plakat blir hengt opp ved døra til vaktmesteren|De som har opplevd rasisme, må løse det selv|Skolen sier at det ikke finnes rasisme der # Et godt tiltak gjelder alle, varer over tid og legger ikke ansvaret på den som blir rammet. # Hvem må endre noe?
5 # En spillbutikk har skiltet «Spill for gutter». Du vil at de skal endre det. Hva er den sterkeste begrunnelsen? # Skiltet får noen til å tro at de ikke passer inn # Skiltet er skrevet med for store bokstaver|Butikken burde bare solgt spill til jenter|Alle gutter liker egentlig best å lese bøker # Den sterkeste begrunnelsen sier hvem det går ut over, og hvordan. # Hva kan skiltet gjøre med ei jente som elsker spill?
5 # Hva viser best at likestilling er bra for **hele** samfunnet, ikke bare for noen? # Flere får brukt evnene sine # Færre trenger å gå på skole|Alle får det samme yrket|De eldste slipper å bestemme # Hvis halvparten av folket blir stengt ute fra yrker, mister landet halvparten av ideene. # Hva mister vi når noen ikke får prøve?
5 # «Det er jo likestilling nå, så vi trenger ikke å tenke på det mer.» Hva bør du sjekke for å svare godt? # Tall for lønn, ledere og hvem som blir diskriminert # Hvor mange som sier at de er lei av å høre om det|Hva det sto i avisene på 1800-tallet om kvinner|Om foreldrene dine har den samme meningen # Meninger bør møtes med kunnskap. Tallene viser at Norge har kommet langt, men at det fortsatt er forskjeller. # Hva kan vise om påstanden stemmer?
5 # Du ser at en eldre elev roper noe rasistisk til en yngre på bussen. Hva er et **trygt** og godt valg? # Sette deg ved den yngre og si fra til en voksen # Rope noe enda verre tilbake til den eldste|Filme alt og legge det ut på nettet samme kveld|Gå av bussen og late som du ikke hørte noe # Du trenger ikke å gå mellom. Å vise den yngre at hun ikke er alene, betyr mye. Så bør voksne ta saken videre. # Hva hjelper den som ble ropt til, uten at du selv kommer i fare?`,
  T: [{ sp: "Er dette diskriminering, eller er det forskjellsbehandling som er grei?", kurver: ["Diskriminering", "Greit"], hva: ["diskriminering", "eksempler på forskjellsbehandling som er grei"], hint: "Mister noen en mulighet på grunn av hvem de er? Eller får noen hjelp til å få samme mulighet?", ting: `0 # En familie får ikke leie leilighet på grunn av hudfargen
0 # En jente får ikke være med på laget fordi hun er jente, og det finnes ikke noe annet lag
0 # En mann får ikke jobb i barnehage fordi han er mann
0 # To menn blir nektet å leie et rom på hotellet fordi de er kjærester
0 # En som bruker hijab, får ikke komme på jobbintervju
0 # En kvinne blir ikke spurt om å bli leder fordi hun er gravid # # 2
1 # En elev som er blind, får lengre tid på prøven
1 # De minste barna får komme først i matkøen
1 # Rullestolbrukere får parkere nærmest døra
1 # Du må være 18 år for å kjøre bil
1 # En elev som er ny i Norge, får ekstra norsktimer
1 # Den som har øvd mest, får solorollen # Det handler om hva man kan # 2` }, { fra: 2, sp: "Hva er dette?", kurver: ["Fordom", "Handling mot fordommer"], hva: ["en fordom", "en handling mot fordommer"], hint: "Sier setningen noe om alle i en gruppe, eller gjør noen noe for å hjelpe?", ting: `0 # Jenter kan ikke noe om biler
0 # Gutter er alltid bråkete
0 # De som er med i den kirken, er rare
0 # Gamle folk skjønner ikke mobil
0 # Folk fra det landet er sinte
0 # Han sitter i rullestol, så han vil sikkert ikke være med
1 # Spørre personen selv i stedet for å gjette
1 # Si «det der er ikke greit»
1 # Bli kjent med noen fra et annet miljø
1 # Sjekke om en påstand om en gruppe stemmer
1 # Lage lag på tvers av vennegjenger
1 # Velge bøker med ulike slags hovedpersoner` }],
  S: `1 # Vi kan være ulike og likevel like mye verdt. # Bare de som er like, er like mye verdt.
1 # Det er forbudt å nekte noen jobb på grunn av hudfargen. # Det er lov å nekte noen jobb på grunn av hudfargen.
2 # Kvinner måtte kjempe for å få stemmerett. # Kvinner har alltid hatt stemmerett i Norge.
2 # Likestilling gjelder både jenter og gutter. # Likestilling gjelder bare jenter.
2 # To av samme kjønn kan gifte seg i Norge. # Det er forbudt for to av samme kjønn å gifte seg i Norge.
3 # Å gi noen hjelp kan være det som gjør det rettferdig. # Rettferdig betyr alltid at alle får nøyaktig det samme.
3 # En fordom kan bli til diskriminering når noen handler på den. # Fordommer har aldri noe å si for det folk gjør.
4 # Noe kan være sårende selv om det var ment som en spøk. # En spøk kan aldri være rasistisk.
4 # Forventninger kan begrense folk selv uten lover. # Bare lover kan begrense hva folk velger.
5 # Den som ser urett, kan gjøre en forskjell. # Den som ser urett, kan aldri gjøre noe med det.
5 # Ansvaret ligger hos den som diskriminerer. # Ansvaret ligger hos den som blir diskriminert.`,
  K: `2 # Hvordan fikk kvinner stemmerett? Sett i rekkefølge. # Kvinner krever retten til å stemme|De holder taler og samler underskrifter|Stortinget diskuterer og stemmer|Kvinner stemmer ved valget # Hva kommer først: kravet eller loven?
3 # En sak på skolen. Sett i rekkefølge. # En elev blir kalt noe rasistisk|En medelev sier fra og blir hos henne|En voksen får vite det|Skolen snakker med dem det gjelder|De sjekker etterpå at det har sluttet # Hva gjør den som ser det, først? # Skolen har plikt til å gjøre noe når den får vite om slikt.
4 # Hvordan kan en fordom holde seg selv i live? Sett i rekkefølge. # En sjef tror at en gruppe er dårlig til jobben|Hun ansetter ingen fra gruppen|Ingen får vist hva de kan|Sjefen tror fortsatt at hun hadde rett # Først kommer tanken, så handlingen. # Ringen brytes når noen får sjansen.
5 # Du vil endre en urettferdig regel. Sett i rekkefølge. # Beskrive hva som er galt|Finne ut hvem det går ut over|Foreslå en ny regel|Snakke med dem som bestemmer|Følge opp om det ble bedre # Problemet må være klart før løsningen. # Slik arbeidet også de som kjempet for stemmeretten.`,
  E: [[1, 5, 1.3, (n, r) => tidO(LIKH, n, r, { antall: n < 3 ? 3 : 4 })]]
});

/* ============================== IDENTITET OG TILHØRIGHET ============================== */
const idhjul = () => F.svg(380, 220, A.vis(`<circle cx="190" cy="110" r="40" fill="${FARGE.lilla}"/><text x="190" y="117" font-size="20" font-weight="800" text-anchor="middle" fill="${F.paa(FARGE.lilla)}">Jeg</text>`, .1) + [["familie", 70, 34, "rod"], ["språk", 310, 34, "bla"], ["interesser", 62, 110, "gronn"], ["tro", 312, 110, "oransje"], ["venner", 74, 190, "turkis"], ["forelskelse", 304, 190, "rosa"]].map(([t, x, y, f], i) => A.vis(`<path d="M190 110L${x} ${y}" stroke="${FARGE[f]}" stroke-width="3" opacity=".5"/>`, .5 + i * .35) + A.vis(`<rect x="${x - t.length * 4.6 - 9}" y="${y - 16}" width="${t.length * 9.2 + 18}" height="32" rx="16" fill="${FARGE[f]}"/><text x="${x}" y="${y + 6}" font-size="15" font-weight="700" text-anchor="middle" fill="${F.paa(FARGE[f])}">${t}</text>`, .5 + i * .35)).join("") + `<circle cx="190" cy="110" r="40" fill="${FARGE.lilla}"/><text x="190" y="117" font-size="20" font-weight="800" text-anchor="middle" fill="${F.paa(FARGE.lilla)}">Jeg</text>`, { alt: "Jeg i midten, med streker til familie, språk, interesser, tro, venner og forelskelse" });
Object.assign(FIG, {
  idhjul,
  amir: () => F.kilde("Hjemme snakker vi dari og ler av de samme gamle historiene. På skolen snakker jeg trøndersk. Folk spør hvor jeg egentlig er fra. Jeg er fra begge steder.", { slag: "intervju", hvem: "Amir, 13 år (oppdiktet)" }),
  nora: () => F.kilde("I år begynte jeg i speideren. De andre i gjengen synes det er barnslig. Jeg sier at jeg har trening, for jeg orker ikke at de ler.", { slag: "dagbok", hvem: "Nora, 12 år (oppdiktet)" }),
  idgruppe: () => F.chat([["Ida", "Alle skal ha svart hettegenser på fredag!"], ["Yusuf", "Jeg har ikke det"], ["Ida", "Da kan du ikke være med på bildet"], ["Mia", "Han kan låne av meg. Eller så tar vi på oss det vi vil."]])
});
lag({
  id: "sf7-identitet", navn: "Hvem er jeg, og hvor hører jeg til?", ikon: "🪞", om: "Identitet, mangfold og det å være seg selv sammen med andre.",
  forklar: () => [
    { t: "**Identitet** er svaret på spørsmålet «Hvem er jeg?». Den er satt sammen av mange biter: familien, språket, interessene, troen, vennene og hvem du blir glad i. Ingen andre har akkurat dine biter.", f: idhjul() },
    { t: "Noen biter er du **født med eller inn i**, som slekt og hvor du vokste opp. Andre **velger du selv**, som hobbyer og stil. Noen biter oppdager du etter hvert. Og identiteten kan endre seg gjennom hele livet.", f: F.tabell([["Fikk jeg", "Valgte jeg", "Oppdager jeg"], ["familien min", "musikksmak", "hvem jeg blir forelsket i"], ["morsmål", "fritidsaktivitet", "hva jeg er god på"], ["øyenfarge", "venner", "hva jeg tror på"]]) },
    { t: "Folk er **ulike i hvem de blir forelsket i**. *Heterofile* blir forelsket i det andre kjønnet, *homofile* og *lesbiske* i det samme, og *bifile* kan bli forelsket i flere kjønn. Noen kjenner tidlig hva som gjelder for dem, andre sent. Noen blir sjelden eller aldri forelsket. Alt dette er vanlige måter å være menneske på." },
    { t: "**Kjønnsuttrykk** er hvordan man viser seg med klær, hår og stil. Ingen må se ut på en bestemt måte fordi de er jente eller gutt. *Trans* betyr at noen kjenner seg som et annet kjønn enn det de fikk registrert da de ble født. Det er alltid den det gjelder, som selv bestemmer hva han, hun eller hen vil fortelle." },
    { t: "Alle har **to behov på én gang**: å være seg selv og å høre til. Et godt fellesskap har plass til begge deler. Vanlig feil: å tro at man må bli lik de andre for å høre til. Et spørsmål som hjelper: Kan jeg være meg selv her uten å late som?", f: F.tabell([["Godt fellesskap", "Press"], ["«Kom som du er»", "«Du må gjøre som oss»"], ["det er lov å si nei", "nei blir ledd av"], ["ulikhet er greit", "ulikhet blir straffet"]]) }
  ],
  B: `identitet # svaret på hvem jeg er
tilhørighet # følelsen av å høre til et sted eller i en gruppe
mangfold # at det finnes mange ulike mennesker og måter å leve på
gruppepress # når andre prøver å få deg til å gjøre som dem
homofil # en som blir forelsket i noen av samme kjønn
heterofil # en som blir forelsket i noen av det andre kjønnet
bifil # en som kan bli forelsket i flere kjønn
kjønnsuttrykk # hvordan man viser seg med klær, hår og stil
seksuell orientering # hvem man blir forelsket i og tiltrukket av
flerspråklig # en som bruker flere språk i hverdagen
subkultur # gruppe med egen stil, musikk eller interesse
Pride # feiring av retten til å være glad i den man vil`,
  Q: `1 # Hva betyr **identitet**? # Hvem du er # Hvor høy du er|Hva du heter til etternavn|Hvor mange venner du har # Identiteten er summen av alt som gjør deg til deg. # Hvilket spørsmål svarer ordet på? # idhjul
1 # Hva betyr det å ha **tilhørighet**? # Å kjenne at man hører til # Å eie mange ting|Å gjøre alt alene|Å bestemme over andre # Man kan høre til i en familie, en klasse, et lag, en bygd eller en nettgruppe. # Hør på ordet: til-hør-ighet.
1 # Hva er en **homofil** person? # En som blir forelsket i noen av samme kjønn # En som har mange venner av samme kjønn|En som ikke liker å danse på fest|En som ikke har tid til kjæreste # Hvem man blir forelsket i, er noe man kjenner, ikke noe man velger. # Det handler om hvem man blir forelsket i.
1 # Hva er **mangfold**? # At folk er forskjellige # At folk har mange penger|At alle er enige|At alle har samme hobby # Mangfold kan handle om språk, tro, familier, evner og interesser. # Hva betyr «mange»?
1 # Hvem bestemmer hvilken stil du skal ha? # Du selv # Den mest populære i klassen|Reklamen på mobilen|Den som er eldst # Andre kan ha en mening, men det er din kropp og dine klær. # Hvem er det som skal ha på klærne?
1 # Hvilken familie er en vanlig familie i Norge? # Alle disse kan være det # Ett barn med to mammaer|Fire søsken med pappa|To barn som bor hos besteforeldre # Familier ser ut på mange måter. Det viktigste er at noen tar vare på deg. # Se om mer enn ett svar er riktig.
2 # Hva er **gruppepress**? # At andre får deg til å gjøre noe du ikke vil # At en gruppe arbeider hardt mot et felles mål|At mange er på samme sted samtidig|At læreren deler klassen i grupper # Presset kan være åpent («gjør det!») eller stille, som blikk og latter. # Hva presser hvem?
2 # Hva betyr det å være **bifil**? # Å kunne bli forelsket i flere kjønn # Å være gift med to personer|Å ha foreldre fra to land|Å snakke to språk hjemme # Bi betyr to. Ordet handler om hvem man kan bli forelsket i. # Det er et ord om forelskelse.
2 # Hva er **kjønnsuttrykk**? # Hvordan man viser seg med klær og stil # Hvilke ord man bruker i norsktimen|Hva man arbeider med som voksen|Hva slags karakterer man får # En gutt kan ha langt hår og neglelakk, og ei jente kan ha kort hår og dress. Det sier ikke noe sikkert om hvem de blir forelsket i. # Hva kan du se utenpå?
2 # Hva hendte i Norge i 1972? # Det ble ikke lenger straffbart for menn å ha et forhold til hverandre # Alle i Norge fikk lov til å gifte seg med hvem de ville i kirken|Norge vedtok at alle familier må ha både en mor og en far|Det ble bestemt at gutter og jenter måtte kle seg likt på skolen # Loven var gammel og urettferdig. I 2022 sa regjeringen unnskyld til dem som ble rammet av den. # En urettferdig lov ble fjernet.
2 # Hvilken bit av identiteten kan man **ikke** velge selv? # Hvilken familie man er født i # Hvilken musikk man hører på|Hvilken idrett man driver med|Hvilke bøker man leser # Noe får vi med oss, og noe velger vi. Begge deler er en del av oss. # Hva var bestemt før du ble født?
2 # Hva kan være fint med å kunne flere språk? # Man kan høre til flere steder # Man slipper å lese bøker|Man blir høyere enn andre|Man trenger ikke venner # Språk åpner dører til familie, venner og kultur. # Hvem kan man snakke med?
3 # Amir sier at han er fra begge steder. Hva viser det? # At man kan ha flere tilhørigheter samtidig # At han ikke har bestemt seg for hvor han vil bo|At han har glemt hvor foreldrene kommer fra|At han må velge ett av stedene før han blir 18 # Identitet er ikke et valg mellom to ting. Man kan være både afghansk, norsk og trønder. # Må han velge? # amir
3 # Hvorfor kan spørsmålet «Hvor er du **egentlig** fra?» være sårt? # Det kan høres ut som «du hører ikke til her» # Det er umulig å svare på for de fleste|Det er bare lærere som har lov til å spørre|Det er alltid ment for å være slem # Mange som spør, er bare nysgjerrige. Man kan heller spørre om noe annet først, og la den andre fortelle det hun vil. # Hva sier ordet «egentlig»? # amir
3 # Nora lyver om speideren. Hva er grunnen? # Hun er redd for å bli ledd av # Hun har sluttet i speideren|Hun liker ikke vennene sine|Hun har glemt når møtene er # Å skjule noe man liker, er slitsomt. Gode venner tåler at vi er ulike. # Se på den siste setningen. # nora
3 # Hvem kan fortelle andre at en person er homofil? # Bare personen selv # Den som fant det ut først|Den beste vennen|Hvem som helst, hvis det er sant # Å fortelle det videre uten lov kan skade tilliten og gjøre livet utrygt. Personen bestemmer selv når, hvordan og til hvem. # Hvem eier den historien?
3 # Hva kjennetegner et **godt** fellesskap? # Det er lov å være uenig og likevel høre til # Alle må ha de samme meningene og klærne|Den som er tøffest, bestemmer reglene|Nye må gjøre noe flaut for å slippe inn # I et godt fellesskap er man trygg på at man ikke blir kastet ut for å være seg selv. # Hvor kan man si nei uten å miste plassen sin?
3 # Hvorfor er det vanlig å prøve ut ulike stiler i tenårene? # Man finner ut hvem man er # Man må det for å få karakterer|Man har glemt hvem man var før|Man blir en helt ny person hver uke # Å prøve og ombestemme seg er en helt vanlig del av å vokse. # Hva holder man på å finne ut?
4 # Hvem i chatten gjør at Yusuf får høre til og samtidig være seg selv? # Mia # Ida|Begge to|Ingen # Mia tilbyr en løsning og sier at alle kan ha på det de vil. Slik blir fellesskapet romslig. # Hvem foreslår at man kan være ulik? # idgruppe
4 # Hva er forskjellen på en regel i et lag og gruppepress? # Regelen er lik for alle og kan begrunnes # Regelen er alltid bestemt av den som er mest populær|Gruppepress er skrevet ned og hengt på veggen|Det er ingen forskjell, for begge er like frivillige # Leggskinn på trening er en regel som beskytter alle. «Du må ha dyre sko for å være med» er press. # Kan noen forklare hvorfor vi gjør det slik?
4 # «Det er bare tull at gutter liker å danse.» Hva slags påstand er dette? # En fordom om hva gutter kan like # En opplysning man kan slå opp|En lov som gjelder i Norge|En del av identiteten til alle gutter # Mange gutter danser. Påstanden sier noe om forventninger, ikke om virkeligheten. # Er det mulig å si at alle gutter liker det samme?
4 # Hvorfor feirer mange Pride? # For retten til å være seg selv og glad i den man vil # Fordi det er dagen da Norge fikk sin egen grunnlov|For å vise hvem som er best til å pynte biler|Fordi alle som deltar, må være forelsket # Pride er både en fest og en markering av rettigheter som mange har kjempet for. Alle kan være med. I flere land er det fortsatt farlig å være åpen. # Hva har skeive måttet kjempe for?
4 # Foreldrene til Ravi vil at han skal gå i templet hver lørdag. Ravi vil heller spille fotball. Hva står mot hverandre? # Tradisjonen i familien og hans egne ønsker # Loven i Norge og reglene i templet|Fotballreglene og vennene hans på laget|Skolens timeplan og foreldrenes jobb # Slike valg er vanskelige og helt vanlige i alle slags familier. Ofte kan man finne en løsning ved å snakke om hva som er viktig for hver enkelt. # Hva ønsker foreldrene, og hva ønsker Ravi?
5 # En ny elev kommer til klassen fra et annet land. Hvilket tiltak gir både tilhørighet **og** plass til å være seg selv? # Be henne med og la henne vise noe hun liker # Be henne om å bli som resten så fort som mulig|La henne være i fred til hun sier noe selv|Be henne om å fortelle alt om landet sitt hver dag # Hun får være med, men bestemmer selv hva hun vil dele. # Hvilket forslag dekker begge behovene?
5 # Skolen vurderer skoleuniform. Hvilket argument handler om **identitet**? # Klær er en måte å vise hvem man er på # Uniformer kan bli billigere for familiene|Uniformer må vaskes oftere enn andre klær|Uniformer gjør det lett å se hvem som går der # De andre handler om penger, arbeid og oversikt. Noen mener også at uniform gir mer tilhørighet. # Hvilket svar handler om å vise hvem man er?
5 # Hvorfor er mangfold en styrke når en gruppe skal løse et problem? # Folk ser ulike løsninger # Alle blir raskt enige|Ingen trenger å høre på hverandre|Den eldste vet alltid svaret # Med ulike erfaringer får man flere ideer. Det krever at alle tør å si noe. # Hva skjer når alle i gruppen tenker helt likt?
5 # Et innlegg på nettet sier at alle fotballspillere er dumme, og alle gamere er late. Hva er den beste kritikken? # Folk har flere sider enn én interesse # Det stemmer for fotballspillere, men ikke for gamere|Innlegget burde også ha nevnt svømmere og turnere|Slike innlegg er riktige når mange har trykket liker # En person kan være både målvakt, gamer, storesøster og flink i matte. Merkelapper viser bare én bit. # Er en person bare én ting? # idhjul
5 # Venninnen din sier: «Jeg er visst den eneste som ikke har vært forelsket.» Hva er et godt og sant svar? # Det er helt vanlig, og det haster ikke # Da er det sikkert noe galt med deg|Du må finne noen før sommerferien|Alle andre har vært det siden 1. klasse # Folk er ulike. Noen blir forelsket tidlig, noen sent, og noen nesten aldri. # Hvilket svar er både snilt og riktig?`,
  T: [{ sp: "Gir dette et godt fellesskap, eller er det press?", kurver: ["Godt fellesskap", "Press"], hva: ["tegn på et godt fellesskap", "tegn på press"], hint: "Spør: Er det lov å si nei her?", ting: `0 # «Vi har plass til én til»
0 # «Greit at du ikke vil, vi sees i morgen»
0 # Folk ler sammen, ikke av noen
0 # «Hva synes du?»
0 # Nye blir spurt om de vil være med
0 # Man kan ha andre venner også
0 # Noen sier unnskyld når de har gått for langt # # 2
1 # «Er du pingle, eller?»
1 # «Alle andre har gjort det»
1 # Du må sende bilde for å bli med i gruppen
1 # «Hvis du er med henne, er du ute»
1 # Folk stirrer når noen har feil sko
1 # Man må le av vitser man ikke liker # # 2
1 # Du får ikke lov til å si nei` }],
  S: `1 # Familier kan se ut på mange måter. # En familie må ha en mor, en far og to barn.
1 # Du kan ha flere språk og likevel føle deg hjemme i Norge. # Man må bare kunne ett språk for å høre til i Norge.
2 # Ingen velger hvem de blir forelsket i. # Man bestemmer selv hvem man skal bli forelsket i.
2 # Identiteten din kan endre seg gjennom livet. # Identiteten er ferdig når du er seks år.
2 # Klær og hår viser ikke sikkert hvem noen blir forelsket i. # Man kan alltid se på håret hvem noen blir forelsket i.
3 # Det er personen selv som bestemmer hvem som skal få vite noe privat. # Det er greit å fortelle hemmeligheter videre hvis de er sanne.
3 # Man kan høre til i flere grupper samtidig. # Man kan bare høre til i én gruppe.
4 # Gode venner tåler at man liker ulike ting. # Ekte venner må like nøyaktig det samme.
4 # Stille press kan være like sterkt som ord. # Det er bare press hvis noen roper.
5 # Mangfold kan gi flere ideer. # Mangfold gjør at ingen får gode ideer.
5 # Merkelapper viser bare en liten del av et menneske. # En merkelapp forteller alt om et menneske.`,
  K: `3 # Nora i speideren tør å si sannheten. Sett i rekkefølge. # Nora later som hun har trening|Hun blir sliten av å skjule det|Hun forteller det til én venn hun stoler på|Vennen vil bli med på et møte # Hva gjorde hun før hun fortalte det? # Det er ofte lettest å begynne med én person.
4 # Hvordan kan en klasse bli mer romslig? Sett i rekkefølge. # Noen merker at flere er utenfor|De snakker om det i klassen|De lager forslag sammen|De prøver forslagene|De spør om alle har det bedre # Først må noen oppdage problemet. # Fellesskap er noe man bygger, ikke noe man har.`,
  L: `1 # [Identitet|Reklame] er hvem du er, og [tilhørighet|gruppepress] er å kjenne at du hører til. # Vi trenger begge deler.
2 # En [homofil|heterofil] person blir forelsket i noen av samme kjønn, og en [bifil|homofil] person kan bli forelsket i flere kjønn. # Hvem man blir forelsket i, er ikke et valg.
3 # Bare personen [selv|sin beste venn] bestemmer om noe [privat|offentlig] skal fortelles videre. # Det gjelder også når det er sant.
4 # I et godt fellesskap er det lov å si [nei|alt], og man kan være [ulik|usynlig] uten å bli holdt [utenfor|våken]. # Da er det trygt å være seg selv.
5 # Når en gruppe har folk med [ulike|like] erfaringer, får den ofte [flere|færre] ideer, hvis alle [tør|glemmer] å si noe. # Mangfold virker bare når alle blir hørt.`
});

/* ============================== GRENSER OG SAMTYKKE ============================== */
Object.assign(FIG, {
  hjelpere: () => F.tabell([["Hvem", "Hva de kan gjøre"], ["en voksen du stoler på", "lytte og hjelpe deg videre"], ["helsesykepleier", "snakke med deg på skolen"], ["Alarmtelefonen 116 111", "svare hele døgnet, gratis"], ["politiet 112", "hjelpe når noen er i fare"]]),
  klem: () => F.chat([["Jonas", "Får jeg en klem?"], ["Aisha", "Helst ikke i dag"], ["Jonas", "Helt greit! High five?"], ["Aisha", "Ja!"]]),
  bilde: () => F.chat([["Kim", "Send bildet av Tuva da"], ["Jonas", "Hun sa at det bare var til meg"], ["Kim", "Slapp av, ingen får vite det"], ["Jonas", "Nei. Det er hennes bilde."]])
});
lag({
  id: "sf7-grenser", navn: "Mine og dine grenser", ikon: "✋", om: "Samtykke, respekt og hvem som kan hjelpe når en grense er brutt.",
  forklar: () => [
    { t: "En **grense** er skillet mellom det som er greit og ikke greit for deg. Du har grenser for kroppen, for følelser, for hva du vil snakke om, og for bilder av deg. De kan være annerledes enn hos vennene dine, og de kan endre seg fra dag til dag.", f: F.tabell([["Slags grense", "Eksempel"], ["kropp", "jeg vil ikke ha klem nå"], ["følelser", "jeg vil ikke snakke om det"], ["bilder", "ikke legg ut det bildet"], ["ting", "spør før du låner"]]) },
    { t: "**Samtykke** er et ja som er frivillig. Man må ha lov til å si nei, forstå hva man sier ja til, og kunne ombestemme seg. Stillhet er ikke et ja. Et ja man blir mast eller skremt til, er heller ikke et ja.", f: FIG.klem() },
    { t: "Kroppen sier ofte fra først: en klump i magen, en stemme som blir stille, eller et steg bakover. **Se etter tegn hos andre**, og spør hvis du er usikker: «Er dette greit for deg?»" },
    { t: "**Loven beskytter barn.** I Norge er den seksuelle lavalderen 16 år. Den er laget for å verne barn og unge. Det er heller ikke lov å dele private bilder av andre uten at de har sagt ja. Når en voksen eller en som er eldre, bryter grensene til et barn, er det alltid den andre som har ansvaret, aldri barnet." },
    { t: "Hvis noen har brutt en grense, er det **aldri** feilen til den det gikk ut over, uansett hva som skjedde før. Det er aldri for sent å fortelle det, og det finnes voksne som kan hjelpe. Hjelper ikke den første, så gå til en til. Alarmtelefonen for barn og unge, **116 111**, er gratis og svarer hele døgnet.", f: FIG.hjelpere() }
  ],
  B: `grense # skillet mellom det som er greit og ikke greit for deg
samtykke # et frivillig ja
respekt # å ta hensyn til det andre ønsker
privat # noe som bare angår deg selv
seksuell lavalder # aldersgrense som skal beskytte barn og unge
taushetsplikt # voksne på jobb kan ikke fortelle alt videre
helsesykepleier # voksen på skolen du kan snakke med om alt
overgrep # når noen bryter grensene til en annen på en alvorlig måte
tillit # å kunne stole på noen
hemmelighet # noe få vet. De vonde skal man slippe å bære alene`,
  Q: `1 # Hva betyr **samtykke**? # Et frivillig ja # Et løfte om å tie|Et forbud mot klem|En lang samtale # Et ja teller bare når man også kunne sagt nei. # Hva må du ha fått før du klemmer noen?
1 # Hvem bestemmer over kroppen din? # Du selv # Den eldste i klassen|Bestevennen din|Den som spør penest # Kroppen din er din. Noen ganger må en lege eller forelder hjelpe til med noe, men også da skal de forklare hvorfor. # Hvem eier den?
1 # Hva svarer Jonas da Aisha sier at hun ikke vil ha klem? # At det er helt greit # At hun er sur|At hun må si ja neste gang|At alle andre vil ha klem # Jonas godtar svaret med en gang og foreslår noe annet. Slik viser man respekt. # Les hva Jonas skriver etter nei-et. # klem
1 # Hva er nummeret til Alarmtelefonen for barn og unge? # 116 111 # 110 110|911 911|123 456 # Den er gratis og åpen hele døgnet. Man kan også skrive til dem. # Det består av bare ett-tall og ett sekstall.
1 # Hvem har en jobb der de snakker med elever om kropp og følelser? # Helsesykepleieren # Ordføreren|Vaktmesteren|Bussjåføren # Man trenger ikke å være syk for å gå dit. # Hvem har kontor på skolen og ordet «helse» i navnet?
1 # Hva er et tegn på at noen **ikke** har lyst? # De trekker seg unna # De smiler og kommer nærmere|De spør om dere kan gjøre det igjen|De ler høyt og vil fortsette # Ikke alle klarer å si nei med ord. Kroppen sier det ofte først. # Hva gjør kroppen når noe er ubehagelig?
2 # Hvorfor er **stillhet** ikke det samme som ja? # Man kan være redd eller usikker # Stille folk liker nesten alt|Det er uhøflig å ikke svare|Man har alltid glemt spørsmålet # Noen fryser helt når noe er ubehagelig. Derfor må man spørre og vente på et ja. # Hva kan være grunnen til at noen ikke svarer?
2 # Hva er den seksuelle lavalderen i Norge? # 16 år # 13 år|15 år|18 år # Grensen er laget for å beskytte barn og unge. # Den er ett år høyere enn den kriminelle lavalderen.
2 # Hva betyr det at helsesykepleieren har **taushetsplikt**? # Det du sier, blir ikke fortalt videre til hvem som helst # Helsesykepleieren har ikke lov til å svare på spørsmål|Du må være helt stille når du er inne på kontoret|Det du sier, blir fortalt til hele klassen etterpå # Er noen i fare, må helsesykepleieren hente hjelp. Da skal du få vite det. # Ordet taus betyr stille. Hva skal man være stille om?
2 # Kan man ombestemme seg etter å ha sagt ja? # Ja, når som helst # Nei, et ja gjelder for alltid|Bare hvis den andre er enig|Bare hvis det er gått en uke # Samtykke gjelder her og nå. Et ja i går er ikke et ja i dag. # Hva hvis det ikke kjennes greit lenger?
2 # Hvem har ansvaret når en voksen bryter grensene til et barn? # Alltid den voksne # Barnet, hvis det ikke sa nei|Begge like mye|Den som så det # Voksne vet at det er galt. Barnet har aldri skylden, uansett hva som skjedde. # Hvem er det som har gjort noe galt?
2 # Hva er en god måte å spørre om en klem på? # «Vil du ha en klem?» # «Kom hit, du må klemme meg»|«Alle venner klemmer hverandre»|«Hvorfor er du så rar?» # Et godt spørsmål gir plass til både ja og nei. # I hvilket spørsmål er det lett å si nei?
3 # Kim maser om et bilde. Hvorfor er svaret til Jonas godt? # Det er Tuva som bestemmer over bildet # Kim har ikke god nok mobil til å se det|Bildet er for stort til å bli sendt|Jonas vil heller vise det til flere # Tuva har bare sagt ja til at Jonas ser det. Å sende det videre ville brutt grensen hennes, og det kan være straffbart. # Hvem er på bildet? # bilde
3 # Hvorfor er et ja etter mye **mas** ikke et ekte ja? # Personen gir opp i stedet for å ville # Personen har fått mer tid til å tenke|Det er alltid lov å spørre mange ganger|Ordet ja betyr noe annet da # Samtykke skal være frivillig. Mas og trusler tar bort friheten til å si nei. # Er det frivillig når man blir presset?
3 # Hva er forskjellen på en god og en vond hemmelighet? # En vond gir klump i magen og skal man få hjelp med # En god er alltid kort, og en vond er alltid lang|En vond skal man love å aldri si til noen|Det er ingen forskjell, for alle må holdes # En overraskelse til bursdag er en god hemmelighet. Vonde hemmeligheter skal ingen barn bære alene. # Hvordan kjennes de i kroppen?
3 # En fotballtrener vil snakke alene med en spiller på nettet om natta og sier: «Ikke fortell det til noen.» Hva er galt? # Voksne skal ikke be barn om slike hemmeligheter # Treneren burde heller ha ringt om morgenen|Spilleren burde ha svart raskere på meldingen|Det er greit, for treneren er en kjent person # En trygg voksen tåler at andre får vite hva som blir skrevet. Hemmelighold er et varselstegn, og ansvaret er hos treneren. # Hvorfor vil en voksen at ingen skal vite noe?
3 # Hvorfor kan folk ha **ulike** grenser i samme situasjon? # De har ulike erfaringer og følelser # Noen har rett, og resten tar feil|Bare voksne har egentlig grenser|Grenser bestemmes av hvor høy man er # En synes kiling er gøy, en annen hater det. Begge har rett for seg selv. # Er alle like?
3 # Hva bør skje hvis den første voksne man forteller det til, ikke hjelper? # Man kan gå til en annen voksen # Da er det ikke noe å fortelle|Da må man vente til man er 18|Da må man ordne opp helt alene # Det er dessverre ikke alle voksne som forstår med en gang. Noen vil hjelpe. Alarmtelefonen svarer alltid. # Finnes det flere voksne enn én? # hjelpere
4 # En venn forteller deg at noen har gjort noe vondt mot henne. Hva er det beste du kan **si**? # «Så bra at du sa det. Det er ikke din feil.» # «Er du helt sikker på at det skjedde?»|«Hvorfor sa du ikke fra med en gang?»|«Jeg lover å aldri si det til noen voksne.» # Å bli trodd betyr mye. Fortell at dere trenger en voksen til å hjelpe, for det er for stort til å bære alene. # Hvilket svar gir trygghet, og hvilke gir skyld?
4 # Hvorfor er løftet «jeg skal aldri si det til en voksen» vanskelig å holde når en venn er i fare? # Vennen trenger hjelp som bare voksne kan gi # Alle hemmeligheter blir kjent til slutt likevel|Det er ulovlig å love noe til en venn|Voksne vet alltid alt fra før av # Man er en god venn når man henter hjelp, også om vennen blir sint først. # Hva er viktigst: løftet eller tryggheten?
4 # Hvorfor venter mange lenge med å fortelle at noen har brutt grensene deres? # De kan være redde, skamme seg eller tro at ingen tror dem # Det betyr at det ikke var så farlig det som skjedde|De har som regel glemt det og kommer på det igjen|Det er bestemt i loven at man må vente i ett år # Å vente betyr ikke at det ikke er sant. Det er aldri for sent å fortelle. # Hva kan gjøre det vanskelig å snakke?
4 # En gruppe har det gøy med kiling og bryting. En av dem blir stille og ser ned. Hva er god dømmekraft? # Stoppe og spørre om det går bra # Fortsette til han sier nei tydelig|Le, så han skjønner at det er en lek|Si at han må tåle det når han er med # En lek er bare lek så lenge alle synes at det er gøy. # Hva sier kroppen hans?
4 # Hvorfor er det straffbart å dele private bilder av andre? # Det kan skade den som er på bildet # Det bruker for mye av mobildataene|Det er fordi bildene ofte er uklare|Det er bare forbudt for voksne å gjøre det # Når et bilde først er delt, er det vanskelig å få det tilbake. Loven beskytter den det gjelder, og alle under 18 har ekstra vern. # Hvem går det ut over? # bilde
5 # Klassen skal lage tre regler for klassefesten som passer på alles grenser. Hvilken regel er **best**? # Spør før du tar bilde, og godta et nei # Alle må danse minst én gang med hver|Det er lov til å filme alt, siden det er fest|Den som ikke liker det, kan gå hjem # En god regel gjør det lett å si nei uten å miste moroa. # Hvilken regel gjør at alle kan være med og være trygge?
5 # Et klipp viser en gutt som blir skremt på tull og begynner å gråte. Det får tusenvis av likerklikk. Hva er det viktigste spørsmålet? # Har han sagt ja til at det blir lagt ut? # Hvor mange har sett klippet til nå?|Hvilken mobil er det filmet med?|Kunne musikken ha vært bedre? # Antall likerklikk sier ingenting om hvordan gutten har det. # Hvem kan ha fått det vondt?
5 # I en film kysser helten noen som akkurat har sagt nei, og alt ender godt. Hvorfor kan slike scener være et problem? # De får det til å virke som om et nei ikke gjelder # De gjør at filmene blir altfor lange for barn|De viser at alle nei egentlig er morsomme|De er bare laget for folk som ikke liker film # Filmer og serier påvirker hva vi tror er vanlig. I virkeligheten er et nei et nei. # Hva lærer man av at det går bra i filmen?
5 # Bestefar vil alltid ha en klem. Et barn på fem vil ikke. Hva er en god løsning? # Barnet kan vinke eller gi en high five # Barnet må klemme fordi bestefar er gammel|Bestefar må aldri komme på besøk mer|Foreldrene bør løfte barnet bort til ham # Man kan være høflig og glad i noen uten å gi klem. Barn lærer at de bestemmer over kroppen sin. # Hvordan kan begge få det bra?
5 # En skole vil gjøre det lettere å si fra om grenser. Hvilket tiltak er best? # Flere faste voksne å snakke med, og tydelig informasjon # En postkasse uten nøkkel som ingen åpner|En regel om at elever må ordne opp selv først|Et møte der alle må fortelle om seg selv høyt # Det må være enkelt, trygt og privat å si fra, og noen må følge opp. # Hva gjør det trygt å fortelle noe vanskelig?`,
  T: [{ sp: "Er dette et ekte samtykke?", kurver: ["Samtykke", "Ikke samtykke"], hva: ["ekte samtykke", "noe som ikke er samtykke"], hint: "Et ekte ja er frivillig, og man vet hva man sier ja til.", ting: `0 # «Ja, gjerne!»
0 # Hun nikker, smiler og kommer nærmere
0 # «Ja, du kan legge ut akkurat det bildet»
0 # «Greit i dag, men spør meg igjen neste gang»
0 # Han fikk tid til å tenke seg om, og sa ja
0 # Hun visste hva det gjaldt, og hadde lyst
1 # Han svarer ikke
1 # «Ok da», etter at noen har mast i en time
1 # Hun sa ja i forrige uke
1 # Han sover
1 # Hun er redd for at noen skal bli sint
1 # «Kanskje …»
1 # Hun visste ikke at hun ble filmet` }, { fra: 2, sp: "Hvem passer det best å kontakte først?", kurver: ["Venn eller familie", "Helsesykepleier", "Politiet 112"], enkel: true, hint: "112 er for når noen er i fare akkurat nå.", ting: `0 # Jeg angrer på noe jeg sa til en venn
0 # Jeg gruer meg til en bursdag der jeg ikke kjenner noen
0 # Jeg vil fortelle om en jeg er forelsket i
0 # Jeg trenger trøst etter en dårlig dag
1 # Jeg vil spørre noen på skolen om puberteten
1 # Jeg får vondt i magen på skolen og vil snakke med noen der
1 # Jeg vil snakke med en voksen som har taushetsplikt
1 # Jeg har spørsmål om kroppen som er flaue å stille hjemme
2 # Noen er i fare akkurat nå
2 # Noen truer med å skade en person på gata
2 # En fremmed prøver å dra med seg et barn` }],
  S: `1 # Du kan si nei uten å forklare hvorfor. # Du må ha en god grunn for å si nei.
1 # Man kan være gode venner uten å klemme. # Ekte venner må klemme hverandre.
2 # Alarmtelefonen 116 111 er gratis. # Alarmtelefonen er bare for voksne.
2 # Man kan ombestemme seg. # Et ja gjelder for alltid.
2 # Det er aldri feilen til den som ble utsatt for noe. # Den som ble utsatt for noe, har alltid litt av skylden.
3 # Et ja må være frivillig. # Et ja teller også når noen har truet deg.
3 # Det er aldri for sent å fortelle om noe vondt. # Etter en måned er det for sent å fortelle om noe vondt.
4 # Både jenter og gutter kan få grensene sine brutt. # Bare jenter kan få grensene sine brutt.
4 # Voksne har alltid ansvaret når de er sammen med barn. # Barn har ansvar for det voksne gjør mot dem.
5 # Et bilde av deg er en del av privatlivet ditt. # Den som har tatt bildet, kan alltid gjøre hva han vil med det.
5 # En spøk er bare en spøk når alle synes den er gøy. # Er noe ment som en spøk, kan ingen bli lei seg.`,
  L: `1 # Kroppen din er [din|alles]. Før du klemmer noen, kan du [spørre|gjette]. # Et spørsmål tar bare et sekund.
2 # Samtykke er et [frivillig|hemmelig] ja, og man kan alltid [ombestemme seg|glemme det]. # Det gjelder både klem, bilder og lek.
3 # Når en voksen bryter grensene til et barn, er det [den voksne|barnet] som har ansvaret, og barnet har rett til [hjelp|straff]. # Barnet har aldri skylden.
4 # En god venn [tror på|tviler på] den som forteller noe vondt, og hjelper til med å finne en [voksen|hevn]. # Det er for stort til å bære alene.
5 # Før du deler et bilde av andre, må du [spørre|pynte], og et nei betyr [nei|kanskje]. Å dele private bilder kan være [straffbart|modig]. # Den som er på bildet, bestemmer.`
});

/* ============================== ALGORITMER OG NETT ============================== */
Object.assign(FIG, {
  ring: () => F.flyt(["Du ser et klipp om katter", "Appen merker at du så det helt ferdig", "Appen viser deg flere kattevideoer", "Du ser enda flere katter"], { ring: true }),
  regler: () => F.kilde("Vær snill i chatten. Ikke del private opplysninger. Spillere som truer andre, blir stengt ute i 30 dager.", { slag: "nett", tittel: "Regler for spillet (oppdiktet)" }),
  kommentar: () => F.chat([["Ola", "Lol, for en stygg tegning"], ["Sara", "Ville du sagt det til henne på skolen?"], ["Ola", "Det var bare tull"], ["Sara", "Hun vet ikke det. Slett og si unnskyld."]]),
  kibilde: () => F.kilde("SE BILDET! Isbjørn går rundt på kjøpesenter i Bergen! Del før det blir slettet!!!", { slag: "post", hvem: "ukjent konto, laget i går (oppdiktet)" })
});
const KLIPP = [["Hund på skateboard", "bla"], ["Slik baker du boller", "oransje"], ["Fotballtriks", "gronn"], ["Mattetips", "lilla"], ["Skummel edderkopp", "rod"], ["Ny dans", "rosa"], ["Hyttebygging i skogen", "turkis"], ["Romferd på ett minutt", "gul"]];
// En oppdiktet app gir poeng for det folk gjør. Hvilket klipp kommer øverst?
const feedO = (n, r) => {
  const [pl, pk, pd] = n < 4 ? [1, 2, 3] : r.av([[1, 3, 5], [1, 2, 10], [2, 3, 5]]); let l, p;
  for (let i = 0; i < 200; i++) { l = r.trekk(KLIPP, 3).map(([t]) => [t, r.hel(1, 9), r.hel(0, 6), r.hel(0, 5)]); p = l.map(x => x[1] * pl + x[2] * pk + x[3] * pd); const s = [...p].sort((a, b) => b - a); if (s[0] - s[1] > 1 && s[1] > s[2]) break; }
  const o = l.map((x, i) => [x, p[i]]).sort((a, b) => b[1] - a[1]), fig = F.tabell([["Klipp", "Liker", "Kommentarer", "Delinger"], ...l.map(x => x.map(String))]), regel = `Hvert **liker** gir ${pl} poeng, hver **kommentar** ${pk} og hver **deling** ${pd}.`, los = o.map(([x, q]) => `${x[0]}: ${x[1]} · ${pl} + ${x[2]} · ${pk} + ${x[3]} · ${pd} = ${q}`).join("\n");
  return n < 4 ? { type: "valg", sp: `En oppdiktet app sorterer klipp etter poeng. ${regel} Hvilket klipp kommer øverst?`, fig, valg: l.map(x => x[0]), svar: o[0][0][0], hint: "Regn ut poengene for ett klipp om gangen: gang først, og legg sammen etterpå.", losning: los }
    : { type: "rekke", sp: `En oppdiktet app sorterer klipp etter poeng. ${regel} Sett klippene i rekkefølge, med det øverste først.`, fig, svar: o.map(x => x[0][0]), hint: "Regn ut poengene for hvert klipp, og begynn med det som har flest.", losning: los };
};
lag({
  id: "sf7-algoritmer", navn: "Algoritmene og deg", ikon: "📱", om: "Hvorfor ser du akkurat dette på skjermen, og hvordan bruker du dømmekraft på nett?",
  forklar: () => [
    { t: "En **algoritme** er en oppskrift som en datamaskin følger. I apper med videoer bestemmer algoritmer hva du får se. De merker seg hva du ser lenge på, hva du liker, og hva du deler.", f: FIG.ring() },
    { t: "Hvorfor gjør appene dette? De fleste er gratis fordi de tjener penger på **reklame**. Jo lenger du blir, jo mer reklame ser du. Derfor er mange apper laget slik at det er vanskelig å slutte: Neste video starter av seg selv, og siden tar aldri slutt.", f: F.flyt(["Du blir lenger i appen", "Du ser mer reklame", "Appen tjener mer penger"]) },
    { t: "**Regler, normer og grenser** gjelder også på nett. *Lover*: Det er forbudt å true, å dele private bilder og å hetse. *Regler*: Hver app og hvert spill har sine egne, for eksempel aldersgrenser. *Normer*: å svare pent, og ikke legge ut bilder av venner uten å spørre.", f: F.tabell([["Lov", "Regel i appen", "Norm"], ["ikke true noen", "aldersgrense", "spørre før du tagger"], ["ikke dele private bilder", "ikke jukse", "ikke skrive stygt"]]) },
    { t: "Når du bare får se det du liker fra før, kan du havne i en **boble**. Da virker det som om alle mener det samme som deg. Et triks: Søk selv, følg folk med ulike meninger, og sjekk hva flere aviser skriver." },
    { t: "**God dømmekraft på ti sekunder:** Er det sant? Er det snilt? Er det mitt å dele? Hva ville jeg synes om dette var om meg? Kunstig intelligens kan lage bilder og stemmer som ser ekte ut. Vanlig feil: å tro at et bilde alltid er et bevis.", f: FIG.kommentar() }
  ],
  B: `algoritme # en oppskrift som en datamaskin følger
digitale spor # opplysninger du legger igjen på nettet
strøm # rekken med innlegg som en app viser deg
personvern # retten til å bestemme over opplysninger om deg selv
boble # når du nesten bare ser det du er enig i fra før
netthets # stygge meldinger og kommentarer på nettet
dømmekraft # å tenke seg om og velge klokt
kunstig intelligens # dataprogrammer som kan lage tekst og bilder
klikkagn # overskrift som skal få deg til å trykke
annonsør # en som betaler for å vise reklame
aldersgrense # hvor gammel du må være for å bruke noe`,
  Q: `1 # Hva er en **algoritme**? # En oppskrift en datamaskin følger # En farlig sykdom på nettet|En person som svarer på meldinger|En type mobil med stor skjerm # Akkurat som en kakeoppskrift sier den hva som skal gjøres, steg for steg. # Tenk på en kakeoppskrift.
1 # Hvorfor viser appen deg flere kattevideoer? # Du så ferdig den forrige # Den vet at det er søndag|Den har bare kattevideoer|En katt har laget appen # Appen lærer av det du gjør, også når du ikke trykker «liker». # Hva gjorde du med det første klippet? # ring
1 # Hva bør du gjøre **før** du legger ut et bilde av en venn? # Spørre om det er greit # Legge på et filter|Vente til kvelden|Skrive en morsom tekst # Vennen bestemmer selv om bildet av seg skal på nett. # Hvem er på bildet?
1 # Hvordan tjener mange gratis apper penger? # De viser reklame # De får penger av kongen|De selger ekte katter|De tjener ingenting # Når du ikke betaler med penger, betaler du ofte med tid og opplysninger om deg selv. # Hva dukker opp mellom videoene?
1 # Hva er **netthets**? # Stygge og truende meldinger på nettet # Å surfe veldig fort på nettet|Å ha dårlig nett på mobilen|Å spille lenge om kvelden # Det gjør like vondt som på skolen. Man kan blokkere, ta vare på bevis og si fra til en voksen. # Hva betyr det å hetse noen?
1 # Hvem er det lurt å si fra til hvis noen er ekle mot deg på nett? # En voksen du stoler på # Den som er ekkel|Alle som følger deg|Ingen, det går over # Du kan også ringe Alarmtelefonen 116 111, som er åpen hele døgnet. # Hvem kan hjelpe deg videre?
2 # Hvilke opplysninger bruker en videoapp for å velge klipp til deg? # Hva du ser på, og hvor lenge # Hvilken farge du har på rommet|Hva læreren din har spist|Hvordan været er på månen # I tillegg bruker den hva du liker, deler, søker etter og hvem du følger. # Hva kan appen se at du gjør? # ring
2 # Hva er **digitale spor**? # Opplysninger du legger igjen på nettet # Fingermerker på skjermen til mobilen|En bane for robotbiler og droner|Lyden når du skriver på tastatur # Søk, bilder, likerklikk og steder du har vært, kan bli lagret lenge. # Hva etterlater du deg når du går i snø?
2 # Hvorfor starter neste video av seg selv? # Så du skal bli lenger # Så mobilen skal bli ladet|Så du skal lære å lese|Så skjermen ikke går i stykker # Valget er laget med vilje. Du kan ofte slå av automatisk avspilling. # Hvem tjener på at du ikke slutter?
2 # Hva skjer med den som truer andre i dette spillet? # Blir stengt ute i 30 dager # Får ekstra poeng|Må betale en bot til staten|Mister mobilen sin # Dette er en regel i spillet. I tillegg er trusler forbudt etter norsk lov. # Les den siste setningen i reglene. # regler
2 # Hva er **klikkagn**? # En overskrift som skal lokke deg til å trykke # En sterk fiskekrok som man kjøper på nettet|En knapp som sletter alle dine meldinger|En lyd som kommer når mobilen er tom # «Du vil ikke TRO hva som skjedde!» sier ingenting, men gjør deg nysgjerrig. # Hva bruker man agn til når man fisker?
2 # Hva er en god grunn til at apper har aldersgrenser? # Noe innhold passer ikke for barn # Barn har for små fingre til skjermen|Barn kan ikke lese korte tekster|Barn eier aldri sine egne mobiler # Grensen handler også om personvern. Politikerne diskuterer om reglene skal bli strengere. # Hva kan man møte i en app laget for voksne?
3 # Hva er en **boble** på nettet? # Man ser nesten bare det man er enig i # Man har så dårlig nett at skjermen fryser|Man snakker med folk fra hele verden|Man får se alle meninger like mye # Bobler kan gjøre at vi tror at alle er enige med oss, og at andre er rare. # Hva skjer når appen bare gir deg mer av det samme? # ring
3 # Hvorfor får sinte og skumle innlegg ofte **stor** spredning? # Folk reagerer, og da viser algoritmen dem til flere # De er skrevet med riktig rettskriving og fine bilder|Appene har bestemt at alle må lese dem først|De er alltid sanne og derfor viktige for alle # Algoritmen vet ikke om noe er sant eller snilt. Den ser bare at folk klikker og kommenterer. # Hva teller for en algoritme?
3 # Ola sier at kommentaren «bare var tull». Hvorfor holder ikke det? # Den som ble rammet, kan ikke se at det var ment slik # Det er forbudt å skrive ordet «lol» i kommentarer|Sara bestemmer hva som er lov i den appen|Tull er alltid tillatt når man er under 13 år # På nettet mangler vi ansikt og stemme. Det er hvordan ordene treffer, som teller. # Hva mangler i en melding som du ser når dere står ansikt til ansikt? # kommentar
3 # Hvilken handling bryter en **lov**, ikke bare en norm? # Å sende trusler til noen # Å svare «ok» på en lang melding|Å skrive med store bokstaver|Å glemme å si gratulerer # Trusler er straffbare, også på nett. De andre kan være uhøflige, men er ikke forbudt. # Hva kunne politiet gjort noe med?
3 # Hva er lurt å sjekke først når du ser et utrolig bilde? # Hvem som har lagt det ut, og om andre skriver om det # Hvor mange hjerter og kommentarer det har fått|Om fargene på bildet er klare og fine|Om det ligner på noe du har sett i en film # Hvis en isbjørn gikk på et kjøpesenter, ville alle avisene skrevet om det. # Hva vet du om den som deler? # kibilde
3 # Hvorfor er det lurt å ta skjermbilde av stygge meldinger før du blokkerer noen? # Da har du bevis å vise til en voksen # Da får den andre et varsel om å slutte|Da blir meldingen borte fra nettet|Da kan du sende dem videre til hele klassen # Å dele dem med klassen gjør det verre. Vis dem til en voksen, skolen eller politiet. # Hva trenger de som skal hjelpe deg?
4 # En app gir flest poeng til **delinger** når den velger hva folk får se. Hva slags innhold vil folk da lage mer av? # Det som får folk til å reagere og sende videre # Det som er grundig, langt og litt vanskelig|Det som bare vennene deres har bruk for|Det som handler om skolen og leksene deres # Reglene i algoritmen former hva folk lager. Slik påvirker den oss uten at vi ser det. # Hva får deg til å sende noe til en venn?
4 # Eira får bare treningsvideoer og begynner å mislike kroppen sin. Hva er et godt råd? # Trykke «ikke interessert», følge andre ting og snakke med noen # Se enda flere, så blir hun vant til å se dem|Lage en egen video der hun sier at hun er stygg|Tro på videoene, siden så mange har likt dem # Mye er redigert eller laget for å selge noe. Man kan lære opp algoritmen ved å velge annerledes. # Hvordan lærer appen hva hun vil se?
4 # Hvilke tegn tyder på at innlegget om isbjørnen er falskt? # Ukjent og ny konto, utrop og press om å dele fort # At det står «Bergen», for byen ligger på Vestlandet|At det handler om et dyr som finnes i virkeligheten|At innlegget er kort og skrevet på norsk # Det finnes ingen isbjørner på fastlandet i Norge. Og den som ber deg dele «før det blir slettet», vil at du ikke skal tenke. # Se på hvem som skriver, og hvordan. # kibilde
4 # Sara skriver til Ola i stedet for å tie. Hvorfor er det nyttig? # Den som blir hetset, ser at noen er på hennes side # Sara får flere følgere og blir mer kjent i appen|Da blir Ola så sint at han må slutte på skolen|Da slipper de voksne å bry seg om nettet # Når noen sier rolig fra, endrer normen seg i hele gruppen. # Hvordan kjennes det når alle er stille? # kommentar
4 # To venner søker på det samme ordet og får ulike svar. Hva er den mest sannsynlige grunnen? # Tjenesten bruker det den vet om hver av dem # Den ene har mobilen opp ned|Nettet er forskjellig i hver by|Den ene staver mye raskere # Søk og strømmer blir tilpasset. Derfor bør man bruke flere kilder når noe er viktig. # Hva vet tjenesten om dem fra før?
5 # Du får bestemme over algoritmen i en app for barn. Hvilken regel gir **best** innhold? # Vis variert innhold, og stopp etter en stund # Vis det som får flest til å bli sinte|Vis alltid det samme som i går|Vis det annonsørene betaler mest for # Den som lager algoritmen, velger hva som er viktig: tid, penger, læring eller trivsel. # Hva er viktigst for barna, ikke for firmaet?
5 # En skole vil ha regler for klassechatten. Hvilken regel er både tydelig og mulig å følge? # Ingen meldinger etter klokka ni, og ingen bilder uten lov # Alle skal alltid være snille mot alle hele tiden|Man skal bare skrive ting som alle synes er interessante|Den som bryter en regel, blir aldri snakket med igjen # En god regel sier nøyaktig hva man skal gjøre. «Vær snill» er fint, men ganske uklart. # Kan du vite sikkert om noen har brutt regelen?
5 # Noen mener staten bør forby algoritmer som er laget for å holde barn lengst mulig. Hva er et argument **mot**? # Det kan være vanskelig å kontrollere og gå ut over nyttige tjenester # Barn sover dårligere når de er lenge på mobilen om kvelden|Firmaene tenker mest på penger, og ikke på hvordan barna har det|Barn har rett til hvile og fritid ifølge Barnekonvensjonen # De tre andre er argumenter for. Dette er noe politikere i mange land diskuterer nå. # Hvilket svar er en innvending?
5 # Et klipp viser en kjent person som sier noe sjokkerende. Stemmen er litt rar. Hva er det klokeste å gjøre? # La være å dele før du har sjekket andre kilder # Dele det og skrive «er dette sant?»|Dele det bare med de nærmeste vennene|Tro på det, for stemmer kan ikke lages # Kunstig intelligens kan lage både ansikt og stemme. Også når du spør om det er sant, sprer du klippet. # Hva skjer med klippet hvis du deler det, uansett hva du skriver?
5 # Hva er den beste begrunnelsen for at nettvett er **alles** ansvar? # Både brukere, foreldre, firmaer og politikere kan gjøre noe # Det er bare barn som gjør feil på nettet|Firmaene har ikke lov til å endre appene sine|Ingen vet hvem som egentlig har laget nettet # Du kan velge hva du deler, foreldre kan hjelpe, firmaer kan lage tryggere apper, og politikere kan lage lover. # Hvem kan påvirke hvordan det er på nettet?`,
  T: [{ sp: "Er dette en lov, en regel i appen eller en norm?", kurver: ["Lov", "Regel i appen", "Norm"], hva: ["noe loven bestemmer", "en regel i en app eller et spill", "en norm på nettet"], hint: "Loven gjelder overalt. Reglene gjelder i én app. Normene er ikke skrevet ned.", ting: `0 # Det er forbudt å true noen
0 # Det er forbudt å dele private bilder uten lov
0 # Det er forbudt å bruke andres konto til å svindle
0 # Det er forbudt å hetse noen på grunn av hudfargen
1 # Kontoen stenges hvis man jukser i spillet
1 # Videoer kan være høyst tre minutter lange
1 # Man må ha fylt 13 år for å lage bruker her
1 # Bare inviterte får være med i gruppen
2 # Man svarer når noen spør pent
2 # Man spør før man tagger en venn
2 # Man avslører ikke slutten på en serie uten å advare
2 # Man sender ikke tjue meldinger på rad
2 # Man sier ha det før man går ut av samtalen` }, { fra: 2, sp: "Er dette god eller dårlig dømmekraft på nett?", kurver: ["God dømmekraft", "Dårlig dømmekraft"], hva: ["god dømmekraft", "dårlig dømmekraft"], hint: "Er det sant, er det snilt, og er det ditt å dele?", ting: `0 # Sjekke hvem som har skrevet noe før du deler
0 # La være å svare når du er sint
0 # Slette en kommentar og si unnskyld
0 # Slå av varsler når du gjør lekser
0 # Si nei til å sende passordet til en venn
0 # Følge folk med andre meninger enn deg selv # Da ser du flere sider av en sak # 2
1 # Dele et rykte med «er dette sant??»
1 # Legge ut adressen din i en åpen chat
1 # Sende videre en skjermdump av en privat melding
1 # Tro på et bilde fordi mange har likt det
1 # Skrive noe du aldri ville sagt ansikt til ansikt
1 # Bruke det samme passordet overalt` }],
  S: `1 # En app kan lære av det du ser på. # Alle som bruker en app, får se nøyaktig det samme.
1 # Lover gjelder også på nettet. # På nettet er alt lov.
2 # Mange gratis apper tjener penger på reklame. # Gratis apper har ingen måte å tjene penger på.
2 # Det du legger ut, kan være vanskelig å få bort. # Når du sletter noe på nettet, er det alltid borte for alle.
3 # Algoritmer vet ikke om noe er sant. # Algoritmer viser bare det som er sant.
3 # En boble kan gi et skjevt bilde av hva folk mener. # Det du ser i strømmen din, viser hva alle i Norge mener.
4 # Du kan påvirke hva du får se ved å velge annerledes. # Det er umulig å påvirke hva appen viser deg.
4 # Kunstig intelligens kan lage bilder av ting som aldri har skjedd. # Et bilde på nettet er alltid bevis på at noe har skjedd.
5 # Mennesker har bestemt hva algoritmen skal legge vekt på. # Ingen kan bestemme hva en algoritme gjør.
5 # Å dele noe med et spørsmålstegn sprer det også. # Man sprer ikke et rykte hvis man spør om det er sant.`,
  K: `2 # Hvordan lærer appen hva du liker? Sett i rekkefølge. # Du ser et klipp om romfart til slutt|Appen lagrer at du så hele klippet|Appen leter etter lignende klipp|Du får se et nytt klipp om romfart # Først gjør du noe, så reagerer appen.
3 # En venn får stygge meldinger. Sett det som skjer, i rekkefølge. # Meldingene kommer i chatten|Vennen tar skjermbilde av dem|En voksen får se skjermbildet|De voksne tar tak i saken # Hva må finnes før man kan ta bilde av det? # Et skjermbilde er bevis. Dere skal ikke ordne opp alene.
4 # Hvordan kan et rykte spre seg? Sett i rekkefølge. # En konto legger ut et falskt bilde|Noen blir sinte og kommenterer|Algoritmen ser at mange reagerer|Bildet blir vist til tusenvis av andre # Hva må finnes før noen kan reagere? # Hver kommentar hjelper ryktet videre, også de sinte.
5 # Sjekk en påstand på nettet. Sett i en god rekkefølge. # Stoppe opp før du deler|Finne ut hvem som står bak|Lete etter samme sak hos andre kilder|Bestemme deg for om du tror på det # Det første er å ikke gjøre noe. # Det tar bare et par minutter.`,
  E: [[2, 5, 2.4, feedO]],
  RA: "Oppskrift for datamaskiner # algoritme # emoji|passord|skjerm\nDet du legger igjen på nett # digitale spor # batteri|filter|lydfil\nBetaler for gratis apper # reklame # kongen|skolen|NASA\nLokker deg til å trykke # klikkagn # brannmur|kildeliste|passord\nBare det du er enig i # boble # søkeord|app|server\nTa vare på bevis # skjermbilde # dansevideo|filter|ringelyd\nFør du legger ut et bilde # spør # løp|vent|sov\nStygge meldinger # netthets # nettvett|personvern|nettbank\nKan lage falske bilder # KI # USB|GPS|SMS\nHolder kontoen din trygg # passord # emoji|filter|brukernavn\nHjelp hele døgnet # 116 111 # 113 113|180 00|020 02\nOpplysninger om deg # personvern # værvarsel|kildekode|regnskap"
});

/* ============================== KILDER SOM VIL PÅVIRKE ============================== */
const to = (a, b) => `<div style="display:grid;gap:10px;width:100%">${a}${b}</div>`;
Object.assign(FIG, {
  brus: () => to(F.kilde("Frisk Brus gir deg energi hele dagen! 9 av 10 unge velger Frisk.", { slag: "reklame", hvem: "Frisk Brus AS (oppdiktet)" }), F.kilde("En halv liter av brusen har omtrent like mye sukker som 20 sukkerbiter. Drikk helst vann når du er tørst.", { slag: "nett", tittel: "Råd om drikke", hvem: "helsesykepleier (oppdiktet)" })),
  senter: () => to(F.kilde("Det nye kjøpesenteret gir 200 jobber og nytt liv til byen!", { slag: "avis", tittel: "Byen trenger dette", hvem: "leserbrev fra utbyggeren (oppdiktet)" }), F.kilde("Senteret kan gi 200 jobber. Samtidig frykter 14 av 30 butikker i sentrum at de må stenge, viser avisens rundspørring.", { slag: "avis", tittel: "Delte meninger om kjøpesenter", hvem: "journalist (oppdiktet)" })),
  skjerm: () => to(F.kilde("Skjermforbud på skolen er det dummeste jeg har hørt. Voksne skjønner ingenting!", { slag: "post", hvem: "elev, 14 år (oppdiktet)" }), F.kilde("Vi spurte 120 elever. 58 sa at de jobbet bedre uten mobil, 40 merket ingen forskjell, og 22 jobbet dårligere.", { slag: "nett", tittel: "Slik gikk prøveperioden", hvem: "skolen (oppdiktet)" })),
  tog7: () => to(F.kilde("Rundt 300 mennesker gikk i tog for å beholde sykehuset. Politiet sier at alt gikk rolig for seg.", { slag: "avis", tittel: "Gikk i tog for sykehuset", naar: "Avis A (oppdiktet)" }), F.kilde("Sinte bråkmakere stengte gata i to timer. Bilister satt fast og var rasende.", { slag: "avis", tittel: "Kaos i sentrum", naar: "Avis B (oppdiktet)" })),
  innhold: () => F.kilde("ANNONSØRINNHOLD: Fem grunner til at du bør prøve en elsykkel i sommer. Klikk og få 10 prosent rabatt!", { slag: "avis", tittel: "Sommerens beste tips", hvem: "i samarbeid med en sykkelbutikk (oppdiktet)" })
});
lag({
  id: "sf7-kilder", navn: "Kilder som vil påvirke deg", ikon: "🔍", om: "Hvorfor kilder forteller ulike ting, og hvordan du ser hva de vil.",
  forklar: () => [
    { t: "To kilder om **samme sak** kan gi helt ulike bilder. Det betyr ikke at den ene må lyve. De kan ha valgt ulike opplysninger, snakket med ulike folk eller ha forskjellige mål.", f: FIG.tog7() },
    { t: "Spør alltid: **Hva vil den som har laget dette?** *Informere* (nyhet), få deg til å *mene* noe (leserbrev) eller få deg til å *kjøpe* noe (reklame). Mange tekster blander dem.", f: F.tabell([["Fakta", "Mening", "Reklame"], ["kan sjekkes", "kan diskuteres", "skal selge"], ["«Bussen koster 20 kroner»", "«Bussen bør være gratis»", "«Kjøp månedskort nå!»"], ["nyhet", "leserbrev, kommentar", "annonse, sponset innlegg"]]) },
    { t: "Se etter **ladde ord**. «Demonstranter» er nøytralt. «Bråkmakere» får deg til å mislike dem, og «modige helter» får deg til å heie. Det er de samme menneskene.", f: F.tabell([["Nøytralt", "Ladd"], ["demonstranter", "bråkmakere"], ["prisen økte", "prissjokk"], ["mange var uenige", "folk raste"]]) },
    { t: "Se også etter det som **mangler**. Reklamen sier at brusen gir energi, men ikke at det er sukkeret som gjør det. En kilde kan være sann og likevel gi et skjevt bilde.", f: FIG.brus() },
    { t: "**Slik gjør du:** Hvem har laget det? Hva vil de? Hvordan vet de det? Hva sier andre? Vanlig feil: å tro at en kilde er god fordi du er enig med den. Vær ekstra nøye når noe passer perfekt med det du mener fra før." }
  ],
  B: `kilde # noe eller noen vi får opplysninger fra
fakta # noe som kan sjekkes
mening # det noen synes
reklame # noe som skal få deg til å kjøpe
avsender # den som står bak en tekst
ladde ord # ord som skal gi deg en bestemt følelse
leserbrev # tekst der en leser sier meningen sin i avisen
sponset innhold # reklame som ser ut som vanlige innlegg
nøytral # uten å ta parti for noen
redaktør # den som har ansvaret for det avisen trykker
vinkling # hvilken side av saken man velger å vise`,
  Q: `1 # Hva er en **avsender**? # Den som står bak en tekst # Den som leser en tekst|Den som selger papir|Den som retter skrivefeil # Å vite hvem som står bak, er det første man bør sjekke. # Hvem sender et brev?
1 # Hvilken setning er **fakta**? # Kampen endte 2–1 # Kampen var kjedelig|Vi burde ha vunnet|Dommeren var urettferdig # Resultatet kan sjekkes. De andre er det noen synes. # Hvilken av dem kan du slå opp?
1 # Hvilken setning er en **mening**? # Alle burde gå til skolen # Skolen starter klokka halv ni|Det er 24 elever i klassen|Skolen ble bygd i 1998 # Ordet «burde» viser at noen synes noe. # Se etter ord som burde, fin og dum.
1 # Hva vil en **reklame** helst? # At du skal kjøpe noe # At du skal lære historie|At du skal spare pengene|At du skal si meningen din # Reklame kan være morsom og fin, men målet er å selge. # Hvem betaler for den?
1 # Hvem har laget teksten «9 av 10 unge velger Frisk»? # De som selger brusen # En lege på sykehuset|En journalist i en avis|En lærer på skolen # Den som selger noe, viser fram det som er bra og sier lite om resten. # Se hvem som står under teksten. # brus
1 # Hva heter en tekst der en vanlig leser sier hva hun mener i avisen? # Leserbrev # Nyhetssak|Værmelding|Annonse # Alle kan sende inn leserbrev, også barn. # Det er sendt inn av en leser.
2 # Hvilke ord i avisen er **ladde**? # «Sinte bråkmakere» # «Rundt 300 mennesker»|«I to timer»|«Politiet sier» # Ladde ord skal få deg til å føle noe bestemt. # Hvilke ord får deg til å mislike noen? # tog7
2 # Hva er de to avisene **enige** om? # At en gruppe mennesker gikk i gata # At alle oppførte seg fint og rolig|At bilistene var rasende|At det var 300 mennesker der # Begge forteller om det samme toget. Men bare den ene nevner sykehuset og antallet, og bare den andre skriver om bilistene. # Finn noe som står i begge. # tog7
2 # Denne saken står i en nettavis. Hva er det egentlig? # Reklame som ligner på en artikkel # En nyhet om sykler og trafikk|Et leserbrev fra en syklist|En undersøkelse om helse # Ordet «annonsørinnhold» viser at noen har betalt for den. Slikt må merkes. # Se på det første ordet. # innhold
2 # Hvilken kilde er best hvis du vil vite hvor mye sukker det er i brusen? # Helsesykepleieren, som gir et tall # Reklamen, for den har et fint slagord|Begge er like gode, for de handler om brus|Ingen av dem, for begge skriver på norsk # Reklamen sier «energi», men nevner ikke sukkeret. # Hvem har en grunn til å la være å nevne sukkeret? # brus
2 # Hva betyr det at noe er **nøytralt** skrevet? # At teksten ikke tar parti # At teksten er kjedelig|At teksten er veldig kort|At teksten har mange bilder # Nyheter skal helst være nøytrale. Leserbrev trenger ikke å være det. # Heier teksten på noen?
2 # Hvem har ansvaret for det som står i en avis? # Redaktøren # Leserne|Kongen|Trykkeriet # Avisene følger regler for god presse, for eksempel at den som blir kritisert, skal få svare. # Det er sjefen for innholdet.
3 # Hvorfor skriver utbyggeren bare om jobbene? # Han vil at senteret skal bli bygd # Han vet ikke at det finnes butikker i sentrum|Han har ikke plass til flere ord i avisen|Han synes egentlig at senteret er en dårlig idé # Det han skriver, kan være sant. Men han utelater det som taler mot. # Hva tjener han på? # senter
3 # Hva har journalisten med som mangler i leserbrevet? # Hva butikkene i sentrum er redde for # Hvor mange jobber senteret kan gi|At senteret skal ligge i samme by|At noen ønsker seg et kjøpesenter # Journalisten viser to sider av saken. # Sammenlign de to tekstene linje for linje. # senter
3 # Hvilken kilde sier mest om hvordan mobilfri skole virket for **flere** elever? # Skolens, for den har spurt 120 elever # Innlegget, for en elev har skrevet det|Innlegget, for det har sterkest ord|De sier like mye, for temaet er det samme # Innlegget viser hva én elev mener. Undersøkelsen gir svar fra mange. # Hvor mange står bak hver kilde? # skjerm
3 # Hva er riktig å lese ut av skolens tall? # 58 av 120 jobbet bedre uten mobil # Alle elevene jobbet bedre uten mobil|De fleste jobbet dårligere uten mobil|Ingen merket noen forskjell # 58 av 120 er nesten halvparten. 40 merket ingen forskjell, og 22 jobbet dårligere. # Se på hvert tall for seg. # skjerm
3 # «9 av 10 unge velger Frisk.» Hva bør du spørre om? # Hvem de har spurt, og hva de kunne velge mellom # Om det står i en ramme med fine farger|Hvor lenge brusen har stått i kjøleskapet|Om ni er et partall eller et oddetall # Kanskje spurte de ti stykker som alt holdt brusen i hånda. Et tall uten forklaring sier lite. # Hvordan har de funnet tallet? # brus
3 # Hvorfor er et bilde også en **vinkling**? # Fotografen velger hva som er med # Bilder viser alltid absolutt alt|Bilder er bare til pynt i avisen|Bilder kan aldri endres etterpå # Et bilde tatt tett på ti personer kan få det til å se fullt ut, selv om plassen er nesten tom. # Hva er rett utenfor kanten av bildet?
4 # Hvordan skal du bruke de to avisene om toget når du skriver en oppgave? # Bruke begge og si hvordan de er ulike # Velge den som har de sterkeste ordene|Velge den som jeg er mest enig med|La være å bruke noen av dem # Du kan skrive: «Avis A la vekt på sykehuset, mens Avis B la vekt på trafikken.» Slik viser du at du er kritisk. # Hva lærer leseren mest av? # tog7
4 # Hvilken overskrift er **mest nøytral** på saken om toget? # «300 gikk i tog for sykehuset» # «Helter kjemper for livene våre»|«Bråkmakere lager trafikkaos»|«Skandale: Politikerne svikter igjen» # Den sier hva som skjedde, uten å si hva du skal føle. # Hvilken har ingen ladde ord? # tog7
4 # En influenser skriver: «Annonse: Elsker denne kremen!». Hva må du huske på? # At hun har fått betalt for å si det # At kremen må være bra siden hun elsker den|At hun har testet alle kremer i verden|At ordet annonse bare er en slags pynt # Hun kan mene det, men hun har en grunn til å skryte. Reklame må merkes. # Hva forteller det første ordet?
4 # Et firma som selger sukkertøy, betaler for en undersøkelse. Den sier at sukkertøy ikke skader tennene. Hva er mest fornuftig? # Lete etter undersøkelser som andre har betalt for # Tro på den, for det er en undersøkelse med tall|Kaste den, for alle undersøkelser er bare juks|Spise mer sukkertøy for å finne det ut selv # Den som betaler, kan ha påvirket hva som ble undersøkt. Det beste er å se om uavhengige forskere får samme svar. # Hvem tjener på svaret?
4 # Hvorfor er setningen «Mange mener at skolemat er bra» svak som bevis? # Vi får ikke vite hvem eller hvor mange # Den handler om mat, som ikke er viktig|Den er skrevet uten utropstegn|Det er forbudt å skrive «mange» i avisen # Spør: Hvem er «mange»? Ti på et møte eller ti tusen i en undersøkelse? # Hva mangler for at vi kan sjekke den?
5 # Du skal presentere en nyhetssak for klassen. Hvilken åpning er best? # «Kommunen vil stenge badet. Jeg har lest tre kilder.» # «Dette er den dummeste saken i hele Norge, og det vet alle.»|«Jeg fant noe på nettet, men husker ikke helt hvor.»|«Badet er supert! Kjøp årskort der før det stenger.» # Den forteller hva saken gjelder, og hvor du har det fra. Meningen din kan komme til slutt, tydelig skilt fra fakta. # Hvilken åpning er saklig og viser til kilder?
5 # To kilder oppgir ulikt antall på en konsert: arrangøren sier 5000, politiet sier 3200. Hva bør du skrive? # Begge tallene, og hvem som sier hva # 5000, for arrangøren kjenner konserten best|4100, for det er midt mellom de to|Ingen tall, for da kan man ikke ta feil # Arrangøren kan ha lyst til at tallet skal være høyt. Politiet kan ha talt feil. Leseren bør få vite at kildene er uenige. # Hvordan kan leseren få bedømme det selv?
5 # Et parti sier: «Arbeidsløsheten har gått ned med oss!» Et annet sier: «Flere er blitt fattige!» Kan begge ha rett? # Ja, de har valgt ulike tall om samme land # Nei, for den ene må alltid lyve i politikken|Nei, for tall kan bare vise én eneste ting|Ja, for i politikk trenger ingen å ha rett # Begge kan være sanne, men viser hver sin side. Spør: Hva har de latt være å si? # Handler de to setningene om nøyaktig det samme?
5 # Du er sterkt imot en ny vei. Du finner en kilde som sier akkurat det du mener. Hva er klokest? # Sjekke den like nøye som en du er uenig i # Bruke den med en gang, for den er sikkert riktig|Gjemme den, for den kan være for god til å brukes|Endre litt på tallene, så de blir enda sterkere # Vi tror lettere på det som passer med det vi mener fra før. Det gjelder alle mennesker. # Når er det lettest å la seg lure?
5 # En gammel lærebok fra 1950 skriver nedsettende om samer. Hva kan vi bruke den til i dag? # Å vise hvilke holdninger som var vanlige da # Å lære hvordan samer lever i vår tid|Ingenting, for gamle bøker må kastes|Å bevise at det som står i den, er sant # En dårlig kilde om samer kan være en god kilde om dem som skrev den. Det kommer an på hva du spør om. # Hvem forteller boka egentlig mest om?`,
  T: [{ sp: "Er dette fakta, mening eller reklame?", kurver: ["Fakta", "Mening", "Reklame"], hva: ["fakta", "en mening", "reklame"], hint: "Kan det sjekkes? Synes noen noe? Eller vil noen selge?", ting: `0 # Svømmehallen ble åpnet i 1987
0 # Billetten koster 45 kroner
0 # Kommunen har 12 000 innbyggere
0 # Det regnet 18 dager i september
0 # Biblioteket er stengt på søndager
0 # Laget har tapt fire kamper på rad
1 # Svømmehallen bør være gratis for barn
1 # Det er for lite å gjøre for unge her
1 # Biblioteket er byens fineste bygg
1 # Vi har den dårligste treneren i serien
1 # Lekser er bortkastet tid
1 # Det er på tide med en ny ordfører
2 # Ta med familien og få to billetter for prisen av én!
2 # Bare i dag: halv pris på alle ski
2 # Bli kunde nå, så får du en gave
2 # Den nye skoen som får deg til å fly!
2 # Bestill før midnatt og slipp å betale frakt
2 # Alle snakker om denne sjokoladen. Har du smakt den?` }, { fra: 2, sp: "Er uttrykket nøytralt eller ladd?", kurver: ["Nøytralt", "Ladd"], hva: ["nøytrale uttrykk", "ladde uttrykk"], hint: "Skal ordene få deg til å føle noe bestemt?", ting: `0 # prisen økte med fire prosent
0 # mange møtte opp
0 # partiene er uenige
0 # mannen ble dømt for tyveri
0 # laget tapte kampen
0 # kommunen legger ned to busslinjer
1 # prissjokk rammer familiene
1 # et hav av rasende mennesker
1 # politikere i full krangel
1 # skurken får endelig svi
1 # laget ble knust og ydmyket
1 # kommunen svikter de svakeste` }],
  S: `1 # Reklame skal få deg til å kjøpe noe. # Reklame skal alltid vise begge sider av en sak.
1 # Fakta kan sjekkes. # Fakta er det samme som en mening.
2 # To kilder kan være sanne og likevel ulike. # Når to kilder er ulike, må den ene lyve.
2 # Sponsede innlegg skal være merket. # Influensere trenger ikke å fortelle at de har fått betalt.
3 # Ladde ord kan påvirke hva du føler om en sak. # Hvilke ord man velger, har ingenting å si.
3 # Det som mangler i en tekst, kan være like viktig som det som står der. # En tekst forteller alltid alt som er viktig.
4 # Et bilde kan gi feil inntrykk selv om det er ekte. # Et ekte bilde kan aldri gi feil inntrykk.
4 # Den som har betalt for en undersøkelse, kan ha noe å tjene på svaret. # Det spiller aldri noen rolle hvem som betaler for en undersøkelse.
5 # Du bør være like kritisk til kilder du er enig i. # Du trenger bare å sjekke kilder du er uenig i.
5 # Når kilder er uenige, kan du skrive hvem som sier hva. # Når kilder er uenige, må du finne på noe midt imellom.`,
  K: `2 # Du finner en overraskende sak på nettet. Sett i en god rekkefølge. # Se hvem som har laget den|Finne ut hva de vil|Sjekke hva andre kilder sier|Bestemme om du vil bruke den # Begynn med avsenderen.
4 # Du skal presentere en nyhetssak. Sett i en god rekkefølge. # Fortelle kort hva saken gjelder|Vise hva de ulike kildene sier|Forklare hvorfor kildene er ulike|Si til slutt hva du selv mener # Fakta først og mening til slutt. # Da kan de som hører på, gjøre seg opp sin egen mening.`,
  L: `1 # «Bussen går klokka åtte» er [fakta|en mening], og «bussen går altfor sjelden» er [en mening|fakta]. # Fakta kan sjekkes.
2 # Et leserbrev vil få deg til å [mene|kjøpe] noe, og en annonse vil få deg til å [kjøpe|mene] noe. # Spør alltid hva avsenderen vil.
3 # Ordet «bråkmakere» er [ladd|nøytralt], mens «demonstranter» er [nøytralt|ladd]. # Begge kan være brukt om de samme menneskene.
4 # Når et firma betaler for en undersøkelse, bør du lete etter [uavhengige|penere] kilder som har undersøkt det [samme|motsatte]. # Får de samme svar, kan du stole mer på det.
5 # Vi tror lettest på kilder vi er [enige|uenige] i. Derfor må vi [sjekke|dele] også dem før vi [bruker|glemmer] dem. # Dette gjelder alle mennesker.`
});

/* ============================== UNDERSØKE OG PRESENTERE ============================== */
Object.assign(FIG, {
  skolevei: () => F.soyler([["Går", 11, "gronn"], ["Sykler", 6, "bla"], ["Buss", 5, "oransje"], ["Bil", 2, "rod"]], {}),
  steg7: () => F.flyt(["Lag et spørsmål", "Velg metode", "Samle svar", "Finn mønster", "Trekk en konklusjon", "Vis det fram"]),
  lurt: () => F.soyler([["Klasse A", 51, "bla"], ["Klasse B", 54, "rod"]], {}),
  leksetid: () => F.utvikling([[2010, 60], [2014, 52], [2018, 45], [2022, 38]], { enhet: "Minutter lekser om dagen (oppdiktede tall)" })
});
// Oppdiktede undersøkelser: hvilken konklusjon passer med tallene?
const UNDERS = [["Hva gjør du oftest etter skolen?", ["Idrett", "Gaming", "Lesing", "Venner"]], ["Hvordan kommer du til skolen?", ["Går", "Sykler", "Buss", "Bil"]], ["Hva spiser du til frokost?", ["Brød", "Yoghurt", "Grøt", "Ingenting"]], ["Hvor leser du mest?", ["Bok", "Mobil", "Avis", "Lesebrett"]], ["Hvilken ferie liker du best?", ["Sommer", "Jul", "Vinter", "Høst"]], ["Hvor hører du nyheter?", ["TV", "Mobil", "Radio", "Familie"]]];
const dataO = (n, r) => {
  const [sp, kat] = r.av(UNDERS), sum = r.av([20, 22, 24, 25, 28, 30]); let v; for (let i = 0; i < 300; i++) { const a = r.hel(2, sum - 8), b = r.hel(2, sum - 6), c = r.hel(1, sum - 4), d = sum - a - b - c; v = [a, b, c, d]; if (d > 0 && new Set(v).size === 4 && Math.max(...v) < sum * .8) break; v = 0; } if (!v) v = [9, 6, 3, 2];
  const S = v.reduce((a, b) => a + b, 0), o = kat.map((k, i) => [k, v[i]]).sort((a, b) => b[1] - a[1]), fig = F.soyler(kat.map((k, i) => [k, v[i], ["bla", "oransje", "gronn", "lilla"][i]]), {}), intro = `En klasse spurte: «${sp}» Diagrammet viser svarene.`;
  const k = r.av(n < 3 ? ["flest", "antall", "forskjell"] : ["konkl", "konkl", "halv", "forskjell"]), halv = o[0][1] * 2 > S;
  if (k === "antall") return { type: "tall", sp: `${intro} Hvor mange svarte i alt?`, fig, svar: S, hint: "Legg sammen alle søylene.", losning: `${v.join(" + ")} = **${S}**` };
  if (k === "forskjell") { const [i, j] = n < 3 ? [0, 3] : r.av([[0, 1], [0, 2], [1, 3], [1, 2]]); return { type: "tall", sp: `${intro} Hvor mange flere svarte «${o[i][0]}» enn «${o[j][0]}»?`, fig, svar: o[i][1] - o[j][1], hint: "Les av de to søylene, og finn forskjellen.", losning: `${o[i][0]}: ${o[i][1]}. ${o[j][0]}: ${o[j][1]}.\n${o[i][1]} − ${o[j][1]} = **${o[i][1] - o[j][1]}**` }; }
  if (k === "flest") return { type: "valg", sp: `${intro} Hvilket svar var vanligst?`, fig, valg: kat, svar: o[0][0], hint: "Se etter den høyeste søylen.", losning: `«${o[0][0]}» har den høyeste søylen, med ${o[0][1]} svar.` };
  if (k === "halv") return { type: "valg", sp: `${intro} Svarte mer enn halvparten «${o[0][0]}»?`, fig, svar: halv ? `Ja, ${o[0][1]} av ${S} er mer enn halvparten` : `Nei, ${o[0][1]} av ${S} er ikke mer enn halvparten`, feil: [halv ? "Nei, for det er fire ulike svar" : "Ja, for det er den høyeste søylen", halv ? `Nei, for ${S - o[0][1]} svarte noe annet` : `Ja, for bare ${o[3][1]} svarte «${o[3][0]}»`, "Det kan man ikke finne ut av tallene"], hint: "Legg sammen alle svarene først. Hva er halvparten?", losning: `I alt svarte ${S}. Halvparten er ${String(S / 2).replace(".", ",")}. ${o[0][1]} er ${halv ? "mer" : "ikke mer"} enn det.` };
  return { type: "valg", sp: `${intro} Hvilken konklusjon kan klassen trekke?`, fig, svar: r.av([`I denne klassen svarte flest «${o[0][0]}»`, `I denne klassen svarte færrest «${o[3][0]}»`]), feil: r.trekk([`I hele Norge svarer flest «${o[0][0]}»`, `«${o[0][0]}» er bedre enn «${o[3][0]}»`, `Alle i klassen svarte «${o[0][0]}»`, `Ingen i klassen svarte «${o[3][0]}»`, `Flere kommer til å svare «${o[3][0]}» neste år`], 3), hint: "En konklusjon kan ikke si mer enn det tallene viser. Hvem er spurt?", losning: `Klassen har bare spurt seg selv: ${o.map(x => `${x[0]} ${x[1]}`).join(", ")}. Tallene sier ikke noe om hele Norge, om hva som er best, eller om neste år.` };
};
const FRI7 = [
  ["Du skal undersøke hvordan elevene på skolen din bruker fritiden. Skriv et **forskningsspørsmål**, hvem du vil spørre, og hvilken metode du velger. Forklar hvorfor.", ["Har du et spørsmål som kan undersøkes?", "Står det hvem du vil spørre, og hvor mange?", "Har du valgt en metode, for eksempel spørreskjema eller intervju?", "Har du forklart hvorfor metoden passer?"], "Jeg vil finne ut om elevene i 5. trinn er mer ute enn elevene i 7. trinn. Jeg vil spørre alle i begge trinnene, og det er omtrent 80 elever. Jeg lager et spørreskjema uten navn, fordi da kan jeg få svar fra mange på kort tid, og ingen trenger å være redd for å svare ærlig."],
  ["Se for deg at du har spurt 25 elever: 15 vil ha lengre friminutt, 6 vil ha det som nå, og 4 vet ikke. Skriv en kort **konklusjon** til rektor, og et forslag.", ["Har du brukt tallene?", "Sier du bare det tallene viser?", "Har du et forslag som er mulig å gjøre?", "Er språket saklig og høflig?"], "Vi har spurt 25 elever om friminuttene. 15 av dem ønsker lengre friminutt, mens 6 er fornøyde slik det er. Det betyr at mer enn halvparten av dem vi spurte, vil ha en endring. Vi foreslår å prøve ett langt friminutt i fire uker og så spørre på nytt, gjerne i flere klasser."],
  ["Velg **én utfordring i verden**, for eksempel matsvinn, plast i havet eller at noen barn ikke får gå på skole. Forklar kort hva problemet er, hvem det går ut over, og foreslå to ting som kan gjøres.", ["Har du forklart hva problemet er?", "Står det hvem det går ut over?", "Har du to forslag?", "Er minst ett av forslagene noe land eller politikere kan gjøre?"], "Mye plast havner i havet. Fugler og fisker kan sette seg fast i den eller spise den, og fiskere får ødelagte garn. Vi kan alle bruke ting flere ganger og kaste søppel riktig. I tillegg kan landene lage en avtale om mindre plast og hjelpe hverandre med å bygge ut søppelhenting."],
  ["Finn på en **nyhetssak** fra en oppdiktet kommune som vil stenge biblioteket. Skriv først to setninger som bare er fakta, og så to setninger der du sier hva du mener og hvorfor.", ["Er de to første setningene fakta som kan sjekkes?", "Er de to siste setningene en mening?", "Har du en begrunnelse for meningen?", "Er det lett å se hva som er fakta og hva som er mening?"], "Kommunen foreslår å stenge biblioteket fra 1. august. Det koster tre millioner kroner i året å holde det åpent. Jeg mener at dette er en dårlig idé, fordi biblioteket er et sted der alle kan være gratis. Mange elever gjør lekser der når det er trangt hjemme."],
  ["Du skal intervjue en eldre person om hvordan det var å være barn før. Skriv **fire gode spørsmål**, og forklar hva du håper å finne ut.", ["Har du fire spørsmål?", "Begynner de fleste med hva, hvordan eller hvorfor?", "Handler spørsmålene om å være barn?", "Har du skrevet hva du vil finne ut?"], "Jeg vil finne ut hva barn gjorde før de hadde mobil. Hvordan så en vanlig ettermiddag ut da du var tolv? Hva slags arbeid måtte du hjelpe til med hjemme? Hvordan avtalte dere å møtes? Hva savner du mest fra den tiden, og hva er bedre nå?"],
  ["Noen sier: «Vi trenger ikke å lære om gamle kriger.» Skriv et kort **svar** der du sier om du er enig eller uenig. Bruk minst ett eksempel fra historien.", ["Har du sagt tydelig hva du mener?", "Har du minst én grunn?", "Har du med et eksempel fra historien?", "Er du saklig og ikke stygg mot den andre?"], "Jeg er uenig, fordi vi kan lære hva som gjør at kriger starter. I 1930-årene ga nazistene jødene skylden for det som var galt, og mange lot det skje. Når vi vet det, kan vi lettere kjenne igjen hat og si fra tidligere. Derfor mener jeg at vi fortsatt bør lære om krigen."]
];
lag({
  id: "sf7-presenter", navn: "Undersøk og vis det fram", ikon: "📊", om: "Lag et godt spørsmål, velg metode, les tallene og fortell hva du fant.", lang: true, uprovd: true,
  forklar: () => [
    { t: "En **samfunnsfaglig undersøkelse** svarer på et spørsmål om mennesker og samfunn. Den har faste steg, så andre kan se hvordan du kom fram til svaret.", f: FIG.steg7() },
    { t: "**Spørsmålet** må være mulig å undersøke. «Er skolen bra?» er for stort. «Hvor mange i 7. trinn spiser frokost på skoledager?» er bedre. Det er tydelig og kan telles.", f: F.tabell([["For stort", "Mulig å undersøke"], ["Er folk snille?", "Hvor ofte får elevene hjelp av andre i friminuttet?"], ["Er mobil dumt?", "Hvor lenge er 7. trinn på mobilen på en hverdag?"]]) },
    { t: "**Metoden** må passe til spørsmålet. Vil du vite *hvor mange*, bruker du et spørreskjema eller teller. Vil du vite *hvorfor* og *hvordan*, passer et intervju. Vil du vite hva folk faktisk gjør, kan du observere.", f: F.tabell([["Jeg vil vite …", "Metode"], ["hvor mange", "spørreskjema, telling"], ["hvorfor", "intervju"], ["hva folk gjør", "observasjon"], ["hvordan det var før", "gamle kilder"]]) },
    { t: "**Konklusjonen** kan ikke si mer enn tallene. Her har vi spurt 24 elever i én klasse. Da kan vi si noe om den klassen, men ikke om alle barn i Norge.", f: FIG.skolevei() },
    { t: "**Når du presenterer:** Si hva du ville finne ut, hvordan du gjorde det, hva du fant, og hva du er usikker på. Bruk bilder og diagrammer, men få ord. Vanlig feil: å lese opp alt som står på skjermen. Se på dem du snakker til, og fortell med egne ord." }
  ],
  B: `problemstilling # spørsmålet undersøkelsen skal svare på
metode # måten du finner svaret på
intervju # å stille spørsmål til én person om gangen
spørreskjema # samme spørsmål til mange
observasjon # å se på og notere hva folk gjør
utvalg # dem du har spurt eller undersøkt
konklusjon # svaret på spørsmålet ditt til slutt
feilkilde # noe som kan ha gjort resultatet galt
hypotese # det du tror du kommer til å finne
anonym # uten at noen vet hvem som har svart
diagram # tall vist som en figur`,
  Q: `1 # Hvilket spørsmål er lettest å undersøke? # Hvor mange i klassen har husdyr? # Er verden et fint sted?|Hva er meningen med livet?|Hvorfor finnes alt? # Du kan telle og få et klart svar. # Hvilket spørsmål kan du svare på i løpet av en time?
1 # Hva er et **spørreskjema**? # Mange får de samme spørsmålene # Én person forteller fritt om livet|Et kart over skolen og området|En liste over ting du ønsker deg # Når alle får like spørsmål, kan svarene telles og sammenlignes. # Du kan sende det til hele trinnet.
1 # Hvordan kommer flest elever seg til skolen i dette diagrammet? # De går # De sykler|De tar buss|De blir kjørt # Den høyeste søylen er «Går», med 11 elever. # Se etter den høyeste søylen. # skolevei
1 # Hva betyr det at svarene er **anonyme**? # Ingen vet hvem som har svart hva # Alle må skrive navn og klasse|Svarene blir lest opp høyt|Bare én person har svart # Da tør flere å svare ærlig. # Ordet betyr uten navn.
1 # Hva viser du fram til slutt i en undersøkelse? # Hva du fant ut # Hvor mye du gruet deg|Hvilken blyant du brukte|Hva du skal gjøre i ferien # Resultatet er det folk vil vite, men fortell også hvordan du fant det ut. # Hva er folk mest nysgjerrige på?
1 # Hva kommer **først** i en undersøkelse? # Å lage et spørsmål # Å lage diagrammet|Å trekke en konklusjon|Å vise det fram # Uten spørsmål vet du ikke hva du skal lete etter. # Se på det første steget. # steg7
2 # Du vil vite **hvorfor** noen slutter på fotball. Hvilken metode passer best? # Intervju # Telle baller i boden|Måle banen med målebånd|Se på et kart over byen # Et intervju gir plass til forklaringer og nye spørsmål. # Hvilken metode lar folk forklare?
2 # Du vil vite **hvor mange** som sykler til skolen. Hva er enklest og sikrest? # Telle sykler og syklister på flere dager # Spørre én god venn hva hun tror|Lese en roman om sykling|Gjette ut fra hvor mange du kjenner # Telling gir tall. Flere dager er bedre enn én, for været kan spille inn. # Hvordan får du et tall du kan stole på?
2 # Hva er en **hypotese**? # Det du tror du kommer til å finne # Det du er helt sikker på er sant|En feil du har gjort i arbeidet|En liste over alle du har spurt # Hypotesen kan være feil, og det er helt greit. Da har du lært noe. # Den lages før du samler svar.
2 # Hvilket spørsmål i et skjema er **nøytralt**? # Hva synes du om skolematen? # Hvorfor er skolematen så dårlig?|Synes ikke du også at maten er super?|Hvor ekkel er maten i kantina? # De andre legger svaret i munnen på folk. Det kalles ledende spørsmål. # I hvilket spørsmål er alle svar like velkomne?
2 # Hva viser linjediagrammet? # Leksetiden har gått ned # Leksetiden har gått opp|Leksetiden er helt lik|Leksetiden gikk opp og ned igjen # Fra 60 minutter i 2010 til 38 minutter i 2022, i disse oppdiktede tallene. # Følg linja fra venstre til høyre. # leksetid
2 # Hvilket diagram passer best til å vise **utvikling over tid**? # Linjediagram # Sektordiagram|En enkel liste|Et kart # En linje viser om noe går opp eller ned fra år til år. # Hvilket kan vise år bortover og verdier oppover?
3 # Du spør bare vennene på fotballaget om hva unge liker å gjøre. Hva er problemet? # Utvalget er skjevt, for alle liker fotball # Du får altfor mange svar til å telle|Vennene dine har ikke lov til å svare|Fotball er ikke en del av samfunnet # Svarene sier noe om laget, men ikke om unge flest. Spør helst folk med ulike interesser. # Hvem er **ikke** spurt?
3 # Det var 24 elever som svarte. Hva kan klassen si? # De fleste i klassen kommer uten bil # De fleste barn i Norge går til skolen|Det er farlig å kjøre bil til skolen|Ingen i klassen bor langt unna skolen # 22 av 24 kommer uten bil. De andre konklusjonene sier mer enn tallene viser. # Hvilken setning handler bare om dem som er spurt? # skolevei
3 # Hva er en **feilkilde**? # Noe som kan gi galt resultat # En nettside som er sperret|En kilde som er på engelsk|Et diagram uten farger # For eksempel at mange var syke den dagen du spurte, eller at spørsmålet var uklart. # Hva kan ha gått galt på veien?
3 # Hvorfor bør du fortelle hvordan du gjorde undersøkelsen? # Så andre kan vurdere om de stoler på den # Så presentasjonen varer lenge nok|Så ingen får tid til å stille spørsmål|Så læreren slipper å høre på resultatet # Forskere gjør det samme. Da kan andre prøve på nytt og se om de får samme svar. # Hva trenger de som hører på, å vite?
3 # Skjemaet spør: «Er du mye på mobil?» Hvorfor er det uklart? # «Mye» betyr ulike ting for folk # Mobil er et vanskelig ord|Alle vil svare det samme på det|Spørsmålet er for langt å lese # Bedre: «Hvor mange timer brukte du mobilen i går?» med svar å velge mellom. # Hva er mye for deg, og hva er mye for bestemor?
3 # Du skal intervjue en som har flyktet fra krig. Hva er viktigst? # At personen selv bestemmer hva hun vil fortelle # At du får med de mest skumle detaljene|At du filmer uten at hun merker det|At du er ferdig på under fem minutter # Vis respekt, si hva intervjuet skal brukes til, og godta at noe er vanskelig å snakke om. # Hvordan ville du selv ønsket å bli intervjuet?
4 # En elev sier: «Klasse B er **mye** bedre enn klasse A på testen!» Hva er riktig når du ser på tallene? # Forskjellen er liten, 54 mot 51 poeng # Forskjellen er stor, for den ene søylen er rød|Klasse A er best, for den kommer først i alfabetet|Tallene viser at A har øvd dobbelt så mye som B # Tre poeng kan være tilfeldig. Se på tallene, og ikke bare på hva noen sier om dem. # Hvor mange poeng skiller dem? # lurt
4 # To klasser gjør samme undersøkelse og får ulike svar. Hva er den beste forklaringen å undersøke først? # Om de spurte på samme måte og hvem de spurte # Om den ene klassen er flinkere enn den andre|Om diagrammene har like mange farger i seg|Om elevene i den ene klassen er høyere # Små forskjeller i spørsmål, tidspunkt og utvalg kan gi store forskjeller i svar. # Hva kan ha vært ulikt da de samlet svar?
4 # Isolde fant at de som spiser frokost, gjør det bedre på prøver. Hva kan hun **ikke** si sikkert? # At frokosten er grunnen # At hun har sammenlignet to ting|At det finnes en sammenheng her|At hun har brukt prøveresultater # Kanskje de som spiser frokost, også sover mer. Når to ting skjer sammen, er ikke den ene alltid årsaken. # Kan noe annet forklare begge deler?
4 # Hva gjør en presentasjon lett å følge? # Én hovedting på hvert bilde, og egne ord # All teksten på ett bilde med liten skrift|Så mange lydeffekter og filmer som mulig|Å lese raskt rett fra skjermen hele tiden # Folk kan ikke lese mye og høre på deg samtidig. # Hvordan liker du selv at andre presenterer?
4 # En undersøkelse gir motsatt svar av det du trodde. Hva gjør du? # Forteller det som det er # Endrer noen svar, så det passer|Sletter alt og sier ingenting|Spør bare dem som er enige med deg # Et uventet svar er ofte det mest spennende. Å endre tall er juks. # Hva skal en ærlig forsker gjøre?
5 # Kommunen vil vite om unge trives. Hvilken plan gir det beste svaret? # Spørreskjema til alle skolene og noen intervjuer # Et intervju med ordføreren om hennes egen barndom|Et spørreskjema til én klasse på den beste skolen|En telling av hvor mange som smiler i sentrum # Skjemaet gir oversikt over mange, og intervjuene forklarer hvorfor. Å bruke to metoder gjør svaret sikrere. # Hvilken plan når mange og gir forklaringer?
5 # Hvilken konklusjon er mest ærlig? # «Tallene tyder på at flere går, men vi spurte få.» # «Vi har bevist at alle barn elsker å gå til skolen.»|«Undersøkelsen vår viser at biler snart er borte.»|«Vi fant ingenting, så vi tror det er som vi ville.» # Den sier hva de fant, og hvor sikre de er. # Hvilken innrømmer at noe er usikkert?
5 # Avisen skriver: «Hver tredje elev mobbes!» I artikkelen står det at tre av ni spurte sa ja. Hva er problemet? # Ni elever er for få til å si noe om alle # Tre av ni er ikke det samme som en tredel|Avisen har ikke lov til å skrive om skolen|Mobbing kan ikke undersøkes med spørsmål # Tre av ni er en tredel, men én elev mer eller mindre ville endret alt. Mobbing er alvorlig og må undersøkes skikkelig. # Hvor mange er spurt?
5 # Du vil undersøke om et nytt skolebibliotek gjør at elevene leser mer. Hva er best? # Spørre de samme elevene før og etter åpningen # Spørre bibliotekaren om hun er fornøyd|Spørre bare dem som låner bøker hver dag|Spørre når biblioteket har vært stengt i et år # Da kan du sammenligne og se om noe har endret seg. # Hva må du vite for å kunne se en endring?
5 # Hvorfor er det en god idé å la noen fra gruppen du skriver om, lese teksten før du presenterer den? # De kan oppdage feil og fordommer du ikke så # Da slipper du å bruke andre kilder i arbeidet|Da er det de som må stå for presentasjonen|Da blir teksten lengre uten at du må jobbe # Det er god skikk, særlig når du skriver om minoriteter eller vanskelige opplevelser. # Hvem kan mest om hvordan de har det?`,
  T: [{ sp: "Hvilken metode passer best?", kurver: ["Spørreskjema", "Intervju", "Observasjon", "Gamle kilder"], hva: ["best å undersøke med spørreskjema", "best å undersøke med intervju", "best å undersøke med observasjon", "best å undersøke med gamle kilder"], hint: "Mange svar: skjema. Forklaringer: intervju. Hva folk gjør: observasjon. Fortid: gamle kilder.", ting: `0 # Hvilken fritidsaktivitet er vanligst på hele mellomtrinnet?
0 # Hvor mange på skolen har søsken?
0 # Hvor mange timer sover elevene i 7. trinn?
0 # Hvor mange av 200 elever ønsker skolemat?
1 # Hvordan opplevde naboen å flytte fra Syria til Norge?
1 # Hvorfor valgte læreren å bli lærer?
1 # Hvordan føles det å være ny på skolen?
1 # Hva tenkte bestefar da han så det første TV-programmet?
2 # Hvor mange stopper for rødt lys ved skolen?
2 # Hvilke lekeapparater blir mest brukt i storefri?
2 # Hvor mye mat ligger igjen på bordene i kantina?
2 # Holder folk døra for hverandre på biblioteket?
3 # Hva kostet et brød i 1910?
3 # Hvor mange bodde på gården i 1875?
3 # Hva skrev avisene da jernbanen kom?
3 # Hvordan så byen ut før brannen i 1904?` }, { fra: 2, sp: "Er spørsmålet godt eller dårlig til et spørreskjema?", kurver: ["Godt", "Dårlig"], hva: ["et godt spørsmål til et spørreskjema", "et dårlig spørsmål til et spørreskjema"], hint: "Et godt spørsmål er tydelig, nøytralt og spør om én ting.", ting: `0 # Hvor mange dager i uka spiser du frokost?
0 # Hvilken av disse aktivitetene liker du best?
0 # Hvor lenge brukte du mobilen i går?
0 # Hvordan kom du til skolen i dag?
0 # Hvor ofte leser du bøker hjemme?
1 # Er du ikke enig i at lekser er teit? # Det er ledende
1 # Liker du fotball og ski? # Det spør om to ting på én gang
1 # Er du mye ute? # «Mye» er uklart
1 # Hvorfor er kantina så dårlig? # Det tar for gitt at den er dårlig
1 # Hva synes du om alt? # Det er altfor stort` }],
  S: `1 # En undersøkelse starter med et spørsmål. # En undersøkelse starter med svaret.
1 # Et diagram gjør tall lettere å se. # Et diagram gjør at man slipper å samle svar.
2 # Intervju passer når du vil ha forklaringer. # Intervju passer når du vil ha svar fra tusen personer på en time.
2 # En hypotese kan vise seg å være feil. # En hypotese er alltid riktig.
3 # Hvem du spør, påvirker svaret du får. # Det spiller ingen rolle hvem du spør.
3 # Et ledende spørsmål kan gi skjeve svar. # Et ledende spørsmål gir de ærligste svarene.
4 # Når to ting skjer samtidig, trenger ikke den ene å være årsaken til den andre. # Når to ting skjer samtidig, er alltid den ene årsaken til den andre.
4 # Man bør si fra om det man er usikker på. # Man bør skjule det man er usikker på.
5 # Jo flere ulike folk du spør, jo sikrere blir konklusjonen. # Tre svar er nok til å si noe om hele landet.
5 # Andre bør kunne se hvordan du kom fram til svaret. # Metoden bør holdes hemmelig for dem som hører på.`,
  K: `1 # Sett arbeidet i rekkefølge. # Lage et spørsmål|Spørre folk|Telle svarene|Fortelle hva du fant # Hva må du ha før du kan spørre noen?
2 # Klassen undersøker skoleveien. Sett i rekkefølge. # Velge spørsmålet|Lage et skjema|Samle inn svarene|Lage et søylediagram|Skrive konklusjonen # Diagrammet kan ikke lages før svarene er samlet. # Slik arbeider også forskere.
3 # En god presentasjon. Sett i rekkefølge. # Fortelle hva du ville finne ut|Forklare hvordan du gjorde det|Vise resultatene|Si hva du er usikker på|Svare på spørsmål # Begynn med problemstillingen. # Da kan alle følge med fra starten.`,
  E: [[1, 5, 3, dataO], [4, 5, 1.6, (n, r) => { const [sp, sjekk, eks] = r.av(FRI7); return { type: "fri", sp, min: 30, sjekk, eksempel: eks }; }]]
});
}
