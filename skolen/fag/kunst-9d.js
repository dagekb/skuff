/* Skolen: kunst og håndverk, 9. trinn, del 4: film, interaktive uttrykk og bildeanalyse.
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

/* ============================== 11. FILM OG ANIMASJON ============================== */
const bilderQ = (r, n) => { const f = r.av([12, 24]), s = r.av([4, 5, 8, 10, 15, 20]), sv = f * s; if (n < 4) return taloppg(r, `Du animerer med **${f} bilder i sekundet**. Hvor mange bilder trenger du til **${s} sekunder**?`, sv, [f + s, sv / 2, sv * 2, s * 10, f * (s - 1)], "bilder", { losning: `${f} · ${s} = **${tall(sv)} bilder**. Derfor er det lurt å planlegge kort: Hvert sekund skal flyttes for hånd.`, hint: "Hvor mange bilder går det på ett sekund?" }); const m = r.av([20, 30, 40]), t = r.av([2, 3, 5]), a = 60 / m * 60 * t; return { type: "tall", sp: `Gruppa flytter figuren og tar ett bilde hvert **${m}. sekund**. De har **${t} timer**. Filmen skal ha **12 bilder i sekundet**. Hvor mange sekunder ferdig film rekker de?`, svar: runde(a / 12, 1), enhet: "sekunder", losning: `På én time: 3600 : ${m} = ${3600 / m} bilder. På ${t} timer: ${tall(a)} bilder. ${tall(a)} : 12 = **${tall(runde(a / 12, 1))} sekunder**. En kort, tydelig historie er bedre enn en lang som ikke blir ferdig.`, hint: "Regn ut hvor mange bilder de rekker først." }; };
const mellQ = (r, n) => { const f = r.sjanse(.5), [ps, tid] = r.av([[6, 1], [12, .5], [8, 1], [10, 1], [4, 1.5], [4, 2]]), ant = ps * tid - 2; if (n < 4 && f) { const a = r.av([5, 6, 8, 9]); return { type: "sim", sp: `Bevegelsen skal bestå av **${a} tegninger i alt**, med begge hovedtegningene. Still inn antall mellomtegninger.`, sim: "mellomtegning", start: { motiv: "ball", n: 1, fart: "jevn", ps: 12 }, vis: ["n"], maal: { antall: a }, riktige: { motiv: "ball", n: a - 2, fart: "jevn", ps: 12 }, losning: `Den første og den siste er hovedtegninger. Mellom dem trengs ${a} − 2 = **${a - 2}**.`, hint: "To av tegningene finnes alt." }; } return { type: "sim", sp: `Bevegelsen skal vare **${tall(tid)} ${tid > 1 ? "sekunder" : "sekund"}** når det vises **${ps} bilder i sekundet**. Still inn antall mellomtegninger.`, sim: "mellomtegning", start: { motiv: "ball", n: ant > 4 ? 1 : 8, fart: "jevn", ps }, vis: ["n"], maal: { tid: [tid - .02, tid + .02] }, riktige: { motiv: "ball", n: ant, fart: "jevn", ps }, losning: `${ps} · ${tall(tid)} = ${ps * tid} tegninger i alt. To av dem er hovedtegninger, så du trenger **${ant}** mellom.`, hint: "Regn ut hvor mange bilder som trengs, og trekk fra de to som finnes." }; };
const UTS9 = [["ultratotal", "en liten båt på et enormt hav", "at landskapet er større enn mennesket"], ["total", "hele personen, fra skoene til lua", "hvor personen er, og hva kroppen gjør"], ["halvtotal", "personen fra livet og opp", "hendene og ansiktet samtidig"], ["halvnær", "hode og skuldre", "hvem som snakker"], ["nær", "bare ansiktet", "hva personen føler"], ["ultranær", "et øye som blunker", "en detalj vi ikke må gå glipp av"]];
const utsQ = (r, n) => { const x = r.av(UTS9), g = r.trekk(UTS9.filter(y => y !== x), 3); return r.sjanse(.5) ? { type: "valg", sp: `Bildet viser **${x[1]}**. Hva heter utsnittet?`, svar: stor1(x[0]), feil: g.map(y => stor1(y[0])), losning: `**${stor1(x[0])}**. Det passer når vi skal se ${x[2]}. Navnene kan variere litt fra bok til bok.`, hint: "Hvor mye av personen er med?" } : { type: "valg", sp: `Publikum skal se **${x[2]}**. Hvilket utsnitt er best?`, svar: stor1(x[0]), feil: g.map(y => stor1(y[0])), losning: `**${stor1(x[0])}**, for eksempel ${x[1]}.`, hint: "Må kameraet nærmere eller lenger unna?" }; };
const rytQ = (r, n) => { const [n1, s1] = r.av([[12, 24], [10, 30], [6, 30], [8, 40]]), [n2, s2] = r.av([[20, 20], [30, 30], [24, 12], [40, 30]]), a = runde(s1 / n1, 1), b = runde(s2 / n2, 2); return { type: "valg", sp: `Scene A varer **${s1} sekunder** og har **${n1} opptak**. Scene B varer **${s2} sekunder** og har **${n2} opptak**. Hvilken er sannsynligvis jakten, og hvorfor?`, svar: `B, med ${tall(b)} s per opptak`, feil: [`A, med ${tall(a)} s per opptak`, `A, for den varer lengst`, `De er like raske`], losning: `A: ${s1} : ${n1} = ${tall(a)} s. B: ${s2} : ${n2} = ${tall(b)} s. Korte opptak gir fart og uro, lange gir ro. Tallet sier likevel ikke alt. Også lyd og bevegelse i bildet skaper tempo.`, hint: "Del tiden på antall opptak." }; };
Object.assign(FIG, { serieis: () => F.tegneserie("is", { nr: false }), frosk9: () => F.kameravinkel("frosk"), fugl9: () => F.kameravinkel("fugl") });
lag({
  id: "kh9-film", kap: "Bilder som virker", navn: "Film og animasjon", ikon: "24 b/s", om: "Fortell med utsnitt, vinkel, klipp og lyd, og regn på hvor mange bilder du trenger.",
  forklar: () => [
    { t: "Film er stillbilder som skifter så raskt at vi ser bevegelse. Vanlig film viser **24 bilder i sekundet**. I 1878 og 1879 tok Eadweard Muybridge rekker av bilder av hester i galopp og viste noe øyet er for tregt til å se.", f: F.kunstverk("muybridge", { tittel: true, maks: 340 }) },
    { t: "Start med et **storyboard**: filmen tegnet rute for rute. Tegningene kan være enkle. Poenget er å bestemme utsnitt, vinkel og rekkefølge før noen står og fryser foran kameraet.", f: F.tegneserie("is") },
    { t: "**Utsnittet** sier hva vi skal legge merke til:\n- total: hvor er vi, og hva gjør kroppen?\n- halvnær: hvem snakker?\n- nær: hva føler personen?\n- ultranær: denne detaljen er viktig\n\nBegynn gjerne vidt, og gå nærmere når det betyr noe." },
    { t: "**Vinkelen** styrer hvordan vi oppfatter personen. Lavt kamera gjør noen stor og sterk, høyt kamera gjør dem mindre. Prøv.", f: F.sim("kameravinkel", { hoy: 1.5 }) },
    { t: "**Klippet** lager mening mellom bildene. Et ansikt + en tallerken suppe = sulten. Det samme ansiktet + en tom stol = savn. Når to snakker sammen, hold kameraet på **samme side** av linjen mellom dem. Ellers ser det ut som begge ser samme vei. Det kalles 180-gradersregelen." },
    { t: "I **stop motion** flytter du noe litt og tar et bilde, om og om igjen. Avstanden mellom stillingene bestemmer farten: tett gir sakte, langt gir raskt. Mange nøyer seg med 12 bilder i sekundet.", f: F.sim("mellomtegning", { motiv: "ball", n: 5, fart: "myk", ps: 12 }) },
    { t: "**Lyd** er halve filmen. Ta opp skritt, dører og regn hver for seg, og legg dem på etterpå. Bruk musikk du har lov til å bruke. Spør alle som er med, før du filmer, og en gang til før du deler." },
    { t: "**Prøv selv (60 minutter):** Lag en film på 10 sekunder der en ting på pulten får en vilje. Du trenger telefon, stativ eller en bokstabel, og én lampe. Med 12 bilder i sekundet blir det 120 bilder, så jobb to sammen.\n\n**Slik vet du at det virker:** Vis filmen uten lyd til en som ikke har vært med. Personen skal kunne fortelle hva tingen **vil**." }
  ],
  V: { S: 1.3 }, X: [[1.1, 1, 5, bilderQ], [1.1, 2, 5, mellQ], [1.3, 1, 3, utsQ], [.8, 3, 5, rytQ]],
  T: `2 # Tegn et storyboard med fire ruter: Noen finner et brev. # Rute 1 viser stedet|Minst én rute er et nærbilde|Det er tydelig hva som skjer mellom rute 3 og 4 # Begynn med total, så publikum vet hvor de er. Bruk nærbildet når følelsen kommer. # serieis # liggende
4 # Tegn samme øyeblikk på to måter: først så personen virker mektig, så personen virker liten. # Horisonten ligger på ulik høyde|Utsnittet er ulikt|Personen er den samme # Lavt kamera og fylt bilde gir makt. Høyt kamera og mye tom plass gjør personen liten. # # liggende`,
  Q: `1 # Hvor mange bilder i sekundet er vanlig på film? # 24 # 2|100|1000 # Animasjon lages ofte med 12, der hvert bilde vises to ganger. # Tallet er omtrent som timene i et døgn.
1 # Hva er et **storyboard**? # filmen tegnet rute for rute før opptak # bordet der skuespillerne sitter|et kort om hvem som har laget filmen|lista over all musikken i filmen # Det avslører hull i historien mens de er enkle å rette. # Hva trenger du før du filmer?
1 # Hvordan lages **stop motion**? # Du flytter tingen litt mellom hvert bilde. # Du filmer en skuespiller som står helt stille.|Du spiller av en vanlig film baklengs.|Du stopper filmen hver gang noen snakker. # Leire, dukker, klosser og papir kan alle få liv slik. # Hva skjer mellom to bilder?
1 # Kameraet står nær bakken og ser **opp** på personen. Hvilken virkning gir det ofte? # Personen virker stor og sterk. # Personen virker liten og hjelpeløs.|Personen virker lenger unna.|Personen virker å bevege seg saktere. # Det kalles froskeperspektiv. # Hvordan ser voksne ut for et lite barn? # frosk9
1 # Hvilket år regnes som starten på kinoen, med visningen til brødrene Lumière? # 1895 # 1795|1945|1975 # De viste ti korte filmer i Paris 28. desember 1895. # Det er litt over 130 år siden.
2 # Hva er forskjellen på **panorering** og **kjøring**? # Kameraet dreier eller flyttes. # Panorering er i farger, kjøring er i svart-hvitt.|Panorering er opp og ned, kjøring er inn og ut.|Det er to navn på det samme. # Ved panorering dreier kameraet på stedet, ved kjøring flyttes det. Drei hodet, og gå så bortover. Du merker forskjellen på hvordan ting nær deg flytter seg. # Hva gjør stativet?
2 # Hva forteller disse bildene om en hest i galopp? # at hver fase i steget kan fryses og studeres # at hesten løp like fort som et tog|at hesten hadde seks bein|at bildene er tegnet etter minnet # Muybridge satte opp mange kameraer på rad. Slike serier var et viktig steg mot filmen. # Hvorfor er det mange ruter? # a:muybridge
2 # Hvorfor filmer du først en **total** og deretter et nærbilde? # Da vet publikum hvor de er. # Nærbildet krever at batteriet er varmt.|Totalen kan ikke klippes inn senere.|Ansikter er for vanskelige å se i starten. # Rekkefølgen kan snus når du vil skape spenning: Først detaljen, så det store bildet. # Hva spør du om når en film begynner?
2 # Hvordan får du en figur i stop motion til å bevege seg **raskere**? # Flytte den lenger mellom hvert bilde. # Flytte den kortere mellom hvert bilde.|Ta flere bilder av samme stilling.|Bruke sterkere lys. # Lang avstand på samme tid er høyere fart. Tar du to bilder uten å flytte noe, står figuren stille et øyeblikk. # Hva er fart?
2 # Hva er **kryssklipping**? # å veksle mellom to ting som skjer samtidig # å klippe bort alle feilene|å vise samme opptak to ganger|å legge to bilder oppå hverandre # En løper og en dør som er i ferd med å lukkes. Vekslingen får oss til å lure på om hun rekker det. # Hva gjør filmen når to hendelser haster?
3 # To personer snakker sammen. I det ene opptaket står kameraet på den ene siden av dem, i det neste på den andre. Hva skjer? # Det ser ut som begge ser samme vei. # Det ser ut som de hvisker.|Lyden blir borte i det andre opptaket.|Personene får motsatt alder. # Du har krysset linjen mellom dem. Hold kameraet på én side, så ser de mot hverandre. # Tegn de to og kameraet ovenfra.
3 # Et nøytralt ansikt klippes mot en bursdagskake og så mot en ødelagt sykkel. Publikum mener ansiktet uttrykker ulike ting. Hvorfor? # Vi leser mening ut av rekkefølgen. # Ansiktet ble filmet på nytt hver gang.|Kaken lyser opp ansiktet bak kameraet.|Publikum har ikke sett godt nok etter. # Klippet er et av de sterkeste virkemidlene i film: Meningen oppstår **mellom** bildene. # Hva er det som er endret?
3 # Hvorfor skal kameraet stå **helt stille** i stop motion når bare figuren skal røre seg? # Ellers hopper hele bakgrunnen. # Ellers blir figuren for tung å flytte.|Ellers går det mer strøm.|Ellers blir bildene i svart-hvitt. # Bruk stativ, og merk med teip hvor det står. Rør telefonen minst mulig. # Hva sammenlikner øyet fra bilde til bilde?
3 # En skummel scene filmes i sterkt sollys med glad musikk. Hva kan regissøren oppnå? # en følelse av at noe er galt # at scenen blir kortere enn planlagt|at ingen forstår at det er en film|at utsnittet blir videre # Kontrast mellom bilde og lyd får oss til å føle at noe er galt. # Hva venter du når du hører glad musikk?
3 # Hva styrer **lengden** på hvert opptak mest i en rolig scene? # hvor lenge publikum trenger for å se og føle # hvor stort minnekortet er|hvor mange skuespillere som er med|hvilken farge veggene har # Lange opptak lar oss lete i bildet. Klipper du for tidlig, rekker ikke følelsen fram. # Hva skal publikum rekke?
4 # I dette maleriet får én liten jente i lys kjole mye lys, mens mange menn står i skygge. Hvordan ville en **filmfotograf** oppnådd det samme? # med en lampe rettet mot henne # med et kortere klipp|med en raskere panorering|med flere mikrofoner # Rembrandt brukte lys til å styre blikket, akkurat som i film. Det lyseste stedet blir sett først. # Hvilket virkemiddel er det her? # a:nattevakten
4 # Et nyhetsinnslag viser 30 demonstranter i halvnært utsnitt, tett sammen. Et annet viser dem i ultratotal på en stor plass. Hva er **riktig** å si? # Begge kan være ekte og likevel gi ulikt inntrykk. # Bare det ene kan være ekte.|Det første viser alltid flere mennesker.|Det andre er alltid mest sant. # Utsnittet velger bort noe. Spør hva som er utenfor bildet. # Er noe av det løgn?
4 # Filmen din er 3 minutter, men læreren mener den er for lang. Hva bør du klippe **først**? # opptak som ikke forteller noe nytt # det siste minuttet, uansett innhold|alle opptakene som er lengre enn ti sekunder|opptakene med best lyd # Se på hvert opptak og spør: Hva blir borte hvis dette er borte? Er svaret «ingenting», kan det gå. # Hvilket spørsmål stiller du til hvert opptak?
4 # Hva mister du hvis du lar alle opptak være **like lange**? # rytmen # fargene|storyboardet|lyden fra scenen # Tempoet må variere som i musikk. En lang pause før noe skjer virker bare hvis resten ikke er like langt. # Hva skiller en taktfast tikking fra en melodi?
4 # Dere har filmet en medelev som sa ja. Dagen etter vil eleven likevel ikke være med. Hva gjør dere? # klipper ut eleven eller filmer på nytt # deler filmen, for et ja gjelder for alltid|deler filmen bare i klassegruppa|legger på et filter, så eleven ser litt annerledes ut # Den som har sagt ja, kan ombestemme seg. Planlegg gjerne slik at én person kan byttes ut. # Kan et samtykke trekkes?
5 # En filmgruppe vil vise at hovedpersonen er **ensom**, uten at noen sier det. Hvilken løsning bruker film best? # hun spiser alene i en stor, tom kantine # en tekst på skjermen sier «hun er ensom»|hun ser inn i kameraet og forteller hvordan hun har det|en venn sier at hun virker ensom # Utsnitt, tomrom og lyd forteller. Publikum får gjøre jobben med å forstå. # Hvilken løsning virker uten ord?
5 # Dere har 90 minutter, og det tar 30 sekunder per bilde. Med 12 bilder i sekundet: Hva er en **realistisk** plan? # en film på 10 sekunder og litt tid i reserve # en film på 1 minutt og 30 sekunder|en film på 40 sekunder og lang pause|en film på 5 minutter med færre bilder # 90 minutter gir 180 bilder, altså 15 sekunder uten en eneste feil. Ti sekunder gir rom for å prøve på nytt. # Regn ut hvor mange bilder dere rekker.
5 # En reklame for en turistby har klippet sammen de tre soldagene i en regnfull måned. Hva er det **skarpeste** spørsmålet? # Hva ble filmet, men ikke tatt med? # Hvilket kamera ble brukt?|Hvor mange personer jobbet med filmen?|Hvorfor er det musikk under bildene? # Hvert bilde er ekte, men utvalget kan villede. Klipping er å velge bort. # Hvor mange dager er det i en måned?
5 # Du lager en film om en konflikt på skolen, bygd på noe som har skjedd. Hva er viktigst å endre? # det som røper hvem det gjelder # fargen på bygningene i bakgrunnen|slutten, så alle blir venner|lengden, så filmen blir under ett minutt # Bruk oppdiktede personer og et annet sted, og snakk med en voksen først. Du kan fortelle om noe sant uten å henge ut noen. # Hvem kan bli skadet av filmen?`,
  P: `1 # Film er mange stillbilder etter hverandre. # Film er ett langt bilde som strekkes.
1 # Lavt kamera får ofte en person til å virke stor. # Lavt kamera får en person til å virke liten.
2 # Liten flytting mellom bildene gir sakte bevegelse. # Liten flytting mellom bildene gir rask bevegelse.
2 # Zoom og kjøring er ikke det samme. # Når du zoomer, flytter kameraet seg framover.
3 # Et klipp kan endre hva et ansikt ser ut til å føle. # Et ansikt uttrykker det samme uansett hva vi ser etterpå.
3 # Kameraet bør holdes på samme side av to som snakker. # Kameraet bør bytte side hver gang en ny snakker.
4 # Ekte opptak kan settes sammen så de villeder. # Når opptakene er ekte, er filmen sann.
4 # Et samtykke til å bli filmet kan trekkes tilbake. # Et ja til å bli filmet gjelder for alltid.
5 # Stillhet kan være et sterkt virkemiddel. # En god film har musikk hele tiden.
5 # Det som ikke vises, kan skape spenning. # Publikum må få se alt for å bli redde.`,
  B: `1 # storyboard # filmen tegnet rute for rute
1 # stop motion # animasjon der ting flyttes mellom bildene
1 # opptak # det som filmes fra kameraet starter til det stopper
2 # panorering # kameraet dreier til siden
2 # tilting # kameraet vippes opp eller ned
2 # kjøring # hele kameraet flyttes
3 # kryssklipping # veksling mellom to samtidige handlinger
3 # 180-gradersregelen # hold kameraet på samme side av linjen mellom to
3 # hovedtegning # tegning der bevegelsen starter eller slutter
4 # rytme # vekslingen mellom korte og lange opptak
4 # effektlyd # skritt, dører og andre lyder som legges på
5 # kontinuitet # at klær, lys og retning stemmer fra klipp til klipp
5 # synsvinkel # hvem historien oppleves gjennom`,
  K: `1 # Sett arbeidet med en film i rekkefølge. # få en idé|tegn storyboard|gjør opptakene|klipp dem sammen|legg på lyd|vis filmen # # Når bestemmer du rekkefølgen på bildene?
2 # Ordne utsnittene fra lengst unna til nærmest. # ultratotal|total|halvtotal|halvnær|nær|ultranær # # Hvor mye av personen er med?
3 # Hvordan lager dere ett sekund stop motion? # fest kameraet, og finn utsnittet|ta bilde av figuren i startstillingen|flytt figuren litt|ta et nytt bilde, og fortsett slik|spill av bildene etter hverandre # # Hva må stå stille hele tiden?
4 # Bygg opp spenning med disse opptakene. # total: et mørkt hus|halvtotal: hun går mot døra|nær: hun holder pusten|ultranær: dørhåndtaket beveger seg|svart skjerm og stillhet # # Gå nærmere og nærmere.`,
  Y: `1 # Vanlig film har [24|60] bilder i sekundet. Et [storyboard|manuskort] viser filmen rute for rute. #
2 # Når kameraet dreier til siden, heter det [panorering|tilting]. Når det vippes opp, heter det [tilting|panorering]. #
3 # Korte opptak gir [fart|ro]. Lange opptak gir [ro|fart]. #
4 # Går du over linjen mellom to som snakker, ser det ut som de ser [samme vei|mot hverandre]. Det kalles å bryte [180|90]-gradersregelen. #
5 # Med 12 bilder i sekundet trenger 15 sekunder [180|150] bilder. Hvert andre bilde fjernet gir [hakkete|mykere] bevegelse. #`,
  S: [{ n: [1, 4], sp: "Handler valget om utsnitt, vinkel, klipp eller lyd?", k: ["Utsnitt", "Vinkel", "Klipp", "Lyd"], hint: "Hvor nær, hvor høyt, hva etterpå eller hva vi hører?", antall: 7, t: `0 # vi ser bare hendene
0 # hele fjellet er med
0 # ansiktet fyller bildet
1 # kameraet står i en trapp og ser ned
1 # kameraet ligger på bakken
2 # vi hopper rett fra løperen til målstreken
2 # opptakene blir kortere og kortere
2 # først hånden på døra, så ansiktet på den andre siden
3 # skrittene høres før vi ser noen
3 # musikken stopper brått` }],
  rask: `Bilder i sekundet på film # 24 # 6|60|100
12 b/s i 5 sekunder # 60 bilder # 17 bilder|120 bilder|50 bilder
12 b/s i 10 sekunder # 120 bilder # 22 bilder|240 bilder|100 bilder
Hode og skuldre # halvnær # total|ultranær|ultratotal
Hele personen # total # nær|halvnær|halvtotal
Et øye # ultranær # total|halvtotal|halvnær
Kameraet dreier til siden # panorering # tilting|zoom|kjøring
Kameraet vippes opp # tilting # panorering|kjøring|klipp
Første kinovisning # 1895 # 1839|1927|1950
Film tegnet i ruter # storyboard # manus|plakat|collage
To handlinger samtidig # kryssklipping # panorering|zoom|tilting
Sett nedenfra # froskeperspektiv # fugleperspektiv|total|normalvinkel`
});

