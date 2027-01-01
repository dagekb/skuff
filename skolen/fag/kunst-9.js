/* Skolen: kunst og håndverk, 9. trinn, del 1: metall og plast, digitale maskiner, skulptur og redesign.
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

/* ============================== 1. METALL OG PLAST ============================== */
const ringQ = (r, n) => { const d = r.av([20, 30, 40, 50, 60, 80]), k = n < 3 ? 1 : r.hel(3, 8), ov = r.av([10, 15, 20]), en = 3.14 * d + ov, sv = runde(en * k / 10, 1); return taloppg(r, `Du lager ${k === 1 ? "en ring" : `${k} ringer`} av metalltråd. ${k === 1 ? "Ringen er" : "Hver ring er"} **${d} mm** i diameter, og endene skal overlappe **${ov} mm**. Hvor mye tråd trenger du? Bruk 3,14 for pi.`, sv, [runde((d * k + ov) / 10, 1), runde((3.14 * d * k) / 10, 1), runde((3.14 * d / 2 + ov) * k / 10, 1), runde((3.14 * d * 2 + ov) * k / 10, 1)], "cm", { losning: `Omkretsen er 3,14 · ${d} mm = ${tall(runde(3.14 * d, 1))} mm. Med overlapp blir det ${tall(runde(en, 1))} mm${k > 1 ? ` per ring, og ${k} ringer trenger ${tall(runde(en * k, 1))} mm` : ""}. Det er **${tall(sv)} cm**. Klipp gjerne litt til, for det er lett å korte ned og umulig å forlenge.`, hint: "Finn omkretsen først. Overlappen kommer i tillegg." }); };
const TETT = { aluminium: 2.7, stål: 7.9, kobber: 9 };
const vektQ = (r, n) => { const m = r.trekk(Object.keys(TETT), 2), l = r.av([10, 20, 30]), b = r.av([5, 10]), t = r.av([1, 2]), v = l * b * t / 10, sv = runde(v * TETT[m[0]], 1); if (n < 4) { const lett = TETT[m[0]] < TETT[m[1]] ? m[0] : m[1]; return { type: "valg", sp: `To like store plater er av ${m[0]} og ${m[1]}. Bruk tabellen. Hvor mye veier plata av **${m[0]}** når den er ${tall(v)} cm³?`, fig: F.tabell([["Metall", "Gram per cm³ (avrundet)"], ...Object.entries(TETT).map(([k, x]) => [k, tall(x)])]), svar: `${tall(sv)} g`, feil: r.trekk([...new Set([runde(v * TETT[m[1]], 1), runde(v + TETT[m[0]], 1), runde(v / TETT[m[0]], 1), runde(v * TETT[m[0]] * 10, 1)])].filter(x => x !== sv), 3).map(x => `${tall(x)} g`), losning: `${tall(v)} cm³ · ${tall(TETT[m[0]])} g = **${tall(sv)} g**. Av de to er plata av ${lett} lettest.`, hint: "Hver kubikkcentimeter veier det som står i tabellen." }; }
  return { type: "tall", sp: `En plate av **${m[0]}** er ${l} cm lang, ${b} cm bred og ${t} mm tykk. Hvor mange gram veier den?`, fig: F.tabell([["Metall", "Gram per cm³ (avrundet)"], ...Object.entries(TETT).map(([k, x]) => [k, tall(x)])]), svar: sv, enhet: "g", losning: `${t} mm = ${tall(t / 10)} cm. Volumet er ${l} · ${b} · ${tall(t / 10)} = ${tall(v)} cm³. Vekten er ${tall(v)} · ${tall(TETT[m[0]])} = **${tall(sv)} g**.`, hint: "Gjør om tykkelsen til centimeter før du regner ut volumet." }; };
