/* Mat og helse 10. trinn, del 2 av 4: smak, helse og valg. Laget etter OPPSKRIFT.md. Alle tekster er egne. */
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

/* ============================== FORBEDRE EN OPPSKRIFT ============================== */
FIG.fologg = () => F.tabell([["Runde", "Endring", "Resultat"], ["1", "som oppskriften", "tett og litt tørr"], ["2", "+ 0,5 dl vann", "saftig, men flat"], ["3", "5 min kortere i ovnen", "saftig og høyere"]]);
FIG.fovaffel = () => F.oppskrift({ tittel: "Grove vafler, testoppskrift", porsjoner: 8, enhet: "plater", tid: "50 min med hviling", bilde: F.rett("vafler"), ting: [[2, "dl", "hvetemel"], [2, "dl", "sammalt hvetemel, fint"], [1, "ts", "bakepulver"], [1, "ts", "kardemomme"], [0.5, "dl", "sukker"], [4.5, "dl", "melk"], [3, "stk.", "egg"], [75, "g", "smeltet smør"]], utstyr: ["bolle og visp", "desilitermål", "vaffeljern", "notatark"], steg: ["Bland alt det tørre i en bolle.", "Visp inn melka, først halvparten, så resten.", "Rør inn egg og smør. La røra hvile i 30 minutter, så det grove melet får svelle.", "Stek én prøveplate. Skriv ned: farge, sprøhet, smak og tykkelse på røra.", "Endre én ting i resten av røra, for eksempel 1 ss melk til. Stek på nytt, og sammenlign."], tips: "Uten gluten: Bruk en glutenfri melblanding, og ha i 1 ts fiberhusk. Uten melk: Bruk havredrikk og melkefri margarin. Uten egg: Bruk 1 most banan og litt mer bakepulver, og stek vaflene lenger." });
const FOP = [
  ["Rundstykkene er tette og tunge", "la dem heve lenger", ["sett ned temperaturen", "ta i mer mel", "la være å elte"], "Deigen har ikke rukket å danne nok gass, eller den er for tørr."],
  ["Muffinsene har topper som sprekker, og er tørre", "senk temperaturen eller kort ned tiden", ["stek dem lenger", "ta i mer mel", "fyll formene helt opp"], "Utsiden stivner før midten er ferdig hevet."],
  ["Brødet er rått i midten, men mørkt utenpå", "senk temperaturen og stek lenger", ["øk temperaturen", "bruk mer sukker", "ta det ut tidligere"], "Varmen må få tid til å nå midten."],
  ["Småkakene flyter utover", "ha deigen kaldt før steking", ["bruk mykere smør", "ta i mer sukker", "senk mengden mel"], "Kaldt fett smelter senere, og da rekker kakene å stivne."],
  ["Pizzabunnen er myk og blek", "forvarm brettet og bruk høyere varme", ["ha på mer saus", "stek på lavere varme", "legg på flere lag ost"], "En pizza trenger sterk varme nedenfra."],
  ["Grøten er for tykk", "spe med mer væske", ["kok den lenger uten lokk", "ha i mer havregryn", "la den stå og kjølne"], "Stivelsen har tatt opp all væsken."],
  ["Linsegryta er tynn som suppe", "la den småkoke lenger uten lokk", ["ha på lokk", "hell i mer vann", "skyll linsene én gang til"], "Vann damper bort, og linsene koker i stykker og tykner."]
];
lag({
  id: "mh10-forbedre", kap: "Smak og kvalitet", navn: "Forbedre en oppskrift", ikon: "📝", om: "Endre én ting om gangen, skriv logg, og gjør oppskriften til din.",
  forklar: () => [
    { t: "Første gang ble det ganske bra. Andre gang ble det mye bedre, men du husker ikke hva du gjorde. Oppskriftsutviklere har et enkelt triks mot det: **De skriver ned alt, og de endrer én ting om gangen.**", f: FIG.fologg() },
    { t: "Start med et **mål**. «Bedre» er for uklart. «Sprø utenpå og saftig inni, med mer korn» kan du teste. Velg så hva som skal være likt hver gang: samme mel, samme form, samme ovn." },
    { t: "Hvorfor bare **én ting om gangen**? Du bytter mel, øker vannet og senker varmen, og brødet blir perfekt. Hvilken endring hjalp? Kanskje gjorde den ene det verre, og de to andre reddet det. Nå vet du det aldri.", f: rad([[F.mat("grovbrod"), "runde 1"], [F.mat("grovbrod"), "runde 2"]]) },
    { t: "Det hjelper å vite **hva ingrediensene gjør**:\n• Mer væske: saftigere, men flatere\n• Mer fett: mørere\n• Mer sukker: brunere og saftigere\n• Mer sammalt mel: mer smak og fiber, men tyngre\n• Lengre heving: luftigere og mer smak" },
    { t: "**Væskeprosenten** gjør brød lett å sammenligne: vann delt på mel. Sammalt mel suger mer enn siktet. Bytter du til grovere mel, trenger deigen derfor mer vann.", f: F.steg([["\\frac{550}{700}\\approx0,79", "vann delt på mel"], ["0,79=79\\,\\%", "saftig grovbrøddeig"]]) },
    { t: "Hvor grovt vil du ha det? Dra i glideren og se hvor på brødskalaen brødet havner.", f: F.sim("grovhetssim", { korn: 40 }) },
    { t: "Be om **tilbakemelding du kan bruke**. Ikke spør «er det godt?», for da svarer de fleste ja. Spør: «Hva la du merke til først? Hva ville du endret?»" },
    { t: "Her er en testoppskrift med et innebygd forsøk: stek én plate, noter, endre én ting og sammenlign. Når du er fornøyd, skriver du oppskriften slik at en fremmed kan lage den uten å spørre deg.", f: FIG.fovaffel() }
  ],
  B: `1 # utgangspunkt # oppskriften du sammenligner alle endringene med
1 # prøvesteking # å steke litt først for å sjekke smak og konsistens
2 # logg # notater om hva du endret, og hva som skjedde
2 # variabel # noe i oppskriften som kan endres, som tid eller mengde
2 # sammalt mel # mel der hele kornet er malt med
3 # væskeprosent # vekten av væsken delt på vekten av melet
3 # etterheving # hevingen etter at brødet er formet
3 # tilbakemelding # det andre forteller deg om resultatet
4 # kriterium # det du har bestemt at resultatet skal vurderes etter
4 # reproduserbar # kan gjentas av andre med samme resultat`,
  P: `1 # Endre én ting om gangen, så vet du hva som virket # Endre mye på en gang, så blir du fortest ferdig og lærer mest
1 # Skriv ned mengder og tider mens du arbeider # Du husker alltid hva du gjorde når det ble bra
2 # Et klart mål gjør det lettere å se om endringen hjalp # Det holder at målet er at maten skal bli «bedre»
2 # Sammalt mel tar opp mer vann enn siktet mel # Alle meltyper trenger nøyaktig like mye vann
3 # Å bake to brød samme dag gir en sikrere sammenligning # Det spiller ingen rolle om brødene bakes på ulike dager i ulike ovner
3 # Mer sukker gjør at bakverk blir fortere brunt # Sukker har bare betydning for hvor søt kaka er
4 # Dobler du oppskriften, trenger kaka lengre tid i ovnen hvis den blir tykkere # Dobbel mengde betyr alltid dobbel steketid
4 # En god oppskrift kan følges av en som aldri har laget retten # En god oppskrift er kort, og leseren får gjette resten
5 # Et mislykket forsøk er nyttig når du vet hva som var annerledes # Et mislykket forsøk bør strykes fra loggen`,
  K: `1 # Slik forbedrer du en oppskrift. Sett stegene i rekkefølge. # Lag retten slik den er skrevet|Noter hva som var bra og dårlig|Velg én ting å endre|Lag den på nytt|Sammenlign med første runde # Uten første runde har du ingenting å sammenligne med.
3 # Klassen vil lage grovere rundstykker som fortsatt er luftige. Sett arbeidet i rekkefølge. # Bestem målet: 60 % sammalt, og like høye som før|Øk andelen sammalt mel|Se at deigen er tørr, og øk vannet i neste runde|Forleng hevetiden i runden etter|Skriv den ferdige oppskriften rent # Bare én endring i hver runde, så vet dere hva som hjalp.
4 # Sett delene i en god oppskrift i den rekkefølgen leseren trenger dem. # Navn, antall porsjoner og tid|Ingredienser med mengder, og utstyr|Framgangsmåte i nummererte steg|Tips og bytter ved allergi # Leseren må vite om hen har tid og råvarer før arbeidet begynner.`,
  Y: `1 # Endrer du [én ting|alt] om gangen, vet du hva som ga [forskjellen|smaken på råvarene]. # Det gjelder alle forsøk, også på kjøkkenet.
2 # Bytter du siktet mel med sammalt, trenger deigen [mer|mindre] vann, og brødet blir ofte [tyngre|lettere]. # Skalldelene suger vann og skjærer i glutennettet.
3 # En deig med 600 g mel og 420 g vann har en væskeprosent på [70 %|42 %|60 %]. # $420:600=0,7$.
4 # «Hva ville du endret?» gir [mer|mindre] nyttige svar enn «er det godt?», fordi spørsmålet er [åpent|lukket]. # På et lukket spørsmål svarer folk ofte ja av høflighet.`,
  S: [
    { n: [1, 3], sp: "Kan du bruke tilbakemeldingen til å endre oppskriften?", k: ["Kan brukes", "For uklar"], t: `0 # Skorpa er sprø, men midten er litt våt.
0 # Jeg kjenner mest salt og lite tomat.
0 # Bunnen er mørkere enn toppen.
0 # Bitene er for store til å spises med skje.
0 # Røra renner ut av jernet.
1 # Helt nydelig!
1 # Ikke helt min greie.
1 # Jo, det var jo greit.
1 # Den forrige var bedre.
1 # Du er flink til å lage mat.`, hint: "Vet du hva du skal gjøre annerledes neste gang?" },
    { n: [2, 5], sp: "Du vil finne ut om lengre heving gir luftigere brød. Skal dette endres eller holdes likt?", k: ["Endres", "Holdes likt"], t: `0 # hevetiden
1 # melblandingen
1 # mengden vann
1 # ovnstemperaturen
1 # størrelsen på formen
1 # mengden gjær
1 # temperaturen i rommet
1 # hvor lenge deigen eltes`, antall: 5, hint: "Bare det du undersøker, får være ulikt." }
  ],
  M: [{ n: [2, 5], sp: "En elev har skrevet denne oppskriften. Trykk på det som er for uklart til at andre kan følge det.", l: `0 # 7 dl hvetemel
1 # litt salt og passe med gjær # Hvor mye? Skriv for eksempel 1 ts salt og ½ pk. gjær.
0 # Rør ut gjæren i 2,5 dl lunkent vann.
1 # La deigen heve en stund. # Skriv tid og kjennetegn: ca. 45 minutter, til dobbel størrelse.
0 # Form 8 like store rundstykker.
0 # La dem etterheve i 20 minutter under et klede.
1 # Sett dem i varm ovn til de er ferdige. # Skriv temperatur, plassering og tid: 230 °C, midt i ovnen, ca. 12 minutter.
0 # Avkjøl på rist.`, hint: "Må leseren gjette på mengde, tid eller varme?" }],
  Q: `1 # Hvorfor bør du bare endre én ting når du tester en oppskrift? # Da vet du hva som ga forskjellen # Da sparer du mest mel|Da blir det aldri mislykket|Da slipper du å smake # Endrer du tre ting, kan én være bra og to dårlige. # Hva kan du si hvis du endret alt?
1 # Hva er det beste målet for en baketest? # like luftige rundstykker med dobbelt så mye sammalt mel # rundstykker som er mye bedre enn dem vi laget sist|rundstykker som alle i hele verden liker|rundstykker som ser ut som på bildet i boka, eller kanskje penere # Et godt mål kan sjekkes. # Hvilket mål kan du måle eller se?
1 # Når bør du skrive i loggen? # mens du arbeider # når alt er spist opp|dagen etter, hvis du husker det|bare når det mislykkes # Små endringer glemmes fort: «jeg hadde visst i litt mer melk». # Når husker du best?
1 # Hvorfor stekes én kjøttkake først? # for å smake til farsen trygt # for å gjøre panna ren|for å se hvor mange som blir igjen|fordi den første alltid blir best # Du skal ikke smake på rå farse. En prøvekake viser salt og konsistens. # Hva kan du ikke gjøre med rå farse?
2 # Du bytter 200 g hvetemel med 200 g sammalt mel, og deigen blir tørr. Hvorfor? # Sammalt mel suger mer vann # Sammalt mel er lettere enn hvetemel|Sammalt mel inneholder salt|Sammalt mel får gjæren til å stoppe # Skalldelene tar opp mye vann. Øk vannet litt i neste runde. # Hva finnes i sammalt mel som ikke finnes i siktet?
2 # Du vil kutte sukkeret i en kake fra 3 til 1 dl. Hva må du regne med i tillegg til mindre sødme? # Den blir lysere og tørrere # Den blir mørkere og høyere|Den blir saltere enn før|Den trenger dobbelt så mye egg # Sukker holder på vann og hjelper til med bruning. Prøv 2 dl først. # Hva gjør sukker i tillegg til å smake søtt?
2 # Tre venner sier at suppa er «grei». Hva spør du om? # «Hva ville du hatt mer eller mindre av?» # «Er dere helt sikre på at den ikke er god?»|«Vil dere ha oppskriften?»|«Hvem av dere liker suppe best?» # Et åpent, konkret spørsmål gir svar du kan bruke. # Hvilket spørsmål kan ikke besvares med ja?
2 # Hvilken endring gjør pannekaker **tykkere og mer luftige**? # litt mindre melk og litt bakepulver # mer melk og ingen hviletid|mer smør i panna|å bytte egget med vann # Tykkere røre flyter mindre ut, og bakepulver gir gass. # Hva skaper gass i røra?
3 # Deig A har 500 g mel og 325 g vann. Deig B har 400 g mel og 300 g vann. Hvilken er våtest? # deig B, med 75 % # deig A, for den har mest vann~Se på vannet sammenlignet med melet: 325 : 500 er 65 %.|de er like våte|deig A, for den har mest mel # A: 325 : 500 = 65 %. B: 300 : 400 = 75 %. # Del vannet på melet i hver deig.
3 # To elever tester samme oppskrift. Den ene bruker varmluft, den andre over- og undervarme. Hva er problemet? # De kan ikke vite om forskjellen skyldes ovnen # Varmluft kan ikke brukes til baking|Bare én av dem får bruke oppskriften|Over- og undervarme virker bare på fisk # Varmluft gir mer varme til overflaten. Bruk samme innstilling, eller test ovnen for seg. # Hva var ulikt i tillegg til bakeren?
3 # Kaka stekes i en form som er dobbelt så stor i bunnen, med samme mengde røre. Hva skjer? # Den blir tynnere og fortere ferdig # Den blir høyere og trenger lengre tid|Den trenger dobbelt så høy temperatur|Den blir helt lik # Samme røre fordeles på større flate. Varmen har kortere vei inn. # Hvor tykt blir laget med røre?
3 # Hvorfor er det lurt å bake en «kontroll» uten endring samme dag? # Da kan du sammenligne under like forhold # Da har du nok til alle hvis det mislykkes|Da vet ingen hvilken som er best|Da slipper du å skrive logg # Melet, romtemperaturen og ovnen er like for begge. # Hva kan endre seg fra dag til dag?
4 # Du har redusert saltet i brødet, og testerne merker det ikke i en blindtest. Hva er neste fornuftige steg? # gå litt lenger ned og teste på nytt # fjerne alt saltet med en gang|øke saltet til det dobbelte|slutte å teste, for salt betyr ingenting # Små steg lar smaken venne seg til det. Salt betyr også noe for heving og struktur. # Hvordan finner du grensen?
4 # En oppskrift som virket for 8 rundstykker, gir flate rundstykker når du lager 40. Hva er den mest sannsynlige grunnen? # De første hever for lenge mens du former resten # Gjæren teller hvor mange rundstykker det er|Mel mister styrken når det veies i kilo|Store mengder deig hever ikke # Når deigen hever for mye, faller nettet sammen. Del deigen, eller sett deler av den kaldt. # Hva skjer med det første mens du former nummer 40?
4 # Hvordan tilpasser du en vaffeloppskrift til en gjest med eggallergi på den tryggeste måten? # prøver en eggfri oppskrift på forhånd # tar bort eggene samme dag og håper det går|bruker bare eggehviten|steker den lenger, så egget forsvinner # Egg binder røra. Uten egg må noe annet binde, og det bør prøves før gjesten kommer. Proteinet forsvinner ikke av steking. # Hva gjør egget i røra?
4 # Du vil gi oppskriften din til en på 9. trinn. Hva er den beste prøven på om den er god nok? # La hen lage den uten hjelp, og se hvor hen stopper opp # Les den høyt for deg selv en gang|Tell at den har minst ti steg|Spør om hen synes tittelen er fin # Der leseren må gjette, mangler det noe. # Hvem ser hullene i teksten best?
5 # Loggen viser: Runde 2 med mer vann ble luftigere. Runde 3 med **enda mer vann og lengre heving** ble luftigst. Hva kan du si sikkert om runde 3? # Du vet ikke hvilken endring som hjalp mest # Lengre heving er årsaken til hele bedringen|Mer vann har ingen virkning|Runde 3 beviser at tiden ikke betyr noe # To ting ble endret på en gang. Bak en runde til der bare hevingen er ulik. # Hvor mange ting ble endret på en gang?
5 # Testgruppa er delt: halvparten vil ha mer chili, halvparten mindre. Hva er den beste løsningen for en felles middag? # lag den mild, og sett chilien på bordet # lag den så sterk som den ene halvparten vil|bruk snittet og server uten å si noe|dropp retten helt # Når ønskene spriker, kan den enkelte styre selv. Et gjennomsnitt kan bli feil for alle. # Hva kan gjestene justere selv?
5 # Du skal gjøre lasagne mer bærekraftig, men beholde smaken. Hvilken plan er mest gjennomtenkt? # bytte halve kjøttet med linser og sopp, og brune sausen godt # ta bort all osten og kalle den ny|bruke dobbelt så mye pasta|bytte norsk kjøtt med importert # Sopp og bruning gir umami, linser gir fylde, og halve kjøttet står for det meste av smaken. # Hvilken endring treffer det som betyr mest?
5 # En baker sier: «Jeg fulgte oppskriften nøyaktig, men brødet ble flatt.» Loggen viser 28 °C på kjøkkenet i stedet for 20 °C. Hva foreslår du? # kortere hevetid # lengre hevetid og varmere vann|mer gjær og varmere vann|høyere ovnstemperatur og mer sukker # Gjæren arbeider raskere i varmen, så deigen ble overhevet. # Hva gjør varmen med gjæren?`,
  X: [
    [1.7, 1, 4, (r, n) => { const x = r.av(FOP); return { type: "valg", sp: `**${x[0]}.** Hvilken endring prøver du i neste runde?`, svar: x[1], feil: x[2], losning: `${stor1(x[1])}. ${x[3]}`, hint: "Hva er det for mye eller for lite av: tid, varme eller væske?" }; }],
    [1.7, 2, 5, (r, n) => { const mel = 50 * r.hel(6, 20), p = r.av(n < 4 ? [60, 65, 70, 75, 80] : [62, 66, 68, 72, 74, 76, 78]), v = mel * p / 100; if (n < 3 || r.sjanse(.4)) return rt({ sp: `En brøddeig skal ha en væskeprosent på **${p} %**. Du bruker **${mel} g** mel.\n\nHvor mange gram vann trenger du?`, svar: v, enhet: "g", l: [[`${tall(p / 100)}\\cdot${mel}=${e10(v, "g")}`, "vann"]], etter: `${tall(v)} g vann er ${tall(rund(v / 100, 2))} dl.`, hint: "Finn prosenten av melmengden." }); if (n < 5 || r.sjanse(.5)) return rt({ sp: `En deig har **${mel} g** mel og **${tall(v)} g** vann. Hva er væskeprosenten?`, svar: p, enhet: "%", l: [[`\\frac{${tall(v)}}{${mel}}=${tall(p / 100)}`, "vann delt på mel"], [`${tall(p / 100)}=${p}\\,\\%`, "væskeprosent"]], hint: "Del vannet på melet. Gjør om til prosent." }); const q = p + r.av([4, 5, 6, 8]); return rt({ sp: `Deigen har **${mel} g** mel og **${tall(v)} g** vann. Du vil opp til **${q} %** væske.\n\nHvor mange gram vann må du ha i **til**?`, svar: rund(mel * q / 100 - v, 1), enhet: "g", l: [[`${tall(q / 100)}\\cdot${mel}=${e10(rund(mel * q / 100, 1), "g")}`, "så mye vann skal det være"], [`${tall(rund(mel * q / 100, 1))}-${tall(v)}=${e10(rund(mel * q / 100 - v, 1), "g")}`, "mer vann"]], hint: "Hvor mye vann skal det være i alt?" }); }],
    [1.3, 1, 5, (r, n) => { const tot = 100 * r.hel(4, 10), sam = 50 * r.hel(1, tot / 50 - 1), p = sam / tot * 100, felt = p <= 25 ? "fint" : p <= 50 ? "halvgrovt" : p <= 75 ? "grovt" : "ekstra grovt"; if (r.sjanse(.5)) return { type: "valg", sp: `Du blander **${sam} g sammalt mel** og **${tot - sam} g siktet mel**. Hva slags brød blir det på brødskalaen?`, svar: felt, feil: ["fint", "halvgrovt", "grovt", "ekstra grovt"].filter(x => x !== felt), losning: `${sam} : ${tot} ≈ ${tall(rund(p, 0))} %. Fint er 0–25 %, halvgrovt 26–50 %, grovt 51–75 % og ekstra grovt 76–100 % sammalt mel.`, hint: "Regn ut hvor stor del det sammalte er av alt melet." }; return rt({ sp: `Du blander **${sam} g sammalt mel** og **${tot - sam} g siktet mel**.\n\nHvor mange prosent av melet er sammalt? Rund av til hele prosent.`, svar: Math.round(p), enhet: "%", tol: .6, l: [[`${sam}+${tot - sam}=${tot}`, "gram mel i alt"], [`\\frac{${sam}}{${tot}}${Math.abs(p - Math.round(p)) < 1e-9 ? "=" : "\\approx"}${tall(rund(p / 100, 2))}=${Math.round(p)}\\,\\%`, "sammalt"]], hint: "Del det sammalte på alt melet." }); }]
  ],
  rask: `Endre … om gangen # én ting # alt|tre ting|ingenting
Notater fra forsøket # logg # fasit|meny|kvittering
Vann delt på mel # væskeprosent # grovhet|hevetid|vekt
Suger mest vann # sammalt mel # hvetemel|sukker|salt
Heving etter forming # etterheving # elting|mørning|forsteking
300 g vann, 400 g mel # 75 % # 70 %|34 %|133 %
Grovt brød, sammalt # 51–75 % # 0–25 %|26–50 %|100 %`
});

