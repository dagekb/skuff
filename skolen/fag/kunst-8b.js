/* Skolen: kunst og håndverk, 8. trinn, del 2: designprosess, funksjon, arbeidstegning og 3D-modell. Formatet står i OPPSKRIFT.md, og planen i plan/kunst-8.js. */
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
  return ferdighet({ fag: "kunst", trinn: 8, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Regneoppdrag: gale svar uten like, og avrunding
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.filter(x => x > 0).map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 6. DESIGNPROSESS ============================== */
const DSTEG = { forsta: ["Forstå", "finne ut hvem som skal bruke tingen, og hva de trenger"], ide: ["Få ideer", "samle mange forslag uten å dømme dem"], skisse: ["Skisse", "tegne raskt for å se hvordan forslagene kan bli"], lage: ["Lage", "bygge en modell som kan prøves"], prove: ["Prøve", "la noen bruke modellen, og se hva som skjer"], forbedre: ["Forbedre", "endre det som ikke virket"] };
const DSIT = { forsta: ["En gruppe intervjuer fem eldre om hva som er vanskelig med handleposer.", "Du måler hvor høyt opp de minste på skolen rekker.", "Dere følger med på hvordan folk går over en plass."], ide: ["Alle skriver tre forslag hver på lapper, og ingen sier hva de synes.", "Gruppa snur problemet: Hvordan kan vi gjøre det enda verre?", "Dere sier høyt alle løsninger dere kommer på, også de rare."], skisse: ["Du tegner seks små utgaver av samme lampe på ti minutter.", "Dere tegner den samme ideen forfra, fra siden og i bruk.", "Du setter piler og stikkord på en rask tegning."], lage: ["Dere bygger en utgave i bølgepapp og teip i full størrelse.", "Du syr en utgave i et gammelt laken før du klipper i det gode stoffet.", "Gruppa skrur sammen en enkel ramme av avkapp."], prove: ["En elev fra en annen klasse bruker modellen mens dere ser på og noterer.", "Dere legger på én bok om gangen til hylla begynner å gi etter.", "To personer med ulik høyde setter seg på stolen."], forbedre: ["Håndtaket flyttes tre centimeter, fordi alle løftet skjevt.", "Dere gjør foten bredere etter at modellen veltet.", "Teksten på knappen byttes, fordi ingen skjønte den."] };
const stegQ = (r, n) => { const alle = Object.keys(DSTEG), k = r.av(alle), x = r.av(DSIT[k]); return { type: "valg", sp: `Hvor i designprosessen er dere?\n\n{lilla:«${x}»}`, svar: DSTEG[k][0], feil: r.trekk(alle.filter(y => y !== k), 3).map(y => DSTEG[y][0]), losning: [{ t: `Her handler det om å ${DSTEG[k][1]}. Steget heter **${DSTEG[k][0].toLowerCase()}**.`, f: F.designsteg({ her: k }) }], hint: "Hva gjør de: spør, foreslår, tegner, bygger, prøver eller endrer?" }; };
const taarnQ = (r, n) => { const [vekt, vind, m, v] = r.av([["midt", 8, 6, 18], ["midt", 12, 9, 27], ["oppe", 8, 7, 14], ["oppe", 12, 10, 20], ["nede", 16, 9, 42]]); return { type: "sim", sp: `Prototypen er tyngst **${{ midt: "midt på", oppe: "øverst", nede: "nederst" }[vekt]}** og skal stå i vindkast på **${vind} m/s**. Finn den **smaleste** foten som holder.`, sim: "taarn", start: { fot: 2, vekt, vind }, vis: ["fot"], maal: { faller: [0, 0], vinkel: [0, v] }, riktige: { fot: m, vekt, vind }, losning: `Med ${m} cm fot står tårnet. Slik prøver designere: De endrer **én ting om gangen**, så de vet hva som hjalp.${vekt === "oppe" ? " Er det tyngst øverst, må foten være bredere." : ""}`, hint: "Øk bredden én centimeter av gangen, og stopp med en gang tårnet står." }; };
const poengQ = (r, n) => { const navn = r.bland(["Skissen med lokk", "Skissen med hjul", "Skissen med hank"]), krav = r.trekk([["lett å bære", 3], ["tåler regn", 3], ["kan lages på skolen", 2], ["billig materiale", 2], ["pen form", 1], ["lett å vaske", 1]], 3), p = navn.map(() => krav.map(() => r.hel(1, 5))), s = p.map(q => q.reduce((a, x, i) => a + x * krav[i][1], 0)); if (new Set(s).size < 3) return poengQ(r, n); const best = s.indexOf(Math.max(...s)), fig = F.tabell([["Krav (vekt)", ...navn.map(x => x.replace("Skissen med ", ""))], ...krav.map((k, i) => [`${k[0]} (×\u00a0${k[1]})`, ...p.map(q => String(q[i]))])]), ut = j => krav.map((k, i) => `${p[j][i]} · ${k[1]}`).join(" + ");
  if (n < 5) return { type: "valg", sp: "Gruppa gir poeng fra 1 til 5 og ganger med hvor viktig kravet er. Hvilken skisse får mest?", fig, svar: navn[best], feil: navn.filter((_, i) => i !== best), losning: navn.map((x, j) => `${x}: ${ut(j)} = ${j === best ? `**${s[j]}**` : s[j]}`).join("\n") + "\nTabellen gjør valget lettere å begrunne, men gruppa må først være enig om vektene.", hint: "Regn ut summen for én kolonne om gangen." };
  const j = r.hel(0, 2); return { type: "tall", sp: `Hvor mange poeng får **${navn[j].toLowerCase()}** når hvert krav ganges med vekten?`, fig, svar: s[j], enhet: "poeng", losning: `${ut(j)} = **${s[j]}**. En slik tabell er en hjelp til å tenke, ikke en fasit.`, hint: "Gang først, og legg sammen etterpå." }; };
lag({
  id: "kh8-designprosess", kap: "Design og arbeidstegning", navn: "Designprosessen", ikon: "1→6", om: "Finn det virkelige problemet, få mange ideer, og bli bedre av å prøve.",
  forklar: () => [
    { t: "Tenk deg en klasse som skal lage en bedre avfallsdunk. Alle begynner å tegne dunker. Så teller noen søppelet på gulvet, og nesten alt ligger **ved døra**. Problemet er ikke dunken, men stedet den står.\n\nDerfor begynner design med å forstå.", f: F.designsteg({ her: "forsta" }) },
    { t: "Sirkelen har seks steg, men du går ikke rundt bare én gang. Ofte går man **tilbake**: Prøven viser en feil, og da må du skissere på nytt. Det er ikke å mislykkes. Det er metoden.", f: F.designsteg({ her: "forbedre" }) },
    { t: "En **kravliste** gjør ønsker om til noe som kan prøves. «Den må være sterk» kan ingen sjekke. «Den skal bære 5 kg i ti minutter» kan alle sjekke.", f: F.tabell([["Ønske", "Krav som kan prøves"], ["ikke for tung", "veier under 800 gram"], ["lett å åpne", "åpnes med én hånd"], ["passe stor", "rommer en A4-perm"], ["holdbar", "tåler 100 åpninger"]]) },
    { t: "Slik får du mange ideer:\n1. Sett klokka på 6 minutter.\n2. Tegn minst åtte små forslag. Ingen forklarer eller dømmer.\n3. Send arket videre, og bygg på andres.\n\nDe første ideene er ofte de alle har. Fortsett litt etter at du tror du er tom.", f: rad([1, 2, 3, 4].map(i => [F.skisse("lampe", i, { b: 120 }), ["rask idé", "med stikkord", "med mål", "ferdig forslag"][i - 1]]), 130) },
    { t: "Kjører du deg fast, kan du spørre: Hva kan jeg **bytte ut**, **kombinere**, **tilpasse**, **endre**, **bruke til noe annet**, **ta bort** eller **snu**? Metoden heter SCAMPER og ble laget av Bob Eberle i 1971.", f: F.tabell([["Spørsmål", "En sekk"], ["Kombinere", "sekk og sitteunderlag"], ["Ta bort", "alle glidelåsene"], ["Snu", "åpningen mot ryggen"]]) },
    { t: "En **prototype** er en enkel utgave som skal gi svar. Lag den av papp, papir eller gammelt stoff, og bestem på forhånd hva du vil finne ut. Prøv her: Hvor smal kan foten være før tårnet velter?", f: F.sim("taarn", { fot: 8, vekt: "midt", vind: 8 }) },
    { t: "Når andre prøver, skal du **se og tie**. Forklarer du hvordan den virker, får du aldri vite om formen forklarer seg selv. En god tilbakemelding sier hva som virker, stiller et spørsmål og foreslår én ting." },
    { t: "**Prøv selv (45 minutter):** Finn noe hjemme som irriterer noen hver dag. Spør to personer om hvordan de løser det nå. Skriv tre krav som kan prøves, tegn åtte små forslag, og bygg det beste i papp.\n\n**Slik vet du at det virker:** En som ikke har hørt om prosjektet, klarer å bruke modellen uten hjelp.", f: F.skisse("krakk", 3, { b: 180 }) }
  ],
  X: [[1.4, 1, 3, stegQ], [1, 3, 5, taarnQ], [1.2, 4, 5, poengQ]],
  T: `2 # Tegn seks små skisser av en knagg på ett ark. Bruk under ett minutt på hver. # Det er seks ulike forslag|Minst ett forslag er uvanlig|Strekene er raske og lette # Små skisser er billige feil. Når forslagene ligger ved siden av hverandre, er det lett å se hvilke som er for like. # # liggende
4 # Velg en ting du bruker hver dag. Tegn den med tre piler som viser hva du ville endret. # Tingen er lett å kjenne igjen|Hver pil peker på ett sted|Det står hvorfor, ikke bare hva # En begrunnet endring er lettere å bygge videre på enn et ferdig svar uten forklaring. # # liggende
5 # Tegn en modell i papp av et stativ til en mobiltelefon. Delene skal festes uten lim. # Du ser hver del for seg|Sporene som griper i hverandre, er tegnet|Vinkelen på telefonen er vist|Minst to mål er med # Pappmodeller med spor kan tas fra hverandre og endres. Da rekker du flere forsøk på samme tid. # # liggende`,
  Q: `1 # Hvorfor skal ingen kritisere under en idémyldring? # Da tør flere å si uvanlige ideer. # Da blir alle ferdige samtidig.|Da blir alle ideene like gode.|Da kan læreren bestemme alene. # Kritikk er viktig, men den kommer etterpå. Først trenger dere mange ideer å velge mellom. # Hva skjer med de uvanlige ideene når noen ler?
1 # Hva er en **prototype**? # en enkel utgave laget for å prøves # det ferdige produktet i butikken|den aller første streken på arket|en liste over hva alt koster # Prototypen kan være av papp og teip. Den skal gi svar, ikke være pen. # Hva kan du gjøre med den som du ikke kan med en tegning?
1 # Hva gjør du først når du skal designe noe for en annen? # finner ut hva personen trenger # velger farge og materiale til tingen|bygger den ferdige tingen|lager et navn og en logo # Uten å vite hva som er vanskelig, løser du lett feil problem. # Hvem vet mest om problemet?
1 # Hva er fordelen med å tegne **mange** små skisser? # Du kan sammenlikne før du velger. # Du bruker opp papiret raskere.|Du slipper å lage noe etterpå.|Du kan alltid bruke den første. # Med åtte forslag ved siden av hverandre ser du hva som er likt, og hva som er nytt. # Hva kan du gjøre med åtte forslag som ikke går med ett?
1 # Prototypen velter når du legger en bok på den. Hva er det beste å gjøre? # finne ut hvorfor og endre den # skjule feilen med maling|kaste ideen og gi opp|bytte til en lettere bok # Feilen er nyttig. Den forteller hva neste utgave må klare. # Hva har du nettopp lært?
2 # Hvilket krav kan **prøves**? # Den skal bære 3 kg. # Den skal være ganske sterk.|Den skal føles moderne.|Den skal være best mulig. # Med et tall kan dere legge på 3 kg og se. De andre kan man bare mene noe om. # Hvilket av dem kan få svaret ja eller nei?
2 # Hvorfor er papp et godt materiale til den første modellen? # Det er billig og raskt å endre. # Det varer lenger enn tre og stål.|Det ser alltid ferdig ut med en gang.|Det tåler vann bedre enn plast. # En modell som er rask å lage, er også lett å klippe om eller kaste. # Hva vil du gjøre med modellen når den ikke virker? # s:bolgepapp
2 # Hvem bør prøve en brusåpner laget for folk med lite kraft i hendene? # noen som har lite kraft i hendene # den sterkeste i klassen|bare de som laget den|den som tegnet skissene # De som skal bruke tingen, oppdager det andre ikke merker. # Hvem er den laget for?
2 # Hva er forskjellen på en skisse og en arbeidstegning? # Skissen er rask, arbeidstegningen har alle mål. # Skissen er i farger, arbeidstegningen er i grått.|Skissen lages til slutt, arbeidstegningen først.|Skissen er på papir, arbeidstegningen er i tre. # Skissen hjelper deg å tenke. Arbeidstegningen hjelper noen å bygge. # Hvilken av dem kan en annen sage etter?
2 # Hva hører hjemme i en **prosessbok**? # skisser og prøver|feil og hva du lærte|grunner til valgene # bare det ferdige bildet|bare det som ble vellykket # Boka viser hvordan du tenkte. Da kan du gå tilbake, og andre kan følge veien. # Hva ville du trengt for å gjøre det igjen, bare bedre?
3 # Gruppa har bestemt seg for den første ideen de fikk. Hva er faren? # De vet ikke om det finnes bedre løsninger. # De får for lang tid igjen til å bygge den.|Den første ideen er alltid feil og kan aldri brukes.|De mangler nå et navn på produktet. # Den første ideen kan være god, men det vet du først når du har noe å sammenlikne med. # Hva har de å sammenlikne med?
3 # En testperson trykker på feil knapp. Hva bør du si? # ingenting, bare notere hva som skjedde # «Nei, det er den andre knappen!»|«Du må lese bruksanvisningen først.»|«Prøv å tenke deg litt bedre om.» # Når du hjelper, forsvinner opplysningen du trenger: at knappen ikke er tydelig nok. # Hva mister du hvis du hjelper?
3 # Hvilken tilbakemelding er mest nyttig? # «Hanken er god å holde i. Hva skjer når den blir våt?» # «Kjempefin! Den ville jeg kjøpt med en gang, tror jeg.»|«Jeg liker ikke blått, så du bør begynne på nytt.»|«Den min gruppe laget, ble mye bedre enn denne.» # Den sier hva som virker, og stiller et spørsmål det går an å undersøke. # Hvilken av dem kan du gjøre noe med?
3 # Du endrer både fot, høyde og materiale, og nå står modellen støtt. Hva vet du **ikke**? # hvilken av endringene som hjalp # om modellen står støtt nå|hvilke tre ting du endret|at den forrige utgaven veltet # Endre én ting om gangen når du vil lære hvorfor noe virker. # Hvor mange grunner kan det være?
3 # I «dobbel diamant» åpner og lukker man to ganger. Hva betyr det å **åpne** her? # å samle mange muligheter # å velge ut den beste ideen|å levere det ferdige produktet|å pakke ut materialene # Først åpner man for å forstå problemet bredt, så for å få mange løsninger. Etter hver åpning velger man. # Tenk på formen til en diamant: Den blir bredere, så smalere.
4 # Kravlista sier «skal kunne åpnes med én hånd» og «skal ikke kunne åpnes av små barn». Hva er dette? # to krav som drar hver sin vei # to måter å si det samme på|et tegn på at oppgaven er for lett|en feil, for krav kan ikke være uenige # Slike konflikter er vanlige. Medisinglass med lokk som må trykkes ned mens man vrir, er ett forsøk på å løse dem. # Kan du oppfylle begge på en enkel måte?
4 # «Folk vil ha en drill», sier produsenten. «Folk vil ha et **hull**», svarer designeren. Hva mener designeren? # Man bør se etter behovet bak tingen. # Man bør lage driller som er billigere.|Hull er enklere å tegne enn driller.|Folk vet aldri hva de vil ha. # Er behovet «å henge opp et bilde», finnes det løsninger uten drill, som en krok med lim. # Hvorfor lager man et hull i veggen?
4 # Dere har to timer igjen og to skisser. Den ene er ny og usikker, den andre er kjent. Hva gir mest læring? # bygge en rask pappmodell av begge # bygge den kjente ferdig i dyrt materiale|diskutere til timen er over|la den som roper høyest, velge # To raske modeller gir svar dere kan se. En diskusjon gir bare meninger. # Hva kan dere undersøke i stedet for å mene?
4 # Hvilket spørsmål i SCAMPER fører til «en krakk som også er en verktøykasse»? # Hva kan kombineres? # Hva kan tas bort?|Hva kan snus?|Hva kan byttes ut? # To ting er slått sammen til én. # Hvor mange ting er det i ideen?
4 # Gruppa spør: «Liker du ikke den nye hylla vår?» Hvorfor er det et dårlig spørsmål? # Det legger svaret i munnen på folk. # Det handler om noe de har laget selv.|Det er for kort til å bli forstått.|Det kan bare stilles til voksne. # Folk vil være høflige. Be dem heller vise hvordan de ville brukt hylla. # Hva er det lettest å svare?
5 # Tenk deg en vannflaske som har vunnet en pris for formen, men de som bruker den, klarer ikke å vaske den. Hva mangler i prosessen? # prøving over tid i vanlig bruk # flere farger å velge mellom i butikken|en juryvurdering fra enda et land|en mer detaljert arbeidstegning # Noen feil synes først etter uker. Derfor bør en prototype også brukes i hverdagen, ikke bare vises fram. # Når oppdager man at noe er vanskelig å vaske?
5 # Kantinekøen er lang. En gruppe foreslår en raskere kasse. En annen har talt og sett at køen oppstår **ved brødkurven**. Hva bør gjøres? # løse stoppet ved brødkurven først # kjøpe den raskere kassa, siden den er klar|be elevene om å komme på ulike dager|lage en plakat om å være tålmodig # Går det tregt ett sted, hjelper det ikke å gjøre et annet sted raskere. Tellingen er mer verdt enn gjetningen. # Hvor er det trangeste punktet?
5 # Du tester en ny melkekartong på tre venner. Alle får den til. Hvor sikker kan du være? # Litt, men tre venner er få og ligner på deg. # Helt sikker, for ingen av de tre gjorde feil.|Ikke i det hele tatt, for tester sier aldri noe.|Helt sikker, hvis de også likte fargen på den. # Prøv også med noen som er eldre, yngre eller har mindre kraft. Det er der problemene viser seg. # Hvem er ikke med blant de tre?
5 # En klasse lager benker til skolegården. Elevrådet vil ha myke seter, vaktmesteren vil ha noe som varer, og kommunen vil ha lavt klimaavtrykk. Hva er et godt **neste** steg? # skrive ned hva hver av dem trenger, og rangere kravene sammen # la vaktmesteren bestemme, som kjenner skolegården best|bygge én utgave ferdig, og høre om de andre blir fornøyde|velge et kompromiss i hemmelighet, så ingen blir skuffet over det # Når behovene er tydelige, kan dere finne en løsning som svarer på flere av dem. # Er dette et problem med materialet eller med kravene?`,
  P: `1 # Det er vanlig å gå tilbake til et tidligere steg. # En god designer blir ferdig på første forsøk.
1 # En prototype kan være laget av papp og teip. # En prototype må være laget av det endelige materialet.
2 # Krav bør kunne prøves. # Et krav bør være så rundt som mulig, så alle er enige.
2 # Den som skal bruke tingen, bør prøve den. # Den som har laget tingen, er den beste til å prøve den.
3 # Du lærer mest når du endrer én ting om gangen. # Det er best å endre alt på en gang, så går det fortere.
3 # Den som tester, bør få prøve uten forklaring. # Du bør alltid forklare tingen før noen tester den.
4 # To krav kan være i konflikt med hverandre. # Gode kravlister har aldri krav som motsier hverandre.
4 # Å observere folk kan vise noe annet enn å spørre dem. # Folk kan alltid forklare nøyaktig hva de gjør og hvorfor.
5 # Noen feil viser seg først etter lang tids bruk. # Virker prototypen én gang, trenger den ikke flere prøver.
5 # Mange ideer gir større sjanse for én god. # Ideene blir dårligere jo flere man har.`,
  B: `1 # skisse # rask tegning som viser en idé
1 # bruker # den som tingen er laget for
1 # modell # noe bygd som viser hvordan tingen kan bli
2 # kravliste # det en løsning må klare
2 # prototype # enkel utgave som skal prøves
2 # idémyldring # samle mange forslag uten å dømme
3 # dobbel diamant # modell der man åpner og velger to ganger
3 # SCAMPER # sju spørsmål som gir nye ideer
3 # prosessbok # samling av skisser, prøver og grunner
4 # behov # det noen trenger, uavhengig av løsningen
4 # observasjon # å følge med på hva folk faktisk gjør
5 # iterasjon # en runde til, bygd på det du lærte
5 # brukertest # noen i målgruppen prøver, og du ser på`,
  K: `1 # Sett stegene i en vanlig rekkefølge. # forstå hva noen trenger|få mange ideer|tegne skisser|lage en modell|prøve modellen|forbedre # # Hva må du vite før du kan få ideer?
2 # Dere skal lage en holder til hodetelefoner. Hva er en god rekkefølge? # finn behovet og mål hodetelefonene|tegn åtte forslag|bygg det beste i papp|prøv den på pulten|forbedre den # # Målene trengs før du tegner.
3 # Hvordan gjør du en god brukertest? # bestem hva du vil finne ut|finn noen i målgruppen|gi dem en oppgave|se på uten å hjelpe|spør etterpå hva de tenkte # # Spørsmålet må være klart før testen.
4 # En dør går opp i ansiktet på folk. Hva er en god rekkefølge? # se hvem som blir truffet, og når|formuler problemet i én setning|samle mange løsninger|velg to ut fra kravene|prøv dem med teip og papp # # Forstå først, velg etterpå.
5 # Sett «dobbel diamant» i rekkefølge. # undersøke bredt|bestemme hva problemet er|utvikle mange løsninger|prøve, velge og levere # # Åpne, lukke, åpne, lukke.`,
  Y: `1 # I en [idémyldring|brukertest] samler vi mange forslag, og vi [venter med|begynner med] å kritisere. #
2 # «Skal være [under 40 cm|passe] bred» er et krav som kan [måles|gjettes]. #
3 # Endrer du [én ting|alt] om gangen, vet du [hva som hjalp|hvem som hadde rett]. #
4 # [Behovet|Løsningen] er å få støvlene tørre. Et varmeskap er [en løsning|et behov]. #
5 # Etter hver [åpning|test] i den doble diamanten må gruppa [velge|spre seg], ellers blir det bare [flere|færre] muligheter. #`,
  S: [{ n: [1, 3], sp: "Kan kravet prøves, eller er det bare et ønske?", k: ["Kan prøves", "Ønske"], hint: "Kan to personer måle og få samme svar?", t: `0 # veier under 500 gram
0 # bærer 10 kg
0 # rommer en A4-perm
0 # tåler å falle fra en pult
0 # kan åpnes med én hånd
0 # koster under 50 kr å lage
1 # ser kul ut
1 # er ganske lett
1 # føles god
1 # er moderne
1 # er passe stor` }, { n: [3, 5], sp: "Åpner spørsmålet for mange svar, eller lukker det?", k: ["Åpner", "Lukker"], hint: "Kan det besvares med ja eller nei?", t: `0 # Hvordan kan vi gjøre ventetiden kortere?
0 # Hva gjør folk når posen ryker?
0 # På hvilke måter kan en stol bæres?
0 # Hva kan vi ta bort?
1 # Skal knaggen være blå?
1 # Synes du ikke at den er fin?
1 # Er 30 cm nok?
1 # Skal vi bruke spiker?` }],
  rask: `Enkel utgave som prøves # prototype # logo|faktura|plakat
Mange forslag uten kritikk # idémyldring # test|kravliste|levering
Noe tingen må klare # krav # skisse|merke|farge
Rask tegning av en idé # skisse # modell|mal|snitt
En runde til # iterasjon # montering|garanti|pause
Den tingen er laget for # bruker # selger|modell|dommer
To ganger åpne og lukke # dobbel diamant # tankekart|fagverk|snitt
Under testen skal du # se på # forklare|hjelpe|rette
Boka med feil og valg # prosessbok # katalog|kvittering|atlas
Slå sammen to ting # kombinere # snu|ta bort|bytte ut`
});

/* ============================== 7. FUNKSJON OG ERGONOMI ============================== */
const FOLK = ["Aksel", "Nora", "Yusuf", "Ingrid", "Samir", "Thea", "Emil", "Hanna", "Jonas", "Amina"];
const stolQ = (r, n) => { const p = r.trekk(FOLK, 6).map(x => [x, r.hel(38, 50)]), a = r.hel(39, 42), b = a + r.hel(4, 6), ok = p.filter(x => x[1] >= a && x[1] <= b), fig = F.tabell([["Navn", "Knehase over gulvet (cm)"], ...p.map(x => [x[0], String(x[1])])]);
  if (n < 4) { const v = r.av(["hoyest", "lavest"]), q = [...p].sort((x, y) => v === "hoyest" ? y[1] - x[1] : x[1] - y[1]); if (q[0][1] === q[1][1]) return stolQ(r, n); return { type: "valg", sp: `Setet bør være omtrent like høyt som knehasen, målt med sko. Hvem trenger den **${v === "hoyest" ? "høyeste" : "laveste"}** stolen?`, fig, svar: q[0][0], feil: r.trekk(q.slice(1).map(x => x[0]), 3), losning: `${q[0][0]} har knehasen ${q[0][1]} cm over gulvet, og det er ${v === "hoyest" ? "høyest" : "lavest"} av alle. Er setet for høyt, henger føttene. Er det for lavt, presses knærne opp.`, hint: `Finn det ${v === "hoyest" ? "største" : "minste"} tallet.` }; }
  if (!ok.length || ok.length === 6) return stolQ(r, n);
  return { type: "tall", sp: `En stol kan stilles mellom **${a} og ${b} cm**. Setet skal være like høyt som knehasen. Hvor mange av de seks passer den til?`, fig, svar: ok.length, enhet: "av 6", losning: `Disse passer: ${og(ok.map(x => `${x[0]} (${x[1]})`))}. Det er **${ok.length} av 6**. En stol som kan stilles, passer til flere, men ikke alltid til alle.`, hint: "Sjekk én person om gangen mot begge grensene." }; };
const gripQ = (r, n) => { const [ting, mm, sv] = r.av([["en hammer", r.av([32, 35, 38, 42]), 0], ["en øks", r.av([34, 36, 40]), 0], ["et sykkelstyre", r.av([31, 33, 35]), 0], ["en radernål", r.av([10, 12, 14]), 1], ["en pensel til detaljer", r.av([8, 9, 11, 12]), 1], ["en krok som bærer tunge kasser", r.av([6, 8, 10]), 2], ["en stor skrutvinge", r.av([14, 16, 18]), 2], ["en skrutrekker til brilleskruer", r.av([28, 30, 34]), 3], ["en tegneblyant", r.av([30, 32, 36]), 3]]); const V = ["Passer: et godt mål når hele hånda skal gripe.", "Passer: et godt mål når fingertuppene styrer.", "For tynt: her skal hele hånda bruke kraft.", "For tykt: her er det fingertuppene som styrer."]; return { type: "valg", sp: `Håndtaket på ${ting} er **${mm} mm** tykt. Hva sier tommelfingerreglene?\n\nKraftgrep: 30–50 mm. Presisjonsgrep: 8–16 mm.`, svar: V[sv], feil: V.filter((_, i) => i !== sv), losning: `${[0, 2].includes(sv) ? "Her brukes hele hånda, et **kraftgrep**, og da er 30–50 mm vanlig." : "Her styrer fingertuppene, et **presisjonsgrep**, og da er 8–16 mm vanlig."} Tallene er råd. Hender er ulike, så prøv med flere.`, hint: "Bestem først om det er hele hånda eller fingertuppene som gjør jobben." }; };
lag({
  id: "kh8-funksjon", kap: "Design og arbeidstegning", navn: "Funksjon: laget for kroppen", ikon: "cm", om: "Undersøk hva form gjør med kroppen, og mål deg fram til noe som passer.",
  forklar: () => [
    { t: "Sitt på en stol som er litt for høy. Etter en stund prikker det i beina, for kanten klemmer på undersiden av låret. Ingenting er i stykker. Målet er bare feil.\n\n**Ergonomi** er å tilpasse ting og arbeid til mennesket, ikke omvendt.", f: rad([[F.ergonomi("sitte", { valg: "stor", b: 160, navn: false, alt: "Stolen er så høy at føttene henger" }), "for høyt"], [F.ergonomi("sitte", { valg: "passe", b: 160, navn: false, alt: "Føttene står på gulvet" }), "passe"]], 165) },
    { t: "Mål kroppen, så slipper du å gjette:\n1. **Setehøyde:** fra gulvet til knehasen, med sko på.\n2. **Håndtak:** hvor tykt er noe du griper godt?\n3. **Rekkevidde:** hvor høyt når du uten å strekke deg?", f: F.tabell([["Mål på kroppen", "Bestemmer"], ["knehase", "høyden på setet"], ["albue", "høyden på arbeidsbordet"], ["bredden på hånda", "lengden på håndtaket"], ["rekkevidde", "den høyeste hylla"]]) },
    { t: "Vi griper på to måter. I et **kraftgrep** lukker hele hånda seg, og håndtaket er ofte 30–50 mm tykt. I et **presisjonsgrep** styrer fingertuppene, og da passer 8–16 mm. En hammer og en pensel har derfor ikke samme skaft.", f: rad([[F.ergonomi("hand", { valg: "liten", b: 150, navn: false, alt: "Et håndtak som er for tynt" }), "for tynt"], [F.ergonomi("hand", { valg: "passe", b: 150, navn: false, alt: "Et håndtak som passer" }), "passe"], [F.ergonomi("hand", { valg: "stor", b: 150, navn: false, alt: "Et håndtak som er for tykt" }), "for tykt"]], 120) },
    { t: "Hvem skal målet passe for?\n1. **Døråpningen** må passe for de høyeste.\n2. **Hylla** må nås av de laveste.\n3. **Stolen** må kunne stilles, for både store og små skal sitte godt.\n\nLager du bare for gjennomsnittet, blir det feil for mange.", f: F.stol("kontorstol", { b: 160 }) },
    { t: "God form **forklarer seg selv**. En flat plate på døra sier «trykk», og et håndtak sier «dra». Må du henge opp en lapp med «DRA», er det døra som har feil form, ikke folk som gjør feil." },
    { t: "En ting har flere funksjoner samtidig. En stol skal bære deg, være lett å flytte og se innbydende ut. Når ønskene drar hver sin vei, må du velge hva som er viktigst **for denne bruken**.", f: rad([[F.stol("parkbenk", { b: 110 }), "tåler regn"], [F.stol("klappstol", { b: 110 }), "tar liten plass"], [F.stol("lenestol", { b: 110 }), "god hvile"]], 112) },
    { t: "**Test (20 minutter):** Surr papp eller tøy rundt et kosteskaft, så du får tre tykkelser: 25, 40 og 60 mm. La fire personer holde hardt rundt dem etter tur, som om de skulle løfte noe tungt. Noter hvilken de velger, og mål hvor brede hendene deres er.\n\n**Slik vet du at det virker:** Du kan si hvilken tykkelse som passet flest, og hvem den ikke passet for.", f: F.ergonomi("hand", { valg: "passe", b: 220, navn: false, alt: "En hånd rundt et håndtak som passer" }) }
  ],
  X: [[1.6, 2, 5, stolQ], [1.4, 2, 5, gripQ]],
  T: `2 # Tegn rundt din egen hånd, og tegn et håndtak oppå som passer. # Omrisset av hånda er helt|Håndtaket er lengre enn de fire fingrene er brede|Et mål i millimeter er skrevet på # På skjermen blir tegningen liten, så gjør det gjerne på papir i full størrelse. Et håndtak bør være litt lengre enn hånda er bred. # # kvadrat
4 # Tegn en saks for venstrehendte ved siden av en for høyrehendte. # De to er speilbilder av hverandre|Bladet som ligger øverst, er byttet|Hullet til tommelen er tydelig # På en saks for venstrehendte er bladene speilvendt. Da presser hånda bladene sammen, og streken er synlig mens man klipper. # v:saks # liggende`,
  Q: `1 # Hva er ergonomi? # å tilpasse ting til kroppen # å gjøre ting billigst mulig|å pynte ting med mønster|å lage ting som er tyngst mulig # Ordet brukes både om møbler, verktøy og hvordan vi arbeider. # Hvem skal tilpasse seg, mennesket eller tingen?
1 # Hvor høyt bør setet på en stol omtrent være? # like høyt som knehasen # like høyt som hofta|halvparten av knehasen|like høyt som albuen # Da står føttene på gulvet, og lårene hviler. # Hvor skal føttene være når du sitter?
1 # Hvorfor har mange gulvkoster et langt skaft? # så ryggen kan være rett # så kosten blir tyngre|så den tar mer plass|så håret slites jevnt # Når du slipper å bøye deg, tåler ryggen å arbeide lenger. # Tenk deg å feie med en kort kost.
1 # Døra har en flat plate uten håndtak. Hva forteller formen deg? # at du skal trykke # at du skal dra|at den er låst|at den er en vegg # Det er ingenting å gripe i, så hånda skyver av seg selv. # Hva kan hånda gjøre med en flat plate?
1 # Hvorfor sitter knappene i en heis ikke helt oppe ved taket? # Flest mulig skal nå dem. # De blir lettere å pusse der.|Heisen går raskere da.|De synes bedre utenfra. # Både barn, voksne og folk i rullestol skal kunne trykke. # Hvem ville ikke nådd opp?
2 # Hvilken ting trenger et **presisjonsgrep**? # en tegneblyant # en spade|en bøtte|et klatretau # Fingertuppene styrer blyanten. De andre holdes med hele hånda. # Hvor sitter kontrollen: i tuppene eller i neven? # v:blyant
2 # Hvilket mål på kroppen bestemmer hvor høyt et arbeidsbord bør være når du står? # albuehøyden # skolengden|hodets bredde|knehasen # Er bordet mye lavere enn albuen, krummer du ryggen. Er det høyere, løfter du skuldrene. # Hvor er hendene når du arbeider stående?
2 # Hvorfor er kantene på et godt håndtak **avrundet**? # Kanten skal ikke skjære inn i hånda. # Da kan ingen låse skuffen.|Rundt tre veier mye mer.|Da trengs det ingen skruer. # Skarpe kanter gir høyt trykk på en smal stripe av huden. # Kjenn etter på en skarp bordkant.
2 # Hva er hovedfunksjonen til hullene i en hullsleiv? # å slippe vannet gjennom # å gjøre skjeen penere|å spare betydelig vekt|å henge den på kroken # Formen følger av jobben: Maten skal opp, og vannet skal bli igjen. # Hva løfter du ut av gryta med den?
2 # Hvorfor bør en skolesekk ha brede stropper? # Vekten fordeles på en større flate. # Sekken får plass til flere bøker.|Stroppene blir lettere å vaske.|Vekten i sekken blir mindre. # Vekten er den samme, men trykket på hvert punkt på skulderen blir lavere. # Hva skjer hvis du bærer i en tynn snor?
3 # Du skal bestemme høyden på en **døråpning**. Hvem designer du for? # de høyeste # de laveste|de som er midt på|de som er flest # Kommer de høyeste gjennom, kommer alle gjennom. # Hvem får problemer hvis du tar feil?
3 # Du skal bestemme høyden på en krok i en barnehagegarderobe. Hvem designer du for? # de laveste barna # de høyeste barna|foreldrene som henter|barna av middels høyde # Når de minste rekker opp, rekker de andre også. # Hvem får problemer hvis du tar feil?
3 # Et håndtak er 20 mm for kort for hånda. Hva merker brukeren? # Lillefingeren mangler feste, og hånda blir sliten. # Håndtaket kjennes kaldere enn det pleier å gjøre.|Tingen føles lettere enn den er.|Fargen på håndtaket slites raskere. # Et håndtak bør være litt lengre enn hånda er bred, så alle fire fingrene får arbeide. # Hvor blir det av den ytterste fingeren?
3 # Hvilke ting kan stilles inn, så de passer mange ulike kropper? # et belte med hull|en kontorstol|en ryggsekk med stropper # en ring av gull|en vase av glass # Belte, kontorstol og sekk kan stilles inn. Ringen har ett fast mål. # Hva kan du endre på uten verktøy?
3 # Hvorfor er det ofte bedre å **skifte stilling** enn å finne den ene perfekte? # Musklene trenger avveksling. # Stolen slites jevnere over hele setet.|Kroppen blir kortere av å sitte stille.|Det finnes ingen stoler med god form. # Også en god stilling blir slitsom når den varer lenge. # Hvordan kjennes det etter en time?
3 # En brødkniv med **vinklet** håndtak gjør at håndleddet er rett. Hvem har særlig nytte av det? # folk med vonde ledd # folk med store føtter|folk som liker mykt brød|folk med langt hår # Et rett håndledd tåler mer kraft. Slike kniver er laget for folk med leddplager, men kan være gode for flere. # Hva slipper hånda å gjøre?
4 # Bussen har stropper å holde i, og noen når ikke opp. Hva er den beste endringen? # stropper i flere høyder # en lapp om å stå på tærne|én stropp midt i bussen|glattere stropper # Flere høyder passer flere kropper. En lapp flytter problemet over på passasjeren. # Hvem må tilpasse seg i hvert forslag?
4 # En tekjele har hanken rett over tuten. Hva er ulempen? # Dampen kan brenne hånda. # Hanken blir for tung å løfte.|Tuten blir for kort til å helle.|Vannet koker saktere enn det skal. # Damp er svært varm og stiger opp. Hanken bør stå vekk fra den. # Hvor går dampen?
4 # Hvilken kran kan **flest** bruke? # en kran som åpnes med en lang hendel # en kran med to små, glatte knotter|en kran med hard fjær som må klemmes|en kran som bare virker med nøkkel # Hendelen kan brukes med underarmen, med våte hender og med lite kraft. # Hvilken kan brukes uten å gripe?
4 # Designere sier «form følger funksjon». Hva er den beste forklaringen? # Bruken bestemmer mye av hvordan tingen ser ut. # Tingen skal alltid være helt uten pynt og farge.|Formen lages først, og så finner man ut hva den kan.|Alle ting med samme funksjon må se like ut. # Uttrykket knyttes til arkitekten Louis Sullivan, som skrev om det i 1896. Det er en rettesnor, ikke en lov: Det finnes mange gode former for en stol. # Hva kommer først: jobben eller utseendet?
4 # Hvorfor er noen tuber laget så de står på **korken**? # Innholdet samler seg ved åpningen. # Korken blir tettere av vekten.|Tuben får plass til mer innhold.|Teksten blir lettere å trykke på. # Tyngdekraften gjør jobben, og mindre blir kastet. # Hvor vil innholdet renne?
5 # En skole kjøper like, faste pulter til 1. og 7. trinn for å spare penger. Hva er det sterkeste motargumentet? # Barna er svært ulike i størrelse, og mange vil sitte dårlig hver dag. # Pultene blir vanskeligere å telle opp når de er helt like hverandre.|Like pulter gjør at klasserommene ligner på hverandre.|Store barn liker sjelden de samme fargene som de små. # Penger spart én gang kan gi ubehag i mange år. Pulter som kan stilles, er et kompromiss. # Hva skal en pult gjøre?
5 # En fjernkontroll har 48 like knapper. Undersøkelsen viser at folk bruker fem av dem. Hva er den beste forbedringen? # gjøre de fem store, og samle resten et annet sted # gjøre alle 48 knappene litt større og mer fargerike|skrive en lengre bruksanvisning med bilder av hver knapp|fjerne alle knapper som er vanskelige å produsere # Det som brukes mest, skal være lettest å finne. Formen skal vise hva som er viktig. # Hva vet du om bruken?
5 # Et gjerde rundt en lekeplass er så lavt at voksne ser over, og så høyt at toåringene blir inne. Hva er dette et eksempel på? # at målet er valgt ut fra to grupper samtidig # at gjerdet er laget for den gjennomsnittlige|at målet er tilfeldig og kunne vært halvert|at pynten er viktigere enn funksjonen # Voksne skal ha oversikt, og de minste skal ikke løpe ut. Begge gruppene styrer målet. # Hvem har nytte av at det er lavt, og hvem av at det er høyt?
5 # I 1972 lagde den norske designeren Peter Opsvik en barnestol der sete og fotplate kan flyttes. Hva er den viktigste ideen? # Stolen følger barnet i stedet for å bli byttet ut. # Stolen kan bare brukes av barn på én bestemt alder.|Stolen er så lav at føttene alltid når gulvet.|Stolen er laget for å se ut som en leke. # Når både sete og fotplate flyttes, kan barnet sitte ved de voksnes bord i mange år. # Hva skjer når barnet vokser?`,
  P: `1 # Et sete bør være så lavt at føttene når gulvet. # Høye stoler er alltid best for ryggen.
1 # En dør skal kunne forstås uten skilt. # Må folk lese «DRA», er det de som er uoppmerksomme.
2 # Et kraftgrep trenger tykkere håndtak enn et presisjonsgrep. # Alle håndtak bør ha samme tykkelse.
2 # Brede stropper fordeler vekten. # Brede stropper gjør sekken lettere.
3 # En hylle bør nås av de laveste som skal bruke den. # Mål bør alltid settes etter gjennomsnittet.
3 # Også en god stilling blir slitsom over tid. # Sitter man riktig, kan man sitte stille hele dagen.
4 # En løsning laget for noen få kan være god for mange. # Ting som er laget for folk med nedsatt funksjon, er dårligere for andre.
4 # Skarpe kanter gir høyt trykk på huden. # Trykket er det samme uansett hvor smal kanten er.
5 # To grupper kan stille ulike krav til samme mål. # Et mål på en ting kan bare ta hensyn til én gruppe.
5 # Pynt kan også ha en funksjon, som å vise hvem noe tilhører. # Pynt på ting har aldri noen funksjon.`,
  B: `1 # funksjon # det en ting skal gjøre
1 # ergonomi # tilpasse ting og arbeid til mennesket
1 # håndtak # den delen hånda skal holde i
2 # knehase # baksiden av kneet
2 # kraftgrep # hele hånda lukker seg rundt håndtaket
2 # presisjonsgrep # fingertuppene styrer
3 # rekkevidde # hvor langt man når uten å strekke seg
3 # stillbar # kan endres så den passer flere
4 # universell utforming # at hovedløsningen kan brukes av flest mulig
4 # bruksspor # merker som viser hvordan noe blir brukt
5 # kompromiss # løsning der flere krav får litt hver
5 # målgruppe # de menneskene noe er laget for`,
  K: `2 # Du skal lage et sete som passer deg. Hva er riktig rekkefølge? # ta på sko, og sitt med føttene i gulvet|mål fra gulvet til knehasen|stable bøker til den høyden|sitt i ti minutter|juster høyden # # Mål før du bygger, prøv før du bestemmer.
4 # Dere skal finne ut hvorfor alle drar i en dør som skal skyves. Hva er en god rekkefølge? # se på 20 som går gjennom|noter hva hendene gjør først|finn hva på døra som sier «dra»|bytt håndtaket med en plate av papp|tell på nytt # # Tell før og etter, ellers vet du ikke om det hjalp.`,
  Y: `1 # Er stolen for [høy|lav], henger føttene. Er den for [lav|høy], presses knærne opp. #
2 # En hammer holdes med et [kraftgrep|presisjonsgrep], og en pensel holdes med et [presisjonsgrep|kraftgrep]. #
3 # Døråpninger lages etter de [høyeste|laveste], og hyller etter de [laveste|høyeste]. #
4 # Et håndtak på døra sier [dra|trykk], mens en flat plate sier [trykk|dra]. #
5 # En stillbar stol passer til [flere|færre] enn en fast, men den har ofte [flere|færre] deler som kan ryke. #`,
  S: [{ n: [1, 3], sp: "Hvilket grep trengs?", k: ["Kraftgrep", "Presisjonsgrep"], hint: "Hele hånda eller fingertuppene?", t: `0 # hammer
0 # spade
0 # bøtte
0 # sykkelstyre
0 # øks
0 # klatretau
1 # synål
1 # fyllepenn
1 # pinsett
1 # tynn pensel
1 # knappenål
1 # viskelær` }, { n: [3, 5], sp: "Hvem må målet passe for?", k: ["De største", "De minste"], hint: "Hvem får problemet hvis målet blir feil?", t: `0 # høyden på en døråpning
0 # bredden på et sete
0 # plassen under en pult
0 # lengden på en sovepose
1 # høyden på en krok
1 # høyden på en lysbryter
1 # avstanden fram til en bremsehendel
1 # høyden på et kikkhull` }],
  rask: `Mål for setehøyde # knehasen # albuen|nesa|tærne
Hele hånda lukker seg # kraftgrep # vinkegrep|presisjonsgrep|pinsettgrep
Fingertuppene styrer # presisjonsgrep # kraftgrep|armgrep|nevegrep
Flat plate på døra sier # trykk # dra|vri|vent
Håndtak på døra sier # dra # trykk|løft|stopp
Dør: lag for de # høyeste # laveste|yngste|raskeste
Hylle: lag for de # laveste # høyeste|eldste|sterkeste
Tilpasse ting til kroppen # ergonomi # geometri|økonomi|akustikk
Kan brukes av flest mulig # universell # spesiell|digital|manuell
Brede stropper gir lavere # trykk # vekt|pris|fart`
});

/* ============================== 8. ARBEIDSTEGNING ============================== */
// Tallene er grupper av ting som ser for like ut fra samme side til å stå i samme oppgave
const RISS = { f: { terning: 1, murstein: 1, trapp: 2, lform: 3, tform: 4, uform: 5, pall: 6, kryss: 7, bord: 8, port: 8, stol: 9, podium: 10, hus: 11, rampe: 12, pyramide: 13, tunnel: 14, kopp: 15 }, o: { terning: 1, bord: 1, port: 1, rampe: 1, trapp: 2, pall: 2, uform: 2, kryss: 2, lform: 3, stol: 4, hjorne: 5, podium: 6, hus: 7, prisme: 7, tunnel: 8, sylinder: 9, kule: 9, kjegle: 9, kopp: 10, pyramide: 11 }, s: { terning: 1, lform: 1, uform: 1, port: 1, rampe: 1, trapp: 2, kryss: 2, bord: 3, stol: 4, podium: 5, hus: 6, prisme: 1, tunnel: 7, kule: 8, kjegle: 9, pyramide: 9, tform: 10, pall: 10 } };
const RISSNAVN = { f: "forfra", s: "fra siden", o: "ovenfra" };
const projQ = (r, n) => { const v = r.av(n < 2 ? ["f", "o"] : ["f", "s", "o"]), G0 = RISS[v], x = r.av(Object.keys(G0).filter(k => n > 1 || !["hjorne", "podium", "tunnel"].includes(k))), g = new Set([G0[x]]), andre = []; for (const y of r.bland(Object.keys(G0))) if (!g.has(G0[y]) && andre.length < 3) { g.add(G0[y]); andre.push(y); }
  const slag = n < 2 ? 1 : r.hel(1, 3), hele = [{ t: `Dette er formen «${F.PROJEKSJON[x]}» fra alle sider. ${v === "o" ? "Ovenfra ser du bredde og dybde, men ikke høyden." : v === "s" ? "Fra siden ser du dybde og høyde, men ikke bredden." : "Forfra ser du bredde og høyde, men ikke dybden."}`, f: F.projeksjon(x) }], riss = y => ({ f: F.projeksjon(y, { sett: v, b: 120, alt: "Et riss" }) }), skraa = y => ({ f: F.projeksjon(y, { sett: "k", b: 130, alt: "En ting på skrå" }) });
  if (slag === 1) return { type: "valg", sp: `Hvordan ser tingen ut **${v === "s" ? "fra venstre side" : RISSNAVN[v]}**?`, fig: F.projeksjon(x, { sett: "k", b: 200, alt: "En ting tegnet på skrå" }), svar: riss(x), feil: andre.map(riss), losning: hele, hint: `Tenk deg at du står ${v === "o" ? "rett over" : v === "s" ? "til venstre for" : "rett foran"} tingen.` };
  if (slag === 2) return { type: "valg", sp: "Hvilken ting hører til de tre rissene?", fig: F.projeksjon(x, { vis: ["f", "s", "o"], alt: "Tre riss av en ting" }), svar: skraa(x), feil: andre.map(skraa), losning: hele, hint: "Begynn med det risset som har den mest spesielle formen." };
  return { type: "valg", sp: `Risset ${RISSNAVN[v]} er borte. Hvilket passer?`, fig: F.projeksjon(x, { spor: v, alt: "En ting fra flere sider. Ett riss mangler" }), svar: riss(x), feil: andre.map(riss), losning: hele, hint: `Bruk skråbildet, og sjekk at målene stemmer med de andre rissene.${v === "s" ? " «Fra siden» er her sett fra venstre." : ""}` }; };
const malQ = (r, n) => { const M = r.av(n < 2 ? [2, 10] : n < 4 ? [2, 5, 10, 20] : [5, 20, 50]), [ting, maal, l] = r.av(M >= 50 ? [["Et rom", "langt", [3000, 3500, 4000, 4500, 6000]], ["En vegg", "lang", [2400, 2500, 5000]]] : M >= 20 ? [["Et bord", "langt", [1200, 1400, 1600]], ["En benk", "lang", [1000, 1200, 1800]]] : [["En hylle", "lang", [200, 300, 400, 500, 600]], ["Et skrin", "langt", [100, 120, 160, 200, 240]], ["En fjøl", "lang", [260, 340, 420, 480]]]), mm = r.av(l), teg = mm / M, x = ting.toLowerCase();
  if (r.sjanse(.5)) return { type: "tall", sp: `${ting} er **${tall(mm)} mm ${maal}**. Hvor mange millimeter blir det på en tegning i målestokk **1:${M}**?`, svar: teg, enhet: "mm", hvis: { [tall(mm * M)]: "Du har ganget. Tegningen er mindre enn virkeligheten, så du må dele." }, losning: `1:${M} betyr at 1 mm på tegningen er ${M} mm i virkeligheten. ${tall(mm)} : ${M} = **${tall(teg)} mm**.`, hint: "Blir tegningen større eller mindre enn tingen?" };
  return { type: "tall", sp: `På tegningen er ${x} **${tall(teg)} mm ${maal}**. Målestokken er **1:${M}**. Hvor mange millimeter er det i virkeligheten?`, svar: mm, enhet: "mm", losning: `${tall(teg)} · ${M} = **${tall(mm)} mm**${mm >= 1000 ? `, altså ${tall(mm / 1000)} m` : ""}.`, hint: `1 mm på tegningen er ${M} mm i virkeligheten.` }; };
const manglerQ = (r, n) => { const [id, sk, sp, sv, los, gal] = r.av([["krakk", "h", "Hvor **høy** er krakken i alt? Beinet er 238 mm, og setet er 22 mm tykt.", 260, "238 + 22 = **260 mm**. Setet ligger oppå beina.", [216, 238]], ["krakk", "b", "Hvor **bred** er krakken? Sargen mellom beina er 272 mm. Hvert bein er 22 mm tykt, og setet stikker 22 mm ut på hver side.", 360, "272 + 2 · 22 + 2 · 22 = **360 mm**.", [316, 294]], ["skrin", "d", "Hvor **dypt** er skrinet? Kortsiden er 106 mm og ligger mellom to langsider på 12 mm.", 130, "106 + 2 · 12 = **130 mm**.", [118, 94]], ["skrin", "h", "Hvor **høyt** er skrinet? Bunnen er 6 mm, sidene er 80 mm, og lokket er 12 mm.", 98, "6 + 80 + 12 = **98 mm**.", [92, 86]], ["kasse", "h", "Hvor **høy** er kassa? Sidene er 150 mm og står oppå en bunn på 10 mm.", 160, "150 + 10 = **160 mm**.", [150, 140]], ["kasse", "d", "Hvor **dyp** er kassa? Kortsiden er 170 mm og ligger mellom to langsider på 15 mm.", 200, "170 + 2 · 15 = **200 mm**.", [185, 140]]]); return { type: "tall", sp, fig: F.arbeidstegning(id, { skjul: [sk], alt: "En arbeidstegning der ett mål er byttet ut med et spørsmålstegn" }), svar: sv, enhet: "mm", losning: los, hvis: { [String(gal[0])]: "Sjekk om du har tatt med alle tykkelsene.", [String(gal[1])]: "Her mangler det noe. Følg tegningen fra den ene kanten til den andre." }, hint: "Gå langs tegningen fra kant til kant, og legg sammen alt du møter." }; };
const TREBITER = { kasse: "kassa", krakk: "krakken", skrin: "skrinet", fuglekasse: "fuglekassa" };
const kuttQ = (r, n) => { const id = r.av(Object.keys(TREBITER)), A = F.ARBEID[id], tot = A.deler.reduce((a, x) => a + x.antall, 0), to = A.deler.filter(x => x.antall === 2);
  if (r.sjanse(.4)) return { type: "tall", sp: `Hvor mange trebiter må du sage ut til **${TREBITER[id]}** i alt?`, fig: F.kuttliste(id), svar: tot, enhet: "biter", hvis: { [String(A.deler.length)]: "Det er antall ulike deler. Noen av dem trengs det to av." }, losning: `Legg sammen kolonnen med antall: ${A.deler.map(x => x.antall).join(" + ")} = **${tot} biter**.`, hint: "Noen deler skal lages to ganger." };
  const s = r.av(to), k = r.av([2, 3, 4]), sum = 2 * s.lengde + k; return { type: "tall", sp: `Du skal sage begge delene «**${s.navn.toLowerCase()}**» etter hverandre av ett bord. Ett sagspor mellom dem tar **${k} mm**. Hvor langt bord trenger du minst?`, fig: F.kuttliste(id), svar: sum, enhet: "mm", hvis: { [String(2 * s.lengde)]: "Du har glemt sagsporet. Det blir til spon." }, losning: `2 · ${s.lengde} + ${k} = **${sum} mm**. I verkstedet tar man litt ekstra, så endene kan sages rene.`, hint: "Lengden er det største målet på delen. Sagen spiser litt av bordet." }; };
lag({
  id: "kh8-arbeidstegning", kap: "Design og arbeidstegning", navn: "Arbeidstegning og målestokk", ikon: "1:10", om: "Les og lag tegninger som gjør at hvem som helst kan bygge det du har tenkt.",
  forklar: () => [
    { t: "Et skråbilde viser hvordan noe **ser ut**. Men du kan ikke måle alt på det, for siden som går innover, er ofte tegnet kortere enn den er.\n\nDerfor tegner håndverkere tingen rett forfra, rett fra siden og rett ovenfra. Da stemmer alle målene.", f: F.projeksjon("stol") },
    { t: "Hvert riss viser bare to av de tre målene:\n1. **Forfra:** bredde og høyde.\n2. **Fra siden:** dybde og høyde.\n3. **Ovenfra:** bredde og dybde.\n\nBredden må være lik i risset forfra og ovenfra. Slik kan du kontrollere tegningen.", f: F.projeksjon("trapp") },
    { t: "Strekene er et språk:\n1. **Heltrukken, tykk:** en kant du ser.\n2. **Stiplet:** en kant som er skjult bak noe.\n3. **Strek-prikk:** midtlinja i noe rundt.\n4. **Tynn med piler:** målet. Tallet er i millimeter hvis ikke noe annet står.", f: F.arbeidstegning("skrin") },
    { t: "**Målestokk** er forholdet mellom tegning og virkelighet. I 1:5 er 1 mm på tegningen 5 mm i virkeligheten.\n\nFra virkelighet til tegning: **del**. Fra tegning til virkelighet: **gang**. Tallet du skriver på tegningen, er alltid det virkelige målet.", f: F.tabell([["Målestokk", "300 mm blir", "Brukes til"], ["1:2", "150 mm", "små ting"], ["1:5", "60 mm", "kasser, krakker"], ["1:10", "30 mm", "møbler"], ["1:50", "6 mm", "rom"], ["2:1", "600 mm", "smådeler, forstørret"]]) },
    { t: "Dra delene fra hverandre i modellen. Tegningen heter en **eksplosjonstegning**, og numrene hører sammen med kuttlista.", f: F.sim("sammenstilling", { ting: "krakk", ut: 60 }) },
    { t: "Tykkelsen på materialet er lett å glemme. Skal et skrin være 130 mm dypt, og sidene er 12 mm tykke, blir kortsiden 130 − 12 − 12 = **106 mm**.", f: F.kuttliste("skrin") },
    { t: "Et rom tegnes ovenfra, som om taket var løftet av. Døra har en bue som viser hvor den slår. Det kalles en **plantegning**.", f: F.plantegning({ rom: [{ x: 0, y: 0, b: 4, h: 3, navn: "Verksted" }], dor: [{ x: 3, y: 3, vei: "opp", b: .9 }], vindu: [{ x: 1.3, y: 0, l: 1.6 }], mal: "1:50" }) },
    { t: "**Prøv selv (30 minutter):** Mål en melkekartong eller et pennal. Tegn det forfra, fra siden og ovenfra i 1:2 på ruteark. Skriv på alle mål i millimeter, og lag et tittelfelt med navn, materiale og målestokk.\n\n**Slik vet du at det virker:** Gi tegningen til en annen, uten tingen. Kan de tegne riktig skråbilde, er tegningen god nok.", f: F.projeksjon("murstein", { vis: ["f", "s", "o"] }) }
  ],
  V: { Q: 4.5 }, X: [[3, 1, 5, projQ], [1.8, 1, 5, malQ], [1.4, 3, 5, manglerQ], [1.2, 2, 5, kuttQ], [.6, 2, 4, (r, n) => { const [t, d, ord] = r.av([["kasse", 5, "fem"], ["krakk", 4, "fire"]]); return { type: "sim", sp: `Bruk modellen, og finn tingen som består av **${ord} deler**. Dra delene fra hverandre og tell.`, sim: "sammenstilling", start: { ting: "skrin", ut: 0 }, maal: { deler: [d, d] }, avlesning: false, riktige: { ting: t, ut: 80 }, losning: "Like deler har samme nummer, men de skal likevel telles hver for seg.", hint: "To like sider har samme nummer. Tell begge." }; }]],
  T: `3 # Tegn en kopp forfra og ovenfra. Bruk stiplet strek på det som er skjult. # Bredden er den samme i begge rissene|Bunnen inni koppen er stiplet forfra|Hanken er med i begge|Minst to mål i millimeter står på # Forfra er innsiden skjult, og derfor er den stiplet. Ovenfra ser du kanten som to sirkler. # # liggende
5 # Tegn delene til en enkel bokstøtte av tre, og skriv en kuttliste. # Hver del er tegnet for seg med mål|Tykkelsen er trukket fra der det trengs|Antallet av hver del står i lista|Målestokken er oppgitt # Kontroller ved å legge sammen: Delene må gi det ytre målet når de settes sammen. # # liggende`,
  Q: `1 # Hvilken enhet brukes vanligvis på en arbeidstegning i tre? # millimeter # centimeter|desimeter|meter # Da slipper man oftest komma, og alle vet hva tallet betyr uten at enheten skrives hver gang. # Hvilken enhet gir hele tall for små deler?
1 # Hva betyr en **stiplet** strek på en arbeidstegning? # en kant som er skjult # en kant som er myk|et sted der du skal sage|et mål som er usikkert # Kanten finnes, men ligger bak noe annet når du ser fra den siden. # Hvorfor er den ikke tegnet helt?
1 # Hva er en **plantegning**? # et rom sett rett ovenfra # et hus sett rett forfra|en tegning av en hage|en skisse uten mål # Tenk at taket er løftet av, og at du ser rett ned. # Hvor står den som tegner?
1 # Hvilke to mål kan du lese av risset **ovenfra**? # bredde og dybde # høyde og bredde|høyde og dybde|bare høyden # Rett ovenfra ser du ikke hvor høy en ting er. # Hva kan du ikke se rett ovenfra?
1 # Hvorfor skriver man målene på tegningen i stedet for å måle med linjal? # En kopi kan være forminsket. # Linjaler er aldri nøyaktige.|Målene er bare til pynt.|Tegningen er alltid i 1:1. # Skriver man ut en tegning litt mindre, er linjalmålene feil. De skrevne målene gjelder uansett. # Hva skjer når noe skrives ut litt mindre?
2 # Hva betyr **2:1**? # Tegningen er dobbelt så stor som tingen. # Tegningen er halvparten av tingen.|Tegningen viser to av tre sider.|Tingen skal lages i to eksemplarer. # Første tall er tegningen, andre er virkeligheten. Små deler forstørres. # Hvilket av tallene er tegningen?
2 # Hva hører hjemme i **tittelfeltet**? # navn på tingen|målestokk|materiale|dato # hva du spiste til lunsj|en fargelagt solnedgang # Tittelfeltet gjør at en tegning kan brukes lenge etter at du laget den. # Hva må en fremmed vite for å bruke tegningen?
2 # Du tegner et rom på 5 m. Arket er 297 mm langt. Hvilken målestokk passer best? # 1:20 # 1:5|1:10|2:1 # 5000 : 20 = 250 mm, som får plass. I 1:10 blir det 500 mm, og det er for langt. # Regn ut hvor langt 5000 mm blir i hver av dem.
2 # Hvilken strek viser **midten** av et rundt hull? # strek-prikk # stiplet|tykk heltrukken|bølget # Midtlinja trengs når du skal bore, for det er der sylen skal stå. # Det er en strek med to ulike biter etter hverandre.
3 # Forfra ser tingen ut som et kvadrat, fra siden som et kvadrat og ovenfra som en sirkel. Hva er det? # en sylinder # en kule|en terning|en kjegle # Av disse er det bare sylinderen som er rund ovenfra og firkantet fra sidene. En kule er rund fra alle kanter. # Se for deg en boks med lokk.
3 # Hvorfor er et skråbilde ikke nok når du skal **bygge**? # Dybden er tegnet kortere og kan ikke måles. # Skråbilder er alltid tegnet i farger.|Skråbilder viser bare én av de seks sidene.|Skråbilder må tegnes på en datamaskin. # Skråbildet er fint for å forstå formen. Målene må komme fra rissene. # Hva skjer med streken som går innover?
3 # Risset forfra er 90 mm bredt, og risset ovenfra er 80 mm bredt. Hva betyr det? # Det er en feil i et av rissene. # Tingen er smalere øverst enn nederst.|Målestokken er 9:8 på denne tegningen.|Det er riktig, for dybden er kortere. # Bredden er det samme målet i begge rissene og må være lik. # Hvilket mål har de to rissene felles?
3 # Et bord med fire bein har bare **to** synlige bein i risset forfra. Hvorfor? # De to bakerste er skjult bak de fremste. # De to bakerste er alltid litt kortere.|Tegneren sparer plass på arket.|Bare to bein har mål på seg. # Det som ligger nøyaktig bak noe, faller sammen med det. # Hvor står de to andre?
4 # Du skal lage en skuff som er 400 mm bred **utvendig** av 12 mm plater. Fronten dekker hele bredden, og bakstykket ligger mellom sidene. Hvor langt er bakstykket? # 376 mm # 388 mm|400 mm|424 mm # 400 − 12 − 12 = 376 mm. Ett sidestykke på hver side skal ha plass. # Hvor mange tykkelser ligger det bortover?
4 # På plantegningen står en hylle inne i buen til døra. Hva er problemet? # Døra slår i hylla når den åpnes. # Hylla er tegnet i feil målestokk.|Døra er for smal til å gå gjennom.|Buen viser at døra er låst. # Buen viser området døra trenger. Det må være fritt. # Hva viser buen?
4 # Hva bør du tegne **først** på en arbeidstegning? # de ytre målene med lette streker # de minste detaljene med tykk strek|målpilene, og så selve tingen|fargene, og så omrisset # Blir rammen riktig, kan detaljene måles ut fra den. # Hva skal alt det andre måles ut fra?
4 # En tegning i 1:10 viser et bord som er 75 mm høyt. Hvor høyt er det? # 75 cm # 7,5 cm|750 cm|75 mm # 75 · 10 = 750 mm, og det er 75 cm. Det er en vanlig bordhøyde, så svaret er rimelig. # Regn ut i millimeter, og gjør om.
5 # En elev har tegnet rissene riktig, men delene passer ikke sammen. Bunnen skal ligge mellom sidene, og er like lang som utsiden. Hva har eleven glemt? # å trekke fra tykkelsen på sidene # å bruke stiplet strek på det skjulte|å skrive dato og navn i tittelfeltet|å tegne tingen i to ulike målestokker # Skal bunnen ligge mellom sidene, må den være to tykkelser kortere enn det ytre målet. # Hvor er plassen til sideveggene?
5 # Et riss forfra viser en L, og risset fra siden er et rektangel. Hvor mange ulike ting kan passe til disse to rissene? # flere, for risset ovenfra kan være ulikt # bare én, for to riss er alltid nok|ingen, for rissene motsier hverandre|to, én venstrevendt og én høyrevendt # En kant kan for eksempel være skrå eller avrundet uten at det endrer omrisset i de to. Derfor er det vanlig med tre riss. # Hva kan du ikke se i de to rissene?
5 # Du skal lage en eske **uten** lokk av ett pappark. Innvendig mål er 100 × 60 × 40 mm. Hvor langt må arket minst være? # 180 mm # 140 mm|100 mm|160 mm # Bunnen er 100 mm, og på hver side brettes det opp 40 mm: 40 + 100 + 40 = 180 mm. # Hva skal brettes opp i hver ende?
5 # Snekkeren leser «48» på tegningen og sager 48 cm. Delen skulle vært 48 mm. Hva kunne hindret feilen? # teksten «alle mål i mm» # en tykkere strek rundt delen|et skråbilde i farger|en større målestokk # Ett sted på tegningen må det stå hvilken enhet som gjelder. Rimelighet hjelper også: Ville delen vært nesten en halv meter? # Hva visste ikke snekkeren?`,
  P: `1 # Målene på tegningen er de virkelige målene. # Målene på tegningen er målene på papiret.
1 # Stiplet strek viser en skjult kant. # Stiplet strek viser hvor du skal klippe.
2 # Høyden er den samme i risset forfra og fra siden. # Risset fra siden viser bredden på tingen.
2 # I 1:10 er lengdene på tegningen ti ganger kortere. # I 1:10 er tegningen ti ganger større enn tingen.
3 # Du deler når du går fra virkelighet til tegning i 1:5. # Du ganger når du går fra virkelighet til tegning i 1:5.
3 # Tykkelsen på platene må regnes med. # Tykkelsen kan man se bort fra når platene er tynne.
4 # To riss er ikke alltid nok til å bestemme en form. # Ett riss forteller alt om formen.
4 # Et kvadrat tegnet i 1:2 får en firedel av flaten. # Et kvadrat tegnet i 1:2 får halvparten av flaten.
5 # En kuttliste viser antall, lengde, bredde og tykkelse. # En kuttliste viser bare hvor mange kutt du skal ta.
5 # Den som bygger, skal klare seg uten å spørre tegneren. # Det er lurt å utelate vanskelige mål, så byggeren tenker selv.`,
  B: `1 # riss # tegning av tingen sett rett fra én side
1 # målestokk # forholdet mellom tegning og virkelighet
1 # arbeidstegning # tegning med alle mål, laget for den som bygger
2 # tittelfelt # ramme med navn, materiale og målestokk
2 # plantegning # et rom sett rett ovenfra
2 # skråbilde # tegning som viser tre sider på en gang
3 # projeksjon # å tegne en ting rett inn på en flate fra én side
3 # kuttliste # liste over alle delene som skal sages
4 # eksplosjonstegning # tegning der delene er dratt fra hverandre
4 # utvendig mål # målet fra ytterkant til ytterkant
4 # innvendig mål # plassen mellom sidene
5 # snitt # tegning av noe som om det var skåret gjennom
5 # toleranse # hvor mye et mål kan avvike`,
  K: `2 # Du skal tegne en kasse med tre riss. Hva er en god rekkefølge? # mål kassa|velg målestokk|tegn risset forfra med lette streker|før linjer over til de andre rissene|gjør kantene tydelige og skriv på mål # # Målestokken må velges før første strek.
4 # Fra tegning til ferdig skrin: Hva er riktig rekkefølge? # les de ytre målene|skriv kuttliste|merk delene på plata|sag ut|prøv sammen uten lim|lim og kontroller vinklene # # Ingenting sages før alt er merket.`,
  Y: `1 # Risset forfra viser [bredde|dybde] og høyde. Risset ovenfra viser [bredde|høyde] og [dybde|høyde]. #
2 # I 1:5 blir 200 mm til [40|1000] mm. Du må [dele|gange]. #
3 # En skjult kant tegnes [stiplet|dobbel], og en synlig kant tegnes [heltrukken|prikkete]. #
4 # [Innvendig|Utvendig] mål er plassen inni. Legger du til to tykkelser, får du det [utvendige|innvendige] målet. #
5 # Et [snitt|riss] viser tingen skåret gjennom. En [eksplosjonstegning|plantegning] viser delene fra hverandre. #`,
  S: [{ n: [1, 3], sp: "Hvilket riss gir svaret?", k: ["Forfra", "Fra siden", "Ovenfra"], hint: "Forfra: bredde og høyde. Fra siden: dybde og høyde. Ovenfra: bredde og dybde.", antall: 5, t: `0 # Hvor bred og høy er bokhylla?
0 # Hvordan ser fronten på skapet ut?
1 # Hvor mye heller stolryggen bakover?
1 # Hvor dyp og høy er bokhylla?
2 # Hvor stor plass tar bordet på gulvet?
2 # Hvordan skal møblene stå i rommet?
2 # Hvilken form har bordplata?` }, { n: [3, 5], sp: "Forminsker eller forstørrer målestokken?", k: ["Forminsker", "Forstørrer"], hint: "Første tall er tegningen, andre tall er virkeligheten.", antall: 5, t: `0 # 1:2
0 # 1:5
0 # 1:20
0 # 1:50
0 # 1:100
1 # 2:1
1 # 5:1
1 # 10:1` }],
  rask: `1:10, tegningen er 8 mm # 80 mm # 8 mm|0,8 mm|800 mm
1:2, tingen er 90 mm # 45 mm # 180 mm|90 mm|9 mm
1:5, tingen er 100 mm # 20 mm # 500 mm|50 mm|5 mm
1:50, tegningen er 40 mm # 2 m # 20 m|4 m|40 cm
Skjult kant # stiplet # prikkete|dobbel|tykk
Rom sett ovenfra # plantegning # fasade|snitt|skråbilde
Alle mål står i # mm # cm|dm|tommer
Forstørrer # 2:1 # 1:2|1:1|1:20
Delene fra hverandre # eksplosjonstegning # snitt|fasade|plan
Runde ting har en # midtlinje # jarekant|sømlinje|kjøl`
});

/* ============================== 9. 3D-MODELL ============================== */
const lagQ = (r, n) => { const h = r.av([12, 18, 24, 30, 36, 42, 48, 60]), l = r.av([.1, .2, .3]), s = runde(h / l); return { type: "tall", sp: `Modellen er **${h} mm** høy, og laghøyden er **${tall(l)} mm**. Hvor mange lag skriver 3D-skriveren?`, svar: s, enhet: "lag", losning: `${h} : ${tall(l)} = **${tall(s)} lag**. Halverer du laghøyden, blir det dobbelt så mange lag, og utskriften tar mye lengre tid.`, hint: "Hvor mange ganger går laghøyden opp i høyden?" }; };
const skalaQ = (r, n) => { const f = r.av([2, 3]), g = r.av([5, 8, 10, 12, 15, 20]); return { type: "valg", sp: `En **massiv** figur veier ${g} gram. Du skalerer den så den blir **${f === 2 ? "dobbelt" : "tre ganger"} så høy, bred og dyp**. Hvor mye veier den da?`, svar: `${g * f ** 3} gram`, feil: [g * f, g * f * f, g * f ** 3 * 2].map(x => `${x} gram`), losning: `Alle tre retningene vokser: ${f} · ${f} · ${f} = ${f ** 3} ganger så mye materiale. ${g} · ${f ** 3} = **${g * f ** 3} gram**.`, hint: "Tenk på en terning som blir større i tre retninger." }; };
const klaringQ = (r, n) => { const p = r.av([5, 6, 8, 10, 12, 20]), k = r.av([.2, .3]), sv = runde(p + 2 * k, 1); return { type: "tall", sp: `En pinne er **${p} mm** tykk og skal kunne gli i et hull. Du vil ha **${tall(k)} mm klaring på hver side**. Hvor mange millimeter tegner du hullet?`, svar: sv, enhet: "mm", hvis: { [tall(runde(p + k, 1))]: "Klaringen skal være på begge sider av pinnen.", [String(p)]: "Er hullet like stort som pinnen, sitter den fast." }, losning: `${p} + 2 · ${tall(k)} = **${tall(sv)} mm**. Hvor mye som trengs, varierer med skriveren. Skriv ut en liten prøve først.`, hint: "Det er klaring på to sider." }; };
const lagSim = (r, n) => { if (r.sjanse(.5)) { const [t, m, l] = r.av([["100 lag", [99, 101], .2], ["200 lag", [199, 201], .1], ["50 lag", [49, 51], .4]]); return { type: "sim", sp: `Tingen er 20 mm høy. Still inn laghøyden så den skrives med **${t}**.`, sim: "lagvis", start: { lag: .3, overheng: 30, stotte: "uten" }, vis: ["lag"], maal: { lag: m }, riktige: { lag: l, overheng: 30, stotte: "uten" }, losning: "Tynne lag gir flere lag og finere overflate, men lengre tid. 20 : 0,1 = 200 lag, 20 : 0,2 = 100 lag og 20 : 0,4 = 50 lag.", hint: "20 mm delt på antall lag gir laghøyden." }; }
  const o = r.av([15, 25, 30, 40, 60, 70, 75]), ok = o < 45; return { type: "valg", sp: `En vegg i modellen lener seg **${o} grader** ut fra loddrett. Må du slå på støtte?`, fig: F.sim("lagvis", { lag: .2, overheng: 45, stotte: "uten" }), svar: ok ? "Nei, hvert lag får nok å hvile på." : "Ja, ellers siger plasten ned.", feil: [ok ? "Ja, ellers siger plasten ned." : "Nei, hvert lag får nok å hvile på.", "Ja, all utskrift må ha støtte.", "Nei, plasten er stiv med en gang."], losning: `Tommelfingerregelen er at det går bra opp til omtrent 45 grader. ${o} grader er ${ok ? "innenfor" : "for mye"}. ${o % 15 ? "Prøv 30 og 60 grader i modellen, og se forskjellen." : `Still inn ${o} grader i modellen og se.`}`, hint: "Grensen er omtrent 45 grader." }; };
const STARTKODE = [["Et kvadrat trenger fire like hjørner på 360 : 4 grader.", "gjenta 4 { gå 80; snu 60 }", "gjenta 4 { gå 80; snu 90 }"], ["Trekanten har tre hjørner. Hver sving er 360 : 3 grader.", "gjenta 3 { gå 100; snu 90 }", "gjenta 3 { gå 100; snu 120 }"], ["Sekskanten har seks sider, så det må gjentas seks ganger.", "gjenta 5 { gå 60; snu 60 }", "gjenta 6 { gå 60; snu 60 }"], ["Åttekanten svinger 360 : 8 grader i hvert hjørne.", "gjenta 8 { gå 45; snu 60 }", "gjenta 8 { gå 45; snu 45 }"], ["De seks hullene skal sitte med lik avstand rundt midten: 360 : 6 grader.", "gjenta 6 { hopp 80; sirkel 15; midten; snu 45 }", "gjenta 6 { hopp 80; sirkel 15; midten; snu 60 }"], ["De tolv tennene skal sitte med lik avstand: 360 : 12 grader.", "gjenta 12 { hopp 80; firkant 15; midten; snu 45 }", "gjenta 12 { hopp 80; firkant 15; midten; snu 30 }"]];
const kodeQ = (r, n) => { const [t, a, b] = r.av(n < 4 ? STARTKODE.slice(0, 4) : STARTKODE.slice(1)); if (r.sjanse(.5)) return { type: "kodebilde", slag: "feil", sp: "Skissen til modellen lages med kode, men **én blokk er feil**. Finn den.", kode: a, svar: b, losning: t, hint: "Én hel runde er 360 grader." }; return { type: "kodebilde", slag: "lag", sp: "Endre koden så skissen blir lik målet.", start: a, svar: b, losning: t, hint: "Én hel runde er 360 grader." }; };
const FORMER = [["sylinder", "sylinder", "en **sirkel** som dras rett opp", ["terning", "kjegle", "kule"]], ["kjegle", "kjegle", "en **rettvinklet trekant** som roteres rundt den loddrette siden", ["sylinder", "pyramide", "kule"]], ["kule", "kule", "en **halvsirkel** som roteres rundt den rette kanten", ["sylinder", "terning", "kjegle"]], ["boks", "murstein", "et **rektangel** som dras rett opp", ["sylinder", "prisme", "kjegle"]], ["trekantet prisme", "prisme", "en **trekant** som dras rett ut", ["pyramide", "terning", "kjegle"]], ["L-form", "lform", "en skisse formet som en **L** som dras ut", ["uform", "tform", "terning"]], ["U-form", "uform", "en skisse formet som en **U** som dras ut", ["lform", "tform", "kryss"]], ["pluss", "kryss", "en skisse formet som et **pluss** som dras ut", ["tform", "lform", "terning"]], ["trapp", "trapp", "en skisse formet som **trappetrinn** som dras ut", ["rampe", "lform", "murstein"]], ["kile", "rampe", "en **rettvinklet trekant** som dras rett ut", ["trapp", "pyramide", "kjegle"]]];
const formQ = (r, n) => { const [navn, id, g, andre] = r.av(FORMER), k = x => ({ f: F.projeksjon(x, { sett: "k", b: 130, alt: "En kropp" }) }); return { type: "valg", sp: `Hvilken form får du av ${g}?`, svar: k(id), feil: andre.map(k), losning: `Resultatet er **${navn}**. Skissen bestemmer omrisset, og grepet bestemmer hvordan formen blir romlig.`, hint: "Følg skissen med fingeren mens den dras ut eller snurrer." }; };
lag({
  id: "kh8-cad", kap: "Design og arbeidstegning", navn: "3D-modell på skjermen", ikon: "3D", om: "Bygg former av enkle grunnformer, og gjør dem klare for 3D-skriveren.",
  forklar: () => [
    { t: "En kopp på skjermen er ikke tegnet, men **bygd**: en sylinder, en litt mindre sylinder som er trukket fra, og en hank som er lagt til. Tre grep, og du har en modell som kan snus, måles og skrives ut.", f: rad([[F.projeksjon("sylinder", { sett: "k", b: 110 }), "legg til"], [F.projeksjon("kopp", { sett: "k", b: 110 }), "trekk fra, og legg til hank"]], 130) },
    { t: "Mye kan lages med fire grep:\n1. **Ekstrudere:** en flat skisse dras ut til en kropp.\n2. **Rotere:** en skisse snurres rundt en akse, som på en dreieskive.\n3. **Legge sammen:** to former blir én.\n4. **Trekke fra:** en form lager hull i en annen.", f: F.tabell([["Skisse", "Grep", "Resultat"], ["sirkel", "ekstrudere", "sylinder"], ["rektangel", "ekstrudere", "boks"], ["halvsirkel", "rotere", "kule"], ["trekant", "rotere", "kjegle"]]) },
    { t: "Bygg med **mål**, ikke med øyet. En strek som ser rett ut, kan være 0,4 mm feil, og da passer ikke delene. Skriv inn tallet i programmet, og la modellen stå helt nede på byggeplata.", f: F.projeksjon("uform") },
    { t: "3D-skriveren smelter plasttråd og legger den lag på lag. Trykk på delene. Den **bygger opp**. En sag gjør det motsatte og tar bort.", f: F.bilde("skriver3d", { utforsk: true }) },
    { t: "Skriveren kan ikke bygge i løse lufta. Opp til omtrent **45 grader** ut fra loddrett går det bra, for hvert lag hviler på det forrige. Se på 60 grader uten støtte, og slå så støtten på.", f: F.sim("lagvis", { lag: .2, overheng: 60, stotte: "uten" }) },
    { t: "Før du skriver ut:\n1. Er undersiden flat?\n2. Er veggene tykke nok? 1,5 mm er et trygt sted å begynne.\n3. Er det klaring, omtrent 0,2–0,3 mm, der deler skal gli i hverandre?\n4. Kan du snu modellen så den trenger mindre støtte?", f: F.projeksjon("tform") },
    { t: "Dysen er omtrent 200 °C, og byggeplata kan også være varm. Vent til alt er kaldt. PLA er vanlig på skoler. Rommet skal luftes, og utskriften skal ikke brukes til mat.\n\nModeller du laster ned, har en lisens. Sjekk om du kan endre og bruke dem, og skriv hvem som har laget dem." },
    { t: "**Lag en brikke til nøkkelringen (en time):** Tegn et rektangel på 50 × 20 mm, og dra det ut 3 mm. Avrund hjørnene. Trekk fra en sylinder som er 5 mm i diameter, med midten 6 mm fra kanten. Legg på et mønster som er 1 mm høyt.\n\n**Slik vet du at den er klar:** Den ligger flatt, ingenting svever, og kanten rundt hullet er minst 3 mm.", f: F.projeksjon("murstein") }
  ],
  X: [[1.2, 2, 5, lagQ], [.8, 4, 5, skalaQ], [1, 3, 5, klaringQ], [1.4, 1, 5, lagSim], [1.4, 1, 5, kodeQ], [1.2, 1, 4, formQ]],
  I: [{ b: "skriver3d", n: [1, 4], d: `1 # spole # spolen # er rullen med plasttråd
1 # dyse # dysen # smelter plasten og er omtrent 200 °C
1 # plate # byggeplata # er flaten det første laget må feste seg til
2 # lag # lagene # legges oppå hverandre nedenfra og opp
2 # skjerm # skjermen # viser innstillinger og hvor langt utskriften er kommet
3 # skinne # skinnene # er sporene som delene flyttes langs` }],
  T: `2 # Tegn hvilke grunnformer en lommelykt er bygd av. # Hver form er tegnet for seg|Det står pluss eller minus ved formene|Størrelsene passer sammen # En lommelykt kan være to sylindre, en avkortet kjegle og en sylinder som er trukket fra til batteriet. # # liggende
4 # Tegn en krok i to utgaver: én som trenger støtte i utskriften, og én som ikke gjør det. # Byggeplata er tegnet under|Overhenget er merket med vinkel|Den andre utgaven har skrå overgang eller ligger på siden # Bytt en rett vannrett arm med en skrå på 45 grader, eller legg kroken på siden. Da hviler hvert lag på det forrige. # # liggende`,
  Q: `1 # Hva betyr det å **ekstrudere** en skisse? # å dra den ut til en kropp # å gjøre den om til farger|å skrive den ut på papir|å slette den fra skjermen # En sirkel som dras ut, blir en sylinder. Et rektangel blir en boks. # Tenk på deig som presses ut gjennom et hull.
1 # Hvordan lager du et hull i en modell? # trekker fra en sylinder # legger til en kule|maler en svart sirkel|gjør modellen mindre # Sylinderen virker som et bor: Det den dekker, blir borte. # Hva gjør et bor med materialet?
1 # Hva må du aldri ta på mens skriveren går? # dysen # spolen med ny tråd|tegningen på skjermen|esken plasten kom i # Dysen er omtrent 200 °C. # Hvor smelter plasten?
1 # Hvorfor bør undersiden av modellen være flat? # så den fester seg til plata # så den kan bli mer blank|så den veier mindre|så den får flere farger # Det første laget må sitte godt, ellers løsner tingen midt i utskriften. # Hva hviler hele tingen på?
1 # Hvilken plast er vanlig i skolens 3D-skriver? # PLA # glass|bakelitt|gummi # PLA lages av plantestoffer og smelter ved lavere temperatur enn mange andre typer. # Navnet er tre bokstaver.
2 # Hvilken form får du når et rektangel **roteres** rundt en av sidene sine? # en sylinder # en boks|en kule|en pyramide # Siden som står fast, blir midten, og den andre siden tegner en sirkel. # Se for deg en svingdør som går helt rundt.
2 # Hva er forskjellen på å skrive ut i 3D og å frese? # Skriveren legger til, fresen tar bort. # Skriveren er stor, fresen er liten.|Skriveren bruker tre, fresen bruker plast.|Skriveren er rask, fresen er treg. # Når man legger til, blir det lite avfall. Når man tar bort, blir det spon. # Hva ligger igjen på gulvet?
2 # Hva skjer når du velger **tynnere** lag? # finere overflate, men lengre tid # grovere overflate og kortere tid|ingen forskjell, bare en annen farge|modellen blir halvparten så høy # Flere lag må legges for å nå samme høyde. # Hvor mange lag blir det?
2 # Hvorfor bør du skrive inn **mål** i stedet for å dra med musa? # Da blir delene nøyaktige og passer sammen. # Da kan modellen ses fra alle sider på skjermen.|Da slipper man å lagre modellen etterpå.|Da får modellen automatisk en glattere farge. # På skjermen kan 0,5 mm være umulig å se. I et hull merker du det. # Kan øyet se en halv millimeter på en skjerm?
3 # En T-formet modell må ha støtte under armene. Hva er den enkleste måten å slippe det på? # snu den på hodet # bytte til mørkere plast|gjøre armene halvparten så lange|øke farten på skriveren # Opp ned vokser stammen opp fra en bred flate, og ingenting henger i lufta. Den kan også legges på ryggen. # Hvordan kan du snu en T så ingenting svever?
3 # Pinnen er 8 mm, og hullet er tegnet 8 mm. Pinnen går ikke inn. Hva gjør du? # tegner hullet litt større # tegner pinnen litt lengre|skriver ut hullet i en annen farge|øker laghøyden til det dobbelte # Plasten flyter litt ut, så hullet blir trangere enn tegnet. En klaring på 0,2–0,3 mm er et vanlig sted å begynne. # Hva mangler det plass til?
3 # Hva kan gjøre at utskriften **løsner** fra plata? # skitten byggeplate|for liten kontaktflate|første lag for høyt oppe # bred, flat underside|en ny spole med tråd # Det første laget er det viktigste. Se på det før maskinen får arbeide videre. # Tenk på hva lim og teip trenger for å sitte.
3 # Hva er en **parametrisk** modell? # en modell der du endrer et mål og alt følger med # en modell der alle flatene har samme farge|en modell som bare kan åpnes på én datamaskin|en modell som er skannet av en ekte gjenstand # Endrer du tykkelsen ett sted, flytter hull og kanter seg etter reglene du har satt. # Et parameter er et tall du kan stille på.
4 # Et lokk skal gå **utenpå** en eske som er 80 mm bred utvendig. Hvor bred bør innsiden av lokket være? # litt mer enn 80 mm # nøyaktig 80 mm|litt mindre enn 80 mm|halvparten av 80 mm # Det må være klaring på begge sider, for eksempel 80,5 mm. # Hva skal få plass inni lokket?
4 # En nedlastet modell har en lisens som sier «ikke kommersiell bruk». Hva kan du **ikke** gjøre? # selge utskrifter av den # skrive den ut til deg selv|bruke den i en skoleoppgave|lære av hvordan den er bygd # Les alltid lisensen, og oppgi hvem som laget modellen. # Hva betyr kommersiell?
4 # En krok skal bære en sekk. Den knekker **mellom lagene**. Hva er den beste endringen? # legge kroken på siden når den skrives ut # velge en lysere farge på plasten|gjøre kroken mer blank med lakk|skrive den ut en gang til, helt likt # Festet mellom lagene er det svakeste. Ligger kroken på siden, går trådene langs hele kroken. # Det ligner på fibrene i tre. Hvilken vei bør lagene gå?
4 # Når er en 3D-skriver et **dårlig** valg? # når delen er en rett pinne du kan sage # når formen har hulrom på innsiden|når du trenger én reservedel|når delen må passe til et rart hull # Sagen gjør jobben på et øyeblikk, og pinnen får lange fibre som gjør den sterk. Verktøyet skal passe til oppgaven. # Hva kan lages raskere på en annen måte?
5 # Klassen skal lage 25 like nøkkelbrikker i 3 mm kryssfiner. Hvilket verktøy er best, og hvorfor? # laserkutter, fordi alle kuttes likt og raskt fra flate plater # 3D-skriver, fordi den er den nyeste maskinen skolen har|håndsag, fordi alle brikkene må få små forskjeller|symaskin, fordi nåla kan perforere platene jevnt # Flate deler i mange eksemplarer passer til laseren. En voksen må være til stede hele tiden. # Er formen flat eller romlig?
5 # Med 0,2 mm lag tar utskriften 6 timer. Du har bare litt over 3 timer. Hvilket forslag er **best**? # øke laghøyden til 0,4 mm hvis detaljene tåler det # senke laghøyden til 0,1 mm så det går fortere|stoppe utskriften halvveis og lime på toppen|øke temperaturen til det dobbelte så plasten flyter # Halvparten så mange lag tar omtrent halve tiden. Prisen er tydeligere striper, og dysen må klare så tykke lag. # Hva bestemmer antall lag?
5 # En elev har kopiert en kjent figur fra en ny film og vil selge utskrifter på skolemessa. Hva er riktig å si? # Figuren er vernet, så eleven trenger tillatelse. # Det er greit, siden eleven har skrevet den ut selv.|Det er greit når figuren er laget i en annen farge.|Det er forbudt å selge alt som er laget i plast. # Opphavsretten følger figuren, ikke materialet. Eleven kan lage sin egen figur i stedet. # Hvem har funnet på figuren?
5 # Et håndtak er tegnet som en massiv blokk på 90 gram. Hvordan kan du bruke mye mindre plast uten å endre det utenpå? # gjøre det hult eller velge et glissent fyll # skalere det til halv størrelse i alle retninger|skrive det ut med dobbelt så tykke lag|velge en plasttype med lysere farge # Skall og gitter inni gir ofte nok styrke. Halv størrelse ville brukt en åttedel av plasten, men gitt et ubrukelig håndtak. # Hva er det inni?`,
  P: `1 # En 3D-skriver bygger nedenfra og opp. # En 3D-skriver skjærer tingen ut av en blokk.
1 # En sylinder som trekkes fra, lager et hull. # Hull kan bare lages med drill etterpå.
2 # Tynnere lag gir lengre utskriftstid. # Tynnere lag gjør utskriften raskere.
2 # En voksen skal være til stede når laserkutteren går. # Laserkutteren kan gå alene når lokket er lukket.
3 # Vegger som lener mer enn ca. 45 grader, trenger støtte. # Skriveren kan bygge i løse lufta når plasten er tykk nok.
3 # Deler som skal gli i hverandre, trenger klaring. # Hull og pinne bør ha nøyaktig samme mål.
4 # Utskriften er svakest mellom lagene. # Utskriften er like sterk i alle retninger.
4 # Nedlastede modeller har ofte vilkår for bruk. # Alt som ligger på nettet, kan brukes fritt.
5 # Dobbelt så stor i alle retninger gir åtte ganger så mye materiale. # Dobbelt så stor i alle retninger gir dobbelt så mye materiale.
5 # Å snu modellen kan spare både tid og plast. # Det har ingenting å si hvordan modellen ligger på plata.`,
  B: `1 # ekstrudere # dra en flat skisse ut til en kropp
1 # dyse # den varme spissen der plasten kommer ut
1 # byggeplate # flaten utskriften står på
2 # rotere # snurre en skisse rundt en akse
2 # støtte # løs plast som bærer det som henger
2 # laghøyde # hvor tykt hvert lag er
3 # overheng # del som stikker ut over ingenting
3 # klaring # litt ekstra plass mellom to deler
3 # fyll # mønsteret inni en utskrift
4 # parametrisk # der mål kan endres og alt følger med
4 # additiv # som lages ved å legge til materiale
4 # subtraktiv # som lages ved å ta bort materiale
5 # lisens # reglene for hvordan noe kan brukes`,
  K: `1 # Fra idé til utskrift: Sett stegene i rekkefølge. # tegn en skisse med mål|bygg modellen i programmet|del modellen opp i lag|skriv ut|vent til den er kald # # Modellen må finnes før den kan deles opp.
2 # Bygg en kopp på skjermen. Hva er en god rekkefølge? # tegn en sirkel|dra den ut til en sylinder|trekk fra en mindre sylinder|rund av kanten på åpningen # # Det siste er finpussen.
4 # Du skal lage en reservedel til en skuff. Hva er riktig rekkefølge? # mål den ødelagte delen|tegn den med riktige mål|skriv ut en tynn prøve|sjekk om hullene passer|skriv ut hele delen # # Prøv det som er viktigst først, i liten utgave.`,
  Y: `1 # En sirkel som [ekstruderes|slettes], blir en [sylinder|terning]. #
2 # [Halve|Dobbel] laghøyden gir dobbelt så mange lag og [lengre|kortere] tid. #
3 # Over omtrent [45|10] grader må du bruke [støtte|lim], ellers siger plasten. #
4 # 3D-skriving er en [additiv|subtraktiv] metode, og fresing er en [subtraktiv|additiv]. #
5 # Dobles alle målene, vokser overflaten til [fire|to] ganger og volumet til [åtte|fire] ganger. #`,
  S: [{ n: [1, 5], sp: "Legger metoden til materiale, eller tar den bort?", k: ["Legger til", "Tar bort"], hint: "Blir det spon og avkapp?", t: `0 # 3D-skriving
0 # pølseteknikk i leire
0 # papirmasjé på ballong
0 # veving
0 # muring
1 # saging
1 # boring
1 # spikking
1 # fresing
1 # hugging i stein
1 # skjæring i linoleum` }, { n: [3, 5], sp: "Klar for utskrift, eller bør modellen endres?", k: ["Klar", "Bør endres"], hint: "Tenk på feste, tykkelse, overheng og klaring.", t: `0 # flat underside
0 # vegger på 2 mm
0 # skrå flate på 40 grader
0 # 0,3 mm klaring rundt pinnen
1 # lang arm rett ut i lufta
1 # vegg på 0,2 mm
1 # del som svever uten kontakt
1 # kule som hviler på ett punkt
1 # hull og glidende pinne på nøyaktig 6 mm` }],
  rask: `Dra ut en skisse # ekstrudere # rotere|slette|skalere
Snurre skissen rundt # rotere # ekstrudere|kopiere|dele
Lage hull # trekke fra # legge til|avrunde|farge
Rektangel som roteres # sylinder # kule|kjegle|boks
Halvsirkel som roteres # kule # sylinder|boks|prisme
Trekant som roteres # kjegle # terning|kule|sylinder
Overheng uten støtte, ca. # 45 grader # 5 grader|80 grader|90 grader
Bærer det som henger # støtte # dyse|spole|skinne
Den varme delen # dysen # spolen|skjermen|bryteren
Bygger lag på lag # additiv # subtraktiv|negativ|passiv
Ekstra plass mellom deler # klaring # klang|kledning|fyll`
});
}
