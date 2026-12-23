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
    { t: "En enkel krets har et **batteri** som skyver, **ledninger** som leder, og noe som bruker energien, som en **pære**. En **bryter** kan bryte veien. Metaller er gode **ledere**. Plast, gummi og glass er **isolatorer** og stopper strømmen. Trykk på delene.", f: F.bilde("stromkrets", { utforsk: true }) },
    { t: "I stedet for å tegne pærer og batterier nøyaktig, bruker elektrikere **symboler**. Da kan alle i verden lese tegningen.", f: FIG.symboler() },
    { t: "Pærer kan kobles på to måter. I en **seriekobling** står de etter hverandre i én vei. I en **parallellkobling** har hver pære sin egen vei. Hjemme er lampene parallellkoblet, så lampa på kjøkkenet lyser selv om den på badet er slukket.", f: F.bilde("serieparallell", { utforsk: true }) },
    { t: "Hvor hardt batteriet skyver, heter **spenning**, og vi måler det i **volt**. To batterier på 1,5 volt etter hverandre gir 3 volt. I en seriekobling **deler** pærene spenningen, så de lyser svakere. I en parallellkobling får hver pære **hele** spenningen.", f: rad([[FIG.kserie(), "serie: 1,5 V på hver"], [FIG.kpar(), "parallell: 3 V på hver"]], 170) },
    { t: "Strøm og magnetisme hører sammen. Når det går strøm i en ledning rundt en jernspiker, blir spikeren en **elektromagnet**. Endre strømmen og antall vindinger. Hvor mange binders klarer du å løfte?", f: F.sim("elektromagnet", { i: .5, n: 5 }) },
    { t: "Vanlige magneter har to **poler**: nord (N) og sør (S). Ulike poler trekker på hverandre. Like poler skyver hverandre bort. En **elmotor** bruker dette til å gå rundt, for eksempel i en vifte eller en elsykkel.", f: F.bilde("magnetpar", {}) },
    { t: "Spenningen i stikkontakten er **230 volt**. Den kan drepe. Gjør derfor **bare** forsøk med små batterier. Stikk aldri noe i en kontakt, og hold vann og strøm unna hverandre. Klatre aldri i master eller på togvogner. Strømmen kan slå over uten at du tar på ledningen. I sikringsskapet er det **sikringer**. De bryter strømmen når den blir så stor at ledningene kan bli for varme.", f: FIG.sikr() },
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
2 # Hvorfor er lampene i et hus **parallellkoblet**? # Da kan hver lampe slås av og på alene # Da bruker de ikke strøm|Da trenger vi ikke brytere|Da lyser de bare når alle er på # Hver lampe har sin egen vei og sin egen bryter. # Slukner alle lampene når du slår av én?
2 # Hva kan gjøre en elektromagnet **sterkere**? # flere vindinger|mer strøm|en kjerne av jern # en kjerne av tre|å slå av strømmen # Prøv selv i modellen: endre én ting om gangen. # Husk hva som skjedde med bindersene.
2 # Hvorfor må du aldri sende en drage opp nær en høyspentledning? # Strømmen kan gå gjennom snora og ned til deg # Dragen kan bli redd og fly vekk|Ledningen lager for mye vind for dragen|Det er vanskelig å se dragen # Strømmen kan også slå over gjennom lufta. Hold god avstand til høyspent. # Hvor kan strømmen gå hvis dragen treffer ledningen?
3 # Du kobler to like pærer etter hverandre i stedet for én. Hva ser du? # Begge lyser svakere enn den ene gjorde alene # Begge lyser mye sterkere enn før|Den første lyser sterkt, og den siste er mørk|Bare den som er nærmest pluss, lyser # Pærene deler spenningen fra batteriet. Det går like mye strøm gjennom begge. # Hvor mye spenning får hver av dem? # kserie
3 # Hva gjør en **sikring**? # bryter strømmen når den blir for stor # lagrer strøm som vi kan bruke om natten|gjør strømmen om til lys og varme|måler hvor varmt det er inne og ute # For mye strøm gir varme ledninger, og det kan begynne å brenne. # Hva kan skje hvis ledningene blir for varme? # sikr
3 # Hvorfor går det ikke strøm i pæra på tegningen? # Den ene bryteren er åpen # Batteriet er snudd|Det er for mange ledninger|Pæra har ikke navn # I en seriekobling må **alle** bryterne være lukket. # Se på begge bryterne. # ktrapp
3 # Hva må du gjøre **først** hvis en venn henger fast i noe med strøm? # slå av strømmen hvis det er trygt # dra vennen løs med hendene så fort du kan~Da kan du få strøm i deg selv.|helle vann på så det slutter|ta et bilde til de voksne # Strømmen kan gå videre til deg. Slå av først, og ring 113. # Hva må bort før du kan ta på vennen?
3 # Hva er forskjellen på en elektromagnet og en vanlig stavmagnet? # Elektromagneten kan slås av og på # Elektromagneten har bare én pol|Stavmagneten trenger batteri|Elektromagneten trekker på plast # Derfor brukes den på skraphauger: den løfter jern og slipper når strømmen er av. # Hva skjer når strømmen er av?
3 # Hvorfor må små **knappebatterier** holdes unna små barn? # De kan gi alvorlige skader hvis de blir svelget # De er altfor tunge for små barn|De kan sluke all strømmen i hele huset|De kan bli til sterke magneter # Ring **113** med en gang hvis et barn kan ha svelget et batteri, også om barnet virker friskt. # Hva gjør små barn med små ting?
4 # En **kortslutning** skjer når strømmen får en vei uten pære eller annet som bruker energi. Hvorfor er det farlig? # Strømmen blir veldig stor, og ledningen kan bli glovarm # Strømmen stopper, så alle lampene slukner|Batteriet blir fullt igjen|Ledningen blir så kald at den knekker i to # Koble aldri en ledning rett fra pluss til minus på et batteri. # Hva bremser strømmen i en vanlig krets?
4 # Hva er en **motor** i en elsykkel et eksempel på? # elektrisk energi som blir til bevegelse # bevegelse som blir til kjemisk energi i mat|lys som blir til lyd i hjulene|varme som blir til kulde når det regner # Inni motoren dytter magnetfelt og strøm på hverandre så den går rundt. # Hva går inn, og hva kommer ut?
4 # Hvordan kan du finne ut om et ukjent stoff leder strøm? # sette det inn i en krets med batteri og pære, og se om den lyser # stikke det i stikkontakten hjemme og se om det begynner å lyse|slikke på det og kjenne etter om det smaker salt eller surt|veie det på en kjøkkenvekt og sammenligne med kobber # Lyser pæra, leder stoffet. Bruk bare et lite batteri. # Hva skjer med pæra når kretsen er hel?
4 # En julekjede er seriekoblet. Én pære er løs, og alle er mørke. Hva er beste måte å finne feilen på? # skru på én pære om gangen med støpselet ute # skru på pærene mens den er koblet til|bytte stikkontakt|kaste treet # I en gammel, seriekoblet kjede stopper én løs pære alt. Ta alltid ut støpselet før du tar på pærer. # Hvordan kan du teste én ting om gangen, og være trygg?
4 # Hvorfor står det **230 V** på en brødrister, men bare **5 V** på en mobillader ut mot mobilen? # Laderen senker spenningen til noe mobilen tåler # Mobilen lager spenningen sin selv når den ligger stille|Brødristeren er eldre enn mobilen og bruker gammel strøm|Tallene viser hvor mye de to tingene veier # Koblingen fra 230 volt til 5 volt skjer inni laderen. Bruk derfor ladere som er godkjent. # Hva gjør laderen med spenningen?
4 # Hva er det **ikke** lurt å gjøre når mobilen lader? # legge den under puta # legge den på et bord|lade den når noen er våkne|bruke laderen som hører til # Varmen kommer ikke bort under puta. Batterier kan da bli så varme at det begynner å brenne. # Hvor blir varmen av?
5 # Du har to brytere i **serie** med en pære. Når lyser den? # bare når begge er lukket # når minst én er lukket~Da ville bryterne stått parallelt.|bare når begge er åpne|alltid # Slik er det i mange maskiner: en sag kan ha to knapper, så begge hendene må være på et trygt sted. # Hva må til for at veien er hel? # ktrapp
5 # To brytere står **parallelt** foran en pære. Når lyser den? # når minst én av dem er lukket # bare når begge er lukket~Da ville bryterne stått i serie.|aldri|bare når begge er åpne # Strømmen trenger bare én hel vei. Slik kan en ringeklokke ha én knapp ved hver dør. # Hvor mange veier kan strømmen velge?
5 # En elev påstår: «Strømmen blir brukt opp i den første pæra.» Hvordan kan du vise at det er feil? # Vise at to like pærer i serie lyser like sterkt # Vise at en pære blir varm når den har lyst en stund|Bytte til en ledning med en annen farge på plasten|Bruke en større pære først og en mindre etterpå # Var strømmen brukt opp, ville den andre pæra vært mørk. Det er energien som gjøres om, elektronene blir ikke borte. # Hvordan burde den andre pæra lyse hvis eleven hadde rett? # kserie
5 # Hvorfor blir et kraftverk også laget med **magneter**? # Når en magnet beveges ved en spole, går det strøm # Magneter holder kraftverket på plass|Magneter lager vind som dytter på turbinen|Magneter varmer opp vannet så det koker # Det heter en generator. Den er som en motor som virker motsatt vei. # Hva kan bevegelse og magneter lage sammen?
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
  K: `1 # Lag en krets med en lyspære. # Finn et batteri, to ledninger og en pære|Fest den ene ledningen til plusspolen|Fest den andre ledningen til minuspolen|Hold de to løse endene mot pæra|Se om pæra lyser
2 # Lag en elektromagnet sammen med en voksen. # Finn en jernspiker, isolert ledning og et batteri på 1,5 volt|Snurr ledningen mange ganger rundt spikeren|Koble endene til batteriet|Løft binders med spikeren|Koble fra etter noen sekunder, for ledningen blir varm
3 # Noen har fått strøm i seg. Hva er riktig rekkefølge? # Slå av strømmen hvis det er trygt|Kontroller at personen ikke tar i noe med strøm|Ring 113|Gjør det de sier på telefonen til hjelpen kommer
4 # Pæra i kretsen lyser ikke. Let etter feilen på en ryddig måte. # Se at bryteren er lukket, og at pæra fortsatt er mørk|Lag en gjetning: «Kanskje batteriet er tomt»|Bytt bare batteriet, og la alt annet være likt|Se om pæra lyser nå|Skriv ned hva du fant ut`,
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
Spenning i kontakten # 230 V # 1,5 V|5 V|12 V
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
  if (v === 1) { const a = r.trekk(APP.filter((x, i, l) => l.findIndex(y => y[1] === x[1]) === i), 4), s = a.reduce((p, q) => p[1] > q[1] ? p : q); return { type: "valg", sp: "Hvilket apparat bruker **mest energi** hvis alle står på like lenge?", fig: F.tabell([["Apparat", "Effekt"], ...a.map(x => [x[0], `${x[1]} W`])]), valg: a.map(x => x[0]), svar: s[0], losning: `${stor1(s[0])} har størst effekt: ${s[1]} watt.${s[1] >= 1000 ? " Ting som lager **varme**, bruker ofte mye." : ""}`, hint: "Finn det største tallet. Watt sier hvor mye energi apparatet bruker hvert sekund." }; }
  if (v === 2) { const a = r.hel(120, 480) * 10 + r.hel(0, 9), d = r.hel(12, 60); return { type: "tall", sp: "Strømmåleren viser hvor mye energi huset har brukt til sammen. Hvor mye brukte familien på **ett døgn**?", fig: F.tabell([["Når", "Måleren viser"], ["mandag kl. 8", `${tall(a)} kWh`], ["tirsdag kl. 8", `${tall(a + d)} kWh`]]), svar: d, enhet: "kWh", losning: `$${tall(a + d)}-${tall(a)}=${d}$ kWh.`, hint: "Finn forskjellen på de to tallene." }; }
  if (v === 3) { const kw = r.av([1, 2]), t = r.hel(2, 9); return { type: "tall", sp: `En ovn på ${kw} kilowatt står på i ${t} timer. Hvor mange **kilowattimer** bruker den?`, svar: kw * t, enhet: "kWh", losning: `Energi er effekt ganger tid: $${kw}\\cdot ${t}=${kw * t}$ kWh.`, hint: "Gang kilowatt med timer." }; }
  if (v === 4) { const k = r.hel(3, 12), p = r.av([1, 2]); return { type: "tall", sp: `En familie bruker ${k} kWh på varmt vann hver dag. En kortere dusj hver sparer ${p} kWh om dagen. Hvor mye sparer de på en **måned** med 30 dager?`, svar: p * 30, enhet: "kWh", losning: `$${p}\\cdot 30=${p * 30}$ kWh. Tallet ${k} trenger du ikke for å svare.`, hint: "Hvor mye sparer de hver dag, og hvor mange dager er det?" }; }
  if (v === 5) { const w = r.av([500, 1500, 2500]), t = r.av([2, 4, 6]); return { type: "tall", sp: `Et apparat på ${tall(w)} watt står på i ${t} timer. Hvor mange **kilowattimer** blir det? (1000 watt er 1 kilowatt.)`, svar: w / 1000 * t, enhet: "kWh", hvis: { [w * t]: "Det er wattimer. Del på 1000." }, losning: `${tall(w)} W er ${tall(w / 1000)} kW. $${tall(w / 1000)}\\cdot ${t}=${tall(w / 1000 * t)}$ kWh.`, hint: "Gjør først om til kilowatt." }; }
  const t = r.av([1000, 2000, 5000]), g = 60, l = 8, s = (g - l) * t / 1000; return { type: "tall", sp: `En gammel glødepære bruker 60 watt, og en LED-pære som lyser like godt, bruker 8 watt. Begge lyser i ${tall(t)} timer. Hvor mange **kWh** sparer LED-pæra?`, svar: s, enhet: "kWh", hvis: { [(g - l) * t]: "Det er wattimer. Del på 1000." }, losning: `Forskjellen er $60-8=52$ watt. $52\\cdot ${t}:1000=${s}$ kWh.`, hint: "Finn forskjellen i watt. Gang med timene, og del på 1000." };
};
const SANK = [["bensin", "bil", "bevegelse", 25], ["strøm", "bil", "bevegelse", 80], ["strøm", "lampe", "lys", 40], ["strøm", "motor", "bevegelse", 85], ["ved", "ovn", "varme i rommet", 75], ["strøm", "mobil", "lys, lyd og signaler", 60]];
/* Bytter tallet foran «navn» med et spørsmålstegn. Stopper med en feil hvis figuren ser annerledes ut enn ventet, så svaret aldri vises */
const skjulTall = (svg, t, navn) => { const m = new RegExp(`>\\s*${t}\\s+${navn}\\s*<`, "g"), ut = svg.replace(m, `>? ${navn}<`); if ((svg.match(m) || []).length !== 1 || new RegExp(`>[^<]*\\b${t}\\b`).test(ut)) throw new Error(`skjulTall: fant ikke «${t} ${navn}» akkurat én gang i figuren`); return ut; };
const sankQ = (r, n) => { const [inn, tg, nyt, p0] = r.av(SANK), p = p0 + r.hel(-2, 2) * 2, navn = tg === "bil" ? (inn === "strøm" ? "en elbil" : "en bensinbil") : { lampe: "en LED-lampe", motor: "en elektrisk motor", ovn: "en vedovn", mobil: "en mobil" }[tg], tap = tg === "ovn" ? "varme og gass ut pipa" : "varme"; return { type: "tall", sp: `Diagrammet viser energien i **${navn}** (omtrentlige tall). Av 100 deler energi inn blir ${p} deler til ${nyt}. Hvor mange deler blir til ${tap}?`, fig: skjulTall(F.sankey({ inn: [inn, 100], ut: [[nyt.split(" ")[0].replace(",", ""), p, true], ["resten", 100 - p]], enhet: "", ting: tg }), 100 - p, "resten"), svar: 100 - p, enhet: "deler", losning: `$100-${p}=${100 - p}$ deler. Energien blir aldri borte, men en del blir til ${tap} som ikke gjør nytte for seg.`, hint: "Alt som går inn, må komme ut. Til sammen er det 100." }; };
const KJ = [[["sol", "strålingsenergi"], ["plante", "kjemisk energi"], ["menneske", "bevegelse"]], [["vann", "stillingsenergi"], ["turbin", "bevegelse"], ["generator", "elektrisk energi"], ["lampe", "lys"]], [["vind", "bevegelse"], ["vindmolle", "bevegelse"], ["generator", "elektrisk energi"], ["ovn", "varme"]], [["sol", "strålingsenergi"], ["solcelle", "elektrisk energi"], ["batteri", "kjemisk energi"], ["mobil", "lys og lyd"]], [["ved", "kjemisk energi"], ["baal", "varme og lys"], ["luft", "varme"]]];
/* Energiformer som også kan passe til delen, og derfor aldri skal stå som galt svar */
const KJ_OGSAA = { sol: ["lys", "varme"], plante: ["lys", "strålingsenergi"], menneske: ["kjemisk energi", "varme"], generator: ["bevegelse", "varme"], lampe: ["varme", "strålingsenergi", "elektrisk energi"], vindmolle: ["elektrisk energi"], ovn: ["strålingsenergi", "elektrisk energi"], solcelle: ["strålingsenergi", "lys"], batteri: ["elektrisk energi"], mobil: ["varme", "strålingsenergi", "elektrisk energi"], ved: ["varme"], baal: ["strålingsenergi", "kjemisk energi"], vann: ["bevegelse"], luft: ["bevegelse", "strålingsenergi", "lys"] };
const kjedeQ = (r, n) => { const k = r.av(KJ), i = r.hel(0, k.length - 1), navn = { sol: "sola", plante: "planten", menneske: "mennesket", vann: "vannet høyt oppe i magasinet", luft: "lufta rundt bålet", turbin: "turbinen som går rundt", generator: "generatoren", lampe: "lampa", vind: "vinden", vindmolle: "vindturbinen", ovn: "ovnen", solcelle: "solcella", batteri: "batteriet", mobil: "mobilen", ved: "veden", baal: "bålet" }[k[i][0]], ogsaa = KJ_OGSAA[k[i][0]] || [], alle = ["strålingsenergi", "kjemisk energi", "bevegelse", "stillingsenergi", "elektrisk energi", "varme", "lys"].filter(x => !k[i][1].includes(x) && !ogsaa.includes(x)); return { type: "valg", sp: `Hvilken energiform passer best til **${navn}** i denne kjeden?`, fig: F.energikjede(k.map((x, j) => [x[0], j === i ? "?" : x[1]])), svar: k[i][1], feil: r.trekk(alle, 3), losning: { t: `Her er hele kjeden. ${stor1(navn)}: **${k[i][1]}**. Energien skifter form, men blir ikke borte.`, f: F.energikjede(k, { tap: true }) }, hint: { stillingsenergi: "Det ligger høyt oppe og kan falle.", bevegelse: "Noe flytter seg eller går rundt.", "kjemisk energi": "Energien er lagret i et stoff.", "elektrisk energi": "Det går i ledninger.", "strålingsenergi": "Den kommer gjennom rommet til oss." }[k[i][1]] || "Hva merker du når du er i nærheten?" }; };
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
    { t: "Vindkraft gir også mye strøm, og noen har solceller på taket. Vann, vind og sol er **fornybare** kilder, for de blir ikke brukt opp. Kull, olje og gass er **ikke fornybare**. Alle måtene har **fordeler og ulemper**. Vannkraft kan spares i magasiner, men endrer elver og fjell. Vindkraft slipper ikke ut klimagasser når den er i drift, men tar plass i naturen. Hvor kraftverkene skal stå, er folk uenige om." },
    { t: "Hva går strømmen til hjemme? I mange norske hjem går **det meste** til å varme opp rom og vann. Tallene her er prosent, fra et utvalg norske husstander.", f: FIG.hjemme() },
    { t: "Hvor fort et apparat bruker energi, heter **effekt** og måles i **watt**. 1000 watt er 1 kilowatt. Selve energien måles ofte i **kilowattimer**, kWh. En ovn på 1 kilowatt som står på i én time, bruker 1 kWh. Regelen er: **kilowatt ganger timer**. På strømmåleren kan du se hvor mye dere bruker." },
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
2 # Hva gjør **generatoren** i et kraftverk? # gjør bevegelse om til elektrisk energi # gjør vannet om til olje og bensin|kjøler ned vannet i røret|lagrer lyset til det blir mørkt # Den har magneter og spoler med kobbertråd. # Hva kommer inn, og hva går ut? # vannk
2 # Hva er en **ulempe** med vindkraft? # Den lager lite strøm når det er vindstille # Den bruker opp vinden, så den blir borte for alltid|Den slipper ut mye CO₂ hver dag den går rundt|Den virker bare om natten når det er helt mørkt # Den tar også plass i naturen og kan forstyrre dyr. En fordel er at den ikke slipper ut klimagasser når den er i drift. # Hva trenger den for å gå rundt?
2 # Hva hjelper best mot varmetap i et gammelt hus? # å isolere og tette sprekker # å ha vinduene på gløtt hele dagen|å male veggene røde|å sette ovnen utenfor # Isolasjon har mye luft som holder på varmen. # Hvordan holder en dyne deg varm?
3 # En familie skrur ned varmen fra 23 til 20 grader om natten. Hvorfor sparer de energi? # Mindre varme lekker ut når forskjellen til ute er mindre # Kald luft bruker mindre strøm enn varm luft|Ovnen lager strøm når den er av|Varmen blir lagret i veggene til sommeren # Jo større forskjell det er på inne og ute, jo fortere går varmen ut. # Når kjølner kakaoen fortest: i et varmt rom eller ute i snøen?
3 # Hvorfor kan vi si at mye av energien vi bruker, **kommer fra sola**? # Sola driver vind og regn og får plantene til å vokse # Sola sender strøm til oss i ledninger|Sola lager nytt kull i bakken hver eneste dag|Månen lager lys selv og sender det til sola # Sola fordamper vann som blir til regn i magasinene. Den varmer lufta så det blåser. # Hva får vannet opp i fjellet?
3 # Hva er en fordel med vannkraft med magasin sammenlignet med solceller? # Vannet kan spares til vi trenger strøm # Vannkraft trenger ikke regn|Vannkraft virker bare om sommeren|Magasiner tar ingen plass # Solceller lager strøm bare når det er lyst. Magasiner tar plass og endrer naturen. # Hva kan demningen gjøre?
3 # Hva er mest riktig å si om en gammel fryser som virker? # Den kan bruke mye mer strøm enn en ny # Den trenger ikke strøm lenger|Den bruker mindre for hvert år|Alle frysere bruker like mye # Den står på hele døgnet. Se på energimerket når dere kjøper ny: A er best. # Hvor mange timer i døgnet står den på?
3 # Hvilken av disse energikjedene er riktig for å sykle? # mat, muskler, bevegelse # bevegelse, mat, muskler|sykkel, sol, mat|muskler, vind, mat # Maten har kjemisk energi. Musklene gjør den om til bevegelse og varme. # Hvor får du energien fra?
3 # Hva er forskjellen på **effekt** og **energi**? # Effekt er hvor fort energien brukes, og energi er hvor mye til sammen # Effekt måles alltid i kilowattimer, og energi måles i minutter og timer|Effekt er varme som vi kjenner, og energi er lys som vi kan se|Det er to forskjellige ord for nøyaktig det samme # Effekt måles i watt. En vannkoker har stor effekt, men står bare på noen minutter. # Tenk på en kran: hvor fort det renner, og hvor mye som er i bøtta.
4 # En vannkoker har effekt 2000 W og står på i 3 minutter. En lampe på 10 W står på i 24 timer. Hvem bruker mest energi? # lampa, med 0,24 kWh mot 0,1 kWh # vannkokeren, fordi 2000 er større enn 10|de bruker akkurat like mye|det kan ikke regnes ut # Vannkoker: 2 kW i 0,05 timer er 0,1 kWh. Lampa: 0,01 kW i 24 timer er 0,24 kWh. Tiden betyr også noe. # Både effekt og tid teller.
4 # Hvorfor er det lurt for alle om ikke alle lader elbilen klokka 17? # Da slipper ledningene i nettet å bli overbelastet # Strømmen er full av støy på den tida|Elbiler kan ikke lade når det er mørkt ute|Batteriet lader baklengs midt på dagen # Mange bruker mye strøm da. Lader folk om natten, holder nettet lenger uten at vi må bygge mer. # Når bruker folk mest? # dognet
4 # Hvorfor må vi hele tiden lage **like mye** strøm som vi bruker? # Strømnettet kan nesten ikke lagre energi # Det er en gammel tradisjon i kraftverkene|Strømmen blir dårlig hvis den blir gammel|Ledningene i Norge er for korte og tynne # Kraftverkene skrus opp og ned hele dagen. Vannet i magasinene virker som et lager. # Hvor er strømmen mellom kraftverket og kontakten?
4 # Hva er det sterkeste argumentet i en diskusjon om et nytt kraftverk? # Et som bygger på tall og kilder som andre kan sjekke # Et som er skrevet med store bokstaver|Et som veldig mange har likt og delt på nettet|Et som får folk til å bli sinte eller redde # Folk kan likevel være uenige om hva som er viktigst: natur, strøm, arbeidsplasser eller pris. # Hva kan andre kontrollere?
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
  X: [[3, 1, 5, kwhQ], [1.4, 2, 4, sankQ], [1.8, 1, 5, kjedeQ]],
  rask: (r) => { if (r.sjanse(.4)) { const a = r.hel(1, 4), b = r.hel(2, 9); return { q: `${a} kW i ${b} timer`, svar: `${a * b} kWh`, feil: [...new Set([a + b, a * b + 1, a * b * 10, a * b - 1])].filter(x => x !== a * b && x > 0).slice(0, 3).map(x => `${x} kWh`) }; } const k = r.av([["Mest av norsk strøm", "vannkraft", ["kullkraft", "solkraft", "kjernekraft"]], ["Bruker mest strøm", "varme", ["lys", "lading", "TV"]], ["Lager strøm av fart", "generator", ["bryter", "demning", "lampe"]], ["Vann høyt oppe har", "stillingsenergi", ["lydenergi", "strøm", "varme"]], ["Lagret i et batteri", "kjemisk energi", ["lyd", "vind", "fart"]], ["Fossil energi", "kull", ["vind", "sol", "vann"]], ["Fornybar energi", "vind", ["olje", "kull", "gass"]], ["Best utnyttelse", "LED-pære", ["glødepære", "bål", "stearinlys"]], ["1000 watt er", "1 kW", ["10 kW", "100 kW", "1 kWh"]], ["Måles i kWh", "energi", ["lengde", "tid", "vekt"]]]); return { q: k[0], svar: k[1], feil: k[2] }; }
});