/* ============================== MENYER OG ANRETNING ============================== */
FIG.meanr = () => F.bilde("anretning", { navn: ["farger", "hoyde", "kant"] });
FIG.memeny = () => F.tabell([["Meny", "Hovedting", "Farge", "Tekstur"], ["Forrett", "gulrotsuppe", "oransje", "glatt + ristede frø"], ["Hovedrett", "ovnsbakt sei", "hvit og grønn", "flak + sprø kål"], ["Dessert", "eplekompott", "gul", "myk + havreknas"]]);
FIG.mefisk = () => F.oppskrift({ tittel: "Ovnsbakt sei med sprø topping", porsjoner: 4, tid: "35 min", ting: ["På fatet", [600, "g", "seifilet"], [600, "g", "små poteter"], [300, "g", "brokkoli"], "Sprø topping", [1, "dl", "havregryn"], [0.5, "dl", "hakket persille"], [2, "ss", "rapsolje"], [1, "stk.", "sitron (skall og saft)"], [0.5, "ts", "salt"], "Kald saus", [2, "dl", "yoghurt naturell"], [1, "ss", "hakket dill"]], utstyr: ["ildfast form", "to kjeler", "rivjern", "liten bolle"], steg: ["Kok potetene møre, ca. 20 minutter. Sett ovnen på 200 °C.", "Bland havregryn, persille, olje, revet sitronskall og halve saltet.", "Legg fisken i formen, strø over resten av saltet, og fordel toppingen.", "Stek midt i ovnen i 12–15 minutter, til fisken flaker seg.", "Damp brokkolien i 3–4 minutter. Rør dill og 1 ts sitronsaft i yoghurten.", "Legg opp: fisk først, poteter inntil, brokkoli i høyden og sausen i en stripe. Tørk av kanten."], tips: "Uten melk: Bruk havreyoghurt. Uten gluten: Bruk havregryn merket glutenfri. Uten fisk: Toppingen passer også på halve squash." });
const MENYF = [
  ["fiskesuppe", "laks med fløtesaus", "pannacotta", "Alle tre er kremete og lyse.", "tekstur og farge", ["Alle tre er bakt av hvetedeig.", "Alle tre er sprø og sure.", "Ingen av rettene gir protein."]],
  ["tomatsuppe", "pasta med tomatsaus", "jordbær med is", "De to første rettene bygger på det samme.", "hovedråvare", ["Alle tre er tørre og sprø.", "Alle tre er laget av fisk.", "Alt er hvitt på hvit tallerken."]],
  ["hvitløksbrød", "pizza", "eplekake", "Alle rettene er bakt av hvetedeig.", "hovedråvare", ["Alle rettene må spises med skje.", "Alle rettene er kalde og rå.", "Alle rettene er laget av fisk."]],
  ["stekt blåmuggost", "lammestek med gratinerte poteter", "sjokoladekake med krem", "Alt er tungt og fett.", "letthet", ["Alt er surt og tynt som vann.", "Alt er grønt på fargen.", "De to første rettene bygger på samme kjøtt."]],
  ["blomkålsuppe", "torsk med potetmos", "riskrem", "Alt er hvitt på hvit tallerken.", "farge", ["Alt er stekt sprøtt i olje.", "Alt er sterkt krydret.", "De to første rettene bygger på samme fisk."]]
];
const MED = [["frisk salat med sitron", "forrett"], ["klar grønnsakssuppe", "forrett"], ["små brød med hummus", "forrett"], ["grillet squash med urter", "forrett"], ["fårikål", "hovedrett"], ["dal med ris", "hovedrett"], ["ovnsbakt laks med poteter", "hovedrett"], ["byggryn med bakte rotgrønnsaker", "hovedrett"], ["bær med yoghurt", "dessert"], ["eplekompott med havreknas", "dessert"], ["riskrem med rød saus", "dessert"], ["fruktsalat med mynte", "dessert"]];
lag({
  id: "mh10-menyer", kap: "Smak og kvalitet", navn: "Menyer og anretning", ikon: "🍽️", om: "Sett rettene sammen til en helhet, og legg maten opp så folk får lyst på den.",
  forklar: () => [
    { t: "Tomatsuppe, så pasta med tomatsaus, så jordbæris. Hver rett kan være god, men **menyen** er kjedelig: rødt, surt og søtt tre ganger. En meny er en rekkefølge der hver rett gjør den neste bedre." },
    { t: "Tenk på fire ting: **råvare, farge, tekstur og tyngde**. Ingen hovedråvare to ganger. Noe sprøtt til noe glatt. Begynn lett, bli fyldigere, og avslutt friskt.", f: FIG.memeny() },
    { t: "Menyen skal også **kunne lages**. Forretten bør være kald eller klar i gryta, hovedretten kan stå i ovnen, og desserten lages på forhånd. Da er kokken også med på middagen.", f: F.bilde("rekkefolge", { navn: true }) },
    { t: "**Næring hører med.** Se på hele måltidet, ikke på hver rett: Omtrent halvparten grønnsaker, frukt og bær, en firedel korn eller potet, og en firedel fisk, belgvekster, egg eller kjøtt. Bygg en tallerken og se om alle gruppene er med.", f: F.sim("tallerkenbygger", { gront: "salat", korn: "potet", protein: "laks", del: "kvart" }) },
    { t: "**Anretning:** Velg én hovedting og gi den plass. La noe stå litt i høyden, bruk farger som finnes i maten selv, hold kanten ren, og strø bare over det som kan spises og smaker noe. Varm mat på varm tallerken.", f: FIG.meanr() },
    { t: "Øyet teller. **Tre eller fem** like ting ser ofte bedre ut enn fire på rad. Hvit fisk på hvit tallerken forsvinner, men på mørk stein lyser den. Og la det være luft: En full tallerken ser fort rotete ut." },
    { t: "**Menyteksten** skal gi lyst og være ærlig. «Ovnsbakt sei med sitron, havre og urter» forteller hva gjesten får. «Havets hemmelighet» gjør ikke det. Skriv allergenene ved siden av, for eksempel (F, M) med forklaring." },
    { t: "Prøv å legge opp denne på to måter: én rask og én gjennomtenkt. Ta bilde av begge. Hvilken får flest til å spørre hva det er?", f: FIG.mefisk() }
  ],
  B: `1 # meny # rettene i et måltid, og rekkefølgen de kommer i
1 # forrett # en liten rett som gir lyst på mer
1 # anretning # hvordan maten er lagt opp og pyntet
2 # garnityr # spiselig pynt som passer til smaken
2 # tilbehør # det som serveres sammen med hovedråvaren
2 # buffet # at gjestene forsyner seg selv fra et felles bord
3 # helhet # at rettene passer sammen og ikke gjentar hverandre
3 # menytekst # ordene som forteller gjesten hva retten består av
3 # tyngde # hvor mettende og fyldig en rett kjennes
4 # komposisjon # hvordan delene på tallerkenen er plassert i forhold til hverandre
4 # råvarefokus # at én råvare får være den tydelige hovedpersonen`,
  P: `1 # En meny bør ha variasjon i farge og tekstur # Den beste menyen har samme råvare i alle rettene
1 # Pynt på tallerkenen bør kunne spises # Pynten trenger ikke passe til smaken
2 # En lett forrett gjør at gjestene har plass til resten # Forretten bør være den største og tyngste retten
2 # Varm mat holder seg bedre på varm tallerken # Temperaturen på tallerkenen betyr ingenting
3 # Luft på tallerkenen gjør maten tydeligere # Jo fullere tallerken, desto penere anretning
3 # Menyteksten skal si hva gjesten får # Et mystisk navn er viktigere enn å si hva retten er
4 # Hele måltidet teller når du vurderer næringen, også forrett og dessert # Hver eneste rett må ha alle matvaregruppene
4 # Desserten kan være det friskeste i en tung meny # Desserten må alltid være tyngre enn hovedretten
5 # En meny må passe til kjøkkenet og tiden, ikke bare til smaken # En god meny på papiret fungerer på alle kjøkken`,
  K: `1 # Sett rettene i vanlig rekkefølge. # klar suppe med urter|ovnsbakt torsk med poteter|bær med yoghurt # Fra lett til fyldig, og så noe friskt til slutt.
2 # Du legger opp en tallerken. Sett stegene i rekkefølge. # Varm tallerkenen|Legg hovedråvaren først|Bygg tilbehøret rundt, med litt høyde|Ha på saus og urter|Tørk av kanten # Sausen til slutt, så det sprø holder seg sprøtt.
3 # Slik planlegger du en treretters. Sett stegene i rekkefølge. # Finn ut hvem som kommer, og hva de ikke kan spise|Velg hovedretten|Velg forrett og dessert som gir kontrast|Sjekk at ovn og plater strekker til|Skriv handleliste og tidsplan # Hovedretten er størst og styrer de andre valgene.
4 # Tre gjester har ulike behov: én er veganer, én har cøliaki og én spiser ikke svin. Sett arbeidet i rekkefølge. # Skriv opp alle behovene|Se om én rett kan passe til alle|Sjekk ingrediensene i krydder og kraft|Lag en felles hovedrett og valgfritt tilbehør|Merk fatene på bordet # Én felles rett er tryggere og hyggeligere enn tre ulike.`,
  Y: `1 # En meny går som regel fra [lett til fyldig|fyldig til lett] og slutter med noe [friskt eller søtt|salt og tungt]. # Slik orker gjestene hele måltidet.
2 # Hvit fisk syns best på en [mørk|hvit] tallerken, og det sprø legges på [til slutt|først]. # Damp og saus gjør det sprø mykt.
3 # Halvparten av måltidet bør være [grønnsaker, frukt og bær|kjøtt og ost|brød og pasta]. Det gjelder [hele måltidet|bare forretten]. # Tallerkenmodellen fra Helsedirektoratet.
4 # «Smør, egg og fløte» i alle tre rettene gjør menyen [tung|frisk]. Bytt ut noe med [syre og sprø grønnsaker|mer ost]. # Kontrast letter helheten.`,
  S: [
    { n: [1, 3], sp: "Hvor i menyen passer rettene best?", k: ["Forrett", "Hovedrett", "Dessert"], t: MED.map(x => `${["forrett", "hovedrett", "dessert"].indexOf(x[1])} # ${x[0]}`).join("\n"), antall: 6, hint: "Er den liten og frisk, mettende eller søt?" },
    { n: [2, 5], sp: "Gjør dette anretningen bedre eller dårligere?", k: ["Bedre", "Dårligere"], t: `0 # én tydelig hovedting på tallerkenen
0 # litt høyde på det ene tilbehøret
0 # friske urter som også er i retten
0 # ren kant rundt maten
0 # varm tallerken til varm mat
1 # saus over alt, også det sprø
1 # tallerkenen full helt ut til kanten
1 # en hel kanelstang i laksen som ingen kan spise
1 # brokkoli og ertepuré på en grønn tallerken
1 # fem ulike sauser i prikker`, hint: "Får maten fram det som er godt, eller skjuler den det?" }
  ],
  I: [{ b: "anretning", n: [1, 3], bare: { rotete: "trykk", fin: "trykk", farger: "trykk", hoyde: "trykk", kant: "trykk" }, d: `1 # rotete # tallerkenen som er rotete lagt opp # maten ligger hulter til bulter, og sausen er utover kanten
1 # fin # tallerkenen som er gjennomtenkt lagt opp # delene har hver sin plass og luft rundt seg
2 # hoyde # delen som gir litt høyde # gjør at øyet får noe å feste seg ved
2 # kant # den rene kanten # rammer inn maten og tørkes av til slutt
3 # farger # fargene som bryter av # kommer fra selve råvarene, ikke fra pynt` }],
  Q: `1 # Hva passer best etter en tung lammestek? # sitrussalat med mynte # ostekake med karamellsaus|smørstekte pannekaker med krem|gratinerte poteter # Syre og friskhet gir balanse etter noe fett. # Hva har gjestene lyst på når de er mette?
1 # Hva er den viktigste jobben til en forrett? # å gi lyst på mer # å mette gjestene helt|å bruke opp gamle rester|å vise den dyreste råvaren # Hold den liten og frisk. # Hva skal skje etterpå?
1 # Hvilken pynt passer på fiskesuppe? # dill # en plastparaply|kakaopulver|en hel, rå potet # Den kan spises og passer til smaken. # Hva smaker godt sammen med fisk?
1 # Hvorfor bør du ha noe grønt på en tallerken med torsk og potetmos? # Det gir farge, smak og tekstur # Det gjør fisken varmere|Det skjuler at fisken er liten|Det må til for at fisken skal være trygg # Hvitt på hvitt blir både blekt og ensformig. # Hvordan ser tallerkenen ut uten?
2 # Menyen er tomatsuppe, spagetti med tomatsaus og jordbærgelé. Hva bytter du først? # tomatsuppa mot en grønn forrett # spagettien mot makaroni|jordbær mot bringebær|tomatsuppa mot tomatsalat # Da unngår du samme hovedråvare to ganger på rad. # Hvilken råvare går igjen?
2 # Hva er mest praktisk til dessert når du er alene på kjøkkenet? # noe som er laget ferdig dagen før # noe som må piskes mens gjestene venter|noe som stekes på bestilling|noe som krever ovnen samtidig med hovedretten # Da kan du sitte ved bordet, og kjøkkenet er ledig. # Når har du best tid?
2 # «Sprø» forsvinner ofte fra tallerkenen før gjesten får den. Hva er årsaken? # Saus og damp gjør det mykt # Lyset i rommet er for sterkt|Tallerkenen er for tung|Krydderet løser det opp # Legg det sprø på helt til slutt, eller server det ved siden av. # Hva gjør fuktighet med noe sprøtt?
2 # Hvilken menytekst er best? # Bakt kålrot med linser og sprø løk # Kokkens store overraskelse|Verdens beste vegetarrett|Rett nr. 3 # Gjesten vet hva som kommer, og får lyst på det. # Hvilken forteller hva som er på tallerkenen?
3 # Du skal servere åtte retter på buffet. Hvor bør brød og poteter stå hvis du vil at folk tar **mer** grønt? # etter grønnsakene # først i rekken|på et eget bord i et annet rom|på toppen av salaten # Det første på bordet får mest plass på tallerkenen. # Hva legger folk på en tom tallerken?
3 # En meny har linsesuppe, chili sin carne og bønnebrownie. Hva er kritikken? # belgvekster i alle rettene # for mye fisk|for mange kalde retter|for lite protein # Belgvekster er bra, men tre retter på rad blir ensformig og kan være tungt for magen. # Hva er felles for rettene?
3 # Hvorfor er tre båter paprika ofte penere enn fire i en firkant? # Et ulikt antall ser mer naturlig ut # Fire er for mye å spise|Tre veier alltid mindre|Paprika må ligge skrått for å smake # Dette er en huskeregel, ikke en lov. Prøv deg fram. # Hva ser stivt og oppstilt ut?
3 # Hvilken plan er best når ovnen må brukes til både hovedrett og dessert? # stek desserten tidligere på dagen # stek begge samtidig, uansett temperatur|dropp hovedretten|stek hovedretten to dager før # Én ovn er en flaskehals. Flytt det som tåler å vente. # Hva tåler å være ferdig først?
4 # En gjest er veganer, en har cøliaki. Hvilken hovedrett kan **alle** ved bordet spise uten bytter? # kikertkarri med ris # linsegryte med naan|gulrotsuppe med fløte|byggotto med sopp # Naan og bygg har gluten, og fløte er fra melk. Sjekk også at krafta er uten begge deler. # Ta ett krav om gangen.
4 # Dere skal lage meny til 60 på skolen med lite penger. Hvilken strategi er best? # billig grunnrett, og sesongvarer som gir farge og friskhet # litt av tre dyre retter til hver|samme rett uten tilbehør|dyrt kjøtt og ingen grønnsaker # Kål, gulrot, bygg og linser koster lite. Urter, sitron og ristede frø løfter dem. # Hva koster mye uten å mette mer?
4 # Hvorfor kan et bilde på menyen være et problem? # Gjestene forventer at retten ser akkurat slik ut # Bilder er alltid forbudt på menyer|Bilder gjør retten dyrere å lage|Folk spiser mindre når de ser bilder # Blir maten annerledes, føler gjestene seg lurt. Et ærlig bilde er av den ekte retten. # Hva lover bildet?
4 # Hva er den mest nyttige tilbakemeldingen til en gruppe som har anrettet? # «Fisken forsvinner under sausen. Prøv å legge sausen ved siden av.» # «Så fint dere har gjort det, alle sammen!»|«Jeg ville ha gjort det helt annerledes.»|«Kanskje litt mer av det der?» # Den sier hva som er problemet, og foreslår en løsning. # Hvilken kan de bruke med en gang?
5 # Sett sammen en meny til oktober med norske råvarer. Hvilken er best tenkt? # grønnkålsalat, lam med rotgrønnsaker, eplekompott # aspargessuppe, laks med agurk, jordbær|tomatsalat, biff med mais fra boks, mango|blåbærsuppe, blåbærpannekaker, blåbæris # Grønnkål, lam, rotgrønnsaker og epler er i sesong og gir ulike farger og teksturer. # Hva høstes i oktober, og hva gjentar seg ikke?
5 # Menyen har tre gode retter, men alle må gjøres ferdig de siste ti minuttene. Hva er den beste endringen? # bytt to av dem mot retter som kan stå klare # inviter gjestene en time senere|server alle tre på samme tallerken|gjør alt ferdig to timer før og la det stå framme~Mat skal ikke stå framme så lenge. Høyst to timer, og varm mat skal være over 60 °C. # En god meny blander noe kaldt, noe som passer seg selv, og høyst én ting som må gjøres i siste liten. # Hvor mange hender har du de siste ti minuttene?
5 # En restaurant skriver «lokale råvarer» på menyen. Du ser at bare potetene er fra bygda. Hva er mest ærlig å skrive? # «Med poteter fra bygda» # «Smaken av bygda»|«Lokalt, så langt det går»|«Nesten alt er lokalt» # Presise ord kan kontrolleres. De andre gir et inntrykk som ikke stemmer. # Hvilken setning kan gjesten sjekke?
5 # To forslag til dessert etter en krydret karri: varm sjokoladekake eller kald mango med yoghurt. Hvilken begrunnelse er best? # mango og yoghurt, fordi det er kaldt, syrlig og demper det sterke # sjokoladekake, fordi alle dessertene bør være varme|mango og yoghurt, fordi mango er gult|sjokoladekake, fordi den er tyngst # Argumentet viser til smak, temperatur og det som ble spist rett før. # Hvilken begrunnelse henger sammen med hovedretten?`,
  X: [
    [1.6, 1, 5, (r, n) => { const x = r.av(MENYF); return { type: "valg", sp: `**Meny:**\n• ${stor1(x[0])}\n• ${stor1(x[1])}\n• ${stor1(x[2])}\n\nHva er den viktigste svakheten?`, svar: x[3], feil: x[5], losning: `${x[3]} Det mangler variasjon i ${x[4]}. Bytt ut én av rettene, så blir de andre bedre også.`, hint: "Sammenlign farge, råvare, tekstur og tyngde." }; }],
    [1.4, 1, 4, (r, n) => { const G = [["salat", "salat"], ["brokkoli", "brokkoli"], ["gulrot", "gulrøtter"], ["erter", "erter"]], K = [["potet", "poteter"], ["ris", "ris"], ["pasta", "pasta"], ["brod", "brød"]], P = [["laks", "laks"], ["bonner", "bønner"], ["egg", "egg"], ["kylling", "kylling"]], g = r.av(G), k = r.av(K), p = r.av(P), uten = r.av(["gront", "korn", "protein"]), start = { gront: g[0], korn: k[0], protein: p[0], del: "kvart" }; start[uten] = "ingen"; const riktige = { gront: g[0], korn: k[0], protein: p[0], del: "halv" }; return { type: "sim", sp: uten === "gront" ? "Hva mangler på tallerkenen? Still inn slik at **alle tre gruppene** er med, og grønnsakene fyller **halve** tallerkenen." : `Tallerkenen mangler ${uten === "korn" ? "korn eller potet" : "en proteinkilde"}. Still inn slik at alle tre gruppene er med, og grønnsakene fyller **halve** tallerkenen.`, sim: "tallerkenbygger", start, maal: { ferdig: SIM.tallerkenbygger.verdi(riktige).ferdig }, riktige, losning: "Tallerkenmodellen er halvparten grønnsaker, frukt og bær, en firedel korn eller potet, og en firedel fisk, belgvekster, egg eller kjøtt.", hint: "Velg noe fra hver gruppe, og gi det grønne halve plassen." }; }],
    [1.2, 2, 5, (r, n) => { const f = r.av([["grønnsakssuppe", 14], ["salat med frø", 18], ["hummus med flatbrød", 16]]), h = r.av([["ovnsbakt sei", 46], ["kikertkarri", 24], ["kyllinggryte", 38], ["fårikål", 58]]), d = r.av([["eplekompott", 11], ["bær med yoghurt", 17], ["pannekaker", 12]]), N = r.av([6, 8, 10, 12, 20, 24]), pp = f[1] + h[1] + d[1], bud = Math.round(pp * N / 50) * 50 + 50 * r.hel(1, 5); if (n < 4) return rt({ sp: `En treretters til **${N}** gjester:\n\n• ${f[0]}: ${f[1]} kr per person\n• ${h[0]}: ${h[1]} kr per person\n• ${d[0]}: ${d[1]} kr per person\n\nHva koster hele middagen?`, svar: pp * N, enhet: "kr", l: [[`${f[1]}+${h[1]}+${d[1]}=${pp}`, "kroner per person"], [`${N}\\cdot${pp}=${tall(pp * N)}`, "kroner i alt"]], etter: "Prisene er tenkt.", hint: "Hva koster menyen for én person?" }); return rt({ sp: `Budsjettet er **${tall(bud)} kr** til **${N}** gjester. Forrett (${f[0]}) koster ${f[1]} kr og dessert (${d[0]}) ${d[1]} kr per person.\n\nHvor mye kan hovedretten høyst koste per person? Rund **ned** til hele kroner.`, svar: Math.floor(bud / N - f[1] - d[1]), enhet: "kr", l: [[`${tall(bud)}:${N}${lik(bud / N, rund(bud / N, 2))}${tall(rund(bud / N, 2))}`, "kroner per person"], [`${tall(rund(bud / N, 2))}-${f[1]}-${d[1]}=${tall(rund(rund(bud / N, 2) - f[1] - d[1], 2))}`, "til hovedretten"]], etter: "Du runder ned, for ellers sprekker budsjettet. Prisene er tenkt.", hint: "Del budsjettet på gjestene først." }); }]
  ],
  rask: `Rettene i rekkefølge # meny # buffet|logg|porsjon
Spiselig pynt # garnityr # serviett|flaskehals|jevning
Kommer først # forrett # dessert|hovedrett|kaffe
Slik maten legges opp # anretning # avkok|heving|panering
Grønt på tallerkenen # halvparten # en tidel|alt|en firedel
Hvit fisk syns best på # mørk tallerken # hvit tallerken|melk|bakepapir
Det sprø legges på # til slutt # først|dagen før|under fisken`
});

