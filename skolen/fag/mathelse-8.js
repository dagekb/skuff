/* Skolen: mat og helse, 8. trinn, del 1: planlegging, trygg mat, redskaper, varme, deiger og smak. Formatet står i OPPSKRIFT.md, og planen i plan/mathelse-8.js. */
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

/* ============================== 1. PLANLEGGE ET MÅLTID ============================== */
/* Retter: navn, arbeid (min), varme eller venting som går av seg selv (min), hvile (min), figur */
const RETTER = [["kyllinglår i langpanne", 15, 50, 5, "r:ovnsgronnsaker"], ["lasagne", 35, 40, 10, "r:lasagne"], ["ovnsbakt laks", 10, 15, 0, "r:laks"], ["linsegryte (dal)", 10, 25, 0, "r:dal"], ["ovnsbakte grønnsaker", 15, 35, 0, "r:ovnsgronnsaker"], ["gryterett", 25, 60, 0, "r:gryterett"], ["fiskesuppe", 20, 20, 0, "r:fiskesuppe"], ["pizza med heving", 25, 70, 5, "r:pizza"], ["bønnegryte (chili sin carne)", 15, 30, 0, "r:chili"], ["grønnsakssuppe", 15, 20, 0, "r:suppe"], ["shakshuka", 15, 20, 0, "r:shakshuka"], ["fårikål", 20, 150, 0, "r:farikal"]];
const TIDER = [1020, 1035, 1050, 1065, 1080, 1110, 1140];
const planQ = (r, n) => {
  const [navn, a, v, h, f] = r.av(n < 3 ? RETTER.filter(x => !/heving|fårikål/.test(x[0])) : RETTER), T0 = r.av(TIDER), fig = () => figur(f);
  if (n < 3) return { type: "klokke", sp: `Maten skal stå på bordet klokka ${kl(T0)}. **${stor1(navn)}** trenger ${v} minutter ${/laks|lasagne|grønnsaker|kylling/.test(navn) ? "i ovnen" : "på komfyren"}${h ? ` og ${h} minutter hvile etterpå` : ""}. Når må varmen senest være i gang? Still klokka.`, svar: [Math.floor((T0 - v - h) / 60), (T0 - v - h) % 60], steg: 5, fig: fig(), losning: `Regn bakover fra ${kl(T0)}. ${h ? `Først hvilen: ${kl(T0)} − ${h} min = ${kl(T0 - h)}. Så varmen: ${kl(T0 - h)} − ${v} min` : `${kl(T0)} − ${v} min`} = **${kl(T0 - v - h)}**.`, hint: "Begynn med serveringen og gå bakover." };
  const s = T0 - a - v - h;
  return { type: "valg", sp: `**${stor1(navn)}:** ${a} min forarbeid, ${v} min varme eller venting${h ? ` og ${h} min hvile` : ""}. Maten skal på bordet klokka ${kl(T0)}. Når må du **senest** begynne?`, svar: "Kl. " + kl(s), feil: [...new Set([s + a, T0 - a, s + h + (h ? 0 : 5), s - 30, s + 30, s + v].filter(x => x !== s && x < T0).map(x => "Kl. " + kl(x)))].slice(0, 4), hvis: { ["Kl. " + kl(s + a)]: "Da rekker du ikke forarbeidet. Det må også med.", ["Kl. " + kl(s + v)]: "Du har glemt tiden maten er i varmen." }, fig: fig(), losning: `${a} + ${v}${h ? ` + ${h}` : ""} = ${a + v + h} minutter til sammen. ${kl(T0)} − ${a + v + h} min = **${kl(s)}**. Legg gjerne på 10 minutter ekstra, så har du noe å gå på.`, hint: "Legg sammen alt som tar tid, og trekk fra klokkeslettet." };
};
// To ting samtidig: den passive tiden kan brukes til noe annet
const PASSIV = [["Grytebrødet hever", 60], ["Potetene koker", 20], ["Lasagnen står i ovnen", 40], ["Kyllinglårene steker i ovnen", 50], ["Risen koker under lokk", 20], ["Linsegryta småkoker", 25], ["Pannekakerøra sveller", 30], ["Rotgrønnsakene baker i ovnen", 35]];
const AKTIV = [["lage en salat", 10], ["dekke bordet", 5], ["vaske opp det du har brukt", 10], ["røre en dressing", 5], ["rive ost", 5], ["skrelle og kutte frukt til dessert", 10], ["rydde benken", 5], ["steke grønnsaker i panna", 10]];
const samtidigQ = (r, n) => {
  const [p, pt] = r.av(PASSIV), l = r.trekk(AKTIV, n < 4 ? 2 : 3), sum = l.reduce((a, x) => a + x[1], 0);
  if (n > 3 && r.sjanse(.5)) return { type: "tall", sp: `${p} i ${pt} minutter. Mens det skjer, skal du ${og(l.map(x => `${x[0]} (${x[1]} min)`))}. Hvor lang tid går det fra ${liten1(p.split(" ")[0])} er i gang, til **alt** er gjort?`, svar: Math.max(pt, sum), enhet: "min", hvis: { [tall(pt + sum)]: "Du har lagt sammen alt. Men de små oppgavene gjøres mens maten passer seg selv." }, losning: `De små oppgavene tar ${l.map(x => x[1]).join(" + ")} = ${sum} min. ${sum <= pt ? `Det er ikke mer enn ${pt} min, så du rekker alt mens maten passer seg selv. Svaret er ${pt} min.` : `Det er mer enn ${pt} min, så du må arbeide litt videre. Svaret er ${sum} min.`}`, hint: "Det som skjer samtidig, skal ikke legges sammen." };
  return { type: "tall", sp: `${p} i ${pt} minutter. Du bruker ventetiden til å ${og(l.map(x => `${x[0]} (${x[1]} min)`))}. Hvor mange minutter har du **igjen** når det er gjort?`, svar: pt - sum, enhet: "min", losning: `Arbeidet tar ${l.map(x => x[1]).join(" + ")} = ${sum} min. ${pt} − ${sum} = **${pt - sum} min** igjen.`, hint: "Legg sammen arbeidet først." };
};
samtidigQ.ok = (r, n) => { for (let i = 0; i < 40; i++) { const o = samtidigQ(r, n); if (o.svar > 0) return o; } return samtidigQ(r, 3); };
// Finn feilen i planen: en rett begynner for sent
const PLANRETT = [["Ris", 20], ["Poteter", 25], ["Laks i ovn", 15], ["Kyllinglår", 50], ["Ovnsgrønnsaker", 35], ["Salat", 10], ["Linsegryte", 35], ["Brokkoli", 5], ["Yoghurtsaus", 5], ["Couscous", 10], ["Kjøttkaker i saus", 30], ["Gulrøtter", 10]];
const feilplanQ = (r, n) => {
  const T0 = r.av(TIDER), l = r.trekk(PLANRETT, n < 5 ? 3 : 4), i = r.hel(0, l.length - 1), d = r.av([5, 10, 15].filter(x => x <= l[i][1])), rader = l.map(([navn, m], j) => [navn, m, T0 - m + (j === i ? d : -r.av([0, 0, 5]))]);
  return { type: "valg", sp: `Alt skal være ferdig klokka ${kl(T0)}. Hvilken rett blir **for sen**?`, fig: F.tabell([["Rett", "Tid", "Starter kl."], ...rader.map(([a, b, c]) => [a, `${b} min`, kl(c)])]), svar: l[i][0], feil: l.filter((_, j) => j !== i).map(x => x[0]), losning: `${rader.map(([a, b, c]) => `${a}: ${kl(c)} + ${b} min = ${kl(c + b)}`).join("\n")}\n**${l[i][0]}** blir ferdig ${d} minutter for sent.`, hint: "Regn ut når hver rett er ferdig: start pluss tid." };
};
const planSim = (r, n) => ({ type: "sim", sp: r.av(["Middagen er klokka fem. Still inn når du begynner med hver rett, så **alt** er ferdig like før klokka 17.", "Potetene trenger 35 minutter, laksen 20 og salaten 15. Still inn planen så alle tre blir klare til klokka 17.", "Denne planen gir kald laks og rå poteter. Rett den, så alt er ferdig samtidig."]), sim: "arbeidsplan", start: { potet: r.av([15, 20, 25]), fisk: r.av([40, 45, 50, 55]), salat: r.av([5, 30, 40, 50]) }, maal: { passer: [3, 3] }, riktige: { potet: 35, fisk: 20, salat: 15 }, losning: "Regn bakover fra klokka 17: Potetene begynner 35 minutter før (16.25), laksen 20 minutter før (16.40) og salaten 15 minutter før (16.45). Det som tar lengst tid, begynner først.", hint: "Hver rett må begynne like lenge før klokka 17 som den bruker på å bli ferdig." });
const handleQ = (r, n) => {
  const V = [["havregryn", 200, "g", 50], ["kikerter", 400, "g", 100], ["laksefilet", 600, "g", 150], ["pasta", 400, "g", 100], ["røde linser", 320, "g", 80], ["poteter", 800, "g", 200], ["melk", 8, "dl", 2], ["hermetiske tomater", 800, "g", 200], ["gulrøtter", 600, "g", 150], ["yoghurt", 4, "dl", 1]], [navn, m, e, per] = r.av(V), p = r.av(n < 3 ? [2, 6, 8] : [3, 5, 6, 7, 9, 10]), har = n > 3 ? r.av([1, 2]) * per : 0;
  return { type: "tall", sp: `Oppskriften er til 4 og bruker ${tall(m)} ${e} ${navn}. Dere blir **${p}**.${har ? ` Du har ${tall(har)} ${e} fra før.` : ""} Hvor mye må du kjøpe?`, svar: per * p - har, enhet: e, ...(har ? { hvis: { [tall(per * p)]: "Riktig mengde til alle, men du har noe fra før. Trekk det fra." } } : {}), losning: `Til én person: ${tall(m)} : 4 = ${tall(per)} ${e}. Til ${p}: ${tall(per)} · ${p} = ${tall(per * p)} ${e}.${har ? ` Du har ${tall(har)} ${e}: ${tall(per * p)} − ${tall(har)} = ${tall(per * p - har)} ${e}.` : ""}`, hint: "Finn først ut hvor mye én person trenger." };
};
lag({
  id: "mh8-planlegge", kap: "Kjøkkenet som arbeidsplass", navn: "Planlegg et måltid", ikon: "🕔", om: "Regn bakover fra serveringen, og bruk ventetiden.",
  forklar: () => [
    { t: "Pastaen er klar og damper i dørslaget. Sausen er ikke begynt. Når sausen endelig er ferdig, er pastaen kald og klistrete.\n\nNesten alle som begynner å lage mat, møter det samme problemet: Hver rett går fint, men ikke **samtidig**. Kokker løser det med en plan.", f: rad([[F.rett("pasta"), "ferdig 16.40"], [F.redskap("kasserolle", { b: 110 }), "ferdig 17.10"]], 150) },
    { t: "**Les hele oppskriften først**, helst dagen før. Se etter skjult tid: «la deigen heve», «la røra svelle», «romtemperert smør», «mariner i to timer», «la kjøttet hvile».\n\n**Aktiv tid** er når du må gjøre noe. **Passiv tid** er når maten passer seg selv.", f: F.tabell([["Brød", "Tid", "Slag"], ["Elte deigen", "15 min", "aktiv"], ["Heving", "60 min", "passiv"], ["Forme", "5 min", "aktiv"], ["Etterheving", "30 min", "passiv"], ["Steking", "40 min", "passiv"]]) },
    { t: "Så regner du **bakover**. Skriv ned når maten skal på bordet, og trekk fra tiden hver rett bruker. Det som tar lengst tid, begynner først. Trykk på planen og se når hver ting starter.", f: F.bilde("rekkefolge", { utforsk: true }) },
    { t: "Prøv selv. Potetene trenger 35 minutter, laksen 20 og salaten 15. Dra i gliderne til alle tre er ferdige like før klokka 17. Hva skjer med laksen hvis du begynner med alt på en gang?", f: F.sim("arbeidsplan", { potet: 60, fisk: 60, salat: 60 }) },
    { t: "Kokker sier *mise en place*. Det er fransk og betyr «satt på plass»: **Alt er vasket, veid og kuttet før plata blir varm.**\n\nHvorfor? Når løken freser, har du et par minutter på deg. Da rekker du ikke å lete etter boksåpneren.", f: rad([[F.redskap("kjokkenvekt"), "veid"], [F.redskap("skjaerefjol"), "kuttet"], [F.redskap("malesett"), "målt"]], 105) },
    { t: "Bruk den passive tiden. Mens kyllingen står 50 minutter i ovnen, rekker du salat, bord og oppvask. Da er kjøkkenet nesten rent når dere setter dere.\n\nSett på et **minuttur** hver gang noe passer seg selv. Hodet er opptatt med andre ting." },
    { t: "Her er en middag som nesten lager seg selv: ett brett, 15 minutter arbeid og 50 minutter i ovnen.", f: F.oppskrift({ tittel: "Kyllinglår med rotgrønnsaker", porsjoner: 4, tid: "1 t 10 min", ovn: "180 grader", bilde: F.rett("ovnsgronnsaker"), ting: [[4, "", "kyllinglår"], [6, "", "poteter"], [3, "", "gulrøtter"], [1, "", "løk"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [1, "ts", "tørket timian"], "Dressing", [2, "dl", "yoghurt naturell"], [1, "", "fedd hvitløk"], [1, "krm", "salt"]], utstyr: ["langpanne", "bakepapir", "steketermometer"], steg: ["Sett ovnen på 180 grader over- og undervarme. Legg bakepapir i langpanna.", "Vask, skrell og kutt poteter og gulrøtter i biter på 2 cm. Del løken i båter.", "Vend grønnsakene i olje, timian og halvparten av saltet. Spre dem utover panna.", "Legg kyllingen oppå, og dryss på resten av saltet. Vask hendene, og vask alt den rå kyllingen har vært borti.", "Stek i 45–50 minutter, til termometeret viser 75 grader innerst ved beinet.", "Rør hvitløk og salt i yoghurten. Dekk bordet, og ta oppvasken.", "La kyllingen hvile i 5 minutter før du serverer."], tips: "Uten kjøtt: Bak grønnsakene alene i 35 minutter, og ha på to bokser kikerter de siste 15." }) },
    { t: "Planen til middagen klokka 17.00 blir slik. Se at den er regnet bakover.", f: F.tabell([["Kl.", "Gjør dette"], ["15.50", "Ovnen på. Skrell og kutt."], ["16.05", "Langpanna inn i ovnen"], ["16.15", "Dressing, bord, oppvask"], ["16.55", "Mål 75 grader. Ut og hvile."], ["17.00", "Server"]]) },
    { t: "**Gjør dette på kjøkkenet:** Velg en middag med to eller tre deler. Skriv klokkeslettet for serveringen nederst på et ark, og fyll ut oppover. Skriv etterpå ned hva som tok lengre tid enn du trodde. Slik blir den neste planen bedre." }
  ],
  V: { Q: 3.4, S: 1.4, B: 1 }, X: [[2.2, 1, 5, planQ], [1.2, 1, 5, (r, n) => samtidigQ.ok(r, n)], [1.4, 3, 5, feilplanQ], [.8, 2, 5, planSim], [1.1, 1, 5, handleQ]],
  S: [{ n: [1, 3], sp: "Må du arbeide, eller passer maten seg selv?", k: ["Aktiv tid", "Passiv tid"], hint: "Kan du dekke bordet samtidig?", t: `0 # skrelle poteter
0 # hakke løk
0 # elte deig for hånd
0 # røre hvit saus # En hvit saus må røres hele tiden, ellers svir den seg i bunnen.
0 # forme rundstykker
0 # snu pannekaker
0 # wokke grønnsaker
0 # veie mel
1 # deigen hever
1 # lasagnen står i ovnen
1 # røra sveller
1 # kjøttet hviler etter steking
1 # potetene koker under lokk
1 # kjøttet ligger i marinade
1 # geleen stivner i kjøleskapet` }, { n: [2, 5], sp: "Du skal ha gjester klokka 18. Når passer det å gjøre dette?", k: ["Dagen før", "Rett før maten"], hint: "Hva tåler å vente, og hva blir dårligere av det?", t: `0 # lese oppskriften og skrive handleliste
0 # spørre om noen har allergi
0 # bløtlegge tørkede bønner # Tørkede bønner må ligge i vann i mange timer.
0 # lage en gryterett som skal varmes opp # Mange gryteretter smaker minst like godt dagen etter. Kjøl dem fort, og varm dem helt opp.
0 # tine kjøtt i kjøleskapet # Kjøtt tines i kjøleskapet, og det tar gjerne et døgn.
0 # lage gelé som skal stivne
1 # ha dressing på salaten # Med dressing på blir bladene fort slappe.
1 # koke pastaen
1 # steke fisken
1 # wokke grønnsakene
1 # skjære avokado # Avokado blir brun når den ligger i lufta.
1 # piske kremen til kaka` }, { n: [3, 5], sp: "Når på handleturen bør du ta varene?", k: ["Tidlig", "Til slutt"], antall: 6, hint: "Kalde varer skal ut av kjølingen så kort tid som mulig.", t: `0 # poteter
0 # gulrøtter
0 # løk
0 # pasta
0 # hermetiske tomater
0 # mel
0 # rapsolje
1 # laksefilet # Kjølevarer og frysevarer tas til slutt, så de er kalde når du kommer hjem.
1 # kjøttdeig
1 # frosne erter
1 # melk` }],
  B: `1 # aktiv tid # tiden du må stå og arbeide med maten
1 # passiv tid # tiden maten passer seg selv
1 # forarbeid # vask, skrelling, veiing og kutting før varmen settes på
2 # mise en place # alt er klart og satt på plass før du begynner å steke
2 # tidsplan # en liste med klokkeslett for hva som skal gjøres når
2 # hvile # la maten stå litt etter varmen, så saften fordeler seg
3 # buffer # ekstra minutter i planen, i tilfelle noe tar lengre tid
3 # flaskehals # det i planen som alt annet må vente på
4 # etterheve # la formet deig heve en gang til før den skal i ovnen
4 # forvarme # la ovnen bli varm nok før maten settes inn`,
  K: `1 # Du skal lage middag. Hva gjør du først, og hva gjør du sist? # lese hele oppskriften|handle det som mangler|vaske og kutte grønnsaker|steke og koke|servere # Oppskriften først. Da vet du både hva du trenger, og hvor lang tid det tar.
2 # Sett arbeidet med fisk og salat i rekkefølge, så salaten holder seg trygg og sprø. # vask hendene|kutt salaten og sett den kaldt|gjør klar den rå fisken|vask fjøl, kniv og hender|stek fisken # Salat som skal spises rå, kuttes før du tar fram rå fisk eller kjøtt.
3 # Regn bakover fra middagen klokka 17. Hva må begynne først? # gryterett, 1 time og 25 min|kyllinglår, 1 time og 10 min|ris, 20 min|salat, 10 min|yoghurtsaus, 5 min # Det som tar lengst tid, starter først.
3 # Sett planen for hjemmelaget pizza i rekkefølge. # bland og elt deigen|la deigen heve|sett ovnen på 250 grader|kjevle ut og legg på fyll|stek til ostene er gylne # Ovnen settes på mens deigen hever ferdig, så den er varm når pizzaen er klar.
4 # Du har bare én stekeovn. Hva er den lureste rekkefølgen? # bak kaka til dessert|skru opp varmen og bak grønnsakene|sett inn fisken de siste 15 minuttene|ha glasur på kaka rett før desserten # Kaka må være kald før den får glasur, så den bakes først.
5 # Seks gjester kommer klokka 18. Én av dem har cøliaki. Sett arbeidet i rekkefølge. # spør hva gjesten kan spise|velg en rett uten gluten til alle|vask benk og redskap før du begynner|lag den glutenfrie maten|kutt det vanlige brødet på egen fjøl # Når hovedretten er glutenfri til alle, blir faren for å blande liten.`,
  Y: `1 # Når du planlegger, begynner du med tiden for [serveringen|handlingen|oppvasken] og regner [bakover|framover]. # Slik blir alt ferdig samtidig.
2 # Mens lasagnen er i ovnen, har du [passiv|aktiv] tid. Da kan du [dekke bordet|skru av ovnen].
3 # Det som tar [lengst|kortest] tid, begynner du med [først|sist]. # Da blir retter med ulik tid ferdige samtidig.
4 # Skal deigen heve to ganger, må du finne [tid|varme] til det i planen. Den [passive|aktive] tiden kan du bruke til å lage fyllet.
5 # Har du bare én ovn, er ovnen [flaskehalsen|bufferen] i planen. Da bør minst én av rettene lages [på platene|i den samme ovnen].`,
  P: `1 # Du bør lese hele oppskriften før du begynner # Det holder å lese ett og ett steg mens du lager maten
1 # Grønnsakene kan kuttes før plata blir varm # Alt skal kuttes mens panna står og blir varm
2 # Det som tar lengst tid, må begynne først # Alt bør settes i gang samtidig
2 # Ovnen må varmes opp før maten settes inn # Ovnen er varm nok så fort den er slått på
3 # Mens maten er i ovnen, kan du gjøre andre ting # Mens maten er i ovnen, må du stå ved den hele tiden
3 # Rå kylling gjøres klar etter salaten # Rekkefølgen har ikke noe å si når det er rå kylling og salat
4 # En plan bør ha noen ekstra minutter # En god plan har aldri et ledig minutt
4 # Noen retter kan med fordel lages dagen før # All mat blir dårligere av å lages dagen før
5 # Kjøtt som hviler etter steking, holder bedre på saften # Kjøtt bør skjæres i det øyeblikket det er ute av varmen`,
  Q: `1 # Hva er det aller første du gjør når du skal lage en ny rett? # Leser hele oppskriften # Setter på varmen|Åpner alle pakkene|Skreller grønnsakene # Leser du alt først, oppdager du at noe skal heve, tine eller marinere.
1 # Middagen skal være klar klokka 17. Hvor begynner du når du lager planen? # Med klokkeslettet 17 # Med det du har lyst til å gjøre først|Med oppvasken|Med klokka akkurat nå # Planen regnes bakover fra det tidspunktet maten skal på bordet.
1 # Hva betyr det at noe er **passiv tid**? # Maten passer seg selv # Du har glemt maten|Ingen har begynt|Du må røre hele tiden~Da er det aktiv tid. # Heving, steking i ovn og koking under lokk er passiv tid.
1 # Hva hjelper deg best å huske maten i ovnen? # Et minuttur # Å lukte av og til|En lapp på døra|Å stå og vente # Minutturet sier fra selv om du er opptatt med noe annet. # # k:minuttur
2 # Hvorfor er det lurt å ha alt kuttet før du begynner å steke? # Fordi mye skjer fort når panna er varm # Fordi rå grønnsaker må hvile først|Fordi kniven er skarpest i starten|Fordi maten da trenger mindre salt # Når løken er i panna, rekker du ikke å skrelle gulrøtter uten at noe svir seg. # # k:stekepanne
2 # Hvilken av disse rettene må du begynne med først? # Gryterett som koker i en time # Ris som koker i 20 minutter|Laks som steker i 15 minutter|Salat som tar 10 minutter å lage # Det som tar lengst tid, må starte først.
2 # Hvilke av disse er skjult tid du bør lete etter i en oppskrift? # la deigen heve|bruk romtemperert smør|la røra svelle|mariner kjøttet # dryss på persille|smak til med salt|server med salat # Heving, tempering, svelling og marinering tar tid uten at det alltid står i tidsangivelsen.
2 # Hvor i planen passer det å ta oppvasken? # Mens maten er i ovnen # Rett før gjestene ringer på|Før du har lest oppskriften|Midt i wokkingen # Bruk den passive tiden. Da er det lite igjen når dere har spist. # # b:oppvask
3 # Rakel har pasta (10 min) og kjøttsaus (40 min). Rakel setter i gang begge klokka 16.20. Hva går galt? # Pastaen er ferdig en halv time før sausen # Sausen blir ferdig først|Begge deler blir ferdige samtidig|Sausen rekker ikke å koke # Pastaen er ferdig 16.30 og sausen klokka 17.00. Pastaen skulle begynt klokka 16.50.
3 # Hvorfor bør ovnen være varm **før** du setter inn en gjærdeig? # Fordi gassen skal utvide seg fort, før deigen stivner # Fordi gjæren dør hvis ovnen er kald|Fordi deigen ellers mister saltet|Fordi gluten bare finnes i varm deig # Blir ovnen varm for sakte, kan deigen heve for lenge og flyte ut.
3 # Hva er **mise en place**? # Alt er målt, vasket og kuttet før du starter # Alle rettene står på bordet samtidig|En fransk rett med mange lag|Den som er sjef på kjøkkenet # Uttrykket er fransk og betyr «satt på plass».
3 # Hvilke opplysninger må du ha for å lage en god tidsplan? # når maten skal serveres|hvor lang tid hver rett tar|hvor mange plater og ovner du har # hva maten het før|hvilken farge tallerkenene har # Tidene og utstyret bestemmer hva som kan skje samtidig.
3 # Du skal lage pannekaker. Oppskriften sier «la røra svelle i 30 minutter». Hva er lurest å gjøre i mellomtiden? # Gjøre klart fyllet og dekke bordet # Steke de første pannekakene likevel|Piske røra hele tiden|Sette røra i stekeovnen # Melet trenger tid til å suge opp melken. Det er passiv tid, og den kan du bruke.
4 # Du har én ovn. Laksen skal ha 180 grader i 15 minutter, og grønnsakene 210 grader i 35 minutter. Hva er lurest? # Bake grønnsakene først, senke varmen og så sette inn laksen # Bake alt sammen på 210 grader i 35 minutter|Steke laksen først og la den vente|Bake grønnsakene på 180 grader i 15 minutter # Grønnsakene tåler å stå litt. Laksen blir tørr av å vente eller av for sterk varme.
4 # Hva er **flaskehalsen** når du skal steke pannekaker til ti personer? # Stekepanna # Melet|Serviettene|Kjøleskapet # Bare én eller to pannekaker får plass om gangen. To panner halverer tiden. # # r:pannekaker
4 # Fisken er ferdig 16.45, men potetene trenger ti minutter til. Hva skulle vært gjort annerledes? # Fisken skulle vært satt inn senere # Potetene skulle vært kokt uten lokk|Fisken skulle hatt høyere varme|Potetene skulle vært kokt etter fisken # Det som er raskt ferdig og ikke tåler å vente, starter sist.
4 # Hvilke av disse grepene korter ned tiden fra du begynner til maten er klar? # kutte potetene mindre|koke vannet i vannkoker først|bruke to panner samtidig # dekke bordet penere|bruke større tallerkener # Små biter blir fortere møre, og vannkokeren gir en raskere start.
4 # Hvorfor lages mange gryteretter gjerne dagen før? # De tåler oppvarming, og smakene får tid til å blande seg # De må stå framme i romtemperatur over natten~Nei, da får bakterier gode vilkår. Kjøl gryta fort.|De blir ferdig stekt i kjøleskapet|De kan ikke spises samme dag # Kjøl gryta ned på under to timer, og varm den til over 75 grader neste dag. # # r:gryterett
5 # Planen din sprakk med 20 minutter. Hva lærer deg **mest** til neste gang? # Å skrive ned hvor lang tid hvert steg faktisk tok # Å bestemme deg for å arbeide fortere|Å velge en rett du ikke har prøvd|Å slutte å bruke plan # Oppskrifter regner ofte med vante hender. Dine egne tider gir en plan som stemmer for deg.
5 # Du lager taco til åtte, og én er allergisk mot melk. Hva er den smarteste planen? # Lage alt uten melk og sette osten i egen skål med egen skje # Lage én porsjon til slutt med de samme skjeene|Be gjesten ta med egen mat|Plukke av osten på den ene tallerkenen # Når grunnretten er trygg for alle, slipper du å blande. Ost som er plukket av, har alt lagt igjen spor. # # r:taco
5 # Du har to plater og ovn, og skal lage kyllinglår, ris, brokkoli og en varm saus. Hva er best? # Kylling i ovnen, risen først på plata, brokkoli og saus til slutt # Kylling, ris, brokkoli og saus etter hverandre på én plate|Alt i ovnen på 180 grader|Sausen først, og så resten # Ovnen tar kyllingen i 50 minutter. Risen tåler å stå under lokk, og da er platene ledige til de raske tingene.
5 # En oppskrift sier «tid: 30 minutter», men deigen skal heve i en time. Hva betyr nok tallet 30 minutter? # Den aktive tiden # Tiden til den er spist opp|Tiden i ovnen pluss heving|Tiden for halv porsjon # Mange oppskrifter oppgir bare arbeidstiden. Derfor må du lese hele teksten.
5 # Hvilke grep gjør planen **tryggere** når du lager mat til mange? # skrive ned hvem som gjør hva|velge minst én rett som kan lages før|legge inn noen minutter ekstra # prøve tre nye retter på en gang|vente med å handle til samme dag # Mindre som skal skje samtidig, gir færre feil.`,
  rask: `Passer seg selv? # heving # elting|hakking|visping
Lengst tid i ovn? # brød # scones|laks|muffins
Først i planen? # lese # steke|servere|smake til
Starter først? # det tregeste # det raskeste|det kalde|det søteste
17.00 minus 20 min? # 16.40 # 16.20|17.20|16.80
18.00 minus 45 min? # 17.15 # 17.45|16.45|17.55
17.30 minus 40 min? # 16.50 # 17.10|16.30|16.10
Ett kvarter? # 15 min # 25 min|10 min|45 min
En halvtime + 25 min? # 55 min # 50 min|45 min|75 min
Må røres hele tiden? # hvit saus # ris|gryterett|kokte poteter`
});

/* ============================== 2. BAKTERIER ============================== */
const doblQ = (r, n) => {
  const min = r.av(n < 3 ? [20, 30] : [20, 30, 15]), ant = r.av(n < 3 ? [2, 3, 4] : [4, 5, 6]), start = r.av(n < 3 ? [100, 10, 50] : [100, 200, 500]), t = min * ant, svar = start * 2 ** ant, tid = t % 60 ? `${t} minutter` : t === 60 ? "én time" : `${t / 60} timer`, rekke = Array.from({ length: ant + 1 }, (_, i) => tall(start * 2 ** i)).join(" → ");
  if (n > 3 && r.sjanse(.4)) return { type: "tall", sp: `En skje vaniljekrem har **${tall(start)}** bakterier. I varmen dobles de hvert ${min}. minutt. Hvor mange **minutter** går det før det er ${tall(svar)}?`, svar: t, enhet: "min", losning: `${rekke}. Det er ${ant} doblinger. ${ant} · ${min} min = **${t} min**.`, hint: "Tell hvor mange ganger tallet må dobles." };
  return { type: "tall", sp: `Kokt kylling har stått framme. Det er **${tall(start)}** bakterier i en liten bit, og de dobles hvert ${min}. minutt. Hvor mange er det etter **${tid}**?`, svar, hvis: { [tall(start * (ant + 1))]: "Du har lagt til like mange hver gang. Bakterier dobles, så økningen blir større og større.", [tall(start * ant)]: "De dobles hver gang. Da ganger du med 2 for hver runde." }, losning: `${tid} er ${ant} doblinger: ${rekke}.`, hint: `Hvor mange ganger går ${min} minutter opp i ${tid}?` };
};
const TERMO = [["kylling", "Kyllinglåret"], ["kjottdeig", "Burgeren av kjøttdeig"], ["rester", "Gryteretten fra i går"], ["kylling", "Kyllingfileten"], ["kjottdeig", "Kjøttkaka"], ["rester", "Lasagnen fra i går"]];
const termoQ = (r, n) => {
  const [ting, navn] = r.av(TERMO), g = r.hel(n < 3 ? 40 : 52, n < 3 ? 90 : 88), ok = g >= 75, fig = F.steketermometer({ grader: g, ting });
  if (!ok && r.sjanse(.6)) return { type: "tall", sp: `${navn} måles innerst, på det tykkeste stedet. Hvor mange grader **mangler** før den er trygg å spise?`, fig, svar: 75 - g, enhet: "°C", losning: `Kylling, kjøttdeig, farse og oppvarmede rester skal ha minst 75 °C innerst. 75 − ${g} = **${75 - g}** grader.`, hint: "Grensen er den samme for kylling, kjøttdeig og rester: 75 grader." };
  return { type: "valg", sp: `${navn} måles på det tykkeste stedet. Hva gjør du?`, fig, svar: ok ? "Den er trygg. Ta den av varmen." : "Varm videre, og mål igjen.", feil: ok ? ["Varm videre, og mål igjen.", "Kast den. Den er ødelagt av varmen.", "Skyll den i kaldt vann."] : ["Den er trygg. Ta den av varmen.", "La den stå på benken til den er ferdig.", "Skjær bort det som er rått, og spis resten."], losning: ok ? `${g} °C er ${g === 75 ? "akkurat nok" : "over grensen på 75 °C"}. Da er bakteriene drept helt inn.` : `${g} °C er under 75 °C. Bakterier kan fortsatt leve inni, selv om utsiden er brun.`, hint: "Sammenlign med 75 grader." };
};
const kjolQ = (r, n) => {
  const S0 = r.hel(24, 38) * 30, gikk = r.hel(2, 11) * 10, ting = r.av(["Kjøttsausen", "Suppa", "Risen", "Gryteretten", "Linsegryta", "Fiskesuppa"]), T1 = r.hel(20, 45);
  return { type: "tall", sp: `${ting} var 60 grader klokka ${kl(S0)}. Nå er klokka ${kl(S0 + gikk)}, og den er ${T1} grader. Varm mat skal fra 60 til 10 grader på **høyst to timer**. Hvor mange minutter har du igjen?`, svar: 120 - gikk, enhet: "min", losning: `Fra ${kl(S0)} til ${kl(S0 + gikk)} har det gått ${gikk} minutter. 120 − ${gikk} = **${120 - gikk} minutter** igjen. Del maten i små, flate bokser, og sett dem i kaldt vann.`, hint: "To timer er 120 minutter. Hvor lenge har maten stått?" };
};
const bakSim = (r, n) => {
  const v = r.av(n < 3 ? ["kjol", "varm", "frys"] : ["varm", "tid", "tid", "kjol"]);
  if (v === "kjol") return { type: "sim", sp: "Maten skal stå i **kjøleskapet** til i morgen. Still inn en temperatur som er kald nok, uten at maten fryser.", sim: "matogtid", vis: ["temp"], start: { temp: r.hel(10, 22), timer: 12 }, maal: { temp: [1, 4] }, riktige: { temp: 4 }, losning: "Kjøleskapet skal ha **4 °C eller kaldere**. Da vokser de fleste bakterier svært sakte. Under 0 °C fryser maten.", hint: "Hvilken temperatur skal et kjøleskap ha?" };
  if (v === "varm") return { type: "sim", sp: `Suppa til ${r.av(["klassefesten", "korpset", "bursdagen", "foreldremøtet"])} skal stå varm i ${r.av([2, 3, 4])} timer. Still inn en temperatur der bakteriene **ikke** får vokse.`, sim: "matogtid", vis: ["temp"], start: { temp: r.hel(35, 50), timer: r.av([2, 3, 4]) }, maal: { temp: [60, 100] }, riktige: { temp: 70 }, losning: "Varm mat holdes på **60 °C eller mer**. Mellom 8 og 60 °C er faresonen.", hint: "Hvor slutter faresonen?" };
  if (v === "frys") return { type: "sim", sp: "Brød og kjøtt skal i **fryseren**. Still inn temperaturen en fryser skal ha.", sim: "matogtid", vis: ["temp"], start: { temp: r.hel(-5, 10), timer: 12 }, maal: { temp: [-18, -18] }, riktige: { temp: -18 }, losning: "Fryseren skal ha **−18 °C eller kaldere**. Da ligger bakteriene i dvale. De dør ikke, så de kan vokse igjen når maten tiner.", hint: "Tallet er under null." };
  const temp = r.av([20, 25, 30, 37]), mulig = Array.from({ length: 24 }, (_, i) => (i + 1) / 2).filter(t => { const a = SIM.matogtid.verdi({ temp, timer: t }).antall; return a > 1e4 && a < 1e8; }), t = r.av(mulig), a = SIM.matogtid.verdi({ temp, timer: t }).antall, gr = 10 ** Math.floor(Math.log10(a));
  return { type: "sim", sp: `Maten står i **${temp} grader**. Finn en tid der antallet bakterier per gram har passert **${tall(gr)}**, men ikke ${tall(gr * 100)}.`, sim: "matogtid", vis: ["timer"], start: { temp, timer: .5 }, maal: { antall: [gr, gr * 100] }, riktige: { timer: t }, losning: `Etter ${tall(t)} timer viser modellen omtrent ${tall(+a.toPrecision(2))}. I starten skjer det lite, men doblingene løper fort fra deg. Modellen er forenklet: Ulike bakterier vokser ulikt fort.`, hint: "Flytt tiden litt om gangen, og les av antallet." };
};
lag({
  id: "mh8-bakterier", kap: "Kjøkkenet som arbeidsplass", navn: "Bakterier og smitteveier", ikon: "🦠", om: "Hva de trenger, hvordan de sprer seg, og hva som stopper dem.",
  forklar: () => [
    { t: "Risen fra fredagsmiddagen ble stående i kasserollen til lørdag. Den ser fin ut og lukter ingenting. Er den trygg?\n\nNei. Noen bakterier i ris tåler koking, og når risen står lunken, kan de lage en gift. **Du kan verken se, lukte eller smake det.** Derfor må vi stole på tid og temperatur, ikke på nesa.", f: F.mat("ris", { b: 130 }) },
    { t: "Bakterier trenger **næring, vann, varme og tid**. Når alt ligger til rette, deler én bakterie seg i to på rundt 20 minutter. Se hva det blir til når hundre bakterier får stå i fred.", f: F.tabell([["Tid", "Antall"], ["0", "100"], ["1 time", "800"], ["2 timer", "6 400"], ["3 timer", "51 200"], ["4 timer", "409 600"]]) },
    { t: "Temperaturen avgjør hvor fort det går. Mellom **8 og 60 °C** er **faresonen**. Trykk på termometeret og se hva som skjer ved hver temperatur.", f: F.bilde("temperaturer", { utforsk: true }) },
    { t: "Prøv modellen. La tiden stå på 6 timer, og sammenlign 4, 20 og 37 grader. Finn også ut hva som skjer over 60.", f: F.sim("matogtid", { temp: 20, timer: 6 }) },
    { t: "Bakterier har ikke bein. Noen må frakte dem. Det kalles en **smittevei**:\n\n**Fra rå mat til ferdig mat**, på kniv, fjøl og hender. Dette er **krysskontaminering**.\n**Fra mennesker**, når den som lager mat, er syk eller har et sår på hånden.\n**Fra jord og vann**, på grønnsaker og bær som ikke er skylt.", f: F.bilde("korshygiene", { utforsk: true }) },
    { t: "Noen navn er verd å kjenne. De smitter på ulike måter, og derfor hjelper ulike vaner.", f: F.tabell([["Smittestoff", "Vanlig kilde", "Dette hjelper"], ["Campylobacter", "rå kylling, urent vann", "75 °C, egen fjøl"], ["Salmonella", "kylling, kjøtt, noen egg", "75 °C, egen fjøl"], ["E. coli (EHEC)", "kvernet kjøtt, grønt", "gjennomstek, skyll"], ["Listeria", "røkt og gravet fisk, pålegg", "4 °C, spis i tide"], ["Bacillus cereus", "lunken ris og pasta", "kjøl raskt"], ["Norovirus", "syke som lager mat", "hold deg unna kjøkkenet"]]) },
    { t: "Hvorfor kan en biff være rosa inni, men ikke en burger? På et helt stykke storfekjøtt sitter bakteriene **utenpå**, og de dør når overflaten stekes. I kjøttdeig er utsiden kvernet inn i resten. Da må hele burgeren opp i **75 °C**.", f: rad([[F.mat("biff"), "bakterier utenpå"], [F.mat("kjottdeig"), "bakterier overalt"]], 140) },
    { t: "Det farligste er ofte det som skjer **etter** middagen. Varm mat skal fra 60 til 10 grader på høyst to timer: Del den i små, flate bokser, og sett dem i kaldt vann. Først når den er kald, setter du den i kjøleskapet.\n\nRester som er kjølt riktig, blir en fin lunsj.", f: F.oppskrift({ tittel: "Stekt ris med egg og grønnsaker", porsjoner: 2, tid: "15 min", bilde: F.rett("stektris"), ting: [[4, "dl", "kald, kokt ris fra i går"], [2, "", "egg"], [1, "", "gulrot"], [1, "", "løk"], [1, "dl", "frosne erter"], [2, "ss", "rapsolje"], [1.5, "ss", "soyasaus"]], utstyr: ["stor stekepanne eller wok"], steg: ["Bruk bare ris som ble kjølt raskt og har stått i kjøleskapet.", "Skjær gulrot og løk i små terninger. Pisk eggene med en gaffel.", "Stek gulrot og løk i halvparten av oljen på høy varme i 3 minutter.", "Ha i risen. Rør, og la den bli rykende varm.", "Skyv risen til side, hell i resten av oljen og eggene, og rør til de stivner.", "Bland alt med erter og soyasaus. Stek i 2 minutter til."], tips: "Vanlig soyasaus er laget med hvete. Bruk glutenfri soyasaus hvis noen har cøliaki." }) },
    { t: "**Gjør dette på kjøkkenet:** Sett et glass vann med termometer i kjøleskapet, og les av neste dag. Viser det 4 grader eller mindre? Hvis ikke, skru det kaldere.\n\n**Husk:** Hold rent. Hold rått og ferdig hver for seg. Varm opp skikkelig. Kjøl fort." }
  ],
  V: { Q: 3.6, I: 2, S: 1.4 }, X: [[1.5, 1, 5, doblQ], [1.5, 1, 5, termoQ], [1, 3, 5, kjolQ], [1.1, 1, 5, bakSim]],
  I: [{ b: "temperaturer", n: [1, 3], d: `1 # kjol # kjøleskapet # Her er det 4 grader, og bakteriene vokser svært sakte.
1 # frys # fryseren # Ved −18 grader ligger bakteriene i dvale, men de er ikke døde.
1 # koking # kokepunktet # 100 grader dreper bakterier, men ikke alle sporer og gifter.
2 # fare # faresonen # Mellom 8 og 60 grader vokser bakterier fort.
2 # varmhold # varmholding # Mat som skal stå varm, holdes på minst 60 grader.
2 # kjerne # trygg kjernetemperatur # 75 grader innerst i kylling og kjøttdeig.` }, { b: "korshygiene", n: [2, 5], ei: { kjott: "rodfjol" }, uten: { kjott: "rodfjol" }, sp: "Hva viser delen med spørsmålstegnet?", d: `2 # kjott # rått kjøtt # Her kommer bakteriene fra.
2 # salat # salaten som er blitt smittet # Den spises rå, så bakteriene blir ikke varmet bort.
3 # vask # vasken mellom arbeidet # Såpe og varmt vann bryter smitteveien.
3 # rodfjol # fjøla til rått kjøtt # Den brukes bare til mat som skal varmes opp.
3 # gronnfjol # fjøla til grønnsaker # Her skal det aldri ligge rå kylling.` }],
  S: [{ n: [1, 3], sp: "Er maten i faresonen, eller er den utenfor?", k: ["I faresonen", "Utenfor faresonen"], hint: "Faresonen er mellom 8 og 60 grader.", t: `0 # potetsalat på et bord i sola
0 # suppe på 45 grader
0 # kylling som tiner på benken # Utsiden blir romvarm lenge før midten er tint. Tin i kjøleskapet.
0 # ris i en kjele som er skrudd av i går
0 # matpakke med kylling i en varm sekk
0 # melk i et kjøleskap på 12 grader
1 # yoghurt på 4 grader
1 # fiskepinner på −18 grader
1 # suppe som småkoker
1 # gryterett på varmeplate, 65 grader
1 # skinke på 3 grader
1 # brokkoli rett fra kokende vann` }, { n: [2, 5], sp: "Hvilken smittevei handler det om?", k: ["Fra rå mat", "Fra den som lager maten", "Fra jord og vann"], hint: "Hvor var bakteriene eller virusene **før** de kom i maten?", t: `0 # samme kniv til kylling og tomat
0 # kjøttsaft som drypper på salaten i kjøleskapet # Derfor ligger rått kjøtt nederst.
0 # rå kylling på fjøla der brødet kuttes
0 # stekt burger tilbake på fatet der den lå rå
1 # sår på fingeren uten plaster
1 # nysing over smørbrødene
1 # matlaging dagen etter omgangssyke # Norovirus smitter også etter at du er blitt frisk. Steder som serverer mat, venter i 48 timer.
1 # uvaskede hender etter toalettbesøk
2 # salat som ikke er skylt
2 # gulrot med jord på
2 # frosne bær som er skylt i urent vann # Importerte frosne bær skal koke i ett minutt.
2 # drikkevann fra en uren bekk` }, { n: [3, 5], sp: "Stopper dette bakteriene, eller gjør det bare at de tar pause?", k: ["Dreper bakterier", "Bremser veksten"], antall: 5, hint: "Kan de begynne å vokse igjen etterpå?", t: `0 # koke suppa
0 # steke kjøttkaka til 75 grader
0 # pasteurisere melk
0 # vaske kluten på 60 grader
1 # fryse kjøttdeigen # Frysing dreper ikke bakteriene. De våkner når maten tiner.
1 # sette osten i kjøleskapet
1 # pakke skinken i vakuum og holde den kald
1 # tørke frukt
1 # legge fisken i mye salt` }],
  B: `1 # faresonen # temperaturene mellom 8 og 60 grader
1 # kjernetemperatur # hvor varmt det er innerst i maten
2 # krysskontaminering # bakterier flyttes fra rå mat til mat som er klar til å spises
2 # smittevei # måten et smittestoff kommer seg fra ett sted til et annet
2 # matforgiftning # sykdom av bakterier eller gift i maten
3 # sporer # en hvileform som gjør at noen bakterier overlever koking
3 # norovirus # viruset som gir omgangssyke
4 # Listeria # bakterie som kan vokse sakte også i kjøleskapet
4 # Campylobacter # den vanligste bakterien bak matsykdom i Norge
4 # Bacillus cereus # bakterie som kan lage gift i lunken ris og pasta
5 # EHEC # farlig type E. coli, ofte fra kvernet kjøtt som ikke er gjennomstekt`,
  K: `1 # Sett temperaturene fra kaldest til varmest. # fryser|kjøleskap|romtemperatur|trygt gjennomstekt kylling|kokende vann # −18, 4, ca. 20, 75 og 100 grader.
2 # Hvordan tar du vare på resten av gryta? # del den i små, flate bokser|sett boksene i kaldt vann|legg på lokk når maten er kald|sett boksene i kjøleskapet|varm til den ryker neste dag # Store mengder holder på varmen i mange timer. Små porsjoner kjøles fort.
3 # Slik kan smitten gå fra kylling til mennesker. Sett leddene i rekkefølge. # rå kylling ligger på fjøla|fjøla blir ikke vasket|agurk kuttes på den samme fjøla|agurken spises rå|noen blir syke etter noen dager # Smitteveien brytes hvis bare ett av leddene stoppes.
4 # Du skal lage kyllingwok og en rå salat med bare én fjøl. Finn den tryggeste rekkefølgen. # vask hendene|kutt salaten og sett den bort|kutt grønnsakene til woken|skjær kyllingen|vask fjøl, kniv, benk og hender # Det som spises rått, kuttes først. Rå kylling kommer sist.
5 # Hva skjer når ris blir stående lunken? Sett leddene i rekkefølge. # sporer finnes i den rå risen|sporene overlever kokingen|risen står lunken i mange timer|sporene blir til bakterier som lager gift|giften tåler at risen varmes opp igjen # Derfor er det for sent å varme risen opp. Den skal kjøles raskt første gang.`,
  Y: `1 # Kylling skal ha minst [75|45|60] grader innerst, og kjøleskapet skal ha [4|14|24] grader eller kaldere.
2 # Mellom [8|18|28] og [60|40|100] grader vokser bakteriene fort. Det kalles [faresonen|grillsonen|kjølekjeden].
3 # I kjøttdeig sitter bakteriene [i hele kjøttet|bare utenpå]. Derfor må en burger [gjennomstekes|bare brunes].
4 # Noen bakterier lager [sporer|virus] som overlever koking. Lunken ris kan derfor bli farlig, selv om den er [kokt|saltet].
5 # Frysing [dreper ikke|dreper] bakteriene. Når maten tiner, [våkner|forsvinner] de. Derfor tiner vi kjøtt [i kjøleskapet|på benken].`,
  P: `1 # Mat kan ha farlige bakterier selv om den lukter godt # Du kan alltid lukte om maten er farlig
1 # Såpe løser opp fett og tar med seg bakterier # Kaldt vann uten såpe gjør hendene helt rene
2 # Rått kjøtt skal ligge nederst i kjøleskapet # Rått kjøtt bør ligge øverst, så det får luft
2 # Rå kylling bør ikke skylles, for spruten sprer bakterier # Rå kylling blir trygg når den skylles i springen
3 # Frysing stopper veksten uten å drepe bakteriene # Frysing dreper alle bakterier
3 # Norovirus smitter fra den som lager maten # Bare rått kjøtt kan gjøre folk syke
4 # Noen giftstoffer fra bakterier tåler koking # Alt blir trygt bare du koker det lenge nok
4 # Listeria kan vokse sakte i kjøleskapet # Ingen bakterier kan vokse i kjøleskapet
5 # De fleste bakterier er ufarlige, og noen hjelper oss å lage yoghurt og surdeig # Alle bakterier i mat er farlige`,
  Q: `1 # Hvilken temperatur skal kjøleskapet ha? # 4 grader eller kaldere # Mellom 8 og 12 grader|Akkurat 0 grader|Rundt 15 grader # Ved 4 grader vokser de fleste bakterier svært sakte.
1 # Hvordan vet du **sikkert** at kyllingen er ferdig? # Termometeret viser 75 grader # Skinnet er brunt|Den lukter godt|Den har stekt i en halvtime # Utsiden sier lite om hvordan det er innerst. Mål på det tykkeste stedet. # # m:kyllinglar
1 # Hva trenger bakterier for å bli mange? # næring|varme|vann|tid # sterkt sollys|mye salt # Tar du bort ett av dem, stopper eller bremser du veksten.
1 # Hvor i kjøleskapet skal rå kylling ligge? # Nederst, i tett pakning # Øverst, der det er luft|I døra, så den er lett å ta|Ved siden av salaten # Drypper det, skal det ikke dryppe på mat som spises rå.
1 # Når må du vaske hendene på kjøkkenet? # før du begynner|etter at du har tatt på rå kylling|etter at du har pusset nesen # etter at du har tatt på en ren tallerken # Bakterier flytter seg lettest med hendene. # # b:handvask
2 # Hvorfor tiner vi kjøtt i kjøleskapet? # Fordi utsiden ellers blir varm lenge før midten # Fordi kjøttet blir søtere der|Fordi det går fortere i kjøleskapet~Det går saktere, men utsiden holder seg kald.|Fordi bakterier dør ved 4 grader~De dør ikke, men de vokser svært sakte. # På benken er utsiden i faresonen i mange timer.
2 # Bør du skylle rå kylling i vasken? # Nei, vannet spruter bakterier utover # Ja, da blir den ren|Ja, men bare i varmt vann|Bare når den er frossen # Steking dreper bakteriene. Skylling flytter dem til vask, benk og klær. # # m:kyllingfilet
2 # Hvor lenge bør maten høyst stå framme på bordet? # Omtrent to timer # Omtrent ti minutter|En hel dag|Til den lukter # Etter rundt to timer i romtemperatur bør maten kjøles ned eller kastes.
2 # Hva betyr **krysskontaminering**? # Bakterier flyttes fra rå til ferdig mat # To retter lages i samme gryte|Maten blir brent på begge sider|To bakterier smelter sammen # Smitten går ofte med kniver, fjøler, kluter og hender. # # b:korshygiene
2 # Hvor lenge holder rester seg i et kjøleskap på 4 grader? # To til fire dager # To til fire timer|To til fire uker|Så lenge de ser fine ut # Skriv datoen på boksen, så slipper du å gjette. # # b:kjoleskapet
3 # Hvorfor må en burger gjennomstekes, når en biff kan være rosa inni? # Fordi bakteriene er kvernet inn i hele burgeren # Fordi burgeren er tynnere|Fordi biff ikke har bakterier~Biffen har bakterier på overflaten, men de dør i panna.|Fordi burgeren har mer fett # Kverning flytter det som satt utenpå, inn i midten. # # r:burger
3 # Du har kokt en stor gryte suppe som skal spises i morgen. Hva er tryggest? # Dele den i flate bokser og sette dem i kaldt vann # Sette hele den varme gryta rett i kjøleskapet|La gryta stå på plata til neste dag|Legge på lokk og vente på at den blir kald # Store mengder holder på varmen. Varm mat rett i kjøleskapet varmer dessuten opp det som står der. # # k:gryte
3 # Hvorfor hjelper det ikke å smake for å sjekke om maten er trygg? # Fordi farlige bakterier ofte ikke gir smak # Fordi tunga blir nummen av bakterier|Fordi smaken alltid kommer dagen etter|Fordi farlig mat smaker søtt # Bakteriene som får maten til å lukte vondt, er ofte ikke de samme som gjør oss syke.
3 # Du hadde omgangssyke i går, men er frisk i dag. Skal du lage mat til klassen? # Nei, du kan fortsatt smitte # Ja, viruset er borte når du er frisk|Ja, hvis du bare lager varm mat|Ja, hvis du smaker på maten først # Norovirus skilles ut også etter at du er frisk. Steder som serverer mat, venter i 48 timer.
3 # Hvorfor skal importerte frosne bær kokes i ett minutt? # Fordi de kan ha virus fra vann eller hender # Fordi de er for harde å tygge|Fordi frosten har gitt dem mugg|Fordi de ellers mister fargen # Frysing dreper ikke norovirus. Norske bær trenger du ikke å koke. # # m:bringebaer
3 # Hvilke av disse må ha 75 grader innerst? # kyllinglår|kjøttkaker|rester som varmes opp # gulrøtter|brødskiver # I kylling og kvernet kjøtt kan bakteriene sitte helt inni.
4 # Risen har stått lunken siden i går. Nora sier: «Vi koker den bare en gang til.» Hvorfor er det ikke trygt? # Giften kan tåle koking # Ris kan bare kokes én gang|Vannet blir fullt av salt|Risen blir for myk til å spise # Bakterien *Bacillus cereus* kan ha laget gift. Varmen dreper bakteriene, men tar ikke bort giften. # # m:ris
4 # Hva skiller Listeria fra de fleste andre matbakterier? # Den kan vokse sakte ved 4 grader # Den smitter bare mellom dyr|Den lever bare i kokende vann|Den er synlig som hvite prikker # Derfor bør røkt og gravet fisk spises i tide, selv om den står kaldt. Gravide er mest utsatt.
4 # Tre på festen blir syke fire timer etter at de spiste kake med krem. Kakelageren hadde et sår på fingeren. Hva er mest sannsynlig? # Gule stafylokokker som har laget gift i kremen # Campylobacter fra rå kylling~Den bruker ofte flere dager på å gjøre folk syke.|Allergi hos alle tre|For mye sukker i kremen # Gule stafylokokker sitter i sår og på hender, og de kan gjøre folk syke etter noen få timer.
4 # Hvorfor er egne redskaper til rå kylling bedre enn å «være forsiktig»? # Fordi smitten er usynlig # Fordi kylling ødelegger stål|Fordi kniven blir sløv av kylling|Fordi det er en gammel skikk # Du kan ikke se om fjøla er ren nok. En fast vane beskytter også når du har det travelt.
4 # Hvilke av disse tiltakene bryter smitteveien fra rå kylling til salat? # kutte salaten først|bruke to fjøler|vaske hendene mellom # salte kyllingen mer|bruke en skarpere kniv # Alle de riktige hindrer at saft fra kyllingen når salaten.
5 # En butikk selger pakkede norske egg. Hvorfor kan de brukes i hjemmelaget majones, mens egg fra mange andre land bør varmes opp? # Fordi det er svært lite salmonella i norske høns # Fordi norske egg er kokt i butikken|Fordi norske egg har tykkere skall|Fordi majones dreper all salmonella # Hønsene kontrolleres. Pakkede egg fra Sverige, Danmark og Finland regnes også som trygge å spise rå. # # m:egg
5 # Hvorfor blir ikke alle syke av den samme maten? # Folk får i seg ulik mengde, og kroppene er ulike # Bakterier velger ut noen få|Sykdommen er alltid innbilning|Bare de som liker maten, blir syke # Små barn, eldre, gravide og syke tåler minst. Derfor er reglene ekstra strenge i barnehager og på sykehjem.
5 # Pakka sier at osten er laget med bakteriekultur. Er det farlig? # Nei, noen bakterier er valgt ut for å lage maten # Ja, alle bakterier gjør oss syke|Ja, hvis osten er gul|Nei, for kulturen er bare et fargestoff # Yoghurt, ost og surdeig lages med ufarlige bakterier som gjør maten sur og hindrer andre i å vokse. # # m:hvitost
5 # Et kjøleskap har stått på 10 grader i tre dager. Hvilken mat er du **mest** skeptisk til? # Åpnet kokt skinke # Syltetøy|Smør|Hele gulrøtter # Skinke har mye vann og protein og spises uten å varmes opp. Syltetøy har mye sukker, og gulrøtter er ikke kuttet opp.
5 # Hva er best å si til en venn som vil kjenne på lukta om kyllingen fra tirsdag er trygg? # «Hvor lenge og hvor kaldt har den stått?» # «Smak på en liten bit først.»|«Legg på ekstra krydder.»|«Hvis den er brun, går det bra.» # Tid og temperatur gir svar. Lukt og smak gjør det ikke.`,
  rask: `Kylling innerst? # 75 °C # 45 °C|55 °C|65 °C
Kjøleskap? # 4 °C # 14 °C|10 °C|18 °C
Fryser? # −18 °C # −4 °C|0 °C|−8 °C
Faresonen starter? # 8 °C # 18 °C|28 °C|0 °C
Faresonen slutter? # 60 °C # 40 °C|50 °C|80 °C
Rått kjøtt ligger? # nederst # øverst|i døra|ved salaten
Vann koker ved? # 100 °C # 75 °C|60 °C|90 °C
Tines i? # kjøleskapet # sola|varmt vann|stekeovnen
100 doblet to ganger? # 400 # 200|300|800
Framme på bordet? # to timer # seks timer|en dag|ti timer`
});

/* ============================== 3. REDSKAPER ============================== */
const RED = "kokkekniv gronnsakskniv brodkniv skjaerefjol skreller rivjern visp slikkepott ose sleiv stekespade tang sil dorslag kjevle pensel handmikser stavmikser foodprosessor bakebolle desilitermal litermal kryddermal kjokkenvekt steketermometer minuttur kasserolle gryte stekepanne wok langpanne brodform kakeform ildfastform rist takke morter potetstapper hvitlokspresse sitronpresse ostehovel".split(" ");
// Oppgave # det beste redskapet # nesten riktige redskaper # hvorfor
const JOBB = R(`kutte et fersk brød uten å klemme det flatt # brodkniv # gronnsakskniv|ostehovel|spekekniv # Taggene sager seg gjennom skorpa, så brødet holder fasongen.
hakke en stor bunt persille # kokkekniv # brodkniv|skreller|ostehovel # Det brede bladet kan vippes fram og tilbake.
ta kjernehuset ut av et eple # gronnsakskniv # brodkniv|kokkekniv|rivjern # Et kort blad er lett å styre når jobben er liten.
mose suppa rett i gryta # stavmikser # handmikser|visp|sil # Stavmikseren senkes ned i suppa. Da slipper du å helle noe varmt.
piske krem til åtte # handmikser # sleiv|stavmikser|slikkepott # To visper slår inn mye luft på kort tid.
få med de siste dråpene av kakerøra # slikkepott # ose|tang|visp # Den myke kanten følger bollen.
snu et varmt kyllinglår # tang # visp|pensel|slikkepott # Tanga griper uten å stikke hull, så saften blir i kjøttet.
helle vannet av pastaen # dorslag # sleiv|rivjern|ose # De store hullene slipper vannet fort gjennom.
sikte melis over en kake # sil # dorslag|rivjern|litermal # De fine maskene tar klumpene.
måle 8 gram gjær # kjokkenvekt # desilitermal|litermal|minuttur # Vekt er sikrest når mengden er liten og må stemme.
sjekke om steken er ferdig innerst # steketermometer # minuttur|kjokkenvekt|tang # Bare termometeret viser temperaturen inni.
knuse hele korianderfrø # morter # potetstapper|kjevle|sil # Støteren knuser frøene, og lukten slipper ut.
wokke grønnsaker på sterk varme # wok # kasserolle|kakeform|ildfastform # De høye kantene gjør at du kan kaste maten rundt.
avkjøle rundstykker så bunnen ikke blir fuktig # rist # skjaerefjol|bakebolle|langpanne # Lufta kommer til på undersiden, og dampen slipper ut.
skjære tynne skiver av en ost # ostehovel # skreller|brodkniv|kjevle # Ostehøvelen er laget for akkurat dette, av den norske snekkeren Thor Bjørklund i 1925.
rive en gulrot til råkost # rivjern # skreller|morter|ostehovel # Rivjernet gir like, fine strimler.
finhakke 1 kg kål på kort tid # foodprosessor # stavmikser|morter|handmikser # Motoren og den skarpe skiva gjør jobben. Ved små mengder er kniven raskere, fordi du slipper å vaske maskinen.
røre i en panne med slippbelegg # sleiv # tang|visp|ose # Tre og plast riper ikke belegget.
rulle ut pizzadeigen # kjevle # slikkepott|potetstapper|pensel # Kjevlen presser deigen like tynn overalt.
måle 1 ml chilipulver # kryddermal # desilitermal|ose|litermal # Kryddermålet rommer akkurat 1 krm, som er 1 ml.`).map(([j, s, f, h]) => ({ j, s, f: D(f), h }));
const rn = k => F.REDSKAP[k].navn;
const redQ = (r, n) => {
  const v = velg(r, [[n < 3 ? 3 : 1, "navn"], [n < 4 ? 2 : 1, "par"], [3, "jobb"], [n < 3 ? 2 : 0, "bilde"]].filter(x => x[0]));
  if (v === "navn") { const k = r.av(RED), a = r.trekk(RED.filter(x => x !== k), 3); return { type: "valg", sp: "Hva heter redskapet?", fig: F.redskap(k, { b: 130 }), svar: rn(k), feil: a.map(rn), losning: `Det er **${rn(k)}**. ${F.REDSKAP[k].bruk}.`, hint: "Se på formen. Hva kan den gjøre med maten?" }; }
  if (v === "par") { const l = r.trekk(RED, n < 3 ? 4 : 5); return { type: "par", sp: "Hva brukes redskapene til?", par: l.map(k => [stor1(rn(k)), F.REDSKAP[k].bruk]), losning: l.map(k => `**${stor1(rn(k))}:** ${F.REDSKAP[k].bruk}.`).join("\n") }; }
  const x = r.av(JOBB);
  if (v === "bilde") return { type: "valg", sp: `Hvilket redskap passer best til å ${x.j}?`, svar: { f: F.redskap(x.s, { b: 90, alt: rn(x.s) }), t: rn(x.s) }, feil: x.f.map(k => ({ f: F.redskap(k, { b: 90, alt: rn(k) }), t: rn(k) })), losning: `**${stor1(rn(x.s))}.** ${x.h}`, hint: "Tenk deg at du gjør det med hvert av redskapene." };
  return { type: "valg", sp: `Du skal ${x.j}. Hvilket redskap velger du?`, svar: stor1(rn(x.s)), feil: x.f.map(k => stor1(rn(k))), losning: `**${stor1(rn(x.s))}.** ${x.h}`, hint: "Hva er vanskeligst med jobben? Finn redskapet som løser det." };
};
lag({
  id: "mh8-redskap", kap: "Kjøkkenet som arbeidsplass", navn: "Kniver, panner og maskiner", ikon: "🔪", om: "Velg riktig redskap, bruk det trygt, og ta vare på det.",
  forklar: () => [
    { t: "Hva er farligst: en skarp kniv eller en sløv?\n\nDen sløve. En skarp kniv går dit du vil. En sløv kniv må presses, og da glipper den på tomatskinnet og går dit den selv vil. **Skarp kniv, rolige bevegelser og fingrene unna** er hele hemmeligheten.", f: F.redskap("kokkekniv", { b: 200 }) },
    { t: "Du klarer nesten alt med tre kniver:\n\n**Kokkekniv** til grønnsaker, kjøtt og urter. Den er arbeidshesten.\n**Grønnsakskniv** til små jobber, som å rense et eple.\n**Brødkniv** med tagger, til alt med hard skorpe og myk kjerne.", f: rad([[F.redskap("kokkekniv"), "kokkekniv"], [F.redskap("gronnsakskniv"), "grønnsakskniv"], [F.redskap("brodkniv"), "brødkniv"]], 105) },
    { t: "Hånden som holder maten, er **bjørneklo**: Fingertuppene er trukket inn, og bladet glir langs knokene. Trykk på delene.", f: F.bilde("skjaereteknikk", { utforsk: true }) },
    { t: "Løk er den beste øvelsen. Lagene i løken gjør halve jobben for deg, hvis roten får være i fred til slutt. Den holder lagene sammen.", f: F.bilde("lokkutt", { navn: true }) },
    { t: "Hvorfor skal bitene være **like store**? Fordi varmen bruker lengre tid inn til midten av en stor bit. Er bitene ulike, blir de små til mos før de store er møre.\n\nJo mindre biter, desto raskere er de ferdige.", f: F.bilde("kutt", { navn: true }) },
    { t: "**Slik holder kniven seg skarp**\n\nVask den for hånd, og tørk den med en gang. I oppvaskmaskinen slår den mot annet utstyr. La den aldri ligge skjult i oppvaskvannet.\nSkjær på tre eller plast, aldri på stein, glass eller tallerken.\nEt **slipestål** retter opp eggen mellom slipingene. En **brynestein** sliper bort litt stål og gjør den skarp på nytt. Hold kniven i en vinkel på 15–20 grader." },
    { t: "**Panner er ulike**\n\n**Slippbelegg:** middels varme, redskap av tre eller plast, myk svamp.\n**Støpejern:** blir svært varmt og holder på varmen. Tørk den helt tørr, og smør den tynt med olje, ellers ruster den.\n**Stål:** tåler det meste. La panna bli varm før du har i fettet.", f: rad([[F.redskap("stekepanne"), "steke"], [F.redskap("wok"), "wokke"], [F.redskap("kasserolle"), "koke"]], 105) },
    { t: "**Maskiner har én regel:** Trekk ut støpselet før du tar på knivene. Et uhell med startknappen er nok.\n\nHold hodet på stavmikseren **under** overflaten så lenge den går, ellers spruter det. Er suppa varm, tar du gryta av plata først.", f: rad([[F.redskap("stavmikser"), "stavmikser"], [F.redskap("handmikser"), "håndmikser"], [F.redskap("foodprosessor"), "foodprosessor"]], 105) },
    { t: "**Gjør dette på kjøkkenet:** Legg en fuktig klut under skjærefjøla, så den ligger stille. Øv på grepet med noe som skal kuttes fint.", f: F.oppskrift({ tittel: "Råkost med eple og kål", porsjoner: 4, tid: "15 min", bilde: F.rett("rakost"), ting: [[300, "g", "hodekål"], [2, "", "gulrøtter"], [1, "", "eple"], [1, "dl", "yoghurt naturell"], [1, "ss", "sitronsaft"], [1, "ts", "honning"], [1, "krm", "salt"]], utstyr: ["kokkekniv", "skjærefjøl", "rivjern"], steg: ["Del kålen i båter gjennom stilken, så den holder sammen. Legg en flat side ned.", "Skjær kålen i så tynne strimler du klarer. Bruk bjørneklo.", "Riv gulrøttene. Slutt i god tid før fingrene når rivjernet.", "Del eplet i fire, fjern kjernehuset og skjær det i tynne staver.", "Rør sammen yoghurt, sitronsaft, honning og salt. Vend alt sammen."], tips: "Bytt yoghurten med 2 ss rapsolje hvis noen ikke tåler melk. Honning skal ikke gis til barn under ett år." }) }
  ],
  V: { Q: 3.2, I: 2.4, S: 1.3 }, X: [[3.4, 1, 5, redQ]],
  I: [{ b: "skjaereteknikk", n: [1, 5], d: `1 # klo # bjørnekloen # Hånden som holder maten, har denne formen.
1 # grep # grepet om skaftet # Tommel og pekefinger klemmer der bladet begynner.
2 # knoker # knokene # Bladet glir langs dem, så kniven vet hvor den skal.
2 # tupper # fingertuppene # De er trukket inn, så kniven ikke når dem.
3 # spiss # spissen på kniven # Den holder kontakt med fjøla mens resten av bladet går opp og ned.
3 # skiver # skivene # De er like tykke, så de blir ferdige samtidig.` }, { b: "lokkutt", n: [1, 4], o: { nr: false }, sp: "Hvilket steg viser ruta med spørsmålstegnet?", d: `1 # del # løken som er delt i to # Da får løken en flat side å ligge på.
2 # langs # snittene mot roten # De går nesten helt inn, men roten holder løken sammen.
2 # tvers # kuttene på tvers # Nå faller løken fra hverandre i små biter.
1 # hakk # de ferdige terningene # Slik ser løken ut når du er ferdig.` }, { b: "kutt", n: [2, 5], sp: "Hva heter måten å kutte på?", d: `2 # skiver # skiver # Den enkleste formen, for eksempel agurk til brødskiva.
2 # staver # staver # Lange og firkantede, som pommes frites.
2 # terninger # terninger # Små firkanter som passer i suppe og saus.
3 # strimler # strimler # Lange og tynne, fine i wok og på salat.
3 # finhakk # finhakk # De minste bitene, brukt til urter og hvitløk.
3 # baater # båter # Som en appelsin delt på langs, fine til ovnsbakte poteter.` }, { b: "tunnelgrep", n: [3, 5], d: `3 # tommel # tommelen # Den holder på den ene siden av tomaten.
3 # fingre # fingrene # De holder på den andre siden, motsatt av tommelen.
3 # tunnel # tunnelen # Her er det åpent, så kniven kan gå under hånden.
3 # flat # den flate siden # Når den ligger ned, triller ikke maten.
3 # kniv # kniven # Den går under hånden, og ikke mot den.` }],
  S: [{ n: [1, 4], sp: "Hvordan vasker du dette?", k: ["I oppvaskmaskin", "For hånd"], hint: "Hva skjer med tre, skarpe egger og jern i varmt vann med sterkt vaskemiddel?", t: `0 # stålvisp
0 # glassbolle
0 # litermål av plast
0 # tallerkener
0 # dørslag av stål
0 # bestikk av stål
1 # kokkekniv # Eggen slår mot annet utstyr og blir sløv.
1 # sleiv av tre # Tre suger vann, sprekker og kan få mugg.
1 # stekepanne av støpejern # Uten fettlaget ruster støpejern.
1 # skjærefjøl av tre
1 # osteklokke av tre og glass
1 # kjevle av tre` }, { n: [2, 5], sp: "Hva tåler ei panne med **slippbelegg**?", k: ["Greit", "Ødelegger belegget"], hint: "Belegget er tynt og kan ripes eller brennes.", t: `0 # plastspade
0 # sleiv av tre
0 # myk svamp og oppvaskmiddel
0 # middels varme
0 # silikonslikkepott
1 # stålull
1 # gaffel av metall
1 # tom panne på høyeste varme # Da kan belegget bli så varmt at det går i stykker. Ha alltid noe i panna.
1 # å skjære pizza i panna
1 # skurepulver` }, { n: [3, 5], sp: "Trygt eller farlig med maskiner?", k: ["Trygt", "Farlig"], hint: "Kan motoren starte mens noen har fingrene inni?", t: `0 # trekke ut støpselet før kniven vaskes
0 # vente til kniven har stoppet helt
0 # bruke staven som følger med, til å dytte maten ned
0 # ta gryta av plata før du bruker stavmikser
0 # sette på lokket før du starter
1 # løsne mat fra stavmikseren mens støpselet sitter i
1 # bruke fingrene i påfyllingsrøret
1 # løfte stavmikseren ut av suppa mens den går # Da spruter varm suppe ut til sidene.
1 # la ledningen henge over kanten av benken
1 # vaske motordelen under springen` }],
  B: `1 # bjørneklo # et grep der fingertuppene er trukket inn
1 # tunnelgrep # hånden lager en bro over maten mens kniven går under
1 # vippegrep # spissen blir stående mens bladet vippes opp og ned
2 # egg # den skarpe kanten på et knivblad
2 # knivrygg # den tykke, sløve kanten øverst på bladet
2 # slippbelegg # tynt lag i panna som gjør at maten ikke fester seg
3 # slipestål # en stav som retter opp en egg som har bøyd seg litt
3 # brynestein # en stein som sliper bort stål og lager ny egg
4 # støpejern # tungt metall som holder godt på varmen og kan ruste
4 # å brenne inn ei panne # å varme olje i støpejern til den blir et glatt lag`,
  K: `1 # Slik deler du en rund tomat trygt. # legg den på fjøla|lag en tunnel med tommel og fingre|del den i to under tunnelen|legg den flate siden ned|skjær skiver med bjørneklo # Når den flate siden ligger ned, triller den ikke.
2 # Slik hakker du løk. # del løken i to gjennom roten|ta av skallet|legg den flate siden ned|skjær snitt mot roten|skjær på tvers til den er hakket # Roten holder lagene sammen helt til slutt.
3 # Slik gjør du ren en foodprosessor. # slå av maskinen|trekk ut støpselet|løft ut kniven etter midtstykket|vask kniven for seg|tørk av motordelen med fuktig klut # Støpselet ut først. Kniven skal aldri legges i en vask der ingen ser den.
4 # Slik tar du vare på ei panne av støpejern. # la panna bli lunken|vask den raskt med vann og børste|tørk den helt tørr|smør den med et tynt lag olje|sett den tørt # Vann og jern gir rust. Oljen beskytter.
5 # En egg skal bli skarp igjen. Hva er rekkefølgen? # legg brynesteinen stødig på en fuktig klut|bryn den ene siden i jevn vinkel|bryn den andre siden like mange ganger|skyll og tørk kniven|prøv den på en tomat # Lik vinkel og like mange drag på hver side gir en jevn egg.`,
  Y: `1 # En [skarp|sløv] kniv er tryggest, fordi den ikke [glipper|skjærer].
2 # Legg en [fuktig klut|tallerken] under skjærefjøla, så den [ligger stille|blir ren].
3 # Like store biter blir [ferdige samtidig|saltere]. Store biter trenger [lengre|kortere] tid enn små.
4 # Slipestålet [retter opp|sliper bort] eggen. Brynesteinen [sliper bort|varmer opp] litt av stålet.
5 # Støpejern må [tørkes og smøres|ligge i bløt], ellers [ruster|smelter] det. Slippbelegg tåler [ikke|godt] metallredskap.`,
  P: `1 # En sløv kniv er farligere enn en skarp # En sløv kniv er tryggere, for den kutter ikke så lett
1 # En kniv som faller, lar du falle # En kniv som faller, bør du prøve å gripe
2 # Kniver vaskes for hånd og tørkes # Kniver blir skarpere av oppvaskmaskinen
2 # Like store biter blir ferdige samtidig # Størrelsen på bitene har bare noe å si for utseendet
3 # Støpselet skal ut før du tar på kniven i maskinen # Det holder å slå av bryteren før du tar på kniven
3 # Tre er et godt underlag for kniver # Glassfjøl er best, for den er lettest å vaske
4 # Støpejern kan ruste hvis det ikke tørkes # Støpejern bør ligge i bløt til neste dag
4 # Et slipestål retter opp eggen, men lager ikke en ny # Et slipestål gjør det samme som en brynestein
5 # Små mengder går ofte raskest med kniv # En maskin er alltid raskere enn en kniv`,
  Q: `1 # Hva gjør du hvis en kniv faller fra benken? # Går et skritt tilbake og lar den falle # Griper den før den når gulvet|Stopper den med foten|Tar imot med forkleet # En kniv som faller, har ikke noe trygt håndtak. Gulvet tåler den.
1 # Hvordan bærer du en kniv over kjøkkenet? # Spissen ned, langs siden av kroppen # Spissen framover, så alle ser den|Løftet over hodet, så ingen tar den|Gjemt under en klut # Si gjerne «kniv» når du går bak noen. # # k:kokkekniv
1 # Hvilken kniv passer til et brød med hard skorpe? # Brødkniven med tagger # Grønnsakskniven|Kokkekniven|Smørkniven # Taggene griper i skorpa uten at du må presse. # # r:brod
1 # Hvorfor lager du en flat side på poteten før du skjærer videre? # Så den ikke triller # Så den blir varmere|Så den får mindre stivelse|Så skallet sitter bedre # Noe som ligger stille, er lett å skjære trygt. # # m:potet
2 # Hvorfor skal ikke kniver ligge i oppvaskvannet? # Fordi noen kan stikke hånden rett i dem # Fordi vannet blir surt|Fordi såpa blir borte|Fordi de flyter opp # I skum ser ingen kniven. Vask den, tørk den og legg den bort.
2 # Hvilket underlag gjør kniven raskest sløv? # Glass # Tre|Plast|Kork # Glass og stein er hardere enn stålet i eggen. Tre og plast gir etter. # # k:skjaerefjol
2 # Du steker i ei panne med slippbelegg. Hvilket redskap bruker du? # En spade av plast eller tre # En stålgaffel|En kokkekniv|En metallvisp # Metall lager riper, og da slipper ikke maten lenger. # # k:stekepanne
2 # Fuktig klut under skjærefjøla: Hva er vitsen? # Fjøla sklir ikke # Fjøla blir kaldere|Grønnsakene holder seg ferske|Kniven blir skarpere # En fjøl som glir, er en vanlig grunn til at kniven havner feil.
3 # Du skal lage ovnsbakte rotgrønnsaker. Gulrotbitene er 1 cm og potetbitene 4 cm. Hva skjer? # Gulroten blir brent før poteten er mør # Alt blir ferdig samtidig|Poteten blir ferdig først|Ingen av delene blir møre # Varmen bruker mye lengre tid inn til midten av de store bitene. # # r:ovnsgronnsaker
3 # Hva er forskjellen på slipestål og brynestein? # Stålet retter opp eggen, steinen lager en ny # Stålet er til brødkniver, steinen til resten|Steinen retter opp, stålet sliper|Det er to navn på det samme # Bruk stålet ofte, og steinen når stålet ikke lenger hjelper.
3 # Hvorfor lar du stavmikseren være under overflaten så lenge den går? # Fordi suppa ellers spruter # Fordi motoren må kjøles i suppe|Fordi den ellers går baklengs|Fordi lyden blir for høy # Knivene slynger væsken utover. Varm suppe kan gi brannskader. # # k:stavmikser
3 # Hvilke to ting gjør du før du løfter kniven ut av en foodprosessor? # slår av|trekker ut støpselet # skyller den i gang|setter den i kjøleskapet # Uten strøm kan den ikke starte ved et uhell. # # k:foodprosessor
3 # Når er **vippegrepet** best? # Når urter skal finhakkes # Når et brød skal deles|Når en fisk skal fileteres|Når poteter skal skrelles # Spissen står i ro, og bladet vipper raskt over de samme bladene mange ganger. # # b:vippegrep
4 # Potetmos blir seig som lim når du bruker foodprosessor. Hvorfor? # Knivene slår stivelsen ut av cellene # Maskinen varmer opp potetene for mye|Maskinen tar bort vannet|Potetene mister saltet # Når mye stivelse slipper ut, limer den sammen mosen. Bruk potetstapper. # # r:potetmos
4 # Hvorfor er støpejern godt til å steke biff? # Det holder på varmen når det kalde kjøttet legges i # Det er lettere enn andre panner|Det blir aldri varmere enn 100 grader|Det gjør at kjøttet ikke trenger salt # Ei tynn panne blir fort kald. Da koker kjøttet i sin egen saft i stedet for å bli brunt. # # m:biff
4 # Tomatsaus i ei panne av støpejern over lang tid kan smake metall. Hva kommer det av? # Syren i tomatene løser litt jern # Saltet i sausen smelter panna|Tomater har mye jern i skallet|Varmen gjør tomaten til metall # Bruk stål eller emalje når noe surt skal koke lenge. # # r:pasta
4 # Hva bør du se etter når du kjøper en brukt kokkekniv? # at bladet er rett|at skaftet sitter fast|at eggen er uten store hakk # at den er tung som en hammer|at den er blank på skaftet # En sløv kniv kan slipes. Et løst skaft og et bøyd blad er verre.
5 # Klassen skal kjøpe ett nytt redskap for å lage mer mat fra bunnen av. De lager mest suppe. Hva gir mest nytte? # En stavmikser # En vaffelpresse|En ostehøvel|Et pizzahjul # Med stavmikser blir en grønnsakssuppe glatt rett i gryta, og det er lite å vaske opp. # # r:suppe
5 # Emil presser hardere og hardere for å få kniven gjennom en tomat. Hva er det beste rådet? # Stopp, og få kniven skarp # Press med begge hender|Bruk en større fart|Skjær tomaten i lufta # Tomatskinn avslører en sløv kniv. Å presse er akkurat det som får den til å glippe. # # m:tomat
5 # Hvorfor bruker mange profesjonelle kjøkken skjærefjøler i ulike farger? # For å holde rå kylling, fisk og grønt fra hverandre # For at kniven skal finne fram|Fordi hver farge tåler ulik varme|For å pynte kjøkkenet # Fargen er en avtale alle ser på en gang. Det gjør det lett å gjøre riktig i en travel stund. # # k:skjaerefjol
5 # Hva er den beste grunnen til å **reparere og slipe** kniver i stedet for å kjøpe nye? # En god kniv varer i mange tiår # Gamle kniver blir skarpe av seg selv|Nye kniver er ulovlige på skolen|Slipte kniver trenger aldri vask # Godt utstyr som blir tatt vare på, koster lite per år og gir mindre avfall.
5 # Du skal kutte 200 g løk i små terninger til fire porsjoner. Er foodprosessor lurt? # Nei, løken blir ujevn og våt # Ja, terningene blir helt like|Ja, da slipper du å skrelle|Nei, løk er for hard # Maskinen slår i stykker cellene, så løken blir til grøt i kantene. Kniven gir rene kutt. # # m:lok`,
  rask: `Taggete kniv? # brødkniv # kokkekniv|skreller|spekekniv
Piske krem? # håndmikser # sil|tang|øse
Helle av pasta? # dørslag # rivjern|visp|rist
Mose suppe? # stavmikser # kjevle|øse|pensel
Snu kylling? # tang # visp|sil|pensel
Måle grader? # termometer # vekt|minuttur|litermål
Knuse krydder? # morter # sil|øse|kjevle
Avkjøle brød? # rist # wok|bolle|gryte
Tomme bollen? # slikkepott # tang|øse|rist
Rulle deig? # kjevle # visp|pensel|sil
Hakke persille? # kokkekniv # brødkniv|ostehøvel|tang
Fingrene trukket inn? # bjørneklo # tunnel|vippe|knytteneve`
});

/* ============================== 4. VARMEMETODER ============================== */
// Råvare # beste metode # dårligere metoder # hvorfor # figur
const METODE = R(`et seigt stykke storfekjøtt til gryte # lang småkoking # rask steking|damping i 10 minutter|grilling i 3 minutter # Seigt kjøtt har mye bindevev. Etter en time eller mer i fuktig varme blir bindevevet til mykt gelatin. # r:gryterett
tynne strimler av paprika og sukkererter # wok # lang småkoking|baking i 2 timer|posjering # Små biter og sterk varme gir farge og sprøhet på noen få minutter. # k:wok
en tynn torskefilet # trekking i lettsaltet vann # fosskoking i 20 minutter|grilling på høy varme|steking i en time # Fiskeproteinet stivner ved lav varme. Fosskoking slår fisken i stykker og gjør den tørr. # m:torsk
brokkoli som skal være grønn og sprø # damping # lang koking|frityrsteking|baking i en time # I damp ligger brokkolien ikke i vannet. Da blir mer av vitamin C værende. # m:brokkoli
poteter som skal få sprø skorpe # baking i ovn # damping|trekking|posjering # Bare tørr, sterk varme gir brun skorpe. # m:potet
egg uten skall til en skål nudler # posjering # grilling|frityrsteking|baking i en time # Egget stivner forsiktig i vann som så vidt rører seg. # m:egg
en rest suppe til én person # mikrobølgeovn # grilling|baking i en time|wok # Mikrobølgene varmer fort en liten porsjon. Rør om underveis, for varmen blir ujevn. # r:suppe
et stort grovbrød # baking i ovn # småkoking|damping i kasserolle|wok # Ovnsvarmen omgir brødet, så det vokser, stivner og får skorpe. # r:brod
tynne skiver aubergine med grillmerker # grilling # posjering|småkoking|trekking # Strålevarmen brenner merker i overflaten på kort tid. # m:aubergine
en klar kraft av grønnsaker # lang småkoking # wok|grilling|fosskoking på full varme # Rolig varme trekker ut smak uten å gjøre krafta grumsete. # k:gryte
pannekaker # steking i panne # damping|småkoking|trekking # Det tynne laget røre stivner mot den varme bunnen og blir gyllent. # r:pannekaker
tørkede kikerter som har ligget i vann # lang småkoking # steking i 5 minutter|mikrobølgeovn i 1 minutt|grilling # Kikertene må suge vann og bli møre helt inn. # m:kikerter
en hel kylling til fire # baking i ovn # wok|posjering i 5 minutter|steking i 5 minutter # Den tykke midten trenger jevn varme lenge nok til 75 grader. #
blåskjell # damping # baking i en time|frityrsteking|lang koking # Litt væske og tett lokk: Skjellene åpner seg etter noen minutter. # m:blaskjell`).map(([j, s, f, h, b]) => ({ j, s, f: D(f), h, b }));
const metQ = (r, n) => { const x = r.av(METODE); return { type: "valg", sp: `Hvilken metode passer best til **${x.j}**?`, fig: figur(x.b), svar: stor1(x.s), feil: x.f.map(stor1), losning: `**${stor1(x.s)}.** ${x.h}`, hint: "Er råvaren tynn eller tykk, mør eller seig? Skal den bli sprø eller myk?" }; };
const ovnQ = (r, n) => {
  const P = { "over- og undervarme": "varme ovenfra og nedenfra", varmluft: "en vifte sprer varm luft", grill: "strålevarme fra taket", undervarme: "varme bare nedenfra" }, p = r.av(Object.keys(P)), g = r.av([100, 125, 150, 175, 180, 200, 220, 225, 250]), fig = F.ovn({ grader: g, program: p, hylle: "midten" });
  if (n < 3 || r.sjanse(.4)) return { type: "valg", sp: "Hvilket program står ovnen på?", fig, svar: stor1(p), feil: r.trekk(Object.keys(P).filter(x => x !== p), 3).map(stor1), losning: `Ovnen står på **${p}** og ${g} grader. Symbolet betyr: ${P[p]}.`, hint: "Strek øverst er varme ovenfra, strek nederst er varme nedenfra, taggete linje er grill, og propell er vifte." };
  const u = r.av([180, 200, 210, 220, 230, 250]);
  return { type: "tall", sp: `Oppskriften sier **${u} grader over- og undervarme**, men du bruker **varmluft**. Varmluft gir raskere varme, så du trekker fra 20 grader. Hva stiller du inn?`, svar: u - 20, enhet: "°C", losning: `${u} − 20 = **${u - 20} grader**. Vifta blåser varm luft mot maten, og da går varmen fortere over.`, hint: "Med vifte trenger du lavere temperatur." };
};
const vannSim = (r, n) => {
  const v = r.av([[70, 79, "posjere et egg", "små bobler på bunnen"], [80, 89, "la fisken **trekke**", "noen få bobler som stiger"], [90, 98, "holde suppa rett under kokepunktet", "mange bobler som så vidt stiger"], [100, 100, "koke pasta", "store bobler hele tiden"]]), mulig = []; for (let p = 1; p <= 9; p++) for (let m = 1; m <= 30; m++) { const t = SIM.kokepunkt.verdi({ plate: p, min: m }).temp; if (t >= v[0] && t <= v[1]) mulig.push({ plate: p, min: m }); }
  return { type: "sim", sp: `Du skal ${v[2]}. Vannet må være ${v[0] === v[1] ? "**100 grader**" : `mellom **${v[0]} og ${v[1]} grader**`}. Still inn plata og tiden.`, sim: "kokepunkt", start: { plate: r.hel(1, 3), min: r.hel(1, 4) }, maal: { temp: [v[0], v[1]] }, riktige: r.av(mulig), losning: `Ved ${v[0] === v[1] ? "100" : `${v[0]}–${v[1]}`} grader ser du ${v[3]}. ${v[0] === 100 ? "Vannet blir ikke varmere selv om du skrur opp. Det fordamper bare fortere." : "Lav varme og litt tålmodighet gjør det lettest å treffe."}`, hint: "Velg varme på plata først. Flytt så tiden til temperaturen passer." };
};
const kjerneSim = (r, n) => {
  const kyl = r.sjanse(.6), ting = kyl ? "kylling" : "stek", [a, b] = kyl ? [75, 83] : [71, 78], tider = o => Array.from({ length: 31 }, (_, i) => i * 5).filter(m => { const k = SIM.kjernetemperatur.verdi({ ovn: o, min: m, ting }).kjerne; return k >= a && k <= b; }), ovn = r.av([150, 175, 200, 225].filter(o => tider(o).length)), t = r.av(tider(ovn));
  return { type: "sim", sp: kyl ? `Ovnen står på ${ovn} grader. Hvor lenge må kyllingen stå inne for å bli **trygg uten å bli tørr**? Finn en tid som gir 75–83 grader innerst.` : `Svinesteken skal være gjennomstekt og saftig, mellom **71 og 78 grader** innerst. Ovnen står på ${ovn} grader. Finn tiden.`, sim: "kjernetemperatur", vis: ["min"], start: { ovn, min: r.av([10, 20, 30]), ting }, maal: { kjerne: [a, b] }, riktige: { min: t }, losning: `I modellen blir det ${SIM.kjernetemperatur.verdi({ ovn, min: t, ting }).kjerne} grader etter ${t} minutter. På et ekte kjøkken varierer tiden med størrelsen på stykket. Derfor måler vi temperaturen.`, hint: "Flytt tiden og følg med på termometeret." };
};
lag({
  id: "mh8-varmemetoder", kap: "Kjøkkenet som arbeidsplass", navn: "Varmemetoder", ikon: "🔥", om: "Koke, dampe, steke, bake eller wokke? Varmen bestemmer resultatet.",
  forklar: () => [
    { t: "Kok en potet, og den blir myk og mild. Bak den samme poteten, og den får sprø skorpe og nøttesmak. **Råvaren er den samme. Varmen er forskjellig.**\n\nVarme gjør mat trygg og lettere å fordøye, og den lager nye smaker.", f: rad([[F.mat("potet"), "rå"], [F.rett("potetmos"), "kokt og most"], [F.rett("ovnsgronnsaker"), "bakt"]], 110) },
    { t: "Varmen kommer fram til maten på tre måter. Trykk på dem. Hvilken av dem merker du når du tar på et varmt pannehåndtak?", f: F.bilde("varmeoverforing", { utforsk: true }) },
    { t: "**Fuktig varme** er vann eller damp. Den stopper på 100 grader, og derfor er den skånsom. Men det er stor forskjell på vann som så vidt rører seg, og vann som fosser. Fisk vil ha det rolig. Pasta vil ha det livlig.", f: F.bilde("koking", { utforsk: true }) },
    { t: "Sett plata på 9 og la vannet koke. Hva skjer med temperaturen hvis du venter enda lenger? Vannet blir aldri varmere enn 100 grader. Energien går til å gjøre vann om til damp. Når det først koker, kan du altså skru ned.", f: F.sim("kokepunkt", { plate: 9, min: 4 }) },
    { t: "**Tørr varme** er panne, grill og ovn. Overflaten kan bli mye varmere enn 100 grader. Fra rundt **140 grader** reagerer protein og sukker med hverandre og gir brun skorpe og ny smak.\n\nEr overflaten våt, må vannet bort først. Derfor tørker vi kjøttet med papir før det skal i panna.", f: F.bilde("bruning", { utforsk: true }) },
    { t: "Her er de vanligste metodene. To spørsmål hjelper deg å velge:\n\n**Er råvaren mør eller seig?** Mørt tåler rask varme. Seigt trenger lang tid og fuktighet.\n**Skal den bli sprø eller myk?** Sprøtt krever tørr varme.", f: F.bilde("varmemetoder", { utforsk: true }) },
    { t: "Vitamin C og noen B-vitaminer løser seg i vann og tåler varme dårlig. Koker du brokkoli lenge i mye vann, havner en god del i vasken.\n\nBruk lite vann, kort tid og lokk, eller damp grønnsakene. Skal du lage suppe, spiser du kokevannet, og da går ingenting tapt.", f: rad([[F.mat("brokkoli"), "damp i 4–5 minutter"], [F.rett("suppe"), "kokevannet er med"]], 140) },
    { t: "Fett kan bli mye varmere enn vann, og ryker det, er det for varmt. **Brenner det, bruk aldri vann.** Vannet blir til damp på et øyeblikk og slynger brennende fett utover. Kvel flammene med et lokk, hvis du kan gjøre det trygt, og skru av plata. Rop på en voksen med en gang. Blir det stort: Kom deg ut, og ring 110.", f: F.bilde("brann", { navn: true }) },
    { t: "**Gjør dette på kjøkkenet:** Bruk tre metoder i én middag. Potetene kokes, brokkolien dampes, og laksen bakes.", f: F.oppskrift({ tittel: "Laks med kokte poteter og dampet brokkoli", porsjoner: 4, tid: "40 min", ovn: "180 grader", bilde: F.rett("laks"), ting: [[600, "g", "laksefilet"], [800, "g", "poteter"], [1, "", "brokkoli"], [1, "", "sitron"], [1, "ss", "rapsolje"], [1, "ts", "salt"], [2, "dl", "lettrømme"]], utstyr: ["ildfast form", "to kasseroller", "sil eller dampinnsats"], steg: ["Sett ovnen på 180 grader. Skrubb potetene, og del de store i to.", "Kok potetene i lettsaltet vann under lokk til de er møre, 20–25 minutter.", "Legg laksen i en smurt form. Dryss på halvparten av saltet, og legg på sitronskiver.", "Bak laksen i 10–15 minutter. Den er ferdig når den flaker seg.", "Damp brokkolien i sil over litt kokende vann, under lokk, i 4–5 minutter.", "Rør litt sitronsaft og en klype av saltet i rømmen. Bruk resten på poteter og brokkoli."], tips: "Bytt laks med sei eller torsk, eller bak tofu og kikerter hvis noen ikke spiser fisk." }) }
  ],
  V: { Q: 3.2, I: 2.6, S: 1.3 }, X: [[2.2, 1, 5, metQ], [1.1, 1, 4, ovnQ], [.9, 2, 5, vannSim], [.9, 3, 5, kjerneSim]],
  I: [{ b: "koking", n: [1, 4], sp: "Hva heter det når vannet ser slik ut?", d: `1 # fosskoke # fosskoking # 100 grader og store bobler. Passer til pasta.
2 # smaakoke # småkoking # Rundt 95 grader og små bobler. Passer til gryte og suppe.
2 # trekke # trekking # Rundt 85 grader, vannet koker ikke. Passer til fisk og kjøttkaker.
3 # posjere # posjering # Rundt 75 grader, vannet rører seg så vidt. Passer til egg uten skall.` }, { b: "varmemetoder", lett: 1, n: [1, 3], sp: "Hvilken varmemetode viser ruta med spørsmålstegn?", d: `1 # koke # koking # Maten ligger i vann på omtrent 100 grader.
1 # dampe # damping # Maten ligger over vannet, under lokk.
1 # steke # steking # Maten ligger i litt fett i en varm, flat panne.
1 # ovnsbake # baking i ovn # Varm luft er rundt hele maten.
2 # wokke # wokking # Små biter i bevegelse på svært sterk varme.
2 # grille # grilling # Sterk strålevarme nær maten gir mørke striper.
2 # mikro # oppvarming med mikrobølger # Vannet inni maten varmes direkte.` }, { b: "varmeoverforing", n: [3, 5], sp: "Hva heter denne måten varmen flytter seg på?", d: `3 # ledning # varmeledning # Varmen går fra plate til panne til mat gjennom berøring.
3 # stromning # varmestrømning # Varmt vann eller varm luft stiger og bærer varmen med seg.
3 # straaling # varmestråling # Varmen går gjennom lufta uten berøring, som fra grillen.` }],
  S: [{ n: [1, 3], sp: "Er det fuktig eller tørr varme?", k: ["Fuktig varme", "Tørr varme"], hint: "Er maten omgitt av vann eller damp?", t: `0 # koke poteter
0 # dampe brokkoli
0 # posjere egg
0 # la torsken trekke
0 # småkoke en gryte
0 # varme blåskjell under lokk med litt vann
1 # grille mais
1 # bake brød
1 # steke pannekaker
1 # riste brødskiver
1 # bake rotgrønnsaker på brett
1 # steke biff` }, { n: [2, 5], sp: "Kort og sterk varme, eller lang og rolig?", k: ["Kort og sterk", "Lang og rolig"], hint: "Mørt og tynt tåler rask varme. Seigt og hardt trenger tid.", t: `0 # tynne strimler av kyllingfilet
0 # sukkererter i wok
0 # en tynn biff av indrefilet
0 # tynne pizzaer
0 # reker som skal varmes
1 # høyrygg til gryterett # Høyrygg har mye bindevev som trenger tid.
1 # lammekjøtt med bein til fårikål
1 # tørkede bønner etter bløtlegging
1 # kraft av bein
1 # risgrøt # Risgrøt på høy varme svir seg i bunnen.
1 # bidos med reinkjøtt på bein` }, { n: [3, 5], sp: "Hva gjør du for å **beholde** mest vitamin C i grønnsakene?", k: ["Beholder mer", "Mister mer"], antall: 5, hint: "Vitamin C løser seg i vann og brytes ned av varme og luft.", t: `0 # dampe i kort tid
0 # spise dem rå
0 # bruke kokevannet i sausen
0 # koke dem i lite vann under lokk
0 # kutte dem rett før bruk
1 # koke dem lenge i mye vann
1 # holde dem varme i to timer
1 # kutte dem smått dagen før
1 # la dem ligge i vann i timevis` }],
  B: `1 # posjere # varme forsiktig i vann som så vidt rører seg, rundt 75 grader
1 # trekke # varme i vann rett under kokepunktet, rundt 85 grader
1 # småkoke # koke rolig med små bobler
2 # dampe # varme maten over kokende vann, under lokk
2 # wokke # steke små biter raskt på sterk varme mens du rører
3 # varmeledning # varmen går videre gjennom berøring
3 # varmestrømning # varmen følger med luft eller vann som beveger seg
3 # varmestråling # varmen går gjennom lufta uten berøring
4 # bindevev # seige hinner i kjøtt som blir myke av lang, fuktig varme
4 # røykpunkt # temperaturen der fett begynner å ryke
4 # forvelle # koke grønnsaker et øyeblikk og kjøle dem i kaldt vann`,
  K: `1 # Sett vannet i rekkefølge fra minst til mest varme. # vannet er lunkent|små bobler på bunnen|vannet småkoker|vannet fosskoker # Bobler av damp betyr at vannet er nær 100 grader.
2 # Slik får du en brun biff. # tørk kjøttet med papir|la panna bli skikkelig varm|ha i litt fett|legg i kjøttet og la det ligge i ro|snu det når undersiden er brun|la det hvile før du skjærer # Tørr overflate, varm panne og ro. Da får bruningen tid.
3 # Alt skal være ferdig samtidig. Hva må du sette på først, og hva sist? # kjøttgryte som småkoker|poteter som koker|fisk som trekker|babyspinat som bare skal falle sammen # Gryta tar over en time, potetene ca. 20 minutter, fisken noen få, og spinaten under ett minutt.
4 # Slik koker du grønne bønner som holder fargen. # kok opp rikelig med lettsaltet vann|kok bønnene i 3–4 minutter|løft dem opp i iskaldt vann|la dem renne av|varm dem raskt i panna før servering # Det kalde vannet stopper kokingen, så de holder seg grønne og sprø.
5 # Det brenner i ei gryte med fett. Hva gjør du? # legg på et lokk som dekker|skru av plata|la lokket ligge til gryta er kald|luft ut # Uten oksygen slokner flammene. Løfter du lokket for tidlig, kan det ta fyr igjen. Klarer du det ikke trygt: ut, og ring 110.`,
  Y: `1 # Vann koker ved [100|75|140] grader. Skrur du opp mer, blir det [ikke varmere|mye varmere].
2 # Fisk bør [trekke|fosskoke], for proteinet i fisk stivner ved [lav|svært høy] varme.
3 # Bruning begynner ved omtrent [140|75|100] grader. Derfor blir kokt mat [ikke brun|brunest].
4 # Seigt kjøtt har mye [bindevev|stivelse]. Det blir mykt av [lang, fuktig|kort, tørr] varme.
5 # Vitamin C [løser seg i vann|sitter bare i skallet]. Derfor mister du mindre når du [damper|koker lenge i mye vann].`,
  P: `1 # Kokende vann blir ikke varmere av at du skrur opp plata # Vann som fosskoker, er mye varmere enn 100 grader
1 # Maten får brun skorpe i panne og ovn # Maten får brun skorpe når den kokes lenge nok
2 # Seigt kjøtt blir mørt av lang småkoking # Seigt kjøtt blir mørt hvis du steker det raskt på høy varme
2 # Damping holder på mer vitamin C enn lang koking # Det har ikke noe å si hvor mye vann grønnsakene koker i
3 # Et lokk gjør at vannet koker fortere # Vann koker raskest uten lokk
3 # Våt overflate gir dårlig bruning # Kjøttet blir brunest når det er vått
4 # Varmluft krever ofte litt lavere temperatur # Varmluft krever høyere temperatur enn over- og undervarme
4 # Mikrobølger varmer vannet i maten # Mikrobølger varmer bare tallerkenen, og den varmer maten
5 # Brennende fett kveles med lokk # Brennende fett slokkes best med vann`,
  Q: `1 # Hvorfor blir ikke en kokt potet brun? # Vannet blir ikke varmere enn 100 grader # Poteten mangler saltet som gir brun farge|Vannet vasker bort den brune fargen|Poteten har for lite stivelse # Bruning krever omtrent 140 grader i overflaten. # # m:potet
1 # Hvordan vet du at fisken er ferdig? # Den flaker seg når du løfter med en gaffel # Den begynner å flyte opp i kokevannet|Den kjennes hard når du trykker på den|Den har mistet all lukt av fisk # Når kjøttet deler seg i flak, har proteinet stivnet. # # r:laks
1 # Hvilken metode er best når du skal varme én porsjon suppe raskt? # Mikrobølgeovn # Stekeovn på 200 grader|Grill|Damping over vann # Husk å røre om, så hele porsjonen blir rykende varm. # # k:mikrobolgeovn
1 # Hva skal aldri inn i mikrobølgeovnen? # Metall # Glass|Porselen|Bakepapir # Metall kan gi gnister og ta fyr. # # k:mikrobolgeovn
2 # Hvorfor tørker du en biff med papir før den skal i panna? # Fordi vann må dampe bort før den kan bli brun # Fordi papiret gir smak|Fordi våt biff ikke kan bli trygg|Fordi vannet gjør panna for varm # Så lenge overflaten er våt, holder den seg rundt 100 grader. # # m:biff
2 # Hva skjer hvis du legger alt kjøttet i panna på en gang? # Panna blir kald, og kjøttet koker # Kjøttet blir brunt dobbelt så fort|Kjøttet mister bindevevet|Panna slipper maten lettere # Stek i små omganger, så panna holder på varmen. # # k:stekepanne
2 # Hvilke av disse er **fuktige** varmemetoder? # koking|damping|posjering # grilling|steking i panne # I fuktig varme får maten varmen fra vann eller damp. # # b:varmemetoder
2 # Hvorfor bruker du lokk når du koker poteter? # Varmen holder seg, så det går mindre strøm # Lokket gjør at vannet kan bli 120 grader|Potetene får sprøere skall under lokk|Potetene suger til seg mindre salt # Uten lokk forsvinner mye av energien ut med dampen. # # k:lokk
3 # Kjøttkakene skal trekke i sausen, ikke koke. Hvorfor? # De blir jevnt gjennomvarme uten å sprekke # De blir brunere av å trekke enn av å koke|Sausen blir søtere når den ikke koker|Da holder det med 50 grader innerst # Ved sterk koking trekker proteinet seg hardt sammen. Kjøttkakene skal likevel opp i 75 grader innerst. # # r:kjottkaker
3 # Du tar på et pannehåndtak av stål og brenner deg. Hvordan kom varmen dit? # Ved varmeledning gjennom metallet # Ved varmestrømning i lufta under panna|Ved mikrobølger fra plata|Ved at stål lager varme selv # Metall leder varme godt. Tre og plast leder dårlig, og derfor lages mange håndtak av det.
3 # Hvorfor er dampet brokkoli ofte grønnere enn brokkoli som har kokt lenge? # Den har fått kortere tid i varmen # Dampen tilfører grønn farge til bladene|Koking fjerner saltet som gir farge|Damp er kaldere enn 50 grader # Lang varme bryter ned det grønne fargestoffet og gjør grønnsakene gråbrune. # # m:brokkoli
3 # Hvorfor blir gryterett av høyrygg bedre etter to timer enn etter tjue minutter? # Bindevevet er blitt til mykt gelatin # Kjøttet har blitt rått igjen|Alt fettet er blitt til vann|Saltet har fordampet # Etter tjue minutter har kjøttet trukket seg sammen, men bindevevet er fortsatt seigt. # # r:gryterett
3 # Hvilke grep sparer strøm på kjøkkenet? # lokk på kasserollen|vannkoker til tevannet|la ettervarmen gjøre det siste # størst mulig plate under en liten kasserolle|døra på gløtt når ovnen er på # Varme som slipper ut i rommet, varmer ikke maten.
4 # Oljen i panna begynner å ryke. Hva betyr det? # Den er for varm og tar til å brytes ned # Den er akkurat passe varm til tynn fisk|Den har vann i seg, og vannet koker nå|Den må stå litt til før du har i maten # Ta panna av varmen. Brent fett smaker beskt, og det er nær ved å kunne ta fyr. # # k:stekepanne
4 # Du damper og koker 200 g brokkoli hver for seg. Kokevannet blir grønt. Hva forteller fargen? # Stoffer har gått fra brokkolien til vannet # Vannet har blitt til klorofyll|Brokkolien er blitt giftig|Vannet har mistet næring # Går fargestoff ut i vannet, gjør andre stoffer det også, for eksempel vitamin C. # # m:brokkoli
4 # Hvorfor lar du steken hvile før du skjærer i den? # Saften fordeler seg og blir i kjøttet # Bakteriene trenger tid til å dø ut|Kjøttet må bli helt kaldt|Skorpa skal bli myk igjen # Skjærer du med en gang, renner mye av saften ut på fjøla.
4 # Hvorfor holder ikke «20 minutter» som fasit for en hel kylling? # Fordi størrelse og ovn avgjør tiden # Fordi kylling aldri blir ferdig|Fordi minutter er ulike i en ovn|Fordi kylling spises rosa # Mål kjernetemperaturen: 75 grader på det tykkeste stedet. # # k:steketermometer
4 # Hva er forskjellen på å steke i **over- og undervarme** og i **varmluft**? # Vifta flytter varm luft, så varmen går fortere over # Vifta blåser ut fuktighet, så maten ikke kan bli brun|Undervarme er kaldere enn det termostaten viser|Varmluft varmer bare maten nederst i ovnen # Luft i bevegelse gir raskere varmestrømning. Derfor senker du ofte temperaturen med 20 grader. # # k:komfyr
5 # Du har fem svært tynne biffer og en seig bogstek. Klassen har 45 minutter. Hva gjør dere? # Steker biffene og sparer bogen til en annen dag # Steker begge deler på høy varme|Koker biffene i 45 minutter|Damper bogen i ti minutter # Bogen trenger lang, fuktig varme. På 45 minutter blir den bare seig.
5 # Omeletten er brun utenpå, men rennende inni. Hva gjør du annerledes neste gang? # Lavere varme og lokk # Høyere varme og kortere tid|Mer salt i eggene|Kald panne og ingen fett # Med lavere varme rekker varmen inn før bunnen blir mørk. Lokket holder på varmen over eggene. # # r:omelett
5 # Hvorfor smaker de brune restene i bunnen av panna så godt i en saus? # De er fulle av smaksstoffer fra bruningen # De er rent salt|De er stivelse som er blitt til sukker|De er metall fra panna # Hell i litt vann eller kraft og skrap med en sleiv. Er restene svarte, smaker de brent, og da kaster du dem.
5 # Noen sier at mikrobølgeovnen «ødelegger næringen». Hva er det beste svaret? # Kort tid og lite vann gjør at mye vitamin C blir værende # Det stemmer, for strålene bryter ned alle vitaminene|Næringen øker, for mikrobølgene lager nye vitaminer|Det stemmer bare for mat som har vært frossen # Det er tiden, varmen og vannet som avgjør, ikke at varmen kommer fra mikrobølger. # # k:mikrobolgeovn
5 # Et brød er mørkt utenpå, men rått inni. Hvilken forklaring er mest sannsynlig? # Ovnen var for varm, og tiden for kort # Det var for mye gjær i deigen|Ovnen var for kald hele tiden|Brødet hadde for tykk skorpe fra før # Varmen må rekke inn til midten. Senk temperaturen og stek lenger. # # r:brod`,
  rask: `Vann koker? # 100 °C # 75 °C|140 °C|120 °C
Bruning starter? # 140 °C # 60 °C|80 °C|100 °C
Over vann, med lokk? # dampe # steke|grille|wokke
Fisk skal? # trekke # fosskoke|wokkes|ristes
Egg uten skall? # posjere # grille|bake|dampe
Varme ved berøring? # ledning # stråling|strømning|jevning
Varme fra glørne? # stråling # ledning|strømning|damping
Varm luft stiger? # strømning # ledning|stråling|bruning
Aldri i mikroen? # metall # glass|porselen|papir
Aldri på fettbrann? # vann # lokk|deksel|kasserollelokk
Trekke er ca.? # 85 °C # 45 °C|100 °C|120 °C`
});

/* ============================== 5. DEIGER ============================== */
const HEVEMID = R(`boller # gjær
rundstykker # gjær
pizzabunn # gjær
skoleboller # gjær
loff # gjær
muffins # bakepulver
vafler # bakepulver
scones # bakepulver
sukkerbrød # luft i pisket egg
marengs # luft i pisket egg
vannbakkels # damp
butterdeig # damp`);
const HMFORK = { "gjær": "Gjæren lever av sukker i deigen og lager gass. Det tar tid, og derfor må deigen heve.", "bakepulver": "Bakepulver lager gass når det blir vått og varmt. Røra stekes derfor med en gang.", "luft i pisket egg": "Luftboblene er pisket inn i eggene og blir større av varmen. Vend melet forsiktig inn.", "damp": "Vannet i deigen blir til damp i den varme ovnen. Dampen blåser deigen opp eller presser lagene fra hverandre." };
const heveQ = (r, n) => { const [b, m] = r.av(HEVEMID); return { type: "valg", sp: `Hva er det **viktigste** som får ${b} til å heve?`, svar: stor1(m), feil: Object.keys(HMFORK).filter(x => x !== m).map(stor1), losning: HMFORK[m], hint: "Må deigen stå og heve, piskes eggene lenge, eller stekes røra med en gang?" }; };
const grovQ = (r, n) => {
  const tot = r.av(n < 5 ? [500, 800, 1000] : [600, 700, 800, 900]), p = r.av(n < 4 ? [20, 40, 60, 80] : [15, 25, 30, 45, 55, 65, 70, 90]), s = tot * p / 100, k = p <= 25 ? 0 : p <= 50 ? 1 : p <= 75 ? 2 : 3, N = ["Fint", "Halvgrovt", "Grovt", "Ekstra grovt"], reg = `${tall(s)} : ${tall(tot)} = ${tall(p / 100)} = ${p} %`;
  if (r.sjanse(.5)) return { type: "tall", sp: `I deigen er det **${tall(s)} g sammalt mel** og **${tall(tot - s)} g siktet mel**. Hvor mange prosent av melet er sammalt?`, svar: p, enhet: "%", hvis: p !== 50 ? { [tall(runde(s / (tot - s) * 100, 1))]: "Du har delt på det siktede melet. Del på **alt** melet." } : undefined, losning: `Alt melet: ${tall(s)} + ${tall(tot - s)} = ${tall(tot)} g. ${reg}.`, hint: "Legg sammen alt melet først." };
  return { type: "valg", sp: `Et brød har **${tall(s)} g sammalt mel** og **${tall(tot - s)} g siktet mel**. Hva kan det kalles på brødskalaen?`, svar: N[k], feil: N.filter((_, i) => i !== k), losning: `${reg} sammalt. **${N[k]}** er ${["0–25", "26–50", "51–75", "76–100"][k]} %.`, hint: "Regn ut hvor stor del av alt melet som er sammalt. Grensene er 25, 50 og 75 prosent." };
};
const heveSim = (r, n) => {
  const v = r.sjanse(.5), mulig = (o, k, l) => l.filter(x => { const p = { ...o, [k]: x }, g = SIM.hevedeig.verdi(p).ganger; return g >= 1.9 && g <= 2.3 && SIM.hevedeig.les(p)[2][1] === "ferdig hevet"; });
  if (v) { const temp = r.av([20, 24, 27, 30, 35]), l = mulig({ temp }, "min", Array.from({ length: 37 }, (_, i) => i * 5)); if (l.length) return { type: "sim", sp: `Deigen står i **${temp} grader**. Hvor lenge må den heve før den er omtrent **dobbelt så stor**? Still inn tiden.`, sim: "hevedeig", vis: ["min"], start: { temp, min: 10 }, maal: { ganger: [1.9, 2.3], min: [l[0], l[l.length - 1]] }, riktige: { min: r.av(l) }, losning: `I modellen tar det omtrent ${l[0]}${l.length > 1 ? `–${l[l.length - 1]}` : ""} minutter ved ${temp} grader. Er det kaldere, tar det lengre tid. Se på deigen, ikke bare på klokka.`, hint: "Flytt tiden til deigen når streken for dobbelt." }; }
  const min = r.av([45, 60, 75]), l = mulig({ min }, "temp", Array.from({ length: 61 }, (_, i) => i));
  return { type: "sim", sp: `Du har **${min} minutter** til hevingen. Hvilken temperatur gjør deigen omtrent **dobbelt så stor** på den tiden?`, sim: "hevedeig", vis: ["temp"], start: { temp: r.av([5, 55]), min }, maal: { ganger: [1.9, 2.3] }, riktige: { temp: r.av(l) }, losning: `Lunkent er best. Under 10 grader arbeider gjæren svært sakte, og rundt 50 grader dør den. Her passer det for eksempel med ${l[Math.floor(l.length / 2)]} grader.`, hint: "For kaldt går sakte. For varmt dreper gjæren." };
};
const deigTall = (r, n) => {
  const v = r.hel(1, 4);
  if (v === 1) { const dl = r.hel(3, 14); return { type: "tall", sp: `1 dl hvetemel veier 60 gram. Hvor mange gram er **${dl} dl** hvetemel?`, fig: F.kjokkenvekt({ g: "?", ting: "mel" }), svar: dl * 60, enhet: "g", losning: `${dl} · 60 g = **${tall(dl * 60)} g**. Vekt er sikrest når du baker, for mel kan ligge løst eller tett i målet.`, hint: `Gang 60 med ${dl}.` }; }
  if (v === 2) { const g = r.av([8, 12, 16, 20, 24]), til = r.av([.5, 1.5, 2, 2.5, 3]), mel = g * 40; return { type: "tall", sp: `Oppskriften gir ${g} rundstykker og bruker ${tall(mel)} g mel. Du vil ha **${g * til}** rundstykker. Hvor mye mel trenger du?`, svar: mel * til, enhet: "g", losning: `Ett rundstykke bruker ${tall(mel)} : ${g} = 40 g mel. ${g * til} · 40 g = **${tall(mel * til)} g**.`, hint: "Hvor mye mel går det til ett rundstykke?" }; }
  if (v === 3) { const p = r.av([.5, 1, 1.5, 2]); return { type: "tall", sp: `En pakke fersk gjær er 50 gram. Oppskriften bruker **${F.mengde(p)} ${p > 1 ? "pakker" : "pakke"}**. Hvor mange gram er det?`, svar: 50 * p, enhet: "g", fig: figur("m:gjaer"), losning: `${tall(p)} · 50 g = **${tall(50 * p)} g**. Én pakke tørrgjær hever like mye som 50 g fersk gjær.`, hint: "En halv pakke er 25 gram." }; }
  const n1 = r.av([4, 5, 6]), vekt = r.av([60, 70, 80, 90]), stk = r.av([10, 12, 15, 16]); return { type: "tall", sp: `Deigen veier **${tall(vekt * stk)} gram**. Du vil lage ${stk} like store rundstykker. Hvor mye skal hvert emne veie?`, fig: F.kjokkenvekt({ g: "?", ting: "" }), svar: vekt, enhet: "g", losning: `${tall(vekt * stk)} : ${stk} = **${vekt} g**. Like store emner blir ferdige samtidig.`, hint: "Del vekten av deigen på antallet." };
};
// Hva gikk galt? symptom # årsak # andre årsaker # hva du gjør neste gang
const BAKEFEIL = R(`Brødet er lite og tett # Deigen hevde for kort tid # Ovnen var for varm|Det var for mye vann i deigen|Brødet ble avkjølt på rist # Vent til deigen er omtrent dobbelt så stor. # r:brod
Bollene fløt ut og falt sammen i ovnen # De etterhevde for lenge # Det var for lite sukker i deigen|De ble eltet for lenge|Ovnen var for varm # Gluten-nettet ble strukket for langt og ga etter. # r:boller
Deigen hevde ikke i det hele tatt # Væsken var så varm at gjæren døde # Deigen var eltet litt for lite|Det var litt for lite salt|Melet var for hvitt # Bruk lunken eller kald væske, og kjenn på den med fingeren. # m:gjaer
Muffinsene ble seige med lange ganger inni # Røra var rørt for lenge # Det var for mye egg i røra|Ovnen var for kald|Det var for mye sukker # Rør bare til melet er borte, ellers bygger du gluten-nett. # r:muffins
Sukkerbrødet falt sammen på midten # Ovnsdøra ble åpnet for tidlig # Eggene var pisket for lenge|Det var for mye mel i røra|Formen var smurt med smør # Kald luft får boblene til å trekke seg sammen før de har stivnet. # k:kakeform
Brødet har sprukket på siden # Det etterhevde for kort tid # Det var for mye gjær i det|Skorpa var for myk|Det ble avkjølt for fort # Deigen vokste videre i ovnen etter at skorpa hadde stivnet. # r:brod
Rundstykkene er tørre og smuldrer # Det var for mye mel i deigen # De etterhevde for lenge|Det var for mye vann i deigen|Gjæren var for fersk # Ha i det siste melet litt etter litt. Deigen skal være myk. # m:rundstykke
Vaflene er flate og smaker såpe # Røra hadde natron, men ikke noe surt # Røra hadde svellet for lenge|Jernet var for varmt|Røra hadde for mye egg # Natron trenger syre, for eksempel kefir. Ellers blir smaken besk og såpeaktig. # r:vafler`).map(([s, a, f, h, b]) => ({ s, a, f: D(f), h, b }));
const feilQ = (r, n) => { const x = r.av(BAKEFEIL); return { type: "valg", sp: `${x.s}. Hva er den mest sannsynlige grunnen?`, fig: figur(x.b), svar: x.a, feil: x.f, losning: `**${x.a}.** ${x.h}`, hint: "Tenk på hva gassen, gluten og varmen gjør i deigen." }; };
lag({
  id: "mh8-deiger", kap: "Kjøkkenet som arbeidsplass", navn: "Deiger: gluten og heving", ikon: "🥖", om: "Hva som skjer i bollen, og hvorfor brødet blir luftig.",
  forklar: () => [
    { t: "Bland mel og vann, og du får klister. Elt det i ti minutter, og du får en glatt ball som spretter tilbake når du trykker på den. Ingenting er tilsatt. Hva har skjedd?", f: rad([[F.mat("hvetemel"), "mel"], [F.mat("vann"), "vann"], [F.rett("brod"), "og litt arbeid"]], 105) },
    { t: "I hvete, rug og bygg finnes proteiner som binder seg sammen når de blir våte og blir eltet. De danner et seigt nett som heter **gluten**. Nettet er som tusen små ballonger som holder på gassen. Trykk på bildene og sammenlign.", f: F.bilde("gluten", { utforsk: true }) },
    { t: "Melet avgjør hvor sterkt nettet blir. **Hvete** gir det sterkeste. **Rug og bygg** gir svakere nett. **Sammalt mel** har med skallet, og de skarpe skallbitene skjærer i nettet.\n\nDerfor blander vi ofte grovt mel med siktet hvetemel: Da får du både fiber og luft.", f: F.bilde("korn", { navn: true }) },
    { t: "Et nett uten gass blir et knekkebrød. Luften kan komme på fire måter. Trykk på dem. Hvilken av dem er levende?", f: F.bilde("heving", { utforsk: true }) },
    { t: "**Gjær** er en liten sopp. Den lever av sukker fra melet og lager gassen karbondioksid. Still på temperaturen: Hva skjer i kjøleskapet, i et lunkent rom og ved 55 grader?\n\nVarmere er altså ikke alltid bedre. Rundt 50 grader dør gjæren.", f: F.sim("hevedeig", { temp: 25, min: 60 }) },
    { t: "**Bakepulver** er natron, et surt pulver og litt stivelse. Når det blir vått og varmt, kommer gassen med en gang. Da må røra i ovnen, ikke stå og vente.\n\nMuffins skal dessuten være møre. Rør bare til melet er borte. Elter du røra, lager du gluten, og da blir de seige.", f: rad([[F.mat("gjaer"), "langsom, trenger tid"], [F.mat("bakepulver"), "rask, stekes straks"]], 140) },
    { t: "Hvert steg i brødbakingen har en grunn. **Elting** bygger nettet. **Heving** gir gass og smak. **Forming** gir spenning i overflaten. **Etterheving** erstatter gassen du presset ut. **Varmen** får gassen til å utvide seg, og så stivner alt.", f: F.bilde("deigsteg", { navn: true }) },
    { t: "Grove rundstykker er en god første gjærdeig. 400 av 700 gram mel er sammalt. Det er 57 prosent, altså «grovt».", f: F.oppskrift({ tittel: "Grove rundstykker", porsjoner: 16, enhet: "stykker", tid: "2 t 15 min", ovn: "225 grader", bilde: F.mat("rundstykke"), ting: [[400, "g", "sammalt hvetemel"], [300, "g", "siktet hvetemel"], [0.5, "pk.", "gjær (25 g fersk)"], [1.5, "ts", "salt"], [2, "ss", "rapsolje"], [5, "dl", "lunkent vann"]], utstyr: ["bakebolle", "kjøkkenvekt", "stekebrett", "rist"], steg: ["Løs gjæren i det lunkne vannet. Det skal kjennes verken varmt eller kaldt på fingeren.", "Ha i olje, salt og nesten alt melet. Elt i 15 minutter for hånd eller 10 i maskin, og ha i resten av melet litt etter litt. Deigen skal være myk.", "Dekk bollen, og la deigen heve til den er omtrent dobbelt så stor, rundt en time.", "Del deigen i 16 emner på omtrent 80 gram. Trill dem glatte, og legg dem på brettet.", "Etterhev under klede i 30 minutter. Sett ovnen på 225 grader.", "Stek midt i ovnen i 12–15 minutter. De er ferdige når det låter hult når du banker på undersiden.", "Avkjøl på rist, så bunnen ikke blir fuktig."], tips: "Frys det du ikke spiser samme dag. Rug og bygg har også gluten, så til en med cøliaki må du bruke glutenfritt mel og en egen oppskrift." }) },
    { t: "**Gjør dette på kjøkkenet:** Ta en liten klump hvetedeig, og elt den under rennende vann. Stivelsen renner bort som hvitt vann, og igjen i hånden har du noe som ligner tyggegummi. Det er gluten.\n\nTest eltingen: Strekk en bit deig tynt mellom fingrene. Kan du nesten se gjennom den uten at den ryker, er den ferdig." }
  ],
  V: { Q: 3, I: 1.8, S: 1.2 }, X: [[1.3, 1, 4, heveQ], [1.5, 3, 5, grovQ], [.9, 2, 5, heveSim], [1.6, 1, 5, deigTall], [1.5, 2, 5, feilQ]],
  I: [{ b: "deigsteg", lett: 1, n: [1, 2], sp: "Hva heter steget i ruta med spørsmålstegnet?", o: { nr: false }, d: `1 # blande # blandingen # Mel, vann, gjær og salt møtes i bollen.
1 # elte # eltingen # Gluten bindes sammen til et nett.
1 # heve # hevingen # Gjæren lager gass, og deigen vokser.
2 # forme # formingen # Deigen deles og får fasong.
2 # etterheve # etterhevingen # Deigen vokser en gang til på brettet.
1 # stek # stekingen # Gassen utvider seg, og skorpa blir brun.` }, { b: "heving", n: [2, 5], sp: "Hva gir luft i ruta med spørsmålstegnet?", d: `2 # gjaer # gjær # En levende sopp som lager gass av sukker.
2 # bakepulver # bakepulver # Gir gass så snart det blir vått og varmt.
3 # pisket # innpisket luft # Boblene blir slått inn i egg med en visp.
3 # damp # vanndamp # Vannet i deigen fordamper og løfter lagene.` }, { b: "korn", n: [3, 5], d: `3 # skall # skallet (kliet) # Her er det meste av fiberen.
3 # hvite # frøhviten # Den er full av stivelse og blir til siktet mel.
3 # kim # kimen # Herfra kan en ny plante vokse. Den har fett og vitaminer.
4 # sammalt # sammalt mel # Hele kornet er malt.
4 # siktet # siktet mel # Skall og kim er siktet bort.` }],
  S: [{ n: [1, 4], sp: "Inneholder melet eller kornet gluten?", k: ["Har gluten", "Har ikke gluten"], hint: "Tre kornslag er viktige å huske: hvete, rug og bygg.", t: `0 # hvetemel
0 # sammalt hvete
0 # rugmel
0 # byggmel
0 # spelt # Spelt er en type hvete.
0 # couscous # Couscous lages av hvete.
1 # mais
1 # ris
1 # bokhvete # Bokhvete er ikke i slekt med hvete, selv om navnet ligner.
1 # potetmel
1 # kikertmel
1 # hirse` }, { n: [2, 5], sp: "Hva gjør dette med hevingen?", k: ["Går fortere", "Går saktere eller stopper"], hint: "Gjæren er levende. Hva trives den med?", t: `0 # lunkent rom, 27 grader
0 # mer gjær i deigen
0 # litt sukker i deigen
0 # lunkent vann i stedet for kaldt
1 # deigen står i kjøleskapet # Kaldheving over natten gir mer smak, og passer når du vil ha ferskt brød om morgenen.
1 # svært mye sukker og smør # Mye sukker binder vannet, så gjæren strever. Derfor trenger bolledeig mer gjær.
1 # vann på 60 grader # Da dør gjæren.
1 # mye ekstra salt
1 # halvparten så mye gjær` }],
  B: `1 # elte # arbeide deigen til den blir glatt og seig
1 # heve # la deigen stå mens gjæren lager gass
1 # emne # en deigbit som er klar til å formes eller stekes
2 # gluten # et seigt nett av proteiner fra hvete, rug og bygg
2 # gjær # en liten sopp som lager gass av sukker
2 # sammalt mel # mel der hele kornet er med
3 # siktet mel # mel der skall og kim er tatt bort
3 # natron # hevemiddel som må ha noe surt for å virke godt
3 # karbondioksid # gassen som får bakst til å heve
4 # surdeig # deig som heves av ville gjærsopper og melkesyrebakterier
4 # cøliaki # sykdom der gluten skader tarmen
4 # kaldheving # lang heving i kjøleskapet, ofte over natten`,
  K: `1 # Sett brødbakingen i rekkefølge. # bland mel, vann, gjær og salt|elt deigen|la den heve|form brødet|la det etterheve|stek det # Elting bygger nettet, heving fyller det med gass.
2 # Slik lager du muffins. # bland det tørre for seg|bland egg, melk og smør for seg|rør det sammen til melet er borte|fyll formene|stek med en gang # Bakepulveret begynner å virke når det blir vått, så vent ikke for lenge.
3 # Hva skjer inne i brødet når det kommer i ovnen? # gassboblene blir varme|brødet vokser litt til|gluten og stivelse stivner|skorpa tørker og blir brun # Brødet må vokse før det stivner. Derfor er ovnen varm fra starten.
4 # Du vil ha ferske rundstykker klokka 8 om morgenen. Sett arbeidet i rekkefølge. # elt deigen om kvelden med lite gjær|sett den tildekket i kjøleskapet|form rundstykkene om morgenen|la dem etterheve mens ovnen blir varm|stek dem # Kulden gjør hevingen langsom, og natten gir god smak.
5 # Sett melene i rekkefølge etter hvor luftig brødet vanligvis blir, fra tettest til luftigst. # bare rugmel|bare sammalt hvetemel|halvt sammalt og halvt siktet hvetemel|bare siktet hvetemel # Jo sterkere gluten-nett, desto mer gass holder brødet på.`,
  Y: `1 # Gjæren lager [gass|salt|protein], og [gluten|sukkeret|vannet] holder på den, så deigen vokser.
2 # Væsken til gjærdeigen skal være [lunken|kokende]. Er den for varm, [dør|vokser] gjæren.
3 # Sammalt mel gir mer [fiber|gluten-nett], men brødet blir ofte [tettere|luftigere] enn med siktet mel.
4 # Bakepulver består av natron, et [surt|salt|søtt] pulver og [stivelse|gjær]. Det virker når det blir [vått og varmt|kaldt og tørt].
5 # Muffinsrøre skal røres [lite|lenge], for vi vil ha [lite|mye] gluten. Brøddeig skal eltes [lenge|lite], for vi vil ha [et sterkt nett|et svakt nett].`,
  P: `1 # Gjær er levende # Gjær er et pulver av salt og stivelse
1 # Elting gjør deigen seig og elastisk # Elting gjør deigen varm, og det er derfor den hever
2 # Vann på 60 grader dreper gjæren # Jo varmere vannet er, desto raskere hever deigen
2 # Bakepulver virker uten at deigen må heve først # Bakepulver trenger en times heving
3 # Skallbitene i sammalt mel gjør gluten-nettet svakere # Sammalt mel gir alltid et høyere og luftigere brød
3 # Rug og bygg har også gluten # Bare hvete har gluten
4 # Muffins blir seige hvis de røres for lenge # Muffins blir luftigere jo mer du rører
4 # En mørk farge betyr ikke at brødet er grovt # Brunt brød er alltid grovt
5 # En deig kan heve i kjøleskapet, bare saktere # En deig hever ikke i kjøleskapet`,
  Q: `1 # Hva er **gluten**? # Et seigt nett av proteiner i deigen # En slags gjær som finnes i melet|Sukkeret som gjæren lever av|Gassen som gjør brødet luftig # Nettet bygges når mel, vann og elting møtes. # # b:gluten
1 # Hvorfor skal deigen heve? # Så gjæren får tid til å lage gass # Så saltet får tid til å fordampe|Så melet rekker å bli hvitere|Så deigen blir kald før steking # Gassen fanges i gluten-nettet, og deigen blir luftig.
1 # Hvordan ser du at deigen er ferdig hevet? # Den er omtrent dobbelt så stor # Den er blitt hard|Den har fått brun skorpe|Den er halvparten så stor # Trykk forsiktig med en finger. Går gropa sakte tilbake, er den klar.
1 # Hva skal du bruke for å måle mel mest nøyaktig? # Kjøkkenvekt # Litermål|En kaffekopp|Øyemål # 1 dl mel kan veie fra 60 gram og oppover, etter hvor hardt det er pakket. # # k:kjokkenvekt
2 # Hvorfor kan du ikke lage et høyt brød av bare maismel? # Mais danner ikke gluten # Mais har ikke stivelse|Mais dreper gjæren|Mais kan ikke males # Uten nett lekker gassen ut. Tortilla av mais er derfor et flatt brød. # # m:mais
2 # Oppskriften sier «lunkent vann». Hva kjenner fingeren? # Verken varmt eller kaldt # Så varmt at det svir|Iskaldt|Varmt som en badestamp # Omtrent 37 grader er det samme som kroppen din. Kaldt vann går også, men da tar hevingen lengre tid.
2 # Hvorfor setter du brødet på **rist** når det er ferdig? # Så dampen slipper ut under # Så det hever videre|Så skorpa blir mykere|Så det blir varmt lenger # Ligger brødet på fjøla, blir bunnen våt av dampen. # # k:rist
2 # Hva får boblene i vaffelrøre til å komme? # Bakepulver # Gjær som har hevet|Salt|Kaldt smør # Vafler stekes med en gang, og da må hevemiddelet være raskt. # # r:vafler
3 # Hvorfor blir brød av bare sammalt mel ofte tettere? # Skallbitene skjærer i gluten-nettet # Sammalt mel mangler stivelse og protein|Fiberen dreper gjæren før den hever|Sammalt mel suger ikke opp noe vann # Bland inn siktet hvetemel, og la deigen hvile, så suger skallet opp vann og blir mykere. # # b:grovhet
3 # Hvorfor stekes muffins straks, mens rundstykker får heve? # Bakepulver gir gass med en gang, gjær bruker tid # Muffins er søtere enn rundstykker|Rundstykker har mer salt|Muffinsformene tåler ikke å stå # Venter muffinsrøra, forsvinner mye av gassen før den kommer i ovnen. # # r:muffins
3 # En bakst har natron, men ikke bakepulver. Hva må den ha i tillegg? # Noe surt, som kefir # Noe salt, som ost|Noe kaldt, som is|Noe fett, som olje # Natron og syre lager gass sammen. Bakepulver har syren i seg fra før.
3 # Et brød er brunt, men ingredienslista begynner med «hvetemel (siktet)» og har «maltekstrakt». Er det grovt? # Nei, fargen kommer fra malten # Ja, brunt betyr grovt~Farge sier ikke noe sikkert. Se på brødskalaen.|Ja, all hvete er grov|Nei, grove brød er alltid svarte # Det er mest av det som står først. Se etter andelen sammalt mel eller hele korn. # # m:grovbrod
3 # Hvorfor er etterheving viktig når rundstykkene er formet? # Fordi formingen har presset ut gass # Fordi saltet må tine|Fordi melet er rått|Fordi skorpa skal bli hard før ovnen # Etterhevingen fyller boblene på nytt, så de blir lette.
4 # Hvorfor er gjærdeig med mye sukker og smør, som boller, tregere til å heve? # Sukkeret binder vann, og fettet gjør nettet svakere # Gjæren kan ikke bruke sukker som mat i det hele tatt|Smøret gjør deigen så kald at gjæren dør|Sukkeret er surt og stopper hevingen helt # Derfor bruker mange bolleoppskrifter en hel pakke gjær. # # r:boller
4 # Du skal bake til en med **cøliaki**. Hva er det tryggeste? # Glutenfritt mel, rene redskaper og egen form # Speltmel, for det er en eldre og mildere kornsort~Spelt er en type hvete og har gluten.|Vanlig mel, men kortere tid i eltemaskinen|Rugmel, for rug er ikke i slekt med hvete~Rug har også gluten. # Også smuler av vanlig mel kan skade tarmen. # # x:glutenfri
4 # Hvorfor legger noen ei skål med vann i ovnen når de steker brød? # Dampen holder skorpa myk en stund, så brødet kan vokse # Vannet kjøler ned ovnen, så brødet ikke blir brent under|Dampen får gjæren til å leve lenger enn den ellers ville|Vannet trekker inn i deigen, så brødet blir tyngre # Stivner skorpa for tidlig, sprekker brødet på siden.
4 # Kaldheving i kjøleskapet over natten: Hva er fordelene? # mer smak|ferskt brød om morgenen|mindre gjær trengs # deigen trenger ikke mel|gluten forsvinner # Sakte heving gir gjæren tid til å lage smaksstoffer. Gluten blir værende i deigen.
4 # Hvorfor er **scones** møre, mens pizzabunn er seig? # Sconesdeig røres kort, pizzadeig eltes lenge # Scones har mer gluten i melet enn pizza har|Pizza stekes på lavere varme enn scones|Sconesdeig har mer salt, og salt gir møre brød # Kort arbeid gir lite gluten. Lang elting gir et sterkt nett du kan strekke. # # r:pizza
5 # Deigen din er klissete. Du er fristet til å helle på 2 dl mel til. Hva er lurest først? # Elte litt til, eller la den hvile i ti minutter # Ha i alt melet, for deig skal aldri være klissete|Ha i mer gjær, så suger den opp vannet|Sette den i ovnen, så tørker den av seg selv # Melet trenger tid til å suge opp vannet. For mye mel gir tørt brød.
5 # Du har glemt gjæren og merker det etter eltingen. Hva kan redde deigen? # Kna inn gjær rørt ut i litt lunkent vann # Sette deigen i ovnen likevel|Ha i eddik|Pakke deigen i plast og håpe # Det går fint å kna inn gjær sent. Eller kjevl deigen tynt og stek flate brød i ei tørr panne.
5 # Hvorfor blir brødet høyere når ovnen er skikkelig varm **før** det settes inn? # Boblene utvider seg før skorpa stivner # Varm ovn lager mer gluten|Kald ovn suger ut saltet|Gjæren våkner først ved 200 grader # De første minuttene vokser brødet mye. Etterpå stivner gluten og stivelse. # # k:komfyr
5 # To deiger er like, men den ene fikk vann på 15 grader og den andre på 37. Etter en time er den siste dobbelt så stor. Hva er riktig å si? # Den kalde deigen trenger bare mer tid # Gjæren i den kalde deigen er død|Den kalde deigen mangler gluten|Den varme deigen har mer gjær i seg # Kulde bremser gjæren uten å drepe den.
5 # Hva skal bort, og hva skal inn, når du vil gjøre en bolleoppskrift grovere uten at bollene blir tunge? # Bytte en tredel av det siktede melet med fint sammalt mel # Bytte alt melet med grov rug|Ta bort halve væsken|Doble mengden smør # Da får du mer fiber, og det siktede melet holder fortsatt på gassen. Grovt mel suger mer, så litt ekstra væske kan trengs. # # r:boller`,
  rask: `Levende hevemiddel? # gjær # natron|bakepulver|salt
Nettet i deigen? # gluten # stivelse|sukker|fiber
Gjær dør ved? # 50 °C # 10 °C|20 °C|30 °C
Hele kornet er med? # sammalt # siktet|bleket|finmalt
Natron trenger? # syre # salt|smør|sukker
Muffins heves av? # bakepulver # gjær|surdeig|damp
Har ikke gluten? # ris # rug|bygg|spelt
Har gluten? # bygg # mais|ris|hirse
50 g gjær er? # 1 pakke # 2 pakker|en halv|3 pakker
Deigen skal bli? # dobbelt så stor # halvparten|like stor|firedobbel
Avkjøles på? # rist # fat|plast|klut
51–75 % sammalt? # grovt # fint|halvgrovt|ekstra grovt`
});

/* ============================== 6. SMAKE TIL ============================== */
// Rett # hva som er galt # tiltaket # dårligere tiltak # hvorfor # figur
const JUSTER = R(`Tomatsuppa # smaker skarpt og surt # Litt sukker eller fløte # Mer sitronsaft|Litt eddik|Mer vann # Sødme og fett demper det sure. Ta en halv teskje om gangen. # r:suppe
Linsegryta # smaker flatt og kjedelig # En klype salt og litt sitron # Mer vann|En skje mel|Mer kokt ris # Salt løfter de andre smakene, og syre gjør dem friskere. # r:dal
Gryteretten # smaker altfor salt # Mer usaltet væske og grønnsaker # Mer salt, så du venner deg|En skje eddik|Lengre koking uten lokk # Salt kan ikke tas ut. Du må gjøre mengden mat større. Koking uten lokk gjør den enda saltere. # r:gryterett
Kjøttsausen # er tynn og mangler dybde # Litt tomatpuré og småkoking uten lokk # Mer vann og kortere koking|En skje sukker|Mye pepper # Vannet damper bort, og umami fra tomatpuréen gir fylde. # r:pasta
Karrien # er for sterk # Yoghurt eller kokosmelk # Et glass vann i gryta|Mer chili|En klype salt # Kapsaicin i chili løses i fett, ikke i vann. # r:karri
Råkosten # er søt og litt tam # Sitronsaft # Honning|Mer eple|Rosiner # Syre skjærer gjennom sødmen og gir friskhet. # r:rakost
Fiskesuppa # kjennes tung og fet # Sitronsaft og friske urter # Mer fløte|En klatt smør|Mer mel # Syre letter følelsen av fett. # r:fiskesuppe
Vinaigretten # er så sur at det napper # Mer olje # Mer eddik|Mer sitron|Mer vann # Olje demper det sure. Vanlig start er tre deler olje til én del eddik. # r:salat
Bønnegryta # smaker litt bittert av kakao og svidd paprikapulver # En klype sukker og litt salt # Mer kakao|Lengre steking av krydderet|Mer vann # Både salt og sødme demper det bitre. # r:chili
Den stekte risen # smaker tomt # Soyasaus # Vann|Melk|Sukker # Soyasaus gir både salt og umami på en gang. # r:stektris
Hummusen # er tørr og smaker mest kikert # Olje, sitron og salt # Flere kikerter|Mel|Mer tørket løk # Fett gjør den kremet, syre gjør den frisk, og salt samler smakene. # r:hummus
Kålen i woken # smaker bittert # Litt honning og soyasaus # Mer kål|Sitronskall|Svart te # Sødme og salt demper det bitre i kål. # r:wok`).map(([ret, hva, s, f, h, b]) => ({ ret, hva, s, f: D(f), h, b }));
const justQ = (r, n) => { const x = r.av(JUSTER); return { type: "valg", sp: `${x.ret} ${x.hva}. Hva prøver du først?`, fig: figur(x.b), svar: x.s, feil: x.f, losning: `**${x.s}.** ${x.h}`, hint: "Hvilken smak er det for mye av, eller for lite? Hva demper eller løfter den?" }; };
const SMAKER = ["Søtt", "Salt", "Surt", "Bittert", "Umami"];
const SMAKMAT = [["honning", 0, "honning"], ["sukker", 0, "sukker"], ["druer", 0, "drue"], ["moden mango", 0, "mango"], ["feta", 1, "fetaost"], ["spekeskinke", 1, "spekeskinke"], ["skinke", 1, "skinke"], ["sitron", 2, "sitron"], ["eddik", 2, "eddik"], ["rips", 2, "rips"], ["lime", 2, "lime"], ["yoghurt naturell", 2, "yoghurt"], ["ren kakao", 3, "kakao"], ["rosenkål", 3, "rosenkal"], ["grønnkål", 3, "gronnkal"], ["parmesan", 4, "parmesan"], ["sjampinjong", 4, "sopp"], ["kjøttkraft", 4, null]];
const smakQ = (r, n) => {
  if (r.sjanse(.5)) { const [navn, s, m] = r.av(SMAKMAT.filter(x => x[2])); return { type: "valg", sp: `Hvilken grunnsmak er tydeligst i **${navn}**?`, fig: F.mat(m, { b: 110 }), svar: SMAKER[s], feil: r.trekk(SMAKER.filter((x, i) => i !== s && !(s === 4 && i === 1) && !(s === 1 && i === 4)), 3), losning: `**${stor1(navn)}** kjennes mest **${SMAKER[s].toLowerCase()}**. De fleste råvarer har flere smaker på en gang, men én er sterkest.`, hint: "Tenk på hva som skjer i munnen når du smaker." }; }
  const l = [0, 1, 2, 3, 4].map(i => r.av(SMAKMAT.filter(x => x[1] === i))); return { type: "par", sp: "Hvilken grunnsmak er tydeligst i hver råvare?", par: r.bland(l).map(x => [stor1(x[0]), SMAKER[x[1]]]), losning: l.map(x => `**${stor1(x[0])}:** ${SMAKER[x[1]].toLowerCase()}`).join("\n") };
};
const dressQ = (r, n) => {
  const forh = n < 4 ? 3 : r.av([2, 3, 4]), e = r.av([1, 2, 3, 4, 5]), v = r.hel(1, 3), enh = "ss";
  if (v === 1) return { type: "tall", sp: `En dressing skal ha **${forh} deler olje til 1 del eddik**. Du bruker ${e} ss eddik. Hvor mange spiseskjeer olje?`, svar: forh * e, enhet: enh, losning: `${forh} · ${e} = **${forh * e} ss olje**.`, hint: "For hver skje eddik trenger du flere skjeer olje." };
  if (v === 2) return { type: "tall", sp: `En dressing skal ha **${forh} deler olje til 1 del sitronsaft**. Til klassen bruker dere ${forh * e} ss olje. Hvor mange spiseskjeer sitronsaft?`, svar: e, enhet: enh, losning: `${forh * e} : ${forh} = **${e} ss sitronsaft**.`, hint: `Hvor mange ganger går ${forh} opp i ${forh * e}?` };
  const ml = r.av([20, 30, 40, 50, 60]); return { type: "tall", sp: `Dressingen har **${forh} deler olje og 1 del eddik**. Du skal ha **${tall(ml * (forh + 1))} ml** ferdig dressing. Hvor mye **olje** trenger du?`, svar: ml * forh, enhet: "ml", hvis: { [tall(ml)]: "Det er mengden eddik. Oljen er flere deler.", ...((ml * (forh + 1)) % forh === 0 ? { [tall(ml * (forh + 1) / forh)]: `Det er ${forh + 1} deler til sammen, ikke ${forh}.` } : {}) }, losning: `${forh} + 1 = ${forh + 1} deler. Én del: ${tall(ml * (forh + 1))} : ${forh + 1} = ${ml} ml. Olje: ${forh} · ${ml} = **${ml * forh} ml**.`, hint: "Hvor mange deler er det til sammen?" };
};
const testQ = (r, n) => {
  const navn = ["Suppe A (som i oppskriften)", "Suppe B (med litt sitron)"], P = [0, 1].map(() => Array.from({ length: 5 }, () => r.hel(2, 5))); P.forEach((l, i) => { while (l.reduce((a, b) => a + b) % 5) l[r.hel(0, 4)] = r.hel(2, 5); }); const S = P.map(l => l.reduce((a, b) => a + b) / 5), T5 = F.tabell([["Smaker", "A", "B"], ...["1", "2", "3", "4", "5"].map((x, i) => [x, String(P[0][i]), String(P[1][i])])]);
  if (r.sjanse(.5)) { const i = r.hel(0, 1); return { type: "tall", sp: `Fem personer ga to supper poeng fra 1 til 6. B er lik A, men har litt sitron. Hva er **gjennomsnittet** for suppe ${"AB"[i]}?`, fig: T5, svar: S[i], losning: `${P[i].join(" + ")} = ${S[i] * 5}. ${S[i] * 5} : 5 = **${tall(S[i])}**.`, hint: "Legg sammen poengene, og del på antall smakere." }; }
  return { type: "valg", sp: "Fem personer smakte på to supper uten å vite hvilken som var hvilken, og ga poeng fra 1 til 6. B er lik A, men har litt sitron. Hva viser testen?", fig: T5, svar: S[0] === S[1] ? "De fikk like høyt snitt" : `${S[0] > S[1] ? "A" : "B"} fikk høyest snitt`, feil: ["De fikk like høyt snitt", "A fikk høyest snitt", "B fikk høyest snitt"].filter(x => x !== (S[0] === S[1] ? "De fikk like høyt snitt" : `${S[0] > S[1] ? "A" : "B"} fikk høyest snitt`)), losning: `A: ${S[0] * 5} poeng : 5 = ${tall(S[0])}. B: ${S[1] * 5} poeng : 5 = ${tall(S[1])}. Fem smakere er få, så er forskjellen liten, bør flere smake.`, hint: "Legg sammen poengene i hver kolonne." };
};
lag({
  id: "mh8-smakstil", kap: "Smak og kvalitet", navn: "Smake til", ikon: "🧂", om: "Salt, syre, sødme, fett og umami: Rett opp det som mangler.",
  forklar: () => [
    { t: "Du har fulgt oppskriften, men suppa smaker … ingenting. Hva gjør du?\n\nDe fleste griper etter saltet. Noen ganger er det riktig. Andre ganger er det litt sitron som mangler, eller noe rundt og fyldig. Den som kan **smake til**, kan redde nesten all mat.", f: F.rett("suppe") },
    { t: "Vi har fem **grunnsmaker**. Trykk på dem og se hva som har mye av hver.\n\n*Umami* er den fyldige smaken i kjøttkraft, moden ost, tomat, sopp og soyasaus. Ordet er japansk, og smaken ble beskrevet av kjemikeren Kikunae Ikeda i 1908.", f: F.bilde("grunnsmaker", { utforsk: true }) },
    { t: "Hele tunga kan kjenne alle fem. Kartet med «søtt foran og bittert bak» er feil, men det står fortsatt i gamle bøker.\n\nMye av det vi kaller smak, er egentlig **lukt**. Hold for nesa og spis en bit sjokolade: Du kjenner søtt og bittert, men ikke sjokolade. Slipp nesa, og der er den.", f: F.bilde("smaksloker", { navn: ["tupp", "side", "bak"] }) },
    { t: "Smakene påvirker hverandre. Dette er verktøykassa di.", f: F.tabell([["Maten er …", "Prøv", "Hvorfor"], ["flat", "salt", "løfter andre smaker"], ["tung og fet", "syre", "gjør den frisk"], ["for sur", "sødme eller fett", "demper det sure"], ["bitter", "salt eller sødme", "demper det bitre"], ["tynn", "umami, kok inn", "gir fylde"], ["for sterk", "yoghurt, kokosmelk", "fett løser chilien"]]) },
    { t: "**Fett** er ikke en grunnsmak, men det bærer aroma og gir en rund følelse i munnen. **Chili** er heller ikke en smak: Stoffet *kapsaicin* virker på nerver som kjenner varme og smerte. Derfor hjelper melk bedre enn vann.", f: rad([[F.mat("rapsolje"), "bærer aroma"], [F.mat("chili"), "svir, ikke smak"], [F.mat("yoghurt"), "demper"]], 105) },
    { t: "Slik gjør kokker det:\n\n1. Smak med en **ren skje**.\n2. Spør: Hva er det for mye av? Hva mangler?\n3. Ha i **litt**, rør godt, og vent et øyeblikk.\n4. Smak på nytt, med en ny ren skje.\n\nDu kan alltid ha i mer. Du kan ikke ta ut igjen." },
    { t: "Er maten for salt, må du lage **mer av den** uten salt: mer vann, tomat, bønner eller grønnsaker. Rådet om å koke med en potet hjelper lite. Poteten suger opp litt av den salte væsken, men resten er like salt som før.\n\nHusk også at sausen blir saltere når den koker inn, for bare vannet damper bort. Salt derfor mot slutten.", f: rad([[F.mat("salt"), "kan ikke tas ut"], [F.mat("tomat"), "gjør mengden større"]], 130) },
    { t: "Tomatsaus er fin å øve på. Den kan fort bli for sur, for flat eller for tung, og alt kan rettes opp.", f: F.oppskrift({ tittel: "Tomatsaus du smaker til selv", porsjoner: 4, tid: "35 min", bilde: F.rett("pasta"), ting: [[1, "", "løk"], [2, "", "fedd hvitløk"], [2, "ss", "rapsolje eller olivenolje"], [1, "ss", "tomatpuré"], [3, "bokser", "hermetiske tomater (400 g)"], [1, "ts", "tørket basilikum"], [0.5, "ts", "salt"], "Til å smake til med", ["", "", "sukker, eddik, salt og pepper"]], utstyr: ["kasserolle", "sleiv", "flere teskjeer"], steg: ["Hakk løk og hvitløk. Fres dem i oljen på middels varme til løken er blank.", "Rør inn tomatpuréen, og la den frese i ett minutt. Da blir smaken dypere.", "Ha i tomatene og basilikum. Småkok uten lokk i 20 minutter.", "Smak. Skriv ned hva du kjenner.", "Er den sur? Ha i en halv teskje sukker. Er den flat? Ha i litt av saltet. Er den tung? Noen dråper eddik.", "Smak på nytt etter hver endring."], tips: "Vil du ha mer umami, rører du inn revet parmesan, eller en skje soyasaus." }) },
    { t: "**Gjør dette på kjøkkenet:** Fyll fem glass med lunkent vann og litt av hver: sukker, salt, sitronsaft, kald, sterk te og soyasaus med mye vann. Spør først om noen er allergiske (soyasaus har soya og ofte hvete). La så noen smake med lukkede øyne og finne grunnsmaken. Hvilket glass har to grunnsmaker på en gang?\n\nLag så to skåler av den samme suppa, og ha noen dråper sitron i den ene. Hvilken liker folk best, og hvorfor?" }
  ],
  V: { Q: 3.2, I: 1.2, S: 1.2, B: 1.2 }, X: [[2.4, 2, 5, justQ], [1.8, 1, 3, smakQ], [1.1, 3, 5, dressQ], [1, 4, 5, testQ]],
  I: [{ b: "grunnsmaker", n: [1, 2], hvor: "Trykk på ruta der maten smaker mest **#**.", sp: "Hvilken grunnsmak har mest med maten ved spørsmålstegnet å gjøre?", d: `1 # salt # salt # Finnes i spekemat, fetaost og chips.
1 # sott # søtt # Kommer av sukker i for eksempel honning og moden frukt.
1 # surt # surt # Kommer av syre, som i sitron og eddik.
2 # bittert # bittert # Finnes i kakao, kaffe og grapefrukt.
2 # umami # umami # Fyldig smak fra kraft, sopp og moden ost.` }, { b: "smaksloker", n: [3, 5], d: `3 # lok # smaksløken # En samling av celler som kjenner igjen smak.
3 # nerve # nerven # Den sender beskjed til hjernen om hva du smaker.
4 # pore # åpningen i smaksløken # Her slipper stoffene fra maten inn.
4 # celle # smakscellene # De fanger opp stoffene og blir byttet ut etter noen dager.` }],
  S: [{ n: [1, 3], sp: "Hvilken smak gir denne råvaren mest av?", k: ["Syre", "Sødme", "Umami"], hint: "Umami er den fyldige kraftsmaken.", t: `0 # sitronsaft
0 # eddik
0 # rømme
0 # limesaft
0 # surdeig
1 # honning
1 # moden banan
1 # sirup
1 # langsomt stekt løk # Løken blir søt når den steker lenge på lav varme.
2 # kjøttkraft
2 # tørket sopp
2 # parmesan
2 # soyasaus # Soyasaus er både salt og full av umami.
2 # fiskesaus` }, { n: [2, 5], sp: "Gjør tiltaket retten saltere, eller mindre salt?", k: ["Saltere", "Mindre salt"], hint: "Tenk på hvor mye salt det er i forhold til vannet.", t: `0 # koke inn sausen uten lokk # Vannet damper bort, men saltet blir igjen.
0 # ha i soyasaus
0 # rive fetaost over
0 # ha i en buljongterning
0 # legge i oliven
1 # ha i mer usaltet kraft
1 # røre inn en boks usaltede tomater
1 # ha i flere grønnsaker og vann
1 # servere med ris uten salt
1 # blande inn kokte linser uten salt` }],
  B: `1 # grunnsmak # én av de fem smakene tunga kjenner
1 # smake til # smake, vurdere og justere rett før servering
1 # umami # den fyldige smaken i kraft, sopp og moden ost
2 # aroma # det du kjenner gjennom nesa når du spiser
2 # syre # det som gjør maten frisk, for eksempel sitron
2 # buljong # kraft av kjøtt, fisk eller grønnsaker
3 # koke inn # la vann dampe bort, så smaken blir sterkere
3 # balanse # at ingen smak overdøver de andre
3 # vinaigrette # dressing av olje og eddik eller sitron
4 # kapsaicin # stoffet i chili som gir følelsen av varme
4 # ettersmak # det du fortsatt kjenner etter at du har svelget`,
  K: `1 # Slik smaker du til en suppe. # ta en ren skje|smak og kjenn etter|ha i litt av det som mangler|rør godt|smak på nytt # Litt om gangen. Det går alltid an å ha i mer.
2 # Sett rettene fra mildest til sterkest av chili. # yoghurtsaus uten chili|gryte til fire med en klype chilipulver|gryte til fire med én frisk chili|gryte til fire med fire friske chilier # Mye av styrken sitter i det hvite inni chilien.
3 # Sausen skal koke inn. Når er det lurest å gjøre hva? # fres løk og tomatpuré|ha i tomat og væske|la sausen koke inn|smak til med salt|dryss på friske urter # Smak til etter at sausen er kokt inn, ellers blir den fort for salt. Friske urter mister aroma av å koke lenge.
4 # Karrien er både for sterk og for tykk. Finn en lur rekkefølge. # rør inn litt yoghurt og vann|la karrien bli varm igjen|smak med en ren skje|juster med salt og lime|smak en siste gang før du serverer # Først styrken og konsistensen, så finpussen. Yoghurten og vannet forandrer smaken, så saltet kommer etterpå.
5 # Du vil finne ut om suppa blir bedre med sitron. Lag en rettferdig test. # lag én stor gryte suppe|del den i to like skåler|ha sitron i bare den ene|merk skålene med koder|la flere smake uten å vite hva som er hva|sammenlign poengene # Alt er likt unntatt sitronen, og smakerne vet ikke hva de har fått.`,
  Y: `1 # Er maten flat, kan litt [salt|vann] løfte smakene. Er den for fet, hjelper noe [surt|søtt og fett].
2 # Er tomatsausen for sur, kan du ha i litt [sukker|eddik]. Ha i [litt om gangen|alt på en gang].
3 # Når sausen koker inn, forsvinner [vannet|saltet]. Derfor blir den [saltere|mindre salt].
4 # Chili er [ikke en smak|den sjette grunnsmaken]. Stoffet løses i [fett|vann], og derfor hjelper [melk|vann].
5 # Sopp, tomat og parmesan har mye [umami|sødme]. Sammen gir de mer fylde, så du kan bruke mindre [salt|væske].`,
  P: `1 # Alle deler av tunga kan kjenne alle grunnsmakene # Tuppen av tunga kan bare kjenne søtt
1 # Mye av det vi kaller smak, er lukt # Nesa har ingenting med smak å gjøre
2 # Sitron kan gjøre fet mat friskere # Sitron gjør alltid maten sur
2 # Salt kan dempe det bitre # Salt gjør alltid det bitre sterkere
3 # Melk hjelper bedre enn vann når chilien svir # Vann er best når chilien svir, for det skyller den bort
3 # En saus blir saltere når den koker inn # Saltet fordamper når sausen koker
4 # En potet i gryta hjelper lite når maten er for salt # En potet i gryta suger ut alt saltet
4 # Ulike folk kan kjenne bittert ulikt sterkt # Alle kjenner den samme maten helt likt
5 # Umami kan gjøre at maten trenger mindre salt # Umami er bare et annet ord for salt`,
  Q: `1 # Hvilke er de fem grunnsmakene? # søtt|salt|surt|bittert|umami # sterkt|sprøtt|friskt # Sterkt er en følelse av varme og smerte, og sprøtt er konsistens. # # b:grunnsmaker
1 # Hvorfor smaker maten lite når du er tett i nesa? # Aromaen når ikke fram til nesa # Smaksløkene lukker seg når du er syk|Tunga blir kaldere enn vanlig|Maten mister salt før den når tunga # Tunga kjenner grunnsmakene, men lukten gir resten.
1 # Hvorfor bruker du en **ny ren skje** når du smaker på maten? # Så bakterier fra munnen ikke havner i gryta # Så smaken fra forrige gang ikke blir for sterk|Så skjeen ikke rekker å bli for varm|Så metallet ikke gir smak til maten # Hell gjerne litt over i en egen skje. Da når den aldri munnen din først. # # k:teskje
1 # Hvor mye salt har du i første gang? # Litt, så smaker du # Alt på en gang|Ingenting, det er farlig|Dobbelt så mye som i oppskriften # Du kan alltid ha i mer, men ikke ta ut. # # m:salt
2 # Hva kan du gjøre når tomatsuppa er for sur? # Ha i en klype sukker # Ha i mer eddik|Koke den kortere|Ha i sitronskall # Sødme demper det sure, og litt fløte gjør det samme. # # r:suppe
2 # Hvilken råvare gir **umami** uten å gjøre maten søt? # Sopp # Honning|Banan|Rosiner # Tørket sopp har aller mest. # # m:sopp
2 # Hva gjør litt sitronsaft med stekt fisk? # Den letter det fete og gir friskhet # Den gjør fisken trygg å spise rå|Den gjør fisken søt|Den fjerner alt saltet # Syre og fett balanserer hverandre. # # m:sitron
2 # Hvorfor smaker et eple søtere når det er modent? # Stivelse er blitt til sukker # Det har fått mer salt|Skallet er blitt tykkere|Syren er blitt til fett # Samtidig blir det mindre syre, så sødmen kommer tydeligere fram. # # m:eple
3 # Suppa er altfor salt. Hva hjelper best? # Mer usaltet væske og flere grønnsaker # En potet som koker med og tas opp igjen~Poteten suger opp litt av den salte væsken, men resten er like salt som før.|Lengre koking uten lokk, så saltet damper bort~Vannet damper bort, men saltet blir igjen.|En skje sukker som skjuler saltet # Saltet må fordeles på mer mat.
3 # Hvorfor bør du smake til **etter** at sausen er kokt inn? # Fordi saltet blir sterkere når vannet damper bort # Fordi saltet forsvinner sammen med dampen|Fordi salt hindrer sausen i å koke inn|Fordi tunga ikke kjenner salt i varm mat # Like mye salt i mindre vann gir saltere saus. # # k:kasserolle
3 # Hvilke smaker finner du tydelig i taco med salsa, lime, ost og kjøtt? # salt|surt|umami # bare bittert|bare søtt # Limen er sur, osten er salt, og kjøttet og tomaten gir umami. # # r:taco
3 # Hva er forskjellen på **smak** og **aroma**? # Smak kjennes på tunga, aroma i nesa # Smak kommer av krydder, aroma av varme|Smak er for salt og søtt, aroma for surt|Det er to ord for nøyaktig det samme # Hold for nesa, så merker du hva som er igjen. # # b:sansene
3 # Du steker løk lenge på lav varme. Hva skjer med smaken? # Den blir søtere og rundere # Den blir surere|Den blir sterkere og skarpere|Den mister all smak # De skarpe stoffene forsvinner, og sukkeret i løken kommer fram. # # m:lok
4 # Mye fett, lite syre og nok salt: Hva mangler sannsynligvis i denne kremete pastaen? # Noe friskt, som sitron # Mer smør|Mer pasta|Litt mer fløte # Syre skjærer gjennom det fete. Urter og svart pepper kan også hjelpe. # # r:pasta
4 # Hvorfor smaker kald suppe svakere enn varm? # Varme gir mer aroma til nesa # Kulde fjerner saltet|Suppe mister vann i kulde|Tunga virker bare over 50 grader # Smak derfor til maten ved den temperaturen den skal serveres. # # r:suppe
4 # Kokken har parmesan, soltørkede tomater og sopp i den samme sausen. Hva er tanken? # Flere kilder til umami forsterker hverandre # De demper hverandre, så sausen blir mild|Alle tre gjør sausen søt|De gir maten farge uten smak # Umami fra ulike råvarer sammen kjennes sterkere enn hver for seg. # # m:parmesan+m:tomat+m:sopp
4 # Hva er lurt når du lager mat til noen som liker mildere mat enn deg? # Sette chilisaus ved siden av # Ha i chili og si at den er mild|Bruke mer salt i stedet for chili|Lage maten uten smak til alle # Da kan alle bestemme selv, og ingen må plukke noe ut. # # m:chili
5 # Vilde synes brokkoli er veldig bittert, mens søsteren knapt merker det. Hva er den beste forklaringen? # Folk kjenner bitre stoffer ulikt sterkt # Vilde har spist for lite salt|Søsteren har gått ut på dato|Brokkoli er bare bitter for barn # Gener spiller inn, og vane gjør at smaken kan endre seg. Brokkoli stekt i ovn blir søtere og mildere. # # m:brokkoli
5 # En oppskrift sier «smak til med salt». Hvorfor står det ikke en mengde? # Fordi råvarene er ulike fra gang til gang # Fordi det er en trykkfeil|Fordi salt ikke kan måles|Fordi salt smaker likt i alt # Kraft, ost og tomater har ulikt saltinnhold. Du må smake.
5 # Du vil bruke **mindre salt** uten at maten blir kjedelig. Hva virker? # urter og krydder|syre fra sitron|umami fra sopp og tomat # lengre koking av pastaen|mer vann i sausen # Andre smaker kan ta over noe av jobben til saltet.
5 # Vinaigretten har 1 ss olje og 3 ss eddik, og den er altfor sur. Hva har skjedd? # Forholdet er snudd # Det mangler salt|Oljen er for gammel|Eddiken er kokt # Vanlig start er 3 deler olje til 1 del eddik. Ha i mer olje til den er god. # # r:salat
5 # Hvorfor er det ikke nok at **du** synes maten er god når du skal servere den til mange? # Folk er vant til ulike smaker # Den som lager maten, har alltid feil|Smak kan måles nøyaktig med vekt|God smak er den samme for alle # Smak er delvis noe vi lærer. Sett fram salt, sitron og chili, så kan folk justere selv.`,
  rask: `Sitron er mest? # surt # salt|umami|bittert
Soyasaus er mest? # salt # søtt|bittert|surt
Sopp gir? # umami # sødme|syre|bitterhet
Kakao uten sukker? # bittert # søtt|salt|surt
For sur saus? # litt sukker # mer eddik|sitron|mer syre
For fet saus? # litt syre # mer smør|fløte|olje
Flat suppe? # litt salt # mer vann|mel|ris
For sterk karri? # yoghurt # vann|chili|pepper
Olje til eddik? # 3 til 1 # 1 til 3|1 til 9|1 til 5
Kjennes i nesa? # aroma # salt|surt|søtt
Chili er? # ikke en smak # søtt|umami|bittert
Smak med? # ren skje # øsa|fingeren|sleiva`
});
}
