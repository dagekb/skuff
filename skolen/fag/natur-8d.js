/* Stjernereisen: naturfag, 8. trinn, del 4: krefter, jordplatene og teknologi. Formatet står i OPPSKRIFT.md, og planen i plan/natur-8.js. */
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

/* ============================== KREFTER OG FART ============================== */
const fartQ = (r, n) => {
  const v = n < 3 ? r.hel(1, 2) : n === 3 ? r.hel(1, 4) : r.hel(n - 2, 5);
  if (v === 1) { const f = r.hel(2, 12), t = r.av([5, 10, 20, 30, 60]), s = f * t; const m = n < 2 ? 1 : r.hel(1, 3); return m === 1 ? { type: "tall", sp: `En syklist kjører **${s} m** på **${t} s**. Hva er gjennomsnittsfarten?`, svar: f, enhet: "m/s", losning: `fart = strekning : tid = ${s} : ${t} = **${f} m/s**`, hint: "Hvor mange meter blir det på ett sekund?" } : m === 2 ? { type: "tall", sp: `${f > 7 ? "En hest" : "En løper"} holder **${f} m/s** i **${t} s**. Hvor langt kommer ${f > 7 ? "hesten" : "løperen"}?`, svar: s, enhet: "m", losning: `strekning = fart · tid = ${f} · ${t} = **${s} m**`, hint: "Så mange meter hvert sekund, i så mange sekunder." } : { type: "tall", sp: `En hund løper **${s} m** med farten **${f} m/s**. Hvor lang tid bruker den?`, svar: t, enhet: "s", losning: `tid = strekning : fart = ${s} : ${f} = **${t} s**`, hint: "Hvor mange ganger går farten opp i strekningen?" }; }
  if (v === 2) { const k = r.av([18, 36, 54, 72, 90, 108]); return r.sjanse(.5) ? { type: "tall", sp: `Hva er **${k} km/t** i meter per sekund?`, svar: k / 3.6, enhet: "m/s", losning: `Det er 3600 sekunder i en time og 1000 meter i en kilometer. Derfor deler vi på 3,6: ${k} : 3,6 = **${tall(runde(k / 3.6, 1))} m/s**`, hint: "Del på 3,6." } : { type: "tall", sp: `Hva er **${tall(runde(k / 3.6, 1))} m/s** i kilometer i timen?`, svar: k, enhet: "km/t", losning: `Vi ganger med 3,6: ${tall(runde(k / 3.6, 1))} · 3,6 = **${k} km/t**`, hint: "Gang med 3,6." }; }
  if (v === 3) { const a = r.hel(3, 8), b = a - r.hel(1, 2), o = SIM.kapplop.verdi({ a, b }); return { type: "sim", sp: `Den blå løper med **${b} m/s**. Still inn farten til den **røde**, så den bruker mellom **${tall(runde(60 / a - .4, 1))} og ${tall(runde(60 / a + .4, 1))} sekunder** på 60 meter.`, sim: "kapplop", start: { a: a > 5 ? 2 : 10, b }, vis: ["a"], maal: { tida: [runde(60 / a - .4, 1), runde(60 / a + .4, 1)] }, riktige: { a }, losning: `tid = strekning : fart. 60 m : ${a} m/s = **${tall(runde(60 / a, 1))} s**`, hint: "60 meter delt på farten gir tiden." }; }
  if (v === 4) { const f1 = r.hel(2, 6), t1 = r.hel(2, 5), f2 = r.hel(1, 5), t2 = r.hel(2, 6), p = r.hel(1, 3), s1 = f1 * t1, T = t1 + p + t2, S2 = s1 + f2 * t2, f = F.fartsgraf({ slag: "s", punkter: [[0, 0], [t1, s1], [t1 + p, s1], [T, S2]] }), w = r.hel(1, 3); return w === 1 ? { type: "tall", sp: "Grafen viser hvor langt en person har gått. Hvor lenge sto personen **stille**?", fig: f, svar: p, enhet: "s", losning: `Grafen er flat fra ${t1} s til ${t1 + p} s. Da endrer ikke strekningen seg: **${p} s** pause.`, hint: "Når personen står stille, blir ikke strekningen større." } : w === 2 ? { type: "tall", sp: `Grafen viser hvor langt en person har gått. Hva var farten de første **${t1} sekundene**?`, fig: f, svar: f1, enhet: "m/s", losning: `På ${t1} s kom personen ${s1} m. ${s1} : ${t1} = **${f1} m/s**`, hint: "Les av hvor langt personen kom, og del på tiden." } : { type: "tall", sp: `Grafen viser hvor langt en person har gått. Hva var **gjennomsnittsfarten** for hele turen? Rund av til én desimal.`, fig: f, svar: runde(S2 / T, 1), tol: .051, enhet: "m/s", losning: `Hele strekningen delt på hele tiden, også pausen: ${S2} m : ${T} s ≈ **${tall(runde(S2 / T, 1))} m/s**`, hint: "Bruk den siste verdien på grafen, og ta med pausen i tiden." }; }
  const u = r.av(["torr", "vaat", "is"]), km = r.av([30, 40, 50, 60, 80]), tr = r.av([1, 1.5, 2]), o = SIM.bremselengde.verdi({ v: km, tr, u }), N = { torr: "tørr asfalt", vaat: "våt asfalt", is: "is" }[u]; return { type: "tall", sp: `En bil kjører i **${km} km/t** (${tall(runde(km / 3.6, 1))} m/s) på ${N}. Føreren bruker **${tall(tr)} s** på å reagere, og bremselengden er **${Math.round(o.brems)} m**. Hva blir **stopplengden**? Rund av til hele meter.`, svar: Math.round(km / 3.6 * tr + Math.round(o.brems)), tol: 1.1, enhet: "m", losning: `Reaksjonslengde: ${tall(runde(km / 3.6, 1))} · ${tall(tr)} ≈ ${Math.round(km / 3.6 * tr)} m. I den tiden har bilen full fart.\n${Math.round(km / 3.6 * tr)} + ${Math.round(o.brems)} ≈ **${Math.round(km / 3.6 * tr + Math.round(o.brems))} m**`, hint: "Hvor langt ruller bilen mens føreren reagerer? Legg til bremselengden." };
};
const kraftQ = (r, n) => {
  const v = n < 3 ? r.hel(1, 3) : n === 3 ? r.hel(2, 4) : r.hel(3, 6);
  if (v === 1) { const m = r.hel(2, 60); return { type: "tall", sp: `Jorda drar i hvert kilogram med omtrent **10 newton**. Hvor stor er tyngdekraften på noe som veier **${m} kg**?`, svar: m * 10, enhet: "N", losning: `${m} · 10 = **${m * 10} N**. Masse måles i kilogram, og kraft måles i newton.`, hint: "Gang massen med 10." }; }
  if (v === 2) { const F1 = r.hel(3, 12) * 10, R1 = r.hel(1, F1 / 10) * 10, G = r.av([200, 300, 400]); return { type: "tall", sp: "Se på kreftene på kassa. Hvor stor er **summen** av kreftene bortover?", fig: F.krefter({ ting: "kasse", G, N: G, F: F1, R: R1, vis: "tall" }), svar: F1 - R1, enhet: "N", losning: `Kreftene bortover virker motsatt vei: ${F1} N − ${R1} N = **${F1 - R1} N**.${F1 === R1 ? " Summen er null, så farten endrer seg ikke." : ` Summen peker framover, så farten øker.`} Opp og ned er like store og opphever hverandre.`, hint: "Trekk den ene fra den andre, for de peker motsatt vei." }; }
  if (v === 3) { const F1 = r.hel(4, 10) * 10, R1 = r.av([F1, F1, F1 - 20, F1 + 20]), G = 300; return { type: "valg", sp: "Kassa er **i bevegelse** mot høyre. Hva skjer med farten?", fig: F.krefter({ ting: "kasse", G, N: G, F: F1, R: R1, vis: "tall", v: 1 }), valg: ["Den øker", "Den minker", "Den er den samme"], svar: F1 > R1 ? "Den øker" : F1 < R1 ? "Den minker" : "Den er den samme", losning: `Trekkraften er ${F1} N, og friksjonen er ${R1} N. ${F1 > R1 ? "Summen peker framover, så farten **øker**." : F1 < R1 ? "Summen peker bakover, så farten **minker**." : "Summen er null. Da fortsetter kassa med **samme fart**. Den stopper ikke!"}`, hint: "Hvilken kraft er størst? Hva skjer når de er like?", hvis: F1 === R1 ? { "Den minker": "Mange tror det. Men når summen er null, endrer ikke farten seg." } : undefined }; }
  if (v === 4) { const u = r.av([["tre", "tregulv"], ["asfalt", "asfalt"]]), m = r.av([20, 25, 30, 35, 40]), o = SIM.friksjonkasse.verdi({ F: 0, m, u: u[0] }), h = Math.ceil(o.hvilemaks / 10) * 10; return { type: "sim", sp: `Kassa på **${m} kg** står på **${u[1]}**. Finn en trekkraft som får den til å begynne å gli, men som ikke er mer enn **${h + 20} N**.`, sim: "friksjonkasse", start: { F: 0, m, u: u[0] }, vis: ["F"], maal: { glir: 1, akselerasjon: [0, SIM.friksjonkasse.verdi({ F: h + 20, m, u: u[0] }).akselerasjon] }, riktige: { F: h + 10 }, losning: `Så lenge kassa står i ro, er friksjonen akkurat like stor som trekkraften. Når du drar med mer enn omtrent ${Math.round(o.hvilemaks)} N, glipper den.`, hint: "Øk litt om gangen, og se når den begynner å gli." }; }
  if (v === 5) { const m = r.hel(1, 10), a = r.av([1, 2, 3, 4, 5]), F1 = m * a; if (r.sjanse(.5) && F1 <= 20 && a !== 2) { return { type: "sim", sp: `Vogna veier **${m} kg**, og det er ingen friksjon. Still inn kraften, så farten øker med **${a} m/s** hvert sekund.`, sim: "newton2", start: { F: a > 2 ? 1 : 20, m, R: 0 }, vis: ["F"], maal: { akselerasjon: [a - .04, a + .04] }, riktige: { F: F1 }, losning: `kraft = masse · akselerasjon = ${m} · ${a} = **${F1} N**`, hint: "Jo større masse, jo større kraft trengs. Gang massen med det farten skal øke hvert sekund." }; } return { type: "tall", sp: `kraft = masse · akselerasjon\n\nEn vogn på **${m} kg** skal øke farten med **${a} m/s** hvert sekund. Hvor stor kraft trengs? Se bort fra friksjon.`, svar: F1, enhet: "N", losning: `${m} · ${a} = **${F1} N**`, hint: "Sett tallene inn i regelen." }; }
  const m1 = r.av([40, 50, 60]), m2 = m1 * 2; return { type: "valg", sp: `Ada (${m1} kg) og Bo (${m2} kg) står på skøyter. Ada skyver Bo med **${r.av([60, 80, 100])} N**. Hva stemmer?`, fig: F.bilde("newton3"), svar: "De får like stor kraft, men Ada får størst fart", feil: ["Bo får størst kraft, for han er tyngst", "Bare Bo begynner å gli, for det var han som ble skjøvet", "De får like stor kraft og like stor fart begge to"], losning: `Kraft og motkraft er alltid **like store**. Men Bo har dobbelt så stor masse, så den samme kraften gir ham bare halve farten.`, hint: "Krefter kommer i par. Hva har massen å si for farten?" };
};
Object.assign(FIG, {
  bok: () => F.krefter({ ting: "bok", G: 10, N: 10, underlag: "gulv" }), kassebalanse: () => F.krefter({ ting: "kasse", G: 200, N: 200, F: 80, R: 80, vis: "tall", v: 1 }),
  vgraf: () => F.fartsgraf({ slag: "v", punkter: [[0, 0], [4, 8], [10, 8], [12, 0]] }), sgraf: () => F.fartsgraf({ slag: "s", punkter: [[0, 0], [4, 20], [7, 20], [12, 60]] }),
  stopptab: () => F.tabell([["Fart", "Reaksjonslengde", "Bremselengde (tørr asfalt)"], ["30 km/t", "8 m", "4 m"], ["60 km/t", "17 m", "18 m"], ["90 km/t", "25 m", "40 m"]])
});
lag({
  id: "nf8-krefter", kap: "Energi og krefter", navn: "Krefter og bevegelse", ikon: "🛷", om: "Hva som får ting til å starte, stoppe og svinge.",
  forklar: () => [
    { t: "Du skyver en stol over gulvet. Når du slutter å skyve, stopper den. I to tusen år trodde folk derfor at ting trenger en kraft for å **holde seg** i bevegelse. Det høres riktig ut, men er feil! En puck på glatt is viser hvorfor." },
    { t: "En **kraft** er et dytt eller et drag. Vi måler den i **newton** (N) og tegner den som en pil. Lengden viser hvor stor den er, og retningen viser hvor den virker. Trykk på kreftene.", f: F.bilde("krefter", { utforsk: true }) },
    { t: "**Masse** er ikke det samme som **tyngdekraft**. Massen er hvor mye stoff du har, i kilogram, og er den samme overalt. Tyngdekraften er hvor hardt jorda drar i deg, i newton. Den er omtrent 10 N for hvert kilogram. På månen er den bare en sjettedel, men massen er uendret." },
    { t: "**Newtons første lov:** Er summen av kreftene null, endrer ikke farten seg. Det som står stille, blir stående. Det som er i fart, fortsetter rett fram med samme fart. Stolen stoppet fordi **friksjonen** bremset den, ikke fordi kraften din ble «brukt opp».", f: F.bilde("newton1", { utforsk: true }) },
    { t: "Er summen **ikke** null, endrer farten seg. Stor kraft gir stor endring. Stor masse gir liten endring:\n\nkraft = masse · akselerasjon\n\n**Akselerasjon** er hvor mye farten endrer seg hvert sekund. Dette er Newtons andre lov. Doble massen, og se hva som skjer.", f: F.sim("newton2", { F: 10, m: 2, R: 0 }) },
    { t: "**Newtons tredje lov:** Krefter kommer alltid i par. Skyver du på noe, skyver det like hardt tilbake på deg. Kraft og motkraft virker på **hver sin ting**, så de opphever ikke hverandre. Skyv en venn på skøyter, så glir du selv bakover!", f: F.bilde("newton3", { utforsk: true }) },
    { t: "**Fart** forteller hvor langt noe kommer på en viss tid:\n\nfart = strekning : tid\n\nPå en fartsgraf betyr en skrå linje at farten endrer seg, og en flat linje at farten er **konstant**. Mange tror at flat linje betyr stillstand. Det gjelder bare når den ligger på null, eller når grafen viser *strekning*.", f: FIG.vgraf() },
    { t: "Derfor er fart farlig i trafikken. Finn stopplengden i 50 km/t på tørr asfalt. Prøv så 100 km/t, og så is. Hva øker mest?", f: F.sim("bremselengde", { v: 50, tr: 1, u: "torr" }) },
    { t: "Faller tunge ting raskest? Uten luft faller en fjær og en hammer like fort. I luft bremser **luftmotstanden**, og den øker med farten. Når den er blitt like stor som tyngdekraften, øker ikke farten mer.\n\n**Husk:** Krefter endrer fart. Er summen null, er farten konstant. Krefter kommer i par." }
  ],
  V: { Q: 3, I: 1.8 }, X: [[2.6, 1, 5, fartQ], [2.6, 1, 5, kraftQ]],
  S: [{ n: [1, 4], sp: "Er kreftene i balanse (summen er null), eller ikke?", k: ["I balanse", "Ikke i balanse"], hint: "Endrer farten eller retningen seg?", t: `0 # en bok som ligger i ro på bordet
0 # et tog i 80 km/t rett fram med samme fart
0 # en fallskjermhopper som faller med jevn fart
0 # en lampe som henger i ro fra taket
0 # en heis som går opp med jevn fart # Farten er konstant, så summen av kreftene er null.
1 # et eple som akkurat har løsnet fra treet
1 # en bil som bremser
1 # en syklist som øker farten
1 # en ball som blir sparket
1 # en bil med jevn fart i en sving # Retningen endrer seg. Da må det virke en kraft inn mot svingen.
1 # en rakett som letter` }],
  B: `1 # kraft # et dytt eller et drag, målt i newton
1 # friksjon # kraften som bremser når to flater gnir mot hverandre
1 # tyngdekraft # jordas drag i alt som har masse
1 # fart # hvor langt noe kommer på en viss tid
2 # masse # hvor mye stoff noe består av, målt i kilogram
2 # normalkraft # dyttet fra underlaget, vinkelrett ut fra flaten
2 # luftmotstand # luft som bremser det som beveger seg
3 # akselerasjon # hvor mye farten endrer seg hvert sekund
3 # motkraft # den like store kraften som virker tilbake
4 # treghet # at ting fortsetter som før når ingen kraft endrer dem
4 # stopplengde # reaksjonslengden og bremselengden til sammen`,
  K: `1 # Sorter etter fart, **saktest** først. # en snegl|et menneske som går|en syklist|en bil på motorveien|et fly # Omtrent 0,001, 1,5, 6, 30 og 250 m/s.
2 # Sorter etter tyngdekraft, **minst** først. # et eple på 100 g|en liter melk|en skolesekk på 6 kg|en voksen på 70 kg # 1, 10, 60 og 700 newton.
3 # Et fallskjermhopp. # Hopperen øker farten|Luftmotstanden vokser|Kreftene blir like store, og farten er jevn|Skjermen åpnes, og farten minker mye|Hopperen lander med lav, jevn fart # Mot slutten er kreftene i balanse igjen, men med mye lavere fart.
4 # Sorter fartene fra **lavest** til **høyest**. # 5 m/s|20 km/t|10 m/s|50 km/t|20 m/s # I m/s: 5, 5,6, 10, 13,9 og 20.
5 # En bil må bremse brått for en ball. # Føreren ser ballen|Hjernen sender signal til foten|Foten trykker inn bremsepedalen|Bremsene virker, og farten minker|Bilen står stille # Bilen har full fart helt til bremsene virker. Så langt den kommer på den tiden, er reaksjonslengden.`,
  Y: `1 # Krefter måles i [newton|kilogram|meter], og masse måles i [kilogram|newton|joule]. # Badevekta viser masse, selv om den egentlig måler en kraft.
2 # Når summen av kreftene er null, er farten [konstant|økende|alltid null]. # Null fart er også konstant fart.
3 # Dobbelt så stor masse og samme kraft gir [halvparten så stor|dobbelt så stor|like stor] akselerasjon. # Tunge ting er tregere å få i gang, og å stoppe.
4 # Når du hopper fra en liten båt til brygga, skyver du båten [bakover|framover|nedover], og båten skyver deg [framover|bakover|oppover]. # Kraft og motkraft er like store.`,
  P: `1 # En kraft kan endre fart, retning eller form. # En kraft trengs for å holde noe i jevn fart når det ikke er friksjon.
1 # Friksjon kan være nyttig, for uten den ville vi skli. # Friksjon er alltid til bry.
2 # Massen din er den samme på månen. # Massen din er mindre på månen.
2 # Uten luft faller tunge og lette ting like fort. # Tunge ting faller alltid raskere enn lette.
3 # Kraft og motkraft er like store. # Den tyngste får minst motkraft tilbake.
3 # En kasse som står stille, kan ha mange krefter på seg. # Når noe står stille, virker det ingen krefter på det.
4 # Bilbeltet trengs fordi kroppen fortsetter framover når bilen stopper. # I en bråstopp blir du kastet framover av en egen kraft.
5 # En satellitt i bane faller hele tiden mot jorda. # Det er ingen tyngdekraft der astronautene er.`,
  I: [{ b: "krefter", n: [1, 3], d: `1 # tyngde # tyngdekraften # drar kassa mot midten av jorda
1 # trekkraft # trekkraften # kommer fra snora
1 # friksjon # friksjonen # virker mot bevegelsen
2 # normalkraft # normalkraften # er gulvet som skyver oppover` }, { b: "newton1", n: [2, 5], d: `2 # N # normalkraften # er isen som skyver pucken opp
2 # G # tyngdekraften # drar pucken ned
2 # fart # fartspila # er like lang hele veien
3 # avstand # avstanden mellom bildene # er like stor hver gang, fordi farten er konstant` }],
  Q: `1 # Du holder en bok i ro. Hvilke krefter virker på boka? # tyngdekraften|kraften fra hånda # friksjon fra lufta|ingen krefter # De er like store og motsatt rettet. Derfor står boka i ro. # Hva drar ned, og hva holder oppe?
1 # Hva måler vi med en kraftmåler? # newton # kilogram|sekunder|joule # En kraftmåler har en fjær som strekkes. Jo større kraft, jo lengre fjær. # Hva er enheten for kraft?
2 # Pucken på isen har ingen kraft framover. Hvorfor stopper den ikke med en gang? # Det trengs en kraft for å endre farten # Den har lagret kraften fra slaget~Kraften varte bare mens kølla traff.|Isen skyver den framover|Tyngdekraften drar den framover # Uten friksjon ville den fortsatt i det uendelige. # Hva sier Newtons første lov?
2 # Hvorfor strør vi sand på en isete vei? # For å få mer friksjon # For å smelte isen|For å få mindre tyngdekraft|For å få høyere fart # Da får skoene og dekkene bedre grep. # Hva mangler når det er glatt?
2 # Når var farten **konstant** og ikke null? # fra 4 til 10 sekunder # fra 0 til 4 sekunder|fra 10 til 12 sekunder|aldri # Der er grafen flat på 8 m/s. # Hvor er linjen vannrett? # vgraf
3 # Hva forteller grafen om tiden mellom 4 og 7 sekunder? # Personen sto stille # Personen gikk med jevn fart~På en strekningsgraf betyr flat linje at strekningen ikke øker.|Personen gikk bakover|Personen løp fortere # Dette er en **strekningsgraf**. Strekningen er 20 m hele tiden. # Hva står det på den loddrette aksen? # sgraf
3 # Når gikk personen raskest? # fra 7 til 12 sekunder # fra 0 til 4 sekunder|fra 4 til 7 sekunder|farten var den samme hele tiden # 0–4 s: 20 m på 4 s = 5 m/s. 7–12 s: 40 m på 5 s = 8 m/s. Brattest graf betyr høyest fart. # Hvor er grafen brattest? # sgraf
3 # Hvorfor er det vanskeligere å stoppe en full handlevogn enn en tom? # Den har større masse # Den har mindre friksjon|Den har høyere temperatur|Den har ikke motkraft # Større masse krever større kraft for den samme endringen i fart. # Hva er forskjellen på vognene?
4 # Farten dobles fra 30 til 60 km/t. Hva skjer med bremselengden i tabellen? # Den blir omtrent fire ganger så lang # Den blir omtrent dobbelt så lang~Det gjelder reaksjonslengden.|Den blir åtte ganger så lang|Den er omtrent uendret # Fra 4 m til 18 m. Bevegelsesenergien blir fire ganger så stor, og alt må bli til varme. # Del 18 på 4. # stopptab
4 # Kassa er i fart, og trekkraft og friksjon er like store. Hva skjer? # Den fortsetter med samme fart # Den stopper med en gang|Den går fortere og fortere|Den går bakover # Summen av kreftene er null. Da er det ingen endring i farten. # Hva er 80 N minus 80 N? # kassebalanse
4 # En rakett i tomt rom har ingen luft å skyve mot. Hvordan kan den likevel få fart? # Den skyver gass bakover, og gassen skyver raketten framover # Den kan ikke få mer fart i tomt rom|Den skyver mot sollyset og månen|Den faller mot stjernene # Raketten og gassen er kraft og motkraft. # Hva kommer ut bak på raketten?
4 # Du står i en buss som bremser, og faller framover. Hva er den beste forklaringen? # Kroppen fortsetter i den farten den hadde # En kraft skyver deg framover|Tyngdekraften endrer retning|Gulvet drar deg framover # Bussen mister fart, men det tar litt tid før du gjør det samme. Det heter treghet. # Hva sier Newtons første lov om det som er i fart?
5 # En flue kolliderer med en lastebil. Hvem får den største kraften? # De får like stor kraft # Flua~Flua får størst **virkning**, for den har liten masse.|Lastebilen|Bare flua får en kraft # Kraft og motkraft er like store. Men fluas masse er så liten at farten endrer seg voldsomt. # Hva sier Newtons tredje lov?
5 # Rett etter at en fallskjermhopper har åpnet skjermen, minker farten. Hvilken vei peker summen av kreftene? # oppover # nedover~Tyngdekraften er da mindre enn luftmotstanden.|den er null|framover # Luftmotstanden er større enn tyngdekraften en kort stund. Hopperen beveger seg likevel nedover hele tiden. # Hvilken kraft er størst når farten minker på vei ned?
5 # Astronauter på romstasjonen svever. Hva er riktig? # De og stasjonen faller sammen rundt jorda # Det er ingen tyngdekraft der ute|De er så langt unna at jorda ikke merkes|De har mistet massen sin # Tyngdekraften 400 km opp er omtrent 90 % av den vi har her. Men alt faller likt, så ingenting trykker mot gulvet. # Hvor langt over bakken går romstasjonen?`,
  rask: r => { const v = r.hel(1, 3), f = r.hel(2, 12), t = r.av([2, 3, 4, 5, 10]), s = f * t, m = r.hel(2, 30), gal = (sv, l, e) => [...new Set(l)].filter(x => x !== sv && x > 0).slice(0, 3).map(x => `${tall(x)} ${e}`); return v === 1 ? { q: `${s} m på ${t} s`, svar: `${f} m/s`, feil: gal(f, [f + 1, f + 3, s, f + 10], "m/s") } : v === 2 ? { q: `${f} m/s i ${t} s`, svar: `${s} m`, feil: gal(s, [f + t, s + f, s + 10, s * 2], "m") } : { q: `Tyngdekraft på ${m} kg`, svar: `${m * 10} N`, feil: gal(m * 10, [m, m * 100, m + 10, m * 10 + 10], "N") }; }
});

