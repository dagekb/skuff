/* Skolen: kunst og håndverk, 10. trinn, del 4: eget arbeid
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

/* ============================== 20. FORDYPNING ============================== */
const plan10b = (r, n) => { const u = r.av([5, 6, 7, 8, 10]), t = r.av([60, 90, 120]), p = r.av([10, 20, 25]), tot = u * t; if (tot * p % 100) return plan10b(r, n); return n < 4 ? { type: "tall", sp: `Dere har **${u} økter** på **${t} minutter**. **${p} %** av tida skal være reserve. Hvor mange minutter er det?`, svar: tot * p / 100, enhet: "minutter", losning: `${u} · ${t} = ${tall(tot)} minutter. ${p} % av det er **${tall(tot * p / 100)} minutter**. Legg reserven sent i planen, for det er der forsinkelsene samler seg.`, hint: "Finn all tida først." } : { type: "tall", sp: `Dere har **${u} økter** på **${t} minutter**. Hver økt går det **15 minutter** til å hente fram og rydde. I tillegg er **${p} %** av all tida reserve. Hvor mange minutter er igjen til selve arbeidet?`, svar: tot - 15 * u - tot * p / 100, enhet: "minutter", losning: `${u} · ${t} = ${tall(tot)}. Rydding: ${u} · 15 = ${15 * u}. Reserve: ${tall(tot * p / 100)}. ${tall(tot)} − ${15 * u} − ${tall(tot * p / 100)} = **${tall(tot - 15 * u - tot * p / 100)} minutter**. Mange planlegger med tid de ikke har.`, hint: "Trekk fra både rydding og reserve." }; };
const avheng = (r, n) => { const [ting, l, hv] = r.av([["en lampe i finér", ["mål pæra og velg sokkel", "lag prototype i papp", "sag delene i finér", "puss kantene", "olje og la tørke"], "Papputgaven må virke før du bruker dyrt materiale, og pussing må skje før olje."], ["en vevd veske", ["tegn vesken og regn ut mål", "sett opp renningen", "vev flaten", "klipp ned og fest trådene", "sy sammen sidene"], "Renningen bestemmer bredden, så målene må være klare først."], ["en serie på tre linosnitt", ["lag skisser i samme format", "overfør tegningen speilvendt", "skjær platene", "ta prøvetrykk", "trykk serien"], "Prøvetrykket viser hva som må skjæres mer, før du bruker det gode papiret."], ["en animasjon på tjue sekunder", ["skriv handlingen i tre setninger", "tegn bildemanus", "lag figurene", "ta bildene", "legg på lyd"], "Bildemanuset sier hvor mange bilder og hvilke figurer du trenger."], ["en dreid bolle med lokk", ["skisser form og mål", "drei bolle og lokk samme dag", "la dem tørke sammen", "råbrenn", "glaser og brenn igjen"], "Bolle og lokk må krympe likt, og derfor lages og tørkes de sammen."]]); return { type: "rekke", sp: `Fordypningen din er **${ting}**. Sett arbeidet i en rekkefølge der ingenting må gjøres om.`, svar: l, losning: hv, hint: "Hva må være ferdig før neste steg kan begynne?" }; };
lag({
  id: "kh10-fordypning", kap: "Eget arbeid", navn: "Fordyp deg", ikon: "10×", om: "Velg én teknikk eller uttrykksform, still et godt spørsmål, og lag en plan som tåler virkeligheten.",
  forklar: () => [
    { t: "Dette er året for å bli **god på noe**. Fordypning er å gjøre det samme mange ganger, men aldri helt likt. Først lærer du hvordan det gjøres. Så finner du ut hva du kan gjøre med det som ingen har vist deg." },
    { t: "Velg med tre spørsmål:\n1. Hva glemmer du tida av å holde på med?\n2. Hva har du verktøy, plass og hjelp til?\n3. Hva kan du ikke ennå, men nesten?\n\nSitter du fast, så velg teknikken først og motivet etterpå." },
    { t: "Gjør interessen om til et **spørsmål**. «Jeg vil jobbe med keramikk» er et tema. «Hvor tynn kan en kopp av denne leira bli før den sprekker?» er et spørsmål. Det forteller deg hva du skal gjøre på mandag." },
    { t: "Harriet Backer kom tilbake til det samme igjen og igjen: lys som faller inn i et rom. Hun brukte ofte lang tid på hvert bilde. Slik kan ett smalt tema romme et helt liv med maling.", f: F.kunstverk("blaatt_interior", { alt: "Harriet Backers maleri av en kvinne ved et vindu i et blått rom" }) },
    { t: "Lag en plan **bakfra**. Når skal det være ferdig? Hva må være tørt, brent eller levert før det? Tørking, brenning og lån av maskiner bestemmer mer enn du tror. Sett av reservetid, og skriv hva du kutter hvis det trengs." },
    { t: "Øv smart. Del teknikken i små biter, og øv på den **vanskeligste** biten for seg: bare kanten på bollen, bare hendene i tegningen, bare hjørnet i sømmen. Se på det du laget, bestem én ting å endre, og gjør det om igjen med en gang." },
    { t: "Midtveis kommer ofte en dag da alt ser dårlig ut. Det er vanlig: Øyet ditt er blitt flinkere enn hånda. Ta et bilde, legg arbeidet bort til neste økt, og be en annen si hva de ser. Så avgjør du om du retter, endrer planen eller starter på nytt." },
    { t: "**Prøv selv (45 minutter):** Velg teknikk, og skriv spørsmålet ditt i én setning. Lag så tre små prøver som kan gi et første svar. Til slutt lager du en plan bakfra med datoer.\n\n**Slik vet du at det virker:** En medelev kan lese spørsmålet og planen og si hva du skal gjøre neste gang, uten å spørre deg." }
  ],
  X: [[1, 1, 5, avheng], [1, 2, 5, plan10b]],
  T: `2 # Tegn den vanskeligste detaljen i fordypningen din i stor størrelse. # Bare detaljen er med|Den er minst tre ganger så stor som i virkeligheten|Du har skrevet hva som er vanskelig # Det du kan tegne stort, forstår du bedre.
4 # Lag en plan bakfra på ett ark. # Datoen for ferdig arbeid står til høyre|Tørking eller ventetid er merket|Reservetid er tegnet inn # Begynn med siste dag, og gå mot venstre. # # liggende`,
  Q: `1 # Hva er et godt **spørsmål** for en fordypning? # Hvor tynn kan koppen bli før den sprekker? # Er keramikk fint?|Hva er det beste i hele verden?|Kan jeg jobbe med leire på skolen i år? # Du kan finne svaret ved å lage noe. # Hvilket kan undersøkes med hendene?
1 # Hva kommer **først** i planen? # å finne ut hva du vil undersøke # å pynte innleveringen|å kjøpe det dyreste materialet|å skrive hva du lærte # Resten av planen følger av spørsmålet. # Hva styrer alt det andre?
1 # Hva betyr å planlegge **bakfra**? # å begynne med dagen det skal være ferdig # å skrive planen på baksiden av arket|å gjøre det siste steget først i verkstedet|å la en annen planlegge for deg # Da ser du når hvert steg senest må starte. # Hvilken dato er helt fast?
1 # Hva bør du øve **mest** på? # det du nesten får til # det du alltid har kunnet|det som er umulig for alle|det som krever minst # Rett over det du mestrer, lærer du raskest. # Hvor går grensen din nå?
1 # Hva trenger du ved siden av **interesse** når du velger teknikk? # verktøy, plass og noen som kan hjelpe # mange følgere|en kjent slektning|et ferdig svar # En god idé må også kunne gjøres på skolen. # Hva finnes i verkstedet?
2 # Hvilken plan har størst sjanse for å **sprekke**? # maling, tørking og levering samme dag # skisser i første økt og prøver i andre|to økter til søm og én i reserve|prøvetrykk før det gode papiret brukes # Tørking lar seg ikke skynde på. # Hvor er det ingen luft?
2 # Hva er vitsen med å øve på **én del** av teknikken? # Du kan rette én feil om gangen og rekker mange forsøk. # Du slipper å lage noe ferdig.|Du trenger aldri mer materiale.|Du blir ferdig før alle andre i klassen. # Tretti hjørner på en time lærer deg mer enn tre hele vesker. # Hvor mange forsøk rekker du?
2 # Et arbeid skal glaseres og brennes. Skolen brenner **hver andre fredag**. Hva må planen ta hensyn til? # leveringsfristen til ovnen og tida glasuren må tørke # hvilken dag du har gym|fargen på døra til ovnen|hvor mange som liker keramikk # Slike faste datoer skrives inn først. # Hva kan du ikke bestemme selv?
2 # Hvilken **avgrensning** gjør temaet «portrett» mulig å gå i dybden på? # blikket hos eldre, tegnet med kull # alle slags mennesker i alle teknikker|portretter fra hele verden gjennom tidene|noe med ansikter og kanskje kropper # Ett motiv og ett materiale gir plass til å bli god. # Hvilket forslag kan du begynne på i dag?
2 # Hva kjennetegner **interiørene** til Harriet Backer? # lys som faller inn gjennom vinduer i rolige rom # harde kontraster uten farger|store folkemengder på torg|tomme fjell sett ovenfra # Hun arbeidet med det samme emnet gjennom hele livet. # Hvor kommer lyset fra i bildet? # a:blaatt_interior
3 # Midtveis synes du at alt er **dårlig**. Hva er en god forklaring? # Du ser mer enn du gjorde før, også det som ikke stemmer. # Du har glemt alt du kunne.|Teknikken passer bare for voksne.|Alle andre er blitt mye bedre på kort tid. # Blikket utvikler seg ofte raskere enn hånda. # Hva har forandret seg: arbeidet eller øyet?
3 # Du får til formen, men **sømmen** blir skjev hver gang. Hva er den beste øvelsen? # sy rette linjer på restestoff # sy en ny hel jakke|velge et stoff som skjuler det|la en annen sy sømmen # Tegn strek på stoffet, og sy sakte. Prøv ti ganger før du går tilbake til plagget. # Hvilken bit er vanskelig?
3 # Prøvene viser at leira sprekker når veggen er under **3 mm**. Hva gjør du med det? # velger 4 mm og skriver hvorfor # håper det går bra i det ferdige arbeidet|bytter tema med en gang|sier at leira er dårlig # Du har fått et svar. En liten margin gjør det tryggere. # Hva er et klokt valg nær en grense?
3 # Hva er forskjellen på **øving** og **gjentakelse**? # Øving har et mål for hver runde og retter det som svikter. # Øving er kortere enn gjentakelse.|Gjentakelse er bare for nybegynnere.|Det er to ord for nøyaktig det samme. # Tegner du hundre hender uten å se etter feilen, blir den bare fastere. # Hva gjør at runde to blir bedre enn runde én?
3 # Hvorfor bør du se på **mestere** i teknikken du har valgt? # for å se hvilke grep de bruker # for å finne et arbeid å kopiere nøyaktig|for å gi opp i tide|for å slippe å lage skisser # Spør: Hvordan er dette gjort? Hva kan jeg prøve i mitt eget? # Hva kan du lære uten å kopiere?
4 # Du har to økter igjen. Arbeidet kan bli **stort og uferdig** eller **lite og gjennomført**. Hva er oftest klokest? # gjøre det mindre og godt # gjøre det større og håpe|levere bare ideen|bytte teknikk # Avgrensning er et valg du kan begrunne. Målet ditt avgjør. # Hva viser best det du har lært?
4 # Hvordan kan du best vise at du har **utviklet** deg i en teknikk? # legge første og siste forsøk side om side # si at du har jobbet hardt|vise bare det fineste arbeidet|regne ut hvor mange timer du brukte # Forskjellen er synlig for alle. Skriv hva som endret seg, og hva du gjorde for å få det til. # Hva kan andre se med egne øyne?
4 # Du har lært teknikken fra **filmer på nettet**. Alle arbeidene dine ligner på dem i filmene. Hva er neste steg? # endre én fast regel i oppskriften # finne en film med flere visninger|slutte å bruke teknikken|gjøre det samme litt raskere # Bytt materiale, størrelse eller formål. Da må du løse noe selv. # Hvor begynner ditt eget?
4 # To mål: «Jeg skal bli flink til å tegne» og «Jeg skal kunne tegne en hånd som holder noe, uten forlegg». Hvorfor er det andre **bedre**? # Du kan se om du har nådd det. # Det er lettere enn det første.|Det første er skrevet med færre ord.|Hender er viktigere enn alt annet. # Et mål du kan kontrollere, viser også hva du skal øve på. # Når er du ferdig?
4 # Hvilken risiko bør du planlegge for i et arbeid av **ullfilt og såpevann**? # at stykket krymper # at ulla ruster|at filten blir gjennomsiktig|at vannet farger veggen # Toving gjør stykket mindre. Lag en prøve, og mål før og etter. # Hva skjer med en ullgenser i varm vask?
5 # Undersøkelsen din ga **ingen** pene resultater, men et tydelig svar. Hva skal du vise fram? # prøvene og det de lærte deg # et pent bilde fra nettet|ingenting, for det gikk ikke|bare den ene som ble litt fin # Fordypning vurderes også på utforsking og begrunnede valg. # Hva fant du ut som andre kan bruke?
5 # Du vil kombinere **broderi og foto**. Hva er den beste grunnen til å gjøre det? # Tråden kan si noe bildet ikke sier. # To teknikker gir dobbelt så godt resultat.|Ingen andre har noen gang prøvd det.|Da slipper du å bli god i en av dem. # For eksempel kan sting følge minner over et ansikt eller en gate. # Hva legger den ene til den andre?
5 # Etter fire uker finner du et **bedre** spørsmål enn det du startet med. Hva gjør du? # skriver om planen og begrunner det # later som det nye alltid var planen|fortsetter med det gamle og sier ingenting|begynner på nytt uten å spare noe # Et nytt spørsmål er ofte et tegn på at du har lært. Se hva av det gamle du kan bruke. # Hva er mest ærlig og nyttig?
5 # Hvordan vet du at du har blitt **selvstendig** i en teknikk? # Du kan løse en ny oppgave uten oppskrift. # Du har alt verktøyet selv.|Du kan gjenta oppskriften helt nøyaktig.|Du trenger aldri mer å spørre noen. # Også mestere spør andre. Selvstendig betyr at du kan velge og begrunne. # Hva kan du gjøre når oppskriften ikke passer?`,
  P: `1 # Fordypning er å arbeide lenge med noe avgrenset. # Fordypning er å prøve flest mulig teknikker på kort tid.
1 # Et smalt tema kan gi mye å utforske. # Et smalt tema blir du fort ferdig med.
2 # Tørketid må stå i planen. # Tørking tar ikke tid i planen, for da jobber du ikke.
2 # Det lønner seg å øve på det som er vanskelig. # Du bør øve mest på det du kan best.
3 # Et svar kan være at noe ikke virker. # Prøver som sprekker, viser at du har mislyktes.
3 # Ferdigheter bygges av øving og tilbakemelding. # Noen er født til å tegne, og andre kan ikke lære det.
4 # Å gjøre arbeidet mindre kan være et godt valg. # Å avgrense er det samme som å gi opp.
4 # Mål bør kunne kontrolleres. # Et mål bør være så vidt at du ikke kan bomme.
5 # Spørsmålet ditt kan endre seg underveis. # Endrer du spørsmålet, må du begynne helt på nytt.
5 # To teknikker sammen må ha en grunn. # Jo flere teknikker, jo dypere arbeid.`,
  B: `1 # teknikk # en bestemt måte å arbeide på
1 # uttrykksform # måten noe blir fortalt på, som maleri eller film
1 # reservetid # tid som er satt av til det uventede
2 # avgrensning # å bestemme hva som ikke er med
2 # forlegg # det du ser på mens du arbeider
2 # frist # siste dag noe må være ferdig
3 # problemstilling # spørsmålet arbeidet skal svare på
3 # delferdighet # én liten del av noe du øver på
3 # referanse # andres verk du lærer av og viser til
4 # progresjon # utvikling steg for steg
4 # flaskehals # det steget som holder resten igjen
5 # egenart # det som gjør uttrykket ditt gjenkjennelig
5 # selvregulering # å styre egen læring og endre planen når det trengs`,
  K: `1 # Sett arbeidet i en fordypning i rekkefølge. # velg teknikk og spørsmål|lag små prøver|velg retning|lag det ferdige arbeidet|vis fram valgene # # Hva må du ha prøvd før du velger retning?
3 # Lag en plan bakfra. Sett stegene i rekkefølge. # skriv datoen for utstillingen|legg inn brenning og tørking|fordel arbeidsøktene på dagene som er igjen|sjekk om du rekker det, og kutt noe hvis ikke # # Hva er helt fast, og hva kan flyttes?
4 # Slik øver du på en vanskelig del. Sett det i rekkefølge. # finn biten som svikter|gjør den én gang sakte|se hva som ble feil|endre én ting|gjør den om igjen med en gang # # Når vet du hva du skal endre?`,
  Y: `1 # Å bestemme hva som ikke skal være med, heter [avgrensning|utstilling]. #
2 # En plan bakfra starter med [fristen|skissen]. Tid til det uventede heter [reservetid|fritid]. #
3 # Spørsmålet arbeidet skal svare på, er [problemstillingen|signaturen]. #
4 # Det steget som holder resten igjen, er en [flaskehals|referanse]. For keramikk er det ofte [brenningen|skissen]. #
5 # Når du styrer og endrer egen øving, heter det [selvregulering|selvportrett]. #`,
  S: [{ n: [1, 4], sp: "Tema eller spørsmål du kan undersøke?", k: ["Tema", "Spørsmål å undersøke"], hint: "Vet du hva du skal gjøre med hendene etter å ha lest det?", t: `0 # keramikk
0 # dyr i kunsten
0 # sømteknikker
0 # svart-hvitt-foto
0 # tre
1 # Hvor mye kan finér bøyes når den er våt?
1 # Hvor få streker trengs for at en hund kan kjennes igjen?
1 # Hvilken bunnfarge får blått til å lyse mest?
1 # Hva skjer med stemningen når lyset kommer nedenfra?
1 # Hvor tett må stingene stå for at sømmen tåler 5 kg?` }, { n: [2, 5], sp: "Hva kan flyttes i planen?", k: ["Ligger fast", "Kan flyttes"], hint: "Bestemmer du det selv?", t: `0 # dagen utstillingen åpner
0 # tida limet må stå i press
0 # brennedagen til skolens ovn
0 # dagen dere har fått låne laserkutteren
0 # hvor lenge oljemalingen må tørke
1 # om du tegner skissene hjemme eller på skolen
1 # rekkefølgen på to uavhengige prøver
1 # hvor mange ekstra varianter du lager
1 # når du skriver bildetekstene
1 # hvilken dag du ber om tilbakemelding` }],
  rask: `Siste dag # frist # referanse|forlegg|skisse
Tid til det uventede # reservetid # fritid|tørketid|friminutt
Å velge bort # avgrensning # utvidelse|gjentakelse|pynt
Steget som holder igjen # flaskehals # snarvei|delmål|reserve
6 økter på 90 min # 540 min # 96 min|450 min|600 min
10 % av 600 min # 60 min # 6 min|10 min|590 min
Plan fra slutten # bakfra # innenfra|ovenfra|skrått
Øv mest på # det vanskelige # det enkle|det ferdige|det pene
Malte lys i rom # Harriet Backer # Hine|Savio|Kleiva
Det du ser på og tegner # forlegg # frist|ramme|signatur
Én liten del av en teknikk # delferdighet # mesterverk|flaskehals|tema
Utvikling steg for steg # progresjon # projeksjon|proporsjon|produksjon`
});

