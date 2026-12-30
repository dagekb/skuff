/* Skolen: kunst og håndverk, 10. trinn, del 1: fra behov til løsning, materialer og verksted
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

/* ============================== 1. FRA BEHOV TIL IDÉ ============================== */
const matrise10 = (r, n) => {
  const [ting, ideer] = r.av([["et sted å legge våte sko", ["rist av tre", "vegghylle", "tøypose"]], ["en holder til øretelefoner", ["krok", "boks", "pute"]], ["et skille mellom to pulter", ["filtvegg", "pappskjerm", "hylle"]], ["en måte å bære tegninger på", ["rør av papp", "mappe", "stofflomme"]]]), krav = r.trekk(["lett å bruke", "holder lenge", "kan lages her", "tar liten plass"], 3), vekt = r.bland([3, 2, 1]);
  let p, s; do { p = ideer.map(() => krav.map(() => r.hel(1, 5))); s = p.map(l => l.reduce((a, x, i) => a + x * vekt[i], 0)); } while (new Set(s).size < 3 || new Set(p.map(l => l.reduce((a, x) => a + x, 0))).size < 2);
  const fig = F.tabell([["Krav", "Vekt", ...ideer.map(stor1)], ...krav.map((k, i) => [stor1(k), "× " + vekt[i], ...p.map(l => String(l[i]))])]), best = s.indexOf(Math.max(...s)), regn = i => `${krav.map((k, j) => `${p[i][j]} · ${vekt[j]}`).join(" + ")} = ${s[i]}`;
  if (n < 5) { const i = r.hel(0, 2); return { type: "tall", sp: `En gruppe skal lage ${ting}. Forslagene får 1 til 5 poeng per krav, og poengene ganges med vekten. Hvor mange poeng får forslaget **«${ideer[i]}»** i alt?`, fig, svar: s[i], losning: `${regn(i)}. Vekten gjør at det viktigste kravet teller mest.`, hint: "Gang poenget med vekten på hver rad, og legg sammen til slutt." }; }
  return { type: "valg", sp: `En gruppe skal lage ${ting}. Poengene ganges med vekten og legges sammen. Hvilket forslag får flest poeng?`, fig, svar: ideer[best], feil: ideer.filter((_, i) => i !== best), losning: ideer.map((x, i) => `${stor1(x)}: ${regn(i)}`).join("\n") + "\nTabellen avgjør ikke alene, men den viser hva dere har lagt vekt på.", hint: "Regn ut hver kolonne for seg." };
};
const telle10 = (r, n) => { const tot = r.av([20, 25, 40, 50]), a = r.hel(3, tot / 5 * 3 | 0), pr = runde(a / tot * 100, 1), f = r.av([(t, a) => `Dere teller **${t}** elever som kommer inn i garderoben. **${a}** av dem leter etter et sted å sette sekken.`, (t, a) => `**${t}** personer bruker søppeldunken i et friminutt. **${a}** av dem legger noe ved siden av.`, (t, a) => `Dere står ved inngangen til biblioteket. **${t}** går inn, og **${a}** av dem må ha hjelp med døra.`, (t, a) => `Dere følger med på benkene ute en dag det har regnet. **${t}** elever går bort til dem, og **${a}** snur fordi de er våte.`]); return { type: "tall", sp: `${f(tot, a)} Hvor mange prosent er det?`, svar: pr, enhet: "%", losning: `${a} : ${tot} · 100 = **${tall(pr)} %**. Et tall du har talt selv, er en bedre begrunnelse enn «mange».`, hint: "Del antallet på alle, og gang med 100." }; };
lag({
  id: "kh10-problem", kap: "Fra behov til løsning", navn: "Fra behov til idé", ikon: "?→!", om: "Finn ut hva folk faktisk trenger, skriv problemet så det kan løses, og velg idé med grunner.",
  forklar: () => [
    { t: "Et prosjekt begynner sjelden med en god idé. Det begynner med noe som ikke virker for noen. Finn **hvem** det gjelder, **når** det skjer, og **hvorfor**. Først da vet du hva en god løsning må klare.", f: F.designsteg({ her: "forsta", spor: false }) },
    { t: "Det er tre måter å finne behov på, og de gir ulike svar:\n- **Observere:** se hva folk gjør, uten å blande deg inn.\n- **Spørre:** la dem fortelle om sist gang det skjedde.\n- **Prøve selv:** gjør det samme som dem, for eksempel med en tung sekk i den ene hånda.\n\nFolk gjør ofte noe annet enn de sier. Derfor bør du bruke minst to av dem." },
    { t: "Spør åpent. «Synes du skoskapet er dumt?» legger svaret i munnen på folk. «Fortell hva du gjorde med skoene i dag morges» gir deg noe å arbeide med. Skriv ned **ordene deres**, ikke din tolkning av dem." },
    { t: "Let etter årsaken bak ved å spørre **hvorfor** flere ganger.\n- Gangen er full av sko. Hvorfor?\n- Ingen bruker hylla. Hvorfor?\n- Skoene er våte, og hylla er tett. Hvorfor?\n- Luften slipper ikke til.\n\nNå vet du at problemet er tørking, ikke orden." },
    { t: "Skriv problemet som et spørsmål som er åpent for flere løsninger:\n\n**«Hvordan kan vi hjelpe [hvem] med å [gjøre hva] når [situasjonen]?»**\n\nSpørsmålet skal ikke inneholde løsningen. «Hvordan kan vi lage en skohylle?» stenger ute alt som ikke er en hylle." },
    { t: "Gjør behovene om til **krav som kan prøves**. Del dem i **må** og **bør**. «Den må være fin» kan ingen måle. «Den må romme fire par sko i størrelse 45» kan måles med et målebånd.", f: F.tabell([["Behov", "Krav", "Slik prøves det"], ["Skoene tørker ikke", "Må ha luft på fire sider", "Se etter"], ["Mange går forbi", "Må stikke ut høyst 25 cm", "Mål"], ["Skal vaskes", "Bør kunne løftes av", "Gjør det"]]) },
    { t: "Når du har mange ideer, kan en **valgtabell** hjelpe. Gi hvert krav en vekt, og hvert forslag poeng. Blir du skuffet over resultatet, har du trolig glemt et krav. Skriv det ned, og regn på nytt.", f: F.tabell([["Krav", "Vekt", "Rist", "Hylle"], ["Tørker sko", "× 3", "5", "2"], ["Tar liten plass", "× 1", "2", "4"], ["Sum", "", "17", "10"]]) },
    { t: "**Prøv selv (30 minutter):** Du trenger blyant, papir og en klokke. Velg et sted der folk går forbi, og noter hver gang noe stopper opp, faller eller må flyttes. Ikke skriv navn. Skriv til slutt ett «Hvordan kan vi»-spørsmål og tre krav.\n\n**Slik vet du at det virker:** En annen kan komme på tre ulike løsninger ut fra spørsmålet ditt, og hvert krav har en måte å prøves på." }
  ],
  X: [[1.6, 3, 5, matrise10], [.9, 2, 4, telle10]],
  T: `2 # Tegn situasjonen der problemet oppstår, i tre ruter: før, akkurat da og etter. # Personen er med i alle rutene|Det går fram hva som stopper opp|Stedet kan kjennes igjen i alle # En situasjonstegning viser problemet uten å vise løsningen. Enkle figurer er nok. # # liggende
4 # Tegn et kart over hvem som blir berørt av en ny sykkelparkering ved skolen. Sett de som merker mest til den, nærmest midten. # Minst fem grupper er med|Avstanden til midten er brukt med vilje|To grupper med ulike interesser er bundet sammen med en strek # Eksempler: elever som sykler, elever som går, vaktmester, varelevering, naboer og folk med barnevogn. # # liggende`,
  Q: `1 # Hva bør du finne ut **først** i et designprosjekt? # hvem som har problemet, og når # hvilken farge løsningen skal ha|hvilket verktøy du liker best|hva den ferdige tingen skal hete # Uten å vite hvem og når, kan du ikke avgjøre om løsningen virker. # Hvem skal bruke det du lager?
1 # Hvilket spørsmål er **åpent**? # Hva gjorde du med jakka da du kom? # Er knaggene for høye?|Liker du garderoben?|Vil du ha flere knagger? # De andre kan besvares med ja eller nei, og da stopper samtalen. # Hvilket kan ikke besvares med ja eller nei?
1 # Hva betyr det å **observere** når du leter etter behov? # å se hva folk gjør uten å gripe inn # å be folk stemme over tre forslag|å regne ut hva en løsning vil koste|å fortelle folk hva du skal lage # Du ser hva som faktisk skjer, også det folk har sluttet å legge merke til. # Hva gjør en som bare ser på?
1 # Hva er et **krav** i et designprosjekt? # noe løsningen må klare # en idé som ble valgt bort|en tegning av det ferdige produktet|prisen på materialene # Kravene kommer fra behovene, og de brukes når løsningen prøves. # Hva sjekker du til slutt?
1 # Hvem er **brukeren** av en rampe ved biblioteket? # alle som kommer inn den veien # arkitekten som tegnet den|snekkeren som bygde den|kommunen som betalte den # Brukeren er den som skal ha nytte av løsningen. Her er det mange, også folk med barnevogn eller tunge kofferter. # Hvem går på den?
2 # Hvilken problemstilling holder **flest løsninger åpne**? # Hvordan kan vi få våte votter tørre til friminuttet? # Hvordan kan vi lage et tørkestativ til votter?|Hvordan kan vi feste en snor over ovnen?|Hvordan kan vi selge et tørkestativ av tre? # De tre andre har allerede bestemt hva det skal bli. # Hvilken nevner ikke en bestemt ting?
2 # Hvilket krav kan **måles**? # Den må veie under 400 gram. # Den må være lett å like.|Den må passe inn.|Den må føles moderne. # Et tall og en enhet gjør at alle får samme svar når de sjekker. # Hvilket kan du kontrollere med et verktøy?
2 # Du spør: «Er du ikke enig i at benkene er ubehagelige?» Hva er galt med spørsmålet? # Det ber om et bestemt svar. # Det handler om noe folk har prøvd.|Det er for kort til å forstås.|Det er høflig, og da lyver folk. # Et ledende spørsmål gir deg din egen mening tilbake. # Hva tror den som blir spurt, at du vil høre?
2 # Hva er forskjellen på et **må-krav** og et **bør-krav**? # Uten må-kravet virker ikke løsningen. # Bør-krav kommer fra brukeren, må-krav fra deg.|Må-krav handler om pris, bør-krav om farge.|Det er to ord for det samme. # Må-krav kan ikke byttes bort. Bør-krav kan vike hvis tiden eller materialet ikke strekker til. # Hvilket av dem kan vike?
2 # Du får vite at elevene **legger** sekkene på gulvet, selv om de **sier** at de henger dem opp. Hva gjør du? # tror mest på det du har sett, og spør videre # stryker observasjonen, siden folk vet best selv|ber dem om å svare på nytt til svaret passer|bestemmer deg for at knaggene må fjernes # Forskjellen er et funn. Spør hva som skjer når de kommer, og hvorfor knaggen ikke blir brukt. # Hva er sikrest, det de gjør eller det de sier?
3 # «Søppelet ligger ved siden av dunken.» Hvilket spørsmål leder deg nærmest **årsaken**? # Hvorfor havner det ikke oppi? # Hvem skal vi kjefte på?|Hvor mye koster en ny dunk?|Hvilken farge har dunken nå? # Kanskje er åpningen for liten, lokket klissete eller dunken full. Årsaken bestemmer løsningen. # Hva må du vite før du kan velge løsning?
3 # En gruppe skriver kravet «må tåle vær». Hvordan gjør dere det mulig å **prøve**? # må stå ute i en uke med regn uten at limet slipper # må tåle vær veldig godt, også når det er dårlig|må være like bra som de tingene som står ute i butikken|må lages av noen som har greie på vær og klima # Et prøvbart krav sier hva som skal skje, hvor lenge, og hva som regnes som feil. # Hva ville du gjort for å sjekke det?
3 # Dere vil lage noe for elever som bruker **krykker**, men ingen på gruppa har prøvd det. Hva er best? # snakke med noen som bruker eller har brukt krykker # gjette, siden de fleste behov er like|lage noe som ser medisinsk ut|la være, for det er for vanskelig # Den som har erfaringen, vet hva som er vanskelig, og hva som ikke er noe problem. # Hvem vet mest?
3 # Hva er best å gjøre med en idé som er morsom, men som ikke løser problemet? # skrive den ned og legge den til side # endre problemet så den passer|bygge den likevel, siden den er kommet først|slette den så ingen ser den # Ideen kan være god til noe annet. Men prosjektet skal svare på behovet dere fant. # Hva skal prosjektet svare på?
3 # Alle på gruppa går på sykkel. Hva bør dere passe på når dere kartlegger **skoleveien**? # at dere også spør dem som går og tar buss # at sykkelen er pumpet før dere begynner|at kartet er tegnet i riktig målestokk|at alle på gruppa sykler samme vei # Man ser lettest det man selv opplever. Andre reisemåter har andre problemer. # Hvem mangler i utvalget?
4 # «Kafeteriakøen er for lang», sier alle. Dere måler, og ser at det tar 20 sekunder å betale, men **to minutter å velge**. Hva viser det? # Problemet er å velge, ikke å betale. # Kassa må byttes med en gang.|Køen er kortere enn folk sier.|Målingen er feil siden alle er enige. # Meny som kan leses mens man står i kø, kan hjelpe mer enn en ny kasse. Målingen flyttet problemet. # Hva går tiden med til?
4 # Vaktmesteren vil ha en benk som er **lett å flytte**. Elevene vil ha en som **ikke kan dras rundt**. Hva er det første dere gjør? # finner ut hva de to egentlig er redde for # lar dem som er flest, bestemme|velger det kravet som er billigst|lager to benker og ser hvem som klager # Kanskje vil vaktmesteren måke snø, og elevene ha sittegruppen i fred. Da kan én løsning klare begge deler, for eksempel en som må løftes av to. # Hvorfor vil de det de vil?
4 # En gruppe har **23 krav**, og alle står som «må». Hva er problemet? # Ingen krav kan vike når de kommer i konflikt. # Løsningen blir automatisk for liten.|Det er for få krav til å begynne.|Kravene må stå i alfabetisk rekkefølge. # Når alt er like viktig, får dere ingen hjelp til å velge. Velg de få som avgjør om løsningen virker. # Hva skjer når to av dem drar hver sin vei?
4 # Tre på gruppa har alt bestemt seg for en app. De spør brukerne: «Hvor ofte ville du brukt appen vår?» Hva har gått galt? # De undersøker løsningen sin, ikke behovet. # De spør for mange på en gang.|De burde spurt om prisen først.|De har glemt å spørre om navnet på appen. # Folk er høflige og svarer «ofte». Spør heller hva de gjorde sist gang problemet oppsto. # Hva har de hoppet over?
4 # Tabellen gir forslag A flest poeng, men ingen på gruppa har lyst til å lage det. Hva er den **ærligste** måten å gå videre på? # se om et krav mangler, og skrive hvorfor dere velger annerledes # endre poengene til favoritten vinner|kaste tabellen uten å nevne den|lage A og la være å si noe # Følelsen kan bety at dere har glemt noe viktig. Da skal det inn i tabellen, og valget skal kunne forklares. # Hva kan motstanden fortelle dere?
5 # Dere har én time til undersøkelser. Hva gir trolig **mest** ny kunnskap om et trangt garderoberom? # stå der når tre klasser kommer inn, og snakke med noen etterpå # sende et skjema med 30 spørsmål til hele skolen|lese hva produsenten av skapene skriver om dem|måle rommet nøyaktig i et tomt friminutt # Problemet finnes bare når rommet er i bruk. Observasjon og samtale samme time utfyller hverandre. # Når oppstår problemet?
5 # Skolen ber dere «lage noe som får elevene til å bruke trappa i stedet for heisen». Hvem må dere tenke på **før** dere begynner? # dem som ikke kan bruke trappa # dem som allerede løper i trappa|dem som reparerer heisen|dem som bor i nærheten av skolen # Noen har grunner som ikke synes. En løsning som gjør det flaut å ta heisen, rammer dem. # Hvem kan løsningen gjøre det vanskeligere for?
5 # Dere har funnet et problem dere **ikke kan løse** med tiden og materialene dere har: rommet er for lite. Hva er en god ny problemstilling? # Hvordan kan rommet virke bedre når mange er der samtidig? # Hvordan kan vi bygge et større rom?|Hvordan kan vi få folk til å slutte å klage?|Hvordan kan vi vise at skolen har tatt feil? # Avgrens til noe dere kan påvirke, og behold behovet. # Hva kan dere faktisk endre?
5 # Du vil teste om et behov er **viktig nok** til å bruke fire uker på. Hva er det sterkeste tegnet? # Folk har alt laget egne nødløsninger. # Mange sier at ideen høres kul ut.|Læreren har nevnt noe liknende før.|Det finnes en dyr variant i en butikk. # Når noen teiper, stabler og binder for å få det til, er behovet ekte. De har brukt egen tid på det. # Hva gjør folk når noe plager dem nok?`,
  P: `1 # Et behov kan løses på flere måter. # Det finnes én riktig løsning på hvert behov.
1 # Du kan finne behov ved å se hva folk gjør. # Den eneste måten å finne behov på er å bruke spørreskjema.
2 # Et krav bør kunne prøves. # Et krav er godt når det høres fint ut.
2 # Folk vet ikke alltid hva de gjør av vane. # Det folk sier, er alltid det de gjør.
3 # Problemet du ser først, er ofte et tegn på noe annet. # Det første problemet du oppdager, er alltid årsaken.
3 # Det er nyttig å spørre noen som ikke er som deg. # Det holder å spørre vennene sine, for de kjenner deg.
4 # To krav kan dra hver sin vei, og da må du velge. # Når kravene er gode nok, er de aldri i konflikt.
4 # En valgtabell viser hva du har lagt vekt på. # En valgtabell gir et svar som ikke påvirkes av hvem som laget den.
5 # En nødløsning kan vise et behov ingen har snakket om. # Når folk har funnet en nødløsning, er problemet løst.
5 # En løsning for én gruppe kan lage et problem for en annen. # Hjelper løsningen noen, kan den ikke være til ulempe for andre.`,
  B: `1 # behov # det noen trenger for å få til noe
1 # bruker # den som skal ha nytte av løsningen
1 # krav # noe løsningen må klare
2 # åpent spørsmål # et spørsmål som ikke kan besvares med ja eller nei
2 # ledende spørsmål # et spørsmål som ber om et bestemt svar
2 # observasjon # det du har sett skje, uten tolkning
3 # problemstilling # spørsmålet prosjektet skal svare på
3 # årsak # det som gjør at problemet oppstår
3 # avgrense # bestemme hva prosjektet ikke skal handle om
4 # interessent # en som blir berørt av løsningen, også uten å bruke den
4 # vekting # å la noen krav telle mer enn andre
5 # nødløsning # noe folk har funnet på selv for å klare seg
5 # antakelse # noe du regner med er sant, men ikke har sjekket`,
  K: `1 # Sett arbeidet i en god rekkefølge. # se hva som skjer|spør dem det gjelder|skriv problemet|finn mange ideer|velg én å prøve # # Hva må du vite før du får ideer?
2 # Fra løst inntrykk til krav som kan prøves: # «Det er noe galt med hylla.»|«Skoene blir ikke tørre på hylla.»|«Luft må slippe til på alle sider.»|«Det skal være minst 3 cm luft rundt hver sko.» # Hvert steg er mer nøyaktig enn det forrige. # Hvilken setning er minst nøyaktig?
3 # Sett «hvorfor»-kjeden i rekkefølge, fra det dere ser til årsaken. # Pennaler faller i gulvet.|De ligger ytterst på pulten.|Pulten er full av bøker.|Bøkene har ingen plass når sekken er stengt. # # Hva ser du først når du kommer inn?
5 # Dere har én uke. Hva er en god rekkefølge? # finn ut hva dere tror, men ikke vet|velg antakelsen som betyr mest|undersøk den hos brukerne|skriv problemet på nytt|bestem kravene # Den viktigste antakelsen må sjekkes først. Er den feil, faller resten. # Hva er farligst å ta feil av?`,
  Y: `1 # Den som skal ha nytte av løsningen, kalles [brukeren|produsenten]. Det løsningen må klare, kalles [krav|skisser]. #
2 # Et spørsmål som ber om et bestemt svar, er [ledende|åpent]. Et spørsmål som ikke kan besvares med ja eller nei, er [åpent|ledende]. #
3 # Bak et problem ligger en [årsak|farge]. Du finner den ved å spørre [hvorfor|hvor mye] flere ganger. #
4 # I en valgtabell får det viktigste kravet høyest [vekt|pris]. Poengene [ganges med|deles på] vekten. #
5 # Noe du regner med, men ikke har sjekket, er en [antakelse|observasjon]. Sjekk først den som gjør [størst|minst] skade om den er feil. #`,
  S: [{ n: [1, 3], sp: "Er dette en observasjon eller en tolkning?", k: ["Observasjon", "Tolkning"], hint: "Kunne et kamera ha vist det?", t: `0 # Sju elever gikk rundt benken.
0 # Døra sto åpen i tolv minutter.
0 # Tre jakker lå på gulvet.
0 # Hun byttet hånd to ganger på vei opp trappa.
0 # Lyset var av da de kom.
1 # Elevene bryr seg ikke om jakkene.
1 # Han var irritert på døra.
1 # Benken er lite populær.
1 # De synes rommet er kjedelig.
1 # Hun er ikke vant til å bære.` }, { n: [2, 5], sp: "Kan kravet prøves slik det står?", k: ["Kan prøves", "Må skrives om"], hint: "Ville to personer kommet til samme svar?", t: `0 # må bære 5 kg i ett minutt
0 # må få plass i en sekk på 30 liter
0 # må kunne åpnes med én hånd
0 # må være ferdig montert på fire minutter
0 # må stå støtt på et gulv som heller 5 grader
1 # må være brukervennlig
1 # må se dyr ut
1 # må være solid nok
1 # må passe for alle
1 # må være praktisk i hverdagen` }],
  rask: `Den som skal bruke det # brukeren # selgeren|produsenten|sponsoren
Å se uten å gripe inn # observere # intervjue|gjette|teste
Ber om et bestemt svar # ledende # åpent|målbart|nøytralt
Kan ikke vike # må-krav # bør-krav|ønske|idé
Kan vike # bør-krav # må-krav|årsak|mål
Tror, men ikke sjekket # antakelse # funn|måling|krav
Finne det som ligger bak # årsak # vekt|pris|skisse
6 av 24 i prosent # 25 % # 6 %|40 %|24 %
4 poeng, vekt 3 # 12 # 7|1|43
Teller mer enn andre # vekting # avrunding|måling|rekke
Berørt av løsningen # interessent # kunde|dommer|designer
Mange ideer samtidig # idémyldring # kravliste|test|budsjett`
});

