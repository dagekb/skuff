/* Stjernereisen: KRLE, 5. trinn, del 1: kristendommen, islam, jødedommen og buddhismen. Formatet står i OPPSKRIFT.md, og planen i plan/krle-5.js. */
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
const femte = lag(5);

/* ============================== DA NORGE BLE KRISTENT ============================== */
const NSTED = [["Moster", 59.7, 5.38, "Her ble det holdt ting rundt 1024, og kristne lover ble vedtatt for landet.", "12345"], ["Stiklestad", 63.8, 11.56, "Her falt Olav Haraldsson i et slag i 1030.", "12345"], ["Urnes", 61.3, 7.32, "Her, ved Sognefjorden, står den eldste stavkirken i Norge. Den er fra rundt 1130.", "12345"], ["Oslo", 59.91, 10.75, "Hovedstaden i dag. Byen fikk biskop rundt 1070, og på Hovedøya like ved bygde munker et kloster.", "123"], ["Karasjok", 69.47, 25.51, "Stedet ligger i Sápmi. Her holdt samene på sin egen religion lenge etter at resten av landet var blitt kristent.", "345"]];
Object.assign(FIG, {
  kuli: () => F.kilde("Tore og Hallvard reiste denne steinen etter Ulvljot. Tolv vintrer hadde kristendommen vært i Norge.", { slag: "Runestein", tittel: "Kulisteinen", hvem: "hogd i stein på Nordmøre, omskrevet til moderne norsk", naar: "omtrent 1034" }),
  snorre: () => F.kilde("Snorre Sturlason skrev om kongene Olav Tryggvason og Olav Haraldsson rundt 1230. Han var islending, og han brukte gamle dikt og fortellinger.", { slag: "Om en kilde" }),
  grav: () => F.tabell([["", "Grav A", "Grav B"], ["I graven", "sverd, kam og et hundeskjelett", "ingen ting"], ["Retning", "nord og sør", "øst og vest"], ["Tegn", "en liten hammer", "et lite kors"]]),
  steinform: () => F.tabell([["Fra støpeformen", "Hva det ligner"], ["Tegn 1", "hammeren til Tor"], ["Tegn 2", "et kors"], ["Tegn 3", "et kors"]]),
  blot: () => F.kilde("Bøndene sa til kongen: Vi vil holde på blotet slik fedrene våre gjorde. Tar du troen fra oss, finner vi en annen konge.", { slag: "Fra en saga", hvem: "fritt gjenfortalt etter Snorre", naar: "sagaen er skrevet rundt 1230" })
});
femte({
  id: "kr5-norgekristnes", navn: "Da Norge ble kristent", ikon: "⚔️", om: "Fra Odin og Tor til kirker over hele landet: hva skjedde, og hvordan vet vi det?",
  forklar: () => [
    { t: "For litt over tusen år siden trodde de fleste i Norge på **mange guder**. Odin var klok, Tor laget torden, og Frøya hjalp folk med kjærlighet og gode avlinger. Folk ga gavene sine til gudene i en fest som het **blot**. Vi kaller dette *norrøn religion*. Trykk på figurene og les om dem.", f: F.bilde("norron", { utforsk: true }) },
    { t: "Vikingene reiste langt, både for å handle og for å røve. I **793** angrep de et *kloster* i England, et sted der munker bor og ber. Men i England og Irland møtte de også troen på **én Gud** og på Jesus. Noen vikinger ble døpt der ute og tok troen med hjem. Det kom også *misjonærer* hit, folk som reiser for å fortelle andre om troen sin. Kristningen begynte altså med *møter mellom mennesker*, lenge før kongene grep inn.", f: F.kart("europa", { utsnitt: [48, -12, 66, 16], linje: [{ p: [[53.5, -7], [58, -4], [60.3, 4.6]], farge: "bla" }, { p: [[52.5, -.5], [56, 2], [58.8, 5.2]], farge: "rod" }], navn: ["GB", "IE", "NO"] }) },
    { t: "Tre konger er særlig kjent for å ha ført kristendommen inn. **Håkon den gode** prøvde uten tvang, men ga opp. **Olav Tryggvason** brukte ofte makt og trusler. **Olav Haraldsson** fikk kristne lover vedtatt på tinget på Moster rundt 1024. Han falt på Stiklestad i 1030.", f: F.tidslinje([[950, "Håkon den gode"], [995, "Olav Tryggvason"], [1024, "Lover på Moster"], [1030, "Stiklestad"], [1153, "Erkebiskop i Nidaros"]]) },
    { t: "Hvorfor vant den nye troen? En grunn var at kongene samlet landet: **én konge, én lov, én tro**. En annen var at kirken lovet et liv etter døden for alle, også for fattige. Og etter at Olav døde, ble han regnet som **helgen**, et hellig menneske. *Pilegrimer*, folk som reiser til et hellig sted, gikk til graven hans i Nidaros, som i dag heter Trondheim. Dagen han falt, 29. juli, heter **olsok**.", f: F.kart("norge", { punkt: [["Moster", 59.7, 5.38], STED("Stiklestad"), ["Nidaros", 63.43, 10.4, "bla", "v"], ["Urnes", 61.3, 7.32, "gronn"]] }) },
    { t: "Livet forandret seg. De nye lovene, *kristenretten*, sa at man ikke lenger fikk **sette ut** nyfødte barn for å dø, og at søndagen skulle være hviledag. Det ble forbudt å blote. Folk bygde kirker av det de kunne best: tre. Minst 750 stavkirker har stått i Norge. I dag er det 28 igjen.", f: F.bilde("stavkirke", { navn: ["drage", "tak", "kors", "portal"] }) },
    { t: "**Hvordan vet vi dette?** Vi har runesteiner, graver og lover fra tiden. I tillegg har vi sagaer, som ble skrevet *to hundre år etterpå*, blant annet av islendingen **Snorre**. På Kulisteinen fra Nordmøre står både navnet Norge og kristendommen. Det er en av de eldste tekstene som nevner dem sammen.", f: FIG.kuli() },
    { t: "**Vanlig feil:** å tro at alle ble kristne på én dag i 1030. Kristningen tok flere hundre år, og gammelt og nytt levde side om side. I 1349 kom *svartedauden*, en farlig sykdom. Mange prester og munker døde, og mange kirker ble stående tomme. Sporene finnes ennå: **ons**dag er Odins dag, **tors**dag er Tors dag, og ordet **jul** er eldre enn kristendommen i Norge." }
  ],
  DEL: [{ g: "12", b: "norron", k: "tre aasgard midgard nidhogg odin froya tor" }, { g: "123", b: "stavkirke", k: "drage takrytter kors tak portal sval apsis" }],
  H: [[793, "Angrepet på Lindisfarne", "Vikinger angriper klosteret på Lindisfarne i England"], [995, "Olav Tryggvason blir konge", "Olav Tryggvason kommer til Norge og blir konge. Han vil gjøre alle kristne"], [1024, "Tinget på Moster", "Kristne lover blir vedtatt på Moster. Forskere mener det var omtrent dette året"], [1030, "Slaget på Stiklestad", "Olav Haraldsson faller i slaget på Stiklestad"], [1153, "Nidaros får erkebiskop", "Norge får sin egen erkebiskop, med sete i Nidaros"], [1349, "Svartedauden", "Svartedauden kommer til Norge, og mange prester og munker dør"]],
  B: `norrøn religion # troen på Odin, Tor, Frøya og de andre gamle gudene i Norden
blot # fest der folk ga gaver til de norrøne gudene
helgen # avdød person som kirken regner som hellig
kristenrett # lover om hvordan kristne skulle leve
stavkirke # trekirke fra middelalderen, bygd med stolper
kloster # sted der munker eller nonner bor og ber
erkebiskop # den øverste biskopen i et land
pilegrim # en som reiser til et hellig sted
runestein # stein med innskrift i det gamle alfabetet
saga # fortelling om fortiden, skrevet ned på Island
Nidaros # det gamle navnet på Trondheim
olsok # minnedagen for Olav den hellige, 29. juli
misjonær # en som reiser for å fortelle andre om troen sin
å sette ut # å legge et nyfødt barn ute for å dø`,
  Q: `1 # Hvilken gud laget torden, ifølge norrøn religion? # Tor # Odin ~ Odin var den øverste guden, og han var kjent for å være klok.|Frøya ~ Frøya var gudinnen for kjærlighet.|Balder # Torden var lyden av Tor som kjørte over himmelen og slo med hammeren sin. # Ordet torden begynner på navnet hans.
1 # Hvilken ukedag har navn etter Odin? # Onsdag # Torsdag ~ Torsdag er dagen til Tor.|Fredag ~ Fredag er oppkalt etter gudinnen Frigg.|Mandag ~ Mandag er månens dag. # Onsdag kommer av «Odins dag». På engelsk heter dagen {en:Wednesday}, etter det engelske navnet Woden. # Si navnet på guden sakte, og sammenlign.
1 # Hvor falt Olav Haraldsson i 1030? # På Stiklestad # På Moster ~ På Moster ble det holdt ting.|I Hafrsfjord ~ Slaget i Hafrsfjord var omkring 150 år tidligere.|På Lindisfarne # Stiklestad ligger i Verdal i Trøndelag. Hver sommer spilles det et stort skuespill om slaget der. # Stedet ligger i Trøndelag.
1 # Hva var et **blot**? # En fest der folk ga gaver til gudene # Et våpen som bare kongene fikk bruke|En båt som ble brukt til lange reiser|En lov som ble lest høyt på tinget # Folk spiste og drakk sammen og ga gaver til gudene, for å få fred og gode avlinger. # Man gjorde det sammen, og gudene fikk noe.
1 # Hva slags bygning er dette? # En stavkirke # En vikinggrav|En middelalderborg|Et norrønt hus # Stavkirkene ble bygd i middelalderen, etter at Norge ble kristent. Navnet kommer av stavene, de store stolpene inne i kirken. # Se etter korset. #  b:stavkirke
1 # Hvor mange stavkirker er bevart i Norge? # 28 # Bare 2|Omtrent 750 ~ Så mange, eller flere, har det vært. De fleste er borte.|Over 3000 # Det har vært minst 750. Resten er revet, brent eller falt ned. # Tallet er mye lavere enn det en gang var.
1 # Hva kaller vi byen Nidaros i dag? # Trondheim # Tromsø|Tønsberg|Tynset # Olav den hellige ble gravlagt her, og over graven hans ble Nidarosdomen bygd. # Den store kirken der har fremdeles det gamle navnet.
2 # Hvor møtte vikingene kristendommen? # På reiser til England og Irland # I bøker som de lånte på biblioteket|På skolen, der alle lærte om Jesus|I Amerika, der alle var kristne # Vikingene handlet, bodde og herjet i land der folk var kristne. Noen ble døpt der. # Tenk på hvor skipene deres dro.
2 # Hvorfor brukte Olav Tryggvason ofte makt når han ville gjøre folk kristne? # Han ville samle landet under én tro # Han kunne ikke snakke språket deres|Bibelen var forbudt i hele Norge|Han hadde aldri møtt en kristen selv # Én konge og én tro gjorde det lettere å styre. Sagaene forteller at han truet dem som nektet. # Hva får en konge ut av at alle tror det samme?
2 # Hva ble vedtatt på Moster rundt 1024? # Lover om hvordan kristne skulle leve # At Odin var den øverste guden|At Norge skulle bli en del av Island|At bare konger fikk lov til å be # Loven kalles kristenretten. Kongen Olav Haraldsson og biskopen Grimkjell var med på å lage den. # Det handlet om hvordan folk skulle leve nå.
2 # Hvem er en **helgen**? # En død person som regnes som hellig # En kriger som vant alle slagene sine|En konge som bestemte over kirken|En prest som bor i et kloster # Olav ble regnet som helgen året etter at han døde. Katolikker feirer fortsatt dagen hans, olsok. # Ordet ligner på «hellig».
2 # Hva ble forbudt da kristne lover kom? # Å sette ut nyfødte barn # Å bygge hus av tre|Å fiske på hverdager|Å reise til andre land # I kristendommen er alle mennesker skapt av Gud. Derfor var det galt å la barn dø, også når familien var fattig. # Hvem fikk bedre vern enn før?
2 # Hvorfor finner vi dragehoder på mange stavkirker? # Håndverkerne brukte mønstre de kunne # Kirken var bygd for Odin|Drager bodde i skogen like ved|Kongen het Drage til etternavn # Gammel kunst levde videre i kirkene. Kanskje skulle dragene også skremme bort onde krefter. # Hva kunne treskjærerne fra før av? # b:stavkirke
3 # Hva mener vi med at kristningen var en **prosess**? # At den skjedde litt etter litt over lang tid # At den skjedde på én eneste dag|At alle bestemte seg helt samtidig|At den ble avgjort i en rettssal # Fra de første kristne vikingene til kirken var over hele landet, gikk det flere hundre år. # En prosess er det motsatte av noe som er over på et øyeblikk.
3 # Hvorfor ble Olav Haraldsson viktigere etter at han var død? # Han ble helgen, og folk søkte til graven # Han hadde gjemt en stor skatt i Nidaros|Han kom tilbake og styrte landet på nytt|Han hadde skrevet alle sagaene om seg selv # Fortellinger om mirakler ved graven spredte seg. Pilegrimer kom fra hele Norden, og Nidaros ble en viktig by. # Hva gjorde pilegrimene i Nidaros?
3 # Hva forteller Kulisteinen oss? # At kristendommen var kommet da den ble reist # At alle i Norge var døpt da steinen ble reist|At Olav Haraldsson hogde innskriften selv|At Tor og Odin fortsatt hadde flest tilhengere # Steinen sier at kristendommen hadde vært i Norge i tolv vintrer. Den sier ikke hvor mange som var kristne. # Hold deg til det som faktisk står der. # kuli
3 # Hvorfor er det lurt å være litt kritisk til det Snorre skriver? # Han skrev om dem to hundre år etter at de levde # Han kunne ikke lese eller skrive selv|Han hadde aldri hørt om Norge før|Han skrev på et språk som ingen forsto # Snorre kan ha rett i mye, men samtalene han gjengir, kan han ikke ha hørt. # Når levde Snorre, og når levde kongene? # snorre
3 # Hvorfor ble mange av de første kirkene bygd nær gamle kultsteder? # Folk var vant til å samles der # Det var der steinen var billigst|Kongen ville skjule kirkene for bøndene|Gudene hadde bedt om det i et brev # Når møtestedet var det samme, ble det lettere å ta i bruk den nye troen. # Hvor pleide folk å møtes fra før?
3 # Hva var munkene i klostrene særlig gode til? # Å lese, skrive og stelle syke # Å bygge skip og dra på vikingferd|Å lage lover om hvem som ble konge|Å lære bort norrøne vers om Odin # Klostrene var nesten som skole, bibliotek og sykehus på én gang. Munkene brukte de latinske bokstavene vi fortsatt bruker. # Tenk på hva de brukte dagene til i klosteret.
4 # To graver er funnet på samme gård. Hvilken er trolig **kristen**, og hvorfor? # Grav B, for den har kors, og det er ingen ting med på reisen # Grav A, for kristne la alltid med sverd og dyr|Grav A, for hunden viser at den døde var prest|Grav B, for den er sikkert mye eldre enn grav A # I kristne graver skulle den døde ligge i retning øst og vest, uten ting på reisen. Hammeren i grav A er tegnet til Tor. # Hvilke tegn kjenner du igjen i tabellen? # grav
4 # Arkeologer har funnet en støpeform som kan lage både Tors hammer og kors. Hva kan den fortelle? # At de to troene levde side om side # At smeden ikke visste forskjell på tegnene|At det var forbudt å bruke smykker med tegn|At alle i bygda var kristne samme året # En smed laget det kundene ville ha, og noen ville ha kors, andre hammer. En slik form er funnet i Danmark. # Hvem kjøpte de ulike smykkene? # steinform
4 # Hva var en grunn til at mange bønder var **imot** den nye troen? # De var redde for at gudene skulle bli sinte og ta avlingene # De syntes at kirkene var for store og stygge|De ville heller ha en konge som bodde i England|De hadde bestemt seg for å bli buddhister # Mange trodde at gudene ga god avling når man blotet. Sluttet man, kunne det gå galt. # Hva ba folk gudene om på blotet? # blot
4 # Hvorfor ble det lettere for kongen å styre når alle hadde samme tro? # Kirken fikk én lov og prester overalt # Prestene betalte alt kongen ønsket seg|Folk sluttet å være uenige om noe som helst|Kristne konger trengte ikke lenger hjelp av noen # Prestene kunne lese og skrive, og de møtte folk hver uke. Da nådde kongens ord fram til hele landet. # Hvem kunne ta med beskjeder ut til bygdene?
4 # Hva er forskjellen på Kulisteinen og sagaene som kilder? # Steinen er fra tiden, sagaene er skrevet senere # Steinen er skrevet av Snorre, sagaene av kongen selv|Sagaene er fra tiden, steinen er laget i vår egen tid|Steinen er en ekte kilde, sagaene er bare fantasi # En kilde fra tiden er nærmere det som skjedde. Men sagaene forteller mye mer, så forskere bruker begge. # Når ble hver av dem laget?
5 # En elev skriver: «I 1030 ble alle i Norge kristne.» Hva er den beste rettelsen? # Året var viktig, men det tok flere hundre år før alle var kristne # Året er feil, for det var i 1814 at alle ble døpt|Setningen er riktig, for det står i alle sagaene|Ingen ble kristne før etter svartedauden i 1349 # 1030 er et merkeår fordi Olav falt og ble helgen. Men noen var kristne lenge før, og samene hadde sin egen religion i mange hundre år til. # Kan et helt land bytte tro på én dag?
5 # Hva er det **sikreste** vi kan si ut fra at jul har beholdt sitt gamle navn? # At kristne tok over en feiring som fantes # At jul er like gammel som Bibelen selv|At vikingene feiret at Jesus ble født|At ingen vet når på året jul blir feiret # Før kristningen drakk man jul midt på vinteren. Kirken ga festen nytt innhold, men navnet ble stående. # Hva kom først i Norge: ordet eller kristendommen?
5 # Hvilken kilde ville gitt **best** svar på om vanlige bønder ble gravlagt på kristen måte rundt 980? # Graver fra den tiden, med det som ligger i dem # En saga skrevet på Island rundt 1230|En film om Olav Tryggvason fra i fjor|Et alterbilde som ble malt på 1600-tallet # Graver viser hva folk faktisk gjorde. På Veøya i Romsdal har arkeologer funnet kristne graver fra 900-tallet, altså før kongene påla alle å bli kristne. # Hvilken av dem er fra riktig tid og handler om vanlige folk?
5 # Noen sier at Norge ble kristnet med sverdet, andre at det skjedde med handel og vennskap. Hva bør en historiker svare? # Kildene viser at begge deler skjedde, på ulike steder og tider # Bare den første kan stemme, for vikinger var alltid i krig|Bare den andre kan stemme, for konger var alltid snille|Det kan ingen si noe om, for det finnes ingen kilder # Kildene viser både trusler og fredelige møter. En god forklaring på noe stort har som regel flere årsaker. # Må det være bare én årsak?
5 # Hva var mest likt mellom blot og kristne høytider? # Folk møttes, spiste og hedret det hellige # Alle leste høyt fra den samme hellige boka|Man ofret dyr til flere guder begge steder|Bare kongen og prestene fikk være til stede # Innholdet var ulikt, men begge samlet folk om noe de så på som hellig. Slike likheter gjorde overgangen lettere. # Tenk på hva folk gjorde sammen.`,
  T: [{ sp: "Hører dette til den norrøne religionen eller til kristendommen i Norge?", kurver: ["Norrøn religion", "Kristendom"], hva: ["hører til norrøn religion", "hører til kristendommen"], hint: "Mange guder eller én Gud? Blot eller gudstjeneste?", ting: `0 # tro på Odin, Tor og Frøya
0 # blot om høsten og midtvinters
0 # sverd og smykker med i graven # Den døde skulle ha med seg tingene videre
0 # en hammer som smykke # Hammeren er tegnet til Tor
0 # verdenstreet Yggdrasil
0 # Valhall for krigere som falt i kamp # # 2
0 # volver som spår om framtiden # En volve var en kvinne folk mente kunne se inn i framtiden # 2
1 # dåp med vann
1 # søndag som hviledag
1 # graver uten gaver, vendt øst og vest # Den døde skulle se mot øst når Jesus kom tilbake # 2
1 # et kors som smykke
1 # olsok 29. juli # Minnedagen for Olav den hellige # 2
1 # klostre med munker og nonner
1 # forbud mot å sette ut barn # # 2` }, { fra: 3, sp: "Er dette en kilde fra tiden (rundt 950 til 1150), eller er den laget senere?", kurver: ["Fra tiden", "Laget senere"], hva: ["er kilder fra tiden", "er laget lenge etter tiden"], hint: "Når ble tingen laget? Det er ikke det samme som hva den handler om.", ting: `0 # Kulisteinen med runer # Den er fra omtrent 1034
0 # en grav med sverd og smykker # Den ble laget da noen døde
0 # portalen på stavkirken på Urnes # Treskjæringen er fra slutten av 1000-tallet
0 # en støpeform for kors og hammer
0 # en mynt med kors fra Olav Haraldssons tid
1 # sagaen Snorre skrev rundt 1230 # Snorre levde to hundre år senere
1 # et maleri av slaget på Stiklestad fra 1859 # Maleren har brukt fantasien
1 # skuespillet som blir spilt på Stiklestad hver sommer
1 # et kapittel i en lærebok
1 # en film om vikinger # # 1
1 # et frimerke med Olav den hellige på` }],
  S: `1 # Mange i Norge trodde på Odin og Tor før landet ble kristent. # Alle i Norge har vært kristne i fem tusen år.
1 # Torsdag har navn etter guden Tor. # Torsdag har navn etter kong Olav.
2 # Noen vikinger ble døpt i utlandet. # Vikingene hørte aldri om Jesus før 1537.
2 # Olav Haraldsson falt på Stiklestad i 1030. # Olav Haraldsson falt på Moster i 1814.
2 # Olav ble regnet som helgen etter at han døde. # Olav ble regnet som gud mens han levde.
3 # Kristningen av Norge tok flere hundre år. # Kristningen av Norge tok én uke.
3 # Munker brukte latinske bokstaver når de skrev. # Munker skrev bare med runer.
4 # Snorre skrev om kongene lenge etter at de døde. # Snorre var med i slaget på Stiklestad.
4 # Pilegrimer gikk til graven til Olav i Nidaros. # Pilegrimer gikk til graven til Odin i Oslo.
4 # Stavkirkene har både kristne tegn og drager. # Stavkirkene ble bygd for å hedre Tor.
5 # Kulisteinen er en kilde fra tiden rundt 1034. # Kulisteinen ble hogd i 1934.
5 # Samene hadde sin egen religion lenge etter 1030. # Samene ble kristne samme dag som Olav falt.`,
  K: `2 # Hvordan kom kristendommen til Norge? Sett i rekkefølge. # Vikinger møter kristne i England|Noen vikinger blir døpt der|Kongene vil at alle skal bli kristne|Tinget vedtar kristne lover|Folk bygger stavkirker # Det begynte med reiser. # Først var det møter mellom mennesker, så kom kongene og lovene.
3 # Sett kongene og hendelsene i riktig rekkefølge. # Håkon den gode prøver uten tvang|Olav Tryggvason bruker makt|Olav Haraldsson får vedtatt lover på Moster|Olav Haraldsson faller på Stiklestad|Nidaros får egen erkebiskop # Olav Tryggvason kom før Olav Haraldsson. # Håkon styrte fram til rundt 960, Olav Tryggvason fra 995 og Olav Haraldsson fra 1015.
45 # Hvordan ble Nidaros en viktig by? Sett i rekkefølge. # Olav faller på Stiklestad|Folk forteller om mirakler ved graven|Biskopen sier at Olav er hellig|Pilegrimer kommer fra mange land|En stor kirke blir bygd over graven # Hva måtte skje før noen reiste dit? # Kirken over graven er Nidarosdomen. Den har brent og blitt bygd opp igjen flere ganger.`,
  L: `1 # De gamle gudene i Norden het blant annet [Odin|Jesus] og [Tor|Moses]. Folk ga dem gaver i en fest som het [blot|dåp].
2 # Olav Haraldsson falt på [Stiklestad|Moster] i 1030. Etterpå ble han regnet som [helgen|gud], og folk reiste til graven i [Nidaros|Island].
3 # Etter at kristne lover kom, var det [forbudt|vanlig] å sette ut nyfødte barn, og [søndag|torsdag] ble hviledag.
4 # Sagaene ble skrevet ned rundt [1230|1030], omtrent [to hundre|ti] år etter slaget på Stiklestad. Derfor må vi lese dem [kritisk|baklengs].
5 # Kulisteinen er en kilde [fra tiden|fra senere tid]. Den sier at kristendommen hadde vært i Norge i [tolv vintrer|tolv hundre år].`,
  E: [[1, 5, 1.6, (n, r) => stedO("norge", NSTED, n, r)]],
  RA: `Laget torden # Tor # Odin|Frøya|Balder
Fest for gudene # blot # dåp|tingmøte|faste
Slaget i 1030 # Stiklestad # Moster|Urnes|Oslo
Lover rundt 1024 # Moster # Stiklestad|Urnes|Selja
Graven til Olav # Nidaros # Oslo|Bergen|Moster
Eldste stavkirke # Urnes # Moster|Nidaros|Stiklestad
Hellig, død person # helgen # pilegrim|misjonær|munk
Reiser til hellig sted # pilegrim # helgen|smed|biskop
Dagen til Odin # onsdag # torsdag|mandag|lørdag
Skrev sagaer # Snorre # Håkon|Grimkjell|Moses
29. juli # olsok # jul|pinse|påske
Bor i kloster # munk # høvding|smed|konge
Verdenstreet # Yggdrasil # Åsgard|Midgard|Valhall
Tegnet til Tor # hammer # kors|stjerne|måne`
});