/* ============================== PROGRAMMERING ============================== */
const RET = [[0, -1], [1, 0], [0, 1], [-1, 0]], KOL = "ABCDE";
/* Rutenett 5 x 5. rob = {x, y, d}, maal, stein = [[x,y]], sti = [[x,y]] */
const nett = ({ rob, maal, stein = [], sti }) => { const S = 46, X = x => 34 + x * S, Y = y => 26 + y * S; let s = ""; for (let i = 0; i < 5; i++) { s += F.tx(X(i) + S / 2, 19, KOL[i], { s: 15, w: 700 }) + F.tx(18, Y(i) + S / 2 + 5, i + 1, { s: 15, w: 700 }); for (let j = 0; j < 5; j++) s += `<rect x="${X(i)}" y="${Y(j)}" width="${S}" height="${S}" fill="${(i + j) % 2 ? "#eef2f7" : "#ffffff"}" stroke="#93a1b5" stroke-width="1.2"/>`; } if (sti) s += `<polyline points="${sti.map(([x, y]) => `${X(x) + S / 2},${Y(y) + S / 2}`).join(" ")}" fill="none" stroke="#e08a1e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 9"/>`; for (const [x, y] of stein) s += `<path d="M${X(x) + 8} ${Y(y) + 38} L${X(x) + 12} ${Y(y) + 16} L${X(x) + 26} ${Y(y) + 9} L${X(x) + 38} ${Y(y) + 20} L${X(x) + 40} ${Y(y) + 38} Z" fill="#8c8f98" stroke="#4a4d55" stroke-width="2" stroke-linejoin="round"/>`; if (maal) s += `<path d="M${X(maal[0]) + 15} ${Y(maal[1]) + 39} V${Y(maal[1]) + 8} L${X(maal[0]) + 36} ${Y(maal[1]) + 16} L${X(maal[0]) + 15} ${Y(maal[1]) + 24}" fill="#2fa35a" stroke="#1d5f36" stroke-width="2.4" stroke-linejoin="round"/>`; if (rob) s += `<g transform="translate(${X(rob.x) + S / 2} ${Y(rob.y) + S / 2}) rotate(${rob.d * 90})"><circle r="17" fill="#2f66c4" stroke="#16305f" stroke-width="2.4"/><path d="M0 -13 L8 3 L-8 3 Z" fill="#ffd84d" stroke="#16305f" stroke-width="1.6" stroke-linejoin="round"/></g>`; return F.svg(276, 266, s); };
const under = (a, b) => `<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:10px">${a}${b}</div>`;
/* Kjør kommandoer: tall = gå fram, "h"/"v" = snu */
const kjor = (rob, k) => { let { x, y, d } = rob; const sti = [[x, y]]; let ok = true; for (const c of k) if (c === "h") d = (d + 1) % 4; else if (c === "v") d = (d + 3) % 4; else for (let i = 0; i < c; i++) { x += RET[d][0]; y += RET[d][1]; if (x < 0 || y < 0 || x > 4 || y > 4) ok = false; sti.push([x, y]); } return { x, y, d, sti, ok }; };
const linje = c => c === "h" ? "snu til høyre" : c === "v" ? "snu til venstre" : `gå fram ${c}`, navnR = p => KOL[p.x] + (p.y + 1), RETN = ["opp", "mot høyre", "ned", "mot venstre"];
const lagTur = (r, n) => { for (;;) { const rob = { x: r.hel(0, 4), y: r.hel(0, 4), d: r.hel(0, 3) }, l = n < 2 ? 1 : n < 4 ? 2 : 3, k = [r.hel(1, 3)]; for (let i = 0; i < l; i++) k.push(r.av(["h", "v"]), r.hel(1, 3)); const p = kjor(rob, k); if (p.ok && navnR(p) !== navnR(rob) && new Set(p.sti.map(String)).size === p.sti.length) return { rob, k, p }; } };
const robotQ = (r, n) => {
  const v = r.hel(1, n < 2 ? 1 : 3), { rob, k, p } = lagTur(r, n);
  if (v < 3) { const f = new Set(), sv = navnR(p); const bytt = k.map(c => c === "h" ? "v" : c === "v" ? "h" : c), q = kjor(rob, bytt); if (q.ok) f.add(navnR(q)); f.add(navnR({ x: Math.max(0, Math.min(4, p.x + 1)), y: p.y })); f.add(navnR({ x: p.x, y: Math.max(0, Math.min(4, p.y - 1)) })); f.add(navnR({ x: Math.max(0, p.x - 1), y: p.y })); f.add(navnR({ x: p.x, y: Math.min(4, p.y + 1) })); f.delete(sv); return { type: "valg", sp: "Roboten ser den veien pila peker. Hvor står den når programmet er ferdig?", fig: under(nett({ rob }), F.kode(k.map(linje))), svar: sv, feil: [...f].slice(0, 3), losning: { t: `Roboten starter i ${navnR(rob)} og ser ${RETN[rob.d]}. Følg streken: Den ender i **${sv}**. Husk at «snu» bare dreier roboten, den flytter seg ikke.`, f: nett({ rob: p, sti: p.sti }) }, hint: "Legg fingeren på roboten og gjør én linje om gangen. Tenk at du er roboten når den snur." }; }
  const rett = k.map(linje), i = r.av(k.map((c, j) => j).filter(j => j > 0)), feilk = k.slice(); feilk[i] = k[i] === "h" ? "v" : k[i] === "v" ? "h" : k[i] === 1 ? 2 : k[i] - 1; const q = kjor(rob, feilk); if (navnR(q) === navnR(p)) return robotQ(r, n); return { type: "valg", sp: `Roboten skal til flagget i **${navnR(p)}**, men **én** linje er feil. Hvilken?`, fig: under(nett({ rob, maal: [p.x, p.y] }), F.kode(feilk.map((c, j) => `${j + 1}  ${linje(c)}`))), valg: feilk.map((c, j) => `linje ${j + 1}`), ...(feilk.some((c, j) => j !== i && alleFiks(rob, feilk, j, p)) ? { avvis: true } : {}), svar: `linje ${i + 1}`, losning: { t: `Linje ${i + 1} skal være «${rett[i]}». Da ender roboten ved flagget.`, f: nett({ rob: p, sti: p.sti }) }, hint: "Kjør programmet med fingeren. Hvor går det galt?" };
};
/* Finnes det en annen linje som kan rettes slik at roboten også kommer fram? */
const alleFiks = (rob, k, j, p) => { const alt = typeof k[j] === "number" ? [1, 2, 3, 4].filter(x => x !== k[j]) : [k[j] === "h" ? "v" : "h"]; return alt.some(a => { const m = k.slice(); m[j] = a; const q = kjor(rob, m); return q.x === p.x && q.y === p.y; }); };
const feilsokQ = (r, n) => { for (let i = 0; i < 60; i++) { const o = robotQ(r, 3); if (o.sp.includes("**én** linje") && !o.avvis) return o; } return lokkeQ(r, n); };
const robotkjorQ = (r, n) => { for (;;) { const o = robotQ(r, n); if (!o.sp.includes("**én** linje")) return o; } };
/* Løkker og variabler */
const lokkeQ = (r, n) => {
  const v = r.hel(1, n < 2 ? 2 : n < 4 ? 4 : 6), a = r.hel(2, 6), b = r.hel(2, 5), c = r.hel(1, 4);
  if (v === 1) return { type: "tall", sp: "Hvor mange ruter går roboten til sammen?", fig: F.kode([`gjenta ${a} ganger:`, `    gå fram ${b}`]), svar: a * b, enhet: "ruter", hvis: { [a + b]: "Løkka gjør det samme flere ganger. Gang i stedet for å legge sammen." }, losning: `Løkka kjører ${a} ganger, og hver gang går roboten ${b} ruter: $${a}\\cdot ${b}=${a * b}$.`, hint: "Hvor mange ruter går den i én runde?" };
  if (v === 2) return { type: "tall", sp: "Hva er **poeng** når programmet er ferdig?", fig: F.kode(["poeng = 0", `gjenta ${a} ganger:`, `    poeng = poeng + ${b}`]), svar: a * b, losning: `Poeng starter på 0 og øker med ${b} hver runde. Etter ${a} runder: $${a}\\cdot ${b}=${a * b}$.`, hint: "Skriv ned verdien etter hver runde." };
  if (v === 3) return { type: "tall", sp: "Hva er **poeng** når programmet er ferdig?", fig: F.kode([`poeng = ${c * 10}`, `gjenta ${a} ganger:`, `    poeng = poeng + ${b}`, "poeng = poeng − 1"]), svar: c * 10 + a * b - 1, hvis: { [c * 10 + a * (b - 1)]: "Den siste linja står utenfor løkka. Den kjøres bare én gang." }, losning: `Start: ${c * 10}. Etter løkka: $${c * 10}+${a}\\cdot ${b}=${c * 10 + a * b}$. Den siste linja er ikke rykket inn, så den kjøres bare én gang: ${c * 10 + a * b - 1}.`, hint: "Bare linjene som er rykket inn, er med i løkka." };
  if (v === 4) { const t = r.hel(12, 26), g = r.hel(16, 22), k = t < g; return { type: "valg", sp: "Hva gjør programmet?", fig: F.kode([`temperatur = ${t}`, `hvis temperatur < ${g}:`, "    slå på ovnen", "ellers:", "    slå av ovnen"]), svar: k ? "Ovnen blir slått på" : "Ovnen blir slått av", feil: [k ? "Ovnen blir slått av" : "Ovnen blir slått på", "Ovnen blir slått på og så av"], losning: `Er ${t} mindre enn ${g}? ${k ? "Ja, så linja rett under «hvis» blir kjørt." : "Nei, så linja under «ellers» blir kjørt."}`, hint: `Tegnet < betyr «mindre enn». Er ${t} mindre enn ${g}?` }; }
  if (v === 5) { const l = r.hel(3, 5); return { type: "tall", sp: "Hvor mange ganger **blinker** lampa til sammen?", fig: F.kode([`gjenta ${a} ganger:`, `    gjenta ${l} ganger:`, "        blink", "    vent 1 sekund"]), svar: a * l, enhet: "ganger", losning: `Den innerste løkka gir ${l} blink. Den ytterste kjører ${a} ganger: $${a}\\cdot ${l}=${a * l}$.`, hint: "Finn først hvor mange blink det er i én runde av den ytterste løkka." }; }
  const s = r.hel(2, 4), mx = r.hel(3, 5) * 5; let x = s, m = 0; while (x < mx) { x += b; m++; } return { type: "tall", sp: "Hva er **vann** når programmet er ferdig?", fig: F.kode([`vann = ${s}`, `gjenta så lenge vann < ${mx}:`, `    vann = vann + ${b}`]), svar: x, losning: `Vann øker med ${b} til det ikke lenger er mindre enn ${mx}: ${Array.from({ length: m + 1 }, (_, i) => s + i * b).join(", ")}. Løkka stopper når vann er **${x}**.`, hint: "Skriv ned verdien for hver runde, og stopp når den ikke er mindre enn grensa." };
};
/* Sensorer */
const SENS = [["gatelys som slår seg på når det blir mørkt", "lyssensor"], ["en dør som åpner seg når noen kommer", "bevegelsessensor"], ["et kjøleskap som holder fire grader", "temperatursensor"], ["en bil som piper når den rygger nær en vegg", "avstandssensor"], ["en høyttaler som våkner når du klapper", "lydsensor"], ["en kjøkkenvekt som viser hvor mye melet veier", "trykksensor"], ["en varmeovn som slår seg av når det er varmt nok", "temperatursensor"], ["en robotstøvsuger som snur før den treffer veggen", "avstandssensor"], ["en mobilskjerm som blir mindre lys når det er mørkt", "lyssensor"], ["en lampe i gangen som tennes når noen går forbi", "bevegelsessensor"]];
const LIKE = ["bevegelsessensor", "avstandssensor"]; // begge kan merke at noe kommer nærmere, så de står aldri mot hverandre
const sensorQ = (r, n) => { const x = r.av(SENS); return { type: "valg", sp: `Hvilken sensor trenger **${x[0]}**?`, svar: x[1], feil: r.trekk([...new Set(SENS.map(y => y[1]))].filter(y => y !== x[1] && !(LIKE.includes(y) && LIKE.includes(x[1]))), 3), losning: { t: `Den trenger en **${x[1]}**. Sensoren måler, prosessoren bestemmer ut fra programmet, og så skjer det noe.`, f: F.bilde("sensor", {}) }, hint: "Hva må maskinen merke før den gjør noe?" }; };
Object.assign(FIG, {
  kvadrat: () => under(nett({ rob: { x: 0, y: 4, d: 0 }, sti: [[0, 4], [0, 1], [3, 1], [3, 4], [0, 4]] }), F.kode(["gjenta 4 ganger:", "    gå fram 3", "    snu til høyre"])),
  vanne: () => F.kode(["gjenta for alltid:", "    mål fuktighet", "    hvis fuktighet < 30:", "        pump i 5 sekunder", "    vent 1 time"]),
  lekse: () => F.kode(["poeng = 0", "gjenta 3 ganger:", "    poeng = poeng + 2"]), utenlokke: () => F.kode(["gå fram 1", "snu til høyre", "gå fram 1", "snu til høyre", "gå fram 1", "snu til høyre", "gå fram 1", "snu til høyre"]),
  slutt: () => F.kode(["hvis avstand < 10:", "    stopp motoren", "ellers:", "    kjør fram"]), blaa: () => F.flyt(["sensoren måler", "prosessoren bestemmer", "motoren gjør noe"], { farger: ["bla", "lilla", "oransje"] })
});
lag({
  id: "nf6-programmering", kap: "Programmer og roboter", navn: "Programmer og roboter", ikon: "🤖", om: "Løkker, vilkår, sensorer og feilsøking.",
  forklar: () => [
    { t: "Be en robot om å «smøre en brødskive», og den blir stående. Hva er smør? Hvor er kniven? En maskin gjør **nøyaktig** det programmet sier, verken mer eller mindre. Å programmere er å gi oppskrifter som ikke kan misforstås." },
    { t: "En robot består av deler som virker sammen. **Sensorer** måler, **prosessoren** bestemmer, og **motorer** gjør jobben. Trykk på delene.", f: F.bilde("robot", { utforsk: true }) },
    { t: "Et program kjøres **linje for linje** ovenfra og ned. Her skal roboten gå i en firkant. Den ser den veien pila peker. «Snu» betyr at den dreier på stedet.", f: FIG.kvadrat() },
    { t: "Så du **gjenta**? Det er en **løkke**. I stedet for å skrive åtte linjer, holder det med tre. Linjene som er rykket inn, er med i løkka.", f: FIG.utenlokke() },
    { t: "En **variabel** er en boks med et navn og en verdi. Linja `poeng = poeng + 2` betyr: ta det som er i boksen, legg til 2, og legg svaret tilbake. Hva er poeng til slutt? Det er 6.".replace(/`/g, "*"), f: FIG.lekse() },
    { t: "Med **hvis** og **ellers** kan maskinen velge. Her stopper roboten hvis noe er nærmere enn 10 cm. Ellers kjører den videre.", f: FIG.slutt() },
    { t: "Maskiner rundt deg virker slik hele dagen: gatelys, heiser og vaskemaskiner. Trykk på bildet og se hva ulike sensorer kan merke.", f: F.bilde("sensor", { utforsk: true }) },
    { t: "Virker det ikke? Det skjer med alle, også de beste. **Feilsøking** er å kjøre programmet i hodet, finne linja der det går galt, endre **én ting** og prøve igjen.\n\n**Husk:** linje for linje, løkker gjentar, «hvis» velger, sensorer måler, og feil er noe vi finner og retter." }
  ],
  I: [{ b: "robot", n: [1, 4], sp: "Hvilken del av roboten har spørsmålstegnet?", d: `1 # batteri # batteriet # gir energi til alle delene
1 # skjerm # skjermen # viser beskjeder til oss
1 # arm # gripearmen # kan løfte og slippe ting
2 # prosessor # prosessoren # følger programmet og bestemmer hva som skjer
2 # motor # motoren # får hjulene til å gå rundt
2 # mik # mikrofonen # fanger opp lyd
3 # avstand # avstandssensoren # sender ut lyd og måler tiden til ekkoet kommer
3 # linje # linjesensoren # ser forskjell på lyst og mørkt på gulvet` }],
  Q: `1 # Hva er et **program**? # en liste med instruksjoner som maskinen følger # en skjerm med mange farger og knapper på|en maskin som kan tenke og føle helt selv|en ledning som går mellom to roboter # Programmet blir kjørt linje for linje. # Hva får maskinen til å vite hva den skal gjøre?
1 # Hva betyr «gjenta 5 ganger»? # Gjør det samme fem ganger # Vent i fem minutter|Lag fem roboter|Tell til fem og stopp # Det kalles en løkke. # Hva betyr å gjenta?
1 # Roboten kjører i veggen. Hva bør du gjøre først? # se nøye på hva programmet sier # slå på roboten med hånden|kjøpe en ny og dyrere robot|slette hele programmet # Roboten gjør det programmet sier. Feilen er i instruksjonene. # Hvem bestemmer hva roboten gjør?
1 # Hva er en **sensor**? # en del som måler noe rundt maskinen # en del som gir maskinen strøm|en skjerm som viser spill og bilder|et hjul som får maskinen til å rulle # Sensorer kan måle lys, lyd, varme, avstand og mye mer. # Hva hos deg merker lys og lyd?
1 # Hvilke ting har et program inni seg? # vaskemaskin|mobil|heis # hammer|treskje # Alt som velger og styrer av seg selv, har en liten datamaskin. # Hvilke av dem kan velge selv?
1 # Hva skjer når en robot får beskjeden «snu til høyre»? # Den dreier på stedet # Den går ett steg til høyre~«Snu» flytter ikke roboten.|Den hopper|Den går bakover # Den må få en ny beskjed for å gå fram. # Flytter roboten seg når den snur?
2 # Hvor mange ganger går roboten fram i dette programmet? # 4 # 3~Det er hvor langt den går hver gang.|7|1 # Løkka kjører fire ganger. # Se på linja med «gjenta». # kvadrat
2 # Hva blir kortest: programmet på tegningen eller et med løkke? # et med løkke # programmet på tegningen|de blir like lange|det går ikke an å bruke løkke her # De to linjene «gå fram 1» og «snu til høyre» gjentas fire ganger. Da holder det med tre linjer. # Hvilke linjer er like? # utenlokke
2 # Hva er en **variabel**? # en boks med navn som kan ha en verdi # en robot som kan skifte farge selv|en feil som gjemmer seg i programmet|en egen knapp på tastaturet # «Poeng» i et spill er en variabel. Verdien endrer seg mens du spiller. # Hva endrer seg i et spill?
2 # Hva gjør **prosessoren** i en robot? # følger programmet og sender beskjeder til delene # gir strøm når batteriet er tomt|måler hvor varmt og lyst det er i rommet|holder roboten ren så den ikke ruster # Den er robotens hjerne. Men den kan bare gjøre det programmet sier. # Hvilken del bestemmer?
2 # Hva er riktig rekkefølge i en maskin som styrer seg selv? # måle, bestemme, gjøre # gjøre, bestemme, måle|bestemme, gjøre, måle|gjøre, måle, bestemme # Sensoren måler, prosessoren bestemmer, og motoren gjør jobben. # Hva må maskinen vite først? # blaa
2 # Hva skjer hvis avstanden er 25 cm? # Roboten kjører fram # Roboten stopper|Roboten snur|Programmet slutter for godt # 25 er ikke mindre enn 10. Da gjelder linja under «ellers». # Er 25 mindre enn 10? # slutt
3 # Når går pumpa i dette programmet? # når fuktigheten er under 30 # når fuktigheten er over 30|hele tiden|bare om natten # Programmet måler, sjekker vilkåret og venter en time før det gjør det igjen. # Hva står etter «hvis»? # vanne
3 # Hvorfor står det «vent 1 time» i vanneprogrammet? # Så vannet rekker å trekke ned i jorda før ny måling # Så planten får sove i fred|Så pumpa blir varm nok|Fordi en maskin må ha pause som mennesker # Uten ventetid ville den vannet igjen med en gang og druknet planten. # Hva kan skje hvis den måler igjen etter ett sekund? # vanne
3 # Hva er lurt når programmet ikke virker? # endre én ting og prøve igjen # endre alt på en gang|trykke hardere på knappene|slette programmet # Endrer du én ting om gangen, vet du hva som hjalp. # Tenk på et rettferdig forsøk.
3 # Hvorfor deler programmerere store oppgaver opp i små deler? # Små deler er lettere å lage, teste og rette # Da blir programmet dyrere|Da slipper de å tenke|Maskiner kan bare lese små bokstaver # Først får de roboten til å kjøre, så til å snu, og så til å unngå vegger. # Er det lettest å spise brødet helt eller i skiver?
3 # Roboten skal gå i en **trekant** med like lange sider. Hvor mange ganger må den gå fram og snu? # 3 # 4~Det gir en firkant.|6|1 # Én gang for hver side. # Hvor mange sider har en trekant?
3 # Hva er poeng når programmet er ferdig? # 6 # 2|3|5 # Poeng går 0, 2, 4, 6. # Skriv ned verdien etter hver runde. # lekse
4 # En løkke mangler innrykk på linja «snu til høyre». Hva skjer? # Roboten snur bare én gang, etter at løkka er ferdig # Roboten snur dobbelt så mange ganger som den skulle|Roboten snur aldri, for linja blir hoppet over|Programmet blir raskere, men gjør nøyaktig det samme # Bare det som er rykket inn, blir gjentatt. # Hvilke linjer er inni løkka?
4 # Hva er mest nyttig å teste i et program som åpner en dør? # både når noen står der, og når ingen gjør det # bare når noen står der, for det er da den skal åpne|bare om morgenen, før det kommer folk|bare om døra er pen og har riktig farge # Gode testere prøver alle mulighetene, også det uvanlige. # Hvilke to muligheter har «hvis» og «ellers»?
4 # En løkke sier «gjenta så lenge batteri > 0». Når stopper den? # når batteriet er tomt # når batteriet er fullt|etter én runde|aldri, uansett # Vilkåret blir sjekket for hver runde. Når det ikke stemmer lenger, stopper løkka. # Når er ikke batteri større enn 0 lenger?
4 # En robotgressklipper skal ikke skade pinnsvin. Hva er den **beste** løsningen? # la den bare gå om dagen, og ha en sensor som stopper den # male den i en farge som pinnsvin liker godt og husker|la den kjøre mye fortere om natten så den blir ferdig|skrive «ikke kjør på pinnsvin» med store bokstaver på lokket # Pinnsvin er ute om natten. Maskinen forstår bare det sensorene måler og programmet sier. # Når er pinnsvin ute?
4 # Hva kan gå galt når en maskin bestemmer over noe viktig? # Programmet kan ha feil som ingen har tenkt på # Maskinen kan bli lei av jobben og gå sin vei|Maskinen kan bli sint på dem som lagde den|Ingenting, for maskiner gjør aldri noen feil # Derfor må mennesker teste, følge med og kunne stoppe maskinen. # Hvem har laget programmet?
4 # Lampa skal være på når det er mørkt **og** noen er i rommet. Når er lampa på? # når begge deler stemmer # når minst én av dem stemmer|når ingen av dem stemmer|bare når det er lyst # «Og» betyr at begge vilkårene må være oppfylt. # Hva betyr ordet «og»?
5 # Alarmen skal gå hvis vinduet **eller** døra åpnes. Når går alarmen? # når minst én av dem er åpen # bare når begge er åpne|bare når begge er lukket|aldri # «Eller» betyr at det holder med én. Er begge åpne, går alarmen også. # Holder det at én av dem er åpen?
5 # Et program skal finne det største av tallene 4, 9, 2 og 7. Hvilken oppskrift virker **alltid**? # Husk det første. Bytt hver gang du ser et som er større # Velg alltid tallet som står på plass nummer to i lista|Velg det siste tallet, for lista går oppover til slutt|Legg sammen alle tallene, og del på hvor mange det er # Husk 4, bytt til 9, behold 9, behold 9. En slik oppskrift kalles en **algoritme** og må virke for alle lister. # Prøv oppskriften på lista 1, 2, 3.
5 # Roboten snur litt for lite hver gang det er glatt på gulvet. Hva kan løse problemet best? # en sensor som måler hvor mye den virkelig har snudd # et penere skall rundt hele roboten|et større og rødere flagg ved målet|å skrive hele programmet med store bokstaver # Med tilbakemelding fra en sensor kan programmet rette seg selv underveis. # Hvordan kan roboten vite at den snudde for lite?
5 # Hvorfor er **personvern** viktig når vi lager programmer med kamera? # Folk skal få bestemme over bilder av seg selv # Kameraet bruker mye strøm og blir fort tomt|Bilder tar stor plass og er tunge å flytte på|Kameraer virker bare inne der det er lyst # Lagre aldri mer enn du trenger, og spør alltid om lov. # Hva må du spørre om før du tar bilde av noen?
5 # Hva er det beste tegnet på at et program er **godt testet**? # Det virker også med uvanlige verdier, som 0 og svært store tall # Det har virket én gang, og da virker det alltid|Det har så mange linjer at ingen leser alle|Vennen din liker fargene og musikken i programmet # Mange feil gjemmer seg i de uvanlige tilfellene. # Hva har ingen prøvd ennå?`,
  P: `1 # En datamaskin gjør det programmet sier # En datamaskin gjør det du egentlig mente
1 # Rekkefølgen på linjene betyr noe # Linjene kan stå i hvilken rekkefølge som helst
2 # En løkke gjentar noe # En løkke avslutter alltid programmet
2 # Alle som programmerer, gjør feil # Flinke programmerere gjør aldri feil
3 # Sensorer gir programmet målinger # Sensorer får hjulene til å gå rundt
3 # En variabel kan endre verdi # En variabel har alltid samme verdi
4 # «Og» betyr at begge vilkårene må stemme # «Og» betyr at det holder med ett av vilkårene
4 # Et program bør testes med ulike verdier # Virker programmet én gang, virker det alltid
5 # En algoritme er en oppskrift som løser en type problem # En algoritme er en feil i maskinen
5 # Mennesker har ansvar for det maskinene gjør # Maskinene har selv ansvar for det de gjør`,
  B: `1 # program # instruksjoner som en maskin følger
1 # sensor # del som måler noe
1 # robot # maskin som kan gjøre oppgaver av seg selv
2 # løkke # del av programmet som blir gjentatt
2 # variabel # boks med navn og verdi
2 # prosessor # delen som følger programmet
3 # vilkår # noe som må stemme for at en linje skal bli kjørt
3 # feilsøking # å finne og rette feil i programmet
4 # algoritme # nøyaktig oppskrift på hvordan et problem løses
4 # innrykk # mellomrom som viser hvilke linjer som hører sammen`,
  K: `1 # Lag et program for en robot som koker egg. # hell vann i kjelen og slå på plata|vent til vannet koker|legg egget i det kokende vannet|vent i 8 minutter|slå av plata og løft ut egget
2 # Slik lager du et godt program. # finn ut hva programmet skal gjøre|del oppgaven i små deler|skriv koden for én del|test om den virker|rett feil og ta neste del
3 # Lag programmet som får lampa til å lyse når det er mørkt. # mål lyset|hvis lyset er under 20:|slå på lampa|ellers:|slå av lampa
4 # Slik finner du en feil. # se hva som går galt|finn linja der det skjer|lag en gjetning om årsaken|endre bare én ting|kjør programmet på nytt`,
  Y: `1 # Et program blir kjørt [linje for linje|baklengs|i tilfeldig rekkefølge].
2 # For å gjøre det samme mange ganger bruker vi en [løkke|variabel|sensor].
3 # Sensoren [måler|bestemmer|kjører], og prosessoren [bestemmer|måler|lyser].
4 # Når «hvis» ikke stemmer, kjøres linja under [«ellers»|«gjenta»|«vent»].
5 # En god algoritme virker for [alle|noen få|bare enkle] tilfeller den er laget for.`,
  S: [{ n: [1, 4], sp: "Er det en sensor som måler, eller en del som gjør noe?", k: ["Måler", "Gjør noe"], t: `0 # termometer i en ovn
0 # mikrofon
0 # lyssensor
0 # avstandssensor
0 # trykksensor
0 # kamera
1 # motor
1 # høyttaler
1 # lampe
1 # vifte
1 # pumpe
1 # gripearm` }],
  X: [[3, 1, 5, robotkjorQ], [2.8, 1, 5, lokkeQ], [1.2, 3, 5, feilsokQ], [1.2, 1, 5, sensorQ]],
  rask: (r) => { if (r.sjanse(.5)) { const a = r.hel(2, 6), b = r.hel(2, 6), sv = a * b; return { q: `gjenta ${a} ganger: fram ${b}`, svar: String(sv), feil: [...new Set([a + b, sv + a, sv - 1, sv + 1])].filter(x => x !== sv).slice(0, 3).map(String) }; } const k = r.av([["Gjentar kode", "løkke", ["sensor", "skjerm", "batteri"]], ["Boks med en verdi", "variabel", ["løkke", "motor", "feil"]], ["Måler lys", "sensor", ["motor", "løkke", "høyttaler"]], ["Robotens hjerne", "prosessor", ["batteri", "hjul", "skjerm"]], ["Finne feil i koden", "feilsøking", ["fargelegging", "gjentakelse", "lading"]], ["Får hjul til å rulle", "motor", ["mikrofon", "sensor", "skjerm"]], ["Velger mellom to", "hvis/ellers", ["gjenta", "vent", "stopp"]], ["7 < 10 er", "sant", ["usant", "en feil", "en løkke"]], ["12 < 10 er", "usant", ["sant", "en sensor", "en løkke"]], ["Oppskrift på problem", "algoritme", ["batteri", "innrykk", "skjerm"]]]); return { q: k[0], svar: k[1], feil: k[2] }; }
});

/* ============================== NERVESYSTEMET ============================== */
const LINJAL = [[10, .14], [15, .17], [20, .2], [25, .23], [30, .25], [35, .27]];
const linjalFig = () => F.tabell([["Linjalen falt", "Reaksjonstid"], ...LINJAL.map(x => [`${x[0]} cm`, `${tall(x[1])} s`])]);
const reaksjonQ = (r, n) => {
  const v = r.hel(1, n < 2 ? 2 : n < 4 ? 3 : 4);
  if (v === 1) { const [cm, s] = r.av(LINJAL); return { type: "tall", sp: `En venn slipper en linjal, og du griper den så fort du kan. Den falt ${cm} cm. Hva var **reaksjonstiden** din?`, fig: linjalFig(), svar: s, enhet: "s", losning: `Finn ${cm} cm i tabellen. Reaksjonstiden er **${tall(s)}** sekunder.`, hint: "Finn riktig rad i tabellen." }; }
  if (v === 2) { const [a, b, c] = r.trekk(LINJAL, 3), N = r.trekk(["Amir", "Ella", "Jonas", "Sunniva", "Leah", "Mikkel"], 3), l = [a, b, c], best = l.reduce((p, q) => p[0] < q[0] ? p : q); return { type: "valg", sp: "Tre venner prøver å gripe en linjal som faller. Hvem reagerte **raskest**?", fig: F.tabell([["Navn", "Linjalen falt"], ...N.map((x, i) => [x, `${l[i][0]} cm`])]), valg: N, svar: N[l.indexOf(best)], losning: `${N[l.indexOf(best)]} grep linjalen etter bare ${best[0]} cm. Jo kortere den faller, jo raskere er reaksjonen.`, hint: "Faller linjalen langt eller kort når du er rask?" }; }
  if (v === 3) { const s = r.hel(10, 20), d = r.trekk([-3, -2, -1, 1, 2, 3], 2), l = [s + d[0], s + d[1], s - d[0] - d[1]].map(x => x); return { type: "tall", sp: `Du prøver tre ganger, og linjalen faller ${og(l.map(x => `${x} cm`))}. Hva er **gjennomsnittet**?`, svar: s, enhet: "cm", losning: `$${l.join("+")}=${3 * s}$. $${3 * s}:3=${s}$ cm. Flere forsøk gir et sikrere svar enn ett.`, hint: "Legg sammen de tre tallene, og del på tre." }; }
  const a = r.hel(12, 16), b = a + r.hel(4, 9); return { type: "valg", sp: "Elevene testet reaksjonen først i stille klasserom, og så mens en annen snakket til dem. Hva viser tallene?", fig: F.tabell([["Situasjon", "Linjalen falt i snitt"], ["det var stille", `${a} cm`], ["noen snakket", `${b} cm`]]), svar: "De reagerte senere når de ble forstyrret", feil: ["De reagerte raskere når de ble forstyrret", "Det var ingen forskjell på de to", "Linjalen var tyngre når noen snakket"], losning: `Linjalen falt ${b - a} cm lenger når noen snakket. Hjernen måtte dele oppmerksomheten. Derfor er det farlig å bruke mobilen i trafikken.`, hint: "Faller linjalen lenger når man er raskere eller tregere?" };
};
/* Situasjoner: refleks eller valgt handling */
const REF = [["Du tar på en varm kjele og trekker hånda til deg før du rekker å tenke.", 1], ["Du blunker når noe kommer fort mot øyet.", 1], ["Pupillen blir mindre når du ser mot et vindu med sterkt lys.", 1], ["Leggen spretter opp når legen banker rett under kneskåla.", 1], ["Du hoster når du får en brødsmule i halsen.", 1], ["Du trekker foten til deg når du tråkker på noe skarpt.", 1], ["Du velger den blå genseren i skapet.", 0], ["Du sparker en ball til en venn på laget.", 0], ["Du rekker opp hånda i timen.", 0], ["Du skriver navnet ditt på et ark.", 0], ["Du bestemmer deg for å gå hjem når det blir mørkt.", 0], ["Du spiller en melodi du har øvd på.", 0]];
const refleksQ = (r, n) => { const [t, s] = r.av(REF); return { type: "valg", sp: `*${t}*\n\nEr det en **refleks**?`, valg: ["ja, en refleks", "nei, noe hjernen bestemmer"], svar: s ? "ja, en refleks" : "nei, noe hjernen bestemmer", losning: s ? "Ja. En refleks er rask og skjer av seg selv, uten at du velger det. Den beskytter kroppen." : "Nei. Her bestemmer du selv hva du vil gjøre, og hjernen sender beskjed til musklene.", hint: "Skjer det av seg selv, eller velger du det?" }; };
/* Signalets vei */
const VEI = [["Du hører navnet ditt og snur deg", ["øret fanger lyden", "nerven sender signal til hjernen", "hjernen kjenner igjen navnet", "hjernen sender beskjed til musklene", "du snur hodet"]], ["Du ser en ball og tar imot den", ["øyet ser ballen", "synsnerven sender signal til hjernen", "hjernen regner ut hvor den lander", "nervene gir musklene beskjed", "hendene griper ballen"]], ["Du lukter røyk og sier fra", ["nesen fanger luktstoffene", "signalet går til hjernen", "hjernen husker at det kan være farlig", "hjernen gir beskjed til munn og bein", "du løper til en voksen og sier fra"]], ["Du tar på noe varmt", ["sansecellene i huden merker varmen", "signalet går til ryggmargen", "ryggmargen sender svar til muskelen", "hånda trekkes bort", "du kjenner at det gjør vondt"]]];
const veiQ = (r, n) => { const [t, l] = r.av(n < 3 ? VEI.slice(0, 3) : VEI); return { type: "rekke", sp: `${t}. Legg det som skjer, i rekkefølge.`, svar: n < 2 ? [l[0], l[1], l[2], l[4]] : l, losning: t.includes("varmt") ? "Dette er en refleks. Hånda er borte **før** hjernen har kjent smerten, fordi ryggmargen svarer selv." : "Sanse, sende signal, tolke, sende beskjed, gjøre. Alt dette tar bare en brøkdel av et sekund.", hint: "Hva må kroppen merke først?" }; };
const sovnQ = (r, n) => { const st = r.hel(6, 7), min = r.av([0, 15, 30, 45]), t = r.hel(9, 11), legg = (st + 24 - t), f = h => `${String(h % 24).padStart(2, "0")}.${String(min).padStart(2, "0")}`; return { type: "valg", sp: `Barn mellom 6 og 13 år trenger vanligvis 9 til 11 timer søvn. Du skal opp klokka ${f(st)} og vil sove ${tallord(t)} timer. Når må du **sovne**?`, svar: `klokka ${f(legg)}`, feil: [`klokka ${f(legg + 2)}`, `klokka ${f(legg + 1)}`, `klokka ${f(legg - 2)}`], losning: `${stor1(tallord(t))} timer før ${f(st)} er **${f(legg)}**. Mens du sover, lagrer hjernen det du har lært, og kroppen reparerer seg.`, hint: "Tell bakover fra du skal opp. Gå først til midnatt." }; };
Object.assign(FIG, { nsys: () => F.bilde("nervesystem", { navn: ["hjerne", "marg", "nerver"] }), ncelle: () => F.bilde("nervecelle", { navn: ["dendritt", "kropp", "akson", "ende"] }), refl: () => F.bilde("refleks", { navn: ["sanse", "marg", "muskel"] }), kart: () => F.bilde("hjernekart", { navn: ["syn", "horsel", "balanse"] }) });
lag({
  id: "nf6-nerver", kap: "Hjernen og kroppen", navn: "Hjernen og nervene", ikon: "🧠", om: "Signaler, reflekser og kroppen som samarbeider.",
  forklar: () => [
    { t: "Akkurat nå leser du. Øynene ser streker, hjernen gjør dem om til ord, og du puster uten å tenke på det. Alt dette styres av **nervesystemet**, kroppens eget nett av ledninger." },
    { t: "Nervesystemet har tre hoveddeler: **hjernen**, **ryggmargen** og **nervene** ut til hele kroppen. Noen nerver sender beskjed **inn** om det du sanser. Andre sender beskjed **ut** til musklene. Trykk på delene.", f: F.bilde("nervesystem", { utforsk: true }) },
    { t: "Nettet er bygd av **nerveceller**. Du har omtrent 86 milliarder av dem i hjernen! Signalet kommer inn i greinene, går gjennom den lange tråden og videre til neste celle. De raskeste signalene går over **100 meter i sekundet**.", f: FIG.ncelle() },
    { t: "Ulike deler av hjernen gjør ulike jobber, men de samarbeider hele tiden. Trykk på hjernen og finn stedet for syn, hørsel og balanse.", f: F.bilde("hjernekart", { utforsk: true }) },
    { t: "Noen ganger er det ikke tid til å tenke. Tar du på noe varmt, svarer **ryggmargen** selv, og hånda er borte før du kjenner smerten. Det kalles en **refleks**. Blunking og hosting er også reflekser, og dem styrer hjernestammen.", f: FIG.refl() },
    { t: "Ingen del av kroppen jobber alene. Når du løper, sier hjernen fra til musklene. Musklene trenger oksygen, så du puster fortere, og hjertet slår raskere. Nervene, musklene, lungene og blodet er **ett lag**." },
    { t: "Når du øver, blir forbindelsene mellom nervecellene sterkere. Derfor går det lettere for hver gang. Hjernen lagrer mye av det du har lært, mens du **sover**. Barn mellom 6 og 13 år trenger vanligvis 9 til 11 timer." },
    { t: "Hjernen er myk og må beskyttes. Bruk **hjelm** når du sykler og står på ski. Slår du hodet hardt og blir kvalm, svimmel eller rar, skal du stoppe og si fra til en voksen med en gang.\n\n**Husk:** sanser, nerver, hjerne og muskler samarbeider. Mange reflekser går via ryggmargen. Øving, søvn og hjelm er bra for hjernen." }
  ],
  I: [{ b: "nervesystem", n: [1, 3], sp: "Hva heter delen med spørsmålstegnet?", d: `1 # hjerne # hjernen # tolker signaler og bestemmer hva kroppen skal gjøre
1 # marg # ryggmargen # er hovedveien for signaler og ligger inni ryggraden
1 # nerver # nervene # går ut til hele kroppen
3 # isjias # isjiasnerven # er den tykkeste nerven og går ned i beinet` }, { b: "hjernekart", n: [2, 5], sp: "Hva brukes delen med spørsmålstegnet mest til?", d: `2 # syn # syn # ligger helt bakerst i hjernen
2 # balanse # balanse # ligger nederst bak, i lillehjernen
3 # horsel # hørsel # ligger på siden, omtrent ved øret
4 # beveg # bevegelse # styrer musklene på motsatt side av kroppen
4 # foles # berøring # har størst plass til lepper og fingre
5 # planer # planer og valg # sitter helt foran og er ikke ferdig utviklet før midt i 20-årene` }, { b: "nervecelle", n: [3, 5], sp: "Hva heter delen av nervecellen med spørsmålstegnet?", d: `3 # kropp # cellekroppen # samler signalene og har cellekjernen inni seg
3 # akson # aksonet # er den lange tråden som fører signalet videre
4 # dendritt # dendrittene # er korte greiner som tar imot signaler
5 # ende # endeknoppene # sender signalet over til neste celle
5 # myelin # myelinet # er et fettlag som gjør at signalet går fortere` }],
  Q: `1 # Hva er de tre hoveddelene av nervesystemet? # hjernen, ryggmargen og nervene # hjertet, lungene og blodet|musklene, knoklene og huden|magen, tarmene og leveren # Sammen tar de imot, tolker og sender signaler. # Se på tegningen. # nsys
1 # Hvor går signalene mellom hjernen og beina? # gjennom ryggmargen # gjennom magen|gjennom håret|gjennom lungene # Ryggmargen ligger trygt inni ryggraden. # Hva er det inni ryggraden?
1 # Hvorfor skal du bruke hjelm når du sykler? # Den beskytter hjernen hvis du faller # Den gjør at du sykler fortere|Den holder håret på plass|Den gjør at du ser bedre # Hjernen er myk og tåler dårlig harde slag. # Hva er det viktigste inni hodet?
1 # Hva skjer i hjernen mens du sover? # Den lagrer det du har lært # Den slår seg helt av|Den krymper til en ert|Den glemmer navnet ditt # Hjernen jobber hele natten. Derfor er søvn viktig før en prøve. # Er hjernen noen gang avslått?
1 # Hvilke av disse styrer kroppen **uten** at du tenker på det? # hjertet slår|du puster mens du sover|maten blir fordøyd # du skriver et brev|du kaster en ball # Hjernestammen passer på det som må virke hele tiden. # Hva gjør kroppen når du sover?
1 # Hva er en **sans**? # noe som gir hjernen beskjed om verden rundt deg # en sterk muskel som sitter i overarmen|en type mat som gir deg mye energi|et lite bein som sitter inni foten # Syn, hørsel, lukt, smak og følelse er sanser. Vi har også sans for balanse. # Hva bruker du for å merke lys og lyd?
2 # Hva gjør en nerve som går **inn** til hjernen? # sender beskjed om det du sanser # får musklene til å trekke seg sammen|pumper blodet rundt|lagrer maten # Nerver ut til musklene gir beskjed om å bevege seg. # Hva trenger hjernen å få vite?
2 # Hvilken del av hjernen er viktigst for **balansen**? # lillehjernen # synsbarken|hjernestammen|pannelappen # Lillehjernen ligger nederst bak. Den gjør bevegelsene jevne. # Se på kartet over hjernen. # kart
2 # Hva heter cellene som sender signaler i nervesystemet? # nerveceller # blodceller|hudceller|muskelceller # De har greiner og en lang tråd. # Navnet ligner på nerver.
2 # Hvilken del av hjernen bruker du mest når du **ser**? # den bakerste delen # den forreste delen|lillehjernen|ryggmargen # Synsnervene fører signalene helt bakerst i hjernen. # Se på kartet over hjernen. # kart
2 # Hva skjer når du øver på noe mange ganger? # Forbindelsene mellom nervecellene blir sterkere # Hjernen blir full og kan ikke lære noe mer|Nervene blir kortere og kortere for hver gang|Hjernen bytter ut de gamle cellene med nye # Det er som en sti i skogen: Jo oftere den brukes, jo lettere er den å gå. # Hvorfor er det lettere å sykle nå enn første gang?
2 # Du har slått hodet på fotballtrening og er svimmel. Hva gjør du? # stopper å spille og sier fra til en voksen # spiller videre til kampen er helt ferdig|legger deg alene uten å si noe til noen|drikker vann og løper en liten runde # Det kan være en hjernerystelse. En voksen må følge med og kontakte lege. # Hvem kan hjelpe deg å vurdere det?
3 # Du brenner deg, og hånda er borte før du rekker å tenke. Hvorfor går **refleksen** så fort? # Signalet snur i ryggmargen uten å vente på hjernen # Musklene kan tenke selv når det haster veldig|Hjernen er alltid ekstra våken når det er farlig|Signalet går gjennom lufta og ikke gjennom kroppen # Hjernen får beskjed rett etterpå, og da kjenner du smerten. # Hvor snur signalet på tegningen? # refl
3 # Hva er rett rekkefølge når du fanger en ball? # sanse, tolke, bevege # bevege, sanse, tolke|tolke, bevege, sanse|sanse, bevege, tolke # Øyet sanser, hjernen tolker, og musklene beveger seg. # Hva må skje før hjernen vet om ballen?
3 # Hva skjer hvis nerven fra foten blir skadet? # Signaler fra foten når ikke fram til hjernen # Foten blir større|Hjernen slutter å virke|Foten lager sine egne signaler til tanken # Da kan foten miste følelsen. Nerver utenfor hjernen kan noen ganger vokse litt ut igjen. # Hva er nervens jobb?
3 # Hvilke systemer samarbeider når du løper? # nervene|musklene og skjelettet|lungene, hjertet og blodet # bare musklene|neglene og håret # Hjernen gir beskjed, musklene beveger seg, og blodet frakter oksygen dit det trengs. # Hvem gir beskjed, hvem beveger, og hvem frakter?
3 # Hva er mest nyttig for hjernen din? # søvn, bevegelse og variert mat # å sitte stille hele dagen|å sove tre timer hver natt|å gjøre ti ting på en gang # Hos voksne bruker hjernen omtrent en femdel av energien når kroppen er i ro. # Hva trenger kroppen din?
3 # Hvorfor kan du kjenne lett berøring bedre med fingertuppene enn med ryggen? # Det er mange flere sanseceller i fingertuppene # Ryggen har ikke nerver i det hele tatt|Fingrene er mye nærmere hjernen enn ryggen er|Huden på ryggen er tynnere og tørrere # Prøv med en venn: Hvor nær hverandre kan to blyantspisser være før det kjennes som én? # Hvor trenger vi å kjenne nøye?
4 # Et signal går 100 meter i sekundet. Hvor lang tid bruker det på **1 meter** fra tåa til ryggen? # 0,01 sekund # 1 sekund|0,1 sekund|10 sekunder # $1:100=0{,}01$. Det er mye raskere enn et blunk. # Del 1 meter på 100.
4 # Hva er det farlige ved å se på mobilen mens du sykler? # Hjernen får med seg mindre og reagerer senere # Mobilen gjør sykkelen så tung at den velter|Øynene blir trøtte av å se på sterkt lys|Fingrene blir kalde når du ikke har votter # Hjernen kan ikke følge nøye med på to ting på en gang. # Hva skjer når hjernen må dele oppmerksomheten?
4 # Venstre side av hjernen styrer mest av … # høyre side av kroppen # venstre side av kroppen|bare hodet|bare beina # Nervene krysser over til motsatt side på veien. # Nervene bytter side.
4 # Hva er forskjellen på signaler i nerver og signaler med **hormoner**? # Nervesignaler er raske, og hormoner virker saktere og lenger # Hormoner er raske, og nervesignaler er trege|Det er ingen forskjell|Hormoner går i ledninger, og nerver i blodet # Hormoner fraktes med blodet. De styrer blant annet vekst og pubertet. # Hva går fortest: en tekstmelding eller et brev?
4 # En elev sover sju timer hver natt og er trøtt og sur. Hva er et godt råd? # legge seg tidligere og legge bort skjermen før leggetid # drikke energidrikk om morgenen så trøttheten går over|sove i timene på skolen og være våken om natten|trene hardt helt til det er tid for å legge seg # Energidrikk er ikke bra for barn. Lys og spenning fra skjermen gjør det vanskeligere å sovne. # Hvor mye søvn trengs i den alderen?
4 # Hvorfor må hjelmen byttes etter et hardt fall? # Materialet inni kan være ødelagt selv om det ikke synes # Den får feil farge når den treffer bakken så hardt|Den blir for liten med en gang du har falt med den|Den har brukt opp alle fallene som den er laget for # Skummet inni blir klemt sammen når det tar støtet. Da beskytter det dårligere neste gang. # Hva gjør skummet når du faller?
5 # En forsker vil vite om musikk gjør at elever husker bedre. Hva er et **rettferdig** forsøk? # Like grupper får samme oppgave, men bare den ene hører musikk # Den ene gruppen får lett oppgave og musikk, den andre en vanskelig|Alle hører musikk og sier hva de synes om sangen etterpå|Én elev prøver én gang med musikk og husker det meste # Bare musikken skal være forskjellig. Mange elever gjør resultatet sikrere. # Hvor mange ting kan være ulike?
5 # Hvorfor kan et menneske som har mistet synet, bli ekstra god til å kjenne med fingrene? # Hjernen kan endre seg og bruke plassen på nye måter # Fingrene får små øyne som kan se litt lys og mørke|Nervene i armene blir dobbelt så lange som før|Synet flytter seg fra øynene og ut i huden på hendene # Hjernen er formbar hele livet, og mest når vi er unge. # Hva skjer med hjernen når vi øver?
5 # Hva er det beste argumentet for at tenåringer bør få **støtte** når de tar viktige valg? # Delen av hjernen som planlegger, er ikke ferdig utviklet # De har ikke fått hele hjernen inn i hodet ennå|De kan ikke lære noe nytt før de er blitt voksne|De har færre sanser og ser dårligere enn voksne # Den modnes helt til midt i 20-årene. Derfor er det lurt å snakke med noen man stoler på. # Hvilken del av hjernen sitter helt foran?
5 # Hva kan ikke bildet av hjernen med farger vise? # at mange deler samarbeider om nesten alt vi gjør # hvor i hjernen vi finner stedet for synet|hvor balansen og jevne bevegelser blir styrt|at hjernen har ulike deler med ulike jobber # Kartet er en forenkling. Når du leser, brukes syn, språk og hukommelse sammen. # Alle modeller er enklere enn virkeligheten. # kart
5 # En person har skadet ryggmargen midt på ryggen og kan ikke bevege beina. Hvorfor virker armene som før? # Nervene til armene går ut høyere oppe # Armene trenger ikke nerver for å virke|Armene er mye sterkere enn beina|Ryggmargen går bare til beina # Signalene stopper der skaden er. Det som går ut ovenfor, virker. # Hvor går nervene til armene ut fra ryggmargen? # nsys`,
  P: `1 # Hjernen styrer kroppen hele døgnet # Hjernen er avslått når du sover
1 # Nerver frakter signaler # Nerver frakter blod
2 # Ryggmargen ligger inni ryggraden # Ryggmargen ligger i magen
2 # Hjernen lærer hele livet # Etter du er ti år, kan ikke hjernen lære mer
3 # En refleks skjer før du rekker å tenke # En refleks er noe du bestemmer deg for
3 # Vi bruker hele hjernen # Vi bruker bare ti prosent av hjernen
4 # Hormoner fraktes med blodet # Hormoner fraktes med nervene
4 # Hjernen må dele oppmerksomheten når vi gjør to ting # Hjernen kan følge like nøye med på mange ting samtidig
5 # Hjernen kan bygge nye forbindelser etter en skade # En hjerne som er skadet, kan aldri lære noe nytt
5 # Kartet over hjernen er en forenkling # Hver tanke bor på nøyaktig ett sted i hjernen`,
  B: `1 # hjernen # tolker signaler og bestemmer
1 # nerver # sender signaler i hele kroppen
2 # ryggmargen # veien for signaler inni ryggraden
2 # nervecelle # celle som tar imot og sender signaler
2 # refleks # rask bevegelse uten at du tenker først
3 # sansecelle # merker lys, lyd, lukt eller berøring
3 # lillehjernen # passer på balanse og jevne bevegelser
4 # reaksjonstid # tiden fra du sanser noe til du gjør noe
4 # hormon # stoff i blodet som gir beskjed til deler av kroppen
5 # organsystem # organer som samarbeider om en oppgave`,
  K: `2 # Slik tester du reaksjonstiden med en linjal. # En venn holder linjalen loddrett|Du holder fingrene åpne ved null|Vennen slipper uten å si fra|Du griper så fort du kan|Les av hvor mange centimeter den falt
3 # Hva skjer når hjernen ber deg løfte en kopp? # Du bestemmer deg for å løfte|Signalet går ned gjennom ryggmargen|Nerven i armen fører det videre|Muskelen trekker seg sammen|Koppen løftes
4 # Følg signalet gjennom en nervecelle. # Greinene tar imot signalet|Cellekroppen samler signalene|Signalet går gjennom den lange tråden|Endeknoppene sender det til neste celle`,
  Y: `1 # Hjernen ligger trygt inni [hodeskallen|magen|foten].
2 # Nerver til musklene gir beskjed om å [bevege seg|smake|lukte].
3 # Når du tar på noe varmt, snur signalet i [ryggmargen|lungene|øret], og hånda trekkes bort [før|lenge etter at] du kjenner smerten.
4 # Hjertet slår [fortere|saktere] når du løper, fordi musklene trenger mer [oksygen|salt|lyd].
5 # Høyre side av hjernen styrer mest av [venstre|høyre] side av kroppen.`,
  S: [{ n: [1, 5], sp: "Hvilket organsystem hører det til?", k: ["Nervesystemet", "Blodomløpet", "Muskler og skjelett"], antall: 6, t: `0 # hjernen
0 # ryggmargen
0 # refleksene
0 # nerveceller
1 # hjertet
1 # blodårene
1 # pulsen
1 # røde blodceller
2 # lårbeinet
2 # leddene
2 # biceps i overarmen
2 # ryggraden` }],
  X: [[2.2, 1, 5, reaksjonQ], [1.7, 1, 4, refleksQ], [1.6, 1, 5, veiQ], [1.2, 1, 5, sovnQ]],
  rask: `Styrer hele kroppen # hjernen # magen|håret|huden
Sender signaler # nerver # blodårer|knokler|negler
Inni ryggraden # ryggmargen # hjertet|lungene|leveren
Rask, uten å tenke # refleks # plan|drøm|valg
Passer på balansen # lillehjernen # magesekken|hjertet|øyelokket
Merker lyd # øret # øyet|nesen|tunga
Beskytter hjernen # hodeskallen # ribbeina|kneskåla|huden
Synet i hjernen er # bakerst # helt foran|på siden|i midten
Stoff i blodet # hormon # signal|akson|refleks
Hjernen lagrer når # du sover # du er sint|du fryser|du hopper
Bevegelse skjer med # muskler # negler|hår|tenner`
});

/* ============================== PUBERTETEN ============================== */
const NAVNP = ["Ida", "Omar", "Mari", "Elias", "Thea", "Yusuf", "Ailo", "Nora"];
/* Situasjoner: grad # hva noen sier # godt svar # dårlige svar # hvorfor */
const SITU = R(`1 # Alle andre i klassen har begynt å vokse, men ikke jeg. # Kroppen din har sitt eget tempo, og det er helt vanlig # Da er det noe galt med deg, så du må til lege med en gang|Du må ta igjen de andre før det blir sommer|Du kommer nok aldri til å bli voksen # Noen begynner når de er ni, andre når de er fjorten. Lurer du, kan helsesykepleier svare.
1 # Jeg har fått en stor kvise midt på nesa. # Det får nesten alle, og den går over # Du bør bli hjemme til den er borte|Klem på den så hardt du kan|Det er fordi du er skitten # Kviser kommer av hormoner, ikke av at noen er skitne. Vask forsiktig og la dem være i fred.
2 # Stemmen min sprakk mens jeg leste høyt. # Det er stemmeskiftet, og det går over av seg selv # Slutt å snakke til du er helt ferdig med å vokse|Du bør hviske hele året så ingen hører det|Da er du blitt syk og må holde deg hjemme # Strupehodet vokser, og stemmen må finne sin nye plass. Det tar ofte noen måneder.
2 # Jeg fikk mens på skolen og har ikke med bind. # Vi spør læreren eller helsesykepleier, de har ofte bind # Vent til skoledagen er slutt, og ikke si noe til noen|Det må ingen få vite om, verken nå eller senere|Du kan ikke være i timen når du har mens, så gå hjem # Mens er helt naturlig. Voksne på skolen er vant til å hjelpe.
2 # Jeg synes jeg lukter svette etter gymmen. # Ta en dusj og ta på en ren T-skjorte # Slutt med gym|Spray mye parfyme over svetten|Drikk mindre vann så du ikke svetter # Svetten lukter mer i puberteten. En dusj og rent tøy er nok, og noen bruker deodorant.
3 # Noen ler av kroppen min i garderoben. # Det er ikke greit, og jeg blir med deg til en voksen # Bare le sammen med dem, så går det sikkert over|Det må du tåle, for sånn er det i alle garderober|Du kan le av kroppen deres neste gang dere har gym # Ingen har lov til å gjøre narr av kroppen din. Voksne på skolen har plikt til å gripe inn.
3 # Jeg er forelsket, men tør ikke å si det til noen. # Det er lov å holde det for seg selv til du vil fortelle det # Da må du si det høyt foran hele klassen i morgen|Jeg kan fortelle det til alle for deg, så slipper du|Det er altfor tidlig, så det må du slutte med nå # Følelser er dine egne. Du bestemmer hvem som får vite om dem, og når.
3 # Jeg blir ikke forelsket i noen, slik de andre blir. # Det er helt vanlig, og det finnes ingen fasit # Da må du bare velge en i klassen og late som|Da er det nok noe galt med følelsene dine|Det må du love at du aldri sier til noen # Noen blir forelsket tidlig, noen sent, og noen ikke. Alt er like riktig.
4 # En jeg er sammen med, vil kysse, men jeg har ikke lyst. # Du kan si nei, og det skal respekteres # Du må gjøre det når dere først er blitt sammen|Si ja så det ikke blir pinlig for noen av dere|Du bestemmer bare hvis du er den eldste # Kroppen din er din egen, også når du er glad i noen. Et nei trenger ingen grunn.
4 # Noen på nettet ber meg sende et bilde av kroppen min. # Ikke send noe, og si fra til en voksen du stoler på # Send ett bilde, så slutter de sikkert å spørre deg|Slett appen, og hold det hemmelig for alle|Send et bilde av noen andre i stedet # Den som spør, gjør noe galt. Det er aldri barnets skyld. Alarmtelefonen for barn og unge svarer på 116 111.
4 # Jeg er plutselig sint, og fem minutter etterpå lei meg. # Følelsene kan svinge mye nå, og det hjelper å snakke om det # Da har du ødelagt dagen for alle som er rundt deg|Slutt å føle så mye, det er bare å bestemme seg|Du må late som du er glad til det går over # Hormoner, lite søvn og mye nytt på en gang kan gi sterke følelser.
5 # Jeg har hatt vondt i flere dager hver gang jeg har mens. # Snakk med en voksen, for det finnes god hjelp # Det må alle bare tåle uten å klage til noen|Slutt å bevege deg den uken du har mens|Det er bare noe du tror, det kan ikke gjøre vondt # Varme på magen og bevegelse hjelper mange. Er det så vondt at du mister skole, kan helsesykepleier eller lege hjelpe.
5 # En voksen har gjort noe mot meg som ikke er greit, og sier at det er en hemmelighet. # Det er riktig å fortelle det til en voksen du stoler på # Når noen sier det er en hemmelighet, må du holde den|Det går over hvis du bare lar være å tenke på det|Du får vente til du er blitt voksen med å si det # Ingen har lov til å be deg holde på en slik hemmelighet. Det er aldri barnets skyld. Ring 116 111 hvis du ikke vet hvem du skal si det til.
5 # Alle på bildene på nettet har perfekt hud. Det har ikke jeg. # Mange av bildene er redigert, ekte hud har merker og prikker # Da må du også begynne å redigere alle bildene du legger ut|Du bør holde deg inne til huden din er blitt like fin|Da er det noe galt med huden din, og du må til lege # Det du ser på nettet, er ofte plukket ut og endret. Ekte kropper er forskjellige.`).map(([n, p, s, f, h]) => ({ n: +n, p, s, f: D(f), h }));
const situQ = (r, n) => { const x = r.av(SITU.filter(y => y.n <= n && y.n >= n - 1)); return { type: "valg", sp: `{lilla:«${x.p}»}\n\nHva er et **godt svar** til en venn som sier dette?`, svar: x.s, feil: x.f, losning: `«${x.s}.» ${x.h}`, hint: "Hvilket svar er både sant og vennlig?" }; };
/* Menskalender */
const mensQ = (r, n) => {
  const M = [["januar", 31], ["mars", 31], ["april", 30], ["mai", 31], ["august", 31], ["september", 30], ["oktober", 31], ["november", 30]], [m, dg] = r.av(M), neste = { januar: "februar", mars: "april", april: "mai", mai: "juni", august: "september", september: "oktober", oktober: "november", november: "desember" }[m];
  if (r.sjanse(.4)) { const d = r.hel(1, 20), l = r.hel(3, 7); return { type: "tall", sp: `${r.av(["Mari", "Thea", "Nora", "Ida"])} skriver i en mensdagbok. Mensen begynte ${d}. ${m} og sluttet ${d + l - 1}. ${m}. Hvor mange **dager** varte den? Tell med både den første og den siste dagen.`, svar: l, enhet: "dager", hvis: { [l - 1]: "Husk å telle med den første dagen også." }, losning: `Fra og med ${d}. til og med ${d + l - 1}. er det **${l}** dager. Mens varer som regel mellom 3 og 8 dager.`, hint: "Tell på fingrene fra den første dagen." }; }
  const d = r.hel(dg - 20, dg - 4), s = r.hel(25, 30), ny_ = d + s - dg; return { type: "tall", sp: `Mensen begynte ${d}. ${m}. Hos denne jenta går det omtrent ${s} dager fra mens begynner til neste begynner. Omtrent hvilken **dato i ${neste}** kommer den neste? (${stor1(m)} har ${dg} dager.)`, svar: ny_, enhet: `${neste}`, losning: `Fra ${d}. til slutten av ${m} er det ${dg - d} dager. Da er det ${s}−${dg - d} = ${ny_} dager igjen, altså omtrent **${ny_}. ${neste}**. De første årene kommer mensen ofte uregelmessig, og det er helt vanlig.`, hint: `Finn først hvor mange dager det er igjen av ${m}.` };
};
/* Ulikt tempo: høyde */
const tempoQ = (r, n) => {
  const [a, b, c] = r.trekk(NAVNP, 3), st = [r.hel(137, 142), r.hel(140, 145), r.hel(143, 147)], fas = r.bland([0, 1, 2]), vek = [[8, 6, 3], [5, 9, 6], [4, 5, 9]], rad = [a, b, c].map((nv, i) => { const v = vek[fas[i]], h = [st[i]]; v.forEach(x => h.push(h[h.length - 1] + x)); return [nv, h]; }), fig = F.tabell([["Navn", "11 år", "12 år", "13 år", "14 år"], ...rad.map(([nv, h]) => [nv, ...h.map(x => `${x}`)])]);
  const i = r.hel(0, 2), k = r.hel(0, 2); if (r.sjanse(.6)) return { type: "tall", sp: `Tabellen viser høyden i centimeter til tre venner. Hvor mange centimeter vokste **${rad[i][0]}** fra ${11 + k} til ${12 + k} år?`, fig, svar: rad[i][1][k + 1] - rad[i][1][k], enhet: "cm", losning: `$${rad[i][1][k + 1]}-${rad[i][1][k]}=${rad[i][1][k + 1] - rad[i][1][k]}$ cm. Alle tre vokser i sitt eget tempo, og alle er helt vanlige.`, hint: "Finn de to tallene i raden, og trekk fra." };
  const forst = rad[fas.indexOf(0)][0]; return { type: "valg", sp: "Tabellen viser høyden i centimeter til tre venner. Hvem vokste mest **det første året**, fra 11 til 12 år?", fig, valg: [a, b, c], svar: forst, losning: `${forst} vokste 8 cm det året. De to andre vokser mest senere. Det sier ingenting om hvem som blir høyest, eller hvem som er mest «ferdig».`, hint: "Regn ut forskjellen mellom 11 og 12 år for hver av dem." };
};
Object.assign(FIG, {
  kroppen: () => F.bilde("pubertet", { navn: ["stemme", "kviser", "svette"] }), livm: () => F.bilde("livmor", { navn: ["eggstokk", "livmor", "slimhinne"] }), hudf: () => F.bilde("hud", { navn: ["talg", "svette", "pore"] }), folf: () => F.bilde("folelser", {}),
  start: () => F.tabell([["", "Puberteten begynner vanligvis"], ["jenter", "fra 8 til 13 år"], ["gutter", "fra 9 til 14 år"]])
});
lag({
  id: "nf6-pubertet", kap: "Hjernen og kroppen", navn: "Puberteten", ikon: "🌱", om: "Kroppen og følelsene forandrer seg, og alle har sitt eget tempo.",
  forklar: () => [
    { t: "En dag vil kroppen din begynne å forandre seg fra barn til voksen. Kanskje har det begynt, kanskje er det lenge til. Begge deler er **helt riktig**. Denne tiden heter **puberteten**, og alle voksne du kjenner, har vært gjennom den." },
    { t: "Det starter i hjernen. Den sender ut **hormoner**, små beskjeder som går med blodet. De forteller kroppen at det er tid for å vokse. Når det begynner, varierer mye. Er du usikker på noe, kan du spørre helsesykepleier på skolen.", f: FIG.start() },
    { t: "Hva skjer? Du vokser fort, du får hår på nye steder, og huden og svetten endrer seg. Mange jenter får bryster og bredere hofter. Mange gutter får dypere stemme og bredere skuldre. Trykk på bildet og les mer.", f: F.bilde("pubertet", { utforsk: true }) },
    { t: "**Mens** begynner ofte et par år etter at puberteten har startet. Livmoren lager et mykt lag på innsiden hver måned. Når det ikke trengs, kommer det ut som litt blod. Det varer vanligvis 3 til 8 dager. Bind, menstruser eller tamponger tar imot. Alle bør vite om mens, også de som ikke får den.", f: FIG.livm() },
    { t: "Hos gutter vokser kjønnsorganene, og testiklene begynner å lage sædceller. Penis kan bli stiv av seg selv, og noen får sædutløsning mens de sover. Det er helt vanlig og ikke noe å skamme seg over. Strupehodet blir større, så stemmen blir dypere. En stund kan den sprekke midt i en setning. Det går over av seg selv." },
    { t: "Svettekjertlene og talgkjertlene i huden jobber mer enn før. Derfor kan du lukte mer svette og få **kviser**. En dusj, rene klær og mild vask av ansiktet holder. La kvisene være i fred, så gror de bedre.", f: FIG.hudf() },
    { t: "**Følelsene** kan også svinge. Du kan bli sint, glad og lei deg på samme dag. Noen blir forelsket, i en gutt eller en jente, og noen blir ikke det. Alt er like fint. **Seksualitet** er følelser, nærhet og hvem man blir glad i. Den er din egen, og ingen må ha det travelt.", f: FIG.folf() },
    { t: "**Kroppen din er din.** Du bestemmer hvem som får klemme deg, og du kan alltid si nei. Ingen har lov til å ta på deg slik du ikke vil, eller be om bilder av kroppen din. Gjør noen det, kan det være et **overgrep**, og det er **aldri din skyld**.\n\nSnakk med en voksen du stoler på, helsesykepleier eller **Alarmtelefonen for barn og unge, 116 111**. Det er gratis å ringe, og noen svarer hele døgnet." }
  ],
  I: [{ b: "pubertet", n: [1, 5], sp: "Hvilken forandring viser spørsmålstegnet?", d: `1 # hoyde # rask vekst i høyden # kan merkes på at buksene blir for korte
1 # kviser # kviser # kommer når huden lager mer fett
1 # svette # mer svette # gjør at vi trenger å dusje oftere
2 # stemme # dypere stemme # kommer når strupehodet vokser
2 # haar # hår på kroppen # kan komme under armene og på beina
3 # skuldre # bredere skuldre # er vanligst hos gutter
3 # hofter # bredere hofter # er vanligst hos jenter` }],
  Q: `1 # Hva er **puberteten**? # tiden da kroppen forandrer seg fra barn til voksen # en sykdom som går over av seg selv|en bestemt dag da alle blir tolv år|et nytt fag som man får på ungdomsskolen # Alle voksne har vært gjennom den. Den varer i flere år. # Hva skjer mellom barn og voksen?
1 # Når begynner puberteten? # på ulike tidspunkt for ulike mennesker # på dagen når du fyller tolv|når du begynner på ungdomsskolen|når de voksne bestemmer det # Noen merker det når de er åtte eller ni, andre når de er tretten eller fjorten. # Er alle like?
1 # Hvem på skolen er ekspert på kropp og helse, og har **taushetsplikt**? # helsesykepleier # vaktmesteren|elevrådslederen|bussjåføren # Du kan komme innom og spørre om alt, stort og smått. Er du i fare, må de voksne hjelpe deg videre. # Hvem jobber på helsesykepleierkontoret?
1 # Hvem bestemmer over kroppen din? # du selv # vennene dine|klassen|den som er eldst # Du kan si nei til klem, kiling og berøring, også til noen du er glad i. # Hvem eier kroppen din?
1 # Hvorfor er det lurt å dusje oftere i puberteten? # Svetten lukter mer enn før # Vann får deg til å vokse|Huden tørker inn uten vann|Da slipper du å spise # Svettekjertlene under armene begynner å virke for fullt. # Hva skjer med svetten?
1 # Hva kan du gjøre når noe med kroppen bekymrer deg? # snakke med en voksen du stoler på|spørre helsesykepleier # holde det hemmelig for alltid|le av andre som har det slik # Det finnes ingen dumme spørsmål. Det er godt å slippe å bære det alene. # Hvem kan hjelpe?
2 # Hva setter puberteten i gang? # hormoner # vitaminer i melk|høyt skoleår|nye klær # Hjernen sender beskjed til kjertler som lager hormoner. De går med blodet rundt i kroppen. # Hva sender beskjeder med blodet?
2 # Hva er **mens**? # at laget i livmoren løsner og kommer ut som litt blod # et sår i magen som må få tid til å gro igjen|en sykdom som smitter fra venn til venn|noe som bare skjer én eneste gang i livet # Det skjer omtrent hver måned og er et tegn på at kroppen virker som den skal. # Se på tegningen av livmoren. # livm
2 # Hvor lenge varer mens vanligvis? # 3 til 8 dager # en time|en hel måned|et døgn # Det er ulikt fra person til person og fra gang til gang. # Det er kortere enn to uker.
2 # Hvorfor får mange dypere **stemme**? # strupehodet vokser # de spiser mer|de blir forkjølet|ørene blir større # Stemmebåndene blir lengre og tykkere. Det merkes mest hos gutter, men stemmen til jenter endrer seg også litt. # Hva sitter i halsen? # kroppen
2 # Hva hjelper mot kviser? # vaske ansiktet forsiktig med mild såpe # klemme på dem med skitne fingre|skrubbe hardt mange ganger om dagen|holde seg unna venner # Hard skrubbing gjør huden irritert. Har du mange og vonde kviser, kan lege eller helsesykepleier hjelpe. # Hva er snilt mot huden?
2 # Hvor kommer **kviser** fra? # Talgkjertlene lager mer fett, og porene kan bli tette # Man har spist for mye tomat og for lite brød i det siste|Man har blitt smittet av en venn som også har kviser|Man har ikke vasket seg på flere uker, så huden er skitten # Hormonene får talgkjertlene til å jobbe mer. Det skjer nesten alle. # Se på kjertlene i huden. # hudf
3 # Marie får sin første mens når hun er tolv, og venninnen når hun er femten. Hva er sant? # Begge deler er helt vanlig # Den ene må være syk|Den første er mest voksen|Den siste har gjort noe feil # Kroppen har sitt eget tempo. Har mensen ikke kommet når man er seksten, er det lurt å snakke med lege. # Er alle kropper like?
3 # Kan man bade, ha gym og være med venner når man har mens? # Ja, man kan være med på alt hvis man vil # Nei, man må ligge helt i ro i sengen|Nei, det er forbudt på de fleste skoler|Bare hvis det er sommer og godt vær # Mange bruker tampong, menskopp eller egne badetruser når de bader. Noen har vondt og trenger å ta det med ro, og det er også greit. # Er mens en sykdom?
3 # Hvorfor er det bra at **alle** i klassen lærer om mens? # Da kan alle være gode venner og ingen trenger å skamme seg # Fordi alle får mens på samme dag i sjette klasse|Fordi det alltid kommer på alle prøver i naturfag|Fordi det er en hemmelighet bare barn kan vite om # Omtrent halvparten av alle mennesker får mens en gang i livet. # Hva gjør kunnskap med erting?
3 # Hva er mest sant om **forelskelse**? # Man kan bli forelsket i gutter eller jenter, eller ikke i noen # Alle må ha vært forelsket minst én gang før de fyller tolv år|Man kan bare bli forelsket i noen som går i samme klasse|Man må alltid fortelle det til alle, ellers gjelder det ikke # Følelsene dine er dine. Ingen andre kan bestemme hva du skal føle. # Er alle like?
3 # Hvorfor trenger man ekstra mye søvn og nok mat i puberteten? # Kroppen og hjernen vokser og bygger nytt hele tiden # Da er puberteten ferdig på en uke|Mat og søvn får håret til å slutte å vokse|Søvn stopper hormonene i kroppen # Spis når du er sulten, og prøv å få ni til elleve timer søvn. # Hva trenger noe som vokser?
3 # En venn vil ikke skifte foran andre i garderoben. Hva gjør du? # respekterer det og lar vennen være i fred # drar bort håndkleet, for det er bare for moro skyld|tar et bilde og viser det til de andre|spør høyt hva som er galt med kroppen # Det er vanlig å ville være mer for seg selv nå. Å ta bilder i garderoben er ikke lov. # Hvordan ville du hatt det selv?
4 # Hvorfor kan følelsene svinge mer i puberteten? # Både hormonene og hjernen er i stor forandring # Man har glemt hvordan det er å være skikkelig glad|Det er noe man bestemmer seg for selv hver morgen|Hjertet har flyttet på seg og slår på feil side # I tillegg skjer det mye nytt med venner og skole. Det hjelper å snakke med noen. # Hva skjer inni kroppen samtidig?
4 # Når er en følelse så tung at du bør fortelle det til en voksen? # når den varer lenge eller gjør hverdagen vanskelig # bare når du har feber og ligger i sengen|aldri, for alt går over av seg selv|først når du er blitt voksen # Å være trist en dag er vanlig. Er det tungt i ukevis, skal du få hjelp. Du kan også ringe 116 111. # Går den over, eller blir den værende? # folf
4 # Hva betyr det at noen gir **samtykke** til en klem? # De vil det selv og kan ombestemme seg når som helst # De sa ikke noe da du spurte, så da er det greit for dem|De sa ja en gang i fjor, så det gjelder alltid|De er venner med deg, så du trenger ikke å spørre # Er du i tvil, så spør. Et nei, eller at noen trekker seg unna, betyr stopp. # Kan man endre mening?
4 # Noen har delt et bilde av en gutt i klassen uten lov. Hva er riktig å gjøre? # si fra til en voksen og ikke dele det videre # dele det med bare én venn du stoler på|le litt av det, for det var jo bare moro|spørre om det finnes flere slike bilder # Å dele slike bilder uten lov kan være ulovlig. Gutten på bildet har ikke gjort noe galt. # Hva hjelper den som er på bildet?
4 # Hvorfor bør du spørre helsesykepleier i stedet for å stole på en tilfeldig video om kroppen? # Helsesykepleier har utdanning og kan svare på akkurat det du lurer på # Videoer på nettet er alltid løgn fra første til siste sekund|Helsesykepleier vet alt om alle elevene på skolen fra før|Det er forbudt å se på videoer om kroppen før man er voksen # Mange videoer er laget for å selge noe eller få klikk. Gode nettsider er for eksempel ung.no, som er laget av det offentlige. # Hvem har utdanning i dette?
4 # Hva er det riktig å si om **bryster**? # De kan vokse i ulik takt, og de blir ulike hos alle # De må være helt like, ellers er noe galt|De vokser ferdig på en uke hos alle jenter|De begynner å vokse samme dag hos alle # Det er vanlig at det er litt ømt når de begynner å vokse. Noen gutter får også litt vekst en stund, og det går som regel over. # Er kropper like?
5 # En reklame sier at en krem gir «perfekt hud på to dager». Hva bør du tenke? # Hvem tjener på dette, og finnes det bevis? # Alt som står i reklame, er kontrollert av leger|Jeg må ha den kremen med en gang, helst i dag|Det er noe galt med huden min, siden den ikke er perfekt # Hud i puberteten har ofte kviser og merker, og det er helt normalt. Reklamen vil selge. # Hva er målet med reklame?
5 # Hvorfor er det lurt å skrive **mensdagbok**? # Man kan se mønsteret og vite når den kanskje kommer # Da stopper mensen raskere hver eneste gang|Skolen har bestemt at alle må gjøre det|Da slipper man å bruke bind resten av året # De første årene er det ofte uregelmessig. Dagboka er også nyttig hvis man snakker med lege. # Hva kan man finne ut av datoer?
5 # To elever er like gamle. Den ene ser ut som en voksen, den andre som et barn. Hva kan vi si om hvem som er mest **moden**? # Ingenting, for utseendet forteller ikke hvordan noen tenker # Den høyeste er alltid mest moden og bør bestemme mest|Den med dypest stemme tenker mest som en voksen|Den minste må få hjelp med alt av de andre # En som ser voksen ut, er fortsatt et barn og skal behandles som det. # Kan du se tanker utenpå?
5 # Hva bør en god venn gjøre når du forteller at noen har gått over grensene dine? # tro på deg og hjelpe deg å si fra til en voksen # love å aldri si det til noen, uansett hva som skjer|si at du sikkert har misforstått det som skjedde|spørre hvorfor du ikke sa fra med en gang det skjedde # Noen hemmeligheter er for tunge for barn. Da er det riktig å få hjelp av en voksen. Det er aldri barnets skyld. # Hva trenger du aller mest da?
5 # Hva er en god grunn til at det finnes en egen telefon for barn, **116 111**? # Barn kan trenge å snakke med noen utenfor familien # Barn liker å snakke i telefon mer enn voksne gjør|Den brukes til å bestille time hos frisøren og tannlegen|Voksne i familien har ikke lov til å hjelpe barn # Det koster ingenting, og det svarer voksne som er vant til å hjelpe, hele døgnet. Du trenger ikke være sikker på at det er «alvorlig nok». # Hvem kan du ringe hvis det er vanskelig hjemme?`,
  P: `1 # Alle har sitt eget tempo i puberteten # Alle begynner i puberteten på samme dag
1 # Det er lov å si nei til en klem # Man må klemme alle som vil ha en klem
2 # Kviser er vanlig og går over # Kviser betyr at man er skitten
2 # Mens er et tegn på at kroppen virker som den skal # Mens er en sykdom
3 # Man kan ha gym når man har mens # Man må holde seg i ro når man har mens
3 # Følelser kan svinge mye i puberteten # Sterke følelser betyr at noe er galt med deg
4 # Man kan ombestemme seg selv om man har sagt ja # Har man sagt ja én gang, må man alltid si ja
4 # Overgrep er aldri barnets skyld # Barnet har skylden hvis det ikke sa nei
5 # Mange bilder på nettet er redigert # Bilder på nettet viser hvordan kropper må se ut
5 # Det er lurt å fortelle om vonde hemmeligheter # En hemmelighet må holdes, også når den er vond`,
  B: `1 # pubertet # tiden fra barn til voksen
1 # helsesykepleier # voksen på skolen som kan mye om kropp og helse
2 # hormon # beskjed som går med blodet
2 # mens # blod og slimhinne som kommer ut fra livmoren
2 # stemmeskifte # når stemmen blir dypere
3 # kvise # tett pore som blir rød eller hoven
3 # forelskelse # sterk følelse av å like noen veldig godt
4 # samtykke # at man selv vil og har sagt ja
4 # taushetsplikt # at en voksen ikke forteller videre uten god grunn
5 # privatliv # det du selv bestemmer om du vil dele
5 # seksualitet # følelser, nærhet og hvem man blir forelsket i`,
  K: `2 # Slik steller du huden om kvelden. # vask hendene|fukt ansiktet med lunkent vann|vask forsiktig med mild såpe|skyll godt|klapp tørt med et rent håndkle
3 # Hva skjer i kroppen når puberteten starter? # Hjernen sender en beskjed|Kjertler lager hormoner|Hormonene går med blodet rundt i kroppen|Kroppen begynner å forandre seg
4 # Du får en melding på nettet som gjør deg utrygg. # la være å svare|ta vare på meldingen som bevis|vis den til en voksen du stoler på|blokker og rapporter den som sendte den sammen med den voksne
5 # Du skal snakke med helsesykepleier for første gang. # finn ut når kontoret er åpent|skriv ned det du lurer på|gå dit, gjerne med en venn|fortell med dine egne ord|bli enige om hva som skjer videre`,
  Y: `1 # Alle begynner i puberteten [til ulik tid|på samme dag|når de er tjue].
2 # Hormoner fraktes rundt i kroppen med [blodet|lufta|maten].
3 # De første årene kommer mensen ofte [uregelmessig|hver dag|bare om natten], og det er [vanlig|farlig].
4 # Et ja til en klem gjelder [bare så lenge du vil|for alltid|for alle vennene].
5 # Noen som går over grensene dine, har [skylden selv|ingen skyld], og du bør [fortelle det|skjule det].`,
  S: [{ n: [1, 5], sp: "Hva er vanlig i puberteten, og hva bør du snakke med en voksen om?", k: ["Helt vanlig", "Snakk med en voksen"], t: `0 # få noen kviser
0 # vokse fort et år
0 # stemmen sprekker
0 # være sur en dag uten å vite hvorfor
0 # få litt ømme bryster som vokser
0 # få hår under armene
1 # noen tar på deg slik du ikke vil
1 # du er trist hver dag i mange uker
1 # noen ber om bilder av kroppen din
1 # du har så vondt når du har mens at du ikke kan gå på skolen
1 # noen gjør narr av kroppen din igjen og igjen
1 # du klarer ikke å spise eller sove på grunn av bekymringer` }],
  X: [[3.2, 1, 5, situQ], [1.3, 2, 5, mensQ], [1.3, 1, 5, tempoQ]],
  hint: "Hva er både sant og vennlig?"
});
}