/* ============================== 2. PROTOTYPE ============================== */
const testTab10 = (r, n) => {
  const [hva, navn, enh] = r.av([["Tid for å åpne boksen", "sekunder", "s"], ["Tid for å finne riktig knapp", "sekunder", "s"], ["Feil per person", "feil", "feil"]]), k = r.hel(5, 6), a = Array.from({ length: k }, () => r.hel(6, 14)), b = a.map(x => Math.max(1, x - r.hel(1, 5))), sa = a.reduce((x, y) => x + y, 0), sb = b.reduce((x, y) => x + y, 0), da = runde(sa / k, 1), db = runde(sb / k, 1), fig = F.tabell([["Person", ...a.map((_, i) => String(i + 1))], ["Utgave 1", ...a.map(String)], ["Utgave 2", ...b.map(String)]]);
  if (n < 4) { const u = r.sjanse(.5); return { type: "tall", sp: `${hva} i to utgaver av en prototype. Hva er gjennomsnittet for **utgave ${u ? 1 : 2}**? Rund av til én desimal.`, fig, svar: u ? da : db, enhet: enh, losning: `${(u ? a : b).join(" + ")} = ${u ? sa : sb}, og ${u ? sa : sb} : ${k} = **${tall(u ? da : db)}**.`, hint: "Legg sammen tallene i raden, og del på antall personer." }; }
  const sp = runde((sa - sb) / sa * 100, 0); return { type: "tall", sp: `${hva} i to utgaver av en prototype. Hvor mange prosent lavere ble **summen** fra utgave 1 til utgave 2? Rund av til hele prosent.`, fig, svar: sp, enhet: "%", losning: `Summen gikk fra ${sa} til ${sb}. Endringen er ${sa - sb}, og ${sa - sb} : ${sa} · 100 = **${sp} %**. Med bare ${k} personer er dette et tegn, ikke et bevis.`, hint: "Finn endringen, og del den på summen for utgave 1." };
};
const bre10 = (r, n) => { const v = r.av([4, 6, 8, 10, 12]); return { type: "sim", sp: `Prototypen er et høyt lampestativ med vekten øverst. Gjør foten **bred nok** til at stativet står i vindkast på **${v} m/s**, men **ikke bredere enn du trenger**.`, sim: "taarn", start: { fot: 2, vekt: "oppe", vind: v }, vis: ["fot"], maal: bremaal10(v), riktige: { fot: bremin10(v), vekt: "oppe", vind: v }, losning: `Test én ting om gangen: her endrer du bare foten. Den minste bredden som holder, er **${bremin10(v)} cm**. En litt bredere fot er en sikkerhetsmargin.`, hint: "Begynn smalt, og øk ett steg om gangen til stativet står." }; };
const bremin10 = v => { for (let f = 2; f <= 12; f++) if (!SIM.taarn.verdi({ fot: f, vekt: "oppe", vind: v }).faller) return f; return 12; };
const bremaal10 = v => { const f = bremin10(v), a = SIM.taarn.verdi({ fot: f, vekt: "oppe", vind: v }).vinkel, b = SIM.taarn.verdi({ fot: Math.min(12, f + 1), vekt: "oppe", vind: v }).vinkel; return { faller: [0, 0], vinkel: [a, b] }; };
lag({
  id: "kh10-prototype", kap: "Fra behov til løsning", navn: "Prototyper og testing", ikon: "v1→3", om: "Bygg raskt, prøv på ekte folk, og la testen bestemme hva du gjør videre.",
  forklar: () => [
    { t: "En prototype er et **spørsmål du kan ta på**. Før du bygger, skriv ned hva du vil finne ut: Passer den i hånda? Holder skjøten? Forstår folk hvilken vei den skal åpnes? Én prototype svarer sjelden på alt." },
    { t: "Velg hvor ferdig den skal se ut etter spørsmålet:\n- **Grov** (papp, teip, leire): størrelse, form og rekkefølge.\n- **Fungerende** (riktig materiale, enkel utførelse): styrke og bevegelse.\n- **Ferdig utseende:** farge, overflate og hva folk legger merke til.\n\nLager du den for fin for tidlig, kvier både du og andre dere for å endre den.", f: rad([[F.skisse("lampe", 1), "Idé"], [F.skisse("lampe", 2), "Med detaljer"], [F.skisse("lampe", 4), "Ferdig form"]], 130) },
    { t: "En god test er lik for alle:\n- Gi en **oppgave**, ikke en forklaring: «Få ut boka.»\n- Vær stille, og se hva som skjer.\n- Skriv ned hvor det stopper, og hva som blir sagt.\n- Spør til slutt: «Hva trodde du kom til å skje?»\n\nMå du forklare tingen, har du funnet noe som skal endres." },
    { t: "Endre **én ting om gangen**. Bytter du både form og materiale, vet du ikke hva som hjalp. I modellen er det bare foten som endres, og du ser med en gang hva den gjør.", f: F.sim("taarn", { fot: 4, vekt: "oppe", vind: 8 }, { vis: ["fot"] }) },
    { t: "Skriv resultatene i en tabell, så dere kan sammenligne utgavene. Fem personer er ofte nok til å oppdage de største problemene, men for få til å si noe sikkert om prosent og gjennomsnitt.", f: F.tabell([["Utgave", "Endret", "Hva skjedde"], ["1", "Papp, lokk uten kant", "4 av 5 dro feil vei"], ["2", "Kant på lokket", "1 av 5 dro feil vei"], ["3", "Kant og pil", "Alle fant den"]]) },
    { t: "Det finnes to slags feil. **Den stopper brukeren** må rettes nå. **Den irriterer** kan vente. Skriv lista i den rekkefølgen. Da bruker du den siste timen på det som betyr mest." },
    { t: "**Prøv selv (45 minutter):** Lag en mobilholder av ett ark kraftig kartong, med bare saks. Prøv den, noter hva som svikter, og endre én ting. Gjør det tre ganger.\n\n**Slik vet du at det virker:** Mobilen står i ett minutt mens du trykker på skjermen, og du kan peke på hva som ble endret mellom hver utgave." }
  ],
  X: [[1.6, 2, 5, testTab10], [1.2, 1, 4, bre10]],
  T: `1 # Tegn tre ulike prototyper av den samme tingen: en holder til en blyant. Bruk ett minutt på hver. # Tre tydelig ulike løsninger|Hver av dem kan bygges i papp|Det går fram hvor blyanten skal være # Tre raske tegninger er mer nyttige enn én fin. # # liggende
3 # Tegn en testplan med fire ruter: utstyret, oppgaven brukeren får, det du ser etter, og det du gjør med resultatet. # Alle fire rutene er fylt|Oppgaven er skrevet som noe brukeren skal gjøre|Det du ser etter, kan telles eller måles # Skriv oppgaven slik at den ikke røper hvordan tingen virker. # # liggende`,
  Q: `1 # Hvorfor bygger man en prototype i **papp** først? # Den er rask og billig å endre. # Papp er sterkere enn tre.|Papp tåler regn bedre enn plast.|En pappmodell kan selges med en gang. # Feil i papp koster noen minutter. Den samme feilen i eik koster en dag. # Hva er lett å gjøre om igjen?
1 # Hva er den viktigste grunnen til å **teste** en prototype? # å finne ut hva som må endres # å vise fram hvor flink man er|å få et bilde til plakaten|å bruke opp materialet # Testen er til for å lære, ikke for å få ros. # Hva vet du etterpå som du ikke visste før?
1 # Hvem bør prøve prototypen? # noen som likner dem den er laget til # bare den som har laget den|den på gruppa som liker den best|den som har bygd flest ting før # Du vet alt hvordan den virker, så du oppdager ikke det som er uklart. # Hvem skal bruke den til slutt?
1 # Hva betyr det at noe er **iterativt**? # at man går i runder og forbedrer # at man blir ferdig på første forsøk|at arbeidet gjøres av en maskin|at alle på gruppa gjør det samme # Lage, prøve, endre, og så en runde til. # Tenk på å gjenta.
1 # Brukeren drar i lokket, men det skal **skyves**. Hva gjør du? # noterer det, og endrer lokket # sier at det er feil|viser det med en gang|tar tilbake prototypen # Når noen gjør «feil», viser tingen noe annet enn du mente. Det er tingen som skal rettes. # Hvem eller hva skal endres?
2 # Du vil finne ut om et håndtak har riktig **tykkelse**. Hvilken prototype er best? # tre håndtak i leire med ulik tykkelse # en tegning av håndtaket i farger|en nøyaktig arbeidstegning med mål|en ferdig lakkert utgave i bjørk # Spørsmålet handler om hånda, og da må noe holdes i. Tre varianter kan sammenlignes. # Hva må brukeren gjøre for å gi deg svar?
2 # Hva bør du si **først** til en som skal teste? # hva de skal prøve å få til # hvordan alle delene virker|hva de andre har gjort feil|hvilket svar du håper på # Får de en oppgave uten bruksanvisning, ser du om tingen forklarer seg selv. # Hva trenger de for å komme i gang?
2 # Fire av fem finner ikke bryteren. Hva er den beste **neste** prototypen? # samme lampe med en annen plassering av bryteren # en helt ny lampe med fem nye funksjoner|samme lampe i en annen farge på foten|samme lampe med en lang bruksanvisning # Endre det testen pekte på, og la resten være likt. Da kan resultatene sammenlignes. # Hva var det testen viste?
2 # En prototype av et bord er bygd i **1:10**. Hva kan den **ikke** svare på? # om bordet er stødig å lene seg på # hvordan formen ser ut fra siden|hvor mange deler bordet trenger|om beina står på linje # Styrke og tyngde følger ikke målestokken. Bæreevnen må prøves i full størrelse. # Kan du lene deg på den?
2 # Hvorfor er det lurt å skrive ned det testpersonen **sier**, ord for ord? # Du husker gjerne det du håpet å høre. # Da kan du rette skrivefeilene deres.|Det er bare lange svar som teller.|Da slipper du å se på hva de gjør. # Et sitat kan leses av hele gruppa. Et inntrykk blir lett farget av det dere ønsker. # Hva gjør hukommelsen med svarene?
3 # Dere bytter **både** lim og treslag, og nå holder skjøten. Hva vet dere? # at den nye kombinasjonen holder, men ikke hvorfor # at det nye limet er sterkest|at det nye treslaget er sterkest|at det gamle limet var ødelagt # Med to endringer på en gang kan dere ikke si hva som hjalp. Prøv dem hver for seg. # Hvor mange ting ble endret?
3 # Dere skal prøve hvor mye en hylle tåler. Hvordan bør dere øke lasten? # litt om gangen, og notere når den gir etter # så mye som mulig med en gang|ved å stå på den én etter én|bare til den lasten dere håper på # Små steg viser hvor grensen er, og hva som svikter først. Hold føttene unna, og bruk vekter eller bøker. # Hvordan finner du grensen?
3 # En bruker sier: «Den er kjempefin!» og legger tingen fra seg etter to sekunder. Hva bør du feste deg ved? # at tingen ble lagt bort # at ordet kjempefin ble brukt|at testen gikk så fort|at det ikke kom noen spørsmål # Folk er høflige. Det de gjør, sier ofte mer enn det de sier. Spør hva den kunne vært brukt til. # Hva er sikrest, ordene eller handlingen?
3 # Når er det riktig å lage en prototype med **ferdig utseende**? # når spørsmålet er hva folk legger merke til # når dere ikke vet hvor stor tingen skal være|når dere har dårlig tid i starten|når ingen har testet den ennå # Farge og overflate påvirker folk så mye at de bør undersøkes for seg, når form og funksjon er på plass. # Hva slags spørsmål handler om utseende?
3 # Hva er en **sikkerhetsmargin** når du bygger noe som skal bære? # at det tåler mer enn det får i vanlig bruk # at det er testet av to ulike personer|at det er merket med navn og dato|at det bare brukes når noen ser på # Folk lener seg, hopper og setter fra seg for mye. Derfor bygges det sterkere enn kravet. # Hva skjer når noen gjør noe uventet?
4 # Dere tester på **fem klassekamerater**, og alle klarer oppgaven. Hva er den tryggeste konklusjonen? # De største problemene er trolig borte for elever som dem. # Produktet virker for alle.|100 % av befolkningen forstår det.|Dere trenger aldri å teste mer. # Fem like personer sier lite om eldre, små barn eller folk med dårlig syn. # Hvem har dere ikke spurt?
4 # Gruppa vil **ikke** vise prototypen før den er perfekt. Hva er den største risikoen? # De får vite om feilen når det er dyrt å rette den. # Den blir for billig å lage.|De får for mange tilbakemeldinger.|Andre får se hvor pent de har arbeidet. # Jo lenger man venter, jo mer må gjøres om. Tidlige feil er billige feil. # Når er en feil lettest å rette?
4 # En test av en vannflaske blir gjort **innendørs ved en pult**. Flaska skal brukes på fjelltur. Hva mangler? # hansker, vind og ujevnt underlag # en finere pult|flere like flasker|et skjema med rutenett # En test må likne bruken. Kalde fingre og hansker avslører andre feil enn varme hender ved en pult. # Hvordan er det der flaska skal brukes?
4 # Etter tre runder går testene **dårligere** enn i runde to. Hva er best å gjøre? # gå tilbake til utgave to, og endre noe annet # fortsette, siden det alltid går framover|bytte ut testpersonene til det går bedre|slette resultatene fra runde to # Derfor tar man vare på hver utgave og skriver hva som ble endret. Et skritt tilbake er også framgang. # Hva var forskjellen på runde to og tre?
4 # Lista etter testen har fire feil. Hvilken retter du **først**? # Lokket klemmer fingrene. # Fargen er litt mørkere på baksiden.|Navnet er skrevet med for små bokstaver.|To av fem ville hatt den i blått. # Det som kan skade, går foran alt annet. Så kommer det som stopper brukeren, og til slutt det som irriterer. # Hvilken kan gjøre skade?
5 # Du vil prøve om en **app** gir mening før du kan programmere den. Hva er den raskeste nyttige testen? # Tegn skjermene på papir, og bytt ark når noen «trykker». # Lær deg et programspråk, og lag den ferdig.|Lag en logo, og spør om den er fin.|Skriv en rapport om hva appen skal kunne. # En papirprototype viser om rekkefølgen er forståelig, lenge før noe er laget. # Hva er det du trenger svar på?
5 # To grupper prøver hver sin stol. Gruppe A viser bare vellykkede tester. Gruppe B viser også **tre mislykkede**. Hvem har mest troverdig dokumentasjon? # B, for da kan man se hvordan de kom fram # A, for stolen har ikke feilet|begge like mye, siden begge har en stol|ingen, for man kan ikke dokumentere en test # Feilene viser hva som ble prøvd, og hvorfor stolen ser ut som den gjør. # Hvem kan du kontrollere?
5 # En prototype til et lekeapparat består alle testene. Hva mangler før **barn** kan bruke den til vanlig? # at noen med ansvar har vurdert sikkerheten # at den er malt i sterke farger|at gruppa har prøvd den selv én gang til|at den er vist på en utstilling # En skoleprøve er ikke en godkjenning. Klemfare, fall og materialer må vurderes av noen med kunnskap om det. # Hvem har ansvaret hvis noe går galt?
5 # Testpersonene bruker tingen til **noe helt annet** enn den er laget for, og de liker det. Hva gjør dere? # undersøker det, for det kan være et sterkere behov # ber dem slutte og bruke den riktig|stryker testen, siden den er ugyldig|gjør tingen umulig å bruke feil # Uventet bruk er et funn. Kanskje har dere løst et annet problem enn dere trodde. # Hva forteller bruken deg?`,
  P: `1 # En prototype trenger ikke å være pen. # En prototype må se ferdig ut for å kunne testes.
1 # En mislykket test kan være nyttig. # Går testen dårlig, er arbeidet bortkastet.
2 # Testpersonen bør få en oppgave å løse. # Testpersonen bør få vite nøyaktig hvordan alt virker først.
2 # Når noen bruker tingen feil, er det tingen som skal endres. # Når noen bruker tingen feil, må de lære seg å bruke den.
3 # Endrer du én ting, vet du hva som hjalp. # Det går raskest å lære når alt endres samtidig.
3 # Styrke må prøves i riktig materiale. # En modell i papp viser hvor mye den ferdige hylla tåler.
4 # Fem testpersoner kan avsløre store feil, men ikke gi sikre prosenttall. # Når fem av fem klarer det, klarer alle det.
4 # Det som er farlig, rettes først. # Feil rettes i den rekkefølgen de ble oppdaget.
5 # Papir kan være nok til å teste en app. # En app kan bare testes når den er programmert.
5 # Uventet bruk kan vise et nytt behov. # Uventet bruk er alltid en feil hos brukeren.`,
  B: `1 # prototype # en utgave laget for å prøve noe ut
1 # test # å prøve noe for å få svar på et spørsmål
1 # iterasjon # én runde med å lage, prøve og endre
2 # testperson # en som prøver tingen mens du ser på
2 # grov prototype # rask utgave i papp eller teip
2 # fungerende prototype # utgave som gjør jobben, men ikke ser ferdig ut
3 # variabel # det ene du endrer mellom to prøver
3 # sikkerhetsmargin # at noe tåler mer enn vanlig bruk krever
4 # papirprototype # skjermer tegnet på ark som byttes for hånd
4 # utgave # en bestemt versjon med nummer og dato
5 # feilkilde # noe som kan gjøre resultatet av testen misvisende
5 # brukertest # å se på mens en i målgruppen løser en oppgave`,
  K: `1 # Sett runden i rekkefølge. # skriv hva du vil finne ut|bygg en enkel utgave|la noen prøve|noter hva som skjedde|endre én ting # # Hva må være klart før du bygger?
2 # En brukertest, fra start til slutt: # skriv oppgaven på et kort|gi testpersonen kortet|se på uten å hjelpe|spør hva de forventet|bestem hva som skal endres # Spør etterpå, ikke underveis, ellers forstyrrer du. # Når bør du stille spørsmål?
3 # Prototyper av en stol, fra den som tar kortest tid til den som tar lengst: # skisse med mål|modell i kartong 1:10|full størrelse i papp|prøvestol i furu|ferdig stol i bjørk # # Hvilken kan lages på fem minutter?
4 # Sett feilene i den rekkefølgen de bør rettes. # skarp kant der man holder|lokket sitter fast for tre av fem|teksten er vanskelig å se i svakt lys|en skrue har en annen farge # Fare først, så det som stopper bruken, så det som irriterer. # Hva kan skade?`,
  Y: `1 # En prototype lages for å [prøves|selges]. Den skal være [lett|dyr] å endre. #
2 # Gi testpersonen en [oppgave|bruksanvisning], og [se på|hjelp til] mens oppgaven løses. #
3 # Endre [én|tre] ting om gangen. Da vet du hva som [hjalp|kostet mest]. #
4 # Fem personer kan avsløre [store feil|nøyaktige prosenttall]. Er de like, sier testen lite om [andre grupper|formen]. #
5 # Når alle bruker tingen på en uventet måte, er det et [funn|bevis] som bør [undersøkes|skjules]. #`,
  S: [{ n: [1, 3], sp: "Hvilken prototype gir raskest svar på spørsmålet?", k: ["Papp og teip", "Riktig materiale"], hint: "Handler spørsmålet om form, eller om styrke og slitasje?", t: `0 # Er boksen for bred for hylla?
0 # Når man knaggen fra rullestol?
0 # Hvor mange rom bør skuffen ha?
0 # Hvilken vei prøver folk å åpne lokket?
0 # Er formen for høy for bordet?
1 # Tåler skjøten vekten av en person?
1 # Slites oljen bort av daglig vask?
1 # Sprekker treet når skruen settes inn?
1 # Blir metallet for varmt i sola?
1 # Holder limet etter en uke ute?` }, { n: [3, 5], sp: "Hva er dette fra testen?", k: ["Stopper brukeren", "Irriterer, men stopper ikke", "Kan skade"], hint: "Kommer brukeren videre? Kan noen bli skadet?", t: `0 # Finner ikke åpningen.
0 # Lokket lar seg ikke løfte med våte hender.
0 # Skjønner ikke at delen skal vris.
1 # Fargen er kjedelig.
1 # Den lager en liten knirkelyd.
1 # Teksten er litt for lang.
2 # Metallkanten er ikke filt.
2 # Hylla løsner når noen lener seg på den.
2 # Batteriet blir varmt.` }],
  rask: `Utgave laget for å prøves # prototype # kopi|serie|original
En runde til # iterasjon # presentasjon|kalkyle|avslutning
Endre per runde # én ting # alt|to farger|fem ting
Bruker får først # oppgave # fasit|manual|premie
Raskest å bygge i # papp # eik|messing|stein
Testen viste # et funn # et krav|en skisse|en vekt
Rettes først # det farlige # fargen|navnet|det dyre
12 + 8 + 10, snitt # 10 # 30|15|9
Fra 20 s til 15 s # 25 % ned # 5 % ned|15 % ned|75 % ned
Tåler mer enn kravet # margin # svinn|rabatt|toleranse
App prøvd på ark # papirprototype # plakat|storyboard|logo
Kan gjøre svaret feil # feilkilde # bruker|margin|versjon`
});

