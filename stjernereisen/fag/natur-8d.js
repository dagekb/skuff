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
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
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
  const v = n < 3 ? r.hel(1, 2) : r.hel(1, 5);
  if (v === 1) { const f = r.hel(2, 12), t = r.av([5, 10, 20, 30, 60]), s = f * t; const m = n < 2 ? 1 : r.hel(1, 3); return m === 1 ? { type: "tall", sp: `En syklist kjører **${s} m** på **${t} s**. Hva er gjennomsnittsfarten?`, svar: f, enhet: "m/s", losning: `fart = strekning : tid = ${s} : ${t} = **${f} m/s**`, hint: "Hvor mange meter blir det på ett sekund?" } : m === 2 ? { type: "tall", sp: `En løper holder **${f} m/s** i **${t} s**. Hvor langt kommer løperen?`, svar: s, enhet: "m", losning: `strekning = fart · tid = ${f} · ${t} = **${s} m**`, hint: "Så mange meter hvert sekund, i så mange sekunder." } : { type: "tall", sp: `En hund løper **${s} m** med farten **${f} m/s**. Hvor lang tid bruker den?`, svar: t, enhet: "s", losning: `tid = strekning : fart = ${s} : ${f} = **${t} s**`, hint: "Hvor mange ganger går farten opp i strekningen?" }; }
  if (v === 2) { const k = r.av([18, 36, 54, 72, 90, 108]); return r.sjanse(.5) ? { type: "tall", sp: `Hva er **${k} km/t** i meter per sekund?`, svar: k / 3.6, enhet: "m/s", losning: `Det er 3600 sekunder i en time og 1000 meter i en kilometer. Derfor deler vi på 3,6: ${k} : 3,6 = **${tall(runde(k / 3.6, 1))} m/s**`, hint: "Del på 3,6." } : { type: "tall", sp: `Hva er **${tall(runde(k / 3.6, 1))} m/s** i kilometer i timen?`, svar: k, enhet: "km/t", losning: `Vi ganger med 3,6: ${tall(runde(k / 3.6, 1))} · 3,6 = **${k} km/t**`, hint: "Gang med 3,6." }; }
  if (v === 3) { const a = r.hel(3, 8), b = a - r.hel(1, 2), o = SIM.kapplop.verdi({ a, b }); return { type: "sim", sp: `Den blå løper med **${b} m/s**. Still inn farten til den **røde**, så den bruker mellom **${tall(runde(60 / a - .4, 1))} og ${tall(runde(60 / a + .4, 1))} sekunder** på 60 meter.`, sim: "kapplop", start: { a: a > 5 ? 2 : 10, b }, vis: ["a"], maal: { tida: [runde(60 / a - .4, 1), runde(60 / a + .4, 1)] }, riktige: { a }, losning: `tid = strekning : fart. 60 m : ${a} m/s = **${tall(runde(60 / a, 1))} s**`, hint: "60 meter delt på farten gir tiden." }; }
  if (v === 4) { const f1 = r.hel(2, 6), t1 = r.hel(2, 5), f2 = r.hel(1, 5), t2 = r.hel(2, 6), p = r.hel(1, 3), s1 = f1 * t1, T = t1 + p + t2, S2 = s1 + f2 * t2, f = F.fartsgraf({ slag: "s", punkter: [[0, 0], [t1, s1], [t1 + p, s1], [T, S2]] }), w = r.hel(1, 3); return w === 1 ? { type: "tall", sp: "Grafen viser hvor langt en person har gått. Hvor lenge sto personen **stille**?", fig: f, svar: p, enhet: "s", losning: `Grafen er flat fra ${t1} s til ${t1 + p} s. Da endrer ikke strekningen seg: **${p} s** pause.`, hint: "Når personen står stille, blir ikke strekningen større." } : w === 2 ? { type: "tall", sp: `Grafen viser hvor langt en person har gått. Hva var farten de første **${t1} sekundene**?`, fig: f, svar: f1, enhet: "m/s", losning: `På ${t1} s kom personen ${s1} m. ${s1} : ${t1} = **${f1} m/s**`, hint: "Les av hvor langt personen kom, og del på tiden." } : { type: "tall", sp: `Grafen viser hvor langt en person har gått. Hva var **gjennomsnittsfarten** for hele turen? Rund av til én desimal.`, fig: f, svar: runde(S2 / T, 1), tol: .051, enhet: "m/s", losning: `Hele strekningen delt på hele tiden, også pausen: ${S2} m : ${T} s ≈ **${tall(runde(S2 / T, 1))} m/s**`, hint: "Bruk den siste verdien på grafen, og ta med pausen i tiden." }; }
  const u = r.av(["torr", "vaat", "is"]), km = r.av([30, 40, 50, 60, 80]), tr = r.av([1, 1.5, 2]), o = SIM.bremselengde.verdi({ v: km, tr, u }), N = { torr: "tørr asfalt", vaat: "våt asfalt", is: "is" }[u]; return { type: "tall", sp: `En bil kjører i **${km} km/t** (${tall(runde(km / 3.6, 1))} m/s) på ${N}. Føreren bruker **${tall(tr)} s** på å reagere, og bremselengden er **${Math.round(o.brems)} m**. Hva blir **stopplengden**? Rund av til hele meter.`, svar: Math.round(km / 3.6 * tr + Math.round(o.brems)), tol: 1.1, enhet: "m", losning: `Reaksjonslengde: ${tall(runde(km / 3.6, 1))} · ${tall(tr)} ≈ ${Math.round(km / 3.6 * tr)} m. I den tiden har bilen full fart.\n${Math.round(km / 3.6 * tr)} + ${Math.round(o.brems)} ≈ **${Math.round(km / 3.6 * tr + Math.round(o.brems))} m**`, hint: "Hvor langt ruller bilen mens føreren reagerer? Legg til bremselengden." };
};
const kraftQ = (r, n) => {
  const v = n < 3 ? r.hel(1, 3) : r.hel(2, 6);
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
5 # En bil må bremse brått for en ball. # Føreren ser ballen|Hjernen sender signal til foten|Bilen ruller videre med full fart|Bremsene virker, og farten minker|Bilen står stille # Reaksjonslengden kommer før bremsene i det hele tatt begynner å virke.`,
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

}