/* ============================== KOSTHOLD OG GOD HELSE ============================== */
FIG.kokropp = () => F.bilde("kroppogmat", { navn: true });
FIG.kofett = () => F.bilde("fettsyrer", { navn: true });
FIG.konorkost = () => F.soyler([["fem om\ndagen", 14], ["nok\nfullkorn", 19], ["nok\nfisk", 29]], { over: true, enhet: "prosent av voksne" });
FIG.korund = () => F.oppskrift({ tittel: "Grove rundstykker over natta", porsjoner: 10, enhet: "stykker", tid: "35 min + natta", bilde: F.mat("rundstykke"), ting: [[250, "g", "sammalt hvetemel, grovt"], [200, "g", "hvetemel"], [50, "g", "solsikkefrø"], [1, "ts", "salt"], [0.25, "ts", "tørrgjær"], [3.5, "dl", "kaldt vann"], [1, "ss", "rapsolje"]], utstyr: ["stor bolle med lokk", "sleiv", "stekebrett med bakepapir"], steg: ["Bland alt det tørre i bollen.", "Rør inn vann og olje til en klissete deig. Du trenger ikke elte.", "Sett på lokk, og la deigen stå på kjøkkenbenken over natta, 8–12 timer.", "Sett ovnen på 230 °C. Klikk ut ti emner med en våt skje.", "Stek midt i ovnen i ca. 15 minutter. De er ferdige når de høres hule ut under.", "Avkjøl på rist."], tips: "Lang heving gir smak med bare litt gjær. Uten gluten: Bruk en egen oppskrift, for denne deigen trenger glutennettet. Rundstykkene kan fryses samme dag." });
const KOS = [
  ["fiber", "fordøyelsen og metthetsfølelsen", ["grovt brød", "havregryn", "linser", "bønner"], "Fiber finnes bare i planter.", ["melk", "laks", "egg", "hvitost"]],
  ["kalsium", "bein og tenner", ["melk", "yoghurt", "ost", "tilsatt plantedrikk"], "Beina bygges mest opp mens du er ung.", ["eple", "hvit ris", "potet", "kylling"]],
  ["jern", "frakt av oksygen i blodet", ["linser", "grovt korn", "leverpostei", "kjøtt"], "Vitamin C i samme måltid øker opptaket fra plantemat.", ["melk", "smør", "agurk", "eple"]],
  ["vitamin D", "bein, og opptaket av kalsium", ["laks", "makrell", "tran", "egg"], "Sola gir også D-vitamin, men ikke nok om vinteren i Norge.", ["eple", "linser", "hvit ris", "agurk"]],
  ["omega-3", "hjertet, hjernen og synet", ["laks", "makrell", "valnøtter", "rapsolje"], "Fet fisk har de lange fettsyrene som kroppen bruker direkte.", ["hvit ris", "agurk", "eple", "potet"]],
  ["jod", "stoffskiftet", ["torsk", "sei", "melk", "brunost"], "Hvit fisk og melk er de viktigste kildene i Norge.", ["eple", "hvit ris", "linser", "agurk"]],
  ["vitamin B12", "røde blodceller og nervesystemet", ["egg", "melk", "fisk", "kjøtt"], "Finnes naturlig bare i mat fra dyr. Veganere trenger tilskudd eller beriket mat.", ["linser", "spinat", "havregryn", "paprika"]],
  ["vitamin C", "immunforsvaret og huden", ["paprika", "kiwi", "appelsin", "brokkoli"], "Kroppen lagrer lite, så litt hver dag er best.", ["hvit ris", "melk", "egg", "hvetemel"]]
];
lag({
  id: "mh10-kosthold", kap: "Mat, helse og valg", navn: "Kosthold og god helse", ikon: "🫀", om: "Hva maten gjør for kroppen over tid, og hvem som har ansvaret.",
  forklar: () => [
    { t: "Ett måltid gjør deg verken syk eller frisk. Det som teller, er **mønsteret** over uker og år: hva du spiser ofte. Det er en god nyhet. Kaka i bursdagen er bare hyggelig, og det er små vaner over tid som betyr mest.", f: F.bilde("maltid", { navn: true }) },
    { t: "Maten er både drivstoff og byggemateriale. I ungdomstida bygger du bein, muskler og blod raskere enn senere i livet. Da er **jern, kalsium, vitamin D og jod** ekstra viktige.", f: FIG.kokropp() },
    { t: "Et variert kosthold kan **senke risikoen** for blant annet hjerte- og karsykdom, type 2-diabetes og noen kreftformer. Risiko er ikke skjebne: Noen som spiser variert, blir syke, og noen som ikke gjør det, holder seg friske. Arv, røyking, søvn, bevegelse og flaks spiller også inn." },
    { t: "**Hvordan virker det?** Tre eksempler:\n• **Fiber** gir næring til bakteriene i tarmen og holder magen i gang.\n• **Mye salt** over tid gir høyere blodtrykk hos mange.\n• **Umettet fett** i stedet for mettet senker kolesterolet i blodet.", f: FIG.kofett() },
    { t: "De fleste vet omtrent hva som er lurt. Likevel når få voksne rådene, viser en stor norsk undersøkelse fra 2022–23. Hvorfor? Tid, pris, vaner, reklame og hva som ligger ved kassa. **Kunnskap er ikke nok.**", f: FIG.konorkost() },
    { t: "Derfor drøfter vi **hvem som har ansvaret**. Den enkelte velger, men samfunnet bestemmer hva som er lett å velge: skolemat, priser, merking og reklameregler. Fra oktober 2025 er det forbudt å rette reklame for usunn mat mot alle under 18 år." },
    { t: "Helse er mer enn næringsstoffer. Å spise sammen, glede seg til maten og slippe å tenke på den hele tiden, er også sunt. Ingen matvarer er forbudt. Tar tanker om mat mye plass, er det lurt å snakke med noen: en voksen du stoler på, helsesykepleier eller Alarmtelefonen for barn og unge, **116 111**, som er gratis hele døgnet." },
    { t: "En vane som er lett å beholde, er bedre enn en perfekt plan. Rør sammen denne deigen i kveld, så lukter det nybakt i morgen. Den gir fullkorn og fiber uten at noen må stå opp tidlig.", f: FIG.korund() }
  ],
  B: `1 # kosthold # det du spiser og drikker over tid
1 # fiber # den delen av plantemat som tarmbakteriene lever av
1 # fullkorn # korn der skall, kim og kjerne er med
2 # umettet fett # fett som ofte er flytende i romtemperatur, som rapsolje
2 # mettet fett # fett som ofte er fast i romtemperatur, som smør
3 # kolesterol # fettstoff i blodet som kan legge seg i årene
3 # risikofaktor # noe som gjør en sykdom mer sannsynlig
3 # forebygge # å gjøre noe før problemet oppstår
4 # folkehelse # helsetilstanden i hele befolkningen
4 # strukturelle tiltak # regler, priser og tilbud som gjør sunne valg lettere for alle
4 # livsstilssykdom # sykdom der levevanene påvirker risikoen`,
  P: `1 # Det er vanene over tid som betyr mest for helsa # Ett stykke kake kan ødelegge kostholdet
1 # Fiber finnes bare i mat fra planter # Kjøtt og ost er gode kilder til fiber
2 # Umettet fett i stedet for mettet kan senke kolesterolet # Alt fett er skadelig og bør unngås
2 # Vitamin C i måltidet hjelper kroppen å ta opp jern fra plantemat # Melk er den beste kilden til jern
3 # Et variert kosthold senker risikoen, men gir ingen garanti # Spiser du sunt, kan du ikke bli syk
3 # Mye salt over tid kan gi høyere blodtrykk # Salt har bare betydning for smaken
4 # Pris og tilgang påvirker hva folk spiser # Kostholdet handler bare om viljestyrke
4 # Den som spiser vegansk, må ha B12 fra tilskudd eller beriket mat # B12 finnes i alle grønnsaker
5 # Måltider sammen med andre kan være bra for helsa på flere måter # Helseverdien av et måltid er bare summen av næringsstoffene`,
  K: `1 # Sett leddene i rekkefølge fra måltid til muskel. # Du spiser linser og korn|Proteinet brytes ned i magen og tynntarmen|Aminosyrene går over i blodet|Musklene bruker dem til å bygge og reparere # Kroppen bygger sitt eget protein av delene.
3 # Hvordan kan mye salt over mange år skade? Sett leddene i rekkefølge. # Maten inneholder mye salt|Blodtrykket stiger hos mange|Hjertet og årene får større belastning|Risikoen for hjerte- og karsykdom øker # Dette er en sannsynlighet for en gruppe, ikke en spådom om én person.
4 # Et samfunn vil at flere skal spise grovt. Sett arbeidet i rekkefølge. # Finn ut hvor mye fullkorn folk spiser|Finn ut hva som hindrer dem|Velg et tiltak, for eksempel i skolekantiner|Mål på nytt etter en tid|Behold det som virket # Uten måling før og etter vet ingen om tiltaket hjalp.`,
  Y: `1 # [Kalsium|Jern|Omega-3] er viktig for bein og tenner. [Melk og yoghurt|Eplejuice|Hvetemel] er gode kilder. # Vitamin D hjelper kroppen å ta opp kalsium.
2 # Fett som er fast i romtemperatur, er ofte [mettet|umettet]. Rapsolje og fet fisk har mest [umettet|mettet] fett. # Å bytte mettet mot umettet fett kan senke kolesterolet.
3 # En risikofaktor gjør sykdom [mer sannsynlig|helt sikkert|umulig]. Derfor kan vi si noe om [en stor gruppe|akkurat deg], men ikke sikkert om [én person|en befolkning]. # Risiko handler om sannsynlighet.
4 # Reklameforbudet fra 2025 beskytter alle under [18|12|15] år. Det er et tiltak på [samfunnsnivå|individnivå]. # Det gjelder reklame, ikke salg.`,
  S: [
    { n: [1, 3], sp: "Hva er maten særlig god kilde til?", k: ["Fiber", "Kalsium", "Omega-3"], t: `0 # havregryn
0 # linser
0 # grovt brød
0 # bønner
1 # melk
1 # yoghurt
1 # gulost
2 # laks
2 # makrell
2 # sild`, antall: 6, hint: "Plante, meieri eller fet fisk?" },
    { n: [2, 5], sp: "Er tiltaket noe den enkelte gjør, eller noe samfunnet legger til rette for?", k: ["Den enkelte", "Samfunnet"], t: `0 # å bake grove rundstykker
0 # å ta med vannflaske
0 # å prøve en ny grønnsak
0 # å spise frokost med familien
1 # drikkevann i gangen på skolen
1 # forbud mot reklame rettet mot barn
1 # krav til merking av allergener
1 # gratis frukt i skolen
1 # avgifter eller støtte som endrer prisen på mat
1 # nye krav til Nøkkelhullet`, hint: "Hvem må bestemme at dette skal skje?" }
  ],
  I: [
    { b: "kroppogmat", n: [1, 3], sp: "Hvilken del av kroppen viser spørsmålstegnet til?", d: `1 # hjerne # hjernen # bruker karbohydrater som drivstoff hele døgnet
1 # muskler # musklene # bygges og repareres med protein
1 # mage # magen og tarmen # trenger fiber for å fungere godt
2 # blod # blodet # frakter oksygen ved hjelp av jern
2 # bein # beina og tennene # bygges av kalsium med hjelp av vitamin D
3 # oyne # øynene # trenger blant annet vitamin A` },
    { b: "naering", n: [2, 4], sp: "Hvilket næringsstoff er det gode kilder til der spørsmålstegnet står?", d: `1 # jern # jern # frakter oksygen i blodet
1 # kalsium # kalsium # bygger bein og tenner
2 # vitc # vitamin C # øker opptaket av jern
2 # vitd # vitamin D # hjelper kroppen å ta opp kalsium
2 # omega3 # omega-3 # er bra for hjertet, hjernen og synet
3 # jod # jod # trengs til stoffskiftet
3 # b12 # vitamin B12 # finnes naturlig bare i mat fra dyr` }
  ],
  Q: `1 # Hva betyr mest for helsa? # hva du spiser til vanlig # hva du spiste i går|hva du spiser på bursdager|om du spiser klokka fem eller seks # Kroppen tåler godt variasjon fra dag til dag. # Hva gjentar seg ofte?
1 # Hva gir **både** fiber, jern og protein? # linser # laks|melk|hvit ris # Laks har protein, men ikke fiber. # Hvilken av dem er en plante med mye protein?
1 # Hva er den beste drikken når du er tørst? # vann # saft|energidrikk|juice # Vann er råd nummer sju i kostrådene. Energidrikk er forbudt å selge til barn under 16 år. # Hva trenger kroppen når du er tørst?
1 # Hvorfor er fet fisk til middag et godt valg? # Den har omega-3 og vitamin D # Den er den beste kilden til fiber|Den har mye vitamin C|Den er den eneste maten med protein # Laks, makrell, sild og ørret er fet fisk. # Hva finnes i fettet på fisken?
2 # Hva skjer når du bytter smør med rapsolje i matlagingen? # Du får mer umettet og mindre mettet fett # Du får mindre av alle slags fett|Du får mer fiber|Du får mer kalsium og jern # Mengden fett kan være den samme, men typen er en annen. # Er det mengden eller typen som endres?
2 # En på 15 år spiser aldri fisk og drikker ikke melk. Hvilket stoff bør hen tenke særlig på? # jod # fiber|sukker|vitamin C # Hvit fisk og melk er hovedkildene til jod i Norge. Jodert salt, egg og noen berikede plantedrikker gir også litt. # Hva har torsk og melk felles?
2 # Hvorfor kan skiver med mye sammalt mel gi lengre metthet enn fint brød? # Fiberen gjør at maten brukes langsommere # Sammalt mel inneholder mer sukker|Fint brød inneholder mer vann og mer fiber|Brødskivene er alltid tykkere # Fiber gir også næring til bakteriene i tarmen. # Hva finnes i skalldelene på kornet?
2 # Hva er en god måte å få i seg jern fra en linsegryte på? # ha paprika og sitron i den # drikke mye te til~Stoffer i te og kaffe kan bremse opptaket av jern.|koke den i melk|spise den iskald # Vitamin C øker opptaket av jern fra plantemat. # Hvilket vitamin hjelper jernet?
3 # «Farfar spiste bacon hver dag og ble 95, så bacon kan ikke være usunt.» Hva er svakheten? # Én person sier ikke noe om risikoen for mange # Bacon fantes ikke da farfar var ung|95 år er ikke en høy alder|Man kan ikke vite hvor gammel farfar var # Risiko handler om sannsynlighet i en stor gruppe. Unntak finnes alltid. # Hvor mange mennesker bygger påstanden på?
3 # Bare 14 % av voksne nådde «fem om dagen» (2022–23), selv om de fleste kjenner rådet. Hva viser det? # Kunnskap alene endrer ikke alltid vaner # Rådet er hemmelig|Folk liker ikke frukt og grønt|86 % har aldri smakt grønnsaker # Pris, tid, vaner og tilgang spiller også inn. # Hva annet enn kunnskap må til?
3 # Hvem bør vurdere tilskudd av vitamin D om vinteren? # de som får lite av det gjennom maten # alle som spiser brød|bare de som bor nær kysten|ingen, for kroppen lager nok året rundt # Fra oktober til april er sola for svak til å gi nok i Norge. Fet fisk, egg og beriket melk bidrar. # Hvor får vi vitamin D fra når sola er borte?
3 # Hvorfor sier vi at sunt kosthold «senker risikoen» og ikke at det «hindrer sykdom»? # Andre ting påvirker også om du blir syk # Ingen har undersøkt det|Maten virker bare på noen få personer|Det er forbudt å skrive om helse # Arv, miljø, røyking, søvn og tilfeldigheter er også med. # Hva mer enn maten påvirker helsa?
4 # Et land innfører gratis skolelunsj med grovt brød og grønt. Hva er et godt argument **for**? # Alle får det samme, uansett råd hjemme # Da trenger ingen spise middag|Da blir alle like flinke i matte|Da forsvinner all sykdom # Tiltak som når alle, kan jevne ut forskjeller. Hvor mye det virker på helsa, må undersøkes. # Hvem ville hatt mest nytte av tiltaket?
4 # Hva er et rimelig argument **mot** å gi staten hele ansvaret for kostholdet? # Folk vil bestemme over sin egen mat # Staten har ikke lov til å lage kostråd|Kosthold har ingenting å si for helsa|Maten i Norge er alltid sunn # Gode løsninger blander gjerne frihet for den enkelte og tilrettelegging fra samfunnet. # Hva kan folk miste ved for mye styring?
4 # En idrettsutøver på 16 år vurderer proteinpulver. Hva er det beste svaret? # Vanlig, variert mat gir som regel nok protein # Uten pulver vokser ikke musklene|Pulver er nødvendig etter hver trening|Pulver kan erstatte middag og søvn # Melk, egg, fisk, bønner og kjøtt gir protein og mange andre næringsstoffer. # Hva får du av mat som du ikke får av pulveret?
4 # Hvilken påstand om salt er riktig? # Det meste av saltet vi får, er allerede i maten når vi kjøper den # Bare havsalt gir høyt blodtrykk|Mat uten synlig salt er alltid saltfri|Kroppen trenger ikke salt i det hele tatt # Brød, ost, pålegg og ferdigmat bidrar mye. Derfor hjelper det å lese på pakka. # Hvor mange ganger om dagen bruker du saltbøssa?
5 # Drøft: «Sunt kosthold er et personlig valg.» Hvilket svar er mest nyansert? # Vi velger selv, men pris, tid og reklame påvirker valgene våre # Det er riktig, for ingen tvinger noen til å spise|Det er feil, for ingen kan velge noe selv|Det kommer bare an på hvor sterk vilje man har # Svaret tar med både den enkelte og omgivelsene. # Hvilket svar rommer mer enn én årsak?
5 # To skoler vil at elevene skal drikke mer vann. Skole A henger opp plakater. Skole B setter vannkaraffel på hvert bord. Hva er en god hypotese? # B virker best, for valget blir enklere # A virker best, for plakater er billigst|Begge er uten betydning, for vaner kan ikke endres|B virker dårligst, for ingen liker karafler # Å gjøre noe lett virker ofte bedre enn å informere. Mål forbruket før og etter for å sjekke. # Hvilken skole endrer omgivelsene?
5 # En 15-åring sier: «Jeg må kutte ut alt brød for å være sunn.» Hva er et klokt svar? # «Grovt brød er en god kilde til fiber. Skal vi spørre helsesykepleier?» # «Ja, og kutt poteter også.»|«Hvis du klarer det, er du skikkelig sterk.»|«Da må du ta mange tilskudd i stedet.» # Strenge regler om mat kan bli vanskelige å leve med. Det er trygt å snakke med noen som kan faget. # Hvilket svar er både riktig og vennlig?
5 # Hvilken vei fra forskning til råd er mest pålitelig? # mange studier vurderes samlet av en faggruppe # én ny studie blir til et råd samme uke|en kjent person deler det som virket for seg|et firma tester sitt eget produkt og skriver rådet # Kostrådene bygger på store gjennomganger av mange studier, og de oppdateres når kunnskapen endrer seg. # Hva jevner ut feil i enkeltstudier?`,
  X: [
    [1.6, 1, 4, (r, n) => { const l = r.trekk(KOS, 4), x = l[0], v = r.hel(0, 2); if (v === 0) return { type: "par", sp: "Hva trenger kroppen stoffene til?", par: l.map(y => [stor1(y[0]), y[1]]), losning: l.map(y => `**${stor1(y[0])}:** ${y[1]}.`).join("\n") }; if (v === 1) return { type: "valg", sp: `Hva er en god kilde til **${x[0]}**?`, svar: r.av(x[2]), feil: r.trekk(x[4], 3), losning: `Gode kilder til ${x[0]}: ${og(x[2])}. ${x[3]}`, hint: `Kroppen trenger ${x[0]} til ${x[1]}.` }; return { type: "valg", sp: `Hvilket stoff er særlig viktig for **${x[1]}**?`, svar: x[0], feil: r.trekk(KOS.filter(y => y !== x && ![/kalsium|vitamin D/, /jern|B12/, /omega|B12/, /vitamin [CD]/].some(q => q.test(x[0]) && q.test(y[0]))), 3).map(y => y[0]), losning: `${stor1(x[0])}. Gode kilder er ${og(x[2])}. ${x[3]}`, hint: `Du finner det blant annet i ${x[2][0]}.` }; }],
    [1.5, 2, 5, (r, n) => { const D = [["brødskiver", "g", 1, [80, 120, 160]], ["gulost", "g", 1.2, [20, 40]], ["skinke", "g", 2.4, [20, 30]], ["fiskekaker", "g", 1.4, [150, 200]], ["ferdigsuppe", "g", .8, [250, 300]], ["knekkebrød", "g", 1, [30, 50]], ["tomatsaus fra glass", "g", 1, [100, 150]], ["potetgull", "g", 1.5, [30, 50]]], l = r.trekk(D, n < 4 ? 2 : 3).map(x => [x[0], r.av(x[3]), x[2]]), s = rund(l.reduce((a, x) => a + x[1] * x[2] / 100, 0), 2); return rt({ sp: `Hvor mye **salt** gir disse varene til sammen? Rund av til én desimal.`, fig: F.tabell([["Vare", "Mengde", "Salt per 100 g"], ...l.map(x => [x[0], `${x[1]} g`, `${tall(x[2])} g`])]), svar: rund(s, 1), enhet: "g", tol: .051, l: [...l.map(x => [`\\frac{${x[1]}}{100}\\cdot${tall(x[2])}=${tall(rund(x[1] * x[2] / 100, 2))}`, x[0]]), [`${l.map(x => tall(rund(x[1] * x[2] / 100, 2))).join("+")}${s === rund(s, 1) ? "=" : "\\approx"}${tall(rund(s, 1))}`, "gram salt"]], etter: "Til sammenligning: Rådet for 15–17 år er høyst 5,75 g salt på en hel dag. Tallene er for tenkte varer.", hint: "Del mengden på 100, og gang med saltet per 100 g." }); }],
    [1.2, 1, 5, (r, n) => { const v = r.trekk([["skive ekstra grovt brød", "skiver ekstra grovt brød", 20, 4], ["dl havregryn", "dl havregryn", 40, 2], ["grovt knekkebrød", "grove knekkebrød", 15, 4]], n < 3 ? 1 : 2).map(x => ({ en: x[0], g: x[2], k: r.hel(n < 3 ? 2 : 1, x[3]), t() { return `${this.k} ${this.k > 1 ? x[1] : x[0]}`; } })), s = v.reduce((a, x) => a + x.k * x.g, 0), l = v.map(x => [`${x.k}\\cdot${x.g}=${x.k * x.g}`, x.t()]), info = v.map(x => `• 1 ${x.en}: omtrent ${x.g} g`).join("\n"); return s >= 90 || r.sjanse(.5) ? rt({ sp: `Så mye **fullkorn** er det i maten:\n\n${info}\n\nHvor mange gram fullkorn gir ${og(v.map(x => `**${x.t()}**`))}?`, svar: s, enhet: "g", l: [...l, ...(v.length > 1 ? [[`${v.map(x => x.k * x.g).join("+")}=${s}`, "til sammen"]] : [])], etter: "Rådet for voksne er minst 90 g om dagen.", hint: "Gang antallet med gram i hver." }) : rt({ sp: `Rådet for voksne er minst **90 g fullkorn** om dagen.\n\n${info}\n\nEn voksen har spist ${og(v.map(x => `**${x.t()}**`))}. Hvor mange gram er det igjen til 90?`, svar: 90 - s, enhet: "g", l: [...l, [`90-${v.map(x => x.k * x.g).join("-")}=${90 - s}`, "gram igjen"]], hint: "Finn ut hvor mye fullkorn det er i det som er spist." }); }]
  ],
});