/* ============================== 3. VISUALISERE: VELGE TEGNEMÅTE ============================== */
const plan10 = (o = {}) => F.plantegning({ rom: [{ x: 0, y: 0, b: 6, h: 4, navn: "Verksted" }, { x: 6, y: 0, b: 3, h: 4, navn: "Lager" }], dor: [{ x: 2, y: 4, vei: "opp" }], vindu: [{ x: 2, y: 0, l: 2 }], mal: "1:100", ...o });
Object.assign(FIG, { plan10: () => plan10(), snitt10: () => F.snitt({ b: 8, etasjer: 2, maalsett: true }), fasade10: () => F.fasade({ b: 9, tak: "pult", maalsett: true }), krakkdel: () => F.sammenstilling("krakk", { ut: 1 }), skrindel: () => F.sammenstilling("skrin", { ut: 1 }), kassetegning: () => F.arbeidstegning("kasse"), skrintegning: () => F.arbeidstegning("skrin"), lampeskisse: () => F.skisse("lampe", 2) });
const TEGNEMAATE = { skisse: b => F.skisse("lampe", 1, { b: Math.min(b, 180), alt: "En tegning" }), plan: () => plan10({ alt: "En tegning", maalsett: false, mal: "" }), snitt: () => F.snitt({ b: 8, etasjer: 2, maalsett: false, alt: "En tegning" }), fasade: () => F.fasade({ b: 9, alt: "En tegning" }), arbeid: () => F.arbeidstegning("skrin", { alt: "En tegning" }), deler: () => F.sammenstilling("krakk", { ut: 1, nr: false, alt: "En tegning" }), rom: () => F.perspektiv("rom", { linjer: false }) };
const arkQ10 = (r, n) => {
  const [navn, L, H] = r.av([["en hylle", 240, 90], ["en benk", 180, 60], ["et bord", 160, 75], ["en pultrekke", 300, 72], ["et skap", 120, 200], ["en utstillingsvegg", 480, 240], ["en scene", 600, 300], ["et tak over sykler", 900, 250], ["en krakk", 40, 45], ["et skrin", 30, 20], ["en lampe", 50, 70]]), M = [2, 5, 10, 20, 50, 100], gaar = m => L / m <= 25 && H / m <= 17, svar = M.find(gaar), i = M.indexOf(svar);
  return { type: "valg", sp: `Du skal tegne ${navn} med lengden **${L} cm** og høyden **${H} cm**. På et liggende A4-ark har du plass til 25 · 17 cm. Hvilken målestokk gir **størst tegning som får plass**?`, svar: "1:" + svar, feil: r.trekk(M.filter((m, j) => m !== svar && Math.abs(j - i) < 4), 3).map(m => "1:" + m), losning: `I 1:${svar} blir tegningen ${tall(runde(L / svar, 1))} · ${tall(runde(H / svar, 1))} cm.${i ? ` I 1:${M[i - 1]} ville den blitt ${tall(runde(L / M[i - 1], 1))} · ${tall(runde(H / M[i - 1], 1))} cm, og det er for stort.` : ""}`, hint: "Del begge målene på tallet i målestokken. Begge må få plass." };
};
const lesPlan10 = (r, n) => {
  const a = r.hel(4, 7), b = r.hel(2, 4), h = r.hel(3, 5), [n1, n2] = r.av([["Verksted", "Lager"], ["Atelier", "Mørkerom"], ["Øvingsrom", "Bod"], ["Kafé", "Kjøkken"]]), fig = F.plantegning({ rom: [{ x: 0, y: 0, b: a, h, navn: n1 }, { x: a, y: 0, b, h, navn: n2 }], dor: [{ x: 1.5, y: h, vei: "opp" }], vindu: [{ x: 1, y: 0, l: 2 }], mal: "1:100" });
  if (n < 4 || r.sjanse(.4)) return { type: "tall", sp: `Plantegningen er i **1:100**. Hele bredden er målsatt, og rommet «${n2}» er **${b} m** bredt. Hvor stort er rommet **${n1}**, regnet i kvadratmeter?`, fig, svar: a * h, enhet: "m²", losning: `${n1} er ${a + b} − ${b} = ${a} m bredt og ${h} m langt. ${a} · ${h} = **${a * h} m²**.`, hint: "Finn bredden på rommet først. Hele huset er målsatt." };
  const m = r.av([20, 50]); return { type: "tall", sp: `Planen skal tegnes på nytt i **1:${m}**. Hvor mange centimeter lang blir den lengste siden på papiret?`, fig, svar: runde((a + b) * 100 / m, 1), enhet: "cm", losning: `Siden er ${a + b} m = ${(a + b) * 100} cm. ${(a + b) * 100} : ${m} = **${tall(runde((a + b) * 100 / m, 1))} cm**.`, hint: "Gjør om til centimeter først." };
};
lag({
  id: "kh10-visualisere", kap: "Fra behov til løsning", navn: "Velg riktig tegnemåte", ikon: "2D/3D", om: "Skisse, plan, snitt eller perspektiv? Velg tegning etter hvem som skal lese den.",
  forklar: () => [
    { t: "En tegning er et verktøy for en bestemt jobb. Spør deg: **Hvem** skal lese den, og **hva** skal de gjøre etterpå? Den som skal like ideen, trenger noe annet enn den som skal sage delene." },
    { t: "Fem tegnemåter du bør kunne velge mellom:\n- **Skisse:** finne ideer, fort.\n- **Forklaringstegning:** skisse med piler og ord.\n- **Arbeidstegning:** mål, så den kan lages.\n- **Sammenstilling:** delene fra hverandre, så den kan monteres.\n- **Perspektiv:** hvordan det kjennes å være der.", f: rad([[F.skisse("lampe", 2), "Forklaring"], [F.sammenstilling("krakk", { ut: 1, nr: false }), "Sammenstilling"]], 170) },
    { t: "For rom og hus brukes tre rette tegninger. **Planen** viser rommet ovenfra, som om taket var løftet av. **Fasaden** viser veggen utenfra. **Snittet** er huset skåret over, og der ser du takhøydene og hvordan trappa går mellom etasjene.", f: F.snitt({ b: 8, etasjer: 2, maalsett: true }) },
    { t: "Strekene er et språk:\n- **Tykk strek:** det som er skåret over, eller ytterkanten.\n- **Vanlig strek:** kanter du ser.\n- **Stiplet:** kanter som er skjult.\n- **Tynn strek:** mål og hjelpelinjer.\n\nBruker du samme tykkelse på alt, må leseren gjette hva som er viktig.", f: F.arbeidstegning("skrin") },
    { t: "Velg målestokk ut fra arket. En benk på 180 cm får ikke plass på et A4-ark i 1:5, for da blir den 36 cm. I 1:10 blir den 18 cm. Er den mye mindre enn det, mister du detaljer. Vis heller én detalj for seg i 1:2 enn å gjøre hele tegningen større." },
    { t: "Et bilde i perspektiv eller fra en skjerm kan **overtale**. Lav øyehøyde, store trær og sol gjør nesten alt hyggelig. Vil du være ærlig, så vis stedet fra vanlig øyehøyde, og med det været som er vanligst.", f: F.perspektiv("gate", { x: 190, y: 120 }) },
    { t: "Frihånd eller skjerm? Frihånd er raskest når du ikke vet hva du vil. Skjermen er best når noe skal endres mange ganger, måles nøyaktig eller sendes til en maskin. De fleste veksler mellom dem i det samme prosjektet." },
    { t: "**Prøv selv (30 minutter):** Du trenger blyant, linjal og tre ark. Velg en stol. Tegn den som skisse med ord, som arbeidstegning med tre mål, og i perspektiv på et sted der den brukes.\n\n**Slik vet du at det virker:** En annen kan si hvilken tegning som passer til å selge stolen, og hvilken som trengs for å bygge den." }
  ],
  N: [{ f: (id, b) => TEGNEMAATE[id](b || 200), navn: "Hva slags tegning er dette?", vis: x => `Hvilket bilde viser en **${x}**?`, om: "Hva er denne tegningen best til?", b: 150, l: `1 # skisse # idéskisse # prøve ut mange former på kort tid
1 # plan # plantegning # vise hvordan rommene ligger, sett rett ovenfra
2 # snitt # snittegning # vise takhøyder, trapp og hva som er over hverandre
2 # fasade # fasadetegning # vise én yttervegg med dør og vinduer
2 # arbeid # arbeidstegning # gi alle mål til den som skal lage delene
2 # deler # sammenstilling # vise i hvilken rekkefølge delene settes sammen
1 # rom # perspektivtegning # vise hvordan det ser ut å stå i rommet` }],
  X: [[1.5, 2, 5, arkQ10], [1.3, 2, 5, lesPlan10]],
  T: `1 # Tegn en kopp på to måter: først en rask skisse, så forfra og ovenfra med rette linjer. # Skissen er gjort på under ett minutt|Tegningen forfra og ovenfra har samme bredde|Hanken er med på begge # Skissen viser hvordan den ser ut. De to andre viser hvor stor den er. # steg:kopp
3 # Tegn planen av et rom du kjenner, i 1:50. Vis dører, vinduer og to møbler. # Veggene har tykkelse|Døra har en bue som viser hvor den slår|Målestokken står på arket # Et rom på 4 m blir 8 cm. Mål rommet med skritt hvis du ikke har målebånd, og skriv at målene er omtrentlige. # # liggende
5 # Tegn et snitt gjennom en trapp med rommet under. Vis hvem som får plass å stå der. # Trappa er skåret over og tegnet med tykk strek|Et menneske er med som mål|Takhøyden er skrevet på det laveste og det høyeste stedet # Bare snittet kan vise dette. Planen viser gulvet, men ikke høyden. # # liggende`,
  Q: `1 # Du skal finne på mange former til en vase på fem minutter. Hva bruker du? # raske skisser # arbeidstegning med alle mål|snitt i målestokk|en 3D-modell på skjermen # Skissen er rask å lage og lett å forkaste. # Hva koster minst tid per idé?
1 # Hva kan du **lese best** av en slik tegning? # om et langt bord får plass på gulvet # hvor høyt det er opp til taket|hvilken farge det er på veggene|hvordan huset ser ut fra gata # Den tegnes som om taket er løftet av. # Hvor står du når du ser det slik? # plan10
1 # Hvorfor skriver man ord og piler på en skisse? # for å vise hva som ikke synes i formen # for å dekke over skjeve streker|for å gjøre arket fullt|for å slippe å tegne den på nytt # Bevegelse, materiale og funksjon kan ikke alltid leses av formen alene. # Hva forteller ordene her? # lampeskisse
1 # Hva må stå på en arbeidstegning for at noen skal kunne **lage** tingen? # målene # skygger på flatene|en dato i framtida|bakgrunnen # Uten mål kan ingen sage delene riktig. # Hva trenger den som skal sage?
1 # Hvilken tegning passer best til en **monteringsanvisning**? # delene trukket fra hverandre # et bilde av stua med tingen ferdig|en strek rundt den ferdige tingen|et nærbilde av overflaten # Da ser du både delene og hvor de skal. # Hva er vanskelig når du setter sammen et møbel? # krakkdel
2 # Hvilken tegning viser **takhøyden**? # snittet # planen|taket sett ovenfra|en skisse av døra # Snittet skjærer huset over, så alle høydene blir synlige. # Hvor må du se fra for å se høyden inne? # snitt10
2 # Hva betyr en **stiplet** linje på en arbeidstegning? # en kant som er skjult bak noe # et sted der det skal klippes|en kant som er skarp|en linje som er tegnet feil # Den viser det du ikke kan se fra den siden. # Se på bunnen og sidene i skrinet. # skrintegning
2 # Hva tegnes med den **tykkeste** streken i et snitt? # det som er skåret over # møblene i rommet|målene på siden|det som er langt unna # Da ser øyet straks hva som er vegg, tak og gulv. # Hva ville sagbladet gått gjennom?
2 # En detalj på 3 cm er viktig, men blir borte i 1:20. Hva gjør du? # tegner detaljen for seg i 2:1 # skriver at den er viktig|tegner hele tingen i 1:1|bruker rødt på hele tegningen # I 1:20 blir den 1,5 mm. En egen detaljtegning er vanlig. I 2:1 blir den 6 cm. # Hvor stor blir 3 cm i 1:20?
2 # Hvorfor er planen tegnet uten skygger og farger? # Den skal kunne måles og leses likt av alle. # Arkitekter har bare lov til å bruke svart.|Farger gjør rommet mindre.|Skygger ville gjort veggene skjeve. # Planen er informasjon. Stemningen viser du i et annet bilde. # Hva skal den brukes til? # plan10
2 # Hvilken målestokk er best for en tegning av en **splint på 4 cm** på et A4-ark? # 2:1 # 1:10|1:20|1:50 # 2:1 er dobbel størrelse, 8 cm. De andre gjør den mindre enn en lillefingernegl. # Skal den bli større eller mindre på arket?
3 # Naboene skal si hva de mener om et nytt hus, og mange har aldri lest en plantegning. Hva bør du ta med? # et bilde fra gata i øyehøyde, i tillegg til planen # bare planen, for den er mest nøyaktig|et snitt av grunnmuren i 1:20|en kuttliste over all kledningen # Folk vil vite hvordan det blir å gå forbi. Planen kan ligge ved for dem som vil måle. # Hva lurer naboen på?
3 # En snekker får en fin perspektivtegning av en hylle. Hva er problemet? # Målene lar seg ikke lese ut av den. # Den er tegnet med feil slags blyant.|Hylla ser for stor ut.|Den mangler skygger og farger. # I perspektiv blir like lengder tegnet ulikt lange. Snekkeren trenger arbeidstegning og kuttliste. # Er det som er langt unna, tegnet i riktig lengde?
3 # Det står **1:50** på en tegning, men den er forstørret i kopimaskinen. Hva er den tryggeste måten å finne et mål på? # lese det som står skrevet # måle med linjal og gange med 50|gjette ut fra døra|måle to ganger og ta snittet # Når arket er forstørret, stemmer ikke målestokken lenger. De skrevne målene gjelder fortsatt. # Hva endrer seg ikke når arket forstørres?
3 # Hvorfor setter mange inn en **målestokklinje** (en strek merket 1 m) på tegningen? # Den følger med når tegningen forstørres. # Den er et krav for at tegningen skal være gyldig.|Den viser hvor nord er.|Den viser hvor tykk veggen er. # Streken blir større sammen med tegningen, og derfor kan du alltid måle mot den. # Hva skjer med streken i kopimaskinen?
3 # Du vil vise at en boks kan **stables** med andre bokser. Hvilken tegning viser det best? # to bokser over hverandre, snittet gjennom kanten # én boks sett forfra i farger|lokket sett ovenfra|en liste med mål på alle sidene # Snittet viser hvordan kanten griper i boksen under. Det er der stablingen skjer. # Hvor er det viktige som ellers er skjult?
3 # Når lønner det seg å tegne på **skjerm** i stedet for på papir? # når samme del skal endres og brukes mange ganger # når du ikke vet hva du vil lage|når du har ett minutt på en idé|når du skal tegne av en venn # En endring gjøres ett sted, og filen kan sendes til en maskin. # Hva er tungvint med viskelær?
4 # Et salgsbilde av en ny bygård viser høye trær, sol og bare tre biler. Snittet viser at gata ligger i **skygge fra kl. 12**. Hva bør en kritisk leser gjøre? # sammenligne bildet med planen og snittet # stole på bildet, siden det har flest detaljer|se bort fra snittet, siden det er svart-hvitt|telle hvor mange farger som er brukt # Det tegnede bildet viser det man vil vise. Snittet kan kontrolleres. # Hvilken av tegningene kan måles?
4 # To grupper tegner samme benk. Den ene har **tolv mål**, den andre har fem. Den med tolv har skrevet samme lengde tre steder, med to ulike tall. Hvilken er best å bygge etter? # den med fem, hvis alle nødvendige mål er der # den med tolv, for mer er alltid tryggere|ingen, for en benk må ha minst tjue mål|begge er like gode, siden formen er lik # Skriv hvert mål ett sted. Står det to ganger, kan det bli feil når noe endres. # Hva gjør den som bygger når tallene er ulike?
4 # Hvorfor tegner designere ofte et **menneske** ved siden av produktet, uten ansikt og detaljer? # for å vise størrelsen uten å ta oppmerksomheten # for å skjule at tegningen er uferdig|for å vise hvem som eier det|for å slippe å skrive et navn # Figuren er et mål alle kjenner. Med for mange detaljer blir den hovedpersonen. # Hva skal du se på først?
4 # Hva er den største **svakheten** ved bare å vise ett bilde av en idé? # Leseren kan ikke se det som er skjult eller bak. # Ett bilde er dyrere å lage enn fem.|Bildet blir alltid for mørkt.|Leseren husker ikke bildet dagen etter. # Velg minst to tegninger som svarer på ulike spørsmål, for eksempel hvordan det kjennes, og hvordan det virker. # Hva er på baksiden?
4 # Du viser planen til en person som **ikke ser godt**. Hva hjelper mest? # en modell som kan tas på, og en muntlig forklaring # samme plan med lysegrå, tynne streker|en plan med flere møbler|en video uten lyd # Tegning er ikke den eneste måten å visualisere på. En modell kan leses med hendene. # Hvilken sans kan brukes i stedet?
5 # Dere har **tre ark** til å forklare en ny sykkelbod for elevrådet, rektor og den som skal bygge den. Hva er det beste utvalget? # perspektiv, plan med mål og sammenstilling # tre perspektiver i ulike farger|tre arbeidstegninger i ulik målestokk|plan, plan i farger og plan i svart-hvitt # Hvert ark svarer på et eget spørsmål: Hvordan blir det? Passer det? Hvordan bygges det? # Hva lurer hver av de tre på?
5 # Et prosjekt lages bare med ferdige 3D-klosser i et program. Alle forslagene i klassen blir **like**. Hva er den mest sannsynlige årsaken? # Programmet foreslår de formene det har lett for å lage. # Elevene har sett på hverandres skjermer hele tiden.|Skjermer kan bare vise firkanter.|Alle hadde det samme behovet. # Verktøyet påvirker ideene. Begynn med blyant eller leire, og gå til skjermen etterpå. # Hva er lettest å lage i programmet?
5 # En tegning er riktig, men **ingen forstår den**. Hvem har ansvaret for å gjøre noe? # den som har tegnet # den som leser|den som lager blyantene|ingen, siden den er riktig # En tegning er kommunikasjon. Når den ikke leses riktig, må noe tegnes annerledes eller forklares. # Hva var tegningen til?`,
  P: `1 # En skisse trenger ikke rette streker for å være nyttig. # En skisse er bare nyttig når den er pen.
1 # En plantegning er sett ovenfra. # En plantegning viser huset slik du ser det fra veien.
2 # Et snitt viser hvor høyt det er under taket. # En plantegning viser takhøyden.
2 # Skjulte kanter tegnes stiplet. # Skjulte kanter skal aldri tegnes.
3 # I perspektiv kan du ikke måle lengdene direkte. # I perspektiv er alle like lange ting tegnet like lange.
3 # Skrevne mål gjelder selv om arket er forstørret. # Kopierer du en tegning større, stemmer målestokken fortsatt.
4 # En fin illustrasjon kan skjule problemer. # Jo mer naturtro bildet er, jo mer kan du stole på det.
4 # Det samme målet bør bare stå ett sted. # Skriv målene så mange steder som mulig, så er du sikker.
5 # Verktøyet du tegner med, påvirker ideene. # Programmet du bruker, har ingenting å si for formen.
5 # En modell kan være en visualisering. # Å visualisere betyr alltid å tegne på papir.`,
  B: `1 # skisse # rask tegning for å prøve en idé
1 # plantegning # et rom sett rett ovenfra
1 # målestokk # forholdet mellom tegningen og virkeligheten
2 # fasade # yttervegg tegnet rett forfra
2 # snitt # tegning av noe som er skåret over
2 # sammenstilling # tegning med delene trukket fra hverandre
3 # målsette # skrive mål med piler på tegningen
3 # detaljtegning # en liten del tegnet i større målestokk
3 # målestokklinje # strek på tegningen som viser en kjent lengde
4 # illustrasjon # bilde som viser hvordan noe vil se ut
4 # øyehøyde # høyden tegningen er sett fra
5 # strektykkelse # brukes til å skille det viktige fra det mindre viktige
5 # visualisere # gjøre en tanke synlig for andre`,
  K: `1 # Sett tegningene i den rekkefølgen de vanligvis lages. # raske skisser|én skisse med forklaringer|arbeidstegning med mål|sammenstilling til den som skal montere # # Når vet du nok til å sette mål?
2 # Sett målestokkene fra største til minste tegning av samme stol. # 1:2|1:5|1:10|1:20|1:50 # Jo høyere tallet etter kolon er, jo mindre blir tegningen. # Hva blir en meter i hver av dem?
3 # Du skal lage en arbeidstegning. Sett arbeidet i rekkefølge. # velg målestokk som passer til arket|tegn tingen forfra|trekk tynne linjer ned til tegningen ovenfra|gjør kantene tydelige|sett på mål # Linjene fra den ene tegningen gir breddene i den neste. # Hva må være bestemt før første strek?
4 # Fra mest nøyaktig til mest stemning: # arbeidstegning med mål|snitt med møbler|perspektiv med lette skygger|fargelagt bilde med folk og vær # # Hvilken kan du bygge etter?`,
  Y: `1 # Rommet sett ovenfra er en [plan|fasade]. Veggen sett utenfra er en [fasade|plan]. #
2 # Kanter som er skjult, tegnes [stiplet|tykt]. Det som er skåret over, tegnes [tykt|stiplet]. #
3 # Den som skal bygge, trenger [mål|skygger]. Den som skal forstå stemningen, trenger [perspektiv|kuttliste]. #
4 # Et salgsbilde kan [overtale|måles]. Derfor bør du også se på [snittet|fargene]. #
5 # Vil du endre ideen mange ganger på fem minutter, er [blyant|skjerm] best. Skal delen til en maskin, trengs [en fil|et maleri]. #`,
  S: [{ n: [2, 5], sp: "Hvilken tegning svarer best på spørsmålet?", k: ["Plan", "Snitt", "Fasade"], hint: "Ser du ovenfra, tvers gjennom eller utenfra?", t: `0 # Er det plass til bordet mellom dørene?
0 # Hvilket rom ligger ved siden av badet?
0 # Hvor mange kvadratmeter er stua?
0 # Hvilken vei slår døra inn i rommet?
1 # Kan man stå oppreist på loftet?
1 # Hvor høyt er det under trappa?
1 # Hva ligger under stua?
1 # Hvor tykt er gulvet mellom etasjene?
2 # Sitter vinduene på linje utvendig?
2 # Hvilken kledning har veggen mot gata?
2 # Hvordan ser inngangen ut fra veien?` }, { n: [1, 4], sp: "Hvem har mest nytte av tegningen?", k: ["Den som skal lage", "Den som skal bestemme"], hint: "Trenger de mål, eller trenger de å forstå ideen?", t: `0 # kuttliste med alle deler
0 # arbeidstegning med mål i mm
0 # sammenstilling med tall på delene
0 # detalj av skjøten i 1:1
1 # fargelagt perspektiv med folk
1 # tre små skisser ved siden av hverandre
1 # bilde fra gata før og etter
1 # skisse med to setninger om ideen` }],
  rask: `Sett rett ovenfra # plan # snitt|fasade|perspektiv
Skåret over # snitt # plan|skisse|fasade
Vegg utenfra # fasade # snitt|plan|detalj
Delene fra hverandre # sammenstilling # perspektiv|snitt|collage
Skjult kant # stiplet # tykk|rød|prikket med farge
1 m i 1:20 # 5 cm # 20 cm|2 cm|50 cm
1 m i 1:50 # 2 cm # 5 cm|50 cm|20 cm
4 m i 1:100 # 4 cm # 40 cm|10 cm|1 cm
3 cm i 2:1 # 6 cm # 1,5 cm|2 cm|32 cm
Raskest for ideer # skisse # arbeidstegning|modell|snitt
Viser takhøyden # snitt # plan|kuttliste|kart
Viser stemning # perspektiv # kuttliste|plan|målsetting`
});