const PKODE = [[1, "PET", "drikkeflasker"], [2, "HDPE", "flasker til vaskemiddel"], [3, "PVC", "rør og gulvbelegg"], [4, "LDPE", "myke poser"], [5, "PP", "matbokser med lokk"], [6, "PS", "isopor"]];
const kodeQ = (r, n) => { const p = r.trekk(PKODE, 4), x = p[0]; return n < 3 ? { type: "par", sp: "Tallet i trekanten sier hvilken plast tingen er laget av. Hva brukes de ofte til?", fig: F.tabell([["Tall", "Plast"], ...p.map(q => [String(q[0]), q[1]])]), par: p.map(q => [`${q[0]} (${q[1]})`, q[2]]), losning: og(p.map(q => `${q[0]} er ${q[1]}, og brukes til ${q[2]}`)) + ".", hint: "PET kjenner du kanskje fra pantemaskinen. PVC er hard eller myk, og tåler vann i mange år." } : { type: "valg", sp: `Du finner en plastbit med tallet **${x[0]}** i trekanten. Hva forteller tallet?`, svar: `at plasten er av typen ${x[1]}`, feil: r.trekk([`at biten er gjenvunnet ${x[0]} ganger før`, `at den kan brukes trygt i ${x[0]} år til`, `at den er ${x[0]} mm tykk på det tynneste`, `at biten tåler ${x[0]}00 grader i ovnen`], 3), losning: `Tallet er en kode for plasttypen: ${x[0]} er ${x[1]}, som blant annet brukes til ${x[2]}. Det lover ikke at tingen blir gjenvunnet.${x[0] === 3 ? " PVC skal aldri varmes eller laserskjæres, for den lager farlig gass." : ""}`, hint: "Tenk på hva den som sorterer plast, trenger å vite." }; };
lag({
  id: "kh9-hardt", kap: "Materialer og maskiner", navn: "Metall og plast", ikon: "Cu", om: "Bøy, preg, klipp og lodd metall, og finn ut hva slags plast du har.",
  forklar: () => [
    { t: "Bøy en binders fram og tilbake noen ganger. Først blir den stivere, så knekker den. Metall kan **formes uten å sprekke**, men bare til en viss grense. Å finne den grensen er det første du gjør med et nytt materiale.", f: rad([[F.stoffprove("kobber", { b: 120 }), "kobber: mykt, leder strøm"], [F.stoffprove("aluminium", { b: 120 }), "aluminium: lett, mykt"], [F.stoffprove("staal", { b: 120 }), "stål: stivt og sterkt"]], 130) },
    { t: "Noen metaller er **legeringer**, altså blandinger. Messing er kobber og sink. Bronse er kobber og tinn. Kobber blir grønt når det står ute lenge. Belegget heter **irr**, og mange kobbertak er grønne av den grunn." },
    { t: "Metalltråd må holdes i **begge ender** når du knipper den. Den løse biten kan sprette som en pil, så bruk vernebriller. Bøy inn endene til slutt, så ingen stikker seg.", f: F.teknikk("staaltraad", 2, { b: 300 }) },
    { t: "Tynn plate kan **preges**: Legg folien på noe mykt, og trykk et mønster inn fra baksiden. Snu den, og linjene stikker opp. Kantene er skarpe, så brett dem inn eller fil dem.", f: F.teknikk("folie", 2, { b: 300 }) },
    { t: "Ved **lodding** smelter et metall med lavt smeltepunkt og binder to deler. Tinn smelter ved 232 °C. Selve kobbertråden smelter ikke. Varm opp **delene**, og la dem smelte tinnet. Bruk blyfritt loddetinn og avsug, sett bolten i holderen, og vask hendene etterpå.", f: F.teknikk("lodde", 2, { b: 300 }) },
    { t: "Plast er en hel familie. **Termoplast** kan smeltes og formes på nytt. **Herdeplast** har stivnet for godt og kan ikke det. Tallet i trekanten sier hvilken type du har. Vet du ikke hva plasten er, skal den **ikke varmes**. PVC lager farlig gass.", f: F.tabell([["Tall", "Plast", "Vanlig bruk"], ...PKODE.map(x => [String(x[0]), x[1], x[2]])]) },
    { t: "Aluminium er et godt eksempel på hvorfor sortering lønner seg. Å smelte det om tar omtrent **5 %** av energien det tar å lage nytt. Det gjelder bare når metallet faktisk havner i riktig dunk." },
    { t: "**Prøv selv (45 minutter):** Du trenger 1 meter myk metalltråd, tang, vernebriller og en blyant. Tegn en hånd, en fugl eller et ansikt med **én** sammenhengende strek. Bøy tråden etter tegningen, og vri den så figuren kan stå.\n\n**Slik vet du at det virker:** Figuren står selv, ingen ender stikker, og noen kan se hva den er fra to sider.", f: F.teknikk("staaltraad", 3, { b: 300 }) }
  ],
  X: [[1.3, 2, 5, ringQ], [1.1, 3, 5, vektQ], [1, 1, 4, kodeQ]],
  N: [{ n: [1, 4], f: (id, b) => F.stoffprove(id, { b: b || 160, alt: "En materialprøve" }), navn: "Hvilket materiale viser prøven?", vis: x => `Hvilken prøve viser **${x}**?`, hva: "Hvilket materiale passer beskrivelsen til?", b: 120, l: `1 # kobber # kobber # rødbrunt, mykt og godt til å lede strøm
1 # aluminium # aluminium # lett, sølvgrått og lett å smelte om igjen # staal
1 # plast # plast # laget mest av olje og gass, og finnes i mange typer
1 # staal # stål # sterkt og stivt, laget av jern med litt karbon # aluminium
2 # glass # glass # gjennomsiktig og hardt, og går i skår
2 # metalltraad # metalltråd # tynn og bøyelig, god til å tegne med i rommet` }, { n: [1, 5], f: (id, b) => F.verktoy(id, { b: b || 150 }), navn: "Hva heter verktøyet?", vis: x => `Hvilket verktøy er en **${x}**?`, om: "Hva brukes verktøyet til?", hva: "Hvilket verktøy er dette?", b: 120, l: `1 # avbitertang # avbitertang # kutter tråd med to skarpe kjever som møtes
1 # nebbtang # nebbtang # griper og bøyer små løkker med lange, smale kjever # kombinasjonstang
2 # blikksaks # blikksaks # klipper tynn metallplate
2 # metallsag # metallsag # sager av rør og bolter med et fintannet blad
2 # fil # fil # tar bort skarpe kanter på metall
3 # loddebolt # loddebolt # varmer to deler så loddetinnet smelter mellom dem
3 # kombinasjonstang # kombinasjonstang # griper, bøyer og kutter med samme tang # nebbtang avbitertang` }],
  T: `2 # Tegn en fugl med én sammenhengende strek, som om den skal bøyes i metalltråd. # Streken er aldri brutt|Fuglen har hode, kropp og hale|Streken krysser seg selv høyst to ganger # En strek som ikke brytes, kan bøyes av én bit tråd. Jo færre kryss, jo lettere blir den å holde stødig. # # liggende
4 # Tegn et mønster som skal preges i folie. Vis med piler hva som skal stikke opp. # Mønsteret er stort nok til å treffe med en stump pinne|Det er minst 5 mm mellom strekene|Pilene viser hva som er høyt # Små detaljer forsvinner når folien trykkes. God plass mellom linjene gjør at hver av dem fanger lyset. # # kvadrat`,
  Q: `1 # Hvorfor holder du i begge endene når du knipper metalltråd? # så den korte biten ikke spretter ut i rommet # så tråden ikke blir varm av tanga|så du får et penere og rettere kutt|så tanga ikke sløves så fort # Den korte biten kan fly av sted med stor fart. Vernebriller hører også med. # Hva skjer med den korte biten? # t:staaltraad.1
1 # Hva må du gjøre med endene på en ferdig figur av metalltråd? # bøye dem inn # la dem stikke rett ut|male dem i en annen farge|klippe dem på skrå, så de blir spisse # En ende som er bøyd til en liten løkke, stikker ingen og henger ikke fast i klær. # Hvem kan ta på figuren?
1 # Hvilket metall er rødbrunt og brukes mye i ledninger? # kobber # tinn|aluminium|stål # Kobber leder strøm svært godt og er mykt nok til å trekkes ut til tråd. # Tenk på fargen inni en ledning.
1 # Hva er lurt å ha på når du klipper i metall? # vernebriller # hørselsvern|våte hansker|løse ermer # Små biter kan sprette mot øynene. # Hvilken del av kroppen er mest utsatt?
1 # Hvorfor er kantene på en tynn metallplate farlige? # De er skarpe som kniver. # De blir varme av å ligge i lyset.|De leder strøm fra bordplata.|De ruster så fort du tar på dem. # Fil kanten, brett den, eller bruk hansker når du bærer plata. # Hva kan du sammenlikne en tynn metallkant med?
2 # Hva er **bronse** laget av? # kobber og tinn # kobber og sink|jern og karbon|aluminium og stål # Bronse er kobber og tinn. Kobber og sink heter messing, og jern med litt karbon er stål. # Den andre kjente blandingen med kobber heter messing.
2 # Et kobbertak har blitt grønt. Hva har skjedd? # Kobberet har reagert med lufta og fått et belegg av irr. # Noen har malt det for å verne mot rust.|Det har vokst mose og alger over hele taket.|Kobberet er byttet ut med messing. # Irr dannes når kobber står ute. Belegget verner metallet under. # Hva skjer med mange metaller i regn og luft?
2 # Hva skjer når du bøyer den samme biten metalltråd fram og tilbake mange ganger? # Den blir stiv og knekker. # Den blir mykere og lengre for hver gang.|Den smelter der den bøyes.|Ingenting, metall tåler alltid å bøyes. # Metallet hardner der det bøyes, og til slutt sprekker det. Bestem formen før du bøyer. # Prøv å se for deg en binders. # s:metalltraad
2 # Hva betyr det at en plast er en **termoplast**? # Den kan smeltes og formes på nytt. # Den holder maten varm i mange timer.|Den er laget av planter, ikke av olje.|Den tåler all slags varme uten å endre seg. # «Termo» har med varme å gjøre. Herdeplast kan ikke formes på nytt når den først har stivnet. # Hva har «termo» med å gjøre?
2 # Hva skal ligge under folien når du preger et mønster? # noe som gir litt etter # en hard steinplate|en kald metallplate|en rutete bit sandpapir # Folien trenger plass til å bule. En bunke avispapir eller filt er passe mykt. # Hva må folien kunne gjøre? # t:folie.2
3 # Hvor skal loddebolten holdes? # mot delene som skal bindes, til de er varme nok # mot loddetinnet, så det drypper ned|i lufta like over delene|mot bordet, så varmen fordeler seg # Er delene varme nok, flyter tinnet utover dem. Drypper du tinn på kalde deler, fester det dårlig. # Hva må være varmt for at tinnet skal feste? # t:lodde.2
3 # Loddingen ser ut som en matt kule som ligger oppå tråden, og den løsner lett. Hva var trolig feil? # Delene var for kalde da tinnet ble lagt på. # Det ble brukt for lite kraft da den ble trykket ned.|Tinnet var blyfritt, og da fester det aldri.|Tråden var av kobber, som ikke kan loddes. # En god lodding flyter ut og blir blank. En kule betyr at tinnet stivnet før det festet seg. # Hva gjør tinn på et varmt og på et kaldt underlag?
3 # Hvorfor kan tinn binde to kobbertråder uten at trådene smelter? # Tinn smelter ved en mye lavere temperatur enn kobber. # Tinn er sterkere enn alle andre metaller.|Kobber kan ikke smelte i det hele tatt.|Tinnet er et lim som tørker i lufta. # Tinn smelter ved 232 °C. Kobber må bli over 1000 °C. # Sammenlikn smeltepunktene.
3 # Du vil lage et smykke. Hvilket metall bør du unngå? # et med nikkel i # rent kobber|rent sølv|aluminium # Nikkel kan gi allergi. Såkalt nysølv kan inneholde nikkel. # Hva kan huden reagere på?
3 # Hvorfor skal ukjent plast ikke varmes? # Den kan gi fra seg giftig gass som du puster inn. # Den kan bli så sterk at den ikke lar seg klippe.|Den blir alltid gjennomsiktig.|Den kan ikke smeltes uansett. # PVC gir blant annet saltsyregass. Finn tallet i trekanten, og spør læreren. # Tenk på hva du puster inn.
4 # Hvorfor sparer vi så mye energi på å gjenvinne aluminium? # Å smelte det om tar rundt 5 % av energien som nytt krever. # Gjenvunnet aluminium er lettere å frakte langt.|Gammelt aluminium trenger ikke å smeltes.|Nytt aluminium lages av olje, som er dyrt. # Å lage aluminium av malm krever svært mye strøm. Når metallet først er laget, trengs det mest varme nok til å smelte det. # Hva må gjøres for å få metallet ut av malmen? # s:aluminium
4 # En sykkelramme skal være lett. Hvilken egenskap ved aluminium er da viktigst? # Det veier lite for hver kubikkcentimeter. # Det er sølvgrått og ser moderne ut på bilder.|Det blir ikke grønt av regn, slik kobber blir.|Det kan preges med en stump pinne. # Aluminium veier omtrent en tredel så mye som stål. Derfor kan rørene være tykkere uten at sykkelen blir tung. # Hva spør oppgaven etter: farge, vekt eller form?
4 # En krok av plast på veggen har **knekt**. En krok av stål på samme sted har **bøyd seg**. Hva er nyttig med at stålet bøyde seg? # Du får et varsel om at det henger for mye på den. # Du kan henge mer på den etterpå.|Du ser at stål er svakere enn plast.|Du slipper å skru den fast igjen. # Et materiale som gir etter litt først, viser at det er for tungt. Det som er sprøtt, ryker uten varsel. # Hva ser du før det går galt?
4 # Hva er **mest** sant om tallet i trekanten på plast? # Det sier hvilken type plast det er. # Det sier at tingen garantert blir gjenvunnet.|Det sier hvor mange ganger den kan brukes.|Det sier hvor mye av den som er laget av planter. # Om plasten blir til noe nytt, avhenger av hvor den havner og hva anlegget kan bruke. # Hva trenger den som sorterer, å vite?
5 # Du skal lage en krok til en våt håndduk på et bad. Hvilket valg har den beste begrunnelsen? # rustfritt stål, fordi det tåler vann og vekt # vanlig ståltråd, fordi den er stiv og nesten gratis|preget folie, fordi mønsteret pynter opp|papp med lakk, fordi papp er lett å forme # Kroken må tåle både fukt og belastning i mange år. Vanlig stål ruster, folie bøyer seg, og papp mykner. # Skriv ned to ting kroken må tåle.
5 # Gruppa vil smelte plastkorker til en ny plate med et vanlig strykejern og bakepapir. Hva er det første som må avklares? # hvilken type plast det er, og om rommet luftes godt nok # hvilke farger som blir finest sammen i plata|hvor stor plata må være for å fylle ramma|om korkene kan vaskes i oppvaskmaskin # Bare kjent plast skal varmes, og bare med god lufting og etter avtale med læreren. Mange korker er av PE eller PP, men tallet må sjekkes. # Hva kan gå galt når plast varmes?
5 # En produsent skriver: «Laget av plast som **kan** gjenvinnes, altså helt uten avfall.» Hva er svakheten? # «Kan» betyr ikke at det skjer. # Plast kan aldri gjenvinnes av noen.|Alt som er av plast, er avfall fra før.|Bare metall har tall i en trekant. # Det må samles inn, sorteres og finnes noen som bruker det. Spør: Hvor stor del blir faktisk til noe nytt? # Se på det lille ordet «kan».
5 # Du skal feste et håndtak av messing på et skrin av tre. Hva er best når skrinet skal kunne **repareres** senere? # små skruer # sterkt lim i hele flata|loddetinn mellom messingen og treet|spiker som bankes flat på innsiden # Skruer kan tas ut, og delen kan byttes. Lim og flatbanket spiker ødelegger ofte treet når de skal løsnes. Lodding fester ikke i tre. # Hva kan tas fra hverandre uten skade?
5 # To skåler er like store. Den ene er av tynt, preget metall med riller, den andre av glatt metall med samme tykkelse. Den med riller er stivere. Hvorfor? # Formen stiver av, slik en brettet papirremse gjør. # Rillene har gjort metallet dobbelt så tykt overalt.|Preging gjør om metallet til en legering.|Glatt metall er alltid av dårligere kvalitet. # Når flata får høyde, blir den vanskeligere å bøye. Det samme skjer i bølgepapp og bølgeblikk. # Hva skjer med et papir når du bretter det i trekkspill?`,
  P: `1 # Skarpe metallkanter files eller brettes. # Tynt metall kan ikke skjære deg, fordi det er så mykt.
1 # Metalltråd kan brukes til å tegne i rommet. # Metalltråd kan bare brukes til å binde ting sammen.
2 # Messing er en blanding av kobber og sink. # Messing er et grunnstoff, slik gull er.
2 # Metall blir hardere der det bøyes mange ganger. # Metall blir mykere jo flere ganger du bøyer det.
3 # Loddetinn smelter lettere enn kobber. # Når du lodder, må begge delene smelte.
3 # Bruk blyfritt loddetinn og avsug. # Røyken fra lodding er bare vanndamp.
4 # Aluminium kan smeltes om med lite energi. # Det tar like mye energi å gjenvinne aluminium som å lage nytt.
4 # Plast er mange ulike stoffer. # All plast tåler det samme og kan smeltes sammen.
5 # Skruer gjør det lettere å bytte en del. # Lim er alltid best når noe skal vare lenge.
5 # En form med riller kan være stivere enn en glatt. # Bare tykkelsen avgjør hvor stiv en plate er.`,
  B: `1 # legering # blanding av to eller flere metaller
1 # irr # grønt belegg på kobber som står ute
1 # prege # trykke et mønster inn så det stikker opp
2 # termoplast # plast som kan smeltes og formes på nytt
2 # herdeplast # plast som har stivnet for godt
2 # messing # kobber blandet med sink
3 # lodding # å binde metaller med et annet metall som smelter lettere
3 # smeltepunkt # temperaturen der et stoff blir flytende
3 # emalje # glass som er smeltet fast på metall
4 # korrosjon # at metall brytes ned av vann og luft
4 # tetthet # hvor mye hver kubikkcentimeter veier
5 # sprø # knekker uten å bøye seg først
5 # duktil # kan strekkes og bøyes uten å ryke`,
  K: `1 # Du lager en figur av metalltråd. Hva er en god rekkefølge? # tegn figuren med én strek|klipp tråden med litt ekstra lengde|bøy de store formene|legg til detaljene|bøy inn endene # # Hva er vanskeligst å endre etterpå?
2 # Du skal prege et mønster i folie. Sett stegene i rekkefølge. # legg tegningen oppå folien, på mykt underlag|trykk linjene gjennom tegningen|ta bort tegningen og form flatene fra baksiden|snu folien|brett inn kantene # # Kantene er lettest å brette når mønsteret er ferdig.
3 # Du skal lodde to kobbertråder, og avsuget er på. Hva er en god rekkefølge? # tvinn trådene sammen|varm trådene med bolten|før tinnet mot trådene|sett bolten i holderen|vask hendene # # Tinnet kommer etter varmen.
5 # Du finner en ukjent plastbit og vil bruke den i verkstedet. Hva er en god rekkefølge? # se etter tallet i trekanten|slå opp hva plasten tåler|spør læreren|prøv på en liten bit|lag den ferdige delen # # Kunnskap før varme, liten prøve før stor.`,
  Y: `1 # Når du knipper tråd, holder du i [begge ender|den ene enden], og du har på [vernebriller|hørselsvern]. #
2 # [Bronse|Messing] er kobber og tinn. [Messing|Stål] er kobber og sink. #
3 # Varm opp [delene|loddetinnet], og la dem smelte [tinnet|kobberet]. #
4 # [Aluminium|Stål] er lett. [Stål|Tinn] er stivt og sterkt og brukes i bærende bjelker. #
5 # En krok som [bøyer seg|er sprø], gir et varsel. En som er [sprø|bøyelig], ryker plutselig. #`,
  S: [{ n: [1, 3], sp: "Er dette et metall, eller er det ikke?", k: ["Metall", "Ikke metall"], hint: "Metaller er blanke når de er pusset, og de leder strøm.", t: `0 # kobber
0 # tinn
0 # aluminium
0 # sink
0 # jern
0 # sølv
1 # plast
1 # glass
1 # porselen
1 # gummi
1 # voks
1 # bjørk` }, { n: [2, 5], sp: "Hva er trygt i verkstedet, og hva er ikke?", k: ["Trygt", "Ikke trygt"], hint: "Tenk på varme, gass og ting som spretter.", t: `0 # sette loddebolten i holderen
0 # bruke avsug når du lodder
0 # file en skarp kant
0 # bøye inn endene på tråden
0 # vaske hendene etter lodding
1 # varme en plast du ikke kjenner # Ukjent plast kan være PVC, som lager farlig gass.
1 # kjenne på loddebolten for å se om den er varm
1 # klippe tråd uten vernebriller
1 # bære en tynn plate etter den skarpe kanten
1 # la loddebolten ligge på papir` }],
  rask: `Kobber og sink # messing # bronse|stål|tinn
Kobber og tinn # bronse # messing|sølv|stål
Grønt på kobber # irr # rust|mugg|emalje
Kan smeltes om igjen # termoplast # herdeplast|porselen|bølgepapp
Klipper metallplate # blikksaks # stoffsaks|fil|nebbtang
Tar skarpe kanter # fil # syl|hammer|svamp
Kan gi allergi i smykker # nikkel # sølv|gull|kobber
Glass på metall # emalje # irr|lakk|lodding
Tar rundt 5 % energi om igjen # aluminium # tre|glass|papir
Aldri varm opp # PVC # tinn|kobber|voks
Trykk mønster i folie # prege # lodde|sage|file
Smelter ved 232 °C # tinn # kobber|jern|glass`
});