/* ============================== VURDERE KOSTHOLD DIGITALT ============================== */
FIG.egtab = () => F.tabell([["Robin, en onsdag (tenkt)", "Spist", "Råd (voksne)"], ["frukt, bær og grønt", "2 porsjoner", "minst 5"], ["fullkorn", "60 g", "minst 90 g"], ["melk og yoghurt", "3 porsjoner", "3"], ["vann", "5 glass", "når du er tørst"]]);
FIG.eguke = () => F.soyler([["ma", 2], ["ti", 4], ["on", 2], ["to", 5], ["fr", 3], ["lø", 1], ["sø", 4]], { over: true, enhet: "porsjoner frukt og grønt" });
const EGN = ["Robin", "Nora", "Yusuf", "Ingrid", "Emil", "Aisha", "Lukas", "Tuva"], EGB = [
  ["frukt, bær og grønt", 5, "porsjoner", [1, 2, 3, 4], ["gulrotstaver i matboksen", "salat til middagen", "bær på grøten"]],
  ["fullkorn", 90, "g", [30, 45, 60, 75], ["havregrøt til frokost", "grovt brød i matpakka", "fullkornspasta til middag"]],
  ["fisk (per uke)", 300, "g", [0, 75, 150, 225], ["makrell i tomat på skiva", "fiskesuppe til middag", "laks i wrap"]],
  ["melk og yoghurt", 3, "porsjoner", [1, 2], ["yoghurt som mellommåltid", "et glass melk til maten", "ost på skiva"]]
];
lag({
  id: "mh10-eget", kap: "Mat, helse og valg", navn: "Vurdere kosthold digitalt", ikon: "📊", om: "Bruk digitale verktøy klokt: finn mønsteret, kjenn feilkildene og pass på dataene.",
  forklar: () => [
    { t: "Et digitalt verktøy kan regne ut næringen i en hel dag på et øyeblikk. Men det vet ikke hva du **egentlig** spiste, om du trivdes, eller hvordan resten av uka var. I dette kapittelet lærer du å bruke tallene uten å la dem styre deg." },
    { t: "**Kostholdsplanleggeren** er et gratis verktøy fra Helsedirektoratet og Mattilsynet, og mange skoler bruker det. Det henter tall fra **Matvaretabellen**, der maten er analysert. Slike verktøy har ingen varer å selge deg. Det er en god grunn til å velge dem framfor en tilfeldig app.", f: F.flyt(["Du skriver inn mat og mengde", "Verktøyet slår opp i Matvaretabellen", "Du får se matvaregrupper og næringsstoffer", "Du vurderer: Hva mangler, og hva kan byttes?"]) },
    { t: "Vi øver på en **tenkt person**. Det er lettere å være saklig når det ikke handler om en selv. Se på **matvaregruppene** først: Hvilken er lengst unna rådet? Her er det frukt og grønt.", f: FIG.egtab() },
    { t: "**Én dag sier lite.** På lørdag er det én porsjon, på torsdag fem. Snittet for uka er 3. Vurder alltid flere dager, både hverdag og helg.", f: FIG.eguke() },
    { t: "Alle slike tall er **anslag**. De vanligste feilkildene:\n• Mengden er gjettet: Var det én eller to desiliter?\n• Noe er glemt: smøret, sausen, eplet på bussen\n• Varen finnes ikke i listen, så du velger noe som ligner\n• Du spiser litt annerledes når du vet at du skriver det ned" },
    { t: "**Gjør funnet om til mat.** «Lite fullkorn» er ikke et råd. «Havregrøt til frokost tre dager i uka» er et råd du kan prøve. Bytt eller legg til én ting om gangen, og velg noe du faktisk liker.", f: rad([[F.mat("havregryn"), "til frokost"], [F.mat("grovbrod"), "i matpakka"], [F.mat("fullkornspasta"), "til middag"]], 100) },
    { t: "**Det du spiser, er privat.** En kostdagbok kan røpe sykdom, tro og økonomi. Bruk et oppdiktet navn, del ikke skjermbilder, og les hvem som får dataene før du laster ned en app. Du kan alltid be om å bruke en tenkt person i en skoleoppgave." },
    { t: "Verktøyet er et kart, ikke en dommer. Det passer **ikke** for alle å telle og føre. Blir du stresset eller opptatt av tall, så la det være, og si det til en voksen du stoler på eller helsesykepleier. Alarmtelefonen 116 111 er gratis hele døgnet.\n\nPrøv heller dette: Velg én middag dere pleier å lage på skolen. Hva kan du legge til, så flere grupper er med?", f: F.sim("tallerkenbygger", { gront: "ingen", korn: "pasta", protein: "ingen", del: "kvart" }) }
  ],
  B: `1 # Matvaretabellen # oversikt over hva norsk mat inneholder per 100 g
1 # matvaregruppe # mat som ligner hverandre i næring, som korn eller fisk
1 # anslag # et tall som er omtrent riktig, men ikke målt nøyaktig
2 # feilkilde # noe som gjør at resultatet blir galt eller usikkert
2 # gjennomsnitt # summen delt på antall dager eller målinger
2 # kostdagbok # notater om hva en person spiser og drikker
3 # personvern # retten til å bestemme over opplysninger om deg selv
3 # algoritme # oppskriften et program følger når det regner eller foreslår
4 # underrapportering # at folk skriver opp mindre enn det de har spist
4 # samtykke # at du frivillig sier ja til at noe brukes`,
  P: `1 # Et kostholdsverktøy regner ut fra det du skriver inn # Et kostholdsverktøy måler hva kroppen din har tatt opp
1 # En uke sier mer om kostholdet enn én dag # Én dag er nok til å vurdere et kosthold
2 # Mange glemmer saus, smør og småting når de fører # Folk husker nesten alltid alt de har spist
2 # Matvaretabellen viser innhold per 100 gram # Matvaretabellen viser innholdet i én middag
3 # Opplysninger om kosthold kan røpe helse og tro # Hva du spiser, er opplysninger alle fritt kan samle inn
3 # Det er lurt å sjekke hvem som har laget appen # Alle apper om mat er laget av helsemyndigheter
4 # Tallene passer til å finne mønstre, ikke til å telle nøyaktig # Verktøyet er like nøyaktig som en blodprøve
4 # Rådene er laget for grupper og er ikke en fasit for hver enkelt # Alle på samme alder trenger nøyaktig det samme
5 # Det er helt greit å la være å føre mat hvis det gir stress # Alle bør føre alt de spiser hver dag for å holde seg friske`,
  K: `1 # Slik vurderer du kostholdet til en tenkt person. Sett stegene i rekkefølge. # Skriv ned mat og mengder for flere dager|Legg det inn i verktøyet|Se på matvaregruppene|Finn én gruppe det er lite av|Foreslå en rett som gir mer av den # Det siste steget er det viktigste. Tall alene endrer ingenting.
2 # Du vil prøve en ny matapp. Sett stegene i rekkefølge. # Finn ut hvem som har laget den, og hva de tjener på|Les hvilke opplysninger den ber om|Last den ned, og si nei til det den ikke trenger å vite|Test den på en matvare du også slår opp i Matvaretabellen|Behold den, eller slett den # Stopp så snart et svar gjør deg utrygg.
4 # To grupper skal undersøke hvor mye grønt som blir spist i kantina uten å spørre hver enkelt. Sett arbeidet i rekkefølge. # Vei grønnsakene før lunsj|Vei det som er igjen i fatene, og det som er kastet|Trekk begge deler fra det dere startet med|Del på antall gjester|Gjenta i flere dager, og finn snittet # Da får dere et snitt uten å samle inn personopplysninger.`,
  Y: `1 # Matvaretabellen oppgir næring per [100 gram|porsjon|pakke]. Spiser du 50 gram, får du [halvparten|dobbelt så mye|like mye]. # Gang med mengden delt på 100.
2 # Gjennomsnittet for uka finner du ved å legge sammen dagene og dele på [sju|fem|to]. Det sier [mer|mindre] enn én enkelt dag. # Dagene varierer mye.
3 # En kostdagbok er [personlige opplysninger|offentlig informasjon]. Del den bare med noen du [stoler på|spiller med på nett]. # Mat kan fortelle om sykdom, tro og økonomi.
4 # Når folk vet at de blir undersøkt, spiser de ofte [annerledes|akkurat som før]. Det er en [feilkilde|fordel|fasit]. # Derfor er resultatene alltid usikre.`,
  S: [
    { n: [1, 4], sp: "Hva er lurt når du bruker digitale verktøy om kosthold?", k: ["Lurt", "Ikke lurt"], t: `0 # sjekke hvem som har laget appen
0 # bruke oppdiktet navn i skoleoppgaver
0 # se på flere dager under ett
0 # se etter matvaregrupper som mangler
0 # slette kontoen når du er ferdig med appen
1 # dele skjermbilder av andres matdagbok
1 # stole på et tall med to desimaler fordi det ser nøyaktig ut
1 # føre alt du spiser hvis det gjør deg stresset
1 # gi appen tilgang til kontaktene dine
1 # vurdere hele kostholdet etter én bursdag`, hint: "Gir det bedre kunnskap, eller mer stress og mindre personvern?" },
    { n: [2, 5], sp: "Gjør dette at tallet blir for høyt eller for lavt?", k: ["Registrert for mye", "Registrert for lite"], t: `0 # Du førte hele matpakka, men ga bort halvparten.
0 # Du skrev 3 dl melk, men glasset tar 2 dl.
0 # Du førte middagen to ganger.
0 # Du førte ukokt vekt da du spiste kokt pasta. # Pasta veier over dobbelt så mye kokt. Fører du den kokte vekten som tørr, blir tallet mye for høyt.
1 # Du glemte sausen.
1 # Du førte 1 dl havregryn, men brukte 2 dl.
1 # Du hoppet over eplet på bussen.
1 # Du skrev «en skive brød», men spiste to.
1 # Du førte salaten, men ikke dressingen.`, hint: "Står det mer eller mindre i verktøyet enn det som ble spist?" }
  ],
  Q: `1 # Hva bør du se på **først** når du vurderer et kosthold? # om alle matvaregruppene er med # det siste sifferet i hvert tall|hvor pen utskriften er|hvor mange måltider som er på søndag # Variasjon mellom gruppene dekker det meste av næringen. # Hva gir deg det store bildet?
1 # Verktøyet sier at Nora får lite fullkorn. Hvilket forslag er best? # havregrøt til frokost noen dager # slutte med alt brød|spise mer hvit ris|drikke mer vann til maten # Havregryn er fullkorn, og endringen er lett å gjøre. # Hvilken av dem inneholder fullkorn?
1 # Hvem står bak Kostholdsplanleggeren? # Helsedirektoratet og Mattilsynet # en kjede av treningssentre|et firma som selger kosttilskudd|en gruppe influensere # Den er gratis og har ikke noe å selge. # Hvem har ansvar for råd om mat i Norge?
1 # Hvor får verktøyet tallene sine fra? # Matvaretabellen # reklamen for maten|det du veide i går|andre brukere som har skrevet dem inn # Matvaretabellen bygger mest på analyser av mat som selges i Norge. # Hvor er maten analysert?
2 # Emil spiste fem porsjoner grønt på mandag og én på lørdag. Hva kan du si om kostholdet hans? # For lite, du trenger flere dager # Det er alltid svært variert|Han spiser for lite hver dag|Han spiser alltid fem om dagen # To dager viser bare at det varierer. # Hvor mange dager vet du noe om?
2 # Yusuf fører «1 porsjon pasta». Hvorfor blir det usikkert? # En porsjon er ulik fra person til person # Pasta finnes ikke i Matvaretabellen|Pasta har ingen næring å regne på|Verktøyet kan bare regne på frukt # Vei eller mål et par ganger for å få en følelse av mengden. # Hvor mye er «en porsjon»?
2 # En app gir deg 3,72 av 5 poeng for lunsjen. Hva er et klokt første spørsmål? # Hva er poengene regnet ut fra? # Hvordan får jeg 5,00 i morgen?|Hvem andre har fått høyere?|Er desimalene riktig avrundet? # Et tall virker nøyaktig, men du må vite hva det måler. # Hva betyr egentlig tallet?
2 # Hvilken opplysning trenger en matapp **ikke**? # listen over vennene dine # hvilke matvarer du legger inn|omtrent hvor mye det var|hvilket måltid det gjelder # Ber appen om mer enn den trenger, er det et tegn på at dataene brukes til noe annet. # Hva har ingenting med mat å gjøre?
3 # Hvorfor kan en kostdagbok være sensitiv? # Den kan røpe sykdom, tro eller økonomi # Den inneholder oppskrifter som er hemmelige|Den er alltid full av skrivefeil|Den kan ikke slettes fra papir # Glutenfri mat, faste eller mangel på middag forteller mye om en person. # Hva kan andre slutte seg til av det du spiser?
3 # Tre av fire i en gruppe glemmer å føre søte drikker. Hva skjer med resultatet? # Gruppa ser ut til å få mindre sukker enn den gjør # Gruppa ser ut til å få mer sukker enn den gjør|Resultatet blir likevel riktig, for alle glemmer likt|Bare den siste personen får feil tall # Når mange glemmer det samme, blir hele resultatet skjevt. Det kalles en systematisk feil. # Mangler det noe i tallene?
3 # Hva er en bedre bruk av verktøyet enn å føre hver dag? # sammenligne to middager før dere velger hva klassen skal lage # konkurrere om hvem som får lavest tall|føre maten til en venn i smug|bestemme hvem som får spise dessert # Da hjelper tallene dere med et valg, og ingen blir vurdert. # Hvilken bruk handler om maten, ikke om personer?
3 # Verktøyet viser at en rett har lite jern. Hvilken endring er enklest? # ha i linser og servere paprika til # koke retten dobbelt så lenge|bruke mer salt|bytte tallerken # Linser har jern, og vitamin C fra paprika øker opptaket. # Hva kan legges til?
4 # En app sier at brukeren «mangler magnesium» og anbefaler sin egen pille. Hva er problemet? # Den som tjener på rådet, har laget testen # Magnesium finnes ikke i mat|Apper kan aldri regne riktig|Piller er alltid farlige # Appen har en grunn til å finne en mangel. Spør helsepersonell hvis du er bekymret. # Hvem får pengene?
4 # Hvordan kan klassen vurdere kosthold uten at noen må fortelle hva de spiser? # bruke tenkte personer eller skolens lunsjmeny # rekke opp hånda for hver matvare|la en venn fortelle for deg|henge opp alle matpakkene på tavla # Læringen er den samme, og ingen blir vurdert av andre. # Hvem trenger å være med i oppgaven?
4 # Robin får 80 g fullkorn på hverdager og 30 g i helgene. Hva er snittet per dag i uka? # ca. 66 g # 55 g~Du kan ikke ta snittet av 80 og 30, for det er fem hverdager og bare to helgedager.|80 g|110 g # $(5\\cdot80+2\\cdot30):7=460:7\\approx66$. # Hvor mange dager er det av hvert slag?
4 # To verktøy gir ulikt svar på samme matpakke. Hva er en sannsynlig grunn? # De har valgt ulike brød og mengder i listen # Det ene verktøyet er ulovlig|Matpakka har endret næring over natta|Datamaskiner regner aldri likt # «Grovt brød» kan være mange ulike brød. Se på hvilken vare som er valgt. # Hva må du selv velge i verktøyet?
5 # Du skal lage ny lunsjmeny til en kafé. Hvilken bruk av verktøyet er best? # prøve ulike bytter og se hvordan gruppene endrer seg # velge den retten som får færrest linjer i utskriften|legge inn hva gjestene spiser hjemme|bruke tallene i reklamen: «sunnest i byen» # Verktøyet er godt til å sammenligne. En påstand om å være «sunnest» må kunne dokumenteres. # Hva er et slikt verktøy flinkest til?
5 # En klassekamerat fører alt i en app og blir lei seg når tallet «er rødt». Hva er det beste du kan gjøre? # si at du bryr deg, og foreslå å snakke med en voksen # hjelpe hen å få tallet grønt igjen|be hen føre enda nøyere|le det bort, for det er bare en app # Mat skal ikke gjøre noen redd. Helsesykepleier eller en annen voksen kan hjelpe. # Hva trenger klassekameraten mest?
5 # Hvilken konklusjon er **best** dekket av en ukes registrering for en tenkt person? # Hen spiste lite fisk denne uka # Hen kommer til å bli syk|Hen liker ikke fisk|Hen har alltid spist lite fisk # Registreringen sier noe om det som ble spist, ikke hvorfor, og ikke om framtida. # Hvilken setning går ikke lenger enn tallene?
5 # Hva er det mest gjennomtenkte svaret på «Bør alle elever føre kosthold digitalt på skolen»? # Metoden er nyttig å lære, men med tenkte data og frivillighet # Ja, for tall er alltid nøytrale og nøyaktige|Nei, for digitale verktøy kan aldri gi kunnskap om mat|Ja, så læreren kan sammenligne elevene # Svaret tar med både nytten, personvernet og at noen kan få det vondt. # Hvilket svar veier fordeler mot ulemper?`,
  X: [
    [1.8, 1, 5, (r, n) => { const navn = r.av(EGN), l = r.trekk(EGB, n < 3 ? 2 : 3).map(x => ({ x, v: r.av(x[3]) })), del = l.map(y => y.v / y.x[1]), min = Math.min(...del), i = del.indexOf(min); if (del.filter(d => Math.abs(d - min) < .08).length > 1) { l[i].v = l[i].x[3][0]; } const d2 = l.map(y => y.v / y.x[1]), m2 = Math.min(...d2), j = d2.indexOf(m2), tvil = d2.filter(d => Math.abs(d - m2) < 1e-9).length > 1, tab = F.tabell([[`${navn} (tenkt)`, "Snitt", "Råd"], ...l.map(y => [y.x[0], `${y.v} ${y.v === 1 ? "porsjon" : y.x[2]}`, `minst ${y.x[1]} ${y.x[2]}`])]), y = l[j]; if (tvil || n > 2 && r.sjanse(.55)) { const g = r.av(l.filter(q => q.v)), p = Math.round(g.v / g.x[1] * 100); return rt({ sp: `Tabellen viser snittet for en uke. Hvor mange **prosent** av rådet for **${g.x[0]}** når ${navn}?${Math.abs(p - g.v / g.x[1] * 100) > 1e-9 ? " Rund av til hele prosent." : ""}`, fig: tab, svar: p, enhet: "%", tol: .6, l: [[`\\frac{${g.v}}{${g.x[1]}}${Math.abs(p - g.v / g.x[1] * 100) < 1e-9 ? "=" : "\\approx"}${tall(rund(g.v / g.x[1], 2))}`, "spist delt på rådet"], [`${tall(rund(g.v / g.x[1], 2))}=${p}\\,\\%`, "av rådet"]], etter: "Rådene er laget for voksne og brukes her til å sammenligne gruppene.", hint: "Del det som er spist, på rådet." }); } if (n < 4 && r.sjanse(.5)) return { type: "valg", sp: `Tabellen viser snittet for en uke. Hvilken gruppe er **lengst unna** rådet?`, fig: tab, svar: y.x[0], feil: l.filter(z => z !== y).map(z => z.x[0]), losning: `${l.map(z => `${stor1(z.x[0])}: ${Math.round(z.v / z.x[1] * 100)} % av rådet`).join(". ")}.`, hint: "Regn ut hvor stor del av rådet som er nådd i hver gruppe." }; return { type: "valg", sp: `Tabellen viser snittet for en uke. Hvilket forslag hjelper der ${navn} er **lengst unna** rådet?`, fig: tab, svar: r.av(y.x[4]), feil: r.trekk(EGB.filter(z => z !== y.x), 3).map(z => r.av(z[4])).filter(f => f), losning: `${stor1(y.x[0])} er lengst unna: ${Math.round(y.v / y.x[1] * 100)} % av rådet. Forslag: ${og(y.x[4])}.`, hint: "Finn gruppa først. Hvilket forslag gir mer av den?" }; }],
    [1.5, 1, 5, (r, n) => { const k = n < 3 ? r.av([3, 4]) : n < 4 ? 5 : 7, dag = ["ma", "ti", "on", "to", "fr", "lø", "sø"]; let v; do v = Array.from({ length: k }, () => r.hel(1, 7)); while (v.reduce((a, b) => a + b, 0) % k || new Set(v).size < 2); const s = v.reduce((a, b) => a + b, 0); return rt({ sp: `${r.av(EGN)} (tenkt) har telt porsjoner frukt og grønt. Hva er **snittet per dag**?`, fig: F.soyler(v.map((x, i) => [dag[i], x]), { over: true, enhet: "porsjoner" }), svar: s / k, enhet: "porsjoner", l: [[`${v.join("+")}=${s}`, "til sammen"], [`${s}:${k}=${s / k}`, "per dag"]], hint: `Legg sammen alle dagene, og del på ${k}.` }); }],
    [1.3, 2, 5, (r, n) => { const D = [["havregryn", 12, "fiber", [40, 60, 80]], ["kokte linser", 9, "fiber", [100, 150, 200]], ["rapsolje", 7.3, "mettet fett", [10, 20]], ["smør", 52, "mettet fett", [10, 20, 25]], ["rød paprika", 126, "vitamin C", [50, 100, 150], "mg"], ["kiwi", 91, "vitamin C", [80, 100, 150], "mg"], ["lettmelk", 132, "kalsium", [150, 200, 300], "mg"], ["gulost", 818, "kalsium", [20, 30], "mg"]], x = r.av(D), g = r.av(x[3]), s = rund(g * x[1] / 100, 1), e = x[4] || "g"; return rt({ sp: `I Matvaretabellen står det at **${x[0]}** har **${tall(x[1])} ${e} ${x[2]}** per 100 g.\n\nHvor mye er det i **${g} g**? Rund av til én desimal om nødvendig.`, svar: s, enhet: e, tol: .06, l: [[`\\frac{${g}}{100}=${tall(g / 100)}`, "så stor del av 100 g"], [`${tall(g / 100)}\\cdot${tall(x[1])}${Math.abs(s - g * x[1] / 100) < 1e-9 ? "=" : "\\approx"}${e10(s, e)}`, x[2]]], hint: "Hvor stor del av 100 gram er det?" }); }]
  ],
});