/* ============================== 4. MODELLERE ============================== */
const terreng10 = (r, n) => {
  const m = r.av([50, 100, 200, 500]), tyk = r.av([1, 2, 3]), h = r.av([1, 2, 3, 4, 5, 6]), mm = h * 1000 / m, lag = mm / tyk;
  if (!Number.isInteger(lag) || lag > 60) return terreng10(r, n);
  if (n < 5) return { type: "tall", sp: `Du bygger en skråning i målestokk **1:${m}**. Høydeforskjellen i virkeligheten er **${h} m**, og kartongen er **${tyk} mm** tykk. Hvor mange lag kartong trenger du oppå hverandre?`, svar: lag, enhet: "lag", losning: `${h} m = ${tall(h * 1000)} mm. Delt på ${m} blir det ${tall(mm)} mm i modellen. ${tall(mm)} : ${tyk} = **${lag} lag**.`, hint: "Finn høyden i modellen først, i millimeter." };
  return { type: "tall", sp: `En skråning i målestokk **1:${m}** er bygd av **${lag} lag** kartong på **${tyk} mm**. Hvor mange meter høydeforskjell viser modellen?`, svar: h, enhet: "m", losning: `${lag} · ${tyk} = ${tall(mm)} mm i modellen. ${tall(mm)} · ${m} = ${tall(h * 1000)} mm = **${h} m**.`, hint: "Regn ut høyden på modellen, og gang med målestokken." };
};
const vekt10 = (r, n) => { const m = r.av([2, 5, 10]), v = r.av([1000, 2000, 4000, 8000, 16000, 25000, 50000]) * (m === 2 ? .001 * 8 : m === 5 ? .001 * 5 : .001 * 10), kg = runde(v, 3), g = runde(kg * 1000 / m ** 3, 1); return { type: "valg", sp: `En skulptur skal veie **${tall(kg)} kg** når den er ferdig. Du lager en modell i **1:${m}** av det samme materialet, massiv som den store. Hvor mye veier modellen?`, svar: `${tall(g)} g`, feil: [...new Set([runde(kg * 1000 / m, 1), runde(kg * 1000 / m ** 2, 1), runde(kg * 1000 / m ** 3 / 2, 1)].map(x => `${tall(x)} g`))].filter(x => x !== `${tall(g)} g`), losning: `Modellen er ${m} ganger mindre i lengde, bredde **og** høyde. Vekten deles på ${m} · ${m} · ${m} = ${tall(m ** 3)}. Svaret er **${tall(g)} g**.`, hint: "Hvor mange retninger blir modellen mindre i?" }; };
const ramme10 = (r, n) => { const k = r.av([6, 7, 8, 9, 10]), fra = r.av(["uten", "med"]); return { type: "sim", sp: `Modellen av en vegg får et dytt med styrken **${k}** fra siden. Velg den rammen som gir **minst** skjevhet.`, sim: "fagverk", start: { form: fra, kraft: k }, vis: ["form"], maal: { skjevhet: [0, runde(SIM.fagverk.verdi({ form: "kryss", kraft: k }).skjevhet + .01, 2)] }, riktige: { form: "kryss", kraft: k }, losning: "Kryss gir trekanter i begge retninger, så rammen holder formen best. Én skråstang er nesten like bra og bruker mindre materiale.", hint: "Prøv alle tre, og les av skjevheten." }; };
lag({
  id: "kh10-modellere", kap: "Fra behov til løsning", navn: "Bygge modell for å tenke", ikon: "1:n", om: "Papp, leire, tråd eller skjerm: velg modell etter hva du vil finne ut.",
  forklar: () => [
    { t: "En modell er en måte å **tenke med hendene** på. Du oppdager ting du ikke ser på papiret: at taket skygger for vinduet, eller at to vegger ikke møtes. Bestem først hva modellen skal svare på." },
    { t: "Tre modeller, tre formål:\n- **Volummodell:** bare store klosser. Hvor høyt, hvor bredt, hvor på tomta?\n- **Arbeidsmodell:** kan klippes i og endres. Hvordan henger rommene sammen?\n- **Presentasjonsmodell:** nøyaktig og ren. Hvordan blir det ferdige?\n\nDe fleste modeller du lager, bør være av de to første slagene." },
    { t: "Velg materiale etter formen:\n- **Kartong og papp:** vegger, flater og rette kanter.\n- **Leire:** runde former du vil kjenne på.\n- **Metalltråd:** linjer, skjelett og bevegelse.\n- **Skjerm:** gjentakelse, nøyaktige mål og deler til en maskin.\n\nEt flatt ark er slapt. Med brett eller bue blir det stivt.", f: F.sim("papirprofil", { form: "brettet", last: 8 }) },
    { t: "Terreng bygges av **lag**. Hvert lag er en høydekurve fra kartet. Skal 4 meter vises i 1:200, blir det 20 mm. Er kartongen 2 mm tykk, trenger du 10 lag.\n\nTykkelsen teller også i veggene: En yttervegg på 30 cm er 6 mm i 1:50." },
    { t: "En ramme av pinner i en modell oppfører seg som en ramme i et hus. En firkant kan skyves skjev. En skråstang lager trekanter, og da holder den formen. Prøv.", f: F.sim("fagverk", { form: "uten", kraft: 6 }) },
    { t: "På skjermen bygger du med få grep: **ekstruder** (trekk en flate ut til en kropp), **union** (slå sammen) og **differanse** (trekk den ene kroppen fra den andre, så det blir hull). Et **parametrisk** program husker målene. Endrer du tykkelsen ett sted, følger resten med." },
    { t: "Størrelse lurer oss. En modell i 1:10 av samme materiale veier ikke en tidel, men en **tusendel**, for den er ti ganger mindre i tre retninger. Derfor kan en liten modell stå på bein som ville knekt i full størrelse." },
    { t: "**Prøv selv (60 minutter):** Du trenger grå kartong, saks, teip og en lampe. Lag tre volummodeller av samme hytte på en postkortstor tomt, uten vinduer. Bruk ti minutter på hver. Flytt lampen rundt dem.\n\n**Slik vet du at det virker:** Du kan si én ting du oppdaget om lys, le eller utsikt i hver modell, og du har valgt én med en grunn." }
  ],
  X: [[1.5, 2, 5, terreng10], [1, 3, 5, vekt10], [1, 1, 4, ramme10]],
  T: `2 # Tegn utbrettet til en avlang kloss med kvadratiske ender. Ta med limfliker. # To like endeflater er med|Fire like sideflater henger sammen|Flikene sitter slik at hver kant får én # Hver kant skal limes én gang. Da trenger bare den ene av de to flatene som møtes, en flik.
4 # Tegn tre volummodeller av det samme lille huset på en skråning: ett langt, ett høyt og ett delt i to. # Skråningen er den samme i alle tre|Volumene ser omtrent like store ut|En sol viser hvor lyset kommer fra # Når volumet er likt, kan du sammenligne plasseringen og ikke størrelsen. # # liggende`,
  Q: `1 # Hva er en **volummodell**? # enkle klosser som viser størrelse og plassering # en nøyaktig modell med vinduer, møbler og farger|en hul modell som må fylles med sand eller vann|en tegning av et hus i farger # Uten detaljer ser alle på hovedformen. # Hva betyr volum?
1 # Hvilket materiale er lettest å forme **runde** former i? # leire # finér|kartong|bølgepapp # Leire kan trykkes og glattes i alle retninger. Kartong bøyer seg bare én vei om gangen. # Hva kan du trykke med tommelen?
1 # Hva brukes **metalltråd** godt til i en modell? # linjer og skjelett # store, tette vegger|vannflater|tunge grunnmurer # Tråden tegner i luften og holder formen når den er bøyd. # Hva likner en tråd på?
1 # Hvorfor er det lurt å feste delene med **teip** i en arbeidsmodell? # Da kan de flyttes mens dere prøver. # Da blir den vanntett.|Da ser den ferdig ut.|Da veier den mer. # En arbeidsmodell skal endres mange ganger. # Hva gjør du når du ombestemmer deg?
1 # Hva betyr det å **ekstrudere** i et 3D-program? # å trekke en flat form ut til en kropp # å slette alle linjene på en gang|å gjøre modellen klar til å skrives ut på papir|å snu modellen opp ned # En sirkel blir en sylinder, og en firkant blir en boks. # Hva skjer med tannkrem når du klemmer på tuben?
2 # Hvordan lager du et **hull** i en kropp i et 3D-program? # trekker en annen kropp fra den første # maler en svart sirkel midt på flaten|gjør flaten helt gjennomsiktig|flytter kroppen lenger bakover # Grepet heter differanse. En sylinder som trekkes fra, etterlater et rundt hull. # Hva er det motsatte av å legge til?
2 # Du vil prøve seks ulike **høyder** på en vase i 3D-programmet. Hva gjør jobben enklest? # at høyden er en verdi du kan endre # at du tegner seks vaser fra bunnen av|at du zoomer inn og ut|at du bytter farge for hver høyde # Dette kalles parametrisk modellering. Ett tall endres, og resten følger med. # Hva er felles for alle seks?
2 # Hvorfor blir et trekkspillbrettet ark så mye **stivere** enn et flatt? # Papiret får høyde, og må bøyes på høykant. # Papiret blir presset sammen og derfor tykkere.|Luften i brettene holder papiret oppe.|Papiret blir tørrere. # Det samme skjer i bølgepapp og i takplater av metall. # Hvordan bærer en linjal best, flatt eller på høykant?
2 # En yttervegg er **30 cm** tykk. Hvor tykk skal den være i en modell i 1:50? # 6 mm # 3 mm|15 mm|30 mm # 300 mm : 50 = 6 mm. Bruker du 1 mm kartong til veggen, blir rommene for store. # Gjør om til millimeter og del.
2 # Hvorfor lager man ofte flere **små, raske** modeller i stedet for én stor? # Da kan flere ideer sammenlignes før man velger. # Små modeller er alltid mer nøyaktige.|Store modeller kan ikke limes.|Da slipper man å bestemme seg. # Tre enkle forslag ved siden av hverandre viser forskjeller som er vanskelige å se for seg. # Hva kan du gjøre med tre som du ikke kan med én?
3 # Dere har brukt fire timer på en presentasjonsmodell, og nå har dere en **bedre idé**. Hvorfor blir den ofte ikke brukt? # Det føles for dyrt å begynne på nytt når så mye tid er brukt. # Den nye ideen er alltid dårligere.|Limet lar seg ikke fjerne.|Læreren må godkjenne alle ideer to ganger. # Derfor lønner det seg å holde modellene grove så lenge ideene fortsatt endrer seg. # Hva skjer når du har lagt ned mye arbeid i noe?
3 # Du skal bygge en **krum** vegg i kartong. Hva hjelper? # ripe lett med jevn avstand på yttersiden # fukte kartongen til den er helt gjennomvåt og myk|bruke dobbelt så tykk kartong|lime den flat og bøye etterpå # Ripene lar kartongen åpne seg litt på yttersiden. Skjær bare i overflaten, med linjal og på skjærematte. # Hva må strekke seg mest når noe bøyes?
3 # Modellen har **glatte, hvite** flater, men huset skal være av grovt tre. Hva kan bli misforstått? # hvor tungt og mørkt det ferdige huset vil virke # hvor mange rom det er|hvor høyt det er|hvilken vei døra slår # Materialet påvirker inntrykket av størrelse og stemning. Legg ved en materialprøve. # Hva viser ikke hvit kartong?
3 # Et program sier at to kropper bare er **plassert ved siden av hverandre**, ikke slått sammen. Hvorfor er det et problem for 3D-skriveren? # De kan bli skrevet ut som løse deler. # De får automatisk ulik farge.|De blir skrevet ut dobbelt så store.|Skriveren tror at det er en tegnefilm. # Bruk union, og la kroppene overlappe litt. Da blir det én kropp. # Henger de sammen, eller bare nesten?
3 # Hvorfor bør du bygge **omgivelsene** i samme modell som huset? # Da ser du hva som skygger, og hva som er i veien. # Da blir modellen tyngre og står bedre.|Da trenger du ikke lage innsiden.|Da blir målestokken automatisk riktig. # Et hus oppleves alltid sammen med terreng, vei og naboer. # Hva står rundt huset i virkeligheten?
4 # En modell i 1:10 av en benk i samme treslag bærer **20 kg** uten problem. Hva vet dere om den virkelige benken? # lite, for styrke og vekt endrer seg ulikt # at den bærer 200 kg, siden den er ti ganger større|at den bærer 20 kg, siden treslaget er det samme|at den bærer 20 000 kg, siden alt ganges med tusen # Lengdene ganges med 10, flatene med 100 og vekten med 1000. Bæreevnen må prøves på en del i full størrelse. # Vokser flatene like raskt som vekten?
4 # Hvorfor er en digital modell **både** god og farlig når du vurderer størrelse? # Du kan zoome, og da mister du lett følelsen for hvor stort det er. # Skjermen viser alltid alt i 1:1, også hele byer.|Målene i et program er bare gjetninger.|En digital modell kan ikke ha mål. # Sett inn et menneske, og skriv ut en profil i 1:1 på papir før du bestemmer deg. # Hva skjer med størrelsen når du ruller på hjulet?
4 # Gruppa har én modell i papp og én på skjerm, og de er **ikke like** lenger. Hva bør dere gjøre? # bestemme hvilken som gjelder, og rette den andre # vise begge, og la publikum velge den de liker|kaste den som er tyngst|møtes på midten, så begge blir litt feil og like # To sannheter gir feil når noe skal lages. Skriv dato og versjon på dem. # Hvilken skal delene lages etter?
4 # Et tak av kartong siger på midten. Du vil **ikke** bruke mer enn ett ark til. Hva gir mest stivhet? # brette det til en list og lime den på høykant # lime arket flatt oppå det gamle, kant mot kant|klippe arket i små biter og lime dem spredt utover|male taket med tykk farge # Høyden på det som bærer, betyr mye mer enn tykkelsen. # Hvordan er en bjelke plassert?
4 # Hvorfor velger noen arkitekter å la presentasjonsmodellen være **ensfarget**? # Da ser publikum på form og lys, ikke på farger. # Da slipper de å lage vinduer og dører i veggene.|Da blir den mye lettere å frakte til kunden.|Da kan de kalle den en skisse. # Farger setter i gang meninger om farger. Er det plasseringen dere vil snakke om, er én farge et bevisst valg. # Hva kommenterer folk først?
5 # Dere skal vise en ny lekeplass for **barnehagebarn** og få svar fra dem. Hvilken modell er best? # stor, solid og med figurer de kan flytte # tynn og nøyaktig, i en monter av glass|på en skjerm med mange menyer og lag|en plan i 1:500 med symboler # Den som skal svare, må kunne bruke modellen. Målestokk 1:20 gir figurer på omtrent 5 cm. # Hvordan forteller små barn hva de vil?
5 # Du har bygd en hytte i 1:50, og læreren spør hvordan det er å **sitte ved vinduet**. Hva er det beste neste steget? # bygge bare vinduskroken i 1:10, og se inn i den # bygge hele hytta på nytt i 1:100|beskrive det med ordet «koselig»|male veggene i 1:50 grønne # Velg målestokk etter spørsmålet. Ett utsnitt i stor målestokk viser lys, høyde og utsikt. # Må hele hytta være med?
5 # En klasse lager like modeller med laserkutter. En annen klipper for hånd, og alle blir litt ulike. Hvem har **lært mest** om formen? # Det kommer an på hva de prøvde, og hva de endret etterpå. # De med laser, for da blir alle kantene helt rette.|De med saks, for det tok lengst tid.|Ingen, for modeller er bare pynt. # Verktøyet avgjør ikke læringen alene. Det gjør rundene med valg og endringer. # Hva var modellene til for?`,
  P: `1 # En modell kan være enkel og likevel nyttig. # En modell må ha alle detaljer for å være til hjelp.
1 # Leire er godt egnet til runde former. # Kartong kan bøyes like lett i alle retninger på en gang.
2 # Et brettet ark er stivere enn et flatt. # Et ark bærer like mye uansett hvordan det er brettet.
2 # I et 3D-program lages hull ved å trekke fra en form. # Hull lages ved å farge en flate svart.
3 # Veggtykkelsen må også regnes om i målestokken. # Bare lengde og høyde trenger å følge målestokken.
3 # En skråstang gjør en firkantet ramme stiv. # En firkant av pinner er like stiv som en trekant.
4 # Vekten minker mye mer enn lengden når noe skaleres ned. # En modell i 1:10 veier alltid en tidel.
4 # En ensfarget modell kan være et bevisst valg. # En modell uten farger er uferdig.
5 # Du kan bygge bare den delen du lurer på. # Hele huset må alltid være med i samme modell.
5 # Ulike publikum trenger ulike modeller. # Den mest nøyaktige modellen er best for alle.`,
  B: `1 # volummodell # enkle klosser som viser størrelse og plassering
1 # arbeidsmodell # modell som er ment å bli endret
1 # presentasjonsmodell # nøyaktig modell av det ferdige forslaget
2 # ekstrudere # trekke en flat form ut til en kropp
2 # union # slå sammen to kropper til én
2 # differanse # trekke én kropp fra en annen
3 # høydekurve # linje på kartet der alle punkter er like høyt
3 # parametrisk # bygd av mål som kan endres senere
3 # utbrett # flat form som kan brettes til en kropp
4 # materialprøve # et lite stykke av det virkelige materialet
4 # skalering # å gjøre alle mål større eller mindre med samme tall
5 # utsnittsmodell # modell av bare én del, i stor målestokk
5 # stivhet # evnen til å holde formen når noe trykker på`,
  K: `1 # Fra grov til nøyaktig modell: # klosser av isopor eller papp|vegger av kartong og teip|limt modell med vinduer|ren modell med terreng og folk # # Hvilken er raskest å lage?
2 # Du bygger terreng av kartong. Sett arbeidet i rekkefølge. # finn høydekurvene på kartet|regn ut antall lag|klipp ut ett ark per kurve|lim lagene fra lavest til høyest|plasser huset # # Hva må du vite før du klipper?
3 # Du lager en kopp i et 3D-program. Sett grepene i rekkefølge. # tegn en sirkel|ekstruder den til en sylinder|trekk fra en smalere og kortere sylinder|sett på en hank|slå hank og kopp sammen # Differansen lager hulrommet, og unionen gjør at hanken sitter fast. # Hva må finnes før du kan trekke fra?
5 # Du skal få til en god diskusjon med en modell. Sett møtet i rekkefølge. # si hva modellen viser, og hva den ikke viser|la alle se den fra sin side|be om forslag|flytt på delene mens dere snakker|ta bilde av det dere ble enige om # # Hva bør folk vite før de begynner å mene noe?`,
  Y: `1 # Til runde former passer [leire|glassplater]. Til rette vegger passer [kartong|ullgarn]. #
2 # Å trekke en flate ut heter å [ekstrudere|skalere]. Å lage hull ved å trekke fra heter [differanse|union]. #
3 # 2 m høyde i 1:100 blir [20 mm|200 mm]. Med 2 mm kartong trenger du [10|100] lag. #
4 # En modell i 1:2 er halvparten så lang, men veier [en åttedel|halvparten], fordi den er mindre i [tre|to] retninger. #
5 # Vil du vite hvordan lyset faller i en krok, bygger du [et utsnitt|hele byen] i [stor|liten] målestokk. #`,
  S: [{ n: [1, 4], sp: "Hvilken modell passer til spørsmålet?", k: ["Volummodell", "Arbeidsmodell", "Presentasjonsmodell"], hint: "Handler det om plassering, om å prøve ut, eller om å vise det ferdige?", t: `0 # Skygger bygget for naboen?
0 # Er det for høyt for gata?
0 # Skal huset ligge på langs eller på tvers av bakken?
1 # Hva skjer om vi flytter trappa?
1 # Kan to rom slås sammen?
1 # Bør veggen gå helt opp til taket?
2 # Hvordan skal forslaget vises for hele bygda?
2 # Hvordan ser det ferdige bygget ut på utstillingen?` }, { n: [2, 5], sp: "Gjør du dette best i papp eller på skjerm?", k: ["Papp", "Skjerm"], hint: "Er det hendene eller nøyaktigheten som trengs mest?", t: `0 # prøve om en boks ligger godt i hånda
0 # la seks personer se på samtidig rundt et bord
0 # finne en form ved å klippe og flytte
0 # se hvordan dagslyset i rommet treffer flatene
1 # endre tykkelsen på tjue like deler
1 # lage fil til en laserkutter
1 # speile en del nøyaktig
1 # sende forslaget til noen i en annen by` }],
  rask: `Trekke en flate ut # ekstrudere # skalere|speile|dreie
Slå sammen to kropper # union # differanse|snitt|kopi
Lage hull ved å trekke fra # differanse # union|ekstrudering|skala
Enkle klosser # volummodell # kart|snittmodell|skjelett
5 m i 1:100 # 50 mm # 5 mm|500 mm|20 mm
3 m i 1:50 # 60 mm # 15 mm|30 mm|150 mm
40 mm av 2 mm kartong # 20 lag # 80 lag|38 lag|42 lag
Bygd av mål som kan endres # parametrisk # perspektivisk|statisk|skissert
God til runde former # leire # finér|kartong|glass
God til linjer i luften # metalltråd # leire|papp|gips
Vekt i 1:10, samme stoff # en tusendel # en tidel|en hundredel|halvparten
Gjør en ramme stiv # skråstang # maling|teip på midten|lengre pinner`
});

