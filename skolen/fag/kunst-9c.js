/* Skolen: kunst og håndverk, 9. trinn, del 3: rom i perspektiv, modell og byrom.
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

/* ============================== 8. ROM OG GATE I PERSPEKTIV ============================== */
const persQ = (r, n) => { const y = r.av(["ovenfra", "nedenfra"]), m = r.av(["rom", "gate", "kasser"]), x = m === "kasser" ? null : r.av(["venstre", "hoyre", null]), mv = { rom: "rommet", gate: "gata", kasser: "kassene" }[m], mx = x === "venstre" ? [220, 320] : x === "hoyre" ? [60, 160] : null; return { type: "sim", sp: `Still perspektivet så vi ser ${mv} **${y === "ovenfra" ? "høyt ovenfra" : "lavt nedenfra"}**${x ? ` og mest av **${x === "venstre" ? "venstre" : "høyre"} side**` : ""}.`, sim: "perspektiv1", start: { motiv: m, vx: 190, vy: 125, linjer: "ja" }, vis: ["vx", "vy", "linjer"], maal: { y: y === "ovenfra" ? [60, 92] : [162, 200], ...(mx ? { x: mx } : {}) }, riktige: { motiv: m, vx: x === "venstre" ? 260 : x === "hoyre" ? 110 : 190, vy: y === "ovenfra" ? 75 : 180, linjer: "ja" }, losning: `Horisonten er øyehøyden din. Ligger den **${y === "ovenfra" ? "høyt i bildet" : "lavt i bildet"}**, står øynene ${y === "ovenfra" ? "høyt" : "nær bakken"}.${x ? ` Når forsvinningspunktet flyttes mot ${x === "venstre" ? "høyre, blir venstre" : "venstre, blir høyre"} side bredere.` : ""}`, hint: "Begynn med horisonten. Den sier hvor høyt øynene er." }; };
const toQ = (r, n) => { const t = r.sjanse(.5); return { type: "sim", sp: t ? "Still forsvinningspunktene så huset ser **naturlig eller rolig** ut, uten å virke forvridd." : "Still forsvinningspunktene så huset ser **tett på og dramatisk** ut.", sim: "perspektiv2", start: t ? { d: 380, vy: 150, hoy: 120, linjer: "ja" } : { d: 860, vy: 150, hoy: 120, linjer: "ja" }, vis: ["d"], maal: { avstand: t ? [500, 1000] : [360, 470] }, riktige: { d: t ? 700 : 400, vy: 150, hoy: 120, linjer: "ja" }, losning: t ? "Langt mellom punktene gir slake linjer, som når du ser huset på avstand. Ofte må punktene ligge **utenfor arket**. Fest et ekstra ark på hver side når du tegner." : "Når punktene ligger tett, faller linjene bratt. Det ser ut som du står helt inntil hjørnet.", hint: "Hva skjer med linjene i taket når punktene flyttes?" }; };
const krympQ = (r, n) => { const a = r.av([2, 3, 4, 5]), f = r.av([2, 3, 4]), s = r.av([6, 8, 9, 12, 15, 18].filter(x => x * 10 % f === 0)), sv = runde(s / f, 1); return taloppg(r, `En person som står **${a} m** unna, blir **${s} cm** høy på tegningen. En like høy person står **${a * f} m** unna. Hvor høy blir den på tegningen?`, sv, [s - f, runde(s / (f * f), 1), s * f, runde(s / f + 1, 1), s], "cm", { losning: `${a * f} m er ${f} ganger så langt unna. Da blir høyden ${s} : ${f} = **${tall(sv)} cm**. Dobbel avstand gir halv størrelse, ikke litt mindre.`, hint: "Hvor mange ganger så langt unna er den andre personen?" }); };
const horQ = (r, n) => { const o = r.av([1.5, 1.6]), u = r.av([1, 2, 2.5, 4]), k = r.av([2, 3, 4, 5]), sv = runde(o * (1 + k), 1); return { type: "tall", sp: `Du tegner på flat mark, og øynene dine er **${tall(o)} m** over bakken. På tegningen er det **${tall(u)} cm** fra foten av et tre opp til horisonten, og **${tall(u * k)} cm** fra horisonten til toppen. Hvor høyt er treet i virkeligheten?`, svar: sv, enhet: "m", losning: `Horisonten treffer alt i øyehøyde, så ${tall(u)} cm svarer til ${tall(o)} m. Over horisonten er det ${tall(u * k)} : ${tall(u)} = ${k} ganger så mye, altså ${tall(runde(o * k, 1))} m. Treet er ${tall(o)} + ${tall(runde(o * k, 1))} = **${tall(sv)} m**.`, hint: "Alt som ligger under horisonten på treet, er like høyt som øynene dine." }; };
Object.assign(FIG, { romhoy: () => F.perspektiv("rom", { x: 190, y: 75 }), romside: () => F.perspektiv("rom", { x: 300, y: 125 }), gatelav: () => F.perspektiv("gate", { x: 190, y: 185 }), gatelinje: () => F.perspektiv("gate", { linjer: true }), hustaett: () => F.topunkt({ avstand: 380, linjer: true }), huslangt: () => F.topunkt({ avstand: 900, linjer: true }), kasser9: () => F.perspektiv("kasser", { linjer: true }) });
lag({
  id: "kh9-romtegning", kap: "Rom og sted", navn: "Rom og gate i perspektiv", ikon: "⟩·⟨", om: "Finn horisonten først, og la linjene falle på plass.",
  forklar: () => [
    { t: "Stå midt i en lang korridor. Gulvlister, taklister og dørrekker er parallelle, men de ser ut til å løpe mot **ett punkt**. Perspektiv er å tegne det øyet ser, ikke det du vet.", f: F.perspektiv("rom", { x: 190, y: 120, linjer: true }) },
    { t: "**Horisontlinjen** er alltid i høyde med øynene dine. Sitter du, er den lav. Står du på en stol, er den høy. Derfor bestemmer du horisonten før du tegner noe annet.", f: rad([[F.perspektiv("rom", { x: 190, y: 75 }), "høye øyne"], [F.perspektiv("rom", { x: 190, y: 185 }), "lave øyne"]], 170) },
    { t: "Med **ett forsvinningspunkt** ser du rett mot en vegg eller nedover en gate:\n- Loddrette linjer forblir loddrette.\n- Vannrette linjer på tvers forblir vannrette.\n- Alt som går **innover**, peker mot punktet.", f: F.bilde("perspektivrom", { navn: true }) },
    { t: "Står du mot **hjørnet** av et hus, trenger du **to forsvinningspunkter** på samme horisont. Venstre vegg går mot det ene, høyre vegg mot det andre. Bare de loddrette linjene er uendret.", f: F.topunkt({ avstand: 520, linjer: true }) },
    { t: "Ligger de to punktene for tett, ser huset ut som en baug på et skip. Flytt dem fra hverandre. Prøv her, og se når det begynner å se riktig ut.", f: F.sim("perspektiv2", { d: 400 }) },
    { t: "Avstand krymper med regler: **Dobbelt så langt unna blir halvparten så stort.** På flat mark treffer horisonten alle like høye mennesker på samme sted, for eksempel i øynene. Det gjør det lett å plassere folk riktig.", f: F.perspektiv("gate", { linjer: true }) },
    { t: "Sentralperspektivet ble utviklet i Firenze på 1400-tallet, blant annet av Brunelleschi og Alberti. Det er **én** måte å vise rom på. Japanske tresnitt, gamle bønnebøker og barnetegninger bruker andre, uten å være feil av den grunn.", f: F.kunstverk("paris_regn", { tittel: true, maks: 320 }) },
    { t: "**Prøv selv (45 minutter):** Du trenger ark, blyant, linjal og viskelær. Sett deg i enden av en gang eller et rom. Tegn horisonten i øyehøyde, sett punktet, og tegn bakveggen. Trekk lette linjer fra punktet gjennom hjørnene, og legg inn dør og vindu.\n\n**Slik vet du at det virker:** Legg linjalen langs taklisten, gulvlisten og toppen av døra. Alle tre skal treffe det samme punktet.", f: F.tegnesteg("rom", "ferdig") }
  ],
  X: [[1.2, 1, 5, persQ], [.8, 3, 5, toQ], [1.1, 2, 4, krympQ], [1.1, 4, 5, horQ]],
  I: [{ b: "perspektivrom", n: [1, 4], d: `1 # horisont # horisontlinjen # ligger i høyde med øynene dine
1 # punkt # forsvinningspunktet # er stedet der linjene innover møtes
2 # dybde # en dybdelinje # går innover i bildet
2 # loddrett # en loddrett linje # blir stående rett opp og ned` }],
  T: `1 # Tegn et tomt rom med ett forsvinningspunkt. # Horisonten er tegnet lett|Bakveggen er et rektangel|Linjene fra de fire hjørnene peker mot samme punkt # Begynn med bakveggen. Er den liten, blir rommet dypt. Er den stor, blir rommet grunt. # steg:rom # kvadrat
3 # Tegn et hus fra hjørnet med to forsvinningspunkter. # Begge punktene ligger på samme horisont|Hjørnet nærmest deg er den lengste loddrette streken|Vinduene følger linjene på sin vegg # Venstre vegg går til venstre punkt og høyre vegg til høyre. Loddrette linjer er fortsatt loddrette. # steg:gate # kvadrat
5 # Tegn en gate sett fra bakken, med en person langt unna og en nær. # Horisonten ligger lavt i bildet|Husene fortsetter høyt over horisonten|Den nære personen er mye større enn den fjerne # Når øynene er ved bakken, ligger horisonten lavt, og alle som står, rager over den. # # liggende`,
  Q: `1 # Hvor ligger **horisontlinjen** når du tegner det du ser? # i høyde med øynene dine # alltid midt på arket|øverst, der himmelen slutter|langs gulvet foran føttene dine # Når du reiser deg, følger horisonten med opp. # Hva skjer med horisonten når du setter deg?
1 # Hva skjer med parallelle linjer som går **innover** i et rom med ett forsvinningspunkt? # De møtes i ett punkt. # De blir liggende like langt fra hverandre.|De bøyer seg til en bue.|De krysser hverandre foran i bildet. # Taklisten og gulvlisten på samme vegg peker mot det samme stedet. # Se for deg skinnene på en jernbane.
1 # Hvordan tegner du de **loddrette** linjene i et rom med ett forsvinningspunkt? # rett opp og ned # skrått mot midten av arket|som buer langs veggene|bare med stiplet strek # Dører, hjørner og bordbein står loddrett. Bare linjene innover skal mot punktet. # Hvordan står en dørkarm?
1 # Hvem ser størst ut på tegningen når to er like høye? # den som står nærmest # den som står lengst unna|den som har mørkest klær|den som står ved siden av en dør # Størrelsen på arket forteller om avstand. # Hold en hånd foran et hus langt unna.
1 # Hvor mange forsvinningspunkter trenger du når du ser rett nedover en gate? # ett # to|fire|ingen # Alt som går innover, løper mot det samme punktet på horisonten. # Hvor mange retninger går innover? # gatelinje
2 # Hvorfra er dette rommet sett? # fra høyt oppe, som fra en stige # fra gulvet|gjennom et nøkkelhull i døra|fra en som sitter i en lav stol # Horisonten ligger høyt i bildet, og derfor ser vi mye av gulvet og bordplata. # Ser du mest av gulvet eller taket? # romhoy
2 # Hvorfor ser vi mer av den ene sideveggen her? # Forsvinningspunktet ligger ikke midt i rommet. # Den ene veggen er høyere enn den andre.|Horisonten er skrå i dette bildet.|Rommet har egentlig bare én vegg. # Når punktet flyttes mot den ene siden, blir veggen på den siden smal og den andre bred. # Hvor møtes linjene? # romside
2 # Du står med øynene i høyde med ei hylle. Hvordan ser hylleplata ut? # som en strek # som en bred firkant sett ovenfra|som en firkant sett nedenfra|den er helt usynlig, også kanten # Når en flate ligger akkurat i øyehøyde, ser du verken oversiden eller undersiden. # Prøv med en bok foran øynene.
2 # Hva bør du tegne **først**? # horisonten # mønsteret på teppet|håndtaket på døra|bildet på veggen # Alt annet måles mot horisonten og punktet. Detaljer kommer sist. # Hva er alt det andre avhengig av?
2 # Hva heter det når to vegger går mot hvert sitt punkt på horisonten? # perspektiv med to forsvinningspunkter # fugleperspektiv|luftperspektiv|verdiperspektiv # Du ser hjørnet av bygget. Det kalles også vinkelperspektiv. # Hvor mange retninger går linjene i? # huslangt
3 # Døra på en vegg som går innover, skal tegnes. Hva gjør du med toppen av døra? # lar den peke mot forsvinningspunktet # tegner den vannrett, uansett vegg|lar den peke mot hjørnet av arket|tegner den som en liten bue # Den øverste kanten på døra er parallell med taklisten, så de skal til samme punkt. # Hvilken annen linje på veggen er den parallell med?
3 # Hvor er **midten** av en vegg som går innover i bildet? # der diagonalene krysser hverandre # nøyaktig midt mellom kantene målt med linjal|alltid på horisonten|like ved kanten som er nærmest # Den fjerne halvdelen ser smalere ut. Tegn to diagonaler på veggen, så gir krysset den riktige midten. # Er de to halvdelene like brede på arket?
3 # Hvorfor ser dette huset ut som det stikker mot oss? # Forsvinningspunktene ligger for tett. # Taket er for rødt til resten av bildet.|Horisonten er tegnet i to høyder.|De loddrette linjene er tegnet skrå. # Linjene faller brattere jo nærmere punktene er. Flytt dem fra hverandre, gjerne utenfor arket. # Se på hvor bratt taket heller. # hustaett
3 # Horisonten går gjennom øynene til en voksen som står langt unna. En like høy voksen kommer nærmere på flat mark. Hvor går horisonten da? # fortsatt gjennom øynene # gjennom knærne|langt over hodet|under skoene # Er dere like høye og marka er flat, er horisonten i øyehøyde på alle avstander. Bare føttene kommer lavere på arket. # Hva er lik høyde for dere begge?
3 # Flisene på gulvet er like store i virkeligheten. Hvordan blir avstanden mellom linjene på tvers når de kommer lenger bort? # mindre og mindre # like stor hele veien|større og større|først mindre, så større # Tegner du dem med lik avstand, ser gulvet ut som en vegg. # Hvordan ser svillene i et jernbanespor ut langt borte?
4 # I dette bildet av en gate i Paris er folkene til høyre svært store. Hva oppnår maleren med det? # Vi føler at vi selv går på fortauet. # Vi ser at de to var uvanlig høye.|Vi forstår at gata er kort.|Vi ser hvem som eide husene bak. # Den store forskjellen mellom nær og fjern trekker oss inn i bildet. # Hvor står du når du ser bildet? # a:paris_regn
4 # Du ser opp langs en skyskraper, og også de loddrette linjene løper sammen. Hva trengs i tegningen? # et tredje forsvinningspunkt høyt over horisonten # en horisont i toppen av bygget|to horisonter over hverandre|bare ett punkt, men lavere # Ser du ned fra taket, ligger det tredje punktet langt under horisonten. # Hvor peker linjene som går oppover?
4 # Soverommet til Vincent van Gogh følger ikke perspektivet nøyaktig. Hva er den **beste** måten å snakke om det på? # Skjevheten er et valg som gir rommet særpreg. # Bildet er mislykket, for linjene stemmer ikke.|Alle malte slik før linjalen ble oppfunnet.|Rommet hadde sikkert buede vegger. # Perspektiv er et verktøy. En kunstner kan velge å bryte det for å vise hvordan noe føles. # Hva gjør de skrå linjene med stemningen? # a:soverommet
4 # En eiendomsmegler tar bilde av et lite rom fra hjørnet med svært vid linse. Hva skjer med rommet på bildet? # Det ser dypere ut enn det er. # Det ser mindre og lavere ut enn det er.|Det blir ingen forskjell, for foto lyver ikke.|Bare fargene i rommet blir endret. # Nære ting blir store og fjerne ting små, akkurat som når forsvinningspunktene ligger tett. # Hva skjer med avstanden mellom nær og fjern?
4 # På siden fra bønneboka er bygningen malt uten ett felles forsvinningspunkt. Hva er en rimelig forklaring? # Det viktige var fortellingen, ikke det nøyaktige rommet. # Malerne kunne ikke tegne rette linjer.|Bygninger så slik ut på 1400-tallet.|Siden er brettet, så linjene ble skjeve. # Boka er fra 1405–1408/09. Det nøyaktige sentralperspektivet ble utviklet litt senere, i Firenze. # Når ble sentralperspektivet utviklet? # a:belles_heures
5 # Du har tegnet et rom der bordet ser ut som det sklir ned av gulvet. Hva er mest sannsynlig feil? # Bordet peker mot et annet punkt enn gulvet. # Bordet er tegnet med for tykk strek.|Rommet mangler et vindu på den ene veggen.|Horisonten er tegnet for lett. # Står bordet parallelt med veggene, må kantene gå til det samme punktet som gulvlistene. # Legg linjalen langs kanten av bordet.
5 # En stol står **skrått** i et rom som ellers har ett forsvinningspunkt. Hva trenger stolen? # egne forsvinningspunkter på den samme horisonten # det samme punktet som veggene|en egen horisont litt høyere oppe|ingen punkter, for den er liten # Alle ting i rommet deler horisont, men hver retning har sitt eget punkt. # Er stolen parallell med veggene?
5 # Et dataspill viser byen **uten** at ting blir mindre langt borte. Hva er fordelen for spilleren? # Alle bygninger kan måles og sammenliknes. # Byen ser mer ut som et ekte fotografi.|Horisonten blir lettere å finne.|Det blir plass til færre bygninger. # Slik framstilling kalles aksonometrisk. Den passer når oversikt er viktigere enn følelsen av å være der. # Når er det nyttig at like ting er like store?
5 # Du skal vise naboene hvordan et planlagt hus blir. Fra hvilken **øyehøyde** er tegningen mest ærlig? # fra høyden til en som går forbi # fra en drone over taket|fra bakken, så huset virker størst mulig|fra langt unna, så huset virker lite # Horisonten kan brukes til å få et bygg til å virke mindre eller større. Vis det slik folk faktisk kommer til å se det. # Hvor kommer naboene til å stå?`,
  P: `1 # Horisonten følger øyehøyden din. # Horisonten ligger alltid midt på arket.
1 # Loddrette linjer er loddrette i perspektiv med ett punkt. # Alle linjer skal mot forsvinningspunktet.
2 # Det som er dobbelt så langt unna, ser halvparten så stort ut. # Størrelsen minker litt og like mye for hver meter.
2 # To forsvinningspunkter ligger på samme horisont. # Hvert forsvinningspunkt har sin egen horisont.
3 # Midten av en skrå vegg finnes med diagonaler. # Midten av en skrå vegg måles med linjal.
3 # Forsvinningspunkter kan ligge utenfor arket. # Forsvinningspunktene må alltid få plass på arket.
4 # Sentralperspektiv er én av flere måter å vise rom på. # Bilder uten sentralperspektiv er tegnet feil.
4 # Høye bygg kan trenge tre punkter. # Mer enn to forsvinningspunkter finnes ikke.
5 # Kunstnere kan bryte perspektivet med vilje. # Skjevt perspektiv viser alltid at kunstneren ikke kunne det.
5 # Valg av øyehøyde kan påvirke hva folk mener om et bygg. # En perspektivtegning er alltid nøytral.`,
  B: `1 # horisontlinje # linje i høyde med øynene dine
1 # forsvinningspunkt # stedet der linjene innover møtes
1 # øyehøyde # hvor høyt over bakken du ser fra
2 # sentralperspektiv # perspektiv med ett forsvinningspunkt
2 # vinkelperspektiv # perspektiv med to forsvinningspunkter
2 # dybdelinje # strek som går innover i bildet
3 # fugleperspektiv # sett ovenfra
3 # froskeperspektiv # sett nedenfra
3 # diagonal # strek fra hjørne til motsatt hjørne
4 # luftperspektiv # fjerne ting blir lysere og blåere
4 # forkortning # at noe ser kortere ut når det peker mot deg
5 # aksonometri # romtegning der parallelle linjer forblir parallelle
5 # synspunkt # stedet og høyden du ser fra`,
  K: `1 # Sett tegningen av et rom i rekkefølge. # tegn horisonten|sett forsvinningspunktet|tegn bakveggen|trekk linjer gjennom hjørnene|legg til dør og vindu # # Hva må være på plass før linjene kan trekkes?
3 # Du skal tegne et hus fra hjørnet. Hva er en god rekkefølge? # tegn horisonten|sett to punkter langt fra hverandre|tegn hjørnet nærmest deg|trekk linjer til begge punktene|avslutt veggene med loddrette streker|legg til vinduer # # Det nærmeste hjørnet er målestokken for resten.
4 # Du skal finne plassen til en rekke like stolper innover i gata. Hva er rekkefølgen? # tegn den første stolpen|trekk linjer fra topp og fot til punktet|tegn den andre stolpen der du vil ha den|finn midten på den andre stolpen|trekk en linje fra toppen av den første gjennom den midten|den treffer bakkelinjen der den tredje står # # De to første bestemmer alle de andre.`,
  Y: `1 # Horisonten ligger i [øyehøyde|knehøyde]. Når du setter deg, flytter den seg [ned|opp]. #
2 # Ser vi mye av gulvet, ligger horisonten [høyt|lavt] i bildet. Ser vi mye av taket, ligger den [lavt|høyt]. #
3 # Mot et hjørne trenger du [to|ett] forsvinningspunkter, og begge ligger på [horisonten|bakken]. #
4 # Tre ganger så langt unna gir [en tredel|halvparten] av høyden. Seks ganger så langt gir [en sjettedel|en tredel]. #
5 # Ligger punktene tett, ser huset [dramatisk|rolig] ut. Flytter du dem fra hverandre, blir linjene [slakere|brattere]. #`,
  S: [{ n: [1, 4], sp: "Ett rom med ett forsvinningspunkt: Hvor skal linjen gå?", k: ["Loddrett", "Vannrett", "Mot punktet"], hint: "Går kanten opp, på tvers eller innover?", t: `0 # hjørnet i rommet
0 # siden på en dør i bakveggen
0 # bordbeinet
0 # kanten på et skap, oppover
1 # toppen av bakveggen
1 # gulvlisten på bakveggen
1 # forkanten på bordet
2 # taklisten på sideveggen
2 # gulvbordene innover
2 # sidekanten på teppet
2 # toppen av vinduet på sideveggen` }, { n: [3, 5], sp: "Ser vi motivet ovenfra eller nedenfra?", k: ["Ovenfra", "Nedenfra"], hint: "Hva er synlig: oversiden eller undersiden?", t: `0 # vi ser bordplata som en bred flate
0 # horisonten ligger helt øverst
0 # vi ser toppen av hattene
0 # gulvet fyller mesteparten av bildet
1 # vi ser undersiden av balkongen
1 # horisonten ligger ved anklene til folk
1 # hustakene er skjult av takrennene
1 # taket i rommet fyller mesteparten av bildet` }],
  rask: `Linje i øyehøyde # horisont # diagonal|kontur|bakkekant
Der linjene møtes # forsvinningspunkt # tyngdepunkt|midtpunkt|hjørne
Hus fra hjørnet, punkter # 2 # 1|4|0
Rett nedover en gate # 1 punkt # 2 punkter|3 punkter|4 punkter
Skyskraper nedenfra # 3 punkter # 1 punkt|2 punkter|ingen
Dobbelt så langt unna # halv størrelse # lik størrelse|en tredel|en firedel
12 cm ved 2 m, ved 6 m # 4 cm # 6 cm|8 cm|3 cm
Sett ovenfra # fugleperspektiv # froskeperspektiv|luftperspektiv|normalvinkel
Midten av skrå vegg # diagonaler # linjal|passer|øyemål
Fjerne fjell blir # blåere # rødere|mørkere|skarpere
Punkter for tett gir # forvridd hus # flatt hus|lite hus|rolig hus
Horisont når du sitter # lavere # høyere|uendret|borte`
});

