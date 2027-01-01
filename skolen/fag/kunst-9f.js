/* Skolen: kunst og håndverk, 9. trinn, del 6: kunst som protesterer, kulturarv, identitet og fordypning.
   Formatet står i OPPSKRIFT.md, og planen i plan/kunst-9.js. */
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
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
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
  return ferdighet({ fag: "kunst", trinn: 9, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Regneoppdrag: gale svar uten like, og avrunding
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.filter(x => x > 0).map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 17. KUNST SOM PROTESTERER ============================== */
const PRO9 = [["Christian Krohg", "fattigdom i Kristiania i 1880-årene", "stort maleri av en brødkø"], ["Lewis Hine", "barnearbeid i fabrikker i USA", "fotografier av barna på arbeid"], ["Käthe Kollwitz", "sorg, fattigdom og krig", "grafikk med få, mørke streker"], ["Hannah Ryggen", "diktatur og krig i 1930- og 40-årene", "store billedtepper"], ["Pablo Picasso", "bombingen av byen Guernica i 1937", "et kjempestort maleri i svart, grått og hvitt"], ["Guerrilla Girls", "hvor få kvinner museene viser", "plakater med tall, bak gorillamasker"], ["Máret Ánne Sara", "statens krav om færre rein", "en haug med reinskaller"], ["Olafur Eliasson og Minik Rosing", "klimaendringer", "isblokker som smelter på torget"], ["Francisco de Goya", "henrettelsen av opprørere i 1808", "maleri med en lykt som lyser på ofrene"], ["Marianne Heske", "hva som regnes som kunst, og hvor den hører hjemme", "en gammel løe flyttet til Paris og tilbake"]];
const proQ = (r, n) => { const l = r.trekk(PRO9.slice(0, n < 3 ? 8 : 10), 4), x = l[0], f = r.hel(0, 2); if (f === 0) return { type: "par", sp: "Hvilken sak tok de opp?", par: l.map(y => [y[0], stor1(y[1])]), losning: l.map(y => `**${y[0]}**: ${y[1]}.`).join(" "), hint: "Begynn med tid og sted." }; return f === 1 ? { type: "valg", sp: `Hvordan arbeidet **${x[0]}** med temaet «${x[1]}»?`, svar: stor1(x[2]), feil: l.slice(1).map(y => stor1(y[2])), losning: `${stor1(x[2])}. Formen er valgt for å passe til saken.`, hint: "Hvilket materiale eller hvilken teknikk er knyttet til navnet?" } : { type: "valg", sp: `**${stor1(x[2])}**: Hvilken sak handlet verket om?`, svar: stor1(x[1]), feil: l.slice(1).map(y => stor1(y[1])), losning: `${x[0]}: ${x[1]}.`, hint: "Hvem laget det, og når?" }; };
const ptidQ = (r, n) => { const T9 = [["Goya maler henrettelsen av opprørere", 1814], ["Krohg maler Kampen for tilværelsen", 1889], ["Hine fotograferer barn i spinnerier", 1908], ["Kollwitz lager antikrigsplakat", 1924], ["Picasso maler Guernica", 1937], ["Slettemark viser et verk om Vietnamkrigen på Eidsvolls plass", 1965], ["Guerrilla Girls starter i New York", 1985], ["Ice Watch smelter for første gang på et torg", 2014]], l = r.trekk(T9, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett i rekkefølge, fra eldst til nyest.", svar: l.map(x => x[0]), losning: l.map(x => `${x[1]}: ${x[0]}.`).join(" "), hint: "Knytt hvert verk til en hendelse du vet når var." }; };
const tellK = (r, n) => { const m = r.av([20, 25, 40, 50]), p = r.av([20, 30, 40].filter(x => m * x % 100 === 0)), k = m * p / 100, sv = p; return n < 5 ? taloppg(r, `En gruppe teller i lokalmuseet: **${k} av ${m}** kunstverk er laget av kvinner. Hvor mange prosent er det?`, sv, [100 - sv, k, sv + 15, sv / 2], "%", { losning: `${k} : ${m} = ${tall(k / m)} = **${sv} %**. Slik arbeidet Guerrilla Girls: De telte og satte tallet på en plakat. Et tall er vanskelig å avvise når andre kan telle etter.`, hint: "Del antallet på hvor mange verk det er i alt." }) : { type: "tall", sp: `I en utstilling med **${m} verk** er **${k}** laget av kvinner. Museet vil at andelen skal bli **50 %** uten å ta ned noe. Hvor mange nye verk av kvinner må henges opp?`, svar: m - 2 * k, enhet: "verk", losning: `Det er ${m - k} verk av andre. For å få halvparten trengs like mange av kvinner: ${m - k} − ${k} = **${m - 2 * k}**. Da er det ${2 * (m - k)} verk i alt.`, hint: "Hvor mange verk er det av de andre? Det tallet endrer seg ikke." }; };
lag({
  id: "kh9-protest", kap: "Kunst og samfunn", navn: "Kunst som protesterer", ikon: "!", om: "Hvordan bilder, tepper, tall og is har fått folk til å stoppe.",
  forklar: () => [
    { t: "Christian Krohg malte dette i 1888–89, i en tid da mange var sultne i Kristiania. Bildet er **tre meter høyt**. Så store lerreter ble vanligvis brukt til konger og helter. Hva sa han bare ved å velge størrelsen?", f: F.kunstverk("kampen", { tittel: true, maks: 330 }) },
    { t: "Kunst kan protestere på ulike måter:\n- **vise** det andre ikke vil se\n- **minnes** noen som er borte\n- **snu** noe på hodet, så vi ler og tenker\n- **forstyrre** et sted vi går forbi hver dag\n\nMathias Skeibrok viste en utslitt arbeider i 1882, da skulptur helst var for konger og guder.", f: F.kunstverk("trett", { tittel: true, maks: 240 }) },
    { t: "Lewis Hine reiste rundt og fotograferte barn på arbeid. Bildene ble brukt i kampen for lover mot barnearbeid. Han la kameraet i barnets høyde, så vi møter det som en person og ikke ser ned på det.", f: F.kunstverk("hine", { tittel: true, maks: 340 }) },
    { t: "**Materialet kan være budskapet.** *Ice Watch* var isblokker fra Grønland som smeltet på torg i København, Paris og London fra 2014 til 2018. Du kunne ta på dem mens de ble borte. En plakat med de samme ordene hadde ikke gitt samme følelse." },
    { t: "Hannah Ryggen vevde politikk. *Etiopia* fra 1935 ble vist på verdensutstillingen i Paris i 1937. Delen som viste diktatoren Mussolini, ble gjemt mot veggen. Når noen vil skjule et bilde, sier det noe om hvor sterkt det er." },
    { t: "Protest er ikke det samme som **propaganda**. Propaganda vil styre hva du mener med sterke virkemidler, og skjuler ofte det som ikke passer. God protestkunst tåler spørsmål: Hvem snakker? Hva vet vi? Hva mener de som er uenige?" },
    { t: "Du har ytringsfrihet, og et ansvar. Kritiser handlinger, regler og makt. Ikke heng ut enkeltpersoner. Spør eieren før du setter opp noe på en vegg, for ellers er det skadeverk." },
    { t: "**Prøv selv (60 minutter):** Velg en sak i nærmiljøet ditt. Skriv den i én setning. Velg et **materiale** som hører til saken, for eksempel kvitteringer, plast eller brukte busskort, og lag et lite verk på høyst 30 · 30 cm. Bruk høyst tre ord.\n\n**Slik vet du at det virker:** En som ikke vet hva saken er, skal kunne si hva verket handler om, og stille ett spørsmål til det." }
  ],
  X: [[1.7, 1, 4, proQ], [1, 2, 5, ptidQ], [.9, 3, 5, tellK]],
  I: [{ b: "verk_kampen", n: [1, 4], sp: "Hva står spørsmålstegnet på i maleriet?", d: `1 # brod # brødet # er det alle strekker seg etter
1 # spann # spannet # har de med for å frakte mat hjem
2 # gate # den tomme gata # viser at resten av byen ikke ser
2 # lykt # gatelykta # deler bildet mellom trengselen og tomheten
3 # barn # et barn i køen # viser at nøden rammer de yngste også` }],
  T: `3 # Tegn en protestplakat uten ord om noe som er urettferdig på et sted du kjenner. # Bare ett motiv er viktig|Motivet kan forstås på avstand|Ingen enkeltperson kan kjennes igjen # Rett kritikken mot en regel eller en situasjon. Da er det lettere for andre å være enige. # # staaende`,
  Q: `1 # Hva står menneskene i kø for i bildet «Kampen for tilværelsen»? # brød # billetter|arbeid|medisin # Fattige mennesker i Kristiania strekker hendene mot en som deler ut mat. # Hva har de med for å bære? # a:kampen
1 # Hva kan være et mål med **protestkunst**? # å få folk til å se en urett # å pynte et tomt rom|å tjene mest mulig penger|å vise hvor god man er til å tegne # Kunsten kan vise, minnes, spørre eller forstyrre. # Hva betyr det å protestere?
1 # Hvem fotograferte barn som arbeidet i fabrikker i USA? # Lewis Hine # Claude Monet|Frida Hansen|William Morris # Bildene ble brukt i kampen for lover mot barnearbeid. # Han brukte kamera, ikke pensel.
1 # Hvilken teknikk er kjent hos **Hannah Ryggen**? # billedvev # tresnitt|fotografi|keramikk # Hun farget garnet med planter og vevde store tepper om politikk. # Hun trengte en vev.
2 # Hvorfor ville Krohg male **fattige** i et så stort format? # De rike skulle se nøden. # Små lerreter var ulovlige den gangen.|De som sto i køen, hadde bestilt bildet.|Han hadde fått malingen gratis. # Store bilder ble vanligvis gitt til viktige personer. Formatet sier at disse menneskene er viktige. # Hvem gikk på utstillinger i 1889? # a:kampen
2 # Hva skjedde med *Etiopia* av Hannah Ryggen i Paris i 1937? # En del av teppet ble gjemt mot veggen. # Teppet ble kåret til det dyreste i verden.|Teppet ble klippet i små biter og solgt.|Teppet ble borte på veien dit. # Delen viste den italienske diktatoren Mussolini. # Hvem kunne bli fornærmet?
2 # Hvorfor er *Guernica* av Picasso malt i svart, grått og hvitt? Hva **oppnår** det for den som ser? # Det likner på nyhetsbilder og sorg. # Det gjør bildet lystig og lett.|Det får bildet til å se mindre ut.|Det viser at bombingen skjedde om natten. # Uten farger er det ingenting som myker opp. Maleriet er 7,76 meter bredt og handler om bombingen av en by i 1937. # Hvordan så avisene ut?
2 # Hvorfor bruker **Guerrilla Girls** gorillamasker? # Da handler det om saken. # Da kan de komme gratis inn på museer.|Da ser de ut som skulpturer.|Da kan de selge maskene etterpå. # Gruppa startet i New York i 1985 og er anonym. De teller hvor få kvinner museene viser. # Hva skjer når ingen vet navnene?
2 # Kvinnen er ikke en helt, en gudinne eller en dronning. Hvorfor var det **nytt** å lage en slik skulptur i 1880-årene? # Vanlige slitne folk var sjelden motiv. # Skulpturer av kvinner var forbudt.|Ingen kunne støpe stoff i bronse.|Skulpturer skulle alltid stå oppreist. # Mathias Skeibrok ga den utslitte arbeideren samme oppmerksomhet som konger pleide å få. # Hvem ble det vanligvis laget statuer av? # a:trett
3 # Hvilken virkning har det at jenta er så **liten** ved siden av maskinen? # Vi kjenner at hun ikke hører hjemme der. # Vi forstår at maskinen er ny.|Vi ser at bildet er tatt på avstand om natten.|Vi ser at hun har kontroll. # Hine viste forskjellen med linjer og størrelse. Han trengte ikke å skrive at det var galt. # Sammenlikn høyden på jenta og lengden på maskinen. # a:hine
3 # Isblokkene i *Ice Watch* smeltet på torget. Hva gir det som et **bilde** av is ikke gir? # Tapet skjer mens du ser på. # Isen varer lenger enn et bilde.|Isen er billigere enn trykk.|Isen kan henges på en vegg. # Tiden er en del av verket. Når du kommer tilbake, er det borte. # Hva endrer seg fra morgen til kveld?
3 # Kollwitz tegnet krig uten våpen og slag. Hva viste hun i stedet? # sorgen hos dem som ble igjen # kart over frontlinjene|generaler på hester|flagg og seiersparader # Sønnen hennes ble drept høsten 1914. Når vi ser et ansikt, blir tallene til mennesker. # Hvem rammes av krig uten å være soldat? # a:kollwitz_selv
3 # Hva er forskjellen på **satire** og ren mobbing? # Satire kritiserer dem som har makt. # Satire er alltid tegnet, mobbing er skrevet.|Satire er morsom for alle.|Mobbing er lov hvis den er godt tegnet. # Retningen avgjør mye. Spark oppover treffer makt, spark nedover treffer dem som alt har det vanskelig. # Hvem har mest makt av de to?
3 # En skulptur om hjemløshet er en bronsefigur som ligger på en benk i en park. Hvorfor er **stedet** viktig? # Folk møter den der de ellers går forbi. # Bronse må stå ute for å bli hard.|Parker er de eneste stedene med benker.|På et museum ville den ruste. # Noen tror et øyeblikk at det er et ekte menneske. Det sier noe om hva vi pleier å gjøre. # Hvor ser du bort til vanlig?
4 # Hine måtte noen ganger bruke **triks** for å komme inn i fabrikkene, fordi eierne ikke ville vise dem. Hva er dilemmaet? # Han skjulte noe for å avsløre noe. # Bildene ble dårligere av det.|Barna slapp å arbeide mens han var der.|Trikset gjorde bildene ulovlige å se på. # Mange mener målet var verdt det, men metoden bør fortelles åpent. Den samme diskusjonen gjelder for journalister i dag. # Kan man lure noen for å vise sannheten?
4 # Hvilken plakat er **protest**, og ikke propaganda? # en som viser kilden til tallene og hvem som står bak # en som skjuler hvem som har laget den og hvorfor|en som viser motstanderne som rotter i et hull|en som sier at bare forrædere er uenige # Protest kan være hard og likevel åpen. Å gjøre mennesker til dyr er et gammelt propagandagrep. # Hvilken tåler at du stiller spørsmål?
4 # Ordføreren sier at et verk på torget er «vakkert», men svarer ikke på det verket kritiserer. Hva har skjedd? # Formen er rost, og saken er unngått. # Verket har fått en ærlig vurdering.|Verket har vunnet en pris.|Saken er dermed løst. # Det er lett å gjøre kunst ufarlig med ros. Spør: «Hva vil dere gjøre med det den handler om?» # Hva ble ikke sagt?
4 # Kjartan Slettemarks verk om Vietnamkrigen ble angrepet med øks i 1965. Hva kan angrepet **vise**? # at verket traff noe viktig # at verket var for lite til å bli sett|at alle var enige om krigen|at kunst ute ikke er kunst # Å ødelegge kunst er straffbart, men sterke reaksjoner forteller at verket ikke ble oversett. # Når reagerer folk så sterkt?
4 # Marianne Heske flyttet i 1980 en gammel utløe fra Tafjord til en utstilling i Paris. Senere kom den hjem igjen. Hva får det oss til å **spørre** om? # hva som gjør noe til kunst # hvor mye en løe egentlig veier|hvem som bygde den første løa|hvordan gress ble tørket før # Det er den samme løa hele veien. Bare stedet er endret. # Hva er annerledes på et museum?
5 # Dere vil protestere mot at ungdomsklubben legges ned. Hvilken idé bruker **materialet** best? # hundre tomme stoler foran rådhuset # en plakat med teksten «Ikke legg ned klubben»|et stort maleri av rådhuset|en ballong med et smilefjes # Det er én stol for hver som brukte klubben. Tomme stoler viser fraværet, og antallet er et argument i seg selv. Husk å spørre om lov til å bruke plassen. # Hva kan folk se er borte?
5 # Verket ditt om matsvinn bruker **ekte mat** som råtner. Noen mener det er sløsing. Hva er det beste grepet? # bruke mat som alt er kastet, og si det # ignorere kritikken|bytte til plastmat og late som den er ekte|kjøpe enda mer mat, så poenget blir tydelig # Da er metoden i tråd med budskapet. Kritikk av verket kan gjøre det bedre. # Hva sier måten verket er laget på?
5 # Et stort klesfirma trykker «Protest!» på en T-skjorte sydd under dårlige forhold. Hva har skjedd med ordet? # Det er blitt til en vare uten innhold. # Det er blitt et sterkere politisk krav.|Det er oversatt til et annet språk.|Det er blitt forbudt å bruke. # Når symbolene på motstand selges uten saken, mister de kraft. Det er et tema flere kunstnere har arbeidet med. # Hvem tjener på protesten her?
5 # Medeleven din har laget et verk som sier det **motsatte** av det du mener. Hva er en god tilbakemelding? # si hva som virker, og still et spørsmål # si at verket er dårlig fordi du er uenig|si at det er fint, så slipper dere å diskutere|la være å si noe # Du kan skille mellom hvor godt noe er sagt, og om du er enig. Begge deler er verdt å snakke om. # Kan noe være godt laget og likevel feil?`,
  P: `1 # Kunst kan ta stilling i en sak. # Kunst må alltid være nøytral.
1 # Størrelsen på et bilde kan være en del av budskapet. # Størrelsen på et bilde betyr ingenting.
2 # Tekstil kan være politisk kunst. # Et teppe kan ikke protestere.
2 # Guerrilla Girls bruker tall som virkemiddel. # Tall kan ikke brukes i kunst.
3 # Materialet kan si noe om saken. # Materialet spiller ingen rolle når budskapet er viktig.
3 # Et bilde kan vise urett uten å ha tekst. # Protestkunst må ha et slagord.
4 # God protest tåler at andre stiller spørsmål. # Når saken er rett, bør spørsmål avvises.
4 # Reaksjonene på et verk kan fortelle noe. # Et verk som får kritikk, er mislykket.
5 # Protestkunst på en vegg krever lov fra eieren. # Når budskapet er viktig nok, kan du male på hvilken vegg som helst.
5 # Du kan kritisere en regel uten å henge ut en person. # Kunst om urett må vise navn og ansikt på den skyldige.`,
  B: `1 # protest # å vise tydelig at man er uenig
1 # urett # noe som er gjort galt mot noen
1 # samfunnskritikk # å peke på noe som bør endres i samfunnet
2 # realisme # kunst som viser livet slik det er
2 # antikrigskunst # kunst som viser hva krig gjør med folk
2 # dokumentarfoto # bilde som skal vise virkeligheten
3 # aksjon # noe som gjøres ute for å få oppmerksomhet
3 # sensur # å stoppe det andre vil si
3 # satire # humor som kritiserer makt
4 # ytringsfrihet # retten til å si det man mener
4 # avmakt # å ikke kunne påvirke det som skjer
5 # boikott # å la være å bruke noe i protest
5 # polemisk # skarp og argumenterende`,
  K: `1 # Hvordan blir en sak til et kunstverk? # finn en sak du bryr deg om|si den i én setning|velg materiale|lag en prøve|vis den til noen|gjør den ferdig # # Saken kommer før formen.
3 # Dere vil sette opp et verk i skolegården. Hva er en god rekkefølge? # skriv hva dere vil oppnå|spør rektor om lov|bygg verket|sett det opp trygt|snakk med dem som ser det|rydd bort # # Når trenger dere et ja?
4 # Hvordan undersøker du et protestverk? # beskriv hva du ser|finn ut hva som skjedde da det ble laget|finn ut hvem det var rettet mot|vurder hvilke virkemidler som er brukt|si hva du selv mener # # Meningen din står sterkest til slutt.`,
  Y: `1 # Krohg malte [fattige|konger] i et [stort|lite] format. #
2 # Hannah Ryggen [vevde|malte], og Lewis Hine [fotograferte|vevde]. #
3 # Isen i Ice Watch [smeltet|frøs] på torget. Materialet var en del av [budskapet|rammen]. #
4 # Satire retter seg mot dem som har [makt|lite makt]. Propaganda [skjuler|viser] ofte det som ikke passer. #
5 # Protest bør kritisere [handlinger|utseende]. På en vegg trenger du [lov fra eieren|bare en god sak]. #`,
  S: [{ n: [2, 5], sp: "Hva er grepet: vise, minnes eller forstyrre?", k: ["Vise det skjulte", "Minnes noen", "Forstyrre et sted"], hint: "Får det oss til å se noe, huske noen eller stoppe opp der vi går?", antall: 6, t: `0 # foto av barn på arbeid i en fabrikk
0 # maleri av en brødkø
0 # plakat med tall om lønnsforskjell
1 # et par sko for hver som døde
1 # en vegg med navn på dem som ble borte
1 # et lys for hver savnet
2 # is som smelter midt på torget
2 # tomme stoler foran rådhuset
2 # en benk pakket inn i sperrebånd` }],
  rask: `Malte brødkøen # Chr. Krohg # J.C. Dahl|Nikolai Astrup|Harald Sohlberg
Foto mot barnearbeid # Lewis Hine # Man Ray|Claude Monet|Paul Klee
Vevde om politikk # Hannah Ryggen # Oda Krohg|Kitty Kielland|Harriet Backer
Tegnet sorg og krig # Käthe Kollwitz # Mary Cassatt|Judith Leyster|Frida Hansen
Guernica # Picasso # Goya|Krohg|Munch
Guernica, årstall # 1937 # 1814|1889|1985
Gorillamasker # Guerrilla Girls # Bauhaus|Mázejoavku|De Stijl
Smeltende is på torg # Ice Watch # Trett|Etiopia|Guernica
Humor som kritiserer makt # satire # symmetri|stilleben|stafettpinne
Å stoppe det andre sier # sensur # sponsing|signatur|samtykke
Løe flyttet til Paris # Marianne Heske # Hannah Ryggen|Iver Jåks|Per Kleiva
Å male uten lov # skadeverk # satire|sitat|protokoll`
});

/* ============================== 18. KULTURARV OG LÅN ============================== */
const friQ = (r, n) => { const d = r.hel(1935, 1975), sv = d + 71; if (n < 4) return taloppg(r, `En kunstner døde i **${d}**. Opphavsretten varer i kunstnerens levetid og **70 år etter utløpet av dødsåret**. Hvilket år blir verkene frie?`, sv, [d + 70, d + 72, d + 50, d + 100], "", { losning: `De 70 årene regnes fra slutten av ${d}, altså til og med ${d + 70}. Fra **1. januar ${sv}** er verkene frie.`, hint: "Tellingen begynner først når dødsåret er over." }); const a = r.hel(1940, 1980), e = a + r.hel(4, 20), l = r.av(["et teppe", "en stol", "en plakat"]); return { type: "tall", sp: `To kunstnere laget ${l} sammen. Den ene døde i **${a}**, den andre i **${e}**. Hvilket år er verket fritt?`, svar: e + 71, enhet: "", losning: `Når flere har laget verket sammen, regnes det fra den som døde **sist**: ${e} + 70 = ${e + 70}. Fra 1. januar **${e + 71}** er det fritt.`, hint: "Hvem av de to teller?" }; };
const LANSP = [["Du strikker bestemors gamle mønster og skriver hvem som laget det.", 0], ["Du blir inspirert av hvordan Hokusai tegnet vann, og tegner en egen elv.", 0], ["Du lærer en flettemåte på kurs og forteller hvor den kommer fra.", 0], ["Du lager et eget mønster av planter der du bor, slik Morris gjorde i sin hage.", 0], ["Et firma trykker et hellig tegn på sokker.", 1], ["En butikk selger maskinlagde kopier som «ekte håndverk».", 1], ["Noen kler seg ut i en folkegruppes festdrakt for moro skyld.", 1], ["En designer kopierer et broderi fra en landsby og setter sitt eget navn på det.", 1]];
const lanQ = (r, n) => { const g = r.trekk(LANSP.filter(x => !x[1]), 3), b = r.trekk(LANSP.filter(x => x[1]), 3), s = r.hel(0, 2); if (s === 2) return { type: "sorter", sp: "Er dette et respektfullt lån?", kurver: ["Respektfullt", "Ikke respektfullt"], ting: r.bland([...g, ...b]).map(x => [x[0], x[1]]), losning: "Spør: Hvem har laget det? Er det hellig eller personlig? Har vi spurt? Sier vi hvor det kommer fra? Lager vi noe eget?", hint: "Hvem får æren, og hvem får pengene?" }; const v = s ? g[0] : b[0]; return { type: "valg", sp: s ? "Hvilket lån er mest **respektfullt**?" : "Hvilket lån er **minst** respektfullt?", svar: v[0], feil: (s ? b : g).map(x => x[0]), losning: s ? "Kilden er nevnt, eller metoden er brukt til noe eget." : "Noe som betyr mye for noen, er brukt uten å spørre, uten å si hvor det kommer fra, eller med feil navn på.", hint: "Hvem får æren, og er noe helt eget lagt til?" }; };
const paaQ = (r, n) => { const x = r.av([["bolgen", "baatturen", "Båten er kuttet, og flatene er store og rene, som i japanske tresnitt."], ["regnbro", "revue_blanche", "Få farger, store flater og motiv som kuttes av kanten."]].filter(y => F.KUNST[y[0]] && F.KUNST[y[1]])); return { type: "valg", sp: "Bildet til høyre er laget etter at japanske tresnitt ble kjent i Europa. Hva kan kunstneren ha lært av dem?", fig: rad([[F.kunstverk(x[0], { liten: true }), "Japan"], [F.kunstverk(x[1], { liten: true }), "Frankrike"]], 170), svar: "store, rene flater og uvanlige utsnitt", feil: ["å male med mange lag gjennomsiktig olje", "å vise dybde bare med skygger", "å legge på bladgull"], losning: `${x[2]} Påvirkningen gikk begge veier: Japanske kunstnere studerte også europeisk perspektiv.`, hint: "Se på kantene av bildet og på fargeflatene." }; };
Object.assign(FIG, { benin9: () => F.kunstverk("benin_plate", { maks: 300 }), jord9: () => F.kunstverk("jordbaertyv", { maks: 300 }) });
lag({
  id: "kh9-arv", kap: "Kunst og samfunn", navn: "Kulturarv og lån", ikon: "⇄", om: "Hva vi arver, hva vi låner, og hva som burde gis tilbake.",
  forklar: () => [
    { t: "Et mønster kan reise lenger enn noen av dem som tegnet det. På 1800-tallet kom japanske tresnitt til Paris. Malere der så store, rene flater og båter som ble kuttet av bildekanten. Snart gjorde de det samme på sin måte.", f: rad([[F.kunstverk("bolgen", { liten: true }), "Hokusai, ca. 1831"], [F.kunstverk("baatturen", { liten: true }), "Cassatt, 1893–94"]], 170) },
    { t: "**Kulturarv** er det en gruppe fører videre: bygninger og ting, men også kunnskap, sanger og måter å gjøre noe på. UNESCO har en liste over **immateriell** kulturarv. Der står blant annet nordisk klinkbåttradisjon (2021) og bunad (2024). En stavkirke er **materiell** kulturarv: Den kan du ta på.", f: F.bygg("stavkirke", { b: 190 }) },
    { t: "Arv blir også **laget om igjen**. William Morris så på fugler og jordbær i hagen sin og gamle vevnader, og tegnet noe nytt. Frida Hansen hentet motivet i dette teppet fra en norsk folkevise, men formen er helt hennes egen tid.", f: F.kunstverk("olaf_liljekrans", { tittel: true, maks: 260 }) },
    { t: "Når er et lån greit? Spør:\n1. Hvem har laget det?\n2. Er det hellig eller personlig?\n3. Har vi spurt?\n4. Sier vi hvor det kommer fra?\n5. Lager vi noe **eget**?\n\n**Kulturell appropriering** er å ta noe fra en kultur på en urettmessig måte, oftest der den som tar, har mest makt." },
    { t: "Noen ting ble ikke lånt, men **plyndret**. Støperne i kongedømmet Benin, i dagens Nigeria, laget denne platen til palasset. I februar 1897 angrep britiske soldater byen, og flere tusen kunstverk ble spredt til museer i Europa og USA.", f: F.kunstverk("benin_plate", { tittel: true, maks: 300 }) },
    { t: "Noe er på vei tilbake. I 2022 overførte Tyskland eierskapet til over 1000 gjenstander, og Horniman Museum i London til 72. British Museum har rundt 900 og har per 2026 ikke gitt dem tilbake. En britisk lov hindrer museet i å gi bort ting fra samlingen. Også denne masken ble tatt i 1897.", f: F.kunstverk("idia", { tittel: true, maks: 200 }) },
    { t: "**Opphavsretten** har en grense i tid: kunstnerens liv og 70 år etter. Et mønster som er gått i arv i hundre år, har ofte ingen kjent opphaver og er dermed fritt etter loven. Men **lov** og **greit** er ikke alltid det samme." },
    { t: "**Prøv selv (60 minutter):** Finn en ting i familien eller i nærheten med en historie: et mønster, en form eller en teknikk. Spør noen hvor den kommer fra. Tegn tre detaljer, og bruk **én** av dem i et nytt mønster for noe du bruker i dag. Du trenger ruteark, blyant og to farger.\n\n**Slik vet du at det virker:** En annen kan se slektskapet mellom det gamle og det nye, men aldri ta feil av dem. Skriv kilden på baksiden.", f: F.monsterrute(["hbbbbh", "bhrrhb", "brhhrb", "brhhrb", "bhrrhb", "hbbbbh"], { maks: 150 }) }
  ],
  X: [[1.4, 2, 5, friQ], [1.6, 1, 5, lanQ], [.7, 2, 4, paaQ]],
  T: `3 # Tegn én detalj fra et gammelt mønster, og gjør den om til et nytt mønster i fire ruter. # Detaljen er gjentatt i alle rutene|Noe er endret fra det gamle|Kilden står skrevet på arket # Behold formen og bytt retning, farge eller størrelse. Da kan slektskapet sees uten at det blir en kopi. # # kvadrat`,
  Q: `1 # Hva er **kulturarv**? # det en gruppe fører videre # det dyreste en familie eier|alt som er laget av stein|alt som står i en bok # Det kan være bygninger, ting, sanger, mat, språk og måter å lage noe på. # Hva betyr det å arve?
1 # Hva er et eksempel på **immateriell** kulturarv? # å kunne bygge en klinkbåt # en stavkirke|en gammel sølvskje|en statue av bronse # Immateriell betyr at det ikke er en ting du kan ta på. Kunnskapen sitter i hodet og hendene. # Hva kan ikke stå i en monter?
1 # Hva skjedde med kunstskattene i Benin by i **1897**? # De ble plyndret. # De ble gitt bort som gaver.|De ble gravd ned av kongen.|De ble smeltet om til mynter. # Byen ble brent, og verkene ble spredt til museer i Europa og USA. # Hvem angrep byen? # benin9
1 # Hvor hentet William Morris ideen til dette mønsteret? # fra fugler i hagen sin # fra et reklameblad|fra et kart over London|fra en drøm om havet # Trosten stjal jordbær, og det ble til et av de mest kjente mønstrene hans. # Hva gjør fuglene? # jord9
2 # Hvor i verden lå kongedømmet **Benin**, der platene ble laget? # i dagens Nigeria # i dagens Egypt|i dagens Brasil|i dagens India # Byen Benin ligger i Edo State i Nigeria. Nabolandet som heter Benin i dag, er et annet sted. # Det er ikke landet med samme navn.
2 # Hva hadde denne platen til **oppgave** der den hang? # å vise kongens makt # å holde på varmen i rommet|å være et brettspill|å dekke et hull i muren # Platene hang i palasset. De var laget av støpere som var organisert i laug. # Hvem er størst på platen? # benin9
2 # Hva kom på UNESCOs liste over immateriell kulturarv i **2024**? # bunad # Operaen i Oslo|vaffeljernet|Monolitten # Det er håndverket og bruken som står på listen, ikke en bestemt drakt. # Hva brukes mye 17. mai?
2 # En kunstner døde i 1955. Når ble verkene frie i Norge? # 1. januar 2026 # 31. desember 1955|1. januar 2005|1. januar 2055 # 1955 + 70 = 2025. Hele året 2025 må være over. # Regn 70 år fra slutten av dødsåret.
2 # Hvem kan lage **bunader** og nye mønstre bygd på gamle? # alle som lærer håndverket # bare museer|bare de som bor på gård|ingen, for alt er ferdig laget # Tradisjoner lever når noen bruker dem. Mange bunader er tegnet på 1900-tallet etter eldre plagg. # Hva skjer med en tradisjon ingen lærer?
3 # Hva er forskjellen på **inspirasjon** og **kopi**? # Inspirasjon gir noe eget. # Inspirasjon er alltid ulovlig.|Kopi er alltid finere laget.|Kopi er bare mulig med maskin. # Ideer og stiler er frie, men et bestemt vernet verk kan ikke kopieres uten lov. # Hva er lagt til?
3 # Maleren har kuttet båten med bildekanten og brukt store, rene flater. Hvor kan hun ha sett det før? # i japanske tresnitt # i egyptiske gravkamre|i norske stavkirker|i romerske mosaikker # Mary Cassatt samlet inntrykk fra japanske trykk, som var populære i Paris. # Hvilke bilder kom til Europa på 1800-tallet? # a:baatturen
3 # Hvorfor bør et museum skrive «**plyndret** i 1897» og ikke «samlet inn i 1897»? # Ordet forteller hva som skjedde. # Ordet er kortere på merkelappen.|Ordet gjør gjenstanden mer verdt.|Ordet skjuler hvem som gjorde det. # «Samlet inn» høres ut som plukking av skjell. Ordene på en merkelapp former hva vi tror. # Hva ser du for deg av hvert av ordene?
3 # Hva skjedde med stilen i norske hus rundt 1880–1910, da arkitekter så på **stavkirkene** igjen? # Det kom en ny dragestil. # Alle hus ble bygd uten vinduer.|Tre ble byttet ut med plast.|Husene ble malt i svart og gult. # Gammel kunst ble brukt til å vise hva som var «norsk» i en ny tid. # Hva sitter på mønet på en stavkirke?
3 # Et mønster fra en landsby er flere hundre år, og ingen vet hvem som laget det første. Hva sier **loven** vanligvis? # Mønsteret er fritt å bruke. # Mønsteret kan aldri brukes av noen.|Den som tegner det av først, eier det.|Landsbyen har vern i 70 år fra i dag. # Opphavsretten bygger på en kjent opphaver og et dødsår. Etter loven kan du bruke mønsteret, men det kan likevel være rett å spørre. Opphavsretten fanger ikke opp alt som betyr noe for en gruppe. # Er «lov» og «greit» det samme?
4 # Tyskland overførte i 2022 **eierskapet** til over 1000 gjenstander til Nigeria, men noen ble hengende i tyske museer. Er det en selvmotsigelse? # Nei, eieren kan låne ut det den eier. # Ja, for eierskap betyr at tingen må flyttes samme dag.|Nei, for museene eier fortsatt tingene.|Ja, for lån mellom land er forbudt. # Nå er det Nigeria som bestemmer om de skal hjem eller lånes ut. Makten er flyttet, selv om tingen ikke er det. # Hvem kan si nei etterpå?
4 # Hvilket argument for å **beholde** gjenstandene er svakest i dag? # «Bare vi kan ta vare på dem.» # «Mange får se dem hos oss.»|«Loven vår hindrer oss i å gi dem bort.»|«Vi har forsket på dem i hundre år.» # Det finnes fagfolk og museer mange steder. De andre utsagnene stemmer, men de avgjør ikke hva som er rett. # Hvilken påstand er ikke sann?
4 # Frida Hansen hentet motiv fra en folkevise i 1894. Hva **annet** enn motivet gjør teppet norsk for mange? # den gamle veveteknikken # størrelsen på teppet|fargen på rammen rundt|at det er laget av ull # Hansen gikk veien om tradisjonen, men stilen er samtidig med jugend i resten av Europa. # Hva er gammelt, og hva er nytt? # a:olaf_liljekrans
4 # En kjent motedesigner bruker et mønster fra et lite samfunn. Hva ville gjort lånet mer **rettferdig**? # avtale, kilde og del i inntektene # en litt annen farge på mønsteret|et større opplag, så flere får se det|en hemmelig kilde, så ingen blir lei seg # Spørsmålet er hvem som får æren, og hvem som får pengene. # Hva ville du krevd hvis det var ditt?
4 # Et gammelt hus skal **restaureres**. Maleren vil skrape bort alle de gamle lagene for å få det perfekt. Hva går tapt? # spor etter folk og tid # muligheten til å male igjen|retten til å bo i huset|fargen på den nye malingen # Hvert malingslag forteller om en tid. Konservatorer tar gjerne prøver og lar et lite felt stå. # Hva kan lagene fortelle?
5 # Klassen skal lage et teppe med «lokal kulturarv». Mange elever har familie fra andre land. Hva er det **beste** valget? # la alle velge noe som hører til stedet i dag # bare bruke mønstre fra før 1900|bare bruke det flest kjenner|la være å si hvor noe kommer fra # Stedet består av dem som bor der nå. Arv er noe vi gjør, ikke bare noe vi fikk. # Hvem er «vi»?
5 # Lokalmuseet har en utskåret maske fra et urfolk uten papirer på hvordan den kom dit. Hva bør museet **ikke** gjøre? # vente til noen klager # fortelle åpent at historien mangler|ta kontakt med folkegruppen|undersøke gamle brev og lister # Museet sitter med makten og kunnskapen, og bør ta første steg. # Hvem vet at gjenstanden er der?
5 # «Alt er lånt, så ingen kan eie en tradisjon.» Hvilket svar er **mest gjennomtenkt**? # Ja, men måten det skjer på betyr noe. # Det stemmer, og da kan vi ta hva vi vil.|Det er feil, for ingen har noen gang lånt noe.|Det stemmer bare for musikk og mat. # Kulturer har alltid påvirket hverandre. Maktforhold, respekt og æren til opphavet er det som skiller lån fra tyveri. # Må vi velge mellom alt og ingenting?
5 # Du har laget et mønster bygd på et broderi oldemoren til en venn sydde. Du vil selge det på kort. Hva gjør du **først**? # spør familien # selger ti kort og ser om noen reagerer|endrer én farge, så er det ditt|skriver at mønsteret er flere hundre år # Oldemorens verk kan også være vernet i 70 år etter at hun døde. Uansett er det deres historie du bruker. # Hvem kjenner historien?`,
  P: `1 # Kunnskap kan være kulturarv. # Bare ting på museum er kulturarv.
1 # Kunstnere har alltid lært av hverandre. # Ekte kunst er aldri påvirket av noe.
2 # Benin by ligger i dagens Nigeria. # Benin-platene kommer fra landet som heter Benin i dag.
2 # Verk er vernet i 70 år etter dødsåret. # Verk blir frie den dagen kunstneren dør.
3 # Ord som «plyndret» og «samlet inn» gir ulike bilder. # Det spiller ingen rolle hvilke ord museet bruker.
3 # Tradisjoner endrer seg når de brukes. # En tradisjon er bare ekte når den aldri endres.
4 # Noe kan være lovlig og likevel ikke greit. # Når loven ikke forbyr det, er det alltid greit.
4 # Eierskap kan overføres selv om tingen blir lånt ut. # Eierskap betyr at tingen må være hos eieren.
5 # Å nevne kilden er en del av et respektfullt lån. # Å nevne kilden svekker det du selv har laget.
5 # Et museum kan selv ta kontakt om noe med uklar historie. # Et museum bør vente til noen krever noe tilbake.`,
  B: `1 # kulturarv # det en gruppe fører videre
1 # tradisjon # noe som gjøres på samme måte gjennom tid
2 # immateriell # som ikke kan tas på
2 # plyndre # å ta med makt
2 # falt i det fri # ikke lenger vernet av opphavsrett
3 # opphav # der noe kommer fra
3 # restaurere # å sette i stand noe gammelt
3 # rapport # den delen av et mønster som gjentas
4 # tilbakeføring # å gi noe tilbake dit det hører hjemme
4 # konservator # fagperson som tar vare på gamle ting
4 # kulturell appropriering # å ta fra en kultur på en urettmessig måte
5 # proveniens # historien om hvem som har eid en ting
5 # nasjonalromantikk # retning som dyrket det man mente var norsk`,
  K: `2 # Sett hendelsene for Benin-platene i rekkefølge. # støperne lager platene til palasset|britiske soldater plyndrer byen|platene selges til museer i Europa og USA|noen museer gir eierskapet tilbake # # Fra 1500-tallet til i dag.
3 # Du vil bruke et gammelt mønster i noe nytt. Hva er en god rekkefølge? # finn ut hvor mønsteret kommer fra|spør om det betyr noe spesielt|tegn av en detalj|endre detaljen til noe eget|skriv hvem og hva du bygger på # # Hva må du vite før du tegner?
4 # Et museum finner en ting uten historie. Hva er en god rekkefølge? # let i gamle lister og brev|ta kontakt med miljøet den kan komme fra|del det dere vet|bli enige om hva som skal skje|endre merkelappen # # Vite, spørre, avtale, fortelle.`,
  Y: `1 # Ting du kan ta på, er [materiell|immateriell] kulturarv. Kunnskap er [immateriell|materiell]. #
2 # Benin by ligger i [Nigeria|Kenya] og ble plyndret i [1897|1697]. #
3 # Dør en kunstner i 1960, blir verkene frie 1. januar [2031|2030]. Det er [70|50] år etter at dødsåret er slutt. #
4 # Japanske tresnitt påvirket malere i [Paris|Benin]. De brukte store [flater|skygger] og kuttede motiver. #
5 # Historien om hvem som har eid en ting, heter [proveniens|rapport]. Å gi den tilbake heter [tilbakeføring|restaurering]. #`,
  S: [{ n: [1, 4], sp: "Er dette materiell eller immateriell kulturarv?", k: ["Materiell", "Immateriell"], hint: "Kan det settes i en monter?", t: `0 # en stavkirke
0 # en rosemalt kiste
0 # et sølvsmykke fra 1700-tallet
0 # en helleristning
0 # en gammel fiskebåt
1 # å vite hvordan man lafter et hus
1 # en slått som læres på gehør
1 # fortellingen om en nøkk
1 # å vite hvilke planter som farger gult
1 # ordene på en dialekt` }],
  rask: `Kan ikke tas på # immateriell # materiell|minimal|mineral
Bunad på UNESCOs liste # 2024 # 1994|2004|2014
Benin by plyndret # 1897 # 1597|1797|1957
Benin by ligger i # Nigeria # Egypt|Sudan|Marokko
Vern etter dødsåret # 70 år # 10 år|25 år|200 år
Død 1950, fri fra # 2021 # 2000|2020|2050
Død 1960, fri fra # 2031 # 2010|2030|2060
Jordbærtyven # William Morris # Thonet|Dresser|Tiffany
Sette i stand noe gammelt # restaurere # reservere|resitere|repetere
Hvem som har eid tingen # proveniens # perspektiv|proporsjon|profil
Gi tilbake # tilbakeføring # utlån|auksjon|kopiering
Hus med dragehoder # dragestil # funkis|gotikk|barokk`
});

/* ============================== 19. KUNSTNERE OG IDENTITET ============================== */
const SELV9 = [["rembrandt", "Rembrandt van Rijn", "malte rynkene sine uten å pynte på dem", "ærlighet og alder", "Ærlighet: Rynkene er malt uten pynt."], ["leyster", "Judith Leyster", "snur seg mot oss med penslene i hånda", "yrkesstolthet", "Yrkesstolthet: Hun viser fram penslene sine."], ["labille_guiard", "Adélaïde Labille-Guiard", "viser seg i silke ved staffeliet, med to elever", "at hun er lærer og kunstner", "Hun lærer bort: To elever står bak henne."], ["gogh_selv", "Vincent van Gogh", "bygger ansiktet av korte, fargede strøk", "uro i strøk og farge", "Uro: Strøkene er korte og går mange veier."], ["kollwitz_selv", "Käthe Kollwitz", "viser et alvorlig ansikt med få, mørke streker", "sorg og ettertanke", "Alvor: Blikket er tungt, og strekene er mørke."]];
const selvQ = (r, n) => { const x = r.av(SELV9), g = r.trekk(SELV9.filter(y => y !== x), 3), f = n > 3 ? 2 : r.hel(0, n > 2 ? 2 : 1); if (f === 0) return { type: "valg", sp: "Hvem har laget selvportrettet?", fig: F.kunstverk(x[0], { maks: 260, alt: "Et selvportrett" }), svar: x[1], feil: g.map(y => y[1]), losning: `**${x[1]}** (${F.KUNST[x[0]].ar}). Kunstneren ${x[2]}.`, hint: "Se på hvordan det er laget: strøk, streker, lys eller klær." }; if (f === 1) return { type: "valg", sp: `Hvilket bilde er av **${x[1]}**? Kunstneren ${x[2]}.`, svar: { f: F.kunstverk(x[0], { liten: true, maks: 150, alt: "Selvportrett 1" }) }, feil: g.map((y, i) => ({ f: F.kunstverk(y[0], { liten: true, maks: 150, alt: `Selvportrett ${i + 2}` }) })), losning: `${x[1]}: ${stor1(x[2])}. Det kan leses som ${x[3]}.`, hint: "Bruk beskrivelsen: Hva skal du se etter?" }; return { type: "valg", sp: "Hva kan selvportrettet vise? Velg tolkningen som er **godt begrunnet**.", fig: F.kunstverk(x[0], { maks: 260, alt: "Et selvportrett" }), svar: x[4], feil: ["Ingenting: Det er bare et ansikt som ser på oss.", "Dårlig samvittighet: Det har alle som maler seg selv.", "Hele livet: Kunstneren var alltid i dette humøret."], losning: "En god tolkning viser til noe i bildet. Et portrett viser et valg i ett øyeblikk, ikke hele mennesket.", hint: "Hvilket svar kan du peke på i bildet?" }; };
const AKAD = [["London", 1860], ["Stockholm", 1864], ["København", 1888], ["Paris", 1897]];
const akQ = (r, n) => { const [a, b] = r.trekk(AKAD, 2).sort((p, q) => p[1] - q[1]); return taloppg(r, `Kvinner slapp inn på kunstakademiet i **${a[0]}** i **${a[1]}** og i **${b[0]}** i **${b[1]}**. Hvor mange år skilte det?`, b[1] - a[1], [b[1] - a[1] + 10, Math.abs(b[1] - a[1] - 2) || 9, b[1] - a[1] + 3, 2 * (b[1] - a[1])], "år", { losning: `${b[1]} − ${a[1]} = **${b[1] - a[1]} år**. Før dette måtte kvinner som regel lære av familien eller betale for privattimer. Det forklarer noe av hvorfor det er færre av dem på gamle museumsvegger.`, hint: "Trekk det første årstallet fra det andre." }); };
const TID9 = [["Judith Leyster maler i Haarlem", 1630], ["Labille-Guiard viser seg med to elever", 1785], ["Kvinner får komme inn på akademiet i London", 1860], ["Kvinner får komme inn på École des Beaux-Arts i Paris", 1897], ["Käthe Kollwitz blir professor i Berlin", 1919], ["Linda Nochlin spør hvorfor det ikke finnes «store kvinnelige kunstnere»", 1971], ["Guerrilla Girls starter i New York", 1985]];
const tidI = (r, n) => { const l = r.trekk(TID9, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett i rekkefølge, fra eldst til nyest.", svar: l.map(x => x[0]), losning: l.map(x => `${x[1] === 1630 ? "Rundt 1630" : x[1]}: ${x[0]}.`).join(" "), hint: "Hva måtte skje før det neste kunne skje?" }; };
const INGR = [["bakgrunnen er full av verktøy", "yrke"], ["personen har på seg moren sin jakke", "familie"], ["speilbildet ser en annen vei", "tvil"], ["ansiktet er delt i to farger", "to tilhørigheter"], ["en koffert står åpen ved siden av", "oppbrudd"], ["håret er flettet sammen med røtter", "opphav"], ["øynene er dekket av en skjerm", "livet på nett"], ["personen er svært liten i et stort rom", "ensomhet"]];
const ingQ = (r, n) => { const l = r.trekk(INGR, 4); return r.sjanse(.5) ? { type: "par", sp: "Hva kan hvert grep fortelle i et selvportrett?", par: l.map(x => [stor1(x[0]), x[1]]), losning: "Dette er mulige lesninger. Et tegn får mening av resten av bildet og av den som ser.", hint: "Hva tenker du på først?" } : { type: "valg", sp: `I et selvportrett: ${l[0][0]}. Hvilket tema ligger **nærmest**?`, svar: stor1(l[0][1]), feil: l.slice(1).map(x => stor1(x[1])), losning: `**${stor1(l[0][1])}** ligger nærmest, men et bilde kan ha flere lag. Spør alltid hva som ellers er i bildet.`, hint: "Hva er tingen til vanlig et tegn på?" }; };
lag({
  id: "kh9-kunstneridentitet", kap: "Kunst og samfunn", navn: "Kunstnere og identitet", ikon: "◑", om: "Selvportrett, roller og hvem som har fått være med i kunsthistorien.",
  forklar: () => [
    { t: "Et selvportrett er ikke et speil. Det er et **valg**. Rembrandt var 53 år da han malte dette. Han lot rynkene være der og hendene nesten forsvinne i mørket. Han malte seg selv gjennom hele livet, og bildene er som en dagbok.", f: F.kunstverk("rembrandt", { tittel: true, maks: 260 }) },
    { t: "Hva kan en kunstner velge?\n- **blikk:** møter det deg eller ikke?\n- **klær og ting:** hvem vil du være?\n- **rom:** hvor hører du til?\n- **måten det er laget på:** rolig, vilt, nøyaktig?" },
    { t: "Adélaïde Labille-Guiard viser seg i silke ved staffeliet, og bak står to elever. Akademiet i Paris tok bare inn noen få kvinner. Hun arbeidet for at flere skulle slippe inn. Bildet er et portrett og et **argument** på samme tid.", f: F.kunstverk("labille_guiard", { tittel: true, maks: 270 }) },
    { t: "Judith Leyster var medlem av malerlauget i Haarlem. Etter at hun døde, trodde folk at bildene hennes var malt av andre. I 1893 ble hun oppdaget igjen. Hvor mange er ennå ikke funnet?", f: F.kunstverk("leyster", { tittel: true, maks: 280 }) },
    { t: "I 1971 spurte kunsthistorikeren Linda Nochlin hvorfor det ikke finnes «store kvinnelige kunstnere». Svaret var ikke evner, men **skoler og regler**. École des Beaux-Arts i Paris åpnet for kvinner først i 1897. En viktig grunn var at undervisningen brukte nakne modeller." },
    { t: "Frida Kahlo fra Mexico malte mer enn femti selvportretter. I *De to Fridaer* fra 1939 sitter hun ved siden av seg selv, den ene i europeisk kjole, den andre i drakt fra Tehuantepec. Marie Høeg og Bolette Berg i Horten tok lekne bilder som brøt med reglene for hvordan kvinner og menn skulle se ut." },
    { t: "Identitet er ikke én ting. Du er noen hos besteforeldrene dine, noen på trening og noen på nett. **Du bestemmer** hva du viser i et arbeid på skolen. Et portrett kan også skjule ansiktet, som her. Hva vet du likevel om personen?", f: F.kunstverk("japansk_lykt", { tittel: true, maks: 240 }) },
    { t: "**Prøv selv (60 minutter):** Lag et selvportrett **uten ansikt**. Velg fem ting, et rom og et lys som forteller hvem du er akkurat nå. Tegn, fotografer eller bygg det i en skoeske. Vis bare det du er komfortabel med å dele.\n\n**Slik vet du at det virker:** Bland bildene fra tre elever. En fjerde skal kunne si noe sant om hver av dere uten å vite hvem som er hvem." }
  ],
  V: { Q: 4.8 }, X: [[1.8, 1, 5, selvQ], [.8, 2, 4, akQ], [.8, 2, 5, tidI], [.9, 2, 5, ingQ]],
  T: `2 # Tegn et selvportrett uten ansikt. Bruk fem ting som forteller hvem du er nå. # Ansiktet er ikke med|Alle fem tingene kan kjennes igjen|Én ting er tydelig viktigst # Størrelse og plassering viser hva som betyr mest. Ting kan fortelle mer enn et ansikt. # # staaende
4 # Tegn deg selv to ganger i det samme bildet, i to ulike roller. # De to har ulik holdning|Klær eller ting viser rollen|Noe i bildet binder dem sammen # Avstanden og blikkene mellom de to forteller om rollene passer sammen. # # liggende`,
  Q: `1 # Hva er et **selvportrett**? # et bilde kunstneren lager av seg selv # et bilde av kunstnerens beste venn|et bilde uten farger|et bilde som henger hjemme # Det viser et valg: Slik vil jeg bli sett nå. # Hva betyr «selv»?
1 # Hva har kunstneren i hånda som forteller om **yrket** sitt? # pensler og palett # en bok og en fjær|et sverd|en fiolin # Judith Leyster snur seg fra arbeidet, som om vi nettopp kom inn. # Hva trenger en maler? # a:leyster
1 # Hva betyr **identitet** i kunsten? # hvem noen er # hvor mye et bilde er verdt|hvor stort et bilde er|hvilket år et bilde er laget # Familie, sted, språk, yrke og interesser kan alle være en del av den. # Hva svarer du på spørsmålet «hvem er du»?
1 # Hvor mange elever har maleren med seg i dette bildet? # to # ingen|fem|tolv # Labille-Guiard viste at hun også var lærer, i en tid da få kvinner fikk være med på akademiet. # Hvem står bak stolen? # a:labille_guiard
2 # Hvorfor malte Vincent van Gogh **seg selv** så ofte i Paris? # Modeller kostet penger. # Kongen hadde bestilt dem.|Han kunne ikke male andre.|Han ville bli kjent igjen på gata. # Et speil er gratis, og modellen er alltid til stede. Han malte over tjue selvportretter mens han bodde der. # Hvem er alltid ledig? # a:gogh_selv
2 # Hva skjedde med bildene til Judith Leyster etter at hun døde? # Andre fikk æren for dem. # De ble gitt til elevene hennes.|De ble malt over med svart.|De ble solgt til Japan. # I 1893 ble hun oppdaget igjen. # Hvem fikk æren?
2 # Når kunne kvinner begynne på **École des Beaux-Arts** i Paris? # 1897 # 1648|1789|1968 # Da hadde skolen vært åpen for menn svært lenge. Mange kvinner gikk i stedet på private skoler, som Académie Julian. # Det var rett før 1900.
2 # Hva er spesielt med **De to Fridaer** av Frida Kahlo? # Hun er med to ganger i samme bilde. # Hun har malt søsteren sin og moren sin.|Hun har malt bildet to ganger på ulike steder.|Hun har latt en annen male halvparten. # Den ene har europeisk kjole, den andre drakt fra Mexico. To tilhørigheter sitter side om side. # Hvor mange er hun?
2 # Hvorfor er Rembrandts selvportretter interessante å se **sammen**? # De viser ett menneske gjennom hele livet. # De viser nøyaktig samme uttrykk hver gang.|De er alle malt på samme dag.|De viser hvordan man blander gult. # Han tegnet og malte seg selv fra han var ung til han var gammel. # Hva endrer seg fra bilde til bilde? # a:rembrandt
3 # Labille-Guiard har på seg en kostbar silkekjole **mens hun maler**. Hva er mest sannsynlig? # Hun vil vise status og dyktighet. # Hun hadde ingen andre klær.|Hun var på vei til et bryllup.|Hun var redd for å fryse. # Ingen maler i sin fineste kjole. Den viser at hun er en person å regne med, og at hun mestrer å male silke. # Er det et øyeblikksbilde eller et valg? # a:labille_guiard
3 # Hva var hovedpoenget til **Linda Nochlin** i 1971? # Skolene og reglene hadde stengt kvinner ute. # Kvinner var ikke interessert i kunst.|Det fantes ingen kvinnelige kunstnere før 1971.|Kvinner malte i for små formater. # Når du ikke får opplæring, oppdrag eller plass på utstillinger, blir du heller ikke «stor». # Hva trenger noen for å bli kunstner?
3 # Kollwitz tegnet seg selv over hundre ganger. Hva kan bli synlig i **mange** bilder som ikke sees i ett? # hvordan livet satte spor # hvilken farge håret hadde|hvor hun kjøpte papiret|hvor lang tid én tegning tar # Dette er fra 1915, året etter at sønnen hennes ble drept i krigen. # Hva skjer med et menneske over tid? # a:kollwitz_selv
3 # Marie Høeg og Bolette Berg tok bilder der de byttet på hvordan **kvinner og menn** skulle kle seg og sitte. Hva viste det? # at rollene er noe vi lærer # at de ikke hadde egne klær|at fotografering var en mannsjobb|at bilder den gang var tilfeldige # Bildene ble kjent lenge etter at de var døde. # Hvem bestemmer hva som er «dameklær»?
3 # Hvorfor kan et bilde av **rommet ditt** være et selvportrett? # Tingene viser hva du liker. # Rommet ser ut som ansiktet ditt.|Alle bilder er selvportretter.|Rommet viser hvor høy du er. # Vincent van Gogh malte soverommet sitt også. Et rom kan si mer enn et ansikt. # Hva ville en fremmed lært av rommet?
4 # På en museumsvegg står det «Maleri av kona til en kjent kunstner». Hun var selv maler. Hva er **galt** med merkelappen? # Den sier ikke hvem hun var. # Den mangler prisen på maleriet.|Den er for kort til å henge på veggen.|Den burde stått på engelsk. # Skriv navnet hennes, årstallet og hva hun laget. Ingen forklarer Munch med hvem han var sønn av. # Ville det stått slik om en mann?
4 # En ung kunstner blir alltid spurt om **bakgrunnen** sin og aldri om teknikken. Hva kan være problemet? # Personen blir redusert til én ting. # Spørsmålene er for vanskelige å svare på.|Teknikken er uviktig i samtidskunst.|Bakgrunn har aldri noe med kunst å gjøre. # Identitet kan være viktig i et verk, men kunstneren bør få bestemme når det er det det handler om. # Hva blir ikke spurt om?
4 # Oda Krohg malte denne pastellen uten å vise ansiktet. Hvordan kan vi **likevel** få en følelse av personen? # gjennom holdning og lys # gjennom navnet i tittelen|gjennom prisen på lykta|gjennom årstallet i hjørnet # Kroppen er vendt mot natten, og lyset er varmt inne. Vi fyller ut resten selv. # Hva forteller kroppen? # a:japansk_lykt
4 # Museer kjøper nå flere verk av kvinner fra 1800-tallet. Noen sier at museene «skriver om historien». Hva er et godt svar? # De viser noe av det som ble utelatt. # Historien kan aldri endres, så det er feil.|De må fjerne alle verk av menn først.|Det er bare en måte å spare penger på. # Verkene fantes hele tiden. Det nye er at vi ser dem. # Hvem valgte ut den første historien?
4 # Et **filter** på telefonen gjør alle ansikter likere. Hva er forskjellen fra det Rembrandt gjorde? # Han så etter det som var eget. # Filteret bruker ekte farger, han brukte falske.|Filteret er ærligere enn et maleri.|Han brukte mer tid, ellers er det likt. # Begge velger hva som skal vises. Men det ene skjuler særpreg, og det andre leter det fram. # Hva skjer med rynkene?
5 # Oppgaven er: «Lag et arbeid om identitet.» En elev vil **ikke** fortelle om familien sin. Hva er den beste løsningen? # velge en annen del av identiteten # bli tvunget, for ellers er arbeidet ikke ærlig|finne på en familie og si at den er ekte|levere blankt ark uten forklaring # Identitet har mange deler, og du bestemmer selv hvilke du viser. Snakk med læreren. # Hvem eier historien din?
5 # Du lager et portrett av en **venn**. Vennen synes bildet er lite likt og litt sårende. Hva gjør du? # spør hva som føles feil # viser det likevel, for kunstneren bestemmer|sier at vennen ikke forstår kunst|sletter alt og slutter å tegne folk # Du eier tegningen, men bildet handler om et annet menneske. Samtalen kan gi et bedre portrett. # Hvem blir sett når bildet henger på veggen?
5 # En utstilling heter «Norske kunstnere». Hva er det mest **interessante** spørsmålet å stille til tittelen? # Hvem er regnet som norske her, og hvem mangler? # Hvor mange kunstnere er det plass til i salen?|Hvorfor står tittelen på norsk?|Hvem har fått jobben med å henge opp bildene? # Noen er født her, noen har flyttet hit, og noen tilhører et folk som bor i flere land. Ett ord tar med noen og stenger andre ute. # Hvem har bestemt grensen?
5 # Du skal vise tre sider av deg selv i **én** skulptur. Hvilken plan bruker rommet best? # en form som er ulik fra hver side # tre like figurer etter hverandre på rad|en flat tegning klistret på en plate|en form med tre ord skrevet på toppen # En skulptur kan skjule noe til du flytter deg. Da må den som ser, bli kjent med den. # Hva kan en skulptur som et bilde ikke kan?`,
  P: `1 # Et selvportrett viser et valg. # Et selvportrett viser alltid sannheten.
1 # Klær og ting kan fortelle om en person i et bilde. # Bare ansiktet kan fortelle hvem noen er.
2 # Mange kvinner ble stengt ute fra akademiene. # Kvinner begynte ikke å lage kunst før på 1900-tallet.
2 # Judith Leyster ble oppdaget på nytt i 1893. # Judith Leyster har vært berømt hele tiden.
3 # Et selvportrett kan være uten ansikt. # Et selvportrett må likne for å være godt.
3 # Kjønnsroller kan endre seg over tid. # Kjønnsroller har alltid vært de samme.
4 # Kunsthistorien er et utvalg noen har gjort. # Alle viktige kunstnere har alltid vært med i kunsthistorien.
4 # Kvinner bør omtales med eget navn, ikke som kona til noen. # Det er nok å skrive hvem en kvinnelig maler var gift med.
5 # Du bestemmer hva du vil vise om deg selv. # Et ærlig arbeid må vise alt om deg.
5 # Ett menneske kan høre til flere steder. # Hver person har bare én identitet.`,
  B: `1 # selvportrett # bilde man lager av seg selv
1 # identitet # hvem man er, og hvor man hører til
2 # staffeli # stativ maleren setter bildet på
2 # laug # forening for folk i samme håndverk før i tiden
2 # akademi # skole for kunstnere
3 # kjønnsroller # forventninger til hvordan gutter og jenter skal være
3 # attributt # ting som forteller hvem personen er
3 # iscenesettelse # å bygge opp en scene for bildet
4 # kanon # verkene mange regner som de viktigste
4 # stereotypi # forenklet forestilling om en hel gruppe
4 # representasjon # hvem som blir vist, og hvordan
5 # alter ego # en annen utgave av seg selv
5 # selvframstilling # måten man viser seg fram på`,
  K: `2 # Hvordan planlegger du et selvportrett? # skriv fem ord om deg|velg hva du vil dele|velg ting, rom og lys|lag tre små skisser|lag bildet # # Hva må avgjøres før du tegner?
3 # Du finner et gammelt maleri signert med bare «J.L.». Hva er en god rekkefølge? # se nøye på signatur og teknikk|sammenlikn med andre bilder|les om malere fra samme sted og tid|foreslå hvem det kan være|la andre fagfolk kontrollere # # Hva må du vite før du påstår noe?
4 # Dere skal undersøke hvem som er vist fram i en kunstbok. Hva er en god rekkefølge? # bestem hva dere vil telle|tell i hele boka|regn ut andelene|let etter dem som mangler|foreslå hvem som kunne vært med # # Regelen først, tallene etterpå.`,
  Y: `1 # Et bilde av seg selv heter [selvportrett|stilleben]. Det viser et [valg|speilbilde]. #
2 # Labille-Guiard malte seg selv med to [elever|barn]. Hun arbeidet for at flere [kvinner|konger] skulle inn på akademiet. #
3 # Nochlin mente at årsaken var [skolene og reglene|evnene]. Académie Julian var en [privat|statlig] skole som tok imot kvinner. #
4 # En forenklet forestilling om en gruppe er en [stereotypi|signatur]. Verkene mange regner som viktigst, kalles en [kanon|serie]. #
5 # I et arbeid om identitet bestemmer [du selv|klassen] hva du deler. Lager du bilde av andre, må du [spørre dem|bare signere]. #`,
  S: [{ n: [1, 4], sp: "Hva forteller tingen mest om i et portrett?", k: ["Yrke", "Interesse", "Tilhørighet"], hint: "Jobb, fritid, eller hvem personen hører sammen med?", antall: 7, t: `0 # pensler og palett
0 # stetoskop rundt halsen
0 # hjelm og verneklær
1 # et skateboard under armen
1 # et sjakkbrett i veska
1 # en stabel med tegneserier
1 # gitar på fanget
2 # farens gamle klokke
2 # et smykke fra besteforeldrene
2 # et bilde av familien i bakgrunnen
2 # et flagg fra landet familien kom fra` }],
  rask: `Bilde av seg selv # selvportrett # stilleben|landskap|karikatur
De to Fridaer # Frida Kahlo # Kollwitz|Leyster|Oda Krohg
Kahlo kom fra # Mexico # Spania|Chile|Italia
Oppdaget igjen i 1893 # Judith Leyster # Mary Cassatt|Kitty Kielland|Hannah Höch
Malte seg med to elever # Labille-Guiard # Leyster|Cassatt|Backer
Beaux-Arts tok inn kvinner # 1897 # 1797|1847|1957
Nochlin stilte spørsmålet # 1971 # 1871|1921|2011
Over hundre selvportretter # Kollwitz # Leyster|Morris|Arcimboldo
Foto i Horten # Høeg og Berg # Hine og Ray|Dahl og Gude|Lange og Hine
Forenklet bilde av gruppe # stereotypi # stafasje|staffeli|stilleben
Ting som viser hvem du er # attributt # atelier|akkord|aksent
Stativ til maleriet # staffeli # palett|podium|passer`
});

/* ============================== 20. FORDYPNING ============================== */
const planQ = (r, n) => { const u = r.av([4, 5, 6, 8]), t = r.av([60, 75, 90]), tot = u * t, p = r.av([10, 20, 25].filter(x => tot * x % 100 === 0)); if (n < 4) return taloppg(r, `Dere har **${u} økter** på **${t} minutter**. Dere setter av **${p} %** til reserve. Hvor mange minutter blir det?`, tot * p / 100, [tot * p / 100 + 30, t, tot - tot * p / 100, tot * p / 50], "minutter", { losning: `${u} · ${t} = ${tot} minutter. ${p} % av ${tot} er **${tall(tot * p / 100)} minutter**. Noe går alltid galt: lim som må tørke, et kutt som blir feil, en som er syk.`, hint: "Finn hele tiden først." }); const op = r.av([5, 10, 15]); return { type: "tall", sp: `Dere har **${u} økter** på **${t} minutter**. Hver økt går **${op} minutter** til å finne fram og rydde, og den siste økta er bare til presentasjon. Hvor mange minutter er igjen til å arbeide?`, svar: (u - 1) * (t - op), enhet: "minutter", losning: `${u} − 1 = ${u - 1} arbeidsøkter. ${t} − ${op} = ${t - op} minutter i hver. ${u - 1} · ${t - op} = **${(u - 1) * (t - op)} minutter**. Det er mye mindre enn ${tot}, og derfor bør planen lages med de virkelige tallene.`, hint: "Hvor mange økter er arbeidsøkter, og hvor lange er de egentlig?" }; };
const tidsQ = (r, n) => { const a = r.hel(2, 4), b = r.hel(1, 3), c = r.hel(2, 5), v = r.hel(1, 3), sek = a + b + c + v; const par = a + Math.max(b + v, c); return { type: "tall", sp: `En lampe trenger dette:\n- sage delene: **${a} timer**\n- male foten: **${b} ${b === 1 ? "time" : "timer"}** arbeid og **${v} ${v === 1 ? "time" : "timer"}** tørk\n- sy skjermen: **${c} timer**\n\nTo arbeider sammen. Sagingen må være ferdig før malingen kan begynne, og begge sager. Den ene maler, mens den andre syr. Hvor mange timer går det **minst** før alt er ferdig?`, svar: par, enhet: "timer", losning: `Først ${a} timer saging. Så går to ting samtidig: maling og tørk tar ${b} + ${v} = ${b + v} timer, og sying tar ${c}. Det lengste bestemmer: ${a} + ${Math.max(b + v, c)} = **${par} timer**.`, hint: "Hva kan skje samtidig, og hva må vente?" }; };
const VALG9 = [["Jeg vil lære å spikke en skje som er god å spise med.", 1], ["Jeg vil bli bedre til å tegne hender i bevegelse.", 1], ["Jeg vil finne ut hvordan lys påvirker stemningen i et portrett.", 1], ["Jeg vil prøve fem måter å gi tekstil struktur på.", 1], ["Jeg vil lage noe fint.", 0], ["Jeg vil ha en god karakter.", 0], ["Jeg vil jobbe med kunst.", 0], ["Jeg vil bruke tre.", 0], ["Jeg vil gjøre det samme som vennen min.", 0]];
const maalQ = (r, n) => { const g = r.trekk(VALG9.filter(x => x[1]), 3), d = r.trekk(VALG9.filter(x => !x[1]), 3); return r.sjanse(.6) ? { type: "valg", sp: "Hvilket mål er **best** for en fordypning?", svar: g[0][0], feil: d.map(x => x[0]), losning: "Et godt mål sier hva du skal undersøke eller lære, så du kan se om du har kommet dit. «Noe fint» kan ikke undersøkes.", hint: "Hvilket mål kan du sjekke til slutt?" } : { type: "sorter", sp: "Kan målet styre et arbeid over flere uker?", kurver: ["Tydelig mål", "For vagt"], ting: r.bland([...g, ...d]).map(x => [x[0], x[1] ? 0 : 1]), losning: "De tydelige målene sier hva som skal læres eller undersøkes. De vage kan bety nesten hva som helst.", hint: "Vet du hva du skal gjøre i neste økt?" }; };
const LOGG9 = [["Limet holdt ikke fordi flatene var støvete. Neste gang vasker jeg dem først.", 1], ["Prøvde tre blåtoner. Valgte den mørkeste, for da kom det hvite fram.", 1], ["Skålen sprakk ved hanken. Leiren der var for tørr da jeg festet den.", 1], ["I dag jobbet jeg med prosjektet mitt.", 0], ["Det gikk bra.", 0], ["Jeg malte. Det var gøy.", 0], ["Alt var dumt i dag, og ingenting virket.", 0]];
const loggQ = (r, n) => { const g = r.av(LOGG9.filter(x => x[1])), d = r.trekk(LOGG9.filter(x => !x[1]), 3); return { type: "valg", sp: "Hvilket **loggnotat** er mest nyttig senere?", svar: g[0], feil: d.map(x => x[0]), losning: "Det sier hva som skjedde, hvorfor, eller hva som ble valgt. Da kan du bruke det igjen, og andre kan følge tankene dine.", hint: "Hvilket notat lærer du noe av om tre uker?" }; };
const utstQ = (r, n) => { const h = r.av(["voksen", "barn", "rullestol"]), oy = { voksen: 160, barn: 110, rullestol: 118 }[h], navn = { voksen: "en voksen som står", barn: "et barn", rullestol: "en som sitter i rullestol" }[h], a = r.av([150, 200]); return { type: "sim", sp: `Arbeidet ditt skal henge så **${navn}** ser rett inn i midten av det. Still inn høyden, med høyst **10 cm** feil.`, sim: "utstillingsrom", start: { hoyde: h === "voksen" ? 210 : 200, avstand: a, hvem: h }, vis: ["hoyde"], maal: { hoyde: [oy - 10, oy + 10] }, riktige: { hoyde: h === "voksen" ? 160 : h === "barn" ? 110 : 120, avstand: a, hvem: h }, losning: `Øyehøyden er omtrent ${oy} cm, så midten av bildet bør ligge der. Kommer det mange ulike folk, er en høyde rundt 140 cm et godt kompromiss.`, hint: "Hvor høyt er øynene til den som ser?" }; };
lag({
  id: "kh9-fordypning", kap: "Kunst og samfunn", navn: "Fordypning: fra idé til resultat", ikon: "1 → n", om: "Velg noe du vil bli god på, planlegg tiden, før logg og vis fram valgene dine.",
  forklar: () => [
    { t: "Å fordype seg er å gjøre det samme lenge nok til at det blir **vanskelig på en ny måte**. Den første skjeen handler om å holde kniven. Den femte handler om hvordan den ligger i munnen." },
    { t: "Begynn med et spørsmål i stedet for et produkt:\n- «Hvordan får jeg tre til å kjennes mykt?»\n- «Hva gjør lys fra siden med et ansikt?»\n\nEt spørsmål gir deg noe å undersøke når det første forsøket ikke blir som du tenkte." },
    { t: "Lag en plan med **virkelige** tall. Har du seks økter på 75 minutter, går noe til å finne fram og rydde, og én økt til å vise fram. Sett av minst en femdel til det som går galt.", f: F.tabell([["Økt", "Hva", "Hvordan vet jeg at jeg er i rute?"], ["1", "undersøke, ti skisser", "jeg har valgt én"], ["2", "tre prøver i materialet", "én teknikk virker"], ["3–4", "lage", "alle delene finnes"], ["5", "sette sammen, reserve", "ferdig til å vises"], ["6", "vise og forklare", "tre valg er begrunnet"]]) },
    { t: "Gjør **prøver** før du begynner på det endelige. En prøve er liten, rask og svarer på ett spørsmål. Skriv på baksiden hva du gjorde: garn, pinne, temperatur, lim. Ellers må du finne det ut en gang til.", f: rad([[F.stoffprove("strikket", { b: 110 }), "prøve 1"], [F.stoffprove("tovet", { b: 110 }), "prøve 2"]], 120) },
    { t: "**Loggen** er minnet ditt. Ta et bilde etter hver økt, og skriv tre linjer: Hva gjorde jeg? Hva oppdaget jeg? Hva gjør jeg neste gang? Skriv også om det som ble feil. Det er ofte der læringen synes.", f: F.tabell([["Logg", "Økt 3"], ["Gjorde", "festet hanken på skålen"], ["Oppdaget", "den sprakk, for leiren var for tørr"], ["Neste gang", "feste hanken mens leiren er lærhard"]]) },
    { t: "Be om tilbakemelding **underveis**, når noe ennå kan endres. Still et bestemt spørsmål: «Ser du at figuren er sint?» gir mer enn «Er det fint?». Velg så selv hva du vil følge." },
    { t: "Når du viser fram, vis **veien**: en skisse, en mislykket prøve og det ferdige arbeidet. Heng midten av bildet i øyehøyde, omtrent 150 cm over gulvet, og litt lavere når mange av dem som ser, er barn eller sitter.", f: F.sim("utstillingsrom", { hoyde: 200, avstand: 200, hvem: "voksen" }) },
    { t: "**Prøv selv (20 minutter nå, så noen uker):** Skriv ett spørsmål du vil undersøke, tre ting du må lære, og hvem som kan hjelpe. Tegn en tidslinje med øktene du faktisk har, og merk hvor reserven ligger. Du trenger en skrivebok som bare er til dette.\n\n**Slik vet du at det virker:** Etter to økter skal en annen kunne lese loggen og fortelle hva du gjør neste gang." }
  ],
  X: [[1.2, 2, 5, planQ], [.8, 4, 5, tidsQ], [1, 1, 3, maalQ], [1, 1, 4, loggQ], [.8, 2, 5, utstQ]],
  T: `2 # Tegn en tidslinje for et arbeid over seks økter. # Alle seks øktene er med|Minst én økt er merket som reserve|Siste økt er til å vise fram # Når reserven er tegnet inn, føles den som en del av planen og ikke som et nederlag. # # liggende
3 # Tegn den samme detaljen fra arbeidet ditt fire ganger, med én endring hver gang. # Alle fire viser samme detalj|Bare én ting er endret fra bilde til bilde|Du har merket den du velger # Endrer du én ting om gangen, vet du hva som gjorde forskjellen. # # kvadrat`,
  Q: `1 # Hva betyr det å **fordype seg**? # å arbeide lenge med det samme # å lage så mange ulike ting som mulig|å gjøre seg ferdig fortest mulig|å arbeide helt alene uten hjelp # Når du har løst det enkle, oppdager du nye spørsmål. # Hva er det motsatte av å hoppe fra ting til ting?
1 # Hva er en **logg** til for? # å huske hva du gjorde og lærte # å vise hvem som er flinkest|å telle hvor mange ark du har brukt|å slippe å lage noe # Den gjør det også lettere å forklare valgene til slutt. # Hva har du glemt om tre uker?
1 # Hva er en **prøve** i et materiale? # et lite forsøk på forhånd # en test med karakter|et bilde av det ferdige arbeidet|det siste laget med maling # Den svarer på ett spørsmål, som om fargen dekker eller om limet holder. # Hva vil du vite før du bruker det fine materialet?
1 # Når bør du be om **tilbakemelding**? # mens du ennå kan endre noe # først når alt er levert|bare når du er fornøyd|bare hvis læreren krever det # Da kan du bruke det du får vite. # Når er det nyttig å høre at noe er skjevt?
2 # Hvilket spørsmål gir den mest **nyttige** tilbakemeldingen? # «Ser du hvem av de to som er sint?» # «Synes du at dette er blitt fint?»|«Liker du bildet mitt?»|«Er det bedre enn det forrige jeg laget?» # Et bestemt spørsmål gir et svar du kan bruke. «Fint» forteller ikke hva som virker. # Hvilket svar kan føre til en endring?
2 # Hvorfor bør du skrive på baksiden av **prøvene**? # så du kan gjøre det igjen # så læreren kan rette dem med rødt|så de blir tyngre og ligger rett|så ingen andre kan bruke dem # Garn, pinnetykkelse, lim og temperatur er lett å glemme. # Hva hjelper en vellykket prøve hvis du ikke husker hvordan?
2 # Hva bør **reservetiden** i planen brukes til? # det som tar lengre tid # å begynne på et helt nytt prosjekt|å finne et enklere mål|å skrive en lengre innledning # Blir den ikke brukt, kan du gjøre overflaten enda finere. # Hva skjer nesten alltid i et verksted?
2 # Hva er et **delmål**? # et steg på vei mot målet # et mål som bare gjelder halve klassen|et mål du har gitt opp|den delen av arbeidet som er enklest # «Etter økt to har jeg valgt teknikk» er et delmål du kan sjekke. # Hvordan vet du at du er i rute?
3 # Etter tre økter ser du at ideen ikke virker. Hva er det **beste** du kan gjøre? # skrive hvorfor, og endre planen # late som ingenting og fortsette|kaste loggen og begynne på nytt|si at oppgaven var for vanskelig # Et forkastet forsøk er kunnskap. I en fordypning teller veien like mye som resultatet. # Hva vet du nå som du ikke visste før?
3 # Du vil bli bedre til å tegne hender. Hvilken **øving** gir mest? # tjue raske tegninger av ekte hender # én hånd som du retter på i fem økter|å lese om hender uten å tegne|å tegne av en ferdig tegneseriehånd hver gang # Mange korte forsøk gir øyet og hånda flere sjanser til å lære. Se på en ekte hånd. # Hvor mange ganger får du prøvd?
3 # Hvorfor er det nyttig å se på **andres arbeider** midt i et prosjekt? # for å se hvordan de løste det # for å velge hvem du skal kopiere|for å finne ut om du bør gi opp|for å telle hvor mange som er bedre # Skriv ned hvem du så på, og hva du tok med deg. Det er vanlig arbeid for kunstnere. # Hva lette kunstnerne i Paris etter i japanske tresnitt?
3 # Hvilken bildetekst viser et **valg**? # «Kanten er rå, for jeg ville vise lagene i treet.» # «Dette er en bolle som jeg laget i kunst og håndverk i vår.»|«Laget i kunst og håndverk.»|«Bollen er 20 cm bred og laget av bjørk.» # Ordet «for» avslører begrunnelsen. Mål og materiale er også nyttig, men det er fakta, ikke valg. # Hvor står det hvorfor?
3 # Hva mister du hvis du bare viser det **ferdige** arbeidet? # tankene og forsøkene bak # materialet det er laget av|størrelsen på arbeidet|fargene # En skisse og en mislykket prøve gjør at andre forstår hva som var vanskelig. # Hva ser ikke publikum?
4 # To elever har laget hver sin krakk. Den ene er perfekt etter en ferdig oppskrift. Den andre har en liten skjevhet, men eleven har prøvd tre skjøter og forklart valget. Hvem har **fordypet** seg mest? # den som har undersøkt og begrunnet # den som har fulgt oppskriften nøyaktig|den som brukte dyrest materiale|den som ble ferdig først # Håndverket teller, men fordypning handler også om å utforske muligheter. # Hvem har lært noe nytt?
4 # Du får to **motsatte** råd: «Gjør bakgrunnen roligere» og «Bakgrunnen er det beste». Hva gjør du? # prøver begge i en skisse # følger den som sa det sist|følger den som er eldst|gjør ingenting, for rådene går i null # Rådene viser at bakgrunnen blir lagt merke til. Om det er bra, kommer an på hva bildet skal si. # Hva var spørsmålet ditt?
4 # Planen sprekker med én økt. Hva bør du kutte **først**? # det som er på siden av målet # presentasjonen, for den er kort|loggen, for den er bare notater|sikkerheten, for det går fort # Et tydelig spørsmål gjør det lettere å velge bort. Verneutstyr og rydding kan aldri kuttes. # Hva trengs for å svare på spørsmålet?
4 # Hvorfor bruker mange kunstnere **samme motiv** i flere år? # De oppdager noe nytt hver gang. # De har ikke lov til å bytte motiv.|De har bare ett bilde å se på.|De vil at alle bildene skal være like. # Monet malte den samme katedralen over 30 ganger i ulikt lys. Når motivet er kjent, blir de små forskjellene synlige. # Hva endrer seg når motivet er likt?
4 # En elev bruker en teknikk fra en film på nettet. Hva må med i presentasjonen? # kilden, og hva som er nytt # ingenting, for filmer på nett er frie|bare at teknikken er lært|en unnskyldning for at ideen er lånt # Å lære av andre er helt vanlig. Kilden gjør det tydelig hva som er lånt, og hva som er nytt. # Hva vil publikum vite?
5 # Du skal vurdere **ditt eget** arbeid. Hvilken setning er mest nyttig? # «Skjermen lyser som jeg ville, men foten er for lett.» # «Jeg er fornøyd med alt, og jeg ville ikke gjort noe annerledes.»|«Alt ble dårlig.»|«Jeg brukte mye tid på det.» # Den peker på én ting som virker, og én som bør bli bedre, og begge kan sees. # Hvilken setning gir deg noe å arbeide videre med?
5 # Målet ditt var å lage en stol som bærer 80 kg. Den bærer 60. Hvordan **presenterer** du det best? # viser hva som sviktet, og hva du ville gjort i neste utgave # sier at målet egentlig var 60 kg hele tiden, så ingen spør|viser den uten å nevne vekt|legger den bort og viser bare tegningene av stolen # Ærlige resultater er mer verdt enn pyntede. Ingeniører og designere arbeider slik hele tiden. # Hva kan andre lære av resultatet?
5 # Læreren spør: «Hvorfor akkurat **ull**?» Hvilket svar viser best at du har undersøkt? # «Jeg prøvde bomull også, men ull lot seg tove til form.» # «Fordi jeg liker ull.»|«Fordi vi hadde ull på skolen.»|«Fordi ull er et tradisjonelt materiale som mange har brukt før.» # Svaret viser en sammenlikning og en egenskap som passer til oppgaven. De andre kan være sanne, men viser ikke undersøkelsen. # Hvilket svar bygger på et forsøk?
5 # En gruppe på fire skal fordype seg sammen, men **én** gjør nesten alt. Hva er den beste løsningen underveis? # dele arbeidet på nytt # la det være, så blir resultatet best|klage når arbeidet er levert|levere fire helt ulike arbeider # Målet er at alle skal lære noe. Skriv avtalen i loggen, og snakk med læreren hvis det ikke hjelper. # Hva er målet med fordypningen?`,
  P: `1 # En mislykket prøve kan lære deg noe. # En mislykket prøve er bortkastet tid.
1 # Et godt mål sier hva du skal undersøke. # «Lage noe fint» er et tydelig mål.
2 # En plan bør ha tid til feil. # En god plan har ingen ledig tid.
2 # Loggen bør si hvorfor du valgte noe. # Loggen trenger bare å si hvilken dag det var.
3 # Du kan endre planen når du lærer noe nytt. # En plan må følges uansett hva som skjer.
3 # Mange korte øvinger kan gi mye læring. # Det er best å bruke all tiden på ett eneste forsøk.
4 # Å si hvem du har lært av, styrker arbeidet. # Å si hvem du har lært av, viser at du har jukset.
4 # Prosessen er en del av det som vises. # Publikum bør ikke få vite om det som gikk galt.
5 # Du kan velge bort et råd med en god grunn. # Alle råd må følges.
5 # Verneutstyr kan aldri kuttes for å spare tid. # Når tiden er knapp, kan man hoppe over verneutstyret.`,
  B: `1 # logg # notater om hva du gjorde og lærte
1 # skisse # rask tegning av en idé
1 # prøve # lite forsøk i materialet
2 # delmål # et steg på vei mot målet
2 # tidsplan # oversikt over hva som skal skje når
2 # reserve # tid som er satt av til det uventede
3 # prosess # veien fra idé til ferdig arbeid
3 # begrunnelse # hvorfor du valgte det du valgte
3 # portefølje # samling av arbeider og skisser
4 # refleksjon # å tenke gjennom hva du har gjort og lært
4 # vurderingskriterium # noe arbeidet skal måles mot
5 # iterasjon # en ny runde der du forbedrer det forrige
5 # problemstilling # spørsmålet arbeidet skal svare på`,
  K: `1 # Sett arbeidet i en fordypning i rekkefølge. # velg et spørsmål|undersøk og tegn skisser|lag prøver i materialet|lag det ferdige|vis det fram # # Når velger du materiale?
2 # Hva skriver du i loggen etter en økt? # hva jeg gjorde|hva jeg oppdaget|hva jeg gjør neste gang # # Fortid, tanke, framtid.
3 # Du får tilbakemelding fra en medelev. Hva er en god rekkefølge? # still et bestemt spørsmål|hør på hele svaret|skriv det ned|velg hva du vil bruke|prøv endringen # # Hva må skje før du bestemmer deg?
4 # Dere skal henge opp en utstilling. Hva er en god rekkefølge? # velg hvilke arbeider som er med|legg dem på gulvet for å prøve rekkefølgen|mål høyden|heng dem opp|sett opp merkelapper|gå gjennom rommet som en gjest # # Hva er enklest å flytte: noe på gulvet eller på veggen?`,
  Y: `1 # Et lite forsøk i materialet heter [prøve|utstilling]. Notatene heter [logg|ramme]. #
2 # En plan bør ha [reserve|bare arbeid]. Be om råd [underveis|etter levering]. #
3 # Endrer du [én|fem] ting om gangen, vet du hva som virket. Skriv det i [loggen|tittelen]. #
4 # Seks økter på 75 minutter er [450|360] minutter. En femdel av det er [90|75] minutter. #
5 # En ny og bedre runde heter [iterasjon|kopi]. Spørsmålet du vil svare på, er [problemstillingen|konklusjonen]. #`,
  S: [{ n: [1, 4], sp: "Når i arbeidet passer dette best?", k: ["I starten", "Midt i", "Til slutt"], hint: "Skal noe velges, lages eller vises?", antall: 7, t: `0 # skrive et spørsmål
0 # tegne ti raske skisser
0 # finne ut hvilket utstyr som finnes
0 # se hvordan andre har løst det
1 # prøve to typer lim
1 # spørre om noe bør endres
1 # sjekke om jeg er i rute
2 # skrive merkelapp
2 # velge hvilken skisse som skal vises
2 # fortelle hva jeg ville gjort annerledes` }],
  rask: `Notater underveis # logg # manus|faktura|fasit
Lite forsøk i materialet # prøve # utstilling|kopi|serie
Rask tegning av en idé # skisse # skygge|sokkel|signatur
Steg på vei mot målet # delmål # delstrek|delbilde|delta
Tid til det uventede # reserve # refleks|referat|ramme
Ny og bedre runde # iterasjon # imitasjon|illusjon|invitasjon
Samling av arbeider # portefølje # portrett|protokoll|portal
6 økter à 75 min # 450 min # 420 min|375 min|81 min
5 økter à 90 min # 450 min # 400 min|540 min|95 min
20 % av 450 min # 90 min # 45 min|20 min|225 min
Best tid for råd # underveis # etterpå|aldri|før idé
Spørsmålet du undersøker # problemstilling # stillbilde|punktum|målestokk`
});

}
