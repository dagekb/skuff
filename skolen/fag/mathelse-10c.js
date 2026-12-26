/* Mat og helse 10. trinn, del 3 av 4: kunnskap, makt og miljø. Laget etter OPPSKRIFT.md. Alle tekster er egne. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 10. trinn) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   M merk:      { n: [fra, til], sp, l: "1 # setning som skal trykkes på # hvorfor" / "0 # setning som er i orden", hint }
   I bilder:    { b: "temperaturer", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv opp tallene med enhet. Hva skal ganges, og hva skal deles?", sim: "Flytt litt om gangen, og se hva som endrer seg.", merk: "Les ett punkt om gangen, og spør: Kan dette gå galt?", klokke: "Regn baklengs fra det siste som skal skje.", bygg: "Hva må skje aller først?" };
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
// Finn feilene: noen linjer skal trykkes på, resten er i orden. Hvilke linjer som er med, trekkes
const merk = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.linjer || (x.linjer = R(x.l).map(([k, t, h], i) => ({ i, k: +k, t, h }))), gal = T0.filter(t => t.k), ok = T0.filter(t => !t.k), g = r.trekk(gal, Math.min(gal.length, n < 3 ? 1 : n < 5 ? 2 : r.hel(2, 3))), o = r.trekk(ok, Math.min(ok.length, 5 - g.length + (n > 3 ? 1 : 0))), ut = [...g, ...o].sort((a, b) => a.i - b.i);
  return { type: "merk", sp: x.sp + (g.length > 1 ? ` Det er ${tallord(g.length)}.` : " Det er én."), biter: ut.map(t => t.t), svar: ut.map((t, i) => t.k ? i : -1).filter(i => i >= 0), hint: x.hint, losning: g.map(t => `«${t.t}» ${t.h}`).join("\n") };
};
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
// uten: { a: "b" } = b teller ikke som en egen del når a skal trykkes på. ei: { a: "b" } = de to er aldri gale svar for hverandre. bare: { a: "trykk" } = delen brukes bare til å trykke på («spor»: bare med spørsmålstegn). utall: ingen tall på tegningen. tr: spørsmålet når man skal trykke (@ er navnet)
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), kan = (y, m) => !(B.bare || {})[y.k] || B.bare[y.k] === m, andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => kan(y, "spor") && !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), T = kan(d, "trykk"), M = kan(d, "spor"), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[T && n < 4 ? 3 : 0, "navn"], [M ? n < 5 ? 3 : 1 : 0, "spor"], [M && !B.utall && n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [T && n > 1 ? 3 : 0, "ledd"], [M && n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: (B.tr || "Hvor er @? Trykk på tegningen.").replace("@", `**${d.navn}**`), bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva viser delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...alene]); return { type: "par", sp: "Hva hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(stor1(d.om))}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], M = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.3, K: .9, Y: 1, S: 1.5, M: 1.5, I: 2.2, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 3 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.M, M.some(s => har(s)(n)) && ((r, n) => merk(M, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "mathelse", trinn: 10, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// rund(3.456, 1) gir 3.5. Regneoppgave med utregningen linje for linje: rt({ sp, svar, enhet, l: [linjer i F.steg], t: "tekst over", etter: "tekst etter", tol, hint })
const rund = (v, d = 1) => +(Math.round(+(+(+v).toPrecision(12) + "e" + d)) + "e-" + d);
const rt = ({ l, t, etter, ...o }) => ({ type: "tall", ...o, losning: [{ t: t || "Regn steg for steg.", f: F.steg(l) }, ...(etter ? [etter] : [])] });
const tx = s => `\\text{${s}}`, e10 = (v, e) => `${tall(v)}${e ? tx((/^°/.test(e) ? "" : " ") + e) : ""}`;   // tall med enhet inni en formel
const kr = v => `${v % 1 ? tall(Math.floor(v)) + "," + String(Math.round(v % 1 * 100)).padStart(2, "0") : tall(v)} kr`;   // 24.9 gir «24,90 kr»
const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, varer = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} t${m % 60 ? ` ${m % 60} min` : ""}`;   // 1005 gir «16.45», 95 gir «1 t 35 min»
/* ---------- slutt på hjelperne ---------- */
const lik = (a, b) => Math.abs(a - b) < 1e-9 ? "=" : "\\approx";   // likhetstegn når svaret går opp nøyaktig

