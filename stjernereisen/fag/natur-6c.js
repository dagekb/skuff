/* Stjernereisen: naturfag, 6. trinn, tredje del (strøm, energi, programmering og kroppen). */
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
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: pkt(d.om), feil: andre.map(y => pkt(y.om)), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 6, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
/* ---------- slutt på hjelperne ---------- */

/* ============================== STRØM OG MAGNETISME ============================== */
const P_ = navn => ({ t: "paere", navn }), BR = apen => ({ t: "bryter", apen });
const lyserI = k => F.kretsregn(k).deler.filter(d => d.t === "paere" && d.I > 1e-9).map(d => d.navn);
const kretsQ = (r, n) => {
  const b = p => r.sjanse(p), typ = r.hel(1, n < 2 ? 2 : n < 3 ? 3 : 5); let k, forkl;
  if (typ === 1) { const a = b(.5); k = { serie: r.bland([BR(a), P_("A")]), spenning: 3 }; const l = !a; return { type: "valg", sp: "Lyser pæra i denne kretsen?", fig: F.krets(k), valg: ["ja", "nei"], svar: l ? "ja" : "nei", losning: { t: l ? "Bryteren er lukket, så kretsen er hel. Strømmen kan gå hele veien rundt." : "Bryteren er **åpen**. Da er det et brudd i kretsen, og strømmen kan ikke gå.", f: F.krets({ ...k, lys: true }) }, hint: "Følg ledningen med fingeren. Er det et hull i veien?" }; }
  if (typ === 2) { const a = b(.4); k = { serie: [BR(a), P_("A"), P_("B")], spenning: 3 }; forkl = a ? "Det er bare én vei, og bryteren er åpen. Da går det ingen strøm." : "Det er bare én vei, og den er hel. Da går det strøm gjennom begge pærene."; }
  else if (typ === 3) { const a = b(.5), c = b(.5); k = { parallell: [{ serie: [BR(a), P_("A")] }, { serie: [BR(c), P_("B")] }], spenning: 3 }; forkl = "Hver pære har sin egen vei fra batteriet og sin egen bryter. En pære lyser når bryteren i dens vei er lukket."; }
  else if (typ === 4) { const a = b(.4), c = b(.6); k = { serie: [BR(a)], parallell: [{ serie: [BR(c), P_("A")] }, P_("B")], spenning: 3 }; forkl = a ? "Bryteren øverst til venstre er åpen, og all strømmen må gjennom den. Da lyser ingen." : `Hovedbryteren er lukket. Pære B har en hel vei. Bryteren foran A er ${c ? "åpen, så A lyser ikke" : "lukket, så A lyser også"}.`; }
  else { const a = b(.5), c = b(.5), d = b(.5); k = { parallell: [{ serie: [BR(a), P_("A")] }, { serie: [BR(c), P_("B")] }, { serie: [BR(d), P_("C")] }], spenning: 3 }; const l = lyserI(k); return { type: "flervalg", sp: "Hvilke pærer lyser? Velg alle som stemmer.", fig: F.krets(k), riktige: l.length ? l : ["ingen av dem"], feil: ["A", "B", "C", "ingen av dem"].filter(x => !(l.length ? l : ["ingen av dem"]).includes(x)), losning: { t: "Hver pære har sin egen vei og sin egen bryter. Den lyser når bryteren er lukket.", f: F.krets({ ...k, lys: true }) }, hint: "Ta én vei om gangen, fra batteriet og tilbake." }; }
  const l = lyserI(k); return { type: "valg", sp: "Hvilke pærer lyser?", fig: F.krets(k), valg: ["bare A", "bare B", "både A og B", "ingen av dem"], svar: l.length === 2 ? "både A og B" : l.length ? "bare " + l[0] : "ingen av dem", losning: { t: forkl, f: F.krets({ ...k, lys: true }) }, hint: "Følg én vei om gangen fra batteriet og tilbake." };
};
const spennQ = (r, n) => {
  const v = r.hel(1, n < 3 ? 2 : 4), a = r.hel(2, 6);
  if (v === 1) return { type: "tall", sp: `Et vanlig AA-batteri gir 1,5 volt. Vi setter ${tallord(a)} batterier etter hverandre, pluss mot minus. Hvor stor blir **spenningen**?`, svar: a * 1.5, enhet: "V", losning: `$${a}\\cdot 1{,}5=${tall(a * 1.5)}$ volt. Spenningene legges sammen når batteriene står etter hverandre.`, hint: "Legg sammen 1,5 så mange ganger som det er batterier." };
  if (v === 2) return { type: "tall", sp: `En leke trenger ${tall(a * 1.5)} volt. Hvor mange batterier på 1,5 volt må settes etter hverandre?`, svar: a, enhet: "batterier", losning: `$${tall(a * 1.5)}:1{,}5=${a}$ batterier.`, hint: "Hvor mange ganger går 1,5 opp i tallet?" };
  if (v === 3) { const p = r.hel(2, 4), u = r.av([1.5, 2, 3]); return { type: "tall", sp: `${stor1(tallord(p))} **like** pærer står i serie. Batteriene gir til sammen ${tall(p * u)} volt. Hvor mye spenning får hver pære?`, fig: F.krets({ serie: ["A", "B", "C", "D"].slice(0, p).map(P_), spenning: p * u }), svar: u, enhet: "V", losning: `I en seriekobling deler like pærer spenningen likt: $${tall(p * u)}:${p}=${tall(u)}$ volt.`, hint: "Pærene deler spenningen." }; }
  const u = r.av([1.5, 3, 4.5, 6]); return { type: "tall", sp: `To **like** pærer er parallellkoblet til ${tall(u)} volt. Hvor mye spenning får **hver** pære?`, fig: F.krets({ parallell: [P_("A"), P_("B")], spenning: u }), svar: u, enhet: "V", hvis: { [u / 2]: "I en seriekobling deler de. Her har hver pære sin egen vei." }, losning: `I en parallellkobling får hver pære **hele** spenningen: ${tall(u)} volt. Derfor lyser begge like sterkt som om de var alene.`, hint: "Har pærene hver sin vei til batteriet?" };
};
const slukkQ = (r, n) => { const s = r.sjanse(.5), p = r.sjanse(.5) ? ["A", "B"] : ["A", "B", "C"], g = r.av(p), k = s ? { serie: p.map(P_), spenning: 4.5 } : { parallell: p.map(P_), spenning: 4.5 }, rest = p.filter(x => x !== g), restT = og(rest); return { type: "valg", sp: `Pære **${g}** går i stykker, så strømmen ikke lenger kan gå gjennom den. Hva skjer?`, fig: F.krets({ ...k, lys: true }), valg: r.bland([`${restT} lyser fortsatt`, "alle pærene slukner", `alle pærene lyser, også ${g}`]), svar: s ? "alle pærene slukner" : `${restT} lyser fortsatt`, losning: s ? "Dette er en **seriekobling**. Det er bare én vei. Når den blir brutt, stopper strømmen overalt." : "Dette er en **parallellkobling**. De andre pærene har fortsatt sin egen hele vei.", hint: "Er det én vei eller flere veier?" }; };
const stavmag = (x, nv) => `<g>${[0, 1].map(i => `<rect x="${x + i * 55}" y="30" width="55" height="40" fill="${(i === 0) === (nv === "N") ? "#d8432f" : "#2f66c4"}" stroke="#222" stroke-width="2"/>`).join("")}${F.tx(x + 27, 57, nv, { s: 20, w: 800, farge: "#fff" })}${F.tx(x + 82, 57, nv === "N" ? "S" : "N", { s: 20, w: 800, farge: "#fff" })}</g>`;
const magnetQ = (r, n) => {
  const a = r.av(["N", "S"]), b = r.av(["N", "S"]), midtA = a === "N" ? "S" : "N", ulik = midtA !== b;
  if (n > 1 && r.sjanse(.4)) { const mal = r.av([6, 8, 10, 12]), i = 3, vind = 25; return { type: "sim", sp: `Lag en elektromagnet som løfter **minst ${mal}** binders.`, sim: "elektromagnet", start: { i: .5, n: 5, kjerne: "ja" }, maal: { binders: [mal, 999] }, riktige: { i, n: vind, kjerne: "ja" }, losning: "Mer strøm, flere vindinger og en kjerne av jern gir en sterkere magnet. Slår du av strømmen, slipper den.", hint: "Prøv å endre én ting om gangen. Hva gjør størst forskjell?" }; }
  return { type: "valg", sp: "Hva skjer når magnetene slippes?", fig: F.svg(300, 100, stavmag(25, a) + stavmag(165, b)), valg: ["de trekker på hverandre", "de skyver hverandre bort", "ingenting"], svar: ulik ? "de trekker på hverandre" : "de skyver hverandre bort", losning: `Polene som er nærmest hverandre, er ${midtA} og ${b}. ${ulik ? "**Ulike** poler trekker på hverandre." : "**Like** poler skyver hverandre bort."}`, hint: "Se bare på de to endene som er nærmest hverandre." };
};
Object.assign(FIG, {
  krets1: () => F.bilde("stromkrets", { navn: ["batteri", "bryter", "paere", "ledning"] }), seriepar: () => F.bilde("serieparallell", { navn: ["serie", "parallell"] }), sikr: () => F.bilde("sikring", { navn: ["maaler", "hoved", "automat"] }),
  symboler: () => rad([[F.kretssymbol("batteri", { b: 90 }), "batteri"], [F.kretssymbol("paere", { b: 90 }), "lyspære"], [F.kretssymbol("bryter", { b: 90, apen: true }), "åpen bryter"], [F.kretssymbol("motor", { b: 90 }), "motor"]], 80),
  spaere: () => F.kretssymbol("paere", { b: 120 }), sbatteri: () => F.kretssymbol("batteri", { b: 120 }), sbryter: () => F.kretssymbol("bryter", { b: 120, apen: true }), smotor: () => F.kretssymbol("motor", { b: 120 }),
  kserie: () => F.krets({ serie: [P_("A"), P_("B")], spenning: 3 }), kpar: () => F.krets({ parallell: [P_("A"), P_("B")], spenning: 3 }), ktrapp: () => F.krets({ serie: [BR(true), BR(false), P_("A")], spenning: 3 })
});
lag({
  id: "nf6-elektrisitet", kap: "Strøm og energi", navn: "Strøm, magneter og sikkerhet", ikon: "🔌", om: "Koble kretser, lag en elektromagnet og bruk strøm trygt.",
  forklar: () => [
    { t: "Se for deg en dag uten strøm: ingen lys, ingen varm middag fra komfyren og ingen musikk. Strøm er **elektroner** som beveger seg i en ledning. For at de skal gå, må de ha en **hel vei rundt**. Den kaller vi en **krets**." },
    { t: "En enkel krets har et **batteri** som skyver, **ledninger** som leder, og noe som bruker energien, som en **pære**. En **bryter** kan bryte veien. Trykk på delene.", f: F.bilde("stromkrets", { utforsk: true }) },
    { t: "I stedet for å tegne pærer og batterier nøyaktig, bruker elektrikere **symboler**. Da kan alle i verden lese tegningen.", f: FIG.symboler() },
    { t: "Pærer kan kobles på to måter. I en **seriekobling** står de etter hverandre i én vei. I en **parallellkobling** har hver pære sin egen vei. Hjemme er alt parallellkoblet, så lampa på kjøkkenet lyser selv om den på badet er slukket.", f: F.bilde("serieparallell", { utforsk: true }) },
    { t: "Strøm og magnetisme hører sammen. Når det går strøm i en ledning rundt en jernspiker, blir spikeren en **elektromagnet**. Endre strømmen og antall vindinger. Hvor mange binders klarer du å løfte?", f: F.sim("elektromagnet", { i: .5, n: 5 }) },
    { t: "Vanlige magneter har to **poler**: nord (N) og sør (S). Ulike poler trekker på hverandre. Like poler skyver hverandre bort. En **elmotor** bruker dette til å gå rundt, for eksempel i en vifte eller en elsykkel.", f: F.bilde("magnetpar", {}) },
    { t: "Strømmen i stikkontakten er **230 volt**. Den kan drepe. Gjør derfor **bare** forsøk med små batterier. Stikk aldri noe i en kontakt, og hold vann og strøm unna hverandre. Klatre aldri i master eller på togvogner. Strømmen kan slå over uten at du tar på ledningen.", f: FIG.sikr() },
    { t: "Får noen strøm i seg: **Slå av strømmen først**, hvis det er trygt. Ikke ta på personen før strømmen er borte. Ring **113**. Brenner det, ring **110**.\n\n**Husk:** kretsen må være hel, serie er én vei, parallell er flere veier, og forsøk gjør vi bare med batterier." }
  ],
  I: [{ b: "stromkrets", n: [1, 3], d: `1 # batteri # batteriet # skyver elektronene rundt i kretsen
1 # paere # lyspæra # gjør elektrisk energi om til lys og varme
1 # bryter # bryteren # åpner og lukker veien for strømmen
2 # ledning # ledningen # er laget av kobber med plast utenpå` }, { b: "sikring", n: [2, 5], sp: "Hva heter delen av sikringsskapet med spørsmålstegnet?", d: `2 # maaler # strømmåleren # måler hvor mye energi huset bruker
3 # hoved # hovedsikringen # kan slå av strømmen til hele huset
3 # automat # jordfeilautomaten # slår ut hvis strømmen blir for stor eller lekker til jord
4 # jord # jordledningen # er gul og grønn og leder strømmen trygt ned i bakken
4 # kurs # kursen # er en egen krets til for eksempel kjøkkenet` }],
  Q: `1 # Hva må til for at det går strøm i en krets? # en hel vei rundt # minst tre pærer|to brytere som er åpne|en ledning av plast # Er det et brudd ett sted, stopper strømmen overalt i en enkel krets. # Hva skjer når du slår av bryteren?
1 # Hvilken ting er trygg å bruke i et strømforsøk? # et lite batteri på 1,5 volt # en stikkontakt|en skjøteledning som er plugget i|en høyspentledning # Små batterier har så lav spenning at du ikke får støt. # Hva har lavest spenning?
1 # Hva er symbolet på bildet? # lyspære # batteri|bryter|motor # Sirkelen med kryss betyr pære. # Husk krysset. # spaere
1 # Hva er symbolet på bildet? # batteri # lyspære|bryter|ledning # Den lange streken er pluss, og den korte er minus. # En lang og en kort strek. # sbatteri
1 # Hvilken del av en ledning beskytter deg mot strømmen? # plasten utenpå # kobberet inni|plusspolen|luften rundt # Plast leder ikke strøm. Den kalles en **isolator**. # Hva tar du på når du holder en ledning?
1 # Ledningen til lampa di er ødelagt, så du ser kobberet inni. Hva gjør du? # sier fra til en voksen og lar lampa være i fred # teiper den selv og bruker lampa videre|drar i ledningen til den løsner|heller vann på ledningen # Kobberet leder strøm. Den voksne slår av strømmen, og en ødelagt ledning skal skiftes. # Er det trygt å ta på kobber med strøm i?
2 # Hvilke av disse leder strøm **godt**? # kobber|jern|saltvann # glass|gummi # Metaller har elektroner som kan bevege seg. Saltvann har små ladde partikler. Derfor er strøm og vann farlig sammen. # Tenk på metaller, og på hvorfor vi aldri har strøm nær badekaret.
2 # Hvilken kobling er det på tegningen? # seriekobling # parallellkobling|kortslutning|åpen krets # Pærene står etter hverandre i samme vei. # Hvor mange veier er det for strømmen? # kserie
2 # Hvilken kobling er det på tegningen? # parallellkobling # seriekobling|kortslutning|åpen krets # Hver pære har sin egen vei til batteriet. # Hvor mange veier er det for strømmen? # kpar
2 # Hvorfor er lampene i et hus **parallellkoblet**? # Da kan hver lampe slås av og på alene # Da bruker de ikke strøm i det hele tatt|Da trenger vi ikke brytere|Da lyser de bare når alle er på # Hver lampe har sin egen vei og sin egen bryter. # Slukner alle lampene når du slår av én?
2 # Hva kan gjøre en elektromagnet **sterkere**? # flere vindinger|mer strøm|en kjerne av jern # en kjerne av tre|å slå av strømmen # Prøv selv i modellen: endre én ting om gangen. # Husk hva som skjedde med bindersene.
2 # Hvorfor må du aldri sende en drage opp nær en høyspentledning? # Strømmen kan gå gjennom snora og ned til deg # Dragen kan bli redd og fly for langt vekk|Ledningen lager for mye vind for dragen|Det er vanskelig å se dragen mot himmelen # Strømmen kan også slå over gjennom lufta. Hold god avstand til høyspent. # Hvor kan strømmen gå hvis dragen treffer ledningen?
3 # Du kobler to like pærer etter hverandre i stedet for én. Hva ser du? # Begge lyser svakere enn den ene gjorde alene # Begge lyser mye sterkere enn før|Den første lyser sterkt, og den siste er mørk|Bare den som er nærmest pluss, lyser # Pærene deler spenningen fra batteriet. Det går like mye strøm gjennom begge. # Hvor mye spenning får hver av dem? # kserie
3 # Hva gjør en **sikring**? # bryter strømmen når den blir for stor # lagrer strøm som vi kan bruke om natten|gjør strømmen om til lys og varme|måler hvor varmt det er inne og ute # For mye strøm gir varme ledninger, og det kan begynne å brenne. # Hva kan skje hvis ledningene blir for varme? # sikr
3 # Hvorfor går det ikke strøm i pæra på tegningen? # Den ene bryteren er åpen # Batteriet er snudd|Det er for mange ledninger|Pæra har ikke navn # I en seriekobling må **alle** bryterne være lukket. # Se på begge bryterne. # ktrapp
3 # Hva må du gjøre **først** hvis en venn henger fast i noe med strøm? # slå av strømmen hvis det er trygt # dra vennen løs med hendene så fort du kan~Da kan du få strøm i deg selv.|helle vann på så det slutter|ta et bilde til de voksne # Strømmen kan gå videre til deg. Slå av først, og ring 113. # Hva må bort før du kan ta på vennen?
3 # Hva er forskjellen på en elektromagnet og en vanlig stavmagnet? # Elektromagneten kan slås av og på # Elektromagneten har bare én pol|Stavmagneten trenger batteri|Elektromagneten trekker på plast # Derfor brukes den på skraphauger: den løfter jern og slipper når strømmen er av. # Hva skjer når strømmen er av?
3 # Hvorfor må små **knappebatterier** holdes unna små barn? # De kan gi alvorlige skader hvis de blir svelget # De er altfor tunge for små barn å løfte opp|De kan sluke all strømmen i hele huset|De kan bli til sterke magneter når de faller # Ring Giftinformasjonen på 22 59 13 00 med en gang hvis det skjer, også om barnet virker friskt. # Hva gjør små barn med små ting?
4 # En **kortslutning** skjer når strømmen får en vei uten pære eller annet som bruker energi. Hvorfor er det farlig? # Strømmen blir veldig stor, og ledningen kan bli glovarm # Strømmen stopper helt, så alle lampene slukner i stillhet|Batteriet blir fullt igjen og kan brukes i mange år til|Ledningen blir så kald at den knekker i to # Koble aldri en ledning rett fra pluss til minus på et batteri. # Hva bremser strømmen i en vanlig krets?
4 # Hva er en **motor** i en elsykkel et eksempel på? # elektrisk energi som blir til bevegelse # bevegelse som blir til kjemisk energi i mat|lys som blir til lyd i hjulene|varme som blir til kulde når det regner # Inni motoren dytter magnetfelt og strøm på hverandre så den går rundt. # Hva går inn, og hva kommer ut?
4 # Hvordan kan du finne ut om et ukjent stoff leder strøm? # sette det inn i en krets med batteri og pære, og se om den lyser # stikke det i stikkontakten hjemme og se om det begynner å lyse|slikke på det og kjenne etter om det smaker salt eller surt|veie det på en kjøkkenvekt og sammenligne med kobber # Lyser pæra, leder stoffet. Bruk bare et lite batteri. # Hva skjer med pæra når kretsen er hel?
4 # En julekjede er seriekoblet. Én pære er løs, og alle er mørke. Hva er beste måte å finne feilen på? # skru på én pære om gangen med støpselet ute # skru på pærene mens den er koblet til|bytte stikkontakt|kaste treet # I en gammel, seriekoblet kjede stopper én løs pære alt. Ta alltid ut støpselet før du tar på pærer. # Hvordan kan du teste én ting om gangen, og være trygg?
4 # Hvorfor står det **230 V** på en brødrister, men bare **5 V** på en mobillader ut mot mobilen? # Laderen senker spenningen til noe mobilen tåler # Mobilen lager spenningen sin selv når den ligger stille|Brødristeren er eldre enn mobilen og bruker gammel strøm|Tallene viser hvor mye de to tingene veier # Koblingen fra 230 volt til 5 volt skjer inni laderen. Bruk derfor ladere som er godkjent. # Hva gjør laderen med spenningen?
4 # Hva er det **ikke** lurt å gjøre når mobilen lader? # legge den under puta # legge den på et bord|lade den når noen er våkne|bruke laderen som hører til # Varmen kommer ikke bort under puta. Batterier kan da bli så varme at det begynner å brenne. # Hvor blir varmen av?
5 # Du har to brytere i **serie** med en pære. Når lyser den? # bare når begge er lukket # når minst én er lukket~Da ville bryterne stått parallelt.|bare når begge er åpne|alltid # Slik er det i mange maskiner: en sag kan ha to knapper, så begge hendene må være på et trygt sted. # Hva må til for at veien er hel? # ktrapp
5 # To brytere står **parallelt** foran en pære. Når lyser den? # når minst én av dem er lukket # bare når begge er lukket~Da ville bryterne stått i serie.|aldri|bare når begge er åpne # Strømmen trenger bare én hel vei. Slik kan en ringeklokke ha én knapp ved hver dør. # Hvor mange veier kan strømmen velge?
5 # En elev påstår: «Strømmen blir brukt opp i den første pæra.» Hvordan kan du vise at det er feil? # Vise at to like pærer i serie lyser like sterkt # Vise at en pære blir varm når den har lyst en stund|Bytte til en ledning med en annen farge på plasten|Bruke en større pære først og en mindre etterpå # Var strømmen brukt opp, ville den andre pæra vært mørk. Det er energien som gjøres om, elektronene blir ikke borte. # Hvordan burde den andre pæra lyse hvis eleven hadde rett? # kserie
5 # Hvorfor blir et kraftverk også laget med **magneter**? # Når en magnet beveges ved en spole, går det strøm # Magneter er tunge og holder kraftverket på plass|Magneter lager vind som dytter på turbinen|Magneter varmer opp vannet så det koker # Det heter en generator. Den er som en motor som virker motsatt vei. # Hva kan bevegelse og magneter lage sammen?
5 # Elevene vil undersøke om flere vindinger gir en sterkere elektromagnet. Hva må de holde **likt**? # batteriet, spikeren og typen binders # antall vindinger|antall binders som blir løftet|ingenting # Bare det de undersøker, skal endres. Antall binders er det de måler. # Hva er det de endrer, og hva er det de måler?`,
  P: `1 # Strømmen trenger en hel krets # Strømmen går også når det er et brudd
1 # Kobber leder strøm godt # Gummi leder strøm godt
2 # Like magnetpoler skyver hverandre bort # Like magnetpoler trekker på hverandre
2 # Vann og strøm er farlig sammen # Vann beskytter deg mot strøm
3 # Strømmen er like stor før og etter pæra i en enkel krets # Strømmen blir brukt opp i pæra
3 # Høyspent kan slå over gjennom lufta # Høyspent er bare farlig hvis du holder i ledningen
4 # I en parallellkobling får hver pære hele spenningen # I en parallellkobling deler pærene spenningen
4 # En sikring beskytter mot brann # En sikring sparer strøm
5 # En elektromagnet mister kraften når strømmen er av # En elektromagnet er like sterk når strømmen er av
5 # Magneter trekker på jern, men ikke på alle metaller # Magneter trekker på alle metaller`,
  B: `1 # batteri # skyver elektronene rundt i kretsen
1 # bryter # åpner og lukker en krets
2 # leder # stoff som strømmen går lett gjennom
2 # isolator # stoff som strømmen nesten ikke går gjennom
2 # seriekobling # delene står etter hverandre i én vei
3 # parallellkobling # hver del har sin egen vei
3 # sikring # bryter strømmen når den blir for stor
3 # elektromagnet # magnet som virker når det går strøm
4 # spenning # hvor sterkt elektronene blir skjøvet, målt i volt
5 # kortslutning # strøm uten noe som bremser den`,
  K: `1 # Lag en krets med en lyspære. # Finn et batteri, to ledninger og en pære|Fest den ene ledningen til plusspolen|Fest den andre ledningen til minuspolen|Koble begge ledningene til pæra|Se om pæra lyser
2 # Lag en elektromagnet sammen med en voksen. # Finn en jernspiker, isolert ledning og et batteri på 1,5 volt|Snurr ledningen mange ganger rundt spikeren|Koble endene til batteriet|Løft binders med spikeren|Koble fra etter noen sekunder, for ledningen blir varm
3 # Noen har fått strøm i seg. Hva er riktig rekkefølge? # Slå av strømmen hvis det er trygt|Kontroller at personen ikke tar i noe med strøm|Ring 113|Gjør det de sier på telefonen til hjelpen kommer
4 # Pæra lyser ikke. Let etter feilen på en ryddig måte. # Skriv ned hva som ikke virker|Prøv et nytt batteri|Bytt pæra med en som virker|Sjekk én ledning om gangen|Skriv ned hva som var feil`,
  Y: `1 # Strømmen går bare når kretsen er [hel|brutt|våt].
2 # Kobber er en [leder|isolator], og plast er en [isolator|leder].
3 # I en [seriekobling|parallellkobling] slukner alle pærene når én går i stykker.
4 # Nordpol og sørpol [trekker på hverandre|skyver hverandre bort|gjør ingenting].
5 # En generator gjør [bevegelse|lyd|lukt] om til elektrisk energi, og en motor gjør elektrisk energi om til [bevegelse|mat|is].`,
  S: [{ n: [1, 4], sp: "Leder det strøm godt eller ikke?", k: ["Leder", "Isolator"], t: `0 # kobbertråd
0 # stålskje
0 # aluminiumsfolie
0 # jernspiker
0 # sølvring
0 # blyantstift av grafitt # Grafitt er ikke et metall, men leder likevel.
1 # tørr trepinne
1 # gummihanske
1 # glasskule
1 # plastlinjal
1 # ullvott
1 # porselenskopp`, antall: 6 }, { n: [1, 5], sp: "Er det trygt eller farlig?", k: ["Trygt", "Farlig"], t: `0 # leke med et 1,5-volts batteri og en liten pære
0 # dra i støpselet og ikke i ledningen
0 # si fra om en ødelagt kontakt
0 # lade mobilen på et bord mens noen er våkne
1 # klatre i en høyspentmast
1 # bruke hårføner ved et fullt badekar
1 # stikke en gaffel i brødristeren
1 # klatre på en togvogn
1 # koble mange varmeovner i én skjøteledning
1 # dekke til en panelovn med klær` }],
  X: [[3, 1, 5, kretsQ], [1.6, 2, 5, spennQ], [1.4, 2, 5, slukkQ], [1.8, 1, 5, magnetQ]],
  rask: `Skyver strømmen # batteri # bryter|pære|ledning
Åpner og lukker # bryter # batteri|pære|motor
Én vei for strømmen # serie # parallell|kort|nord
Flere veier # parallell # serie|åpen|sør
Nord mot sør # trekker # skyver|brenner|lyser
Nord mot nord # skyver # trekker|lyser|smelter
Strøm i kontakten # 230 V # 1,5 V|5 V|12 V
AA-batteri # 1,5 V # 230 V|50 V|100 V
Leder strøm # kobber # gummi|glass|tørt tre
Leder ikke strøm # plast # jern|sølv|kobber
Akutt sykdom, ring # 113 # 110|112|180
Brann, ring # 110 # 113|112|180`
});

