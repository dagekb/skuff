/* Skolen: kunst og håndverk, 10. trinn, del 2: bygg, sted, klær, kunst og samfunn
   Formatet står i OPPSKRIFT.md, og planen i plan/kunst-10.js. */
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
const tegne = (l, n, r) => { const x = r.av(nar(l, n)), steg = /^steg:/.test(x.forlegg || "") ? x.forlegg.slice(5) : ""; return { type: "tegnfelt", sp: x.sp, sjekk: x.sjekk, ...(steg ? { steg, forlegg: steg } : x.forlegg ? { forlegg: figur(x.forlegg) } : {}), ...(/^rute/.test(x.format || "") ? { rute: +x.format.slice(4) } : x.format ? { format: x.format } : {}), losning: x.los }; };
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
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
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
  return ferdighet({ fag: "kunst", trinn: 10, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Regneoppdrag: gale svar uten like, og avrunding
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.filter(x => x > 0).map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 9. ARKITEKTUR FOR FLERE ============================== */
const klubbplan = (o = {}) => F.plantegning({ rom: [{ x: 0, y: 0, b: 3, h: 5, navn: "Lager" }, { x: 3, y: 0, b: 4, h: 5, navn: "Kafé" }, { x: 7, y: 0, b: 3, h: 5, navn: "Øvingsrom" }, { x: 0, y: 5, b: 3, h: 3, navn: "Stillerom" }, { x: 3, y: 5, b: 4, h: 3, navn: "Gang" }, { x: 7, y: 5, b: 3, h: 3, navn: "Verksted" }], dor: [{ x: 5, y: 8, vei: "opp" }, { x: 5, y: 5, vei: "opp" }, { x: 3, y: 6.5, vei: "venstre" }, { x: 7, y: 6.5, vei: "hoyre" }, { x: 7, y: 2.5, vei: "hoyre" }, { x: 3, y: 2.5, vei: "venstre" }], vindu: [{ x: 5, y: 0, l: 2 }, { x: 8.5, y: 0, l: 1.5 }], alt: "Plan av en ungdomsklubb med seks rom", mal: "1:100", ...o });
const trangplan = (o = {}) => F.plantegning({ rom: [{ x: 0, y: 0, b: 4, h: 4, navn: "Bibliotek" }, { x: 4, y: 0, b: 4, h: 4, navn: "Lesesal" }, { x: 8, y: 0, b: 3, h: 4, navn: "Kontor" }], dor: [{ x: 2, y: 4, vei: "opp" }, { x: 4, y: 2, vei: "hoyre" }, { x: 8, y: 2, vei: "hoyre" }], vindu: [{ x: 2, y: 0, l: 2 }, { x: 6, y: 0, l: 2 }], alt: "Plan med tre rom på rekke", maalsett: false, ...o });
Object.assign(FIG, { klubb: () => klubbplan(), klubbspor: () => klubbplan({ maalsett: false }), rekkeplan: () => trangplan(), snitt10b: () => F.snitt({ b: 9, etasjer: 2, folk: true, alt: "Et snitt gjennom et bygg" }) });
const program10 = (r, n) => {
  const [bygg, l] = r.av([["en ungdomsklubb", [["kafé", [40, 50, 60]], ["øvingsrom", [15, 20, 25]], ["verksted", [30, 35, 40]], ["lager", [8, 10, 12]]]], ["et bydelshus", [["sal", [80, 90, 120]], ["kjøkken", [15, 20]], ["møterom", [20, 25, 30]], ["garderobe", [10, 12]]]], ["et lite bibliotek", [["boksal", [90, 110, 130]], ["leserom", [20, 25, 30]], ["kontor", [10, 12]], ["lager", [10, 15]]]]]), a = l.map(([x, y]) => [x, r.av(y)]), sum = a.reduce((s, x) => s + x[1], 0), p = r.av([20, 25, 30]), tot = Math.round(sum * (100 + p) / 100), fig = F.tabell([["Rom", "m²"], ...a.map(x => [stor1(x[0]), String(x[1])])]);
  if (n < 4) return { type: "tall", sp: `Dette er **romprogrammet** for ${bygg}. Hvor mange kvadratmeter er det til sammen?`, fig, svar: sum, enhet: "m²", losning: `${a.map(x => x[1]).join(" + ")} = **${sum} m²**. I tillegg trengs ganger, vegger og tekniske rom.`, hint: "Legg sammen alle rommene." };
  return { type: "tall", sp: `Dette er **romprogrammet** for ${bygg}. Ganger og vegger regnes som **${p} %** i tillegg. Hvor stort blir bygget? Rund av til hele kvadratmeter.`, fig, svar: tot, enhet: "m²", losning: `Rommene er ${sum} m². ${p} % av ${sum} er ${tall(runde(sum * p / 100, 2))}. ${sum} + ${tall(runde(sum * p / 100, 2))} = ${tall(runde(sum * (100 + p) / 100, 2))}, altså **${tot} m²**. Prosenten er et anslag man bruker tidlig.`, hint: "Finn summen først, og legg så til prosenten." };
};
const plass10 = (r, n) => { const b = r.hel(5, 10), h = r.hel(4, 8), p = r.av([1.5, 2, 2.5, 3]), m = Math.floor(b * h / p); return { type: "tall", sp: `Et rom er **${b} · ${h} m**. Gruppa har bestemt at hver person skal ha minst **${tall(p)} m²**. Hvor mange får plass?`, svar: m, enhet: "personer", losning: `Rommet er ${b} · ${h} = ${b * h} m². ${b * h} : ${tall(p)} ${b * h / p === m ? "=" : `≈ ${tall(runde(b * h / p, 1))}, og vi runder ned til`} **${m}**. For ekte bygg bestemmer også rømningsveiene hvor mange som kan være der.`, hint: "Finn arealet først. En halv person teller ikke." }; };
const solr10 = (r, n) => { const [rom, svar, gale, hv] = r.av([["et kjøkken der folk spiser frokost", "øst", ["vest", "nord", "nordvest"], "Sola står opp i øst, så morgenlyset kommer inn der."], ["en uteplass for sommerkvelder", "vest", ["øst", "nord", "nordøst"], "Om kvelden står sola i vest og nordvest."], ["et tegnerom som skal ha jevnt lys uten sterke skygger", "nord", ["sør", "vest", "sørvest"], "Fra nord kommer det himmellys, men lite direkte sol, så lyset endrer seg mindre."], ["et drivhus som skal få mest mulig sol", "sør", ["nord", "øst", "nordvest"], "Midt på dagen står sola i sør, og da er den høyest."]]); return { type: "valg", sp: `Hvilken **himmelretning** passer best for ${rom} i Norge?`, svar, feil: gale, losning: `${hv} Husk at naboer, trær og fjell også skygger.`, hint: "Hvor er sola morgen, midt på dagen og kveld?" }; };
lag({
  id: "kh10-arkitektur", kap: "Bygg, sted og klær", navn: "Arkitektur for flere", ikon: "m²", om: "Tegn et bygg eller et sted der ulike behov og interesser må veies mot hverandre.",
  forklar: () => [
    { t: "Arkitektur begynner med et **program**: hvem skal bruke stedet, til hva, når og hvor mange om gangen. Først når du vet det, kan du tegne rom. Et vakkert bygg som ikke passer til bruken, blir stående tomt." },
    { t: "Skriv romprogrammet som en tabell med rom, areal og krav. Legg så til plass for ganger, vegger og tekniske rom, gjerne 20–30 % i en tidlig skisse.", f: F.tabell([["Rom", "m²", "Krav"], ["Kafé", "50", "nær inngangen"], ["Øvingsrom", "20", "støyende"], ["Stillerom", "12", "skjermet"]]) },
    { t: "Tegn **bobler** før vegger. Rom som brukes sammen, ligger nær hverandre. Støyende og stille skilles, helst med et lager eller en gang imellom. Trekk streker for veiene folk går. Krysser mange veier samme punkt, blir det trangt.", f: klubbplan({ maalsett: false, mal: "" }) },
    { t: "Sjekk kroppen i planen:\n- dører med minst 0,86 m fri bredde i bygg for alle\n- plass til å snu en rullestol, en sirkel på 1,5 m\n- rampe med stigning høyst 1:15\n- brytere og håndtak mellom 0,8 og 1,2 m\n\nTegn sirkelen inn med passer i riktig målestokk. Får den ikke plass, må rommet endres." },
    { t: "Lys er et byggemateriale. Høye vinduer sender lyset lenger inn. Østlys passer til morgen, vestlys til kveld, og nordlys er jevnt. Snittet viser hvor langt inn lyset når.", f: F.snitt({ b: 9, etasjer: 2, folk: true }) },
    { t: "**Interesser** kan være uenige og alle ha gode grunner. Naboen vil ha ro, ungdommene vil ha åpent sent, og kommunen vil bruke lite penger. Skriv hva hver part trenger, ikke bare hva de ønsker. «Ro etter klokka 22» er lettere å løse enn «ingen klubb»." },
    { t: "Vis alltid **to alternativer** og hva hvert av dem koster noen. Da blir samtalen om valgene, ikke om deg. I Norge har kommunen et særlig ansvar for at barn og unge får være med når steder planlegges." },
    { t: "**Prøv selv (60 minutter):** Du trenger rutepapir, linjal og passer. Tegn en ungdomsklubb på høyst 100 m² i 1:100, der én cm er én meter. Den skal ha minst fire rom, ett stille og ett støyende. Tegn med en annen farge veien for en som bruker rullestol.\n\n**Slik vet du at det virker:** Sirkelen på 1,5 cm får plass i alle rom, og en annen kan peke ut det stille rommet uten å spørre." }
  ],
  X: [[1.4, 2, 5, program10], [1, 1, 4, plass10], [.9, 1, 4, solr10]],
  T: `1 # Tegn et boblediagram for et lite bibliotek: inngang, boksal, stillerom, toalett og barnekrok. # Hver boble har navn|Rom som brukes sammen, ligger nær hverandre|Stillerommet ligger lengst fra barnekroken # Størrelsen på boblene viser omtrent hvor stort rommet er.
3 # Tegn planen av en ungdomsklubb på 8 · 10 m. En rute er **1 · 1 m**. # Alle rom har dør|Stille og støyende rom ligger ikke vegg i vegg|En sirkel på 1,5 m får plass innenfor hver dør # Tegn først veien fra inngangen, og så rommene rundt. # # rute12
5 # Tegn to forslag til den samme lille tomta: ett der naboene får det de trenger, og ett der brukerne får det de trenger. # Tomta er like stor på begge|Hvert forslag har en setning om hvem som taper på det|Minst én ting er likt i begge # Det som er likt i begge, er ofte stedet å begynne. # # liggende`,
  Q: `1 # Hva er et **romprogram**? # en liste over rom, størrelser og krav # en plan for når rommene skal vaskes|et tegneprogram på datamaskinen|en oversikt over hvem som eier bygget # Det lages før du tegner, så alle er enige om hva bygget må ha. # Hva må du vite før du tegner vegger?
1 # Hvor bør **stillerommet** ligge? # lengst fra øvingsrommet # vegg i vegg med kafeen|rett innenfor inngangen|under dansegulvet # Lyd går gjennom vegger. Avstand og rom imellom demper. # Hvor kommer lyden fra?
1 # Hva viser **planen** av en ungdomsklubb **ikke**? # hvor høyt det er under taket # hvor dørene er|hvor store rommene er|hvilke rom som ligger ved siden av hverandre # Høyder ser du i et snitt. # Hva kan du ikke se når du ser rett ned? # klubb
1 # Hvorfor tegner man **bobler** før vegger? # Det er raskt å flytte dem. # Bygget skal bestå av runde rom når det er ferdig.|Bobler er lettere å måle.|Vegger kan ikke tegnes for hånd. # Du prøver sammenhengen mellom rommene før du bestemmer formen. # Hva er lett å endre?
1 # Hvem bør få si noe om et nytt bydelshus? # de som skal bruke det, og naboene # bare arkitekten, siden hun kan faget|bare de som betaler for det|bare de som er enige med hverandre # Ulike folk ser ulike problemer. # Hvem merker det når bygget står der?
2 # I denne planen må du gå **gjennom lesesalen** for å komme til kontoret. Hva er problemet? # De som leser, blir forstyrret. # Kontoret får for mye lys.|Lesesalen har for mange vinduer.|Bygget har for få rom. # En gang langs veggen kunne gitt hvert rom sin egen dør. # Hva hører du når noen går forbi? # rekkeplan
2 # Hva betyr **sambruk**? # Flere bruker samme rom til ulike tider. # Alle rommene har samme størrelse.|To hus har samme arkitekt.|Alle må gjøre det samme samtidig. # En gymsal kan være konsertsal om kvelden. Det sparer areal, men krever lagerplass og avtaler. # Hva kan brukes både dag og kveld?
2 # Et rom er 2,4 m høyt og 8 m dypt, med vindu bare i den ene enden. Hvordan blir lyset? # mørkt innerst # like lyst overalt|lysest innerst|for lyst til å lese noe sted # Lyset når bare et stykke inn. Høyere vinduer, overlys eller vindu på to sider hjelper. # Hvor langt fra vinduet er den innerste veggen?
2 # Hvor bør **inngangen** til et bygg for alle ligge? # der man ser den fra gata uten å gå trapper # på baksiden, der det er mest ro|der bygget er høyest over bakken|der det koster minst å sette inn en dør # Hovedinngangen skal kunne brukes av alle. # Hvor leter du når du kommer for første gang?
2 # Planen har rom på til sammen 100 m². Hvorfor må bygget bli **større** enn det? # Ganger og vegger tar også plass. # Kvadratmeter blir færre når det regner.|Tak regnes som et eget gulv.|Møbler er ikke lov før man har 120 m². # Regn med 20–30 % ekstra i en tidlig skisse. # Hva er det mellom rommene?
3 # Naboen vil ha ro. Ungdommene vil ha åpent til 23. Hva er det **nyttigste** spørsmålet til naboen? # Hva er det du hører, og når? # Hvorfor liker du ikke ungdom?|Kan du ikke flytte et annet sted?|Vet du at vi er flere enn deg? # Kanskje er det døra mot gata og ikke musikken. Da kan inngangen flyttes. # Hvordan finner du det egentlige problemet?
3 # En vegg kan skyves til side så to rom blir ett. Hva er den vanligste **ulempen**? # Den stopper lyd dårligere enn en fast vegg. # Den gjør rommet lavere under taket.|Den kan bare åpnes om sommeren.|Den gjør at rommet mister et vindu. # Fleksible løsninger er gode når rommene ikke må være stille samtidig. # Hva slipper gjennom sprekkene?
3 # Hvorfor bør toaletter, kjøkken og vaskerom ofte ligge **nær hverandre**? # Da blir rørene korte. # Da slipper man vinduer i hele bygget.|Da trenger man bare én dør.|Da blir maten varmere. # Korte rør koster mindre, og lekkasjer er lettere å finne. # Hva må fram til alle tre?
3 # En **rampe** på 1:15 skal opp 60 cm. Den blir 9 m lang. Hvordan kan den få plass på en liten tomt? # brettes i to med et flatt felt der den snur # gjøres dobbelt så bratt på midten|erstattes med en trapp med lave trinn|legges inne i et rom uten dør # Det flate feltet gir plass til å snu og hvile. Et annet svar kan være å senke inngangen. # Kan en lang ting gjøres kortere uten å bli brattere?
3 # Du møter en kunde som vil ha «**et stort vindu mot vest**» i et leserom. Hva bør du si fra om? # Kveldssola kan blende og varme opp rommet. # Mot vest er det alltid mørkt.|Store vinduer er ikke lov i leserom.|Sola skinner bare i øst om sommeren. # Utvendig skjerming, et tre eller et smalere vindu kan gi utsikt uten blending. # Hvor står sola om ettermiddagen?
4 # To grupper har tegnet hvert sitt forslag. A har **størst kafé**, og B har **kortest vei for alle**. Hvordan bør dere velge? # etter kravene dere skrev ned først # etter hvilken tegning som er penest farget|etter hvem som roper høyest|etter hvilket forslag som kom først # Kravene gjør at valget kan forklares til den som tapte. # Hva var alle enige om i starten?
4 # Skolen vil ha en ny **uteplass**. Elevene får velge farge på benkene etter at alt er tegnet. Hva er feil med den medvirkningen? # De spørres når det viktigste er bestemt. # Farger er for vanskelig å velge.|Benker skal ikke ha farge ute.|Elever har ikke lov til å mene noe. # Ekte medvirkning kommer så tidlig at svaret kan endre noe. # Hva kunne de vært med på å bestemme?
4 # Et bygg har fått pris, men brukerne tetter vinduene med papp. Hva forteller **pappen**? # Lyset eller innsynet er ikke løst. # Brukerne forstår seg ikke på arkitektur.|Vinduene er satt inn opp ned.|Bygget har fått prisen for tidlig. # Folk endrer bygg som ikke passer dem. Slike spor er gode opplysninger til neste gang. # Hva prøver de å få til?
4 # Du kan legge kaféen **mot gata** eller **mot hagen**. Hva er det beste argumentet for gata? # Folk ser at det er liv og tør å gå inn. # Det blir helt stille ved bordene.|Da trenger man ikke noen inngang.|Da får kaféen alltid morgensol. # Mot hagen er det roligere. Valget avhenger av hvem dere vil nå. # Hva vet de som går forbi?
4 # Kravet er 1,5 m snusirkel. På papiret i **1:50** får sirkelen akkurat plass, men døra slår inn i den. Hva er riktig? # Døra må flyttes eller slå andre veien. # Det er greit, siden sirkelen får plass.|Sirkelen kan tegnes mindre i 1:50.|Rommet er godkjent når døra er lukket. # Tegn alltid døra i åpen stilling, for da ser du hva som kolliderer. # Hva skjer når noen skal inn?
5 # Kommunen har råd til **ett** bygg til kor, skatere og eldretreff. Hva er det beste første steget? # kartlegge når og hvordan hver gruppe bruker rom # tegne tre like store rom|la den største gruppa bestemme|bygge til koret, siden de var først # Bruken kan passe sammen i tid, selv om den ikke passer sammen i samme øyeblikk. # Må alle være der samtidig?
5 # «Bygget er **universelt utformet**, for det oppfyller alle målene i forskriften.» Hva er den beste innvendingen? # Målene er et minstekrav, ikke en test med brukere. # Forskriften gjelder bare for hus av tre.|Universell utforming handler bare om farger.|Målene gjelder bare utenfor huset. # Tunge dører, gjenklang og dårlig skilting kan stenge folk ute selv om målene er riktige. # Hvem har prøvd det?
5 # Et gammelt posthus kan **rives** eller bli ungdomsklubb. Rommene er litt for små. Hva bør veie tungt for å beholde det? # Materialene er alt laget, og stedet er kjent. # Gamle bygg har alltid best planløsning.|Da slipper man å spørre noen.|Små rom er alltid koseligst. # Ombruk sparer utslipp og historie, men koster tilpasning. Skriv begge deler i vurderingen. # Hva går tapt når det rives?
5 # Du har tegnet et sted der **alle** er fornøyd på papiret. Hva bør du gjøre før du stoler på det? # vise det til noen som er kritisk til planen # gi det et navn og trykke det på en plakat|tegne det en gang til med tykkere strek|be de samme personene stemme en gang til # Enighet kan bety at noen ikke er spurt, eller at tegningen er vanskelig å lese. # Hvem har ikke sagt noe?`,
  P: `1 # Programmet kommer før tegningen. # Romprogrammet lages når bygget er ferdig.
1 # Støyende og stille rom bør skilles. # Det spiller ingen rolle hvilke rom som er naboer.
2 # Ganger og vegger må regnes med i arealet. # Summen av rommene er det samme som størrelsen på bygget.
2 # Hovedinngangen skal kunne brukes av alle. # En rampe på baksiden er like bra som en god hovedinngang.
3 # Uenighet kan skyldes ulike behov som begge er rimelige. # Når to er uenige, har alltid én av dem misforstått.
3 # Høye vinduer sender lyset lenger inn. # Lyset når like langt inn uansett hvor vinduet sitter.
4 # Medvirkning må komme mens planen kan endres. # Det er medvirkning når folk får se den ferdige tegningen.
4 # Et alternativ til gjør det lettere å diskutere valgene. # Viser du to forslag, virker du usikker.
5 # Mål i forskriften er et minstekrav. # Er målene oppfylt, fungerer bygget for alle.
5 # Spor etter bruk viser hva som mangler. # Når brukere endrer et bygg, er det alltid brukerne som tar feil.`,
  B: `1 # romprogram # liste over rom, størrelser og krav
1 # plantegning # tegning av rommene sett ovenfra
1 # areal # hvor stor en flate er, målt i kvadratmeter
2 # sambruk # at flere bruker samme rom til ulike tider
2 # boblediagram # skisse som viser hvilke rom som hører sammen
2 # dagslys # lys fra himmelen og sola gjennom vinduer
3 # interessekonflikt # når parter vil ha ulike ting på samme sted
3 # sone # del av et sted med samme slags bruk
3 # skjerming # noe som stenger for sol, innsyn eller lyd
4 # medvirkning # at de det gjelder, får påvirke planen
4 # minstekrav # det dårligste som er lov, ikke det beste
5 # transformasjon # å gi et gammelt bygg ny bruk
5 # fleksibilitet # at rommet kan brukes på flere måter over tid`,
  K: `1 # Sett arbeidet med et bygg i rekkefølge. # finn ut hvem som skal bruke det|skriv romprogrammet|tegn bobler|tegn planen i målestokk|bygg en modell # # Når trenger du arealene?
2 # Du skal sjekke om planen virker for en i rullestol. Sett sjekken i rekkefølge. # veien fram til døra|bredden på døra|plass til å snu innenfor|veien videre til toalettet # Bryter ett ledd, stopper hele turen. # Gå turen i hodet, steg for steg.
4 # Naboer og ungdom er uenige om et nytt sted. Hva er en god rekkefølge? # la begge fortelle hva de trenger|skriv behovene ned så begge er enige i ordene|lag to forslag|vis hva hvert forslag koster hver av partene|velg etter behovene som er skrevet # # Hva må være klart før dere tegner?`,
  Y: `1 # Høyder ser du i et [snitt|plan]. Rommene ovenfra ser du i en [plan|fasade]. #
2 # Når koret og skaterne bruker samme sal til ulike tider, heter det [sambruk|sone]. #
3 # I Norge gir vinduer mot [øst|vest] morgensol og mot [vest|øst] kveldssol. #
4 # Medvirkning må komme [tidlig|til slutt], mens planen fortsatt kan [endres|males]. #
5 # Et krav i forskriften er et [minstekrav|ønskemål]. Derfor må løsningen også [prøves av brukere|få en pris]. #`,
  S: [{ n: [1, 4], sp: "Hører dette til en stille eller en støyende sone?", k: ["Stille", "Støyende"], hint: "Hva skjer hvis noen ved siden av spiller trommer?", t: `0 # leserom
0 # samtalerom
0 # hvilerom
0 # rom for lekser
0 # helsesykepleierens kontor
1 # kafé
1 # øvingsrom for band
1 # verksted med sag
1 # danseområde
1 # bordtennis` }, { n: [3, 5], sp: "Er dette et behov eller et ferdig løsningsforslag?", k: ["Behov", "Løsning"], hint: "Kan det løses på flere måter? Da er det et behov.", t: `0 # Vi må kunne snakke uten å bli hørt.
0 # Naboene må få sove etter klokka 22.
0 # Alle må finne inngangen selv.
0 # Kaffen må kunne serveres uten å gå i trapp.
0 # Vi trenger et sted å være når det regner.
1 # Vi vil ha en glassvegg.
1 # Bygg en mur mot nabohagen.
1 # Sett en sofa i gangen.
1 # Legg inngangen mot sør.
1 # Kjøp fem runde bord.` }],
  rask: `Liste over rom og krav # romprogram # snitt|fasade|skala
Sola om morgenen # øst # vest|nord|sørvest
Sola om kvelden # vest # øst|sør|nordøst
Jevnt himmellys fra # nord # sør|vest|sørvest
8 · 5 m # 40 m² # 13 m²|26 m²|45 m²
3 m² per person, 60 m² # 20 personer # 180 personer|57 personer|30 personer
Takhøyder ser du i # snittet # planen|kartet|fasaden
Flere bruker samme rom # sambruk # fredning|høring|ombruk
100 m² + 25 % # 125 m² # 120 m²|150 m²|102,5 m²
Snusirkel til rullestol # 1,5 m # 0,9 m|0,5 m|3 m
Dør, fri bredde minst # 0,86 m # 0,5 m|1,5 m|0,3 m
Gi gammelt bygg ny bruk # transformasjon # høring|riving|kopi`
});

/* ============================== 10. HUS SOM TÅLER VÆRET ============================== */
const takvann10 = (r, n) => { const a = r.av([40, 60, 80, 100, 120, 150]), mm = r.av([5, 10, 15, 20, 30, 40]); return n < 4 ? { type: "tall", sp: `Det faller **${mm} mm** regn på et tak som dekker **${a} m²**. Hvor mange liter vann er det? 1 mm regn på 1 m² er 1 liter.`, svar: a * mm, enhet: "liter", losning: `${a} · ${mm} = **${tall(a * mm)} liter**. Vannet må ledes bort fra veggen, eller samles og brukes.`, hint: "Hvor mange liter faller det på én kvadratmeter?" } : (() => { const t = r.av([200, 250, 500, 1000]), k = Math.ceil(a * mm / t); return { type: "tall", sp: `Et tak på **${a} m²** får **${mm} mm** regn. Hvor mange tønner på **${tall(t)} liter** trengs for å samle alt vannet? 1 mm regn på 1 m² er 1 liter.`, svar: k, enhet: k === 1 ? "tønne" : "tønner", losning: `${a} · ${mm} = ${tall(a * mm)} liter. ${tall(a * mm)} : ${tall(t)} = ${tall(runde(a * mm / t, 2))}, så det trengs **${k}**.`, hint: "Finn antall liter først, og rund opp." }; })(); };
const fall10 = (r, n) => { const l = r.av([2, 3, 4, 6, 8, 10]), k = r.av([20, 40, 50]); return { type: "tall", sp: `Et uterom skal ha **fall** bort fra veggen på **1:${k}**. Plassen er **${l} m** bred. Hvor mange centimeter lavere ligger ytterkanten?`, svar: runde(l * 100 / k, 1), enhet: "cm", losning: `${l} m = ${l * 100} cm. ${l * 100} : ${k} = **${tall(runde(l * 100 / k, 1))} cm**. Vannet renner da vekk fra huset i stedet for inn mot det.`, hint: "1:" + k + " betyr 1 cm ned for hver " + k + " cm bortover." }; };
const co2x = (r, n) => { const a = r.av([50, 80, 100, 120, 200]), [m1, k1, m2, k2] = r.av([["vegg A", 60, "vegg B", 35], ["vegg A", 48, "vegg B", 30], ["vegg A", 70, "vegg B", 45], ["vegg A", 55, "vegg B", 40]]); return { type: "tall", sp: `I et tenkt regnskap gir **${m1}** et utslipp på **${k1} kg** per m² og **${m2}** **${k2} kg** per m². Bygget har **${a} m²** vegg. Hvor mange kilo mindre blir utslippet med ${m2}?`, svar: a * (k1 - k2), enhet: "kg", losning: `${k1} − ${k2} = ${k1 - k2} kg per m². ${a} · ${k1 - k2} = **${tall(a * (k1 - k2))} kg**. Tallene er laget til oppgaven. I et ekte klimagassregnskap må man også ha med transport, levetid og energien huset bruker.`, hint: "Finn forskjellen per kvadratmeter først." }; };
const avstiv10 = (r, n) => { const k = r.av([4, 5, 6, 7, 8, 9]), ok = f => ({ uten: 1.8, med: .1, kryss: .06 })[f] * k; return { type: "sim", sp: `Vinden dytter på en bygning uten vegger med kraften **${k}**. Velg en ramme som blir **mindre enn 1 cm skjev**.`, sim: "fagverk", start: { form: "uten", kraft: k }, vis: ["form"], maal: { skjevhet: [0, .99] }, riktige: { form: "med", kraft: k }, losning: `Uten skråstiver blir rammen ${tall(runde(ok("uten"), 1))} cm skjev. En firkant kan skyves, men en trekant holder formen. En skråstiver, et kryss eller en tett plate gjør veggen stiv.`, hint: "Hvilken form kan ikke skyves skjev?" }; };
lag({
  id: "kh10-klimabygg", kap: "Bygg, sted og klær", navn: "Hus som tåler været", ikon: "+20°", om: "Vann, vind, varme og utslipp: hvordan et hus holder vær og kulde ute, og hvor store utslipp det gir.",
  forklar: () => [
    { t: "Et hus har fire oppgaver mot naturen: holde **vannet** ute, stoppe **vinden**, holde på **varmen** og stå **stødig**. Klimaet endrer seg, og mange steder i Norge må husene tåle mer og kraftigere regn enn de ble bygd for." },
    { t: "En moderne trevegg har ett lag til hver oppgave. Ytterst tar **kledningen** regn og sol. Bak den går luft, så treet tørker. **Vindsperra** stopper vinden, **isolasjonen** holder på varmen, og **dampsperra** på den varme siden stopper fuktig romluft.", f: F.innside("vegg", { navn: true }) },
    { t: "Det farligste for trehus er fukt som ikke slipper ut. Derfor er rekkefølgen viktig: tett mot damp **innerst**, åpent for damp **ytterst**. Snur du dem, blir vannet stengt inne i veggen, og treet kan råtne uten at noen ser det." },
    { t: "Vann skal ledes bort med **form**:\n- takutstikk, så veggen blir tørrere\n- fall bort fra huset, for eksempel 1:50\n- vannbrett under vinduene, med en kant der dråpen slipper\n- avstand mellom treet og bakken\n\nFormen virker i hundre år. Tetningsmassen må byttes.", f: F.fasade({ b: 8, tak: "sal", vinduer: 2 }) },
    { t: "Vinden prøver å skyve huset skjevt og løfte taket. En ramme av fire stokker gir etter. Med en **skråstiver** eller en tett plate blir den stiv. Taket må også festes ned, ikke bare legges på.", f: F.sim("fagverk", { form: "kryss", kraft: 6 }) },
    { t: "Utslippene kommer fra **materialene**, **byggingen** og **energien** huset bruker i alle årene etterpå. Nye boligblokker og yrkesbygg skal derfor ha et **klimagassregnskap**, og fra 2027 kommer det også grenser for utslipp fra materialene. Å bruke et bygg eller en bjelke om igjen er ofte et godt grep." },
    { t: "Gamle løsninger er ikke alltid utdaterte. Gammen er lun fordi jorda isolerer. Torvtaket holder igjen regn. Stavkirkene står fordi treverket er løftet opp fra bakken og kan tørke. Spør alltid hva formen løser.", f: rad([[F.bygg("gamme", { b: 150 }), "gamme"], [F.bygg("fjellhytte", { b: 150 }), "fjellhytte"]], 150) },
    { t: "**Prøv selv (45 minutter):** Lag to like små hus av papp, ett med takutstikk på 3 cm og ett uten. Mal veggene med vannløselig farge. Hell like mye vann over begge med en dusjflaske, ute eller i en balje.\n\n**Slik vet du at det virker:** Du ser på fargen hvor vannet har rent, og kan måle hvor langt ned veggen er tørr på det ene huset." }
  ],
  I: [{ b: "snitt_vegg", n: [1, 5], sp: "Hva heter laget med spørsmålstegnet?", d: `1 # kledning # kledningen # Trepanel ytterst som tar imot regn, sol og vind
1 # iso # isolasjonen # Mange små luftlommer som gjør at varmen slipper sakte ut
2 # luft # lufta bak panelet # En spalte der fukt kan tørke ut
2 # vind # vindsperra # Stopper vinden, men slipper damp ut
3 # damp # dampsperra # Hindrer fuktig romluft i å komme inn i veggen
3 # stender # stenderen # Loddrett planke som bærer vekten ovenfra
4 # plate # den innvendige plata # Flaten du ser og maler fra rommet` }],
  X: [[1.3, 1, 5, takvann10], [1, 2, 5, fall10], [.8, 4, 5, co2x], [.8, 2, 4, avstiv10]],
  T: `2 # Tegn et snitt av et vindu i en vegg i regnvær. Vis med piler hvor vannet renner. # Vannbrettet heller utover|Dråpen slipper før den når veggen|Pilene viser hele veien ned # Vannet følger undersiden hvis det ikke møter en kant. Et spor under brettet får dråpen til å slippe.
4 # Tegn en liten hytte for et sted med mye vind og snø. Skriv tre valg ved siden av. # Taket passer til snø eller vind|Inngangen er skjermet|Tre valg er forklart # Bratte tak slipper snøen, og lave former gir vinden mindre å ta i. # # liggende`,
  Q: `1 # Hva skal **isolasjonen** i en vegg gjøre? # holde på varmen # bære taket|stoppe lynet|gi veggen farge # Den er full av luft som står stille, og den leder varme dårlig. # Hva har en ullgenser til felles med veggen?
1 # Hvorfor har mange hus **takutstikk**? # så veggen får mindre regn på seg # så huset ser høyere ut|så snøen blir liggende|så naboen ikke ser inn # Tørr kledning varer lenger. # Hvor havner vannet som renner av taket?
1 # Hva er den **største** fienden til et trehus? # fukt som ikke tørker # sollys om vinteren|stille vær|kaldt innelys # Vått tre kan råtne. Tre som får tørke, kan stå i hundrevis av år. # Hva må til for at sopp skal vokse?
1 # Hvilken vei bør bakken helle rundt et hus? # bort fra veggen # inn mot veggen|mot inngangsdøra|den bør alltid være helt flat # Da renner regn og smeltevann vekk. # Hvor vil du ha vannet?
1 # Hva er et **torvtak** bra til når det regner mye? # holde igjen en del av vannet # gjøre taket helt lett|varme opp regnet|sende vannet rett inn i røret # Jorda suger opp vann og slipper det sakte. # Hva gjør jord med vann? # g:jordhus
2 # Hvilken vei ligger **dampsperra** i en vanlig, norsk yttervegg? # på den varme siden, innenfor isolasjonen # ytterst, utenpå kledningen|i midten av luftespalten|bare rundt vinduene # Romluft er fuktig. Den må stoppes før den når det kalde laget og blir til vann. # Hvor er lufta varm og fuktig?
2 # Hvorfor er det **luft bak kledningen**? # så treet kan tørke # så veggen blir lettere å male|så lyden blir sterkere|så musene får et sted å bo # Litt regn kommer alltid bak panelet. Med luft tørker det ut. # Hva skjer med vått tre som ligger tett inntil noe?
2 # Et hus med **flatt tak** får dam midt på. Hva er årsaken? # Fallet mot sluket er for lite, eller sluket er tett. # Taket er for varmt.|Taket har for mange hjørner.|Vannet er for tungt til å renne. # Flate tak skal ha litt fall. Rens sluket for løv om høsten. # Hvor skulle vannet ha rent?
2 # Hva kan et **grønt tak** med planter gi en by? # mindre vann i avløpet når det regner mye # høyere hus uten sterkere vegger|flere parkeringsplasser på gateplan|lys i gatene om natta # Plantene og jorda holder igjen vann. Bygget må tåle vekten. # Hvor går vannet når alle tak er tette?
2 # Hvorfor kjennes et rom kaldt nær et **gammelt vindu**, selv når ovnen er på? # Glasset er kaldt, og kald luft synker ned foran det. # Glass lager kulde av seg selv.|Ovnen virker bare på vegger.|Lyset fra vinduet er kaldt. # Kroppen mister også varme mot den kalde flaten. Tett først sprekkene. Det koster lite. # Hva skjer med luft som blir avkjølt?
3 # Etter en oppussing er veggen blitt **tett både ute og inne**. Hva er faren? # Fukt som er kommet inn, blir stengt inne. # Huset blir for lett og kan blåse bort.|Veggen blir for tykk til vinduene.|Isolasjonen blir for varm og smelter. # En vegg må kunne tørke mot minst én side. # Hvor skal fukten ta veien?
3 # Hva er en **kuldebro**? # et sted der varme slipper lett gjennom veggen # en bru som blir glatt om vinteren|et rør med kaldt vann under gulvet|en vegg mellom to kalde rom # En stålbjelke tvers gjennom isolasjonen er et eksempel. Der kan det også bli kondens. # Hva leder varme best, stål eller ull?
3 # Hvorfor er det smart å bygge **inngangen i le**? # Mindre varme blåser ut når døra åpnes. # Vind gjør døra lettere å åpne.|I le er det alltid sol.|Da trenger man ikke vindsperre. # Et vindfang gir samme virkning innenfra. # Hva skjer i gangen på en vindfull dag?
3 # Hvorfor har mange bygg i **varmt og tørt** klima tykke vegger av jord? # Veggene tar opp varme om dagen og gir den fra seg om natta. # Tykke vegger slipper sola rett gjennom.|Jord er det eneste materialet som tåler sol.|Tykke vegger får vinden til å snu. # Tunge vegger jevner ut forskjellen mellom dag og natt. Lette vegger gjør ikke det. # Hva kjennes en stein ut som etter en solvarm dag? # g:leirhus
3 # Hvor bør et **nytt hus** plasseres når flomfaren øker? # høyere enn der vannet kan nå # nærmest elva, der bakken er flat|i den laveste delen av tomta|der det er lengst til veien # Bekker og elver tar plassen sin tilbake. Kommunen har kart over utsatte områder. # Hvor samler vannet seg?
4 # Et hus skal rives. Hva sparer **mest** nytt materiale? # bruke hele konstruksjonen om igjen der den står # knuse alt og bruke det som fyllmasse|brenne treet og bruke varmen|kaste alt sortert i riktige containere # Jo mer som brukes som det er, jo mindre må lages på nytt. Så kommer ombruk av deler, og så gjenvinning. # Hva må lages på nytt i hvert av tilfellene?
4 # Hvorfor er et tall for **utslipp per kvadratmeter** alene ikke nok til å velge hus? # Et stort hus kan slippe ut mer i alt. # Kvadratmeter kan ikke måles i store hus.|Utslipp kan bare regnes i kroner.|Små hus har ikke utslipp. # Spør også hvor mange som bruker det, og hvor lenge det skal stå. # Hva blir summen for hele huset?
4 # To hytter er like godt isolert. Den ene er en **enkel boks**, og den andre har **mange hjørner og utbygg**. Hvilken er lettest å holde varm? # boksen, for den har mindre ytterflate # den med hjørner, for den fanger mer sol|den med hjørner, for den har mer luft|de er helt like uansett form # Mindre vegg og tak mot kulda gir mindre varmetap for like mye plass inne. # Hvor slipper varmen ut?
4 # Et selskap kaller et bygg «**utslippsfritt**» fordi det lager strøm fra sola. Hva mangler i påstanden? # utslippene fra å lage materialene # hvor mange vinduer bygget har|hva strømmen brukes til på søndager|navnet på arkitekten # Et klimagassregnskap skal ha med hele livet til bygget, ikke bare bruken. # Hva skjedde før bygget sto der?
4 # Fjellhytta har **skrå vegger og få, små vinduer mot vest**. Hva har arkitekten trolig tatt hensyn til? # hard vind fra vest # sterk sol fra nord|trafikk på veien|høye trær rundt hytta # Skrå flater gir vinden mindre å ta i, og små vinduer tåler trykket. # Hva kommer mot veggen?
5 # Eieren av et gammelt trehus vil **etterisolere** fra innsiden og sette inn helt tette vinduer. Hva må løses samtidig? # hvordan fuktig luft skal komme ut # hvordan huset skal se eldre ut|hvordan taket skal bli tyngre|hvordan vinduene skal stå åpne hele året # Før gikk fukten ut gjennom sprekkene. Når huset blir tett, trengs det lufting. Spør en fagperson. # Hva gjorde trekken, som du nå tar bort?
5 # En kommune kan bruke 2 millioner på **større rør** eller på **regnbed og åpne bekker**. Hva er et godt argument for det siste? # Det tar unna vann og gir et bedre sted samtidig. # Det trenger aldri vedlikehold.|Det virker bare når det er tørt.|Det kan legges under asfalten uten at noen ser det. # Åpne løsninger kan også få plass til mer enn det rørene var laget for. Ofte trengs begge deler. # Hva får folk igjen når det ikke regner?
5 # «Tre er **alltid** best for klimaet.» Hva er den beste kommentaren? # Det kommer an på levetid, transport og hva som skjer med treet etterpå. # Det stemmer, for trær er levende.|Det er feil, for tre kan ikke bære et hus.|Det stemmer, så lenge treet er malt grønt. # Tre har ofte lave utslipp i produksjonen, men svaret må regnes ut for hvert bygg. # Hva er med i et livsløp?
5 # Et moderne hus kopierer formen på en **gamme**, men er laget av betong uten jord på. Hva er tapt? # det jorda gjorde: å isolere og holde vinden ute # selve den runde formen, som nå er borte|muligheten til å ha en dør|all kontakt med taket # Formen alene løser ikke oppgaven. Spør hva hver del gjorde før du låner den. # Hvorfor var det jord på? # g:gamme`,
  P: `1 # Tre som får tørke, kan stå svært lenge. # Et trehus råtner alltid etter noen tiår.
1 # Isolasjon virker fordi luft står stille. # Isolasjon lager varme.
2 # Vindsperra skal slippe damp ut. # Jo tettere alle lagene i en vegg er, jo bedre.
2 # Et flatt tak skal ha litt fall. # Et flatt tak er helt vannrett.
3 # Kald overflate og fuktig luft gir kondens. # Vann på vinduet betyr alltid at vinduet lekker.
3 # En skråstiver gjør en ramme stiv. # Tykkere spiker i hjørnene er nok mot sterk vind.
4 # Utslipp fra materialene kommer før noen flytter inn. # Et hus slipper bare ut klimagasser når det brukes strøm.
4 # Mindre ytterflate gir mindre varmetap. # Formen på huset betyr ingenting for varmen.
5 # Tette gamle hus trenger god lufting. # Et gammelt hus blir bare bedre jo tettere det gjøres.
5 # Åpne løsninger for regnvann kan også være fine steder. # Regnvann må alltid gjemmes i rør.`,
  B: `1 # kledning # det ytterste laget på veggen
1 # isolasjon # lag med stillestående luft som holder på varmen
1 # takutstikk # delen av taket som går utenfor veggen
2 # dampsperre # tett lag på den varme siden av veggen
2 # vindsperre # lag som stopper vind, men slipper damp ut
2 # fall # helling som leder vann bort
3 # kuldebro # sted der varme slipper lett ut
3 # kondens # vanndamp som blir til vann på en kald flate
3 # avstivning # det som hindrer at en ramme blir skjev
4 # overvann # regn og smeltevann som renner på overflaten
4 # klimagassregnskap # oversikt over utslipp gjennom byggets liv
5 # klimatilpasning # å gjøre bygg og steder klare for endret vær
5 # etterisolere # å sette mer isolasjon i et hus som alt er bygd`,
  K: `1 # Sett lagene i veggen i rekkefølge, fra **ute** til **inne**. # kledning|luftespalte|vindsperre|isolasjon|dampsperre|innvendig plate # # Hva ser du utenfra, og hva ser du fra rommet?
2 # Følg en regndråpe fra taket. # treffer taket|renner ned i takrenna|går ned nedløpet|ledes bort fra grunnmuren # # Hvor skal den ikke ende?
4 # Sett tiltakene etter hvor mye nytt materiale de krever, fra minst til mest. # bruke bygget som det er|pusse opp og beholde konstruksjonen|bruke gamle deler i et nytt bygg|bygge alt nytt # # Hvor mye må lages på nytt?`,
  Y: `1 # Ytterst sitter [kledningen|isolasjonen], og bak den skal det være [luft|jord]. #
2 # Dampsperra ligger på den [varme|kalde] siden. Vindsperra ligger på den [kalde|varme]. #
3 # En bjelke av stål gjennom veggen kan bli en [kuldebro|takrenne]. Der kan det bli [kondens|støv]. #
4 # Et klimagassregnskap skal ha med [materialene|fargene] og energien i [hele levetiden|det første året]. #
5 # Når et gammelt hus blir tettere, må det få bedre [lufting|gardiner], ellers blir [fukten|lyden] stengt inne. #`,
  S: [{ n: [1, 5], sp: "Hva beskytter dette først og fremst mot?", k: ["Vann", "Varmetap", "Vind som skyver og løfter"], hint: "Leder det bort, holder det på, eller stiver det av?", t: `0 # takrenne
0 # vannbrett under vinduet
0 # fall bort fra grunnmuren
0 # takutstikk
1 # isolasjon i veggen
1 # to lag glass i vinduet
1 # vindfang innenfor døra
1 # tykk torv på gammen
2 # skråstiver i veggen
2 # plater som er spikret tett på stenderne
2 # wire som fester taket til bakken` }],
  rask: `10 mm regn på 50 m² # 500 liter # 50 liter|5 liter|5000 liter
Ytterst på veggen # kledning # dampsperre|plate|isolasjon
Holder på varmen # isolasjon # kledning|spiker|lekt
På den varme siden # dampsperre # vindsperre|panel|takrenne
Holder formen # trekant # firkant|sirkel|femkant
Vanndamp blir til vann # kondens # fall|frost|erosjon
Sted der varme slipper ut # kuldebro # takrygg|sluk|sprosse
Helling som leder vann # fall # skala|vinkelhake|spenn
Fall 1:50 over 5 m # 10 cm # 25 cm|1 cm|50 cm
Regn som renner på bakken # overvann # grunnvann|kondens|damp
Utslipp gjennom hele livet # klimagassregnskap # årsregnskap|romprogram|kuttliste
Minst nytt materiale # bruke bygget videre # rive|bygge nytt|knuse`
});

/* ============================== 11. STED OG TILHØRIGHET ============================== */
const LANDSK = [["en fjellrekke over vannet", ["....", "...h", "..hh", ".hhh"], "h"], ["et tak med to piper", ["..b.", "..bb", ".bbb", "bbbb"], "b"], ["ei bølge", ["b...", "bb..", ".bbb", "bbbb"], "b"], ["et grantre", ["...g", "..gg", ".ggg", "gggg"], "g"], ["en portal", ["..rr", ".r..", "r...", "r..."], "r"], ["ei bru", [".rrr", "r...", "r.rr", "r..."], "r"]];
const stedmon = (r, n) => { const [navn, m] = r.av(LANDSK), c = r.av(["r", "b", "g"]), v = m.map(l => l.replace(/[a-z]/g, c)), sp = v.map(l => l + [...l].reverse().join("")); return { type: "monsterrute", sp: `Et enkelt tegn for et sted: **${navn}**. Gjør mønsteret ferdig, så høyre side er et speilbilde av venstre.`, start: v.map(l => l + "...."), svar: sp, akse: "loddrett", ekstra: c === "h" ? "s" : c === "g" ? "o" : "g", losning: "Tell ruter fra midtlinjen og utover. En fylt rute tett ved midten til venstre skal ha en makker tett ved midten til høyre. Slik kan en form fra et sted bli et tegn man kan veve, strikke eller trykke.", hint: "Begynn med rutene nærmest midtlinjen." }; };
const statue10 = (r, n) => { const tot = r.av([20, 25, 40, 50]), p = r.av([4, 8, 12, 20, 24]), a = tot * p / 100; if (a !== Math.floor(a) || a < 1) return statue10(r, n); return { type: "tall", sp: `En klasse teller statuer av navngitte personer i en tenkt by. Det er **${tot}** i alt, og **${a}** av dem viser kvinner. Hvor mange prosent er det?`, svar: p, enhet: "%", losning: `${a} : ${tot} · 100 = **${p} %**. Tallet sier noe om hvem byen har valgt å huske. Hvorfor det er slik, må dere finne ut på andre måter.`, hint: "Del det antallet du spør om, på alle, og gang med 100." }; };
lag({
  id: "kh10-sted", kap: "Bygg, sted og klær", navn: "Tilhørighet i steder", ikon: "N 61°", om: "Les hvordan bygg, bilder og gjenstander sier «her hører vi til», og bruk egne referanser i arbeidet ditt.",
  forklar: () => [
    { t: "Et sted sier hvem det er, uten ord. Du leser det i materialene, takene, fargene, gatenavnene, skiltene og hva som er satt på sokkel. Tenk på det som en tekst: Hvem har skrevet den, og hvem er ikke nevnt?" },
    { t: "Harald Sohlberg malte denne gata på Røros i 1903. Lave trehus, jordfarger og en tom gate gir oss et bestemt sted, men også en **stemning**. Han valgte vinkelen, lyset og hva som ikke er med. Et bilde av et sted er alltid et utvalg.", f: F.kunstverk("roros", { alt: "Harald Sohlbergs maleri av en gate på Røros" }) },
    { t: "*Brudeferd i Hardanger* fra 1848 ble et bilde på Norge for mange. Tidemand malte folkene og Gude landskapet, og de satte det sammen i atelieret. Slike bilder var med på å **lage** forestillingen om hva som er norsk.", f: F.kunstverk("brudeferd", { alt: "Tidemand og Gudes maleri Brudeferd i Hardanger" }) },
    { t: "En **referanse** er noe i arbeidet ditt som peker på noe annet. Du kan bruke den på tre måter:\n- **Sitat:** du gjengir en del nokså likt og sier hvor den er fra.\n- **Forenkling:** du beholder bare det som må til for å kjenne den igjen.\n- **Omtolking:** du gir den nytt materiale, ny størrelse eller ny mening." },
    { t: "Fra sted til form: finn én ting som gjentar seg, for eksempel hellingen på takene. Tegn den. Ta bort alt som ikke trengs. Speil eller gjenta. Nå har du et tegn som bare finnes hos deg.", f: F.monsterrute(["...hh...", "..hhhh..", ".hhhhhh.", "hhhhhhhh"].map(l => l.replace(/h/g, "b")), { akse: "loddrett" }) },
    { t: "Pass deg for **klisjeen**. Elg, vikinghjelm og fjord sier «Norge» til turister, men lite om nettopp ditt sted. Spør: Hva ville en som har bodd her i ti år, kjenne igjen, men ingen andre legge merke til?" },
    { t: "Steder tilhører flere samtidig. Mange steder i Norge har navn på både samisk, kvensk og norsk. Folk som flyttet hit i fjor, har også et sted her. Vil du bruke noe som er viktig for en gruppe du ikke er en del av, må du spørre og si hvor det kommer fra." },
    { t: "**Prøv selv (60 minutter):** Gå en runde ute og ta ti nærbilder av former, for eksempel rekkverk, tak og kumlokk. Velg én og forenkle den i tre steg på rutepapir. Trykk den med stempel av viskelær på et kort.\n\n**Slik vet du at det virker:** En som kjenner stedet, klarer å gjette hvor formen er hentet fra når du gir tre valg." }
  ],
  N: [{ n: [1, 4], f: (id, b) => F.bygg(id, { b: b || 220, alt: "Tegning av et bygg" }), vis: x => `Hvilket bygg er **${x}**?`, om: "Hva forteller bygget om stedet det hører til?", hva: "Hvilket bygg passer beskrivelsen til?", b: 150, l: `1 # rorbu # en rorbu # Arbeidet foregikk på havet, og båten måtte ligge tett ved
1 # iglo # en iglo # Snø var det byggematerialet som fantes nær fangststedet
1 # pelehus # et pelehus # Vannet stiger, eller bakken er våt store deler av året # rorbu
2 # vindtarn # et hus med vindtårn # Varm luft må ut og svalere luft inn, uten strøm
2 # jurte # en jurte # Folk flyttet med dyra og tok huset med seg
2 # bryggegard # en bryggegård # Varer skulle rett fra skip til lager
3 # tun # et tun # Mange små hus med hver sin oppgave lå samlet på gården
3 # insula # en insula # Mange familier måtte få plass på lite areal i en stor by
3 # gardsromshus # et gårdsromshus # Livet vender innover, bort fra gata og sola # vindtarn` }],
  X: [[1.1, 1, 4, stedmon], [.9, 3, 5, statue10]],
  T: `2 # Finn en form i rommet eller utenfor vinduet. Forenkle den i tre steg. # Tre tegninger ligger ved siden av hverandre|Hver har færre streker enn den forrige|Den siste kan fortsatt kjennes igjen # Spør deg etter hvert steg: Hva kan bort uten at det blir noe annet? # # liggende
4 # Tegn et tegn for et sted du kjenner godt, uten bokstaver og uten flagg. # Tegnet har høyst tre former|Det viser noe bare folk der legger merke til|Du har skrevet hvor formen kommer fra # Unngå det som står på postkortene. Se etter detaljer.`,
  Q: `1 # Hva er en **referanse** i et kunstverk? # noe som peker på noe annet # en regel om hvor bildet skal henge|navnet på den som kjøpte det|den fargen det er mest av # Et tak, et mønster eller et sted kan være en referanse når andre kan kjenne det igjen. # Hva tenker du på når du ser formen?
1 # Hvilke farger var vanlige på gamle **trehus ved kysten**? # rødt, hvitt og okergult # neonrosa og turkis|sølv og gull|svart og lilla # Fargene kom av pigmentene man hadde råd til og fikk tak i. # Tenk på en rekke naust og brygger.
1 # Hva forteller **gatenavnene** i en by? # hvem og hva noen en gang ville huske # hvor gamle folk i gata er|hvilken farge husene har|hvor mange som bor der # Navn velges av noen, og de kan endres. # Hvem har fått en gate oppkalt etter seg?
1 # Hva er en **klisjé**? # noe som er brukt så ofte at det sier lite # et bilde laget med mange farger|en hemmelig beskjed til kunstneren|en modell av et hus i full størrelse # Solnedgang og hjerter kan være fine, men sier sjelden noe nytt. # Hva har du sett hundre ganger før?
1 # Hva ser du på dette bildet som kan fortelle at det er **vinter og fjell**? # snø og høye topper # en havn med seilbåter|palmer og sand|høye blokker # Sohlberg brukte mye blått, og det gir følelsen av kulde og stillhet. # Hva dekker bakken? # a:vinternatt
2 # Hvilken måte å bruke en referanse på er dette: Et stavkirketak blir til **tre enkle trekanter** i en logo? # forenkling # sitat|reparasjon|perspektiv # Bare det som må til for å kjenne den igjen, er med. # Er det mye eller lite igjen av det opprinnelige?
2 # En strikket vott får mønster fra **rutene i et vindu** på skolen. Hva slags referanse er det? # til et sted # til et musikkstykke|til en bok|til en kjent kunstner # Hverdagslige ting kan være like gode referanser som berømte. # Hvor er formen hentet fra?
2 # Hva skjer når vi gjentar et motiv fra et sted på **mange** gjenstander? # Det blir et kjennetegn folk husker. # Det blir ulovlig å bruke.|Det mister alle fargene sine.|Det blir umulig å se. # Slik er kommunevåpen, bånd og logoer blitt kjent. # Hvordan lærer folk å kjenne igjen et tegn?
2 # Mange steder har skilt på **flere språk**. Hva forteller det? # Flere folkegrupper har hørt til på stedet lenge. # Skiltet er skrevet feil.|Stedet er bare for turister.|Bare ett av navnene er ekte. # I Norge har mange steder både samiske, kvenske og norske navn. # Hvem har brukt navnene?
2 # Hvorfor kan et **gammelt fabrikkbygg** være viktig for en by? # Det minner om arbeidet folk levde av. # Det er alltid det høyeste bygget.|Det er billigst å varme opp.|Det kan ikke brukes til noe annet. # Pipa eller sagtaket blir ofte et kjennetegn. # Hvem gikk inn porten hver morgen?
3 # Tidemand og Gude satte sammen folk og landskap **i atelieret**. Hva må du huske når bildet brukes som kilde? # Det viser også et ideal. # Det er uten verdi som kilde, for det er malt.|Alt er sant, for de var to om det.|Det kan bare brukes til å studere båter. # Spør hva de valgte ut, og hvem bildet var laget for. # Var dette et tilfeldig øyeblikk? # a:brudeferd
3 # Theodor Kittelsen tegnet et troll som går i ett med skogen. Hvordan kan det skape **tilhørighet**? # Fortellingen blir knyttet til landskapet. # Alle som ser det, må flytte til skogen.|Bildet viser nøyaktig hvor stien går.|Trollet er kommunevåpen over hele landet. # Sagn, sanger og bilder gjør steder til noe mer enn terreng. # Hva tenker du på når du går i skogen etterpå? # a:skogtroll
3 # En bank bygger et kontor med **greske søyler** foran. Hva vil bygget låne? # et inntrykk av noe gammelt og trygt # en gresk eier og kundene hans|bedre varme i bygget om vinteren|mer dagslys til de som arbeider der # Søylene er en referanse til templer. Den kan virke, også når ingen tenker over det. # Hva forbinder folk med slike søyler? # a:parthenon
3 # I en turistbutikk selges det vikinghjelmer med **horn**. Hva er problemet hvis du bruker dem i et verk om vikingtida? # Slike hjelmer er aldri funnet fra vikingtida. # Horn er for vanskelige å tegne riktig.|Vikingene hadde bare skjold.|Hjelmene er laget for små hoder. # Hornene kom med teater og malerier på 1800-tallet. Du kan bruke dem, men da handler verket om forestillingen vår. # Er dette en kilde eller en klisjé?
3 # Du bruker formen på **farmors kjevle** i en skulptur. Hvilken opplysning gjør referansen tydeligst? # hvem som brukte det #  hvor mange gram kjevlet veier uten håndtak|hva et nytt kjevle koster|om kjevlet er blitt vasket # Personlige referanser trenger en liten forklaring for å nå fram til andre. # Hva vet du som de andre ikke vet?
4 # Byen fjerner en omstridt **statue** og setter den på museum med en tekst ved siden av. Hva har endret seg? # fra å hylle til å forklare # fra kunst til søppel|fra bronse til stein|fra sann til usann # Et museum kan fortelle hele historien. Noen mener likevel at statuen burde ha stått. # Hva sier en sokkel midt på torget?
4 # Et nytt kulturhus er kledd med **lokal stein**, men formen er helt ny. Hva slags forhold har det til stedet? # Det viser tilhørighet uten å kopiere. # Det har ikke noe forhold til stedet.|Det later som det er gammelt.|Det kan stå hvor som helst i verden. # Materiale, retning, størrelse og form kan referere hver for seg. # Hva er nytt, og hva er det samme?
4 # Kommunen vil ha et **slagord og en logo** som passer til alle innbyggerne. Hva er den største faren? # at det kan passe hvor som helst # at logoen blir kjent i nabokommunen|at noen vil trykke den på en kopp|at den kan leses på avstand # Det som ingen kan være uenig i, er sjelden gjenkjennelig. # Hva skiller denne kommunen fra naboen?
4 # Hvordan har **Nikolai Astrup** gjort Jølster gjenkjennelig i bildene sine? # Han brukte det samme landskapet igjen og igjen. # Han malte bare innendørs.|Han skrev navnet på bygda midt i bildet.|Han tegnet kart i riktig målestokk. # Bål, hager, fjell og vann derfra går igjen, i sterke farger. # Hva skjer når du ser samme sted i mange bilder? # a:jonsok
4 # To elever lager verk om **samme gate**. Den ene viser fine fasader, og den andre viser søppelkassene bak. Hvem har rett? # Begge, men de har valgt ulike sider. # Den første, for kunst skal være pen.|Den andre, for baksiden er alltid sannere.|Ingen, for en gate kan ikke være kunst. # Spør begge hva de ville si noe om. # Er noe av det oppdiktet?
5 # Du skal lage et verk om stedet ditt sammen med en som **flyttet hit i fjor**. Hva kan det gi? # Du får se det du har sluttet å legge merke til. # Du slipper å ta egne valg i arbeidet.|Verket blir automatisk riktig for alle.|Dere må velge et nøytralt sted. # Den som er ny, ser ofte det som skiller stedet fra andre. # Hva ser du ikke lenger på veien hjem?
5 # Et motiv var i hundre år et **stolt symbol** for bygda. Nå kjenner noen seg stengt ute av det. Hva er det beste utgangspunktet for en ny utgave? # finne ut hva ulike grupper ser i det # slette det og late som det aldri fantes|beholde det og be de uenige om å tie|la et reklamebyrå velge uten å spørre # Symboler skifter mening. En ny utgave kan ta med mer uten å skjule det gamle. # Hvem forteller historien om symbolet?
5 # Hva skiller en **god omtolking** fra ren pynt med gamle mønstre? # Den gjør at vi ser originalen på en ny måte. # Den har flere farger enn originalen.|Den koster mer å lage.|Den er så lik at ingen merker forskjellen. # Endringen skal bety noe. Skriv én setning om hva du endret og hvorfor. # Hva kan endringen si?
5 # En kunstner strikker et stort teppe med **koordinatene** til alle stedene bestemoren har bodd. Hvorfor er det en stedsreferanse, selv om vi ikke ser noe landskap? # Tallene peker på bestemte steder. # Strikking er alltid laget av noe som vokser på et sted.|Tall er finere enn bilder.|Teppet er like stort som huset hennes. # En referanse må ikke ligne. Den kan være tall, lyder, lukter eller materialer. # Hva kan du finne når du har tallene?`,
  P: `1 # Et bilde av et sted er et utvalg. # Et maleri av et sted viser alt slik det var.
1 # Materialene i et bygg kan fortelle hvor det hører til. # Bare flagg og skilt forteller hvor et bygg hører til.
2 # En referanse kan være nesten helt forenklet. # En referanse må være en nøyaktig kopi.
2 # Ett sted kan ha flere riktige navn. # Når et sted har to navn, er det ene feil.
3 # Kjente bilder har vært med på å forme hva folk kaller norsk. # Det norske har alltid sett likt ut.
3 # En klisjé kan brukes med vilje for å si noe om den. # Klisjeer kan aldri brukes i god kunst.
4 # Lokalt materiale og ny form kan gå sammen. # Tilhørighet krever at nye bygg ser gamle ut.
4 # Hva som settes på sokkel, er et valg. # En statue viser at alle er enige om en person.
5 # Symboler kan skifte mening. # Et symbol betyr det samme for alltid.
5 # En forklaring kan gjøre en privat referanse tydelig for andre. # Kunst med personlige referanser kan bare forstås av familien.`,
  B: `1 # referanse # noe som peker på noe annet
1 # klisjé # uttrykk som er brukt så ofte at det sier lite
1 # stedspreg # det som gjør et sted lett å kjenne igjen
2 # tilhørighet # følelsen av å høre til
2 # forenkling # å ta bort alt som ikke er nødvendig
2 # sitat # en del som gjengis likt, med kilde
3 # omtolking # å gi noe kjent en ny mening eller form
3 # monument # byggverk eller skulptur som skal minne om noe
3 # nasjonalromantikk # kunst på 1800-tallet som dyrket landskap, folk og fortellinger
4 # kulturarv # det vi har fått fra dem som levde før, og velger å ta vare på
4 # kontekst # sammenhengen noe står i
5 # iscenesatt # satt opp for å gi et bestemt inntrykk
5 # flertydig # som kan forstås på flere måter`,
  K: `1 # Sett arbeidet i rekkefølge. # ta bilder av former ute|velg én form|tegn den|ta bort det som ikke trengs|trykk den på et kort # # Hva må du ha før du kan forenkle?
3 # Du skal analysere hvordan et bygg viser tilhørighet. Sett stegene i rekkefølge. # beskriv det du ser|finn ut når, hvor og av hvem det er bygd|sammenlign med bygg i nærheten|tolk hva det vil si|si hva du er usikker på # # Hva må du vite før du tolker?
4 # Sett verkene etter når de ble laget, det eldste først. # Baldisholteppet|Brudeferd i Hardanger|Vinternatt i Rondane|et veggmaleri fra i fjor # Teppet er fra mellom 1040 og 1190, Brudeferden fra 1848 og Vinternatt fra 1914. # Hvilket er fra middelalderen?`,
  Y: `1 # En form som peker på noe annet, er en [referanse|toleranse]. Er den brukt for ofte, blir den en [klisjé|skisse]. #
2 # Gjengir du noe likt med kilde, er det et [sitat|utkast]. Tar du bort det meste, er det en [forenkling|forstørrelse]. #
3 # Tidemand malte [folkene|fjellene] og Gude [landskapet|klærne] i Brudeferd i Hardanger. #
4 # Et mål med å flytte en statue til museum kan være å gå fra å [hylle|skjule] til å [forklare|glemme]. #
5 # Gir du et kjent motiv ny mening, er det en [omtolking|kopi]. Da bør du kunne si [hvorfor|hvor mye]. #`,
  S: [{ n: [1, 4], sp: "Sier dette noe om akkurat ett sted, eller er det en klisjé som passer nesten overalt?", k: ["Peker på ett sted", "Klisjé"], hint: "Kunne det stått på en kopp i hvilken som helst suvenirbutikk?", t: `0 # hellingen på taket til samfunnshuset
0 # navnet på bekken bak skolen
0 # rekkverket på den gamle brua
0 # lyden av fergekaia hver morgen
0 # murstein fra det nedlagte teglverket
1 # et hjerte rundt ordet «hjem»
1 # elg i solnedgang
1 # vikinghjelm med horn
1 # troll med norsk flagg
1 # en smilende sol over fjell` }, { n: [2, 5], sp: "Hvordan er referansen brukt?", k: ["Sitat", "Forenkling", "Omtolking"], hint: "Er den lik, enklere eller gitt ny mening?", t: `0 # Et bånd er kopiert tråd for tråd, og museet er nevnt.
0 # En dørportal er tegnet nøyaktig av i en bok om bygget.
1 # Et fjell er blitt til én strek i en logo.
1 # En kirke er vist som tre trekanter.
1 # Et naust er blitt et piktogram.
2 # Et fiskegarn er støpt i betong og blir en benk.
2 # En fabrikkpipe er strikket i rosa ull.
2 # Et veiskilt viser vei til steder som er borte.` }],
  rask: `Peker på noe annet # referanse # toleranse|kontrast|margin
Brukt for ofte # klisjé # sitat|skisse|kilde
Lik del med kilde # sitat # forenkling|kladd|parodi
Ta bort det unødvendige # forenkle # forstørre|gjenta|farge
Kjent motiv, ny mening # omtolking # kopi|målestokk|ramme
Malte Røros i 1903 # Sohlberg # Munch|Dahl|Backer
Malte Brudeferden # Tidemand og Gude # Munch og Krohg|Dahl og Astrup|Savio og Jåks
Bål og fjell fra Jølster # Astrup # Sohlberg|Krohg|Gude
2 av 25 i prosent # 8 % # 2 %|12,5 %|25 %
Skal minne om noe # monument # fasade|sokkel|plakat
Sammenhengen rundt # kontekst # kontrast|kontur|kopi
Å høre til # tilhørighet # avstand|stil|eierskap`
});

/* ============================== 12. KLÆR SOM SPRÅK ============================== */
const plagg10 = (r, n) => { const v = r.hel(1, 4); if (v === 1) { const tot = r.av([150, 200, 240, 300, 360]), p = r.av([20, 25, 30, 40]); return { type: "tall", sp: `En person teller **${tot} plagg** i skapet og finner at **${p} %** ikke er brukt på et år. Hvor mange plagg er det?`, svar: tot * p / 100, enhet: "plagg", losning: `${tot} · ${p} : 100 = **${tall(tot * p / 100)} plagg**. En norsk undersøkelse fra rundt 2016 fant 359 plagg i snitt per person, og hvert femte ble sjelden eller aldri brukt.`, hint: "Finn først 10 % av antallet." }; } if (v === 2) { const a = r.av([15, 20, 25, 28]), nye = r.av([60, 80, 75]), svar = a * nye / 100; if (svar !== Math.floor(svar)) return plagg10(r, n); return { type: "tall", sp: `En klasse på **${a}** har plagget med seg fra i dag. **${nye} %** av plaggene ble kjøpt nye. Hvor mange er **arvet, byttet eller kjøpt brukt**?`, svar: a - svar, enhet: "plagg", losning: `${nye} % av ${a} er ${svar}. ${a} − ${svar} = **${a - svar}**. Å arve, bytte og kjøpe brukt er vanlige måter å få klær på.`, hint: "Hvor mange prosent er det som ikke er nytt?" }; } if (v === 3) { const s = r.av([200, 250, 300, 400]), k = r.av([4, 5, 8, 10]); return { type: "tall", sp: `I et tenkt regnskap koster et plagg **${s} kr** i butikken, og **${k} %** av prisen går til dem som sydde det. Hvor mange kroner er det?`, svar: s * k / 100, enhet: "kr", losning: `${s} · ${k} : 100 = **${tall(s * k / 100)} kr**. Tallene er laget til oppgaven. Andelen varierer mye, og derfor er det nyttig å spørre merket.`, hint: "Én prosent av prisen er prisen delt på 100." }; } const m = r.av([1.4, 1.5, 1.8, 2]), l = r.av([3, 4, 5, 6]); return { type: "tall", sp: `Et kor skal ha like vester. Én vest trenger **${tall(m)} m** stoff, og koret har **${l * 5} sangere**. Hvor mange meter stoff trengs?`, svar: runde(m * l * 5, 1), enhet: "m", losning: `${tall(m)} · ${l * 5} = **${tall(runde(m * l * 5, 1))} m**. Kjøp litt ekstra til feil, og vask stoffet før dere klipper, så det krymper først.`, hint: "Gang lengden til én vest med antall sangere." }; };
const silu = (r, n) => { const [ut, svar, gale, hv] = r.av([["brede skuldre og smalt nederst", "V", ["A", "H", "X"], "V er bred oppe og smal nede."], ["smale skuldre og vidt nederst", "A", ["V", "H", "X"], "A er smal oppe og bred nede."], ["rett fra skulder til fald, uten markert midje", "H", ["A", "V", "X"], "H har to rette sider."], ["markert midje, med vidde både oppe og nede", "X", ["H", "A", "V"], "X er smalest på midten."]]); return { type: "valg", sp: `Designere beskriver **silhuetten** med bokstaver. Hvilken passer til et plagg med **${ut}**?`, svar, feil: gale, losning: `${hv} Silhuetten er det første vi ser på avstand, lenge før farge og detaljer.`, hint: "Tegn bokstaven stort, og se hvor den er bred og smal." }; };
lag({
  id: "kh10-mote", kap: "Bygg, sted og klær", navn: "Klær som språk", ikon: "V A H", om: "Undersøk hva klær forteller, hvem som bestemmer hva som er mote, og lag plagg med egne referanser.",
  forklar: () => [
    { t: "Klær varmer og beskytter, men de **snakker** også. De kan vise yrke, fest, tro, musikk, alder, gruppe eller at du helst vil være i fred. Den som ser, kan ta feil. Derfor er «Hva tror jeg?» og «Hva vet jeg?» to ulike spørsmål." },
    { t: "Før kameraet var maleriet det beste beviset på status. Se på stoffene her: glansen, mengden og fargen var dyr, og det visste alle som så bildet. I dag kan en logo eller et par sko ha samme oppgave.", f: F.kunstverk("manuel", { alt: "Goyas maleri av en liten gutt i rød drakt" }) },
    { t: "En designer arbeider med fire ting:\n- **Silhuett:** formen på avstand. A er vid nede, V er bred oppe, H er rett.\n- **Farge og mønster**\n- **Stoff:** fall, tyngde, glans\n- **Detalj:** lommer, sømmer, lukking\n\nEndrer du bare én av dem, kan hele plagget bety noe annet." },
    { t: "Tradisjonsklær lever. Nordlandsbunaden ble tegnet i 1928, og nye varianter kommer stadig. **Gákti** (nordsamisk: kofte) er i daglig bruk og på fest, og den viser hvor man hører til. Den er ikke kostyme. Folk som bruker den, fornyer den også selv.", f: rad([[F.drakt("nordland", { b: 150 }), "Nordlandsbunad"], [F.drakt("sorsamisk", { b: 150 }), "sørsamisk gapta"]], 150) },
    { t: "Klær kan også si ifra. Folk har brukt farger, merker og plagg til å vise at de hører sammen eller er uenige i noe. Når en stil blir solgt i alle butikker, mister den ofte kanten den hadde." },
    { t: "I snitt fant norske forskere **359 plagg** per person rundt 2016, og hvert femte ble sjelden eller aldri brukt. Mote som byttes fort, gir mye tekstil. Det plagget som er best for miljøet, er oftest et du alt har. Spør hva du kan kombinere, sy om eller låne." },
    { t: "Slik blir en referanse til et plagg: Velg én ting som betyr noe for deg, for eksempel en regnfrakk noen brukte på båten. Finn det viktigste ved den, kanskje den doble lukkingen. Bruk bare **det** i et nytt plagg." },
    { t: "**Prøv selv (60 minutter):** Du trenger et gammelt plagg, nåler, stoffrester og kamera. Endre bare silhuetten med nåler: gjør det videre, kortere eller strammere tre ganger, og ta bilde av hver utgave på en stol eller en venn som sier ja.\n\n**Slik vet du at det virker:** Vis bildene til tre personer. Beskriver de utgavene med ulike ord, har silhuetten endret hva plagget sier." }
  ],
  X: [[1.2, 2, 5, plagg10], [.9, 1, 4, silu]],
  T: `2 # Tegn det samme plagget med tre ulike silhuetter: A, V og H. # Halsen og ermene er like på alle tre|Forskjellen synes på avstand|Bokstaven står under hver # Begynn med omrisset, og vent med detaljene. # # liggende
5 # Tegn et plagg som bygger på noe fra ditt eget liv, uten å bruke bokstaver eller bilder på stoffet. # Du har skrevet hva referansen er|Referansen ligger i form, stoff eller detalj|Plagget kan tas av og på # Tenk på noe med en tydelig form: en teltplugg, en trommestikke eller en dørklinke. # # staaende`,
  Q: `1 # Hva er **silhuetten** til et plagg? # omrisset vi ser på avstand # navnet på den som sydde det|fargen på innsiden|antallet knapper # Den kommer før farge og detaljer. # Hva ser du når noen står i motlys?
1 # Hvilken oppgave har en **uniform**? # å vise at noen har samme rolle # å være så dyr som mulig|å gjøre alle like høye|å skjule hvor man arbeider # Vi kjenner igjen brannfolk og sykepleiere. Uniformen kan også skape avstand. # Hvordan finner du en ansatt i en butikk?
1 # Hva er en **trend**? # noe mange begynner å bruke i en periode # en regel i loven om klær|et stoff laget av plast|et gammelt ord for sytråd # Trender går over, men kommer ofte tilbake. # Hva så du plutselig overalt?
1 # Hvilket ord passer best om tradisjonsklærne til et folk? # drakt eller navnet på plagget # kostyme|utkledning|forkledning # Kostyme bruker vi om teater. Bruk helst det navnet folk selv bruker. # Hva sier man om klær folk faktisk går i?
1 # Hva er som regel **best for miljøet**? # å bruke det du har, lenge # å kjøpe nytt av økologisk bomull hver måned|å vaske klærne etter hver time|å kaste det du ikke liker # Det tar mye vann og energi å lage et plagg, og derfor bør det brukes mye. # Hva er alt laget?
2 # Hva forteller klærne til gutten på dette maleriet fra 1780-årene? # Familien hadde høy status og god råd. # Han skulle ut og arbeide.|Han var på vei til å bade.|Familien solgte røde stoffer. # Silke, blonder og et dyrt fargestoff var ikke for alle. Goya fikk betalt for å vise det. # Er dette klær til lek i gjørma? # a:manuel
2 # Samme svarte dress kan bety **begravelse**, **bryllup** eller **jobbintervju**. Hva viser det? # Betydningen kommer av situasjonen og av hvem som ser. # Svart betyr alltid sorg.|Dresser har ingen betydning.|Bare den som selger dressen, vet det. # Klær leses sammen med sted, tid og folk rundt. # Hva må du vite i tillegg til fargen?
2 # Hvorfor velger en danser ofte et stoff med godt **fall**? # Det følger bevegelsene og gjør dem synlige. # Det veier mest mulig.|Det holder seg stivt som papp.|Det lager ingen skygge. # Fall er hvordan stoffet henger. Tunge, myke stoffer faller i bløte folder. # Hva vil hun at vi skal se?
2 # Et lag får **like gensere**. Hva kan være en ulempe for noen? # at man mister sitt eget uttrykk # at genseren blir varm om vinteren|at alle finner hverandre|at den kan vaskes sammen med andre # Fellesskap og eget uttrykk drar av og til hver sin vei. # Hva gir du bort når alle er like?
2 # Hvor er det lurest å sette en **egen detalj** på et plagg du kjøpte brukt? # der den dekker slitasje eller gjør nytte # der ingen kan se eller føle den|over vaskemerket|rett over glidelåsen # Da får detaljen både funksjon og uttrykk. # Hva kan en lapp gjøre i tillegg til å pynte?
3 # Dongeribuksa var arbeidstøy, ble **opprørsklær** og selges nå overalt. Hva er mønsteret? # Betydningen endres med brukerne. # Stoffet blir svakere for hvert tiår.|Arbeidstøy er alltid mest moderne.|Klær kan bare ha én betydning av gangen. # Når alle har den, sier den ikke lenger «jeg er imot». # Hvem brukte den først, og hvem bruker den nå?
3 # Labille-Guiard malte seg selv i **silkekjole og hatt foran staffeliet** i 1785, med to elever bak. Man maler ikke i slike klær. Hva ville hun trolig vise? # at hun var en dyktig og anerkjent maler # at hun ikke hadde egne arbeidsklær|at staffeliet var for høyt for henne|at elevene hadde malt bildet # Bildet er et visittkort. Det var få plasser til kvinner i akademiet i Paris. # Hvem skulle se bildet? # a:labille_guiard
3 # Du ser et bilde av en person i **slitte klær**. Hva kan du si sikkert om personen? # bare at klærne på bildet er slitte # at personen har dårlig råd|at personen ikke bryr seg|at bildet er tatt for lenge siden # Det kan være arbeidstøy, mote, et valg eller mangel på penger. # Hva ser du, og hva gjetter du?
3 # En kolleksjon har ti plagg som ser ut til å **høre sammen**. Hva gir best sammenheng? # farger og detaljer som går igjen # at alle plaggene har samme størrelse|at alle er laget samme dag|at ingen av dem ligner på hverandre # Gjenta noe og varier noe, som i musikk. # Hva kan binde ulike ting sammen?
3 # Hvorfor er **brukermedvirkning** viktig når du lager klær til en som sitter i rullestol? # Sittende kropper har andre behov. # Stolen må ha samme farge som klærne.|Klærne må være uten sømmer og lommer.|Alle som sitter, vil ha det samme. # Høyere rygg, lommer på lårene og åpning foran kan hjelpe. Spør den som skal bruke plagget. # Hvor er lommene når du sitter?
4 # En motekjede lager **ny kolleksjon hver uke**. Hvilket av disse er den mest direkte følgen? # Mer tekstil blir laget. # Alle klær får bedre kvalitet.|Folk slutter å følge trender.|Vaskemaskiner bruker mindre vann. # Høyt tempo gir store mengder. Mye brukes få ganger. # Hva må til for å fylle butikken hver uke?
4 # Du leser: «Laget av **resirkulert** polyester, helt bærekraftig.» Hva bør du tenke? # Resirkulert er bra, men «helt» må forklares. # Alt er bevist, siden det står på lappen.|Polyester er alltid laget av bomull.|Da kan plagget kastes med god samvittighet. # Spør hvor mye som er resirkulert, og hvor lenge plagget varer. Store ord uten tall er svake. # Hvilket ord er vanskeligst å bevise?
4 # Hva er **forskjellen** på at en same fornyer sin egen gákti og at et motehus gjør det? # Den ene hører til i tradisjonen. # Motehuset syr alltid bedre.|Det er ingen forskjell, for klær er fritt for alle.|En gákti kan ikke fornyes av noen. # Tradisjoner endres innenfra hele tiden. Den som kommer utenfra, må spørre og kreditere. # Hvem må leve med det endringen betyr?
4 # På 1920-tallet ble kjolene **kortere og løsere**, og mange kvinner klippet håret. Hva må du undersøke før du sier at klærne gjorde kvinnene friere? # hva annet som endret seg samtidig # hvor mange knapper kjolene hadde|om hatten passet til skoene|hvilken farge som var billigst # Stemmerett, arbeid og sport endret seg også. Klær kan være både følge og årsak. # Kommer klærne først eller sist?
4 # Skolen vil innføre **kleskode** etter klager. Hva bør elevrådet be om først? # at grunnen til hver regel blir skrevet ned # at reglene bare gjelder jentene|at den strengeste læreren bestemmer|at reglene holdes hemmelige # Når grunnen er kjent, ser man om regelen er nødvendig og lik for alle. # Hva må man vite for å diskutere en regel?
5 # Du lager en jakke med **referanse til fiskebruket** der moren din arbeidet. Hva gjør referansen sterkest? # lukkingen fra oljehyrene # et stort trykk med ordet FISK på ryggen|en prislapp med bilde av en båt|samme jakke som i butikken, i blått # Detaljer fra ekte arbeidstøy viser at du har sett etter. # Hva ville de som arbeidet der, kjenne igjen?
5 # Et moteshow bruker folk i **alle aldre og kropper**, men klærne lages bare i to størrelser. Hva er innvendingen? # Bildet lover mer enn klærne holder. # Et moteshow bør bare vise like mennesker.|Klær bør ikke vises på folk.|To størrelser er mer enn nok valg. # Sammenlign alltid det som vises, med det som selges. # Hvem kan faktisk kjøpe klærne?
5 # En venn sier: «Klær er bare **overflate**. Det betyr ingenting.» Hva er det beste svaret? # Vi velger hver dag noe som andre leser. # Du har rett, så alle burde gå likt.|Klær er det viktigste ved et menneske.|Det gjelder bare for dem som er rike. # Du kan mene at det betyr for mye, og likevel se at det betyr noe. # Hvorfor går ingen i pysjamas i en rettssal?
5 # Du skal vise klær fra **tre generasjoner** i en utstilling. Hva gjør at den handler om identitet og ikke bare om gamle klær? # historiene til dem som brukte dem # at plaggene er vasket og strøket|at alle dukkene har samme ansikt|at plaggene henger etter pris # Skriv hvem, når, hvor og hva plagget ble brukt til. Be om lov før du forteller om andre. # Hva vet ikke publikum når de bare ser stoffet?`,
  P: `1 # Klær kan bety ulike ting for den som bærer og den som ser. # Du kan alltid se på klærne hva slags person noen er.
1 # Silhuetten synes på lengst avstand. # Fargen på sytråden er det første folk ser.
2 # Tradisjonsklær er i bruk og i endring. # Bunader og gákti hører bare til på museum.
2 # Situasjonen avgjør hvordan plagget blir forstått. # Et plagg betyr det samme overalt.
3 # Opprørsklær kan bli vanlig mote. # En stil mister aldri betydningen den startet med.
3 # Malerier viser ofte klærne folk ville bli sett i. # Portretter viser hva folk gikk i til daglig.
4 # «Bærekraftig» må forklares med opplysninger. # Står det bærekraftig på merkelappen, er det bevist.
4 # Mer tekstil blir laget når kolleksjonene skifter raskere. # Raskere mote gir færre plagg.
5 # En detalj kan være en sterkere referanse enn et stort trykk. # Jo større bildet på ryggen er, jo tydeligere er referansen.
5 # Den som bruker plagget, er en viktig kilde. # Eksperter kan alltid si mer om et plagg enn den som bruker det.`,
  B: `1 # silhuett # omrisset av et plagg
1 # trend # noe mange begynner å bruke i en periode
1 # uniform # like klær som viser rolle eller gruppe
2 # fall # hvordan stoffet henger
2 # kolleksjon # plagg som er laget for å høre sammen
2 # status # plassen noen har i samfunnet
3 # subkultur # gruppe med egen stil, egne verdier og ofte egen musikk
3 # hurtigmote # klær som lages og byttes ut svært raskt
3 # kleskode # regler om hva man skal ha på seg
4 # tilpasning # endring så plagget passer til den som skal bruke det
4 # merkevare # navn og logo som folk forbinder med noe
5 # grønnvasking # å virke mer miljøvennlig enn man er
5 # kjønnsnøytral # laget uten å være ment for bare ett kjønn`,
  K: `1 # Sett arbeidet med et eget plagg i rekkefølge. # velg en referanse|tegn silhuetter|velg stoff og farge|prøv i et billig stoff|sy det ferdige plagget # # Hva bør du vite før du klipper i det dyre stoffet?
3 # Du skal undersøke et gammelt plagg. Sett stegene i rekkefølge. # beskriv det du ser|se etter slitasje og endringer|spør noen som vet hvem som brukte det|tolk hva det betydde|skriv en museumstekst # # Hva kan du gjøre uten å spørre noen?
4 # Slik skifter en stil ofte mening. Sett i rekkefølge. # en liten gruppe finner på den|andre legger merke til den|butikkene kopierer den|nesten alle har den|gruppa finner på noe nytt # # Hvem er først, og hvem kommer sist?`,
  Y: `1 # Omrisset av et plagg heter [silhuett|stoff]. A-formen er bredest [nede|oppe]. #
2 # Hvordan stoffet henger, kalles [fall|trend]. Plagg som hører sammen, er en [kolleksjon|uniform]. #
3 # Gákti er [nordsamisk|sørsamisk] for kofte. Den viser [tilhørighet|størrelse]. #
4 # Rundt 2016 hadde folk i Norge i snitt omtrent [359|59] plagg. Omtrent hvert [femte|andre] ble sjelden eller aldri brukt. #
5 # Å virke grønnere enn man er, heter [grønnvasking|farging]. Be om [opplysninger|rabatt] når ordene er store. #`,
  S: [{ n: [1, 4], sp: "Hva er dette først og fremst?", k: ["Det jeg ser", "Det jeg tolker"], hint: "Kan alle bli enige om det bare ved å se på plagget?", t: `0 # Jakka har fire lommer.
0 # Kjolen går til anklene.
0 # Det er tre farger i båndet.
0 # Buksa har hull på begge knærne.
0 # Knappene er av metall.
1 # Hun vil skille seg ut.
1 # Han har god råd.
1 # Skjorta er kjedelig.
1 # De hører til samme gjeng.
1 # Hun skal sikkert på fest.` }, { n: [2, 5], sp: "Hvilken del av designet er endret?", k: ["Silhuett", "Stoff", "Detalj"], hint: "Synes det i omrisset, i materialet eller først når du kommer nær?", t: `0 # Skjørtet er gjort dobbelt så vidt.
0 # Skuldrene er bygd ut.
0 # Midjen er strammet inn.
1 # Ull er byttet med silke.
1 # Skjorta er sydd i denim i stedet for bomullslerret.
1 # Det tynne stoffet er byttet med filt.
2 # Knappene er byttet med hekter.
2 # Lommen har fått en synlig søm.
2 # Mansjetten har fått en brodert kant.` }],
  rask: `Omrisset av plagget # silhuett # fall|trend|fald
Vid nede, smal oppe # A-form # V-form|H-form|X-form
Bred oppe, smal nede # V-form # A-form|H-form|X-form
Slik henger stoffet # fall # glans|vekt|spenn
Plagg som hører sammen # kolleksjon # samling|uniform|garderobe
Like klær, samme rolle # uniform # trend|kostyme|mote
20 % av 300 plagg # 60 # 20|30|150
Kofte på nordsamisk # gákti # gapta|gáppte|komager
Mote som byttes fort # hurtigmote # haute couture|gjenbruk|bunad
Virke grønnere enn man er # grønnvasking # ombruk|farging|bleking
Nordlandsbunaden er fra # 1928 # 1828|1978|1814
Regler for klær # kleskode # klesmerke|vaskeråd|trend`
});

/* ============================== 13. KUNSTHISTORIE ============================== */
const vk10 = (id, o = {}) => F.kunstverk(id, { alt: "Et kunstverk", ...o });
Object.assign(FIG, { tolinje: () => F.infografikk({ slag: "tidslinje", data: [["barokk", 1600], ["realisme", 1850], ["kubisme", 1907], ["popkunst", 1960]], tittel: "Når retningene kom" }) });
const RETN = [["nattevakten", "barokk", 1], ["ester", "barokk", 1], ["kampen", "realisme", 1], ["hoystakker", "impresjonisme", 1], ["zodiaque", "jugend", 2], ["libelleskaal", "jugend", 2], ["malevitsj", "tidlig abstrakt kunst og kubisme", 3], ["popova", "tidlig abstrakt kunst og kubisme", 3]];
const RKJ = { barokk: "Sterkt lys mot mørke og dramatiske øyeblikk. Omtrent 1600–1750.", realisme: "Hverdag, arbeid og nød, malt slik det kunne se ut. Midten og slutten av 1800-tallet.", impresjonisme: "Raske, synlige strøk og lyset i øyeblikket. Fellesutstillinger i Paris 1874–1886.", jugend: "Bølgende linjer og planter i alt fra plakater til skåler. Omtrent 1890–1914.", "tidlig abstrakt kunst og kubisme": "Tingene brytes opp i flater og former. Fra rundt 1907." };
const retn = (r, n) => { const x = r.av(RETN.filter(y => y[2] <= Math.max(1, n))); const v = F.KUNST[x[0]], sv = x[1]; return { type: "valg", sp: "Hvilken retning hører dette til?", fig: vk10(x[0], { maks: 320 }), svar: stor1(sv), feil: r.trekk(Object.keys(RKJ).filter(y => y !== sv), 3).map(stor1), losning: `**${v.t}** av ${v.k}, ${v.ar}. ${RKJ[sv]}`, hint: "Se på lyset, strøkene, linjene og hva som er motivet." }; };
const TID10 = ["nattevakten", "labille_guiard", "bolgen", "brudeferd", "kampen", "skrik", "roros", "malevitsj", "keyser", "baldishol", "idia", "hoystakker", "vinternatt", "melkepiken"];
const tidsrekke = (r, n) => { let l; do l = r.trekk(TID10, n < 4 ? 3 : 4).map(i => F.KUNST[i]).sort((a, b) => a.n - b.n); while (l.some((x, i) => i && x.n - l[i - 1].n < (n < 4 ? 40 : 12))); return { type: "rekke", sp: "Sett verkene etter når de ble laget, det eldste først.", svar: l.map(x => x.t + (x.k && !/ukjent/i.test(x.k) ? `, ${x.k}` : "")), losning: l.map(x => `${x.t}: ${x.ar}.`).join(" "), hint: "Tenk på hva du vet om hver kunstner, og hva slags teknikk og motiv det er." }; };
const andel10 = (r, n) => { const a = r.av([20, 25, 40, 50, 80, 120, 200]), p = r.av([5, 10, 15, 20, 30, 35]), k = a * p / 100; if (k !== Math.floor(k)) return andel10(r, n); return n < 4 ? { type: "tall", sp: `Et tenkt museum viser **${a} verk** med kjent opphav. **${k}** av dem er laget av kvinner. Hvor mange prosent er det?`, svar: p, enhet: "%", losning: `${k} : ${a} · 100 = **${p} %**. Guerrilla Girls i New York har siden 1985 brukt slike tellinger på plakater. Tallet viser et mønster. Årsakene må undersøkes.`, hint: "Del den delen du spør om, på alle, og gang med 100." } : (() => { const mal = r.av([40, 50]), m = a * mal / 100 - k; return m > 0 && m === Math.floor(m) ? { type: "tall", sp: `Et tenkt museum viser **${a} verk**, og **${k}** av dem er laget av kvinner. Museet vil at andelen skal være **${mal} %** uten å henge opp flere verk. Hvor mange må **byttes ut**?`, svar: m, enhet: "verk", losning: `${mal} % av ${a} er ${tall(a * mal / 100)}. ${tall(a * mal / 100)} − ${k} = **${m}**. Neste spørsmål er hva som finnes i magasinet, og hvem som kjøpte det inn.`, hint: "Hvor mange verk er målet?" } : andel10(r, 3); })(); };
FIG.koppriss = () => F.projeksjon("kopp", { vis: ["f", "o"], navn: false, alt: "En kopp sett rett forfra og rett ovenfra" });
lag({
  id: "kh10-kunsthistorie", kap: "Kunst og samfunn", navn: "Kunst i sin tid", ikon: "1874", om: "Plasser verk i tid, kjenn igjen retningene, og undersøk hvem som fikk plass i historien.",
  forklar: () => [
    { t: "Kunsthistorie er mer enn årstall. Du spør **hvorfor** det så slik ut akkurat da: Hva hadde de av materialer, hvem betalte, hva var forbudt, og hva var nettopp funnet opp? Fotografiet, malingstuben og toget endret kunsten like mye som ideer gjorde." },
    { t: "Slik kjenner du igjen noen europeiske retninger:\n- **Barokk:** drama, sterkt lys mot mørke\n- **Realisme:** hverdag og arbeid\n- **Impresjonisme:** raske strøk, lyset akkurat nå\n- **Ekspresjonisme:** følelser og sterke farger\n- **Kubisme:** flere synsvinkler samtidig\n- **Popkunst:** reklame og varer\n\nNavnene er ofte satt på etterpå, og de glir over i hverandre.", f: FIG.tolinje() },
    { t: "To gruppebilder med helt ulike oppdrag. Rembrandt malte et kompani som betalte for å bli sett. Christian Krohg malte folk som ikke hadde noe å betale med, for å få andre til å se dem.", f: rad([[vk10("nattevakten", { liten: true }), "Rembrandt, 1642"], [vk10("kampen", { liten: true }), "Krohg, 1888–89"]], 160) },
    { t: "Hvem fikk bli kunstner? Akademiet i London tok inn den første kvinnen i 1860, etter at hun hadde søkt bare med initialer. Paris ventet til 1897 og Berlin til 1919. En viktig grunn var at undervisningen brukte nakne modeller, og det ble regnet som upassende for kvinner." },
    { t: "I 1971 spurte Linda Nochlin hvorfor det ikke har vært noen store kvinnelige kunstnere. Svaret hennes var at **skolene og reglene** stengte dem ute. Judith Leyster malte seg selv rundt 1630. Lenge etterpå ble bildene hennes solgt under andres navn.", f: vk10("leyster", { alt: "Judith Leysters selvportrett ved staffeliet" }) },
    { t: "Europa er ikke hele historien. Edofolkets støpere i Benin by, i dagens Nigeria, laget portretter og plater i metall på 1500-tallet. I 1897 plyndret britiske soldater byen, og verkene ble spredt til museer i Europa og USA. Flere land har siden overført eierskapet til Nigeria. British Museum hadde per 2026 ikke gjort det.", f: vk10("benin_plate", { alt: "Metallplate fra Benin med krigere i relieff" }) },
    { t: "Slik plasserer du et ukjent verk: se på **teknikken**, **motivet**, **klærne og tingene** og **måten det er malt på**. Skriv en gjetning med et tidsrom, for eksempel «1850–1900», og én grunn. Så sjekker du hos museet. Husk at gamle stiler også brukes i nye verk." },
    { t: "**Prøv selv (60 minutter):** Velg ett verk hos Nasjonalmuseet på nettet. Lag det samme motivet på nytt i en annen retning, for eksempel et realistisk bilde om til kubisme. Bruk blyant og høyst tre farger.\n\n**Slik vet du at det virker:** En annen kan se hvilket verk du startet med, og nevne to ting som hører til den nye retningen." }
  ],
  X: [[2, 1, 5, retn], [1.2, 2, 5, tidsrekke], [.8, 3, 5, andel10]],
  T: `3 # Tegn en kopp slik en kubist kunne gjort det. # Åpningen er sett ovenfra|Siden er sett rett forfra|Formene er delt i flater med kanter # Du viser flere synsvinkler i samme tegning. Den skal ikke se «riktig» ut. # koppriss
5 # Tegn en hverdagsscene fra i dag med det sterke lyset fra barokken. # Lyset kommer fra ett sted|Det meste av bildet er mørkt|Det lyse stedet viser det viktigste # Mørklegg først, og visk ut lyset med viskelær.`,
  Q: `1 # Hva betyr det at et verk er fra **1800-tallet**? # laget mellom 1800 og 1899 # laget mellom 1700 og 1799|laget i året 1800|laget for 1800 år siden # 1888 er på 1800-tallet. # Hva er de to første sifrene i årstallet?
1 # Hvilken oppfinnelse gjorde det lettere å male **ute**? # maling på tube # trykkpressen|dreieskiva|vevstolen # Før måtte malerne blande fargen selv og oppbevare den vanskelig. Tuben kom i 1840-årene. # Hva må du ha med i sekken?
1 # Hvilket verk er **eldst**? # Baldisholteppet # Skrik av Munch|Nattevakten av Rembrandt|Kampen for tilværelsen av Krohg # Teppet er fra mellom 1040 og 1190. # Hvilket er fra middelalderen?
1 # Hva betalte ofte rike oppdragsgivere for på 1600-tallet? # portretter av seg selv og familien # fotografier av familien|reklameplakater på gata|tegneserier i avisen # Før fotografiet var maleriet måten å bli husket på. # Hva fantes ikke ennå?
1 # Hvorfor er **teknikken** nyttig når du skal tidfeste et verk? # Noen teknikker ble funnet opp sent, så verket kan ikke være eldre. # Alle teknikker er like gamle.|Teknikken sier hva verket koster.|Teknikken står alltid på baksiden. # Et fotografi kan ikke være fra 1500-tallet. # Når ble fotografiet funnet opp?
2 # Hva var **akademiene** i kunsten? # skoler som også bestemte hva som var god kunst # butikker som solgte pensler til malere|hjem for gamle kunstnere uten familie|museer som bare viste utenlandske verk # Den som ikke slapp inn, mistet både undervisning, oppdrag og anerkjennelse. # Hvem delte ut medaljene?
2 # Hvorfor møtte impresjonistene **motstand**? # Bildene så uferdige ut for mange. # De malte bare mennesker som var døde.|De brukte fotografier i stedet for maling.|De nektet å vise fram bildene sine. # Publikum var vant til glatte overflater. Derfor laget kunstnerne egne utstillinger fra 1874. # Hva var folk vant til å se? # a:hoystakker
2 # Hvilket grep bruker Rembrandt for å styre blikket i dette bildet? # sterkt lys på noen få figurer og mørke rundt # like mye lys på alle|bare rette linjer|en ramme av blomster # Resten ligger i skygge. Slik blir et gruppebilde til en scene. # Hvem ser du først? # a:nattevakten
2 # En skål fra 1908 har en øyenstikker med **buede linjer**. Hvilken retning passer? # jugend # barokk|kubisme|popkunst # Planter, insekter og svungne linjer gikk igjen i alt fra hus til bestikk. # Hva slags linjer ser du? # a:libelleskaal
2 # Hva viste **Guerrilla Girls** med plakatene sine fra 1985 og utover? # hvor få kvinner museene viste # hvor dyr maling var blitt|hvordan man maler gorillaer|hvor mange museer som var stengt # De telte og satte tallene på plakater. Selv var de anonyme bak gorillamasker. # Hva kan man telle i et museum?
3 # Hvorfor malte mange kvinner på 1800-tallet **stilleben, interiører og barn**? # De ble stengt ute fra modelltegning og malte det som var nær. # De hadde ikke lov til å bruke farger.|De var ikke interessert i andre motiver.|Slike bilder var best betalt av alle. # De store fortellende bildene krevde studier av kroppen, og de ga høyest status. # Hva fikk de ikke lære?
3 # Bilder av **Judith Leyster** ble lenge regnet som en manns verk. Hva lærer det oss? # Opphavet må undersøkes på nytt. # Signaturer er alltid falske.|Hun malte uten å vite det.|Kvinner signerte aldri bildene sine. # Når man venter å finne en mann, leter man ikke etter en kvinne. # Hva trodde de som solgte bildene? # a:leyster
3 # Metallplatene fra **Benin** ble laget på 1500-tallet av støpere i laug. Hvilken gammel forestilling i Europa ble de et bevis mot? # at Afrika ikke hadde avansert kunst # at metall kan smelte når det blir varmt|at kunst ble laget av mennesker|at konger ville bli sett # Mange europeere ville ikke tro at platene var laget der. Det var feil. # Hva hadde de fordommer om? # a:benin_plate
3 # Realistene malte **arbeidere og fattige** i store formater. Hvorfor var det oppsiktsvekkende? # Slik størrelse var for konger og helter. # Det fantes ikke lerret nok i Europa.|Arbeidere hadde aldri vært tegnet før.|Store bilder var forbudt å selge. # Størrelsen sa: Dette er viktig. Krohgs *Kampen for tilværelsen* er tre meter høyt. # Hvem fikk vanligvis så stor plass? # a:kampen
3 # Rundt 1890 malte mange i Europa med flate fargefelt, tydelig omriss og figurer som var skåret av i kanten. Hvor hentet de det **særlig** fra? # fra japanske tresnitt # fra greske søyler|fra romerske mosaikker|fra gotiske kirkevinduer # Japanske tresnitt ble solgt i Europa fra midten av 1800-tallet og påvirket mange. # Hvor er bildet på denne siden fra? # a:regnbro
4 # Et verk har **stor plass i lærebøkene**. Hva kan du slutte av det? # at mange har valgt å fortelle om det # at det er bedre enn alle verk som ikke er med|at kunstneren skrev bøkene|at verket er dyrest i verden # Det finnes mye god kunst som er lite omtalt. Utvalg gjentar seg fra bok til bok. # Hvem velger hva som står i en lærebok?
4 # Et teppe vevd av en kvinne er lagret under «**bruksting**», mens et maleri fra samme år henger i kunstsalen. Hva er det beste spørsmålet? # Hvem laget skillet, og hvorfor? # Hvor mye veier teppet?|Hvorfor er ikke maleriet også brukt som teppe?|Kan teppet vaskes før det henges opp? # Skillet mellom kunst og håndverk er laget av mennesker og har endret seg. # Hvilke arbeider havnet i den ene gruppa?
4 # Hvorfor ble **kunst uten motiv** mulig akkurat rundt 1910? # Flere utviklinger virket sammen. # Malerne hadde glemt å tegne.|Én kunstner bestemte det for alle.|Det ble forbudt å male mennesker. # Fotografiet, musikken, nye ideer om sjelen og en verden i rask endring spilte inn. # Finnes det én årsak til store endringer? # a:improvisasjon
4 # British Museum gir ikke fra seg **Benin-verkene** og viser til en lov fra 1963. Hva er det mest presise å si? # Loven hindrer museet, men lover kan endres. # Museet har rett, fordi loven er gammel.|Verkene kan ikke flyttes, fordi de er av metall.|Nigeria har ikke bedt om å få dem tilbake. # Andre land og museer har overført eierskapet. Opplysningene gjelder per 2026. # Hvem lager lover?
4 # To kilder gir ulikt årstall for *Skrik*: 1893 og 1895. Hva kan forklare begge? # Kunstneren laget motivet i flere utgaver over flere år. # Den ene har skrevet feil med vilje.|Året var to år lengre før.|Maleriet tok to år å henge opp. # Munch laget flere utgaver av *Skrik* i ulike teknikker. Skriv alltid hvilken du mener. # Kan det finnes mer enn ett bilde? # a:skrik
5 # Du skal lage en tidslinje med **ti verk** som skal vise «kunstens historie». Hva bør stå øverst? # hvordan du har valgt, og hva som mangler # at listen er komplett|hvilket verk du liker best|at bare kjente verk er ekte kunst # Ti verk er alltid et utvalg. Den som ser det, skal kunne diskutere det. # Hva kan ti verk ikke vise?
5 # Et museum henger en **ukjent kvinnelig maler** ved siden av Munch, fra samme år og med samme motiv. Hva gjør opphengningen? # Den lar oss sammenligne på nytt. # Den beviser at de var gift.|Den gjør Munch til en dårligere maler.|Den viser at årstall er uten betydning. # Når verk står sammen, stiller vi andre spørsmål enn når ett står alene. # Hva ser du når to ting ligger side om side?
5 # Noen vil **skifte navn** på et gammelt maleri fordi tittelen har et ord som i dag er nedsettende. Hva er en god løsning? # ny tittel, og forklare den gamle # late som bildet alltid har hatt ny tittel|brenne maleriet|la den gamle stå uten et ord om det # Titler er ofte satt av museer og selgere, ikke av kunstneren. Forklaringen holder historien åpen. # Hvordan kan du være ærlig om begge deler?
5 # «Kunsten blir stadig **bedre** gjennom historien.» Hva er den beste innvendingen? # Hver tid har hatt sine egne oppgaver og løst dem på sin måte. # Kunsten har alltid vært helt lik.|Bare gammel kunst er god.|Man kan bare vurdere kunst etter prisen. # Et 30 000 år gammelt dyrebilde kan være like treffende som et nytt. Målene har endret seg. # Bedre til hva?`,
  P: `1 # Et bilde fra 1888 er fra 1800-tallet. # 1800-tallet er årene fra 1700 til 1799.
1 # Teknikken kan hjelpe deg å tidfeste et verk. # Du kan aldri si noe om alderen uten å lese årstallet.
2 # Navn på retninger er ofte satt på etterpå. # Kunstnerne valgte retning på samme måte som et fag på skolen.
2 # Det finnes egne kunsthistorier utenfor Europa. # Kunst andre steder er øvelser fram mot den europeiske.
3 # Regler og skoler stengte kvinner ute. # Det finnes få kjente kvinner i gammel kunst fordi de ikke prøvde.
3 # Et portrett kan være betalt av den som er avbildet. # Gamle portretter viser alltid sannheten om et menneske.
4 # Skillet mellom kunst og håndverk har endret seg. # Vevnad har aldri vært regnet som kunst.
4 # Et utvalg i en bok er gjort av noen. # Lærebøker viser den kunsten som er best, uten at noen har valgt.
5 # Kunst kan være god på nye og gamle måter. # Kunst blir bedre for hvert hundreår.
5 # Ett verk kan finnes i flere versjoner med ulike årstall. # Gir to kilder ulike årstall, er alltid én av dem feil.`,
  B: `1 # oppdragsgiver # den som bestiller og betaler for et verk
1 # portrett # bilde av en bestemt person
1 # tidfeste # finne ut når noe ble laget
2 # retning # kunstnere eller verk med felles kjennetegn i en periode
2 # akademi # kunstskole som også hadde makt over hva som ble vist
2 # barokk # retning med drama og sterkt lys mot mørke
3 # impresjonisme # retning med synlige strøk og lyset i øyeblikket
3 # realisme # retning som viste hverdag og arbeid
3 # signatur # kunstnerens navn eller merke på verket
4 # kanon # de verkene som blir regnet som viktigst av mange
4 # proveniens # historien om hvem som har eid et verk
5 # restitusjon # å gi tilbake noe som er tatt
5 # kildekritikk # å vurdere hvor mye du kan stole på en opplysning`,
  K: `2 # Sett retningene i rekkefølge, den eldste først. # gotikk|renessanse|barokk|impresjonisme|popkunst # Gotikk fra ca. 1140, renessanse fra 1400-tallet, barokk fra ca. 1600, impresjonisme fra 1874 og popkunst på 1950- og 60-tallet. # Hvilken har reklame som motiv?
3 # Sett akademiene etter når kvinner fikk begynne, det tidligste først. # London|Paris|Berlin # 1860, 1897 og 1919. # I Berlin ble Käthe Kollwitz medlem samme år.
4 # Sett hendelsene rundt verkene fra Benin i rekkefølge. # støpere i Benin by lager platene|britiske soldater plyndrer byen|museer i Europa kjøper dem|Tyskland overfører eierskapet til Nigeria # 1500-tallet, 1897, årene etterpå og 2022. # Når ble de tatt?`,
  Y: `1 # Den som bestiller og betaler for et verk, er [oppdragsgiver|modell]. #
2 # Impresjonistene hadde utstillinger i [Paris|Oslo] fra [1874|1774]. #
3 # Barokken bruker sterkt [lys|glass] mot mørke. Realismen viser [hverdagen|gudene]. #
4 # Historien om hvem som har eid et verk, heter [proveniens|perspektiv]. Den er viktig når noe kan være [plyndret|uferdig]. #
5 # Verk som mange regner som de viktigste, kalles en [kanon|sjablong]. Den er laget gjennom [valg|måling]. #`,
  S: [{ n: [1, 4], sp: "Før eller etter at fotografiet kom i 1839?", k: ["Før 1839", "Etter 1839"], hint: "Tenk på hvilket århundre kunstneren levde i.", t: `0 # Nattevakten av Rembrandt
0 # Baldisholteppet
0 # Mona Lisa av Leonardo
0 # Benin-platene
0 # Judith Leysters selvportrett
1 # Kampen for tilværelsen av Krohg
1 # Skrik av Munch
1 # de første impresjonistutstillingene
1 # Guernica av Picasso
1 # suppeboksene til Warhol` }, { n: [3, 5], sp: "Hva slags forklaring er dette på at en kunstner er lite kjent?", k: ["Regler og makt", "Tilfeldigheter"], hint: "Var det noen som hadde bestemt det?", t: `0 # Hun slapp ikke inn på akademiet.
0 # Museet kjøpte ikke tekstiler.
0 # Verkene ble plyndret og stilt ut uten navn.
0 # Kritikerne skrev bare om menn.
0 # Språket hans ble holdt utenfor skolen.
1 # Atelieret brant ned.
1 # Brevene ble borte i en flytting.
1 # Skipet med maleriene forliste.
1 # Fargen bleknet i sollyset.` }],
  rask: `1888 er på # 1800-tallet # 1700-tallet|1900-tallet|1600-tallet
Lys mot mørke, drama # barokk # impresjonisme|popkunst|funkis
Raske strøk og dagslys # impresjonisme # barokk|gotikk|kubisme
Flere synsvinkler samtidig # kubisme # realisme|barokk|jugend
Reklame og varer # popkunst # gotikk|barokk|romantikk
Planter og svungne linjer # jugend # kubisme|funkis|barokk
Malte Nattevakten # Rembrandt # Goya|Krohg|Monet
Malte Skrik # Munch # Gude|Krohg|Monet
12 av 60 i prosent # 20 % # 12 %|5 %|48 %
Hvem har eid verket # proveniens # perspektiv|motiv|signatur
Betaler for verket # oppdragsgiver # modell|elev|kritiker
Berlins akademi, kvinner # 1919 # 1819|1969|1719`
});

/* ============================== 14. SAMISK KUNST OG KAMP ============================== */
const rem10 = (r, n) => { if (n < 4) { const [l, s] = r.av([[4, 20], [4, 25], [4, 40], [6, 20], [6, 25], [6, 40], [8, 25], [8, 40], [12, 40], [12, 50]]), e = l * 100 / s; return { type: "tall", sp: `Dere vil lage en brodert fortelling på **${l} meter** sammen. **${e} elever** får like mye hver. Hvor mange centimeter får hver?`, svar: s, enhet: "cm", losning: `${l} m = ${l * 100} cm. ${l * 100} : ${e} = **${s} cm**. Britta Marakatt-Labbas *Historjá* er nesten 24 meter lang, og hun arbeidet med den fra 2003 til 2007.`, hint: "Gjør om til centimeter først." }; } const t = r.av([15, 20, 25, 30, 40]), e = r.av([2, 4, 5, 10]); return { type: "tall", sp: `Du broderer **${e} cm²** i timen. En bit på **${t} · 10 cm** skal dekkes helt. Hvor mange timer tar det?`, svar: t * 10 / e, enhet: "timer", losning: `Biten er ${t} · 10 = ${t * 10} cm². ${t * 10} : ${e} = **${tall(t * 10 / e)} timer**. Mye tomt stoff rundt små figurer er et uttrykk, og det sparer tid.`, hint: "Finn arealet, og del på det du klarer i timen." }; };
lag({
  id: "kh10-samisk", kap: "Kunst og samfunn", navn: "Samisk kunst og rettigheter", ikon: "1978", om: "Hvordan samiske kunstnere har brukt kunst i kampen for land, språk og rett til å bestemme selv.",
  forklar: () => [
    { t: "Fra midten av 1800-tallet og langt inn på 1900-tallet førte staten en politikk der samer, kvener og skogfinner skulle bli norske i språk og levemåte. Det kalles **fornorsking**. I 2023 la Sannhets- og forsoningskommisjonen fram rapporten sin, og 12. november 2024 ba Stortinget om unnskyldning. Mye samisk kunst handler om det som ble tatt, og det som lever." },
    { t: "John Savio (1902–1938) skar tresnitt av mennesker, rein og ulv da få andre viste samisk liv innenfra. Han solgte lite mens han levde. I dag har han eget museum i Kirkenes.", f: F.kunstverk("savio_sarvvis", { alt: "John Savios tresnitt av en mann som holder en rein i tau" }) },
    { t: "I 1978 flyttet åtte unge kunstnere sammen i bygda Máze (nordsamisk; norsk: Masi). **Mázejoavku**, Masi-gruppen, ville at samisk kunst skulle være samtidskunst på egne vilkår. Samtidig ville staten bygge ut elva mellom Kautokeino og Alta. Kunst og politikk kom tett sammen." },
    { t: "Høsten 1979 satte samiske aktivister opp en lavvo foran Stortinget og sultestreiket mot utbyggingen. Kraftverket ble bygd likevel, men saken førte til at sameloven kom i 1987 og at Sametinget ble åpnet i 1989. I Britta Marakatt-Labbas broderi *Garjját* (nordsamisk: Kråkene) fra 1981 blir en flokk kråker til politifolk." },
    { t: "Et **flagg** er også et bilde. Synnøve Persen laget et utkast til samisk flagg i 1977. Det felles flagget ble vedtatt i 1986, tegnet av Astrid Båhl, med en ring for sol og måne. Hans Ragnar Mathisen tegnet kart over Sápmi med samiske stedsnavn. Begge deler sier: Vi er her." },
    { t: "Kampen fortsetter i nye former. Máret Ánne Sara stablet reinskaller i *Pile o'Sápmi* da broren hennes hadde sak mot staten om reintallet. I 2025–26 fylte hun den store hallen i Tate Modern i London med *Goavve-Geabbil*, laget av blant annet skinn, bein, lyd og lukt. Joar Nango bygger et reisende bibliotek om samisk arkitektur, *Girjegumpi*." },
    { t: "Når du arbeider med dette, lager du **ditt eget** om en sak du kjenner. Du kan bruke grepet: en flokk som blir til noe annet, et kart med dine navn, mye tomrom rundt små figurer. Kopier ikke gákti, bånd eller tegn fra samiske trommer. Nevn kunstneren som ga deg ideen." },
    { t: "**Prøv selv (90 minutter):** Velg en sak der noen har mistet et sted, et navn eller en rett til å bestemme. Broder eller tegn den på en strimmel på 10 · 60 cm, med små figurer og minst halve flaten tom. La én ting forvandle seg fra venstre til høyre.\n\n**Slik vet du at det virker:** En annen kan peke på stedet der noe forandrer seg, og si hva det handler om." }
  ],
  X: [[.9, 2, 5, rem10]],
  T: `2 # Tegn en flokk dyr som gradvis blir til noe annet, fra venstre til høyre. # Minst fem figurer står på rekke|Den første er tydelig et dyr|Den siste er tydelig noe annet # Endre bare litt for hver figur. Omrisset er viktigst. # # liggende
4 # Tegn et flagg eller merke for en sak du er opptatt av, uten bokstaver. # Det har høyst tre farger|Det kan kjennes igjen på avstand|Du har skrevet hva hver del betyr # Et flagg må virke når det er lite, langt unna og i bevegelse. # # liggende`,
  Q: `1 # Hva var **fornorsking**? # en politikk der samer, kvener og skogfinner skulle bli norske # en kunstretning fra 1800-tallet med fjell og fjorder|en måte å oversette samiske sanger til norsk på|et navn på tida da samer fikk eget flagg # Den varte fra midten av 1800-tallet og langt inn på 1900-tallet. # Hva sier ordet selv?
1 # Hva er **Sametinget**? # et folkevalgt organ for samene # et museum for samisk kunst|et marked for duodji|en forening for kunstnere # Det første åpnet i 1989. # Hva velger man til et ting?
1 # Hva viste **John Savio** i bildene sine? # samisk liv sett innenfra # storbyen Paris om natta|sagn om norske konger|frukt og blomster på bord # Han vokste opp i Sør-Varanger og skar tresnitt av mennesker, rein og ulv. # Se på dyret og klærne. # a:savio_sarvvis
1 # Hva ble mange samiske barn hindret i å bruke på skolen? # språket sitt # blyanten sin|navnet på landet|vinterklær # Språkforbudet var en del av fornorskingen. Språk tar lang tid å få tilbake. # Hva lærer du først hjemme?
1 # Hva bør du skrive når du bruker et **samisk ord** i en tekst om kunst? # hvilket samisk språk det er fra # at det ikke kan oversettes|hvor mange bokstaver det har|at ordet er gammelt # Nordsamisk, lulesamisk og sørsamisk er egne språk med egne ord. # Finnes det ett eller flere samiske språk?
2 # Hvilken sak samlet samer og miljøvernere rundt **1980**? # utbyggingen av elva mellom Kautokeino og Alta # byggingen av et nytt nasjonalmuseum i Oslo|åpningen av en ny vei gjennom Jotunheimen|innføringen av en felles skoleuniform # Kraftverket ble bygd, men saken fikk stor betydning for samiske rettigheter. # Hva heter bygda der Mázejoavku bodde?
2 # Hvem tegnet det **felles samiske flagget** fra 1986? # Astrid Båhl # Synnøve Persen|John Savio|Joar Nango # Persen hadde laget et tidligere utkast. Ringen i flagget viser sol og måne. # Hvem laget utkastet, og hvem laget det som ble vedtatt?
2 # Hva ville **Mázejoavku** vise med å arbeide i Máze og ikke i Oslo? # Samisk kunst kan ha sitt eget sentrum. # Oslo hadde ikke plass til flere kunstnere.|De ville slippe å vise kunsten til noen.|De ville male uten å bli kalde. # Stedet var et valg. Kunsten skulle ikke vente på godkjenning sørfra. # Hvem bestemmer hva som er midten?
2 # Hvorfor bruker flere samiske kunstnere **duodji** i samtidskunst? # Materialene bærer kunnskap og historie. # Det er forbudt å bruke andre materialer.|Det går raskere enn å male.|Museene krever at alt er laget av tre. # Skinn, tråd og bein forteller noe bare ved å være der. # Hva vet hendene til en duojár?
2 # Hvor ble det for første gang vist en **samisk paviljong**? # på Veneziabiennalen i 2022 # under OL på Lillehammer i 1994|på verdensutstillingen i Paris i 1889|ved åpningen av Operaen i Oslo i 2008 # Den nordiske paviljongen ble for første gang kalt samisk. # Hvor møtes kunst fra hele verden annethvert år?
3 # Hvorfor er **stedsnavn på samisk** mer enn informasjon på et kart? # De viser hvem som har brukt landet. # De gjør kartet lettere å brette.|De er alltid kortere enn norske navn.|De viser hvor det er best å bade. # Et navn kan fortelle om beite, vær og fiske. Når det fjernes, forsvinner også kunnskap. # Hvem gir navn til et sted?
3 # I *Garjját* er figurene **små og brodert på mye hvitt**. Hva gjør formatet med historien? # Den må leses langsomt, som spor i snø. # Den blir uten betydning for den som ser.|Den ser ut som et fotografi fra en avis.|Den kan bare forstås på avstand. # Lite og stille kan virke sterkt når temaet er dramatisk. # Hvor nær må du gå?
3 # Kunstneren stablet **reinskaller** foran Stortinget. Hvilket virkemiddel er sterkest? # det ekte materialet på det riktige stedet # de klare fargene mot asfalten|den lange teksten ved siden av|den myke overflaten på skallene # Ingen kan si at dette bare er en tegning av et problem. # Hva var det laget av, og hvem gikk forbi?
3 # Hva er forskjellen på en **plakat mot** en utbygging og et **broderi om** den? # Plakaten virker fort, broderiet over lang tid. # Plakaten er kunst, og broderiet er pynt.|Broderiet er alltid nøytralt.|Bare plakaten kan henge på museum. # Begge kan påvirke. Tida det tar å lage noe, er også et budskap. # Hva rekker du å lese fra en buss?
3 # Hvorfor er det feil å bruke tegnene fra en **samisk tromme** som pynt på en kopp? # De hørte til religiøs bruk, og mange trommer ble tatt eller brent. # Tegnene er for vanskelige å trykke på keramikk.|Alle tegnene er opphavsrettslig vernet i 70 år.|Kopper kan ikke ha svarte tegn på hvit bunn. # Mange trommer ble ødelagt på 1600- og 1700-tallet. Lag egne tegn i stedet. # Hva har trommene vært brukt til?
4 # Alta-elva ble utbygd, så aktivistene **tapte** saken. Hvorfor sier mange likevel at den førte til en seier? # Den ga ny lov og et folkevalgt ting. # Kraftverket ble revet året etter.|Kunstnerne ble rike av bildene.|Alle samer flyttet tilbake til elva. # Sameloven kom i 1987, og Sametinget åpnet i 1989. Kunst holdt minnet om saken levende. # Hva skjedde i 1987 og 1989?
4 # Et statlig museum kjøper et verk som **kritiserer staten**. Hvordan kan det tolkes? # Kritikken får plass, men kan også bli ufarlig. # Kunstneren har skiftet mening om saken.|Verket er blitt ulovlig å vise fram.|Museet har misforstått hva verket handler om. # Begge deler kan være sant. Spør hva teksten ved siden av verket sier. # Hva skjer med en protest når den henger i en fin sal?
4 # Et museum leverer samiske gjenstander tilbake til **samiske museer**. Hva er den viktigste endringen? # hvem som eier og forteller # hvor varmt det er i rommet|hvor mange som jobber der|at gjenstandene blir nyere # Norsk Folkemuseum, Kulturhistorisk museum og Sametinget undertegnet en slik avtale i 2012. Den heter *Bååstede*, som er sørsamisk for «tilbake». # Hvem skriver teksten på veggen?
4 # Noen sier at samisk kunst bør være «**tradisjonell**». Hvilket problem gir det kravet? # Kunstnere låses fast i fortida. # Tradisjonell kunst er alltid dyrere.|Det finnes ingen samiske tradisjoner.|Kunstnere får for mange materialer å velge i. # Nango bygger med det som finnes, og Sara bruker lyd og lukt. Det er like samisk. # Hvem får lov til å være moderne?
4 # Hvilken opplysning gjør **mest forskjell** når du skal forstå *Pile o'Sápmi*? # Kunstnerens bror hadde sak mot staten. # Verket ble først vist utendørs.|Skallene er hvite og grå.|Tittelen er skrevet på flere språk. # Saken gjaldt krav om å redusere reintallet. Da blir verket både personlig og politisk. # Hvorfor laget hun det akkurat da?
5 # Klassen vil lage et verk om **vindkraft og reinbeite**. Hvordan unngår dere å snakke på vegne av andre? # høre på reindriftsutøvere og si hvem dere selv er # late som dere er reindriftsfolk|lage et verk uten å nevne at det finnes uenighet|bruke gákti på alle figurene så det blir tydelig # Si hva dere har lest og hvem dere har hørt på. Saken har flere parter. # Hvem lever med følgene?
5 # Et hotell pynter resepsjonen med en **lavvo, joik fra høyttaler og plastrein**. Hva er den beste kritikken? # Levende kultur er blitt til dekor. # Lavvoen er satt opp på feil gulv.|Plastreinen er mindre enn en ekte rein.|Joik bør alltid spilles høyere. # Hva kunne gjort det bedre? Samarbeid med samiske kunstnere, navn, betaling og riktig fortelling. # Hvem tjener på det, og hvem er spurt?
5 # Stortinget ba i 2024 om **unnskyldning** for fornorskingen. Hva kan kunst bidra med etter en slik unnskyldning? # holde historien synlig og spørre hva som følger # avslutte saken så ingen trenger å snakke om den|bevise at uretten aldri har skjedd|erstatte lover og penger til språkopplæring # En unnskyldning er en begynnelse. Kunst kan vise hva som fortsatt mangler. # Er alt i orden når noen har sagt unnskyld?
5 # Du ser et samisk verk du **ikke forstår**. Hva er den mest respektfulle neste handlingen? # lese hva kunstneren selv sier # finne på en betydning og skrive den ned|si at det ikke betyr noe|gå videre til noe kjent # Noe er kanskje laget først og fremst for dem som kjenner språket. Det er også lov. # Hvem vet mest om verket?`,
  P: `1 # Samisk kunst lages i dag og vises over hele verden. # Samisk kunst er noe som ble laget i gamle dager.
1 # Det finnes flere samiske språk. # Samisk er en dialekt av norsk.
2 # Sameloven kom etter Alta-saken. # Alta-saken fikk ingen følger etter at kraftverket var bygd.
2 # Et flagg er også et designarbeid. # Det samiske flagget er like gammelt som det norske.
3 # Broderi kan være politisk kunst. # Broderi er pynt og kan ikke kritisere noe.
3 # Stedet et verk vises på, er en del av verket. # Et verk betyr det samme overalt.
4 # Kunst kan ta opp en sak uten å løse den. # Et politisk verk er mislykket hvis loven ikke endres.
4 # Tradisjon endrer seg når folk bruker den. # Samisk kunst må se gammel ut for å være ekte.
5 # Å gi æren til dem man har lært av, er god skikk. # Når ideen er fri, trenger du ikke nevne hvem du fikk den fra.
5 # Et verk kan være laget for noen som kjenner språket. # God kunst må forstås likt av alle.`,
  B: `1 # Sápmi # området der det samiske folket hører hjemme (nordsamisk)
1 # duodji # samisk håndverk og kunsthåndverk (nordsamisk)
1 # urfolk # folk som bodde i et område før dagens stater ble til
2 # fornorsking # politikk som skulle gjøre andre folk norske
2 # Sametinget # folkevalgt organ for samene
2 # duojár # den som lager duodji (nordsamisk)
3 # aktivisme # å handle for å endre noe i samfunnet
3 # rettighet # noe man har krav på etter loven
3 # dáidda # et nyere ord for kunst (nordsamisk)
4 # tilbakeføring # å gi gjenstander tilbake til dem de kommer fra
4 # selvbestemmelse # retten til å bestemme over eget liv og samfunn
5 # forsoning # å bygge tillit igjen etter urett
5 # eksotisere # å framstille noen som fremmede og spennende i stedet for vanlige mennesker`,
  K: `2 # Sett hendelsene i rekkefølge. # John Savio lager tresnitt|Mázejoavku starter|det felles samiske flagget vedtas|Sametinget åpner|den samiske paviljongen i Venezia # 1920- og 30-årene, 1978, 1986, 1989 og 2022. # Savio døde i 1938.
4 # Sett det som skjedde i Alta-saken i rekkefølge. # planene om kraftverk blir kjent|sultestreik foran Stortinget|Høyesterett sier at utbyggingen er lovlig|kraftverket åpner|Sametinget åpner # Sultestreik i 1979, dom i Høyesterett i 1982, kraftverk i 1987 og Sametinget i 1989. # Hva førte saken til på lang sikt?
5 # Dere vil lage et verk om en sak som gjelder andre enn dere selv. Sett arbeidet i rekkefølge. # les hva de som er berørt, selv sier|spør om det er noe dere har misforstått|lag skisser med eget formspråk|vis skissene til noen som kjenner saken|still ut med kilder og navn # # Hva må komme før skissene?`,
  Y: `1 # Politikken som skulle gjøre samer norske, heter [fornorsking|folkevandring]. #
2 # Det samiske flagget fra [1986|1886] ble tegnet av [Astrid Båhl|John Savio]. #
3 # I *Garjját* blir [kråker|reinsdyr] til politifolk. Teknikken er [broderi|tresnitt]. #
4 # Sameloven kom i [1987|1937], og Sametinget åpnet i [1989|1939]. #
5 # Den som gjør andre fremmede og spennende, [eksotiserer|dokumenterer] dem. Bedre er å la dem [fortelle selv|stå uten navn]. #`,
  S: [{ n: [1, 5], sp: "Er dette respektfull bruk eller ikke?", k: ["Greit", "Bør unngås"], hint: "Er noen spurt eller nevnt, og er det ditt eget arbeid?", t: `0 # å veve et bånd med et mønster du har laget selv
0 # å nevne kunstneren som inspirerte deg
0 # å skrive hvilket samisk språk et ord er fra
0 # å invitere en samisk kunstner og betale for arbeidet
0 # å brodere en fortelling fra ditt eget liv
1 # å tegne av figurer fra en samisk tromme til en logo
1 # å bruke gákti som utkledning
1 # å trykke mønsteret til en familie på en veske
1 # å skrive om samer bare i fortid
1 # å spille joik som bakgrunnslyd uten å si hvem som joiker` }, { n: [2, 4], sp: "Hvem laget hva?", k: ["Britta Marakatt-Labba", "Máret Ánne Sara", "Joar Nango"], hint: "Broderi, reinskaller og bein, eller arkitektur?", t: `0 # Garjját, kråker som blir til politi
0 # Historjá, nesten 24 meter broderi
0 # små figurer på hvitt lin
1 # Pile o'Sápmi med reinskaller
1 # Goavve-Geabbil i Tate Modern
1 # et teppe av 400 skaller som et flagg
2 # Girjegumpi, et reisende bibliotek
2 # arkitektur av det som finnes på stedet` }],
  rask: `Samenes nasjonaldag # 6. februar # 17. mai|1. mai|8. mars
Sametinget åpnet # 1989 # 1889|1945|2005
Skulle gjøre samer norske # fornorsking # forsoning|frigjøring|folkeskikk
Kråker blir til politi # Garjját # Historjá|Girjegumpi|Okto
Bibliotek som reiser # Girjegumpi # Garjját|Historjá|Mázejoavku
Savios teknikk # tresnitt # broderi|maleri|film
Marakatt-Labbas teknikk # broderi # tresnitt|støping|foto
Masi-gruppen startet # 1978 # 1878|1938|2008
Tegnet flagget fra 1986 # Astrid Båhl # Iver Jåks|John Savio|Aage Gaup
Samisk håndverk # duodji # gákti|lavvo|joik
Verk av reinskaller # Pile o'Sápmi # Garjját|Okto|Historjá
Å gi noe tilbake # tilbakeføring # utlån|innkjøp|magasin`
});

}
