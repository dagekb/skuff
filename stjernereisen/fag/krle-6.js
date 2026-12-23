/* Stjernereisen: KRLE, 6. trinn, del 1: reformasjonen, samisk religion, minoritetene, hinduismen, sikhismen og humanismen. Formatet står i OPPSKRIFT.md, og planen i plan/krle-6.js. */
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

/* ============================== REFORMASJONEN ============================== */
const REFSTED = [["Wittenberg", 51.87, 12.65, "Her arbeidet Martin Luther, og her begynte reformasjonen i 1517.", "12345"], ["Roma", 41.9, 12.5, "Her bor paven, som leder den katolske kirken.", "12345"], ["København", 55.68, 12.57, "Her satt kong Christian 3., som bestemte at Norge skulle bli luthersk.", "12345"], ["Trondheim", 63.43, 10.4, "Byen het Nidaros. Den siste erkebiskopen flyktet herfra i 1537.", "12345"]];
Object.assign(FIG, {
  avlat: () => F.kilde("Kjøp avlat her! Når mynten klinger i kista, slipper sjelen fri fra straffen.", { slag: "plakat", tittel: "Slik kunne selgerne lokke", naar: "rundt 1517", tenkt: true }),
  forogetter: () => F.tabell([["", "Før 1537", "Etter 1537"], ["Øverste leder", "paven i Roma", "kongen"], ["Språket i kirken", "latin", "dansk"], ["Presten", "kunne ikke gifte seg", "kunne gifte seg"], ["Helgener", "man ba dem om hjelp", "man skulle bare be til Gud"], ["Klostre", "mange", "stengt"]]),
  olavbrev: () => F.kilde("Kongen vil ta makten fra kirken og sølvet fra altrene. Folket i bygdene spør: Hvorfor skal vi ikke lenger be til den hellige Olav?", { slag: "Tenkt brev", hvem: "en prest i Trøndelag", naar: "1537", tenkt: true }),
  frihet: () => F.tidslinje([[1537, "Luthersk ved lov"], [1741, "Forbud mot egne møter"], [1842, "Egne møter blir lov"], [1964, "Religionsfrihet i Grunnloven"], [2017, "Kirken skilt fra staten"]], { skjul: [] }),
  hauge: () => F.kilde("Hvorfor skulle bare prester få fortelle om Gud? Jeg gikk fra bygd til bygd og talte på kjøkken og i låver. For det ble jeg satt i fengsel.", { slag: "Tenkt gjenfortelling", hvem: "slik Hans Nielsen Hauge kunne ha sagt det", tenkt: true }),
  kyrkjesolv: () => F.kilde("Fra Nidaros: ett sølvskrin, tretti kalker, kors og kapper med gulltråd. Sendt med skip til København.", { slag: "Liste", naar: "etter 1537", tenkt: true })
});
sjette({
  id: "kr6-reformasjon", navn: "Reformasjonen i Norge", ikon: "🔨", om: "Fra en munk i Tyskland til en ny kirke i Norge: hva skjedde i 1517 og 1537?",
  forklar: () => [
    { t: "Rundt år 1500 var nesten alle i Vest-Europa **katolikker**. Paven i Roma ledet kirken, og gudstjenesten, *messen*, var på latin. I kirken var det mange altere, helgenbilder og lys. Trykk deg rundt i et katolsk kirkerom. Mange kirker i Norge så omtrent slik ut.", f: F.bilde("katolsk", { utforsk: true }) },
    { t: "Kirken solgte **avlat**: et papir som skulle gi mindre straff etter døden. Munken **Martin Luther** i Wittenberg syntes det var galt. I 1517 skrev han 95 punkter, *teser*, mot dette. Han mente at Gud tilgir den som tror, og at tilgivelse ikke kan kjøpes.", f: FIG.avlat() },
    { t: "Luther mente at **alle skulle kunne lese Bibelen selv**. Derfor oversatte han den til tysk. Det var bare 70 år siden trykkpressen kom, så tankene spredte seg fort. Paven kastet ham ut av kirken, men mange fyrster støttet ham. Kirken ble delt. Det kaller vi **reformasjonen**.", f: F.kart("europa", { utsnitt: [40, -4, 66, 24], punkt: REFSTED.map((x, i) => [x[0], x[1], x[2], i === 1 ? "rod" : "bla", "h"]) }) },
    { t: "I Norge kom reformasjonen **ovenfra**. Vi hadde felles konge med Danmark, og kong Christian 3. bestemte i **1537** at Norge skulle være luthersk. Den siste erkebiskopen, *Olav Engelbrektsson*, måtte flykte fra Nidaros. Få nordmenn hadde bedt om noe nytt, og mange fortsatte lenge med de gamle skikkene i det stille.", f: FIG.forogetter() },
    { t: "Hva forandret seg? Kongen overtok jorda og sølvet til kirken. Klostrene ble stengt. Prestene snakket *dansk*, så folk forsto mer. Barna måtte lære **katekismen**, en liten bok med spørsmål og svar om troen. Fra 1736 måtte alle konfirmeres, og da måtte alle lære å *lese*. I 1739 fikk vi skolelov.", f: F.bilde("kirke", { navn: ["prekestol", "alter", "dopefont"] }) },
    { t: "Lenge var det *ikke* lov å ha en annen tro. Lekpredikanten **Hans Nielsen Hauge** satt mange år i fengsel fordi han holdt egne møter. Litt etter litt ble loven endret: Andre kristne kirker ble lov i 1845, og jøder fikk komme inn i landet i 1851. Slik fikk vi **religionsfrihet**.", f: FIG.frihet() },
    { t: "**Husk:** *1517* er Luther i Tyskland, og *1537* er Norge. **Vanlig feil:** å tro at Luther ville lage en ny kirke. Først ville han *forbedre* den kirken han var i. Ordet reformasjon betyr nettopp å forme på nytt. Den katolske kirken kom tilbake til Norge i 1843, og i dag lever kirkene side om side.", f: F.bilde("kirkeute", { navn: ["taarn", "kors", "skip"] }) }
  ],
  DEL: [{ g: "123", b: "katolsk", k: "krusifiks alter tabernakel skriftestol maria vievann" }],
  H: [[1517, "Luther skriver tesene", "Martin Luther skriver 95 teser mot avlatshandelen"], [1537, "Norge blir luthersk", "Kongen bestemmer at Norge skal være luthersk, og erkebiskopen flykter"], [1736, "Konfirmasjon for alle", "Konfirmasjonen blir påbudt, og alle barn må lære å lese"], [1814, "Grunnloven", "Norge får sin egen grunnlov. Den sier at landet skal være luthersk"], [1845, "Andre kirker blir lov", "Loven tillater andre kristne kirker enn den lutherske"], [1851, "Jøder får komme inn", "Forbudet mot jøder blir fjernet fra Grunnloven"], [1964, "Religionsfrihet i Grunnloven", "Retten til fri religionsutøvelse blir skrevet inn i Grunnloven"], [2017, "Kirken blir skilt fra staten", "Den norske kirke blir ikke lenger styrt av staten"]],
  B: `reformasjonen # da kirken i Vest-Europa ble delt på 1500-tallet
avlat # papir som skulle gi mindre straff etter døden
tese # en påstand man vil diskutere
paven # lederen for den katolske kirken
messe # katolsk gudstjeneste
luthersk # det som følger tankene til Martin Luther
protestant # kristen fra en kirke som brøt med paven
katekisme # liten bok med spørsmål og svar om troen
erkebiskop # den øverste biskopen i et land
lekpredikant # en som taler om Gud uten å være prest
statskirke # kirke som blir styrt av staten
religionsfrihet # retten til å velge tro eller la være
å konfiskere # å ta noe fra noen med makt og lov`,
  Q: `1 # Hvem skrev 95 teser i 1517? # Martin Luther # Olav Engelbrektsson ~ Han var den siste erkebiskopen i Nidaros.|Kong Christian 3. ~ Han var kongen som gjorde Norge luthersk.|Hans Nielsen Hauge ~ Hauge levde nesten tre hundre år senere. # Luther var munk og lærer i Wittenberg. # Han har gitt navn til den lutherske kirken.
1 # Når ble Norge luthersk? # 1537 # 1030 ~ Da falt Olav Haraldsson på Stiklestad.|1517 ~ Da skrev Luther tesene i Tyskland.|1814 ~ Da fikk Norge sin egen grunnlov. # Det var tjue år etter tesene til Luther. # Det var etter at Luther skrev tesene.
1 # Hva var **avlat**? # Et papir som skulle gi mindre straff # En skatt på alt korn som ble dyrket|En bønn som ble lest på tysk|En fest for den hellige Olav # Folk trodde at de kunne slippe straff etter døden, også for slekt som var død. # Hva lover selgeren? # avlat
1 # Hva het den siste erkebiskopen i Nidaros? # Olav Engelbrektsson # Martin Luther|Snorre Sturlason ~ Snorre var en islandsk forfatter på 1200-tallet.|Thomas von Westen ~ Han var misjonær blant samene på 1700-tallet. # Han seilte bort fra Norge i april 1537. # Han hadde samme fornavn som helgenen i Nidaros.
1 # Hva het språket som ble brukt i messen før reformasjonen? # Latin # Dansk ~ Dansk ble brukt etter 1537.|Tysk|Norrønt # De fleste i kirken forsto ikke latin. # Språket ble brukt i Romerriket.
2 # Hva mente Luther at man **ikke** kunne kjøpe? # Tilgivelse fra Gud # Bøker på eget språk|Mat på markedet|Jord til kirken # Han mente at Gud tilgir den som tror. Det kalles nåde. # Hva sto det på plakaten til selgerne?
2 # Hvorfor oversatte Luther Bibelen til tysk? # Alle skulle kunne lese den selv # Han kunne ikke lese latin|Paven hadde bedt ham om det|Den gamle Bibelen var brent opp # Før måtte folk stole på det presten sa. Nå kunne de undersøke selv. # Hvem kunne latin, og hvem kunne tysk?
2 # Hvem bestemte at Norge skulle bli luthersk? # Kongen i København # Bøndene på et stort ting ~ Folk flest hadde ikke bedt om det.|Paven i Roma ~ Paven var imot reformasjonen.|Munkene i klostrene ~ Klostrene ble tvert imot stengt. # Norge og Danmark hadde felles konge, Christian 3. # Reformasjonen kom «ovenfra».
2 # Hva skjedde med **klostrene** i Norge etter 1537? # De ble stengt # De ble flere|De ble gjort om til moskeer|De ble flyttet til Roma # Munker og nonner måtte finne et annet liv, og kongen overtok jorda. # Se på den nederste raden. # forogetter
2 # Hva kunne prestene gjøre etter reformasjonen som de ikke kunne før? # Gifte seg # Lese og skrive|Synge i kirken|Døpe barn # Luther giftet seg selv, med Katharina von Bora, som hadde vært nonne. # Luther gjorde det selv.
2 # Hva var **katekismen**? # En liten bok om troen # Et stort kloster i Bergen|En dans i kirken|En lov om fiske # Luther skrev den for at barn og voksne skulle lære det viktigste i troen. # Barna måtte pugge den før konfirmasjonen.
3 # Hvilken **oppfinnelse** hjalp tankene til Luther å spre seg? # Trykkpressen # Telegrafen|Dampmaskinen|Kompasset # Den kom til Europa rundt 1450. Før måtte bøker skrives av for hånd. # Hvordan får man laget tusen like ark?
3 # Hvorfor var det en fordel for **kongen** at Norge ble luthersk? # Han fikk makt og eiendom fra kirken # Han slapp å betale lønn til soldatene|Han fikk bli pave etter noen år|Han kunne flytte til Nidaros # Kirken hadde eid mye av jorda i Norge. Nå ble den kongens. # Hvem overtok jorda og sølvet?
3 # Listen viser hva som ble sendt til København. Hva forteller den **sikrest**? # At kongen tok verdisaker fra kirken # At alle nordmenn var glade for det|At Nidaros ikke hadde noe igjen å eie|At skipet forliste på veien # En liste kan vise hva som ble tatt, men ikke hva folk mente om det. # Hva står det faktisk i listen? # kyrkjesolv
3 # Hvorfor holdt mange nordmenn lenge på de katolske skikkene? # Ingen hadde spurt dem om de ville ha noe nytt # De hadde ikke hørt at jorda var rund|De ville gjerne bli munker alle sammen|Loven sa at man måtte gjøre begge deler # Folk hadde bedt til Olav i fem hundre år. Slikt forsvinner ikke med en ny lov. # Hvordan kom reformasjonen til Norge?
3 # Hvilken sammenheng er det mellom **konfirmasjonen** i 1736 og **skolen** i 1739? # Barna måtte kunne lese for å bli konfirmert # Barna fikk fri fra skolen for å bli konfirmert|Skolen skulle lære barna å bli prester|Skolen ble bygd av kirkesølvet fra Nidaros # Nesten alle i Norge lærte å lese i løpet av 1700-tallet, og det fikk stor betydning. # Hva måtte barna kunne for å lære katekismen?
3 # Hvorfor ble Hans Nielsen Hauge fengslet? # Han holdt egne møter uten å være prest # Han solgte avlat på kirketrappa|Han ville at paven skulle styre Norge|Han hadde stjålet kirkesølvet i Nidaros # Loven fra 1741 forbød slike møter. Den ble opphevet i 1842, etter at Hauge var død. # Hvem var det som fikk lov til å tale om Gud? # hauge
4 # Hva er forskjellen på hvordan reformasjonen begynte i **Tyskland** og i **Norge**? # I Tyskland nedenfra, i Norge ovenfra # I Tyskland med våpen, i Norge med avstemning|I Tyskland på latin, i Norge på samisk|I Tyskland i 1537, i Norge i 1517 # Hos Luther begynte det med en munk og ideene hans. I Norge kom det som en ordre fra kongen. # Hvem tok det første skrittet i hvert land?
4 # Presten i brevet er bekymret. Hvilken **annen** kilde ville vært nyttig for å få et mer helt bilde? # Et brev fra en som var glad for endringen # En roman om middelalderen fra i fjor|Et kart over dagens veier i Trøndelag|En avis fra 1814 om Grunnloven # Når noe er omstridt, trenger vi flere stemmer fra samme tid. # Hvilken stemme mangler? # olavbrev
4 # I 1814 ble det bestemt at Norge skulle være luthersk, og at jøder ikke fikk komme inn. Hvorfor er det **overraskende**? # Grunnloven ga ellers folk flere friheter # Det hadde aldri bodd lutheranere i Norge|Ingen visste hva ordet jøde betydde|Kongen hadde alt innført religionsfrihet # Den nye loven var moderne på mange måter, men ikke når det gjaldt religion. Forbudet mot jøder varte i 37 år. # Hva var Grunnloven ellers kjent for?
4 # Hva er likt i kampen til Luther og kampen til Hauge? # Begge sa imot dem som hadde makt i kirken # Begge var munker i det samme klosteret|Begge ble dømt til døden og henrettet|Begge ville at latin skulle brukes mer # Begge mente at vanlige folk kunne lese og forstå selv. # Hvem ble irritert på dem?
4 # Hvorfor finner vi få middelalderbilder av helgener i norske kirker i dag? # Mange ble fjernet etter reformasjonen # Ingen kunne male i middelalderen|De er gjemt i kjelleren hos paven|Helgener ble oppfunnet på 1900-tallet # Luthersk tro sa at man ikke skulle be til helgener. Noen bilder ble tatt ned, andre ble bare glemt og ødelagt. # Hva skjedde med synet på helgener?
5 # Hva er det **beste** argumentet for at reformasjonen førte til at flere lærte å lese? # Alle skulle lære katekismen og Bibelen selv # Papir ble billigere enn mat og klær|Det ble færre prester i hver bygd|Kongen likte å lese på dansk selv # Når troen handlet om ordet, måtte folk kunne lese det. Skoleloven kom riktignok to hundre år senere. # Hva mente Luther at alle burde kunne?
5 # Noen kaller 1537 «året da Norge mistet mye», andre «året da Norge fikk en ny tro». Hva viser det? # At man kan legge vekt på ulike sider ved det samme # At en av dem må ha lest feil årstall|At historie bare er noe folk finner på selv|At ingen vet hva som skjedde i 1537 # Kloster, sølv og egen erkebiskop gikk tapt. Samtidig ble troen forklart på et språk folk forsto bedre. # Kan begge ha rett om hver sin del?
5 # Hvorfor var ikke Norge **religionsfritt** da andre kristne kirker ble tillatt i 1845? # Loven gjaldt bare kristne # Loven gjaldt bare barn|Loven gjaldt bare i Oslo|Loven ble aldri skrevet ned # Jøder slapp inn i 1851, ikke-kristne fikk danne egne trossamfunn i 1891, og hele retten kom i Grunnloven i 1964. # Hvem var fortsatt utestengt?
5 # Hvilken påstand om reformasjonen er en **vurdering**, og ikke et faktum? # Reformasjonen gjorde kirken bedre # Luther skrev tesene i 1517|Klostrene i Norge ble stengt|Olav Engelbrektsson forlot Norge # Om noe ble bedre, er avhengig av hva man synes er viktig. En katolikk og en lutheraner kan svare ulikt. # Hvilken setning kan to kloke mennesker være uenige om?
5 # I 2017 ble Den norske kirke skilt fra staten. Hvilken følge er den **viktigste** for religionsfriheten? # Staten skal behandle tros- og livssynssamfunn likt # Alle måtte melde seg ut av kirken og finne en ny|Kongen fikk ikke lenger lov til å gå i kirken|Kirkene ble gjort om til kommunale bygninger # Den norske kirke er fremdeles størst og er nevnt i Grunnloven, men den er ikke lenger en del av staten. # Hva betyr det at én kirke ikke lenger er statens?`,
  T: [{ sp: "Var dette vanlig i Norge før eller etter reformasjonen i 1537?", kurver: ["Før 1537", "Etter 1537"], hva: ["var vanlig før 1537", "ble vanlig etter 1537"], hint: "Før var kirken katolsk og ledet av paven. Etter var den luthersk og ledet av kongen.", ting: `0 # messe på latin
0 # munker og nonner i mange klostre
0 # paven som øverste leder
0 # å be til helgener om hjelp
0 # egen erkebiskop i Nidaros
0 # prester som ikke får gifte seg
0 # å kjøpe avlat # # 2
1 # gudstjeneste på dansk
1 # kongen som øverste leder for kirken
1 # prester med kone og barn
1 # katekismen som pensum for barn
1 # bøter for å møtes uten prest # Det var loven fra 1741 # 2
1 # konfirmasjon for alle # # 2
1 # lange prekener og nye salmer på dansk # # 2` }, { fra: 2, vekt: 3, sp: "Handler dette om Luther, Olav Engelbrektsson eller Hauge?", kurver: ["Luther", "Engelbrektsson", "Hauge"], hva: ["handler om Luther", "handler om Olav Engelbrektsson", "handler om Hans Nielsen Hauge"], hint: "Tyskland på 1500-tallet, Nidaros i 1537 eller norske bygder rundt 1800?", ting: `0 # skrev 95 teser
0 # oversatte Bibelen til tysk
0 # giftet seg med en tidligere nonne
0 # var munk i Wittenberg
1 # var erkebiskop i Nidaros
1 # flyktet med skip i 1537
1 # ville bevare den katolske kirken i Norge
2 # gikk fra bygd til bygd og talte
2 # satt i fengsel for å ha holdt møter
2 # var bondesønn og lekpredikant
2 # startet bedrifter og hjalp folk i arbeid # # 2` }],
  S: `1 # Luther var munk før han ble kjent. # Luther var konge i Danmark.
1 # Norge ble luthersk i 1537. # Norge ble luthersk i 1030.
2 # Paven leder den katolske kirken. # Paven leder den lutherske kirken.
2 # Kongen overtok mye av jorda til kirken. # Kirken overtok jorda til kongen.
3 # Trykkpressen hjalp Luther å spre tankene sine. # Luther spredte tankene sine på radio.
3 # Mange nordmenn holdt lenge på de gamle skikkene. # Alle nordmenn var glade for reformasjonen fra første dag.
4 # Fra 1741 til 1842 var det forbudt å holde egne religiøse møter uten presten. # Det har alltid vært lov å holde religiøse møter i Norge.
4 # Den katolske kirken kom tilbake til Norge i 1843. # Det har aldri vært katolikker i Norge etter 1537.
5 # Religionsfrihet kom i mange små steg. # Religionsfrihet kom i Norge på én dag i 1537.
5 # Luther ville først forbedre kirken. # Luther ville først avskaffe Bibelen.`,
  K: `12 # Hvordan ble Norge luthersk? Sett i rekkefølge. # Luther skriver teser mot avlat|Kirken i Europa blir delt|Kongen i Danmark blir lutheraner|Norge blir luthersk ved lov|Klostrene blir stengt # Det begynte i Tyskland. # Fra tesene i 1517 til 1537 gikk det tjue år.
345 # Hvordan vokste religionsfriheten fram? Sett i rekkefølge. # Bare luthersk tro er tillatt|Egne møter uten prest blir lov|Andre kristne kirker blir lov|Jøder får komme inn i landet|Retten kommer inn i Grunnloven # Tenk 1842, 1845, 1851 og 1964. # Hvert steg gjaldt en ny gruppe. Derfor tok det så lang tid.`,
  L: `1 # I 1517 skrev [Martin Luther|Olav Haraldsson] sine 95 [teser|sagaer]. Han var imot salg av [avlat|sølv].
2 # Før 1537 var messen på [latin|dansk]. Etterpå snakket presten [dansk|latin].
3 # Kong Christian 3. gjorde Norge [luthersk|katolsk]. Den siste [erkebiskopen|kongen] flyktet fra Nidaros.
4 # Hans Nielsen Hauge var [lekpredikant|erkebiskop]. Han ble fengslet fordi han holdt [møter|messer] uten lov.
5 # Reformasjonen kom [ovenfra|nedenfra] i Norge, fordi det var [kongen|bøndene] som bestemte den.`,
  E: [[1, 5, 1.3, (n, r) => stedO("europa", REFSTED, n, r, { utsnitt: [36, -8, 68, 28] })]],
  RA: `95 teser # Luther # Hauge|Snorre|Paulus
Tesene # 1517 # 1537|1030|1814
Norge luthersk # 1537 # 1517|1736|1349
Byen til Luther # Wittenberg # Roma|Nidaros|Moster
Papir mot straff # avlat # tese|messe|salme
Leder for katolikker # paven # kongen|imamen|Luther
Språket før 1537 # latin # dansk|tysk|norrønt
Bok med spørsmål # katekisme # saga|sura|liturgi
Taler, ikke prest # lekpredikant # biskop|munk|pave
Siste erkebiskop # Olav # Martin|Christian|Hans
Katolsk gudstjeneste # messe # møte|ting|blot
Konfirmasjon påbudt # 1736 # 1537|1851|1964
Oppfinnelsen # trykkpressen # telefonen|radioen|kompasset`
});

