/* Stjernereisen: KRLE, 5. trinn, del 2: tekster og ting som kilder, fagord, livets store dager, filosofi og dilemmaer. Se krle-5.js. */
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
const santO = (S, n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint: "Ta én påstand om gangen. Ett galt ord er nok til at den ikke stemmer.", losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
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

/* ============================== TEKSTER OG TING SOM KILDER ============================== */
Object.assign(FIG, {
  bibelbib: () => F.tabell([["Slags tekst", "Eksempel fra Bibelen"], ["fortelling", "Noa og arken"], ["dikt og sang", "Salmene"], ["lov", "de ti bud"], ["brev", "Paulus skriver til menigheten i Roma"], ["evangelium", "Matteus forteller om Jesus"]]),
  noato: () => F.tabell([["", "I Bibelen og Toraen", "I Koranen"], ["Navnet", "Noa", "Nuh"], ["Oppdraget", "bygge en ark", "bygge et skip"], ["Hvem er med", "familien og dyrene", "de som tror, og dyrene"], ["En forskjell", "alle sønnene blir med", "en av sønnene vil ikke bli med"]]),
  oversatt: () => F.flyt(["Hebraisk og gresk: slik tekstene ble skrevet", "Latin: slik kirken leste dem i Norge før 1537", "Dansk: på Luthers tid", "Nordsamisk, bokmål og nynorsk: fra 1895 til 1921"]),
  salme23: () => F.kilde("Herren er min hyrde, jeg mangler ingenting. Han lar meg hvile i grønne enger og fører meg til stille vann.", { slag: "Fra Bibelen, fritt gjenfortalt", tittel: "Salme 23" }),
  graf: () => F.kilde("Døpefonten er av kleberstein og fra 1100-tallet. Den er slitt på kanten der mange har støttet hånden. Korset på siden er hogd senere enn resten.", { slag: "Fra en museumskatalog", tenkt: true }),
  kisteb: () => F.kilde("Fant salmeboka til tippoldemor. Den er slitt ved tre sanger, og bakerst har hun skrevet fødselsdagene til alle barna.", { slag: "dagbok", tittel: "Loftet hos bestefar", tenkt: true })
});
const BOKHUS = [["Bibelen", "kristendommen"], ["Koranen", "islam"], ["Toraen", "jødedommen"], ["Vedaene", "hinduismen"], ["Tripitaka", "buddhismen"], ["Guru Granth Sahib", "sikhismen"]];
femte({
  id: "kr5-tekster", navn: "Tekster og ting som kilder", ikon: "📜", om: "Hva kan en hellig bok, et alter eller en sang fortelle oss?",
  forklar: () => [
    { t: "Vil du vite hva mennesker har trodd på, trenger du **kilder**. Det er alt som kan gi oss kunnskap. I KRLE bruker vi særlig to slags: *tekster*, som en hellig bok eller en salme, og *ting vi kan se, høre og ta på*, som et kirkebygg, en tromme eller et klesplagg.", f: F.bilde("kunst", { utforsk: true }) },
    { t: "Mange religioner har **hellige tekster**. De blir behandlet med stor respekt. Trykk på bøkene, og finn ut hva som er spesielt med hver av dem.", f: F.bilde("helligeboker", { utforsk: true }) },
    { t: "**Bibelen** er egentlig ikke én bok, men et helt lite *bibliotek*. Tekstene er skrevet av mange mennesker gjennom omtrent tusen år. Derfor må vi spørre: Hva slags tekst er dette? Et dikt skal ikke leses på samme måte som en lov.", f: FIG.bibelbib() },
    { t: "Noen fortellinger finnes i flere religioner. Når vi **sammenligner**, ser vi både det som er likt og det som er ulikt. Her er fortellingen om den store flommen i to hellige bøker:", f: FIG.noato() },
    { t: "Tekster må også **tolkes**. *Bokstavelig* tolkning betyr at man leser det rett fram: Det skjedde akkurat slik. *Billedlig* tolkning betyr at man leter etter meningen bak bildene. «Herren er min hyrde» betyr for eksempel ikke at vi er sauer, men at Gud passer på. Troende er ofte uenige om hvilke tekster som skal leses bokstavelig.", f: FIG.salme23() },
    { t: "Ting kan fortelle det tekstene ikke sier. En slitt terskel viser at mange har gått der. En trone av sølv viser hvem som hadde makt. Slike spor fra dem som levde før oss, kaller vi **kulturarv**. Vi tar vare på dem, også når vi ikke deler troen til dem som laget dem.", f: F.bilde("musikk", { navn: true }) },
    { t: "**Husk fire spørsmål til en kilde:** Hva er det? Når er det laget? Hvem har laget det? Hva var det til? **Vanlig feil:** å tro at en kilde er dårlig fordi den er religiøs. Den er kanskje ikke et bevis for det den forteller, men den er en *sikker kilde* til hva mennesker trodde på og syntes var viktig.", f: FIG.graf() }
  ],
  DEL: [{ g: "123", b: "helligeboker", k: "bibelen koranen toraen vedaene tripitaka guru", former: ["navn", "besk"], t: { bibelen: "Den hellige boka i kristendommen, med to testamenter.", koranen: "Hellig bok i islam. Den ligger på en bokstøtte.", toraen: "En skriftrull. Man bruker en peker og tar ikke på skriften.", vedaene: "De eldste tekstene i hinduismen, lært utenat i svært lang tid.", tripitaka: "Navnet betyr de tre kurvene. Den hører til buddhismen.", guru: "Hellig bok i sikhismen. Den ligger under en baldakin og får vifte." } }, { g: "2345", b: "kunst", k: "mosaikk ikon mandala arabesk", t: { mosaikk: "Satt sammen av mange små biter av stein eller glass.", ikon: "Et hellig bilde med gull, fra den ortodokse kirken.", mandala: "En sirkel av farget sand som blir feid bort når den er ferdig.", arabesk: "Blader og blomster som slynger seg, uten mennesker." } }, { g: "1234", b: "musikk", k: "orgel shofar tromme harmonium bolle klokker" }],
  B: `kilde # noe som kan gi oss kunnskap
kulturarv # spor fra tidligere tider som vi tar vare på
bokstavelig # lest rett fram, ord for ord
billedlig # lest som et bilde på noe annet
å tolke # å finne ut hva noe betyr
evangelium # fortelling om livet til Jesus
Det nye testamentet # den delen av Bibelen som handler om Jesus og de første kristne
Det gamle testamentet # den delen av Bibelen som ble til før Jesus
kalligrafi # kunsten å skrive vakkert
ikon # hellig bilde i den ortodokse kirken
alterbilde # maleri eller treskjæring på alteret i en kirke
skriftrull # lang tekst som rulles sammen i stedet for å bindes
liknelse # kort fortelling som skal lære oss noe
muntlig overlevert # fortalt videre i stedet for skrevet ned`,
  Q: `1 # Hva er en **kilde**? # Noe som kan gi oss kunnskap # Bare en bok som er veldig gammel|Bare noe en lærer har skrevet|Noe vi har drømt om natten # En tekst, et bilde, en bygning eller en samtale kan være en kilde. # Hva bruker du når du skal finne ut av noe?
1 # Hvilken religion har **Koranen** som hellig bok? # Islam # Jødedommen ~ Jødenes viktigste tekst heter Toraen.|Hinduismen ~ De eldste tekstene i hinduismen heter Vedaene.|Buddhismen ~ Tripitaka er en buddhistisk tekstsamling. # Muslimer leser Koranen på arabisk. # Tenk på moskeen.
1 # Hvor mange hoveddeler har den kristne Bibelen? # To # Tre ~ Den jødiske Tanakh har tre deler.|Fem ~ Fem er tallet på Mosebøkene.|Ti # Det gamle testamentet og Det nye testamentet. # Den ene er gammel, og den andre er …
1 # Hvorfor bruker man en peker når man leser fra Toraen? # Man skal ikke ta på skriften # Bokstavene er for små til å se|Rullen er for varm til å holde i|Alle skal få lese hvert sitt ord # Rullen er skrevet for hånd på skinn, og den er hellig. Fett fra fingrene kan skade skriften. # Hva kan skje med gammel blekk hvis mange tar på det? #  r:helligeboker.toraen
1 # Hvilken av disse er en **ting** som kan være en religiøs kilde? # En døpefont fra middelalderen # En matteprøve fra i går|En værmelding for helga|En bruksanvisning til en telefon # Døpefonten viser at folk ble døpt der for mange hundre år siden. # Hva har noe med tro og høytid å gjøre?
2 # Hvorfor kalles Bibelen «et lite bibliotek»? # Den har mange ulike tekster # Den er for tung til å bæres|Man må låne den og levere den tilbake|Den ligger bare på biblioteket # Fortellinger, dikt, lover og brev står samlet mellom to permer. Se på tabellen. # Hva finner du på et bibliotek? # bibelbib
2 # «Herren er min hyrde.» Hva betyr setningen når den leses **billedlig**? # Gud passer på meg # Gud har en flokk med sauer|Jeg skal arbeide som gjeter|Alle bønder er hellige # En hyrde beskytter flokken sin. Bildet sier noe om å føle seg trygg. # Hva gjør en hyrde for sauene? # salme23
2 # Hva er **kulturarv**? # Spor fra fortiden som vi tar vare på # Penger man får når noen i familien dør|Et fag man velger på ungdomsskolen|Nye bygninger som er tegnet i år # Stavkirker, salmer, koster, drakter og fortellinger er eksempler. # Arv er noe man får fra dem som levde før.
2 # Hva er spesielt med Vedaene? # De ble lært utenat lenge før de ble skrevet ned # De ble skrevet av Jesus og disiplene|De handler om vikinger som reiser til India|De er den nyeste hellige boka i verden # I over tusen år lærte prester tekstene bort ved å si dem fram, helt nøyaktig. # Hvordan kan en tekst leve uten papir? # r:helligeboker.vedaene
2 # Hva forteller Det nye testamentet mest om? # Jesus og de første kristne # Hvordan verden ble skapt på seks dager ~ Det står i Det gamle testamentet.|Hvordan Moses førte folket ut av Egypt ~ Det står i Det gamle testamentet.|Hvordan Norge ble samlet til ett rike # De fire evangeliene, historien om de første menighetene og brevene hører til her. # Det «nye» begynner med noen som blir født.
2 # Hvorfor blir en **mandala** av sand feid bort når den er ferdig? # Den skal minne om at alt forandrer seg # Munkene ble ikke fornøyde med fargene|Det er forbudt å ha sand i et tempel|Ingen fikk plass til å lage den større # Det kan ta mange dager å lage den. For buddhister er det en øvelse i å gi slipp. # Hva sier buddhismen om å klynge seg til ting? # r:kunst.mandala
3 # Se på tabellen om Noa og Nuh. Hva er **likt** i de to tekstene? # Et skip redder mennesker og dyr # Alle sønnene blir med om bord|Hovedpersonen heter det samme|Hovedpersonen er med i begge bøkene som konge # Navnet er i slekt, men ikke likt. I Koranen er det en sønn som ikke vil bli med. # Sammenlign rad for rad. # noato
3 # Hvorfor kan samme fortelling finnes både i Toraen, Bibelen og Koranen? # Religionene har vokst fram i det samme området # De tre bøkene er skrevet av den samme mannen|Noen har kopiert bøkene feil på en datamaskin|Alle bøker i verden har de samme fortellingene # Jødedom, kristendom og islam har felles skikkelser, som Abraham, Noa og Moses. # Hvor i verden begynte de tre religionene?
3 # Hva kan en gammel **døpefont** fortelle som en tekst kanskje ikke sier? # At mange har brukt den i lang tid # Hva presten het til fornavn|Nøyaktig hvor mange som trodde på Gud|Hva folk syntes om været # Kanten er slitt der folk har støttet hånden. Slike spor viser hva folk faktisk gjorde. # Se etter ord i katalogen som handler om bruk. # graf
3 # Hva er forskjellen på **bokstavelig** og **billedlig** tolkning? # Rett fram, eller som et bilde på noe # Med tekst, eller med tegninger til|På gammelt språk, eller på nytt språk|Høyt i kirken, eller stille for seg selv # Noen kristne leser skapelsen på sju dager bokstavelig, andre ser den som et bilde på at Gud står bak alt. # Bokstavelig betyr ord for ord.
3 # Dagboka forteller om en gammel salmebok. Hva er det **beste** tegnet på hvilke sanger tippoldemor likte? # At boka er slitt ved tre av dem # At boka lå på loftet hos bestefar|At fødselsdagene er skrevet bakerst|At boka er eldre enn bestefar # Slitte sider viser hva som er brukt mye. # Hva skjer med en side du blar opp hele tiden? # kisteb
3 # Hvorfor er ikoner malt på nesten samme måte i mange hundre år? # Malerne følger faste regler # Malerne kunne bare én farge|Ingen har hatt råd til ny maling|De er kopiert med en maskin # Et ikon skal ikke vise hvor flink maleren er, men hjelpe folk å be. # Hva er bildet til for? # r:kunst.ikon
4 # Hva er det **sikreste** vi kan si når vi leser en salme fra 1600-tallet? # Hva mennesker trodde og følte da # At alt som står i den, er bevist|At alle i Norge sang den hver dag|At den er feil fordi den er gammel # En religiøs tekst er en sikker kilde til hva folk trodde på, uansett hva du selv tror. # Bevis for hva? Tenk på dem som skrev den.
4 # Kirken i Norge brukte latin fram til 1537. Hvilken følge fikk det da tekstene kom på dansk? # Flere kunne forstå det som ble lest # Alle ble prester på kort tid|Ingen gikk lenger i kirken|Bibelen fikk helt nye fortellinger # Vanlige folk kunne ikke latin. Dansk var nær nok norsk til at de fleste kunne følge med. # Hvem kunne latin på den tiden? # oversatt
4 # En forsker finner to tekster om den samme biskopen. Den ene er skrevet av en venn, den andre av en uvenn. Hva bør forskeren gjøre? # Bruke begge og sammenligne dem # Bare bruke vennen, for venner lyver aldri|Bare bruke uvennen, for den er morsommere|Kaste begge, for de er ikke enige # Det de er enige om, er ofte sikrest. Det de er uenige om, viser hva folk kranglet om. # Hva kan du lære av at de er uenige?
4 # Hvorfor er kalligrafi en så viktig kunst i islam? # Ordene fra Koranen skal være vakre # Arabisk skrift kan ikke skrives fort|Man har aldri hatt penner i arabiske land|Det er den eneste måten å lære å lese på # Når man ikke lager bilder av Gud, blir selve skriften et kunstverk. # Hva er det helligste man kan skrive? # r:kunst.arabesk
4 # Hvorfor tar vi vare på en stavkirke, også når mange ikke er kristne? # Den forteller om historien vår # Den er det eneste huset som er av tre|Den er lett å flytte på når det trengs|Loven sier at alle må gå dit hver søndag # Kulturarv handler om å forstå hvor vi kommer fra. Man trenger ikke dele troen for å ta vare på sporene. # Hva mister vi hvis den blir borte? # b:stavkirke
5 # Hva er den største forskjellen på Noa-fortellingen i de to bøkene i tabellen, og hva kan den **bety**? # I Koranen velger en sønn å ikke tro, og valget får følger # I Bibelen finnes det ingen dyr, og da blir båten mindre|I Koranen er det ingen flom, og da er alt en drøm|I Bibelen er Noa konge, og da er det en historie om makt # Små forskjeller kan vise hva hver tekst vil legge vekt på. Her er det at hver enkelt har ansvar for sin egen tro. # Les den nederste raden i tabellen. # noato
5 # «Bibelen sier at jorda ble skapt på sju dager, så da er den gal.» Hvordan ville en kristen som leser **billedlig**, svare? # Teksten vil si noe om hvem, ikke om hvordan # Teksten må være skrevet av en som ikke kunne telle|Teksten er egentlig en oppskrift på en hage|Teksten er bare for dem som arbeider på sju dager # Andre kristne leser den bokstavelig. Mange ser ingen strid mellom fortellingen og det naturvitenskapen har funnet ut. # Hva slags tekst mener de at det er?
5 # Du har fire kilder om påske i ei bygd for 200 år siden. Hvilken passer best for å vite hva **barna** syntes? # Et brev fra ei jente på elleve år # En liste over utgiftene til kirken|Et kart over veiene i bygda|En tale av biskopen til prestene # Den beste kilden er avhengig av hva du spør om. Listen er best hvis du vil vite hva ting kostet. # Hvem kan vite hva barna tenkte?
5 # En tromme står på museum. Hva er det **viktigste** å spørre om for å forstå den? # Hvem brukte den, og hva var den til? # Hvor mye veier den, og hvor bred er den?|Hvor mange besøker museet hver dag?|Kan man få kjøpt en lignende på nettet? # En ting får mening når vi vet hvem den hørte til. Noen museumsting er tatt fra folk, og da er det også et spørsmål om de bør få dem tilbake. # Hva gjør en ting til mer enn tre og skinn?
5 # Hva er likt når jøder skriver Toraen for hånd og munker lager sandmandalaer? # Selve arbeidet er en del av det hellige # Begge deler skal kastes etterpå|Begge deler lages på én time|Begge deler lages for å bli solgt # En skriver kan bruke over et år på en torarull. Her er ikke målet å bli fort ferdig. # Hvorfor bruker de ikke en maskin?`,
  T: [{ sp: "Er kilden en tekst, en ting eller en muntlig kilde?", kurver: ["Tekst", "Ting", "Muntlig"], hva: ["er tekster", "er ting", "er muntlige kilder"], hint: "Kan du lese den, ta på den, eller må du lytte til noen?", ting: `0 # et brev fra Paulus
0 # en kristen lov fra middelalderen
0 # en salme i salmeboka
0 # et vers fra Koranen
0 # en dagbok fra en prest
1 # en døpefont av stein
1 # en bønnematte
1 # en grav fra vikingtiden
1 # en runebomme # Trommen er en ting, men figurene på den kan også «leses»
1 # en stavkirke
2 # en bestemor som forteller om jul på 1950-tallet
2 # et intervju med en imam
2 # en joik lært av bestefar # # 2
2 # en fortelling som er fortalt videre i slekten` }, { fra: 2, sp: "Leses dette best bokstavelig eller billedlig?", kurver: ["Bokstavelig", "Billedlig"], hva: ["er ment bokstavelig", "er ment billedlig"], hint: "Kan det være sant ord for ord? Eller er det et bilde på noe?", vekt: 3, ting: `0 # «Gudstjenesten begynner klokka elleve.»
0 # «Stavkirken på Urnes er bygd av tre.»
0 # «Presten skrev under 4. mai.»
0 # «Du skal ikke stjele.»
0 # «Skriftrullen er 30 meter lang.»
1 # «Jeg er verdens lys.» # Jesus sier dette i Bibelen. Det handler om å vise vei
1 # «Herren er min hyrde.» # Gud passer på
1 # «Dere er jordas salt.» # Salt gir smak og bevarer maten # 2
1 # «Koranen er et lys på veien.»
1 # «Sinne er som å holde i en glødende kullbit.» # Den som holder i sinnet, brenner seg selv
1 # «Troen kan flytte fjell.» # Tro kan gi krefter til store ting` }],
  S: `1 # Bibelen er satt sammen av mange tekster. # Bibelen er skrevet av én mann på én dag.
1 # Et kirkebygg kan være en kilde. # Bare bøker kan være kilder.
2 # Noen tekster ble fortalt lenge før de ble skrevet ned. # Alle hellige tekster ble trykt med en gang.
2 # Salmene i Bibelen er dikt og sanger. # Salmene i Bibelen er matoppskrifter.
3 # Moses er med i både Toraen, Bibelen og Koranen. # Moses er bare med i norrøne fortellinger.
3 # Troende kan tolke den samme teksten ulikt. # Alle troende tolker alle tekster likt.
4 # En hellig tekst er en sikker kilde til hva folk trodde. # En hellig tekst kan aldri brukes som kilde.
4 # Kunst i en kirke kan vise hvem som hadde makt og penger. # Kunst i en kirke kan bare vise farger.
5 # Den beste kilden er avhengig av spørsmålet. # Den eldste kilden er alltid best.
5 # Bibelen finnes på samiske språk. # Bibelen finnes bare på latin.`,
  K: `23 # Du finner en gammel ting i en kirke. Sett arbeidet i rekkefølge. # Se nøye på tingen og beskriv den|Finn ut hvor gammel den er|Finn ut hva den ble brukt til|Forklar hva den forteller om menneskene # Begynn med det du kan se. # Først ser man, så undersøker man, og til slutt forklarer man.
34 # Hvordan ble de hellige tekstene til boka på bordet? Sett i rekkefølge. # Fortellingene blir fortalt muntlig|Tekstene blir skrevet for hånd|Bøkene blir trykt med trykkpresse|Folk leser dem på mobilen # Begynn før det fantes papir. # Trykkpressen kom til Europa rundt 1450.
45 # Du skal sammenligne to tekster om Noa. Sett arbeidet i rekkefølge. # Les begge tekstene nøye|Skriv ned det som er likt|Skriv ned det som er ulikt|Tenk over hva forskjellene kan bety # Man må lese før man kan sammenligne. # Det siste steget er det viktigste: Hva vil hver tekst fortelle?`,
  L: `1 # Den hellige boka i kristendommen heter [Bibelen|Vedaene]. Den har [to|sju] deler.
2 # Å lese en tekst ord for ord kalles [bokstavelig|billedlig] tolkning. Å lete etter meningen bak bildene kalles [billedlig|bokstavelig] tolkning.
3 # I Koranen heter Noa [Nuh|Isa], og Moses heter [Musa|Mekka]. De er [felles|hemmelige] skikkelser for tre religioner.
45 # En religiøs tekst er ikke et [bevis|dikt] for at noe skjedde, men den er en sikker kilde til hva folk [trodde på|spiste].`,
  E: [[1, 3, 2, (n, r) => { const l = r.trekk(BOKHUS, n < 2 ? 3 : 4); return r.sjanse(.5) ? { type: "par", sp: "Hvilken hellig tekst hører til hvilken religion?", par: l, hint: "Ta dem du kjenner først.", losning: l.map(x => `${x[0]}: **${x[1]}**`).join("\n") } : { type: "valg", sp: `Hvilken hellig tekst hører til **${l[0][1]}**?`, svar: l[0][0], feil: r.trekk(BOKHUS.filter(x => x !== l[0]), 3).map(x => x[0]), hint: "Tenk på hva du har sett i gudshusene.", losning: { t: `**${l[0][0]}** hører til ${l[0][1]}.`, f: F.bilde("helligeboker", { ...ALT, lys: [["bibelen", "koranen", "toraen", "vedaene", "tripitaka", "guru"][BOKHUS.indexOf(l[0])]], navn: [["bibelen", "koranen", "toraen", "vedaene", "tripitaka", "guru"][BOKHUS.indexOf(l[0])]], anim: false }) } }; }]],
  RA: `Boka i islam # Koranen # Vedaene|Toraen|Bibelen
Boka i kristendommen # Bibelen # Koranen|Vedaene|Talmud
Eldst i hinduismen # Vedaene # Koranen|Toraen|Bibelen
Tre kurver # Tripitaka # Toraen|Vedaene|Koranen
Rull på hebraisk # Toraen # Koranen|Tripitaka|Vedaene
Noa i Koranen # Nuh # Musa|Isa|Ibrahim
Moses i Koranen # Musa # Nuh|Isa|Yusuf
Lest ord for ord # bokstavelig # billedlig|muntlig|skriftlig
Bilde på noe annet # billedlig # bokstavelig|muntlig|nøyaktig
Fortelling om Jesus # evangelium # salme|lov|sura
Vakker skrift # kalligrafi # mosaikk|ikon|mandala
Små biter av stein # mosaikk # ikon|kalligrafi|mandala
Hellig bilde med gull # ikon # mandala|arabesk|mosaikk
Mønster i sand # mandala # ikon|arabesk|mosaikk`
});

/* ============================== FAGORD ============================== */
const ORDDEL = [["mono", "én", "monoteisme", "tro på én gud"], ["poly", "mange", "polyteisme", "tro på mange guder"], ["teisme", "tro på gud", "ateisme", "å ikke tro på noen gud"], ["filo", "venn av", "filosofi", "kjærlighet til visdom"], ["sofi", "visdom", "filosofi", "kjærlighet til visdom"]];
Object.assign(FIG, {
  gudstro: () => F.tabell([["Ord", "Mener om Gud"], ["monoteist", "det finnes én Gud"], ["polyteist", "det finnes flere guder"], ["ateist", "det finnes ingen gud"], ["agnostiker", "vi kan ikke vite det"]]),
  byggord: () => F.flyt(["mono = én", "teos = gud", "monoteisme = tro på én gud"]),
  ordiruter: () => F.tabell([["Fagord", "Kristendom", "Islam", "Jødedom"], ["gudshus", "kirke", "moske", "synagoge"], ["leder", "prest", "imam", "rabbiner"], ["hellig tekst", "Bibelen", "Koranen", "Toraen"]]),
  fire: () => F.chat([["Ada", "Jeg tror på Gud, og jeg ber hver kveld."], ["Bo", "Jeg tror ikke at det finnes noen gud."], ["Cai", "Jeg tror ingen kan vite det sikkert."], ["Dina", "I tempelet vårt ber vi til flere guder."]]),
  setning: () => F.kilde("I kirken gjør de slike greier med vann, og hun som bestemmer der, sier noen ord.", { slag: "Fra en elevtekst", tenkt: true })
});
femte({
  id: "kr5-begreper", navn: "Fagord som åpner dører", ikon: "🗝️", om: "Monoteisme, ritual, ateist og andre ord du trenger for å snakke presist om tro.",
  forklar: () => [
    { t: "Et **fagord** er som en nøkkel. Med ett ord kan du si noe som ellers ville tatt en hel setning. «Hun leder bønnen i moskeen» blir til *imam*. I dette fjellet av ord hjelper det å sortere: Er det en *person*, et *sted*, en *tekst*, en *handling* eller en *tanke*?", f: FIG.ordiruter() },
    { t: "Mange fagord er **satt sammen** av greske ord. *Mono* betyr én, *poly* betyr mange, og *teos* betyr gud. Da kan du regne ut hva ordet betyr, selv om du aldri har sett det før!", f: FIG.byggord() },
    { t: "Fire ord om å **tro eller ikke tro**. En *monoteist* tror på én gud, og en *polyteist* på flere. En *ateist* tror ikke at det finnes noen gud. En *agnostiker* mener at vi ikke kan vite det sikkert. Alle disse kan være kloke og gode mennesker.", f: FIG.gudstro() },
    { t: "**Livssyn** er det du mener om verden, mennesker og hva som er rett. Noen har et *religiøst* livssyn, der Gud eller guder er med. Andre har et *ikke-religiøst* livssyn, for eksempel humanisme. Trykk på figurene, og se fire store spørsmål et livssyn prøver å svare på.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "Et **ritual** er en handling som gjøres på en fast måte og har en dypere mening. Dåp, bønn mot Mekka og å tenne sabbatslys er ritualer. Å pusse tennene er en *vane*. Forskjellen er meningen bak.", f: F.bilde("bonn", { navn: true }) },
    { t: "Når noe er **hellig**, er det satt til side fra det vanlige og skal behandles med ekstra respekt. Det kan være et sted, en tekst, en dag eller et navn. Det som er hellig for noen, er ikke alltid hellig for andre. Men alle kan vise *respekt*.", f: F.bilde("symboler", { navn: true }) },
    { t: "**Husk:** Gjett aldri bare på lyden av et fagord. Del det opp, finn et eksempel, og bruk det i en setning. **Vanlig feil:** å blande *ateist* og *agnostiker*. Ateisten svarer nei på om Gud finnes. Agnostikeren svarer: Det går ikke an å vite." }
  ],
  B: `monoteisme # troen på at det finnes én gud
polyteisme # troen på at det finnes flere guder
ateist # en som ikke tror at det finnes noen gud
agnostiker # en som mener at man ikke kan vite om Gud finnes
livssyn # det du mener om verden, mennesker og rett og galt
ritual # en fast handling med en dypere mening
hellig # satt til side og behandlet med ekstra respekt
menighet # gruppe som hører sammen om en religion på et sted
symbol # et tegn som står for noe mer
profet # en som bringer budskap fra Gud
pilegrim # en som reiser til et hellig sted
misjon # å spre troen sin til andre
etikk # tanker om hva som er rett og galt
dogme # noe en religion har bestemt at man skal tro på
å konvertere # å gå over til en annen religion
sekulær # som ikke har med religion å gjøre
dialog # en samtale der begge vil forstå
fordom # en mening om noen man ikke kjenner`,
  Q: `1 # Hva betyr **monoteisme**? # Tro på én gud # Tro på mange guder ~ Det heter polyteisme.|Tro på ingen gud ~ Det heter ateisme.|Tro på seg selv # Mono betyr én, og teos betyr gud. # Hva betyr mono i ordet monolog?
1 # Hva kaller vi en som **ikke** tror at det finnes noen gud? # Ateist # Agnostiker ~ Agnostikeren mener at vi ikke kan vite.|Monoteist ~ Monoteisten tror på én gud.|Pilegrim ~ Pilegrimen reiser til et hellig sted. # Den lille a-en foran betyr «uten». # «A» foran et gresk ord betyr uten.
1 # Hva er et **symbol**? # Et tegn som står for noe mer # En sang man kan utenat|En leder i en menighet|Et sted der man ber # Korset, davidsstjernen og hjulet er symboler. # Hva er et hjerte tegn på?
1 # Hvilken av disse er et **ritual**? # Å bli døpt med vann # Å vente på bussen|Å spise frokost foran TV-en|Å regne et mattestykke # Dåpen gjøres på en fast måte og har en dypere mening. # Hvilken av dem har en mening ut over selve handlingen?
1 # Hvem er en **pilegrim**? # En som reiser til et hellig sted # En som selger lys i kirken|En som bygger tårn på moskeer|En som ikke tror på noe # Muslimer reiser til Mekka, og kristne kan gå til Nidaros. # Tenk på hajj og Nidaros.
2 # Bo skriver en ting i chatten som passer til ett av ordene. Hva er Bo? # Ateist # Monoteist ~ Det passer på Ada.|Polyteist ~ Det passer på Dina.|Agnostiker ~ Det passer på Cai. # Bo tror ikke at det finnes noen gud. # Les bare linjen til Bo. # fire
2 # Cai mener at ingen kan vite om Gud finnes. Hva kaller vi en slik person? # Agnostiker # Ateist ~ Ateisten tror ikke at noen gud finnes.|Polyteist ~ Polyteisten tror på flere guder.|Profet ~ En profet bringer budskap fra Gud. # Gnosis betyr kunnskap på gresk. «A» foran betyr uten. # Tenk på ordet for «uten kunnskap».
2 # Hva betyr det at noe er **hellig**? # Det skal behandles med ekstra respekt # Det er laget av gull eller sølv|Det er eldre enn tusen år|Det er forbudt å snakke om det # Det kan være en enkel bok, en stein eller en dag. Verdien ligger ikke i prisen. # Hvordan behandler jøder Toraen?
2 # Hva er forskjellen på en **vane** og et **ritual**? # Ritualet har en dypere mening # Vanen blir alltid gjort av prester|Ritualet tar alltid lengst tid|Vanen er forbudt på helligdager # Å vaske hendene før middag er en vane. Å vaske seg før bønnen i islam er et ritual. # Begge gjør man ofte. Hva er ulikt?
2 # Hvilket fagord passer på både en kirke, en moske og en synagoge? # Gudshus # Alter|Minaret|Livssyn # Et gudshus er et sted der mennesker samles for å be. # Finn ordet som gjelder alle tre. # ordiruter
2 # Hva er et **livssyn**? # Det man mener om verden og livet # Hvor godt man ser uten briller|En sykdom i øynene|Et bilde av livet i gamle dager # Et livssyn kan være religiøst eller ikke-religiøst. # Hva slags spørsmål handler det om? # b:livssyn
3 # Islam, jødedom og kristendom har noe til felles. Hvilket ord passer? # Monoteistiske # Polyteistiske ~ Det betyr å tro på flere guder.|Ateistiske ~ Det betyr å ikke tro på noen gud.|Sekulære # Alle tre lærer at det finnes én Gud. # Hvor mange guder tror de på?
3 # Hva betyr **sekulær**? # Som ikke har med religion å gjøre # Som er skrevet på latin|Som bare er for munker og nonner|Som er eldre enn kristendommen # Stortinget er en sekulær forsamling. En gudstjeneste er religiøs. # Det er nesten det motsatte av religiøs.
3 # Hva er det beste eksempelet på **misjon**? # En kristen reiser ut for å fortelle om Jesus # En jødisk familie tenner lys på fredag|En muslim faster i ramadan|En buddhist mediterer alene # Misjon handler om å spre troen sin. Vi kaller den som gjør det, misjonær. # Hvem prøver å få andre til å bli med?
3 # Elevteksten er upresis. Hvilken setning sier det **samme med fagord**? # Presten døper barnet # Rabbineren leser fra Toraen|Menigheten feirer nattverd|Imamen leder bønnen # «Greier med vann» er dåp, og «hun som bestemmer» er presten. # Hva brukes vann til i kirken? # setning
3 # Hva er **dialog**? # En samtale der begge vil forstå # En krangel der den ene vinner|En tale som bare én holder|En test med ja og nei # I en dialog er det lov å være uenig. Målet er å forstå hverandre bedre. # I en monolog snakker én. Hva gjør man i en dialog? # b:samtale
3 # Hva gjør en person som **konverterer**? # Går over til en annen religion # Reiser til et hellig sted ~ Det gjør en pilegrim.|Oversetter en hellig tekst|Slutter å snakke i en time # Alle i Norge har rett til å skifte religion eller livssyn, eller å gå ut av en religion. # «Konvertere» kan også bety å gjøre om til noe annet.
4 # Et ord slutter på **-teisme**. Hva vet du da? # Det handler om tro på gud # Det handler om naturen|Det handler om penger|Det handler om sykdom # Teos er gresk for gud. Monoteisme, polyteisme og ateisme har alle denne delen. # Hva har monoteisme og ateisme til felles?
4 # Kan en **ateist** ha et livssyn? # Ja, for et livssyn trenger ikke å ha en gud # Nei, for livssyn er bare for religiøse|Nei, for ateister mener ikke noe|Ja, men bare hvis hun er medlem av en kirke # En humanist kan være ateist og ha klare tanker om verden, mennesker og rett og galt. # Hva handler et livssyn om?
4 # Hvilken setning bruker ordet **fordom** riktig? # Det er en fordom at alle som bruker hijab, er tvunget til det # Det er en fordom at vann koker når det blir varmt nok|Det er en fordom at kirken har en døpefont|Det er en fordom at ramadan er en måned # En fordom er en mening om en hel gruppe, uten at man har spurt dem. De andre setningene er fakta. # Hvilken setning dømmer mennesker uten å spørre?
4 # Læreren skriver «religiøst overhode». Hvilket **mer presist** ord bør du bruke om lederen i en synagoge? # Rabbiner # Imam ~ Imamen leder bønnen i en moske.|Prest ~ Presten arbeider i en kirke.|Munk # Fagord er presise fordi de passer bare til noe bestemt. # Hvilken religion har synagoger?
4 # Norrøn religion og hinduisme har noe til felles. Hvilket ord kan brukes om begge? # Polyteisme # Monoteisme ~ Der er det bare én gud.|Ateisme|Agnostisisme # Begge har mange guder. Men noen hinduer tror at alle gudene er sider av det samme guddommelige. # Tenk på Odin, Tor og Frøya, og på Ganesha og Lakshmi.
5 # Hvorfor er det nyttig at fagordet **gudshus** finnes, når vi har ordene kirke, moske og synagoge? # Vi kan snakke om dem alle under ett # Vi slipper å lære de tre andre ordene|Det er kortere enn ordet kirke|Det er bare lov å bruke ett ord i KRLE # Overordnede ord hjelper oss å sammenligne. Slik er frukt et nyttig ord for epler og pærer. # Tenk på forholdet mellom frukt og eple.
5 # «Hun er agnostiker, altså bryr hun seg ikke om religion.» Hva er galt i setningen? # Hun kan være svært opptatt av spørsmålet # Agnostikere er alltid medlem av en menighet|Agnostikere tror på flere guder samtidig|Agnostikere finnes bare i Hellas # Å mene at man ikke kan vite, er ikke det samme som å ikke bry seg. # Hva mener egentlig en agnostiker?
5 # Hvilken setning blander **fakta** og **tro**? # Det er bevist at Muhammed møtte engelen Gabriel # Muslimer tror at Muhammed møtte engelen Gabriel|Koranen har 114 suraer|Muhammed døde i år 632 # At muslimer tror det, er et faktum. Men om møtet skjedde, er et spørsmål om tro. # Hvilken setning sier at noe er bevist, selv om det handler om tro?
5 # Et minutts stillhet på en skole etter en ulykke: Er det et ritual? # Ja, det gjøres på en fast måte og betyr noe # Nei, for bare prester kan lage ritualer|Nei, for ingen sier noe mens det skjer|Ja, for det er alltid Gud man tenker på da # Ritualer kan også være ikke-religiøse. Flagget på halv stang er et annet eksempel. # Må et ritual handle om religion?
5 # Hvilket ord er **mest** presist i denne setningen? «Familien til Omar er … og går i moskeen på fredager.» # muslimer # religiøse|troende|monoteister # Alle ordene kan være riktige, men «muslimer» sier mest. Kristne og jøder er også monoteister. # Hvilket ord passer bare på dem som går i en moske?`,
  T: [{ sp: "Hva slags fagord er dette?", kurver: ["Person", "Sted", "Tekst", "Handling"], utvalg: 3, hva: ["er ord for personer", "er ord for steder", "er ord for tekster", "er ord for handlinger"], hint: "Sett ordet inn i en setning: Er det noen, noe, et sted eller noe man gjør?", ting: `0 # rabbiner
0 # imam
0 # profet
0 # pilegrim
0 # disippel
0 # ateist # # 1
1 # synagoge
1 # moske
1 # kloster
1 # stupa # # 2
1 # Mekka
1 # Nidaros
2 # evangelium # # 2
2 # Toraen
2 # hadith # # 2
2 # salme
2 # Koranen
3 # dåp
3 # hajj # # 1
3 # bønn
3 # meditasjon
3 # nattverd
3 # faste` }, { fra: 2, vekt: 3, sp: "Hvem kunne sagt dette?", kurver: ["Monoteist", "Polyteist", "Ateist", "Agnostiker"], utvalg: 3, hva: ["kunne en monoteist sagt", "kunne en polyteist sagt", "kunne en ateist sagt", "kunne en agnostiker sagt"], hint: "Én gud, flere guder, ingen gud, eller «vi kan ikke vite»?", ting: `0 # «Det finnes bare én Gud, og han har skapt alt.»
0 # «Hør, Israel, Herren er én.»
0 # «Det er ingen gud uten Gud.»
1 # «I dag ber jeg til Lakshmi, og i morgen til Ganesha.»
1 # «Tor passer på oss, og Frøya gir gode avlinger.»
1 # «Hver gud har sitt ansvar.»
2 # «Jeg tror at mennesker har funnet på gudene.»
2 # «Jeg tror ikke at noen gud finnes.»
2 # «Verden kan forklares uten noen gud.»
3 # «Ingen kan bevise det ene eller det andre.»
3 # «Kanskje, kanskje ikke. Det går ikke an å vite.»
3 # «Spørsmålet om Gud er for stort for menneskehjernen.» # # 2` }],
  S: `1 # En moske er et gudshus. # En moske er en hellig tekst.
1 # Et kors er et symbol. # Et kors er en profet.
2 # Poly betyr mange. # Poly betyr ingen.
2 # Et livssyn kan være uten en gud. # Alle livssyn har en gud.
3 # Jødedommen er monoteistisk. # Jødedommen er polyteistisk.
3 # Et ritual gjøres på en fast måte. # Et ritual er alltid hemmelig.
4 # En ateist og en agnostiker mener ikke det samme. # Ateist og agnostiker er to ord for det samme.
4 # Å konvertere er å skifte religion. # Å konvertere er å gå på tur til et hellig sted.
5 # At noen tror på noe, kan være et faktum. # At noen tror på noe, betyr at det er bevist.
5 # Man kan ha fordommer uten å vite om det. # Bare onde mennesker har fordommer.`,
  L: `1 # En som ikke tror på noen gud, kalles [ateist|imam]. En som tror på én gud, kalles [monoteist|polyteist].
2 # Ordet monoteisme er satt sammen av mono, som betyr [én|mange], og teos, som betyr [gud|bok].
3 # Dåp er et eksempel på et [ritual|gudshus], og davidsstjernen er et [symbol|ritual].
4 # En [agnostiker|monoteist] mener at vi ikke kan vite om Gud finnes, mens en [ateist|profet] ikke tror at noen gud finnes.
5 # En regel i Norge er [sekulær|hellig] når den ikke bygger på religion. Å snakke sammen for å forstå kalles [dialog|misjon].`,
  E: [[2, 5, 1.6, (n, r) => { const x = r.av(ORDDEL), f = r.trekk(["én", "mange", "tro på gud", "venn av", "visdom", "hellig bok", "reise"].filter(y => y !== x[1]), 3); return r.sjanse(.5) ? { type: "valg", sp: `Hva betyr orddelen **${x[0]}** i ordet *${x[2]}*?`, svar: x[1], feil: f, hint: `Hele ordet betyr «${x[3]}».`, losning: `**${stor(x[0])}** betyr «${x[1]}». Derfor betyr ${x[2]}: ${x[3]}.` } : { type: "valg", sp: `Et ord er satt sammen av en del som betyr «${x[1]}». Hvilket ord kan det være?`, svar: x[2], feil: r.trekk(["ritual", "symbol", "menighet", "pilegrim", "sakrament"], 3), hint: `Orddelen er ${x[0]}.`, losning: `**${stor(x[2])}** har delen ${x[0]}, som betyr «${x[1]}». Hele ordet betyr ${x[3]}.` }; }]],
  RA: `Tro på én gud # monoteisme # ateisme|polyteisme|humanisme
Tro på flere guder # polyteisme # ateisme|monoteisme|agnostiker
Tror ikke på noen gud # ateist # pilegrim|profet|monoteist
«Vi kan ikke vite» # agnostiker # ateist|imam|misjonær
Mono betyr # én # mange|gud|uten
Poly betyr # mange # én|gud|uten
Teos betyr # gud # én|bok|bønn
Fast handling, mening # ritual # symbol|vane|dogme
Tegn for noe mer # symbol # ritual|dogme|misjon
Skifte religion # konvertere # tolke|meditere|faste
Spre troen # misjon # dialog|faste|diakoni
Uten religion # sekulær # hellig|kosher|muntlig
Samtale for å forstå # dialog # monolog|krangel|misjon
Rett og galt # etikk # kultur|ritual|symbol`
});

/* ============================== LIVETS STORE DAGER ============================== */
Object.assign(FIG, {
  livsfaser: () => F.flyt(["Å bli født: velkommen", "Å bli stor: nytt ansvar", "Å gifte seg: løfter", "Å dø: farvel"]),
  aar1736: () => F.tidslinje([[1736, "Konfirmasjon påbudt"], [1912, "Frivillig i kirken"], [1951, "Første borgerlige"], [2025, "Mange valg"]]),
  ulike: () => F.tabell([["Religion eller livssyn", "Når barnet er blitt stort"], ["kristendom", "konfirmasjon, rundt 14 til 15 år"], ["jødedom", "bar mitsva 13 år, bat mitsva 12 eller 13 år"], ["hinduisme", "hellig tråd, for noen gutter"], ["sikhisme", "dåp (amrit), når man selv er klar"], ["humanisme", "humanistisk konfirmasjon"]]),
  mina: () => F.kilde("Mamma er kristen og pappa er humanist. Vi hadde en fest i hagen der begge besteforeldrene holdt tale. Så fikk jeg navnet mitt.", { slag: "intervju", hvem: "Mina, 10 år", tenkt: true }),
  brud: () => F.kilde("Vi gikk rundt den hellige ilden sju ganger. For hver runde ga vi hverandre et løfte.", { slag: "intervju", hvem: "Priya, om bryllupet sitt", tenkt: true }),
  sorgkort: () => F.kilde("Vi sørger med dere. Vi vet ikke hva vi skal si, men vi kommer med middag på torsdag.", { slag: "post", tittel: "Kort til en familie i sorg", tenkt: true })
});
femte({
  id: "kr5-overgang", navn: "Livets store dager", ikon: "🎉", om: "Fødsel, å bli stor, bryllup og farvel: hvordan markerer folk overgangene?",
  forklar: () => [
    { t: "Alle mennesker blir født, vokser opp og dør. Overalt i verden markerer folk de store **overgangene** med faste handlinger. Vi kaller dem *overgangsritualer* eller *livsløpsseremonier*. De sier til den det gjelder: Nå er du en ny utgave av deg selv, og vi er sammen med deg.", f: FIG.livsfaser() },
    { t: "**Velkommen!** Kristne *døper* ofte barnet i kirken. I islam hvisker mange bønneropet i øret til den nyfødte, og etter sju dager feirer noen *aqiqa*, der barnet får navn og man deler mat med fattige. Humanister kan ha *navnefest*. Trykk på bildet.", f: F.bilde("navnefest", { utforsk: true }) },
    { t: "**Å bli stor.** I kirken heter det *konfirmasjon*, som betyr å bekrefte. Man bekrefter dåpen, og Gud bekrefter løftet sitt. Jøder har *bar mitsva* og *bat mitsva*. Mange ungdommer velger *humanistisk konfirmasjon*. Finn det som er likt i de to bildene du får se nå.", f: F.bilde("konfirmasjon", { utforsk: true }) },
    { t: "Her er den humanistiske. Begge har kurs på forhånd, finklær, musikk og familie. Forskjellen er *innholdet*: Den ene handler om tro på Gud, den andre om å bli et selvstendig og ansvarlig menneske.", f: F.bilde("humankonfirmasjon", { utforsk: true }) },
    { t: "**Å gifte seg.** Når to gifter seg, gir de løfter mens andre hører på. I hinduismen går paret rundt en hellig ild. I jødiske bryllup står paret under en baldakin, *chuppa*, og et glass knuses. I islam skriver man under en avtale. I Norge kan man også gifte seg hos kommunen, uten religion.", f: FIG.brud() },
    { t: "**Farvel.** Når noen dør, hjelper ritualene dem som er igjen. Jøder og muslimer gravlegger vanligvis den døde så fort som mulig. Hinduer kremerer ofte den døde, og tror at sjelen fødes på nytt. Kristne begraver eller kremerer, med håp om å møtes igjen. Humanister minnes livet som ble levd.", f: F.bilde("begravelse", { navn: true }) },
    { t: "**Husk:** Se etter tre ting i hvert ritual: *Hva gjør de? Hva sier de? Hva betyr det?* **Vanlig feil:** å tro at alle i en religion gjør det likt. Familier blander, velger og lager sine egne måter. Blir du trist av å tenke på noen som er død, så snakk med en voksen. Det hjelper å dele.", f: FIG.mina() }
  ],
  DEL: [{ g: "12", b: "konfirmasjon", k: "kappe prest familie kors" }, { g: "123", b: "humankonfirmasjon", k: "tale ungdom bevis musikk" }, { g: "23", b: "dap", k: "font vann fadder lys prest", t: { fadder: "De lover å følge barnet mens det vokser opp.", prest: "Leder dåpen og sier navnet på Gud.", font: "Det store karet på fot.", vann: "Helles tre ganger over hodet.", lys: "Noe familien får med hjem som minne." } }, { g: "345", b: "navnefest", k: "barnet foreldre tale lys" }],
  B: `overgangsritual # fast handling når livet går over i en ny fase
konfirmasjon # ungdommen bekrefter dåpen i kirken
humanistisk konfirmasjon # kurs og feiring uten religion for ungdom
bar mitsva # en jødisk gutt blir religiøst voksen
bat mitsva # en jødisk jente blir religiøst voksen
navnefest # feiring av et nytt barn uten religion
aqiqa # muslimsk feiring av et nyfødt barn
fadder # voksen som lover å følge barnet etter dåpen
vigsel # selve handlingen der to blir gift
kremasjon # at den døde blir brent til aske
sørge # å ha det vondt fordi noen er borte
chuppa # baldakinen i et jødisk bryllup
askespredning # å spre asken på fjellet eller sjøen
minnestund # samling der man forteller om den som er død`,
  Q: `1 # Hva betyr ordet **konfirmasjon**? # Bekreftelse # Avslutning|Overraskelse|Undervisning # Den som blir konfirmert, bekrefter dåpen sin. Mange mener at det også er Gud som bekrefter. # Å konfirmere en beskjed er å si at den stemmer.
1 # Hva heter det når en jødisk gutt på 13 år blir religiøst voksen? # Bar mitsva # Aqiqa ~ Aqiqa er for nyfødte i islam.|Konfirmasjon ~ Det er i den kristne kirken.|Navnefest ~ Det er for små barn. # Gutten leser høyt fra Toraen i synagogen. Jenter har bat mitsva. # Navnet har to ord og begynner på «bar».
1 # Hvem kan ha en **navnefest**? # Alle som vil feire et nytt barn # Bare familier som er medlem av kirken|Bare barn som er født på en søndag|Bare folk som bor i en by # Navnefesten er ikke knyttet til en religion. Man leser dikt, synger og ønsker barnet velkommen. # Er festen knyttet til en religion? # b:navnefest
1 # Hva lover to personer når de gifter seg? # Å være der for hverandre # Å aldri være uenige om noe|Å flytte til et annet land|Å bytte jobb hvert år # Ordene er ulike i ulike religioner, men løfter er med nesten overalt. # Hva er et løfte?
1 # Hva er meningen med en begravelse for dem som er igjen? # Å ta farvel sammen # Å bli fort ferdig med å være lei seg|Å spise mest mulig kake|Å finne på et nytt navn # Å gråte, synge og fortelle minner sammen kan være god hjelp. # Hvem er samlet, og hvorfor?
2 # Hva er **likt** ved konfirmasjon i kirken og humanistisk konfirmasjon? # Man går på kurs og feirer etterpå # Man bekrefter dåpen sin foran alteret|Man skriver under på at man tror på Gud|Man må ha på seg hvit kappe # Innholdet er ulikt, men begge markerer at man er på vei til å bli voksen. # Hva finner du i begge bildene i forklaringen?
2 # Hvor gammel er en jødisk gutt når han har bar mitsva? # 13 år # 7 år|10 år|18 år # Fra da av har han selv ansvar for å følge budene. Jenter er 12 eller 13. # Han er i begynnelsen av tenårene.
2 # Hva gjør mange muslimer med en nyfødt baby? # Hvisker bønneropet i øret # Dypper hele barnet i havet|Setter en krone på hodet|Tenner åtte lys ved senga # Det første barnet hører, skal være ord om Gud. # Det er noe barnet skal høre.
2 # Hva skjer i et hinduistisk bryllup? # Paret går rundt en hellig ild # Paret knuser et glass under en baldakin ~ Det er en jødisk skikk.|Paret blir døpt på nytt|Paret faster i en hel måned # Ilden er vitne til løftene. Ofte går de sju skritt eller sju runder. # Les hva Priya forteller. # brud
2 # Hva er **kremasjon**? # At den døde blir brent # At den døde blir lagt i jorda|At man holder en minnetale|At man går i svarte klær # Asken legges i en urne. Hinduer kremerer nesten alltid. Muslimer og ortodokse jøder gjør det vanligvis ikke. # Etterpå er det aske igjen.
2 # Hva var nytt i Norge i **1951**? # Den første borgerlige konfirmasjonen # Den første dåpen i en stavkirke|Det første bryllupet i en kirke|Den første begravelsen med blomster # 34 ungdommer i Oslo ble konfirmert uten kirken. I dag velger mange tusen dette hvert år. # Se på tidslinjen. # aar1736
3 # I 1736 ble konfirmasjonen påbudt i Norge. Hvilken følge fikk det? # Barn måtte lære å lese # Alle barn måtte bli prester|Barn fikk lov til å gifte seg|Skolene ble stengt om vinteren # Man måtte kunne lese katekismen for å bli konfirmert. Tre år senere kom en lov om skole for alle. # Hva måtte man kunne for å svare presten? # aar1736
3 # Hvorfor gravlegger mange jøder og muslimer den døde så raskt? # Det er en måte å vise respekt på # De har ikke tid til å sørge|De vil spare penger på blomster|Det er en regel fra kommunen # I varme land var det også praktisk. I Norge kan det ta litt lengre tid på grunn av reglene her. # Hva skylder man et menneske som er død?
3 # Hva er **overgangen** i et bryllup? # Fra å være to til å bli en ny familie # Fra å være fattig til å bli rik|Fra å være barn til å bli ungdom|Fra å være hjemme til å reise bort # Et overgangsritual viser at noe er forandret, både for dem det gjelder og for alle rundt. # Hva er annerledes dagen etter?
3 # Hvorfor er det ofte **vitner** og gjester til stede ved slike ritualer? # Løftene blir viktigere når andre hører dem # Uten gjester er det forbudt å spise kake|Ritualet virker bare med over hundre gjester|Gjestene skal gi karakterer etterpå # Fellesskapet sier: Vi har sett det, og vi vil hjelpe dere med å holde det. # Hva er forskjellen på å love noe alene og foran andre?
3 # Se på tabellen. Hvilken av dem skiller seg ut fordi alderen **ikke** er bestemt? # Sikhisme # Kristendom ~ Der er det vanlig å være rundt 14 til 15 år.|Jødedom ~ Der er alderen 12 eller 13 år.|Humanisme ~ Humanistisk konfirmasjon skjer også når man er rundt 14 til 15 år. # I sikhismen blir man døpt når man selv er klar for å leve etter reglene. # Se etter «når man selv er klar». # ulike
3 # Hva er det fineste med kortet til familien i sorg? # De tilbyr hjelp, ikke bare ord # De forklarer hvorfor det skjedde|De ber familien slutte å gråte|De forteller om sin egen ferie # Mange vet ikke hva de skal si. Å være der og gjøre noe enkelt kan bety mye. # Hva skal skje på torsdag? # sorgkort
4 # Mina fikk navnet sitt i en fest i hagen. Hvorfor valgte familien det, tror du? # De ville at begge livssynene skulle få plass # De hadde glemt når dåpen skulle være|Det er forbudt å døpe barn om sommeren|Prester har ikke lov til å være i hager # Når foreldre har ulike livssyn, finner mange en løsning som begge kan være glade i. # Hva sier hun om foreldrene sine? # mina
4 # Hvilken del av konfirmasjonen i kirken har **ikke** en likhet i den humanistiske? # Forbønn ved alteret # Et kurs på forhånd|En fest med familien|Taler og musikk # I forbønnen ber presten til Gud for hver enkelt. Det passer ikke i en seremoni uten religion. # Hva handler om Gud?
4 # Det brukes vann i dåp, ild i hinduistiske bryllup og lys i begravelser. Hvorfor bruker ritualer slike ting? # De er lette å forstå uten ord # De er billigere enn alt annet|De er påbudt i loven om seremonier|De gjør ritualet farligere og mer spennende # Vann renser og gir liv. Ild varmer og lyser. Slike symboler kan alle kjenne igjen. # Hva tenker du på når du ser et lys i mørket?
4 # En familie velger å ikke ha noen seremoni når barnet blir født. Hva er mest **rimelig** å si om det? # Det er et valg, akkurat som dåp er det # De er ikke glade i barnet sitt|Barnet kan ikke få et navn da|De bryter en norsk lov # Religionsfrihet er også friheten til å la være. Et barn får navnet sitt ved å bli meldt inn i folkeregisteret. # Må man ha en seremoni?
4 # Hvorfor velger mange som sjelden går i kirken, likevel å ha begravelse der? # Tradisjonen og stedet gir trygghet # Det er det eneste stedet det er lov|Presten kan svare på alt om døden|De vil ikke at andre skal komme # Kirken har vært med familien i mange generasjoner. For andre betyr troen mer når noen dør. # Hva betyr det å gjøre det besteforeldrene gjorde?
5 # Noen mener at skoleavslutningen i sjuende klasse er et overgangsritual. Hva **støtter** det? # Den markerer at man går over i en ny fase # Den er i en skolegård og ikke i en kirke|Den er alltid på en fredag i juni|Den er kortere enn en gudstjeneste # Taler, sang og farvel til lærerne ligner på det vi ser i andre overgangsritualer. # Hva er annerledes for elevene etterpå?
5 # Hva er den **viktigste** forskjellen på en bursdag og bar mitsva? # Bar mitsva gir nye plikter # Bursdag feires bare av barn|Bar mitsva har aldri gaver|Bursdag skjer bare én gang # Fra den dagen har gutten selv ansvar for å følge budene. En bursdag gir deg sjelden nytt ansvar på samme måte. # Hva må man gjøre etterpå?
5 # To venner diskuterer. Per: «Dåp bør vente til barnet kan velge.» Liv: «Dåpen er en gave, og man kan velge senere.» Hva er de **enige** om? # At barnet skal få velge selv til slutt # At alle babyer må døpes med en gang|At dåp ikke betyr noe for noen|At bare presten kan bestemme # De er uenige om når dåpen skal skje. Slik kan man lete etter det som er felles i en uenighet. # Les siste del av det Liv sier.
5 # Hvilket spørsmål hjelper deg **mest** til å forstå et ritual du aldri har sett før? # Hva betyr det for dem som er med? # Hva kostet pynten til sammen?|Hvor mange minutter varte det?|Hvorfor gjør de det ikke som oss? # Det første spørsmålet er åpent og undrende. Det siste tar for gitt at «vi» gjør det riktig. # Hvilket spørsmål gjelder meningen?`,
  T: [{ sp: "Hvilken overgang i livet hører dette til?", kurver: ["Fødsel", "Å bli stor", "Bryllup", "Død"], utvalg: 3, hva: ["hører til fødsel", "hører til å bli stor", "hører til bryllup", "hører til døden"], hint: "Tenk på hvem det handler om: en baby, en ungdom, et par eller en som er borte.", ting: `0 # dåp av en baby
0 # aqiqa
0 # navnefest
0 # å hviske bønneropet i øret
0 # faddere som gir løfter
1 # bar mitsva
1 # konfirmasjon
1 # å lese fra Toraen for første gang
1 # en ung hindu får den hellige tråden # Seremonien heter upanayana # 2
1 # kurs om etikk og identitet
2 # å gå rundt den hellige ilden
2 # å stå under en chuppa
2 # to som bytter ringer
2 # å skrive under en ekteskapsavtale # I islam er dette den viktigste delen
3 # å legge blomster på en kiste
3 # en minnestund
3 # kremasjon
3 # å spre aske på fjellet # # 2` }, { fra: 2, vekt: 3, sp: "Er seremonien religiøs eller ikke-religiøs?", kurver: ["Religiøs", "Ikke-religiøs"], hva: ["er religiøse", "er ikke-religiøse"], hint: "Handler ordene om Gud, guder eller en hellig tekst?", ting: `0 # forbønn i kirken
0 # bat mitsva
0 # bryllup i moskeen
0 # et jødisk bryllup under en chuppa
0 # dåp i en elv
0 # buddhistisk begravelse med munker # # 2
1 # navnefest med dikt om livet
1 # humanistisk konfirmasjon
1 # vigsel på rådhuset
1 # skoleavslutning i sjuende klasse
1 # humanistisk begravelse med tale og musikk
1 # ett minutts stillhet på skolen # # 2` }],
  S: `1 # Jøder kan ha bar mitsva eller bat mitsva. # Bare voksne menn på 40 år kan ha bar mitsva.
1 # Mange kristne døper babyer. # Alle kristne døpes på dagen de fyller 50 år.
2 # Humanistisk konfirmasjon er uten religion. # I humanistisk konfirmasjon bekrefter man dåpen.
2 # Hinduer kremerer ofte de døde. # Hinduer gravlegger alltid de døde i kirker.
3 # Konfirmasjonen ble påbudt i Norge i 1736. # Konfirmasjonen ble oppfunnet i 1951.
3 # I dag er det frivillig å konfirmere seg. # I dag må alle på 15 år konfirmere seg.
4 # Man kan gifte seg i Norge uten religion. # Man må være kristen for å gifte seg i Norge.
4 # Ritualer kan hjelpe folk som sørger. # Ritualer gjør at folk ikke blir triste.
5 # Familier kan sette sammen skikker fra flere tradisjoner. # Hver familie må velge én religion for hele slekten.
5 # Også ikke-religiøse mennesker har ritualer. # Bare religiøse mennesker har ritualer.`,
  K: `12 # Sett overgangene i rekkefølge gjennom et liv. # Dåp eller navnefest|Konfirmasjon eller bar mitsva|Bryllup|Begravelse # Begynn med den minste. # Ikke alle går gjennom alle, men rekkefølgen er vanlig.
23 # Hvordan foregår en dåp i kirken? Sett i rekkefølge. # Familien og fadderne kommer til kirken|Presten øser vann på hodet tre ganger|Dåpslyset blir tent|Alle spiser sammen hjemme # Hva må skje før vannet? # Presten sier: i Faderens og Sønnens og Den hellige ånds navn.
345 # Sett hendelsene om konfirmasjon i Norge i rekkefølge. # Konfirmasjonen blir påbudt|Konfirmasjonen blir frivillig|Den første borgerlige konfirmasjonen|Man kan velge mellom mange slags # Først var det tvang, så frihet. # Påbudt i 1736, frivillig i 1912 og borgerlig fra 1951.`,
  L: `1 # I kirken bekrefter man [dåpen|påsken] når man blir [konfirmert|kremert].
2 # En jødisk gutt har bar mitsva når han er [13|30] år. Han leser fra [Toraen|Koranen].
3 # I et jødisk bryllup står paret under en [chuppa|minaret]. I et hinduistisk bryllup går de rundt en hellig [ild|stein].
45 # Et [overgangsritual|gudshus] markerer at livet går inn i en ny fase. Det kan være religiøst eller [ikke-religiøst|forbudt].`,
  RA: `Bekrefter dåpen # konfirmasjon # begravelse|navnefest|aqiqa
Jødisk gutt, 13 år # bar mitsva # aqiqa|dåp|chuppa
Jødisk jente, 12 år # bat mitsva # aqiqa|dåp|vigsel
Nyfødt i islam # aqiqa # dåp|bar mitsva|chuppa
Ny baby, uten religion # navnefest # dåp|aqiqa|vigsel
Selve handlingen, gift # vigsel # dåp|faste|sura
Rundt ilden # bryllup # dåp|konfirmasjon|begravelse
Baldakin i bryllup # chuppa # kalk|bima|stupa
Den døde blir brent # kremasjon # vigsel|dåp|aqiqa
Lover å følge barnet # fadder # imam|gjest|pilegrim
Borgerlig, første gang # 1951 # 1736|1814|2017
Påbudt ved lov # 1736 # 1951|1030|1912`
});

}