/* ============================== PLATETEKTONIKK ============================== */
const GRENSE = { fra: ["Platene går fra hverandre", "platerfra"], mot: ["En havplate dykker under en annen plate", "platermot"], koll: ["To kontinenter kolliderer", "platerkollisjon"], forbi: ["Platene glir forbi hverandre", "platerforbi"] };
/* Steder: navn # type # hva vi finner # hvorfor */
const STED8 = R(`Island # fra # vulkaner og en sprekk som blir bredere # Island ligger på midthavsryggen, der den nordamerikanske og den eurasiske plata går fra hverandre.
Himalaya # koll # de høyeste fjellene i verden # India presser mot resten av Asia.
Andesfjellene # mot # en lang rekke vulkaner langs kysten # Nazca-plata dykker ned under Sør-Amerika.
San Andreas i California # forbi # mange jordskjelv, men ingen vulkaner langs sprekken # Platene gnir mot hverandre sidelengs.
Japan # mot # både kraftige jordskjelv og vulkaner # Havplater dykker ned under øyene.
Øst-Afrika # fra # en dal som blir bredere, med vulkaner # Afrika er i ferd med å sprekke opp.
Alpene # koll # foldede fjell midt i Europa # Afrika og Europa presses sammen.`).map(([navn, t, funn, h]) => ({ navn, t, funn, h }));
const stedQ = (r, n) => {
  const x = r.av(STED8), v = n < 3 ? r.hel(1, 2) : r.hel(1, 3);
  if (v === 1) return { type: "valg", sp: `Hva skjer med jordplatene ved **${x.navn}**, der vi finner ${x.funn}?`, svar: GRENSE[x.t][0], feil: Object.keys(GRENSE).filter(k => k !== x.t).map(k => GRENSE[k][0]), losning: [{ t: x.h, f: F.bilde(GRENSE[x.t][1]) }], hint: "Ny havbunn, dype groper, høye folder eller en rett sprekk? Hvert funn peker på én type grense." };
  if (v === 2) { const k = r.av(Object.keys(GRENSE)); return { type: "valg", sp: "Hva viser tegningen?", fig: F.bilde(GRENSE[k][1]), svar: GRENSE[k][0], feil: Object.keys(GRENSE).filter(j => j !== k).map(j => GRENSE[j][0]), losning: `Tegningen viser dette: **${GRENSE[k][0]}**. Slik er det for eksempel ved ${og(STED8.filter(s => s.t === k).map(s => s.navn))}.`, hint: "Hvilken vei beveger platene seg?" }; }
  const l = r.trekk(Object.keys(GRENSE), 4).map(k => r.av(STED8.filter(s => s.t === k))); return { type: "par", sp: "Hvilken platebevegelse hører til hvert sted?", par: l.map(s => [s.navn, GRENSE[s.t][0]]), losning: l.map(s => `**${s.navn}:** ${s.h}`).join("\n") };
};
const farQ = (r, n) => {
  const v = n < 3 ? 1 : n === 3 ? r.hel(1, 3) : r.hel(2, 4), f = r.av([2, 2.5, 4, 5, 7, 10]);
  if (v === 1) { const a = r.av([10, 20, 50, 100, 200]); return { type: "tall", sp: `En plate beveger seg **${tall(f)} cm i året**. Hvor langt kommer den på **${a} år**? Svar i **cm**.`, svar: f * a, enhet: "cm", losning: `${tall(f)} · ${a} = **${tall(f * a)} cm**${f * a >= 100 ? `, altså ${tall(f * a / 100)} m` : ""}.`, hint: "Så mange centimeter hvert år, i så mange år." }; }
  if (v === 2) { const mill = r.av([1, 2, 5, 10, 50]), km = f * mill * 10; return { type: "tall", sp: `En plate beveger seg **${tall(f)} cm i året**. Hvor mange **kilometer** kommer den på **${mill} ${mill === 1 ? "million" : "millioner"} år**?`, svar: km, enhet: "km", losning: `${tall(f)} cm · ${tall(mill * 1e6)} = ${tall(f * mill * 1e6)} cm.\n100 000 cm = 1 km, så det blir **${tall(km)} km**.\nSnarvei: 1 cm i året er 10 km på en million år.`, hint: "Én centimeter i året blir en million centimeter på en million år. Hvor mange kilometer er det?" }; }
  if (v === 3) { const alder = r.av([10, 20, 40, 60, 100]), ff = r.av([1, 2, 2.5, 5]), km = alder * ff * 10; return { type: "tall", sp: `Havbunnen **${tall(km)} km** fra midthavsryggen er **${alder} millioner år** gammel. Hvor mange **cm i året** har den beveget seg?`, svar: ff, enhet: "cm", losning: `${tall(km)} km : ${alder} = ${tall(km / alder)} km på en million år.\n10 km på en million år er 1 cm i året, så det blir **${tall(ff)} cm i året**.`, hint: "Hvor mange kilometer blir det på én million år? Del så på 10." }; }
  const b = r.av([10, 20, 30, 40, 50, 100, 150]), nr = r.sjanse(.5); return { type: "tall", sp: `Havbunnen er **${b} millioner år** gammel **${b * 10} km vest** for midthavsryggen. Hvor gammel er den trolig **${nr ? b * 10 : b * 5} km øst** for ryggen? Svar i millioner år.`, svar: nr ? b : b / 2, enhet: "millioner år", losning: `Havbunnen lages midt i og går ut til begge sider. ${nr ? "Like langt unna betyr like gammel" : "Halvparten så langt unna betyr halvparten så gammel"}: **${tall(nr ? b : b / 2)} millioner år**.`, hint: "Mønsteret er likt på begge sider av ryggen." };
};
Object.assign(FIG, {
  bev8: () => F.bilde("bevis"), pkart: () => F.bilde("platekart"), pang8: () => F.pangea(200, { navn: true }),
  havbunn: () => F.tabell([["Avstand fra ryggen", "Alder på havbunnen"], ["0 km", "0 mill. år"], ["200 km vest", "20 mill. år"], ["200 km øst", "20 mill. år"], ["600 km vest", "60 mill. år"], ["600 km øst", "?"]])
});
lag({
  id: "nf8-plater", kap: "Jorda", navn: "Jordplatene beveger seg", ikon: "🌋", om: "Hvorfor kontinentene flytter seg, og hvordan vi vet det.",
  forklar: () => [
    { t: "Se på et verdenskart. Østkysten av Sør-Amerika passer til vestkysten av Afrika, som to brikker i et puslespill. Er det tilfeldig? I 1912 la **Alfred Wegener** fram en dristig idé: Kontinentene hang en gang sammen, og så drev de fra hverandre." },
    { t: "Han kalte det gamle superkontinentet **Pangea**. Dra i glideren og gå 250 millioner år tilbake. Hvor lå landet som ble til Norge?", f: F.sim("pangea", { alder: 0, navn: "ja" }) },
    { t: "Wegener hadde gode **observasjoner**. Trykk på bevisene. Hvordan kan det samme lille krypdyret ligge som fossil på begge sider av et hav?", f: F.bilde("bevis", { utforsk: true }) },
    { t: "Likevel trodde de fleste ikke på ham. Han kunne ikke forklare **hva som flyttet** kontinentene. Først rundt 1960, da havbunnen ble kartlagt, kom gjennombruddet. Marie Tharp tegnet kart som viste en lang rygg med en dal midt i Atlanterhavet. Havbunnen var yngst ved ryggen og eldre jo lenger ut man kom. Ny havbunn lages altså midt i!" },
    { t: "I dag kaller vi det **platetektonikk**. Jordskorpa og det øverste av mantelen er delt i store **plater**. De beveger seg noen centimeter i året, omtrent så fort som neglene vokser. Finn plata du bor på.", f: F.bilde("platekart", { utforsk: true }) },
    { t: "Platene ligger på varm stein i mantelen. En vanlig misforståelse er at de flyter på et hav av lava. Mantelen er nesten helt **fast**, men så varm at den kan sige veldig sakte, litt som en isbre. Tunge, kalde havplater som synker, drar resten av plata etter seg.", f: F.bilde("jordlag", { utforsk: true }) },
    { t: "Det meste skjer på **grensene** mellom platene. Velg type, og la tiden gå. Hva blir laget når platene går fra hverandre, og hva når en havplate møter et kontinent?", f: F.sim("plater", { type: "fra", tid: 0 }) },
    { t: "Når to kontinenter kolliderer, er begge for lette til å synke. Da krølles skorpa sammen til fjell. India presser fortsatt mot Asia med noen centimeter i året, og Himalaya blir fortsatt løftet. Også de norske fjellene begynte slik, for over 400 millioner år siden.", f: F.bilde("platerkollisjon", { utforsk: true }) },
    { t: "Hvordan vet vi at det skjer **nå**? Vi måler det med GPS. Europa og Nord-Amerika kommer omtrent to centimeter lenger fra hverandre hvert år.\n\n**Husk:** Platene bærer både land og havbunn. Fra hverandre: ny havbunn. Mot hverandre: fjell, groper og vulkaner. Forbi: jordskjelv. Bevisene er kystene, fossilene, bergartene, alderen på havbunnen og GPS." }
  ],
  V: { Q: 3, I: 2.6 }, X: [[2.2, 1, 5, stedQ], [1.6, 2, 5, farQ]],
  S: [{ n: [2, 5], sp: "Er dette en **observasjon** eller en **forklaring**?", k: ["Observasjon", "Forklaring"], hint: "Er det noe som kan ses eller måles, eller en idé om hvorfor det er slik?", t: `0 # Kystene av Afrika og Sør-Amerika passer sammen
0 # Fossiler av Mesosaurus finnes i både Afrika og Sør-Amerika
0 # Havbunnen er yngst ved midthavsryggen
0 # Avstanden mellom Oslo og New York øker litt hvert år
0 # Jordskjelv skjer mest langs smale belter
0 # Det er spor etter isbreer i dagens varme India
1 # Kontinentene hang en gang sammen
1 # Ny havbunn blir laget midt i havet
1 # Havplata synker fordi den er kald og tung
1 # Himalaya ble til da India kolliderte med Asia` }],
  B: `1 # jordplate # stort stykke av skorpa og øverste del av mantelen
1 # Pangea # superkontinentet der alt land hang sammen
1 # mantel # laget av varm stein mellom skorpa og kjernen
2 # midthavsrygg # fjellkjede under havet der ny havbunn blir laget
2 # dyphavsgrop # dyp renne der en havplate bøyer seg ned
2 # magma # smeltet stein under bakken
3 # subduksjon # en plate synker ned under en annen
3 # forkastning # sprekk der bergmasser har flyttet seg
3 # Ildringen # beltet med vulkaner og jordskjelv rundt Stillehavet
4 # havbunnsspredning # havbunnen lages midt i og flyttes ut til begge sider`,
  K: `1 # Sorter lagene i jorda **utenfra og innover**. # skorpa|mantelen|den ytre kjernen|den indre kjernen # Skorpa er som skallet på et eple.
2 # Slik blir et jordskjelv til. # Platene prøver å bevege seg|De henger fast i hverandre|Spenningen bygger seg opp|Bergarten glipper med et rykk|Bølger sprer seg og bakken rister # Jo lenger spenningen har bygget seg opp, jo kraftigere kan skjelvet bli.
3 # Slik ble teorien til. # Wegener viser at kystene, fossilene og bergartene passer|Mange forskere avviser ideen|Havbunnen blir kartlagt og aldersbestemt|Ny havbunn forklarer hvordan platene flytter seg|GPS måler bevegelsen direkte # Nye observasjoner fikk forskerne til å skifte mening.
4 # Fra havplate til vulkan. # Havplata møter et kontinent|Den tyngste plata synker|Vann fra plata får mantelen til å smelte|Magma stiger opp gjennom kontinentet|En vulkan får utbrudd # Slik er det langs vestkysten av Sør-Amerika.
5 # Sorter etter alder, **eldst** først. # de norske fjellene begynner å bli til|Pangea er samlet|Atlanterhavet åpner seg|Himalaya begynner å vokse|de siste istidene # Over 400, omtrent 300, rundt 180, omtrent 50 og under 3 millioner år siden.`,
  Y: `1 # Jordplatene beveger seg noen [centimeter|meter|kilometer] i året, omtrent så fort som [neglene vokser|en snegl kryper|du går]. # På en million år blir 2 cm i året til 20 km.
2 # Ved midthavsryggen går platene [fra hverandre|mot hverandre], og det blir laget ny [havbunn|fjellkjede|isbre]. # Den yngste havbunnen ligger nærmest ryggen.
3 # Når en havplate møter et kontinent, synker [havplata|kontinentet], fordi den er [tyngst|varmest|yngst]. # Tyngst betyr her at den har størst tetthet.
4 # Mantelen er for det meste [fast|flytende|gass], men så varm at den kan [bevege seg sakte|brenne|fordampe]. # Smeltet stein finnes bare noen steder.
5 # Wegener hadde gode [observasjoner|målinger med GPS], men manglet en [forklaring på hva som flytter platene|kartskisse av Afrika]. # Derfor tok det lang tid før teorien ble godtatt.`,
  P: `1 # Kontinentene flytter seg fortsatt i dag. # Kontinentene flyttet seg før, men ligger i ro nå.
1 # Platene bærer både land og havbunn. # Platene er bare kontinentene, og de flyter på havet.
2 # Mantelen er stort sett fast stein som siger sakte. # Under skorpa er det et hav av flytende lava.
2 # De fleste jordskjelv skjer der plater møtes. # Jordskjelv skjer like ofte overalt.
3 # Havbunnen er mye yngre enn de eldste kontinentene. # Havbunnen er det eldste vi har på jorda.
4 # En teori i naturfag er støttet av mange observasjoner. # En teori er bare noe man gjetter.
5 # Forskere endret mening om platene da det kom nye bevis. # Når forskere endrer mening, betyr det at de ikke kan noe.`,
  I: [{ b: "platekart", n: [1, 4], d: `1 # euras # den eurasiske plata # er plata Norge ligger på
1 # afrik # den afrikanske plata # sprekker opp i øst
1 # stille # stillehavsplata # er den største plata og har mange vulkaner rundt kanten
2 # nordam # den nordamerikanske plata # går helt til midten av Atlanterhavet
2 # soram # den søramerikanske plata # har Andesfjellene i vest
2 # indoaus # den indoaustralske plata # presser India mot Asia
3 # nazca # Nazca-plata # dykker ned under Sør-Amerika
2 # antark # den antarktiske plata # ligger rundt Sydpolen` }, { b: "platermot", n: [2, 5], ei: { vulkan: "kontinent", havplate: "grop skjelv" }, d: `2 # vulkan # vulkanen # blir til når magma stiger opp gjennom kontinentet
2 # grop # dyphavsgropa # er der havplata bøyer seg ned
2 # havplate # havplata # er tyngst og synker
2 # kontinent # kontinentplata # er lettest og blir liggende øverst
3 # skjelv # stedet der det blir jordskjelv # er der platene henger fast og løsner med et rykk` }, { b: "platerfra", n: [2, 4], d: `2 # rygg # midthavsryggen # er en lang fjellkjede på havbunnen
2 # magma # magmaen # fyller sprekken og stivner
2 # havplate # havbunnsplata # er yngst nærmest ryggen
3 # strom # strømmen i mantelen # er varm stein som beveger seg sakte` }, { b: "bevis", n: [2, 5], sp: "Hva heter beviset med spørsmålstegnet?", d: `2 # kyst # kystene som passer sammen # ligner to puslespillbrikker
3 # ung # den yngste havbunnen # ligger ved midthavsryggen
3 # gammel # den eldste havbunnen # ligger lengst fra ryggen` }],
  Q: `1 # Hva var **Pangea**? # et superkontinent der alt land hang sammen # et stort hav på månen|den største jordplata i dag|en vulkan på Island # Navnet betyr «alt land». Det begynte å sprekke opp for rundt 200 millioner år siden. # Pan betyr «alt».
1 # Hvilken plate ligger Norge på? # den eurasiske # den nordamerikanske|den afrikanske|stillehavsplata # Den går fra midten av Atlanterhavet og langt østover i Asia. # Eurasia er Europa og Asia til sammen.
2 # Hvorfor blir Atlanterhavet bredere? # Det blir laget ny havbunn i midten # Bølgene sliter på kystene|Det regner mer enn før|Kontinentene krymper # Magma stiger opp i sprekken mellom platene og stivner. # Hva finner vi midt i Atlanterhavet?
2 # Hvor gammel er trolig havbunnen **600 km øst** for ryggen? # 60 millioner år # 6 millioner år|600 millioner år|20 millioner år # Alderen er lik på begge sider. 600 km vest er den 60 millioner år. # Sammenlign vest og øst på de andre radene. # havbunn
2 # Det er få sterke jordskjelv i Norge. Hvorfor? # Norge ligger langt fra en plategrense # Norge har ikke jordplater|Fjellene holder bakken i ro|Det er for kaldt i Norge # Nærmeste grense er midthavsryggen. Det er likevel mange små skjelv, som de færreste merker. # Hvor skjer de fleste jordskjelvene?
3 # På Svalbard er det funnet 380 millioner år gamle fossiler av trær fra en **tropisk** skog. Hva er den beste forklaringen? # Landet lå mye nærmere ekvator før # Tropiske trær tåler sterk kulde|Noen har fraktet fossilene dit|Sola var mye nærmere jorda # Plata har flyttet seg nordover i flere hundre millioner år. # Hva kan ha flyttet seg?
3 # Hvorfor er det ingen vulkaner i Himalaya, men mange i Andesfjellene? # Ingen plate synker dypt nok til å lage magma der # Himalaya er for høyt|Det er for mye snø i Himalaya|Andesfjellene er eldre # I Himalaya møtes to lette kontinenter. I Andes synker en havplate med vann i seg, og da smelter stein i mantelen. # Hva må til for at stein i mantelen skal smelte?
3 # Hvorfor finner vi ikke havbunn som er mye eldre enn 200 millioner år i de store havene? # Gammel havbunn synker ned i mantelen igjen # Havene var tørre før|Fossilene har spist den opp|Havbunn kan ikke bli gammel # Havbunnen lages ved ryggene og forsvinner i dyphavsgropene, som et rullebånd. # Hva skjer med havplata i en dyphavsgrop?
4 # Hvorfor er **mange ulike** typer bevis bedre enn ett? # Det er lite trolig at alle har samme feil # Da slipper man å måle nøyaktig|Ett bevis er alltid feil|Da blir teorien kortere # Kyster kan ligne ved en tilfeldighet. Men når fossiler, bergarter og havbunn sier det samme, står teorien sterkt. # Kan kystene passe sammen ved en tilfeldighet?
4 # Et belte med dype jordskjelv skråner nedover under et kontinent. Hva forteller det? # En plate er på vei ned i mantelen # Kontinentet er hult|Skorpa er tynnest der|Platene går fra hverandre # Jordskjelvene skjer i plata som synker, så de viser hvor den er. # Hvilken platebevegelse går på skrå nedover?
4 # Kystene passer bedre når man bruker kanten **under vann** enn strandlinjen. Hvorfor? # Den ekte kanten på kontinentet ligger under vann # Vannet har presset kystene sammen|Fossilene ligger bare der|Strandlinjen er tegnet feil på kartet # Havnivået har gått opp og ned, men kanten der det blir dypt, viser hvor kontinentet slutter. # Hva skjer med strandlinjen når havet stiger?
5 # Midt i Stillehavet, langt fra en plategrense, ligger en rekke øyer av vulkaner. Øyene er eldre jo lenger nordvest de ligger. Hva er den beste forklaringen? # Plata glir over et varmt sted i mantelen # Alle vulkanene kom samtidig|Øyene driver på havet|Vinden flytter lavaen # Det varme stedet ligger omtrent i ro, mens plata flytter seg og tar med de gamle vulkanene. Slik ble Hawaii til. # Plata flytter seg, men det varme stedet ligger i ro. Hvor havner de gamle vulkanene?
5 # Magnetiske striper i havbunnen er **like på begge sider** av midthavsryggen. Hvordan støtter det teorien? # Havbunnen ble laget i midten og delt til hver side # Havbunnen ble laget ute ved kysten|Stripene er tegnet av strømmen i havet|Alle bergarter har slike striper # Jordas magnetfelt har snudd mange ganger. Magmaen «husker» retningen fra da den stivnet. # Hvor må bergarten ha vært da den stivnet?
5 # Hva skilte Wegeners idé fra dagens teori? # Han trodde kontinentene pløyde seg gjennom havbunnen # Han trodde jorda var flat|Han trodde kontinentene sto stille|Han trodde alt land var vulkaner # I dag vet vi at land og havbunn sitter fast på de samme platene og flytter seg sammen. # Hva er det som flytter seg i dagens teori?`,
  rask: `Alt land samlet # Pangea # Eurasia|Atlantis|Afrika
Fart på platene # cm per år # m per år|km per år|mm per dag
Norge ligger på # eurasisk plate # afrikansk plate|Nazca-plata|stillehavsplata
Platene går fra hverandre # Island # Himalaya|Andes|Japan
Kontinenter kolliderer # Himalaya # Island|Hawaii|California
Havplate synker # Andes # Himalaya|Island|Alpene
Yngst havbunn # ved ryggen # ved kysten|i gropene|overalt lik
Smeltet stein under bakken # magma # lava|kalk|leire
Kontinentaldrift, 1912 # Wegener # Newton|Darwin|Einstein
Mantelen er mest # fast stein # flytende lava|gass|jern`
});