/* ============================== KRISTEN TRO OG PRAKSIS ============================== */
Object.assign(FIG, {
  tretabell: () => F.tabell([["Kristne tror på én Gud", "som er"], ["Faderen", "skaperen av himmel og jord"], ["Sønnen", "Jesus Kristus"], ["Den hellige ånd", "Gud som er til stede i dag"]]),
  kirkeaar: () => F.flyt(["Advent: å vente på Jesus", "Jul: Jesus blir født", "Fastetiden: 40 dager før påske", "Påske: Jesus dør og står opp", "Pinse: Den hellige ånd kommer"]),
  gudstj: () => F.kilde("Søndag kl. 11: Gudstjeneste med dåp og nattverd. Tekst: Den barmhjertige samaritan. Innsamling til barn på flukt. Kirkekaffe etterpå. Alle er velkommen.", { slag: "nett", tittel: "Dette skjer i kirken", tenkt: true }),
  helger: () => F.tabell([["Dag", "Hvor mange kom"], ["en vanlig søndag i mars", 45], ["konfirmasjonsdagen", 420], ["julaften", 610], ["en søndag i juli", 25]])
});
femte({
  id: "kr5-kristendom", navn: "Kristen tro og praksis", ikon: "✝️", om: "Hva tror kristne på, og hva gjør de sammen i kirken og hjemme?",
  forklar: () => [
    { t: "Kristendommen er verdens største religion, med over to milliarder mennesker. Den har navn etter **Jesus Kristus**. Jesus var jøde og levde for rundt 2000 år siden. En som fulgte ham og lærte av ham, kalles *disippel*. *Kristus* betyr «den salvede», altså den som Gud har valgt ut. Følg livet hans, slik Bibelen forteller det.", f: F.bilde("jesuliv", { utforsk: true }) },
    { t: "Kristne tror på **én Gud**, som er Faderen, Sønnen og Den hellige ånd. Det kalles **treenigheten**. De fleste kirker sier det slik: én Gud, men tre personer. Noen sammenligner med et kløverblad: tre blader, men én plante. Andre synes at ingen bilder passer helt, for dette er noe av det vanskeligste å forklare i kristen tro.", f: FIG.tretabell() },
    { t: "Det viktigste i troen er **påsken**. Kristne tror at Jesus døde på korset og sto opp igjen på tredje dagen. For dem betyr det at døden ikke er slutten, og at Gud *tilgir*. Derfor er korset det viktigste symbolet, og derfor er søndagen den store dagen i uken.", f: F.bilde("paske", { navn: true }) },
    { t: "I **gudstjenesten** møtes menigheten. De ber, synger *salmer* og hører tekster fra Bibelen. Presten holder en *preken*, en tale om teksten. Alle sier *trosbekjennelsen*, en kort tekst om hva kristne tror på. Til slutt får de *velsignelsen*, et ønske om at Gud skal passe på dem. Trykk deg rundt i kirkerommet, og finn ut hva tingene brukes til.", f: F.bilde("kirke", { utforsk: true }) },
    { t: "Kirken har noen ekstra viktige handlinger som kalles **sakramenter**. I *dåpen* brukes vann, og den som døpes, blir en del av kirken. I *nattverden* deler menigheten brød og vin (ofte druesaft), slik Jesus gjorde med vennene sine. Lutherske kirker har to sakramenter. Den katolske kirken har sju.", f: F.bilde("nattverd", { navn: ["kalk", "oblat", "brod"] }) },
    { t: "Kristne **ber** også hjemme, alene eller sammen. Den mest kjente bønnen er *Fadervår*, som Jesus lærte vennene sine. Mange bruker egne ord. Året har sin egen rytme, *kirkeåret*, som begynner i advent:", f: FIG.kirkeaar() },
    { t: "**Husk:** Å være kristen kan bety ulike ting. Noen går i kirken hver uke, noen bare til jul, og noen ber mest hjemme. **Vanlig feil:** å tro at alle som bor i Norge er kristne, eller at alle kristne gjør nøyaktig det samme." }
  ],
  DEL: [{ g: "12", b: "kirke", k: "alter alterbilde altering dopefont prekestol orgel midtgang" }, { g: "123", b: "jesuliv", k: "fodsel dap disipler brod maltid kors oppstandelse", hint: "Tenk på hva Bibelen forteller om Jesus, fra han ble født til graven var tom." }, { g: "234", b: "nattverd", k: "kalk oblat duk druer" }, { g: "2345", b: "dap", k: "font vann fadder lys prest", t: { fadder: "De lover å være der for barnet mens det vokser opp.", prest: "Leder seremonien og sier de tre navnene på Gud.", lys: "Noe familien får med seg hjem som minne om dagen.", font: "Den står fast i kirken og er formet som en skål på en fot.", vann: "Det blir øst tre ganger på hodet, og er tegn på nytt liv." } }, { g: "45", b: "pinse", k: "due flammer vind disipler" }],
  B: `treenigheten # én Gud som Faderen, Sønnen og Den hellige ånd
gudstjeneste # når menigheten møtes for å be, synge og høre fra Bibelen
preken # tale om en tekst fra Bibelen
menighet # alle som hører til en kirke
sakrament # ekstra hellig handling, som dåp og nattverd
nattverd # å dele brød og vin slik Jesus gjorde
dåp # handling med vann som gjør noen til en del av kirken
oppstandelsen # at Jesus sto opp fra de døde
Fadervår # bønnen Jesus lærte vennene sine
salme # sang som blir brukt i kirken
trosbekjennelse # tekst som sier hva man tror på
velsignelse # ønske om at Gud skal passe på noen
kirkeåret # høytidene i kirken, fra advent og gjennom året
disippel # en som fulgte Jesus og lærte av ham`,
  Q: `1 # Hvem har kristendommen navn etter? # Jesus Kristus # Moses ~ Moses er viktig i jødedommen, og også for kristne og muslimer.|Abraham|Martin Luther # Kristus betyr «den salvede». Kristne tror at Jesus er Guds sønn. # Hør på begynnelsen av ordet kristendom.
1 # Hvilket symbol er det viktigste for kristne? # Korset # Hjulet ~ Hjulet er et symbol i buddhismen.|Davidsstjernen ~ Davidsstjernen hører til jødedommen.|Månesigden ~ Månesigden forbindes med islam. # Korset minner om at Jesus døde og sto opp igjen. # Du ser det ofte på toppen av kirken.
1 # Hva heter bønnen Jesus lærte vennene sine? # Fadervår # Trosbekjennelsen ~ Den sier hva kristne tror på, men den er ikke bønnen fra Jesus.|Julesalmen|Velsignelsen # Bønnen begynner med å snakke til Gud som en far. # Hvordan snakker man til Gud i bønnen?
1 # Hvilken ukedag møtes de fleste kristne i kirken? # Søndag # Fredag ~ Fredag er den store bønnedagen i islam.|Lørdag ~ Fra fredag kveld til lørdag kveld er det sabbat i jødedommen.|Mandag # Bibelen forteller at Jesus sto opp fra de døde en søndag. # Tenk på hvilken dag påskedagen alltid er.
1 # Hva feirer kristne i påsken? # At Jesus sto opp fra de døde # At Jesus ble født i Betlehem ~ Det feires i julen.|At Moses førte folket ut av Egypt ~ Det feirer jødene i pesach.|At Den hellige ånd kom ~ Det feires i pinsen. # Påsken er den største høytiden i kristendommen. # Se for deg den tomme graven.
1 # Hva brukes dette til? # Vann til dåpen # Mat til kirkekaffen|Penger til innsamling|Blomster til bryllup # Døpefonten står ofte nær alteret eller ved inngangen. # Skålen er til noe vått. #  b:kirke?dopefont
2 # Hva betyr **treenigheten**? # Én Gud som Faderen, Sønnen og Den hellige ånd # Tre guder som bestemmer hver sin dag ~ Kristne tror på én Gud, ikke tre.|Tre konger som kom med gaver til Jesus ~ Du tenker kanskje på de vise mennene.|Tre bøker som til sammen er Bibelen # «Tre» og «enighet»: tre som er ett. # Del ordet i to.
2 # Hva skjer i **nattverden**? # Menigheten deler brød og vin # Presten leser en godnatthistorie|Menigheten spiser middag klokka ti|Barna får sove over i kirken # De minnes det siste måltidet Jesus hadde med disiplene, skjærtorsdag. # «Verd» er et gammelt ord for måltid.
2 # Hva kaller vi talen som presten holder om en bibeltekst? # En preken # En salme ~ En salme blir sunget.|Et sakrament ~ Dåp og nattverd er sakramenter.|En velsignelse ~ Velsignelsen er et ønske om at Gud skal passe på alle. # Presten forklarer hva teksten kan bety for folk i dag. # Presten står gjerne på prekestolen.
2 # Hvorfor feirer kristne **jul**? # For at Jesus ble født i Betlehem # For at Jesus ble døpt i elven|For at det er nyttår i kirkeåret ~ Kirkeåret begynner i advent.|For at Jesus kom til Jerusalem # I julen hører kristne om Jesusbarnet i Betlehem. # Hvem ligger i krybben?
2 # Hvor mange sakramenter har de lutherske kirkene? # To, og det er dåp og nattverd # Sju, med ekteskap og skriftemål ~ Det er tallet i den katolske kirken.|Tolv, ett for hver disippel|Ingen, for alt er like hellig # Den norske kirke er en luthersk kirke. Den katolske kirken har sju. # Hva brukes vannet til, og hva brukes brødet til?
2 # Hva var religionen til Jesus selv? # Jødedom # Islam ~ Islam ble til rundt seks hundre år senere.|Hinduisme|Buddhisme # Jesus vokste opp i en jødisk familie, leste i synagogen og feiret jødiske høytider. # Kristendommen fantes ikke ennå. Hvilken religion hadde familien hans?
3 # Hvorfor er påsken viktigere enn julen i kirken? # Oppstandelsen er selve kjernen i kristen tro # Påsken har flere fridager enn julen|Julen er blitt mest til for butikkene|Påsken kommer før julen i kalenderen # Uten påsken ville korset bare vært en trist slutt. Kristne tror at påsken viser at døden ikke vinner. # Hva er det viktigste som skjer, ifølge kristne?
3 # Hva lover **fadderne** når et barn blir døpt? # Å være der for barnet og fortelle om troen # Å bo sammen med barnet til det er voksent|Å betale for konfirmasjonen til barnet|Å velge hvilken jobb barnet skal ha # Fadderne skal følge barnet og hjelpe det å bli kjent med troen. # De er voksne som familien stoler på.
3 # Hva er et **sakrament**? # En ekstra hellig handling # En bok med gamle salmer|Et lite hus ved siden av kirken|En person som regnes som hellig ~ Det kalles en helgen. # Kristne tror at Gud er nær på en egen måte i dåpen og nattverden. # Dåpen er et eksempel. Er dåpen en ting, en person eller noe man gjør?
3 # Hva forteller plakaten at denne menigheten legger vekt på? # Tro, fellesskap og hjelp til dem som trenger det # At bare barn får komme på søndager|At kirken er stengt for ukjente|At man må betale for å bli døpt # Dåp og nattverd er tro, kirkekaffen er fellesskap, og innsamlingen er hjelp til andre. # Finn tre ting som skal skje denne søndagen. # gudstj
3 # Hvorfor finnes det ofte et levende **lys** i dåpen? # Det er tegn på Jesus som verdens lys # Kirkene hadde ikke strøm før i år 2000|Barnet skal lære at ild er farlig|Lyset viser hvor lenge dåpen varer # I Bibelen sier Jesus at han er verdens lys. Familien får gjerne lyset med hjem. # Tenk på hva lys betyr når det er mørkt.
3 # Hva er **trosbekjennelsen**? # En tekst om hva kristne tror # En liste over alle som er døpt|Et brev der man innrømmer en løgn|En sang som bare kor kan synge # Menigheten leser den høyt sammen. Den handler om Faderen, Sønnen og Den hellige ånd. # Å bekjenne betyr å si noe høyt og tydelig.
4 # Se på tabellen. Hva er den **beste** forklaringen? # Mange bruker kirken mest til høytider og familiefester # Folk i bygda er kristne bare om vinteren|Kirken er stengt på vanlige søndager|Alle som kom på julaften, ble døpt da # Tallene viser når folk kommer, ikke hva de tror. For mange er kirken en del av familiefester og tradisjoner. # Hva er spesielt med dagene som har høye tall? # helger
4 # Noen kristne døper babyer, andre venter til man kan velge selv. Hva er grunnen til å **vente**? # At man selv skal kunne si at man tror # At vannet er for kaldt for små barn|At babyer ikke har fått navn ennå|At Bibelen forbyr barn å gå i kirken # Baptister og pinsevenner døper dem som selv ber om det. Andre kirker døper babyer fordi de ser dåpen som en gave fra Gud. # Hva kan ikke en baby gjøre?
4 # Hvorfor blir brød og vin sett på som **symboler** i kirken? # De står for noe mer enn mat, nemlig Jesus # De smaker bedre enn vanlig mat og drikke|De er laget av gull og er svært dyre|De blir bare brukt av barn som leker # Brødet og vinen minner om kroppen og blodet til Jesus. Katolikker tror at Jesus er virkelig til stede i dem. # Et symbol er en ting som står for noe annet.
4 # Hvilken setning er skrevet **nøytralt**, slik en lærebok bør skrive? # Kristne tror at Jesus sto opp fra de døde # Det er bevist at Jesus sto opp fra de døde|Det er tull at Jesus sto opp fra de døde|Alle vet jo at Jesus sto opp fra de døde # Læreboka forteller hva noen tror, uten å si om det er sant eller usant. # Hvilken setning kan både kristne og andre være enige i?
4 # Hvorfor kalles pinsen «kirkens fødselsdag»? # Da begynte disiplene å fortelle andre om Jesus # Jesus ble født på den dagen|Den første kirken i Norge ble bygd da|Paven har fødselsdag i pinsen # Bibelen forteller at Den hellige ånd kom, og at disiplene gikk ut til folk fra mange land. # Hva gjør disiplene etterpå?
5 # Ella sier: «Vi er kristne, men vi går nesten aldri i kirken.» Hva kan du si ut fra dette? # Folk kan leve med troen sin på svært ulike måter # Ella tar feil, for kristne må i kirken hver uke|Ella vet ikke hva ordet kristen betyr|Familien til Ella tror egentlig på noe annet # Tro kan vises i bønn, handlinger, tradisjoner eller fellesskap. Det er Ella selv som vet hva hun mener. # Hvem bestemmer hva Ella tror?
5 # En gjest i en kirke ser at noen går fram til nattverd, mens andre blir sittende. Hva er en rimelig forklaring? # Det er frivillig, og man kan ha ulike grunner # De som sitter, har glemt å betale|De som sitter, er sinte på presten|Bare de med fine klær får gå fram # Folk velger selv. Noen vil heller be stille, og noen er gjester. I noen kirker er nattverden bare for medlemmer. # Må alle gjøre det samme i en gudstjeneste?
5 # Hvilket spørsmål er best for å finne ut hva dåpen **betyr** for en familie? # Hva var viktigst for dere den dagen? # Hvor mange liter vann er det i døpefonten?|Hvilket år ble døpefonten laget av stein?|Hvor mange kaker ble spist etter dåpen? # Fakta om ting er nyttige, men betydningen må du spørre mennesker om. # Hvilket svar ville fortalt om tanker og følelser?
5 # Hvordan henger korset og søndagen sammen? # Begge minner om det som skjedde i påsken # Begge ble bestemt av kong Olav|Begge handler om at Jesus ble født|Begge er eldre enn jødedommen # Korset minner om langfredag, og søndagen om dagen da Jesus sto opp, ifølge Bibelen. # Hva skjedde på langfredag og på påskedag?
5 # En klasse vil lage en utstilling om kristendommen i dag. Hvilket valg gir det **riktigste** bildet? # Å vise flere kirker og flere land # Å vise bare den største kirken i byen|Å vise bare det som sto i en gammel bok|Å vise bare hvordan kirken var i år 1200 # Kristne finnes i alle verdensdeler, og gudstjenester kan ha orgel, trommer, dans eller stillhet. # Er alle kristne like?`,
  T: [{ sp: "Er dette noe kristne tror, eller noe kristne gjør?", kurver: ["Tro", "Praksis"], hva: ["handler om hva kristne tror", "er noe kristne gjør"], hint: "Kan du se det på en video? Da er det praksis. Er det en tanke? Da er det tro.", ting: `0 # Gud har skapt verden
0 # Jesus er Guds sønn
0 # Jesus sto opp fra de døde
0 # Gud tilgir den som angrer
0 # Den hellige ånd er til stede i dag
0 # Det finnes et liv etter døden
0 # Alle mennesker er skapt i Guds bilde # Derfor er alle like mye verdt, mener kristne # 2
1 # å synge salmer
1 # å døpe et barn med vann
1 # å dele brød og vin
1 # å be Fadervår sammen
1 # å tenne lys på en grav
1 # å samle inn penger til dem som trenger det
1 # å gå på gudstjeneste julaften
1 # å faste i ukene før påske # Noen lar være å spise søtsaker eller kjøtt # 2
1 # å gå en pilegrimstur til Nidaros # # 2` }, { utvalg: 3, vekt: 3, sp: "Hvilken høytid hører dette til?", kurver: ["Jul", "Påske", "Pinse", "Advent"], hva: ["hører til jul", "hører til påske", "hører til pinse", "hører til advent"], hint: "Tenk på hva som skjer med Jesus i hver høytid.", ting: `0 # Jesus blir født i Betlehem
0 # Gjeterne får høre nyheten av en engel
0 # De vise mennene kommer med gaver
0 # Krybben, Maria og Josef
1 # Jesus rir inn i Jerusalem på et esel
1 # Det siste måltidet med disiplene
1 # Jesus dør på korset
1 # Kvinnene finner graven tom
1 # Fastetiden går rett før # Fasten varer i 40 dager # 2
2 # Ildtunger og en sterk vind
2 # Den hellige ånd kommer til disiplene
2 # Kirkens fødselsdag
2 # Femti dager etter oppstandelsen # # 2
3 # Fire lys på fire søndager
3 # Ventetid før den store festen
3 # Kirkeåret begynner # # 2
3 # Stjerner henger i vinduene i ukene før jul` }],
  S: `1 # Jesus vokste opp i en jødisk familie. # Jesus vokste opp i en norsk familie.
1 # Kristne tror på én Gud. # Kristne tror på tolv guder.
2 # Påsken er den største høytiden i kristendommen. # Advent er den største høytiden i kristendommen.
2 # I dåpen brukes vann. # I dåpen brukes olje fra oliven og ingenting annet.
3 # Den norske kirke har to sakramenter. # Den norske kirke har tolv sakramenter.
3 # Kirkeåret begynner i advent. # Kirkeåret begynner i påsken.
3 # Fadervår kommer fra Bibelen. # Fadervår ble skrevet av Snorre.
4 # Noen kirker døper bare dem som er store nok til å velge. # Alle kirker døper bare voksne.
4 # Kristne i ulike land feirer gudstjeneste på ulike måter. # Alle gudstjenester i verden er helt like.
5 # Kristus er en tittel som betyr «den salvede». # Kristus er etternavnet til familien i Betlehem.
5 # Søndagen er viktig fordi kristne tror at Jesus sto opp da. # Søndagen er viktig fordi Jesus ble født da.`,
  K: `12 # Sett hendelsene i livet til Jesus i rekkefølge, slik Bibelen forteller. # Jesus blir født i Betlehem|Jesus blir døpt i Jordan|Jesus spiser det siste måltidet|Jesus dør på korset|Graven er tom # Begynn med julen. # Det første hører til julen, de tre siste til påsken.
23 # Sett dagene i påsken i rekkefølge. # Palmesøndag|Skjærtorsdag|Langfredag|Påskedag # Uken begynner med palmegrener. # Palmesøndag kom Jesus til Jerusalem, og påskedag var graven tom.
34 # Sett høytidene i rekkefølge gjennom kirkeåret. # Advent|Jul|Fastetiden|Påske|Pinse # Kirkeåret begynner før jul. # Pinsen kommer femti dager etter påske.
5 # Hvordan ble en liten gruppe til en verdensreligion? Sett i rekkefølge. # Jesus lærer opp disiplene|Disiplene forteller videre i Jerusalem|Menigheter vokser fram i mange byer|Romerriket gjør kristendommen til sin religion|Misjonærer reiser til Norden # Begynn med dem som kjente Jesus. # Romerriket gjorde kristendommen til statsreligion rundt år 380.`,
  L: `1 # Kristne tror at Jesus er [Guds sønn|en romersk keiser]. I [påsken|adventen] feirer de at han sto opp fra de døde.
2 # Når noen blir døpt, brukes det [vann|vin]. I nattverden deler menigheten brød og [vin|vann].
3 # Gud som Faderen, Sønnen og Den hellige ånd kalles [treenigheten|trosbekjennelsen]. Dåp og nattverd er [sakramenter|salmer].
4 # Noen kirker døper [babyer|biskoper], mens andre venter til den som skal døpes, kan [velge selv|lese latin].
5 # Jesus var [jøde|romer], og de første kristne leste de samme hellige tekstene som [jødene|vikingene].`,
  RA: `Bønnen fra Jesus # Fadervår # salme|preken|advent
Tale i kirken # preken # salme|dåp|orgel
Sang i kirken # salme # preken|bønn|kalk
Handling med vann # dåp # nattverd|preken|faste
Brød og vin # nattverd # dåp|pinse|salme
Jesus blir født # jul # påske|pinse|advent
Graven er tom # påskedag # langfredag|julaften|pinse
Jesus dør på korset # langfredag # palmesøndag|påskedag|jul
Femti dager etter påske # pinse # jul|advent|olsok
Fire lys, fire søndager # advent # pinse|påske|faste
Alle i en kirke # menighet # disippel|fadder|biskop
Fulgte Jesus # disippel # keiser|farao|fadder
Beger til vin # kalk # font|oblat|orgel
Skål med dåpsvann # døpefont # kalk|alter|orgel`
});