/* ============================== SAMVARIERER ELLER FORÅRSAKER? ============================== */
FIG.fois = () => F.utvikling(null, { enhet: "måned 5–9, tenkte tall", serier: [["is solgt", [[5, 45], [6, 65], [7, 95], [8, 85], [9, 55]], "bla"], ["solbrente", [[5, 5], [6, 18], [7, 38], [8, 32], [9, 10]], "oransje"]] });
FIG.fotre = () => F.flyt(["Sol og varme", "Folk kjøper mer is", "Folk blir oftere solbrent"], { piler: false, farger: ["oransje", "bla", "rod"] });
FIG.fostud = () => F.tabell([["Slag studie", "Hva gjør forskerne?", "Kan vise"], ["observasjon", "følger folk som velger selv", "sammenheng"], ["eksperiment", "lar loddtrekning bestemme", "årsak"], ["gjennomgang", "samler mange studier", "hvor sikkert det er"]]);
FIG.folind = () => rad([[F.mat("appelsin"), "to fikk sitrusfrukt"], [F.mat("eddik"), "to fikk eddik"], [F.mat("vann"), "to fikk sjøvann"]], 100);
FIG.forisk = () => F.tabell([["Tenkt studie", "Syke", "Av"], ["spiste lite X", "2", "1000"], ["spiste mye X", "3", "1000"]]);
const FOK = [
  ["Barn som spiser frokost, leser litt bedre.", "familier med faste rutiner", "Rutiner kan gi både frokost, søvn og lekselesing.", "frokost og lesing", 2],
  ["I noen eldre studier hadde kaffedrikkere oftere lungesykdom.", "røyking", "De som drakk mye kaffe, røykte også oftere.", "kaffe og lungesykdom", 1],
  ["Folk som spiser økologisk, er oftere friske.", "inntekt og andre helsevaner", "Mange som kjøper økologisk, har god råd og trener oftere.", "økologisk mat og helse", 2],
  ["De som tar vitaminpiller, spiser oftere grønnsaker.", "interesse for helse", "Den som er opptatt av helse, gjør ofte begge deler.", "vitaminpiller og grønnsaker", 2],
  ["Byer med mange restauranter har flere tannleger.", "antall innbyggere", "Store byer har mer av begge deler.", "restauranter og tannleger", 0],
  ["Elever som spiser mye fisk, får bedre karakterer.", "hva familien har råd til", "Hjem kan være ulike på mange måter samtidig.", "fisk og karakterer", 2],
  ["Når det selges mye is, blir flere solbrent.", "solskinn", "Sola gir både issalg og solbrenthet.", "is og solbrenthet", 0],
  ["Når det selges mye pepperkaker, faller flere på isen.", "årstiden", "I desember er det både julebakst og glatte veier.", "pepperkaker og fall på isen", 0],
  ["Jo flere brannfolk som kommer, desto større blir skadene.", "hvor stor brannen er", "En stor brann gir både flere brannfolk og større skader.", "brannfolk og skader", 0],
  ["Barn med store sko leser bedre enn barn med små sko.", "alder", "Eldre barn har større føtter, og de har lest lenger.", "sko og lesing", 1]
];
const FOS = [
  ["1200 personer loddes til to grupper: rapsolje eller smør. Kolesterolet måles før og etter.", "et eksperiment"],
  ["20 000 voksne svarer på hva de spiser, og følges i 15 år.", "en observasjonsstudie"],
  ["En faggruppe samler 63 studier om salt og blodtrykk.", "en gjennomgang av mange studier"],
  ["En mann slutter med sukker og skriver om det på nettet.", "en enkelt erfaring"],
  ["Elever loddes til å få lunsj klokka 11 eller 12, og konsentrasjonen testes.", "et eksperiment"],
  ["Forskere sammenligner spisevaner i ti land med hvor mange som blir gamle.", "en observasjonsstudie"],
  ["To forskere leser alt som er publisert om fiber siden 2000, og regner det sammen.", "en gjennomgang av mange studier"],
  ["En influenser drikker sellerijuice i en uke og kjenner seg lett.", "en enkelt erfaring"]
];
// Tenkt studie: a av N syke i den ene gruppa, b av N i den andre
const fo2 = (r, n, N, a, b) => { const tab = F.tabell([["Tenkt studie", "Fikk plager", "Antall"], ["gruppe A", String(a), tall(N)], ["gruppe B", String(b), tall(N)]]), rel = rund((b - a) / a * 100, 1), pA = rund(a / N * 100, 2), pB = rund(b / N * 100, 2), v = n < 3 ? 0 : r.hel(0, 2); if (v === 0) { const [q, y] = r.av([["A", a], ["B", b]]); return rt({ sp: `Hvor mange **prosent** fikk plager i gruppe ${q}?`, fig: tab, svar: rund(y / N * 100, 2), enhet: "%", tol: .006, l: [[`\\frac{${y}}{${tall(N)}}=${tall(rund(y / N, 4))}=${tall(rund(y / N * 100, 2))}\\,\\%`, `gruppe ${q}`]], hint: "Del antallet med plager på alle i gruppa." }); } if (v === 1) return rt({ sp: "Hvor mange prosent **flere** fikk plager i gruppe B enn i gruppe A? (relativ økning)", fig: tab, svar: rel, enhet: "%", tol: .6, l: [[`${b}-${a}=${b - a}`, "flere"], [`\\frac{${b - a}}{${a}}${Math.abs(rel - (b - a) / a * 100) < 1e-9 ? "=" : "\\approx"}${tall(rel)}\\,\\%`, "sammenlignet med A"]], etter: `Men av alle i gruppe B var det ${tall(pB)} %, mot ${tall(pA)} % i gruppe A. Oppgi alltid begge.`, hint: "Del forskjellen på tallet i gruppe A." }); return rt({ sp: "Hvor mange **prosentpoeng** er forskjellen mellom gruppene?", fig: tab, svar: rund(pB - pA, 2), enhet: "prosentpoeng", tol: .006, l: [[`${b}:${tall(N)}=${tall(pB)}\\,\\%`, "gruppe B"], [`${a}:${tall(N)}=${tall(pA)}\\,\\%`, "gruppe A"], [`${tall(pB)}-${tall(pA)}=${tall(rund(pB - pA, 2))}`, "prosentpoeng"]], etter: `Relativt er økningen ${tall(rel)} %. Den ene måten høres mye mer dramatisk ut enn den andre.`, hint: "Regn ut prosenten i hver gruppe først." }); };
lag({
  id: "mh10-forskning", kap: "Kritisk blikk", navn: "Samvarierer eller forårsaker?", ikon: "🧪", om: "Les forskning på mat: årsak, tilfeldighet, prosent og hvor sikkert det er.",
  forklar: () => [
    { t: "De månedene det selges mest is, blir flest folk solbrent. Gjør is deg solbrent? Selvfølgelig ikke. Men når det samme skjer med mat og helse, går mange på limpinnen.", f: FIG.fois() },
    { t: "To ting som øker sammen, **samvarierer**. Det kan være tre grunner:\n• Det ene fører til det andre.\n• Det går motsatt vei.\n• En **tredje faktor** påvirker begge. Her er det sola.", f: FIG.fotre() },
    { t: "Med mat er dette vanskelig. De som spiser mye grønnsaker, røyker også sjeldnere, sover bedre og har ofte bedre råd. Hva var det som holdt dem friske? Forskere kan justere for slike forskjeller, men bare for dem de har målt." },
    { t: "Løsningen er **loddtrekning**. I 1747 prøvde skipslegen James Lind seks ulike kurer på tolv sjømenn med skjørbuk, to på hver. De to som fikk appelsin og sitron, ble raskt bedre. Fordi alle ellers fikk samme mat, pekte det på frukten. Senere forskere lar loddet bestemme gruppene, så de blir like fra start.", f: FIG.folind() },
    { t: "Ulike studier kan svare på ulike ting. Man kan ikke lodde folk til å spise usunt i tretti år. Derfor bygger mye av kunnskapen om kosthold på store observasjonsstudier, eksperimenter over kortere tid og **gjennomganger** som ser alt under ett.", f: FIG.fostud() },
    { t: "Pass på **prosentene**. «50 % høyere risiko!» høres skremmende ut. I denne tenkte studien går risikoen fra 2 til 3 av 1000. Begge deler er sant, men bare den siste måten forteller hvor stor risikoen er.", f: FIG.forisk() },
    { t: "Legg også merke til **størrelsen**: Ti personer kan gi nesten hvilket som helst svar ved ren tilfeldighet. Og husk **placebo**: Tror du at et pulver virker, kan du føle deg bedre uten at pulveret har gjort noe. Derfor får kontrollgruppa noe som ser helt likt ut." },
    { t: "Lag et lite forsøk selv: Kjennes maten saltere når skåla er blå? La loddet bestemme hvem som får hvilken skål, gi alle samme suppe, og la dem svare uten å snakke sammen. Du får neppe et sikkert svar, men du får kjenne hvorfor det er vanskelig." }
  ],
  B: `1 # samvariasjon # at to ting øker eller minker sammen
1 # årsak # det som får noe annet til å skje
1 # loddtrekning # at tilfeldigheter bestemmer hvem som havner i hvilken gruppe
2 # kontrollgruppe # gruppa man sammenligner med
2 # tredje faktor # noe som påvirker begge tingene du måler
3 # placebo # virkning som kommer av at du tror på behandlingen
3 # observasjonsstudie # studie der forskerne følger folk uten å bestemme hva de gjør
3 # absolutt risiko # hvor mange av for eksempel 1000 som blir syke
4 # relativ risiko # hvor mye større eller mindre risikoen er enn i en annen gruppe
4 # fagfellevurdering # at andre forskere vurderer studien før den blir publisert
4 # prosentpoeng # forskjellen mellom to prosenttall`,
  P: `1 # To ting kan øke sammen uten at den ene fører til den andre # Når to ting skjer samtidig, er den ene årsak til den andre
1 # Mange deltakere gjør resultatet mindre avhengig av flaks # En studie på fem personer er like sikker som en på fem tusen
2 # Loddtrekning gjør gruppene så like som mulig fra start # Deltakerne bør velge gruppe selv, så blir resultatet riktigere
2 # Kontrollgruppa viser hva som skjer uten behandlingen # Kontrollgruppa er bare med for å bruke opp penger
3 # En dobling av en svært liten risiko er fortsatt en liten risiko # Dobbel risiko betyr at de fleste blir syke
3 # Forskere kan bare justere for forhold de har målt # Observasjonsstudier kan utelukke alle andre årsaker
4 # Mange studier med samme svar veier tyngre enn én # Den nyeste studien opphever alltid de gamle
4 # Kostråd kan endres når kunnskapen blir bedre # Når rådene endres, betyr det at forskere bare gjetter
5 # At noe ikke er bevist, betyr ikke at det er motbevist # Finner en studie ingen virkning, er det umulig at det finnes en`,
  K: `1 # Slik gjør du et rettferdig forsøk. Sett stegene i rekkefølge. # Bestem hva du vil finne ut|La loddet dele deltakerne i to grupper|Endre bare én ting mellom gruppene|Mål det samme i begge|Sammenlign og trekk en konklusjon # Bestemmer du spørsmålet etterpå, finner du alltid noe.
3 # Sett dem etter hvor godt de vanligvis kan vise at noe er en **årsak**, best først. # gjennomgang av mange eksperimenter|ett stort eksperiment med loddtrekning|én observasjonsstudie|én persons erfaring # Loddtrekning fjerner de fleste andre forklaringer.
4 # Fra idé til kostråd: Sett leddene i rekkefølge. # Forskere legger merke til en sammenheng|Flere grupper gjør egne studier|En faggruppe vurderer alle studiene samlet|Myndighetene lager et råd|Rådet blir vurdert på nytt noen år senere # Det tar tid, og det er en styrke.`,
  Y: `1 # Når to ting øker samtidig, [samvarierer|forårsaker|motbeviser] de. Det betyr [ikke nødvendigvis|alltid] at den ene er årsaken. # Se etter en tredje faktor.
2 # I et eksperiment er det [loddet|deltakerne|avisen] som bestemmer gruppene. Da blir de [like|ulike] fra start. # Ellers kan de sunneste velge samme gruppe.
3 # Risikoen øker fra 1 til 2 av 10 000. Det er en økning på [100 %|1 %|2 %], men fortsatt en [svært liten|svært stor] risiko. # Dobling høres mye ut. Se på tallet du starter med.
4 # Andelen går fra 10 % til 15 %. Det er [5 prosentpoeng|5 prosent|15 prosentpoeng], eller [50 prosent|5 prosent] mer enn før. # $5:10=0,5=50\\,\\%$.`,
  S: [
    { n: [1, 3], sp: "Er sammenhengen sannsynligvis årsak, eller er det en tredje faktor som påvirker begge?", k: ["Trolig årsak", "Tredje faktor"], t: `0 # Høyere ovnstemperatur gir mørkere brød.
0 # Mer salt i suppa gir saltere smak.
0 # Lengre tid på benken gir flere bakterier i maten.
0 # Mer gjær gir raskere heving.
1 # Når issalget øker, øker også antallet som bader i sjøen.
1 # Byer med mange kafeer har flere sykler.
1 # Eldre barn har større sko og leser bedre.
1 # De som eier mange kokebøker, reiser oftere på ferie.
1 # Når det selges mer lammekjøtt, faller det flere blader av trærne.`, hint: "Kan du se for deg hvordan det ene får det andre til å skje?" },
    { n: [2, 5], sp: "Gjør dette en studie mer eller mindre til å stole på?", k: ["Mer", "Mindre"], t: `0 # Tilfeldigheter avgjør hvem som havner i hvilken gruppe.
0 # 4000 personer er med i ti år.
0 # Andre forskere finner det samme.
0 # Deltakerne vet ikke hvilken gruppe de er i.
0 # Forskerne skrev ned planen før de begynte.
1 # Firmaet som selger varen, bestemmer hva som publiseres.
1 # Bare de fornøyde ble spurt.
1 # Det er åtte deltakere.
1 # Halvparten sluttet, og ingen vet hvorfor.
1 # Det finnes ingen gruppe å sammenligne med.`, hint: "Blir det lettere eller vanskeligere å utelukke andre forklaringer?" }
  ],
  Q: `1 # Issalg og solbrenthet øker samtidig. Hva er den beste forklaringen? # Sol fører til begge deler # Is gjør huden tynnere|Solbrente får mer lyst på salt|Det er helt tilfeldig hver sommer # Sola er en tredje faktor. # Hva er felles for dagene det skjer?
1 # Hva er en kontrollgruppe? # de du sammenligner med # de som passer på forskerne|de som får mest mat|de som vet svaret # Uten den vet du ikke hva som ville skjedd uansett. # Hva trenger du for å se en forskjell?
1 # Hvorfor er 2000 deltakere bedre enn 20? # Da betyr flaks mindre # Da blir studien fortere ferdig|Da blir alle deltakerne like|Da trengs ingen kontrollgruppe # Med få personer kan én enkelt endre hele svaret. # Kast en mynt 4 ganger og 400 ganger.
1 # Hva fikk de to sjømennene som ble raskest friske i forsøket til James Lind? # appelsin og sitron # sjøvann|eddik|hvitløk og sennep # Skjørbuk kommer av mangel på vitamin C. Det visste ingen i 1747. # Hvilken mat har mye vitamin C?
2 # «De som spiser frokost, gjør det bedre på skolen.» Hvilket spørsmål bør du stille? # Kan noe annet være ulikt mellom gruppene? # Hva slags brød spiste de?|Hvilken skole hadde penest kantine?|Hvor lenge varte frokosten? # Søvn, rutiner og hjem kan henge sammen med både frokost og karakterer. # Hvem spiser frokost, og hva gjør de ellers?
2 # Hvorfor får kontrollgruppa ofte en pille uten virkestoff? # for at begge grupper skal tro like mye på den # for å spare penger på den ekte medisinen|for at de ikke skal bli sultne|for å lure forskerne på andre skoler # Da må forskjellen komme av selve stoffet, ikke av forventningen. # Hva kan forventning gjøre med deg?
2 # En avis skriver: «Sjokolade gjør deg smart.» Studien viste at land som spiser mye sjokolade, har flere nobelpriser. Hva er mest sannsynlig? # Rike land har mer av begge deler # Nobelkomiteen deler ut sjokolade|Smarte folk får gratis sjokolade|Sjokolade er medisin # Dette er et kjent eksempel på samvariasjon uten årsak. # Hva har land med mye sjokolade og mye forskning felles?
2 # Hva er en styrke ved å følge 20 000 mennesker i 15 år? # Du ser hva som skjer over lang tid # Du kan bestemme hva alle skal spise|Du trenger ikke stille spørsmål|Du får svaret samme uke # Sykdom som hjerteinfarkt utvikler seg over mange år. # Hva kan du ikke se på to uker?
3 # «Risikoen er doblet!» I studien gikk den fra 1 til 2 av 10 000. Hva er en ærlig overskrift? # «Fortsatt svært liten risiko» # «Halvparten av oss kan bli syke»|«Risikoen er nå på hele 100 %»|«Nå er det farlig å spise middag» # Dobling er riktig, men 9998 av 10 000 ble ikke syke. # Hvor mange ble **ikke** syke?
3 # Hvorfor er det vanskelig å gjøre eksperimenter med kosthold over 30 år? # Ingen kan styre hva folk spiser så lenge # Mat endrer seg aldri|Det er forbudt å spise i forsøk|30 år er for kort tid til alt # Derfor må forskere sette sammen flere typer studier. # Ville du fulgt en meny andre bestemte i 30 år?
3 # Deltakerne i en studie svarer på hva de spiste for ti år siden. Hva er svakheten? # Folk husker feil # Svarene blir for lange|Maten var annerledes i smak|Ti år er for lite til å svare # Hukommelsen preges også av hvordan man spiser nå. # Hva spiste du en tilfeldig tirsdag i fjor?
3 # Et firma har gjort 12 studier av sin egen saft og viser fram de to som gikk bra. Hva heter problemet? # skjev utvelgelse av resultater # for mange deltakere|for god kontrollgruppe|naturlig variasjon i saften # De ti andre studiene kunne endret konklusjonen. Seriøse studier blir meldt inn på forhånd. # Hva får du ikke vite?
4 # I en studie fikk 6 av 100 i den ene gruppa hodepine og 3 av 100 i den andre. Hvilken beskrivelse er riktig? # Forskjellen er 3 prosentpoeng # Forskjellen er 3 prosent|Risikoen er 6 ganger så høy|Risikoen er den samme # 6 % minus 3 % er 3 prosentpoeng. Sammenlignet er 6 dobbelt så mye som 3. # Hva er forskjellen mellom de to prosenttallene?
4 # Studie A: 25 personer i to uker, stor virkning. Studie B: 6000 personer i fem år, ingen virkning. Hva bør veie tyngst? # B, den er større og varer lenger # A, den fant noe|A, for korte studier er mer nøyaktige|ingen, for de er uenige # Små studier gir oftere tilfeldige utslag. # Hvilken studie påvirkes minst av flaks?
4 # Forskere finner at folk som drikker lettbrus, oftere har høyt blodsukker. Hvilken forklaring må de vurdere? # Noen har byttet til lettbrus fordi de allerede har høyt blodsukker # Lettbrus inneholder mer sukker enn vanlig brus|Høyt blodsukker smaker søtt|Folk svarer alltid feil om drikke # Rekkefølgen kan være motsatt av det du tror: Sykdommen kom først, og vanen etterpå. # Hva kom først?
4 # Hvorfor er det bra at forskere er uenige på en konferanse? # Da blir feil lettere oppdaget # Da vet vi at ingen av dem har rett|Da kan avisen velge svaret selv|Det viser at forskning bare er synsing # Kunnskap blir sikrere av å bli testet. # Hva skjer med svake resultater når andre sjekker dem?
5 # En studie viser at elever med gratis skolelunsj fikk litt bedre karakterer enn elever på andre skoler. Hva er den beste innvendingen? # Skolene kan ha vært ulike fra før # Karakterer har ingenting med skolen å gjøre|Elevene spiste kanskje ikke suppe|Det er umulig å undersøke skolemat # En bedre studie ville latt loddet avgjøre hvilke skoler som begynte først. # Hvem fikk gratis lunsj, og hvorfor akkurat dem?
5 # Hvordan kan du best teste om en ny frokost gjør 10. klasse mer våken? # lodde elevene i to grupper og bytte om etter to uker # spørre dem som liker frokosten best|gi den til alle og se om de smiler|la de trøtteste velge den nye frokosten # Når gruppene bytter, blir hver elev sammenlignet med seg selv. # Hvordan blir gruppene like?
5 # «Forskning viser at X er farlig.» Hvilken opplysning har du **ikke** bruk for når du skal vurdere setningen? # hvor mange ganger artikkelen er delt # hvor mye X det er snakk om|hvor mange som var med|hvem som har betalt studien # Mengden er ofte det viktigste: Nesten alt kan være farlig i store nok mengder, også vann og salt. # Hvilken opplysning sier ingenting om risikoen?
5 # To studier om det samme gir ulikt svar. Hva er den mest modne reaksjonen? # undersøke hvordan de ble gjort, og se etter samlede gjennomganger # velge den som passer med det du mente fra før|slutte å tro på forskning om mat|regne ut gjennomsnittet av overskriftene # Ulik metode, ulike deltakere og flaks kan gi ulike svar. Helheten teller. # Hvor finner du flere studier vurdert sammen?`,
  X: [
    [1.7, 1, 5, (r, n) => { const x = r.av(FOK), l = [x, ...r.trekk(FOK.filter(y => y !== x && (y[4] === 0 || (y[4] === 1 && x[4] === 0)) && !(/sol|års/.test(x[1]) && /sol|års/.test(y[1]))), 3)]; if (n > 2 && r.sjanse(.35)) return { type: "par", sp: "Hvilken tredje faktor kan forklare hver sammenheng?", par: l.map(y => [stor1(y[3]), y[1]]), losning: l.map(y => `**${stor1(y[3])}:** ${y[1]}. ${y[2]}`).join("\n") }; return { type: "valg", sp: `«${x[0]}»\n\nHvilken **tredje faktor** kan forklare det?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `${stor1(x[1])}. ${x[2]} Dermed vet vi ikke om det ene fører til det andre.`, hint: "Hva kan påvirke begge tingene samtidig?" }; }],
    [1.6, 2, 5, (r, n) => { const N = r.av([100, 200, 500, 1000, 2000]), a = r.hel(2, 9) * (N >= 1000 ? 2 : 1), k = r.av(n < 4 ? [2, 1.5] : [1.5, 1.25, 1.2, 2, 1.4]), b0 = a * k; if (b0 % 1) { const A = a * 5, B = A * k; if (B % 1 === 0 && B < N / 2) return fo2(r, n, N, A, B); return fo2(r, n, N, a, a * 2); } return fo2(r, n, N, a, b0); }],
    [1.5, 1, 4, (r, n) => { const x = r.av(FOS), alle = ["et eksperiment", "en observasjonsstudie", "en gjennomgang av mange studier", "en enkelt erfaring"]; return { type: "valg", sp: `«${x[0]}»\n\nHva slags kunnskap er dette?`, svar: x[1], feil: alle.filter(y => y !== x[1]), losning: `Dette er ${x[1]}. ${{ "et eksperiment": "Loddet bestemmer gruppene, så det kan vise årsak.", "en observasjonsstudie": "Forskerne følger folk som velger selv. Det kan vise sammenheng, men ikke alene årsak.", "en gjennomgang av mange studier": "Den ser alt under ett og sier mest om hvor sikker kunnskapen er.", "en enkelt erfaring": "Den kan gi en idé til en studie, men er ikke noe bevis." }[x[1]]}`, hint: "Hvem bestemmer hva deltakerne gjør, og hvor mange er det?" }; }]
  ],
});

/* ============================== HELSERÅD OG KI ============================== */
FIG.herett = () => rad([[F.redskap("steketermometer"), "mål selv"], [F.mat("kyllingfilet"), "minst 75 °C"], [F.mat("ris"), "kjøl raskt ned"]], 110);
FIG.hekil = () => F.tabell([["Kilde", "Tjener på rådet?", "Kan sjekkes?"], ["Helsenorge, Helsedirektoratet", "nei", "ja, viser kilder"], ["Mattilsynet", "nei", "ja, viser til regler"], ["Lærebok og leksikon", "nei", "ja, har forfatter"], ["Nettbutikk for kosttilskudd", "ja", "sjelden"], ["KI-svar uten kilder", "det vet du ikke", "ikke uten å lete selv"]]);
FIG.heki = () => F.kilde("Kylling er trygg når den når 55 °C. Ifølge en rapport fra 2019 kan ferdig ris stå framme hele dagen. Lykke til med middagen!", { slag: "nett", hvem: "et KI-svar", tenkt: true });
FIG.herund = () => F.flyt(["Spør", "Plukk ut det som kan sjekkes", "Slå det opp hos en kilde med ansvar", "Rett, eller kast svaret"], { piler: false });
const HEK = [
  ["Kylling er gjennomstekt ved 60 °C.", "Kylling skal ha minst 75 °C i den tykkeste delen."],
  ["Et kjøleskap bør holde 10 °C.", "Et kjøleskap bør holde 4 °C eller lavere."],
  ["Kokt ris kan stå på benken til neste dag.", "Kokt ris må kjøles raskt og stå i kjøleskapet.", "Noen bakterier lager gift som tåler ny koking."],
  ["Brann i olje slokkes best med et glass vann.", "Bruk lokk, aldri vann, på brennende fett.", "Vann gir en eksplosiv brann. Skru av plata hvis det er trygt, og rop på en voksen."],
  ["En brannskade kjøles med is og smøres med smør.", "Skyll med rennende vann på omtrent 20 °C i 20 minutter."],
  ["Den som har cøliaki, tåler litt vanlig brød i helgene.", "Den som har cøliaki, må holde seg helt unna gluten hele livet."],
  ["Mugg på brød kan skjæres bort.", "Brød med mugg skal kastes.", "Muggen vokser inn i det myke brødet."],
  ["Grønne poteter er sunnest.", "Poteter som er helt grønne, skal kastes.", "De inneholder solanin. Er det bare litt grønt, kan det skjæres bort."],
  ["Mat med utgått «best før» er alltid farlig.", "«Best før» handler om kvalitet. Se, lukt og smak."],
  ["«Siste forbruksdag» er bare et forslag.", "Mat skal ikke spises etter «siste forbruksdag»."],
  ["Ved pustevansker etter nøtter bør du vente og se.", "Ring 113 med en gang ved pustevansker.", "Det kan være allergisk sjokk."]
];
const HEOK = ["Vask hendene med såpe før du lager mat.", "Rør om når du varmer rester i mikrobølgeovn.", "Bruk ren skje hver gang du smaker.", "Kjøttdeig skal stekes helt gjennom.", "Tin kjøtt i kjøleskapet, ikke på benken.", "Fryseren bør holde −18 °C eller kaldere.", "Les ingredienslisten hver gang når noen har allergi.", "Hold rått kjøtt og ferdig mat atskilt."];
const HEH = [
  ["Du lurer på hvor varm kjøttkaka skal være inni.", "Mattilsynets råd om trygg mat"],
  ["Du vil vite hvor mye fisk det er lurt å spise i uka.", "kostrådene fra Helsedirektoratet"],
  ["Du vil vite hvor mye jern det er i linser.", "Matvaretabellen"],
  ["Du lurer på noe om puberteten eller kroppen og vil snakke med noen på skolen.", "helsesykepleier"],
  ["Noen får hovne lepper og tung pust etter å ha spist nøtter.", "113"],
  ["Du trenger noen å snakke med midt på natta.", "Alarmtelefonen for barn og unge, 116 111"],
  ["Lillebror har drukket litt oppvaskmiddel.", "Giftinformasjonen, 22 59 13 00"],
  ["Du er blitt syk om kvelden og lurer på om du trenger lege, men det er ikke livstruende.", "legevakta, 116 117"]
];
lag({
  id: "mh10-helseraad", kap: "Kritisk blikk", navn: "Helseråd, søk og KI", ikon: "🤖", om: "Finn råd du kan stole på, og sjekk det en KI påstår om mat og helse.",
  forklar: () => [
    { t: "Du skal lage kylling med ris og spør telefonen om hjelp. Svaret kommer på et sekund, skrevet med sikker stemme. Er det riktig? Når det gjelder mat og helse, kan et galt svar gjøre noen syke.", f: FIG.heki() },
    { t: "I svaret du nettopp leste, er alt galt. Kylling skal ha **minst 75 °C** i den tykkeste delen. Ris skal **kjøles raskt ned**. Og rapporten finnes ikke.", f: FIG.herett() },
    { t: "Hvorfor skjer det? En språkmodell er laget for å skrive tekst som **ligner** på gode svar. Den kan ha lest mye riktig, men den vet ikke alltid når den tar feil. Den kan finne på tall, sitater og kilder. Det kalles å **hallusinere**." },
    { t: "KI kan likevel være nyttig: til å få ideer, forklare ord eller lage en handleliste. Regelen er enkel: **Jo mer som står på spill, desto viktigere er det å sjekke selv.** Ideer til fredagskvelden er lav risiko. Allergi, temperatur og medisin er høy risiko.", f: FIG.herund() },
    { t: "Gode kilder har noen som er **ansvarlige**, og de forteller hvor de har det fra. Merk også datoen. Kostrådene ble oppdatert i 2024, så en gammel plakat kan være feil uten at noen løy.", f: FIG.hekil() },
    { t: "Noen spørsmål hører ikke hjemme hos en søkemotor. Gjelder det **deg** og kroppen din, vet et menneske mer: helsesykepleier, fastlege eller en voksen du stoler på. Alarmtelefonen for barn og unge er **116 111**. Ved fare for liv ringer du **113**." },
    { t: "Husk personvernet: Skriv ikke navn, sykdom eller bilder av andre inn i en KI. Du vet ikke alltid hva som lagres." },
    { t: "Prøv på skolekjøkkenet: La en KI lage oppskriften på en middag. Gå gjennom med rød penn før dere starter. Stemmer mengdene? Er temperaturen trygg? Er allergenene nevnt? Først da er oppskriften klar til bruk." }
  ],
  B: `1 # språkmodell # KI som lager tekst ved å forutsi hva som passer videre
1 # kildehenvisning # opplysning om hvor noe er hentet fra
1 # avsender # den som står bak rådet
2 # hallusinere # når en KI finner på noe og skriver det som om det er sant
2 # Helsenorge # felles nettsted for offentlig helseinformasjon
2 # oppdatert # endret slik at det stemmer med ny kunnskap
3 # førstehåndskilde # stedet der opplysningen ble til, for eksempel selve forskriften
3 # filterboble # at du mest får se det du allerede liker eller er enig i
4 # skjevhet # at noe er over- eller underrepresentert i det en KI har lært av
4 # etterprøvbar # som andre kan kontrollere selv`,
  P: `1 # En KI kan skrive feil med stor selvsikkerhet # Et svar som er godt formulert, er riktig
1 # Helsenorge er laget av offentlige helsemyndigheter # Den øverste lenken i et søk er alltid den beste kilden
2 # En KI kan finne på en kilde som ikke finnes # Når en KI oppgir en rapport, er den kontrollert
2 # Gamle råd kan være utdaterte uten at noen har løyet # Kostråd er de samme for alltid
3 # Det du ser i strømmen din, er valgt ut etter hva du liker # Strømmen viser et tilfeldig utvalg av alt som finnes
3 # Spørsmål om din egen kropp bør du ta med et menneske med fagkunnskap # En KI kan stille diagnose like godt som en lege som undersøker deg
4 # To nettsteder kan ha skrevet av den samme feilen # Når tre nettsteder sier det samme, må det være sant
4 # En KI kan gi ulike svar på samme spørsmål # En KI svarer alltid likt når spørsmålet er likt
5 # Hvor nøye du sjekker, bør avhenge av hva som kan gå galt # Alle opplysninger må sjekkes like grundig`,
  K: `1 # Du får en middagsoppskrift fra en KI. Sett stegene i rekkefølge. # Les hele oppskriften|Sjekk temperaturer og allergener mot en sikker kilde|Rett feilene du fant|Lag maten # Rett opp før du tenner plata, ikke etterpå.
3 # En nettside påstår at «forskere anbefaler» et tilskudd. Hvordan finner du ut av det? # Se om nettsiden oppgir en kilde|Finn studien det vises til|Les hva studien faktisk sier|Sammenlign med det Helsedirektoratet skriver, og bestem om rådet holder # Ofte stopper det allerede på første steg.
4 # Sett råd om mat etter hvor viktig det er å kontrollere dem, viktigst først. # hva et barn med nøtteallergi tåler|hvor varm kyllingen skal være|hvor lenge gjærdeigen bør heve|hvilken farge servietten bør ha # Jo større skade en feil kan gjøre, desto viktigere er det å sjekke.`,
  Y: `1 # En språkmodell forutsier hvilke [ord|bilder|priser] som passer. Derfor må du [sjekke|dele|lære utenat] viktige opplysninger. # Den kan ha rett, men gir ingen garanti.
2 # Når en KI finner på noe, sier vi at den [hallusinerer|oppdaterer|søker]. Det kan være tall, sitater eller [kilder|bokstaver]. # Prøv alltid å finne kilden selv.
3 # Ved spørsmål om deg og din egen kropp er [helsesykepleier|en profil i sosiale medier|en KI] et godt valg. Ved fare for liv ringer du [113|116 117|22 59 13 00]. # 116 117 er legevakta, og 22 59 13 00 er Giftinformasjonen.
4 # At tre sider sier det samme, er [ikke nok|et bevis]. De kan ha brukt den samme [kilden|fargen]. # Finn førstehåndskilden.`,
  S: [
    { n: [1, 4], sp: "Kan du stole på rådet uten videre, eller må du sjekke det først?", k: ["God kilde", "Må sjekkes"], t: `0 # Helsedirektoratets kostråd
0 # Mattilsynets råd om grilling
0 # Matvaretabellen
0 # en fersk lærebok
0 # helsesykepleier
1 # et KI-svar uten kilder
1 # en nettbutikk som selger vitaminer
1 # et innlegg med mange hjerter
1 # et skjermbilde uten avsender
1 # en oppskrift på et ukjent nettsted
1 # en video med dramatisk musikk`, hint: "Vet du hvem som har ansvaret for at det stemmer?" },
    { n: [2, 5], sp: "Du bruker en KI på kjøkkenet. Hvor nøye må du kontrollere svaret?", k: ["Alltid kontrollere", "Greit å prøve seg fram"], t: `0 # kjernetemperatur i kylling
0 # om en saus inneholder nøtter
0 # hvor lenge rester kan spises
0 # om en sopp fra skogen kan spises
0 # hva du skal gjøre ved brannskade
1 # forslag til navn på retten
1 # ideer til pynt på bordet
1 # hvilke urter som kan passe til tomat
1 # tips til musikk under middagen
1 # en morsom velkomsttale`, hint: "Hva er det verste som kan skje hvis svaret er feil?" }
  ],
  M: [
    { n: [1, 3], sp: "En KI har svart på spørsmål om mat. Trykk på setningene som er **farlig gale**.", l: [...HEOK.map(x => `0 # ${x}`), ...HEK.slice(0, 7).map(x => `1 # ${x[0]} # ${x[1]} ${x[2] || ""}`)].join("\n"), hint: "Sammenlign med det du kan om temperatur, nedkjøling og førstehjelp." },
    { n: [3, 5], sp: "Trykk på rådene i KI-svaret som er **feil**.", l: [...HEK.map(x => `1 # ${x[0]} # ${x[1]} ${x[2] || ""}`), ...HEOK.map(x => `0 # ${x}`)].join("\n"), hint: "Spør om hver setning: Hva kan skje hvis noen følger rådet?" }
  ],
  Q: `1 # En KI skriver at kylling er ferdig ved 60 °C. Hva gjør du? # Sjekker hos Mattilsynet og steker til 75 °C # Stoler på svaret, for det var helt sikkert|Tar snittet av 60 og 75 °C|Spør KI-en om den er sikker, og følger det # En KI kan bekrefte sin egen feil. Bruk en kilde med ansvar. # Hvem har ansvaret for råd om trygg mat?
1 # Hvor finner du de norske kostrådene? # hos Helsedirektoratet # på baksiden av en brusflaske|i en app for treningsklær|hos den som selger tilskudd # Kostrådene er også forklart på Helsenorge. # Hvem lager råd for helsa til hele befolkningen?
1 # Hva er tryggest å bruke en KI til på kjøkkenet? # ideer til tilbehør # å avgjøre om en sopp er giftig|å finne ut hva en allergiker tåler|å vurdere om en brannskade trenger lege # Blir ideen dårlig, smaker det litt rart. Er de andre svarene feil, kan noen bli skadet. # Hva skjer hvis svaret er feil?
1 # Hva bør du se etter for å vite om en nettside er fersk? # når den sist ble oppdatert # hvor mange bilder den har|hvor stor skriften er|hvor lang adressen er # Råd kan endre seg. Kostrådene ble oppdatert i 2024. # Hvilken opplysning handler om tid?
2 # Hva betyr det at en KI «hallusinerer»? # Den finner på ting # Den slår seg av av seg selv|Den svarer på et annet språk|Den nekter å svare på spørsmål # Den kan for eksempel oppgi en rapport som ikke finnes. # Tenk på noe som virker ekte, men ikke er det.
2 # To søkeresultater er merket «Sponset». Hva betyr det? # Noen har betalt for plassen # Siden er kontrollert av myndighetene|Siden er mest lest|Siden er skrevet av forskere # Betalte treff ligger ofte øverst, men det gjør dem ikke riktigere. # Hvem har bestemt at de skal ligge øverst?
2 # Du finner et råd om jerntilskudd på en side som også selger jerntabletter. Hva er klokt? # sjekke rådet hos Helsenorge # kjøpe to esker, så er du sikker|stole på det, for de kan mye om jern|spørre kundeservice om du trenger det # For mye jern kan være skadelig. Bare en blodprøve viser om du mangler det. # Hvem har ingen penger å tjene på svaret?
2 # Hvorfor er det dumt å skrive en venns allergi og fulle navn inn i en KI? # Det er private helseopplysninger # KI-en forstår ikke ordet allergi|Navnet gjør svaret kortere|Det er bare lov på engelsk # Skriv heller «en gjest med nøtteallergi». # Hva vet du om hvor teksten blir lagret?
3 # Tre nettsider skriver ordrett det samme om en «mirakelkur». Hva kan forklare det? # De har kopiert den samme kilden # Tre er nok til å bevise noe|Alle tre har testet den selv|Myndighetene har skrevet tekstene # Tell uavhengige kilder, ikke antall treff. # Hvorfor er ordene helt like?
3 # Du ser bare videoer som hyller den samme dietten. Hva er mest sannsynlig? # Appen viser mer av det du har sett før # Nesten alle i verden spiser slik nå|Det er bevist at dietten virker for alle|Det finnes ingen som er kritiske til den # Søk aktivt etter andre syn, for eksempel hos Helsenorge. # Hva styrer hva du får se?
3 # Hva er en **førstehåndskilde** når du lurer på hva loven sier om reklame for usunn mat? # selve forskriften # et sammendrag i en blogg|en venn som har lest om det|en KI som har lest mange blogger # De andre kan være riktige, men gjengir det noen andre har skrevet. # Hvor står reglene skrevet for første gang?
3 # En plakat fra 2010 sier noe annet enn Helsedirektoratet i dag. Hvem følger du? # Helsedirektoratet i dag # plakaten, for den kom først|begge, annenhver dag|ingen, for råd som endres, er verdiløse # Nye studier kan gi nye råd. Det er et tegn på at noen følger med. # Hva har skjedd siden 2010?
4 # En KI gir deg en kilde: «Hansen m.fl., 2018». Hva er beste måte å sjekke den på? # søke opp studien og lese hva den sier # spørre den samme KI-en om kilden er ekte|telle hvor mange forfattere den har|anta at den finnes, siden den har årstall # Falske kilder ser ofte helt riktige ut. Finner du den ikke, skal du ikke bruke den. # Hvem kan bekrefte at den finnes?
4 # Hvorfor kan en KI gi dårligere svar om samisk mat enn om pizza? # Den har lest færre tekster om det # Samisk mat har ingen oppskrifter|Samisk mat kan ikke beskrives med ord|Pizza er et enklere ord å stave # Det en KI har lest lite om, kan den lettere ta feil av. Spør heller folk som kan faget, og bruk samiske kilder. # Hva er en KI trent på?
4 # Et søk på «er melk farlig» gir mange skremmende treff. Hva er et bedre søk? # «melk kostråd Helsedirektoratet» # «hvor farlig er melk egentlig»|«melk skandale»|«slutt med melk nå» # Spørsmålet ditt styrer svarene. Bruk nøytrale ord og en kilde du stoler på. # Hvilket søk forutsetter ikke svaret?
4 # Når bør du **ikke** nøye deg med et nettsøk? # når du er bekymret for egen helse # når du vil vite hva «al dente» betyr|når du mangler en idé til dessert|når du lurer på når erter er i sesong # Et menneske kan spørre deg tilbake og se helheten. Helsesykepleier har taushetsplikt. # Hva gjelder deg personlig?
5 # Klassen skal lage regler for bruk av KI i mat og helse. Hvilken regel er best? # «Bruk den til ideer, og sjekk alt som gjelder trygghet, allergi og helse» # «Bruk den aldri, for alt den skriver om mat og helse, er feil»|«Bruk den fritt, for den vet mer enn læreren og alle kokebøkene»|«Bruk den bare til allergi og temperaturer, for der trengs det mest hjelp» # Regelen skiller mellom lav og høy risiko, og den krever ansvar av den som bruker verktøyet. # Hvilken regel tar hensyn til hva som kan gå galt?
5 # En KI-oppskrift er merket «glutenfri», men inneholder byggryn. Hva lærer du av det? # Merkelapper må kontrolleres mot ingrediensene # Bygg er glutenfritt når en KI bruker det|Oppskriften er trygg om man bruker lite|Gluten finnes bare i hvete # Bygg inneholder gluten. For en med cøliaki er dette alvorlig. # Hvilke kornslag inneholder gluten?
5 # To elever er uenige om et kostråd. Den ene viser en film med en million visninger, den andre en kort tekst fra Helsedirektoratet. Hva veier tyngst? # teksten, for den bygger på samlet forskning og har en ansvarlig avsender # filmen, for så mange kan ikke ta feil|den korteste, for korte svar er riktigst|ingen, for alle kilder er like gode # Visninger måler interesse, ikke sannhet. # Hva forteller antall visninger egentlig?
5 # Hva er den største forskjellen på å spørre en KI og å spørre helsesykepleier? # Helsesykepleieren kan følge opp og har ansvar for rådet # KI-en er alltid riktigere, men saktere|Helsesykepleieren svarer bare på spørsmål om mat|Det er ingen forskjell når spørsmålet er det samme # En fagperson har utdanning, taushetsplikt og kan se deg igjen. # Hvem kan stilles til ansvar?`,
  X: [
    [1.5, 1, 5, (r, n) => { const l = r.trekk(HEH, 4), x = l[0]; if (n > 2 && r.sjanse(.4)) return { type: "par", sp: "Hvor går du først?", par: l.map(y => [y[0], stor1(y[1])]), losning: l.map(y => `${y[0]} → **${stor1(y[1])}**`).join("\n") }; return { type: "valg", sp: `${x[0]}\n\nHvor går du først?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `${stor1(x[1])}. Velg den som har ansvar for akkurat dette.`, hint: "Haster det? Gjelder det deg selv, eller er det et faktaspørsmål?" }; }],
    [1.5, 1, 4, (r, n) => { const x = r.av(HEK), a = r.trekk(HEK.filter(y => y !== x), 3); return { type: "valg", sp: `En KI skriver:\n\n{lilla:«${x[0]}»}\n\nHva er riktig?`, svar: x[1], feil: a.map(y => y[0]), losning: `${x[1]}${x[2] ? " " + x[2] : ""} Slikt kan du sjekke hos Mattilsynet eller Helsenorge.`, hint: "De andre forslagene er også feil fra en KI. Hvilket svar er trygt?" }; }]
  ],
});

/* ============================== INFORMASJON OM MATPRODUKSJON ============================== */
FIG.inmerk = () => rad([[F.merke("norsk"), "Nyt Norge"], [F.merke("okologisk"), "Ø-merket"], [F.merke("rettferdig"), "rettferdig handel"], [F.merke("betegnelse"), "beskyttet betegnelse"]], 105);
FIG.inrek = () => F.reklame({ slagord: "Fra de grønneste engene", vare: "melk", slag: "plakat", merke: "Solgard", triks: ["sunn", "farger"], farge: "grønn", vis: true });
FIG.inlaks = () => F.bilde("laksevei", { navn: true });
FIG.inparter = () => F.tabell([["Hvem", "Hva de vil", "Hva de gjerne framhever"], ["produsenten", "selge varen", "kvalitet, arbeid, tradisjon"], ["interesseorganisasjonen", "endre noe", "problemene"], ["myndighetene", "følge opp loven", "tall og regler"], ["forskeren", "finne ut av det", "funn og usikkerhet"]]);
const INM = [["Ø-merket", "råvarene er økologiske og kontrollert", "Debio", "okologisk", "økologisk"], ["Nyt Norge", "norske råvarer, laget og pakket i Norge", "Stiftelsen Norsk Mat", "norsk", "norsk"], ["Nøkkelhullet", "sunnere valg innenfor en varegruppe", "myndighetene i Norden", "nokkelhull", "sunnere"], ["et merke for rettferdig handel", "minstepris og et ekstra beløp til bøndene", "en uavhengig organisasjon", "rettferdig", "rettferdig"], ["et merke for bærekraftig fiske", "villfanget fisk fra kontrollert fiske", "en uavhengig organisasjon", "fiske", "fisket"]];
const INP = [
  ["Fisk i oppdrett kan få lus og sykdom, og mange dør før slakt.", "Dyrevelferd", "dyrevelferd"],
  ["Næringen gir arbeid i mange små kystkommuner.", "Arbeid og økonomi", "arbeid"],
  ["Rømt laks kan blande seg med villaks.", "Natur og miljø", "natur"],
  ["Laks er en god kilde til omega-3 og vitamin D.", "Mat og helse", "helse"],
  ["Laks er en av Norges største eksportvarer.", "Arbeid og økonomi", "arbeid"],
  ["Laks har lavere klimaavtrykk per kilo enn storfekjøtt.", "Natur og miljø", "natur"],
  ["Avfall fra merdene kan havne på bunnen under anlegget.", "Natur og miljø", "natur"],
  ["En laks på matfatet gir protein av høy kvalitet.", "Mat og helse", "helse"],
  ["Rensefisk som skal spise lus, kan også få det vanskelig.", "Dyrevelferd", "dyrevelferd"],
  ["Bedriftene betaler skatt til kommune og stat.", "Arbeid og økonomi", "arbeid"]
];
const ING = [
  ["Miljøvennlig!", 1, "Hva er bedre enn før, og hvor mye?"], ["Klimanøytral burger", 1, "Er utslippene kuttet, eller er det bare kjøpt klimakvoter?"], ["100 % naturlig og grønn", 1, "«Grønn» er ikke målt, og «naturlig» sier ingenting om miljøet."], ["For en bedre framtid", 1, "Det er et ønske, ikke en opplysning."], ["Bærekraftig valg", 1, "Ordet er så stort at det må forklares og dokumenteres."],
  ["Flaska er laget av 50 % resirkulert plast", 0, "Tallet kan kontrolleres."], ["Ø-merket, kontrollert av Debio", 0, "Et uavhengig merke med klare krav."], ["Utslippet per liter er 12 % lavere enn i 2020, se rapporten", 0, "Den sier hvor mye, siden når og hvor det kan sjekkes."], ["Kassen kan sorteres som papp", 0, "Konkret og nyttig."], ["Tomatene er dyrket i Norge, i drivhus varmet med vannkraft", 0, "Den sier hvor og hvordan."]
];
lag({
  id: "mh10-informasjon", kap: "Kritisk blikk", navn: "Hva forteller de om maten?", ikon: "🏷️", om: "Vurder reklame, merker og debatter om hvordan maten blir laget.",
  forklar: () => [
    { t: "«Fra de grønneste engene», sier reklamen. Hvordan har kyrne det egentlig? Det får du ikke vite. Nesten ingen av oss ser hvor maten blir laget. Derfor må vi kunne lese **det andre forteller** om den.", f: FIG.inrek() },
    { t: "Alle som forteller om mat, har et ståsted. Det betyr ikke at de lyver. Men de **velger ut** hva de viser. Spør: Hva vil denne avsenderen, og hva er ikke nevnt?", f: FIG.inparter() },
    { t: "**Merker** med uavhengig kontroll er mer verdt enn fine ord. Ø-merket betyr at minst 95 % av råvarene fra jordbruket er økologiske. Nyt Norge betyr norske råvarer. Men hvert merke svarer bare på **ett** spørsmål: En økologisk vare kan være reist langt, og en norsk vare kan ha høyt klimaavtrykk.", f: FIG.inmerk() },
    { t: "**Grønnvasking** er å virke mer miljøvennlig enn man er. Kjennetegn: store ord uten tall, grønne farger, eller å skryte av én liten ting og tie om resten. Påstander i reklame må kunne dokumenteres. I juni 2026 vedtok Stortinget enda strengere regler for ord som «miljøvennlig». De skal etter planen gjelde fra 2027." },
    { t: "Se på et ekte stridstema: **lakseoppdrett**. Norge lager mer enn 1,5 millioner tonn laks i året. Det gir arbeid, eksport og sunn mat. Samtidig er lakselus, rømming og høy dødelighet store problemer. Begge deler er sant på en gang.", f: FIG.inlaks() },
    { t: "Når to sider er uenige, kan du skille tre ting:\n• **Fakta:** Hvor mange fisk dør? Det kan telles.\n• **Årsaker:** Hvorfor dør de? Det kan forskes på.\n• **Verdier:** Hvor mye skal arbeidsplasser veie mot dyrevelferd? Det må vi **diskutere**. Ingen måling gir svaret." },
    { t: "Lær å lese **bilder og ord**: «Gårdens» og «håndlaget» har sjelden en fast betydning. Et ord som «frittgående» har derimot krav knyttet til seg når det gjelder egg. Lurer du, så let etter reglene bak ordet." },
    { t: "Finn tre pakker på skolekjøkkenet. Legg hver opplysning i én av to bunker: «kan kontrolleres» og «stemning». Hvilken pakke forteller mest om hvordan maten er blitt til?" }
  ],
  B: `1 # opprinnelse # hvor maten eller råvaren kommer fra
1 # merkeordning # krav bak et merke på en vare
1 # økologisk # dyrket uten kunstgjødsel og uten de fleste sprøytemidler
2 # grønnvasking # å virke mer miljøvennlig enn man er
2 # dyrevelferd # hvordan dyrene har det
2 # merd # stor not i sjøen der oppdrettsfisk lever
3 # sporbarhet # at varen kan følges tilbake til der den ble laget
3 # interesseorganisasjon # gruppe som arbeider for et bestemt syn
3 # uavhengig kontroll # at noen utenfor bedriften sjekker at kravene er fulgt
4 # klimakompensasjon # å betale for utslippskutt et annet sted
4 # beskyttet betegnelse # matnavn som krever et bestemt sted eller en bestemt måte`,
  P: `1 # Bilder på pakka er valgt for å selge # Bildet på pakka viser gården varen kommer fra
1 # Et merke med uavhengig kontroll sier mer enn et slagord # Alle grønne merker betyr det samme
2 # En økologisk vare kan ha reist langt # Økologisk betyr at varen er laget i nærheten
2 # Nyt Norge sier hvor råvarene kommer fra # Nyt Norge betyr at varen er økologisk
3 # To motparter kan begge ha riktige fakta og likevel være uenige # Når folk er uenige, må den ene lyve
3 # En organisasjon kan ha rett selv om den har et klart mål # Bare produsenten vet sannheten om produksjonen
4 # «Klimanøytral» kan bety at noen har betalt for kutt et annet sted # «Klimanøytral» betyr at varen ikke har gitt utslipp
4 # Spørsmålet om hva som er viktigst, handler om verdier # Alle spørsmål om matproduksjon kan avgjøres med målinger
5 # Å utelate noe viktig kan være like villedende som å skrive feil # Så lenge alle setninger er sanne, er informasjonen god`,
  K: `1 # Slik vurderer du en påstand på en pakke. Sett stegene i rekkefølge. # Les hva som står, ord for ord|Spør om det kan måles eller sjekkes|Se om et uavhengig merke støtter det|Søk etter reglene bak merket|Gjør deg opp en mening # Mange stopper ved bildet. Du kan gå fire steg lenger.
2 # Følg laksen fra start til middag. # rogn og yngel i ferskvann|smolt som tåler sjøvann|merd i sjøen|slakteri og foredling|kjølebil|butikk # Laksen er i ferskvann først, akkurat som villaksen.
4 # Du skal lede en rettferdig debatt om oppdrett. Sett arbeidet i rekkefølge. # Samle fakta begge sider er enige om|La hver side legge fram sitt syn|Finn ut hva uenigheten egentlig handler om|Drøft mulige løsninger|Oppsummer uten å velge side # Å starte med det man er enige om, gjør resten lettere.`,
  Y: `1 # Ø-merket sier at varen er [økologisk|norsk|sunnere]. Nøkkelhullet sier at den er [et sunnere valg i sin gruppe|økologisk|kortreist]. # Hvert merke svarer på sitt spørsmål.
2 # Når en bedrift virker mer miljøvennlig enn den er, heter det [grønnvasking|merking|sporing]. Et tegn er store ord uten [tall|farger]. # Be om dokumentasjon.
3 # «Hvor mange fisk dør i merdene?» er et spørsmål om [fakta|verdier]. «Er det verdt det?» er et spørsmål om [verdier|fakta]. # Det første kan telles. Det andre må diskuteres.
4 # Stortinget har vedtatt at ord som «miljøvennlig» skal kreve [anerkjent dokumentasjon|et grønt bilde] i [reklame|private samtaler]. # Vedtaket kom i juni 2026, og reglene skal etter planen gjelde fra 2027.`,
  S: [
    { n: [1, 4], sp: "Kan opplysningen kontrolleres, eller er den bare stemning?", k: ["Kan kontrolleres", "Bare stemning"], t: ING.map(x => `${x[1] ? 1 : 0} # ${x[0]} # «${x[0]}»: ${x[2]}`).join("\n"), hint: "Står det et tall, et sted eller et merke med krav?" },
    { n: [3, 5], sp: "Hvilken side av oppdrettsdebatten handler setningen om?", k: ["Dyrevelferd", "Natur og miljø", "Arbeid og økonomi", "Mat og helse"], t: INP.map(x => `${["Dyrevelferd", "Natur og miljø", "Arbeid og økonomi", "Mat og helse"].indexOf(x[1])} # ${x[0]}`).join("\n"), hint: "Hvem eller hva blir påvirket?" },
    { n: [2, 5], sp: "Er spørsmålet et spørsmål om fakta eller om verdier?", k: ["Fakta", "Verdier"], t: `0 # Hvor mange høner bor i fjøset?
0 # Hvor mye drivstoff bruker fiskebåten?
0 # Hvilke land kommer soyaen fra?
0 # Hvor mye mat gir ett dekar poteter?
0 # Hvor stor del av laksen dør før slakt?
1 # Er det riktig å spise dyr?
1 # Bør norsk mat få støtte selv om den er dyrere?
1 # Hva er viktigst: lav pris eller god plass til dyrene?
1 # Bør vi bruke fjellbeite selv om det gir konflikt med rovdyr?
1 # Skal kommende generasjoner telle like mye som oss?`, hint: "Kan svaret måles eller slås opp, eller må vi bli enige om hva som er viktigst?" }
  ],
  I: [{ b: "laksevei", n: [2, 3], sp: "Hvilket ledd i laksens vei viser spørsmålstegnet?", d: `1 # settefisk # settefiskanlegget # yngel vokser opp i ferskvann på land
1 # merd # merden # laksen vokser i en not i sjøen
2 # lakseforedling # foredlingen # fisken blir slaktet, renset og delt opp
2 # kjolebil # kjølebilen # frakter fisken kaldt til butikken
3 # butikklaks # butikken # kunden velger vare og leser merkingen
3 # laksemiddag # middagen # laksen blir til mat` }],
  Q: `1 # På en pakke egg står det et bilde av høner på en stor eng. Hva vet du sikkert? # Bildet er valgt for å selge # Hønene lever på denne enga|Eggene er helt sikkert økologiske|Gården ligger i nærheten av butikken # Se heller etter ord med krav bak seg, som «frittgående» eller «økologisk». # Hvem har bestemt hvilket bilde som skal stå der?
1 # Hva betyr Ø-merket? # Varen er økologisk og kontrollert # Varen er laget på Østlandet|Varen er sunnere enn alle andre|Varen er pakket i resirkulert papir # Debio kontrollerer økologisk mat i Norge. # Hvilket ord begynner på Ø?
1 # Hvilken setning sier **mest** om hvordan maten er laget? # «Melk fra kyr som går ute minst 16 uker i året» # «Ekte melkeglede, akkurat slik du husker den»|«Melk slik den skal være, dag etter dag»|«Kjærlighet i hver dråpe, helt siden starten» # Den har et tall som kan sjekkes. # Hvilken kan kontrolleres?
1 # Hva er lurt å spørre om når en organisasjon deler en sterk film fra en gård? # Er dette vanlig, eller et unntak? # Hvilken musikk er brukt?|Hvor mange dyr synes i bildet?|Er filmen lang nok? # Filmen kan være helt ekte og likevel vise noe som er sjeldent. Se etter tall. # Viser filmen alle gårder eller én?
2 # Hvilken setning er det tydeligste eksempelet på grønnvasking? # «Vårt grønneste valg noen gang!» # «Laget av 50 % resirkulert plast»|«Ø-merket og kontrollert av Debio»|«Fraktet med tog fra Bergen til Oslo» # Den sier ikke hva som er blitt bedre. De andre kan sjekkes. # Hvor mangler det tall?
2 # Hvorfor finnes det uavhengige merker? # Kunder kan ikke kontrollere gården selv # Alle varer må ha minst tre merker|De gjør varen billigere|De viser hvilken vare som smaker best # Noen utenfor bedriften sjekker at kravene er oppfylt. # Hvem kan reise rundt og kontrollere?
2 # Et firma skryter av at sugerøret er av papir, men nevner ikke at juicen er flydd inn. Hva kalles det? # å tie om det som betyr mest # å være helt åpen om alt|å la noen uavhengige kontrollere|å gjøre varen lett å spore bakover # Det er en vanlig form for grønnvasking. # Hva er viktigst for miljøet her?
2 # Hva forteller «Tørrfisk fra Lofoten» med beskyttet betegnelse? # Navnet krever at fisken er laget der # Fisken er kåret til den beste på smak|Fisken er billigere enn annen tørrfisk|Fisken er fisket av den samme familien # Mattilsynet godkjenner slike navn. # Hva er det som er beskyttet?
3 # Oppdrettsnæringen skriver om arbeidsplasser. En miljøorganisasjon skriver om lus. Hva er det rimeligste å tenke? # Begge kan ha rett om hver sin del # Den ene av dem må nødvendigvis lyve|Den som skriver lengst, har som regel rett|Når de er uenige, finnes det ikke noe svar # De velger ulike sider. Du trenger begge for å se helheten. # Utelukker de hverandre?
3 # En burger blir solgt som «klimanøytral». Hva kan det bety? # Noen har betalt for kutt et annet sted # Den er laget helt uten utslipp noe sted|Den gjør klimaet litt kaldere når du spiser den|Kua har ikke sluppet ut metan mens den levde # All mat gir noe utslipp. Nye regler, som er vedtatt i Norge, skal stoppe slike ord når de bare bygger på klimakvoter. # Kan mat lages helt uten utslipp?
3 # «Norsk kylling» kan ha spist soya fra Brasil. Hva viser det? # Ett merke forteller ikke alt om en vare # Kyllingen er egentlig fra Brasil og ikke norsk|Det er forbudt å kalle kyllingen norsk|Soya vokser best når kyllingen bor i Norge # Dyret er norsk, men en del av fôret kommer fra andre land. # Hva må du vite for å se hele kjeden?
3 # Hva er en god grunn til å lese både produsentens og kritikernes nettsider? # Da ser du hva hver av dem har utelatt # Da kan du regne ut snittet av meningene|Da slipper du å lese tall|Da får du alltid samme svar # Finn også en kilde uten eget mål, som myndigheter eller forskere. # Hva kan du oppdage ved å sammenligne?
4 # En økologisk åker gir ofte mindre avling, men bruker ikke kunstgjødsel. Hva gjør det vanskelig å si hva som er «best»? # Svaret kommer an på hva vi måler # Ingen har målt hvor mye åkrene gir|Økologisk er alltid best på alle områder|Avlingen har ingenting å si for miljøet # Ulike mål gir ulike vinnere. Den som skriver, velger gjerne det målet som passer best. # Hva måler vi i hvert tilfelle?
4 # Hva er den viktigste grunnen til at Stortinget strammet inn regler om grønne påstander? # Kunder kunne bli villedet # Reklamen hadde for mange grønne farger|Bedriftene ville skrive kortere reklame|Miljøordene var vanskelige å forstå for barn # Når ordene ikke betyr noe, taper også de bedriftene som virkelig gjør en innsats. # Hvem ble lurt?
4 # En rapport om kjøttproduksjon er betalt av kjøttbransjen. Hva bør du gjøre? # sammenligne den med andre rapporter # kaste den, for den er helt sikkert feil|stole på den, for bransjen kan mest om kjøtt|bruke bare konklusjonen, for den er lettest å lese # Betaling gjør ikke rapporten gal, men du må vite om den. # Hva kan påvirke hvilke spørsmål som ble stilt?
4 # «90 % av fisken vår er merket!» Hvilket spørsmål avslører mest? # Merket av hvem, og med hvilke krav? # Hvor stor er de siste 10 %?|Hvor fin er merkelappen?|Er fisken fersk? # Et firma kan lage sitt eget merke uten krav fra andre. # Hva er et merke verdt uten kontroll?
5 # Du skal lage en nøytral tekst om oppdrett. Hvilken innledning er best? # «Oppdrett gir arbeid og mat, men har problemer med lus, rømming og dødelighet.» # «Oppdrett ødelegger alt vi er glad i langs kysten, og det må stoppes nå.»|«Oppdrett er Norges aller største suksess, og kritikerne tar feil.»|«Oppdrett er noe alle er enige om, så her kommer bare tallene.» # Den tar med flere sider og bruker ikke ladde ord. # Hvilken kan begge sider være med på?
5 # En produsent har senket utslippet per pakke med 10 %, men selger 30 % flere pakker. Hva har skjedd med det samlede utslippet? # Det har økt # Det har sunket med 10 %|Det har sunket med 40 %|Det er uendret # $0{,}9\\cdot1{,}3=1{,}17$, altså 17 % mer. «10 % lavere per pakke» er sant, men forteller ikke alt. # Gang de to endringene sammen.
5 # Du skal bruke tre kilder i en oppgave om egg. Hvilket utvalg er best? # Mattilsynet, en eggprodusent og en dyrevernorganisasjon # tre innkjøpere av egg i den samme butikkjeden|tre innlegg fra den samme profilen med hund og høns|tre reklamefilmer fra samme eggprodusent i ulike år # Da får du regler, praksis og kritikk. # Hvilket utvalg gir flest ståsteder?
5 # Hva skiller en god kritisk leser fra en som bare er mistenksom? # Hen kan også la seg overbevise # Hen tror aldri på noe som står på en pakke|Hen stoler bare på folk hen kjenner|Hen velger alltid det dyreste for å være sikker # Å være kritisk er å vurdere, ikke å avvise alt. # Hva gjør hen når beviset er godt?`,
  X: [
    [1.6, 1, 4, (r, n) => { const l = r.trekk(INM, 4), x = l[0], v = r.hel(0, 2); if (v === 0) return { type: "valg", sp: "Hva sier dette merket om varen?", fig: F.merke(x[3]), svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `${stor1(x[0])}: ${x[1]}. Bak merket står ${x[2]}.${x[4] === "økologisk" ? " Minst 95 % av råvarene fra jordbruket må være økologiske." : ""} Merket sier ikke noe om andre sider ved varen.`, hint: "Se på formen og symbolet i merket." }; const p = r.trekk(INM, 4); if (v === 1) return { type: "par", sp: "Hva sier hvert merke?", par: p.map(y => [stor1(y[0]), y[1]]), losning: p.map(y => `**${stor1(y[0])}:** ${y[1]}.`).join("\n") }; const Q2 = { "økologisk": "om grønnsakene er dyrket uten kunstgjødsel", "norsk": "om kjøttet er norsk", "sunnere": "hvilken frokostblanding som er et sunnere valg", "rettferdig": "om bøndene som dyrket kakaoen, har fått en minstepris", "fisket": "om torsken kommer fra et kontrollert fiske" }; return { type: "valg", sp: `Du vil vite **${Q2[x[4]]}**. Hvilket merke ser du etter?`, svar: x[0], feil: l.slice(1).map(y => y[0]), losning: `${stor1(x[0])}: ${x[1]}.`, hint: "Hvert merke svarer på ett spørsmål." }; }],
    [1.2, 2, 5, (r, n) => { const x = r.av(ING.filter(y => y[1])), f = ING.filter(y => y[1] && y !== x); return { type: "valg", sp: `På en tenkt vare står det:\n\n{gronn:«${x[0]}»}\n\nHva er den beste innvendingen?`, svar: x[2], feil: r.trekk(["Alle slike påstander er løgn, så varen må være skadelig.", "Varen er sikkert dyrere enn de andre i den samme hylla.", "Jeg har aldri hørt om denne produsenten før i dag.", "En vare som er pakket inn, kan aldri være bra for miljøet.", "Mange andre produsenter skriver det samme på pakkene sine."], 3), losning: `${x[2]} Uten slike svar er påstanden bare stemning.`, hint: "Hva trenger du å vite for å tro på det?" }; }],
    [1.4, 3, 5, (r, n) => { const p = r.av([5, 10, 15, 20, 25]), s = r.av([10, 20, 25, 30, 40, 50]), f = rund((1 - p / 100) * (1 + s / 100), 4), e = rund((f - 1) * 100, 2), v = r.av([["yoghurt", "beger"], ["burger", "stykk"], ["saft", "flaske"], ["pizza", "stykk"], ["pasta", "pose"]]); if (Math.abs(e) < 1e-9) return { type: "valg", sp: `En bedrift som lager ${v[0]}, har kuttet utslippet per ${v[1]} med ${p} %, men selger ${s} % flere. Hva skjer med det **samlede** utslippet?`, svar: "Det er uendret", feil: ["Det øker", "Det synker"], losning: `$${tall(1 - p / 100)}\\cdot${tall(1 + s / 100)}=1$. Kuttet per ${v[1]} blir spist opp av økt salg.`, hint: "Gang de to vekstfaktorene." }; return rt({ sp: `En tenkt bedrift som lager ${v[0]}, har kuttet utslippet **per ${v[1]} med ${p} %**, men selger **${s} % flere**.\n\nHvor mange prosent ${e > 0 ? "**øker**" : "**synker**"} det samlede utslippet?`, svar: Math.abs(e), enhet: "%", tol: .06, l: [[`${tall(1 - p / 100)}\\cdot${tall(1 + s / 100)}=${tall(f)}`, "vekstfaktorene ganget"], [e > 0 ? `${tall(f)}-1=${tall(rund(f - 1, 4))}` : `1-${tall(f)}=${tall(rund(1 - f, 4))}`, `altså ${tall(Math.abs(e))} %`]], etter: `Reklamen kan si «${p} % lavere utslipp per ${v[1]}», og det er sant. Men det er ikke hele historien.`, hint: `${p} % ned gir vekstfaktor ${tall(1 - p / 100)}. ${s} % opp gir ${tall(1 + s / 100)}.` }); }]
  ],
  rask: `Ø-merket # økologisk # norsk|glutenfri|vegansk
Nyt Norge # norske råvarer # økologisk|sunnere|resirkulert
Nøkkelhullet # sunnere valg # norsk|økologisk|kortreist
Store grønne ord uten tall # grønnvasking # sporbarhet|merking|pant
Not i sjøen for laks # merd # ruse|garn|line
Hvor varen kommer fra # opprinnelse # holdbarhet|enhetspris|næring
Økologisk krav # minst 95 % # minst 50 %|minst 75 %|minst 10 %
Følge varen bakover # sporbarhet # rabatt|frakt|sesong`
});

/* ============================== FORBRUKERMAKT ============================== */
FIG.mabil = () => F.bilde("makt", { navn: true });
FIG.mavei = () => F.tabell([["Slik kan du påvirke", "Eksempel", "Hvor sterkt?"], ["kjøpe eller la være", "velge fisk med merke", "svakt alene, sterkt når mange gjør det"], ["spørre og si fra", "«Hvor kommer kyllingen fra?»", "kan nå sjefen i butikken"], ["gå sammen", "underskrifter, kampanje, forening", "kan endre en hel bransje"], ["påvirke politikk", "ungdomsråd, høring, stemme ved valg", "kan endre reglene for alle"]]);
FIG.mapalme = () => F.soyler([["2011", 100], ["ett år\netter", 33]], { over: true, enhet: "palmeolje i norsk mat (2011 = 100)" });
FIG.madag = () => F.soyler([["tre største\nkjedene", 97], ["alle andre", 3]], { over: true, enhet: "prosent av dagligvarehandelen i 2025" });
FIG.makort = () => F.kjede([["gaarden", "gård"], ["dyretransport", "transport"], ["butikkjott", "stor kjede"], ["kjottmiddag", "middag"]], { kol: 4, navn: true });
const MAV = [
  ["En hel skoleklasse får kantina til å bytte til rettferdig kakao.", "gå sammen"], ["Du lar være å kjøpe brus fra et merke du er uenig med.", "kjøpe eller la være"], ["En gjest spør restauranten hvor fisken er fanget.", "spørre og si fra"], ["En ungdomsorganisasjon sender innspill til en ny lov om dyrevelferd.", "påvirke politikk"],
  ["Tusen kunder skriver under på et krav til en butikkjede.", "gå sammen"], ["En familie kjøper grønnsaker direkte fra en bonde.", "kjøpe eller la være"], ["Du skriver til en produsent om for mye plast rundt agurken.", "spørre og si fra"], ["En 18-åring stemmer på partiet som er mest enig med hen om landbruk.", "påvirke politikk"],
  ["En klasse vil ha skolefrukt og møter i kommunestyret for å legge fram saken.", "påvirke politikk"], ["Naboer bestiller mat sammen fra lokale produsenter.", "gå sammen"], ["En kunde klager når «norske» epler er fra et annet land.", "spørre og si fra"], ["Du velger egg fra frittgående høner.", "kjøpe eller la være"]
];
lag({
  id: "mh10-makt", kap: "Kritisk blikk", navn: "Forbrukermakt", ikon: "✊", om: "Hvor mye kan du påvirke med handlekurven, og hva må til for å endre mer?",
  forklar: () => [
    { t: "Du kjøper én pakke egg. Merker noen det? Nei. Men butikken teller hver eneste vare, og når mange velger likt, endrer hylla seg. Hvor mye makt har egentlig en **forbruker**?", f: FIG.mabil() },
    { t: "Et kjent eksempel: I 2011 satte en norsk kampanje søkelyset på **palmeolje** og regnskog. Mat med palmeolje ble listet opp, kunder spurte, og produsentene byttet ut oljen. På ett år falt forbruket i norsk mat med omtrent to tredeler.", f: FIG.mapalme() },
    { t: "Men saken har flere sider. Oljepalmen gir mye olje per dekar. Erstattes den av planter som gir mindre, trengs det **mer** jord. Og småbønder kan miste inntekt. Derfor mener noen at krav til produksjonen er bedre enn boikott." },
    { t: "Makten er **ujevnt fordelt**. I Norge hadde de tre største dagligvarekjedene til sammen omtrent 97 % av handelen i 2025. De bestemmer hva som får plass i hylla. Du kan bare velge mellom det som står der.", f: FIG.madag() },
    { t: "Derfor finnes det flere veier enn handlekurven: spørre, gå sammen og påvirke politikk. Reglene for burhøns, reklame mot barn og matsvinn er ikke laget av enkeltkunder alene, men av mange som sa fra over lang tid.", f: FIG.mavei() },
    { t: "**Lokalt** kan du handle direkte: på Bondens marked, i en REKO-ring der du bestiller og henter hos produsenten, eller i et andelslandbruk der medlemmene deler både avling og risiko. **Globalt** kan du se etter rettferdig handel. Kakao, kaffe og bananer dyrkes ofte av små bønder langt unna.", f: F.bilde("kakaovei", { navn: true }) },
    { t: "Hva med dem som har lite penger? Å «stemme med lommeboka» gir flest stemmer til dem som har mest. Derfor er det urettferdig å dømme andre for det de kjøper. Et valg kan være riktig for deg uten å være mulig for alle." },
    { t: "Velg én råvare dere bruker ofte på skolekjøkkenet. Finn ut hvor den kommer fra, og skriv ett kort, høflig spørsmål til produsenten. Et godt spørsmål har én sak, er konkret og ber om svar." }
  ],
  B: `1 # forbruker # den som kjøper og bruker varer
1 # forbrukermakt # det kunder kan påvirke gjennom valgene sine
1 # etterspørsel # hvor mye kundene vil kjøpe
2 # boikott # å la være å kjøpe for å protestere
2 # rettferdig handel # handel med krav til pris og arbeidsforhold for produsenten
2 # REKO-ring # ordning der kunder bestiller mat direkte fra lokale produsenter
3 # andelslandbruk # gårdsdrift der medlemmene deler avlingen og risikoen
3 # leverandørkjede # alle leddene fra råvare til kunde
3 # markedsmakt # stor innflytelse fordi man har en stor del av salget
4 # høring # at alle kan sende innspill før en regel blir bestemt
4 # lobbyarbeid # å prøve å påvirke politikere på vegne av en gruppe`,
  P: `1 # Én kunde betyr lite, men mange kunder kan endre utvalget # Butikken merker ikke hva kundene kjøper
1 # Å spørre i butikken er også en måte å påvirke på # Bare voksne kan si fra om mat
2 # En boikott kan ramme arbeidere som ikke har skyld # En boikott har bare gode virkninger
2 # Utvalget i hylla er bestemt av kjedene # Kundene kan velge blant all mat som finnes
3 # Den som har dårlig råd, har mindre makt som kunde # Alle har like mye makt i butikken
3 # Regler kan endre hele bransjen på en gang # Lover har mindre virkning enn det én kunde kjøper
4 # Å bytte ut palmeolje kan kreve mer jord til andre planter # Uten palmeolje forsvinner all avskoging
4 # Folk under 18 kan påvirke gjennom ungdomsråd og organisasjoner # Man har ingen innflytelse før man kan stemme
5 # Hva folk sier de vil kjøpe, og hva de kjøper, er ofte ulikt # Spørreundersøkelser viser nøyaktig hva folk kjøper`,
  K: `1 # Slik kan valgene dine nå fram. Sett leddene i rekkefølge. # Mange kunder velger en ny vare|Butikken ser det på salgstallene|Butikken bestiller mer|Produsenten lager mer|Utvalget i hylla endrer seg # Det tar tid, og det krever at mange gjør det samme.
2 # Du skal skrive til en produsent. Sett delene av brevet i rekkefølge. # hilsen og hvem du er|hva saken gjelder|ett klart spørsmål|takk, og når du håper på svar # Korte og høflige brev får oftere svar.
4 # Fra idé til ny regel. Sett leddene i rekkefølge. # Noen oppdager et problem|En organisasjon samler fakta og støtte|Myndighetene lager et forslag|Alle kan sende innspill i en høring|Regelen blir vedtatt|Noen kontrollerer at den blir fulgt # Det kan ta mange år.`,
  Y: `1 # Når mange vil ha en vare, øker [etterspørselen|enhetsprisen|holdbarheten]. Da bestiller butikken [mer|mindre]. # Salgstallene styrer bestillingen.
2 # Å la være å kjøpe som protest heter [boikott|høring|rabatt]. Den virker best når [mange|få] er med. # En boikott uten forklaring blir sjelden forstått.
3 # I 2025 hadde de [tre|ti|tjue] største kjedene omtrent [97 %|50 %|70 %] av dagligvarehandelen i Norge. # Det gir dem stor makt over hva som kommer i hylla.
4 # I et andelslandbruk deler medlemmene [avling og risiko|bare overskuddet]. Blir det tørke, får [alle litt mindre|bare bonden tapet]. # Bonden får trygghet, og medlemmene får mat de vet hvor kommer fra.`,
  S: [
    { n: [1, 4], sp: "Hva slags påvirkning er dette?", k: ["Kjøpe eller la være", "Spørre og si fra", "Gå sammen", "Påvirke politikk"], t: MAV.map(x => `${["kjøpe eller la være", "spørre og si fra", "gå sammen", "påvirke politikk"].indexOf(x[1])} # ${x[0]}`).join("\n"), hint: "Går det til politikerne eller et valg, er det politikk, også når mange gjør det. Ellers: Er du alene eller flere?" },
    { n: [2, 5], sp: "Taler dette **for** eller **mot** at boikott av en vare er den beste løsningen?", k: ["For", "Mot"], t: `0 # Produsenten merker det raskt på inntektene.
0 # Media skriver om saken når mange er med.
0 # Du slipper å støtte noe du synes er galt.
0 # Andre produsenter kan bli redde for det samme og endre seg.
1 # Småbønder langt unna kan miste inntekten.
1 # Erstatningen kan være verre for miljøet.
1 # Produsenten kan selge varen til andre land i stedet.
1 # Alle bedriftene rammes, også de som gjør det bra.`, hint: "Gir det mer eller mindre av den endringen du ønsker?" }
  ],
  I: [{ b: "makt", n: [1, 3], tr: "Hvor ser du @? Trykk på tegningen.", sp: "Hva skjer i det leddet spørsmålstegnet viser?", d: `1 # kjop # at du velger en vare # mange like valg gir et tydelig signal
1 # butikk # at butikken ser salget # kassa registrerer hver eneste vare
1 # produsent # at produsenten lager mer # flere bestillinger gjør det lønnsomt å øke
2 # utvalg # at utvalget endres # ny vare får plass, og en annen forsvinner
2 # si # at kunder sier fra # spørsmål og kritikk når fram uten at du kjøper noe` }],
  Q: `1 # Hvordan merker butikken at flere vil ha grovt brød? # på salgstallene # på hvor glade folk ser ut|på været|ved å gjette # Hver vare som blir skannet, telles. # Hva skjer når varen går over kassa?
1 # Hva er en boikott? # å la være å kjøpe noe i protest # å kjøpe mye av noe man liker|å bytte en vare man angrer på|å handle når det er tilbud # Den virker best når folk også forklarer hvorfor. # Hva gjør man for å protestere?
1 # Hva er **rettferdig handel** ment å gi? # bedre pris og vilkår for bonden # billigere mat for kunden|kortere reisevei for maten|mer mat på samme jorde # Merket gir blant annet en minstepris. # Hvem skal det være rettferdig for?
1 # Hvor kan du snakke direkte med den som har laget maten? # på et marked der produsenten selv selger # ved selvbetjent kasse|i en nettbutikk med robotlager|i kiosken på stasjonen # Da kan du spørre om alt fra fôr til oppskrifter. # Hvor er det ingen ledd mellom dere?
2 # Hvorfor falt bruken av palmeolje i norsk mat etter 2011? # Kunder og organisasjoner la press på produsentene # Palmeoljen tok slutt i verden|Det ble forbudt med fett|Oljen ble for sunn # Forbruket falt med omtrent to tredeler på ett år. # Hvem sa fra?
2 # Hva er et godt spørsmål til en matprodusent? # «Hvor kommer soyaen i kyllingfôret fra?» # «Hvorfor er dere så slemme?»|«Er maten deres bra?»|«Kan dere svare på alt om alt?» # Det er konkret, høflig og kan besvares. # Hvilket spørsmål kan få et tydelig svar?
2 # Hva kjennetegner et andelslandbruk? # Medlemmene betaler på forhånd og deler avlingen # Kundene kjøper bare det de vil ha hver dag|Staten eier gården|Alt blir sendt til utlandet # Blir det dårlig år, deler alle på tapet også. # Hva deler man på?
2 # Hvorfor kan det være vanskelig å velge «riktig» i butikken? # Ett valg kan være bra for én ting og dårlig for en annen # Alle varer er helt like|Det står aldri noe på pakkene|Butikken bestemmer hva du skal spise # En vare kan være kortreist, men dyr, eller økologisk, men langreist. # Kan alt være best samtidig?
3 # «Du stemmer hver gang du handler.» Hva er en god innvending? # De med mest penger får flest stemmer # Butikker har ikke lov til å telle|Stemmer skal være hemmelige|Mat har ingen politisk betydning # Ved valg har alle én stemme, men i butikken avhenger det av lommeboka. # Hvem kan kjøpe mest?
3 # Tre kjeder har nesten hele dagligvaremarkedet. Hva kan det føre til? # Små produsenter kan få vansker med å komme inn i hylla # Alle matvarer blir gratis|Bønder kan bestemme prisene alene|Kundene får ubegrenset utvalg # Kjedene kan samtidig kjøpe inn stort og holde noen priser nede. # Hvem bestemmer hva som får plass?
3 # Hvilken grunn taler for å endre **reglene** i stedet for å overlate alt til kunden? # Da gjelder det for alle varer med en gang # Da trenger ingen å følge med mer|Da blir maten alltid billigere|Da slipper bedriftene kontroll # En lov når også dem som ikke har tid, råd eller lyst til å lese merker. # Hvem blir berørt av en lov?
3 # Andelen egg fra burhøns falt til 2,4 % i 2025, før det var vedtatt et forbud. Hva viser det? # Kjeder og kunder kan endre noe før loven gjør det # Loven har virket i mange år|Høner i bur har sluttet å legge egg|Ingen spiser egg lenger # Kjedene bestemte seg for å slutte å ta dem inn, etter press fra kunder og dyrevernere. Et forbud har vært på høring. # Hvem handlet først?
4 # En kjede lover «bare kylling fra saktevoksende raser innen 2030». Hvordan kan kunder bruke løftet? # følge med og spørre om det blir holdt # tro at det allerede er gjennomført|slutte å bry seg, for saken er løst|kreve pengene tilbake for gammel kylling # Løfter virker bedre når noen etterspør dem. # Hva kan du gjøre fram til fristen?
4 # Alle i et land slutter å kjøpe bananer fra et fattig område på grunn av lav lønn. Hva kan bli en uønsket virkning? # Arbeiderne kan miste jobben # Lønningene dobles med en gang|Bananene slutter å vokse|Prisen på epler blir null # Derfor velger mange heller å kreve bedre lønn og kjøpe merkede varer. # Hvem lever av å dyrke dem?
4 # I en spørreundersøkelse sier 70 % at de vil kjøpe økologisk. I butikken er andelen få prosent. Hva kan forklare det? # Pris og vaner styrer mer enn gode ønsker # Butikken skjuler alle økologiske varer|Folk vet ikke hva de spiste|Undersøkelser er alltid falske # Det kalles gjerne gapet mellom holdning og handling. # Hva skjer når du står foran hylla?
4 # Hva er forskjellen på å påvirke lokalt og globalt? # Lokalt kan du møte dem det gjelder, globalt trengs merker og regler # Lokalt virker alltid, globalt virker aldri|Lokalt handler om kjøtt, globalt om frukt|Det er ingen forskjell, for all mat går gjennom samme butikk # Avstanden gjør at vi må stole på kontroll og avtaler. # Kan du snakke med kakaobonden?
5 # Klassen vil at kommunen skal servere mer norsk fisk på skolene. Hvilken plan er best? # samle fakta om pris og ernæring og legge fram et forslag for politikerne # skrive en sint kommentar på nettet|slutte å spise lunsj i en uke|vente til alle er 18 år # Politikere trenger grunner, tall og et konkret forslag. # Hvem bestemmer, og hva trenger de?
5 # «Forbrukermakt er en myte.» Hvilket svar er mest nyansert? # Den finnes, men virker best når mange handler sammen, og regler trengs i tillegg # Det stemmer, for ingen har noen gang fått til noe som helst med handlekurven|Det er feil, for hver enkelt kunde styrer helt alene hva butikken skal selge|Det spørs bare på hvor ofte man handler, og hvor stor handlevogna er # Palmeolje og burhøns viser at det kan virke. Markedsmakt og ulik økonomi viser grensene. # Hvilket svar rommer både eksempler og grenser?
5 # En influenser oppfordrer til boikott av en bonde på grunn av et tosekunders videoklipp. Hva bør du gjøre? # finne ut hva som har skjedd før du deler # dele det med en gang, så flere får se det|sende bonden en sint melding|spørre om å få se klippet i sakte film # Makt gir ansvar. En feilaktig boikott kan ødelegge for uskyldige. # Hva vet du sikkert?
5 # Hvilket tiltak endrer trolig **mest** når det gjelder sunn mat i kantina? # gjøre det sunne valget billigst og lettest å se # henge opp en plakat om kostrådene|sende hjem et brev til de foresatte|spørre én elev om hva hen synes # Valg påvirkes av pris og plassering. Det er grunnen til at butikkene tenker så mye på hyllene. # Hva styrer valg når folk har dårlig tid?`,
  X: [
    [1.6, 2, 5, (r, n) => { const N = r.av([200, 400, 500, 600, 800]), p = r.av([5, 10, 15, 20, 25]), k = r.hel(1, 3), v = r.av([["økologisk melk", "liter"], ["grovt brød", "brød"], ["havregryn", "pakker"], ["norske epler", "kilo"], ["egg fra frittgående høner", "kartonger"], ["rettferdig handlet kaffe", "poser"]]), a = N * p / 100, s = a * k; if (n < 4) return rt({ sp: `En butikk har **${N} faste kunder**. **${p} %** av dem bytter til **${v[0]}** og kjøper **${k} ${k === 1 && v[1] === "pakker" ? "pakke" : k === 1 && v[1] === "kartonger" ? "kartong" : k === 1 && v[1] === "poser" ? "pose" : v[1]}** hver i uka.\n\nHvor mye mer selger butikken i uka?`, svar: s, enhet: v[1], l: [[`\\frac{${p}}{100}\\cdot${N}=${tall(a)}`, "kunder bytter"], ...(k > 1 ? [[`${tall(a)}\\cdot${k}=${tall(s)}`, v[1]]] : [])], etter: "Slik blir små valg til et tydelig signal.", hint: "Finn hvor mange kunder som bytter." }); return rt({ sp: `En butikk tar inn **${v[0]}** fast når den selger minst **${s} ${v[1]}** i uka. Hver interessert kunde kjøper **${k} ${k > 1 ? v[1] : { pakker: "pakke", kartonger: "kartong", poser: "pose" }[v[1]] || v[1]}** i uka, og butikken har **${N} faste kunder**.\n\nHvor mange **prosent** av kundene må være med?`, svar: p, enhet: "%", l: [[`${s}:${k}=${tall(a)}`, "kunder trengs"], [`\\frac{${tall(a)}}{${N}}=${p}\\,\\%`, "av kundene"]], hint: "Finn først hvor mange kunder som trengs." }); }],
    [1.3, 3, 5, (r, n) => { const v = r.av([["en plate sjokolade", [3, 4, 5, 6]], ["en pose kaffe", [6, 8, 10, 12]], ["en kilo bananer", [5, 6, 8, 10]]]), pr = r.av([25, 40, 50]), p = r.av(v[1]), b = pr * p / 100, m = r.av([2, 3, 5]); return r.sjanse(.5) ? rt({ sp: `Tenk deg at **${v[0]}** koster **${pr} kr**, og at bonden får **${p} %** av prisen.\n\nHvor mange kroner får bonden?`, svar: b, enhet: "kr", tol: .006, l: [[`\\frac{${p}}{100}\\cdot${pr}=${tall(rund(b, 2))}`, "kroner"]], etter: "Resten går til transport, foredling, butikk og avgifter.", hint: "Finn prosenten av prisen." }) : rt({ sp: `Tenk deg at **${v[0]}** koster **${pr} kr**, og at bonden får **${tall(b)} kr** av det. En merkeordning vil gi bonden **${m} kr mer**, og kunden betaler hele økningen.\n\nHvor mange prosent dyrere blir varen?`, svar: rund(m / pr * 100, 1), enhet: "%", tol: .06, l: [[`\\frac{${m}}{${pr}}=${tall(rund(m / pr, 3))}=${tall(rund(m / pr * 100, 1))}\\,\\%`, "dyrere for kunden"]], etter: `For bonden er det mye mer: fra ${tall(b)} til ${tall(b + m)} kr. Tallene er tenkte.`, hint: "Del økningen på prisen." }); }]
  ],
});

/* ============================== KLIMAAVTRYKK ============================== */
const KG = F.MATTALL.klima, KN = { storfe: ["storfekjøtt", "storfekjøttet"], lam: ["lammekjøtt", "lammekjøttet"], svin: ["svinekjøtt", "svinekjøttet"], kylling: ["kylling", "kyllingen"], laks: ["laks", "laksen"], fisk: ["hvit fisk", "fisken"], ost: ["ost", "osten"], egg: ["egg", "eggene"], ris: ["ris", "risen"], belg: ["linser og bønner", "linsene"], korn: ["korn", "kornet"], gront: ["grønnsaker", "grønnsakene"], potet: ["poteter", "potetene"] };
FIG.klsoy = () => F.soyler(["lam", "storfe", "ost", "laks", "svin", "kylling", "fisk", "belg", "gront", "potet"].map(k => [({ gront: "grønt", belg: "bønner", fisk: "hvit fisk" })[k] || k, KG[k]]), { over: true, enhet: "kg CO₂-ekvivalenter per kg" });
FIG.klflyt = () => F.flyt(["Gjødsel og fôr", "Dyr og jord (metan, lystgass)", "Maskiner og energi", "Fabrikk og pakning", "Frakt", "Butikk, kjøkken og svinn"], { piler: true });
FIG.klfrakt = () => F.bilde("mattransport", { navn: true });
FIG.klprot = () => F.tabell([["Matvare", "Utslipp per kg", "Protein per kg", "Utslipp per 100 g protein"], ["storfekjøtt", "23,7 kg", "210 g", "11,3 kg"], ["kylling", "5,5 kg", "220 g", "2,5 kg"], ["tørre linser", "2,0 kg", "240 g", "0,8 kg"]]);
FIG.kltaco = () => F.oppskrift({ tittel: "Halv-og-halv-taco", porsjoner: 4, tid: "30 min", bilde: F.rett("taco"), ting: [[200, "g", "kjøttdeig"], [1, "boks", "sorte bønner (ca. 240 g uten lake)"], [1, "", "løk"], [1, "", "gulrot, revet"], [2, "ss", "tomatpuré"], [2, "ts", "spisskummen"], [1, "ts", "paprikapulver"], [1.5, "dl", "vann"], [8, "", "tortillalefser"], ["", "", "salat, tomat, mais og yoghurt"]], utstyr: ["stekepanne", "sil", "kniv og skjærefjøl", "rivjern"], steg: ["Skyll bønnene i en sil. Finhakk løken.", "Stek kjøttdeigen i varm panne til den er brun og gjennomstekt.", "Ha i løk og gulrot, og stek i 3 minutter.", "Rør inn krydder og tomatpuré i ett minutt, så smaken kommer fram.", "Ha i bønner og vann. La det småkoke i 10 minutter, og smak til med salt.", "Server med lefser og grønnsaker."], tips: "Vil dere ha den helt av planter, bytter dere kjøttdeigen med en boks bønner til. Maislefser uten hvete passer ved cøliaki, og yoghurt uten melk ved melkeallergi." });
const klP = [["storfe", 210], ["svin", 200], ["kylling", 220], ["laks", 200], ["egg", 125]];
lag({
  id: "mh10-klimaavtrykk", kap: "Mat og klode", navn: "Klimaavtrykket av mat", ikon: "🌍", om: "Regn på utslipp per kilo, porsjon og protein, og finn ut hva som betyr mest.",
  forklar: () => [
    { t: "Hva slipper ut mest: å kjøpe kortreist biff eller bønner som har krysset havet? Mange tipper feil, for vi legger merke til reisen. Det meste skjer før maten forlater gården.", f: FIG.klsoy() },
    { t: "**Klimaavtrykket** er alle klimagassene fra jord til bord, regnet om til kilo **CO₂-ekvivalenter**. Metan fra drøvtyggere og lystgass fra gjødsel varmer mer per kilo enn CO₂, så de må regnes om. Tallene i dette kapittelet er anslag for norsk kosthold fra 2021.", f: FIG.klflyt() },
    { t: "Skyv på mengden, og bytt matvare. Legg merke til to ting: **hva** du velger, og **hvor mye** du bruker.", f: F.sim("klimamat", { vare: "storfe", g: 150 }) },
    { t: "Og reisen? Med **skip** betyr den lite. Med **fly** betyr den mye: over hundre ganger mer per kilometer enn skip. Heldigvis blir svært lite mat fløyet. Det gjelder mest ferske bær, bønner og asparges utenom sesongen.", f: FIG.klfrakt() },
    { t: "**Per kilo hva da?** Et kilo salat metter ikke som et kilo linser. Regner vi per 100 g protein, blir forskjellene annerledes, men rekkefølgen er stort sett den samme. Den som viser tall, har alltid valgt en enhet.", f: FIG.klprot() },
    { t: "Forskere kan få ulike svar uten at noen tar feil. En mye brukt verdensoversikt fra 2018 sier 99,5 kg per kilo for storfe som er alet opp bare for kjøttet. Norske tall sier omtrent 24. Grunnene er blant annet avskoging, fôr og at mye norsk storfekjøtt kommer fra **melkekyr**, der melka deler på utslippet." },
    { t: "**Flere hensyn:** Kjøtt fra dyr på beite bruker gress vi ikke kan spise, og beitedyr holder landskap åpne. Kjøtt gir også jern og B12. Samtidig må utslippene ned. Kostrådene sier høyst 350 g rødt kjøtt i uka av hensyn til helsa, og det er bra for klimaet også. Hvor mye som er riktig, er det lov å være uenig om." },
    { t: "Det trenger ikke være alt eller ingenting. I denne tacoen er halve kjøttet byttet med bønner. Utslippet fra den delen faller med over 40 %, og fyllet blir saftigere. **Og spis opp:** Mat som kastes, har gitt utslipp helt til ingen nytte.", f: FIG.kltaco() }
  ],
  B: `1 # klimaavtrykk # alle klimagassutslippene fra en vare, fra start til slutt
1 # klimagass # gass som holder på varmen rundt jorda
1 # drøvtygger # dyr som gulper opp og tygger maten om igjen, som ku og sau
2 # CO₂-ekvivalent # felles måleenhet for ulike klimagasser
2 # metan # klimagass som blant annet kommer fra magen til kyr og sauer
3 # lystgass # klimagass som dannes når gjødsel brytes ned i jorda
3 # systemgrense # hva som er regnet med, og hva som er utelatt
3 # livsløpsanalyse # utregning av miljøvirkningen fra råvare til avfall
4 # tonnkilometer # ett tonn fraktet én kilometer
4 # karbonlagring # at planter og jord tar opp og holder på karbon`,
  P: `1 # Hva du spiser, betyr som regel mer enn hvor langt det har reist # Kortreist mat har alltid lavest klimaavtrykk
1 # Drøvtyggere slipper ut metan # Storfekjøtt har høyt avtrykk mest på grunn av pakningen
2 # Mat på skip gir lite utslipp per kilo # Mat fra andre land er alltid verst for klimaet
2 # Matsvinn gir utslipp uten at noen får nytte av maten # Mat som kastes, teller ikke i klimaregnskapet
3 # Tall per kilo og tall per 100 g protein kan gi ulikt inntrykk # Det spiller ingen rolle hvilken enhet man bruker
3 # Kjøtt fra melkekyr deler utslippet med melka # Alt storfekjøtt har nøyaktig samme avtrykk
4 # To undersøkelser kan ha ulike tall fordi de regner med ulike ting # Når to tall er ulike, må det ene være løgn
4 # Grønnsaker fra et drivhus med fossil varme kan ha høyt avtrykk # Grønnsaker har alltid like lavt avtrykk
5 # Et tall med mange desimaler kan likevel være usikkert # Desimaler viser at tallet er helt sikkert`,
  K: `1 # Sett matvarene etter klimaavtrykk per kilo, høyest først. # lammekjøtt|storfekjøtt|kylling|bønner|poteter # Tallene er omtrent 34, 24, 5,5, 2 og 0,5 kg.
2 # Sett fraktmåtene etter utslipp per tonn og kilometer, lavest først. # skip|tog|lastebil|fly # 10, 50, 200 og 1130 gram.
3 # Du skal senke avtrykket til en middag. Sett arbeidet i rekkefølge. # Finn ut hva hver ingrediens slipper ut|Finn den som gir mest|Bytt eller minsk den|Smak til den nye retten|Regn på nytt og sammenlign # Begynn der utslippet er størst. Det hjelper lite å bytte persille.
4 # Sett tiltakene etter hvor mye de vanligvis monner for matens klimaavtrykk hos en som spiser mye storfekjøtt, mest først. # bytte ut mye av storfekjøttet|kaste mindre mat|unngå plastposen rundt agurken # Emballasjen er en liten del, og den kan også hindre at maten blir ødelagt.`,
  Y: `1 # Kyr og sauer slipper ut [metan|oksygen|damp]. Derfor har kjøtt fra dem [høyt|lavt] klimaavtrykk. # De er drøvtyggere.
2 # Mat på [skip|fly] gir lave utslipp per kilo, mens mat på [fly|skip] gir høye. # Fly gir over hundre ganger mer per tonnkilometer.
3 # En storfeburger på 150 g gir omtrent [3,6 kg|0,4 kg|36 kg] CO₂-ekvivalenter. En av bønner gir omtrent [0,3 kg|3 kg|13 kg]. # $0{,}15\\cdot23{,}7\\approx3{,}6$ og $0{,}15\\cdot2=0{,}3$.
4 # Hva som er regnet med i et klimatall, heter [systemgrensen|enhetsprisen]. Er den ulik i to studier, bør du [ikke blande tallene|ta gjennomsnittet]. # Bruk ett datasett om gangen.`,
  S: [
    { n: [1, 3], sp: "Har maten høyt eller lavt klimaavtrykk per kilo?", k: ["Høyt (over 10 kg)", "Lavt (under 3 kg)"], t: `0 # biff av storfe
0 # lammelår
0 # hard, gul ost
0 # kjøttdeig av storfe
1 # poteter
1 # linser
1 # kål
1 # havregryn
1 # torsk
1 # gulrøtter`, hint: "Hvilke av dem kommer fra drøvtyggere?" },
    { n: [3, 5], sp: "Gjør dette at klimatallet for en matvare blir **høyere** eller **lavere**?", k: ["Høyere", "Lavere"], t: `0 # Skog er hogd for å dyrke fôret.
0 # Varen er fraktet med fly.
0 # Drivhuset varmes med gass.
0 # En tredel av maten blir kastet.
0 # Dyret lever lenge før slakt.
1 # Melka deler på utslippet fra kua.
1 # Drivhuset varmes med fornybar strøm.
1 # Hele dyret blir brukt.
1 # Belgvekster gir nitrogen til jorda, så det trengs mindre gjødsel.
1 # Varen går med skip i stedet for fly.`, hint: "Blir det mer utslipp, eller flere kilo mat å dele det på?" }
  ],
  Q: `1 # Hvilken burger har lavest klimaavtrykk? # bønneburger # storfeburger|lammeburger|kyllingburger # Bønner ligger på omtrent 2 kg per kilo, kylling på 5,5. # Hvilken er laget av planter?
1 # Hvorfor har storfekjøtt høyt klimaavtrykk? # Kua slipper ut metan # Kjøttet må pakkes i mye plast|Kjøttet er tungt å frakte|Kyr bor langt fra butikken # Metan er en klimagass som dannes når kua fordøyer gress. # Hva skjer i magen til kua?
1 # Hva betyr mest for klimaavtrykket til en vanlig middag? # hva slags mat det er # om serviettene er av papir|om grønnsakene er hakket eller hele|hvor stor tallerkenen er # Bytte av hovedråvare endrer mest. # Hvor er forskjellene størst i diagrammet?
1 # Hvorfor er det bra for klimaet å spise opp restene? # Utslippet fra maten har allerede skjedd # Rester har mindre metan i seg|Rester trenger ikke tygges|Restene blir lettere i kjøleskapet # Kaster du maten, må det ofte lages ny. # Når ble utslippet laget?
2 # Mango med skip eller asparges med fly fra samme land. Hvilken har høyest avtrykk per kilo? # aspargesen, på grunn av flyet # mangoen, for den er søtest|de er like, for avstanden er lik|mangoen, for skipet bruker lengst tid # Fly gir over 100 ganger mer per tonnkilometer enn skip. # Hva er forskjellen på fraktmåtene?
2 # Hvorfor regner vi om til CO₂-ekvivalenter? # Ulike gasser varmer ulikt mye # CO₂ er den eneste klimagassen|Metan kan ikke måles|Det gjør tallene mindre # Da kan vi legge sammen CO₂, metan og lystgass. # Kan du legge sammen epler og pærer uten en felles enhet?
2 # Oppskriften har 400 g kjøttdeig av storfe. Du bytter halvparten med bønner. Hva skjer med utslippet fra den delen? # Det blir nesten halvert # Det blir borte|Det er uendret|Det dobles # $0{,}4\\cdot23{,}7\\approx9{,}5$ blir $0{,}2\\cdot23{,}7+0{,}2\\cdot2\\approx5{,}1$. # Hvor mye av kjøttet er igjen?
2 # Hvilken vare i grøntdisken har trolig lavest avtrykk i Norge i februar? # norsk kålrot fra lager # ferske bringebær med fly|sukkererter med fly|jordbær fra et drivhus som varmes med gass # Rotgrønnsaker lagres kjølig uten mye energi. # Hvilken trenger verken fly eller varme?
3 # Du bytter storfekjøtt med **ost** i en rett for å spare klimaet. Hva bør du vite? # Ost har også høyt avtrykk, for det går mye melk til hver kilo # Ost har lavere avtrykk enn grønnsaker|Ost har ikke noe avtrykk, for dyret lever|Ost og kjøtt kan ikke sammenlignes # Ost ligger på omtrent 16,5 kg per kilo. Bønner, egg eller fisk monner mer. # Hvor kommer melka fra?
3 # En sau beiter i fjellet på gress mennesker ikke kan spise. Hvordan påvirker det regnestykket? # Avtrykket er høyt, men arealet kunne ikke gitt korn # Avtrykket blir null, for gress er grønt|Beite gjør kjøttet til grønnsak|Det har ingenting med saken å gjøre # To ting er sanne samtidig: høyt metanutslipp og god bruk av land som ikke kan dyrkes. # Hva annet kunne vokst der?
3 # Per kilo har ris 4,5 og poteter 0,5 kg. Hvorfor er sammenligningen litt skjev? # Ris veies tørr og blir til nesten tre ganger så mye mat # Ris kan ikke måles i kilo|Poteter har ikke noe utslipp|Ris er en grønnsak # Per porsjon blir forskjellen mindre, men poteter har fortsatt lavest avtrykk. # Hva skjer med risen når den kokes?
3 # Hva er en **systemgrense** i et klimaregnskap? # hva som er tatt med i utregningen # grensen mellom to land|det høyeste utslippet som er lov|slutten på rapporten # Er kjøring hjem fra butikken med? Er avskoging med? Slike valg endrer svaret. # Hva må forskeren bestemme før hen regner?
4 # Verdenstallene (2018) sier 99,5 kg for storfe fra kjøttfe. Norske tall (2021) sier 23,7 for storfe. Hva er lurest i en skoleoppgave? # bruke ett av settene hele veien og si hvilket # ta gjennomsnittet av de to|bruke det høyeste for kjøtt og det laveste for grønt|velge det tallet som passer med det jeg mener # Tallene bygger på ulike dyr, land og regnemåter. # Hva skjer hvis du blander to målestokker?
4 # Hvorfor får kjøtt fra melkekyr lavere avtrykk enn kjøtt fra kyr som bare holdes for kjøttet? # Utslippet deles mellom melk og kjøtt # Melkekyr slipper ikke ut metan|Melkekyr er mye mindre|Melkekyr spiser bare melk # Omtrent 70 % av norsk storfekjøtt kommer fra melkekyr og kalvene deres. # Hva mer får vi fra kua?
4 # En plakat sier: «Kjøp lokalt og redd klimaet!» Hva er mest presist? # Råvaren betyr som regel mer enn reisen # Det er riktig, for frakten er alltid størst|Det er tull, for lokal mat er alltid verst|Det er riktig, men bare for lett mat # For de fleste matvarer er frakten under 10 % av utslippet. # Hvor stor del er frakten?
4 # Hvilken familie senker utslippet mest? # bytter fire storfemiddager i måneden med linser # slutter med plastposer til frukten|kjøper dansk smør i stedet for norsk|drikker av glass i stedet for krus # Storfe til linser gir over 20 kg mindre per kilo råvare. # Hvor er forskjellen på før og etter størst?
5 # Et kjøttfirma viser utslipp per 100 g **protein**. Et salatfirma viser utslipp per **kilo**. Hvorfor? # Begge velger enheten som passer dem best # Protein kan ikke måles i kilo, bare i gram|Salat er den maten som inneholder mest protein|Loven krever ulike enheter for ulike varer # Salat har lite protein og ville sett dårlig ut per gram protein. Spør alltid hvorfor enheten er valgt. # Hvordan ville salaten sett ut per 100 g protein?
5 # «Hvis alle i Norge spiste vegansk, var klimaproblemet løst.» Hva er den beste vurderingen? # Det ville hjulpet, men maten er bare en del av utslippene # Det stemmer, for nesten alle utslipp i verden kommer fra maten|Det er feil, for mat gir ikke klimagassutslipp i det hele tatt|Det stemmer, men bare hvis all maten er dyrket i Norge # Maten står for mellom en firedel og en tredel av verdens utslipp. Matsikkerhet, næring og beitebruk må også vurderes. # Hvor stor del av utslippene kommer fra mat?
5 # To menyer har samme klimaavtrykk. Den ene har linser og fløyet mangojuice, den andre kylling og rotgrønnsaker. Hva kan du lære? # Et likt tall kan skjule store forskjeller # Menyene er like gode på alle områder|Da er tallene helt sikkert regnet feil|Kylling og linser har likt utslipp per kilo # Ved å se på delene ser du hva som er lettest å bytte. # Hvilken del kan forbedres i hver meny?
5 # Kantina vil halvere utslippet fra kjøttgryta uten å miste gjester. Hva er den beste planen? # bytte halve kjøttet med bønner, og prøvesmake # fjerne gryta uten å si noe til gjestene|doble prisen på gryta og se hva som skjer|kalle den «klimagryte» uten å endre på den # En endring varer bare hvis folk vil spise maten. Den siste er grønnvasking. # Hvilken plan endrer både utslippet og tar vare på gjestene?`,
  X: [
    [2.2, 1, 5, (r, n) => { const k = r.av(n < 3 ? ["storfe", "svin", "kylling", "fisk", "belg", "egg", "ost", "laks"] : Object.keys(KN)), g = r.av(n < 3 ? [100, 200, 500] : [80, 120, 150, 250, 300]), v = KG[k] * g / 1000, s = rund(v, 2); if (n < 3) return rt({ sp: `Klimaavtrykket av **${KN[k][0]}** er omtrent **${tall(KG[k])} kg** CO₂-ekvivalenter per kilo.\n\nHvor stort er det for **${g} g**? Rund av til to desimaler om nødvendig.`, svar: s, enhet: "kg", tol: .02, l: [[`${g}${tx(" g")}=${e10(g / 1000, "kg")}`, "gjør om til kilo"], [`${tall(g / 1000)}\\cdot${tall(KG[k])}${Math.abs(s - v) < 1e-9 ? "=" : "\\approx"}${e10(s, "kg")}`, "CO₂-ekvivalenter"]], hint: "Gjør om gram til kilo først." }); const [a, b] = r.trekk(["storfe", "lam", "svin", "kylling", "laks", "ost"], 1).concat(r.trekk(["belg", "egg", "fisk", "gront"], 1)), p = r.av([2, 4, 5, 6]), G = r.av([100, 125, 150]), m = p * G / 1000, d = rund(m * (KG[a] - KG[b]), 1); return rt({ sp: `En rett til **${p} personer** har **${G} g ${KN[a][0]}** per person. Dere bytter alt med like mye **${KN[b][0]}**.\n\nHvor mange kilo CO₂-ekvivalenter sparer dere? Rund av til én desimal.`, fig: F.tabell([["Råvare", "kg CO₂-ekv. per kg"], [KN[a][0], tall(KG[a])], [KN[b][0], tall(KG[b])]]), svar: d, enhet: "kg", tol: .06, l: [[`${p}\\cdot${G}${tx(" g")}=${e10(m, "kg")}`, "råvare i alt"], [`${tall(KG[a])}-${tall(KG[b])}=${tall(rund(KG[a] - KG[b], 1))}`, "forskjell per kilo"], [`${tall(m)}\\cdot${tall(rund(KG[a] - KG[b], 1))}${lik(m * (KG[a] - KG[b]), d)}${tall(d)}`, "kg spart"]], hint: "Finn mengden i kilo og forskjellen per kilo." }); }],
    [1.3, 3, 5, (r, n) => { const [v, l] = r.av([["grønne bønner", 6000], ["asparges", 10000], ["bringebær", 9000], ["mango", 8000], ["sukkererter", 7000]]), km = l, fr = F.MATTALL.frakt, f = fr.fly * km / 1e6, b = fr.baat * km / 1e6; return n < 5 || r.sjanse(.5) ? rt({ sp: `**1 kg ${v}** er fraktet **${tall(km)} km**. Fly slipper ut **${tall(fr.fly)} g** per tonn og kilometer.\n\nHvor mange **kilo** CO₂-ekvivalenter gir flyfrakten? Rund av til én desimal.`, svar: rund(f, 1), enhet: "kg", tol: .06, l: [[`${tall(fr.fly)}\\cdot${tall(km)}=${tall(fr.fly * km)}`, "gram for ett tonn"], [`${tall(fr.fly * km)}:1000=${tall(fr.fly * km / 1000)}`, "gram for ett kilo"], [`${tall(fr.fly * km / 1000)}${tx(" g")}${lik(f, rund(f, 1))}${e10(rund(f, 1), "kg")}`, ""]].map(x => x[1] ? x : [x[0], "gjort om til kilo"]), etter: `Med skip ville det blitt ${tall(rund(b, 2))} kg.`, hint: "Regn ut for ett tonn først. Del på 1000 for å få ett kilo." }) : rt({ sp: `**1 kg ${v}** skal fraktes **${tall(km)} km**. Fly slipper ut ${tall(fr.fly)} g og skip ${fr.baat} g per tonn og kilometer.\n\nHvor mange **ganger** så mye slipper flyet ut som skipet?`, svar: fr.fly / fr.baat, enhet: "ganger", l: [[`${tall(fr.fly)}:${fr.baat}=${fr.fly / fr.baat}`, "ganger så mye"]], etter: "Avstanden og vekten er lik, så de trenger du ikke. Her var det flere tall enn nødvendig.", hint: "Avstanden og vekten er den samme for begge." }); }],
    [1.2, 4, 5, (r, n) => { const [a, b] = r.trekk(klP, 2), ut = x => KG[x[0]] / x[1] * 100, x = r.av([a, b]); if (r.sjanse(.6)) return rt({ sp: `Hvor stort er klimaavtrykket **per 100 g protein** fra ${KN[x[0]][0]}? Rund av til én desimal.`, fig: F.tabell([["Per kg", "kg CO₂-ekv.", "Protein"], [KN[a[0]][0], tall(KG[a[0]]), `${a[1]} g`], [KN[b[0]][0], tall(KG[b[0]]), `${b[1]} g`]]), svar: rund(ut(x), 1), enhet: "kg", tol: .06, l: [[`${x[1]}:100=${tall(x[1] / 100)}`, "hundregram protein i ett kilo"], [`${tall(KG[x[0]])}:${tall(x[1] / 100)}${lik(ut(x), rund(ut(x), 1))}${tall(rund(ut(x), 1))}`, "kg per 100 g protein"]], hint: "Hvor mange ganger får du 100 g protein av ett kilo?" }); const [L, H] = ut(a) < ut(b) ? [a, b] : [b, a]; return { type: "valg", sp: `Hvilken har lavest klimaavtrykk **per 100 g protein**?`, fig: F.tabell([["Per kg", "kg CO₂-ekv.", "Protein"], [KN[a[0]][0], tall(KG[a[0]]), `${a[1]} g`], [KN[b[0]][0], tall(KG[b[0]]), `${b[1]} g`]]), svar: KN[L[0]][0], feil: [KN[H[0]][0], "De er like", "Det går ikke an å regne ut"], losning: `${stor1(KN[L[0]][0])}: ${tall(rund(ut(L), 1))} kg. ${stor1(KN[H[0]][0])}: ${tall(rund(ut(H), 1))} kg per 100 g protein.`, hint: "Del utslippet på antall hundregram protein." }; }],
    [1.1, 1, 4, (r, n) => { const [k, m] = r.trekk(Object.keys(KG), 2), g = r.av([100, 150, 200, 250, 300, 400]), v = KG[m] * g / 1000; return { type: "sim", sp: `Mengden er **${g} g**. Bytt matvare i modellen, så klimaavtrykket blir omtrent **${tall(rund(v, 2))} kg**.`, sim: "klimamat", start: { vare: k, g }, vis: ["vare"], maal: { co2: [v * .975, v * 1.025] }, riktige: { vare: m }, losning: `${stor1(KN[m][0])}: $${tall(g / 1000)}\\cdot${tall(KG[m])}${Math.abs(rund(v, 2) - v) < 1e-9 ? "=" : "\\approx"}${tall(rund(v, 2))}$ kg. ${stor1(KN[k][0])} gir ${tall(rund(KG[k] * g / 1000, 2))} kg.`, hint: KG[m] > KG[k] ? "Du trenger en matvare med høyere avtrykk enn den som står der nå." : "Du trenger en matvare med lavere avtrykk enn den som står der nå." }; }]
  ],
  rask: `Klimagass fra kua # metan # oksygen|nitrogen|helium
Lavest avtrykk per kilo # poteter # ost|laks|ris
Høyest avtrykk per kilo # lammekjøtt # kylling|egg|torsk
Verst å frakte med # fly # skip|tog|lastebil
Best å frakte med # skip # fly|lastebil|bil
0,2 kg · 5 kg per kg # 1 kg # 10 kg|0,1 kg|25 kg
0,5 kg · 2 kg per kg # 1 kg # 4 kg|0,1 kg|2,5 kg
Hva som er regnet med # systemgrense # enhetspris|merking|sporing`
});

/* ============================== AREAL, VANN OG NATUR ============================== */
const VN = F.MATTALL.vann, VNN = { storfe: "storfekjøtt", svin: "svinekjøtt", kylling: "kylling", belg: "belgvekster", egg: "egg", korn: "korn", melk: "melk", frukt: "frukt", potet: "poteter", gront: "grønnsaker" };
FIG.mijord = () => rad([[F.sektor([["husdyr og fôr", 75], ["mat rett til oss", 25]], { enhet: "%" }), "jordbruksarealet"], [F.sektor([["fra dyr", 18], ["fra planter", 82]], { enhet: "%" }), "kaloriene vi spiser"]], 200);
FIG.minor = () => F.soyler([["jordbruks-\nareal", 3], ["resten av\nlandet", 97]], { over: true, enhet: "prosent av Norge" });
FIG.miflyt = () => F.flyt(["Mer gjødsel enn plantene klarer å bruke", "Regnet vasker resten ut i vannet", "Algene vokser fort", "Algene dør, og bakterier bruker opp oksygenet", "Fisk og bunndyr får for lite oksygen"], { farger: ["gronn", "bla", "gronn", "oransje", "rod"] });
FIG.mitab = () => F.tabell([["Måte å dyrke på", "Fordeler", "Ulemper"], ["økologisk", "ikke kunstgjødsel, ofte flere insekter", "ofte mindre avling, trenger mer jord"], ["vanlig (konvensjonelt)", "mer mat per dekar", "sprøytemidler, kan gi avrenning"]]);
FIG.miret = () => F.oppskrift({ tittel: "Kålsteik med eple og sprø frø", porsjoner: 4, tid: "50 min", bilde: F.mat("hodekal"), ting: [[1, "", "hodekål (ca. 1 kg)"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [1, "", "syrlig eple"], [3, "ss", "solsikkefrø"], [2, "dl", "yoghurt naturell"], [0.5, "", "sitron, saften"], [4, "skiver", "grovt brød"]], utstyr: ["stekebrett", "kokkekniv", "liten panne", "rivjern"], steg: ["Sett ovnen på 220 °C.", "Del kålen i åtte båter. Behold stilken, så henger bladene sammen.", "Pensle båtene med olje, og dryss over salt.", "Stek dem i 35–40 minutter, til kantene er mørke og midten er mør. Snu dem halvveis.", "Rist frøene i tørr panne på middels varme i 3 minutter. Følg med, de brenner fort.", "Riv eplet, og bland det med yoghurt og sitronsaft. Server med brød til."], tips: "Tåler noen ikke melk, passer en yoghurt av havre eller soya. Ved cøliaki brukes glutenfritt brød." });
const MIV = [
  ["mer gress og mindre korn til dyrene", "Beite kan brukes der korn ikke kan vokse."], ["kaste mindre mat", "Da trengs det mindre jord, vann og gjødsel til samme antall mennesker."], ["dekke jorda med planter om vinteren", "Røttene holder på jorda, så mindre blir vasket ut."], ["la blomster vokse i kanten av åkeren", "Bier og humler får mat, og de pollinerer frukt og bær."], ["bytte på hva som dyrkes fra år til år", "Det gir færre sykdommer og bedre jord."], ["spise mer av fisken vi allerede fanger", "Hoder og rygger kan bli kraft og fôr, så mindre går til spille."]
];
lag({
  id: "mh10-miljo", kap: "Mat og klode", navn: "Jord, vann og natur", ikon: "🌾", om: "Klima er ikke alt: Se på areal, vann, artsmangfold og spor i naturen.",
  forklar: () => [
    { t: "To gårder lager like mye mat med like store klimautslipp. Likevel kan den ene ødelegge et vann, mens den andre har surrende humler i hver grøftekant. **Miljø er mer enn klima.**", f: F.bilde("lokalt", { navn: true }) },
    { t: "**Jord:** Halvparten av landet mennesker kan bo på, brukes til mat. Omtrent tre firedeler av det går til husdyr og fôr, og det gir 18 % av kaloriene og 37 % av proteinet. En del er beite som ikke kan dyrkes, men en del er jord som kunne gitt mat rett til oss.", f: FIG.mijord() },
    { t: "**Norge er annerledes.** Bare omtrent 3 % av landet er jordbruksareal, og omkring en tredel av det egner seg til korn vi kan bake med. Gress vokser derimot nesten overalt. Derfor er sau og ku en måte å bruke fjellet på, og derfor er det alvorlig når matjord blir bygd ned.", f: FIG.minor() },
    { t: "**Vann:** Vannavtrykket forteller hvor mye vann som skal til. Det meste er regn. Problemet oppstår når maten dyrkes der vannet er knapt, og elver og grunnvann blir tappet. 70 % av ferskvannet vi mennesker tar ut, går til jordbruk.", f: F.sim("vannavtrykk", { vare: "storfe", g: 150 }) },
    { t: "**Gjødsel** er nødvendig for å få nok mat. Men blir det for mye, havner noe i bekker og fjorder. Da vokser algene, og til slutt mangler fisken oksygen. Det heter **overgjødsling**.", f: FIG.miflyt() },
    { t: "**Artsmangfold:** Mange frukter og bær trenger bier og humler. Når skog blir til åker og alt blir likt, forsvinner artene som gjør jobben gratis. Økologisk dyrking hjelper på noe, men gir ofte mindre avling. Det finnes sjelden **ett** riktig svar.", f: FIG.mitab() },
    { t: "Derfor bør du spørre om **flere ting** når noen kaller en vare «best for miljøet»: Klima? Areal? Vann? Natur? Dyrevelferd? Den kan vinne på ett og tape på et annet." },
    { t: "Kål er norsk, lagres hele vinteren og trenger lite vann og areal for hver kilo mat. Gi den høy varme, så blir den søt og nøtteaktig. Prøv å bruke hele hodet, også stilken.", f: FIG.miret() }
  ],
  B: `1 # beite # område der dyr spiser gress og planter
1 # artsmangfold # hvor mange ulike planter, dyr og andre arter som lever et sted
1 # vannavtrykk # alt vannet som går med til å lage en vare
2 # overgjødsling # at for mye næring i vannet får algene til å ta over
2 # pollinering # at insekter eller vind frakter pollen mellom blomster
2 # matjord # jord som egner seg til å dyrke mat
3 # avrenning # vann som tar med seg jord og gjødsel ut av åkeren
3 # vekstskifte # at man dyrker ulike planter på samme jorde fra år til år
3 # monokultur # at det bare dyrkes én art over et stort område
4 # vannknapphet # at det brukes mer vann enn det naturen fyller på
4 # økosystemtjeneste # noe naturen gjør for oss, som pollinering og rensing`,
  P: `1 # Miljø handler om mer enn klimagasser # Lavt klimautslipp betyr at varen er best på alt
1 # Bier og humler er viktige for frukt og bær # Insekter er bare til skade for maten
2 # Det meste av vannavtrykket er regn # Vannavtrykket er vannet som kommer fra springen
2 # For mye gjødsel kan skade livet i vannet # Mer gjødsel er alltid bedre
3 # Beite kan ligge der det ikke går an å dyrke korn # Alt beite kunne like godt vært kornåker
3 # Et høyt vannforbruk er verst der det er lite vann # En liter vann betyr like mye overalt i verden
4 # Økologisk dyrking kan trenge mer areal for samme mengde mat # Økologisk er best uansett hva man måler
4 # Nedbygd matjord er vanskelig å få tilbake # Matjord kan lages på nytt på et par år
5 # Et tiltak kan være bra for klimaet og dårlig for artsmangfoldet # Det som er bra for klimaet, er alltid bra for naturen`,
  K: `1 # Sett matvarene etter hvor mye vann de krever per kilo, mest først. # storfekjøtt|kylling|korn|grønnsaker # 15 415, 4325, 1600 og 300 liter, mest regnvann.
2 # Slik oppstår overgjødsling. Sett leddene i rekkefølge. # Det brukes mer gjødsel enn plantene trenger|Regn vasker næringen ut i vannet|Algene vokser raskt|Algene dør og brytes ned|Oksygenet i vannet blir brukt opp # Fiskene dør ikke av gjødselen, men av mangel på oksygen.
4 # En kommune vil bygge på matjord. Sett arbeidet i en rekkefølge som gir en god avgjørelse. # Finn ut hvor god jorda er, og om det finnes andre tomter|Hør hva bønder, naboer og utbyggere mener|Vei hensynene mot hverandre|Bestem, og forklar hvorfor # Jordvern må veies mot behovet for boliger, veier og arbeidsplasser.`,
  Y: `1 # Humler frakter [pollen|gjødsel|frø] mellom blomstene. Uten dem får vi mindre [frukt og bær|korn og ris]. # Korn og ris pollineres mest av vind eller av seg selv.
2 # Omtrent [3 %|30 %|13 %] av Norge er jordbruksareal. Mye av det passer best til [gress|hvete|ris]. # Derfor er matjorda verdifull.
3 # Når regnet tar med seg jord og gjødsel ut av åkeren, heter det [avrenning|pollinering|vekstskifte]. Planter som dekker jorda om vinteren, gir [mindre|mer] av det. # Røttene holder jorda på plass.
4 # En kilo mandler fra et tørt område kan være [verre|bedre] for vannmiljøet enn en kilo fra et sted med mye regn, selv om vannavtrykket er [likt|null]. # Det avgjørende er om det er nok vann der maten dyrkes.`,
  S: [
    { n: [1, 4], sp: "Hva handler problemet mest om?", k: ["Vann", "Jord og areal", "Artsmangfold"], t: `0 # En elv tørker ut fordi åkrene blir vannet.
0 # Algene tar over i en fjord.
0 # Grunnvannet synker år for år.
1 # God matjord blir til parkeringsplass.
1 # Vinden blåser bort jord fra en naken åker.
1 # Regnskog blir hogd for å gi plass til soya.
2 # Det finnes færre humler enn før.
2 # En blomstereng gror igjen, og sjeldne planter forsvinner.
2 # Bare én sort av en grønnsak blir dyrket.`, hint: "Hva er det det blir mindre av?" },
    { n: [2, 5], sp: "Taler dette **for** eller **mot** mer beitedyr i norske fjell?", k: ["For", "Mot"], t: `0 # Dyrene gjør gress om til mat vi kan spise.
0 # Åpne landskap gir plass til mange planter.
0 # Vi blir mindre avhengige av importert mat.
0 # Det holder liv i små bygder.
1 # Drøvtyggere slipper ut metan.
1 # Det kan bli konflikt med rovdyr.
1 # Mange av dyrene får også kraftfôr med importerte råvarer.
1 # Arealet kunne i stedet grodd igjen og lagret karbon i skog.`, hint: "Er det en fordel eller en ulempe med flere dyr på beite?" }
  ],
  Q: `1 # Hvorfor er humler viktige for maten vår? # De pollinerer frukt og bær # De spiser opp ugresset|De gjødsler jorda|De vanner åkrene # Uten pollinering blir det færre og mindre frukter. # Hva gjør humla i blomsten?
1 # Hvor kommer det meste av vannet i et vannavtrykk fra? # regn på åker og beite # springen på kjøkkenet|havet|vannflasker på gården # Vannet går med til at plantene skal vokse, også fôret til dyrene. # Hva får gresset til å vokse?
1 # Hva kan bønder dyrke på bratte og steinete steder i fjellet? # nesten bare gress til beite # hvete til brød|mais og tomater|ris i store terrasser # Dyr kan gjøre gresset om til melk og kjøtt. # Hva vokser der av seg selv?
1 # Hvilken vane sparer både jord, vann og klima? # å kaste mindre mat # å spise av store tallerkener|å skylle all mat to ganger|å kjøpe det dyreste # Da må mindre mat dyrkes for å mette like mange. # Hva hjelper på alt samtidig?
2 # Hvorfor kan fisk dø når det havner for mye gjødsel i vannet? # Oksygenet blir brukt opp # Vannet blir for varmt|Gjødselen er for salt|Fisken spiser seg mett på alger # Døde alger brytes ned av bakterier som bruker oksygen. # Hva trenger fisken å puste med?
2 # Hva skjer når det dyrkes bare én plante på store områder år etter år? # Jorda blir utarmet, og skadedyr trives # Avlingen øker alltid|Det blir flere slags insekter|Jorda blir bedre av å hvile # Vekstskifte gir bedre jord og mindre sykdom. # Hva spiser et skadedyr som liker akkurat den planten?
2 # Hvor mye av jordbruksarealet i verden går omtrent til husdyr og fôr? # tre firedeler # en firedel|en tidel|halvparten # Det gir omtrent 18 % av kaloriene og 37 % av proteinet vi spiser. # Er det mer eller mindre enn halvparten?
2 # Hvorfor er matjord viktig å ta vare på? # Den tar svært lang tid å danne # Den kan bare brukes én gang|Den er tyngre enn vanlig jord|Den finnes bare i Norge # Noen få centimeter kan ta hundrevis av år. # Kan vi lage ny når den er borte?
3 # Et kilo storfekjøtt har et vannavtrykk på omtrent 15 400 liter. Hvorfor er det ikke nødvendigvis et problem i Norge? # Det meste er regn som faller på gress uansett # Norske kyr drikker ikke vann|Tallet er bare et gjett uten grunnlag|Vann har ingenting med kjøtt å gjøre # Vannavtrykket sier mest der vannet er knapt. Klimaavtrykket er en annen sak. # Har Norge for lite regn?
3 # En økologisk åker gir 4 tonn hvete, en vanlig åker gir 6 tonn på samme areal. Hva betyr det? # Den økologiske trenger mer areal for like mye mel # Den økologiske er dårligst for alt i naturen|Den vanlige er alltid best for insektene|Melet fra den ene er finere malt # Samtidig slipper den økologiske kunstgjødsel. Du må veie arealet mot andre hensyn. # Hvor stor åker må til for 6 tonn?
3 # Hvorfor kan norske gårder ikke bare bytte alt gress med korn? # Klima og jordsmonn passer ikke mange steder # Bønder har ikke lov til å dyrke korn|Kyr spiser ikke korn|Korn trenger tak over seg # Mye av jorda ligger for høyt, for langt nord eller for bratt. # Hva trenger hvete for å bli moden?
3 # Hva er en god grunn til å la det stå blomster i åkerkanten? # Humler og bier får mat # Bonden slipper å pløye|Kornet blir søtere av duften|Fuglene holder seg unna åkeren # Slike kanter kan også huse nytteinsekter som spiser skadedyr. # Hvem trenger blomstene?
4 # Avokado fra et tørt område har lavt klimaavtrykk med skip, men tapper grunnvannet. Hva viser det? # Én miljøtest er ikke nok # Skip bruker mye ferskvann|Avokado er alltid verst for klimaet|Grunnvann fyller seg opp på en uke # Lavt på klima, høyt på vann. Vi må se på flere ting. # Hvilke to sider av miljøet er nevnt?
4 # Kommunen vil bygge skole på matjord fordi tomta er sentral. Hva er det beste argumentet **mot**? # Matjorda kan aldri erstattes # Skoler trenger ikke å ligge sentralt|Matjord er for myk til å bygge noe på|Elever har ikke godt av å se på åkrer # Finnes det ikke andre tomter, blir saken vanskeligere. Da må hensyn veies. # Hva kan aldri gjøres om igjen?
4 # Soya til dyrefôr er knyttet til avskoging. Hva er et tiltak som **ikke** bare flytter problemet? # krav om soya fra områder uten ny avskoging # kjøpe soya fra nabolandet som også hogger skog|slutte å skrive «soya» på posen|kjøpe mer på en gang # Kravet må følges opp med kontroll og sporing. # Hvilket tiltak endrer hva som skjer med skogen?
4 # Hvorfor kan mindre gjødsel gi både bedre vannkvalitet og mindre mat? # Både planter og alger lever av næringen # Gjødsel får bare ugresset til å vokse|Vannet i elva blir brukt opp av gjødselen|Mat vokser best i jord helt uten næring # Løsningen er å gi riktig mengde til riktig tid. # Hva gjør gjødselen, og hvor blir det av resten?
5 # Marka kan bli til skog som lagrer karbon, eller holdes åpen med beite for sjeldne blomster. Hva er riktig å si? # To gode mål står mot hverandre, så vi må velge og begrunne # Skog er alltid best, for klima er det eneste som teller|Beite er alltid best, for blomster er penere enn trær|Det finnes ingen forskjell mellom skog og eng # Dette er en ekte målkonflikt i naturforvaltningen. # Hvilke to miljømål er i konflikt?
5 # Du sammenligner areal for 100 g protein. Beiteland og dyrket jord er slått sammen i tallene. Hva bør du nevne? # at alt areal ikke kan brukes til det samme # at protein ikke trenger areal|at beiteland alltid er dyrket jord|at tallene må være skrevet av en bonde # Et mål fjellbeite og et mål hveteåker er like store, men gir ulike muligheter. # Kan du dyrke linser på fjellet?
5 # En by vil få folk til å spise mer miljøvennlig. Hvilket tiltak treffer flest hensyn? # mer grønt og halvert svinn i byens kantiner # forby all mat som er fraktet over 100 km|bytte til papirtallerkener på alle skoler|gi rabatt på alt som har grønn pakning # Det påvirker klima, areal, vann og helse på en gang, og det kan måles. # Hvilket tiltak endrer hva som dyrkes og hvor mye?
5 # «Fisk er alltid et bedre valg for naturen enn kjøtt.» Hva er den beste innvendingen? # Det kommer an på arten, bestanden og fiskemåten # Fisk har ikke noe klimaavtrykk|Kjøtt kommer aldri fra dyr på beite|Havet er for stort til å bli påvirket # Tråling kan skade havbunnen, og noen bestander er overfisket. Andre er godt forvaltet. # Hva må du vite om fisken?`,
  X: [
    [2, 1, 5, (r, n) => { const k = r.av(Object.keys(VN)), g = r.av(n < 3 ? [100, 200, 500] : [150, 250, 300, 400]), l = VN[k] * g / 1000; if (n < 4) return rt({ sp: `Vannavtrykket av **${VNN[k]}** er omtrent **${tall(VN[k])} liter** per kilo.\n\nHvor mange liter går med til **${g} g**? Rund av til hele liter om nødvendig.`, svar: Math.round(l), enhet: "liter", tol: 1, l: [[`${g}${tx(" g")}=${e10(g / 1000, "kg")}`, "gjør om til kilo"], [`${tall(g / 1000)}\\cdot${tall(VN[k])}${l % 1 ? "\\approx" : "="}${tall(Math.round(l))}`, "liter"]], etter: "Det meste er regnvann.", hint: "Gjør om gram til kilo først." }); const [a, b] = r.trekk(["storfe", "svin", "kylling", "egg"], 1).concat(r.trekk(["korn", "potet", "gront", "belg"].filter(x => VN[x] < 3000), 1)), d = (VN[a] - VN[b]) * g / 1000, kar = Math.round(d / 150); return n === 4 || r.sjanse(.5) ? rt({ sp: `Du bytter **${g} g ${VNN[a]}** med like mye **${VNN[b]}**.\n\nHvor mange liter mindre blir vannavtrykket? Rund av til hele liter om nødvendig.`, fig: F.tabell([["Matvare", "Liter per kg"], [VNN[a], tall(VN[a])], [VNN[b], tall(VN[b])]]), svar: Math.round(d), enhet: "liter", tol: 1, l: [[`${tall(VN[a])}-${tall(VN[b])}=${tall(VN[a] - VN[b])}`, "forskjell per kilo"], [`${tall(g / 1000)}\\cdot${tall(VN[a] - VN[b])}${d % 1 ? "\\approx" : "="}${tall(Math.round(d))}`, "liter"]], hint: "Finn forskjellen per kilo først." }) : rt({ sp: `Du bytter **${g} g ${VNN[a]}** med like mye **${VNN[b]}**. Et badekar tar **150 liter**.\n\nOmtrent hvor mange badekar mindre blir vannavtrykket? Rund av til nærmeste hele.`, fig: F.tabell([["Matvare", "Liter per kg"], [VNN[a], tall(VN[a])], [VNN[b], tall(VN[b])]]), svar: kar, enhet: "badekar", tol: 1, l: [[`${tall(g / 1000)}\\cdot(${tall(VN[a])}-${tall(VN[b])})${lik(d, Math.round(d))}${tall(Math.round(d))}`, "liter"], [`${tall(Math.round(d))}:150\\approx${kar}`, "badekar"]], hint: "Regn ut hvor mange liter det er først." }); }],
    [1.4, 3, 5, (r, n) => { const [v, a, b] = r.av([["hvete", 6, 4], ["poteter", 30, 20], ["gulrøtter", 60, 45], ["havre", 5, 4], ["bygg", 5, 3]]), t = r.av([12, 24, 30, 60, 120, 180]), x = t / b * 10, y = t / a * 10; if (n < 5) { const [navn, k] = r.av([["økologisk", b], ["konvensjonelt", a]]), s = rund(t / k * 10, 1); return rt({ sp: `På 10 dekar gir en tenkt åker **${a} tonn ${v}** dyrket konvensjonelt og **${b} tonn** dyrket økologisk.\n\nHvor mange dekar trengs for å få **${t} tonn** ${navn}?${Math.abs(t / k * 10 - s) > 1e-9 ? " Rund av til én desimal." : ""}`, svar: s, enhet: "dekar", tol: .06, l: [[`${t}:${k}${Math.abs(rund(t / k, 2) - t / k) < 1e-9 ? "=" : "\\approx"}${tall(rund(t / k, 2))}`, "ganger så mye"], [`\\frac{${t}}{${k}}\\cdot10${Math.abs(s - t / k * 10) < 1e-9 ? "=" : "\\approx"}${tall(s)}`, "dekar"]], etter: "1 dekar er 1000 m². Areal er bare ett av flere hensyn.", hint: "Hvor mange ganger så mye som avlingen på 10 dekar trenger du?" }); } return rt({ sp: `På 10 dekar gir en tenkt åker **${a} tonn ${v}** dyrket konvensjonelt og **${b} tonn** dyrket økologisk.\n\nHvor mange prosent **mer** areal trengs for å få like mye ${v} økologisk? Rund av til hele prosent.`, svar: Math.round((a / b - 1) * 100), enhet: "%", tol: 1, l: [[`${a}:${b}${Math.abs(rund(a / b, 2) - a / b) < 1e-9 ? "=" : "\\approx"}${tall(rund(a / b, 2))}`, "ganger så mye areal"], [`(${tall(rund(a / b, 2))}-1)\\cdot100=${Math.round((a / b - 1) * 100)}`, "prosent mer"]], etter: "Dette sier noe om areal, men ingenting om insekter, sprøytemidler eller avrenning.", hint: "Del avlingene på hverandre." }); }],
    [1.2, 2, 4, (r, n) => { const x = r.av(MIV), f = r.trekk(MIV.filter(y => y !== x), 3); return r.sjanse(.5) ? { type: "valg", sp: `Hvorfor kan dette tiltaket hjelpe naturen?\n\n{gronn:«${x[0]}»}`, svar: x[1], feil: f.map(y => y[1]), losning: `${stor1(x[0])}: ${x[1]}`, hint: "Hvilken forklaring handler om akkurat dette tiltaket?" } : { type: "par", sp: "Hvilken virkning hører til hvert tiltak?", par: [x, ...f].map(y => [stor1(y[0]), y[1]]), losning: [x, ...f].map(y => `**${stor1(y[0])}:** ${y[1]}`).join("\n") }; }]
  ],
});

}
