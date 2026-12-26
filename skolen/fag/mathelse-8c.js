/* Skolen: mat og helse, 8. trinn, del 3: klima, matsvinn, norsk, samisk og asiatisk mat, og identitet. Formatet står i OPPSKRIFT.md, og planen i plan/mathelse-8.js. */
{
/* ---------- Hjelpere (de samme øverst i alle de tre filene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "koking", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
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
// Figur på en linje: navnet i FIG, eller «m:gulrot» (matvare), «r:taco» (rett), «k:visp» (redskap), «b:koking» (bilde), «x:halal» (merke), «s:tresking» (steg). Flere skilles med +
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const l = f.split("+").map(x => { const [a, id] = x.trim().split(":"), g = { m: F.mat, r: F.rett, k: F.redskap, b: F.bilde, x: F.merke, s: F.kjedesteg }[a]; if (!g || !id) throw new Error("mangler figur " + f); return g(id); }); return l.length > 1 ? rad(l.map(x => [x]), l.length > 3 ? 78 : 104) : l[0]; };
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
  return ferdighet({ fag: "mathelse", trinn: 8, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
// Tall med et bestemt antall desimaler (runde(2.345, 1) = 2.3), og et regneoppdrag med tall som svar
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
const kl = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}.${String(((m % 60) + 60) % 60).padStart(2, "0")}`; // minutter etter midnatt -> «16.25»
const kr = x => `${Number.isInteger(x) ? tall(x) : tall(x).replace(/,(\d)$/, ",$10")} kr`;
// Uvanlige svar i «valg»: gale tall som ligner, uten like
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 13. MATEN OG KLIMAET ============================== */
const KN = { storfe: "storfekjøtt", lam: "lammekjøtt", ost: "ost", laks: "laks", svin: "svinekjøtt", kylling: "kylling", ris: "ris", egg: "egg", fisk: "hvit fisk", belg: "bønner og linser", korn: "korn og brød", gront: "grønnsaker", potet: "poteter" };
const KM = { storfe: "biff", lam: "lammekjott", ost: "hvitost", laks: "laks", svin: "skinke", kylling: "kyllingfilet", ris: "ris", egg: "egg", fisk: "torsk", belg: "linser", korn: "grovbrod", gront: "gulrot", potet: "potet" };
const co2Q = (r, n) => {
  const K = F.MATTALL.klima, T = () => "Tallene er anslag for norsk kosthold.";
  if (r.sjanse(.55)) { const k = r.av(Object.keys(KN)), g = r.av(n < 4 ? [100, 200, 500] : [150, 250, 300, 400]), sv = runde(K[k] * g / 1000, 2); return { type: "tall", sp: `Én kilo **${KN[k]}** gir omtrent **${tall(K[k])} kg** klimagass. Hvor mye gir **${g} gram**?`, fig: F.mat(KM[k], { b: 100 }), svar: sv, tol: .02, enhet: "kg", losning: `${g} g = ${tall(g / 1000)} kg. ${tall(K[k])} · ${tall(g / 1000)} = **${tall(sv)} kg**. ${T()}`, hint: "Gjør om til kilo, og gang." }; }
  const l = r.trekk(Object.keys(KN), 4).sort((a, b) => K[a] - K[b]); if (K[l[1]] - K[l[0]] < .5) return co2Q(r, n);
  const hoy = r.sjanse(.4) && K[l[3]] - K[l[2]] > .8, s = hoy ? l[3] : l[0]; return { type: "valg", sp: `Hva gir vanligvis **${hoy ? "mest" : "minst"}** klimagass per kilo?`, fig: rad(r.bland(l).map(x => [F.mat(KM[x])]), 78), svar: stor1(KN[s]), feil: l.filter(x => x !== s).map(x => stor1(KN[x])), losning: `${l.map(x => `${stor1(KN[x])}: ${tall(K[x])} kg`).join(" · ")}. ${T()}`, hint: "Kommer maten fra planter, fisk eller drøvtyggere?" };
};
const RETTPAR = [["bolognese", "storfe", 400, "belg", 120, "200 g kjøttdeig og 120 g tørre linser", 200], ["taco", "storfe", 400, "belg", 200, "200 g kjøttdeig og 200 g bønner", 200], ["wok", "storfe", 400, "kylling", 400, "400 g kylling", 0], ["gryterett", "lam", 600, "belg", 200, "300 g lam og 200 g kikerter", 300], ["karri", "kylling", 500, "belg", 300, "300 g kikerter", 0]];
const bytteQ = (r, n) => {
  const [rett, a, ga, b, gb, tx, rest] = r.av(RETTPAR), K = F.MATTALL.klima, for1 = runde(K[a] * ga / 1000, 2), etter = runde((K[a] * rest + K[b] * gb) / 1000, 2);
  return { type: "tall", sp: `En ${rett} til fire har **${ga} g ${KN[a]}** (${tall(K[a])} kg klimagass per kg). Klassen bruker i stedet **${tx}**. ${stor1(KN[b])} gir ${tall(K[b])} kg per kg. Hvor mye klimagass gir den **nye** varianten, bare regnet på disse råvarene?`, svar: etter, tol: .03, enhet: "kg", losning: `${rest ? `${tall(rest / 1000)} · ${tall(K[a])} = ${tall(runde(rest * K[a] / 1000, 2))} kg, og ` : ""}${tall(gb / 1000)} · ${tall(K[b])} = ${tall(runde(gb * K[b] / 1000, 2))} kg. Til sammen **${tall(etter)} kg**. Den første varianten ga ${tall(for1)} kg.`, hint: rest ? "Regn ut hver råvare for seg, og legg sammen." : "Gjør gram om til kilo først." };
};
const fraktQ = (r, n) => {
  const M = F.MATTALL.frakt, N = { fly: "fly", bil: "lastebil", tog: "tog", baat: "skip" }, k = r.av(Object.keys(N)), km = r.av([500, 1000, 2000]);
  if (n > 3 || r.sjanse(.4)) return { type: "tall", sp: `Å frakte **1 tonn** mat **1 km** med ${N[k]} gir omtrent **${tall(M[k])} gram** klimagass. Hvor mange **kilo** blir det på **${tall(km)} km**?`, fig: F.bilde("mattransport", { lys: k }), svar: M[k] * km / 1000, enhet: "kg", hvis: { [tall(M[k] * km)]: "Det er gram. Del på 1000." }, losning: `${tall(M[k])} · ${tall(km)} = ${tall(M[k] * km)} g = **${tall(M[k] * km / 1000)} kg** for et helt tonn mat.`, hint: "Regn i gram først, og del på 1000." };
  return { type: "valg", sp: "Hvilken måte å frakte mat på gir **mest** klimagass for samme mengde og avstand?", svar: "Fly", feil: ["Lastebil", "Tog", "Skip"], losning: `Per tonn og kilometer: fly ${tall(M.fly)} g, lastebil ${M.bil} g, tog ${M.tog} g, skip ${M.baat} g. Svært lite av maten vår kommer med fly.`, hint: "Hva krever mest drivstoff?" };
};
const klimaSim = (r, n) => {
  if (r.sjanse(.55)) { const k = r.av(["storfe", "ost", "laks", "kylling", "belg"]), g = r.hel(4, 14) * 25, v = F.MATTALL.klima[k] * g / 1000, d = Math.max(F.MATTALL.klima[k] * .026, .02); return { type: "sim", sp: `Hvor mye **${KN[k]}** gir omtrent **${tall(runde(v, v < 1 ? 2 : 1))} kg** klimagass? Still inn mengden.`, sim: "klimamat", vis: ["g"], start: { vare: k, g: g < 200 ? 400 : 50 }, maal: { co2: [runde(v - d, 3), runde(v + d, 3)] }, riktige: { g }, losning: `**${g} gram** ${KN[k]} gir ${tall(runde(v, 2))} kg, fordi 1 kg gir ${tall(F.MATTALL.klima[k])} kg.`, hint: "Flytt mengden og se på det røde tallet." }; }
  const V = F.MATTALL.vann, k = r.av(["storfe", "kylling", "korn", "frukt"]), g = r.hel(2, 10) * 50; return { type: "sim", sp: `Hvor mye **${{ storfe: "storfekjøtt", kylling: "kylling", korn: "korn og brød", frukt: "frukt" }[k]}** har et vannavtrykk på omtrent **${tall(Math.round(V[k] * g / 1000))} liter**? Still inn mengden.`, sim: "vannavtrykk", vis: ["g"], start: { vare: k, g: g < 300 ? 500 : 100 }, maal: { liter: [Math.round(V[k] * (g - 20) / 1000), Math.round(V[k] * (g + 20) / 1000)] }, riktige: { g }, losning: `**${g} gram**. Tallet er et snitt for verden, og det meste er regn som faller på åker og beite. I Norge er vann sjelden knapt, men mange andre steder er det det.`, hint: "Flytt mengden og følg med på antall liter." };
};
lag({
  id: "mh8-klima", kap: "Klima og svinn", navn: "Maten og klimaet", ikon: "🌍", om: "Hvorfor en biff og en bønnegryte har så ulikt avtrykk.",
  forklar: () => [
    { t: "Tenk på to tacoer: en med kjøttdeig og en med bønner. De tar like lang tid å lage og metter like godt. Men før de havnet på tallerkenen, hadde de svært ulike reiser bak seg.\n\nAlt vi spiser, har gitt noen utslipp på veien. Det kaller vi maten sitt **klimaavtrykk**.", f: F.rett("taco") },
    { t: "Vi måler avtrykket i **kilo CO₂-ekvivalenter**. Mat gir tre viktige klimagasser: *karbondioksid* fra maskiner og transport, *metan* fra drøvtyggere og rismarker, og *lystgass* fra gjødsel. For å kunne sammenligne regnes de om til det samme som CO₂.\n\nI verden kommer mellom en firedel og en tredel av utslippene fra mat.", f: F.sektor([["Mat", 30], ["Alt annet", 70]]) },
    { t: "Velg ulike matvarer og hold mengden lik. Hvor havner kyr og sauer? De er drøvtyggere, og når mikrobene i magen bryter ned gras, dannes det **metan** som dyra raper ut.", f: F.sim("klimamat", { vare: "storfe", g: 200 }) },
    { t: "**«Er ikke kortreist mat alltid best for klimaet?»** Ikke alltid. For de fleste matvarer er transporten under ti prosent av avtrykket. Det betyr mer *hva* vi spiser enn hvor langt det har reist.\n\nUnntaket er mat som flys. Trykk på fraktmåtene og sammenlign.", f: F.bilde("mattransport", { utforsk: true }) },
    { t: "Per kilo er ikke hele sannheten. 100 gram ost og 100 gram agurk gir kroppen helt ulike ting. Vi spiser heller ikke like mye av alt.\n\nSpør derfor også: Hvor mye bruker vi? Hva får vi av næring? Kunne jorda vært brukt til noe annet?" },
    { t: "Norge har mye fjell og lite kornjord. **Beitedyr** gjør gras om til mat, holder landskapet åpent og gir arbeid i bygdene. Samtidig slipper de ut metan, og de får som regel kraftfôr også.\n\nBegge deler er sant. Hvor mye kjøtt vi bør lage og spise, er et spørsmål folk vurderer ulikt.", f: rad([[F.kjedesteg("kubeite"), "gras blir mat"], [F.kjedesteg("aker"), "korn blir mat"]], 160) },
    { t: "Små endringer i retter mange lager ofte, betyr mest. Her er halvparten av kjøttet byttet med linser. Avtrykket fra kjøttet og linsene går fra 9,5 til 5 kg, og sausen blir både rundere og rimeligere.", f: F.oppskrift({ tittel: "Halvt om halvt-bolognese", porsjoner: 4, tid: "40 min", bilde: F.rett("pasta"), ting: [[200, "g", "kjøttdeig"], [1.5, "dl", "røde linser"], [1, "", "løk"], [2, "", "gulrøtter"], [2, "", "fedd hvitløk"], [1, "ss", "rapsolje"], [2, "ss", "tomatpuré"], [2, "bokser", "hakkede tomater (400 g)"], [2, "dl", "vann"], [2, "ts", "tørket oregano"], [1, "ts", "salt"], [350, "g", "fullkornspasta"]], utstyr: ["stor stekepanne eller gryte", "gryte til pasta", "rivjern"], steg: ["Finhakk løk og hvitløk, og riv gulrøttene. Skyll linsene i en sil.", "Brun kjøttdeigen i oljen på sterk varme, til det ikke er noe rosa igjen.", "Ha i løk, hvitløk, gulrot og tomatpuré. Fres i 3 minutter.", "Ha i linser, tomater, vann, oregano og salt. Småkok under lokk i 20 minutter. Rør av og til, for linser setter seg lett i bunnen.", "Kok pastaen i 3,5 liter vann mens sausen koker.", "Smak til. Trenger den syre, sødme eller salt?"], tips: "Uten kjøtt: Bruk 3 dl linser og 5 dl vann. En skje soyasaus gir umami." }) },
    { t: "**Gjør dette på kjøkkenet:** Velg en rett dere lager ofte. Finn råvaren med størst avtrykk, og prøv å bytte halvparten med noe annet. Smak: Hva ble bedre, og hva må justeres?" }
  ],
  V: { Q: 3.2, S: 1.4 }, X: [[1.8, 1, 5, co2Q], [1.1, 4, 5, bytteQ], [.8, 2, 5, fraktQ], [.8, 2, 5, klimaSim]],
  I: [{ b: "mattransport", n: [1, 3], sp: "Hva slags frakt viser spørsmålstegnet?", d: `1 # fly # flyet # Det gir mest utslipp per tonn og kilometer.
1 # bil # lastebilen # Den kjører det meste av maten den siste delen av veien.
1 # tog # toget # Det gir omtrent en firedel så mye utslipp som lastebilen.
1 # baat # skipet # Det gir minst utslipp og frakter blant annet bananer.` }],
  S: [{ n: [1, 4], sp: "Har maten vanligvis høyt eller lavt klimaavtrykk **per kilo**?", k: ["Lavt", "Høyt"], hint: "Skill mellom planter og produkter fra drøvtyggere.", t: `0 # poteter
0 # gulrøtter
0 # linser
0 # havregryn
0 # epler
0 # kålrot
0 # grovt brød
1 # storfekjøtt
1 # lammekjøtt
1 # gulost # Det går omtrent ti liter melk til én kilo ost.` }, { n: [2, 5], sp: "Hvor i kjeden oppstår utslippet?", k: ["På gården", "I transport og lager", "Hjemme"], hint: "Hvem bruker energien, eller hvor lages gassen?", t: `0 # metan fra kyr
0 # lystgass fra gjødsel
0 # diesel til traktoren på jordet
1 # flyfrakt av bær
1 # strøm til fryselageret
1 # lastebiler mellom byer
2 # bilturen til butikken
2 # stekeovnen som er på uten mat i
2 # mat som blir kastet fra kjøleskapet` }, { n: [3, 5], sp: "Taler argumentet for å ha **mange** beitedyr i Norge, eller for å ha **færre**?", k: ["For mange", "For færre"], hint: "Du trenger ikke være enig. Hvem ville brukt argumentet?", t: `0 # Gras kan ikke spises av mennesker.
0 # Mye norsk jord passer ikke til matkorn.
0 # Beite hindrer at landskapet gror igjen.
0 # Husdyr gir arbeid i bygder med lite annet.
1 # Drøvtyggere slipper ut metan.
1 # Kraftfôret kan inneholde importerte råvarer.
1 # Planter gir mer mat per kilo klimagass.
1 # Helserådet er å begrense rødt kjøtt.` }],
  B: `1 # klimaavtrykk # hvor mye klimagass en vare har gitt fra start til slutt
1 # klimagass # gass som holder på varmen i atmosfæren
1 # kortreist # mat som er laget i nærheten
2 # metan # klimagass som blant annet kommer fra drøvtyggere
2 # utslipp # gasser som slippes ut i lufta
2 # bærekraftig # noe vi kan fortsette med uten å ødelegge for framtiden
3 # CO₂-ekvivalent # enhet som gjør ulike klimagasser sammenlignbare
3 # lystgass # klimagass som kommer fra gjødslet jord
3 # vannavtrykk # vannet som er brukt til å lage en vare
4 # avskoging # når skog hogges, for eksempel for å dyrke soya
4 # drivhus # hus av glass eller plast der planter kan dyrkes varmt`,
  K: `1 # Sett råvarene fra minst til mest klimagass per kilo. # poteter|kylling|ost|lammekjøtt # Omtrent 0,5 · 5,5 · 16,5 · 33,9 kg.
2 # Sett fraktmåtene fra minst til mest utslipp. # skip|tog|lastebil|fly # Per tonn og kilometer: 10, 50, 200 og 1130 gram.
3 # Sett middagene fra minst til mest klimagass. # linsegryte med ris|kyllingwok|storfebiff med poteter # Hovedråvaren avgjør mest.
4 # Hvordan blir gras til klimagass og biff? # kua spiser gras|mikrober i magen bryter det ned|det dannes metan|kua raper|metan varmer atmosfæren # Metan varmer mye mer enn CO₂, men blir borte fra lufta etter rundt tolv år.
5 # Kantinen vil kutte utslipp. Hva er en lur framgangsmåte? # finn rettene som selges mest|regn ut avtrykket for hver|bytt ut noe av råvaren med størst avtrykk|la elevene smake|sammenlign salg og utslipp etterpå # Et tiltak virker bare hvis folk liker maten.`,
  Y: `1 # Storfekjøtt har [høyere|lavere] klimaavtrykk enn linser. Det skyldes blant annet [metan|salt] fra kyrne.
2 # For de fleste matvarer er transporten en [liten|stor] del av avtrykket. Unntaket er mat som kommer med [fly|skip].
3 # Metan kommer fra [drøvtyggere|høner], og [lystgass|oksygen] kommer fra gjødsel.
4 # Når mat kastes, er utslippet [allerede skjedd|gjort om]. Derfor hjelper det å kaste [mindre|sortert].
5 # En norsk tomat fra et drivhus varmet med [fornybar energi|olje] kan ha [lavere|høyere] avtrykk enn en importert.`,
  P: `1 # Poteter har lavt klimaavtrykk # Alle grønnsaker har høyere avtrykk enn kjøtt
1 # Å kaste mindre mat er bra for klimaet # Mat som kastes, gir ingen utslipp fordi den er naturlig
2 # Hva du spiser, betyr ofte mer enn hvor langt det har reist # Kortreist mat har alltid lavest avtrykk
2 # Kylling har lavere avtrykk enn storfekjøtt # Alt kjøtt har like stort avtrykk
3 # Ost har høyere avtrykk enn kylling per kilo # Ost har lavt avtrykk fordi ingen dyr blir slaktet
3 # Tallene for klimaavtrykk er anslag # Klimaavtrykket til en vare er målt helt nøyaktig
4 # Beitedyr kan gjøre gras om til mat # Beitedyr har ingen utslipp, for de spiser bare gras
4 # Lite av maten vår kommer med fly # Det meste av importert mat kommer med fly
5 # To undersøkelser kan gi ulike tall uten at noen har jukset # Når to undersøkelser gir ulike tall, er den ene løgn`,
  Q: `1 # Hva betyr **klimaavtrykk**? # Hvor mye klimagass en vare har ført til # Hvor mye maten veier|Hvor varm maten er|Hvor langt maten har reist # Alt teller: dyrking, fôr, maskiner, lager, transport og avfall.
1 # Hvilken burger har vanligvis lavest klimaavtrykk? # Bønneburger # Storfeburger|Lammeburger|Osteburger av storfe # Belgvekster gir omtrent 2 kg klimagass per kilo, storfe omtrent 24. # # r:burger
1 # Hvilket dyr er en drøvtygger? # Sau # Gris|Høne|Laks # Kyr, sauer, geiter og reinsdyr tygger drøv og slipper ut metan. # # m:lammekjott
1 # Hvilket tiltak hjelper klimaet **og** lommeboka? # Å spise opp restene # Å kaste mat som er kjøpt på tilbud|Å kjøre to ganger til butikken|Å ha ovnen på hele dagen # Maten er allerede laget og betalt.
2 # Hvorfor har storfekjøtt høyere avtrykk enn kylling? # Kyr lager metan og trenger mer fôr # Kyr er større|Kylling fraktes alltid med tog|Storfekjøtt må fryses # Kyr vokser også saktere, så de spiser i lengre tid før slakt. # # m:biff+m:kyllingfilet
2 # Hvilken klimagass kommer fra magen til kyr og sauer? # Metan # Oksygen|Helium|Nitrogen # Mikrober i vomma lager metan når de bryter ned gras. # # s:kubeite
2 # Bananer kommer fra Mellom-Amerika. Hvorfor er avtrykket likevel lavt? # De fraktes med skip # De vokser på båten|De veier ingenting|De flys om natten # Ett skip tar enorme mengder, så det blir lite utslipp per kilo. # # m:banan
2 # Hva er **bærekraftig** matproduksjon? # Den dekker behovene nå uten å ødelegge for dem som kommer etter # Den gir mest mulig mat i år|Den skjer bare i Norge|Den er alltid økologisk # Begrepet handler om natur, mennesker og økonomi på en gang.
3 # Ferske bringebær i januar kan ha høyt avtrykk. Hvorfor? # De kan være fløyet hit # Røde bær gir mer gass|Bær har mye metan|De er tyngre enn sommerens # Frosne bær eller norske bær i sesong er ofte et lettere valg. # # m:bringebaer
3 # Hvorfor er rismarker en kilde til metan? # Mikrober uten oksygen lager gassen i den våte jorda # Risen puster den ut|Rismarker ligger høyt til fjells|Bøndene brenner risen # Når jorda står under vann, er det lite oksygen der. # # s:risterrasse
3 # Hvorfor er ikke **per kilo** alltid den beste måten å sammenligne på? # Matvarer gir ulik næring, og vi spiser ulike mengder # Kilo er en gammel enhet|Klimagass kan ikke veies|Alle matvarer veier det samme # Noen regner derfor per 100 gram protein eller per porsjon.
3 # En familie bytter kjøttdeigen i tacoen med bønner én gang i uka. Hvorfor kan det bety mye? # Det gjentas mange ganger i året # Bønner fjerner klimagass fra lufta|Taco har alltid størst avtrykk|Kjøttdeig er ulovlig # 52 små bytter blir mye til sammen. # # r:taco
4 # Hvorfor kan en importert tomat om vinteren ha **lavere** avtrykk enn en fra et drivhus varmet med gass? # Oppvarmingen kan gi mer utslipp enn frakten # Importerte tomater er mindre|Frakt gir aldri utslipp|Tomater fra sola har ikke vann # Med fornybar energi i drivhuset kan det bli omvendt. # # m:tomat
4 # Lam har høyt avtrykk per kilo, men beiter i fjellet. Hva er riktig å si? # Begge deler er sant og må veies mot hverandre # Da er avtrykket null|Da er beite forbudt|Da er tallet feil # Utslippet er reelt, og det er også nytten av beitet. Hva som teller mest, er et verdispørsmål. # # m:lammekjott
4 # Hva er et godt argument **mot** å se bare på klima når man velger mat? # Næring, pris, dyrevelferd og kultur betyr også noe # Klima har ingenting med mat å gjøre|Alle matvarer har likt avtrykk|Ingen vet noe om klima # Et godt valg tar hensyn til flere ting på en gang.
4 # Soya til dyrefôr er omdiskutert. Hvorfor? # Dyrking kan føre til at skog hogges # Soya har ikke protein|Dyr kan ikke spise soya|Soya vokser bare i Norge # Fôr til norske dyr skal være sertifisert mot avskoging, men mange mener vi bør bruke mer norsk fôr.
5 # Én undersøkelse sier at ost gir 16,5 kg per kilo, en annen 23,9 kg. Hva er den beste forklaringen? # De bruker ulike land og regnemåter # Osten er blitt tyngre|En av dem har regnet feil med vilje|Ost kan ikke undersøkes # Det ene er for norsk kosthold, det andre er et snitt for verden. Bland aldri tall fra ulike undersøkelser. # # m:hvitost
5 # Kantinen vil halvere utslippene. Hva har trolig **størst** virkning? # Bytte ut mye av storfekjøttet # Bruke tynnere servietter|Kjøpe norsk salt|Skru av lyset i ti minutter # Råvarene med høyest avtrykk som brukes mye, gir størst utslag.
5 # En pakke er merket «klimavennlig». Hva bør du spørre om? # Sammenlignet med hva? # Hvor mye veier pakka?|Hvem fant opp ordet?|Er pakka grønn? # Ordet alene sier lite. Et tall, en metode og en kilde gjør påstanden mulig å sjekke.
5 # Klassen er uenig om skolen bør ha kjøttfri mandag. Hva hører hjemme i en god drøfting? # hvor mye det betyr for utslippene|hva elevene synes om å få færre valg # hvem som roper høyest|om læreren liker bønner # Drøfting er å veie ulike hensyn, også dem du selv ikke er enig i.`,
  rask: `Mest metan fra? # kyr # høner|laks|griser
Lavest avtrykk? # potet # ost|lam|storfe
Mest utslipp per tonn? # fly # tog|skip|lastebil
Minst utslipp per tonn? # skip # fly|lastebil|varebil
Gass fra gjødsel? # lystgass # helium|oksygen|neon
Høyest avtrykk? # lam # linser|egg|brød
Drøvtygger? # geit # gris|høne|laks
Bananer fraktes med? # skip # fly|tog|buss
Linser per kilo? # 2 kg # 12 kg|24 kg|34 kg
Storfe per kilo? # 24 kg # 2 kg|5 kg|1 kg`
});

/* ============================== 14. MATSVINN ============================== */
const vektQ = (r, n) => {
  const v = r.hel(1, 4), S = F.MATTALL.svinn;
  if (v === 1) { const el = r.av([20, 25, 30, 40]), g = r.av([20, 30, 40, 50, 60]); return { type: "tall", sp: `Kantinen kastet **${tall(el * g / 1000)} kg** mat etter lunsj. **${el} elever** spiste. Hvor mange **gram** er det per elev?`, fig: F.kjokkenvekt({ g: el * g, ting: "" }), svar: g, enhet: "g", losning: `${tall(el * g / 1000)} kg = ${tall(el * g)} g. ${tall(el * g)} : ${el} = **${g} g** per elev. Da kan dere sammenligne dager med ulikt antall elever.`, hint: "Gjør om til gram, og del på antall elever." }; }
  if (v === 2) { const f = r.av([10, 20, 25, 40, 50]), p = r.av(n < 4 ? [10, 20, 50] : [20, 30, 40, 60]); return { type: "tall", sp: `Skolen kastet **${f} kg** mat i uka. Etter et tiltak kastet de **${tall(f * (100 - p) / 100)} kg**. Hvor mange prosent gikk svinnet **ned**?`, svar: p, enhet: "%", hvis: p !== 50 ? { [tall(100 - p)]: "Så mye er igjen. Hvor mye er borte?" } : undefined, losning: `Nedgangen er ${tall(f)} − ${tall(f * (100 - p) / 100)} = ${tall(f * p / 100)} kg. ${tall(f * p / 100)} : ${f} = ${tall(p / 100)} = **${p} %**.`, hint: "Finn nedgangen først, og sammenlign med det de kastet før." }; }
  if (v === 3) return { type: "tall", sp: `I 2024 ble det kastet omtrent **73 kg** spiselig mat per innbygger i Norge. **35 kg** av det var i hjemmene. Hvor mange prosent er det? Rund av til en hel.`, fig: F.bilde("matsvinn", { lys: "hjemme" }), svar: 48, tol: 1, enhet: "%", losning: `35 : 73 ≈ 0,48 = **48 %**, altså nesten halvparten. Derfor betyr det mye hva vi gjør hjemme.`, hint: "Del delen på det hele, og gang med 100." };
  const pris = r.av([30, 40, 50, 60, 80]), p = r.av([20, 30, 40, 50]); return { type: "tall", sp: `En vare til **${pris} kr** er satt ned **${p} %** fordi datoen er nær. Hva koster den nå?`, fig: F.prislapp({ navn: "Kort dato", pris: pris * (100 - p) / 100, for: pris, mengde: "1 stk", skjul: "pris" }), svar: pris * (100 - p) / 100, enhet: "kr", hvis: { [tall(pris * p / 100)]: "Det er rabatten. Trekk den fra prisen." }, losning: `${p} % av ${pris} er ${tall(pris * p / 100)} kr. ${pris} − ${tall(pris * p / 100)} = **${tall(pris * (100 - p) / 100)} kr**. Det er bare et kupp hvis du får brukt den.`, hint: "Finn rabatten i kroner først." };
};
const mengdeQ = (r, n) => { const [hva, g, enh, fast] = r.av([["pasta", 90, "g", "tørr pasta"], ["poteter", 200, "g", "poteter"], ["ris", 0.75, "dl", "tørr ris"], ["fisk", 150, "g", "fiskefilet"]]), p = r.av([2, 4, 6, 8, 12, 24]); return { type: "tall", sp: `Dere regner **${tall(g)} ${enh}** ${fast} per person. Hvor mye trenger dere til **${p} personer**?`, fig: figur({ pasta: "m:pasta", poteter: "m:potet", ris: "m:ris", fisk: "m:torsk" }[hva]), svar: g * p, enhet: enh, losning: `${tall(g)} · ${p} = **${tall(g * p)} ${enh}**${enh === "g" && g * p >= 1000 ? `, altså ${tall(g * p / 1000)} kg` : ""}. Å regne før du koker er et av de beste tiltakene mot svinn.`, hint: `Gang mengden til én med ${p}.` }; };
const REDD = R(`kokte poteter # pytt i panne # is|smoothie|knekkebrød # rester
brune bananer # bananbrød eller smoothie # pytt i panne|fiskesuppe|salsa # m:banan
tørt brød # brødterninger eller arme riddere # smoothie|juice|gelé # m:loff
slappe gulrøtter # suppe # sushi|kjeks|pudding # m:gulrot
en rest kokt ris # stekt ris # sjokolademelk|pannesaus|syltetøy # m:ris
overmodne tomater # tomatsaus # vafler|havregrøt|smoothie med banan # m:tomat
litt yoghurt på bunnen # dressing eller vaffelrøre # tomatsaus på boks|kjøttkraft|popkorn # m:yoghurt
myke epler # eplemos eller smuldrepai # tacokrydder|fiskekaker|majones # m:eple
kyllingskrog etter middagen # kraft til suppe # smoothie|müsli|kakefyll # m:kyllinglar
stilken på brokkoli # råkost eller suppe # saft|kakestrø|sjokolade # m:brokkoli`).map(([v, s, f, b]) => ({ v, s, f: D(f), b: b === "rester" ? "m:potet" : b }));
const reddQ = (r, n) => { const x = r.av(REDD); return { type: "valg", sp: `Du har **${x.v}**. Hva er en god måte å bruke det på?`, fig: figur(x.b), svar: stor1(x.s), feil: x.f.map(stor1), losning: `**${stor1(x.s)}.** Rester som har stått kaldt, holder seg i 2–4 dager. Lukt og se etter før du bruker dem, og varm varme retter til de er rykende varme.`, hint: "Hvilken rett trenger akkurat den smaken og konsistensen?" }; };
lag({
  id: "mh8-svinn", kap: "Klima og svinn", navn: "Matsvinn: tall og tiltak", ikon: "🗑️", om: "Hvor mye spiselig mat som kastes, hvorfor, og hva som virker.",
  forklar: () => [
    { t: "Tenk deg at du kjøper fire poser mat og setter igjen en av dem på parkeringsplassen. Høres det rart ut? I verden går en stor del av maten tapt på veien fra jord til munn.\n\n**Matsvinn** er mat som kunne vært spist, men som blir kastet. Bananskall og kaffegrut er *matavfall*, men ikke matsvinn.", f: rad([[F.mat("loff"), "svinn hvis det kastes"], [F.mat("te"), "teblader: avfall"]], 140) },
    { t: "I Norge ble det kastet omtrent **73 kilo** spiselig mat per innbygger i 2024. Trykk på leddene. Hvor er haugen størst?", f: F.bilde("matsvinn", { utforsk: true }) },
    { t: "Hvorfor er svinn et problem? Alt som ble brukt på å lage maten, er brukt til ingen nytte: jord, vann, arbeid og energi. Svinn står for **8–10 prosent** av verdens klimagassutslipp (FN, 2024).\n\nDet går riktig vei: Fra 2015 til 2024 gikk svinnet i Norge ned 24 prosent. Målet er å halvere det innen 2030.", f: F.soyler([["Mål 2030", 50], ["Nådd i 2024", 24]], { over: true }) },
    { t: "Det meste som kastes hjemme, er rester av måltider, frukt og grønt, og brød. Grunnene er ofte små: Vi lager litt for mye, glemmer noe bakerst i kjøleskapet, eller kaster på dato uten å smake.\n\nIngen gjør dette med vilje. Derfor er det systemet, ikke skammen, som hjelper." },
    { t: "**Fire grep som virker:**\n\n1. **Planlegg:** Se i kjøleskapet før du handler.\n2. **Mål:** Regn ut hvor mye pasta, ris og potet dere trenger.\n3. **Først inn, først ut:** Sett det som må brukes, lengst fram.\n4. **Frys:** Brød i skiver, rester i små bokser med dato.", f: F.bilde("frysing", { navn: true }) },
    { t: "«Best før» er ikke «dårlig etter». Se, lukt og smak. Men «siste forbruksdag» skal du holde deg til, og ris og pasta som har stått lenge i romtemperatur, skal kastes. **Trygghet går foran svinn.**\n\nKjøl rester raskt, og bruk dem innen 2–4 dager." },
    { t: "Rester er halvferdig mat. Trykk på dem og se hva de kan bli.", f: F.bilde("rester", { utforsk: true }) },
    { t: "En restemiddag trenger en base, noe grønt, noe med protein og en god smak. Oppskriften er bare et eksempel.", f: F.oppskrift({ tittel: "Pytt i panne med det du har", porsjoner: 4, tid: "25 min", bilde: F.rett("omelett"), ting: [[800, "g", "kokte poteter"], [1, "", "løk"], [300, "g", "grønnsaker, kokte eller rå"], [200, "g", "rester av kjøtt, eller bønner"], [2, "ss", "rapsolje"], [4, "", "egg"], [0.5, "ts", "salt"], ["", "", "pepper og urter"]], utstyr: ["stor stekepanne", "liten stekepanne til egg"], steg: ["Skjær alt i terninger på omtrent 1 cm. Like store biter blir like varme.", "Stek potetene i halvparten av oljen på ganske sterk varme i 8 minutter. La dem ligge i ro, så blir de sprø.", "Ha i løk og rå grønnsaker, og stek i 5 minutter til.", "Ha i kokte rester, og varm til alt er rykende varmt.", "Stek eggene i resten av oljen, og legg dem på toppen. Smak til."], tips: "Er noen allergiske mot egg, bruker du flere bønner. Syltet rødbete eller agurk ved siden av gir syre." }) },
    { t: "**Gjør dette på kjøkkenet:** Lag en «spis meg først»-boks i kjøleskapet, og legg i det som må brukes. Prøv i to uker. Hva havnet der oftest, og hva kunne dere kjøpt mindre av?" }
  ],
  V: { Q: 3.2, S: 1.4 }, X: [[2, 2, 5, vektQ], [1, 1, 4, mengdeQ], [1, 1, 4, reddQ]],
  I: [{ b: "matsvinn", n: [1, 3], sp: "Hvilket ledd i matkjeden peker spørsmålstegnet på?", o: {}, d: `1 # gaard # gården # Noe blir liggende på jordet eller har feil størrelse.
1 # industri # industrien # Rester fra produksjon og varer med feil.
1 # butikk # butikken # Varer går ut på dato før noen kjøper dem.
1 # hjemme # hjemmene # Her kastes det aller mest.` }],
  S: [{ n: [1, 3], sp: "Er det **matsvinn** eller matavfall vi ikke kan spise?", k: ["Matsvinn", "Annet matavfall"], hint: "Kunne maten vært spist på et tidspunkt?", t: `0 # brødskiver som ble gamle
0 # pasta igjen i gryta
0 # et uspist eple
0 # yoghurt kastet på «best før»-datoen
0 # brokkolistilk # Stilken er god å spise. Skrell den hvis den er trevlete.
0 # salat som ble glemt i skuffen
1 # bananskall
1 # eggeskall
1 # kaffegrut
1 # teposer
1 # kyllingbein # Beina kan først kokes til kraft.
1 # avokadostein` }, { n: [2, 4], sp: "Hvem kan gjøre tiltaket?", k: ["Hjemme", "Butikken", "Industri og gård"], hint: "Hvem bestemmer over det?", t: `0 # se i kjøleskapet før handling
0 # fryse brød i skiver
0 # lage suppe av rester
1 # sette ned prisen på varer med kort dato
1 # gi overskudd til en matsentral # Matsentraler gir mat videre til dem som trenger den.
1 # selge skjeve grønnsaker
2 # lage juice av epler som er for små
2 # bruke mer av dyret
2 # skrive «ofte god etter» på melka` }, { n: [3, 5], sp: "Reduserer tiltaket svinnet, eller flytter det bare problemet?", k: ["Mindre svinn", "Ikke mindre svinn"], hint: "Blir maten spist, eller havner den i en dunk likevel?", t: `0 # lage riktig mengde
0 # spise rester til lunsj
0 # fryse overskudd med dato på
0 # kjøpe to løse gulrøtter i stedet for en stor pose
0 # gi bort mat du ikke rekker å spise
1 # kaste maten i riktig dunk # Kildesortering gir biogass, og det er bra. Men maten er fortsatt kastet.
1 # kjøpe tre for to uten plan
1 # la være å se på restene
1 # skylle maten ned i vasken` }],
  B: `1 # matsvinn # mat som kunne vært spist, men som blir kastet
1 # rester # mat som er igjen etter et måltid
1 # matavfall # alt av mat som kastes, også skall og bein
2 # best før # dato som sier noe om kvaliteten
2 # biogass # gass laget av matavfall som kan brukes til drivstoff
2 # matsentral # sted som samler overskuddsmat og deler den ut
3 # først inn, først ut # det eldste i kjøleskapet brukes først
3 # tiltak # noe man gjør for å endre en situasjon
4 # donere # gi bort uten betaling
4 # biogjødsel # næring til jorda, laget av råtnet matavfall
4 # matsvinnloven # lov fra 2025 som gir bedrifter plikter om svinn`,
  K: `1 # Du skal handle uten å få svinn. Hva er lurt? # se i kjøleskapet|planlegg måltidene|skriv handleliste|kjøp det som står på lista|sett det nye bakerst # Da brukes det eldste først.
2 # Sett leddene fra minst til mest svinn i Norge per innbygger. # butikk|gård|industri|hjemme # Omtrent 7, 8, 12 og 35 kg i 2024.
3 # Hva er best å gjøre med overskuddsmat? Sett fra best til dårligst. # spise den selv|gi den til andre mennesker|bruke den til dyrefôr|lage biogass av den|brenne den med restavfallet # Jo høyere opp, desto mer av verdien blir tatt vare på.
4 # Klassen vil redusere svinnet i kantinen. Sett arbeidet i rekkefølge. # vei det som kastes i en uke|finn ut hva og hvorfor|velg ett tiltak|gjennomfør det i to uker|vei på nytt|sammenlign # Uten å måle vet dere ikke om det virket.
5 # Hva skjer med matavfall som blir sortert? # det hentes i egen pose|bakterier bryter det ned uten oksygen|det dannes biogass|gassen blir drivstoff til busser|resten blir gjødsel på jordet # Slik kan næringen komme tilbake til jorda.`,
  Y: `1 # Mat som kunne vært spist, heter [matsvinn|biogass]. Det meste kastes [hjemme|i butikken].
2 # Fra 2015 til 2024 gikk svinnet i Norge [ned|opp]. Målet er å [halvere|fjerne] det innen 2030.
3 # Å sortere matavfall er [bra|dårlig], men å kaste [mindre|mer] er enda bedre.
4 # Rester må kjøles [raskt|sakte] og brukes innen [2–4 dager|2–4 uker].
5 # Når du måler svinn per person, kan du sammenligne grupper av [ulik|bare lik] størrelse.`,
  P: `1 # Bananskall er matavfall, men ikke matsvinn # Alt som havner i matdunken, er matsvinn
1 # Brød kan fryses # Brød blir farlig av å fryses
2 # Hjemmene står for omtrent halvparten av svinnet # Butikkene kaster aller mest mat i Norge
2 # Mat kan være fin etter «best før» # «Best før» betyr farlig dagen etter
3 # Kildesortering er bra, men gir ikke mindre svinn # Når maten sorteres, er den ikke svinn lenger
3 # Et tilbud er bare billig hvis maten blir spist # Det lønner seg alltid å kjøpe tre for to
4 # Svinn på gården kan skyldes krav til form og størrelse # Bønder kaster aldri mat
4 # Trygg mat går foran mindre svinn # Man bør spise alt, også det som har stått ute hele natta
5 # Mindre svinn gir mindre utslipp # Svinn påvirker ikke klimaet, for mat er naturlig`,
  Q: `1 # Hvilket av dette er **matsvinn**? # Tre brødskiver i søpla # Eggeskall|Kaffegrut|Bananskall # Brødet kunne vært spist. # # m:loff
1 # Hvor kastes det mest mat i Norge? # Hjemme hos folk # På gårdene|I butikkene|I fabrikkene # Omtrent 35 av 73 kilo per innbygger i 2024.
1 # Hvor i kjøleskapet bør du sette maten som må brukes først? # Lengst fram, der du ser den # Bakerst|Under grønnsakene|Oppå kjøleskapet # Det vi ikke ser, glemmer vi. # # k:kjoleskap
1 # Hva er lurest å gjøre med halve brødet du ikke rekker å spise? # Fryse det i skiver # Sette det i kjøleskapet|La det ligge i sola|Helle vann på det # Da kan du ta ut én skive om gangen og riste den. # # m:grovbrod
2 # Hvilke matvarer kastes det mest av hjemme? # rester fra måltider|frukt og grønt|brød # sukker|hermetikk # Det er mat som fort blir dårlig, eller som vi lager for mye av.
2 # Hva betyr «ofte god etter» på melka? # Se, lukt og smak før du kaster # Den blir bedre etter datoen|Den må kokes|Den er blitt til yoghurt # Teksten skal minne oss på at datoen handler om kvalitet. # # m:melk
2 # Hva er en **matsentral**? # Et sted som deler ut overskuddsmat # En stor fryser|En butikk for dyre varer|En fabrikk som lager biogass # Butikker og produsenter gir mat som er fin, men som ikke blir solgt.
2 # Hvorfor er det lurt å skrive **dato** på rester du fryser? # Så det eldste blir brukt først # Så maten fryser fortere|Så bakteriene dør|Så maten smaker mer # Skriv også hva det er. Frosne gryteretter ligner på hverandre. # # b:frysing
3 # Hvorfor er svinn hjemme «dyrere» for klimaet enn svinn på gården? # Maten er da også fraktet, bearbeidet og kjølt # Maten hjemme veier mer|Gårder har ikke utslipp|Søppelbiler går på gras # Jo lenger ut i kjeden, desto mer energi er lagt ned i maten.
3 # Butikken selger «store poser til lavere kilopris». Når gir det **mer** svinn? # Når du ikke får brukt opp innholdet # Når posen er grønn|Når du deler med naboen|Når du fryser halvparten # Billig per kilo er ikke billig hvis halvparten kastes.
3 # Hva er forskjellen på å **sortere** og å **redusere**? # Sortering behandler avfallet, reduksjon hindrer det # Det er det samme|Reduksjon gjelder bare plast|Sortering gir mindre mat i butikken # Begge er nyttige, men det beste er at maten blir spist.
3 # Kantinen setter fram mindre tallerkener, og folk kan forsyne seg flere ganger. Hvorfor virker det? # Folk tar passe mye og henter mer ved behov # Maten blir varmere|Tallerkenene er billigere|Folk blir ikke mette # Tiltaket gir mindre igjen på tallerkenene uten at noen må gå sultne.
4 # Klasse A kastet 2 kg med 20 elever. Klasse B kastet 2,4 kg med 30 elever. Hvem kastet minst **per elev**? # Klasse B # Klasse A|Like mye|Det kan ikke regnes ut # A: 2000 : 20 = 100 g. B: 2400 : 30 = 80 g.
4 # Matsvinnloven fra 2025 retter seg mot bedrifter. Hvilken plikt passer inn der? # Å tilby mat som er fin, til andre før den kastes # Å sjekke søpla hjemme hos kunder|Å selge mat som er farlig|Å slutte å selge brød # Loven ble vedtatt i 2025. Den gjelder ikke det folk gjør hjemme.
4 # Hvorfor blir det svinn av grønnsaker som er skjeve eller små? # Kjøpere vil ofte ha lik form og størrelse # Skjeve grønnsaker er giftige|De mangler vitaminer|De kan ikke vaskes # Noen steder selges de nå billigere, eller de blir til suppe og juice. # # m:gulrot
4 # Hvilken undersøkelse gir best svar på hvor mye mat elevene kaster? # Å veie maten hver dag i to uker # Å spørre én elev|Å se i dunken én gang|Å gjette ut fra lukten # Folk husker dårlig og svarer gjerne litt pent. Vekta lyver ikke. # # k:kjokkenvekt
5 # Etter tiltaket gikk svinnet fra 60 til 45 g per elev. Samme uke var det pizza hver dag. Hva bør dere tenke? # Menyen kan også ha påvirket resultatet # Tiltaket er bevist|Tiltaket er mislykket|Pizza kan ikke veies # Endre én ting om gangen, eller mål over lengre tid med vanlig meny.
5 # Noen mener butikkene må slutte med «ta 3, betal for 2». Hva er et godt **motargument**? # Familier med dårlig råd kan spare penger # Tilbud gjør maten farlig|Butikkene kaster aldri noe|Tre er et ulykkestall # Et kompromiss er å gi rabatt på én vare. Da slipper folk å kjøpe mer enn de trenger.
5 # Risen har stått i romtemperatur siden i går. Søsteren din vil ikke ha svinn. Hva er riktig? # Kaste den, for den kan ha giftstoffer # Koke den på nytt, så er den trygg~Giften fra Bacillus cereus tåler koking.|Lukte på den og spise|Ha på mer salt # Neste gang: Kjøl risen raskt, så blir det både trygt og uten svinn. # # m:ris
5 # Hvilket tiltak endrer mest for en hel skole over tid? # En fast rutine for å måle og justere mengden # En plakat ved utgangen|En konkurranse én dag|Et foredrag i september # Rutiner fortsetter å virke når nyhetens interesse er borte.`
});

/* ============================== 15. NORSK MAT: TRADISJON OG ENDRING ============================== */
const LOKAL = R(`fårikål # lam og kål kokt i lag med hel pepper # farikal # nasjonalretten
raspeballer # rå, revet potet blandet med mel og kokt til baller # raspeballer # kalles også komle, klubb eller ball
lutefisk # tørrfisk som er bløtlagt i vann og lut # lutefisk # spises mest i november og desember
rakfisk # ørret eller røye som har modnet i saltlake # rakfisk # særlig fra innlandet, blant annet Valdres
rømmegrøt # grøt kokt på fet rømme og mel # rommegrot # festmat fra tida da smør og rømme var dyrebart
pinnekjøtt # saltet og tørket lammeribbe som dampes # pinnekjott # julemat som kommer fra Vestlandet
lapskaus # gryte av kjøtt, poteter og rotgrønnsaker # lapskaus # ofte laget av rester
lefse # tynt, mykt brød stekt på takke # lefse # finnes i mange lokale varianter`).map(([n, h, f, m]) => ({ n, h, f, m }));
const rettQ = (r, n) => { const l = r.trekk(LOKAL, 4), x = l[0]; if (n < 4 && r.sjanse(.35)) return { type: "par", sp: "Hva er rettene laget av?", par: l.map(y => [stor1(y.n), y.h]), losning: l.map(y => `**${stor1(y.n)}:** ${y.h}. ${stor1(pkt(y.m))}`).join("\n") }; return r.sjanse(.5) ? { type: "valg", sp: "Hvilken tradisjonsrett er dette?", fig: F.rett(x.f, { alt: "Tegning av en rett" }), svar: stor1(x.n), feil: l.slice(1).map(y => stor1(y.n)), losning: `**${stor1(x.n)}** er ${x.h}. ${stor1(pkt(x.m))}`, hint: `Retten er ${x.h}.` } : { type: "valg", sp: `Hvilken rett er dette?\n\n{lilla:«${stor1(x.h)}»}`, svar: stor1(x.n), feil: l.slice(1).map(y => stor1(y.n)), losning: `**${stor1(x.n)}** – ${pkt(x.m)}`, hint: "Hva er hovedråvaren, og hvordan er den behandlet?" }; };
const KONS = R(`tørrfisk # tørking # Uten vann kan ikke bakteriene vokse. Kald vind og litt sol gjør jobben.
klippfisk # salting og tørking # Saltet trekker ut vann, og tørkingen tar resten.
flatbrød # steking til det er tørt # Tørt brød uten gjær kunne ligge i måneder på stabburet.
fenalår # salting og tørking # Låret ligger i salt først og henger så i luft i to til fire måneder.
rakfisk # salt og modning uten luft # Melkesyre og salt stopper uønskede bakterier. Dette krever streng kontroll.
surmelk # syrning # Melkesyrebakteriene gjør melka så sur at andre bakterier trives dårlig.
røkelaks # salting og røyking # Røyken tørker fisken og har stoffer som hemmer bakterier.
syltetøy # koking med sukker # Sukkeret binder vannet, så muggen får det vanskelig.`).map(([v, m, h]) => ({ v, m, h }));
const konsQ = (r, n) => { const l = r.trekk(KONS, 8), x = l[0], g = [...new Set(l.map(y => y.m))].filter(m => m !== x.m).slice(0, 3); return n < 4 ? { type: "valg", sp: `Hvordan får **${x.v}** lang holdbarhet?`, svar: stor1(x.m), feil: g.map(stor1), losning: `**${stor1(x.v)}:** ${x.m}. ${x.h}`, hint: "Hva er gjort med maten: Er den tørr, salt, sur, søt eller røykt?" } : { type: "valg", sp: `Hvorfor holder **${x.v}** seg så lenge?`, svar: x.h.split(". ")[0].replace(/\.$/, "") + ".", feil: r.trekk([...new Set(l.slice(1).filter(y => y.m !== x.m).map(y => y.h.split(". ")[0].replace(/\.$/, "") + "."))], 3), losning: `Metoden er ${x.m}. ${x.h}`, hint: "Bakterier trenger vann, varme og passe surhet. Hva mangler her?" }; };
const HIST = [["poteter blir vanlige i Norge", 1800], ["skolene i Oslo gir varm mat", 1885], ["Oslofrokosten", 1932], ["frossenpizza i butikkene", 1980], ["taco på fredag er blitt en vane", 2010]];
const tidQ = (r, n) => { const l = r.trekk(HIST, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge, eldst først.", svar: l.map(x => x[0]), losning: "Poteten slo gjennom fra slutten av 1700-tallet. Varm skolemat kom i Oslo i 1880-årene, Oslofrokosten i 1930-årene, frossenpizzaen i 1980, og fredagstacoen ble en vane fra 1990-årene og utover.", hint: "Hva krever fryser? Hva kom før det fantes strøm på kjøkkenet?" }; };
lag({
  id: "mh8-norsk", kap: "Mat og kultur", navn: "Norsk mat: tradisjon og endring", ikon: "🏔️", om: "Hvorfor maten ble slik den ble, og hvordan den fortsatt forandrer seg.",
  forklar: () => [
    { t: "Hva er mest norsk: fårikål, grovt brød med brunost, eller taco på fredag? Alle tre er på sitt vis norske, men de kom til på svært ulik tid.\n\nMat er aldri helt ferdig. For å forstå hvorfor vi spiser som vi gjør, begynner vi med et problem: **vinteren**.", f: rad([[F.rett("farikal"), "fårikål"], [F.rett("brodskiver"), "brødmat"], [F.rett("taco"), "taco"]], 105) },
    { t: "I mange hundre år vokste nesten all maten på noen korte sommermåneder. Det folk høstet, slaktet og fisket, måtte vare til neste sommer. Uten kjøleskap var svaret å **konservere**: ta bort vannet, eller gjøre maten så salt eller sur at bakteriene ikke trives. Trykk på metodene.", f: F.bilde("konservering", { utforsk: true }) },
    { t: "Derfor er så mye norsk tradisjonsmat tørket, saltet, røykt eller syrnet. **Stabburet** var kjøleskap, fryser og bank på en gang. Legg merke til den løse trappa og stolpene: De skulle holde mus og fukt ute.", f: F.bilde("stabbur", { utforsk: true }) },
    { t: "**Naturen** bestemte hva folk spiste hvor. Langs kysten var det fisk og sild. På Vestlandet gikk sauene ute, og jula fikk *pinnekjøtt*. I kornbygdene på Østlandet hadde folk griser, og der ble *ribbe* vanlig.\n\n**Tørrfisk** fra nord ble tørket av kald vind og solgt til Europa alt i vikingtida. Den er fortsatt en stor eksportvare.", f: F.bilde("torkfisk", { utforsk: true }) },
    { t: "«Ekte norsk» mat er ofte kommet utenfra. **Poteten** er fra Sør-Amerika og kom til Norge på 1700-tallet. **Kaffe** er fra Afrika. **Kanel** i bollene er fra Asia. Det som er nytt for én generasjon, er tradisjon for den neste.", f: F.tidslinje([[1750, "Poteten kommer"], [1900, "Gjærbrød blir vanlig"], [1932, "Oslofrokosten"], [1980, "Frossen pizza"]]) },
    { t: "Hva endrer matvanene? **Teknologi** (komfyr, fryser), **råd og lover**, **penger**, **handel** og **mennesker som flytter**. Folk som har kommet til Norge, har tatt med seg retter som nå er hverdagsmat for mange. Nordmenn som reiste ut, tok lefsa med til Amerika." },
    { t: "Norge har hatt flere matkulturer hele tida. Samisk, kvensk, skogfinsk og romani/taternes matkultur er alle en del av landets historie. *Kaffeost* brukes både i samisk og kvensk tradisjon, og *motti* er en skogfinsk rett av havremel. Neste ferdighet handler om samisk mat." },
    { t: "Fårikål ble kåret til nasjonalrett i 1972 og på nytt i 2014. Den viser hvordan enkle råvarer og lang tid kan gi mye smak.", f: F.oppskrift({ tittel: "Fårikål", porsjoner: 4, tid: "2 t 45 min", bilde: F.rett("farikal"), ting: [[1.5, "kg", "lammekjøtt med bein (fårikålkjøtt)"], [1.5, "kg", "hodekål"], [4, "ts", "hel svart pepper"], [2, "ts", "salt"], [3, "dl", "vann"], [1, "kg", "poteter"]], utstyr: ["stor gryte med lokk", "kokkekniv"], steg: ["Del kålen i båter. La stilken sitte i, så holder båtene sammen.", "Legg kjøtt og kål lagvis i gryta, med det feteste kjøttet nederst. Dryss salt og pepper mellom lagene.", "Hell på vannet, kok opp, og legg på lokk.", "La det småkoke i 2–2,5 timer. Retten er ferdig når kjøttet løsner fra beinet.", "Kok potetene de siste 25 minuttene.", "Server rykende varmt på varme tallerkener."], tips: "Hvorfor så lenge? Seigt kjøtt har bindevev som må bli til gelatin. Uten kjøtt: Bruk kål, rotgrønnsaker og hvite bønner, og kok i 40 minutter." }) },
    { t: "**Gjør dette i praksis:** Spør en voksen over 60 år hva som var hverdagsmat da de var 13. Hva spiser du som de aldri hadde smakt, og omvendt? Finn én grunn til hver forskjell." }
  ],
  V: { Q: 3.2, I: 1.4, S: 1.4 }, X: [[1.7, 1, 5, rettQ], [1.4, 2, 5, konsQ], [.4, 3, 5, tidQ]],
  I: [{ b: "stabbur", n: [1, 4], d: `1 # stolper # stolpene # De løfter huset opp fra bakken, så mus og fukt holdes ute.
2 # trapp # den løse trappa # Åpningen inn til døra gjorde det vanskelig for mus å komme inn.
2 # korn # kornbingen # Her lå kornet tørt gjennom vinteren.
2 # speke # spekematen # Saltet kjøtt hang i luft og tørket videre.
1 # flatbrod # flatbrødet # Tørt brød som kunne ligge i månedsvis.` }, { b: "torkfisk", n: [2, 4], d: `2 # hjell # hjellen # Et stativ av stokker som fisken henger på.
2 # fisk # torsken # Den henger to og to, uten salt.
3 # vind # vinden # Den frakter bort fuktigheten.` }, { b: "klippfisk", n: [3, 5], sp: "Hva viser spørsmålstegnet?", d: `3 # flekke # flekkingen # Fisken deles, og ryggbeinet tas ut.
3 # salte # saltingen # Salt trekker vann ut av fisken.
3 # torke # tørkingen # Fisken mister enda mer vann. Før lå den på svaberg i sola.` }],
  S: [{ n: [1, 4], sp: "Vokste råvaren i Norge før år 1500, eller kom den senere?", k: ["Fantes i Norge", "Kom senere"], hint: "Tenk på hva som kom fra Amerika, og hva som krever varme.", t: `0 # bygg
0 # sild
0 # sauekjøtt
0 # blåbær
0 # surmelk
0 # torsk
0 # havre
1 # potet # Den kommer fra Sør-Amerika.
1 # tomat # Tomaten er også fra Amerika.
1 # mais
1 # paprika
1 # kakao` }, { n: [2, 5], sp: "Hva var den viktigste grunnen til endringen?", k: ["Teknologi", "Handel og reiser", "Folk som flyttet hit"], hint: "Var det en maskin, en vare, eller mennesker med oppskrifter?", t: `0 # Frossen fisk ble vanlig da folk fikk fryser.
0 # Vedkomfyren gjorde det lettere å bake gjærbrød hjemme.
0 # Kjøleskapet gjorde at færre måtte salte kjøtt.
1 # Kaffe og sukker kom med skip.
1 # Folk smakte pizza på ferie og ville ha det hjemme.
1 # Bananer kunne kjøpes hele året.
2 # Pakistanske familier åpnet butikker med krydder og ris.
2 # Tyrkere og kurdere startet kebabsteder i byene.
2 # Vietnamesiske familier åpnet restauranter med nudelsupper.` }],
  B: `1 # tradisjon # noe som går i arv fra en generasjon til den neste
1 # konservere # å gjøre maten holdbar lenge
1 # nasjonalrett # rett som mange forbinder med et land
2 # stabbur # hus på gården der maten ble lagret
2 # speke # å salte og tørke kjøtt
2 # hjell # stativ der fisk henger til tørk
2 # husmannskost # enkel hverdagsmat av vanlige råvarer
3 # lut # sterk løsning som får tørrfisk til å svelle
3 # selvberging # å klare seg med det man lager selv
3 # takke # stor, flat stekeplate til lefse og flatbrød
4 # matkultur # hva folk spiser, hvordan de lager det, og hva det betyr
4 # klippfisk # torsk som er saltet og tørket`,
  K: `1 # Slik lages lefse. # kok og mos potetene|bland inn mel|kjevle tynt|stek på takke|smør og brett # Potetlefser er myke fordi potetene holder på vann.
2 # Fårikål til søndag. Hva gjør du først og sist? # del kålen i båter|legg kjøtt og kål lagvis|hell på vann|småkok i over to timer|server på varme tallerkener # Lang tid og lav varme gjør kjøttet mørt.
3 # Fra torsk til lutefisk. # torsken fanges i nord|den henges på hjell til den er tørr|den tørre fisken bløtlegges i vann|den ligger i lut og sveller|luta vannes ut|fisken dampes eller bakes # Tørkingen gjør at den holder i årevis, og luta gjør den myk igjen.
4 # Hvordan kan en ny rett bli «norsk»? # noen få smaker den på reise|en butikk begynner å selge ingrediensene|familier lager sin egen variant|den blir en fast vane|barna synes den alltid har vært der # Slik gikk det med tacoen fra 1960-tallet til i dag.`,
  Y: `1 # Før kjøleskapet måtte maten [konserveres|kastes]. Den kunne tørkes, røykes eller [saltes|vaskes].
2 # Tørrfisk er tørket [uten|med] salt. Klippfisk er [saltet|syltet] og tørket.
3 # Pinnekjøtt er av [lam|svin] og kommer fra [Vestlandet|Finnmark]. Ribbe er av [svin|lam].
4 # Poteten kom fra [Sør-Amerika|Asia] og ble vanlig i Norge rundt år [1800|1500|1900].
5 # At retter endrer seg, viser at tradisjon er [levende|uforanderlig]. Taco i Norge er derfor en del av dagens [matkultur|konservering].`,
  P: `1 # Mye tradisjonsmat er laget for å tåle lang lagring # Tradisjonsmat er salt bare fordi folk elsket salt
1 # Poteten kommer opprinnelig fra Sør-Amerika # Poteten har alltid vokst i Norge
2 # Norsk mat varierer fra landsdel til landsdel # Alle i Norge spiste det samme før i tida
2 # Tørrfisk har vært handelsvare siden vikingtida # Eksport av fisk begynte med flyene
3 # Tradisjoner forandrer seg hele tida # En ekte tradisjon er alltid helt lik
3 # Kjøtt var festmat for mange før # Folk spiste kjøtt til middag hver dag for 200 år siden
4 # Skolene i Oslo delte ut frokost i 1930-årene # Skolemat i Norge er en helt ny idé
4 # Samisk og kvensk mat er også en del av matkulturen i Norge # Det finnes bare én norsk matkultur
5 # Taco i Norge er blitt annerledes enn i Mexico # Fredagstacoen er lik den folk spiser i Mexico`,
  Q: `1 # Hvorfor måtte folk konservere mat før? # Den skulle vare gjennom vinteren # De likte ikke fersk mat|Det var billigere enn fryser|Kongen krevde det # Det vokste bare mat noen få måneder i året. # # b:stabbur
1 # Hvilken rett er Norges nasjonalrett? # Fårikål # Pizza|Lasagne|Sushi # Den ble kåret i 1972 og på nytt i 2014. Fårikålens dag er siste torsdag i september.
1 # Hva er hovedråvarene i **fårikål**? # Lam og kål # Svin og poteter|Torsk og gulrot|Rein og mais # I tillegg kommer hel pepper, salt og vann. # # m:hodekal
1 # Hva er **flatbrød**? # Tynt, tørt brød som holder lenge # Mykt brød med mye gjær|En type ost|Tørket fisk # Det ble stekt på takke og stablet på stabburet. # # m:flatbrod
2 # Hvorfor passer det å tørke fisk i Lofoten seinvinter og vår? # Kald vind, få fluer og lite frost # Fisken er minst da|Sola er varmest da|Da er det mest regn # For varmt gir råtten fisk, og for kaldt ødelegger den. # # b:torkfisk
2 # Hvorfor er ribbe vanligst på Østlandet og pinnekjøtt på Vestlandet? # Griser trengte korn, sauer klarte seg på beite # Det var bestemt ved lov|Østlandet mangler salt|Vestlandet hadde ikke ovner # Det folk hadde på gården, ble julemat. I dag spises begge deler i hele landet. # # r:ribbe+r:pinnekjott
2 # Hva er **surkål** i en vanlig norsk julemiddag? # Kål kokt med eddik, sukker og karve # Kål som er råtten|Kål med rømme|Rå kål med sitron # I Tyskland og Øst-Europa er surkål derimot gjæret med melkesyrebakterier.
2 # Hva var **Oslofrokosten**? # Gratis mat til skoleelever i 1930-årene # En dyr hotellfrokost|En konkurranse i grøtspising|Navnet på en ost # Den hadde grovt brød, melk, ost, frukt eller grønnsaker og tran. Senere gikk byen over til matpakke.
3 # Hvorfor var smør og rømme **festmat**? # Det krevde mye melk og arbeid # Det var importert|Det var farlig til hverdags|Det ble solgt på apotek # Rømmegrøt til bryllup og slått viste at man bød på det beste. # # r:rommegrot
3 # Hva gjorde poteten så viktig rundt år 1800? # Den ga mye mat på lite jord # Den var søt|Den tålte ikke lagring|Den erstattet fisken # Poteter har også vitamin C, og færre fikk skjørbuk. # # m:potet
3 # Matpakka er en norsk vane. Hvilken forklaring stemmer best? # Skolen sluttet med frokost, og brød er lett å ta med # Det er forbudt med varm mat på skolen|Barn liker bare brød|Brød er oppfunnet i Norge # I land som Sverige og Finland får elevene varm skolemat. # # r:matpakke
3 # Hva slags mat er **sodd**? # Klar suppe med kjøtt og boller fra Trøndelag # Søt kake fra Oslo|Tørket fisk fra Lofoten|Brød fra Finnmark # Sodd er festmat, og mange har den til konfirmasjon og bryllup.
4 # Hvorfor finnes det så mange navn på **raspeballer**? # Retten er laget i mange bygder med egne dialekter # Den er ny hvert år|Den kommer fra mange land|Navnet må byttes ved lov # Komle, klubb, ball, potetball og raspeball er varianter over samme idé. # # r:raspeballer
4 # Hvordan påvirket **fryseren** matvanene? # Folk trengte ikke salte og tørke like mye # Folk sluttet å spise fisk|Maten ble saltere|Alle flyttet til byen # Spekemat og tørrfisk ble mat vi spiser fordi vi liker det, ikke fordi vi må.
4 # Hva er den beste grunnen til å kalle **taco** en del av norsk matkultur i dag? # Mange familier har den som fast vane # Den er oppfunnet her|Den er bestemt av staten|Den har norsk navn # Den norske varianten har for eksempel agurk og mais fra boks. I Mexico ser taco ofte annerledes ut. # # r:taco
4 # Bestefar sier: «Vi spiste sunnere før.» Hva er et balansert svar? # Noe var bra, men det var mye salt og lite grønt om vinteren # Ja, alt var bedre|Nei, alt var farlig|Det vet ingen noe om # Folk spiste mye korn, potet og fisk, men lite friske grønnsaker. De arbeidet også tungt.
5 # Et firma selger «ekte bestemorlefse» laget på fabrikk. Hvordan kan du drøfte ordet **ekte**? # Undersøke hva det er ment å bety # Fastslå at det er løgn|Fastslå at det er bevist|La være, for ord er ikke viktige # Oppskriften kan være gammel selv om maskinen er ny. Reklame bruker gjerne ord som gir gode minner. # # r:lefse
5 # Mange unge har aldri smakt lutefisk. Er det et problem? Hvilket utsagn viser **begge** sider? # «Kunnskapen kan gå tapt, men vaner må få endre seg» # «Alle må spise det»|«Gammel mat er bare tull»|«Det er ulovlig å slutte» # Dette har ikke ett fasitsvar. God drøfting viser at du ser flere verdier. # # r:lutefisk
5 # Fiskegrateng, makaroni og melk ble vanlig på 1900-tallet. Hvilken faktor var viktig? # Billig hermetikk, tørrvarer og meierier # Vikingenes reiser|Flere stabbur|Mindre fisk i havet # Når industrien lager nye varer, følger rettene etter.
5 # Et UNESCO-merke kan gis til mattradisjoner. Hva er poenget? # Å ta vare på levende kunnskap # Å forby nye varianter|Å gjøre maten dyrere|Å kåre verdens beste mat # Det er kunnskapen og fellesskapet rundt maten som vernes, ikke en bestemt tallerken.`,
  rask: `Tørket uten salt? # tørrfisk # klippfisk|rakfisk|sild
Saltet og tørket? # klippfisk # tørrfisk|lutefisk|lefse
Norges nasjonalrett? # fårikål # lapskaus|ribbe|taco
Pinnekjøtt er av? # lam # svin|storfe|kylling
Ribbe er av? # svin # lam|rein|torsk
Lefse stekes på? # takke # rist|grill|wok
Poteten kom fra? # Sør-Amerika # Asia|Afrika|Australia
Maten ble lagret i? # stabburet # låven|naustet|smia
Fisk tørkes på? # hjell # takke|krok|rist
Rakfisk kommer fra? # innlandet # havet|byen|øyene
Rømmegrøt var? # festmat # hverdag|nistemat|snacks`
});
}