/* ============================== DE TI BUD OG NESTEKJÆRLIGHET ============================== */
// Budene fortalt kort med egne ord, i den rekkefølgen den lutherske og den katolske kirken bruker
const BUD = [["Du skal ikke ha andre guder", "Gud skal være viktigst", ["Å sette Gud først, og ikke penger eller makt", "Å spørre seg selv: Hva er det aller viktigste for meg?"]], ["Du skal ikke misbruke navnet til Gud", "Snakk med respekt om det som er hellig", ["Tobias bruker navnet til Gud som banneord når han blir sint", "Å spøke stygt med det som er hellig for andre"]], ["Du skal holde hviledagen hellig", "Ta en dag til hvile og ettertanke", ["Familien legger bort jobben én dag i uken", "En sjef vil at alle skal arbeide sju dager i uken, hele året"]], ["Du skal hedre far og mor", "Vis respekt for dem som har tatt vare på deg", ["Nora hjelper den gamle faren sin med å handle", "Å høre på foreldrene, også når man er uenig"]], ["Du skal ikke slå i hjel", "Ta vare på livet", ["Å verne om livet til et annet menneske", "Å redde en som er i ferd med å drukne"]], ["Du skal ikke bryte ekteskapet", "Vær trofast mot den du er gift med", ["To som er gift, holder det de har lovet hverandre", "Å være ærlig og trofast mot ektefellen"]], ["Du skal ikke stjele", "Ta ikke det som er andres", ["Omar finner en lommebok og leverer den", "Noen tar en sykkel som ikke er deres"]], ["Du skal ikke lyve om andre", "Snakk sant om nesten din", ["Et falskt rykte sprer seg i klassechatten", "Å si fra når noen får skylden for noe de ikke har gjort"]], ["Du skal ikke begjære huset til andre", "Vær fornøyd uten å ville ha det naboen har", ["Per tenker hele dagen på det flotte huset til naboen", "Å være misunnelig på eiendommen til en annen"]], ["Du skal ikke begjære menneskene hos andre", "Prøv ikke å ta noen bort fra dem de hører til hos", ["Å prøve å lokke til seg ektefellen til en annen"]]];
const budO = (n, r) => {
  const i = r.hel(0, 8), b = BUD[i], andre = r.trekk(BUD.filter((x, j) => j !== i && j < 9), 3), vis = F.rute("moses", "tavler", { ...ALT, maks: 230 });
  if (n < 3) return { type: "valg", sp: `Hvilket bud passer til denne tanken?\n\n{lilla:${b[1]}}`, fig: vis, svar: b[0], feil: andre.map(x => x[0]), hint: "Si tanken med dine egne ord. Hvilket bud ber om det samme?", losning: `«${b[0]}» er det ${["første", "andre", "tredje", "fjerde", "femte", "sjette", "sjuende", "åttende", "niende"][i]} budet når man teller slik Den norske kirke gjør. Tanken bak er: ${punktum(b[1])}` };
  const s = r.av(b[2]); return { type: "valg", sp: `Hvilket bud handler dette mest om?\n\n{lilla:${s}}`, svar: b[0], feil: andre.map(x => x[0]), hint: "Hva er det som blir tatt vare på eller skadet: liv, eiendom, sannhet, hvile eller løfter?", losning: `«${b[0]}». Tanken bak budet er: ${punktum(b[1])}` };
};
Object.assign(FIG, {
  dobbel: () => F.kilde("Elsk Gud av hele ditt hjerte. Og elsk din neste som deg selv. Alt annet bygger på disse to budene.", { slag: "Fra Bibelen, fritt gjenfortalt", tittel: "Det viktigste budet", hvem: "Jesus, Matteus kapittel 22" }),
  budto: () => F.tabell([["Bud 1 til 3", "Bud 4 til 10"], ["forholdet til Gud", "forholdet mellom mennesker"], ["tro, navn, hviledag", "familie, liv, løfter, eiendom, sannhet"]]),
  fiende: () => F.kilde("Dere har hørt: Elsk nesten din og hat fienden din. Men jeg sier: Elsk fiendene deres.", { slag: "Fra Bibelen, fritt gjenfortalt", tittel: "Fra Bergprekenen", hvem: "Jesus, Matteus kapittel 5" }),
  suppe: () => F.kilde("Hver tirsdag serverer vi varm mat. Ingen spør om du er kristen. Vi spør om du er sulten.", { slag: "nett", tittel: "Suppekveld i kirkekjelleren", tenkt: true })
});
femte({
  id: "kr5-kristenetikk", navn: "Budene og nestekjærlighet", ikon: "🤲", om: "Hva mener kristne er rett og galt, og hvordan prøver de å leve etter det?",
  forklar: () => [
    { t: "Hvordan vet man hva som er rett? Kristne finner hjelp i **Bibelen**. En av de eldste tekstene er *de ti bud*. Bibelen forteller at Moses fikk dem av Gud på Sinai-fjellet, skrevet på to steintavler. Budene er viktige både for jøder og kristne.", f: F.rute("moses", "tavler", { maks: 300 }) },
    { t: "Budene handler om to ting. De tre første er om forholdet til **Gud**. De sju neste er om forholdet mellom **mennesker**: *hedre* foreldrene (vise dem stor respekt), ikke slå i hjel, ikke stjele, ikke lyve om andre og ikke *begjære*. Å begjære er å ønske seg det andre har, så sterkt at det kan skade dem. Kirkene teller budene litt ulikt, men innholdet er det samme.", f: FIG.budto() },
    { t: "En mann spurte Jesus: Hvilket bud er det viktigste? Jesus svarte med to ting: Elsk Gud, og **elsk din neste som deg selv**. Dette kalles *det dobbelte kjærlighetsbudet*. Å elske betyr her ikke å være forelsket. Det betyr å ville den andre godt og *gjøre* noe med det.", f: FIG.dobbel() },
    { t: "Men hvem er **nesten** min? Jesus svarte med en fortelling. En mann ble slått ned ved veien. En prest og en *levitt*, en som arbeidet i tempelet, gikk forbi. Så kom en *samaritan*, en fra et folk som mange så ned på. Han stoppet og hjalp. Han var *barmhjertig*, god mot en som har det vondt. Nesten din er altså den som trenger deg, uansett hvem det er. Trykk på bildene.", f: F.bilde("samaritan", { utforsk: true }) },
    { t: "Kristen etikk handler også om **tilgivelse**. Å gjøre noe som er galt mot Gud eller mennesker, kaller kristne *synd*. I fortellingen om *den bortkomne sønnen* sløser sønnen bort alt han fikk. Likevel løper faren ham i møte. Storebroren blir sint. Han har jobbet hele tiden og synes det er urettferdig. Mange kristne tenker på faren som et bilde på Gud: Man kan alltid komme hjem igjen.", f: F.bilde("bortkomne", { navn: true }) },
    { t: "**I praksis:** Når kirker gir mat til dem som mangler, besøker syke eller tar imot flyktninger, heter det **diakoni**. Det er nestekjærlighet med hendene. I Norge samler tusenvis av konfirmanter inn penger til rent vann hver vår.", f: FIG.suppe() },
    { t: "**Husk:** Kristne er ikke alltid enige om hva som er rett. De leser de samme tekstene, men tolker dem ulikt. **Vanlig feil:** å tro at nestekjærlighet bare gjelder venner. I *Bergprekenen*, en kjent tale, sa Jesus at man til og med skal elske *fiendene* sine. Det er vanskelig, også for kristne." }
  ],
  DEL: [{ g: "123", b: "samaritan", k: "overfalt forbi hjelp herberge", former: ["besk", "hva"], t: { overfalt: "En reisende ligger skadet igjen ved veien.", forbi: "To menn ser hva som har skjedd, men gjør ingenting.", hjelp: "En fremmed stopper og steller sårene.", herberge: "Hjelperen betaler for at den skadde får bli til han er frisk." }, hint: "Følg fortellingen fra begynnelsen: overfall, to som går, en som stopper." }, { g: "123", b: "bortkomne", k: "drar sloser griser hjem", former: ["besk", "hva"], t: { drar: "Sønnen får arven sin og forlater gården.", sloser: "Han bruker opp alt på fest.", griser: "Han er sulten og angrer på det han har gjort.", hjem: "Faren tar imot ham med åpne armer." }, hint: "Følg sønnen fra han reiser til han kommer tilbake." }],
  B: `nestekjærlighet # å ville andre godt og hjelpe dem
neste # et menneske som trenger deg
de ti bud # reglene Moses fikk på Sinai, ifølge Bibelen
diakoni # hjelpearbeidet til kirken
tilgivelse # å la være å holde noe galt imot en annen
å begjære # å ville ha noe så sterkt at det kan skade andre
Bergprekenen # en kjent tale av Jesus om hvordan man bør leve
å hedre # å vise stor respekt
barmhjertig # god og hjelpsom mot en som har det vondt
synd # å gjøre noe som er galt mot Gud eller mennesker
samaritan # en fra et folk som mange så ned på i Bibelens tid
etikk # tanker om hva som er rett og galt`,
  Q: `1 # Hvem fikk de ti bud, ifølge Bibelen? # Moses # Noa ~ Noa bygde arken.|Jesus ~ Jesus snakket om budene, men levde mye senere.|Paulus # Bibelen forteller at Gud ga dem til Moses på Sinai-fjellet. # Den samme personen førte folket ut av Egypt.
1 # Hva stoppet samaritanen for å gjøre? # Å hjelpe en skadet mann # Å spørre om veien til Betlehem|Å selge oljen og vinen sin|Å hvile seg i skyggen # Han steller sårene, løfter mannen opp på eselet og betaler for ham på herberget. # Hva hadde skjedd med mannen ved veien? #  r:samaritan.overfalt
1 # Hva betyr **nestekjærlighet**? # Å ville andre godt og hjelpe dem # Å være forelsket i naboen sin|Å bare være snill mot familien|Å elske den som står foran i køen # Kjærlighet betyr her noe man gjør, ikke bare noe man føler. # Nesten din er den som trenger deg.
1 # Hva gjør faren når den bortkomne sønnen kommer hjem? # Løper ham i møte og lager fest # Låser døra og sier nei|Krever alle pengene tilbake|Ber ham sove hos grisene # Faren er glad for at sønnen lever, og lager fest. # Se på det siste bildet i fortellingen. #  r:bortkomne.hjem
1 # Hva heter hjelpearbeidet til kirken? # Diakoni # Liturgi ~ Liturgi er rekkefølgen i en gudstjeneste.|Geografi|Teologi ~ Teologi er å studere troen. # En som arbeider med dette, heter diakon. # Den som gjør det, heter diakon.
2 # Hvorfor er samaritanen en overraskende helt i fortellingen? # Han kom fra et folk som mange så ned på # Samaritaner var kjent for å være leger|Han var den rikeste mannen i landet|Han var broren til den skadde mannen # De som hørte på Jesus, ventet nok at presten skulle hjelpe. Jesus snudde på det de trodde om andre. # Hva tenkte mange om folket hans?
2 # Hva er **det dobbelte kjærlighetsbudet**? # Elsk Gud, og elsk din neste som deg selv # Elsk både mor og far like mye|Gi to gaver for hver du får|Hjelp dem som har hjulpet deg # Jesus sa at alt annet bygger på dette. # Det er to deler: én om Gud og én om mennesker. # dobbel
2 # Hva kan vi kalle det den bortkomne sønnen får av faren? # Tilgivelse # En straff ~ Sønnen ventet kanskje det, men faren gjorde noe annet.|En regning|En advarsel # Faren holder ikke det gale imot ham. Mange kristne ser faren som et bilde på Gud. # Hva gir du når du ikke lenger er sint for det som skjedde?
2 # Hvem er **nesten** din, ifølge fortellingen? # Den som trenger hjelp # Den som bor i nabohuset|Den som sitter ved siden av deg|Den som har samme tro som deg # Jesus viser at det kan være en helt fremmed, og at det er du som må være en god neste. # Var samaritanen og den skadde mannen venner fra før?
2 # Hvor mange av de ti bud handler om forholdet mellom mennesker, når vi teller som i tabellen? # Sju # To|Tre ~ De tre første handler om Gud.|Alle ti # Bud 4 til 10 handler om familie, liv, løfter, eiendom og sannhet. # Se hvilke tall som står øverst i tabellen. # budto
3 # Å begjære er en følelse. Hvorfor kan det likevel ha fått et eget bud? # Sterk misunnelse kan føre til gale handlinger # Følelser er alltid forbudt i Bibelen|Alle andre bud handler også om følelser|Den som er misunnelig, blir alltid syk # Misunnelse kan vokse og ende i tyveri eller løgn. Budet ber folk stoppe opp tidlig. # Hva kan skje hvis man lar misunnelsen vokse?
3 # «Du skal ikke lyve om andre.» Hvordan kan budet brukes på nettet? # Ikke spre rykter du ikke har sjekket # Ikke skriv meldinger på søndager|Bare skrive til folk i egen familie|Slutt å bruke mobilen for godt # Budet er gammelt, men tanken bak det kan brukes på nye situasjoner. # Hva kan et rykte gjøre med den det handler om?
3 # Hva mener vi med at budene må **tolkes**? # Vi må finne ut hva de betyr i dag # Vi må oversette dem til latin igjen|Vi må lese dem baklengs for å forstå|Vi må bytte dem ut med nye hvert år # Det sto ingenting om mobiltelefoner på tavlene. Folk må tenke over hva meningen er i nye situasjoner. # Fantes alt vi har i dag, for tre tusen år siden?
3 # Hva sier Jesus om fiender i Bergprekenen? # At man skal elske dem, og ikke hate dem # At man skal holde seg langt unna dem|At man skal ta igjen like hardt|At kristne ikke har fiender # Å elske en fiende betyr ikke å like alt den andre gjør. Det betyr å ikke svare på ondt med ondt. # Les den siste setningen i kilden. # fiende
3 # Hva er likheten mellom å gi mat til en sulten og fortellingen om samaritanen? # Begge er nestekjærlighet i praksis # Begge handler om å holde hviledagen|Begge skjer bare i Midtøsten|Begge krever at man er prest # Nestekjærlighet er noe man gjør for en som trenger det. # Hvem får hjelp, og hva må de gi tilbake?
4 # Suppekjøkkenet spør ikke om folk er kristne. Hvilken tanke fra fortellingen om samaritanen passer til det? # Hjelpen gjelder alle, ikke bare dem vi kjenner eller ligner på # Man bør hjelpe fordi noen ser på|Man bør hjelpe bare når det er gratis|Hjelpen gjelder dem som har fortjent den # Samaritanen spurte ikke hvem mannen var. # Hva visste samaritanen om den skadde mannen? # suppe
4 # Den eldste sønnen blir sur fordi faren feirer broren som har sløst bort alt. Hva er han opptatt av? # Rettferdighet # Tilgivelse ~ Det er faren som er mest opptatt av tilgivelse.|Nysgjerrighet|Gjestfrihet # Han har arbeidet hele tiden og synes det er urettferdig. Fortellingen viser at tilgivelse og rettferdighet kan trekke i hver sin retning. # Hva synes han at han selv burde ha fått?
4 # To kristne er uenige om hvordan man best hjelper fattige. Hva er den mest sannsynlige grunnen? # De leser de samme tekstene, men tolker dem ulikt # En av dem har ikke lest Bibelen riktig vei|En av dem kan ikke være kristen på ordentlig|De har hver sin Bibel med helt ulike bud # Begge kan være enige om at man skal hjelpe, men se ulikt på hvordan. # De er enige om målet. Hva er de uenige om?
4 # Mia tilgir en venn, men vil likevel ikke låne bort sykkelen igjen. Er det mulig å gjøre begge deler? # Ja, tilgivelse og tillit er ikke det samme # Nei, den som tilgir, må låne bort alt etterpå|Nei, den som tilgir, må også glemme alt|Ja, for tilgivelse betyr å ta igjen senere # Man kan slutte å være sint og likevel bruke tid på å stole på noen igjen. # Er det å slutte å være sint det samme som å stole på noen?
4 # Hvilket eksempel viser **diakoni**? # En menighet besøker ensomme på sykehjemmet # En menighet kjøper et nytt og større orgel|En prest øver på søndagens preken alene|Et kor vinner en sangkonkurranse i byen # Diakoni er å hjelpe mennesker som trenger det. # Hvem får det bedre av det som blir gjort?
5 # Noen mener at nestekjærlighet er å gi penger. Andre mener det er å bruke tid. Hvilket argument støtter **begge**? # Det er behovet til den andre som avgjør hva som hjelper best # Den som gir mest penger, er alltid den beste|Tid er gratis, og derfor er den ingenting verdt|Man bør bare gi hvis man får noe igjen # Samaritanen brukte både tid, omsorg og penger. Hva som trengs, er ulikt fra gang til gang. # Hva ga samaritanen?
5 # «Elsk din neste **som deg selv**.» Hva kan de tre siste ordene bety? # At du også skal ta vare på deg selv, og ikke bare på andre # At du alltid må komme først i køen|At nesten må være lik deg for å få hjelp|At du bare trenger å hjelpe deg selv # Mange peker på at man ikke skal slite seg helt ut. Du er like mye verdt som nesten din. # Hvor mange mennesker er med i setningen?
5 # Hva er forskjellen på en **lov** i Norge og et **bud** i Bibelen? # Loven gjelder alle i landet, mens budet følges av dem som tror # Loven er frivillig, budet blir alltid straffet av politiet|Loven er skrevet på stein, budet står bare på nettet|Det er ingen forskjell, for begge er laget av Stortinget # Noe er både lov og bud, som å ikke stjele. Men ingen får bot for å arbeide på hviledagen etter bibelske bud. # Hvem har bestemt dem, og hvem må følge dem?
5 # Hvilken innvending mot «elsk fienden din» er et **saklig argument**? # Det kan være farlig hvis den andre fortsetter å skade # Det er teit, for bare teite folk har fiender|Det er feil, for det står i en gammel bok|Det er umulig, for ingen har noen gang prøvd # Et saklig argument gir en grunn som kan diskuteres. Mange kristne svarer at man kan verne seg uten å hevne seg. # Hvilket svar gir en ordentlig grunn?
5 # Hvilket bud og hvilken fortelling handler **begge** om å se bak det første inntrykket? # Ikke lyve om andre, og samaritanen # Holde hviledagen, og Noas ark|Ikke begjære huset til andre, og julenatten|Hedre far og mor, og Daniel i løvehulen # Rykter og fordommer gir et falskt bilde av folk. I fortellingen er det han som ingen ventet noe av, som gjør det rette. # Hvem hadde folk et dårlig bilde av?`,
  T: [{ sp: "Hvilken tanke fra kristen etikk passer best til situasjonen?", kurver: ["Nestekjærlighet", "Tilgivelse", "Ærlighet"], hva: ["viser nestekjærlighet", "viser tilgivelse", "viser ærlighet"], hint: "Handler det om å hjelpe, om å legge noe galt bak seg, eller om å snakke sant?", ting: `0 # Emil deler maten sin med en som har glemt den hjemme
0 # En klasse samler inn klær til en familie på flukt
0 # Å sitte sammen med en som er alene i friminuttet
0 # Naboen måker snø for en som har brukket beinet
0 # Å besøke en syk, selv om man ikke kjenner henne godt # # 2
1 # Amir sier: «Det er greit, vi begynner på nytt»
1 # Søstera di ødela noe, sa unnskyld, og du slipper sinnet
1 # Å ikke ta igjen selv om man har lyst # Mange kristne knytter dette til å gi slipp på hevn # 2
1 # Faren tar imot sønnen som har sløst bort alt
1 # To uvenner gir hverandre hånden etter krangelen
2 # Ida sier at det var hun som knuste ruta
2 # Å fortelle læreren at du fikk ett poeng for mye
2 # Å si nei til å spre et rykte du vet er falskt
2 # Et vitne forteller nøyaktig hva det så
2 # Å rette på en feil som gir deg skryt du ikke har fortjent # # 2` }, { fra: 2, sp: "Handler budet om forholdet til Gud eller om forholdet mellom mennesker?", kurver: ["Til Gud", "Mellom mennesker"], hva: ["er bud om forholdet til Gud", "er bud om forholdet mellom mennesker"], vekt: 2, hint: "De tre første budene handler om Gud. Resten handler om hvordan vi er mot hverandre.", ting: `0 # Du skal ikke ha andre guder
0 # Du skal ikke misbruke navnet til Gud
0 # Du skal holde hviledagen hellig
1 # Du skal hedre far og mor
1 # Du skal ikke slå i hjel
1 # Du skal ikke bryte ekteskapet
1 # Du skal ikke stjele
1 # Du skal ikke lyve om andre
1 # Du skal ikke begjære huset til andre` }],
  S: `1 # Samaritanen hjalp en fremmed. # Samaritanen gikk forbi uten å stoppe.
1 # De ti bud står i Bibelen. # De ti bud står i Grunnloven.
2 # Den bortkomne sønnen fikk komme hjem igjen. # Den bortkomne sønnen fikk aldri komme hjem.
2 # De ti bud er viktige for både jøder og kristne. # De ti bud ble skrevet av Martin Luther.
3 # Diakoni er hjelpearbeid i kirken. # Diakoni er en sang i kirken.
3 # Jesus sa at det finnes to bud som alt annet bygger på. # Jesus sa at budene ikke betyr noe lenger.
4 # Kristne kan være uenige om hvordan budene skal brukes i dag. # Alle kristne er enige om alt som er rett og galt.
4 # Å tilgi er ikke det samme som å si at det var greit. # Å tilgi betyr å si at det gale var helt riktig.
5 # Nestekjærlighet gjelder også fremmede og fiender, sa Jesus. # Nestekjærlighet gjelder bare familie og venner, sa Jesus.
5 # Noen bud ligner på norske lover, og andre gjør det ikke. # Alle de ti bud er norske lover med straff.`,
  K: `12 # Fortell om den barmhjertige samaritan. Sett i rekkefølge. # En mann blir slått ned og ranet|En prest og en levitt går forbi|Samaritanen stopper og steller sårene|Samaritanen betaler på herberget # Hva skjer først på veien? # Jesus fortalte dette for å svare på spørsmålet: Hvem er min neste?
123 # Fortell om den bortkomne sønnen. Sett i rekkefølge. # Sønnen får arven og reiser|Han bruker opp alle pengene|Han passer griser og sulter|Han går hjem og ber om unnskyldning|Faren løper ham i møte # Begynn med avreisen. # Fortellingen handler om å angre og om å bli tilgitt.
45 # En gruppe vil bruke budene på et nytt spørsmål: Er det greit å kopiere andres tegning og si at den er ens egen? Hvordan bør de tenke? # De finner et bud som kan passe|De spør hva som er tanken bak budet|De ser hvem som kan bli skadet|De bestemmer seg og gir en grunn # Hva må de ha funnet før de kan tolke det? # Budene om å ikke stjele og ikke lyve kan passe begge to.`,
  L: `1 # Jesus sa: Elsk din [neste|bil] som deg selv. Den som hjalp mannen ved veien, var en [samaritan|soldat].
2 # Bibelen forteller at [Moses|Noa] fikk de ti bud på et [fjell|skip].
3 # Når kirken gir mat til dem som mangler, heter det [diakoni|treenighet]. Det er [nestekjærlighet|begjær] i praksis.
45 # I fortellingen om den bortkomne sønnen er faren opptatt av [tilgivelse|straff], mens storebroren er opptatt av [rettferdighet|gjestfrihet].`,
  E: [[1, 5, 3, budO]],
  RA: `Hjalp den skadde # samaritanen # presten|levitten|kongen
Fikk de ti bud # Moses # Noa|David|Jona
Fjellet med budene # Sinai # Arafat|Olympos|Dovre
Hjelpearbeid i kirken # diakoni # preken|liturgi|salme
Å legge bak seg det gale # tilgivelse # misunnelse|hevn|begjær
Å vise stor respekt # hedre # begjære|lyve|sløse
Å ville ha andres ting # begjære # hedre|dele|tilgi
Løp sønnen i møte # faren # broren|gjeteren|kongen
Rett og galt # etikk # musikk|botanikk|liturgi
Den som trenger deg # neste # fadder|disippel|biskop
God mot en i nød # barmhjertig # gjerrig|misunnelig|stolt`
});