/* ============================== SAMISK RELIGION ============================== */
const SAMSTED = [["Nesseby", 70.15, 28.86, "I dette området ble tromma til Anders Poulsen tatt i 1691.", "2345"], ["Karasjok", 69.47, 25.51, "Her er museet som tar vare på tromma i dag, og her ligger Sametinget.", "12345"], ["Kautokeino", 69.01, 23.04, "Her skjedde opprøret i 1852, og her er den samiske høgskolen.", "345"], ["Trondheim", 63.43, 10.4, "Herfra styrte Thomas von Westen misjonen blant samene fra 1716.", "12345"], ["Tromsø", 69.65, 18.96, "Den største byen i Nord-Norge. Her er det et stort universitet med samisk forskning.", "123"]];
Object.assign(FIG, {
  guder: () => F.tabell([["Navn på nordsamisk", "Ansvar"], ["Beaivi", "sola, lys og liv"], ["Horagállis", "torden og regn"], ["Bieggolmmái", "vinden"], ["Máttaráhkká", "stammoren"], ["Sáráhkká", "hjelper ved fødsler"], ["Juksáhkká", "beskytter gutter"], ["Uksáhkká", "vokter døra og de små barna"]]),
  tromma: () => F.kilde("Tromma ble tatt fra den gamle samen Anders Poulsen i 1691. Han forklarte tegnene for retten i Vadsø. Lenge lå den i Danmark. I 2022 fikk museet i Karasjok eie den.", { slag: "Fra en museumstekst, skrevet for Stjernereisen" }),
  misjon: () => F.kilde("Vi har samlet trommene deres og brent dem, for de er avgudsdyrkelse.", { slag: "Tenkt rapport", hvem: "slik en misjonær kunne skrive", naar: "1720-årene", tenkt: true }),
  nils: () => F.kilde("Da misjonæren kom, bar bestefar tromma opp i ura. Han sa at det som er i tromma, kan ingen brenne.", { slag: "Tenkt fortelling", hvem: "slik et barnebarn kunne ha fortalt", tenkt: true }),
  idagsam: () => F.kilde("Jeg er konfirmert i kirken. Farmor lærte meg å hilse på fjellet før vi slår opp lavvoen. For meg krangler ikke de to tingene.", { slag: "intervju", hvem: "Máret, 15 år", tenkt: true }),
  kirkesam: () => F.kilde("Kirken var med på å gjøre urett mot det samiske folket. Det må vi ta ansvar for.", { slag: "Fritt gjenfortalt", hvem: "Kirkemøtet i Den norske kirke", naar: "1997" }),
  samtid: () => F.tidslinje([[1716, "Misjonen begynner"], [1852, "Opprør i Kautokeino"], [1895, "Bibelen på nordsamisk"], [1997, "Kirken tar ansvar"]])
});
sjette({
  id: "kr6-samisk", navn: "Samisk religion og kirken", ikon: "🥁", om: "Sola, tromma og de hellige stedene. Hva skjedde da misjonærene kom, og hva lever i dag?",
  forklar: () => [
    { t: "Samene er et **urfolk** som har bodd i Sápmi siden lenge før landegrensene fantes. De hadde sin egen religion. Naturen var full av krefter som man skulle vise respekt for, og verden hadde flere lag: himmelen, jorda og de dødes rike. Religionen var ikke lik overalt, for Sápmi er stort.", f: F.kart("norden", { punkt: [["Karasjok", 69.47, 25.51], ["Kautokeino", 69.01, 23.04, "bla", "v"], ["Nesseby", 70.15, 28.86, "gronn", "h"], ["Trondheim", 63.43, 10.4, "oransje"]] }) },
    { t: "Det fantes mange guder og gudinner. **Beaivi** er sola. **Máttaráhkká** er stammoren, og de tre døtrene hennes bodde i gammen og passet på mor og barn. Fordi samene har flere språk, finnes navnene i ulike former. Her er de på nordsamisk.", f: FIG.guder() },
    { t: "En **noaide** var ekspert på det hellige. Han slo på tromma, sang og gikk i *transe*, en tilstand mellom søvn og våkenhet. Slik kunne han søke råd og hjelpe syke. **Tromma** var også som et kart: En ring flyttet seg over tegnene når man slo. Trykk på delene.", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "Hellige steder kalles **sieidi** på nordsamisk. Det kan være en stein eller et fjell som skiller seg ut. Folk ga gaver der og ba om god jakt og god helse. Mange slike steder er vernet i dag, og man skal ikke flytte på noe.", f: F.bilde("sieidi", { utforsk: true }) },
    { t: "Fra **1716** ledet *Thomas von Westen* en stor misjon blant samene. Noen misjonærer lærte seg samisk, og det bygdes skoler. Men trommer ble tatt og brent, og folk ble straffet for sin egen tro. I dag kjenner vi bare til omtrent sytti trommer fra den gang.", f: FIG.tromma() },
    { t: "Senere ble mange samer kristne på sin egen måte. Presten **Lars Levi Læstadius** snakket samisk, og *læstadianismen* ble sterk i nord. Samtidig var kirken og skolen med på *fornorskingen*, der samisk språk skulle bort. I 1997 sa Kirkemøtet at kirken hadde gjort urett mot samene.", f: FIG.samtid() },
    { t: "**I dag** er de fleste religiøse samer kristne, mange er ikke religiøse, og flere er blitt opptatt av den gamle troen igjen. Bibelen finnes på nordsamisk, og noen steder høres *joik* i kirken. **Vanlig feil:** å si at samisk religion bare er noe fra gamle dager, eller å kalle tegnene på tromma for runer. Det er bilder, ikke bokstaver.", f: FIG.idagsam() }
  ],
  DEL: [{ g: "1234", b: "runebomme", k: "skinn sol rein hammer viser ramme", hint: "Se på hva som er laget av tre, horn og skinn." }, { g: "1235", b: "sieidi", k: "stein offer vann", former: ["besk", "trykk"], t: { stein: "En stein som skiller seg ut, og som regnes som hellig.", offer: "Det folk la igjen da de ba om god jakt og helse.", vann: "Mange hellige steder ligger ved dette." } }],
  H: [[1692, "Rettssak om en tromme", "Anders Poulsen blir stilt for retten i Vadsø fordi han eier en tromme"], [1716, "Misjonen blant samene begynner", "Thomas von Westen begynner misjonen blant samene"], [1852, "Opprøret i Kautokeino", "Læstadianere gjør opprør i Kautokeino mot presten og handelsmannen"], [1895, "Hele Bibelen på nordsamisk", "Hele Bibelen blir trykt på nordsamisk for første gang"], [1997, "Kirken tar ansvar", "Kirkemøtet sier at kirken var med på å gjøre urett mot samene"], [2022, "Tromma kommer hjem", "Museet i Karasjok blir eier av tromma til Anders Poulsen"]],
  B: `noaide # samisk ekspert på det hellige
Beaivi # sola
sieidi # hellig stein eller sted
Sápmi # området der samene bor, i fire land
Máttaráhkká # stammoren, mor til tre gudinner
Sáráhkká # gudinne som hjelper ved fødsler
joik # samisk sang som «er» den eller det den handler om
transe # tilstand mellom søvn og våkenhet
misjon # å arbeide for at andre skal få samme tro
fornorsking # å presse noen til å bli norske i språk og kultur
læstadianisme # kristen vekkelse etter presten Læstadius
urfolk # folk som bodde i et område før statene kom
hammer # redskap av horn til å slå på tromma`,
  Q: `1 # Hva heter sola i den samiske religionen? # Beaivi # Sieidi ~ En sieidi er et hellig sted.|Noaide ~ En noaide er en person.|Joik ~ Joik er en måte å synge på. # Sola gir lys, varme og gress til reinen. # Se på den øverste raden. # guder
1 # Hva gjorde en **noaide**? # Søkte råd og hjalp syke # Samlet inn skatt til kongen|Solgte trommer til museer|Styrte skolene i nord # Noaiden brukte tromme og sang for å komme i kontakt med åndene. # Noaiden var ekspert på det hellige.
1 # Hva kalles et hellig sted eller en hellig stein på nordsamisk? # Sieidi # Kirke|Lavvo ~ En lavvo er et telt.|Stupa ~ En stupa er en buddhistisk kuppel. # Folk la igjen gaver og ba om god jakt og helse. # Du trykket på en slik stein i forklaringen. #  b:sieidi?stein
1 # Hva er trommeskinnet laget av? # Reinskinn # Bjørkebark|Papir|Ull # Tegnene ble malt med rødfarge fra bark av or. # Hvilket dyr var viktig for mat og klær?
1 # Hva heter området der samene bor? # Sápmi # Nidaros|Jotunheimen|Punjab # Sápmi strekker seg over deler av Norge, Sverige, Finland og Russland. # Navnet ligner på ordet same.
2 # Hvorfor er «runebomme» et litt misvisende navn? # Tegnene er bilder og ikke runer # Den er laget av bein og ikke av tre|Den er brukt i Danmark og ikke i Norge|Den lager lyd og ikke lys # Runer er bokstaver fra Norden i vikingtiden. På tromma finner vi sol, rein, guder og mennesker. # Hva er runer egentlig? # b:runebomme
2 # Hvordan kunne tromma brukes nesten som et **kart**? # En ring flyttet seg over tegnene # Man brettet den ut på et bord|Den hadde navn på alle byene|Man la den på bakken mot nord # Når man slo med hammeren, hoppet ringen. Stedet den stoppet, ga råd. # Hva er viseren?
2 # Hva hadde Sáráhkká ansvar for? # Fødsler # Torden|Vind|Fiske # Hun var en av døtrene til Máttaráhkká. Mange fortsatte å ære henne lenge etter at de var døpt. # Hun hjalp mødre. # guder
2 # Hva skjedde med mange trommer på 1700-tallet? # De ble tatt og brent # De ble gjemt i kirker|De ble gitt i gave til paven|De ble solgt til turister # Misjonærene mente at de var avguderi. Derfor finnes det så få i dag. # Les hva misjonæren skriver. # misjon
2 # Hvem ledet misjonen blant samene fra 1716? # Thomas von Westen # Martin Luther ~ Luther levde to hundre år før.|Lars Levi Læstadius ~ Læstadius var prest på 1800-tallet.|Olav Haraldsson # Han reiste flere ganger til Finnmark, og han ville at misjonærene skulle lære samisk. # Han hadde kontor i Trondheim.
2 # Hva er **joik**? # En samisk måte å synge på # En samisk vinterjakke|En fest midt på sommeren|En hellig stein ved vannet # Noen sier at man ikke joiker *om* noen, men at man joiker personen. Joik ble lenge sett på som synd av mange kristne. # Du hører den.
3 # Barnebarnet sier: «Det som er i tromma, kan ingen brenne.» Hva mente bestefar? # Troen og kunnskapen lever i menneskene # Tromma var laget av stein|Han hadde laget en kopi av den|Bål virker ikke i kaldt vær # Man kan ta en ting fra noen, men ikke det de vet og husker. # Hva kan man ikke ta fra et menneske? # nils
3 # Hvorfor kan rapporten fra misjonæren og fortellingen fra barnebarnet ikke være like? # De ser det som skjedde fra hver sin side # En av dem er skrevet på feil språk|De handler om helt ulike århundrer|Begge er funnet på av misjonæren # For misjonæren var det en seier, for familien et tap. Vi trenger begge for å forstå. # Hvem forteller, og hvem mister noe? # misjon
3 # Det finnes mye flere tekster fra misjonærer enn fra samer på 1700-tallet. Hva må vi da **passe på**? # At bildet kan bli skjevt # At det blir for mye å lese|At tekstene er på dansk|At misjonærene ikke fantes # De som skrev, var imot religionen de beskrev. Derfor må vi også lytte til samiske fortellinger og se på gjenstander. # Hvem fikk skrive historien?
3 # Hvorfor ble læstadianismen sterk blant mange samer? # Presten brukte samisk og kjente livet deres # Den tillot alt som var forbudt i kirken|Den kom fra paven og var eldgammel|Den lovet alle en tromme # Læstadius hadde selv samisk familie. Han bygde bro mellom kristendommen og samisk hverdag, men var streng mot alkohol. # Hva betyr det å høre noe på sitt eget språk?
3 # Hva er riktig om samisk religion og kristendom på 1600- og 1700-tallet? # Mange brukte noe fra begge # Alle samer var munker|Ingen samer hadde hørt om kristendommen|Alle byttet tro på én dag # Mange var døpt og gikk i kirken, og æret samtidig Sáráhkká hjemme. # Må man velge bare én ting?
4 # Tromma til Anders Poulsen var i Danmark i nesten tre hundre år. Hvorfor var det viktig at den **kom hjem**? # Den er en del av historien til samene # Den ville råtne raskere i Danmark|Danmark trengte mer plass i kjelleren|Den kan brukes til å spå været # Å bestemme over sin egen kulturarv handler om respekt og rettferdighet. # Hvem har tromma betydning for? # tromma
4 # Hva er likt i det som skjedde med norrøn religion på 1000-tallet og samisk religion på 1700-tallet? # Den gamle troen ble forbudt av dem med makt # Begge ble byttet ut med buddhisme|Begge forsvant uten å etterlate noe spor|Begge ble avskaffet ved en folkeavstemning # Begge steder levde gamle skikker videre i det stille. Men samene ble i tillegg presset av et annet folk enn sitt eget. # Hvem bestemte, og hvem måtte adlyde?
4 # Máret sier at de to tingene «ikke krangler». Hvilke to ting? # Kristen tro og respekt for naturen # Å bo i by og å bo i lavvo|Å snakke samisk og å snakke norsk|Å være ung og å være gammel # Folk kan ha en tro som er satt sammen av flere tradisjoner. # Hva lærte hun av farmor, og hva gjorde hun i kirken? # idagsam
4 # Hvorfor sa Kirkemøtet noe om dette først i **1997**, og ikke i 1720? # Synet på urfolk og rettigheter var endret # Ingen hadde hørt om samer før 1997|Kirken hadde mistet papirene sine|Det var først da kirken fikk telefon # På 1700-tallet mente mange at de gjorde noe godt. Senere kjempet samer for rettighetene sine, og flere forsto uretten. # Hva mener vi i dag som få mente da? # kirkesam
5 # En museumsgjest sier: «Tromma er bare en gammel ting.» Hva kan man **svare**? # For mange er den fortsatt hellig eller viktig # Ja, og derfor bør den kastes med en gang|Nei, for den er laget i fjor av plast|Ja, for ingen samer lever i dag # En ting kan være gjenstand for én og hellig for en annen. Derfor bestemmer museer nå ofte sammen med samer hvordan slike ting vises. # Hvem kan ha et annet forhold til den enn gjesten?
5 # Hvilken **fordel** og **ulempe** hadde det at noen misjonærer lærte samisk? # Språket ble skrevet, men troen ble presset bort # Reinen ble tam, men fisken forsvant|Skolen ble billig, men maten ble dyr|Tromma ble mindre, men lyden ble høyere # Bøker på samisk var viktige for språket. Samtidig ble de brukt til å erstatte den samiske religionen. # Hva fikk samene, og hva mistet de?
5 # Hvilket spørsmål er **best** hvis du vil lære om samisk tro i dag? # Hva betyr de gamle stedene for deg nå? # Hvorfor er dere ikke som andre nordmenn?|Hvor mange trommer kan jeg få kjøpe?|Tror du ikke at det er litt rart? # Åpne spørsmål uten fordommer gir de beste svarene. Noen vil helst ikke fortelle, og det må man respektere. # Hvilket spørsmål er åpent og respektfullt?
5 # Hva er den **mest presise** setningen? # Noen samer i dag er opptatt av den gamle troen # Alle samer i dag har tromme hjemme|Samer er alltid nær naturen|Samene var hedninger før i tiden # «Noen» er mer presist enn «alle», og «hedning» er et ord utenfra som mange opplever som nedverdigende. # Pass på ord som «alle» og «alltid».`,
  T: [{ sp: "Hører dette til den gamle samiske religionen eller til misjonen og kirken?", kurver: ["Samisk religion", "Misjon og kirke"], hva: ["hører til den gamle samiske religionen", "hører til misjonen og kirken"], hint: "Tromme, naturkrefter og noaide, eller dåp, prest og Bibel?", ting: `0 # noaiden slår på tromma
0 # gaver ved en sieidi
0 # Beaivi, sola
0 # Sáráhkká hjelper ved fødsler
0 # en ring som flytter seg over tegnene
0 # bjørnen som et hellig dyr # Det fantes egne ritualer etter bjørnejakt # 2
0 # å gå i transe for å søke råd # # 2
1 # Thomas von Westen reiser nordover
1 # dåp og gudstjeneste
1 # trommer blir brent
1 # Bibelen på nordsamisk
1 # læstadianske møter # # 2
1 # skoler som lærer bort katekismen # # 2` }, { fra: 3, vekt: 3, sp: "Hvem ser saken på denne måten?", kurver: ["Misjonær rundt 1720", "Same som mistet tromma", "Museum i dag"], hva: ["kunne en misjonær sagt rundt 1720", "kunne en same som mistet tromma, sagt", "kunne et museum sagt i dag"], hint: "Tenk på hvem som har makt, hvem som taper, og hvem som ser tilbake.", ting: `0 # «Dette er avguderi og må bort.»
0 # «Jeg redder dem fra feil tro.»
0 # «Vi har døpt mange i år.»
1 # «De tok det som var hellig for oss.»
1 # «Hvem skal nå hjelpe når barnet er sykt?»
1 # «Vi fortsetter der de ikke ser oss.»
2 # «Vi vil vise den sammen med samer og på samisk.»
2 # «Vi undersøker hvem som eier den.»
2 # «Dette er en viktig kilde til historien.»` }],
  S: `1 # Tromma ble brukt av noaiden. # Tromma ble brukt av kongen når han reiste.
1 # Samene er et urfolk. # Samene kom til Norge i 1950.
2 # Tegnene på tromma er bilder. # Tegnene på tromma er bokstaver fra vikingtiden.
2 # Thomas von Westen ledet misjonen blant samene. # Thomas von Westen var noaide.
3 # Mange var døpt og holdt samtidig på gamle skikker. # Alle glemte de gamle skikkene med en gang.
3 # Læstadius var prest på 1800-tallet. # Læstadius var erkebiskop i Nidaros i 1537.
4 # De fleste gamle kildene er skrevet av misjonærer. # De fleste gamle kildene er skrevet av samer.
4 # Religionen var ikke helt lik i hele Sápmi. # Alle samer hadde nøyaktig de samme gudene og navnene.
5 # Samer i dag har ulike livssyn. # Alle samer i dag har samme tro.
5 # Bibelen kom på nordsamisk i 1895. # Bibelen har aldri vært oversatt til samisk.`,
  K: `234 # Hva skjedde med tromma til Anders Poulsen? Sett i rekkefølge. # Han bruker tromma i Finnmark|Tromma blir tatt fra ham|Han må forklare tegnene i retten|Tromma blir sendt til Danmark|Museet i Karasjok blir eier av den # Den siste hendelsen er fra 2022. # Anders Poulsen døde i 1692, før saken var avgjort.
5 # Sett hendelsene i rekkefølge fra eldst til nyest. # Misjonen blant samene begynner|Læstadius taler til samer og kvener|Hele Bibelen kommer på nordsamisk|Kirkemøtet sier at kirken gjorde urett # Tenk 1716, 1840-årene, 1895 og 1997.`,
  L: `1 # Den samiske eksperten på det hellige kalles [noaide|erkebiskop]. Sola heter [Beaivi|Sápmi].
2 # Tromma er laget av [reinskinn|papir], og tegnene er [bilder|runer].
3 # Misjonærene mente at tromma var [avguderi|kunst], og derfor ble mange trommer [brent|solgt].
45 # Vi har få skriftlige kilder fra [samene selv|misjonærene] fra 1700-tallet. Derfor må vi lese de andre kildene [kritisk|raskt].`,
  E: [[1, 5, 1.2, (n, r) => stedO("norge", SAMSTED, n, r)]],
  RA: `Sola # Beaivi # Sieidi|Noaide|Sápmi
Ekspert på det hellige # noaide # biskop|joik|misjonær
Hellig stein # sieidi # gamme|lavvo|noaide
Samisk sang # joik # salme|sieidi|psalter
Området til samene # Sápmi # Nidaros|Punjab|Jylland
Gudinne for fødsler # Sáráhkká # Beaivi|Frøya|Lakshmi
Slår på tromma med # hammer # peker|stokk|ring
Flytter seg på tromma # viseren # ramma|skinnet|sola
Ledet misjonen # von Westen # Luther|Hauge|Snorre
Misjonen begynner # 1716 # 1030|1517|1997
Prest, snakket samisk # Læstadius # Luther|Snorre|Engelbrektsson
Presset til å bli norsk # fornorsking # misjon|joik|reformasjon`
});

