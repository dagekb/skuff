/* Stjernereisen: naturfag, 8. trinn, del 1: å arbeide som en forsker, tetthet, blandinger, atomer og periodesystemet. Formatet står i OPPSKRIFT.md, og planen i plan/natur-8.js. */
{
/* ---------- Hjelpere (de samme øverst i alle de tre filene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "vulkan", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering, X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste */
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?" };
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
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 8, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
// Tall med et bestemt antall desimaler (runde(2.345, 1) = 2.3), og et regneoppdrag med tall som svar
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
// Uvanlige svar i «valg»: gale tall som ligner, uten like
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 1. ARBEIDE SOM EN FORSKER ============================== */
/* Forsøk: spørsmål # det vi endrer # det vi måler # holdes likt|holdes likt|holdes likt # hypotese (hvis … så …, fordi …) */
const FORSOK = R(`Påvirker lengden på snora hvor lang tid en pendel bruker på én svingning? # lengden på snora # tiden for én svingning # massen på kula|utslaget ved start|typen snor # Hvis snora blir lengre, bruker pendelen lengre tid, fordi kula får en lengre vei å svinge.
Løser sukker seg fortere i varmt vann enn i kaldt? # temperaturen i vannet # tiden til sukkeret er løst # mengden vann|mengden sukker|hvor mye det blir rørt # Hvis vannet blir varmere, løser sukkeret seg fortere, fordi vannpartiklene beveger seg raskere.
Vokser karse bedre når den får mer lys? # antall timer med lys # høyden på karsen # mengden vann|temperaturen i rommet|typen jord # Hvis karsen får flere timer med lys, blir den høyere, fordi lys gir energi til fotosyntesen.
Ruller en bil lenger når rampa er brattere? # helningen på rampa # hvor langt bilen ruller # bilen|underlaget|stedet på rampa der bilen slippes # Hvis rampa blir brattere, ruller bilen lenger, fordi den får større fart nederst.
Smelter is fortere når den er knust? # størrelsen på isbitene # tiden til isen er smeltet # massen til isen|temperaturen i rommet|typen skål # Hvis isen er knust, smelter den fortere, fordi en større flate er i kontakt med lufta.
Spretter en ball høyere når den er varm? # temperaturen på ballen # høyden på spretten # ballen|høyden den slippes fra|underlaget # Hvis ballen er varmere, spretter den høyere, fordi trykket inni ballen er større.
Holder en ullsokk bedre på varmen enn en bomullssokk? # stoffet rundt flaska # temperaturen i vannet etter 30 minutter # mengden vann|starttemperaturen|størrelsen på flaska # Hvis flaska har ull rundt seg, blir vannet varmere enn i den andre, fordi ulla holder på mer luft.
Faller en papirform langsommere når den er større? # arealet på papiret # falltiden # høyden den slippes fra|massen til papirformen|vinden i rommet # Hvis arealet blir større, tar fallet lengre tid, fordi luftmotstanden øker.
Har det noe å si for spiringen hvor dypt frøene ligger? # dybden frøene ligger på # antall frø som spirer # typen frø|mengden vann|temperaturen i jorda # Hvis frøene ligger dypere, spirer færre av dem, fordi de har lite næring til å nå opp i lyset.
Fordamper vann fortere når det blåser? # vindstyrken fra vifta # mengden vann som har fordampet # starttemperaturen på vannet|formen på skåla|tiden forsøket varer # Hvis det blåser mer, fordamper vannet fortere, fordi vinden tar med seg vanndampen.
Påvirker salt temperaturen der vann fryser? # mengden salt i vannet # temperaturen når vannet fryser # mengden vann|typen salt|plassen i fryseren # Hvis det er mer salt i vannet, må det være kaldere før det fryser, fordi saltet er i veien når isen skal bygges.
Strekker en strikk seg mer når loddet er tyngre? # massen til loddet # hvor mye strikken strekker seg # strikken|temperaturen|stedet loddet henger # Hvis loddet er tyngre, strekker strikken seg mer, fordi tyngdekrafta på loddet er større.
Har temperaturen noe å si for hvor mye ei gjærdeig hever? # temperaturen i rommet # volumet til deigen etter én time # mengden gjær|mengden mel og vann|hvor lenge deigen er eltet # Hvis det er varmere, hever deigen mer, fordi gjærcellene arbeider raskere.
Har vekta på sekken noe å si for hvor høyt du kan hoppe? # massen til sekken # høyden på hoppet # den som hopper|skoene|underlaget # Hvis sekken er tyngre, blir hoppet lavere, fordi beina må løfte mer.
Går lyden bedre gjennom tre enn gjennom luft? # stoffet lyden går gjennom # hvor sterk lyden er # lydkilden|avstanden|måleapparatet # Hvis lyden går gjennom tre, er den sterkere, fordi partiklene i tre sitter tett.
Blir magneten svakere når den blir varm? # temperaturen på magneten # antall binders den løfter # magneten|størrelsen på bindersene|måten den holdes på # Hvis magneten blir varmere, løfter den færre binders, fordi partiklene i den kommer mer i uorden.
Flyter et egg bedre i vann med mye salt? # mengden salt i vannet # hvor høyt egget ligger # mengden vann|egget|temperaturen # Hvis det er mer salt i vannet, flyter egget høyere, fordi saltvann er tettere enn ferskvann.
Er det flere skrukketroll der det er fuktig? # fuktigheten i jorda # antall skrukketroll i ruta # størrelsen på ruta|tiden du leter|årstiden # Hvis jorda er fuktigere, er det flere skrukketroll, fordi de tørker lett ut.`).map(([sp, u, a, k, hyp]) => ({ sp, u, a, k: D(k), hyp }));
const VARNAVN = ["Uavhengig variabel (den du endrer)", "Avhengig variabel (den du måler)", "Kontrollert variabel (holdes lik)"];
const varLos = f => `**Uavhengig:** ${f.u}. Det er det eneste du endrer.\n**Avhengig:** ${f.a}. Det er det du måler.\n**Kontrollert:** ${og(f.k)}. Dette holder du likt, så testen blir rettferdig.`;
const varQ = (r, n) => {
  const f = r.av(FORSOK), v = r.hel(1, n < 3 ? 3 : 5), andre = r.trekk(FORSOK.filter(x => x !== f), 3);
  if (v === 1) return { type: "valg", sp: `Problemstillingen er: «${f.sp}» Hva er den **uavhengige** variabelen?`, svar: stor1(f.u), feil: r.bland([f.a, ...f.k]).slice(0, 3).map(stor1).concat([]).filter(x => x !== stor1(f.u)), hvis: { [stor1(f.a)]: "Det er dette du måler. Da er det den avhengige variabelen." }, losning: varLos(f), hint: "Hva bestemmer du selv? Det er den du endrer med vilje." };
  if (v === 2) return { type: "valg", sp: `Problemstillingen er: «${f.sp}» Hva er den **avhengige** variabelen?`, svar: stor1(f.a), feil: r.bland([f.u, ...f.k]).slice(0, 3).map(stor1), hvis: { [stor1(f.u)]: "Det er dette du endrer med vilje. Da er det den uavhengige variabelen." }, losning: varLos(f), hint: "Hva må du måle for å få svar?" };
  if (v === 3) return { type: "sorter", sp: `Problemstillingen er: «${f.sp}» Sorter variablene.`, kurver: VARNAVN, ting: r.bland([[stor1(f.u), 0], [stor1(f.a), 1], ...r.trekk(f.k, 3).map(x => [stor1(x), 2])]), losning: varLos(f), hint: "Finn først det du endrer, og så det du måler. Resten må være likt." };
  if (v === 4) return { type: "flervalg", sp: `Du skal undersøke: «${f.sp}» Hva må du **holde likt** i hele forsøket?`, riktige: r.trekk(f.k, 3).map(stor1), feil: [stor1(f.u), stor1(f.a)], losning: varLos(f), hint: "Det du endrer, og det du måler, kan ikke holdes likt." };
  return { type: "valg", sp: `Hvilken hypotese passer til problemstillingen «${f.sp}»?`, svar: f.hyp, feil: andre.map(x => x.hyp), losning: `En god hypotese svarer på spørsmålet, sier hva som vil skje når du endrer **${f.u}**, og har en begrunnelse med «fordi». Så må du teste om den stemmer.`, hint: "Hypotesen må handle om det samme som problemstillingen." };
};
/* Pendelen: målinger regnet ut av modellen, så dataene stemmer */
const pendelT = L => runde(2 * Math.PI * Math.sqrt(L / 9.81), 1);
const pendelQ = (r, n) => {
  if (r.sjanse(.45)) { const T0 = r.av([.9, 1.2, 1.5, 1.8, 2.1, 2.4]), L = runde(9.81 * (T0 / 2 / Math.PI) ** 2, 1), t = SIM.pendel.verdi({ L, m: 1, a: 20 }).periode; return { type: "sim", sp: `Still inn pendelen så den bruker mellom **${tall(runde(t - .09, 1))} og ${tall(runde(t + .11, 1))} sekunder** på én hel svingning.`, sim: "pendel", start: { L: L > 1 ? .3 : 1.8, m: r.av([.2, .5, 1, 2]), a: 20 }, maal: { periode: [runde(t - .09, 1), runde(t + .11, 1)] }, riktige: { L }, hint: "Prøv én glider om gangen. Hvilken av dem endrer perioden mye?", losning: `Lengden på snora bestemmer. Med ${tall(L)} m blir perioden omtrent ${tall(runde(t, 2))} s. Massen har ingen betydning for tiden.` }; }
  const Ls = r.av([[.2, .4, .6, .8], [.3, .6, .9, 1.2], [.5, 1, 1.5, 2]]), m = r.av([50, 100, 200]), i = r.hel(0, 3), slag = r.hel(1, 3), tab = F.tabell([["Lengde (m)", "Masse (g)", "Tid for én svingning (s)"], ...Ls.map(L => [tall(L), String(m), tall(pendelT(L))])]);
  if (slag === 1) return { type: "valg", sp: "Tabellen viser et forsøk med en pendel. Hva kan du slutte?", fig: tab, svar: "Lengre snor gir lengre svingetid", feil: ["Tyngre kule gir lengre svingetid", "Lengre snor gir kortere svingetid", "Lengden har ingen betydning for tiden"], hvis: { "Tyngre kule gir lengre svingetid": "Massen er den samme i alle radene, så den kan du ikke si noe om." }, losning: `Bare lengden er endret. Tiden øker fra ${tall(pendelT(Ls[0]))} s til ${tall(pendelT(Ls[3]))} s når snora blir lengre. Massen er ${m} g hele tiden.`, hint: "Hvilken kolonne endrer seg, og hva skjer med tiden da?" };
  if (slag === 2) return { type: "valg", sp: "Hvilken variabel er **kontrollert** (holdt lik) i dette forsøket?", fig: tab, svar: "Massen", feil: ["Lengden på snora", "Tiden for én svingning"], losning: `Massen er ${m} g i alle radene. Lengden er den uavhengige variabelen, og tiden er den avhengige.`, hint: "Let etter kolonnen der alle tallene er like." };
  return { type: "tall", sp: `Hvor mye lengre tid bruker pendelen på én svingning når snora er **${tall(Ls[3])} m** enn når den er **${tall(Ls[0])} m**?`, fig: tab, svar: runde(pendelT(Ls[3]) - pendelT(Ls[0]), 1), enhet: "s", losning: `${tall(pendelT(Ls[3]))} s − ${tall(pendelT(Ls[0]))} s = **${tall(runde(pendelT(Ls[3]) - pendelT(Ls[0]), 1))} s**`, hint: "Les av tiden i den øverste og den nederste raden." };
};
Object.assign(FIG, {
  syklus: () => F.flyt(["Undring og spørsmål", "Hypotese", "Forsøk", "Resultater", "Konklusjon"], { ring: true }),
  gjodsel: () => F.tabell([["Potte", "Gjødsel", "Vann per dag", "Høyde etter 3 uker"], ["A", "0 g", "20 mL", "11 cm"], ["B", "1 g", "20 mL", "17 cm"], ["C", "2 g", "20 mL", "21 cm"], ["D", "8 g", "20 mL", "6 cm"]]),
  tofeil: () => F.tabell([["Potte", "Lys per dag", "Vann per dag", "Høyde etter 3 uker"], ["A", "4 timer", "10 mL", "8 cm"], ["B", "12 timer", "30 mL", "19 cm"]]),
  sukkertid: () => F.tabell([["Temperatur", "Tid til sukkeret var løst"], ["10 °C", "140 s"], ["30 °C", "85 s"], ["50 °C", "51 s"], ["70 °C", "30 s"]]),
  pendelgraf: () => F.graf({ x: [0, 2], y: [0, 3], steg: .5, stegY: .5, xnavn: "L (m)", ynavn: "T (s)", f: [{ f: x => 2.006 * Math.sqrt(x), farge: "bla", fra: 0, til: 2 }], punkt: [.25, .5, 1, 1.5, 2].map(x => ({ x, y: runde(2.006 * Math.sqrt(x), 2), farge: "rod" })) })
});
lag({
  id: "nf8-metode", kap: "Arbeide som en forsker", navn: "Hypoteser og variabler", ikon: "🔬", om: "Still spørsmål naturen kan svare på, og test én ting om gangen.",
  forklar: () => [
    { t: "To elever sitter på hver sin huske. Den ene sier: «Jeg er tyngst, så jeg svinger fortest.» Den andre er uenig. Hvem har rett? I naturfag avgjør vi ikke slikt ved å stemme eller spørre den som roper høyest. Vi **spør naturen** med et forsøk. Arbeidet går i en ring, for svaret gir ofte et nytt spørsmål.", f: FIG.syklus() },
    { t: "Først trenger du et **spørsmål som kan undersøkes**. «Er husker gøy?» kan ikke måles. «Påvirker massen hvor lang tid én svingning tar?» kan måles med vekt og klokke.\n\nSå lager du en **hypotese**: et forslag til svar, med en grunn. Et godt oppsett er «Hvis …, så …, fordi …». Hypotesen må kunne vise seg å være **gal**. Ellers er det ingen vits i å teste den." },
    { t: "Alt som kan endre seg i et forsøk, kaller vi **variabler**. Det finnes tre slag:\n• **Uavhengig variabel:** den du endrer med vilje.\n• **Avhengig variabel:** den du måler. Den kan *avhenge* av det du endret.\n• **Kontrollerte variabler:** alt du holder likt.", f: F.tabell([["Variabel", "I pendelforsøket"], ["Uavhengig", "massen på kula"], ["Avhengig", "tiden for én svingning"], ["Kontrollert", "lengden på snora, utslaget"]]) },
    { t: "Prøv selv! Endre **bare massen** først, og se på perioden *T* (tiden for én hel svingning). Sett så massen fast, og endre **bare lengden**. Hvilken av dem betyr noe?", f: F.sim("pendel", { L: 1, m: .5, a: 20 }, { vis: ["L", "m"] }) },
    { t: "Overrasket? Massen har ikke noe å si, men en lengre snor gir lengre svingetid. Eleven som trodde at vekta bestemte, tok altså feil. Målingene kan tegnes som en graf: den uavhengige variabelen på den vannrette aksen og den avhengige på den loddrette.", f: FIG.pendelgraf() },
    { t: "Hvorfor bare **én ting om gangen**? Se på tabellen. Potte B fikk både mer lys og mer vann. Den vokste best, men var det lyset eller vannet som gjorde det? Det er umulig å vite. Endrer du to ting på en gang, kan du ikke si hva som virket.", f: FIG.tofeil() },
    { t: "Ofte trenger du også en **kontrollgruppe**: noe som ikke får det du tester. Vil du vite om gjødsel virker, må én potte stå uten gjødsel. Den forteller hvor mye planten ville vokst uansett.", f: FIG.gjodsel() },
    { t: "Når målingene er ferdige, skiller du mellom **resultat** (det du målte) og **konklusjon** (det du slutter av det). Stemmer hypotesen ikke, har du ikke mislyktes. Du har lært noe! Og stemmer den, sier vi at forsøket *støtter* hypotesen. Ett forsøk beviser den ikke for alltid." },
    { t: "En vanlig misforståelse er at en **teori** bare er en gjetning. I naturvitenskapen er det omvendt: En teori er en forklaring som er prøvd mange ganger, av mange forskere, og som har holdt. Evolusjonsteorien og teorien om platetektonikk er slike.\n\n**Husk:** Endre én ting, mål én ting, hold resten likt." }
  ],
  V: { Q: 4, X: 1 }, X: [[3.2, 1, 5, varQ], [1.6, 2, 5, pendelQ]],
  B: `1 # hypotese # et forslag til svar som kan testes
1 # variabel # noe som kan endre seg eller ha ulike verdier i et forsøk
1 # resultat # det du har målt eller observert i forsøket
1 # konklusjon # svaret du kommer fram til når du har tolket målingene
2 # uavhengig variabel # det du endrer med vilje
2 # avhengig variabel # det du måler, fordi det kan bli påvirket
2 # kontrollert variabel # noe du holder likt gjennom hele forsøket
3 # kontrollgruppe # den som ikke får det du tester, så du har noe å sammenligne med
3 # teori # en forklaring som er grundig testet av mange og fortsatt holder
4 # etterprøvbart # andre kan gjøre det samme på nytt og se om de får likt svar
4 # reproduserbart # flere får samme resultat når de gjentar forsøket`,
  K: `1 # Sett arbeidet i en vanlig rekkefølge. # Lure på noe|Lage en hypotese|Gjøre forsøket|Lese av og skrive ned målingene|Trekke en konklusjon # Hypotesen kommer før forsøket, ellers er det lett å tilpasse den til svaret.
2 # Du vil finne ut om karse vokser best i sol. Hva kommer først? # Skrive ned hypotesen|Så like mange frø i to like skåler|Sette den ene skåla i lys og den andre i mørke|Måle høyden hver dag i en uke|Sammenligne høydene og konkludere # Først planen, så forsøket, så tolkningen.
3 # Slik ble en idé til en teori. Sett i rekkefølge. # En forsker legger merke til noe uventet|Forskeren lager en hypotese som kan forklare det|Hypotesen blir testet i et forsøk|Andre forskere gjentar forsøket og får det samme|Forklaringen holder i mange ulike forsøk og blir en teori # Det tar ofte mange år fra den første hypotesen til en teori.
4 # Eleven fikk et svar som ikke passet med hypotesen. Hva er en god vei videre? # Skrive ned målingene slik de ble|Sjekke om utstyret eller avlesningene var feil|Gjenta forsøket på samme måte|Lage en ny hypotese som passer med målingene|Planlegge et nytt forsøk som tester den nye hypotesen # Målinger skal aldri endres for å passe med det man trodde.
5 # Et legemiddel testes. Sett i rekkefølge. # Forskerne lager en hypotese om hva stoffet gjør|Deltakerne blir delt tilfeldig i to grupper|Den ene gruppen får medisin, den andre får piller uten virkestoff|Forskerne måler hvordan det går med begge gruppene|Resultatene blir vurdert av andre forskere # Den tilfeldige fordelingen må skje før behandlingen. Ellers kan gruppene være ulike fra starten.`,
  Y: `1 # Det du endrer med vilje, er den [uavhengige|avhengige|kontrollerte] variabelen. Det du måler, er den [avhengige|uavhengige|kontrollerte] variabelen. # Den avhengige variabelen *avhenger* av det du endret.
2 # En hypotese må kunne [testes|bestemmes ved avstemning|være riktig fra starten]. Viser forsøket at den er gal, har du [lært noe|kastet bort tiden|gjort forsøket feil]. # Et nei er også et svar.
3 # I en graf setter vi vanligvis den [uavhengige|avhengige] variabelen på den vannrette aksen, og den [avhengige|uavhengige] på den loddrette. # Tenk: Det jeg bestemmer, ligger nederst. Det jeg får ut, går oppover.
4 # Når et forsøk passer med hypotesen, sier vi at resultatet [støtter|beviser|velger] hypotesen. Flere forsøk kan senere [svekke|glemme|stave] den. # Vitenskapen holder døra åpen for nye målinger.
5 # Medisiner blir ofte testet mot piller uten virkestoff, som kalles [placebo|hypotese|kontroll]. Da kan forskerne skille virkningen av [stoffet|gruppen|legen] fra virkningen av å *tro* at man får medisin. # Mange føler seg bedre bare av å få en pille.`,
  P: `1 # En hypotese kan vise seg å være gal. # En hypotese er det samme som riktig svar.
1 # Den avhengige variabelen er den du måler. # Den avhengige variabelen er den du bestemmer selv.
1 # Du bør endre bare én variabel om gangen. # Det sparer tid og gir sikrere svar å endre flere variabler samtidig.
2 # En kontrollgruppe viser hva som skjer uten det du tester. # En kontrollgruppe er de som kontrollerer at målingene er riktige.
2 # Resultatet er det du målte, og konklusjonen er det du slutter av det. # Resultat og konklusjon er to ord for det samme.
3 # En vitenskapelig teori er en forklaring som er grundig testet. # En vitenskapelig teori er en gjetning som ingen har testet ennå.
3 # Et forsøk som ikke støtter hypotesen, er også nyttig. # Et forsøk er mislykket hvis hypotesen ikke stemmer.
4 # Andre skal kunne gjenta forsøket ditt og se om de får det samme. # Bare den som fant på forsøket, har lov til å gjenta det.
4 # To ting kan endre seg samtidig uten at den ene er årsak til den andre. # Når to ting endrer seg samtidig, må den ene være årsaken til den andre.
5 # Nye målinger kan få forskere til å endre en teori. # En teori kan aldri endres når den først er godkjent.`,
  S: [{ n: [1, 3], sp: "Kan spørsmålet undersøkes med et forsøk eller målinger?", k: ["Kan undersøkes", "Kan ikke måles"], t: `0 # Koker saltvann ved høyere temperatur enn ferskvann? # Du kan måle temperaturen med et termometer.
0 # Hvor mange bær er det på ti blåbærbusker? # Du kan telle.
0 # Vokser karse fortere med rødt lys enn med grønt? # Du kan måle høyden.
0 # Hvilken papirfly-modell flyr lengst? # Du kan måle lengden på hvert kast.
0 # Blir du sprettere av å hoppe tau i fire uker? # Du kan måle hopphøyden før og etter.
0 # Hvor fort synker temperaturen i en kopp te? # Termometer og klokke.
1 # Er blått en finere farge enn grønt? # Det er smak, og folk mener ulike ting.
1 # Bør alle lære å spille gitar? # Ordet «bør» handler om hva vi mener er viktig.
1 # Er naturfag viktigere enn musikk? # Det er en vurdering, ikke en måling.
1 # Finnes det en mening med livet? # Et filosofisk spørsmål.
1 # Er det galt å spise kjøtt? # Et etisk spørsmål. Målinger kan gi fakta, men ikke svaret.
1 # Hvilken sang er vakrest? # Det er smak.`, hint: "Hva måtte du målt eller talt for å få svar?" },
  { n: [3, 5], sp: "Hva slags setning er dette fra en rapport?", k: ["Hypotese", "Resultat", "Konklusjon"], t: `0 # Vi tror at det tar kortere tid å løse sukker i varmt vann, fordi partiklene beveger seg raskere. # «Vi tror» kommer før forsøket.
0 # Hvis plantene får mer lys, vil de bli høyere. # Setningen sier hva som vil skje.
0 # Vi venter at den lengste snora gir lengst svingetid. # Den sier noe om framtiden.
0 # Loddet på 200 g vil strekke strikken mer enn loddet på 100 g. # Noe som skal testes.
1 # Ved 50 °C tok det 51 sekunder før sukkeret var løst. # Et måletall.
1 # Potte C ble 21 cm høy på tre uker. # En måling.
1 # Vi talte 14 skrukketroll i den fuktige ruta og 3 i den tørre. # Et antall som er talt.
1 # Strikken var 18 cm lang med det tyngste loddet. # En måling.
2 # Målingene tyder på at høyere temperatur får sukker til å løse seg fortere. # Den tolker målingene.
2 # Skrukketroll ser ut til å foretrekke fuktige steder. # En slutning ut fra tallene.
2 # Forsøket støtter ikke hypotesen om at massen bestemmer svingetiden. # Den svarer på spørsmålet.
2 # Litt gjødsel ga høyere planter, men for mye skadet dem. # Et svar som bygger på alle pottene.`, hint: "Hva kommer før forsøket, hva er selve målingene, og hva er tolkningen?" }],
  Q: `1 # Hva er en **hypotese**? # Et forslag til svar som kan testes # Et svar som er bevist~Den er ikke testet ennå.|En liste over utstyr til forsøket|Det du målte i forsøket, skrevet i en tabell # Du lager hypotesen før forsøket, og etterpå ser du om målingene støtter den. # Kommer den før eller etter forsøket?
1 # Hvorfor endrer vi bare én ting om gangen? # Da vet vi hva som ga endringen # Da går forsøket raskere|Da slipper vi å måle så mange ganger|Da blir hypotesen alltid riktig # Hvis to ting endres, kan begge være årsaken, og da får du ikke noe klart svar. # Hva ville vært uklart hvis du endret to?
1 # Hvilket spørsmål kan du undersøke med et forsøk? # Hvor lenge brenner lys av ulik lengde? # Er stearinlys koselig?|Bør vi slutte å bruke stearinlys?|Hvilken farge på lys er finest? # Tid kan måles med klokke. De andre handler om hva folk synes eller mener. # Hva kan måles med et tall?
1 # Du vil vite om planter trenger lys. Du setter én plante i mørket. Hva mangler? # En lik plante i lyset # En potte uten jord|En plante til i mørket|En lampe i mørket # Uten en plante å sammenligne med vet du ikke om det var mørket som gjorde forskjellen. # Hva skal du sammenligne med?
1 # Hvilken setning er en hypotese? # Hvis vannet er varmere, smelter isen fortere # Isen smeltet på fire minutter|Vi trenger et beger, vann og en isbit|Isen var kald å ta på # Den sier hva du tror vil skje, og den kan testes. # Let etter «hvis» og «så».
2 # I hvilken potte vokste planten **uten** gjødsel, og hva kalles den? # Potte A, kontrollen # Potte D, feilkilden|Potte C, hypotesen|Potte B, variabelen # Potte A fikk 0 g gjødsel. Den viser hvor mye planten vokser uansett. # Let etter 0 g. # gjodsel
2 # Hvilken variabel er **avhengig** i forsøket med gjødsel? # Høyden etter tre uker # Mengden gjødsel~Den bestemte eleven selv.|Vann per dag~Den er lik i alle pottene.|Bokstaven på potta # Høyden er det som ble målt til slutt. # Hva ble målt? # gjodsel
2 # Tabellen viser hvor fort sukker løser seg. Hva støtter målingene? # Varmere vann gir kortere tid # Varmere vann gir lengre tid|Temperaturen har ingen betydning for tiden|Kaldt vann løser mer sukker enn varmt vann # Tiden går fra 140 s ved 10 °C ned til 30 s ved 70 °C. # Hva skjer med tiden når temperaturen øker? # sukkertid
2 # Kan du si at det var **lyset** som fikk potte B til å vokse best? # Nei, B fikk også mer vann # Ja, B fikk mest lys og ble høyest~Det stemmer, men B fikk også mer vann.|Ja, for lys er alltid viktigst|Nei, for A er høyest # Både lys og vann er ulikt. Da kan du ikke si hvilken av dem som virket. # Hvor mange kolonner er forskjellige? # tofeil
2 # Hva hører **ikke** hjemme i en hypotese? # «Fordi læreren sa at det er slik» # Et forslag til svar|En begrunnelse fra naturfaget|Noe som kan testes # En hypotese trenger en faglig grunn, ikke bare en person som har sagt det. # Hvilket av dem kan ikke testes?
3 # Potte D fikk mest gjødsel, men ble lavest. Hva er den beste konklusjonen? # For mye gjødsel kan skade planten # Gjødsel virker ikke på planter~B og C vokste bedre enn A.|Mer gjødsel gir alltid høyere planter|Potte D fikk for lite vann~Alle fikk like mye. # Litt gjødsel hjalp (B og C), men 8 g ga en lavere plante enn uten gjødsel. # Se på alle fire radene, ikke bare den siste. # gjodsel
3 # En elev sier: «Evolusjon er *bare* en teori.» Hva er det beste svaret? # En teori er en grundig testet forklaring # Ja, en teori er det samme som en gjetning|Nei, for evolusjon er en hypotese|Ja, og derfor kan man ikke vite noe om den # I dagligtale betyr «teori» gjerne en idé. I naturvitenskapen er det det sterkeste vi har. # Hva må til før forskere kaller noe en teori?
3 # Hvorfor bør du skrive hypotesen **før** du gjør forsøket? # Så du ikke tilpasser den til svaret # Så forsøket går fortere|Så du slipper å skrive en konklusjon|Så målingene blir slik du ønsker # Etterpå er det lett å tro at man «visste det hele tiden». # Hva er lett å gjøre når du alt vet svaret?
3 # Du tester om musikk får planter til å vokse. Plantene med musikk står i vinduet, de andre i gangen. Hva er problemet? # Lyset er også ulikt # Planter har ikke ører|Musikken er for lav|Det er for få sanger # Vinduet gir mer lys enn gangen. Da kan lyset være årsaken. # Hva mer enn musikken er forskjellig?
3 # Målingene passer ikke med hypotesen din. Hva bør du gjøre? # Skrive ned målingene og tenke nytt # Endre målingene så de passer~Da lurer du både deg selv og andre.|Slette forsøket og la være å fortelle om det|Skrive at hypotesen stemte likevel # Målingene er det naturen svarte. Hypotesen kan du bytte ut, men tallene må stå. # Hva er det naturen har svart?
4 # Kaldt vær gir færre is-kjøp og flere forkjølelser. En elev konkluderer: «Is hindrer forkjølelse.» Hva er feilen? # Kulda kan påvirke begge deler # Is er for søtt til å virke|Man må spise is hver dag|Forkjølelse kan ikke telles # Når to ting endrer seg samtidig, kan en tredje ting stå bak. Sammenheng er ikke det samme som årsak. # Hva har de to felles?
4 # Hvilken hypotese kan **ikke** motbevises, og er derfor dårlig? # Usynlige krefter vi aldri kan merke, styrer pendelen # Tyngre kule gir kortere svingetid|Lengre snor gir kortere svingetid|Varm luft gjør pendelen raskere # De tre andre kan vise seg å være gale når vi måler. Det vi aldri kan merke, kan heller aldri testes. # Hva er umulig å måle?
4 # Grafen viser svingetiden *T* når snora er *L* meter. Omtrent hvor lang må snora være for at én svingning skal ta 2 sekunder? # 1 meter # 0,5 meter|2 meter~Da er svingetiden nesten 3 sekunder.|4 meter # Gå fra 2 på den loddrette aksen, bort til kurven og ned. Du treffer 1 meter. # Begynn på 2 på den loddrette aksen. # pendelgraf
4 # Hva forteller grafen om sammenhengen mellom lengden og svingetiden? # Dobbel lengde gir mer, men ikke dobbel tid # Dobbel lengde gir dobbel tid~Fra 1 m til 2 m øker tiden fra 2,0 til 2,8 s, ikke til 4 s.|Dobbel lengde gir halv tid|Tiden er den samme uansett lengde # Kurven bøyer av. Tiden øker fra 2,0 s ved 1 m til 2,8 s ved 2 m. # Les av tiden ved 1 m og ved 2 m. # pendelgraf
4 # Hvorfor er det bedre med 30 frø i hver skål enn med ett? # Ett frø kan være uvanlig, mange viser det vanlige # Da trenger man ikke vann til alle frøene i skåla|Da blir hypotesen riktig oftere|Mange frø spirer alltid samtidig # Noen frø spirer aldri, uansett hvor godt de har det. Med mange blir tilfeldighetene jevnet ut. # Hva om det ene frøet var dødt?
5 # Sukkeret brukte 51 s ved 50 °C og 30 s ved 70 °C. Hva er et rimelig anslag for 60 °C? # Omtrent 40 s # Omtrent 20 s|Omtrent 55 s|Omtrent 81 s~Du skal ikke legge sammen tidene. # 60 °C ligger midt mellom, så tiden bør ligge mellom 30 og 51 sekunder. # Mellom hvilke to tall må svaret ligge? # sukkertid
5 # Du vil bruke tabellen til å si hvor lang tid det tar ved 95 °C. Hva må du passe på? # Det er utenfor det du har målt # Sukker finnes ikke ved 95 °C|Tiden må bli et negativt tall|Tabellen gjelder bare hele tiere # Du kan gjette at det går fort, men du har ingen målinger over 70 °C. Å gå utenfor målingene er alltid mer usikkert. # Hva er den høyeste temperaturen i tabellen? # sukkertid
5 # En reklame sier: «9 av 10 fikk finere hud etter to uker!» Hva bør du spørre om først? # Hva skjedde med dem som ikke brukte kremen? # Hvor mye koster kremen?|Hva heter de ti personene?|Er flaska resirkulerbar? # Uten en kontrollgruppe vet vi ikke om huden ville blitt finere uansett. # Hva mangler for å sammenligne?
5 # To klasser gjør samme forsøk og får motsatt resultat. Hva er den beste forklaringen å undersøke først? # Noe var ulikt i måten de gjorde det på # Naturlovene er forskjellige i de to klasserommene|Den klassen med flest elever har rett|Forsøket kan aldri gi noe svar # Sammenlign framgangsmåten punkt for punkt. Temperatur, mengder eller utstyr kan ha vært ulikt. # Hva kan ha vært forskjellig?
5 # Halvparten av pasientene fikk medisin og ble friskere. Den andre halvparten fikk juksepiller og ble **like** friske. Hva kan du slutte? # Medisinen virket ikke bedre enn juksepillen # Juksepillen er en god medisin for alle|Medisinen virket svært godt|Pasientene var aldri syke # Begge gruppene ble friskere, så det skyldtes ikke stoffet i medisinen. Kanskje gikk sykdommen over av seg selv. # Sammenlign de to gruppene.`,
  rask: `Den du endrer # uavhengig # avhengig|kontrollert|hypotese
Den du måler # avhengig # uavhengig|kontrollert|teori
Det du holder likt # kontrollert # uavhengig|avhengig|resultat
Forslag til svar # hypotese # teori|resultat|konklusjon
Godt testet forklaring # teori # hypotese|gjetning|måling
Det du har målt # resultat # hypotese|teori|konklusjon
Svaret til slutt # konklusjon # hypotese|variabel|utstyr
Får ikke det du tester # kontrollgruppe # variabel|teori|hypotese
Kan andre gjenta det? # etterprøvbart # tilfeldig|hemmelig|avhengig
«Hvis …, så …, fordi …» # hypotese # resultat|konklusjon|tabell`
});

/* ============================== MÅLINGER, GRAFER OG RAPPORT ============================== */
const avlesQ = (r, n) => {
  if (n > 1 && r.sjanse(.35)) { const T0 = r.hel(-18, 48), f = F.termometer(T0, { min: -20, maks: 50 }); return { type: "tall", sp: "Hvor mange grader viser termometeret?", fig: f, svar: T0, enhet: "°C", losning: `Toppen av væska står på **${tall(T0)} °C**. Én liten strek er én grad.`, hint: T0 < 0 ? "Er væska over eller under null? Tell nedover fra null." : "Finn nærmeste tall, og tell strekene derfra." }; }
  const [maks, tl, del, d] = r.av(n < 3 ? [[100, 10, 1, 0], [50, 10, 1, 0]] : [[100, 10, 1, 0], [50, 10, 1, 0], [10, 1, .2, 1], [25, 5, .5, 1]]), v = runde(r.hel(Math.ceil(maks * .15 / del), Math.floor(maks * .93 / del)) * del, d);
  return { type: "tall", sp: "Hvor mye væske er det i målesylinderen? Les av ved **bunnen av menisken** (den buede overflaten).", fig: F.avles({ maks, v, tall: tl, del }), svar: v, enhet: "mL", ...(del < 1 ? { tol: del / 2 } : {}), losning: `Mellom to tall er det ${tl} mL, og hver liten strek er ${tall(del)} mL. Bunnen av menisken står på **${tall(v)} mL**.`, hint: `Finn først ut hvor mye én liten strek er. Det er ${runde(tl / del)} små mellomrom mellom to tall.` };
};
const MAALT = [["svingetida til en pendel", "s", 1, [1, 2.6], .1], ["høyden på ei karseplante", "cm", 1, [4, 12], .2], ["temperaturen i et klasserom", "°C", 1, [19, 24], .2], ["hopplengden til en elev", "m", 2, [1.4, 2.6], .04], ["massen til en mynt", "g", 2, [4, 8], .02], ["tida en ball bruker på å trille ned ei rampe", "s", 2, [1.5, 3.5], .05], ["hvor høyt en ball spretter", "cm", 0, [40, 95], 1], ["pulsen etter en trapp", "slag per minutt", 0, [95, 140], 2]];
const maaltSerie = (r, antall) => { const [hva, enhet, d, [a, b], steg] = r.av(MAALT); for (let i = 0; i < 200; i++) { const m = r.des(a, b, d), l = Array.from({ length: antall }, () => runde(m + r.hel(-3, 3) * steg, d)), sum = l.reduce((x, y) => x + y, 0), s = sum / antall; if (Math.abs(s - runde(s, d)) < 1e-9 && new Set(l).size > 2) return { hva, enhet, d, l, s: runde(s, d), sum: runde(sum, d), steg }; } return maaltSerie(r, antall); };
const snittQ = (r, n) => {
  const x = maaltSerie(r, n < 3 ? 3 : r.hel(3, 5)), liste = x.l.map(t => tall(t)).join(" · "), mx = Math.max(...x.l), mn = Math.min(...x.l), u = runde((mx - mn) / 2, x.d + 1);
  if (n < 3 || r.sjanse(.5)) return { type: "tall", sp: `Du har målt ${x.hva} ${tallord(x.l.length)} ganger:\n\n**${liste}** (${x.enhet})\n\nRegn ut **gjennomsnittet**.`, svar: x.s, enhet: x.enhet, losning: `Legg sammen målingene og del på hvor mange det er: ${tall(x.sum)} : ${x.l.length} = **${tall(x.s)} ${x.enhet}**`, hint: `Legg sammen alle ${tallord(x.l.length)}, og del summen på ${x.l.length}.`, hvis: { [tall(x.sum)]: `Det er summen. Husk å dele på ${x.l.length}.` } };
  if (n < 5 || r.sjanse(.5)) return { type: "tall", sp: `Du har målt ${x.hva}:\n\n**${liste}** (${x.enhet})\n\nEt enkelt mål på **usikkerheten** er halvparten av forskjellen mellom største og minste måling. Hvor stor er den?`, svar: u, enhet: x.enhet, foran: "±", losning: `Størst er ${tall(mx)}, minst er ${tall(mn)}. Forskjellen er ${tall(runde(mx - mn, x.d))}, og halvparten er **${tall(u)} ${x.enhet}**. Svaret skrives ${tall(x.s)} ± ${tall(u)} ${x.enhet}.`, hint: "Største minus minste, og så delt på to.", hvis: { [tall(runde(mx - mn, x.d))]: "Det er hele forskjellen. Husk å dele på to." } };
  return { type: "tallinje", sp: `Gjennomsnittet av målingene er ${tall(x.s)} ${x.enhet}. Sett av **gjennomsnittet** på tallinja.\n\nMålingene: ${liste}`, fra: runde(x.s - 5 * x.steg, x.d), til: runde(x.s + 5 * x.steg, x.d), steg: x.steg, vis: 5 * x.steg, svar: x.s, losning: `Gjennomsnittet er **${tall(x.s)} ${x.enhet}**. Målingene ligger spredt på begge sider av det.`, hint: "Finn tallene som står på linja, og regn ut hvor mye én strek er." };
};
/* Omgjøring av enheter: [fra, til, hvor mange «til» i én «fra», grad] */
const ENH = [["m", "cm", 100, 1], ["cm", "mm", 10, 1], ["kg", "g", 1000, 1], ["L", "mL", 1000, 1], ["km", "m", 1000, 1], ["min", "s", 60, 1], ["L", "dL", 10, 2], ["h", "min", 60, 2], ["kJ", "J", 1000, 2], ["m", "mm", 1000, 2], ["mL", "cm³", 1, 2], ["L", "dm³", 1, 3], ["g", "mg", 1000, 3], ["mm", "µm", 1000, 3], ["m³", "L", 1000, 4], ["dm³", "cm³", 1000, 4], ["µm", "nm", 1000, 4], ["h", "s", 3600, 5]];
const enhQ = (r, n) => {
  const [a, b, f] = r.av(ENH.filter(x => x[3] <= n + (n === 1 ? 0 : 0) && x[3] >= n - 2)), ned = f === 1 ? r.sjanse(.5) : n > 1 && r.sjanse(.5), k = f === 60 || f === 3600 ? r.av(ned ? [2, 3, 5] : [2, 3, 1.5, .5]) : r.av(n < 2 ? [2, 3, 5, 7, 12] : [.25, .4, 1.2, 2.5, 3.5, .75, 8, 15, .06]), x = ned ? runde(k * f, 4) : k, y = ned ? k : runde(k * f, 4), [p, q] = ned ? [b, a] : [a, b];
  return { type: "tall", sp: `Gjør om: **${tall(x)} ${p}** = ? ${q}`, svar: y, enhet: q, losning: `1 ${a} = ${tall(f)} ${b}. ${f === 1 ? "De to enhetene er like store." : ned ? `Du går til en større enhet, så tallet blir mindre: ${tall(x)} : ${tall(f)}` : `Du går til en mindre enhet, så tallet blir større: ${tall(x)} · ${tall(f)}`}${f === 1 ? "" : ` = **${tall(y)} ${q}**`}`, hint: `Hvor mange ${b} er det i 1 ${a}? Skal tallet bli større eller mindre?` };
};
/* Målepunkter på en rett linje, med litt spredning */
const LINJER = [["tid (min)", "temperatur (°C)", 20, [6, 8, 9, 11], "temperaturen", "minutt", "°C"], ["lodd (N)", "forlengelse (cm)", 0, [2, 3, 4, 5], "forlengelsen", "newton", "cm"], ["volum (cm³)", "masse (g)", 0, [2, 3, 8, 9], "massen", "kubikkcentimeter", "g"], ["tid (s)", "strekning (m)", 0, [2, 3, 4, 6], "strekningen", "sekund", "m"]];
const grafQ = (r, n) => {
  const [xn, yn, b, av, hva, per, e] = r.av(LINJER), a = r.av(av), steg = r.av([1, 2]), stoy = [0, 1, -1, 1, 0].map(k => k * a * steg * .09), p = [1, 2, 3, 4, 5].map((i, j) => [i * steg, runde(a * i * steg + b + stoy[j], 1)]), fig = F.forsoksgraf({ punkter: p, feil: runde(a * steg * .22, 2), xn, yn }), i = r.hel(1, 4), x1 = p[4][0], s = r.hel(1, n < 4 ? 2 : 3);
  if (s === 1) return { type: "valg", sp: "Hva forteller grafen?", fig, svar: `${stor1(hva)} øker jevnt`, feil: [`${stor1(hva)} er den samme hele tiden`, `${stor1(hva)} øker fortere og fortere`, `${stor1(hva)} blir mindre`], losning: `Punktene ligger nær en rett linje som går oppover. Da øker ${hva} omtrent like mye for hver ${per}.`, hint: "Ligger punktene langs en rett linje eller en kurve? Går den opp eller ned?" };
  if (s === 2) return { type: "valg", sp: `Omtrent hvor mye øker ${hva} for hver ${per === "minutt" || per === "sekund" ? "hvert " + per : per}?`.replace("for hver hvert", "for hvert"), fig, svar: `${tall(a)} ${e}`, feil: [...new Set([a * 2, a + 10, runde(a / 2, 1), a * 5])].filter(x => x !== a).slice(0, 3).map(x => `${tall(x)} ${e}`), losning: `Les av linja to steder. Fra ${tall(steg)} til ${tall(x1)} øker den med omtrent ${tall(a * (x1 - steg))} ${e}. Delt på ${tall(x1 - steg)} blir det **${tall(a)} ${e}**.`, hint: "Velg to punkter på linja. Hvor mye stiger den, og hvor langt gikk du bortover?" };
  return { type: "valg", sp: "Hvorfor er linja tegnet **mellom** punktene, og ikke fra punkt til punkt?", fig, svar: "Målingene har litt usikkerhet", feil: ["Det er feil målt i alle punktene", "Linja skal gå gjennom så få punkter som mulig", "Det er penere med en rett strek enn med knekk"], losning: "Hver måling kan ligge litt for høyt eller litt for lavt. Den rette linja viser den sammenhengen som passer best med alle punktene sett under ett.", hint: "Hva betyr de loddrette strekene på punktene?" };
};
/* Én måling skiller seg ut */
const utenforQ = (r, n) => { const x = maaltSerie(r, 5), i = r.hel(0, 4), feilmaalt = runde(x.l[i] + (r.sjanse(.5) ? 1 : -1) * x.steg * r.hel(14, 19), x.d), l = x.l.map((t, j) => j === i ? feilmaalt : t); if (new Set(l).size < 4 || feilmaalt <= 0) return utenforQ(r, n); const v = [...new Set(l.map(t => tall(t)))]; return { type: "valg", sp: `Du har målt ${x.hva} fem ganger:\n\n**${l.map(t => tall(t)).join(" · ")}** (${x.enhet})\n\nHvilken måling bør du sjekke på nytt?`, valg: v, svar: tall(feilmaalt), losning: `**${tall(feilmaalt)} ${x.enhet}** ligger langt fra de andre. Kanskje leste du feil, eller startet klokka for sent. Mål på nytt, og skriv i rapporten hva du gjorde. Du kan ikke bare stryke den uten å si det.`, hint: "Fire av tallene ligger nær hverandre." }; };
Object.assign(FIG, {
  blink: () => F.bilde("usikkerhet", { navn: true }),
  serie: () => F.usikkerhet({ data: [2.31, 2.35, 2.29, 2.33], enhet: "s", navn: "svingetid (s)" }),
  linjefig: () => F.forsoksgraf({ punkter: [[1, 2.2], [2, 3.9], [3, 6.1], [4, 7.9], [5, 10.1]], feil: .4, xn: "lodd (N)", yn: "forlengelse (cm)" }),
  strikk: () => F.tabell([["Lodd (N)", "Forlengelse (cm)"], ["1", "2,1"], ["2", "3,9"], ["3", "6,0"], ["4", "12,4"], ["5", "10,1"]]),
  veksttab: () => F.tabell([["Vei til skolen", "Antall elever"], ["går", "11"], ["sykler", "8"], ["buss", "6"], ["bil", "3"]])
});
lag({
  id: "nf8-data", kap: "Arbeide som en forsker", navn: "Målinger, grafer og rapport", ikon: "📈", om: "Mål nøyaktig, regn med usikkerhet og vis fram det du fant.",
  forklar: () => [
    { t: "Be fire personer ta tida på det samme løpet. Da får du fire litt ulike tider. Ingen av dem har gjort noe galt. **Alle målinger har litt usikkerhet**, fordi øyet, hånda og utstyret aldri er helt perfekte. En god forsker skjuler det ikke, men sier hvor stor den er.", f: F.usikkerhet({ data: [2.31, 2.35, 2.29, 2.33], enhet: "s", navn: "svingetid (s)" }) },
    { t: "Alle tall fra naturen må ha en **enhet**. «Snora er 80» sier ingenting. Er det cm eller mm? Forskere over hele verden bruker de samme enhetene, **SI-systemet**: meter, kilogram og sekund. Små bokstaver foran gjør enheten større eller mindre:", f: F.tabell([["Forstavelse", "Betyr", "Eksempel"], ["kilo (k)", "1000", "1 kg = 1000 g"], ["centi (c)", "en hundredel", "1 cm = 0,01 m"], ["milli (m)", "en tusendel", "1 mL = 0,001 L"], ["mikro (µ)", "en milliondel", "1000 µm = 1 mm"]]) },
    { t: "Slik leser du av en målesylinder: Sett den på et flatt bord, og bøy deg ned så øyet er **like høyt som væska**. Overflaten buer. Buen heter **menisk**, og du leser av ved bunnen. Trykk og finn de tre øynene. Hvem leser riktig?", f: F.bilde("avlesing", { utforsk: true }) },
    { t: "Mål **flere ganger** og regn ut **gjennomsnittet**. Da jevnes små, tilfeldige feil ut. Eksempel: 2,31 + 2,35 + 2,29 + 2,33 = 9,28, og 9,28 : 4 = 2,32 s.\n\nEt enkelt mål på **usikkerheten** er halvparten av forskjellen mellom største og minste måling: (2,35 − 2,29) : 2 = 0,03 s. Svaret skrives 2,32 ± 0,03 s." },
    { t: "Målinger kan bomme på to måter. **Presise** målinger ligger tett sammen. **Nøyaktige** målinger ligger rundt den riktige verdien. Trykk på de fire blinkene, og finn den som er presis uten å være nøyaktig. Slik blir det når vekta ikke er nullstilt: alle tallene blir like gale!", f: F.bilde("usikkerhet", { utforsk: true }) },
    { t: "En feil som slår ut likt hver gang, kalles **systematisk**. Den blir ikke borte om du måler hundre ganger. En feil som er litt opp og litt ned, kalles **tilfeldig**. Den blir mindre når du tar gjennomsnittet av mange målinger." },
    { t: "En **graf** viser det tabellen gjemmer. Sett den uavhengige variabelen på den vannrette aksen, skriv navn og enhet på begge aksene, og velg en jevn skala. Tegn så den linja som passer best med *alle* punktene, i stedet for å strikke fra punkt til punkt.", f: F.forsoksgraf({ punkter: [[1, 2.2], [2, 3.9], [3, 6.1], [4, 7.9], [5, 10.1]], feil: .4, xn: "lodd (N)", yn: "forlengelse (cm)" }) },
    { t: "Til slutt skriver du en **rapport**, så andre kan gjøre det samme og sjekke deg. Den har faste deler:", f: F.tabell([["Del", "Hva skriver du?"], ["Hensikt", "problemstilling og hypotese"], ["Utstyr og metode", "hva du brukte og gjorde"], ["Resultater", "tabell, graf, det du så"], ["Drøfting", "hva det betyr, feilkilder"], ["Konklusjon", "kort svar på spørsmålet"]]) },
    { t: "**Husk:** Tall uten enhet er ikke et svar. Mål flere ganger. Fortell hvor usikker du er. Og skriv så andre kan gjenta det du gjorde." }
  ],
  V: { Q: 3.4 }, X: [[1.5, 1, 5, avlesQ], [1.5, 1, 5, snittQ], [1.3, 1, 5, enhQ], [1.2, 2, 5, grafQ], [.7, 2, 5, utenforQ]],
  B: `1 # enhet # forteller hva tallet teller, for eksempel meter eller sekund
1 # gjennomsnitt # summen av målingene delt på hvor mange de er
2 # usikkerhet # hvor mye målingen kan avvike fra den riktige verdien
2 # menisk # den buede overflaten til en væske i et smalt glass
2 # feilkilde # noe som kan ha gjort resultatet dårligere
3 # tilfeldig feil # en feil som er litt for stor noen ganger og litt for liten andre ganger
3 # systematisk feil # en feil som slår ut like mye og samme vei hver gang
3 # presis # målingene ligger tett sammen
3 # nøyaktig # målingene ligger rundt den riktige verdien
4 # nullstille # å stille måleren på null før du begynner
4 # SI-systemet # de felles enhetene forskere bruker over hele verden`,
  K: `1 # Hvordan måler du volumet av litt vann? # Sett målesylinderen på et flatt bord|Hell vannet forsiktig oppi|Bøy deg ned til øyet er i høyde med væska|Les av ved bunnen av menisken|Skriv ned tallet med enheten mL # Holder du sylinderen i hånda, blir den lett skjev.
2 # Sorter fra **minst** til **størst**. # 1 mm|1 cm|1 dm|1 m|1 km # Hvert steg opp til meteren er ti ganger så stort. Så er kilometeren tusen meter.
3 # Sorter fra **minst** til **størst**. # 5 mg|0,5 g|50 g|0,5 kg|5000 g # Gjør alle om til gram: 0,005 g, 0,5 g, 50 g, 500 g og 5000 g.
3 # Sett delene av rapporten i vanlig rekkefølge. # Hensikt og hypotese|Utstyr og framgangsmåte|Resultater|Drøfting og feilkilder|Konklusjon # Leseren må først vite hva du lurte på, så hva du gjorde, og så hva du fant.
4 # Du skal lage en graf av målingene. # Finne største og minste verdi i tabellen|Velge en skala som gir plass til alle verdiene|Skrive navn og enhet på aksene|Sette av punktene fra tabellen|Tegne linja som passer best med alle punktene # Skalaen må velges før punktene kan settes av.
5 # Sorter fra **kortest** til **lengst** tid. # 90 s|2 min|0,1 h|500 s|0,2 h # I sekunder: 90, 120, 360, 500 og 720.`,
  Y: `1 # Du leser av volumet ved [bunnen|toppen|midten] av menisken, med øyet [i samme høyde som|over|under] væska. # Ser du skrått ovenfra, leser du for høyt.
2 # 1 mL er like mye som 1 [cm³|dm³|m³], og 1 L er like mye som 1 [dm³|cm³|m³]. # En terning på 1 cm i hver retning rommer 1 mL.
3 # En vekt som viser 3 g når den er tom, gir en [systematisk|tilfeldig] feil. Den blir [ikke borte|borte] om du måler mange ganger. # Alle målingene blir 3 g for store.
4 # Målinger som ligger tett sammen, er [presise|nøyaktige]. Ligger de rundt riktig verdi, er de også [nøyaktige|presise]. # Tenk på blinken: tett sammen, og midt i.
5 # Skriver du 2,32 ± 0,03 s, mener du at den riktige verdien trolig ligger mellom [2,29|2,32|0,03] s og [2,35|2,32|2,62] s. # Trekk fra og legg til usikkerheten.`,
  P: `1 # Alle målinger har litt usikkerhet. # Gode forskere får nøyaktig det samme hver gang de måler.
1 # Et måletall må ha en enhet. # Enheten kan du sløyfe når tallet er riktig.
2 # Flere målinger gir et sikrere svar enn én. # Den første målingen er alltid den riktigste.
2 # I en målesylinder leser du av ved bunnen av buen. # I en målesylinder leser du av ved kanten der væska klatrer opp.
3 # En måling som skiller seg ut, skal nevnes i rapporten. # En måling som ikke passer, bør du stryke uten å si noe.
3 # En rapport skal være så tydelig at andre kan gjenta forsøket. # En rapport skal bare inneholde det som gikk bra.
4 # Mange målinger fjerner ikke en systematisk feil. # Alle feil forsvinner når du regner ut gjennomsnittet.
5 # Målinger kan ligge tett sammen og likevel være gale. # Når alle målingene er nesten like, må de være riktige.`,
  S: [{ n: [1, 5], sp: "Hvor i rapporten hører setningen hjemme?", k: ["Hensikt", "Metode", "Resultater", "Drøfting"], t: `0 # Vi ville finne ut om varmt vann løser salt fortere enn kaldt. # Dette er spørsmålet.
0 # Hypotesen vår var at tyngre lodd strekker strikken mer. # Hypotesen hører til i starten.
0 # Målet med forsøket var å sammenligne tre slags papir. # Hva vi ville finne ut.
1 # Vi fylte 200 mL vann i hvert av tre begre. # Hva vi gjorde.
1 # Vi målte høyden med linjal hver dag klokka ti. # Hvordan vi målte.
1 # Utstyr: stoppeklokke, snor, lodd og stativ. # Utstyret hører til metoden.
2 # Høyden var 7,5 cm etter fire dager. # En måling.
2 # Tabellen viser tida ved fem ulike temperaturer. # Målingene samlet.
2 # Vi så at vannet ble grumsete etter to minutter. # En observasjon.
3 # Resultatet kan skyldes at det ene begeret sto nær vinduet. # En mulig feilkilde.
3 # Stoppeklokka ble startet for hånd, og det gir usikkerhet i tida. # Om hvor sikkert resultatet er.
3 # Målingene tyder på at temperaturen betyr mer enn røringen. # Hva målingene betyr.`, hint: "Er det spørsmålet, det dere gjorde, det dere målte, eller det dere tenker om målingene?" },
  { n: [3, 5], sp: "Er feilen tilfeldig eller systematisk?", k: ["Tilfeldig", "Systematisk"], t: `0 # Du trykker litt for tidlig eller litt for sent på stoppeklokka. # Noen ganger for tidlig, andre ganger for sent.
0 # Et vindkast treffer papirflyet i noen av kastene. # Det skjer bare av og til.
0 # Avlesningene varierer med én strek opp eller ned. # Litt over og litt under.
0 # Ballen lander på litt ulike steder hver gang. # Det varierer begge veier.
1 # Vekta viser 5 g før du har lagt noe på den. # Alle tallene blir 5 g for store.
1 # Du måler fra enden av linjalen, men nullen står 3 mm inn. # Alle lengdene blir like mye feil.
1 # Termometeret viser alltid 2 grader for lite. # Samme feil hver gang.
1 # Du ser alltid skrått ovenfra på målesylinderen. # Alle volumene blir for store.`, hint: "Slår feilen ut samme vei hver gang?" }],
  I: [{ b: "avlesing", n: [1, 2], d: `1 # skala # skalaen # viser hvor mange milliliter hver strek står for
1 # menisk # menisken # er den buede overflaten på væska
1 # riktig # det riktige øyet # er i samme høyde som væska
2 # hoyt # øyet som er for høyt oppe # ser skrått ned og leser av et for stort tall
2 # lavt # øyet som er for langt nede # ser skrått opp og leser av et for lite tall` }, { b: "usikkerhet", n: [3, 5], sp: "Hva passer til blinken med spørsmålstegnet?", d: `3 # begge # målingene som er nøyaktige og presise # ligger tett sammen rundt midten
3 # pres # målingene som er presise, men ikke nøyaktige # ligger tett sammen, men et stykke fra midten
3 # noy # målingene som er nøyaktige, men ikke presise # er spredt, men gjennomsnittet treffer midten
3 # ingen # målingene som verken er nøyaktige eller presise # er spredt og bommer på midten` }],
  Q: `1 # Hvorfor måler vi flere ganger? # For å jevne ut tilfeldige feil # For å få det svaret vi ønsker|For at tabellen skal se fullere ut|For å bruke opp utstyret # Noen målinger blir litt for store og andre litt for små. Gjennomsnittet kommer nærmere det riktige. # Tenk på fire personer med hver sin stoppeklokke.
1 # En elev skriver: «Planten var 14 høy.» Hva mangler? # enheten # hypotesen|feilkilden|gjennomsnittet # 14 cm og 14 mm er svært forskjellig. Uten enhet er tallet ubrukelig. # 14 hva?
1 # Hvor skal øyet være når du leser av en målesylinder? # Rett ut for væskeflaten # Over kanten, så du ser rett ned i glasset|Under bordkanten, så du ser opp|Det er det samme hvor øyet er # Ser du på skrå, treffer blikket en annen strek på skalaen. # Tenk på de tre øynene på tegningen.
1 # Hva er en **feilkilde**? # Noe som kan gjøre resultatet dårligere # En elev som svarer feil|Et ødelagt utstyr som kastes|Et svar som ikke passer med hypotesen # Vind, unøyaktig avlesing og ulike glass er eksempler. # Kilde betyr stedet noe kommer fra.
1 # Hvilken enhet passer for massen til et eple? # gram # milliliter|centimeter|grader # Et eple har en masse på omtrent 150 g. mL måler volum, og cm måler lengde. # Hva viser en kjøkkenvekt?
2 # Tabellen viser hvordan elever kommer til skolen. Hvilket diagram passer best? # søylediagram # linjediagram~Linjer passer når noe endrer seg jevnt, for eksempel over tid.|en graf med rett linje|et kart # «Går», «sykler» og «buss» er grupper. Da brukes søyler, for det finnes ingenting mellom dem. # Finnes det noe mellom «buss» og «bil»? # veksttab
2 # Du måler temperaturen i en kopp te hvert minutt. Hvilket diagram viser best hvordan den endrer seg? # linjediagram # sektordiagram|søylediagram med én søyle|bildediagram # Temperaturen endrer seg jevnt, og linja viser utviklingen også mellom målingene. # Tid går uten hull.
2 # Hva settes på den **vannrette** aksen når du har målt høyden på en plante hver dag? # Tida i dager # Høyden i centimeter~Høyden er det du målte, så den settes på den loddrette aksen.|Navnet på planten|Antall blader # Tida er den uavhengige variabelen. # Hvilken variabel er uavhengig?
2 # Hvilken blink viser målinger som er **presise, men ikke nøyaktige**? # Tett samlet, men langt fra midten # Spredt over hele blinken|Tett samlet midt i|Spredt, men med snitt i midten # Presist betyr tett sammen. Bommer de likt, er noe galt med utstyret eller måten du måler på. # Presist = tett sammen.
2 # Tida ble målt til 2,31 s, 2,35 s, 2,29 s og 2,33 s. Hva viser det blå båndet i figuren? # Usikkerheten rundt gjennomsnittet # Den tiden som er helt riktig|Tidene som må strykes|Hvor lang pendelen er # Båndet går fra 2,29 til 2,35 s. Den riktige verdien ligger trolig der. # Hva ligger i midten av båndet? # serie
3 # Tabellen viser et forsøk med en strikk. Hvilken måling bør du ta på nytt? # Den med 4 N # Den med 1 N|Den med 3 N|Den med 5 N # 12,4 cm er mer enn forlengelsen med 5 N. De andre øker med omtrent 2 cm for hver newton. # Hvor mye øker det fra rad til rad? # strikk
3 # Hva bør forlengelsen være med 4 N, ut fra de andre målingene? # omtrent 8 cm # omtrent 6 cm|omtrent 10 cm|omtrent 12 cm # Strikken blir omtrent 2 cm lengre for hver newton: 2, 4, 6, **8**, 10. # Finn mønsteret i de andre radene. # strikk
3 # Vekta viser 2 g når den er tom. Du veier en stein til 86 g. Hva er den riktige massen? # 84 g # 88 g~Vekta viser for mye, så du må trekke fra.|86 g|43 g # 86 g − 2 g = 84 g. Feilen er systematisk og kan rettes når du kjenner den. # Viser vekta for mye eller for lite?
3 # Hvorfor er det bedre å måle tida for 10 svingninger og dele på 10? # Feilen på klokka fordeles på ti # Pendelen svinger fortere da|Da slipper du å regne|Da blir det en systematisk feil # Trykker du 0,2 s for sent, blir feilen bare 0,02 s på hver svingning. # Hva skjer med en feil på 0,2 s når du deler på 10?
3 # Hva er **drøfting** i en rapport? # Du vurderer hva resultatene betyr # Du lister opp alt utstyret|Du skriver tallene i en tabell|Du sier takk til dem som hjalp til # Her forklarer du målingene med teori, og sier hvor sikre de er. # Hvor hører tanker om målingene hjemme?
4 # To grupper måler det samme. Gruppe 1: 9,8 ± 0,1. Gruppe 2: 9,6 ± 0,4. Hva er riktig? # Målingene kan stemme overens # Gruppe 2 har galt svar|Gruppe 1 har galt svar|Svarene er helt umulige å sammenligne # Gruppe 2 sier at verdien ligger mellom 9,2 og 10,0. Der er 9,8 med. Usikkerheten gjør at begge kan ha rett. # Regn ut hvor lavt og hvor høyt gruppe 2 kan komme.
4 # Hvorfor er det galt å skrive at pendelen brukte 2,31748 s når du målte med stoppeklokke for hånd? # Det ser mer nøyaktig ut enn det er # Tallet har for få desimaler|Tid kan bare skrives i hele sekunder|En stoppeklokke viser aldri sekunder # Hånda di er kanskje 0,2 s unna. Da er det uærlig å oppgi fem desimaler. # Hvor nøyaktig klarer du å trykke?
4 # Linja i grafen går gjennom origo. Hva betyr det i forsøket med strikken? # Uten lodd er forlengelsen null # Strikken har ingen masse|Forsøket startet klokka null|Strikken røk ved null # I origo er begge verdiene null: ingen kraft og ingen forlengelse. # Hva er x og y i origo? # linjefig
4 # Hvor lang blir forlengelsen med 2,5 N ut fra linja? # omtrent 5 cm # omtrent 2,5 cm|omtrent 7,5 cm|omtrent 10 cm # Forlengelsen er omtrent 2 cm per newton. 2,5 · 2 cm = 5 cm. # Finn 2,5 på den vannrette aksen, og gå opp til linja. # linjefig
5 # Du vil anslå forlengelsen med 50 N ved å forlenge linja i grafen. Hva er innvendingen? # Strikken kan ryke eller oppføre seg annerledes # Man kan ikke regne med så store tall i en graf|50 N er mindre enn 5 N|Linja må gå nedover etter 5 N # Målingene stopper på 5 N. Langt utenfor det du har målt, vet du ikke om sammenhengen holder. # Hva skjer med en strikk som får altfor tungt lodd? # linjefig
5 # En klasse måler vannet i en bekk til 14,2 · 14,3 · 14,2 °C. En annen klasse får 12,1 · 12,2 · 12,1 °C samme sted og tid. Hva tyder det på? # Et av termometrene viser systematisk feil # Bekken har to temperaturer på en gang|Den ene klassen er flinkere til å lese|Vannet er blitt kaldere mellom hver måling # Begge er presise, men de er uenige med omtrent 2 grader hver gang. Da er feilen trolig i utstyret. Test begge i isvann. # Er forskjellen den samme hver gang?
5 # Hvordan kan du teste om et termometer viser riktig? # Sette det i isvann og se om det viser 0 °C # Holde det i hånda og se om tallet stiger|Lese av det tre ganger på rad|Kjøpe et likt og se om det koster like mye # Vann med smeltende is er 0 °C. Da har du en kjent verdi å sammenligne med. # Hvilken temperatur kjenner du helt sikkert?
5 # Målingene dine varierer mye. Hva gjør usikkerheten i gjennomsnittet mindre? # Å gjøre mange flere målinger # Å stryke målingene du ikke liker|Å runde av til hele tall|Å måle bare én gang, men svært raskt # De tilfeldige feilene opphever hverandre bedre jo flere målinger du har. # Hva skjer med tilfeldige feil når du har mange tall?`,
  rask: `1 kg = ? g # 1000 # 100|10|10 000
1 m = ? cm # 100 # 10|1000|60
1 L = ? mL # 1000 # 100|10|60
1 cm = ? mm # 10 # 100|1000|60
1 min = ? s # 60 # 100|10|24
1 km = ? m # 1000 # 100|10|10 000
1 mL = ? cm³ # 1 # 10|100|1000
1 h = ? min # 60 # 100|24|3600
Måler masse # vekt # linjal|klokke|termometer
Måler volum # målesylinder # vekt|linjal|klokke
Lik feil hver gang # systematisk # tilfeldig|presis|nøyaktig
Tett sammen # presist # nøyaktig|tilfeldig|usikkert`
});

}