/* ============================== ISLAM ============================== */
// Muhammed og de andre profetene i islam tegnes aldri. Vi viser steder og ting.
const ISTED = [["Mekka", 21.42, 39.83, "Byen der Kaba står. Muslimer vender seg hit når de ber.", "12345"], ["Medina", 24.47, 39.6, "Hit flyttet Muhammed og vennene hans i 622.", "12345"], ["Jerusalem", 31.78, 35.22, "Byen er hellig for jøder, kristne og muslimer. Her står Al-Aqsa-moskeen.", "12345"], ["Bagdad", 33.31, 44.37, "Rundt år 800 var byen et stort sentrum for vitenskap i den muslimske verden.", "345"], ["Kairo", 30.04, 31.24, "Her ligger Al-Azhar, et av de eldste universitetene i verden.", "345"]];
Object.assign(FIG, {
  ramkal: () => F.tabell([["År", "Ramadan begynte omtrent"], ["2024", "11. mars"], ["2025", "1. mars"], ["2026", "18. februar"]]),
  bonnetid: () => F.tabell([["Bønn", "Når"], ["Fajr", "før sola står opp"], ["Dhuhr", "midt på dagen"], ["Asr", "på ettermiddagen"], ["Maghrib", "rett etter solnedgang"], ["Isha", "om kvelden"]]),
  zakat: () => F.kilde("Den som har penger til overs, gir hvert år en liten del, vanligvis 2,5 prosent av det man har spart. Pengene går til dem som har for lite.", { slag: "nett", tittel: "Hva er zakat?", tenkt: true }),
  gave: () => F.kilde("Et smil til en annen er også en gave.", { slag: "Fra hadith, fritt gjenfortalt", hvem: "et ord som er overlevert etter Muhammed" }),
  sunnisjia: () => F.tabell([["", "Sunni", "Sjia"], ["Hvor mange", "omtrent 85 til 90 prosent", "omtrent 10 til 15 prosent"], ["Etter Muhammed", "lederen kunne velges blant vennene hans", "lederen skulle være fra familien hans"], ["Felles", "Koranen og Mekka", "Koranen og Mekka"]]),
  ulikt: () => F.kilde("Faren min ber fem ganger om dagen. Søsteren min bruker hijab, jeg gjør det ikke. Alle tre faster vi, og alle tre er muslimer.", { slag: "intervju", hvem: "Sana, 17 år", tenkt: true })
});
femte({
  id: "kr5-islam", navn: "Islam", ikon: "☪️", om: "Tro, de fem søylene, moskeen og ulike måter å være muslim på.",
  forklar: () => [
    { t: "Islam er verdens nest største religion, med rundt to milliarder mennesker. En som følger islam, kalles **muslim**. Ordet *islam* betyr å overgi seg til Gud, og det er i slekt med *salam*, som betyr fred. Gud heter **Allah** på arabisk. Kristne som snakker arabisk, bruker det samme ordet.", f: F.symbol("islam", { b: 150 }) },
    { t: "Muslimer tror på **én Gud**, som har sendt mange *profeter*. Noen av dem er Ibrahim (Abraham), Musa (Moses) og Isa (Jesus). Den siste er **Muhammed**, som levde fra ca. 570 til 632. Muslimer flest lager ikke bilder av profetene. Derfor ser du bare stedene her. Trykk på dem.", f: F.bilde("muhammedsteder", { utforsk: true }) },
    { t: "Den hellige boka heter **Koranen**. Muslimer tror at den er Guds egne ord, gitt til Muhammed gjennom engelen Gabriel (Jibril). Den er på arabisk og har 114 kapitler, som kalles *suraer*. Fortellinger om hva Muhammed sa og gjorde, heter **hadith**. De brukes som eksempel for hverdagen, blant annet for hva som er *halal*, tillatt, og hva som er *haram*, forbudt. Svinekjøtt og alkohol er haram.", f: F.rute("helligeboker", "koranen", { maks: 250, alt: "Koranen" }) },
    { t: "Livet som muslim bygger på **de fem søylene**. Trykk på hver av dem, og finn ut: Hvilken gjør man hver dag, hvilken hvert år, og hvilken én gang i livet?", f: F.bilde("femsoyler", { utforsk: true }) },
    { t: "En **moske** er et sted for bønn og fellesskap. Fredag er den store bønnedagen. Mange moskeer har et høyt tårn, en *minaret*. Inne tar alle av seg skoene, og der er det ikke bilder av Gud eller mennesker. I stedet pynter man med mønstre og vakker skrift. Finn nisjen som viser veien til Mekka.", f: F.bilde("moske", { utforsk: true }) },
    { t: "Året følger **månen** og er omtrent 11 dager kortere enn solåret. Derfor flytter høytidene seg. I måneden *ramadan* faster mange fra det lysner til sola går ned. Måltidet når fasten blir brutt om kvelden, heter *iftar*. Måneden slutter med festen *id al-fitr*. *Id al-adha* feires når pilegrimene er i Mekka.", f: FIG.ramkal() },
    { t: "**Mangfold:** Omtrent ni av ti muslimer er *sunni*, og de fleste andre er *sjia*. De ble delt i en strid om hvem som skulle lede etter Muhammed. Muslimer bor over hele verden, og Indonesia er et av landene med flest. **Vanlig feil:** å tro at alle muslimer er arabere, eller at alle kler seg og lever likt.", f: FIG.ulikt() }
  ],
  DEL: [{ g: "12", b: "femsoyler", k: "tro bonn almisse faste ferd" }, { g: "1234", b: "moske", k: "mihrab minbar imam vask koran tider teppe" }, { g: "23", b: "bonn", k: "loft staa boye kne sitte fred", former: ["besk", "hva"] }, { g: "45", b: "hajj", k: "kaba mina arafat klaer" }],
  B: `Koranen # den hellige boka i islam
Allah # det arabiske ordet for Gud
profet # en som bringer budskap fra Gud
moske # stedet der muslimer ber sammen
imam # den som leder bønnen
zakat # å gi en del av pengene sine til dem som har lite
ramadan # måneden da mange muslimer faster om dagen
hajj # reisen til Mekka
hadith # fortellinger om det Muhammed sa og gjorde
Kaba # den kubeformede bygningen i Mekka
sunni # den største retningen i islam
sjia # den nest største retningen i islam
iftar # måltidet når fasten blir brutt
halal # det som er tillatt i islam
sura # et kapittel i Koranen`,
  Q: `1 # Hva heter den hellige boka i islam? # Koranen # Toraen ~ Toraen er den viktigste delen av jødenes Bibel.|Bibelen ~ Bibelen er den hellige boka til kristne.|Tripitaka ~ Tripitaka er en samling buddhistiske tekster. # Koranen er på arabisk, og mange lærer deler av den utenat. # Navnet begynner på K.
1 # Hvilken by vender muslimer seg mot når de ber? # Mekka # Roma ~ Paven bor i Roma, og han leder den katolske kirken.|Medina ~ Medina er også hellig, men bønneretningen er en annen.|Kairo # I Mekka står Kaba. Retningen heter qibla. # Det er byen der Kaba står.
1 # Hvor mange søyler bygger livet som muslim på? # Fem # Tre|Sju|Ti ~ Det er ti bud i Bibelen. # Trosbekjennelse, bønn, almisse, faste og pilegrimsferd. # Like mange som fingrene på en hånd.
1 # Hva tar man av seg før man går inn på teppet i en moske? # Skoene # Vottene|Klokka|Brillene # Teppet skal være rent, for når man ber, legger man panna mot det. # Hva kan være skittent etter en tur ute?
1 # Hvilken dag er den store bønnedagen i islam? # Fredag # Søndag ~ Søndag er den viktigste dagen for de fleste kristne.|Lørdag ~ Lørdag er hviledag i jødedommen.|Onsdag # Fredag midt på dagen samles mange i moskeen og hører en tale. # Den kommer rett før helgen.
2 # Hva er **ramadan**? # Måneden da mange faster # Måltidet når fasten er slutt ~ Måltidet når fasten brytes, heter iftar.|Boka man leser høyt fra i moskeen|Reisen til Mekka én gang i livet ~ Den reisen heter hajj. # Fra det lysner til sola går ned, spiser og drikker man ikke. Små barn, syke og gravide trenger ikke faste. # Det varer i omtrent tretti dager.
2 # Hvorfor er det ikke bilder av Muhammed i Stjernereisen? # Det er vanlig i islam å ikke avbilde ham # Ingen vet hvem Muhammed var eller hvor han bodde|Det fantes ikke farger på den tiden han levde|Det er for vanskelig å tegne folk fra gammel tid # Det handler om respekt, og om at bare Gud skal tilbes. Derfor viser vi stedene i stedet. # Hva kan folk komme til å gjøre med et bilde av en viktig person?
2 # Hva er **zakat**? # Å gi en del av pengene sine til fattige # Å be fem ganger om dagen, på faste tider ~ Den søylen heter salat.|Å faste i en hel måned hvert år ~ Den søylen heter saum.|Å si høyt at man tror på én Gud ~ Det er trosbekjennelsen, shahada. # Zakat er en av de fem søylene. For mange handler den om rettferdighet: Det du eier, er noe Gud har latt deg låne. # Les kilden. Hvor havner pengene? # zakat
2 # Hvorfor er det vaskeplasser i moskeen? # Man vasker seg før man ber # Man vasker klærne sine på fredager|Man fyller vannflasker til hajj|Barna skal ha et sted å leke # Å vaske seg er en måte å gjøre seg klar på, både for kroppen og tankene. # Hva gjør du før du skal gjøre noe viktig?
2 # Hva feirer muslimer med festen **id al-fitr**? # At fastemåneden er over # At ramadan snart begynner|At Muhammed kom til Medina|At det er nyttår i kalenderen # Da spiser man god mat, får gaver og nye klær og besøker familien. # Festen kommer rett etter noe som har vart i en måned.
2 # Hva betyr ordet **halal**? # Tillatt # Forbudt ~ Det motsatte av halal er haram.|Hellig|Vakkert # Halal brukes ofte om mat, men gjelder også andre handlinger. # Mat som er halal, kan muslimer spise.
3 # Se på tabellen. Hvorfor begynner ramadan stadig tidligere? # Kalenderen følger månen og ikke sola # Imamene stemmer over datoen hvert år|Folk vil helst faste når det er kaldt ute|Klokka blir stilt en time hver vår # Tolv månemåneder er omtrent 354 dager. Da kommer ramadan 10 til 12 dager tidligere hvert år. # Hvor mange dager er det mellom datoene fra år til år? # ramkal
3 # Hvorfor er året 622 viktig i islam? # Muhammed dro fra Mekka til Medina # Muhammed ble født i byen Mekka ~ Han ble født rundt 570.|Koranen ble trykt for første gang|Den første moskeen i Europa ble bygd # Reisen heter hijra, og den islamske kalenderen teller årene fra den. # Tenk på reisen mellom to byer.
3 # Hva er **hadith**? # Fortellinger om ord og handlinger fra Muhammed # Kapitler i Koranen, og det er 114 av dem ~ De heter suraer.|Hellige steder i Mekka som pilegrimer besøker|Regler for hvordan en moske skal bygges # Muslimer bruker hadith som hjelp til å forstå Koranen og til å vite hvordan man bør leve. # Hvem handler de om?
3 # Hvorfor er det mønstre og skrift i stedet for bilder i moskeer? # Man vil ikke at noen skal tilbe et bilde # Man hadde ikke råd til malere før i tiden|Bilder var ikke oppfunnet i Arabia|Mønstre er billigere å vaske enn bilder # Bare Gud skal tilbes. Derfor har muslimske kunstnere utviklet noen av de vakreste mønstrene i verden. # Hvem er det eneste muslimer skal tilbe?
3 # Alle menn bærer de samme enkle, hvite klærne på hajj. Hva er tanken? # At alle er like for Gud # At klærne skal vise hvem som er rikest|At hvitt er det eneste stoffet i Mekka|At det skal bli lettere å ta bilder # En konge og en bonde ser like ut. Kvinner bruker vanlige, enkle klær. # Kan du se hvem som er rik når alle har like klær?
3 # Hvem kan la være å faste i ramadan? # Små barn, syke og gravide # Bare dem som er imam i en moske|Alle som bor nord for Mekka|Dem som liker mat veldig godt # Fasten skal ikke skade noen. Den som er syk, kan faste senere eller gi mat til fattige i stedet. # Hvem kan det være farlig for?
4 # Hva er uenigheten som først delte muslimene i **sunni** og **sjia**? # Hvem som skulle lede etter Muhammed # Hvilket språk Koranen skulle skrives på|Hvor mange guder det finnes|Hvilken by man skulle be mot # I dag er det også noen forskjeller i høytider og bønn. Men begge har Koranen, de fem søylene og Mekka felles. # Se på raden «Etter Muhammed» i tabellen. # sunnisjia
4 # «Et smil til en annen er også en gave.» Hvilken av de fem søylene ligner tanken mest på? # Almissen, zakat # Fasten, saum|Pilegrimsferden, hajj|Trosbekjennelsen, shahada # Zakat er å gi penger. Men muslimer kaller også vennlighet og hjelp for gaver (sadaqa). # Hvilken søyle handler om å gi? # gave
4 # Hva er likt når muslimer og kristne snakker om Jesus? # Begge mener han var viktig og brakte et budskap # Begge mener han var Guds sønn ~ Det tror kristne, men i islam er han profet og ikke Guds sønn.|Begge mener han skrev Koranen|Begge mener han levde i Mekka # I islam heter han Isa og er en av de store profetene. Kristne tror at han er Guds sønn. Der er de to religionene ulike. # Finn det som begge kan være enige i.
4 # En elev sier: «Alle muslimer er arabere.» Hva er det beste svaret? # De fleste muslimer bor utenfor de arabiske landene # Det stemmer, for Koranen er skrevet på arabisk|Det stemmer, for Mekka ligger i et arabisk land|Nei, for ingen arabere er muslimer i dag # Indonesia, Pakistan, India og Bangladesh har veldig mange muslimer. Og noen arabere er kristne. # Finnes det muslimer i Asia, Afrika og Norge?
4 # Hvordan kan **fasten** være noe mer enn å la være å spise? # Man øver på tålmodighet og tenker på fattige # Man sover hele dagen og spiser om natta|Man får fri fra alle pliktene sine|Man sparer penger til en ny telefon # Mange prøver også å la være å krangle og baksnakke. De leser mer og gir mer til andre. # Hvem er sulten uten å ha valgt det?
5 # I Tromsø går sola ikke ned midt på sommeren. Hvordan har muslimer der **løst** det når ramadan kommer da? # De kan følge tidene i Mekka eller en annen by # De slutter helt å være muslimer om sommeren|De flytter ramadan til en måned de selv velger|De faster fra mai til august uten å spise # Lærde har diskutert dette og gitt råd. Det viser at regler må tolkes når de brukes på nye steder. # Hva gjør du når en regel er laget et sted der dagen er annerledes?
5 # Sana og familien hennes lever ulikt som muslimer. Hva viser intervjuet **best**? # At det er mangfold innenfor en religion # At bare faren i familien er en ordentlig muslim|At reglene i islam er blitt avskaffet|At søsken alltid er uenige om alt # Alle tre kaller seg muslimer, men de velger ulikt. Slik er det i alle religioner. # Hva har de tre felles, og hva er ulikt? # ulikt
5 # Hvilken setning er **både** riktig og respektfull? # Mange muslimer ber fem ganger om dagen # Alle muslimer ber fem ganger om dagen|Muslimer må dessverre be hele tiden|Muslimer ber fordi de blir tvunget # «Mange» er mer presist enn «alle», og setningen dømmer ikke. # Ett lite ord kan gjøre en setning riktig eller gal.
5 # Hva har de fem bønnene og kirkeklokkene **til felles**? # Begge deler dagen inn og minner om Gud # Begge ble oppfunnet i Norge på 1000-tallet|Begge blir brukt bare når noen er døde|Begge er forbudt etter klokka åtte # Religiøse vaner gir ofte rytme til dagen, uken og året. # Tenk på hva som skjer når klokkene ringer.
5 # Rundt år 800 var Bagdad et stort sentrum for matematikk og stjernekunnskap. Hvorfor var det nyttig for muslimer å regne på sola og månen? # De måtte finne bønnetider og retningen mot Mekka # De ville bevise at det fantes flere guder|De trengte det for å lage større pyramider|De ville slippe å faste så lenge om sommeren # Ordet algebra kommer fra arabisk. Tallene vi bruker, kom til Europa fra India gjennom den arabiske verden. # Hva må man vite før hver bønn?`,
  T: [{ sp: "Hvilken av de fem søylene hører dette til?", kurver: ["Trosbekjennelsen", "Bønnen", "Almissen", "Fasten", "Pilegrimsferden"], utvalg: 3, hva: ["hører til trosbekjennelsen", "hører til bønnen", "hører til almissen", "hører til fasten", "hører til pilegrimsferden"], hint: "Si det, be, gi, la være å spise, reise.", ting: `0 # «Det finnes ingen gud uten Gud»
0 # Shahada # # 2
0 # Ordene som blir hvisket i øret til en nyfødt # Mange familier hvisker bønneropet, der trosbekjennelsen er med # 2
0 # «Muhammed er Guds sendebud»
1 # Å vende seg mot Mekka fem ganger om dagen
1 # Å vaske hender og føtter først
1 # Salat # # 2
1 # Å legge panna mot teppet
2 # Å gi en del av det man har spart
2 # Zakat # # 2
2 # Penger til dem som har for lite
3 # Å ikke spise før sola har gått ned
3 # Ramadan
3 # Å bryte med dadler og vann
3 # Saum # # 2
4 # Å gå sju ganger rundt Kaba
4 # Hajj
4 # Reisen man bør gjøre én gang i livet
4 # Å stå og be på sletten Arafat # # 2` }, { fra: 2, vekt: 3, sp: "Er dette tro, praksis eller en hellig tekst?", kurver: ["Tro", "Praksis", "Tekst"], hva: ["er noe muslimer tror", "er noe muslimer gjør", "handler om tekster"], hint: "En tanke, en handling eller noe skrevet?", ting: `0 # Det finnes bare én Gud
0 # Muhammed er den siste profeten
0 # Gud har skapt alt som finnes
0 # Det er en dommedag etter dette livet # # 2
1 # å be sammen på fredager
1 # å feire id med familien
1 # å faste i ramadan
1 # å ta av seg skoene i moskeen
2 # Koranen
2 # hadith
2 # en sura # # 1
2 # et vers fra Koranen skrevet med vakre bokstaver # Slik skrift heter kalligrafi # 2` }],
  S: `1 # Muslimer tror på én Gud. # Muslimer tror på mange guder.
1 # Koranen er skrevet på arabisk. # Koranen er skrevet på latin.
2 # Muhammed vokste opp i Mekka. # Muhammed vokste opp i Roma.
2 # Allah er det arabiske ordet for Gud. # Allah er navnet på en by i Arabia.
3 # Den islamske kalenderen følger månen. # Den islamske kalenderen begynner i advent.
3 # Moses og Jesus er profeter også i islam. # Moses og Jesus er ikke nevnt i Koranen.
4 # De fleste muslimer er sunni. # De fleste muslimer er sjia.
4 # Både sunni og sjia leser Koranen. # Sunni og sjia har hver sin Koran med ulike ord.
4 # Syke og gravide trenger ikke faste. # Alle må faste, også små barn og syke.
5 # Indonesia har flere muslimer enn Saudi-Arabia. # Saudi-Arabia har flest muslimer i verden.
5 # Muslimer er uenige om noen av reglene for klær. # Alle muslimske kvinner må bruke hijab i Norge.`,
  K: `12 # Sett bønnene i rekkefølge gjennom dagen. # Fajr, før sola står opp|Dhuhr, midt på dagen|Asr, på ettermiddagen|Maghrib, etter solnedgang|Isha, om kvelden # Følg sola over himmelen. # Tidene flytter seg gjennom året fordi de følger sola.
23 # Hva gjør en familie en dag i ramadan? Sett i rekkefølge. # Spiser frokost før det lysner|Faster hele dagen|Ser at sola går ned|Bryter fasten med dadler og vann|Spiser varm mat sammen # Dagen begynner i mørket. # Måltidet før det lysner heter suhur, og det etter solnedgang heter iftar.
345 # Sett hendelsene fra islams historie i rekkefølge. # Muhammed blir født i Mekka|Muhammed får de første ordene i hulen Hira|Muhammed drar til Medina|Muslimene blir uenige om hvem som skal lede|Bagdad blir et sentrum for vitenskap # Hulen kommer før reisen. # Født ca. 570, de første ordene ca. 610, Medina i 622, død i 632.`,
  L: `1 # En som følger islam, kalles [muslim|disippel]. Stedet der man ber sammen, heter [moske|kloster].
2 # I [ramadan|advent] faster mange fra det lysner til [solnedgang|midnatt]. Måltidet da heter [iftar|nattverd].
3 # I [622|1030] dro Muhammed fra Mekka til [Medina|Jerusalem]. Derfra teller den [islamske|kristne] kalenderen årene sine.
4 # De fleste muslimer er [sunni|sjia]. Både sunni og sjia leser [Koranen|Toraen] og ber mot [Mekka|Kairo].
5 # Fordi månekalenderen er [kortere|lengre] enn solåret, kommer ramadan [tidligere|senere] for hvert år.`,
  E: [[1, 5, 1.5, (n, r) => stedO("midtosten", ISTED, n, r)]],
  RA: `Hellig bok i islam # Koranen # Toraen|Bibelen|Vedaene
Bønneretningen # Mekka # Medina|Roma|Kairo
Leder bønnen # imam # rabbiner|prest|munk
Fastemåneden # ramadan # hajj|advent|zakat
Reisen til Mekka # hajj # salat|zakat|sura
Gave til fattige # zakat # hajj|salat|iftar
Bønn på arabisk # salat # zakat|hajj|sura
Kapittel i Koranen # sura # hadith|minbar|salme
Bryter fasten # iftar # hajj|suhur|sura
Tillatt # halal # haram|kosher|hijra
Største retning # sunni # sjia|baptist|teravada
Året for hijra # 622 # 570|632|1030
Nisjen mot Mekka # mihrab # minaret|minbar|kuppel
Det høye tårnet # minaret # mihrab|minbar|Kaba`
});

