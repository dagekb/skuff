/* Stjernereisen: samfunnsfag, 6. trinn, andre del (veien til demokratiet, medier og penger, like mye verdt). Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-6.js. */
{
/* ---------- Hjelpere (de samme øverst i samfunn-6b.js) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   M merk:      grad # oppgave # setning|setning|setning # numrene på de riktige, fra 0 # forklaring # hint */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : (() => { throw new Error("mangler figur " + f); })();
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", kart: "Finn først et land du kjenner. Let videre derfra.", tall: "Les tallene i figuren nøye før du regner.", tallinje: "Finn århundret først. Gå så til riktig sted mellom strekene." };

// Kort med bilde og ord på rad: [["🏠", "hus"], "→", …]
const kort = (l, { d = .1, p = .55 } = {}) => {
  let x = 6, ut = ""; const linjer = l.map(k => typeof k === "string" ? [] : bryt(k[1] || "", 12)), m = Math.max(...linjer.map(q => q.length)), H = 72 + m * 21;
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 14, 58, k, { s: 28, f: "graa" }), d + i * p); x += 32; return; }
    const w = Math.max(88, ...linjer[i].map(q => q.length * 10.6 + 16)); ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${H}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2"/><text x="${rd(x + w / 2)}" y="54" font-size="40" text-anchor="middle">${k[0]}</text>` + linjer[i].map((q, j) => F.tx(x + w / 2, 82 + j * 21, q, { s: 17 })).join(""), d + i * p); x += w + 10;
  });
  return F.svg(x, H + 10, ut, { maks: Math.min(560, x * 1.15) });
};

const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const hvis = {}; const fl = D(feil).map(x => { const [a, b] = x.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }); return { n: +n, sp: ny(sp), svar: D(svar), feil: fl, hvis, los: ny(los), hint, fig }; });
const still = (q, r) => ({ ...(q.svar.length > 1 ? { type: "flervalg", riktige: q.svar, feil: r.trekk(q.feil, 4) } : { type: "valg", svar: q.svar[0], feil: r.trekk(q.feil, 3), ...(Object.keys(q.hvis).length ? { hvis: q.hvis } : {}) }), sp: q.sp + (q.svar.length > 1 && !/[Vv]elg/.test(q.sp) ? " Velg alle som passer." : ""), fig: figur(q.fig), losning: q.los, hint: q.hint });
const spm = (l, n, r) => still(r.av(nar(l, n)), r);
// Påstander: velg dem som stemmer, eller sorter dem
const sant = (l, n, r) => {
  const t = r.trekk(nar(l, n, 1), n < 3 ? 4 : 5), k = r.hel(2, t.length - 1), ja = t.slice(0, k), nei = t.slice(k), los = nei.map(x => `«${x.nei}» stemmer ikke. ${x.ja}`).join("\n");
  return r.sjanse(.6) ? { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: ja.map(x => x.ja), feil: nei.map(x => x.nei), losning: los } : { type: "sorter", sp: "Stemmer påstanden, eller stemmer den ikke?", kurver: ["Stemmer", "Stemmer ikke"], ting: r.bland([...ja.map(x => [x.ja, 0]), ...nei.map(x => [x.nei, 1])]), losning: los };
};
// Begreper: par, ordet til forklaringen, eller forklaringen til ordet
const begrep = (l, n, r) => {
  const f = nar(l, n, 1), x = r.av(f), andre = r.trekk(f.filter(y => y !== x), 3), los = `**${stor1(x.ord)}:** ${pkt(x.fork)}`, v = r.hel(1, 10);
  if (v <= 3) { const p = r.trekk(f, Math.min(f.length, n < 3 ? 4 : 5)); return { type: "par", sp: "Hvilken forklaring hører til hvert ord?", par: p.map(y => [stor1(y.ord), y.fork]), losning: p.map(y => `**${stor1(y.ord)}:** ${pkt(y.fork)}`).join("\n") }; }
  if (v <= 7) return { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:«${x.fork}»}`, svar: x.ord, feil: andre.map(y => y.ord), losning: los, hint: "Prøv hvert ord sammen med forklaringen. Hvilket passer helt?" };
  return { type: "valg", sp: `Hva betyr **${x.ord}**?`, svar: x.fork, feil: andre.map(y => y.fork), losning: los, hint: "Tenk på hvor du har hørt ordet før. Ligner det på et annet ord du kan?" };
};
const rekke = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "rekke", sp: x.sp, svar: x.svar, losning: x.los || `Slik blir det: ${x.svar.map((t, i) => `${i + 1}. ${pkt(t)}`).join(" ")}`, hint: x.hint }; };
const fyll = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x.tekst, losning: `${x.tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x.los ? "\n" + x.los : ""}`, hint: x.hint }; };
const merk = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "merk", sp: x.sp, biter: x.biter, svar: x.svar, losning: x.los, hint: x.hint }; };
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Kilder: { f: () => figur, q: spørsmål som over }. Alle spørsmålene hører til kilden.
const kildeQ = (l, n, r) => { const alle = l.flatMap(k => nar(k.ql || (k.ql = lesQ(k.q)), n).map(q => [k, q])), [k, q] = r.av(alle); return { ...still(q, r), fig: k.f() }; };
const harKilde = (l, n) => l.some(k => nar(k.ql || (k.ql = lesQ(k.q)), n).length);
const HINTENE = { sorter: "Ta én ting om gangen. Hvilken kurv passer best?" };
/* En ferdighet av listene over. X: egne oppgaver, [vekt, fra grad, til grad, (r, n) => oppgave]. V: vekt på hver liste */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", M = "", S = [], C = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h })), m = R(M || "").filter(x => x.length > 3).map(([n, sp, biter, svar, los, h]) => ({ n: +n, sp: ny(sp), biter: D(biter), svar: svar.split(",").map(Number), los: ny(los), hint: h }));
  const W = { Q: 5, P: 1.4, B: 1.6, K: 1, Y: 1, M: 1, S: 1.8, C: 2.5, ...V };
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.M, nar(m, n).length && ((r, n) => merk(m, n, r))], [W.S, S.some(s => n >= s.n[0] && n <= s.n[1]) && ((r, n) => sorter(S, n, r))], [W.C, harKilde(C, n) && ((r, n) => kildeQ(C, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "samfunn", trinn: 6, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};

/* ============================== DANMARK–NORGE ============================== */
const riket = (f = { NO: "rod", DK: "rod", IS: "rod", GL: "rod" }, o = {}) => F.kart("verden", { utsnitt: [46, -58, 84, 36], farg: f, d: 0, ...o });
Object.assign(FIG, {
  kalmar: () => F.kart("norden", { farg: { NO: "bla", SE: "bla", DK: "bla", IS: "bla", FI: "bla" }, d: 0 }),
  riket: () => riket(), folkUnion: () => F.utvikling([[1665, 440], [1769, 724], [1801, 884]], { enhet: "tusen mennesker i Norge (omtrent)", d: 0 }),
  korn: () => F.utvikling([[1806, 4], [1807, 5], [1808, 11], [1809, 14], [1810, 8], [1811, 9], [1812, 15], [1813, 18]], { enhet: "daler for en tønne korn i en tenkt by", d: 0 }),
  eksport: () => F.soyler([["Trelast", 45], ["Fisk", 30], ["Metall", 18], ["Annet", 7]], { enhet: "av 100 daler", d: 0 })
});
const unionsteder = [["Kongsberg", "der det ble funnet sølv i 1623", "Kongsberg ligger sørvest for Oslo. Sølvverket ga kongen metall til mynter."], ["Røros", "der gruvene ga kobber fra 1640-årene", "Røros ligger høyt oppe nær grensen til Sverige."], ["Bergen", "som var Norges største by i unionstiden og sendte fisk ut i Europa", "Bergen ligger på vestkysten."], ["Kristiansand", "som Christian 4. grunnla helt i sør i 1641", "Kristiansand ligger helt sør i landet og har navn etter kongen."], ["Oslo", "som brant i 1624 og ble bygd opp igjen med navnet Christiania", "Oslo ligger innerst i Oslofjorden. Byen fikk tilbake det gamle navnet i 1925."], ["Halden", "ved grensen til Sverige, med festningen der Karl 12. døde i 1718", "Halden ligger helt sørøst. Festningen heter Fredriksten."], ["Trondheim", "der sjøhelten Tordenskiold ble født", "Trondheim ligger ved Trondheimsfjorden, midt i landet."]];
const unionoppg = {
  sted: (r, n) => { const x = r.av(unionsteder), l = [x], P = q => { const s = STED(q); return kartPunkt("norge", s[1], s[2]); }; for (const y of r.bland(unionsteder)) if (l.length < 5 && !l.includes(y) && l.every(z => { const a = P(z[0]), b = P(y[0]); return Math.hypot(a[0] - b[0], a[1] - b[1]) > 42; })) l.push(y); return { type: "kart", sp: `Trykk på byen ${x[1]}.`, kart: "norge", utsnitt: [57.7, 4, 65, 14.5], punkt: r.bland(l).map(y => STED(y[0]).slice(0, 3)), svar: x[0], hint: "Tenk på hvor byen ligger i dag: ved kysten, i fjellet eller ved grensen?", losning: `**${x[0]}.** ${x[2]}` }; },
  land: (r, n) => { const x = r.av([["Norge var i union med dette landet fra 1380 til 1814.", "DK", "Kongen bodde i København i **Danmark**."], ["Dette landet fikk Norge i 1814, og unionen varte til 1905.", "SE", "**Sverige** hadde vært på vinnersiden i krigen."], ["Denne øya langt vest i havet hørte også til den dansk-norske kongen.", "IS", "**Island** var norsk fra 1262 og fulgte med inn i unionen. Etter 1814 hørte øya til Danmark."], ["Kornet til Østlandet måtte i mange år kjøpes fra dette landet.", "DK", "Fra 1735 var det bare lov å kjøpe korn fra **Danmark** på Sør- og Østlandet."], ["Christian 4. førte flere kriger mot dette nabolandet.", "SE", "**Sverige** og Danmark–Norge kriget om makten i Norden i over hundre år."]]); return { type: "kart", sp: "Trykk på landet. " + x[0], kart: "norden", svar: x[1], hint: x[1] === "IS" ? "Let langt ute i Atlanterhavet." : "Det er et av nabolandene våre.", losning: x[2] }; }
};
lag({
  id: "sf6-union", kap: "Norge blir et demokrati", navn: "Norge i union med Danmark", ikon: "👑", om: "Over 400 år med felles konge: byer, gruver, språk og nød.",
  forklar: () => [
    { t: "En **union** er når land hører sammen, for eksempel ved at de har samme konge. I 1380 fikk Norge og Danmark felles konge. Fra 1397 var også Sverige med, i **Kalmarunionen**. Sverige gikk ut i 1523, men Norge og Danmark holdt sammen helt til 1814.", f: F.tidslinje([[1380, "Union med Danmark"], [1537, "Reformasjonen", "lilla"], [1660, "Enevelde", "rod"], [1814, "Unionen slutt"]], { fra: 1330, til: 1860, perioder: [[1397, 1523, "Kalmarunionen", "gronn"]] }) },
    { t: "Riket var stort. Island, Færøyene og Grønland var med, og fra 1600-tallet hadde kongen også kolonier i Karibia. Kongen bodde i **København**, og der ble de viktigste beslutningene tatt.", f: riket(undefined, { d: .2, navn: ["NO", "DK", "IS", "GL"] }) },
    { t: "I 1536 og 1537 ble Norge svakere: Kongen sa at Norge skulle være en del av Danmark, og han innførte **reformasjonen**. Kirken ble luthersk, og kongen tok over jorda til kirken. Prestene brukte dansk, og derfor ble **dansk** skriftspråket i Norge.", f: kort([["⛪", "luthersk kirke"], ["👑", "kongen får jorda"], ["📖", "dansk skrift"]]) },
    { t: "Fra 1660 hadde Danmark–Norge **enevelde**: Kongen bestemte alt alene, og makten gikk i arv. Embetsmenn styrte for ham i Norge. Det var ingen valg og ikke noe storting.", f: F.flyt(["Kongen i København", "Embetsmenn i Norge", "Bønder, fiskere og byfolk"], { farger: ["lilla", "bla", "oransje"] }) },
    { t: "Unionstiden var ikke bare dårlig. Norge solgte trelast, fisk og kobber. Byer som Kongsberg, Røros og Kristiansand vokste fram, og fra 1739 skulle alle barn gå på skole. Men mange betalte høye skatter, og unge menn måtte i krig for kongen.", f: kort([["🪵", "trelast"], ["🐟", "fisk"], ["⛏️", "sølv og kobber"], ["🏫", "skole 1739"]]) },
    { t: "I 1807 ble Danmark–Norge med i krigen på **Napoleons** side, mot Storbritannia. Britiske skip stengte havet, og kornet kom ikke fram. Folk i Norge sultet. Da krigen var tapt, måtte kongen gi Norge til Sverige. Det sto i **Kieltraktaten** i januar 1814. Vanlig feil: å tro at Norge spurte om det selv.", f: F.flyt(["Danmark–Norge er på Napoleons side", "Britene stenger havet", "Nød og sult i Norge", "Napoleon taper krigen", "Norge blir gitt til Sverige"], { farger: ["bla", "oransje", "rod", "graa", "gul"] }) }
  ],
  X: [[1.4, 1, 4, unionoppg.sted], [1.2, 1, 3, unionoppg.land]],
  rask: `Union med Danmark slutt # 1814 # 1905|1349|1945
Hvor bodde kongen? # København # Oslo|Stockholm|Bergen
Kongen bestemmer alene # Enevelde # Demokrati|Republikk
Sølvbyen # Kongsberg # Halden|Bergen|Tromsø
Kobberbyen # Røros # Stavanger|Bodø|Arendal
Skriftspråket i unionen # Dansk # Svensk|Engelsk|Samisk
Oslo het før # Christiania # Birka|Roskilde|Nidaros
Skole for alle # 1739 # 1537|1660|1905`,
  C: [
    { f: () => F.kilde("Vi har ikke fått kornskip siden våren. Mor blander bark i melet, og vi yngste får mest. Far vil ro over havet til Danmark for å hente korn, men mor er redd for de britiske skipene.", { slag: "dagbok", hvem: "Tenkt dagbok fra et barn på Sørlandet", naar: "1809" }), q: `2 # Hva hadde moren i brødet? # Bark # Poteter|Rosiner|Sagflis fra gulvet # Barkebrød metter litt, men har lite næring. Det ble brukt i nødsår. # Hva blander hun i melet?
3 # Hvorfor kom det ikke korn til bygda? # Britiske skip stengte havet # Danmark hadde sluttet å dyrke korn|Folk der likte fisk bedre enn brød|Kongen hadde glemt hvor Norge lå # Det kalles en blokade. Britene ville hindre at Danmark–Norge hjalp Napoleon. # Hva er moren redd for?
4 # Hva forteller kilden om hvem familien passer best på? # De yngste får mest mat # Faren får mest fordi han arbeider|Alle får nøyaktig like mye|Moren spiser før de andre # Slike små setninger sier noe om hvordan folk tenkte og hadde det. # Se på setning nummer to.
5 # Hvordan kan en historiker sjekke om det virkelig var kornmangel på Sørlandet i 1809? # Se i lister over skip og kornpriser fra den tida # Spørre noen som bor der i dag, om de er sultne|Lese dagboka en gang til|Se på et kart over dagens kornåkrer # Tollbøker, kirkebøker og prislister ble skrevet mens det skjedde. # Hvilke lister ble laget akkurat da?` },
    { f: () => F.kilde("Alle foreldre og husbonder skal sørge for at barna går på skole, fra de er sju år, til de kan lese og kjenner sin kristendom.", { slag: "lov", tittel: "Om skolene på landet i Norge", hvem: "Fritt gjenfortalt etter loven fra 1739" }), q: `2 # Hva skulle barna først og fremst lære? # Å lese og kjenne kristendommen # Å regne med brøk og prosent|Å snakke engelsk og fransk|Å seile og bruke kart # Kirken og kongen ville at alle skulle kunne lese bibeltekster før konfirmasjonen. # Se på slutten av setningen.
3 # Hvorfor ville kongen at alle skulle lære å lese? # Alle skulle kunne lære om den kristne troen # Alle skulle kunne lese avisen på nettet|Barna skulle bli embetsmenn i København|Kongen ville ha flere forfattere # I 1736 ble konfirmasjon påbudt, og da måtte man kunne lese. # Hva nevner loven sammen med lesing?
4 # Loven fikk en følge kongen kanskje ikke tenkte på. Hvilken? # Folk kunne lese aviser og nye ideer om frihet # Folk glemte hvordan man dyrker korn|Ingen snakket norsk dialekt lenger|Skolen ble forbudt i byene # Når mange kan lese, kan tanker spre seg fort. Det fikk betydning i 1814. # Hva mer enn Bibelen kan man lese når man først har lært det?` }
  ],
  Q: `1 # Hva er en **union**? # Land som har noe felles, for eksempel samme konge # Et land som er helt alene på en øy i havet|En krig mellom to land|En avtale mellom to venner # Norge har vært i union både med Danmark og med Sverige. # Uni betyr en eller felles.
1 # Hvilket land var Norge i union med fram til 1814? # Danmark # Sverige~Unionen med Sverige begynte i 1814.|Finland|Tyskland # Unionen startet i 1380 og varte i over 400 år. # Kongen bodde i København.
1 # Hvor bodde kongen i Danmark–Norge? # I København # I Bergen|I Trondheim|I Stockholm~Der bodde den svenske kongen. # Flere av kongene besøkte Norge sjelden eller aldri. # Det er hovedstaden i Danmark.
1 # Hvilke land er farget på kartet, i tillegg til Danmark? # Norge, Island og Grønland # Sverige, Finland og Russland|Tyskland, Polen og Frankrike|Storbritannia og Irland # Alle hørte til den dansk-norske kongen. # Se på de store øyene i vest. # riket
1 # Hva betyr **enevelde**? # At kongen bestemmer alt alene # At alle innbyggerne bestemmer sammen|At det finnes to konger på samme tid|At landet er uten noen leder # Danmark–Norge hadde enevelde fra 1660. # «Ene» betyr alene, og «velde» betyr makt.
1 # Hvilket metall fant man på **Kongsberg**? # Sølv # Aluminium|Bly|Plast # Sølvet ble brukt til mynter. Kongsberg ble en av de største byene i Norge. # Det brukes også i smykker.
1 # Hvilket språk ble brukt i bøker og brev i Norge i unionstiden? # Dansk # Svensk|Engelsk|Tysk # Folk snakket dialektene sine, men skrev dansk. Derfor ligner bokmål på dansk. # Bøkene kom fra København.
2 # Hvilke tre land var med i **Kalmarunionen** fra 1397? # Norge, Sverige og Danmark # Norge, Finland og Russland|Norge, Island og Irland|Sverige, Polen og Tyskland # Dronning Margrete styrte de tre landene. Island og Finland fulgte med. # Se på kartet. # kalmar
2 # Hva var **reformasjonen**? # Kirken i landet ble luthersk # Kongen flyttet til Norge|Alle fikk stemmerett|Det ble forbudt å bygge kirker # Den ble innført i Danmark–Norge i 1536–1537. Klostrene ble stengt, og kongen tok over jorda til kirken. # Martin Luther startet den i Tyskland.
2 # Hvilken konge grunnla **Kristiansand** og ga Oslo navnet Christiania? # Christian 4. # Haakon 7.~Han ble konge i 1905.|Olav den hellige~Han levde på 1000-tallet.|Karl Johan~Han var konge etter 1814. # Han var konge i nesten 60 år og reiste ofte til Norge. # Se på bynavnene!
2 # Hvem var **Ludvig Holberg**? # En forfatter fra Bergen som skrev morsomme skuespill # En kaptein fra Trondheim som vant et sjøslag|En konge som styrte fra slottet i København|En gruvearbeider som fant sølv på Kongsberg # Holberg ble født i Bergen i 1684 og skrev komedier som fortsatt blir spilt. # Han var professor i København og likte å få folk til å le.
2 # Hvem var **Tordenskiold**? # En sjøhelt fra Trondheim # En dansk konge|En lege i Christiania|En prest på Røros # Peter Wessel fikk navnet Tordenskiold da han ble adelig. I 1716 vant han over en svensk flåte i Dynekilen. # Navnet minner om torden på havet.
2 # Hvilken vare solgte Norge **mest** av, ifølge diagrammet? # Trelast # Fisk|Metall|Korn # Trelast er planker og tømmer. Diagrammet er tenkt, men trelast og fisk var de viktigste varene. # Finn den høyeste søylen. # eksport
2 # Hvor mange år varte unionen fra 1380 til 1814? # 434 # 334|414|534 # Fra 1380 til 1800 er det 420 år, og så 14 til. # Regn 1814 − 1380.
2 # Hva het avtalen som ga Norge til Sverige i januar 1814? # Kieltraktaten # Kalmarunionen~Den kom i 1397.|Grunnloven~Den ble laget på Eidsvoll i mai.|Barnekonvensjonen~Den er fra 1989. # Kiel er en by i Nord-Tyskland. # Avtalen har navn etter en by som begynner på K.
3 # Hvorfor ble Danmark sterkere enn Norge i unionen? # Kongen og de viktigste lederne satt i Danmark # Norge hadde mye flere mennesker enn Danmark|Danmark hadde høyere fjell og flere fjorder|Norge ønsket ikke å ha noen konge # Etter svartedauden hadde Norge få folk og lite adel. Da ble det vanskelig å stå imot. # Hvor ble bestemmelsene tatt?
3 # Hvorfor ligner **bokmål** på dansk? # Dansk var skriftspråket i Norge i flere hundre år # Danskene har lånt språket sitt fra nordmenn|Bokmål ble laget i København i 2005|Alle nordmenn var født i Danmark # Etter 1814 ble det skrevne språket gradvis mer norsk. Ivar Aasen laget et eget norsk skriftspråk av dialektene, og det ble til nynorsk. # Hvilket språk var bøkene skrevet på?
3 # Hvorfor ville kongen ha festninger ved grensen til **Sverige**? # Landene var ofte i krig med hverandre # Det kom mange turister over grensen|Svenskene ville selge billig korn der|Festningene skulle varme opp byene # Fredriksten i Halden ble angrepet flere ganger. I 1718 døde den svenske kongen Karl 12. der. # Hva brukes en festning til?
3 # Hva gjorde **kornmonopolet**, loven fra 1735? # Østlandet kunne bare kjøpe korn fra Danmark # Alle fikk gratis korn om vinteren|Norske bønder måtte sende korn til København|Det ble forbudt å spise brød på søndager # Danske bønder tjente på loven, mens mange nordmenn betalte mer for maten. Den ble opphevet i 1788. # Monopol betyr at bare én får selge.
3 # Hvorfor ble mange i Norge misfornøyde rundt 1800? # De ville ha eget universitet og styre mer selv # De ville at kongen skulle få enda mer makt|De ville slutte å selge fisk og trelast|De ville bli en del av Russland # Alle som ville studere, måtte til København helt til Norge fikk sitt eget universitet i 1811. # Hva manglet i Norge?
3 # Hvorfor ble Danmark–Norge med på **Napoleons** side i 1807? # Britene angrep København og tok flåten # Napoleon var født i Norge|Kongen hadde tapt et kortspill|Norge ville bli en del av Frankrike # Danmark–Norge hadde prøvd å holde seg utenfor krigen, men etter angrepet valgte riket side. # Hvem ble de sinte på?
3 # Hvordan påvirket gruvene stedet **Røros**? # Folk flyttet dit, og det ble en by # Alle flyttet derfra med en gang|Det ble en havneby med store skip|Det ble kongens nye hovedstad # Folk fra Norge, Danmark, Sverige og Tyskland arbeidet der. Skogen rundt ble hogd til gruvene. # Hva skjer der det blir mange nye arbeidsplasser?
4 # Når var kornet **dyrest** i den tenkte byen, og hvorfor? # I 1813, fordi det kom lite korn gjennom blokaden # I 1806, fordi krigen ikke hadde begynt ennå|I 1810, fordi det var fred i hele Europa|I 1808, fordi alle hadde nok mat # Når det er lite av en vare mange trenger, stiger prisen. I 1812 slo også avlingen feil. # Finn toppen av kurven. # korn
4 # Prisen på korn falt i 1810. Hva er en sannsynlig forklaring? # Det kom flere skip med korn fram # Det kom enda færre skip med korn|Folk hadde sluttet å spise|Alle bøndene hadde flyttet # Britene åpnet en stund for handel med Norge. Da kom det mer korn. # Hva skjer med prisen når det blir mer av en vare? # korn
4 # Omtrent hvor mye vokste folketallet i Norge fra 1665 til 1801? # Det ble dobbelt så stort # Det ble ti ganger så stort|Det ble halvert|Det var helt likt # Fra rundt 440 000 til rundt 884 000. Det ble født flere enn det døde, og det var færre store pestbølger. # 440 + 440 = ? # folkUnion
4 # Hvilken følge fikk reformasjonen for **kongens** makt? # Den ble større, for han tok over jord fra kirken # Den ble mindre, for paven fikk bestemme mer|Den ble den samme, for kirken var uten jord|Den forsvant, for prestene tok over landet # Kirken hadde eid nesten halvparten av all jorda i Norge. # Hvem tapte noe, og hvem fikk det?
4 # Hva var både en **fordel** og en **ulempe** med gruvene? # De ga arbeid, men arbeidet var farlig og skogen ble hogd # De ga frisk luft, men arbeiderne kjedet seg hver dag|De ga gratis hus til alle, men husene var for store|De ga mye fisk, men fisken smakte metall # Mange historiske endringer har to sider. Derfor ser vi etter begge. # Finn svaret der begge delene er rimelige.
4 # Kong Frederik 6. ga fra seg Norge i 1814. Hvorfor reagerte mange nordmenn? # Ingen hadde spurt folket i Norge # De ville heller høre til Storbritannia|De ble lovet penger som aldri kom|De visste ikke at de var i union # Nye ideer sa at makten skulle komme fra folket. Da kunne ikke en konge bare gi bort et land. # Hvem bestemte, og hvem ble ikke hørt?
5 # Hva er den mest rettferdige beskrivelsen av unionstiden? # Norge hadde lite makt, men fikk også nye byer, skoler og handel # Alt var forferdelig fra første til siste dag, og ingenting ble bygd|Alt var bra, og ingen i Norge ønsket seg noen forandring|Unionen betydde ingenting for livet til folk i Norge # Historikere veier flere sider mot hverandre. Noen ting ble bedre, andre dårligere. # Se etter svaret som har to sider.
5 # Tenk deg at Danmark–Norge hadde vært på **britenes** side i 1807. Hva hadde trolig vært annerledes i Norge? # Færre hadde sultet, for skipene hadde kommet fram # Norge hadde blitt et varmere land|Napoleon hadde blitt konge på Kongsberg|Folk hadde sluttet å snakke dialekt # Da hadde ikke britene stengt havet. Kanskje hadde heller ikke Norge blitt gitt til Sverige. # Hva gjorde blokaden?
5 # Et lite land er i union med et større. Hovedstaden ligger i det store landet. Hva er den største **risikoen** for det lille landet? # At det store landet bestemmer det meste # At været blir dårligere i det lille landet|At ingen lærer mer enn ett språk|At det blir for mange skoler # Slik var det for Norge under Danmark. Derfor ønsker mange land å bestemme selv eller ha klare regler for samarbeid. # Hvem sitter der avgjørelsene blir tatt?
5 # Hvilket spor etter unionstiden kan du finne i Norge **i dag**? # Gater og byer med navn etter danske konger|At bokmål ligner på dansk # At kongen fortsatt bor i København|At vi må kjøpe alt korn fra Danmark # Christian 4. er også kjent for rutenettet av gater i Oslo og Kristiansand. # To av svarene stemmer med Norge nå.`,
  P: `1 # Kongen i Danmark–Norge bodde i København # Kongen i Danmark–Norge bodde på Kongsberg
1 # Norge var i union med Danmark før unionen med Sverige # Norge var i union med Sverige før unionen med Danmark
2 # Island og Grønland hørte til samme rike som Norge # Island og Grønland hørte til Sverige i unionstiden
2 # I eneveldet bestemte kongen alene # I eneveldet valgte folket kongen
3 # Dansk var skriftspråket, men folk snakket norske dialekter # Alle i Norge snakket dansk hjemme
3 # Blokaden fra 1807 førte til sult i Norge # Blokaden fra 1807 gjorde kornet billig
3 # Norge fikk sitt første universitet i 1811 # Norge har hatt universitet siden vikingtida
4 # Kieltraktaten ble laget uten at nordmenn ble spurt # Nordmenn stemte ja til Kieltraktaten
4 # Kongen fikk mer makt av reformasjonen # Kirken fikk mer jord av reformasjonen
5 # Unionstiden hadde både gode og dårlige sider for Norge # Unionstiden hadde bare dårlige sider for Norge`,
  B: `1 # union # land som hører sammen, for eksempel med felles konge
1 # enevelde # kongen har all makt alene
1 # trelast # planker og tømmer
2 # reformasjonen # da kirken gikk fra å være katolsk til luthersk
2 # embetsmann # en som arbeider for kongen, for eksempel prest eller dommer
2 # festning # sterkt byggverk med murer og kanoner
3 # monopol # når bare én har lov til å selge noe
3 # blokade # å stenge et land så varer ikke slipper inn
3 # nødsår # år da maten ikke strekker til
4 # traktat # skriftlig avtale mellom land
4 # provins # område som styres av et annet sted
5 # stormakt # land med stor makt over andre`,
  K: `2 # Sett hendelsene i rekkefølge. Den eldste øverst. # Svartedauden kommer til Norge|Kalmarunionen blir dannet|Reformasjonen blir innført|Danmark–Norge får enevelde # 1349, 1397, 1537 og 1660. # Svartedauden kom på 1300-tallet.
3 # Hva fører til hva? Sett det første øverst. # Britene tar den dansk-norske flåten|Danmark–Norge går med på Napoleons side|Britene stenger havet|Norge får for lite korn # Blokaden rammet Norge hardt, fordi landet dyrket for lite korn selv. # Hva skjedde i København i 1807?
4 # Hva fører til hva? Sett det første øverst. # Napoleon taper krigen|Den danske kongen må gi fra seg Norge|Nordmenn protesterer|Menn fra store deler av landet samles på Eidsvoll # Tapet i krigen åpnet for noe nytt i Norge. # Hva kom før Kieltraktaten?
5 # Sett hendelsene i rekkefølge. Den eldste øverst. # Sverige går ut av Kalmarunionen|Det blir funnet sølv på Kongsberg|Alle barn skal gå på skole|Norge får sitt første universitet|Unionen med Danmark tar slutt # 1523, 1623, 1739, 1811 og 1814. # Finn århundret til hver hendelse først.`,
  Y: `1 # Norge var i union med [Danmark|Finland|Island] til [1814|1905|1349].
2 # I 1660 ble det [enevelde|demokrati|kalifat], og da bestemte [kongen|folket|Stortinget] alt.
3 # Folk skrev [dansk|svensk|latin], men snakket [dialekt|dansk|engelsk].
4 # Da havet ble [stengt|åpnet], ble det mindre korn, og prisen [steg|sank].
5 # Kirken [mistet|fikk] jord i reformasjonen, og kongen ble [mektigere|svakere].`,
  S: [
    { n: [1, 3], sp: "Passer det til Norge i unionen med Danmark eller til Norge i dag?", k: ["Unionstiden", "I dag"], t: `0 # Kongen bor i København
0 # Kongen bestemmer alene
0 # Bøkene er på dansk
0 # Byen heter Christiania
0 # Norge har ingen egen grunnlov
1 # Alle over 18 år kan stemme
1 # Stortinget lager lovene
1 # Kongen bor i Oslo
1 # Vi har mange universiteter
1 # Vi kan skrive bokmål og nynorsk`, hint: "Hvem bestemte da, og hvem bestemmer nå?" },
    { n: [3, 5], sp: "Var dette en fordel eller en ulempe for vanlige folk i Norge?", k: ["Fordel", "Ulempe"], t: `0 # Barn lærte å lese
0 # Nye byer med arbeid
0 # Handel med trelast og fisk
0 # Eget universitet i 1811
1 # Høye skatter til kongens kriger
1 # Dyrt korn på grunn av monopolet
1 # Unge menn ble sendt i krig
1 # Lang vei til dem som bestemte
1 # Blokaden etter 1807`, hint: "Ble livet lettere eller tyngre av det?" },
    { n: [2, 4], sp: "Hvilken union passer det til?", k: ["Danmark–Norge", "Kalmarunionen"], t: `0 # Varte til 1814
0 # Hadde enevelde fra 1660
0 # Tapte sammen med Napoleon
0 # Christian 4. var konge
1 # Tre nordiske land hadde samme konge
1 # Ble dannet i 1397
1 # Dronning Margrete styrte
1 # Sverige var med
1 # Tok slutt i 1523`, hint: "Kalmarunionen var eldst og hadde flest land." }
  ]
});