/* ============================== VELGE VARER ============================== */
FIG.vebut = () => F.bilde("butikken", { navn: true });
FIG.velapp = () => rad([[F.prislapp({ navn: "Havregryn, stor", pris: 25.5, mengde: "1,5 kg", enhetspris: "17,00 kr per kg" })], [F.prislapp({ navn: "Havregryn, liten", pris: 15.6, mengde: "400 g", enhetspris: "39,00 kr per kg" })]], 170);
const VEV = {
  a: { navn: "Musli Lys", slogan: "Lett og luftig!", bilde: "havregryn", slag: "eske", farge: "#4f9dc4", ingredienser: [["hvetemel", 45], "sukker", ["maismel", 15], "honning", "salt"], allergener: ["hvete"], naering: { energi: 1620, fett: 3, mettet: .6, karbo: 80, sukker: 26, fiber: 4, protein: 7, salt: .9 }, vekt: "500 g" },
  b: { navn: "Kornblanding", slogan: "Hele korn og frø", bilde: "havregryn", slag: "eske", farge: "#9b6b34", ingredienser: [["hele havregryn", 60], "hele rugflak", "solsikkefrø", "rosiner"], allergener: ["havre", "rug"], naering: { energi: 1590, fett: 9, mettet: 1.3, karbo: 56, sukker: 6, fiber: 11, protein: 13, salt: .02 }, vekt: "500 g" }
};
FIG.vesam = () => rad([[F.vare({ ...VEV.a, side: "bak", vis: "naering" }), "Musli Lys"], [F.vare({ ...VEV.b, side: "bak", vis: "naering" }), "Kornblanding"]], 210);
const PV = [["havregryn", "g", [400, 1100, 1500], 20, "kg", 1000], ["yoghurt", "g", [150, 500, 1000], 45, "kg", 1000], ["linser", "g", [400, 500, 1000], 55, "kg", 1000], ["brunost", "g", [250, 500, 1000], 130, "kg", 1000], ["eplejuice", "ml", [250, 1000, 1500], 24, "liter", 1000], ["pasta", "g", [500, 1000], 28, "kg", 1000], ["knekkebrød", "g", [250, 520], 62, "kg", 1000], ["frosne bær", "g", [250, 400, 600], 110, "kg", 1000]];
const PM = (g, e) => g >= 1000 ? `${tall(g / 1000)} ${e === "ml" ? "liter" : "kg"}` : `${g} ${e}`;
lag({
  id: "mh10-velge", kap: "Mat, helse og valg", navn: "Velge varer med åpne øyne", ikon: "🛒", om: "Les hylla, regn på prisen og finn varen som passer både behovet og lommeboka.",
  forklar: () => [
    { t: "Du går inn for å kjøpe melk og kommer ut med sju ting. Det er ikke dårlig karakter. Butikken er **planlagt** slik at du skal se mest mulig. Når du kjenner grepene, er det lettere å velge selv.", f: rad([[F.mat("melk"), "det du skulle ha"], [F.mat("sjokolade"), ""], [F.mat("drue"), ""], [F.mat("rundstykke"), ""]], 80) },
    { t: "**Hyllene:** Varene i øyehøyde selger best, så der står ofte det butikken helst vil selge. De billigste ligger gjerne lavt. Endehylla ser ut som et tilbud, men er det ikke alltid. Melka står innerst, så du må forbi alt det andre.", f: FIG.vebut() },
    { t: "**Enhetsprisen** er prisen per kilo eller liter, og den står med liten skrift på hyllekanten. Det er den du skal sammenligne, ikke prisen på pakka. Her er den store pakka under halve prisen per kilo.", f: FIG.velapp() },
    { t: "Slik regner du når enhetsprisen mangler: Del prisen på mengden i kilo.", f: F.steg([["\\frac{15{,}60}{0{,}4}=39", "kr per kg, liten pakke"], ["\\frac{25{,}50}{1{,}5}=17", "kr per kg, stor pakke"]]) },
    { t: "Men **størst er ikke alltid best**. «3 for 2» lønner seg bare hvis du bruker alle tre. Kaster du den tredje, har du spart ingenting. Se også etter **krympede pakker**: samme pris, færre gram." },
    { t: "**Sunnhet står på baksiden.** Forsiden er reklame. Se på ingredienslisten, der det er mest av det som står først, og på tallene **per 100 g**, så blir ulike pakker sammenlignbare. Nøkkelhullet viser de sunnere valgene innenfor samme varegruppe.", f: FIG.vesam() },
    { t: "**Digital hjelp:** Nettbutikker lar deg sortere på enhetspris og filtrere bort allergener. Prisapper viser hvor varen er billigst. Husk at rekkefølgen på skjermen også er en hylle: «Anbefalt» kan bety «betalt plass», og kundeappen lærer hva du pleier å kjøpe." },
    { t: "Tre vaner hjelper mest: Gå med **liste**, gå **mett**, og kjøp råvarer du kan bruke i flere retter. Lag en plan for tre middager der den samme posen linser eller det samme kålhodet blir brukt opp." }
  ],
  B: `1 # enhetspris # prisen per kilo, liter eller stykk
1 # handleliste # det du trenger, skrevet ned før du går
1 # budsjett # plan for hvor mye penger du kan bruke
2 # impulskjøp # noe du kjøper uten å ha planlagt det
2 # nettoinnhold # vekten av selve varen, uten pakningen
2 # næringsdeklarasjon # tabellen over næring per 100 g
3 # krympeflasjon # at pakka blir mindre mens prisen er den samme
3 # endehylle # hylla ytterst i rekken der mange går forbi
3 # egne merkevarer # varer butikkjeden selv eier navnet på
4 # lokkevare # vare med lav pris som skal få deg inn i butikken
4 # sponset plass # at noen har betalt for å stå øverst i en liste`,
  P: `1 # Enhetsprisen gjør det mulig å sammenligne ulike størrelser # Den laveste prisen på lappen er alltid det beste kjøpet
1 # En handleliste gjør det lettere å la være å kjøpe for mye # Lister gjør at du bruker mer penger
2 # Tallene per 100 g gjør varer sammenlignbare # Tallene per porsjon er alltid best å sammenligne med
2 # Det står mest av den ingrediensen som er nevnt først # Ingrediensene står alltid i alfabetisk rekkefølge
3 # En stor pakke er dyr hvis du kaster halvparten # Storpakning lønner seg alltid
3 # Billige matvarer som havregryn og linser kan være svært næringsrike # Sunn mat må være dyr
4 # Kundeapper samler opplysninger om hva du kjøper # Kundeapper er gratis fordi butikken er snill
4 # Øverst i en nettbutikk kan det stå varer noen har betalt for å vise fram # Lister på nett viser alltid det beste valget først
5 # Et tilbud er bare et tilbud hvis prisen er lavere enn den pleier å være # Alt på gul plakat er billigere enn vanlig`,
  K: `1 # Sett stegene for en billig handletur i rekkefølge. # Se hva du har hjemme|Planlegg middagene|Skriv handleliste|Sammenlign enhetspriser i butikken|Legg varene riktig på plass hjemme # Den viktigste sparingen skjer før du går hjemmefra.
2 # Sett ingrediensene i rekkefølge etter mengde når listen lyder: «havregryn 48 %, honning, rosiner, salt». # havregryn|honning|rosiner|salt # Mest først, minst til slutt.
4 # Du ser «Kjempetilbud!» på en stor pakke. Sett stegene i en fornuftig rekkefølge. # Spør om du trenger varen i det hele tatt|Finn enhetsprisen på tilbudet|Sammenlign den med enhetsprisen på lignende varer|Velg den billigste mengden du rekker å bruke opp # Først når du vet at du trenger varen, er en lav pris verdt noe.`,
  Y: `1 # Prisen per kilo heter [enhetspris|kundepris|førpris]. Den finner du ved å dele [prisen på vekten|vekten på prisen]. # 30 kr for 0,5 kg gir 60 kr per kilo.
2 # Varene i [øyehøyde|bunnen] selger mest, mens de billigste ofte ligger [lavt|i øyehøyde]. # Bøy deg ned og sammenlign.
3 # Når pakka går fra 500 g til 450 g til samme pris, har enhetsprisen [økt|sunket|stått stille]. Det kalles [krympeflasjon|tilbud|rabatt]. # Du betaler like mye for mindre mat.
4 # En gratis kundeapp tjener ofte på [opplysninger om deg|at du går mer]. Derfor bør du lese [hva den samler inn|hvor mange stjerner den har]. # Tilbudene kan være verdt det, men valget skal være ditt.`,
  S: [
    { n: [1, 4], sp: "Hjelper dette deg eller butikken mest?", k: ["Deg som kunde", "Butikken"], t: `0 # enhetspris på hyllekanten
0 # ingrediensliste
0 # Nøkkelhullet
0 # en handleliste du har skrevet selv
0 # oversikt over førpriser
1 # søte småting ved kassa
1 # lukt av nybakt brød ved inngangen
1 # figurer på varer i barnehøyde
1 # melka innerst i butikken
1 # «Kjøp 3» når du trenger én`, hint: "Hvem får det lettere, og hvem selger mer?" },
    { n: [2, 5], sp: "Forside eller bakside: Hvor kan du stole mest på opplysningen?", k: ["Regulert opplysning", "Reklameord"], t: `0 # Ingredienser: hvetemel, vann, gjær, salt
0 # Fiber 9 g per 100 g
0 # Nettoinnhold 450 g
0 # Inneholder: melk, soya
0 # Siste forbruksdag 14.03
1 # Skikkelig sommersmak!
1 # Laget med omtanke
1 # Naturens eget kraftkjøkken
1 # Folkets favoritt
1 # Rustikk og ekte`, hint: "Må det stemme etter regler, eller er det bare hyggelige ord?" }
  ],
  I: [{ b: "butikken", n: [1, 3], sp: "Hvilket sted i butikken viser spørsmålstegnet?", d: `1 # oye # hylla i øyehøyde # her står varene butikken helst vil selge
1 # bunn # de laveste hyllene # her ligger ofte de billigste variantene
1 # kasse # plassen ved kassa # her venter du og får lyst på småting
2 # gavl # endehylla # ser ut som et tilbud selv når det ikke er det
2 # barn # hylla i barnas høyde # her står varer med figurer og sterke farger
2 # frukt # fruktavdelingen ved inngangen # gir friskt førsteinntrykk med farger og lukt` }],
  Q: `1 # Hva sammenligner du når du vil finne det billigste av to ulike størrelser? # prisen per kilo # prisen på pakka|størrelsen på pakka|navnet på varen # Enhetsprisen tar hensyn til mengden. # Hva står med liten skrift på hyllekanten?
1 # Hvor i hylla ligger ofte de billigste variantene? # nederst # i øyehøyde|på endehylla|ved kassa # Produsenter og kjeder vil ha varene sine der blikket treffer først. # Hvor må du bøye deg?
1 # En ingrediensliste begynner med «sukker». Hva vet du da? # Det er mer sukker enn noe annet i varen # Varen har fått sukker til slutt|Varen er uten kunstig sukker|Det er alfabetisk rekkefølge # Listen går fra mest til minst. # Hva sier rekkefølgen?
1 # Hvorfor er det lurt å ikke handle når du er sulten? # Du kjøper lettere mer enn du trenger # Prisene er høyere da|Butikken er alltid full da|Maten smaker mindre etterpå # Alt ser fristende ut når magen rumler. # Hva skjer med listen din?
2 # To yoghurter: A har 9 g sukkerarter per 100 g, B har 7 g **per porsjon på 50 g**. Hvilken har mest sukkerarter? # B, med 14 g per 100 g # A, for 9 er mer enn 7~Tallene er for ulike mengder. Gjør om B til per 100 g først.|de er like|det går ikke an å regne ut # 7 g i 50 g blir 14 g i 100 g. # Gjør om til samme mengde først.
2 # «3 for 2» på frisk koriander. Du trenger ett knippe. Hva er best? # kjøpe ett # kjøpe tre og spare|kjøpe to for sikkerhets skyld|kjøpe seks, så blir det enda billigere # Koriander holder kort. De to andre blir trolig kastet, og da har du brukt mer penger. # Rekker du å bruke tre?
2 # Hva forteller Nøkkelhullet på en pakke brød? # Den er et sunnere valg enn mange andre brød # Den er sunnere enn alle andre matvarer|Den er økologisk|Den er den billigste i butikken # Merket sammenligner bare varer i samme gruppe. # Hva sammenlignes brødet med?
2 # Hva er mest mat for pengene når du skal lage en mettende middag til fire? # tørre linser og poteter # ferdigkuttet frukt i beger|fire små yoghurter|to poser reker # Tørrvarer og poteter koster lite per kilo og metter mange. # Hvilke varer betaler du ikke ekstra arbeid for?
3 # Pakka med kjeks koster 30 kr som før, men er gått fra 300 g til 250 g. Hvor mye har enhetsprisen økt? # 20 % # 0 %|50 %|ca. 17 %~Vekten har gått ned 17 %, men prisen per kilo har gått fra 100 til 120 kr. # Fra $30:0{,}3=100$ til $30:0{,}25=120$ kr per kilo. # Regn ut kiloprisen før og etter.
3 # Hvorfor ligger melka ofte innerst i butikken? # Da må du gå forbi mange andre varer # Der er det alltid kaldest|Den er tyngst og må stå nær lageret|Det er et krav i loven # Det finnes praktiske grunner også, men mange butikker planlegger ruten nøye. # Hva ser du på veien?
3 # En nettbutikk viser «Anbefalt for deg» øverst. Hva bør du gjøre? # sortere på enhetspris selv # kjøpe den øverste, for den passer deg best|velge den med flest stjerner uten å se på pris|laste siden på nytt til noe annet kommer opp # Plassen kan være betalt eller styrt av det du har kjøpt før. # Hvem har bestemt rekkefølgen?
3 # Hva er forskjellen på «uten tilsatt sukker» og «sukkerfri»? # Uten tilsatt sukker kan likevel ha mye naturlig sukker # Det er to ord for nøyaktig det samme|Sukkerfri betyr at det er brukt honning|Uten tilsatt sukker betyr at varen er søtet med sirup # Juice er et eksempel: ingen har tilsatt noe, men den har omtrent like mye sukker som brus. # Kan maten være søt av seg selv?
4 # En familie har 1200 kr til mat for uka og har brukt 780 kr på torsdag. Hva er det beste rådet? # planlegge tre rimelige middager med det de har # handle det samme som i forrige helg|kjøpe alt på tilbud, uansett hva det er|vente med å handle til neste måned # 420 kr holder godt når restene og tørrvarene brukes. # Hvor mye er igjen, og hvor mange dager?
4 # Det dyreste brødet heter «Bakerens Grove» og har 35 % sammalt mel. Det billigste har 80 %. Hva lærer du av det? # Navn og pris sier ikke hvor grovt brødet er # Dyre brød er alltid grovere|Navnet må stemme med brødskalaen, så tallene er feil|Billige brød inneholder ikke korn # Se på brødskalaen: 35 % er halvgrovt, 80 % er ekstra grovt. # Hvilken opplysning kan du kontrollere?
4 # Hvorfor kan en kjede selge melk med tap? # for å få deg inn og selge deg andre varer # fordi melk ikke koster noe å lage|fordi butikken ikke vet hva den koster|fordi loven krever det # Dette kalles en lokkevare. Kjeden tjener på resten av handlekurven. # Hva mer kjøper du når du først er der?
4 # Hvilken handlekurv gir mest variasjon for lite penger? # linser, kål, egg, havregryn, epler og hermetisk makrell # tre slags kjeks, brus og frossenpizza|seks pakker av samme pasta og ketchup|fersk ananas, reker og smoothie på flaske # Seks råvarer fra ulike grupper kan bli til mange retter. # Hvor mange matvaregrupper er med i hver kurv?
5 # En kundeapp gir 10 % rabatt på frukt hvis du lar den følge kjøpene dine. Hva er det mest gjennomtenkte svaret? # Rabatten er en betaling for opplysninger, så jeg må vurdere om det er verdt det # Rabatt er alltid gratis penger, så det er bare å si ja|Ingen kan bruke kjøpene mine til noe|Slike apper er ulovlige, så jeg sier nei # Kjøpene kan røpe helse, tro og økonomi. Noen synes likevel det er verdt det, og det er et valg. # Hva får du, og hva gir du fra deg?
5 # To pakker koster det samme per kilo. Hva kan likevel avgjøre? # holdbarhet, næring, opprinnelse og hvor mye du bruker # bare fargen på pakka|hvilken som står høyest i hylla|at den ene har lengst navn # Når prisen er lik, er det de andre egenskapene som skiller. # Hva mer enn pris betyr noe for deg?
5 # Et tilbud: «Nå 39,90, før 79,90!» I en prisapp ser du at varen har kostet 41,90 nesten hele året. Hva kan du si? # Den ekte rabatten er liten, og førprisen er villedende # Du sparer nøyaktig halvparten uansett|Appen må ta feil, for butikker kan ikke gi feil førpris|Varen har blitt dyrere enn før # Førprisen skal være den laveste prisen butikken har hatt de siste 30 dagene før tilbudet. Dette kan meldes til Forbrukertilsynet. # Hva har du vanligvis betalt?
5 # Hvordan ville du undersøkt om dyr mat er sunnere? # sammenlignet næringstallene for dyre og billige varer i samme gruppe # spurt en venn hva som smaker best|sett på hvilke pakker som er finest|sammenlignet dyr fisk med billig godteri # Bare varer av samme slag kan sammenlignes, og tallene må være per 100 g. # Hva må være likt når du sammenligner?`,
  X: [
    [2.4, 1, 5, (r, n) => { const x = r.av(PV), kan = x[2], [a, b] = kan.length > 2 ? r.trekk(kan, 2) : r.bland(kan), pris = (g, f) => { const p = g / x[5] * x[3] * f; return p > 30 ? Math.round(p) - .1 : rund(Math.round(p * 2) / 2, 2); }; let pa, pb, ea, eb, i = 0; do { const f = r.av([.8, .85, .9, 1.15, 1.2, 1.3]); pa = pris(a, 1); pb = pris(b, f); ea = pa / a * 1000; eb = pb / b * 1000; } while (i++ < 60 && Math.abs(ea - eb) < 2); const E = x[4], A = { g: a, p: pa, e: ea }, B0 = { g: b, p: pb, e: eb }; if (n < 3 || r.sjanse(.35)) { const y = r.av([A, B0]); return rt({ sp: `Hva er **enhetsprisen**? Rund av til hele kroner per ${E}.`, fig: E === "liter" ? F.tabell([["Vare", "Mengde", "Pris"], [stor1(x[0]), PM(y.g, x[1]), kr(y.p)]]) : F.prislapp({ navn: stor1(x[0]), pris: y.p, mengde: PM(y.g, x[1]), skjul: "enhetspris", enhetspris: `${tall(rund(y.e, 2))} kr per ${E}` }), svar: Math.round(y.e), enhet: `kr per ${E}`, tol: .6, l: [[`${tall(y.g)}${tx(" " + x[1])}=${e10(y.g / 1000, E)}`, "mengden"], [`\\frac{${tall(y.p)}}{${tall(y.g / 1000)}}${lik(y.e, rund(y.e, 1))}${tall(rund(y.e, 1))}`, `kroner per ${E}`]], etter: "Prisen er tenkt.", hint: `Gjør om til ${E}, og del prisen på mengden.` }); } const v = ea < eb ? A : B0, t = ea < eb ? B0 : A; if (n < 5 || r.sjanse(.5)) return { type: "valg", sp: `Hvilken pakke ${x[0]} er billigst per ${E}?`, fig: F.tabell([["Pakke", "Pris"], ...[A, B0].sort((p, q) => p.g - q.g).map(y => [PM(y.g, x[1]), kr(y.p)])]), svar: `${PM(v.g, x[1])} til ${kr(v.p)}`, feil: [`${PM(t.g, x[1])} til ${kr(t.p)}`, "De koster like mye"], losning: `${PM(v.g, x[1])}: ${kr(v.p)} : ${tall(v.g / 1000)} ≈ ${tall(rund(v.e, 0))} kr per ${E}.\n${PM(t.g, x[1])}: ${kr(t.p)} : ${tall(t.g / 1000)} ≈ ${tall(rund(t.e, 0))} kr per ${E}.${v.g < t.g ? "\nHer er den lille pakka billigst. Det hender oftere enn mange tror." : ""}`, hint: `Regn ut prisen per ${E} for begge.` }; const d = Math.round(t.e) - Math.round(v.e); return rt({ sp: `Hvor mange kroner sparer du **per ${E}** ved å velge den billigste? Rund av enhetsprisene til hele kroner først.`, fig: F.tabell([["Pakke", "Pris"], ...[A, B0].sort((p, q) => p.g - q.g).map(y => [PM(y.g, x[1]), kr(y.p)])]), svar: d, enhet: "kr", tol: 1.01, l: [[`\\frac{${tall(t.p)}}{${tall(t.g / 1000)}}${lik(t.e, Math.round(t.e))}${Math.round(t.e)}`, "dyrest"], [`\\frac{${tall(v.p)}}{${tall(v.g / 1000)}}${lik(v.e, Math.round(v.e))}${Math.round(v.e)}`, "billigst"], [`${Math.round(t.e)}-${Math.round(v.e)}=${d}`, "spart"]], hint: `Finn prisen per ${E} for begge.` }); }],
    [1.4, 2, 5, (r, n) => { const bruk = n < 4 ? 3 : r.hel(1, 2), v = r.av(bruk === 3 ? [["yoghurt", 18], ["hermetiske bønner", 14], ["knekkebrød", 27], ["pasta", 24], ["smoothie", 32], ["frosne erter", 21]] : [["fersk spinat", 28], ["bringebær", 36], ["ruccola", 24], ["ferskt brød", 32], ["avokado", 18], ["fersk koriander", 22]]), tre = 2 * v[1]; if (bruk > 1) return rt({ sp: `**${stor1(v[0])}** koster ${v[1]} kr. Tilbudet er **3 for 2**, og du kjøper tre. ${bruk === 3 ? "Du bruker opp alle." : "Den tredje blir kastet."}\n\nHva betaler du per pakke du **faktisk bruker**?${tre % bruk ? " Rund av til to desimaler." : ""}`, svar: rund(tre / bruk, 2), enhet: "kr", l: [[`2\\cdot${v[1]}=${tre}`, "kroner for tre"], [`${tre}:${bruk}${lik(tre / bruk, rund(tre / bruk, 2))}${tall(rund(tre / bruk, 2))}`, "kroner per brukt pakke"]], tol: .06, etter: bruk === 3 ? "Rabatten er en tredel, altså omtrent 33 %." : "Når den tredje blir kastet, er rabatten borte.", hint: "Hvor mange betaler du for, og hvor mange bruker du?" }); return { type: "valg", sp: `**${stor1(v[0])}** koster ${v[1]} kr, eller **3 for 2**. Du rekker bare å bruke **én** før resten blir dårlig. Hva er billigst for deg?`, svar: "å kjøpe én", feil: ["å kjøpe tre", "det koster det samme uansett"], losning: `Én koster ${v[1]} kr. Tre koster ${tre} kr, men to av dem blir kastet. Da betaler du ${tre} kr for det du bruker.`, hint: "Hva betaler du for det du faktisk spiser?" }; }],
    [1.3, 2, 5, (r, n) => { const N = [["Musli «Krøll»", 27, 4, .8], ["Havrefras «Luft»", 9, 6, 1], ["Kornblanding «Hele korn»", 6, 11, .1], ["Granola «Bakt»", 18, 8, .3], ["Puffet ris «Knitre»", 12, 2, 1.1], ["Grov blanding «Skogstur»", 3, 12, .05]], v = r.trekk(N, 3), k = r.av([["mest fiber", 2, 1, "g fiber"], ["minst sukkerarter", 1, -1, "g sukkerarter"], ["minst salt", 3, -1, "g salt"]]), s = v.slice().sort((a, b) => (b[k[1]] - a[k[1]]) * k[2])[0], tab = F.tabell([["Per 100 g", "Sukkerarter", "Fiber", "Salt"], ...v.map(x => [x[0], `${tall(x[1])} g`, `${tall(x[2])} g`, `${tall(x[3])} g`])]); if (n < 4 || r.sjanse(.5)) return { type: "valg", sp: `Du vil ha frokostblandingen med **${k[0]}**. Hvilken velger du?`, fig: tab, svar: s[0], feil: v.filter(x => x !== s).map(x => x[0]), losning: `${s[0]} har ${tall(s[k[1]])} ${k[3]} per 100 g. ${v.filter(x => x !== s).map(x => `${x[0]}: ${tall(x[k[1]])} g`).join(", ")}.`, hint: "Les nedover i riktig kolonne." }; const x = r.av(v), g = r.av([40, 50, 60, 75]); return rt({ sp: `Du spiser **${g} g** ${x[0]}. Hvor mange gram **sukkerarter** er det? Rund av til én desimal om nødvendig.`, fig: tab, svar: rund(x[1] * g / 100, 1), enhet: "g", tol: .06, l: [[`\\frac{${g}}{100}\\cdot${tall(x[1])}=${tall(rund(x[1] * g / 100, 2))}`, "gram"]], hint: "Tallene i tabellen gjelder for 100 g." }); }]
  ],
  rask: `Pris per kilo # enhetspris # førpris|pant|rabatt
30 kr for ½ kg, per kilo # 60 kr # 15 kr|30 kr|45 kr
20 kr for 250 g, per kilo # 80 kr # 40 kr|50 kr|100 kr
Billigst ligger ofte # nederst # i øyehøyde|ved kassa|på endehylla
Først i ingredienslisten # det er mest av # allergener|det beste|salt
Næringstall sammenlignes # per 100 g # per pakke|per skje|per dag
Uplanlagt kjøp # impulskjøp # budsjett|pant|abonnement
Mindre pakke, samme pris # krympeflasjon # kupp|rabatt|bonus`
});