/* ============================== 5. MATERIALVALG ============================== */
const kapp10 = (r, n) => {
  const L = r.av([1200, 1800, 2400, 3000]), d = r.av([145, 180, 215, 240, 285, 310, 355, 390, 420]), k = 3, m = Math.floor((L + k) / (d + k)), rest = L - m * d - m * k;
  if (rest <= 0) return kapp10(r, n);
  if (n < 5) return { type: "tall", sp: `Planken er **${tall(L)} mm** lang. Du skal ha deler på **${d} mm**, og hvert sagkutt tar **${k} mm**. Hvor mange hele deler får du?`, svar: m, enhet: "deler", losning: `Hver del trenger ${d} + ${k} = ${d + k} mm. ${tall(L)} : ${d + k} ≈ ${tall(runde(L / (d + k), 2))}, altså **${m} deler**. Det blir ${rest} mm igjen.`, hint: "Regn med at hver del også bruker opp ett sagkutt." };
  return { type: "tall", sp: `Planken er **${tall(L)} mm** lang. Du sager ut **${m} deler** på **${d} mm**, og hvert av de ${m} kuttene tar **${k} mm**. Hvor mange millimeter er restbiten?`, svar: rest, enhet: "mm", losning: `Delene bruker ${m} · ${d} = ${tall(m * d)} mm, og kuttene ${m} · ${k} = ${m * k} mm. ${tall(L)} − ${tall(m * d)} − ${m * k} = **${rest} mm**.`, hint: "Trekk fra både delene og sagkuttene." };
};
const aar10 = (r, n) => {
  const [ting, l] = r.av([["en hagebenk", [["ubehandlet gran", 600, 6], ["furu som oljes hvert år", 900, 15], ["eik", 1800, 30], ["plast", 400, 5]]], ["en skjærefjøl", [["tynn plast", 100, 2], ["bjørk", 240, 12], ["eik", 360, 20], ["bambus", 200, 8]]], ["en ryggsekk", [["tynn polyester", 300, 2], ["tykk polyester", 700, 7], ["vokset bomull", 1200, 15], ["kraftig nylon", 900, 10]]], ["en skohylle", [["sponplate", 250, 5], ["furu", 450, 15], ["stål", 800, 25], ["kryssfiner", 480, 16]]]]), [a, b] = r.trekk(l, 2), pa = a[1] / a[2], pb = b[1] / b[2];
  if (Math.abs(pa - pb) < 1) return aar10(r, n);
  if (n < 4) return { type: "tall", sp: `En klasse regner med at ${ting} av **${a[0]}** koster **${tall(a[1])} kr** og varer i **${a[2]} år**. Hvor mye koster den per år? Rund av til hele kroner.`, svar: Math.round(pa), enhet: "kr", losning: `${tall(a[1])} : ${a[2]} ${Number.isInteger(pa) ? "=" : "≈"} **${Math.round(pa)} kr** per år. Levetiden er et anslag, og godt stell gjør tallet lavere.`, hint: "Del prisen på antall år." };
  return { type: "valg", sp: `En klasse anslår pris og levetid for ${ting}. Hvilket utsagn stemmer med tallene?`, fig: F.tabell([["", "Pris", "Varer"], [stor1(a[0]), tall(a[1]) + " kr", a[2] + " år"], [stor1(b[0]), tall(b[1]) + " kr", b[2] + " år"]]), svar: `${stor1(pa < pb ? a[0] : b[0])} er billigst per år.`, feil: [`${stor1(pa < pb ? b[0] : a[0])} er billigst per år.`, "De koster like mye per år.", "Det kan ikke regnes ut fra pris og levetid."], losning: `${stor1(a[0])}: ${tall(a[1])} : ${a[2]} ≈ ${Math.round(pa)} kr per år. ${stor1(b[0])}: ${tall(b[1])} : ${b[2]} ≈ ${Math.round(pb)} kr per år. Husk at levetiden er et anslag.`, hint: "Regn ut kroner per år for begge." };
};
const svinn10 = (r, n) => { const B = r.av([60, 80, 100, 120]), H = r.av([40, 50, 60]), p = r.av([15, 20, 25, 30, 35]), tot = B * H, brukt = tot * (100 - p) / 100; return { type: "tall", sp: `En plate er **${B} · ${H} cm**. Delene du skal ha, dekker til sammen **${tall(brukt)} cm²**. Hvor mange prosent av plata blir **svinn**?`, svar: p, enhet: "%", losning: `Plata er ${B} · ${H} = ${tall(tot)} cm². Svinnet er ${tall(tot)} − ${tall(brukt)} = ${tall(tot - brukt)} cm². ${tall(tot - brukt)} : ${tall(tot)} · 100 = **${p} %**. Snu og flytt på delene før du sager, så blir tallet mindre.`, hint: "Regn ut hele plata først, og finn det som blir til overs." }; };
lag({
  id: "kh10-materialvalg", kap: "Materialer og verksted", navn: "Velg materiale med grunner", ikon: "kg/år", om: "Gå fra krav til materiale, prøv før du bestemmer deg, og regn med svinn, pris og levetid.",
  forklar: () => [
    { t: "Materialvalg begynner med **kravene**, ikke med det du liker. Skal det bære, bøyes, vaskes, stå ute, ligge mot huden eller tåle varme? Skriv de tre viktigste. Da faller de fleste materialene bort av seg selv." },
    { t: "Et materiale har flere egenskaper samtidig, og de henger ikke alltid sammen:\n- **Styrke:** hvor mye det tåler før det ryker.\n- **Stivhet:** hvor lite det bøyer seg.\n- **Hardhet:** hvor vanskelig det er å lage merker i det.\n- **Seighet:** om det gir etter eller sprekker brått.\n\nGlass er hardt og stivt, men ikke seigt. Lær er seigt, men ikke stivt.", f: rad([[F.stoffprove("glass", { b: 110 }), "hardt, sprøtt"], [F.stoffprove("skinn", { b: 110 }), "mykt, seigt"], [F.stoffprove("furu", { b: 110 }), "lett og stivt"]], 120) },
    { t: "Tre som skal stå ute, må få **tørke**. Vann som blir stående, gir råte. Utform tingen slik at vannet renner av, endeveden er beskyttet, og ingenting ligger rett på bakken. Formen betyr ofte mer enn hvilken olje du velger.", f: rad([[F.stoffprove("einer", { b: 110 }), "einer: varer lenge ute"], [F.stoffprove("bjork", { b: 110 }), "bjørk: råtner fort ute"]], 130) },
    { t: "**Prøv før du velger.** Skjær fem like store prøver og gi dem samme behandling:\n- skrap med en spiker\n- legg en dråpe vann på i ti minutter\n- bøy over en kant\n- gni 50 ganger med en klut\n\nSkriv opp, og bruk like prøver. En tykk og en tynn bit kan ikke sammenlignes." },
    { t: "**Svinn** er materiale du betaler for, men ikke får brukt. Hvert sagkutt tar omtrent 3 mm. Av en planke på 2400 mm får du derfor ikke åtte deler på 300 mm, men sju. Tegn opp delene før du kjøper.", f: F.kuttliste("kasse") },
    { t: "Regn på **kostnad per år**. En benk til 600 kr som varer i 6 år, koster 100 kr per år. En til 1800 kr som varer i 30 år, koster 60 kr. Regnestykket er bare så godt som anslaget på levetiden, så skriv hva du bygger det på." },
    { t: "Miljøbevisst valg handler om flere spørsmål samtidig: Har vi noe fra før? Kan det repareres? Kan delene skilles? Hvor langt har det reist? Hva blir igjen? Et «naturlig» materiale er ikke automatisk best, og et kunststoff kan være riktig når det brukes i mange år." },
    { t: "**Prøv selv (45 minutter):** Samle fire rester: gran, kryssfiner, papp og et stykke stoff. Gjør vannprøven og ripeprøven. Lag ett materialkort for hver med navn, to egenskaper, en god bruk og en dårlig bruk.\n\n**Slik vet du at det virker:** En annen kan velge riktig rest til en fuglekasse bare ved å lese kortene dine." }
  ],
  N: [{ n: [1, 4], f: (id, b) => F.stoffprove(id, { b: b || 160, blad: false, alt: "En materialprøve" }), navn: "Hvilket materiale er dette?", vis: x => `Hvilken prøve er **${x}**?`, hva: "Hvilket materiale passer beskrivelsen til?", l: `1 # finer # kryssfiner # tynne lag tre limt på kryss, sterk begge veier # mdf spon
1 # spon # sponplate # trespon presset sammen med lim, tåler dårlig vann # finer mdf
1 # bolgepapp # bølgepapp # lett og stiv langs bølgene, men svak når den blir våt
2 # mdf # trefiberplate # helt jevn plate av pressede fibrer, uten synlige årer # spon finer
2 # denim # denim # tettvevd bomull som tåler slitasje
2 # filt # filt # fibrer presset sammen, kan klippes uten at kanten rakner
3 # aluminium # aluminium # lett metall som ikke ruster rødt, og som er mykt å sage # staal
3 # staal # stål # sterkt og tungt metall som ruster hvis det ikke er behandlet # aluminium
3 # kobber # kobber # rødbrunt, mykt metall som blir grønt ute med tiden` }],
  X: [[1.4, 2, 5, kapp10], [1.2, 2, 5, aar10], [.8, 3, 5, svinn10]],
  T: `3 # Tegn en benk som står ute, og merk tre steder der vannet må ledes bort. # Setet eller plankene har en helning eller spalter|Beina står ikke rett på jorda|Tre steder er merket med pil # Vann skal renne av, ikke bli liggende. Endeveden suger mest og bør dekkes eller skrås. # # liggende`,
  Q: `1 # Hva bør du skrive ned **før** du velger materiale? # hva tingen må tåle, og hvor den skal stå # hva materialet heter på engelsk|hvilken farge du liker best|hvor mye lim du har igjen # Kravene styrer valget. Resten kan ofte løses etterpå. # Hva skal tingen brukes til?
1 # Hvilket materiale er **dårligst** til en hylle på et vaskerom? # sponplate uten overflate, med åpne kanter # furu som er malt på alle sider|stål med to strøk lakk|hard plast # Sponplate sveller når den blir våt, og blir ikke hel igjen. # Hvilket av dem trekker til seg vann?
1 # Hva er **svinn**? # materiale som blir til overs og ikke brukes # tid som går bort til rydding|det at treet krymper når det tørker|feilen mellom to mål # Du har betalt for det, og det må tas vare på eller kastes. # Hva ligger igjen på gulvet?
1 # Hvorfor prøver du oljen på en **restbit** først? # for å se hvordan den blir # for å bruke opp oljen raskere|for å gjøre restbiten vanntett|for å slippe å pusse tingen # Samme olje blir ulik på furu, eik og bjørk. # Hva kan du ikke gjøre om?
1 # Hvilket av disse stoffene tåler mest slitasje? # denim # silke|tynt lerret|gasbind # Denim er tettvevd med kraftig tråd og brukes i arbeidsklær. # Hvilket av dem lages det arbeidsbukser av?
2 # Hva er forskjellen på **hardt** og **seigt**? # Hardt får få riper, seigt gir etter uten å sprekke. # Hardt betyr at det er tungt, og seigt betyr at det er lett å løfte.|Hardt er for metall, og seigt er for tre.|Det er to ord for det samme. # Glass er hardt, men ikke seigt. Lær er seigt, men ikke hardt. # Hva skjer når du slår på glass, og når du slår på lær?
2 # Du skal lage en **bøyd** kurv. Hva passer? # vidjer som er bløtlagt # tørre fliser av eik|sponplate i strimler|glass # Friske eller bløtlagte vidjer kan bøyes uten å sprekke. Når de tørker, holder de formen. # Hva gir etter når det er fuktig? # s:vier
2 # En fjøl skal brukes til **mat**. Hvilken overflate er tryggest? # olje som er laget for mat # vanlig hobbylakk, så lenge den får tørke helt|den beisen som gir penest farge|spraymaling i to tynne lag # Bare midler som er merket for mat, skal brukes der maten ligger. # Hva kan komme over i maten?
2 # Hvorfor deler man en **kryssfinerplate** på en annen måte enn en planke? # Plata er like sterk begge veier. # Plata har ingen farge på baksiden.|Plata kan bare sages med laser.|Plata må alltid deles på skrå. # Lagene ligger på kryss. I en planke må delene ligge langs fibrene for å bli sterke. # Hvordan ligger lagene i plata?
2 # Hvilken opplysning mangler hvis noen sier: «Eik er best»? # best til hva # hvor eika vokste|hvem som sagde den|hvilken farge den har # Ingen materialer er best til alt. Eik er tung, dyr og hard å bearbeide, men tåler mye. # Hvilket krav er det snakk om?
3 # En utstillingskasse skal **bæres opp tre trapper** hver uke. Hvilken egenskap teller mest etter styrke? # lav vekt # høy glans|mørk farge|god lukt # Er den for tung, blir den stående. Gran, osp og tynn kryssfiner er lette. # Hvem skal bruke den, og hva gjør de?
3 # To plater har samme mål. Den ene er bøyd i en vinkel. Hvorfor tåler den mer? # Formen gjør den stivere. # Vinkelen gjør den tyngre.|Bøyingen gjør metallet dobbelt så tykt.|Bøyde plater ruster aldri. # Du kan spare materiale ved å endre formen i stedet for å velge tykkere plate. # Hva skjer med et ark når du bretter det?
3 # Hvorfor er **endeveden** på en planke mest utsatt ute? # Fibrene er kuttet av der og suger opp vann som sugerør. # Den er alltid av et annet treslag.|Sola skinner bare på endene.|Endene er hardere enn resten. # Skrå den, dekk den eller forsegl den. # Hvilken vei går fibrene?
3 # Du skal kle innsiden av et skrin som skal ligge mot **sølv**. Hva bør du prøve først? # om stoffet farger av # om stoffet er dyrere enn det som skal ligge der|om stoffet kan brettes i åtte|om stoffet er vevd i Norge # Løs farge setter merker. Gni med en fuktig, hvit klut. # Hva kan stoffet gjøre med det som ligger inni?
3 # Klassen vil ha **like** materialprøver til en slitasjetest. Hva må være likt? # størrelsen, trykket og hvor mange ganger dere gnir # fargen på prøvene|navnet på dem som tester|hvor lang tid hver elev bruker # Bare materialet skal være forskjellig. Ellers vet dere ikke hva resultatet skyldes. # Hva kan ellers forklare forskjellen?
4 # En leverandør sier at en plate er «100 % miljøvennlig». Hva er det **beste** oppfølgingsspørsmålet? # Hva er den laget av, og kan det vises? # Finnes den også i en litt lysere farge?|Hvor mange plater har dere solgt i år?|Er det mange som er fornøyd med den? # Et stort ord uten innhold kan ikke kontrolleres. Spør etter opplysninger som kan sjekkes. # Hva kan etterprøves?
4 # Du kan velge mellom **ny eik** og et **gammelt bord av furu** til en hylle inne. Hva taler for furua? # Den er alt laget, sterk nok og trenger ikke nytt tømmer. # Gammel furu er alltid hardere enn ny eik.|Furu blir aldri skjev.|Gammelt tre trenger ikke å måles. # Sterk nok er godt nok. Sjekk at den er uten spiker og ikke er behandlet med noe skadelig. # Må den være sterkere enn kravet?
4 # Hvorfor er **limte lag av ulike materialer** et problem når tingen er utslitt? # Lagene er vanskelige å skille, så delene kan ikke sorteres. # Lagene blir for lette til å gjenvinnes.|Lim gjør alle materialer giftige.|Ulike materialer kan aldri limes. # Bruk skruer, sting eller kiler hvis delene skal kunne skilles. # Hva må skje før de kan brukes om igjen?
4 # Regnestykket sier at benk A er billigst per år. Hvilken opplysning bør du **kontrollere** først? # hvor tallet for levetiden er hentet fra # hvor mange desimaler svaret har|hvilken farge benken har|om prisen er skrevet med kroner # Levetiden er ofte et anslag fra selgeren. Er den feil, blir hele svaret feil. # Hvilket tall er mest usikkert?
4 # Verkstedet har gran, osp og bjørk. Du skal lage **sitteflaten** i en badstue. Hva velger du, og hvorfor? # osp, for den er lett og fliser seg ikke # bjørk, for den er tyngst og blir varmest|gran, for kvaen gjør den myk å sitte på|bjørk, for den råtner aldri # Osp er lett, leder varmen dårlig og danner ikke fliser. Gran kan ha kvae som blir varm og klissete. # Hva vil du sitte på med bare lår?
5 # En gruppe velger materiale etter en **video** der noen hopper på en plate. Hva er den største svakheten ved den testen? # Dere vet verken tykkelse, spenn eller vekten på den som hopper. # Videoen er for kort til å være sann.|Plata er filmet i farger.|Den som hopper, smiler. # Uten målene kan testen ikke sammenlignes med deres hylle. Gjør en egen prøve i samme tykkelse og lengde. # Hva må være likt for at testen skal gjelde dere?
5 # Dere skal velge mellom et **sterkt materiale som ikke kan repareres** og et **svakere som er lett å lappe**. Produktet er en skolesekk. Hva er det beste argumentet for det siste? # Den slites på de samme stedene hver gang. # Svake materialer er alltid billigst å kjøpe inn.|Sterke materialer er tunge å se på.|Elever liker å sy. # Bunnen og stroppene slites mest. Kan de byttes, varer resten av sekken lenger. # Hvor ryker en sekk?
5 # Klassen har råd til **enten** god kryssfiner til alle eller massiv eik til halvparten. Målet er at alle skal lære å lage en presis skjøt. Hva er best? # finér, så alle får øvd # eik, for dyre materialer gir bedre skjøter|eik, og la halvparten se på|ingen av delene, for man lærer mest av å lese # Materialvalget skal tjene målet. Her er målet læring for alle. # Hva er kravet dere har satt?
5 # «Vi bruker bare **kortreist** tre», skriver en møbelprodusent. Hva kan likevel gjøre møbelet til et dårlig miljøvalg? # at det går i stykker etter to år # at treet har synlige årer|at det er laget i en liten bygd|at prisen er oppgitt i euro # Avstanden er én del av livsløpet. Kort levetid kan bety mer. # Hva skjer etter at det er kjøpt?`,
  P: `1 # Kravene bør være klare før materialet velges. # Det dyreste materialet er alltid det beste.
1 # Samme olje ser ulik ut på ulike treslag. # Fargen på boksen viser nøyaktig hvordan resultatet blir.
2 # Et hardt materiale kan være sprøtt. # Det som er hardt, tåler alltid slag best.
2 # Sagbladet bruker opp litt av planken for hvert kutt. # Åtte deler på 30 cm får alltid plass på 240 cm.
3 # Formen kan gjøre et tynt materiale stivt. # Vil du ha det stivere, må det alltid bli tykkere.
3 # Tre ute varer lenger når vannet renner av. # Olje gjør at tre kan stå rett på jorda.
4 # Levetid i et regnestykke er som regel et anslag. # Kroner per år er et sikkert tall.
4 # Sterk nok er godt nok. # Velg alltid det sterkeste materialet som finnes.
5 # Et naturmateriale kan være et dårlig valg. # Alt som er naturlig, er bedre for miljøet enn plast.
5 # Kan slitedeler byttes, varer resten lenger. # En ting som kan repareres, er dårligere laget.`,
  B: `1 # svinn # materiale som blir til overs
1 # krav # det tingen må klare eller tåle
1 # restbit # liten del du kan prøve på
2 # hardhet # hvor vanskelig det er å lage merker i overflaten
2 # seighet # evnen til å gi etter uten å sprekke
2 # stivhet # hvor lite noe bøyer seg
3 # endeved # enden av en planke, der fibrene er kuttet av
3 # sagkutt # stripen av materiale bladet gjør til støv
3 # materialprøve # like stort stykke som testes på samme måte som andre
4 # levetid # hvor lenge noe er i bruk før det må byttes
4 # slitedel # del som slites raskere enn resten og bør kunne byttes
5 # anslag # et tall man har grunner for, men ikke har målt
5 # overdimensjonert # laget mye sterkere eller tykkere enn det trengs`,
  K: `1 # Sett arbeidet i en god rekkefølge. # skriv kravene|finn materialer som kan passe|prøv dem på restbiter|velg|regn ut hvor mye du trenger # # Hva må være kjent før du kjøper?
2 # Sett treslagene etter vekt, fra lettest til tyngst (tørt tre). # gran|furu|bjørk|eik # Omtrent 0,47, 0,52, 0,63 og 0,69 gram per kubikkcentimeter. # Bartrærne her er lettere enn løvtrærne.
3 # Du skal teste hvor godt fire stoffer tåler vann. Sett arbeidet i rekkefølge. # klipp fire like store biter|legg én dråpe på hver|start klokka|noter når dråpen er borte|sammenlign og skriv en grunn # # Hva må være likt fra starten av?
4 # Hvilket valg bruker minst nytt materiale? Sett det som bruker minst, først. # bruke det dere har|kjøpe brukt|kjøpe nytt som kan repareres|kjøpe nytt som må kastes når én del ryker # # Hva er alt laget?`,
  Y: `1 # Materiale som blir til overs, heter [svinn|slipp]. Prøv olje på en [restbit|ferdig ting] først. #
2 # Glass er [hardt|seigt], men ikke [seigt|hardt]. #
3 # Ute er det [vannet|lyset] som ødelegger mest for treet. Endeveden suger [mest|minst]. #
4 # Kroner per år er prisen [delt på|ganget med] antall år. Tallet blir lavere når tingen varer [lenger|kortere]. #
5 # Blir en ting mye sterkere enn nødvendig, er den [overdimensjonert|standardisert]. Da brukes det [for mye|for lite] materiale. #`,
  S: [{ n: [1, 4], sp: "Tåler materialet å stå ute i regnet uten behandling?", k: ["Klarer seg godt", "Blir fort ødelagt"], hint: "Suger det vann, råtner det, eller ruster det?", t: `0 # aluminium
0 # skifer
0 # brent, tett steingods
0 # glass
0 # einer
1 # sponplate
1 # bølgepapp
1 # bjørk
1 # gips
1 # ubrent leire` }, { n: [2, 5], sp: "Hvilken egenskap er viktigst her?", k: ["Lav vekt", "Seighet", "Tåler vann"], hint: "Hva ville gått galt først med feil materiale?", t: `0 # en utstillingsvegg som flyttes hver uke
0 # et stativ man bærer på ryggen
0 # vinger til et modellfly
1 # et økseskaft
1 # remmen på en sekk
1 # en bue som skal bøyes
2 # et brett under en potteplante
2 # skilt på en brygge
2 # en matte foran dusjen` }],
  rask: `Materiale til overs # svinn # margin|slam|toleranse
Vanskelig å ripe # hardt # seigt|mykt|lett
Gir etter uten å sprekke # seigt # sprøtt|hardt|tørt
Lettest av disse # gran # eik|ask|bjørk
Sveller av vann # sponplate # glass|skifer|aluminium
900 kr i 15 år # 60 kr per år # 90 kr per år|15 kr per år|135 kr per år
2400 mm i deler på 300 mm # 7 deler # 8 deler|9 deler|6 deler
Tynne lag på kryss # kryssfiner # sponplate|limtre|kartong
Suger mest vann # endeved # overflate|kant|kvist
Tall du ikke har målt # anslag # fasit|sum|krav
Ruster rødt # stål # kobber|aluminium|messing
Rødbrunt metall # kobber # tinn|stål|aluminium`
});