/* ============================== JØDEDOM ============================== */
Object.assign(FIG, {
  tanakh: () => F.tabell([["Del", "Hva den handler om"], ["Toraen", "de fem Mosebøkene, med fortellinger og bud"], ["Profetene", "hvordan det gikk med folket, og hva profetene sa"], ["Skriftene", "salmer, ordspråk og fortellinger"]]),
  sjema: () => F.kilde("Hør, Israel! Herren er vår Gud, Herren er én.", { slag: "Bønn", tittel: "Sjema", hvem: "fra 5. Mosebok, blir bedt morgen og kveld" }),
  hillel: () => F.kilde("Det du selv hater, skal du ikke gjøre mot andre. Dette er hele Toraen. Resten er forklaring. Gå og lær!", { slag: "Fra Talmud, fritt gjenfortalt", hvem: "rabbineren Hillel", naar: "for rundt 2000 år siden" }),
  jodetid: () => F.tidslinje([[-586, "Tempelet blir ødelagt"], [70, "Det andre tempelet blir ødelagt"], [1851, "Jøder får komme til Norge"]]),
  retning: () => F.tabell([["Retning", "Kjennetegn"], ["Ortodoks", "følger reglene nøye, og kvinner og menn sitter hver for seg"], ["Konservativ", "holder på mye, men gjør noen endringer"], ["Reform", "tilpasser reglene til tiden, og kvinner kan være rabbinere"]]),
  sabbatven: () => F.kilde("På sabbaten legger vi bort mobilen. Først savnet jeg den. Nå er det den beste kvelden i uken.", { slag: "intervju", hvem: "Daniel, 12 år", tenkt: true })
});
femte({
  id: "kr5-jodedom", navn: "Jødedom", ikon: "✡️", om: "Pakten, Toraen, sabbaten og synagogen i en av verdens eldste levende religioner.",
  forklar: () => [
    { t: "Jødedommen er omtrent tre tusen år gammel. Den er liten, med rundt 16 millioner mennesker, men den har betydd mye: Både kristendommen og islam bygger på fortellinger herfra. Å være **jøde** kan handle om *tro*, men også om *folk*, familie og tradisjoner. Noen jøder tror ikke på Gud, men er stolte av å være jøder. Symbolet er *davidsstjernen*, med seks takker.", f: F.symbol("jodedom", { b: 150 }) },
    { t: "Jøder tror på **én Gud**. Et viktig ord er **pakt**, som betyr avtale. I Toraen fortelles det at Gud lovet Abraham et stort folk og et land. Senere førte Moses folket ut av slaveriet i Egypt og fikk *budene*. Folkets del av avtalen er å leve etter dem. Trykk på bildene.", f: F.bilde("moses", { utforsk: true }) },
    { t: "Den jødiske bibelen heter **Tanakh** og har tre deler. Den viktigste er **Toraen**. Den er skrevet for hånd på en rull, på hebraisk. I *Talmud* har lærde rabbinere samlet diskusjoner om hva budene betyr. Å stille spørsmål og diskutere er en viktig del av jødedommen!", f: FIG.tanakh() },
    { t: "I **synagogen** ber og lærer man sammen. En *rabbiner* er lærer og veileder. Mange menn har *kippa* på hodet, et lite, rundt hodeplagg. Skapet med Toraen står på veggen som vender mot Jerusalem. Trykk deg rundt. Finner du lyset som alltid brenner?", f: F.bilde("synagoge", { utforsk: true }) },
    { t: "Hver uke har en høytid: **sabbaten** (sjabbat). Den varer fra solnedgang fredag til det er tre stjerner på himmelen lørdag. Familien samles, tenner lys og spiser *challa*, et flettet brød. På sabbaten skal man hvile, slik Gud hvilte på den sjuende dagen i skapelsesfortellingen.", f: F.bilde("sabbat", { navn: true }) },
    { t: "Høytidene minner om historien. I **pesach** spiser familien et måltid der hver matrett forteller om flukten fra Egypt. **Hanukka** er lysfesten. På *rosh hashana* feirer man nyttår og blåser i *sjofar*, et horn fra en sauebukk. På *jom kippur* faster man og ber om tilgivelse.", f: F.bilde("pesach", { utforsk: true }) },
    { t: "**Historien:** Tempelet i Jerusalem ble ødelagt to ganger, i 586 f.Kr. og i år 70. Etterpå bodde de fleste jøder spredt i mange land. I **1814** sa Grunnloven at jøder ikke fikk komme inn i Norge. Forbudet ble fjernet i **1851**, og i 1920 åpnet synagogen som er i bruk i Oslo i dag. I **1942**, under andre verdenskrig, ble jødene i Norge arrestert, og mange ble drept i Auschwitz. Staten Israel ble opprettet i 1948.", f: FIG.jodetid() },
    { t: "**Mangfold:** Noen jøder følger reglene nøye, blant annet om *kosher* mat og hviledag. Andre har tilpasset reglene til vår tid. Når en gutt er 13 år, har han *bar mitsva* og regnes som voksen i troen. Jenter har *bat mitsva* når de er 12 eller 13. **Vanlig feil:** å tro at alle jøder bor i Israel eller mener det samme. Over halvparten bor i andre land, og jøder er like ulike som alle andre.", f: FIG.retning() }
  ],
  DEL: [{ g: "123", b: "synagoge", k: "lys skap menora bima tora forheng" }, { g: "1234", b: "pesach", k: "bein egg maror karpas charoset matse" }, { g: "23", b: "sabbat", k: "lys vin brod stjerner" }, { g: "1245", b: "moses", k: "siv busk havet tavler", former: ["besk", "hva"], t: { siv: "Moren legger babyen ut på elven for å redde ham.", busk: "Gud taler til Moses fra noe som brenner uten å bli borte.", havet: "Folket flykter fra Egypt og kommer tørrskodd over.", tavler: "Budene blir gitt på et fjell." } }],
  H: [[-586, "Tempelet i Jerusalem blir ødelagt", "Babylonerne ødelegger det første tempelet i Jerusalem"], [70, "Romerne ødelegger det andre tempelet", "Romerne ødelegger det andre tempelet i Jerusalem. Bare en mur står igjen"], [1814, "Grunnloven stenger jøder ute", "Den nye Grunnloven i Norge sier at jøder ikke får komme inn i landet"], [1851, "Jøder får komme til Norge", "Stortinget fjerner forbudet, og jøder får lov til å bo i Norge"], [1920, "Synagoge i Oslo", "Det mosaiske trossamfund åpner synagogen i Oslo som er i bruk i dag"], [1942, "Jødene i Norge blir arrestert", "Jødene i Norge blir arrestert, og mange blir sendt til Auschwitz"], [1948, "Staten Israel blir opprettet", "Staten Israel blir opprettet, tre år etter andre verdenskrig"]],
  B: `Toraen # de fem Mosebøkene
Tanakh # den jødiske bibelen
synagoge # huset der jøder ber og lærer sammen
rabbiner # lærer og veileder for en jødisk menighet
sabbat # hviledagen fra fredag kveld til lørdag kveld
pakt # en avtale mellom Gud og folket
kosher # mat som er tillatt etter jødiske regler
pesach # høytid til minne om flukten fra Egypt
hanukka # lysfesten som varer i åtte dager
kippa # lite, rundt hodeplagg som mange jødiske menn bruker
Talmud # bøker der lærde diskuterer hva budene betyr
hebraisk # språket Toraen er skrevet på
menora # lysestake med sju armer
jom kippur # dagen for faste og tilgivelse
sjofar # horn som blir blåst ved nyttår`,
  Q: `1 # Hva heter huset der jøder samles for å be og lære? # Synagoge # Moske ~ I en moske ber muslimer.|Kirke ~ En kirke er for kristne.|Tempel ~ Jødene hadde et tempel i Jerusalem, men det ble ødelagt i år 70. # Ordet synagoge er gresk og betyr «samling». # Tegningen med toraskapet viser et slikt hus.
1 # Hva heter de fem Mosebøkene hos jødene? # Toraen # Koranen ~ Koranen er den hellige boka i islam.|Salmene|Talmud ~ Talmud er diskusjoner om hva budene betyr. # Toraen betyr «lære» eller «veiledning». # Den er skrevet på en lang rull.
1 # Når begynner **sabbaten**? # Fredag ved solnedgang # Lørdag morgen ~ Da er sabbaten allerede i gang.|Søndag klokka elleve|Mandag etter skolen # I den jødiske kalenderen begynner en ny dag når sola går ned. # Da tennes det to lys. Hva slags lys er det ute da?
1 # Hvilket symbol er dette? # Davidsstjernen # Korset ~ Korset er symbolet på kristendommen.|Lærens hjul ~ Det hører til buddhismen.|Månesigden # Stjernen har seks spisser. På hebraisk heter den Davids skjold. # Den har navn etter en konge. #  s:jodedom
1 # Hvem førte israelittene ut av Egypt, ifølge Toraen? # Moses # Noa ~ Noa bygde arken.|Abraham ~ Abraham levde lenge før, og var den første som fikk løftet fra Gud.|David ~ David ble konge mye senere. # Fortellingen leses høyt hvert år i pesach. # Han fikk også budene.
1 # Hvor mange armer har en menora? # Sju # Fem|Ni ~ Ni armer har lysestaken i hanukka.|Tolv # Menoraen minner om lysestaken i tempelet. # Like mange som dagene i en uke. # s:menora
2 # Hva betyr det at jødene har en **pakt** med Gud? # At de har en avtale med løfter # At de har kjøpt noe av Gud|At bare prester får snakke med Gud|At alle må flytte til Egypt # Gud lover å være med folket, og folket lover å følge budene. # Pakt er et gammelt ord for avtale.
2 # Hva minner **pesach** om? # At folket ble fritt fra slaveriet # At verden ble skapt på sju dager ~ Det er sabbaten som minner om det.|At oljen brant i åtte dager ~ Det hører til hanukka.|At Toraen ble skrevet ferdig # Pesach feires om våren. Barna stiller spørsmål, og de voksne forteller. # Tenk på Moses og Egypt.
2 # Hvorfor spiser man **usyret** brød i pesach? # Folket rakk ikke å vente på at deigen hevet # Gjær var ikke oppfunnet i Egypt|Usyret brød smaker søtere enn annet brød|Det var det eneste farao likte # Matse minner om at de måtte skynde seg ut av Egypt. # De hadde det veldig travelt.
2 # Hvor lenge varer **hanukka**? # Åtte dager # Én dag|Fire uker ~ Det er adventstiden i kirken.|Førti dager ~ Så lenge varer fastetiden før påske. # Hver kveld tennes ett lys til, til minne om oljen som varte så lenge. # Tell lysene, uten tjenerlyset. # b:hanukka
2 # Hva er en **rabbiner**? # En lærer og veileder # En konge i Det gamle Israel|En jødisk bakerbutikk|Et horn som blåses ved nyttår ~ Det heter sjofar. # Rabbineren kan mye om Toraen og hjelper folk å forstå den. # Ordet betyr omtrent «min lærer».
2 # Hva betyr det at maten er **kosher**? # Den følger de jødiske matreglene # Den er laget til en bursdag|Den er sterkt krydret|Den er spist på en lørdag # Svinekjøtt og skalldyr er ikke kosher, og kjøtt og melk holdes hver for seg. # Muslimer har et lignende ord: halal.
3 # Hvorfor skal toraskapet stå på veggen mot Jerusalem? # Der sto tempelet # Der er det alltid best lys|Der bodde Moses som barn|Der blir alle torarullene skrevet # Tempelet var det helligste stedet. En del av muren rundt det står ennå, og mange ber der. # Hva lå i Jerusalem før år 70?
3 # Hvorfor tror du **spørsmål** er viktige i jødedommen? # Man lærer ved å diskutere tekstene # Ingen har lov til å vite svarene|Tekstene er uten mening for folk flest|Bare barn får lese i Toraen # I Talmud står flere meninger side om side, også de som tapte diskusjonen. # Hva gjør de lærde i Talmud?
3 # Hva handler bønnen **Sjema** om? # At det bare finnes én Gud # At man skal feire jul|At farao var en god konge|At Moses var Guds sønn # Sjema betyr «hør». Mange jøder ber den morgen og kveld, og foreldre leser den for barna ved leggetid. # Se på det siste ordet i kilden. # sjema
3 # Hva er **bar mitsva**? # Dagen en gutt på 13 år blir religiøst voksen # Dagen da en nyfødt gutt får navnet sitt|En fest når noen flytter til Jerusalem|Et måltid man spiser på sabbaten # Navnet betyr «budets sønn». For jenter heter det bat mitsva, som betyr «budets datter». # Bar betyr sønn, og mitsva betyr bud.
3 # Hva betyr det å si at jødene er både en **religion** og et **folk**? # Noen er jøder uten å være religiøse # Alle jøder må bo i det samme landet|Ingen kan være jøde uten å gå i synagogen|Religionen er bare for dem som er født i Israel # Man kan kjenne seg som jøde gjennom familie, historie, mat og språk. # Kan man være med i et folk uten å tro det samme?
3 # Hva gjør mange jøder på **jom kippur**? # Faster og ber om tilgivelse # Kler seg ut og lager mye bråk ~ Det hører til festen purim.|Tenner åtte lys i vinduet ~ Det hører til hanukka.|Bygger en hytte med tak av greiner ~ Det hører til sukkot, løvhyttefesten. # Man ber også mennesker om unnskyldning. Det er den mest alvorlige dagen i året. # Navnet betyr «forsoningsdagen».
4 # Rabbineren Hillel ble bedt om å forklare hele Toraen mens spørreren sto på ett bein. Hva la han vekt på? # Hvordan vi er mot andre # Hvordan man skal balansere lenge|Hvilke dager man skal faste|Hvor mange bud det finnes i alt # Tanken ligner den gylne regel, som du også finner hos Jesus og i mange andre religioner. # Hva er det første han sier? # hillel
4 # Hva er den viktigste forskjellen på hvordan ortodokse jøder og reformjøder ser på reglene? # Om reglene kan endres med tiden # Om det finnes én eller flere guder|Om Toraen er en viktig bok|Om Moses var jøde eller egypter # Begge har Toraen og høytidene. De er uenige om hvor mye som skal tilpasses. # Se etter ordet «tilpasser» i tabellen. # retning
4 # Daniel legger bort mobilen på sabbaten. Hvordan kan en gammel regel om å ikke arbeide føre til det? # Regelen tolkes på nytt når det kommer nye ting # Mobiler blir nevnt flere ganger i Toraen|Mobilen virker ikke etter solnedgang|Rabbineren eier alle mobilene i byen # Noen jøder regner strøm som en slags ild, og det er ikke lov å tenne ild på sabbaten. Andre bruker mobilen som vanlig. # Fantes mobiler da regelen ble til? # sabbatven
4 # Hvilken oversikt viser riktig **sammenheng** mellom tre religioner? # Alle tre har fortellinger om Abraham # Alle tre har Koranen som hellig bok|Alle tre regner Jesus som Guds sønn|Alle tre har sabbaten på fredag kveld # Jødedom, kristendom og islam kalles derfor de abrahamittiske religionene. # Hvilken person går igjen i alle?
4 # Hvorfor ble synagogen viktigere etter år 70? # Tempelet var ødelagt, og folket spredt # Romerne bygde nye synagoger overalt|Jødene sluttet å lese i Toraen|Alle jøder flyttet samlet til Norge # Når man ikke kunne ofre i tempelet, ble bønn og lesing det viktigste, og det kunne man gjøre hvor som helst. # Hva hadde romerne gjort?
5 # Hvordan kan et måltid holde historien levende i tre tusen år? # Smakene gjør fortellingen til noe man opplever # Maten har ligget i fryseren siden Egypt|Ingen må si noe før alle har spist opp|Oppskriften er hemmelig for alle barna # Man smaker det bitre og det salte og forteller selv. Da blir historien «vår» og ikke bare «deres». # Hvorfor er pepperrot og saltvann på bordet? # b:pesach
5 # Hillel sa: «Ikke gjør mot andre det du hater.» Jesus sa: «Gjør mot andre det du vil at de skal gjøre mot deg.» Hva er forskjellen? # Den ene sier hva du skal la være, den andre hva du skal gjøre # Den ene handler om mennesker, den andre bare om dyr|Den ene er på norsk, den andre er på hebraisk|Det er ingen likhet, for de kom fra ulike religioner # Begge ber deg bruke dine egne følelser for å forstå andre. Begge var jøder. # Hvilken setning har ordet «ikke» i seg?
5 # Hva er galt med å si «jødene mener at …»? # Jøder mener ulike ting, som alle andre # Det er bare rabbinere som har lov å mene noe|Det finnes ingen jøder igjen i verden|Man skal si israelere i stedet for jøder # Å tillegge et helt folk én mening er en fordom. Det har ført til stor urett mot jøder. # Bytt ut ordet med «nordmenn». Stemmer det da?
5 # Hvorfor ble mange jøder forfulgt i Europa, også der de hadde bodd i hundrevis av år? # Folk spredte løgner og ga dem skylden for det som gikk galt # De nektet alle andre å feire høytider|De hadde startet alle krigene i Europa|De var flere enn alle de andre til sammen # Slikt hat heter antisemittisme. Det er like galt i dag, og det er forbudt å oppfordre til hat mot folk for troen deres. # Hva skjer når man leter etter en syndebukk?
5 # En klasse skal besøke en synagoge. Hvilket spørsmål viser at de vil **forstå**? # Hva betyr det for deg å lese fra Toraen? # Hvorfor gjør dere ikke som vanlige folk?|Er det ikke kjedelig å være her inne?|Kan vi få være med på å flytte torarullen? # Åpne spørsmål om hva noe betyr, gir de beste svarene. # Hvilket spørsmål er åpent og vennlig?`,
  T: [{ utvalg: 3, sp: "Hvilken høytid eller dag hører dette til?", kurver: ["Sabbat", "Pesach", "Hanukka", "Rosh hashana"], hva: ["hører til sabbaten", "hører til pesach", "hører til hanukka", "hører til rosh hashana"], hint: "Hvile, flukt, lys eller nyttår?", ting: `0 # to lys fredag kveld
0 # flettede brød som heter challa
0 # tre stjerner på himmelen betyr slutt
0 # en hviledag hver eneste uke
1 # matse, usyret brød
1 # fortellingen om slaveriet i Egypt
1 # saltvann som minner om tårer
1 # det yngste barnet stiller spørsmål ved bordet # # 2
2 # oljen som brant i åtte dager
2 # lysestake med ni armer
2 # snurrebass med bokstaver, en dreidel
2 # boller stekt i olje
3 # nyttår om høsten
3 # hornet sjofar blir blåst
3 # epler med honning for et søtt år # # 1
3 # tid for å tenke over året som gikk # # 2` }, { fra: 1, vekt: 3, sp: "Hvilken religion hører dette til?", kurver: ["Jødedom", "Islam", "Kristendom"], hva: ["hører til jødedommen", "hører til islam", "hører til kristendommen"], hint: "Se etter fagordene du kan. Hvem bruker dem?", ting: `0 # synagoge
0 # kosher
0 # rabbiner
0 # Talmud # # 2
0 # bat mitsva # # 1
1 # moske
1 # halal
1 # imam
1 # Koranen
1 # ramadan
2 # kirke
2 # nattverd
2 # Det nye testamentet # # 2
2 # pinse
2 # dåp av babyer # # 1` }],
  S: `1 # Toraen er skrevet på hebraisk. # Toraen er skrevet på norsk fra begynnelsen av.
1 # Sabbaten er en hviledag. # Sabbaten er en lang fottur.
2 # Jøder tror på én Gud. # Jøder tror på mange guder.
2 # Pesach handler om flukten fra Egypt. # Pesach handler om Olav den hellige.
3 # Kvinner kan være rabbinere i noen menigheter. # Bare barn kan være rabbinere.
3 # Kristne leser også tekstene i Toraen. # Bare jøder har hørt om Moses.
4 # Omtrent halvparten av jødene bor utenfor Israel. # Alle jøder i verden bor i Israel.
4 # Noen er jøder uten å tro på Gud. # Man slutter å være jøde hvis man ikke går i synagogen.
5 # Det er rundt 16 millioner jøder i verden. # Det er rundt to milliarder jøder i verden.
5 # Jesus var jøde. # Jesus var romer.`,
  K: `12 # Fortell om Moses. Sett i rekkefølge. # Moren gjemmer babyen i en kurv i sivet|Gud taler fra en brennende busk|Folket går over havet|Moses får budene på Sinai # Hvor gammel er Moses i den første? # Fortellingen står i 2. Mosebok.
23 # Hva skjer på sabbaten? Sett i rekkefølge. # Familien vasker og lager mat|To lys blir tent før sola går ned|Alle spiser og synger fredag kveld|Noen går i synagogen lørdag|Tre stjerner viser at sabbaten er over # Maten må være klar før hviledagen begynner. # Mange gjør alt klart på forhånd, fordi man ikke skal arbeide på sabbaten.
45 # Sett hendelsene i jødenes historie i rekkefølge. # Folket er slaver i Egypt|Det første tempelet blir bygd i Jerusalem|Romerne ødelegger det andre tempelet|Jøder får lov til å komme til Norge|Synagogen i Oslo blir åpnet # Et tempel må bygges før det kan ødelegges. # Tempelet ble ødelagt i år 70. Jøder fikk komme til Norge i 1851.`,
  L: `1 # Jøder samles i [synagogen|moskeen]. Den hellige rullen heter [Toraen|Koranen].
2 # Sabbaten begynner [fredag|søndag] kveld og er en dag for [hvile|innkjøp].
3 # I pesach spiser man [usyret|glasert] brød fordi folket måtte [skynde seg|vente lenge].
4 # Ortodokse jøder følger reglene [nøye|sjelden], mens reformjøder [tilpasser|gjemmer] dem til vår tid.
5 # Hat mot jøder kalles [antisemittisme|diakoni]. Det bygger på [fordommer|fakta].`,
  RA: `Fem Mosebøker # Toraen # Koranen|Talmud|Salmene
Lærer i jødedommen # rabbiner # imam|munk|prest
Hviledagen # sabbat # pinse|ramadan|olsok
Flukten fra Egypt # pesach # hanukka|purim|vesak
Lysfest i åtte dager # hanukka # pesach|sabbat|holi
Lysestake, sju armer # menora # dreidel|sjofar|kippa
Tillatt mat # kosher # halal|matse|challa
Hodeplagg # kippa # menora|matse|bima
Avtale med Gud # pakt # sura|salme|dåp
Horn ved nyttår # sjofar # orgel|tromme|dreidel
Usyret brød # matse # challa|oblat|kippa
Flettet brød # challa # matse|oblat|naan
Språket i Toraen # hebraisk # arabisk|latin|sanskrit
Religiøst voksen gutt # bar mitsva # hajj|dåp|diakoni`
});