/* ============================== 12. INTERAKTIVT UTTRYKK ============================== */
const KFA = ["rød", "blå", "grønn", "lilla", "oransje"], ringK = (c, m, f, s = 32, h = 88) => `farge ${c}; gjenta ${m} { hopp ${h}; ${f} ${s}; til midten; snu ${360 / m} }`, polK = (c, m, l) => `farge ${c}; tykk 5; gjenta ${m} { gå ${l}; snu ${360 / m} }`;
const LMK = { 3: 110, 4: 90, 5: 75, 6: 62, 8: 48 };
const kodQ = (r, n) => { const c = r.av(KFA), om = r.sjanse(.5), sp = om ? "Hvilket bilde tegner programmet?" : "Hvilket program har tegnet bildet?"; if (n < 3 || r.sjanse(.4)) { const [a, b, d] = r.trekk([3, 4, 5, 6, 8], 3); return { type: "kodebilde", slag: "velg", ...(om ? { omvendt: true } : {}), sp, svar: polK(c, a, LMK[a]), feil: [polK(c, b, LMK[b]), polK(c, d, LMK[d])], losning: `Løkka går ${a} ganger, og pennen snur 360 : ${a} = ${tall(360 / a)} grader hver gang. Da blir det en figur med **${a} sider**.`, hint: "Tell sidene, og sammenlikn med antallet i løkka." }; } const [a, b] = r.trekk([4, 5, 6, 8, 9, 10], 2), [f, g] = r.trekk(["sirkel", "firkant", "stjerne", "trekant"], 2); return { type: "kodebilde", slag: "velg", ...(om ? { omvendt: true } : {}), sp, svar: ringK(c, a, f), feil: [ringK(c, b, f), ringK(c, a, g), ringK(c, b, g)], losning: `Det tegnes ${a} figurer av slaget **${f}**. «Til midten» flytter pennen tilbake, og så snur den 360 : ${a} = ${tall(360 / a)} grader.`, hint: "Se på to ting: hvilken figur, og hvor mange." }; };
const feilKode = (r, n) => { const c = r.av(KFA), m = r.av([4, 5, 6, 8]), l = LMK[m]; const s = r.hel(0, 2); if (s === 0) { const x = r.av([360 / m + 15, 360 / m / 2 + (m === 8 ? 7.5 : 0) || 30].filter(v => Number.isInteger(v))); return { type: "kodebilde", slag: "feil", sp: "Én blokk er feil. Trykk på den.", kode: `farge ${c}; tykk 5; gjenta ${m} { gå ${l}; snu ${x} }`, svar: polK(c, m, l), losning: `Pennen skal snu 360 : ${m} = **${tall(360 / m)} grader** hver gang. Med ${x} grader lukker ikke figuren seg.`, hint: "Hvor mye må pennen snu til sammen for å komme helt rundt?" }; } if (s === 1) return { type: "kodebilde", slag: "feil", sp: "Én blokk er feil. Trykk på den.", kode: `farge ${c}; gjenta ${m - 1} { hopp 88; sirkel 32; til midten; snu ${360 / m} }`, svar: ringK(c, m, "sirkel"), losning: `Løkka går bare ${m - 1} ganger, så det mangler en sirkel. Den skal gå **${m}** ganger.`, hint: "Tell sirklene i de to bildene." }; const f = r.av(["trekant", "stjerne", "firkant"]); return { type: "kodebilde", slag: "feil", sp: "Én blokk er feil. Trykk på den.", kode: ringK(c, m, "sirkel"), svar: ringK(c, m, f), losning: `Figuren som gjentas, skal være **${f}** og ikke sirkel. Antall og vinkel er riktig.`, hint: "Hva er ulikt: antallet, plasseringen eller formen?" }; };
const lagKode = (r, n) => { const c = r.av(KFA), m = r.av([5, 6, 8, 10, 12]), a = r.av([3, 4].filter(x => 360 / x % 1 === 0)); return { type: "kodebilde", slag: "lag", sp: `Endre programmet, så det blir en ring med **${m} sirkler** jevnt fordelt.`, start: `farge ${c}; gjenta ${a} { hopp 95; sirkel 24; til midten; snu ${360 / a} }`, svar: `farge ${c}; gjenta ${m} { hopp 95; sirkel 24; til midten; snu ${360 / m} }`, losning: `To tall må endres sammen: **${m} ganger** og 360 : ${m} = **${360 / m} grader**. Endrer du bare det ene, blir ringen skjev eller halv.`, hint: "Hele runden er 360 grader. Hvor stor del får hver sirkel?" }; };
const nestQ = (r, n) => { const a = r.av([3, 4, 5, 6]), b = r.av([4, 5, 8, 10]), f = r.av(["sirkel", "stjerne", "trekant"]), fl = { sirkel: "sirkler", stjerne: "stjerner", trekant: "trekanter" }[f]; if (n < 4) return taloppg(r, `Et program gjentar **${a} ganger**: «gjenta ${b} ganger: tegn en ${f} og flytt deg». Hvor mange ${fl} blir det?`, a * b, [a + b, b, a * b + a, a * b * 2, a * b - b], fl, { losning: `Den indre løkka tegner ${b}, og den kjører ${a} ganger: ${a} · ${b} = **${a * b} ${fl}**. En løkke inni en løkke ganger.`, hint: "Hvor mange tegnes hver gang den ytre løkka går?" }); const p = r.av([2, 4, 5]), sek = a * b * p / 10; return { type: "tall", sp: `Et lysbånd har **${a} rader** med **${b} lys**. Programmet tenner ett lys om gangen og venter **0,${p} sekunder** etter hvert. Hvor lenge varer én runde?`, svar: runde(sek, 1), enhet: "sekunder", losning: `${a} · ${b} = ${a * b} lys. ${a * b} · 0,${p} s = **${tall(runde(sek, 1))} sekunder**. Er det lenge å vente for en som står foran verket? Gjør pausen kortere og se.`, hint: "Finn antall lys først." }; };
const kretsQ = (r, n) => { const [k, sv, l] = r.av([["kort", "Tråden fra pluss berører tråden fra minus.", "Strømmen tar snarveien og går utenom lyset. Det er en **kortslutning**. Batteriet kan bli varmt, så ta det ut med en gang. Sy ledningene med god avstand."], ["snudd", "Lyset er sydd på feil vei.", "En lysdiode slipper strømmen gjennom bare én vei. Pluss på batteriet skal til pluss på lyset."]]); return { type: "valg", sp: "Bryteren er på, men lyset er av. Hva er feil?", fig: F.krets_tekstil({ feil: k, alt: "En sydd krets med batteri, bryter og lys. Lyset er av." }), svar: sv, feil: [k === "kort" ? "Lyset er sydd på feil vei." : "Tråden fra pluss berører tråden fra minus.", "Stoffet har feil farge.", "Batteriet er sydd fast til venstre."], losning: l, hint: "Følg tråden fra pluss og hele veien rundt." }; };
const HVIS9 = [["noen kommer nærmere enn 50 cm", "avstandssensor", "lyset blir sterkere"], ["det blir mørkt i rommet", "lyssensor", "stjernene tennes"], ["noen roper", "mikrofon", "bølgene på skjermen vokser"], ["noen trykker på puta", "trykksensor", "puta svarer med en lyd"], ["kortet ristes", "bevegelsessensor", "fargene skifter"], ["det blir varmere", "temperatursensor", "bildet går fra blått til rødt"]];
const hvisQ = (r, n) => { const x = r.av(HVIS9), g = r.trekk(HVIS9.filter(y => y !== x && !(x[1] === "trykksensor" && y[1] === "bevegelsessensor") && !(x[1] === "bevegelsessensor" && y[1] === "trykksensor")), 3); return r.sjanse(.5) ? { type: "valg", sp: `Hvis **${x[0]}**, skal ${x[2]}. Hvilken del må kortet ha?`.replace("skal " + x[2], `så skjer dette: ${x[2]}`), svar: stor1(x[1]), feil: g.map(y => stor1(y[1])), losning: `En **${x[1]}** måler det som skal sette i gang reaksjonen. Resten er et vilkår: hvis … så …`, hint: "Hva er det kortet må legge merke til?" } : { type: "par", sp: "Hvilken sensor trengs?", par: [x, ...g].map(y => [stor1(y[0]), y[1]]), losning: "Sensoren er sansen til verket. Den må passe til det mennesket gjør.", hint: "Hva skal måles: lys, lyd, avstand, varme, trykk eller bevegelse?" }; };
lag({
  id: "kh9-interaktivt", kap: "Bilder som virker", navn: "Interaktivt uttrykk", ikon: "hvis →", om: "Lag kunst som svarer, med løkker, vilkår, tilfeldighet og sensorer.",
  forklar: () => [
    { t: "Et maleri er det samme om du er der eller ikke. Et **interaktivt** verk trenger deg. Går du nærmere, skjer det noe. Går du vekk, blir det stille. Da er publikum blitt en del av materialet." },
    { t: "Alle slike verk har tre deler:\n- noe som **merker** (sensor, knapp, kamera)\n- noe som **bestemmer** (programmet)\n- noe som **svarer** (lys, lyd, bilde, bevegelse)", f: F.bilde("mikrokort", { navn: true }) },
    { t: "En **løkke** gjentar. Skal noe gå helt rundt, deler du 360 grader på antallet. Trykk på blokkene og endre tallene. Hva skjer når bare det ene endres?", f: F.kodebilde({ start: "farge blå; gjenta 6 { hopp 88; sirkel 32; til midten; snu 60 }" }) },
    { t: "**Tilfeldighet** gjør at bildet aldri blir helt likt to ganger. Du bestemmer reglene, og maskinen fyller ut. Kjør flere ganger, og velg det beste. Det valget er også kunst.", f: F.kodebilde({ start: "gjenta 14 { hopp tilfeldig 40 120; farge tilfeldig; sirkel tilfeldig 8 34; til midten; snu 26 }" }) },
    { t: "Et **vilkår** er «hvis … så …». Her venter programmet på deg. Trykk på bildet og kjør.", f: F.kodebilde({ start: "farge lyseblå; gjenta 8 { hopp 90; sirkel 20; til midten; snu 45 }; hvis berørt { til finger; farge rød; stjerne 60 }" }) },
    { t: "Lys kan også sys inn i stoff med **ledende tråd**. Batteriet er lite, og strømmen er svak. Pluss skal til pluss, og trådene må aldri berøre hverandre. Bruk aldri strøm fra veggen.", f: F.krets_tekstil({}) },
    { t: "Tenk på den som møter verket uten å kjenne deg. Hvordan skjønner de at de kan røre? Reagerer det raskt nok til at de forstår at det var **de** som gjorde det? Kan også en som ikke ser eller hører, være med?" },
    { t: "**Prøv selv (60 minutter):** Lag et verk som reagerer på noe mennesker gjør. Bruk blokkene over, et skolekort med sensor, eller bare papp og en gruppe der én spiller «maskinen» etter faste regler. Skriv reglene som «hvis … så …», høyst fem.\n\n**Slik vet du at det virker:** Be en som ikke kjenner verket, prøve i ett minutt uten hjelp. Personen skal kunne si hva som får det til å skje noe." }
  ],
  V: { Q: 4.2 }, X: [[1.6, 1, 5, kodQ], [1.1, 2, 5, feilKode], [.9, 3, 5, lagKode], [.9, 2, 5, nestQ], [.7, 1, 4, kretsQ], [1, 1, 4, hvisQ]],
  I: [{ b: "mikrokort", n: [1, 4], d: `1 # knapp # knappen # lar et menneske gi beskjed med fingeren
1 # lys # lysdiodene # viser svaret som mønster eller tekst
2 # sensor # sensoren # måler noe i omgivelsene
2 # hjerne # mikrokontrolleren # kjører programmet
2 # strom # strøminngangen # gir kortet energi
3 # pinner # en tilkobling # lar deg koble til ting utenfor kortet` }],
  T: `3 # Tegn et flytskjema for et verk som reagerer når noen kommer nær. # Det har en start|Det har minst ett spørsmål med ja og nei|En pil går tilbake, så verket fortsetter å lytte # Uten pilen tilbake ville verket bare reagere én gang. # # staaende`,
  Q: `1 # Hva betyr det at et verk er **interaktivt**? # Det svarer publikum. # Det er laget av flere kunstnere.|Det henger på flere museer samtidig.|Det er malt med levende farger. # Det skjer noe når publikum gjør noe. Uten dem er verket bare halvt ferdig. # Hva er forskjellen på en film og et spill?
1 # Hva gjør en **løkke** i et program? # gjentar noe flere ganger # sletter det siste som ble tegnet|velger en tilfeldig farge|stopper programmet når noen trykker # Med en løkke kan ti sirkler skrives med to linjer. # Tenk på hva du slipper å skrive ti ganger.
1 # Hva gjør en **sensor**? # måler noe i omgivelsene # lagrer bildene av publikum|gir verket en pen overflate|skriver programmet av seg selv # Den kan måle lys, lyd, varme, trykk eller avstand. # Hvilke sanser har du?
1 # Hva må til for at en sydd lampe skal lyse? # en hel vei rundt # et stoff i lys farge|to brytere etter hverandre|en tråd av ull mellom delene # Fra pluss, gjennom lyset og tilbake til minus. Er det et brudd noe sted, blir lyset borte. # Hva skjer om tråden ryker?
2 # Pennen skal tegne en likesidet **trekant**. Hvor mange grader snur den i hvert hjørne? # 120 # 60|90|180 # 360 : 3 = 120. Vinkelen inni hjørnet er 60 grader, men pennen må snu utvendig. # Hvor mye snur den til sammen på hele runden?
2 # Hva er vitsen med **tilfeldige tall** i et bilde laget med kode? # Hvert bilde blir ulikt. # Programmet blir helt umulig å forstå.|Bildet blir alltid finere enn det forrige.|Datamaskinen slipper å regne. # Du velger grensene, for eksempel størrelse mellom 10 og 40. Da er det både styring og overraskelse. # Hva bestemmer du, og hva bestemmer maskinen?
2 # Hva er et **vilkår** i et program? # noe som må være sant før en ting skjer # en liste over farger|navnet på den som har laget det|en feil som må rettes # «Hvis noen trykker, så tegn en stjerne.» Er det ikke sant, skjer det ikke. # Hvilket lite ord begynner setningen med?
2 # Hvorfor må pluss og minus i en sydd krets **ikke** berøre hverandre? # Da går strømmen utenom lyset. # Da blir lyset for sterkt for øynene.|Da endrer lyset farge.|Da blir stoffet mindre mykt. # Det er en kortslutning, og batteriet kan bli varmt. Vær ekstra nøye når stoffet brettes. # Hvilken vei er lettest for strømmen?
3 # Et verk skal lyse når noen kommer nær. Det lyser hele tiden, også i et tomt rom. Hva er mest sannsynlig? # Grensen for «nær» er satt for høyt. # Rommet er malt i feil farge.|Kortet har for mange lys.|Løkka gjentar for få ganger. # Er grensen 5 meter, regnes veggen som en person. Mål avstanden i et tomt rom, og sett grensen lavere. # Hva er det sensoren måler når ingen er der?
3 # Du endrer «gjenta 6» til «gjenta 12», men lar vinkelen stå på 60 grader. Hva skjer? # Figurene tegnes dobbelt. # Det blir en ring med tolv figurer.|Det blir en halv ring.|Programmet tegner ingenting. # Etter seks ganger er den helt rundt. Skal det bli tolv plasser, må vinkelen være 30 grader. # Hvor er pennen etter seks ganger?
3 # Publikum står foran verket, men ingen rører det. Hva er den **enkleste** forbedringen? # et tegn som inviterer # en raskere mikrokontroller|flere tilfeldige farger|et gjerde rundt verket # Vi har lært at kunst ikke skal røres. Et håndavtrykk, en pil eller et lite blaff av lys inviterer. # Hva har folk lært om museer?
3 # Verket svarer **fire sekunder** etter at noen har trykket. Hva er problemet? # Folk tror det er tilfeldig. # Lysene rekker å bli kalde.|Batteriet varer for lenge.|Programmet blir for langt å lese. # De skjønner ikke at det var de selv som gjorde det. Et svar innen et halvt sekund kjennes som et svar. Fire sekunder kjennes som en tilfeldighet. # Når slutter du å vente på en knapp?
3 # En løkke skal tegne et rutenett på 5 · 5 ruter. Hvordan bygges den enklest? # en løkke med 5 inni en løkke med 5 # en løkke med 10|to løkker med 25 etter hverandre|25 vilkår etter hverandre # Den indre lager en rad, og den ytre gjentar raden. # Hvordan ville du tegnet det for hånd?
4 # Et verk teller hvor mange som går forbi, og viser tallet stort. Et annet lar gulvet gynge litt for hvert skritt. Hva er den viktigste forskjellen i **opplevelse**? # Det første informerer, det andre kjennes i kroppen. # Det første er kunst, det andre er en maskin.|Det første er dyrt, det andre er gratis.|Det første bruker sensor, det andre gjør det ikke. # Begge måler skritt. Hva verket svarer med, avgjør om vi tenker eller føler. # Hva gjør de to med det de har målt?
4 # Hvem er **kunstneren** når bildet er laget av en kode med tilfeldige tall? # den som lagde reglene og valgte resultatet # ingen, for alt er tilfeldig|den som har laget skjermen|den som kommer først i rommet # Det er som å bygge et instrument og velge hva som spilles. Tilfeldigheten er et verktøy. # Hvem bestemte grensene for tilfeldigheten?
4 # Et verk bruker **kamera** for å følge publikum. Hva må den som lager det, tenke på? # Lagres bildene, og vet folk om det? # Har alle på seg fine klær?|Er kameraet dyrere enn skjermen?|Ser publikum rett inn i kameraet? # Bilder av folk er personopplysninger. Bruk helst en avstandssensor, som ikke vet hvem noen er, eller la være å lagre. # Hva kan sensoren vite om deg?
4 # Verket reagerer bare på **hånda høyt oppe**. Hvem stenges ute? # små barn og folk som sitter # folk med lange armer|folk som er kunstinteresserte|folk som kommer alene # Sett sensoren i en høyde alle når, eller lag to. Prøv verket sittende. # Hvem rekker ikke opp?
5 # Klassen skal lage et verk om **støy**. Hvilken idé bruker det interaktive best? # et rolig bilde som rives i stykker jo høyere publikum snakker # en plakat der det står at støy er farlig|en film om støy som starter når du trykker på en knapp|et maleri av en støyende gate # Publikum skaper selv det verket handler om. Knappen i filmen starter bare noe som er likt for alle. # Hvor betyr det noe hva publikum gjør?
5 # Et lysverk virker perfekt i klasserommet, men ikke i gymsalen. Hva bør du undersøke **først**? # hvor lyst det er i gymsalen # om gymsalen har et bedre gulv|om noen har byttet ut hele programmet|om publikum er for unge # Lyset i rommet er en del av systemet. Les av sensoren på stedet, og sett grensen etter det. # Hva er annerledes med rommet?
5 # Verket ditt gir alle et grønt smilefjes når de står rett og stille, og rød skjerm når de beveger seg. Noen blir provosert. Hva kan verket **handle om**? # hvem som bestemmer hva som er god oppførsel # hvor mange farger en skjerm kan vise|hvordan man bygger en sensor|hvorfor rødt og grønt er vakkert sammen # Når publikum kjenner at de blir vurdert, kan de begynne å tenke på andre steder der maskiner vurderer oss. # Hva føles det som å få rødt lys?`,
  P: `1 # En løkke sparer deg for å skrive det samme mange ganger. # En løkke gjør at programmet stopper.
1 # En knapp er en måte å gi beskjed til et program på. # Et program kan ikke merke at noen trykker.
2 # Pennen snur til sammen 360 grader rundt en lukket mangekant. # Pennen snur 360 grader i hvert hjørne av en mangekant.
2 # En lysdiode må settes riktig vei. # En lysdiode lyser uansett hvilken vei den står.
3 # Raskt svar gjør at publikum forstår verket. # Det spiller ingen rolle hvor fort verket svarer.
3 # En løkke kan ligge inni en annen løkke. # Et program kan bare ha én løkke.
4 # Kunstneren velger reglene for tilfeldigheten. # Når noe er tilfeldig, har ingen valgt noe.
4 # En avstandssensor trenger ikke vite hvem du er. # Alle sensorer tar bilde av folk.
5 # Omgivelsene kan påvirke hva en sensor måler. # En sensor måler likt i alle rom.
5 # Et verk kan være interaktivt uten strøm. # Et interaktivt verk må ha en skjerm.`,
  B: `1 # løkke # noe som gjentas
1 # sensor # del som måler noe i omgivelsene
1 # interaktiv # som svarer på det du gjør
2 # vilkår # «hvis … så …»
2 # lysdiode # liten lampe som slipper strøm én vei
2 # ledende tråd # tråd som strøm kan gå gjennom
3 # grenseverdi # tallet som avgjør når noe skal skje
3 # variabel # et navn som husker en verdi
3 # kortslutning # strømmen tar en snarvei utenom lyset
4 # generativ kunst # bilder laget av regler og tilfeldighet
4 # mikrokontroller # liten datamaskin på ett kretskort
5 # grensesnitt # det du ser og rører for å styre noe
5 # respons # svaret verket gir`,
  K: `1 # Hva skjer når noen trykker på et interaktivt verk? # noen trykker|sensoren merker det|programmet sjekker vilkåret|lyset tennes # # Fra mennesket, gjennom maskinen og tilbake.
2 # Hvordan syr du en lyskrets? # tegn kretsen på papir|merk pluss og minus på stoffet|sy fast delene med ledende tråd|klipp løse trådender|sett inn batteriet # # Når skal strømmen kobles til?
3 # Programmet virker ikke. Hva er en god rekkefølge? # beskriv hva som skjer, og hva du ventet|prøv én del om gangen|finn delen der det går galt|endre én ting|prøv på nytt # # Hvorfor bare én ting?
4 # Dere lager et verk til en utstilling. Hva er en god rekkefølge? # bestem hva publikum skal oppleve|velg hva verket skal merke|lag en prøve i papp|bygg og programmer|prøv det på en som ikke kjenner det # # Opplevelsen bestemmer teknikken.`,
  Y: `1 # Noe som gjentas, heter [løkke|vilkår]. «Hvis … så …» heter [vilkår|løkke]. #
2 # En sekskant krever at pennen snur [60|90] grader. En firkant krever [90|60] grader. #
3 # Pluss på batteriet skal til [pluss|minus] på lyset. Berører trådene hverandre, blir det [kortslutning|sterkere lys]. #
4 # En løkke på 4 med en løkke på 6 inni gir [24|10] figurer. Skal de stå i en ring, må hver få [15|36] grader. #
5 # Reagerer verket i et tomt rom, er grensen satt [for vidt|for trangt]. Da bør du [måle på stedet|bytte farge]. #`,
  S: [{ n: [1, 4], sp: "Merker, bestemmer eller svarer delen?", k: ["Merker", "Bestemmer", "Svarer"], hint: "Sans, hjerne eller kropp?", antall: 7, t: `0 # knapp
0 # mikrofon
0 # lyssensor
0 # avstandssensor
1 # program
1 # mikrokontroller
1 # vilkår
2 # høyttaler
2 # lysdiode
2 # motor
2 # skjerm` }],
  rask: `Snu i en firkant # 90 grader # 45 grader|60 grader|120 grader
Snu i en trekant # 120 grader # 60 grader|90 grader|30 grader
Snu i en sekskant # 60 grader # 90 grader|45 grader|72 grader
Snu i en åttekant # 45 grader # 80 grader|60 grader|90 grader
Ring med 12 figurer # 30 grader # 12 grader|36 grader|60 grader
Noe som gjentas # løkke # vilkår|sensor|variabel
Hvis … så … # vilkår # løkke|krets|vinkel
Måler omgivelsene # sensor # skjerm|motor|batteri
Slipper strøm én vei # lysdiode # knapp|tråd|batteri
5 ganger 6 figurer # 30 # 11|36|56
Snarvei for strømmen # kortslutning # bryter|løkke|sensor
Svarer på det du gjør # interaktiv # abstrakt|nøytral|symmetrisk`
});