/* ============================== 6. KVALITET ============================== */
const diag10 = (r, n) => {
  const [a, b, c] = r.av([[300, 400, 500], [600, 800, 1000], [450, 600, 750], [360, 480, 600], [250, 600, 650], [500, 1200, 1300], [240, 320, 400]]);
  if (n < 4) { const lik = r.sjanse(.35), av = r.av([4, 6, 8, 10]); return { type: "valg", sp: `Du limer en ramme på ${a} · ${b} mm og måler begge diagonalene: **${c + (lik ? 0 : av / 2)} mm** og **${c - (lik ? 0 : av / 2)} mm**. Hva betyr det?`, svar: lik ? "Rammen er i vinkel." : "Rammen er skjev.", feil: [lik ? "Rammen er skjev." : "Rammen er i vinkel.", "Rammen er vridd og må kastes.", "Diagonalene sier ingenting om vinklene."], losning: lik ? "Når motstående sider er like lange og diagonalene er like, er hjørnene 90°." : `Diagonalene er ${av} mm ulike. Press forsiktig sammen over den lengste diagonalen til de er like, mens limet fortsatt er vått.`, hint: "I et rektangel er de to diagonalene like lange." }; }
  return { type: "tall", sp: `En ramme skal bli **${a} · ${b} mm**. Hvor lange skal diagonalene være når hjørnene er nøyaktig 90°?`, svar: c, enhet: "mm", losning: `Bruk Pytagoras: ${a}² + ${b}² = ${tall(a * a + b * b)}, og kvadratroten er **${tall(c)} mm**. Mål begge diagonalene. Er de like, er rammen i vinkel.`, hint: "Diagonalen er den lengste siden i en rettvinklet trekant." };
};
const tol10 = (r, n) => {
  const maal = r.av([24, 48, 60, 90, 120, 145]), t = r.av([.2, .5, 1]), ok = r.av([-1, 1, 0]) * t * r.av([.5, 1]), f = [t * 2, -t * 2, t * 3, -t * 3, t * 1.5].map(x => runde(maal + x, 2));
  if (n < 5) return { type: "valg", sp: `Målet på tegningen er **${maal} ± ${tall(t)} mm**. Hvilken del kan godkjennes?`, svar: `${tall(runde(maal + ok, 2))} mm`, feil: r.trekk([...new Set(f)], 3).map(x => `${tall(x)} mm`), losning: `Alt fra ${tall(runde(maal - t, 2))} til ${tall(runde(maal + t, 2))} mm er innenfor **toleransen**.`, hint: "Finn det minste og det største målet som er lov." };
  const k = r.av([5, 6, 8, 10, 12]); return { type: "tall", sp: `Du setter **${k} like deler** på rekke. Hver av dem kan være inntil **${tall(t)} mm** for lang. Hvor mange millimeter for lang kan hele rekka bli?`, svar: runde(k * t, 1), enhet: "mm", losning: `${k} · ${tall(t)} = **${tall(runde(k * t, 1))} mm**. Små feil legger seg sammen. Mål derfor fra samme startpunkt hver gang, ikke fra forrige del.`, hint: "Hva skjer når alle feilene går samme vei?" };
};
lag({
  id: "kh10-kvalitet", kap: "Materialer og verksted", navn: "Godt håndverk", ikon: "±0,5", om: "Se forskjell på raskt og skikkelig, sett krav til nøyaktighet, og kontroller underveis.",
  forklar: () => [
    { t: "Kvalitet er ikke at alt er blankt og rett. Det er at tingen **gjør jobben sin lenge**, og at arbeidet er utført slik du hadde bestemt. En grov benk kan være godt håndverk. En fin eske med løs bunn er det ikke." },
    { t: "Se på fire steder når du vurderer et arbeid:\n- **Skjøtene:** tette, uten sprekker fylt med lim.\n- **Kantene:** brutte, så de verken stikker eller fliser seg.\n- **Overflaten:** jevn, uten riper på tvers av fibrene.\n- **Det du ikke ser:** baksiden, innsiden og bunnen.\n\nDet siste avslører mest.", f: rad([[F.treskjot("finger", { b: 170 }), "fingerskjøt"], [F.treskjot("butt", { b: 170 }), "butt i butt"]], 180) },
    { t: "**Toleranse** er hvor stort avvik du godtar. Skriver du 60 ± 0,5 mm, er alt fra 59,5 til 60,5 mm godt nok. Et bildestativ tåler 2 mm feil. En skuff gjør det ikke. Sett toleransen der den trengs, ellers bruker du tiden feil." },
    { t: "Kontroller vinkelen på en ramme med **diagonalene**. Er de like lange, og sidene er parvis like, er alle hjørnene 90°. Er de ulike, presser du lett over den lengste mens limet er vått. Etterpå er det for sent." },
    { t: "Små feil **legger seg sammen**. Er ti deler 0,5 mm for lange, blir rekka 5 mm for lang. Mål derfor alle merkene fra samme startpunkt, og bruk en **stoppkloss** når flere deler skal bli like." },
    { t: "I søm gjelder det samme:\n- Press hver søm før du syr over den.\n- Fest trådene i begge ender.\n- La begge delene ligge flatt før du syr, så ingen av dem dras.\n- Klipp ned sømrommet i hjørner før du vender.\n\nFem minutter med strykejernet gjør ofte mer enn en time med ny søm.", f: F.teknikk("symaskin_sy", 1, { b: 300 }) },
    { t: "Lag en **kontrolliste** for hvert trinn i stedet for å vente til slutt. Når oljen er på, er det for sent å pusse bort limet. Spør deg etter hvert trinn: Kan jeg gå videre uten å måtte tilbake?" },
    { t: "**Prøv selv (45 minutter):** Du trenger to like listebiter, sag, vinkel, lim og tvinge. Lag en skjøt i hjørnet, og mål den. Vurder den etter fire punkter: tett, i vinkel, ren for lim og med brutte kanter. Lag den én gang til.\n\n**Slik vet du at det virker:** Den andre skjøten er bedre på minst to av punktene, og lyset slipper ikke gjennom når du holder den mot vinduet." }
  ],
  X: [[1.3, 2, 5, diag10], [1.3, 2, 5, tol10]],
  T: `2 # Tegn hjørnet av et skrin på to måter: én der arbeidet er slurvete, og én der det er nøyaktig. Merk tre forskjeller. # Skjøten er tegnet stor nok til å se detaljene|Tre forskjeller er merket med ord|Begge har samme vinkel og størrelse # Vis for eksempel åpen skjøt, lim som har rent ut, og kant som ikke er brutt. # # liggende`,
  Q: `1 # Hva betyr det å **bryte en kant**? # å pusse lett bort det skarpe # å knekke av en bit av treet med hendene|å dekke den med en list som limes på|å male den i en annen farge # Kanten blir behagelig å ta på, og den fliser seg ikke. # Hvordan kjennes en kant rett fra saga?
1 # Når er det lettest å fjerne lim som tyter ut av en skjøt? # mens det er vått # når det er helt hardt|etter at tingen er oljet|dagen etter # Tørk med en fuktig klut. Herdet lim gir lyse flekker under olje og beis. # Når sitter det løsest?
1 # Hvorfor skal du pusse **langs** fibrene til slutt? # Riper på tvers synes når treet oljes. # Papiret varer mye lenger når du pusser på tvers.|Treet blir vått av å pusses på tvers.|Det går raskere, og det er grunn nok. # Olje og beis samler seg i ripene. # Hva skjer med ripene når fargen legges på?
1 # Hva bør du gjøre med en søm **før** du syr over den? # presse den flat med et varmt strykejern # klippe den bort|farge den|strekke den så langt du kan # En flat søm gir en jevn kryssing og riktige mål. # Hvilket varmt verktøy hjelper?
1 # Hvor ser du ofte best om noe er skikkelig laget? # på baksiden, på innsiden og rundt hjørnene # på prislappen|på forsiden fra fem meters avstand|på fargen # Der blir snarveiene liggende. # Hva har noen regnet med at du ikke ser?
2 # Hva betyr **60 ± 1 mm**? # Alt fra 59 til 61 mm er godtatt. # Delen skal være 61 mm.|Du skal måle 60 ganger.|Delen skal være 60 eller 1 mm. # Det heter toleranse. # Regn 1 mm begge veier.
2 # Du skal sage **ti like** pinner. Hva gir jevnest resultat? # en stoppkloss på saga # å måle hver pinne for seg med øyet|å sage alle i høyt tempo|å bruke den forrige som mål hver gang # Med stoppkloss får alle samme lengde. Bruker du den forrige som mal, vokser feilen. # Hva står stille mellom hvert kutt?
2 # Hvorfor prøver man å sette sammen delene **uten lim** først? # for å finne feil mens de kan rettes # for at limet skal tørke raskere|for å gjøre skjøten løsere|for å spare på tvingene # Det kalles tørrmontering. Når limet er på, har du bare noen minutter. # Hvor lang tid har du når limet er på?
2 # Sømmen på en pose **rynker seg**. Hva er en vanlig årsak? # Trådspenningen er for stram til dette stoffet. # Stoffet er for mørkt til tråden.|Posen er for liten.|Tråden er for ny. # Prøv på en restbit av samme stoff, og juster litt om gangen. # Hva drar i stoffet?
2 # Hva er lurt når to **stofflag** forskyver seg mens du syr? # feste dem med nåler på tvers # dra hardt i det bakerste laget mens du syr|sy fortere|bytte til en annen farge på tråden # Drar du selv, blir stingene ulike, og nåla kan bøyes. Ta ut nålene før foten kommer til dem. # Hvem skal flytte stoffet?
3 # Hvilken del av et skrin trenger **strengest** toleranse? # lokket som skal gli i et spor # bunnen som limes under|lengden på filtlappen inni|høyden over bordet # En glidende del må ha litt klaring, men ikke for mye. De andre tåler større avvik. # Hvilken del skal bevege seg?
3 # Ti merker skal stå med 40 mm mellomrom. Hvorfor måler du alle fra **samme ende**? # Da legger ikke små målefeil seg sammen bortover. # Da blir mellomrommene større mot slutten.|Da trenger du ikke blyant.|Da kan du bruke en kortere linjal. # Måler du fra forrige merke, følger hver liten feil med videre. # Hva skjer med en feil på merke nummer to?
3 # Diagonalene i en ramme er 498 og 504 mm mens limet er vått. Hva gjør du? # presser lett sammen over den på 504 mm # sager litt av den ene siden til de blir like|venter til limet er tørt|presser sammen over den på 498 mm # Den lange diagonalen skal bli kortere, og da blir den korte lengre. Mål til de er like. # Hvilken av dem må bli mindre?
3 # En limt skjøt er sterk, men det er **1 mm sprekk** fylt med lim. Hvorfor er det likevel en feil? # Trelim er sterkest i et tynt lag. # Limet kan bare holde i noen få minutter.|Sprekken gjør at treet slutter å bevege seg.|Limet vil løse opp resten av treet. # Tykt lim blir sprøtt. Tilpass flatene før du limer. # Hva binder limet seg til?
3 # En kopp er jevn, men **bunnen er mye tykkere** enn veggen. Hva kan skje når den tørker? # Den kan sprekke fordi delene krymper i ulik takt. # Den blir porselen av seg selv.|Den tørker raskest i bunnen.|Den blir lettere etter hvert som glasuren renner. # Jevn tykkelse tørker jevnt. Hul ut bunnen mens leira er lærhard. # Hva tørker saktest, tykt eller tynt?
4 # To elever lager hver sin skjærefjøl. A har brukt fire timer på **overflaten**, men fjøla er skjev. B er rett, men har synlige sagmerker i **kanten**. Hvem har brukt tiden best for bruken? # B, for ei fjøl må ligge stødig # A, for overflaten er det første man ser|A, for fire timer er mest arbeid|ingen, for begge har en feil # Kanten kan pusses på ti minutter. En skjev fjøl må høvles på nytt. # Hva må fjøla klare?
4 # Hvorfor lar noen håndverkere **små spor etter verktøyet** være igjen? # De har valgt det, for sporene viser at tingen er laget for hånd. # De rakk ikke mer før fristen gikk ut.|De vet ikke hvordan man pusser.|Sporene gjør tingen sterkere. # Det avgjørende er om det er valgt. Er det likt over hele flaten, og er kantene gode, ser det bevisst ut. # Hvordan ser du at noe er valgt?
4 # Alle delene er innenfor toleransen, men skuffen **går likevel trått**. Hva kan forklare det? # Avvikene legger seg sammen, selv om hvert av dem er lite. # Toleransen er regnet i millimeter.|Skuffen er for lett.|Tegningen er i målestokk 1:1. # Er skuffen 0,5 mm for bred og åpningen 0,5 mm for smal, er det 1 mm for lite plass. # Hva skjer når to små feil møtes?
4 # En serie på tolv kopper skal være **like nok** til å stables. Hva må dere bestemme først? # hvilke mål som må være like, og hvor nøye # hvem som lager den fineste koppen|hvor mye hver kopp skal koste|om de skal ha samme farge på innsiden # Diameteren øverst og nederst avgjør stablingen. Hanken kan variere mer. # Hvor møtes koppene?
4 # Hva er den beste grunnen til å **kontrollere etter hvert trinn** i stedet for til slutt? # Tidlige feil blir dyrere for hvert trinn. # Læreren ser at du arbeider hardt.|Da slipper du å lage tegning.|Da blir alle trinnene like lange. # En skjev bunn gir skjeve sider, og skjeve sider gir et lokk som ikke passer. # Hva må gjøres om hvis bunnen er feil?
5 # En håndlaget skål er litt **oval**. En kunde kaller det en feil. Hvordan avgjør du om kunden har rett? # ved å finne ut om formen var valgt, og om skålen virker som den skal # ved å måle om den er dyrere enn en rund|ved å se hvor mange andre som har kjøpt den|ved å slå fast at alt håndlaget er perfekt # Avvik kan være uttrykk eller slurv. Hensikten og bruken avgjør. # Hva var planen til den som laget den?
5 # Klassen skal lage **30 like** nøkkelbrett på fire timer. Hvordan får dere best kvalitet? # lage én prøve og så maler # la alle finne sin egen måte å lage brettet på|sage alle delene før dere har prøvd én|bruke den siste timen på å lete etter feil # Prøven avslører feilene, og malene gjør at alle deler blir like. # Hva lønner det seg å oppdage på brett nummer én?
5 # En stol er **perfekt utført**, men vond å sitte på. Hva er riktig å si? # Håndverket er godt, men designet svikter. # Alt ved stolen er godt, siden skjøtene er tette.|Håndverket er dårlig, siden stolen er vond.|Det kan bare snekkeren avgjøre. # Utførelse og funksjon er to spørsmål. Vurder dem hver for seg. # Hva handler om hendene, og hva handler om ideen?
5 # Du har én time igjen. Skrinet har **åpen skjøt**, manglende olje og en skrue i feil farge. Hva retter du? # skjøten, for den avgjør om skrinet holder # oljen, for den gjør mest med utseendet|skruen, for den er raskest å bytte|alt litt, så ingen kan si at noe mangler # Rett det som avgjør levetiden først. Olje kan legges på en annen dag. # Hva kan ikke rettes senere?`,
  P: `1 # Limsøl fjernes lettest mens det er vått. # Limsøl synes ikke når treet oljes.
1 # Baksiden sier mye om arbeidet. # Det som ikke synes, har ingen betydning for kvaliteten.
2 # Du bestemmer hvor nøyaktig noe må være. # Alt må være nøyaktig på tidels millimeter for å være godt håndverk.
2 # Tørrmontering avslører feil før limet er på. # Limet retter opp deler som ikke passer.
3 # Små feil legger seg sammen når mål følger etter hverandre. # Små feil jevner seg alltid ut av seg selv.
3 # Like diagonaler viser at en ramme er i vinkel. # Er sidene parvis like, er hjørnene alltid 90 grader.
4 # Spor etter verktøy kan være et valg. # Et godt håndverk har aldri synlige spor.
4 # Kontroll etter hvert trinn sparer tid. # Kontroll er noe man gjør når alt er ferdig.
5 # Noe kan være godt laget og likevel virke dårlig. # Er utførelsen god, er produktet alltid godt.
5 # Slurv og uttrykk kan se like ut til du vet hva som var meningen. # Alle ujevnheter i en håndlaget ting er feil.`,
  B: `1 # skjøt # stedet der to deler er festet sammen
1 # bryte kanten # ta bort den skarpe kanten med lett pussing
1 # overflate # det ytterste laget du ser og tar på
2 # toleranse # hvor stort avvik som godtas
2 # tørrmontering # sette sammen delene uten lim for å prøve
2 # stoppkloss # kloss som gjør at alle delene blir like lange
3 # klaring # lite mellomrom så en del kan bevege seg
3 # diagonal # linjen fra hjørne til motsatt hjørne
3 # avvik # forskjellen mellom ønsket og virkelig mål
4 # mal # form du tegner eller sager etter for å få like deler
4 # finish # siste behandling av overflaten
5 # serie # flere like ting laget etter samme mal
5 # utførelse # hvordan arbeidet er gjort, uavhengig av ideen`,
  K: `1 # Sett arbeidet med et skrin i rekkefølge. # sag delene|prøv dem sammen uten lim|lim og sett på tvinger|puss overflaten|legg på olje # # Hva kan ikke gjøres etter at oljen er på?
2 # Sett sandpapiret i den rekkefølgen du bruker det. # P80|P120|P180|P220 # Lavt tall er grovt. Hopper du over et trinn, blir ripene stående. # Hvilket tall er grovest?
3 # Rammen er skjev mens limet er vått. Sett arbeidet i rekkefølge. # mål begge diagonalene|finn den lengste|press lett sammen over den|mål på nytt|stram tvingene # # Hva må du vite før du presser?
5 # Du skal lage 20 like deler. Sett arbeidet i rekkefølge. # bestem hvilke mål som må være like|lag én prøvedel|mål den og rett opp|lag en mal eller stoppkloss|lag resten og kontroller hver femte # # Når lønner det seg å oppdage en feil?`,
  Y: `1 # Skarpe kanter skal [brytes|limes]. Til slutt pusser du [langs|på tvers av] fibrene. #
2 # 40 ± 0,5 mm betyr fra [39,5|39] til [40,5|41] mm. #
3 # Er diagonalene [like|ulike], er rammen i vinkel. Mål dem mens limet er [vått|tørt]. #
4 # En stoppkloss gjør delene [like|sterke]. Et lite mellomrom så noe kan gli, heter [klaring|avvik]. #
5 # Er en ujevnhet planlagt, er den et [uttrykk|avvik]. Er den tilfeldig og i veien, er den [slurv|design]. #`,
  S: [{ n: [1, 4], sp: "Hva bør rettes før du går videre?", k: ["Må rettes nå", "Kan rettes til slutt"], hint: "Bygger neste trinn på dette, eller blir det umulig å komme til?", t: `0 # Bunnen er ikke i vinkel.
0 # Skjøten sprekker når den presses.
0 # Mønsterdelen er klippet feil vei på stoffet.
0 # Det er lim på flaten som skal beises.
0 # Bunnen i koppen er mye tykkere enn veggen.
1 # En trådende stikker ut.
1 # Kanten kjennes litt skarp.
1 # Undersiden mangler dato.
1 # Oljen trenger ett strøk til.` }, { n: [2, 5], sp: "Hvor nøyaktig må dette være?", k: ["Under 1 mm", "Noen millimeter går bra"], hint: "Skal delen passe i eller gli mot en annen?", t: `0 # tappen som skal inn i et hull
0 # lokket som skal gli i et spor
0 # skuffen i en kommode
0 # delene i en gjæret ramme
0 # hjulet på en aksel
1 # lengden på et skjerf
1 # høyden på en hagebenk
1 # hullet til en lampeledning
1 # filtlappen under en krukke
1 # dybden på en blomsterkasse` }],
  rask: `Ta bort skarp kant # bryte # felle|gjære|male
Sette sammen uten lim # tørrmontere # demontere|pusse|spikre
Godtatt avvik # toleranse # margin|svinn|skala
50 ± 2, største # 52 # 50|48|54
50 ± 2, minste # 48 # 50|52|46
10 deler, 0,5 mm for mye # 5 mm # 0,5 mm|10 mm|50 mm
Like deler hver gang # stoppkloss # tvinge|syl|rasp
Like diagonaler betyr # i vinkel # skjev|for lang|vridd
Rom så noe kan gli # klaring # skjøt|fald|avvik
Etter P80 kommer # P120 # P60|P400|P40
Gjør sømmen flat # pressing # farging|strekking|klipping
Flere like ting # serie # skisse|variant|kopi`
});

