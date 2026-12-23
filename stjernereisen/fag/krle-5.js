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
const santO = (S, n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint: "Ta én påstand om gangen. Ett galt ord er nok til at den ikke stemmer.", losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const rekkeO = (K, n, r) => { const [, sp, l, hint, los] = r.av(K.filter(x => x[0].includes(n))), sv = D(l); return { type: "rekke", sp, svar: sv, hint, losning: `${los ? los + "\n" : ""}${sv.map((t, i) => `${i + 1}. ${punktum(t)}`).join("\n")}` }; };
const fyllO = (L, n, r) => { const [, tekst, los, hint] = r.av(L.filter(x => x[0].includes(n))); return { type: "fyll", sp: "Velg ordene som passer.", tekst, hint: hint || "Les hele setningen med hvert av ordene. Hvilket gir mening?", losning: `${tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${los ? "\n" + los : ""}` }; };
// Delene i en tegning: hva heter den, trykk på den, eller finn den ut fra en beskrivelse
const delO = (DL, n, r) => {
  const d = r.av(DL.filter(x => x.g.includes(n))), Bi = BILDER[d.b], l = d.k.split(" "), k = r.av(l), navn = x => Bi.deler[x][0].replace(/- /g, ""), bes = x => (d.t && d.t[x]) || Bi.deler[x][3], form = r.av(n < 2 ? ["navn", "trykk"] : n < 3 ? ["navn", "trykk", "besk", "besk"] : ["besk", "besk", "hva"]);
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
    { t: "Vikingene reiste langt. I England og Irland møtte de folk som trodde på **én Gud** og på Jesus. Noen vikinger ble døpt der ute og tok troen med hjem. Kristningen begynte altså med *møter mellom mennesker*, lenge før kongene grep inn.", f: F.kart("europa", { utsnitt: [48, -12, 66, 16], linje: [{ p: [[53.5, -7], [58, -4], [60.3, 4.6]], farge: "bla" }, { p: [[52.5, -.5], [56, 2], [58.8, 5.2]], farge: "rod" }], navn: ["GB", "IE", "NO"] }) },
    { t: "Tre konger er særlig kjent for å ha ført kristendommen inn. **Håkon den gode** prøvde uten tvang, men ga opp. **Olav Tryggvason** brukte ofte makt og trusler. **Olav Haraldsson** fikk kristne lover vedtatt på tinget på Moster rundt 1024. Han falt på Stiklestad i 1030.", f: F.tidslinje([[950, "Håkon den gode"], [995, "Olav Tryggvason"], [1024, "Lover på Moster"], [1030, "Stiklestad"], [1153, "Erkebiskop i Nidaros"]]) },
    { t: "Hvorfor vant den nye troen? En grunn var at kongene samlet landet: **én konge, én lov, én tro**. En annen var at kirken lovet et liv etter døden for alle, også for fattige. Og etter at Olav døde, ble han regnet som **helgen**, et hellig menneske. Folk fra mange land gikk til graven hans i Nidaros, som i dag heter Trondheim.", f: F.kart("norge", { punkt: [["Moster", 59.7, 5.38], STED("Stiklestad"), ["Nidaros", 63.43, 10.4, "bla", "v"], ["Urnes", 61.3, 7.32, "gronn"]] }) },
    { t: "Livet forandret seg. De nye lovene sa at man ikke lenger fikk **sette ut** nyfødte barn for å dø, og at søndagen skulle være hviledag. Det ble forbudt å blote. Folk bygde kirker av det de kunne best: tre. Minst 750 stavkirker har stått i Norge. I dag er det 28 igjen.", f: F.bilde("stavkirke", { navn: ["drage", "tak", "kors", "portal"] }) },
    { t: "**Hvordan vet vi dette?** Vi har runesteiner, graver og lover fra tiden, og sagaer som ble skrevet *to hundre år etterpå*. Kulisteinen fra Nordmøre er et av de eldste stedene der navnet Norge og kristendommen er nevnt sammen.", f: FIG.kuli() },
    { t: "**Vanlig feil:** å tro at alle ble kristne på én dag i 1030. Kristningen tok flere hundre år, og gammelt og nytt levde side om side. Sporene finnes ennå: **ons**dag er Odins dag, **tors**dag er Tors dag, og ordet **jul** er eldre enn kristendommen i Norge." }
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
1 # Hvor falt Olav Haraldsson i 1030? # På Stiklestad # På Moster ~ På Moster ble det holdt ting.|I Hafrsfjord ~ Slaget i Hafrsfjord var omkring hundre år tidligere.|På Lindisfarne # Stiklestad ligger i Verdal i Trøndelag. Hver sommer spilles det et stort skuespill om slaget der. # Stedet ligger i Trøndelag.
1 # Hva var et **blot**? # En fest med gaver til gudene # Et våpen som bare kongene fikk bruke|En båt som ble brukt til lange reiser|En lov som ble lest høyt på tinget # Folk spiste og drakk sammen og ga gaver til gudene, for å få fred og gode avlinger. # Man gjorde det sammen, og gudene fikk noe.
1 # Hva slags bygning er dette? # En stavkirke # En vikinggrav|En middelalderborg|Et norrønt hus # Stavkirkene ble bygd i middelalderen, etter at Norge ble kristent. Navnet kommer av stavene, de store stolpene inne i kirken. # Se etter korset. #  b:stavkirke
1 # Hvor mange stavkirker er bevart i Norge? # 28 # Bare 2|Omtrent 750 ~ Så mange, eller flere, har det vært. De fleste er borte.|Over 3000 # Det har vært minst 750. Resten er revet, brent eller falt ned. # Det er færre enn det er dager i en måned.
1 # Hva kaller vi byen Nidaros i dag? # Trondheim # Tromsø|Tønsberg|Tynset # Olav den hellige ble gravlagt her, og over graven hans ble Nidarosdomen bygd. # Den store kirken der har fremdeles det gamle navnet.
2 # Hvor møtte vikingene kristendommen? # På reiser til England og Irland # I bøker som de lånte på biblioteket|På skolen, der alle lærte om Jesus|I Amerika, der alle var kristne # Vikingene handlet, bodde og herjet i land der folk var kristne. Noen ble døpt der. # Tenk på hvor skipene deres dro.
2 # Hvorfor brukte Olav Tryggvason ofte makt når han ville gjøre folk kristne? # Han ville samle landet under én tro # Han kunne ikke snakke språket deres|Bibelen var forbudt i hele Norge|Han hadde aldri møtt en kristen selv # Én konge og én tro gjorde det lettere å styre. Sagaene forteller at han truet dem som nektet. # Hva får en konge ut av at alle tror det samme?
2 # Hva ble vedtatt på Moster rundt 1024? # Kristne lover # At Odin var den øverste guden|At Norge skulle bli en del av Island|At bare konger fikk lov til å be # Loven kalles kristenretten. Kongen Olav Haraldsson og biskopen Grimkjell var med på å lage den. # Det handlet om hvordan folk skulle leve nå.
2 # Hvem er en **helgen**? # En død person som regnes som hellig # En kriger som vant alle slagene sine|En konge som bestemte over kirken|En prest som bor i et kloster # Olav ble regnet som helgen året etter at han døde. Katolikker feirer fortsatt dagen hans, olsok. # Ordet ligner på «hellig».
2 # Hva ble forbudt da kristne lover kom? # Å sette ut nyfødte barn # Å bygge hus av tre|Å fiske på hverdager|Å reise til andre land # I kristendommen er alle mennesker skapt av Gud. Derfor var det galt å la barn dø, også når familien var fattig. # Hvem fikk bedre vern enn før?
2 # Hvorfor finner vi dragehoder på mange stavkirker? # Gammel kunst levde videre # Kirken var bygd for Odin|Drager bodde i skogen like ved|Kongen het Drage til etternavn # Håndverkerne brukte mønstre de kjente fra før. Kanskje skulle dragene også skremme bort onde krefter. # Hva kunne treskjærerne fra før av? # b:stavkirke
3 # Hva mener vi med at kristningen var en **prosess**? # At den tok lang tid # At den skjedde på én eneste dag|At alle bestemte seg helt samtidig|At den ble avgjort i en rettssal # Fra de første kristne vikingene til kirken var over hele landet, gikk det flere hundre år. # En prosess er det motsatte av noe som er over på et øyeblikk.
3 # Hvorfor ble Olav Haraldsson viktigere etter at han var død? # Han ble helgen, og folk søkte til graven # Han hadde gjemt en stor skatt i Nidaros|Han kom tilbake og styrte landet på nytt|Han hadde skrevet alle sagaene om seg selv # Fortellinger om mirakler ved graven spredte seg. Pilegrimer kom fra hele Norden, og Nidaros ble en viktig by. # Hva gjorde pilegrimene i Nidaros?
3 # Hva forteller Kulisteinen oss? # At kristendommen var kommet da den ble reist # At alle i Norge var døpt da steinen ble reist|At Olav Haraldsson hogde innskriften selv|At Tor og Odin fortsatt hadde flest tilhengere # Steinen sier at kristendommen hadde vært i Norge i tolv vintrer. Den sier ikke hvor mange som var kristne. # Hold deg til det som faktisk står der. # kuli
3 # Hvorfor er det lurt å være litt kritisk til det Snorre skriver? # Han skrev to hundre år etter hendelsene # Han kunne ikke lese eller skrive selv|Han hadde aldri hørt om Norge før|Han skrev på et språk som ingen forsto # Snorre kan ha rett i mye, men samtalene han gjengir, kan han ikke ha hørt. # Når levde Snorre, og når levde kongene? # snorre
3 # Hvorfor ble mange av de første kirkene bygd nær gamle kultsteder? # Folk var vant til å samles der # Det var der steinen var billigst|Kongen ville skjule kirkene for bøndene|Gudene hadde bedt om det i et brev # Når møtestedet var det samme, ble det lettere å ta i bruk den nye troen. # Hvor pleide folk å møtes fra før?
3 # Hva var munkene i klostrene særlig gode til? # Å lese, skrive og stelle syke # Å bygge skip og dra på vikingferd|Å lage lover om hvem som ble konge|Å lære bort norrøne vers om Odin # Klostrene var nesten som skole, bibliotek og sykehus på én gang. Munkene brukte de latinske bokstavene vi fortsatt bruker. # Tenk på hva de brukte dagene til i klosteret.
4 # To graver er funnet på samme gård. Hvilken er trolig **kristen**, og hvorfor? # Grav B, for den har kors og ingen gaver # Grav A, for kristne la alltid med sverd og dyr|Grav A, for hunden viser at den døde var prest|Grav B, for den er sikkert mye eldre enn grav A # I kristne graver skulle den døde ligge i retning øst og vest, uten ting på reisen. Hammeren i grav A er tegnet til Tor. # Hvilke tegn kjenner du igjen i tabellen? # grav
4 # Arkeologer har funnet en støpeform som kan lage både Tors hammer og kors. Hva kan den fortelle? # At de to troene levde side om side # At smeden ikke visste forskjell på tegnene|At det var forbudt å bruke smykker med tegn|At alle i bygda var kristne samme året # En smed laget det kundene ville ha, og noen ville ha kors, andre hammer. En slik form er funnet i Danmark. # Hvem kjøpte de ulike smykkene? # steinform
4 # Hva var en grunn til at mange bønder var **imot** den nye troen? # De var redde for å miste avlingene # De syntes at kirkene var for store og stygge|De ville heller ha en konge som bodde i England|De hadde bestemt seg for å bli buddhister # Mange trodde at gudene ga god avling når man blotet. Sluttet man, kunne det gå galt. # Hva ba folk gudene om på blotet? # blot
4 # Hvorfor ble det lettere for kongen å styre når alle hadde samme tro? # Kirken fikk én lov og prester overalt # Prestene betalte alt kongen ønsket seg|Folk sluttet å være uenige om noe som helst|Kristne konger trengte ikke lenger hjelp av noen # Prestene kunne lese og skrive, og de møtte folk hver uke. Da nådde kongens ord fram til hele landet. # Hvem kunne ta med beskjeder ut til bygdene?
4 # Hva er forskjellen på Kulisteinen og sagaene som kilder? # Steinen er fra tiden, sagaene er skrevet senere # Steinen er skrevet av Snorre, sagaene av kongen selv|Sagaene er fra tiden, steinen er laget i vår egen tid|Steinen er en ekte kilde, sagaene er bare fantasi # En kilde fra tiden er nærmere det som skjedde. Men sagaene forteller mye mer, så forskere bruker begge. # Når ble hver av dem laget?
5 # En elev skriver: «I 1030 ble alle i Norge kristne.» Hva er den beste rettelsen? # Året er viktig, men endringen tok lenge # Året er feil, for det var i 1814 at alle ble døpt|Setningen er riktig, for det står i alle sagaene|Ingen ble kristne før etter svartedauden i 1349 # 1030 er et merkeår fordi Olav falt og ble helgen. Men noen var kristne lenge før, og samene hadde sin egen religion i mange hundre år til. # Kan et helt land bytte tro på én dag?
5 # Hva er det **sikreste** vi kan si ut fra at jul har beholdt sitt gamle navn? # At kristne tok over en feiring som fantes # At jul er like gammel som Bibelen selv|At vikingene feiret at Jesus ble født|At ingen vet når på året jul blir feiret # Før kristningen drakk man jul midt på vinteren. Kirken ga festen nytt innhold, men navnet ble stående. # Hva kom først i Norge: ordet eller kristendommen?
5 # Hvilken kilde ville gitt **best** svar på om vanlige bønder ble gravlagt på kristen måte rundt 980? # Graver fra den tiden # En saga skrevet på Island rundt 1230|En film om Olav Tryggvason fra i fjor|Et alterbilde som ble malt på 1600-tallet # Graver viser hva folk faktisk gjorde. På Veøya i Romsdal har arkeologer funnet kristne graver fra 900-tallet, altså før kongene påla alle å bli kristne. # Hvilken av dem er fra riktig tid og handler om vanlige folk?
5 # Noen sier at Norge ble kristnet med sverdet, andre at det skjedde med handel og vennskap. Hva bør en historiker svare? # Begge deler skjedde, på ulike steder # Bare den første kan stemme, for vikinger var alltid i krig|Bare den andre kan stemme, for konger var alltid snille|Det kan ingen si noe om, for det finnes ingen kilder # Kildene viser både trusler og fredelige møter. En god forklaring på noe stort har som regel flere årsaker. # Må det være bare én årsak?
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

}