/* ============================== 9. MODELL I MÅLESTOKK ============================== */
const M9 = [20, 25, 50, 100], TING9 = [["en dør", 2.1], ["et rom", 4], ["en vegg", 6], ["et hus", 9], ["en benk", 1.8], ["et voksent menneske", 1.7], ["en lyktestolpe", 4.5], ["en busslomme", 12]];
const malQ = (r, n) => { const m = r.av(n < 3 ? [20, 50, 100] : M9), [t, h] = r.av(TING9.filter(x => m < 100 || x[1] >= 1.7)), sv = runde(h * 100 / m, 1); if (n < 4 && r.sjanse(.6)) return taloppg(r, `Modellen er i **1:${m}**. ${stor1(t)} er **${tall(h)} m** i virkeligheten. Hvor stort blir det i modellen?`, sv, [runde(sv * 10, 1), runde(h * m / 100, 2), runde(sv * 2, 1), runde(sv / 10, 2), runde(h * 10 / m, 2)], "cm", { losning: `${tall(h)} m = ${tall(h * 100)} cm. ${tall(h * 100)} : ${m} = **${tall(sv)} cm**.`, hint: "Gjør om til centimeter, og del på målestokktallet." }); const c = r.av([2, 3, 4.5, 6, 8, 12]), v = runde(c * m / 100, 2); return { type: "tall", sp: `En vegg er **${tall(c)} cm** i en modell i **1:${m}**. Hvor mange meter er den i virkeligheten?`, svar: v, enhet: "m", losning: `${tall(c)} cm · ${m} = ${tall(runde(c * m, 1))} cm = **${tall(v)} m**.`, hint: "Nå går du fra liten til stor. Skal du gange eller dele?" }; };
const veggQ = (r, n) => { const m = r.av([10, 20, 50]), t = r.av([10, 15, 20, 25, 30]), sv = runde(t * 10 / m, 1); return taloppg(r, `En yttervegg er **${t} cm** tykk. Hvor tykk papp skal du bruke i en modell i **1:${m}** når tykkelsen også skal stemme?`, sv, [runde(sv * 10, 1), runde(t / m / 10, 2), runde(sv * 2, 1), runde(sv / 2, 2), t], "mm", { losning: `${t} cm = ${t * 10} mm. ${t * 10} : ${m} = **${tall(sv)} mm**. ${sv < 3 ? "Det er omtrent som tykk papp." : "Lim sammen flere lag papp for å få riktig tykkelse."} Tynne vegger i modellen får rommene til å virke større enn de blir.`, hint: "Regn om til millimeter før du deler." }); };
const flateQ = (r, n) => { const m = r.av([10, 20, 50, 100]), b = r.av([10, 12, 15, 20]), h = r.av([8, 10, 12]), sv = runde(b * h * m * m / 10000, 2); return { type: "tall", sp: `Gulvet i en modell i **1:${m}** er **${b} · ${h} cm**. Hvor mange kvadratmeter er det virkelige gulvet?`, svar: sv, enhet: "m²", losning: `${b} cm · ${m} = ${tall(b * m / 100)} m, og ${h} cm · ${m} = ${tall(h * m / 100)} m. ${tall(b * m / 100)} · ${tall(h * m / 100)} = **${tall(sv)} m²**. Lengdene blir ${m} ganger så store, men flata blir ${m} · ${m} = ${tall(m * m)} ganger så stor.`, hint: "Regn om begge sidene til meter først." }; };
const prisM = (r, n) => { const b = r.av([20, 24, 30]), h = r.av([12, 15, 18]), ant = r.av([4, 5, 6]), pb = 50, ph = 70, pr = r.av([15, 20, 25]), per = Math.max(Math.floor(pb / b) * Math.floor(ph / h), Math.floor(pb / h) * Math.floor(ph / b)), kl = r.av([3, 4]), tot = ant * kl, ark = Math.ceil(tot / per); return { type: "tall", sp: `${stor1(["", "", "", "tre", "fire"][kl])} grupper trenger **${ant} vegger** hver på **${b} · ${h} cm**. Et pappark er **50 · 70 cm** og koster **${pr} kr**. Alle veggene på et ark skal ligge samme vei. Hvor mange kroner koster arkene?`, svar: ark * pr, enhet: "kr", losning: `Prøv begge veier: 50 : ${b} gir ${Math.floor(pb / b)} og 70 : ${h} gir ${Math.floor(ph / h)}, altså ${Math.floor(pb / b) * Math.floor(ph / h)}. Snudd blir det ${Math.floor(pb / h)} · ${Math.floor(ph / b)} = ${Math.floor(pb / h) * Math.floor(ph / b)}. Det er plass til ${per} på et ark. ${tot} vegger trenger ${ark} ark, og ${ark} · ${pr} kr = **${ark * pr} kr**.`, hint: "Finn først hvor mange vegger som får plass på ett ark. Prøv å snu dem." }; };
const stivQ = (r, n) => { if (r.sjanse(.5)) { const k = r.av([6, 7, 8, 9, 10]); return { type: "sim", sp: `Pappveggene vakler når du dytter med **${k}**. Velg en ramme som blir mindre enn 1,5 cm skjev.`, sim: "fagverk", start: { form: "uten", kraft: k }, vis: ["form"], maal: { skjevhet: [0, 1.5] }, riktige: { form: "med", kraft: k }, losning: "En firkant kan skyves skjev i hjørnene. En skråstang deler den i to **trekanter**, og en trekant kan ikke endre form uten at en side blir lengre eller kortere.", hint: "Hvilken form kan ikke skyves skjev?" }; } const [f, t, g] = r.av([["kant", "brettet med kantene opp", 4], ["bue", "formet som en bue", 6], ["brettet", "brettet som et trekkspill", 18]]); return { type: "sim", sp: `Et tak av papir er **${t}**. Hvor mye bærer det **akkurat** før det gir etter?`, sim: "papirprofil", start: { form: f, last: 0 }, vis: ["last"], maal: { vekt: [g * 10, g * 10] }, riktige: { form: f, last: g }, losning: `I modellen bærer formen **${g * 10} g**. Med én kloss til gir den etter. Høyde i materialet gjør det stivt, selv om arket er det samme. Ekte papir må du prøve selv.`, hint: "Legg på én kloss om gangen." }; };
Object.assign(FIG, { plan9: () => F.plantegning({ rom: [{ x: 0, y: 0, b: 5, h: 4, navn: "Klubb" }, { x: 5, y: 0, b: 3, h: 4, navn: "Lager" }], dor: [{ x: 5, y: 3, vei: "hoyre" }, { x: 2, y: 4, vei: "opp" }], vindu: [{ x: 2.5, y: 0, l: 2 }], maalsett: true }), fasade9: () => F.fasade({ b: 9, h: 2.7, etasjer: 2, tak: "sal", vinduer: 3, maalsett: true }), snitt9: () => F.snitt({ b: 8, etasjer: 2, romnavn: ["Stue", "Soverom"], maalsett: true, folk: true }) });
lag({
  id: "kh9-modell", kap: "Rom og sted", navn: "Modell i målestokk", ikon: "1:50", om: "Regn om, bygg rett og stivt, og bruk modellen til å finne feil før de blir dyre.",
  forklar: () => [
    { t: "En dør på feil sted koster et viskelær på tegningen, et kutt i pappen og en formue i et ferdig hus. Derfor bygger arkitekter modeller. De er laget for å **oppdage** noe, ikke for å pynte.", f: FIG.plan9() },
    { t: "Velg målestokk etter spørsmålet:\n- **1:200**: Hvordan står huset mellom naboene?\n- **1:50**: Hvordan henger rommene sammen?\n- **1:20**: Får vi plass til en seng og en dør som åpnes?\n\nJo mindre tallet er, jo større blir modellen.", f: F.tabell([["Virkelighet", "1:20", "1:50", "1:200"], ["dør, 2 m", "10 cm", "4 cm", "1 cm"], ["rom, 5 m", "25 cm", "10 cm", "2,5 cm"], ["menneske, 1,7 m", "8,5 cm", "3,4 cm", "0,85 cm"]]) },
    { t: "Et menneske er det viktigste i modellen. Klipp ut en figur i riktig størrelse **først**. Uten den ser alle rom passe ut. Med den ser du at hylla er for høy og gangen for trang.", f: FIG.snitt9() },
    { t: "Papp har tykkelse. Skal en boks være 10 cm bred utvendig, og pappen er 2 mm, må to av sidene være **4 mm kortere** enn de andre. Tegn alltid hvilken plate som går utenpå hvilken." },
    { t: "Vakler modellen? Firkanter kan skyves skjeve, trekanter kan ikke. En skrå list, et gulv som er limt i alle kanter, eller en vegg på tvers stiver av.", f: F.sim("fagverk", { form: "uten", kraft: 6 }) },
    { t: "Også papir kan bære når det får **høyde**. Et flatt ark henger. Brettet som et trekkspill er det plutselig et tak.", f: F.sim("papirprofil", { form: "brettet", last: 8 }) },
    { t: "Husk at flater vokser fortere enn lengder. I 1:50 er lengden 50 ganger så stor i virkeligheten, men gulvet er 50 · 50 = **2500** ganger så stort. Derfor kan en liten feil i modellen bli mange kvadratmeter." },
    { t: "**Prøv selv (60 minutter):** Mål rommet ditt, og bygg det i **1:20** av en gammel eske. Du trenger papp, linjal, papirkniv, skjærematte og lim. Klipp ut deg selv i samme målestokk, og lag senga som en løs kloss.\n\n**Slik vet du at det virker:** Mål én vegg du ikke brukte da du bygde. Gang modellmålet med 20. Svaret skal stemme innenfor 10 cm. Flytt så senga til du finner et sted du ikke hadde tenkt på." }
  ],
  X: [[1.8, 1, 5, malQ], [1, 2, 4, veggQ], [1, 4, 5, flateQ], [.9, 4, 5, prisM], [.9, 1, 5, stivQ]],
  T: `2 # Tegn plantegningen av rommet du sitter i, i målestokk 1:50. En rute er 1 cm. # Veggene er tegnet med tykk strek|Døra har en bue som viser hvor den slår|Minst to mål står i meter # I 1:50 er 1 cm på arket 50 cm i virkeligheten. Et rom på 4 m blir 8 cm. # plan9 # liggende
4 # Tegn utbrettet av et enkelt hus med saltak, slik at det kan klippes ut og brettes. # Alle fire vegger henger sammen|To av veggene har spiss topp|Det er limfliker på minst fire kanter # Tell kantene som skal møtes. For hvert par trengs det bare én flik, ellers blir det dobbelt. # # liggende`,
  Q: `1 # Hva betyr målestokken **1:20**? # 1 cm i modellen er 20 cm i virkeligheten # 1 cm i modellen er 20 m i virkeligheten|modellen er 20 cm høy|det trengs 20 deler for å bygge den # Virkeligheten er 20 ganger så stor som modellen. # Hvilket av tallene er virkeligheten?
1 # Hvilken modell blir **størst** når det samme huset bygges? # 1:20 # 1:50|1:100|1:200 # Jo mindre tallet bak kolonet er, jo mindre er huset krympet. # Er det best å dele på 20 eller på 200 om du vil ha noe stort?
1 # Hvorfor er det lurt å ha et menneske med i modellen? # Da ser du om størrelsene passer til kroppen. # Da ser modellen mer ferdig ut på bildet.|Da slipper du å måle vinduene.|Da holder veggene seg oppe. # Et rom uten mennesker kan se passe ut selv om taket er for lavt. # Hvem skal bruke rommet?
1 # Hvilket verktøy gir rette kutt i papp? # papirkniv langs en stållinjal # en stump saks på frihånd|en rasp|en høvel med blad # Bruk skjærematte, flere lette snitt og fingrene bak linjalen. # Hva kan kniven følge? # v:papirkniv
1 # Hva er en **plantegning**? # et rom sett ovenfra, uten tak # et hus sett forfra|en liste over materialer|et bilde av hagen om sommeren # Du ser vegger, dører og vinduer, som om taket var løftet av. # Hvor henger kameraet?
2 # Hva viser tegningen? # et snitt gjennom huset # huset sett fra lufta|en skisse av hagen|grunnmuren alene # Huset er delt som et kakestykke, så vi ser etasjene, trappa og takhøyden. # Kan du se inn i alle rommene samtidig? # snitt9
2 # Hva er en **fasade**? # en side av huset sett rett forfra # et rom sett ovenfra|en vegg inne i huset|taket sett fra lufta # Fasaden viser hvordan vinduer og dører er plassert, uten perspektiv. # Hva ser du når du står på fortauet? # fasade9
2 # Du skal vise hvordan et nytt bygg passer inn mellom **naboene**. Hvilken målestokk er best? # 1:200 # 1:5|1:10|2:1 # Da får et helt kvartal plass på et bord. I 1:10 ville ett hus vært en meter bredt. # Hvor stort område må med?
2 # Hvorfor lages den første modellen ofte i grå papp uten farger? # Da ser alle på formen. # Da blir den mer lik det ferdige huset.|Fargen gjør at pappen krymper.|Det er forbudt å male modeller. # Farger og detaljer får folk til å diskutere gardiner før de har sett om rommene henger sammen. # Hva vil du ha tilbakemelding på?
2 # Hvorfor må to av veggene i en boks være litt **kortere** enn de andre? # Pappen har tykkelse, og veggene møtes i hjørnet. # Papp krymper når limet tørker.|Boksen skal være lettere å åpne.|To av veggene skal ha vindu. # Er pappen 2 mm og to vegger går utenpå, må de to andre være 4 mm kortere. # Hva ligger utenpå hva i hjørnet?
3 # Modellen av en hall vakler sidelengs. Hva hjelper **mest** for minst materiale? # en skrå avstiver i hvert felt # et tykkere gulv|å male veggene med to strøk|å gjøre taket tyngre # Skråstangen lager trekanter, og de holder formen. # Hvilken form kan ikke skyves skjev?
3 # En dør på 80 cm i 1:50 er tegnet 8 cm bred. Hva er galt? # Den er fem ganger for stor. # Den er ti ganger for liten.|Ingenting, det er riktig.|Den er dobbelt så stor som den skal være. # 80 : 50 = 1,6 cm. Åtte centimeter ville vært en port på 4 meter. # Regn 8 cm tilbake til virkeligheten.
3 # Hva er **limfliker** på et utbrett til for? # å gi limet en flate å feste på # å gjøre modellen penere utvendig|å vise hvor døra skal være|å gjøre papiret tykkere midt på # Pappkanten alene er for smal til å holde. Én flik per par av kanter er nok. # Hvor stor er kanten på et ark?
3 # Hvorfor bør du bygge **halve** modellen løst med teip før du limer? # Da kan du endre uten å begynne på nytt. # Teip er alltid sterkere enn lim.|Limet virker bare på halve modeller.|Da ser ingen feilene dine. # Den første oppsetningen skal gi svar. Lim når spørsmålene er besvart. # Hva er vanskelig å gjøre om?
3 # Arkitekten holder en lampe over modellen og flytter den sakte fra øst mot vest. Hva undersøkes? # hvor skyggene faller i løpet av dagen # om limet tåler varme|hvilken farge pappen har|hvor mye strøm huset bruker # Skygge på en lekeplass eller i naboens hage kan oppdages før huset er bygd. # Hva er det lampa later som den er?
4 # Modellen er perfekt i **1:100**, men brukerne sier at kjøkkenet føles trangt. Hva bør dere gjøre? # tape opp kjøkkenet i full størrelse på et gulv # bygge den samme modellen i 1:200|be dem se nøyere på modellen|male kjøkkenet i en lysere farge # I målestokk 1:1 kan folk gå, åpne skuffer og møtes. Noen ting må kjennes med kroppen. # Hvilken målestokk har kroppen din?
4 # Et tak i 1:20 av ett ark papir bærer fint i modellen. Kan det virkelige taket bygges like tynt i forhold? # Nei, vekten vokser mye raskere enn styrken. # Ja, når modellen holder, holder huset.|Ja, hvis papiret byttes ut med tykkere papir.|Nei, for ekte tak er alltid laget av tegl. # Når alle lengder ganges med 20, blir vekten 8000 ganger så stor, men tverrsnittet som bærer, bare 400. # Hva skjer med vekten når alt blir 20 ganger så langt?
4 # En digital 3D-modell og en i papp viser det samme huset. Hva er **fordelen** med pappen i et møte? # Alle kan se den fra hver sin side samtidig. # Den er alltid mer nøyaktig enn den digitale.|Den kan sendes på e-post til alle.|Den viser hvordan veggene er malt inne. # Rundt et bord kan folk peke, løfte av taket og flytte ting. Den digitale er best til å endre mål raskt. # Hvem styrer skjermen i et møte?
4 # Hvilken opplysning mangler oftest når noen **andre** skal bygge etter modellen din? # målestokken # navnet på limet|hvor lang tid du brukte|hvilken klasse du går i # Uten målestokk er det umulig å vite om en vegg på 6 cm er 1,2 m eller 6 m. # Hva må man vite for å regne om?
5 # Kommunen viser en modell av et nytt boligområde. Trærne er store og gamle, og folk er smilende dukker. Hva bør du spørre om? # Hvor lang tid tar det før trærne er så store? # Hvilket lim er brukt på trærne?|Hvorfor er dukkene laget i samme størrelse?|Kan modellen lages i en finere farge? # Modeller kan også selge inn en idé. Nyplantede trær er små, og modellen viser kanskje området om tretti år. # Hvordan ser det ut den dagen det åpner?
5 # To løsninger til en ungdomsklubb er bygd i 1:50. Hvordan finner dere best ut hvilken som er best **for brukerne**? # la ulike brukere flytte figurer gjennom en vanlig kveld # telle hvem som har brukt mest papp|velge den som er finest å se på ovenfra|la den som bygde den beste modellen, bestemme # Når folk spiller gjennom en kveld, dukker det opp køer, mørke hjørner og dører som slår i hverandre. # Hva skal klubben brukes til?
5 # Plata som skal være gulv, måles til 40 · 30 cm. Læreren sier at det virkelige gulvet skal være **48 m²**. Hvilken målestokk er brukt? # 1:20 # 1:10|1:50|1:40 # I 1:20 blir sidene 8 m og 6 m, og 8 · 6 = 48. I 1:10 ville det vært 12 m². # Prøv hver målestokk, og regn ut gulvet.
5 # Modellen din har en feil: Trappa kommer opp midt i et soverom. Hva er den **nyttigste** måten å se på det på? # Modellen har gjort jobben sin. # Modellen må kastes før noen ser den.|Tegningen var riktig, så feilen er i pappen.|Soverommet må få et nytt navn. # Feilen er funnet mens den kan rettes med et kutt. Skriv i prosessboka hva du oppdaget, og hvordan. # Når er det billigst å finne en feil?`,
  P: `1 # 1:20 gir en større modell enn 1:100. # 1:100 gir en større modell enn 1:20, fordi tallet er større.
1 # En menneskefigur viser om størrelsene passer. # Mennesker i en modell er bare pynt.
2 # En grå modell får folk til å se på formen. # En modell må ha farger for å være nyttig.
2 # Tykkelsen på pappen må regnes med. # Pappen er så tynn at tykkelsen aldri betyr noe.
3 # En trekant holder formen når du dytter. # En firkant er like stiv som en trekant.
3 # Arbeidsmodeller kan teipes løst sammen. # En modell må limes med en gang for å være riktig.
4 # Gulvet i 1:50 er 2500 ganger så stort i virkeligheten. # Gulvet i 1:50 er 50 ganger så stort i virkeligheten.
4 # Noe må prøves i full størrelse. # En god modell i 1:100 viser alt man trenger å vite.
5 # Modeller kan gi et for pent bilde. # En modell viser alltid stedet slik det blir.
5 # En feil i modellen er nyttig. # En feil i modellen viser at arbeidet var bortkastet.`,
  B: `1 # målestokk # forholdet mellom modell og virkelighet
1 # plantegning # rom sett rett ovenfra
1 # fasade # side av et bygg sett rett forfra
2 # snitt # bygget delt i to så vi ser inn
2 # utbrett # flat form som kan brettes til en kropp
2 # limflik # kant som gir limet feste
3 # avstiver # skrå del som hindrer at noe blir skjevt
3 # arbeidsmodell # rask modell for å prøve ideer
3 # presentasjonsmodell # nøyaktig modell som viser det ferdige
4 # kotelinjer # linjer som viser høyden i terrenget
4 # volumstudie # enkle klosser som viser størrelse og plassering
5 # fullskala # bygd i virkelig størrelse, 1:1
5 # situasjonsplan # tegning av bygget sammen med tomta rundt`,
  K: `1 # Hva er en god rekkefølge når du bygger en modell? # mål rommet|velg en målestokk som passer til målene|regn om målene|tegn delene på papp|skjær dem ut|sett dem sammen # # Kan du regne før du har valgt målestokk?
2 # Hvordan skjærer du en rett kant i papp? # legg pappen på skjærematta|legg stållinjalen langs streken|hold fingrene bak kanten|trekk kniven lett flere ganger|trekk inn bladet # # Hva skal skje med kniven til slutt?
3 # Fra idé til presentasjon: Hva er en vanlig rekkefølge? # klosser som viser størrelsen|skisser av rommene|arbeidsmodell i papp|endringer etter prøving|presentasjonsmodell # # Fra grovt til nøyaktig.
4 # Terrenget rundt bygget skal bygges i lag. Hva er rekkefølgen? # finn et kart med høydelinjer|regn ut tykkelsen på hvert lag|skjær ett lag for hver linje|lim lagene fra lavest til høyest|plasser bygget # # Kartet kommer først, huset sist.`,
  Y: `1 # I 1:50 er 1 cm lik [50 cm|50 m]. En dør på 2 m blir da [4 cm|10 cm]. #
2 # Bygget delt på langs heter [snitt|fasade]. Bygget sett forfra heter [fasade|snitt]. #
3 # Firkanter kan skyves [skjeve|rette]. En skråstang lager [trekanter|sirkler]. #
4 # I 1:20 er lengden 20 ganger så stor og flata [400|20] ganger så stor. Volumet er [8000|400] ganger så stort. #
5 # En modell i [1:1|1:100] kan du gå inn i. En i [1:200|1:2] viser hele nabolaget. #`,
  S: [{ n: [1, 4], sp: "Hvilken målestokk passer best?", k: ["1:200", "1:50", "1:5"], hint: "Hvor stort er motivet, og hvor stor plass har du på bordet?", t: `0 # et helt kvartal
0 # skolen med uteområdet
0 # en gate med tolv hus
1 # en leilighet med tre rom
1 # et klasserom med møbler
1 # en liten hytte
2 # en krakk
2 # et fuglebrett
2 # en skuff med håndtak` }, { n: [3, 5], sp: "Hva undersøkes best i en liten modell, og hva må prøves i full størrelse?", k: ["Liten modell", "Full størrelse"], hint: "Handler det om oversikt eller om kroppen?", t: `0 # hvor skyggen fra huset faller
0 # hvordan husene står i forhold til hverandre
0 # hvor inngangen bør ligge
0 # hvilken form taket skal ha
1 # om trappetrinnene er gode å gå i
1 # om døra er tung å åpne
1 # hvor høyt lysbryteren bør sitte
1 # om to kan møtes i gangen
1 # om benken er god å sitte på` }],
  rask: `4 m i 1:50 # 8 cm # 20 cm|4 cm|2 cm
2 m i 1:20 # 10 cm # 40 cm|5 cm|4 cm
9 m i 1:100 # 9 cm # 90 cm|0,9 cm|18 cm
6 cm i 1:50 # 3 m # 30 m|0,3 m|6 m
5 cm i 1:20 # 1 m # 10 m|2 m|4 m
Størst modell # 1:10 # 1:50|1:100|1:500
Sett ovenfra uten tak # plantegning # fasade|snitt|perspektiv
Delt så vi ser inn # snitt # fasade|plan|utbrett
Holder formen # trekant # firkant|femkant|sirkel
Virkelig størrelse # 1:1 # 1:10|1:0|10:1
Flate i 1:10 # 100 ganger # 10 ganger|20 ganger|1000 ganger
Rask modell til prøving # arbeidsmodell # fasade|kopi|maske`
});