/* ============================== 1814 ============================== */
const makter = (skjul = -1, d = 0) => F.svg(420, 178, [["📜", "Stortinget", "lager lovene", "bla"], ["👑", "Kongen og regjeringen", "styrer landet", "gronn"], ["⚖️", "Domstolene", "dømmer", "oransje"]].map(([e, t, u, f], i) => A.inn(`<rect x="${5 + i * 139}" y="6" width="132" height="164" rx="14" fill="${FARGE[f]}" opacity=".22" stroke="${FARGE[f]}" stroke-width="2.5"/><text x="${71 + i * 139}" y="58" font-size="40" text-anchor="middle">${e}</text>` + (i === skjul ? F.tx(71 + i * 139, 104, "?", { s: 30 }) : bryt(t, 13).map((q, j) => F.tx(71 + i * 139, 88 + j * 20, q, { s: 17 })).join("")) + F.tx(71 + i * 139, 152, u, { s: 16, v: 600 }), d + i * .5)).join(""));
// Ett år på en linje, delt i måneder: [måned med desimal (1 = 1. januar), tekst, farge]
const HEND1814 = [[1.45, "Kiel", "rod"], [4.3, "Eidsvoll", "bla"], [5.55, "17. mai", "gronn"], [8.45, "Moss", "rod"], [11.1, "Union", "lilla"]];
const aarslinje = (l, d = .2) => F.svg(420, 112, `<g transform="translate(0 8)"><path d="M8 72H412" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${rd(12 + i * 33)} 65v14" stroke="var(--ink)" stroke-width="2"/>`).join("") + "JFMAMJJASOND".split("").map((m, i) => F.tx(28.5 + i * 33, 98, m, { s: 15, v: 600 })).join("") + l.map(([m, t, f], i) => { const x = 12 + (m - 1) * 33; return A.vis(`<path d="M${rd(x)} 72V${i % 2 ? 26 : 46}" stroke="${FARGE[f]}" stroke-width="3"/><circle cx="${rd(x)}" cy="72" r="8" fill="${FARGE[f]}" stroke="var(--kort)" stroke-width="2.5"/>` + F.tx(x, i % 2 ? 18 : 38, t, { s: 16, f, a: x < 40 ? "start" : "middle" }), d + i * .6); }).join("") + "</g>", { alt: "Tidslinje over året 1814" });
Object.assign(FIG, {
  makter: () => makter(), makt0: () => makter(0), makt1: () => makter(1), makt2: () => makter(2),
  aar1814: () => aarslinje(HEND1814.map(x => [x[0], "?", x[2]]), 0),
  menn1814: () => F.soyler([["Embetsmenn", 57], ["Bønder", 37], ["Kjøpmenn", 13], ["Verkseiere", 5]], { enhet: "menn på Eidsvoll", d: 0 })
});
// Hvem kunne stemme i 1814? Menn over 25 som var embetsmenn, eide eller leide jord, eller eide hus i byen
const VELGERE = [["En mann på 40 år som eier gården sin", 1, "han er mann, over 25 og eier jord"], ["En sorenskriver på 52 år", 1, "han er mann, over 25 og embetsmann"], ["En kjøpmann på 38 år som eier hus i Bergen", 1, "han er mann, over 25 og eier hus i en by"], ["En mann på 33 år som har leid gård i ti år", 1, "han er mann, over 25 og leier jord"], ["En offiser på 45 år", 1, "han er mann, over 25 og embetsmann"], ["En prest på 60 år", 1, "han er mann, over 25 og embetsmann"], ["En skipsreder på 29 år som eier et hus i Arendal", 1, "han er mann, over 25 og eier hus i en by"], ["En kvinne på 41 år som eier en stor gård", 0, "kvinner fikk ikke stemme"], ["En tjenestejente på 26 år", 0, "kvinner fikk ikke stemme"], ["En prestekone på 50 år", 0, "kvinner fikk ikke stemme"], ["En husmann på 44 år uten egen jord", 0, "han eide eller leide ikke skattlagt jord"], ["En sjømann på 31 år uten hus", 0, "han eide verken jord eller hus"], ["En bondesønn på 20 år", 0, "han er for ung"], ["En dreng på 35 år som arbeider på en gård", 0, "han eide verken jord eller hus"], ["En kjøpmann på 24 år med hus i byen", 0, "han er for ung, for grensen var 25 år"]];
const oppg1814 = {
  stemme: (r, n) => { const m = n < 4 ? 4 : 6, ja = r.trekk(VELGERE.filter(x => x[1]), n < 4 ? 2 : r.hel(2, 3)), nei = r.trekk(VELGERE.filter(x => !x[1]), m - ja.length); return { type: "flervalg", sp: "I 1814 kunne menn over 25 år stemme hvis de var embetsmenn, eide eller leide jord på landet, eller eide hus i en by. Hvem av disse kunne stemme?", riktige: ja.map(x => x[0]), feil: nei.map(x => x[0]), hint: "Sjekk tre ting for hver: mann, over 25 år, og jord, hus eller embete.", losning: [...ja.map(x => `✓ ${x[0]}: ${x[2]}.`), ...nei.map(x => `✗ ${x[0]}: ${x[2]}.`)].join("\n") }; },
  makt: (r, n) => { const l = [["vedta en ny lov", 0], ["bestemme hvor mye som skal betales i skatt", 0], ["avgjøre om en tiltalt er skyldig", 2], ["sette i verk det som er vedtatt", 1], ["lede departementene", 1], ["gi straff til en som har brutt loven", 2], ["endre Grunnloven", 0], ["forberede et forslag til budsjett", 1], ["løse en uenighet mellom to naboer i en rettssak", 2]], x = r.av(l), N = ["Stortinget", "Regjeringen", "Domstolene"]; return { type: "valg", sp: `Hvem skal **${x[0]}** i Norge i dag?`, valg: N, svar: N[x[1]], hint: "Stortinget lager lover, regjeringen styrer, og domstolene dømmer.", losning: `**${N[x[1]]}.** ${["Stortinget er den lovgivende makten.", "Regjeringen er den utøvende makten.", "Domstolene er den dømmende makten."][x[1]]} Å dele makten i tre var en viktig idé i Grunnloven av 1814.` }; }
};
lag({
  id: "sf6-1814", kap: "Norge blir et demokrati", navn: "1814: Grunnloven og 17. mai", ikon: "📜", om: "Det dramatiske året da Norge fikk sin egen grunnlov.",
  forklar: () => [
    { t: "I januar 1814 ga den danske kongen Norge til Sverige. Prins **Christian Frederik**, som styrte i Norge for kongen, og mange nordmenn sa nei. De ville lage et eget, fritt land med egne lover.", f: aarslinje(HEND1814) },
    { t: "I kirkene over nesten hele landet valgte folk utsendinger. **112 menn** møttes på **Eidsvoll** 10. april. Der var det embetsmenn, bønder, kjøpmenn og eiere av jernverk. Ingen fra Nord-Norge rakk fram, for nyheten kom for sent dit.", f: F.soyler([["Embetsmenn", 57], ["Bønder", 37], ["Kjøpmenn", 13], ["Verkseiere", 5]], { enhet: "menn på Eidsvoll" }) },
    { t: "På fem uker skrev de **Grunnloven**. Den er datert **17. mai 1814**. Den viktigste ideen var ny: Makten skal komme fra **folket**, ikke bare fra kongen. Ideene kom blant annet fra USA og Frankrike.", f: F.flyt(["USA får grunnlov, 1787", "Revolusjon i Frankrike, 1789", "Norge får grunnlov, 1814"], { farger: ["bla", "rod", "gronn"] }) },
    { t: "Makten ble **delt i tre**, slik at ingen skulle bestemme alt alene. De tre skal passe på hverandre.", f: makter(-1, .2) },
    { t: "Men ikke alle fikk være med. Bare menn over 25 år med jord, hus eller embete kunne stemme. **Kvinner** og fattige måtte vente lenge. **Jøder** fikk ikke komme inn i landet. Det var urett, og paragrafen ble fjernet i 1851, etter at blant andre dikteren Henrik Wergeland hadde kjempet for det.", f: kort([["👨‍🌾", "bonde: ja"], ["👩", "kvinne: nei"], ["🧑‍🔧", "uten jord: nei"]]) },
    { t: "Sommeren 1814 ble det en kort krig mot Sverige. Etterpå måtte Norge gå med på en union, men fikk **beholde Grunnloven** med små endringer. En vanlig feil er å tro at Norge ble helt selvstendig i 1814. Det skjedde først i 1905.", f: F.flyt(["17. mai: Grunnloven er ferdig", "Juli: krig mot Sverige", "August: avtale i Moss", "4. november: union med Sverige, men egen grunnlov"], { farger: ["gronn", "rod", "gul", "bla"] }) }
  ],
  X: [[1.6, 2, 5, oppg1814.stemme], [1.3, 2, 4, oppg1814.makt]],
  rask: `Grunnlovsdagen # 17. mai # 1. mai|7. juni|24. desember
Året for Grunnloven # 1814 # 1905|1349|1945
Her ble den skrevet # Eidsvoll # Bergen|Moss|Røros
Antall eidsvollsmenn # 112 # 17|50|169
Lager lovene # Stortinget # Kongen|Politiet|Domstolene
Dømmer i rettssaker # Domstolene # Stortinget|Kongen|Kommunen
Union etter 1814 # Sverige # Danmark|Finland|Russland
Ble valgt til konge i 1814 # Christian Frederik # Haakon 7.|Olav 5.|Karl 12.`,
  C: [
    { f: () => F.kilde("I dag talte vi om hvem som skal ha makten. Noen vil at kongen skal kunne si nei til alle lover. Jeg og de fleste andre mener at folkets menn skal ha det siste ordet. Vi bruker mange lys, for møtene varer til sent på kveld.", { slag: "brev", hvem: "Tenkt brev fra en mann på Eidsvoll", naar: "mai 1814" }), q: `2 # Hva var mennene uenige om? # Hvor mye makt kongen skulle ha # Hvor mange lys de skulle bruke|Hvem som skulle lage middag|Hvor lang turen hjem var # Noen ville ha en sterk konge, andre ville gi folket mest makt. # Les den andre setningen.
3 # Hva mener mannen som skriver brevet? # Folket skal bestemme mer enn kongen # Kongen skal kunne stoppe alle lover|Sverige skal bestemme over Norge|Møtene skal slutte tidligere # Han skriver at «folkets menn skal ha det siste ordet». # Finn setningen som begynner med «Jeg».
4 # Hva slags opplysning er «de fleste andre mener …»? # Mannens inntrykk, som bør sjekkes # Et sikkert tall fra en avstemning|En løgn, for ingen var enige|En lov som ble vedtatt den dagen # Protokollene fra møtene viser hvordan de stemte. Dem kan man sammenligne med. # Har han telt?
5 # Hvilken gruppe kan ha et **annet** syn på 1814 enn brevskriveren? # Kvinner som ikke fikk stemme # Andre menn på Eidsvoll som var enige|De som skrev Grunnloven sammen med ham|Venner han spiste middag med # Alle grupper opplevde ikke 1814 likt. Derfor leter historikere etter flere stemmer. # Hvem var ikke i rommet?` },
    { f: () => F.kilde("§ 49 Folket utøver den lovgivende makt ved Stortinget.\n§ 96 Ingen kan dømmes uten etter lov eller straffes uten etter dom.\n§ 100 Ytringsfrihet bør finne sted.", { slag: "lov", tittel: "Fra Grunnloven", hvem: "Utdrag, forkortet" }), q: `2 # Hvilken paragraf sier at folk skal kunne si meningen sin? # § 100 # § 49|§ 96|Ingen av dem # Ytringsfrihet betyr at man kan si og skrive det man mener. I 1814 sto det trykkefrihet. # Let etter et ord for å si noe.
3 # Hva betyr § 49 med vanlige ord? # Folket lager lovene gjennom dem de velger til Stortinget # Folket må møte opp og lage alle lover selv, hver dag|Kongen lager lovene og gir dem til folket som en gave|Stortinget dømmer folk som har brutt lovene # Vi kaller det representativt demokrati. # Hvem er på Stortinget for deg?
4 # Hvilken situasjon bryter med § 96? # Politiet setter en mann i fengsel i ett år uten rettssak # En dommer gir bot til en som har kjørt for fort|En avis skriver at regjeringen gjør en dårlig jobb|Stortinget stemmer over en ny lov # Bare en domstol kan gi fengselsstraff, og det må stå i loven at handlingen er forbudt. # Hva må komme før en straff?
5 # En minister vil forby en avis som kritiserer regjeringen. Hvilken paragraf stopper det? # § 100, fordi pressen skal være fri # § 49, fordi Stortinget eier alle aviser|§ 96, fordi avisen er straffet av en dommer|Ingen, for ministere kan bestemme alt # En fri presse er viktig i et demokrati, fordi den kan vise fram feil hos dem som har makten. # Hvilken av paragrafene handler om å ytre seg?` }
  ],
  Q: `1 # Hva feirer vi **17. mai**? # At Norge fikk Grunnloven # At skolen er ferdig før sommeren|At andre verdenskrig sluttet|At unionen med Sverige tok slutt # Grunnloven er datert 17. mai 1814. # Hva laget mennene på Eidsvoll i 1814?
1 # Hvor ble Grunnloven skrevet? # På Eidsvoll # I Bergen|I København|I Stockholm # Møtet var i hovedbygningen til Eidsvoll Verk, som i dag er museum. # Stedet ligger nord for Oslo.
1 # Hva er en **grunnlov**? # Den viktigste loven i et land # En lov om grunnen man bygger hus på|Reglene for 17. mai-toget|En liste over alle kongene # Andre lover må ikke bryte med Grunnloven. # Alle andre lover bygger på den.
1 # Hvem skal lage lovene, der spørsmålstegnet er? # Stortinget # Politiet|Domstolene|Kommunen # Folket velger dem som sitter på Stortinget. # Det holder til på Løvebakken i Oslo. # makt0
1 # Hvem skal **dømme**, der spørsmålstegnet er? # Domstolene # Stortinget|Kongen|Avisene # Domstolene skal være uavhengige, så ingen politikere kan bestemme dommen. # Der arbeider dommerne. # makt2
1 # Hvilket land kom Norge i union med på slutten av 1814? # Sverige # Danmark~Den unionen tok slutt i 1814.|Finland|Storbritannia # Unionen med Sverige varte til 1905. # Det er nabolandet i øst.
1 # Hva heter prinsen som ble valgt til konge på Eidsvoll? # Christian Frederik # Karl Johan~Han var svensk kronprins i 1814.|Haakon~Haakon 7. ble konge i 1905.|Napoleon # Han var dansk prins og styrte i Norge da året begynte. # Han har to fornavn.
2 # Hvor mange menn var med og laget Grunnloven? # 112 # 17|49|1814 # De kalles **eidsvollsmenn**. # Tallet er litt over hundre.
2 # Hvilken gruppe var det **flest** av på Eidsvoll? # Embetsmenn # Bønder|Kjøpmenn|Verkseiere # Over halvparten var embetsmenn, som prester, dommere og offiserer. # Finn den høyeste søylen. # menn1814
2 # Hvor lenge varte møtet på Eidsvoll omtrent? # Fem til seks uker # En dag|Et halvt år|Tre år # Det startet 10. april og sluttet 20. mai. # Regn fra 10. april til 20. mai.
2 # Hva betyr **ytringsfrihet**? # Retten til å si det man mener # Retten til å slippe skolen|Retten til å bestemme over andre|Retten til å få det man vil ha # Friheten har grenser: Du kan ikke true folk eller spre hat. # «Å ytre seg» er å si noe.
2 # Hvilke to land ga ideer til den norske Grunnloven? # USA og Frankrike # Kina og Japan|Russland og Tyrkia|Danmark og Sverige # Begge hadde fått nye grunnlover på slutten av 1700-tallet. # I det ene var det revolusjon i 1789.
2 # Hvem rakk **ikke** fram til Eidsvoll? # De fra Nord-Norge # De fra Bergen|De fra Trondheim|De fra Christiania # Brevet om valget brukte flere uker nordover, og valgene der ble holdt først senere på sommeren og høsten. # Hvor var det lengst å reise?
2 # Tidslinja viser året 1814, måned for måned. Hva skjedde ved det **grønne** merket? # Grunnloven ble ferdig # Norge ble gitt til Sverige~Det var i januar.|Krigen mot Sverige sluttet~Det var i august.|Unionen med Sverige begynte~Det var i november. # Det grønne merket står midt i mai. Grunnloven er datert 17. mai. # Bokstavene er månedene fra januar til desember. # aar1814
3 # Tidslinja viser året 1814. Hva skjedde ved merket i **august**? # Krigen mot Sverige tok slutt # Mennene møttes på Eidsvoll~Det var i april.|Grunnloven ble skrevet ferdig~Det var i mai.|Danmark ga fra seg Norge~Det var i januar. # Avtalen i Moss ble undertegnet 14. august 1814. # Var krigen før eller etter 17. mai? # aar1814
2 # Hva ble Norge og Sverige enige om i **Moss** i august 1814? # Å slutte å krige # Å bytte konge med Danmark|Å bygge en jernbane|Å starte en ny krig om høsten # Norge måtte gå inn i en union, men fikk beholde Grunnloven. # Landene hadde kriget i noen uker.
3 # Hva var **nytt** med Grunnloven av 1814? # Makten skulle komme fra folket # Makten skulle gå i arv til den eldste sønnen|Danmark skulle bestemme mer enn før|Alle skulle ha samme yrke # Under eneveldet kom all makt fra kongen. Nå fikk folket velge Stortinget. # Sammenlign med eneveldet.
3 # Hvorfor ble makten **delt i tre**? # For at ingen skulle kunne bestemme alt alene # For at det skulle gå raskere å lage lover|For at kongen skulle slippe å arbeide|For at alle skulle få hver sin tredel av landet # De tre maktene passer på hverandre. Ideen kom blant annet fra franskmannen Montesquieu. # Hva var problemet med eneveldet? # makter
3 # Hvorfor ville ikke nordmennene godta Kieltraktaten? # En konge hadde gitt bort landet uten å spørre folket # De ville heller høre til Storbritannia enn til Sverige|De syntes traktaten var skrevet på et vanskelig språk|De hadde lovet Napoleon at de aldri skulle gi seg # Tanken om at folket selv skulle bestemme, hadde fått mange tilhengere. # Hvem ble ikke spurt?
3 # Hvorfor fikk Norge **beholde** Grunnloven, enda Sverige var sterkest? # Sverige ville ha en rask fred og gikk med på det # Sverige hadde tapt krigen og måtte gi seg|Sverige visste ikke at Norge hadde en grunnlov|Danmark truet Sverige med ny krig # Den svenske kronprinsen Karl Johan ville bli ferdig med krigen og få Norge med på unionen. # Hva ville kronprinsen helst unngå?
3 # Hva var **galt** med Grunnloven av 1814, sett med dagens øyne? # Kvinner og fattige fikk ikke stemme # Den ble skrevet for hånd med blekk|Den ga for mange mennesker stemmerett|Den ble skrevet på bare fem uker # Jøder ble også nektet adgang til landet. Dette har Norge rettet opp siden. # Hvem ble holdt utenfor?
3 # Hvem kjempet for at paragrafen som stengte **jøder** ute, skulle fjernes? # Henrik Wergeland # Christian Frederik|Ludvig Holberg|Karl 12. # Paragrafen ble fjernet i 1851, seks år etter at han døde. Hver 17. mai hedrer jøder i Norge ham ved graven i Oslo. # Han var dikter og var viktig for feiringen av 17. mai.
3 # Mange av eidsvollsmennene var **bønder**. Hvorfor var det spesielt? # I de fleste land hadde bønder ingen politisk makt # Bønder hadde alltid styrt i alle land|Bønder kunne ikke komme inn på Eidsvoll|Bøndene kom bare for å lage maten # Rundt en tredel av mennene var bønder. Mange av dem eide gårdene sine selv. # Hvem pleide å bestemme på den tida?
4 # Hvorfor kan man si at krigen i Europa var en **årsak** til den norske Grunnloven? # Danmark tapte og mistet Norge, og da fikk nordmenn en sjanse # Soldatene fra krigen skrev Grunnloven ferdig på slagmarken|Napoleon sendte et ferdig forslag til Eidsvoll med brevdue|Krigen gjorde at alle i Norge ble rike og fikk god tid # Uten krigen ville ikke Danmark måttet gi fra seg Norge i 1814. # Følg rekken: krig, tap, og så …
4 # Hvilken påstand er mest presis om 1814? # Norge fikk egen grunnlov, men kom i union med Sverige # Norge ble helt selvstendig og fikk en norsk konge for alltid|Norge ble en del av Sverige og mistet alle lovene sine|Norge fortsatte i unionen med Danmark som før # Norge styrte seg selv i mye, men hadde felles konge og utenrikspolitikk med Sverige. # Se etter svaret som har med begge delene.
4 # Hvilke ideer i Grunnloven er **fortsatt** viktige i dag? # Maktfordeling|Ytringsfrihet # At bare menn kan stemme|At jøder ikke får komme inn i landet # Grunnloven er endret mange ganger. Gode ideer er blitt stående, og urett er blitt fjernet. # Hva har vi beholdt?
4 # Et land har en president som også er øverste dommer og lager alle lovene. Hva mangler? # Maktfordeling # Et flagg|En hovedstad|En nasjonaldag # Når én person har alle tre maktene, kan ingen stoppe maktmisbruk. # Hvor mange roller har presidenten?
4 # Hvorfor er 1814 viktigere for Norge enn for eksempel 1815? # Da fikk vi loven som styret vårt fortsatt bygger på # Da var det varmere enn alle andre år|Da ble Norge et rikt land|Da fikk alle stemmerett # Den norske Grunnloven er en av de eldste i verden som fortsatt er i bruk. # Hva fikk vi som vi fortsatt har?
5 # En elev skriver: «I 1814 fikk Norge demokrati.» Hvordan kan setningen gjøres **mer** riktig? # «I 1814 ble det lagt et grunnlag for demokrati, men få fikk stemme.» # «I 1814 fikk alle i Norge stemme, og alle fikk det bra.»|«I 1814 ble Norge et enevelde styrt av en mektig konge.»|«I 1814 skjedde det ikke noe viktig i Norge.» # Demokratiet kom steg for steg. Bare en liten del av folket hadde stemmerett i 1814. # Hvem manglet i demokratiet i 1814?
5 # En klasse skal lage egen «grunnlov». Hvilken regel ligner mest på **maktfordeling**? # Noen lager reglene, og andre avgjør når noen er uenige om dem # Læreren bestemmer alt og kan endre reglene når som helst|Den som roper høyest, får bestemme resten av dagen|Alle regler gjelder bare for dem som er yngst # Den som lager regelen, bør ikke også være den eneste som dømmer. # Hva betyr det å dele makten?
5 # Hva ville trolig skjedd hvis nordmennene ikke hadde laget en grunnlov våren 1814? # Norge hadde fått mindre å si i unionen med Sverige # Norge hadde blitt en del av USA|Danmark hadde fått tilbake Norge samme år|Det hadde blitt fred i verden # Da avtalen ble laget i Moss, hadde Norge allerede en grunnlov å forsvare. # Hva kunne Norge kreve å beholde?
5 # I 1814 mente mange at kvinner ikke trengte stemmerett. Hvordan bør vi se på det i dag? # Forklare hvordan de tenkte da, og si at det var urettferdig # Si at det var riktig, siden det sto i loven|Late som om det ikke skjedde|Si at ingen visste at det fantes kvinner # Å forstå fortiden er ikke det samme som å være enig med den. # Kan man både forklare og kritisere?`,
  P: `1 # Grunnloven er fra 1814 # Grunnloven er fra 1905
1 # Stortinget lager lovene # Kongen lager lovene alene
2 # På Eidsvoll satt det bare menn # På Eidsvoll satt det like mange kvinner som menn
2 # Christian Frederik ble valgt til konge våren 1814 # Haakon 7. ble valgt til konge våren 1814
2 # Norge kom i union med Sverige i 1814 # Norge ble helt selvstendig i 1814
3 # Bare noen menn fikk stemme etter Grunnloven av 1814 # Alle voksne fikk stemme etter Grunnloven av 1814
3 # Jøder ble nektet adgang til Norge fram til 1851 # Grunnloven av 1814 ga alle religioner like rettigheter
3 # Makten ble delt mellom Storting, regjering og domstoler # All makt ble gitt til domstolene
4 # Grunnloven er endret mange ganger # Grunnloven er helt uendret siden 1814
5 # Ideene i Grunnloven kom også fra andre land # Alle ideene i Grunnloven ble funnet på på Eidsvoll`,
  B: `1 # grunnlov # den viktigste loven i et land
1 # Stortinget # forsamlingen som lager lovene i Norge
1 # eidsvollsmann # en av de 112 som laget Grunnloven
2 # ytringsfrihet # retten til å si og skrive det man mener
2 # embetsmann # prest, dommer eller offiser i kongens tjeneste
2 # paragraf # en nummerert del av en lov
3 # maktfordeling # makten er delt mellom storting, regjering og domstoler
3 # folkesuverenitet # makten kommer fra folket
4 # lovgivende makt # Stortinget, som vedtar lovene
4 # utøvende makt # regjeringen, som styrer landet
4 # dømmende makt # domstolene, som avgjør saker etter loven
5 # selvstendig # som bestemmer over seg selv`,
  K: `1 # Sett hendelsene fra 1814 i rekkefølge. Den første øverst. # Januar: Norge blir gitt til Sverige|April: mennene møtes på Eidsvoll|Mai: Grunnloven er ferdig|November: union med Sverige # Alt dette skjedde på ett år. # Se på månedene.
2 # Sett hendelsene i 1814 i rekkefølge. Den første øverst. # Kieltraktaten|Riksforsamlingen åpner på Eidsvoll|Christian Frederik blir valgt til konge|Krig mot Sverige|Avtalen i Moss # Januar, april, mai, juli og august. # Krigen kom etter at Grunnloven var ferdig.
3 # Hva fører til hva? Sett det første øverst. # Danmark taper krigen|Norge blir gitt til Sverige|Nordmenn vil styre selv|Det blir valgt menn til Eidsvoll|Grunnloven blir skrevet # Hver hendelse ga grunn til den neste. # Hva startet det hele?
4 # Hvordan ble Grunnloven mer rettferdig over tid? Den eldste endringen øverst. # Jøder får komme inn i landet|Alle menn over 25 år får stemme|Alle kvinner får stemme|Grunnloven får en egen del om menneskerettigheter # 1851, 1898, 1913 og 2014. # Delen om menneskerettigheter kom da Grunnloven fylte 200 år.`,
  Y: `1 # Grunnloven ble skrevet på [Eidsvoll|Røros|Moss] i [1814|1905|1945].
2 # Mennene valgte [Christian Frederik|Karl Johan|Haakon] til konge. Senere samme år kom Norge i union med [Sverige|Danmark|Finland].
3 # Stortinget [lager|dømmer etter] lovene, og domstolene [dømmer etter|lager] dem.
4 # Uten maktfordeling kan [én person|ingen] få all makt, og da er det [vanskelig|lett] å stoppe maktmisbruk.
5 # Grunnloven var [moderne|gammeldags] for sin tid, men mange ble fortsatt holdt [utenfor|innenfor].`,
  S: [
    { n: [1, 5], sp: "Hvem har oppgaven?", k: ["Stortinget", "Regjeringen", "Domstolene"], t: `0 # Vedta lover
0 # Endre Grunnloven
0 # Vedta statsbudsjettet
0 # Kontrollere regjeringen
1 # Styre landet fra dag til dag
1 # Lede departementene
1 # Sette lovene ut i livet
1 # Foreslå statsbudsjettet
2 # Dømme i en straffesak
2 # Avgjøre om en person er skyldig
2 # Avgjøre en arvestrid
2 # Bestemme straffen for et lovbrudd`, hint: "Lovgivende, utøvende eller dømmende?" },
    { n: [2, 5], sp: "Var dette med i Grunnloven i 1814, eller kom det senere?", k: ["Med i 1814", "Kom senere"], t: `0 # Makten er delt i tre
0 # Ingen kan dømmes uten lov
0 # Folket velger Stortinget
0 # Retten til å trykke meninger
1 # Kvinner kan stemme
1 # Alle over 18 år kan stemme
1 # Jøder får komme inn i landet
1 # Barn har egne rettigheter # Barns rettigheter kom inn i 2014.
1 # Samene får vern for språk og kultur # Det kom inn i 1988.`, hint: "Hvem ble holdt utenfor i 1814?" }
  ]
});

