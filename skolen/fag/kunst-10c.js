/* Skolen: kunst og håndverk, 10. trinn, del 3: egen samtid, bilder og opplevelser
   Formatet står i OPPSKRIFT.md, og planen i plan/kunst-10.js. */
{
/* ---------- Hjelpere (de samme øverst i alle delfilene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur. «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   T tegne selv: grad # oppgave # ting å se etter|… # råd # forlegg (figur, «steg:kopp» eller tomt) # format
   N kjenne igjen: { l: "grad # id # navn # hva det er eller gjør", f: id => figur, navn: "Hva heter …?", vis: navn => "Hvilket bilde …?", om: "Hvilken beskrivelse …?" }
   I bilder med deler: { b: "hovel_deler", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering, X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Figur på en linje: «v:hovel» (verktøy), «s:bjork» (stoffprøve), «t:bore.2» (steg 2 i en teknikk), «k:tapp» (treskjøt), «g:lavvo» (bygg), «d:karasjok» (drakt), «j:guksi» (gjenstand), «o:ranke» (ornament),
// «x:vask30» (vaskemerke), «p:krakk» (stol), «b:hovel_deler» (bilde), «a:skrik» (kunstverk), eller et navn i FIG. Flere skilles med +. Teksten for skjermlesere røper aldri svaret
const FIG = {};
const FIGURSLAG = { v: (id, b) => F.verktoy(id, { b: b || 130 }), s: (id, b) => F.stoffprove(id, { b: b || 130 }), t: (id, b, s) => F.teknikk(id, +s, { b: b || 300, alt: "En arbeidstegning som viser hender, verktøy og materiale" }), k: (id, b, s) => F.treskjot(id, { b: b || (s ? 200 : 340), vis: s || "begge", alt: "Tegning av en treskjøt" }), g: (id, b) => F.bygg(id, { b: b || 230, alt: "Tegning av et bygg" }), d: (id, b) => F.drakt(id, { b: b || 150, alt: "Tegning av et menneske i en drakt" }), j: (id, b) => F.gjenstand(id, { b: b || 170, alt: "Tegning av en gjenstand" }), o: (id, b) => F.ornament(id, { alt: "Et mønster" }), x: (id, b) => F.vaskemerke(id, { b: b || 90, alt: "Et vaskemerke" }), p: (id, b) => F.stol(id, { b: b || 130, alt: "Tegning av et sittemøbel" }), b: id => F.bilde(id), a: (id, b) => F.kunstverk(id, { alt: "Et kunstverk", ...(b ? { liten: true } : { maks: 330 }) }) };
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const l = f.split("+"), en = (x, b) => { const [a, q] = x.trim().split(":"), [id, s] = (q || "").split("."); if (!FIGURSLAG[a]) throw new Error("mangler figur " + f); return FIGURSLAG[a](id, b, s); }; return l.length > 1 ? rad(l.map(x => [en(x, l.length > 3 ? 78 : 110)]), l.length > 3 ? 80 : l.length < 3 ? 150 : 112) : en(l[0]); };
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", tegnfelt: "Tegn lette hjelpestreker først. De kan viskes bort.", mask: "Følg tråden fra det siste stedet nåla gikk gjennom stoffet.", fargebland: "Begynn med fargen det er mest av, og juster litt om gangen.", monsterrute: "Tell ruter fra midten eller fra kanten." };
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const hvis = {}; const fl = D(feil).map(x => { const [a, b] = x.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }); return { n: +n, sp: ny(sp), svar: D(svar), feil: fl, hvis, los: ny(los), hint, fig }; });
const still = (q, r) => ({ ...(q.svar.length > 1 ? { type: "flervalg", riktige: q.svar, feil: r.trekk(q.feil, Math.min(4, q.feil.length)) } : { type: "valg", svar: q.svar[0], feil: r.trekk(q.feil, Math.min(3, q.feil.length)), ...(Object.keys(q.hvis).length ? { hvis: q.hvis } : {}) }), sp: q.sp + (q.svar.length > 1 && !/[Vv]elg/.test(q.sp) ? " Velg alle som passer." : ""), fig: figur(q.fig), losning: q.los, hint: q.hint });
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
// Tegne selv: eleven krysser av for det som synes i tegningen
const tegne = (l, n, r) => { const x = r.av(nar(l, n)), steg = /^steg:/.test(x.forlegg || "") ? x.forlegg.slice(5) : ""; return { type: "tegnfelt", sp: x.sp, sjekk: x.sjekk, ...(steg ? { steg, forlegg: steg } : x.forlegg ? { forlegg: figur(x.forlegg) } : {}), ...(x.format ? { format: x.format } : {}), losning: x.los }; };
// Kjenne igjen: navnet til bildet, bildet til navnet, beskrivelsen til bildet, eller bilder og navn i par
const kjenn = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.l).map(([g, id, navn, om, ei]) => ({ n: +g, id, navn, om, ei: (ei || "").split(" ") }))), f = B.f, mulig = L.filter(x => x.n <= n), nye = mulig.filter(x => x.n >= n - 1), x = r.av(nye.length > 3 ? nye : mulig), andre = r.trekk(L.filter(y => y !== x && y.n <= n + 1 && !y.ei.includes(x.id) && !x.ei.includes(y.id)), 3), los = [{ t: `**${stor1(x.navn)}:** ${pkt(x.om)}`, f: f(x.id) }];
  const slag = velg(r, [[n < 4 && B.navn ? 3 : B.navn ? 1 : 0, "navn"], [B.vis ? 3 : 0, "vis"], [B.om ? n < 2 ? 1 : 3 : 0, "om"], [B.hva ? n < 3 ? 1 : 2.5 : 0, "hva"]].filter(z => z[0]));
  if (slag === "navn") return { type: "valg", sp: B.navn, fig: f(x.id), svar: x.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "vis") return { type: "valg", sp: B.vis(x.navn), svar: { f: f(x.id, B.b || 130) }, feil: andre.map(y => ({ f: f(y.id, B.b || 130) })), losning: los };
  if (slag === "hva") return { type: "valg", sp: `${B.hva}\n\n{lilla:«${pkt(stor1(x.om))}»}`, svar: x.navn, feil: andre.map(y => y.navn), losning: los };
  return { type: "valg", sp: B.om, fig: f(x.id), svar: stor1(pkt(x.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen. uten: deler som ikke skal kunne trykkes på
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 && andre.length > 1 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(stor1(d.om))}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", T: TG = "", S = [], N = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h })), t = R(TG).map(([n, sp, sjekk, los, forlegg, format]) => ({ n: +n, sp: ny(sp), sjekk: D(sjekk), los: ny(los), forlegg, format }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, T: 1.2, N: 2, I: 2, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.T, nar(t, n).length && ((r, n) => tegne(t, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.N, N.some(x => har(x)(n)) && ((r, n) => kjenn(N, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "kunst", trinn: 10, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Regneoppdrag: gale svar uten like, og avrunding
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.filter(x => x > 0).map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 15. KUNST OM DIN SAMTID ============================== */
const tall2form = (r, n) => { const [sak, enhet, a, per, ting] = r.av([["plaggene i et gjennomsnittlig klesskap", "plagg", 360, [5, 10, 12, 20], "sting"], ["elevene på en tenkt skole", "elever", 420, [5, 10, 14, 20], "blyanter"], ["matporsjonene en tenkt kantine kaster på ett år", "porsjoner", 1200, [10, 20, 25, 50], "tomme tallerkener"]]), k = r.av(per); return { type: "tall", sp: `Du vil vise **${tall(a)} ${enhet}** med ${ting}. Hver ting står for **${k}**. Hvor mange ${ting} trenger du?`, svar: a / k, enhet: ting, losning: `Du viser ${sak}. ${tall(a)} : ${k} = **${tall(a / k)}**. Skriv ved siden av hva én ting står for, ellers blir tallet bare en påstand.`, hint: "Del antallet på hvor mange hver ting står for." }; };
const metafor = (r, n) => { const [sak, svar, gale, hv] = r.av([["Å bli overvåket av apper", "et nøkkelhull på hver knapp i en jakke", ["en telefon med et rødt kryss over", "en plakat med ordet APP", "et bilde av en butikk"], "Nøkkelhullet gir følelsen av å bli sett på, uten å forklare det."], ["Presset om å være perfekt", "et speil som er sprukket og polert blankt", ["et bilde av en skolesekk", "en tekst om at press er dumt", "en blå sirkel midt på arket"], "Speil handler om hvordan vi ser oss selv, og sprekken om hva det koster."], ["At ungdom flytter fra bygda", "et langbord dekket for tjue, med tre stoler", ["et kart over bygda", "en stor flyttebil i full størrelse", "et skilt med «Kom tilbake»"], "De tomme plassene viser savnet uten et ord."], ["At vi kaster det som kan repareres", "en krykke sydd på en slitt joggesko", ["en søppelkasse med navnet på en butikk", "et ark med tall om avfall", "en ny joggesko i eske"], "Skoen blir en pasient. Det får oss til å tenke på å hjelpe den."]]); return { type: "valg", sp: `Verket skal handle om dette: **${sak}**. Hvilken idé er en **metafor**, og ikke bare en illustrasjon eller et slagord?`, svar: stor1(svar), feil: gale.map(stor1), losning: `${hv} En metafor lar én ting stå for noe annet.`, hint: "Hvilken idé viser saken gjennom noe helt annet?" }; };
lag({
  id: "kh10-samtid", kap: "Kunst og samfunn", navn: "Ditt eget verk om samtida", ikon: "2026", om: "Gå fra en sak som angår deg, til et verk som får andre til å stoppe og tenke.",
  forklar: () => [
    { t: "Kunst om samtida er ikke en skoleoppgave med bilde på. Du leter etter noe du **ikke er ferdig med å tenke på**: noe som er urettferdig, rart, pinlig, nytt eller i ferd med å forsvinne. «Miljø» er for stort. «Alle jakkene i mistet-kassen» går an å lage." },
    { t: "Kunstnere har alltid svart på egen tid. Goya malte henrettelsen av opprørere i *3. mai 1808* i 1814, med ofrene i lyset og soldatene uten ansikt. Käthe Kollwitz viste krigen gjennom dem som mistet noen. I *Guernica* fra 1937 brukte Picasso svart, hvitt og grått og nesten åtte meter lerret.", f: F.kunstverk("kollwitz_selv", { alt: "Käthe Kollwitz' selvportrett i dype skygger" }) },
    { t: "Fra sak til idé i fire steg:\n1. **Saken** i én setning.\n2. **Det konkrete:** en ting, et sted, en lyd, et tall.\n3. **Grepet:** forstørre, gjenta, bytte materiale, fjerne, snu på hodet.\n4. **Møtet:** hvor treffer folk verket, og hva gjør de da?" },
    { t: "En **metafor** lar én ting stå for noe annet. Tjue kopper der bare tre har hank, kan handle om hvem som får hjelp. Da må den som ser, gjøre en del av arbeidet. Et slagord gjør det for dem.", f: rad([[F.reparasjon("krus", "for", { navn: false }), "hvem passer på det som er knust?"]], 220) },
    { t: "**Materialet snakker.** Eliasson lot ekte is fra Grønland smelte på et torg. Hannah Ryggen vevde politikk i ull. Det tar tid å veve, og det merkes. Spør: Hva betyr det at verket ditt er av papp, hår, plast, brød eller lys?" },
    { t: "Vær **modig og redelig**. Kritiser makt, ordninger og vaner, ikke enkeltpersoner i klassen. Handler verket om noens liv, må de ha sagt ja. Skal du vise noe sårt, så tenk på hva den som har opplevd det, vil møte. Du trenger aldri å fortelle noe privat om deg selv." },
    { t: "Test verket uten å forklare. Spør først: «Hva ser du?», så: «Hva tenker du på?» Får du helt andre svar enn ventet, er det ikke feil. Bestem deg for om du vil gjøre det **tydeligere** eller la det være **åpent**." },
    { t: "**Prøv selv (to økter):** Skriv ti ting som irriterte eller undret deg denne uka. Velg én. Finn en hverdagsting som kan stå for den, og gjør ett grep med tingen. Sett den et sted folk går forbi, og avtal det med den som har ansvar for stedet.\n\n**Slik vet du at det virker:** Minst tre personer stopper, og to av dem sier noe om saken uten at du har nevnt den." }
  ],
  X: [[1.4, 1, 5, metafor], [.8, 2, 4, tall2form]],
  T: `2 # Velg en hverdagsting. Tegn den tre ganger med hvert sitt grep: forstørret, gjentatt og i feil materiale. # Tingen kan kjennes igjen alle tre gangene|Grepet står under hver tegning|Én av dem er merket som den sterkeste # Bruk samme ting, så er det bare grepet du sammenligner. # # liggende
4 # Tegn verket ditt på stedet der det skal stå, med minst to mennesker som møter det. # Størrelsen på verket går fram|Menneskene gjør noe|Stedet kan kjennes igjen # Tegn også hva folk ser før de kommer helt nær. # # liggende`,
  Q: `1 # Hva betyr **samtid**? # den tida vi lever i nå # alt som skjedde på 1900-tallet|det som kommer om hundre år|når to ting skjer på samme sted # Samtidskunst er kunst fra vår egen tid. # Hvilken tid er du i?
1 # Hvilket tema er **lettest å gjøre konkret**? # jakkene i mistet-kassen # hele verdens framtid|alt som er galt i samfunnet|menneskets forhold til naturen # Noe lite kan peke på noe stort. # Hva kan du ta på?
1 # Hva er en **metafor** i et bilde? # én ting som står for noe annet # en forklaring under bildet|to bilder i samme størrelse|en farge du blander selv # Et visnende tre kan stå for et vennskap. # Hva betyr det «egentlig»?
1 # Hvem trenger du lov fra før du setter opp et verk på et kjøpesenter? # den som har ansvar for stedet # den som har laget ideen|den første som går forbi|ingen, for kunst er unntatt # Avtal også hvor lenge det skal stå, og hvem som rydder. # Hvem eier plassen?
1 # Hva er det beste **første** spørsmålet når du tester verket på noen? # Hva ser du? # Er det ikke fint?|Skjønner du at det er om klima?|Hvor mye ville du betalt? # Da får du vite hva verket sier uten hjelp fra deg. # Hvilket spørsmål røper ikke svaret?
2 # I Goyas *3. mai 1808* ser vi ansiktene til ofrene, men bare **ryggen** på soldatene. Hva kan det gjøre? # Vi føler med dem som har ansikt, og ser resten som en maskin. # Vi ser hvilke soldater det er.|Vi tror at soldatene er redde.|Vi glemmer at det er krig. # Å skjule ansikter er et gammelt grep, både for å true og for å gjøre noen til en maskin. # Hvem kan du se i øynene?
2 # Hvilket grep er brukt når noen lager en **fyrstikk på to meter**? # forstørring # gjentakelse|fjerning|speiling # En liten ting i feil størrelse blir merkelig og viktig. # Hva er endret?
2 # Hvorfor kan **tusen like ting** virke sterkere enn én? # Mengden kan kjennes i kroppen når vi står foran den. # Da ser vi hver enkelt bedre.|Da blir verket lettere å flytte.|Da trenger det ikke noe tema. # Gjentakelse kan gjøre et tall synlig. # Hva er forskjellen på å lese et tall og å se det?
2 # Et verk om **ensomhet** består av en huske som står stille. Hvilket grep er brukt? # Noen som skulle vært der, mangler, og plassen er tom. # Noe er gjort mye større.|Noe er malt i en ny farge.|Noe er satt sammen av mange deler. # Fravær er et sterkt virkemiddel. # Hvem venter du å se?
2 # Hva er forskjellen på et **slagord** og et kunstverk om samme sak? # Slagordet gir svaret, verket åpner for flere. # Slagordet er alltid feil, verket er alltid sant.|Slagordet må males, verket må skrives ned.|Slagordet handler om ting, verket om farger. # Noen verk bruker også tekst. Da er teksten ett av grepene. # Hvem gjør tankearbeidet?
3 # *Guernica* er nesten **åtte meter** bredt. Hva gjør størrelsen med deg som ser? # Du kan ikke ta inn alt på en gang. # Du trenger ikke å se på detaljene.|Du ser at det er et lite problem.|Du forstår at bildet er malt ute. # Blikket må lete, slik man leter i et kaos. # Hvordan ser du på noe som er bredere enn synsfeltet?
3 # Hannah Ryggen **vevde** om krig og diktatur. Hva tilfører teknikken? # Tida og arbeidet blir en del av protesten. # Ull gjør at temaet blir mindre viktig.|Vevnad kan ikke vise mennesker.|Alle kan se at det gikk fort. # Hver tråd er lagt for hånd, mens nyhetene var borte neste dag. # Hvor lang tid tar det?
3 # En gruppe lager et verk om **hatefulle kommentarer** og vil bruke ekte kommentarer til en medelev. Hva er riktig? # Skriv nye, og la ingen kjennes igjen. # Bruk dem, for ekte er alltid best.|Bruk dem, men endre skrifttypen.|Heng dem opp uten å si hvem som skrev. # Et verk mot krenkelser skal ikke krenke på nytt. # Hvem må lese dem en gang til?
3 # Verket er en tom skoleveske med **ti kilo stein**. Publikum kan løfte den. Hva gir løftet? # De kjenner temaet på kroppen, ikke bare i hodet. # De får vite hva veska kostet.|De slipper å tenke på temaet.|De ser hvordan stein blir til. # Et verk kan oppleves med mer enn øynene. Si fra at den er tung. # Hva er forskjellen på å høre om noe tungt og å løfte det?
3 # To i gruppa vil ha **humor** i et verk om et alvorlig tema. Når kan det virke? # når vi ler av makten, ikke av ofrene # når ingen merker at det er humor|når alle temaer er like morsomme|når den som er rammet, ikke er til stede # Latter kan åpne for alvor. Spør alltid hvem spøken går ut over. # Hvem ler, og hvem blir ledd av?
4 # Per Kleiva lot **helikoptre få sommerfuglvinger** i et bilde fra 1971 om krigen i Vietnam. Hva er det sterke i sammenstillingen? # Noe vakkert og noe dødelig møtes. # Helikoptre og sommerfugler lager samme lyd.|Sommerfugler var et symbol for hæren.|Bildet lærer oss hvordan man flyr. # Blikket lokkes inn av det vakre, og så ser vi hva det er. # Hva føler du for hver av de to tingene?
4 # Et verk om plast i havet er laget av **hundre nye plastposer**. Hva er svakheten? # Materialet motsier budskapet. # Plast er for lett til å bli kunst.|Hundre er et for lite antall.|Poser har for sterke farger. # Bruk poser som alt er brukt, og fortell det. # Hva har dere gjort for å lage det?
4 # Verket ditt blir **tolket helt motsatt** av det du mente. Hva er det mest nyttige å gjøre? # undersøke hva i verket som leder dit # si til alle at de tar feil|legge verket bort og aldri vise det|skrive hele meningen med store bokstaver # Kanskje er det en farge, en rekkefølge eller et symbol som peker feil. Så kan du velge. # Hva så de som du ikke så?
4 # Hvilken plassering gjør et verk om **søvn og skjermbruk** sterkest? # ved ladestasjonen på skolen # i et låst skap på lærerværelset|på en nettside uten lenke til|bak scenen i gymsalen # Stedet knytter verket til det det handler om. # Hvor er folk når de gjør det verket handler om?
4 # Noen sier at kunst om samfunnet er bortkastet, fordi den **ikke endrer noe**. Hvilket svar er best begrunnet? # Den kan endre hva folk ser og snakker om, og det kan føre til mer. # Kunst har stoppet alle kriger.|Kunst skal aldri endre noe.|Det er sant, for kunst er bare pynt. # Virkningen er vanskelig å måle. Fotografiene til Hine ble brukt i kampen for lover mot barnearbeid. # Hva må skje før en lov blir endret?
5 # Du vil lage et verk om **flukt**, men har aldri opplevd det selv. Hva er det redeligste utgangspunktet? # ditt eget møte med temaet # å fortelle som om du var flyktning|å la være å si hvor du har det fra|å bruke ansiktet til en du så på nyhetene # Du kan vise det å se på, ikke forstå eller ville hjelpe. Bruk kilder, og si hvem du er. # Hva vet du faktisk noe om?
5 # Skolen ber deg **fjerne** et verk som kritiserer skolens regler. Hva er det klokeste første svaret? # be om en skriftlig begrunnelse # ødelegge verket i protest|henge opp ti til uten å spørre|si at du egentlig ikke mente noe # Ytringsfriheten er vernet, men stedet kan ha regler. Når grunnen er skrevet, kan den diskuteres. # Hva må du vite for å kunne svare?
5 # Verket ditt om forbruk er så **vakkert** at folk bare tar bilde av det. Hva kan du prøve? # la det vakre slå sprekker på nært hold # gjøre det enda vakrere|forby kameraer uten å si hvorfor|bytte tema til noe hyggelig # Skjønnhet kan være lokkemat. Den som går nær, må finne noe som ikke stemmer. # Hva skal skje når noen kommer tettere på?
5 # En kunstner lager et verk om **overvåking** ved å overvåke publikum i hemmelighet. Hva er dilemmaet? # Verket gjør det samme som det kritiserer. # Verket blir for dyrt å vise fram.|Publikum får se for lite kunst.|Kameraer er ikke kunstmateriale. # Noen mener det er nødvendig for å merke problemet. Et skilt eller sletting kan endre regnestykket. # Hva har publikum sagt ja til?`,
  P: `1 # Et lite, konkret tema kan peke på noe stort. # Temaet må være så stort som mulig for å bli viktig.
1 # Du må ha lov til å bruke stedet. # Kunst kan settes opp hvor som helst uten å spørre.
2 # Det som mangler, kan være et virkemiddel. # Et verk må vise alt det handler om.
2 # Materialet er en del av meningen. # Det spiller ingen rolle hva et verk er laget av.
3 # Et verk kan oppleves med hele kroppen. # Kunst er bare til å se på.
3 # Du trenger ikke fortelle noe privat for å lage noe ekte. # God kunst krever at du avslører hemmeligheter.
4 # At noen tolker verket annerledes, gir deg nyttig kunnskap. # Tolker folk verket annerledes enn deg, har de misforstått kunst.
4 # Humor kan gjøre et alvorlig tema tydeligere. # Alvorlige temaer må alltid vises alvorlig.
5 # Et verk kan være redelig selv om det tar parti. # Kunst om samfunnet må være nøytral.
5 # Du kan lage kunst om andres liv når du sier hvem du er og har spurt. # Bare den som har opplevd noe selv, har lov til å lage kunst om det.`,
  B: `1 # samtidskunst # kunst fra vår egen tid
1 # tema # det verket handler om
1 # metafor # én ting som står for noe annet
2 # grep # det kunstneren gjør med motivet eller materialet
2 # gjentakelse # samme ting mange ganger
2 # fravær # at noe tydelig mangler
3 # installasjon # verk som tar i bruk et helt rom
3 # stedsspesifikk # laget for ett bestemt sted
3 # ironi # å si noe på en måte som viser at man mener noe annet
4 # ambivalens # å ha to motstridende følelser samtidig
4 # ytringsfrihet # retten til å si og vise det man mener
5 # selvsensur # å la være å si noe av frykt for reaksjonen
5 # provokasjon # noe som er ment å vekke sterk reaksjon`,
  K: `1 # Sett arbeidet i rekkefølge. # velg en sak|finn en ting som kan stå for den|velg ett grep|lag en liten modell|bygg verket # # Hva må du vite før du velger ting?
3 # Du skal teste verket ditt. Sett stegene i rekkefølge. # vis det uten å forklare|spør hva de ser|spør hva de tenker på|fortell hva du ville|bestem hva du endrer # # Når bør du fortelle hva du mente?
4 # Sett verkene etter når de ble laget, det eldste først. # 3. mai 1808 av Goya|Kampen for tilværelsen av Krohg|Guernica av Picasso|Amerikanske sommerfugler av Kleiva|Ice Watch av Eliasson # 1814, 1888–89, 1937, 1971 og 2014–2018. # Hvilken krig eller sak handler hvert av dem om?`,
  Y: `1 # Når én ting står for noe annet, er det en [metafor|modell]. #
2 # Tusen like ting er [gjentakelse|fravær]. En tom stol kan vise [fravær|forstørring]. #
3 # Et verk laget for ett bestemt sted er [stedsspesifikt|serieprodusert]. #
4 # *Guernica* av [Picasso|Goya] er fra [1937|1814] og handler om bombingen av en by. #
5 # Å tie av frykt for reaksjonen kalles [selvsensur|ironi]. Å vekke reaksjon med vilje er [provokasjon|fravær]. #`,
  S: [{ n: [1, 4], sp: "Er ideen konkret nok til å bygge, eller må den gjøres mindre?", k: ["Konkret nok", "Må gjøres mindre"], hint: "Vet du hva du ville hentet fram for å begynne?", t: `0 # alle ladere som ligger glemt på skolen
0 # et brev til den gamle fritidsklubben
0 # ti stoler der én er festet i taket
0 # kvitteringene fra ei uke
0 # skygger av folk som venter på bussen
1 # krig og fred
1 # framtida
1 # alt som er urettferdig
1 # samfunnet
1 # menneskene og naturen` }, { n: [2, 5], sp: "Hvilket grep er brukt?", k: ["Forstørring", "Gjentakelse", "Nytt materiale"], hint: "Er det endret i størrelse, antall eller stoff?", t: `0 # en binders på fire meter
0 # et kaffekrus man kan stå i
0 # en nål som er høyere enn huset
1 # fire hundre par sko på rekke
1 # samme portrett trykket femti ganger
1 # en vegg av like postkort
2 # en hammer av glass
2 # en mobil strikket i ull
2 # en stol støpt i såpe` }],
  rask: `Kunst fra vår tid # samtidskunst # barokk|antikken|romantikk
Én ting står for noe annet # metafor # skisse|målestokk|ramme
Tusen like ting # gjentakelse # fravær|speiling|kontur
En tom stol # fravær # gjentakelse|rytme|forstørring
Fyrstikk på to meter # forstørring # fravær|gjentakelse|kopi
Malte Guernica # Picasso # Goya|Munch|Kleiva
Guernica er fra # 1937 # 1814|1971|1905
Is smelter på torget # Ice Watch # Guernica|Garjját|Maman
Vevde om krig # Hannah Ryggen # Harriet Backer|Frida Kahlo|Oda Krohg
Laget for ett sted # stedsspesifikk # serielaget|digital|figurativ
360 plagg, 1 sting per 10 # 36 sting # 10 sting|350 sting|3600 sting
Først når du tester # Hva ser du? # Er det fint?|Er du enig?|Vil du kjøpe?`
});

/* ============================== 16. OVERTALELSE I BILDER ============================== */
const DG = { akse: ["aksen starter ikke på null", "Søylene er riktig plassert, men aksen begynner høyt. Da ser små forskjeller store ut."], utenakse: ["aksen mangler", "Uten tall på aksen kan ingen se hvor stor forskjellen er."] };
const diag10 = (r, n) => { const a = r.av([42, 45, 48, 50]), b = a + r.av([3, 4, 5, 6]), f = r.av(["akse", "utenakse", "ok"]), t = r.av(["Fornøyde kunder i prosent", "Elever som sykler, i prosent", "Lånte bøker per dag"]), fig = F.infografikk({ slag: "soyler", data: [["før", a], ["nå", b]], tittel: t, ...(f === "ok" ? {} : { feil: f }) }); return { type: "valg", sp: "Hva bør du si om dette diagrammet?", fig, svar: f === "ok" ? "Søylene viser forskjellen riktig." : stor1(DG[f][0]) + ".", feil: [...Object.keys(DG).filter(k => k !== f).map(k => stor1(DG[k][0]) + "."), ...(f === "ok" ? [] : ["Søylene viser forskjellen riktig."]), "Søylene har byttet plass."], losning: f === "ok" ? "Aksen starter på null og har tall. Da er høyden på søylene i riktig forhold." : DG[f][1], hint: "Se først på tallene langs siden. Hvor begynner de?" }; };
const andre10 = (r, n) => { const a = r.av([20, 40, 60, 80]), p = r.av([5, 10, 20, 25]), stor = runde(a * (1 + p / 100), 0), k = r.av([1.5, 2, 3]), v = r.hel(1, 2); if (v === 1) return { type: "tall", sp: `En søyle er tegnet **${tall(k)} ganger** så høy som en annen. Tallene de viser, er **${a}** og **${stor}**. Hvor mange prosent høyere er det største tallet egentlig?`, svar: p, enhet: "%", losning: `${stor} − ${a} = ${stor - a}. ${stor - a} : ${a} · 100 = **${p} %**. Søylen lyver, selv om tallene er riktige.`, hint: "Finn forskjellen, og del på det første tallet." }; const f = r.av([2, 3, 4]); return { type: "tall", sp: `Et tall er blitt **${f} ganger** så stort. Tegneren viser det med en pose som er **${f} ganger så høy og ${f} ganger så bred**. Hvor mange ganger så stort ser **arealet** ut?`, svar: f * f, enhet: "ganger", losning: `${f} · ${f} = **${f * f}**. Øyet ser flaten, ikke bare høyden. Derfor virker økningen mye større enn den er.`, hint: "Areal er bredde ganger høyde." }; };
const merke10 = (r, n) => { const b = r.av([20, 30, 40, 50, 100]), h = r.av([30, 40, 50, 60, 70]), A = b * h; return { type: "tall", sp: `En reklame på **${b} · ${h} cm** viser en kropp som er retusjert. Merket skal dekke omtrent **7 %** av flaten. Hvor mange kvadratcentimeter er det?`, svar: runde(A * .07, 1), enhet: "cm²", losning: `${b} · ${h} = ${tall(A)} cm². 7 % av det er ${tall(A)} · 0,07 = **${tall(runde(A * .07, 1))} cm²**. Merket skal stå øverst til venstre og synes godt mot bakgrunnen.`, hint: "Finn arealet, og gang med 0,07." }; };
Object.assign(FIG, { samme2: () => rad([[F.infografikk({ slag: "soyler", data: [["før", 48], ["nå", 52]], tittel: "Støtte i prosent", feil: "akse" }), "A"], [F.infografikk({ slag: "soyler", data: [["før", 48], ["nå", 52]], tittel: "Støtte i prosent" }), "B"]], 165), areal10: () => F.infografikk({ slag: "stor", data: [["før", 10], ["nå", 20]], tittel: "Salg av epler", ting: "eple", feil: "areal" }) });
lag({
  id: "kh10-virkemidler", kap: "Bilder og opplevelser", navn: "Bilder som overtaler", ikon: "7 %", om: "Avslør hvordan bilder, diagrammer og apper får oss til å føle, tro og trykke, og bruk grepene redelig selv.",
  forklar: () => [
    { t: "Et bilde kan overtale på tre måter. Det kan vise til **tillit** (en i hvit frakk), til **følelser** (et barn som gråter) eller til **fornuft** (et diagram). Ofte brukes alle tre. Ingen av dem er juks i seg selv. Spør om de stemmer med det som faktisk er sant." },
    { t: "Diagrammer virker nøytrale, og derfor er de gode til å lure. Her er tallene helt like: 48 og 52. I A begynner aksen høyt, og økningen ser enorm ut. Let alltid etter **nullen** før du ser på søylene.", f: FIG.samme2() },
    { t: "Tegninger som vokser i både høyde og bredde, overdriver også. Dobbelt så høyt og dobbelt så bredt gir **fire** ganger så stor flate. Tallet er doblet, men øyet ser noe annet.", f: FIG.areal10() },
    { t: "**Utvalget** er det sterkeste grepet: hvem er med, hva er kuttet bort, og hvilket øyeblikk ble valgt av tre hundre bilder? Det er sjelden løgn. Men en sannhet uten sammenheng kan gi feil inntrykk." },
    { t: "Reklame der kroppens form, størrelse eller hud er endret, skal ha merket «Retusjert person». Det gjelder også influensere. Merket dekker omtrent 7 % av bildet og står øverst til venstre. Reklame skal dessuten være lett å kjenne igjen som reklame." },
    { t: "Apper og nettsider bruker også bilder til å styre deg:\n- en klokke som teller ned, uten at tilbudet slutter\n- «Nei takk» med blek, liten skrift\n- røde prikker som ber om å bli trykket bort\n- lister uten slutt\n\nSpør: Hva vil den som har laget dette, at jeg skal gjøre?" },
    { t: "**Propaganda** er bevisst påvirkning med sterke virkemidler for å fremme bestemte meninger og handlinger. Kjennetegn er enkle fiender, gjentakelse, store følelser og ingen plass til tvil. Du kan bruke sterke grep selv, når du er åpen om hvem du er, hva du vil, og hvor opplysningene er fra." },
    { t: "**Prøv selv (60 minutter):** Lag to plakater om samme sak, for eksempel leggetid, med de **samme** faktaene. Den ene skal få folk til å si ja og den andre til å si nei. Endre bare utvalg, farger, utsnitt og størrelse.\n\n**Slik vet du at det virker:** To grupper som ser hver sin plakat, stemmer ulikt. Vis begge til slutt, og snakk om hva som gjorde det." }
  ],
  X: [[1.2, 1, 4, diag10], [1.1, 3, 5, andre10], [.7, 2, 4, merke10]],
  T: `2 # Tegn det samme tallet på to måter: én gang så økningen ser liten ut, og én gang så den ser stor ut. # Tallene er like på begge|Aksene har tall|Det går fram hva som er endret # Prøv å flytte starten på aksen eller gjøre diagrammet bredere. # # liggende
4 # Tegn et skjermbilde fra en tenkt app der knappene er **redelige**. # Ja og nei er like lette å se|Det står hva som skjer når du trykker|Ingenting later som det haster # Tenk på hvem som er trøtt, ung eller ny i appen. # # staaende`,
  Q: `1 # Hva bør du se på **først** i et søylediagram? # hvor aksen begynner # hvilken farge søylene har|hvor pen skriften er|hvor mange søyler det er plass til # Begynner den ikke på null, kan små forskjeller se store ut. # Hvor er nullen?
1 # Hva er **propaganda**? # bevisst påvirkning med sterke virkemidler for å fremme bestemte meninger # alle bilder som har farger og tekst|en plakat for en konsert på skolen|et gammelt ord for fotografi # Den er bevisst og ensidig. # Skal du tenke selv, eller bare være enig?
1 # Hvilken følelse spiller en **nedtellingsklokke** i en nettbutikk på? # frykten for å gå glipp av noe # gleden over å se et tall|stoltheten over å kunne klokka|savnet etter sommeren # Mange slike klokker starter bare på nytt. # Hvorfor får du det travelt?
1 # Hva skal stå på reklame der en **kropp er gjort smalere** på bildet? # Retusjert person # Laget i Norge|Ikke for barn|Kunstbilde # Regelen gjelder kroppens form, størrelse og hud. # Hva er gjort med bildet?
1 # Hvorfor bruker reklame ofte en person i **hvit frakk**? # for å skape tillit # for å spare på fargen|for å vise at det er vinter|for å skjule produktet # Vi tenker på leger og forskere. Personen kan være skuespiller. # Hvem pleier å gå med slik frakk?
2 # Hva er forskjellen på A og B? # Bare starten på aksen er endret. # Tallene i A er høyere enn tallene i B.|B viser flere år enn A.|A handler om noe helt annet. # Begge viser 48 og 52. I A begynner aksen høyt. # Les tallene, ikke høyden. # samme2
2 # En organisasjon viser ett bilde av **ett trist barn** i stedet for tallet på hvor mange det gjelder. Hvorfor? # Vi føler lettere med én enn med mange. # Det er forbudt å skrive tall på plakater.|Tall kan ikke trykkes i farger.|Ett barn er lettere å regne med. # Bildet kan være riktig og viktig. Spør likevel om barnet har samtykket og blir vist med respekt. # Hva kjenner du for et tall?
2 # Et bilde fra en fest viser **to som ser sure ut**. Alle andre lo. Hvilket virkemiddel gir feil inntrykk? # utvalget # fargen|formatet|skrifttypen # Øyeblikket er ekte, men det er ikke typisk. # Hva ble ikke vist?
2 # Hva kjennetegner en **redelig** «Avslå»-knapp? # Den er like lett å se som «Godta». # Den er skjult bak tre menyer.|Den er lysegrå på hvit bunn.|Den blir borte etter to sekunder. # Når ett valg er vanskelig med vilje, kalles det et manipulerende design. # Hvordan er de to valgene vist?
2 # Hvorfor er **gjentakelse** et sterkt grep i påvirkning? # Det kjente føles lettere sant. # Det som gjentas, er alltid bevist.|Vi glemmer det vi har sett ofte.|Det er forbudt å si noe to ganger. # Derfor gjentas slagord og bilder. Sjekk kilden, ikke hvor ofte du har hørt det. # Hvilke slagord kan du utenat?
3 # Tallet er doblet, men tegneren har gjort eplet dobbelt så **høyt og bredt**. Hva er feil? # Flaten er blitt fire ganger så stor. # Eplet burde vært en pære.|Tallet burde stått under eplet.|Flaten er blitt akkurat dobbelt så stor. # Bruk to like epler i stedet, da kan alle telle. # Hva er 2 · 2? # areal10
3 # En plakat fra en krig viser fienden som et **uhyre uten ansikt**. Hva gjør det med dem som ser den? # Det blir lettere å hate. # Det blir lettere å forstå begge sider.|De får vite hvordan fienden lever.|De ser hvem som startet krigen. # Når mennesker blir vist som dyr eller monstre, forsvinner medfølelsen. Det er et faresignal i alle slags bilder. # Hva har noen fjernet fra bildet av et menneske?
3 # Samme demonstrasjon er fotografert **tett på** og **fra et tak**. Avisen har plass til ett. Hva er mest redelig? # velge det som passer til det teksten sier om antallet # velge det mest dramatiske og ikke si noe|klippe de to sammen til ett bilde|velge det med de fineste fargene # Skriv også hvor og når bildet er tatt. # Hva vil leseren tro om hvor mange det var?
3 # Hvorfor står det **ofte mennesker som ser rett på deg** på gamle verveplakater? # Du føler at beskjeden gjelder deg. # Da trenger plakaten ingen farge.|Det var vanskelig å tegne folk fra siden.|Da ser du hvor høy personen er. # Blikk og pekende finger er blant de mest direkte virkemidlene som finnes. # Hvem snakker personen til?
3 # En influenser skriver «**reklame**» med lysegrå skrift nederst etter ti linjer tekst. Hva er problemet? # Den er ikke lett å kjenne igjen som reklame. # Ordet «reklame» er ulovlig på nettet.|Reklame må alltid ha musikk.|Det skulle stått på engelsk. # Kravet er at det skal være tydelig med en gang. # Når oppdager du det?
4 # Du lager en kampanje for mer søvn. Undersøkelsen sier at **6 av 10** sover for lite. Hvilken plakat er både sterk og redelig? # ti senger der seks er tomme, med kilde # «ALLE er utslitt!» med et skrikende ansikt|en søyle uten tall som går ut av arket|et bilde av en lege du ikke har spurt # Bildet er et tydelig grep og sier det samme som tallet. # Hvilken av dem kan kontrolleres?
4 # Hva er den viktigste forskjellen på **reklame** og **propaganda**? # hva avsenderen vil oppnå # hvor stort bildet er|hvilke farger som er brukt|om det er trykt eller digitalt # Reklame vil selge en vare. Propaganda vil styre meninger og handlinger. Grepene er ofte de samme. # Hva skal du gjøre når du har sett det?
4 # Et kommunalt skilt mot forsøpling bruker et bilde av **øyne**. Hva er det mest presise å si? # Det spiller på følelsen av å bli sett. # Det er et bevis på at kameraer følger med.|Det er propaganda fordi det har øyne.|Det virker bare på folk med briller. # Du kan like målet og likevel legge merke til grepet. # Hva kjenner du når noen ser på deg?
4 # En graf viser at **is-salg** og **badeulykker** stiger samtidig. Overskriften er «Is er farlig». Hva er feil? # To ting kan stige av samme grunn. # Is kan ikke måles i en graf.|Grafer kan ikke ha overskrift.|Badeulykker skjer bare om vinteren. # Varmt vær gir mer is og mer bading. En graf viser at noe skjer samtidig, ikke hvorfor. # Hva skjer om sommeren?
4 # Hvorfor er **merket** «Retusjert person» ikke nok til å fjerne kroppspress? # Bildet virker, også når vi vet at det er endret. # Merket er skrevet på et språk ingen kan.|Merket dekker hele ansiktet på modellen.|Merket er bare for bilder av hus. # Undersøkelser viser at unge støtter tanken bak merket, men tviler på virkningen. # Er det nok å vite at noe er falskt?
5 # En venn sier: «Jeg blir **ikke** påvirket av reklame.» Hva er det beste svaret? # Vi merker ofte ikke at vi blir påvirket. # Da er du immun resten av livet.|Reklame virker bare på barn.|Det stemmer, for reklame er ulovlig. # Prøv selv: Hvilket merke tenker du først på når du hører «brus»? # Hvor kommer den første tanken fra?
5 # Du kan få dobbelt så mange til å gi penger hvis du bruker et bilde som er **mer dramatisk enn virkeligheten**. Saken er god. Hva taler tyngst imot? # Tilliten kan bli borte når det oppdages. # Dramatiske bilder er dyrere å trykke.|Folk liker best bilder uten mennesker.|Gode saker trenger ikke penger. # Målet gjør ikke bildet sant. Tenk også på dem som er avbildet. # Hva skjer neste gang du ber om hjelp?
5 # To aviser bruker **ulike bilder av samme person**: ett smilende og ett med halvåpen munn. Hvordan kan du best undersøke om det er tilfeldig? # se på mange saker over tid # spørre en som er enig med deg|velge det bildet du liker best|se på bare den ene avisen # Ett bilde kan være tilfeldig. Et mønster er det sjelden. # Hvor mange bilder trenger du?
5 # Du skal lage regler for hvordan elevrådet bruker bilder i valgkampen. Hvilken regel **beskytter velgerne** best? # Si hvem som står bak, og ikke endre innhold. # Bare bruk bilder med blå bakgrunn.|Alle må smile på alle bilder.|Bilder må være tatt med samme telefon. # Åpenhet gjør det mulig å vurdere og svare. # Hva må du vite for å stole på en plakat?`,
  P: `1 # Riktige tall kan gi et galt inntrykk. # Er tallene riktige, er diagrammet ærlig.
1 # Reklame skal være lett å kjenne igjen. # Det er mitt ansvar å oppdage skjult reklame.
2 # Utvalget kan villede uten at bildet er endret. # Et bilde som ikke er redigert, viser hele sannheten.
2 # Sterke følelser er lov å bruke, når innholdet stemmer. # Alle bilder som vekker følelser, er propaganda.
3 # Dobbelt så høyt og bredt gir fire ganger så stor flate. # Dobbelt så høyt og bredt gir dobbelt så stor flate.
3 # Design kan gjøre det vanskelig å si nei. # Apper er nøytrale verktøy uten påvirkning.
4 # To kurver som stiger sammen, kan ha samme årsak. # Når to kurver følger hverandre, er den ene årsak til den andre.
4 # Man kan bli påvirket selv om man kjenner grepet. # Vet du at bildet er falskt, virker det ikke på deg.
5 # Gode formål trenger også redelige bilder. # Er saken viktig nok, er det greit å overdrive.
5 # Åpenhet om avsenderen gjør påvirkning lettere å vurdere. # Det spiller ingen rolle hvem som står bak et bilde.`,
  B: `1 # avsender # den som står bak et budskap
1 # målgruppe # de budskapet er laget for
1 # propaganda # bevisst, ensidig påvirkning med sterke virkemidler
2 # utvalg # hva som er tatt med, og hva som er valgt bort
2 # retusjering # å endre et bilde etter at det er tatt
2 # slagord # kort setning som er lett å huske
3 # akse # linjen med tall langs et diagram
3 # manipulerende design # utforming som lurer deg til å velge noe
3 # umenneskeliggjøring # å vise folk som dyr, ting eller monstre
4 # samvariasjon # at to ting endrer seg samtidig
4 # retorikk # kunsten å overbevise
5 # avsløre # å vise hvordan noe egentlig henger sammen
5 # troverdighet # hvor mye andre kan stole på deg`,
  K: `1 # Du skal vurdere et diagram. Sett sjekken i rekkefølge. # les tittelen|finn nullen på aksen|les tallene|sammenlign høydene|finn kilden # # Hva må du vite før du sammenligner?
3 # Du får et innlegg som gjør deg sint. Hva er en god rekkefølge? # stopp opp|spør hva bildet vil at du skal føle|finn avsenderen|sjekk en annen kilde|bestem om du vil dele # # Når er du mest utsatt for å bli lurt?
4 # Lag en redelig kampanje. Sett arbeidet i rekkefølge. # finn opplysninger og kilder|bestem hvem du vil nå|velg virkemidler|test om noen misforstår|rett det opp og oppgi avsender # # Hva må være på plass før du velger virkemidler?`,
  Y: `1 # Den som står bak et budskap, er [avsenderen|målgruppen]. De det er laget for, er [målgruppen|avsenderen]. #
2 # Merket «Retusjert person» skal stå øverst til [venstre|høyre] og dekke ca. [7|70] % av bildet. #
3 # Dobles både høyde og bredde, blir flaten [fire|to] ganger så stor. #
4 # At to ting øker samtidig, heter [samvariasjon|årsak]. Det beviser [ikke|alltid] at den ene skaper den andre. #
5 # Et sterkt bilde er redelig når [innholdet stemmer|alle blir rørt], og når [avsenderen|skrifttypen] er kjent. #`,
  S: [{ n: [1, 5], sp: "Hva spiller dette mest på?", k: ["Tillit", "Følelser", "Fornuft"], hint: "Skal du stole på noen, kjenne noe eller regne på noe?", t: `0 # «Anbefalt av tannleger»
0 # en kjent idrettsutøver holder produktet
0 # logoen til en gammel bedrift, «siden 1890»
1 # en valp i regnet
1 # en familie som gråter av glede på flyplassen
1 # dyster musikk og en tom huske
2 # en tabell som sammenligner pris per kilo
2 # et diagram over strømforbruk
2 # «Varer dobbelt så lenge i test, se målingene»` }, { n: [2, 4], sp: "Trenger reklamen merket «Retusjert person»?", k: ["Ja", "Nei"], hint: "Er kroppens form, størrelse eller hud endret etter at bildet ble tatt?", t: `0 # Midjen er gjort smalere.
0 # En kvise er fjernet.
0 # Huden er glattet med et filter.
0 # Beina er gjort lengre.
0 # Leppene er gjort større på bildet.
1 # Modellen har sminke.
1 # Bakgrunnen er byttet ut.
1 # Hele bildet er gjort lysere.
1 # Hårfargen er endret.
1 # Modellen har på seg hæler.` }],
  rask: `Se først etter i diagrammet # nullen # fargen|rammen|skriften
Dobbelt høyt og bredt # 4 ganger flaten # 2 ganger flaten|3 ganger flaten|8 ganger flaten
Tre ganger høyt og bredt # 9 ganger flaten # 3 ganger flaten|6 ganger flaten|27 ganger flaten
Den som står bak # avsender # målgruppe|motiv|modell
De det er laget for # målgruppe # avsender|opphav|kilde
Merket dekker omtrent # 7 % # 1 %|25 %|50 %
Kort og lett å huske # slagord # ingress|fotnote|kilde
Kunsten å overbevise # retorikk # rytmikk|estetikk|logistikk
Klokke som teller ned # tidspress # tillit|fornuft|humor
Hvit frakk skaper # tillit # frykt|latter|savn
Fra 50 til 55 # 10 % mer # 5 % mer|55 % mer|50 % mer
Stiger samtidig # samvariasjon # årsak|bevis|utvalg`
});

/* ============================== 17. EKSPERIMENTER MED PLAN ============================== */
const varianter = (r, n) => { const f = r.hel(2, 6), t = r.hel(2, 5), s = r.hel(2, 4); return n < 4 ? { type: "tall", sp: `Du vil prøve **${f} farger** og **${t} teknikker** i alle kombinasjoner. Hvor mange prøver blir det?`, svar: f * t, enhet: "prøver", losning: `${f} · ${t} = **${f * t}**. Lag dem små, for eksempel 6 · 6 cm, og i et rutenett, så kan du sammenligne.`, hint: "Hver farge skal prøves med hver teknikk." } : { type: "tall", sp: `Du kan variere **${f} farger**, **${t} papirtyper** og **${s} verktøy**. Du har tid til halvparten av alle kombinasjonene. Hvor mange prøver blir det? Rund ned.`, svar: Math.floor(f * t * s / 2), enhet: "prøver", losning: `${f} · ${t} · ${s} = ${f * t * s} kombinasjoner. Halvparten er **${Math.floor(f * t * s / 2)}**. Velg dem som er mest ulike, så lærer du mest.`, hint: "Gang de tre tallene, og del på to." }; };
const kodeE = (f, a, l, v) => `farge ${f}; tykk 4; gjenta ${a} { gå ${l}; snu ${v} }`;
const kodeeks = (r, n) => { const f = r.av(["blå", "rød", "svart", "grønn"]), [a, v] = r.av(n < 4 ? [[4, 90], [6, 60], [3, 120], [8, 45]] : [[4, 90], [6, 60], [3, 120]]), l = a > 6 ? 45 : a > 4 ? 55 : 80, s = kodeE(f, a, l, v); if (n < 4) { const g = [kodeE(f, a, Math.round(l / 2), v), kodeE(f, a, l, v === 90 ? 60 : 90), `farge ${f}; tykk 4; gjenta ${a} { firkant 30; snu ${v} }`]; return { type: "kodebilde", slag: "velg", sp: "Du endrer **én ting om gangen** i et program. Hvilket program har laget dette bildet?", svar: s, feil: r.trekk(g, 2), losning: `Figuren har ${a} like sider på ${l}, og pennen snur ${v} grader hver gang. Endrer du bare ett tall, ser du akkurat hva det tallet gjør.`, hint: "Tell sidene, og se hvor lange de er." }; } const st = `farge ${f}; tykk 3; gjenta 24 { gå 90; snu ${v} }`, sv = `farge ${f}; tykk 3; gjenta 24 { gå 90; snu ${v + 15} }`; return { type: "kodebilde", slag: "lag", sp: "Bildet til venstre er laget ved å endre **bare vinkelen**. Finn verdien som gir samme bilde.", start: st, svar: sv, losning: `Vinkelen er **${v + 15}** grader. Med ${v} grader går pennen i samme spor hver runde. En liten endring gjør at sporet flytter seg, og da vokser det fram en stjerne eller en krans.`, hint: "Endre litt om gangen, og se om stjernen blir spissere eller rundere." }; };
const blandeks = (r, n) => { const [navn, sv] = r.av([["en klar, varm oransje", { gul: 3, magenta: 1 }], ["en frisk grønn", { gul: 2, cyan: 1 }], ["en mørk, kjølig blå", { cyan: 3, magenta: 1, svart: 1 }], ["en lys turkis", { hvit: 3, cyan: 1 }], ["en lys, varm rosa", { hvit: 3, magenta: 1 }]]); return { type: "fargebland", sp: `Bland fargen på prøven: **${navn}**. Skriv oppskriften i deler, så du kan lage den igjen.`, svar: sv, tuber: ["gul", "magenta", "cyan", "hvit", "svart"], tol: 9, losning: `Én oppskrift er ${og(Object.entries(sv).map(([k, v]) => `${v} ${v > 1 ? "deler" : "del"} ${k}`))}. Modellen er forenklet. Ekte maling kan gi en litt annen farge, og derfor lager du alltid et fargekart selv.`, hint: "Begynn med fargen det er mest av. Svart og magenta er sterke, så ta lite." }; };
lag({
  id: "kh10-eksperiment", kap: "Bilder og opplevelser", navn: "Eksperimenter med plan", ikon: "n = 12", om: "Utforsk visuelle uttrykk systematisk: endre én ting, bruk tilfeldighet med vilje, og ta vare på det du finner.",
  forklar: () => [
    { t: "Å eksperimentere er ikke å gjøre hva som helst. Du stiller et **spørsmål**, for eksempel: «Hva skjer med stemningen når skyggen blir blå i stedet for svart?» Så prøver du, ser og skriver. Da lærer du noe også når resultatet ikke ble slik du ventet." },
    { t: "**Endre én ting om gangen.** Bytter du papir, farge og verktøy samtidig, vet du ikke hva som virket. Lag små prøver i et rutenett: teknikk bortover og farge nedover. Tolv små bilder lærer deg mer enn ett stort." },
    { t: "Monet malte fasaden på den samme katedralen mange ganger. Motivet lå fast, og **lyset** var det som endret seg. En slik **serie** er både kunst og undersøkelse.", f: rad([[F.kunstverk("katedral_blaa", { liten: true, alt: "Monets maleri av en katedral i blått lys" }), "samme fasade"], [F.kunstverk("katedral_sol", { liten: true, alt: "Monets maleri av samme katedral i sollys" }), "annet lys"]], 150) },
    { t: "**Tilfeldighet** kan hjelpe deg forbi vanene dine. Kast terning om farge, dryss sand på våt maling, eller la et program velge vinkelen. Du bestemmer reglene før du begynner, og velger etterpå. Da er det fortsatt ditt.", f: F.kodebilde({ start: "tykk 3; gjenta 12 { farge tilfeldig; sirkel tilfeldig 10 60; snu 30; hopp 30 }", vis: "bilde", fro: 4 }) },
    { t: "**Begrensninger** gjør deg oppfinnsom: bare to farger, bare rette streker, bare ti minutter. Anna Atkins laget blå bilder av alger ved å legge dem rett på lysfølsomt papir i sola. Uten kamera ble formen alt.", f: F.kunstverk("atkins_alge", { alt: "Anna Atkins' blå avtrykk av en alge" }) },
    { t: "Ta vare på **funnene**. Skriv bak på hver prøve: hva du brukte, hvor mye, og hva som skjedde. «Fin» hjelper ikke om en måned. «Saltet sugde fargen, stjerner på 1 cm, vått papir» gjør det." },
    { t: "Til slutt skal du **velge**. Legg alle prøvene på gulvet, gå to skritt bak, og ta bort dem som ligner på noe du alt kan. Det som overrasker, er ofte stedet å gå videre. Så gjør du det en gang til, større og med vilje." },
    { t: "**Prøv selv (60 minutter):** Brett et ark i tolv ruter. Tegn den samme enkle formen i alle. Endre bare **streken** i rad én, bare **fargen** i rad to og bare **størrelsen** i rad tre. Skriv under hva du gjorde.\n\n**Slik vet du at det virker:** En annen kan se hva du har endret i hver rad, og du kan peke på én rute som overrasket deg." }
  ],
  X: [[1.1, 1, 5, varianter], [1.2, 1, 5, kodeeks], [.9, 2, 5, blandeks]],
  T: `1 # Tegn den samme bladformen seks ganger. Endre bare streken. # Formen er omtrent lik|Seks ulike streker er brukt|Ingenting annet er endret # Prøv tykk, tynn, prikket, brutt, dobbel og skjelvende. # # liggende
3 # Tegn et bilde etter disse reglene: bare rette streker, høyst tolv, og alle skal berøre en annen. # Alle strekene er rette|Det er høyst tolv|Hver strek berører minst én annen # Reglene gjør at du må finne nye løsninger.
5 # Lag din egen regel for et bilde, og tegn det regelen gir. # Regelen er skrevet på arket|En annen kunne tegnet etter den|Bildet følger regelen hele veien # Gjør regelen kort: «Tegn en strek, snu arket en kvart runde, gjenta tretti ganger.»`,
  Q: `1 # Hva er en god **start** på et eksperiment? # et spørsmål du ikke vet svaret på # et svar du er helt sikker på|det dyreste papiret i skapet|et ferdig bilde du vil kopiere # Vet du svaret, er det ikke et eksperiment. # Hva vil du finne ut?
1 # Hvorfor endrer du **én ting om gangen**? # Da ser du hva som virket. # Da varer malingen lenger.|Da blir alle bildene like.|Da slipper du å skrive noe. # Endrer du tre ting, kan hvem som helst av dem være årsaken. # Hva skyldes forskjellen?
1 # Hva kalles flere bilder av **samme motiv** med noe som endrer seg? # en serie # en collage|en ramme|en signatur # Monet laget mange. # Hva kaller du flere som hører sammen?
1 # Hva bør stå **bak på** en prøve? # hva du brukte, og hva som skjedde # hvor gammel du er|hvor lenge du var trøtt|hva naboen laget # Da kan du lage den igjen. # Hva har du glemt om en måned?
1 # Hvilken prøvestørrelse er lurest når du skal teste **mange** ideer? # små ruter på noen centimeter # hele veggen i klasserommet|så stort som arket tillater|én prøve per rull med papir # Små prøver er raske, og det er lettere å våge. # Hva rekker du på en time?
2 # Hva er **likt** i disse to bildene av Monet? # motivet # lyset|fargene|tidspunktet på dagen # Fasaden er den samme. Fargene følger lyset. # Hva kunne han ikke flytte på? # a:katedral_blaa+a:katedral_sol
2 # Hvordan laget **Anna Atkins** dette bildet? # Hun la planten på papir i sollys. # Hun malte det med blått blekk.|Hun tok det med et stort kamera.|Hun skar det ut i tre. # Papiret er lysfølsomt. Der planten skygget, ble det hvitt. # Hvorfor er omrisset så skarpt? # a:atkins_alge
2 # Hva kan **salt på våt akvarell** gi? # små stjerner der saltet suger # en blank overflate som glass|riller etter en kam|en helt jevn flate # Saltet trekker til seg vann og flytter fargen. Børst det av når alt er tørt. # Hva gjør salt med vann?
2 # Hva er vitsen med å si «bare **to farger**»? # Du må finne løsninger du ellers ikke ville sett. # Det er forbudt å bruke tre.|Bildet blir alltid billigere og bedre.|Da kan ingen kritisere det. # Regler tar bort noen valg, så du kan bruke kreftene på de andre. # Hva gjør du når du ikke kan bruke det vanlige?
2 # Du kaster **terning** om hvilken farge neste strek får. Hvem har laget bildet? # du, for du lagde reglene og velger resultatet # terningen, for den bestemte fargene|ingen, for det var tilfeldig|den som lagde malingen # Tilfeldighet er et verktøy. Du bestemmer hvor mye den skal styre. # Hvem bestemte at terningen skulle brukes?
3 # Du prøver ny pensel, nytt papir og ny farge samtidig, og bildet blir **mye bedre**. Hva er problemet? # Du vet ikke hva som gjorde det. # Du kan ikke bruke bildet til noe.|Bildet er da ikke ditt eget.|Du har brukt for lite maling. # Bytt tilbake én ting om gangen, så finner du svaret. # Hva ville du gjort neste gang?
3 # Hvilket spørsmål er lettest å **undersøke med prøver**? # Hva skjer når bakgrunnen blir mørkere? # Hva er kunst?|Hvem er den beste maleren i verden?|Hvorfor finnes det farger? # Et godt spørsmål kan besvares ved å gjøre noe og se. # Hva kan du endre med hendene?
3 # Rutene til Mondrian har få farger og rette linjer. Hvordan kan du **bruke metoden** uten å kopiere bildet? # lage egne regler med få byggeklosser # tegne av bildet og bytte ramme|bruke de samme feltene i samme rekkefølge|skrive navnet hans under ditt # Metoder og ideer er frie. Bildet du lager, må være ditt. # Hva er regelen bak bildet? # a:mondrian_rute
3 # Et program tegner tolv sirkler med **tilfeldig størrelse mellom 10 og 60**. Hva kan du si om neste bilde? # Det blir ulikt, men i samme familie. # Det blir nøyaktig likt det første.|Det kan få hundre sirkler.|Det blir alltid finere enn det forrige. # Reglene ligger fast. Tallene varierer innenfor grensene. # Hva er bestemt, og hva er tilfeldig?
3 # Prøven ble **ikke slik du ville**, men viser noe du aldri har sett før. Hva gjør du? # skriver ned hvordan den ble til # kaster den før noen ser den|maler over den med hvitt|later som den var planlagt # Metoden kan være nyttig i et annet bilde. # Er funnet det samme som bildet?
4 # Hvordan kan du best undersøke om **kalde skygger** gjør et portrett mer uhyggelig? # vise to like bilder med ulik skygge til flere # spørre deg selv om du liker blått|lage ett bilde og si hva det betyr|lese hva andre har skrevet om blått # Alt er likt unntatt skyggen. Da er det den folk svarer på. # Hva må være likt, og hva må være ulikt?
4 # Du har laget **24 prøver**. Hva er den beste måten å velge på? # legge dem ut og se etter det som overrasker # ta den første du laget|la den som liker blått, bestemme|velge den som ligner mest på noe kjent # Det kjente kan du fra før. Det overraskende gir deg noe nytt å jobbe med. # Hvor er det mest å lære?
4 # Eksperimentet ga samme resultat tre ganger. Hva kan du **trygt** skrive? # Under disse forholdene ble det slik. # Slik blir det for alle, alltid.|Resultatet er bevist for all maling.|Tre ganger er for lite til å si noe. # Skriv hvilke forhold du hadde: papir, fuktighet, mengde. # Hva har du faktisk prøvd?
4 # Muybridge fotograferte en hest i løp med **mange kameraer**. Hva gjorde rekken av bilder mulig? # å se det øyet ikke rekker å oppfatte # å gjøre hesten raskere enn før|å få farger på gamle bilder|å se inn i hodet på hesten # Bildene viste at alle fire beina kan være i lufta samtidig. Et visuelt eksperiment ga ny kunnskap. # Hva skjer for fort for deg? # a:muybridge
4 # Hva skiller et **uttrykk** fra en **teknikk**? # Teknikken er måten, uttrykket er virkningen. # Teknikken er gammel, uttrykket er nytt.|Uttrykket kan læres, teknikken kan ikke.|Det er to ord for samme pensel. # Samme teknikk kan gi rolige og urolige uttrykk. Det er forskjellen du utforsker. # Hva gjør du, og hva ser vi?
5 # Du har funnet et uttrykk du **mestrer**, og alle roser det. Hvordan kommer du videre? # innføre en begrensning som tar bort det trygge # lage det samme bildet tjue ganger til|slutte mens det er på topp|spørre om flere kan rose det # Bytt hånd, format eller materiale. Du vil bli dårligere først, og det er meningen. # Hva kan du nesten uten å tenke?
5 # To elever har **samme regel** og får helt ulike bilder. Hva viser det? # En regel gir rom for egne valg. # Den ene har fulgt regelen feil.|Regler virker ikke i kunst.|Tilfeldigheter finnes ikke. # Tolkningen mellom linjene er din. Prøv å skrive en regel som gir like bilder, så ser du hvor vanskelig det er. # Hva sto ikke i regelen?
5 # Du vil bruke **aske fra bålet** i maling. Hva må du gjøre før du bruker det i det store verket? # prøve om den sitter fast og tåler tid # finne et fint navn på fargen|male hele verket og se etterpå|blande inn så mye som mulig # Bland med et bindemiddel, la det tørke, gni og bøy. Asken må være helt kald, og du bør unngå å puste inn støvet. # Hva kan skje med verket om et år?
5 # Læreren ber om **prosess og resultat**. Du har ett ferdig bilde og ingen prøver. Hva er mest ærlig å vise? # hva du valgte, og hva du ville prøvd # prøver du lager etterpå og daterer tilbake|bare bildet, og si at det kom av seg selv|en annens prøver uten å nevne det # Du kan alltid gjøre nye prøver nå, men si at de er laget etterpå. # Hva er sant om arbeidet?`,
  P: `1 # Et eksperiment starter med et spørsmål. # Å eksperimentere er å gjøre ting helt uten plan.
1 # Små prøver gir mange svar på kort tid. # Et eksperiment må være et stort, ferdig bilde.
2 # En serie viser hva som skjer når noe endres. # En serie er flere bilder av helt ulike ting.
2 # Tilfeldighet kan brukes med vilje. # Er noe tilfeldig, kan det ikke være kunst.
3 # Et mislykket bilde kan inneholde et nyttig funn. # Prøver som ikke ble fine, er bortkastet.
3 # Ideer og metoder er fri til bruk. # Du kan ikke bruke rette linjer og få farger, for det eier Mondrian.
4 # Sammenligning krever at resten er likt. # Jo flere ting du endrer, jo mer lærer du om hver av dem.
4 # Notater gjør at du kan gjenta et resultat. # Du husker alltid hvordan du gjorde det.
5 # Å bytte ut det trygge kan gi utvikling. # Når du har funnet din stil, bør du holde deg til den.
5 # Prøver som er laget i ettertid, skal merkes slik. # Det er greit å datere prøver tilbake når ingen spør.`,
  B: `1 # serie # flere bilder som hører sammen og varierer noe
1 # prøve # liten test av farge, teknikk eller materiale
1 # variasjon # samme ting på en litt annen måte
2 # begrensning # regel som gjør at du har færre valg
2 # tilfeldighet # noe som ikke er bestemt på forhånd
2 # cyanotypi # blått fotografisk trykk laget med sollys
3 # variabel # det du endrer i et forsøk
3 # monotypi # trykk som bare kan lages i ett eksemplar
3 # generativ kunst # kunst laget av regler eller kode
4 # systematisk # etter en plan, steg for steg
4 # uttrykk # virkningen formen, fargen og materialet har
5 # serendipitet # å finne noe verdifullt mens man leter etter noe annet
5 # dokumentere # å skrive ned eller ta bilde så det kan vises senere`,
  K: `1 # Sett et eksperiment i rekkefølge. # still et spørsmål|lag små prøver|skriv ned hva som skjedde|velg det du vil videre med|lag det større # # Når vet du hva du skal velge?
3 # Slik lager du en monotypi. Sett stegene i rekkefølge. # rull ut farge på en glatt plate|tegn i fargen med en pinne|legg papiret forsiktig på|gni på baksiden|løft papiret av fra ett hjørne # Hvert trykk blir ulikt, for det meste av fargen følger med første gang. # Når må motivet være ferdig?
4 # Du vil finne ut om papirtypen betyr noe. Sett arbeidet i rekkefølge. # velg tre papirer|bestem hva som skal være likt|mal samme form på alle|la dem tørke like lenge|sammenlign og skriv en grunn # # Hva må være bestemt før du maler?`,
  Y: `1 # Flere bilder av samme motiv med noe som endrer seg, er en [serie|sum]. #
2 # Anna Atkins brukte [sollys|et kamera] og fikk [blå|røde] bilder. #
3 # Det du endrer i et forsøk, heter en [variabel|kopi]. Resten skal være [likt|ulikt]. #
4 # [Teknikken|Uttrykket] er måten du arbeider på, og [uttrykket|teknikken] er virkningen vi ser. #
5 # Kunst laget av regler eller kode kalles [generativ|figurativ]. Den som lager [reglene|skjermen], er kunstneren. #`,
  S: [{ n: [1, 4], sp: "Kan spørsmålet undersøkes med prøver?", k: ["Ja, prøv det", "Nei, for vidt"], hint: "Kan du gjøre noe i dag og se svaret?", t: `0 # Hva skjer når malingen er tynnere?
0 # Hvilket papir gir skarpest strek?
0 # Ser figuren større ut mot mørk bunn?
0 # Hvor lenge må salt ligge på våt farge?
0 # Blir mønsteret roligere med færre farger?
1 # Hva er meningen med kunst?
1 # Hvilken farge er best?
1 # Hvorfor finnes mennesker?
1 # Er alle bilder like viktige?
1 # Hva er skjønnhet?` }, { n: [2, 5], sp: "Hva er det som er endret i serien?", k: ["Strek", "Farge", "Utsnitt"], hint: "Er det linjen, fargen eller hvor mye vi ser?", t: `0 # Samme eple, først med tynn og så med hakkete kontur.
0 # Samme hus med rette og så skjelvende linjer.
0 # Samme fugl prikket i stedet for tegnet.
1 # Samme stol i blått, rødt og grått.
1 # Samme gate med varme og kalde skygger.
1 # Samme blad i tre toner av grønt.
2 # Samme ansikt helt, halvt og bare øyet.
2 # Samme tre langt unna og så bare barken.
2 # Samme hånd med og uten arm.` }],
  rask: `Samme motiv, noe endres # serie # collage|ramme|signatur
Det du endrer # variabel # konstant|kilde|motiv
5 farger, 4 teknikker # 20 prøver # 9 prøver|54 prøver|10 prøver
3 · 2 · 4 varianter # 24 # 9|14|12
Blått trykk med sollys # cyanotypi # tresnitt|akvarell|linosnitt
Trykk i ett eksemplar # monotypi # litografi|kopi|stempel
Regel som gir færre valg # begrensning # variasjon|kontrast|frihet
Kunst laget av kode # generativ # figurativ|klassisk|plastisk
Malte samme katedral ofte # Monet # Munch|Goya|Savio
Fotograferte hest i løp # Muybridge # Atkins|Hine|Cameron
Blå algebilder # Anna Atkins # Oda Krohg|Hine|Kollwitz
Endre om gangen # én ting # tre ting|alt|ingenting`
});

/* ============================== 18. ROM, LYS, LYD OG VR ============================== */
const stemlys = (r, n) => { const [t, m, x, hv] = r.av([["en varm **oransje** solnedgang", { rod: [90, 100], gronn: [40, 60], bla: [0, 15] }, { r: 100, g: 50, bl: 0 }, "Mye rødt og litt grønt gir oransje lys."], ["et kjølig, **dempet blått** rom, som under vann", { rod: [0, 15], gronn: [20, 45], bla: [60, 85] }, { r: 5, g: 30, bl: 70 }, "Mest blått, litt grønt og nesten ikke rødt."], ["et **dempet, nøytralt** lys der ingen farge dominerer", { rod: [35, 50], gronn: [35, 50], bla: [35, 50] }, { r: 40, g: 40, bl: 40 }, "Like mye av alle tre gir hvitt. Skru alle ned like mye for å dempe."], ["et dypt **fiolett** scenelys", { rod: [45, 65], gronn: [0, 10], bla: [85, 100] }, { r: 55, g: 0, bl: 100 }, "Mye blått og omtrent halvt så mye rødt."]]); return { type: "sim", sp: `Rommet skal få ${t}. Still inn de tre lyskasterne.`, sim: "lysbland", start: { r: 100, g: 100, bl: 100 }, maal: m, riktige: x, losning: `${hv} Rødt ${x.r} %, grønt ${x.g} % og blått ${x.bl} % virker. Prøv lyset i det ekte rommet, for veggfargen blander seg inn.`, hint: "Lys blandes på en annen måte enn maling. Rødt og grønt lys sammen blir gult." }; };
const flyt10 = (r, n) => { const p = r.av([2, 3, 4, 5, 6]), m = r.av([2, 3, 4, 5]), t = r.av([1, 2, 3]); return n < 4 ? { type: "tall", sp: `Et opplevelsesrom har plass til **${p}** om gangen. En runde tar **${m} minutter**, og det tar **1 minutt** å bytte gruppe. Hvor mange får oppleve det på **${(m + 1) * 10} minutter**?`, svar: p * 10, enhet: "personer", losning: `Hver runde tar ${m} + 1 = ${m + 1} minutter. ${(m + 1) * 10} : ${m + 1} = 10 runder. 10 · ${p} = **${p * 10}**.`, hint: "Ta med tida det tar å bytte." } : { type: "tall", sp: `**${p * 24} elever** skal gjennom et rom med plass til **${p}**. Hver runde tar **${m} minutter** pluss **1 minutt** bytte. Hvor mange **minutter** tar det til sammen?`, svar: 24 * (m + 1), enhet: "minutter", losning: `${p * 24} : ${p} = 24 runder. 24 · ${m + 1} = **${24 * (m + 1)} minutter**. Blir det for lenge, kan dere korte ned runden eller lage to like rom.`, hint: "Finn antall runder først." }; };
const video10 = (r, n) => { const b = r.av([12, 24, 25, 30]), s = r.av([5, 10, 20, 40]); return { type: "tall", sp: `En film på veggen skal gå i **${s} sekunder** med **${b} bilder** i sekundet. Hvor mange bilder blir det?`, svar: b * s, enhet: "bilder", losning: `${b} · ${s} = **${tall(b * s)}**. Tegner dere selv, kan dere bruke færre bilder i sekundet eller la en kort sløyfe gå om igjen.`, hint: "Bilder i sekundet ganger antall sekunder." }; };
Object.assign(FIG, { oransjelys: () => F.sim("lysbland", { r: 100, g: 50, bl: 0 }), lavtlys: () => F.sim("lyskilde", { form: "alle", ret: 45, hoy: 20 }) });
lag({
  id: "kh10-opplevelse", kap: "Bilder og opplevelser", navn: "Lag en opplevelse", ikon: "360°", om: "Bruk rom, lys, lyd, projeksjon og VR til å lage noe folk går inn i, trygt og åpent for alle.",
  forklar: () => [
    { t: "Et bilde ser du **på**. En opplevelse går du **inn i**. Da er det du som komponerer tida: Hva møter folk først, hva skjer midtveis, og hva sitter de igjen med? Tegn det som en linje med følelser: nysgjerrig, usikker, overrasket, rolig." },
    { t: "Lys er det raskeste virkemiddelet. Når lyset fra flere lyskastere treffer samme sted, **legges fargene sammen**: rødt og grønt blir gult, og alle tre blir hvitt. Dette rommet får oransje lys av mye rødt og halvt så mye grønt.", f: FIG.oransjelys() },
    { t: "**Retningen** på lyset lager drama. Lavt lys gir lange skygger, også av små ting. En lommelykt på gulvet kan gjøre en pappskog til en hel verden. Ingen lampe skal stå tett inntil papir eller stoff.", f: FIG.lavtlys() },
    { t: "**Lyd** forteller hvor vi er før øynene gjør det. Ta opp ekte lyder: skritt på grus, en dør, vann. Lag tre lag: noe som varer hele tida, noe som gjentas, og én lyd som overrasker. Stillhet er også lyd." },
    { t: "I **VR** (virtuell virkelighet) ser du bare den digitale verdenen. I **AR** (utvidet virkelighet) ligger det digitale oppå den ekte. **Projeksjon** legger bildet på ekte flater, som en vegg eller en kjole. Du kan prøve ideen uten utstyr: tegn omgivelsene på et langt papir, bøy det til en ring og sett hodet inni." },
    { t: "Noen blir **kvalme** i VR når bildet beveger seg og kroppen står stille. La folk sitte, hold rundene korte, flytt aldri bildet for dem, og si at de kan ta av brillene når som helst. Rommet rundt må være ryddig, og én person passer på." },
    { t: "En god opplevelse er åpen for flere:\n- 1,5 meter fri plass å snu en rullestol på\n- tekst til det som blir sagt, og lyd eller noe å ta på til det som vises\n- **ikke raske blink**, for de kan utløse anfall hos noen\n- et skilt ute om hva som venter, og en utgang som er lett å finne" },
    { t: "**Prøv selv (to økter):** Lag et rom i en skoeske om et sted du husker. Bruk én lykt utenfra, én lyd fra telefonen og høyst tre ting. Lag et kikkhull i øyehøyde.\n\n**Slik vet du at det virker:** Tre som kikker inn, bruker omtrent det samme ordet om stemningen, uten at du har sagt hva du ville." }
  ],
  I: [{ b: "mikrokort", n: [2, 4], sp: "Kortet styrer lyset i et opplevelsesrom. Hva er delen med spørsmålstegnet?", d: `2 # knapp # delen der publikum kan trykke # En knapp er en inngang. Programmet merker trykket.
3 # sensor # delen som kan merke at det blir mørkt # En sensor måler noe i omgivelsene.
3 # hjerne # delen som kjører programmet # Mikrokontrolleren avgjør hva som skal skje.` }],
  X: [[1.3, 1, 5, stemlys], [1, 2, 5, flyt10], [.6, 2, 4, video10]],
  T: `2 # Tegn et rom sett ovenfra, med veien folk skal gå gjennom opplevelsen din. # Inngang og utgang er merket|Tre stopp er nummerert|Det er plass til å snu en rullestol # Bruk en stiplet linje til veien. # # liggende
4 # Tegn en følelseslinje for en opplevelse på tre minutter. # Tida går bortover|Det er minst ett høydepunkt|Det står hva som skjer der linjen svinger # Oppover kan bety spent og nedover rolig. Skriv hva du har valgt. # # liggende`,
  Q: `1 # Hva kan endre **stemningen i et rom** på ett sekund, uten at noe flyttes? # lyset # møblene|gulvet|takhøyden # Prøv selv: slå av taklampa, og sett en liten lampe på gulvet. # Hva har en bryter?
1 # Hva betyr **VR**? # virtuell virkelighet # vanlig romdesign|vridd retning|visuell rytme # Brillene stenger ute den ekte verdenen. # Hva er «virtuell»?
1 # Hva er en **installasjon**? # et verk som tar i bruk rommet # et maleri i gullramme|et program på en telefon|en liste over verk # Den kan bestå av ting, lys, lyd og bevegelse. # Kan du gå inn i det?
1 # Hvilket lys gir **lange skygger**? # lavt lys fra siden # sterkt lys rett ovenfra|jevnt lys fra alle kanter|lys i en annen farge # Det er slik om kvelden når sola står lavt. # Når på dagen er din egen skygge lengst?
1 # En i klassen blir kvalm med VR-briller. Hva gjør du? # hjelper med å ta dem av # ber eleven holde ut til runden er slutt|skrur opp lyden|snur eleven rundt # Sett eleven på en stol, og vent til det går over. # Hva er det som gjør eleven uvel?
2 # Hva er forskjellen på **AR** og VR? # AR legger noe oppå den ekte verden. # AR er bare lyd, og VR er bare bilde.|AR er for voksne, og VR er for barn.|AR er tegnet for hånd, og VR er filmet. # Et møbel du kan plassere i din egen stue på skjermen, er AR. # Kan du fortsatt se rommet du står i?
2 # Hvorfor blir noen **kvalme** i VR? # Øynene ser bevegelse som kroppen ikke kjenner. # Fargene er sterkere enn i virkeligheten.|Brillene lukter av plast.|Lyden kommer fra begge sider. # Det ligner på bilsyke. Der er det ofte omvendt: kroppen kjenner en bevegelse øynene ikke ser. # Hva er uenig med hva?
2 # Dere bruker lydene **skritt, dør og klokke**. Hvilken rolle passer best for klokka? # en rytme som gjentas # den eneste lyden folk hører|en overraskelse hvert sekund|en erstatning for lyset # Jevne lyder gir puls og kan bygge spenning når de stopper. # Hvordan går en klokke?
2 # Hva bør stå **utenfor** et mørkt rom med høy lyd? # hva som venter der inne # at alle må gå inn, også de som ikke vil|hele slutten på historien|bare navnet på høyttaleren # Da kan folk velge selv, og overraskelsen er fortsatt der. # Hva ville du ønsket å vite?
2 # Hva er **projeksjon** på en bygning? # bilder av lys på fasaden # maling som varer i mange år|en tegning av huset ovenfra|en sprekk i muren # Bygget er uskadd når lyset slås av. Du må likevel ha lov av eieren. # Hva lager bildet?
3 # Et rom skal få folk til å kjenne seg **små**. Hvilket grep er sterkest? # svært store ting # små ting plassert på et lavt bord|klart lys og mange skilt|en stol til alle # Louise Bourgeois laget en edderkopp så stor at folk kan gå under den. # Hva er høyere enn deg?
3 # Publikum går **rett gjennom** uten å stoppe. Hva bør dere prøve først? # gi dem noe å gjøre # gjøre teksten på skiltet dobbelt så lang|slå av alt lyset|be dem gå saktere # En åpning å kikke inn i eller noe å løfte på gir en grunn til å stoppe. # Hva får deg til å stanse?
3 # Hvorfor er **raske blink** en dårlig idé i en åpen utstilling? # De kan utløse anfall hos noen som ser dem. # De bruker opp all strømmen.|De gjør veggene varme.|De får lyden til å hakke. # Bruk myke overganger. Et varselskilt er ikke nok når du kan velge bort blinkene. # Hvem kan bli skadet?
3 # Lyskasterne gir perfekt hvitt på papiret, men i rommet blir alt **gulaktig**. Hva er mest sannsynlig? # Veggene er malt gule. # Lyset er for fort.|Kablene er for korte.|Rommet har for høyt tak. # Lys tar med seg farge fra flatene det treffer. Heng opp hvitt stoff. # Hva treffer lyset på veien?
3 # Historien fortelles bare med **lyd**. Hva gjør dere for den som ikke hører? # viser den også med tekst eller tegning # skrur lyden så høyt den kan gå|sier at rommet ikke passer for alle|deler ut øreplugger # Vibrasjon i gulvet kan også fungere. Planlegg det fra starten, da blir det bedre enn når det legges til etterpå. # Hvilke andre sanser kan få historien?
4 # Et VR-verk lar deg **stå på en smal planke** høyt over en by. Du vet at gulvet er trygt, men beina skjelver. Hva viser det? # Kroppen reagerer på det øynene ser. # Planken i brillene er ekte.|VR virker bare på dem som er redde.|Gulvet må være skjevt. # Derfor har den som lager slikt, ansvar. Skremsel kan bli for mye. # Hvem trodde på bildet: hodet eller kroppen?
4 # Ti lamper, sju lyder og fire skjermer gjør rommet **slitsomt**. Hva er den beste løsningen? # velge én hovedting # legge til musikk som dekker bråket|gjøre alt litt sterkere|be folk lukke øynene # Som i et bilde må noe være viktigst. Prøv å slå av én ting om gangen. # Hva skal folk huske?
4 # Et digitalt museum gir **alle** tilgang til verkene hjemmefra. Hva går likevel tapt? # størrelsen og nærværet # muligheten til å se detaljer|opplysninger om kunstneren|tida du kan bruke # Digitalt kan du forstørre mer enn i salen, men du merker ikke at bildet er tre meter høyt. # Hva kjenner kroppen foran et stort verk?
4 # Hva er den tryggeste måten å teste et **mørkt** opplevelsesrom på? # gå gjennom med lyset på først # slippe inn hele klassen samtidig|teste det alene om kvelden|låse døra så ingen går ut # Se etter kabler, skarpe kanter og stengte veier. Rømningsveien skal alltid være fri. # Hva må du vite før det blir mørkt?
4 # Hvilken opplevelse **bruker VR** til noe et maleri ikke kan? # å oppdage noe bak ryggen # å se et stort landskap rett forfra|å lese en lang tekst|å studere et stille portrett # Velg teknologi når den gir noe nytt, ikke fordi den er ny. # Hva kan du gjøre med hodet?
5 # Dere har **ett rom, tre minutter og ingen skjermer**. Temaet er «å vente». Hvilken idé er sterkest? # en stol, en tikkende lyd og en dør på gløtt # en film om historien til klokka|et skilt der det står «vent»|tjue plakater med travle folk # Publikum får kjenne på ventingen selv. # Hvordan kan rommet gjøre det det handler om?
5 # Et verk **samler inn ansiktsuttrykk** og viser dem på veggen etterpå. Hva må være på plass? # klart ja på forhånd # et kamera ingen legger merke til|et løfte om at bildene er pene|en lang tekst folk får se til slutt # Bilder av ansikter er personopplysninger. Lag også en plan for sletting. Ofte kan ideen løses uten å lagre noe. # Hva vil du vite før du stiller deg foran kameraet?
5 # Dere må velge mellom **ti VR-briller i en time** og materialer til et rom hele skolen kan bygge videre på. Hva bør avgjøre? # hva ideen trenger # hva som er nyest|hva som koster mest|hva naboskolen har # Skriv ned hva publikum skal oppleve, og se hvilken løsning som gir det. # Er teknologien målet eller middelet?
5 # Alle sier «kult!», men **ingen** kan si hva opplevelsen handlet om. Hva er det beste neste steget? # bestemme ett poeng og kutte resten # legge til flere effekter så det blir enda kulere|skrive forklaringen på hver vegg|si at kunst ikke skal bety noe # Det kan være greit at noe bare er gøy, men da bør det være et valg. # Var det meningen?`,
  P: `1 # Alle tre lysfargene sammen gir hvitt. # Alle tre lysfargene sammen gir svart.
1 # Man kan prøve en romlig idé i en skoeske. # Du må ha dyrt utstyr for å lage en opplevelse.
2 # Stillhet kan være et virkemiddel. # Det må være lyd hele tida for å skape stemning.
2 # Folk bør få vite hva som venter i et mørkt rom. # Et varsel ødelegger alltid opplevelsen.
3 # Fargen på veggen endrer lyset i rommet. # Lys ser likt ut i alle rom.
3 # Tekst og lyd sammen gjør at flere får med seg historien. # Det holder å tilpasse når noen klager.
4 # Teknologi er et middel. # Jo nyere teknologi, jo bedre kunst.
4 # Kroppen kan reagere på noe hodet vet er falskt. # VR kan ikke skremme deg når du vet at det ikke er ekte.
5 # Et verk som bruker kamera, kan ofte løses uten å lagre bilder. # Når noen går inn i et kunstverk, har de sagt ja til alt.
5 # Å ta bort noe kan gjøre opplevelsen sterkere. # Flere effekter gir alltid større virkning.`,
  B: `1 # installasjon # verk som tar i bruk et helt rom
1 # VR # digital verden som stenger ute den ekte
1 # AR # digitale ting lagt oppå den ekte verden
2 # projeksjon # bilde laget av lys på en flate
2 # lydbilde # alle lydene som til sammen gir et sted
2 # additiv blanding # blanding av lys, som blir lysere
3 # sanselig # noe som merkes med kroppen og sansene
3 # universell utforming # å lage noe som flest mulig kan bruke
3 # sløyfe # film eller lyd som starter på nytt av seg selv
4 # dramaturgi # hvordan spenning bygges opp og løses
4 # interaksjon # at noe skjer mellom verket og den som bruker det
5 # nærvær # følelsen av å være til stede et sted
5 # innlevelse # å bli helt oppslukt av noe`,
  K: `1 # Sett planleggingen av et opplevelsesrom i rekkefølge. # bestem hva folk skal kjenne|tegn rommet ovenfra|bygg en liten modell|test med noen få|åpne for alle # # Hva må du vite før du tegner?
3 # Noen skal prøve VR-brillene hos dere. Hva er en god rekkefølge? # rydd gulvet|fortell hva som venter|sett personen på en stol|start en kort runde|spør hvordan det gikk # # Hva må være trygt før brillene er på?
4 # Lag et lydbilde. Sett stegene i rekkefølge. # bestem stedet|ta opp flere lyder enn du trenger|velg tre lag|juster styrken|la noen høre det ferdige med lukkede øyne # # Når vet du hvilke lyder du skal velge?`,
  Y: `1 # Rødt og blått lys blir [magenta|gult]. Rødt og grønt blir [gult|magenta]. #
2 # I [AR|VR] ser du fortsatt rommet rundt deg. I [VR|AR] ser du bare det digitale. #
3 # En rullestol trenger en snusirkel på [1,5|0,5] meter. #
4 # Hvordan spenningen bygges opp, heter [dramaturgi|geometri]. #
5 # Skal et verk ta bilder av folk, må de ha sagt [ja|ingenting] på forhånd, og bildene bør [slettes|deles] etterpå. #`,
  S: [{ n: [1, 4], sp: "VR, AR eller projeksjon?", k: ["VR", "AR", "Projeksjon"], hint: "Ser du bare det digitale, begge deler, eller lys på en ekte flate?", t: `0 # Du står på Mars og ser ingenting av klasserommet.
0 # Du går rundt i et hus som ikke er bygd ennå, og ser ikke rommet du står i.
0 # Du svømmer med hval mens du sitter på en stol.
1 # Skjermen viser stua di med en sofa du vurderer.
1 # Et filter setter en hatt på hodet ditt.
1 # Telefonen viser en pil på den ekte gata.
2 # Regn av lys renner ned rådhusveggen.
2 # En hvit kjole skifter mønster på scenen.
2 # Skyer glir over taket i gymsalen.` }, { n: [2, 5], sp: "Trygt og åpent, eller noe som må endres?", k: ["Bra løsning", "Må endres"], hint: "Tenk på den som sitter, ikke hører, er redd eller lett snubler.", t: `0 # Utgangen er merket med lys.
0 # Lyden har tekst på veggen.
0 # Kikkhull i to høyder.
0 # Kablene ligger tapet langs veggen.
0 # Et skilt forteller at det blir mørkt.
1 # Lyset blinker raskt i hele rommet.
1 # Stoff henger inntil en varm lampe.
1 # Døra er stengt med en benk.
1 # Teksten er hvit på lysegul bunn.
1 # Man må klatre over en kasse for å komme inn.` }],
  rask: `Rødt + grønt lys # gult # brunt|blått|svart
Rødt + blått lys # magenta # gult|cyan|grønt
Grønt + blått lys # cyan # magenta|gult|rødt
Alle tre lysfargene # hvitt # svart|brunt|grønt
Digitalt oppå det ekte # AR # VR|TV|CAD
Bare digital verden # VR # AR|foto|collage
Lys på en fasade # projeksjon # relieff|fresko|mosaikk
Snusirkel for rullestol # 1,5 m # 0,5 m|3 m|15 cm
Starter av seg selv igjen # sløyfe # ramme|flate|knute
Lavt lys gir # lange skygger # korte skygger|ingen skygger|hvitt lys
24 bilder i 10 sekunder # 240 bilder # 34 bilder|24 bilder|2400 bilder
Verk som fyller rommet # installasjon # skisse|akvarell|relieff`
});

/* ============================== 19. RETTIGHETER OG DELING ============================== */
const fri10 = (r, n) => { const [k, d] = r.av([["Edvard Munch", 1944], ["John Savio", 1938], ["Käthe Kollwitz", 1945], ["Hannah Ryggen", 1970], ["Pablo Picasso", 1973], ["Jackson Pollock", 1956], ["Berthe Morisot", 1895], ["Harriet Backer", 1932]]); return r.sjanse(.6) ? { type: "tall", sp: `**${k}** døde i **${d}**. Vernet varer i 70 år etter dødsåret. Fra 1. januar i hvilket år er verkene fri?`, svar: d + 71, losning: `Vernet varer 70 år etter utløpet av dødsåret: ${d} + 70 = ${d + 70}. Siste dag er 31. desember ${d + 70}, så verkene er fri fra **1. januar ${d + 71}**.`, hint: "Legg til 70 år. Vernet varer ut hele det siste året." } : (() => { const ar = r.av([2027, 2030, 2040, 2050]), f = d + 71 <= ar; return { type: "valg", sp: `Er verkene til **${k}** (død ${d}) fri i Norge i **${ar}**?`, svar: f ? "Ja, vernetida er over." : "Nei, de er fortsatt vernet.", feil: [f ? "Nei, de er fortsatt vernet." : "Ja, vernetida er over.", "Nei, verkene blir aldri fri."], losning: `${d} + 70 = ${d + 70}. Verkene er fri fra 1. januar ${d + 71}.`, hint: "Regn ut dødsåret pluss 70." }; })(); };
const lisens10 = (r, n) => { const [krav, sv, hv] = r.av([["Alle kan bruke og endre bildet, også for å tjene penger. Det eneste kravet er at **navnet** på fotografen står der.", "CC BY", "BY betyr at du skal oppgi navnet. Står det bare BY, er resten av bruken fri."], ["Fotografen sier: Bruk det til **hva du vil**, også uten å nevne meg.", "CC0", "Med CC0 gir opphaveren fra seg rettighetene så langt det går."], ["Bildet kan brukes med navn, men **ikke til å tjene penger**.", "CC BY-NC", "NC står for «non-commercial», altså ikke kommersielt."], ["Bildet kan deles med navn, men **ikke endres**.", "CC BY-ND", "ND står for «no derivatives». Du kan ikke dele en bearbeidet utgave."], ["Du kan endre bildet, men det nye må deles på **samme vilkår**.", "CC BY-SA", "SA står for «share alike», del på samme måte."]]); return { type: "valg", sp: `${krav} Hvilken lisens passer?`, svar: sv, feil: r.trekk(["CC BY", "CC0", "CC BY-NC", "CC BY-ND", "CC BY-SA"].filter(x => x !== sv), 3), losning: `**${sv}.** ${hv}`, hint: "BY = navn, NC = ikke for penger, ND = ingen endringer, SA = del likt." }; };
lag({
  id: "kh10-rettigheter", kap: "Bilder og opplevelser", navn: "Rettigheter når du deler", ikon: "CC BY", om: "Vit hva du eier selv, hva du kan låne, og hva du må spørre om før noe legges ut.",
  forklar: () => [
    { t: "Lager du et bilde, en film eller en skulptur som er ditt eget, har du **opphavsrett** med en gang. Du trenger ikke registrere noe, og det gjelder uansett alder. Da er det du som bestemmer om verket skal kopieres og vises for andre, og navnet ditt skal stå der det er god skikk." },
    { t: "**Ideer, metoder og stiler er fri.** Alle kan male med prikker eller lage skulpturer av skrot. Det er den bestemte utformingen som er vernet. Vil du bearbeide en annens verk, må du ha ja. Lager du noe **nytt og selvstendig** etter å ha blitt inspirert, er det ditt." },
    { t: "Vernet varer i kunstnerens levetid og 70 år til. Munch døde i 1944, så bildene hans er fri. Hannah Ryggen døde i 1970 og er vernet ut 2040. Husk at også et **foto** av et gammelt verk kan ha vern. Bruk museenes egne frie bilder.", f: F.kunstverk("skrik", { alt: "Skrik av Edvard Munch" }) },
    { t: "Noen deler med en **lisens**. Creative Commons har merker du kan sette sammen:\n- **BY:** oppgi navnet\n- **NC:** ikke for å tjene penger\n- **ND:** ingen endringer\n- **SA:** del det nye på samme vilkår\n\n**CC0** betyr at opphaveren gir verket fritt fra seg." },
    { t: "**Sitat** er lov: Du kan vise et bilde når du faktisk skriver om det, med navn og kilde og ikke mer enn du trenger. Et bilde som bare er pynt, er ikke et sitat. I klasserommet har dere mer frihet enn når noe legges ut på nettet." },
    { t: "**Mennesker** har egne rettigheter. Er en person hovedmotivet, må du ha samtykke før bildet vises offentlig, også i en lukket gruppe. For barn bestemmer de foresatte, og barnet skal også spørres. Den som har sagt ja, kan ombestemme seg. Blir noen utsatt for deling av private bilder, er det aldri deres skyld. Snakk med en voksen, eller ring Alarmtelefonen 116 111." },
    { t: "**KI:** Et bilde maskinen har laget nesten alene, har trolig ikke opphavsrett i Norge, men det er ikke helt avklart. Skriv alltid at KI er brukt, og hva du selv har gjort. Reglene er i endring: En ny lov ble vedtatt 18. desember 2026, men den gjaldt ikke ennå da dette ble skrevet." },
    { t: "**Prøv selv (30 minutter):** Finn tre bilder til en plakat: ett du har tatt selv, ett som er falt i det fri, og ett med CC-lisens. Lag en kildeliste med tittel, navn, år, sted du fant det, og lisens.\n\n**Slik vet du at det virker:** En annen finner tilbake til begge de lånte bildene bare ved å bruke listen din." }
  ],
  X: [[1.2, 1, 5, fri10], [1.2, 2, 5, lisens10]],
  T: `2 # Lag din egen signatur eller ditt eget merke til arbeidene dine. # Det kan leses når det er 1 cm bredt|Det likner ikke på en kjent logo|Du kan tegne det likt tre ganger # Prøv mange. Bruk initialer, en form eller begge deler.`,
  Q: `1 # Når får du **opphavsrett** til en tegning du har laget? # med en gang den er laget # når du fyller 18 år|når du har betalt en avgift|når noen har kjøpt den # Du trenger verken skjema eller ©-tegn. # Må du gjøre noe?
1 # Hva må du gjøre **før** du legger ut et bilde der en venn er hovedmotivet? # spørre vennen # legge på et filter|slå av kommentarene|skrive noe hyggelig # For barn og unge har de foresatte også noe å si. # Hvem gjelder bildet?
1 # Hva er **ikke** vernet av opphavsrett? # en idé # et maleri|et dikt|et eget fotografi # Den ferdige utformingen er vernet, ikke tanken bak. # Hva kan ti kunstnere få samtidig?
1 # Hva betyr «**falt i det fri**»? # Vernetida er over. # Verket har havnet på gata.|Museet har kastet verket.|Verket er tegnet utendørs. # Da kan alle bruke det, men navnet skal fortsatt behandles med respekt. # Hva skjer 70 år etter dødsåret?
1 # Du finner et bilde ved å **søke på nettet**. Hva vet du da om rettighetene? # ingenting # at det er gratis å bruke|at kunstneren er død|at det er greit så lenge det er til skolen # Søkemotoren viser hvor bildet ligger. Gå til siden og let etter lisensen. # Er det du ser i et butikkvindu, gratis?
2 # Hva betyr **BY** i en Creative Commons-lisens? # Oppgi navnet. # Kjøp bildet.|Bare i Norge.|Bare for skoler. # «By» er engelsk for «av». # Hva står det foran navnet på en engelsk bok?
2 # Hva må til for at du **siterer** et bilde lovlig? # at du skriver om bildet og oppgir kilden # at bildet er lite og fint|at du har betalt for nettet|at ingen merker det # Bruk ikke mer enn du trenger for å vise poenget. # Er bildet pynt eller tema?
2 # Hvem bestemmer om et bilde av en **niåring** kan legges ut? # de foresatte, og barnet skal spørres # den som tok bildet|den som eier telefonen|naboen som er på bildet # Datatilsynet sier også at samtykket må være gitt før bildet deles. # Hvem har ansvar for barnet?
2 # Du har fått **ja** til å dele et bilde, men personen angrer. Hva gjør du? # tar det bort # sier at et ja er et ja|deler det én gang til|venter til noen klager # Et samtykke kan trekkes tilbake. # Hvem bestemmer over bildet av seg selv?
2 # Hva skal stå når et bilde på plakaten er laget med **KI**? # at det er laget med KI, og hva du selv har gjort # ingenting, for det er ditt|navnet på en tilfeldig kunstner|«foto» og dagens dato # Da vet den som ser, hva som er ditt arbeid. # Hva ville du villet vite?
3 # Du maler et landskap med **samme prikketeknikk** som Seurat. Er det lov? # Ja, teknikker og stiler er fri. # Nei, prikker eies av Seurat.|Bare hvis du er fransk.|Bare hvis bildet er mindre enn hans. # Seurat døde dessuten for over hundre år siden. # Kan noen eie en måte å male på? # a:grande_jatte
3 # Du tegner av et **nytt foto** fra en fotograf og selger tegningen. Hva stemmer? # Det kan være en bearbeiding som krever ja. # Det er alltid lov når du bytter teknikk.|Tegninger har ikke noe med foto å gjøre.|Det er lov når du tegner fort. # Bruk flere kilder, egne foto eller endre så mye at det blir noe nytt og selvstendig. # Hvor kommer utformingen fra?
3 # Et maleri fra 1850 er fritt. Hvorfor kan **fotoet** av det likevel ha vern? # Fotografen kan ha rettigheter til bildet. # Maleriet blir nytt når det fotograferes.|Fotografier er aldri fri.|Museet har malt det om igjen. # Mange museer deler egne bilder fritt. Se hva som står ved bildet. # Hvem laget filen du laster ned?
3 # Du har kjøpt et **maleri**. Hva har du da lov til? # å henge det opp hjemme eller selge det videre # å trykke det på T-skjorter for salg|å sette ditt eget navn på det|å selge plakater av det # Å eie tingen er noe annet enn å ha opphavsretten. # Hva kjøpte du egentlig?
3 # Et bilde har lisensen **CC BY-ND**. Hva er **ikke** lov? # å dele en beskåret og omfarget utgave # å skrive navnet på fotografen|å vise det uendret på en plakat|å lenke til siden der det ligger # ND betyr ingen bearbeidede utgaver. # Hva står bokstavene ND for?
4 # Kunstneren skriver «inspirert av», men verket er **nesten likt** et annet. Hva avgjør? # hvor likt det konkrete uttrykket er # at ordet «inspirert» er brukt|hvem som har flest følgere|at fargene er kjøpt i samme butikk # Et nytt verk må være selvstendig. En merkelapp endrer ikke det. # Hva er vernet: ordene eller utformingen?
4 # Klassen fikk vise en film i **klasserommet**. Kan dere legge den på skolens åpne nettside? # Ikke uten lov, for det er å publisere. # Ja, alt som er vist, er fritt.|Ja, når den er kortere enn en time.|Ja, dersom noen liker den. # Undervisning i klassen og åpent nett følger ulike regler. # Hvem kan se den på nettet?
4 # Du har brukt musikk, et foto og en skrift i filmen din. Bare musikken har lisens **NC**. Kinoen vil vise filmen mot betaling. Hva gjør du? # bytter musikken eller spør om lov # viser filmen, for resten er lovlig|gjør musikken litt saktere|fjerner navnet på komponisten # Det strengeste vilkåret bestemmer for hele filmen. # Hva betyr NC?
4 # Noen har delt et **privat bilde** av en i klassen. Det blir sendt videre i en gruppe. Hva er riktig? # Ikke del det, og si fra til en voksen. # Del det for å vise hva som er skjedd.|Spør den som er på bildet hvorfor det finnes.|Vent til læreren oppdager det selv. # Å dele slike bilder kan være straffbart. Den som er avbildet, har aldri skylda. Alarmtelefonen er 116 111. # Hva hjelper den som er utsatt?
4 # En skulptur står fast i en park. Du legger ut et **feriebilde** der den er med i bakgrunnen. Hva gjelder? # Det er lov. # Du må spørre alle i parken.|Du må viske ut skulpturen.|Det er lov bare om natta. # Kunst som står varig ute, kan avbildes. Er den hovedmotivet, kan bildet ikke brukes til å tjene penger. # Er skulpturen hovedmotivet?
5 # Du vil dele arbeidene dine, men ikke at firmaer **tjener penger** på dem. Folk skal gjerne endre dem. Hvilken lisens velger du? # CC BY-NC # CC0|CC BY-ND|CC BY # NC stenger for salg, og uten ND kan folk bearbeide. # Hva vil du nekte, og hva vil du tillate?
5 # Noen mener at **70 år** etter dødsåret er for lenge. Hvilket argument støtter det synet? # Gamle verk kan ikke brukes fritt i ny kunst. # Arvingene kan få inntekter.|Kunstnere bør få betalt for arbeidet sitt.|Verk kan beskyttes mot misbruk. # De tre andre taler for et langt vern. Loven veier skaperen mot fellesskapet. # Hvilket argument går i motsatt retning av de andre?
5 # En modell er trent på bilder uten å spørre kunstnerne. Et resultat ligner **svært mye** på ett bestemt verk. Hva er det mest presise å si? # Det kan bryte opphavsretten til den som laget verket. # Alt KI lager, er lovlig.|Alt KI lager, er ulovlig.|Bare maskinen kan bli straffet. # Stilen er fri, men verket er vernet. Mye er ikke avklart, så la være å bruke bildet. # Er det stilen eller verket som ligner?
5 # Dere lager en **felles skulptur** på fire. To vil selge den, to vil beholde den. Hva burde dere ha gjort? # skrevet en avtale før dere begynte # latt den eldste bestemme|delt skulpturen i fire biter|ventet til noen gir bud # Når flere har laget et verk sammen, har de opphavsrett sammen. # Hva er lettest å bli enige om før det gjelder penger?`,
  P: `1 # Elever har opphavsrett til det de lager. # Opphavsrett gjelder bare for kjente kunstnere.
1 # Å spørre før du deler gjelder også i lukkede grupper. # I en lukket gruppe kan du dele bilder av hvem du vil.
2 # Du kan bli inspirert av andres verk og lage noe eget. # Du kan bruke alt på nettet når du skriver hvor det er fra.
2 # Et ja til å dele et bilde kan trekkes tilbake. # Den som har sagt ja én gang, kan ikke ombestemme seg.
3 # Å eie et maleri gir ikke rett til å trykke det på varer. # Den som kjøper et verk, får også opphavsretten.
3 # Et sitat må ha en grunn i teksten. # Et pyntebilde er et sitat når kilden står under.
4 # Det strengeste vilkåret bestemmer for helheten. # Bruker du mange kilder, gjelder ingen av lisensene lenger.
4 # Den som får private bilder delt mot sin vilje, har aldri skylda. # Den som er på et privat bilde, må ta skylda for at det spres.
5 # Regler om KI og kunst er fortsatt i endring. # Alle spørsmål om KI og opphavsrett er avgjort.
5 # En avtale før dere begynner, kan hindre krangel. # Samarbeid trenger ingen avtale når alle er venner.`,
  B: `1 # opphavsrett # retten til det du selv har skapt
1 # samtykke # et klart ja, gitt på forhånd
1 # kilde # stedet eller personen noe er hentet fra
2 # lisens # tillatelse med vilkår
2 # sitat # en del av et verk som vises fordi du omtaler det
2 # falt i det fri # vernetida er over, og alle kan bruke verket
3 # bearbeiding # endret utgave av et verk
3 # publisere # å gjøre noe offentlig
3 # opphaver # den som har skapt et verk
4 # kommersiell # noe som skal gi inntekt
4 # personopplysning # noe som kan knyttes til et bestemt menneske
5 # verkshøyde # at noe er skapende og selvstendig nok til å få vern
5 # fellesverk # verk laget av flere sammen`,
  K: `1 # Du vil bruke et bilde du fant på nettet. Sett arbeidet i rekkefølge. # finn siden bildet kommer fra|les hvem som har laget det|sjekk lisensen|bruk bildet etter vilkårene|skriv kilden # # Hva må du vite før du kan bruke det?
3 # Dere skal legge ut en elevfilm. Hva er en god rekkefølge? # lag liste over alle som er med|få samtykke|sjekk musikk og bilder|legg ut filmen|ta den ned om noen angrer # # Når må samtykket være gitt?
4 # Kunstnerne døde i disse årene. Sett dem etter når verkene blir fri, de første først. # Morisot, død 1895|Savio, død 1938|Munch, død 1944|Pollock, død 1956|Ryggen, død 1970 # Vernet varer 70 år etter dødsåret. # Rekkefølgen er den samme som for dødsårene.`,
  Y: `1 # Den som har skapt et verk, er [opphaveren|kjøperen]. #
2 # Vernet varer i levetida og [70|7] år etter dødsåret. #
3 # [NC|BY] betyr at verket ikke kan brukes til å tjene penger. [BY|NC] betyr at navnet skal med. #
4 # Et bilde der en person er hovedmotivet, krever [samtykke|ramme] før det vises [offentlig|hjemme]. #
5 # En stil er [fri|vernet], men et bestemt nytt verk er [vernet|fritt]. #`,
  S: [{ n: [1, 4], sp: "Kan du gjøre dette uten å spørre?", k: ["Ja", "Nei, spør først"], hint: "Er det en idé, noe gammelt, ditt eget eller andres?", t: `0 # male et tre i pointillistisk stil
0 # trykke et bilde av Munch på et kort
0 # legge ut en tegning du har laget selv
0 # strikke et vanlig rutemønster og vise det på nettet
0 # bruke et bilde med lisensen CC0
1 # legge ut et nærbilde av en medelev
1 # selge kopier av et maleri fra i fjor
1 # bruke en ny poplåt i en film på nettet
1 # trykke en annens logo på en genser du selger
1 # dele et bilde noen sendte bare til deg` }, { n: [2, 5], sp: "Sitat eller pynt?", k: ["Sitat", "Pynt"], hint: "Handler teksten om akkurat det bildet?", t: `0 # Et maleri i en oppgave som analyserer det
0 # Et utsnitt av en plakat i en tekst om virkemidlene i den
0 # En rute fra en tegneserie i en anmeldelse av den
0 # Et foto i en artikkel om hvordan akkurat det fotoet er redigert
1 # En fin solnedgang øverst i en oppgave om matte
1 # En tegneseriefigur på bursdagsinvitasjonen
1 # Et kjent maleri som bakgrunn på en meny
1 # Et foto av en katt i en presentasjon om vulkaner` }],
  rask: `Levetid og … år # 70 år # 7 år|17 år|170 år
Oppgi navnet # BY # NC|ND|SA
Ikke tjene penger på det # NC # BY|SA|CC0
Ingen endringer # ND # SA|NC|BY
Del på samme vilkår # SA # ND|BY|NC
Fritt fra opphaveren # CC0 # CC BY-ND|©|CC BY-NC
Død 1944, fri fra # 2015 # 1994|2044|2004
Død 1970, fri fra # 2041 # 2020|1971|2070
Alarmtelefonen # 116 111 # 112 116|110 110|116 000
Klart ja på forhånd # samtykke # sitat|lisens|kilde
Ideer og stiler er # fri # vernet|hemmelige|ulovlige
Tillatelse med vilkår # lisens # signatur|sitat|kvittering`
});

}