/* ============================== 7. REPARASJON ============================== */
const lapp10 = (r, n) => {
  const b = r.hel(2, 9), h = r.hel(2, 8), o = r.av([2, 2.5, 3]), f = r.av([.5, 1]), B = runde(b + 2 * o + 2 * f, 1), H = runde(h + 2 * o + 2 * f, 1);
  if (n < 4) return taloppg(r, `Et hull er **${b} cm** bredt. Lappen skal dekke **${tall(o)} cm** på hver side av hullet, og kanten brettes inn **${tall(f)} cm** på hver side. Hvor bred klipper du lappen?`, B, [runde(b + o + f, 1), runde(b + 2 * o, 1), runde(b + 2 * f, 1), runde(b + 4 * o, 1)], "cm", { losning: `${b} + 2 · ${tall(o)} + 2 · ${tall(f)} = **${tall(B)} cm**. Lappen må feste i stoff som er helt, ikke i det slitte rundt hullet.`, hint: "Hvor mange sider legger du til på?" });
  return { type: "tall", sp: `Et slitt område er **${b} · ${h} cm**. Lappen skal dekke **${tall(o)} cm** utenfor på alle kanter, og kantene brettes inn **${tall(f)} cm**. Hvor mange kvadratcentimeter stoff trenger du til lappen?`, svar: runde(B * H, 2), enhet: "cm²", losning: `Bredde: ${b} + 2 · ${tall(o)} + 2 · ${tall(f)} = ${tall(B)} cm. Høyde: ${tall(H)} cm. ${tall(B)} · ${tall(H)} = **${tall(runde(B * H, 2))} cm²**.`, hint: "Finn bredden og høyden på lappen først." };
};
const lonn10 = (r, n) => {
  const [ting, ny, naar] = r.av([["en sykkel", [4000, 5000, 6000], 8], ["et par støvler", [900, 1200, 1500], 4], ["en ryggsekk", [600, 800, 1000], 5], ["en stol", [800, 1200, 1600], 10], ["en jakke", [1000, 1500, 2000], 5]]), p = r.av(ny), rep = runde(p * r.av([.15, .2, .25, .4]), 0), ra = r.av([1, 2, 3, 4]), a = rep / ra, b = p / naar;
  if (Math.abs(a - b) < 15) return lonn10(r, n);
  if (n < 4) return { type: "tall", sp: `Å reparere ${ting} koster **${tall(rep)} kr**, og reparasjonen holder trolig i **${ra} år**. Hvor mye koster det per år? Rund av til hele kroner.`, svar: Math.round(a), enhet: "kr", losning: `${tall(rep)} : ${ra} ${Number.isInteger(a) ? "=" : "≈"} **${tall(Math.round(a))} kr** per år. Sammenlign med det en ny koster per år før du bestemmer deg.`, hint: "Del prisen på antall år du får igjen." };
  return { type: "valg", sp: `Reparasjon av ${ting} koster **${tall(rep)} kr** og gir trolig **${ra} år** til. En ny koster **${tall(p)} kr** og varer trolig **${naar} år**. Hva viser regnestykket?`, svar: a < b ? "Reparasjonen er billigst per år." : "En ny er billigst per år.", feil: [a < b ? "En ny er billigst per år." : "Reparasjonen er billigst per år.", "De koster like mye per år.", "Reparasjon lønner seg alltid."], losning: `Reparasjon: ${tall(rep)} : ${ra} ≈ ${tall(Math.round(a))} kr per år. Ny: ${tall(p)} : ${naar} = ${tall(Math.round(b))} kr per år.${a < b ? "" : " Det kan likevel være riktig å reparere, fordi det sparer materialer, eller fordi tingen betyr noe."}`, hint: "Regn ut kroner per år for begge." };
};
lag({
  id: "kh10-reparasjon", kap: "Materialer og verksted", navn: "Reparer årsaken", ikon: "+", om: "Finn ut hvorfor noe røk, velg en metode som tåler det samme, og vit når du skal la være.",
  forklar: () => [
    { t: "En reparasjon begynner med å **stille en diagnose**. Hvor røk det, hva gjorde du da det skjedde, og er det slitt andre steder også? Retter du bare det du ser, ryker det gjerne på samme sted igjen." },
    { t: "Et hull på albuen er et **symptom**. Årsaken er at stoffet gnis tynt i et mye større område. Derfor må lappen feste i det **hele** stoffet utenfor. Fester du den i det slitte, revner stoffet langs lappen.", f: F.reparasjon("jakke", "begge", { navn: true }) },
    { t: "Velg lim etter materialet:\n- **Trelim** binder rent tre til rent tre. Det trenger press og et tynt lag.\n- **Kontaktlim** er for lær, gummi og tekstil. Bruk det bare med en voksen og god lufting.\n- **Tokomponentlim** fyller sprekker, men er for voksne på skolen.\n\nGammelt lim må bort først. Trelim fester ikke på lim som er hardt." },
    { t: "En løs stol er ofte reparert feil før. Slik gjør du:\n- Ta fra hverandre det som er løst, ikke det som sitter.\n- Skrap bort det gamle limet.\n- Prøv uten lim.\n- Lim, sett på tvinge, og kontroller at den står på alle fire beina.\n- La den stå til limet er herdet.", f: F.treskjot("tapp", { b: 300 }) },
    { t: "Er et skruehull blitt for stort, hjelper det ikke å stramme hardere. Fyll hullet med en **treplugg og lim**, la det tørke, og bor et nytt, mindre hull. Skruen får friskt tre å gripe i.", f: F.verktoy("treplugg", { b: 130 }) },
    { t: "Noe skal du **ikke** reparere selv: utstyr som går på strøm fra veggen, batterier som er bulkete eller varme, og ting der liv og helse er avhengig av styrken, som klatreutstyr, hjelmer og barneseter. Vit også at limt porselen ikke bør brukes til mat og drikke." },
    { t: "Kjøpte du noe som røk uten at det var din skyld, kan du ha rett til å **klage**. Etter forbrukerkjøpsloven er fristen to år fra du fikk tingen, og fem år for ting som er ment å vare vesentlig lenger. Si fra så snart du oppdager feilen, ta vare på kvitteringen, og klag før du reparerer." },
    { t: "**Prøv selv (45 minutter):** Finn noe hjemme eller på skolen som er løst, revnet eller slitt, og som ikke er på forbudslista. Skriv diagnosen i én setning. Reparer det, og skriv dato på et sted som ikke synes.\n\n**Slik vet du at det virker:** Tingen tåler det samme som før skaden i en uke, og du kan forklare hvorfor den røk." }
  ],
  X: [[1.4, 2, 5, lapp10], [1.2, 2, 5, lonn10]],
  T: `2 # Tegn en lapp på et hull sett rett ovenfra. Vis hvor stoffet er slitt, hvor det er helt, og hvor stingene går. # Hullet er minst|Det slitte området er skravert|Stingene går i det hele stoffet # Lappen må være større enn det slitte området, ikke bare større enn hullet.
4 # Tegn en reparasjonsanvisning i fire ruter for en stol med løs sprosse. Bruk få ord. # Rekkefølgen er lett å følge|Det går fram hvor limet skal|Siste rute viser tvinge eller tau rundt beina # En anvisning uten ord kan leses av alle. Piler viser hvilken vei delene skal. # # liggende`,
  Q: `1 # Hva bør du finne ut **først** når noe er ødelagt? # hvorfor det røk # hva en ny koster i fem ulike butikker|hvem som skal få skylda|hvilken farge lappen skal ha # Årsaken bestemmer hvilken reparasjon som holder. # Hva må endres for at det ikke skal skje igjen?
1 # Hvilken reparasjon bør du overlate til en **fagperson**? # en lampe med ødelagt ledning # en genser med et lite hull|en stol med løs sprosse|en kopp uten hank som skal bli penneholder # Strøm fra veggen kan gi støt og brann. # Hva kan være livsfarlig?
1 # Hva gjør du med det **gamle limet** før du limer en stol på nytt? # skraper det bort til du ser rent tre # legger mer lim oppå det|pakker teip rundt det|maler over det # Trelim trekker inn i rent tre. Det får ikke tak i hardt, gammelt lim. # Hva skal limet binde seg til?
1 # En knapp løsner. Hva sjekker du før du syr den i igjen? # om stoffet under er helt, eller om det trenger en lapp # om knappen har fire hull|hvor mange knapper det er i alt|om tråden er lengre enn armen din # Er stoffet revet, trenger du en liten lapp på baksiden først. # Hva skal tråden feste seg i? # t:knapp.2
1 # Hva betyr det å **stoppe** en sokk? # å veve tråder over hullet # å klippe av foten|å lime på en bit plast|å farge den mørkere # Du legger tråder den ene veien og fletter over og under den andre veien. # Hva har en hæl fått når den er hel igjen? # t:stoppe.2
2 # En lapp blir sydd fast rett i **kanten av hullet**. Hva skjer trolig? # Stoffet revner rundt lappen. # Lappen blir sterkere for hver vask.|Hullet lukker seg av seg selv.|Lappen krymper til den er borte. # Stoffet rundt hullet er også tynt. Fest lappen lenger ut. # Hvordan er stoffet like ved hullet?
2 # Skruen går rundt og rundt uten å feste. Hva er feil? # Gjengene i treet er slitt bort. # Skruen er satt i feil dag.|Treet er for hardt.|Skrutrekkeren er for lang. # Fyll hullet med treplugg og lim, og bor et mindre hull. # Hva skal skruen gripe i?
2 # Hvor mye lim trenger en tapp som passer godt? # et tynt lag på begge flatene # så mye at det renner nedover beinet|bare en dråpe ytterst på tappen|lim nok til å fylle hele hullet # Passer delene godt, er et tynt lag sterkest. Hullet må ha plass til luft og litt overskudd. # Hva er sterkest, tykt eller tynt lim?
2 # En krukke er limt og ser hel ut. Hva bør den **ikke** brukes til? # te og saft # tørkede blomster|blyanter|pynt i hylla # Limet er ikke laget for mat, og varme kan løse det opp. Det kan også samle seg bakterier i sprekken. # Hva kan komme i kontakt med limet?
2 # Hvorfor skriver noen **dato** på en reparasjon? # for å se hvor lenge den holder # for å gjøre tingen mer verdt|for å vise at den er kjøpt brukt|for å vite når den må kastes # Da lærer du hvilke metoder som virker. # Hva kan du sammenligne etter et år?
3 # Remmen på en sekk ryker for **tredje gang** på samme sted. Hva bør du endre? # fordele draget over en større flate # bruke samme tråd og sy som før|bytte farge på tråden|bære sekken sjeldnere uten å reparere # Sy en lapp på innsiden og et kryss i en firkant over remmen. Da deler mange sting på draget. # Hvorfor ryker det akkurat der?
3 # Du skal lime en **løs sprosse** i en stol. Hvorfor skal alle fire beina stå på gulvet mens limet herder? # ellers kan stolen bli skjev for godt # for at limet skal renne ned|for at sprossen skal bli lengre|for at tvingen skal bli varm # Limet låser stolen i den stillingen den står i. # Hva bestemmer formen når limet er hardt?
3 # Glidelåsen går opp **bak** løperen. Hva er den vanligste årsaken? # Løperen er slitt og klemmer for lite. # Stoffet er for tykt på ryggen.|Tennene er for mange.|Plagget er vasket på vrangen. # Ofte holder det å bytte løperen. Da slipper du å bytte hele glidelåsen. # Hva skal presse tennene sammen?
3 # Du kan reparere en rift med **tynn tråd i samme farge** eller **tykk tråd i kontrast**. Hva er den viktigste forskjellen? # om reparasjonen skal synes eller ikke # hvor lenge du må holde plagget i vann|hvor mange kniver du trenger|om plagget kan brukes på mandager # Begge kan holde. Valget handler om uttrykk, så lenge stingene fester i helt stoff. # Hva er likt i begge?
3 # En klapp i en veske har revnet i **brettet**. Hvorfor akkurat der? # Stoffet er bøyd fram og tilbake på samme linje. # Det er mørkere der enn ellers.|Fibrene er lengst i et brett.|Lyset ødelegger bare brettede flater. # Bøying over tid sliter ut fibrene. Forsterk med et mykt bånd på baksiden. # Hva skjer hver gang veska åpnes?
4 # Reparasjonen koster **mer** enn en ny. Hva kan være en god grunn til å reparere likevel? # Tingen er bedre laget enn den nye og kan vare lenger. # Det blir alltid billigst til slutt.|Butikker har ikke lov til å selge nye.|En ny kan aldri bli slitt. # Prisen er ett av flere hensyn. Kvalitet, materialbruk og minner er andre. # Er en ny like god?
4 # Hva gjør en ting **lett å reparere**? # Den er skrudd sammen, og delene kan kjøpes hver for seg. # Den er limt og har glatt overflate.|Den er laget i ett stykke.|Den har skjulte klips uten merking. # Delene må kunne tas fra hverandre og byttes uten å ødelegge resten. # Hva må du få gjort først?
4 # En jakke fra i fjor går i stykker i **sømmen**, uten hard bruk. Hva bør du gjøre før du syr den selv? # ta med kvitteringen og klage til butikken # klippe av lappen med vaskemerker|vaske den på 60 grader|gi den bort uten å si noe # Etter forbrukerkjøpsloven kan du klage i minst to år. Har du alt endret plagget, blir det vanskeligere. # Hvem hadde ansvaret for sømmen?
4 # To personer reparerer hver sin krakk. Den ene **skrur en vinkel av metall** over skjøten. Den andre **limer skjøten på nytt**. Hva er svakheten ved metallvinkelen? # Den holder skjøten fast, men gjør den ikke tett. # Den gjør krakken for lett til å stå.|Den ruster alltid i løpet av en dag.|Den kan bare brukes på runde bein. # Vinkelen kan være en grei nødløsning. Men skjøten beveger seg fortsatt, og skruene løsner. # Hva var det som var løst?
4 # Hvorfor er **synlig reparasjon** mer enn pynt? # Den viser at tingen er verdt å ta vare på. # Den gjør at tingen aldri kan slites igjen.|Den skjuler hvor skaden var.|Den er alltid raskere enn en usynlig. # Den forteller en historie og kan få andre til å reparere. Holdbarheten kommer likevel av håndverket. # Hva legger andre merke til?
5 # Skolen vil kaste **30 stoler** med løse sprosser. Hva er det beste forslaget? # reparere én, prøve den i to uker og regne på resten # kjøpe 30 nye av samme type, så de er like|lime alle på én dag uten å ta dem fra hverandre|male dem, så skaden ikke synes # Prøven viser tid, kostnad og om metoden holder. Da har dere et tilbud skolen kan si ja til. # Hva må dere vite før dere lover noe?
5 # En produsent selger en lampe der bare **produsentens egne verksteder** kan bytte batteriet. Hva er den største ulempen for deg? # Du er avhengig av at de finnes og hva de tar betalt. # Lampen lyser svakere enn andre lamper.|Batteriet blir tyngre for hvert år.|Lampen kan ikke brukes innendørs. # Det kan finnes gode sikkerhetsgrunner. Men blir verkstedet borte, er lampen avfall. # Hva skjer hvis de slutter?
5 # En sykkelhjelm har fått en **sprekk** etter et fall. Du har lim som er «sterkere enn plast». Hva gjør du? # bytter hjelmen # limer sprekken og bruker den videre|limer den, men bare til korte turer|setter et klistremerke over # Hjelmen tar imot støt ved å knuses én gang. Styrken kan ikke limes tilbake. # Hva er hjelmen til for?
5 # Bestefars krakk er knekt, og en reparasjon vil **synes tydelig**. Ingen er enige om hva som bør gjøres. Hva er det nyttigste spørsmålet? # Skal den brukes, eller skal den minnes? # Hvilket lim har høyest pris?|Hvem i familien er eldst?|Kan vi finne en lik på nettet? # Skal den bære folk, må den bli sterk. Skal den fortelle om bestefar, kan sporene være viktigst. # Hva er krakken til for nå?`,
  P: `1 # Årsaken bør finnes før skaden rettes. # Det viktigste er å dekke hullet så fort som mulig.
1 # Gammelt lim må bort før du limer tre på nytt. # Nytt lim fester best oppå det gamle.
2 # Lappen skal feste i stoff som er helt. # Lappen trenger bare å være like stor som hullet.
2 # En skrue trenger friskt tre å gripe i. # Et slitt skruehull blir bra når du skrur hardere.
3 # Ryker det samme sted igjen, bør løsningen endres. # Ryker det på nytt, er det tilfeldig.
3 # Limet låser tingen i den stillingen den har mens det herder. # Limet retter opp en skjev stol når det tørker.
4 # Du kan ofte klage når noe nytt ryker av seg selv. # Når du har tatt i bruk en ting, kan du aldri klage.
4 # Skruer gjør det lettere å bytte én del. # Skjulte klips gjør alltid en ting lettere å reparere.
5 # Verneutstyr som har tatt et støt, skal byttes. # En sprukket hjelm er trygg når den er limt.
5 # Noe kan være verdt å reparere selv om det koster mer enn nytt. # Er en ny billigere, er det alltid feil å reparere.`,
  B: `1 # diagnose # å finne ut hva som er galt, og hvorfor
1 # lapp # stykke som dekker og forsterker et slitt sted
1 # stoppe # veve tråder over et hull i strikket stoff
2 # symptom # tegnet du ser på at noe er galt
2 # tvinge # verktøy som presser deler sammen mens limet herder
2 # treplugg # rund pinne av tre som limes i et hull
3 # herde # når lim blir hardt og får full styrke
3 # løper # den lille delen som skyves opp og ned på en glidelås
3 # forsterkning # ekstra materiale der draget er størst
4 # reklamasjon # å klage på en vare som har en feil
4 # nødløsning # noe som virker for en kort tid
4 # reservedel # del som kan kjøpes og byttes
5 # demonterbar # laget slik at den kan tas fra hverandre
5 # verneutstyr # ting som skal beskytte kroppen mot skade`,
  K: `1 # Sett arbeidet med en revet lomme i rekkefølge. # se etter hvor stoffet er helt|klipp til en lapp som er stor nok|fest den med nåler|sy rundt med små sting|dra forsiktig for å prøve # # Hva må du vite før du klipper?
2 # Skruehullet er blitt for stort. Sett arbeidet i rekkefølge. # ta ut skruen|lim en treplugg i hullet|vent til limet er tørt|kapp pluggen i flukt|bor et mindre hull|sett skruen i igjen # # Når kan du bore i pluggen?
3 # Du skal lime en løs sprosse. Sett arbeidet i rekkefølge. # ta ut sprossen|skrap bort gammelt lim|prøv uten nytt lim|legg lim i hullet og på tappen|sett på tvinge og sjekk at stolen står støtt # # Hva må du vite før limet er på?
4 # Jakka røk etter tre måneder. Sett stegene i rekkefølge. # ta bilde av skaden|finn kvitteringen|kontakt butikken|få svar om hva de vil gjøre|reparer selv hvis klagen ikke fører fram # Har du endret plagget først, blir det vanskeligere å klage. # Hva må være uendret når du klager?`,
  Y: `1 # Å finne ut hvorfor noe røk, kalles å stille en [diagnose|reklamasjon]. #
2 # En lapp må være [større|mindre] enn det slitte området, og festes i stoff som er [helt|tynt]. #
3 # Trelim trenger [rene|blanke] flater, et [tynt|tykt] lag og press. #
4 # Tingen er lettere å reparere når den er [skrudd|limt], og når det finnes [reservedeler|klistremerker]. #
5 # Hjelmer og klatreutstyr skal [byttes|limes] etter et kraftig støt, fordi [styrken|fargen] ikke kan sees utenpå. #`,
  S: [{ n: [1, 5], sp: "Hva gjør du med skaden?", k: ["Reparer selv", "Overlat det til andre eller bytt"], hint: "Kan noen få støt, brannsår eller falle hvis reparasjonen svikter?", t: `0 # rift i en ryggsekk
0 # løs knott på en skuff
0 # hull i en ullsokk
0 # stol med løs sprosse
0 # skjærefjøl med riper
1 # brødrister med svidd ledning
1 # mobilbatteri som buler
1 # klatresele med kutt
1 # sykkelhjelm med sprekk
1 # stikkontakt som er løs i veggen` }, { n: [2, 5], sp: "Er dette symptomet eller årsaken?", k: ["Symptom", "Årsak"], hint: "Er det dette du ser, eller det som gjorde at det skjedde?", t: `0 # Stolen vakler.
0 # Det er hull på kneet.
0 # Skuffen lar seg ikke lukke.
0 # Remmen har løsnet fra sekken.
0 # Bordplata er skjoldete.
1 # Limet i skjøten har sluppet.
1 # Stoffet gnis mot underlaget hver dag.
1 # Treet har svellet av fukt.
1 # Alt draget ligger på fire sting.
1 # Varme kopper settes rett på treet.` }],
  rask: `Finne ut hvorfor # diagnose # reklamasjon|garanti|polering
Tegnet du ser # symptom # årsak|metode|løsning
Løs skrue, fylles med # treplugg # maling|sand|tape
Presser mens limet herder # tvinge # fil|syl|høvel
Hull i strikk # stoppe # nagle|lodde|gjære
Klage på en feil # reklamasjon # demontering|kalkyle|auksjon
400 kr for 2 år til # 200 kr per år # 800 kr per år|100 kr per år|400 kr per år
Hull 4 cm + 2 cm per side # 8 cm # 6 cm|4 cm|10 cm
Sprukket hjelm # byttes # limes|males|slipes
Fester best i # helt stoff # slitt stoff|vått stoff|hullet
Kan tas fra hverandre # demonterbar # limt|støpt|sveiset
Limt kopp passer til # blyanter # te|suppe|saft`
});