/* ============================== 21. PROSESSBOK ============================== */
const NOTAT10 = [["en kopp som lekker", "Glasuren sprakk i bunnen. Neste gang: tynnere lag og prøve på en skål først.", ["Koppen ble ikke bra i det hele tatt.", "Jeg jobbet med koppen i dag også, og det var gøy.", "Læreren sa at det kan skje."]], ["en skjev hylle", "Hullene ble boret før målingen var sjekket. Neste gang: legg vinkel på begge sider.", ["Hylla ble skjev, og det var veldig kjedelig.", "Vi brukte mye tid på hylla.", "Hylla er laget av tre, og den er brun."]], ["et uklart trykk", "For mye farge fylte de tynne linjene. Neste gang: rull ut til det «hvisker» i fargen.", ["Trykket ble stygt, så jeg kastet det.", "Jeg liker egentlig ikke linosnitt så godt.", "Alle trykkene ble litt forskjellige."]], ["et portrett uten liv", "Øynene ser rett fram, og skyggen er like grå overalt. Neste gang: ett sterkt lys fra siden.", ["Portrettet ligner ikke helt på henne.", "Det er vanskelig å tegne ansikter.", "Jeg tegnet i to timer uten pause."]]];
const notat10 = (r, n) => { const [t, sv, g] = r.av(NOTAT10); return { type: "valg", sp: `Resultatet ble **${t}**. Hvilket notat hjelper deg mest neste gang?`, svar: sv, feil: g, losning: "Notatet sier **hva** som skjedde, **hvorfor**, og hva du vil gjøre annerledes. Følelser er lov, men de er ikke nok til å gjenta eller rette noe.", hint: "Hvilket av dem kan du handle etter om tre uker?" }; };
const valg10 = (r, n) => { const [v, sv, g, hv] = r.av([["Jeg valgte ull, ikke bomull", "fordi ull filter seg og holder formen", ["fordi ull er et fint ord", "fordi ulla lå øverst", "fordi alle velger ull"], "Grunnen er knyttet til en egenskap ved materialet."], ["Jeg gjorde bakgrunnen mørk", "for å få blikket til ansiktet", ["for å bruke opp malingen", "for det ble bare slik", "for mørkt er alltid best"], "Grunnen sier hva grepet skal gjøre med den som ser."], ["Jeg lot verktøysporene stå", "for å vise at det er laget for hånd", ["for sandpapiret var i et annet rom", "for det er forbudt å pusse", "for ingen legger merke til det"], "Et spor kan være et uttrykk når det er valgt."], ["Jeg gikk fra seks farger til to", "fordi formene ble tydeligere i prøven", ["fordi seks er et partall", "fordi farger er dyrt", "fordi jeg så det på nettet"], "Her viser grunnen til en prøve. Det er det sterkeste du kan ha."], ["Jeg gjorde hanken bredere", "fordi to testpersoner klemte fingrene", ["fordi bred er moderne", "fordi jeg hadde mer leire", "fordi det så litt rart ut"], "Grunnen kommer fra en test med brukere."]]); return { type: "valg", sp: `«**${v}** …» Hvilken fortsettelse er en god **begrunnelse**?`, svar: "… " + sv + ".", feil: g.map(x => "… " + x + "."), losning: `${hv}`, hint: "Hvilken grunn handler om materialet, virkningen, en prøve eller en bruker?" }; };
const plass10b = (r, n) => { const s = r.av([12, 16, 20, 24]), k = r.av([2, 3, 4]), b = r.av([[1, 2], [1, 4], [3, 4]]); const d = s * b[0] / b[1]; return { type: "tall", sp: `Portefølja har **${s} sider**. **${b[0]}/${b[1]}** av sidene skal vise prosessen, og hver av dem får **${k} bilder**. Hvor mange prosessbilder trenger du?`, svar: d * k, enhet: "bilder", losning: `${b[0]}/${b[1]} av ${s} er ${d} sider. ${d} · ${k} = **${d * k} bilder**. Ta bilder underveis, for du kan ikke fotografere en prøve som er kastet.`, hint: "Finn hvor mange sider det gjelder først." }; };
lag({
  id: "kh10-prosessbok", kap: "Eget arbeid", navn: "Prosessbok og portefølje", ikon: "s. 1–24", om: "Ta vare på skisser, prøver, feil og grunner, og velg ut det som viser hvordan du tenker.",
  forklar: () => [
    { t: "En **prosessbok** er et arbeidsverktøy, ikke en pen innlevering. Her er skisser, prøver, mål, spørsmål, utklipp og feil, i den rekkefølgen de skjedde. Når noen spør «hvorfor ble det slik?», finner du svaret der." },
    { t: "Skriv notater du kan **bruke**. Tre setninger etter hver økt er nok:\n- Dette skjedde: …\n- Jeg tror det skyldes: …\n- Neste gang: …\n\nSett dato på alt, og skriv mengder og tider." },
    { t: "**Prøvene** skal inn i boka, ikke i søpla. Lim inn stoffbiten med stingene, papiret med fargene og bildet av leira som sprakk. Skriv rett på arket. En prøve uten notat er bare en lapp.", f: rad([[F.stoffprove("lin", { b: 140 }), "lin, 2 mm sting"], [F.stoffprove("tovet", { b: 140 }), "tovet ull, krympet mye"]], 150) },
    { t: "En grunn er sterkest når den viser til noe **du har prøvd eller sett**. «Fordi det er fint» sier lite. «Fordi formen ble tydeligere i prøve 3» kan andre følge. Slik forsvarer du et valg uten å unnskylde deg." },
    { t: "Vis de **svingene** arbeidet tok. Da du byttet materiale, da en test gikk galt, da du oppdaget noe ved et uhell. Det er der den som leser, ser hvordan du tenker. Et arbeid uten en eneste feil i boka virker lite troverdig." },
    { t: "En **portefølje** er et utvalg for andre. Den kan være på papir eller digital. Velg arbeider som viser ulike sider av deg, og sett det sterkeste først og sist. Vis både helhet, detalj og prosess, og skriv korte tekster." },
    { t: "Bildene i portefølja må gi arbeidet en sjanse: dagslys fra siden, rolig bakgrunn, kameraet i vater og noe som viser størrelsen. Oppgi også hva andre har bidratt med, hvilke kilder du har brukt, og om KI er med noe sted." },
    { t: "**Prøv selv (40 minutter):** Finn et arbeid du er ferdig med. Lag ett oppslag på to sider: resultatet, tre bilder eller skisser fra veien dit, og to valg med grunn.\n\n**Slik vet du at det virker:** En som aldri har sett arbeidet, kan fortelle deg hva du endret underveis, og hvorfor." }
  ],
  X: [[1.3, 1, 5, notat10], [1.4, 2, 5, valg10], [.7, 2, 5, plass10b]],
  T: `2 # Tegn et oppslag til prosessboka om en ting du har laget. # Det er plass til resultat og prosess|Minst to notater er tegnet inn med linjer|Det er luft rundt bildene # Tegn bokser og linjer. Du trenger ikke å skrive teksten. # # liggende
4 # Tegn tre små kart over veien fra idé til resultat: én rett, én med omvei og én slik din egen gikk. # Alle har start og slutt|Den egne viser minst én sving|Svingen har et stikkord # Et kart over prosessen kan være selve forsiden i portefølja. # # liggende`,
  Q: `1 # Hvilken av disse **limer du inn** i prosessboka i stedet for å kaste den? # prøven der fargen fløt ut # emballasjen til limet|lappen med timeplanen|kvitteringen for lunsjen # Boka viser veien, ikke bare målet. # Hva skjedde før arbeidet var ferdig?
1 # Når bør du skrive i prosessboka? # rett etter hver økt # når alt er levert|bare når noe går bra|en gang i året # Da husker du mengder, tider og grunner. # Når husker du best?
1 # Hva er en **portefølje**? # et utvalg av arbeidene dine # alt papir du noen gang har brukt|en liste over verktøy|en bok om kjente kunstnere # Du velger det som viser best hva du kan og vil. # Er det alt, eller noe?
1 # Hvorfor setter du **dato** på skissene? # så rekkefølgen blir synlig # så de ser eldre ut|så ingen kan kopiere dem|så læreren vet når du har fri # Da kan du se utviklingen etterpå. # Hva vil du vite om et halvt år?
1 # Hva gjør du med en prøve som **sprakk**? # tar bilde og skriver hvorfor # kaster den og sier ingenting|limer den og viser den som hel|later som den var ferdig # Den forteller hva materialet ikke tåler. # Hva kan du lære av den?
2 # Hvilken setning kan du **bruke** om tre uker? # «To deler gul, én del blå, tørket mørkere.» # «Fargen ble ganske fin til slutt, synes jeg.»|«I dag jobbet jeg med farger i to timer.»|«Blandingen var litt vanskelig, men det gikk.» # Tall og det som skjedde, gjør at du kan gjenta det. # Hvilken er en oppskrift?
2 # Hva bør ligge ved siden av tingen når du fotograferer den til portefølja? # noe som viser størrelsen # så mange pyntegjenstander som mulig|et speil|en lampe som blender # En linjal, en hånd eller en stol gir målestokk. # Kan man se om koppen er stor eller liten?
2 # Hvilket **bakteppe** passer til et foto av en mørk vase? # en rolig, lys flate # et rutete teppe|en svart vegg|en hylle full av bøker # Da er omrisset tydelig. # Hva konkurrerer om blikket?
2 # Hva er mest nyttig å skrive om en **skisse du valgte bort**? # hva som ikke virket # at den er mislykket|hvilken blyant du brukte|at du ikke gadd # Grunnen viser hvordan du tenkte. # Hva fikk deg til å velge den andre?
2 # Hvor plasserer du det **sterkeste** arbeidet i portefølja? # først eller sist # midt inni|på baksiden|i et vedlegg # Det første gir forventninger, og det siste blir husket. # Hva husker du best fra en film?
3 # «Jeg valgte rødt fordi det er **fint**.» Hva mangler? # hva rødfargen gjør i arbeidet # et vanskeligere ord for rød|at læreren var enig|hva malingen kostet # For eksempel: «Rødt trekker blikket til hånda, som er det viktigste.» # Hvilken virkning har fargen?
3 # Hvorfor kan en **feil** gjøre portefølja sterkere? # Den viser hvordan du løste noe. # Den fyller opp siden.|Den gjør at leseren synes synd på deg.|Den beviser at oppgaven var for vanskelig. # Vis feilen, hva du trodde, og hva du gjorde. # Hva kommer etter feilen?
3 # Du skal begrunne at du brukte **bjørk** i en krakk. Hvilken grunn er best? # Den er hard og tåler slitasje. # Den vokser i Norge.|Den lå nærmest døra.|Den er hvit på utsiden når den vokser. # Grunnen peker på det krakken skal brukes til. # Hva skal tingen tåle?
3 # Fire elever har laget en skulptur sammen. Hva skriver **du** i din portefølje? # hva du bidro med, og hvem de andre er # at du laget den alene|bare navnet på den som var best|at ingen vet hvem som gjorde hva # Det er redelig, og det viser hva du kan. # Hva vil den som leser, vite om deg?
3 # Notatboka di har bare **bilder uten tekst**. Hva går tapt? # grunnene til valgene # fargene i arbeidet|formen på tingene|rekkefølgen på sidene # Et bilde viser hva du gjorde, men sjelden hvorfor. # Hva kan ikke kameraet se?
4 # Du har brukt **KI** til å få ideer til en logo og så tegnet den selv. Hva skriver du? # hva KI ga, og hva du endret # «Laget av meg» uten mer|«Laget av KI» uten mer|ingenting, for ideer er fri # Vis gjerne ledeteksten og skissene dine etterpå. # Hva må leseren vite for å forstå din del?
4 # Hvilket utvalg viser **bredden** din best? # en modell, et trykk og en fotoserie # fem nesten like tegninger av katter|det nyeste arbeidet i fem størrelser|tre bilder av samme vase # Vil du vise dybde, kan en serie være bedre. Målet bestemmer utvalget. # Hvilken har flest ulike uttrykk?
4 # Et valg fungerte, men du vet ikke **hvorfor**. Hva skriver du? # at du ikke vet, og hvordan du kan finne det ut # en grunn du finner på|at det var flaks og ikke betyr noe|ingenting om valget # «Kanskje er det kontrasten. Jeg kan prøve uten.» Det er et ærlig og godt notat. # Hva er sant?
4 # Portefølja er like lang til alle mottakere. Du søker nå et kurs i **møbelsnekring**. Hva bør du endre? # flytte trearbeidene fram og korte resten # legge til flere tegninger av blomster|fjerne alt om prosess|skrive større bokstaver # Tenk på hva den som leser, trenger for å vurdere deg. # Hva leter mottakeren etter?
4 # Hva er forskjellen på en **logg** og en **refleksjon**? # Loggen sier hva, refleksjonen sier hvorfor. # Loggen er digital, refleksjonen er på papir.|Loggen er for lærere, refleksjonen for elever.|Det er to ord for nøyaktig samme tekst. # Du trenger begge. Uten loggen har du ikke noe å tenke over. # Hvilken av dem forklarer?
5 # Du oppdager at prosessen ble **penere i boka** enn i virkeligheten. Hva gjør du? # skriver inn det som faktisk skjedde # lar det stå, for det ser bra ut|river ut alle sidene|gir skylda på noen andre # En ærlig prosess er mer nyttig for deg og mer troverdig for andre. # Hvem har nytte av boka?
5 # Noen sier: «Prosessboka tar tid fra **selve arbeidet**.» Hva er det beste svaret? # Tre setninger kan spare en hel økt. # Boka er viktigere enn arbeidet.|Da bør man skrive alt etterpå.|Arbeid uten bok er ikke lov. # Uten notater gjør du samme feil om igjen. Hold det kort. # Hva koster det å glemme?
5 # Du skal vise **ett** oppslag til en som bare har ett minutt. Hva tar du med? # resultatet, én vending og grunnen # alle skissene i liten størrelse|hele loggen fra første dag|bare et bilde uten tekst # Ett tydelig valg sier mer enn alt på en gang. # Hva skal den andre huske?
5 # To porteføljer: Den ene har ti **feilfrie** arbeider. Den andre har fem arbeider med tydelige forsøk og grunner. Hva kan den andre vise som den første ikke kan? # hvordan eleven løser problemer # hvor mange arbeider eleven har|hvor rent papiret er|hvilke arbeider som er dyrest # En skole eller arbeidsgiver vil ofte vite akkurat det. # Hva ser du bare når noe går galt?`,
  P: `1 # Prosessboka kan være rotete, men må kunne brukes. # Prosessboka må være pen og uten feil.
1 # Skriv kort og ofte. # Skriv alt på slutten, så blir det best.
2 # En prøve bør ha notat. # Prøver forklarer seg selv.
2 # Kildene skal med i portefølja. # Kilder trengs bare i skriftlige fag.
3 # En god grunn viser til en virkning, en prøve eller en bruker. # «Jeg liker det» er en full begrunnelse.
3 # I gruppearbeid forteller du hva du gjorde. # I gruppearbeid kan alle si at de gjorde alt.
4 # Utvalget bør passe til den som skal se det. # En portefølje skal være lik for alle mottakere.
4 # Det er greit å skrive at du ikke vet hvorfor. # Du bør finne på en grunn hvis du mangler en.
5 # En ærlig prosess er mer troverdig enn en perfekt. # Feil bør viskes ut før andre får se boka.
5 # Et kort utvalg kan si mer enn et langt. # Jo flere sider, jo bedre portefølje.`,
  B: `1 # prosessbok # bok der du samler skisser, prøver og tanker
1 # portefølje # utvalg av arbeider som viser hva du kan
1 # logg # kort notat om hva som skjedde
2 # oppslag # to sider som sees samtidig
2 # materialprøve # liten bit som viser hvordan et stoff oppfører seg
2 # bildetekst # kort tekst som hører til et bilde
3 # begrunnelse # forklaring på hvorfor du valgte noe
3 # vending # stedet der arbeidet tok en ny retning
3 # bidrag # den delen du selv har gjort
4 # refleksjon # å tenke over hva noe betyr, og hvorfor det skjedde
4 # redelighet # å være ærlig om hva som er ditt og andres
5 # utvalgskriterium # det du velger ut etter
5 # iterasjon # en ny runde der du forbedrer det forrige`,
  K: `2 # Sett notatet etter en økt i rekkefølge. # hva som skjedde|hva jeg tror det skyldes|hva jeg gjør neste gang # # Hva må du vite før du kan endre noe?
3 # Lag et oppslag i portefølja. Sett arbeidet i rekkefølge. # velg arbeidet|bestem hva oppslaget skal vise|finn bilder fra prosessen|skriv korte grunner|la en annen lese det # # Hva må være bestemt før du leter i bildene?
4 # Fotografer et arbeid til portefølja. Hva er en god rekkefølge? # tørk av støv og rydd bakgrunnen|sett arbeidet i lys fra siden|ta bilde av helheten|ta bilde av en detalj|sjekk skarpheten før du pakker bort # # Når oppdager du at bildet er uskarpt?`,
  Y: `1 # Et utvalg av arbeider til andre er en [portefølje|palett]. #
2 # Loggen sier [hva|hvor fint] som skjedde. Refleksjonen sier [hvorfor|når på dagen]. #
3 # Å oppgi hva andre har gjort, handler om [redelighet|rettvinkel]. #
4 # Stedet der arbeidet skifter retning, er en [vending|ramme]. Den bør være [synlig|skjult] i boka. #
5 # En ny og forbedret runde heter [iterasjon|imitasjon]. #`,
  S: [{ n: [1, 4], sp: "Kan du bruke notatet neste gang?", k: ["Nyttig", "Sier for lite"], hint: "Vet du hva du skal gjøre etter å ha lest det?", t: `0 # Limet trengte 40 minutter i tvinge.
0 # Sting på 3 mm holdt, 6 mm glapp.
0 # Skyggen ble bedre med blått i.
0 # Papp på 2 mm knakk i bretten. Riss først.
0 # Leira sprakk der hanken var festet uten slikker.
1 # Det gikk ganske bra i dag.
1 # Jeg var trøtt.
1 # Fargen ble rar.
1 # Vi jobbet videre med prosjektet.
1 # Hanken falt av.` }, { n: [2, 5], sp: "Prosessbok eller portefølje?", k: ["Prosessbok", "Portefølje"], hint: "Er det for deg underveis eller for andre etterpå?", t: `0 # alle de femten skissene, også de dårlige
0 # en stoffbit med flekk og notat
0 # handlelisten og målene til neste økt
0 # et spørsmål du vil stille læreren
0 # tre blandinger som ble feil
1 # fem utvalgte arbeider med korte tekster
1 # en forside med navn og kontakt på skolen
1 # et bilde av den ferdige lampen i dagslys
1 # et utvalg tilpasset et kurs du søker på
1 # det sterkeste arbeidet på første side` }],
  rask: `Skisser, prøver og feil # prosessbok # portefølje|katalog|ramme
Utvalg til andre # portefølje # logg|kladd|prøve
Sier hva som skjedde # logg # skisse|tittel|signatur
Sier hvorfor # refleksjon # logg|dato|liste
To sider sammen # oppslag # omslag|kolofon|register
Ny, forbedret runde # iterasjon # imitasjon|kopi|pause
Viser størrelsen på foto # linjal # filter|ramme|signatur
Det du selv har gjort # bidrag # sitat|kilde|lisens
Halvparten av 24 sider # 12 sider # 6 sider|48 sider|22 sider
3/4 av 16 sider # 12 sider # 4 sider|8 sider|13 sider
Tekst til et bilde # bildetekst # stikktittel|slagord|signatur
Skriv notater # etter hver økt # hvert år|aldri|ved levering`
});