/* ============================== 10. BYROM FOR ALLE ============================== */
const hvilQ = (r, n) => { const h = r.av(n < 4 ? [30, 45, 60, 75, 90] : [110, 120, 150, 180, 210, 240]), l = h * 15 / 100, p = Math.ceil(h / 100) - 1; if (n < 4) return taloppg(r, `En inngang ligger **${h} cm** over torget. Rampa skal ikke være brattere enn **1:15**. Hvor lang må den minst være?`, l, [runde(h / 15, 1), runde(h * 12 / 100, 1), runde(l * 2, 1), runde(l + 1.5, 1)], "m", { losning: `${h} cm · 15 = ${h * 15} cm = **${tall(l)} m**. For hver centimeter opp trengs det 15 cm bortover.`, hint: "1:15 betyr 1 opp og 15 bortover." }); return { type: "tall", sp: `Høydeforskjellen er **${h} cm**. Rampa går **1:15**, og for hver 1,0 m opp må det være et hvileplan på **1,5 m** før den fortsetter. Hvor lang blir hele strekningen, uten de flate feltene i hver ende?`, svar: runde(l + p * 1.5, 2), enhet: "m", losning: `Selve stigningen er ${tall(h / 100)} m · 15 = ${tall(l)} m. Underveis trengs ${p} hvileplan: ${p} · 1,5 = ${tall(p * 1.5)} m. Til sammen **${tall(runde(l + p * 1.5, 2))} m**. Så lange ramper må ofte brettes i svinger, og da er heis eller en annen inngang verdt å vurdere.`, hint: "Regn ut stigningen først, og tell hvor mange hele meter som er passert underveis." }; };
const KRAV9 = [["en dør", "fri bredde", .86, "m", [.76, .8, .84, .88, .9, .95]], ["en korridor", "bredde", 1.5, "m", [1.2, 1.35, 1.45, 1.5, 1.6, 1.8]], ["en rampe", "bredde", .9, "m", [.75, .8, .85, .9, 1, 1.2]], ["en snuplass for rullestol", "diameter", 1.5, "m", [1.2, 1.3, 1.4, 1.5, 1.6]]];
const kravQ = (r, n) => { const [t, m, k, e, v] = r.av(KRAV9), x = r.av(v), ok = x >= k, V = ["Ja, den er stor nok.", "Nei, den er for liten."]; return { type: "valg", sp: `Du måler ${t} i et offentlig bygg. ${stor1(m === "fri bredde" ? "Den frie bredden" : m === "bredde" ? "Bredden" : "Diameteren")} er **${tall(x)} ${e}**. Holder den?`, fig: F.tabell([["Hva", "Minst"], ["Fri bredde i dør", "0,86 m"], ["Korridor", "1,5 m"], ["Rampe", "0,9 m bred"], ["Snuplass for rullestol", "1,5 m i diameter"]]), svar: V[ok ? 0 : 1], feil: [V[ok ? 1 : 0], "Ja, for alle mål er godkjent.", "Nei, den må være dobbelt så stor."], losning: `Minstemålet er ${tall(k)} m, og ${tall(x)} m er ${x === k ? "akkurat nok" : ok ? "mer enn det" : "mindre enn det"}. Tallene gjelder nye bygg med krav om universell utforming. Eldre bygg kan være annerledes.`, hint: "Finn riktig rad i tabellen." }; };
const FOLK9 = [["en som bruker rullestol", "trappefri vei fram til døra"], ["en som er blind", "ledelinje å følge med stokk"], ["en med barnevogn", "dør som er bred og går lett opp"], ["en eldre som blir fort sliten", "benk med rygg langs veien"], ["en som hører dårlig", "beskjeder på skjerm, ikke bare i høyttaler"], ["en som ikke leser norsk", "piktogrammer på skiltene"], ["en ungdom uten penger", "sted å være uten å måtte kjøpe noe"], ["en som er redd i mørket", "god belysning og oversikt"]];
const folkQ = (r, n) => { const ut = r.av([0, 2]), p = r.trekk(FOLK9.filter((_, i) => i !== ut), 4); return r.sjanse(.5) ? { type: "par", sp: "Hvilket tiltak betyr mest for hver av dem?", par: p.map(x => [stor1(x[0]), x[1]]), losning: p.map(x => `${stor1(x[0])}: ${x[1]}.`).join(" ") + " De fleste tiltakene hjelper flere enn den de ble laget for.", hint: "Tenk deg gjennom en tur over torget for hver av dem." } : { type: "valg", sp: `Et torg skal fornyes. Hvilket tiltak betyr mest for **${p[0][0]}**?`, svar: p[0][1], feil: p.slice(1).map(x => x[1]), losning: `${stor1(p[0][1])}. Tiltaket hjelper også mange andre.`, hint: "Hva er det som stopper akkurat denne personen?" }; };
const vektQ9 = (r, n) => { const v = [r.hel(2, 4), r.hel(2, 3), 1], k = ["Tilgjengelighet", "Møteplass", "Pris"], f = ["Benker og trær", "Skatebane", "Kiosk"].map(x => [x, r.hel(1, 5), r.hel(1, 5), r.hel(1, 5)]), s = f.map(x => [x[0], x[1] * v[0] + x[2] * v[1] + x[3] * v[2]]).sort((a, b) => b[1] - a[1]); if (s[0][1] === s[1][1]) return vektQ9(r, n); return { type: "valg", sp: `Elevrådet gir hvert forslag 1–5 poeng. **Tilgjengelighet teller ${v[0]} ganger**, **møteplass ${v[1]} ganger** og pris én gang. Hvilket forslag får flest poeng?`, fig: F.tabell([["Forslag", ...k], ...f.map(x => [x[0], ...x.slice(1).map(String)])]), svar: s[0][0], feil: [s[1][0], s[2][0], "To forslag får likt"], losning: f.map(x => `${x[0]}: ${x[1]} · ${v[0]} + ${x[2]} · ${v[1]} + ${x[3]} = ${x[1] * v[0] + x[2] * v[1] + x[3]}.`).join(" ") + ` **${s[0][0]}** får flest. Vektingen er et valg: Med andre vekter kan et annet forslag vinne. Derfor bør dere bli enige om den **før** dere gir poeng.`, hint: "Gang hvert poeng med vekten før du legger sammen." }; };
Object.assign(FIG, { by0: () => F.byrom({ alt: "Et torg foran et bibliotek" }), by1: () => F.byrom({ etter: true, alt: "Et torg foran et bibliotek med folk" }), byrampe: () => F.byrom({ rampe: true, alt: "Et torg foran et bibliotek" }), byled: () => F.byrom({ ledelinjer: true, alt: "Et torg foran et bibliotek" }), bylys: () => F.byrom({ lys: true, alt: "Et torg foran et bibliotek" }), bybenk: () => F.byrom({ benk: true, traer: true, alt: "Et torg foran et bibliotek" }) });
lag({
  id: "kh9-byrom", kap: "Rom og sted", navn: "Byrom for alle", ikon: "1:15", om: "Finn ut hvem et sted stenger ute, regn på løsningen, og bli hørt.",
  forklar: () => [
    { t: "Et torg kan være ryddig, pent og nesten tomt. Se på bildet og spør: Hvem kommer seg ikke inn på biblioteket? Hvem har ingen grunn til å bli?", f: F.byrom({}) },
    { t: "**Universell utforming** betyr at **hovedløsningen** kan brukes av flest mulig. En egen bakdør for rullestoler er ikke det. Skal alle inn, skal de helst inn samme vei.", f: F.byrom({ rampe: true, ledelinjer: true }) },
    { t: "Noen krav fra byggteknisk forskrift for nye bygg:\n- rampe: høyst **1:15**, og høyst 1:12 når den er under 3 m\n- hvileplan på **1,5 m** for hver meter opp\n- dør: minst **0,86 m** fri bredde\n- brytere og håndtak: **0,8–1,2 m** over gulvet", f: F.tabell([["Høyde opp", "1:15 gir"], ["20 cm", "3 m"], ["60 cm", "9 m"], ["100 cm", "15 m"]]) },
    { t: "**Kontrast** er forskjell i lyshet. En mellomblå dør i en mellomgrå vegg kan være umulig å finne for en som ser dårlig, selv om fargene er ulike. Ta et bilde og gjør det grått. Forsvinner døra, er kontrasten for lav." },
    { t: "Løsninger for noen få blir ofte gode for mange. Rampa hjelper også folk med barnevogn, sykkel og koffert. Benken hjelper både den som er sliten, og den som vil møte noen.", f: F.byrom({ etter: true }) },
    { t: "Et sted kan også si «gå herfra». Benker med armlener midt på gjør det umulig å ligge. Høy musikk og fravær av sitteplasser virker på samme måte. Spør alltid: Hvem er dette laget for å holde borte?" },
    { t: "Du har rett til å bli hørt. Kommunen skal ha en ordning som tar vare på barn og unges interesser i planleggingen, og planforslag sendes på **høring**, der alle kan si hva de mener. Å bli hørt er ikke det samme som å få viljen sin." },
    { t: "**Prøv selv (60 minutter):** Velg et sted du går forbi hver dag. Stå der i 15 minutter, og tell hvem som går, hvem som stopper, og hvem du **ikke** ser. Mål to ting, som en dør og en kant. Tegn én endring, og skriv hvem den hjelper.\n\n**Slik vet du at det virker:** Vis forslaget til to personer som er svært ulike deg. Skriv ned én ting de la merke til som du ikke hadde tenkt på." }
  ],
  X: [[1.4, 1, 5, hvilQ], [1, 1, 4, kravQ], [1.3, 1, 4, folkQ], [1, 3, 5, vektQ9]],
  T: `2 # Tegn et torg ovenfra. Vis veien en person i rullestol tar fra bussen til inngangen. # Veien er sammenhengende, uten trapp|Bredden er skrevet ved det smaleste stedet|Minst ett hvilested er tegnet inn # En vei er bare så god som det dårligste punktet. Én kant på 5 cm kan stoppe hele turen. # # liggende
4 # Tegn det samme hjørnet to ganger: én gang laget for å få folk til å bli, og én gang laget for å få dem til å gå. # Begge tegningene viser det samme stedet|Minst tre ting er ulike|Et menneske er med i begge # Sitteplasser, lys, le for vind og noe å se på får folk til å bli. Når du kan virkemidlene, kjenner du dem igjen ute. # # liggende`,
  Q: `1 # Hva betyr **universell utforming**? # at hovedløsningen kan brukes av flest mulig # at alle bygg i verden skal se like ut|at det finnes en egen inngang for dem som trenger det|at bygget er laget av materialer fra hele verden # Målet er at færrest mulig trenger en spesialløsning. # Hvem skal kunne bruke stedet?
1 # Hvem har nytte av en **rampe**? # en i rullestol|en med barnevogn|en med tung koffert # bare den som eier bygget # Det som er nødvendig for noen, er praktisk for mange. # Hvem har hjul med seg?
1 # Hva er **ledelinjer** til for? # å vise vei for folk som ser dårlig # å vise hvor bilene skal parkere|å gjøre torget vakrere sett fra lufta|å lede regnvannet bort fra døra # Linjene kan kjennes med stokk og føtter, og de har en farge som skiller seg fra bakken. # Hva kan du følge uten å se? # byled
1 # Hva mangler på dette torget hvis noen vil **bli** der en stund? # sitteplasser og noe å samles om # et hus med tak|flere parkerte biler|en vei å gå over torget # Uten benker, ly og liv går folk rett over. # Hva gjør du når du venter på en venn? # by0
1 # Hvorfor bør en benk ha rygg og armlener i **enden**? # Da er det lettere å reise seg. # Da kan ingen andre sette seg der.|Da varer malingen mye lenger.|Da blir benken lettere å flytte. # Armlenet gir noe å støtte seg på, særlig for den som har svake bein. # Hva gjør du med hendene når du reiser deg?
2 # Hva betyr stigningen **1:15**? # 1 m opp for hver 15 m bortover # 15 m opp for hver 1 m bortover|15 grader oppover|1 trinn for hver 15 cm # Jo større det siste tallet er, jo slakere er rampa. # Hva er høyden, og hva er lengden?
2 # Døra og veggen er **like mørke**, men døra er grønn og veggen er rød. Hvem får et problem? # den som ser dårlig # den som går fort|den som kommer med barnevogn|den som hører dårlig # Forskjellen må ligge i lysheten. Et grått bilde avslører det. # Hva blir borte når du tar vekk fargene?
2 # Lysbryteren sitter **1,6 m** over gulvet. Hva er problemet? # Den er for høy for mange. # Den bruker mer strøm der oppe.|Den er for lett å slå på.|Den blir borte når lyset er av. # Brytere og håndtak skal sitte 0,8–1,2 m over gulvet. Da når både den som sitter, og et barn på skolen. # Hvem når ikke opp?
2 # Hva er en **høring** når kommunen har et planforslag? # en periode der alle kan si hva de mener # et møte der bare politikerne får snakke|en prøve på hvor mye støy det blir|en dag der bygget vises fram ferdig # Innspillene leses før politikerne bestemmer. Også barn og unge kan sende inn. # Hvem skal bli hørt?
2 # Hvorfor er god belysning viktig på et torg? # Folk ser hverandre og føler seg tryggere. # Da slipper kommunen å sette ut benker.|Da vokser trærne fortere om vinteren.|Da må ingen gå over torget om kvelden. # Lyset bør vise ansikter og kanter, ikke bare være sterkt. Blending gjør det vanskeligere å se. # Hva vil du se når noen kommer mot deg? # bylys
3 # Biblioteket har trapp foran og rampe **på baksiden**, ved søppelrommet. Hvorfor er det en dårlig løsning? # Noen må inn en annen og dårligere vei enn alle andre. # Ramper kan bare bygges på forsiden av et hus.|Rampa blir for lang når den ligger bak.|Søppelrommet må ha en egen rampe. # Kravet handler om hovedinngangen. Det er også et spørsmål om verdighet. # Hvordan ville det kjennes å bli sendt rundt?
3 # En dør har fri bredde 0,86 m, men er så **tung** at mange ikke får den opp. Hva lærer det deg? # Ett godt mål er ikke nok. # Døra må gjøres enda bredere.|Målet på døra må være feil.|Tunge dører er alltid tryggest. # Kraften for å åpne skal være høyst 30 N, omtrent som å løfte 3 kg. Hele bevegelsen må virke. # Hva mer må til for å komme gjennom en dør?
3 # En benk har armlener med 60 cm mellomrom langs hele setet. Hva hindrer det? # at noen ligger på benken # at noen kan reise seg|at det blir vått på setet|at benken kan males # Slik utforming kalles gjerne avvisende design. Armlenene hjelper noen å reise seg, men de kan også være satt der for å holde folk uten bosted borte. # Hva kan man ikke gjøre på benken?
3 # Dere teller folk på torget kl. 10 på en tirsdag og ser nesten ingen ungdommer. Hva kan dere konkludere med? # nesten ingenting, før dere har telt på andre tider # at ungdom ikke liker torget|at torget bør fjernes helt|at alle i byen er voksne # De er på skolen. Tell også ettermiddag, kveld og helg. # Hvor er ungdom på det tidspunktet?
3 # Rampa er 1:15, men går rett ut i en trafikkert vei. Hva er feil med å si at den «oppfyller kravet»? # Tallet er riktig, men løsningen er farlig. # En rampe kan aldri ligge ved en vei.|Rampa burde vært brattere mot veien.|Kravet gjelder bare om vinteren. # Krav er et minimum. Du må se på hele stedet og hvordan det brukes. # Hva skjer nederst på rampa?
4 # Skaterne vil ha betongkanter, de eldre vil ha ro, og barna vil ha vann. Plassen er liten. Hva er den beste **begynnelsen**? # finne ut når og hvordan hver gruppe vil bruke den # dele plassen i tre like store ruter|la den gruppa som er størst, få alt|velge det forslaget som er billigst å bygge # Kanskje brukes den til ulike tider, eller et element kan ha flere roller. En lav kant er både sete og skatekant. # Må alle bruke hele plassen samtidig?
4 # Kommunen spør innbyggerne om torget på et møte **kl. 13 på en onsdag**. Hvem mangler trolig? # folk på jobb og på skole # politikere og ansatte i kommunen|de som bor nærmest torget|de som er pensjonister # Tid, sted, språk og form avgjør hvem som blir hørt. En undersøkelse på torget eller på skolen når flere. # Hvem kan møte opp midt på dagen?
4 # Et nytt byrom har fått trær, benker og kafeer. Leiene rundt stiger, og noen må flytte. Hva viser det? # Forbedringer kan ha en pris som noen andre betaler. # Trær bør ikke plantes i byer.|Benker gjør at hus blir dårligere bygd.|Byrom bør ikke endres når de først er laget. # Dette kalles ofte gentrifisering. Det er ikke et argument mot trær, men en grunn til å tenke på hvem som har råd til å bli. # Hvem har glede av endringen, og hvem betaler?
4 # Hvorfor er det nyttig å bruke **krav med tall** når du kritiserer et sted? # Andre kan måle og få samme svar. # Tall gjør teksten lengre og mer imponerende.|Tall viser hva folk føler på stedet.|Da slipper du å dra dit selv. # «Rampa er 1:9, kravet er 1:15» er vanskelig å avvise. «Rampa er dum» er lett å avvise. # Hvilket argument er lettest å kontrollere?
4 # Mange grep på dette torget virker sammen. Hvilket **tap** kan noen oppleve? # Parkeringsplassene er borte. # Det er ikke lenger mulig å gå til biblioteket.|Ingen kan sitte ned.|Det er blitt mørkere om kvelden. # Nesten alle endringer tar noe fra noen. Et ærlig forslag sier hva det koster, og hvem som må finne en annen løsning. # Sammenlikn med torget slik det var, fullt av biler. # by1
5 # Et kjøpesenter spiller klassisk musikk ved inngangen for å få ungdom til å flytte seg. Hva er det mest **relevante** spørsmålet? # Hvem har rett til å være her, og hvor kan de ellers være? # Hvilken komponist er mest effektiv?|Hvor mange høyttalere kreves det?|Er musikken spilt av et godt orkester? # Rommet er privat eid, men brukes som møteplass. Å flytte folk løser ikke at de mangler et sted. # Hva skjer med dem som flytter seg?
5 # Budsjettet rekker til **én** av disse: rampe til 200 000 kr eller lys og benker til 200 000 kr. I dag er det bare trapp til biblioteket. Hva er det sterkeste argumentet for rampa? # Uten den er noen helt stengt ute. # Den varer lenger enn lamper.|Den kan sees fra større avstand.|Den er enklere å tegne i perspektiv. # Benkene gjør stedet bedre for mange, men rampa avgjør om noen i det hele tatt kan delta. Dere kan være uenige, så lenge begrunnelsen er tydelig. # Hva er forskjellen på «mindre hyggelig» og «umulig»?
5 # Forslaget deres ble ikke valgt, selv om 300 elever skrev under. Hva er det beste neste steget? # be om begrunnelsen og komme med et justert forslag # konkludere med at høringer er bortkastet|bygge det på egen hånd om natta|slutte å engasjere seg til dere er 18 # Politikerne må veie mange hensyn. Med begrunnelsen vet dere hva som må endres, og hvem dere bør snakke med. # Hva vet dere ikke ennå?
5 # En arkitekt sier: «Jeg har laget det slik jeg selv ville likt det.» Hva er **svakheten**? # Arkitekten er bare én av mange som skal bruke det. # Arkitekter har aldri god smak.|En annen arkitekt burde ha blitt spurt i stedet.|Det tar for lang tid å tegne slik. # Vi legger lett merke til hindringer som gjelder oss selv, og overser de andre. Derfor trengs det flere stemmer. # Hvem er ikke som arkitekten?`,
  P: `1 # Universell utforming hjelper mange, ikke bare noen få. # Universell utforming er spesialløsninger for noen få.
1 # Benker kan få folk til å møtes. # Et torg er best når det er helt tomt.
2 # En rampe på 1:15 er slakere enn en på 1:12. # En rampe på 1:15 er brattere enn en på 1:12.
2 # Kontrast handler om lyshet. # To ulike farger har alltid god kontrast.
3 # Alle bør kunne bruke hovedinngangen. # En egen inngang på baksiden er like god.
3 # Avvisende design kan være vanskelig å oppdage. # Benker er alltid laget for at folk skal bli sittende.
4 # Å bli hørt betyr ikke at man alltid får viljen sin. # En høring betyr at flertallet av innspillene bestemmer.
4 # Tid og sted for et møte avgjør hvem som kommer. # Alle har like lett for å delta på et åpent møte.
5 # Et godt tiltak kan ha ulemper for noen. # Et godt tiltak er bra for absolutt alle.
5 # Krav i forskrifter er et minimum. # Når kravene er oppfylt, kan stedet ikke bli bedre.`,
  B: `1 # byrom # torg, gater og plasser som er åpne for alle
1 # ledelinje # stripe i bakken som kan følges med stokk
1 # møteplass # sted der folk stopper og er sammen
2 # stigning # hvor bratt noe er
2 # hvileplan # flatt felt midt i en rampe
2 # høring # tid der alle kan si sin mening om en plan
3 # luminans # hvor mye lys en flate sender tilbake til øyet
3 # avvisende design # utforming som skal få noen til å gå
3 # medvirkning # at de som berøres, får være med
4 # reguleringsplan # kart og regler for hva et område kan brukes til
4 # målkonflikt # når to gode ønsker ikke kan oppfylles samtidig
5 # gentrifisering # at et strøk blir dyrere, så noen må flytte
5 # stedsidentitet # det som gjør at et sted kjennes som seg selv`,
  K: `1 # Sett turen til en gjest i riktig rekkefølge. Alt må virke. # gå av bussen|følge veien over torget|finne inngangen|åpne døra|finne fram inne # # Følg veien i tankene.
2 # Hvordan blir en idé til et ferdig byrom? # noen får en idé|det lages et planforslag|forslaget sendes på høring|politikerne bestemmer|stedet blir bygd # # Når kan du si hva du mener?
3 # Dere skal foreslå en endring for kommunen. Hva er en god rekkefølge? # observer stedet på flere tider|snakk med dem som bruker det|formuler problemet|tegn forslaget med mål|send det inn med begrunnelse # # Problemet må være kjent før løsningen.
4 # Dere skal velge mellom fire forslag. Hva er den mest rettferdige rekkefølgen? # bli enige om hva som er viktigst|gi hvert krav en vekt|gi forslagene poeng|regn sammen|diskuter om resultatet virker rimelig # # Hva kan skje hvis vektene bestemmes til slutt?`,
  Y: `1 # Universell utforming betyr at [hovedløsningen|en egen løsning] passer for [flest mulig|noen få]. #
2 # 1:15 er [slakere|brattere] enn 1:10. En høyde på 40 cm trenger da [6 m|4 m] rampe. #
3 # Kontrast måles i [lyshet|kulør]. Et [grått|speilvendt] bilde viser om døra skiller seg ut. #
4 # Planforslaget sendes på [høring|anbud] før [politikerne|naboene] bestemmer. #
5 # Et tiltak som gjør stedet dyrere å bo ved, kan føre til [gentrifisering|medvirkning]. Da må noen [flytte|stemme]. #`,
  S: [{ n: [1, 4], sp: "Får det folk til å bli, eller får det dem til å gå?", k: ["Bli", "Gå"], hint: "Tenk på hva kroppen trenger etter ti minutter.", t: `0 # benker i sola
0 # ly for vind
0 # et sted å fylle vannflaska
0 # noe å se på
0 # stoler som kan flyttes
0 # et toalett i nærheten
1 # skarpt lys rett i øynene
1 # ingen steder å sitte
1 # skrå benker du sklir av
1 # høy musikk hele dagen
1 # sterk trafikkstøy
1 # pigger på murkanten` }, { n: [2, 5], sp: "Hvem får **først og fremst** hjelp av tiltaket?", k: ["Den som ser dårlig", "Den som har vansker med å gå", "Den som hører dårlig"], hint: "Handler det om syn, bevegelse eller hørsel?", antall: 6, t: `0 # ledelinje i bakken
0 # stor kontrast på trappekanten
0 # lydsignal ved gangfeltet
0 # punktskrift på heisknappen
1 # rampe med håndløper
1 # benk for hver 50 meter
1 # dør som åpnes med en knapp
2 # skjerm som viser hva høyttaleren sier
2 # teleslynge i møterommet
2 # blinkende lys sammen med alarmen` }],
  rask: `Rampe, høyst # 1:15 # 1:5|1:2|1:8
Kort rampe under 3 m # 1:12 # 1:3|1:6|1:30
20 cm opp med 1:15 # 3 m # 1,5 m|5 m|0,75 m
60 cm opp med 1:15 # 9 m # 4 m|6 m|15 m
Hvileplan, lengde # 1,5 m # 0,5 m|5 m|0,9 m
Fri bredde i dør, minst # 0,86 m # 0,5 m|1,86 m|0,66 m
Høyde på bryter # 0,8–1,2 m # 1,6–2 m|0,2–0,4 m|1,4–1,8 m
Alle kan si sin mening # høring # befaring|anbud|valgdag
Følges med stokk # ledelinje # fuge|rekkverk|kantstein
Skal få noen til å gå # avvisende design # medvirkning|hvileplan|ledelinje
De som berøres, er med # medvirkning # gentrifisering|regulering|kontrast
Snuplass, diameter # 1,5 m # 0,5 m|3,5 m|0,86 m`
});

}