/* ============================== 8. DIGITAL FABRIKASJON I PRAKSIS ============================== */
const spor10 = (r, n) => {
  const t = r.av([3, 4, 5, 6]), k = r.av([.1, .2, .3, .4]), m = r.av([20, 30, 40, 50, 60, 80]);
  if (n < 4 || r.sjanse(.5)) return taloppg(r, `Plata er **${t} mm** tykk, og laseren brenner bort **${tall(k)} mm** i alt på tvers av streken. Hvor bredt **tegner** du sporet for at plata skal passe akkurat?`, runde(t - k, 1), [runde(t + k, 1), t, runde(t - 2 * k, 1), runde(t + 2 * k, 1)], "mm", { losning: `Strålen spiser halvparten av snittet på hver side, så sporet blir ${tall(k)} mm bredere enn du tegner. ${t} − ${tall(k)} = **${tall(runde(t - k, 1))} mm**. Skjær alltid et prøvestykke, for snittet varierer med plata og maskinen.`, hint: "Blir et spor større eller mindre når laseren har gått rundt det?" });
  return taloppg(r, `En brikke skal bli nøyaktig **${m} mm** bred. Laseren brenner bort **${tall(k)} mm** på tvers av streken, halvparten på hver side. Hvor bred **tegner** du brikken?`, runde(m + k, 1), [runde(m - k, 1), m, runde(m + 2 * k, 1), runde(m - 2 * k, 1)], "mm", { losning: `Brikken mister ${tall(k / 2)} mm på hver side. ${m} + ${tall(k)} = **${tall(runde(m + k, 1))} mm**. Spor og hull tegnes mindre, og brikker tegnes større.`, hint: "Hvor mye forsvinner på hver side av brikken?" });
};
const tid10 = (r, n) => {
  const ant = r.av([12, 16, 20, 24, 28]), min = r.av([25, 30, 40, 45, 50]), mask = r.av([1, 2, 4]), bytt = 5, run = Math.ceil(ant / mask), tot = run * min + (run - 1) * bytt;
  if (n < 5) { const lag = r.av([6, 8, 9, 10]), a2 = lag * r.hel(3, 5), m2 = r.av([12, 15, 18, 20]); return { type: "tall", sp: `Laseren får plass til **${lag} brikker** på én plate og bruker **${m2} minutter** per plate. Klassen trenger **${a2} brikker**. Hvor mange minutter går maskinen?`, svar: a2 / lag * m2, enhet: "minutter", losning: `${a2} : ${lag} = ${a2 / lag} plater. ${a2 / lag} · ${m2} = **${a2 / lag * m2} minutter**. I tillegg kommer tiden det tar å bytte plate.`, hint: "Finn antall plater først." }; }
  return { type: "tall", sp: `Dere skal skrive ut **${ant} deler** på **${mask === 1 ? "én 3D-skriver" : mask + " like 3D-skrivere"}**. Én del tar **${min} minutter**, og mellom hver runde går det **${bytt} minutter** til å tømme plata. Hvor mange minutter tar alt?`, svar: tot, enhet: "minutter", losning: `Det blir ${run} runder. ${run} · ${min} = ${run * min} minutter, og ${run - 1} bytter på ${bytt} minutter er ${(run - 1) * bytt}. Til sammen **${tot} minutter**, altså ${Math.floor(tot / 60)} t ${tot % 60} min.`, hint: "Hvor mange runder må maskinene gå? Det er ett bytte mindre enn det er runder." };
};
const retn10 = (r, n) => { const [ting, svar, gale, hv] = r.av([["en krok som skal bære en jakke", "liggende på siden, så lagene følger bøyen", ["stående, så lagene ligger på tvers av bøyen", "opp ned, med spissen av kroken mot plata", "på skrå i 45 grader uten støtte"], "Da må selve tråden ryke, ikke bare limingen mellom lagene."], ["en lang, tynn pinne som skal tåle bøying", "liggende, så lagene går langs pinnen", ["stående, så den blir høy og smal", "stående, med støtte på toppen", "delt i ti skiver som limes"], "En stående pinne ryker lett mellom to lag, akkurat som tre ryker langs fibrene."], ["en klips som skal bøyes hver gang den brukes", "liggende, så bøyen går langs trådene", ["stående, med bøyen på tvers av lagene", "så høyt som mulig over plata", "opp ned, med den smale enden mot plata"], "Lagene er svakest i limingen mellom seg. Bøy langs trådene, ikke på tvers av lagene."]]); return { type: "valg", sp: `Du skal 3D-skrive **${ting}**. Hvordan bør den ligge på plata?`, svar, feil: gale, losning: `${hv} Styrken er dårligst mellom lagene.`, hint: "Hvor er en utskrift svakest?" }; };
const gravK10 = (f, a, v, l) => `farge ${f}; tykk 4; gjenta ${a} { gå ${l}; snu ${v} }`;
const grav10 = (r, n) => { const [a, v] = r.av([[3, 120], [4, 90], [5, 72], [6, 60], [8, 45], [5, 144]]), l = a > 5 ? 50 : a === 5 && v === 144 ? 110 : 80, f = r.av(["blå", "svart", "rød"]), g = v + r.av([-30, 30, 20]); return { type: "kodebilde", slag: "lag", sp: "Et mønster skal graveres med laser, men figuren **lukker seg ikke**. Endre programmet til den blir hel som på bildet.", start: gravK10(f, a, g, l), svar: gravK10(f, a, v, l), losning: `Pennen skal være tilbake der den startet. ${v === 144 ? "I en femtakket stjerne snur den 144 grader hver gang, to hele runder i alt." : `Da må den snu 360 : ${a} = **${v} grader** hver gang.`} En åpen figur gir ofte feil når maskinen skal fylle eller skjære.`, hint: "Hvor mange like svinger er det, og hvor mye skal de bli til sammen?" }; };
lag({
  id: "kh10-digitalt", kap: "Materialer og verksted", navn: "Digital fabrikasjon i praksis", ikon: "CAD", om: "Fra idé til ferdig del: velg maskin, lag prøvestykke, juster filen og fullfør for hånd.",
  forklar: () => [
    { t: "En maskin lager nøyaktig det filen sier, også feilene. Arbeidsflyten er alltid den samme:\n1. Tegn med ekte mål.\n2. Skjær eller skriv ut et **prøvestykke**.\n3. Mål det, og rett filen.\n4. Lag delen.\n5. Puss, sett sammen og fullfør for hånd." },
    { t: "Velg maskin etter jobben:\n- **Laserkutter:** flate deler, fort og likt.\n- **3D-skriver:** små, romlige deler med rare former.\n- **Broderimaskin:** merker og mønster på stoff.\n- **For hånd:** én enkel ting, eller når materialet ikke passer i maskinen.\n\nEn boks av finér er laserens jobb. En ny bryter til en gammel lampe passer for 3D-skriveren.", f: F.bilde("laserkutter", { navn: true }) },
    { t: "Laserstrålen har bredde. **Snittet** er ofte 0,1 til 0,4 mm, og det forsvinner fra begge sider av streken. Et spor blir derfor større enn tegnet, og en brikke blir mindre.\n\nEr plata 4 mm og snittet 0,2 mm, tegner du sporet 3,8 mm. Mål snittet på din maskin og din plate." },
    { t: "En 3D-utskrift er **svakest mellom lagene**, slik tre er svakest på tvers av fibrene. Legg delen slik at kraften går langs trådene. En krok skrives ut liggende, selv om det blir mindre pent på undersiden.", f: F.sim("lagvis", { lag: .3, overheng: 60, stotte: "med" }) },
    { t: "Digitalt broderi har også regler:\n- Store, fylte flater gjør stoffet stivt og kan få det til å bulke.\n- Tynne linjer under 1 mm forsvinner.\n- Vlies bak holder stoffet i ro.\n- Retningen på stingene endrer hvordan lyset treffer.\n\nEt godt merke har få farger og tydelige former.", f: F.bilde("broderimaskin", { navn: true }) },
    { t: "Tegn med **verdier du kan endre**. Heter tykkelsen «t» i filen, kan den samme boksen lages i 3 mm papp og 4 mm finér ved å endre ett tall. Lagre hver utgave med nummer, og skriv hva som ble endret." },
    { t: "**Trygghet:** Maskinene brukes der du har fått opplæring og læreren sier ja. Laseren skal ha lukket lokk, avsug og en voksen til stede hele tiden. PVC, vinyl, kunstskinn og ukjent plast skal aldri inn i den. Dysen på 3D-skriveren er varm lenge etter at den er ferdig." },
    { t: "**Prøv selv (60 minutter):** Tegn en prøvelapp med fem spor: 3,6, 3,7, 3,8, 3,9 og 4,0 mm. Skriv tallet ved siden av hvert spor. Skjær den på skolens laser sammen med læreren, og sett en 4 mm plate i hvert spor. Uten laser: Skjær tre spor i bølgepapp med kniv, ett like bredt som pappen er tykk, ett litt smalere og ett litt bredere, og prøv en pappbit i dem.\n\n**Slik vet du at det virker:** Du finner ett spor der plata sitter fast når du snur lappen opp ned, og som kan åpnes igjen for hånd. Skriv tallet i prosessboka." }
  ],
  N: [{ n: [1, 2], f: (id, b) => F.bilde(id, { alt: "En maskin i verkstedet" }), navn: "Hvilken maskin er dette?", om: "Hva er denne maskinen best til?", hva: "Hvilken maskin passer beskrivelsen til?", l: `1 # skriver3d # 3D-skriver # små, romlige deler som ikke kan sages av en plate
1 # laserkutter # laserkutter # mange like, flate deler av papp eller finér
1 # broderimaskin # broderimaskin # merker og mønster sydd på stoff
1 # mikrokort # lite kretskort # styre lys, lyd og bevegelse med et program` }],
  X: [[1.6, 3, 5, spor10], [1.2, 2, 5, tid10], [.6, 3, 5, retn10], [.9, 1, 4, grav10]],
  T: `2 # Tegn delene til en liten boks uten lokk, slik de skal ligge på en laserplate. Bruk minst mulig plass. # Bunn og fire sider er med|Kantene har tenner som passer i hverandre|Delene ligger tett uten å ligge oppå hverandre # Der den ene delen har en tann, må den andre ha et hakk. Deler som ligger tett, gir mindre svinn. # # liggende`,
  Q: `1 # Hva er et **prøvestykke**? # en liten bit som viser om innstillingene stemmer # den fineste av de ferdige delene|en gratis plate fra leverandøren|en tegning av den ferdige tingen # Den koster et par minutter og kan redde en hel plate. # Hva vil du vite før du bruker opp plata?
1 # Hvilken maskin velger du til **ti like brikker** av kryssfiner? # laserkutter # broderimaskin|3D-skriver|symaskin # Flate, like deler er det den gjør raskest. # Er brikkene flate eller romlige?
1 # Hvilken maskin passer til en **ny knott** til en gammel skuff? # 3D-skriver # laserkutter|broderimaskin|vinylkutter # En knott er rund og romlig og kan ikke skjæres ut av en tynn plate. # Hva slags form er det?
1 # Hva må du sjekke på **materialet** før det går i laseren? # hva det er laget av # hva det koster|hvor gammelt det er|om det har fin farge # Noen plaster gir giftig gass og skader maskinen. Er du usikker, skal det ikke inn. # Hva kan bli farlig når det brenner?
1 # Hvem skal være til stede når laserkutteren går? # en voksen, hele tiden # ingen, for den går av seg selv|en i klassen som er flink|en voksen, men bare når den starter # Det er fare for brann så lenge strålen går. # Når kan det ta fyr?
2 # Hvorfor blir et **spor** fra laseren bredere enn du tegnet? # Strålen fjerner materiale på begge sider av streken. # Plata utvider seg når den blir varm.|Maskinen runder av til hele millimeter.|Du har tegnet med for tynn strek. # Det bortbrente kalles snittet. Det varierer med plate, fart og styrke. # Hva har strålen, som en strek på skjermen ikke har?
2 # Du skal brodere en logo på **strikket** stoff. Hva må du huske? # vlies bak, så stoffet ikke strekker seg # å dra stoffet hardt mens maskinen går|å bruke dobbelt så tykk tråd|å skru ned farten til null # Strikket stoff strekker seg. Uten støtte bulker det rundt broderiet. # Hva gjør et mykt stoff når nåla går ned hundre ganger?
2 # Hva betyr **vektorgrafikk**? # at formen er lagret som linjer og kurver # at bildet er lagret som små, fargede ruter|at filen bare kan åpnes på telefon|at tegningen er laget for hånd # Laseren trenger en bane å følge. En vektor kan også gjøres større uten å bli uklar. # Hva skal strålen følge?
2 # Hvorfor legger du delene **tett** på plata før du skjærer? # Det blir mindre svinn. # Delene blir sterkere.|Laseren går kaldere.|Kantene blir lysere. # Snu og flytt på delene. Noen kan til og med dele samme strek. # Hva betaler du for?
2 # Den første utskriften **slapp plata** midtveis. Hva bør du se på først? # om den ligger flatt og har nok flate mot plata # om fargen er for mørk|om filen har for langt navn|om rommet er for stille # Liten kontaktflate, skitten plate eller feil avstand gjør at delen løsner. # Hva holder den på plass?
3 # Et spor er **for stramt**, og finéren sprekker når du presser den inn. Hva endrer du i filen? # gjør sporet 0,1 mm bredere # gjør sporet 1 mm bredere|øker lengden på plata|bytter farge på streken # Små skritt. En tidel er nok til å merke forskjell. Prøv på en liten lapp igjen. # Hvor stor er forskjellen mellom stram og løs?
3 # Hvorfor kan du ikke bruke samme innstillinger i **papp** og **finér**? # Finér er tettere og trenger mer energi. # Papp er alltid tykkere enn finér.|Finér er laget av plast.|Papp kan ikke skjæres med laser. # For mye energi gir svidde kanter og kan ta fyr. For lite kommer ikke gjennom. # Hva tar lengst tid å brenne gjennom?
3 # En del passer på skjermen, men ikke i virkeligheten. Hva er den **vanligste** forklaringen? # Den virkelige tingen er ikke målt nøyaktig nok. # Skjermen viser alltid feil form.|Maskinen har valgt en annen fil.|Plasten har blitt eldre. # Mål tre steder med skyvelære, og skriv ned det minste og det største målet. # Hvor kom målene i filen fra?
3 # Dere skal lage 24 skilt. Navnene er ulike, men resten er likt. Hva er smartest? # én fil der bare navnet byttes ut # 24 filer tegnet hver for seg|ett skilt som alle deler|24 skilt laget for hånd uten mal # Da er form og hull like, og en feil kan rettes ett sted. # Hva er likt på alle?
3 # Hva bør skje **etter** at laseren er ferdig med delene? # vente til røyken er sugd ut, så pusse kantene # åpne lokket med en gang og ta dem ut|blåse på dem så de slukner|male dem mens de er varme # Vent noen minutter. Svidde kanter kan farge av på klær og papir. # Hva er igjen inne i maskinen?
4 # 3D-skriveren bruker **sju timer** på et bilderammehjørne. I finér tar det ti minutter med sag og lim. Hva er det beste spørsmålet før dere velger? # Hva får vi igjen for den ekstra tiden? # Hvilken maskin er nyest?|Hvem i gruppa liker plast best?|Kan vi skrive det ut enda saktere? # Kanskje er formen umulig å sage, og da kan sju timer være verdt det. Ellers er saga riktig verktøy. # Er maskinen riktig bare fordi den finnes?
4 # Du har lagret ti utgaver av filen med navnene «ferdig», «ferdig2» og «ny ferdig». Hva er problemet? # Ingen vet hvilken som gjelder, eller hva som ble endret. # Maskinen kan bare lese én fil om dagen.|Filer med korte navn blir ødelagt.|Laseren skjærer alle ti samtidig. # Bruk nummer, dato og en kort merknad: «v4, spor 3,8 mm». # Hva må den neste på gruppa vite?
4 # En lampeskjerm er skåret i laser og ser **helt lik** ut som tusen andre. Hvordan kan du gi den eget uttrykk? # tegne eget mønster og brette eller farge den for hånd # skjære den i to like eksemplarer|bruke en dyrere maskin|skrive navnet på filen inni # Maskinen gir presisjon. Uttrykket kommer av valgene dine og det du gjør etterpå. # Hva kan bare du bestemme?
4 # Et broderi med **ti tusen sting** på et lite, tynt stoff blir stivt som papp. Hva er den beste endringen? # åpnere fyll og færre lag sting # tykkere tråd og flere farger|samme fil på et enda tynnere stoff|enda flere sting, så det blir jevnt # Færre sting gir mykere merke. Du kan også la stoffet selv være en av fargene. # Hva er det som gjør stoffet stivt?
4 # Når er det **feil** å bruke en digital maskin? # når det tar lengre tid og gir dårligere resultat enn hånda # når delen er flat|når du trenger mer enn to like|når målene er kjent på forhånd # Maskinen er et verktøy, ikke et mål. Oppsett, prøving og venting er også tid. # Hva er oppgaven egentlig?
5 # En gruppe laster ned en ferdig modell, skriver den ut og leverer den som sin. Hva mangler for at det skal være **deres** arbeid? # valg, endringer og en kilde til modellen # en større utskrift i en annen farge|at de har betalt for plasten selv|at ingen andre har samme modell # Å bruke andres filer kan være lov og lurt. Men si hvor den kommer fra, og vis hva dere har gjort selv. # Hva har de bestemt?
5 # Skolens 3D-skriver er ødelagt på leveringsdagen. Hvem hadde den **beste planen**? # de som hadde en utgave som kunne lages i papp # de som hadde filen klar på pc-en|de som hadde bestilt en egen skriver|de som hadde tatt bilde av skjermen # Lag en reserveplan når noe avhenger av én maskin. # Hva kan du gjøre uten strøm?
5 # Klassen kan lage **én stor** eller **åtte små** prøver på den tiden dere har. Målet er å finne beste passform. Hva velger dere? # åtte små, bare av selve leddet # én stor, for da ser dere helheten|én stor, for den er mer imponerende|åtte store, og leverer for sent # Bare leddet er usikkert, og da er det bare leddet som trenger å prøves. # Hvilken del vet dere minst om?
5 # Et firma vil la en maskin **velge form** på stolene ut fra hva som selger. Hva er det viktigste et menneske fortsatt må ta stilling til? # hva stolen skal være god for, og for hvem # hvor mange stoler maskinen kan regne ut|hvilken farge skjermen skal ha|hvor fort programmet svarer # Salgstall sier noe om det som er solgt før. De sier lite om dem som ikke fant en stol som passet. # Hvem mangler i tallene?`,
  P: `1 # En liten prøve kan redde en hel plate. # Når filen ser riktig ut på skjermen, trengs ingen prøve.
1 # Er du usikker på hva plasten er, skal den ikke i laseren. # All gjennomsiktig plast kan laserskjæres.
2 # Et spor blir bredere enn tegnet, og en brikke blir smalere. # Laseren skjærer nøyaktig på streken uten å fjerne noe.
2 # Vektorer kan forstørres uten å bli uklare. # Et foto kan brukes direkte som skjærefil.
3 # En utskrift er svakest mellom lagene. # En 3D-utskrift er like sterk i alle retninger.
3 # Hver platetype trenger egne innstillinger. # Når laseren er stilt inn én gang, passer det til alt.
4 # Hånda kan være raskere enn maskinen. # Digitale maskiner sparer alltid tid.
4 # Filnavn med nummer og dato gjør arbeidet tryggere. # Den siste filen er alltid den beste.
5 # En nedlastet fil må ha kilde. # Alt som ligger gratis på nettet, kan leveres som ditt eget.
5 # Du trenger bare å prøve den delen du er usikker på. # Hele produktet må lages for å teste ett ledd.`,
  B: `1 # prøvestykke # liten bit som viser om innstillingene stemmer
1 # fil # tegningen maskinen leser
1 # laserkutter # maskin som brenner seg gjennom med lys
2 # snitt # stripen laseren brenner bort
2 # vektor # form lagret som linjer og kurver
2 # vlies # støtte som ligger bak stoffet under broderiet
3 # passform # hvor stramt to deler sitter i hverandre
3 # lagretning # hvilken vei trådene ligger i en utskrift
3 # støttemateriale # plast som holder oppe det som henger i lufta
4 # versjon # nummerert utgave av en fil
4 # arbeidsflyt # rekkefølgen fra tegning til ferdig ting
5 # reserveplan # det du gjør hvis maskinen svikter
5 # lisens # vilkårene for å bruke andres fil`,
  K: `1 # Sett arbeidsflyten i rekkefølge. # tegn med ekte mål|lag et prøvestykke|mål prøven|rett filen|lag den ferdige delen # # Når må du vite om målene stemmer?
2 # Sett stegene i digitalt broderi i rekkefølge. # forenkle tegningen til få former|gjør formene om til sting i programmet|spenn stoff og vlies i rammen|sy en prøve på restestoff|sy på det ferdige plagget # # Hva kan ikke tas bort når det er sydd?
3 # Du skal lage en ny knott til en skuff. Sett arbeidet i rekkefølge. # mål hullet og skruen|skisse formen|tegn den i 3D|skriv ut og prøv den|juster og skriv ut på nytt # # Hva må være kjent før du tegner?
4 # Fra det som er raskest å rette, til det som er dyrest å rette: # et mål i filen|en liten prøvelapp|en hel plate med deler|en ferdig limt og oljet boks # # Når har du brukt mest tid og materiale?`,
  Y: `1 # Flate deler skjæres med [laserkutter|3D-skriver]. Romlige deler lages med [3D-skriver|laserkutter]. #
2 # Stripen laseren brenner bort, heter [snitt|søm]. Derfor blir et spor [bredere|smalere] enn tegnet. #
3 # En utskrift er svakest [mellom|langs] lagene. En krok bør derfor skrives ut [liggende|stående]. #
4 # For mange sting gjør stoffet [stivt|mykt]. Et merke bør ha [få|mange] farger. #
5 # Bruker du andres fil, må du sjekke [lisensen|fargen] og oppgi [kilden|prisen]. #`,
  S: [{ n: [1, 4], sp: "Hvilken maskin passer best?", k: ["Laserkutter", "3D-skriver", "Broderimaskin"], hint: "Er det flatt, romlig eller på stoff?", t: `0 # 28 like navneskilt av finér
0 # delene til en modell i papp
0 # et mønster med hull i et tynt ark
0 # en puslebit i 4 mm tre
1 # en ny fot til en skrivebordslampe
1 # en ergonomisk knott
1 # et hjørne til en kasse med rare mål
2 # et merke på en caps
2 # navnet på en gymbag
2 # en blomst på en jeanslomme` }, { n: [3, 5], sp: "Skal dette tegnes større eller mindre enn det ferdige målet?", k: ["Større", "Mindre"], hint: "Fjerner laseren materiale fra delen, eller fra rommet rundt?", antall: 5, t: `0 # en brikke som skal fylle en ramme
0 # en tapp som skal passe i et hull
0 # et lokk som skal ligge oppå en boks
0 # en sirkel som skal ligge i en ring
1 # et spor til en plate
1 # et hull til en rund pinne
1 # åpningen i en ramme
1 # et hakk der to deler krysser` }],
  rask: `Mange flate, like deler # laserkutter # 3D-skriver|symaskin|loddebolt
Rund, romlig knott # 3D-skriver # laserkutter|vinylkutter|saks
Stripen som brennes bort # snitt # fals|søm|spor
Plate 4 mm, snitt 0,2 # 3,8 mm # 4,2 mm|4,0 mm|3,6 mm
Brikke 50 mm, snitt 0,2 # 50,2 mm # 49,8 mm|50,0 mm|52 mm
Svakest i en utskrift # mellom lagene # langs tråden|i midten|i fargen
Støtte bak broderi # vlies # voks|sparkel|lakk
Aldri i laseren # vinyl # papp|papir|ullfilt
Først etter tegningen # prøvestykke # olje|innlevering|maling
18 min per plate, 3 plater # 54 min # 21 min|36 min|63 min
Linjer og kurver i filen # vektor # foto|piksel|lydspor
Plan hvis noe svikter # reserveplan # versjon|kladd|lisens`
});

}
