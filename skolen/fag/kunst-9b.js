/* Skolen: kunst og håndverk, 9. trinn, 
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

/* ============================== 5. SKANDINAVISK DESIGN ============================== */
const stabelQ = (r, n) => { const h = r.av([75, 78, 80, 82]), t = r.av([4, 5, 6, 8]), a = r.av([5, 6, 8, 10, 12]), sv = h + (a - 1) * t; if (n < 5) return { type: "tall", sp: `En stol er **${h} cm** høy. Når den stables, blir stabelen **${t} cm** høyere for hver ny stol. Hvor høy blir en stabel med **${a} stoler**?`, svar: sv, enhet: "cm", losning: `Den nederste er ${h} cm. Så kommer ${a - 1} stoler på ${t} cm hver: ${h} + ${a - 1} · ${t} = **${sv} cm**. Stoler som kan stables, sparer mye gulvplass i en sal.`, hint: "Den første stolen har full høyde. Hvor mange kommer oppå?" }; const tak = r.av([200, 210, 220]), m = Math.floor((tak - h) / t) + 1; return { type: "tall", sp: `Et lager har **${tak} cm** ledig høyde. Stolene er ${h} cm høye, og stabelen øker med ${t} cm for hver ny. Hvor mange stoler kan stå i én stabel?`, svar: m, enhet: "stoler", losning: `Over den nederste er det ${tak} − ${h} = ${tak - h} cm. ${tak - h} : ${t} = ${tall(runde((tak - h) / t, 1))}, så det er plass til ${m - 1} til. I alt **${m} stoler**. En så høy stabel må likevel sikres, så ingen får den over seg.`, hint: "Trekk fra den nederste stolen først, og rund av nedover." }; };
const serieQ = (r, n) => { const form = r.av([20000, 30000, 40000, 60000]), stk = r.av([80, 100, 120, 150]), a = r.av([100, 200, 500, 1000]), sv = runde(form / a + stk, 0); return taloppg(r, `En støpeform til en stol koster **${tall(form)} kr**. Materiale og arbeid koster **${stk} kr** per stol. Hva koster hver stol når det lages **${tall(a)}**?`, sv, [runde(form / a, 0), stk, sv + stk, runde((form + stk) / a, 0) + 1, runde(form / a * 2 + stk, 0)], "kr", { losning: `Formen fordeles på alle stolene: ${tall(form)} : ${tall(a)} = ${tall(form / a)} kr. Så kommer ${stk} kr: **${tall(sv)} kr**. Jo flere som lages, jo mindre betyr formen. Slik blir design billigere i store antall, men det forutsetter at noen trenger så mange.`, hint: "Hvor stor del av formen skal hver stol betale?" }); };
const TIDS = [["Den tyske skolen Bauhaus åpner", 1919], ["Arne Jacobsen tegner Myren", 1952], ["Utstillingen «Design in Scandinavia» åpner i USA", 1954], ["Hans Brattrud tegner Scandia", 1957], ["Tias Eckhoffs bestikk Maya kommer", 1960], ["Peter Opsviks barnestol som vokser med barnet, kommer", 1972], ["Operaen i Oslo åpner", 2008]];
const tidQ = (r, n) => { const l = r.trekk(TIDS, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge, fra eldst til nyest.", svar: l.map(x => x[0]), losning: l.map(x => `${x[1]}: ${x[0]}.`).join(" "), hint: "Skandinavisk design ble verdenskjent i 1950-årene. Hva kom før, og hva kom etter?" }; };
lag({
  id: "kh9-skandinavisk", kap: "Form og bokstaver", navn: "Skandinavisk design", ikon: "h", om: "Lyst tre, enkle former og ideen om gode ting for alle. Hva er sant, og hva er reklame?",
  forklar: () => [
    { t: "Se på stolen du sitter på. Noen har bestemt vinkelen i ryggen, hvor mange deler den har, og om den kan stables. God design merkes ofte ikke. Dårlig design merker du etter ti minutter.", f: F.stol("spisestol", { b: 170, navn: false, alt: "Tegning av en spisestol" }) },
    { t: "**Skandinavisk design** ble et kjent begrep i 1950-årene. Fra 1954 til 1957 reiste utstillingen «Design in Scandinavia» rundt til museer i USA og Canada. Folk så lyst tre, ull, glass og enkle former, og tenkte: Slik kan en hverdag også se ut." },
    { t: "Tre ideer går igjen:\n- **Funksjon:** Tingen skal virke godt i bruk.\n- **Materialet synes:** Tre får se ut som tre.\n- **Hverdag for mange:** Gode ting skal ikke bare være for de rike.\n\nDet siste er et ideal. Mange av de kjente stolene er svært dyre i dag.", f: rad([[F.stoffprove("bjork", { b: 110 }), "lyst tre"], [F.stoffprove("tovet", { b: 110 }), "ull"], [F.stoffprove("glass", { b: 110 }), "glass"]], 120) },
    { t: "Idéene kom ikke fra ingenting. Allerede rundt 1850 dampet Michael Thonet bøketre så det kunne bøyes. Stolen fikk få deler og kunne lages i store antall. Her **bestemmer måten den er laget på, formen**.", f: F.kunstverk("thonet", { tittel: true, maks: 240 }) },
    { t: "Noen navn er verdt å kjenne:\n- **Alvar Aalto** (Finland): møbler av bøyd tre.\n- **Arne Jacobsen** (Danmark): stolen Myren, 1952.\n- **Nanna Ditzel** (Danmark): møbler, tekstil og smykker.\n- **Grete Prytz Kittelsen** (Norge): emalje.\n- **Peter Opsvik** (Norge): barnestolen som vokser med barnet, 1972." },
    { t: "**«Form følger funksjon»** skrev arkitekten Louis Sullivan i 1896. Det er et godt spørsmål, men ingen lov. En kopp kan se ut på hundre måter og likevel virke. Formen forteller også noe om tid, smak og hvem tingen er laget for.", f: F.kunstverk("dresser", { tittel: true, maks: 260 }) },
    { t: "I dag er «skandinavisk» også et ord som **selger**. Et hvitt rom med en lys stol kan være laget hvor som helst. Og Skandinavia har alltid hatt sterke farger og mønstre også, fra rosemaling til Josef Franks trykte stoffer." },
    { t: "**Prøv selv (40 minutter):** Velg en stol hjemme. Mål setehøyde, bredde og dybde. Tell delene. Sitt i den i ti minutter og noter hvor det trykker. Tegn så én forbedring i målestokk 1:10.\n\n**Slik vet du at det virker:** En annen kan lese av målene dine og si hva som er endret, og hvorfor.", f: F.stol("krakk", { b: 150, alt: "Tegning av en krakk" }) }
  ],
  X: [[1.1, 2, 5, stabelQ], [1, 3, 5, serieQ], [.8, 2, 5, tidQ]],
  N: [{ n: [1, 4], f: (id, b) => F.stol(id, { b: b || 170, alt: "Tegning av et sittemøbel" }), navn: "Hva slags sittemøbel er dette?", vis: x => `Hvilken tegning viser en **${x}**?`, hva: "Hvilket møbel passer beskrivelsen til?", b: 120, l: `1 # pinnestol # pinnestol # stol med rygg av tynne, runde pinner
1 # klappstol # klappstol # stol som kan legges flat når den ikke er i bruk
1 # kontorstol # kontorstol # stol med hjul og sete som kan stilles
1 # barnestol # høy barnestol # stol som løfter et lite barn opp til bordet
2 # lenestol # øreklaffstol # polstret stol med vinger ved hodet
2 # trebeint # trebeint krakk # sete uten rygg som står støtt på ujevnt gulv # krakk
2 # barkrakk # barkrakk # høyt sete med støtte til føttene
2 # kubbestol # kubbestol # stol som er hogd ut av én stokk
3 # fluktstol # fluktstol # sammenleggbar stol med stoff som sete # klappstol` }],
  T: `2 # Tegn en stol med så få deler som mulig. Skriv antall deler ved siden av. # Stolen har sete og noe som støtter ryggen|Delene kan telles|Den ser ut til å stå støtt # Færre deler kan gjøre stolen billigere og lettere å reparere, men hver del må da tåle mer. # # staaende
4 # Tegn den samme koppen i tre utgaver: én for små barn, én for en som skjelver på hendene, og én for turen. # Alle tre er tydelig kopper|Håndtaket er ulikt i hver utgave|En pil viser hva som er tilpasset # Alle har funksjonen «drikke av», men brukeren er ulik. Derfor kan ikke funksjonen alene bestemme formen. # # liggende`,
  Q: `1 # Hva kjennetegner mye av det som kalles skandinavisk design? # enkle former og synlige materialer # tung forgylling på alle kanter|former som er vanskelige å bruke i hverdagen|plast som er malt så den likner marmor # Lyst tre, ull og glass i enkle former går ofte igjen. Det finnes også mye som er fargerikt. # Tenk på en lys trestol uten pynt.
1 # Hva betyr det at en stol har god **funksjon**? # Den virker godt til det den skal brukes til. # Den har vunnet en pris.|Den er laget av en kjent designer.|Den ser moderne ut på bilder i et magasin. # En spisestol skal være god å sitte i, lett å flytte og tåle daglig bruk. # Hva er en stol til?
1 # Hvilket materiale brukte Alvar Aalto mye i møblene sine? # bøyd tre # rustfritt stål|støpt betong|hugget marmor # Aalto var finsk arkitekt og formgav både bygninger og møbler. # Finland har mye bjørkeskog.
1 # Hvorfor er det praktisk at en stol kan **stables**? # Mange stoler tar liten plass når de ikke er i bruk. # Den blir mykere å sitte i.|Den trenger færre bein enn andre stoler.|Den blir billigere for hver gang den stables. # I en gymsal kan 200 stoler få plass langs én vegg. # Hvor ser du mange like stoler?
1 # Hvilke land regnes vanligvis med når man snakker om skandinavisk design? # Norge, Sverige og Danmark, og ofte Finland og Island # bare Norge og Danmark|Norge, Tyskland og Nederland|Sverige, Skottland og Irland # Finland og Island hører egentlig til Norden, men er ofte med når det gjelder design. # Hvor kom Alvar Aalto fra?
2 # Hva var «Design in Scandinavia»? # en utstilling som reiste rundt i USA og Canada # en møbelfabrikk i København|en lov om hvordan stoler skal lages|en skole for snekkere i Oslo # Den reiste fra 1954 til 1957 og gjorde nordisk design kjent for et stort publikum. # Tittelen er på engelsk. Hvem var den laget for?
2 # Hvem er kjent for emaljearbeider i klare farger? # Grete Prytz Kittelsen # Sverre Fehn|Peter Opsvik|Arne Jacobsen # Hun laget både smykker og kjøkkenting. Sverre Fehn var arkitekt, og de to andre er kjent for stoler. # Emalje er glass som smeltes på metall.
2 # Peter Opsvik tegnet en barnestol i 1972 der sete og fotbrett kan flyttes. Hva var ideen? # Stolen skal passe mens barnet vokser. # Stolen skal være lett å kaste når barnet blir stort.|Barnet skal sitte lavere enn de voksne.|Stolen skal kunne brukes som stige. # Barnet sitter ved det samme bordet som de andre, og stolen varer i mange år. # Hva endrer seg hos et barn på fem år? # p:barnestol
2 # Hvordan fikk Michael Thonet treet til å bli **buet**? # Han dampet det og bøyde det. # Han limte sammen små sirkler av papp.|Han lette etter trær som vokste i ring.|Han smeltet treet og helte det i en form. # Varm damp gjør fibrene myke en kort stund. Når treet tørker i formen, holder det buen. # Hva gjør varme og fukt med tre? # a:thonet
2 # Poul Henningsen tegnet lamper med mange skjermer. Hva skulle de hindre? # at lyset blendet # at pæren ble for tung|at lampa kunne flyttes|at rommet ble for varmt # Skjermene er plassert slik at du ikke ser rett inn i pæra, men likevel får lys på bordet. # Hva er ubehagelig med en naken lyspære?
3 # Stolen er laget av ett eneste stykke støpt plast. Hvilken fordel gir det? # Ingen skjøter kan løsne. # Den kan repareres ved å bytte ut ett bein.|Den kan formes om hjemme på kjøkkenbenken.|Den blir sterkere jo tynnere plasten er. # Verner Panton arbeidet med en slik stol. Ulempen er at hele stolen må byttes hvis den sprekker. # Hvor pleier en trestol å bli løs?
3 # Hva mener vi med at materialet får **vise seg selv**? # Tre ser ut som tre, og stål ser ut som stål. # Materialet står på en merkelapp under setet.|Tingen er gjennomsiktig, så vi ser innsiden.|Tingen er laget av bare ett materiale. # Det motsatte er plast med påtrykte åreringer, eller papp som er malt som marmor. # Hva er det motsatte av å late som?
3 # Mackintosh skar hull i sidene på denne tunge armstolen. Hva gjør hullene med uttrykket? # De slipper inn lys og gjør stolen lettere å se på. # De gjør at stolen kan brukes som bokhylle.|De viser at treet var for dårlig til å brukes helt.|De gjør stolen mye høyere enn den ellers ville vært. # Tomrommene er negativ form. De bryter opp de mørke flatene. # Dekk til hullene i tankene. Hva skjer? # a:mackintosh
3 # Denne tekanna er fra ca. 1879, men ser moderne ut. Hva er årsaken? # Den er satt sammen av enkle, geometriske former. # Den har mye pynt fra en eldre tid.|Den er laget av plast og kan vaskes i maskin.|Den mangler håndtak og må holdes med to hender. # Halvkule, rette rør og nesten ingen pynt. Dresser tegnet for produksjon på fabrikk. # Hvilke grunnformer ser du? # a:dresser
3 # Hvorfor blir en stol ofte **billigere** når det lages mange like? # Kostnaden til former og oppstart deles på flere. # Folk er villige til å betale mer for like ting.|Treet vokser fortere når behovet er stort.|En maskin bruker mindre materiale for hver ny stol. # En dyr støpeform betyr lite per stol når den brukes titusen ganger. # Hva betaler man bare for én gang?
3 # Hvilken påstand om **hverdagsdesign** passer best med ideen bak? # En suppeskje fortjener like mye omtanke som et slott. # Vanlige folk legger ikke merke til form.|Bare dyre ting bør tegnes av designere.|Hverdagsting bør byttes ut hvert år. # Mange designere arbeidet med bestikk, kopper og stoler nettopp fordi alle bruker dem hver dag. # Hvem skulle ha glede av tingene?
4 # «Form følger funksjon.» Hva er den beste **innvendingen**? # Flere former kan ha samme funksjon. # Funksjon er bare viktig for maskiner.|Form kan ikke tegnes før tingen er ferdig.|Ingen ting har egentlig noen funksjon. # Alle stoler er til å sitte i, men de ser svært ulike ut. Tid, smak, pris og kultur er også med og bestemmer. # Hvor mange ulike kopper har du sett?
4 # Mange kjente skandinaviske stoler var ment for vanlige folk, men er blitt luksusvarer. Hvilken forklaring er **svakest**? # Dyre stoler er alltid bedre å sitte i. # De lages ofte med mye arbeid for hånd.|Kjente navn gjør at folk vil betale mer.|Gamle utgaver er sjeldne, og samlere vil ha dem. # Pris sier noe om arbeid, etterspørsel og navn, ikke nødvendigvis om hvor godt du sitter. # Hvilken påstand kan du motbevise ved å sette deg?
4 # En butikk selger «skandinavisk» bord laget i et helt annet land. Hva forteller ordet da egentlig? # hvilken stil bordet har # hvor treet har vokst|hvem som har snekret det|hvor lenge det kommer til å vare # Ordet beskriver utseendet og en stemning. Vil du vite hvor og hvordan det er laget, må du spørre. # Er ordet et sted eller en stil her?
4 # Nora Gulbrandsen formga porselen, og Nanna Ditzel møbler. Hvorfor er navn som deres verdt å lete etter? # Kvinners arbeid er ofte blitt mindre omtalt. # Bare kvinner arbeidet med porselen og møbler.|De har laget alt vi kaller skandinavisk design.|Tingene deres er dyrere enn alle andres. # Historien blir skrevet av noen som velger. Leter vi, finner vi flere som har vært med på å forme hverdagen. # Hvem bestemmer hvilke navn vi hører?
4 # Hva er mest **skandinavisk** ved et rosemalt skap, en fargerik billedvev og en lys, enkel krakk? # Alle tre, for tradisjonen har mange uttrykk. # Bare krakken, for resten har for mange farger.|Bare skapet, for det er eldst av de tre.|Ingen, for skandinavisk design skal være hvitt. # Bildet av at alt nordisk er lyst og enkelt, er ett utvalg, gjort mest kjent i 1950-årene. # Hva har folk her pyntet hjemmene med?
5 # Du skal kritisere en designstol. Hvilken setning er en **god** kritikk? # «Ryggen er vakker, men den stopper der jeg trenger støtte.» # «Den er skandinavisk, og da er den bra.»|«Jeg liker den ikke, og flere er enige med meg.»|«Den er dyr, så noen må jo ha tenkt på alt.» # Den nevner en bestemt del og sier hva den gjør i bruk. # Hvilken kan designeren gjøre noe med?
5 # Et firma lager nye utgaver av en stol fra 1957, tegnet av en designer som døde i 2017. Hvem må vanligvis si ja? # de som har arvet rettighetene # ingen, for designeren er død|staten, som eier all gammel design|den som eier en av de første stolene # Vernet varer lenge etter at en skaper er død. Derfor kan du ikke lage og selge kopier av slike stoler. # Forsvinner retten når skaperen dør?
5 # En skole må velge mellom én stol til 2000 kr som varer i 25 år og kan repareres, og en til 600 kr som varer i 5 år. Hva er riktig regning? # 80 kr i året mot 120 kr i året # 2000 kr i året mot 600 kr i året|25 kr i året mot 5 kr i året|de koster like mye i lengden # 2000 : 25 = 80 og 600 : 5 = 120. Den dyre er billigst per år, men skolen må ha pengene nå. Det er et ekte dilemma. # Del prisen på antall år.
5 # En designer sier: «Jeg fjerner alt som ikke trengs.» Når kan dette bli et **problem**? # når det som fjernes, var til hjelp for noen # når tingen blir lettere å vaske|når tingen får færre deler å skru på|når tingen passer i flere rom # En dør uten håndtak kan være elegant, men hvem skjønner hvordan den åpnes? Armlener kan se unødvendige ut til du trenger dem for å reise deg. # Hvem bestemmer hva som trengs?`,
  P: `1 # Skandinavisk design er kjent for enkle former. # Alt som er laget i Norge, er skandinavisk design.
1 # En stol som stables, sparer plass. # En stol som stables, må ha hjul.
2 # Utstillingen «Design in Scandinavia» gjorde nordisk design kjent i Amerika. # Skandinavisk design ble først kjent etter år 2000.
2 # Peter Opsvik tegnet en barnestol som kan stilles. # Barnestolen til Opsvik må byttes hvert år.
3 # Produksjonsmåten kan påvirke formen. # Formen er alltid bestemt før noen tenker på hvordan tingen skal lages.
3 # Mange like gjør at støpeformen koster mindre per stol. # Støpeformen koster like mye per stol uansett antall.
4 # «Skandinavisk» brukes også som reklameord. # «Skandinavisk» på en lapp betyr at tingen er laget i Skandinavia.
4 # Nordisk formgivning har også sterke farger. # I Norden har folk alltid foretrukket hvitt og grått.
5 # Ting med samme funksjon kan ha ulik form. # Når funksjonen er bestemt, finnes det bare én riktig form.
5 # Møbeldesign kan være vernet lenge. # Når en designer er død, kan alle selge kopier.`,
  B: `1 # funksjon # det tingen skal gjøre
1 # designer # en som planlegger hvordan ting skal virke og se ut
1 # polstret # kledd med noe mykt under stoffet
2 # formbøyd # bøyd med damp eller lim over en form
2 # serieproduksjon # å lage mange like
2 # ergonomisk # tilpasset kroppen
3 # funksjonalisme # stil der bruken skal bestemme formen
3 # brukskunst # vakre ting som er laget for å brukes
3 # støpeform # hul form som kan brukes mange ganger
4 # ideal # noe man strekker seg etter
4 # tidløs # noe som ikke virker gammeldags med årene
5 # designvern # retten til å bestemme over en form
5 # demokratisk design # tanken om gode ting til alle, ikke bare til noen få`,
  K: `2 # Hvordan ble en stol av bøyd tre til på 1800-tallet? # lange stenger ble saget|stengene ble dampet|de ble bøyd rundt en form|de tørket og ble stive|delene ble skrudd sammen # # Når er treet mykt nok til å bøyes?
3 # Du skal undersøke en stol som en designer. Hva er en god rekkefølge? # sett deg og kjenn etter|mål setehøyde og dybde|tell delene og finn skjøtene|skriv hva som virker, og hva som ikke gjør det|tegn én forbedring # # Bruk før mening, mening før forslag.
4 # En fabrikk skal lage en ny stol. Hva er en vanlig rekkefølge? # finn ut hvem den er til|bygg en enkel prototype|la noen sitte i den lenge|bestem materiale og produksjonsmåte|lag støpeform og verktøy|start serien # # Støpeformen er dyr. Når tør du å bestille den?`,
  Y: `1 # Skandinavisk design er kjent for [lyst tre|forgylling] og [enkle|kompliserte] former. #
2 # «Design in Scandinavia» reiste rundt i [USA og Canada|Asia] i [1950-årene|1990-årene]. #
3 # Thonet [dampet|smeltet] treet. Da kunne stolen lages av [få|svært mange] deler. #
4 # «Form følger funksjon» er et godt [spørsmål|bevis], men flere [former|materialer] kan ha samme funksjon. #
5 # Et ord som «skandinavisk» kan vise til en [stil|fabrikk], og ikke til [stedet|fargen] der tingen er laget. #`,
  S: [{ n: [1, 3], sp: "Handler utsagnet mest om funksjon, materiale eller uttrykk?", k: ["Funksjon", "Materiale", "Uttrykk"], hint: "Bruk, stoff eller utseende?", t: `0 # den kan stables
0 # den er lett å flytte
0 # føttene når gulvet
0 # ryggen støtter der det trengs
1 # den er laget av bjørk
1 # setet er av ull
1 # beina er av stål
2 # den virker rolig og lett
2 # buen minner om en bølge
2 # den ser streng ut` }, { n: [3, 5], sp: "Hvilken påstand kan undersøkes, og hva er en smakssak?", k: ["Kan undersøkes", "Smakssak"], hint: "Kan du måle, telle eller slå opp?", t: `0 # stolen veier under 4 kg
0 # setet er 45 cm over gulvet
0 # stolen består av fem deler
0 # den ble tegnet i 1957
0 # den tåler 110 kg
1 # den er penere enn den gamle
1 # den passer best i hvite rom
1 # den virker lun
1 # den er litt kjedelig` }],
  rask: `Bøyde tre med damp # Thonet # Panton|Fehn|Kittelsen
Myren, 1952 # Arne Jacobsen # Alvar Aalto|Peter Opsvik|Hans Brattrud
Norsk emaljekunstner # Kittelsen # Ditzel|Aalto|Panton
Barnestol som vokser # Peter Opsvik # Poul Henningsen|Kaare Klint|Josef Frank
Lamper som ikke blender # Henningsen # Wegner|Eckhoff|Brattrud
Finsk arkitekt, bøyd tre # Alvar Aalto # Arne Jacobsen|Sverre Fehn|Kaare Klint
Bestikket Maya # Tias Eckhoff # Nanna Ditzel|Hans Wegner|Aino Aalto
Stol i ett plaststykke # Panton # Thonet|Klint|Opsvik
Å lage mange like # serie # unika|prototype|modell
2000 kr på 20 år # 100 kr i året # 40 kr i året|200 kr i året|20 kr i året
Laget for å brukes # brukskunst # skulptur|maleri|installasjon
Norsk arkitekt # Sverre Fehn # Josef Frank|Verner Panton|Hans J. Wegner`
});

/* ============================== 6. GRAFISK DESIGN ============================== */
const FEILPL = { kontrast: ["Teksten har for lik farge som bakgrunnen.", "Gi teksten en mye lysere farge enn bakgrunnen."], hierarki: ["Alt er like stort, så ingenting er viktigst.", "Gjør overskriften mye større enn resten."], trang: ["Det er ingen marger, og delene kolliderer.", "Gjør delene mindre, og gi dem luft rundt."], rotete: ["Det er for mange skrifter og farger.", "Velg to skrifter og to–tre farger."], bunnrot: ["Bakgrunnen forstyrrer teksten.", "Rydd bakgrunnen til én rolig flate."] };
const plakatQ = (r, n) => { const s = r.av(Object.keys(FEILPL)), t = r.av(["konsert", "loppemarked", "rydding"]), a = r.trekk(Object.keys(FEILPL).filter(x => x !== s && !(s === "hierarki" && x === "trang") && !(s === "trang" && x === "hierarki")), 3), i = r.sjanse(.5) ? 0 : 1; return { type: "valg", sp: i ? "Hva er det **første** du bør rette på denne plakaten?" : "Hva er den største svakheten ved denne plakaten?", fig: F.plakat(t, s), svar: FEILPL[s][i], feil: a.map(x => FEILPL[x][i]), losning: [{ t: `${FEILPL[s][0]} Slik kan den bli:`, f: F.plakat(t, "god") }], hint: "Mys med øynene. Hva blir borte, og hva forstyrrer?" }; };
const LYS9 = h => { const [a, b, c] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * a + .7152 * b + .0722 * c; }, KONTR = (a, b) => { const x = LYS9(a), y = LYS9(b); return runde((Math.max(x, y) + .05) / (Math.min(x, y) + .05), 1); };
const PARF = [["gult på hvitt", "#f5d400", "#ffffff"], ["lyst grått på hvitt", "#b8b8b8", "#ffffff"], ["rødt på svart", "#c01818", "#111111"], ["svart på gult", "#111111", "#f5d400"], ["hvitt på mørkeblått", "#ffffff", "#14285a"], ["rødt på grønt", "#d02020", "#2f8a3c"], ["mørkegrønt på krem", "#14432a", "#faf3e0"], ["lyseblått på hvitt", "#8cc8f0", "#ffffff"], ["mørkebrunt på hvitt", "#4a2c18", "#ffffff"], ["oransje på rødt", "#f08a1e", "#c62828"]].map(x => [...x, KONTR(x[1], x[2])]);
const lapp9 = x => `<div style="background:${x[2]};color:${x[1]};font-weight:700;font-size:20px;padding:12px 8px;border-radius:8px;border:1px solid #8884;text-align:center">Lørdag kl. 12</div>`;
const kontrQ = (r, n) => { const god = PARF.filter(x => x[3] >= 7), daa = PARF.filter(x => x[3] < 3), x = r.av(PARF); if (n < 3) { const s = r.av(god); return { type: "valg", sp: "Hvilken lapp er lettest å lese på avstand?", svar: { f: lapp9(s) }, feil: r.trekk(daa, 3).map(y => ({ f: lapp9(y) })), losning: `${stor1(s[0])} har størst forskjell mellom lyst og mørkt. Kontrasten er omtrent ${tall(s[3])} : 1.`, hint: "Det er forskjellen i **lyshet** som teller, ikke hvor sterke fargene er." }; }
  const ok = x[3] >= 4.5, V = ["Ja, kontrasten er høy nok.", "Nei, kontrasten er for lav."]; return { type: "valg", sp: `Kravet til vanlig tekst på nettsider er en kontrast på minst **4,5 : 1**. Lappen har **${tall(x[3])} : 1**. Holder den?`, fig: `<div style="max-width:220px;margin:auto">${lapp9(x)}</div>`, svar: V[ok ? 0 : 1], feil: [V[ok ? 1 : 0], "Ja, for fargene er sterke nok.", "Nei, for tekst må alltid være svart."], losning: `${tall(x[3])} er ${ok ? "minst så mye som" : "mindre enn"} 4,5. ${ok ? "Forskjellen i lyshet er stor nok." : "Fargene er for like i lyshet, selv om de er ulike i fargetone."} Tallet regnes ut fra hvor lyse fargene er, og det finnes gratis verktøy som måler det.`, hint: "Sammenlikn de to tallene." }; };
const spalteQ = (r, n) => { const [navn, b] = r.av([["A4", 210], ["A3", 297]]), m = r.av([15, 20, 25]), a = r.av([2, 3, 4]), g = r.av([4, 5, 6]), sv = (b - 2 * m - (a - 1) * g) / a; if (sv * 10 % 1) return spalteQ(r, n); return { type: "tall", sp: `Et ${navn}-ark er **${b} mm** bredt. Margene er **${m} mm** på hver side. Du vil ha **${a} spalter** med **${g} mm** mellomrom. Hvor bred blir hver spalte?`, svar: sv, enhet: "mm", losning: `${b} − 2 · ${m} = ${b - 2 * m} mm. Mellomrommene tar ${a - 1} · ${g} = ${(a - 1) * g} mm. Det som er igjen, ${b - 2 * m - (a - 1) * g} mm, deles på ${a}: **${tall(sv)} mm**.`, hint: `Med ${a} spalter er det ${a - 1} mellomrom.` }; };
const arealQ = (r, n) => { const f = r.av([2, 3]), a = r.av([10, 15, 20, 30]), t = r.av(["eple", "bok", "hund"]); return { type: "valg", sp: `Skolen lånte ut ${a} bøker i 2024 og ${a * f} i 2025. Figuren for 2025 er tegnet ${f === 2 ? "dobbelt" : "tre ganger"} så høy **og** ${f === 2 ? "dobbelt" : "tre ganger"} så bred. Hvor mange ganger større ser den ut?`, fig: F.infografikk({ slag: "stor", data: [["2024", a], ["2025", a * f]], tittel: "Utlånte bøker", feil: "areal" }), svar: `${f * f} ganger`, feil: [`${f} ganger`, `${f + 1} ganger`, `${f * f * 2} ganger`], losning: `Flata blir ${f} · ${f} = **${f * f}** ganger så stor, men tallet er bare ${f} ganger så stort. Bruk heller ${f} like store figurer, eller søyler som starter på 0.`, hint: "Øyet ser flata, ikke bare høyden." }; };
lag({
  id: "kh9-grafiskdesign", kap: "Form og bokstaver", navn: "Grafisk design", ikon: "▦", om: "Få folk til å stoppe, lese i riktig rekkefølge og huske det viktigste.",
  forklar: () => [
    { t: "En plakat på en vegg får kanskje to sekunder. På den tiden må den svare på: Hva er dette? Angår det meg? Når og hvor? Alt annet må vente.", f: F.plakat("konsert", "god") },
    { t: "**Hierarki** er rekkefølgen øyet leser i. Den lages med størrelse, farge og plassering. Bestem hva som er nummer én, to og tre **før** du tegner. Er alt viktig, er ingenting det.", f: F.plakat("loppemarked", "god", { linjer: true }) },
    { t: "Et **rutenett** er usynlige hjelpelinjer som delene legges etter. Det gir like marger og like avstander, og det gjør arbeidet raskere. Når alt annet ligger på plass, blir det **ene** som bryter rutenettet, svært tydelig." },
    { t: "**Kontrast** handler mest om lyshet. Rødt på grønt er to sterke farger, men de er nesten like mørke, og noen ser dem omtrent likt. For vanlig tekst på nett er kravet minst 4,5 : 1.", f: rad([[lapp9(PARF[4]), `${tall(PARF[4][3])} : 1`], [lapp9(PARF[5]), `${tall(PARF[5][3])} : 1`]], 170) },
    { t: "**Tomrom** er ikke bortkastet plass. Det skiller ting fra hverandre og løfter fram det viktige. Det som hører sammen, står tett. Det som ikke gjør det, får avstand.", f: rad([[F.plakat("konsert", "trang"), "uten luft"], [F.plakat("konsert", "god"), "med luft"]], 170) },
    { t: "Også tall kan formgis ærlig eller uærlig. Når aksen starter på 35 og ikke på 0, ser en liten forskjell enorm ut. Se alltid på tallene på aksen før du ser på søylene.", f: F.infografikk({ slag: "soyler", data: [["9A", 40], ["9B", 44], ["9C", 48]], tittel: "Bøker lånt", feil: "akse" }) },
    { t: "Slik prøver du et utkast: Heng det på en vegg, gå fem meter unna og **mys**. Det du fortsatt ser, er hierarkiet ditt. Vis det så til en som ikke kjenner saken, i tre sekunder, og spør hva de husker." },
    { t: "**Prøv selv (45 minutter):** Lag en A4-plakat for noe som faktisk skal skje. Du trenger papir, tusj og linjal. Tegn marger på 2 cm og tre spalter. Bruk ett bilde, to farger og høyst tolv ord.\n\n**Slik vet du at det virker:** Tre personer får se plakaten i tre sekunder hver. Minst to av dem kan si hva, når og hvor." }
  ],
  X: [[2, 1, 4, plakatQ], [1.3, 1, 5, kontrQ], [1, 3, 5, spalteQ], [.7, 3, 5, arealQ]],
  I: [{ b: "plakatdeler", n: [1, 4], d: `1 # tittel # overskriften # skal kunne leses først og på lengst avstand
1 # bilde # blikkfanget # stopper den som går forbi
1 # fakta # fakta # sier når det skjer
2 # ingress # undertittelen # utdyper overskriften med noen få ord
2 # liten # den lille teksten # leses bare av dem som alt er interessert` }],
  T: `3 # Tegn tre små forslag til samme plakat. Endre bare plasseringen av overskrift, bilde og fakta. # Alle tre har de samme delene|Det er marg rundt i alle tre|Blikkfanget ligger på ulike steder # Når bare plasseringen endres, kan du se hva plasseringen gjør. Velg det forslaget som leses i riktig rekkefølge. # # liggende
4 # Tegn et piktogram som viser «her kan du reparere ting». Bruk bare fylte flater. # Det består av høyst tre former|Ingen bokstaver er brukt|Det er lett å forstå selv når det er lite # Et piktogram må virke på avstand og uten språk. Tynne detaljer forsvinner først. # # kvadrat`,
  Q: `1 # Hva er **blikkfanget** på en plakat? # det øyet ser først # den lille teksten nederst|margen rundt bildet|navnet på den som har laget den # Blikkfanget stopper folk. Ofte er det et bilde eller et stort ord. # Hva får deg til å stoppe?
1 # Hvorfor bør en plakat ha få ord? # Folk ser den bare i noen sekunder. # Det er forbudt å skrive mye på vegger.|Lange tekster kan ikke trykkes i farger.|Ord gjør alltid et bilde mindre pent. # Resten kan stå på en nettside eller bak en kode. # Hvor lenge ser du på en plakat du går forbi?
1 # Hva er en **marg**? # tom plass langs kanten av arket # den største bokstaven i overskriften|en strek som deler bildet i to|fargen som blir brukt mest # Margen gjør at innholdet får ro, og at ingenting blir kuttet når arket trykkes. # Hva ser du rundt teksten i ei bok?
1 # Hvilke tre opplysninger må stå på en plakat for et arrangement? # hva, når og hvor # hvem, hvorfor og hvordan|pris, vær og veibeskrivelse|farge, form og skrift # Mangler én av dem, kan ingen komme. # Hva må du vite for å møte opp?
1 # Hva er et **piktogram**? # et enkelt tegn som forstås uten ord # en plakat uten farger|et fotografi av en kjent person|en overskrift i store bokstaver # Du ser dem på dører, i trafikken og på flyplasser. # Tenk på tegnet på en toalettdør.
2 # Hva betyr **hierarki** i grafisk design? # at det viktigste er tydeligst # at alt er like stort og like tydelig|at teksten står i alfabetisk rekkefølge|at den eldste teksten står nederst # Størrelse, farge og plassering forteller hvor man skal begynne. # Hva skal leses først?
2 # Rødt og grønt kan være vanskelig sammen. Hva er den viktigste grunnen? # Noen skiller dem dårlig, og de er ofte like mørke. # Rødt og grønt kan ikke trykkes på samme ark.|Rødt og grønt har alltid ulik lyshet.|Grønn tekst er bare lov på skilt i trafikken. # Bruk forskjell i lyshet, og vis viktige ting med form eller ord i tillegg. # Ta bort fargene i tankene. Hva ser du da?
2 # Hva gjør et **rutenett**? # Det gir faste linjer å plassere delene etter. # Det trykkes som svarte ruter over hele plakaten.|Det bestemmer hvilke farger som er lov.|Det gjør at alle bilder må være kvadratiske. # Det ferdige arket viser ikke linjene, men du merker ordenen. # Hva hjelper deg å få ting på linje?
2 # Overskriften og undertittelen har nesten samme størrelse: 24 og 22. Hva er et bedre valg? # 48 og 18 # 23 og 22|24 og 24|22 og 21 # Er forskjellen liten, ser den ut som en feil. Gjør den så stor at ingen er i tvil. # Hvilket par gir tydeligst forskjell?
2 # Hva betyr det at ting som står **nær hverandre**, oppfattes sammen? # Dato og klokkeslett bør stå ved siden av hverandre. # Alle ordene på plakaten bør stå i én klump.|Bildet må alltid ligge oppå teksten.|Dato og sted må ha ulik farge for å bli sett. # Øyet lager grupper av avstand. Luft mellom gruppene viser hvor den ene slutter. # Hvilke opplysninger hører sammen?
3 # Toulouse-Lautrec brukte få farger og store flater. Hvorfor var det lurt? # Plakaten kunne leses på avstand i gata. # Da kunne folk fargelegge den selv etterpå.|Små flater kunne ikke trykkes i 1895.|Da så alle at bladet handlet om skøyter. # Store former holder seg tydelige når du går forbi. Teksten er en del av bildet. # Hvor hang plakaten? # a:revue_blanche
3 # En forening vil ha hele programmet, tre logoer og fem bilder på én plakat. Hva er det beste rådet? # Velg ett budskap, og legg resten på en nettside. # Gjør skriften så liten at alt får plass.|Trykk alt i sterke farger, så ingenting blir oversett.|Fjern datoen, for den kan folk spørre om. # Når alt skal med, blir ingenting sett. Plakaten skal få folk til å ville vite mer. # Hva klarer du å lese på tre sekunder?
3 # Hva skjer når du setter en rolig tekst midt på et mønstret foto? # Bokstavene blandes med mønsteret og blir vanskelige å lese. # Teksten ser større ut enn den egentlig er.|Fotoet blir mindre viktig enn teksten.|Bakgrunnen blir uskarp av seg selv. # Legg en rolig flate bak teksten, eller velg et bilde med tomrom. # Hva konkurrerer om øyet?
3 # Alle delene følger rutenettet, men **ett** ord står skrått. Hva skjer? # Blikket går til det ordet. # Ordet blir borte, fordi det ikke er på linje.|Hele plakaten ser skrå ut.|Ordet må leses til slutt. # Et brudd på regelen er sterkt når det bare er ett av dem. # Hvem legger du merke til når én står og alle andre sitter?
3 # En søyle på 48 ser dobbelt så høy ut som en på 40. Hva har designeren gjort? # latt aksen begynne et stykke over null # brukt to ulike farger på søylene|skrevet tallene under søylene|laget søylene like brede # Begynner aksen på 32, blir høydene 16 og 8. Sett aksen på 0 når du bruker søyler. # Hvor starter aksen?
3 # Hvorfor bør et piktogram **ikke** ha tynne detaljer? # De blir borte når tegnet er lite eller langt unna. # De koster ekstra i blekk på hvert skilt.|De gjør at tegnet betyr noe annet i andre land.|De kan bare tegnes for hånd. # Prøv å se tegnet på en centimeter. Det som da er borte, kan like gjerne fjernes. # Hvor stort er det på en telefon?
4 # En logo er fin i farger på skjerm, men blir en grå klatt på en svart-hvitt-kopi. Hva har designeren glemt å prøve? # om den virker uten farger # om den finnes i flere fargevarianter|om den ser bra ut på en stor skjerm|om andre firmaer har en runde logo # En logo skal virke på et stempel, en genser og en kvittering. Begynn i svart og hvitt. # Hvor mange steder skal logoen brukes?
4 # To skilt viser vei til heisen. Det ene har bare ordet «HEIS» i rødt. Det andre har pil, piktogram og ord. Hvorfor er det andre bedre? # Flere får med seg beskjeden. # Det bruker mer av veggen.|Rødt er alltid en dårlig farge på skilt.|Det ser dyrere ut enn det første. # Noen leser ikke norsk, noen ser ikke rødt godt, og noen har bare et øyeblikk. # Hvem klarer ikke å bruke det første?
4 # En kampanje mot søppel viser en trist sel. En annen viser en ren strand og «Takk for at du ryddet». Hva er forskjellen i **strategi**? # Den ene vekker medfølelse, den andre roser. # Den ene er en plakat, den andre er en logo.|Den ene er sann, den andre må være usann.|Den ene er for barn, den andre er for turister. # Begge vil det samme. Hvilken som virker, må undersøkes, for det kan du ikke se på plakaten. # Hva skal du føle når du ser hver av dem?
4 # Hvordan kan du best finne ut om plakaten din virker? # vise den i tre sekunder og spørre hva folk husker # spørre vennene dine om de synes den er fin|telle hvor mange farger du har brukt|se på den selv til du er fornøyd # Da måler du det plakaten skal gjøre. «Fin» forteller ikke om beskjeden kom fram. # Hva er plakatens jobb?
4 # Hvorfor er kontrast i **størrelse** ofte bedre enn kontrast i farge alene? # Den virker også for dem som skiller farger dårlig. # Farger er alltid gammeldags etter noen år.|Store bokstaver bruker mindre blekk enn små.|Størrelse kan endres uten at noen merker det. # Størrelse ser alle, også i svart-hvitt og i dårlig lys. Kombinerer du begge, står du sterkest. # Hva er igjen når fargen er borte?
5 # Et diagram viser at støtten økte fra 51 til 53 %, tegnet som to søyler der den ene er tre ganger så høy. Tallene er riktige. Er diagrammet **ærlig**? # Nei, for bildet overdriver forskjellen. # Ja, for alle tallene står der.|Ja, for søyler kan tegnes som man vil.|Nei, for prosent kan ikke vises med søyler. # Et bilde kan villede selv om tallene stemmer. Øyet leser høyden før det leser aksen. # Hva husker folk: tallet eller høyden?
5 # En nettside har en stor, grønn knapp «Godta alt» og en liten, lysegrå tekst «Avslå». Hva er problemet? # Hierarkiet er brukt til å styre valget ditt. # Grønt kan ikke brukes på knapper.|Grå tekst er alltid ulovlig på nett.|Det er for få valg på siden. # Dette kalles ofte manipulerende design. Virkemidlene er de samme som på en plakat, men de brukes mot leseren. # Hvem er tjent med at den ene er tydelig og den andre ikke?
5 # Gruppa er uenig om fargen på plakaten og har diskutert i en time. Hva er den raskeste måten å komme videre på? # å henge opp begge og prøve dem på fem meter # å la den eldste i gruppa bestemme|å blande de to fargene til én|å vente til neste uke og se om de er enige da # Når to forslag henger ved siden av hverandre, blir smaken til noe som kan undersøkes. # Hva kan måles i stedet for å diskuteres?
5 # Du lager plakat til en temakveld om et alvorlig emne. En i gruppa vil bruke sjokkerende bilder fra nettet. Hva er det **viktigste** å avklare? # om noen kan bli krenket eller skremt, og om dere har lov # om bildene har høy nok oppløsning til å trykkes|om bildene passer til fargene i logoen|om det finnes enda sterkere bilder å velge mellom # Et sterkt bilde får oppmerksomhet, men noen må leve med å ha sett det, og noen er avbildet. Spør om tillatelse, og prøv et bilde som antyder. # Hvem kan bli skadet av valget?`,
  P: `1 # En plakat trenger luft rundt innholdet. # Tom plass på en plakat er bortkastet.
1 # Store forskjeller i størrelse er lettest å se. # Overskrift og tekst bør være omtrent like store.
2 # Det er forskjellen i lyshet som gjør tekst lett å lese. # Sterke farger gir alltid god kontrast.
2 # Det som hører sammen, bør stå nær hverandre. # Alt på plakaten bør ha like stor avstand.
3 # Søyler bør starte på null. # Det spiller ingen rolle hvor aksen begynner så lenge tallene er med.
3 # Et rutenett kan brytes med vilje. # Et rutenett må alltid følges av alt på arket.
4 # En logo bør virke i svart og hvitt. # En logo trenger bare å prøves på skjerm.
4 # En test med ukjente sier mer enn din egen mening. # Den som har laget plakaten, ser best om den er tydelig.
5 # Et diagram kan villede selv om tallene er riktige. # Når tallene stemmer, er diagrammet ærlig.
5 # Design kan brukes til å lure noen. # Design handler bare om å gjøre ting pene.`,
  B: `1 # marg # tom plass langs kanten
1 # blikkfang # det øyet ser først
1 # overskrift # den største teksten
2 # hierarki # rekkefølgen øyet leser i
2 # piktogram # enkelt tegn som forstås uten ord
2 # rutenett # usynlige linjer å plassere delene etter
3 # spalte # smal kolonne med tekst
3 # logo # tegn som står for en virksomhet
3 # nærhet # at ting som står tett, oppfattes sammen
4 # visuell identitet # farger, skrift og former som går igjen
4 # infografikk # tall og fakta vist som bilde
5 # manipulerende design # utforming som lurer deg til å velge noe
5 # målgruppe # de du vil nå`,
  K: `1 # Sett arbeidet med en plakat i rekkefølge. # bestem hva som er viktigst|tegn små skisser|velg ut én|tegn den i full størrelse|heng den opp og se på avstand # # Tanken kommer før tusjen.
2 # I hvilken rekkefølge bør en konsertplakat leses? # KONSERT|i kulturhuset|fredag kl. 18|gratis for alle under 16 år # # Hva må du vite for å gidde å lese resten?
3 # Du skal lage et infografikkark om skolens søppel. Hva er en god rekkefølge? # samle inn tallene|finn det viktigste poenget|velg hvordan tallene skal vises|tegn med akse fra null|skriv kilde og dato # # Hva må du ha før du kan velge diagram?
4 # Et elevråd skal få en logo. Hva er en god rekkefølge? # finn ut hva elevrådet vil stå for|tegn tjue små forslag i svart|velg tre og prøv dem i liten størrelse|vis dem til elever|legg til farge til slutt # # Farge er lett å legge til, vanskelig å stole på.`,
  Y: `1 # Det øyet ser [først|sist], heter blikkfang. Tom plass langs kanten heter [marg|spalte]. #
2 # Hvit tekst er lettest å lese på en [mørk|lys] bakgrunn, fordi forskjellen i [lyshet|fargetone] er stor. #
3 # Med tre spalter er det [to|tre] mellomrom. Trekk fra [margene|bildene] før du deler. #
4 # Dobbelt så høy og dobbelt så bred gir [fire|to] ganger så stor [flate|omkrets]. #
5 # Starter aksen på 50, ser små forskjeller [større|mindre] ut enn de er. Da bør du [lese tallene|stole på søylene]. #`,
  S: [{ n: [1, 4], sp: "Gjør valget plakaten tydeligere eller vanskeligere å lese?", k: ["Tydeligere", "Vanskeligere"], hint: "Se det for deg fra fem meters avstand.", t: `0 # én stor overskrift
0 # hvit tekst på mørkeblått
0 # luft rundt datoen
0 # to skrifttyper
0 # et enkelt bilde
0 # tid og sted samlet
1 # gul tekst på hvitt
1 # tekst midt på et mønstret foto
1 # seks ulike skrifter
1 # alt i samme størrelse
1 # bokstaver helt ut i kanten
1 # lange setninger i store bokstaver` }, { n: [3, 5], sp: "Hvilket virkemiddel er brukt?", k: ["Størrelse", "Nærhet", "Farge"], hint: "Hva er det som får deg til å se det?", t: `0 # datoen er tre ganger så høy som resten
0 # ett ord fyller halve arket
0 # den lille teksten er satt i 9 punkt
1 # pris og billettsted står i samme klump
1 # det er mye luft mellom program og fakta
1 # navnene på bandet står tett under hverandre
2 # bare ordet «GRATIS» er rødt
2 # viktige ting er gule på mørk bakgrunn
2 # hver dag i programmet har sin egen fargetone` }],
  rask: `Det øyet ser først # blikkfang # marg|kilde|spalte
Rekkefølgen i lesingen # hierarki # symmetri|kontur|rytme
Tom plass langs kanten # marg # spalte|akse|linje
Tegn uten ord # piktogram # ingress|overskrift|logotekst
Søyler bør starte på # 0 # 10|50|laveste tall
Dobbel bredde og høyde # 4 ganger flate # 2 ganger flate|3 ganger flate|8 ganger flate
Minste kontrast på nett # 4,5 : 1 # 1 : 1|2 : 1|100 : 1
A4, bredde # 210 mm # 297 mm|100 mm|420 mm
Fire spalter, mellomrom # 3 # 4|5|2
De du vil nå # målgruppe # kilde|kunde|avsender
Usynlige hjelpelinjer # rutenett # ramme|omriss|skygge
Test plakaten i # 3 sekunder # 3 timer|30 minutter|en uke`
});

/* ============================== 7. SKRIFT OG TYPOGRAFI ============================== */
const ptQ = (r, n) => { const p = r.av([10, 12, 18, 20, 24, 36, 40, 48, 60, 72]); if (n < 4) return taloppg(r, `Skriftstørrelse måles i **punkt**, og 1 punkt er omtrent **0,35 mm**. Hvor stort er **${p} punkt**?`, runde(p * .35, 1), [runde(p / .35, 1), p, runde(p * .35 / 10, 2), runde(p * .7, 1)], "mm", { losning: `${p} · 0,35 mm = **${tall(runde(p * .35, 1))} mm**. Selve bokstavene er litt mindre, for målet har med plass over og under.`, hint: "Gang antall punkt med størrelsen på ett punkt." }); const f = r.av([2, 3, 4]), x = r.av([10, 11, 12, 14]), pr = r.av([120, 130, 140, 150]), sv = runde(x * pr / 100, 1); return { type: "tall", sp: `Brødteksten er **${x} punkt**. Linjeavstanden skal være **${pr} %** av størrelsen. Hvor mange punkt blir linjeavstanden?`, svar: sv, enhet: "punkt", losning: `${x} · ${tall(pr / 100)} = **${tall(sv)} punkt**. Lange linjer trenger mer avstand enn korte, så øyet finner den neste.`, hint: `${pr} % er det samme som å gange med ${tall(pr / 100)}.` }; };
const PROVE9 = "Skrift er klærne ordene går i. Vi legger sjelden merke til dem når de sitter godt, men vi merker straks når noe klør.";
const avsnitt9 = o => `<div style="background:var(--kort,#fff);border:1px solid #8885;border-radius:8px;padding:10px;font-size:14px;text-align:${o.j || "left"};line-height:${o.l || 1.45};letter-spacing:${o.s || 0}em;max-width:${o.b || 260}px;margin:auto;${o.v ? "text-transform:uppercase;" : ""}">${PROVE9}</div>`;
const SETT = [["linjene står for tett", { l: .95 }, "Gi linjene mer avstand."], ["alt er skrevet med store bokstaver", { v: 1 }, "Skriv med små bokstaver."], ["teksten er midtstilt, så linjene begynner på ulike steder", { j: "center" }, "Venstrestill teksten."], ["det er for stor avstand mellom bokstavene", { s: .22 }, "Ta bort den ekstra avstanden mellom bokstavene."]];
const settQ = (r, n) => { const x = r.av(SETT), i = r.sjanse(.5) ? 0 : 2; return { type: "valg", sp: i ? "Avsnittet er tungt å lese. Hva er det beste å rette?" : "Hva gjør dette avsnittet tyngre å lese enn det trenger å være?", fig: avsnitt9(x[1]), svar: i ? x[2] : stor1(pkt(x[0])), feil: SETT.filter(y => y !== x).map(y => i ? y[2] : stor1(pkt(y[0]))), losning: [{ t: `Her er problemet at ${x[0]}. Slik blir det roligere:`, f: avsnitt9({}) }], hint: "Følg med på hva øyet gjør når du går fra en linje til den neste." }; };
const linjeQ = (r, n) => { const b = r.av([90, 120, 150, 160, 180]), t = r.av([2, 2.5]), sv = Math.round(b / t), ok = sv <= 65; return { type: "valg", sp: `En tekstlinje er **${b} mm** lang, og hvert tegn tar i snitt **${tall(t)} mm**. En vanlig regel er høyst 60–65 tegn på linja. Hva passer?`, svar: ok ? `${sv} tegn, altså innenfor` : `${sv} tegn, altså for langt`, feil: [ok ? `${sv} tegn, altså for langt` : `${sv} tegn, altså innenfor`, `${sv * 2} tegn, altså for langt`, `${Math.round(sv / 2)} tegn, altså innenfor`], losning: `${b} : ${tall(t)} = **${sv} tegn**. ${ok ? "Øyet finner lett tilbake til neste linje." : "Del heller teksten i to spalter, eller gjør margene bredere."}`, hint: "Del lengden på linja med bredden på ett tegn." }; };
const STEM = [["en invitasjon til en minnestund", "antikva", "Rolig og klassisk"], ["et skilt med «Nødutgang»", "grotesk", "Enkel og tydelig på avstand"], ["en stor overskrift på en konsertplakat", "plakat", "Smal og fet, og fyller mye plass"], ["logoen til en iskrembod", "pynt", "Rund og leken"], ["en personlig hilsen i en tegneserie", "hand", "Ser ut som den er skrevet for hånd"]];
const stemQ = (r, n) => { const x = r.av(STEM), ord = r.av(["Velkommen", "Lørdag", "Sommer"]); return { type: "valg", sp: `Hvilken skrift passer best til **${x[0]}**?`, svar: { f: F.skrift(x[1], ord, { storrelse: 44 }) }, feil: r.trekk(STEM.filter(y => y !== x && !(x[1] === "grotesk" && y[1] === "plakat") && !(x[1] === "plakat" && y[1] === "pynt") && !(x[1] === "pynt" && ["hand", "plakat"].includes(y[1])) && !(x[1] === "hand" && y[1] === "pynt")), 2).map(y => ({ f: F.skrift(y[1], ord, { storrelse: 44 }) })), losning: `${x[2]}. Skriften har en stemme, og den bør si det samme som ordene.`, hint: "Les ordet høyt i tankene med stemmen skriften har." }; };
lag({
  id: "kh9-skrift", kap: "Form og bokstaver", navn: "Skrift og typografi", ikon: "Aa", om: "Velg skrift med stemme, og sett tekst så den er lett å lese.",
  forklar: () => [
    { t: "Les ordet to ganger. Bokstavene er de samme, men den ene stemmen roper, og den andre snakker rolig. **Typografi** er kunsten å velge og ordne skrift.", f: rad([[F.skrift("plakat", "Stille", { storrelse: 44 }), ""], [F.skrift("antikva", "Stille", { storrelse: 44 }), ""]], 170) },
    { t: "Skrifter deles i familier. **Antikva** har små føtter, **seriffer**, og streker som er både tykke og tynne. **Grotesk** har ingen føtter og jevnere streker. Hva er lettest å lese? Forskningen har ikke vist at den ene er bedre enn den andre.", f: rad([[F.skrift("antikva", "Rag", { storrelse: 60 }), "antikva"], [F.skrift("grotesk", "Rag", { storrelse: 60 }), "grotesk"]], 150) },
    { t: "Bokstavene står på en **grunnlinje**. Høyden på en liten x heter **x-høyde**. Skrifter med høy x-høyde ser større ut, selv om tallet for størrelse er det samme.", f: F.bilde("skriftdeler", { navn: true }) },
    { t: "Slik gjør du en lang tekst lett å lese:\n- små bokstaver, ikke bare STORE\n- høyst 60–65 tegn på linja\n- jevn venstrekant\n- god avstand mellom linjene\n- god kontrast mot bakgrunnen\n- få skrifter, gjerne to", f: avsnitt9({}) },
    { t: "Her er det samme avsnittet med tette linjer og bare store bokstaver. Ordene mister formen sin, for alle får samme høyde. Det tar lengre tid å lese.", f: avsnitt9({ v: 1, l: 1 }) },
    { t: "Skrift er også bilde. En **tughra** var navnetegnet til den osmanske sultanen, som underskrift og segl i ett. Navnet er der, men linjene danner en egen form. I mange kulturer er **kalligrafi**, vakker skrift, en av de høyest verdsatte kunstformene.", f: F.kunstverk("tughra", { tittel: true, maks: 280 }) },
    { t: "En skrift er laget av noen. Den har en lisens, akkurat som et bilde. Noen er gratis for alle, noen er bare gratis til privat bruk. Sjekk før du bruker den i noe som skal selges eller deles." },
    { t: "**Prøv selv (40 minutter):** Velg ett ord, for eksempel «tung», «sulten» eller «forsinket». Tegn det for hånd fire ganger, og la **formen** på bokstavene vise hva ordet betyr. Du trenger bare blyant, tusj og linjal til grunnlinjen.\n\n**Slik vet du at det virker:** Dekk til halve ordet. En annen skal fortsatt kunne gjette stemningen." }
  ],
  X: [[1.1, 2, 5, ptQ], [1.2, 1, 5, settQ], [.8, 3, 5, linjeQ], [1, 1, 4, stemQ]],
  I: [{ b: "skriftdeler", n: [1, 5], d: `1 # seriff # seriffen # er den lille foten ytterst på streken
1 # grunnlinje # grunnlinjen # er linjen bokstavene står på
2 # stamme # stammen # er den loddrette hovedstreken
2 # xhoyde # x-høyden # er høyden på små bokstaver uten strek opp eller ned
2 # over # overlengden # er delen av d, b og h som stikker opp
3 # under # underlengden # er delen av g, y og p som henger under linjen` }],
  N: [{ n: [1, 3], f: (id, b) => F.skrift(id, "Hage", { storrelse: b ? 42 : 64 }), navn: "Hva slags skrift er dette?", vis: x => `Hvilket ord er satt med **${x}**?`, om: "Hvilken beskrivelse passer til skriften?", b: 130, l: `1 # antikva # antikva # har seriffer og både tykke og tynne streker # blokk
1 # grotesk # grotesk # har ingen seriffer og jevne streker # plakat pynt hand
1 # hand # håndskrift # ser ut som den er skrevet med tusj # pynt grotesk
2 # blokk # skrift med blokkseriffer # har kraftige, firkantede føtter # antikva
2 # plakat # smal og fet plakatskrift # er høy, tett og svart, og roper på avstand # pynt grotesk` }],
  T: `2 # Skriv ordet «bølge» slik at bokstavene selv ser ut som det ordet betyr. # Alle fem bokstavene kan leses|Formen minner om vann eller bevegelse|Ingen tegning er lagt til utenfor bokstavene # Når formen på bokstavene gjør jobben, trengs det ikke noe bilde ved siden av. # # liggende
4 # Tegn initialene dine som et merke. Prøv det i to størrelser på samme ark. # Begge bokstavene kan kjennes igjen|De to bokstavene deler en strek eller en kant|Det minste er høyst en fjerdedel av det største # Et godt merke tåler å bli lite. Tynne streker forsvinner først. # # kvadrat`,
  Q: `1 # Hva er en **seriff**? # en liten fot på enden av streken # avstanden mellom to linjer|en stor bokstav først i setningen|prikken over i og j # Skrifter med seriffer kalles antikva. De uten kalles grotesk. # Se på bunnen av bokstavene.
1 # Hvilken skrift har **ingen** seriffer? # grotesk # antikva|blokkseriff|en skrift med føtter # Grotesk har jevne streker uten føtter. Skriften på mange skilt er av denne typen. # Navnet høres rart ut, men skriften er enkel.
1 # Hvorfor er lange tekster med BARE STORE BOKSTAVER tunge å lese? # Alle ordene får nesten samme firkantede form. # Store bokstaver bruker for mye blekk i skriveren.|Store bokstaver er bare lov i navn.|Øyet kan ikke se bokstaver over en viss høyde. # Små bokstaver har deler som stikker opp og ned, og gir hvert ord et eget omriss. # Sammenlikn omrisset av «gate» og «GATE».
1 # Hva betyr det at en tekst er **venstrestilt**? # Alle linjene begynner på samme sted til venstre. # Teksten er skrevet av en som er venstrehendt.|Alle linjene slutter på samme sted til høyre.|Teksten står i den venstre halvdelen av boka. # Da vet øyet alltid hvor neste linje begynner. # Hvor begynner linjene i denne teksten?
1 # Hvor mange ulike skrifter er vanligvis nok på én plakat? # to # sju|ti|minst fem # Én til overskrift og én til resten gir både kontrast og ro. # Hva skjer når alle roper med hver sin stemme?
2 # Hva kalles linjen bokstavene **står på**? # grunnlinjen # overlengden|horisonten|margen # g, j, p og y har en del som henger under den. # Tenk på linjene i en skrivebok.
2 # To skrifter er begge 12 punkt, men den ene ser større ut. Hva er årsaken? # Den har høyere x-høyde. # Den er trykt med mer blekk.|Den har flere bokstaver i alfabetet.|Den er tegnet av en kjent designer. # Størrelsen måler hele høyden, også plass over og under. De små bokstavene kan fylle mer eller mindre av den. # Se på de små bokstavene, ikke de store.
2 # Hva er **kursiv**? # skrift som heller mot høyre # skrift med ekstra tykke streker|skrift med strek under|skrift som bare har store bokstaver # Kursiv brukes ofte for å framheve ett ord eller en boktittel. # Hvilken vei lener bokstavene seg?
2 # Hva skjer når linjene i et avsnitt er **svært lange**? # Øyet finner ikke lett begynnelsen på den neste. # Teksten blir kortere, fordi det går færre linjer.|Bokstavene ser mindre ut mot slutten av linja.|Leseren må lese høyt for å forstå. # Derfor har aviser spalter. En vanlig regel er høyst 60–65 tegn. # Hvor langt må blikket hoppe tilbake?
2 # Hvorfor er dette tegnet både skrift og bilde? # Navnet til sultanen er formet som en figur. # Det er en tegning av et skip med tre master.|Det er et mønster uten betydning.|Det er et kart over Det osmanske riket. # En tughra ble brukt som underskrift og segl på viktige brev. # Hvem skulle kunne kjenne igjen tegnet? # a:tughra
3 # Hva er **kerning**? # å justere avstanden mellom to og to bokstaver # å gjøre alle bokstavene like brede|å velge farge til teksten|å skrive ut teksten på nytt # I «AV» må bokstavene tettere sammen enn i «HI», ellers ser det ut som et hull. # Skriv AVATAR med stor avstand, og se på hullene.
3 # Hva gjør kalligrafen på denne siden for å skape **rytme**? # De høye strekene kommer igjen med jevne mellomrom. # Alle ordene har ulik farge.|Teksten er delt i korte spalter.|Bokstavene blir mindre nedover siden. # Arabisk skrives fra høyre mot venstre. De loddrette strekene slår som en takt gjennom linjene. # Se på det som gjentar seg bortover. # a:koranside
3 # Du skal sette et **sitat** på et foto av et tre fullt av løv. Hva hjelper mest? # en rolig, halvt dekkende flate bak teksten # en skrift med svært tynne streker|enda flere farger i bokstavene|å snu fotoet opp ned # Flata tar bort uroen akkurat der ordene står, uten at bildet forsvinner. # Hva er det som forstyrrer bokstavene?
3 # Teksten er midtstilt over ti linjer. Hvorfor er den slitsom? # Linjene begynner på ti ulike steder. # Midtstilt tekst er alltid for liten.|Midten av arket er vanskelig å se.|Ordene får feil rekkefølge. # Midtstilling kan være fint til en tittel på to linjer, men ikke til lange avsnitt. # Hvor skal øyet hoppe når linja er slutt?
3 # Hvilken forskjell gir **sterkest** kontrast mellom overskrift og tekst? # stor og fet mot liten og vanlig # antikva på 14 mot antikva på 13|grotesk mot en nesten lik grotesk|mørkeblått mot svart # Er to ting nesten like, ser det ut som en feil. Gjør dem enten like eller tydelig ulike. # Hvilket par ville du sett fra andre siden av rommet?
4 # Et firma skriver «Du kan stole på oss» med en skrift som ser ut som den drypper. Hva er problemet? # Stemmen i skriften sier noe annet enn ordene. # Skriften har for høy x-høyde til å brukes.|Setningen er for lang til å stå på én linje.|Bare antikva kan brukes av firmaer. # Drypp minner oss om skrekkfilm. Når form og innhold drar hver sin vei, tror folk på formen. # Hvor har du sett slik skrift før?
4 # Hva kan du si om påstanden «Skrift med seriffer er alltid lettest å lese»? # Forskningen gir ikke støtte til den. # Den er riktig for alle tekster på papir.|Den er riktig, men bare for voksne.|Den er bevist ved å telle seriffer. # Størrelse, avstand, kontrast og vane betyr trolig mer. Pass på ordet «alltid». # Hvilket ord i påstanden bør du mistro?
4 # En app viser grå tekst på 9 punkt mot lysegrå bakgrunn. Designeren synes det er «rent». Hvem blir **ikke** tatt hensyn til? # de som ser dårlig, eller står ute i sola # de som har stor skjerm|de som liker mørke farger|de som leser fort # Nesten alle leser i dårlig lys noen ganger. Design for dem som har det vanskeligst, hjelper alle. # Når har du selv strevd med å lese en skjerm?
4 # Før trykkekunsten ble bøker skrevet for hånd, og den første bokstaven på siden kunne være stor og pyntet. Hva var den **nyttig** til? # å vise hvor en ny del begynte # å skjule feil i teksten under|å gi plass til mer tekst på siden|å vise hvem som eide boka # Pynten var også et bokmerke for øyet. I dag bruker vi overskrifter og innrykk til det samme. # Hva trengs når man blar i en bok uten sidetall? # a:belles_heures
4 # Du finner en skrift som er «gratis for personlig bruk». Kan elevbedriften bruke den i logoen sin? # Ikke uten å sjekke eller kjøpe lisens. # Ja, for alt på nettet er gratis.|Ja, så lenge bedriften bare har elever.|Nei, for elever kan ikke ha logo. # Salg er ikke personlig bruk. Velg en skrift med åpen lisens, eller tegn bokstavene selv. # Hva betyr ordet «personlig»?
5 # Den samme setningen står på to skilt: «Hunder må holdes i bånd.» Det ene har tynn kursiv i rosa, det andre fet grotesk i svart. Hva er forskjellen i **virkning**? # Det første låter som et ønske, det andre som en regel. # Det første gjelder bare små hunder, det andre bare store.|Det første er lettest å lese på avstand.|Det er ingen forskjell, for ordene er like. # Skriften er tonefallet. Ordene er de samme, men leseren oppfatter hvor bestemt avsenderen er. # Hvordan ville du lest dem høyt?
5 # En produsent skriver «STOR NYHET» i 60 punkt og «Gjelder ikke alle varer» i 5 punkt. Hva er den beste kritikken? # Størrelsen skjuler det kunden trenger å vite. # Fem punkt er for stort til en så kort setning.|Seksti punkt er ulovlig på en plakat.|Overskriften burde vært i kursiv. # Hierarkiet er lovlig å bruke, men det kan villede. Vilkår som betyr noe, må kunne leses. # Hvem tjener på at den lille teksten er liten?
5 # Klassen lager et hefte for eldre på et sykehjem. Hvilket valg er best **begrunnet**? # 16 punkt og svart på krem, fordi mange ser dårligere med årene # håndskrift på 10 punkt, fordi det minner om gamle dager|lyseblå tekst, fordi blått virker rolig|bare store bokstaver, fordi store bokstaver er større # Begrunnelsen handler om leseren. Gå gjerne lenger: Vis to utgaver, og la dem velge. # Hvilken begrunnelse kan du sjekke ved å spørre leserne?
5 # Et språk skrives fra høyre mot venstre. Du skal sette opp en plakat på både det språket og norsk. Hva må du tenke på? # at den ene teksten bør ha rett kant til høyre # at begge må stå på samme linje i samme setning|at det ene språket må skrives med mindre bokstaver|at bilder ikke kan brukes sammen med to språk # Leseretningen avgjør hvor linja begynner. Få en som kan språket, til å lese gjennom før du trykker. # Hvor begynner leseren?`,
  P: `1 # Seriffer er små føtter på bokstavene. # Seriffer er prikkene over i og å.
1 # To skrifter er ofte nok. # Jo flere skrifter, jo bedre blir plakaten.
2 # En skrift med høy x-høyde kan se større ut. # Alle skrifter på 12 punkt ser like store ut.
2 # Lange tekster bør venstrestilles. # Lange tekster er lettest å lese når de er midtstilt.
3 # Avstanden mellom bokstavene kan justeres. # Avstanden mellom bokstaver er alltid riktig fra maskinen.
3 # Linjer på mer enn 65 tegn blir fort tunge. # Lange linjer er best, for da blir det færre av dem.
4 # Skriften kan si imot ordene. # Bare ordene betyr noe, ikke hvordan de ser ut.
4 # Forskningen har ikke vist at seriffer er lettest å lese. # Seriffer er bevist å være lettere å lese enn grotesk.
5 # En skrift kan ha regler for bruk. # Alle skrifter på datamaskinen kan brukes til hva som helst.
5 # Svært liten skrift kan brukes til å skjule noe. # Alt som står på plakaten, er like synlig for alle.`,
  B: `1 # antikva # skrift med seriffer
1 # grotesk # skrift uten seriffer
1 # versaler # store bokstaver
2 # minuskler # små bokstaver
2 # kursiv # skrift som heller
2 # punkt # mål på skriftstørrelse
3 # kerning # å justere avstanden mellom to bokstaver
3 # linjeavstand # rommet fra en linje til den neste
3 # brødtekst # den lange, løpende teksten
4 # kalligrafi # kunsten å skrive vakkert for hånd
4 # innrykk # at første linje begynner litt lenger inn
5 # lesbarhet # hvor lett det er å lese en tekst
5 # monogram # bokstaver flettet sammen til ett tegn`,
  K: `2 # Du skal sette en side med tekst. Hva er en god rekkefølge? # les teksten|velg skrift som passer|bestem størrelse og marger|sett overskrifter|skriv ut og les på papir # # Kan du velge stemme før du vet hva som sies?
3 # Sett skriftene fra størst til minst på en plakat. # overskrift|undertittel|tid og sted|liten tekst om billetter # # Hva skal leses på lengst avstand?
4 # Du tegner din egen skrift. Hva er en god rekkefølge? # tegn grunnlinje og x-høyde|lag bokstavene n og o|bygg de andre av de samme delene|sett dem sammen til ord|juster avstanden # # n og o gir både rette og runde streker.`,
  Y: `1 # Skrift med seriffer heter [antikva|grotesk]. Skrift uten heter [grotesk|antikva]. #
2 # Bokstavene g og p har [underlengde|overlengde]. Bokstavene b og h har [overlengde|underlengde]. #
3 # Lange linjer trenger [mer|mindre] linjeavstand, for blikket må hoppe [langt tilbake|kort fram]. #
4 # Øk linjeavstanden når linjene er [lange|korte]. En vanlig grense er [65|150] tegn. #
5 # Skriften er som et [tonefall|innhold]: Den endrer hvordan [de samme ordene|andre ord] oppfattes. #`,
  S: [{ n: [1, 3], sp: "Gjør valget en lang tekst lettere eller tyngre å lese?", k: ["Lettere", "Tyngre"], hint: "Tenk på hvordan øyet flytter seg fra linje til linje.", t: `0 # jevn venstrekant
0 # svart på hvitt
0 # 55 tegn på linja
0 # små bokstaver
0 # litt luft mellom linjene
1 # bare store bokstaver
1 # 120 tegn på linja
1 # lys grå tekst på hvitt
1 # midtstilte avsnitt
1 # hele teksten i kursiv
1 # en ny skrift i hvert avsnitt` }, { n: [2, 5], sp: "Har bokstaven overlengde, underlengde eller ingen av delene?", k: ["Overlengde", "Underlengde", "Ingen"], hint: "Skriv den på en linje. Stikker den opp, ned, eller holder den x-høyden?", antall: 7, t: `0 # b
0 # d
0 # h
0 # k
0 # l
1 # g
1 # p
1 # q
1 # y
2 # a
2 # e
2 # n
2 # o
2 # s
2 # x
2 # v` }],
  rask: `Skrift med føtter # antikva # grotesk|kursiv|fet
Skrift uten føtter # grotesk # antikva|kalligrafi|blokkseriff
Store bokstaver # versaler # minuskler|seriffer|punkt
Små bokstaver # minuskler # versaler|spalter|kursiv
Skrift som heller # kursiv # fet|smal|grotesk
Linjen bokstaver står på # grunnlinje # x-høyde|horisont|marg
g, p og y har # underlengde # overlengde|seriff|innrykk
b, d og h har # overlengde # underlengde|kursiv|kerning
Høyst tegn på linja # ca. 65 # ca. 20|ca. 120|ca. 200
Vakker håndskrift # kalligrafi # kartografi|koreografi|litografi
Lang, løpende tekst # brødtekst # overskrift|ingress|logo
10 punkt med 150 % # 15 punkt # 10,5 punkt|25 punkt|12 punkt`
});

}
