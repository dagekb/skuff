/* Skolen: kunst og håndverk, 9. trinn, del 5: surrealisme, KI-bilder og samisk samtidskunst.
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

/* ============================== 14. SURREALISME OG COLLAGE ============================== */
const GREP9 = [["bytte materiale", ["en kopp laget av pels", "en hammer av glass", "en pute av stein", "en paraply av svamp"], "Tingen er kjent, men materialet gjør den ubrukelig eller rar."], ["bytte størrelse", ["et eple som fyller hele stua", "en bille på størrelse med en buss", "en mann som er mindre enn en teskje"], "Når målene er feil, må vi se på det vanlige en gang til."], ["flytte til feil sted", ["et lokomotiv som kommer ut av peisen", "en seng midt i en åker", "en fiskestim i klasserommet"], "Ingenting er rart med tingen selv. Det er stedet som er feil."], ["slå sammen to ting", ["en fugl med nøkkelhode", "et tre med hender som blader", "en sko med tær på utsiden"], "To kjente ting blir til én som ikke finnes."], ["gjenta til det blir rart", ["hundre like dører på en strand", "et regn av like menn med hatt", "en trapp som aldri tar slutt"], "Gjentakelsen gjør noe hverdagslig om til en drøm."]];
const grepQ = (r, n) => { const x = r.av(GREP9), e = r.av(x[1]), g = r.trekk(GREP9.filter(y => y !== x), 3); return r.sjanse(.5) ? { type: "valg", sp: `Bildet viser **${e}**. Hvilket grep er brukt?`, svar: stor1(x[0]), feil: g.map(y => stor1(y[0])), losning: `**${stor1(x[0])}.** ${x[2]}`, hint: "Hva er endret: stoffet, størrelsen, stedet, sammensetningen eller antallet?" } : { type: "valg", sp: `Hvilket bilde bruker grepet **${x[0]}**?`, svar: stor1(e), feil: g.map(y => stor1(r.av(y[1]))), losning: `${stor1(e)}. ${x[2]}`, hint: "Spør for hvert bilde: Hva er det som ikke stemmer?" }; };
const kombQ = (r, n) => { const h = r.av([4, 5, 6, 8]), k = r.av([3, 4, 5]), f = r.av([4, 5, 6]); if (n < 5) return taloppg(r, `Dere har tegnet **${h} hoder**, **${k} kropper** og **${f} par bein** hver for seg. Hvor mange ulike figurer kan settes sammen?`, h * k * f, [h + k + f, h * k, h * k + f, h * k * f / 2, h * f], "figurer", { losning: `Hvert hode kan stå på ${k} kropper, og hver av dem på ${f} par bein: ${h} · ${k} · ${f} = **${h * k * f}**. Derfor gir leken «brettet figur» så mange overraskelser av så få tegninger.`, hint: "Hvor mange valg er det i hvert ledd?" }); const m = h * k * f; return { type: "tall", sp: `Dere har **${h} hoder**, **${k} kropper** og **${f} par bein**. Hvor mange **flere** figurer blir mulige hvis dere tegner **ett hode til**?`, svar: k * f, enhet: "figurer", losning: `Det nye hodet kan stå på ${k} · ${f} = **${k * f}** ulike underdeler. Fra ${m} blir det ${m + k * f}. Én tegning ga mange nye muligheter.`, hint: "Hvor mange underdeler kan det nye hodet settes på?" }; };
const EPOKE9 = [["Arcimboldo setter sammen hoder av frukt og planter", 1590], ["Hannah Höch klipper fotomontasjer i Berlin", 1919], ["Den surrealistiske bevegelsen blir til i Paris", 1924], ["Max Ernst begynner med frottage", 1925], ["Magritte maler en pipe og skriver at det ikke er en pipe", 1929], ["Meret Oppenheim kler en kopp i pels", 1936]];
const epQ = (r, n) => { const l = r.trekk(EPOKE9, 3).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett i rekkefølge, fra eldst til nyest.", svar: l.map(x => x[0]), losning: l.map(x => `${x[1] === 1590 ? "Rundt 1590" : x[1] === 1919 ? "Fra rundt 1919" : x[1]}: ${x[0]}.`).join(" "), hint: "Surrealismen ble til i 1924. Hva kom før?" }; };
Object.assign(FIG, { hode9: () => F.kunstverk("fire_aarstider", { maks: 300 }) });
lag({
  id: "kh9-blikk", kap: "Bilder som virker", navn: "Surrealisme og collage", ikon: "◐⁇", om: "Sett kjente ting sammen på feil måte, så vi ser dem på nytt.",
  forklar: () => [
    { t: "En kopp kledd i pels. Du vet akkurat hva det er, og likevel kjenner du det i munnen. Meret Oppenheim laget den i 1936. Hun fant ikke opp noe nytt. Hun satte to **kjente** ting sammen.", f: F.struktur("pels") },
    { t: "**Surrealismen** begynte i Paris i 1924. Etter første verdenskrig mistet mange troen på at fornuften alene gjorde verden bedre. Kunstnerne hentet ideer fra drømmer, tilfeldigheter og det vi ikke styrer." },
    { t: "Ideen om å bygge noe av noe annet er mye eldre. Rundt 1590 malte Giuseppe Arcimboldo dette hodet av stammer, korn, blomster og frukt. Vi ser et ansikt, og så ser vi delene. Øyet hopper fram og tilbake.", f: F.kunstverk("fire_aarstider", { tittel: true, maks: 300 }) },
    { t: "Fem grep som virker nesten hver gang:\n- bytt **materiale** (pute av stein)\n- bytt **størrelse** (eple som fyller stua)\n- flytt til **feil sted** (seng i en åker)\n- slå **sammen** to ting (fugl med nøkkelhode)\n- **gjenta** til det blir rart (hundre dører på en strand)" },
    { t: "René Magritte malte i 1929 en svært naturtro pipe og skrev under, på fransk, at det **ikke** er en pipe. Han har rett: Du kan ikke røyke et maleri. Bildet av en ting er noe annet enn tingen. Det er verdt å huske også når bildet kommer på en skjerm." },
    { t: "I en **collage** limer du sammen biter fra ulike steder. Hannah Höch klippet i aviser og ukeblader og laget **fotomontasjer** om samfunnet hun levde i. Når bitene er kjent fra før, tar de med seg betydningen sin inn i det nye bildet." },
    { t: "Tilfeldighet kan slå hodet i gang. Max Ernst la papir på gulvbord og gned over med blyant. I strukturen så han skoger og dyr. Teknikken heter **frottage**. I leken *cadavre exquis* tegner flere på samme brettede ark uten å se hva de andre har gjort.", f: F.struktur("tre") },
    { t: "**Prøv selv (45 minutter):** Du trenger gamle blader, saks, limstift og et A4-ark. Klipp ut ti ting. Velg to som **ikke** hører sammen, og et sted der ingen av dem passer. Skjær rent, og pass på at lyset kommer fra samme side.\n\n**Slik vet du at det virker:** En som ser bildet, skal først se et vanlig bilde og så stoppe. Spør: Hva var det du oppdaget?" }
  ],
  V: { S: 1.3 }, X: [[1.8, 1, 4, grepQ], [.9, 2, 5, kombQ], [.8, 2, 5, epQ]],
  T: `2 # Velg en vanlig ting. Tegn den i feil materiale. # Tingen kan kjennes igjen på formen|Materialet kan kjennes igjen på overflaten|Bare én ting er feil # Er alt rart, blir ingenting rart. La resten av bildet være helt vanlig. # # kvadrat
4 # Tegn en figur i tre deler: hode, kropp og bein fra tre ulike vesener eller ting. # De tre delene kan kjennes igjen hver for seg|Overgangene ser ut til å høre sammen|Lyset kommer fra samme side på alle # Når overgangene er pene, tror øyet på figuren et øyeblikk. Da virker overraskelsen. # # staaende`,
  Q: `1 # Hva er en **collage**? # et bilde limt sammen av biter # et maleri med bare én farge|et foto tatt i mørket|en skulptur av stein # Bitene kan være papir, foto, stoff og tekst. # Hva gjør du med saks og lim?
1 # Hva hentet surrealistene ideer fra? # drømmer og tilfeldigheter # lærebøker i matematikk|regler for korrekt perspektiv|bestillinger fra kongehuset # De ville nå noe under den vanlige, ordnede tanken. # Når opplever du de merkeligste bildene?
1 # Hva er håret på figuren laget av? # frukt og kvister # sølvtråd|fuglefjær|hyssing # Arcimboldo ble kjent for å bygge ansikter av andre ting. Her er alle fire årstider med. # Se øverst i bildet. # hode9
1 # I hvilken by oppsto den surrealistiske bevegelsen? # Paris # Oslo|New York|Tokyo # Det skjedde i 1924. Kunstnere fra mange land bodde i byen. # Mange kunstretninger rundt 1900 startet her.
1 # Hva skjer når en helt vanlig ting får **feil materiale**? # Vi ser på den på en ny måte. # Den blir straks nyttigere.|Den slutter å være en ting.|Den blir vanskeligere å få øye på. # En pute av stein får oss til å tenke på hvor myk en pute skal være. # Hva tenker du når du ser en hammer av glass?
2 # Hvilken teknikk er **frottage**? # å gni fram en struktur # å skrape bort våt maling med kniv|å trykke med en utskåret plate|å male med svært tynne lag # Max Ernst brukte den fra 1925 og så dyr og skoger i mønsteret. # Legg et ark på en mynt og gni med blyant.
2 # Hvordan foregår leken **cadavre exquis**? # Flere tegner på det samme brettede arket. # Alle tegner det samme motivet samtidig.|Én tegner, og de andre gjetter hva det er.|Alle visker ut noe fra den forriges tegning. # Arket brettes mellom hver gang. Figuren ingen har planlagt, kommer fram når det åpnes. # Hvorfor er arket brettet?
2 # Hva er en **fotomontasje**? # ett bilde laget av flere foto # et foto som er trykt på stoff|en rekke bilder av samme sted|et foto uten mennesker # Hannah Höch klippet i aviser og blader. I dag gjøres det ofte digitalt. # Hva betyr å montere?
2 # Magritte skrev «Dette er ikke en pipe» under et bilde av en pipe. Hva mente han? # Et bilde av en ting er ikke tingen. # Pipen var malt etter feil modell.|Han hadde glemt hva han malte.|Det var egentlig en fløyte. # Teksten får oss til å oppdage noe vi vanligvis hopper over. # Kan du bruke pipen i maleriet?
2 # Hvorfor er Oppenheims **pelskopp** så virkningsfull? # Vi kjenner den i munnen. # Den holder teen varm lenger enn vanlig.|Den er større enn et menneske.|Den er laget av svært dyre materialer. # Hjernen kobler kopp med lepper og pels med hud. De to passer ikke sammen. # Hva gjør du vanligvis med en kopp?
3 # Du har limt en hai inn i en svømmehall, men det ser påklistret ut. Hva er det **første** du bør se på? # om lyset kommer fra samme side # om haien er en ekte art|om bassenget er stort nok|om papiret er helt nytt # Skygge, lys og farge må stemme mellom bitene. Da tror øyet på bildet. # Hva har alle ting i samme rom felles?
3 # Hvorfor bør **resten** av bildet være helt vanlig når én ting er umulig? # Da blir det umulige tydelig. # Da blir bildet raskere å tegne.|Da slipper man å bruke farger.|Da kan bildet trykkes på plakat. # Er alt rart på én gang, har vi ingenting å måle det mot. # Hvordan ser du at noen hvisker i et rom fullt av støy?
3 # Arcimboldo levde på 1500-tallet, men likner på surrealistene. Hva er **riktig** å si om det? # Han brukte liknende grep før dem. # Han var medlem av gruppa i Paris.|Han må ha sett bildene deres.|Han var den første surrealisten. # Han døde i 1593. Grep kan dukke opp i ulike tider av ulike grunner. # Når begynte surrealismen? # hode9
3 # Hva gir **avispapir** til en collage som malt papir ikke gir? # et spor av en ekte tid og et sted # sterkere farger enn maling|et underlag som varer evig|en helt jevn overflate # Ord, priser og ansikter tar med seg betydningen inn i det nye bildet. # Hva kan du lese på biten?
3 # Hvilken setning beskriver et **surrealistisk** bilde best? # en togvogn over et sovende barn # en skål med epler på et bord ved vinduet|røde og blå firkanter i et rutenett|et fjell malt i sollys med tynne strøk # Kjente ting i en umulig sammenheng, malt som om det var ekte. # Hvor skjer det noe som bare kan skje i en drøm?
4 # Hvorfor ble mange surrealistiske bilder malt **svært nøyaktig**? # Da virker det umulige sant. # Da ble de lettere å selge til museer.|Da trengte de ikke tittel.|Da ble de ikke forvekslet med foto. # Er drømmen vagt malt, kan vi avfeie den. Er hver skygge riktig, må vi forholde oss til den. # Når tror du på det du ser?
4 # Reklame bruker ofte surrealistiske grep. Hva er den viktigste **forskjellen** fra kunsten? # Reklamen vil ha deg til å kjøpe noe. # Reklamen bruker alltid sterkere farger.|Kunsten bruker aldri kjente ting.|Reklamen er laget av flere personer. # Den svevende flaska skal stoppe blikket og feste et navn. Kunsten kan la deg stå igjen med et spørsmål. # Hva skjer etter at du har stoppet?
4 # Höch klippet hoder av kjente menn og satte dem på nye kropper. Hva kunne hun oppnå med det? # å gjøre narr av makt # å vise hvordan mennene så ut privat|å spare penger på modeller|å øve seg på anatomi # Når noe høytidelig får en rar kropp, mister det litt av kraften sin. Fotomontasjen ble et politisk våpen. # Hva skjer med alvoret?
4 # Du bruker et foto fra et nytt motemagasin i collagen og vil legge den på nett. Hva bør du vite? # Fotografen kan ha rettigheter. # Alt som er klippet ut, er fritt å bruke.|Collager er forbudt på nett.|Du må klippe i minst tre biter, så er det lov. # Hjemme og i klassen går det fint. Skal du publisere, er egne bilder, frie bilder eller en stor omforming tryggere. # Hvem tok bildet før du klippet?
4 # To elever ser det samme bildet av en trapp som ender i havet. Den ene ser frihet, den andre ser fare. Hva sier det om bildet? # Det åpner for mer enn én drøm. # Det er uferdig og mangler en tittel.|Den ene har misforstått bildet.|Kunstneren har ikke bestemt seg. # Surrealistiske bilder er ofte laget for å sette noe i gang i den som ser. # Hva tar du selv med til bildet?
5 # En maskin kan lage tusen «surrealistiske» bilder på en time. Hva gjør et bilde **du** har laget, interessant likevel? # at du valgte tingene av en grunn # at det tok lengre tid|at det er på ekte papir|at det har flere feil # Sammenstillingen kan bety noe for deg eller stedet ditt. Valget er kunsten, ikke rarheten. # Hva kan du svare på som maskinen ikke kan?
5 # Klassen skal lage collage om **skjermbruk**. Hvilken idé sier mest uten ord? # en familie med telefoner i stedet for ansikter # et stort bilde av en telefon|mange logoer limt i en ring|ordet SKJERM klippet ut av et blad # To kjente ting er slått sammen, og bildet stiller et spørsmål. De andre viser bare temaet. # Hvilken idé bruker et av de fem grepene?
5 # Du bytter hodet på en medelev med et dyrehode, og klassen ler. Eleven ler ikke. Hva er skillet mellom **satire** og mobbing her? # Satire retter seg mot makt. # Satire må være laget for hånd.|Mobbing er bare når noe legges på nett.|Det er satire så lenge de fleste ler. # Bruk oppdiktede folk eller deg selv, og spør før du bruker andres ansikt. # Hvem har mest å tape?
5 # Hvordan kan du best finne ut om det **umulige** i bildet ditt fungerer? # se om folk stopper og ser en gang til # spørre om bildet er pent|telle antall biter du har brukt|vente til limet er tørt # Er blikket borte etter et halvt sekund, var det enten for vanlig eller for rotete. # Hva skal skje hos den som ser?`,
  P: `1 # En collage kan ha biter av både foto og tekst. # En collage må være laget av malt papir.
1 # Surrealistiske bilder kan likne på drømmer. # Surrealistiske bilder viser hverdagen nøyaktig slik den er.
2 # Frottage lages ved å gni over en struktur. # Frottage lages ved å skrape i maling.
2 # Et bilde av en ting er ikke selve tingen. # Et bilde og tingen det viser, er det samme.
3 # Lyset bør komme fra samme side på alle bitene. # Det spiller ingen rolle hvor lyset kommer fra i en collage.
3 # Arcimboldo malte sammensatte hoder på 1500-tallet. # Ingen satte sammen ting til ansikter før 1924.
4 # Reklame låner ofte grep fra surrealismen. # Surrealistiske grep brukes bare i kunst.
4 # Kjente biter tar med seg betydning. # En utklippet bit mister all betydning.
5 # Et utklipp kan være vernet av opphavsrett. # Når du har klippet ut et bilde, er det ditt.
5 # Tilfeldighet kan være en metode. # Ekte kunst kan ikke bygge på tilfeldigheter.`,
  B: `1 # collage # bilde satt sammen av biter
1 # surrealisme # kunst som henter fra drøm og tilfeldighet
2 # frottage # struktur gnidd fram gjennom papir
2 # fotomontasje # nytt bilde av flere foto
2 # cadavre exquis # tegning flere lager uten å se hverandres del
3 # illusjon # noe som ser ekte ut uten å være det
3 # sammenstilling # å sette to ting ved siden av hverandre
3 # det underbevisste # tanker og følelser vi ikke styrer
4 # satire # humor som retter seg mot makt
4 # paradoks # noe som ser ut til å si imot seg selv
5 # assosiasjon # tanke som vekkes av en annen
5 # absurd # noe som ikke gir vanlig mening`,
  K: `1 # Hvordan lager du en collage? # samle bilder|klipp dem ut|prøv dem ulike steder på arket|lim dem fast # # Hvorfor vente med limet?
2 # Hvordan lager flere en brettet figur sammen? # den første tegner hodet|arket brettes så hodet er skjult|den neste tegner kroppen|arket brettes igjen|den siste tegner beina|arket åpnes # # Hva må skjules før neste tar over?
3 # Du skal lage et overbevisende umulig bilde. Hva er en god rekkefølge? # velg et vanlig sted|velg én ting som ikke hører til|gjør lys og størrelse like troverdige|lim den største biten først|legg skygger til slutt # # Stedet kommer før forstyrrelsen.
4 # Bruk frottage til å få en idé. # legg papir på en ru flate|gni med blyant|snu arket og let etter former|tegn fram det du ser|gi det en tittel # # Først tilfeldighet, så valg.`,
  Y: `1 # Et bilde av limte biter heter [collage|relieff]. Surrealismen begynte i [Paris|London]. #
2 # Å gni fram en struktur heter [frottage|montasje]. Teknikken er knyttet til [Max Ernst|Hannah Höch]. #
3 # Når bare én ting er umulig, må resten være [vanlig|enda rarere]. Lyset bør komme fra [samme|hver sin] side. #
4 # Höch laget [fotomontasjer|tresnitt] med bilder fra [aviser|kirkebøker]. #
5 # Satire retter seg mot [makt|de svakeste]. Bruker du andres ansikt, må du [spørre|klippe] først. #`,
  S: [{ n: [1, 4], sp: "Hvilket grep er brukt?", k: ["Feil materiale", "Feil størrelse", "Feil sted"], hint: "Er det stoffet, målet eller plasseringen som er umulig?", antall: 7, t: `0 # en sykkel av glass
0 # en sko av brød
0 # en gitar av is
0 # en stol av hår
1 # en maur som drar en buss
1 # en blyant høyere enn et hus
1 # et fjell i en eggekopp
2 # et piano på havets bunn
2 # en ku i venteværelset hos tannlegen
2 # en brusautomat på toppen av et fjell
2 # et badekar i en skogslysning` }],
  rask: `Bilde av limte biter # collage # fresko|relieff|litografi
Gni fram struktur # frottage # frotté|fugato|fresko
Surrealismen, startår # 1924 # 1789|1850|1980
Surrealismen, by # Paris # Roma|Berlin|London
Kopp kledd i pels # Oppenheim # Höch|Magritte|Kollwitz
«Ikke en pipe» # Magritte # Ernst|Arcimboldo|Oppenheim
Fotomontasjer i Berlin # Hannah Höch # Frida Hansen|Harriet Backer|Mary Cassatt
Hoder av frukt, 1500-tallet # Arcimboldo # Magritte|Ernst|Goya
Pute av stein # feil materiale # feil sted|feil størrelse|gjentakelse
Eple som fyller stua # feil størrelse # feil materiale|feil sted|satire
5 hoder, 4 kropper, 3 bein # 60 figurer # 12 figurer|20 figurer|35 figurer
Flere tegner på brettet ark # cadavre exquis # trompe-l’œil|chiaroscuro|art nouveau`
});

/* ============================== 15. KI OG BILDER ============================== */
const skjevQ = (r, n) => { const y = r.av(["en håndverker", "en lege", "en sjef", "en danser", "en bonde"]), a = r.av([60, 70, 80, 90]), m = r.av([10, 20, 40, 50]), like = m * (100 - a) / 100; return n < 5 ? taloppg(r, `Av 100 treningsbilder av «${y.replace(/^en /, "")}» viser **${a}** samme slags person. Modellen etterlikner fordelingen. Hvor mange av **${m} nye bilder** viser da sannsynligvis noen **andre**?`, like, [m - like, 100 - a, like + 2, like * 2, m / 2].filter(x => x !== like), "bilder", { losning: `${100 - a} av 100 er noen andre, altså ${100 - a} %. ${100 - a} % av ${m} er **${tall(like)}**. Modellen finner ikke på fordomsfriheten selv. Den gjentar det den har sett, og noen ganger forsterker den det.`, hint: "Hvor stor del av treningsbildene viser noen andre?" }) : { type: "tall", sp: `Du ber om **${m} bilder** av «${y.replace(/^en /, "")}», og **${m * a / 100}** av dem viser samme slags person. Hvor mange prosent er det?`, svar: a, enhet: "%", losning: `${tall(m * a / 100)} : ${m} = ${tall(a / 100)} = **${a} %**. Sammenlikn med hvordan det faktisk er, og skriv hva du ba om. Da kan andre kontrollere undersøkelsen.`, hint: "Del antallet på hvor mange bilder du ba om." }; };
const LEDE = [["en hund", ["en gammel, grå hund på en rød sofa, sett ovenfra, kullstifttegning", "en veldig fin hund", "hund hund hund", "en hund, gjør den perfekt"]], ["et hus", ["et smalt trehus på en klippe i tåke, akvarell, mye tom himmel", "et kult hus", "et hus som alle liker", "hus, best mulig kvalitet"]], ["en by", ["en by av papir sett fra bakkenivå, lys fra venstre, tre farger", "en bra by", "by, men finere", "en by som er helt utrolig"]]];
const ledQ = (r, n) => { const x = r.av(LEDE); return { type: "valg", sp: `Du har en klar idé om bildet av ${x[0]}. Hvilken **ledetekst** gir deg mest styring?`, svar: `«${x[1][0]}»`, feil: x[1].slice(1).map(y => `«${y}»`), losning: "Den sier noe om motiv, sted, vinkel, teknikk eller farger. Ord som «fin» og «perfekt» forteller ikke hva **du** ser for deg. Da fyller modellen ut med det vanligste.", hint: "Hvilken tekst kunne en illustratør ha tegnet etter?" }; };
const KILDE9 = [["Bildet ligger på nettsiden til museet som eier maleriet, med navn og år.", 1], ["Tre redaksjoner har egne bilder fra samme hendelse.", 1], ["Fotografen har lagt ut hele serien, med sted og dato.", 1], ["Bildet finnes i en eldre avis, trykt før det ble delt på nett.", 1], ["Hendene ser riktige ut.", 0], ["Bildet er delt 40 000 ganger.", 0], ["Skyggene ser naturlige ut.", 0], ["En venn sendte det og er helt sikker.", 0], ["Det står «ekte!!» i teksten.", 0], ["Bildet er skarpt og har høy oppløsning.", 0]];
const kildeQ = (r, n) => r.sjanse(.5) ? (() => { const s = r.av(KILDE9.filter(x => x[1])); return { type: "valg", sp: "Hva er det **sterkeste** tegnet på at bildet viser noe som har skjedd?", svar: s[0], feil: r.trekk(KILDE9.filter(x => !x[1]), 3).map(x => x[0]), losning: "Det er **kilden** som teller, ikke hvordan bildet ser ut. KI kan lage riktige hender og skygger, så mangel på feil beviser ingenting.", hint: "Hva kan ikke en bildemodell lage alene?" }; })() : { type: "sorter", sp: "Er dette et godt bevis eller et svakt bevis for at bildet er ekte?", kurver: ["Godt", "Svakt"], ting: r.bland([...r.trekk(KILDE9.filter(x => x[1]), 3), ...r.trekk(KILDE9.filter(x => !x[1]), 3)]).map(x => [x[0], x[1] ? 0 : 1]), losning: "Kilder som kan kontrolleres, er gode bevis. Utseende, antall delinger og sikre venner er svake.", hint: "Handler det om hvor bildet kommer fra, eller om hvordan det ser ut?" };
const REGEL9 = [["En elev lager et KI-bilde av en drage til en plakat og skriver «laget med KI» under.", 0, "Ingen ekte person, og det er åpent."], ["Du bytter ansiktet på en medelev inn i en film uten å spørre.", 2, "Det er en deepfake av en ekte person uten samtykke, og det kan være straffbart."], ["Du bruker KI til å få ti forslag til farger og maler bildet selv.", 0, "Verktøyet hjelper med ideer, og du gjør valgene og arbeidet."], ["Du leverer et KI-bilde som din egen tegning.", 2, "Læreren blir lurt om hva du har gjort."], ["Du lager et bilde i stilen til en nålevende kunstner og selger det med navnet hennes.", 2, "En stil er fri, men navnet kan ikke settes på noe hun ikke har laget."], ["Du laster opp klassebildet for å lage tegneseriefigurer.", 2, "Bilder av andre skal ikke lastes opp uten at de har sagt ja."], ["Du viser læreren både ledeteksten og bildet du endret etterpå.", 0, "Da kan prosessen vurderes."]];
const regQ = (r, n) => { const a = r.trekk(REGEL9.filter(x => x[1] === 0), 1)[0], b = r.trekk(REGEL9.filter(x => x[1] === 2), 3), snu = r.sjanse(.5); if (snu) return { type: "valg", sp: "Hvilken måte å bruke KI på er **grei**?", svar: a[0], feil: b.map(x => x[0]), losning: `${a[2]} Reglene i Skolen: Si alltid fra at bildet er laget med KI, og hva du ba om. Bruk aldri andres ansikt uten et ja.`, hint: "Hvem kan bli lurt eller såret?" }; const x = b[0], g = REGEL9.filter(y => y[1] === 0); return { type: "valg", sp: "Hva er **ikke** greit?", svar: x[0], feil: g.map(y => y[0]), losning: x[2], hint: "Hvem kan bli lurt eller såret?" }; };
lag({
  id: "kh9-ki", kap: "Bilder som virker", navn: "KI og bilder", ikon: "?→▣", om: "Hva en bildemodell gjør, hva den ikke vet, og hvordan du bruker den ærlig.",
  forklar: () => [
    { t: "Du skriver «katt i romdrakt», og et bilde dukker opp på fem sekunder. Ingen har tegnet det. Ingen har tatt det. Hvem har laget det? Og hvorfor ser katten alltid litt likt ut?" },
    { t: "**Generativ KI** har analysert svært mange bilder med tekst til. Den har funnet mønstre: Hvilke former og farger pleier å høre sammen med ordet «katt»? Så regner den ut et nytt bilde. Den **vet** ikke hva en katt er, og den vet ikke om noe er sant." },
    { t: "Det du skriver, heter **ledetekst**. Vage ord gir det vanligste. Skriv heller som til en illustratør: motiv, sted, utsnitt, lys, teknikk og farger. Da er det fagordene fra kunst og håndverk som gir deg styringen.", f: F.tabell([["Vagt", "Med fagord"], ["en fin hund", "gammel hund, sett ovenfra, kullstift"], ["et kult hus", "smalt trehus i tåke, akvarell, mye luft"]]) },
    { t: "Modellen gjentar det den har sett mest av. Er nesten alle treningsbildene av «sjef» like, blir de nye det også. Det kalles **skjevhet**. Prøv selv: Be om ti bilder av et yrke, og tell.", f: rad([[F.monsterrute([0, 3, 6, 9, 2, 5, 8, 1, 4, 7].map(k => [..."ottotttott"].map((c, i, a) => a[(i + k) % 10]).join("")), { maks: 190 }), "70 av 100 treningsbilder er like"]], 230) },
    { t: "En **deepfake** får det til å se ut som en ekte person gjør eller sier noe. Rare hender og tekst kan røpe et KI-bilde, men **mangel på feil beviser ingenting**. Sjekk kilden: Hvem la det ut først? Har flere du stoler på, det samme? Prøv omvendt bildesøk." },
    { t: "Reglene er i bevegelse. Per desember 2026 har Norge ingen egen KI-lov i kraft, men vanlige lover gjelder: om personvern, opphavsrett og krenkelser. Hvem som eventuelt eier et rent KI-bilde, er **ikke helt avklart**." },
    { t: "På Skolen gjelder dette:\n- Skriv alltid at bildet er laget med KI, og hva du ba om.\n- Last aldri opp bilder av andre.\n- Lag aldri bilder av folk du kjenner uten et ja.\n- Bruk det aldri til å lure eller såre noen.\n\nBlir du utsatt for slikt, er det aldri din skyld. Snakk med en voksen, eller ring Alarmtelefonen 116 111." },
    { t: "**Prøv selv (45 minutter, uten maskin):** Vær en bildemodell. Én skriver en ledetekst på høyst femten ord. Tre andre tegner den hver for seg uten å snakke sammen. Sammenlikn: Hva ble likt? Hva fylte dere ut med det **vanligste**? Skriv ledeteksten om, og prøv igjen.\n\n**Slik vet du at det virker:** De tre nye tegningene skal være likere hverandre enn de første, fordi teksten ble tydeligere." }
  ],
  V: { Q: 4.6 }, X: [[1, 3, 5, skjevQ], [1, 1, 4, ledQ], [1.4, 1, 5, kildeQ], [1.1, 1, 4, regQ]],
  T: `3 # Tegn etter ledeteksten: «et smalt hus på en klippe, sett nedenfra, mye tom himmel». # Huset står på en klippe|Vi ser det nedenfra|Minst halve arket er himmel # Alt annet måtte du bestemme selv. Skriv ned tre ting teksten ikke sa. Det er der modellen fyller ut med det vanligste. # # staaende`,
  Q: `1 # Hva er en **ledetekst**? # det du skriver for å få et bilde # teksten under et bilde på museum|navnet på bildefila|et passord til maskinen # På engelsk heter det *prompt*. # Hva leder maskinen?
1 # Hva er **generativ KI** laget av? # mønstre fra mange bilder # én kunstner som tegner veldig fort|et arkiv av ferdige bilder den kopierer rett fra|kameraer rundt i verden # Den regner ut noe nytt ut fra det den har sett før. # Hva må den ha sett for å kunne tegne en katt?
1 # Hva er en **deepfake**? # et falskt opptak av en ekte person # et bilde tatt under vann|en tegning som er tegnet for hånd|et foto med dårlig oppløsning # Det kan være bilde, film eller lyd. # «Fake» betyr falsk.
1 # Du har brukt KI til et bilde på plakaten din. Hva skal du skrive? # at bildet er laget med KI # ingenting, for alle ser det|navnet på en kjent kunstner|at du har tegnet det selv # Skriv også hva du ba om. Da kan andre forstå hvordan det ble til. # Hva har leseren krav på å vite?
2 # Hvorfor får maskinen noen ganger **bokstaver** på et skilt til å bli feil? # Den forstår ikke ordet. # Den skriver på et hemmelig språk.|Den har ikke lov til å skrive ord.|Den er redd for å avsløre noe. # Den har sett hvordan skilt ser ut. Nye modeller gjør færre slike feil, så det er ikke noe sikkert kjennetegn. # Hva har den lært: betydning eller utseende?
2 # Alle hendene på bildet ser helt riktige ut. Hva kan du **slutte** av det? # ingenting sikkert # at bildet er ekte|at bildet er laget av en kunstner|at bildet er tatt med telefon # Mangel på feil beviser ikke noe. Finn ut hvor bildet kommer fra. # Kan en maskin lage riktige hender?
2 # Hva er et **omvendt bildesøk**? # å søke med et bilde i stedet for ord # å se på bildet i speil|å søke etter ordet «bilde» baklengs|å be maskinen lage det motsatte bildet # Ofte viser det seg at bildet er gammelt og hører til en helt annen sak. # Hva legger du inn i søkefeltet?
2 # Du skriver bare «et vakkert landskap». Hva får du sannsynligvis? # noe som likner det vanligste # et bilde ingen har sett maken til|et kart over et ekte sted|et bilde av stedet der du bor # Når du ikke bestemmer, bestemmer gjennomsnittet. # Hva har modellen sett mest av?
2 # Hvilken opplysning bør du **aldri** legge inn i en bildemodell på nettet? # bilder av medelever # navnet på en farge|en beskrivelse av et tre|ordet «akvarell» # Du vet ikke alltid hva som lagres, og det er ikke ditt ansikt å gi bort. # Hvem eier et ansikt?
3 # En modell gir nesten bare menn når du ber om «brannkonstabel». Hva er årsaken? # Treningsbildene viste mest menn. # Bare menn kan være brannkonstabler.|Modellen har en mening om saken.|Ordet er skrevet feil i ledeteksten. # Det kalles skjevhet. Du kan be om noe annet, men mange gjør ikke det, og da gjentas mønsteret. # Hvor har modellen lært det?
3 # Hva er forskjellen på en **stil** og et **verk** i opphavsretten? # Stiler er frie, bestemte verk er vernet. # Verk er frie, og stiler er vernet.|Begge er alltid frie på nettet.|Begge er vernet i nøyaktig ti år. # Alle kan male med korte strøk. Men et bilde som likner for mye på ett bestemt vernet verk, kan bryte loven. # Kan noen eie «prikker»?
3 # Du har fått et bilde fra KI som nesten er bra. Hva gjør det mest til **ditt**? # å tegne om og velge bort # å skrive navnet ditt nederst|å legge på et ferdig filter|å lagre det i høyere oppløsning # Bruk det som råstoff. Skriv ned hva du endret og hvorfor. # Hvor er valgene dine synlige?
3 # Hvorfor er en **deepfake** av en medelev alvorlig også når den er ment som en spøk? # Andre kan tro at den er sann. # Den tar mye plass på telefonen.|Den er alltid av dårlig kvalitet.|Den må merkes med riktig årstall. # Andre kan tro på den, og den er vanskelig å få bort. Å dele krenkende bilder av andre kan være straffbart. Den som blir utsatt for det, har aldri skylda. # Hvem bestemmer hva som er en spøk?
3 # En elev bruker KI til å lage **skissen** og maler bildet selv. En annen gjør det omvendt. Hva må begge gjøre? # fortelle hvordan bildet ble til # slette ledeteksten når de er ferdige|få samme karakter|bruke den samme modellen # Læreren vurderer prosessen din. Da må den være synlig. # Hva kan ikke sees på det ferdige bildet?
4 # Mange kunstnere er sinte fordi bildene deres er brukt til **trening** uten at de ble spurt. Hva er kjernen i kritikken? # De er ikke blitt spurt. # Bildene deres ble borte fra nettet.|Bildene deres ble dårligere av det.|Maskinen maler finere enn dem. # Andre mener at modellen lærer slik mennesker gjør, ved å se. Reglene er under arbeid, også i Norge. # Hvem har gjort arbeidet, og hvem får betalt?
4 # Et nettsted hevder at de kan avsløre KI-bilder med «99 % sikkerhet». Du prøver et ekte foto, og det sier «KI». Hva lærer du? # Slike verktøy kan ta feil. # Fotoet ditt må være falskt.|Verktøyet virker bare på tegninger.|99 % betyr at det alltid har rett. # Bruk det høyst som ett av flere spor. Å beskylde noen på grunn av et tall alene, kan ramme en uskyldig. # Hva betyr den siste prosenten?
4 # En avis bruker et KI-bilde til en sak om en **ekte flom**. Bildet er merket. Hva er likevel et problem? # Leserne kan tro at det så slik ut. # Bildet er for stort til siden.|Vann er vanskelig å lage med KI.|Merkede bilder kan ikke brukes i aviser. # Et nyhetsbilde lover at noe har skjedd. En tegning eller et foto fra stedet gir ikke samme misforståelse. # Hva venter du av et bilde i en nyhetssak?
4 # Hva kan et menneske som tegner en gammel venn, ta med seg som modellen **mangler**? # minner om akkurat den personen # flere farger enn en skjerm|en raskere måte å arbeide på|kunnskap om hvordan ansikter flest ser ut # Modellen har gjennomsnittet av mange. Du har den ene. # Hva vet du om vennen din som ikke finnes på nettet?
5 # Du skal undersøke om en bildemodell er **skjev**. Hvilken plan gir best svar? # be om 40 bilder og telle etter faste regler # be om ett bilde og vurdere om det virker rettferdig|spørre modellen om den er skjev|be om bilder til du finner ett som bekrefter det du tror # Mange bilder, samme ledetekst og regler bestemt på forhånd. Da kan andre gjøre det samme og kontrollere deg. # Hva må til for at andre kan sjekke resultatet?
5 # Skolen vil bruke KI-bilder av «glade elever» på nettsiden, så ingen ekte elever må vises. Hva er den **beste** innvendingen? # Det viser et liv på skolen som ikke finnes. # Bildene blir for skarpe til nettsiden.|KI-bilder kan ikke lagres på en skole.|Elevene på bildet har ikke signert. # Personvernet er godt ivaretatt, og det er et ekte argument for. Tegninger, eller bilder av rom og arbeid, løser begge deler. # Hva tror en ny familie når de ser bildene?
5 # «Alle bilder kan være falske, så jeg tror ikke på noen.» Hva er **faren** ved den holdningen? # Da kan også sanne bilder avvises. # Da blir det for få bilder på nettet.|Da må vi slutte å tegne.|Da får kunstnere bedre betalt. # Den som har gjort noe galt, kan si at beviset er KI. Det er bedre å spørre hvem som står bak, enn å tro på alt eller ingenting. # Hvem tjener på at ingen tror på noe?
5 # En kunstner trener en modell bare på **egne** tegninger og viser resultatet med forklaring. Hva er forskjellen fra det mange kritiserer? # Kunstneren eier det modellen har lært av. # Resultatet blir ikke laget av en maskin.|Tegningene blir automatisk vernet i hele verden.|Ingen trenger å vite hvordan det er laget. # Teknikken er den samme. Det er samtykket og åpenheten som er annerledes. # Hvem ble spurt?`,
  P: `1 # KI regner ut bilder fra mønstre. # KI forstår hva bildet handler om.
1 # Et KI-bilde bør merkes. # Et KI-bilde trenger ikke merkes når det er bra.
2 # Tydelige fagord gir mer styring. # Ordet «perfekt» gir modellen nok informasjon.
2 # Kilden er viktigere enn utseendet når du sjekker et bilde. # Du ser alltid på hendene om et bilde er laget med KI.
3 # En modell kan gjenta fordommer. # En maskin er alltid rettferdig.
3 # En stil er fri, men et bestemt verk kan være vernet. # En kunstner kan eie en stil.
4 # Verktøy som skal avsløre KI, kan ta feil. # Verktøy som avslører KI, kan brukes som bevis alene.
4 # Bilder ble manipulert lenge før KI. # Før KI var alle foto sanne.
5 # Hvem som eier et rent KI-bilde, er ikke helt avklart. # Den som skriver ledeteksten, eier alltid bildet.
5 # Å mistro alt kan også være farlig. # Det tryggeste er å ikke tro på noen bilder.`,
  B: `1 # ledetekst # det du skriver til en bildemodell
1 # KI # kunstig intelligens
2 # generativ # som lager noe nytt
2 # deepfake # falskt opptak av en ekte person
2 # treningsdata # eksemplene modellen har lært av
3 # skjevhet # at noe er vist oftere enn det burde
3 # omvendt bildesøk # å søke med et bilde
3 # samtykke # et ja fra den det gjelder
4 # opphavsrett # retten til verket du har laget
4 # manipulert # endret for å villede
5 # åpenhet # å fortelle hvordan noe er laget
5 # tekst- og datautvinning # å la maskiner lete etter mønstre i store mengder verk`,
  K: `2 # Et oppsiktsvekkende bilde dukker opp. Hva er en god rekkefølge? # vent med å dele|se hvem som har lagt det ut|gjør et omvendt bildesøk|sammenlikn med kilder du stoler på|bestem deg # # Hva kan ikke tas tilbake?
3 # Du bruker KI i et skapende arbeid. Hva er en god rekkefølge? # tegn din egen idé først|skriv en ledetekst med fagord|velg det som er nyttig|arbeid videre for hånd|skriv hvordan KI er brukt # # Når er ideen mest din egen?
4 # Undersøk om en modell er skjev. # bestem hva du vil telle|skriv én fast ledetekst|lag mange bilder|tell etter reglene|sammenlikn med virkeligheten # # Reglene må være klare før du ser bildene.`,
  Y: `1 # Det du skriver, heter [ledetekst|bildetekst]. Modellen regner ut fra [mønstre|minner]. #
2 # Et falskt opptak av en ekte person heter [deepfake|fotomontasje]. Sjekk [kilden|oppløsningen] først. #
3 # Viser treningsbildene nesten bare én slags person, blir modellen [skjev|nøytral]. Vage ledetekster gir det [vanligste|sjeldneste]. #
4 # En [stil|tegning] er fri for alle. En bestemt [tegning|stil] kan være vernet. #
5 # Per 2026 er det [ikke helt avklart|bestemt i lov] om et rent KI-bilde har opphavsrett. Derfor bør du være [åpen om prosessen|stille om det]. #`,
  S: [{ n: [1, 4], sp: "Hva gjør mennesket, og hva gjør modellen?", k: ["Mennesket", "Modellen"], hint: "Hvem har en grunn, og hvem har bare et mønster?", t: `0 # har noe det vil si
0 # velger hvilket bilde som brukes
0 # har ansvar for å spørre om lov
0 # vet hvorfor bildet er laget
0 # kan angre et valg
1 # regner ut punkter fra mønstre
1 # etterlikner det den har sett mest av
1 # lager hundre forslag på kort tid
1 # fyller ut det teksten ikke sier` }],
  rask: `Teksten du skriver til KI # ledetekst # fotnote|manus|ingress
Falskt opptak av person # deepfake # portrett|collage|dokumentar
Det modellen har lært av # treningsdata # pensum|kildekode|bildetekst
Gjentar fordommer # skjevhet # symmetri|dybde|kontrast
Søk med et bilde # omvendt søk # speilsøk|fargesøk|dypsøk
Sjekk først # kilden # hendene|fargene|størrelsen
Bruk av andres ansikt # spør først # bare gjør det|bruk filter|skriv navnet
Et KI-bilde skal # merkes # skjules|signeres|speilvendes
Stil i opphavsretten # fri # vernet|ulovlig|hemmelig
20 % av 40 bilder # 8 bilder # 20 bilder|4 bilder|32 bilder
Alarmtelefonen # 116 111 # 110 110|22 22 22|911 911
Riktige hender beviser # ingenting # at det er ekte|at det er KI|at det er nytt`
});

/* ============================== 16. SAMISK SAMTIDSKUNST ============================== */
const SAM9 = [["John Savio", "tresnitt av rein, ulv og folk på vidda", "tresnitt i svart-hvitt"], ["Iver Jåks", "skulpturer i tre, horn, bein og skinn", "naturmaterialer som får forgå"], ["Britta Marakatt-Labba", "broderte fortellinger på lin", "broderi"], ["Synnøve Persen", "et utkast til samisk flagg i 1977", "silketrykk og tekstil"], ["Hans Ragnar Mathisen", "kart over Sápmi med samiske stedsnavn", "kart"], ["Máret Ánne Sara", "reinskaller som protest", "installasjon"], ["Joar Nango", "et reisende samisk arkitekturbibliotek", "arkitektur og bøker"], ["Outi Pieski", "tekstil kunst som bygger på sjalformen", "tekstilinstallasjon"]];
const hvemQ = (r, n) => { const l = r.trekk(SAM9, 4), x = l[0]; return r.sjanse(.45) ? { type: "par", sp: "Hvem står bak hva?", par: l.map(y => [y[0], stor1(y[1])]), losning: l.map(y => `**${y[0]}**: ${y[1]}.`).join(" "), hint: "Begynn med den du er sikrest på." } : r.sjanse(.5) ? { type: "valg", sp: `Hvem er kjent for **${x[1]}**?`, svar: x[0], feil: l.slice(1).map(y => y[0]), losning: `**${x[0]}**. ${l.slice(1).map(y => `${y[0]}: ${y[1]}.`).join(" ")}`, hint: "Koble materialet til kunstneren." } : { type: "valg", sp: `Hva er **${x[0]}** kjent for?`, svar: stor1(x[1]), feil: l.slice(1).map(y => stor1(y[1])), losning: `**${x[0]}**: ${x[1]}.`, hint: "Koble materialet til kunstneren." }; };
const STID = [["John Savio skjærer tresnitt av livet med rein", 1925, "1920-årene"], ["Synnøve Persen lager utkast til et samisk flagg", 1977], ["Mázejoavku (Masi-gruppen) starter i Máze", 1978], ["Britta Marakatt-Labba broderer Garjját (nordsamisk: Kråkene)", 1981], ["Det felles samiske flagget blir vedtatt", 1986], ["Historjá av Marakatt-Labba er ferdig", 2007], ["Pile o'Sápmi vises for første gang i Tana", 2016], ["Den nordiske paviljongen i Venezia blir samisk", 2022]];
const stidQ = (r, n) => { const l = r.trekk(STID, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge, fra eldst til nyest.", svar: l.map(x => x[0]), losning: l.map(x => `${x[2] || x[1]}: ${x[0]}.`).join(" "), hint: "Kampen om Altavassdraget var rundt 1980." }; };
const broQ = (r, n) => { if (n < 4) { const e = r.av([6, 8, 12, 15]), f = r.av([20, 25, 30]), m = e * f; return taloppg(r, `Klassen vil brodere en felles fortelling som er **${tall(m / 100)} m** lang. Hver elev får et felt på **${e} cm**. Hvor mange felt blir det?`, f, [f + 5, f - 4, f * 2, f * 10], "felt", { losning: `${tall(m / 100)} m = ${m} cm. ${m} : ${e} = **${f}**.`, hint: "Gjør meter om til centimeter." }); } const d = r.av([4, 5]); return { type: "tall", sp: `«Historjá» er nesten **24 meter** lang, og arbeidet varte fra 2003 til 2007. Regn med **${d} år** og 24 m. Hvor mange centimeter ble det i gjennomsnitt **per måned**?`, svar: 2400 / (d * 12), enhet: "cm", losning: `24 m = 2400 cm. ${d} år = ${d * 12} måneder. 2400 : ${d * 12} = **${tall(2400 / (d * 12))} cm** i måneden. Alt er sydd for hånd, og planleggingen kommer i tillegg.`, hint: "Regn om til centimeter og måneder." }; };
lag({
  id: "kh9-samisk", kap: "Kunst og samfunn", navn: "Samisk samtidskunst", ikon: "Dáidda", om: "Kunst fra Sápmi som forteller, sørger, ler og krever noe, akkurat nå.",
  forklar: () => [
    { t: "Et broderi på lin, nesten 24 meter langt. Britta Marakatt-Labba brukte årene fra 2003 til 2007 på *Historjá*. Gudinner, reinflokker, skoger og opprør går fra den ene enden til den andre, sting for sting. Hvorfor sy en historie i stedet for å skrive den?" },
    { t: "**Duodji** (nordsamisk) er samisk håndverk og kunsthåndverk. **Dáidda** (nordsamisk) er et nyere ord for kunst. Skillet er ikke skarpt. Mange samiske kunstnere bruker kunnskapen fra duodji i arbeider som vises på store museer verden over." },
    { t: "**John Savio** (1902–1938) skar bilder av livet med rein i tre. Han fikk liten suksess mens han levde. I dag har han sitt eget museum i Kirkenes. Se hvordan tauet binder mannen og dyret sammen.", f: F.kunstverk("savio_sarvvis", { tittel: true, maks: 340 }) },
    { t: "I 1978 startet åtte unge kunstnere **Mázejoavku** (nordsamisk), Masi-gruppen. De ville at samisk kunst skulle være samtidskunst på egne vilkår. Samtidig pågikk kampen mot utbyggingen av Alta-Kautokeinovassdraget. I Marakatt-Labbas *Garjját* (nordsamisk: Kråkene) fra 1981 blir kråker til politifolk." },
    { t: "Kunst kan også hevde retten til **navn og symboler**. Synnøve Persen laget utkast til et samisk flagg i 1977. Hans Ragnar Mathisen tegnet kart over Sápmi med samiske stedsnavn. Når et navn står på kartet, blir stedet lest på en annen måte." },
    { t: "**Máret Ánne Sara** stablet reinskaller i Tana i 2016, og senere foran Stortinget. *Pile o'Sápmi* var en protest mot at staten krevde færre rein, mens broren hennes hadde sak mot staten. Verket kan ikke skilles fra saken det handler om." },
    { t: "**Med respekt:** Du kan arbeide med de samme temaene: hjem, dyr, urett og fellesskap. Men gákti (nordsamisk: kofte), tegnene på den samiske trommen og bånd som viser slekt, er ikke mønstre å låne. Si alltid hvem som har inspirert deg, og oppgi språket når du bruker samiske ord.", f: F.drakt("karasjok", { b: 150 }) },
    { t: "**Prøv selv (60 minutter):** Fortell noe som har skjedd der du bor, i en smal, lang remse. Du trenger et papir på 10 · 100 cm, tusj, eller stoff og broderigarn. Bruk små figurer, mye tomrom og ingen ord. Velg selv om det går fra venstre mot høyre.\n\n**Slik vet du at det virker:** En annen skal kunne peke på begynnelsen, vendepunktet og slutten." }
  ],
  X: [[1.6, 1, 4, hvemQ], [1.1, 2, 5, stidQ], [.7, 2, 5, broQ]],
  I: [{ b: "verk_savio_sarvvis", n: [1, 3], sp: "Hva står spørsmålstegnet på i tresnittet?", d: `1 # rein # reinen # stritter imot
1 # tau # tauet # binder mannen og dyret sammen
1 # mann # mannen som trekker # lener seg bakover
2 # hjelper # hjelperen # kommer til med et tau
2 # fjell # fjellene # viser at vi er på vidda` }],
  T: `2 # Tegn en fortelling i en lang remse med små figurer og mye tomrom. # Minst tre hendelser er med|Figurene er små i forhold til arket|Det er tomrom mellom hendelsene # Tomrommet gir tid mellom hendelsene, omtrent som en pause når noen forteller. # # liggende
4 # Tegn et kart over et sted du kjenner, med navn som bare du og vennene dine bruker. # Minst fem steder har navn|Kartet har et tegn for deg selv|Navnene forteller hva som skjer der # Et kart viser hva noen synes er viktig. Da er det en form for makt å få sette navnene. # # liggende`,
  Q: `1 # Hva betyr **duodji** på nordsamisk? # samisk håndverk # en samisk sang uten ord|et telt av reinskinn|et kart over Sápmi # Ordet brukes både om det å lage og om det som blir laget. # Det har med hendene å gjøre.
1 # Hva er **Sápmi**? # området til det samiske folket # en samisk kunstner fra Karasjok|et museum i Tromsø|et samisk ord for maleri # Det strekker seg over deler av Norge, Sverige, Finland og Russland. # Det er et sted, og det går over landegrenser.
1 # Hvilken teknikk bruker **Britta Marakatt-Labba** mest? # broderi på lin # oljemaling på tre|støping i bronse|sprayfarge på mur # Små figurer sydd med tynn tråd forteller store historier. # Hun trenger nål og tråd.
1 # Hvilken teknikk er dette bildet laget med? # tresnitt # broderi|akvarell|fotografi # John Savio skar bort det som skulle bli lyst. Det som sto igjen, ga svart farge. # Se på de korte, skarpe kuttene. # a:savio_sarvvis
1 # Hva er riktig om samisk kunst? # Den lages i dag også. # Den tok slutt på 1800-tallet.|Den er bare gamle bruksting.|Den er bare laget for turister. # Nålevende samiske kunstnere vises på store museer i mange land. # Hvilket årstall hører Pile o'Sápmi til?
2 # Hva var **Mázejoavku** (nordsamisk, Masi-gruppen)? # en gruppe unge samiske kunstnere # et reindriftslag i Finland|et teater i Oslo|en avis på samisk # Den startet i 1978 med åtte medlemmer, blant dem Synnøve Persen og Britta Marakatt-Labba. # «Joavku» betyr gruppe.
2 # Hvilke to farger har Savio lagt på det svarte trykket i himmelen og snøen? # gult og lyseblått # rødt og grønt|lilla og oransje|bare gråtoner # Savio trykte i svart og malte fargene på for hånd. Få farger gjør dem sterke. # Se på himmelen og på snøen. # a:savio_gumppet
2 # Hva laget **Synnøve Persen** i 1977? # et utkast til samisk flagg # en skulptur av is|et samisk alfabet|en film om reindrift # Det var rødt, gult og blått. Flagget som ble vedtatt i 1986, er tegnet av Astrid Båhl og har en ring. # Hva trenger et folk for å bli sett?
2 # Hva er **Pile o'Sápmi** bygd av? # reinskaller # drivved|steiner fra Alta|brukte skistaver # Máret Ánne Sara viste det første gang i Tana i 2016. # Hva er saken i verket: rein, fisk eller skog?
2 # Hva gjorde Iver Jåks som var **uvanlig** for skulptur? # Han lot materialene forgå ute. # Han malte skulpturene med gull.|Han laget dem bare på papir.|Han brukte bare plast fra fabrikker. # De fleste skulpturer er laget for å vare. Hos ham er det å bli borte en del av verket. # Hva skjer med tre og skinn ute?
3 # Hvorfor er et **kart** med samiske stedsnavn et politisk kunstverk? # Det viser hvem som får sette navn på landet. # Det gjør det lettere å gå på tur.|Alle kart er laget av politikere.|Det viser at de norske navnene er feil stavet. # Mange samiske navn ble byttet ut eller utelatt på offisielle kart. Mathisen satte dem tilbake. # Hva skjer med et navn som aldri skrives?
3 # I *Garjját* (nordsamisk: Kråkene) blir en flokk kråker til politi. Hvilket virkemiddel er det? # metafor # perspektiv|gjentakelse|rutenett # En metafor viser noe som noe annet. Broderiet er fra 1981 og handler om Alta-aksjonen. Kråkene får oss til å kjenne uroen før vi vet hva det gjelder. # Er det egentlig kråker?
3 # Hvorfor er det viktig å skrive hvilket **samisk språk** et ord kommer fra? # Det finnes flere samiske språk. # Ordene er hemmelige ellers.|Ingen forstår samisk uten det.|Bare ett av språkene er lov å skrive. # Kofte heter gákti på nordsamisk, gáppte på lulesamisk og gapta på sørsamisk. # Er «skandinavisk» ett språk?
3 # Hva er spesielt med **Girjegumpi** av Joar Nango? # Det er et bibliotek som reiser. # Det er et hus av is.|Det er et maleri av en hytte.|Det er et kart sydd på skinn. # *Girji* er bok, og *gumpi* er en liten hytte på meier (nordsamisk). Folk kan komme inn, lese og snakke sammen. # Navnet er satt sammen av to ord.
3 # Reinen stritter imot, og tauet er stramt. Hva gjør den **tomme** flaten rundt med bildet? # Den gjør kampen mellom de to tydelig. # Den viser at kunstneren ble lei.|Den viser at det er midnatt.|Den gjør at tauet forsvinner. # Den hvite flata er snø og ro. Mot den blir hver bevegelse sterk. # Dekk til bakgrunnen i tankene. # a:savio_sarvvis
4 # Pile o'Sápmi sto først i Tana og senere foran Stortinget. Hva gjorde **stedet** med verket? # Det pekte på dem som tar avgjørelsene. # Det gjorde skallene mindre synlige.|Det gjorde verket til et monument over dyr.|Det viste at verket ikke passet på museum. # Den samme haugen betyr noe annet på en slette enn foran et parlament. En senere utgave er i Nasjonalmuseet. # Hvem går forbi på de ulike stedene?
4 # I 2022 var den nordiske paviljongen på Veneziabiennalen samisk for første gang. Hvorfor ble det regnet som en **stor hendelse**? # Samene ble vist som et eget folk. # Det var første gang Norge var med.|Paviljongen ble bygd på nytt av samer.|Det var første gang kunst ble vist i Venezia. # Paviljongen deles vanligvis av landene Norge, Sverige og Finland. Nå fulgte den ikke statsgrensene. # Hvem pleier paviljongene å representere?
4 # En klesbutikk selger et skjørt med et «inspirert av samene»-mønster tatt fra en gákti (nordsamisk: kofte). Hva er det **viktigste** problemet? # Tilhørighet blir brukt som pynt. # Skjørtet er for dyrt til å brukes hver dag.|Mønsteret er gammeldags.|Butikken burde brukt flere farger. # Gákti forteller hvem noen er. Spør, samarbeid og betal, eller lag noe eget. # Hva forteller en gákti?
4 # Tekstil ble lenge regnet som «håndarbeid» og ikke som kunst. Hva har samiske kunstnere **bidratt** til? # at tråd og stoff tas på alvor # at museene har sluttet å vise maleri|at broderi er blitt gratis|at bare tekstil regnes som kunst # Marakatt-Labba var med på Documenta 14 i 2017 og hadde egen utstilling i Nasjonalmuseet i 2024. # Hvem bestemte hva som var «ekte» kunst?
4 # Kunstverk om reindrift tar opp en konflikt mellom et folks rett og statens regler. Hva kan **kunsten** gjøre som et lovforslag ikke kan? # vise hva saken betyr for noen # bestemme hvem som har rett|endre loven samme dag|bevise at den ene parten lyver # Den kan ikke avgjøre saken, men den kan gjøre den umulig å overse. # Hva husker du best: en paragraf eller et bilde?
5 # Klassen vil hedre samisk kunst på 6. februar. Hvilken plan viser mest **respekt**? # lære om én nålevende kunstner og lage noe eget # tegne av tegnene på en samisk tromme|sy gáktier av papir og gå i tog med dem|lage reinsdyr og skrive «samekunst» på veggen # Den gir oppmerksomhet til kunstneren og bruker metoden uten å låne symboler som ikke er deres. # Hva er deres eget, og hva er noen andres?
5 # Noen sier at Pile o'Sápmi er **politikk og ikke kunst**. Hva er det beste svaret? # Et verk kan være begge deler på en gang. # De har rett, for kunst må være nøytral.|De tar feil, for verket har ikke noe budskap.|Det avgjøres av om verket er vakkert. # Form, materiale og sted er valgt med omhu, og saken er virkelig. Mange av verkene vi kaller klassikere, var politiske da de kom. # Må du velge?
5 # Et museum har en samling samiske bruksting uten navn på dem som laget dem. Hva er det beste **første** steget? # søke etter opphavet sammen med samiske miljøer # skrive «ukjent» og la det bli med det|kaste ting uten kjent opphav|gi dem navn museet selv finner på # Navnene mangler ofte fordi ingen spurte. Folk i området kan kjenne igjen arbeid, bånd og steder. # Hvem kan vite noe som museet ikke vet?
5 # Dere vil lage en remse om en konflikt i egen kommune, inspirert av Marakatt-Labba. Hva bør stå på **merkelappen**? # hvem som har inspirert dere # at verket er samisk|bare tittelen, for resten er opplagt|at dere har kopiert et broderi # Å lære av en metode er lov og vanlig. Å si hvor den kommer fra, er en del av håndverket. # Hva ville du selv ønsket hvis noen lærte av deg?`,
  P: `1 # Samisk kunst lages også i dag. # Samisk kunst hører bare til i fortiden.
1 # Broderi kan være samtidskunst. # Broderi er bare pynt på duker.
2 # Det finnes flere samiske språk. # Alle samer snakker det samme språket.
2 # Mázejoavku startet i 1978. # Den første samiske kunstneren kom etter 2000.
3 # Et kart kan være et kunstverk med et budskap. # Et kart er alltid nøytralt.
3 # Samiske kunstnere arbeider med mange ulike teknikker. # All samisk kunst er laget av reinhorn.
4 # Stedet et verk vises på, kan endre betydningen. # Et kunstverk betyr det samme uansett hvor det står.
4 # Gákti viser hvor noen hører til. # Gákti er et kostyme alle kan bruke til fest.
5 # Du kan lære av en metode uten å kopiere symboler. # Man kan ikke lære noe av en annen kultur uten å stjele.
5 # Et verk kan være kunst og politikk samtidig. # Når kunst tar stilling, slutter den å være kunst.`,
  B: `1 # duodji # samisk håndverk og kunsthåndverk (nordsamisk)
1 # Sápmi # området der samene har levd fra gammelt av
2 # dáidda # kunst (nordsamisk)
2 # duojár # en som lager duodji (nordsamisk)
2 # joavku # gruppe (nordsamisk)
3 # metafor # noe som vises som noe annet
3 # installasjon # kunstverk som fyller et sted
3 # guksi # kopp skåret av tre (nordsamisk)
4 # fornorsking # politikk som presset samer og kvener til å bli norske
4 # paviljong # bygning der et land viser kunst
5 # urfolk # folk som var i et område før dagens stater fikk makten
5 # kulturell appropriering # å ta noe fra en kultur på en urettmessig måte`,
  K: `2 # Hvordan blir et tresnitt som Savios til? # tegn motivet på treplata|skjær bort det som skal bli lyst|rull på svart farge|legg papiret på og gni|løft av trykket|mal farger på for hånd # # Når kan fargene males på?
3 # Fra idé til brodert fortelling: Hva er en god rekkefølge? # velg historien|tegn den i en remse|overfør tegningen til stoffet|sy de viktigste figurene|fyll ut med mindre sting # # Hva må være bestemt før nålen kommer fram?
4 # Dere vil arbeide med et samisk tema. Hva er en god rekkefølge? # finn ut hvem som har laget kunsten|les hva kunstneren selv sier om den|finn et tema som også gjelder dere|lag et uttrykk som er deres eget|skriv hvem som har inspirert dere # # Først forstå, så lage.`,
  Y: `1 # Samisk håndverk heter [duodji|dáidda] på nordsamisk. Kunst heter [dáidda|duodji]. #
2 # John Savio laget [tresnitt|broderier]. Britta Marakatt-Labba lager [broderier|tresnitt]. #
3 # Pile o'Sápmi er laget av [reinskaller|snø] og kunne sees foran [Stortinget|Slottet]. #
4 # Kofte heter [gákti|girji] på nordsamisk og [gapta|guksi] på sørsamisk. #
5 # Samene er et [urfolk|naboland], og Sápmi går over [fire|to] land. #`,
  S: [{ n: [2, 5], sp: "Er dette å lære av samisk kunst, eller å ta noe som ikke er ditt?", k: ["Lære av", "Ta noe"], hint: "Er det en metode eller et tema, eller er det et tegn på hvem noen er?", t: `0 # sy en egen fortelling i en lang remse
0 # skjære et tresnitt av et dyr du kjenner
0 # tegne et kart med lokale navn
0 # bruke materialer som får forgå ute
0 # skrive hvem som har inspirert deg
1 # kopiere tegn fra en samisk tromme
1 # sy en gákti som karnevalsdrakt
1 # selge mønsteret fra et slektsbånd
1 # kalle eget arbeid for ekte duodji
1 # bruke et bilde uten å nevne kunstneren` }],
  rask: `Broderer på lin # Marakatt-Labba # Savio|Nango|Mathisen
Tresnitt fra vidda # John Savio # Iver Jåks|Outi Pieski|Joar Nango
Reisende bibliotek # Joar Nango # John Savio|Synnøve Persen|Iver Jåks
Kart over Sápmi # H.R. Mathisen # John Savio|Outi Pieski|Máret Ánne Sara
Reinskaller som protest # Máret Ánne Sara # Synnøve Persen|Iver Jåks|John Savio
Utkast til flagg, 1977 # Synnøve Persen # Outi Pieski|Joar Nango|Iver Jåks
Samisk håndverk # duodji # dáidda|joavku|girji
Kunst på nordsamisk # dáidda # duodji|guksi|gákti
Masi-gruppen startet # 1978 # 1905|1945|2008
Sápmi går over # 4 land # 1 land|2 land|7 land
Samisk flagg vedtatt # 1986 # 1814|1977|2022
Kofte på nordsamisk # gákti # gumpi|girji|guksi`
});

}