/* ============================== 13. BILDEANALYSE OG REKLAME ============================== */
const DEKON = [["kampen", "Folk strekker hendene fram mot en åpning i veggen.", "Bildet kan handle om å være avhengig av andres vilje."], ["kampen", "Gata bak folkemengden er nesten tom.", "De fattige kan virke glemt av resten av byen."], ["livets_dans", "Tre kvinner har hvit, rød og svart kjole.", "Kvinnene kan være ulike tider i et liv."], ["livets_dans", "Månen lager en lys søyle i vannet.", "Månelyset kan gjøre stemningen drømmende eller ladet."], ["japansk_lykt", "En rund, oransje lykt lyser mot blå farger.", "Lykta kan gi en følelse av trygghet inne mens natten er ute."], ["manuel", "Tre katter følger med på en skjære i snor.", "Noe farlig kan være i ferd med å skje."], ["savio_gumppet", "En mann går med lange steg mot kanten av bildet.", "Mannen kan være på vei bort fra faren, eller inn i den."], ["syk_pike", "Rosen har mistet noen av bladene.", "Rosen kan minne om at livet er skjørt."], ["trett", "Kvinnen sitter med lukkede øyne og tung arm.", "Figuren kan si noe om hvor hardt noen måtte arbeide."], ["nattevakten", "En jente i lyse klær står blant mennene.", "Jenta kan virke som hun hører til i en annen fortelling."]];
const deQ = (r, n) => { const x = r.av(DEKON.filter(y => F.KUNST[y[0]])), d = r.sjanse(.5), an = DEKON.filter(y => y[0] === x[0] && y !== x); return { type: "valg", sp: d ? "Hvilken setning **beskriver** bare det vi ser (denotasjon)?" : "Hvilken setning er en **tolkning** (konnotasjon)?", fig: F.kunstverk(x[0], { maks: 300 }), svar: d ? x[1] : x[2], feil: d ? [x[2], "Bildet er det beste kunstneren har laget.", "Alle som ser bildet, føler det samme."] : [x[1], `Bildet er laget med teknikken ${F.KUNST[x[0]].teknikk}.`, `Bildet er fra ${F.KUNST[x[0]].ar}.`], losning: `**Denotasjon:** ${x[1]} **Konnotasjon:** ${x[2]} Tolkningen er ikke fasit, men den er bygd på noe vi kan peke på.`, hint: d ? "Hva kunne en maskin ha registrert, uten å mene noe?" : "Hvilken setning kan to personer være uenige om?" }; };
const VIRK9 = [["paris_regn", "Hvordan får maleren gata til å virke dyp?", "Folkene blir mye mindre innover.", ["Alle er malt like store.", "Bakgrunnen er helt svart.", "Husene er sett rett ovenfra."], "Størrelsesforskjell og linjer mot et forsvinningspunkt gir dybde. Samtidig er fjerne hus lysere og mer uklare."], ["danseklassen", "Hva gjør det store, tomme gulvet i bildet?", "Det leder blikket skrått inn i salen.", ["Det skjuler hvem som underviser.", "Det viser at bildet er uferdig.", "Det gjør alle danserne like viktige."], "Tomrommet er en form. Gulvbordene peker innover mot læreren og de som står og venter."], ["jernbanen", "Hva gjør gitteret bak de to med bildet?", "Det skiller dem fra det som skjer bak.", ["Det viser at de er på et zoologisk besøk.", "Det gjør himmelen mørkere.", "Det viser hvor kunstneren har skrevet navnet sitt."], "De loddrette stengene lager en flate mellom oss, de to og toget. Jenta ser inn, og kvinnen ser ut på oss."], ["manuel", "Hva er det sterkeste blikkfanget?", "den røde drakten mot grått", ["kattene i mørket", "det grå gulvet", "veggen bak gutten"], "Rødt mot grått er den største fargekontrasten i bildet. Når du har sett gutten, oppdager du kattene."], ["regnbro", "Hvordan er regnet vist?", "med tynne, rette streker", ["med store, runde dråper", "med hvite flekker på folk", "med bølger i luften"], "Strekene går skrått over hele bildet, og de bøyde kroppene viser hvor hardt det regner."], ["nattevakten", "Hvordan viser maleren hvem vi skal se på først?", "med lys på noen og skygge på andre", ["med navn over hver person", "med en ramme rundt hver person", "med at de viktigste er tegnet minst"], "De to foran og jenta er lyse. Mange andre står nesten i mørket."], ["hammershoi", "Hva skaper stillheten i bildet?", "få ting, dempede farger og ingen mennesker", ["mange mennesker i bevegelse", "sterke farger mot hverandre", "et ansikt som roper"], "Ingen er der, og ingenting skjer. Da begynner vi å legge merke til lyset."], ["melkepiken", "Hvor trekkes blikket i dette bildet?", "mot melken som renner", ["mot spikeren i veggen", "mot taket i rommet", "mot vinduet bak ryggen hennes"], "Hun ser ned på krukka, armene peker mot den, og melken er det eneste som beveger seg."]].filter(x => F.KUNST[x[0]]);
const virkQ = (r, n) => { const x = r.av(VIRK9); return { type: "valg", sp: x[1], fig: F.kunstverk(x[0], { maks: 320 }), svar: stor1(x[2]), feil: x[3].map(stor1), losning: x[4], hint: "Svaret kan pekes på i bildet." }; };
const AIDA9 = [["oppmerksomhet", ["en katt med solbriller fyller hele annonsen", "ordet STOPP i røde bokstaver", "et bilde som er snudd opp ned"]], ["interesse", ["«Visste du at de fleste sover for lite?»", "en kort historie om en som ikke fikk sove", "tre ting du ikke visste om puter"]], ["ønske", ["en person som våkner uthvilt i morgensol", "«Tenk deg en morgen uten hodepine»", "bilde av rommet slik det kunne ha vært"]], ["handling", ["«Bestill innen midnatt»", "en knapp der det står «Prøv gratis»", "en kode du kan skanne nå"]]];
const aidaQ = (r, n) => { const i = r.hel(0, 3), e = r.av(AIDA9[i][1]); return r.sjanse(.6) ? { type: "valg", sp: `En reklame for en seng bruker **${e}**. Hvilket steg i AIDA er dette?`, svar: stor1(AIDA9[i][0]), feil: AIDA9.filter((_, j) => j !== i).map(x => stor1(x[0])), losning: `AIDA: først **oppmerksomhet**, så **interesse**, så **ønske** og til slutt **handling**. Her er det ${AIDA9[i][0]}.`, hint: "Skal du stoppe, bli nysgjerrig, ville ha noe eller gjøre noe?" } : { type: "par", sp: "Reklame for en seng: Hvilket steg i AIDA passer?", par: AIDA9.map(x => [stor1(x[0]), r.av(x[1])]), losning: "Stegene følger en person fra «hva er det der?» til «jeg kjøper».", hint: "Hva skal mottakeren gjøre i hvert steg?" }; };
const RET9 = [["Huden er gjort glattere i et bilderedigeringsprogram.", 1, "Endring av hud skal merkes."], ["Modellen er gjort smalere med et filter.", 1, "Endring av kroppens fasong skal merkes."], ["En kvise er fjernet i redigeringen.", 1, "Også små endringer av huden skal merkes."], ["Musklene er gjort større i redigeringen.", 1, "Kroppens størrelse er endret."], ["Modellen hadde på seg sminke da bildet ble tatt.", 0, "Sminke før bildet er ikke redigering."], ["Bakgrunnen er byttet ut med en strand.", 0, "Bakgrunnen er ikke kropp."], ["Hele bildet er gjort litt lysere.", 0, "Vanlig justering av lys trenger ikke merkes."], ["Hårfargen er endret fra brun til rød.", 0, "Endret hårfarge er ett av unntakene."]];
const retQ = (r, n) => r.sjanse(.5) ? (() => { const v = r.trekk(RET9.filter(x => x[1]), 1)[0], u = r.trekk(RET9.filter(x => !x[1]), 3); return { type: "valg", sp: "Alle bildene er brukt i reklame. Hvilken endring må merkes med **«Retusjert person»**?", svar: v[0], feil: u.map(x => x[0]), losning: `${v[2]} Regelen gjelder kroppens fasong, størrelse og hud. Merket skal dekke rundt 7 % av bildet og stå øverst til venstre.`, hint: "Er det kroppen selv som er endret etter at bildet ble tatt?" }; })() : { type: "sorter", sp: "Må endringen merkes i en reklame?", kurver: ["Må merkes", "Trenger ikke merkes"], ting: r.bland([...r.trekk(RET9.filter(x => x[1]), 3), ...r.trekk(RET9.filter(x => !x[1]), 3)]).map(x => [x[0], x[1] ? 0 : 1]), losning: "Kroppens **fasong, størrelse og hud** er det regelen gjelder. Sminke, hårfarge, lys og bakgrunn er unntatt.", hint: "Handler det om kroppen, og ble det gjort etter at bildet ble tatt?" };
lag({
  id: "kh9-bildeanalyse", kap: "Bilder som virker", navn: "Bildeanalyse og reklame", ikon: "◎", om: "Skill det du ser fra det du tenker, og finn ut hvordan bilder prøver å påvirke deg.",
  forklar: () => [
    { t: "Se på bildet i et halvt minutt uten å mene noe. Hva er det faktisk **i** det? De fleste hopper rett til «trist» eller «fint». Da går de glipp av hvordan bildet får dem til å føle det.", f: F.kunstverk("kampen", { tittel: true, maks: 320 }) },
    { t: "En bildeanalyse har fire steg:\n1. **Beskriv** det du ser (denotasjon).\n2. **Undersøk virkemidlene:** utsnitt, vinkel, linjer, lys, farge.\n3. **Tolk** hva det kan bety (konnotasjon), og begrunn i steg 1 og 2.\n4. **Finn sammenhengen:** Hvem laget det, når, for hvem?" },
    { t: "Forskjellen på steg 1 og 3 er enkel å teste. Kan to personer være uenige? «Tre kvinner har kjoler i hvitt, rødt og svart» er en beskrivelse. «De er tre aldre i ett liv» er en tolkning.", f: F.kunstverk("livets_dans", { tittel: true, maks: 340 }) },
    { t: "Flere tolkninger kan være gode samtidig. Men ikke alle er like gode. En god tolkning kan **pekes på** i bildet. «Fordi hendene strekker seg, og gata bak er tom» er et argument. «Fordi jeg føler det sånn» er bare en start." },
    { t: "**Reklame** er betalt kommunikasjon som vil at du skal gjøre noe. Mange følger rekkefølgen **AIDA**:\n- oppmerksomhet (*attention*)\n- interesse (*interest*)\n- ønske (*desire*)\n- handling (*action*)\n\nReklame skal være lett å kjenne igjen som reklame, også når det er en influenser som snakker." },
    { t: "Er **kroppens fasong, størrelse eller hud** endret i en reklame, skal den ha merket «Retusjert person» øverst til venstre. Det har vært regelen siden 1. juli 2022. En kropp som er laget helt av KI, er foreløpig ikke omfattet. Et bilde uten merke er altså ikke nødvendigvis ekte." },
    { t: "Når du ser en reklame, spør:\n- Hvem har betalt?\n- Hva skal jeg føle?\n- Hva er **ikke** vist?\n- Hvem ser ut til å være målgruppen, og hvem mangler?" },
    { t: "**Prøv selv (45 minutter):** Velg en reklame fra en buss, et blad eller telefonen. Tegn en enkel skisse av den, og sett nummer på tre virkemidler. Skriv én setning om hvert: hva du ser, og hva det gjør. Lag så en **motreklame** for den samme varen, som forteller det reklamen ikke sa.\n\n**Slik vet du at det virker:** En annen skal kunne finne de tre virkemidlene i originalen bare ved å lese setningene dine." }
  ],
  X: [[1.5, 1, 4, deQ], [1.4, 1, 5, virkQ], [1, 2, 4, aidaQ], [1, 2, 5, retQ]],
  I: [{ b: "verk_livets_dans", n: [2, 4], sp: "Hva står spørsmålstegnet på i bildet?", d: `2 # maane # månen # speiler seg i vannet som en søyle
2 # hvit # kvinnen i hvitt # er ofte tolket som ung og forventningsfull
2 # rod # kvinnen i rødt # er midt i dansen
3 # svart # kvinnen i svart # står alene med foldede hender` }],
  T: `3 # Tegn en enkel skisse av et bilde du har sett i dag. Tegn piler som viser hvordan blikket går. # Hovedformene er med|Minst tre piler er nummerert|Det første stoppet er tydelig merket # Blikket starter ofte ved den største kontrasten, og følger så linjer og blikk. # # liggende
5 # Tegn en motreklame for energidrikk eller en annen vare. Bruk virkemidlene reklamen selv bruker. # Den likner på en reklame ved første blikk|Budskapet er snudd|Ingen ekte logo er tegnet av # Motreklame virker når vi først tror det er en vanlig reklame, og så oppdager vrien. # # staaende`,
  Q: `1 # Hva gjør du **først** i en bildeanalyse? # beskriver det du ser # forteller om du liker det|finner ut hva bildet kostet|skriver hva kunstneren følte # Beskrivelsen er grunnlaget for resten. # Hva kan alle være enige om?
1 # Hva er **reklame**? # betalt kommunikasjon som vil påvirke deg # alle bilder med tekst på|bilder som er tatt med telefon|kunst som henger ute # Den som har betalt, vil at du skal kjøpe, stemme, komme eller tro noe. # Hvem betaler, og hvorfor?
1 # Hva er **stoppeffekten** i en reklame? # det som får deg til å se en gang til # prisen nederst i hjørnet|det at reklamen blir tatt ned|den siste setningen i teksten # Det kan være et uventet bilde, en sterk farge eller et spørsmål. # Hva skjer med tommelen når du blar?
1 # Hva betyr **virkemiddel**? # et grep som er brukt for å få en virkning # et stoff som er blandet i malingen|en regel for hvor bilder kan henge|en feil i bildet # Farge, lys, vinkel og utsnitt er virkemidler. # Del ordet i to.
2 # Hva betyr **konnotasjon**? # det bildet får deg til å tenke på # det du faktisk kan se i bildet|størrelsen på bildet|navnet på den som er avbildet # En due er en fugl (denotasjon), men mange tenker på fred (konnotasjon). # Hva tenker du på når du ser et hjerte?
2 # Hvilket ord mangler? AIDA: oppmerksomhet, interesse, …, handling # ønske # pris|kunnskap|kvalitet # Først vil reklamen at du skal se, så at du skal bry deg, så at du skal ville ha. # Hva må du kjenne før du kjøper noe?
2 # Merket «Retusjert person» har stått på norsk reklame siden 2022. Hva forteller det? # at kroppen eller huden er endret # at bildet er tatt av en profesjonell fotograf|at personen har fått betalt|at bakgrunnen er byttet ut # Merket skal være godt synlig øverst til venstre. # Hva kan endres på en kropp i et program?
2 # En influenser viser fram en genser hun har fått betalt for å vise. Hva må være tydelig? # at det er reklame # hvor genseren er sydd|hvor mange følgere hun har|at hun bruker den hver dag # Reklame skal være lett å kjenne igjen, også når den ser ut som et tips fra en venn. # Hva har følgerne krav på å vite?
2 # Hvor går linjene fra de fleste hendene i dette bildet? # mot brødet # mot lykta|mot snøen på gata|mot vinduene over # Hender og blikk er noen av de sterkeste pilene et bilde kan ha. # Følg armene. # a:kampen
3 # «Bildet er fra 1886 og malt i pastell.» Hvilket steg i analysen hører setningen til? # beskrivelse og fakta # tolkning|vurdering|konnotasjon # Det kan slås opp og er likt for alle. Tolkningen begynner når du sier hva lyset betyr. # Kan to være uenige om det?
3 # Hvilken tolkning av bildet er **best begrunnet**? # Gutten kan være i fare, for kattene lurer bak ham. # Bildet er trist, for alle gamle bilder er triste.|Gutten het Manuel, og derfor er han redd.|Bildet er fint, fordi rødt er en fin farge. # Den peker på noe i bildet: tre katter som følger med fra mørket. Skjæra i snora kan vise at det gjelder den også. Du kan være uenig, men du kan kontrollere det. # Hvilken setning viser til noe du kan se? # a:manuel
3 # En reklame for sjokolade viser en person som lukker øynene og smiler. Ingen fakta om sjokoladen er med. Hva selges egentlig? # en følelse # en oppskrift|en ingrediens|en pakningsstørrelse # Vi kobler varen til ro og nytelse. Det er grunnen til at mange reklamer nesten ikke snakker om produktet. # Hva husker du etter å ha sett den?
3 # Hvorfor viser reklame for biler nesten alltid **tomme veier**? # Den kobler bilen til frihet. # Det er forbudt å filme andre biler.|Tomme veier gjør bilen billigere.|Andre biler ville vist at veien er bred. # I virkeligheten står mange i kø. Det som er utelatt, er også et valg. # Hva ville en bilkø fått deg til å tenke på?
3 # Hva er forskjellen på en **nyhet** og en **annonse** som er laget for å likne på en nyhet? # hvem som har betalt # hvor mange bilder den har|hvor lang teksten er|om den ligger på nett eller papir # Den som betaler for en annonse, bestemmer også hva som står der. Se etter ord som «annonse» eller «reklame» øverst. Er du i tvil, spør hvem som tjener på at du tror på det. # Hvem har bestemt hva som skal stå?
4 # Et bilde av en politiker er tatt nedenfra mot blå himmel. Et annet er tatt ovenfra i en rotete bakgård. Hva bør avisleseren tenke på? # at vinkel og sted også sier noe # at det første bildet er mest sant|at politikeren er blitt høyere|at bildene er tatt av samme fotograf # Ingen av bildene er løgn. Men redaksjonen valgte ett av dem. # Hvem velger bildet?
4 # Reklamen viser en familie i et stort hus der **alle likner hverandre** og ler. Hva er den mest nyttige kritikken? # Den viser én slags familie som om det var den vanlige. # Den burde hatt sterkere farger.|Den burde vist prisen på huset.|Familier ler ikke når de blir fotografert. # Når vi alltid ser den samme typen, blir andre usynlige. Spør hvem som mangler. # Hvem kjenner seg ikke igjen?
4 # Reglene om retusj gjelder **ikke** når hele personen er laget med KI (per 2026). Hva følger av det? # Et umerket bilde kan vise en kropp som ikke finnes. # Alle umerkede bilder er av ekte mennesker.|KI-bilder kan ikke brukes i reklame.|Merket er blitt tatt bort fra all reklame. # Regler henger etter teknikken. Derfor er spørsmålet «hvem har laget dette, og hvorfor?» nyttig uansett merke. # Hva gjelder merket for?
4 # To elever tolker samme bilde ulikt. Begge peker på ting i bildet. Hva er riktig å si? # Begge tolkningene kan være gode. # Den som leverte først, har rett.|Den ene må ha misforstått bildet.|Bildet er dårlig når det kan tolkes på to måter. # Mange av bildene vi kommer tilbake til, tåler flere lesninger. Men kravet om begrunnelse gjelder begge. # Må ett bilde ha ett svar?
5 # Du skal undersøke om reklame påvirker **deg**. Hva gir best svar? # skrive ned hva du får lyst på, og hva du så like før # spørre om du liker reklame|telle hvor mange reklamer som finnes|se på reklame bare når du har god tid # Vi merker sjelden påvirkningen selv. Et notat over noen dager viser mønstre som en mening ikke gjør. # Kan du stole på hukommelsen?
5 # En organisasjon mot tobakk bruker de samme virkemidlene som tobakksreklame brukte. Er det **propaganda**? # Det kommer an på hvor åpen og sann den er. # Nei, for formålet er godt.|Ja, for all reklame er propaganda.|Nei, for propaganda finnes bare i krig. # Propaganda er bevisst påvirkning med sterke virkemidler for bestemte meninger. Et godt formål er ikke nok til å slippe spørsmålene. # Gjør et godt mål alle midler greie?
5 # Klassen skal velge bilde til en artikkel om flyktninger. Hvilket spørsmål bør **avgjøre**? # Ville den som er avbildet, kjenne seg respektert? # Hvilket bilde får flest klikk?|Hvilket bilde passer best med fargene på siden?|Hvilket bilde er tatt med det beste kameraet? # Bilder av folk i nød kan skape medfølelse, men også gjøre dem til noe mindre enn hele mennesker. # Hvem er ikke i rommet når dere velger?
5 # Du lager en reklame for elevkantina. Du har ett bilde der maten ser fantastisk ut, fordi den er pyntet med ting som ikke selges. Hva gjør du? # tar et nytt bilde av den ekte maten # bruker det, for alle vet at reklame overdriver|skriver «kan avvike» med liten skrift|legger på et filter, så det ser mer naturlig ut # God reklame kan være sann. Lys, utsnitt og en fin tallerken hjelper mye uten at noen blir lurt. # Hva tenker kunden når maten kommer?`,
  P: `1 # En beskrivelse sier hva som er i bildet. # En beskrivelse sier om bildet er bra.
1 # Reklame kan være laget så den ser ut som noe annet. # Reklame har alltid en pris og en logo.
2 # Farger kan vekke ulike tanker hos ulike folk. # En farge betyr det samme for alle.
2 # Retusjert hud i reklame skal merkes. # Merket trengs bare når hele kroppen er endret.
3 # En tolkning bør begrunnes i det man ser. # Alle tolkninger er like gode, for kunst er smak.
3 # Det som mangler i et bilde, kan være viktig. # Man kan bare analysere det som er med i bildet.
4 # Et ekte foto kan gi et skjevt inntrykk. # Et foto viser alltid saken slik den er.
4 # To ulike tolkninger kan begge være gode. # Et bilde har én riktig tolkning.
5 # Et bilde uten retusjmerke kan vise en kropp laget med KI. # Uten merke kan du være sikker på at kroppen er ekte.
5 # Et godt formål fritar ikke for spørsmål. # Når saken er god, trenger man ikke være åpen om virkemidlene.`,
  B: `1 # motiv # det bildet forestiller
1 # målgruppe # de reklamen er laget for
1 # budskap # det avsenderen vil si
2 # denotasjon # det du faktisk ser
2 # konnotasjon # det du kommer til å tenke på
2 # retusjering # å endre et bilde etter at det er tatt
3 # symbol # noe som står for noe annet
3 # avsender # den som står bak bildet
3 # kontekst # sammenhengen bildet hører til
4 # stereotypi # forenklet forestilling om en hel gruppe
4 # skjult reklame # reklame som ikke sier at den er det
5 # propaganda # bevisst påvirkning for bestemte meninger, med sterke virkemidler
5 # motreklame # bilde som bruker reklamens språk mot reklamen`,
  K: `1 # Sett stegene i en bildeanalyse i rekkefølge. # beskriv det du ser|undersøk virkemidlene|tolk hva det kan bety|finn sammenhengen: hvem, når, hvorfor # # Begynn med det alle kan være enige om. Bakgrunnen kommer til slutt her.
2 # Sett AIDA i rekkefølge. # oppmerksomhet|interesse|ønske|handling # # Hva må skje før du kjøper?
3 # Du skal finne ut hvem som står bak et innlegg. Hva er en god rekkefølge? # se etter ord som «reklame»|sjekk hvem som har lagt det ut|finn ut hva de tjener på|sammenlikn med en annen kilde # # Begynn med det du kan se rett på bildet.
4 # Bygg et argument om et bilde. # bildet er tatt nedenfra|derfor fyller personen himmelen|det får henne til å virke mektig|det kan passe for en som vil bli valgt # # Observasjon, virkning, tolkning, sammenheng.`,
  Y: `1 # Det du ser, heter [denotasjon|konnotasjon]. Det du tenker på, heter [konnotasjon|denotasjon]. #
2 # AIDA: Først [oppmerksomhet|ønske], til slutt [handling|interesse]. #
3 # En reklame vil ofte selge en [følelse|oppskrift]. Derfor er det lurt å spørre hva som [mangler|er størst]. #
4 # «Retusjert person» gjelder kroppens [fasong, størrelse og hud|hårfarge og klær]. Merket skal stå øverst til [venstre|høyre]. #
5 # En tolkning blir sterk når du kan [peke på|føle] det i bildet. Flere tolkninger kan være gode [samtidig|bare i rekkefølge]. #`,
  S: [{ n: [2, 5], sp: "Beskrivelse, virkemiddel eller tolkning?", k: ["Beskrivelse", "Virkemiddel", "Tolkning"], hint: "Hva som er der, hvordan det er gjort, eller hva det kan bety?", antall: 6, t: `0 # en mann står på en bro
0 # det er tre trær i bakgrunnen
0 # hun holder et brev
1 # personen er fotografert nedenfra
1 # det er sterk kontrast mellom lys og mørke
1 # linjene leder mot døra
1 # utsnittet kutter hodet
2 # hun kan ha fått dårlige nyheter
2 # broen kan stå for et valg
2 # bildet kan handle om ensomhet` }],
  rask: `Det du faktisk ser # denotasjon # konnotasjon|propaganda|stereotypi
Det du tenker på # konnotasjon # denotasjon|retusj|avsender
Første A i AIDA # oppmerksomhet # ansvar|analyse|alder
Siste A i AIDA # handling # interesse|ønske|oppmerksomhet
D i AIDA # ønske # dato|detalj|design
De reklamen er for # målgruppe # avsender|kilde|motiv
Den som står bak # avsender # mottaker|målgruppe|kunde
Endring av bilde etterpå # retusj # utsnitt|motiv|vinkel
Retusjmerket kom # 2022 # 1995|2005|2015
Noe som står for noe annet # symbol # skisse|kontur|utsnitt
Forenklet bilde av gruppe # stereotypi # symmetri|silhuett|valør
Får deg til å stoppe # stoppeffekt # etterord|bakgrunn|fotnote`
});

}