/* ============================== SENDER OG MOTTAKER ============================== */
/* System # sender # signalet # mottaker # beskjeden */
const SYS = R(`en fjernkontroll # lysdioden i kontrollen # infrarødt lys # sensoren på tv-en
en radiosending # senderen på fjellet # radiobølger # antennen i radioen
en dørklokke uten ledning # knappen ved døra # radiobølger # klokka i gangen
et ekkolodd i en båt # høyttaleren under båten # lyd vi ikke hører # mikrofonen under båten
GPS # satellitten # radiobølger # mobilen
trådløse hodetelefoner # mobilen # radiobølger # hodetelefonene
internett gjennom fiber # laseren i den ene enden # lys # lyssensoren i den andre enden
et alarmsystem med vindussensor # sensoren på vinduet # radiobølger # alarmsentralen i huset`).map(([navn, s, sig, m]) => ({ navn, s, sig, m }));
const sysQ = (r, n) => {
  const x = r.av(SYS), v = r.hel(1, n < 3 ? 3 : 4), a = r.trekk(SYS.filter(y => y !== x), 3);
  if (v === 1) return { type: "valg", sp: `Hva er **senderen** i ${x.navn}?`, svar: stor1(x.s), feil: [stor1(x.m), ...a.slice(0, 2).map(y => stor1(y.s)).filter(y => y !== stor1(x.m))], losning: `${stor1(x.s)} sender ut ${x.sig}. Mottakeren er ${x.m}.`, hint: "Hvor starter signalet?" };
  if (v === 2) return { type: "valg", sp: `Hva er **mottakeren** i ${x.navn}?`, svar: stor1(x.m), feil: [stor1(x.s), ...a.slice(0, 2).map(y => stor1(y.m)).filter(y => y !== stor1(x.s))], losning: `${stor1(x.m)} fanger opp signalet fra ${x.s}.`, hint: "Hvor ender signalet?" };
  if (v === 3) return { type: "rekke", sp: `Følg signalet i **${x.navn}** fra start til slutt.`, svar: [stor1(x.s), stor1(x.sig), stor1(x.m)], losning: `${stor1(x.s)} → ${x.sig} → ${x.m}`, hint: "Sender, signal, mottaker." };
  const l = [x, ...a].slice(0, 3); return { type: "par", sp: "Hvilken mottaker hører til hvilken sender?", par: l.map(y => [stor1(y.s), stor1(y.m)]), losning: l.map(y => `**${stor1(y.navn)}:** ${y.s} → ${y.sig} → ${y.m}`).join("\n") };
};
/* Totallssystemet, biter og ekkolodd */
const bin = (x, k) => x.toString(2).padStart(k, "0");
const bitQ = (r, n) => {
  const v = n < 3 ? r.hel(1, 3) : n === 3 ? r.hel(2, 4) : r.hel(4, 6);
  if (v === 1) { const x = r.hel(1, 7), b = bin(x, 3); return { type: "tall", sp: `Tre biter viser hvert sitt tall: **4**, **2** og **1**. Hvilket tall er **${b}**?`, fig: F.tabell([["4", "2", "1"], [...b]]), svar: x, losning: `${[...b].map((c, i) => +c ? [4, 2, 1][i] : 0).filter(Boolean).join(" + ")} = **${x}**`, hint: "Legg sammen tallene der det står 1." }; }
  if (v === 2) { const k = r.hel(1, n < 3 ? 4 : 8); return { type: "tall", sp: `Én bit kan være 0 eller 1. Hvor mange ulike beskjeder kan du lage med **${k} ${k === 1 ? "bit" : "biter"}**?`, svar: 2 ** k, losning: `Hver bit dobler antallet: ${Array(k).fill("2").join(" · ")} = **${2 ** k}**`, hint: "Med 1 bit er det 2 muligheter, med 2 biter er det 4. Fortsett å doble." }; }
  if (v === 3) { const x = r.hel(1, 7); return { type: "tall", sp: `En sensor måler **${x * 10} ganger** i minuttet. Hvor mange målinger blir det på **${x + 1} minutter**?`, svar: x * 10 * (x + 1), losning: `${x * 10} · ${x + 1} = **${x * 10 * (x + 1)}**`, hint: "Så mange målinger i hvert minutt." }; }
  if (v === 4) { const m = r.av([8, 12, 20, 40]), b = r.av([2, 3, 4, 5, 6]); if (r.sjanse(.45)) { return { type: "sim", sp: `Still inn slik at lyden blir målt med **${2 ** b} trinn** og bruker høyst **${b * m} bit** i alt, men med minst **${Math.max(4, m - 4)} målinger**.`, sim: "digitalisering", start: { m: m === 40 ? 10 : 40, b: b === 2 ? 5 : 2 }, maal: { trinn: 2 ** b, bit: [0, b * m], malinger: [Math.max(4, m - 4), 40] }, riktige: { m, b }, losning: `${b} bit gir 2 · 2 … (${b} ganger) = ${2 ** b} trinn. Antall bit i alt er målinger · bit per måling: ${m} · ${b} = ${m * b}.`, hint: "Finn antall bit først: Hvor mange ganger må du doble for å få riktig antall trinn?" }; } return { type: "tall", sp: `En lyd blir målt **${m} ganger**, og hver måling lagres med **${b} bit**. Hvor mange bit trengs i alt?`, svar: m * b, enhet: "bit", losning: `${m} · ${b} = **${m * b} bit**`, hint: "Hver måling bruker like mange bit." }; }
  if (v === 5) { const d = r.hel(2, 20) * 15, t = 2 * d / 1500; if (r.sjanse(.4)) return { type: "sim", sp: `Ekkoet kom tilbake etter **${tall(t)} sekunder**. Still inn dybden som passer.`, sim: "ekkolodd", start: { d: d > 150 ? 30 : 300 }, maal: { tid: [t - .001, t + .001] }, riktige: { d }, losning: `Lyden går 1500 m/s i vann. På ${tall(t)} s går den ${tall(1500 * t)} m, men det er **fram og tilbake**. Dybden er ${tall(1500 * t)} : 2 = **${d} m**.`, hint: "Lyden går ned og opp igjen." }; return { type: "tall", sp: `Et ekkolodd sender lyd mot bunnen. Ekkoet kommer etter **${tall(t)} s**. Lyden går **1500 m/s** i vann. Hvor **dypt** er det?`, svar: d, enhet: "m", losning: `Hele veien: 1500 · ${tall(t)} = ${tall(1500 * t)} m. Lyden har gått ned **og** opp: ${tall(1500 * t)} : 2 = **${d} m**`, hint: "Finn hele veien lyden har gått. Hvor stor del av den er dybden?", hvis: { [String(2 * d)]: "Det er hele veien, ned og opp igjen. Dybden er halvparten." } }; }
  const s = r.av([3000, 6000, 30000, 60000, 150000, 300000]); return { type: "tall", sp: `Radiobølger går omtrent **300 000 km i sekundet**. Hvor mange sekunder bruker signalet på **${tall(s)} km**?`, svar: s / 300000, enhet: "s", losning: `${tall(s)} : 300 000 = **${tall(s / 300000)} s**`, hint: "tid = strekning : fart" };
};
/* Program for en sensor: hva skjer når? */
const progQ = (r, n) => { const g = r.hel(15, 25), l = r.hel(2, 8) * 10, k = r.av([{ sp: `En vifte styres av denne regelen:\n\n**HVIS temperaturen er over ${g} °C, slå på vifta. ELLERS slå den av.**`, v: x => x > g, tall: () => r.av([g - r.hel(1, 5), g, g + r.hel(1, 6)]), e: "°C", hva: "Temperaturen er", paa: "Vifta går", av: "Vifta er av", los: "over", gr: g }, { sp: `Et gatelys styres av denne regelen:\n\n**HVIS lyset er under ${l} %, slå på lampa. ELLERS slå den av.**`, v: x => x < l, tall: () => r.av([l - r.hel(1, 9), l, l + r.hel(1, 15)]), e: "%", hva: "Lyset er", paa: "Lampa lyser", av: "Lampa er av", los: "under", gr: l }]), x = k.tall(); return { type: "valg", sp: `${k.sp}\n\n${k.hva} **${x} ${k.e}**. Hva skjer?`, valg: [k.paa, k.av], svar: k.v(x) ? k.paa : k.av, losning: `${x} er ${k.v(x) ? "" : "**ikke** "}${k.los} ${k.gr}, så ${liten1(k.v(x) ? k.paa : k.av)}.${x === k.gr ? ` Legg merke til at ${k.gr} ikke er ${k.los} ${k.gr}. Slike grensetilfeller er en vanlig kilde til feil i programmer.` : ""}`, hint: `Er tallet ${k.los} grensen, eller ikke?` }; };
Object.assign(FIG, {
  ldr: () => F.krets({ serie: ["ldr", "lysdiode"], spenning: 6, strom: true }), senstab: () => F.tabell([["Klokka", "Lys fra sensoren", "Lampa"], ["12", "95 %", "av"], ["17", "42 %", "av"], ["18", "28 %", "på"], ["22", "3 %", "på"]]),
  bitTab: () => F.tabell([["Bokstav", "Kode"], ["A", "00"], ["R", "01"], ["S", "10"], ["T", "11"]])
});
lag({
  id: "nf8-teknologi", kap: "Teknologi", navn: "Sender og mottaker", ikon: "📡", om: "Hvordan signaler går gjennom luft, vann og kabler, og hvordan maskiner sanser.",
  forklar: () => [
    { t: "Du trykker «send», og et sekund etter piper mobilen til en venn i en annen by. Beskjeden har vært innom lufta, en mast, en sentral og kabler med lys. Alle slike systemer har de samme delene: en **sender**, et **signal** og en **mottaker**." },
    { t: "Senderen gjør beskjeden om til et signal som kan reise. Mottakeren fanger signalet og gjør det om til noe vi forstår. Følg en radiosending fra studio til øret.", f: F.bilde("radio", { utforsk: true }) },
    { t: "Signalet kan være **radiobølger** (mobil, trådløst nett, GPS), **lys** (fiber, fjernkontroll), **lyd** (ekkolodd) eller **strøm** i en ledning. Radiobølger og lys er samme slags bølger og går 300 000 km i sekundet i lufta. En vanlig misforståelse er at radio er lyd som flyr gjennom lufta. Lyden blir først til i høyttaleren!" },
    { t: "Slik kommer en melding fram mellom to mobiler. Er det sant at mobilene snakker rett med hverandre?", f: F.bilde("mobilnett", { utforsk: true }) },
    { t: "Datamaskiner forstår bare to tegn: 0 og 1. Ett slikt tegn heter en **bit**. Lyd og bilder er jevne, *analoge* signaler. De blir målt mange ganger og rundet av til trinn. Da er signalet **digitalt**. Prøv å øke antall målinger og antall bit. Når ligner det digitale signalet mest på det ekte, og hva koster det?", f: F.sim("digitalisering", { m: 10, b: 2 }) },
    { t: "Hvorfor digitalt? Et analogt signal får støy på veien, og den kan ikke fjernes. Et digitalt signal trenger bare å skille mellom 0 og 1. Er det litt støy, ser mottakeren likevel hva det skulle vært, og kopien blir helt lik." },
    { t: "En **sensor** er en mottaker som gjør noe i omgivelsene om til et elektrisk signal. Hvilke av disse har du i mobilen din?", f: F.bilde("sensor", { utforsk: true }) },
    { t: "Her er en enkel mottaker som kan bygges med batteri i naturfagrommet. De to små pilene inn er lys som treffer en **lysfølsom motstand** (LDR). I mørket slipper den lite strøm gjennom. Når lyset treffer, går det mer strøm, og lysdioden lyser. Pilene ut fra den er lyset den sender. En lommelykt er senderen, og kretsen er mottakeren!", f: FIG.ldr() },
    { t: "En robot bruker alt sammen: Sensorene **sanser**, prosessoren **bestemmer** etter et program, og motorene **gjør**. Finn delene.\n\n**Husk:** Sender → signal → mottaker. Digitale signaler er 0 og 1. Sensorer gjør omgivelsene om til tall som et program kan bruke.", f: F.bilde("robot", { utforsk: true }) }
  ],
  V: { Q: 3, I: 2 }, X: [[1.8, 1, 5, sysQ], [2.4, 1, 5, bitQ], [1.1, 2, 5, progQ]],
  S: [{ n: [1, 4], sp: "Er dette mest en **sender** eller en **mottaker**?", k: ["Sender", "Mottaker"], hint: "Går signalet ut fra den, eller inn i den?", t: `0 # en høyttaler
0 # en radiomast på et fjell
0 # lysdioden i en fjernkontroll
0 # en GPS-satellitt
0 # et fyrtårn
1 # en mikrofon
1 # en parabolantenne på et hus
1 # en lyssensor
1 # et kamera
1 # øret ditt
1 # en røykvarsler som kjenner etter røyk # Den er også en sender når den piper.` }, { n: [2, 5], sp: "Er dette analogt eller digitalt?", k: ["Analogt", "Digitalt"], hint: "Kan det ha alle verdier, eller bare bestemte trinn?", t: `0 # lydbølgen fra en gitar
0 # viserne på en klokke som glir jevnt
0 # væsken i et gammeldags termometer
0 # rillene i en vinylplate
1 # en lydfil på mobilen
1 # et bilde satt sammen av piksler
1 # tallene på en digital vekt
1 # en melding skrevet med nuller og enere` }],
  B: `1 # sender # gjør beskjeden om til et signal og sender det ut
1 # mottaker # fanger opp signalet og gjør det om til noe nyttig
1 # sensor # merker noe i omgivelsene og gjør det om til et elektrisk signal
2 # antenne # sender ut eller fanger opp radiobølger
2 # bit # én enkelt 0 eller 1
2 # digitalt signal # bare bestemte verdier, skrevet med 0 og 1
2 # analogt signal # endrer seg jevnt og kan ha alle verdier
3 # støy # forstyrrelser som blander seg inn i signalet
3 # sampling # å måle et signal mange ganger i sekundet
3 # fiber # tynn glasstråd som leder lys
4 # kryptering # beskjeden blir kodet, så bare mottakeren kan lese den
4 # prosessor # følger programmet og bestemmer hva som skal skje`,
  K: `1 # Slik kommer en radiosending fram. # Mikrofonen gjør lyd til strøm|Senderen lager radiobølger|Bølgene går gjennom lufta|Antennen fanger bølgene|Høyttaleren lager lyd # Lyden blir laget på nytt hos deg.
2 # Slik når en melding fram. # Du trykker send|Mobilen sender radiobølger til en mast|Lys i en fiberkabel frakter meldingen videre|En mast nær mottakeren sender radiobølger|Den andre mobilen viser teksten # Mobilene snakker ikke rett med hverandre.
3 # En automatisk dør åpner seg. # Sensoren merker at noen kommer|Signalet går til styringen|Programmet sjekker regelen|Motoren får strøm|Døra går opp # Sanse, bestemme, gjøre.
4 # Slik blir sang til en fil. # Mikrofonen gir et analogt signal|Signalet måles mange tusen ganger i sekundet|Hver måling rundes av til et trinn|Trinnet skrives med nuller og enere|Bitene lagres i en fil # Jo flere målinger og trinn, jo større fil og bedre lyd.
5 # Sorter etter hvor lang tid signalet bruker på 300 km, **kortest** først. # radiobølger i lufta|lys i en glassfiber|lyd i vann|lyd i luft # Lys i glass går omtrent to tredeler så fort som i luft. Lyd går 1500 m/s i vann og 340 m/s i luft.`,
  Y: `1 # En mikrofon gjør [lyd|lys|varme] om til [et elektrisk signal|radiobølger|tekst]. En høyttaler gjør det motsatte. # Derfor er de to nesten like på innsiden.
2 # Trådløst nett bruker [radiobølger|lydbølger|vannbølger]. En fiberkabel bruker [lys|lyd|strøm]. # Begge går svært fort.
3 # Et digitalt signal tåler [støy|kulde|mørke] godt, fordi mottakeren bare må skille mellom [0 og 1|høyt og lavt volum|rødt og grønt]. # Derfor blir kopier like gode som originalen.
4 # En lysfølsom motstand slipper gjennom [mer|mindre] strøm når det er lyst, fordi motstanden blir [mindre|større]. # Da kan kretsen merke forskjell på dag og natt.`,
  P: `1 # En mobil er både sender og mottaker. # En mobil er bare en mottaker.
1 # Radiobølger er usynlige og går med lysets fart. # Radiobølger er lyd som går gjennom lufta.
2 # GPS-satellittene sender signaler, og mobilen regner ut stedet selv. # GPS-satellittene ser hvor du er og forteller det til mobilen.
2 # Mobilen snakker med en mast, ikke rett med den andre mobilen. # To mobiler sender meldinger rett til hverandre.
3 # Flere målinger i sekundet gir en likere kopi av lyden. # Digital lyd er alltid helt lik den ekte lyden.
4 # En robot gjør det programmet sier, også når programmet har feil. # En robot forstår hva vi egentlig mener.
5 # En sensor har alltid litt usikkerhet i målingene. # Digitale målinger er alltid helt nøyaktige.`,
  I: [{ b: "radio", n: [1, 4], d: `1 # studio # mikrofonen # gjør lyd om til et elektrisk signal
1 # sender # senderen # sender signalet ut med radiobølger
1 # mottaker # radioen # fanger bølgene og lager lyd igjen
2 # bolger # radiobølgene # går med lysets fart` }, { b: "robot", n: [1, 5], d: `1 # batteri # batteriet # gir energi til alle delene
1 # motor # motoren # får hjulene til å gå rundt
2 # avstand # avstandssensoren # sender ut lyd og måler tiden til ekkoet
2 # prosessor # prosessoren # følger programmet og bestemmer
2 # linje # linjesensoren # ser forskjell på lyst og mørkt gulv
2 # mik # mikrofonen # fanger opp lyd
3 # arm # gripearmen # har små motorer som åpner og lukker kloa` }, { b: "mobilnett", n: [2, 5], ei: { celle: "fiber" }, d: `2 # base # basestasjonen # fanger signalene fra mobilene i området
2 # fiber # fiberkabelen # frakter signalet videre som lys
2 # sentral # sentralen # finner ut hvor meldingen skal
2 # til # mobilen som får meldingen # gjør radiobølgene om til tekst, lyd og bilde
3 # celle # cellen # er området én basestasjon dekker` }, { b: "gps", n: [2, 5], d: `2 # satellitt # satellitten # sender hele tiden ut tid og sted
2 # signal # radiosignalet # bruker litt tid på veien, og den tiden gir avstanden
2 # mottaker # mottakeren # regner ut stedet sitt av signaler fra flere satellitter
3 # avstand # sirkelen med samme avstand # viser alle stedene som er like langt fra satellitten` }],
  Q: `1 # Hva har alle systemer for å sende beskjeder til felles? # sender, signal og mottaker # skjerm, tastatur og mus|batteri, ledning og bryter|satellitt, mast og kabel # Signalet kan være lyd, lys, strøm eller radiobølger. # Hvem lager beskjeden, hvordan reiser den, og hvem får den?
1 # Når du snakker med en venn ansikt til ansikt, hva er **mottakeren**? # øret til vennen # munnen din|lufta|stemmen din # Stemmen er senderen, og lydbølgene er signalet. # Hvor ender lyden?
2 # Hvorfor må fjernkontrollen pekes mot tv-en, mens trådløst nett virker gjennom vegger? # Infrarødt lys stoppes av vegger, radiobølger gjør det mindre # Fjernkontrollen har for lite batteri|Nettet går gjennom ledninger i veggen|Tv-en kan bare se framover # Lys og radiobølger er samme slags bølger, men med ulik bølgelengde. # Hva slags signal bruker hver av dem?
2 # Med koden i tabellen: Hva betyr **10 11 00 01**? # STAR # ARTS|RATS|TARS # 10 = S, 11 = T, 00 = A og 01 = R. # Slå opp to og to sifre. # bitTab
2 # Hvor mange bit trengs for å skrive et ord på **fem** bokstaver med koden i tabellen? # 10 # 5|2|25 # Hver bokstav bruker 2 bit: 5 · 2 = 10. # Hvor mange sifre har hver bokstav? # bitTab
3 # Omtrent ved hvilken grense slår lampa seg på? # et sted mellom 28 og 42 % # nøyaktig 50 %|under 3 %|over 95 % # Ved 42 % er den av, og ved 28 % er den på. Grensen ligger et sted imellom, men vi vet ikke nøyaktig hvor. # Når skifter lampa fra av til på? # senstab
3 # Hvorfor må mobilen ha signaler fra **flere** satellitter for å finne ut hvor den er? # Én avstand passer med mange steder # Én satellitt har for lite strøm|Satellittene må stemme over svaret|Den første er alltid feil # Hver avstand gir en hel sirkel av mulige steder. Der sirklene møtes, er du. Den fjerde brukes til å få tiden helt riktig. # Hvor mange steder er 20 000 km fra én satellitt?
3 # Hva skjer hvis en lyd bare blir målt noen få ganger i sekundet? # Den digitale kopien mangler raske endringer # Lyden blir høyere|Lyden får flere trinn|Filen blir større # De lyse tonene svinger for fort til å bli med. # Hva kan skje mellom to målinger?
4 # Hvorfor er en digital kopi av en kopi like god som originalen, mens analoge kopier blir dårligere? # Nullene og enerne kan leses helt riktig hver gang # Digitale filer veier ingenting|Digitale filer blir lagret to ganger|Analoge signaler går saktere # Litt støy endrer ikke om det er 0 eller 1. I et analogt signal blir støyen med i neste kopi. # Hva skjer med litt støy i hvert av tilfellene?
4 # En automatisk lampe blinker av og på når det er skumring. Hva er den beste løsningen i programmet? # Slå på ved 30 % og av ved 40 % # Slå på ved 30 % og av ved 30 %|Bytte til en sterkere lampe|Fjerne sensoren helt # Med litt avstand mellom grensene vil små endringer i lyset ikke slå lampa av og på hele tiden. # Hva skjer når lyset svinger rundt én enkelt grense?
4 # Du bygger en alarm som piper når noen løfter opp en veske. Hvilken sensor passer best? # trykksensor under veska # temperatursensor i rommet|lydsensor ved døra|fuktsensor i veska # Når veska løftes, forsvinner trykket. # Hva endrer seg under veska når den blir løftet?
4 # Kretsen skal slå på en lampe når det blir **mørkt**, men den slår på når det er lyst. Hva kan du gjøre i programmet? # snu regelen fra over til under grensen # kjøpe en ny lampe|lese av sensoren sjeldnere|slå av strømmen # Sensoren virker, men betingelsen er feil vei. # Er det sensoren eller regelen som er feil?
5 # En robot på en annen planet får beskjeder fra jorda med radiobølger som bruker 10 minutter. Hvorfor må den kunne bestemme noe selv? # Et svar fra jorda kommer først etter 20 minutter # Radiobølger virker ikke i verdensrommet|Roboten har ikke mottaker|Jorda har ikke sterke nok sendere # Ser den et hull foran seg, må den stoppe før noen på jorda rekker å svare. # Hvor lang tid tar det fram og tilbake?
5 # Alt som er koblet til nettet, kan sende data om deg. Hvilket spørsmål er teknisk, og ikke et spørsmål om verdier? # Hvor ofte sender klokka fra seg posisjonen? # Er det riktig at andre får vite hvor jeg er?|Bør barn ha mobil?|Hvor viktig er privatliv? # De andre må vi diskutere. Men gode svar på dem krever at vi vet hva teknologien faktisk gjør. # Hvilket av dem kan måles?
5 # Et ekkolodd viser 40 m, men blyloddet sier 44 m. Farten til lyden i det kalde vannet er litt lavere enn ekkoloddet regner med. Forklarer det feilen? # Nei, da ville ekkoloddet vist for mye # Ja, for da kommer ekkoet for tidlig|Ja, kaldt vann gir alltid for lite|Det går ikke an å si noe om det # Lavere fart gir lengre tid, og ekkoloddet tror da at det er **dypere** enn det er. Feilen må komme av noe annet, for eksempel en fiskestim. # Kommer ekkoet tidligere eller senere når lyden går saktere?`,
  rask: `Sender ut signalet # sender # mottaker|støy|skjerm
Fanger signalet # mottaker # sender|støy|batteri
Én 0 eller 1 # bit # volt|piksel|trinn
Lyd til strøm # mikrofon # høyttaler|lampe|motor
Strøm til lyd # høyttaler # mikrofon|kamera|sensor
Fiber bruker # lys # lyd|strøm|vann
GPS bruker # radiobølger # lyd|ledninger|varme
3 biter gir # 8 muligheter # 3 muligheter|6 muligheter|9 muligheter
101 er tallet # 5 # 3|4|101
Forstyrrelser i signalet # støy # bit|trinn|kode`
});

}