/* ============================== BUDDHISME ============================== */
const BSTED = [["Bodh Gaya", 24.7, 84.99, "Her satt Siddharta under treet og ble Buddha, ifølge tradisjonen.", "12345"], ["Colombo", 6.93, 79.86, "Hovedbyen i Sri Lanka, der de fleste følger teravada-buddhismen.", "2345"], ["Lhasa", 29.65, 91.1, "Den gamle hovedstaden i Tibet, høyt i Himalaya.", "2345"], ["Kyoto", 35.01, 135.77, "En by i Japan med mange templer. Her er zen en kjent retning.", "2345"]];
Object.assign(FIG, {
  sannheter: () => F.tabell([["De fire edle sannhetene", ""], ["1. Livet har lidelse", "alle blir syke, triste og skuffet av og til"], ["2. Lidelsen har en årsak", "vi klynger oss til det vi vil ha"], ["3. Den kan ta slutt", "når vi gir slipp"], ["4. Det finnes en vei", "den åttedelte veien"]]),
  lege: () => F.flyt(["Hva er galt?", "Hva er årsaken?", "Kan man bli frisk?", "Hva er medisinen?"]),
  kisa: () => F.kilde("Kisa hadde mistet barnet sitt og ba Buddha om medisin. Han sa: Hent et sennepsfrø fra et hus der ingen har mistet noen. Hun gikk fra dør til dør. Alle ga henne frø, men alle hadde mistet noen.", { slag: "Buddhistisk fortelling, fritt gjenfortalt" }),
  levereg: () => F.tabell([["Fem leveregler"], ["ikke skade levende vesener"], ["ikke ta det du ikke får"], ["ikke såre noen i kjærlighet og samliv"], ["ikke lyve"], ["ikke bruke rus"]]),
  retb: () => F.tabell([["Retning", "Land der mange følger den"], ["Teravada", "Thailand, Sri Lanka, Myanmar"], ["Mahayana", "Kina, Vietnam, Japan, Korea"], ["Vajrayana", "Tibet, Bhutan, Mongolia"]]),
  linh: () => F.kilde("Bestemor går i tempelet hver uke. Jeg er med på vesak. Hjemme har vi et lite alter med blomster og bilde av oldemor.", { slag: "intervju", hvem: "Linh, 11 år, Lørenskog", tenkt: true })
});
femte({
  id: "kr5-buddhisme", navn: "Buddhisme", ikon: "☸️", om: "Siddharta, de fire edle sannhetene og veien mot å gi slipp.",
  forklar: () => [
    { t: "Buddhismen begynte i Nord-India for rundt 2500 år siden. Den handler ikke om en gud som har skapt verden, men om et menneske som fant en *vei*. Han het **Siddharta Gautama**. Trykk på bildene, og følg ham fra palasset til treet.", f: F.bilde("siddharta", { utforsk: true }) },
    { t: "Etter at Siddharta forsto sannheten under treet, ble han kalt **Buddha**, som betyr «den opplyste» eller «den som har våknet». Resten av livet gikk han rundt og underviste. Læren hans heter **dharma**. Symbolet er et hjul med åtte eiker.", f: F.symbol("buddhisme", { b: 150 }) },
    { t: "Kjernen er **de fire edle sannhetene**. Tenk på en lege: Hun finner ut hva som er galt, hva årsaken er, om det kan bli bra, og hvilken medisin som hjelper. Slik er de fire sannhetene bygd opp. *Lidelse* betyr ikke bare smerte. Det er også den lille uroen når vi alltid ønsker oss noe mer.", f: FIG.sannheter() },
    { t: "Medisinen er **den åttedelte veien**. Åtte ting man øver på samtidig: tre om hvordan man *handler*, tre om å samle *tankene*, og to om å *forstå*. Trykk på eikene. Hvilken av dem er vanskeligst, tror du?", f: F.bilde("attedeltevei", { utforsk: true }) },
    { t: "Buddhister tror at livet går i ring: Man dør og blir født på nytt. Handlingene våre har følger, og det kalles **karma**. Målet er **nirvana**, der all uro og alt begjær har sluknet, og man er fri. Derfor er det så viktig å ikke skade noen.", f: F.bilde("samsara", { navn: true }) },
    { t: "**I praksis:** Mange buddhister *mediterer*. Det betyr å sitte rolig og samle tankene. Mange gir gaver og tenner lys i tempelet. Munker og nonner lever enkelt og får mat av folk i en *almisseskål*. Fellesskapet av dem som følger Buddha, heter *sangha*. Den største høytiden er **vesak**, ved fullmåne i mai. Trykk deg rundt i tempelet.", f: F.bilde("buddhisttempel", { utforsk: true }) },
    { t: "**Mangfold:** Buddhismen har tre store retninger, og den ser ulik ut i Thailand, Japan og Tibet. I Norge har mange familie fra Vietnam eller Thailand. **Vanlig feil:** å tro at buddhister tilber Buddha som en gud. For de fleste er han en *lærer* og et forbilde.", f: FIG.retb() }
  ],
  DEL: [{ g: "12345", b: "siddharta", k: "fodt palass syn drar tre laere", former: ["besk", "hva"], t: { fodt: "I en hage i Lumbini kommer et barn til verden.", palass: "Livet er lett, og faren skjuler alt som er trist.", syn: "Han møter alderdom, sykdom, død og en fattig munk.", drar: "En natt forlater han alt han har.", tre: "Han mediterer til han forstår hvorfor mennesker lider.", laere: "Han holder sin første tale i en dyrepark." }, hint: "Følg livet hans: først prins, så søkende, så lærer." }, { g: "123", b: "buddhisttempel", k: "stupa flagg buddha lotus royk munk" }, { g: "345", b: "attedeltevei", k: "syn tanke tale handling levevei anstrengelse oppmerksom konsentrasjon" }, { g: "23", b: "buddhistmunk", k: "hode kappe skaal gave" }],
  B: `Buddha # «den opplyste», den som har våknet
Siddharta Gautama # prinsen som ble Buddha
dharma # læren til Buddha
karma # at handlingene våre får følger
nirvana # målet, der all uro og alt begjær har sluknet
meditasjon # å sitte rolig og samle tankene
munk # mann som lever enkelt og følger læren hele dagen
stupa # kuppel med minner etter Buddha
vesak # høytid ved fullmåne i mai
sangha # fellesskapet av dem som følger Buddha
lidelse # det som gjør vondt eller gir uro i livet
den åttedelte veien # åtte ting man øver på for å bli fri fra lidelse
gjenfødsel # å bli født på nytt etter døden
almisseskål # skål som munker får mat i`,
  Q: `1 # Hva het Buddha før han ble Buddha? # Siddharta Gautama # Dalai Lama ~ Dalai Lama er en leder i tibetansk buddhisme i vår tid.|Mahatma Gandhi ~ Gandhi var hindu og levde på 1900-tallet.|Guru Nanak ~ Guru Nanak grunnla sikhismen. # Han vokste opp som prins for rundt 2500 år siden. # Han var prins, og navnet begynner på S.
1 # Hva betyr ordet **Buddha**? # Den opplyste # Den sterkeste|Den rikeste|Den første kongen # Han forsto, eller våknet til, sannheten om livet. # Tenk på et lys som blir tent.
1 # Hva gjorde Siddharta under treet? # Han mediterte # Han bygde et hus|Han plukket frukt til kongen|Han gjemte seg for munkene # Han satt til han forsto hvorfor mennesker lider, og hvordan lidelsen kan ta slutt. # Se på hvordan han sitter. #  r:siddharta.tre
1 # Hvilket symbol er vanlig i buddhismen? # Et hjul med åtte eiker # Et kors ~ Korset er symbolet for kristendommen.|En stjerne med seks spisser ~ Davidsstjernen hører til jødedommen.|En halvmåne ~ Den forbindes med islam. # Hjulet viser den åttedelte veien. # Hvor mange deler har veien?
1 # Hva samler munken i skålen sin? # Mat han får av folk # Penger til en ny kappe|Regnvann fra taket|Steiner fra veien # Folk gir mat, og munkene lærer bort og velsigner. Slik hjelper de hverandre. # Hva trenger alle hver dag? #  b:buddhistmunk
2 # Hvilke fire syn fikk prinsen utenfor palasset? # En gammel, en syk, en død og en munk # En konge, en dronning, en ridder og en narr|En løve, en elefant, en ape og en slange|En lærer, en baker, en smed og en gjeter # Faren hadde skjult alt trist for ham. Nå forsto han at alle blir gamle, syke og dør. # Hvilke tre møter alle mennesker før eller senere?
2 # Hva er **karma**? # At handlinger får følger # At alt er bestemt på forhånd ~ Karma handler tvert imot om at det du gjør, betyr noe.|At man får gaver i mai|At man aldri blir født på nytt # Gode handlinger gir gode følger, og vonde handlinger gir vonde. Både buddhister og hinduer bruker ordet. # Hva skjer når du kaster en stein i vannet?
2 # Hva er målet i buddhismen? # Nirvana, å bli fri fra lidelsen # Å bli konge i et stort palass|Å samle så mye gull som mulig|Å bo alene resten av livet # Nirvana betyr å slukne. Det er begjæret og uroen som slukner. # Målet har å gjøre med det Siddharta lette etter.
2 # Hvilken høytid feirer mange buddhister ved fullmåne i mai? # Vesak # Diwali ~ Diwali er en lysfest for hinduer om høsten.|Hanukka ~ Hanukka er en jødisk lysfest.|Id ~ Id er en muslimsk høytid. # Mange minnes at Buddha ble født, ble opplyst og døde. # Navnet begynner på V. #  b:vesak
2 # Hvorfor er lotusen et viktig bilde i buddhismen? # Den blir ren og vakker selv om den vokser i gjørme # Den er den eneste blomsten som finnes i India|Den kan spises av munker som er sultne|Den vokste i hagen til kongen av Norge # Mennesker kan også vokse og bli kloke, selv om livet er vanskelig. # Hvor har planten røttene sine?
3 # De fire edle sannhetene ligner på det en lege gjør. Hva er da «medisinen»? # Den åttedelte veien # Den første sannheten, at livet har lidelse|Å klynge seg til det man eier|Å bli født på nytt som prins # Den fjerde sannheten sier at det finnes en vei ut av lidelsen. # Hva er den siste av de fire sannhetene? # lege
3 # Hva er årsaken til lidelse, ifølge Buddha? # At vi klynger oss til det vi vil ha # At gudene er sinte på menneskene|At vi ikke har nok penger|At andre mennesker er dumme # Vi vil at gode ting skal vare for alltid. Men alt forandrer seg. # Tenk på sannhet nummer to.
3 # Buddha kalte læren sin **middelveien**. Hva valgte han bort? # Både luksus og å sulte seg # Både å gå og å sitte stille|Både venner og familie|Både natt og dag # Han hadde prøvd livet i palasset og livet nesten uten mat. Ingen av delene hjalp ham å forstå. # Hvilke to liv hadde han levd?
3 # Hva viser fortellingen om Kisa og sennepsfrøet? # At alle mennesker opplever sorg # At sennepsfrø er en god medisin|At Kisa burde ha flyttet til en annen by|At Buddha ikke ville snakke med henne # Hun fikk ikke barnet tilbake. Men hun forsto at hun ikke var alene. # Hva fant hun ut i hvert hus? # kisa
3 # Hvorfor er mange buddhister vegetarianere? # De vil ikke skade levende vesener # Kjøtt er dyrt i alle land der de bor|Buddha arbeidet som grønnsaksbonde|Det står i Koranen at de skal være det # Ikke alle buddhister er vegetarianere. Det er ulikt mellom land og retninger. # Hvilken leveregel kommer først? # levereg
3 # Hva er riktig om Buddha for de fleste buddhister? # Han er en lærer og et forbilde # Han er en gud som skapte verden|Han er en engel med et budskap|Han er en konge som krevde skatt # Noen buddhister ber også til ulike buddhaer og hjelpere. Slik er det mangfold i buddhismen også. # Hva brukte Buddha resten av livet til?
4 # Emil skryter på nettet av noe han ikke har gjort. Hvilken del av den åttedelte veien handler det mest om? # Rett tale # Rett levevei ~ Den handler om hva slags arbeid man har.|Rett konsentrasjon ~ Den handler om å samle tankene når man mediterer.|Rett anstrengelse # Rett tale er å snakke sant og vennlig, også når man skriver. # Hva bruker Emil når han lyver?
4 # Hva er forskjellen på karma og en straff fra en dommer? # I karma kommer følgene av handlingen selv # En dommer bryr seg aldri om hva man har gjort|Karma gjelder bare dem som er munker|En straff er alltid mye verre enn karma # Ingen sitter og bestemmer karma. Det er mer som når du planter et frø: Det du sår, vokser opp. # Hvem bestemmer straffen, og hvem bestemmer karma?
4 # Hvorfor ser buddhismen ulik ut i Thailand og Japan? # Den ble blandet med skikkene på hvert sted # Den ble funnet opp to ganger uavhengig|Folk i Japan har aldri hørt om Buddha|Thailand har en egen Buddha som levde i går # Læren spredte seg over hele Asia i mange hundre år og møtte ulike folk og språk. # Hva skjer når noe reiser langt og blir der lenge?
4 # Hvilken tanke er **felles** for buddhismen og hinduismen? # At man blir født på nytt # At det bare finnes én hellig bok|At Jesus er Guds sønn|At året begynner i advent # Begge vokste fram i India og bruker ordene karma og samsara. De forklarer noe av det på ulike måter. # Begge begynte i det samme landet.
4 # Hva er likt når Linh feirer vesak og når en kristen familie feirer pinse? # Et fellesskap minnes noe viktig i religionen sin # Begge minnes at Jesus ble født i Betlehem|Begge fester er bare for voksne|Begge fester varer i en hel måned # Innholdet er ulikt, men høytider samler folk og holder fortellinger levende. # Hva er høytider til for? # linh
5 # Kan man være buddhist og kristen samtidig? Hva er det mest **presise** svaret? # Folk er uenige, for noen ser buddhismen mest som en levemåte # Ja, for alle religioner er helt like|Nei, for det er forbudt ved lov i Norge|Ja, for Buddha og Jesus er den samme personen # Noen mener at troen på Gud og på gjenfødsel ikke går sammen. Andre bruker meditasjon og beholder sin egen tro. # Er dette et spørsmål alle er enige om?
5 # «Jeg blir lykkelig når jeg får den nye telefonen.» Hva ville Buddha trolig ha spurt om? # Hvor lenge tror du gleden varer? # Hvor mye koster telefonen?|Hvilken farge har du valgt?|Hvem andre har en slik telefon? # Han mente at jakten på nye ting gir uro, fordi vi alltid vil ha noe mer. # Hva er årsaken til lidelse, ifølge Buddha?
5 # En elev sier: «Buddhister er alltid rolige og fredelige.» Hva er lurest å svare? # Det er et ideal, men buddhister er ulike mennesker # Det er riktig, for de mediterer hele dagen|Det er feil, for ingen buddhister bryr seg om fred|Det er riktig, for det står i Bibelen # Også fine fordommer er fordommer. Et ideal er noe man strever mot, og ikke alltid noe man får til. # Kan man si at en hel gruppe alltid er på én måte?
5 # Hvordan kan den åttedelte veien være til hjelp for en som **ikke** er buddhist? # Mange kan være enige i å snakke sant og ikke skade # Bare buddhister har lov til å snakke vennlig|Den gir gode karakterer på alle prøver|Den er et kart som viser veien til India # Man kan lære av etiske tanker uten å dele troen bak dem. # Hvilke deler handler om vanlige hverdager?
5 # Hva er den største forskjellen på buddhismen og islam i synet på Gud? # Islam har én skapergud, buddhismen legger ikke vekt på en skaper # Islam har mange guder, buddhismen har bare én|Buddhismen ser på Buddha som skaperen, islam gjør ikke det|Det er ingen forskjell, for begge kommer fra India # Derfor handler buddhismen mest om innsikt og øvelse, mens islam handler om å følge Guds vilje. # Hva var spesielt med buddhismen i det første steget av forklaringen?`,
  T: [{ sp: "Hvilken del av den åttedelte veien hører dette til?", kurver: ["Å handle", "Å samle tankene", "Å forstå"], hva: ["handler om hvordan man handler", "handler om å samle tankene", "handler om å forstå"], hint: "Tale, handling og levevei er å handle. Anstrengelse, oppmerksomhet og konsentrasjon er å samle tankene.", ting: `0 # å snakke sant og vennlig
0 # å ikke stjele
0 # å velge et arbeid som ikke skader noen
0 # å la være å drepe dyr
0 # å stoppe et rykte # Det hører til rett tale # 2
1 # å sitte stille og følge pusten
1 # å legge merke til at man er sint
1 # å gjøre sitt beste for å tenke gode tanker # # 2
1 # å samle seg om én ting av gangen
2 # å vite at alt forandrer seg
2 # å se hvorfor vi lider
2 # å ønske andre vel og gi slipp på begjær # Det kalles rett tanke # 2
2 # å kjenne de fire edle sannhetene` }, { vekt: 3, sp: "Hørte dette til livet før eller etter at Siddharta ble Buddha?", kurver: ["Før", "Etter"], hva: ["skjedde før han ble Buddha", "skjedde etter at han ble Buddha"], til: 3, hint: "Han ble Buddha da han satt under treet.", ting: `0 # Han bodde i et palass
0 # Han møtte en gammel, en syk og en død
0 # Han forlot familien om natta
0 # Han levde nesten uten mat i skogen
0 # Faren ville ikke at han skulle se noe trist
1 # Han holdt sin første tale i en dyrepark
1 # Han lærte Kisa om sorg # # 2
1 # Han gikk rundt og underviste i mange år
1 # Munker og nonner fulgte ham` }, { fra: 3, sp: "Er dette buddhisme eller islam?", kurver: ["Buddhisme", "Islam", "Begge"], hva: ["hører til buddhismen, men ikke til islam", "hører til islam, men ikke til buddhismen", "finnes i både buddhismen og islam"], hint: "Tenk på Gud, på livet etter døden og på hva man gjør.", vekt: 3, ting: `0 # å bli født på nytt
0 # målet er nirvana
0 # munker og nonner i kloster
0 # et hjul med åtte eiker som symbol
1 # én Gud har skapt alt
1 # å be fem ganger mot Mekka
1 # den hellige boka Koranen
1 # å faste i ramadan
2 # å gi til dem som har lite # Zakat i islam, gaver og mat i buddhismen
2 # å ikke lyve eller stjele
2 # pilegrimsreiser til hellige steder # Mekka for muslimer, Bodh Gaya for buddhister` }],
  S: `1 # Siddharta vokste opp i et palass. # Siddharta vokste opp på et skip.
1 # Buddhismen begynte i Nord-India. # Buddhismen begynte i Egypt.
2 # Buddha betyr «den opplyste». # Buddha betyr «den store krigeren».
2 # Mange buddhister mediterer. # Alle buddhister er munker.
3 # Karma handler om at handlinger får følger. # Karma er navnet på palasset til Siddharta.
3 # Buddha levde for rundt 2500 år siden. # Buddha levde for rundt 100 år siden.
4 # Buddhismen har flere retninger. # Buddhismen er helt lik i alle land.
4 # Middelveien ligger mellom luksus og sult. # Middelveien er en vei i Norge.
5 # For de fleste buddhister er Buddha en lærer. # For alle buddhister er Buddha en gud som skapte verden.
5 # I Norge har mange buddhister familie fra Vietnam eller Thailand. # I Norge finnes det ingen buddhister.`,
  K: `12 # Sett hendelsene i livet til Siddharta i rekkefølge. # Prinsen blir født i Lumbini|Han vokser opp i palasset|Han ser de fire synene|Han forlater palasset|Han blir opplyst under treet|Han underviser # Han var prins før han søkte svar. # Etterpå ble han kalt Buddha.
34 # Sett de fire edle sannhetene i rekkefølge. # Livet har lidelse|Lidelsen har en årsak|Lidelsen kan ta slutt|Det finnes en vei # Tenk som en lege: Hva er galt, hvorfor, kan det bli bra, og hva hjelper? # Veien er den åttedelte veien.
5 # Sett trinnene i tankegangen til Buddha i rekkefølge. # Jeg får en ting jeg ønsker meg|Jeg blir glad, men gleden går over|Jeg merker at jeg vil ha noe nytt|Jeg forstår at jakten gir uro|Jeg øver på å være fornøyd # Først kommer gleden. # Slik kan man forklare årsaken til lidelse med et eksempel fra hverdagen.`,
  L: `1 # Siddharta var en [prins|gjeter]. Under et tre ble han [opplyst|konge], og siden ble han kalt [Buddha|Moses].
2 # At handlinger får følger, kalles [karma|sangha]. Målet i buddhismen er [nirvana|Mekka].
3 # Veien ut av lidelsen er den [åttedelte|femdelte] veien. Den kalles også [middelveien|motorveien].
45 # Den første sannheten sier at livet har [lidelse|gull]. Den andre sier at årsaken er at vi [klynger oss til|gir bort] ting.`,
  E: [[1, 5, 1.3, (n, r) => stedO("asia", BSTED, n, r)]],
  RA: `Prinsen som ble Buddha # Siddharta # Gandhi|Nanak|Moses
Læren til Buddha # dharma # sura|karma|Tora
Handlinger får følger # karma # nirvana|sangha|vesak
Målet # nirvana # karma|stupa|dharma
Fest i mai # vesak # diwali|id|pesach
Å samle tankene # meditasjon # almisse|preken|karma
Eiker i hjulet # åtte # fire|seks|tolv
De edle sannhetene # fire # åtte|fem|ti
Kuppel med minner # stupa # moske|bima|kirke
Blomsten i gjørma # lotus # rose|lilje|tulipan
Fellesskapet # sangha # menora|stupa|umma
Født på nytt # gjenfødsel # dåp|almisse|faste`
});

}