/* ============================== ENERGIBRUK ============================== */
const APP = [["en LED-pære", 8], ["en bærbar datamaskin", 50], ["en TV", 100], ["en støvsuger", 600], ["en mikrobølgeovn", 1000], ["en hårføner", 1500], ["en vannkoker", 2000], ["en panelovn", 1000], ["en stekeovn", 2500], ["en varmtvannstank", 2000]];
const kwhQ = (r, n) => {
  const v = r.hel(1, n < 2 ? 2 : n < 4 ? 4 : 6);
  if (v === 1) { const a = r.trekk(APP.filter((x, i, l) => l.findIndex(y => y[1] === x[1]) === i), 4), s = a.reduce((p, q) => p[1] > q[1] ? p : q); return { type: "valg", sp: "Hvilket apparat bruker **mest energi** hvis alle står på like lenge?", fig: F.tabell([["Apparat", "Effekt"], ...a.map(x => [x[0], `${x[1]} W`])]), valg: a.map(x => x[0]), svar: s[0], losning: `${stor1(s[0])} har størst effekt: ${s[1]} watt. Ting som lager **varme**, bruker mest.`, hint: "Finn det største tallet. Watt sier hvor mye energi apparatet bruker hvert sekund." }; }
  if (v === 2) { const a = r.hel(120, 480) * 10 + r.hel(0, 9), d = r.hel(12, 60); return { type: "tall", sp: "Strømmåleren viser hvor mye energi huset har brukt til sammen. Hvor mye brukte familien på **ett døgn**?", fig: F.tabell([["Når", "Måleren viser"], ["mandag kl. 8", `${tall(a)} kWh`], ["tirsdag kl. 8", `${tall(a + d)} kWh`]]), svar: d, enhet: "kWh", losning: `$${tall(a + d)}-${tall(a)}=${d}$ kWh.`, hint: "Finn forskjellen på de to tallene." }; }
  if (v === 3) { const kw = r.av([1, 2]), t = r.hel(2, 9); return { type: "tall", sp: `En ovn på ${kw} kilowatt står på i ${t} timer. Hvor mange **kilowattimer** bruker den?`, svar: kw * t, enhet: "kWh", losning: `Energi er effekt ganger tid: $${kw}\\cdot ${t}=${kw * t}$ kWh.`, hint: "Gang kilowatt med timer." }; }
  if (v === 4) { const k = r.hel(3, 12), p = r.av([1, 2]); return { type: "tall", sp: `En familie bruker ${k} kWh på varmt vann hver dag. En kortere dusj hver sparer ${p} kWh om dagen. Hvor mye sparer de på en **måned** med 30 dager?`, svar: p * 30, enhet: "kWh", losning: `$${p}\\cdot 30=${p * 30}$ kWh. Tallet ${k} trenger du ikke for å svare.`, hint: "Hvor mye sparer de hver dag, og hvor mange dager er det?" }; }
  if (v === 5) { const w = r.av([500, 1500, 2500]), t = r.av([2, 4, 6]); return { type: "tall", sp: `Et apparat på ${tall(w)} watt står på i ${t} timer. Hvor mange **kilowattimer** blir det? (1000 watt er 1 kilowatt.)`, svar: w / 1000 * t, enhet: "kWh", hvis: { [w * t]: "Det er wattimer. Del på 1000." }, losning: `${tall(w)} W er ${tall(w / 1000)} kW. $${tall(w / 1000)}\\cdot ${t}=${tall(w / 1000 * t)}$ kWh.`, hint: "Gjør først om til kilowatt." }; }
  const t = r.av([1000, 2000, 5000]), g = 60, l = 8, s = (g - l) * t / 1000; return { type: "tall", sp: `En gammel glødepære bruker 60 watt, og en LED-pære som lyser like godt, bruker 8 watt. Begge lyser i ${tall(t)} timer. Hvor mange **kWh** sparer LED-pæra?`, svar: s, enhet: "kWh", hvis: { [(g - l) * t]: "Det er wattimer. Del på 1000." }, losning: `Forskjellen er $60-8=52$ watt. $52\\cdot ${t}:1000=${s}$ kWh.`, hint: "Finn forskjellen i watt. Gang med timene, og del på 1000." };
};
const SANK = [["bensin", "bil", "bevegelse", 25], ["strøm", "bil", "bevegelse", 80], ["strøm", "lampe", "lys", 40], ["strøm", "motor", "bevegelse", 85], ["ved", "ovn", "varme i rommet", 75], ["strøm", "mobil", "lys, lyd og signaler", 60]];
const sankQ = (r, n) => { const [inn, tg, nyt, p0] = r.av(SANK), p = p0 + r.hel(-2, 2) * 2, navn = tg === "bil" ? (inn === "strøm" ? "en elbil" : "en bensinbil") : { lampe: "en LED-lampe", motor: "en elektrisk motor", ovn: "en vedovn", mobil: "en mobil" }[tg], tap = tg === "ovn" ? "varme og gass ut pipa" : "varme"; return { type: "tall", sp: `Diagrammet viser energien i **${navn}** (omtrentlige tall). Av 100 deler energi inn blir ${p} deler til ${nyt}. Hvor mange deler blir til ${tap}?`, fig: F.sankey({ inn: [inn, 100], ut: [[nyt.split(" ")[0].replace(",", ""), p, true], ["resten", 100 - p]], enhet: "", ting: tg }).replace(new RegExp(`(resten[^0-9]{0,40})${100 - p}`), "$1?"), svar: 100 - p, enhet: "deler", losning: `$100-${p}=${100 - p}$ deler. Energien blir aldri borte, men en del blir til ${tap} som ikke gjør nytte for seg.`, hint: "Alt som går inn, må komme ut. Til sammen er det 100." }; };
const KJ = [[["sol", "strålingsenergi"], ["plante", "kjemisk energi"], ["menneske", "bevegelse"]], [["vann", "stillingsenergi"], ["turbin", "bevegelse"], ["generator", "elektrisk energi"], ["lampe", "lys"]], [["vind", "bevegelse"], ["vindmolle", "bevegelse"], ["generator", "elektrisk energi"], ["ovn", "varme"]], [["sol", "strålingsenergi"], ["solcelle", "elektrisk energi"], ["batteri", "kjemisk energi"], ["mobil", "lys og lyd"]], [["ved", "kjemisk energi"], ["baal", "varme og lys"], ["vann", "varme"]]];
const kjedeQ = (r, n) => { const k = r.av(KJ), i = r.hel(0, k.length - 1), navn = { sol: "sola", plante: "planten", menneske: "mennesket", vann: k === KJ[1] ? "vannet høyt oppe i magasinet" : "vannet i kjelen", turbin: "turbinen som går rundt", generator: "generatoren", lampe: "lampa", vind: "vinden", vindmolle: "vindturbinen", ovn: "ovnen", solcelle: "solcella", batteri: "batteriet", mobil: "mobilen", ved: "veden", baal: "bålet" }[k[i][0]], alle = ["strålingsenergi", "kjemisk energi", "bevegelse", "stillingsenergi", "elektrisk energi", "varme", "lys"].filter(x => !k[i][1].includes(x) && !(k[i][1] === "varme" && x === "varme") && !(k[i][0] === "sol" && ["lys", "varme"].includes(x)) && !(k[i][0] === "lampe" && ["varme", "strålingsenergi"].includes(x)) && !(k[i][0] === "ovn" && x === "strålingsenergi") && !(k[i][0] === "baal" && ["strålingsenergi"].includes(x)) && !(k[i][0] === "mobil" && ["varme", "strålingsenergi"].includes(x)) && !(k[i][0] === "vann" && k === KJ[1] && x === "bevegelse") && !(k[i][0] === "menneske" && ["kjemisk energi", "varme"].includes(x))); return { type: "valg", sp: `Hvilken energiform hører til **${navn}**?`, fig: F.energikjede(k.map((x, j) => [x[0], j === i ? "?" : x[1]])), svar: k[i][1], feil: r.trekk(alle, 3), losning: { t: `Her er hele kjeden. ${stor1(navn)}: **${k[i][1]}**. Energien skifter form, men blir ikke borte.`, f: F.energikjede(k, { tap: true }) }, hint: { stillingsenergi: "Det ligger høyt oppe og kan falle.", bevegelse: "Noe flytter seg eller går rundt.", "kjemisk energi": "Energien er lagret i et stoff.", "elektrisk energi": "Det går i ledninger.", "strålingsenergi": "Den kommer gjennom rommet til oss." }[k[i][1]] || "Hva merker du når du er i nærheten?" }; };
Object.assign(FIG, {
  norgestrom: () => F.soyler([["vannkraft", 90], ["vindkraft", 9], ["annet", 1]], { over: true }), hjemme: () => F.soyler([["varme i rom", 64], ["varmt vann", 15], ["resten", 21]], { over: true }),
  pearer: () => F.bilde("virkningsgrad", { navn: ["led", "glo"] }), vannk: () => F.bilde("vannkraftverk", { navn: ["magasin", "ror", "turbin", "gen"] }), dognet: () => F.soyler([["kl. 3", 1.2], ["kl. 8", 3.9], ["kl. 12", 1.8], ["kl. 17", 4.6], ["kl. 22", 2.4]], { over: true })
});
lag({
  id: "nf6-energibruk", kap: "Strøm og energi", navn: "Energien vi bruker", ikon: "💡", om: "Hvor kommer strømmen fra, og hvor blir den av?",
  forklar: () => [
    { t: "Hva bruker mest strøm hjemme hos deg? Mange gjetter på mobilen eller TV-en. Men en varm dusj på ti minutter bruker mer energi enn å lade mobilen hver dag i **flere måneder**!" },
    { t: "Energi kan ikke lages eller bli borte. Den bare **skifter form**. Trykk på bildet og finn de ulike formene.", f: F.bilde("energiformer", { utforsk: true }) },
    { t: "I Norge kom omtrent **90 prosent** av strømmen fra vannkraft i 2025. Vannet høyt oppe i magasinet har stillingsenergi. Når det faller, får det fart. Turbinen går rundt, og generatoren lager strøm. Følg vannet nedover.", f: F.bilde("vannkraftverk", { utforsk: true }) },
    { t: "Vindkraft gir også mye strøm, og noen har solceller på taket. Alle måtene har **fordeler og ulemper**. Vannkraft kan spares i magasiner, men endrer elver og fjell. Vindkraft slipper ikke ut klimagasser, men tar plass i naturen. Hvor kraftverkene skal stå, er folk uenige om." },
    { t: "Hva går strømmen til hjemme? I mange norske hjem går **det meste** til å varme opp rom og vann. Tallene her er prosent, fra et utvalg norske husstander.", f: FIG.hjemme() },
    { t: "Energi måles ofte i **kilowattimer**, kWh. En ovn på 1 kilowatt som står på i én time, bruker 1 kWh. Regelen er: **kilowatt ganger timer**. På strømmåleren kan du se hvor mye dere bruker." },
    { t: "Noen ting utnytter energien bedre enn andre. En LED-pære og en gammel glødepære kan gi like mye lys, men glødepæra bruker mer enn sju ganger så mye energi. Resten blir varme.", f: FIG.pearer() },
    { t: "**Husk:** energien skifter form, oppvarming og varmt vann bruker mest, og kWh er kilowatt ganger timer. Vil dere spare, hjelper det mest å dusje kortere, skru ned varmen der ingen er, og tette trekk rundt vinduer. Det kan du snakke med de voksne om." }
  ],
  I: [{ b: "vannkraftverk", n: [1, 4], sp: "Hvilken del av vannkraftverket har spørsmålstegnet?", d: `1 # magasin # vannmagasinet # samler regn og smeltevann høyt oppe
1 # turbin # turbinen # går rundt når vannet treffer skovlene
2 # dam # demningen # holder vannet tilbake
2 # gen # generatoren # gjør bevegelse om til elektrisk energi
2 # ror # røret # gir vannet stor fart på vei ned
3 # nett # kraftnettet # sender strømmen dit folk bor
4 # trafo # transformatoren # hever spenningen så mindre energi går tapt i ledningene` }, { b: "vindturbin", n: [2, 5], sp: "Hvilken del av vindturbinen har spørsmålstegnet?", d: `2 # blad # rotorbladet # blir dyttet rundt av vinden
2 # taarn # tårnet # løfter bladene opp dit det blåser mer
3 # gen # generatoren # lager elektrisk energi av bevegelse
4 # gir # girkassen # gjør langsom dreining om til rask
4 # brems # bremsen # stopper turbinen når det blåser for mye` }, { b: "energiformer", n: [1, 3], sp: "Hvilken energiform viser spørsmålstegnet?", d: `1 # str # strålingsenergien # kommer til oss som lys og varme fra sola
2 # still # stillingsenergien # finnes i ting som er høyt oppe
2 # kjem # den kjemiske energien # er lagret i mat, ved og batterier
2 # bev # bevegelsesenergien # finnes i alt som er i fart
3 # elast # den elastiske energien # er lagret i en strikk som er spent` }],
  Q: `1 # Hva brukes det meste av strømmen til i et vanlig norsk hjem? # å varme opp rom og vann # å lade mobiler|å se på TV|å ha lys på rommet # Å lage varme krever mye energi. # Hva står på hele vinteren? # hjemme
1 # Hvor kommer det meste av den norske strømmen fra? # vannkraft # kullkraft|kjernekraft|solceller # I 2025 kom omtrent 90 prosent av strømmen fra vannkraft (SSB). # Norge har mye regn og høye fjell. # norgestrom
1 # Hva skjer med energien når du bruker den? # Den går over i andre former # Den blir borte for alltid|Den blir til vann|Den blir mer og mer # Lampa gjør strøm til lys og varme. Til slutt blir det meste til varme. # Kan energi forsvinne?
1 # Hva sparer **mest** energi? # å dusje fem minutter kortere # å slå av nattlampa ett minutt før|å ta ut laderen når mobilen er full|å se på TV med lav lyd # Å varme vann bruker mye energi. Å spare på de store tingene hjelper mest. # Hva lager varme?
1 # Hvilken energi har vannet i et magasin høyt oppe i fjellet? # stillingsenergi # lyd|kjerneenergi|elastisk energi # Den kan bli til fart når vannet faller. # Vannet er høyt oppe.
1 # Hvilke energikilder er **fornybare**? # vann|vind|sol # kull|olje # Fornybare kilder blir ikke brukt opp. Kull og olje har brukt millioner av år på å bli til. # Hva kommer tilbake av seg selv?
2 # Hva måler vi i **kilowattimer** (kWh)? # hvor mye energi som er brukt # hvor lang tid det har gått|hvor mye strømmen veier|hvor sterk vinden er # Strømregningen viser antall kWh. # Hva står det på strømmåleren?
2 # Når på døgnet brukte denne familien mest strøm hver time? # klokka 17 # klokka 3|klokka 12|klokka 22 # Da er mange hjemme og lager middag. Tallene i diagrammet er kWh per time. # Finn den høyeste søylen. # dognet
2 # Hvorfor er en LED-pære bedre enn en gammel glødepære? # Mer av energien blir til lys # Mer av energien blir til varme i rommet|Den virker også når strømmen er borte|Den er større og tyngre å holde # Glødepæra gjør omtrent 95 prosent av energien til varme og stråling vi ikke ser. # Hva er jobben til en lyspære? # pearer
2 # Hva gjør **generatoren** i et kraftverk? # gjør bevegelse om til elektrisk energi # gjør vannet om til olje og bensin|kjøler ned vannet før det renner ut|lagrer lyset til det blir mørkt ute # Den har magneter og spoler med kobbertråd. # Hva kommer inn, og hva går ut? # vannk
2 # Hva er en **ulempe** med vindkraft? # Den lager lite strøm når det er vindstille # Den bruker opp vinden, så den blir borte for alltid|Den slipper ut mye CO₂ hver dag den går rundt|Den virker bare om natten når det er helt mørkt # Den tar også plass i naturen og kan forstyrre dyr. En fordel er at den ikke slipper ut klimagasser når den er i drift. # Hva trenger den for å gå rundt?
2 # Hva hjelper best mot varmetap i et gammelt hus? # å isolere og tette sprekker # å ha vinduene på gløtt hele dagen|å male veggene røde|å sette ovnen utenfor # Isolasjon har mye luft som holder på varmen. # Hvordan holder en dyne deg varm?
3 # En familie skrur ned varmen fra 23 til 20 grader om natten. Hvorfor sparer de energi? # Mindre varme lekker ut når forskjellen til ute er mindre # Kald luft bruker opp mindre strøm enn varm luft fordi den er tyngre|Ovnen lager strøm når den er av|Varmen blir lagret i veggene til sommeren # Jo større forskjell det er på inne og ute, jo fortere går varmen ut. # Når kjølner kakaoen fortest: i et varmt rom eller ute i snøen?
3 # Hvorfor kan vi si at mye av energien vi bruker, **kommer fra sola**? # Sola driver vind og regn og får plantene til å vokse # Sola sender strøm til oss gjennom lange, usynlige ledninger|Sola lager nytt kull i bakken hver eneste dag|Månen lager lys selv og sender det til sola # Sola fordamper vann som blir til regn i magasinene. Den varmer lufta så det blåser. # Hva får vannet opp i fjellet?
3 # Hva er en fordel med vannkraft med magasin sammenlignet med solceller? # Vannet kan spares til vi trenger strøm # Vannkraft trenger ikke regn|Vannkraft virker bare om sommeren|Magasiner tar ingen plass # Solceller lager strøm bare når det er lyst. Magasiner tar plass og endrer naturen. # Hva kan demningen gjøre?
3 # Hva er mest riktig å si om en gammel fryser som virker? # Den kan bruke mye mer strøm enn en ny # Den bruker ikke strøm fordi den er kald|Den bruker mindre jo eldre den blir|Alle frysere bruker like mye # Den står på hele døgnet. Se på energimerket når dere kjøper ny: A er best. # Hvor mange timer i døgnet står den på?
3 # Hvilken av disse energikjedene er riktig for å sykle? # mat, muskler, bevegelse # bevegelse, mat, muskler|sykkel, sol, mat|muskler, vind, mat # Maten har kjemisk energi. Musklene gjør den om til bevegelse og varme. # Hvor får du energien fra?
3 # Hva er forskjellen på **effekt** og **energi**? # Effekt er hvor fort energien brukes, og energi er hvor mye til sammen # Effekt måles alltid i kilowattimer, og energi måles i minutter og timer|Effekt er varme som vi kjenner, og energi er lys som vi kan se|Det er to forskjellige ord for nøyaktig det samme # Effekt måles i watt. En vannkoker har stor effekt, men står bare på noen minutter. # Tenk på en kran: hvor fort det renner, og hvor mye som er i bøtta.
4 # En vannkoker har effekt 2000 W og står på i 3 minutter. En lampe på 10 W står på i 24 timer. Hvem bruker mest energi? # lampa, med 0,24 kWh mot 0,1 kWh # vannkokeren, fordi 2000 er større enn 10|de bruker akkurat like mye|det kan ikke regnes ut # Vannkoker: 2 kW i 0,05 timer er 0,1 kWh. Lampa: 0,01 kW i 24 timer er 0,24 kWh. Tiden betyr også noe. # Både effekt og tid teller.
4 # Hvorfor er det lurt for alle om ikke alle lader elbilen klokka 17? # Da slipper ledningene i nettet å bli overbelastet # Strømmen er full av støy når det er mange som er våkne|Elbiler kan ikke lade når det er mørkt ute|Batteriet lader baklengs midt på dagen # Mange bruker mye strøm da. Lader folk om natten, holder nettet lenger uten at vi må bygge mer. # Når bruker folk mest? # dognet
4 # Hvorfor må vi hele tiden lage **like mye** strøm som vi bruker? # Strømnettet kan nesten ikke lagre energi # Det er en gammel tradisjon i kraftverkene|Strømmen blir dårlig hvis den blir gammel|Ledningene i Norge er for korte og tynne # Kraftverkene skrus opp og ned hele dagen. Vannet i magasinene virker som et lager. # Hvor er strømmen mellom kraftverket og kontakten?
4 # Hva er det sterkeste argumentet i en diskusjon om et nytt kraftverk? # Et som bygger på tall og kilder som andre kan sjekke # Et som er skrevet med store bokstaver og utropstegn|Et som veldig mange har likt og delt på nettet|Et som får folk til å bli sinte eller redde # Folk kan likevel være uenige om hva som er viktigst: natur, strøm, arbeidsplasser eller pris. # Hva kan andre kontrollere?
4 # En elbil bruker omtrent 80 deler av 100 til bevegelse, og en bensinbil omtrent 25. Hva betyr det? # Elbilen utnytter energien omtrent tre ganger så godt # Elbilen kjører omtrent tre ganger så fort på veien|Bensinbilen er omtrent tre ganger så lett å kjøre|Elbilen bruker nesten ikke energi i det hele tatt # Resten av energien i bensinbilen blir til varme i motoren og eksosen. # Hvor mange ganger går 25 opp i 80?
5 # Et hus brukte 60 kWh en kald dag og 25 kWh en mild dag. Hva er den beste forklaringen? # Det trengtes mer varme for å holde huset lunt # Folk dusjet ikke den milde dagen|Strømmåleren går fortere i kulde|Lampene bruker mer strøm når det snør # Oppvarming er den største posten i norske hjem. For å være sikker kan familien måle flere dager og sammenligne. # Hva er forskjellig på de to dagene?
5 # Hvorfor kan ikke en maskin gå for alltid uten å få ny energi? # Litt av energien blir alltid til varme på grunn av friksjon # Maskiner blir slitne av å jobbe og må sove om natten|Energien forsvinner ut i ingenting når ingen ser på|Det er ikke lov å lage maskiner som går så lenge # Mange har prøvd å lage en slik «evighetsmaskin», men ingen har klart det. # Hva skjer når deler gnis mot hverandre?
5 # Familien skal spare strøm. Hvilken plan er best? # Måle bruken i en uke, endre én ting og måle på nytt # Endre alt på en gang og håpe at regningen blir mindre|Slutte helt å bruke lys og sitte i mørket hver kveld|Gjette hva som bruker mest, og selge det til naboen # Slik ser de hva som virkelig hjelper. Det er et rettferdig forsøk hjemme. Husk at været også betyr noe. # Hvordan gjør en forsker det?
5 # Norge selger strøm til andre land når vi har mye, og kjøper når vi har lite. Hva er mest riktig å si om det? # Det gir sikrere tilgang i tørre år, men påvirker også prisen her # Det betyr at Norge ikke lager noe egen strøm, men kjøper alt fra andre land|Det skjer bare når mange glemmer å slå av lyset hjemme om natten|Strømmen blir sendt med skip i store batterier over Nordsjøen hver uke # Folk er uenige om hvor mye strøm vi bør dele med andre land. Det er en politisk diskusjon. # Tenk på både fordeler og ulemper.
5 # Hvilken utregning viser hvor mye en ovn på 1500 W bruker på 6 timer? # 1,5 · 6 = 9 kWh # 1500 · 6 = 9000 kWh|1500 : 6 = 250 kWh|1,5 + 6 = 7,5 kWh # 1500 watt er 1,5 kilowatt. Så ganger vi med timene. # Gjør om til kilowatt først.`,
  P: `1 # Energi kan skifte form # Energi kan lages av ingenting
1 # Å varme vann bruker mye energi # Å lade en mobil bruker mer energi enn å dusje
2 # Vannkraft og vindkraft er fornybare # Kull og olje er fornybare
2 # Strømmåleren viser energi i kWh # Strømmåleren viser temperaturen i huset
3 # En maskin gjør alltid litt av energien om til varme # En god maskin gjør ingenting om til varme
3 # Alle måter å lage strøm på har ulemper # Vannkraft har ingen ulemper
4 # Effekt måles i watt # Effekt måles i liter
4 # En LED-pære gir samme lys med mindre energi # En LED-pære trenger mer energi for å gi samme lys
5 # Tiden et apparat står på, betyr like mye som effekten # Bare effekten betyr noe, ikke tiden
5 # Vi kan være enige om tallene og uenige om hva som er viktigst # Når tallene er riktige, er det umulig å være uenige`,
  B: `1 # fornybar energi # energi fra kilder som ikke blir brukt opp
1 # vannkraft # strøm fra vann som faller
2 # vindkraft # strøm fra luft i bevegelse
2 # generator # maskin som gjør bevegelse om til strøm
2 # magasin # innsjø der vannet spares til kraftverket
3 # effekt # hvor mye energi som brukes hvert sekund
3 # kilowattime # energien en ovn på 1 kilowatt bruker på en time
4 # virkningsgrad # hvor stor del av energien som gjør nytte
4 # fossil energi # energi fra kull, olje og gass
5 # isolasjon # materiale som hindrer varmen i å slippe ut`,
  K: `1 # Følg energien fra regn til lys på rommet ditt. # Regn fyller magasinet|Vannet faller ned gjennom røret|Turbinen går rundt|Generatoren lager strøm|Lampa lyser
2 # Slik finner du ut hvor mye energi en lang dusj bruker. # Les av strømmåleren|Noen dusjer lenge|Vent til tanken er varm igjen|Les av måleren på nytt|Trekk det første tallet fra det andre
3 # Følg energien fra sola til en sykkeltur. # Sola skinner på kornet|Kornet lagrer kjemisk energi|Du spiser brød|Musklene bruker energien|Sykkelen får fart
4 # Ranger etter hvor mye energi det bruker, fra minst til mest. # lade en mobil én gang|en time med TV|en time med panelovn på 1000 W|en time med stekeovn på 2500 W`,
  Y: `1 # Det meste av strømmen i Norge kommer fra [vannkraft|kullkraft|kjernekraft].
2 # I norske hjem går mest strøm til [varme|lys|lading].
3 # Kilowatt ganger [timer|meter|kilo] gir kilowattimer.
4 # Turbinen har [bevegelsesenergi|lydenergi|kjerneenergi], og generatoren lager [elektrisk energi|kjemisk energi|vann].
5 # Når forskjellen mellom inne og ute er [stor|liten], går varmen [fort|sakte] ut av huset.`,
  S: [{ n: [1, 4], sp: "Fornybar eller ikke fornybar energikilde?", k: ["Fornybar", "Ikke fornybar"], t: `0 # vind
0 # sollys
0 # vann som renner
0 # bølger
0 # varme fra jorda
0 # ved fra skog som vokser opp igjen
1 # olje
1 # kull
1 # naturgass
1 # bensin
1 # diesel` }, { n: [1, 5], sp: "Bruker det mye eller lite energi på en time?", k: ["Mye", "Lite"], t: `0 # panelovn
0 # stekeovn
0 # varmtvannstank som varmer
0 # tørketrommel
0 # varm dusj som renner
1 # LED-pære
1 # mobillader
1 # ruter for trådløst nett
1 # vekkerklokke
1 # høyttaler på lav lyd` }],
  X: [[3, 1, 5, kwhQ], [1.4, 2, 5, sankQ], [1.8, 1, 5, kjedeQ]],
  rask: (r) => { if (r.sjanse(.4)) { const a = r.hel(1, 4), b = r.hel(2, 9); return { q: `${a} kW i ${b} timer`, svar: `${a * b} kWh`, feil: [...new Set([a + b, a * b + 1, a * b * 10, a * b - 1])].filter(x => x !== a * b && x > 0).slice(0, 3).map(x => `${x} kWh`) }; } const k = r.av([["Mest av norsk strøm", "vannkraft", ["kullkraft", "solkraft", "kjernekraft"]], ["Bruker mest strøm", "varme", ["lys", "lading", "TV"]], ["Lager strøm av fart", "generator", ["bryter", "demning", "lampe"]], ["Vann høyt oppe har", "stillingsenergi", ["lydenergi", "strøm", "varme"]], ["Lagret i et batteri", "kjemisk energi", ["lyd", "vind", "fart"]], ["Fossil energi", "kull", ["vind", "sol", "vann"]], ["Fornybar energi", "vind", ["olje", "kull", "gass"]], ["Best utnyttelse", "LED-pære", ["glødepære", "bål", "stearinlys"]], ["1000 watt er", "1 kW", ["10 kW", "100 kW", "1 kWh"]], ["Måles i kWh", "energi", ["lengde", "tid", "vekt"]]]); return { q: k[0], svar: k[1], feil: k[2] }; }
});
}