/* ============================== STEMMERETTEN ============================== */
Object.assign(FIG, {
  stemmelinje: () => F.tidslinje([[1814, "Noen menn", "bla"], [1884, "Flere menn", "bla"], [1898, "Alle menn", "gronn"], [1913, "Alle kvinner", "rod"]], { fra: 1800, til: 1930, d: 0 }),
  stemmelinje1: () => F.tidslinje([[1814, "Noen menn", "bla"], [1898, "?", "gronn"], [1913, "Alle kvinner", "rod"]], { fra: 1800, til: 1930, d: 0 }),
  stemmelinje2: () => F.tidslinje([[1814, "Noen menn", "bla"], [1898, "Alle menn", "gronn"], [1913, "?", "rod"]], { fra: 1800, til: 1930, d: 0 }),
  alder: () => F.tabell([["År", "Aldersgrense"], ["1814", "25 år"], ["1920", "23 år"], ["1946", "21 år"], ["1967", "20 år"], ["1978", "18 år"]]),
  norden05: () => F.kart("norden", { farg: { NO: "bla", SE: "gul" }, navn: ["NO", "SE"], d: 0 }),
  folkeav: () => F.soyler([["Ja", 368208, "gronn"], ["Nei", 184, "rod"]].map(x => [x[0], x[1] / 1000, x[2]]), { enhet: "tusen stemmer", d: 0 })
});
// Reglene for stortingsvalg i grove trekk. Oppgavene viser alltid regelen eller tabellen
const REGEL = F => F.tabell([["Fra", "Kunne stemme ved stortingsvalg"], ["1814", "menn over 25 med jord, hus i by eller embete"], ["1884", "også menn med nok inntekt"], ["1898", "alle menn over 25*"], ["1907", "også kvinner med nok inntekt"], ["1913", "alle kvinner og menn over 25*"]]);
const FOLK = [["En fabrikkarbeider, mann, 30 år, med liten lønn", 1898], ["En tjenestejente på 28 år med liten lønn", 1913], ["En mann på 45 år som eier gård", 1814], ["En lærerinne på 32 år med god lønn", 1907], ["En husmann på 50 år med liten inntekt", 1898], ["En sorenskriver på 48 år, mann", 1814], ["En syerske på 40 år med liten lønn", 1913], ["En mannlig håndverker på 35 år med god inntekt, men uten hus", 1884], ["En kvinne på 50 år som driver egen butikk og tjener godt", 1907], ["En mannlig sjømann på 27 år med liten lønn", 1898], ["En fiskerkone på 38 år i en familie med svært lite penger", 1913], ["En kontorist, mann på 29 år, med god lønn, men uten hus", 1884]];
const REGELAAR = [1814, 1884, 1898, 1907, 1913];
const stemmeoppg = {
  naar: (r, n) => { const x = r.av(FOLK), i = REGELAAR.indexOf(x[1]); return { type: "valg", sp: `Når fikk denne personen stemme ved stortingsvalg for første gang?\n\n**${x[0]}**`, fig: REGEL(F), svar: String(x[1]), feil: r.trekk(REGELAAR.filter(y => y !== x[1]), 3).map(String), hint: "Start øverst i tabellen. Stopp ved den første raden som passer.", losning: `**${x[1]}.** Fra da av kunne ${["menn over 25 år med jord, hus i by eller embete", "også menn med nok inntekt", "alle menn over 25 år", "også kvinner med nok inntekt", "alle kvinner"][i]} stemme.\n*De som fikk fattighjelp, måtte vente til 1919.` }; },
  kan: (r, n) => { const y = r.av([1882, 1891, 1900, 1909, 1915]), ja = FOLK.filter(x => x[1] <= y), nei = FOLK.filter(x => x[1] > y); if (!nei.length || y === 1915) { const f = ["En gutt på 17 år", "En kvinne på 22 år", "En mann på 24 år"], a = r.trekk(FOLK, 3); return { type: "flervalg", sp: "Hvem av disse kunne stemme ved stortingsvalget i **1915**?", fig: REGEL(F), riktige: a.map(x => x[0]), feil: r.trekk(f, 2), hint: "Se på den nederste raden. Hva er aldersgrensen?", losning: "I 1915 kunne alle kvinner og menn **over 25 år** stemme.\nDe som var yngre enn 25, måtte vente." }; } const a = r.trekk(ja, Math.min(ja.length, 2)), b = r.trekk(nei, 5 - a.length > 3 ? 3 : 5 - a.length); return { type: "flervalg", sp: `Hvem av disse kunne stemme ved stortingsvalget i **${y}**?`, fig: REGEL(F), riktige: a.map(x => x[0]), feil: b.map(x => x[0]), hint: `Hvilke rader i tabellen gjaldt i ${y}?`, losning: [...a.map(x => `✓ ${x[0]}: fra ${x[1]}.`), ...b.map(x => `✗ ${x[0]}: først fra ${x[1]}.`)].join("\n") }; },
  bygd: (r, n) => { const m = r.hel(8, 14) * 10, k = m + r.hel(0, 2) * 10, a = r.hel(2, 5) * 10, fig = F.soyler([["1880", a], ["1900", m], ["1915", m + k]], { enhet: "personer med stemmerett", d: 0 }), q = r.hel(0, 2); if (q === 0) return { type: "tall", sp: "Diagrammet viser hvor mange som hadde stemmerett i ei tenkt bygd. Hvor mange flere hadde stemmerett i 1915 enn i 1900?", fig, svar: k, enhet: "personer", hint: "Trekk den midterste søylen fra den siste.", losning: `${m + k} − ${m} = **${k} personer**. Det var kvinnene, som fikk allmenn stemmerett i 1913.` }; if (q === 1) return { type: "valg", sp: "Diagrammet viser hvor mange som hadde stemmerett i ei tenkt bygd. Hva forklarer hoppet mellom 1900 og 1915?", fig, svar: "Kvinnene fikk stemmerett", feil: ["Alle mennene fikk stemmerett", "Bygda ble slått sammen med en by", "Aldersgrensen ble satt ned til 18 år"], hint: "Hva skjedde i 1913?", losning: "I 1913 fikk alle kvinner over 25 år stemmerett. Da ble det omtrent dobbelt så mange velgere." }; return { type: "valg", sp: "Diagrammet viser hvor mange som hadde stemmerett i ei tenkt bygd. Hva forklarer hoppet mellom 1880 og 1900?", fig, svar: "Alle menn over 25 år fikk stemmerett", feil: ["Alle kvinner over 25 år fikk stemmerett", "Folk begynte å bry seg mer om valg", "Barna i bygda fikk være med å stemme"], hint: "Hva skjedde i 1898?", losning: "I 1898 fikk alle menn over 25 år stemmerett, også de uten jord og med liten lønn." }; }
};
lag({
  id: "sf6-stemmerett", kap: "Norge blir et demokrati", navn: "Kampen om stemmeretten og 1905", ikon: "🗳️", om: "Fra noen få menn til alle voksne, og Norge blir helt selvstendig.",
  forklar: () => [
    { t: "I 1814 kunne bare noen menn stemme. Hundre år senere kunne alle voksne. Det skjedde ikke av seg selv: Folk skrev, demonstrerte og dannet **foreninger** og **partier** for å få være med og bestemme.", f: F.tidslinje([[1814, "Noen menn", "bla"], [1884, "Flere menn", "bla"], [1898, "Alle menn", "gronn"], [1913, "Alle kvinner", "rod"]], { fra: 1800, til: 1930 }) },
    { t: "I **1884** vant Stortinget en stor strid mot kongen. Etter det må regjeringen ha støtte i Stortinget, ellers må den gå av. Det kalles **parlamentarisme**. Samme år ble de første partiene dannet, og flere menn fikk stemme.", f: F.flyt(["Folket velger Stortinget", "Regjeringen må ha støtte i Stortinget", "Mister den støtten, må den gå av"], { farger: ["gronn", "bla", "rod"] }) },
    { t: "I **1898** fikk alle menn over 25 år stemmerett, også de uten jord. **Kvinnene** måtte vente. **Gina Krog** og mange andre holdt taler, skrev i aviser og samlet underskrifter i nesten 30 år.", f: kort([["🗣️", "taler"], ["📰", "aviser"], ["✍️", "underskrifter"], ["👭", "foreninger"]]) },
    { t: "I **1905** ville Norge ut av unionen med Sverige. I folkeavstemningen sa over 368 000 ja og bare 184 nei. Kvinner fikk ikke stemme, så de samlet nesten 280 000 **underskrifter** i stedet. Unionen ble oppløst uten krig, og Norge valgte en egen konge, Haakon 7.", f: F.tidslinje([[1814, "Union med Sverige"], [1905, "Norge blir selvstendig", "rod"]], { fra: 1800, til: 1930 }) },
    { t: "I **1913** fikk alle kvinner over 25 år stemme ved stortingsvalg. Norge var tidlig ute. Bare noen få land, som New Zealand og Finland, var før oss. I dag er grensen 18 år.", f: FIG.alder() },
    { t: "Triks for å huske: 18**98** alle menn, 19**13** alle kvinner. Vanlig feil: å tro at alle fikk stemme med Grunnloven i 1814. Du er ikke 18 ennå, men du kan også påvirke: i elevrådet, i ungdomsrådet, i en organisasjon eller med et leserbrev.", f: kort([["🏫", "elevråd"], ["🏛️", "ungdomsråd"], ["✊", "organisasjon"], ["✉️", "leserbrev"]]) }
  ],
  X: [[1.5, 3, 5, stemmeoppg.naar], [1.5, 4, 5, stemmeoppg.kan], [1.4, 2, 4, stemmeoppg.bygd]],
  rask: `Alle menn får stemme # 1898 # 1814|1913|1945
Alle kvinner får stemme # 1913 # 1814|1898|1978
Unionen med Sverige slutt # 1905 # 1814|1884|1945
Parlamentarisme # 1884 # 1814|1905|1978
Norges konge fra 1905 # Haakon 7. # Karl Johan|Olav 5.|Christian 4.
Aldersgrense i dag # 18 år # 16 år|21 år|25 år
Kjempet for kvinner # Gina Krog # Karl 12.|Tordenskiold
Union 1814–1905 # Sverige # Danmark|Finland|Island`,
  C: [
    { f: () => F.kilde("Vi betaler skatt som menn. Vi følger lovene som menn. Vi oppdrar barna som skal bygge landet. Likevel får vi ikke være med og velge dem som lager lovene. Er det rett?", { slag: "avis", tittel: "La kvinnene stemme!", hvem: "Tenkt innlegg i en avis", naar: "1895" }), q: `2 # Hva vil den som har skrevet innlegget? # At kvinner skal få stemmerett # At kvinner skal slippe å betale skatt|At menn skal passe barna mer|At avisen skal bli billigere # Det står i overskriften. # Les overskriften.
3 # Hvilket **argument** bruker innlegget? # Kvinner har de samme pliktene og bør ha de samme rettighetene # Kvinner vet mer enn menn og bør bestemme alt i landet alene|Kvinner i Sverige stemmer allerede, så Norge må følge etter|Menn har dårlig tid og rekker ikke å stemme ved valgene # Først ramser hun opp plikter, så spør hun om det er rett at rettighetene mangler. # Hva er det kvinnene gjør «som menn»?
4 # Hvorfor avslutter innlegget med spørsmålet «Er det rett?» # Leseren skal selv tenke at det er urettferdig # Skribenten vet ikke hva hun mener|Avisen skal trykke svaret dagen etter|Det er en prøve for elevene på skolen # Et spørsmål som man egentlig vet svaret på, kalles et retorisk spørsmål. # Hva svarer du inni deg når du leser det?
5 # Hvilket mot-argument fra 1890-årene er lettest å tilbakevise med **fakta**? # «Ingen kvinner ønsker å stemme» # «Jeg liker ikke at ting forandrer seg»|«Jeg synes det er best slik det er»|«Jeg tror det blir uvant» # Mange kvinner var med i foreninger som krevde stemmerett. Da er påstanden bevist feil. De andre er meninger og følelser. # Hvilken påstand kan sjekkes?` },
    { f: () => F.soyler([["Ja", 368, "gronn"], ["Nei", 0.2, "rod"]], { enhet: "tusen stemmer, 13. august 1905", d: 0 }), q: `2 # Diagrammet viser folkeavstemningen om unionen med Sverige i 1905. Hva ville folk? # Ut av unionen # Bli i unionen|Inn i en ny union|De var delt på midten # Ja betydde ja til at unionen var oppløst. # Hvilken søyle er høyest?
4 # Diagrammet viser folkeavstemningen i 1905. Hva forteller det **ikke**? # Hva kvinnene mente # Hvor mange tusen som sa ja|Hva flertallet ønsket|At nesten ingen sa nei # Bare menn fikk stemme. Kvinnene samlet derfor nesten 280 000 underskrifter. # Hvem fikk ikke være med?
3 # Bare 184 stemte nei i 1905. Hvorfor synes ikke søylen? # Tallet er bitte lite mot 368 000 # Noen har glemt å tegne den|Nei-stemmer ble ikke talt|Alle som sa nei, ombestemte seg # Derfor er det lurt å skrive tallet ved siden av diagrammet. # Sammenlign tallene.` }
  ],
  Q: `1 # Hva betyr det å ha **stemmerett**? # Å få være med og velge ved valg # Å få snakke så høyt man vil i møter|Å få være med i et kor eller en klubb|Å slippe å betale skatt når man er voksen # I Norge får alle norske statsborgere stemme ved stortingsvalg fra det året de fyller 18. # Hva gjør man på valgdagen?
1 # Hvem kunne stemme i 1814? # Noen menn over 25 år # Alle voksne|Alle kvinner|Barn og ungdom # Mennene måtte ha jord, hus i byen eller være embetsmenn. # Det var ikke mange. # stemmelinje
1 # Når fikk alle kvinner i Norge stemme ved stortingsvalg? # 1913 # 1814|1898~Da fikk alle menn stemme.|1978~Da ble aldersgrensen 18 år. # Det skjedde den 11. juni 1913. # Se på tidslinja. # stemmelinje
1 # Når fikk alle **menn** over 25 år stemme? # 1898 # 1814~Da fikk bare noen menn stemme.|1913~Da fikk alle kvinner stemme.|1945 # Før det måtte de eie noe eller tjene nok. # Se på tidslinja. # stemmelinje
1 # Hvilket land var Norge i union med fram til 1905? # Sverige # Danmark~Den unionen tok slutt i 1814.|Finland|Russland # Unionen varte fra 1814 til 1905. # Se på kartet. # norden05
1 # Hvor gammel må man være for å stemme ved stortingsvalg i dag? # 18 år # 16 år|21 år|25 år # Man kan stemme hvis man fyller 18 i løpet av valgåret. # Det er samme alder som for å bli myndig.
1 # Hva skal stå der spørsmålstegnet er? # Alle menn # Ingen|Alle barn|Bare kongen # I 1898 fikk alle menn over 25 år stemmerett. # Hvem hadde ikke stemt før, men fikk det før kvinnene? # stemmelinje1
1 # Hva skal stå der spørsmålstegnet er? # Alle kvinner # Bare adelen|Alle over 18 år~Det kom i 1978.|Ingen # I 1913 fikk alle kvinner over 25 år stemme ved stortingsvalg. # Hvem manglet etter 1898? # stemmelinje2
2 # Hvem var **Gina Krog**? # En kvinne som kjempet for stemmerett # Den første kvinnelige statsministeren|En dronning av Norge og Sverige|En kjent polfarer # Hun var med og stiftet Norsk Kvinnesaksforening i 1884. # Hun holdt taler og skrev i aviser.
2 # Hva skjedde **7. juni 1905**? # Stortinget sa at unionen var oppløst # Grunnloven ble skrevet|Norge gikk inn i en ny union|Alle kvinner fikk stemme # Kongen klarte ikke å lage en ny regjering, og da mente Stortinget at han ikke lenger var konge i Norge. # Dagen er en offentlig flaggdag.
2 # Hvem ble konge i Norge i 1905? # Haakon 7. # Oscar 2.~Han var konge i unionen fram til 1905.|Olav 5.~Han var sønnen og ble konge i 1957.|Christian Frederik~Han var konge i 1814. # Han var en dansk prins som het Carl og tok et norsk kongenavn. # Han valgte et navn fra norrøn tid.
2 # Hvor mange år etter at alle **menn** fikk stemme, fikk alle **kvinner** det? # 15 år # 5 år|50 år|99 år # 1913 − 1898 = 15. # Regn fra 1898 til 1913. # stemmelinje
2 # Hva gjorde kvinnene i 1905 da de **ikke** fikk stemme? # De samlet underskrifter # De flyttet til Sverige|De brente stemmesedlene|De valgte sin egen konge # Nesten 280 000 kvinner skrev under på at de støttet et fritt Norge. Det viste at de brydde seg om politikk. # Hva kan man gjøre med penn og papir?
2 # Hva var **alderen** for å stemme i 1946, ifølge tabellen? # 21 år # 25 år|23 år|18 år # Grensen er senket flere ganger, sist til 18 år i 1978. # Finn raden for 1946. # alder
2 # Hva var **Anna Rogstad** først med? # Å møte på Stortinget som kvinne # Å seile rundt jorda alene|Å bli prest i Norge|Å bli dronning # Hun møtte som vararepresentant i 1911. I 1921 ble Karen Platou den første kvinnen som ble valgt inn fast. # Hun var lærer, og hun fikk plass blant politikerne.
3 # Hva betyr **parlamentarisme**? # Regjeringen må ha støtte i Stortinget # Stortinget må ha støtte hos kongen|Alle partier må være enige|Kongen velger hvem han vil til statsminister # Hvis flertallet på Stortinget sier at de ikke har tillit til regjeringen, må den gå av. # Hvem bestemmer om regjeringen får fortsette?
3 # Hvorfor ville mange nordmenn **ut** av unionen med Sverige? # De ville bestemme selv, også over saker med andre land # De ville tilbake til unionen med Danmark så fort som mulig|De var redde for at svenskene skulle glemme språket sitt|De ønsket å få samme flagg som Sverige på alle skipene # Norge hadde mange skip og ville ha egne kontorer, konsulater, i andre land. Det var Sverige som styrte utenrikspolitikken. # Hva kunne ikke Norge styre?
3 # Hvorfor fikk ikke fattige menn stemme i 1814? # Mange mente at bare de som eide noe, forstod politikk # Fattige menn var i Danmark hele det året|Fattige menn ønsket det ikke, og det ble avgjort ved valg|Det fantes ikke fattige i Norge på den tida # I dag mener vi at alle voksne har lik rett til å være med, uansett hvor mye de eier. # Hva trodde de som hadde makt, om de andre?
3 # Hvorfor er **hemmelige** valg viktig? # Da kan ingen presse deg til å stemme noe annet # Da blir det mer spennende å telle opp|Da slipper partiene å fortelle hva de vil|Da kan man stemme mange ganger # De første hemmelige stortingsvalgene i Norge ble holdt i 1885. Før det kunne alle få vite hvem du stemte på. # Tenk deg at sjefen din så hva du stemte.
3 # Hvordan ble det **fred** i 1905, selv om landene var uenige? # De forhandlet og ble enige i Karlstad # Norge vant en stor krig mot Sverige|Danmark bestemte at de skulle dele|De trakk lodd om hvem som skulle vinne # Begge landene hadde soldater ved grensen, men de valgte å snakke sammen. # Hva kan man gjøre i stedet for å krige?
3 # Hvorfor stiftet folk **foreninger** når de ville ha stemmerett? # Mange sammen blir lettere hørt enn én alene # Foreninger bestemte over Stortinget|Det var forbudt å mene noe alene|Da slapp de å snakke med andre # Foreninger kunne leie lokaler, trykke aviser og samle underskrifter. # Hva er lettere når man er mange?
3 # Hvorfor er det en fordel at **ungdomsråd** får si meningen sin i kommunen? # Politikerne får vite hva unge trenger # Da slipper de voksne å gå på jobb|Da kan ungdom bestemme over skatten|Da trenger ingen å stemme mer # Alle kommuner skal ha ungdomsråd eller en lignende ordning. # Hvem vet best hvordan det er å være ung?
4 # Hvilken sammenheng er det mellom **skole for alle** og kampen for stemmerett? # Folk som kunne lese, kunne følge med og kreve mer # Bare lærere fikk lov til å stemme de første årene|Skolen lærte barna å stemme på det samme partiet|Det er ingen sammenheng, for skolen kom etter 1913 # Aviser og foreninger vokste fram på 1800-tallet. Da ble det vanskeligere å si at folk ikke forstod politikk. # Hva kan man gjøre når man kan lese aviser?
4 # Hva er den beste forklaringen på at kvinner fikk stemmerett i **1913** og ikke i 1814? # Mange kjempet lenge, og synet på kvinner endret seg # Det bodde ikke kvinner i Norge i 1814|Kvinner fikk det fordi det var for få menn|Kongen glemte det og rettet feilen i 1913 # Flere kvinner fikk utdanning og lønnet arbeid, og kravet ble sterkere for hvert år. # Hva hadde skjedd i mellomtiden?
4 # Noen sa i 1890-årene: «Kvinner bør ikke stemme, for mannen stemmer for hele familien.» Hva er det beste **motargumentet**? # Kvinner kan mene noe annet enn mannen sin # Familier bør ikke snakke om politikk|Menn vet alltid hva kona mener|Det finnes ingen familier uten menn # Hvert menneske har sin egen stemme. Det fantes også mange kvinner som ikke var gift. # Hva hvis de to er uenige?
4 # Hva var viktigst for at Norge kunne bli selvstendig i 1905 **uten krig**? # Begge land ville heller forhandle enn krige # Norge hadde en mye større hær enn Sverige|Sverige visste ikke hva som skjedde|Kongen i Danmark hadde gitt ordre om fred # Stormakter som Storbritannia og Russland ønsket også fred i Norden. # Hva må begge parter ønske?
4 # Hva var likt med stemmeretten i 1814 og i 1898? # Kvinner var fortsatt utenfor # Bare de rike fikk stemme|Aldersgrensen var 18 år|Alle over 20 år fikk stemme # I 1898 ble det lik rett for menn, uansett hvor mye de eide. # Hvem fikk vente til 1913?
4 # Hvorfor er ikke et land et fullt **demokrati** når bare menn får stemme? # Halvparten av folket får ikke være med og bestemme # Menn er ikke flinke til å telle stemmer|Det blir for få stemmesedler å trykke|Det blir umulig å finne en statsminister # Demokrati betyr folkestyre, og da må hele folket være med. # Hva betyr ordet demokrati?
5 # Hvilken gruppe voksne i Norge i dag har **ikke** stemmerett ved stortingsvalg? # De som bor her uten norsk statsborgerskap # De som bor på landet|De som ikke har arbeid|De som ikke betaler medlemskap i et parti # De kan stemme ved kommunevalg hvis de har bodd her lenge nok. # Hva må man være for å velge Stortinget?
5 # Noen vil senke stemmerettsalderen til 16 år. Hvilket argument er **FOR**? # Unge må leve lenge med det som blir bestemt # Mange 16-åringer er ikke ferdige på skolen|Man blir myndig først når man er 18|Unge har mindre erfaring enn voksne # De tre andre er argumenter mot. Dette er et spørsmål der folk er uenige, og begge sider har gode grunner. # Let etter en grunn til å senke den.
5 # Noen vil senke stemmerettsalderen til 16 år. Hvilket argument er **MOT**? # Det er best at grensen er den samme som for å bli myndig # Unge har også rett til å bli hørt|16-åringer kan arbeide og betale skatt|Flere unge kan bli interessert i politikk # De tre andre er argumenter for. For å mene noe godt bør du kjenne begge sidene. # Let etter en grunn til å la grensen stå.
5 # En klasse vil ha tak over sykkelstativet. Hvilken framgangsmåte ligner mest på det kvinnene gjorde før 1913? # Samle underskrifter, skrive i avisen og snakke med politikerne # Vente i stillhet til noen kommer på det selv|Be læreren bestemme det, så er saken ferdig|Ta ned taket fra naboskolen og sette det opp # De brukte flere lovlige måter å påvirke på, og ga seg ikke. # Hva gjorde Gina Krog og de andre?
5 # Hva kan vi lære av at stemmeretten kom i **mange små steg**? # Rettigheter må noen kjempe for og passe på # Rettigheter kommer alltid av seg selv til slutt|Det er best at ting aldri blir endret|Det er raskest å la én person bestemme alt # Også i dag finnes det land der folk ikke får stemme fritt. # Kom endringene uten at noen gjorde noe?`,
  P: `1 # Alle menn fikk stemmerett før alle kvinner # Kvinner og menn fikk stemmerett samme år
1 # Norge var i union med Sverige til 1905 # Norge var i union med Sverige til 1945
2 # Haakon 7. var dansk prins før han ble norsk konge # Haakon 7. var svensk prins før han ble norsk konge
2 # Kvinner samlet underskrifter i 1905 # Kvinner stemte i folkeavstemningen i 1905
3 # Regjeringen må gå av hvis Stortinget ikke har tillit til den # Regjeringen kan fortsette selv om Stortinget sier nei
3 # Unionen med Sverige ble oppløst uten krig # Norge og Sverige kriget i flere år fra 1905
3 # Barn og unge kan påvirke selv om de ikke kan stemme # Barn og unge har ingen måte å påvirke på
4 # Stemmeretten ble utvidet litt etter litt # Stemmeretten har vært den samme siden 1814
5 # I et demokrati bestemmer flertallet, men mindretallet har også rettigheter # I et demokrati kan flertallet ta fra mindretallet alle rettigheter`,
  B: `1 # stemmerett # retten til å være med og velge ved valg
1 # valg # når folk bestemmer hvem som skal styre
1 # folkeavstemning # når folket stemmer om én bestemt sak
2 # parti # gruppe som er enige om mye og stiller til valg
2 # underskriftskampanje # mange skriver navnet sitt under på et krav
2 # forening # folk som samarbeider om noe de bryr seg om
3 # parlamentarisme # regjeringen må ha støtte i Stortinget
3 # opposisjon # partiene som ikke sitter i regjering
3 # ungdomsråd # unge som gir råd til politikerne i kommunen
4 # allmenn stemmerett # alle voksne får stemme
4 # mistillit # Stortinget sier at regjeringen må gå av
5 # mindretall # de som er færrest i en avstemning`,
  K: `2 # Hvem fikk stemme først? Sett dem i rekkefølge. # Menn som eide jord|Menn med nok inntekt|Alle menn|Alle kvinner # 1814, 1884, 1898 og 1913. # De som eide noe, var først.
3 # Sett hendelsene i rekkefølge. Den eldste øverst. # Grunnloven|Parlamentarismen vinner fram|Alle menn får stemmerett|Unionen med Sverige tar slutt|Alle kvinner får stemmerett # 1814, 1884, 1898, 1905 og 1913. # Unionen tok slutt før alle kvinner fikk stemme.
4 # Sett hendelsene fra 1905 i rekkefølge. Den første øverst. # Kongen sier nei til loven om norske konsulater|Stortinget oppløser unionen|Folkeavstemning om unionen|Forhandlinger i Karlstad|Haakon 7. kommer til Norge # Mai, juni, august, september og november. # Haakon kom til slutt, i november.
5 # Hvordan kan en sak gå fra idé til vedtak i kommunen? Det første øverst. # Unge ser et problem|Ungdomsrådet skriver et forslag|Forslaget blir diskutert i kommunestyret|Politikerne stemmer over saken # Alle kan ta opp saker, men det er de folkevalgte som vedtar. # Hvem har det siste ordet?`,
  Y: `1 # I 1913 fikk alle [kvinner|barn|konger] over 25 år stemme. Mennene fikk det i [1898|1945|1814].
2 # I 1905 gikk Norge ut av unionen med [Sverige|Danmark|Finland] og valgte [Haakon 7.|Karl 12.|Christian 4.] til konge.
3 # Regjeringen må ha støtte i [Stortinget|slottet|avisene]. Får den mistillit, må den [gå av|velge ny konge|stemme på nytt].
4 # Da alle menn fikk stemme, forsvant kravet om [eiendom|alder], men kravet om [kjønn|inntekt] sto igjen.
5 # I et demokrati skal flertallet [bestemme|tie], men mindretallet skal ha [rettigheter|ordrer].`,
  S: [
    { n: [1, 4], sp: "Skjedde det før eller etter 1905?", k: ["Før 1905", "Etter 1905"], t: `0 # Grunnloven ble skrevet
0 # Alle menn fikk stemmerett
0 # De første partiene ble dannet
0 # Den første jernbanen i Norge åpnet # Det var i 1854.
0 # Jødene fikk komme inn i landet
1 # Alle kvinner fikk stemmerett
1 # Alderen for å stemme ble 18 år
1 # Andre verdenskrig # Den varte fra 1939 til 1945.
1 # Haakon 7. døde, og Olav 5. ble konge # Det var i 1957.
1 # Den første kvinnen ble valgt fast inn på Stortinget`, hint: "Husk: 1814, 1884 og 1898 kom før 1905. 1913 kom etter." },
    { n: [2, 5], sp: "Hvilken måte å påvirke på er lovlig og fredelig?", k: ["Lovlig og fredelig", "Ikke greit"], t: `0 # Skrive leserbrev
0 # Gå i et tog med plakater
0 # Samle underskrifter
0 # Melde seg inn i et ungdomsparti
0 # Ta opp saken i elevrådet
0 # Sende e-post til ordføreren
1 # True en politiker
1 # Knuse vinduer på rådhuset
1 # Stemme i en annens navn
1 # Spre løgner om dem man er uenig med
1 # Skrive under med falske navn`, hint: "Ytringsfrihet gir deg rett til å si meningen din, men ikke til å true eller jukse." },
    { n: [3, 5], sp: "Handler argumentet FOR eller MOT stemmerett for kvinner (slik folk snakket i 1890-årene)?", k: ["For", "Mot"], t: `0 # «Kvinner må også følge lovene.»
0 # «Kvinner betaler skatt.»
0 # «Demokrati skal gjelde hele folket.»
0 # «Kvinner har egne erfaringer Stortinget trenger.»
1 # «Politikk er bare for menn.»
1 # «Mannen stemmer for familien.»
1 # «Det har alltid vært slik.»
1 # «Hjemmet blir forsømt hvis kvinner stemmer.»`, hint: "Vil den som sier det, at kvinner skal få stemme?", antall: 5 }
  ]
});