/* ============================== 2. LASERKUTTER, 3D-SKRIVER OG DIGITALT BRODERI ============================== */
const lagQ = (r, n) => { const h = r.av([12, 18, 24, 30, 36, 48, 60]), t = r.av([.1, .2, .3]), ant = Math.round(h / t); if (n < 3) return taloppg(r, `En figur er **${h} mm** høy. 3D-skriveren legger lag på **${tall(t)} mm**. Hvor mange lag blir det?`, ant, [h * 10 * t, ant / 2, ant * 2, ant + 10, h * 10].map(x => runde(x)), "lag", { losning: `${h} mm : ${tall(t)} mm = **${ant} lag**. Tynnere lag gir jevnere overflate, men flere lag å skrive ut.`, hint: "Hvor mange ganger går laghøyden opp i høyden?" }); const s = r.av([10, 15, 20, 30]), t2 = .1, a2 = h * 10, t1 = .2, a1 = h * 5; return { type: "tall", sp: `En figur er **${h} mm** høy. Hvert lag tar **${s} sekunder**. Hvor mange minutter **lengre** tid tar det med lag på 0,1 mm enn med lag på 0,2 mm?`, svar: runde((a2 - a1) * s / 60, 1), enhet: "min", losning: `Med 0,2 mm blir det ${a1} lag, og med 0,1 mm ${a2} lag. Forskjellen er ${a2 - a1} lag · ${s} s = ${(a2 - a1) * s} s = **${tall(runde((a2 - a1) * s / 60, 1))} minutter**. Spør om du trenger den fine overflaten der ingen ser den.`, hint: "Regn ut antall lag med hver laghøyde først." }; };
const snittQ = (r, n) => { const tykk = r.av([2.7, 2.8, 2.9, 3, 3.1, 3.8, 4]), k = r.av([.1, .2, .3]), sv = runde(tykk - k, 1); if (n < 4) { const l = r.av([60, 80, 100, 120]); return taloppg(r, `Strålen brenner bort en stripe på **${tall(k)} mm**. Du skjærer ut en brikke som er tegnet **${l} mm** bred, og strålen følger midt på streken. Hvor bred blir brikken?`, runde(l - k, 1), [l, runde(l + k, 1), runde(l - 2 * k, 1), runde(l - k / 2, 2)], "mm", { losning: `Strålen tar halve stripen fra hver side: ${tall(k / 2)} mm + ${tall(k / 2)} mm = ${tall(k)} mm. Brikken blir **${tall(runde(l - k, 1))} mm**. Hullet den kom fra, blir tilsvarende større.`, hint: "Halvparten av stripen ligger på innsiden av streken, på begge sider av brikken." }); }
  return taloppg(r, `To plater skal settes sammen uten lim. Plata er målt til **${tall(tykk)} mm**, og strålen brenner bort en stripe på **${tall(k)} mm**. Hvor bredt må sporet **tegnes** for at det ferdige sporet skal bli like bredt som plata?`, sv, [runde(tykk + k, 1), tykk, runde(tykk - 2 * k, 1), runde(tykk + 2 * k, 1)], "mm", { losning: `Et spor blir **bredere** enn tegningen, fordi strålen tar litt på hver side. Tegn det ${tall(tykk)} − ${tall(k)} = **${tall(sv)} mm** bredt. Skjær en prøve med flere bredder før du skjærer alt.`, hint: "Blir et hull større eller mindre når det brennes bort litt på hver side?" }); };
const stingQ = (r, n) => { const l = r.av([60, 90, 120, 150, 180]), s = r.av([2, 2.5, 3]), m = Math.round(l / s), fart = r.av([300, 400, 600]), fl = r.hel(4, 12) * 1000; if (n < 4) return taloppg(r, `En strek i et digitalt broderi er **${l / 10} cm** lang, og hvert sting er **${tall(s)} mm**. Hvor mange sting blir det?`, m, [Math.round(l / 10 / s), Math.round(l * s), m * 2, m + 10, Math.round(l / 10 * s)], "sting", { losning: `${l / 10} cm = ${l} mm. ${l} : ${tall(s)} = **${m} sting**.`, hint: "Gjør om til millimeter først." }); return { type: "tall", sp: `Et merke har **${tall(fl)} sting**. Maskinen syr **${fart} sting i minuttet**, og du bruker 2 minutter på hver av de **3** gangene du bytter tråd. Hvor mange minutter tar det? Rund av til hele minutter.`, svar: Math.round(fl / fart + 6), enhet: "min", losning: `${tall(fl)} : ${fart} ${fl % fart ? "≈" : "="} ${tall(runde(fl / fart, 1))} minutter med sying, og 3 · 2 = 6 minutter til trådbytte. Til sammen omtrent **${Math.round(fl / fart + 6)} minutter**. Færre farger sparer tid.`, hint: "Regn sytiden og trådbyttene hver for seg." }; };
const overQ = (r, n) => { const v = r.av([15, 25, 35, 40, 60, 70, 80, 90]), med = r.sjanse(.4), ok = v <= 45; const V = ["Det går bra uten støtte.", "Det trengs støtte under."]; if (n < 4 || r.sjanse(.5)) return { type: "valg", sp: `En vegg heller **${v}°** ut fra det loddrette. Hva sier tommelfingerregelen om overheng?`, fig: F.sim("lagvis", { lag: .2, overheng: 45, stotte: "uten" }), svar: V[ok ? 0 : 1], feil: [V[ok ? 1 : 0], "Vinkelen betyr ingenting.", "Delen må lages i metall."], losning: `Grensen ligger omtrent på 45°. Ved ${v}° ${ok ? "hviler hvert lag nok på det forrige" : "henger for mye av hvert lag i løse lufta, og plasten siger"}. Prøv ${v}° i modellen.`, hint: "Still inn vinkelen i modellen, og se på plasten." };
  const ant = r.av([[50, .4], [100, .2], [200, .1]]); return { type: "sim", sp: `Still laghøyden så figuren på 20 mm får **${ant[0]} lag**.`, sim: "lagvis", start: { lag: .3, overheng: 30, stotte: "uten" }, bare: ["lag"], maal: { lag: [ant[0], ant[0]] }, riktige: { lag: ant[1], overheng: 30, stotte: "uten" }, losning: `20 mm : ${ant[0]} = **${tall(ant[1])} mm**. ${ant[0] === 200 ? "Mange tynne lag gir jevn overflate, men tar lang tid." : ant[0] === 50 ? "Få, tykke lag går fort, men gir synlige striper." : "Dette er en vanlig mellomting."}`, hint: "Del høyden på antall lag." }; };
