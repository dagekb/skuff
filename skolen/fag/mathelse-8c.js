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
// lett: 1 = delene er så lette å kjenne igjen at vi aldri spør etter navnet, bare etter hva de er eller gjør
// hvor: "Trykk på ruta der maten smaker mest **#**." = egen setning når «Hvor er …?» ikke passer til navnene
// uten: { trakt: "rest" } = resten teller ikke som en egen del når trakten skal trykkes på (den ligger oppå). ei: { trakt: "rest" } = de to er aldri gale svar for hverandre (merkene kan forveksles)
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 && !B.lett ? 3 : 0, "navn"], [B.lett ? 0 : n < 5 ? 3 : 1, "spor"], [n > 1 && !B.lett && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [n > 1 || B.lett ? 3 : 0, "ledd"], [n > 2 || B.lett ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: B.hvor ? B.hvor.replace("#", d.navn) : `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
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
  const V = F.MATTALL.vann, k = r.av(["storfe", "kylling", "korn", "frukt"]), g = r.hel(2, 10) * 50; return { type: "sim", sp: `Hvor mye **${{ storfe: "storfekjøtt", kylling: "kylling", korn: "korn og brød", frukt: "frukt" }[k]}** har et vannavtrykk på omtrent **${tall(Math.round(V[k] * g / 10000) * 10)} liter**? Still inn mengden.`, sim: "vannavtrykk", vis: ["g"], start: { vare: k, g: g < 300 ? 500 : 100 }, maal: { liter: [Math.round(V[k] * (g - 20) / 1000), Math.round(V[k] * (g + 20) / 1000)] }, riktige: { g }, losning: `**${g} gram**. Tallet er et snitt for verden, og det meste er regn som faller på åker og beite. I Norge er vann sjelden knapt, men mange andre steder er det det.`, hint: "Flytt mengden og følg med på antall liter." };
};
// Les av tegningen med tallene for frakt og for svinn: { grad, spørsmål, delen, hvorfor }
const lesAv = (bilde, blant, l) => { const L = R(l).map(([n, sp, svar, los]) => ({ n: +n, sp, svar, los })); return (r, n) => { const x = r.av(L.filter(y => y.n <= n && y.n >= n - 2)); return { type: "trykk", sp: x.sp, bilde, svar: x.svar, blant, losning: [{ t: x.los, f: F.bilde(bilde, { lys: [x.svar] }) }], hint: "Les av tallene på tegningen, og sammenlign." }; }; };
const lesFrakt = lesAv("mattransport", ["fly", "bil", "tog", "baat"], `1 # Trykk på fraktmåten som gir **minst** utslipp per tonn og kilometer. # baat # **Skipet** gir 10 gram. Ett skip tar tusenvis av tonn på en gang.
1 # Trykk på fraktmåten som gir **fire ganger** så mye utslipp som toget. # bil # Toget gir 50 gram. 4 · 50 = 200 gram, og det er **lastebilen**.
2 # Trykk på fraktmåten som gir **fem ganger** så mye utslipp som skipet. # tog # 5 · 10 = 50 gram. Det er **toget**.
2 # Trykk på fraktmåten som gir **fem til seks ganger** så mye utslipp som lastebilen. # fly # 1130 : 200 = 5,65. Det er **flyet**.
3 # Trykk på fraktmåten som gir **5 prosent** av utslippet til lastebilen. # baat # 5 % av 200 er 10 gram. Det er **skipet**.
3 # Et tonn mat fraktes 100 km og gir 5 kg klimagass. Trykk på fraktmåten. # tog # 5 kg er 5000 gram. 5000 : 100 = 50 gram per kilometer. Det er **toget**.
4 # To tonn mat fraktes 500 km og gir 200 kg klimagass. Trykk på fraktmåten. # bil # 200 000 g : 500 km = 400 g per kilometer for to tonn, altså 200 g per tonn. Det er **lastebilen**.
4 # Ti tonn bananer fraktes 9000 km og gir 900 kg klimagass. Trykk på fraktmåten. # baat # 900 000 g : 9000 km = 100 g per kilometer for ti tonn, altså 10 g per tonn. Det er **skipet**.
5 # Et halvt tonn bær fraktes 4000 km og gir 2260 kg klimagass. Trykk på fraktmåten. # fly # 2 260 000 g : 4000 km = 565 g per kilometer for et halvt tonn, altså 1130 g per tonn. Det er **flyet**.
5 # Du bytter fra lastebil og sparer **tre firedeler** av utslippet. Trykk på det du byttet til. # tog # En firedel er igjen: 200 : 4 = 50 gram. Det er **toget**.`);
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
  V: { Q: 3.2, S: 1.4 }, X: [[1.8, 1, 5, co2Q], [1.1, 4, 5, bytteQ], [.8, 2, 5, fraktQ], [.8, 2, 5, klimaSim], [.7, 1, 5, lesFrakt]],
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
2 # kokeplata som står på for lenge` }, { n: [3, 5], sp: "Taler argumentet for å ha **mange** beitedyr i Norge, eller for å ha **færre**?", k: ["For mange", "For færre"], hint: "Du trenger ikke være enig. Hvem ville brukt argumentet?", t: `0 # Gras kan ikke spises av mennesker.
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
4 # Hvordan blir gras til klimagass? # kua spiser gras|mikrober i magen bryter det ned|det dannes metan|kua raper|metan varmer atmosfæren # Metan varmer mye mer enn CO₂, men blir borte fra lufta etter rundt tolv år.
5 # Kantinen vil kutte utslipp. Hva er en lur framgangsmåte? # finn rettene som selges mest|regn ut avtrykket for hver|bytt ut noe av råvaren med størst avtrykk|la elevene smake|sammenlign salg og utslipp etterpå # Et tiltak virker bare hvis folk liker maten.`,
  Y: `1 # Storfekjøtt har [høyere|lavere] klimaavtrykk enn linser. Det skyldes blant annet [metan|salt] fra kyrne.
2 # For de fleste matvarer er transporten en [liten|stor] del av avtrykket. Unntaket er mat som kommer med [fly|skip].
3 # Metan kommer fra [drøvtyggere|høner], og [lystgass|oksygen] kommer fra gjødsel.
4 # Når mat kastes, er utslippet [allerede skjedd|gjort om]. Derfor hjelper det å kaste [mindre|sortert].
5 # Blir drivhuset varmet med fornybar energi, kan en norsk tomat om vinteren ha [lavere|høyere] avtrykk enn en importert. Blir det varmet med [gass|vannkraft], kan det være omvendt.`,
  P: `1 # Poteter har lavt klimaavtrykk # Alle grønnsaker har høyere avtrykk enn kjøtt
1 # Å kaste mindre mat er bra for klimaet # Mat som kastes, gir ingen utslipp fordi den er naturlig
2 # Hva du spiser, betyr ofte mer enn hvor langt det har reist # Kortreist mat har alltid lavest avtrykk
2 # Kylling har lavere avtrykk enn storfekjøtt # Alt kjøtt har like stort avtrykk
3 # Ost har høyere avtrykk enn kylling per kilo # Ost har lavt avtrykk fordi ingen dyr blir slaktet
3 # Tallene for klimaavtrykk er anslag # Klimaavtrykket til en vare er målt helt nøyaktig
4 # Beitedyr kan gjøre gras om til mat # Beitedyr har ingen utslipp, for de spiser bare gras
4 # Lite av maten vår kommer med fly # Det meste av importert mat kommer med fly
5 # To undersøkelser kan gi ulike tall uten at noen har jukset # Når to undersøkelser gir ulike tall, er den ene løgn`,
  Q: `1 # Hva betyr **klimaavtrykk**? # Hvor mye klimagass en vare har ført til # Hvor langt en vare har reist til butikken|Hvor mye vann som er brukt på en vare|Hvor mye plast det er rundt en vare # Alt teller: dyrking, fôr, maskiner, lager, transport og avfall.
1 # Hvilken burger har vanligvis lavest klimaavtrykk? # Bønneburger # Storfeburger|Lammeburger|Osteburger av storfe # Belgvekster gir omtrent 2 kg klimagass per kilo, storfe omtrent 24. # # r:burger
1 # Hvilket dyr er en drøvtygger? # Sau # Gris|Høne|Laks # Kyr, sauer, geiter og reinsdyr tygger drøv og slipper ut metan. # # m:lammekjott
1 # Hvilket tiltak hjelper klimaet **og** lommeboka? # Å spise opp restene # Å kaste mat som er kjøpt på tilbud|Å kjøre to ganger til butikken|Å ha ovnen på hele dagen # Maten er allerede laget og betalt.
2 # Hvorfor har storfekjøtt høyere avtrykk enn kylling? # Kyr lager metan og trenger mer fôr # Kyr må fraktes lenger enn kylling|Storfekjøtt må lagres kaldere|Kylling får aldri importert fôr # Kyr vokser også saktere, så de spiser i lengre tid før slakt. # # m:biff+m:kyllingfilet
2 # Hvilken klimagass kommer fra magen til kyr og sauer? # Metan # Oksygen|Helium|Nitrogen # Mikrober i vomma lager metan når de bryter ned gras. # # s:kubeite
2 # Mange bananer kommer fra Mellom- og Sør-Amerika. Hvorfor er avtrykket likevel lavt? # De fraktes med skip # De vokser på båten|De veier ingenting|De flys om natten # Ett skip tar enorme mengder, så det blir lite utslipp per kilo. # # m:banan
2 # Hva er **bærekraftig** matproduksjon? # Den dekker behovene nå uten å ødelegge for dem som kommer etter # Den gir så mye mat som mulig hvert år, uansett hva det koster naturen|Den skjer bare i det landet der maten blir spist|Den bruker ingen maskiner og ikke noe strøm på veien til butikken # Begrepet handler om natur, mennesker og økonomi på en gang.
3 # Ferske bringebær i januar kan ha høyt avtrykk. Hvorfor? # De kan være fløyet hit # Røde bær gir mer gass|Bær har mye metan|De er tyngre enn sommerens # Frosne bær eller norske bær i sesong er ofte et lettere valg. # # m:bringebaer
3 # Hvorfor er rismarker en kilde til metan? # Mikrober uten oksygen lager gassen i den våte jorda # Risplantene slipper ut metan når de blomstrer|Bøndene brenner halmen, og da dannes det metan|Traktorene på rismarkene går på metan # Når jorda står under vann, er det lite oksygen der. # # s:risterrasse
3 # Hvorfor er ikke **per kilo** alltid den beste måten å sammenligne på? # Matvarer gir ulik næring, og vi spiser ulike mengder # Klimagass kan ikke måles i kilo, bare i liter|Tallene blir alltid høyere når vi regner per kilo|Alle matvarer har likt avtrykk når de er kokt # Noen regner derfor per 100 gram protein eller per porsjon.
3 # En familie bytter kjøttdeigen i tacoen med bønner én gang i uka. Hvorfor kan det bety mye? # Det gjentas mange ganger i året # Bønner fjerner klimagass fra lufta|Taco har alltid størst avtrykk|Kjøttdeig er ulovlig # 52 små bytter blir mye til sammen. # # r:taco
4 # Hvorfor kan en importert tomat om vinteren ha **lavere** avtrykk enn en fra et drivhus varmet med gass? # Oppvarmingen kan gi mer utslipp enn frakten # Lastebiler gir ikke utslipp om vinteren|Tomater fra drivhus tar opp mer metan|Importerte tomater er lettere å dyrke i kulde # Med fornybar energi i drivhuset kan det bli omvendt. # # m:tomat
4 # Lam har høyt avtrykk per kilo, men beiter i fjellet. Hva er riktig å si? # Begge deler er sant og må veies mot hverandre # Beitet gjør at utslippet ikke skal regnes med|Utslippet gjør at beite ikke har noen nytte|Tallet må være feil når dyra går ute # Utslippet er reelt, og det er også nytten av beitet. Hva som teller mest, er et verdispørsmål. # # m:lammekjott
4 # Hva er et godt argument **mot** å se bare på klima når man velger mat? # Næring, pris, dyrevelferd og kultur betyr også noe # Klimaet påvirkes ikke av hva vanlige folk spiser|Alle matvarer har omtrent det samme avtrykket|Tallene er anslag, så vi kan se bort fra dem # Et godt valg tar hensyn til flere ting på en gang.
4 # Soya til dyrefôr er omdiskutert. Hvorfor? # Dyrking kan føre til at skog hogges # Soya har for lite protein til dyr|Soya slipper ut metan når den lagres|Soya kan bare dyrkes i drivhus # De som lager fôr til norsk laks, kjøper soya som er sertifisert som avskogingsfri. Mange mener likevel at vi bør bruke mer norsk fôr.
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
const reddQ = (r, n) => { const x = r.av(REDD); return { type: "valg", sp: `Du har **${x.v}**. Hva er en god måte å bruke det på?`, fig: figur(x.b), svar: stor1(x.s), feil: x.f.map(stor1), losning: `**${stor1(x.s)}.** ${/kokt|kylling/.test(x.v) ? "Rester som er kjølt raskt, holder seg i 2–4 dager i kjøleskapet. Varm dem til de er rykende varme." : "Se, lukt og smak først. Er det mugg eller vond lukt, skal det kastes."}`, hint: "Hvilken rett trenger akkurat den smaken og konsistensen?" }; };
const lesSvinn = lesAv("matsvinn", ["gaard", "industri", "butikk", "hjemme"], `1 # Trykk på leddet der det kastes **mest** mat. # hjemme # **Hjemme** kastes 35 kg per person i året. Mye av det er rester, brød, frukt og grønt.
1 # Trykk på leddet der det kastes **mer enn fire ganger** så mye som i butikken. # hjemme # Butikken kaster 8 kg per person. 4 · 8 = 32 kg, og bare **hjemme** kastes det mer enn det.
2 # Trykk på leddet der det kastes **3 kg mer** enn på gården. # industri # Gården kaster 10 kg. 10 + 3 = 13 kg, og det er **industrien**.
2 # Trykk på leddet der det kastes **2 kg mindre** enn på gården. # butikk # 10 − 2 = 8 kg. Det er **butikken**.
3 # Trykk på leddet som står for **litt over en tredel** av det hjemmene kaster. # industri # 35 : 3 er omtrent 12 kg. **Industrien** kaster 13 kg.
3 # Varer går ut på dato før noen kjøper dem. Trykk på leddet der dette skjer. # butikk # I **butikken**. Lavere pris på varer med kort dato hjelper.
4 # Et ledd halverer svinnet sitt, og kaster da 17,5 kg per person. Trykk på leddet. # hjemme # 2 · 17,5 = 35 kg. Det er **hjemme**.
4 # Gulrøtter blir liggende igjen på jordet fordi de er skjeve. Trykk på leddet der dette skjer. # gaard # På **gården**. Noen steder kan slike grønnsaker selges billigere eller bli til suppe.
5 # Et ledd kutter svinnet med 25 prosent, og kaster da 9 kg per person. Trykk på leddet. # industri # 75 % er 9 kg. 9 : 0,75 = 12 kg. Det er **industrien**.
5 # Et ledd kutter svinnet med en firedel, og kaster da 6 kg per person. Trykk på leddet. # gaard # Tre firedeler er 6 kg, så en firedel er 2 kg, og alt er 8 kg. Det er **gården**.`);
lag({
  id: "mh8-svinn", kap: "Klima og svinn", navn: "Matsvinn: tall og tiltak", ikon: "🗑️", om: "Hvor mye spiselig mat som kastes, hvorfor, og hva som virker.",
  forklar: () => [
    { t: "Tenk deg at du kjøper fire poser mat og setter igjen en av dem på parkeringsplassen. Høres det rart ut? I verden går en stor del av maten tapt på veien fra jord til munn.\n\n**Matsvinn** er mat som kunne vært spist, men som blir kastet. Bananskall og kaffegrut er *matavfall*, men ikke matsvinn.", f: rad([[F.mat("loff"), "svinn hvis det kastes"], [F.mat("te"), "teblader: avfall"]], 140) },
    { t: "I Norge ble det kastet omtrent **73 kilo** spiselig mat per innbygger i 2024. Tegningen viser de fire største leddene. Trykk på dem. Hvor er haugen størst?", f: F.bilde("matsvinn", { utforsk: true }) },
    { t: "Hvorfor er svinn et problem? Alt som ble brukt på å lage maten, er brukt til ingen nytte: jord, vann, arbeid og energi. Svinn står for **8–10 prosent** av verdens klimagassutslipp (FN, 2024).\n\nDet går riktig vei: Fra 2015 til 2024 gikk svinnet i Norge ned 24 prosent. Målet er å halvere det innen 2030.", f: F.soyler([["Mål 2030", 50], ["Nådd i 2024", 24]], { over: true }) },
    { t: "Det meste som kastes hjemme, er rester av måltider, frukt og grønt, og brød. Grunnene er ofte små: Vi lager litt for mye, glemmer noe bakerst i kjøleskapet, eller kaster på dato uten å smake.\n\nIngen gjør dette med vilje. Derfor er det systemet, ikke skammen, som hjelper." },
    { t: "**Fire grep som virker:**\n\n1. **Planlegg:** Se i kjøleskapet før du handler.\n2. **Mål:** Regn ut hvor mye pasta, ris og potet dere trenger.\n3. **Først inn, først ut:** Sett det som må brukes, lengst fram.\n4. **Frys:** Brød i skiver, rester i små bokser med dato.", f: F.bilde("frysing", { navn: true }) },
    { t: "«Best før» er ikke «dårlig etter». Se, lukt og smak. Men «siste forbruksdag» skal du holde deg til, og ris og pasta som har stått lenge i romtemperatur, skal kastes. **Trygghet går foran svinn.**\n\nKjøl rester raskt, og bruk dem innen 2–4 dager." },
    { t: "Rester er halvferdig mat. Trykk på dem og se hva de kan bli.", f: F.bilde("rester", { utforsk: true }) },
    { t: "En restemiddag trenger en base, noe grønt, noe med protein og en god smak. Oppskriften er bare et eksempel.", f: F.oppskrift({ tittel: "Pytt i panne med det du har", porsjoner: 4, tid: "25 min", bilde: F.rett("omelett"), ting: [[800, "g", "kokte poteter"], [1, "", "løk"], [300, "g", "grønnsaker, kokte eller rå"], [200, "g", "rester av kjøtt, eller bønner"], [2, "ss", "rapsolje"], [4, "", "egg"], [0.5, "ts", "salt"], ["", "", "pepper og urter"]], utstyr: ["stor stekepanne", "liten stekepanne til egg"], steg: ["Skjær alt i terninger på omtrent 1 cm. Like store biter blir like varme.", "Stek potetene i halvparten av oljen på ganske sterk varme i 8 minutter. La dem ligge i ro, så blir de sprø.", "Ha i løk og rå grønnsaker, og stek i 5 minutter til.", "Ha i kokte rester, og varm til alt er rykende varmt.", "Stek eggene i resten av oljen, og legg dem på toppen. Smak til."], tips: "Er noen allergiske mot egg, bruker du flere bønner. Syltet rødbete eller agurk ved siden av gir syre." }) },
    { t: "**Gjør dette på kjøkkenet:** Lag en «spis meg først»-boks i kjøleskapet, og legg i det som må brukes. Prøv i to uker. Hva havnet der oftest, og hva kunne dere kjøpt mindre av?" }
  ],
  V: { Q: 3.2, S: 1.4 }, X: [[2, 2, 5, vektQ], [1, 1, 4, mengdeQ], [1, 1, 4, reddQ], [.7, 1, 5, lesSvinn]],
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
1 # gi usolgte varer fra hyllene til en matsentral # Matsentraler gir mat videre til dem som trenger den.
1 # sette skjeve grønnsaker fram i hylla
2 # lage juice av epler som er for små
2 # bruke mer av dyret
2 # skrive «ofte god etter» på melka` }, { n: [3, 5], sp: "Reduserer tiltaket svinnet, eller flytter det bare problemet?", k: ["Mindre svinn", "Ikke mindre svinn"], hint: "Blir maten spist, eller havner den i en dunk likevel?", t: `0 # lage riktig mengde
0 # spise rester til lunsj
0 # fryse overskudd med dato på
0 # kjøpe to løse gulrøtter i stedet for en stor pose
0 # gi bort mat du ikke rekker å spise
1 # kaste maten i riktig dunk # Kildesortering gir biogass, og det er bra. Men maten er fortsatt kastet.
1 # kjøpe tre for to uten plan
1 # sette restene bakerst og glemme dem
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
2 # Sett leddene fra minst til mest svinn i Norge per innbygger. # butikk|gård|industri|hjemme # Omtrent 8, 10, 13 og 35 kg i 2024.
3 # Hva er best å gjøre med overskuddsmat? Sett fra best til dårligst. # la mennesker spise den|bruke den til dyrefôr|lage biogass av den|brenne den med restavfallet # Jo høyere opp, desto mer av verdien blir tatt vare på.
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
2 # Etter «best før» kan maten fortsatt være fin # «Best før» betyr farlig dagen etter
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
2 # Hva er en **matsentral**? # Et sted som deler ut overskuddsmat # Et lager for varer butikken skal selge|Et kjøkken som lager mat til skoler|Et anlegg som gjør matavfall til biogass # Butikker og produsenter gir mat som er fin, men som ikke blir solgt.
2 # Hvorfor er det lurt å skrive **dato** på rester du fryser? # Så det eldste blir brukt først # Så maten fryser raskere igjennom|Så du vet når bakteriene er døde|Så maten kan tines uten å bli våt # Skriv også hva det er. Frosne gryteretter ligner på hverandre. # # b:frysing
3 # Hvorfor er svinn hjemme «dyrere» for klimaet enn svinn på gården? # Maten er da også fraktet, bearbeidet og kjølt # Maten hjemme er tyngre enn maten på gården|Gården har ingen utslipp når den lager mat|Matavfall hjemmefra kan ikke bli til biogass # Jo lenger ut i kjeden, desto mer energi er lagt ned i maten.
3 # Butikken selger «store poser til lavere kilopris». Når gir det **mer** svinn? # Når du ikke får brukt opp innholdet # Når varen er norsk og i sesong|Når du deler posen med naboen|Når du fryser ned halvparten # Billig per kilo er ikke billig hvis halvparten kastes.
3 # Hva er forskjellen på å **sortere** og å **redusere**? # Sortering behandler avfallet, reduksjon hindrer det # Sortering er for plast, reduksjon er bare for matrester|Reduksjon gjøres av kommunen, sortering gjøres hjemme|Det er to ord for det samme, å kaste i riktig dunk # Begge er nyttige, men det beste er at maten blir spist.
3 # Kantinen setter fram mindre tallerkener, og folk kan forsyne seg flere ganger. Hvorfor virker det? # Folk tar passe mye og henter mer ved behov # Maten holder seg varmere, så den smaker bedre|Folk blir mette av å gå fram og tilbake|Små tallerkener gjør at maten holder seg lenger # Tiltaket gir mindre igjen på tallerkenene uten at noen må gå sultne.
4 # Klasse A kastet 2 kg med 20 elever. Klasse B kastet 2,4 kg med 30 elever. Hvem kastet minst **per elev**? # Klasse B # Klasse A|Like mye|Det kan ikke regnes ut # A: 2000 : 20 = 100 g. B: 2400 : 30 = 80 g.
4 # Matsvinnloven fra 2025 retter seg mot bedrifter. Hvilken plikt passer inn der? # Å tilby mat som er fin, til andre før den kastes # Å selge mat etter siste forbruksdag til halv pris|Å kontrollere hvor mye kundene kaster hjemme|Å slutte å selge varer som har kort holdbarhet # Loven ble vedtatt i 2025. Den gjelder ikke det folk gjør hjemme.
4 # Hvorfor blir det svinn av grønnsaker som er skjeve eller små? # Kjøpere vil ofte ha lik form og størrelse # Skjeve grønnsaker har mindre vitaminer|Skjeve grønnsaker holder seg ikke kalde|Det er forbudt å selge dem i Norge # Noen steder selges de nå billigere, eller de blir til suppe og juice. # # m:gulrot
4 # Hvilken undersøkelse gir best svar på hvor mye mat elevene kaster? # Å veie maten hver dag i to uker # Å spørre elevene hva de tror de kaster|Å se i dunken én dag etter lunsj|Å telle hvor mange som spiser lunsj # Folk husker dårlig og svarer gjerne litt pent. Vekta lyver ikke. # # k:kjokkenvekt
5 # Etter tiltaket gikk svinnet fra 60 til 45 g per elev. Samme uke var det pizza hver dag. Hva bør dere tenke? # Menyen kan også ha påvirket resultatet # Tiltaket har virket, for tallet gikk ned|Tiltaket har ikke virket, for det var pizza|Målingen er feil, for den er i gram # Endre én ting om gangen, eller mål over lengre tid med vanlig meny.
5 # Noen mener butikkene må slutte med «ta 3, betal for 2». Hva er et godt **motargument**? # Familier med dårlig råd kan spare penger # Butikkene kaster mindre når de selger mindre|Folk kjøper aldri mer enn de trenger|Mat på tilbud holder seg lenger # Et kompromiss er å gi rabatt på én vare. Da slipper folk å kjøpe mer enn de trenger.
5 # Risen har stått i romtemperatur siden i går. Søsteren din vil ikke ha svinn. Hva er riktig? # Kaste den, for den kan ha giftstoffer # Koke den på nytt, så blir den trygg igjen~Giften fra Bacillus cereus tåler koking.|Lukte på den, og spise den hvis den er fin~Giften verken lukter eller smaker.|Sette den kaldt nå og spise den i morgen # Neste gang: Kjøl risen raskt, så blir det både trygt og uten svinn. # # m:ris
5 # Hvilket tiltak endrer mest for en hel skole over tid? # En fast rutine for å måle og justere mengden # En plakat om matsvinn ved utgangen av kantinen|En konkurranse mellom klassene én dag i året|Et foredrag for alle elevene i september # Rutiner fortsetter å virke når nyhetens interesse er borte.`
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
// Mat der forklaringen på den andre også ville passet, så den ikke kan stå som galt svar
const LIKT = { tørrfisk: ["klippfisk", "flatbrød", "fenalår"], klippfisk: ["tørrfisk"], flatbrød: ["tørrfisk"], fenalår: ["tørrfisk"], røkelaks: ["tørrfisk"], surmelk: ["rakfisk"] };
const konsQ = (r, n) => { const x = r.av(KONS), l = [x, ...r.bland(KONS.filter(y => y !== x && !(LIKT[x.v] || []).includes(y.v)))], g = [...new Set(l.map(y => y.m))].filter(m => m !== x.m).slice(0, 3); return n < 4 ? { type: "valg", sp: `Hvordan får **${x.v}** lang holdbarhet?`, svar: stor1(x.m), feil: g.map(stor1), losning: `**${stor1(x.v)}:** ${x.m}. ${x.h}`, hint: "Hva er gjort med maten: Er den tørr, salt, sur, søt eller røykt?" } : { type: "valg", sp: `Hvorfor holder **${x.v}** seg så lenge?`, svar: x.h.split(". ")[0].replace(/\.$/, "") + ".", feil: r.trekk([...new Set(l.slice(1).filter(y => y.m !== x.m).map(y => y.h.split(". ")[0].replace(/\.$/, "") + "."))], 3), losning: `Metoden er ${x.m}. ${x.h}`, hint: "Bakterier trenger vann, varme og passe surhet. Hva mangler her?" }; };
const HIST = [["poteter blir vanlige i Norge", 1800], ["skolene i Oslo gir varm mat", 1885], ["Oslofrokosten", 1932], ["frossenpizza i butikkene", 1980], ["taco på fredag er blitt en vane", 2010]];
const tidQ = (r, n) => { const l = r.trekk(HIST, n < 4 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge, eldst først.", svar: l.map(x => x[0]), losning: "Poteten slo gjennom fra slutten av 1700-tallet. Varm skolemat kom i Oslo i 1880-årene, Oslofrokosten i 1930-årene, frossenpizzaen i 1980, og fredagstacoen ble en vane fra 1990-årene og utover.", hint: "Hva krever fryser? Hva kom før det fantes strøm på kjøkkenet?" }; };
lag({
  id: "mh8-norsk", kap: "Mat og kultur", navn: "Norsk mat: tradisjon og endring", ikon: "🏔️", om: "Hvorfor maten ble slik den ble, og hvordan den fortsatt forandrer seg.",
  forklar: () => [
    { t: "Hva er mest norsk: fårikål, grovt brød med brunost, eller taco på fredag? Alle tre er på sitt vis norske, men de kom til på svært ulik tid.\n\nMat er aldri helt ferdig. For å forstå hvorfor vi spiser som vi gjør, begynner vi med et problem: **vinteren**.", f: rad([[F.rett("farikal"), "fårikål"], [F.rett("brodskiver"), "brødmat"], [F.rett("taco"), "taco"]], 105) },
    { t: "I mange hundre år vokste nesten all maten på noen korte sommermåneder. Det folk høstet, slaktet og fisket, måtte vare til neste sommer. Uten kjøleskap var svaret å **konservere**: ta bort vannet, eller gjøre maten så salt eller sur at bakteriene ikke trives. Trykk på metodene.", f: F.bilde("konservering", { utforsk: true }) },
    { t: "Derfor er så mye norsk tradisjonsmat tørket, saltet, røykt eller syrnet. **Stabburet** var kjøleskap, fryser og bank på en gang. Legg merke til den løse trappa og stolpene: De skulle holde mus og fukt ute.", f: F.bilde("stabbur", { utforsk: true }) },
    { t: "**Naturen** bestemte hva folk spiste hvor. Langs kysten var det fisk og sild. På Vestlandet gikk sauene ute, og jula fikk *pinnekjøtt*. I kornbygdene på Østlandet hadde folk griser, og der ble *ribbe* vanlig.\n\n**Tørrfisk** fra nord ble tørket av kald vind og solgt til Europa alt i vikingtida. Den er fortsatt en stor eksportvare.", f: F.bilde("torkfisk", { utforsk: true }) },
    { t: "«Ekte norsk» mat er ofte kommet utenfra. **Poteten** er fra Sør-Amerika og kom til Norge på 1700-tallet. **Kaffe** er fra Afrika. **Kanel** i bollene er fra Asia. Det som er nytt for én generasjon, er tradisjon for den neste.", f: F.tidslinje([[1900, "Gjærbrød blir vanlig"], [1980, "Frossen pizza"]], { perioder: [[1750, 1810, "Poteten blir vanlig"], [1930, 1940, "Oslofrokosten"]] }) },
    { t: "Hva endrer matvanene? **Teknologi** (komfyr, fryser), **råd og lover**, **penger**, **handel** og **mennesker som flytter**. Folk som har kommet til Norge, har tatt med seg retter som nå er hverdagsmat for mange. Nordmenn som reiste ut, tok lefsa med til Amerika." },
    { t: "Norge har hatt flere matkulturer hele tida. Samisk, kvensk, skogfinsk og romani/taternes matkultur er alle en del av landets historie. *Kaffeost* brukes både i samisk og kvensk tradisjon, og *motti* er en skogfinsk rett av havremel. Neste ferdighet handler om samisk mat." },
    { t: "Fårikål ble kåret til nasjonalrett i 1972 og på nytt i 2014. Den viser hvordan enkle råvarer og lang tid kan gi mye smak.", f: F.oppskrift({ tittel: "Fårikål", porsjoner: 4, tid: "2 t 45 min", bilde: F.rett("farikal"), ting: [[1.5, "kg", "lammekjøtt med bein (fårikålkjøtt)"], [1.5, "kg", "hodekål"], [4, "ts", "hel svart pepper"], [2, "ts", "salt"], [3, "dl", "vann"], [1, "kg", "poteter"]], utstyr: ["stor gryte med lokk", "kokkekniv"], steg: ["Del kålen i båter. La stilken sitte i, så holder båtene sammen.", "Legg kjøtt og kål lagvis i gryta, med det feteste kjøttet nederst. Dryss salt og pepper mellom lagene.", "Hell på vannet, kok opp, og legg på lokk.", "La det småkoke i 2–2,5 timer. Retten er ferdig når kjøttet løsner fra beinet.", "Kok potetene de siste 25 minuttene.", "Server rykende varmt på varme tallerkener."], tips: "Hvorfor så lenge? Seigt kjøtt har bindevev som må bli til gelatin. Uten kjøtt: Bruk kål, rotgrønnsaker og hvite bønner, og kok i 40 minutter." }) },
    { t: "**Gjør dette i praksis:** Spør en voksen over 60 år hva som var hverdagsmat da de var 13. Hva spiser du som de aldri hadde smakt, og omvendt? Finn én grunn til hver forskjell." }
  ],
  V: { Q: 3.2, I: 1.4, S: 1.4 }, X: [[1.7, 1, 5, rettQ], [1.4, 2, 5, konsQ], [.4, 3, 5, tidQ]],
  I: [{ b: "stabbur", lett: 1, n: [1, 4], d: `1 # stolper # stolpene # De løfter huset opp fra bakken, så mus og fukt holdes ute.
2 # trapp # den løse trappa # Åpningen mellom trappa og døra gjorde det vanskelig for mus å komme inn.
2 # korn # kornbingen # Her lå kornet tørt gjennom vinteren.
2 # speke # spekematen # Saltet kjøtt hang i luft og tørket videre.
1 # flatbrod # flatbrødet # Tørt brød som kunne ligge i månedsvis.` }, { b: "torkfisk", lett: 1, n: [2, 4], d: `2 # hjell # hjellen # Et stativ av stokker som fisken henger på.
2 # fisk # torsken # Den henger to og to, uten salt.
3 # vind # vinden # Den frakter bort fuktigheten.` }, { b: "klippfisk", n: [3, 5], sp: "Hva viser spørsmålstegnet?", d: `3 # flekke # flekkingen # Fisken deles, og ryggbeinet tas ut.
3 # salte # saltingen # Salt trekker vann ut av fisken.
3 # torke # tørkingen # Fisken mister enda mer vann. Før lå den på svaberg i sola.` }],
  S: [{ n: [1, 4], sp: "Fantes råvaren i Norge før år 1500, eller kom den senere?", k: ["Fantes i Norge", "Kom senere"], hint: "Tenk på hva som kom fra Amerika, og hva som krever varme.", t: `0 # bygg
0 # sild
0 # sauekjøtt
0 # blåbær
0 # surmelk
0 # torsk
0 # havre
1 # potet # Poteten kommer fra Sør-Amerika.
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
4 # Hvordan kan en ny rett bli «norsk»? # noen få smaker den på reise eller hos naboer|en butikk begynner å selge ingrediensene|familier lager sin egen variant|den blir en fast vane|barna synes den alltid har vært der # Slik gikk det med tacoen fra 1960-tallet til i dag.`,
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
  Q: `1 # Hvorfor måtte folk konservere mat før? # Den skulle vare gjennom vinteren # Fersk mat var forbudt å selge|Salt mat ble regnet som sunnere|De visste ikke hvordan man kokte # Det vokste bare mat noen få måneder i året. # # b:stabbur
1 # Hvilken rett er Norges nasjonalrett? # Fårikål # Pizza|Lasagne|Sushi # Den ble kåret i 1972 og på nytt i 2014. Fårikålens dag er siste torsdag i september.
1 # Hva er hovedråvarene i **fårikål**? # Lam og kål # Svin og poteter|Torsk og gulrot|Rein og mais # I tillegg kommer hel pepper, salt og vann. # # m:hodekal
1 # Hva er **flatbrød**? # Tynt, tørt brød som holder lenge # Tykt, mykt brød med mye gjær|Tørket fisk som ble brukt som brød|Tynn potetlefse med smør og sukker # Det ble stekt på takke og stablet på stabburet. # # m:flatbrod
2 # Hvorfor passer det å tørke fisk i Lofoten seinvinter og vår? # Kald vind, få fluer og lite frost # Varm sol, vindstille og mange lyse timer|Mye regn, som holder fisken myk|Streng frost, som fryser fisken tørr # For varmt gir råtten fisk, og for kaldt ødelegger den. # # b:torkfisk
2 # Hvorfor er ribbe vanligst på Østlandet og pinnekjøtt på Vestlandet? # Griser trengte korn, sauer klarte seg på beite # Kongen bestemte hva hver landsdel skulle spise|Sauer tålte ikke klimaet på Østlandet|Vestlandet hadde ikke salt til svinekjøttet # Det folk hadde på gården, ble julemat. I dag spises begge deler i hele landet. # # r:ribbe+r:pinnekjott
2 # Hva er **surkål** i en vanlig norsk julemiddag? # Kål kokt med eddik, sukker og karve # Kål som er gjæret i saltlake i seks uker|Kål som er stekt i smør med fløte|Rå kål med sitron, eple og rosiner # I Tyskland og Øst-Europa er surkål derimot gjæret med melkesyrebakterier.
2 # Hva var **Oslofrokosten**? # Gratis mat til skoleelever i 1930-årene # Frokosten på de store hotellene i Oslo|Navnet på matpakka til byens arbeidere|Mat som ble delt ut etter krigen i 1945 # Den hadde grovt brød, melk, ost, frukt eller grønnsaker og tran. Senere gikk byen over til matpakke.
3 # Hvorfor var smør og rømme **festmat**? # Det krevde mye melk og arbeid # Det var importert|Det var farlig til hverdags|Det ble solgt på apotek # Rømmegrøt til bryllup og slått viste at man bød på det beste. # # r:rommegrot
3 # Hva gjorde poteten så viktig rundt år 1800? # Den ga mye mat på lite jord # Den kunne tørkes og selges til Europa|Den trengte verken jord eller stell|Den hadde mer protein enn fisk # Poteter har også vitamin C, og færre fikk skjørbuk. # # m:potet
3 # Matpakka er en norsk vane. Hvilken forklaring stemmer best? # Skolen sluttet med frokost, og brød er lett å ta med # Norsk lov sier at skolene ikke får servere varm mat|Brød er den eneste maten barn kan spise kald # I land som Sverige og Finland får elevene varm skolemat. # # r:matpakke
3 # Hva slags mat er **sodd**? # Klar suppe med kjøtt og boller fra Trøndelag # Tykk grøt av rømme og mel fra Telemark|Saltet og tørket lammekjøtt fra Vestlandet|Tørket torsk i hvit saus fra Lofoten # Sodd er festmat, og mange har den til konfirmasjon og bryllup.
4 # Hvorfor finnes det så mange navn på **raspeballer**? # Retten er laget i mange bygder med egne dialekter # Den har nettopp kommet til Norge fra flere land|Navnet forteller hvilket kjøtt som er brukt i den|Hver familie må etter loven ha sitt eget navn # Komle, klubb, ball, potetball og raspeball er varianter over samme idé. # # r:raspeballer
4 # Hvordan påvirket **fryseren** matvanene? # Folk trengte ikke salte og tørke like mye # Folk begynte å salte mer mat enn før|Folk sluttet å dyrke poteter og kål|Folk spiste bare mat som var i sesong # Spekemat og tørrfisk ble mat vi spiser fordi vi liker det, ikke fordi vi må.
4 # Hva er den beste grunnen til å kalle **taco** en del av norsk matkultur i dag? # Mange familier har den som fast vane # Den ble oppfunnet av en norsk kokk|Staten har bestemt at den er norsk|Alle råvarene i den vokser i Norge # Den norske varianten har for eksempel agurk og mais fra boks. I Mexico ser taco ofte annerledes ut. # # r:taco
4 # Bestefar sier: «Vi spiste sunnere før.» Hva er et balansert svar? # Noe var bra, men det var mye salt og lite grønt om vinteren # Ja, for all mat var fersk og uten salt hele året før i tida|Nei, for det fantes ikke sunn mat før kostrådene kom # Folk spiste mye korn, potet og fisk, men lite friske grønnsaker. De arbeidet også tungt.
5 # Et firma selger «ekte bestemorlefse» laget på fabrikk. Hvordan kan du drøfte ordet **ekte**? # Undersøke hva det er ment å bety # Fastslå at det er løgn|Fastslå at det er bevist|La være, for ord er ikke viktige # Oppskriften kan være gammel selv om maskinen er ny. Reklame bruker gjerne ord som gir gode minner. # # r:lefse
5 # Mange unge har aldri smakt lutefisk. Er det et problem? Hvilket utsagn viser **begge** sider? # «Kunnskapen kan gå tapt, men vaner må få endre seg» # «Alle unge bør lære å like lutefisk»|«Gammel mat hører hjemme på museum»|«Ingen bør bestemme over hva vi spiser» # Dette har ikke ett fasitsvar. God drøfting viser at du ser flere verdier. # # r:lutefisk
5 # Fiskegrateng, makaroni og melk ble vanlig på 1900-tallet. Hvilken faktor var viktig? # Billig hermetikk, tørrvarer og meierier # At flere bygde stabbur på gårdene|At det ble slutt på fisket etter torsk|At folk flyttet fra byen til bygda # Når industrien lager nye varer, følger rettene etter.
5 # Et UNESCO-merke kan gis til mattradisjoner. Hva er poenget? # Å ta vare på levende kunnskap # Å hindre at noen lager nye varianter|Å gjøre maten dyrere for turister|Å kåre den beste maten i verden # Det er kunnskapen og fellesskapet rundt maten som vernes, ikke en bestemt tallerken.`,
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

/* ============================== 16. SAMISK MAT ============================== */
const SAMORD = R(`brød som stekes på stein, panne eller glør # gáhkku # gáhkko # gahkkoe # stekebrød
brød # láibi # lájbbe # laejpie # brød
fisk # guolli # guolle # guelie # fisk`).map(([om, nord, lule, sor, kort]) => ({ om, kort, nord, lule, sor }));
const SPR = { nord: "nordsamisk", lule: "lulesamisk", sor: "sørsamisk" };
const ordtabell = x => { const y = SAMORD.filter(z => z !== x); return F.tabell([["", ...y.map(z => stor1(z.kort))], ...Object.keys(SPR).map(k => [stor1(SPR[k]), ...y.map(z => z[k])])]); };
const samordQ = (r, n) => {
  const x = r.av(SAMORD), sp = r.av(Object.keys(SPR)), alle = `**Nordsamisk** ${x.nord} · **lulesamisk** ${x.lule} · **sørsamisk** ${x.sor}.`;
  if (n < 4 || r.sjanse(.4)) { const y = r.trekk(SAMORD, 3); return r.sjanse(.5) ? { type: "par", sp: `Hva betyr ordene på **${SPR[sp]}**?`, par: y.map(z => [stor1(z[sp]), z.om]), losning: y.map(z => `**${stor1(z[sp])}** betyr ${z.kort}.`).join(" "), hint: "Ordet for det flate brødet ligner i alle de tre språkene." } : { type: "par", sp: `Ordet for **${x.kort}** i tre samiske språk. Hvilket hører til hvor?`, fig: ordtabell(x), par: Object.keys(SPR).map(k => [stor1(SPR[k]), x[k]]), losning: alle, hint: "Se etter mønsteret i tabellen: Hvordan slutter ordene i hvert språk?" }; }
  return { type: "valg", sp: `Du leser ordet **${x[sp]}** på en meny. Hvilket språk er det?`, fig: ordtabell(x), svar: stor1(SPR[sp]), feil: [...Object.keys(SPR).filter(k => k !== sp).map(k => stor1(SPR[k])), "Kvensk"], losning: `${alle} Språkene er i slekt, men så ulike at det ene ikke uten videre forstås av dem som snakker det andre.`, hint: "Sammenlign endelsen med de andre ordene i tabellen." };
};
const ARST = R(`giđđadálvi # vårvinter # februar og mars # Lufta er kald og tørr, så mange henger kjøtt til tørk.
giđđa # vår # april og mai # Reinen er på vei til kalvingslandet.
giđđageassi # vårsommer # juni # Ferske urter og mye fisk.
geassi # sommer # juli # Kalvene merkes, og multene begynner å modnes.
čakčageassi # høstsommer # august # Tid for bær og fiske i innsjøer.
čakča # høst # september og oktober # Tida for bær og slakting av reinsbukker.
čakčadálvi # høstvinter # november og desember # Mye av slaktingen skjer nå, og kulda bevarer kjøttet.
dálvi # vinter # januar # Kokt kjøtt og kraft varmer på kalde dager.`).map(([s, n, m, h], i) => ({ s, n, m, h, i }));
const arstidQ = (r, n) => {
  if (r.sjanse(.5)) { const st = r.hel(0, 7), l = Array.from({ length: n < 4 ? 4 : 5 }, (_, i) => ARST[(st + i) % 8]); return { type: "rekke", sp: `Mange samer deler året i **åtte** årstider. Sett disse i rekkefølge. Start med **${l[0].n}**.`, svar: l.map(x => stor1(x.n)), losning: `Hele året på nordsamisk:\n${ARST.map(x => `**${x.s}** – ${x.n}`).join("\n")}\nNår årstidene begynner, varierer med sted og vær.`, hint: "Navnene er satt sammen av to årstider som ligger inntil hverandre." }; }
  const l = r.trekk(ARST, 4), x = l[0]; return r.sjanse(.5) ? { type: "par", sp: "Årstidene på **nordsamisk**. Hva betyr ordene?", par: l.map(y => [y.s, y.n]), losning: l.map(y => `**${y.s}** er ${y.n}, omtrent ${y.m}.`).join(" ") + " Månedene varierer med sted og vær.", hint: "*Giđđa* er vår, *geassi* er sommer, *čakča* er høst og *dálvi* er vinter." } : { type: "valg", sp: `Hva betyr det nordsamiske ordet **${x.s}**?`, svar: stor1(x.n), feil: l.slice(1).map(y => stor1(y.n)), losning: `**${stor1(x.s)}** er ${x.n}, omtrent ${x.m}. Månedene varierer med sted og vær. ${x.h}`, hint: "*Giđđa* er vår, *geassi* er sommer, *čakča* er høst og *dálvi* er vinter." };
};
const BIDOS = [["reinkjøtt", 500, "g"], ["poteter", 4, ""], ["gulrøtter", 2, ""], ["vann eller kraft", 1, "liter"]];
const bidosQ = (r, n) => {
  if (r.sjanse(.6)) { const p = r.av(n < 4 ? [2, 8, 12] : [6, 10, 14, 26]), [navn, m, e] = r.av(BIDOS), sv = m * p / 4; return { type: "tall", sp: `En oppskrift på bidos til **4** har **${tall(m)}${e ? " " + e : ""} ${navn}**. Hvor ${e ? "mye" : "mange"} trengs til **${p}** personer?`, fig: F.rett("bidos"), svar: sv, enhet: e || "stk", losning: `Til én: ${tall(m)} : 4 = ${tall(m / 4)}. ${tall(m / 4)} · ${p} = **${tall(sv)}${e ? " " + e : ""}**.${Number.isInteger(sv) || e ? "" : " I praksis runder du av til en hel."}`, hint: "Finn mengden til én person først." }; }
  const kg = r.av([2, 4, 5, 8]), p = r.av([50, 60, 70]); return { type: "tall", sp: `Ferskt kjøtt er for det meste vann. Tenk deg at **${kg} kg** reinkjøtt mister **${p} %** av vekta når det tørker. Hvor mange kilo veier det tørre kjøttet?`, fig: F.mat("reinkjott", { b: 110 }), svar: runde(kg * (100 - p) / 100, 2), enhet: "kg", hvis: { [tall(runde(kg * p / 100, 2))]: "Så mye forsvinner. Hvor mye er igjen?" }, losning: `Det er ${100 - p} % igjen. ${tall((100 - p) / 100)} · ${kg} = **${tall(runde(kg * (100 - p) / 100, 2))} kg**. Tørt kjøtt er lett å bære og holder seg lenge. Det var viktig for folk på flytting, og er praktisk på tur i dag.`, hint: "Hvor mange prosent er igjen?" };
};
lag({
  id: "mh8-samisk", kap: "Mat og kultur", navn: "Samisk mat i dag", ikon: "🔥", om: "Råvarer, metoder og ord fra en matkultur med mange varianter.",
  forklar: () => [
    { t: "6. februar er samefolkets dag. Da serverer mange skoler, hjem og kafeer **bidos**, en suppe med reinkjøtt, potet og gulrot. Kanskje har du smakt den.\n\nMen samisk mat er mer enn bidos og mer enn rein. De fleste samer driver ikke med reindrift, og maten er ulik langs kysten, på vidda og lenger sør.", f: F.rett("bidos") },
    { t: "Hva folk lager, henger sammen med hvor de bor.\n\n**Sjøsamer** har levd av fiske og små gårder ved fjordene. I **reindriftsområder** er reinkjøtt viktigst. I **sørsamiske** områder har planter som kvann og syre hatt en stor plass. **Lulesamiske** og **østsamiske** områder har også sine egne tradisjoner.\n\nNaboer har alltid lært av hverandre, så mange retter er felles med norsk, kvensk og finsk mat." },
    { t: "**Hele dyret brukes.** Kjøtt, innmat, blod, margbein og skinn blir til mat, klær og *duodji*, som er nordsamisk for håndverk. Det er respekt for dyret, og det er lite svinn. Trykk og følg reinen fra vidda til bordet.", f: F.bilde("reinvei", { utforsk: true }) },
    { t: "**Tørking og røyking** er viktige metoder. Seint på vinteren er lufta kald og tørr. Da tørker kjøttet før bakteriene får tak. *Suovas* (nordsamisk) er saltet kjøtt som røykes noen timer over åpen ild, og som så skjæres tynt og stekes.", f: F.bilde("samiskmat", { utforsk: true }) },
    { t: "**Gáhkku** (nordsamisk), *gáhkko* (lulesamisk) eller *gahkkoe* (sørsamisk) er et mykt, flatt brød som stekes på en tørr panne, en stein eller ved bålet. Metoden trenger ingen ovn. Slike pannebrød finnes over hele verden, så her kan du sammenligne med chapati og lefse.", f: F.bilde("gahkkusteg", { navn: true }) },
    { t: "Rundt **árran** (nordsamisk), ildstedet, lages maten og fortelles historiene. Å by på kaffe er gjestfrihet. I koppen kan det ligge *gáffevuostá*, kaffeost, eller tynne skiver tørket reinkjøtt.\n\nI dag møter du samisk mat både hjemme, på hytta, på restaurant, i butikken og hos kokker som lager nye retter av kjente råvarer." },
    { t: "Kjøttet i bidos skal trekke lenge på svak varme. Da blir bindevevet til gelatin, og krafta får smak uten buljong. Hver familie har sin måte.", f: F.oppskrift({ tittel: "Bidos", porsjoner: 4, tid: "1 t 45 min", bilde: F.rett("bidos"), ting: [[500, "g", "reinkjøtt til gryte, i terninger"], [1, "l", "vann"], [1, "ts", "salt"], [4, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk"]], utstyr: ["gryte med lokk", "øse", "skreller"], steg: ["Ha kjøttet i kaldt vann med salt. Kok sakte opp, og skum av med øsa.", "Legg på lokk, og la det trekke på svak varme i 1 til 1,5 time, til kjøttet er mørt.", "Skjær løk, potet og gulrot i biter på 2 cm.", "Ha dem i gryta, og la alt småkoke i 20 minutter. Noen av potetene koker litt ut og gjør suppa tykkere.", "Smak til med salt. Server med gáhkku."], tips: "Finner du ikke reinkjøtt, kan du bruke storfekjøtt til gryte (høyrygg). Da er det en gryte etter samme metode, men smaken blir en annen." }) },
    { t: "**Gjør dette på kjøkkenet:** Lag bidos eller gáhkku, og bruk ordene på det samiske språket som hører til der oppskriften kommer fra. Sammenlign med lapskaus eller lefse: Hva er likt i råvarer og metode, og hva er ulikt?" }
  ],
  V: { Q: 3.2, I: 2, S: 1.4 }, X: [[1.1, 2, 5, samordQ], [1, 2, 5, arstidQ], [1.1, 2, 5, bidosQ]],
  I: [{ b: "samiskmat", n: [1, 4], d: `1 # stativ # tørkestativet # Her henger kjøttet i friluft.
1 # lavvo # lávvuen # Et telt der røyken fra ildstedet kan brukes til å røyke kjøtt.
2 # royk # røyken # Den tørker kjøttet, gir smak og hemmer bakterier.
3 # luovvi # luovvi # Nordsamisk ord for et stillas av tre der utstyr og mat kan ligge høyt over bakken.` }, { b: "arran", n: [2, 5], d: `2 # arran # árran # Ildstedet midt i lávvuen eller gammen.
2 # kjele # kjelen # Den henger over ilden.
3 # reahpen # reahpen # Åpningen i toppen der røyken går ut.
4 # boassu # boaššu # Kjøkkenplassen innerst, bak ildstedet, med mat og kokekar.
4 # loaidu # loaidu # Plassen på siden av ildstedet der folk sitter og sover.` }, { b: "njalla", lett: 1, n: [2, 4], d: `2 # bu # den lafta bua # Her lå maten tørt og kjølig.
2 # stamme # trestammen # Den ene stolpen gjorde det vanskelig for dyr å klatre opp.
3 # stige # stigen # Den ble tatt bort når ingen skulle opp.` }],
  S: [{ n: [1, 4], sp: "Hører maten eller ordet særlig til **kyst og fjord** eller til **reindrift**?", k: ["Sjøsamisk: kyst og fjord", "Reindrift"], hint: "Hva er råvaren?", t: `0 # rognbollesuppe # Rognbollesuppe er mye brukt i sjøsamiske områder i Nord-Troms.
0 # fersk torsk med lever
0 # tørket sei
0 # garnfiske i fjorden
1 # suovas # *Suovas* er saltet og røykt reinkjøtt.
1 # gurpi # *Gurpi* er hakket reinkjøtt som er røykt.
1 # tørket reinkjøtt
1 # kokt kjøtt med margbein
1 # flytting mellom beiter` }, { n: [2, 5], sp: "Hvilken metode er dette?", k: ["Tørke", "Røyke", "Koke", "Steke på panne"], antall: 6, hint: "Hva er varmekilden, og er det vann i gryta?", t: `0 # kjøtt henger ute på vårvinteren
0 # fisk henger i kald vind
1 # suovas henger over åpen ild
1 # gurpi får smak av bjørkerøyk
2 # bidos trekker i kraften
2 # margbein i varm kraft
2 # fisk i lettsaltet vann
3 # gáhkku på tørt jern
3 # tynne skiver suovas brunes raskt
3 # blodpannekaker` }],
  B: `1 # bidos # suppe med reinkjøtt, potet og gulrot
1 # gáhkku # flatt, mykt stekebrød, på nordsamisk
1 # lávvu # telt med ildsted i midten, på nordsamisk
2 # suovas # saltet og røykt reinkjøtt som skjæres tynt
2 # árran # ildstedet, på nordsamisk
2 # reindrift # å leve av å holde flokker av rein
2 # sjøsamer # samer med røtter i fiske og småbruk ved kysten
3 # duodji # samisk håndverk, på nordsamisk
3 # gáffevuostá # mild kaffeost som ikke smelter
3 # njálla # lite forrådshus på en høy stolpe
4 # faatna # kvann, på sørsamisk
4 # gurpi # hakket og røykt reinkjøtt i nettfett
4 # jåamoe # engsyre, på sørsamisk
4 # urfolk # folk som var der før landets grenser ble trukket`,
  K: `1 # Slik lages gáhkku. # bland deigen|la den heve|form flate brød|stek på tørr panne|snu og stek den andre sida # Uten ovn må brødet være flatt, ellers blir det rått inni.
2 # Bidos: Hva gjør du først? # legg kjøttet i kaldt vann|kok opp og skum av|la det trekke i over en time|ha i potet, gulrot og løk|smak til med salt # Grønnsakene kommer sist, ellers koker de i stykker.
3 # Fra rein til suovas. # dyret slaktes|kjøttet saltes|det røykes over åpen ild i omtrent åtte timer|det skjæres i tynne skiver|det stekes raskt # Saltet og røyken tar vare på kjøttet og gir smak.
4 # Du skal presentere en samisk rett for klassen. Hva er en god framgangsmåte? # velg en rett og et område|finn kilder skrevet av samer|lær navnet på riktig språk|lag retten|fortell hva du lærte, og hvor du fant det # Kildene bør være folk som kjenner maten selv.`,
  Y: `1 # Bidos lages av [reinkjøtt|kylling], potet og [gulrot|mais]. Mange lager den [6. februar|17. mai].
2 # Gáhkku stekes på [panne|grillspyd] og trenger ikke [ovn|mel].
3 # Kjøtt tørker best når lufta er [kald og tørr|varm og fuktig]. Da får bakteriene for lite [vann|lys].
4 # Samisk er [flere språk|ett språk]. Derfor heter brødet [gáhkku|bidos] på nordsamisk og gahkkoe på [sørsamisk|kvensk].
5 # Samiske kokker i dag bruker [både gamle og nye|bare gamle] metoder. En matkultur som lever, er i [endring|ro].`,
  P: `1 # Samisk mat lages og spises i dag # Samisk mat er noe folk spiste i gamle dager
1 # De fleste samer driver ikke med rein # Alle samer driver med rein
2 # Fisk er viktig i sjøsamisk mat # All samisk mat er av rein
2 # Samisk mat er ulik fra område til område # Alle samer spiser det samme
3 # Det finnes flere samiske språk # Samisk er en dialekt av norsk
3 # Potet kom til i bidos etter at poteten ble vanlig # Bidos har alltid hatt poteter
4 # Samer og naboene har lært matlaging av hverandre # Samisk mat har aldri vært påvirket av andre
4 # Planter har også vært viktige i samisk mat # Samisk matkultur bruker bare kjøtt
5 # Den som bruker andres mattradisjon, bør fortelle hvor den kommer fra # Tradisjonsmat har ingen opphav, så kilden er uviktig`,
  Q: `1 # Hvilken rett blir ofte servert på samefolkets dag? # Bidos # Lutefisk|Smalahove|Fårikål # Bidos er festmat, også i bryllup og konfirmasjoner. # # b:festsame
1 # Hva er **gáhkku**? # Flatt, mykt brød stekt på panne # Tørket fisk som bankes myk med salt|Suppe kokt på reinkjøtt og margbein|Fersk ost til å ha i kaffen # Ordet er nordsamisk. På lulesamisk heter det *gáhkko* og på sørsamisk *gahkkoe*. # # r:gahkku
1 # Når er **samefolkets dag**? # 6. februar # 17. mai|1. januar|24. desember # Dagen minner om det første samiske landsmøtet, i Trondheim i 1917.
1 # Hvilken råvare er den viktigste i sjøsamisk mat? # Fisk # Ris|Mais|Svinekjøtt # Sjøsamer har levd ved fjordene med fiske, noen husdyr og bær. # # m:fisk
2 # Hvorfor er vårvinteren god tid for å tørke kjøtt? # Lufta er kald og tørr # Sola er på sitt varmeste|Det regner hver dag|Kjøttet er saltere da # Kulda bremser bakteriene mens vannet forsvinner. # # b:samiskmat
2 # Hva betyr det at «hele dyret brukes»? # Kjøtt, innmat, blod, bein og skinn får en oppgave # Dyret stekes helt, uten å deles i stykker|Alle i familien må spise like mye|Dyret brukes både til kjøtt og melk hver dag # Det gir lite svinn og viser respekt for dyret.
2 # Hva kan være i kaffekoppen når noen byr på kaffe med *gáffevuostá*? # Terninger av mild ost # Et stykke bløt lefse|Kanel og sukker|Biter av tørket fisk # Osten blir myk, men smelter ikke. Kaffeost er også vanlig i kvensk og finsk mat.
2 # En klassekamerat sier: «Samer spiser bare rein.» Hva er et godt svar? # Nei, fisk, bær, planter, sau og vanlig hverdagsmat er også med # Ja, for det står i loven at samer må det|Nei, samer spiser aldri kjøtt fra rein|Ja, og derfor er all samisk mat lik # Samiske familier spiser dessuten pizza og taco som alle andre.
3 # Hva gjør røyken med **suovas**? # Tørker, gir smak og hemmer bakterier # Gjør kjøttet søtt og mykt|Tar bort saltet i kjøttet|Koker kjøttet i sin egen saft # Kjøttet er saltet først. Etterpå skjæres det tynt og stekes.
3 # Hvorfor sto forrådshuset *njálla* på **én** høy stolpe? # Så rovdyr ikke nådde maten # Så den var lett å flytte|Så snøen smeltet fortere|Så den kunne sees fra sjøen # En stige ble satt opp bare når noen skulle hente mat. # # b:njalla
3 # Hvorfor står det «på nordsamisk» bak ordet *árran*? # Det finnes flere samiske språk # Ordet brukes bare i Finland|Alle samer snakker nordsamisk|Ordet er oversatt fra norsk # Når vi sier hvilket språk ordet kommer fra, viser vi at samisk ikke er én ting.
3 # Hvorfor blir krafta i bidos god uten buljong? # Smak og gelatin trekkes ut av kjøttet # Vannet blir søtere av å koke lenge|Potetene lager salt når de koker|Reinkjøtt er alltid saltet fra før # Start i kaldt vann og gi det tid. Da får krafta mest smak. # # r:bidos
4 # Hva har **gáhkku**, chapati og potetlefse til felles? # flate og stekt uten ovn|laget med enkle råvarer # de er stekt i olje|de er oppfunnet av samme person # Folk uten ovn har funnet lignende løsninger mange steder i verden. # # r:gahkku+r:lefse
4 # Hvorfor kalles noen retter både samiske, kvenske og finske? # Folk har bodd side om side og delt mat # Navnene er blandet sammen ved en feil|Ingen vet hvem som bor der|Bare ett av folkene har laget den # Kaffeost er et eksempel. Å dele en rett gjør den ikke mindre viktig for noen.
4 # Du vil skrive om sørsamiske planter i maten. Hvilken kilde er best? # En sørsamisk fagperson som har skrevet om plantebruk # En reiseblogg om en helg blant sørsamer på fjellet|En reklame for te av fjellurter fra Trøndelag|En film fra 1950 med samer i kofte # Spør hvem som vet dette av egen erfaring eller forskning.
4 # Kvann har vært brukt i sørsamisk mat. Hvorfor skal du ikke plukke den selv uten hjelp? # Den ligner på svært giftige planter # Den er fredet i hele landet|Den smaker ingenting når den er fersk|Den finnes bare i andre land # Selsnepe og kjempebjørnekjeks er farlige. Gå sammen med en voksen som er helt sikker.
5 # En restaurant serverer «same-burger» med rein, men ingen på stedet kjenner samisk mat. Hva er en rimelig innvending? # De bruker et folks navn uten å vise til kunnskap om det # Reinkjøtt kan ikke legges i brød|Restauranter må bare ha norsk mat|Burger er forbudt på samefolkets dag # Noen synes det er greit, andre ikke. Å samarbeide med samiske kokker gir både bedre mat og mer respekt.
5 # Hvorfor er mat viktig for **samisk språk**? # Mange ord læres mens man lager mat sammen # Oppskrifter kan ikke oversettes til norsk|Matord skrives med egne bokstaver|Språket brukes bare på kjøkkenet # Ord for snø, kjøtt, redskap og metoder følger arbeidet. Mister man arbeidet, kan også ordene bli borte.
5 # Klimaet endrer seg. Hvorfor kan det gjøre tørking av kjøtt ute vanskeligere? # Mildere og våtere vintre gir bakterier og fluer bedre vilkår # Kjøttet blir for tørt når det er mildt|Kaldere vintre gjør at kjøttet ikke fryser|Reinen får for mye vann i kroppen # Metoden er tilpasset kald og tørr luft. Endres været, må folk endre tidspunkt eller metode.
5 # Hva er mest **respektfullt** når klassen skal lage samisk mat? # lære hvor retten kommer fra|bruke ordene på riktig språk # kle seg ut som samer|si at maten er fra gamle dager # Mat er en fin vei inn i en kultur. Klær og symboler tilhører folk og familier, og er ikke utkledning.`
});

/* ============================== 17. MAT FRA ASIA ============================== */
const ASIA = R(`pho # Vietnam # VN # suppe med klar kraft, risnudler og friske urter # Mange spiser den til frokost.
kimchi # Korea # KR # kinakål og andre grønnsaker som er gjæret med chili # Melkesyrebakteriene gjør den sur og holdbar.
sushi # Japan # JP # syrlig ris med fisk, egg eller grønnsaker # Den startet som en måte å konservere fisk i ris på.
dim sum # Kina # CN # mange små retter som deles, ofte dampet # Tradisjonen er særlig sterk i Guangdong og Hongkong.
masala dosa # India # IN # tynn, sprø pannekake av ris og linser med potetfyll # Den kommer fra Sør-India, og røra er gjæret.
pad thai # Thailand # TH # stekte risnudler med egg, peanøtter og lime # Den blander søtt, surt, salt og umami.
biryani # Pakistan # PK # krydret ris i lag med kjøtt eller grønnsaker # Den lages også mye i India og Bangladesh.
nasi goreng # Indonesia # ID # stekt ris med søt soyasaus og egg # En god måte å bruke kald ris fra dagen før på.
momo # Nepal # NP # små deigputer med fyll, dampet og servert med saus # Slektninger finnes i Tibet, Kina og Sentral-Asia.`).map(([rett, land, k, om, mer]) => ({ rett, land, k, om, mer }));
const LANDHINT = { VN: "Landet er langt og smalt og ligger ved Sørkinahavet.", KR: "Landet ligger på en halvøy mellom Kina og Japan.", JP: "Landet er en rekke øyer lengst øst.", CN: "Landet er et av de to med flest innbyggere.", IN: "Landet er en stor trekant ut i Indiahavet.", TH: "Landet ligger vest for Laos og Kambodsja.", PK: "Landet ligger rett vest for India.", ID: "Landet er et øyrike ved ekvator.", NP: "Et fjelland mellom India og Kina." };
const LAND8 = { VN: "Vietnam", KR: "Sør-Korea", JP: "Japan", CN: "Kina", IN: "India", TH: "Thailand", PK: "Pakistan", ID: "Indonesia", NP: "Nepal" };
const landQ = (r, n) => {
  const l0 = r.trekk(ASIA, 5), begge = l0.some(y => y.rett === "momo") && l0.some(y => y.rett === "dim sum"), l = (begge ? l0.filter(y => y.rett !== "dim sum") : l0).slice(0, 4), x = l[0], los = `**${stor1(x.rett)}** (${LAND8[x.k]}): ${pkt(x.om)} ${x.mer}`;
  if (x.k !== "PK" && r.sjanse(.4)) return { type: "kart", kart: "asia", svar: x.k, sp: n < 4 ? `**${stor1(x.rett)}** er ${x.om}. Retten er særlig kjent fra **${LAND8[x.k]}**. Trykk på landet.` : `**${stor1(x.rett)}** er ${x.om}. Trykk på landet den er særlig kjent fra.`, losning: los, hint: LANDHINT[x.k] };
  if (r.sjanse(.45)) return { type: "par", sp: "Hvor er rettene særlig kjent fra?", par: l.map(y => [stor1(y.rett), LAND8[y.k]]), losning: l.map(y => `**${stor1(y.rett)}** (${LAND8[y.k]}): ${pkt(y.om)}`).join("\n"), hint: "Mange retter lages i flere land. Velg det landet retten oftest forbindes med." };
  return { type: "valg", sp: `Hvilken rett er dette?\n\n{lilla:«${stor1(x.om)}»}`, svar: stor1(x.rett), feil: l.slice(1).map(y => stor1(y.rett)), losning: los, hint: `Retten er særlig kjent fra ${LAND8[x.k]}.` };
};
const RAV = R(`soyasaus # soyabønner og hvete som er gjæret med salt # umami og salt # soyasaus
fiskesaus # fisk og salt som har gjæret i ett til to år # umami og salt # 
miso # pasta av gjærede soyabønner, salt og korn # umami og salt # 
tofu # soyamelk som er stivnet og presset # nesten ingen, den tar smak av sausen # 
gurkemeie # malt rot som farger maten gul # mild og jordaktig # 
kokosmelk # revet kokos presset med vann # mild og litt søt # 
ingefær # rot med skarp smak # skarp og frisk # ingefaer
sitrongress # stilker som gir frisk aroma # sitronaktig # 
lime # sur, grønn sitrusfrukt # syre # lime
ghee # klaret smør som tåler høy varme # nøtteaktig og fyldig # 
garam masala # blanding av varme krydder # varm og rund, med blant annet kanel, nellik og kardemomme # `).map(([v, hva, smak, m]) => ({ v, hva, smak, m }));
const ravQ = (r, n) => { const l = r.trekk(RAV, n < 4 ? 4 : 5), x = l[0]; return r.sjanse(.5) ? { type: "par", sp: "Hva er råvarene?", par: l.map(y => [stor1(y.v), y.hva]), losning: l.map(y => `**${stor1(y.v)}:** ${pkt(y.hva)}`).join("\n") } : { type: "valg", sp: `Hva er **${x.v}**?`, fig: x.m ? F.mat(x.m, { b: 110 }) : undefined, svar: stor1(x.hva), feil: l.slice(1, 4).map(y => stor1(y.hva)), losning: `**${stor1(x.v)}:** ${pkt(x.hva)} Smaken er ${x.smak.replace("nesten ingen, den", "nesten borte, for tofuen")}.`, hint: "Er det en saus, en rot, en frukt eller et fett?" }; };
const LIK = R(`kimchi # tysk surkål # melkesyregjæring av kål
chapati # lefse # flatt brød stekt på plate
tørket fisk i Kina # tørrfisk fra Lofoten # tørking
momo # italiensk ravioli # deigputer med fyll
risgrøt i Kina (congee) # norsk havregrøt # korn kokt mykt i væske
stekt ris # pytt i panne # rester stekt i panne`).map(([a, b, m]) => ({ a, b, m }));
const likQ = (r, n) => { const l = r.trekk(LIK, n < 4 ? 3 : 4), x = l[0]; return r.sjanse(.45) ? { type: "par", sp: "Hvilke to bruker samme metode?", par: l.map(y => [stor1(y.a), y.b]), losning: l.map(y => `**${stor1(y.a)}** og **${y.b}**: ${pkt(y.m)}`).join("\n"), hint: "Se på hva som skjer med råvaren, ikke hvor den kommer fra." } : { type: "valg", sp: `Hva har **${x.a}** og **${x.b}** til felles?`, svar: stor1(x.m), feil: [...new Set(LIK.filter(y => y.m !== x.m).map(y => stor1(y.m)))].sort(() => r.des(0, 1, 3) - .5).slice(0, 3), losning: `Begge bruker samme idé: **${x.m}**. Folk som ikke kjente hverandre, har funnet lignende løsninger på samme problem.`, hint: "Tenk på framgangsmåten." }; };
const risQ = (r, n) => { const v = r.hel(1, 2), p = r.av(n > 3 ? [5, 10, 14, 26] : v === 1 ? [2, 4, 6, 8] : [2, 6, 8, 12]), ris = p * .75; return v === 1 ? { type: "tall", sp: `Dere regner **0,75 dl** ris per person og bruker dobbelt så mye vann som ris. Hvor mye **vann** trengs til **${p}** personer?`, fig: figur("m:ris"), svar: ris * 2, enhet: "dl", hvis: { [tall(ris)]: "Så mye ris trengs. Hvor mye vann?" }, losning: `Ris: 0,75 · ${p} = ${tall(ris)} dl. Vann: 2 · ${tall(ris)} = **${tall(ris * 2)} dl**.`, hint: "Finn mengden ris først." } : { type: "tall", sp: `En dal til **4** har **3 dl** røde linser. Hvor mange desiliter trengs til **${p}** personer?`, fig: figur("r:dal"), svar: ris, enhet: "dl", losning: `3 : 4 = 0,75 dl per person. 0,75 · ${p} = **${tall(ris)} dl**. 1 dl linser veier omtrent 80 gram.`, hint: "Hvor mye blir det per person?" }; };
lag({
  id: "mh8-asia", kap: "Mat og kultur", navn: "Råvarer og metoder fra Asia", ikon: "🥢", om: "Wok, damping, gjæring og krydder, og hvorfor de ble til.",
  forklar: () => [
    { t: "Ris, soyasaus, ingefær og nudler finnes i nesten alle norske butikker. Men «asiatisk mat» er ikke én ting. I Asia bor det over halvparten av alle mennesker, og maten i Nepal og i Japan er like ulik som i Norge og i Italia.\n\nVi ser på noen få land og spør: Hvilke råvarer har de, og hvilke metoder passer til dem?", f: F.kart("asia", { farg: { IN: "oransje", CN: "rod", JP: "lilla", VN: "gronn", TH: "bla", KR: "rosa" }, navn: ["IN", "CN", "JP", "VN", "TH", "KR"], alt: "Kart over Asia med seks land merket" }) },
    { t: "**Klimaet bestemmer kornet.** Ris trives der det er varmt og vått. Lenger nord og i tørre områder vokser hvete bedre. Derfor er nudler og dampede boller av hvete vanlig nord i Kina, og ris i sør. Nord i India er *chapati* av hvete hverdagsbrød, og i sør er det mer ris.\n\nTrykk og se veien fra rismark til bolle.", f: F.bilde("risvei", { utforsk: true }) },
    { t: "**Wok** er en kinesisk panne med rund bunn. Bunnen blir svært varm, og maten er i stadig bevegelse. Alt er skåret tynt på forhånd, så det tar bare noen minutter. En vanlig forklaring er at metoden sparte brensel.\n\n**Damping** i kurver over kokende vann gir saftige deigputer og fisk uten fett.", f: rad([[F.redskap("wok"), "wok"], [F.rett("wok"), "raskt og varmt"]], 130) },
    { t: "**Gjæring** gir både holdbarhet og umami. Soyasaus, miso og fiskesaus har hver sin historie, men samme idé: Salt holder de farlige bakteriene unna mens gode mikrober og enzymer bryter ned protein til smak.\n\n*Kimchi* er grønnsaker gjæret med melkesyre. Slik kunne koreanere spise grønt hele vinteren." },
    { t: "**Krydder** var en gang så verdifullt at det endret verdenshistorien. Svart pepper, kanel og nellik ble fraktet fra Sør- og Sørøst-Asia til Europa over land og hav. Trykk på krydderet.", f: F.bilde("krydderveien", { utforsk: true }) },
    { t: "Mange aromastoffer løses i **fett**, ikke i vann. Derfor steker kokker i Sør-Asia ofte hele krydder i varmt fett og heller det over retten til slutt. Det kalles *tadka*. Kjenn på lukten når spisskummen treffer oljen: Det er forskjellen på en flat og en levende linsegryte." },
    { t: "I denne retten møtes tre metoder: koking, steking av krydder og balanse mellom salt og syre.", f: F.oppskrift({ tittel: "Dal med tadka", porsjoner: 4, tid: "35 min", bilde: F.rett("dal"), ting: [[3, "dl", "røde linser"], [8, "dl", "vann"], [1, "ts", "gurkemeie"], [1, "ts", "salt"], [1, "boks", "hakkede tomater (400 g)"], [3, "dl", "ris"], "Tadka", [2, "ss", "rapsolje eller ghee"], [2, "ts", "hel spisskummen"], [1, "", "løk"], [3, "", "fedd hvitløk"], [1, "ss", "revet ingefær"], [1, "ts", "garam masala"], [1, "", "lime"]], utstyr: ["kasserolle til linsene", "kasserolle til risen", "liten stekepanne", "sil"], steg: ["Skyll linsene til vannet er nesten klart. Kok dem med vann og gurkemeie i 15 minutter. Skum av.", "Kok risen i 6 dl vann under lokk i omtrent 20 minutter.", "Ha tomat og salt i linsene, og småkok i 10 minutter til. Rør ofte mot slutten.", "Varm oljen. Ha i spisskummen, og vent til den bruser og dufter, omtrent 30 sekunder. Blir den svart, må du begynne på nytt.", "Ha i finhakket løk, og stek den gyllen. Ha i hvitløk og ingefær det siste minuttet, og rør inn garam masala.", "Hell alt over linsene. Smak til med lime og salt."], tips: "Hold ansiktet unna når krydderet går i oljen. Spisskummen er ikke det samme som karve, selv om frøene ligner." }) },
    { t: "**Gjør dette på kjøkkenet:** Lag to små porsjoner linser. Rør spisskummen rett i den ene, og stek den i olje til den andre. Smak på begge. Finn så en norsk rett der fett bærer smaken på samme måte." }
  ],
  V: { Q: 3.2, S: 1.3, I: 1.2 }, X: [[1.7, 1, 5, landQ], [1.2, 1, 5, ravQ], [.7, 2, 5, likQ], [.7, 2, 5, risQ]],
  I: [{ b: "krydderveien", n: [1, 4], sp: "Hvilket krydder viser spørsmålstegnet?", d: `1 # pepper # pepperen # Tørkede bær fra en klatreplante i Sør-India.
1 # kanel # kanelen # Tørket innerbark fra et tre.
2 # gurkemeie # gurkemeien # En malt rot som gir sterk gul farge.
2 # nellik # nellikene # Tørkede blomsterknopper, opprinnelig fra øyer i Indonesia.
3 # muskat # muskaten # Et stort frø som rives fint.
3 # kardemomme # kardemommen # Små kapsler med frø som vi bruker i norske boller.
3 # paprika # paprikapulveret # Tørket og malt frukt. Planten kommer fra Amerika.` }, { b: "sushisteg", n: [2, 4], sp: "Hvilket steg viser spørsmålstegnet?", d: `2 # sushiris # koking av ris # Kortkornet ris gir klebrig ris som holder sammen.
2 # sushieddik # eddik i risen # Syre gir smak og gjorde før fisken holdbar.
2 # noririsen # ris på nori # Nori er tørkede ark av tang.
3 # sushirull # rulling # En bambusmatte gjør rullen jevn og fast.
3 # sushikutt # skjæring # Kniven fuktes, så risen ikke setter seg fast.` }, { b: "naansteg", n: [3, 5], sp: "Hvilket steg viser spørsmålstegnet?", d: `3 # naanheve # heving # Gjæren lager gass i deigen.
3 # naanform # forming # Deigen trekkes ut til en flat dråpe.
3 # tandoor # steking i tandoor # Brødet klistres til veggen i en svært varm leirovn.` }],
  S: [{ n: [1, 4], sp: "Hva gir ingrediensen først og fremst til retten?", k: ["Salt og umami", "Syre", "Aroma eller skarphet"], hint: "Smak den for deg selv: Er den salt, sur, eller lukter den sterkt?", t: `0 # soyasaus
0 # fiskesaus
0 # miso
1 # lime
1 # riseddik
1 # tamarind # Tamarind er brunt fruktkjøtt fra en belg, surt og litt søtt.
2 # ingefær
2 # chili
2 # sitrongress
2 # kardemomme
2 # spisskummen` }, { n: [2, 5], sp: "Hvilken metode brukes?", k: ["Woke eller steke", "Dampe", "Gjære"], hint: "Er det sterk varme, vanndamp, eller tid og mikrober?", t: `0 # grønnsaker i sterk varme i to minutter
0 # stekt ris med egg
0 # løk som blir gyllen i ghee
1 # deigputer i bambuskurv
1 # fisk over kokende vann med ingefær
1 # hvite hveteboller uten skorpe
2 # kinakål med salt og chili i krukke
2 # soyabønner og salt i flere måneder
2 # røre av ris og linser til dosa` }, { n: [3, 5], sp: "Kom planten til Asia fra **Amerika** etter 1492, eller var den der fra før?", k: ["Kom fra Amerika", "Fantes i Asia"], hint: "Chili, tomat og potet har noe til felles.", t: `0 # chili # Chilien kom med portugisiske skip på 1500-tallet. I dag er det vanskelig å tenke seg thaimat uten.
0 # tomat
0 # potet
0 # mais
0 # peanøtter
1 # ris
1 # soyabønner
1 # svart pepper
1 # ingefær
1 # aubergine
1 # gurkemeie` }],
  B: `1 # wok # panne med rund bunn til svært rask steking
1 # tofu # soyamelk som er stivnet og presset
1 # nudler # lange, tynne strimler av hvete, ris eller bokhvete
2 # dampe # å lage mat ferdig over kokende vann
2 # nori # tørkede ark av tang
2 # garam masala # indisk blanding av varme krydder
2 # chapati # flatt brød av hvetemel og vann
3 # tadka # krydder stekt i varmt fett og helt over retten
3 # gjæring # når mikrober endrer smak og holdbarhet
3 # tandoor # svært varm ovn av leire
4 # koji # muggsopp som brukes til soyasaus og miso
4 # sashimi # rå fisk i skiver, uten ris
4 # congee # risgrøt som mange i Kina spiser til frokost`,
  K: `1 # Du skal woke grønnsaker. Hva er riktig rekkefølge? # skjær alt i tynne biter|varm panna og oljen|stek de harde grønnsakene|ha i de myke|ha i sausen til slutt # Alt må være skåret på forhånd, for steking tar bare noen minutter.
2 # Maki, sushi i rull. # kok risen|bland inn riseddik|legg ris på nori|legg på fyll|rull stramt|skjær med fuktig kniv # Risen må være kjølt litt, ellers blir tangarket mykt.
3 # Slik blir kinakål til kimchi. # kålen saltes så vannet trekker ut|den skylles|den blandes med chili, hvitløk og ingefær|den pakkes tett i krukke|melkesyrebakterier gjør den sur # Lite luft og nok salt gir de gode bakteriene fordelen.
4 # Dal med tadka: Hva gjør du? # kok linsene møre|varm fett i liten panne|stek hel spisskummen til den dufter|ha i løk, hvitløk og ingefær|hell alt over linsene|smak til med lime # Hvitløk brennes fort og må derfor inn sent.`,
  Y: `1 # I en wok er varmen [høy|lav], og maten er i [bevegelse|ro].
2 # Ris vokser best der det er [varmt og vått|kaldt og tørt]. Nord i Kina er [hvete|kakao] derfor vanligere.
3 # Mange aromastoffer løses i [fett|vann]. Derfor stekes krydder i [olje|damp] før det blandes i retten.
4 # Soyasaus lages av [soyabønner|solsikker] og [hvete|mais] som gjæres med salt.
5 # Chiliplanten stammer fra [Amerika|Europa] og kom til Asia på [1500-tallet|1900-tallet]. En råvare kan altså bli [tradisjon|ulovlig] selv om den kom utenfra.`,
  P: `1 # Asia har mange ulike matkulturer # Alle i Asia spiser omtrent det samme
1 # Hvete er vanlig nord i Kina og i India # Alle i Asia spiser ris til hvert måltid
2 # Sushi trenger ikke ha rå fisk # Sushi betyr rå fisk
2 # Karri er navn på mange gryteretter og på en krydderblanding # Karri er én bestemt plante
3 # Kimchi ble laget for å ta vare på grønnsaker # Kimchi er bedervet kål
3 # Mange i India er vegetarianere, men langt fra alle # Ingen i India spiser kjøtt
4 # Chili kommer opprinnelig fra Amerika # Chili har alltid vokst i Thailand
4 # Mye av umamismaken i soyasaus kommer fra glutamat # Umami finnes bare i mat fra Asia
5 # Retter forandrer seg når folk flytter og tar dem med # Den eneste ekte utgaven av en rett er den eldste`,
  Q: `1 # Hvorfor skjærer man grønnsaker tynt før de skal i wok? # De blir ferdige raskt og jevnt # De får mer vitamin C i seg|De holder seg kalde inni|De smaker mindre av sausen # Kort tid på høy varme gir sprø grønnsaker med farge. # # r:wok
1 # Hva er **tofu** laget av? # Soyabønner # Melk fra ku|Ris|Fisk # Soyamelk stivner og presses, omtrent som ost. Tofu har mye protein.
1 # Hva slags mat er **dal**? # Gryte av linser eller andre belgvekster # Stekt kylling med ris og yoghurtsaus|Suppe av fisk, lime og kokosmelk|Søtt brød med kardemomme # Dal er hverdagsmat for svært mange i Sør-Asia. # # r:dal
1 # Hvilket krydder gir gul farge til mange indiske gryter? # Gurkemeie # Kanel|Svart pepper|Nellik # Gurkemeie er en rot i slekt med ingefær. Den farger også klær og skjærefjøler.
2 # Hva betyr **sushi** egentlig, slik ordet brukes? # Syrlig ris med noe på eller i # Rå fisk i tynne skiver~Rå fisk alene heter sashimi.|Fisk som har ligget i soyasaus|Tang som er stekt sprø i olje # Fyllet kan være egg, agurk, avokado eller fisk. # # r:sushi
2 # Hvorfor er dampede deigputer uten brun skorpe? # Dampen er for kald til at de kan brunes # Deigen mangler stivelse og protein|De ligger i kaldt vann først|Kurven suger til seg fargen # Damp holder omtrent 100 grader. Bruning krever omtrent 140.
2 # Hva er forskjellen på **karri** på glass og en karrirett? # Glasset er en blanding, retten er en gryte # Glasset er en plante, retten er en suppe|Det er ingen forskjell på de to|Retten har aldri krydder i seg # I India lager mange sin egen blanding til hver rett. # # m:karri+r:karri
2 # Hvorfor er «kinesisk mat» et upresist uttrykk? # Kina er stort, med svært ulike kjøkken # Kina har ingen retter som er helt egne|Rettene kommer egentlig fra Japan|Folk i Kina spiser det samme overalt # I Sichuan er mye av maten sterk, i Guangdong er den ofte mild og dampet.
3 # Hva gjør **melkesyrebakterier** i kimchi? # Lager syre, så kålen holder seg # Spiser opp chilien, så den blir mild|Koker kålen uten varme|Farger kålen rød # Det samme skjer i yoghurt og i gjæret surkål.
3 # Hvorfor bør hel spisskummen stekes i fett? # Aromaen løses i fettet og spres i retten # Fettet fjerner alt det bitre i frøet|Frøene blir store som linser|Da trenger du ikke salt i maten # Fettet bærer også smaken lenger i munnen.
3 # En oppskrift krever fiskesaus, men gjesten er vegetarianer. Hva kan du bruke? # Soyasaus og litt lime # Rekepasta og litt sukker|Kraft av kylling og salt|Mer fiskesaus med sitron # Fiskesausen gir salt og umami. Det kan soya også gi. # # m:soyasaus
3 # Hvorfor er ris og hvete viktige i ulike deler av Kina? # Klimaet er ulikt i nord og sør # Folk i nord liker ikke hvitt|Ris er mye tyngre å frakte|Keiseren delte landet i to # Ris krever varme og mye vann, hvete tåler tørrere og kaldere vær. # # s:risterrasse
4 # Hva er likt mellom **soyasaus** og **parmesan**? # Begge er lagret og har mye umami # Begge er laget av melk og salt|Begge er ferske og uten salt|Begge er oppfunnet i Italia # Protein brytes ned til glutamat over tid, enten det er i bønner eller i ost. # # m:soyasaus+m:parmesan
4 # Risen til stekt ris bør være kald fra dagen før. Hvorfor? # Kornene er tørrere og klistrer mindre # Kald ris har mindre bakterier enn fersk|Kald ris blir ferdig stekt av seg selv|Fersk ris er for salt # Den må være kjølt raskt og ha stått i kjøleskap. Varm den til den er rykende varm. # # r:stektris
4 # Hvorfor er det upresist å si at India har «vegetarisk mat»? # Mange spiser også kjøtt, og det varierer med sted og tro # Kjøtt er forbudt i lov i hele landet, også i byene|Alle er vegetarianere hjemme, men ikke på restaurant|Ingen vet hva folk i India spiser # I en undersøkelse fra 2019–2020 sa 44 prosent av hinduene at de var vegetarianere.
4 # Hva kan du lære av at **momo, ravioli og pierogi** ligner? # Folk finner ofte lignende løsninger, og ideer reiser # Alle tre kommer fra det samme kjøkkenet i Italia|To av dem er kopiert uten lov fra den tredje|Likhetene er helt tilfeldige # Mel, vann og litt fyll blir mye mat av lite kjøtt. # # r:pierogi
5 # En gryte smaker skarpt og salt, men flatt. Hva ville en kokk i Thailand trolig tenke på? # Syre og litt sødme # Mer salt og mer chili|Mer vann og mel|Lengre koking # Balansen mellom salt, surt, søtt og sterkt er et mål i mye thaimat. Lime og litt palmesukker kan løfte retten.
5 # En restaurant i Norge serverer «ekte» karri uten chili. Hva er en god vurdering? # Den kan være god mat, men er tilpasset gjester her # Den er dårlig, for ekte karri må være sterk|Den er mer ekte enn i India|Den må kalles suppe når chilien mangler # Innvandrere har alltid tilpasset retter til nye råvarer og nye gjester. Det er slik matkultur utvikler seg.
5 # Du skal sammenligne to matkulturer. Hvilken plan gir best svar? # Se på råvarer, metoder og hvorfor de ble slik # Telle hvor mange retter hvert land har|Finne ut hvilken av dem som er best|Se på bilder og velge den peneste # Spør om klima, brensel, tro og handel. Da finner du både likheter og forskjeller.
5 # Hvorfor er rå fisk i sushi en risiko du må håndtere? # Den kan ha parasitter og bakterier # Den mangler protein og fett|Den er for salt til å lagres kaldt|Den har for mye fiber # Villfisk som skal spises rå, må være frosset ved −20 grader i 24 timer. På skolen er egg, agurk eller stekt laks et trygt fyll. # # b:sushisteg`,
  rask: `Sushi er kjent fra? # Japan # India|Nepal|Kina
Pho er kjent fra? # Vietnam # Korea|Japan|Pakistan
Kimchi er kjent fra? # Korea # Thailand|India|Vietnam
Dim sum er fra? # Kina # Nepal|Japan|India
Momo er kjent fra? # Nepal # Korea|Japan|Indonesia
Pad thai er fra? # Thailand # Kina|India|Japan
Tofu lages av? # soyabønner # melk|ris|egg
Nori er? # tang # ris|fisk|bønner
Rask steking i? # wok # tandoor|gryte|kurv
Gul farge gir? # gurkemeie # nellik|kanel|pepper
Ovn av leire? # tandoor # wok|takke|kurv
Rå fisk uten ris? # sashimi # sushi|miso|dosa`
});

/* ============================== 18. MAT, IDENTITET OG FELLESSKAP ============================== */
const HOYT = R(`jul # mange kristne og andre i Norge # ribbe, pinnekjøtt eller lutefisk # jul
id al-fitr # mange muslimer, når ramadan er over # dadler, søtsaker og festmat som biryani # id
pesach # mange jøder # usyret brød som heter matza # 
divali # mange hinduer, sikher og jainer # søtsaker som laddu og barfi # diwali
nouruz # mange fra Iran, Afghanistan og Kurdistan # et bord med sju ting på s # nouruz
samefolkets dag # mange samer # bidos og gáhkku # same
kinesisk nyttår # mange med røtter i Kina # dumplings og hel fisk # `).map(([h, hvem, mat, b]) => ({ h, hvem, mat, b }));
const hoytQ = (r, n) => {
  const l = r.trekk(HOYT, 4), x = l[0]; if (n > 1 && r.sjanse(.4)) return { type: "par", sp: "Hvilken mat hører ofte til hvilken høytid?", par: l.map(y => [stor1(y.h), y.mat]), losning: l.map(y => `**${stor1(y.h)}** feires av ${y.hvem}. Vanlig mat: ${y.mat}.`).join("\n") + "\nFamilier feirer på ulike måter.", hint: "Begynn med den du kjenner best." };
  const m = r.av(HOYT.filter(y => y.b)); if (r.sjanse(.4)) return { type: "valg", sp: "Hvilken høytid er bordet dekket til?", fig: F.festbord(m.b, { alt: "Et dekket bord til en høytid" }), svar: stor1(m.h), feil: r.trekk(HOYT.filter(y => y !== m), 3).map(y => stor1(y.h)), losning: [{ t: `**${stor1(m.h)}** feires av ${m.hvem}. Vanlig mat er ${m.mat}. Bordet er et eksempel, for familier feirer ulikt.`, f: F.festbord(m.b, { navn: true }) }], hint: `Maten på bordet: ${m.mat}.` };
  return { type: "valg", sp: `Hva er vanlig mat til **${x.h}**?`, svar: stor1(x.mat), feil: l.slice(1).map(y => stor1(y.mat)), losning: `**${stor1(x.h)}** feires av ${x.hvem}. Vanlig mat er ${x.mat}. Familier feirer på ulike måter.`, hint: `Den feires av ${x.hvem}.` };
};
// Retter og hvem de passer for
const RET = R(`linsesuppe med brød # hvete
grillet svinenakke med potetsalat # svin,egg
vegetarlasagne med ost # melk,hvete
torsk med poteter og gulrot # fisk
kikertgryte med ris # 
kyllingsalat (halalkylling) # kylling
omelett med grønnsaker # egg
biffgryte med rotgrønnsaker # storfe
fylte paprikaer med ris og bønner # 
rekesalat med majones # skalldyr,egg
bakte søtpoteter med hummus # 
pannekaker med blåbær # melk,egg,hvete`).map(([v, i]) => ({ v, i: D((i || "").replace(/,/g, "|")) }));
const GJEST = [["er vegetarianer (spiser melk og egg)", ["svin", "fisk", "kylling", "storfe", "skalldyr"]], ["er veganer", ["svin", "fisk", "kylling", "storfe", "skalldyr", "egg", "melk"]], ["ikke spiser svinekjøtt", ["svin"]], ["er allergisk mot melk", ["melk"]], ["har cøliaki", ["hvete"]], ["er allergisk mot egg", ["egg"]], ["er allergisk mot fisk og skalldyr", ["fisk", "skalldyr"]]];
const gjestQ = (r, n) => {
  const g = r.trekk(GJEST, n < 3 ? 1 : n < 5 ? 2 : 3), ute = new Set(g.flatMap(x => x[1])), ok = RET.filter(x => !x.i.some(y => ute.has(y))), ikke = RET.filter(x => x.i.some(y => ute.has(y))); if (ikke.length < 3) return gjestQ(r, n);
  const hvem = g.length === 1 ? `En gjest ${g[0][0]}.` : g.map((x, i) => `${["En", "En annen", "En tredje"][i]} ${x[0]}.`).join(" "), H = { hvete: "vanlig brød, pasta eller hvetemel", melk: "melk eller ost", egg: "egg", svin: "svinekjøtt", fisk: "fisk", skalldyr: "skalldyr", kylling: "kylling", storfe: "storfekjøtt" }, s = r.av(ok), f = r.trekk(ikke, 3);
  return { type: "valg", sp: `Du inviterer på middag. ${hvem} Hvilken rett kan **alle** spise?`, svar: stor1(s.v), feil: f.map(x => stor1(x.v)), losning: `**${stor1(s.v)}** passer for alle.\n${f.map(x => `${stor1(x.v)}: har ${og(x.i.filter(y => ute.has(y)).map(y => H[y]))}.`).join("\n")}\nÉn rett alle kan spise, gjør at ingen sitter med egen mat.`, hint: "Ta én gjest om gangen, og stryk rettene som ikke går." };
};
const FUNK = R(`tilhørighet # Mari lager lefse etter oppskriften til oldemor hver advent.
gjestfrihet # Naboen kommer alltid med te og kaker når noen banker på.
tro # Yusuf og familien spiser dadler når sola går ned under ramadan.
minner # Lukten av kanel får Eirik til å tenke på sommeren hos besteforeldrene.
nytt vennskap # To i klassen bytter matpakker og smaker på hverandres mat.
verdier # Ingrid spiser ikke kjøtt, av hensyn til dyr og klima.
tilhørighet # Laget spiser pastasalat sammen før hver kamp, alltid på samme benk.
tro # Hana og foreldrene spiser usyret brød i påsken pesach.
gjestfrihet # Bestefar til Tuva setter fram en ekstra tallerken i tilfelle noen kommer.
minner # Da Amir flyttet, tok familien med krydderet fra butikken i den gamle byen.
verdier # Klassen velger mat som alle kan spise, så ingen må sitte alene.
nytt vennskap # Nye naboer lærer hverandre å lage momo og fiskeboller.`).map(([f, t]) => ({ f, t }));
const funkQ = (r, n) => { const F1 = [...new Set(FUNK.map(x => x.f))]; if (n < 5 && r.sjanse(.5)) { const x = r.av(FUNK); return { type: "valg", sp: `${x.t} Hva uttrykker maten **mest** her?`, svar: stor1(x.f), feil: r.trekk(F1.filter(y => y !== x.f && !(x.f === "tilhørighet" && y === "minner") && !(x.f === "minner" && y === "tilhørighet")), 3).map(stor1), losning: `**${stor1(x.f)}.** Mat kan uttrykke flere ting på en gang, men dette er tydeligst her.`, hint: "Hva handler setningen om: tro, minner, verdier, gjester eller en gruppe man hører til i?" }; } const k = r.trekk(F1, 3), l = k.flatMap(y => r.trekk(FUNK.filter(x => x.f === y), 1)); return { type: "par", sp: "Hva uttrykker maten mest i hver situasjon?", par: l.map(x => [stor1(x.f), x.t]), losning: l.map(x => `**${stor1(x.f)}:** ${x.t}`).join("\n"), hint: "Se etter ord som tro, minner, gjest og vi." }; };
FIG.pho = () => F.kilde("Mormor koker krafta hele lørdagen. Da jeg var liten, syntes jeg det tok altfor lang tid. Nå sitter jeg på kjøkkenet og gjør lekser mens det dufter. «Huset i Hanoi er solgt», sier mormor, «men krafta er hjemme.»", { slag: "dagbok", tittel: "Lørdagssuppe", hvem: "Linh, 13 år", tenkt: true });
lag({
  id: "mh8-identitet", kap: "Mat og kultur", navn: "Mat, identitet og fellesskap", ikon: "🤝", om: "Hva maten forteller om hvem vi er, og hvem vi hører sammen med.",
  forklar: () => [
    { t: "Tenk på en rett som er **din**. Kanskje lager bare én person den helt riktig, eller kanskje spiser dere den alltid på samme dag. Den metter, men den sier også noe om hvor du hører til.\n\n**Identitet** er svaret på spørsmålet «hvem er jeg?». Mat er en av måtene vi viser det på.", f: F.bilde("maltid", {}) },
    { t: "Mat kan fortelle om familie, sted, tro, verdier, vennegjeng og hvor man har bodd. De fleste har **flere** identiteter på en gang. En og samme person kan elske brunost, momo og pizza, og feire både jul og id med vennene sine.\n\nPass derfor på: Ingen kan gjette hva du spiser ut fra navnet ditt." },
    { t: "**Bordskikk** er regler vi sjelden tenker på før vi møter andre. Noen steder spiser man med kniv og gaffel, andre steder med pinner eller med høyre hånd. Ingen måte er finere enn en annen. Alle har regler for hva som er høflig. Trykk og les.", f: F.bilde("bordskikk", { utforsk: true }) },
    { t: "**Tro** kan gi regler for maten. Mange muslimer spiser *halal*, og mange jøder spiser *kosher*. Mange hinduer spiser ikke storfe, og noen kristne faster før påske. Men folk følger reglene ulikt.\n\nDen eneste som vet hva en person spiser, er personen selv. Spør vennlig: «Er det noe du ikke spiser?»" },
    { t: "**Høytider** er fulle av mat med mening. Usyret brød i pesach minner om et folk som måtte dra i hast. Dadler avslutter dagens faste i ramadan. Lysene i divali og julelysene viser begge at lyset vinner over mørket. Trykk på bordene.", f: F.bilde("hoytidsmat", { utforsk: true }) },
    { t: "Mat kan samle, men den kan også stenge ute. Hvis noen rynker på nesa av matpakka til en annen, sier de egentlig noe om personen. Og hvis alt på festen er noe én ikke kan spise, blir den ene sittende uten mat.\n\nEn god vert tenker: *Hvordan kan alle spise det samme?*" },
    { t: "Retter der alle setter sammen sin egen, løser mye. Her river alle av det samme brødet.", f: F.oppskrift({ tittel: "Pannebrød til deling med kikertkrem", porsjoner: 4, enhet: "personer", tid: "50 min", bilde: F.rett("hummus"), ting: [[4.5, "dl", "hvetemel"], [4.5, "dl", "sammalt hvetemel, fint"], [1, "ts", "salt"], [3.5, "dl", "lunkent vann"], "Kikertkrem", [2, "bokser", "kikerter (à 400 g)"], [0.5, "dl", "rapsolje"], [1, "", "sitron, saften"], [1, "", "fedd hvitløk"], [0.5, "ts", "salt"], "På bordet", [600, "g", "grønnsaker i staver eller terninger"]], utstyr: ["bakebolle", "kjevle", "stekepanne", "stavmikser"], steg: ["Rør sammen mel, salt og vann, og elt i 5 minutter. La deigen hvile under et klede i 20 minutter.", "Hell av kikertene, men spar 1 dl av vannet. Kjør dem glatte med olje, sitron, hvitløk og salt. Spe med kikertvann til kremen er myk.", "Del deigen i 8, og kjevle hver bit ut til 2–3 mm.", "Stek dem i tørr, varm panne i 1–2 minutter på hver side, til de har brune flekker.", "Legg brødene i et klede, så de holder seg myke. Sett alt midt på bordet."], tips: "Retten er uten kjøtt, melk, egg, nøtter og sesam. Har noen cøliaki, lager du brød av glutenfritt mel først, med rene redskaper." }) },
    { t: "**Gjør dette i praksis:** Velg en rett som betyr noe for deg eller noen du kjenner. Skriv tre setninger: Hvem lager den, når, og hva hadde vært borte hvis retten forsvant?" }
  ],
  V: { Q: 3.2, I: 1.6, S: 1.4 }, X: [[1.4, 1, 5, hoytQ], [1.5, 1, 5, gjestQ], [.8, 2, 5, funkQ]],
  I: [{ b: "frokostverden", n: [1, 4], sp: "Hvilken frokost viser spørsmålstegnet?", d: `1 # norge # frokosten fra Norge # Mange spiser brødskiver med pålegg.
1 # japan # frokosten fra Japan # Et vanlig måltid er ris, misosuppe og fisk.
2 # tyrkia # frokosten fra Tyrkia # Mange små skåler deles: ost, oliven, egg, tomat og brød.
2 # mexico # frokosten fra Mexico # Egg med tortilla, bønner og salsa er vanlig.
3 # india # frokosten fra India # I sør spiser mange idli eller dosa av ris og linser.
3 # etiopia # frokosten fra Etiopia # Biter av injera blandet med krydret saus er en vanlig frokost.` }, { b: "festnouruz", n: [3, 5], d: `3 # sabzeh # sabzeh # Spirer av hvete eller linser, et tegn på nytt liv.
3 # sib # sib # Epler, et tegn på skjønnhet og god helse.
3 # sir # sir # Hvitløk, som skal beskytte.
4 # samanu # samanu # Søt pudding av spirt hvete.
4 # somaq # somaq # Rødt, syrlig krydder med farge som soloppgangen.
4 # serkeh # serkeh # Eddik, et tegn på tålmodighet.` }],
  S: [{ n: [1, 3], sp: "Åpner måten å være på for fellesskap, eller stenger den noen ute?", k: ["Åpner", "Stenger ute"], hint: "Hvordan kjennes det for den som er annerledes?", t: `0 # spørre om noen er allergiske
0 # smake på noe nytt og si takk
0 # ha en rett alle kan spise
0 # fortelle hvor en rett kommer fra
0 # si «nei takk» på en vennlig måte
1 # si æsj om matpakka til andre
1 # le av måten noen spiser på
1 # presse noen til å smake
1 # gjette hva folk spiser ut fra navnet
1 # glemme den ene som ikke spiser kjøtt` }, { n: [2, 5], sp: "Hva er den viktigste grunnen til matvalget?", k: ["Tro", "Helse", "Verdier"], hint: "Handler det om religion, kroppen, eller hva man mener er riktig?", t: `0 # spiser bare halalkjøtt
0 # skiller kjøtt og melk etter kosherreglene
0 # faster fra daggry til solnedgang i ramadan
0 # lar være å spise kjøtt i den ortodokse fasten
1 # spiser glutenfritt på grunn av cøliaki
1 # unngår melk på grunn av allergi
1 # unngår nøtter etter en allergisk reaksjon
2 # velger bort kjøtt av hensyn til klimaet
2 # kjøper egg fra høner som går ute
2 # velger varer med rettferdig handel` }],
  B: `1 # identitet # det som gjør deg til den du er
1 # fellesskap # det å høre sammen med andre
1 # bordskikk # regler for hvordan man oppfører seg ved bordet
2 # halal # tillatt etter reglene i islam
2 # kosher # tillatt etter jødiske regler
2 # vegetarianer # en som ikke spiser kjøtt og fisk
2 # veganer # en som ikke spiser noe fra dyr
3 # høytid # dager med særlig mening for en gruppe
3 # iftar # måltidet når dagens faste er over i ramadan
3 # fordom # mening om noen før man kjenner dem
4 # symbol # ting som står for noe mer enn seg selv
4 # ritual # fast handling som gjentas og har mening
4 # stereotypi # forenklet bilde av en hel gruppe`,
  K: `1 # Du skal be venner på middag. Hva er lurt? # spør om noen har allergier|finn en rett alle kan spise|handle inn|lag maten|spis sammen # Spør først, så slipper du å bytte rett til slutt.
2 # Iftar i ramadan kan foregå slik. # sola går ned|fasten brytes med dadler og vann|mange ber|familien spiser middag sammen|gjester får te og søtsaker # Rekkefølgen varierer mellom familier og land.
3 # Hvordan kan en rett bli et familieminne? # noen lager den til en bestemt dag|den gjentas år etter år|barna hjelper til|oppskriften skrives ned|neste generasjon lager sin egen variant # Det er gjentakelsen og menneskene som gir mening.
4 # Klassen skal lage internasjonal matdag uten stereotypier. Hva er en god plan? # spør hvem som har lyst til å dele en rett|la dem fortelle selv om de vil|finn historien bak rettene|lag maten sammen|skriv lapper med innhold og allergener # Ingen skal være nødt til å representere et helt land.`,
  Y: `1 # Mat kan vise hvem vi er, og det kalles [identitet|porsjon]. Når vi spiser sammen, bygger vi [fellesskap|kjøkken].
2 # Halal betyr [tillatt|gratis] og hører til [islam|jødedommen]. Kosher hører til [jødedommen|hinduismen].
3 # Bordskikk er [ulik|lik] fra sted til sted. Det høflige er å [følge med og spørre|gjøre narr].
4 # Å tro at alle fra et land spiser det samme, er en [stereotypi|tradisjon]. Det beste er å [spørre|gjette].
5 # Når en familie flytter til et nytt land, kan maten [holde på minner|slette språket] og samtidig [forandre seg|stå stille].`,
  P: `1 # Du kan høre til i flere matkulturer samtidig # Alle har bare én matkultur
1 # Å spise med hendene er god bordskikk mange steder # Å spise med hendene er alltid uhøflig
2 # Muslimer følger matreglene på ulike måter # Alle muslimer spiser helt likt
2 # Du må spørre for å vite hva noen spiser # Navnet røper hva en person spiser
3 # En allergi må alltid tas på alvor # Den som sier nei takk til mat, er bare kresen
3 # Symbolmat minner om en historie eller et ønske # Høytidsmat velges bare fordi den er billig
4 # En familie kan feire samme høytid annerledes enn naboen # Det finnes én riktig måte å feire id på
4 # En gjest kan si nei takk på en høflig måte # Den som er gjest, må alltid spise alt
5 # Mat kan både samle folk og stenge noen ute # Mat skaper alltid fellesskap av seg selv`,
  Q: `1 # Hva betyr **identitet**? # Hva som gjør deg til den du er # Hvor mye mat du trenger|Hvor lenge et måltid varer|Hvor lenge du har gått på skolen # Mat, språk, familie, interesser og tro kan alle være en del av identiteten.
1 # Du er på besøk og vet ikke hvordan man spiser retten. Hva er lurt? # Se på de andre, eller spørre # Vente til alle har gått fra bordet|Si at du ikke er sulten|Be om en annen rett # De fleste blir glade når noen er nysgjerrige. # # b:bordskikk
1 # Hva er det høfligste å si når du **ikke** liker maten? # «Nei takk, men så fint at du har laget mat» # «Æsj, hva er dette for noe rart?»|«Hjemme hos oss lager vi mye bedre mat»|«Jeg spiser det hvis du betaler meg» # Du har lov til å si nei. Måten du sier det på, betyr mye.
1 # Hvorfor er det koselig å dele av samme fat? # Alle er med på det samme måltidet # Maten blir mindre salt|Det går alltid raskere|Ingen trenger å vaske hendene # Husk rene hender og egne skjeer når det trengs.
2 # Hva betyr **halal**? # Tillatt etter reglene i islam # Mat uten salt og krydder|Mat som er laget i Norge|Mat som er kjøpt på marked # Reglene gjelder særlig hvilke dyr man spiser, og hvordan de er slaktet. # # x:halal
2 # I pesach spiser mange jøder brød **uten** heving. Hvorfor? # Det minner om en flukt der brødet ikke rakk å heve # Gjær var forbudt å selge|Det er billigere enn vanlig brød|Det skal holde seg i ett år # Brødet heter *matza*. Maten forteller historien på nytt hvert år.
2 # Hvilken fest har ofte et bord med sju ting på **s**? # Nouruz, nyttår om våren # Jul, i desember|Id al-fitr, etter ramadan|Samefolkets dag, i februar # Hver ting står for et ønske for det nye året.
2 # Ei jente har med en matpakke som lukter sterkt. Noen ler. Hva hjelper best? # Si at det ser spennende ut, og spørre hva det er # Le litt med de andre, så det går fortere over|Foreslå brødskiver i matpakka neste gang|Flytte seg stille til et annet bord # Mat er personlig. En vennlig kommentar kan snu stemningen rundt bordet.
3 # Hvorfor får gamle oppskrifter ofte stor betydning for folk som har **flyttet**? # Smak og lukt vekker minner om steder og mennesker # Nye land har ikke egne oppskrifter|Gamle oppskrifter er alltid sunnest|Mat hjemmefra kan ikke bli dårlig # Lukt og minner henger tett sammen i hjernen.
3 # Skolen har fest på en dag i **ramadan**. Hva er en omtenksom løsning? # Legge maten til etter solnedgang eller sende med mat hjem # Be alle spise samtidig, uansett|Avlyse festen for hele skolen|Ikke nevne det for noen # Spør dem det gjelder. Noen faster, andre ikke, og de vet best selv.
3 # Hva er forskjellen på **stereotypi** og kunnskap om en matkultur? # Stereotypien sier «alle», kunnskapen sier «mange» # Kunnskap handler om fortida, stereotypien om nåtida|Stereotypier er skrevet ned, kunnskap er muntlig|Stereotypier gjelder bare mat fra andre land # Små ord som «mange» og «ofte» gjør setningen både sannere og vennligere.
3 # I mange land spiser man bare med **høyre** hånd når man spiser med hendene. Hva slags regel er det? # Bordskikk # Naturlov|Allergiregel|Norsk lov # Venstre hånd har vært brukt til å vaske seg med, og derfor regnes høyre som ren.
4 # Les utdraget. Hva betyr suppa for Linh? # Den knytter familien til et sted de har flyttet fra # Den er den billigste maten familien kjenner|Den er laget for å imponere naboene|Den er en plikt Linh helst vil slippe # Teksten sier at krafta «er hjemme». Suppa bærer minner og samler familien. # Hva sier mormor om krafta? # pho
4 # Hvorfor kan en fast **fredagsrett** være viktig, selv om den er enkel? # Gjentakelsen skaper trygghet og et «vi» # Den gir flere vitaminer enn annen mat|Den er bestemt av kommunen|Den gjør at man slipper å snakke sammen # Vaner forteller oss hvem vi er sammen med. Retten kan være taco, dal eller grøt. # # r:taco
4 # Nasjonaldagen feires med pølser og is mange steder. Hva viser det? # Enkel mat kan også bli symbolmat # Pølser er en eldgammel norsk rett|Is er påbudt ved lov den dagen|Tradisjoner må ha dyr mat # Det er anledningen og fellesskapet som gir maten mening. # # m:polse
4 # En kafé reklamerer: «Smak på **den** afrikanske maten!» Hva er problemet? # Afrika har 54 land med svært ulik mat # Mat fra Afrika kan ikke serveres i Norge|Kafeer må ikke bruke ordet mat|All mat fra Afrika er allerede kjent # Si heller hvilket land eller område retten kommer fra. # # r:injera
5 # Noen i klassen mener skolematen bør være uten svin for alle. Andre er uenige. Hva kjennetegner en god løsning? # Alle får fullverdig mat, og ingen blir pekt ut # Den største gruppa bestemmer alt alene|Den som roper høyest, får velge|Alle må ta med hver sin mat i stillhet # Mange skoler lager én hovedrett alle kan spise, eller to likeverdige valg.
5 # Når er det **problematisk** å tjene penger på en annen gruppes mattradisjon? # Når man skjuler opphavet og latterliggjør dem den kommer fra # Når man lager maten hjemme til familien|Når man har lært retten av en venn|Når man forteller hvor retten kommer fra # Mat har alltid vandret mellom folk. Respekt, åpenhet og samarbeid er det som skiller.
5 # «Du er det du spiser», heter det. Hvordan kan uttrykket forstås? # Maten kan si noe om hvem vi er og hører til # Kroppen blir til den maten vi liker best|Alle som spiser likt, er like|Det går an å se på folk hva de har spist # Som bilde er uttrykket godt. Men det sier ikke alt, og maten gjør ingen til et bedre eller dårligere menneske.
5 # Hva kan gå tapt når en oppskrift forsvinner? # kunnskap om råvarer og metoder|minner og ord # vitaminene i maten|evnen til å smake # Derfor samler mange på oppskriftene til besteforeldrene sine, og skriver ned historiene bak.`
});
}