/* ============================== UNDERSØKELSE ============================== */
const TEMA = [["Hvordan kommer du til skolen?", ["Går", "Sykler", "Buss", "Bil"]], ["Hva liker du best i friminuttet?", ["Ballspill", "Klatring", "Prate", "Lese"]], ["Hvilken årstid liker du best?", ["Vår", "Sommer", "Høst", "Vinter"]], ["Hvilken frukt velger du helst?", ["Eple", "Banan", "Pære", "Drue"]], ["Hva gjør du mest i helga?", ["Venner", "Trening", "Spill", "Tur"]], ["Hvor lenge leser du hver dag?", ["0 min", "10 min", "20 min", "30 min"]], ["Hva slags bok liker du best?", ["Fantasy", "Krim", "Fakta", "Humor"]], ["Hvilket kjæledyr vil du helst ha?", ["Hund", "Katt", "Kanin", "Fugl"]], ["Hva spiser du oftest til frokost?", ["Brød", "Grøt", "Müsli", "Ingenting"]], ["Hvor får du hjelp med lekser?", ["Hjemme", "Skolen", "Venner", "Ingen"]]];
const svarTall = (r, sum) => { let t; do t = [r.hel(2, 12), r.hel(2, 12), r.hel(2, 12), r.hel(1, 9)]; while (new Set(t).size < 4 || (sum && t.reduce((a, b) => a + b, 0) !== sum)); return t; };
const under = {
  les: (r, n) => {
    const [sp, k] = r.av(TEMA), t = svarTall(r), fig = F.soyler(k.map((x, i) => [x, t[i]]), { enhet: "elever", d: 0 }), i = topp6(t), S = t.reduce((a, b) => a + b, 0), q = n < 2 ? r.av([0, 1]) : n < 4 ? r.hel(1, 4) : r.hel(3, 5), [a, b] = r.trekk([0, 1, 2, 3], 2).sort((x, y) => t[y] - t[x]), innl = `Klasse 6A ble spurt: «${sp}»\n`;
    if (q === 0) return { type: "valg", sp: innl + "Hvilket svar var **vanligst**?", fig, svar: k[i], feil: k.filter((_, j) => j !== i), hint: "Finn den høyeste søylen.", losning: `Den høyeste søylen er **${k[i]}** med ${t[i]} elever.` };
    if (q === 1) return { type: "tall", sp: innl + `Hvor mange elever svarte **«${k[a]}»**?`, fig, svar: t[a], enhet: "elever", hint: "Gå fra toppen av søylen og rett til venstre.", losning: `Søylen for «${k[a]}» går opp til **${t[a]}**.` };
    if (q === 2) return { type: "tall", sp: innl + `Hvor mange **flere** svarte «${k[a]}» enn «${k[b]}»?`, fig, svar: t[a] - t[b], enhet: "elever", hint: "Les av begge søylene, og finn forskjellen.", losning: `${t[a]} − ${t[b]} = **${t[a] - t[b]} ${t[a] - t[b] === 1 ? "elev" : "elever"}**.` };
    if (q === 3) return { type: "tall", sp: innl + "Hvor mange elever svarte **til sammen**?", fig, svar: S, enhet: "elever", hint: "Legg sammen alle fire søylene.", losning: `${t.join(" + ")} = **${S} elever**.` };
    if (q === 4) { const u = t[a] + t[b]; return { type: "tall", sp: innl + `Hvor mange elever valgte **verken** «${k[a]}» eller «${k[b]}»?`, fig, svar: S - u, enhet: "elever", hint: "Hvilke to søyler er igjen?", losning: `De to andre søylene er ${[0, 1, 2, 3].filter(x => x !== a && x !== b).map(x => t[x]).join(" og ")}. Til sammen **${S - u} elever**.` }; }
    const J = k[i], ja = [`«${J}» var det vanligste svaret i 6A`, `${S} elever svarte på spørsmålet`], nei = [`«${J}» er vanligst i alle norske skoler`, `Alle i 6A svarte «${J}»`, `Ingen i 6A svarte «${k[b]}»`, `Elevene i 6A vil svare det samme neste år`]; return { type: "flervalg", sp: innl + "Hva kan vi si **sikkert** ut fra diagrammet?", fig, riktige: ja, feil: r.trekk(nei, 3), hint: "Diagrammet viser bare det klassen svarte akkurat da.", losning: `Diagrammet viser svarene fra ${S} elever i én klasse. Vi kan ikke vite hva andre skoler eller andre år ville vist.` };
  },
  prosent: (r, n) => { const [sp, k] = r.av(TEMA), S = r.av([20, 40, 60, 100, 200]), del = r.av([[50, 25, 15, 10], [40, 30, 20, 10], [50, 20, 20, 10], [45, 25, 20, 10], [30, 25, 25, 20]]), i = r.hel(0, 3), fig = F.sektor ? F.sektor(del.map((p, j) => [k[j], p]), { d: 0 }) : undefined, N = S * del[i] / 100; if (N % 1) return under.prosent(r, n); return r.sjanse(.5) ? { type: "tall", sp: `${S} elever ble spurt: «${sp}»\n${del[i]} % svarte «${k[i]}». Hvor mange elever er det?`, fig: F.tabell([["Svar", "Andel"], ...k.map((x, j) => [x, del[j] + " %"])]), svar: N, enhet: "elever", hint: del[i] === 50 ? "50 % er halvparten." : "Finn først 10 % ved å dele på 10.", losning: del[i] === 50 ? `50 % er halvparten: ${S} : 2 = **${N} elever**.` : `10 % av ${S} er ${tall(S / 10)}. Da er ${del[i]} % det samme som ${tall(del[i] / 10)} · ${tall(S / 10)} = **${N} elever**.` } : { type: "tall", sp: `${S} elever ble spurt: «${sp}»\n${N} av dem svarte «${k[i]}». Hvor mange **prosent** er det?`, svar: del[i], enhet: "%", hint: `Hvor stor del av ${S} er ${N}? Alle til sammen er 100 %.`, losning: `${N} av ${S} er det samme som ${del[i]} av 100. Det er **${del[i]} %**.` }; },
  tell: (r, n) => { const [sp, k] = r.av(TEMA.slice(0, 5)), l = r.trekk([0, 1, 2, 3], 3), t = [r.hel(3, 7), r.hel(2, 6), r.hel(1, 5)], alle = r.bland(l.flatMap((x, i) => Array(t[i]).fill(k[x]))), i = r.hel(0, 2); return { type: "tall", sp: `Du har samlet inn svarene på spørsmålet «${sp}»\nHvor mange svarte **«${k[l[i]]}»**?`, fig: F.kilde(alle.join(", "), { slag: "Svarene på lappene" }), svar: t[i], enhet: "elever", hint: "Sett en strek på et ark for hver gang du finner svaret.", losning: `Det blir **${t[i]}**. Når du teller, er det lurt å bruke tellestreker, og så sjekke at summen blir ${t[0] + t[1] + t[2]}.` }; },
  skjev: (r, n) => { const a = r.hel(80, 90), b = a + r.hel(3, 6), fra = a - r.hel(2, 4), [x, y] = r.av([["Skole A", "Skole B"], ["6A", "6B"], ["2024", "2025"]]), fig = skjevt([[x, a], [y, b]], fra); return r.sjanse(.5) ? { type: "valg", sp: "Diagrammet viser hvor mange prosent som er fornøyde. Hvorfor kan det **lure** øyet?", fig, svar: `Tallene starter på ${fra}, ikke på 0`, feil: ["Søylene har to ulike farger", "Det er bare to søyler i diagrammet", "Tallene står til venstre for søylene"], hint: "Se på tallet helt nederst til venstre.", losning: `Aksen begynner på ${fra}. Da ser forskjellen mellom ${a} og ${b} kjempestor ut, men den er bare ${b - a} prosentpoeng.` } : { type: "tall", sp: `Diagrammet viser hvor mange prosent som er fornøyde. Hvor stor er forskjellen mellom ${x} og ${y} **egentlig**?`, fig, svar: b - a, enhet: "prosentpoeng", hint: "Les tallene over søylene, ikke høyden.", losning: `${b} − ${a} = **${b - a}**. Forskjellen ser større ut fordi aksen ikke starter på 0.` }; }
};
const topp6 = l => l.indexOf(Math.max(...l));
// Søyler der aksen ikke starter på null
const skjevt = (l, fra) => { const til = Math.max(...l.map(x => x[1])) + 1, y = v => 190 - (v - fra) / (til - fra) * 160; let u = ""; for (let v = fra; v <= til; v += 2) u += `<path d="M52 ${rd(y(v))}H330" stroke="var(--ink)" stroke-width="1" opacity=".2"/>` + F.tx(44, y(v) + 5, String(v), { s: 14, a: "end", v: 600 }); return F.svg(350, 222, u + l.map(([t, v], i) => `<rect x="${86 + i * 122}" y="${rd(y(v))}" width="84" height="${rd(190 - y(v))}" rx="4" fill="${FARGE[["bla", "oransje"][i]]}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(128 + i * 122, y(v) - 7, String(v), { s: 17 }) + F.tx(128 + i * 122, 212, t, { s: 16 })).join("") + `<path d="M52 24V190H330" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`); };
Object.assign(FIG, {
  linjed: () => F.utvikling([[2021, 12], [2022, 15], [2023, 19], [2024, 24], [2025, 30]], { enhet: "elever i skoleorkesteret", d: 0 }),
  skjevfig: () => skjevt([["6A", 82], ["6B", 86]], 80)
});
lag({
  id: "sf6-undersok", kap: "Undersøk, nyheter og penger", navn: "Spør, tell og vis fram", ikon: "📊", om: "Lag din egen undersøkelse og les diagrammer uten å bli lurt.",
  forklar: () => [
    { t: "Vil du vite hva folk gjør eller mener? Da kan du lage en **undersøkelse**. Den har fem steg:", f: F.flyt(["Bestem hva du lurer på", "Lag gode spørsmål", "Samle inn svar", "Tell og lag diagram", "Fortell hva du fant ut"], { farger: ["bla", "gronn", "gul", "oransje", "lilla"], ring: false }) },
    { t: "Et godt spørsmål er lett å forstå og **leder** ikke til et bestemt svar. «Du liker vel ikke lekser?» er ledende. «Hvor lang tid bruker du på lekser en vanlig dag?» er bedre, for da kan alle svare ærlig.", f: kort([["👎", "Du er vel enig?"], "→", ["👍", "Hva mener du?"]]) },
    { t: "Hvem du spør, betyr mye. Spør du bare fotballaget om idrett, får du ikke vite hva hele skolen mener. Du trenger et **utvalg** som ligner på hele gruppen: jenter og gutter fra ulike klasser, med ulike interesser.", f: kort([["⚽", "bare laget: skjevt"], ["🏫", "litt fra alle: bra"]]) },
    { t: "Svarene er **anonyme** når ingen kan se hvem som har svart hva. Da er det lettere å svare ærlig. Si fra hva du skal bruke svarene til, og at det er frivillig å være med.", f: kort([["🙈", "uten navn"], ["🙋", "frivillig"], ["🔒", "ta vare på svarene"]]) },
    { t: "Velg diagram etter hva du vil vise. **Søyler** passer til å sammenligne, en **sektor** viser deler av en helhet, og en **linje** viser hvordan noe endrer seg over tid. Et regneark kan tegne dem for deg.", f: F.soyler([["Går", 11], ["Sykler", 7], ["Buss", 4], ["Bil", 3]], { enhet: "elever" }) },
    { t: "Pass på: Starter ikke tallene på **0**, ser en liten forskjell ut som en stor. Se alltid på tallene ved siden av søylene. En annen vanlig feil er å tro at svar fra én klasse gjelder for alle i Norge.", f: skjevt([["6A", 82], ["6B", 86]], 80) }
  ],
  X: [[4, 1, 5, under.les], [1.4, 4, 5, under.prosent], [1.4, 1, 2, under.tell], [1.4, 3, 5, under.skjev]],
  V: { Q: 4.5, B: 1.2 },
  Q: `1 # Hva er det **første** du gjør når du skal lage en undersøkelse? # Bestemme hva du vil finne ut # Lage diagram|Telle svarene|Vise den fram for klassen # Uten et tema vet du ikke hva du skal spørre om. # Hva må være klart før alt annet?
1 # Hva er en **spørreundersøkelse**? # Å stille mange de samme spørsmålene # Å lese høyt fra en bok|Å gjette hva folk mener|Å krangle til noen vinner # Når alle får de samme spørsmålene, kan svarene sammenlignes. # Ordet «spørre» er med.
1 # Hva betyr det at svarene er **anonyme**? # Ingen kan se hvem som har svart # Alle må skrive navnet sitt|Læreren leser dem høyt|Svarene er feil # Da tør flere å svare ærlig. # Står navnet ditt på arket?
1 # Hvilket verktøy kan lage diagrammer av tallene dine? # Et regneark # En kalkulator uten skjerm|En ordbok|En stoppeklokke # I et regneark skriver du tallene i ruter, og så tegner programmet diagrammet. # Det har rader og kolonner.
1 # Hva slags diagram ser du her? # Linjediagram # Søylediagram|Sektordiagram|Kart # Linja viser hvordan noe endrer seg over tid. # Punktene er bundet sammen. # linjed
2 # Hvilket spørsmål er **ledende**? # Er du ikke enig i at skolegården er kjedelig? # Hva synes du om skolegården?|Hva gjør du oftest i skolegården?|Hvor mange friminutt har du hver dag? # Det spørsmålet prøver å få deg til å svare på en bestemt måte. # Hvilket spørsmål dytter deg mot et svar?
2 # Hvilket spørsmål er lettest å svare **presist** på? # Hvor mange dager trente du forrige uke? # Trener du mye?|Er du sånn passe sprek?|Liker du ting? # «Mye» betyr ulike ting for ulike folk. Et tall er lettere å sammenligne. # Hvilket svar kan du telle?
2 # Mina vil vite hva **hele skolen** synes om maten i kantina. Hvem bør hun spørre? # Noen fra alle trinnene # Bare vennene sine|Bare de som jobber i kantina|Bare seg selv og broren # Da får hun svar som ligner mer på hele skolen. # Hvem må være med for at svaret skal gjelde alle?
2 # Hvilket diagram passer best til å vise **deler av en helhet**? # Sektordiagram # Linjediagram|Kart|Tidslinje # Et sektordiagram er en sirkel der hele sirkelen er 100 %. # Tenk på en pizza.
2 # Hvilket diagram passer best til å vise temperaturen gjennom et helt **år**? # Linjediagram # Sektordiagram|Slektstre|Tankekart # Linja viser hvordan noe endrer seg over tid. # Hva viser best en endring?
2 # Hvor mange elever var med i skoleorkesteret i **2023**? # 19 # 15|24|30 # Finn 2023 nederst, gå opp til linja og så til venstre. # Årstallene står nederst. # linjed
2 # Hva bør du si til folk **før** de svarer? # Hva svarene skal brukes til, og at det er frivillig # Hva du håper at de skal svare|Hva alle andre har svart så langt|At de må svare, ellers blir du sint # Det er god og ærlig framgangsmåte, også for ordentlige forskere. # Hva ville du selv ha villet vite?
3 # Hvorfor bør du **ikke** bare spørre vennene dine? # De ligner ofte på deg og kan ha samme meninger # Venner svarer alltid feil på alle spørsmål|Venner har ikke lov til å være med|Da blir diagrammet stygt og vanskelig å tegne # Da blir utvalget skjevt. Vi vil ha folk med ulike erfaringer. # Hvor forskjellige er vennene dine?
3 # En undersøkelse spør: «Hvor mye spiser du? Lite / Passe / Mye». Hva er problemet? # Svarene betyr ulike ting for ulike folk # Det er altfor mange svar å velge mellom|Spørsmålet kan bare besvares av voksne|Det finnes ikke noe diagram til tre svar # Bedre: «Hvor mange brødskiver spiste du til frokost i dag?» # Hva er «passe» for deg og for en voksen?
3 # Hvorfor er 200 svar bedre enn 5? # Da betyr ett uvanlig svar mindre # Da blir det alltid nøyaktig riktig|Da slipper du å lage diagram|Da trenger du ikke tenke på hvem du spør # Men du må fortsatt spørre ulike folk. Mange svar fra bare én gruppe er fortsatt skjevt. # Hva skjer hvis én av fem svarer noe rart?
3 # Hva er en **hypotese**? # Det du tror du vil finne ut # Det endelige svaret|En feil i undersøkelsen|Navnet på dem du spør # Du lager hypotesen før du samler svar. Så ser du om den stemte. Det er helt greit om den var feil! # Du bestemmer den før du begynner.
3 # Hva bør stå på et **diagram**, i tillegg til søylene? # Tittel, tall og hva søylene viser # Navnet på alle som svarte|Et bilde av den som laget det|En vits, så leserne blir glade # Leseren må forstå hva diagrammet handler om uten å spørre deg. # Hva må leseren vite?
3 # Elevene svarer med navn på spørsmålet «Har du noen gang jukset?» Hva kan skje? # Færre tør å svare ærlig # Alle svarer helt ærlig|Diagrammet får feil farge|Svarene blir lettere å stole på # På spørsmål som er vanskelige eller private, er det ekstra viktig med anonyme svar. # Hva ville du svart?
3 # Klassen fant at 8 av 10 liker lange friminutt. Hvordan kan de vise det **best** for rektor? # Et tydelig diagram og en kort forklaring # Alle svarlappene i en stor haug på pulten|En lang tekst uten tall og uten bilder|Bare si at alle er enige # En god presentasjon viser funnet, hvordan dere fant det ut, og hva det kan bety. # Hva er lettest å forstå fort?
4 # 9 av 10 på et fotballag sier at idrett er det beste faget. Hva kan vi si om **alle** barn i Norge? # Ingenting sikkert, for utvalget er skjevt # At 9 av 10 barn i Norge er enige i det|At fotball er det beste faget i Norge|At alle lag tenker akkurat det samme # De som spiller fotball, liker nok idrett bedre enn andre. # Hvem ble spurt?
4 # Diagrammet viser hvor mange prosent som trives. En avis skriver «Kjempestor forskjell mellom klassene!» Hva er riktig? # Forskjellen er liten, men diagrammet får den til å se stor ut # Forskjellen er kjempestor, for den ene søylen er mye høyere|Det er ingen forskjell, for begge søylene har samme bredde|Vi kan ikke lese noe av diagrammet, siden det har farger # 82 og 86 er nesten likt. Aksen starter på 80, ikke på 0. # Les tallene over søylene. # skjevfig
4 # Hvor mye økte skoleorkesteret fra 2021 til 2025? # Med 18 elever # Med 12 elever|Med 30 elever|Med 6 elever # 30 − 12 = 18. Det ble mer enn dobbelt så mange. # Les av det første og det siste punktet. # linjed
4 # To undersøkelser gir ulikt svar på det samme spørsmålet. Hva kan være grunnen? # De har spurt ulike folk|Spørsmålene var formulert ulikt # Den ene må være en løgn|Tall kan aldri brukes til noe # Derfor bør du alltid spørre: Hvem ble spurt, hvor mange og hvordan? # Tenk på både hvem og hvordan.
4 # En undersøkelse sier at 90 % liker brus X. Hva bør du sjekke **først**? # Hvem som har laget undersøkelsen # Hvilken farge brusflasken har|Om det er sol den dagen|Hvor mange bokstaver det er i navnet # Kanskje det er den som selger brusen? Da kan spørsmålene og utvalget være valgt for å gi et bestemt svar. # Hvem tjener på det svaret?
5 # Du vil vite om lengre friminutt gir **færre krangler**. Hva er den beste planen? # Telle krangler i noen uker før og etter at friminuttet blir lengre # Spørre den beste vennen din hva han tror om saken|Telle krangler én dag etter at friminuttet er blitt lengre|Lete etter et bilde av barn som krangler i friminuttet # Vi må sammenligne før og etter, og måle på samme måte. # Hva må du ha for å kunne sammenligne?
5 # Når det selges mye is, er det også flere som bader. Hva er den beste forklaringen? # Varmt vær gjør at folk både kjøper is og bader # Is gjør at folk får lyst til å bade|Bading gjør isen billigere|Det er en ren løgn # To ting kan skje samtidig uten at den ene er grunnen til den andre. Her er været grunnen til begge. # Hva kan være årsak til begge deler?
5 # En klasse fant at de som leser mye, også skriver bedre. Hva er den beste **konklusjonen**? # Lesing og skriving henger sammen i klassen vår # Alle i verden blir gode til å skrive av å lese én bok|De som skriver dårlig, leser aldri noe som helst|Vi har bevist at lekser er unødvendige # En god konklusjon sier bare det tallene viser, og hvem det gjelder. # Hvilket svar lover ikke for mye?
5 # Du skal presentere en undersøkelse. Noe gikk **galt**: Bare 12 av 60 svarte. Hva bør du gjøre? # Si det, og forklar hva det kan bety # Late som om alle 60 svarte|Finne på resten av svarene|Slette hele undersøkelsen i all hemmelighet # Å være ærlig om svakheter gjør at andre kan stole på deg. # Hva ville en god forsker gjort?`,
  P: `1 # Alle bør få de samme spørsmålene # Alle bør få hvert sitt spørsmål
1 # Et diagram gjør tall lettere å forstå # Et diagram viser hva folk heter
2 # Det skal være frivillig å svare # Alle må svare, også når de ikke vil
2 # Søylediagram passer til å sammenligne # Søylediagram passer best til å vise en rute på kartet
3 # Et ledende spørsmål kan gi feil svar # Et ledende spørsmål gir de sikreste svarene
3 # Utvalget bør ligne på gruppen du vil vite noe om # Det spiller ingen rolle hvem du spør
4 # En akse som ikke starter på 0, kan lure øyet # Et diagram kan aldri lure noen
4 # Den som betaler for en undersøkelse, kan ha interesse av et bestemt svar # Alle undersøkelser i reklame er til å stole på
5 # To ting kan henge sammen uten at den ene er årsak til den andre # Når to ting skjer samtidig, er den ene alltid årsaken`,
  B: `1 # undersøkelse # å finne ut noe ved å spørre, telle eller måle
1 # diagram # tegning som viser tall
1 # resultat # det du fant ut
2 # anonym # uten at noen vet hvem du er
2 # ledende spørsmål # spørsmål som dytter deg mot et bestemt svar
2 # utvalg # de som blir spurt
3 # hypotese # det du tror svaret blir, før du undersøker
3 # svarprosent # hvor stor del av de spurte som svarte
4 # konklusjon # det du kan si til slutt, ut fra tallene
4 # skjevt utvalg # de spurte ligner ikke på hele gruppen
5 # feilkilde # noe som kan gjøre at resultatet blir galt`,
  K: `1 # Sett stegene i riktig rekkefølge. # Bestem hva du lurer på|Lag spørsmål|Samle inn svar|Tell svarene|Vis fram resultatet # Du kan ikke telle svar du ikke har samlet inn. # Hva må du vite før du lager spørsmål?
3 # Klassen skal undersøke trivsel. Sett stegene i rekkefølge. # Skriv en hypotese|Prøv spørsmålene på to elever|Rett spørsmålene som var uklare|Spør hele trinnet|Lag diagram av svarene # Det er lurt å teste spørsmålene på noen få først. # Når bør du finne ut at et spørsmål er uklart?
5 # Du vil finne ut om en ny lekseplan virker. Sett stegene i rekkefølge. # Mål hvor lang tid leksene tar nå|Prøv den nye planen i fire uker|Mål tiden på samme måte igjen|Sammenlign tallene|Skriv hva du kan og ikke kan konkludere med # Uten en måling før du starter, har du ingenting å sammenligne med. # Hva trenger du å vite før noe blir endret?`,
  Y: `2 # Et godt spørsmål er [tydelig|ledende|uklart], og svarene bør være [anonyme|hemmelighetsfulle|like].
3 # Vil du sammenligne grupper, velger du [søyler|kart]. Vil du vise endring over tid, velger du [linje|sektor].
4 # Et utvalg som bare er fra én gruppe, er [skjevt|perfekt|anonymt]. Da kan vi [ikke|alltid] si noe sikkert om alle.
5 # At to ting skjer samtidig, [beviser ikke|beviser] at den ene er [årsaken|resultatet|spørsmålet].`,
  S: [
    { n: [1, 3], sp: "Er dette et godt spørsmål i en undersøkelse, eller bør det gjøres om?", k: ["Godt spørsmål", "Bør gjøres om"], t: `0 # Hvor mange søsken har du?
0 # Hvilket fag liker du best?
0 # Hvordan kom du til skolen i dag?
0 # Hvor mange bøker leste du i forrige måned?
0 # Hva drikker du oftest til maten?
1 # Du hater vel ikke bøker? # Det er ledende.
1 # Er du ikke enig i at hunder er best? # Det er ledende.
1 # Liker du skolen og trener du mye? # Det er to spørsmål i ett.
1 # Gjør du sånne ting ofte? # Hva er «sånne ting» og «ofte»?
1 # Synes du også at maten er ekkel? # Det er ledende.`, hint: "Er det tydelig, og kan alle svare ærlig uten å bli dyttet?" },
    { n: [2, 5], sp: "Hvilket diagram passer best?", k: ["Søylediagram", "Linjediagram"], t: `0 # Hvor mange som liker hver frukt
0 # Antall elever i hver klasse
0 # Hvor mange mål hvert lag har
0 # Hvor mange bøker hver klasse har lest
0 # Hvilket kjæledyr elevene har
1 # Høyden din fra du var 0 til 11 år
1 # Temperaturen time for time gjennom et døgn
1 # Hvor mange som har bodd i Norge fra 1900 til i dag
1 # Hvor høy en solsikke er hver uke
1 # Prisen på en brødtype gjennom ti år`, hint: "Skal du sammenligne ting, eller vise en endring over tid?" },
    { n: [3, 5], sp: "Gir dette et godt utvalg eller et skjevt utvalg?", k: ["Godt utvalg", "Skjevt utvalg"], t: `0 # Fem elever fra hver klasse om skolegården
0 # Folk i ulike aldre om parken i byen
0 # Trekke 100 navn tilfeldig fra hele kommunen
0 # Spørre annenhver elev som kommer inn porten
1 # Bare korpset om hvor bra musikk er
1 # Bare folk på et treningssenter om hvor mye folk trener
1 # Bare vennene mine om hva ungdom mener
1 # Bare folk som eier hund, om båndtvang
1 # Bare de på biblioteket om hvor mye folk leser`, hint: "Ligner de som blir spurt, på alle det skal handle om?" }
  ]
});

/* ============================== NYHETER ============================== */
const FMR = R(`0 # Kampen endte 3–1, og 4 200 så den fra tribunen.
0 # Kommunestyret vedtok i går å bygge ny svømmehall.
0 # Brannen ble slukket klokka 14.30, og ingen ble skadet.
0 # Vannet i Mjøsa var 17 grader på tirsdag.
0 # Skolen har 312 elever dette året.
0 # Broen har vært stengt siden mars.
0 # To biler kolliderte ved rundkjøringen i morges.
0 # Museet åpnet dørene igjen etter to år med ombygging.
0 # Det falt 24 millimeter regn i natt.
0 # Biblioteket lånte ut 18 000 bøker i fjor.
1 # Svømmehallen er det viktigste kommunen kan bygge.
1 # Laget spilte den kjedeligste kampen på mange år.
1 # Barn bør få lengre friminutt.
1 # Den nye broen er stygg.
1 # Det er dumt å bruke penger på et museum.
1 # Regnvær er mye finere enn folk tror.
1 # Alle burde låne bøker i stedet for å kjøpe dem.
1 # Rådhuset burde vært malt gult.
1 # Kommunen gjør altfor lite for unge.
1 # Denne filmen fortjener flere seere.
2 # Bli medlem i dag og få første måned gratis!
2 # Vår nye joggesko gir deg vinger. Kun 799 kroner!
2 # Smak sommeren med Solbrus!
2 # Bare i helga: Kjøp to, betal for én!
2 # Oppgrader rommet ditt med lamper fra Lysbutikken.
2 # Last ned spillet nå og få 100 gullmynter!
2 # Gi deg selv den beste søvnen med Drømmeputa.
2 # Bestill i dag, og vi sender varen gratis.
2 # Book ferien hos oss, og spar 20 prosent!
2 # De beste vaflene får du hos Kafé Kanel. Velkommen!`).map(([k, t]) => [t, +k]), FMRN = ["Fakta", "Mening", "Reklame"], FMRH = ["Den kan sjekkes: Man kan telle, måle eller spørre noen som vet det.", "Den sier hva noen synes eller mener bør skje. Andre kan være uenige.", "Den vil få deg til å kjøpe, bestille eller laste ned noe."];
const nyhoppg = {
  hva: (r, n) => { const x = r.av(FMR); return { type: "valg", sp: `Hva slags setning er dette?\n\n«${x[0]}»`, valg: FMRN, svar: FMRN[x[1]], hint: "Spør deg: Kan det sjekkes? Kan man være uenig? Vil noen selge meg noe?", losning: `**${FMRN[x[1]]}.** ${FMRH[x[1]]}` }; },
  finn: (r, n) => { const k = r.hel(0, 2), s = r.av(FMR.filter(x => x[1] === k)), a = r.trekk(FMR.filter(x => x[1] !== k), 3); return { type: "valg", sp: `Hvilken setning er **${["fakta", "en mening", "reklame"][k]}**?`, svar: s[0], feil: a.map(x => x[0]), hint: ["Hvilken kan du sjekke om er sann?", "Hvilken sier hva noen synes?", "Hvem vil selge deg noe?"][k], losning: `${FMRH[k]}\n${a.slice(0, 2).map(x => `«${x[0]}» er ${["fakta", "en mening", "reklame"][x[1]]}.`).join("\n")}` }; },
  kurv: (r, n) => { const m = n < 3 ? 5 : 6, l = [0, 1, 2].map(k => r.av(FMR.filter(x => x[1] === k))); for (const x of r.bland(FMR)) if (l.length < m && !l.includes(x)) l.push(x); return { type: "sorter", sp: "Er det fakta, en mening eller reklame?", kurver: FMRN, ting: r.bland(l), hint: "Fakta kan sjekkes. En mening kan man være uenig i. Reklame vil selge.", losning: FMRN.map((t, k) => `**${t}:** ${FMRH[k]}`).join("\n") }; }
};
Object.assign(FIG, {
  avis: () => F.svg(360, 250, `<rect x="20" y="6" width="320" height="238" rx="8" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.500"/>` + F.tx(36, 40, "Elg stoppet trafikken", { s: 24, a: "start" }) + `<rect x="36" y="54" width="180" height="82" rx="6" fill="${FARGE.gronn}" opacity=".3"/><text x="126" y="112" font-size="50" text-anchor="middle">🚗</text>` + [152, 166].map(y => `<path d="M36 ${y}H324" stroke="var(--ink)" stroke-width="5" opacity=".75"/>`).join("") + [186, 198, 210, 222].map(y => `<path d="M36 ${y}H${y === 222 ? 220 : 324}" stroke="var(--ink)" stroke-width="2.500" opacity=".4"/>`).join("") + [[336, 34, "1"], [232, 96, "2"], [338, 160, "3"], [338, 206, "4"]].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="14" fill="${FARGE.rod}"/>` + F.tx(x, y + 6, t, { s: 17, f: "graa" }).replace(/fill="[^"]*"/, 'fill="#fff"')).join("")),
  innhold: () => F.kilde("«Jeg har aldri sovet bedre!» sier Anne, som har byttet pute. Nå får du puta til halv pris i nettbutikken.", { slag: "nett", tittel: "Slik sover du som en stein", hvem: "Annonsørinnhold fra Drømmeputa", naar: "i dag", tenkt: true })
});
lag({
  id: "sf6-nyheter", kap: "Undersøk, nyheter og penger", navn: "Nyheter: fakta, mening og reklame", ikon: "📰", om: "Lær å se forskjell på det som er sant, det noen mener, og det noen vil selge.",
  forklar: () => [
    { t: "I avisen, på nett og i sosiale medier står alt mulig side om side. Tre ting er viktige å skille: **fakta**, **mening** og **reklame**.", f: kort([["🔎", "fakta: kan sjekkes"], ["💬", "mening: noen synes"], ["🛒", "reklame: vil selge"]]) },
    { t: "En **nyhet** skal fortelle hva som har hendt. Den svarer på seks spørsmål: hvem, hva, hvor, når, hvordan og hvorfor. Journalisten skal spørre flere kilder og la den som får kritikk, få svare.", f: F.brikker(["Hvem?", "Hva?", "Hvor?", "Når?", "Hvordan?", "Hvorfor?"], { s: 20 }) },
    { t: "En nyhetssak har faste deler: **1** er tittelen, **2** er bildet, **3** er **ingressen**, som sier det viktigste kort, og **4** er brødteksten med resten.", f: FIG.avis() },
    { t: "I et **leserinnlegg** eller en **kommentar** sier noen hva de mener. Det er viktig i et demokrati, men det er ikke det samme som en nyhet. Se etter ord som «bør», «burde», «best» og «dessverre».", f: F.kilde("Kommunen bør bygge sykkelvei til skolen. Det er dessverre altfor farlig å sykle der nå.", { slag: "avis", tittel: "Bygg sykkelvei!", hvem: "Leserinnlegg", tenkt: true }) },
    { t: "Reklame kan ligne på en nyhet. Da skal den være **merket**, for eksempel med «annonse», «reklame» eller «annonsørinnhold». Også influensere må merke når de får betalt for å vise fram noe.", f: FIG.innhold() },
    { t: "Triks når du er usikker: **Hvem** har laget det, **hvorfor**, og finner du det samme **flere steder**? Vanlig feil: å dele noe bare fordi overskriften er spennende. Husk også at bilder kan være redigert eller laget med kunstig intelligens.", f: F.flyt(["Stopp", "Hvem har laget det?", "Hvorfor?", "Står det flere steder?", "Så kan du dele"], { farger: ["rod", "oransje", "gul", "bla", "gronn"] }) }
  ],
  X: [[1.8, 1, 3, nyhoppg.hva], [1.6, 2, 5, nyhoppg.finn], [1.8, 1, 5, nyhoppg.kurv]],
  C: [
    { f: () => F.kilde("En lastebil med 8 000 egg veltet på fylkesveien i dag morges. Sjåføren er uskadd. Veien var stengt i to timer, og folk fra kommunen måtte spyle bort eggene, opplyser politiet.", { slag: "avis", tittel: "8 000 egg på veien", hvem: "Tenkt nyhetssak" }), q: `1 # **Hva** har skjedd? # En lastebil med egg har veltet # Noen har stjålet egg fra en butikk|En bonde har fått 8 000 høner|Politiet har spist frokost # Det står i den første setningen. # Les overskriften og den første setningen.
1 # **Hvor** skjedde det? # På fylkesveien # På en gård|I en butikk|På en parkeringsplass # Det er svaret på spørsmålet hvor. # Let etter et sted.
2 # Hvem er **kilden** til opplysningene? # Politiet # Sjåførens mor|En egghandler|Ingen, det står ikke # «Opplyser politiet» betyr at journalisten har fått det derfra. # Se på slutten.
2 # Hvilket av de seks spørsmålene får vi **ikke** svar på? # Hvorfor lastebilen veltet # Hva lastebilen fraktet|Hvor det skjedde|Når det skjedde # Var det glatt, eller gikk noe i stykker? Da må journalisten spørre mer. # Gå gjennom hvem, hva, hvor, når og hvorfor.
4 # Hvilken setning kunne **ikke** stått i en nyhetssak uten å være sitat? # «Sjåføren burde skamme seg.» # «Veien åpnet igjen klokka ti.»|«Ingen ble skadd i ulykken.»|«Lastebilen var på vei til byen.» # Det er en mening. Nyheten skal holde seg til det som har skjedd, og la folk bli sitert. # Hvilken setning dømmer noen?` },
    { f: FIG.innhold, q: `2 # Hva slags tekst er dette egentlig? # Reklame # En nyhet|Et leserinnlegg|Et eventyr # Det står «Annonsørinnhold», og nederst får du vite hvor du kan kjøpe puta. # Se etter det lille ordet som forteller hvem som står bak.
3 # Hvorfor ser reklamen ut som en nyhet? # Da er det flere som leser den og stoler på det som står # Avisen har glemt hvordan reklame skal se ut|Det er ulovlig å lage reklame med bilder|Puteselgeren er egentlig journalist # Derfor må slikt innhold merkes tydelig. # Hva pleier du å gjøre når du ser en vanlig annonse?
4 # Hvorfor er ikke sitatet fra Anne et godt **bevis**? # Det er bare én person, og den er valgt av selgeren # Anne har sovet for lenge til å huske|Sitater er alltid løgn når de står i aviser|Puter kan ikke påvirke søvnen til noen # Vi vet ikke hvor mange som ikke ble fornøyde. # Hvem har valgt hvilket sitat som skal være med?
5 # Hvordan kunne du funnet ut om puta **virkelig** er god? # Lese en test fra noen som ikke selger puter # Lese mer på nettsiden til Drømmeputa|Kjøpe to for å være helt sikker|Spørre den som laget annonsen # Forbrukerrådet og uavhengige tester har ingen fordel av at du kjøper. # Hvem tjener ikke på svaret?` },
    { f: () => F.kilde("DEL FØR DET BLIR SLETTET!!! Skolene i hele landet skal ha undervisning hver lørdag fra neste uke. Fetteren min kjenner en som jobber der de bestemmer.", { slag: "post", hvem: "Tenkt innlegg fra en ukjent bruker" }), q: `3 # Hva er det **første** faresignalet i innlegget? # Det maser om at du må dele fort # Det handler om skolen|Det er skrevet på norsk|Det står noe om en fetter # Den som vil at du skal dele uten å tenke, har ofte en grunn til det. # Se på de store bokstavene.
4 # Hvorfor er kilden dårlig? # Ingen vet hvem som egentlig har sagt det # Fettere er alltid upålitelige folk|Det er for få utropstegn i teksten|Kilden er altfor nøyaktig # «En som kjenner en som …» kan ikke sjekkes. # Kan du ringe og spørre den som vet det?
5 # Hva er den raskeste måten å sjekke påstanden på? # Se på nettsiden til skolen eller en stor avis # Dele den og se hva venner svarer|Vente til lørdag og møte opp|Telle hvor mange som har likt den # En så stor sak hadde stått hos alle. Mange «liker» betyr ikke at noe er sant. # Hvem ville helt sikkert visst om det?` }
  ],
  Q: `1 # Hva heter den store teksten øverst i en nyhetssak, merket med **1**? # Tittelen # Ingressen|Brødteksten|Bildet # Tittelen skal få deg til å ville lese, men den skal ikke lure deg. # Den er skrevet med størst bokstaver. # avis
1 # Hva kalles en person som skriver nyheter? # Journalist # Snekker|Bibliotekar|Dommer # Journalisten finner ut hva som har skjedd, og spør folk som vet. # Yrket ligner på et ord for dagbok på fransk: «journal».
1 # Hvilket ord viser at noe er **reklame**? # Annonse # Værmelding|Nyhet|Leserbrev # Andre merker er «reklame», «sponset» og «annonsørinnhold». # Noen har betalt for å få det trykt.
1 # Hva er en **mening**? # Det noen synes # Noe som er målt|En vare til salgs|Et årstall # «Vinter er best» er en mening. Andre kan mene noe annet. # Kan to være uenige?
2 # Hva kalles delen merket med **3**, som sier det viktigste kort? # Ingress # Tittel|Byline|Annonse # Ingressen står rett under tittelen eller bildet, ofte med tykke bokstaver. # Navnet betyr noe som «inngang». # avis
2 # Hva er forskjellen på en **nyhetssak** og et **leserinnlegg**? # Nyhetssaken forteller, leserinnlegget sier en mening # Nyhetssaken er alltid lengst, leserinnlegget er alltid kort|Nyhetssaken er oppdiktet, leserinnlegget er sant|Nyhetssaken handler om sport, leserinnlegget om vær # Alle kan sende inn et leserinnlegg, også barn. # Hvem skriver, og hvorfor?
2 # Hva betyr det at en journalist bruker **flere kilder**? # Hun spør eller leser hos flere enn én # Hun skriver den samme saken mange ganger|Hun finner på flere personer|Hun drikker vann fra flere elver # Da er det lettere å oppdage feil. # Hvorfor er det dumt å bare høre på én?
2 # Hva må en influenser gjøre når hun får **betalt** for å vise fram en ryggsekk? # Merke innlegget tydelig som reklame # Skrive at hun kjøpte den selv|Slette innlegget etter en time|Vise den fram uten å si noe om det # Det er bestemt i loven, og Forbrukertilsynet passer på. # Hva har de som ser på, rett til å vite?
2 # Hva er **klikkagn**? # En overskrift som lokker uten å si hva saken handler om # En liten fisk som man bruker når man fisker på nett|En nyhet som er skrevet av en kjent forfatter|En knapp som slår av all reklame # «Du vil ikke tro hva som skjedde!» er typisk. Den som eier siden, tjener ofte penger på klikkene. # Agn er det du setter på fiskekroken.
3 # Hvorfor skal den som får **kritikk** i avisen, få svare? # Det er rettferdig, og leseren får høre begge sider # Da blir saken lengre, og avisen kan ta mer betalt|Da slipper journalisten å skrive saken ferdig|Fordi den som får kritikk, alltid har rett # Dette står i Vær Varsom-plakaten, reglene norske journalister følger. # Hva ville du ønsket hvis noen skrev noe stygt om deg?
3 # Hvorfor kan en overskrift med fakta likevel **påvirke** deg? # Ordene som velges, kan gjøre noe større eller mindre # Fakta kan ikke stå i en overskrift|Overskrifter blir skrevet av leserne selv|Fargen på papiret bestemmer hva du mener # Sammenlign «Rasende foreldre stormet møtet» og «Foreldre stilte spørsmål på møtet». # Tenk på ordene «stormet» og «gikk».
3 # Hvorfor er **frie medier** viktige i et demokrati? # De kan fortelle når de som har makt, gjør noe galt # De sørger for at alle mener akkurat det samme|De bestemmer hvem som skal vinne valget|De gir gratis reklame til alle partier # Uten frie medier får folk vite mindre, og da er det vanskeligere å velge. # Hvem passer på de mektige?
3 # En algoritme viser deg flest videoer som ligner på det du har sett før. Hva kan skje? # Du får se færre ulike meninger og interesser # Du får se flere nyheter enn alle andre|Du blir ferdig med å se på mobilen fort|Videoene blir mer sanne # Derfor er det lurt å oppsøke ulike kilder selv. # Hva får du mindre av?
3 # Et bilde på nettet viser en hai i en svømmehall. Hva bør du gjøre? # Søke opp bildet og se om noen du stoler på, har skrevet om det # Dele det med en gang, så alle blir advart|Tro på det, for bilder kan ikke lyve|Slutte å bade for resten av livet # Bilder kan være redigert, gamle eller laget med kunstig intelligens. # Hvordan kan du sjekke?
4 # To aviser skriver om den samme svømmehallen. A: «Endelig badeglede!» B: «Dyr hall koster 90 millioner». Hva stemmer? # Begge kan være sanne, men de løfter fram ulike sider # Den ene avisen må ha løyet om hallen|De skriver sikkert om to forskjellige haller|Begge er reklame for svømmehallen # Avisene velger vinkel. Leser du begge, får du et bedre bilde. # Kan noe både være gledelig og dyrt?
4 # «Eksperter sier at sjokolade gjør deg smart.» Hva bør du spørre om? # Hvilke eksperter er det, og hvem har betalt dem? # Hvilken sjokolade er billigst nå?|Hvor mye har journalisten spist?|Er eksperten eldre enn læreren? # Noen ganger er undersøkelsen betalt av dem som selger varen. # Hvem kan ha nytte av påstanden?
4 # Hva er forskjellen på en **feil** og en **falsk nyhet**? # Falske nyheter er laget for å lure, feil skjer uten vilje # Falske nyheter er alltid korte, feil er alltid lange|Det er ingen forskjell, for begge er laget med vilje|Feil finnes bare på nett, falske nyheter bare i aviser # En seriøs avis retter feilen og sier fra om den. # Var det med vilje?
4 # Hvilke setninger blander **fakta og mening**? # Den nye, altfor dyre parken åpnet på lørdag|Laget vant heldigvis 2–0 # Parken åpnet på lørdag klokka 12|Laget vant 2–0 på bortebane # «Altfor dyr» og «heldigvis» er meninger, mens resten kan sjekkes. # Let etter små ord som sier hva skribenten synes.
4 # Hvorfor kan **samme sak** få mange klikk uten å være viktig? # Folk klikker på det som er rart og spennende # Folk klikker bare på det som er viktigst|Viktige saker har ikke lov å ligge på nett|Klikk bestemmes av værmeldingen # Derfor må redaksjonen velge hva som er viktig, ikke bare hva som får klikk. # Hva frister mest å trykke på?
5 # Du skal **presentere** en nyhetssak for klassen. Hva er den beste rekkefølgen? # Hva som skjedde, hvem kildene er, og hva folk mener om det # Hva du mener, hva vennene dine mener, og så ingenting mer|Reklamen ved siden av, bildene og til slutt tittelen|Den siste setningen først og resten av saken baklengs # Skill tydelig mellom det som har skjedd, og det noen synes. # Hva må klassen vite før de kan forstå meningene?
5 # En nettside skriver bare **positive** saker om en by. Nederst står det: «Laget av byens turistkontor». Hva bør du tenke? # Siden vil få meg til å reise dit, så jeg sjekker flere kilder # Siden må være full av løgner, så alt der er galt|Siden er helt nøytral, siden den handler om en by|Siden kan ikke brukes til noe, for den har for mange bilder # Opplysningene kan være riktige, men ulempene er kanskje utelatt. # Hvem har laget den, og hva vil de?
5 # Hvilken test hjelper best når du ikke vet om noe er **fakta eller mening**? # Kan jeg tenke meg en måte å sjekke det på? # Er setningen lang eller kort?|Høres personen sikker ut når han sier det?|Er jeg enig i det som står der? # Folk kan høres sikre ut og likevel ta feil. Det avgjørende er om det kan undersøkes. # Hva kjennetegner fakta?`,
  M: `2 # Trykk på setningene som er **meninger**. # Butikken på hjørnet stengte i fjor.|Det er trist.|Nå er det 6 kilometer til nærmeste butikk.|Kommunen burde ha gjort noe. # 1,3 # «Trist» og «burde» viser hva skribenten synes. De andre setningene kan sjekkes. # Hvilke setninger kan du ikke måle eller sjekke?
3 # Trykk på setningene som er **fakta**. # Årets skoleball ble holdt på fredag.|Musikken var altfor høy.|130 elever kom.|Neste år bør det være en annen DJ.|Ballet sluttet klokka 22. # 0,2,4 # Dag, antall og klokkeslett kan sjekkes. «Altfor» og «bør» viser meninger. # Hvilke setninger har noe du kan sjekke?
3 # Teksten ligner på en nyhet. Trykk på setningene som **avslører** at det er reklame. # Mange barn mister votter om vinteren.|Nå har firmaet Vottevakt løsningen.|Med Vottevakt mister du aldri en vott igjen!|Det ble målt 12 minusgrader i natt.|Bestill innen fredag og få 30 prosent rabatt. # 1,2,4 # Reklamen nevner et firma, lover mye og ber deg bestille. # Hvilke setninger vil ha noe fra deg?
4 # Trykk på setningene som er **fakta**. # Kommunen brukte 40 millioner på den nye skolen.|Det er altfor mye penger.|Skolen har plass til 350 elever.|Elevene er heldige.|Den gamle skolen ble bygd i 1962. # 0,2,4 # Tall og årstall kan sjekkes i kommunens papirer. # Hva kan du slå opp?
5 # Trykk på setningene der skribenten viser hva hen **synes**, selv om det ser ut som fakta. # Møtet varte i tre timer.|Politikerne sløste bort en hel kveld.|Åtte personer tok ordet.|De stakkars innbyggerne må nå vente.|Saken kommer opp igjen i mars. # 1,3 # «Sløste bort» og «stakkars» er ord som dømmer. # Let etter ord som er positive eller negative.`,
  P: `1 # Reklame vil selge deg noe # Reklame skal bare fortelle nøytralt om verden
1 # En mening kan man være uenig i # En mening er alltid sann
2 # Reklame skal være merket # Reklame kan gjemmes så ingen skjønner det
2 # Alle kan sende inn et leserinnlegg # Bare journalister har lov til å skrive i avisen
3 # Mange «liker» betyr ikke at noe er sant # Det som har flest «liker», er alltid sant
3 # Seriøse aviser retter feil de har gjort # Seriøse aviser kan aldri gjøre feil
4 # En sann nyhet kan likevel ha en vinkel # Alt som er sant, er fortalt helt nøytralt
4 # Bilder kan være redigert eller laget av en datamaskin # Et bilde er alltid et sikkert bevis
5 # Det er lurt å lese flere kilder når en sak er omstridt # Det er nok å lese den kilden man er mest enig med`,
  B: `1 # fakta # noe som kan sjekkes og er sant
1 # annonse # reklame noen har betalt for
2 # ingress # kort tekst som sier det viktigste først
2 # kilde # der opplysningen kommer fra
2 # leserinnlegg # tekst der en leser sier meningen sin
3 # redaktør # den som bestemmer hva avisen skal trykke
3 # klikkagn # overskrift som lokker deg til å trykke
3 # annonsørinnhold # reklame som ligner på en vanlig artikkel
4 # vinkling # hvilken side av saken man velger å vise
4 # kildekritikk # å vurdere om man kan stole på noe
5 # falsk nyhet # oppdiktet sak laget for å lure`,
  K: `2 # Hvordan blir en nyhet til? Sett stegene i rekkefølge. # Noe skjer|Journalisten får et tips|Hun snakker med flere kilder|Hun skriver saken|Saken blir publisert # Kildene må sjekkes før saken skrives. # Hva må skje før hun kan skrive?
4 # Du ser en vill påstand på nett. Sett stegene i lurest rekkefølge. # Stopp og les hele innlegget|Se hvem som står bak|Søk etter det samme hos andre|Bestem om du tror på det # Først når du har sjekket, bør du bestemme deg og eventuelt dele. # Ikke bestem deg for tidlig.`,
  Y: `1 # «Det regnet i går» er [fakta|mening|reklame]. «Regn er kjipt» er en [mening|annonse|nyhet].
2 # I [ingressen|annonsen|bildet] står det viktigste kort. Resten står i [brødteksten|tittelen|reklamen].
3 # En journalist bør ha [flere|ingen] kilder, og den som får kritikk, skal få [svare|betale].
4 # Reklame som ligner på nyheter, kalles [annonsørinnhold|leserinnlegg|ingress] og skal være [merket|skjult].`,
  V: { Q: 4, C: 2.6 }
});

/* ============================== PENGER OG PÅVIRKNING ============================== */
const VARER6 = [["et par hodetelefoner", 5, 9], ["en ryggsekk", 4, 8], ["et brettspill", 3, 5], ["en fotball", 2, 4], ["et par sko", 6, 11], ["en hettegenser", 4, 6], ["et skateboard", 6, 10]];
const penge = {
  budsjett: (r, n) => { const inn = [["Ukepenger", r.hel(6, 12) * 20], ["Hundepass", r.hel(2, 8) * 25]], ut = [["Kino", r.hel(5, 7) * 20], ["Snop", r.hel(2, 6) * 10], ["Gave til en venn", r.hel(4, 6) * 20]], I = inn[0][1] + inn[1][1], U = ut[0][1] + ut[1][1] + ut[2][1]; if (I <= U) return penge.budsjett(r, n); const fig = F.tabell([["Mai", "Inn", "Ut"], ...inn.map(x => [x[0], x[1] + " kr", ""]), ...ut.map(x => [x[0], "", x[1] + " kr"])]), q = r.hel(0, 2), [sp, sv, los] = [["Hvor mye penger kommer **inn** i mai?", I, `${inn[0][1]} + ${inn[1][1]} = **${I} kr**.`], ["Hvor mye penger går **ut** i mai?", U, `${ut.map(x => x[1]).join(" + ")} = **${U} kr**.`], ["Hvor mye er det **igjen** når mai er over?", I - U, `Inn: ${I} kr. Ut: ${U} kr. ${I} − ${U} = **${I - U} kr**.`]][n < 3 ? r.hel(0, 1) : 2]; return { type: "tall", sp: "Her er budsjettet til Emil. " + sp, fig, svar: sv, enhet: "kr", hint: n < 3 ? "Bruk bare tallene i den ene kolonnen." : "Legg sammen hver kolonne først. Trekk så fra.", losning: los }; },
  spare: (r, n) => { const [v, a, b] = r.av(VARER6), uke = r.av([25, 40, 50, 60, 75]), u = r.hel(4, 10), p = uke * u; return n < 4 ? { type: "tall", sp: `Nora vil kjøpe ${v} til ${tall(p)} kr. Hun sparer ${uke} kr hver uke. Hvor mange uker tar det?`, svar: u, enhet: "uker", hint: `Hvor mange ganger går ${uke} i ${tall(p)}?`, losning: `${tall(p)} : ${uke} = **${u} uker**.` } : (() => { const har = uke * r.hel(1, 3), rest = p, tot = p + har; return { type: "tall", sp: `Nora vil kjøpe ${v} til ${tall(tot)} kr. Hun har ${har} kr fra før og sparer ${uke} kr hver uke. Hvor mange uker tar det?`, svar: u, enhet: "uker", hint: "Hvor mye mangler hun? Del det på det hun sparer i uka.", losning: `Hun mangler ${tall(tot)} − ${har} = ${tall(rest)} kr. ${tall(rest)} : ${uke} = **${u} uker**.` }; })(); },
  abonnement: (r, n) => { const m = r.av([49, 59, 69, 79, 89, 99, 109, 129]), navn = r.av(["musikk", "film og serier", "et spill", "ekstra lagringsplass"]); return { type: "tall", sp: `Et abonnement på ${navn} koster ${m} kr i måneden. Hvor mye koster det på **et år**?`, svar: m * 12, enhet: "kr", hint: "Det er 12 måneder i et år.", losning: `${m} · 12 = **${tall(m * 12)} kr**. Små beløp hver måned kan bli mye penger. Derfor skriver reklamen gjerne prisen per måned.` }; },
  tilbud: (r, n) => { const p = r.hel(4, 15) * 20, pr = r.av([10, 20, 25, 50]), ny1 = p - p * pr / 100; return ny1 % 1 ? penge.tilbud(r, n) : { type: "tall", sp: `En genser koster ${p} kr. Nå er det ${pr} % rabatt. Hva koster den?`, svar: ny1, enhet: "kr", hint: pr === 50 ? "50 % er halvparten." : pr === 25 ? "25 % er en firedel." : "Finn først 10 %.", losning: `${pr} % av ${p} kr er ${tall(p * pr / 100)} kr. ${p} − ${tall(p * pr / 100)} = **${tall(ny1)} kr**. Men det billigste er å la være å kjøpe det du ikke trenger!` }; },
  tre: (r, n) => { const p = r.hel(2, 12) * 10, t = 2 * p; return { type: "tall", sp: `Tilbud: «Ta 3, betal for 2!» Én sjampo koster ${p} kr. Mira trenger bare **én**. Hvor mye mer bruker hun hvis hun lar seg friste av tilbudet?`, svar: t - p, enhet: "kr", hint: "Hva betaler hun for én, og hva betaler hun for tilbudet?", losning: `Én koster ${p} kr. Tilbudet koster 2 · ${p} = ${t} kr. Hun bruker **${t - p} kr** mer. Tilbudet er bare bra hvis hun trenger alle tre.` }; },
  mynt: (r, n) => { const k = r.av([[49, 100], [99, 250], [29, 50], [149, 400]]), g = r.hel(2, 5); return { type: "tall", sp: `I et spill koster ${k[1]} gullmynter ${k[0]} kr. Jonas kjøper dette ${g} ganger. Hvor mange **ekte** kroner har han brukt?`, svar: k[0] * g, enhet: "kr", hint: "Se bort fra gullmyntene. Regn bare med kronene.", losning: `${g} · ${k[0]} = **${k[0] * g} kr**. Spillmynter gjør det lett å glemme at det er ekte penger.` }; }
};
Object.assign(FIG, {
  reklame6: () => F.kilde("⏰ BARE I DAG! Alle de kule har den allerede. Kjøp KRØLL-jakka nå, før det er for sent!", { slag: "reklame", tittel: "KRØLL-jakka: 1 299 kr", hvem: "Tenkt reklame" }),
  ror: () => F.sektor([["Mat og drikke", 25], ["Klær", 25], ["Spill og abonnement", 40], ["Sparing", 10]], { d: 0 })
});
lag({
  id: "sf6-okonomi", kap: "Undersøk, nyheter og penger", navn: "Penger, reklame og press", ikon: "💸", om: "Budsjett, sparing og triksene som skal få deg til å bruke mer.",
  forklar: () => [
    { t: "**Inntekt** er pengene som kommer inn, og **utgift** er pengene som går ut. Et **budsjett** er en plan for begge. Her er det 300 − 180 = 120 kr igjen. Går det mer ut enn inn, må du bruke mindre eller ta av det du har spart.", f: F.tabell([["Mai", "Inn", "Ut"], ["Ukepenger", "200 kr", ""], ["Hundepass", "100 kr", ""], ["Kino", "", "130 kr"], ["Sparing", "", "50 kr"], ["**Til sammen**", "300 kr", "180 kr"]]) },
    { t: "Reklame er laget for å få deg til å kjøpe. Den bruker faste **triks**: hastverk, rabatt, kjente folk og følelsen av at «alle andre» har det.", f: FIG.reklame6() },
    { t: "I **spill** og **apper** betaler du ofte med mynter eller diamanter. Da er det lett å glemme at det er ekte penger. Regn alltid om til kroner, og husk at små beløp blir store når de kommer ofte.", f: F.flyt(["29 kr i uka", "29 · 52 uker", "1 508 kr på et år"], { farger: ["gronn", "gul", "rod"] }) },
    { t: "Mange bilder i reklame og sosiale medier er **redigert** eller tatt med proff hjelp. Sammenligner du deg med dem, kan du få dårligere **selvbilde**. I Norge må reklame der en kropp er endret, merkes. Kroppen din er bra som den er.", f: kort([["🤳", "hundre bilder"], "→", ["✨", "ett blir valgt og endret"]]) },
    { t: "Triks før du kjøper: **Trenger** jeg det, eller **ønsker** jeg det? Har jeg råd? Vent til i morgen, og se om du fortsatt vil ha det. Da taper hastverks-trikset!", f: F.flyt(["Trenger jeg det?", "Har jeg råd?", "Finnes det brukt eller billigere?", "Vent en dag", "Så bestemmer jeg"], { farger: ["rod", "oransje", "gul", "bla", "gronn"] }) },
    { t: "En vanlig feil er å tro at man **sparer** når noe er på salg. Kjøper du noe du ikke trenger til halv pris, har du ikke spart. Du har brukt halve prisen for mye! Handler du på nett, har du vanligvis 14 dagers **angrerett**.", f: kort([["🏷️", "−50 %"], "→", ["🤔", "trenger jeg det?"]]) }
  ],
  X: [[1.6, 1, 4, penge.budsjett], [1.2, 2, 5, penge.spare], [1.1, 3, 5, penge.abonnement], [1, 4, 5, penge.tilbud], [1, 4, 5, penge.tre], [1, 2, 4, penge.mynt]],
  C: [
    { f: () => F.kilde("⏰ BARE I DAG! Alle de kule har den allerede. Kjøp KRØLL-jakka nå, før det er for sent!", { slag: "reklame", tittel: "KRØLL-jakka: 1 299 kr", hvem: "Tenkt reklame" }), q: `1 # Hva vil den som har laget reklamen? # At du skal kjøpe jakka # At du skal slippe å fryse|At du skal bli kjent med flere|At du skal spare penger # Reklame er laget for å selge. # Hvem får pengene?
2 # Hvilket triks er «BARE I DAG»? # Hastverk # Rabatt|Kjendis|Gratis prøve # Når du tror at du har dårlig tid, tenker du mindre. # Hva skjer hvis du venter til i morgen?
3 # Hva prøver «Alle de kule har den allerede» å få deg til å føle? # At du er utenfor uten jakka # At jakka er varm og god|At jakka er billigere enn andre|At du har nok klær fra før # Det kalles kjøpepress. Vennskap handler ikke om hva slags jakke man har. # Hva blir du redd for når du leser det?
4 # Hvilken opplysning **mangler**, som hadde vært nyttig? # Hva jakka er laget av, og hvor varm den er # At du bør kjøpe den fort|At den er veldig populær|At den koster 1 299 kr # Reklame forteller ofte lite om det du trenger for å velge klokt. # Hva ville du spurt om i butikken?
5 # Hvordan kunne reklamen vært skrevet **uten** press? # «Vanntett jakke i resirkulert stoff. 1 299 kr. Finnes i fem størrelser.» # «Er du redd for å se dum ut? Da må du ha KRØLL!»|«Siste sjanse! Vennene dine har alt bestilt!»|«Uten KRØLL er du ingen. Kjøp nå, og bli noen!» # Da får du opplysninger og kan bestemme selv. # Hvilken tekst gir fakta?` },
    { f: () => F.kilde("Hei alle sammen! 💛 Dere spør alltid hvordan jeg får så fin hud. Hemmeligheten er kremen fra Duggrosa. Bruk koden LINN10 og få 10 % rabatt!", { slag: "post", hvem: "Tenkt innlegg fra influenseren Linn, 80 000 følgere" }), q: `2 # Hva kan rabattkoden bety? # At Linn tjener penger når noen bruker den # At Linn har laget kremen på kjøkkenet|At kremen er gratis for alle|At huden blir 10 % finere # Innlegget skulle vært tydelig merket som reklame. # Hvem lager slike koder, og hvorfor?
3 # Hvorfor bruker firmaer **influensere**? # Følgerne kjenner seg igjen og stoler på dem # Influensere kan mer om hud enn leger|Det er forbudt å lage annen reklame|Da slipper firmaet å selge varen # Det føles som et råd fra en venn, men det er betalt. # Hvem stoler du mest på, en plakat eller en du «kjenner»?
4 # Hva kan være **andre** grunner til at Linn har fin hud på bildet? # Godt lys og et filter|Hun har valgt det beste av mange bilder # At hun har 80 000 følgere|At hun har en rabattkode # Vi ser bare det hun har valgt å vise. # Hva kan man gjøre med et bilde?
5 # En venninne sier: «Jeg må ha kremen, ellers blir jeg stygg.» Hva er et godt svar? # «Den reklamen vil få deg til å tenke det. Du er fin som du er.» # «Ja, kjøp den fort, før koden slutter å virke.»|«Kjøp to, så er du på den sikre siden.»|«Da må du slutte å ta bilder av deg selv.» # Reklame kan lage et problem du ikke hadde, for så å selge løsningen. # Hva ville gjort venninnen tryggere?` }
  ],
  Q: `1 # Hva er et **budsjett**? # En plan for penger inn og ut # En stor pengeseddel|En butikk med billige varer|Penger du har glemt i lomma # Med et budsjett vet du hva du har råd til. # Man lager det før man bruker pengene.
1 # Hva er en **inntekt**? # Penger som kommer inn # Penger som går ut|Penger du skylder|Penger som er borte # Ukepenger, gaver og lønn er inntekter. # Hør på første del av ordet.
1 # Hva er en **utgift**? # Noe du må betale # Noe du får betalt|Noe du finner|Noe du sparer # Mat, klær og busskort er utgifter. # Hør på første del av ordet.
1 # Hva betyr det å **spare**? # Å legge penger til side til senere # Å bruke alt med en gang|Å låne av en venn|Å kjøpe på salg # Mange sparer til noe bestemt, og noen sparer til uforutsette ting. # Hva gjør man med en sparegris?
1 # Hva må du alltid gjøre når du **låner** penger? # Betale dem tilbake # Bruke dem på godteri|Glemme dem|Gi dem videre # Låner du i banken, må du også betale renter. # Hva forventer den du låner av?
2 # Hva er **renter** på et lån? # Det du betaler for å få låne # En gave fra banken|Pengene du får til bursdagen|En rabatt på varer # Låner du 1 000 kr, må du betale tilbake mer enn 1 000 kr. # Banken vil tjene noe på å låne ut.
2 # Hvor mye av pengene går til **sparing**, ifølge diagrammet? # 10 % # 25 %|40 %|90 % # Sparing er den minste delen. # Finn fargen for sparing. # ror
2 # Hva bruker personen **mest** penger på? # Spill og abonnement # Klær|Mat og drikke|Sparing # 40 % er nesten halvparten av pengene. # Finn den største delen. # ror
2 # Hva er noe du **trenger**, ikke bare ønsker deg? # Vintersko når de gamle er for små # Et nytt skall til mobilen|Flere mynter i et spill|En genser i årets farge # Det vi trenger, er for eksempel mat, bolig, klær, skole og helse. # Hva kan du ikke klare deg uten?
2 # Hvorfor slutter mange priser på **9**, som 99 kr? # Det ser billigere ut enn 100 kr # Det er lettere å regne med|Butikken har ikke nok enkroner|Loven sier at det må være slik # Forskjellen er bare én krone, men hodet legger mest merke til det første sifferet. # Hva legger du merke til først?
3 # Hvorfor plasserer butikker godteri ved **kassa**? # Mens du venter, er det lett å la seg friste # Der er det kaldest i hele butikken|Godteri må betales før andre varer|Der kan ingen barn se det # Mange kjøper noe de ikke hadde planlagt. En handleliste hjelper. # Hva gjør du mens du står i kø?
3 # Hvorfor er **små kjøp i spill** lett å miste oversikten over? # Hvert kjøp er lite, og du ser ikke ekte penger # Spill sier alltid fra når du har brukt for mye|Kjøpene er gratis inntil du fyller 18 år|Pengene kommer tilbake når du taper # Skriv ned hva du bruker, eller avtal en grense med en voksen. # Hva er forskjellen på en seddel og en digital mynt?
3 # Hva er **angrerett**? # Du kan sende tilbake det du kjøpte på nett # Du kan be om unnskyldning i butikken|Du kan angre på lekser du har gjort|Du kan ta varer uten å betale # Fristen er vanligvis 14 dager etter at du fikk varen. I en vanlig butikk er det butikken som bestemmer om du får bytte. # Det gjelder mest når du ikke har sett varen på ordentlig.
3 # Hvordan kan **retusjerte bilder** virke på oss? # Vi kan bli misfornøyde med helt vanlige kropper # Vi får vite hvordan alle ser ut i virkeligheten|Vi blir flinkere til å ta bilder i svakt lys|Vi slutter å sammenligne oss med andre # Derfor må reklame med endrede kropper merkes i Norge. Er du ofte lei deg for utseendet, så snakk med en voksen du stoler på eller helsesykepleier. # Hva sammenligner vi oss med?
3 # Hvorfor er det lurt å ha litt penger i **reserve**? # Noe kan gå i stykker når du minst venter det # Banken krever at alle har penger til overs|Da får du alltid mer i ukepenger|Penger blir borte hvis du ikke har reserve # Voksne kaller det en buffer. Den gjør at man slipper å låne. # Hva skjer hvis sykkelen punkterer?
3 # Hva mener vi med **kjøpepress**? # Følelsen av at du må ha noe for å passe inn # Når det er lang kø i butikken før jul|Når prisen på en vare går opp|En maskin som presser epler til saft # Presset kan komme fra reklame, venner og sosiale medier. # Hvor kommer følelsen fra?
4 # En jakke til 1 500 kr varer i fem vintre. En til 600 kr varer i én. Hva er billigst **per vinter**? # Jakka til 1 500 kr # Jakka til 600 kr|De koster like mye per vinter|Det går ikke an å regne ut # 1 500 : 5 = 300 kr per vinter, mot 600 kr. Den dyreste er billigst i lengden, og bedre for miljøet. # Del prisen på antall vintre.
4 # Sara har 300 kr i måneden. Hun bruker 40 % på spill. Hun vil spare til sykkel. Hva har **mest** å si? # Å bruke mindre på spill # Å slutte å spise matpakke|Å bytte bank|Å kjøpe sykkelhjelmen først # Det hjelper mest å kutte der det går mest penger. 40 % av 300 kr er 120 kr. # Hvor går det mest penger?
4 # Et spill er **gratis** å laste ned. Hvordan kan selskapet likevel tjene penger? # Reklame og kjøp inne i spillet|Opplysninger om dem som spiller # Ved å betale spillerne|Ved å gi bort alt gratis # Når noe er gratis, er det ofte oppmerksomheten eller opplysningene dine som er betalingen. # Hva dukker opp mens man spiller?
4 # Venninnene til Lea har dyre vannflasker, og Lea vil ha en. Hun har en flaske som virker. Hva er grunnen til at hun vil ha den nye? # Hun vil passe inn # Hun er tørst|Den gamle lekker|Hun må ha den på skolen # Det er lov å ønske seg ting. Men det er lurt å vite hvorfor man gjør det. # Trenger hun den?
4 # Hvorfor er det dyrt å kjøpe på **avbetaling**, litt hver måned? # Renter og gebyrer kommer i tillegg # Varen blir dårligere for hver måned|Butikken glemmer hva du skylder|Du får varen først når alt er betalt # Legg alltid sammen alle betalingene før du bestemmer deg. # Hva må du betale utenom prisen?
5 # To venner lager budsjett. Per setter av til sparing **først**, Kim sparer det som er **til overs**. Hvem får trolig spart mest? # Per, for da er pengene lagt til side før de frister # Kim, for da vet han helt sikkert at det blir noe igjen|De sparer alltid nøyaktig like mye|Ingen, for det går ikke an å spare små beløp # Det er lett å bruke det som ligger på kontoen. # Hva skjer ofte med penger som er «til overs»?
5 # En klasse diskuterer: «Bør reklame rettet mot barn være forbudt?» Hvilket argument er **FOR** et forbud? # Barn forstår ikke alltid at det er reklame # Reklame gjør at noen tjenester er gratis|Barn må lære seg å møte reklame|Bedrifter må få fortelle om varene sine # De tre andre er argumenter mot. Mye reklame rettet mot barn er alt forbudt i Norge, for eksempel på TV. # Finn det som beskytter barn.
5 # Alle i klassen bruker ulike summer på klær. Hvordan kan klassen **sammen** gjøre kjøpepresset mindre? # Avtale å ikke kommentere hva klærne koster|Ha byttedag der alle kan bytte klær # Kåre den som er finest kledd hver uke|Le av dem som bruker det samme ofte # Når noen starter, er det lettere for alle andre. # Hva gjør at alle kan føle seg vel?
5 # Olav har 500 kr. Han kjøper en vare til 400 kr som egentlig kostet 800 kr. Han sier at han har **spart** 400 kr. Hva er mest riktig? # Han har brukt 400 kr og har 100 kr igjen # Han har spart 400 kr og har 900 kr igjen|Han har tjent 400 kr på handelen|Han har fortsatt 500 kr, siden det var salg # Han sparte bare hvis han uansett skulle kjøpt varen til full pris. # Hvor mye er det i lommeboka nå?`,
  P: `1 # Reklame er laget for å få deg til å kjøpe # Reklame er laget for at du skal spare
1 # Et lån må betales tilbake # Et lån er en gave
2 # Små beløp blir store når de kommer ofte # Små beløp betyr aldri noe
2 # Et salg er bare bra hvis du trenger varen # Du sparer alltid penger når du kjøper på salg
3 # Influensere kan få betalt for å anbefale noe # Influensere anbefaler bare ting de har kjøpt selv
3 # Mange bilder i reklame er redigert # Bilder i reklame viser alltid virkeligheten
4 # Billigst nå er ikke alltid billigst i lengden # Den billigste varen er alltid det beste kjøpet
4 # Gratis spill kan tjene penger på reklame og kjøp # Gratis spill tjener aldri penger
5 # Selvbildet kan påvirkes av reklame, også når vi vet at det er reklame # Reklame påvirker bare dem som er små`,
  B: `1 # budsjett # plan for penger inn og ut
1 # rabatt # avslag i prisen
1 # utgift # penger du må betale
2 # renter # det man betaler for å låne penger
2 # forbruk # det vi kjøper og bruker
2 # gjeld # penger man skylder noen
3 # angrerett # retten til å sende tilbake noe kjøpt på nett
3 # influenser # en med mange følgere som kan påvirke dem
3 # selvbilde # hva du tenker om deg selv
4 # kjøpepress # følelsen av at du må ha noe for å passe inn
4 # retusjert # et bilde som er endret i etterkant
5 # målgruppe # de som reklamen er laget for`,
  K: `3 # Hva fører til hva? Sett det første øverst. # Et firma vil selge mer|Det betaler en influenser|Følgerne ser et innlegg|Noen får lyst på varen|Noen kjøper den # Slik går pengene rundt, og de kommer til slutt fra følgerne. # Hvem starter?
2 # Du vil spare til noe. Sett stegene i en lur rekkefølge. # Finn ut hva det koster|Regn ut hvor mye du kan spare i uka|Legg pengene til side hver uke|Kjøp varen når du har nok # Når du vet prisen, kan du regne ut hvor lang tid det tar. # Hva må du vite først?`,
  Y: `1 # Penger som kommer inn, er [inntekter|utgifter|lån]. Penger som går ut, er [utgifter|inntekter|gaver].
2 # Skriver reklamen «bare i dag», prøver den å skape [hastverk|vennskap|sparing].
3 # Et bilde som er endret, er [retusjert|budsjettert]. Det kan gjøre [selvbildet|været] dårligere.
4 # Går det mer penger ut enn inn, får du [underskudd|overskudd] og må [bruke mindre|bruke mer].`,
  S: [
    { n: [1, 3], sp: "Er det noe man trenger, eller noe man ønsker seg?", k: ["Trenger", "Ønsker"], t: `0 # Mat
0 # Et sted å bo
0 # Varme klær om vinteren
0 # Medisin når man er syk
0 # Vann
0 # Tannbørste
1 # Ny spillkonsoll
1 # Godteri
1 # Merkeklær
1 # Flere mynter i et spill
1 # Kinobillett
1 # Et sjette par joggesko`, hint: "Kan man klare seg uten?" },
    { n: [2, 5], sp: "Hvilket triks bruker reklamen?", k: ["Hastverk", "Alle andre har det", "En kjent person"], t: `0 # «Bare tre igjen!»
0 # «Tilbudet slutter ved midnatt!»
0 # «Skynd deg, før det er for sent!»
0 # «Siste sjanse!»
1 # «Klassens nye favoritt!»
1 # «Bli med, du også. Alle er her!»
1 # «Over en million har kjøpt den!»
1 # «Ikke bli den eneste uten!»
2 # «Håndballstjernen spiser vår yoghurt.»
2 # «Slik får du håret til artisten.»
2 # «Skuespillerens egen favorittsko.»`, hint: "Hva skal du føle: at det haster, at du er utenfor, eller at du vil ligne på noen?" },
    { n: [3, 5], sp: "Hjelper dette deg å bruke mindre, eller får det deg til å bruke mer?", k: ["Bruke mindre", "Bruke mer"], t: `0 # Skrive handleliste
0 # Vente en dag før du kjøper
0 # Slå av varsler fra butikker
0 # Kjøpe brukt eller låne
0 # Bestemme en grense for måneden
1 # Lagre bankkortet i appen
1 # Handle når du er sulten
1 # Bruke tid på nettbutikker når du kjeder deg
1 # Ta tre når du trenger én
1 # Følge mange som viser fram kjøpene sine`, hint: "Blir det lettere eller vanskeligere å kjøpe uten å tenke?" }
  ],
  V: { Q: 4.4 }
});

/* ============================== LIKEVERD ============================== */
const HJELP6 = "Snakk med en trygg voksen, helsesykepleier eller Alarmtelefonen for barn og unge, 116 111.";
const SITU = R(`0 # En dyktig spiller får ikke være kaptein, bare fordi hun er jente. # Hun blir behandlet dårligere på grunn av kjønn.
0 # En familie får ikke leie leiligheten, bare fordi de har et utenlandsk navn. # De blir behandlet dårligere på grunn av bakgrunnen sin.
0 # En gutt i rullestol får beskjed om at han ikke kan bli med på klasseturen. # Turen kunne vært lagt opp så alle kunne være med.
0 # En søker får ikke jobben, bare fordi hun går med hijab. # Religion skal ikke avgjøre hvem som får en jobb.
0 # To menn får ikke bestille hotellrom sammen, fordi de er kjærester. # Hvem man er glad i, skal ikke avgjøre hvordan man blir behandlet.
0 # En butikk lar en gruppe ungdommer vente ute, bare fordi de snakker samisk. # Språk og bakgrunn er ingen grunn til å behandle noen dårligere.
0 # En mann på 60 får ikke være med på kurset, for sjefen vil bare ha unge. # Han blir behandlet dårligere på grunn av alderen.
1 # Elever med dysleksi får lengre tid på prøven. # Da får alle vist hva de kan.
1 # Skolen bygger rampe ved siden av trappa. # Da kan alle komme inn.
1 # En elev som er ny i Norge, får ekstra norsktimer. # Da kan eleven følge med i de andre fagene.
1 # Filmen på skolen har teksting for en elev som hører dårlig. # Da kan også den eleven følge med.
1 # Den som ikke spiser svin, får en annen pølse på festen. # Da kan alle være med og spise.
1 # En elev som ser dårlig, får sitte foran i klasserommet. # Da får eleven like god mulighet til å lære.
1 # Svømmebassenget har egne tider for babyer og foreldre. # Alle andre har også tider som passer dem.
2 # Per sier at alle fra nabobyen er late. # Han dømmer en hel by uten å kjenne folk der.
2 # Lina tror at jenter ikke kan reparere sykler. # Hun dømmer alle jenter, enda hver jente er forskjellig.
2 # Noen sier at gamle folk ikke forstår data. # Mange eldre er flinke med data.
2 # Emil tror at gutter ikke kan passe små barn. # Han dømmer alle gutter, enda mange er flinke med barn.
2 # Mor til Ola tror at alle ungdommer bråker. # Hun dømmer alle ungdommer ut fra noen få.`).map(([k, t, h]) => [t, +k, h]);
const VKAT = ["Diskriminering", "Rettferdig tilpasning", "Fordom"], VHINT = "Diskriminering er en handling som gir noen det dårligere. Tilpasning gjør at flere kan være med. En fordom er noe man tror om en gruppe.";
const verd = {
  situ: (r, n) => { const x = r.av(SITU); return { type: "valg", sp: `Hva er dette et eksempel på?\n\n«${x[0]}»`, valg: VKAT, svar: VKAT[x[1]], hint: VHINT, losning: `**${VKAT[x[1]]}.** ${x[2]}` }; },
  kurv: (r, n) => { const tre = n > 3, l = [0, 1, ...(tre ? [2] : [])].flatMap(k => r.trekk(SITU.filter(x => x[1] === k), 2)); return { type: "sorter", sp: tre ? "Er det diskriminering, rettferdig tilpasning eller en fordom?" : "Er det diskriminering, eller er det rettferdig tilpasning?", kurver: VKAT.slice(0, tre ? 3 : 2), ting: r.bland(l).map(x => [x[0], x[1]]), hint: tre ? VHINT : "Spør: Får noen det dårligere uten god grunn, eller får flere være med?", losning: l.map(x => `«${x[0]}» ${x[2]}`).join("\n") }; },
  tall: (r, n) => { const l = [[1961, 9], [1981, 26], [2001, 36], [2021, 45]], fig = F.soyler(l.map(([a, p]) => [String(a), p]), { enhet: "% kvinner på Stortinget", d: 0 }), i = r.hel(0, 2), j = r.hel(i + 1, 3); return r.sjanse(.5) ? { type: "tall", sp: `Tabellen viser omtrent hvor stor del av Stortinget som var kvinner etter fire valg. Hvor mange prosentpoeng økte andelen fra ${l[i][0]} til ${l[j][0]}?`, fig: F.tabell([["Valgår", "Kvinner"], ...l.map(([a, p]) => [String(a), "ca. " + p + " %"])]), svar: l[j][1] - l[i][1], enhet: "prosentpoeng", hint: "Finn de to tallene, og trekk det minste fra det største.", losning: `${l[j][1]} − ${l[i][1]} = **${l[j][1] - l[i][1]}** prosentpoeng.` } : { type: "valg", sp: `Omtrent hvor stor del av Stortinget var kvinner etter valget i **${l[j][0]}**?`, fig, svar: `${l[j][1]} %`, feil: l.filter((_, k) => k !== j).map(x => x[1] + " %"), hint: "Finn årstallet under søylen, og les av høyden.", losning: `Søylen for ${l[j][0]} viser omtrent **${l[j][1]} %**. Halvparten ville vært 50 %.` }; }
};
Object.assign(FIG, {
  likt: () => F.svg(420, 176, [0, 1].map(k => { const x0 = k * 214; return `<rect x="${x0 + 4}" y="6" width="198" height="164" rx="12" fill="${FARGE[["oransje", "gronn"][k]]}" opacity=".12"/><path d="M${x0 + 14} 132H${x0 + 192}" stroke="var(--ink)" stroke-width="3"/>` + [[44, 54], [100, 38], [158, 22]].map(([x, h], i) => { const kasse = k ? [0, 16, 32][i] : 16, y = 132 - kasse; return (kasse ? `<rect x="${x0 + x - 20}" y="${y}" width="40" height="${kasse}" fill="${FARGE.brun}" opacity=".7" stroke="var(--ink)" stroke-width="1.500"/>` : "") + `<circle cx="${x0 + x}" cy="${y - h - 10}" r="10" fill="${FARGE[["bla", "lilla", "rosa"][i]]}"/><rect x="${x0 + x - 9}" y="${y - h}" width="18" height="${h}" rx="7" fill="${FARGE[["bla", "lilla", "rosa"][i]]}"/>`; }).join("") + `<path d="M${x0 + 14} 80H${x0 + 192}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="7 5"/>` + F.tx(x0 + 103, 158, ["Helt likt til alle", "Etter behov"][k], { s: 16 }); }).join(""), { alt: "To bilder med tre personer av ulik høyde ved en mur. Til venstre får alle like høye kasser, og den laveste ser ikke over. Til høyre får hver den kassen som trengs, og alle ser over." }),
  kvinner: () => F.soyler([["1961", 9], ["1981", 26], ["2001", 36], ["2021", 45]], { enhet: "% kvinner på Stortinget", d: 0 })
});
lag({
  id: "sf6-likeverd", kap: "Like mye verdt", navn: "Likeverd og fordommer", ikon: "🤝", om: "Hva likeverd betyr, hva fordommer gjør, og hva vi kan gjøre med dem.",
  forklar: () => [
    { t: "**Likeverd** betyr at alle mennesker er like mye verdt, uansett kjønn, hudfarge, religion, alder, kropp eller hvem de er glad i. Vi er ulike, men ingen er mer verdt enn andre.", f: F.brikker(["Alle er ulike", "Alle er like mye verdt"], { s: 22 }) },
    { t: "**Likestilling** betyr at alle skal ha de samme rettighetene og mulighetene. Noen ganger må folk få **ulik** hjelp for å få **like** muligheter. Til høyre kan alle se over muren.", f: FIG.likt() },
    { t: "En **fordom** er en mening om noen du ikke kjenner, bare fordi de hører til en gruppe. Blir noen behandlet dårligere på grunn av det, er det **diskriminering**.", f: F.flyt(["Fordom: en tanke", "Ord og vitser", "Diskriminering: en handling"], { farger: ["gul", "oransje", "rod"] }) },
    { t: "**Rasisme** er å behandle eller omtale noen som mindre verdt på grunn av hudfarge, opphav eller kultur. Hat mot jøder kalles **antisemittisme**, og hat mot samer kalles **samehets**. Diskriminering er forbudt i Norge.", f: F.kilde("Alle er like for loven. Intet menneske må utsettes for usaklig eller uforholdsmessig forskjellsbehandling.", { slag: "lov", tittel: "Grunnloven § 98" }) },
    { t: "I et **demokrati** skal alle kunne delta. Hvis noen blir stengt ute eller ikke tør å si hva de mener, mister alle gode ideer, og avgjørelsene blir mindre rettferdige.", f: FIG.kvinner() },
    { t: "Triks: Bytt ut «sånne folk er …» med «jeg kjenner én som …». Da merker du hvor lite du vet om gruppen. En vanlig feil er å tro at det bare er en spøk når andre blir såret. Opplever du noe vondt, er det aldri din skyld. " + HJELP6, f: kort([["👂", "lytt"], ["🗣️", "si fra"], ["🧑‍🏫", "hent en voksen"]]) }
  ],
  X: [[1.6, 1, 3, verd.situ], [1.6, 2, 5, verd.kurv], [1.1, 2, 4, verd.tall]],
  C: [
    { f: FIG.likt, q: `2 # Alle på bildet til venstre får like høye kasser. Hva er problemet? # Den laveste ser fortsatt ikke over # Kassene er altfor tunge til å bæres|Ingen av de tre kan se over muren|Det er for få kasser til alle tre # Helt lik behandling ga ikke like muligheter. # Se hvem som er under den stiplede streken.
3 # Hva viser de to bildene til **sammen**? # Lik behandling gir ikke alltid like muligheter # Det er mest rettferdig at alle får det samme|Den som er høyest, trenger mest hjelp|Alle må ha nøyaktig like mange kasser hver # Rettferdig kan bety at hver får det han eller hun trenger. # Sammenlign hvem som ser over.
5 # Hva ligner mest på bildet til **høyre**? # Den som ser dårlig, får bok med stor skrift # Alle får en bok med liten skrift, uansett syn|Den som ser dårlig, slipper å være med|Bare de som ser godt, får låne boka # Hjelpen passer til det hver enkelt trenger, og alle får lese. # Hvor får alle være med?` },
    { f: () => F.kilde("Vi var fire på laget som hadde familie fra andre land. Da vi vant, sa noen på nettet at vi ikke var «ordentlig norske». Jeg ble lei meg. Men dagen etter hang det en plakat i garderoben: «Vi er ETT lag». Alle hadde skrevet under.", { slag: "dagbok", hvem: "Tenkt tekst av Amir, 12 år" }), q: `2 # Hva er **fordommen** i teksten? # At familie fra andre land gjør deg mindre norsk # At laget hadde vunnet kampen fordi de var heldige|At plakater bare hører til i klasserommet|At alle på laget må skrive under # Man kan være norsk og ha familie fra hele verden. # Hva skrev noen på nettet?
3 # Hvorfor betydde **plakaten** så mye? # Amir så at laget sto sammen med ham # Den gjorde at laget vant neste kamp|Den var pynt i en kjedelig garderobe|Den viste hvem som var best på laget # Når flere sier fra, blir den som er utsatt, mindre alene. # Hvem hadde skrevet under?
4 # Hva kan en trener i tillegg gjøre? # Si tydelig fra at laget ikke godtar slike kommentarer|Spørre Amir hvordan han har det # Be Amir om å slutte å lese på nett|Si at det er best å glemme det # Ansvaret ligger hos dem som skriver stygt, og hos de voksne, ikke hos Amir. # Hva hjelper den som er utsatt, uten å gi ham ansvaret?` },
    { f: () => F.kilde("Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter.", { slag: "lov", tittel: "Verdenserklæringen om menneskerettigheter, artikkel 1", naar: "1948" }), q: `2 # Hvilket ord passer best til det teksten sier? # Likeverd # Konkurranse|Fordom|Flertall # «Samme menneskeverd» betyr at alle er like mye verdt. # Hvilket ord har «verd» i seg?
4 # Hvorfor er det viktig at det står **alle** mennesker? # Da kan ingen si at en gruppe er mindre verdt # Da slipper landene å lage sine egne lover|Da må alle mennesker være enige om alt|Da blir teksten lettere å lære utenat # Erklæringen ble skrevet etter andre verdenskrig, der noen grupper ble behandlet som om de ikke var mennesker. # Hva ville skjedd hvis det sto «noen»?` }
  ],
  Q: `1 # Hva betyr **likeverd**? # Alle er like mye verdt # Alle er helt like|Alle tjener like mye|Alle er enige # Vi kan være ulike og likevel like mye verdt. # Del ordet i to.
1 # Hva er en **fordom**? # En mening om noen du ikke kjenner # En regel som står i en norsk lov|En dom fra en dommer i retten|Et godt råd fra en god venn # Man dømmer før man vet. # Hør på ordet: «for» og «dom».
1 # Hva er det **motsatte** av å stenge ute? # Å inkludere # Å overse|Å diskriminere|Å rangere # Å inkludere er å la andre være med. # Hvilket ord betyr å ta med?
1 # Hva betyr det å **respektere** noen som er annerledes enn deg? # Behandle dem godt selv om dere er ulike # Bli helt enig med dem i alt de sier og gjør|Gjøre alt akkurat på samme måte som dem|Holde seg unna dem så godt man kan # Du trenger ikke være enig for å vise respekt. # Hvordan vil du selv bli møtt?
1 # Hva er nummeret til **Alarmtelefonen for barn og unge**? # 116 111 # 110~110 er brannvesenet.|112~112 er politiet.|113~113 er ambulanse. # Den er åpen hele døgnet, og det er gratis å ringe. Du kan også snakke med en voksen du stoler på eller helsesykepleier. # Numrene med tre sifre går til brann, politi og ambulanse.
2 # Hva er **diskriminering**? # Å behandle noen dårligere uten god grunn # Å være uenig med noen i en diskusjon om noe|Å tape en konkurranse mot noen|Å ha en annen mening enn alle de andre # For eksempel på grunn av kjønn, hudfarge, religion eller funksjonsnedsettelse. # Er det en tanke eller en handling?
2 # Hva er **likestilling**? # Like rettigheter og muligheter for alle # At alle må ha den samme jobben og lønna|At alle må kle seg på samme måte hver dag|At den eldste alltid får bestemme # Ofte brukes ordet om kvinner og menn, men det gjelder alle. # Hva får du lov til, og hvilke sjanser får du?
2 # Hva kalles hat eller fordommer mot **jøder**? # Antisemittisme # Demokrati|Likestilling|Integrering # Antisemittisme er en form for rasisme som har gjort stor skade i historien. # Første del av ordet betyr «mot».
2 # Hva kalles hat og stygge ytringer mot **samer**? # Samehets # Fornorsking~Fornorsking var da staten ville at samer skulle slutte å bruke samisk språk og kultur.|Sametinget|Mangfold # Samene er et urfolk i Norge, og de har de samme rettighetene som alle andre. # Hvilket ord handler om noe vondt?
2 # Hva gjør **Likestillings- og diskrimineringsombudet**? # Gir råd til folk som er blitt diskriminert # Bestemmer hvem som skal sitte på Stortinget|Dømmer folk til fengsel når de gjør noe galt|Skriver lærebøker for grunnskolen # Ombudet hjelper folk å forstå rettighetene sine. Diskrimineringsnemnda kan avgjøre om loven er brutt. # Navnet sier hva de arbeider med.
3 # Hvorfor er fordommer **farlige** for et demokrati? # Noen kan bli stengt ute og ikke bli hørt # Da blir det for mange som stemmer|Da blir alle altfor enige med hverandre|Da må Stortinget flytte til en annen by # Demokrati betyr at alle skal kunne delta. # Hva skjer hvis noen ikke tør å si noe?
3 # «Jenter er dårlige i sjakk.» Hvorfor er dette en fordom? # Det sier noe om alle jenter uten å vite noe om hver enkelt # Det er lov å spille sjakk både hjemme og på skolen|Det handler om et spill som er flere hundre år gammelt|Det er sagt av en som aldri har vunnet i sjakk # Hver jente er forskjellig, akkurat som hver gutt. # Hvor mange snakker setningen om?
3 # Hva er best å gjøre når du **angrer** på noe sårende du har sagt? # Si unnskyld og ikke gjøre det igjen # Si at den andre må tåle en spøk|Vente til den andre har glemt det|Si at andre har sagt verre ting # Alle kan gjøre feil. Det viktige er å ta ansvar for det. # Hva ville du ønsket hvis det var deg?
3 # Hvorfor kan **vitser** om en gruppe gjøre skade? # Fordommen blir gjentatt til den virker vanlig # Alle vitser er forbudt ifølge norsk lov|Folk blir flinkere til å fortelle vitser|Ingen forstår vitser som handler om folk # Den som er i gruppen, må høre det samme om og om igjen. # Hva skjer når noe blir sagt mange ganger?
3 # Hvorfor får noen elever **ekstra tid** på prøver? # Så alle får vist hva de kan # Så de skal få bedre karakter enn andre|Fordi de har vært flinke i timen|Fordi læreren liker dem best # Det er en tilpasning, ikke en fordel. # Hva er prøven til for?
3 # Hva kan skolen gjøre for at **alle** skal kunne delta i elevrådet? # Ha møtene i et rom der også rullestol kommer inn # Bare velge de elevene som får best karakterer|La de eldste elevene bestemme hvem som får være med|Holde møtene hemmelige for noen klasser # Hindringer kan være trapper, språk eller tidspunkt. Fjerner vi dem, kan flere delta. # Hva kan stenge noen ute?
4 # I 1961 var omtrent 9 % av Stortinget kvinner, i 2021 omtrent 45 %. Hva er en sannsynlig **årsak**? # Flere kvinner ble satt opp på partienes lister|Synet på hva kvinner kan gjøre, endret seg # Menn fikk ikke lov til å stille til valg|Kvinner fikk stemmerett først i 1981 # Kvinner har hatt stemmerett siden 1913. Det tok likevel lang tid før de ble valgt inn. # Hva må skje for at noen skal bli valgt? # kvinner
4 # En skole har regelen: «Bare norsk mat i matboksen.» Hvorfor er regelen **urettferdig**? # Noen kan føle at maten hjemmefra er feil # Den gjør at alle må spise mye mer enn før|Den er bra, for da får alle lik matboks|Den er lett å følge for alle familier # En regel som er lik for alle, kan likevel ramme noen hardere enn andre. # Hvem rammer regelen?
4 # Hva er forskjellen på en **stereotypi** og en **fordom**? # Stereotypien er et forenklet bilde, fordommen er å dømme noen etter det # Stereotypien er alltid sann, fordommen er alltid usann|Stereotypien handler om dyr, fordommen handler om mennesker|Det finnes ingen fordommer i land som er demokratier # Stereotypier i filmer og bøker kan gi oss fordommer uten at vi merker det. # Hva kommer først, bildet eller dommen?
4 # En nettavis bruker bare bilder av menn i saker om sjefer. Hva kan det føre til? # Barn kan tro at sjefer må være menn # Alle kvinner blir sjefer over natten|Avisen får færre lesere i helgene|Det blir forbudt å ta bilder av kvinner # Det vi ser ofte, tror vi lett er det vanlige. # Hva lærer vi av det vi ser hver dag?
4 # Noen sier: «Jeg har ikke fordommer, for jeg har aldri tenkt over det.» Hvorfor kan det være feil? # Vi kan ha fordommer uten å merke det selv # Alle som tenker over ting, har fordommer|Fordommer finnes bare i andre land|Bare barn har fordommer # Derfor er det lurt å spørre seg selv: Hvorfor tror jeg dette? # Merker du alltid hvor tankene dine kommer fra?
5 # Klassen vil motarbeide fordommer på skolen. Hvilket forslag virker trolig **best over tid**? # Blande gruppene, så alle blir kjent med flere # Skrive ned hvem som har fordommer, og henge opp listen|Ha én dag i året der det er forbudt å være uvenner|Be dem som blir plaget, om å holde seg for seg selv # Fordommer blir svakere når vi blir kjent med hverandre og har et felles mål. Å henge ut noen gir nye problemer. # Hva virker hver dag, ikke bare én?
5 # En idrettsklubb har nesten bare gutter. Hvilket spørsmål bør de stille **først**? # Er det noe hos oss som gjør at jenter ikke begynner? # Hvordan kan vi hindre at flere jenter slutter på skolen?|Hvem kan bevise at jenter ikke liker idrett?|Hvorfor er alle de andre klubbene så dårlige? # Kanskje er tidene, garderobene eller reklamen laget bare for gutter? Spør dem det gjelder. # Hvor bør man lete etter årsaken?
5 # Kommunen planlegger en lekeplass. Hvordan kan de sørge for **likeverd** fra starten? # Spørre barn med ulike behov før de tegner # Bygge ferdig og se om noen klager etterpå|La den som roper høyest, få bestemme alt|Lage en egen lekeplass langt unna for noen # Det er lettere og billigere å planlegge for alle fra starten. # Når er det lettest å gjøre om på noe?
5 # Kan en regel være **lik for alle** og likevel urettferdig? # Ja, hvis den gjør det mye vanskeligere for noen # Nei, for en lik regel er alltid rettferdig|Nei, for regler gjelder bare for voksne|Ja, for alle regler er like urettferdige # Eksempel: «Alle må gå opp trappa selv.» Regelen er lik, men stenger noen ute. # Tenk på en trapp.`,
  P: `1 # Alle mennesker er like mye verdt # Noen mennesker er mer verdt enn andre
1 # Vi kan være ulike og likevel like mye verdt # Bare de som ligner på hverandre, er like mye verdt
2 # Diskriminering er forbudt i Norge # Det er lov å nekte noen jobb på grunn av hudfargen
2 # Skolen har plikt til å gripe inn når noen blir plaget # Mobbing er noe elevene må ordne opp i alene
3 # Fordommer kan bli svakere når vi blir kjent med hverandre # Fordommer kan aldri endre seg
3 # Alle kan ha fordommer uten å merke det # Bare slemme mennesker har fordommer
4 # Lik behandling gir ikke alltid like muligheter # Å gi alle det samme er alltid mest rettferdig
4 # Rasistiske og hatefulle ytringer kan være straffbare # Ytringsfrihet betyr at man kan si alt til alle
5 # Demokratiet blir svakere når noen ikke tør å delta # Demokratiet blir bedre når bare noen få blir hørt`,
  B: `1 # likeverd # at alle er like mye verdt
1 # respekt # å behandle andre godt og lytte til dem
1 # fordom # en mening om noen du ikke kjenner
2 # likestilling # like rettigheter og muligheter
2 # diskriminering # å behandle noen dårligere uten god grunn
2 # inkludere # å la alle være med
3 # rasisme # å se på noen som mindre verdt på grunn av hudfarge eller opphav
3 # antisemittisme # hat eller fordommer mot jøder
3 # samehets # hat og stygge ytringer mot samer
4 # stereotypi # et forenklet bilde av en gruppe
4 # tilpasning # å endre noe slik at flere kan være med
5 # minoritet # en gruppe som er færre enn flertallet i et land`,
  K: `2 # En fordom kan vokse. Sett det første øverst. # Noen tenker at «sånne folk er dumme»|Noen sier det høyt som en vits|Flere begynner å gjenta det|En fra gruppen blir stengt ute # Derfor er det lurt å si fra tidlig. # Hva er minst alvorlig, og hva er mest alvorlig?
4 # Klassen lager en plan mot fordommer. Sett stegene i en lur rekkefølge. # Finn ut hva som er problemet|Snakk med dem det gjelder|Lag forslag sammen|Prøv forslagene i to måneder|Se om det er blitt bedre # Uten å høre på dem det gjelder, kan dere løse feil problem. # Hva må dere vite før dere foreslår noe?`,
  Y: `2 # En fordom er en [tanke|lov|handling]. Diskriminering er en [handling|følelse|vits].
3 # I et demokrati skal [alle|noen få|de eldste] kunne delta. Derfor må vi arbeide [mot|for] diskriminering.
4 # Å gi alle [like muligheter|samme størrelse på alt] kan bety at noen trenger [ulik|ingen] hjelp.`,
  M: `3 # Trykk på setningene som viser en **fordom**. # Ella er god i matte.|Gutter kan ikke strikke.|Sofus liker å strikke.|Gamle folk skjønner ikke data.|Farfar har laget et dataspill. # 1,3 # De to setningene sier noe om en hel gruppe. De andre handler om én person, og viser at fordommen ikke stemmer. # Hvilke setninger dømmer en hel gruppe?
5 # Trykk på **forslagene** som gjør at flere kan delta. # Møtet holdes i tredje etasje uten heis.|Innkallingen skrives på flere språk.|Bare de som roper høyest, får ordet.|Alle får si noe etter tur.|Møtet filmes med teksting. # 1,3,4 # Språk, taletid og teksting gjør at flere kan delta. Trapper og roping stenger noen ute. # Tenk på språk, hørsel, sjenerthet og rullestol.`,
  V: { Q: 4.4 }
});

/* ============================== MENNESKERETTIGHETER ============================== */
const RETTER = [["Ytringsfrihet", "Kan folk kritisere lederne?"], ["Stemmerett", "Kan alle voksne stemme ved valg?"], ["Religionsfrihet", "Kan folk velge religion selv?"], ["Utdanning", "Får alle barn gå på skole?"], ["Rettferdig rettssak", "Får alle forklare seg for en dommer?"], ["Privatliv", "Er brev og meldinger private?"]];
const RSIT = R(`Hanne skriver i avisen at hun er uenig med regjeringen. # Ytringsfrihet # 0
En journalist blir fengslet for noe hun har skrevet. # Ytringsfrihet # Rettferdig rettssak
Alle barn får gå på skole, også når familien har lite penger. # Rett til utdanning # 0
Jentene i en landsby får ikke lov til å lære å lese. # Rett til utdanning # 0
Noen går i moské, noen i kirke, og noen tror ikke på noen gud. # Religionsfrihet # 0
En mann blir truet fordi han vil bytte religion. # Religionsfrihet # Ytringsfrihet
Ingen kan dømmes uten å få forklare seg for en dommer. # Rettferdig rettssak # 0
En kvinne sitter i fengsel i årevis uten å vite hvorfor. # Rettferdig rettssak # 0
Politiet kan ikke lese meldingene dine uten en god grunn. # Rett til privatliv # Rettferdig rettssak
En familie på flukt fra krig ber om beskyttelse i et annet land. # Rett til å søke asyl # 0
Et sykt barn får hjelp på sykehuset. # Rett til helsehjelp # 0
Barn skal ha tid til å leke og slappe av. # Rett til hvile og lek # 0
Folk går i tog for å protestere mot en ny lov. # Rett til å demonstrere # Ytringsfrihet
Et barn blir spurt om hva det mener når foreldrene skal flytte fra hverandre. # Barns rett til å bli hørt # Ytringsfrihet
Elever får ikke snakke morsmålet sitt i friminuttet. # Rett til eget språk # Ytringsfrihet`), RNAVN = [...new Set(RSIT.map(x => x[1]))];
const mrett = {
  hvilken: (r, n) => { const x = r.av(RSIT); return { type: "valg", sp: `Hvilken menneskerettighet handler dette om?\n\n«${x[0]}»`, svar: x[1], feil: r.trekk(RNAVN.filter(a => a !== x[1] && a !== x[2]), 3), hint: "Hva er det personen får lov til, eller ikke får lov til?", losning: `Dette handler om **${x[1].charAt(0).toLowerCase() + x[1].slice(1)}**.` }; },
  land: (r, n) => {
    const l = r.trekk(RETTER, n < 4 ? 3 : 4), nn = ["A", "B", "C"], b = l.map(() => nn.map(() => r.sjanse(.55))), nei = nn.map((_, j) => b.filter(x => !x[j]).length), fig = F.tabell([["", "Land A", "Land B", "Land C"], ...l.map((x, i) => [x[1], ...b[i].map(v => v ? "Ja" : "Nei")])]), innl = "Her er tre **tenkte** land. ", en = l.map((x, i) => i).filter(i => b[i].filter(v => v).length === 1), q = n < 3 ? r.av([0, 1]) : r.av([0, 2, 3]);
    if (q === 0) { if (!en.length) return mrett.land(r, n); const i = r.av(en), j = b[i].indexOf(true); return { type: "valg", sp: innl + `I hvilket land blir **${l[i][0].toLowerCase()}** tatt vare på?`, fig, valg: nn.map(a => "Land " + a), svar: "Land " + nn[j], hint: `Finn raden «${l[i][1]}».`, losning: `I raden «${l[i][1]}» står det Ja bare under **Land ${nn[j]}**.` }; }
    if (q === 1) { const j = r.hel(0, 2); return { type: "tall", sp: innl + `Hvor mange av rettighetene i tabellen blir **brutt** i Land ${nn[j]}?`, fig, svar: nei[j], hint: "Tell hvor mange ganger det står «Nei» i kolonnen.", losning: nei[j] ? `Det står Nei ${nei[j]} ${nei[j] === 1 ? "gang" : "ganger"} under Land ${nn[j]}: ${l.filter((_, i) => !b[i][j]).map(x => x[0].toLowerCase()).join(", ")}.` : `Det står Ja overalt under Land ${nn[j]}. Svaret er **0**.` }; }
    const M = Math.max(...nei), m = Math.min(...nei);
    if (q === 2) { if (nei.filter(x => x === M).length > 1) return mrett.land(r, n); const j = nei.indexOf(M); return { type: "valg", sp: innl + "I hvilket land blir **flest** av rettighetene brutt?", fig, valg: nn.map(a => "Land " + a), svar: "Land " + nn[j], hint: "Tell «Nei» i hver kolonne.", losning: nn.map((a, k) => `Land ${a}: ${nei[k]} Nei.`).join("\n") + `\nFlest er **Land ${nn[j]}**.` }; }
    if (nei.filter(x => x === m).length > 1) return mrett.land(r, n); const j = nei.indexOf(m), i0 = b.findIndex(x => !x[j]); return { type: "valg", sp: innl + "Hvor blir menneskerettighetene i tabellen **best** tatt vare på?", fig, valg: nn.map(a => "Land " + a), svar: "Land " + nn[j], hint: "Tell «Ja» i hver kolonne.", losning: `**Land ${nn[j]}** har flest Ja.` + (i0 >= 0 ? ` Men også der er det noe å arbeide med: ${l[i0][0].toLowerCase()}.` : " Der står det Ja på alle.") };
  }
};
Object.assign(FIG, {
  mrtid: () => F.tidslinje([[1948, "Verdenserklæringen", "bla"], [1963, "King holder tale", "oransje"], [1989, "Barnekonvensjonen", "gronn"]], { fra: 1940, til: 2000, d: 0 }),
  sorafrika: () => F.kart("afrika", { farg: { ZA: "rod" }, d: 0 }),
  arbeid6: () => F.soyler([["2000", 246], ["2012", 168], ["2024", 138]], { enhet: "millioner barn i barnearbeid", d: 0 })
});
lag({
  id: "sf6-menneskerett", kap: "Like mye verdt", navn: "Menneskerettigheter i verden", ikon: "🕊️", om: "Rettighetene alle har, og hvordan de blir tatt vare på før og nå.",
  forklar: () => [
    { t: "**Menneskerettigheter** er rettigheter du har fordi du er et menneske. Ingen skal måtte fortjene dem, og ingen kan ta dem fra deg. De gjelder i alle land.", f: kort([["🏫", "skole"], ["🩺", "helsehjelp"], ["🗣️", "si hva du mener"], ["🕊️", "frihet"]]) },
    { t: "Etter andre verdenskrig ville landene hindre at noe så grusomt skulle skje igjen. **FN** ble laget i 1945, og 10. desember **1948** vedtok FN **Verdenserklæringen om menneskerettigheter** med 30 artikler.", f: FIG.mrtid() },
    { t: "Barn har egne rettigheter i **barnekonvensjonen** fra 1989. Fire ideer går igjen: Ingen barn skal diskrimineres, **barnets beste** er viktig, barn har rett til liv og utvikling, og barn skal **bli hørt**.", f: kort([["🧒", "alle barn"], ["💚", "barnets beste"], ["🌱", "liv og utvikling"], ["👂", "bli hørt"]]) },
    { t: "Det er **staten** som har ansvaret for at rettighetene blir holdt. Domstoler, frie aviser og organisasjoner følger med. I Europa kan man klage til en egen domstol i Strasbourg hvis staten har gjort noe galt.", f: F.flyt(["En rettighet blir brutt", "Domstolene i landet", "Menneskerettsdomstolen i Strasbourg"], { farger: ["rod", "gul", "bla"] }) },
    { t: "Rettighetene er blitt til fordi folk har kjempet for dem. I Sør-Afrika skilte staten folk etter hudfarge fram til tidlig på 1990-tallet. Det kaltes **apartheid**. I 1994 kunne alle voksne stemme, og Nelson Mandela ble president.", f: FIG.sorafrika() },
    { t: "En vanlig feil er å tro at brudd bare skjer langt borte. Også i Norge er folk blitt behandlet urett: Samiske og kvenske barn fikk ikke bruke språket sitt på skolen. I 2024 ba Stortinget om unnskyldning. Triks: Når du sammenligner land, så spør om det samme i alle.", f: F.tabell([["Spørsmål", "Land A", "Land B"], ["Kan folk kritisere lederne?", "Ja", "Nei"], ["Får alle barn gå på skole?", "Ja", "Ja"]]) }
  ],
  X: [[1.8, 1, 4, mrett.hvilken], [2, 1, 5, mrett.land]],
  C: [
    { f: () => F.kart("afrika", { farg: { ZA: "rod" }, d: 0 }), q: `1 # Hvilket land er rødt på kartet? # Sør-Afrika # Egypt|Kenya|Marokko # Navnet sier hvor det ligger. # Se helt sør på kontinentet.
2 # I dette landet skilte staten folk etter hudfarge fram til tidlig på 1990-tallet. Hva kaltes systemet? # Apartheid # Demokrati|Monarki|Likestilling # Ordet betyr «atskilthet» på afrikaans. # Tre av ordene handler om styreformer eller like rettigheter.
2 # Hvem ble **president** her i 1994, etter 27 år i fengsel? # Nelson Mandela # Martin Luther King|Mahatma Gandhi|Fridtjof Nansen # I 1994 var det første gang alle voksne, uansett hudfarge, kunne stemme. # Han fikk Nobels fredspris i 1993.
4 # Hvorfor var systemet et brudd på menneskerettighetene? # Hudfargen avgjorde hvor folk fikk bo og om de fikk stemme # Alle i landet måtte betale skatt til staten hvert år|Landet hadde flere språk og mange ulike religioner|Presidenten bodde i en annen by enn dommerne # Menneskerettighetene skal være like for alle. # Hva sier rettighetene om forskjellsbehandling?` },
    { f: () => F.kilde("Etter en lang dag på jobb satt Rosa Parks på bussen i Montgomery i USA. Sjåføren ba henne reise seg for en hvit passasjer, slik loven i byen krevde. Hun sa nei og ble arrestert. I over et år lot svarte i byen være å ta buss. Så sa høyesterett at loven var ugyldig.", { slag: "Fortalt i dag om det som skjedde i 1955 og 1956" }), q: `2 # Hvorfor ble Rosa Parks arrestert? # Hun ville ikke gi fra seg plassen sin # Hun hadde ikke betalt for billetten|Hun ville kjøre bussen selv|Hun tok feil buss hjem # Loven i byen skilte folk etter hudfarge. # Hva sa hun nei til?
3 # Hvordan protesterte folk i byen? # De sluttet å ta buss # De stengte veiene|De kjøpte alle bussene|De flyttet fra byen # Det kalles en boikott. Busselskapet tapte mye penger. # Det varte i over et år.
4 # Hva kan vi **lære** av historien? # En lov kan være urettferdig og kan endres # Man bør aldri reise med offentlig transport|Lover kan ikke endres når de først er laget|Bare presidenten kan endre noe i et land # Folk protesterte fredelig, og domstolen brukte grunnloven til å stoppe loven. # Hva skjedde med loven til slutt?` },
    { f: FIG.arbeid6, q: `2 # Omtrent hvor mange barn var i barnearbeid i **2024**? # 138 millioner # 168 millioner|246 millioner|24 millioner # Tallene er fra FN og er anslag. # Se på søylen lengst til høyre.
3 # Hva viser diagrammet? # Det er blitt færre barn i arbeid siden 2000 # Det er blitt flere barn i arbeid siden 2000|Alle barn har sluttet å arbeide|Tallet er helt likt hvert år # Det går riktig vei, men for sakte. Målet var å få slutt på barnearbeid innen 2025, og det ble ikke nådd. # Sammenlign søylene fra venstre til høyre.
4 # Hvilken rettighet mister barn **oftest** når de må jobbe hele dagen? # Retten til skole # Retten til å stemme|Retten til å kjøre bil|Retten til å betale skatt # Barn kan gjerne hjelpe til litt hjemme. Barnearbeid er arbeid som skader barnet eller hindrer skolegang. # Hvor skulle barnet ha vært på dagen?` }
  ],
  Q: `1 # Hvem har **menneskerettigheter**? # Alle mennesker # Bare voksne|Bare nordmenn|Bare de som har penger # Du har dem fra du blir født. # Hør på det første ordet i «menneskerettigheter».
1 # Hvilken organisasjon laget Verdenserklæringen om menneskerettigheter? # FN # NRK|OL-komiteen|Røde Kors # Nesten alle land i verden er med i FN. # Forkortelsen betyr De forente nasjoner.
1 # Hva heter avtalen om **barns** rettigheter? # Barnekonvensjonen # Barnetoget|Skolekontrakten|Grunnloven # En konvensjon er en avtale mellom land. # Navnet begynner på «barne».
1 # Hva er **ytringsfrihet**? # Å kunne si hva man mener # Å kunne gjøre hva man vil|Å slippe å gå på skole|Å få alt gratis # Du må likevel ikke true eller spre hat mot andre. # «Ytre» betyr å si noe.
1 # Hva heter den i Norge som skal passe på at barn får rettighetene sine? # Barneombudet # Statsforvalteren|Kongen|Rektor # Norge fikk verdens første barneombud i 1981. # Rektor leder bare én skole, og Kongen har andre oppgaver.
2 # Når ble Verdenserklæringen vedtatt? # 1948 # 1814|1905|1994 # Det var tre år etter andre verdenskrig, og 10. desember er menneskerettighetsdagen. # Se på det første punktet på tidslinja. # mrtid
2 # Hvem ledet gruppen som skrev Verdenserklæringen? # Eleanor Roosevelt # Rosa Parks|Dronning Maud|Malala Yousafzai # Hun var fra USA og hadde vært gift med presidenten der. Folk fra mange land arbeidet sammen. # Hun var fra USA og var kjent lenge før 1948.
2 # Hvem har **ansvaret** for at menneskerettighetene blir holdt i et land? # Staten # Turistene|Skoleelevene|Butikkene # Staten må lage lover, skoler, sykehus og domstoler som tar vare på rettighetene. # Hvem lager lovene?
2 # Hvilken rettighet kjempet Malala Yousafzai fra Pakistan for? # Jenters rett til å gå på skole # Barns rett til å kjøre moped|Voksnes rett til å drive butikk|Lærernes rett til lang ferie # Hun fikk Nobels fredspris i 2014, bare 17 år gammel. # Tenk på noe du gjør hver dag.
2 # Hva drømte **Martin Luther King** om i talen sin i 1963? # At barna hans ikke skulle dømmes etter hudfargen # At USA skulle ha en konge|At alle skulle flytte til byen|At skolene skulle ha lengre dager # Over 200 000 mennesker hørte ham i Washington. Året etter fikk USA en lov mot diskriminering. # Han kjempet mot rasisme.
2 # Hvor kan folk i Norge klage hvis de mener at **staten** bryter menneskerettighetene, og domstolene i Norge ikke hjalp? # I Strasbourg i Frankrike # I Roma i Italia|I Longyearbyen på Svalbard|I Hollywood i USA # Der ligger Den europeiske menneskerettsdomstolen. # Byen ligger i Europa, nær grensen til Tyskland.
3 # Hvorfor ble menneskerettighetene skrevet ned **like etter** andre verdenskrig? # Folk ville hindre at noe så grusomt skjedde igjen # Landene ville bestemme hvem som eide mest gull|Folk trengte noe å lese etter krigen|Ingen hadde hatt noen lover før krigen # Under krigen ble millioner drept fordi de tilhørte en bestemt gruppe. # Hva hadde verden akkurat opplevd?
3 # Hva betyr «**barnets beste**» i barnekonvensjonen? # Voksne skal tenke på hva som er bra for barnet # Barn skal alltid få det de peker på|Barn skal være best i alle fag på skolen|Barnet skal bestemme over de voksne # Barnet skal bli hørt, men de voksne har ansvaret for avgjørelsen. # Hvem har ansvaret?
3 # Hvorfor er **frie domstoler** viktige for menneskerettighetene? # De kan si nei til staten når den gjør noe galt # De kan bestemme hvem som skal vinne valget|De sørger for at alle i landet er enige|De kan gi alle folk den samme jobben # Hvis lederne bestemmer over dommerne, er det ingen som kan stoppe dem. # Hvem kan passe på de som har makt?
3 # Samiske barn fikk lenge ikke bruke samisk på skolen i Norge. Hvilken rettighet ble brutt? # Retten til eget språk og egen kultur # Retten til å stemme ved valg|Retten til å eie hus og jord|Retten til å reise dit man vil # I 2024 ba Stortinget om unnskyldning for uretten mot samer, kvener, norskfinner og skogfinner. # Hva fikk de ikke gjøre?
3 # Kan **to rettigheter** komme i konflikt? # Ja, for eksempel ytringsfrihet og privatliv # Nei, rettigheter kan aldri stå mot hverandre|Ja, men bare i land uten demokrati|Nei, for hvert land har bare én rettighet # En avis vil fortelle, men en person vil ha fred. Da må man veie dem mot hverandre. # Tenk på en avis som skriver om noens hemmelighet.
4 # Fra 1814 til 1851 hadde ikke jøder lov til å komme til Norge. Hva viser det når vi sammenligner med i dag? # Rettigheter kan bli bedre når lover endres # Norge har alltid behandlet alle folk likt|Lover har ingenting å si for hvordan folk har det|Alt var mer rettferdig i gamle dager enn nå # Forbudet sto i Grunnloven. Henrik Wergeland kjempet for å fjerne det. # Hva skjedde i 1851?
4 # I et land har alle **på papiret** ytringsfrihet, men journalister blir fengslet. Hva betyr det? # Rettigheten står i loven, men blir ikke fulgt # Rettigheten blir fulgt, siden den står i loven|Landet har ingen lover om noe som helst|Journalister er ikke mennesker med rettigheter # Når vi sammenligner land, må vi se på hva som skjer, ikke bare på hva som står skrevet. # Hva er forskjellen på å love og å holde?
4 # To land er like rike. I det ene går alle barn på skole, i det andre ikke. Hva forteller det? # Hva staten velger å bruke penger på, betyr mye # At rike land alltid har skole til alle barn|At barn i det ene landet ikke liker å lære|At skole ikke har noe med penger eller valg å gjøre # Penger hjelper, men lederne må også ville det. # Pengene er like. Hva er da ulikt?
4 # Kvinner i Saudi-Arabia fikk lov til å kjøre bil i 2018. I Norge har de lenge hatt samme rett som menn. Hva sammenligner vi da? # Likestilling i to land # Prisen på biler i to land|Hvor gode veiene er|Klimaet i to land # I Saudi-Arabia hadde kvinner lenge bedt om det. Rettigheter kommer til ulik tid i ulike land. # Hva har kvinner og menn lov til?
4 # Hva er **like** for Rosa Parks, Nelson Mandela og Malala? # De kjempet for rettigheter som skulle gjelde alle|De møtte sterk motstand, men ga ikke opp # De kom fra det samme landet|De levde på 1800-tallet # Parks var fra USA, Mandela fra Sør-Afrika og Malala er fra Pakistan. # Tenk på hva de gjorde, ikke hvor de bodde.
5 # Du skal sammenligne ytringsfriheten i to land. Hva bør du **undersøke**? # Om aviser kan kritisere lederne uten å bli straffet # Hvor mange aviser som har bilde av kongen på forsiden|Hvor mye en avis koster i hvert av de to landene|Hvilket av landene som har de peneste avisene # Organisasjonen Reportere uten grenser lager hvert år en liste over pressefriheten i verden. Norge har ligget øverst mange ganger. # Når blir ytringsfriheten satt på prøve?
5 # Hva kan **du** gjøre for menneskerettighetene? # Si fra når noen blir behandlet urettferdig|Lære om hvordan andre har det # Bestemme hva andre skal mene|Vente til du er voksen før du bryr deg # Menneskerettigheter begynner i det nære, som i klassen og i nabolaget. # Hva kan barn faktisk gjøre?
5 # En leder sier: «Vi må ta fra folk ytringsfriheten for å få ro i landet.» Hva er det sterkeste **motargumentet**? # Da kan ingen si fra når lederen gjør feil # Da blir det altfor stille på gatene|Da må alle kjøpe nye telefoner|Da får avisene færre annonser # Uten kritikk kan den som har makten, gjøre hva han vil. # Hvem blir det lettere for?`,
  P: `1 # Barn har menneskerettigheter # Du får menneskerettigheter når du fyller 18 år
1 # Alle barn har rett til å gå på skole # Skole er bare en rettighet for noen barn
2 # Verdenserklæringen ble vedtatt i 1948 # Verdenserklæringen ble vedtatt i 1814
2 # Norge fikk verdens første barneombud # Norge har aldri hatt et barneombud
3 # Menneskerettigheter kan bli brutt også i Norge # Menneskerettigheter blir bare brutt i fattige land
3 # Frie aviser kan avsløre brudd på menneskerettigheter # Aviser har ingenting med menneskerettigheter å gjøre
4 # Rettigheter kan stå i loven uten å bli fulgt # Når noe står i loven, blir det alltid fulgt
4 # Mange rettigheter er kommet fordi folk har kjempet for dem # Rettighetene har alltid vært de samme for alle
5 # Man må undersøke det samme i to land for å sammenligne dem rettferdig # Man kan sammenligne land uten å vite noe om dem`,
  B: `1 # menneskerettigheter # rettigheter alle har fordi de er mennesker
1 # ytringsfrihet # å kunne si og skrive hva man mener
1 # religionsfrihet # å kunne velge tro selv, eller ingen tro
2 # FN # organisasjon der nesten alle verdens land er med
2 # konvensjon # avtale mellom land
2 # apartheid # systemet som skilte folk etter hudfarge i Sør-Afrika
3 # boikott # å la være å kjøpe eller bruke noe for å protestere
3 # asyl # beskyttelse for en som har flyktet
4 # rettssikkerhet # at ingen kan straffes uten lov og dom
4 # pressefrihet # at medier kan skrive fritt uten å bli stoppet
5 # sensur # når staten stopper det folk vil skrive eller vise`,
  K: `2 # Sett hendelsene i rekkefølge, den eldste først. # Andre verdenskrig slutter|FN vedtar Verdenserklæringen|Barnekonvensjonen blir vedtatt|Alle voksne får stemme i Sør-Afrika # 1945, 1948, 1989 og 1994. # Hva måtte verden oppleve før erklæringen ble skrevet?
4 # Hvordan kan en urettferdig lov bli endret? Sett det første øverst. # Noen ser at loven er urettferdig|De sier fra og får flere med seg|Avisene skriver om saken|Politikerne diskuterer den|Loven blir endret # Ofte tar dette mange år. # Hvem oppdager det først?`,
  Y: `2 # Verdenserklæringen ble vedtatt av [FN|Stortinget|Røde Kors] i [1948|1814|2001].
3 # Barn skal bli [hørt|glemt], og voksne skal tenke på [barnets beste|det billigste].
4 # Stopper staten det avisene vil skrive, kalles det [sensur|asyl|boikott]. Det bryter med [pressefriheten|barnekonvensjonen|stemmeretten].`,
  S: [
    { n: [2, 5], sp: "Blir menneskerettighetene tatt vare på eller brutt?", k: ["Tatt vare på", "Brutt"], t: `0 # Alle kan stemme uten at noen ser hva de velger.
0 # En avis kan skrive at regjeringen tar feil.
0 # Den som er anklaget, får en advokat.
0 # Skolen er gratis for alle barn.
0 # Folk kan samles fredelig på torget og protestere.
0 # En familie på flukt får sagt hvorfor de søker beskyttelse.
1 # Bare menn får gå på universitetet.
1 # Folk blir fengslet for å være uenig med lederen.
1 # Barn må jobbe i en gruve i stedet for å gå på skole.
1 # En religion er forbudt, og de som tror, blir straffet.
1 # Staten leser alle brev og meldinger.
1 # Bare folk med én hudfarge får bo i sentrum.`, hint: "Får alle frihet og like muligheter, eller mister noen det?" }
  ],
  V: { Q: 4.4 }
});

/* ============================== SKRIV OM SAMFUNNET ============================== */
// grad, tittel, tekst, [spørsmål, svar, feil …, løsning], oppdrag, ord, eksempel, sjekkpunkter, begynnelse
const SKRIV6 = [
  [1, "Skolefrukten", "Klasse 6B spurte 20 elever hvilken frukt de liker best. 9 svarte eple, 6 svarte banan, 3 svarte pære og 2 svarte drue.", ["Hva viser undersøkelsen?", "Flest av de spurte liker eple best", "Alle på skolen liker eple best", "Ingen av de spurte liker drue", "Pære er den sunneste frukten", "9 av 20 valgte eple, og det var det vanligste svaret. Vi vet bare noe om de 20 som ble spurt."], "Fortell hva klassen fant ut. Bruk minst **to tall** fra teksten.", 15, "Klassen spurte 20 elever om frukt. Flest likte eple best, for 9 elever valgte det. Bare 2 valgte drue.", ["Jeg har sagt hvor mange som ble spurt.", "Jeg har brukt minst to tall."], "Klassen spurte"],
  [1, "Elg på skolen", "En elg gikk inn i skolegården klokka ni i går. Elevene måtte vente inne til den gikk tilbake til skogen. Ingen ble skadet, sier rektor.", ["Hvem er kilden i saken?", "Rektor", "Elgen", "En jeger", "Politiet", "«Sier rektor» viser hvem som har gitt opplysningen."], "Gjenfortell nyheten med dine egne ord. Få med **hva** som skjedde, **hvor** og **når**.", 15, "I går klokka ni kom det en elg inn i skolegården. Elevene ventet inne til den gikk tilbake til skogen.", ["Jeg har skrevet hva som skjedde.", "Jeg har skrevet hvor og når det skjedde."], "I går"],
  [1, "Ny i klassen", "Samira har flyttet fra et annet land og begynner i klassen din i morgen. Hun snakker engelsk og litt norsk.", ["Hva viser respekt for Samira?", "Å spørre om hun vil være med", "Å snakke om henne på norsk", "Å vente til hun kan bedre norsk", "Å la henne sitte alene i fred", "Når du inviterer noen med, viser du at de hører til."], "Skriv to ting **du** kan gjøre den første dagen, så hun føler seg velkommen.", 15, "Jeg kan si hei og vise henne hvor alt er. I friminuttet kan jeg spørre om hun vil være med på ballspill.", ["Jeg har skrevet to ting.", "Det er ting jeg faktisk kan gjøre."], "Jeg kan"],
  [1, "Retten til skole", "Alle barn har rett til å gå på skole. Det står i barnekonvensjonen. Likevel er det mange millioner barn i verden som ikke får det.", ["Hvor står det at barn har rett til skole?", "I barnekonvensjonen", "I trafikkreglene", "I en reklame", "I en gammel lov fra 1814", "Barnekonvensjonen er en avtale mellom land om rettighetene til barn."], "Hvorfor er det **viktig** å få gå på skole? Skriv minst to grunner.", 15, "På skolen lærer vi å lese og regne. Da kan vi få en jobb når vi blir store. Vi får også venner der.", ["Jeg har skrevet minst to grunner.", "Jeg har skrevet hele setninger."], "Det er viktig fordi"],
  [1, "Bare i dag!", "På bussen henger det en plakat: «BARE I DAG! Sko til halv pris. Alle de kule har dem!»", ["Hva vil plakaten?", "At du skal kjøpe sko", "At du skal ta bussen", "At du skal spare penger", "At du skal få nye venner", "En reklame er laget for å selge noe."], "Forklar **ett triks** som plakaten bruker for å få deg til å kjøpe.", 15, "Plakaten sier «bare i dag». Da føler jeg at det haster, og kjøper kanskje sko uten å tenke meg om.", ["Jeg har skrevet hvilket triks det er.", "Jeg har forklart hvordan det virker."], "Plakaten"],
  [2, "Leksene i 6A", "6A spurte 24 elever hvor lang tid de bruker på lekser. 6 svarte under 15 minutter, 12 svarte 15 til 30 minutter, og 6 svarte over 30 minutter.", ["Hvor stor del brukte 15 til 30 minutter?", "Halvparten", "En firedel", "Tre firedeler", "Alle sammen", "12 av 24 er halvparten."], "Skriv en kort **rapport**. Fortell hva klassen spurte om, hvor mange som svarte, og hva som var det vanligste svaret.", 25, "6A ville finne ut hvor lang tid elevene bruker på lekser. De fikk svar fra 24 elever. Det vanligste svaret var 15 til 30 minutter. Halvparten av elevene svarte det.", ["Jeg har skrevet hva klassen spurte om.", "Jeg har skrevet hvor mange som svarte.", "Jeg har skrevet det vanligste svaret."], "6A ville finne ut"],
  [2, "Fakta og mening", "«Den nye skateparken åpnet på lørdag. Den kostet to millioner kroner. Det er altfor mye penger. 300 barn kom på åpningen.»", ["Hvilken setning er en mening?", "Det er altfor mye penger", "Den kostet to millioner", "Den åpnet på lørdag", "300 barn kom på åpningen", "Om noe er for mye, kan folk være uenige om. Resten kan sjekkes."], "Skriv teksten på nytt med **bare fakta**. Skriv så én setning med din egen mening til slutt, og begynn den med «Jeg synes».", 25, "Den nye skateparken åpnet på lørdag. Den kostet to millioner kroner, og 300 barn kom på åpningen. Jeg synes det er bra, for nå har flere et sted å være etter skolen.", ["Bare fakta er med i den første delen.", "Meningen min står til slutt.", "Jeg har skrevet «Jeg synes»."], "Den nye skateparken"],
  [2, "Vitsen", "I garderoben forteller Jon en vits om folk fra et annet land. Noen ler. Ali ser ned i gulvet.", ["Hva er den tryggeste måten å støtte Ali på?", "Gå bort til ham og spørre hvordan han har det", "Late som ingenting og snakke om noe annet", "Fortelle en verre vits om det landet Jon kommer fra", "Si til Ali at han må tåle en liten spøk", "Da merker Ali at han ikke er alene. Man kan også si fra til en voksen."], "Hva kunne noen i garderoben **sagt eller gjort**? Skriv hva, og forklar hvorfor det hjelper.", 25, "Jeg kunne sagt: «Den var ikke morsom.» Så kunne jeg satt meg ved siden av Ali. Det hjelper, for da skjønner han at ikke alle er enige med Jon.", ["Jeg har skrevet noe man kan si eller gjøre.", "Jeg har forklart hvorfor det hjelper.", "Jeg har ikke gitt Ali skylden."], "Noen kunne"],
  [2, "Spillmyntene", "Et spill er gratis, men en ny drakt koster 500 gullmynter. 500 gullmynter koster 59 kroner. Oda har kjøpt fire drakter.", ["Hvor mye har Oda brukt?", "236 kroner", "59 kroner", "2 000 kroner", "0 kroner, for spillet er gratis", "4 · 59 = 236 kroner."], "Skriv et **råd** til Oda om hvordan hun kan holde oversikt over pengene. Forklar hvorfor rådet er lurt.", 25, "Du bør skrive ned hver gang du kjøper noe i spillet, og bruke kroner i stedet for gullmynter. Da ser du hvor mye ekte penger du har brukt, og det er lettere å stoppe.", ["Jeg har gitt et råd som går an å følge.", "Jeg har forklart hvorfor det er lurt."], "Du bør"],
  [2, "Å bli hørt", "Kommunen skal pusse opp lekeplassen. Barnekonvensjonen sier at barn har rett til å si hva de mener i saker som angår dem, og at voksne skal lytte.", ["Hva bør kommunen gjøre?", "Spørre barna før de bestemmer", "Bestemme alt og fortelle det etterpå", "La barna betale for lekeplassen", "Vente til barna er blitt voksne", "Barn har rett til å bli hørt når noe angår dem."], "Skriv et kort **innspill** til kommunen. Si hva du ønsker, og hvorfor det er bra for flere enn deg.", 25, "Hei, kommunen! Jeg ønsker en stor huske der også barn i rullestol kan være med. Da kan alle leke sammen, og ingen må sitte og se på.", ["Jeg har skrevet hva jeg ønsker.", "Jeg har forklart hvorfor det er bra for flere."], "Hei, kommunen!"],
  [3, "To klasser, to svar", "6A spurte fotballaget: 9 av 10 vil ha mer gym. 6B spurte 40 tilfeldige elever: 22 av 40 vil ha mer gym.", ["Hvilken undersøkelse sier mest om hele skolen?", "6B, for de spurte flere og ulike elever", "6A, for der svarte nesten alle det samme", "6A, for fotballspillere kan mest om gym", "Ingen av dem, for tall er ikke til å stole på", "Et tilfeldig utvalg ligner mer på hele skolen enn et fotballag."], "Forklar hvorfor de to klassene fikk så **ulikt svar**. Skriv også hvilken undersøkelse du stoler mest på.", 30, "Klassene fikk ulikt svar fordi de spurte forskjellige folk. 6A spurte bare fotballspillere, og de liker nok gym godt. 6B spurte 40 tilfeldige elever. Derfor stoler jeg mest på 6B, for de spurte flere og mer forskjellige elever.", ["Jeg har forklart hvem som ble spurt.", "Jeg har brukt ordet «fordi» eller «derfor».", "Jeg har skrevet hvem jeg stoler mest på."], "Klassene fikk ulikt svar"],
  [3, "Annonsørinnhold", "Øverst på nettsiden står det med små bokstaver: «Annonsørinnhold». Under står det: «Slik fikk Mari bedre karakterer med hjernesaften Klarhode».", ["Hvem har trolig betalt for teksten?", "De som selger saften", "Skolen til Mari", "Leserne av siden", "De som passer på reklame", "«Annonsørinnhold» betyr at en annonsør har betalt for teksten."], "Forklar for en på 3. trinn hvorfor man ikke kan **stole på** denne teksten på samme måte som på en nyhet.", 30, "Teksten ser ut som en nyhet, men den er reklame. De som selger saften, har betalt for den. De vil at du skal kjøpe, så de forteller bare det som er bra. En journalist skulle ha spurt noen som ikke tjener penger på saften.", ["Jeg har brukt enkle ord.", "Jeg har forklart hvem som har betalt.", "Jeg har skrevet hva de vil oppnå."], "Teksten ser ut som"],
  [3, "Trappa", "Elevrådet møtes i tredje etasje. Skolen har ikke heis. Tuva bruker rullestol og er valgt inn i elevrådet.", ["Hva er problemet her?", "Rommet stenger Tuva ute", "Tuva burde ikke ha stilt til valg", "Elevrådet har for mange medlemmer", "Trappa er for bratt til å vaskes", "Det er rommet som er hindringen, ikke Tuva."], "Skriv til rektor. Forklar **problemet**, og kom med et **forslag** til løsning som er rettferdig.", 30, "Hei! Elevrådet møtes i tredje etasje, og der kommer ikke Tuva opp med rullestolen. Hun er valgt og har rett til å delta som alle andre. Vi foreslår at møtene flyttes til biblioteket i første etasje. Da kan alle være med.", ["Jeg har forklart problemet.", "Jeg har kommet med et forslag.", "Jeg har skrevet høflig."], "Hei!"],
  [3, "Apartheid", "I Sør-Afrika bestemte staten lenge at folk med ulik hudfarge skulle bo på ulike steder og gå på ulike skoler. Bare hvite kunne stemme fritt. I 1994 fikk alle voksne stemme.", ["Hva endret seg i 1994?", "Alle voksne fikk stemme", "Landet fikk navnet sitt", "Skolene ble stengt for alle", "Bare unge fikk stemme", "Det første valget der alle kunne delta, ble holdt i 1994."], "Hvilke **menneskerettigheter** ble brutt før 1994? Velg minst to, og forklar hvordan.", 30, "Før 1994 ble stemmeretten brutt, for bare hvite kunne stemme fritt. Retten til å bli behandlet likt ble også brutt. Hudfargen bestemte hvor du fikk bo og hvilken skole du fikk gå på, og skolene var ikke like gode.", ["Jeg har nevnt minst to rettigheter.", "Jeg har forklart hvordan de ble brutt."], "Før 1994"],
  [3, "Det perfekte bildet", "Noah har tatt 60 bilder av seg selv. Han velger ett, gjør huden glattere og legger det ut. Vennen hans tenker: «Hvorfor ser ikke jeg sånn ut?»", ["Hva vet ikke vennen?", "At bildet er valgt ut og endret", "At Noah har en mobiltelefon", "At Noah har lagt ut et bilde", "At bildet viser Noah", "Bak ett bilde kan det være mange som ble slettet, og et filter."], "Forklar hvordan slike bilder kan påvirke **selvbildet**. Gi også et godt råd til vennen.", 30, "Når vi bare ser de fineste bildene, kan vi tro at alle andre er perfekte. Da kan vi bli misfornøyde med oss selv. Rådet mitt er å huske at bildet er valgt ut og endret, og å snakke med noen hvis det gjør deg trist.", ["Jeg har forklart hvordan bildene kan påvirke.", "Jeg har gitt et råd som er vennlig."], "Når vi"],
  [4, "To overskrifter", "Avis A: «Endelig! Ny vei gir tryggere skolevei». Avis B: «Ny vei ødelegger skogen der barna leker». Begge skriver om den samme veien.", ["Hva er forskjellen på overskriftene?", "De løfter fram ulike sider av saken", "Den ene er sann, og den andre er løgn", "De handler om to forskjellige veier", "Den ene er en nyhet, og den andre er reklame", "Veien kan både gi tryggere skolevei og ta plass fra skogen."], "Skriv en **nøytral overskrift** og en kort **ingress** der begge sidene er med. Forklar så hva som gjør teksten din nøytral.", 40, "Ny vei deler bygda. I høst starter byggingen av den nye veien. Noen gleder seg til tryggere skolevei, mens andre er lei seg for å miste skogen der barna leker. Teksten er nøytral fordi begge sidene er med, og fordi jeg ikke skriver hva jeg selv synes.", ["Jeg har en overskrift og en ingress.", "Begge sidene er med.", "Jeg har forklart hva som er nøytralt."]],
  [4, "Skjermtiden", "Diagrammet til 6C starter på 50 minutter, ikke på 0. Jentene brukte 58 minutter foran skjermen, guttene 62. Tittelen er: «Guttene bruker MYE mer tid».", ["Hvor stor var forskjellen egentlig?", "4 minutter", "12 minutter", "50 minutter", "62 minutter", "62 − 58 = 4 minutter."], "Forklar hvordan diagrammet og tittelen kan **lure** leseren. Skriv hvordan du ville ha gjort det **riktigere**.", 40, "Diagrammet starter på 50, og derfor ser den ene søylen mye høyere ut enn den andre. Egentlig er forskjellen bare 4 minutter. Tittelen overdriver også. Jeg ville startet på 0 og skrevet «Nesten lik skjermtid for gutter og jenter». Da ser alle med en gang at det er nesten likt.", ["Jeg har forklart hva som lurer øyet.", "Jeg har brukt tallene.", "Jeg har foreslått noe som er bedre."]],
  [4, "Språket på skolen", "I mer enn hundre år skulle samiske og kvenske barn bare snakke norsk på skolen. Mange mistet språket sitt. I 2024 ba Stortinget om unnskyldning.", ["Hvorfor ba Stortinget om unnskyldning?", "Staten hadde gjort urett mot folk", "Barna hadde snakket for lite norsk", "Skolene hadde for få bøker", "Stortinget var hundre år gammelt", "Staten bestemte reglene, og derfor har staten et ansvar for det som skjedde."], "Hvorfor er det viktig å få bruke sitt **eget språk**? Skriv også hva en unnskyldning kan bety, og hva som må til **i tillegg**.", 40, "Språket er en del av den du er, og du trenger det for å snakke med besteforeldrene dine. Når noen tar det fra deg, kan du føle deg mindre verdt. En unnskyldning viser at staten tar ansvar. I tillegg må barn få lære språket på skolen, ellers blir det bare ord.", ["Jeg har forklart hvorfor språk er viktig.", "Jeg har skrevet hva en unnskyldning kan bety.", "Jeg har skrevet hva mer som må gjøres."]],
  [4, "Merkeklærne", "I 7B går nesten alle med den samme dyre jakka. Foreldrene til Isak sier at de ikke har råd. Isak vil helst ikke gå på skolen lenger.", ["Hva kalles det når man føler at man må ha noe for å passe inn?", "Kjøpepress", "Budsjett", "Sparing", "Angrerett", "Presset kan komme fra reklame og fra gruppen, uten at noen mener det."], "Hva er **årsakene** til at dette skjer? Foreslå hva **klassen** kan gjøre, og hva **de voksne** kan gjøre.", 40, "Reklame og influensere får oss til å tro at vi må ha jakka for å passe inn. Når mange kjøper den, blir presset større. Klassen kan bli enige om at ingen kommenterer klær. De voksne kan snakke sammen på et foreldremøte og for eksempel lage en byttedag.", ["Jeg har skrevet minst én årsak.", "Jeg har et forslag til klassen.", "Jeg har et forslag til de voksne."]],
  [4, "Gutter og jenter i korpset", "I et korps er det 28 jenter og 4 gutter. Lederen sier: «Gutter liker ikke musikk.» Men i bandet på fritidsklubben er det flest gutter.", ["Hva er feil med det lederen sier?", "Han sier noe om alle gutter ut fra ett korps", "Han har regnet feil på antall jenter og gutter", "Han vet ikke hvor mange som spiller trompet", "Han burde ha sagt at jenter ikke liker musikk", "Det er en fordom. Bandet viser at mange gutter liker musikk."], "Hva kan være de **egentlige årsakene** til at det er få gutter i korpset? Foreslå én ting korpset bør **undersøke**, og én ting de kan **prøve**.", 40, "Kanskje det er få gutter fordi ingen av dem kjenner noen som spiller der. Kanskje viser plakatene bare jenter. Korpset bør spørre guttene på skolen hva de tror om korps. Så kan de prøve en åpen dag der alle får teste instrumentene, og se om flere vil begynne.", ["Jeg har skrevet en mulig årsak som ikke er en fordom.", "Jeg har skrevet hva de bør undersøke.", "Jeg har skrevet hva de kan prøve."]],
  [5, "Rykte på nettet", "En video med to millioner visninger sier at vannet i kommunen er farlig. Kommunen skriver at vannet ble testet i går og er trygt. I kommentarfeltet står det: «Alle vet at kommunen lyver.»", ["Hva er det beste beviset i saken?", "Testen av vannet i går", "To millioner visninger", "Kommentaren om at alle vet det", "At videoen ser proff ut", "En test kan sjekkes. Antall visninger forteller bare at mange har sett noe."], "Skriv et **innlegg** som hjelper andre å vurdere saken. Skill mellom det vi **vet**, det noen **påstår**, og det vi bør **finne ut mer om**.", 50, "Vi vet at kommunen testet vannet i går, og at testen viste at det var trygt. Noen påstår at det er farlig, men i videoen står det ikke hvor opplysningene kommer fra. At mange har sett den, er ikke et bevis. Vi kan be om å få se testen, og spørre Mattilsynet. Vent med å dele videoen til vi vet mer.", ["Jeg har skrevet hva vi vet.", "Jeg har skrevet hva noen påstår.", "Jeg har skrevet hvordan vi kan finne ut mer.", "Jeg har skrevet rolig."]],
  [5, "To land", "I Land A kan alle stemme, men mange barn må jobbe i stedet for å gå på skole. I Land B går alle barn på skole, men folk blir fengslet hvis de kritiserer lederne.", ["Hva kan vi si om landene?", "Begge bryter menneskerettigheter", "Bare Land A bryter menneskerettigheter", "Bare Land B bryter menneskerettigheter", "Ingen av dem bryter menneskerettigheter", "Rett til utdanning blir brutt i A, og ytringsfriheten blir brutt i B."], "**Sammenlign** landene. Hva er likt, og hva er ulikt? Forklar hva hvert land bør gjøre bedre, og hvorfor rettighetene **henger sammen**.", 50, "Begge landene bryter menneskerettigheter, men på ulik måte. I Land A mister barn retten til skole. I Land B kan ingen si fra uten å bli straffet. Land A bør sørge for gratis skole, og Land B bør slippe folk fri. Rettighetene henger sammen, for den som ikke får lære å lese, kan lettere bli lurt når hun skal stemme.", ["Jeg har skrevet noe som er likt og noe som er ulikt.", "Jeg har et forslag til hvert land.", "Jeg har forklart hvordan rettigheter henger sammen."]],
  [5, "Forslag til skolen", "En undersøkelse på en skole viser at 1 av 5 elever har hørt stygge kommentarer om religion eller hudfarge dette året. Elevrådet får 5 000 kroner til å gjøre noe med det.", ["Hva bør elevrådet gjøre først?", "Spørre elevene hva som skjer og hvor", "Bruke alle pengene på en stor fest", "Henge opp navnene på dem som plager", "Vente og se om det går over av seg selv", "Når man vet hva problemet er, kan pengene brukes riktig."], "Lag en **plan** for elevrådet. Skriv hva dere vil gjøre, hvorfor det kan virke, og hvordan dere kan **finne ut** om det ble bedre.", 50, "Først vil vi spørre elevene hvor kommentarene blir sagt, uten navn. Så vil vi bruke pengene på en dag der vi blir kjent på tvers av klassene, og på et kurs i å si fra. Det kan virke, fordi fordommer blir mindre når vi kjenner hverandre. Etter et halvt år stiller vi de samme spørsmålene igjen og sammenligner svarene.", ["Planen har minst to tiltak.", "Jeg har forklart hvorfor de kan virke.", "Jeg har skrevet hvordan vi kan måle om det ble bedre."]],
  [5, "Reklame i skolen", "Et firma tilbyr skolen gratis nettbrett. Til gjengjeld skal det vises reklame på skjermen hver gang elevene logger på.", ["Hva «betaler» skolen med i denne avtalen?", "Oppmerksomheten til elevene", "Ingenting, for nettbrettene er gratis", "Lønna til lærerne", "Bøkene på biblioteket", "Firmaet får noe tilbake: Mange barn ser reklamen hver dag."], "**Drøft** tilbudet. Hva er fordelene, og hva er ulempene? Avslutt med hva du mener skolen bør svare, og gi en grunn.", 50, "Fordelen er at alle elevene får nettbrett, og at skolen kan bruke pengene på noe annet. Ulempen er at elevene ser reklame hver dag, også de minste, som ikke alltid forstår at det er reklame. Det kan gi mer kjøpepress. Jeg mener at skolen bør takke nei, fordi elevene er der for å lære og ikke for å bli påvirket.", ["Jeg har skrevet minst én fordel.", "Jeg har skrevet minst én ulempe.", "Jeg har sagt hva jeg mener, med en grunn."]],
  [5, "Likt eller rettferdig?", "Skolen har 10 timer ekstra hjelp i uka. Noen vil at alle 200 elevene skal få like mye. Andre vil gi timene til de 10 elevene som strever mest.", ["Hvor mye får hver elev hvis alle får like mye?", "3 minutter", "10 minutter", "20 minutter", "1 time", "10 timer er 600 minutter. 600 : 200 = 3 minutter."], "Forklar forskjellen på **likt** og **rettferdig** med dette eksempelet. Ta med begge syn, og skriv hva **du** ville ha gjort.", 50, "Deler vi likt, får hver elev bare 3 minutter, og det hjelper nesten ingen. Gir vi timene til de som strever mest, får 10 elever en time hver. Noen synes kanskje det er urettferdig at de selv ikke får noe. Jeg ville gitt mest til dem som trenger det, for da får flere like muligheter til å lære.", ["Jeg har forklart forskjellen på likt og rettferdig.", "Begge syn er med.", "Jeg har skrevet hva jeg ville gjort, og hvorfor."]]
];
ferdighet({
  fag: "samfunn", trinn: 6, id: "sf6-skriv", kap: "Like mye verdt", navn: "Skriv om samfunnet", ikon: "✍️", om: "Bruk det du har lært, i rapporter, nyheter, forslag og drøftinger.", lang: true, uprovd: true, per: 4, faa: 5,
  forklar: () => [
    { t: "Nå skal du bruke det du kan, til å **skrive**. Først leser du en kort tekst og svarer på et spørsmål. Så skriver du selv.", f: F.flyt(["Les", "Tenk", "Skriv", "Sjekk"], { farger: ["bla", "gul", "gronn", "lilla"] }) },
    { t: "Skill mellom det du **vet**, og det du **mener**. Da vet leseren hva som kan sjekkes, og hva som er din egen mening.", f: F.tabell([["Vet", "Mener"], ["12 av 24 svarte ja", "Jeg synes det er mange"], ["Loven kom i 1913", "Jeg synes den kom sent"]]) },
    { t: "Gi alltid en **grunn**. Hvorfor-spørsmål svarer du best på med ord som «fordi», «derfor» og «for da».", f: F.flyt(["Jeg foreslår …", "… fordi …", "Da kan …"], { farger: ["bla", "oransje", "gronn"] }) },
    { t: "Et godt svar viser at du ser saken fra **flere sider**. Skriv hva andre kan mene, uten å gjøre narr av dem. En vanlig feil er å skrive bare «det er dumt» uten å si hvorfor.", f: F.tabell([["Svakt", "Sterkt"], ["Det er dumt!", "Det er dumt, fordi noen blir stengt ute"], ["Alle vet det", "Undersøkelsen viser at 6 av 10 mener det"]]) },
    { t: "Triks til slutt: Les teksten din **høyt** for deg selv. Hører du at noe mangler? Gå gjennom sjekkpunktene, og rett det du vil.", f: kort([["👄", "les høyt"], ["✅", "sjekk punktene"], ["✏️", "gjør det bedre"]]) }
  ],
  oppgave(n, r) {
    const [, tittel, tekst, [q, svar, a, b, c, los], opp, min, eksempel, sjekk, start] = r.av(SKRIV6.filter(x => x[0] === n));
    return { passasje: { tittel, tekst }, deler: [
      { type: "valg", sp: q, svar, feil: [a, b, c], hint: "Les teksten en gang til. Svaret bygger på det som står der.", losning: los },
      { type: "fri", sp: opp, min, eksempel, sjekk, ...(start ? { start } : {}), hint: "Skriv en setning for hvert sjekkpunkt. Da kommer du langt!" }] };
  }
});
}