const banerKode = [["gjenta 4 { gå 80; snu 90 }", ["gjenta 3 { gå 80; snu 120 }", "gjenta 6 { gå 50; snu 60 }", "gjenta 4 { gå 40; snu 90 }"]], ["gjenta 5 { gå 90; snu 144 }", ["gjenta 5 { gå 60; snu 72 }", "gjenta 4 { gå 80; snu 90 }", "gjenta 3 { gå 90; snu 120 }"]], ["gjenta 6 { gå 50; snu 60 }", ["gjenta 3 { gå 80; snu 120 }", "gjenta 8 { gå 35; snu 45 }", "gjenta 4 { gå 60; snu 90 }"]], ["gjenta 6 { gå 70; gå -70; snu 60 }", ["gjenta 4 { gå 70; gå -70; snu 90 }", "gjenta 6 { gå 50; snu 60 }", "gjenta 3 { gå 70; gå -70; snu 120 }"]], ["gjenta 8 { gå 35; snu 45 }", ["gjenta 6 { gå 50; snu 60 }", "gjenta 5 { gå 60; snu 72 }", "gjenta 3 { gå 80; snu 120 }"]], ["gjenta 3 { gå 90; snu 120 }", ["gjenta 4 { gå 70; snu 90 }", "gjenta 5 { gå 90; snu 144 }", "gjenta 6 { gå 50; snu 60 }"]]];
const baneQ = (r, n) => { const [s, f] = r.av(banerKode), om = r.sjanse(.4); return { type: "kodebilde", slag: "velg", ...(om ? { omvendt: true } : {}), sp: om ? "Broderimaskinen følger dette programmet. Hvilket mønster syr den?" : "Broderimaskinen har sydd dette mønsteret. Hvilket program ga det?", svar: s, feil: f, losning: `«gjenta» sier hvor mange ganger, «gå» hvor lang streken er, og «snu» hvor skarp svingen er. Et mønster er ferdig når nåla er tilbake der den begynte.`, hint: "Tell hvor mange like streker mønsteret har." }; };
lag({
  id: "kh9-fabrikk", kap: "Materialer og maskiner", navn: "Digitale maskiner", ikon: "0,2", om: "Gjør filen klar for laserkutter, 3D-skriver og broderimaskin, og finn feilene før maskinen starter.",
  forklar: () => [
    { t: "En digital maskin gjør nøyaktig det filen sier, også når filen er feil. Derfor er mesteparten av jobben gjort **før** du trykker på start: måle, tegne, prøve lite og rette.\n\nEn nettside kan ikke lære deg opp på maskinen. Den opplæringen får du av læreren på skolens egen maskin." },
    { t: "**Laserkutteren** tar bort materiale. Strålen følger strekene dine og brenner seg gjennom, eller den **graverer** bare overflaten. Lokket skal være lukket og avsuget på, og en voksen er der hele tiden. Noe kan ta fyr.", f: F.bilde("laserkutter", { navn: true }) },
    { t: "Noen materialer skal **aldri** inn i laseren. PVC og vinyl lager saltsyregass. Også ABS, kunstskinn, skumplast, polykarbonat og impregnert tre er ute. Vet du ikke hva det er, er svaret nei.", f: F.tabell([["Vanlig å bruke", "Aldri"], ["papp og papir", "PVC og vinyl"], ["ubehandlet tre", "impregnert tre"], ["støpt akryl", "skumplast og polykarbonat"], ["filt av ull", "kunstskinn"]]) },
    { t: "Strålen har bredde. Stripen den brenner bort, kalles **snittbredde** og er ofte et par tideler av en millimeter. Et spor blir derfor litt videre enn tegningen, og brikken litt mindre. Mål plata også: Kryssfiner som heter «3 mm», kan være 2,8 mm." },
    { t: "**3D-skriveren** bygger lag på lag. Tynne lag gir fin overflate og lang ventetid. Henger noe mer enn omtrent 45° ut fra det loddrette, trengs støtte. Prøv å endre vinkelen.", f: F.sim("lagvis", { lag: .2, overheng: 60, stotte: "uten" }) },
    { t: "**Broderimaskinen** gjør tegningen om til sting. En smal strek kan sys med lange sting ved siden av hverandre, og store flater trenger korte sting i rader. Under stoffet ligger **vlies**, så det ikke rynker seg.", f: F.bilde("broderimaskin", { navn: true }) },
    { t: "Alle tre maskinene trenger det samme fra deg: **riktig størrelse, rene linjer og én liten prøve**. To streker oppå hverandre blir skåret to ganger. En åpen form får ikke noe innside, så programmet vet ikke hva som skal fylles." },
    { t: "**Prøv selv (45 minutter):** Du trenger papp, linjal, papirkniv, skjærematte og blyant. Vær laseren selv: Tegn seks brikker med spor, som kan settes sammen uten lim. Mål tykkelsen på pappen, og skjær **tre prøvespor** med ulik bredde før du bestemmer deg.\n\n**Slik vet du at det virker:** Brikkene holder når du løfter bygget etter én av dem, og de kan tas fra hverandre uten å rives." }
  ],
  X: [[1.2, 1, 5, lagQ], [1.2, 2, 5, snittQ], [1, 2, 5, stingQ], [1, 1, 5, overQ], [.8, 1, 4, baneQ]],
  V: { I: 2.4 },
  I: [{ b: "laserkutter", n: [1, 5], d: `1 # lokk # lokket med vernefilter # holder strålen og røyken inne, og skal være lukket
1 # stopp # nødstoppen # stanser maskinen med en gang når noe går galt
1 # plate # plata # materialet som blir skåret
2 # hode # hodet med linsen # samler lyset i ett punkt og flytter seg langs strekene
2 # avsug # avsuget # trekker røyk og gass ut av maskinen
3 # strale # laserstrålen # brenner bort en smal stripe av materialet` }, { b: "skriver3d", n: [1, 5], d: `1 # spole # spolen med tråd # gir plast til skriveren
1 # dyse # den varme dysen # smelter plasten og legger den i tynne striper
1 # plate # byggeplata # flata som det første laget må feste seg til
2 # lag # lagene # blir synlige som striper på siden når de er tykke
2 # skjerm # skjermen # viser hvor langt utskriften er kommet
3 # skinne # skinnene # styrer hvor hodet beveger seg` }, { b: "broderimaskin", n: [1, 5], d: `1 # naal # nåla # stikker opp og ned på samme sted mens stoffet flyttes
1 # ramme # broderirammen # holder stoffet stramt og flytter det rundt
2 # traad # tråden # må byttes når mønsteret får en ny farge
2 # skjerm # skjermen # viser mønsteret og neste farge
3 # stoff # stoffet med vlies under # vlieset hindrer at stoffet rynker seg` }],
  Q: `1 # Hva gjør en **laserkutter**? # Den brenner seg gjennom med lys. # Den skjærer med en kald kniv.|Den bygger tingen opp lag for lag.|Den fester deler til hverandre med sting. # Lyset samles i ett lite punkt som blir svært varmt. Den kan også bare merke overflaten. # Hva betyr «laser»?
1 # Hva må være på plass før laserkutteren starter? # lukket lokk|avsug på|en voksen til stede # et åpent vindu og en ledig stol|våte hender # Noe kan ta fyr, og røyken skal ut. Derfor er det alltid en voksen der hele tiden. # Tenk på røyk, lys og brann.
1 # Hvorfor skal du vente før du tar på dysen til en 3D-skriver? # Den er fortsatt varm nok til å gi brannsår. # Den må lade opp batteriet sitt først.|Plasten trenger lys for å stivne.|Den kan skrive ut mens du ser bort. # Dysen smelter plast og bruker tid på å bli kald. # Hva gjør dysen med plasten?
1 # Hva er forskjellen på å **gravere** og å **skjære** med laser? # Gravering merker bare overflaten. # Gravering gjøres med kniv og ikke med lys.|Gravering går helt gjennom, skjæring gjør ikke det.|Det er to ord for nøyaktig det samme. # Med mindre kraft eller større fart rekker ikke strålen gjennom plata. # Hva skjer med plata i de to tilfellene?
1 # Hva er **vlies** under et broderi til for? # å holde stoffet stabilt # å gi tråden en sterkere farge|å gjøre nåla skarpere|å lime mønsteret fast uten sting # Uten støtte trekker stingene stoffet sammen, og det bulker. # Hva skjer når du syr tett på et tynt stoff?
2 # Hvilket materiale skal **aldri** i laserkutteren? # vinyl # kryssfiner|bølgepapp|ullfilt # Vinyl er PVC og gir saltsyregass, som er skadelig for både mennesker og maskin. # Hvilket av dem er plast?
2 # Du finner en gjennomsiktig plate uten merking. Den likner på akryl. Hva gjør du? # lar den ligge og finner en plate med kjent type # skjærer en liten bit først for å se hva som skjer|skjærer den med lokket åpent, så du ser den bedre|setter ned farten på maskinen for sikkerhets skyld # Polykarbonat og PVC kan se ut som akryl. Er du i tvil, skal det ikke inn. # Hva vet du sikkert om plata?
2 # Den ferdige brikken fra laseren er litt **mindre** enn på tegningen. Hvorfor? # Strålen har brent bort en smal stripe rundt hele brikken. # Plata har krympet fordi den ble våt.|Målene blir alltid halvert av maskinen.|Skjermen viser ting større enn de er. # Stripen kalles snittbredde. Halvparten av den ligger på hver side av streken. # Hvor ble det av materialet strålen traff?
2 # Hvorfor henger det løse tråder under en bue på 3D-utskriften? # Plasten hadde ikke noe å ligge på mens den stivnet. # Buen ble skrevet ut med for tynne lag.|Skriveren gikk tom for plast akkurat der.|Plasten var av feil farge til å holde seg oppe. # Bratte overheng trenger støtte, eller figuren kan snus. # Hva er det under buen når skriveren kommer dit?
2 # Hvorfor er færre farger praktisk i et digitalt broderi? # Du slipper å bytte tråd så ofte. # Maskinen kan bare sy med én tråd om dagen.|Hver farge gjør stoffet tykkere.|Lyse farger er alltid svakere. # På en maskin med én nål må den stoppes og træs på nytt for hver farge. # Hva må gjøres mellom to farger?
3 # Du skal skjære en ramme med et hull i midten. Hva bør laseren skjære **først**? # hullet # den ytre kanten|begge på likt|det spiller ingen rolle hvor # Er den ytre kanten skåret først, kan delen løsne og flytte seg før hullet er ferdig. # Hva skjer med delen når den ytre kanten er løs?
3 # Filen har to like streker nøyaktig oppå hverandre. Hva skjer? # Laseren følger begge strekene og skjærer to ganger. # Maskinen velger selv den ene av dem.|Streken blir dobbelt så lang.|Strekene opphever hverandre, og ingenting blir skåret. # Kanten blir mer brent og snittet bredere. Slå sammen doble streker før du sender filen. # Maskinen gjør det filen sier.
3 # Hvor bør du legge en figur med flat bunn og smal topp i 3D-skriveren? # med den flate siden ned # med toppen ned, så bunnen blir pen|på skrå, så alle sidene blir like|på høykant uansett form # En stor flate fester bedre til plata, og toppen trenger mindre støtte. # Hva må det første laget feste seg til?
3 # Hvorfor må en form være **lukket** for at broderimaskinen skal fylle den? # Programmet må vite hva som er inne i formen, og hva som er ute. # Åpne former bruker for mye tråd.|Nåla kan bare sy i sirkel.|Stoffet må være helt dekket av rammen. # Er det et hull i omrisset, finnes det ikke noe tydelig inne og ute. # Hva skjer hvis du «heller maling» i en form med hull?
3 # Hva er det beste første prøvestykket når to deler skal klikke sammen? # en liten bit med spor i fire litt ulike bredder # hele den ferdige tingen i dyreste materiale|en tegning i farger av hvordan den skal se ut|bare den delen som er lettest å lage # En prøve med for eksempel 2,6, 2,7, 2,8 og 2,9 mm viser hvilken som sitter best, på fem minutter. # Hva vil du finne ut så billig som mulig?
4 # Hvilken maskin passer best til å lage **ett** nytt hjørne til en gammel plastkasse med rare mål? # 3D-skriveren # laserkutteren|broderimaskinen|vinylkutteren # Hjørnet har form i tre retninger. Laseren skjærer flate deler, og de to andre arbeider på stoff og folie. # Er delen flat eller romlig?
4 # Hva er forskjellen på 3D-utskrift og fresing? # Den ene legger til materiale, og den andre tar det bort. # Den ene er digital, den andre går bare for hånd.|Den ene bruker plast, den andre bruker bare papir.|Den ene er alltid mer nøyaktig enn den andre. # Å sage, frese og skjære tar bort. 3D-skriveren bygger opp, så det blir som regel mindre avkapp. # Hva skjer med materialet i hver av dem?
4 # En klasse vil skrive ut 28 like nøkkelringer, og hver tar 40 minutter. Hva er et godt spørsmål å stille? # Finnes det en raskere måte å lage flate nøkkelringer på? # Hvilken farge er mest populær akkurat nå?|Kan alle stå rundt skriveren mens den går?|Hvor mange nøkkelringer kan én person ha? # 28 · 40 minutter er over 18 timer. Flate nøkkelringer kan laserkuttes i tynn finer på kort tid. # Regn ut hvor lang tid det tar.
4 # Hvorfor velger mange skoler **PLA** til 3D-skriveren? # Den slipper ut mye mindre skadelige partikler enn ABS. # Den er det eneste som finnes på spole.|Den tåler mer varme enn alle andre plasttyper.|Den kan skrives ut uten lufting i små rom. # Også PLA slipper ut små partikler, så rommet må luftes, og du bør ikke sitte rett ved siden av. # Hva kommer det ut når plast varmes?
4 # Et detaljert foto skal bli et brodert merke på 5 cm. Hva bør du gjøre først? # forenkle det til få, store flater # gjøre det mørkere, så stingene synes bedre|la programmet lage ett sting for hver prikk i bildet|velge et tynnere stoff, så det blir plass til mer # Tråden er tykk sammenliknet med detaljene. Få flater med tydelig kant blir lesbare. # Hvor mange detaljer får plass på 5 cm med tråd?
5 # Brikkene i en pappmodell sitter for løst. Du har tegnet sporene like brede som pappen er tykk. Hva bør endres? # Tegn sporene litt smalere. # Tegn sporene litt bredere.|Bruk to lag papp i hver brikke.|Gjør hele modellen større. # Strålen gjør sporet bredere. Trekk fra snittbredden, og prøv på nytt. # Hva gjør strålen med bredden på sporet?
5 # Noen laster ned en fil med en figur fra nettet for å skrive den ut og selge den. Hva må sjekkes? # hva lisensen sier om å selge figuren # om filen er stor nok|om figuren finnes i flere farger|om skriveren er av nyeste type # Den som har laget modellen, bestemmer. Noen lisenser tillater bruk, men ikke salg. # Hvem har laget modellen?
5 # Filen måler 100 mm på skjermen, men delen kommer ut **10 mm** bred. Hva er mest sannsynlig? # Enhetene er ulike i tegneprogrammet og maskinens program. # Materialet krympet i varmen.|Laseren var for svak til å skjære større.|Skjermen er stilt for lyst. # Et tall uten enhet kan leses som mm i ett program og cm eller tommer i et annet. Mål på skjermen i maskinens eget program før du starter. # Hvor mange ganger for liten ble den?
5 # En robot, en laser eller en broderimaskin kan lage tusen like. Hva er det **du** gjør som maskinen ikke gjør? # bestemmer hva som er verdt å lage, og hvorfor # flytter verktøyet mer nøyaktig enn den|gjentar det samme uten å bli trøtt|følger målene i filen til punkt og prikke # Maskinen utfører. Valget av form, bruk og grunn kommer fra mennesker. # Hvilke av disse er maskinen best på?`,
  P: `1 # En voksen skal være ved laserkutteren hele tiden. # Laserkutteren kan gå alene når lokket er lukket.
1 # 3D-skriveren bygger lag på lag. # 3D-skriveren skjærer figuren ut av en plastblokk.
2 # Ukjent plast skal ikke inn i laserkutteren. # All gjennomsiktig plast er trygg å skjære med laser.
2 # Tynne lag tar lengre tid enn tykke. # Tynne lag gjør utskriften raskere.
3 # Et laserskåret spor blir litt bredere enn streken. # Sporet blir alltid nøyaktig så bredt som på tegningen.
3 # Kryssfiner som heter 3 mm, bør måles. # Tykkelsen på en plate er alltid den samme som navnet sier.
4 # Rommet bør luftes også når du bruker PLA. # PLA er laget av planter, så da kommer det ingenting i lufta.
4 # Enkle former blir ofte tydeligst i brodering. # Jo flere detaljer i tegningen, jo bedre blir broderiet.
5 # Å laste ned en modell gir deg ikke rett til å selge den. # Alt som ligger på nettet, kan skrives ut og selges.
5 # Ulike enheter kan gi feil størrelse. # Programmer er alltid enige om hva et tall betyr.`,
  B: `1 # gravere # merke overflaten uten å skjære gjennom
1 # dyse # munningen der den varme plasten kommer ut
1 # vlies # støtte som ligger under stoffet
2 # avsug # trekker røyk og støv bort
2 # støtte # midlertidig materiale under et overheng
2 # vektorfil # tegning laget av linjer med mål, ikke av prikker
3 # snittbredde # stripen som strålen brenner bort
3 # overheng # del som stikker ut over lufta
3 # laghøyde # hvor tykk hver runde med plast er
4 # prøvespor # små spor i flere bredder som viser hva som passer
4 # PLA # plast laget av plantestoffer
5 # lisens # regler for hva du får gjøre med andres verk
5 # avkapp # det som blir til overs når delene er skåret ut`,
  K: `1 # Sett arbeidet med laserkutteren i rekkefølge. # sjekk at materialet er lov å kutte|mål tykkelsen på plata|tegn delene etter målet|legg plata i maskinen|lukk lokket og slå på avsuget|start sammen med læreren # # Når må du vite hva materialet er?
2 # Du skal skrive ut en krok i 3D. Hva er en god rekkefølge? # mål hylla den skal på|bygg formen i programmet|velg laghøyde og støtte|skriv ut|vent til dysen er kald og ta ut kroken # # Mål først, varme til slutt.
3 # Hvordan blir en tegning til et brodert merke? # forenkle tegningen|lukk alle formene|velg stingtype til hver flate|spenn stoff og vlies i rammen|sy en prøve på en rest # # Det digitale først, så stoffet.
4 # Sporene passer ikke. Hva er en god rekkefølge for å løse det? # mål tykkelsen på plata|skjær prøvespor i flere bredder|finn det som sitter best|rett alle sporene i filen|skjær delene på nytt # # Hva må du vite før du endrer filen?`,
  Y: `1 # 3D-skriveren [legger til|tar bort] materiale. Laserkutteren [tar bort|legger til]. #
2 # Tynne lag gir [jevnere|grovere] overflate og [lengre|kortere] tid. #
3 # Strålen brenner bort en stripe. Et hull blir [større|mindre], og brikken blir [mindre|større]. #
4 # Skjær [hullene|den ytre kanten] først, så delen ligger i ro mens [resten|lokket] blir skåret. #
5 # Blir delen ti ganger for liten, er det trolig [enhetene|fargene] som er ulike. Mål i [maskinens eget program|et foto] før du starter. #`,
  S: [{ n: [1, 5], sp: "Kan materialet brukes i en laserkutter på skolen?", k: ["Vanlig å bruke", "Aldri"], hint: "Se opp for plast som lager gass, og for ukjente og behandlede materialer.", t: `0 # papp
0 # tegnepapir
0 # ubehandlet bjørk
0 # støpt akryl
0 # filt av ull
0 # kryssfiner med kjent lim
1 # PVC # PVC gir saltsyregass når den blir varm.
1 # vinyl
1 # skumplast
1 # kunstskinn
1 # impregnert tre
1 # en ukjent plastplate
1 # polykarbonat` }, { n: [2, 5], sp: "Hvilken maskin passer best til jobben?", k: ["Laserkutter", "3D-skriver", "Broderimaskin"], hint: "Er tingen flat, romlig eller av stoff?", antall: 6, t: `0 # et puslespill i finer
0 # en sjablong i papp
0 # flate brikker med spor
0 # et skilt med gravert tekst
1 # en krok med rundet form
1 # en knott til en ovn
1 # en brikke som passer til en hånd
1 # et lite tannhjul i plast
2 # et merke på en caps
2 # navnet ditt på et håndkle
2 # et mønster på en jakkelomme
2 # en lapp over et hull i buksa` }],
  rask: `Merker bare overflaten # gravering # skjæring|støping|liming
Stripen laseren tar # snittbredde # laghøyde|margin|overheng
Under broderiet # vlies # finer|folie|sandpapir
20 mm med lag på 0,2 mm # 100 lag # 40 lag|10 lag|400 lag
30 mm med lag på 0,3 mm # 100 lag # 90 lag|9 lag|300 lag
Aldri i laserkutteren # vinyl # papp|finer|ullfilt
Grense for overheng # ca. 45° # ca. 5°|ca. 90°|ca. 180°
Vanlig plast på skolen # PLA # PVC|gummi|harpiks
Bygger lag på lag # 3D-skriver # fres|laserkutter|sag
Skjæres først # hullene # ytterkanten|ingenting|rammen
Trekker ut røyken # avsuget # linsen|lokket|skjermen
Tegning av linjer og mål # vektorfil # foto|lydfil|regneark`
});