/* ============================== NASJONALE MINORITETER ============================== */
Object.assign(FIG, {
  fem5: () => F.tabell([["Minoritet", "Litt om tro og historie"], ["jøder", "egen religion, utestengt til 1851"], ["kvener / norskfinner", "kristne, mange læstadianere"], ["skogfinner", "kom på 1600-tallet, ble lutherske"], ["romanifolket / tatere", "reisende, egen misjon ville endre livet deres"], ["rom", "har bodd i Norge siden 1800-tallet, mange er kristne"]]),
  paragraf: () => F.kilde("Den evangelisk-lutherske religion forblir statens offentlige religion. Jøder er fremdeles utelukket fra adgang til riket.", { slag: "lov", tittel: "Grunnloven, paragraf 2", hvem: "gjengitt med nyere rettskriving og forkortet", naar: "1814" }),
  menn: () => F.kilde("Alle mennesker har rett til tanke-, samvittighets- og religionsfrihet. Det betyr også frihet til å skifte religion.", { slag: "Menneskerettighetene", hvem: "fra artikkel 18, fritt gjenfortalt", naar: "1948" }),
  misjonen: () => F.kilde("Barna skal bli i hjemmet til de er blitt vanlige nordmenn. De bør ikke få besøk av foreldrene for ofte.", { slag: "Tenkt brev", hvem: "slik en leder på et barnehjem kunne skrive", naar: "1920-årene", tenkt: true }),
  kven: () => F.kilde("Hjemme leste vi Bibelen på finsk. På skolen fikk vi ikke snakke språket vårt i friminuttet engang.", { slag: "Tenkt minne", hvem: "slik en kvensk bestemor kunne fortelle", naar: "om 1930-årene", tenkt: true }),
  snublestein: () => F.kilde("Her bodde en gutt på elleve år. Arrestert 1942. Drept i Auschwitz.", { slag: "Minnestein i fortauet", tittel: "Snublestein", hvem: "uten navn her", tenkt: true }),
  kommentarer: () => F.chat([["Noor", "Jeg synes hijab er en dårlig regel."], ["Iben", "Jeg er uenig, men du får si det."], ["Ulv", "Alle som bruker hijab, burde kastes ut!"]]),
  tall: () => F.tidslinje([[1814, "Jøder utestengt"], [1851, "Forbudet fjernet"], [1920, "Synagoge i Oslo"], [1942, "Jøder blir arrestert"], [1998, "Unnskyldning til tatere"]])
});
sjette({
  id: "kr6-minoriteter", navn: "Minoriteter og religionsfrihet", ikon: "🤝", om: "Jøder, kvener, skogfinner, romanifolket og rom: tro, urett og rettigheter i Norge.",
  forklar: () => [
    { t: "Norge har fem **nasjonale minoriteter**. Det er grupper som har bodd her i minst hundre år, og som har sin egen kultur og historie. Samene er *urfolk* og regnes for seg. Her ser vi på troen deres, og på hvordan kirken og staten behandlet dem.", f: FIG.fem5() },
    { t: "**Jødene** har sin egen religion. I Grunnloven fra 1814 sto det at jøder ikke fikk komme inn i landet! Dikteren *Henrik Wergeland* kjempet mot dette i mange år, men døde før forbudet ble fjernet i **1851**. Synagogen i Oslo ble åpnet i 1920, og den i Trondheim i 1925.", f: FIG.paragraf() },
    { t: "I 1942, under andre verdenskrig, ble jødene i Norge arrestert. Norsk politi hjalp til. Over 770 mennesker ble sendt til tyske leirer, også barn. Færre enn 40 av dem overlevde. Folkemordet på jødene i Europa kalles **holocaust**. *Snublesteiner* i fortauet viser hvor noen av dem bodde. Hat mot jøder heter *antisemittisme*, og det er like galt i dag.", f: FIG.snublestein() },
    { t: "**Kvener og norskfinner** kom fra finske områder til Nord-Norge. Mange ble med i den læstadianske vekkelsen, der man talte og sang på finsk. **Skogfinnene** slo seg ned i skogene på Østlandet på 1600-tallet. Begge gruppene måtte legge bort språket sitt i skolen og kirken.", f: FIG.kven() },
    { t: "**Romanifolket**, som også kalles tatere, reiste rundt med håndverk og handel. Fra 1897 fikk en kristen organisasjon, *Misjonen blant hjemløse*, ansvar for dem på vegne av staten. Barn ble tatt fra foreldrene for at familiene skulle slutte å reise. I **1998** ba både staten og kirken om unnskyldning. **Rom** er en annen gruppe, som også er blitt forfulgt.", f: FIG.tall() },
    { t: "I dag verner **menneskerettighetene** alle. *Religionsfrihet* er retten til å tro, til å la være, og til å bytte. *Ytringsfrihet* er retten til å si det du mener, også kritikk av religion. Men å spre hat og trusler mot *mennesker* på grunn av troen deres, er forbudt i Norge.", f: F.bilde("menneskerett", { utforsk: true }) },
    { t: "**Husk:** Du kan være uenig i en *tanke* og likevel vise respekt for *mennesket*. **Vanlig feil:** å tro at Norge alltid har hatt religionsfrihet. Den er kjempet fram, steg for steg, og den må tas vare på. Blir du lei deg av å lese om dette, så snakk med en voksen.", f: FIG.kommentarer() }
  ],
  DEL: [{ g: "123", b: "menneskerett", k: "hender jord due ark", former: ["besk", "hva"], t: { hender: "Alle er født frie og like mye verdt.", jord: "Rettighetene gjelder i alle land.", due: "Du har rett til å tenke og tro det du vil.", ark: "FN vedtok teksten i 1948." }, hint: "Mennesker, kloden, fred og et dokument: Hva passer til setningen?" }, { g: "2", b: "synagoge", k: "lys skap menora bima tora" }],
  H: [[1814, "Grunnloven stenger jøder ute", "Grunnloven sier at jøder ikke får komme inn i Norge"], [1851, "Forbudet mot jøder blir fjernet", "Stortinget fjerner forbudet mot jøder i Grunnloven"], [1897, "Egen misjon for de reisende", "En kristen organisasjon begynner arbeidet for å få romanifolket til å slutte å reise"], [1920, "Synagogen i Oslo åpner", "Jødene i Oslo åpner synagogen som er i bruk i dag"], [1942, "Jødene i Norge blir arrestert", "Jødene i Norge blir arrestert, og mange blir sendt til leirer"], [1948, "Menneskerettighetene", "FN vedtar Verdenserklæringen om menneskerettighetene"], [1998, "Unnskyldning til romanifolket", "Staten og kirken ber romanifolket om unnskyldning"]],
  B: `nasjonal minoritet # gruppe som har bodd i landet i minst hundre år, med egen kultur
kvener # folk med finsk bakgrunn i Nord-Norge
skogfinner # folk som kom fra Finland til Østlandet på 1600-tallet
romanifolket # reisende folk som også kalles tatere
antisemittisme # hat eller fordommer mot jøder
holocaust # folkemordet på jødene under andre verdenskrig
religionsfrihet # retten til å tro, la være eller bytte tro
ytringsfrihet # retten til å si det man mener
menneskerettigheter # rettigheter alle mennesker har fra de blir født
hatytring # hatefulle ord mot noen for hvem de er
diskriminering # å behandle noen dårligere uten god grunn
snublestein # minnestein der en som ble drept, hadde bodd
fordom # mening om en gruppe uten å kjenne dem`,
  Q: `1 # Hvor mange **nasjonale minoriteter** har Norge? # Fem # To|Ti|Tolv # Jøder, kvener/norskfinner, skogfinner, romanifolket/tatere og rom. # Tell radene under overskriften. # fem5
1 # Hvilken av de nasjonale minoritetene har sin egen verdensreligion? # Jødene # Kvenene ~ Mange kvener er kristne.|Skogfinnene ~ Skogfinnene ble lutherske.|Romanifolket ~ Mange i romanifolket er kristne. # De andre gruppene har som oftest vært kristne på sine egne måter. # Hvem ber i en synagoge?
1 # Når fikk jøder lov til å komme til Norge? # 1851 # 1030|1814 ~ Da ble forbudet skrevet inn i Grunnloven.|1942 ~ Da ble jødene i Norge arrestert. # Forbudet sto i Grunnloven i 37 år. # Det var etter 1814.
1 # Hva er **religionsfrihet**? # Retten til å velge tro eller la være # Retten til å bestemme hva andre skal tro|Plikten til å være med i en kirke|Retten til fri fra skolen hver fredag # Friheten gjelder også dem som ikke tror på noen gud. # Hva kan man velge selv?
1 # Hva er et annet navn på **romanifolket**? # Tatere # Kvener ~ Kvener har bakgrunn fra finske områder.|Samer ~ Samene er urfolk.|Skogfinner ~ Skogfinnene kom fra Finland på 1600-tallet. # Mange bruker begge navnene. Spør gjerne hva den enkelte vil kalles. # Se i tabellen. # fem5
2 # Hvilken dikter kjempet for at jøder skulle få komme inn i landet? # Henrik Wergeland # Henrik Ibsen ~ Ibsen var forfatter, men han var ung da forbudet ble fjernet.|Snorre Sturlason|Hans Nielsen Hauge # Han samlet argumenter, skrev dikt og snakket med stortingsmenn. Han døde i 1845. # Han er kjent for 17. mai også.
2 # Hva kalles hat eller fordommer mot jøder? # Antisemittisme # Diakoni ~ Diakoni er hjelpearbeid i kirken.|Monoteisme ~ Det betyr troen på én gud.|Reformasjon # Antisemittisme har ført til forferdelige ting. Derfor må den stoppes også når den kommer som «vitser». # «Anti» betyr imot.
2 # Hvor lenge har en nasjonal minoritet bodd i Norge? # Minst hundre år # Minst ti år|Siden istiden|Siden i går # Grupper som er kommet i nyere tid, har også rettigheter, men regnes ikke som nasjonale minoriteter. # Det er lenger enn et langt menneskeliv.
2 # Hva var målet med å ta barn fra familier i romanifolket? # At de skulle slutte å leve som reisende # At de skulle lære romani bedre|At de skulle få reise lenger|At foreldrene skulle få hvile # Myndighetene og misjonen ville utslette levemåten. I dag kaller vi det et overgrep. # Les hva lederen vil at barna skal bli. # misjonen
2 # Hvor levde skogfinnene? # I skogene på Østlandet # Langs kysten av Finnmark ~ Der bodde mange kvener og samer.|På øyene i Lofoten|I de største byene # Området nær grensen mot Sverige kalles fremdeles Finnskogen. # Navnet forteller det.
2 # Hva er en **snublestein**? # En minnestein der en som ble drept, bodde # En stein som er lagt ut for å gjøre folk forsiktige|En hellig stein i den samiske religionen ~ Den heter sieidi.|En stein som Olav Haraldsson snublet i # Man «snubler» med tankene. Steinen har navnet til personen. # Hva står det på den? # snublestein
3 # Se på loven fra 1814. Hva er det som gjør setningen om jøder så **alvorlig**? # Et helt folk ble stengt ute for troen sin # Setningen er for lang til å forstås|Den gjaldt bare i noen få timer|Den ble skrevet på feil ark # Det spilte ingen rolle hva den enkelte hadde gjort. Å høre til en religion var nok. # Hva hadde de som ble stengt ute, gjort galt? # paragraf
3 # Kvenske familier leste ofte Bibelen på finsk. Hvorfor ble **troen** viktig for språket? # Språket fikk leve i bønn og sang # Bibelen fantes bare på finsk|Presten var den eneste som kunne lese|Gud forsto ikke norsk, mente de # Da skolen bare brukte norsk, ble læstadianske møter et sted der finsk fortsatt var i bruk. # Hvor kunne de bruke språket når skolen sa nei? # kven
3 # I kommentarfeltet er det to som er kritiske til hijab. Hvem går **over grensen**, og hvorfor? # Ulv, for han går til angrep på mennesker # Noor, for hun sier hva hun mener om en regel|Iben, for hun er uenig med Noor|Alle tre, for religion er ikke lov å diskutere # Å kritisere en regel er lov. Å ville kaste ut mennesker på grunn av troen er diskriminering. # Hvem snakker om en tanke, og hvem snakker om mennesker? # kommentarer
3 # Hva betyr det at rettighetene er **universelle**? # De gjelder alle, overalt # De gjelder bare i FN-bygningen|De gjelder når man er over 18 år|De gjelder så lenge flertallet er enig # Ingen kan miste dem fordi de har en annen tro eller et annet språk. # Universet er det største som finnes.
3 # Hvorfor var det viktig at staten og kirken ba om **unnskyldning** i 1998? # De innrømmet at de hadde gjort urett # Da ble alt som hadde skjedd, borte|Da måtte romanifolket tilgi dem|Da kunne barnehjemmene åpne igjen # En unnskyldning kan ikke gjøre noe ugjort. Men den sier hvem som hadde ansvaret. # Hvem hadde ansvaret?
4 # Hva er forskjellen på **kritikk av religion** og **hat mot troende**? # Kritikk gjelder tanker, hat rammer mennesker # Kritikk er forbudt, hat er tillatt|Kritikk er skriftlig, hat er muntlig|Kritikk kommer fra voksne, hat fra barn # Du kan si at du er uenig i en lære. Du kan ikke true eller nedverdige folk for at de tror på den. # Hva blir angrepet i de to tilfellene?
4 # Hvordan henger religionsfrihet og ytringsfrihet **sammen**? # Du må kunne si hva du tror, for å være fri # Den som har den ene, mister den andre|Begge gjelder bare for prester og politikere|Begge ble innført i Norge i 1537 # Uten ytringsfrihet kunne ingen fortalt om sin tro eller kritisert andres. # Kan du være fri til å tro hvis du ikke får si det?
4 # Tenk på Norge i 1942 og ordet **ansvar**. Hva er mest presist? # Også nordmenn hadde ansvar for arrestasjonene # Bare folk i Tyskland visste hva som skjedde|Ingen hadde noe ansvar, for det var krig|Jødene hadde selv valgt å reise # Tyskerne bestemte, men norsk politi og norske drosjer ble brukt. Andre nordmenn hjalp jøder å flykte til Sverige. # Hvem utførte arrestasjonene?
4 # Hva har behandlingen av kvener, samer og romanifolket **til felles**? # Staten ville gjøre alle like # Alle tre gruppene fikk egne konger|Alle tre gruppene ble tvunget til å reise|Ingen av dem har fått noen unnskyldning # Språk, levemåte og tradisjoner skulle bort. Politikken kalles fornorsking eller assimilering. # Hva var målet for alle tre?
4 # Hvorfor er **både** flertallet og minoriteten tjent med religionsfrihet? # Alle kan bli et mindretall en dag # Flertallet bestemmer hvem som får den|Minoriteten slipper å følge loven|Alle får da den samme religionen # En kristen er i flertall i Norge, men i mindretall i mange andre land. # Hva om du flyttet til et land der få delte livssynet ditt?
5 # To rettigheter kan krasje: En gruppe vil be høyt ute, og naboene vil ha ro. Hva er en god **første** tanke? # Kan begge få noe av det viktigste sitt? # Hvem av dem har bodd der lengst?|Hvem av dem er flest akkurat i dag?|Kan vi forby begge, så blir det rettferdig? # I et samfunn må rettigheter veies mot hverandre. Klokkeslett og lydstyrke kan være en løsning. # Hva er viktigst for hver av dem?
5 # Hva kan vi **ikke** vite sikkert ut fra brevet om barnehjemmet? # Hva barna selv følte # At lederen ville endre barna|At foreldrene ble holdt på avstand|At noen bestemte over familiene # Kilden er skrevet av den som hadde makt. Vi må lete etter fortellinger fra barna for å få vite det. # Hvem sin stemme mangler? # misjonen
5 # I kilden fra menneskerettighetene står det at man kan **skifte** religion. Hvorfor er det tatt med? # Noen steder blir folk straffet for det # Man er nødt til å skifte hvert tiende år|Det er bare tull uten noen grunn|Ingen har noen gang skiftet religion # Uten den friheten ville religion være noe du ble født inn i og aldri kunne velge. # Hva skjer hvis man får velge én gang, men aldri igjen? # menn
5 # «Det skjedde for lenge siden, så det angår ikke oss.» Hva er det **sterkeste** motargumentet? # Fordommene kan komme tilbake hvis vi glemmer # Det er morsomt å huske på årstall|Det skjedde ikke for så lenge siden som man tror|Alle som lever i dag, har skylden for det # Vi har ikke skyld i det som skjedde før vi ble født, men vi har ansvar for det som skjer nå. # Hva kan vi bruke kunnskapen til?`,
  T: [{ utvalg: 3, sp: "Hvilken gruppe handler dette om?", kurver: ["Jøder", "Kvener", "Romanifolket", "Skogfinner"], hva: ["handler om jødene", "handler om kvenene", "handler om romanifolket", "handler om skogfinnene"], hint: "Tenk på synagogen, Nord-Norge, de reisende og skogene på Østlandet.", ting: `0 # utestengt fra Norge fram til 1851
0 # synagoger i Oslo og Trondheim
0 # arrestert og deportert i 1942
0 # sabbat og kosher mat
1 # finsk bakgrunn og hjem i Troms og Finnmark
1 # mange ble læstadianere
1 # kvensk er et eget språk i Norge
2 # reiste med håndverk og handel
2 # barn ble satt på barnehjem og på Svanviken # Svanviken var en arbeidskoloni der hele familier måtte bo # 2
2 # fikk en unnskyldning i 1998
2 # språket heter romani
3 # brente skog og sådde rug i asken # Det kalles svedjebruk
3 # kom til Østlandet på 1600-tallet
3 # bodde på det som i dag kalles Finnskogen` }, { fra: 2, vekt: 4, sp: "Er dette vernet av retten til å mene og tro, eller går det over grensen?", kurver: ["Vernet", "Over grensen"], hva: ["er vernet av menneskerettighetene", "går over grensen"], hint: "Å mene noe om en tanke er lov. Å true, hetse eller stenge ute mennesker er det ikke.", ting: `0 # å bytte religion
0 # å si at man ikke tror på Gud
0 # å bruke kors, hijab eller kippa på gata
0 # å skrive at man er uenig med kirken
0 # å la være å være med på en bønn
0 # å tegne en politiker på en morsom måte # # 2
0 # å bygge en moske, et tempel eller en synagoge når reglene for bygg blir fulgt # # 2
1 # å true noen på grunn av troen deres
1 # å nekte noen jobb fordi de er jøder
1 # å skrive at alle muslimer bør skades
1 # å ødelegge vinduene i en kirke
1 # å tvinge et menneske til å skifte tro
1 # å rive hijaben av en medelev # # 2` }],
  S: `1 # Jøder har en egen religion. # Jøder er en del av den lutherske kirken.
1 # Norge har fem nasjonale minoriteter. # Norge har ingen minoriteter.
2 # Henrik Wergeland kjempet for jødene. # Henrik Wergeland skrev forbudet mot jødene.
2 # Mange kvener ble læstadianere. # Mange kvener ble buddhister på 1800-tallet.
3 # Å bytte religion er lov i Norge. # Å bytte religion er forbudt i Norge.
3 # Norsk politi var med på arrestasjonene i 1942. # Ingen nordmenn var med på arrestasjonene i 1942.
4 # Det er lov å kritisere en religion. # Det er forbudt å være uenig med en religion.
4 # Hatefulle trusler er ikke vernet av ytringsfriheten. # Ytringsfrihet betyr at man kan true hvem man vil.
5 # Religionsfrihet gjelder også dem som ikke tror. # Religionsfrihet gjelder bare dem som tror på Gud.
5 # Menneskerettighetene ble vedtatt av FN i 1948. # Menneskerettighetene ble vedtatt av paven i 1517.`,
  K: `345 # Sett hendelsene i jødenes historie i Norge i rekkefølge. # Grunnloven stenger jøder ute|Wergeland skriver for at de skal få komme|Forbudet blir fjernet|Synagogen i Oslo åpner|Jødene blir arrestert under krigen # Forbudet kom før kampen mot det. # 1814, 1840-årene, 1851, 1920 og 1942.`,
  L: `1 # Tatere kalles også [romanifolket|kvener]. Folk med finsk bakgrunn i nord kalles [kvener|jøder].
2 # Jøder fikk lov til å komme til Norge i [1851|1537]. Dikteren [Wergeland|Luther] kjempet for dem.
3 # Retten til å velge tro heter [religionsfrihet|reformasjon]. Retten til å si det du mener, heter [ytringsfrihet|fornorsking].
45 # Du kan kritisere en [tanke|folkegruppe], men du kan ikke [true|spørre] mennesker på grunn av troen deres.`,
  RA: `Jøder får komme # 1851 # 1814|1942|1537
Dikteren som kjempet # Wergeland # Ibsen|Hauge|Snorre
Hat mot jøder # antisemittisme # diakoni|monoteisme|misjon
Tatere kalles også # romanifolket # kvener|samer|skogfinner
Finsk bakgrunn i nord # kvener # jøder|rom|tatere
Unnskyldning # 1998 # 1851|1920|1814
Folkemordet på jødene # holocaust # hijra|reformasjon|misjon
Rett til å tro # religionsfrihet # stemmerett|allemannsrett|eiendomsrett
Rett til å si # ytringsfrihet # religion|skoleplikt|taushet
Menneskerettigheter # 1948 # 1814|1920|1998
Svedjebruk på Østlandet # skogfinner # jøder|rom|kvener
Synagoge i Oslo # 1920 # 1851|1948|1537`
});

}