/* ============================== 22. PRESENTERE ============================== */
const opp10 = (r, n) => { const [hvem, oy, navn] = r.av([["voksen", 160, "en **voksen**"], ["barn", 110, "et **barn**"], ["rullestol", 118, "en som sitter i **rullestol**"]]), a = r.av([100, 150, 200]), start = r.av([200, 220]), S0 = SIM.utstillingsrom.verdi, ok = []; for (let h = 80; h <= 230; h += 10) if (Math.abs(S0({ hoyde: h, avstand: a, hvem }).vinkel) <= 6) ok.push(h); const v = ok.reduce((x, y) => Math.abs(y - oy) < Math.abs(x - oy) ? y : x); return { type: "sim", sp: `Du henger et bilde for ${navn}, **${a} cm** unna. Flytt bildet så blikket går **rett fram**.`, sim: "utstillingsrom", start: { hoyde: start, avstand: a, hvem }, vis: ["hoyde"], maal: { vinkel: [-6, 6] }, riktige: { hoyde: v, avstand: a, hvem }, losning: `Midten av bildet bør være nær øyehøyden, her omtrent **${v} cm**. Skal alle kunne se godt, er en høyde midt imellom et kompromiss, eller du kan henge i flere høyder.`, hint: "Se på øyehøyden og på hva modellen sier om blikket." }; };
const heng10 = (r, n) => { const [k, b, m] = r.av([[3, 40, 40], [3, 50, 30], [4, 30, 36], [4, 40, 20], [5, 40, 20], [2, 60, 40]]), v = k * b + (k + 1) * m; return n < 4 ? { type: "tall", sp: `Veggen er **${v} cm** bred. Du skal henge opp **${k} bilder** som er **${b} cm** brede. Mellomrommene skal være like store, også ut mot kantene. Hvor stort blir hvert **mellomrom**?`, svar: m, enhet: "cm", losning: `Bildene tar ${k} · ${b} = ${k * b} cm. Igjen: ${v} − ${k * b} = ${v - k * b} cm. Det er ${k + 1} mellomrom: ${v - k * b} : ${k + 1} = **${m} cm**.`, hint: `Med ${k} bilder blir det ${k + 1} mellomrom.` } : (() => { const h = r.av([40, 50, 60, 80]), s = r.av([4, 5, 6]), midt = r.av([145, 150]); return { type: "tall", sp: `Midten av bildet skal være **${midt} cm** over gulvet. Bildet er **${h} cm** høyt, og snoren på baksiden når **${s} cm** under overkanten når den er stram. Hvor høyt over gulvet skal **kroken** sitte?`, svar: midt + h / 2 - s, enhet: "cm", losning: `Overkanten er ${midt} + ${h / 2} = ${midt + h / 2} cm over gulvet. Kroken sitter ${s} cm lavere: ${midt + h / 2} − ${s} = **${midt + h / 2 - s} cm**.`, hint: "Finn overkanten først. Den er en halv bildehøyde over midten." }; })(); };
const tale10 = (r, n) => { const m = r.av([2, 3, 4, 5]), o = r.av([100, 120, 130]), b = r.av([3, 4, 5, 6]); return r.sjanse(.5) ? { type: "tall", sp: `Du snakker rolig, omtrent **${o} ord** i minuttet, og har **${m} minutter**. Hvor mange ord kan manuset være på?`, svar: o * m, enhet: "ord", losning: `${o} · ${m} = **${o * m} ord**. Skriv litt færre, så får du tid til pauser og til å vise ting.`, hint: "Ord i minuttet ganger minutter." } : { type: "tall", sp: `Presentasjonen varer **${m} minutter**, og du viser **${b * m} bilder**. Hvor mange **sekunder** blir det per bilde?`, svar: 60 / b, enhet: "sekunder", losning: `${m} minutter er ${m * 60} sekunder. ${m * 60} : ${b * m} = **${tall(60 / b)} sekunder**. ${60 / b < 15 ? "Det er knapt. Velg færre bilder, så folk rekker å se." : "Det går an, men de viktigste bildene bør få lengre tid."}`, hint: "Gjør om til sekunder først." }; };
lag({
  id: "kh10-presentere", kap: "Eget arbeid", navn: "Vis fram arbeidet", ikon: "150 cm", om: "Heng opp, skriv en god merkelapp og snakk om valgene dine så andre forstår dem.",
  forklar: () => [
    { t: "Å vise fram er siste del av det skapende arbeidet. **Hvordan** noe vises, forandrer hva det er. En kopp på kjøkkenbenken er til å drikke av. Den samme koppen alene på en hvit sokkel er noe å se på." },
    { t: "Midten av et bilde henger ofte omtrent **150 cm** over gulvet. Da ser mange voksne nesten rett fram, og den som sitter eller er liten, slipper å bøye hodet så mye. La det være luft rundt hvert arbeid. Lyset skal treffe verket og ikke blende.", f: F.bilde("galleri", { navn: true }) },
    { t: "**Rekkefølgen** forteller. Hva ser folk fra døra? Hvilke to arbeider snakker sammen? Legg alt på gulvet først, og flytt til det stemmer. Det går mye fortere enn å flytte kroker." },
    { t: "**Merkelappen** har navn, tittel, år og teknikk, for eksempel: *Ti jakker ingen savnet*, 2026, brukte klær og ståltråd. Vil du si mer, skriv to eller tre setninger om hva du ville undersøke. Forklar aldri så mye at den som ser, ikke får noe å oppdage." },
    { t: "En muntlig presentasjon kan bygges slik:\n1. Vis arbeidet, og vær stille i fem sekunder.\n2. Hva ville du finne ut?\n3. Ett viktig valg, med prøven som avgjorde.\n4. Noe som ikke gikk, og hva du gjorde.\n5. Hva du ville gjort nå." },
    { t: "**Vis ting** i stedet for å fortelle om dem. Send prøven rundt, eller sett første og siste utgave side om side. Snakk til dem som sitter bakerst. Si gjerne «jeg vet ikke» når du ikke vet, og fortell hvordan du kunne funnet det ut." },
    { t: "Spørsmål er en gave, også de kritiske. Gjenta spørsmålet, tenk, og svar på det som ble spurt om. Du trenger ikke å forsvare alt. «Det har jeg ikke tenkt på. Hva ser du?» er et sterkt svar." },
    { t: "**Prøv selv (45 minutter):** Heng opp eller still ut ett arbeid i klasserommet. Mål høyden, rett lyset, og skriv en merkelapp på høyst 40 ord. Ta tida på en presentasjon på to minutter for én medelev.\n\n**Slik vet du at det virker:** Medeleven kan gjenta hva du ville undersøke, og nevne ett valg du tok." }
  ],
  I: [{ b: "galleri", n: [1, 2], sp: "Hva er delen med spørsmålstegnet i utstillingen?", d: `1 # merke # det som forteller tittel og teknikk # Merkelappen henger ved siden av verket, i lesehøyde.
1 # skulptur # det du kan gå rundt # En skulptur på sokkel trenger luft på alle sider.
2 # lys # det som må rettes så det ikke blender # En lyskaster skal peke på verket.` }],
  X: [[1.1, 1, 5, opp10], [1.1, 2, 5, heng10], [.8, 2, 4, tale10]],
  T: `2 # Tegn en vegg med fem arbeider av ulik størrelse. # Midten av arbeidene ligger på samme linje|Det er luft mellom alle|Du har merket hva folk ser først # Tegn midtlinjen svakt før du plasserer noe. # # liggende
4 # Tegn plan for et lite utstillingsrom sett ovenfra. # Inngangen er merket|Man kan gå rundt minst ett arbeid|Veien er minst 1,5 meter bred # Bruk målestokk 1:50, da er 2 cm på arket 1 m. # # liggende`,
  Q: `1 # Hva skal stå på en **merkelapp**? # navn, tittel, år og teknikk # bare prisen|hva alle skal føle|en liste over venner # Mer tekst kan henge et annet sted. # Hva vil du vite når du står foran et verk?
1 # Hva gjør du **før** du setter inn krokene? # prøver rekkefølgen på gulvet # maler veggen svart|holder åpningstale|setter opp prislapper # Det er lett å flytte ting som ligger. # Hvor kan du prøve uten hull i veggen?
1 # Hvorfor settes små skulpturer på en **sokkel**? # så de kommer opp i synshøyde # så de ser billigere ut|så ingen kan se baksiden|så de ikke trenger lys # Sokkelen gir også luft rundt verket. # Hvor er øynene dine når du står?
1 # Hvor lenge bør du vise arbeidet **før** du begynner å snakke? # noen sekunder # et kvarter|ikke i det hele tatt|til noen klager # Da får publikum se med egne øyne først. # Hva rekker de å oppdage?
1 # Hva sier du når du **ikke vet svaret** på et spørsmål? # «Det vet jeg ikke, men jeg kan undersøke det.» # noe du finner på, så ingen merker det|ingenting, og går videre til neste bilde|at spørsmålet er dumt # Det viser at du er ærlig og vil finne ut mer. # Hva er sant?
2 # Hvorfor henger midten av bildet ofte på omtrent **150 cm**? # Da passer det for mange, både stående og sittende. # Da henger det nærmest taket.|Da kan ingen ta på det.|Da ser bildet større ut på avstand. # En stående voksen har øynene rundt 160 cm, og en som sitter, rundt 120 cm. # Hvem skal kunne se?
2 # Lyskasteren gir **gjenskinn** i glasset. Hva gjør du? # endrer vinkelen på lampen # skrur lampen høyere opp i styrke|snur bildet mot veggen|setter opp et skilt # Lyset skal komme skrått ovenfra, så gjenskinnet går mot gulvet. # Hvor kommer lyset fra?
2 # Hva gjør det med en vanlig ting å stå **alene på en hvit sokkel**? # Vi ser på den som kunst. # Den blir lettere å bruke.|Den mister fargen.|Den ser billigere ut enn før. # Tomrommet og høyden sier: Se på dette. # Hva forteller plasseringen?
2 # Hvor bør en **viktig detalj** vises når 25 personer skal se? # på et stort bilde eller sendt rundt # på baksiden av arbeidet|på mobilen din|i lomma til noen spør # Alle må kunne se det du snakker om. # Hva ser den som sitter bakerst?
2 # Hvilken **åpning** fanger best? # «Hvor mange jakker blir glemt på skolen?» # «Ja, eh, jeg skal liksom snakke om noe.»|«Læreren sa at vi måtte gjøre dette.»|«Det ble ikke så bra, så ikke se så nøye.» # Et spørsmål gjør publikum nysgjerrige. Unnskyld ikke arbeidet før de har sett det. # Hva får deg til å lure?
3 # Merkelappen forklarer **alt** verket betyr, på 200 ord. Hva kan skje? # Folk leser i stedet for å se. # Folk ser verket dobbelt så lenge.|Verket blir vanskeligere å henge opp.|Kunstneren mister opphavsretten. # Gi en inngang, ikke en fasit. # Hva gjør øynene når det er mye tekst?
3 # To arbeider henger tett: et **stort rødt** maleri og en **liten blyanttegning**. Hva er problemet? # Tegningen drukner. # Maleriet mister fargen.|Begge blir like tydelige.|Tegningen må males rød. # Gi tegningen egen vegg eller mer luft. Smått kan også få folk til å gå nærmere. # Hvilken trekker blikket?
3 # Du viser prøven som **mislyktes**, før det ferdige arbeidet. Hva oppnår du? # Publikum forstår valget ditt. # Publikum mister lysten til å se mer.|Du slipper å vise det ferdige.|Du får dem til å tro at det var lett. # Forskjellen mellom de to blir selve poenget. # Hva lærer den som ser begge?
3 # En utstilling har tekst **midt på veggen, 200 cm** over gulvet, med små bokstaver. Hvem stenges ute? # barn og folk som sitter # bare folk uten billett|bare den som er høy|ingen, for alle kan strekke seg # Heng teksten lavere, og bruk god størrelse og kontrast. # Hvem kan ikke lese den?
3 # Læreren spør: «Hvorfor er kanten så ujevn?» Kanten er ujevn **med vilje**. Hva svarer du? # hva du ville at den skulle gi # at læreren tar feil|at du beklager og skal rette den|at alle kanter er ujevne # «Jeg ville vise at det er revet, ikke klippet.» Da forstår den som spør. # Hva er grunnen din?
4 # Fem arbeider skal henge på **én vegg**. Hvordan får du dem til å fortelle en utvikling? # i den rekkefølgen de ble laget # etter størrelsen på rammen|det peneste først og resten bak døra|så tett at de rører hverandre # Vis gjerne årstall eller nummer, så folk skjønner hvor de skal begynne. # Hva skal publikum lese når de går bortover?
4 # Du bygger en utstilling om **søppel** i et strøkent, hvitt rom. Hva kan rommet gjøre? # skape kontrast til innholdet # få søpla til å lukte mindre|gjøre temaet ugyldig|skjule hva det handler om # Det rene rommet gjør at vi ser på søpla på nytt. Det motsatte valget, en bakgård, gir noe annet. # Hva kjenner du når de to møtes?
4 # Noen i publikum sier at arbeidet er **meningsløst**. Hva er det beste neste steget? # spørre hva de ser # si at de ikke forstår kunst|ta ned arbeidet|le det bort og gå videre # Kanskje åpner det for en samtale. Du trenger ikke å bli enig. # Hvordan finner du ut hva som ligger bak?
4 # Du har **to minutter**, men stoff til ti. Hva velger du? # ett valg fortalt grundig # alt i dobbelt fart|bare innledningen|en liste over alt du hoppet over # Folk husker én god historie. Resten kan stå i prosessboka. # Hva skal de huske i morgen?
4 # Hvordan kan en **digital** utstilling gi noe den i salen ikke gir? # zoom og filmer fra prosessen # riktig størrelse og tyngde|følelsen av rommet|lukten av treverket # Bruk det digitale til det det er godt på, og oppgi alltid målene på arbeidet. # Hva kan en skjerm som en vegg ikke kan?
5 # Dere er **kuratorer** for klassens utstilling og har plass til halvparten. Hva er mest rettferdig? # regler alle kjenner på forhånd # de som roper høyest, får plass|bare arbeider av vennene deres|trekning uten å si hvorfor # For eksempel: Ett arbeid fra hver, valgt sammen med den som har laget det. # Når bør reglene være kjent?
5 # Et arbeid om et sårt tema skal vises på en åpen dag med **små barn**. Hva er en god løsning? # eget rom med skilt utenfor # stille det ut ved inngangen uten varsel|forby temaet på skolen|dekke det til hele dagen # Folk får velge, og verket får stå slik det er ment. # Hvordan kan begge hensyn få plass?
5 # Du har lært presentasjonen **utenat**, men den virker stiv. Hva hjelper mest? # kunne punktene, ikke hver setning # lese den opp fra arket|snakke fortere|legge til flere bilder å gjemme seg bak # Øv på begynnelsen og slutten, og snakk fritt ut fra tingene du viser. # Hva skjer når du glemmer ett ord?
5 # En annen skole vil vise bilder av skulpturen din i en **brosjyre**. Hva avklarer du? # navn, bruk og hvor lenge # hva papiret veier|om de liker den godt nok|hvem som skriver ut brosjyren # Du har opphavsretten og kan si ja på dine vilkår. # Hva bestemmer den som har laget verket?`,
  P: `1 # Luft rundt et arbeid hjelper blikket. # Jo tettere arbeidene henger, jo bedre.
1 # Å vise prøver er en god måte å forklare valg på. # Prøver skal gjemmes når du presenterer.
2 # Midten av bildet er et bedre mål enn overkanten når du henger opp. # Alle bilder må ha overkanten i samme høyde.
2 # Lyset må sjekkes der publikum står. # Er lyset fint fra stigen, er det fint for alle.
3 # En kort tekst kan åpne for egne tanker. # En god merkelapp gir fasiten på verket.
3 # Du kan svare «det vet jeg ikke». # Du må ha svar på alt, ellers har du ikke forstått ditt eget arbeid.
4 # Rekkefølgen på arbeidene forteller noe. # Det spiller ingen rolle hva som henger ved siden av hva.
4 # Ett grundig eksempel er bedre enn ti korte. # Få med alt du har gjort, uansett hvor lite tid du har.
5 # Den som velger ut, bør si hvordan det er gjort. # Et utvalg trenger ingen forklaring.
5 # Publikum kan se noe du ikke tenkte på. # Bare kunstneren vet hva verket betyr.`,
  B: `1 # merkelapp # liten tekst med navn, tittel, år og teknikk
1 # sokkel # underlag som løfter en skulptur
1 # publikum # de som ser eller hører
2 # øyehøyde # avstanden fra gulvet til øynene
2 # montering # å sette opp eller henge opp arbeider
2 # gjenskinn # lys som speiles i en blank flate
3 # kurator # den som velger ut og setter sammen en utstilling
3 # passepartout # kartong med åpning mellom bilde og ramme
3 # blikkfang # det folk ser først
4 # utstillingskonsept # ideen som binder arbeidene sammen
4 # katalog # hefte eller nettside om en utstilling
5 # formidling # å hjelpe andre til å forstå og oppleve noe
5 # resepsjon # hvordan et verk blir tatt imot`,
  K: `1 # Sett opphengingen i rekkefølge. # legg arbeidene på gulvet|mål høyden|sett inn krokene|heng opp|rett lyset # # Når er det lettest å ombestemme seg?
2 # Bygg en kort presentasjon. Sett delene i rekkefølge. # vis arbeidet i stillhet|si hva du ville finne ut|fortell om ett viktig valg|si hva du ville gjort nå|ta imot spørsmål # # Hva må publikum se før du forklarer?
4 # Dere lager en utstilling sammen. Hva er en god rekkefølge? # finn ideen som binder arbeidene sammen|velg arbeider|tegn plan over rommet|monter|gå gjennom som om dere var publikum # # Hva må utvalget bygge på?`,
  Y: `1 # Skulpturen står på en [sokkel|merkelapp]. Teksten ved siden av er en [merkelapp|sokkel]. #
2 # Midten av bildet henger ofte omtrent [150|80] cm over gulvet. #
3 # Den som velger ut arbeidene til en utstilling, er en [kurator|kopist]. #
4 # Ideen som binder arbeidene sammen, er utstillingens [konsept|krok]. #
5 # Å hjelpe andre til å forstå et verk heter [formidling|fordunkling]. Den bør gi [en inngang|en fasit]. #`,
  S: [{ n: [1, 4], sp: "Hører dette til på merkelappen eller i samtalen?", k: ["Merkelapp", "Samtale"], hint: "Merkelappen har korte fakta.", t: `0 # tittelen
0 # året det ble laget
0 # olje på lerret
0 # navnet på den som har laget det
0 # målene, 40 · 60 cm
1 # hvorfor du byttet teknikk halvveis
1 # hva du ville gjort annerledes
1 # hvordan prøve nummer tre sprakk
1 # hva publikum tenker på
1 # hva du vil prøve neste gang` }, { n: [2, 5], sp: "Hjelper dette publikum eller stenger det noen ute?", k: ["Hjelper", "Stenger ute"], hint: "Tenk på den som sitter, ser dårlig eller ikke hører.", t: `0 # Tekst med store bokstaver og god kontrast
0 # En modell man kan ta på
0 # Film med undertekst
0 # Bred vei mellom sokler
0 # En stol å hvile på
1 # Grå tekst på grå vegg
1 # Alle merkelapper i gulvhøyde
1 # Lydguide uten tekst
1 # En trapp som eneste vei inn
1 # Sokler så høye at bare voksne ser` }],
  rask: `Velger ut til utstilling # kurator # kopist|kritiker|modell
Skulpturen står på # sokkel # ramme|krok|staffeli
Navn, tittel, år, teknikk # merkelapp # katalog|kvittering|program
Vanlig midthøyde # 150 cm # 80 cm|220 cm|15 cm
3 bilder gir … mellomrom # 4 # 2|3|6
120 ord/min i 3 min # 360 ord # 40 ord|123 ord|240 ord
Prøv rekkefølgen på # gulvet # taket|telefonen|baksiden
Lys som speiles i glass # gjenskinn # slagskygge|halvtone|kontur
Kartong rundt bildet # passepartout # sokkel|sjablong|relieff
Første du gjør # vis arbeidet # unnskyld deg|del ut ark|slå av lyset
Hefte om utstillingen # katalog # logg|sokkel|kravliste
20 bilder på 5 min # 15 s per bilde # 4 s per bilde|25 s per bilde|100 s per bilde`
});