/* ============================== PÅSTANDER OM MAT ============================== */
FIG.paflyt = () => F.flyt(["Hva blir egentlig påstått?", "Hvem sier det, og hva tjener de på det?", "Hva er beviset, og kan jeg finne det?", "Hva sier uavhengige kilder?", "Hvor sikker kan jeg være?"], { piler: false });
FIG.parek = () => F.reklame({ slagord: "Våkne opp til et nytt deg!", vare: "juice", slag: "post", merke: "Morgengull", triks: ["kjent", "sunn", "hast"], vis: true });
FIG.papost = () => F.kilde("Jeg sluttet med melk i tre uker, og nå er jeg aldri trøtt lenger. Leger vil ikke at du skal vite dette. Bruk koden KLAR15 på pulveret mitt.", { slag: "post", hvem: "en profil med 80 000 følgere", tenkt: true });
FIG.paforsk = () => F.kilde("Vi fant en liten sammenheng mellom inntak av fullkorn og lavere risiko for hjertesykdom. Studien kan ikke alene vise årsaken.", { slag: "nett", hvem: "sammendrag av en studie ved et universitet", tenkt: true });
const PAT = [
  ["«Min onkel sluttet med brød, og migrenen forsvant.»", "én persons erfaring", "Det kan ha vært mange andre grunner, og vi hører ikke om dem det ikke virket for."],
  ["«Helt naturlig, derfor helt trygt.»", "naturlig brukt som bevis", "Grønne poteter og giftig sopp er også naturlige."],
  ["«Ni av ti velger oss!»", "tall uten forklaring", "Hvem ble spurt, hvor mange var de, og hva kunne de velge mellom?"],
  ["«Folk har spist dette i tusen år, så det må være sunt.»", "gammel vane brukt som bevis", "At noe er gammelt, sier ikke om det er bra for helsa."],
  ["«En kjent skuespiller spiser dette hver dag.»", "kjent person i stedet for kunnskap", "Å være kjent gjør ingen til fagperson, og hen kan ha fått betalt."],
  ["«Bestill før midnatt, bare 7 igjen!»", "hastverk", "Dårlig tid gjør at du ikke rekker å sjekke."],
  ["«Legene vil ikke at du skal vite dette.»", "hemmelig sannhet", "Påstanden gjør det mistenkelig å være uenig, men gir ikke noe bevis."],
  ["«Enten spiser du rent, eller så ødelegger du kroppen.»", "bare to muligheter", "Det finnes svært mye imellom."]
];
const PAG = [["Kalsium bidrar til å opprettholde normal beinbygning.", 1], ["Vitamin C bidrar til immunforsvarets normale funksjon.", 1], ["Jern bidrar til normal transport av oksygen i kroppen.", 1], ["Jod bidrar til normal vekst hos barn.", 1], ["Kurerer forkjølelse på én dag!", 0], ["Gjør deg smartere til eksamen.", 0], ["Fjerner alle giftstoffer fra kroppen.", 0], ["Legenes hemmelige middel mot trøtthet.", 0], ["Hindrer kreft hvis du drikker den daglig.", 0], ["Vitamin D bidrar til normal muskelfunksjon.", 1]];
const TRI = [["hast", "Det haster: tilbudet gjelder bare i dag"], ["kjent", "En kjent person anbefaler varen"], ["figur", "En morsom figur appellerer til barn"], ["gratis", "Du får noe «gratis» når du kjøper mer"], ["glede", "Varen kobles til vennskap og glede"], ["skjult", "Viktig informasjon står med liten skrift"], ["sunn", "Ordet «naturlig» får varen til å virke sunn"]];
lag({
  id: "mh10-paastander", kap: "Mat, helse og valg", navn: "Påstander om mat", ikon: "🔍", om: "Ta påstander fra hverandre, og finn ut hva som er bevis, og hva som er salg.",
  forklar: () => [
    { t: "«Supermat som fikser alt!» Du ser slike påstander hver dag. Noen er sanne, noen er halvsanne, og noen er ren salgstekst. Du trenger ikke kunne svaret på forhånd. Du trenger **en metode**.", f: FIG.papost() },
    { t: "Still de fem spørsmålene hver gang. De tar ett minutt. I innlegget du nettopp så, stopper det allerede på nummer to: Den som skriver, selger pulveret.", f: FIG.paflyt() },
    { t: "Finn **hva som blir påstått**. «Gir deg energi» høres ut som at du blir våken. Men alt med karbohydrat, fett eller protein gir energi. Gode reklametekster sier noe som er sant, og lar deg tro noe mer." },
    { t: "Kjenn igjen **triksene**: hastverk, kjente ansikter, «naturlig», tall uten forklaring og én persons erfaring. Triksene betyr ikke at påstanden er gal. De betyr at du **ikke har fått noe bevis**.", f: FIG.parek() },
    { t: "Det finnes regler. På mat er bare **godkjente helsepåstander** lov, og de er forsiktige: «Kalsium bidrar til å opprettholde normal beinbygning.» Å love at en matvare kurerer sykdom, er forbudt. Og reklame skal merkes tydelig med **reklame** eller **annonse**, også i sosiale medier." },
    { t: "Sammenlign med hvordan forskere skriver: «kan», «sammenheng», «ikke alene». Mange tror slike ord er tegn på svakhet. Det er omvendt. **Den som er ærlig om usikkerhet, har som regel undersøkt noe.**", f: FIG.paforsk() },
    { t: "Vær like streng med det du **liker** å høre. Vi leter etter støtte for det vi mener fra før. «Mørk sjokolade er sunt» deles mye, men sjokolade har også mye sukker og mettet fett. Den er godteri, og det er helt greit." },
    { t: "Prøv metoden på en vare hjemme på kjøkkenet: Finn én setning på forsiden. Kan du finne støtte for den i ingredienslisten eller næringstabellen? Skriv om setningen slik at den bare sier det du kan vise." }
  ],
  B: `1 # påstand # noe som blir sagt som om det er sant
1 # kilde # stedet eller personen opplysningen kommer fra
1 # reklame # noe som er laget for å få deg til å kjøpe
2 # avsender # den som står bak budskapet
2 # helsepåstand # tekst som sier at maten gir en helseeffekt
2 # dokumentasjon # bevis som andre kan kontrollere
3 # interessekonflikt # at noen har egen fordel av at du tror på dem
3 # anekdote # en enkelt fortelling eller erfaring
3 # bekreftelsesfelle # at vi helst ser etter det som passer med det vi alt tror
4 # generalisere # å la noen få eksempler gjelde for alle
4 # nyansert # som tar med flere sider og det som er usikkert`,
  P: `1 # Den som selger varen, har en grunn til å overdrive # Butikker og merker får bare skrive det som er helt objektivt
1 # Én persons erfaring er ikke et bevis for at noe virker for alle # Virket det for vennen din, virker det for deg
2 # «Naturlig» er ikke det samme som trygt eller sunt # Naturlige ting kan ikke være skadelige
2 # Kroppen renser seg selv med lever og nyrer # Du må drikke detoxte for å få ut giftstoffer
3 # Det er forbudt å love at en matvare kurerer sykdom # Alle kan skrive hva de vil om helse på en matpakning
3 # Betalte innlegg skal merkes tydelig med «reklame» eller «annonse» # Det holder å takke for gaven langt nede i teksten
4 # Forsiktige ord som «kan» og «tyder på» er ofte et godt tegn # Den som bruker sikre ord, vet alltid mest
4 # «Supermat» er et reklameord uten faglig definisjon # Supermat er en godkjent gruppe matvarer
5 # En påstand kan være sann og likevel villedende # Når hvert ord er sant, kan ingen bli lurt`,
  K: `1 # Slik sjekker du en påstand. Sett stegene i rekkefølge. # Skriv ned hva som blir påstått|Finn ut hvem som sier det|Let etter beviset|Sammenlign med en uavhengig kilde|Bestem hvor sikker du er # Uten å vite hva som blir påstått, vet du ikke hva du skal lete etter.
3 # Sett kildene etter hvor mye de vanligvis kan si om mat og helse, mest først. # en samlet gjennomgang av mange studier|én stor studie|en liten studie med ti deltakere|en venn som prøvde i en uke # Jo flere som er undersøkt på en ryddig måte, desto mindre betyr tilfeldigheter.
4 # Du har delt noe som viste seg å være feil. Hva er en ryddig måte å rette det på? # Sjekk det du delte, mot en god kilde|Skriv en rettelse som sier hva som er riktig, og hvor du fant det|Legg rettelsen ut samme sted som feilen|Svar dem som spør om den # Å rette seg selv gjør deg mer troverdig, ikke mindre.`,
  Y: `1 # «Virket for meg» er [en anekdote|et bevis|en regel]. Det sier lite om [andre|deg selv]. # Du vet ikke hva som ville skjedd uten.
2 # Skjult reklame er [forbudt|lov når den er kort]. Betalte innlegg skal merkes med ordet [reklame|samarbeid|gave]. # Forbrukertilsynet sier at «reklame» og «annonse» er tydelige nok.
3 # En lovlig helsepåstand er [forsiktig: «bidrar til normal …»|sterk: «kurerer»]. Den må være [godkjent|morsom|kort]. # Listen er felles for hele EØS-området.
4 # Når avsenderen tjener på at du tror påstanden, har hen en [interessekonflikt|dokumentasjon]. Da bør du lete etter en [uavhengig|raskere|kjent] kilde. # Påstanden kan være sann, men du må sjekke den et annet sted.`,
  S: [
    { n: [1, 4], sp: "Er dette et bevis eller et salgstriks?", k: ["Kan være et bevis", "Salgstriks"], t: `0 # en studie du kan slå opp
0 # tall på innholdet i næringstabellen
0 # en gjennomgang av 40 undersøkelser
0 # råd fra helsemyndighetene med kilder
1 # «bare i dag»
1 # et bilde av en hvit legefrakk
1 # «alle snakker om den»
1 # en kjent idrettsutøver på pakka
1 # «hemmelig oppskrift»
1 # sterke farger og hjerter`, hint: "Kan andre kontrollere det?" },
    { n: [2, 5], sp: "Er setningen lov på en matpakning som helsepåstand?", k: ["Forsiktig og godkjent type", "Ikke lov"], t: PAG.map(x => `${x[1] ? 0 : 1} # ${x[0]}`).join("\n"), hint: "Godkjente påstander sier «bidrar til normal …». De lover aldri å kurere noe." }
  ],
  M: [{ n: [1, 5], sp: "Trykk på setningene i innlegget som er **salgstriks** og ikke opplysninger.", l: `0 # Smoothien inneholder banan, spinat og melk.
1 # Alle som bryr seg om kroppen sin, drikker denne. # Den får deg til å føle at noe er galt med deg hvis du lar være.
0 # Det er 9 g sukkerarter per 100 g, mest fra bananen.
1 # Skynd deg, koden min virker bare til midnatt! # Hastverk skal hindre deg i å tenke deg om.
0 # Jeg har fått betalt for dette innlegget (reklame).
1 # Etter tre dager var jeg et nytt menneske. # Det er én persons opplevelse, og den kan ikke kontrolleres.
0 # Den inneholder melk, så den passer ikke ved melkeallergi.
1 # Eksperter er enige om at dette er framtidens mat. # Hvilke eksperter? Uten navn og kilde er det ikke noe bevis.`, hint: "Hvilke setninger kan du kontrollere?" }],
  Q: `1 # Hva er det **første** du bør spørre om når en profil skryter av et pulver? # Får hen betalt for det? # Hvor mange følgere har hen?|Hvilken farge har pulveret?|Smaker det jordbær eller vanilje? # Den som tjener på salget, har en grunn til å overdrive. # Hvem har fordel av at du tror på det?
1 # Hva betyr «supermat»? # Det er et reklameord uten faglig betydning # Maten er godkjent av myndighetene|Maten har alle næringsstoffene du trenger|Maten er alltid økologisk # Ingen enkelt matvare gir alt. Variasjon gjør jobben. # Hvem har funnet på ordet?
1 # «Dette virket for meg!» Hvorfor er det ikke nok? # Andre ting kan ha vært årsaken # Folk lyver alltid på nettet|Setningen er for kort|Bare forskere får ha meninger # Kanskje sov hen også mer den uka. Uten sammenligning vet vi ikke. # Hva mer kan ha endret seg?
1 # Hvordan skal en influenser merke et betalt innlegg? # med «reklame» eller «annonse» # med et hjerte|med «takk for gaven»|det trengs ikke hvis hen liker varen # Merket skal være tydelig og synes med en gang. # Hvilket ord kan ingen misforstå?
2 # En juice reklamerer med «uten tilsatt sukker». Hva er riktig? # Den har likevel mye naturlig sukker # Den er sukkerfri|Den har mindre sukker enn vann|Den er søtet med honning # Appelsinjuice har nesten 10 g sukker per 100 ml, omtrent som brus med fruktsmak. # Er frukt søt av seg selv?
2 # «Detox på tre dager» lover å rense kroppen. Hva er det beste svaret? # Lever og nyrer gjør den jobben hele tiden # Det tar minst en uke|Det virker bare med grønn te|Det må gjøres hver måned # Det finnes ikke gode tegn på at slike kurer renser noe. Vanlig mat og vann er nok. # Hvilke organer renser blodet?
2 # Hva er lurt når to nettsider sier helt ulike ting om melk? # se hvem som står bak, og hvilke kilder de bruker # velge den som er lengst|velge den som kom først i søket|velge den du liker best # Rekkefølgen i søket sier ikke noe om hva som er riktig. # Hvordan vet du hvem som har undersøkt saken?
2 # «90 % mindre sukker» står det på en pakke. Hva mangler? # mindre enn hva # hvor mange biter det er|navnet på butikken|fargen på sukkeret # Kanskje sammenligner de med rent godteri. Prosent må alltid være av noe. # 90 % av hva?
3 # Et firma skriver: «Test viser at 95 % ble mer opplagt.» Hva bør du spørre om? # Hvor mange var med, og fantes det en gruppe til å sammenligne med? # Hvor lenge har firmaet eksistert, og hvor ligger kontoret?|Hvorfor ble ikke alle 100 % mer opplagt av varen?|Hvilken dag i uka ble testen gjort, og hvem ryddet etterpå? # 95 % av 20 utvalgte kunder betyr lite. Uten sammenligning kan alt annet være årsaken. # Hva trenger du å vite om dem som ble spurt?
3 # Hvorfor er «gir deg energi» en lur setning på en brus? # Den er sann på én måte, men høres ut som noe annet # Den er alltid forbudt|Energi betyr at brusen har vitaminer|Brus kan ikke gi energi # Sukker gir energi i form av kilojoule. Det er ikke det samme som å bli våken og uthvilt. # Hva betyr energi i en næringstabell?
3 # Hvilken av setningene er en **mening** og ikke en påstand som kan sjekkes? # Havregrøt er den koseligste frokosten # Havregryn inneholder fiber|Havregrøt kokes med vann eller melk|Havre vokser i Norge # «Koseligst» kan ikke måles. De andre kan slås opp. # Hvilket ord kan ingen måle?
3 # Glutenfrie kjeks blir solgt som «lettere for magen». Hvem trenger dem? # den som har cøliaki eller reagerer på hvete # alle som vil være sunne|alle som trener mye|ingen, for gluten finnes ikke # For andre er glutenfritt ikke sunnere. Slike varer har ofte mindre fiber og er dyrere. # Hvem blir syk av gluten?
4 # «Studien viser at sjokolade er bra for hjertet», skriver et sjokolademerke. Hva er mest sannsynlig utelatt? # at stoffene ble gitt i en form uten mye sukker og fett # at hjertet ikke er en muskel|at sjokolade er laget av kakao|at studien ble gjort av mennesker # Noen studier bruker kakaostoffer, ikke vanlig sjokolade. Sukkeret og fettet følger med når du spiser plata. # Er det samme vare i studien som i butikken?
4 # Hvordan kan en påstand være sann og likevel lure deg? # Den kan utelate noe viktig # Sanne setninger kan ikke lure noen|Den kan være skrevet på engelsk|Den kan stå på baksiden # «Inneholder ekte bær» kan bety 1 %. Sjekk prosenten i ingredienslisten. # Hva står det ikke noe om?
4 # Du finner fem artikler som støtter det du mener, og stopper der. Hva heter fellen? # bekreftelsesfellen # placeboeffekten|kildekritikk|markedsføring # Søk også etter ord som «kritikk» og «feil», så ser du begge sider. # Hva lette du etter?
4 # Et kosttilskudd hevder å «støtte kroppens egen balanse». Hva er problemet med setningen? # Den er så vag at den ikke kan testes # Den er for presis|Den inneholder for mange tall|Kroppen har ingen balanse # Spør: Hva ville vist at påstanden er feil? Finnes det ikke noe svar, sier setningen ingenting. # Kan noen måle om det stemmer?
5 # Skriv om «Bær gjør deg frisk!» til noe du kan stå inne for. Hvilken setning er best? # «Bær inneholder vitamin C, som bidrar til normalt immunforsvar.» # «Bær gjør de aller fleste friske.»|«Forskere elsker bær.»|«Bær er naturens egen medisin mot alt.» # Den sier hva bæret inneholder, og hva stoffet er dokumentert å gjøre. # Hvilken setning lover ikke for mye?
5 # En lege reklamerer for sitt eget vitaminmerke. Hvordan veier du det? # Fagkunnskap teller, men hen tjener også på salget # En lege kan aldri ta feil|Leger har ikke lov til å mene noe om vitaminer|Titler betyr ingenting, så hen må lyve # Hold to ting i hodet på en gang, og sjekk påstanden hos en uavhengig kilde. # Hvilke to roller har personen?
5 # Et foreldreforum hevder at sukker gjør barn hyperaktive. Forskningen har ikke vist det klart. Hvorfor kan mange likevel oppleve det? # Barn får ofte søtsaker når det er fest og mye som skjer # Forskere spiser for lite sukker til å forstå det|Sukker virker bare når foreldre ser på|Opplevelser er alltid riktigere enn målinger # Bursdager gir både kake og høyt tempo. Da er det lett å gi kaka skylda. # Hva annet er til stede når barn får mye sukker?
5 # Hvilken overskrift er mest ærlig når en studie på 40 mus fant litt lavere blodsukker? # «Tidlig studie på mus: Stoffet må undersøkes videre» # «Dette stoffet stopper diabetes»|«Forskere sjokkert over funn»|«Spis dette i kveld!» # Det er langt fra mus til mennesker, og 40 er få. # Hva kan en liten dyrestudie fortelle?`,
  X: [
    [1.8, 1, 5, (r, n) => { const l = r.trekk(PAT, 4), x = l[0]; if (n < 4 || r.sjanse(.4)) return { type: "valg", sp: `{lilla:${x[0]}}\n\nHvilket triks blir brukt?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `Trikset er **${x[1]}**. ${x[2]}`, hint: "Hva prøver setningen å få deg til å føle eller tro?" }; if (r.sjanse(.5)) return { type: "par", sp: "Hvilket triks hører til hver påstand?", par: l.map(y => [y[0], y[1]]), losning: l.map(y => `${y[0]} Trikset er **${y[1]}**.`).join("\n") }; return { type: "valg", sp: `{lilla:${x[0]}}\n\nHva er det beste motargumentet?`, svar: x[2], feil: l.slice(1).map(y => y[2]), losning: `${x[2]} Trikset er **${x[1]}**.`, hint: "Hva er det påstanden bygger på?" }; }],
    [1.6, 1, 4, (r, n) => { const ant = n < 3 ? 1 : 2, t = r.trekk(TRI, ant + 3), pa = t.slice(0, ant), [vare, merke, slag] = r.av([["brus", "Sprutt", "Smaken av sommer"], ["yoghurt", "Kremla", "En skje med lykke"], ["chips", "Knasker", "Knas deg glad"], ["frokost", "Morgenro", "Start dagen med et smil"], ["juice", "Solstråle", "Rett fra naturen til deg"], ["is", "Iskrystall", "Fredag hele uka"], ["burger", "Brann", "Stor smak, liten pris"]]), nei = t.slice(ant).filter(x => !(slag.includes("naturen") && x[0] === "sunn") && !(x[0] === "glede" && /lykke|glad|smil/.test(slag))), fig = F.reklame({ slagord: slag, vare, merke, slag: r.av(["plakat", "post"]), triks: pa.map(x => x[0]), pris: 29 }); return ant === 1 ? { type: "valg", sp: "Hvilket triks er brukt i denne tenkte annonsen?", fig, svar: pa[0][1], feil: nei.map(x => x[1]), losning: `${pa[0][1]}. Trikset gir deg ingen opplysning om selve varen.`, hint: "Se på alt som er lagt til rundt varen." } : { type: "flervalg", sp: "Hvilke to triks er brukt i denne tenkte annonsen?", fig, riktige: pa.map(x => x[1]), feil: nei.map(x => x[1]), losning: `${pa.map(x => x[1]).join(". ")}. Slike triks sier ingenting om hva varen inneholder.`, hint: "Se på alt som er lagt til rundt varen." }; }],
    [1.2, 3, 5, (r, n) => { const [t, v] = r.av([["ekte blåbær", "Smoothien «Skogsbær»"], ["fullkorn", "Kjeksen «Grovis»"], ["honning", "Frokostblandingen «Biebris»"], ["olivenolje", "Majonesen «Oliva»"], ["tomat", "Chipsen «Soltomat»"]]), p = r.av([1, 2, 3, 4, 5]), m = r.av([200, 250, 300, 400, 500, 750]), s = m * p / 100; return rt({ sp: `${v} reklamerer med «**med ${t}!**». På baksiden står det at innholdet er **${p} % ${t}**. Pakka er på **${m} g**.\n\nHvor mange gram ${t} er det i pakka?`, svar: s, enhet: "g", l: [[`\\frac{${p}}{100}\\cdot${m}=${tall(s)}`, `gram ${t}`]], etter: `Påstanden er sann, men ${tall(m - s)} g er noe annet.`, hint: "Finn prosenten av hele vekten." }); }]
  ],
});

}
