/* Skolen: mat og helse, 8. trinn, del 2: kvalitet, næring, kostråd, kilder, landbruk og havet. Formatet står i OPPSKRIFT.md, og planen i plan/mathelse-8.js. */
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

/* ============================== 7. KVALITET ============================== */
const EGGS = [["ligger flatt på bunnen", "Det er ferskt"], ["står på høykant på bunnen", "Det er noen uker gammelt, men trolig fint"], ["flyter i overflaten", "Det er gammelt. Knekk det i en kopp og lukt"]];
const eggQ = (r, n) => { const i = r.hel(0, 2), [s, sv] = EGGS[i]; return { type: "valg", sp: `Du legger et rått egg i et glass vann. Det **${s}**. Hva forteller det?`, fig: F.mat("egg", { b: 100 }), svar: sv, feil: [...EGGS.filter((_, j) => j !== i).map(x => x[1]), "Det er allerede kokt"], losning: `**${sv}.** Skallet slipper ut fuktighet, så luftrommet i egget blir større med tiden. Derfor flyter gamle egg.`, hint: "Hva skjer med luftrommet inni egget når tiden går?" }; };
const prisQ = (r, n) => {
  const V = [["Tomater", "tomat"], ["Gulrøtter", "gulrot"], ["Laksefilet", "laks"], ["Hvitost", "hvitost"], ["Havregryn", "havregryn"], ["Epler", "eple"], ["Røde linser", "linser"], ["Kyllingfilet", "kyllingfilet"]], [navn, m] = r.av(V), dyr = /Laks|ost|Kylling/.test(navn), kgp = () => r.hel(dyr ? 8 : 2, dyr ? 24 : 7) * 10, W = [[250, "250 g"], [400, "400 g"], [500, "500 g"], [750, "750 g"], [800, "800 g"], [1500, "1,5 kg"], [2000, "2 kg"]];
  const [g, gt] = r.av(W), p = kgp(), pris = p * g / 1000;
  if (n < 4 && r.sjanse(.6)) return { type: "tall", sp: `**${navn}** koster ${kr(pris)} for ${gt}. Hva er prisen **per kilo**?`, fig: F.mat(m, { b: 100 }), svar: p, enhet: "kr", losning: `${gt} er ${tall(g / 1000)} kg. ${tall(pris)} : ${tall(g / 1000)} = **${tall(p)} kr per kg**. Kiloprisen gjør at du kan sammenligne pakker av ulik størrelse.`, hint: g === 250 || g === 500 ? `Hvor mange pakker på ${gt} må til for å få én kilo?` : g < 1000 ? "Finn prisen for 100 gram først, og gang med 10." : "Del prisen på antall kilo." };
  const [g2, gt2] = r.av(W.filter(x => x[0] !== g)), p2 = r.av([p - 10, p + 10, p + 20].filter(x => x > 0)), pr2 = p2 * g2 / 1000, A = `${gt} for ${kr(pris)}`, B = `${gt2} for ${kr(pr2)}`;
  return { type: "valg", sp: `**${navn}** selges i to pakker av samme kvalitet. Hvilken har lavest **kilopris**?`, fig: F.mat(m, { b: 100 }), svar: p < p2 ? A : B, feil: [p < p2 ? B : A, "Kiloprisen er lik"], losning: `${A}: ${tall(p)} kr per kg.\n${B}: ${tall(p2)} kr per kg.\nLavest kilopris er bare et kupp hvis du får brukt opp maten.`, hint: "Regn ut hva én kilo koster i hver pakke." };
};
const DATO = R(`yoghurt naturell, uåpnet og kald # best før # 4 # Se, lukt og smak. Er den fin, kan du spise den # yoghurt
rå kjøttdeig # siste forbruksdag # 2 # Kast den. Datoen handler om trygghet # kjottdeig
rå kyllingfilet # siste forbruksdag # 1 # Kast den. Datoen handler om trygghet # kyllingfilet
havregryn i tett pose # best før # 60 # Se, lukt og smak. Er de fine, kan du spise dem # havregryn
egg fra kjøleskapet # best før # 7 # Test dem i vann, og knekk dem i en kopp og lukt # egg
en hel, hard ost uten mugg # best før # 14 # Se, lukt og smak. Er den fin, kan du spise den # hvitost
fersk laksefilet # siste forbruksdag # 2 # Kast den. Datoen handler om trygghet # laks
knekkebrød i lukket pakke # best før # 90 # Se, lukt og smak. Er de fine, kan du spise dem # knekkebrod
melk, uåpnet og kald # best før # 3 # Se, lukt og smak. Er den fin, kan du bruke den # melk`).map(([v, m, d, s, f]) => ({ v, m, d: +d, s, f }));
const datoQ = (r, n) => { const x = r.av(DATO), d = r.hel(Math.max(1, Math.round(x.d * .5)), x.d), sis = x.m === "siste forbruksdag"; return { type: "valg", sp: `Du finner **${x.v}**. På pakka står det «${x.m}», og datoen gikk ut for **${d} ${d === 1 ? "dag" : "dager"}** siden. Hva er riktig?`, fig: F.mat(x.f, { b: 100 }), svar: x.s, feil: sis ? ["Se, lukt og smak. Er den fin, kan du spise den", "Kok den i ti minutter, så er den trygg", "Spis den i dag, men ikke i morgen"] : ["Kast det. Datoen handler om trygghet", "Kok det i ti minutter, så er det trygt", "Lever det tilbake i butikken"], losning: sis ? "«Siste forbruksdag» står på mat som fort blir farlig. Bakteriene kan du verken se, lukte eller smake. Frys maten **før** datoen hvis du ikke rekker å bruke den." : "«Best før» sier noe om kvaliteten. Uåpnet og riktig lagret mat er ofte god lenge etterpå. Bruk sansene.", hint: "Hvilken av datoene handler om trygghet, og hvilken om kvalitet?" }; };
lag({
  id: "mh8-kvalitet", kap: "Smak og kvalitet", navn: "Vurdere råvarer", ikon: "🔎", om: "Se, lukt, kjenn og smak deg fram til gode råvarer.",
  forklar: () => [
    { t: "To tomater ligger i disken til samme pris. Den ene er knallrød, hard og lukter ingenting. Den andre er litt mørkere, gir så vidt etter og lukter tomatplante. Hvilken velger du til salaten?\n\nDen andre vil nesten alltid smake mer. **Kvalitet** er noe du kan lære deg å kjenne igjen.", f: F.mat("tomat", { b: 130 }) },
    { t: "Bruk sansene i fast rekkefølge. **Se** på farge og overflate. **Kjenn** på fasthet og vekt. **Lukt** ved stilken eller snittet. **Lytt**: En fersk gulrot knekker. **Smak** til slutt, når det er trygt. Trykk på sansene.", f: F.bilde("sansene", { utforsk: true }) },
    { t: "Tegnene er ulike fra råvare til råvare.", f: F.tabell([["Råvare", "God", "Dårlig"], ["Hel fisk", "blanke øyne, røde gjeller, lukter hav", "matte øyne, brune gjeller, sterk lukt"], ["Fiskefilet", "blank og fast", "sprekker, ligger i væske"], ["Bladgrønt", "sprøtt, friskt snitt", "slapt, brune kanter"], ["Gulrot", "hard og tung", "myk og bøyelig"], ["Kjøtt", "fast, lite væske i pakka", "slimete, sur lukt"]]) },
    { t: "Egg har en egen test. Trykk på glassene. Skallet er fullt av bitte små porer. Vann damper ut og luft kommer inn, og derfor flyter gamle egg.", f: F.bilde("eggtest", { utforsk: true }) },
    { t: "Frukt og grønnsaker lever etter at de er plukket. Bananer, avokado, pærer og tomater **modnes** videre og blir mykere. I bananer og pærer blir stivelse til sukker. Bananer gir også fra seg gassen *etylen*, som får frukt ved siden av til å modnes fortere.\n\nJordbær og druer modnes nesten ikke etter plukking. De må være gode når du kjøper dem.", f: rad([[F.mat("banan"), "modnes hjemme"], [F.mat("avokado"), "modnes hjemme"], [F.mat("jordbaer"), "må være modne"]], 105) },
    { t: "Riktig lagring bevarer kvaliteten. Poteter vil ha det **mørkt og kjølig**, ellers blir de grønne og spirer. Tomater mister aroma i kjøleskapet. Brød blir raskest tørt i kjøleskapet, men holder seg fint i fryseren." },
    { t: "**Pen er ikke det samme som god.** En skjev gulrot smaker som en rett. En myk tomat er dårlig i salaten, men perfekt i saus, for den har mer sødme og smak.\n\n**Dyr er heller ikke det samme som god.** Se på kiloprisen, og spør hva du skal bruke varen til.", f: F.prislapp({ navn: "Tomater, klasse 2", pris: 24.9, mengde: "1 kg", enhetspris: "24,90 kr per kg" }) },
    { t: "Her er retten for tomater som er for myke til salaten. Ovnen gjør dem søtere, fordi vann damper bort og overflaten blir brun.", f: F.oppskrift({ tittel: "Ovnsbakt tomatsuppe", porsjoner: 4, tid: "1 time", ovn: "210 grader", bilde: F.rett("suppe"), ting: [[1.2, "kg", "modne tomater"], [2, "", "løk"], [4, "", "fedd hvitløk"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [3, "dl", "vann"], [1, "ts", "tørket basilikum"]], utstyr: ["langpanne", "gryte", "stavmikser"], steg: ["Sett ovnen på 210 grader. Skjær bort bløte flekker, og kast tomater med mugg.", "Del tomatene i to og løken i båter. La hvitløken ha skallet på.", "Legg alt i langpanna. Drypp på olje, og dryss på salt.", "Bak i 40 minutter, til kantene er mørke.", "Press hvitløken ut av skallet. Ha alt i en gryte med vann og basilikum.", "Kok opp, ta gryta av plata og kjør glatt med stavmikser. Smak til."], tips: "Server med kokt egg eller bønner og grovt brød, så blir det en hel middag." }) },
    { t: "**Gjør dette på kjøkkenet:** Kjøp tre eplesorter. Skrell dem, skjær dem i biter og merk skålene 1, 2 og 3. La noen smake uten å vite hvilken sort det er, og gi poeng fra 1 til 6 for **lukt, konsistens og smak**. Se på de hele eplene til slutt. Var det peneste eller dyreste eplet også det beste?" }
  ],
  V: { Q: 3.4, S: 1.8, I: 1 }, X: [[1, 1, 3, eggQ], [1.8, 2, 5, prisQ], [1.6, 1, 5, datoQ]],
  I: [{ b: "eggtest", n: [2, 4], sp: "Hva viser spørsmålstegnet?", d: `2 # fersk # et ferskt egg # Det ligger flatt på bunnen.
2 # eldre # et egg som er noen uker # Det reiser seg, men er fortsatt på bunnen.
2 # gammelt # et gammelt egg # Det har så mye luft at det flyter.
3 # luft # luftrommet i egget # Det vokser når vann damper ut gjennom skallet.` }],
  S: [{ n: [1, 4], sp: "Er dette et tegn på fersk fisk eller på gammel fisk?", k: ["Fersk", "Gammel"], hint: "Tenk på glans, farge, fasthet og lukt.", t: `0 # blanke, klare øyne
0 # røde gjeller
0 # fast kjøtt som spretter tilbake
0 # lukter svakt av hav og tang
0 # skinnende skinn
0 # klart slim på skinnet # Litt klart slim er normalt på en helt fersk fisk.
1 # matte, innsunkne øyne
1 # brune eller grå gjeller
1 # merke etter fingeren som blir stående
1 # skarp, vond fiskelukt
1 # filet som ligger i mye væske
1 # tørre, gule kanter på fileten` }, { n: [1, 5], sp: "Hvor holder råvaren seg best?", k: ["Kjøleskapet", "På benken", "Mørkt og kjølig, i bod"], hint: "Tenk på om råvaren skal modnes, og om den tåler kulde og lys.", t: `0 # melk
0 # gulrøtter
0 # fersk fisk
0 # brokkoli
0 # salat
1 # bananer # Skallet på bananer blir svart i kjøleskapet.
1 # hard avokado # Den modnes på benken. Når den er myk, flytter du den til kjøleskapet.
1 # tomater # Tomater mister aroma når de ligger kaldt lenge.
1 # brødet du spiser av i dag
2 # poteter # I lys blir poteter grønne og danner giftstoffet solanin.
2 # løk
2 # kålrot til vinteren` }, { n: [3, 5], sp: "Kan råvaren brukes til noe godt, eller må den kastes?", k: ["Bruk den", "Kast den"], hint: "Er det kvaliteten eller tryggheten som er blitt dårligere?", t: `0 # bananer med brune prikker # Perfekte til bananbrød eller smoothie.
0 # myke tomater uten mugg
0 # litt slapp gulrot # Legg den i iskaldt vann en time, så blir den sprøere.
0 # tørt brød uten mugg
0 # en skjev agurk
0 # hard ost der en liten muggflekk er skåret bort med god margin # På hard ost holder det å skjære bort to–tre centimeter rundt.
1 # mugne bringebær
1 # brød med en muggflekk # Muggen vokser usynlig videre inni brødet.
1 # kylling med slimete overflate
1 # yoghurt med mugg
1 # hermetikkboks som buler # Buler kan bety at bakterier lager gass inni.
1 # helt grønne poteter` }],
  B: `1 # råvare # mat før den er tilberedt
1 # konsistens # hvordan maten kjennes i munnen eller hånden
1 # best før # dato som sier noe om kvaliteten
1 # siste forbruksdag # dato som sier noe om tryggheten
2 # modning # frukt blir mykere og søtere
2 # enhetspris # prisen per kilo eller liter
3 # mørning # kjøtt blir mørere av å henge kaldt en tid
3 # marmorering # tynne striper av fett inne i kjøttet
4 # etylen # gass fra frukt som får annen frukt til å modnes
4 # solanin # giftstoff i grønne poteter
4 # blindtest # smaking uten å vite hvilken vare det er`,
  K: `1 # Sett bananene i rekkefølge fra umoden til overmoden. # helt grønn|gul med grønne tupper|helt gul|gul med brune prikker|nesten svart # Stivelsen blir til sukker underveis. Derfor smaker den brune mest søtt.
2 # Du skal kjøpe fisk. Bruk sansene i den rekkefølgen du har lært. # se på farge og glans|kjenn om kjøttet er fast|lukt forsiktig|bestem deg og betal|hold fisken kald på veien hjem # Øynene først, så fingrene, så nesa. Til slutt gjelder det å holde fisken kald.
3 # Du skal ha en rettferdig test av tre typer yoghurt. # hell yoghurten i like skåler|merk skålene med nummer|la smakerne prøve i ulik rekkefølge|la alle notere poeng uten å snakke sammen|avslør hva som var hva # Når ingen vet merke og pris, er det smaken som avgjør.
4 # Hva skjer når en potet ligger i lys? # poteten blir liggende på benken i flere dager|skallet danner klorofyll og solanin|du ser at poteten er blitt grønn|du skjærer bort det grønne, eller kaster den # Grønnfargen er ufarlig i seg selv, men den forteller at det også er dannet solanin.`,
  Y: `1 # «Best før» handler om [kvaliteten|tryggheten]. «Siste forbruksdag» handler om [tryggheten|kvaliteten].
2 # Et gammelt egg [flyter|synker], fordi [luftrommet|plommen] er blitt større.
3 # Ligger bananene ved siden av avokadoen, modnes avokadoen [fortere|saktere]. Det kommer av gassen [etylen|oksygen].
4 # En potet som er grønn, har fått for mye [lys|kulde]. Da kan den ha giftstoffet [solanin|gluten].
5 # Når kjøtt mørner, bryter [enzymer|bakterier] ned proteiner i kjøttet. Derfor blir det [mørere|seigere].`,
  P: `1 # En skjev gulrot kan smake like godt som en rett # En skjev gulrot er av dårlig kvalitet
1 # Fersk fisk lukter lite og friskt # Fersk fisk lukter alltid sterkt av fisk
2 # Mat med «best før» kan ofte spises etter datoen # Mat med «best før» blir farlig dagen etter
2 # Du kan ikke lukte deg fram til om rå kylling er trygg # Lukter kyllingen godt, er den trygg uansett dato
3 # Brune bananer er søtere enn gule # Brune bananer er råtne
3 # Den dyreste varen er ikke alltid den beste # Pris er det sikreste tegnet på kvalitet
4 # Brød med en muggflekk må kastes # Det holder å skjære bort muggen på brødet
4 # Kjøtt kan bli mørkere inni pakka uten å være dårlig # Mørkt kjøtt er alltid bedervet
5 # Noen frukter blir søtere etter at de er plukket # Frukt forandrer seg ikke etter at den er plukket`,
  Q: `1 # Hva kjennetegner en fersk gulrot? # Den er hard og knekker # Den er myk og kan bøyes|Den lukter sterkt|Den er lett som en fjær # Når gulroten mister vann, blir den slapp. # # m:gulrot
1 # Hvilken sans bruker du når du trykker på en avokado? # Følelsen # Hørselen|Smaken|Lukten # Gir den så vidt etter, er den klar. Trykk forsiktig, så den ikke får merker. # # m:avokado
1 # Hvor bør brødet **ikke** ligge hvis det skal holde seg mykt? # I kjøleskapet # I brødboksen|I fryseren|I en pose på benken # I kjøleskapet blir stivelsen fort stiv, og brødet virker tørt. # # m:grovbrod
1 # Hva er en **råvare**? # Mat som ikke er tilberedt # Mat som er farlig å spise|Mat uten smak|En ferdig middag # Potet, fisk, egg og mel er råvarer.
2 # Hvorfor er tomater i sesong ofte best? # De har fått modnes med mye lys # De er tilsatt mer sukker før salg|De er plukket grønne og lagret lenge|De har mindre vann enn andre tomater # Sol og moden høsting gir mer sukker og aroma. # # m:tomat
2 # Hvilke tegn viser at salaten er frisk? # sprø blader|lyst snitt på stilken # brune kanter|væske i posen # Bladene mister vann og blir slappe med tiden. # # m:salat
2 # Du skal lage bananbrød. Hvilke bananer velger du? # Brune og myke # Grønne og harde|Helt gule og faste|Frosne og umodne # De modneste er søtest og lettest å mose. Da trenger du mindre sukker. # # m:banan
2 # Hva er **enhetsprisen** på hyllelappen? # Prisen per kilo, liter eller stykk # Prisen du betaler hvis du kjøper to|Prisen varen hadde før tilbudet|Prisen butikken selv har betalt # Den gjør det mulig å sammenligne pakker av ulik størrelse.
3 # Kjøttdeigen er rød utenpå, men brun inni. Datoen er god, og den lukter friskt. Hva er mest sannsynlig? # Midten har fått for lite oksygen til å bli rød # Den har gått ut på dato innenfra og bør kastes|Den er stekt litt på fabrikken før pakking|Den er blandet med eldre kjøtt i midten # Fargestoffet i kjøtt blir rødt i kontakt med oksygen. Bruk dato, lukt og overflate når du vurderer. # # m:kjottdeig
3 # Hvorfor er noen biffer full av tynne, hvite striper? # Det er fett, som gir saft og smak # Det er sener som må skjæres bort|Det er salt fra slakteriet|Det er tegn på sykdom # Det kalles marmorering. Fettet smelter når biffen stekes. # # m:biff
3 # Hvorfor henger storfekjøtt til mørning? # Enzymer gjør det mørere # Det blir saltere|Bakteriene dør av kulde|Fettet blir til protein # Kjøttet henger kaldt og kontrollert, ofte i flere uker.
3 # Butikken selger «reddede» epler med merker i skallet til halv pris. Hva passer de til? # Eplekake og eplemos # Ingenting, de er farlige|Bare til dyrefôr|Bare til pynt # Støt gir brune flekker, men resten av eplet er like godt. Epler med mugg kastes. # # m:eple
3 # Hvorfor er det lurt å spørre i fiskedisken når fisken kom inn? # Ferskhet teller mye for smaken # Prisen er alltid lavere da|Fisk blir bedre etter en uke|De har ikke lov til å svare # Fisk er best de første dagene. I disken ligger den på is. # # s:fiskedisk
4 # Du skal lage rå tomatsalat i dag og tomatsaus i morgen. Hvordan velger du? # Faste tomater i salaten og de mykeste i sausen # Myke i salaten og harde i sausen|De dyreste til begge|De minste til begge # Kvalitet handler også om hva råvaren skal brukes til. # # m:tomat
4 # Hvorfor legger noen en banan i en pose sammen med harde pærer? # Etylen fra bananen får pærene til å modnes # Bananen suger ut syren|Pærene beskytter bananen mot lys|Posen gir pærene mer sukker # Posen holder på gassen, så det går fortere. # # m:banan+m:paere
4 # Frossen fisk kan ha like god kvalitet som fersk. Hvorfor? # Den kan være frosset få timer etter fangst # Frysing gjør at fisken får mer omega-3|Fisken blir ferskere mens den er frossen|Frosne varer kontrolleres bedre enn ferske # «Fersk» fisk kan ha ligget i mange dager. Tin den langsomt i kjøleskapet. # # m:torsk
4 # Hva er en god grunn til å skjule merket når dere tester sjokolade eller juice? # Forventningene våre påvirker hva vi kjenner # Merket på pakka kan gi smak til innholdet|Det er ulovlig å vise fram merker i en test|Da blir det lettere å velge den dyreste # Mange synes det samme produktet er bedre når de tror det er dyrt.
5 # To pakker jordbær: A er norske i juli til 45 kr for 400 g. B er importert i januar til 40 kr for 400 g. Hva kan du **si sikkert** ut fra dette? # B har lavest kilopris # A smaker alltid best|B er av dårligere kvalitet|A er mer miljøvennlig # Smak må du kjenne etter, og miljø krever mer kunnskap. Det eneste tallene viser, er prisen. # # m:jordbaer
5 # En kokk sier: «Den beste råvaren er den som passer til retten.» Hvilket eksempel viser det best? # Gammelt brød gir bedre arme riddere enn ferskt # Fersk fisk er bedre enn råtten fisk|Dyr ost er bedre enn billig ost|Epler er sunnere enn kake # Litt tørt brød suger opp mer eggerøre uten å falle fra hverandre. # # m:loff
5 # Hvorfor er det riktig å bruke sansene på «best før», men ikke på «siste forbruksdag»? # Bakterier som gjør deg syk, merkes ofte ikke # «Siste forbruksdag» er bare et råd til butikken|Sansene virker bare på tørre varer|«Best før» står på mat uten lukt # «Siste forbruksdag» brukes på lettbedervelige varer, som rå kylling og kjøttdeig.
5 # Du får 2 kg jordbær som må brukes i dag. Hva tar best vare på kvaliteten? # Spise noen og fryse resten på et brett # La alle stå i kjøleskapet i en uke|Skylle dem og la dem ligge i vann|Sette dem i sola # Frys dem hver for seg på et brett først, så klistrer de seg ikke sammen. # # m:jordbaer`,
  rask: `Potet lagres? # mørkt # i sola|i vann|varmt
Egg som flyter? # gammelt # ferskt|kokt|frossent
Best før gjelder? # kvalitet # trygghet|pris|vekt
Siste forbruksdag? # trygghet # smak|pris|utseende
Fersk fisk har? # blanke øyne # matte øyne|grå gjeller|tørr hud
Grønn potet har? # solanin # gluten|umami|laktose
Gass fra banan? # etylen # metan|helium|damp
Søtest banan? # den brune # den grønne|den gule|den harde
Pris per kilo? # enhetspris # førpris|kupong|rabatt
Mugg på brød? # kast alt # skjær bort|stek det|frys det
Mugg på hard ost? # skjær bort # kast alt|smelt den|frys den`
});

/* ============================== 8. ENERGIGIVENDE NÆRINGSSTOFFER ============================== */
// Tall per 100 g fra Matvaretabellen 2026: navn, figur, fett, mettet, karbohydrat, sukkerarter, fiber, protein
const NT = [["havregryn", "havregryn", 6.7, 1, 57.2, 1, 12, 14.1], ["kikerter, hermetiske", "kikerter", 2.3, .3, 8.2, 0, 8, 6.2], ["laks", "laks", 15.9, 2.3, 0, 0, 0, 19.9], ["torsk", "torsk", 1, .1, 0, 0, 0, 17.4], ["egg", "egg", 10.7, 3, .3, .3, 0, 13], ["lettmelk", "melk", .5, .3, 4.5, 4.5, 0, 3.6], ["banan", "banan", .2, .1, 19.7, 15.4, 2, 1.1], ["mandler", "mandel", 52.1, 4.1, 6.6, 6.6, 11, 21.2], ["valnøtter", "valnott", 66.5, 4.7, 2.8, 2.6, 7, 14.1], ["avokado", "avokado", 19.6, 3.4, .4, .4, 3, 1.8], ["ekstra grovt brød", "grovbrod", 4.8, .7, 33.7, 1.2, 8, 12], ["halvgrovt brød", "loff", 1.5, .2, 45.5, .3, 4, 7.1], ["brokkoli", "brokkoli", 0, 0, 2.2, 2.2, 3, 2.9], ["gulrot", "gulrot", 0, 0, 5.3, 5.3, 2, 0], ["smør", "smor", 82, 52, .5, .5, 0, 1], ["melkesjokolade", "sjokolade", 32.3, 19.9, 53.1, 52.4, 3, 8.1], ["røde linser, tørre", "linser", 2.2, .4, 31.9, 2.1, 19, 22.5], ["yoghurt naturell", "yoghurt", 3.4, 2.2, 5.6, 5.6, 0, 4]];
const STOFF = [["fett", 2], ["mettet fett", 3], ["karbohydrat", 4], ["sukkerarter", 5], ["fiber", 6], ["protein", 7]];
const naerQ = (r, n) => {
  for (let i = 0; i < 60; i++) {
    const [st, k] = r.av(n < 3 ? STOFF.filter(x => [2, 4, 6, 7].includes(x[1])) : STOFF), l = r.trekk(NT, 4).sort((a, b) => b[k] - a[k]); if (l[0][k] - l[1][k] < 1.5 || (n < 3 && l[0][k] < l[1][k] * 1.6)) continue;
    if (n > 2 && r.sjanse(.45)) { const x = l[0], g = r.av([20, 30, 40, 50, 150, 200]), sv = runde(x[k] * g / 100, 1); return { type: "tall", sp: `Tabellen viser gram per 100 g. Hvor mange gram **${st}** er det i **${g} g ${x[0].split(",")[0]}**? Rund av til én desimal.`, fig: F.tabell([["Per 100 g", stor1(st)], ...r.bland(l).map(y => [stor1(y[0]), `${tall(y[k])} g`])]), svar: sv, tol: .06, enhet: "g", losning: `${tall(x[k])} g per 100 g. ${g} g er ${tall(g / 100)} ganger så mye: ${tall(x[k])} · ${tall(g / 100)} = **${tall(sv)} g**.`, hint: `Hvor stor del av 100 g er ${g} g?` }; }
    return { type: "valg", sp: `Hvilken matvare har mest **${st}** per 100 g?`, fig: n > 2 ? F.tabell([["Per 100 g", "Fett", "Karbo- hydrat", "Protein"], ...r.bland(l).map(y => [stor1(y[0].split(",")[0]), tall(y[2]), tall(y[4]), tall(y[7])])].map((x, i) => k === 2 || k === 4 || k === 7 ? x : i ? [x[0], tall((l.find(y => stor1(y[0].split(",")[0]) === x[0]) || [])[k])] : [x[0], stor1(st)])) : rad(r.bland(l).map(y => [F.mat(y[1])]), 78), svar: stor1(l[0][0]), feil: l.slice(1).map(y => stor1(y[0])), losning: `**${stor1(l[0][0])}** har ${tall(l[0][k])} g ${st} per 100 g. ${l.slice(1).map(y => `${stor1(y[0])}: ${tall(y[k])} g`).join(". ")}.`, hint: n > 2 ? "Les nedover i kolonnen." : "Hvilke av dem kommer fra dyr, fra korn, eller fra noe fett og oljete?" };
  }
};
const jouleQ = (r, n) => {
  const S = [["fett", 37], ["karbohydrat", 17], ["protein", 17], ["fiber", 8]], [s, k] = r.av(S), g = r.hel(2, 9) * (n < 5 ? 1 : 2);
  if (r.sjanse(.6)) return { type: "tall", sp: `Ett gram **${s}** gir ${k} kJ. Hvor mye energi gir **${g} gram**?`, svar: g * k, enhet: "kJ", losning: `${g} · ${k} = **${g * k} kJ**. Energi måles i kilojoule (kJ). På pakker står det ofte kalorier (kcal) i tillegg.`, hint: `Gang ${k} med ${g}.` };
  const a = r.hel(2, 6), b = r.hel(5, 20), c = r.hel(2, 8); return { type: "tall", sp: `En skive brød med pålegg har **${a} g fett**, **${b} g karbohydrat** og **${c} g protein**. Fett gir 37 kJ per gram, og de to andre gir 17 kJ. Hvor mye energi er det til sammen?`, svar: a * 37 + (b + c) * 17, enhet: "kJ", losning: `Fett: ${a} · 37 = ${a * 37}. Karbohydrat: ${b} · 17 = ${b * 17}. Protein: ${c} · 17 = ${c * 17}. Til sammen **${tall(a * 37 + (b + c) * 17)} kJ**.`, hint: "Regn ut hvert stoff for seg først." };
};
const blodSim = (r, n) => { const v = SIM.blodsukkermat.verdi({ mat: "grovt", fiber: "ja" }).topp, w = SIM.blodsukkermat.verdi({ mat: "drikke", fiber: "nei" }).topp; return r.sjanse(.5) ? { type: "sim", sp: "Still inn måltidet som gir den **laveste** toppen og den jevneste kurven.", sim: "blodsukkermat", start: { mat: "drikke", fiber: "nei" }, maal: { topp: [v - .01, v + .01] }, riktige: { mat: "grovt", fiber: "ja" }, losning: "Grovt brød med fiber og protein ved siden av brytes ned sakte. Da slippes sukkeret ut litt etter litt, og du holder deg mett lenger. Kurven er en skisse, ikke en måling.", hint: "Fiber og hele korn gjør at det går saktere." } : { type: "sim", sp: "Still inn det som gir den **raskeste og høyeste** toppen.", sim: "blodsukkermat", start: { mat: "grovt", fiber: "ja" }, maal: { topp: [w - .01, w + .01] }, riktige: { mat: "drikke", fiber: "nei" }, losning: "Sukkeret i en søt drikk er allerede løst i vann, så det tas opp fort. Toppen er høy, og den faller raskt igjen. Kurven er en skisse, ikke en måling.", hint: "Hva trenger ikke å brytes ned først?" }; };
lag({
  id: "mh8-energigivende", kap: "Mat og helse", navn: "Karbohydrat, fett og protein", ikon: "⚡", om: "De tre stoffene som gir energi, og hva kroppen bruker dem til.",
  forklar: () => [
    { t: "Hjernen din bruker energi akkurat nå, mens du leser. Hjertet slår, musklene holder deg oppe, og cellene bygger nytt. Alt sammen går på mat.\n\nTre næringsstoffer gir oss energi: **karbohydrat, fett og protein**. De er også byggemateriale. Trykk på kroppen og se hva maten brukes til.", f: F.bilde("kroppogmat", { utforsk: true }) },
    { t: "Energi måles i **kilojoule (kJ)**. Fett gir mest per gram. Derfor er nøtter og olje kompakt mat, mens grønnsaker er mest vann.\n\nTallene er nyttige når du skal sammenligne varer eller planlegge en fjelltur. De er **ikke** en karakter på maten, og du trenger ikke å telle hva du spiser: Kroppen sier fra med sult og metthet.", f: F.tabell([["Stoff", "kJ per gram"], ["Fett", "37"], ["Karbohydrat", "17"], ["Protein", "17"], ["Fiber", "8"]]) },
    { t: "**Karbohydrat** er sukker, stivelse og fiber. Stivelse er lange kjeder av sukker som brytes ned litt etter litt.\n\nSammenlign en søt drikk, fint brød og grovt brød. Hva skjer med kurven når du legger til fiber og protein?", f: F.sim("blodsukkermat", { mat: "drikke", fiber: "nei" }) },
    { t: "**Fiber** er karbohydrat som kroppen ikke klarer å bryte ned selv. Bakteriene i tykktarmen lever av det, og magen fungerer bedre. Fiber finnes bare i mat fra planter: grove kornprodukter, bønner, linser, grønnsaker og frukt.", f: F.soyler([["Røde linser", 19], ["Havre- gryn", 12], ["Mandler", 11], ["Ekstra grovt brød", 8], ["Halv- grovt brød", 4]], { over: true }) },
    { t: "**Fett** bygger cellehinner, hjelper oss å ta opp vitamin A, D, E og K, og lagrer energi. Trykk på delene: Umettet fett er ofte flytende i romtemperatur, mens mettet fett er fast.\n\nVi får vanligvis nok mettet fett. Derfor er rådet å bytte noe av det mot umettet: rapsolje, nøtter og fet fisk.", f: F.bilde("fettsyrer", { utforsk: true }) },
    { t: "**Protein** er bygd av *aminosyrer*. Kroppen bruker dem til muskler, hud, blod og enzymer. Noen av dem må vi få gjennom maten.\n\nFisk, egg, melk og kjøtt har alle. Spiser du mest planter, holder det å variere: Bønner og linser sammen med korn utfyller hverandre. Dal med ris og hummus med brød er gode eksempler.", f: rad([[F.rett("dal"), "linser og ris"], [F.rett("hummus"), "kikerter og brød"]], 140) },
    { t: "På baksiden av pakka står **næringsdeklarasjonen**. Den viser hvor mye det er i 100 gram, så du kan sammenligne to varer. «Hvorav sukkerarter» er en del av karbohydratene, ikke noe i tillegg.", f: F.vare({ navn: "Fjellgryn", slogan: "", bilde: "havregryn", slag: "pose", vekt: "750 g", ingredienser: [["havregryn", 80], "solsikkefrø", "linfrø"], allergener: ["havre"], naering: { energi: 1670, fett: 12, mettet: 1.6, karbo: 52, sukker: 1.2, fiber: 11, protein: 15, salt: .02 }, side: "bak", vis: "naering" }) },
    { t: "Her er en frokost med alle de tre stoffene, og med fiber i tillegg. Du lager den på fem minutter kvelden før.", f: F.oppskrift({ tittel: "Nattgrøt med bær", porsjoner: 2, tid: "5 min + natten over", bilde: F.rett("havregrot"), ting: [[2, "dl", "havregryn"], [3, "dl", "melk eller havredrikk"], [1, "dl", "yoghurt naturell"], [1, "ss", "linfrø"], [2, "dl", "norske bær, friske eller frosne"], [2, "ss", "hakkede nøtter"]], utstyr: ["to glass med lokk"], steg: ["Rør sammen havregryn, melk, yoghurt og linfrø.", "Fordel i to glass, sett på lokk og la dem stå i kjøleskapet over natten. Grynene suger opp væsken og blir myke.", "Topp med bær og nøtter om morgenen."], tips: "Bytt nøttene med solsikkefrø hvis noen har nøtteallergi. Importerte frosne bær må koke i ett minutt først." }) },
    { t: "**Gjør dette på kjøkkenet:** Finn to pakker av samme slag, for eksempel to brød eller to typer müsli. Sammenlign fiber, sukkerarter og protein per 100 gram. Hva er den største forskjellen, og kan du finne grunnen i ingredienslista?" }
  ],
  V: { Q: 3.4, I: 1.4, S: 1.4 }, X: [[2.4, 1, 5, naerQ], [.9, 3, 5, jouleQ], [.6, 2, 5, blodSim]],
  I: [{ b: "kroppogmat", lett: 1, n: [1, 3], sp: "Hvilken del av kroppen peker spørsmålstegnet på?", d: `1 # hjerne # hjernen # Den bruker mest karbohydrat og jobber hele døgnet.
1 # muskler # musklene # De bygges og repareres med protein.
1 # mage # magen og tarmen # Her er fiber til god hjelp.
2 # oyne # øynene # De trenger blant annet vitamin A.
2 # blod # blodet # Jern hjelper det å frakte oksygen.
2 # bein # beina og tennene # Her lagres kalsium.` }, { b: "fettsyrer", n: [3, 5], d: `3 # umettet # maten med mest umettet fett # Rapsolje, nøtter og fet fisk hører til her.
3 # mettet # maten med mest mettet fett # Smør, ost og kokosfett hører til her.
4 # boyd # de bøyde kjedene # De pakker seg dårlig sammen, så fettet blir flytende.
4 # rett # de rette kjedene # De ligger tett, så fettet blir fast.` }],
  S: [{ n: [1, 4], sp: "Hvilket stoff gir denne maten **mest** av, når du ser bort fra vannet?", k: ["Karbohydrat", "Fett", "Protein"], hint: "Korn og frukt, olje og nøtter, fisk og belgvekster: Hva kjennetegner dem?", t: `0 # ris
0 # pasta
0 # banan
0 # potet
0 # brød
0 # honning
1 # rapsolje
1 # smør
1 # valnøtter # Valnøtter har også protein, men over 60 prosent er fett.
1 # avokado
1 # majones
2 # torsk
2 # kyllingfilet
2 # reker
2 # cottage cheese` }, { n: [2, 5], sp: "Er fettet mest umettet eller mest mettet?", k: ["Mest umettet", "Mest mettet"], hint: "Er det flytende eller fast ved romtemperatur?", t: `0 # rapsolje
0 # olivenolje
0 # laks
0 # mandler
0 # makrell
0 # avokado
0 # solsikkefrø
1 # smør
1 # kokosfett # Kokosfett kommer fra en plante, men er likevel mest mettet.
1 # fløte
1 # fet ost
1 # talg fra storfe
1 # melkesjokolade` }, { n: [3, 5], sp: "Hva slags karbohydrat er det mest av?", k: ["Sukker", "Stivelse", "Fiber"], hint: "Stivelse er i korn og potet. Fiber sitter i skall og cellevegger.", t: `0 # honning
0 # druer
0 # saft
0 # moden banan # Grønn banan har mer stivelse. Den blir til sukker når bananen modnes.
1 # ris
1 # kokt potet
1 # pasta av siktet mel
1 # hvetemel
2 # hvetekli
2 # skallet på et korn
2 # linfrø` }],
  B: `1 # karbohydrat # sukker, stivelse og fiber
1 # protein # byggematerialet i muskler, hud og enzymer
1 # fiber # karbohydrat kroppen ikke bryter ned selv
2 # stivelse # lange kjeder av sukker, for eksempel i potet og korn
2 # umettet fett # fett som ofte er flytende i romtemperatur
2 # mettet fett # fett som ofte er fast i romtemperatur
2 # kilojoule # enheten vi måler energi i mat med
3 # aminosyrer # byggesteinene i protein
3 # blodsukker # mengden sukker i blodet
3 # omega-3 # umettet fett som blant annet finnes i fet fisk
4 # sukkerarter # alle de små karbohydratene i en vare, også de naturlige
4 # tilsatt sukker # sukker produsenten har hatt i maten`,
  K: `1 # Sett matvarene fra minst til mest fiber per 100 gram. # lettmelk|banan|halvgrovt brød|ekstra grovt brød|havregryn # 0, 2, 4, 8 og 12 gram.
2 # Hva skjer med stivelsen i en brødskive? Sett i rekkefølge. # du tygger brødet|enzymer deler stivelsen i sukker|sukkeret går over i blodet|cellene bruker det til energi # Grovt brød brytes ned langsommere, så sukkeret kommer litt etter litt.
3 # Sett matvarene fra minst til mest protein per 100 gram. # gulrot|lettmelk|kikerter på boks|egg|laks # 0 · 3,6 · 6,2 · 13 · 19,9 gram.
4 # Sett matvarene fra minst til mest mettet fett per 100 gram. # torsk|laks|egg|melkesjokolade|smør # 0,1 · 2,3 · 3 · 19,9 · 52 gram.
5 # Finn en lur framgangsmåte når du skal velge mellom to typer müsli. # finn ut hva du vil sammenligne|se på tallene per 100 g|sammenlign fiber og sukkerarter|sjekk ingredienslista|velg den som passer for deg # Først spørsmålet, så tallene, og til slutt forklaringen i ingredienslista.`,
  Y: `1 # Fett, [protein|vann|salt] og [karbohydrat|vitamin C|jern] gir oss energi.
2 # Fiber finnes i mat fra [planter|dyr] og er godt for [tarmen|øynene].
3 # Protein er bygd av [aminosyrer|sukker|fettsyrer]. Kroppen bruker det til å [bygge og reparere|løse opp vitaminer].
4 # Umettet fett har [bøyde|rette] kjeder. De pakker seg [dårlig|tett] sammen, og derfor er rapsolje [flytende|fast].
5 # Står det 20 g karbohydrat, «hvorav sukkerarter 5 g», er [5 g|25 g|20 g] sukker, og resten er mest [stivelse|protein].`,
  P: `1 # Karbohydrater gir hjernen energi # Hjernen bruker ikke energi når du sitter stille
1 # Kroppen trenger fett # Kroppen klarer seg best uten fett
2 # Bønner og linser er gode kilder til protein # Bare kjøtt har protein
2 # Fiber finnes bare i mat fra planter # Kjøtt og fisk er gode kilder til fiber
3 # Rapsolje har mye umettet fett # Alt fett fra planter er umettet
3 # Sukkerarter er en del av karbohydratene # Sukkerarter kommer i tillegg til karbohydratene
4 # Melk har sukker som finnes der naturlig # Alt sukker i en vare er tilsatt
4 # De fleste unge får nok protein fra vanlig mat # Den som trener, må ha proteinpulver for å få nok
5 # Bønner og korn utfyller hverandre # Protein fra planter kan ikke brukes av kroppen`,
  Q: `1 # Hvilke tre næringsstoffer gir kroppen energi? # karbohydrat|fett|protein # vitamin C|vann|jern # Vitaminer og mineraler er viktige, men de gir ikke energi.
1 # Hvilken av disse har mest protein? # Fisk # Agurk|Eple|Ris # Fisk er omtrent en femdel protein. # # m:torsk
1 # Hva bruker kroppen protein til? # Bygge og reparere celler # Løse opp fett i magen|Frakte vann til huden|Lage fiber til tarmen # Muskler, hud, hår og blod er bygd med protein.
1 # Hvor finner du mest fiber? # I grovt brød # I ost|I kylling|I smør # Skallet på kornet har mye fiber, og det er med når melet er sammalt. # # m:grovbrod
2 # Hvilket stoff gir **mest** energi per gram? # Fett # Protein|Karbohydrat|Fiber # 37 kJ per gram, mer enn dobbelt så mye som karbohydrat og protein. # # m:rapsolje
2 # Hvorfor er nøtter praktisk turmat? # Mye energi i liten plass # De slukker tørsten|De har mest vann|De holder deg kjølig # Nøtter har mye fett, og i tillegg protein og fiber. # # m:mandel
2 # Hvorfor blir du mett lenger av grovt brød enn av loff? # Fiberen gjør at det brytes ned saktere # Fargen gjør at det tar lengre tid å tygge|Loff har mer protein, og det går fort ut igjen|Grovt brød har mer sukker, og sukker metter # Fargen har ingenting å si. Se på brødskalaen. # # b:langsomme
2 # Hva mener vi med **fet fisk**? # Laks, makrell og sild # Torsk, sei og hyse|Fisk som er stekt i smør|Fisk som er eldre enn en uke # Fet fisk har mye omega-3 og vitamin D. # # m:laks
3 # Et yoghurtbeger har 11 g sukkerarter per 100 g. Naturell yoghurt har omtrent 5 g. Hvor mye er trolig tilsatt? # Omtrent 6 g # Omtrent 11 g|Omtrent 16 g|Ingenting # 5 gram er melkesukker som finnes naturlig. 11 − 5 = 6. # # m:yoghurt
3 # Hvorfor er rapsolje flytende, mens smør er fast? # Fettsyrene i oljen er bøyd og ligger løst # Oljen har mer vann i seg enn smøret har|Smøret har mer salt, og det gjør det hardt|Oljen er alltid litt varmere enn rommet # Rette kjeder pakker seg tett, og da blir fettet fast. # # m:rapsolje+m:smor
3 # Hvilke måltider kombinerer belgvekster og korn? # dal med ris|hummus og grovt brød|bønner i tortilla # torsk og potet|omelett med skinke # Sammen gir de alle aminosyrene kroppen trenger.
3 # «Hvorav mettede fettsyrer: 2 g» står under «Fett: 20 g». Hvor mye av fettet er **ikke** mettet? # 18 g # 22 g|20 g|2 g # Mettet fett er en del av det totale fettet: 20 − 2 = 18.
4 # Hvorfor er det ikke lurt å fjerne alt fett fra kosten? # Uten fett tar vi dårligere opp noen vitaminer # Fett er den eneste kilden vi har til fiber|Uten fett klarer ikke kroppen å bruke vann|Fett gir kroppen det meste av jernet # Vitamin A, D, E og K løses i fett. Litt olje på gulrøttene hjelper altså. # # m:gulrot+m:rapsolje
4 # Skiløperen Ask spiser banan rett før start og havregrøt tre timer før. Hva er tanken? # Grøten gir jevn energi, bananen gir rask # Bananen bygger muskler, grøten gir fart|Grøten gir væske, bananen gir fett|Begge gir mest protein # Stivelse og fiber brytes ned sakte. Moden banan har mye sukker som tas opp fort. # # r:havregrot
4 # To brød har like mye karbohydrat. A har 9 g fiber, B har 3 g. Hva forteller det? # A er trolig grovere # B er trolig grovere|A har mer sukker|B har mer protein # Skallet og kimen gir fiber. # # b:grovhet
4 # Hvorfor er proteinpulver unødvendig for de fleste som er unge og trener? # Vanlig variert mat gir nok protein # Pulver har mindre protein enn det som står|Kroppen bruker ikke protein når vi trener|Protein virker bare for voksne utøvere # Egg, melk, fisk, bønner, kjøtt og korn gir det du trenger. Pulver er heller ikke mat med fiber og vitaminer.
5 # En vare reklamerer med «uten tilsatt sukker», men har 60 g sukkerarter per 100 g. Hvordan går det an? # Den er laget av tørket frukt # Det er ulovlig å skrive|Sukkerarter er ikke sukker|Tallet er per kilo # Rosiner og dadler har mye sukker fra naturen. Påstanden kan være sann og likevel gi feil inntrykk.
5 # Kokosolje blir solgt som «sunnere enn smør». Hva bør du sjekke? # Hvor mye av fettet som er mettet # Om den kommer fra en plante|Hvor hvit den er|Om den lukter godt # Kokosfett er for det meste mettet, selv om det kommer fra en plante. # # b:fettsyrer
5 # Hvorfor står tallene på pakka **per 100 gram** og ikke bare per porsjon? # Så ulike varer kan sammenlignes # Så tallene ser større ut|Fordi alle spiser 100 gram|Fordi 100 gram er en porsjon # Produsentene kan velge ulike porsjoner. 100 gram er likt for alle.
5 # Hva er den beste måten å bruke tallene i en næringsdeklarasjon på? # Sammenligne to varer av samme slag # Legge sammen alt du spiser på en dag~Du trenger ikke regnskap over maten. Tallene er til å sammenligne varer.|Bare velge den med lavest tall|Finne ut hvem som spiser best # Tall sier ikke alt. Smak, pris, variasjon og hva du skal bruke varen til, teller også.`
});

/* ============================== 9. KOSTRÅDENE ============================== */
const DRIKKE = [["lettmelk", 4.5, "melkeglass", 0], ["sjokolademelk", 5.8, "varmkakao", 0], ["iste", 7.3, "te", 1], ["appelsinjuice", 9.6, "juice", 0], ["saft", 10, "saft", 1], ["cola", 10.6, "brus", 1], ["energidrikk med sukker", 12.1, "energidrikk", 1]]; // omtrent g sukkerarter per 100 ml
const sukkerQ = (r, n) => {
  const [navn, g, m, tils] = r.av(DRIKKE.filter(x => x[3] || x[0] === "appelsinjuice")), dl = r.av([2, 3, 4, 5]), gram = runde(g * dl, 1);
  if (n < 4) return { type: "tall", sp: `**${stor1(navn)}** har omtrent ${tall(g)} g sukker i én desiliter. Hvor mye sukker er det i **${tall(dl / 10)} liter**?`, fig: F.mat(m, { b: 100 }), svar: gram, tol: .06, enhet: "g", losning: `${tall(dl / 10)} l = ${dl} dl. ${dl} · ${tall(g)} g = **${tall(gram)} g**. Tallene er omtrentlige, for merkene er litt ulike.`, hint: "Gjør om til desiliter først: 1 l = 10 dl." };
  return { type: "tall", sp: `**${stor1(navn)}** har omtrent ${tall(g)} g sukker per 100 ml. En sukkerbit veier 2 g. Omtrent hvor mange **sukkerbiter** svarer det til i ${dl * 100} ml? Rund av til en hel.`, fig: F.mat(m, { b: 100 }), svar: Math.round(gram / 2), tol: .51, enhet: "biter", hvis: { [tall(gram)]: "Det er gram. Hvor mange biter på 2 gram blir det?" }, losning: `${dl} · ${tall(g)} = ${tall(gram)} g. ${tall(gram)} : 2 = ${tall(gram / 2)}, altså omtrent **${Math.round(gram / 2)} biter**.`, hint: "Finn gram sukker først. Del så på 2." };
};
const tallSim = (r, n) => { const riktig = r.av([{ gront: "brokkoli", korn: "potet", protein: "laks", del: "halv" }, { gront: "gulrot", korn: "ris", protein: "bonner", del: "halv" }, { gront: "salat", korn: "pasta", protein: "kylling", del: "halv" }]), st = r.av([{ gront: "ingen", korn: "pasta", protein: "kylling", del: "kvart" }, { gront: "salat", korn: "ingen", protein: "egg", del: "kvart" }, { gront: "erter", korn: "ris", protein: "ingen", del: "kvart" }]); return { type: "sim", sp: "Sett sammen en tallerken etter **tallerkenmodellen**: alle tre gruppene med, og riktig plass til det grønne.", sim: "tallerkenbygger", start: st, maal: { ferdig: [1, 1] }, riktige: riktig, losning: "Halvparten grønnsaker, en firedel korn eller potet, og en firedel mat med mye protein. Mange ulike tallerkener er riktige.", hint: "Hvor mye av tallerkenen skal det grønne fylle?" }; };
const grovSim = (r, n) => { const mel = r.av([400, 500, 800]), p = r.av([20, 40, 60, 80]), s = mel * p / 100, N = ["fint", "halvgrovt", "grovt", "ekstra grovt"][p <= 25 ? 0 : p <= 50 ? 1 : p <= 75 ? 2 : 3]; return { type: "sim", sp: `Et brød er bakt med **${s} g sammalt mel** og **${mel - s} g siktet mel**. Still inn hvor mange prosent som er sammalt.`, sim: "grovhetssim", start: { korn: p < 50 ? 95 : 5 }, maal: { korn: [p, p] }, riktige: { korn: p }, losning: `${s} av ${mel} g er ${p} %. Brødet er **${N}**.`, hint: "Regn ut hvor stor del det sammalte melet er av alt melet." }; };
const maalQ = (r, n) => {
  const [hva, p, om] = r.av([["spiste minst fem porsjoner frukt og grønt om dagen", 14, "grønt"], ["fikk i seg nok fullkorn", 19, "fullkorn"], ["spiste så mye fisk som rådet sier", 29, "fisk"]]), ant = r.av([100, 200, 300, 500, 1000]), sv = p * ant / 100;
  return r.sjanse(.5) ? { type: "tall", sp: `I en stor undersøkelse av voksne i Norge (Norkost 4, 2022–23) var det **${p} %** som ${hva}. Hvor mange er det av **${tall(ant)} voksne**?`, svar: sv, enhet: "personer", losning: `${p} % av ${tall(ant)} er ${tall(p / 100)} · ${tall(ant)} = **${sv}**. De fleste når altså ikke rådet, og det er noe samfunnet prøver å gjøre lettere.`, hint: "1 % av tallet får du når du deler på 100." }
    : { type: "tall", sp: `I en stor undersøkelse av voksne i Norge (Norkost 4, 2022–23) var det **${p} %** som ${hva}. Hvor mange prosent gjorde det **ikke**?`, svar: 100 - p, enhet: "%", losning: `100 − ${p} = **${100 - p} %**. Pris, tid, vaner og hva butikken selger, virker inn på hva folk spiser.`, hint: "Alle voksne er til sammen 100 %." };
};
const turGront = (r, n) => { const [hva, ant, en] = r.av([["cherrytomater", 7, "tomater"], ["jordbær", 5, "jordbær"], ["gulrøtter", 1, "gulrøtter"], ["bringebær", 20, "bringebær"]]), el = r.av([12, 15, 18, 20, 24, 25, 28]); return { type: "tall", sp: `Klassen skal ha med grønt på tur. Én porsjon er omtrent **${ant} ${ant === 1 ? "gulrot" : en}**. Hvor mange ${hva} trengs det til **${el} elever**, én porsjon til hver?`, svar: ant * el, enhet: en, losning: `${ant} · ${el} = **${ant * el} ${en}**. En porsjon frukt eller grønt er omtrent 100 gram, en håndfull.`, hint: `Hvor mange trengs til én elev? Gang med ${el}.` }; };
lag({
  id: "mh8-raad", kap: "Mat og helse", navn: "Kostrådene og grunnlaget", ikon: "🥗", om: "Sju råd, hvorfor de finnes, og hvordan forskere er kommet fram til dem.",
  forklar: () => [
    { t: "«Spis mer fett!» «Spis mindre fett!» «Egg er farlig!» «Egg er supermat!» Overskriftene om mat spriker i alle retninger. Hvordan kan noen da gi råd til et helt land?\n\nSvaret er at kostrådene ikke bygger på én studie, men på **alt vi vet til sammen**.", f: rad([[F.mat("egg")], [F.mat("smor")], [F.mat("rapsolje")]], 100) },
    { t: "Helsedirektoratet har **sju kostråd**, de nyeste fra august 2024. Kort sagt:\n\n1. Variert, mest fra planteriket, og spis med glede\n2. Frukt, bær eller grønnsaker til alle måltider\n3. Grovt brød eller fullkorn flere ganger om dagen\n4. Oftere fisk, bønner og linser enn rødt kjøtt\n5. Melk og meieriprodukter hver dag\n6. Begrens godteri, snacks og søte bakevarer\n7. Drikk vann", f: F.bilde("matsirkel", { utforsk: true }) },
    { t: "**Hvordan lages de?** Flere hundre fagfolk i Norden gikk gjennom forskningen og skrev de nordiske anbefalingene fra 2023. Norge laget sine kostråd ut fra dem. Alle kunne si sin mening før rådene ble ferdige, og det kom inn 235 innspill. Rådene er begrunnet i helse.", f: F.flyt(["Mange studier", "Fagfolk vurderer dem samlet", "Utkast alle kan mene noe om", "Kostråd"]) },
    { t: "Rådene gjelder **mønsteret over tid**, ikke hvert måltid. En kake i en bursdag ødelegger ingenting, og en gulrot redder ingenting. Tenk på uka, og på hva du kan ha **mer** av.\n\nFolk med sykdom eller allergi kan trenge andre råd, og får dem av helsepersonell." },
    { t: "**Tallerkenmodellen** er rådene i praksis. Halvparten av tallerkenen er grønnsaker, en firedel er korn eller potet, og en firedel er mat med mye protein. Trykk på de tre tallerkenene: Samme modell, tre kjøkken.", f: F.bilde("tallerkener", { utforsk: true }) },
    { t: "**Vann** er den beste tørstedrikken. Still inn ulike drikker, og se hvor mye sukker det er i dem. Sukkeret i juice kommer fra frukten, men virker på tennene omtrent som annet sukker. I melk er det melkesukker, og det er ikke tilsatt.", f: F.sim("sukkerbiter", { drikke: "brus", ml: 500 }) },
    { t: "**Energidrikk** har mye koffein: omtrent 32 mg i en desiliter, mot 10 i cola. Koffein kan gi hjertebank, uro og dårligere søvn, og barn og unge tåler mindre enn voksne.\n\nHelsedirektoratet sier at barn og unge ikke bør drikke det. Fra **1. januar 2026** er det forbudt å selge det til noen under 16 år.", f: F.soyler([["Cola", 10], ["Energidrikk", 32]], { over: true }) },
    { t: "Slik ser rådene ut som middag. Tortillaene er korn, bønnene er protein, og resten er grønt.", f: F.oppskrift({ tittel: "Bønnetaco med maissalsa", porsjoner: 4, tid: "30 min", bilde: F.rett("taco"), ting: ["Bønner", [2, "bokser", "svarte bønner eller kidneybønner (400 g)"], [1, "", "løk"], [1, "ss", "rapsolje"], [2, "ts", "malt spisskummen"], [1, "ts", "paprikapulver"], [0.5, "ts", "salt"], "Salsa og tilbehør", [1, "boks", "mais (ca. 300 g)"], [3, "", "tomater"], [1, "", "lime"], [1, "", "lite salathode"], [2, "dl", "yoghurt naturell"], [8, "", "grove tortillaer"]], utstyr: ["stekepanne", "bolle", "dørslag"], steg: ["Skyll bønnene i dørslag, og la dem renne av. Finhakk løken.", "Fres løken blank i oljen. Ha i krydderet, og la det frese i et halvt minutt, så det slipper aromaen.", "Ha i bønnene, saltet og 1 dl vann. Småkok i 10 minutter, og mos noen av bønnene med en gaffel, så blir det kremet.", "Skjær tomatene i terninger. Bland med mais og saften av halve limen.", "Varm tortillaene i tørr panne. Fyll med salat, bønner, salsa og yoghurt, og skvis over resten av limen."], tips: "Bruk maistortilla hvis noen har cøliaki. Sett chilisaus ved siden av, så velger alle styrken selv." }) },
    { t: "**Gjør dette på kjøkkenet:** Ta en middag du liker. Finn **én** ting som gjør at den passer enda bedre med rådene, uten at den mister det du liker ved den. Pizza med halvparten sammalt mel i bunnen og en skål råkost ved siden av er fortsatt pizza." }
  ],
  V: { Q: 3.4, I: 1, S: 1.4 }, X: [[1.3, 2, 5, sukkerQ], [.7, 1, 4, tallSim], [.6, 3, 5, grovSim], [.9, 3, 5, maalQ], [.8, 1, 4, turGront]],
  I: [{ b: "matsirkel", lett: 1, n: [1, 3], sp: "Hvilken matgruppe viser spørsmålstegnet?", d: `1 # gront # grønnsaker, frukt og bær # Den største gruppen, minst fem porsjoner om dagen.
1 # korn # korn og poteter # Gir stivelse, og fiber når det er grovt.
2 # meieri # melk og ost # En viktig kilde til kalsium og jod.
2 # protein # fisk, bønner, egg og kjøtt # Gir protein, og her er rådet å velge fisk og belgvekster oftere.
2 # fett # olje og nøtter # Gir umettet fett.
1 # vann # vann # Den beste tørstedrikken.` }],
  S: [{ n: [1, 3], sp: "I hvilken del av tallerkenen hører maten til?", k: ["Halvparten: grønt", "Firedel: korn og potet", "Firedel: protein"], hint: "Er det en grønnsak, noe med stivelse eller noe med mye protein?", t: `0 # brokkoli
0 # råkost
0 # stekt paprika
0 # tomatsalat
0 # gulrøtter
1 # kokte poteter # Potet er en grønnsak i hagen, men har mye stivelse og hører til sammen med korn på tallerkenen.
1 # fullkornspasta
1 # ris
1 # grovt brød
1 # couscous
2 # laks
2 # bønner
2 # egg
2 # kylling
2 # tofu` }, { n: [2, 5], sp: "Er dette et av kostrådene, eller er det noe annet folk sier?", k: ["Kostråd", "Ikke et kostråd"], hint: "Kostrådene handler om hele kosten over tid. De forbyr ingenting.", t: `0 # velg oftere bønner og linser enn rødt kjøtt
0 # drikk vann
0 # spis med glede
0 # ha frukt, bær eller grønt med i alle måltider
0 # begrens søte bakevarer
0 # velg fullkorn flere ganger om dagen
0 # ha melk og meieriprodukter hver dag, helst med mindre fett
1 # spis aldri sukker
1 # kutt ut alt fett
1 # alle bør spise glutenfritt
1 # hopp over et måltid om dagen # Rådet til ungdom er tre til fire hovedmåltider om dagen.
1 # rens kroppen med juice # Lever og nyrer gjør den jobben hele tiden.
1 # ta kosttilskudd i stedet for grønnsaker` }],
  B: `1 # kostråd # råd om hvilke matvaner som gir god helse over tid
1 # tallerkenmodellen # halvparten grønt, en firedel korn eller potet, en firedel protein
1 # fullkorn # mat der hele kornet er med
2 # belgvekster # bønner, linser, erter og kikerter
2 # bearbeidet kjøtt # kjøtt som er røkt, saltet eller konservert
2 # rødt kjøtt # kjøtt fra storfe, svin, sau og geit
3 # porsjon grønt # omtrent 100 gram, eller en håndfull
3 # koffein # stoff i kaffe og energidrikk som gjør deg mer våken
4 # fritt sukker # tilsatt sukker, og sukkeret i honning, sirup og juice
4 # høring # en runde der alle kan si sin mening om et forslag
4 # Helsedirektoratet # den offentlige etaten som gir ut kostrådene`,
  K: `1 # Sett dette sammen til en rask, variert lunsj. Hva gjør du først og sist? # vask hendene|skyll grønnsakene|skjær dem opp|legg dem på brødskiva med hummus|vask fjøla # Grovt brød, grønt og belgvekster på fem minutter.
2 # Sett drikkene fra minst til mest sukker per desiliter. # vann|iste|cola|energidrikk med sukker # 0, omtrent 7, omtrent 10,6 og omtrent 12 gram.
3 # Hvordan ble de norske kostrådene fra 2024 til? # forskere gjør mange studier|nordiske fagfolk samler og vurderer dem|Norge lager et utkast|alle kan sende inn meninger|rådene blir offentliggjort # Derfor er rådene mer å stole på enn én enkelt studie.
4 # Sett brødene fra minst til mest grovt. # 20 % sammalt|45 % sammalt|70 % sammalt|90 % sammalt # Fint, halvgrovt, grovt og ekstra grovt.
5 # Kommunen vil at flere skal spise frukt og grønt på skolen. Hva er en lur framgangsmåte? # finn ut hvor mye elevene spiser nå|spør elevene hva som hindrer dem|velg ett tiltak|prøv det i noen uker|mål på nytt og sammenlign # Uten en måling før tiltaket vet dere ikke om det virket.`,
  Y: `1 # På tallerkenen skal [halvparten|en firedel] være grønt. En firedel er [korn eller potet|saus].
2 # Når du er tørst, er [vann|juice] det beste valget. Juice har omtrent [like mye|ingen] sukker som brus.
3 # Kostrådene gjelder [hele kosten over tid|hvert eneste måltid]. De bygger på [mange studier|én studie].
4 # Energidrikk har mye [koffein|kalsium]. Fra 2026 er det [16|12|21]-årsgrense på å kjøpe den.
5 # Kjøttdeig uten salt regnes som [rødt|bearbeidet] kjøtt. Salami er [bearbeidet|ikke bearbeidet], for den er saltet og røkt eller tørket.`,
  P: `1 # Poteter hører til i et sunt kosthold # Poteter bør vi kutte ut
1 # Frosne grønnsaker teller også # Bare ferske grønnsaker teller
2 # Rådene handler om helheten over tid # Ett måltid med pølser ødelegger et sunt kosthold
2 # Bønner på boks er et godt valg # Hermetiske bønner har mistet alt proteinet
3 # Kostrådene endres når forskerne får vite mer # Når rådene endres, betyr det at forskerne bare gjetter
3 # Juice har omtrent like mye sukker som brus # Juice har ikke sukker, for den kommer fra frukt
4 # Kostrådene er for folk flest, og noen trenger andre råd # Kostrådene passer helt likt for alle, også syke
4 # Det er forbudt å selge energidrikk til en på 14 år # Aldersgrensen på energidrikk er bare en regel i noen butikker
5 # Flere enn halvparten av de voksne når ikke rådet om frukt og grønt # De fleste voksne i Norge spiser allerede som kostrådene sier`,
  Q: `1 # Hvor mye av tallerkenen bør være grønnsaker? # Halvparten # En firedel|En tredel|Alt # Slik er tallerkenmodellen nå. Den gamle hadde mindre grønt. # # b:tallerkener
1 # Hva er den beste tørstedrikken? # Vann # Juice|Iste|Energidrikk # Vann slukker tørsten uten sukker og koffein. # # m:vann
1 # Hva hører til **belgvekster**? # linser|kikerter|kidneybønner # brokkoli|ris # Belgvekster er frø som vokser i en belg. De har mye fiber og protein.
1 # Hvem gir ut de norske kostrådene? # Helsedirektoratet # Matbutikkene|Bøndene|En gruppe kjente kokker # Helsedirektoratet er en offentlig etat som gir råd om helse.
2 # Hvor stor er én porsjon frukt eller grønt for en på din alder? # Omtrent 100 gram, en håndfull # Omtrent 250 gram, en full tallerken|Omtrent 25 gram, en spiseskje|Omtrent 500 gram, en stor bolle # En gulrot, en liten banan eller sju cherrytomater er en porsjon hver. # # m:gulrot
2 # Hvilken fisk regnes som **fet**? # Makrell # Torsk|Sei|Hyse # Av middagsfisken bør minst 200 gram i uka være fet, sier rådet for voksne. # # m:makrell
2 # Hvilket pålegg er **bearbeidet kjøtt**? # Salami # Egg|Hummus|Makrell i tomat # Salami er saltet og konservert. Rådet er å spise minst mulig av slikt kjøtt. # # m:spekeskinke
2 # Hva betyr «velg mest mat fra planteriket»? # Mye grønt, frukt, korn, bønner og nøtter # Bare grønnsaker, ingen fisk eller kjøtt|Bare mat som er rå og ikke er varmet opp|Bare mat som er dyrket i Norge # Det er mengden planter som er poenget. Fisk, egg, melk og kjøtt kan også være med.
3 # Hvorfor stoler vi mer på kostrådene enn på én fersk studie? # De bygger på mange studier som peker samme vei # De er laget av det offentlige, og da kan de ikke være feil|De er eldre|De er lettere å huske # Én studie kan ha uflaks eller feil. Når mange ulike studier viser det samme, er vi tryggere. # # b:matsirkel
3 # Hvorfor anbefales fisk og bønner oftere enn rødt kjøtt? # De gir umettet fett eller fiber, og mye rødt kjøtt øker risikoen for noen sykdommer # De har mye protein, mens rødt kjøtt nesten ikke har det|Rødt kjøtt har ingen vitaminer eller mineraler kroppen trenger # Rødt kjøtt gir jern og B12, og rådet er en grense på 350 gram i uka for voksne, ikke null.
3 # Klassen lager middag: pasta, skinke og fløtesaus. Hva mangler mest etter tallerkenmodellen? # Grønnsaker # Mer pasta|Mer salt|Mer fløte # Halvparten av tallerkenen skal være grønt. Erter, brokkoli eller en salat løser det. # # m:pasta
3 # Hvorfor sier rådet «vann når du er tørst» og ikke «kun vann»? # Rådet handler om hva du vanligvis drikker # Fordi vann er dyrt|Fordi juice er bedre når det er varmt|Fordi vann har sukker # Rådene beskriver vanene våre. De forbyr ikke saft i en bursdag.
4 # I 2024 kom det nye kostråd. Hva er den beste grunnen til at de ble endret? # Det var kommet mye ny forskning # De gamle var bare tull|Politikerne ville ha nye farger|Butikkene ba om det # Kunnskap bygges ut over tid. At råd oppdateres, er et godt tegn.
4 # En klassekamerat sier: «Juice er sunt, så jeg kan drikke så mye jeg vil.» Hva er det beste svaret? # Et glass gir vitaminer, men også mye sukker # Juice er farlig~Et lite glass juice kan godt være en del av kostholdet.|Juice har ikke sukker|Juice er det samme som å spise frukt # Når frukten presses, forsvinner det meste av fiberen. Inntil 1 dl kan telle som én av porsjonene. # # m:juice
4 # Hvorfor har noen land kostråd som ser annerledes ut enn de norske? # De har andre råvarer og matvaner # Kroppen virker helt ulikt i andre land|Bare Norge bruker forskning|Andre land har ikke grønnsaker # Hovedlinjene er like: mye planter, fullkorn og belgvekster, lite salt og sukker.
4 # Hvorfor er energidrikk ikke anbefalt for barn og unge? # Mye koffein kan gi uro, hjertebank og dårlig søvn # Den gir så mye energi at kroppen ikke trenger mat|Koffein gjør at kroppen ikke klarer å ta opp vann|Den har mindre sukker enn brus, og det er uvant # Idrettsdrikk og energidrikk er heller ikke det samme. Vann holder til vanlig trening. # # m:energidrikk
5 # Undersøkelser viser at få når rådet om grønnsaker. Hvilket tiltak endrer **omgivelsene** og ikke bare kunnskapen? # Å sette fruktskåla framme i kantinen # Å henge opp en plakat om vitaminer|Å dele ut en brosjyre|Å holde en quiz # Mange vet hva som er lurt. Da kan pris, plassering og tid bety mer enn enda en plakat.
5 # «Bestemor spiste smult og ble 98 år. Derfor er kostrådene feil.» Hva er svakheten? # Én person sier lite om hva som gjelder for mange # Kostrådene gjelder bare folk som er født etter 1950|Smult er blitt sunnere, så rådet må endres|Bestemor ville blitt over hundre med mindre smult # Kostråd handler om risiko i store grupper. Det finnes alltid enkeltpersoner som avviker.
5 # Hvilket råd er formulert best for en klasse på 8. trinn? # «Prøv to nye grønnsaker denne måneden» # «Kutt ut alt som har sukker fra i morgen»|«Skriv ned og tell alt du spiser»|«Spis nøyaktig det samme som læreren» # Konkrete forslag om å legge til noe er lettere å følge, og de gir ingen skam.
5 # Kan både en middag med laks og en med dal følge kostrådene like godt? # Ja, begge har protein, korn og plass til mye grønt # Nei, bare fisk gir protein som kroppen kan bruke|Nei, linser regnes som tilbehør og ikke som protein|Ja, men bare hvis dalen har kjøtt i seg # Rådene kan følges med mat fra alle kjøkken. # # r:laks+r:dal`
});

/* ============================== 10. HVEM SIER DET? ============================== */
// Tenkte kilder: tekst, slag, tittel, hvem, avsender, hensikt, svakhet
const KILDER = [
  { t: "Etter tre dager med GrønnRens var jeg et nytt menneske! Bruk koden NORA20 for 20 % avslag.", o: { slag: "post", hvem: "@nora.lever, 48 000 følgere", naar: "2026", tenkt: true }, av: "En influenser som får betalt", hen: "Å selge en vare", svak: "Den bygger på én persons opplevelse, og avsenderen tjener på salget", ok: 0 },
  { t: "Vi gikk gjennom 45 studier av fullkorn og hjertesykdom. Samlet tyder de på at de som spiser mest fullkorn, blir sjeldnere syke.", o: { slag: "bok", tittel: "Samlet oversikt over forskning", hvem: "forskere ved tre universiteter", naar: "2024", tenkt: true }, av: "Forskere", hen: "Å samle og dele kunnskap", svak: "Den viser en sammenheng, men ikke alene hva som er årsaken", ok: 1 },
  { t: "Kan bacon gjøre deg smartere? Ny studie overrasker forskerne! 12 studenter spiste bacon i en uke …", o: { slag: "nett", tittel: "Klikknytt", hvem: "redaksjonen", adresse: "klikknytt.example", naar: "2026", tenkt: true }, av: "En nettavis som lever av klikk", hen: "Å få mange til å klikke", svak: "Studien har bare tolv deltakere og varte i en uke", ok: 0 },
  { t: "Barn og unge bør ikke drikke energidrikk. Koffein kan gi dårligere søvn, og mange får i seg mer enn de tror.", o: { slag: "nett", tittel: "Råd om energidrikk", hvem: "en offentlig helsemyndighet", naar: "2026", tenkt: true }, av: "En offentlig etat", hen: "Å gi råd som bygger på forskning", svak: "Den er kort og viser ikke selv til alle studiene", ok: 1 },
  { t: "KraftBar gir deg energien du trenger! Full av protein. Valgt av vinnere.", o: { slag: "reklame", hvem: "KraftBar AS", naar: "2026", tenkt: true }, av: "Et firma som lager varen", hen: "Å selge en vare", svak: "Den sier bare det som er bra, og ikke hvor mye sukker det er", ok: 0 },
  { t: "Alle som slutter med melk, blir kvitt kvisene. Legene vil ikke at du skal vite dette!", o: { slag: "post", hvem: "anonym konto", naar: "ukjent dato", tenkt: true }, av: "Noen som ikke sier hvem de er", hen: "Å få oppmerksomhet og delinger", svak: "Den sier «alle», viser ingen kilde og skylder på et komplott", ok: 0 },
  { t: "Jeg jobber med mat og sykdom på et sykehus. En som har cøliaki, må unngå gluten hele livet. For andre gir det ingen fordel.", o: { slag: "intervju", hvem: "en klinisk ernæringsfysiolog", naar: "2025", tenkt: true }, av: "En fagperson med godkjent utdanning", hen: "Å forklare det faget vet", svak: "Det er én fagperson, så det er lurt å sjekke om andre sier det samme", ok: 1 },
  { t: "Norske epler er best i test! 9 av 10 foretrakk våre epler.", o: { slag: "reklame", hvem: "et firma som selger epler", naar: "2026", tenkt: true }, av: "Et firma som lager varen", hen: "Å selge en vare", svak: "Vi får ikke vite hvem som ble spurt, eller hvor mange", ok: 0 },
  { t: "Vi spurte 1500 elever på 40 skoler hva de drikker til lunsj. 71 % svarte vann. Spørsmålene og svarene ligger ved.", o: { slag: "bok", tittel: "Rapport om skolemåltidet", hvem: "et forskningsinstitutt", naar: "2025", tenkt: true }, av: "Forskere", hen: "Å samle og dele kunnskap", svak: "Elevene svarte selv, så noen kan ha svart det de tror er riktig", ok: 1 }
];
// Innvendinger som også passer til kilden (numrene i KILDER), og som derfor ikke kan stå som gale svar
const OGSAA = [[3, 4], [], [1, 3], [1], [0, 3], [3], [3], [0, 3, 4], [1]];
const kildeQ = (r, n) => {
  const x = r.av(KILDER), fig = F.kilde(x.t, x.o), andre = k => r.trekk([...new Set(KILDER.map(y => y[k]))].filter(y => y !== x[k]), 3), v = n < 3 ? r.av(["av", "hen"]) : n < 4 ? r.av(["av", "hen", "svak"]) : "svak";
  if (v === "av") return { type: "valg", sp: "Hvem står bak denne teksten?", fig, svar: x.av, feil: andre("av").filter(y => !(x.av.startsWith("En influ") && /firma/.test(y)) && !(x.av === "En offentlig etat" && y === "Forskere")), losning: `**${x.av}.** Se etter navn, firma og adresse. Hva de tjener på det, avgjør hvor kritisk du bør lese.`, hint: "Se på navnet under teksten." };
  if (v === "hen") return { type: "valg", sp: "Hva er **hovedformålet** med denne teksten?", fig, svar: x.hen, feil: ["Å selge en vare", "Å samle og dele kunnskap", "Å få mange til å klikke", "Å underholde med en oppskrift"].filter(y => y !== x.hen && !(x.hen.startsWith("Å gi råd") && y.includes("kunnskap")) && !(x.hen.startsWith("Å forklare") && y.includes("kunnskap")) && !(x.hen.includes("oppmerksomhet") && y.includes("klikke"))), losning: `**${x.hen}.** Når du vet hva avsenderen vil oppnå, vet du også hva teksten kan ha utelatt.`, hint: "Hva ønsker avsenderen at du skal gjøre etter at du har lest den?" };
  return { type: "valg", sp: "Hva er den viktigste **innvendingen** du bør ha mot denne kilden?", fig, svar: x.svak, feil: r.trekk(KILDER.filter((y, i) => y !== x && !OGSAA[KILDER.indexOf(x)].includes(i)).map(y => y.svak), 3), losning: `**${x.svak}.** ${x.ok ? "Kilden er likevel ganske god. Alle kilder har begrensninger." : "Let etter en bedre kilde før du tror på den."}`, hint: "Hvem er spurt, hvor mange, og hvem tjener på det?" };
};
const kildeSort = (r, n) => { const g = r.trekk(KILDER.filter(x => x.ok), 1)[0], d = r.trekk(KILDER.filter(x => !x.ok), 2); return { type: "valg", sp: "Du skal skrive en fagtekst om mat. Hvem av disse bør du stole **mest** på?", svar: `${g.o.tittel ? g.o.tittel + ", " : "Intervju med "}${g.o.hvem}`, feil: [...d.map(x => `${{ post: "Innlegg fra ", reklame: "Reklame fra ", nett: "Sak hos " }[x.o.slag]}${x.o.slag === "nett" ? x.o.tittel : x.o.hvem}`), "Det første svaret fra en KI-tjeneste, uten kilde"], losning: `Den beste kilden er åpen om hvem den er, bygger på fag og forskning, og skal ikke selge deg noe. ${g.svak}, så sjekk gjerne én kilde til.`, hint: "Hvem kan faget, og hvem har noe å selge?" }; };
const MYTE = R(`Tunga har egne soner for hver smak # stemmer ikke # Alle smaksløkene kan kjenne alle grunnsmakene. Kartet kom av at noen misforsto en gammel studie.
Sukker gjør barn hyperaktive # er ikke godt dokumentert # Studier der verken barn eller foreldre vet hvem som får sukker, viser ingen klar forskjell.
Glutenfri mat er sunnere for alle # stemmer ikke # Den som har cøliaki, må ha glutenfritt. For andre har varene ofte mindre fiber.
Detox-te renser kroppen for giftstoffer # stemmer ikke # Lever og nyrer renser kroppen hele tiden. Det finnes ingen tegn til at detox hjelper dem.
Naturlig mat er alltid trygg # stemmer ikke # Solanin i grønne poteter og gift i sopp er helt naturlige.
Fet fisk har mye vitamin D # stemmer # Laks, makrell og sild er blant de beste kildene.
Vitamin C hjelper kroppen å ta opp jern # stemmer # Derfor passer paprika godt sammen med linser og grovt brød.
Mørk sjokolade er helsekost # stemmer ikke # Kakao har noen gunstige stoffer, men sjokoladen har også mye sukker og fett. Kos deg, men ikke kall det medisin.
«Supermat» er et ord fra reklamen # stemmer # Ordet har ingen fastsatt betydning. Blåbær er bra, men ikke magiske.
Fiber er bra for tarmen # stemmer # Bakteriene i tarmen lever av det.`).map(([p, s, h]) => ({ p, s, h }));
const myteQ = (r, n) => { const x = r.av(MYTE), ja = x.s === "stemmer"; return { type: "valg", sp: `Du leser: «${x.p}.» Hva sier kunnskapen vi har i dag?`, svar: ja ? "Det stemmer" : x.s === "stemmer ikke" ? "Det stemmer ikke" : "Det er ikke godt dokumentert", feil: ja ? ["Det stemmer ikke", "Ingen har undersøkt det"] : ["Det stemmer", "Ingen har undersøkt det"], losning: `«${x.p}» ${x.s}. ${x.h}`, hint: "Er påstanden veldig enkel, eller sier den «alltid» og «alle»? Da bør du undersøke den." }; };
lag({
  id: "mh8-kilder", kap: "Mat og helse", navn: "Hvem sier det?", ikon: "🕵️", om: "Finn avsenderen, formålet og bevisene bak råd om mat.",
  forklar: () => [
    { t: "Du får opp en annonse: «Slutt med brød, og du får superkrefter!» Den har 1204 likerklikk. Betyr det at den er sann?\n\nLikerklikk måler hvor mange som **likte** noe, ikke om det stemmer. For å finne ut det må du stille tre spørsmål.", f: F.reklame({ slagord: "Null brød. Full kraft!", vare: "juice", merke: "GrønnKraft", slag: "post", triks: ["kjent", "glede"] }) },
    { t: "**1. Hvem sier det?** Finn avsenderen. Alle kan kalle seg «kostholdsekspert» eller «ernæringsrådgiver», for de titlene er ikke beskyttet. *Klinisk ernæringsfysiolog* er en beskyttet tittel som krever utdanning og godkjenning.\n\n**2. Hvorfor sier de det?** Tjener de penger på det, vil de ha klikk, eller er det jobben deres å informere?\n\n**3. Hvordan vet de det?** Viser de til forskning, eller bare til en opplevelse?", f: F.flyt(["Hvem?", "Hvorfor?", "Hvordan vet de det?"]) },
    { t: "Prøv på denne. Hvem er avsenderen? Hva er målet? Hva er beviset?\n\nDen som skriver, får betalt og vil at du skal kjøpe. Beviset er én persons følelse etter tre dager.", f: F.kilde(KILDER[0].t, KILDER[0].o) },
    { t: "**Bevis har ulik styrke.** En venninnes erfaring er en historie. Én studie er et spor. Når mange studier peker samme vei, begynner vi å vite noe. Slik bygges kunnskap, fra svakt til sterkt:", f: F.tabell([["Bevis", "Hvor sterkt?"], ["«Det virket for meg»", "svakt"], ["Én liten studie", "litt"], ["Én stor, god studie", "bedre"], ["Mange studier samlet", "sterkest"]]) },
    { t: "**Reklame skal merkes.** Ordene «reklame» eller «annonse» skal være lette å se. Det gjelder også når noen har fått varen gratis i bytte mot omtale.\n\nFra **oktober 2025** er det forbudt å reklamere for blant annet godteri, brus og snacks til alle under 18 år, også i sosiale medier og spill. Trykk deg gjennom triksene her, så kjenner du dem igjen senere.", f: F.reklame({ slagord: "Kun i dag: energi for vinnere!", vare: "yoghurt", merke: "Topp", pris: 19, triks: ["hast", "sunn", "skjult"], liten: "Inneholder tilsatt sukker", vis: true }) },
    { t: "**Varselord:** «mirakel», «renser kroppen», «alle bør», «legene vil ikke at du skal vite», «100 % naturlig». God kunnskap er ofte litt kjedeligere: «kan», «tyder på», «i denne gruppen».\n\n**KI** kan forklare godt, men også finne på både fakta og kilder. Be om kilden, åpne den, og se om den finnes og sier det samme." },
    { t: "Gode steder å begynne: **helsenorge.no**, **helsedirektoratet.no**, **mattilsynet.no**, **matportalen.no**, **matvaretabellen.no**, **snl.no** og **ung.no**.\n\nGir råd om mat deg uro eller dårlig samvittighet, er det ikke deg det er noe galt med. Snakk med en voksen du stoler på eller helsesykepleieren. Du kan også ringe Alarmtelefonen på **116 111**, gratis hele døgnet." },
    { t: "**Gjør dette i praksis:** Finn en påstand om mat i en video, en annonse eller en overskrift. Skriv tre linjer: Hvem? Hvorfor? Hvordan vet de det? Finn så én uavhengig kilde, og avgjør: stemmer, stemmer ikke, eller vet vi ikke nok?" }
  ],
  V: { Q: 3.2, S: 1.3, Y: .8, K: .6 }, X: [[2.6, 1, 5, kildeQ], [.7, 2, 5, kildeSort], [1.3, 1, 5, myteQ]],
  S: [{ n: [1, 4], sp: "Er dette et tegn på en god kilde, eller et varselsignal?", k: ["Godt tegn", "Varselsignal"], hint: "Er avsenderen åpen, og kan du sjekke det de sier?", t: `0 # forfatteren står med navn og utdanning
0 # det står når teksten ble oppdatert
0 # teksten viser til studier du kan slå opp
0 # det står hva forskerne ikke vet
0 # flere uavhengige kilder sier det samme
0 # tallene kommer med forklaring på hvem som ble spurt
1 # du må kjøpe varen for å få vite mer
1 # «virker for alle på tre dager»
1 # ingen vet hvem som har skrevet det
1 # «dette vil ikke ekspertene at du skal vite»
1 # rabattkode rett under rådet
1 # skumle bilder og mange utropstegn` }, { n: [2, 5], sp: "Er setningen fakta som kan sjekkes, eller en mening?", k: ["Fakta som kan sjekkes", "Mening"], hint: "Kan du måle det, eller handler det om hva noen synes?", t: `0 # Laks har mer vitamin D enn torsk.
0 # Fiber finnes i havregryn.
0 # En liter cola har omtrent 106 gram sukker.
0 # Brød har mer karbohydrat enn egg.
0 # Aldersgrensen på energidrikk er 16 år.
1 # Laks er den beste fisken.
1 # Brunost passer ikke på vafler.
1 # Skolen burde servere varm mat.
1 # Alle burde lage mat oftere.
1 # Maten så bedre ut før i tiden.` }, { n: [3, 5], sp: "Hvor sterkt er beviset?", k: ["Svakt bevis", "Sterkere bevis"], hint: "Tenk på hvor mange som er med, og om noen har sammenlignet.", t: `0 # Fetteren min ble frisk av ingefær.
0 # En kjendis sier at det virker.
0 # Seks personer prøvde det i en uke.
0 # Produsenten har spurt sine egne kunder.
0 # Mange har delt innlegget.
1 # 40 studier er samlet og vurdert.
1 # 5000 personer ble fulgt i ti år.
1 # To like grupper ble sammenlignet, og de ble trukket tilfeldig.
1 # Tre forskergrupper fikk samme resultat hver for seg.
1 # Fagfolk fra flere land er enige etter å ha gått gjennom forskningen.` }],
  B: `1 # avsender # den som står bak teksten eller videoen
1 # reklame # innhold som skal få deg til å kjøpe noe
1 # påstand # noe som blir sagt å være sant
2 # kildekritikk # å vurdere hvor mye du kan stole på noe
2 # influenser # person med mange følgere som påvirker hva andre velger
2 # uavhengig kilde # en kilde som ikke tjener på svaret
3 # skjult reklame # reklame som ikke er tydelig merket. Det er forbudt
3 # anekdote # én persons historie eller erfaring
3 # klinisk ernæringsfysiolog # beskyttet tittel for en fagperson på mat og sykdom
4 # samarbeidsavtale # når noen får betalt for å vise fram en vare
4 # kunnskapsoppsummering # mange studier samlet og vurdert under ett
4 # utvalg # de personene som er med i en undersøkelse`,
  K: `1 # Du ser en påstand om mat på nettet. Hva gjør du? # stopp opp før du deler|finn ut hvem som sier det|spør hva de vil oppnå|let etter en annen kilde|bestem deg # Det tar to minutter, og du slipper å spre noe som er feil.
2 # Sett bevisene fra svakest til sterkest. # «det virket for meg»|en studie med 10 personer|en studie med 2000 personer|40 gode studier som peker samme vei # Flere personer og flere studier gjør at tilfeldigheter betyr mindre.
3 # Du bruker en KI-tjeneste til fagteksten. Hvordan sjekker du svaret? # still et tydelig spørsmål|be om kilder|åpne kildene og se om de finnes|sammenlign med en offentlig side|skriv med egne ord og oppgi kilden # KI kan finne på kilder som ser ekte ut.
4 # Slik kan en forskningsnyhet bli misvisende. Sett i rekkefølge. # forskerne finner en liten sammenheng|universitetet skriver om funnet|nettavisen lager en spenstig tittel|noen deler bare tittelen|folk tror saken er bevist # For hvert ledd kan forbehold falle bort. Gå tilbake til starten når du kan.`,
  Y: `1 # Den som står bak en tekst, kalles [avsenderen|mottakeren]. Vil avsenderen selge noe, er det [reklame|forskning].
2 # Mange likerklikk viser at noe er [populært|sant]. Om det er sant, må du [sjekke|gjette].
3 # Alle kan kalle seg [kostholdsekspert|klinisk ernæringsfysiolog]. Den andre tittelen er [beskyttet|ulovlig].
4 # En studie med [mange|få] deltakere er vanligvis mer å stole på, fordi [tilfeldigheter|penger] da betyr mindre.
5 # At to ting skjer samtidig, betyr [ikke alltid|alltid] at den ene er [årsaken|kilden] til den andre.`,
  P: `1 # Reklame skal være tydelig merket # Influensere trenger ikke å si fra om reklame
1 # Mange følgere betyr ikke at noen kan faget # Den som har flest følgere, vet mest om mat
2 # Den som selger en vare, kan utelate ulempene # Det er forbudt å lage reklame som bare sier noe positivt
2 # En nettside kan være pen og likevel ta feil # En proff nettside er en sikker kilde
3 # En gratis vare i bytte mot omtale er også reklame # Det er bare reklame hvis noen får penger
3 # Én studie er sjelden nok # Når en studie er publisert, er saken avgjort
4 # Forskere som sier «vi vet ikke sikkert», kan være gode kilder # En ekspert som er usikker, er en dårlig ekspert
4 # KI kan finne på kilder som ikke finnes # KI svarer bare med det som er sant
5 # At noe er naturlig, betyr ikke at det er trygt # Alt som er naturlig, er bra for kroppen`,
  Q: `1 # Hva er det første du bør finne ut når du leser et råd om mat? # Hvem som sier det # Hvor mange som liker det|Hvor lang teksten er|Hvilken farge siden har # Avsenderen forteller mye om hvor kritisk du må lese.
1 # Hvilket ord skal stå på et innlegg noen får betalt for? # Reklame # Tips|Elsker|Dagens # Ordene «reklame» og «annonse» er alltid tydelige nok, sier Forbrukertilsynet.
1 # Hvilke av disse er offentlige kilder om mat? # helsenorge.no|mattilsynet.no # en matblogg|en nettbutikk for kosttilskudd # Offentlige sider er laget for å informere, ikke for å selge.
1 # Hva er en **påstand**? # Noe som blir sagt å være sant # Noe som er bevist|En vare som er på tilbud|En oppskrift # En påstand kan være sann eller usann. Den må undersøkes.
2 # En influenser har fått en proteinbar gratis og viser den fram. Hva er regelen? # Innlegget skal merkes tydelig som reklame # Ingenting kreves når det ikke er betalt med penger~Gratis ting i bytte mot omtale er også reklame.|Det holder med ordet «gave» i liten skrift|Baren må leveres tilbake etterpå # Merket skal synes med en gang du ser innlegget.
2 # Hvorfor er en nettbutikk som selger vitaminer, en svak kilde om hvor mye vitaminer du trenger? # Den tjener på at du kjøper mer # Den har ikke lov til å ha nettside|Vitaminer finnes ikke|Den er alltid gammel # Sjekk heller helsenorge.no.
2 # «9 av 10 anbefaler!» Hva bør du spørre om først? # Hvem og hvor mange er spurt? # Hva heter den siste?|Er 9 et heldig tall?|Hvor gammel er reklamen? # Ti ansatte i firmaet er noe helt annet enn tusen tilfeldige.
2 # Hvilken setning lyder mest som god forskning? # «Resultatene tyder på en liten forskjell» # «Dette er endelig bevist én gang for alle»|«Ekspertene er sjokkert over resultatet»|«Du vil ikke tro hva forskerne fant!» # Forskere er forsiktige med ordene, for de vet at de kan ta feil.
3 # En studie om frokost er betalt av et firma som selger frokostblanding. Hva er rimelig å tenke? # Den kan være riktig, men bør sjekkes mot andre # Den må være feil, for firmaet har betalt|Den er ekstra sikker, for firmaet kan frokost|Hvem som betaler, har aldri noe å si # Se om uavhengige forskere har funnet det samme.
3 # Hvorfor er «jeg sluttet med melk, og kvisene forsvant» et svakt bevis? # Mye annet kan ha endret seg samtidig # Fordi kviser ikke finnes|Fordi melk alltid gir kviser|Fordi bare voksne kan ha erfaringer # Kviser kommer og går av seg selv. For å vite må man sammenligne mange, med og uten melk.
3 # Overskriften er: «Kaffe gjør deg gammel!» Artikkelen sier: «Kaffedrikkere i studien var litt eldre.» Hva har gått galt? # Sammenheng er gjort om til årsak # Tallene i artikkelen er regnet feil|Overskriften gjelder en annen studie|Forskerne har glemt å spørre unge # Eldre folk drikker kanskje mer kaffe. Da er det alderen som kommer først.
3 # Hvem kan bruke tittelen **klinisk ernæringsfysiolog**? # Bare den som har godkjent utdanning # Alle som liker mat|Alle med over 10 000 følgere|Alle som har tatt et helgekurs # Tittelen er beskyttet. «Kostholdsekspert» kan derimot hvem som helst kalle seg.
4 # To kilder sier det motsatte om egg. Den ene er fra 1995, den andre fra 2024. Hva gjør du? # Ser om den nye bygger på mer forskning # Velger den eldste, for den har vart lengst|Velger den du er mest enig med|Skriver at ingen vet noe om egg # Ny kunnskap kan endre råd. Ny er likevel ikke det samme som riktig, så se på grunnlaget.
4 # Hvorfor er reglene strengere når reklamen er rettet mot barn og unge? # Yngre gjennomskuer reklame dårligere # Barn har mest penger|Voksne ser aldri reklame|Barn har ikke lov til å kjøpe noe # Fra oktober 2025 kan ikke usunn mat og drikke markedsføres mot noen under 18 år.
4 # Du spør en KI-tjeneste, og den viser til «Hansen, 2019». Du finner ikke studien noe sted. Hva er mest sannsynlig? # KI-en har funnet på kilden # Studien er hemmelig|Studien er skrevet på et annet språk|Studien er for gammel til å ligge på nettet # Bruk bare kilder du selv har åpnet.
4 # En video sier at gurkemeie «kan bidra til» god helse. Hvorfor er ordene valgt slik? # De lover lite, men høres ut som et løfte # De betyr at det er bevist|De er påbudt i alle videoer|De viser at gurkemeie er medisin # Reklame kan bare bruke helsepåstander som er godkjent. Vage ord er en måte å komme rundt på. # # b:krydderveien
5 # Du vil undersøke om elever konsentrerer seg bedre etter lunsj. Hva gjør undersøkelsen **mer** pålitelig? # flere klasser er med|samme test før og etter|noen klasser fungerer som sammenligning # læreren velger de flinkeste|elevene får vite hva du håper å finne # Like forhold og en gruppe å sammenligne med gjør at du kan stole mer på svaret.
5 # Et firma skriver: «Yoghurten vår har 50 % mindre sukker!» Hva mangler du for å vurdere det? # Mindre enn hva # Hvor mange som har smakt den|Hvilken farge begeret har|Når firmaet ble startet # Mindre enn før, eller mindre enn en annen vare? Les tallet for sukkerarter per 100 gram. # # m:yoghurt
5 # Fagfolk er uenige om en detalj i et kostråd. Hva er den beste tolkningen? # Uenighet om detaljer er vanlig når kunnskap bygges # Da er rådene ikke til å stole på i det hele tatt|Da kan vi like gjerne velge det rådet vi liker best|Da må en av fagfolkene ha fått betalt for å lyve # De kan være helt enige om hovedlinjene, for eksempel mer grønt og fullkorn.
5 # Hvilket spørsmål er best å stille når noen sier «forskning viser at …»? # Hvilken forskning? # Hvor får jeg kjøpt det?|Hvor mange er enige med deg?|Er du sikker? # Den som har en kilde, kan vise den. Da kan du sjekke selv.`
});

/* ============================== 11. NORSK LANDBRUK ============================== */
const SELV = [["melk", "melk"], ["kjøtt", "kjott"], ["egg", "egg"], ["poteter", "potet"], ["grønnsaker", "gront"], ["matkorn", "korn"], ["frukt og bær", "frukt"]];
const selvQ = (r, n) => {
  const v = r.hel(1, 3), S = F.MATTALL.selv;
  if (v === 1) { const [navn, k] = r.av(SELV), kg = r.av([100, 200, 50]); return { type: "tall", sp: `Omtrent **${S[k]} %** av ${navn === "matkorn" ? "matkornet" : navn === "melk" ? "melka" : navn === "kjøtt" ? "kjøttet" : navn === "egg" ? "eggene" : navn === "poteter" ? "potetene" : navn === "grønnsaker" ? "grønnsakene" : "frukten og bærene"} vi spiser i Norge, er norsk (${S.aar}). Hvor mange prosent kommer da fra **andre land**?`, svar: 100 - S[k], enhet: "%", losning: `100 − ${S[k]} = **${100 - S[k]} %**. ${k === "egg" ? "Høner kan holdes inne i hele landet, også der det er for kaldt for korn." : S[k] > 90 ? "Gras vokser godt i hele landet, og det blir til melk og kjøtt." : S[k] < 35 ? "Klimaet og jorda setter grenser, og mye er billigere å importere." : "Resten kommer særlig om vinteren og våren."}`, hint: "Norsk og importert er til sammen 100 %." }; }
  const l = r.trekk(SELV, 4).sort((a, b) => S[b[1]] - S[a[1]]); if (v === 2 && S[l[0][1]] - S[l[1][1]] > 10) return { type: "valg", sp: "Hva er vi **mest** selvforsynte med i Norge?", svar: stor1(l[0][0]), feil: l.slice(1).map(x => stor1(x[0])), losning: `${l.map(x => `${stor1(x[0])}: ${S[x[1]]} %`).join(" · ")} (${S.aar}).`, hint: "Hva kan lages av gras, og hva trenger lang, varm sommer?" };
  const m = l.slice().reverse(); return S[m[1][1]] - S[m[0][1]] > 10 ? { type: "valg", sp: "Hva må vi hente **mest** av fra andre land?", svar: stor1(m[0][0]), feil: m.slice(1).map(x => stor1(x[0])), losning: `Så mye av det vi spiser, er norsk: ${m.map(x => `${x[0]} ${S[x[1]]} %`).join(" · ")} (${S.aar}).`, hint: "Hva trenger lang og varm sommer?" } : selvQ(r, n);
};
const arealQ = (r, n) => {
  const v = r.hel(1, 3), da = r.av([20, 40, 50, 80, 120, 250]);
  if (v === 1) return { type: "tall", sp: `Bønder måler jorda i **dekar**. 1 dekar er 1000 kvadratmeter. Hvor mange kvadratmeter er **${da} dekar**?`, svar: da * 1000, enhet: "m²", losning: `${da} · 1000 = **${tall(da * 1000)} m²**. En vanlig fotballbane er omtrent 7 dekar.`, hint: "Gang med 1000." };
  if (v === 2) { const k = r.av([400, 450, 500]), d = r.av([10, 20, 30, 50]); return { type: "tall", sp: `En bonde høster **${k} kg hvete per dekar**. Hun har ${d} dekar. Hvor mange **tonn** blir det? (1 tonn = 1000 kg)`, fig: figur("s:tresking"), svar: k * d / 1000, enhet: "tonn", hvis: { [tall(k * d)]: "Det er kilo. Del på 1000 for å få tonn." }, losning: `${k} · ${d} = ${tall(k * d)} kg = **${tall(k * d / 1000)} tonn**. Hvor stor avlingen blir, varierer med vær, jord og sort.`, hint: "Finn kilo først, og gjør om til tonn." }; }
  const korn = r.av([200, 300, 600]), br = .5; return { type: "tall", sp: `Et brød trenger omtrent 0,5 kg mel. Vi tenker oss at **${korn} kg sammalt mel** kommer fra ett stykke åker. Hvor mange brød blir det?`, fig: figur("m:sammalt+r:brod"), svar: korn / br, enhet: "brød", losning: `${korn} : 0,5 = **${korn / br} brød**. Med sammalt mel brukes hele kornet, så det blir flere brød av den samme åkeren enn med siktet mel.`, hint: "Hvor mange brød får du av én kilo mel?" };
};
const STEDER = R(`Østlandet og Trøndelag # det meste av kornet # Her er det flate jorder og nok varme om sommeren.
Rogaland # mange av tomatene # Tomatene vokser i oppvarmede drivhus, og fylket har lange tradisjoner for det.
Hardanger # mange av eplene og plommene # Fjorden gir milde vintre, og fjellsidene får mye sol.
fjellet og utmarka # mye av lammekjøttet # Sauene beiter der om sommeren og gjør gras vi ikke kan spise, om til mat.
Finnmark # mye av reinkjøttet # Her er det store vidder, og reindrift er en viktig samisk næring.
Innlandet # mange av potetene # Fylket har mye god jord, og potet er en viktig vekst der.`).map(([s, h, o]) => ({ s, h, o }));
const stedQ = (r, n) => { const uten = r.av(["Innlandet", "Østlandet og Trøndelag"]), l = r.trekk(STEDER.filter(x => x.s !== uten), 4); return n < 3 ? { type: "par", sp: "Hva er området særlig kjent for å produsere?", par: l.map(x => [stor1(x.s), x.h]), losning: l.map(x => `**${stor1(x.s)}:** ${x.h}. ${x.o}`).join("\n") } : { type: "valg", sp: `Hvorfor kommer **${l[0].h}** fra ${l[0].s}?`, svar: l[0].o, feil: l.slice(1).map(x => x.o), losning: `**${stor1(l[0].s)}:** ${l[0].o}`, hint: "Tenk på klima, jord og landskap." }; };
lag({
  id: "mh8-landbruk", kap: "Fra hav og jord", navn: "Norsk landbruk", ikon: "🚜", om: "Hva vi dyrker, hvorfor vi importerer, og hvem som er med fra jord til bord.",
  forklar: () => [
    { t: "Ta en brødskive med gulost og tomat. Hvor kommer den fra? Osten er trolig norsk. Tomaten kan være fra Rogaland eller Spania. Og kornet i brødet? Det er oftere importert enn norsk.\n\nHvorfor er det slik?", f: F.rett("brodskiver") },
    { t: "Bare omtrent **3 prosent** av Norge er jordbruksjord. Resten er fjell, skog, vann og myr. Og bare rundt en tredel av jorda har klima og kvalitet som passer til matkorn.\n\nPå mye av resten vokser det **gras**. Det kan ikke vi spise, men det kan kyr, sauer og geiter.", f: F.sektor([["Fjell, skog, vann og annet", 97], ["Jordbruk", 3]]) },
    { t: "Derfor er vi nesten selvforsynte med melk, egg og kjøtt, mens korn og frukt i stor grad kommer utenfra. Til sammen lages omtrent **41 prosent** av maten vår i Norge, målt i energi (2025). Tallet blir omtrent 36 når vi trekker fra importert dyrefôr.", f: F.bilde("selvforsyning") },
    { t: "Mange er med på veien fra åker til brød. Trykk på leddene. Hvert ledd koster penger, og hvert ledd kan gi svinn.", f: F.bilde("kornvei", { utforsk: true }) },
    { t: "Melk er en kjølekjede. Den er kald fra kua er melket, til du heller den i glasset. På meieriet blir den **pasteurisert**: varmet til 72 grader i 15 sekunder. Da dør bakterier som kan gjøre oss syke, og smaken blir værende.", f: F.bilde("melkvei", { utforsk: true }) },
    { t: "I 1999 var det rundt 70 000 gårdsbruk i Norge. I 2025 var det omtrent 37 000. Jorda drives av færre, større bruk.\n\nStaten bestemmer mye gjennom **tilskudd** til bønder og **toll** på importert mat. Uten det ville mye mat utenfra vært billigere enn den norske.", f: F.utvikling([[1999, 71], [2019, 39], [2025, 37]], { enhet: "tusen bruk" }) },
    { t: "Hvor mye mat bør Norge lage selv? Her er folk uenige, og begge sider har gode argumenter:\n\n**Mer norsk mat** gir beredskap, arbeid i bygdene og jord som holdes i bruk.\n**Mer import** kan gi lavere priser, større utvalg og salg av varer fra land der de vokser best.\n\nHva du mener, handler om verdier. Men fakta må være i orden." },
    { t: "Bygg er kornet som tåler norsk klima best, og det dyrkes langt mot nord. Her får det være hovedperson i en middag der alle råvarene kan komme fra Norge.", f: F.oppskrift({ tittel: "Lun byggsalat med bakte rotgrønnsaker", porsjoner: 4, tid: "50 min", ovn: "210 grader", bilde: F.rett("ovnsgronnsaker"), ting: [[3, "dl", "byggryn (perlebygg)"], [4, "", "gulrøtter"], [0.25, "", "kålrot"], [2, "", "rødløk"], [4, "ss", "rapsolje"], [1, "ts", "salt"], [1, "ss", "eplecidereddik"], [1, "ts", "honning"], [1, "ts", "sennep"], [150, "g", "hvitost i terninger"], [1, "", "potte persille"]], utstyr: ["langpanne", "gryte", "dørslag", "bolle"], steg: ["Sett ovnen på 210 grader. Kok opp 1,5 liter vann med halvparten av saltet.", "Skrell og skjær gulrot, kålrot og løk i like store biter, omtrent 2 cm. Da blir alt ferdig samtidig.", "Vend grønnsakene i halvparten av oljen og resten av saltet. Bak i 30 minutter. Snu dem én gang.", "Kok byggrynene så lenge det står på pakka, ofte 25–30 minutter. Hell av vannet.", "Visp sammen resten av oljen, eddik, honning og sennep.", "Vend alt sammen med ost og persille. Server lunt."], tips: "Bygg har gluten. Bruk kokte poteter eller ris hvis noen har cøliaki. Uten ost, men med bønner, blir den vegansk når du bytter honningen med sirup." }) },
    { t: "**Gjør dette på kjøkkenet:** Finn fem råvarer i butikken, og se etter opprinnelsesland. Hvor mange er norske? Prøv å gjøre det i august og igjen i mars, og sammenlign." }
  ],
  V: { Q: 3.2, I: 1.6, S: 1.4 }, X: [[1.7, 1, 5, selvQ], [1, 2, 5, arealQ], [.8, 1, 5, stedQ]],
  I: [{ b: "kornvei", lett: 1, n: [1, 3], sp: "Hvilket ledd viser ruta med spørsmålstegnet?", d: `1 # aker # åkeren # Kornet sås om våren og vokser hele sommeren.
2 # tresking # treskingen # Maskinen skiller kornene fra strået.
1 # molle # mølla # Kornet males og siktes til mel.
1 # bakeri # bakeriet # Mel blir til deig og brød.
1 # butikkbrod # butikken # Her velger kundene mellom fint og grovt.
1 # brodmat # brødskiva # Siste ledd før munnen.` }, { b: "melkvei", lett: 1, n: [1, 4], sp: "Hvilket ledd viser ruta med spørsmålstegnet?", d: `1 # kubeite # kua på beite # Gras blir til melk.
1 # melking # melkingen # Melka går rett til en kald tank på gården.
2 # tankbilen # tankbilen # Den frakter melka kald til meieriet.
2 # meieri # meieriet # Her blir melka pasteurisert og homogenisert.
2 # butikkmelk # kjøledisken # Her skal det være 4 grader eller kaldere.` }, { b: "kjottvei", lett: 1, n: [2, 5], sp: "Hvilket ledd viser ruta med spørsmålstegnet?", d: `2 # gaarden # gården # Dyra fôres og stelles av bonden.
2 # dyretransport # transporten # Dyra kjøres, og reglene sier hvor lenge det kan vare.
2 # slakteri # slakteriet # Veterinærer fra Mattilsynet kontrollerer dyra.
3 # kjottforedling # foredlingen # Kjøttet skjæres ned og blir til filet, deig og pølser.
2 # butikkjott # butikken # Pakkene er merket med land og dato.` }],
  S: [{ n: [1, 3], sp: "Er dette vanligvis norsk eller importert i butikken?", k: ["Vanligvis norsk", "Importert"], hint: "Hva klarer seg i norsk klima, og hva trenger lang varme?", t: `0 # melk
0 # egg
0 # poteter om høsten
0 # svinekjøtt
0 # kålrot
0 # gulost # Mye ost er norsk, men butikkene har også ost fra mange andre land.
1 # bananer
1 # ris
1 # appelsiner
1 # avokado
1 # kakao
1 # kaffe
1 # mango` }, { n: [2, 5], sp: "Hvem i kjeden gjør jobben?", k: ["Bonden", "Industrien", "Butikken"], hint: "Dyrke, lage om eller selge?", t: `0 # sår korn om våren
0 # melker kyr
0 # gjødsler jorda
0 # reparerer gjerder på beitet
1 # pasteuriserer melk
1 # maler korn til mel
1 # lager ost av melk
1 # skjærer ned kjøtt
2 # setter prisen på hylla
2 # velger hva som står i øyehøyde
2 # setter ned prisen på varer med kort dato` }, { n: [3, 5], sp: "Taler argumentet for **mer norsk** matproduksjon, eller for **mer import**?", k: ["For mer norsk", "For mer import"], hint: "Du trenger ikke være enig. Hvem ville brukt argumentet?", t: `0 # Vi trenger mat hvis grensene stenges.
0 # Jord som ikke brukes, gror igjen.
0 # Gårdene gir arbeid i bygdene.
0 # Vi kan selv bestemme reglene for dyrevelferd.
0 # Beite holder landskapet åpent.
1 # Mange varer er billigere utenfra.
1 # Frukt vokser bedre i varmere land.
1 # Handel gir bønder i andre land inntekt.
1 # Kundene får flere varer å velge mellom.
1 # Dårlig vær i Norge betyr mindre når vi handler med flere land.` }],
  B: `1 # landbruk # jordbruk, husdyrhold og skogbruk
1 # husdyr # dyr som holdes på gård, som kyr, sauer og høner
1 # råvare # mat før den er blitt til en ferdig vare
2 # selvforsyning # hvor stor del av maten vår vi lager selv
2 # import # varer vi kjøper fra andre land
2 # beite # område der dyr spiser gras
2 # pasteurisering # melka varmes til 72 grader i 15 sekunder, så bakterier dør
3 # kraftfôr # dyrefôr med mye energi, laget av blant annet korn og soya
3 # tilskudd # penger staten betaler, for eksempel til bønder
3 # toll # avgift på varer som kommer inn i landet
4 # drøvtygger # dyr med flere mager som kan leve av gras
4 # homogenisering # fettet i melka deles i små dråper, så fløten ikke flyter opp
4 # utmark # skog og fjell der dyr kan beite, men som ikke er dyrket`,
  K: `1 # Fra korn til brødskive. Sett leddene i rekkefølge. # bonden sår|kornet treskes|mølla maler|bakeriet baker|butikken selger # Hvert ledd gjør noe med varen og legger på litt i prisen.
2 # Fra ku til glass. # kua melkes|melka kjøles på gården|tankbilen henter|meieriet pasteuriserer|kartongene kjøres til butikken # Melka holdes kald hele veien bortsett fra de sekundene den pasteuriseres.
3 # Fra melk til gulost. # melka får syrekultur og løype|ostemassen skjæres i små biter|mysen renner av|osten presses|den ligger i saltlake|den modnes på lager # Løype får melkeproteinet til å stivne. Mysen kan bli til brunost.
4 # Fra jord til potetmos. # settepoteter legges i jorda om våren|planten vokser over bakken|knollene blir store under jorda|potetene høstes|de sorteres og lagres mørkt|de kokes og moses # Knollen er plantens matlager, og derfor er den full av stivelse.
5 # Tørken ødelegger kornet i et land som eksporterer mye. Hva kan skje i Norge? # det blir mindre korn på verdensmarkedet|prisen på korn stiger|møllene betaler mer|bakeriene setter opp prisen|brødet blir dyrere i butikken # Fordi vi importerer mye matkorn, merker vi hva som skjer andre steder.`,
  Y: `1 # Melk, egg og kjøtt er for det meste [norsk|importert]. Frukt er for det meste [importert|norsk].
2 # Kua er en [drøvtygger|alteter]. Den kan leve av [gras|bare korn], som mennesker ikke kan fordøye.
3 # Staten støtter bøndene med [tilskudd|import]. Varer utenfra kan få [toll|løype], så de blir dyrere.
4 # Bare rundt [3|30|60] prosent av Norge er jordbruksjord. Mye av den passer best til [gras|matkorn].
5 # Når importert fôr trekkes fra, blir selvforsyningen [lavere|høyere]. Da teller vi bare mat laget med [norske|billige] ressurser.`,
  P: `1 # Det meste av melka vi drikker, er norsk # Vi importerer det meste av melka vår
1 # Poteter vokser under jorda # Poteter vokser på busker
2 # Bygg tåler kjølig klima godt # Ris er det vanligste kornet i Norge
2 # Pasteurisert melk er varmet opp kort # Pasteurisert melk er tilsatt kjemikalier
3 # Antall gårdsbruk har gått ned # Det blir stadig flere gårdsbruk i Norge
3 # Mye norsk jord egner seg bedre til gras enn til korn # Vi kunne lett dyrket korn overalt hvis vi ville
4 # Norske dyr får også noe importert fôr # Alt norske dyr spiser, er dyrket i Norge
4 # Beitedyr lager mat av gras vi ikke kan spise # Alt areal dyr beiter på, kunne vært kornåker
5 # Hvor mye mat Norge bør lage selv, er et politisk spørsmål # Det finnes ett riktig svar på hvor selvforsynt Norge bør være`,
  Q: `1 # Hvilken av disse kan dyrkes ute i Norge? # Kålrot # Banan|Kaffe|Appelsin # Kålrot tåler kulde og kan lagres hele vinteren. # # m:kalrot
1 # Hva lages på mølla? # Mel # Melk|Smør|Egg # Kornet males og siktes. # # s:molle
1 # Hva spiser kyr aller mest av? # Gras # Epler|Fisk|Brød # De får gras på beite om sommeren og surfôr, altså syrnet gras, om vinteren. Mange får kraftfôr i tillegg. # # s:kubeite
1 # Hvor blir melka pasteurisert? # På meieriet # I butikken|På mølla|Hjemme på kjøkkenet # 72 grader i 15 sekunder, og så raskt ned til 4 grader. # # s:meieri
2 # Hvilket kornslag dyrkes det mest av i Norge? # Bygg # Hvete|Rug|Ris # Omtrent halvparten av kornarealet er bygg. Det meste blir dyrefôr. # # m:byggryn
2 # Hvorfor kan gulrøtter være norske også i februar? # De lagres kaldt og fuktig fra høsten # De vokser under snøen|De dyrkes i kjellere|De fryses og tines # Rotgrønnsaker, kål og løk tåler lagring godt. # # m:gulrot
2 # Hva betyr det at Norge er **selvforsynt** med noe? # At vi lager like mye som vi bruker # At vi ikke spiser det|At vi kjøper alt i utlandet|At alle dyrker det selv # Vi er nesten selvforsynt med melk, egg og kjøtt.
2 # Hvem kontrollerer at dyr på gård og slakteri har det forsvarlig? # Mattilsynet # Forbrukertilsynet|Butikkene|Skattekontoret # Mattilsynet passer på mattrygghet, plantehelse og dyrevelferd. # # s:slakteri
3 # Hvorfor importerer vi så mye korn til brød? # Lite av jorda passer til matkorn av god nok kvalitet # Norske møller er stengt|Korn kan ikke lagres|Brød spises bare til jul # Kornet trenger en lang nok og tørr nok sensommer. I våte år går mye av hveten til fôr. # # s:aker
3 # Hvorfor blir maten dyrere for hvert ledd i kjeden? # Alle ledd har arbeid, lokaler og transport å betale # Maten blir tyngre underveis|Hvert ledd legger i mer salt|Staten eier alle ledd # Bonden, industrien, transporten og butikken skal alle ha sin del av prisen. # # b:kornvei
3 # Hva kan skje med beitet i fjellet når dyra blir borte? # Busker og trær vokser opp # Det blir til åker av seg selv|Snøen blir liggende om sommeren|Graset blir til korn # Dette kalles gjengroing. Noen planter og insekter trenger åpne beiter.
3 # Kyr får ofte kraftfôr i tillegg til gras. Hva er en grunn til det? # Det gir mer melk # Det gjør melka sur|Gras er giftig|Det er forbudt med bare gras # Noe av fôret er importert, blant annet soya. Derfor finnes det to tall for selvforsyning.
4 # Tallet for selvforsyning er 41 %, men 36 % når fôret er regnet med. Hvorfor er de ulike? # Noe av dyrefôret er dyrket i andre land # Det ene tallet er feil|Fisken er talt dobbelt|Tallene er fra hver sin ukedag # Uten importert fôr hadde vi hatt mindre norsk melk, egg og kjøtt. # # b:selvforsyning
4 # Hva er en ulempe ved toll på importerte tomater? # De kan bli dyrere for kundene # Norske tomater blir røde|Butikkene må selge dem gratis|Det blir mindre arbeid på norske gårder # Fordelen er at norske dyrkere kan selge sine. Toll er alltid en avveining. # # m:tomat
4 # Færre og større gårder: Hva er et argument **for** denne utviklingen? # Maskinene brukes mer, så maten blir billigere å lage # Flere bygder får nye naboer|Alle små jorder blir brukt|Bøndene får lengre vei til jordene # Et argument mot er at små og bratte jorder går ut av bruk.
4 # Hvorfor kan **bygg** være et lurt korn å spise mer av i Norge? # Det tåler klimaet og kan dyrkes langt mot nord # Det har mest sukker|Det er uten gluten|Det vokser i drivhus # Bygg har også mye løselig fiber. Den som har cøliaki, må likevel la det være. # # m:byggryn
5 # Klassen skal lage en helnorsk middag i mars. Hvilken er lettest å få til? # Fiskekaker, poteter og råkost av kål og gulrot # Fersk mais og jordbær|Avokado og reker|Risotto med asparges # Poteter, kål og gulrot kommer fra lager. Fisk finnes hele året. # # r:fiskekaker
5 # Sauene på fjellet: Hvilket utsagn tar med **begge** sider? # «De lager mat av gras, men slipper ut metan» # «Sau er alltid best for naturen»|«Sau er det verste vi har»|«Sauer spiser bare ugress» # Når du drøfter, viser du fordeler og ulemper før du konkluderer. # # m:lammekjott
5 # En by vil bygge boliger på et kornjorde. Hva er det viktigste motargumentet i matdebatten? # God jord er knapp og kan ikke lages på nytt # Korn er finere enn hus|Boliger er forbudt|Det er for lite vann i byen # Et argument for er at folk trenger steder å bo. Slike saker avgjøres av politikere. # # s:aker
5 # Et skilt i butikken sier «Laget i Norge» på en ferdigpizza. Hva kan du **ikke** vite sikkert? # At råvarene er norske # At noen har satt den sammen i Norge|At den er en matvare|At den er laget et sted # Ost, tomat og korn kan komme fra mange land. Et opprinnelsesmerke som krever norske råvarer, sier mer. # # r:pizza`
});

/* ============================== 12. FISKE OG OPPDRETT ============================== */
const BRUK = R(`garn # et nett som står stille i vannet, der fisken setter seg fast i maskene
line # et langt tau med mange kroker og agn
teine # et bur med åpning som er lett å finne inn i og vanskelig å finne ut av
trål # en stor pose av nett som trekkes etter båten
not # et stort nett som legges i ring rundt en stim og snurpes sammen
juksa # en snor med noen få kroker som trekkes opp og ned`).map(([n, f]) => ({ n, f }));
const brukQ = (r, n) => { const l = r.trekk(BRUK, 4), x = l[0]; return r.sjanse(.4) ? { type: "par", sp: "Hvordan virker redskapene fiskerne bruker?", par: l.map(y => [stor1(y.n), y.f]), losning: l.map(y => `**${stor1(y.n)}:** ${pkt(y.f)}`).join("\n") } : r.sjanse(.5) ? { type: "valg", sp: `Hvilket fiskeredskap er dette?\n\n{lilla:«${stor1(x.f)}»}`, svar: stor1(x.n), feil: l.slice(1).map(y => stor1(y.n)), losning: `**${stor1(x.n)}:** ${pkt(x.f)}`, hint: "Står redskapet stille, blir det trukket, eller lokker det med agn?" } : { type: "valg", sp: `Hva er **${x.n}**?`, svar: stor1(x.f), feil: l.slice(1).map(y => stor1(y.f)), losning: `**${stor1(x.n)}:** ${pkt(x.f)}`, hint: "Tenk på om du har sett ordet i en fiskehistorie eller ved en brygge." }; };
const kvoteQ = (r, n) => {
  const v = r.hel(1, 3);
  if (v === 1) { const t = r.av([12, 15, 18, 20, 25]), k = t * r.hel(5, 9), x = r.hel(2, 4); return { type: "tall", sp: `En båt har en kvote på **${k} tonn** torsk. Den har hatt ${x} turer og tatt ${t} tonn hver gang. Hvor mye er igjen av kvoten?`, fig: figur("s:fiskebaat"), svar: k - t * x, enhet: "tonn", losning: `${x} · ${t} = ${t * x} tonn er tatt. ${k} − ${t * x} = **${k - t * x} tonn** igjen. Når kvoten er brukt opp, må fisket etter torsk stoppe.`, hint: "Hvor mye er fisket til nå?" }; }
  if (v === 2) { const s = r.av([2, 3, 4, 5]), p = r.av([55, 60, 65]); return { type: "tall", sp: `En laks veier **${s} kg**. I denne oppgaven blir **${p} %** av den til filet. Hvor mange kilo filet blir det?`, fig: figur("m:laks"), svar: runde(s * p / 100, 2), enhet: "kg", losning: `${p} % av ${s} kg = ${tall(p / 100)} · ${s} = **${tall(runde(s * p / 100, 2))} kg**. Bein og hode kan bli til kraft, og resten kan bli til olje og fôr.`, hint: `Finn 10 % av ${s} kg først.` }; }
  const el = r.av([12, 20, 24, 28]), g = r.av([125, 150]); return { type: "tall", sp: `Klassen lager fiskesuppe til **${el} personer** og regner **${g} g** fisk til hver. Hvor mange kilo fisk trenger dere?`, fig: figur("r:fiskesuppe"), svar: el * g / 1000, enhet: "kg", hvis: { [tall(el * g)]: "Det er gram. Del på 1000." }, losning: `${el} · ${g} g = ${tall(el * g)} g = **${tall(el * g / 1000)} kg**.`, hint: "Regn ut i gram, og gjør om til kilo." };
};
const eksportQ = (r, n) => {
  const v = r.hel(1, 4);
  if (v === 1) return { type: "tall", sp: "I 2025 solgte Norge **2,8 millioner tonn** sjømat til andre land. Omtrent **1,4 millioner tonn** av det var laks. Hvor mange prosent er det?", fig: figur("m:laks"), svar: 50, tol: 1, enhet: "%", losning: "1,4 : 2,8 = 0,5 = **50 %**. Halvparten av vekten var altså laks.", hint: "Hvor mange ganger går 1,4 opp i 2,8?" };
  if (v === 2) return { type: "tall", sp: "Norsk sjømateksport var verdt **74,5 milliarder** kroner i 2015 og **181,5 milliarder** i 2025. Hvor mange milliarder økte den med?", svar: 107, enhet: "milliarder", losning: "181,5 − 74,5 = **107 milliarder kroner**. Både prisene og mengden laks har økt.", hint: "Trekk det gamle tallet fra det nye." };
  if (v === 3) { const a = r.av([100, 200, 1000]); return { type: "tall", sp: `I 2025 døde **14,2 %** av laksen i norske anlegg i sjøen (Veterinærinstituttet). Hvor mange er det av **${tall(a)} laks**? Rund av til en hel.`, fig: figur("s:merd"), svar: Math.round(a * .142), tol: .51, enhet: "laks", losning: `0,142 · ${tall(a)} = ${tall(runde(a * .142, 1))}, altså omtrent **${Math.round(a * .142)}**. Tallet var 16,7 % i 2023. Det går ned, men mange mener at det fortsatt er altfor høyt.`, hint: "14,2 % er det samme som 0,142." }; }
  return { type: "valg", sp: "Diagrammet viser hvor mange prosent av oppdrettslaksen som døde i sjøen hvert år. Hva viser det?", fig: F.soyler([["2023", 16.7], ["2024", 15.4], ["2025", 14.2]], { over: true }), svar: "Andelen har gått ned to år på rad", feil: ["Andelen er halvert", "Andelen har økt hvert år", "Det dør ingen laks lenger"], losning: "16,7 → 15,4 → 14,2 %. Det er en nedgang på 2,5 prosentpoeng, men langt fra en halvering.", hint: "Sammenlign høyden på søylene, og les tallene." };
};
const SESONG = R(`skrei # januar til april # Skreien er torsk som svømmer fra Barentshavet til Lofoten for å gyte.
makrell # sommeren # Makrellen kommer inn til kysten når vannet blir varmt.
krabbe # høsten # Da er krabben full av mat etter sommeren.
oppdrettslaks # hele året # Laksen i merdene kan slaktes når markedet vil ha den.`).map(([f, t, h]) => ({ f, t, h }));
const sesQ = (r, n) => { const x = r.av(SESONG); return { type: "valg", sp: `Når er det **best sesong** for ${x.f}?`, svar: stor1(x.t), feil: SESONG.filter(y => y !== x).map(y => stor1(y.t)), losning: `**${stor1(x.t)}.** ${x.h}`, hint: "Er det en villfisk som vandrer, eller en som bor i merd?" }; };
lag({
  id: "mh8-havet", kap: "Fra hav og jord", navn: "Fiske og oppdrett", ikon: "🐟", om: "Hvordan sjømaten kommer på land, og hva folk er uenige om.",
  forklar: () => [
    { t: "Norge har en av verdens lengste kystlinjer og en liten befolkning. Vi henter mye mer mat ut av havet enn vi klarer å spise. Derfor blir det meste solgt til andre land.\n\nI 2025 eksporterte vi sjømat for 181,5 milliarder kroner. Bare olje og gass er en større eksportvare.", f: F.bilde("lokalt", { navn: ["sjo"] }) },
    { t: "Sjømat kommer fra to næringer. **Fiske** er å høste vill fisk. **Oppdrett** er å ale opp fisk i merder. Trykk på veien til villfisken. Fisken må holdes kald og gå fort, for den blir dårlig raskere enn kjøtt.", f: F.bilde("fiskevei", { utforsk: true }) },
    { t: "Fiskerne velger redskap etter hva de skal ha. **Garn** står stille, **line** har kroker, **teine** er et bur, **not** ringer inn en stim, og **trål** trekkes etter båten.\n\nFår de noe annet enn det de er ute etter, kalles det **bifangst**.", f: rad([[F.kjedesteg("fiskebaat"), "sjarken legger garn"]], 220) },
    { t: "Hvis alle fisket så mye de ville, kunne bestanden forsvinne. Det skjedde nesten med silda på slutten av 1960-tallet.\n\nNå regner havforskere ut hvor mye fisk det er. Så bestemmer myndighetene en **kvote**: hvor mye det er lov til å ta. Målet er å høste uten å tømme.", f: F.flyt(["Forskerne teller", "Kvoten bestemmes", "Fiskerne fisker", "Nok fisk får gyte"], { ring: true }) },
    { t: "**Laksen** begynner livet i ferskvann på land. Når den er klar for saltvann, heter den *smolt* og settes ut i merden. Den slaktes når den veier fire til fem kilo. Trykk på stegene.", f: F.bilde("laksevei", { utforsk: true }) },
    { t: "Oppdrett er en stor næring, og folk er uenige om hvor stor den bør være. Se på begge sider før du bestemmer deg.", f: F.tabell([["Fordeler folk peker på", "Problemer folk peker på"], ["arbeid langs kysten", "lakselus som smitter til villaks"], ["mye mat med omega-3", "14 % av fisken døde i sjøen i 2025"], ["lavere utslipp enn storfekjøtt", "rømt laks blander seg med villaks"], ["store inntekter fra eksport", "noe av fôret er importert soya"]]) },
    { t: "Merker kan hjelpe når du velger. **MSC** gjelder vill fisk fra bestander som blir forvaltet godt. **ASC** gjelder oppdrett som følger strengere krav til miljø og arbeid. På pakka skal det også stå om fisken er fisket eller oppdrettet, og hvor." },
    { t: "Fisk stivner ved lav temperatur og trenger bare noen minutter. Derfor kommer den i suppa helt til slutt.", f: F.oppskrift({ tittel: "Fiskesuppe med rotgrønnsaker", porsjoner: 4, tid: "35 min", bilde: F.rett("fiskesuppe"), ting: [[400, "g", "sei eller torsk"], [2, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk eller en bit purre"], [1, "ss", "rapsolje"], [8, "dl", "fiske- eller grønnsakskraft"], [1.5, "dl", "matfløte"], [0.5, "", "sitron"], [2, "ss", "hakket dill eller gressløk"], ["", "", "salt"]], utstyr: ["gryte", "skjærefjøl til grønt", "skjærefjøl til fisk"], steg: ["Skjær poteter og gulrøtter i små terninger, og løken i tynne skiver.", "Fres løken blank i oljen. Ha i poteter, gulrøtter og kraft.", "Kok under lokk i 10–12 minutter, til grønnsakene er møre.", "Skjær fisken i terninger på 2–3 cm på sin egen fjøl. Vask hender og redskaper etterpå.", "Ha i fløten, og gi suppa et oppkok. Trekk gryta av varmen, og ha i fisken. La den trekke i 3–4 minutter, til den flaker seg.", "Smak til med sitron og salt. Dryss på urter."], tips: "Kraft er ofte salt nok, så smak før du salter. Bruk havrefløte hvis noen ikke tåler melk. Er noen allergiske mot fisk, lager du en egen gryte med bønner." }) },
    { t: "**Gjør dette på kjøkkenet:** Prøv en fisk du sjelden spiser. Sei er mager, billig og god i panna. Se på pakka: Er den fisket eller oppdrettet, og hvor?" }
  ],
  V: { Q: 3.2, I: 1.4, S: 1.4 }, X: [[1.1, 1, 4, brukQ], [1, 2, 5, kvoteQ], [1, 3, 5, eksportQ], [.6, 1, 3, sesQ]],
  I: [{ b: "fiskevei", lett: 1, n: [1, 3], sp: "Hvilket ledd viser ruta med spørsmålstegnet?", d: `1 # fiskebaat # fiskebåten # Her blir fisken fanget og lagt på is.
2 # fiskemottak # fiskemottaket # Fisken veies, og mottaket kjøper den av fiskeren.
2 # fiskeforedling # foredlingen # Fisken blir skåret til filet.
2 # kjolebil # kjølebilen # Den holder fisken kald på veien.
1 # fiskedisk # fiskedisken # Her ligger fisken på is til kundene.
1 # fiskemiddag # middagen # Siste stopp på veien.` }, { b: "laksevei", n: [2, 5], sp: "Hvilket ledd viser ruta med spørsmålstegnet?", d: `2 # settefisk # settefiskanlegget # Små laks vokser opp i ferskvann på land.
2 # merd # merden # Laksen vokser i en stor notpose i sjøen.
3 # lakseforedling # foredlingen # Laksen slaktes, renses og skjæres til filet.
3 # kjolebil # kjølebilen # Mye laks kjøres kaldt til andre land.
2 # butikklaks # butikken # Pakka skal vise at laksen er oppdrettet.` }],
  S: [{ n: [1, 4], sp: "Er fisken **mager** eller **fet**?", k: ["Mager", "Fet"], hint: "Fet fisk har fettet i kjøttet. Mager fisk har det i leveren.", t: `0 # torsk
0 # sei
0 # hyse
0 # lyr
0 # skrei # Skrei er torsk på gytevandring.
1 # laks
1 # ørret
1 # makrell
1 # sild
1 # røye` }, { n: [1, 4], sp: "Hører dette til fiske etter vill fisk, eller til oppdrett?", k: ["Fiske", "Oppdrett"], hint: "Fanger man noe som lever fritt, eller passer man på dyr hele livet?", t: `0 # kvote
0 # garn
0 # bifangst
0 # skreisesong
0 # sjark
0 # trål
1 # merd
1 # fôring hver dag
1 # smolt settes ut
1 # settefiskanlegg
1 # telling av lakselus på fisken` }, { n: [3, 5], sp: "Taler argumentet **for** mer lakseoppdrett eller **imot**?", k: ["For", "Imot"], hint: "Du trenger ikke være enig. Hvem ville brukt argumentet?", t: `0 # Kommuner langs kysten får arbeidsplasser.
0 # Verden trenger mer mat fra havet.
0 # Laks gir mindre klimagass per kilo enn storfekjøtt.
0 # Eksporten gir Norge store inntekter.
0 # Laks er en god kilde til omega-3.
1 # Lus fra anleggene kan skade villaksen.
1 # Mange fisker dør før de skal slaktes.
1 # Rømt laks kan blande seg med villaks.
1 # Avfall fra anleggene synker til bunnen under merdene.
1 # Noe av fôret kunne vært brukt direkte til mat for mennesker.` }],
  B: `1 # oppdrett # å ale opp fisk i anlegg
1 # filet # fiskestykke uten bein
1 # villfisk # fisk som lever fritt
2 # kvote # hvor mye det er lov til å fiske
2 # merd # en stor notpose i sjøen med fisk i
2 # bifangst # fangst av noe annet enn det man er ute etter
2 # skrei # torsk som vandrer til Lofoten for å gyte
3 # smolt # ung laks som er klar for saltvann
3 # lakselus # en liten parasitt som suger seg fast på laksen
3 # overfiske # å ta så mye fisk at det blir for få igjen
4 # bestand # all fisk av samme art i et område
4 # eksport # varer vi selger til andre land
4 # foredling # å gjøre råvaren om til et ferdig produkt`,
  K: `1 # Villfiskens vei. Sett den i rekkefølge. # båten får fisk i garnet|fisken legges på is|den leveres på mottaket|den blir til filet|den selges i fiskedisken|den blir til middag # Kulden følger fisken hele veien.
2 # Hvordan vokser en oppdrettslaks opp? # rogna klekkes i ferskvann|yngelen vokser på land|den blir smolt og tåler salt|den settes ut i merden|den slaktes ved fire–fem kilo # Fra egg til slakt tar det omtrent to til tre år.
3 # Hvordan styres fisket etter torsk? # forskere undersøker bestanden|de gir råd om hvor mye som kan fiskes|myndighetene setter kvoten|båtene får hver sin del|fangsten veies og meldes inn # Rådet kommer fra forskere, men det er politikere som bestemmer.
4 # Hva kan skje når det fiskes for mye av én art? # båtene tar flere fisk enn det blir født|det blir få gytefisk igjen|bestanden krymper|fisket må stanses|bestanden trenger år på å vokse igjen # Silda ble nesten borte på slutten av 1960-tallet, og det tok rundt tjue år før den var tilbake.`,
  Y: `1 # Vill fisk blir [fanget|alet opp]. Oppdrettsfisk bor i [merder|garn].
2 # En [kvote|kjede] sier hvor mye det er lov til å fiske. Den skal hindre [overfiske|eksport].
3 # Laksen lever først i [ferskvann|saltvann]. Når den tåler sjøen, heter den [smolt|skrei].
4 # Fet fisk har mye [omega-3|fiber] og vitamin [D|C]. Eksempler er laks og [makrell|torsk].
5 # Lakselus er en [parasitt|bakterie]. Mange fisker tett sammen gjør at den sprer seg [lettere|saktere].`,
  P: `1 # Mye av fisken fra Norge selges til andre land # Nesten all norsk fisk spises i Norge
1 # Fisk må holdes kald hele veien # Fisk tåler romtemperatur bedre enn kjøtt
2 # Torsk er en mager fisk # All fisk har like mye fett
2 # Kvoter skal gi nok fisk også i framtiden # Kvoter er laget for at fiskerne skal få fri
3 # Frossen fisk kan være like god som fersk # Frossen fisk har mistet proteinet
3 # Laks er oppdrettet i det meste av Norge # Laksen i butikken er for det meste villfisk
4 # Lus er et problem både for oppdrettsfisk og villfisk # Lakselus finnes bare i oppdrettsanlegg
4 # Dødeligheten i merdene gikk ned fra 2023 til 2025 # Det dør nesten ingen laks i merdene
5 # Både fiske og oppdrett påvirker naturen # Bare oppdrett påvirker havet, fiske gjør det ikke`,
  Q: `1 # Hva heter det når fisk ales opp i anlegg? # Oppdrett # Fiske|Fangst|Jakt # Laks er den vanligste oppdrettsfisken i Norge. # # s:merd
1 # Hvorfor ligger fisken på is i båten og i disken? # Så den holder seg fersk lenger # Så den blir tyngre|Så den blir salt|Så den får blanke øyne igjen # Bakterier og enzymer arbeider sakte når det er rundt null grader. # # s:fiskedisk
1 # Hva er en **merd**? # En notpose i sjøen der fisken vokser # En båt som frakter levende fisk|Et garn som settes ut for villfisk|Et lager på land for frossen fisk # Den henger fra en ring som flyter i overflaten.
1 # Hvilken norsk by er kjent for Fisketorget og lange tradisjoner med fiskehandel? # Bergen # Hamar|Kongsberg|Røros # Tørrfisk fra nord ble solgt i Bergen til kjøpmenn fra Europa i flere hundre år.
2 # Hvorfor får fiskere kvoter? # For at det skal bli nok fisk igjen # For at fisken skal bli dyrere å spise|For at båtene skal bli like store|For at fisken skal vokse i merder # Forskere gir råd om hvor mye bestanden tåler. # # s:fiskebaat
2 # Hva er **skrei**? # Torsk på vandring for å gyte # Ung laks som er klar for sjøen|Sild som blir fisket om høsten|Torsk som er saltet og tørket # Den kommer til Lofoten og Vesterålen fra januar til april. # # m:torsk
2 # Hva er **bifangst**? # Fangst man ikke var ute etter # Den største fisken|Fangst på søndag|Fisk som blir solgt billig # Redskap med riktig maskevidde slipper små fisk ut igjen og gir mindre bifangst.
2 # Når skal fisken i fiskesuppa? # Helt til slutt # Først, sammen med potetene|Halvveis i kokingen|Den skal ikke varmes # Fisken er ferdig på 3–4 minutter i varm suppe. Koker den lenge, faller den fra hverandre. # # r:fiskesuppe
3 # Hvorfor selges så mye norsk fisk til andre land? # Vi er få folk og får svært mye fisk # Norsk lov sier at fisken må selges ut|Fisken passer dårlig til norske retter|Fisken blir bedre av en lang reise # Eksporten gir også mange arbeidsplasser og store inntekter.
3 # Silda ble nesten borte på slutten av 1960-tallet. Hva var hovedgrunnen? # Nye, effektive båter tok for mye # Laksen fra oppdrett spiste den opp|Vannet langs kysten ble for kaldt|Folk sluttet å kjøpe sild i butikken # Det tok rundt tjue år før bestanden var stor igjen. I dag er sildefisket regulert med kvoter. # # m:fisk
3 # Lakselus svekker fisken. Hvorfor er dette et problem også utenfor merdene? # Lusa kan spre seg til villaks og sjøørret # Lusa kan smitte mennesker som bader|Lusa gjør vannet surt i hele fjorden|Lusa spiser opp plankton og alger # Villaksen er blitt sjeldnere og står på den norske rødlista.
3 # Hva må stå på pakka når du kjøper fisk? # om den er fisket eller oppdrettet|hvor den kommer fra # navnet på fiskeren|hvor mange bein den har # Da kan kundene velge ut fra det de synes er viktig.
4 # Hvorfor kan garn med **store** masker være bra for bestanden? # Små fisk slipper ut og kan gyte senere # Store fisk slipper ut og kan gyte senere|Fisken holder seg ferskere i garnet|Garnet fanger flere arter på en gang # Reglene om maskevidde skal gi fisken tid til å bli voksen.
4 # Hva er forskjellen på merkene MSC og ASC? # MSC er for vill fisk, ASC for oppdrett # MSC er norsk, ASC er svensk|MSC er for fersk fisk, ASC for frossen|Det er ingen forskjell # Begge krever at bestemte regler for natur og miljø følges. # # x:fiske
4 # Hvorfor diskuteres **lukkede** anlegg i sjøen eller på land? # De kan gi mindre lus og færre rømninger # De bruker mindre strøm enn merder i sjøen|De gjør at laksen ikke trenger fôr|De er billigere å bygge enn åpne merder # De koster mer og bruker mer strøm. Politikere og næringen er uenige om hvor fort det skal gå. # # s:merd
4 # Laks spiser fôr av både planter og fisk. Hvorfor er det omdiskutert? # Råvarene kunne vært brukt på andre måter # Fôret gjør at laksen mister omega-3|Laksen tåler egentlig ikke planter|Det er forbudt å bruke fisk i fôret # Laksen er flink til å gjøre fôr om til mat, men fôret må også komme fra et sted.
5 # Du skal velge mellom oppdrettslaks og villfanget sei. Hvilket utsagn er mest **balansert**? # «Begge har fordeler. Det kommer an på hva jeg legger vekt på» # «Sei er alltid best, uansett»|«Laks er alltid best, uansett»|«Det er umulig å vite noe om fisk» # Laks har mer omega-3 og D-vitamin. Sei har lavere klimaavtrykk per kilo. Pris og smak teller også. # # m:laks+m:torsk
5 # Forskerne anbefaler lavere torskekvote, men fiskerne trenger inntekt. Hvorfor er saken vanskelig? # Det som er best nå, kan skade framtiden # Forskerne vet ingenting om torsk|Fiskere har ikke lov til å mene noe|Torsken eies av forskerne # For lite fisk om noen år går også ut over fiskerne. Derfor må kort og lang sikt veies mot hverandre.
5 # En annonse sier «100 % naturlig laks». Hva bør du sjekke? # Hva firmaet mener med «naturlig» # Om laksen er like rosa som på bildet|Om firmaet har brukt nok farger|Om laks også finnes i naturen # Ordet sier ikke hvordan laksen har levd. Se heller etter om den er vill eller oppdrettet, og etter merker med krav. # # m:laks
5 # Hvorfor eksporterer Norge mye **hel** fisk som blir til filet i andre land? # Arbeidet er ofte billigere der # Norske kniver er for sløve|Det er ulovlig å lage filet i Norge|Filet kan ikke fryses # Et motargument er at vi mister arbeidsplasser og verdier, og at avskjæret kunne vært brukt her. # # s:fiskeforedling`
});
}
