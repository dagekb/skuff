/* Stjernereisen: naturfag, 8. trinn, del 2: kjemiske forbindelser, reaksjoner og celler. Formatet står i OPPSKRIFT.md, og planen i plan/natur-8.js. */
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
const liten1 = t => t.charAt(0).toLowerCase() + t.slice(1);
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
// uten: { trakt: "rest" } = resten teller ikke som en egen del når trakten skal trykkes på (den ligger oppå). ei: { trakt: "rest" } = de to er aldri gale svar for hverandre (merkene kan forveksles)
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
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
  return ferdighet({ fag: "natur", trinn: 8, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
// Tall med et bestemt antall desimaler (runde(2.345, 1) = 2.3), og et regneoppdrag med tall som svar
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
// Uvanlige svar i «valg»: gale tall som ligner, uten like
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== KJEMISKE FORBINDELSER ============================== */
const IONER = [["Na", "natrium", 1], ["K", "kalium", 1], ["Li", "litium", 1], ["Mg", "magnesium", 2], ["Ca", "kalsium", 2], ["Al", "aluminium", 3], ["Cl", "klor", -1], ["F", "fluor", -1], ["O", "oksygen", -2], ["S", "svovel", -2]];
const lad = q => (Math.abs(q) === 1 ? "" : Math.abs(q)) + (q > 0 ? "⁺" : "⁻"), opph = k => ({ "2⁺": "²⁺", "3⁺": "³⁺", "2⁻": "²⁻" }[k] || k), ionT = (s, q) => s + opph(lad(q)), SUBT = ["", "", "₂", "₃", "₄"];
const saltF = (m, x) => { const a = m[2], b = -x[2], d = a === b ? a : 1, i = b / d, j = a / d; return m[0] + SUBT[i] + x[0] + SUBT[j]; };
const NAVNX = { Cl: "klorid", F: "fluorid", O: "oksid", S: "sulfid" };
/* Formel # navn # hva det er # hva slags binding */
const FORB = R(`H₂O # vann # elektronpar
CO₂ # karbondioksid # elektronpar
CO # karbonmonoksid # elektronpar
NH₃ # ammoniakk # elektronpar
CH₄ # metan # elektronpar
O₂ # oksygen # elektronpar
C₆H₁₂O₆ # druesukker (glukose) # elektronpar
C₃H₈ # propan # elektronpar
SO₂ # svoveldioksid # elektronpar
NaCl # natriumklorid (bordsalt) # ione
CaCl₂ # kalsiumklorid # ione
MgO # magnesiumoksid # ione
NaF # natriumfluorid # ione
Al₂O₃ # aluminiumoksid # ione
KCl # kaliumklorid # ione
CaCO₃ # kalsiumkarbonat # ione`).map(([f, navn, b]) => ({ f, navn, b }));
const flat = f => f.replace(/[₀-₉]/g, c => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)), telle = f => atomer(flat(f)), GNAVN = Object.fromEntries(F.grunnstoffer.map(g => [g.sym, g.navn]));
const forbQ = (r, n) => {
  const v = n === 1 ? r.hel(1, 2) : n === 2 ? r.hel(1, 4) : n === 3 ? r.hel(2, 6) : r.hel(3, 8), x = r.av(FORB.filter(x => n > 2 || x.f.length < 6)), a = telle(x.f), sy = Object.keys(a), alle = Object.values(a).reduce((p, q) => p + q, 0), liste = sy.map(s => `${a[s]} ${GNAVN[s]}`).join(" + ");
  if (v === 1) { const s = r.av(sy); return { type: "tall", sp: `Hvor mange **${GNAVN[s]}atomer** er det i formelen **${x.f}** (${x.navn})?`, svar: a[s], losning: `Det lille tallet står **etter** symbolet det gjelder. Står det ikke noe tall, er det ett atom. ${x.f} har ${liste}.`, hint: `Se på tallet rett etter ${s}.` }; }
  if (v === 2) return { type: "tall", sp: `Hvor mange atomer er det **til sammen** i formelen **${x.f}**?`, svar: alle, losning: `${x.f}: ${liste} = **${alle} atomer**`, hint: "Ingen tall bak symbolet betyr ett atom." };
  if (v === 3) { const [s, navn, q] = r.av(IONER), z = F.grunnstoffer.find(g => g.sym === s).z; return { type: "valg", sp: `${stor1(navn)} har ${{ 1: "ett elektron", 2: "to elektroner", 3: "tre elektroner", "-1": "sju elektroner", "-2": "seks elektroner" }[q]} i det ytterste skallet. Hvilket ion lager det?`, fig: F.atom(s, { midt: "symbol", b: 170 }), svar: ionT(s, q), feil: r.trekk([1, 2, 3, -1, -2, -3].filter(k => k !== q), 3).map(k => k === -3 ? s + "³⁻" : ionT(s, k)), losning: q > 0 ? `Det er lettest å gi fra seg ${q === 1 ? "det ene elektronet" : `de ${tallord(q)} elektronene`}. Da er det ${z} protoner og ${z - q} elektroner, og ladningen blir **${q}+**.` : `Det er lettest å ta opp ${tallord(-q)} til, så skallet får åtte. Da er det ${z} protoner og ${z - q} elektroner, og ladningen blir **${-q}−**.`, hint: "Hva er kortest vei til fullt ytterskall: å gi fra seg eller å ta opp?" }; }
  if (v === 4) { const y = r.av(FORB.filter(y => y.navn.length < 26)), andre = r.trekk(FORB.filter(z => z !== y), 3), snu = r.sjanse(.5); return { type: "valg", sp: snu ? `Hva er formelen for **${y.navn}**?` : `Hvilket stoff har formelen **${y.f}**?`, svar: snu ? y.f : y.navn, feil: andre.map(z => snu ? z.f : z.navn), losning: `**${y.f}** er ${y.navn}. Formelen har ${Object.entries(telle(y.f)).map(([s, k]) => `${k} ${GNAVN[s]}`).join(" + ")}.`, hint: snu ? "Hvilke grunnstoffer hører du i navnet?" : "Hvilke grunnstoffer står i formelen?" }; }
  if (v === 5 || v === 7) { const m = r.av(IONER.filter(i => i[2] > 0)), y = r.av(IONER.filter(i => i[2] < 0)), riktig = saltF(m, y), feil = [...new Set([m[0] + y[0], m[0] + "₂" + y[0], m[0] + y[0] + "₂", m[0] + "₂" + y[0] + "₃", m[0] + "₃" + y[0] + "₂", m[0] + y[0] + "₃"])].filter(f => f !== riktig); const c = telle(riktig); return { type: "valg", sp: `Hva blir formelen når **${ionT(m[0], m[2])}** og **${ionT(y[0], y[2])}** lager et salt?`, svar: riktig, feil: r.trekk(feil, 3), losning: `Saltet må være nøytralt. ${c[m[0]]} · (${m[2]}+) og ${c[y[0]]} · (${-y[2]}−) går opp i opp. Formelen er **${riktig}**, ${m[1]}${NAVNX[y[0]]}.`, hint: "Hvor mange av hver må til for at pluss og minus skal bli null?" }; }
  if (v === 6) { const [k, s, ord] = r.av([[{ H2O: 6 }, "H₂O", "ett rødt og to hvite atomer"], [{ CO2: 6 }, "CO₂", "ett mørkt atom og to røde"], [{ CH4: 5 }, "CH₄", "ett mørkt atom og fire hvite"], [{ NH3: 5 }, "NH₃", "ett blått atom og tre hvite"], [{ O2: 6 }, "O₂", "to røde atomer"], [{ N2: 6 }, "N₂", "to blå atomer"], [{ CO: 6 }, "CO", "ett mørkt og ett rødt atom"]]); return { type: "valg", sp: "Hvilken formel passer til molekylene i boksen? Hvitt er hydrogen (H), svart er karbon (C), blått er nitrogen (N) og rødt er oksygen (O).", fig: F.partikkelboks(k, { b: 190, fro: r.hel(1, 30) }), svar: s, feil: r.trekk(["H₂O", "CO₂", "CH₄", "NH₃", "O₂", "N₂", "CO", "H₂O₂", "SO₂"].filter(y => y !== s), 3), losning: `Hvert molekyl har ${ord}. Det er **${s}**.`, hint: "Se på ett molekyl. Tell hvor mange det er av hver farge." }; }
  const k = r.hel(2, 6), s = r.av(sy); return { type: "tall", sp: `Hvor mange **${GNAVN[s]}atomer** er det til sammen i **${k} ${x.f}**?`, svar: k * a[s], losning: `Tallet foran gjelder hele formelen: ${k} · ${a[s]} = **${k * a[s]}**`, hint: "Tallet foran sier hvor mange det er av hele formelen." };
};
Object.assign(FIG, {
  h2o: () => F.bilde("kovalent"), saltboks: () => F.bilde("saltgitter"),
  kokdata: () => F.tabell([["Stoff", "Smeltepunkt", "Leder strøm som fast stoff?"], ["A", "801 °C", "nei"], ["B", "1085 °C", "ja"], ["C", "0 °C", "nei"], ["D", "−182 °C", "nei"]])
});
lag({
  id: "nf8-forbindelser", kap: "Stoffene rundt oss", navn: "Kjemiske forbindelser", ikon: "🔗", om: "Hvorfor atomer slår seg sammen, og hvordan vi leser en formel.",
  forklar: () => [
    { t: "Natrium er et metall som freser i vann. Klor er en giftig gass. Slår du dem sammen, får du … **bordsalt**, som du strør på egget! Når atomer binder seg til hverandre, blir det et helt nytt stoff med helt nye egenskaper. Det er en **kjemisk forbindelse**." },
    { t: "Hvorfor gidder atomene? Atomer med fullt ytterskall er mest stabile. Det er oftest **åtte elektroner** (for hydrogen to). De fleste atomer har ikke det alene. De kan få det til på to måter: **dele** elektroner, eller **gi og ta**." },
    { t: "**Å dele:** To ikke-metaller deler elektroner. Da teller de felles elektronene for begge. Bindingen heter **elektronparbinding**, og atomene blir til et **molekyl**. Trykk på vannmolekylet og finn de felles elektronparene. Hvor mange elektroner har oksygen rundt seg nå?", f: F.bilde("kovalent", { utforsk: true }) },
    { t: "**Å gi og ta:** Natrium har ett elektron ytterst, og klor mangler ett. Natrium gir sitt til klor. Da blir natrium positivt (Na⁺) og klor negativt (Cl⁻). Et ladet atom kalles et **ion**. Følg elektronet på tegningen.", f: F.bilde("ion", { utforsk: true }) },
    { t: "Pluss og minus trekker på hverandre. Det er **ionebindingen**. Men her finnes det ingen molekyler! Hvert ion har naboer på alle kanter, i et fast mønster som heter **gitter**. Formelen NaCl forteller bare at det er like mange av hver.", f: F.bilde("saltgitter", { utforsk: true }) },
    { t: "I et **metall** er det annerledes igjen. Atomene slipper de ytterste elektronene fri, og de beveger seg mellom alle ionene. Slik henger metallet sammen, og slik kan det lede strøm.", f: F.bilde("metallbinding", { utforsk: true }) },
    { t: "En **kjemisk formel** er en oppskrift. Det lille tallet står *etter* symbolet det gjelder. Ingen tall betyr én.\n\nH₂O: 2 hydrogen og 1 oksygen\nCO₂: 1 karbon og 2 oksygen\nC₆H₁₂O₆: 6 karbon, 12 hydrogen og 6 oksygen\n\nEt stort tall *foran* gjelder hele formelen: 3 H₂O er tre vannmolekyler." },
    { t: "Et lite tall betyr mye. **CO₂** er gassen du puster ut. **CO**, med ett oksygenatom mindre, er en livsfarlig gass uten lukt. Den dannes når noe brenner med for lite luft. Derfor skal du aldri bruke grill eller primus inne i et telt.", f: rad([[F.partikkelboks({ CO2: 5 }, { b: 140, fro: 4 }), "CO₂"], [F.partikkelboks({ CO: 5 }, { b: 140, fro: 4 }), "CO"]], 140) },
    { t: "En vanlig misforståelse er at stoffet beholder egenskapene til atomene. Vann er laget av hydrogen, som brenner, og oksygen, som får ting til å brenne. Likevel slokker vann ild!\n\n**Husk:** Ikke-metaller deler elektroner. Metall og ikke-metall gir og tar. Formelen viser hvor mange atomer det er." }
  ],
  V: { Q: 3 }, X: [[4, 1, 5, forbQ]],
  B: `1 # molekyl # to eller flere atomer som er bundet sammen
1 # kjemisk formel # viser hvilke atomer et stoff har, og hvor mange
1 # kjemisk forbindelse # et stoff med ulike atomer bundet sammen
2 # ion # et atom eller en gruppe atomer med ladning
2 # elektronparbinding # to atomer deler elektroner
2 # ionebinding # positive og negative ioner trekker på hverandre
3 # metallbinding # ytterelektronene beveger seg fritt mellom positive ioner
3 # gitter # et fast mønster av ioner eller atomer
3 # salt # et stoff som er bygd av positive og negative ioner
4 # åtteregelen # atomer reagerer slik at de får fullt ytterskall`,
  K: `1 # Sorter etter antall atomer i formelen, fra færrest til flest. # CO|H₂O|NH₃|CH₄ # 2, 3, 4 og 5 atomer.
2 # Hva skjer når natrium og klor blir til salt? # Et natriumatom og et kloratom møtes|Natrium gir fra seg elektronet i det ytterste skallet|Klor tar imot elektronet|Atomene er blitt til ioner med pluss og minus|Ionene trekker på hverandre og bygger et gitter # Ladningen kommer først når elektronet har flyttet seg.
3 # Sorter etter antall **oksygenatomer** i alt, fra færrest til flest. # H₂O|CO₂|Al₂O₃|2 CO₂|C₆H₁₂O₆ # 1, 2, 3, 4 og 6.
4 # Sorter etter antall atomer i alt, fra færrest til flest. # 2 CO|2 H₂O|2 NH₃|3 CH₄|C₆H₁₂O₆ # 4, 6, 8, 15 og 24.`,
  Y: `1 # I H₂O er det [to|ett|tre] hydrogenatomer og [ett|to|tre] oksygenatom. # Det lille tallet gjelder symbolet foran.
2 # Når natrium gir fra seg et elektron, får det [flere protoner enn elektroner|flere elektroner enn protoner]. Da blir ladningen [positiv|negativ|null]. # 11 pluss og 10 minus gir 1+.
3 # To ikke-metaller [deler elektroner|gir og tar elektroner]. Et metall og et ikke-metall [gir og tar elektroner|deler elektroner]. # Vann er det første, salt det andre.
4 # Et salt er nøytralt utad. Mg²⁺ trenger derfor [to|ett|tre] Cl⁻ og [ett|to|tre] O²⁻. # MgCl₂ og MgO.
5 # Fast salt leder [ikke strøm|strøm godt], fordi ionene [sitter fast|er nøytrale]. Når saltet er løst i vann, [leder det strøm|leder det ikke strøm], fordi ionene [kan bevege seg|er blitt borte]. # Strøm er ladninger som flytter seg.`,
  P: `1 # En kjemisk forbindelse kan ha helt andre egenskaper enn stoffene den er laget av. # Vann brenner, fordi det inneholder hydrogen.
1 # Formelen CO₂ betyr ett karbonatom og to oksygenatomer. # Formelen CO₂ betyr to karbonatomer og to oksygenatomer.
2 # Et ion har ulikt antall protoner og elektroner. # Et ion har mistet et proton.
2 # Natriumionet har samme antall protoner som natriumatomet. # Natrium blir til et annet grunnstoff når det blir et ion.
3 # Salt er bygd av ioner i et gitter. # Salt er bygd av små molekyler med ett natriumatom og ett kloratom.
3 # Metaller leder strøm fordi noen elektroner kan bevege seg fritt. # Metaller leder strøm fordi atomene flytter seg langs ledningen.
4 # I et vannmolekyl har oksygen åtte elektroner i det ytterste skallet når vi teller med de felles. # I et vannmolekyl gir oksygen bort alle elektronene sine.
4 # O₂ er et molekyl, men ikke en kjemisk forbindelse, for det har bare ett grunnstoff. # Alle molekyler har minst to ulike grunnstoffer.
5 # Endres ett tall i formelen, er det et annet stoff. # H₂O og H₂O₂ er samme stoff i ulike mengder.`,
  S: [{ n: [1, 3], sp: "Hva er det mest av i formelen?", k: ["Flest hydrogen", "Flest oksygen", "Like mange av hvert slag"], t: `0 # H₂O # 2 H og 1 O.
0 # CH₄ # 4 H og 1 C.
0 # NH₃ # 3 H og 1 N.
0 # C₃H₈ # 8 H og 3 C.
1 # CO₂ # 2 O og 1 C.
1 # SO₂ # 2 O og 1 S.
1 # Al₂O₃ # 3 O og 2 Al.
1 # CaCO₃ # 3 O, 1 Ca og 1 C.
2 # NaCl # 1 Na og 1 Cl.
2 # MgO # 1 Mg og 1 O.
2 # CO # 1 C og 1 O.
2 # H₂O₂ # 2 H og 2 O.`, hint: "Ingen tall betyr ett atom." },
  { n: [2, 5], sp: "Hva slags binding er det?", k: ["Deler elektroner", "Gir og tar (ioner)", "Metallbinding"], t: `0 # vann, H₂O # To ikke-metaller.
0 # karbondioksid, CO₂ # To ikke-metaller.
0 # oksygen, O₂ # To like ikke-metaller.
0 # metan, CH₄ # Karbon og hydrogen er ikke-metaller.
1 # bordsalt, NaCl # Metall og ikke-metall.
1 # magnesiumoksid, MgO # Metall og ikke-metall.
1 # kalsiumklorid, CaCl₂ # Metall og ikke-metall.
1 # natriumfluorid, NaF # Metall og ikke-metall.
2 # kobber, Cu # Bare metallatomer.
2 # jern, Fe # Bare metallatomer.
2 # aluminium, Al # Bare metallatomer.
2 # gull, Au # Bare metallatomer.`, hint: "Er det to ikke-metaller, et metall og et ikke-metall, eller bare metall?" }],
  I: [{ b: "kovalent", n: [2, 4], uten: { h2: "par", vann: "par" }, ei: { h2: "par" }, d: `2 # h2 # hydrogenmolekylet # er to like atomer som deler to elektroner
2 # vann # vannmolekylet # har ett oksygenatom og to hydrogenatomer
3 # par # et felles elektronpar # hører til begge atomene
3 # ledig # et elektronpar som ikke er delt # hører bare til oksygen` }, { b: "ion", n: [2, 5], d: `2 # na # natriumatomet # har ett elektron ytterst, som det lett gir fra seg
2 # cl # kloratomet # mangler ett elektron på fullt skall
3 # naion # natriumionet # har mistet et elektron og er positivt
3 # clion # kloridionet # har fått et elektron og er negativt` }, { b: "metallbinding", n: [3, 5], d: `3 # ion # det positive metallionet # sitter på en fast plass i mønsteret
3 # e # det frie elektronet # beveger seg fritt mellom ionene
3 # ting # kobbertråden # er laget av metall og leder strøm godt` }],
  Q: `1 # Hva betyr det lille tallet i H₂O? # Det er to hydrogenatomer i molekylet # Det er to vannmolekyler|Vannet er to grader varmt|Det er to oksygenatomer # Tallet står etter H og gjelder H. O har ikke noe tall, så der er det ett. # Hvilket symbol står det rett etter?
1 # Hva er et **molekyl**? # Atomer som er bundet sammen # Et atom med ladning|En del av kjernen|En blanding av to stoffer # Vannmolekylet har tre atomer, og oksygenmolekylet har to. # Hva skjer når atomer deler elektroner?
1 # Bordsalt er laget av natrium og klor. Hva er riktig? # Salt har helt andre egenskaper enn begge # Salt er litt giftig, som klor|Salt freser i vann, som natrium|Salt er en blanding av de to # Når atomene binder seg, blir det et nytt stoff. # Kan du spise natrium eller klor?
1 # Hva skiller O fra O₂? # O er ett atom, O₂ er et molekyl med to # O er kaldt og O₂ er varmt|O er et metall|O₂ har to protoner # Oksygenet i lufta er O₂, to og to atomer sammen. # Hva forteller totallet?
2 # Hvorfor blir natrium et **positivt** ion? # Det mister et elektron, som er negativt # Det får et ekstra proton~Antall protoner endres aldri i en kjemisk reaksjon.|Det får et ekstra elektron|Det mister et nøytron # Da er det 11 pluss og bare 10 minus igjen. # Hva skjer når du tar bort noe negativt?
2 # Hvor mange elektroner har klor ytterst **etter** at det har fått ett fra natrium? # 8 # 7|1|18~Det er alle elektronene til sammen. # Klor hadde 7 og får 1. Skallet er fullt. # Klor står i gruppe 17.
2 # Hva holder ionene i saltet sammen? # Pluss og minus trekker på hverandre # De deler elektronpar|De er limt sammen med vann|Tyngdekrafta mellom atomene # Ulike ladninger tiltrekker hverandre. Det er ionebindingen. # Hva slags ladning har Na⁺ og Cl⁻? # saltboks
2 # Hvilken gass kan være livsfarlig når noen griller i et telt? # karbonmonoksid, CO # karbondioksid, CO₂~Mye CO₂ er heller ikke bra, men CO er giftig i små mengder.|oksygen, O₂|nitrogen, N₂ # CO dannes når det er for lite oksygen til forbrenningen. Gassen lukter ikke. # Den har ett oksygenatom mindre enn gassen vi puster ut.
3 # Hvorfor er formelen H₂O og ikke H₃O for vann? # Oksygen mangler to elektroner på fullt skall # Hydrogen har to protoner|Oksygen har to skall, og hvert skall tar ett hydrogenatom|Det finnes ikke nok hydrogen # Oksygen har seks ytterst. Med to hydrogenatomer deler det to par og får åtte. # Hvor mange mangler oksygen på åtte?
3 # Hvorfor sier vi **ikke** «et saltmolekyl»? # Ionene ligger i et stort gitter uten par # Salt er for tungt til å være et molekyl|Salt har for mange elektroner|Salt er et grunnstoff # Hvert natriumion har seks kloridioner rundt seg. Ingen av dem hører sammen to og to. # Hvor mange naboer har hvert ion? # saltboks
3 # Hvorfor lager helium og neon nesten aldri forbindelser? # Ytterskallet er fullt fra før # De er for lette|De er alltid ladet|De mangler protoner # Da har de ingenting å vinne på å dele, gi eller ta. # Hva er spesielt med gruppe 18?
3 # Hva er forskjellen på 2 O og O₂? # 2 O er to løse atomer, O₂ er ett molekyl # Det er ingen forskjell|2 O er tyngre enn O₂|O₂ har fire atomer # Tallet foran teller hvor mange, og tallet etter sier hva som er bundet sammen. # Henger atomene sammen?
3 # Hvor mange elektronpar deler nitrogen med hydrogen i NH₃? Nitrogen har fem elektroner ytterst. # 3 # 5|1|8 # Nitrogen mangler tre på åtte og deler derfor ett par med hvert av de tre hydrogenatomene. # Hvor mange mangler på åtte?
4 # Hvilket stoff i tabellen er trolig et **metall**? # B # A|C|D # B leder strøm som fast stoff. Kobber smelter ved 1085 °C. # Hva har metaller som andre stoffer mangler? # kokdata
4 # Hvilket stoff i tabellen er trolig et **salt**? # A # B~B leder strøm også når det er fast.|C|D # Høyt smeltepunkt og ingen strøm som fast stoff passer med ioner som sitter fast i et gitter. A er bordsalt. # Hva er typisk for et ionegitter? # kokdata
4 # Kalsium lager Ca²⁺ og klor lager Cl⁻. Hvorfor er formelen CaCl₂? # To minus må til for å oppheve to pluss # Kalsium er dobbelt så tungt|Klor finnes alltid to og to~Det er sant for klorgass, men ikke grunnen her.|Kalsium har to protoner # Saltet skal være nøytralt: 2+ og 2 · 1− blir null. # Regn ut summen av ladningene.
4 # Hvorfor kan et metall bøyes, mens en saltkrystall knuser? # Frie elektroner holder metallionene sammen når de flytter seg # Metaller har ingen kjerner|Salt er alltid eldre enn metall|Salt inneholder luft # I saltet kommer like ladninger ved siden av hverandre når lagene forskyves, og da frastøter de hverandre. # Hva skjer når pluss havner ved siden av pluss?
4 # Et stoff har formelen C₂H₆O. Hvor mange atomer er det i ett molekyl? # 9 # 8|3|12 # 2 + 6 + 1 = 9. # Husk at O teller som én.
5 # Hydrogenperoksid har formelen H₂O₂. Kan du drikke det som vann siden det er de samme atomene? # Nei, det er et helt annet stoff # Ja, det er bare litt mer oksygen i det|Ja, hvis det er kaldt|Nei, for det er et metall # Ett oksygenatom ekstra gir et etsende stoff som brukes til bleking og desinfeksjon. # Hva skjedde da CO₂ ble til CO?
5 # Hvorfor leder saltvann strøm, mens sukkervann nesten ikke gjør det? # Salt gir ioner i vannet, sukker gir hele molekyler # Sukker er tyngre enn salt|Salt gjør vannet kaldere|Sukkeret bruker opp strømmen # Strøm trenger ladninger som kan flytte seg. Sukkermolekylene er nøytrale. # Hvilke partikler har ladning?
5 # Et ukjent metall X lager forbindelsen X₂O. Hvilken gruppe er X trolig i? # gruppe 1 # gruppe 2~Da ville formelen vært XO.|gruppe 13~Da ville formelen vært X₂O₃.|gruppe 18~Der står edelgassene. De er ikke metaller. # Oksygen trenger to elektroner. Når det må to X til, gir hver av dem ett. Da er X i gruppe 1. # Hvor mange elektroner gir hver X?
5 # Aluminium lager Al³⁺, og oksygen lager O²⁻. Hvorfor er formelen Al₂O₃? # 2 · 3 pluss og 3 · 2 minus gir null # Aluminium har to skall og oksygen tre|Det er to metaller og tre gasser|Tallene er tilfeldige # Seks pluss og seks minus går opp i opp. # Finn et tall som både 2 og 3 går opp i.`,
  rask: r => { const y = r.av(FORB.filter(z => !/CaCO|Al₂|CaCl|C₃/.test(z.f))), a = r.trekk(FORB.filter(z => z !== y), 3), s = r.sjanse(.5); return s ? { q: y.navn, svar: y.f, feil: a.map(z => z.f) } : { q: y.f, svar: y.navn, feil: a.map(z => z.navn) }; }
});

/* ============================== KJEMISKE REAKSJONER ============================== */
/* Hendelse # k(jemisk) eller f(ysisk) # hvorfor # grad */
const HENDR = R(`Et stearinlys brenner # k # Stearin og oksygen blir til karbondioksid og vann. # 1
Is smelter i et glass # f # Vannet er fortsatt H₂O. Det er en faseovergang. # 1
En spiker ruster # k # Jern, oksygen og vann blir til rust, et nytt stoff. # 1
Vann koker # f # Vanndampen er fortsatt H₂O. # 1
Papir blir klippet i biter # f # Bitene er fortsatt papir. # 1
Et egg blir stekt # k # Proteinene endrer seg, og egget blir aldri flytende igjen. # 1
Sukker blir rørt ut i te # f # Sukkeret er løst, men det er fortsatt sukker. # 1
Ved brenner i peisen # k # Veden blir til aske, vann og gasser. # 1
Et glass knuser # f # Skårene er fortsatt glass. # 1
Melk blir sur # k # Bakterier gjør melkesukker om til melkesyre. # 2
En brusetablett freser i vann # k # Det blir laget en ny gass, karbondioksid. # 2
Sjokolade smelter i lomma # f # Den stivner igjen til sjokolade. # 2
Et brød blir ristet til det er brunt # k # Overflaten får nye stoffer med ny farge og smak. # 2
Vått hår tørker # f # Vannet fordamper. # 2
Sølvskjeer blir svarte # k # Sølv reagerer med svovel og får et nytt stoff på overflaten. # 2
Et epleskiver blir brun # k # Stoffer i eplet reagerer med oksygen fra lufta. # 2
Dugg legger seg på gresset # f # Vanndamp i lufta blir til vann. # 2
Et fyrverkeri lyser opp himmelen # k # Stoffer brenner og gir lys, varme og nye stoffer. # 2
Tørris blir til gass uten å smelte # f # Det er karbondioksid både før og etter. # 3
Maten blir fordøyd i magen # k # Store molekyler blir delt i mindre. # 3
Lim tørker fordi vannet i det fordamper # f # Bare vannet forsvinner. # 3
Betong blir hard når den er blandet med vann # k # Sementen reagerer med vannet og bygger nye krystaller. # 3
Neon lyser rødt i et skilt # f # Gassen får energi av strømmen, men blir ikke til noe nytt. # 3
Et batteri gir strøm til en lykt # k # Stoffene i batteriet reagerer og blir brukt opp. # 3`).map(([t, k, hv, g]) => ({ t: t.replace("Et epleskiver", "En epleskive"), k: k === "k" ? 0 : 1, hv, g: +g }));
const REAK = ["Kjemisk reaksjon", "Fysisk endring"];
const endrQ = (r, n) => {
  const l = HENDR.filter(h => h.g <= n && h.g >= n - 2 || n > 4 && h.g > 1), x = r.av(l);
  if (n < 3 && r.sjanse(.6)) return { type: "valg", sp: `${x.t}. Er det en kjemisk reaksjon eller en fysisk endring?`, valg: REAK, svar: REAK[x.k], losning: `${x.hv} Derfor er det **${liten1(REAK[x.k])}**.`, hint: "Blir det laget et nytt stoff, eller er det samme stoff i ny form?" };
  const t = r.bland([...r.trekk(HENDR.filter(h => h.g <= Math.max(2, n) && !h.k), 3), ...r.trekk(HENDR.filter(h => h.g <= Math.max(2, n) && h.k), 3)]);
  return { type: "sorter", sp: "Blir det laget et nytt stoff, eller er det det samme stoffet i ny form?", kurver: REAK, ting: t.map(h => [h.t, h.k]), losning: t.map(h => `**${h.t}:** ${h.hv}`).join("\n"), hint: "Kan du få tilbake det du startet med bare ved å varme, kjøle eller tørke, er det gjerne en fysisk endring." };
};
/* Ordlikninger */
const ORDL = R(`hydrogen # oksygen # vann
karbon # oksygen # karbondioksid
magnesium # oksygen # magnesiumoksid
natrium # klor # natriumklorid
jern # svovel # jernsulfid
svovel # oksygen # svoveldioksid
nitrogen # hydrogen # ammoniakk
aluminium # oksygen # aluminiumoksid
metan # oksygen # karbondioksid og vann
druesukker # oksygen # karbondioksid og vann`);
const ordQ = (r, n) => {
  const [a, b, c] = r.av(ORDL), v = r.hel(1, 3), alle = [...new Set(ORDL.flat())];
  if (v === 1) return { type: "valg", sp: `Hva er **produktet** i reaksjonen?\n\n${a} + ${b} → ${c}`, svar: c, feil: [a, b, `${a} og ${b}`], losning: `Produktet står etter pila. Det er det som blir laget: **${c}**.`, hint: "Pila betyr «blir til»." };
  if (v === 2) return { type: "flervalg", sp: `Hvilke stoffer er **reaktanter** i reaksjonen?\n\n${a} + ${b} → ${c}`, riktige: [a, b], feil: [c, ...r.trekk(alle.filter(x => x !== a && x !== b && !c.includes(x) && x !== c), 1)], losning: `Reaktantene står foran pila. Det er stoffene vi starter med: **${a} og ${b}**.`, hint: "Reaktantene er de som reagerer med hverandre." };
  const svar = r.sjanse(.5) ? c : a, sp = svar === c ? `${a} + ${b} → **?**` : `**?** + ${b} → ${c}`; return { type: "valg", sp: `Hva mangler?\n\n${sp}`, svar, feil: r.trekk(alle.filter(x => x !== a && x !== b && x !== c && !c.includes(x) && !x.includes(c) && !(svar === a && ORDL.some(([p, q, z]) => p === x && q === b && z === c)) && !(svar === c && ORDL.some(([p, q, z]) => p === a && q === b && z === x))), 3), losning: `${stor1(a)} + ${b} → ${c}. De samme grunnstoffene må finnes på begge sider av pila.`, hint: "Hvilke grunnstoffer hører du i navnene? De kan ikke dukke opp eller forsvinne." };
};
Object.assign(FIG, {
  bruset: () => F.tabell([["Glass", "Vann", "Tablett", "Tid"], ["A", "10 °C", "hel", "95 s"], ["B", "40 °C", "hel", "38 s"], ["C", "10 °C", "knust", "42 s"], ["D", "40 °C", "knust", "16 s"]]),
  tempgraf: () => F.graf({ x: [0, 10], y: [0, 40], steg: 2, stegY: 10, xnavn: "tid (min)", ynavn: "°C", f: [{ f: x => 20 + 14 * (1 - Math.exp(-x / 2)), farge: "rod", fra: 0, til: 10, navn: "A" }, { f: x => 20 - 9 * (1 - Math.exp(-x / 2)), farge: "bla", fra: 0, til: 10, navn: "B" }] }),
  spikere: () => F.bilde("rust")
});
lag({
  id: "nf8-reaksjoner", kap: "Kjemiske reaksjoner", navn: "Kjemiske reaksjoner", ikon: "🧪", om: "Når blir det laget noe helt nytt, og når bytter stoffet bare form?",
  forklar: () => [
    { t: "Smelter du en sjokolade og lar den stivne, har du fortsatt sjokolade. Brenner du et ark, får du aldri papiret tilbake. Hva er forskjellen? I det første tilfellet er stoffet det samme i ny form: en **fysisk endring**. I det andre blir det laget **nye stoffer**: en **kjemisk reaksjon**." },
    { t: "Hva skjer inni? I en kjemisk reaksjon brytes bindinger mellom atomer, og nye bindinger blir laget. **Atomene er de samme, men de bytter partnere.** Se på hydrogen og oksygen før og etter at de har blitt til vann.", f: rad([[F.partikkelboks({ H2: 6, O2: 3 }, { b: 150, fro: 3 }), "før"], [F.partikkelboks({ H2O: 6 }, { b: 150, fro: 5 }), "etter"]], 150) },
    { t: "Vi skriver reaksjonen med en pil som betyr «blir til»:\n\nhydrogen + oksygen → vann\n\nStoffene foran pila heter **reaktanter**. Stoffene etter pila heter **produkter**." },
    { t: "Hvordan ser du at det skjer en reaksjon? Se etter **tegn**: det bobler av en ny gass, fargen endrer seg, det blir varmt eller kaldt, det lukter nytt, eller det kommer fast stoff i en klar væske. Ett tegn er ikke alltid nok. Kokende vann bobler også! Her lager natron og eddik en ny gass:", f: F.bilde("bakepulver", { utforsk: true }) },
    { t: "**Forbrenning** er en reaksjon der et stoff reagerer med oksygen og gir lys og varme. Trykk på delene. En vanlig misforståelse er at stearinen «blir borte». Den blir til to gasser du ikke ser: **karbondioksid** og **vanndamp**.", f: F.bilde("forbrenning", { utforsk: true }) },
    { t: "Er det for **lite oksygen**, blir forbrenningen ufullstendig. Da dannes sot (karbon) og den giftige gassen **karbonmonoksid**, CO. Derfor må peisen ha luft, og derfor kan man dø av å bruke grill i et telt." },
    { t: "Noen reaksjoner med oksygen går sakte og uten flamme. **Rust** er ett eksempel. Undersøk de tre reagensrørene. Hva må spikeren ha for å ruste? Hvordan kan du beskytte en sykkel?", f: F.bilde("rust", { utforsk: true }) },
    { t: "Hvor **fort** en reaksjon går, kan du styre. Partiklene må kollidere hardt nok. Høyere temperatur gir raskere partikler. Knuser du stoffet, blir det mer overflate å treffe. Se på brusetabletten i tabellen. Dette kan du prøve hjemme med vann fra springen!", f: FIG.bruset() },
    { t: "Alle reaksjoner bytter energi med omgivelsene. Bålet **gir fra seg** varme. Andre reaksjoner **tar opp** varme, så det blir kaldere rundt dem. Når natron og eddik bruser, synker temperaturen. Fotosyntesen tar også opp energi, fra lyset.\n\n**Husk:** Nye stoffer betyr kjemisk reaksjon. Reaktanter → produkter. Atomene er de samme hele tiden." }
  ],
  V: { Q: 3.2, I: 1.6 }, X: [[2.4, 1, 5, endrQ], [1.6, 1, 4, ordQ]],
  B: `1 # kjemisk reaksjon # stoffer blir gjort om til nye stoffer
1 # reaktant # et stoff vi har før reaksjonen
1 # produkt # et stoff som blir laget i reaksjonen
1 # forbrenning # en reaksjon med oksygen som gir lys og varme
2 # faseovergang # et stoff går fra for eksempel fast til flytende
2 # rust # det rødbrune stoffet jern blir til i fuktig luft
3 # ufullstendig forbrenning # forbrenning med for lite oksygen, som gir sot og CO
3 # reaksjonsfart # hvor fort reaktantene blir til produkter
4 # eksoterm # gir fra seg varme
4 # endoterm # tar opp varme`,
  K: `1 # Hva skjer når du tenner et stearinlys? # Fyrstikken varmer opp veken|Stearinen smelter|Veken suger opp smeltet stearin|Stearinen fordamper|Dampen reagerer med oksygen og brenner # Det er dampen som brenner, ikke den faste stearinen.
2 # Du skal finne ut om en gass er oksygen. # Samle gassen i et rør|Tenne en trepinne og blåse ut flammen|Stikke den glødende pinnen ned i røret|Se om pinnen begynner å brenne igjen # Læreren gjør dette. En pinne som bare gløder, tar fyr i ren oksygen.
3 # En brusetablett blir løst på fire måter. Sorter fra **tregeste** til **raskeste** reaksjon. # hel tablett i 10 °C|knust tablett i 10 °C|knust tablett i 30 °C|knust tablett i 60 °C # Både mer overflate og høyere temperatur gjør at det går fortere.
4 # Hvorfor går reaksjonen fortere når det blir varmere? # Vannet får høyere temperatur|Partiklene beveger seg raskere|De kolliderer oftere og hardere|Flere kollisjoner er kraftige nok til å bryte bindinger|Det blir laget mer produkt hvert sekund # Fra det du kan måle, til det partiklene gjør.`,
  Y: `1 # Stoffene foran pila heter [reaktanter|produkter]. Stoffene etter pila heter [produkter|reaktanter]. # Pila betyr «blir til».
2 # Når et stearinlys brenner, blir stearin og [oksygen|nitrogen|karbondioksid] til vann og [karbondioksid|oksygen|hydrogen]. # Derfor slokner lyset hvis du setter et glass over.
3 # En spiker ruster når den får både [vann|salt|lys] og [oksygen|nitrogen|varme]. Maling og olje beskytter fordi de [stenger dem ute|gjør jernet tykkere]. # Mangler én av dem, blir det ingen rust.
4 # Når natron og eddik reagerer, blir blandingen kaldere. Reaksjonen [tar opp|gir fra seg] varme. Når et bål brenner, blir det [gitt fra seg|tatt opp] varme. # Endoterm og eksoterm.
5 # Mel i en pose brenner dårlig, men melstøv i lufta kan eksplodere. Det skyldes at støvet har [mye større|mindre|samme] overflate mot [oksygenet|melet|varmen]. # Derfor er det forbudt med åpen flamme i møller.`,
  P: `1 # I en kjemisk reaksjon blir det laget nye stoffer. # Når is smelter, blir det laget et nytt stoff.
1 # Forbrenning trenger oksygen. # Et lys kan brenne i et tett rom så lenge du vil.
2 # Atomene er de samme før og etter reaksjonen. # Når ved brenner, blir atomene borte.
2 # Bobler i kokende vann er vanndamp. # Bobler i kokende vann er hydrogen og oksygen.
3 # Stålull som ruster, blir tyngre, fordi den tar opp oksygen. # Jern blir alltid lettere når det ruster, fordi noe forsvinner.
3 # Knust sukker løser seg raskere enn en sukkerbit. # Størrelsen på bitene har ingen betydning for farten.
4 # Mat holder seg lenger i kjøleskap fordi reaksjonene går saktere. # Kulden i kjøleskapet stopper alle reaksjoner helt.
4 # En reaksjon kan gjøre omgivelsene kaldere. # Alle kjemiske reaksjoner gir varme.
5 # Celleånding ligner på forbrenning, men går sakte og uten flamme. # Kroppen brenner mat med små flammer i cellene.`,
  I: [{ b: "forbrenning", n: [1, 3], uten: { veke: "flamme smelte" }, ei: { veke: "flamme smelte", smelte: "flamme" }, d: `1 # flamme # flammen # er stedet der reaksjonen skjer
1 # veke # veken # suger opp smeltet stearin
1 # oksygen # oksygenet # kommer inn fra lufta og reagerer med stearindampen
2 # co2 # karbondioksidet # blir laget av karbonet i stearinen og oksygenet
2 # vann # vanndampen # blir laget av hydrogenet i stearinen og oksygenet
3 # smelte # den smeltede stearinen # viser en faseovergang, ikke en kjemisk reaksjon` }, { b: "rust", n: [2, 5], uten: { tort: "torke", kokt: "olje" }, ei: { tort: "torke" }, d: `2 # begge # røret med både vann og luft # er det eneste der spikeren ruster
2 # kokt # røret der vannet er kokt # mangler oksygen
3 # tort # røret med bare tørr luft # mangler vann
3 # olje # oljelaget # hindrer oksygen i å komme ned i vannet
4 # torke # tørkemiddelet # tar opp fuktigheten i lufta` }, { b: "gassprover", n: [2, 5], d: `2 # hydrogen # røret med hydrogen # smeller når gassen antennes
3 # pinne # den glødende pinnen # tar fyr igjen i ren oksygen
3 # kalkvann # kalkvannet # blir hvitt når karbondioksid bobler gjennom` }, { b: "fyrstikk", n: [3, 5], d: `3 # hode # fyrstikkhodet # har et stoff som gir fra seg oksygen
3 # rive # riveflaten # har rødt fosfor og gir varme av friksjon
3 # kull # det forkullede treet # er for det meste karbon` }],
  Q: `1 # Hva er det sikreste tegnet på en kjemisk reaksjon? # Det er blitt laget et nytt stoff # Stoffet har fått en ny form|Stoffet er blitt flytende|Stoffet er blitt delt i små biter # Is, vann og damp er samme stoff. Aske er noe helt annet enn ved. # Hva skiller aske fra ved?
1 # Hvorfor slokner et lys når du setter et glass over det? # Det blir for lite oksygen # Glasset er for kaldt|Lyset blir redd for mørket|Flammen trenger plass til å vokse oppover # Forbrenningen bruker oksygenet i glasset. Når det er for lite igjen, stopper reaksjonen. # Hva trenger en flamme?
1 # Hvor blir det av stearinen når lyset brenner ned? # Den blir til gasser i lufta # Den forsvinner helt~Ingen atomer blir borte.|Den blir til lys|Den siver ned i bordet # Stearin og oksygen blir til karbondioksid og vanndamp. Du ser dem ikke. # Hva kommer ut av flammen?
1 # Hvilken er en **fysisk endring**? # Vann fryser til is # Ved blir til aske|Jern blir til rust|Et egg blir hardkokt # Is er fortsatt vann, H₂O. # Hvilket stoff er det samme før og etter?
2 # Hvilket glass i tabellen hadde den **raskeste** reaksjonen? # D # A~A brukte lengst tid.|B|C # D brukte bare 16 s. Der var vannet varmt og tabletten knust. # Kortest tid betyr raskest. # bruset
2 # Hvilke to glass må du sammenligne for å se hva **temperaturen** betyr? # A og B # A og D~Her er både temperaturen og tabletten ulike.|A og C|B og C # A og B har hel tablett begge to. Bare temperaturen er ulik. # Bare én ting skal være forskjellig. # bruset
2 # Hvorfor maler vi båter og broer av stål? # Malingen holder vann og luft unna # Malingen gjør stålet hardere|Malingen gjør stålet magnetisk|Malingen tiltrekker seg rusten # Uten oksygen og vann ruster ikke jernet. # Hva trenger rusten?
2 # Hva slags gass gjør kalkvann hvitt? # karbondioksid # oksygen|hydrogen|nitrogen # Karbondioksid og kalkvann lager små, hvite korn av kalk. # Det er gassen du puster ut.
2 # Hvilken gass smeller når den antennes? # hydrogen # helium|nitrogen|karbondioksid # Hydrogen reagerer raskt med oksygen og blir til vann. Prøven heter knallgassprøven. # Den er den letteste av alle gasser.
3 # Hvorfor dannes det sot når en flamme får for lite luft? # Karbonet finner ikke nok oksygen # Oksygenet blir til karbon|Varmen blir til sot|Nitrogenet i lufta blir svart # Med nok oksygen blir alt karbonet til CO₂. Med for lite blir noe igjen som svart karbon, og noe blir CO. # Hva er sot laget av?
3 # Du fyrer med ved for å varme hytta. Hvorfor bør du åpne luftventilen? # For å gi nok oksygen, så det ikke dannes CO # For å slippe ut varmen|For å få mer røyk inn i rommet|For at veden skal vare lenger # Karbonmonoksid er livsfarlig og lukter ikke. Ha også en CO-varsler. # Hva skjer ved ufullstendig forbrenning?
3 # Hvorfor går reaksjonen raskere når tabletten er knust? # Vannet treffer flere partikler på en gang # Knusingen gjør tabletten lettere|Knusingen gir mer av stoffet~Mengden er den samme.|Tabletten blir varmere av å knuses # Overflaten er større, så flere partikler kan reagere samtidig. # Hvor er det vannet kommer til? # bruset
3 # Spikeren i røret med kokt vann og olje ruster ikke. Hva viser det? # Det trengs oksygen for at jern skal ruste # Olje gjør om jern til stål|Varmt vann hindrer rust for alltid|Vann alene er nok til å gi rust~Da ville spikeren rustet her. # Kokingen drev ut oksygenet, og oljen hindret nytt i å komme inn. # Hva mangler i dette røret? # spikere
3 # Er det en kjemisk reaksjon når du løser salt i vann? # Nei, saltet kan dampes fram igjen # Ja, for saltet forsvinner|Ja, for vannet blir borte|Nei, for salt kan ikke løses # Det regnes vanligvis som en fysisk endring, for du har fortsatt salt og vann. # Kan du få saltet tilbake?
4 # Kurvene viser temperaturen i to begre etter at stoffer er blandet. Hva stemmer? # A gir fra seg varme, B tar opp varme # Begge gir fra seg varme|A tar opp varme, B gir fra seg varme|Det skjer ingenting i B # I A stiger temperaturen til over 30 °C. I B synker den til omtrent 11 °C. # Hva skjer med temperaturen rundt reaksjonen? # tempgraf
4 # Hvorfor må du tenne på et bål når forbrenningen gir fra seg varme av seg selv? # Det trengs litt energi for å bryte bindinger først # Bålet er alltid kaldt inni|Ved er et grunnstoff|Oksygenet må lages av fyrstikken # Når det først er i gang, holder varmen fra reaksjonen det gående. # Hva må skje med de gamle bindingene?
4 # En klump stålull på en vekt blir **tyngre** når den gløder i luft. Hvorfor? # Jernet binder oksygen fra lufta # Varmen veier noe|Jernet får flere atomer av seg selv|Vekta er alltid feil når det er varmt # Oksygenatomene kommer i tillegg til jernatomene. # Hva reagerer jernet med?
4 # To biter ved har samme masse. Den ene er kløyvd til tynne pinner. Hvorfor tar pinnene lettest fyr? # De har større overflate mot lufta # De inneholder mer oksygen|De har høyere massetetthet|De er av en annen tresort # Mer ved er i kontakt med oksygenet, og tynne pinner blir raskere varme nok. # Hvor møter veden oksygenet?
5 # Glass E har 25 °C og hel tablett. Hvilken tid er mest rimelig? # omtrent 60 s # omtrent 20 s|omtrent 38 s|omtrent 120 s # Hel tablett bruker 95 s ved 10 °C og 38 s ved 40 °C. Da må svaret ligge mellom dem. # Mellom hvilke to tall må det ligge? # bruset
5 # En elev varmer sukker til det blir svart, og sier: «Sukkeret bare smeltet.» Hvordan kan eleven sjekke det? # Se om det blir hvitt og søtt når det kjølner # Se om det er varmt|Veie skjea etterpå|Røre fortere i det # En fysisk endring kan gå tilbake. Det svarte er karbon, altså et nytt stoff. # Hva kjennetegner en faseovergang?
5 # Hvorfor er rust et større problem enn det grå laget på aluminium? # Rust flasser av, så nytt jern blir utsatt # Aluminium reagerer aldri med oksygen~Det gjør det, men laget sitter fast og er tett.|Jern er lettere enn aluminium|Aluminium er alltid malt fra fabrikken # Oksidlaget på aluminium er tett og beskytter metallet under. Rusten er porøs. # Hva skjer med laget over tid?
5 # Du har to klare væsker. Når de blandes, blir det hvitt og grumsete. Hva er den beste forklaringen? # Et nytt stoff som ikke løser seg, er laget # Væskene er blitt til melk|Væskene har kokt|Glasset var skittent på innsiden # Det faste stoffet heter bunnfall. Det er et tegn på en reaksjon. # Fantes det faste stoffet før?`,
  rask: `Stoffer før pila # reaktanter # produkter|gasser|syrer
Stoffer etter pila # produkter # reaktanter|metaller|partikler
Reaksjon med oksygen og flamme # forbrenning # smelting|løsning|frysing
Ett tegn på reaksjon # ny gass # ny form|mindre biter|vannet tørker
Is blir til vann # smelting # forbrenning|rusting|en reaksjon
Giftig gass ved lite luft # CO # CO₂|O₂|H₂
Farger kalkvann hvitt # CO₂ # O₂|H₂|N₂
Smeller når den tennes # H₂ # CO₂|N₂|He
Får glødende pinne til å brenne # O₂ # CO₂|N₂|H₂
Jern + oksygen + vann # rust # aske|salt|sot
Gir fra seg varme # eksoterm # endoterm|nøytral|mettet
Tar opp varme # endoterm # eksoterm|nøytral|mettet`
});

/* ============================== REAKSJONSLIKNINGER ============================== */
/* venstre # høyre # tall # hva skjer # grad */
const LIKN = R(`H2|O2 # H2O # 2|1|2 # Hydrogen brenner og blir til vann # 1
Mg|O2 # MgO # 2|1|2 # Magnesium brenner med sterkt, hvitt lys # 1
Na|Cl2 # NaCl # 2|1|2 # Natrium og klor blir til bordsalt # 1
H2|Cl2 # HCl # 1|1|2 # Hydrogen og klor blir til hydrogenklorid # 1
CO|O2 # CO2 # 2|1|2 # Karbonmonoksid brenner til karbondioksid # 1
H2O # H2|O2 # 2|2|1 # Vann blir delt med elektrisk strøm # 2
N2|H2 # NH3 # 1|3|2 # Slik lages ammoniakk til gjødsel # 2
K|Cl2 # KCl # 2|1|2 # Kalium og klor blir til kaliumklorid # 2
CH4|O2 # CO2|H2O # 1|2|1|2 # Metan (naturgass) brenner # 3
H2O2 # H2O|O2 # 2|2|1 # Hydrogenperoksid blir delt opp # 3
Al|O2 # Al2O3 # 4|3|2 # Aluminium får et tynt lag av oksid # 3
Na|H2O # NaOH|H2 # 2|2|2|1 # Natrium freser i vann # 4
Fe|O2 # Fe2O3 # 4|3|2 # Jern reagerer med oksygen # 4
C3H8|O2 # CO2|H2O # 1|5|3|4 # Propan brenner i en gassgrill # 4
C6H12O6|O2 # CO2|H2O # 1|6|6|6 # Celleånding: druesukker gir energi i cellene # 5
CO2|H2O # C6H12O6|O2 # 6|6|1|6 # Fotosyntesen i grønne planter # 5
C2H6|O2 # CO2|H2O # 2|7|4|6 # Etan brenner # 5
Fe2O3|CO # Fe|CO2 # 1|3|2|3 # Jernmalm blir til jern i en masovn # 5`).map(([v, h, t, om, g]) => ({ v: D(v), h: D(h), t: D(t).map(Number), om, g: +g }));
const likT = (x, t = x.t) => { const l = [...x.v, ...x.h].map((s, i) => (t[i] === 1 ? "" : t[i] + " ") + s); return kjem(l.slice(0, x.v.length).join(" + ") + " -> " + l.slice(x.v.length).join(" + ")); };
const tellS = (l, t) => { const u = {}; l.forEach((s, i) => Object.entries(atomer(s)).forEach(([k, n]) => { u[k] = (u[k] || 0) + n * t[i]; })); return u; };
const telleT = x => { const u = tellS(x.v, x.t); return `Telling på hver side: ${Object.entries(u).map(([k, n]) => `${n} ${k}`).join(", ")}. Det er like mange av hvert slag.`; };
const baltips = { 1: "Tell atomene av hvert slag på hver side. Sett tall foran hele formelen, aldri inni den.", 3: "Ta oksygen til slutt, for det står alene i O₂." };
const balQ = (r, n) => { const x = r.av(LIKN.filter(x => x.g <= n && x.g >= Math.max(1, n - 1))); return { type: "balanser", sp: `${x.om}. Balanser likningen.`, venstre: x.v, hoyre: x.h, svar: x.t, ...(n < 3 ? { tell: true } : {}), hint: baltips[n < 3 ? 1 : 3], losning: `**${likT(x)}**\n${telleT(x)}` }; };
const likQ = (r, n) => {
  const x = r.av(LIKN.filter(x => x.g <= n && (n < 3 || x.g > 1))), v = n < 2 ? r.hel(1, 2) : r.hel(1, 4), alle = [...x.v, ...x.h];
  if (v === 1) { const i = r.hel(0, alle.length - 1), s = r.av(Object.keys(atomer(alle[i]))), k = x.t[i] * atomer(alle[i])[s]; return { type: "tall", sp: `Hvor mange **${GNAVN[s]}atomer** er det i **${kjem((x.t[i] === 1 ? "" : x.t[i] + " ") + alle[i])}**?`, svar: k, losning: `Tallet foran gjelder hele formelen: ${x.t[i]} · ${atomer(alle[i])[s]} = **${k}**`, hint: "Gang tallet foran med det lille tallet bak symbolet. Mangler et tall, er det 1." }; }
  if (v === 2) { const feil = x.t.map((t, i) => i === (r.hel(0, x.t.length - 1)) ? t + 1 : t), ok = r.sjanse(.5) || feil.every((t, i) => t === x.t[i]), t = ok ? x.t : feil; return { type: "valg", sp: `Er likningen balansert?\n\n**${likT(x, t)}**`, valg: ["Ja", "Nei"], svar: ok ? "Ja" : "Nei", losning: `Venstre side: ${Object.entries(tellS(x.v, t.slice(0, x.v.length))).map(([k, n]) => `${n} ${k}`).join(", ")}.\nHøyre side: ${Object.entries(tellS(x.h, t.slice(x.v.length))).map(([k, n]) => `${n} ${k}`).join(", ")}.\n${ok ? "Det er likt, så den er balansert." : `Det er ulikt. Riktig er **${likT(x)}**.`}`, hint: "Tell atomene av hvert slag på begge sider av pila." }; }
  if (v === 3) { const i = r.hel(0, x.t.length - 1), l = alle.map((s, j) => (j === i ? "**?** " : x.t[j] === 1 ? "" : x.t[j] + " ") + kjem(s)); return { type: "tall", sp: `Hvilket tall mangler?\n\n${l.slice(0, x.v.length).join(" + ")} → ${l.slice(x.v.length).join(" + ")}`, svar: x.t[i], losning: `**${likT(x)}**\n${telleT(x)}`, hint: "Se på den siden der alt er kjent. Hvor mange atomer må det bli på den andre?" }; }
  const a = LIKN.filter(y => y !== x), f = r.trekk(a, 3); return { type: "valg", sp: `Hvilken likning passer til «${x.om}»?`, svar: likT(x), feil: f.map(y => likT(y)), losning: `**${likT(x)}**\nFinn formlene til stoffene som er nevnt.`, hint: "Hvilke stoffer må være med foran og bak pila?" };
};
/* Les av partikkelbokser: før og etter */
const PBOKS = [[{ H2: 6, O2: 3 }, { H2O: 6 }, "2 H2 + O2 -> 2 H2O"], [{ N2: 2, H2: 6 }, { NH3: 4 }, "N2 + 3 H2 -> 2 NH3"], [{ CO: 6, O2: 3 }, { CO2: 6 }, "2 CO + O2 -> 2 CO2"], [{ CH4: 3, O2: 6 }, { CO2: 3, H2O: 6 }, "CH4 + 2 O2 -> CO2 + 2 H2O"], [{ H2: 4, Cl2: 4 }, { HCl: 8 }, "H2 + Cl2 -> 2 HCl"]];
const pboksQ = r => { const [a, b, l] = r.av(PBOKS), f = r.hel(1, 20); return { type: "valg", sp: "Boksene viser partiklene **før** og **etter** en reaksjon. Hvilken likning passer?\n\nHvitt er H, rødt er O, blått er N, svart er C og grønt er Cl.", fig: rad([[F.partikkelboks(a, { b: 150, fro: f }), "før"], [F.partikkelboks(b, { b: 150, fro: f + 1 }), "etter"]], 150), svar: kjem(l), feil: r.trekk(PBOKS.filter(x => x[2] !== l), 3).map(x => kjem(x[2])), losning: `Før: ${Object.entries(a).map(([k, n]) => `${n} ${kjem(k)}`).join(" og ")}. Etter: ${Object.entries(b).map(([k, n]) => `${n} ${kjem(k)}`).join(" og ")}. Forkortet til minste hele tall blir det **${kjem(l)}**.`, hint: "Finn formelen til molekylene i den venstre boksen først." }; };
Object.assign(FIG, {
  ubal: () => F.tabell([["", "H₂ + O₂", "H₂O"], ["hydrogen", "2", "2"], ["oksygen", "2", "1"]])
});
lag({
  id: "nf8-formler", kap: "Kjemiske reaksjoner", navn: "Reaksjonslikninger", ikon: "⚗️", om: "Skriv reaksjonen med formler, og få regnskapet til å stemme.",
  forklar: () => [
    { t: "«Hydrogen og oksygen blir til vann.» Det er riktig, men det sier ikke *hvor mye*. Kjemikere over hele verden skriver det slik i stedet:\n\n**2 H₂ + O₂ → 2 H₂O**\n\nDette er en **reaksjonslikning**. Den kan leses likt i Norge, Japan og Brasil." },
    { t: "La oss lage den selv. Først skriver vi formlene:\n\nH₂ + O₂ → H₂O\n\nTell atomene på hver side. Oksygen stemmer ikke! Det ene oksygenatomet kan ikke bare forsvinne. Alle atomene som er med inn, må være med ut.", f: FIG.ubal() },
    { t: "Vi må **balansere** likningen med tall foran formlene (koeffisienter).\n• To vannmolekyler gir 2 oksygen: H₂ + O₂ → **2** H₂O\n• Nå er det 4 hydrogen til høyre, så vi trenger to H₂ til venstre: **2** H₂ + O₂ → 2 H₂O\n\nTell igjen: 4 H og 2 O på begge sider." },
    { t: "Slik ser det ut med partikler. Tell atomene av hver farge i de to boksene. Det er like mange, men de sitter sammen på en ny måte.", f: rad([[F.partikkelboks({ H2: 4, O2: 2 }, { b: 150, fro: 7 }), "før"], [F.partikkelboks({ H2O: 4 }, { b: 150, fro: 8 }), "etter"]], 150) },
    { t: "Den vanligste feilen er å endre det **lille** tallet. Kan vi ikke bare skrive H₂O₂? Nei! Da har vi laget et helt annet stoff: hydrogenperoksid, som etser. **Formelen er låst.** Du får bare sette tall *foran*." },
    { t: "En god oppskrift:\n1. Skriv riktige formler.\n2. Tell atomene på hver side.\n3. Balanser metaller og karbon først.\n4. Så hydrogen.\n5. Oksygen til slutt, for O₂ står alene.\n6. Tell på nytt." },
    { t: "Prøv med metan, gassen i naturgass: CH₄ + O₂ → CO₂ + H₂O.\n• Karbon: 1 og 1. Det stemmer.\n• Hydrogen: 4 til venstre, så vi trenger **2** H₂O.\n• Oksygen til høyre: 2 + 2 = 4, altså **2** O₂.\n\n**CH₄ + 2 O₂ → CO₂ + 2 H₂O**", f: rad([[F.partikkelboks({ CH4: 2, O2: 4 }, { b: 150, fro: 2 }), "før"], [F.partikkelboks({ CO2: 2, H2O: 4 }, { b: 150, fro: 9 }), "etter"]], 150) },
    { t: "Noen ganger står det bokstaver etter formelen. De forteller tilstanden: **(s)** fast stoff, **(l)** væske, **(g)** gass og **(aq)** løst i vann.\n\n**Husk:** Like mange atomer av hvert slag på begge sider. Endre bare tallene foran." }
  ],
  V: { Q: 2.6 }, X: [[3.6, 1, 5, balQ], [2.6, 1, 5, likQ], [1, 2, 5, pboksQ]],
  B: `1 # reaksjonslikning # viser en reaksjon med kjemiske formler
1 # koeffisient # tallet foran en formel
1 # å balansere # å få like mange atomer av hvert slag på begge sider
2 # reaktanter # stoffene til venstre for pila
2 # produkter # stoffene til høyre for pila
3 # (g) # stoffet er en gass
3 # (s) # stoffet er fast
3 # (l) # stoffet er en væske
3 # (aq) # stoffet er løst i vann`,
  K: `2 # Slik balanserer du en likning. # Skriv riktige formler for alle stoffene|Tell atomene på hver side|Sett tall foran formlene|Tell en gang til og sjekk # Formlene må være riktige før du begynner å telle.
3 # Balanser forbrenning av metan. Hva gjør du først, og hva til slutt? # Skriv CH₄ + O₂ → CO₂ + H₂O|Sjekk karbonet: 1 på hver side|Sett 2 foran H₂O så hydrogenet stemmer|Tell oksygenet til høyre: 4|Sett 2 foran O₂ # Oksygenet kommer sist, fordi O₂ kan endres uten at noe annet blir forstyrret.
4 # Sorter etter hvor mange **O₂** ett molekyl trenger når det brenner helt. # H₂|CH₄|C₃H₈|C₆H₁₂O₆ # Balanser hver av dem: ½, 2, 5 og 6 O₂ per molekyl.`,
  Y: `1 # I en balansert likning er det like mange [atomer|molekyler] av hvert slag på begge sider. Du får lov til å endre tallene [foran formlene|inni formlene]. # Antall molekyler kan være ulikt.
2 # 3 CO₂ betyr tre [molekyler|atomer]. Til sammen er det [3|6|1] karbonatomer og [6|3|2] oksygenatomer. # Gang tallet foran med det lille tallet.
3 # I likningen 2 H₂O(l) → 2 H₂(g) + O₂(g) blir [en væske|en gass] til [to gasser|en væske|et fast stoff]. # (l) er væske og (g) er gass.
4 # Når 2 H₂ og 1 O₂ reagerer, blir tre molekyler til [to|tre|fire], men antall atomer er [det samme|større|mindre]. # Det er atomene som blir bevart, ikke antall molekyler.`,
  P: `1 # Du kan bare endre tallene foran formlene. # Du kan endre det lille tallet i formelen så regnskapet går opp.
1 # Pila betyr «blir til». # Pila betyr «er større enn».
2 # I en balansert likning er det like mange av hvert slags atom på begge sider. # Det må være like mange molekyler på begge sider av pila.
2 # Ingen tall foran formelen betyr én. # Ingen tall foran formelen betyr null.
3 # H₂O₂ er et annet stoff enn H₂O. # H₂O₂ betyr to vannmolekyler.
4 # 2 H₂ + O₂ → 2 H₂O og 4 H₂ + 2 O₂ → 4 H₂O har samme forhold. # 4 H₂ + 2 O₂ → 4 H₂O er en helt annen reaksjon enn 2 H₂ + O₂ → 2 H₂O.
5 # Likningen for fotosyntesen er den omvendte av likningen for celleånding. # Celleånding lager sukker av karbondioksid og vann.`,
  Q: `1 # Hvorfor må en likning balanseres? # Atomer kan ikke bli borte eller oppstå # Det skal være like mange stoffer på hver side|Det skal se ryddig ut|Tallene må alltid være partall # Regnskapet for hvert grunnstoff må gå opp. # Hvor blir atomene av i en reaksjon?
1 # Hva betyr tallet 2 i **2** H₂O? # To vannmolekyler # To hydrogenatomer i molekylet~Det er det lille tallet som sier det.|To grader|To liter # Tallet foran gjelder hele formelen. # Hva er forskjellen på 2 foran og ₂ inni?
1 # Hva er galt i regnskapet i tabellen? # oksygen # hydrogen|begge|ingenting # Det er to oksygenatomer foran pila og ett etter. # Sammenlign de to kolonnene. # ubal
2 # En elev balanserer slik: H₂ + O₂ → H₂O₂. Hva er feil? # Eleven har endret selve stoffet # Det er for mye hydrogen|Pila peker feil vei|Det er ingen feil, for tallene stemmer # Tallene stemmer, men H₂O₂ er ikke vann. Formelen til produktet er låst. # Hvilket stoff skulle det bli?
2 # Hvor mange atomer er det til sammen i 2 CO₂? # 6 # 4|3|5 # Hvert molekyl har 3 atomer. 2 · 3 = 6. # Tell atomene i ett molekyl først.
3 # Hva betyr CO₂(g)? # karbondioksid som gass # karbondioksid i gram~Det er lett å tro, men (g) står for gass.|karbondioksid som er grønn|karbondioksid løst i vann # (s) er fast, (l) er væske, (g) er gass og (aq) er løst i vann. # Bokstaven forteller tilstanden.
3 # Hvorfor er det lurt å balansere oksygen til slutt når O₂ står alene? # Tallet foran O₂ endrer ikke de andre grunnstoffene # Oksygen er det letteste grunnstoffet|Oksygen er minst viktig|Oksygen finnes bare på én side # Setter du et tall foran O₂, forstyrrer du ikke regnskapet for karbon og hydrogen. # Hvilke andre atomer er det i O₂?
3 # I likningen N₂ + 3 H₂ → 2 NH₃ har du 5 N₂-molekyler. Hvor mange H₂ trengs? # 15 # 3|5|10~Det er så mange NH₃ det blir. # Hvert N₂ trenger 3 H₂: 5 · 3 = 15. # Hvor mange H₂ går med til ett N₂?
4 # 10 H₂ og 10 O₂ er i en boks og reagerer til vann. Hva blir til overs? # 5 O₂ # 5 H₂|ingenting~Da måtte det vært dobbelt så mange H₂ som O₂.|10 O₂ # 2 H₂ trenger 1 O₂. 10 H₂ bruker 5 O₂, og 5 O₂ er igjen. # Hvem blir det slutt på først?
4 # Hvorfor er det **ikke** nødvendig at antall molekyler er likt på begge sider? # Atomene kan sitte sammen i større eller mindre grupper # Molekyler veier ingenting|Noen molekyler forsvinner alltid ut i lufta|Pila betyr «mindre enn» # Tre molekyler (2 H₂ og O₂) blir til to (2 H₂O), men det er seks atomer hele veien. # Hva er det som blir bevart?
5 # Bensin har blant annet oktan, C₈H₁₈. Hvor mange CO₂ blir det av ett oktanmolekyl? # 8 # 1|18|9~Det er så mange vannmolekyler det blir. # Alle de 8 karbonatomene havner i hvert sitt CO₂. # Følg karbonatomene.
5 # Du ser likningen C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O. Hvor kommer karbonet i CO₂ du puster ut, fra? # fra sukkeret i maten # fra oksygenet i lufta|fra vannet du drikker|fra lungene # Bare druesukkeret har karbon foran pila. # I hvilket stoff til venstre finnes C?
5 # Hydrogen kalles et rent drivstoff. Hva i likningen 2 H₂ + O₂ → 2 H₂O støtter det? # Produktet er bare vann # Det er lite hydrogen i likningen|Oksygenet er gratis|Det lages karbondioksid # Det blir ingen CO₂ når hydrogenet brukes. Men det spiller en rolle hvordan hydrogenet er laget. # Hva kommer ut etter pila?`,
  rask: r => { const y = r.av([["2 H2O", "H", 4], ["3 CO2", "O", 6], ["2 NH3", "H", 6], ["2 CH4", "H", 8], ["3 H2O", "O", 3], ["2 Al2O3", "Al", 4], ["2 Al2O3", "O", 6], ["5 O2", "O", 10], ["4 CO2", "C", 4], ["2 C3H8", "C", 6], ["3 N2", "N", 6], ["2 SO2", "O", 4]]); return { q: `${kjem(y[0])}. Antall ${GNAVN[y[1]]}atomer?`, svar: String(y[2]), feil: [...new Set([y[2] + 1, y[2] * 2, y[2] - 1, y[2] + 2])].filter(k => k > 0).slice(0, 3).map(String) }; }
});

/* ============================== MASSEBEVARING ============================== */
/* Reaksjoner med masser som passer: [stoff, gram]… før | etter */
const MREAK = R(`hydrogen:4|oksygen:32 # vann:36
karbon:12|oksygen:32 # karbondioksid:44
jern:56|svovel:32 # jernsulfid:88
magnesium:48|oksygen:32 # magnesiumoksid:80
natrium:46|klor:71 # natriumklorid:117
metan:16|oksygen:64 # karbondioksid:44|vann:36
propan:44|oksygen:160 # karbondioksid:132|vann:72
kobber:127|oksygen:32 # kobberoksid:159
svovel:32|oksygen:32 # svoveldioksid:64
nitrogen:28|hydrogen:6 # ammoniakk:34
kalsiumkarbonat:100 # kalsiumoksid:56|karbondioksid:44
druesukker:180|oksygen:192 # karbondioksid:264|vann:108`).map(l => l.map(s => D(s).map(x => { const [n, g] = x.split(":"); return [n, +g]; })));
const masseQ = (r, n) => {
  const [a, b] = r.av(n < 3 ? MREAK.filter(m => m[0].length + m[1].length < 4) : MREAK), k = r.av(n < 3 ? [.5, 1] : [.1, .25, .5, 1.5, 2]), alle = [...a.map(x => [...x, 0]), ...b.map(x => [...x, 1])].map(([s, g, h]) => [s, runde(g * k, 2), h]), i = r.hel(0, alle.length - 1), x = alle[i], sum = h => runde(alle.filter(y => y[2] === h).reduce((p, y) => p + y[1], 0), 2), tot = sum(0), andre = alle.filter((y, j) => j !== i && y[2] === x[2]);
  const vis = h => alle.filter(y => y[2] === h).map(y => y === x ? `**? g** ${y[0]}` : `${tall(y[1])} g ${y[0]}`).join(" + ");
  return { type: "tall", sp: `Alt skjer i en lukket beholder, og alt blir brukt opp. Hvilken masse mangler?\n\n${vis(0)} → ${vis(1)}`, svar: x[1], enhet: "g", losning: `Massen før er lik massen etter. ${andre.length ? `${tall(tot)} g − ${andre.map(y => tall(y[1]) + " g").join(" − ")} = **${tall(x[1])} g**` : `Den andre siden er ${alle.filter(y => y[2] !== x[2]).map(y => tall(y[1]) + " g").join(" + ")} = **${tall(x[1])} g**`}.`, hint: "Regn ut den siden av pila der du kjenner alle tallene. Den andre siden må bli like stor." };
};
/* Åpen eller lukket beholder på vekta */
const brusFig = tett => `<g stroke-linejoin="round" stroke-linecap="round"><path d="M-34 -30H8V-6Q8 -2 4 -2H-30Q-34 -2 -34 -6Z" fill="#8cc6e8" opacity=".85"/><path d="M-34 -58V-6Q-34 -2 -30 -2H4Q8 -2 8 -6V-58" fill="none" stroke="#5f86a3" stroke-width="2.4"/><ellipse cx="28" cy="-7" rx="13" ry="4" fill="#fff" stroke="#8b93a3" stroke-width="1.6"/><path d="M15 -7V-4Q28 4 41 -4V-7" fill="#e9ecf2" stroke="#8b93a3" stroke-width="1.6"/>${tett ? `<path d="M-54 -88H54V0H-54Z" fill="#cfe3f2" fill-opacity=".28" stroke="#4d6478" stroke-width="3"/><path d="M-60 -98H60V-86H-60Z" fill="#5f7f98" stroke="#39505f" stroke-width="2"/>` : ""}</g>`;
const vektQ = (r, n) => {
  const s = r.hel(2200, 3900) / 10, g = r.hel(4, 24) / 10, aapen = r.sjanse(.55), v = r.hel(1, n < 3 ? 2 : 3);
  if (v === 1) return { type: "valg", sp: `${aapen ? "En brusetablett ligger ved siden av et **åpent** glass med vann på vekta." : "En brusetablett ligger ved siden av et glass vann. Alt står inne i en **helt tett** boks på vekta."} Så slippes tabletten oppi. Hva viser vekta når det har sluttet å bruse?`, fig: F.digitalvekt(s, { ting: brusFig(!aapen) }), valg: ["mindre enn før", "det samme som før", "mer enn før"], svar: aapen ? "mindre enn før" : "det samme som før", losning: aapen ? "Karbondioksidet går ut i lufta og er ikke lenger på vekta. Vekta viser **mindre**, men ingen atomer er borte. Teller du med gassen, er massen den samme." : "Ingenting slipper ut. Gassen veier like mye som stoffene den ble laget av, så vekta viser **det samme**.", hint: "Kan gassen slippe ut?" };
  if (v === 2) return { type: "tall", sp: `Glass, vann og brusetablett veier **${tall(s)} g**. Etter at tabletten har bruset i et **åpent** glass, viser vekta **${tall(runde(s - g, 1))} g**. Hvor mye karbondioksid har gått ut i lufta?`, svar: runde(g, 1), enhet: "g", losning: `${tall(s)} g − ${tall(runde(s - g, 1))} g = **${tall(runde(g, 1))} g**. Så mye veier gassen som slapp ut.`, hint: "Forskjellen på vekta er det som har forlatt glasset." };
  const m = r.hel(20, 80) / 10, o = Math.max(.2, runde(m * r.hel(8, 35) / 100, 1)); return { type: "tall", sp: `En dott stålull veier **${tall(m)} g**. Etter at den har reagert med lufta, veier den **${tall(runde(m + o, 1))} g**. Hvor mye oksygen er bundet i den?`, svar: runde(o, 1), enhet: "g", losning: `${tall(runde(m + o, 1))} g − ${tall(m)} g = **${tall(runde(o, 1))} g** oksygen. Atomene kom fra lufta.`, hint: "Hvor kom den ekstra massen fra?" };
};
Object.assign(FIG, {
  lukket: () => F.bilde("massebevaring"),
  vedtab: () => F.tabell([["Det vi måler", "Masse"], ["ved før", "1000 g"], ["aske etter", "10 g"]]),
  forsok4: () => F.tabell([["Forsøk", "Før", "Etter"], ["1 åpent glass", "245,0 g", "243,8 g"], ["2 tett flaske", "245,0 g", "245,0 g"], ["3 tett flaske, lokket åpnet til slutt", "245,0 g", "243,8 g"]])
});
lag({
  id: "nf8-massebevaring", kap: "Kjemiske reaksjoner", navn: "Massen er bevart", ikon: "🧮", om: "Ingen atomer blir borte, selv om det ser sånn ut.",
  forklar: () => [
    { t: "Du legger et kilo ved i peisen. Neste morgen er det igjen en liten håndfull aske på omtrent 10 gram. Hvor er de andre 990 grammene? Lenge trodde også forskerne at noe bare ble borte. Men så begynte noen å **veie gassene** også." },
    { t: "På 1770-tallet gjorde den franske kjemikeren Lavoisier forsøk i **lukkede** beholdere. Han veide alt før og alt etter, også lufta. Vekta viste det samme hver gang. Det er loven om **massebevaring**:\n\n**Massen til reaktantene = massen til produktene**" },
    { t: "Her er en brusetablett i en tett flaske. Trykk på delene. Tabletten blir borte, og det bruser kraftig. Hva skjer med tallet på vekta?", f: F.bilde("massebevaring", { utforsk: true }) },
    { t: "**Hvorfor** er det slik? Fordi atomene verken blir laget eller ødelagt i en kjemisk reaksjon. De bytter bare plass. Samme atomer betyr samme masse. Tell dem i de to boksene!", f: rad([[F.partikkelboks({ CH4: 2, O2: 4 }, { b: 150, fro: 2 }), "før"], [F.partikkelboks({ CO2: 2, H2O: 4 }, { b: 150, fro: 9 }), "etter"]], 150) },
    { t: "Hva hvis glasset er **åpent**? Da viser vekta mindre etterpå. Loven gjelder fortsatt! Gassen har bare forlatt vekta. **Å gå ut av glasset er ikke det samme som å bli borte.** En vanlig misforståelse er at gasser ikke veier noe. Men 1 liter karbondioksid veier nesten 2 gram.", f: FIG.forsok4() },
    { t: "Det kan også gå motsatt vei. Når stålull reagerer med oksygen, blir den **tyngre**. Oksygenatomene fra lufta har satt seg fast. Massen til oksygenet må regnes med på venstre side." },
    { t: "Loven er et nyttig regneverktøy. Kjenner du alle massene unntatt én, kan du finne den:\n\n12 g karbon + 32 g oksygen → **?** g karbondioksid\n\n12 g + 32 g = **44 g**.\n\nEller motsatt: Ble det 44 g av 12 g karbon, må det ha gått med 44 − 12 = 32 g oksygen." },
    { t: "Tilbake til peisen: Karbonet og hydrogenet i veden reagerte med oksygen fra lufta og gikk opp gjennom pipa som karbondioksid og vanndamp. Kunne du samlet alt, ville det veid **mer** enn vedkubbene, for oksygenet er kommet i tillegg.\n\n**Husk:** Atomene er bevart. Derfor er massen bevart. Leter du etter noe som mangler, så tenk på gassene." }
  ],
  V: { Q: 3 }, X: [[3, 1, 5, masseQ], [2, 1, 5, vektQ]],
  B: `1 # massebevaring # massen er like stor før og etter en reaksjon
1 # reaktanter # stoffene som blir brukt i reaksjonen
1 # produkter # stoffene som blir laget i reaksjonen
2 # lukket system # ingen stoffer kan gå inn eller ut
2 # åpent system # gasser kan gå ut til eller inn fra lufta
3 # aske # mineralene som er igjen når ved har brent`,
  K: `2 # Du vil vise at massen er bevart når en brusetablett løser seg. # Legg tabletten i en ballong og tre den over en flaske med litt vann|Vei alt sammen|Hell tabletten ned i vannet|Vent til det har sluttet å bruse|Vei alt på nytt med ballongen på # Ballongen fanger gassen. Dette kan du prøve hjemme. En svært nøyaktig vekt kan vise litt mindre, fordi lufta løfter litt på den oppblåste ballongen.
3 # Hva skjer med karbonatomene i en vedkubbe? # Karbonet er bundet i veden|Veden blir varm og begynner å brenne|Karbonet binder seg til oksygen fra lufta|Karbondioksidet stiger opp gjennom pipa|Et tre tar opp karbondioksidet og bruker karbonet på nytt # Atomene er de samme hele veien.
4 # Sorter etter hvor mye produkt det blir i alt, fra minst til mest. # 2 g hydrogen + 16 g oksygen|12 g karbon + 32 g oksygen|56 g jern + 32 g svovel|46 g natrium + 71 g klor # Legg sammen massene på hver side av plusstegnet: 18 g vann, 44 g karbondioksid, 88 g jernsulfid og 117 g natriumklorid.`,
  Y: `1 # I en kjemisk reaksjon er massen [den samme|mindre|større] før og etter, fordi [atomene|formen|fargen] er den samme. # Atomene bytter bare plass.
2 # Brenner du et stearinlys på en vekt, viser vekta [mindre og mindre|mer og mer|det samme], fordi [gassene går ut i lufta|massen blir borte|lyset blir kaldere]. # Karbondioksid og vanndamp forlater vekta.
3 # 24 g magnesium blir til 40 g magnesiumoksid. Da har magnesiumet bundet [16|64|24] g [oksygen|nitrogen|karbon]. # 40 − 24 = 16.
4 # En bil bruker 1 kg bensin og slipper ut omtrent 3 kg karbondioksid. Den ekstra massen kommer fra [oksygenet i lufta|motoren|varmen]. # Hvert karbonatom får med seg to oksygenatomer, som er tyngre enn det selv.`,
  P: `1 # Gasser har masse. # Gasser veier ingenting.
1 # Atomene blir ikke borte når noe brenner. # Når noe brenner opp, forsvinner atomene.
2 # I en tett beholder viser vekta det samme før og etter reaksjonen. # Vekta viser alltid mindre når det har bruset, også i en tett beholder.
3 # Noe kan bli tyngre når det reagerer med oksygen. # Alt blir lettere når det reagerer med oksygen.
3 # Røyk og usynlige gasser må regnes med i produktene. # Bare det du kan se, teller med i massen.
4 # Når is smelter i et tett glass, er massen den samme. # Vann veier mer enn isen det kom fra.
5 # Karbonet i kroppen din har vært i mange andre ting før. # Kroppen lager nye karbonatomer når du vokser.`,
  I: [{ b: "massebevaring", n: [1, 4], uten: { tablett: "for", for: "tablett lokk", etter: "gass lokk" }, ei: { tablett: "for" }, d: `1 # lokk # det tette lokket # hindrer gassen i å slippe ut
1 # tablett # brusetabletten # reagerer når den kommer i vannet
2 # gass # gassen # er karbondioksid og har masse
2 # for # flaska før reaksjonen # har tabletten hengende tørt
2 # etter # flaska etter reaksjonen # veier det samme selv om tabletten er borte` }],
  Q: `1 # 5 g av et stoff reagerer med 3 g av et annet i en tett boks. Hva veier produktet? # 8 g # 2 g|15 g|mindre enn 8 g, for noe går alltid tapt # 5 g + 3 g = 8 g. Alt er fortsatt i boksen. # Alle atomene er der fortsatt.
1 # Hvorfor brukte Lavoisier lukkede beholdere? # Så ingen gass kunne gå ut eller inn # Så stoffene ikke ble kalde|Så ingen skulle se hva han gjorde|Så reaksjonen gikk raskere # I åpne beholdere forsvinner gassen fra vekta, og regnskapet ser galt ut. # Hva går lett bort fra en åpen beholder?
1 # Hvor blir det av massen når et lys brenner ned? # Den går ut i lufta som gasser # Den blir til lys og varme|Den blir borte for alltid|Den synker ned i lysestaken # Karbondioksid og vanndamp veier like mye som stearinen og oksygenet til sammen. # Hva lages i en forbrenning?
2 # Hvilket forsøk i tabellen viser best at massen er bevart? # forsøk 2 # forsøk 1~Der slapp gassen ut.|forsøk 3|ingen av dem # Flaska var tett hele tiden, og vekta viste 245,0 g både før og etter. # I hvilket forsøk kunne ingenting slippe ut? # forsok4
2 # Hvor mye gass slapp ut da lokket ble åpnet i forsøk 3? # 1,2 g # 0 g|243,8 g|2,4 g # 245,0 g − 243,8 g = 1,2 g. # Sammenlign før og etter. # forsok4
2 # Hvorfor blir en rusten spiker tyngre enn den var da den var ny? # Den har bundet oksygen og vann # Rust er tyngre fordi den er brun|Jernatomene har delt seg i to|Spikeren har blitt lengre # Atomer fra lufta og vannet er kommet i tillegg. # Hva reagerer jernet med når det ruster?
3 # Se på tabellen. Hvor er de 990 grammene som mangler? # De er blitt til gasser som gikk ut av pipa # De er blitt til varme|De har blitt borte|De ligger igjen under asken # Karbonet og hydrogenet i veden ble til karbondioksid og vanndamp. # Hva mangler i målingen? # vedtab
3 # Hvorfor veier gassene fra peisen til sammen **mer** enn veden? # Oksygenet fra lufta er med i gassene # Varme gjør gasser tyngre|Pipa gir fra seg stein|Vekta viser feil når det er varmt # Hvert karbonatom har tatt med seg to oksygenatomer. # Hva reagerer veden med?
3 # 10 g av et stoff brenner. Du samler 14 g karbondioksid og 9 g vann. Hvor mye oksygen gikk med? # 13 g # 23 g~Det er massen til produktene.|5 g|33 g # Etter: 14 + 9 = 23 g. Før: 10 g + oksygen. 23 − 10 = 13 g. # Regn ut summen etter pila først.
4 # En elev sier: «Loven stemmer ikke, for vekta viste 3 g mindre etterpå.» Hva er det beste svaret? # Var beholderen tett? # Loven gjelder bare for metaller|Du må ha regnet i hodet|Massen er bare bevart når det er kaldt # Åpen beholder er den vanligste forklaringen. Se etter gass som kan ha gått ut. # Hva må du sjekke først?
4 # Hvorfor stemmer massen, men ikke volumet, når 2 L hydrogen og 1 L oksygen blir til noen få dråper vann? # Atomene er like mange, men ligger mye tettere # Noen av atomene er borte|Vann veier mindre enn gass|Volumet er alltid bevart, så noe er galt # I en gass er det langt mellom molekylene. I væske ligger de tett. # Hva er forskjellen på en gass og en væske?
4 # 4 g hydrogen trenger 32 g oksygen. Du har 4 g hydrogen og 40 g oksygen i en tett boks. Hva er i boksen etter reaksjonen? # 36 g vann og 8 g oksygen # 44 g vann~Det er ikke nok hydrogen til å bruke alt oksygenet.|36 g vann og ingenting annet|32 g vann og 12 g hydrogen # 40 − 32 = 8 g oksygen blir til overs. 36 + 8 = 44 g, som er det samme som før. # Hvor mye oksygen blir brukt?
5 # Et stort tre veier flere tonn, men jorda i potta der frøet ble sådd, er nesten like tung som før. Hvor kommer massen fra? # mest fra karbondioksid i lufta og fra vann # mest fra jorda~Bare litt mineraler kommer fra jorda.|fra sollyset|treet lager nye atomer # Karbonet i treverket er hentet fra lufta gjennom fotosyntesen. # Hvilke stoffer bruker fotosyntesen?
5 # Kroppen din puster ut mer masse enn den puster inn. Hvorfor blir du ikke lettere og lettere? # Du spiser og drikker ny masse # Kroppen lager nye atomer i magen|Lufta du puster ut, veier ingenting|Massen gjelder ikke for levende ting # Karbonet i det du puster ut, kommer fra maten. Regnskapet går opp når alt telles med. # Hva kommer inn i kroppen?
5 # I et forsøk er massen etterpå 0,1 g mindre enn før i en tett flaske. Vekta har usikkerhet på ± 0,1 g. Hva kan du slutte? # Resultatet passer med at massen er bevart # Loven om massebevaring er motbevist|Flaska må ha eksplodert|Akkurat 0,1 g atomer er blitt borte # Forskjellen er ikke større enn usikkerheten i målingen. # Hvor nøyaktig er vekta?`,
  rask: r => { const a = r.hel(2, 40), b = r.hel(2, 40), v = r.sjanse(.5); return v ? { q: `${a} g + ${b} g → ? g`, svar: `${a + b} g`, feil: [a + b + 1, a + b - 2, Math.abs(a - b) + (a === b ? 3 : 0)].filter(x => x !== a + b).map(x => `${x} g`).filter((x, i, l) => l.indexOf(x) === i) } : { q: `${a} g + ? g → ${a + b} g`, svar: `${b} g`, feil: [...new Set([b + 1, a + 2 * b, b + 10, b + 3])].filter(x => x !== b).slice(0, 3).map(x => `${x} g`) }; }
});

/* ============================== MIKROSKOPET ============================== */
const OKUL = [10, 15, 5], OBJE = [4, 10, 20, 40, 60, 100];
const forstQ = (r, n) => {
  const ok = n < 3 ? 10 : r.av(OKUL), ob = r.av(OBJE), v = n === 1 ? 1 : n === 2 ? r.hel(1, 2) : r.hel(1, 5);
  if (v === 1) return { type: "tall", sp: `Okularet forstørrer **${ok} ganger**, og objektivet **${ob} ganger**. Hvor mange ganger forstørrer mikroskopet?`, svar: ok * ob, losning: `Vi ganger de to linsene: ${ok} · ${ob} = **${tall(ok * ob)} ganger**`, hint: "Den ene linsen forstørrer bildet fra den andre. Skal du legge sammen eller gange?", hvis: { [String(ok + ob)]: "Du la sammen. Forstørrelsene skal ganges." } };
  if (v === 2) return { type: "tall", sp: `Du ser noe **${tall(ok * ob)} ganger** forstørret. Okularet forstørrer ${ok} ganger. Hvilket objektiv er i bruk?`, svar: ob, enhet: "×", losning: `${tall(ok * ob)} : ${ok} = **${ob}**. Det er objektivet som forstørrer ${ob} ganger.`, hint: "Del den samlede forstørrelsen på okularet." };
  if (v === 3) { const s = r.av([10, 20, 30, 50, 80, 100]), f = r.av([100, 200, 400, 500]), mm = s * f / 1000; return { type: "tall", sp: `En celle er **${s} µm** lang. Hvor lang blir den på et bilde som er forstørret **${f} ganger**? Svar i **mm**.`, svar: runde(mm, 2), enhet: "mm", losning: `${s} µm · ${f} = ${tall(s * f)} µm.\n1000 µm = 1 mm, så det blir **${tall(runde(mm, 2))} mm**.`, hint: "Gang først. Så gjør du om fra mikrometer til millimeter ved å dele på 1000." }; }
  if (v === 4) { const s = r.av([5, 10, 20, 25, 40, 50]), f = r.av([100, 200, 400, 1000]), mm = runde(s * f / 1000, 2); return { type: "tall", sp: `På et bilde som er forstørret **${tall(f)} ganger**, er cellen **${tall(mm)} mm** lang. Hvor lang er den i virkeligheten? Svar i **µm**.`, svar: s, enhet: "µm", losning: `${tall(mm)} mm = ${tall(mm * 1000)} µm.\n${tall(mm * 1000)} µm : ${tall(f)} = **${s} µm**`, hint: "Gjør om til mikrometer først (1 mm = 1000 µm). Del så på forstørrelsen." }; }
  const d = r.av([4, 2, 1.8, .4]), a = r.av([4, 5, 8, 10, 20]), k = runde(d * 1000 / a, 1); return { type: "tall", sp: `Synsfeltet er **${tall(d)} mm** bredt. Det er plass til omtrent **${a} celler** på rekke tvers over. Omtrent hvor lang er én celle? Svar i **µm**.`, svar: k, enhet: "µm", losning: `${tall(d)} mm = ${tall(d * 1000)} µm.\n${tall(d * 1000)} µm : ${a} = **${tall(k)} µm**`, hint: "Gjør synsfeltet om til mikrometer, og del på antall celler." };
};
/* Størrelser: ting # nm */
const STR = R(`et vannmolekyl # 0.3 # 0,3 nm
et virus # 100 # 0,1 µm
en bakterie # 2000 # 2 µm
en rød blodcelle # 7500 # 7,5 µm
en vanlig dyrecelle # 20000 # 20 µm
en plantecelle # 60000 # 60 µm
et hårstrå på tvers # 80000 # 0,08 mm
et sandkorn # 500000 # 0,5 mm
et hønseegg # 55000000 # 5,5 cm`).map(([t, s, vis]) => ({ t, s: +s, vis }));
const strQ = (r, n) => {
  if (r.sjanse(.5)) { const l = r.trekk(STR, n < 3 ? 4 : 5).sort((a, b) => a.s - b.s).filter((x, i, a) => !i || x.s > a[i - 1].s * 2); if (l.length < 3) return strQ(r, n); return { type: "rekke", sp: "Sorter fra **minst** til **størst**.", svar: l.map(x => x.t), losning: l.map(x => `${x.t}: omtrent ${x.vis}`).join("\n"), hint: "Molekyler er minst, så kommer virus, så bakterier, så cellene våre." }; }
  const S2 = ["Med øynene", "Med lys\u00ADmikroskop", "Bare med elektron\u00ADmikroskop"], g = x => x.s >= 1e5 ? 0 : x.s > 1000 ? 1 : 2, alle = [...STR.filter(x => x.s > 1 && !/hårstrå/.test(x.t)), { t: "et maurbein", s: 2e5 }, { t: "ribosomene i en celle", s: 25 }, { t: "en gjærcelle", s: 5000 }, { t: "kjernen i en løkcelle", s: 10000 }, { t: "hinnen rundt en celle, sett på tvers", s: 8 }, { t: "et blad", s: 5e7 }], l = [0, 1, 2].flatMap(k => r.trekk(alle.filter(x => g(x) === k), 2)); return { type: "sorter", sp: "Hva må til for å se dette?", kurver: S2, ting: r.bland(l).map(x => [x.t, g(x)]), losning: "Øyet kan se ting ned til omtrent 0,1 mm. Et lysmikroskop klarer ned til omtrent 0,2 µm, så celler og bakterier er synlige. Virus og ribosomer er enda mindre.", hint: "Øyet klarer ned til omtrent 0,1 mm. Lysmikroskopet klarer celler og bakterier." };
};
Object.assign(FIG, {
  prefiks: () => F.tabell([["Enhet", "Så mange i 1 mm"], ["millimeter (mm)", "1"], ["mikrometer (µm)", "1000"], ["nanometer (nm)", "1 000 000"]]),
  felt: () => F.bilde("mikroskop", { lys: ["felt"] }), strfig: () => F.bilde("storrelser")
});
lag({
  id: "nf8-mikroskop", kap: "Celler", navn: "Mikroskopet og de små målene", ikon: "🔬", om: "Se det øyet ikke klarer, og regn ut hvor stort det er.",
  forklar: () => [
    { t: "På 1670-tallet satt tøyhandleren Leeuwenhoek i Nederland og kikket på en vanndråpe gjennom en linse han hadde slipt selv. Dråpen var full av små skapninger som svømte omkring! Ingen hadde sett dem før. Mikroskopet åpnet en helt ny verden." },
    { t: "Et lysmikroskop har **to linser** du ser gjennom. **Objektivet** er nærmest prøven, og **okularet** er nærmest øyet. Lyset kommer nedenfra og går gjennom prøven. Trykk på delene.", f: F.bilde("mikroskop", { utforsk: true }) },
    { t: "Hvor mye forstørrer det? Okularet forstørrer bildet som objektivet har laget. Derfor skal du **gange**:\n\nokular 10 × og objektiv 40 × gir 10 · 40 = **400 ganger**\n\nMange tror at tallene skal legges sammen, men da ville det bare blitt 50." },
    { t: "Slik bruker du det:\n1. Start med det **minste** objektivet.\n2. Skru bordet opp mens du ser fra **siden**.\n3. Se i okularet, og skru bordet sakte **ned** til bildet blir skarpt.\n4. Finn det du leter etter, og bytt til større objektiv.\n5. Bruk nå bare **finskruen**." },
    { t: "Prøven må være så **tynn** at lyset slipper gjennom. Den tynne hinnen på innsiden av et løkskall er perfekt, for den er bare én celle tykk. Vi legger den i en vanndråpe på et objektglass og senker dekkglasset skrått ned, så det ikke blir luftbobler. Mange celler er gjennomsiktige. Derfor bruker vi et fargestoff som gjør kjernen synlig." },
    { t: "Celler er så små at millimeter blir upraktisk. Vi bruker **mikrometer** (µm) og **nanometer** (nm).", f: FIG.prefiks() },
    { t: "Her er noen størrelser. Trykk deg gjennom dem. Øyet ditt klarer ned til omtrent 0,1 mm. Et lysmikroskop klarer ned til omtrent 0,2 µm. Virus er mindre enn det og krever et **elektronmikroskop**.", f: F.bilde("storrelser", { utforsk: true }) },
    { t: "Du kan **måle** med mikroskopet. Er synsfeltet 2 mm bredt, og det er plass til 10 løkceller på rekke, er hver celle 2 mm : 10 = 0,2 mm = 200 µm.\n\n**Husk:** Forstørrelse = okular · objektiv. 1 mm = 1000 µm. Start alltid med minst forstørrelse." }
  ],
  V: { Q: 3, I: 2 }, X: [[3, 1, 5, forstQ], [1.5, 1, 5, strQ]],
  B: `1 # okular # linsen du ser gjennom
1 # objektiv # linsen nærmest prøven
1 # preparat # prøven som er gjort klar på glasset
2 # synsfelt # det runde området du ser i mikroskopet
2 # dekkglass # det tynne glasset som legges over prøven
2 # mikrometer # en tusendels millimeter
3 # nanometer # en milliondels millimeter
3 # elektronmikroskop # bruker elektroner i stedet for lys og ser mye mindre ting
4 # oppløsning # hvor tett to punkter kan være og fortsatt ses som to`,
  K: `1 # Slik begynner du å bruke mikroskopet. # Legg preparatet på bordet|Finn fram prøven med det minste objektivet|Flytt det du vil se på, til midten av synsfeltet|Bytt til et større objektiv|Gjør bildet skarpt igjen med finskruen # Med liten forstørrelse ser du mye og finner lett fram.
2 # Slik lager du et preparat av løk. # Riv av den tynne hinnen på innsiden av et løkskall|Legg den i en dråpe vann med fargestoff på objektglasset|Senk dekkglasset skrått ned|Legg preparatet på bordet i mikroskopet # Senker du dekkglasset skrått, blir det færre luftbobler.
3 # Sorter fra **minst** til **størst** forstørrelse. # okular 10 × og objektiv 4 ×|okular 5 × og objektiv 10 ×|okular 15 × og objektiv 10 ×|okular 10 × og objektiv 40 × # 40, 50, 150 og 400 ganger.
4 # Sorter fra **minst** til **størst**. # 500 nm|2 µm|0,05 mm|200 µm|1 mm # I mikrometer: 0,5, 2, 50, 200 og 1000.`,
  Y: `1 # Du ganger forstørrelsen til [okularet|lampen|stativet] med forstørrelsen til [objektivet|bordet|skruen]. # De to linsene arbeider sammen.
2 # Når du bytter til større forstørrelse, ser du et [mindre|større] område av prøven, og bildet blir ofte [mørkere|lysere]. # Lyset fra et lite område skal fylle hele bildet.
3 # 0,02 mm er det samme som [20|2|200] µm. En celle på 50 µm er [0,05|0,5|5] mm. # Gang eller del med 1000.
4 # Et virus er omtrent 0,1 µm. Et lysmikroskop klarer ned til omtrent 0,2 µm. Derfor [ser vi ikke|ser vi] viruset i lysmikroskopet, [uansett hvor mye|så lenge] vi forstørrer. # Bildet blir større, men ikke skarpere.`,
  P: `1 # Du starter med det minste objektivet. # Du starter med det største objektivet, så du ser mest mulig.
1 # Prøven må være tynn, så lyset kommer gjennom. # Prøven bør være så tykk som mulig.
2 # Forstørrelsene til de to linsene skal ganges. # Forstørrelsene til de to linsene skal legges sammen.
2 # Når du flytter glasset mot høyre, flytter bildet seg vanligvis mot venstre. # Cellene blir større av å ligge i mikroskopet.
3 # Luftbobler ser ut som runde ringer med mørk kant. # Alle runde ringer i mikroskopet er celler.
4 # Mer forstørrelse gir ikke alltid flere detaljer. # Med nok forstørrelse kan et lysmikroskop vise atomer.
5 # Fargestoff kan drepe cellene, så noen prøver må ses uten. # Fargestoffet viser cellenes egentlige farge.`,
  I: [{ b: "mikroskop", n: [1, 4], ei: { preparat: "bord" }, d: `1 # okular # okularet # er linsen du ser gjennom
1 # objektiv # objektivet # er linsen nærmest prøven
1 # lampe # lampen # sender lys opp gjennom prøven
1 # bord # objektbordet # holder prøven på plass
2 # preparat # preparatet # er prøven på et glass med dekkglass over
2 # skrue # grovskruen og finskruen # flytter bordet opp og ned
2 # stativ # stativet # er det du holder i når du bærer mikroskopet
3 # revolver # revolveren # dreies når du vil bytte forstørrelse
3 # kondensor # kondensoren og blenderen # samler lyset og bestemmer hvor mye som slipper gjennom
3 # tubus # tubusen # er røret mellom de to linsene` }],
  Q: `1 # Hvorfor må du starte med **liten** forstørrelse? # Det er lettere å finne fram # Lampen bruker mindre strøm|Cellene blir større av det|Da trenger du ikke dekkglass # Ved stor forstørrelse ser du bare en bitte liten del, og det er lett å lete på feil sted. # Når er det lettest å finne fram: med oversiktskart eller detaljkart?
1 # Hva er **1 µm**? # en tusendels millimeter # en hundredels millimeter|en tusendels meter~Det er en millimeter.|tusen millimeter # Det går 1000 µm på 1 mm. # Mikro er mindre enn milli.
1 # Hvorfor drypper vi fargestoff på cellene? # For å se delene bedre # For å gjøre cellene større|For å holde cellene i live|For å feste dekkglasset # Mange celler er nesten gjennomsiktige. Fargestoffet fester seg godt i kjernen. # Hvilken farge har en celle uten fargestoff?
2 # Hva kan du se i et vanlig lysmikroskop? # bakterier # virus~De er for små for lysmikroskopet.|atomer|elektroner # Bakterier er omtrent 1 til 5 µm. Lysmikroskopet klarer ned til omtrent 0,2 µm. # Hvilken er størst?
2 # Bildet i mikroskopet er helt svart. Hva bør du sjekke først? # om lampen og blenderen er på og åpne # om okularet er dyrt nok|om prøven er fra en plante|om finskruen er rød # Uten lys gjennom prøven ser du ingenting. # Hvor kommer lyset fra?
2 # Du ser en rund ring med tykk, mørk kant og ingenting inni. Hva er det trolig? # en luftboble # en cellekjerne|et virus|en bakterie # Bobler kommer når dekkglasset slippes rett ned. # Hva kan ligge fanget under dekkglasset?
3 # Hvorfor bruker vi bare finskruen med det største objektivet? # Grovskruen kan presse objektivet mot glasset # Grovskruen virker bare i mørket|Finskruen gir mer lys|Grovskruen endrer forstørrelsen # Det største objektivet er svært nær prøven. Et lite skritt for mye kan knuse glasset. # Hvor langt er det mellom linsen og glasset?
3 # Okularet er 10 ×. Hvilke to objektiver gir 40 og 400 ganger? # 4 × og 40 × # 30 × og 390 ×~Da har du lagt sammen.|40 × og 400 ×|10 × og 100 × # 10 · 4 = 40 og 10 · 40 = 400. # Del begge tallene på 10.
3 # En tegning av en celle er 10 cm lang. Cellen er 0,1 mm i virkeligheten. Hvor mange ganger er den forstørret? # 1000 # 100|10|10 000 # 10 cm = 100 mm. 100 : 0,1 = 1000. # Gjør om til samme enhet før du deler.
4 # Synsfeltet er 4 mm bredt med 40 ganger forstørrelse. Hvor bredt er det med 400 ganger? # 0,4 mm # 40 mm~Synsfeltet blir mindre når forstørrelsen øker.|4 mm|0,04 mm # Ti ganger så stor forstørrelse gir et synsfelt som er en tidel så bredt. # Blir området du ser, større eller mindre?
4 # Hvorfor blir ikke bildet bedre av å forstørre det 5000 ganger i et lysmikroskop? # Lysbølgene er for lange til det # Lampen blir altfor varm av det|Øyet kan ikke se så store bilder|Cellene krymper når de blir forstørret # Da får du et stort, uklart bilde, som når du zoomer for mye på et foto. # Hva skjer når du zoomer inn på et bilde på mobilen?
4 # To elever tegner den samme cellen i ulik størrelse. Hva må de skrive på tegningen for at andre skal forstå den? # hvor mange ganger den er forstørret # hvilken blyant de brukte|hvem som tegnet penest|hvilken ukedag det var # Uten forstørrelsen eller en målestokk vet ingen hvor stor cellen er. # Hva står det på et kart?
5 # Et hårstrå er 0,08 mm bredt og fyller hele synsfeltet i bredden. Du legger en ukjent celle ved siden av. Den er en fjerdedel så bred. Hvor stor er den? # 20 µm # 0,2 µm|320 µm|80 µm # 0,08 mm = 80 µm. 80 : 4 = 20 µm. Slik brukte de første forskerne ting de kjente som målestokk. # Gjør om hårstrået til µm først.
5 # Et foto viser noe på 0,02 µm med skarpe detaljer. Hva slags mikroskop er brukt? # elektronmikroskop # lysmikroskop med objektiv 100 ×|en lupe|lysmikroskop med to okularer # 0,02 µm er ti ganger mindre enn det et lysmikroskop klarer. # Hvor er grensen for lysmikroskopet?
5 # Hvorfor er celler fra et tykt blad vanskelige å se uten å skjære tynne snitt? # Mange lag ligger oppå hverandre og stopper lyset # Cellene er mindre i tykke blader|Tykke blader har ikke celler|Tykke blader er for varme # Lyset må passere gjennom prøven, og da må den være bare noen få celler tykk. # Hvilken vei går lyset?`,
  rask: r => { const a = r.av([5, 10, 15]), b = r.av([4, 10, 20, 40]), s = a * b; return { q: `${a} × og ${b} ×`, svar: String(s), feil: [...new Set([a + b, s * 10, s + 10, s / 2])].filter(x => x !== s).slice(0, 3).map(x => tall(x).replace(/\s/g, "\u00a0")) }; }
});

/* ============================== CELLER ============================== */
const HAR = { "cellekjerne": [1, 1, 1, 0], "cellevegg": [0, 1, 1, 1], "kloroplaster": [0, 1, 0, 0], "mitokondrier": [1, 1, 1, 0], "cellemembran": [1, 1, 1, 1], "ribosomer": [1, 1, 1, 1], "DNA": [1, 1, 1, 1] }, CSL = ["dyrecelle", "plantecelle", "soppcelle", "bakterie"];
const harQ = (r, n) => {
  const v = r.hel(1, n < 3 ? 2 : 3);
  if (v === 1) { const d = r.av(Object.keys(HAR).filter(k => n > 2 || k !== "ribosomer")), rik = CSL.filter((_, i) => HAR[d][i]), feil = CSL.filter((_, i) => !HAR[d][i]); if (!feil.length || rik.length === 1) return harQ(r, n); return { type: "flervalg", sp: `Hvilke av cellene har **${d}**?`, riktige: rik.map(x => stor1(x)), feil: feil.map(x => stor1(x)), losning: `${stor1(d)}: ${CSL.map((c, i) => `${c} ${HAR[d][i] ? "**ja**" : "nei"}`).join(", ")}.${d === "kloroplaster" ? "" : d === "cellekjerne" || d === "mitokondrier" ? " Bakterier er enklere bygd og har DNA-et fritt i cellen." : ""}`, hint: "Tenk på hver av de fire cellene for seg. Bakterien er enklest bygd." }; }
  if (v === 2) { const s = r.trekk(Object.keys(HAR), n < 3 ? 4 : 5), i = r.av([0, 1, 3]); if (s.every(d => HAR[d][i]) || s.every(d => !HAR[d][i])) return harQ(r, n); return { type: "sorter", sp: `Har en **${CSL[i]}** dette?`, kurver: ["Ja", "Nei"], ting: s.map(d => [stor1(d), HAR[d][i] ? 0 : 1]), losning: `En ${CSL[i]} har ${og(Object.keys(HAR).filter(d => HAR[d][i]))}.`, hint: ["Dyreceller har verken cellevegg eller kloroplaster.", "Plantecellen har mest av alt.", "", "Bakterier mangler cellekjerne og de store celledelene."][i] || "Tenk på tegningen." }; }
  const m = r.hel(0, 3), ja = Object.keys(HAR).filter(d => HAR[d][m]), nei = Object.keys(HAR).filter(d => !HAR[d][m]); const fakta = { 0: "cellekjerne og mitokondrier, men ikke cellevegg", 1: "cellekjerne, cellevegg og kloroplaster", 2: "cellekjerne og cellevegg av kitin, men ikke kloroplaster", 3: "cellevegg og DNA, men ikke cellekjerne" }; return { type: "valg", sp: `I mikroskopet ser du en celle med **${fakta[m]}**. Hva er den fra?`, valg: ["et dyr", "en plante", "en sopp", "en bakterie"], svar: ["et dyr", "en plante", "en sopp", "en bakterie"][m], losning: `Det passer med **${["et dyr", "en plante", "en sopp", "en bakterie"][m]}**. Kjennetegnene er ${fakta[m]}.`, hint: "Kjerne eller ikke? Cellevegg eller ikke? Kloroplaster eller ikke?" };
};
/* Celletype # trekk ved formen # jobben */
const SPES = R(`rothårcelle # et langt, tynt hår ut i jorda # å ta opp mye vann
rød blodcelle # en flat form uten kjerne # å frakte oksygen
nervecelle # en lang utløper # å sende signaler over lang avstand
muskelcelle # tråder som glir inn i hverandre og mange mitokondrier # å trekke seg sammen
tarmcelle # små totter på overflaten # å ta opp næring
bladcelle # mange kloroplaster # å fange lys og lage sukker
sædcelle # en hale og mange mitokondrier # å svømme til eggcellen
hvit blodcelle # evnen til å endre form # å presse seg fram og spise bakterier`).map(([c, f, j]) => ({ c, f, j }));
const spesQ = (r, n) => {
  const x = r.av(SPES), a = r.trekk(SPES.filter(y => y !== x && !(/rothår|tarm/.test(x.c) && /rothår|tarm/.test(y.c))), 3), v = r.hel(1, n < 3 ? 2 : 3);
  if (v === 1) return { type: "valg", sp: `Hvilken jobb har en **${x.c}**?`, svar: stor1(x.j), feil: a.map(y => stor1(y.j)), losning: `En ${x.c} har ${x.f}. Det passer til jobben: ${x.j}.`, hint: "Navnet på cellen gir et hint." };
  if (v === 2) return { type: "valg", sp: `Hvilken celle har **${x.f}**?`, svar: stor1(x.c), feil: a.map(y => stor1(y.c)), losning: `${stor1(x.c)} har ${x.f}. Det passer til jobben: ${x.j}.`, hint: "Hvilken jobb blir lettere med denne formen?" };
  return { type: "valg", sp: `Hvorfor er det nyttig for en **${x.c}** å ha ${x.f}?`, svar: `Det hjelper cellen ${x.j}`, feil: a.map(y => `Det hjelper cellen ${y.j}`), losning: `Oppbygningen henger sammen med oppgaven. En ${x.c} skal klare ${x.j}.`, hint: "Hva er jobben til denne cellen?" };
};
/* Terningen: overflate og volum */
const ovQ = (r, n) => { const s = r.hel(1, 5), A = 6 * s * s, V = s ** 3, v = r.hel(1, 3); if (v === 1) return { type: "tall", sp: `Tenk deg en celle som en terning med side **${s} µm**. Hvor stor er **overflaten**?`, svar: A, enhet: "µm²", losning: `En terning har 6 like flater: 6 · ${s} · ${s} = **${A} µm²**`, hint: "Regn ut én flate, og gang med antall flater." }; if (v === 2) return { type: "tall", sp: `En terningformet celle har side **${s} µm**. Hvor stort er **volumet**?`, svar: V, enhet: "µm³", losning: `${s} · ${s} · ${s} = **${V} µm³**`, hint: "Lengde ganger bredde ganger høyde." }; const t = r.av([1, 2, 3, 6]); return { type: "tall", sp: `En terningformet celle har side **${t} µm**. Hvor mange µm² overflate har den for **hver** µm³ volum? (Del overflaten på volumet.)`, svar: 6 / t, losning: `Overflate: 6 · ${t} · ${t} = ${6 * t * t}. Volum: ${t ** 3}. ${6 * t * t} : ${t ** 3} = **${6 / t}**. Jo større cellen er, jo mindre blir tallet. Da kommer det ikke nok inn gjennom hinnen.`, hint: "Regn ut overflaten (6 like flater) og volumet, og del." }; };
Object.assign(FIG, {
  cdyr: () => F.bilde("dyrecelle"), cplante: () => F.bilde("plantecelle"), cbakt: () => F.bilde("bakterie"),
  ovtab: () => F.tabell([["Side", "Overflate", "Volum", "Overflate : volum"], ["1 µm", "6 µm²", "1 µm³", "6"], ["2 µm", "24 µm²", "8 µm³", "3"], ["3 µm", "54 µm²", "27 µm³", "2"], ["6 µm", "216 µm²", "216 µm³", "1"]]),
  mito: () => F.soyler([["hud", 200], ["lever", 1500], ["hjertemuskel", 5000]], { over: "Antall mitokondrier i en celle (omtrent)" })
});
lag({
  id: "nf8-celler", kap: "Celler", navn: "Celler hos ulike organismer", ikon: "🦠", om: "Hva dyr, planter, sopp og bakterier har felles, og hva som skiller dem.",
  forklar: () => [
    { t: "Hva har du felles med en gulrot, en fluesopp og bakteriene i yoghurten? Alle er bygd av **celler**. Noen er bare én celle. Du har mange tusen milliarder. Cellen er den minste delen som er **levende**: Den tar opp næring, får energi, kvitter seg med avfall og kan lage nye celler." },
    { t: "Her er en **dyrecelle**. Hver del har sin jobb, som i en fabrikk. Finn disse fire først: **cellemembranen** (porten), **cellekjernen** (kontoret med oppskriftene), **mitokondriet** (kraftverket) og **ribosomene** (maskinene som bygger proteiner).", f: F.bilde("dyrecelle", { utforsk: true }) },
    { t: "**Plantecellen** har alt dette og tre ting til: en stiv **cellevegg**, **kloroplaster** som fanger lys, og en stor **vakuole** full av vann. Hvorfor trenger en plante cellevegg når du ikke gjør det? Den har ikke noe skjelett!", f: F.bilde("plantecelle", { utforsk: true }) },
    { t: "En **bakterie** er mye mindre og enklere. Den har **ingen cellekjerne**. DNA-et ligger fritt i cellen. Likevel klarer den alt som trengs for å leve. De fleste bakterier er ufarlige, og mange er nyttige, for eksempel i tarmen din.", f: F.bilde("bakterie", { utforsk: true }) },
    { t: "**Sopp** er verken plante eller dyr. Soppceller har cellevegg, men av et annet stoff enn plantene: **kitin**, det samme som i skallet til insekter. De har ikke kloroplaster, så de må få næring fra andre, akkurat som dyr.", f: F.bilde("soppcelle", { utforsk: true }) },
    { t: "Slik kan du sammenligne dem:", f: F.tabell([["", "Dyr", "Plante", "Sopp", "Bakterie"], ["kjerne", "ja", "ja", "ja", "nei"], ["membran", "ja", "ja", "ja", "ja"], ["cellevegg", "nei", "ja", "ja", "ja"], ["kloroplast", "nei", "ja", "nei", "nei"], ["mitokondrie", "ja", "ja", "ja", "nei"]]) },
    { t: "En vanlig misforståelse er at planter bare har kloroplaster, og dyr bare mitokondrier. **Planter har begge!** Kloroplastene lager sukker, og mitokondriene frigjør energien i sukkeret. Røttene er mørke og har nesten ingen kloroplaster, men mange mitokondrier." },
    { t: "I kroppen er cellene **spesialiserte**. Formen passer til jobben. Trykk på dem og finn ut hvorfor de ser ut som de gjør. Legg merke til at mange celler som skal *ta opp* noe, har **stor overflate**.", f: F.bilde("celler", { utforsk: true }) },
    { t: "Like celler som samarbeider, danner et **vev**. Flere vev blir et **organ**, og organer jobber sammen i et **organsystem**.\n\n**Husk:** Alt liv er bygd av celler. Bare bakterier mangler cellekjerne (av disse fire). Formen på cellen passer til jobben.", f: F.bilde("vev", { utforsk: true }) }
  ],
  V: { Q: 3, I: 3 }, X: [[2, 1, 5, harQ], [2, 1, 5, spesQ], [.8, 4, 5, ovQ]],
  B: `1 # cellemembran # styrer hva som slipper inn og ut av cellen
1 # cellekjerne # har DNA-et og styrer cellen
1 # cellevegg # stivt skall utenfor membranen hos planter, sopp og bakterier
1 # kloroplast # fanger lys og lager sukker
2 # mitokondrie # frigjør energien i sukkeret
2 # vakuole # et rom med vann som holder plantecellen stiv
2 # ribosom # bygger proteiner
2 # cytoplasma # geleen som fyller cellen
3 # vev # mange like celler med samme oppgave
3 # organ # flere vev som gjør en jobb sammen
3 # kitin # stoffet i celleveggen til sopp
4 # overflate # flaten der stoffer går inn og ut`,
  K: `1 # Sorter fra **minst** til **størst**. # celle|vev|organ|organsystem|organisme # Celler bygger vev, vev bygger organer, og så videre.
2 # Fra minst til størst. # et molekyl|et ribosom|en cellekjerne|en dyrecelle|et organ # Molekyler bygger celledeler, og celledeler er inne i cellen.
3 # Slik lager cellen et protein og sender det ut. # Oppskriften i DNA-et blir kopiert i kjernen|Kopien går ut til et ribosom|Ribosomet bygger proteinet|Golgiapparatet pakker proteinet|Proteinet blir sendt ut gjennom membranen # Fra kjernen og utover i cellen.
4 # Følg et oksygenmolekyl fra lufta til kraftverket i cellen. # Det kommer ned i lungene|Det går over i blodet|En rød blodcelle frakter det|Det går gjennom cellemembranen|Det blir brukt i et mitokondrie # Mitokondriet bruker oksygenet når det frigjør energi fra sukker.`,
  Y: `1 # Den tynne hinnen rundt alle celler heter [cellemembran|cellevegg|vakuole]. Planter har i tillegg en stiv [cellevegg|cellekjerne|flagell]. # Membranen er innerst, veggen er utenfor.
2 # I [kloroplastene|mitokondriene|ribosomene] lages det sukker. I [mitokondriene|kloroplastene|vakuolen] frigjøres energien i sukkeret. # Planter har begge deler.
3 # En bakterie har [ikke cellekjerne|cellekjerne], og DNA-et ligger [fritt i cellen|i mitokondriet|utenfor cellen]. # Bakterier er den eldste og enkleste celletypen.
4 # Når en celle blir større, øker [volumet|overflaten] raskere enn [overflaten|volumet]. Derfor er de fleste celler [små|store]. # Alt cellen trenger, må gå gjennom overflaten.
5 # Røde blodceller mangler kjerne. Det gir mer [plass til oksygen|DNA|varme], men de kan ikke [dele seg|flyte i blodet]. # Kroppen lager derfor nye i beinmargen hele tiden.`,
  P: `1 # Alle levende ting er bygd av celler. # Bare dyr og mennesker er bygd av celler.
1 # Planteceller har cellevegg. # Dyreceller har cellevegg.
2 # Planteceller har både kloroplaster og mitokondrier. # Planteceller har ikke mitokondrier, for de har kloroplaster.
2 # De fleste bakterier er ufarlige. # Alle bakterier gjør oss syke.
3 # Sopp må få næring fra andre, fordi de ikke har kloroplaster. # Sopp er planter som mangler farge.
3 # En elefant har flere celler enn en mus, ikke større. # En elefant er stor fordi hver celle er kjempestor.
4 # Celler som skal ta opp mye, har ofte stor overflate. # Celler som skal ta opp mye, er alltid runde.
5 # Virus er ikke bygd av celler. # Virus er små bakterier uten cellevegg.`,
  I: [{ b: "dyrecelle", n: [1, 5], uten: { plasma: "ribosom" }, ei: { plasma: "membran", ribosom: "er" }, d: `1 # kjerne # cellekjernen # har oppskriften på alt cellen lager
1 # membran # cellemembranen # bestemmer hva som slipper inn og ut
1 # plasma # cytoplasmaet # er geleen som fyller cellen
2 # mito # mitokondriet # gjør energien i maten om til en form cellen kan bruke
2 # ribosom # ribosomene # bygger proteiner
3 # golgi # golgiapparatet # pakker proteiner og sender dem dit de skal
4 # lyso # lysosomet # bryter ned avfall
4 # er # endoplasmatisk nettverk # er et nettverk av hinner der proteiner blir formet` }, { b: "plantecelle", n: [1, 5], ei: { membran: "vegg" }, d: `1 # vegg # celleveggen # er et stivt skall som støtter planten
1 # kloro # kloroplasten # fanger lys og lager sukker
1 # kjerne # cellekjernen # har DNA-et
2 # vakuole # vakuolen # er et stort rom med vann som holder planten stiv
2 # membran # cellemembranen # er den tynne hinnen innenfor celleveggen
3 # mito # mitokondriet # frigjør energien i sukkeret, også hos planter` }, { b: "bakterie", n: [2, 5], d: `2 # dna # DNA-et # ligger i en ring uten kjerne rundt
2 # flagell # flagellen # snurrer og driver bakterien fram
2 # vegg # celleveggen # gir bakterien form
3 # kapsel # kapselen # er et slimlag ytterst som beskytter
4 # plasmid # plasmidet # er en liten ekstra ring med DNA` }, { b: "celler", n: [2, 5], d: `2 # nerve # nervecellen # har en lang utløper og sender signaler
2 # blod # de røde blodcellene # frakter oksygen
2 # blad # bladcellen # er full av grønne kloroplaster
3 # rot # rothårcellen # har et langt hår som suger opp vann
3 # tarm # tarmcellen # har små totter som gir stor overflate
3 # muskel # muskelcellen # kan trekke seg sammen` }],
  Q: `1 # Hva har **alle** celler? # en cellemembran # en cellekjerne~Bakterier har ikke kjerne.|en cellevegg~Dyreceller har ikke cellevegg.|kloroplaster # Alle celler må ha en hinne rundt seg som skiller innsiden fra utsiden. # Hva må til for å holde cellen samlet?
1 # Hvilken celledel gjør planter grønne? # kloroplastene # vakuolen|cellekjernen|celleveggen # Klorofyllet i kloroplastene er grønt. # Hvor er klorofyllet?
1 # Hvorfor har en dyrecelle ikke kloroplaster? # Dyr får energi av å spise # Dyr har ikke plass til dem|Dyr lever bare i mørket|Dyrene har brukt dem opp # Planter lager maten sin selv. Dyr må spise planter eller andre dyr. # Hvordan får dyr mat?
2 # Hva skjer med en plante som får for lite vann? # Vakuolene mister trykk, og planten henger # Celleveggen blir borte|Kjernen løser seg opp|Kloroplastene blir til mitokondrier # Vannet i vakuolen presser utover og holder planten stiv, som luft i en ballong. # Hvilken celledel er full av vann?
2 # Hvilken celle er dette mest sannsynlig? Den har cellevegg, men ingen kjerne. # en bakterie # en plantecelle|en dyrecelle|en soppcelle # Av de fire er det bare bakterien som mangler cellekjerne. # Hvem mangler kjerne?
2 # Hvilken celle har flest mitokondrier i figuren, og hvorfor er det nyttig? # hjertemuskel, fordi den arbeider hele tiden # hud, fordi den er ytterst|lever, fordi den er størst|alle har like mange # Hjertet slår hele livet og trenger mye energi. Mitokondriene er kraftverkene. # Hvem trenger mest energi? # mito
3 # Hvorfor har tarmcellene små totter? # De gir større overflate til å ta opp næring # De beveger maten framover|De gjør cellen tyngre|De beskytter mot lys # Jo større overflate, jo mer næring kan komme inn samtidig. # Hva er jobben til tarmcellen?
3 # Hvorfor har løkceller ingen kloroplaster selv om løk er en plante? # Løken vokser under jorda uten lys # Løk er en sopp|Løkceller mangler DNA|Løken har brukt dem opp # Uten lys er kloroplaster til ingen nytte. Bladene over jorda har dem. # Hvor vokser løken?
3 # Hva er det beste argumentet for at sopp ikke er planter? # De har ikke kloroplaster og må få næring fra andre # De har ikke celler|De vokser i skogen|De har cellekjerne~Det har planter også. # Sopp bryter ned døde planter og dyr eller samarbeider med røtter. Celleveggen er dessuten av kitin. # Hvordan får planter og sopp mat?
3 # Du trener kondisjon i mange uker. Muskelcellene lager etter hvert flere mitokondrier. Hva fører det til? # De kan frigjøre energi raskere # De blir grønne|De mister kjernen|De trenger mindre oksygen til energien # Flere kraftverk gir mer energi per sekund, og du blir mer utholdende. # Hva gjør mitokondriene?
4 # Hva viser tabellen om celler som blir større? # De får mindre overflate for hvert volum # De får mer overflate for hvert volum|Overflaten blir mindre~Overflaten øker, men ikke så fort som volumet.|Volumet og overflaten øker like fort # Forholdet går fra 6 til 1. En stor celle får for lite næring inn gjennom hinnen. # Se på den siste kolonnen. # ovtab
4 # Hvorfor er røde blodceller flate i stedet for runde som kuler? # Oksygenet kommer raskere inn og ut # De blir lettere å telle|De får plass til en større kjerne|De beveger seg saktere # Flat form gir stor overflate og kort vei inn til midten. # Hva er jobben deres?
4 # En type antibiotika angriper stoffet i celleveggen til bakterier. Hvorfor skader den ikke cellene dine? # Dyreceller har ikke cellevegg # Dyreceller er for store|Dyreceller har kjerne|Dyreceller er for varme # Medisinen angriper noe som bare finnes hos bakteriene. # Hva mangler dyreceller?
4 # Hva er forskjellen på et vev og et organ? # Et organ har flere slags vev som samarbeider # Et vev er større enn et organ|Et organ har bare én slags celler|Vev finnes bare hos planter # Hjertet har muskelvev, nervevev og bindevev. # Hvilket av dem er bygd av det andre?
5 # Mitokondrier har eget DNA i ring og sin egen dobbelthinne. Hvilken idé støtter det? # De var en gang frie bakterier # De kommer fra maten vi spiste i går|De er en slags virus|De er laget av cellekjernen hver dag # DNA i ring ligner på det bakterier har. For svært lenge siden begynte trolig en celle å samarbeide med en bakterie inni seg. # Hvem andre har DNA i ring?
5 # Du ser en celle med kjerne, uten cellevegg, med noen grønne alger den har spist, inni seg. Er det en plante? # Nei, den spiser og mangler cellevegg # Ja, for den er grønn inni|Ja, for den har kjerne|Nei, for planter har aldri kjerne # Det grønne er mat. Encellede organismer som amøber gjør dette. # Hvordan får cellen næring?
5 # En forsker vil lage en «kunstig bladcelle». Hvilke to celledeler må med for å lage sukker av lys og slippe gasser inn og ut? # kloroplast og cellemembran # mitokondrie og kjernelegeme|ribosom og flagell|vakuole og kapsel # Kloroplasten lager sukkeret, og membranen styrer hva som passerer. # Hvem fanger lyset, og hvem er porten?`,
  rask: `Cellens kraftverk # mitokondrie # kloroplast|ribosom|vakuole
Lager sukker av lys # kloroplast # mitokondrie|kjerne|membran
Har DNA-et # cellekjerne # vakuole|cellevegg|ribosom
Porten inn og ut # cellemembran # cellevegg|kjerne|vakuole
Bygger proteiner # ribosom # vakuole|membran|cellevegg
Stivt skall # cellevegg # membran|cytoplasma|ribosom
Rom med vann # vakuole # kjerne|ribosom|mitokondrie
Mangler kjerne # bakterie # sopp|plante|dyr
Vegg av kitin # sopp # plante|dyr|bakterie
Verken vegg eller kloroplast # dyrecelle # plantecelle|soppcelle|bakterie`
});

}