/* ============================== 3. SKULPTUR, RELIEFF OG INSTALLASJON ============================== */
const formQ = (r, n) => { const l = r.av([8, 10, 12, 15, 20]), b = r.av([5, 6, 8, 10]), h = r.av([2, 3, 4]), v = l * b * h; if (n < 4) return taloppg(r, `En støpeform er **${l} cm** lang, **${b} cm** bred og skal fylles **${h} cm** høyt. Hvor mye gips er det plass til?`, runde(v / 1000, 3), [runde(v / 100, 2), runde((l + b + h) / 100, 2), runde(v / 2000, 3), runde(v * 2 / 1000, 3)], "liter", { losning: `${l} · ${b} · ${h} = ${v} cm³. 1000 cm³ er 1 liter, så det blir **${tall(runde(v / 1000, 3))} liter**. Bland litt mer enn du trenger, for en halvfull form kan ikke fylles pent etterpå.`, hint: "Regn volumet i kubikkcentimeter, og del på 1000." }); const kl = r.av([20, 30, 40]), sv = Math.round(v * (100 - kl) / 100); return { type: "tall", sp: `Formen er **${l} · ${b} · ${h} cm**. En figur i midten tar **${kl} %** av plassen og skal ikke fylles. Hvor mange kubikkcentimeter gips trengs?`, svar: sv, enhet: "cm³", losning: `Hele formen rommer ${l} · ${b} · ${h} = ${v} cm³. ${100 - kl} % av det er **${tall(sv)} cm³**, altså ${tall(runde(sv / 1000, 3))} liter.`, hint: "Regn ut hele formen først. Hvor mange prosent er igjen?" }; };
const storreQ = (r, n) => { const h = r.av([10, 15, 20, 25]), f = r.av([2, 3, 4]), g = r.av([200, 300, 400, 500]); if (n < 4) return taloppg(r, `Modellen er **${h} cm** høy. Den ferdige skulpturen skal ha samme form og bli **${h * f} cm** høy. Hvor mange ganger så mye **materiale** trengs når begge er massive?`, f ** 3, [f, f * f, f * 4, f ** 3 * 2, f + 2], "ganger", { losning: `Høyde, bredde og dybde blir alle ${f} ganger så store: ${f} · ${f} · ${f} = **${f ** 3}**. Derfor er store skulpturer nesten alltid hule.`, hint: "Det er ikke bare høyden som vokser." }); return { type: "tall", sp: `En massiv leirmodell på ${h} cm veier **${g} gram**. Du lager den samme formen **${f} ganger** så høy, også massiv. Hvor mange kilo veier den?`, svar: runde(g * f ** 3 / 1000, 1), enhet: "kg", losning: `Volumet blir ${f} · ${f} · ${f} = ${f ** 3} ganger så stort. ${g} g · ${f ** 3} = ${tall(g * f ** 3)} g = **${tall(runde(g * f ** 3 / 1000, 1))} kg**. Bygg den hul, eller rundt et skjelett.`, hint: "Vekten følger volumet, ikke høyden." }; };
const veltQ = (r, n) => { const [vekt, fot, v] = r.av([["midt", 8, 23], ["midt", 10, 28], ["midt", 12, 33], ["oppe", 10, 19], ["oppe", 12, 23], ["nede", 6, 30], ["nede", 8, 38], ["nede", 10, 44]]); return { type: "sim", sp: `Skulpturen din er tyngst **${{ midt: "på midten", oppe: "øverst", nede: "nederst" }[vekt]}**. Den skal tåle å vippes minst **${v}°** før den velter. Gjør sokkelen bred nok.`, sim: "taarn", start: { fot: 3, vekt, vind: 0 }, bare: ["fot"], maal: { vinkel: [v, 90] }, riktige: { fot, vekt, vind: 0 }, losning: `Med ${fot} cm sokkel tåler den ${v}°. Tyngdepunktet må da flyttes lenger før det kommer utenfor kanten.${vekt === "oppe" ? " Når tyngden ligger øverst, må sokkelen være bredere." : vekt === "nede" ? " Tyngde nederst gjør at en smal sokkel holder." : " Du kunne også lagt noe tungt nederst."}`, hint: "Gjør foten litt bredere om gangen, og les av vinkelen." }; };
const verk9 = (id, o = {}) => F.kunstverk(id, { alt: "En skulptur", maks: 300, ...o });
const RUNDT = ["trett", "vigeland_ibsen", "boccioni", "hiawatha", "nataraja", "flodhest", "hatshepsut"], RELI = ["benin_plate", "babylon_love"], FLATT = ["melkepiken", "vannliljer", "nattevakten"];
const typeQ = (r, n) => { const rel = r.sjanse(.35), id = r.av(rel ? RELI : RUNDT), K = F.KUNST[id]; if (n < 3) return { type: "valg", sp: "Se på bildet. Hva slags form er dette?", fig: verk9(id), svar: rel ? "relieff" : "friskulptur", feil: [rel ? "friskulptur" : "relieff", "collage", "glassmaleri"], losning: [{ t: rel ? `Formene stikker opp fra en flate og er festet til den. Det er et **relieff**.` : `Formen står fritt, og du kan gå rundt den. Det er en **friskulptur**.`, f: F.kunstverk(id, { tittel: true, maks: 260 }) }], hint: "Kan du gå helt rundt formen, eller sitter den fast i en flate?" }; const andre = rel ? r.trekk(RUNDT, 3) : [...RELI, r.av(FLATT)]; return { type: "valg", sp: rel ? "Hvilket av verkene er et **relieff**?" : "Hvilket av verkene er en **friskulptur**, altså noe du kan gå rundt?", svar: { f: F.kunstverk(id, { liten: true, alt: "Et kunstverk" }) }, feil: andre.map(x => ({ f: F.kunstverk(x, { liten: true, alt: "Et kunstverk" }) })), losning: `${K.t} er laget av ${K.teknikk}. ${rel ? "Formene sitter fast i en flate eller vegg." : "Formen står for seg selv og har en bakside."}`, hint: "Se etter en bakgrunn som formene vokser ut av." }; };
lag({
  id: "kh9-skulptur", kap: "Materialer og maskiner", navn: "Skulptur, relieff og installasjon", ikon: "360°", om: "Bygg opp, ta bort eller støp, og tenk på alle sidene samtidig.",
  forklar: () => [
    { t: "Et maleri har én side. En skulptur har så mange sider som det finnes steder å stå. Drei den mens du arbeider, ellers får du en fin forside og en glemt bakside.", f: F.kunstverk("trett", { tittel: true, maks: 260 }) },
    { t: "Det finnes tre hovedmåter å lage form på:\n1. **Ta bort**, som når du hugger i stein eller skjærer i tre. Det du har tatt bort, kommer ikke igjen.\n2. **Legge til**, som når du former i leire.\n3. **Støpe**, der noe flytende stivner i en form." },
    { t: "I et **relieff** sitter formene fast i en flate. Høyden trenger ikke å være stor. Noen få millimeter er nok når lyset kommer fra siden, for da får hver kant en skygge.", f: F.kunstverk("benin_plate", { tittel: true, maks: 260 }) },
    { t: "Slik støper du et enkelt relieff:\n1. Trykk mønsteret ned i en plate av leire. Det som er **dypt**, blir **høyt**.\n2. Sett opp en kant rundt.\n3. Bland gips slik det står på posen, og hell sakte.\n4. Vent til gipsen er hard, og ta bort leira.\n\nGips blir varm når den stivner. Den skal **aldri** legges rundt en hånd eller en annen kroppsdel.", f: rad([[F.stoffprove("leirevaat", { b: 120 }), "leireform"], [F.stoffprove("gips", { b: 120 }), "gipsavtrykk"]], 130) },
    { t: "En figur med tynne bein trenger et **skjelett** inni, ofte av ståltråd. Store former bygges hule. Grunnen er regning: Blir en massiv figur dobbelt så høy, trenger den **åtte** ganger så mye materiale.", f: F.tabell([["Så mange ganger høyere", "Så mye mer materiale"], ["2", "2 · 2 · 2 = 8"], ["3", "3 · 3 · 3 = 27"], ["4", "4 · 4 · 4 = 64"]]) },
    { t: "En **installasjon** er laget til et rom. Du går inn i den, og plassen mellom tingene er en del av verket. Kunstneren Ai Weiwei fylte gulvet i et stort museum i London med hundre millioner solsikkefrø i porselen, laget for hånd. Mengden var poenget." },
    { t: "Prøv å la sokkelen bli smalere. Når tyngdepunktet kommer utenfor foten, velter skulpturen. Tenk på dette **før** du fester en tung arm som strekker seg ut.", f: F.sim("taarn", { fot: 8, vekt: "oppe", vind: 6 }) },
    { t: "**Prøv selv (45 minutter):** Du trenger leire på størrelse med en knyttneve, en rund pinne og en lampe. Lag en flat plate på 10 · 10 cm. Form et relieff av noe du ser fra vinduet, med tre høyder: lav, middels og høy. Rør aldri tørt leirstøv. Tørk opp med våt klut.\n\n**Slik vet du at det virker:** Slå av taklyset, og hold lampa lavt fra siden. Alle tre høydene skal gi hver sin tydelige skygge." }
  ],
  X: [[1.1, 2, 5, formQ], [1, 3, 5, storreQ], [.8, 2, 5, veltQ], [1.5, 1, 4, typeQ]],
  T: `2 # Tegn den samme enkle figuren sett forfra, fra siden og bakfra. # Høyden er lik i alle tre|Baksiden viser noe forsiden ikke viser|Tyngden ser ut til å hvile på beina eller sokkelen # Tre tegninger på samme grunnlinje avslører om du har glemt noe. Baksiden bør også ha en form som er verdt å se. # # liggende
4 # Planlegg en installasjon i et tomt rom. Tegn rommet ovenfra, med inngang og veien folk går. # Inngangen er merket|Veien er tegnet med en stiplet linje|Det er minst ett sted der man må stoppe|Et menneske er tegnet inn, så vi ser størrelsen # Den som går gjennom rommet, oppdager verket i en rekkefølge. Veien er like viktig som tingene. # # liggende`,
  Q: `1 # Hva kjennetegner et **relieff**? # Formene stikker opp fra en flate. # Du kan gå helt rundt det.|Det er alltid laget av papir og lim.|Det beveger seg når lufta gjør det. # Mynter er relieffer du har i lomma. # Kjenn på en mynt.
1 # Hvorfor bør du dreie på skulpturen mens du arbeider? # Den som ser på, kan stå på alle kanter av den. # Leira tørker jevnere når den blir ristet.|Da slipper du å lage noen sokkel.|Den blir lettere for hver gang du dreier. # Fra én side ser du bare ett omriss. Når du dreier, oppdager du det som er flatt eller skjevt. # Hvor kan den som ser på, stå?
1 # Hva betyr det å **støpe**? # å la noe flytende stivne i en form # å hugge bort det som er for mye|å sy sammen myke deler|å bøye en plate til en bue # Gips, bronse og betong kan støpes. Formen kan ofte brukes om igjen. # Hva skjer med vann i en isbitform?
1 # Hvorfor skal gips aldri legges rundt en hånd? # Den blir varm når den stivner, og kan gi brannsår. # Den lukter vondt når den blir tørr.|Den blir aldri hard mot huden.|Hånda blir hvit i flere uker. # Trykk hånda i leire i stedet, ta den bort, og hell gipsen i avtrykket. # Hva skjer med temperaturen når gips stivner?
1 # Hva er en **sokkel**? # det skulpturen står på # verktøyet som former øynene|en kopi i mindre størrelse|det tomme rommet under en arm # Sokkelen gir støtte, og den løfter verket opp til blikket. # Hva står under statuen i en park?
2 # Du trykker en stjerne **ned** i leira og heller gips over. Hvordan blir stjernen i gipsen? # Den stikker opp fra flata. # Den blir like dyp i gipsen.|Den blir borte når gipsen stivner.|Den blir farget av leira og ellers flat. # Avtrykket er det motsatte: Dypt blir høyt, og høyt blir dypt. # Hvor renner gipsen når det er et søkk?
2 # Du vil at ordet «HEI» skal stå riktig vei på gipsen. Hvordan må det være i leira? # speilvendt # opp ned|helt likt|bare med prikker # Avtrykket snur høyre og venstre, slik et stempel gjør. # Tenk på et stempel.
2 # Hvordan lager billedhuggeren en skulptur av marmor? # ved å ta bort stein # ved å smelte steinen og helle den i form|ved å legge på lag med våt stein|ved å bøye steinen mens den er varm # Det som er hugget bort, kan ikke settes på igjen. Derfor lages det ofte en modell i leire først. # Kan stein legges til? # a:hiawatha
2 # Hvorfor har mange leirfigurer ståltråd inni? # Tråden bærer de tynne delene, så de ikke siger. # Tråden gjør at leira aldri tørker ut.|Tråden gir leira en finere farge.|Tråden gjør figuren lettere enn luft. # Tråden er et skjelett. Skal figuren **brennes**, må den lages uten tråd, for leira krymper og sprekker rundt metallet. # Hva holder en utstrakt arm oppe?
2 # Vigeland lot steinen være **ru** under hodet til Ibsen. Hva gjør det med ansiktet? # Det ser glattere og mer levende ut. # Det ser ut som et helt annet menneske.|Det gjør at hodet veier mindre.|Det får ansiktet til å forsvinne. # Kontrasten mellom ru og glatt trekker blikket mot ansiktet. # Sammenlikn overflatene. # a:vigeland_ibsen
3 # Relieffet ser helt flatt ut midt på dagen, men tydelig om kvelden. Hva er forskjellen? # Lyset kommer lavt fra siden og gir skygger. # Steinen utvider seg når det blir kaldt.|Fargene i steinen blir sterkere av mørket.|Øynene ser alltid bedre i svakt lys. # Lys fra siden gir skygge ved hver kant. Lys rett forfra visker skyggene ut. # Hva lager skygge?
3 # På denne platen fra kongedømmet Benin er én person større enn de andre. Hva forteller størrelsen? # at han er viktigst # at han står nærmest den som ser|at han var uvanlig høy i virkeligheten|at de andre ble laget senere # Det kalles verdiperspektiv: Størrelsen viser makt, ikke avstand. # Hva kan størrelse bety når det ikke handler om avstand? # a:benin_plate
3 # Boccioni ville vise fart i en skulptur som står helt stille. Hvordan? # Formene strekker seg bakover, som om lufta drar i dem. # Figuren er festet til en motor.|Figuren er malt med striper.|Beina er laget av gummi. # Det ser ut som lufta former kroppen. Futuristene var opptatt av fart og maskiner. # Følg omrisset fra kneet og bakover. # a:boccioni
3 # Skeibrok viste en ung kvinne som har sovnet av arbeid. Hva var uvanlig med det i 1882? # Vanlige arbeidsfolk ble sjelden vist som skulptur. # Ingen hadde laget skulpturer av kvinner før.|Det var forbudt å lage figurer som satt.|Bronse var ikke oppfunnet ennå. # Før var det oftest guder, konger og helter som fikk stå som skulptur. # Hvem pleide å bli hedret med en statue? # a:trett
3 # Hva er **negativ form** i en skulptur? # tomrommet mellom delene # et motiv som viser noe trist|den delen som er malt svart|en feil som må fylles igjen # I hodepryden fra bamanafolket er hullene mellom linjene like bestemt som selve treet. # Se på det som ikke er der. # a:ciwara
4 # Hva skiller en **installasjon** fra en skulptur på en sokkel? # Rommet og veien du går, er en del av verket. # En installasjon er alltid laget av søppel.|En installasjon må være dyrere å lage.|En skulptur kan ikke stå innendørs. # Du går inn i den, og avstand, lyd, lys og rekkefølge betyr noe. # Hvor står du når du ser den?
4 # Christo og Jeanne-Claude pakket den tyske riksdagsbygningen inn i stoff i 1995. Etter noen uker ble det tatt bort. Hva kan være poenget? # Folk la merke til formen på et bygg de var vant til. # Bygget trengte beskyttelse mot regn og vind.|Stoffet skulle selges som duker etterpå.|Ingen skulle få vite hvor bygget lå. # Når detaljene er skjult, trer den store formen fram. Etterpå er det bare minner og bilder igjen. # Hva ser du når alle vinduer og søyler er dekket?
4 # Olafur Eliasson og geologen Minik Rosing la isblokker fra Grønland på torg i flere byer. Hva sier **materialet** her? # At isen forsvinner, og at det skjer mens vi ser på. # At is er billigere enn stein i store byer.|At torg bør ha bedre belysning om vinteren.|At skulpturer må kunne sitte på. # Isen smelter, og folk kan ta på den og høre den knake. Tallene om klima blir til noe kroppen merker. # Hva skjer med isen i løpet av noen dager?
4 # Du skal lage en figur av tung stein som står på **ett** bein. Hvilken løsning er sikrest? # La en stokk eller et klede støtte ved beinet. # Gjør armene lengre på den ene siden.|Mal beinet i en mørkere farge.|Velg en sokkel som er like smal som foten. # Mange gamle steinfigurer har en trestubbe ved beinet. Den er der for å bære vekten. # Hvor er steinen tynnest?
4 # Bronsefigurer er nesten alltid **hule**. Hva er den beste grunnen? # Det sparer metall og gjør figuren mye lettere. # Det gir en dypere klang når du slår på dem.|Det gjør at de kan bøyes i ny form senere.|Det hindrer fugler i å sette seg på dem. # Vekten øker mye raskere enn høyden. En massiv figur i full størrelse ville veid mange ganger så mye. # Hva skjer med vekten når høyden dobles?
5 # Et verk består av 300 brukte sko plassert på en trapp. Hvilken tolkning har **best** støtte i det du faktisk ser? # Mange mennesker er borte. # Kunstneren liker å gå lange turer.|Skobutikken i nærheten har gått konkurs.|Trappa er for bratt til å gå i med sko. # Skoene er tomme, brukte og mange. Hver av dem har tilhørt noen. En tolkning må kunne vise til ting i verket. # Hva har sko til felles når ingen har dem på?
5 # Klassen vil lage en skulptur av engangsplast som kritiserer engangsplast. Etterpå skal den kastes. Hva er det beste spørsmålet å stille gruppa? # Hvordan kan verket leve videre uten å bli avfall? # Hvilken farge på plasten er finest å se på?|Kan vi kjøpe ny plast så alt blir helt likt?|Hvor kort tid kan vi bruke på å lage den? # Når framgangsmåten sier det motsatte av budskapet, legger folk merke til det. Plast som er samlet inn og leveres til sortering etterpå, henger bedre sammen. # Stemmer måten dere lager den på, med det den sier?
5 # Du skal ta bilde av relieffet ditt til en utstilling. Bildet blir flatt. Hva endrer du **først**? # flytter lampa til siden # øker styrken på blitsen forfra|går lenger unna med mobilen|setter på et varmere filter # Skygger viser høyde. En lampe lavt fra siden gir skygge ved hver kant, og blitsen forfra tar dem bort. # Hva er det bildet mangler?
5 # Et tårn av tre står støtt inne, men velter ute. Tårnet er likt. Hva har **ikke** blitt prøvd? # hvordan det tåler vind fra siden # hvor høyt det er i centimeter|hvilken farge det har i dagslys|hvor lang tid det tok å bygge # Vind skyver, og et høyt tårn blir en lang arm. En bredere fot eller tyngde nederst hjelper. # Hva er forskjellen på inne og ute?`,
  P: `1 # En skulptur bør være interessant fra flere sider. # Baksiden av en skulptur er aldri viktig.
1 # Gips blir varm når den stivner. # Gips er trygt å legge rundt en arm.
2 # Det som er dypt i formen, blir høyt i avtrykket. # Avtrykket blir helt likt formen.
2 # Når du hugger, kan du ikke legge materialet tilbake. # En feil i stein rettes ved å legge på mer stein.
3 # Lys fra siden får fram et relieff. # Et relieff synes best med lys rett forfra.
3 # Tomrom kan være en del av formen. # Hull i en skulptur betyr at den er uferdig.
4 # En installasjon lages ofte til ett bestemt rom. # En installasjon er en skulptur som er montert feil.
4 # Dobbel høyde gir åtte ganger så stort volum. # Dobbel høyde gir dobbelt så stort volum.
5 # Noen kunstverk er ment å forsvinne. # Kunst må vare lenge for å være kunst.
5 # Materialet kan være en del av budskapet. # Materialet har ingenting å si så lenge formen er riktig.`,
  B: `1 # relieff # former som stikker opp fra en flate
1 # friskulptur # form som står fritt, og som du kan gå rundt
1 # sokkel # det en skulptur står på
2 # avtrykk # speilvendt form av noe som har vært trykket ned
2 # støpeform # hul form som fylles med noe flytende
2 # skjelett # stativ inni en figur som holder den oppe
3 # negativ form # tomrommet mellom og rundt delene
3 # verdiperspektiv # størrelsen viser hvor viktig noen er
3 # byste # skulptur av hode og skuldre
4 # installasjon # verk som bruker hele rommet
4 # stedsspesifikk # laget for akkurat ett sted
4 # assemblage # tredimensjonal collage av ting
5 # performance # en handling som er selve verket
5 # land art # kunst som lages i og av naturen`,
  K: `1 # Sett arbeidet med et leirrelieff i rekkefølge. # skisse motivet|kjevle en jevn plate|tegn hovedformene på plata|bygg opp de høyeste delene|legg til detaljer med pinne # # Store former før små detaljer.
2 # Du skal støpe et relieff i gips. Hva er rekkefølgen? # trykk motivet ned i leira|sett en kant rundt|bland gipsen|hell den sakte i formen|vent til den er hard|ta bort leira # # Hva må være klart før du blander gipsen? Den stivner fort.
3 # Hvordan går en modell i leire til å bli en figur i bronse? # figuren formes i leire|det lages en støpeform rundt|formen tømmes og gjøres klar|smeltet bronse helles i|formen tas bort|overflaten files og pusses # # Tenk på hva som er flytende, og når.
4 # Gruppa skal lage en installasjon i trappehallen. Hva er en god rekkefølge? # undersøk hvordan folk går der|velg hva verket skal handle om|prøv med papp og snor på stedet|få godkjent plassering og feste|bygg og monter # # Stedet kommer før løsningen.`,
  Y: `1 # Et [relieff|maleri] stikker opp fra en flate. En [friskulptur|tegning] kan du gå rundt. #
2 # I støping blir det dype [høyt|dypt], og høyre og venstre blir [byttet om|like]. #
3 # Lys fra [siden|rett forfra] gir skygger og viser [høydeforskjellene|fargene]. #
4 # En massiv figur som blir dobbelt så høy, veier [åtte|to] ganger så mye. Derfor bygges store figurer [hule|massive]. #
5 # I en [installasjon|byste] er [rommet|sokkelen] en del av verket, og den som ser, går [inn i|forbi] det. #`,
  S: [{ n: [1, 4], sp: "Hvordan blir formen til?", k: ["Tar bort", "Legger til", "Støper"], hint: "Får du mer materiale, mindre materiale, eller noe flytende som blir hardt?", t: `0 # hugge i marmor
0 # spikke i tre
0 # skjære i kleberstein
1 # forme en figur i leire
1 # lime ting sammen til en figur
1 # legge papirmasjé på et skjelett
2 # helle gips i en form
2 # fylle en form med smeltet bronse
2 # helle betong i en melkekartong` }, { n: [3, 5], sp: "Hva slags kunst er dette?", k: ["Installasjon", "Performance", "Land art"], hint: "Er det et rom, en handling eller et sted i naturen?", antall: 5, t: `0 # et rom fylt med tau som du må gå mellom
0 # hundre lamper som henger i en mørk hall
0 # en sal der gulvet er dekket av porselensfrø
1 # en kunstner går baklengs gjennom byen i en dag
1 # to personer sitter stille mot hverandre foran publikum
1 # en kunstner vasker trappa til museet mens folk ser på
2 # en spiral av stein ut i en innsjø
2 # en sirkel av drivved på ei strand
2 # en strek som er tråkket opp i gresset` }],
  rask: `Stikker opp fra en flate # relieff # byste|friskulptur|fresko
Kan gås rundt # friskulptur # relieff|maleri|fresko
Hode og skuldre # byste # sokkel|relieff|torso
Dypt i form blir # høyt # dypt|flatt|borte
Dobbel høyde, volum # 8 ganger # 2 ganger|4 ganger|6 ganger
Tre ganger høyde, volum # 27 ganger # 3 ganger|9 ganger|12 ganger
Holder figuren oppe inni # skjelett # sokkel|glasur|avtrykk
Lys til et relieff # fra siden # rett forfra|bakfra|ingen
Verk som fyller rommet # installasjon # byste|mynt|akvarell
En handling som er kunst # performance # relieff|støping|collage
Kunst av natur, i natur # land art # popkunst|kubisme|grafikk
Skal aldri i gips # en hånd # et blad|en mynt|et skjell`
});

