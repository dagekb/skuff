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
    { t: "Mange religioner har **hellige tekster**. De blir behandlet med stor respekt. Mange av dem ble lenge *muntlig overlevert*: De ble lært utenat og fortalt videre før noen skrev dem ned. Trykk på bøkene, og finn ut hva som er spesielt med hver av dem.", f: F.bilde("helligeboker", { utforsk: true }) },
    { t: "**Bibelen** er egentlig ikke én bok, men et helt lite *bibliotek*. Tekstene er skrevet av mange mennesker gjennom omtrent tusen år. Derfor må vi spørre: Hva slags tekst er dette? Et dikt skal ikke leses på samme måte som en lov. Og en *liknelse*, en kort fortelling som skal lære oss noe, skal ikke leses som en nyhet.", f: FIG.bibelbib() },
    { t: "Noen fortellinger finnes i flere religioner. Når vi **sammenligner**, ser vi både det som er likt og det som er ulikt. Mange personer går igjen, men har litt ulike navn: Moses heter *Musa* i Koranen. Her er fortellingen om den store flommen i to hellige bøker:", f: FIG.noato() },
    { t: "Tekster må også **tolkes**. *Bokstavelig* tolkning betyr at man leser det rett fram: Det skjedde akkurat slik. *Billedlig* tolkning betyr at man leter etter meningen bak bildene. «Herren er min hyrde» betyr for eksempel ikke at vi er sauer, men at Gud passer på. Troende er ofte uenige om hvilke tekster som skal leses bokstavelig.", f: FIG.salme23() },
    { t: "Ting kan fortelle det tekstene ikke sier. En slitt terskel viser at mange har gått der. En trone av sølv viser hvem som hadde makt. Et *alterbilde*, bildet på alteret i en kirke, viser hva folk syntes var viktigst. Slike spor fra dem som levde før oss, kaller vi **kulturarv**. Vi tar vare på dem, også når vi ikke deler troen til dem som laget dem.", f: F.bilde("musikk", { navn: true }) },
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
1 # Hvorfor bruker man en peker når man leser fra Toraen? # Man skal ikke ta på skriften # Bokstavene er for små til å se|Rullen er for varm til å holde i|Alle skal få lese hvert sitt ord # Rullen er skrevet for hånd på skinn, og den er hellig. Fett fra fingrene kan skade skriften. # Hva kan skje med gammelt blekk hvis mange tar på det? #  r:helligeboker.toraen
1 # Hvilken av disse er en **ting** som kan være en religiøs kilde? # En døpefont fra middelalderen # En matteprøve fra i går|En værmelding for helga|En bruksanvisning til en telefon # Døpefonten viser at folk ble døpt der for mange hundre år siden. # Hva har noe med tro og høytid å gjøre?
2 # Hvorfor kalles Bibelen «et lite bibliotek»? # Den har mange ulike tekster # Den er for tung til å bæres|Man må låne den og levere den tilbake|Den ligger bare på biblioteket # Fortellinger, dikt, lover og brev står samlet mellom to permer. Se på tabellen. # Hva finner du på et bibliotek? # bibelbib
2 # «Herren er min hyrde.» Hva betyr setningen når den leses **billedlig**? # Gud passer på meg # Gud har en flokk med sauer|Jeg skal arbeide som gjeter|Alle bønder er hellige # En hyrde beskytter flokken sin. Bildet sier noe om å føle seg trygg. # Hva gjør en hyrde for sauene? # salme23
2 # Hva er **kulturarv**? # Spor fra fortiden som vi tar vare på # Penger man får når noen i familien dør|Et fag man velger på ungdomsskolen|Nye bygninger som er tegnet i år # Stavkirker, salmer, koster, drakter og fortellinger er eksempler. # Arv er noe man får fra dem som levde før.
2 # Hva er spesielt med Vedaene? # De ble lært utenat lenge før de ble skrevet ned # De ble skrevet av Jesus og disiplene|De handler om vikinger som reiser til India|De er den nyeste hellige boka i verden # I over tusen år lærte prester tekstene bort ved å si dem fram, helt nøyaktig. # Hvordan kan en tekst leve uten papir? # r:helligeboker.vedaene
2 # Hva forteller Det nye testamentet mest om? # Jesus og de første kristne # Hvordan verden ble skapt på seks dager ~ Det står i Det gamle testamentet.|Hvordan Moses førte folket ut av Egypt ~ Det står i Det gamle testamentet.|Hvordan Norge ble samlet til ett rike # De fire evangeliene, historien om de første menighetene og brevene hører til her. # Det «nye» begynner med noen som blir født.
2 # Hvorfor blir en **mandala** av sand feid bort når den er ferdig? # Den skal minne om at alt forandrer seg # Munkene ble ikke fornøyde med fargene|Det er forbudt å ha sand i et tempel|Det var ikke plass til å lage den større # Det kan ta mange dager å lage den. For buddhister er det en øvelse i å gi slipp. # Hva sier buddhismen om å klynge seg til ting? # r:kunst.mandala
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
1 # en runebomme, den samiske trommen # Trommen er en ting, men figurene på den kan også «leses»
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
  flereord: () => F.tabell([["Ord", "Hva det betyr"], ["misjon", "å spre troen sin til andre"], ["konvertere", "å gå over til en annen religion"], ["dogme", "noe en religion har bestemt at man skal tro på"], ["sekulær", "som ikke har med religion å gjøre"], ["dialog", "en samtale der begge vil forstå"], ["fordom", "en mening om noen man ikke kjenner"]]),
  fire: () => F.chat([["Ada", "Jeg tror på Gud, og jeg ber hver kveld."], ["Bo", "Jeg tror ikke at det finnes noen gud."], ["Cai", "Jeg tror ingen kan vite det sikkert."], ["Dina", "I tempelet vårt ber vi til flere guder."]]),
  setning: () => F.kilde("I kirken gjør de slike greier med vann, og hun som bestemmer der, sier noen ord.", { slag: "Fra en elevtekst", tenkt: true })
});
femte({
  id: "kr5-begreper", navn: "Fagord som åpner dører", ikon: "🗝️", om: "Monoteisme, ritual, ateist og andre ord du trenger for å snakke presist om tro.",
  forklar: () => [
    { t: "Et **fagord** er som en nøkkel. Med ett ord kan du si noe som ellers ville tatt en hel setning. «Hun leder bønnen i moskeen» blir til *imam*. I dette fjellet av ord hjelper det å sortere: Er det en *person*, et *sted*, en *tekst*, en *handling* eller en *tanke*?", f: FIG.ordiruter() },
    { t: "Mange fagord er **satt sammen** av greske ord. *Mono* betyr én, *poly* betyr mange, og *teos* betyr gud. En liten *a-* foran betyr uten. *Filo* betyr kjærlighet, og *sofi* betyr visdom. Da kan du regne ut hva ordet betyr, selv om du aldri har sett det før!", f: FIG.byggord() },
    { t: "Fire ord om å **tro eller ikke tro**. En *monoteist* tror på én gud, og en *polyteist* på flere. Troen heter *monoteisme* og *polyteisme*. En *ateist* tror ikke at det finnes noen gud. En *agnostiker* mener at vi ikke kan vite det sikkert. Alle disse kan være kloke og gode mennesker.", f: FIG.gudstro() },
    { t: "**Livssyn** er det du mener om verden, mennesker og hva som er rett. Noen har et *religiøst* livssyn, der Gud eller guder er med. Andre har et *ikke-religiøst* livssyn, for eksempel humanisme. Trykk på figurene, og se fire store spørsmål et livssyn prøver å svare på.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "Et **ritual** er en handling som gjøres på en fast måte og har en dypere mening. Dåp, bønn mot Mekka og å tenne sabbatslys er ritualer. Å pusse tennene er en *vane*. Forskjellen er meningen bak. Et **symbol** er et *tegn* som står for noe mer, slik vannet i dåpen gjør.", f: F.bilde("bonn", { navn: true }) },
    { t: "Når noe er **hellig**, er det satt til side fra det vanlige og skal behandles med ekstra respekt. Det kan være et sted, en tekst, en dag eller et navn. Det som er hellig for noen, er ikke alltid hellig for andre. Men alle kan vise *respekt*.", f: F.bilde("symboler", { navn: true }) },
    { t: "Her er **flere ord** du kommer til å møte. En *pilegrim* er en som reiser til et hellig sted, og en *profet* er en som bringer budskap fra Gud. En *menighet* er gruppen som hører sammen om en religion på et sted. *Etikk* er tanker om hva som er rett og galt. Les tabellen, og prøv å bruke hvert ord i en setning.", f: FIG.flereord() },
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
2 # «Det finnes ingen gud, bare naturen.»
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
    { t: "**Velkommen!** Kristne *døper* ofte barnet i kirken. Barnet får *faddere*, voksne som lover å følge det videre. I islam hvisker mange bønneropet i øret til den nyfødte, og etter sju dager feirer noen *aqiqa*, der barnet får navn og man deler mat med fattige. Humanister kan ha *navnefest*. Trykk på bildet.", f: F.bilde("navnefest", { utforsk: true }) },
    { t: "**Å bli stor.** I kirken heter det *konfirmasjon*, som betyr å bekrefte. Man bekrefter dåpen, og Gud bekrefter løftet sitt. Fra **1736** var konfirmasjon påbudt ved lov i Norge. Først i 1912 ble den frivillig. Jøder har *bar mitsva* og *bat mitsva*. Mange ungdommer velger *humanistisk konfirmasjon*. Finn det som er likt i de to bildene du får se nå.", f: F.bilde("konfirmasjon", { utforsk: true }) },
    { t: "Her er den humanistiske. Begge har kurs på forhånd, finklær, musikk og familie. Forskjellen er *innholdet*: Den ene handler om tro på Gud, den andre om å bli et selvstendig og ansvarlig menneske. Den første konfirmasjonen uten kirken i Norge var i **1951**. Da het den *borgerlig* konfirmasjon.", f: F.bilde("humankonfirmasjon", { utforsk: true }) },
    { t: "**Å gifte seg.** Når to gifter seg, gir de løfter mens andre hører på. Selve handlingen kalles **vigsel**. I hinduismen går paret rundt en hellig ild. I jødiske bryllup står paret under en baldakin, *chuppa*, og et glass knuses. I islam skriver man under en avtale. I Norge kan man også gifte seg hos kommunen, uten religion.", f: FIG.brud() },
    { t: "**Farvel.** Når noen dør, hjelper ritualene dem som er igjen. Jøder og muslimer gravlegger vanligvis den døde så fort som mulig. Hinduer kremerer ofte den døde og tror at sjelen fødes på nytt. *Kremasjon* betyr at kroppen blir brent til aske. Kristne begraver eller kremerer, med håp om å møtes igjen. Humanister minnes livet som ble levd. Noen sprer asken på fjellet eller sjøen (*askespredning*), og mange samles til en *minnestund* etterpå.", f: F.bilde("begravelse", { navn: true }) },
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
3 # Hva er **overgangen** i et bryllup? # Fra å være kjærester til å bli ektefeller # Fra å være fattig til å bli rik|Fra å være barn til å bli ungdom|Fra å være hjemme til å reise bort # Et overgangsritual viser at noe er forandret, både for dem det gjelder og for alle rundt. # Hva er annerledes dagen etter?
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

/* ============================== Å TENKE SOM EN FILOSOF ============================== */
// Slutninger: [regel, medlem av gruppen, det som følger, en annen med samme egenskap, det som ikke følger, regelen snudd feil vei]
const SLUTT = [["Alle fisker kan svømme.", "Torsken er en fisk.", "Torsken kan svømme", "Hunden Fant kan svømme.", "Hunden Fant er en fisk", "Alt som kan svømme, er fisker"], ["Alle fugler har fjær.", "Ugla er en fugl.", "Ugla har fjær", "Puta til bestemor har fjær.", "Puta til bestemor er en fugl", "Alt som har fjær, er fugler"], ["Alle i 5A har gul lue.", "Kari går i 5A.", "Kari har gul lue", "Læreren har gul lue.", "Læreren går i 5A", "Alle med gul lue går i 5A"], ["Alle roser trenger vann.", "Blomsten i vasen er en rose.", "Blomsten i vasen trenger vann", "Kaktusen trenger vann.", "Kaktusen er en rose", "Alt som trenger vann, er roser"], ["Alle i sjakklubben liker spill.", "Jon er med i sjakklubben.", "Jon liker spill", "Ine liker spill.", "Ine er med i sjakklubben", "Alle som liker spill, er med i sjakklubben"], ["Alle biler har hjul.", "Taxien er en bil.", "Taxien har hjul", "Sykkelen har hjul.", "Sykkelen er en bil", "Alt som har hjul, er biler"], ["Alle munkene i klosteret står opp tidlig.", "Bror Lars er munk i klosteret.", "Bror Lars står opp tidlig", "Bakeren står opp tidlig.", "Bakeren er munk i klosteret", "Alle som står opp tidlig, er munker"], ["Alle bøkene på hylla er tunge.", "Atlaset står på hylla og er en bok.", "Atlaset er tungt", "Kofferten er tung.", "Kofferten er en bok", "Alt som er tungt, er bøker"], ["Alle dragene i eventyret spytter ild.", "Snork er en drage i eventyret.", "Snork spytter ild", "Vulkanen spytter ild.", "Vulkanen er en drage", "Alt som spytter ild, er drager"], ["Alle planeter er runde.", "Mars er en planet.", "Mars er rund", "Ballen er rund.", "Ballen er en planet", "Alt som er rundt, er planeter"], ["Alle filosofer stiller spørsmål.", "Hypatia var filosof.", "Hypatia stilte spørsmål", "Dommeren stiller spørsmål.", "Dommeren er filosof", "Alle som stiller spørsmål, er filosofer"], ["Alle synagoger er gudshus.", "Huset på hjørnet er en synagoge.", "Huset på hjørnet er et gudshus", "Moskeen er et gudshus.", "Moskeen er en synagoge", "Alle gudshus er synagoger"]];
const sluttO = (n, r) => {
  const [regel, med, ja, annen, nei, snudd] = r.av(SLUTT), form = n < 3 ? r.av(["ja", "nei"]) : r.av(["ja", "nei", "nei", "snudd", "snudd"]);
  if (form === "snudd") return { type: "valg", sp: `**Dette vet du:** ${regel} ${med} ${annen}\n\nHvilken setning kan du være **sikker** på?`, svar: ja, feil: [nei, snudd], hint: "Tegn en ring for gruppen. Hvem vet du at er inni ringen?", losning: `«${ja}» følger av de to første setningene. «${snudd}» er regelen snudd feil vei, og det har ingen sagt.` };
  return { type: "valg", sp: `**Dette vet du:** ${regel} ${form === "ja" ? med : annen}\n\n**Slutning:** Altså: ${form === "ja" ? ja : nei}.\n\nHolder slutningen?`, valg: ["Ja, det må være slik", "Nei, det kan vi ikke vite"], svar: form === "ja" ? "Ja, det må være slik" : "Nei, det kan vi ikke vite", hint: "Tegn en ring for gruppen. Hvem vet du at er inni ringen?", losning: form === "ja" ? `Når regelen gjelder **alle** i gruppen, gjelder den her også. Slutningen holder.` : `Regelen sier noe om alle i gruppen, men ikke at **bare** de er slik. Derfor holder ikke slutningen.` };
};
Object.assign(FIG, {
  arg: () => F.flyt(["Påstand: Alle bør få prøve seg på laget", "Fordi: Man blir ikke god uten å få øve", "Innvending: Men da kan laget tape"]),
  skip: () => F.flyt(["Skipet til Theseus seiler i mange år", "Hver planke som råtner, byttes ut", "Til slutt er ingen gamle planker igjen", "Er det fortsatt det samme skipet?"]),
  apent: () => F.tabell([["Lukket spørsmål", "Åpent spørsmål"], ["Hvor høy er døra?", "Hva er skjønnhet?"], ["Hvem vant kampen?", "Hva er rettferdig?"], ["man kan måle eller slå opp", "man må tenke og begrunne"]]),
  svane: () => F.kilde("I Europa trodde folk lenge at alle svaner var hvite. I 1697 så nederlandske sjøfolk svarte svaner i Australia.", { slag: "Fra historien" }),
  prat: () => F.chat([["Ravi", "En god venn er alltid enig med deg."], ["Tuva", "Broren min sa fra da jeg tok feil. Han er en god venn."], ["Ravi", "Ok, da må jeg si det annerledes."]]),
  slutning: () => F.flyt(["Regel: Alle fugler har fjær", "Ugla er en fugl", "Konklusjon: Ugla har fjær"]),
  regel: () => F.kilde("Ingen kjøretøy i parken!", { slag: "plakat", tenkt: true })
});
femte({
  id: "kr5-tenke", navn: "Tenk som en filosof", ikon: "🧠", om: "Påstander, begrunnelser, moteksempler og tankeeksperimenter: verktøyene til filosofene.",
  forklar: () => [
    { t: "**Filosofi** er gresk og betyr «kjærlighet til visdom». Filosofer stiller spørsmål som ikke kan slås opp: *Hva er rettferdig? Er alt som er lov, også riktig? Når er jeg den samme?* Du trenger ikke være gammel for å gjøre det. Du trenger **verktøy**.", f: FIG.apent() },
    { t: "Verktøy 1 er **begrunnelsen**. En *påstand* er noe du mener. Den blir et *argument* når du legger til en grunn: «… fordi …». En god grunn handler om saken og ikke om den som snakker. Den gode filosofen leter også etter *innvendinger* mot seg selv.", f: FIG.arg() },
    { t: "Verktøy 2 er **moteksempelet**. Hvis noen sier «alle» eller «aldri», trengs det bare *ett* eksempel som ikke passer, så må påstanden endres. Det skjedde med svanene:", f: FIG.svane() },
    { t: "Verktøy 3 er **definisjonen**: å si nøyaktig hva et ord betyr. Er en rullestol et *kjøretøy*? Er en lekebil det? Mange krangler skyldes at folk bruker det samme ordet om ulike ting.", f: FIG.regel() },
    { t: "Verktøy 4 er **tankeeksperimentet**. Man finner på en situasjon for å teste en idé. Et av de eldste er 2000 år gammelt og handler om skipet til Theseus. Hva mener du? Og hva om noen bygde et nytt skip av de *gamle* plankene?", f: FIG.skip() },
    { t: "Verktøy 5 er **slutningen**. Den går fra det du vet, til noe nytt: Alle fugler har fjær. Ugla er en fugl. Altså har ugla fjær. Det siste heter *konklusjonen*, og å *konkludere* er å si hva du kommer fram til. Men pass på! Puta til bestemor har også fjær, men den er ingen fugl. Du kan ikke snu regelen feil vei.", f: FIG.slutning() },
    { t: "Platon laget et tankeeksperiment om fanger i en **hule**. De har bare sett skygger hele livet, og tror at skyggene er virkeligheten. Så slipper én fri. Trykk deg gjennom bildet, og tenk: Hva er «skygger» i ditt liv? Kan det være rykter eller filtre på nettet?", f: F.bilde("hule", { utforsk: true }) },
    { t: "**Husk:** Å skifte mening når du hører en bedre grunn, er ikke å tape. Det er å *lære*. **Vanlig feil:** å si «det er bare min mening» og stoppe der. Filosofien begynner når noen spør: *Hvorfor mener du det?* Da må du *reflektere*, tenke grundig over saken. Slik kan du også oppdage en *fordom*: noe du mener om noen uten å kjenne dem.", f: FIG.prat() }
  ],
  DEL: [{ g: "2345", b: "hule", k: "fanger skygger baerere baal fri sol", t: { fanger: "De har bare sett rett fram hele livet.", skygger: "Noen tror at dette er den virkelige verden.", baerere: "De holder opp figurer uten at noen vet det.", baal: "Lyset inne i fjellet kommer herfra.", fri: "En som har fått se mer enn de andre.", sol: "Et bilde på sannheten, langt utenfor mørket." }, hint: "Hva ser de som sitter, og hva ser den som går ut?" }],
  B: `påstand # noe du sier at er slik
begrunnelse # en grunn til at du mener noe
argument # en påstand med en grunn bak
innvending # en grunn til at noe kanskje er feil
moteksempel # ett tilfelle som viser at «alle» ikke stemmer
definisjon # en nøyaktig forklaring på hva et ord betyr
tankeeksperiment # en oppdiktet situasjon som tester en idé
filosofi # kjærlighet til visdom
åpent spørsmål # et spørsmål man må tenke og begrunne for å svare på
lukket spørsmål # et spørsmål med ett svar som kan slås opp
å konkludere # å si hva man kommer fram til
fordom # noe man mener om noen uten å kjenne dem
å reflektere # å tenke grundig over noe`,
  Q: `1 # Hvilket spørsmål er **filosofisk**? # Hva er en god venn? # Hvor mange elever går det i klassen?|Hva koster en bolle på butikken?|Når begynner sommerferien i år? # Du kan ikke måle det eller slå det opp. Du må tenke og gi grunner. # Hvilket av dem kan du ikke finne svaret på i en tabell? # apent
1 # Hva betyr ordet **filosofi**? # Kjærlighet til visdom # Frykt for det ukjente|Læren om stjernene|Kunsten å vinne krangler # Filo er venn eller kjærlighet, og sofia er visdom. # Ordet er satt sammen av to greske ord.
1 # Hva må du legge til for at en påstand skal bli et **argument**? # En grunn # Et utropstegn|En høyere stemme|Et vanskelig ord # Ordet «fordi» er en god hjelp. # Hvilket ord kommer ofte etter «jeg mener det …»?
1 # «Alle fugler kan fly.» Hvilket dyr er et **moteksempel**? # Pingvinen # Ørnen ~ Ørnen flyr, så den passer med påstanden.|Flaggermusen ~ Den flyr, men er ikke en fugl.|Haien ~ Haien er ikke en fugl. # Pingvinen er en fugl som ikke kan fly. Da kan det ikke gjelde alle. # Det må være en fugl, og den må ikke kunne fly.
1 # Hva er et **åpent** spørsmål? # Ett man må tenke over # Ett man svarer ja eller nei på|Ett som bare læreren kan svare på|Ett som står i en gammel bok # «Hva er rettferdig?» er åpent. «Hva heter hovedstaden?» er lukket. # Kan man bli ferdig med det på to sekunder?
2 # «Vi bør ha lengre friminutt.» Hvilken fortsettelse gjør det til et **godt** argument? # … fordi vi konsentrerer oss bedre etterpå # … fordi alle som er uenige, er teite|… og det mener jeg helt bestemt|… for det har jeg alltid ment # En god grunn handler om saken og kan undersøkes. # Hvilken fortsettelse gir en grunn som kan sjekkes?
2 # Hvor mange svarte svaner trengs det for å vise at «alle svaner er hvite» er feil? # Én # Omtrent hundre|Flere enn de hvite|Det kan ikke vises # Ett eneste moteksempel er nok når noen sier «alle». # Tenk på hva ordet «alle» lover. # svane
2 # Parken har regelen på plakaten. Hvilket spørsmål må man svare på **først**? # Hva regner vi som et kjøretøy? # Hvor mange trær er det i parken?|Hvem malte plakaten i parken?|Hva heter han som klipper gresset? # Er en barnevogn et kjøretøy? Uten en definisjon vet ingen hva regelen betyr. # Hvilket ord i regelen kan bety flere ting? # regel
2 # Hva er et **tankeeksperiment**? # En tenkt situasjon som tester en idé # Et forsøk med væsker og glass|En prøve i hodet på hvor fort man regner|En drøm man har hatt mange ganger # Man trenger ikke gjøre det på ordentlig. Man spør: Hva om? # Hvor foregår et slikt eksperiment?
2 # Hva spør skipet til Theseus om? # Når noe slutter å være det samme # Hvor fort et skip kan seile|Hvilket tre som er best til planker|Hvem som eide det første skipet # Du kan bruke det på deg selv: Kroppen din skifter ut nesten alt, men du er fortsatt deg. Hvorfor? # Hva er nytt, og hva er gammelt, til slutt? # skip
3 # «Du kan ikke mene noe om fotball, for du er dårlig i det.» Hva er galt med dette argumentet? # Det går på personen, ikke på saken # Det mangler et vanskelig fagord|Det er for kort til å være et argument|Det handler om fotball og ikke filosofi # En som er dårlig i fotball, kan likevel ha et godt poeng om reglene. # Svarer det på det den andre sa?
3 # Hva gjør Ravi **riktig** til slutt i chatten? # Han endrer påstanden når den ikke holder # Han gir opp og slutter å snakke|Han holder på det han sa først|Han sier at broren til Tuva ikke er en god venn # Moteksempelet viste at definisjonen ikke var god nok. Da er det klokt å lage en bedre. # Hva sier han i den siste linjen? # prat
3 # «Alle gjør det, så da er det greit.» Hvorfor er det en **svak** grunn? # Mange kan gjøre noe som er galt # Man kan aldri vite hva andre gjør|Det er bare voksne som kan si det|Greit er ikke et ordentlig ord # Før i tiden syntes mange at slaveri var greit. Antallet gjør det ikke riktig. # Kan flertallet ta feil?
3 # Hva er en **innvending**? # En grunn til at noe kanskje er feil # En grunn til at noe helt sikkert er riktig|Et spørsmål man ikke får svare på|En avslutning på en lang tale # Den som finner innvendinger mot sin egen mening, blir en bedre tenker. # Hva er den nederste boksen i figuren? # arg
3 # Hva er det beste **moteksempelet** mot «det er alltid galt å lyve»? # Å si noe som ikke er sant for å redde et liv # Å lyve for å få den største kakebiten|Å si at jorda er flat fordi man tror det|Å fortelle sannheten selv om det er vanskelig # Mange mener at det kan være rett å lyve til en som vil skade noen. Andre holder likevel på at løgn er galt. # Finn et tilfelle der mange ville sagt at løgnen var rett.
3 # Hva er «skyggene» et bilde på i hulen til Platon? # Det vi tror er sant, uten å ha undersøkt det # Det som skjer når sola går ned om kvelden|Det dyrene ser når de er ute om natten|Det vi vet helt sikkert fordi vi har målt det # Fangene har aldri sett noe annet. Platon ville at vi skulle undersøke og tenke selv. # Hva vet fangene om det de ser?
4 # Den som slipper ut av hulen, går tilbake og forteller. De andre ler. Hva vil Platon vise? # At det er vanskelig å få folk til å tenke nytt # At man aldri bør hjelpe andre mennesker|At det alltid er tryggest å bli der man er|At fangene har best syn når det er mørkt # Det kan være ubehagelig å høre at det man alltid har trodd, er feil. # Hvordan ville du ha reagert hvis noen sa at alt du ser, er skygger?
4 # «Hvis vi får lov til å tygge tyggis, kommer alle til å slutte å gjøre lekser.» Hva er svakheten? # Det ene fører ikke nødvendigvis til det andre # Tyggis er ikke nevnt i skolereglene|Lekser er et lukket spørsmål|Påstanden har for få ord # Argumentet hopper over mange steg. Man må vise hvordan det ene fører til det andre. # Hvor mange ting måtte skje på veien?
4 # Hvilken definisjon av **en stol** er best? # Et møbel som er laget for at én person skal sitte på det # Noe med fire bein ~ Da er et bord og en hund også stoler.|Noe man kan sitte på ~ Da er et gjerde og en stein også stoler.|Et møbel av tre ~ Da er en hylle en stol, mens en plaststol ikke er det. # En god definisjon tar med alt som skal være med, og ikke noe mer. # Prøv å finne moteksempler til hver av dem.
4 # To elever krangler om dataspill er **sport**. Hva kan hjelpe mest? # Å bli enige om hva de legger i ordet sport # Å spørre hvem som roper høyest|Å telle hvem som har flest venner|Å bestemme seg for å aldri snakke om det igjen # Ofte er folk mindre uenige enn de tror når ordene er klare. # Hvilket verktøy handler om hva ord betyr?
4 # Hvilket av disse er **både** en påstand og en begrunnelse? # Hunder bør gå i bånd, for noen er redde for dem # Hunder bør gå i bånd uansett hva noen sier|Hvorfor må hunder egentlig gå i bånd?|Noen hunder er små, og andre er store # «For» viser at det kommer en grunn. # Se etter ord som «for», «fordi» og «siden».
5 # «Ingenting er helt sikkert.» Hva kan en filosof svare? # Er du helt sikker på det? # Hvor gammel er du egentlig?|Det har jeg lest i en bok.|Da slutter vi å snakke sammen. # Påstanden rammer seg selv: Hvis ingenting er sikkert, er heller ikke den det. # Bruk påstanden på seg selv.
5 # I skip-tankeeksperimentet bygger noen et nytt skip av alle de **gamle** plankene. Hvilket argument sier at dette er det ekte skipet? # Det er laget av akkurat de samme tingene # Det har vært i bruk uten stopp hele tiden|Det har de samme seilerne om bord i dag|Det er finere enn det skipet som ble reparert # Det andre skipet har vært i bruk hele tiden, og det er argumentet for *det*. Filosofer er fortsatt uenige. # Hva er likt mellom det gamle og det nybygde? # skip
5 # Hva er det **mest** filosofiske du kan gjøre når en venn sier noe du er uenig i? # Spørre hvorfor han mener det # Finne på en grunn til å gå|Si at alle meninger er like gode|Vente til han blir sliten # Da får du vite om grunnen er god. Å si at alle meninger er like gode, stopper tenkningen. # Hvilket svar får samtalen til å gå videre?
5 # «En handling er god når den gjør folk glade.» Hvilket moteksempel er **sterkest**? # Å lure alle med en hyggelig løgn # Å gi en gave som blir satt pris på|Å bake kake til hele klassen|Å glemme bursdagen til en venn # Folk blir glade, men mange vil likevel si at det var galt. Da er kanskje ikke glede alt som teller. # Finn noe som gjør folk glade, men som likevel virker galt.
5 # Hva er forskjellen på en **mening** og en **begrunnet** mening? # Den begrunnede kan diskuteres # Den begrunnede er alltid riktig|Meningen er alltid feil|Den begrunnede er alltid lengre # Når grunnene ligger på bordet, kan andre undersøke dem, og du kan finne ut om de holder. # Hva får andre vite når du sier hvorfor?`,
  T: [{ sp: "Er spørsmålet åpent (filosofisk) eller lukket?", kurver: ["Åpent", "Lukket"], hva: ["er åpne, filosofiske spørsmål", "er lukkede spørsmål"], hint: "Kan du måle det, telle det eller slå det opp? Da er det lukket.", ting: `0 # Hva er et godt liv?
0 # Kan det være rett å bryte en regel?
0 # Hva gjør deg til deg?
0 # Er det mulig å være helt fri?
0 # Finnes det noe som er vakkert for alle?
0 # Bør dyr ha rettigheter?
0 # Kan en datamaskin tenke? # Det er avhengig av hva vi mener med å tenke # 2
0 # Er det verre å lyve enn å tie? # # 2
1 # Hvor mange tangenter har et piano?
1 # Hvem skrev under Grunnloven?
1 # Hvor langt er det til månen?
1 # Når ble skolen bygd?
1 # Hvilken farge har skolebussen?
1 # Hvor mange suraer har Koranen?
1 # Hva veier hjernen til et menneske? # Den kan måles, selv om hjernen brukes til å tenke # 2` }, { fra: 2, vekt: 3, sp: "Er dette en god grunn eller en dårlig grunn?", kurver: ["God grunn", "Dårlig grunn"], hva: ["er gode grunner", "er dårlige grunner"], hint: "Handler det om saken, og kan det undersøkes?", ting: `0 # «Sykkelhjelm er lurt, for den beskytter hodet i fall.»
0 # «Vi bør dele, for da får alle nok.»
0 # «Jeg tror henne, for tre andre så det samme.»
0 # «Vi bør vente, for da har vi mer informasjon.»
0 # «Regelen er urettferdig, for den gjelder bare noen.»
1 # «Du tar feil, for du har stygge sko.» # Den går på personen
1 # «Det er riktig, for sånn har vi alltid gjort det.» # Vaner kan være gale # 2
1 # «Det er sant, for jeg føler det på meg.»
1 # «Alle andre gjør det, så da kan vi også.» # Flertallet kan ta feil
1 # «Det er sant fordi det er sant.» # Grunnen er den samme som påstanden
1 # «Hvis du er vennen min, er du enig med meg.» # Det er press, ikke en grunn # 2` }],
  S: `1 # Et argument har en grunn. # Et argument er det samme som å rope.
1 # Filosofi er gresk. # Filosofi er et samisk ord.
2 # Ett moteksempel er nok mot «alle». # Man trenger hundre moteksempler mot «alle».
2 # En definisjon forklarer hva et ord betyr. # En definisjon er en slags drøm.
3 # Det kan være klokt å skifte mening. # Den som skifter mening, har alltid tapt.
3 # Platon fortalte om fanger i en hule. # Platon bodde i en hule hele livet.
4 # Et argument skal handle om saken. # Et argument skal handle om hvem som snakker.
4 # Noen spørsmål har flere gode svar. # Alle spørsmål har nøyaktig ett riktig svar.
5 # At flertallet mener noe, gjør det ikke riktig. # Det flertallet mener, er alltid riktig.
5 # Man kan bruke filosofi på hverdagen. # Filosofi er bare for professorer.`,
  K: `23 # Sett samtalen i riktig rekkefølge. # Ravi sier: En god venn er alltid enig med deg|Tuva kommer med et moteksempel|Ravi ser at påstanden ikke holder|Ravi lager en bedre definisjon # Noe må sies før noen kan være uenig. # Slik kommer man nærmere et godt svar.
45 # Du skal undersøke påstanden «det er alltid rett å dele». Sett arbeidet i rekkefølge. # Finn ut hva ordene i påstanden betyr|Let etter grunner som støtter den|Let etter et moteksempel|Gjør påstanden mer presis # Begynn med ordene. # Kanskje ender du med: Det er som regel rett å dele når den andre trenger det.`,
  L: `1 # Noe du mener, er en [påstand|definisjon]. Når du sier hvorfor, gir du en [grunn|gave].
2 # Hvis noen sier «alle», trenger du bare [ett|hundre] moteksempel for å vise at det er [feil|riktig].
3 # Når vi forklarer nøyaktig hva et ord betyr, lager vi en [definisjon|innvending]. En tenkt situasjon kalles et [tankeeksperiment|gjenferd].
45 # Et godt argument handler om [saken|personen]. Den som skifter mening på grunn av en god grunn, har [lært noe|tapt].`,
  E: [[2, 5, 2.4, sluttO]],
  RA: `Kjærlighet til visdom # filosofi # biologi|geologi|teologi
Noe du sier at er slik # påstand # grunn|spørsmål|regel
«… fordi …» # grunn # påstand|definisjon|ordtak
Slår ut «alle» # moteksempel # definisjon|gjetning|regel
Hva et ord betyr # definisjon # innvending|konklusjon|gåte
Tenkt situasjon # eksperiment # definisjon|fakta|ordtak
Grunn imot # innvending # definisjon|påstand|gåte
Kan slås opp # lukket # åpent|filosofisk|evig
Må begrunnes # åpent # lukket|målbart|gammelt
Fortalte om hulen # Platon # Moses|Snorre|Luther
Det du kommer fram til # konklusjon # spørsmål|gjetning|innvending`
});

/* ============================== SOKRATES ============================== */
// Jordmormetoden: et svar og fire oppfølgingsspørsmål. [svar, spørsmål som undersøker svaret, spørsmål som ikke gjør det]
const SOK = [["Å være modig er å aldri være redd.", ["Kan man være redd og modig samtidig?", "Er en som ikke forstår faren, modig?"], ["Hvem er den modigste i klassen?", "Hvorfor sier du noe så dumt?"]], ["En god venn gjør alltid som du vil.", ["Hva om du vil noe som er farlig?", "Kan en god venn si nei?"], ["Hvor mange venner har du?", "Er vennen din gutt eller jente?"]], ["Rettferdig er at alle får like mye.", ["Trenger en på to år like mye mat som en på tolv?", "Hva om den ene har gjort hele arbeidet?"], ["Hvem delte ut maten i går?", "Liker du ikke å dele?"]], ["Å være klok er å vite mye.", ["Kan man vite mye og likevel gjøre dumme ting?", "Er et leksikon klokt?"], ["Hvilken karakter fikk du på prøven?", "Hvor mange bøker har du hjemme?"]], ["Lykke er å få alt man ønsker seg.", ["Har du fått noe du ønsket deg, og likevel vært misfornøyd?", "Kan en som har lite, være lykkelig?"], ["Hva ønsker du deg til jul?", "Hva kostet det siste du kjøpte?"]], ["Å være snill er å si ja til alt.", ["Er det snilt å si ja til noe som skader den andre?", "Kan et nei være snilt?"], ["Hvem sa ja til deg i går?", "Er du ikke snill, da?"]], ["Kunst er noe som er pent.", ["Kan et stygt bilde være kunst?", "Er en solnedgang kunst?"], ["Hvor mange malerier er det på museet?", "Kan du tegne en hest?"]], ["En løgn er å si noe som ikke er sant.", ["Lyver man når man tar feil uten å vite det?", "Er et eventyr en løgn?"], ["Når løy du sist?", "Hvem har den lengste nesen i eventyret?"]], ["Fri er den som ikke har noen regler.", ["Ville du turt å gå over gata uten trafikkregler?", "Kan regler gjøre noen friere?"], ["Hvor mange regler har dere på skolen?", "Når har du fri fra skolen?"]], ["Man eier det man har funnet.", ["Eier du mobilen du finner på bussen?", "Hva om den som mistet den, leter?"], ["Hvor fant du den?", "Hva slags farge har den?"]]];
const sokO = (n, r) => { const [sv, gode, daarlige] = r.av(SOK), g = r.av(gode), andre = r.trekk(SOK.filter(x => x[0] !== sv), 1)[0]; return { type: "valg", sp: `En elev sier: «${sv}»\n\nHvilket spørsmål ville **Sokrates** stilt?`, svar: g, feil: [...daarlige, ...(n > 2 ? [r.av(["Det er helt riktig, ikke sant?", "Kan du gjenta det litt høyere?", "Har du spurt læreren om lov til å mene det?"])] : [])], hint: "Sokrates prøver om svaret holder i alle tilfeller. Han gjør ikke narr, og han ber ikke bare om fakta.", losning: `«${g}» undersøker om svaret holder. Slik må eleven tenke videre selv. Et annet godt spørsmål er: «${gode.find(x => x !== g)}»` }; };
const FRIS = [["Skriv en liten samtale der **Sokrates** møter deg i friminuttet. Du sier: «Rettferdig er at alle får like mye.» La Sokrates stille minst to spørsmål, og la deg selv svare.", ["Sokrates stiller minst to spørsmål", "Spørsmålene prøver om svaret holder", "Du endrer eller forbedrer svaret ditt til slutt"], "Jeg: Rettferdig er at alle får like mye.\nSokrates: Trenger en baby like mye mat som deg?\nJeg: Nei, den er jo liten.\nSokrates: Er det da urettferdig at babyen får mindre?\nJeg: Nei. Da er rettferdig kanskje at alle får det de trenger."], ["Velg ett av ordene **mot**, **vennskap** eller **lykke**. Skriv først hva du mener det er. Finn så et eksempel som ikke passer, og skriv et bedre svar.", ["Jeg har skrevet hva jeg mener ordet betyr", "Jeg har funnet et eksempel som ikke passer", "Det nye svaret mitt er bedre enn det første"], "Først mente jeg at mot er å ikke være redd. Men brannfolk er redde, og de går inn likevel. Da er de vel modige? Nå mener jeg at mot er å gjøre det rette selv om man er redd."], ["Sokrates mente at man bør undersøke livet sitt. Skriv ned **tre spørsmål** du kunne stilt deg selv en kveld, og svar på ett av dem.", ["Spørsmålene kan ikke besvares med ja, nei eller et tall", "Jeg har svart på ett av dem", "Jeg har skrevet en grunn med «fordi»"], "Hva var jeg stolt av i dag? Når var jeg ikke helt ærlig? Hva vil jeg gjøre annerledes i morgen? Jeg vil spørre den nye jenta om hun vil være med, fordi jeg så at hun sto alene."]];
Object.assign(FIG, {
  soksamtale: () => F.chat([["Sokrates", "Hva er mot?"], ["Laches", "Det er å bli stående i kampen."], ["Sokrates", "Kan man være modig når man er syk, eller til sjøs?"], ["Laches", "Ja, det kan man."], ["Sokrates", "Da må vi lete etter et bedre svar."]]),
  metode: () => F.flyt(["Still et spørsmål: Hva er mot?", "Hør på svaret", "Finn et tilfelle der svaret ikke passer", "Prøv på nytt med et bedre svar"], { ring: true }),
  soktid: () => F.tabell([["Når", "Hva"], ["ca. 470 f.Kr.", "Sokrates blir født i Aten"], ["ca. 428 f.Kr.", "eleven Platon blir født"], ["399 f.Kr.", "Sokrates blir dømt og dør"], ["etterpå", "Platon skriver ned samtalene"]]),
  forsvar: () => F.kilde("Jeg er som en brems som stikker en stor og litt doven hest. Byen trenger noen som vekker den.", { slag: "Fra Forsvarstalen, fritt gjenfortalt", hvem: "Sokrates, slik Platon skrev det ned" }),
  orakel: () => F.kilde("Den mannen tror at han vet noe, men han vet det ikke. Jeg vet det ikke heller, men jeg tror ikke at jeg vet det.", { slag: "Fra Forsvarstalen, fritt gjenfortalt", hvem: "Sokrates, slik Platon skrev det ned" })
});
femte({
  id: "kr5-sokrates", navn: "Sokrates og de gode spørsmålene", ikon: "❓", lang: true, uprovd: true, om: "Mannen som ikke skrev noe ned, men som likevel fikk hele verden til å tenke.",
  forklar: () => [
    { t: "I byen Aten for rundt 2400 år siden gikk en barbeint mann rundt på torget og stilte spørsmål. Han het **Sokrates**. Faren var steinhugger, og moren var jordmor. Han underviste ikke mot betaling, og han skrev ingenting ned. Vi kjenner ham mest gjennom eleven *Platon*.", f: F.filosof("sokrates", { maks: 220, alt: "Tegning av Sokrates" }) },
    { t: "Sokrates sa at han gjorde det samme som moren sin. En **jordmor** føder ikke barnet selv, men hjelper det fram. Slik hjalp Sokrates *tankene* fram hos andre. Han ga ikke svaret, men spurte til den andre fant det selv. Det kalles **jordmormetoden** eller den sokratiske samtalen.", f: FIG.metode() },
    { t: "Her er et eksempel. Laches var en modig general, så han burde vel vite hva mot er? Sokrates ber om en *definisjon*, en nøyaktig forklaring på ordet. Så finner han et *moteksempel*, et tilfelle der svaret ikke passer. En slik samtale, der man undersøker noe sammen, heter *dialog*:", f: FIG.soksamtale() },
    { t: "Noen hadde sagt at Sokrates var den klokeste i Aten. Det forsto han ikke. Så han spurte politikere, diktere og håndverkere, og oppdaget at mange *trodde* de visste mer enn de gjorde. Han kom fram til at han var klok på én måte: Han **visste hva han ikke visste**. Det var *visdommen* hans.", f: FIG.orakel() },
    { t: "Hva mente han om det rette? Sokrates mente at det er *verre å gjøre urett enn å bli utsatt for den*, for da skader du deg selv innvendig. Han trodde også at den som virkelig *forstår* hva som er godt, vil gjøre det. Er du enig? Mange filosofer etter ham har vært uenige.", f: F.bilde("filosofer", { navn: ["sokrates", "platon", "aristoteles"], anim: false }) },
    { t: "Spørsmålene gjorde noen sinte. I 399 f.Kr. ble han stilt for retten. Han ble anklaget for å ikke tro på byens guder og for å ødelegge ungdommen. Han ble dømt til døden. Vennene ville hjelpe ham å rømme, men han ble. Han mente at det var galt å bryte lovene bare fordi de gikk imot ham.", f: FIG.soktid() },
    { t: "**Husk:** Å spørre som Sokrates er ikke å være vrang. Du spør fordi du er *nysgjerrig*, og du er villig til å endre din egen mening. **Vanlig feil:** å bruke spørsmål for å gjøre narr av andre. Sokrates mente at det gode livet er et liv man *undersøker*.", f: FIG.forsvar() }
  ],
  B: `Sokrates # filosofen som stilte spørsmål på torget i Aten
Platon # eleven som skrev ned samtalene
jordmormetoden # å hjelpe andre å finne svaret selv ved å spørre
Aten # byen i Hellas der Sokrates bodde
dialog # samtale der man undersøker noe sammen
definisjon # en nøyaktig forklaring på hva et ord betyr
moteksempel # et tilfelle der svaret ikke passer
anklage # å si at noen har gjort noe galt
urett # noe som er galt mot et menneske
visdom # å forstå noe viktig om livet`,
  Q: `1 # Hvordan underviste Sokrates? # Han stilte spørsmål # Han skrev tykke bøker ~ Han skrev ingenting ned.|Han holdt lange foredrag|Han laget prøver til elevene # Han ville at folk skulle tenke selv. # Se på det han gjør i samtalen. # soksamtale
1 # Hvilken by bodde Sokrates i? # Aten # Roma|Mekka|Paris # Aten er hovedstaden i Hellas i dag også. # Byen er hovedstaden i Hellas.
1 # Hvem skrev ned samtalene med Sokrates? # Platon # Snorre ~ Snorre skrev om de norske kongene.|Moses|Paulus ~ Paulus skrev brev til de kristne menighetene. # Platon var elev av Sokrates og ble selv en stor filosof. # Det var eleven hans.
1 # Hvem er dette? # Sokrates # En norsk konge|En romersk keiser|En egyptisk farao # Slik tenker vi oss ham. Han skal ha gått barbeint og i en enkel kappe. # Han var fra Aten og likte å spørre. #  f:sokrates
1 # Moren til Sokrates hadde et yrke han sammenlignet seg med. Hvilket? # Jordmor # Baker|Vever|Gjeter # Hun hjalp barn til verden. Han hjalp tanker til verden. # Hun hjalp til når noen ble født.
2 # Hva mente Sokrates med at han var som en **jordmor**? # Han hjalp andre å finne tankene selv # Han kunne mye om små barn og fødsler|Han ga alltid svaret til slutt|Han arbeidet bare om natten # Jordmoren føder ikke barnet. Sokrates ga ikke svaret, men spurte til den andre fant det. # Hvem er det som gjør den største jobben ved en fødsel?
2 # Hva ble Sokrates anklaget for? # Å ødelegge ungdommen med spørsmålene sine # Å ha stjålet penger fra tempelet i byen|Å ha skrevet en forbudt bok|Å ha rømt fra hæren i en krig # Han ble også anklaget for å ikke tro på byens guder. # Hvem hørte mye på ham?
2 # Hva var Sokrates sin form for klokskap? # Han visste hva han ikke visste # Han kunne svaret på alle spørsmål|Han hadde lest alle bøkene i Aten|Han hadde reist jorda rundt # Den som tror at han vet alt, slutter å lete. # Les den siste setningen i kilden. # orakel
2 # Hva skjer når Laches sier at mot er å bli stående i kampen? # Sokrates finner tilfeller der det ikke passer # Sokrates sier at han er helt enig|Sokrates blir sint og går hjem|Sokrates skriver svaret ned i en bok # En syk eller en sjømann kan også være modig. Da må definisjonen bli bedre. # Hva spør Sokrates om etterpå? # soksamtale
3 # Hvorfor ga ikke Sokrates bare svaret med en gang? # Man forstår best det man finner ut selv # Han var redd for å bli kalt lærer|Han ville at samtalen skulle vare lenge|Han likte å se at andre ble flaue # Et ferdig svar er lett å glemme. Når du har tenkt det selv, vet du også *hvorfor*. # Tenk på noe du har funnet ut på egen hånd.
3 # Hvilket trinn i metoden kommer etter at man har hørt svaret? # Å finne et tilfelle der det ikke passer # Å gi den andre en karakter|Å slå opp svaret i et leksikon|Å skifte til et helt annet tema # Slik prøver man om svaret er godt nok. # Følg pilene i figuren. # metode
3 # Hvorfor ville ikke Sokrates rømme? # Han mente at det var galt å bryte loven # Han visste ikke at han var dømt|Han var for gammel til å gå så langt|Han trodde at vennene ville lure ham # Han hadde levd under lovene hele livet. Han mente at han ikke kunne velge dem bort når de gikk imot ham. # Hva mente han om å gjøre urett?
3 # Hvorfor må vi være litt forsiktige når vi sier «Sokrates sa …»? # Det er Platon og andre som har skrevet det # Det er oversatt fra latin til gresk|Det ble tatt opp på bånd med dårlig lyd|Sokrates har skrevet det på to måter # Vi har ingen tekst fra Sokrates selv. Platon kan ha lagt til egne tanker. # Hvem holdt pennen?
4 # Sokrates mente at det er verre å **gjøre** urett enn å **bli utsatt** for urett. Hvilken grunn passer? # Den som gjør urett, skader seg selv innvendig # Den som gjør urett, blir alltid tatt|Den som blir utsatt for urett, merker det ikke|Den som gjør urett, får mindre penger # Han mente at det viktigste vi har, er den vi er innerst inne. # Hva skjer med deg selv når du gjør noe du vet er galt?
4 # Han sammenlignet seg med en **brems** som stikker en doven hest. Hva var hesten? # Byen Aten # Eleven Platon|Moren hans|En ekte hest på torget # Han mente at folk hadde godt av å bli vekket til å tenke, også når det var ubehagelig. # Hvem trenger å våkne? # forsvar
4 # Hva er forskjellen på en sokratisk samtale og en **krangel**? # Man leter sammen etter et bedre svar # Man snakker høyere og fortere|Man skal helst ikke være enige om noe|Man avgjør det med å stemme til slutt # I en krangel vil man vinne. I en sokratisk samtale kan begge ende med å skifte mening. # Hva er målet med de to?
4 # «Den som forstår hva som er godt, vil gjøre det.» Hvilken **innvending** er best? # Noen vet at det er galt å lyve, men gjør det likevel # Noen vet ikke hvem Sokrates var, og lever godt|Noen liker kaffe bedre enn te om morgenen|Noen synes at filosofi er et vanskelig fag # Mange filosofer, også Aristoteles, mente at vi noen ganger er for svake til å gjøre det vi vet er rett. # Finn noen som forstår, men ikke gjør det rette.
5 # Hvordan kan du bruke jordmormetoden når en venn sier: «Jeg er dårlig i alt»? # Spørre: Er det virkelig ingenting du får til? # Si: Slutt å tulle, det er jo ikke sant|Si: Det er jeg også, så da er vi like|Spørre: Hvem har du fått det etter? # Et godt spørsmål kan hjelpe vennen å finne et moteksempel selv. Vær vennlig og hør på svaret. # Hvilket svar hjelper vennen å finne et moteksempel?
5 # En klassekamerat sier at han bruker «sokratiske spørsmål» når han prøver å gjøre andre flaue. Hva ville Sokrates trolig ment? # Målet er å finne sannheten, ikke å vinne # Det er riktig brukt, for spørsmål skal gjøre vondt|Spørsmål skal bare stilles av de voksne|Han burde heller ha skrevet det ned # Noen i Aten ble nok flaue. Men Sokrates sa at han ville undersøke sine egne meninger like mye som andres. # Hva ville han oppnå med å spørre?
5 # Sokrates ble dømt av flertallet i retten. Hva kan vi lære om **ytringsfrihet** av det? # Den som spør, kan trenge vern mot flertallet # Den som spør, bør alltid få sin straff|Flertallet vet alltid best hva som er rett|Spørsmål er farligere enn våpen # I dag har vi lover som verner retten til å stille spørsmål, også ubehagelige. # Hvem bestemte, og hvem var alene?
5 # Hva ville Sokrates trolig svart på: «Kan vi ikke bare spørre en datamaskin om hva som er rett?» # Hvordan kan du vite at svaret er godt? # Hvilken farge har maskinen?|Ja, da slipper vi å tenke mer på det.|Maskiner fantes ikke da jeg levde. # Et svar er ikke nok. Du må kunne undersøke det og forstå grunnene selv. # Hva gjorde han alltid når noen kom med et svar?`,
  T: [{ sp: "Er spørsmålet sokratisk eller bare ute etter fakta?", kurver: ["Sokratisk", "Faktaspørsmål"], hva: ["er sokratiske spørsmål", "bare spør etter fakta"], hint: "Prøver spørsmålet om en tanke holder? Eller kan det slås opp?", ting: `0 # Gjelder det alltid, eller bare noen ganger?
0 # Hva mener du med «rettferdig»?
0 # Kan du komme på et tilfelle der det ikke stemmer?
0 # Hvorfor mener du det?
0 # Hva om det var du som ble spurt?
0 # Hvordan kan du vite det?
1 # Når ble Aten grunnlagt?
1 # Hvor mange innbyggere har byen?
1 # Hva het moren til Sokrates?
1 # Hvor langt er det til skolen?
1 # Hvilken dag er det i dag?` }],
  S: `1 # Sokrates levde i Aten. # Sokrates levde på Island.
1 # Sokrates stilte mange spørsmål. # Sokrates nektet å snakke med folk.
2 # Platon var elev av Sokrates. # Sokrates var elev av Platon.
2 # Sokrates skrev ingen bøker. # Sokrates skrev hundre bøker.
3 # Sokrates mente at livet bør undersøkes. # Sokrates mente at man ikke bør tenke for mye.
3 # Sokrates ble dømt til døden. # Sokrates ble valgt til konge.
4 # Mye av det vi vet om Sokrates, er skrevet av Platon. # Vi har filmopptak av Sokrates.
4 # Sokrates valgte å bli selv om vennene ville hjelpe ham å rømme. # Sokrates rømte til Norge før dommen falt.
5 # Sokrates ville heller lide urett enn å gjøre urett. # Sokrates mente at urett er greit når man er sint.
5 # Spørsmål kan hjelpe noen å tenke selv. # Man kan bare lære av ferdige svar.
5 # Mange filosofer har vært uenige med Sokrates. # Alle filosofer etter Sokrates har ment det samme som ham.`,
  K: `23 # Sett samtalen med Laches i rekkefølge. # Sokrates spør hva mot er|Laches sier: Å bli stående i kampen|Sokrates spør om en syk kan være modig|Laches ser at svaret ikke er godt nok|De leter etter et bedre svar # Spørsmålet kommer før svaret. # Slik virker jordmormetoden.
45 # Sett hendelsene i livet til Sokrates i rekkefølge. # Han vokser opp i Aten|Han stiller spørsmål på torget|Mange blir irritert på ham|Han blir anklaget og dømt|Platon skriver ned samtalene # Begynn med barndommen. # Uten Platon hadde vi visst svært lite om ham.`,
  L: `1 # Sokrates levde i [Aten|Oslo] for rundt [2400|400] år siden. Han lærte folk å tenke ved å [spørre|tegne].
2 # Moren til Sokrates var [jordmor|dronning]. Derfor kalles metoden hans [jordmormetoden|legemetoden].
3 # Sokrates mente at han var klok fordi han visste hva han [ikke visste|hadde glemt].
45 # Sokrates mente at det er verre å [gjøre|lide] urett enn å [lide|gjøre] den.`,
  vekt: 6, E: [[1, 5, 4, sokO], [4, 5, 2, (n, r) => { const [sp, sjekk, eks] = r.av(FRIS); return { type: "fri", sp, min: 25, sjekk, eksempel: eks, hint: "Skriv først det første som faller deg inn. Så leter du etter noe som ikke passer." }; }]]
});

/* ============================== DILEMMAER ============================== */
// Dilemmaer fra hverdagen med ett argument av hver slag: p regel (plikt), k følge (konsekvens), d hvem vil jeg være (dygd), n den andre (nærhet)
const DIL = [
  { t: "Du finner en hundrelapp i garderoben på skolen.", p: "Man skal ikke ta det som ikke er ens eget.", k: "Hvis jeg leverer den, blir den som mistet den, glad.", d: "Jeg vil være en ærlig person.", n: "Tenk på den som leter og er fortvilet nå." },
  { t: "Vennen din spør om du liker den nye genseren. Du synes den er stygg.", p: "Man skal si sannheten når noen spør.", k: "Hvis jeg sier det rett ut, kan hele dagen bli ødelagt.", d: "Jeg vil være både ærlig og vennlig.", n: "Jeg ser på ansiktet hans at han er nervøs." },
  { t: "To venner har bursdag på samme dag, og du har sagt ja til den ene.", p: "Et løfte skal holdes.", k: "Hvis jeg går en time i hver fest, blir begge fornøyd.", d: "Jeg vil være en man kan stole på.", n: "Den ene har nesten ingen andre som kommer." },
  { t: "Du ser at noen skriver av på en prøve.", p: "Det er mot reglene å jukse.", k: "Hvis ingen sier fra, blir resultatene urettferdige.", d: "Jeg vil være modig nok til å gjøre det rette.", n: "Kanskje har hun det vanskelig hjemme og trenger hjelp." },
  { t: "En ny elev vil være med i leken, men dere er midt i et spill.", p: "Regelen vår er at alle skal få være med.", k: "Hvis vi starter på nytt, tar det bare to minutter.", d: "Jeg vil være en som inkluderer andre.", n: "Han står alene og ser på oss." },
  { t: "Du har lovet å ikke fortelle en hemmelighet, men vennen din har det farlig.", p: "Man skal holde det man lover.", k: "Hvis jeg ikke sier fra, kan det gå virkelig galt.", d: "Jeg vil være en modig og god venn.", n: "Hun er redd, og det er meg hun har snakket med.", x: "Når noen er i fare, skal du alltid si fra til en voksen du stoler på. Da har du ikke sviktet vennen din." },
  { t: "Noen har lagt ut et flaut bilde av en i klassen.", p: "Man skal ikke dele bilder uten å spørre.", k: "Hvis jeg deler det, får enda flere se det.", d: "Jeg vil ikke være en som ler av andre.", n: "Hvordan har han det når han ser telefonen i kveld?" },
  { t: "Familien din skal kaste mat som så vidt er gått ut på dato.", p: "Det er galt å kaste mat som kan spises.", k: "Hvis vi lager suppe av den, sparer vi både penger og miljøet.", d: "Jeg vil være en som ikke sløser.", n: "Naboen har fortalt at de har lite mat denne måneden." },
  { t: "Laget ditt vinner bare hvis dommeren ikke får vite om en feil.", p: "Regler i spillet gjelder også når ingen ser det.", k: "Hvis det blir oppdaget, slutter folk å stole på laget vårt.", d: "Jeg vil heller tape enn å være en juksemaker.", n: "Det andre laget har trent like hardt som oss." },
  { t: "Lillesøsteren din vil bli med deg og vennene dine på kino.", p: "Jeg har lovet mamma å passe på henne.", k: "Hvis hun blir med, må vi velge en annen film.", d: "Jeg vil være en det er godt å ha i familien.", n: "Hun har gledet seg til å være sammen med meg." },
  { t: "Du har ødelagt noe hjemme, og broren din får skylden.", p: "Det er galt å la en uskyldig få skylden.", k: "Hvis jeg sier det nå, blir det mindre bråk enn om det blir oppdaget.", d: "Jeg vil være en som står for det jeg gjør.", n: "Han sitter på rommet og er lei seg for noe han ikke har gjort." },
  { t: "En du ikke kjenner så godt, blir ertet i bussen.", p: "Man skal si fra når noen blir plaget.", k: "Hvis én sier stopp, slutter de ofte.", d: "Jeg vil være modig.", n: "Hun ser ned i gulvet og sier ingenting." }
];
const TM = { p: ["Regler og plikter", "plikt", "pliktetikk"], k: ["Følger", "konsekvens", "konsekvensetikk"], d: ["Hvem jeg vil være", "dygd", "dygdsetikk"], n: ["Den andre", "naerhet", "nærhetsetikk"] };
const TS = { p: "Hvilke regler eller løfter gjelder?", k: "Hva skjer etterpå, og for hvem?", d: "Hva slags menneske vil jeg være?", n: "Hvordan har den andre det akkurat nå?" };
const dilO = (n, r) => {
  const d = r.av(DIL), k = n < 3 ? r.trekk(["p", "k", "d", "n"], 3) : ["p", "k", "d", "n"], a = r.av(k), los = { t: `«${d[a]}» bygger på **${TM[a][0].toLowerCase()}**. Spørsmålet bak er: ${TS[a]}${d.x ? "\n" + d.x : ""}`, f: F.rute("etikk", TM[a][1], { ...ALT, maks: 210 }) }, sit = `{lilla:${d.t}}`;
  const form = r.av(n < 3 ? ["hvilken", "hvilken", "finn"] : ["hvilken", "finn", "finn", "par", "sorter"]);
  if (form === "par") return { type: "par", sp: `${sit}\n\nHvilken tenkemåte bygger hvert argument på?`, par: r.trekk(["p", "k", "d", "n"], n > 3 ? 4 : 3).map(x => [d[x], TM[x][0]]), hint: "Let etter ord om regler, om «hvis … så», om «jeg vil være» og om hvordan den andre har det.", losning: ["p", "k", "d", "n"].map(x => `**${TM[x][0]}:** ${d[x]}`).join("\n") };
  if (form === "sorter") { const e = r.trekk(DIL, 3), par = r.trekk(["p", "k", "d", "n"], 3); return { type: "sorter", sp: "Sorter argumentene etter hva de bygger på. De kommer fra ulike situasjoner.", kurver: par.map(x => TM[x][0]), ting: r.bland(e.slice(0, 2).flatMap(y => par.map((x, i) => [y[x], i]))), hint: "Se etter regler, følger, «jeg vil være» og hvordan den andre har det.", losning: par.map(x => `**${TM[x][0]}:** ${e.slice(0, 2).map(y => y[x]).join(" · ")}`).join("\n") }; }
  if (form === "finn") return { type: "valg", sp: `${sit}\n\nHvilket argument handler om **${TM[a][0].toLowerCase()}**?`, svar: d[a], feil: k.filter(x => x !== a).map(x => d[x]), hint: `Spørsmålet bak er: ${TS[a]}`, losning: los };
  return { type: "valg", sp: `${sit}\n\nEn elev tenker: «${d[a]}» Hva er eleven mest opptatt av?`, svar: TM[a][0], valg: k.map(x => TM[x][0]), hint: "Er det en regel, det som skjer etterpå, hva slags menneske man vil være, eller den andre personen?", losning: los };
};
Object.assign(FIG, {
  tre3: () => F.tabell([["Situasjon", "Hva er det?"], ["is eller kake", "bare et valg"], ["en sykkel som står ulåst", "en fristelse"], ["løftet eller vennen", "et dilemma"]]),
  fire4: () => F.tabell([["Tenkemåte", "Spørsmålet du stiller"], ["regler og plikter", "Hvilke regler eller løfter gjelder?"], ["følger", "Hva skjer etterpå, og for hvem?"], ["hvem jeg vil være", "Hva slags menneske vil jeg være?"], ["den andre", "Hvordan har den andre det?"]]),
  steg: () => F.flyt(["Hva er problemet?", "Hvem gjelder det?", "Hva kan jeg gjøre?", "Hvilke grunner taler for og imot?", "Velg, og si hvorfor"]),
  rykte: () => F.chat([["Jo", "Send bildet videre, alle har jo sett det!"], ["Eli", "Nei. Han har ikke sagt ja til det."], ["Ada", "Og tenk hvordan han får det på mandag."]]),
  heinz: () => F.kilde("En mann har ikke råd til medisinen som kan redde kona. Han har spurt alle om hjelp. Skal han stjele den?", { slag: "Et kjent dilemma", hvem: "etter psykologen Lawrence Kohlberg" })
});
femte({
  id: "kr5-dilemma", navn: "Dilemmaer: hva er rett å gjøre?", ikon: "⚖️", om: "Når to gode ting krasjer: finn grunnene, og se hvilken tenkemåte de bygger på.",
  forklar: () => [
    { t: "Et **dilemma** er en situasjon der du må velge, og der det finnes gode grunner på flere sider. Du har lovet å holde på en hemmelighet, men hemmeligheten er farlig. Skal du holde løftet eller si fra? Da trekker to *verdier* i hver sin retning: *lojalitet*, å være trofast og til å stole på, og *omsorg*, å bry seg om hvordan vennen har det.", f: FIG.steg() },
    { t: "Er alle vanskelige valg dilemmaer? Nei. «Skal jeg ta is eller kake?» er bare et valg. «Skal jeg stjele sykkelen?» er en *fristelse*, for du vet hva som er rett. I et ekte dilemma koster det noe uansett hva du velger.", f: FIG.tre3() },
    { t: "Filosofer har funnet flere **tenkemåter** som hjelper oss. Trykk på de fire bildene. De voksne navnene er *pliktetikk*, *konsekvensetikk*, *dygdsetikk* og *nærhetsetikk*, men du klarer deg fint med spørsmålene under.", f: F.bilde("etikk", { utforsk: true }) },
    { t: "Her er de fire spørsmålene samlet. Still alle fire når noe er vanskelig. Ofte ser du noe nytt med hvert av dem.", f: FIG.fire4() },
    { t: "La oss prøve: Noen vil dele et flaut bilde. *Regel:* Man skal spørre før man deler. *Følge:* Hvis jeg deler, ser enda flere det. *Hvem jeg vil være:* Jeg vil ikke være en som ler av andre. *Den andre:* Hvordan har han det nå? Her peker alle fire samme vei. I et dilemma gjør de ikke det. Da kan et *kompromiss* hjelpe, en løsning der begge gir litt.", f: FIG.rykte() },
    { t: "Et berømt tankeeksperiment er **vognen på sporet**. Trykk på delene. Hvis du bare ser på følgene, teller du mennesker. Hvis du tenker på plikter, spør du om det er lov å bruke ett menneske for å redde andre. Kloke folk svarer ulikt.", f: F.bilde("trikk", { utforsk: true }) },
    { t: "**Husk:** I KRLE får du aldri «feil» for meningen din. Du øver på å *begrunne* og på å se hva andre bygger på. Hør også på *samvittigheten*, stemmen inni deg som sier hva som er rett, og prøv å *inkludere*, la alle få være med. **Vanlig feil:** å si «det er bare å …» før du har spurt hvem det gjelder. Og når noen er i fare, skal du alltid si fra til en voksen. Alarmtelefonen er 116 111." }
  ],
  DEL: [{ g: "12345", b: "etikk", k: "plikt konsekvens dygd naerhet", former: ["besk", "hva"], t: { plikt: "Hvilken regel gjelder her?", konsekvens: "Hva skjer hvis jeg gjør det, og for hvem?", dygd: "Hva slags menneske vil jeg være?", naerhet: "Hvordan har den andre det?" }, hint: "Se på rødt lys, vekten, øvingen og de to som møtes." }],
  B: `dilemma # valg der det finnes gode grunner på flere sider
verdi # noe man synes er viktig, som ærlighet
konsekvens # det som skjer etterpå
plikt # noe man må gjøre fordi det er rett
dygd # en god egenskap man kan øve opp
samvittighet # stemmen inni deg som sier hva som er rett
å begrunne # å si hvorfor man mener noe
fristelse # lyst til å gjøre noe man vet er galt
omsorg # å bry seg om hvordan andre har det
lojalitet # å være trofast mot noen
å inkludere # å la noen få være med
kompromiss # løsning der begge gir litt`,
  Q: `1 # Hva er et **dilemma**? # Et vanskelig valg med gode grunner på flere sider # Et valg mellom to slags is på en varm dag|En regel som ingen har lov til å bryte|En krangel som en voksen må stoppe # Uansett hva du velger, er det noe viktig som taper. # Hva gjør valget vanskelig?
1 # Hvilken av disse er et **dilemma**? # Holde et løfte, eller hjelpe en som trenger deg # Velge blå eller grønn genser i dag|Finne ut hvor mye klokka er|Huske hva hovedstaden i Sverige heter # Her er det to viktige ting som krasjer: løftet og hjelpen. # Hvor er det gode grunner på begge sider?
1 # Hva er en **konsekvens**? # Det som skjer etterpå # Det man lover på forhånd|Det som står i loven|Det man angrer på # Hvis du sier noe stygt, er en konsekvens at noen blir lei seg. # Tenk «hvis … så …».
1 # Hva betyr det å **begrunne** meningen sin? # Å si hvorfor # Å si det mange ganger|Å si det høyt|Å si det sist # Når andre får høre grunnen, kan de forstå deg, også når de er uenige. # Hvilket ord kommer etter «fordi»?
1 # Hvilket nummer har Alarmtelefonen for barn og unge? # 116 111 # 110 ~ 110 er nummeret til brannvesenet.|112 ~ 112 er nummeret til politiet.|113 ~ 113 er nummeret til ambulansen. # Det er gratis å ringe, og noen svarer hele døgnet. # Nummeret har seks sifre.
2 # Hva er en **verdi** i etikken? # Noe man synes er viktig, som ærlighet # Prisen på en ting i butikken|Tallet på en terning|En regel i matematikk # Ærlighet, vennskap, rettferdighet og frihet er verdier. I et dilemma krasjer ofte to av dem. # Hva er viktig for deg?
2 # To verdier krasjer: Du har lovet å komme på kamp, men bestefar er blitt syk. Hvilke verdier er det? # Pålitelighet og omsorg # Mot og skjønnhet|Fart og styrke|Rikdom og ære # Løftet handler om å være til å stole på. Besøket handler om å bry seg. # Hva handler løftet om, og hva handler besøket om?
2 # Hva er forskjellen på en **fristelse** og et **dilemma**? # I en fristelse vet du hva som er rett # I et dilemma er alt lov å gjøre|En fristelse handler bare om mat|Et dilemma varer alltid lenger # Når du har lyst til å ta en kjeks du ikke har lov til å ta, er det en fristelse. # Er du i tvil om hva som er rett, eller bare om hva du vil?
2 # Hva bør du gjøre **først** når noe er vanskelig? # Finne ut hvem det gjelder # Velge det som er lettest|Spørre hvem som er sterkest|Kaste mynt om det # Når du vet hvem som blir berørt, ser du bedre hva som står på spill. # Se på de første boksene. # steg
2 # Hvem stiller spørsmålet: «Hva slags menneske vil jeg være?» # Den som tenker på gode egenskaper # Den som teller følger|Den som følger regler|Den som vil bli berømt # Å øve seg på å være ærlig, modig og vennlig kalles dygdsetikk. # Se på tabellen med de fire spørsmålene. # fire4
3 # Eli og Ada er enige om å ikke dele bildet, men har **ulike** grunner. Hva bygger Ada på? # Hvordan den andre har det # En regel om å spørre først ~ Det er Eli som bygger på regelen.|Hva slags bilde det er|Hvor mange som har sett det # Eli tenker på regelen. Ada tenker på ham på bildet. # Les det Ada skriver. # rykte
3 # «Det er lov så lenge ingen oppdager det.» Hva er svakheten i tanken? # Det gale skjer også når ingen ser det # Det er alltid noen som oppdager det|Loven gjelder bare om dagen|Tanken er for kort til å diskuteres # Den som ble stjålet fra, har mistet noe uansett om tyven blir tatt. # Hvem blir skadet, selv om det ikke oppdages?
3 # Hvorfor kan to som er enige om **hva** som er rett, være uenige om **hvorfor**? # De bygger på ulike tenkemåter # En av dem må ha misforstått|De har hver sin skole|De har ikke tenkt seg om # Den ene kan tenke på regler og den andre på følger, og likevel velge det samme. # Se på chatten om bildet. # rykte
3 # Hva er et godt **kompromiss** når to vil bruke den samme ballen? # De bruker den halve tiden hver # Den sterkeste får den hele tiden|Ingen får bruke den mer i år|Den ene får den og sier ingenting # I et kompromiss gir begge litt, og begge får noe. # Hvem får noe i hvert av forslagene?
3 # Hva kan **samvittigheten** være til hjelp med? # Den kan si fra når noe kjennes galt # Den vet alltid nøyaktig hva loven sier|Den regner ut hvor mange som blir glade|Den bestemmer hva andre skal mene # Følelsen er et tegn på at du bør stoppe og tenke. Men samvittigheten kan også ta feil. # Hvordan kjennes det når du har gjort noe dumt?
4 # Noen ville stjålet medisinen for å redde kona. Hvilken tenkemåte bygger «et liv er viktigere enn penger» mest på? # Følger # Regler og plikter ~ En regel om å ikke stjele ville pekt den andre veien.|Hvem jeg vil være|Hvem som bestemmer # Man ser på hva som skjer: Et menneske lever, og butikken taper litt penger. # Hva sammenlignes i argumentet? # heinz
4 # Hvilket argument **mot** å stjele medisinen handler om følgene? # Hvis alle stjal, ville butikken måtte stenge # Det er forbudt å stjele, uansett hva grunnen er|En ærlig mann stjeler ikke fra andre|Apotekeren har arbeidet hardt med medisinen # Også følgetenkning kan peke i flere retninger. Det kommer an på hvilke følger man tar med. # Finn argumentet med «hvis … så …». # heinz
4 # Hva er svakheten hvis man **bare** ser på følgene? # Man kan ikke alltid vite hva som skjer # Man glemmer alltid å telle seg selv|Man får aldri lov til å bestemme|Man må kunne mye matematikk # Vi kan gjette på framtiden, men det kan gå annerledes. Derfor er det lurt å bruke flere tenkemåter. # Hva må du vite for å regne ut følgene?
4 # Hva er svakheten hvis man **bare** følger regler? # Regler kan krasje eller passe dårlig # Regler er alltid laget av slemme folk|Man rekker ikke å lese alle reglene|Regler gjelder bare på skolen # «Hold løfter» og «hjelp den som er i nød» kan kreve hver sin ting. # Hva gjør du når to regler sier det motsatte?
4 # Mange ville dratt i spaken. I en annen utgave må man dytte en mann foran vognen for å stoppe den, og det vil nesten ingen. Tallene er like. Hva viser det? # At vi ikke bare tenker på antall # At folk ikke kan regne riktig|At spaken er lettere å dra i|At eksempelet er sant # Å bruke et menneske som et middel kjennes annerledes enn å styre vognen. Det er pliktetikken opptatt av. # Hva er annerledes når du må røre et menneske? #  b:trikk
5 # En regel sier: «Alle skal få like mye tid til prøven.» En elev har lesevansker. Hvilket argument sier at mer tid er **rettferdig**? # Rettferdig er at alle får samme sjanse # Rettferdig er at alle får nøyaktig det samme|Rettferdig er det som er lettest å måle|Rettferdig er det flertallet i klassen vil # Likt og rettferdig er ikke alltid det samme. Noen trenger mer for å stå likt. # Hva er målet med prøven?
5 # Hvordan kan du best teste om en regel er **god for alle**? # Spørre om jeg ville godtatt den i alle roller # Spørre om jeg selv tjener på den|Se om den er skrevet med fine ord|Se om den er gammel nok # Tenk deg at du ikke vet om du er den som deler ut, eller den som får minst. Ville du fortsatt sagt ja? # Prøv å bytte plass med den som får det verst.
5 # En venn sier: «Alle meninger er like gode i etikk.» Hvilket svar er best? # Noen meninger har bedre grunner enn andre # Ja, for det finnes ingenting som er galt|Nei, for bare voksne kan ha rett|Ja, for det går ikke an å diskutere # Vi kan være uenige og likevel se at «det er greit å plage noen» har svært dårlige grunner. # Hva ville du sagt om en mening som skader andre?
5 # Den gylne regel sier: Gjør mot andre det du vil at de skal gjøre mot deg. Hvilken **svakhet** kan den ha? # Andre kan ønske noe annet enn deg # Den er for gammel til å brukes|Den finnes bare i én religion|Den er for lang til å huskes # Du liker kanskje overraskelser, men det gjør ikke alle. Regelen blir bedre når du også spør den andre. # Liker alle det samme som du?`,
  T: [{ sp: "Hva er dette: et dilemma, en fristelse eller bare et valg?", kurver: ["Dilemma", "Fristelse", "Bare et valg"], hint: "Gode grunner på flere sider? Lyst til noe du vet er galt? Eller betyr det lite?", hva: ["er dilemmaer", "er fristelser", "bare er valg"], ting: `0 # Skal jeg fortelle en farlig hemmelighet jeg har lovet å holde på?
0 # Skal jeg si noe sårende som er sant?
0 # Skal jeg hjelpe vennen min eller rekke bursdagen til søsteren min?
0 # Skal jeg stå opp for én når hele gruppa blir sint på meg?
0 # Skal vi bruke pengene på klassetur eller gi dem bort? # # 2
1 # Skal jeg ta en ekstra kjeks når ingen ser det?
1 # Skal jeg kikke på svarene til naboen?
1 # Skal jeg skylde på hunden?
1 # Skal jeg beholde lommeboka jeg fant?
2 # Skal jeg ha blå eller rød lue?
2 # Skal vi gå til venstre eller høyre rundt vannet?
2 # Skal jeg ha pålegg med eller uten agurk?
2 # Skal jeg lese eller tegne først?` }],
  S: `1 # Når noen er i fare, skal du si fra til en voksen. # Når noen er i fare, skal du holde det for deg selv.
1 # Å begrunne er å si hvorfor. # Å begrunne er å rope høyt.
2 # Ærlighet er en verdi. # Ærlighet er en tenkemåte bare voksne kan bruke.
1 # I et dilemma finnes det gode grunner på flere sider. # I et dilemma er svaret alltid lett.
2 # En konsekvens er noe som skjer etterpå. # En konsekvens er en slags kirke.
3 # To personer kan være enige av ulike grunner. # Folk som er enige, har alltid samme grunn.
3 # Man kan være uenige og likevel respektere hverandre. # Den som er uenig med deg, er uvennen din.
4 # Det kan være rett å bryte et løfte når noen er i fare. # Et løfte er viktigere enn livet til en venn.
4 # Likt og rettferdig er ikke alltid det samme. # Rettferdig betyr alltid nøyaktig likt.
5 # Konsekvensetikk ser på følgene av en handling. # Konsekvensetikk ser bare på hva som står i loven.
5 # Kloke mennesker kan svare ulikt på et dilemma. # Alle kloke mennesker svarer likt på et dilemma.`,
  K: `234 # Hvordan kan du arbeide med et dilemma? Sett i rekkefølge. # Finn ut hva problemet er|Finn ut hvem det gjelder|Tenk ut hva du kan gjøre|Finn grunner for og imot|Velg, og si hvorfor # Man må forstå før man velger. # Den som begynner med å velge, går lett glipp av noe viktig.`,
  L: `12 # Et [dilemma|leksikon] er et vanskelig valg. Det som skjer etterpå, kalles [konsekvenser|verdier].
34 # Den som spør «hvilken regel gjelder?», tenker på [plikt|følger]. Den som spør «hva skjer etterpå?», tenker på [følger|plikt].
5 # Når du øver deg på å være ærlig, øver du på en [dygd|konsekvens]. Når du ser hvordan den andre har det, bygger du på [nærhet|regler].`,
  vekt: 6, E: [[1, 5, 5, dilO]],
  RA: `Vanskelig valg # dilemma # fristelse|regel|ordtak
Det som skjer etterpå # konsekvens # verdi|plikt|dygd
Noe man må gjøre # plikt # fristelse|følge|verdi
God egenskap # dygd # regel|fare|dilemma
Noe som er viktig # verdi # pris|følge|fristelse
Lyst til noe galt # fristelse # dygd|plikt|omsorg
Begge gir litt # kompromiss # dilemma|krangel|plikt
Å si hvorfor # begrunne # befale|gjette|gjenta
Å være trofast # lojal # gjerrig|nysgjerrig|streng
Å la noen være med # inkludere # utelate|erte|vinne
Tenker på regler # pliktetikk # estetikk|matematikk|logikk
Alarmtelefonen # 116 111 # 110|112|113`
});

}