/* ============================== 23. VURDERE ============================== */
const vekt10 = (r, n) => { const K = r.trekk(["funksjon", "holdbarhet", "uttrykk", "pris", "miljø"], 3), v = r.av([[3, 2, 1], [2, 2, 1], [3, 1, 1], [2, 1, 2]]), P = () => K.map(() => r.hel(1, 5)); let a, b, sa, sb; do { a = P(); b = P(); sa = a.reduce((s, x, i) => s + x * v[i], 0); sb = b.reduce((s, x, i) => s + x * v[i], 0); } while (sa === sb || Math.abs(sa - sb) < 2 || a.join() === b.join()); const tab = `${K.map((k, i) => `**${stor1(k)}** (vekt ${v[i]}): A får ${a[i]}, B får ${b[i]}`).join("\n")}`; return n < 4 ? { type: "tall", sp: `To forslag er gitt poeng fra 1 til 5. Poengene ganges med vekten.\n${tab}\n\nHvor mange poeng får **forslag A** til sammen?`, svar: sa, enhet: "poeng", losning: `${a.map((x, i) => `${x} · ${v[i]}`).join(" + ")} = **${sa}**. Forslag B får ${sb}. Vekten sier hva som betyr mest, og den må bestemmes før dere gir poeng.`, hint: "Gang hvert tall med vekten, og legg sammen." } : { type: "valg", sp: `To forslag er gitt poeng fra 1 til 5. Poengene ganges med vekten.\n${tab}\n\nHvilket forslag kommer best ut, og med hvor mye?`, svar: `${sa > sb ? "A" : "B"} med ${Math.abs(sa - sb)} poeng`, feil: [`${sa > sb ? "B" : "A"} med ${Math.abs(sa - sb)} poeng`, `${sa > sb ? "A" : "B"} med ${Math.abs(sa - sb) + 3} poeng`, "De står helt likt"], losning: `A: ${a.map((x, i) => `${x} · ${v[i]}`).join(" + ")} = ${sa}. B: ${b.map((x, i) => `${x} · ${v[i]}`).join(" + ")} = ${sb}. Er forskjellen liten, bør dere teste mer før dere velger.`, hint: "Regn ut summen for hvert forslag." }; };
const test10 = (r, n) => { const a = r.av([10, 20, 25, 40, 50]), p = r.av([20, 40, 60, 80]), k = a * p / 100, m = r.av([70, 75, 85, 90]); return n < 4 ? { type: "tall", sp: `**${a}** personer prøvde produktet. **${k}** klarte oppgaven uten hjelp. Hvor mange prosent er det?`, svar: p, enhet: "%", losning: `${k} : ${a} · 100 = **${p} %**. Noter også **hvor** de andre stoppet. Det er der forbedringen ligger.`, hint: "Del dem som klarte det, på alle." } : { type: "tall", sp: `Kravet er at minst **${m} %** klarer oppgaven uten hjelp. **${a}** personer skal prøve. Hvor mange må klare det?`, svar: Math.ceil(a * m / 100 - 1e-9), enhet: "personer", losning: `${m} % av ${a} er ${Math.abs(a * m / 100 - Math.round(a * m / 100)) < 1e-6 ? `**${Math.round(a * m / 100)}**` : `${tall(runde(a * m / 100, 1))}, og du må runde opp til **${Math.ceil(a * m / 100)}**`}. Bestem kravet før testen, ellers er det lett å flytte målet etterpå.`, hint: "Du kan ikke ha en del av et menneske. Rund opp." }; };
const kritq = (r, n) => { const [ting, sv, g, hv] = r.av([["en krakk", "Den skal ikke vippe med 80 kg på kanten.", ["Den skal være ganske solid.", "Den skal se bra ut for de fleste.", "Den skal være god."], "Du kan sette på vekten og se."], ["en regnjakke", "Den er tørr inni etter ti minutter i dusjen.", ["Den er fin i regn.", "Den tåler litt vann.", "Den virker ordentlig."], "Testen gir ja eller nei."], ["en plakat", "Fem av seks husker datoen etter tre sekunder.", ["Den er lett å like.", "Den er tydelig nok.", "Den har passe mye tekst."], "Du kan telle hvem som husker."], ["en veske", "Hanken holder 6 kg i ett døgn.", ["Hanken er kraftig.", "Hanken kjennes trygg ut.", "Hanken er sydd godt."], "Heng opp vekten, og se neste dag."]]); return { type: "valg", sp: `Du skal vurdere **${ting}**. Hvilket kriterium kan **måles**?`, svar: sv, feil: g, losning: `${hv} De andre er meninger som kan være riktige, men to personer kan svare ulikt.`, hint: "Hvilket av dem kan to personer teste og få samme svar?" }; };
lag({
  id: "kh10-vurdere", kap: "Eget arbeid", navn: "Vurder med grunner", ikon: "A/B", om: "Bruk kriterier, tester og gode spørsmål til å vurdere form, funksjon og uttrykk hos deg selv og andre.",
  forklar: () => [
    { t: "«Fint!» er hyggelig, men hjelper lite. Å vurdere er å sammenligne arbeidet med **noe**: et mål, et krav eller en virkning du ville ha. Kall det kriterier. Bestem dem før du begynner, så flytter du ikke målet etterpå." },
    { t: "Tre spørsmål dekker det meste av design og håndverk:\n- **Holdbarhet:** Hvor lenge varer det, og kan det repareres?\n- **Funksjon:** Løser det oppgaven for dem som skal bruke det?\n- **Estetisk uttrykk:** Hva gjør form, farge og overflate med den som ser?\n\nDe kan dra i hver sin retning. Da må du velge og si hvorfor." },
    { t: "Denne stolen fra 1850-årene er satt sammen av få deler av dampbøyd tre. Den er lett, og den lange buen er enkel å kjenne igjen. Det går an å si **hvorfor** noe er god design uten å si at alle må like det.", f: F.kunstverk("thonet", { alt: "Stol av bøyd tre med flettet sete, laget av Michael Thonet" }) },
    { t: "Noen krav kan **måles**: vekt, tid, antall som klarte det. Andre må **beskrives**: rolig, trangt, lekent. Begge deler er gyldige. Når du beskriver, pek på det du ser: «De skrå linjene gjør at det virker som om figuren faller.»" },
    { t: "Når flere forslag skal sammenlignes, kan dere gi poeng fra 1 til 5 og gange med en **vekt**. Tallene bestemmer ikke for dere, men de viser hva dere er uenige om. Prøv å endre vekten. Vinner et annet forslag da, er valget usikkert." },
    { t: "God tilbakemelding:\n1. **Si hva du ser.** «Blikket går rett til hånda.»\n2. **Spør.** «Er det meningen at bakgrunnen er så mørk?»\n3. **Foreslå én ting** som kan prøves på fem minutter.\n\nSnakk om arbeidet, ikke om personen. Den som har laget det, bestemmer." },
    { t: "Du er den som skal vurdere **deg selv** oftest. Snu bildet opp ned, se det i et speil eller gå fem meter bort. La en ukjent prøve tingen mens du er stille. Skriv én ting som virker, én som ikke gjør det, og hva du gjør med den." },
    { t: "**Prøv selv (30 minutter):** Lag fire kriterier for noe du har laget: to som kan måles, og to som må beskrives. La to personer vurdere arbeidet hver for seg.\n\n**Slik vet du at det virker:** De to kommer omtrent til samme svar på de to første og kan peke på noe i arbeidet når de svarer på de to siste." }
  ],
  X: [[1.2, 2, 5, vekt10], [1, 1, 5, kritq], [.9, 2, 5, test10]],
  T: `2 # Tegn en ting du bruker hver dag, med tre piler: én til noe som virker, og to til noe som kan bli bedre. # Tingen kan kjennes igjen|Pilene peker på bestemte steder|Hvert punkt har noen få ord # Vær konkret: «hanken er for smal», ikke «dårlig».
5 # Tegn en vurderingsskala uten tall for et kriterium du velger selv. # Skalaen har minst fire steg|En annen skjønner hva som er lite og mye|Kriteriet er skrevet på arket # Den kan være tegnet: en stol som velter mer og mer, eller et ansikt som blir roligere. # # liggende`,
  Q: `1 # Hva er et **kriterium**? # det du vurderer etter # en karakter|en feil i arbeidet|et råd fra en venn # For eksempel: Kan den vaskes i maskin? # Hva sammenligner du arbeidet med?
1 # Når bør kriteriene være bestemt? # før du vurderer # etter at vinneren er kåret|når noen protesterer|de trengs ikke # Ellers er det lett å velge dem som passer til svaret. # Når er det mest rettferdig?
1 # Hvilken tilbakemelding kan **brukes**? # «Teksten er vanskelig å lese på avstand.» # «Kjempebra jobbet, stå på!»|«Jeg vet ikke helt, men det er noe rart.»|«Det er mye bedre enn mitt.» # Du vet hvor problemet er, og kan rette det. # Hva ville du gjort etter hver av dem?
1 # Hva handler **funksjon** om? # om det løser oppgaven det er laget for # om det er dyrt|om det er gammelt|om det har fine farger # En fin saks som ikke klipper, har dårlig funksjon. # Hva skal tingen brukes til?
1 # Hvem **bestemmer** hva du gjør med en tilbakemelding? # du som har laget arbeidet # den som snakker høyest|den som kom først|alle må stemme over det # Lytt, noter, og velg. # Hvem er arbeidet sitt?
2 # Hva er en styrke ved denne **stolen** når du vurderer holdbarhet? # En ødelagt del kan byttes. # Den er støpt i ett stykke.|Den er laget av papp og lim.|Den kan bare brukes én gang. # Når få deler er satt sammen, kan én byttes uten at resten kastes. # Hvordan er den satt sammen? # a:thonet
2 # Hva er forskjellen på en **mening** og en **vurdering**? # Vurderingen har grunner som andre kan undersøke. # Meningen er alltid feil.|Vurderingen er alltid positiv.|Meningen er skrevet, vurderingen er muntlig. # «Jeg liker den» er en mening. «Den er lett å gripe fordi hanken er bred» kan diskuteres. # Hva kan andre undersøke?
2 # Hvorfor er du **stille** når noen prøver prototypen din? # Da ser du hva de gjør uten hjelp, og hvor de stopper. # Da blir de fortere ferdige.|Da tror de at den er dyr.|Da slipper du å skrive notater. # Hjelper du dem, tester du forklaringen din og ikke tingen. # Hvem skal hjelpe dem når de har kjøpt den?
2 # Hvilket triks viser om et portrett er **skjevt**? # å se det i et speil # å male det i flere farger|å se på det enda nærmere|å tegne en ramme rundt # Speilet gjør bildet nytt, så øyet oppdager feil det er blitt vant til. # Hvordan kan du se det på nytt?
2 # «Bakgrunnen er for mørk.» Hvordan gjør du dette til et bedre **innspill**? # si hva mørket gjør med ansiktet # si det en gang til, litt høyere|bytte ut «mørk» med «dårlig»|si at alle er enige med deg # «Ansiktet forsvinner fordi bakgrunnen er like mørk.» Da er grunnen med. # Hva er følgen av at den er mørk?
3 # En sykkelhjelm er **trygg, men ingen liker å ha den på**. Hva viser det? # Uttrykket er en del av funksjonen når folk må ville bruke den. # Trygghet er uviktig i design.|Upraktiske ting er alltid best.|Hjelmer kan ikke bli finere. # En hjelm som henger i garasjen, beskytter ingen. # Hva må til for at den virker?
3 # Alle fem i vennegjengen **elsker** produktet. Hvorfor bør du teste mer? # Venner er snille og ligner på deg. # Fem er alltid for mange.|Venner har ikke lov til å teste.|De har brukt det for lite. # Finn noen i målgruppen som ikke kjenner deg. # Hvem svarer ærligst?
3 # Hvilket spørsmål **leder** den som svarer? # «Er ikke denne mye bedre enn den gamle?» # «Hva tenkte du da du stoppet her?»|«Hva ville du endret først?»|«Hvordan ville du brukt denne?» # Spørsmålet har svaret inni seg. # Hvilket kan nesten bare besvares med ja?
3 # Et teppe får høy poengsum på alt unntatt **«kan vaskes»**. Det skal ligge i en barnehage. Hva betyr det? # Ett krav kan felle hele forslaget. # Poengsummen er høy nok uansett.|Kravet bør fjernes stille.|Barnehager trenger ikke tepper. # Noen krav er absolutte. De bør sjekkes før dere gir poeng. # Hva skjer hver dag i en barnehage?
3 # Du skal vurdere et **ekspressivt** maleri. Hvilket kriterium passer dårligst? # at alle mål er riktige # at fargene støtter følelsen|at strekene har energi|at bildet har et tyngdepunkt # Kriteriene må passe til det arbeidet vil. # Hva prøver kunstneren å få til?
4 # To kriterier drar i hver sin retning: Lampen skal være **billig** og **vare lenge**. Hva gjør du? # bestemmer hva som veier mest # later som de sier det samme|stryker begge|velger det som er lettest å oppnå # Regn også på pris per år. En dyrere lampe kan bli billigst. # Hva betyr mest for den som skal bruke den?
4 # Når dere **endrer vekten litt**, vinner et annet forslag. Hva forteller det? # Forslagene er nesten like gode. # Poeng er alltid ubrukelig.|Noen har jukset med tallene.|Det første forslaget var feil. # Test det som skiller dem, før dere bestemmer. # Hvor sikkert er svaret?
4 # En **kritiker** kaller utstillingen «overflatisk» uten eksempler. Hva mangler? # noe å peke på # et finere ord|et antall stjerner|kunstnerens alder # En god anmeldelse beskriver, tolker og begrunner. Da kan leseren være uenig. # Hvordan kan du sjekke om det stemmer?
4 # Du vurderer eget arbeid og finner bare **feil**. Hva bør du gjøre? # gå tilbake til kriteriene dine # kaste arbeidet|slutte å vurdere|spørre om noen vil si noe pent # Kriteriene viser også hva du har fått til. Skriv minst én ting som virker, og bruk den videre. # Hva skulle arbeidet egentlig klare?
4 # Hva er den **svakeste** grunnen til å si at en stol er god design? # Den er tegnet av en kjent person. # Den kan repareres.|Den passer til ryggen til mange.|Den bruker lite materiale. # Navnet sier ingenting om hvordan stolen er. # Hvilken grunn handler ikke om stolen?
5 # Klassen skal gi priser for «**beste** arbeid». Hvordan kan vurderingen bli mer rettferdig? # åpne kriterier og flere som vurderer # hemmelige regler|én dommer som er i godt humør|flest «liker» på nettet # Vurder først hver for dere, og sammenlign etterpå. # Hva gjør at folk kan stole på resultatet?
5 # Et arbeid **bryter** oppgaven, men er det sterkeste i rommet. Hva er en god vurdering? # si begge deler tydelig # la være å nevne bruddet|si at det er dårlig|gi det førsteplass uten forklaring # «Du svarte ikke på oppgaven, og du fant noe viktig.» Begge deler er nyttig å vite. # Må du velge mellom de to?
5 # To dommere gir **2 og 5** poeng for samme uttrykk. Hva er det nyttigste neste steget? # la dem peke på hva de så # bruke 3,5 og gå videre|bytte ut den ene|slette kriteriet # Uenigheten kan avsløre at kriteriet er uklart, eller at verket åpner for flere tolkninger. # Hva ligger bak tallene?
5 # Kan man si at et kunstverk er **godt** uten å like det? # ja, når man kan begrunne hva det får til # nei, godt og likt er samme ting|nei, bare kunstneren kan si det|ja, dersom det er dyrt nok # Du kan se at et verk er gjennomført og sterkt, og likevel ikke ville ha det på veggen. # Hva er forskjellen på smak og vurdering?`,
  P: `1 # En vurdering trenger kriterier. # En vurdering er bare hva du liker.
1 # Tilbakemelding handler om arbeidet. # Tilbakemelding handler om hvor flink personen er.
2 # Noen krav kan måles, andre må beskrives. # Bare det som kan måles, kan vurderes.
2 # En stille test sier mer enn en forklaring. # Du bør hjelpe testpersonen så testen går bra.
3 # Utseende kan påvirke om noe blir brukt. # Utseende har ingenting med funksjon å gjøre.
3 # Kriteriene må passe til målet med arbeidet. # De samme kriteriene passer til all kunst og design.
4 # En vekt viser hva dere mener er viktigst. # Poeng gir et svar uten at noen har valgt noe.
4 # Kritikk kan være ærlig og vennlig. # Ærlig kritikk må såre litt for å virke.
5 # Uenighet kan gjøre vurderingen bedre. # Er to uenige, har den ene misforstått.
5 # Du kan begrunne at noe er godt uten å like det selv. # Alt er smak, så ingenting kan begrunnes.`,
  B: `1 # kriterium # det noe blir vurdert etter
1 # funksjon # hvor godt noe løser oppgaven sin
1 # holdbarhet # hvor lenge noe varer
2 # estetisk # som har med uttrykk og sansing å gjøre
2 # egenvurdering # å vurdere sitt eget arbeid
2 # målgruppe # de noe er laget for
3 # objektiv # uavhengig av hvem som måler
3 # subjektiv # avhengig av hvem som opplever det
3 # brukertest # å se på mens noen prøver tingen
4 # vekting # å la noen kriterier telle mer enn andre
4 # kompromiss # løsning der flere hensyn får noe hver
5 # anmeldelse # begrunnet vurdering av et verk, skrevet for andre
5 # bekreftelsesfelle # å bare legge merke til det som passer med det du alt tror`,
  K: `1 # Gi en god tilbakemelding. Sett delene i rekkefølge. # si hva du ser|si hva som virker|still et spørsmål|foreslå én ting å prøve # # Hva må den andre vite at du har sett?
3 # Dere skal velge mellom tre forslag. Hva er en god rekkefølge? # bestem kriteriene|bestem vekten|test forslagene|gi poeng hver for dere|snakk om forskjellene # # Hva må være klart før dere ser resultatene?
4 # Du skal skrive en kort anmeldelse av en utstilling. Hva er en god rekkefølge? # beskriv hva som vises|forklar hvordan det er gjort|tolk hva det kan bety|vurder hvor godt det lykkes, med grunner # # Hva må leseren vite før du dømmer?`,
  Y: `1 # Det du vurderer etter, heter et [kriterium|konsept]. #
2 # Hvor lenge noe varer, er [holdbarhet|funksjon]. Om det løser oppgaven, er [funksjon|holdbarhet]. #
3 # Vekten på 2,4 kg er [objektiv|subjektiv]. At den kjennes tung, er [subjektivt|objektivt]. #
4 # Å la noen kriterier telle mer heter [vekting|måling]. #
5 # En begrunnet vurdering skrevet for andre er en [anmeldelse|annonse]. #`,
  S: [{ n: [1, 4], sp: "Kan dette måles, eller må det beskrives?", k: ["Måles", "Beskrives"], hint: "Får to personer samme svar?", t: `0 # Stolen veier 3,2 kg.
0 # Sju av ti fant knappen.
0 # Sømmen holdt 5 kg.
0 # Teppet krympet 3 cm i vask.
0 # Døra er 86 cm bred.
1 # Rommet kjennes trygt.
1 # Mønsteret er lekent.
1 # Figuren virker ensom.
1 # Formen er elegant.
1 # Fargene er slitsomme sammen.` }, { n: [2, 5], sp: "Hvilken del av vurderingen er dette?", k: ["Holdbarhet", "Funksjon", "Uttrykk"], hint: "Handler det om hvor lenge, hvor godt det virker, eller hva vi opplever?", t: `0 # Delene kan skrus fra hverandre og byttes.
0 # Overflaten får riper etter en uke.
0 # Sømmene er forsterket der det sliter.
1 # Lokket kan åpnes med én hånd.
1 # Kannen drypper ikke.
1 # Skiltet kan leses på ti meters avstand.
2 # De myke formene virker vennlige.
2 # Den mørke fargen gir tyngde.
2 # Det tomme feltet skaper ro.` }],
  rask: `Det du vurderer etter # kriterium # karakter|konsept|kvittering
Løser oppgaven # funksjon # uttrykk|pris|stil
Hvor lenge det varer # holdbarhet # funksjon|uttrykk|vekt
Likt for alle som måler # objektivt # subjektivt|estetisk|ironisk
Avhenger av hvem som ser # subjektivt # objektivt|målbart|teknisk
La noe telle mer # vekting # måling|veiing|heving
4 poeng med vekt 3 # 12 # 7|1|43
18 av 20 klarte det # 90 % # 18 %|80 %|38 %
12 av 40 klarte det # 30 % # 12 %|28 %|48 %
Se på mens noen prøver # brukertest # anmeldelse|skisse|logg
Begrunnet vurdering # anmeldelse # annonse|reklame|katalog
Kontroller portrettet i # speil # vindu|vann|skygge`
});

}
