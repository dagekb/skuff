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
const liten1 = t => t.charAt(0).toLowerCase() + t.slice(1);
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
// uten: { trakt: "rest" } = resten teller ikke som en egen del når trakten skal trykkes på (den ligger oppå). ei: { trakt: "rest" } = de to er aldri gale svar for hverandre (merkene kan forveksles)
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...alene]); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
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
Vokser karse bedre når den får mer lys? # antall timer med lys # massen til karsen # mengden vann|temperaturen i rommet|typen jord # Hvis karsen får flere timer med lys, blir den tyngre, fordi lys gir energi til fotosyntesen.
Ruller en bil lenger når rampa er brattere? # helningen på rampa # hvor langt bilen ruller # bilen|underlaget|stedet på rampa der bilen slippes # Hvis rampa blir brattere, ruller bilen lenger, fordi den får større fart nederst.
Smelter is fortere når den er knust? # størrelsen på isbitene # tiden til isen er smeltet # massen til isen|temperaturen i rommet|typen skål # Hvis isen er knust, smelter den fortere, fordi en større flate er i kontakt med lufta.
Spretter en ball høyere når den er varm? # temperaturen på ballen # høyden på spretten # ballen|høyden den slippes fra|underlaget # Hvis ballen er varmere, spretter den høyere, fordi trykket inni ballen er større.
Holder en ullsokk bedre på varmen enn en bomullssokk? # stoffet rundt flaska # temperaturen i vannet etter 30 minutter # mengden vann|starttemperaturen|størrelsen på flaska # Hvis flaska har ull rundt seg, blir vannet varmere enn i den andre, fordi ulla holder på mer luft.
Faller en papirform langsommere når den er større? # arealet på papiret # falltiden # høyden den slippes fra|massen til papirformen|vinden i rommet # Hvis arealet blir større, tar fallet lengre tid, fordi luftmotstanden øker.
Har det noe å si for spiringen hvor dypt frøene ligger? # dybden frøene ligger på # antall frø som spirer # typen frø|mengden vann|temperaturen i jorda # Hvis frøene ligger dypere, spirer færre av dem, fordi de har lite næring til å nå opp i lyset.
Fordamper vann fortere når det blåser? # vindstyrken fra vifta # mengden vann som har fordampet # starttemperaturen på vannet|formen på skåla|tiden forsøket varer # Hvis det blåser mer, fordamper vannet fortere, fordi vinden tar med seg vanndampen.
Påvirker salt temperaturen der vann fryser? # mengden salt i vannet # temperaturen når vannet fryser # mengden vann|typen salt|plassen i fryseren # Hvis det er mer salt i vannet, må det være kaldere før det fryser, fordi saltet er i veien når isen skal bygges.
Strekker en strikk seg mer når loddet er tyngre? # massen til loddet # hvor mye strikken strekker seg # strikken|temperaturen|stedet loddet henger # Hvis loddet er tyngre, strekker strikken seg mer, fordi tyngdekrafta på loddet er større.
Har temperaturen noe å si for hvor mye en gjærdeig hever? # temperaturen i rommet # volumet til deigen etter én time # mengden gjær|mengden mel og vann|hvor lenge deigen er eltet # Hvis det er varmere, hever deigen mer, fordi gjærcellene arbeider raskere.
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
2 # Du vil finne ut om karse vokser best i sol. Hva kommer først? # Skrive ned hypotesen|Så like mange frø i to like skåler|Sette den ene skåla i lys og den andre i mørke|Skrive ned høyde og farge hver dag i en uke|Sammenligne skålene og konkludere # Først planen, så forsøket, så tolkningen. Karse i mørke blir ofte lang, men tynn og gul. Derfor er det lurt å notere mer enn høyden.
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
4 # Om vinteren blir det solgt mindre is, og flere er forkjølet. En elev konkluderer: «Is hindrer forkjølelse.» Hva er feilen? # Årstiden kan påvirke begge deler # Is er for søtt til å virke|Man må spise is hver dag|Forkjølelse kan ikke telles # Når to ting endrer seg samtidig, kan en tredje ting stå bak. Sammenheng er ikke det samme som årsak. # Hva har de to felles?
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
const MAALT = [["svingetiden til en pendel", "s", 1, [1, 2.6], .1], ["høyden på en karseplante", "cm", 1, [4, 12], .2], ["temperaturen i et klasserom", "°C", 1, [19, 24], .2], ["hopplengden til en elev", "m", 2, [1.4, 2.6], .04], ["massen til en mynt", "g", 2, [4, 8], .02], ["tiden en ball bruker på å trille ned en rampe", "s", 2, [1.5, 3.5], .05], ["hvor høyt en ball spretter", "cm", 0, [40, 95], 1], ["pulsen etter en trapp", "slag per minutt", 0, [95, 140], 2]];
const maaltSerie = (r, antall) => { const [hva, enhet, d, [a, b], steg] = r.av(MAALT); for (let i = 0; i < 200; i++) { const m = r.des(a, b, d), l = Array.from({ length: antall }, () => runde(m + r.hel(-3, 3) * steg, d)), sum = l.reduce((x, y) => x + y, 0), s = sum / antall; if (Math.abs(s - runde(s, d)) < 1e-9 && new Set(l).size > 2) return { hva, enhet, d, l, s: runde(s, d), sum: runde(sum, d), steg }; } return maaltSerie(r, antall); };
/* Alle målingene i en serie skrives med like mange desimaler: 7,0 og ikke 7 */
const medDes = (t, d) => t.toFixed(d).replace(".", ",");
const snittQ = (r, n) => {
  const x = maaltSerie(r, n < 3 ? 3 : r.hel(3, 5)), liste = x.l.map(t => medDes(t, x.d)).join(" · "), mx = Math.max(...x.l), mn = Math.min(...x.l), u = runde((mx - mn) / 2, x.d + 1);
  if (n < 3 || r.sjanse(.5)) return { type: "tall", sp: `Du har målt ${x.hva} ${tallord(x.l.length)} ganger:\n\n**${liste}** (${x.enhet})\n\nRegn ut **gjennomsnittet**.`, svar: x.s, enhet: x.enhet, losning: `Legg sammen målingene og del på hvor mange det er: ${tall(x.sum)} : ${x.l.length} = **${tall(x.s)} ${x.enhet}**`, hint: `Legg sammen alle ${tallord(x.l.length)}, og del summen på ${x.l.length}.`, hvis: { [tall(x.sum)]: `Det er summen. Husk å dele på ${x.l.length}.` } };
  if (n < 5 || r.sjanse(.5)) return { type: "tall", sp: `Du har målt ${x.hva}:\n\n**${liste}** (${x.enhet})\n\nEt enkelt mål på **usikkerheten** er halvparten av forskjellen mellom største og minste måling. Hvor stor er den?`, svar: u, enhet: x.enhet, foran: "±", losning: `Størst er ${tall(mx)}, minst er ${tall(mn)}. Forskjellen er ${tall(runde(mx - mn, x.d))}, og halvparten er **${tall(u)} ${x.enhet}**. Svaret skrives ${tall(x.s)} ± ${tall(u)} ${x.enhet}.`, hint: "Største minus minste, og så delt på to.", hvis: { [tall(runde(mx - mn, x.d))]: "Det er hele forskjellen. Husk å dele på to." } };
  const foer = r.av([2, 3, 4, 6, 7, 8]);
  return { type: "tallinje", sp: `Gjennomsnittet av målingene er ${tall(x.s)} ${x.enhet}. Sett av **gjennomsnittet** på tallinja.\n\nMålingene: ${liste}`, fra: runde(x.s - foer * x.steg, x.d), til: runde(x.s + (10 - foer) * x.steg, x.d), steg: x.steg, vis: 5 * x.steg, svar: x.s, losning: `Gjennomsnittet er **${tall(x.s)} ${x.enhet}**. Målingene ligger spredt på begge sider av det.`, hint: "Finn tallene som står på linja, og regn ut hvor mye én strek er." };
};
/* Omgjøring av enheter: [fra, til, hvor mange «til» i én «fra», grad] */
const ENH = [["m", "cm", 100, 1], ["cm", "mm", 10, 1], ["kg", "g", 1000, 1], ["L", "mL", 1000, 1], ["km", "m", 1000, 1], ["min", "s", 60, 1], ["L", "dL", 10, 2], ["h", "min", 60, 2], ["kJ", "J", 1000, 2], ["m", "mm", 1000, 2], ["mL", "cm³", 1, 2], ["L", "dm³", 1, 3], ["g", "mg", 1000, 3], ["mm", "µm", 1000, 3], ["m³", "L", 1000, 4], ["dm³", "cm³", 1000, 4], ["µm", "nm", 1000, 4], ["h", "s", 3600, 5]];
const enhQ = (r, n) => {
  const [a, b, f] = r.av(ENH.filter(x => x[3] <= n && x[3] >= n - 2)), ned = f === 1 ? r.sjanse(.5) : n > 1 && r.sjanse(.5), k = f === 60 || f === 3600 ? r.av(ned ? [2, 3, 5] : [2, 3, 1.5, .5]) : r.av(n < 2 ? [2, 3, 5, 7, 12] : [.25, .4, 1.2, 2.5, 3.5, .75, 8, 15, .06]), x = ned ? runde(k * f, 4) : k, y = ned ? k : runde(k * f, 4), [p, q] = ned ? [b, a] : [a, b];
  return { type: "tall", sp: `Gjør om: **${tall(x)} ${p}** = ? ${q}`, svar: y, enhet: q, losning: `1 ${a} = ${tall(f)} ${b}. ${f === 1 ? "De to enhetene er like store." : ned ? `Du går til en større enhet, så tallet blir mindre: ${tall(x)} : ${tall(f)}` : `Du går til en mindre enhet, så tallet blir større: ${tall(x)} · ${tall(f)}`}${f === 1 ? "" : ` = **${tall(y)} ${q}**`}`, hint: `Hvor mange ${b} er det i 1 ${a}? Skal tallet bli større eller mindre?` };
};
/* Målepunkter på en rett linje, med litt spredning */
const LINJER = [["tid (min)", "temperatur (°C)", 20, [6, 8, 9, 11], "temperaturen", "hvert minutt", "°C"], ["lodd (N)", "forlengelse (cm)", 0, [2, 3, 4, 5], "forlengelsen", "hver newton", "cm"], ["volum (cm³)", "masse (g)", 0, [2, 3, 8, 9], "massen", "hver kubikkcentimeter", "g"], ["tid (s)", "strekning (m)", 0, [2, 3, 4, 6], "strekningen", "hvert sekund", "m"]];
const grafQ = (r, n) => {
  const [xn, yn, b, av, hva, per, e] = r.av(LINJER), a = r.av(av), steg = r.av([1, 2]), stoy = [0, 1, -1, 1, 0].map(k => k * a * steg * .09), p = [1, 2, 3, 4, 5].map((i, j) => [i * steg, runde(a * i * steg + b + stoy[j], 1)]), fig = F.forsoksgraf({ punkter: p, feil: runde(a * steg * .22, 2), xn, yn }), i = r.hel(1, 4), x1 = p[4][0], s = r.hel(1, n < 4 ? 2 : 3);
  if (s === 1) return { type: "valg", sp: "Hva forteller grafen?", fig, svar: `${stor1(hva)} øker jevnt`, feil: [`${stor1(hva)} er den samme hele tiden`, `${stor1(hva)} øker fortere og fortere`, `${stor1(hva)} blir mindre`], losning: `Punktene ligger nær en rett linje som går oppover. Da øker ${hva} omtrent like mye for ${per}.`, hint: "Ligger punktene langs en rett linje eller en kurve? Går den opp eller ned?" };
  if (s === 2) return { type: "valg", sp: `Omtrent hvor mye øker ${hva} for ${per}?`, fig, svar: `${tall(a)} ${e}`, feil: [...new Set([a * 2, a + 10, runde(a / 2, 1), a * 5])].filter(x => x !== a).slice(0, 3).map(x => `${tall(x)} ${e}`), losning: `Les av linja to steder. Fra ${tall(steg)} til ${tall(x1)} øker den med omtrent ${tall(a * (x1 - steg))} ${e}. Delt på ${tall(x1 - steg)} blir det **${tall(a)} ${e}**.`, hint: "Velg to punkter på linja. Hvor mye stiger den, og hvor langt gikk du bortover?" };
  return { type: "valg", sp: "Hvorfor er linja tegnet **mellom** punktene, og ikke fra punkt til punkt?", fig, svar: "Målingene har litt usikkerhet", feil: ["Det er feil målt i alle punktene", "Linja skal gå gjennom så få punkter som mulig", "Det er penere med en rett strek enn med knekk"], losning: "Hver måling kan ligge litt for høyt eller litt for lavt. Den rette linja viser den sammenhengen som passer best med alle punktene sett under ett.", hint: "Hva betyr de loddrette strekene på punktene?" };
};
/* Én måling skiller seg ut */
const utenforQ = (r, n) => { const x = maaltSerie(r, 5), i = r.hel(0, 4), feilmaalt = runde(x.l[i] + (r.sjanse(.5) ? 1 : -1) * x.steg * r.hel(14, 19), x.d), l = x.l.map((t, j) => j === i ? feilmaalt : t); if (new Set(l).size < 4 || feilmaalt <= 0) return utenforQ(r, n); const v = [...new Set(l.map(t => medDes(t, x.d)))]; return { type: "valg", sp: `Du har målt ${x.hva} fem ganger:\n\n**${l.map(t => medDes(t, x.d)).join(" · ")}** (${x.enhet})\n\nHvilken måling bør du sjekke på nytt?`, valg: v, svar: medDes(feilmaalt, x.d), losning: `**${medDes(feilmaalt, x.d)} ${x.enhet}** ligger langt fra de andre. Kanskje leste du feil, eller startet klokka for sent. Mål på nytt, og skriv i rapporten hva du gjorde. Du kan ikke bare stryke den uten å si det.`, hint: "Fire av tallene ligger nær hverandre." }; };
Object.assign(FIG, {
  blink: () => F.bilde("usikkerhet", { navn: true }),
  serie: () => F.usikkerhet({ data: [2.31, 2.35, 2.29, 2.33], enhet: "s", navn: "svingetid" }),
  linjefig: () => F.forsoksgraf({ punkter: [[1, 2.2], [2, 3.9], [3, 6.1], [4, 7.9], [5, 10.1]], feil: .4, xn: "lodd (N)", yn: "forlengelse (cm)" }),
  strikk: () => F.tabell([["Lodd (N)", "Forlengelse (cm)"], ["1", "2,1"], ["2", "3,9"], ["3", "6,0"], ["4", "12,4"], ["5", "10,1"]]),
  veksttab: () => F.tabell([["Vei til skolen", "Antall elever"], ["går", "11"], ["sykler", "8"], ["buss", "6"], ["bil", "3"]])
});
lag({
  id: "nf8-data", kap: "Arbeide som en forsker", navn: "Målinger, grafer og rapport", ikon: "📈", om: "Mål nøyaktig, regn med usikkerhet og vis fram det du fant.",
  forklar: () => [
    { t: "Be fire personer måle hvor lang tid den samme pendelen bruker på én svingning. Da får du fire litt ulike tider. Ingen av dem har gjort noe galt. **Alle målinger har litt usikkerhet**, fordi øyet, hånda og utstyret aldri er helt perfekte. En god forsker skjuler det ikke, men sier hvor stor den er.", f: F.usikkerhet({ data: [2.31, 2.35, 2.29, 2.33], enhet: "s", navn: "svingetid" }) },
    { t: "Alle målinger må ha en **enhet**. «Snora er 80» sier ingenting. Er det cm eller mm? Forskere over hele verden bruker de samme enhetene, **SI-systemet**: meter, kilogram og sekund. Små bokstaver foran gjør enheten større eller mindre:", f: F.tabell([["Forstavelse", "Betyr", "Eksempel"], ["kilo (k)", "1000", "1 kg = 1000 g"], ["centi (c)", "en hundredel", "1 cm = 0,01 m"], ["milli (m)", "en tusendel", "1 mL = 0,001 L"], ["mikro (µ)", "en milliondel", "1000 µm = 1 mm"]]) },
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
  Y: `1 # Du leser av volumet ved [bunnen|toppen|midten] av menisken, med øyet [i samme høyde som|over|under] væska. # Ser du på skrå, blir tallet feil.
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
2 # Tabellen viser tiden ved fem ulike temperaturer. # Målingene samlet.
2 # Vi så at vannet ble grumsete etter to minutter. # En observasjon.
3 # Resultatet kan skyldes at det ene begeret sto nær vinduet. # En mulig feilkilde.
3 # Stoppeklokka ble startet for hånd, og det gir usikkerhet i tiden. # Om hvor sikkert resultatet er.
3 # Målingene tyder på at temperaturen betyr mer enn røringen. # Hva målingene betyr.`, hint: "Er det spørsmålet, det dere gjorde, det dere målte, eller det dere tenker om målingene?" },
  { n: [3, 5], sp: "Er feilen tilfeldig eller systematisk?", k: ["Tilfeldig", "Systematisk"], t: `0 # Du trykker litt for tidlig eller litt for sent på stoppeklokka. # Noen ganger for tidlig, andre ganger for sent.
0 # Et vindkast treffer papirflyet i noen av kastene. # Det skjer bare av og til.
0 # Avlesningene varierer med én strek opp eller ned. # Litt over og litt under.
0 # Ballen lander på litt ulike steder hver gang. # Det varierer begge veier.
1 # Vekta viser 5 g før du har lagt noe på den. # Alle tallene blir 5 g for store.
1 # Du måler fra enden av linjalen, men nullen står 3 mm inn. # Alle lengdene blir like mye feil.
1 # Termometeret viser alltid 2 grader for lite. # Samme feil hver gang.
1 # Du ser alltid skrått ned på målesylinderen fra samme vinkel. # Alle volumene blir feil samme vei.`, hint: "Slår feilen ut samme vei hver gang?" }],
  I: [{ b: "avlesing", n: [1, 2], d: `1 # skala # skalaen # viser hvor mange milliliter hver strek står for
1 # menisk # menisken # er den buede overflaten på væska
1 # riktig # det riktige øyet # er i samme høyde som væska
2 # hoyt # øyet som er for høyt oppe # ser skrått ned på væska, så tallet blir feil
2 # lavt # øyet som er for langt nede # ser skrått opp på væska, så tallet blir feil` }, { b: "usikkerhet", n: [3, 5], sp: "Hva passer til blinken med spørsmålstegnet?", d: `3 # begge # målingene som er nøyaktige og presise # ligger tett sammen rundt midten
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
2 # Hva settes på den **vannrette** aksen når du har målt høyden på en plante hver dag? # Tiden i dager # Høyden i centimeter~Høyden er det du målte, så den settes på den loddrette aksen.|Navnet på planten|Antall blader # Tiden er den uavhengige variabelen. # Hvilken variabel er uavhengig?
2 # Hvilken blink viser målinger som er **presise, men ikke nøyaktige**? # Tett samlet, men langt fra midten # Spredt over hele blinken|Tett samlet midt i|Spredt, men med snitt i midten # Presist betyr tett sammen. Bommer de likt, er noe galt med utstyret eller måten du måler på. # Presist = tett sammen.
2 # Tiden ble målt til 2,31 s, 2,35 s, 2,29 s og 2,33 s. Hva viser det blå båndet i figuren? # Usikkerheten rundt gjennomsnittet # Den tiden som er helt riktig|Tidene som må strykes|Hvor lang pendelen er # Båndet går fra 2,29 til 2,35 s. Den riktige verdien ligger trolig der. # Hva ligger i midten av båndet? # serie
3 # Tabellen viser et forsøk med en strikk. Hvilken måling bør du ta på nytt? # Den med 4 N # Den med 1 N|Den med 3 N|Den med 5 N # 12,4 cm er mer enn forlengelsen med 5 N. De andre øker med omtrent 2 cm for hver newton. # Hvor mye øker det fra rad til rad? # strikk
3 # Hva bør forlengelsen være med 4 N, ut fra de andre målingene? # omtrent 8 cm # omtrent 6 cm|omtrent 10 cm|omtrent 12 cm # Strikken blir omtrent 2 cm lengre for hver newton: 2, 4, 6, **8**, 10. # Finn mønsteret i de andre radene. # strikk
3 # Vekta viser 2 g når den er tom. Du veier en stein til 86 g. Hva er den riktige massen? # 84 g # 88 g~Vekta viser for mye, så du må trekke fra.|86 g|43 g # 86 g − 2 g = 84 g. Feilen er systematisk og kan rettes når du kjenner den. # Viser vekta for mye eller for lite?
3 # Hvorfor er det bedre å måle tiden for 10 svingninger og dele på 10? # Feilen på klokka fordeles på ti # Pendelen svinger fortere da|Da slipper du å regne|Da blir det en systematisk feil # Trykker du 0,2 s for sent, blir feilen bare 0,02 s på hver svingning. # Hva skjer med en feil på 0,2 s når du deler på 10?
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

/* ============================== RISIKO OG SIKKERHET ============================== */
/* Faremerkene: nøkkel # navn # betyr # slik gjør du # eksempel */
const FAREM = R(`brannfarlig # brannfarlig # tar lett fyr # hold den unna flammer, gnister og varme plater # rødsprit
etsende # etsende # skader hud, øyne og metaller # bruk vernebriller og hansker, og unngå all kontakt med huden # avløpsåpner
giftig # akutt giftig # kan være livsfarlig å svelge, puste inn eller få på huden # skal ikke brukes av elever, bare av folk med opplæring # noen midler mot skadedyr
miljofare # miljøfare # skader livet i vann og natur # må aldri helles i vasken # noen malingsrester
gass # gass under trykk # kan eksplodere hvis beholderen blir varm # hold den unna sola og varmeovner # gassflasker
eksplosjonsfarlig # eksplosjonsfarlig # kan eksplodere av slag, gnister eller varme # skal bare brukes av folk med opplæring # fyrverkeri
oksiderende # oksiderende # får andre stoffer til å brenne kraftigere # hold det langt unna alt som kan brenne # noen midler til svømmebasseng
helsefare # helsefare # kan irritere hud, øyne og luftveier # unngå sprut, luft ut og vask hendene # noen vaskemidler
kronisk # kronisk helsefare # kan gi varige skader, som kreft eller allergi # unngå all innånding og kontakt over tid # noen lim og løsemidler`).map(([k, navn, betyr, gjor, eks]) => ({ k, navn, betyr, gjor, eks }));
const fareQ = (r, n) => {
  const x = r.av(FAREM), andre = r.trekk(FAREM.filter(y => y !== x), 3), bilde = (k, b = 130) => F.fare(k, { b, alt: "Et faremerke" }), los = [{ t: `Merket betyr **${x.navn}**: Stoffet ${x.betyr}. Du bør: ${x.gjor}.`, f: F.fare(x.k, { b: 110 }) }], v = r.hel(1, n < 3 ? 3 : 4);
  if (v === 1) return { type: "valg", sp: "Hva betyr faremerket?", fig: bilde(x.k), svar: stor1(x.navn), feil: andre.map(y => stor1(y.navn)), losning: los, hint: "Se på tegningen inni ruta. Hva forestiller den?" };
  if (v === 2) { const [svar, ...feil] = [x, ...andre].map(y => ({ f: bilde(y.k, 96) })); return { type: "valg", sp: `Hvilket merke betyr **${x.navn}**?`, svar, feil, losning: los, hint: "Tegningen i merket viser hva som kan skje." }; }
  if (v === 3) return { type: "valg", sp: "Et stoff har dette merket. Hva forteller det?", fig: bilde(x.k), svar: `Stoffet ${x.betyr}`, feil: andre.map(y => `Stoffet ${y.betyr}`), losning: los, hint: "Hva er tegnet inni ruta?" };
  const gr = k => ["brannfarlig", "gass", "oksiderende", "eksplosjonsfarlig"].includes(k) ? 1 : k === "miljofare" ? 2 : 3, laert = k => ["giftig", "eksplosjonsfarlig"].includes(k);
  return { type: "valg", sp: "Et stoff har dette merket. Hvilket råd hører til akkurat dette merket?", fig: bilde(x.k), svar: stor1(x.gjor), feil: r.trekk(FAREM.filter(y => gr(y.k) !== gr(x.k) && !(laert(y.k) && laert(x.k))), 2).map(y => stor1(y.gjor)).concat(["Lukt forsiktig på stoffet for å kjenne det igjen"]), losning: los, hint: "Hva er den største faren med stoffet?" };
};
/* Utstyr: nøkkel # ubestemt form # brukes til */
const UTST = R(`begerglass # begerglass # å blande, varme og helle
erlenmeyerkolbe # erlenmeyerkolbe # å riste en løsning uten å søle
malesylinder # målesylinder # å måle volumet av en væske
reagensror # reagensrør # forsøk med små mengder
trakt # trakt # å helle over i en smal åpning og å filtrere
bunsenbrenner # gassbrenner # å varme opp med åpen flamme
morter # morter # å knuse og male faste stoffer
digel # digel # å ha stoffer i når de skal varmes til svært høy temperatur
petriskal # petriskål # å dyrke mikroorganismer og se på små prøver
sprutflaske # sprutflaske # å tilsette litt rent vann om gangen
digeltang # digeltang # å holde fast i ting som er varme
stativ # stativ # å holde utstyr fast i riktig høyde
draapeteller # dråpeteller # å tilsette noen få dråper`).map(([k, navn, til]) => ({ k, navn, til }));
const utstQ = (r, n) => {
  const x = r.av(UTST), andre = r.trekk(UTST.filter(y => y !== x), 3), b = k => F.utstyr(k, { alt: "Et utstyr på laben", b: 130, anim: false }), los = [{ t: `Dette er **${x.navn}**. Det brukes til ${x.til}.`, f: b(x.k) }], v = r.hel(1, 3);
  if (v === 1) return { type: "valg", sp: "Hva heter utstyret?", fig: b(x.k), svar: x.navn, feil: andre.map(y => y.navn), losning: los, hint: "Se på formen. Hva kan den passe til?" };
  if (v === 2) return { type: "valg", sp: "Hva brukes utstyret til?", fig: b(x.k), svar: stor1(x.til), feil: andre.map(y => stor1(y.til)), losning: los, hint: "Tenk på formen: åpen eller smal, stor eller liten?" };
  return { type: "valg", sp: `Hvilket utstyr passer best til **${x.til}**?`, svar: x.navn, feil: andre.map(y => y.navn), losning: los, hint: "Se for deg hver av dem. Hvilken er laget for akkurat dette?" };
};
/* Risikotall: sannsynlighet (1–5) ganger konsekvens (1–5) */
/* Fare # sannsynlighet fra–til # konsekvens fra–til (så tallene blir fornuftige) */
const HEND = R(`å søle vann på gulvet # 3-5 # 1-2
å knuse et reagensrør # 2-4 # 2-3
å brenne seg på et varmt glass # 2-4 # 3-4
å få sprut i øyet # 1-3 # 4-5
at hår tar fyr # 1-2 # 4-5
å få litt salt på fingrene # 4-5 # 1-1
å snuble i en ledning # 2-4 # 2-4
at en ballong sprekker # 3-5 # 1-2
å klemme en finger i en skuff # 2-4 # 2-3
at et begerglass velter # 2-4 # 2-3`).map(([t, s, k]) => ({ t, S: s.split("-").map(Number), K: k.split("-").map(Number) }));
const SANN = ["", "svært lite sannsynlig", "lite sannsynlig", "mulig", "sannsynlig", "svært sannsynlig"], KONS = ["", "ubetydelig", "liten", "merkbar", "alvorlig", "svært alvorlig"];
const risikoQ = (r, n) => {
  if (n < 4 && r.sjanse(.5) || n < 3) { const a = r.av(HEND), s = r.hel(...a.S), k = r.hel(...a.K); return { type: "tall", sp: `En gruppe vurderer faren for ${a.t}.\n\nSannsynlighet: **${s}** (${SANN[s]})\nKonsekvens: **${k}** (${KONS[k]})\n\nHva blir **risikotallet**?`, svar: s * k, losning: `Risikotall = sannsynlighet · konsekvens = ${s} · ${k} = **${s * k}**`, hint: "Gang de to tallene med hverandre.", hvis: s + k !== s * k ? { [String(s + k)]: "Du la sammen. Risikotallet er sannsynlighet ganget med konsekvens." } : {} }; }
  for (;;) { const h = r.trekk(HEND, 3).map(y => ({ t: y.t, s: r.hel(...y.S), k: r.hel(...y.K) })), p = h.map(x => x.s * x.k), m = Math.max(...p), x = h[p.indexOf(m)]; if (p.filter(y => y === m).length > 1 || h.some(y => y !== x && y.s > x.s && y.k > x.k)) continue;
    return { type: "valg", sp: "En gruppe har satt tall fra 1 til 5 på sannsynlighet og konsekvens. Hvilken fare har **høyest risiko**?", fig: F.tabell([["Fare", "Sannsynlighet", "Konsekvens"], ...h.map(y => [y.t.replace(/^(å|at) /, ""), String(y.s), String(y.k)])]), valg: h.map(y => stor1(y.t.replace(/^(å|at) /, ""))), svar: stor1(x.t.replace(/^(å|at) /, "")), losning: `Regn ut risikotallene: ${h.map((y, i) => `${y.t.replace(/^(å|at) /, "")}: ${y.s} · ${y.k} = ${p[i]}`).join(", ")}. Høyest er **${m}**.`, hint: "Gang sannsynlighet og konsekvens for hver rad." }; }
};
lag({
  id: "nf8-risiko", kap: "Arbeide som en forsker", navn: "Risiko og sikkerhet", ikon: "🥽", om: "Tenk ut hva som kan gå galt, før det går galt.",
  forklar: () => [
    { t: "Er det farlig å koke vann? Du gjør det hele tiden når du lager pasta. Men heller du kokende vann over hånda, blir det alvorlig. Derfor spør vi alltid om to ting: Hvor **sannsynlig** er det at noe skjer? Og hvor **alvorlig** blir det? Svarene til sammen kaller vi **risiko**." },
    { t: "Før et forsøk lager du en **risikovurdering**. Den svarer på tre spørsmål. Mange skoler setter også tall fra 1 til 5 på sannsynlighet og konsekvens, og ganger dem. Et høyt risikotall betyr at noe må endres før dere begynner.", f: F.flyt(["Hva kan gå galt?", "Hva gjør vi for å hindre det?", "Hva gjør vi hvis det skjer likevel?"]) },
    { t: "Her er et eksempel, der S er sannsynlighet og K er konsekvens. Tiltak kan gjøre **sannsynligheten** mindre (tørk opp, så ingen sklir) eller **konsekvensen** mindre (med briller på treffer spruten glasset og ikke øyet).", f: F.tabell([["Fare", "S", "K", "S · K", "Tiltak"], ["sprut mot ansiktet", "2", "5", "10", "vernebriller"], ["varmt glass", "3", "3", "9", "digeltang, vent"], ["vannsøl", "4", "1", "4", "tørk opp"]]) },
    { t: "Verneutstyr er bare til hjelp når du har det på. Sprut kan like gjerne treffe den som «bare skulle se på». Trykk og les hva hver ting beskytter mot.", f: F.bilde("verneutstyr", { utforsk: true }) },
    { t: "Flasker med farlige stoffer har **faremerker**. De er like i hele Europa: et tegn i svart på hvit bunn med rød ramme. Trykk på alle ni. Hvilke av dem finnes hjemme hos deg?", f: F.bilde("faremerker", { utforsk: true }) },
    { t: "Lær deg navnet på utstyret, så dere forstår hverandre når det haster. Trykk på tingene. Legg merke til at **målesylinderen** måler nøyaktig, mens strekene på et **begerglass** bare er omtrentlige.", f: F.bilde("glassutstyr", { utforsk: true }) },
    { t: "En brann trenger tre ting: noe som **brenner**, **oksygen** og **varme**. Fjerner du én av dem, slokner den. Lokk eller brannteppe stenger ute oksygenet. Bruk **aldri vann på brennende olje**: Vannet blir til damp på et øyeblikk og sprer den brennende oljen.", f: F.bilde("branntrekant", { utforsk: true }) },
    { t: "Hvis noe skjer: **Si fra med en gang**, også når det er litt flaut.\n• Sprut i øyet: skyll med rennende, lunkent vann, i minst 30 minutter hvis stoffet er etsende.\n• Brannskade: kjøl med lunkent vann i 20 minutter.\n• Knust glass: ikke bruk hendene. Kost opp.\n• Brenner det: kom deg ut, og ring **110**. Ambulanse: **113**. Giftinformasjonen: **22 59 13 00**." },
    { t: "Rydd til slutt. Noe kan i vasken, men stoffer med miljømerket skal i **egne avfallsbeholdere**, for renseanlegget klarer ikke å ta alt.\n\n**Husk:** Finn farene først. Ha briller på hele tiden. Spis og drikk aldri på laben. Spør når du lurer." }
  ],
  V: { Q: 4, I: 1.6 }, X: [[2, 1, 5, fareQ], [1.4, 1, 5, utstQ], [1, 1, 5, risikoQ]],
  B: `1 # risiko # hvor sannsynlig og hvor alvorlig noe er, sett under ett
1 # tiltak # noe vi gjør for at det skal bli tryggere
1 # faremerke # et tegn på flaska som viser hva som er farlig med stoffet
2 # konsekvens # det som skjer hvis det går galt
2 # sannsynlighet # hvor lett det er at noe skjer
2 # risikovurdering # en plan der du finner farer og tiltak før forsøket
3 # avtrekk # et skap som suger bort damp og gass
3 # etsende # lager sår på hud og kan ødelegge metall
4 # konsentrert # inneholder mye av stoffet og lite vann
4 # fortynnet # er blandet ut med mye vann`,
  K: `1 # Hva gjør du før, under og etter et forsøk? # Lese gjennom hele oppskriften|Finne farene og tiltakene|Ta på vernebriller|Gjøre forsøket|Rydde og vaske hendene # Farene må finnes før du begynner.
2 # Du har fått sprut av noe etsende i øyet. Hva skjer i riktig rekkefølge? # Rope på læreren|Skylle øyet med lunkent, rennende vann|Fortsette å skylle i minst 30 minutter|Få hjelp av lege hvis det svir etterpå # Skylling haster mest. Ikke stopp selv om det føles bedre etter ett minutt.
3 # Det brenner i et rom på skolen, og brannen er for stor til å slokke. # Varsle alle som er i nærheten|Gå ut og lukke døra etter deg|Ringe 110 fra et trygt sted|Møte brannvesenet og fortelle hvor det brenner # Lukket dør bremser brannen. Ring når du er trygg.
4 # Slik lager gruppa en risikovurdering. # Lese hva forsøket går ut på|Skrive ned alt som kan gå galt|Vurdere sannsynlighet og konsekvens for hver fare|Bestemme tiltak for de største farene|Få planen godkjent av læreren|Begynne på forsøket # Tiltakene kan ikke bestemmes før dere vet hvilke farer som er størst.`,
  Y: `1 # Vernebriller skal være på [hele tiden|bare mens du heller|når du selv synes det trengs], også når [andre|ingen] gjør forsøk. # Sprut kan komme fra nabogruppa.
2 # Et merke med en flamme betyr [brannfarlig|etsende|miljøfare]. Et merke med et dødt tre og en fisk betyr [miljøfare|brannfarlig|akutt giftig]. # Se på tegningen inni ruta.
3 # Når du setter opp håret, blir [sannsynligheten|konsekvensen] for at det tar fyr, mindre. Når du bruker vernebriller, blir [konsekvensen|sannsynligheten] av sprut mindre. # Brillene hindrer ikke spruten, men øyet blir ikke skadet.
4 # Et lokk på en brennende kjele fjerner [oksygenet|varmen|brenselet]. Å skru av plata fjerner etter hvert [varmen|oksygenet|brenselet]. # Tenk på de tre sidene i branntrekanten.`,
  P: `1 # Du skal aldri smake på noe på laben. # Du kan smake på stoffet hvis det ser ut som sukker.
1 # Vernebriller skal være på selv om du bare ser på. # Bare den som heller, trenger vernebriller.
1 # Uhell skal alltid meldes til læreren. # Små uhell bør du skjule, så ingen blir sinte.
2 # Kokende vann kan være farligere enn mange kjemikalier. # Vann er alltid ufarlig, uansett temperatur.
2 # Vann på brennende olje gjør brannen mye verre. # Vann slokker alle slags branner.
3 # Du kan gjøre risikoen mindre uten å stoppe forsøket. # Et forsøk med risiko kan aldri gjennomføres på skolen.
3 # Et klart og fargeløst stoff kan være farlig. # Hvis væska er gjennomsiktig, er den vann.
4 # Rester av kjemikalier skal i den beholderen læreren sier. # Alle kjemikalier kan helles i vasken når du skyller godt nok.
4 # Varmt og kaldt glass ser helt likt ut. # Du kan se på glasset om det er varmt nok til å brenne deg.`,
  S: [{ n: [1, 4], sp: "Hva er en fare, og hva er et tiltak?", k: ["Fare", "Tiltak"], t: `0 # Kokende vann kan skvette. # Noe som kan gå galt.
0 # Glasset kan sprekke når det blir varmt. # Noe som kan gå galt.
0 # Noen kan snuble i ledningen til kokeplata. # Noe som kan gå galt.
0 # Langt hår kan komme bort i flammen. # Noe som kan gå galt.
0 # Dampen fra rødsprit kan ta fyr. # Noe som kan gå galt.
0 # Saltløsningen kan svi i et sår. # Noe som kan gå galt.
1 # Sette hårstrikk i langt hår # Noe vi gjør for å hindre uhell.
1 # Bruke digeltang når glasset er varmt # Noe vi gjør for å hindre brannskader.
1 # Legge sekkene langs veggen # Da kan ingen snuble i dem.
1 # Ha brannteppe klart ved benken # Da blir et uhell mindre alvorlig.
1 # Slå på avtrekket # Da puster ingen inn dampen.
1 # Tørke opp vannsøl med en gang # Da er det ingen som sklir.`, hint: "Er det noe som kan gå galt, eller noe dere gjør?" },
  { n: [3, 5], sp: "Hva gjør tiltaket mindre?", k: ["Sannsynligheten", "Konsekvensen"], t: `0 # Setningen «Ikke løp på laben» henger på døra. # Færre snubler.
0 # Kabelen er teipet fast til gulvet. # Færre snubler.
0 # Begerglasset står midt på benken og ikke ved kanten. # Det velter eller faller sjeldnere.
0 # Bare én elev om gangen henter varmt vann. # Færre dulter borti hverandre.
0 # Håret er satt opp før brenneren blir tent. # Hår kommer sjeldnere i flammen.
1 # Vernebriller er på når løsningen blir rørt. # Spruten kan komme, men øyet er beskyttet.
1 # Brannteppet henger rett ved benken. # En brann blir slokket før den blir stor.
1 # Dere bruker 10 mL i stedet for 500 mL. # Skjer det noe, er det mye mindre som skvetter.
1 # Øyeskylleflaska står klar. # Skaden blir mindre fordi du kan skylle med en gang.
1 # Labfrakken er kneppet igjen. # Søl treffer frakken og ikke huden.`, hint: "Skjer uhellet sjeldnere, eller blir det mindre alvorlig når det først skjer?" }],
  I: [{ b: "verneutstyr", n: [1, 3], d: `1 # briller # vernebrillene # beskytter øynene mot sprut
1 # hansker # hanskene # beskytter hendene mot stoffer som etser
1 # frakk # labfrakken # beskytter klærne og huden på kroppen
2 # lufting # avtrekket # suger bort damp og gass
2 # haar # håret som er satt opp # kan ikke henge ned i flammen` }, { b: "brannslukking", n: [2, 5], d: `2 # varsler # røykvarsleren # piper når det er røyk, så du våkner i tide
2 # apparat # slokkeapparatet # har en splint du må dra ut før bruk
2 # teppe # brannteppet # kveler små branner, også i klær
3 # lokk # lokket # stenger oksygenet ute fra brennende olje i en kjele
3 # slange # brannslangen # kjøler ned det som brenner, med mye vann
4 # ring # nødnummeret # kobler deg til brannvesenet` }, { b: "branntrekant", n: [2, 5], d: `2 # varme # varmen # må være høy nok til at stoffet tar fyr
2 # oksygen # oksygenet # kommer fra lufta og stenges ute med et lokk
2 # brensel # det brennbare stoffet # kan være ved, papir eller gass
3 # flamme # brannen # slokner når én av de tre sidene mangler` }],
  Q: `1 # Hva er det første du gjør når du får søl på hånda? # Skylle med mye vann # Tørke det av på buksa|Vente og se om det svir|Lukte på det for å finne ut hva det er # Vann fortynner stoffet og tar det med seg. Si fra til læreren samtidig. # Hva tar stoffet raskest bort fra huden?
1 # Hvorfor skal langt hår være satt opp på laben? # Det kan komme bort i flammen # Det kan falle ned i målingene og gjøre dem tyngre|Det ser mer ryddig ut|Da hører du bedre hva læreren sier # Hår tar svært lett fyr. # Hva er farlig med en åpen flamme?
1 # Hva betyr «risiko»? # Hvor sannsynlig og hvor alvorlig noe er # At noe helt sikkert kommer til å gå galt|At et forsøk er forbudt på skolen|At utstyret er ødelagt # Noe kan være alvorlig, men nesten umulig. Da er risikoen likevel liten. # Risiko består av to ting.
1 # Hvordan lukter du på noe når læreren sier at det er lov? # Vifter litt lukt mot nesa med hånda # Holder flaska helt inntil nesa|Tar en dråpe på fingeren først|Trekker pusten dypt inn over åpningen # Da får du bare litt i deg om gangen. # Hvordan får du bare litt lukt?
1 # Hvem ringer du når det brenner? # 110 # 112~112 er politiet.|113~113 er ambulansen.|116 111~Det er Alarmtelefonen for barn og unge. # 110 er brannvesenet, 112 politiet og 113 ambulansen. # Det er det laveste av nødnumrene.
2 # En kjele med olje brenner på komfyren. Hva gjør du? # Legger på et lokk og skrur av plata # Heller vann i kjelen~Vannet fordamper på et øyeblikk og sprer brennende olje.|Bærer kjelen ut på trappa~Da kan du søle brennende olje på deg selv.|Blåser hardt på flammene # Lokket stenger ute oksygenet. # Hvilken side av branntrekanten kan du lettest fjerne?
2 # Hvorfor står det «ikke spis på laben»? # Mat kan få med seg stoffer fra benken # Mat blir kald i det store rommet|Smulene tetter vasken|Eleven blir ukonsentrert av å tygge # Hendene og benken kan ha usynlige rester. Vask hendene før du spiser. # Hva kan havne på maten?
2 # Hva er riktig rekkefølge når du leser et faremerke? # Lese merket, så åpne flaska # Åpne flaska, så lese merket|Lukte først, så lese|Røre, så lese merket # Du må vite hva du har med å gjøre før du åpner. # Når trenger du kunnskapen?
2 # Sannsynligheten for søl er 4, og konsekvensen er 1. For sprut i øyet er tallene 2 og 5. Hva bør dere bruke mest tid på å hindre? # Sprut i øyet # Søl, for det skjer oftest~4 · 1 = 4, men 2 · 5 = 10.|Begge like mye|Ingen av dem # Risikotallene er 4 og 10. Det som er alvorlig, må få mest oppmerksomhet selv om det skjer sjeldnere. # Regn ut S · K for begge.
2 # Et reagensrør er knust på gulvet. Hva gjør du? # Koster det opp med feiebrett # Plukker opp bitene med fingrene|Sparker bitene under benken|Skyller dem ned i vasken # Glassbiter er skarpe og nesten usynlige. Bruk kost, og kast dem der læreren sier. # Hva hindrer at noen skjærer seg?
3 # En gruppe skal varme vann til 90 °C. Hva er det beste tiltaket mot brannskader? # La begeret stå til det er avkjølt # Bruke papir rundt begeret når det løftes|Helle fort, så ingen rekker å brenne seg|Stå nær, så man ser om det koker # Når vannet får kjøle seg, er faren borte. Må det flyttes varmt, brukes digeltang. # Kan du fjerne selve faren?
3 # Hvorfor er det tryggere å bruke 10 mL enn 100 mL av et etsende stoff? # Mindre mengde gir mindre skade ved uhell # Stoffet er ikke etsende i små mengder~Stoffet er like etsende, men det er mindre av det.|Det går raskere å måle opp|Små mengder kan ikke søles # Dette er et tiltak som gjør konsekvensen mindre. # Hva skjer hvis det velter?
3 # Hva er problemet med å helle et ukjent stoff i en brusflaske? # Noen kan tro at det er drikke # Flaska kan pantes med stoffet i|Stoffet blir til brus|Plasten gjør stoffet surt # Slik har barn blitt alvorlig skadet. Stoffer skal stå i originalflaska med merking. # Hva ville du trodd hvis du så flaska?
3 # Et stoff har merkene «brannfarlig» og «helsefare». Hva passer best? # Ingen flammer, og god lufting # Varme det litt, så det lukter mindre|Bruke det rett ved gassbrenneren|Helle resten i papirkurven # Dampen kan både ta fyr og irritere luftveiene. # Ta ett merke om gangen.
3 # Hvorfor må du vite hvor nærmeste brannteppe er **før** forsøket? # Når det brenner, har du ikke tid til å lete # Læreren gir plusspoeng|Teppet må varmes opp på forhånd|Da slipper du å bruke vernebriller # Tiltak må være klare på forhånd for å virke. # Hvor lang tid har du når noe tar fyr?
4 # To grupper har samme risikotall på 10. Gruppe 1: S = 5, K = 2. Gruppe 2: S = 2, K = 5. Hva er forskjellen? # Gruppe 2 har sjeldnere, men verre uhell # Det er ingen forskjell, for tallet er likt~Tallet er likt, men uhellene er svært ulike.|Gruppe 1 har de farligste uhellene|Gruppe 2 har regnet feil # Et risikotall gjemmer hva slags fare det er. Se alltid på begge tallene. # Hva betyr S, og hva betyr K?
4 # En elev sier: «Vi har gjort det hundre ganger uten uhell, så vi trenger ikke briller.» Hva er den beste innvendingen? # Ett uhell kan ødelegge synet # Hundre ganger er et partall|Brillene er dyre og må brukes|Uhell skjer alltid på forsøk nummer 101 # Lav sannsynlighet er ikke det samme som null. Når konsekvensen er alvorlig og varig, må tiltaket være på plass likevel. # Hva er konsekvensen?
4 # Hvorfor er «vær forsiktig» et dårlig tiltak i en risikovurdering? # Det sier ikke hva du faktisk skal gjøre # Det er for strengt for elever|Det kan ikke skrives i en tabell|Det gjelder bare voksne # Et godt tiltak er konkret: «Begeret står i ro til termometeret viser under 40 °C.» # Hva ville du gjort annerledes etter å ha lest det?
4 # Et varmt og et kaldt reagensrør ligger på benken. Hvordan kan du trygt sjekke om glasset er varmt? # Holde håndbaken i nærheten uten å ta på # Ta raskt på det med fingertuppen|Se etter om det er rødt|Dryppe kaldt vann på det~Da kan glasset sprekke. # Varmt glass ser helt likt ut som kaldt. Håndbaken merker varmen på avstand. # Kan du kjenne varme uten å berøre?
5 # En gruppe vil gjøre et forsøk de har sett på nettet. Læreren kjenner det ikke. Hva bør skje? # Læreren vurderer farene før noen begynner # De gjør det med halv mengde for å være sikre|De filmer det, så andre kan se hva som skjer|De gjør det ute, der ingenting kan gå galt # Videoer viser ofte ikke farene, og noen er falske. Ingen forsøk uten risikovurdering. # Hvem har ansvaret for sikkerheten?
5 # Hvorfor er det farlig å blande ulike vaskemidler hjemme? # De kan reagere og lage giftig gass # De mister lukten av såpe|De blir for dyre i bruk|De blir til vanlig vann # Klorholdige midler kan gi giftige gasser sammen med andre midler. Les etiketten, og bland aldri. # Hva kan skje når to stoffer møtes?
5 # En rapport har tiltaket «elevene er 14 år». Hvorfor er det ikke et tiltak? # Alderen gjør ikke forsøket tryggere # Elever på 14 år kan ikke gjøre forsøk|Alderen er hemmelig|Tiltak må alltid koste penger # Et tiltak må endre noe: utstyr, mengde, plassering eller måten det gjøres på. # Hva blir annerledes?
5 # Et tiltak gjør S fra 4 til 2, et annet gjør K fra 5 til 3. Fra start er S = 4 og K = 5. Hvilket gir lavest risikotall? # Å gjøre S mindre # Å gjøre K mindre~4 · 3 = 12, men 2 · 5 = 10.|De gir like lavt tall|Ingen av dem endrer tallet # Fra start er tallet 20. Med S = 2 blir det 10. Med K = 3 blir det 12. Best er å gjøre begge deler: 6. # Regn ut S · K i begge tilfellene.`,
  rask: `Brann, ring # 110 # 112|113|911
Ambulanse, ring # 113 # 110|112|116
Politi, ring # 112 # 110|113|117
Måler volum # målesylinder # begerglass|trakt|digel
Knuser stoffer # morter # kolbe|trakt|stativ
Beskytter øynene # vernebriller # frakk|hansker|avtrekk
Flamme i merket # brannfarlig # etsende|miljøfare|giftig
Hodeskalle i merket # akutt giftig # etsende|brannfarlig|miljøfare
Dødt tre og fisk # miljøfare # akutt giftig|etsende|brannfarlig
Suger bort gass # avtrekk # brannteppe|trakt|stativ`
});

/* ============================== MASSETETTHET ============================== */
/* Stoff # g/cm³ # bestemt form */
const TETT = R(`kork # 0.2 # korken
granved # 0.45 # granveden
is # 0.92 # isen
stearin # 0.9 # stearinen
vann # 1 # vannet
glass # 2.5 # glasset
aluminium # 2.7 # aluminiumet
jern # 7.9 # jernet
kobber # 9 # kobberet
sølv # 10.5 # sølvet
bly # 11.3 # blyet
gull # 19.3 # gullet`).map(([s, t, b]) => ({ s, t: +t, b }));
const rhoL = (m, V, rho) => `$\\rho = \\frac{m}{V} = \\frac{${tall(m)}\\text{ g}}{${tall(V)}\\text{ cm³}}$ = **${tall(rho)} g/cm³**`;
const tettQ = (r, n) => {
  const v = n === 1 ? 1 : n === 2 ? r.hel(1, 2) : r.hel(1, n < 5 ? 5 : 6);
  if (v === 1) { const rho = r.av(n < 3 ? [2, 3, 4, 5, 8, 10] : [.5, .8, 1.2, 2.5, 2.7, 7.9]), V = r.av(n < 3 ? [2, 3, 4, 5, 6, 10, 20] : [10, 20, 30, 40, 50, 200]), m = runde(rho * V, 1); return { type: "tall", sp: `En ting har massen **${tall(m)} g** og volumet **${tall(V)} cm³**. Hva er massetettheten?`, svar: rho, enhet: "g/cm³", losning: rhoL(m, V, rho), hint: "Massetetthet er masse delt på volum: hvor mange gram er det i hver kubikkcentimeter?", hvis: { [tall(runde(m * V, 1))]: "Du ganget. Massetetthet er masse **delt på** volum." } }; }
  if (v === 2) { const x = r.av(TETT.filter(x => x.t >= 1 && (n > 2 || x.t % 1 === 0 || x.t === 2.5))), V = r.av([2, 4, 6, 10, 20, 30, 100]), m = runde(x.t * V, 1); return { type: "tall", sp: `${stor1(x.s)} har massetettheten **${tall(x.t)} g/cm³**. Hva er massen til **${V} cm³** ${x.s}?`, svar: m, enhet: "g", losning: `$m = \\rho \\cdot V$ = ${tall(x.t)} g/cm³ · ${V} cm³ = **${tall(m)} g**`, hint: `Én kubikkcentimeter veier ${tall(x.t)} g. Hva veier ${V} av dem?` }; }
  if (v === 3) { const x = r.av(TETT.filter(x => x.t > 1)), V = r.av([2, 5, 10, 20, 40]), m = runde(x.t * V, 1); return { type: "tall", sp: `En klump ${x.s} har massen **${tall(m)} g**. Massetettheten er **${tall(x.t)} g/cm³**. Hvor stort er volumet?`, svar: V, enhet: "cm³", losning: `$V = \\frac{m}{\\rho} = \\frac{${tall(m)}\\text{ g}}{${tall(x.t)}\\text{ g/cm³}}$ = **${V} cm³**`, hint: "Formelen $\\rho = \\frac{m}{V}$ kan snus til $V = \\frac{m}{\\rho}$." }; }
  if (v === 4) { const f = r.hel(30, 50), d = r.hel(8, 30); return { type: "tall", sp: "Den første målesylinderen viser vannet **før** steinen ble senket ned. I den andre er steinen under vann. Hvor stort er volumet av steinen?", fig: rad([[F.avles({ maks: 100, v: f, tall: 10, del: 1 }), "før"], [F.avles({ maks: 100, v: f + d, tall: 10, del: 1 }), "etter"]], 130), svar: d, enhet: "cm³", losning: `Steinen skyver unna like mye vann som sitt eget volum: ${f + d} mL − ${f} mL = ${d} mL = **${d} cm³**`, hint: "Hvor mye steg vannet? 1 mL er det samme som 1 cm³." }; }
  if (v === 5) { const x = r.av(TETT.filter(x => x.t > 2)), V = r.av([5, 10, 15, 20]), m = runde(x.t * V, 1), f = r.av([30, 40, 50]), andre = r.trekk(TETT.filter(y => y !== x && y.t > 2), 3); return { type: "valg", sp: `En metallbit eller glassbit veier **${tall(m)} g**. I målesylinderen stiger vannet fra ${f} mL til ${f + V} mL. Hvilket stoff er den laget av?`, fig: F.tabell([["Stoff", "g/cm³"], ...r.bland([x, ...andre]).sort((a, b) => a.t - b.t).map(y => [y.s, tall(y.t)])]), svar: x.s, feil: andre.map(y => y.s), losning: `Volumet er ${f + V} − ${f} = ${V} cm³.\n${rhoL(m, V, x.t)}. Det er **${x.s}**.`, hint: "Finn volumet først. Så deler du massen på volumet." }; }
  const x = r.av(TETT.filter(x => x.t !== 1)), k = x.t * 1000; return { type: "tall", sp: `Massetettheten til ${x.s} er **${tall(x.t)} g/cm³**. Hvor mye er det i **kg/m³**?`, svar: runde(k, 0), enhet: "kg/m³", losning: `1 m³ er 1 000 000 cm³, og 1 kg er 1000 g. Derfor er 1 g/cm³ det samme som 1000 kg/m³.\n${tall(x.t)} · 1000 = **${tall(runde(k, 0))} kg/m³**`, hint: "Vann har 1 g/cm³. En kubikkmeter vann veier ett tonn, altså 1000 kg." };
};
/* Flyter eller synker? */
const VAESKE = [["ferskvann", 1], ["sjøvann", 1.03], ["matolje", .92], ["honning", 1.42], ["rødsprit", .81]];
const flytQ = (r, n) => {
  const [v, t] = r.av(VAESKE), rho = r.av([.2, .45, .7, .86, .9, .95, 1.01, 1.1, 1.3, 1.5, 2.5, 2.7, 7.9].filter(x => Math.abs(x - t) > .015)), fl = rho < t;
  if (r.sjanse(.5) || n < 3) return { type: "valg", sp: `En kloss har massetettheten **${tall(rho)} g/cm³**. Den legges i **${v}** (${tall(t)} g/cm³). Hva skjer?`, valg: ["Den flyter", "Den synker"], svar: fl ? "Den flyter" : "Den synker", losning: `${tall(rho)} er **${fl ? "mindre" : "større"}** enn ${tall(t)}. En ting ${fl ? "flyter når den har mindre" : "synker når den har større"} massetetthet enn væska.`, hint: "Sammenlign de to tallene. Den tyngste for størrelsen havner nederst." };
  const pros = r.av([20, 30, 40, 60, 70, 80, 90]); return { type: "sim", sp: `Klossen skal flyte i **ferskvann** med **${pros} %** av seg selv under vann. Still inn massetettheten.`, sim: "oppdrift", start: { rho: pros > 50 ? 200 : 1500, V: r.hel(2, 6), vaeske: "vann" }, vis: ["rho", "V"], maal: { under: [pros - 1, pros + 1], flyter: 1 }, riktige: { rho: pros * 10 }, losning: `Massetettheten må være **${pros * 10} kg/m³**. Det er ${pros} % av vannets 1000 kg/m³, og da ligger ${pros} % av klossen under vann. Volumet har ingen betydning.`, hint: "Vann har 1000 kg/m³. Hva skjer når klossen har halvparten av det?" };
};
Object.assign(FIG, {
  lag: () => F.bilde("tetthet", { navn: true }),
  sirup: () => F.tabell([["Væske", "g/cm³"], ["rødsprit", "0,81"], ["matolje", "0,92"], ["ferskvann", "1,00"], ["sjøvann", "1,03"], ["honning", "1,42"]]),
  klosser: () => F.tabell([["Kloss", "Masse", "Volum"], ["A", "60 g", "100 cm³"], ["B", "60 g", "50 cm³"], ["C", "120 g", "200 cm³"], ["D", "90 g", "30 cm³"]]),
  mvgraf: () => F.graf({ x: [0, 50], y: [0, 150], steg: 10, stegY: 50, xnavn: "V (cm³)", ynavn: "m (g)", f: [{ f: x => 2.7 * x, farge: "bla", fra: 0, til: 50, navn: "A" }, { f: x => .9 * x, farge: "rod", fra: 0, til: 50, navn: "B" }] })
});
lag({
  id: "nf8-tetthet", kap: "Stoffene rundt oss", navn: "Massetetthet", ikon: "⚖️", om: "Hvorfor flyter et skip av stål når en spiker synker?",
  forklar: () => [
    { t: "Hva veier mest: ett kilo bly eller ett kilo fjær? De veier like mye, for et kilo er et kilo. Men blyklumpen får plass i hånda, og fjærene fyller en hel sekk. Bly har mye masse på liten plass. Det kaller vi høy **massetetthet**." },
    { t: "Massetetthet sier **hvor mye masse det er i hver enhet av volumet**. Vi regner den ut ved å dele massen på volumet. Tegnet er den greske bokstaven $\\rho$ (uttales «ro»).\n\n$\\rho = \\frac{m}{V}$\n\nEnheten er gram per kubikkcentimeter, g/cm³. Her ser du noen tall:", f: F.tabell([["Stoff", "g/cm³"], ["kork", "0,2"], ["is", "0,92"], ["vann", "1"], ["aluminium", "2,7"], ["jern", "7,9"], ["gull", "19,3"]]) },
    { t: "Eksempel: En kloss veier 54 g og er 20 cm³.\n\n$\\rho = \\frac{54\\text{ g}}{20\\text{ cm³}}$ = 2,7 g/cm³\n\nTabellen forteller at det kan være aluminium. Massetettheten er et **kjennetegn** på stoffet. En liten bit og en stor bit aluminium har samme massetetthet, for både masse og volum blir større." },
    { t: "En kloss kan du måle med linjal. Men hva er volumet av en kronglete stein? Senk den ned i vann! Vannet stiger like mye som steinen tar plass. Her steg det fra 40 til 58 mL. Volumet er 18 mL = 18 cm³.", f: rad([[F.avles({ maks: 100, v: 40, tall: 10, del: 1 }), "før"], [F.avles({ maks: 100, v: 58, tall: 10, del: 1 }), "med steinen"]], 130) },
    { t: "Væsker som ikke blander seg, legger seg i lag etter massetetthet. Trykk på lagene og tingene, og se på tallene. Hvorfor stopper drua midt i glasset?", f: F.bilde("tetthet", { utforsk: true }) },
    { t: "Regelen er enkel: En ting **flyter** når den har mindre massetetthet enn væska, og **synker** når den har større.\n\nPrøv selv: Vann har 1000 kg/m³, som er det samme som 1 g/cm³. Still klossen på 500. Hvor mye er under vann? Gjør så klossen **større**, og se om det endrer noe.", f: F.sim("oppdrift", { rho: 800, V: 3, vaeske: "vann" }) },
    { t: "La du merke til det? Volumet har ingen betydning for om klossen flyter. **Store og tunge ting synker ikke fordi de er tunge.** En trestokk på 200 kg flyter, og en spiker på 5 g synker. Det er forholdet mellom masse og volum som avgjør." },
    { t: "Hvordan kan da et skip av stål flyte? Skipet er ikke massivt. Det er fullt av luft. Massen til hele skipet delt på volumet av hele skroget blir mindre enn 1 g/cm³. Får det hull og fylles med vann, øker massetettheten, og det synker." },
    { t: "Vann er et merkelig stoff: Isen har **lavere** massetetthet enn vannet. Derfor flyter isen, og fisken kan leve under den hele vinteren. Nesten alle andre stoffer er tettest når de er faste.\n\n**Husk:** $\\rho = \\frac{m}{V}$. Mindre enn væska flyter, større synker." }
  ],
  V: { Q: 3.4, S: .8 }, X: [[3, 1, 5, tettQ], [1.6, 1, 5, flytQ]],
  B: `1 # masse # hvor mye stoff det er i en ting, målt i gram eller kilogram
1 # volum # hvor mye plass en ting tar
1 # massetetthet # hvor mye masse det er i hver kubikkcentimeter
2 # å flyte # skjer når tingen har mindre massetetthet enn væska
2 # å synke # skjer når tingen har større massetetthet enn væska
3 # oppdrift # krafta fra væska som skyver en ting oppover
3 # å fortrenge # å skyve unna, slik en stein gjør med vann`,
  K: `1 # Sorter fra **lavest** til **høyest** massetetthet. # kork|is|vann|aluminium|gull # Kork flyter høyt på vannet, is flyter så vidt, og metallene synker.
2 # Væskene helles forsiktig i samme glass. Sorter fra **øverst** til **nederst**. # rødsprit (0,81)|matolje (0,92)|vann (1,00)|honning (1,42) # Den med lavest massetetthet havner øverst.
2 # Hvordan finner du massetettheten til en stein? # Vei steinen|Fyll vann i en målesylinder og les av|Senk steinen ned i vannet|Les av på nytt og finn hvor mye vannet steg|Del massen på volumet # Vei steinen mens den er tørr.
3 # Klossene er like store. Sorter fra **lettest** til **tyngst**. # granved|is|glass|jern|bly # Når volumet er likt, veier den mest som har høyest massetetthet.
4 # Klumpene veier like mye. Sorter fra **minst** til **størst** volum. # gull|sølv|jern|aluminium|kork # Høy massetetthet betyr at massen får plass på et lite volum.`,
  Y: `1 # Massetetthet er [masse|volum] delt på [volum|masse]. # $\\rho = \\frac{m}{V}$
2 # En ting flyter når den har [mindre|større] massetetthet enn væska. Den synker når den har [større|mindre]. # Sammenlign alltid med væska.
3 # Halvparten av en jernkloss har [halv|samme|dobbel] masse og [samme|halv|dobbel] massetetthet som hele klossen. # Både masse og volum blir halvert, så forholdet er det samme.
4 # Når vann fryser, blir volumet [større|mindre] og massen [den samme|større|mindre]. Da blir massetettheten [mindre|større]. # Derfor flyter is, og derfor kan rør sprekke om vinteren.
5 # I saltvann ligger du [høyere|lavere] enn i ferskvann, fordi saltvann har [større|mindre] massetetthet. # I Dødehavet, som er svært salt, kan man ligge og flyte uten å svømme.`,
  P: `1 # To biter av samme stoff har samme massetetthet. # En stor bit jern har høyere massetetthet enn en liten.
1 # Is flyter på vann. # Is synker i vann fordi den er fast.
2 # En tung ting kan flyte. # Alle tunge ting synker.
2 # 1 cm³ gull veier mer enn 1 cm³ jern. # Et kilo gull veier mer enn et kilo jern.
3 # Et skip av stål flyter fordi hele skipet med lufta har lav massetetthet. # Et skip av stål flyter fordi stål er lettere enn vann.
3 # En ting kan flyte i saltvann og synke i ferskvann. # Hvis noe synker i ferskvann, synker det i alle væsker.
4 # 1 g/cm³ er det samme som 1000 kg/m³. # 1 g/cm³ er det samme som 1 kg/m³.
4 # Varm luft har lavere massetetthet enn kald luft. # Luft har ingen masse, og derfor ingen massetetthet.
5 # Dykker en ubåt, tar den inn vann så massen øker. # En ubåt dykker ved å gjøre seg mindre.`,
  S: [{ n: [1, 3], sp: "Flyter eller synker tingen i vann?", k: ["Flyter", "Synker"], t: `0 # kork (0,2 g/cm³) # Mindre enn 1.
0 # isbit (0,92 g/cm³) # Så vidt mindre enn 1.
0 # granved (0,45 g/cm³) # Mindre enn 1.
0 # stearinlys (0,9 g/cm³) # Mindre enn 1.
0 # isopor (0,03 g/cm³) # Mye mindre enn 1.
1 # glasskule (2,5 g/cm³) # Større enn 1.
1 # nøkkel av jern (7,9 g/cm³) # Mye større enn 1.
1 # aluminiumsbit (2,7 g/cm³) # Større enn 1.
1 # druer (1,1 g/cm³) # Litt større enn 1.
1 # gullring (19,3 g/cm³) # Mye større enn 1.`, hint: "Vann har 1 g/cm³." },
  { n: [3, 5], sp: "Hva skjer med massetettheten til tingen?", k: ["Blir større", "Er den samme", "Blir mindre"], t: `0 # Du klemmer en svamp sammen. # Samme masse på mindre plass.
0 # En båt fylles med vann. # Mer masse i det samme volumet.
0 # Lufta i en sykkelpumpe presses sammen. # Samme masse, mindre volum.
0 # Luft blir avkjølt, mens trykket er det samme. # Lufta trekker seg sammen.
1 # Du deler en ost i to like biter. # Både masse og volum blir halvert.
1 # Du smelter to gullringer til én stor. # Det er samme stoff.
1 # Du heller halve vannet ut av et glass. # Vannet som er igjen, er det samme stoffet.
2 # Vannet fryser til is. # Volumet øker, massen er den samme.
2 # Lufta i en varmluftsballong varmes opp. # Lufta utvider seg, og noe går ut.
2 # Brøddeigen hever. # Gassbobler gjør den større uten at massen øker.`, hint: "Tenk på massen og volumet hver for seg." }],
  I: [{ b: "tetthet", n: [1, 4], ei: { mutter: "honning", isbit: "olje vann" }, d: `1 # rodsprit # rødspriten # er øverst fordi den har lavest massetetthet av væskene
1 # honning # honningen # er nederst fordi den har høyest massetetthet av væskene
2 # olje # oljen # legger seg oppå vannet, men under rødspriten
2 # vann # vannet # ligger rett under oljen og har 1 g/cm³
2 # kork # korken # flyter helt øverst med 0,2 g/cm³
3 # drue # drua # synker i vannet, men flyter på honningen
3 # mutter # mutteren av stål # synker gjennom alle lagene
4 # isbit # plastklossen # har 0,95 g/cm³ og stopper mellom oljen og vannet` }],
  Q: `1 # Hvorfor synker en liten spiker mens en stor trestokk flyter? # Jern har høyere massetetthet enn vann # Spikeren er tyngre enn stokken~Stokken veier mye mer enn spikeren.|Vann liker ikke metall|Trestokken er større, og store ting flyter # Det er ikke vekta alene, men massen i forhold til volumet som avgjør. # Sammenlign like store biter av jern og tre.
1 # Hvilke to ting må du måle for å finne massetettheten? # masse og volum # lengde og tid|masse og temperatur|volum og farge # Massetetthet er masse delt på volum. # Se på enheten: gram per kubikkcentimeter.
1 # Hvilken enhet hører til massetetthet? # g/cm³ # cm³|g|cm/s # Den sier hvor mange gram det er i hver kubikkcentimeter. # Enheten må ha både masse og volum.
1 # To like store klosser veier 20 g og 80 g. Hvilken har høyest massetetthet? # Den på 80 g # Den på 20 g|De har lik massetetthet|Det kan man ikke vite # Når volumet er likt, har den tyngste høyest massetetthet. # De tar like stor plass. Hvem har mest masse på den plassen?
2 # Hvilke to klosser kan være laget av samme stoff? # A og C # A og B~De veier like mye, men B er mye mindre.|B og D|C og D # A: 60 : 100 = 0,6. C: 120 : 200 = 0,6. De andre er 1,2 og 3. # Regn ut massetettheten til alle fire. # klosser
2 # Hvilken kloss har høyest massetetthet? # D # A|B|C~C er tyngst, men den er også størst. # D: 90 g : 30 cm³ = 3 g/cm³. De andre er 0,6, 1,2 og 0,6. # Del massen på volumet for hver kloss. # klosser
2 # Et egg synker i ferskvann, men flyter i svært salt vann. Hva har endret seg? # massetettheten til vannet # massetettheten til egget|massen til egget|volumet av egget # Saltet gjør vannet tettere, og til slutt er det tettere enn egget. # Hva ble det tilsatt noe i?
2 # Hva slags væske er øverst hvis du heller sammen vann og matolje? # matolje, for den har lavest massetetthet # vann, for det er mest av det|matolje, for den er tykkest|vann, for det har lavest massetetthet # Olje har 0,92 g/cm³ og vann 1,00 g/cm³. # Hvilken har det minste tallet?
3 # En elev sier: «Olje er tykkere enn vann, så olje må synke.» Hva er feil? # Tykk og tett er ikke det samme # Olje er tynnere enn vann|Olje synker i vann etter en stund|Olje og vann har lik massetetthet # Hvor lett noe renner, sier ikke noe om massetettheten. Olje renner tregt, men har bare 0,92 g/cm³. # Hva flyter på en suppe?
3 # Linja A i grafen viser et stoff med 27 g i 10 cm³. Hvilket stoff kan det være? # aluminium (2,7 g/cm³) # is (0,92 g/cm³)|jern (7,9 g/cm³)|gull (19,3 g/cm³) # 27 g : 10 cm³ = 2,7 g/cm³. # Del massen på volumet i ett av punktene på linja. # mvgraf
3 # Hva forteller det at linja A er brattere enn linja B? # A har høyest massetetthet # A har størst volum|B er tyngst når volumet er likt|A er varmere enn B # For det samme volumet har A mer masse. Brattere linje betyr høyere massetetthet. # Les av massen til A og B ved 40 cm³. # mvgraf
3 # Skipet flyter helt til det får et hull. Hvorfor synker det da? # Vann erstatter lufta, så massetettheten øker # Skroget blir tyngre fordi stålet trekker vann|Hullet gjør at oppdrifta trekker nedover|Vannet rundt skipet blir lettere # Når lufta i skroget byttes ut med vann, øker massen mens volumet er det samme. # Hva var inne i skroget før?
3 # Hvorfor er det bra for livet i en innsjø at is har lavere massetetthet enn vann? # Isen flyter, og fisken kan leve under # Isen synker og varmer bunnen|Isen gir fisken mat|Isen gjør vannet saltere # Hvis is sank, kunne innsjøen fryse helt til fra bunnen. # Hvor ligger isen om vinteren?
4 # En ring veier 38,6 g og har volumet 4 cm³. Er den av rent gull (19,3 g/cm³)? # Nei, den har bare 9,65 g/cm³ # Ja, for 38,6 er to ganger 19,3~Da måtte volumet vært 2 cm³.|Ja, for den er tung|Nei, den veier for mye # 38,6 g : 4 cm³ = 9,65 g/cm³. Rent gull med dette volumet ville veid 77,2 g. # Regn ut massetettheten.
4 # Et rom er 50 m³. Luft har omtrent 1,2 kg/m³. Omtrent hvor mye veier lufta i rommet? # 60 kg # 0 kg, luft veier ikke noe~Luft har masse. Det merker du når det blåser.|1,2 kg|600 kg # m = ρ · V = 1,2 · 50 = 60 kg. Det er like mye som et menneske! # Gang massetettheten med volumet.
4 # Hvor stor del av et isfjell er under vann når isen har 0,92 g/cm³ og vi regner sjøvannet som 1,02 g/cm³? # omtrent 90 % # omtrent 10 %~Det er den delen du ser.|omtrent 50 %|omtrent 25 % # 0,92 : 1,02 ≈ 0,90. Derfor er isfjell så farlige for skip. # Klossen med 500 kg/m³ lå halvveis nede. Hva med en som nesten er like tett som vannet?
4 # Du måler massen til en stein etter at den har vært i målesylinderen. Hva kan gå galt? # Vann på steinen gjør massen for stor # Steinen er blitt mindre i vannet|Volumet blir null|Vekta viser milliliter # Vei den tørr først. Ellers blir massetettheten for høy. # Hva følger med steinen opp?
5 # En krone skal være av gull. Arkimedes senket den i vann. Hva ville avsløre at noe av gullet var byttet ut med like mange gram sølv? # Den skyver unna mer vann enn like mye gull # Den skyver unna mindre vann enn like mye gull|Den flyter på vannet|Den løser seg i vannet # Sølv har lavere massetetthet. Like mange gram sølv tar større plass, så vannet stiger mer. # Hva tar størst plass: 100 g gull eller 100 g sølv?
5 # En ballong med helium stiger. Hva må være sant? # Ballong og helium har til sammen lavere massetetthet enn lufta # Helium har ingen masse|Ballongen veier mer enn lufta rundt|Tyngdekrafta virker ikke på helium # Det er det samme som en kork i vann, bare at «væska» er luft. # Sammenlign med noe som flyter i vann.
5 # En kloss flyter med 60 % under vann. Så legges den i matolje (0,92 g/cm³). Hva skjer? # Den ligger dypere enn i vann # Den ligger høyere enn i vann|Den ligger akkurat likt|Den synker til bunnen~Klossen har 0,6 g/cm³, og oljen har 0,92. # Olje er mindre tett, så klossen må skyve unna mer for å bli båret: 0,6 : 0,92 ≈ 65 %. # Hvilken væske bærer best?
5 # To biter jern er sveiset sammen med et hulrom fullt av luft inni. Målingen gir 6,5 g/cm³. Hva forteller det? # Gjennomsnittet for hele biten # Jernet er blitt et annet stoff|Luft har 6,5 g/cm³|Målingen må være feil, for jern har 7,9 # Massen er nesten bare jern, men volumet er større på grunn av hulrommet. # Hva er med i volumet, men veier nesten ingenting?`,
  rask: (r, n) => { const rho = r.av([2, 3, 4, 5, 8]), V = r.av([2, 3, 5, 10]); return { q: `${rho * V} g og ${V} cm³ = ? g/cm³`, svar: String(rho), feil: [...new Set([rho * V * V, V + rho, rho + 1, rho * 10, rho - 1])].filter(x => x !== rho).slice(0, 3).map(String) }; }
});

/* ============================== RENE STOFFER OG BLANDINGER ============================== */
const SKILLE = R(`sand og vann # filtrering # sandkornene er for store til å gå gjennom filteret
salt og vann, når du vil ha saltet # inndamping # vannet fordamper, og saltet blir igjen
salt og vann, når du vil ha rent vann # destillasjon # vannet fordamper og blir til væske igjen i kjøleren
jernspon og sand # magnet # jern er magnetisk, men sand er det ikke
fargestoffene i en sort tusj # kromatografi # fargestoffene følger væska ulikt langt oppover papiret
matolje og vann # skilletrakt # væskene blander seg ikke, og den tetteste tappes ut nederst
kaffegrut og kaffe # filtrering # gruten er for grov til å gå gjennom filteret
alkohol og vann # destillasjon # alkohol koker ved 78 °C og vann ved 100 °C
fargestoffene i grønne blader # kromatografi # fargestoffene fester seg ulikt til papiret
råolje, som har mange stoffer med ulikt kokepunkt # destillasjon # stoffene koker over ved ulike temperaturer
spiker og sagflis # magnet # spikeren er av jern og er magnetisk
sukker og vann, når du vil ha sukkeret # inndamping # vannet fordamper, og sukkeret blir igjen`).map(([hva, m, h]) => ({ hva, m, h }));
const METODER = ["filtrering", "inndamping", "destillasjon", "magnet", "kromatografi", "skilletrakt"];
const skilleQ = (r, n) => {
  const x = r.av(SKILLE), v = r.hel(1, n < 3 ? 1 : 3), feil = r.trekk(METODER.filter(m => m !== x.m && !(x.m === "inndamping" && m === "destillasjon")), 3);
  if (v < 3) return { type: "valg", sp: `Hvilken metode passer best til å skille **${x.hva}**?`, svar: stor1(x.m), feil: feil.map(stor1), losning: `**${stor1(x.m)}:** ${x.h}.`, hint: "Hvilken egenskap skiller stoffene fra hverandre: størrelse, kokepunkt, magnetisme eller noe annet?" };
  const andre = r.trekk(SKILLE.filter(y => y.m !== x.m && y.h !== x.h && !(/damp|dest/.test(x.m) && /damp|dest/.test(y.m))), 3); return { type: "valg", sp: `Du skal skille ${x.hva.replace("når du vil", "og du vil")}. Hvorfor virker **${x.m}**?`, svar: stor1(x.h), feil: [...new Set(andre.map(y => stor1(y.h)))], losning: `**${stor1(x.m)}:** ${x.h}. Alle metodene bruker en egenskap som er ulik for stoffene.`, hint: "Hvilken egenskap er det metoden bruker?" };
};
/* Partikkelbokser: hva slags stoff er det? */
const BOKSER = [["grunnstoff", { O2: 6 }, "Alle partiklene er like, og hver har bare én slags atomer."], ["grunnstoff", { He: 9 }, "Bare én slags atomer, som svever hver for seg."], ["grunnstoff", { N2: 6 }, "Alle er like, med to atomer av samme slag."], ["grunnstoff", { H2: 7 }, "Alle er like, med to atomer av samme slag."], ["forbindelse", { H2O: 6 }, "Alle molekylene er like, men hvert av dem har to slags atomer."], ["forbindelse", { CO2: 6 }, "Alle molekylene er like, men hvert av dem har to slags atomer."], ["forbindelse", { NH3: 6 }, "Alle molekylene er like, men hvert av dem har to slags atomer."], ["forbindelse", { CH4: 5 }, "Alle molekylene er like, men hvert av dem har to slags atomer."], ["blanding", { N2: 5, O2: 2 }, "Det er to slags molekyler om hverandre, som ikke henger sammen."], ["blanding", { He: 4, Ne: 4 }, "Det er to slags atomer om hverandre, som ikke henger sammen."], ["blanding", { H2O: 4, CO2: 3 }, "Det er to slags molekyler om hverandre."], ["blanding", { O2: 4, CO2: 3 }, "Det er to slags molekyler om hverandre."], ["blanding", { H2: 4, O2: 3 }, "Det er to slags molekyler om hverandre. De har ikke reagert med hverandre."]];
const BOKSNAVN = { grunnstoff: "Et rent grunnstoff", forbindelse: "En ren kjemisk forbindelse", blanding: "En blanding" };
const boksQ = (r, n) => {
  const [slag, inn, hv] = r.av(BOKSER), b = (x, w) => F.partikkelboks(x, { b: w, fro: r.hel(1, 40) });
  if (n < 4 || r.sjanse(.5)) return { type: "valg", sp: "Boksen viser partikler, sterkt forstørret. Hver farge er én slags atom. Hva er det i boksen?", fig: b(inn, 190), valg: Object.values(BOKSNAVN), svar: BOKSNAVN[slag], losning: `${hv} Derfor er det **${liten1(BOKSNAVN[slag])}**.`, hint: "Er alle partiklene like? Har hver partikkel én eller flere farger?" };
  const rest = ["grunnstoff", "forbindelse", "blanding"].filter(x => x !== slag), [svar, ...feil] = [inn, ...r.trekk(BOKSER.filter(x => x[0] === rest[0]), 1).map(x => x[1]), ...r.trekk(BOKSER.filter(x => x[0] === rest[1]), 2).map(x => x[1])].map(x => ({ f: b(x, 130) }));
  return { type: "valg", sp: `Hvilken boks viser **${liten1(BOKSNAVN[slag])}**?`, svar, feil, losning: hv, hint: "En blanding har partikler av ulike slag. I en kjemisk forbindelse er alle partiklene like, men de har flere slags atomer." };
};
const konsQ = (r, n) => {
  const [st, vs] = r.av([["salt", "vann"], ["sukker", "vann"], ["sukker", "saft"]]), V = r.av(n < 4 ? [2, 3, 4, 5] : [.5, .2, .25, 1.5, 2.5]), c = r.av([10, 20, 30, 40, 50, 60, 80, 100, 120]), m = runde(c * V, 1), v = n < 4 ? r.hel(1, 2) : r.hel(1, 3);
  if (v === 1) return { type: "tall", sp: `Du løser **${tall(m)} g ${st}** i vann, så du får **${tall(V)} L** løsning. Hva er konsentrasjonen?`, svar: c, enhet: "g/L", losning: `$c = \\frac{m}{V} = \\frac{${tall(m)}\\text{ g}}{${tall(V)}\\text{ L}}$ = **${c} g/L**`, hint: "Hvor mange gram er det i hver liter?" };
  if (v === 2) return { type: "tall", sp: `En løsning har **${c} g ${st} per liter**. Hvor mye ${st} er det i **${tall(V)} L**?`, svar: m, enhet: "g", losning: `${c} g/L · ${tall(V)} L = **${tall(m)} g**`, hint: "Hvor mye er det i én liter? Gang med antall liter." };
  return { type: "tall", sp: `Havvann har omtrent **35 g salt per liter**. Hvor mye salt blir igjen når **${tall(V * 4)} L** havvann er dampet inn?`, svar: runde(35 * V * 4, 1), enhet: "g", losning: `35 g/L · ${tall(V * 4)} L = **${tall(runde(35 * V * 4, 1))} g**. Bare vannet fordamper, så alt saltet blir igjen.`, hint: "Saltet fordamper ikke. Gang konsentrasjonen med volumet." };
};
Object.assign(FIG, {
  kromspor: () => F.bilde("kromatografi", { spor: "start" }),
  smelt: () => F.graf({ x: [0, 12], y: [0, 120], steg: 2, stegY: 20, xnavn: "tid (min)", ynavn: "°C", f: [{ f: x => x < 6 ? 20 + x * 80 / 6 : 100, farge: "bla", fra: 0, til: 12, navn: "A" }, { f: x => x < 6 ? 20 + x * 81 / 6 : 101 + (x - 6) * .9, farge: "rod", fra: 0, til: 12 }] }),
  loselig: () => F.tabell([["Temperatur", "Salt i 100 g vann", "Sukker i 100 g vann"], ["0 °C", "36 g", "179 g"], ["20 °C", "36 g", "204 g"], ["60 °C", "37 g", "287 g"], ["80 °C", "38 g", "362 g"]])
});
lag({
  id: "nf8-blandinger", kap: "Stoffene rundt oss", navn: "Rene stoffer og blandinger", ikon: "🧂", om: "Hva er bundet sammen, og hva ligger bare om hverandre?",
  forklar: () => [
    { t: "På melkekartongen kan det stå at melka er «ren». For en kjemiker er melk alt annet enn ren! Den inneholder vann, fett, sukker og proteiner om hverandre. Et **rent stoff** består av bare én slags partikler hele veien. Melk er en **blanding**." },
    { t: "Det finnes to slags rene stoffer. Et **grunnstoff** har bare én slags atomer. En **kjemisk forbindelse** har flere slags atomer som er bundet sammen i et fast forhold. Vann er H₂O: alltid to hydrogenatomer og ett oksygenatom. Trykk på de tre delene og sammenlign.", f: F.bilde("rentstoff", { utforsk: true }) },
    { t: "En vanlig misforståelse: «Vann er en blanding av hydrogen og oksygen.» Nei! I den første boksen er de to gassene blandet. Den blandingen kan eksplodere. I den andre har de **reagert** og blitt til vann, et helt nytt stoff med helt andre egenskaper.", f: rad([[F.partikkelboks({ H2: 6, O2: 3 }, { b: 150, fro: 3 }), "blanding"], [F.partikkelboks({ H2O: 6 }, { b: 150, fro: 5 }), "forbindelse"]], 150) },
    { t: "Blandinger kan se svært ulike ut. En **homogen** blanding er lik overalt, og du ser ikke delene. Saft og vann er et eksempel. I en **heterogen** blanding kan du se delene eller lagene, som i olje og vann.", f: F.bilde("blanding", { utforsk: true }) },
    { t: "Hvor blir saltet av når det løses i vann? Det forsvinner ikke. Partiklene i saltet skilles fra hverandre og fordeler seg mellom vannmolekylene. Derfor smaker vannet salt overalt, og derfor veier løsningen like mye som vannet og saltet til sammen. Vannet er **løsemiddelet**.", f: F.bilde("losning", { utforsk: true }) },
    { t: "**Konsentrasjonen** sier hvor mye stoff det er løst i hver liter:\n\n$c = \\frac{m}{V}$\n\nHavvann har omtrent 35 g salt per liter. Når vannet ikke klarer å løse mer, er løsningen **mettet**. Heller du mer salt oppi, blir det liggende på bunnen." },
    { t: "I en blanding er stoffene ikke bundet til hverandre. Derfor kan de skilles med enkle metoder. Trikset er alltid det samme: **Finn en egenskap som er ulik.** Er kornene store? Filtrer. Er det ene magnetisk? Bruk magnet. Legger væskene seg i to lag, som olje og vann? Bruk en **skilletrakt** med kran nederst, og tapp ut den tetteste først.", f: F.bilde("filtrering", { utforsk: true }) },
    { t: "Saltvann nytter det ikke å filtrere, for de løste partiklene er for små. Vil du ha **saltet**, lar du vannet fordampe. Det heter **inndamping**. Vil du ha **vannet**, bruker vi **destillasjon**: Vannet koker, dampen går gjennom en kjøler og blir til væske igjen. Følg veien fra kolben til begeret.", f: F.bilde("destillasjon", { utforsk: true }) },
    { t: "Er sort tusj virkelig sort? Med **kromatografi** ser du at den ofte er en blanding av flere farger. Dette kan du prøve hjemme med et kaffefilter, en vannløselig tusj og litt vann.\n\n**Husk:** Rent stoff: én slags partikler. Blanding: flere slags, som kan skilles.", f: F.bilde("kromatografi", { utforsk: true }) }
  ],
  V: { Q: 3.4, I: 1.4 }, X: [[1.8, 1, 5, skilleQ], [1.6, 1, 5, boksQ], [1, 2, 5, konsQ]],
  B: `1 # grunnstoff # et stoff med bare én slags atomer
1 # kjemisk forbindelse # ulike atomer som er bundet sammen i et fast forhold
1 # blanding # flere stoffer om hverandre som ikke er bundet sammen
2 # homogen # lik overalt, så du ikke ser delene
2 # heterogen # har deler eller lag som du kan se
2 # løsemiddel # stoffet det er mest av, og som løser det andre
3 # mettet # har løst så mye stoff som det går an
3 # konsentrasjon # hvor mye stoff som er løst i hver liter
3 # filtrat # væska som har gått gjennom filteret
4 # destillat # væska som er kokt over og blitt til væske igjen`,
  K: `1 # Du skal skille sand og vann. # Brette filterpapiret og legge det i trakten|Helle blandingen forsiktig i|La vannet renne gjennom|Løfte ut papiret med sanden på # Papiret må ligge der før du heller.
2 # Hva skjer med vannet i en destillasjon? # Vannet koker i kolben|Dampen stiger opp og går inn i kjøleren|Dampen blir kald og blir til væske|Dråpene renner ned i begeret # Fordampe, kondensere og samle opp.
3 # Du har en blanding av sand, salt og jernspon. Du vil ha alle tre hver for seg. # Dra ut jernsponene med en magnet|Hell vann på resten og rør, så saltet løser seg|Filtrer, så sanden blir igjen i papiret|Damp inn vannet, så saltet kommer fram # Magneten først, mens alt er tørt.
3 # Sorter fra **lavest** til **høyest** konsentrasjon. # 10 g salt i 2 L|10 g salt i 1 L|30 g salt i 2 L|40 g salt i 1 L # I g/L: 5, 10, 15 og 40.
4 # Sorter fra **lavest** til **høyest** konsentrasjon. # 5 g i 1 L|5 g i 0,5 L|30 g i 1,5 L|20 g i 0,5 L # I g/L: 5, 10, 20 og 40.
5 # Slik kan et anlegg lage drikkevann av havvann ved å koke det. # Havvannet blir silt for tang og sand|Vannet blir varmet til det koker|Dampen blir ledet bort og kjølt ned|Det rene vannet blir samlet i en tank|Litt mineraler blir tilsatt, så det smaker bedre # Saltet blir igjen der vannet koker.`,
  Y: `1 # Luft er en [blanding|forbindelse] av [flere gasser|bare oksygen]. # Mest nitrogen, så oksygen, og litt av mange andre.
2 # Når salt løses i vann, blir massen til løsningen [lik summen av|mindre enn summen av|større enn summen av] vannet og saltet. # Ingenting blir borte.
3 # I kromatografi kommer stoffene som løser seg [godt|dårlig] i væska, og fester seg [dårlig|godt] til papiret, lengst. # De som fester seg godt, blir hengende igjen.
4 # Et rent stoff [koker ved én bestemt temperatur|koker ved mange temperaturer]. En blanding kan begynne å koke ved én temperatur, og temperaturen [stiger videre|står stille|synker til null] mens den koker. # Slik kan en kjemiker sjekke om stoffet er rent.
5 # Når saltvann destilleres, blir konsentrasjonen av salt i kolben [høyere|lavere] etter hvert, fordi [vannet|saltet] forsvinner derfra. # Samme mengde salt i stadig mindre vann.`,
  P: `1 # Vann er en kjemisk forbindelse. # Vann er en blanding av hydrogen og oksygen.
1 # Salt som er løst i vann, finnes fortsatt. # Når salt løses i vann, forsvinner det.
2 # Stoffene i en blanding kan ha ulike mengdeforhold. # I alle blandinger er det like mye av hvert stoff.
2 # Et filter kan ikke fjerne salt som er løst i vannet. # Med et tett nok kaffefilter får du ferskvann av sjøvann.
3 # Destillasjon bruker at stoffer har ulikt kokepunkt. # Destillasjon bruker at stoffer har ulik farge.
3 # Gull på 14 karat er en blanding av gull og andre metaller. # Alt som er av metall, er et grunnstoff.
4 # I en kjemisk forbindelse er forholdet mellom atomene alltid det samme. # Et vannmolekyl kan ha ett eller to oksygenatomer.
4 # En homogen blanding kan være i gassform. # Bare væsker kan være homogene blandinger.
5 # Uttrykket «naturlig» sier ikke om et stoff er rent i kjemien. # «Rent» i en reklame betyr det samme som «rent stoff» i kjemien.`,
  S: [{ n: [1, 3], sp: "Rent stoff eller blanding?", k: ["Rent stoff", "Blanding"], t: `0 # helium # Et grunnstoff.
0 # destillert vann # Bare H₂O.
0 # kobber # Et grunnstoff.
0 # oksygen # Et grunnstoff.
0 # karbondioksid # En kjemisk forbindelse.
0 # sukker # En kjemisk forbindelse.
1 # havvann # Vann, salt og mye annet.
1 # luft # Nitrogen, oksygen og andre gasser.
1 # melk # Vann, fett, sukker og proteiner.
1 # brus # Vann, sukker, smak og karbondioksid.
1 # jord # Sand, leire, planterester og vann.
1 # stål # Jern med litt karbon og ofte andre metaller.`, hint: "Består det av bare én slags partikler?" },
  { n: [2, 4], sp: "Grunnstoff, forbindelse eller blanding?", k: ["Grunnstoff", "Forbindelse", "Blanding"], t: `0 # gull (Au) # Bare gullatomer.
0 # nitrogen (N₂) # Bare nitrogenatomer, to og to.
0 # jern (Fe) # Bare jernatomer.
0 # karbon (C) # Bare karbonatomer.
1 # vann (H₂O) # To slags atomer bundet sammen.
1 # karbondioksid (CO₂) # To slags atomer bundet sammen.
1 # bordsalt (NaCl) # Natrium og klor bundet sammen.
1 # metan (CH₄) # Karbon og hydrogen bundet sammen.
2 # appelsinjuice # Vann, sukker, syrer og fruktkjøtt.
2 # saltvann # Salt løst i vann.
2 # messing # Kobber og sink blandet sammen.
2 # suppe # Mange stoffer om hverandre.`, hint: "Se på formelen: Er det én slags bokstav eller flere? Har det ingen formel, er det gjerne en blanding." },
  { n: [2, 5], sp: "Homogen eller heterogen blanding?", k: ["Homogen", "Heterogen"], t: `0 # sukker løst i vann # Du kan ikke se sukkeret.
0 # ren, tørr luft # Gassene er helt blandet.
0 # eddik # Eddiksyre løst i vann.
0 # messing # Metallene er jevnt fordelt.
1 # grønnsakssuppe # Du ser bitene.
1 # olje og vann # Du ser to lag.
1 # granitt # Du ser korn i ulike farger.
1 # müsli # Du kan plukke ut bitene.
1 # sand i vann # Sanden synker til bunns.`, hint: "Kan du se delene hver for seg?" }],
  I: [{ b: "filtrering", n: [1, 3], uten: { trakt: "filterpapir rest", filterpapir: "rest" }, ei: { trakt: "filterpapir rest", filterpapir: "rest" }, d: `1 # filterpapir # filterpapiret # har bittesmå hull som bare vannet kommer gjennom
1 # trakt # trakten # holder papiret og leder væska ned
2 # filtrat # filtratet # er væska som har gått gjennom papiret
2 # rest # resten # er det faste stoffet som ligger igjen i papiret
2 # glasstav # glasstaven # leder væska, så det ikke spruter` }, { b: "destillasjon", n: [2, 5], d: `2 # kolbe # rundkolben # er der blandingen koker
2 # termometer # termometeret # viser hvor varm dampen er
3 # kjoler # kjøleren # gjør dampen til væske igjen
3 # destillat # destillatet # er den rene væska som er samlet opp
4 # inn # stedet der kjølevannet går inn # er nederst, så hele kjøleren blir fylt
4 # ut # stedet der kjølevannet går ut # er øverst, der vannet er blitt varmere` }, { b: "kromatografi", n: [2, 5], d: `2 # start # startstreken # er tegnet med blyant, som ikke løser seg
2 # farger # fargestoffene # har skilt lag på vei oppover papiret
3 # front # væskefronten # viser hvor langt væska har kommet
3 # vaske # løpevæska # trekker opp i papiret og tar med seg stoffene` }, { b: "inndamping", n: [2, 4], d: `2 # salt # saltkrystallene # blir igjen når vannet er borte
2 # vanndamp # vanndampen # går ut i lufta
2 # losning # saltvannet # blir saltere og saltere mens det varmes` }],
  Q: `1 # Hva er forskjellen på et rent stoff og en blanding? # Et rent stoff har bare én slags partikler # Et rent stoff er alltid hvitt|En blanding er alltid flytende|En blanding er alltid farlig # Rene stoffer kan være både grunnstoffer og forbindelser, men alle partiklene er like. # Tenk på partiklene.
1 # Du rører salt i vann til du ikke ser det lenger. Hva har skjedd? # Saltet har løst seg # Saltet har fordampet|Saltet har blitt til vann|Saltet har smeltet~Smelting er å bli flytende av varme. Salt smelter først ved omtrent 800 °C. # Partiklene fra saltet har fordelt seg i vannet. # Smaker vannet salt?
1 # Hva er løsemiddelet når du lager saft av sukker, smak og vann? # vannet # sukkeret|smaken|glasset # Det er vannet som løser de andre stoffene. # Hva er det mest av?
1 # Hvilken av disse er et grunnstoff? # oksygen # vann|luft|salt # Oksygen har bare oksygenatomer. Vann og salt er forbindelser, og luft er en blanding. # Hvem har bare én slags atomer?
2 # Du rører og rører, men litt av saltet blir liggende på bunnen. Hva kalles løsningen? # mettet # tynn|kondensert|destillert # Vannet klarer ikke å løse mer salt. # Det er «fullt».
2 # 20 g salt løses i 200 g vann. Hva veier løsningen? # 220 g # 200 g~Saltet blir ikke borte når det løses.|180 g|210 g # Alle partiklene er der fortsatt: 200 g + 20 g = 220 g. # Hvor har det blitt av saltet?
2 # Hvorfor tegner vi startstreken i kromatografi med **blyant**? # Blyant løser seg ikke i væska # Blyant er lettere å se|Blyant trekker fargene oppover|Blyant er billigere enn tusj # En strek av tusj ville løst seg og blandet seg med prøven. # Hva ville skjedd med en strek av tusj? # kromspor
2 # Hvordan kan du få rent **vann** fra saltvann? # destillere # filtrere~Saltet er løst og går rett gjennom filteret.|bruke magnet|vente til saltet synker # Vannet fordamper, og dampen blir samlet og kjølt til væske. # Hvilket av stoffene koker først?
2 # Hva er forskjellen på inndamping og destillasjon? # Ved destillasjon tar vi vare på dampen # Inndamping gir rent vann i et beger|Destillasjon virker bare på faste stoffer|De er det samme # Ved inndamping forsvinner vannet ut i lufta, og bare det faste stoffet blir igjen. # Hva skjer med dampen i de to metodene?
3 # Tabellen viser hvor mye som kan løses. Hva stemmer? # Sukker løser seg mye bedre i varmt vann # Salt løser seg mye bedre i varmt vann~Salt øker bare fra 36 g til 38 g.|Salt løser seg bedre enn sukker|Sukker løser seg dårligere når vannet blir varmt # Sukker øker fra 179 g til 362 g. Salt er nesten likt hele tiden. # Sammenlign øverste og nederste rad i hver kolonne. # loselig
3 # Du har 100 g vann ved 20 °C og heller i 50 g salt. Hvor mye salt blir liggende på bunnen? # 14 g # 36 g~Det er det som løser seg.|50 g|0 g # Bare 36 g kan løses. 50 g − 36 g = 14 g. # Finn hvor mye som kan løses, og trekk fra. # loselig
3 # Sort tusj ble til blått, gult og rødt på papiret. Hva viser det? # Tusjen var en blanding # Tusjen var et grunnstoff|Papiret var farget fra før|Vannet laget de nye fargene # Fargestoffene fantes i tusjen hele tiden. Papiret og vannet bare skilte dem. # Var fargene der fra før?
3 # Hvorfor kan vi ikke dele vann i hydrogen og oksygen med et filter? # Atomene er kjemisk bundet til hverandre # Hullene i filteret er for små til vann|Filteret suger opp oksygenet|Vannet er for kaldt # Et filter skiller bare partikler som ligger om hverandre. Her må selve bindingene brytes i en kjemisk reaksjon. # Er vann en blanding eller en forbindelse?
3 # Hvorfor går kjølevannet inn **nederst** i kjøleren? # Da blir hele kjøleren full av vann # Da renner destillatet raskere|Da blir dampen varmere|Da kommer vannet inn i kolben # Går det inn øverst, renner det bare rett gjennom, og det blir luftlommer. # Hva skjer om du fyller en flaske nedenfra?
4 # To væsker varmes opp. A koker ved 100 °C, og temperaturen står stille. Den røde stiger videre mens den koker. Hva er den røde? # en blanding # et rent stoff|en gass|et grunnstoff # Et rent stoff har ett fast kokepunkt. Når vannet i saltvann koker bort, blir løsningen saltere, og kokepunktet stiger. # Hva kjennetegner kokepunktet til et rent stoff? # smelt
4 # Et drikkeglass inneholder 0,25 L brus med 100 g sukker per liter. Hvor mye sukker er det i glasset? # 25 g # 100 g|400 g~Du delte. Konsentrasjonen ganges med volumet.|40 g # 100 g/L · 0,25 L = 25 g. Det er omtrent åtte sukkerbiter. # Hvor stor del av en liter er 0,25 L?
4 # Hvorfor er det lurt å filtrere før inndamping når du vil ha rent salt fra skittent saltvann? # Ellers blir sanden liggende sammen med saltet # Saltet fester seg i filteret|Vannet koker ikke når det er sand i|Da slipper du å varme vannet # Inndamping fjerner bare det som fordamper. Alt fast blir igjen. # Hva blir igjen i skåla?
4 # Det ligger et tynt lag olje på en vannpytt. Hva slags blanding er det, og hvorfor? # heterogen, fordi olja ligger i et eget lag # homogen, fordi begge er væsker|homogen, fordi olja er tynn|heterogen, fordi vann er et grunnstoff # Fargene du ser, kommer fra det tynne laget med olje på toppen. # Kan du se delene?
5 # Noen har endret et tall på en kvittering med en sort tusj som ser helt lik ut. Hvordan kan det avsløres? # Med kromatografi på begge tusjene # Ved å filtrere papiret|Med en magnet|Ved å måle temperaturen på arket # To tusjer kan se like ut, men gi ulike mønstre av farger. # Hvilken metode skiller fargestoffer?
5 # Et **rent** stoff varmes opp til det blir igjen svart karbon, og det kommer vanndamp. Hva forteller det om stoffet? # Det var en kjemisk forbindelse, ikke et grunnstoff # Det var et grunnstoff|Det inneholdt gull|Det var is # Et grunnstoff kan ikke deles i andre stoffer. Sukker oppfører seg slik. # Kan et grunnstoff bli til to andre stoffer?
5 # Vannet i en elv er grumsete, men drikkes når det er filtrert. Hvorfor kan det likevel være farlig? # Løste stoffer og små bakterier kan gå gjennom filteret # Filteret gjør vannet surt|Vannet er blitt til en ny forbindelse|Alt som er klart, er rent # Klart betyr ikke rent. Derfor blir drikkevann også desinfisert og testet. # Hva kan være for smått til å synes?
5 # Bensin og diesel lages av råolje i høye tårn. Hvorfor havner stoffene i ulik høyde? # De blir til væske ved ulik temperatur # De har ulik farge|De tyngste blir trukket opp av magneter|De har ulik smak og lukt # Tårnet er varmest nederst. Hvert stoff kondenserer der temperaturen passer med kokepunktet. # Hvilken egenskap bruker destillasjon?`,
  rask: `Vann er # en forbindelse # et grunnstoff|en blanding|et metall
Luft er # en blanding # et grunnstoff|en forbindelse|en løsning i vann
Gull er # et grunnstoff # en forbindelse|en blanding|en gass
Skiller sand og vann # filtrering # kromatografi|magnet|destillasjon
Skiller farger # kromatografi # filtrering|magnet|inndamping
Skiller jern og sand # magnet # destillasjon|skilletrakt|kromatografi
Lik overalt # homogen # heterogen|mettet|fast
Kan ikke løse mer # mettet # tynn|homogen|ren
Salt i havvann # 35 g/L # 3,5 g/L|350 g/L|1 g/L
Stoffet som løser # løsemiddel # filtrat|rest|krystall`
});

/* ============================== ATOMER ============================== */
const GST = F.grunnstoffer.slice(0, 20), skallT = s => F.atom.skall(s), nT = s => F.atom.neytroner(s);
const ISO = R(`C # karbon # 6 # 14
C # karbon # 6 # 13
Cl # klor # 17 # 37
Cl # klor # 17 # 35
U # uran # 92 # 235
U # uran # 92 # 238
K # kalium # 19 # 40
O # oksygen # 8 # 18
Fe # jern # 26 # 56
Au # gull # 79 # 197
I # jod # 53 # 127
Pb # bly # 82 # 208
N # nitrogen # 7 # 15
H # hydrogen # 1 # 3`).map(([s, navn, z, a]) => ({ s, navn, z: +z, a: +a }));
const pnT = (p, n) => `${p} proton${p === 1 ? "" : "er"} og ${n} nøytron${n === 1 ? "" : "er"}`;
const atomQ = (r, n) => {
  const g = r.av(GST.slice(n < 3 ? 2 : 0, n < 3 ? 12 : 20)), p = g.z, ny = nT(g.sym), sk = skallT(g.sym), v = n === 1 ? r.hel(1, 2) : n === 2 ? r.hel(1, 5) : n === 3 ? r.hel(3, 7) : r.hel(4, 9), fig = F.atom(g.sym, { midt: "skjul", b: 200, alt: "Et atom med elektroner i skall. Kjernen er skjult." });
  if (v === 1) return { type: "tall", sp: "Atomet er **nøytralt**. Tell elektronene. Hvor mange **protoner** er det i kjernen?", fig, svar: p, losning: `Atomet har ${p} elektroner (${sk.join(" + ")}). Et nøytralt atom har like mange protoner, altså **${p}**. Da er det ${g.navn}.`, hint: "Pluss og minus må gå opp i opp." };
  if (v === 2) { const a = r.hel(2, 8), b = a + r.hel(a > 2 ? -1 : 0, 2), pr = r.sjanse(.5); return { type: "tall", sp: `Tegningen viser en atomkjerne. De røde kulene med + er protoner, og de grå er nøytroner. ${pr ? "Hva er **atomnummeret**?" : "Hva er **massetallet**?"}`, fig: F.kjerne(a, b), svar: pr ? a : a + b, losning: pr ? `Atomnummeret er antall protoner: **${a}**.` : `Massetallet er protoner og nøytroner til sammen: ${a} + ${b} = **${a + b}**.`, hint: pr ? "Atomnummeret er antall protoner." : "Massetallet er alle partiklene i kjernen." }; }
  if (v === 3) return { type: "tall", sp: `Et atom av **${g.navn}** har **${p} protoner** og **${ny} nøytroner**. Hva er massetallet?`, svar: p + ny, losning: `Massetall = protoner + nøytroner = ${p} + ${ny} = **${p + ny}**`, hint: "Elektronene er så lette at de ikke er med i massetallet." };
  if (v === 4) { const x = r.sjanse(.6) ? r.av(ISO) : { navn: g.navn, z: p, a: p + ny }; return { type: "tall", sp: `**${stor1(x.navn)}-${x.a}** har atomnummer **${x.z}** og massetall **${x.a}**. Hvor mange nøytroner er det i kjernen?`, svar: x.a - x.z, losning: `Nøytroner = massetall − atomnummer = ${x.a} − ${x.z} = **${x.a - x.z}**`, hint: "Trekk protonene fra alle partiklene i kjernen." }; }
  if (v === 5) return { type: "tall", sp: `${stor1(g.navn)} har atomnummer **${p}**. Hvor mange elektroner har et nøytralt atom av ${g.navn} i det **ytterste** skallet?`, svar: sk[sk.length - 1], losning: [{ t: `Det innerste skallet har plass til 2 og det neste til 8. ${p} elektroner fordeles slik: ${sk.join(", ")}. Ytterst er det **${sk[sk.length - 1]}**.`, f: F.atom(g.sym, { b: 190 }) }], hint: "Fyll innenfra: først 2, så 8, så 8." };
  if (v === 6) { const andre = r.trekk(GST.filter(x => x !== g && Math.abs(x.z - p) < 5), 3); return { type: "valg", sp: `Et atom har **${p} protoner, ${ny} nøytroner og ${p} elektroner**. Hvilket grunnstoff er det?`, svar: g.navn, feil: andre.map(x => x.navn), fig: F.periodesystem({ utsnitt: "start" }), losning: `Antall protoner er atomnummeret. Grunnstoff nummer ${p} er **${g.navn}** (${g.sym}).`, hint: "Tell deg fram i periodesystemet fra hydrogen, som er nummer 1. Radene leses fra venstre." }; }
  if (v === 7) { const e = p + r.av(p > 2 ? [-2, -1, 1] : p === 2 ? [-1] : [1]), q = p - e; return { type: "valg", sp: `En partikkel har **${p} protoner** og **${e} elektroner**. Hvilken ladning har den til sammen?`, valg: ["2+", "1+", "0", "1−", "2−"], svar: q > 0 ? `${q}+` : `${-q}−`, losning: `${p} plussladninger og ${e} minusladninger. Det er ${Math.abs(q)} ${q > 0 ? "pluss" : "minus"} til overs, så ladningen er **${q > 0 ? `${q}+` : `${-q}−`}**. Et slikt ladet atom heter **ion**.`, hint: "Protonene er positive og elektronene negative. Hva er det mest av?" }; }
  if (v === 8) { const x = r.av(ISO), d = r.av([-2, -1, 1, 2].filter(k => x.a + k > x.z)); return { type: "valg", sp: `Hvilket atom er en **isotop** av ${x.navn}-${x.a} (${pnT(x.z, x.a - x.z)})?`, svar: pnT(x.z, x.a - x.z + d), feil: [pnT(x.z + 1, x.a - x.z), pnT(x.z + 1, x.a - x.z - 1 < 1 ? x.a - x.z + 2 : x.a - x.z - 1), pnT(x.z + 2, x.a - x.z + d)], losning: `Isotoper av samme grunnstoff har **like mange protoner** og ulikt antall nøytroner. Endres antall protoner, er det blitt et annet grunnstoff.`, hint: "Hva må være likt for at det fortsatt skal være samme grunnstoff?" }; }
  const a = r.av(GST.slice(2, 18)), [svar, ...feil] = [a, ...r.trekk(GST.slice(2, 18).filter(x => x !== a && skallT(x.sym).at(-1) !== skallT(a.sym).at(-1)), 3)].map(x => ({ f: F.atom(x.sym, { midt: "tall", b: 140, alt: "Et atom med protoner og nøytroner i kjernen og elektroner i skall." }) })); return { type: "valg", sp: `Hvilket atom har **${skallT(a.sym).at(-1)} elektron${skallT(a.sym).at(-1) === 1 ? "" : "er"} i det ytterste skallet**?`, svar, feil, losning: `Det er ${a.navn}, med elektronene fordelt ${skallT(a.sym).join(", ")}.`, hint: "Tell bare elektronene på den ytterste ringen." };
};
Object.assign(FIG, {
  na: () => F.atom("Na", { midt: "tall" }), modell4: () => F.bilde("modeller"),
  tab3: () => F.tabell([["Atom", "Protoner", "Nøytroner", "Elektroner"], ["A", "6", "6", "6"], ["B", "6", "8", "6"], ["C", "7", "7", "7"], ["D", "8", "8", "10"]])
});
lag({
  id: "nf8-atomer", kap: "Stoffene rundt oss", navn: "Atomet", ikon: "⚛️", om: "Se inn i det minste, og forstå hvorfor vi tegner det slik.",
  forklar: () => [
    { t: "Tenk deg at du klipper en 30 cm lang strimmel aluminiumsfolie i to, og så i to igjen. Kunne du fortsette, ville biten etter omtrent 30 klipp vært bare ett **atom** lang. Atomer er det alt er bygd av: du, lufta og stjernene. De er så små at det er plass til mer enn en million av dem på rekke over punktumet på slutten av denne setningen." },
    { t: "Atomet har tre slags partikler:\n• **Protoner** (+) i kjernen\n• **Nøytroner** (uten ladning) i kjernen\n• **Elektroner** (−) rundt kjernen\n\nTrykk på delene og les.", f: F.bilde("atomdeler", { utforsk: true }) },
    { t: "Tegningen lyver litt, for ellers fikk den ikke plass. Er atomet så stort som en fotballstadion, er kjernen som en ert på midtbanen. Resten er nesten tomt. Likevel har kjernen omtrent hele massen, for et proton veier nesten 2000 ganger så mye som et elektron." },
    { t: "**Antall protoner bestemmer hvilket grunnstoff det er.** Det kalles **atomnummeret**. Seks protoner er alltid karbon. Sju er alltid nitrogen.\n\n**Massetallet** er protoner og nøytroner til sammen. Se på natrium: 23 − 11 = 12 nøytroner.", f: F.bilde("atomnotasjon", { utforsk: true }) },
    { t: "Et vanlig atom er **nøytralt**: like mange minus som pluss. Natrium har 11 protoner og derfor 11 elektroner. Elektronene er ordnet i **skall**. Det innerste har plass til 2, og det neste til 8. Da blir det ett igjen til det tredje: 2, 8, 1.", f: F.atom("Na", { midt: "tall" }) },
    { t: "Atomer av samme grunnstoff kan ha **ulikt antall nøytroner**. De kalles **isotoper**. Trykk på de tre isotopene av hydrogen. Alle har ett proton. Hva er forskjellig?", f: F.bilde("isotoper", { utforsk: true }) },
    { t: "Ingen har sett inn i et atom med vanlig lys. Hvordan vet vi dette? Forskere har laget **modeller**, testet dem og byttet dem ut når de ikke passet. I 1911 forklarte Rutherford et merkelig forsøk: Små, positive partikler ble skutt mot tynt gull. Nesten alle gikk rett gjennom, men noen få spratt tilbake! Da måtte det finnes en liten, tung og positiv kjerne.", f: F.bilde("modeller", { utforsk: true }) },
    { t: "En vanlig misforståelse er at elektronene går i baner som planeter rundt sola. Tegningen med ringer er **skallmodellen** fra 1913. Den er enkel og nyttig, og derfor bruker vi den. I dag vet vi at elektronene ikke følger faste baner. Vi kan bare si hvor det er *mest sannsynlig* å finne dem. Det viser elektronskyen." },
    { t: "En god modell er ikke en kopi av virkeligheten. Den er et **verktøy** som forklarer noe, og alle modeller har grenser.\n\n**Husk:** Atomnummer = protoner. Massetall = protoner + nøytroner. Nøytralt atom: like mange elektroner som protoner." }
  ],
  V: { Q: 3.4, I: 1.5 }, X: [[4.2, 1, 5, atomQ]],
  B: `1 # proton # positiv partikkel i kjernen
1 # nøytron # partikkel i kjernen uten ladning
1 # elektron # negativ partikkel utenfor kjernen
1 # atomkjerne # midten av atomet, med nesten hele massen
2 # atomnummer # antall protoner i kjernen
2 # massetall # antall protoner og nøytroner til sammen
2 # elektronskall # området rundt kjernen der elektronene er
3 # isotoper # atomer med like mange protoner, men ulikt antall nøytroner
3 # ion # et atom som har fått en ladning
3 # modell # en forenklet framstilling som forklarer noe
4 # elektronsky # området der det er mest sannsynlig å finne elektronene`,
  K: `1 # Sorter fra **minst** til **størst**. # elektron|proton|atomkjernen i gull|et gullatom|et gullkorn # Kjernen er bygd av protoner og nøytroner, og atomet er mye større enn kjernen.
2 # Sorter fra **lavest** til **høyest** atomnummer. # hydrogen (1 proton)|karbon (6 protoner)|natrium (11 protoner)|jern (26 protoner)|gull (79 protoner) # Atomnummeret er antall protoner.
3 # Sett atommodellene i rekkefølge, fra **eldst** til **nyest**. # massiv kule (Dalton)|rosinbolle (Thomson)|liten kjerne i midten (Rutherford)|elektroner i skall (Bohr)|elektronsky # Hver ny modell forklarte noe den forrige ikke klarte.
4 # Slik gikk det til da Rutherford endret atommodellen. # Forskerne trodde atomet var en jevn, positiv masse|De skjøt små, positive partikler mot tynt gull|Noen få partikler spratt tilbake|Rutherford skjønte at noe lite og positivt sto imot|Modellen med en kjerne i midten ble laget # Et resultat som ikke passet, førte til en bedre modell.
5 # Sorter etter **antall nøytroner**, fra færrest til flest. # hydrogen-1 (1 proton)|karbon-12 (6 protoner)|karbon-14 (6 protoner)|natrium-23 (11 protoner)|jern-56 (26 protoner) # Massetall minus protoner: 0, 6, 8, 12 og 30.`,
  Y: `1 # I kjernen er det [protoner og nøytroner|bare elektroner|protoner og elektroner]. Rundt kjernen er det [elektroner|protoner|nøytroner]. # Kjernen er positiv fordi protonene er det.
2 # Et proton har ladningen [pluss|minus|null], et elektron har [minus|pluss|null], og et nøytron har [ingen ladning|pluss|minus]. # Navnet nøytron ligner på nøytral.
3 # Fjerner du et proton fra en karbonkjerne, blir det [et annet grunnstoff|en isotop av karbon]. Fjerner du et nøytron, blir det [en isotop av karbon|et annet grunnstoff]. # Protonene bestemmer grunnstoffet.
4 # I Rutherfords forsøk gikk de fleste partiklene [rett gjennom|tilbake|i ring], fordi atomet er [nesten tomt|helt massivt]. Noen få spratt tilbake, fordi kjernen er [liten og positiv|stor og negativ]. # To pluss frastøter hverandre.
5 # Karbon-14 har [8|6|14] nøytroner og [6|8|14] protoner. Karbon-12 har [like mange|flere|færre] protoner. # 14 − 6 = 8. Alle karbonatomer har 6 protoner.`,
  P: `1 # Alle atomer med 6 protoner er karbon. # Atomer med 6 protoner kan være hvilket som helst grunnstoff.
1 # Et nøytralt atom har like mange protoner som elektroner. # Et nøytralt atom har bare nøytroner.
2 # Kjernen har nesten hele massen til atomet. # Elektronene har det meste av massen til atomet.
2 # Atomet er for det meste tomt rom. # Atomet er helt fullt av partikler som ligger tett.
3 # Elektronene følger ikke faste baner slik planetene gjør. # Elektronene går i runde baner akkurat som på tegningen.
3 # Isotoper av samme grunnstoff har ulik masse. # Isotoper av samme grunnstoff har ulikt antall protoner.
4 # En modell kan være nyttig selv om den er forenklet. # En modell er verdiløs hvis den ikke er helt riktig.
4 # Et atom har ikke de samme egenskapene som stoffet. Et gullatom er ikke gult og blankt. # Et gullatom er en bitte liten, gul og blank kule.
5 # Atommodellen kan bli forandret hvis nye forsøk krever det. # Atommodellen er ferdig og kan ikke endres mer.`,
  S: [{ n: [1, 3], sp: "Hvilken partikkel er det?", k: ["Proton", "Nøytron", "Elektron"], t: `0 # har ladningen pluss # Protoner er positive.
0 # antallet er atomnummeret # Protonene bestemmer nummeret.
0 # bestemmer hvilket grunnstoff det er # Seks protoner er alltid karbon.
1 # er nøytral # Navnet sier det.
1 # antallet er ulikt i to isotoper # Isotoper har ulikt antall nøytroner.
1 # mangler helt i vanlig hydrogen # Hydrogen-1 har bare ett proton i kjernen.
2 # har ladningen minus # Elektroner er negative.
2 # er utenfor kjernen # De er i skallene.
2 # er lettest av de tre # Nesten 2000 ganger lettere enn et proton.
2 # er med når atomer binder seg til hverandre # Elektronene ytterst møter naboatomet.`, hint: "Tenk på ladningen, plassen og massen." },
  { n: [3, 5], sp: "Hvilken atommodell passer beskrivelsen til?", k: ["Dalton", "Thomson", "Rutherford", "Bohr"], t: `0 # Atomet er en massiv kule som ikke kan deles. # Den eldste av de fire, ca. 1803.
0 # Ingen elektroner er tegnet inn. # Elektronet var ikke oppdaget.
1 # Elektronene ligger spredt i en positiv masse. # Rosinbollen fra 1904.
1 # Den første modellen etter at elektronet ble oppdaget i 1897. # Det var Thomson selv som oppdaget elektronet.
2 # Den første modellen der nesten all massen er i en liten kjerne. # Kjernemodellen fra 1911.
2 # Modellen ble laget for å forklare hvorfor partikler spratt tilbake fra gullfolien. # Forsøket med gullfolien.
3 # Elektronene er i bestemte skall. # Skallmodellen fra 1913.
3 # Modellen vi tegner når vi teller elektroner i ringer. # Skallmodellen er enkel og nyttig.`, hint: "Kule, rosinbolle, kjerne eller skall?" }],
  I: [{ b: "atomdeler", n: [1, 2], uten: { kjerne: "proton noytron" }, ei: { kjerne: "proton noytron", proton: "noytron" }, d: `1 # kjerne # kjernen # har nesten hele massen til atomet
1 # proton # protonet # har positiv ladning
1 # noytron # nøytronet # er i kjernen og har ingen ladning
1 # elektron # elektronet # er negativt og nesten uten masse
2 # skall # elektronskallet # er området der elektronene holder til` }, { b: "atomnotasjon", n: [2, 4], d: `2 # massetall # massetallet # er protoner og nøytroner til sammen
2 # atomnummer # atomnummeret # er antall protoner
2 # symbol # atomsymbolet # er en kort skrivemåte som er lik i hele verden
2 # kjernen # kjernen # er bygd av 11 protoner og 12 nøytroner` }, { b: "modeller", n: [3, 5], o: {}, d: `3 # dalton # kulemodellen # viser atomet som en massiv kule
3 # thomson # rosinbollemodellen # har elektroner spredt i en positiv masse
3 # rutherford # kjernemodellen # kom etter forsøket med gullfolien
3 # bohr # skallmodellen # plasserer elektronene i ringer utenfor kjernen
4 # sky # elektronskyen # viser hvor det er mest sannsynlig at elektronene er` }, { b: "isotoper", n: [3, 5], d: `3 # h1 # hydrogen-1 # har ingen nøytroner
3 # h2 # hydrogen-2 # har ett nøytron
3 # h3 # hydrogen-3 # har to nøytroner` }],
  Q: `1 # Hva bestemmer hvilket grunnstoff et atom er? # antall protoner # antall nøytroner~Det bestemmer hvilken isotop det er.|størrelsen på atomet|antall skall # Alle atomer med 11 protoner er natrium, uansett antall nøytroner. # Hva er atomnummeret?
1 # Hvor er nesten hele massen til atomet? # i kjernen # i elektronene|jevnt fordelt|i det ytterste skallet # Protoner og nøytroner er nesten 2000 ganger tyngre enn elektroner. # Hvor er de tunge partiklene?
1 # Hvorfor er et vanlig atom **nøytralt**? # Det har like mange pluss som minus # Det har bare nøytroner|Det har ingen ladde partikler|Det har flere elektroner enn protoner # Ladningene til protonene og elektronene opphever hverandre. # Hva skjer når du legger sammen +6 og −6?
1 # Se på atomet på tegningen. Hvor mange elektronskall er i bruk? # 3 # 1|2|11 # Elektronene er fordelt på tre ringer: 2, 8 og 1. # Tell ringene. # na
2 # Hva er massetallet til et atom med 8 protoner, 8 nøytroner og 8 elektroner? # 16 # 24~Elektronene er ikke med i massetallet.|8|64 # 8 + 8 = 16. Elektronene er så lette at de ikke telles med. # Hvilke partikler er i kjernen?
2 # Hvilke to atomer i tabellen er isotoper av samme grunnstoff? # A og B # B og C|C og D|A og C # A og B har begge 6 protoner, men 6 og 8 nøytroner. # Hvilke har like mange protoner? # tab3
2 # Hvilken partikkel i tabellen er **ikke** nøytral? # D # A|B|C # D har 8 protoner og 10 elektroner. Den har ladningen 2− og er et ion. # Sammenlign protoner og elektroner i hver rad. # tab3
2 # Hvorfor er det gale proporsjoner på nesten alle tegninger av atomer? # Kjernen ville vært for liten til å synes # Elektronene er større enn kjernen|Atomene er firkantede|Kjernen vokser når vi tegner den # Er atomet så stort som en stadion, er kjernen som en ert. # Hvor stor ville kjernen vært i riktig målestokk?
3 # Hva viste forsøket med gullfolien? # Atomet har en liten, positiv kjerne # Gull er et tungt metall|Atomet er en massiv kule~Da ville ingen partikler gått rett gjennom.|Elektronene ligger i kjernen # De fleste partiklene gikk rett gjennom, men noen få spratt tilbake fra noe lite og positivt. # Hva kan få en positiv partikkel til å snu?
3 # Hvorfor bruker vi fortsatt skallmodellen når vi vet at elektronene ikke går i ringer? # Den er enkel og forklarer mye # Ingen har laget en nyere modell|Den er helt riktig for små atomer|Det er forbudt å tegne elektronskyen # Med skallmodellen kan vi forutsi hvordan atomer binder seg. Da er den et nyttig verktøy. # Hva er en modell til?
3 # Kan du se et atom i et vanlig lysmikroskop? # Nei, atomer er mye mindre enn bølgelengden til lys # Ja, hvis atomet er av gull|Ja, med det største objektivet|Nei, for atomer er gjennomsiktige som glass # Lyset klarer ikke å vise noe som er så mye mindre enn lysbølgene. Andre metoder kan lage bilder av atomer. # Hvor stort er et atom?
3 # Et klor-atom har 17 elektroner. Hvordan er de fordelt på skallene? # 2, 8, 7 # 8, 8, 1|2, 7, 8|1, 8, 8 # Fyll innenfra: først 2, så 8, så resten. 2 + 8 + 7 = 17. # Hvor mange er det plass til innerst?
4 # Hvorfor var ikke rosinbollemodellen god nok etter 1911? # Den kunne ikke forklare at partikler spratt tilbake # Den hadde ingen elektroner|Den var for vanskelig å tegne|Rosiner var blitt dyrere # En jevnt fordelt, positiv masse ville ikke stoppet de raske partiklene. # Hvilket resultat passet ikke?
4 # Karbon har atommassen 12,01 u i periodesystemet. Hvorfor er det ikke nøyaktig 12? # Tallet er et gjennomsnitt av isotopene # Vekta var ikke nullstilt|Karbon har 12,01 protoner|Elektronene veier 0,01 u hver # Nesten alt karbon er karbon-12, men litt er karbon-13. Gjennomsnittet blir derfor litt over 12. # Finnes det flere slags karbonatomer?
4 # Klor har isotopene klor-35 og klor-37. Atommassen er 35,45 u. Hva forteller det? # Det finnes mest klor-35 # Det finnes mest klor-37|Det finnes like mye av hver~Da ville gjennomsnittet vært 36.|Klor har 35,45 protoner # Gjennomsnittet ligger nærmest 35, så den letteste er vanligst (omtrent tre av fire). # Hvilket tall er gjennomsnittet nærmest?
4 # Hva er likheten mellom kart og atommodeller? # Begge er forenklinger som viser det vi trenger # Begge er nøyaktige kopier av virkeligheten|Begge er like store som virkeligheten|Begge er laget av én person # Et veikart viser ikke hvert tre, og en atommodell viser ikke alt om atomet. # Hva er utelatt på et kart?
5 # En kjerne har 6 protoner og 8 nøytroner. Så blir ett av nøytronene til et proton (og et elektron flyr ut). Hva har du nå? # nitrogen med 7 protoner # karbon med 7 nøytroner~Antall protoner er endret, så det er ikke karbon lenger.|bor med 5 protoner|oksygen med 8 protoner # 6 + 1 = 7 protoner, og nummer 7 er nitrogen. Slik blir radioaktivt karbon-14 til nitrogen. # Hvor mange protoner er det nå?
5 # Hva ville skjedd i gullfolieforsøket hvis atomet var en massiv kule slik Dalton trodde? # Nesten ingen partikler ville gått gjennom # Alle partiklene ville gått rett gjennom|Folien ville blitt til sølv|Partiklene ville fått flere elektroner # En massiv kule har ikke tomrom. Resultatet viste det motsatte. # Hva skjer når du kaster en ball i en vegg?
5 # To forskere har hver sin modell av noe ingen har sett. Hvordan avgjør de hvilken som er best? # Se hvilken som passer best med forsøkene # Velge den som er penest tegnet|Stemme over det i klassen|Velge den som er eldst # Modellene må forutsi noe som kan måles. Den som stemmer best, vinner fram til noe bedre kommer. # Hvordan testes en hypotese?`,
  rask: `Ladningen til et proton # pluss # minus|null|to minus
Ladningen til et elektron # minus # pluss|null|to pluss
Ladningen til et nøytron # null # pluss|minus|to pluss
Antall protoner heter # atomnummer # massetall|ladning|isotop
Protoner + nøytroner # massetall # atomnummer|skall|ladning
Plass i innerste skall # 2 # 8|1|18
Plass i neste skall # 8 # 2|6|10
Karbon har nummer 6. Protoner? # 6 # 12|3|14
23 − 11 nøytroner i natrium # 12 # 11|23|34
Like mange protoner, ulik masse # isotoper # ioner|molekyler|modeller`
});

/* ============================== PERIODESYSTEMET ============================== */
const PSHOVED = F.grunnstoffer.filter(g => g.z <= 20 || [35, 53, 54, 36, 37, 38, 55, 56].includes(g.z)), ytreT = g => g.gruppe < 3 ? g.gruppe : g.sym === "He" ? 2 : g.gruppe - 10;
const PHOYRE = F.grunnstoffer.filter(g => g.gruppe > 12 && g.periode < 5);
const FAM = { 1: "alkalimetallene", 2: "jordalkalimetallene", 17: "halogenene", 18: "edelgassene" };
/* Grunnstoff og hva det brukes til */
const BRUK = R(`He # helium # fyller ballonger, fordi gassen er lettere enn luft og ikke brenner
C # karbon # er i blyanter, diamanter og alt levende
N # nitrogen # utgjør nesten fire femdeler av lufta
O # oksygen # trengs for at vi skal puste og ild skal brenne
F # fluor # er i tannkrem i form av fluorid, som styrker tennene
Ne # neon # lyser rødt i lysreklamer
Na # natrium # er sammen med klor i vanlig bordsalt
Al # aluminium # er et lett metall i brusbokser og sykler
Si # silisium # er i databrikker og solceller
Cl # klor # dreper bakterier i svømmebasseng
Ca # kalsium # er i bein, tenner og melk
Fe # jern # er hovedstoffet i stål og er en del av blodet
Cu # kobber # er i strømledninger, fordi det leder strøm godt
Au # gull # ruster ikke og brukes i smykker
Ag # sølv # er i smykker og bestikk og blir svart med tiden
Li # litium # er i batteriene i mobiler og elbiler
Hg # kvikksølv # er et metall som er flytende i romtemperatur, og det er giftig
Pb # bly # er et tungt og giftig metall`).map(([s, navn, om]) => ({ s, navn, om }));
const psQ = (r, n) => {
  const g = r.av(PSHOVED.filter(x => n > 2 || x.z <= 20)), v = n === 1 ? r.hel(1, 2) : n === 2 ? r.hel(1, 4) : n === 3 ? r.hel(2, 6) : r.hel(3, 8);
  if (v === 1) { const x = r.av(BRUK), andre = r.trekk(BRUK.filter(y => y !== x), 3), snu = r.sjanse(.5); return { type: "valg", sp: snu ? `Hva er symbolet for **${x.navn}**?` : `Hvilket grunnstoff har symbolet **${x.s}**?`, svar: snu ? x.s : x.navn, feil: andre.map(y => snu ? y.s : y.navn), losning: `**${x.s}** er **${x.navn}**. Det ${x.om}.`, hint: "Mange symboler kommer fra det latinske navnet: ferrum, cuprum, aurum, argentum." }; }
  if (v === 2) { const x = r.av(PHOYRE.filter(x => x.z > 2 && (x.z <= 18 || x.z > 34))); return { type: "trykk", sp: `Her er høyre side av periodesystemet. Trykk på grunnstoffet i **gruppe ${x.gruppe}** og **periode ${x.periode}**.`, bilde: "periodesystemet", svar: x.sym, blant: PHOYRE.map(y => y.sym), o: { utsnitt: [262, 0, 134, 116] }, losning: `Gruppe ${x.gruppe} er en loddrett kolonne, og periode ${x.periode} er rad nummer ${x.periode} ovenfra. Der de møtes, står **${x.sym}** (${x.navn}).`, hint: "Gruppene er nummerert øverst. Raden med He er periode 1." }; }
  if (v === 3) { const x = r.av(PSHOVED.filter(x => x.z > 2)); return { type: "tall", sp: `Hvor mange elektroner har **${x.navn}** (${x.sym}) i det **ytterste** skallet? Bruk plassen i periodesystemet.`, fig: F.periodesystem({ utsnitt: "hoved", merk: [x.sym] }), svar: ytreT(x), losning: `${stor1(x.navn)} står i gruppe ${x.gruppe}. ${x.gruppe > 2 ? `For gruppe 13–18 trekker du fra 10: ${x.gruppe} − 10 = **${ytreT(x)}**.` : `Da er det **${ytreT(x)}** ytterst.`}`, hint: "Alle i samme gruppe har like mange elektroner ytterst. For gruppe 13–18 trekker du fra 10." }; }
  if (v === 4) { const x = r.av(PSHOVED.filter(x => [1, 2, 17, 18].includes(x.gruppe) && x.z > 2)), like = PSHOVED.filter(y => y.gruppe === x.gruppe && y !== x && y.z > 1), andre = r.trekk(PSHOVED.filter(y => y.gruppe !== x.gruppe && y.z > 1), 3), s = r.av(like); return { type: "valg", sp: `Hvilket grunnstoff ligner mest på **${x.navn}** (${x.sym}) i måten det reagerer på?`, fig: F.periodesystem({ utsnitt: "hoved" }), svar: `${s.navn} (${s.sym})`, feil: andre.map(y => `${y.navn} (${y.sym})`), losning: `${stor1(x.navn)} og ${s.navn} står i samme gruppe, blant ${FAM[x.gruppe]}. De har like mange elektroner i det ytterste skallet, og det bestemmer hvordan de reagerer.`, hint: "Let i den samme loddrette kolonnen." }; }
  if (v === 5) { const x = r.av(PSHOVED.filter(x => x.z > 2 && x.z <= 20)); return { type: "tall", sp: `Hvor mange **elektronskall** har et atom av ${x.navn} i bruk?`, fig: F.periodesystem({ utsnitt: "start", merk: [x.sym] }), svar: x.periode, losning: [{ t: `${stor1(x.navn)} står i periode ${x.periode}. Nummeret på perioden er antall skall: **${x.periode}**.`, f: F.atom(x.sym, { b: 180 }) }], hint: "Hvilken vannrett rad står det i?" }; }
  if (v === 6) { const metall = r.av(["Na", "Mg", "Fe", "Cu", "Al", "Ca", "K", "Au", "Pb"]), ikke = r.trekk(["O", "N", "S", "Cl", "He", "Ne", "C", "I"], 3), nv = s => F.grunnstoffer.find(x => x.sym === s).navn; return { type: "valg", sp: "Hvilket av disse er et **metall**?", svar: `${nv(metall)} (${metall})`, feil: ikke.map(s => `${nv(s)} (${s})`), losning: `${stor1(nv(metall))} er et metall. Metallene står til venstre og i midten av periodesystemet, og ikke-metallene øverst til høyre.`, hint: "Metaller er blanke, kan formes og leder strøm." }; }
  if (v === 7) { const x = r.av(PHOYRE.filter(x => x.z > 2 && x.z <= 18)), sk = F.atom.skall(x.sym); return { type: "trykk", sp: `Et atom har elektronene fordelt **${sk.join(", ")}** på skallene. Trykk på grunnstoffet.`, bilde: "periodesystemet", svar: x.sym, blant: PHOYRE.map(y => y.sym), o: { utsnitt: [262, 0, 134, 116] }, losning: `${sk.length} skall betyr periode ${sk.length}, og ${sk.at(-1)} ytterst betyr gruppe ${x.gruppe}. Til sammen er det ${x.z} elektroner, altså nummer ${x.z}: **${x.navn}**.`, hint: "Antall skall gir raden (den med He er rad 1), og antallet ytterst gir kolonnen." }; }
  const x = r.av([["kalium", "natrium", "K"], ["brom", "klor", "Br"], ["krypton", "argon", "Kr"], ["strontium", "kalsium", "Sr"], ["rubidium", "kalium", "Rb"], ["jod", "brom", "I"]]), f = { K: "et mykt metall som lett gir fra seg ett elektron", Rb: "et mykt metall som lett gir fra seg ett elektron", Br: "et ikke-metall som lett tar opp ett elektron", I: "et ikke-metall som lett tar opp ett elektron", Kr: "en gass som nesten ikke reagerer med noe", Sr: "et metall som lett gir fra seg to elektroner" }, alle = [...new Set(Object.values(f))]; return { type: "valg", sp: `Du kjenner **${x[1]}** godt. Hva kan du da forutsi om **${x[0]}** (${x[2]})?`, fig: F.periodesystem({ utsnitt: "hoved", merk: [x[2]] }), svar: stor1(f[x[2]]), feil: alle.filter(y => y !== f[x[2]]).map(stor1), losning: `${stor1(x[0])} står i samme gruppe som ${x[1]}, og har like mange elektroner ytterst. Derfor er det ${f[x[2]]}.`, hint: `Hvordan er ${x[1]}? Stoffer i samme gruppe ligner hverandre.` };
};
Object.assign(FIG, {
  psstart: () => F.periodesystem({ utsnitt: "start" }), pshoved: () => F.periodesystem({ utsnitt: "hoved" }),
  hull: () => F.periodesystem({ utsnitt: "start", skjul: ["Mg"], merk: ["Mg"] }),
  narute: () => F.grunnstoff("Na", { b: 130 }), kcaskall: () => rad([[F.atom("Li", { midt: "tall", b: 110 }), "litium"], [F.atom("Na", { midt: "tall", b: 130 }), "natrium"], [F.atom("K", { midt: "tall", b: 150 }), "kalium"]], 130)
});
lag({
  id: "nf8-periodesystem", kap: "Stoffene rundt oss", navn: "Periodesystemet", ikon: "🗂️", om: "Kartet over alle grunnstoffene, og hvordan du leser det.",
  forklar: () => [
    { t: "I 1869 la den russiske kjemikeren Mendelejev de 63 kjente grunnstoffene ut som en kabal. Han ordnet dem etter masse og la dem som lignet, under hverandre. Men noen plasser ble tomme. I stedet for å skjule det påsto han at det manglet grunnstoffer der, og han beskrev hvordan de måtte være. Noen år senere ble flere av dem funnet, og beskrivelsene passet." },
    { t: "I dag er 118 grunnstoffer kjent. De er ordnet etter **atomnummer**, altså antall protoner. Én rute gir deg mye: Trykk på delene.", f: F.bilde("grunnstoffrute", { utforsk: true }) },
    { t: "Systemet har en retning hver vei:\n• En **gruppe** er en loddrett kolonne. De i samme gruppe ligner hverandre, som en familie.\n• En **periode** er en vannrett rad.\n\nMetallene er til venstre og i midten. Ikke-metallene er øverst til høyre.", f: F.bilde("periodedeler", { utforsk: true }) },
    { t: "**Hvorfor** ligner de i samme gruppe? Se på litium, natrium og kalium. Alle har **ett elektron i det ytterste skallet**. Det er de ytterste elektronene som møter andre atomer. Derfor bestemmer de hvordan stoffet reagerer.", f: FIG.kcaskall() },
    { t: "Dette gir deg to nyttige regler for de store gruppene:\n• **Nummeret på perioden** = antall skall.\n• **Gruppen** = antall elektroner ytterst. I gruppe 1 er det 1, i gruppe 2 er det 2. For gruppe 13 til 18 trekker du fra 10.\n\nKlor er i gruppe 17 og periode 3: tre skall, sju elektroner ytterst.", f: F.periodesystem({ utsnitt: "start", merk: ["Cl"] }) },
    { t: "Fire familier bør du kjenne:", f: F.tabell([["Gruppe", "Navn", "Kjennetegn"], ["1", "alkalimetaller (ikke H)", "myke, reagerer kraftig med vann"], ["2", "jordalkalimetaller", "metaller som gir fra seg to elektroner"], ["17", "halogener", "vil gjerne ha ett elektron til"], ["18", "edelgasser", "reagerer nesten ikke"]]) },
    { t: "Edelgassene er sære: De har **fullt ytterskall** fra før. Helium har 2, og de andre har 8. Da har de ingenting å vinne på å reagere. Derfor tar ikke heliumballonger fyr, mens hydrogen brenner. Åtte i det ytterste skallet er så stabilt at det har fått et eget navn: **åtteregelen**.", f: rad([[F.atom("He", { midt: "tall", b: 110 }), "helium"], [F.atom("Ne", { midt: "tall", b: 150 }), "neon"]], 130) },
    { t: "Hele periodesystemet ser slik ut. Trykk på et grunnstoff du har hørt om, og les. Finn også **kvikksølv** (nummer 80) og **brom** (35). De er de eneste som er flytende i romtemperatur.", f: F.bilde("periodesystemet", { utforsk: true }) },
    { t: "En vanlig misforståelse er at du må pugge hele tabellen. Det trenger du ikke. Lær deg å **lese** den. Plassen forteller hvordan stoffet oppfører seg.\n\n**Husk:** Gruppe = loddrett = elektroner ytterst. Periode = vannrett = antall skall." }
  ],
  V: { Q: 3 }, X: [[4.2, 1, 5, psQ]],
  B: `1 # periodesystemet # en tabell over alle grunnstoffene, ordnet etter atomnummer
1 # gruppe # en loddrett kolonne i periodesystemet
1 # periode # en vannrett rad i periodesystemet
1 # atomsymbol # én eller to bokstaver som står for et grunnstoff
2 # metaller # grunnstoffer som leder strøm godt, er blanke og kan formes
2 # ikke-metaller # grunnstoffer øverst til høyre, og mange er gasser
2 # edelgasser # gruppe 18, som nesten ikke reagerer med noe
3 # halogener # gruppe 17, som mangler ett elektron på fullt skall
3 # alkalimetaller # gruppe 1 uten hydrogen, som reagerer kraftig med vann
3 # halvmetaller # stoffer på grensen, som leder strøm litt
4 # åtteregelen # atomer er mest stabile med åtte elektroner ytterst`,
  K: `1 # Sett grunnstoffene i rekkefølge etter **atomnummer**. Begynn med det laveste. # hydrogen (H)|helium (He)|karbon (C)|oksygen (O)|natrium (Na) # 1, 2, 6, 8 og 11.
2 # Sorter etter antall **elektronskall**, fra færrest til flest. # helium|karbon|klor|kalium # Periode 1, 2, 3 og 4.
3 # Sorter etter antall **elektroner ytterst**, fra færrest til flest. # natrium (gruppe 1)|magnesium (gruppe 2)|karbon (gruppe 14)|oksygen (gruppe 16)|klor (gruppe 17)|argon (gruppe 18) # 1, 2, 4, 6, 7 og 8.
4 # Grunnstoffene er i samme gruppe. Sorter etter **størrelsen på atomet**, fra minst til størst. # litium|natrium|kalium|rubidium # Nedover i en gruppe får atomene ett skall til for hver rad.
5 # Slik brukte Mendelejev systemet til å forutsi noe nytt. # Han ordnet de kjente grunnstoffene|Han oppdaget at noen plasser ble tomme|Han beskrev stoffene som manglet, ut fra naboene|Andre kjemikere fant stoffene|Målingene passet med beskrivelsene # En god modell kan forutsi noe ingen har sett ennå.`,
  Y: `1 # En [gruppe|periode] er loddrett, og en [periode|gruppe] er vannrett. # Perioden er en rad du leser som en setning.
2 # Natrium har symbolet [Na|N|Nt], og nitrogen har symbolet [N|Na|Ni]. # Na kommer fra det latinske «natrium».
3 # Grunnstoffer i samme gruppe har like mange [elektroner i det ytterste skallet|skall|protoner], og derfor [reagerer de på lignende måte|veier de like mye|er de like store]. # Det ytterste skallet møter andre atomer.
4 # Klor mangler [ett|to|sju] elektron på fullt ytterskall. Natrium har [ett|to|åtte] elektron ytterst. # Derfor passer de godt sammen.
5 # Tennessin (nummer 117) er bare laget noen få atomer av. Siden det står i gruppe 17, venter forskerne at det har [sju|sytten|ett] elektroner ytterst. Det står i periode 7 og har [sju|sytten|to] skall. # Plassen forteller mye, også om stoffer nesten ingen har sett.`,
  P: `1 # Grunnstoffene er ordnet etter antall protoner. # Grunnstoffene er ordnet alfabetisk.
1 # Den første bokstaven i et symbol er alltid stor. # Symbolene kan skrives med små bokstaver når man har det travelt.
2 # De fleste grunnstoffene er metaller. # De fleste grunnstoffene er gasser.
2 # Stoffer i samme gruppe ligner hverandre. # Stoffer i samme periode er nesten helt like.
3 # Edelgassene har fullt ytterskall. # Edelgassene mangler elektroner.
3 # Hydrogen står i gruppe 1, men er ikke et metall. # Alt i gruppe 1 er metaller, også hydrogen.
4 # Atomene blir større nedover i en gruppe. # Atomene blir mindre nedover i en gruppe fordi de får flere protoner.
4 # Kalium reagerer enda kraftigere med vann enn natrium. # Alle stoffene i gruppe 1 reagerer nøyaktig like kraftig.
5 # Alt i universet vi kjenner, er bygd av de samme grunnstoffene. # På andre planeter finnes helt andre grunnstoffer enn i periodesystemet.`,
  S: [{ n: [1, 3], sp: "Metall eller ikke-metall?", k: ["Metall", "Ikke-metall"], t: `0 # jern (Fe) # Leder strøm og kan smis.
0 # kobber (Cu) # Brukes i ledninger.
0 # aluminium (Al) # Lett og blankt.
0 # gull (Au) # Mykt, blankt metall.
0 # natrium (Na) # Et svært mykt metall i gruppe 1.
0 # kalsium (Ca) # Et metall, selv om vi mest kjenner det fra bein og melk.
1 # oksygen (O) # En gass øverst til høyre.
1 # svovel (S) # Gult pulver som ikke leder strøm.
1 # klor (Cl) # En giftig gass, et halogen.
1 # helium (He) # En edelgass.
1 # nitrogen (N) # En gass i lufta.
1 # karbon (C) # Står øverst i gruppe 14.`, hint: "Står det øverst til høyre, eller til venstre og i midten?" },
  { n: [2, 5], sp: "Hvilken familie hører grunnstoffet til?", k: ["Alkalimetaller", "Halogener", "Edelgasser"], t: `0 # litium # Gruppe 1.
0 # natrium # Gruppe 1.
0 # kalium # Gruppe 1.
0 # har ett elektron ytterst # Som natrium og kalium.
0 # må oppbevares i olje # Ellers reagerer det med lufta og vannet.
1 # fluor # Gruppe 17.
1 # klor # Gruppe 17.
1 # jod # Gruppe 17.
1 # har sju elektroner ytterst # Mangler ett på fullt skall.
2 # neon # Gruppe 18.
2 # argon # Gruppe 18.
2 # helium # Gruppe 18, med bare 2 elektroner.
2 # reagerer nesten ikke # Skallet er fullt.`, hint: "Gruppe 1, gruppe 17 eller gruppe 18?" }],
  I: [{ b: "grunnstoffrute", n: [1, 2], d: `1 # nummer # atomnummeret # er antall protoner i kjernen
1 # symbol # symbolet # er en kort skrivemåte med én eller to bokstaver
2 # masse # atommassen # sier hvor tungt atomet er, i gjennomsnitt` }, { b: "periodedeler", n: [1, 3], uten: { gruppe: "periode", periode: "gruppe", metaller: "gruppe periode", ikke: "gruppe periode", halv: "gruppe periode" }, ei: { gruppe: "ikke", periode: "metaller" }, d: `1 # gruppe # gruppe 1 # er den loddrette kolonnen helt til venstre
1 # periode # periode 4 # er den fjerde vannrette raden ovenfra
2 # metaller # metallene # er til venstre og i midten
2 # ikke # ikke-metallene # er øverst til høyre
3 # halv # halvmetallene # ligger som en trapp mellom de to andre slagene` }],
  Q: `1 # Hva er periodesystemet ordnet etter? # antall protoner # alfabetet|hvor vanlig stoffet er|året stoffet ble funnet # Atomnummeret er antall protoner, og det øker med én for hver rute. # Hva øker med én fra rute til rute?
1 # Hva betyr tallet 11 i ruta? # Natrium har 11 protoner # Natrium veier 11 gram|Natrium har 11 nøytroner|Natrium er det 11. mest vanlige stoffet # Det hele tallet øverst er atomnummeret. # Hva er atomnummeret? # narute
1 # Hvorfor er symbolet for jern Fe? # Det kommer av det latinske navnet ferrum # Det er en skrivefeil fra 1869|Det betyr «fast element»|Fe er forkortelse for et sted # Mange symboler er latinske, for forskerne skrev på latin. # Hvilket språk skrev forskere på før?
1 # Omtrent hvor mange grunnstoffer er kjent i dag? # 118 # 18|63~Så mange kjente Mendelejev i 1869.|1000 # Nummer 118 heter oganesson. De tyngste er laget av mennesker og finnes bare et kort øyeblikk. # Det er flere enn hundre.
2 # Ruta mellom natrium og aluminium er tom. Hvilket atomnummer hører hjemme der? # 12 # 11|13|24 # Natrium er 11 og aluminium 13. Da er det 12, som er magnesium. # Tell videre fra natrium. # hull
2 # Hvor finner du gassene oksygen, nitrogen og klor? # øverst til høyre # nederst til venstre|i midten|i gruppe 1 # Ikke-metallene står øverst til høyre. # Er de metaller?
2 # Hva har litium, natrium og kalium til felles? # ett elektron i det ytterste skallet # like mange skall~De har 2, 3 og 4 skall.|like mange protoner|samme masse # Derfor står de i samme gruppe og reagerer på samme måte. # Se på den ytterste ringen. # kcaskall
2 # Hvilken gass er tryggest i en festballong? # helium # hydrogen~Hydrogen er lettere, men brenner kraftig.|klor|oksygen # Helium er en edelgass og reagerer ikke. Pust den likevel aldri inn: Da får kroppen ikke oksygen. # Hvilken reagerer ikke med noe?
2 # Hvilket metall er flytende i romtemperatur? # kvikksølv # jern|aluminium|sølv # Kvikksølv (Hg) smelter ved −39 °C. Det er giftig og er ikke lenger i vanlige termometre. # Det fantes i gamle termometre.
3 # Hvorfor var det modig av Mendelejev å la noen plasser stå tomme? # Han kunne bli motbevist hvis ingen fant stoffene # Han hadde ikke lov til det|Tomme plasser gjorde tabellen billigere|Han hadde glemt navnene på dem # Han kom med en forutsigelse som kunne testes. Det er slik en sterk teori virker. # Hva skjer med en hypotese som blir testet?
3 # Natrium og klor er begge i periode 3. Hva har de felles? # tre elektronskall # sju elektroner ytterst|samme måte å reagere på~Det er gruppen som avgjør det.|at begge er metaller # Nummeret på perioden er antall skall. # Hva sier perioden?
3 # Gamle glødepærer er fylt med argon. Hvorfor passer en edelgass godt der? # Den reagerer ikke med glødetråden # Den er et billig metall|Den brenner med sterkt lys|Den er blå når den blir varm # Oksygen ville ødelagt tråden. Edelgassene har fullt skall og lar den være i fred. # Hva er spesielt med ytterskallet deres?
3 # Et ukjent stoff er blankt, kan bøyes og leder strøm. Hvor i periodesystemet står det trolig? # til venstre eller i midten # øverst til høyre|helt til høyre i gruppe 18|utenfor systemet # Dette er kjennetegn på metaller. # Hva slags stoff er det?
3 # Hvorfor finnes natrium og kalium aldri som rene metaller i naturen? # De reagerer lett med vann og luft # De er for tunge|De er laget av mennesker|De fordamper i sollys # Med ett løst elektron ytterst reagerer de med det meste. Derfor finnes de alltid i forbindelser, som salt. # Hva gjør alkalimetaller med vann?
4 # Hvorfor reagerer kalium kraftigere enn litium? # Det ytterste elektronet er lenger fra kjernen # Kalium har flere elektroner ytterst~Begge har ett.|Kalium er et ikke-metall|Kalium har færre protoner # Kalium har fire skall. Kjernen holder dårligere på et elektron som er langt unna. # Se på avstanden fra kjernen til det ytterste elektronet. # kcaskall
4 # Magnesium (Mg) er i gruppe 2. Hva skjer lettest med det? # Det gir fra seg to elektroner # Det tar opp to elektroner~Da ville det fortsatt mangle fire på fullt skall.|Det gir fra seg to protoner|Det blir til en edelgass # Uten de to ytterste elektronene har magnesium fullt skall innenfor. Det er lettere enn å skaffe seks nye. # Hva er kortest vei til fullt ytterskall?
4 # Oksygen står i gruppe 16. Hvor mange elektroner mangler det på åtte ytterst? # 2 # 6~Det er så mange det har.|8|16 # 16 − 10 = 6 elektroner ytterst, og 8 − 6 = 2. # Finn først hvor mange det har ytterst.
4 # Hvorfor står helium i gruppe 18 når det bare har to elektroner? # Skallet er fullt, for det rommer bare to # Det er en feil i systemet|Helium har egentlig åtte|Det er for å få plass til hydrogen # Det innerste skallet har plass til to. Helium oppfører seg derfor som de andre edelgassene. # Hvor mange er det plass til i det innerste skallet?
5 # I 2016 fikk grunnstoff 118 navnet oganesson. Det står i gruppe 18. Hvorfor kan ikke forskerne bare måle egenskapene? # Atomene blir borte på et øyeblikk # Det er forbudt å måle på gasser|Det finnes for mye av det|Alle edelgasser er usynlige # Det er bare laget noen få atomer, og de brytes ned på under et millisekund. Da må plassen i systemet gi hint om egenskapene. # Hvor lenge finnes de tyngste atomene?
5 # Du oppdager et stoff med tre skall og seks elektroner ytterst. Hvilket er det? # svovel # oksygen~Oksygen har seks ytterst, men bare to skall.|karbon|argon # Periode 3 og gruppe 16. Der står svovel (nummer 16). # Finn raden først, så kolonnen. # psstart
5 # Tellur (nummer 52) har større atommasse enn jod (nummer 53). Mendelejev ordnet etter masse, men byttet disse to. Hvorfor? # Jod lignet på klor og brom # Jod var billigst å skaffe|Han leste vekta feil|Han ordnet dem alfabetisk # Egenskapene var viktigst for ham. Senere viste det seg at antall protoner er den riktige rekkefølgen, og da passet det. # Hvilken gruppe hører jod til?
5 # Hvorfor er silisium godt egnet til databrikker? # Det kan lede strøm bedre eller dårligere etter behov # Det er en gass som er lett å forme|Det er et metall som alltid leder godt|Det er magnetisk og lagrer bilder # Silisium er et halvmetall (halvleder). Ved å blande inn små mengder av andre stoffer kan vi styre hvor godt det leder. # Hva betyr halvmetall?`,
  rask: r => { const x = r.av(BRUK), snu = r.sjanse(.5), a = r.trekk(BRUK.filter(y => y !== x), 3); return snu ? { q: x.navn, svar: x.s, feil: a.map(y => y.s) } : { q: x.s, svar: x.navn, feil: a.map(y => y.navn) }; }
});

}