/* ============================== 4. REDESIGN OG REPARASJON ============================== */
const opp9 = (id, b = 150) => rad([[F.oppsirkulert(id, { vis: "fra", b, alt: "En brukt ting" }), ""], [F.oppsirkulert(id, { vis: "til", b, alt: "Det den ble til" }), ""]], b + 10);
const prisQ = (r, n) => { const [ting, ny9, del] = r.av([["et par jeans", [500, 600, 700, 800], [40, 60, 80]], ["en ryggsekk", [600, 800, 900], [50, 70, 90]], ["en jakke", [900, 1200, 1500], [60, 100, 150]], ["et par joggesko", [800, 1000, 1200], [80, 120, 150]]]), p = r.av(ny9), d = r.av(del), b1 = r.av([50, 80, 100]), b2 = r.av([40, 50, 60]); if (n < 4) return taloppg(r, `Du kjøpte ${ting} for **${p} kr**. Så langt er det blitt brukt **${b1} ganger**. Hva er prisen per gang?`, runde(p / b1, 2), [runde(p / b1 * 2, 2), runde(b1 / p * 100, 2), runde(p / (b1 + 50), 2), runde(p / 10, 2)], "kr", { losning: `${p} : ${b1} = **${tall(runde(p / b1, 2))} kr** per gang. Jo flere ganger, jo lavere blir tallet.`, hint: "Del prisen på antall ganger." }); const for9 = runde(p / b1, 2), sv = runde((p + d) / (b1 + b2), 2); return { type: "tall", sp: `Du kjøpte ${ting} for **${p} kr**, og det ble brukt ${b1} ganger. En reparasjon til **${d} kr** gir **${b2} ganger** til. Hva blir prisen per gang da? Svar med to desimaler.`, svar: sv, toleranse: .01, enhet: "kr", losning: `(${p} + ${d}) : (${b1} + ${b2}) = ${p + d} : ${b1 + b2} = **${tall(sv)} kr** per gang. Uten reparasjon var det ${tall(for9)} kr. ${sv < for9 ? "Reparasjonen gjorde hver gang billigere." : "Her ble prisen per gang litt høyere, men tingen varer lenger."}`, hint: "Legg sammen alt du har betalt, og alle gangene før og etter reparasjonen." }; };
const stoffQ = (r, n) => { const b = r.av([30, 32, 35, 40]), h = r.av([35, 38, 40]), s = r.av([1, 1.5, 2]), fa = r.av([3, 4, 5]), br = b + 2 * s, ho = h + s + fa; if (n < 4) return taloppg(r, `Du syr et nett av et gammelt laken. Det ferdige nettet skal være **${b} cm** bredt, og du trenger **${tall(s)} cm** sømrom på hver side. Hvor bredt klipper du stoffet?`, runde(br, 1), [b, runde(b + s, 1), runde(b - 2 * s, 1), runde(b + 4 * s, 1)], "cm", { losning: `${b} + ${tall(s)} + ${tall(s)} = **${tall(br)} cm**. Sømrommet kommer på begge sider.`, hint: "Hvor mange sider skal sys?" }); return { type: "tall", sp: `Et nett skal bli **${b} · ${h} cm** og sys av to like stykker. Sømrommet er **${tall(s)} cm** på sidene og i bunnen, og falden øverst trenger **${fa} cm**. Hvor mange kvadratcentimeter stoff trenger du til begge stykkene?`, svar: runde(2 * br * ho, 1), enhet: "cm²", losning: `Bredden er ${b} + 2 · ${tall(s)} = ${tall(br)} cm. Høyden er ${h} + ${tall(s)} + ${fa} = ${tall(ho)} cm. To stykker: 2 · ${tall(br)} · ${tall(ho)} = **${tall(runde(2 * br * ho, 1))} cm²**. Remmene kommer i tillegg.`, hint: "Finn bredde og høyde på ett stykke med tillegg først." }; };
lag({
  id: "kh9-redesign", kap: "Materialer og maskiner", navn: "Redesign og reparasjon", ikon: "+1", om: "Reparer, bygg om og bruk opp, og vurder ærlig når det lønner seg.",
  forklar: () => [
    { t: "I norske klesskap henger det i snitt **359 plagg per person**, og omtrent hvert femte blir sjelden eller aldri brukt. Tallet er fra rundt 2016. Det betyr at mye materiale allerede er laget og betalt." },
    { t: "Skill mellom fire ord:\n- **Reparere:** Tingen blir det den var.\n- **Ombruk:** Noen andre bruker den videre som den er.\n- **Redesign:** Du bygger den om til noe nytt.\n- **Materialgjenvinning:** Den males eller smeltes og blir råstoff.\n\nJo mindre du ødelegger av det som alt er laget, jo mer tar du vare på.", f: F.livslop({ ting: "tskjorte", avfall: true }) },
    { t: "Et godt redesign begynner med det gamle: Hva er **sterkt**, hva er **slitt**, og hva er **ferdig laget** alt? Et par jeans har lommer, belteløkker og kraftige sømmer. Veska på tegningen har fått lomma gratis.", f: F.oppsirkulert("jeans", { vis: "begge", navn: true }) },
    { t: "En reparasjon kan skjules, eller den kan synes med vilje. **Synlig reparasjon** bruker en annen farge på tråden eller en lapp som er tenkt som pynt. Den japanske teknikken **sashiko** bruker små, jevne forsting som både styrker og lager mønster.", f: F.reparasjon("jakke", "begge", { navn: true }) },
    { t: "Regn på **pris per gang**. En jakke til 1200 kr som er brukt 300 ganger, har kostet 4 kr per gang. En til 300 kr som er brukt 10 ganger, har kostet 30 kr. Derfor kan en lapp til 60 kr være godt brukte penger.", f: F.tabell([["Pris", "Ganger brukt", "Per gang"], ["1200 kr", "300", "4 kr"], ["300 kr", "10", "30 kr"]]) },
    { t: "Vær ærlig også mot redesignet. Blir den nye tingen aldri brukt, har du bare flyttet problemet og brukt lim og tid. Spør: Hvem skal bruke den, hvor ofte, og kan den tas fra hverandre igjen?" },
    { t: "Siden 1. januar 2025 må alle kommuner sortere ut **tekstilavfall**. Helt og rent går til ombruk. Ødelagt, men tørt og rent, går til tekstilavfall. Vått eller muggent går i restavfallet. Sjekk hvordan det leveres der du bor." },
    { t: "**Prøv selv (45 minutter):** Finn en t-skjorte ingen bruker. Du trenger stoffsaks og nål og tråd. Klipp av ermene og halskanten, sy igjen bunnen, og bruk den som nett.\n\n**Slik vet du at det virker:** Nettet bærer 3 kg i to minutter uten at sømmen glipper. Lag en liten liste: Hva brukte du opp, og hva ble til overs?", f: F.oppsirkulert("tskjorte", { vis: "begge", navn: true }) }
  ],
  X: [[1.3, 2, 5, prisQ], [1.1, 2, 5, stoffQ], [1, 1, 2, (r, n) => { const id = r.av(Object.keys(F.OPPSIRKULERT)), L = F.OPPSIRKULERT[id], a = r.trekk(Object.keys(F.OPPSIRKULERT).filter(x => x !== id), 3); return { type: "valg", sp: `Her er noe som skulle kastes. Hvilken av de nye tingene er laget av det?`, fig: F.oppsirkulert(id, { vis: "fra", b: 170, alt: "En brukt ting" }), svar: { f: F.oppsirkulert(id, { vis: "til", b: 130, alt: "Noe nytt laget av noe gammelt" }) }, feil: a.map(x => ({ f: F.oppsirkulert(x, { vis: "til", b: 130, alt: "Noe nytt laget av noe gammelt" }) })), losning: [{ t: `Se hva som er beholdt: formen, materialet eller deler som alt var laget.`, f: F.oppsirkulert(id, { vis: "begge", navn: true }) }], hint: "Se etter samme materiale, farge eller form." }; }]],
  T: `2 # Tegn av et par jeans, og merk av de fem delene som er mest verdt å bruke om igjen. # Buksa er lett å kjenne igjen|Fem deler er merket med pil|Slitte steder er skravert # Lommer, belteløkker, linning, knapp og glidelås er ferdig laget. Baksiden av låret er ofte minst slitt. # # staaende
4 # Tegn et redesign av en ødelagt paraply. Vis hvilke deler du bruker, og hvilke som blir igjen. # Minst to deler fra paraplyen er brukt|Det går fram hva den nye tingen skal brukes til|Det som blir til overs, er tegnet i et eget hjørne # Stoffet tåler vann, og stengene er lette og stive. Et godt forslag bruker egenskapene, ikke bare utseendet. # # liggende`,
  Q: `1 # Hva betyr **redesign**? # å bygge om noe til noe nytt # å kopiere noe som er populært nå|å smelte om til råstoff|å kjøpe det samme i en ny farge # Du bruker det som finnes, og gir det en ny form eller bruk. # Hva sier «re» foran et ord?
1 # Hva bør du se etter først når du skal redesigne et plagg? # hvilke deler som er hele # hvilket merke det har på lappen i nakken|hvor mye det kostet da det var nytt|om det finnes et likt i butikken # De hele delene bestemmer hva som kan bli til. # Hva kan du bygge på?
1 # Hvorfor er gamle jeans gode å sy en veske av? # Stoffet er sterkt, og lommene er ferdige. # Stoffet er gjennomsiktig.|Stoffet tåler ikke å sys i.|Stoffet er laget av plast alene. # Denim er tettvevd bomull. Lommer og sømmer er også ferdig laget. # Hva tåler en bukse? # s:denim
1 # Hva er en **synlig reparasjon**? # en som er ment å synes # en som ble så dårlig at den må gjøres om|en som bare fagfolk kan gjøre|en som er gjort med usynlig tråd # Tråd eller lapp i en annen farge blir en del av utseendet. # Må en lapp skjules?
1 # En genser er for liten, men hel. Hva er vanligvis best? # la noen andre bruke den # klippe den i biter med en gang|kaste den i restavfallet|legge den bakerst i skapet for godt # Når plagget er helt, blir mest tatt vare på om det brukes videre som det er. # Må den ødelegges for å bli til nytte?
2 # Hvor skal en ødelagt, men **ren og tørr** t-skjorte? # til tekstilavfall # i papiravfallet|til ombruk hos en venn|i restavfallet # Siden 2025 skal alle kommuner sortere ut tekstiler. Hvordan den leveres, varierer. # Den er for ødelagt til å brukes.
2 # Hvorfor er det smart å beholde den opprinnelige falden når du lager nett av en bukse? # Den er alt sydd, og den tåler mye. # Den er alltid i den fineste fargen.|Den gjør at nettet blir vanntett.|Den kan bare klippes av med laser. # Ferdige kanter sparer tid og blir ofte bedre enn det du syr selv. # Hvilket arbeid slipper du?
2 # Et hull på kneet blir reparert med en lapp på **innsiden** og mange små sting over. Hva gjør stingene? # De fester lappen og fordeler draget, så hullet ikke vokser. # De gjør stoffet tynnere, så det blir mykere.|De holder på varmen i kneet.|De viser hvor man skal klippe. # Stingene fordeler draget over en større flate. # Hva skjer rundt et hull når du bøyer kneet?
2 # Hva er forskjellen på **ombruk** og **materialgjenvinning**? # Ved ombruk brukes tingen som den er. # Ombruk er for klær, gjenvinning er for mat.|Ved ombruk blir tingen smeltet om først.|Det er to ord for å kaste i riktig dunk. # Materialgjenvinning bryter tingen ned til råstoff, og det krever mer arbeid og energi. # Må tingen ødelegges i de to tilfellene?
2 # Hva er **sashiko**? # japansk broderi med jevne forsting # et norsk ord for å strikke om en genser|en maskin som maler opp stoff|en måte å farge ull med planter # Stingene ble brukt til å styrke og lappe arbeidsklær, og de ble til mønstre. # Det er en teknikk med nål og tråd.
3 # Du vil bygge om en trepall til benk. Hva må du sjekke **først**? # om treet er behandlet med noe # om pallen har fin farge|om den lukter av tre|om den har like mange bord på hver side # Behandlet eller impregnert tre skal ikke sages og pusses av elever. Se etter merking, og spør læreren. # Hva puster du inn når du sager?
3 # Hvorfor er skruer ofte bedre enn lim når en ting skal kunne repareres? # De kan tas ut igjen uten at treet ødelegges. # De er alltid sterkere enn lim.|De trenger ikke hull i treet.|De gjør tingen lettere å bære. # Når delene kan skilles uten skade, kan én ødelagt del byttes. # Hva må til for å bytte én del?
3 # En lapp løsner i vasken hver gang. Hva er mest sannsynlig? # Kantene på lappen er ikke brettet inn og sydd godt nok. # Tråden har en annen farge enn stoffet.|Lappen er av samme stoff som plagget.|Plagget er vasket med vrangen ut. # Kantene får mest drag. Brett dem inn, og sy tett rundt. # Hvor begynner den å løsne?
3 # Du syr en strekkbar lapp på et stoff som **ikke** strekker seg. Hva kan skje? # Stoffet kan bulke og dra seg rundt lappen. # Lappen blir usynlig etter en vask.|Stoffet blir strekkbart, det også.|Tråden skifter farge av draget. # Stoffer som oppfører seg ulikt, drar i hverandre. Velg en lapp som likner plagget i tykkelse og strekk. # Hva skjer når bare den ene delen strekker seg? # s:strikket
3 # Hva er mest nyttig å skrive på lappen når du gir bort en redesignet ting? # hvordan den vaskes og festes # hvor flink du var da du laget den|hva den opprinnelig kostet|hvilken ukedag den ble ferdig # Da kan den som får den, ta vare på den og reparere den. # Hva trenger den som skal bruke den?
4 # En butikk tar imot brukte klær og gir **rabatt på nye**. Hva er det kritiske spørsmålet? # Fører rabatten til at folk kjøper mer enn før? # Er rabattkupongen trykt på fint papir?|Hvilken farge har kassa klærne legges i?|Hvor mange ansatte har butikken? # Innsamling er nyttig, men kjøper vi mer enn før, blir virkningen mindre. Spør også hvor klærne tar veien. # Hva kan rabatten få deg til å gjøre?
4 # Hva er den **svakeste** begrunnelsen for et redesign? # «Alt som er gammelt, blir bedre når det klippes opp.» # «Skjorta er hel på ryggen, så jeg bruker den delen.»|«Vi trenger poser til garn, og dette stoffet er sterkt.»|«Lommene er ferdige og passer til mobilen.» # En hel ting er ofte mest verdt som den er. Klipp i det ingen vil bruke. # Hvilken av dem sier noe om selve tingen?
4 # Et klesmerke lager en kolleksjon av **avkapp** fra egen fabrikk. Hva er bra, og hva er fortsatt et spørsmål? # Avkapp blir brukt, men hvorfor blir det så mye? # Avkapp er alltid av dårligere stoff enn resten.|Avkapp kan ikke sys, så klærne må limes.|Avkapp betyr at klærne er brukt av noen før. # Å bruke restene er bra. Best er det å tegne mønsterdelene slik at det nesten ikke blir rester. # Er det best å bruke avfall eller å unngå det?
4 # Hvorfor er **blandede fibre**, som bomull og polyester i samme tråd, vanskelige å gjenvinne? # Fibrene sitter sammen og er vanskelige å skille. # Blandede fibre løser seg opp i vann.|Bomull og polyester har alltid ulik farge.|Slike stoffer kan bare lages i hånden. # Hver type trenger sin behandling, og de sitter sammen i samme tråd. # Prøv å tenke deg to farger sand som er rørt sammen.
4 # Du skal lage ti like penal av ti **ulike** gamle skjorter. Hva må du ha for at de skal passe i samme størrelse? # et felles mønster å klippe etter # skjorter fra samme butikk|tråd i ti forskjellige farger|en skjorte som er dobbelt så stor # Mønsteret er likt, stoffet er ulikt. Da blir serien ensartet og hvert penal unikt. # Hva bestemmer størrelsen på delene?
5 # To grupper redesigner stoler. Den ene bytter seteflaten og beholder resten. Den andre sager stolen til en lampe. Hvilken har tatt vare på mest av **arbeidet** som alt var gjort? # den som byttet setet # den som laget lampe|begge like mye, for alt treet er brukt|ingen, for stolene var gamle # Stolens skjøter, vinkler og høyde er fortsatt i bruk. Lampa kan likevel være riktig hvis stolen ikke kunne reddes. # Hva i stolen er vanskelig å lage på nytt?
5 # En reklame sier: «Kjøp vår nye flaske og redd havet.» Du har alt en flaske som virker. Hva er det beste svaret? # Den jeg har, er alt laget og trenger ikke lages på nytt. # Den nye må være bedre, siden den er nyest.|Havet påvirkes ikke av noe vi kjøper.|Jeg bør kjøpe to, så hjelper det dobbelt. # Å bruke det du har, krever ikke nytt materiale. Reklamen hopper over at også den nye må lages og fraktes. # Hva kreves for å lage den nye flaska?
5 # Skolen vil ha et **reparasjonshjørne**. Det har vært åpent i en måned, og nesten ingen kom. Hva bør dere undersøke først? # hvorfor de som har noe ødelagt hjemme, ikke kommer # om hjørnet trenger en dyrere symaskin|om det bør få et kulere navn på engelsk|hvem som er flinkest til å reparere på skolen # Kanskje det er åpent når ingen kan, eller noen er flaue. Finn årsaken før dere bygger ut. # Hvem vet mest om hvorfor de ikke kommer?
5 # Et gammelt familieplagg er slitt. Noen vil sy det om til puter. Hva bør avklares **før** dere klipper? # om noen vil ha det helt, og hva det betyr # om puteformen er rund eller firkantet|om stoffet finnes i butikken i dag|om saksa er skarp nok til tykt stoff # Et klipp kan ikke gjøres om. Noen plagg er minner, håndverk eller en del av en tradisjon. Spør dem det angår. # Hva kan ikke gjøres om?`,
  P: `1 # En lapp kan være pynt. # En reparasjon er bare bra når ingen ser den.
1 # Et helt plagg kan ofte brukes videre av andre. # Klær du har vokst fra, må klippes opp for å bli til nytte.
2 # Ødelagte, rene tekstiler sorteres for seg. # Alle klær skal i restavfallet når de har hull.
2 # Å bruke et plagg lenge har mye å si. # Det viktigste er å kjøpe klær som er merket som miljøvennlige.
3 # Skruer gjør det lettere å ta tingen fra hverandre. # Jo mer lim, jo lettere er en ting å reparere.
3 # Lapp og plagg bør strekke seg omtrent likt. # Hvilket stoff som helst passer som lapp.
4 # Et redesign som aldri blir brukt, hjelper lite. # Alt redesign er bra for miljøet uansett.
4 # Blandede fibre er vanskelige å skille. # Alle klær kan gjøres om til nye klær uten problemer.
5 # Det du alt har, trenger ikke å lages på nytt. # Det er alltid best å bytte ut gammelt med noe som bruker mindre energi.
5 # Å unngå rester er bedre enn å finne bruk for dem. # Så lenge restene brukes, er det ikke noe problem om det blir mange.`,
  B: `1 # reparere # gjøre noe helt igjen
1 # redesign # bygge om noe til noe nytt
1 # ombruk # bruke tingen videre som den er
2 # materialgjenvinning # gjøre avfall om til råstoff
2 # synlig reparasjon # en lapp eller tråd som er ment å synes
2 # sashiko # japanske forsting som styrker og pynter
3 # avkapp # rester som blir igjen når delene er klippet
3 # pris per gang # det tingen kostet, delt på hvor ofte den er brukt
3 # demontere # ta fra hverandre uten å ødelegge
4 # grønnvasking # å framstille noe som mer miljøvennlig enn det er
4 # livsløp # alt fra råvare til avfall
5 # planlagt foreldelse # når noe er laget for å måtte byttes tidlig
5 # reservedel # del som kan kjøpes og byttes alene`,
  K: `1 # Sett det beste først: Hva bør du gjøre med klærne dine? # bruke dem lenge|reparere det som ryker|gi videre det som er helt|levere det ødelagte til tekstilavfall # # Hva tar best vare på det som alt er laget?
2 # Du skal sy nett av en t-skjorte. Hva er rekkefølgen? # vask og stryk skjorta|tegn hvor du skal klippe|klipp av ermer og hals|sy igjen bunnen|prøv med vekt i # # Mål og merk før du klipper.
3 # Du skal redesigne en gammel stol. Hva er en god rekkefølge? # finn ut hva som er galt|ta den forsiktig fra hverandre|bestem hva som kan brukes|tegn den nye løsningen|bygg og prøv den # # Kan du tegne løsningen før du vet hva du har?
5 # Klassen skal lage en salgsserie av brukt stoff. Hva er en god rekkefølge? # undersøk hva folk trenger|samle og sorter stoffet|lag et mønster og én prøve|la noen bruke prøven|rett mønsteret|sy serien # # Én prøve før mange like.`,
  Y: `1 # Å [reparere|redesigne] er å gjøre noe helt. Å [redesigne|reparere] er å lage det om til noe nytt. #
2 # [Rene og hele|Våte og muggne] klær går til ombruk. [Ødelagte og rene|Våte og muggne] klær går til tekstilavfall. #
3 # En jakke til 900 kr som er brukt 300 ganger, har kostet [3 kr|30 kr] per gang. Bruker du den mer, blir tallet [lavere|høyere]. #
4 # Rester kalles [avkapp|sømrom]. Best er det å [unngå|samle på] dem. #
5 # Kan delene [skrus fra hverandre|limes hardere], er tingen lettere å [reparere|kaste]. #`,
  S: [{ n: [1, 4], sp: "Hva er dette et eksempel på?", k: ["Reparasjon", "Ombruk", "Redesign"], hint: "Blir tingen det den var, brukes den som den er, eller blir den noe annet?", t: `0 # stoppe hullet i en sokk
0 # bytte en ødelagt glidelås
0 # lime hanken på en kopp
0 # sy i en knapp som har falt av
1 # selge en jakke på loppemarked
1 # arve skiene til en slektning
1 # kjøpe en brukt sykkel
1 # gi videre en dress som er blitt for liten
2 # lage pute av en skjorte
2 # gjøre en stige om til hylle
2 # sy veske av en bukse
2 # lage blyantholder av en blikkboks` }, { n: [3, 5], sp: "Sier utsagnet noe som kan sjekkes, eller er det bare fine ord?", k: ["Kan sjekkes", "Bare fine ord"], hint: "Finnes det et tall eller en opplysning man kan kontrollere?", t: `0 # 60 % av stoffet er gjenvunnet ull
0 # vi selger reservedeler i ti år
0 # sydd av avkapp fra egen fabrikk
0 # du kan levere den inn og få den reparert
1 # snill mot planeten
1 # laget med omtanke
1 # et grønnere valg
1 # inspirert av naturen
1 # for deg som bryr deg` }],
  rask: `Gjøre helt igjen # reparere # redesigne|gjenvinne|kaste
Bygge om til noe nytt # redesign # ombruk|kopiering|vask
Bruke som den er # ombruk # redesign|gjenvinning|støping
800 kr brukt 200 ganger # 4 kr # 40 kr|2 kr|16 kr
600 kr brukt 50 ganger # 12 kr # 30 kr|6 kr|120 kr
Japanske forsting # sashiko # origami|batikk|makramé
Rester etter klipping # avkapp # sømrom|falder|lapper
Muggen genser # restavfall # ombruk|papir|tekstilavfall
Pynteord uten bevis # grønnvasking # gjenvinning|omsøm|reparasjon
Festet som kan løsnes # skrue # lim|nagle|sveis
Tørt og ødelagt plagg # tekstilavfall # restavfall|ombruk|glass
Ta fra hverandre # demontere # montere|lakkere|støpe`
});

}
