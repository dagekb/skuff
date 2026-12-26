/* Stjernereisen: mat og helse, 6. trinn, tredje del (sammenligne varer, reklame, konservering, samisk mat og matkulturer). */
{
/* ---------- Hjelpere (de samme øverst i alle de tre filene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur. «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "heving", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering ("kurv # ting # hvorfor # figur"), X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste
   Figur: navn i FIG, eller mat:gulrot,laks · rett:taco · red:visp · merke:okologisk · bilde:heving */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
const FIG = {};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
const TEGN1 = { mat: (id, b) => F.mat(id, { b }), rett: (id, b) => F.rett(id, { b }), red: (id, b) => F.redskap(id, { b }), merke: (id, b) => F.merke(id, { b }) };
const tegn1 = (f, b) => { const [s, id] = f.split(":"); return TEGN1[s](id, b); };
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const [s, id] = f.split(":"); if (s === "bilde") return F.bilde(id); if (!TEGN1[s] || !id) throw new Error("mangler figur " + f); const l = id.split(",").map(x => x.trim()), b = l.length > 1 ? 104 : s === "rett" ? 190 : 130; return l.length > 1 ? rad(l.map(x => [TEGN1[s](x, b)]), b) : TEGN1[s](l[0], b); };
// Et svar eller en brikke med tegning og tekst: bit("mat:gulrot", "gulrot")
const bit = (f, t, b = 84) => ({ f: tegn1(f, b), t });
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?", klokke: "Tell hele timer først, og så minuttene." };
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
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor # figur", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h, f]) => [t, +k, h, f])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[3] ? bit(t[3], t[0], 66) : t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0] && !(B.ikke || []).includes(x[1])));
  if (slag === "navn") return { type: "trykk", sp: /^Trykk/.test(B.hv) ? `${B.hv} **${d.navn}**.` : `${B.hv || "Hvor er"} **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva passer der spørsmålstegnet står?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: pkt(d.om), feil: andre.map(y => pkt(y.om)), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 2.4, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "mathelse", trinn: 6, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Mengder slik de skrives på kjøkkenet: 1.5 -> «1 ½», klokkeslett og beløp, og brt: tallet som svar (helt tall eller brøk). Klokkeslett: 1040 -> «17.20»
const mg = x => F.mengde(x), kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, kr = x => (Math.round(x * 100) / 100).toFixed(Number.isInteger(Math.round(x * 100) / 100) ? 0 : 2).replace(".", ",") + " kr";
const brt = x => { const h = Math.floor(x + 1e-9), r = x - h; if (r < 1e-9) return h; const [t, n] = [[1, 4], [1, 3], [1, 2], [2, 3], [3, 4]].find(([t, n]) => Math.abs(t / n - r) < 1e-6); return h ? [h, t, n] : [t, n]; };
const HVEM = ["Amina", "Jonas", "Thea", "Yusuf", "Linh", "Mateo", "Ines", "Aksel", "Zara", "Kofi", "Hanna", "Samir", "Tuva", "Noor", "Emil", "Iben", "Elias", "Lea", "Adam", "Priya"];
/* ---------- slutt på hjelperne ---------- */

/* ============================== SAMMENLIGN VARER ============================== */
/* Tenkte varer. Tall per 100 g: sukkerarter, fiber, salt, protein. Så pris og gram i pakka */
const DUELL = [
  { hva: "yoghurt", l: [["Bærdrøm", 12, .5, .1, 3.4, 12, 150], ["Kvitskål", 4, 0, .1, 3.8, 28, 500], ["Skogskål", 9, 1, .1, 3.5, 42, 600]] },
  { hva: "frokostblanding", l: [["Sjokosnurr", 28, 5, .6, 7, 45, 375], ["Havregull", 18, 8, .5, 10, 48, 500], ["Kornglans", 9, 10, .3, 11, 39, 750]] },
  { hva: "brød", l: [["Solskiva", 2, 7, 1, 9, 36, 750], ["Lysskorpa", 4, 3, 1.2, 8, 24, 500], ["Kjerneknask", 1, 9, .9, 10, 45, 900]] },
  { hva: "knekkebrød", l: [["Frøfine", 1.5, 16, 1.3, 14, 34, 200], ["Rugrask", 2, 14, 1, 10, 25, 250], ["Hveteblid", 5, 5, 1.6, 11, 18, 200]] }
];
const EGENSK = [["sukkerarter", 1, "minst", "lite"], ["fiber", 2, "mest", "mye"], ["salt", 3, "minst", "lite"], ["protein", 4, "mest", "mye"]];
const duellTab = (g, l, kol, r) => F.tabell([[stor1(g.hva) + ", per 100 g", ...kol.map(k => stor1(EGENSK[k][0]))], ...l.map(v => [v[0], ...kol.map(k => tall(v[EGENSK[k][1]]) + " g")])]);
const duellQ = (r, n) => {
  const g = r.av(DUELL), l = r.bland(g.l), kol = r.trekk([0, 1, 2, 3], n < 3 ? 2 : 3).sort(), k = r.av(kol.filter(k => new Set(l.map(v => v[EGENSK[k][1]])).size === 3)); if (k === undefined) return duellQ(r, n);
  const [navn, i, best] = EGENSK[k], ord = l.slice().sort((a, b) => best === "minst" ? a[i] - b[i] : b[i] - a[i]), fig = duellTab(g, l, kol, r);
  if (n < 3) { const m = r.sjanse(.6); return { type: "valg", sp: `Hvilket ${g.hva === "yoghurt" || g.hva === "frokostblanding" ? "merke" : "slag"} ${g.hva} har **${m ? best : best === "mest" ? "minst" : "mest"} ${navn}**?`, fig, valg: l.map(v => v[0]), svar: (m ? ord[0] : ord[2])[0], losning: `Sammenlign tallene i kolonnen for ${navn}: ${ord.map(v => `${v[0]} ${tall(v[i])} g`).join(", ")}.`, hint: `Finn kolonnen for ${navn}, og se nedover.` }; }
  if (r.sjanse(.4)) return { type: "rekke", sp: `Du leter etter ${g.hva} med ${EGENSK[k][3]} **${navn}**. Sorter fra ${best} til ${best === "mest" ? "minst"  : "mest"} ${navn}.`, fig, svar: ord.map(v => v[0]), losning: ord.map(v => `${v[0]}: ${tall(v[i])} g`).join("\n"), hint: `Se bare på kolonnen for ${navn}.` };
  const a = ord[0][i] > ord[2][i] ? ord[0] : ord[2], b = a === ord[0] ? ord[2] : ord[0], s = Math.round((a[i] - b[i]) * 10) / 10; return { type: "tall", sp: `Hvor mye mer **${navn}** er det i 100 g ${a[0]} enn i 100 g ${b[0]}?`, fig, svar: s, enhet: "g", losning: `${tall(a[i])} − ${tall(b[i])} = **${tall(s)} g**.`, hint: "Finn de to tallene i samme kolonne, og trekk fra." };
};
const kiloQ = (r, n) => {
  const g = r.av(DUELL), l = n < 4 ? r.trekk(g.l, 2) : g.l, kp = v => v[5] / v[6] * 1000, fig = F.tabell([[stor1(g.hva), "Pris", "Pakke"], ...l.map(v => [v[0], kr(v[5]), v[6] + " g"])]), bil = l.slice().sort((a, b) => kp(a) - kp(b))[0], enk = l.filter(v => Number.isInteger(kp(v)));
  if (enk.length && r.sjanse(.5)) { const v = r.av(enk); return { type: "tall", sp: `Hva er **kiloprisen** på ${v[0]}?`, fig, svar: kp(v), enhet: "kr", losning: `${v[6]} g er ${tall(v[6] / 1000)} kg. ${v[5]} : ${tall(v[6] / 1000)} = **${tall(kp(v))} kr per kg**. Du kan også finne hva 100 g koster (${tall(kp(v) / 10)} kr), og gange med 10.`, hint: "Hvor mange ganger må du ha pakka for å få 1000 g?" }; }
  return { type: "valg", sp: `Hvilken vare er **billigst per kilo**?`, fig, valg: l.map(v => v[0]).concat(l.length < 3 ? ["De er like dyre"] : []), svar: bil[0], losning: l.map(v => `${v[0]}: ${v[5]} : ${tall(v[6] / 1000)} ≈ ${tall(Math.round(kp(v)))} kr per kg`).join("\n"), hint: "Regn om begge til pris for 1 kg, eller finn prisen for 100 g." };
};
/* Porsjon mot 100 g */
const porQ = (r, n) => {
  const p = r.av([20, 25, 50]), s = r.av(p === 20 ? [3, 4, 5, 6] : p === 25 ? [3, 4, 5, 6] : [5, 6, 8, 9]), h = s * 100 / p;
  if (n < 4 || r.sjanse(.4)) return { type: "tall", sp: `På en pakke står det «${s} g sukker per porsjon». En porsjon er ${p} g. Hvor mye sukker er det i **100 g**?`, svar: h, enhet: "g", hvis: { [s]: `Det er i en porsjon på ${p} g. Finn ut hvor mange porsjoner som gir 100 g.` }, losning: `100 : ${p} = ${100 / p} porsjoner. ${100 / p} · ${s} = **${h} g**.`, hint: `Hvor mange ganger går ${p} i 100?` };
  const d = r.av([-5, -3, -2, 0, 2, 3, 5]), b = h + d, bytt = r.sjanse(.5), N = bytt ? ["B", "A"] : ["A", "B"], t = [`Pakke ${N[0]}: «Bare **${s} g** sukker per porsjon!» (En porsjon er ${p} g.)`, `Pakke ${N[1]}: «**${b} g** sukker per 100 g.»`]; return { type: "valg", sp: `${(bytt ? t.reverse() : t).join("\n")}\n\nHvilken har mest sukker, når du spiser like mye av dem?`, valg: ["A", "B", "De har like mye", "Det går ikke an å regne ut"], svar: d ? N[d < 0 ? 0 : 1] : "De har like mye", losning: `${N[0]}: ${100 / p} porsjoner gir 100 g. ${100 / p} · ${s} = **${h} g** per 100 g. ${N[1]} har ${b} g per 100 g. ${d ? `${N[d < 0 ? 0 : 1]} har altså mest.` : "Det er like mye."} Du kan ikke sammenligne før tallene gjelder samme mengde.`, hint: `Regn om ${N[0]} til 100 g.` };
};
/* Kan varen ha nøkkelhull? Noen av kravene i 2026 */
const NKRAV = [["Frokostblanding", [["Fullkorn", 55, 1, " %", [60, 70, 85, 100], [20, 30, 40, 50]], ["Sukkerarter", 13, 0, " g", [1, 5, 9, 12], [18, 22, 25, 28]], ["Salt", 1, 0, " g", [.2, .5, .8], [1.2, 1.5]]]], ["Brød", [["Fullkorn", 30, 1, " %", [40, 50, 75], [10, 20, 25]], ["Fiber", 5, 1, " g", [6, 7, 9], [3, 4]], ["Salt", 1, 0, " g", [.7, .8, .9], [1.2, 1.4]]]]];
const nokkelQ = (r, n) => { const [hva, k] = r.av(NKRAV), god = k.map(x => r.av(x[4])), feil = i => k.map((x, j) => r.av(x[j === i ? 5 : 4])), [i, j] = r.trekk([0, 1, 2], 2), l = r.bland([[god, -1], [feil(i), i], [feil(j), j]]), N = ["A", "B", "C"], f = l.findIndex(x => x[1] < 0); return { type: "valg", sp: `${hva} med nøkkelhull må blant annet ha:\n\n${k.map(x => `· ${x[0].toLowerCase()}: ${x[2] ? "minst" : "høyst"} ${tall(x[1])}${x[3]}`).join("\n")}\n\nHvilken vare oppfyller alle tre kravene?`, fig: F.tabell([["", ...k.map(x => x[0])], ...l.map((x, q) => [N[q], ...x[0].map((v, w) => tall(v) + k[w][3])])]), valg: N, svar: N[f], losning: l.map((x, q) => x[1] < 0 ? `**${N[q]}** klarer alle.` : `**${N[q]}** har ${tall(x[0][x[1]])}${k[x[1]][3]} ${k[x[1]][0].toLowerCase()}, og det er for ${k[x[1]][2] ? "lite" : "mye"}.`).join("\n"), hint: "Stryk en vare så snart ett krav ikke er oppfylt." }; };
FIG.tolapper = () => rad([[F.prislapp({ navn: "Havregryn", pris: 15, mengde: "500 g", enhetspris: "30 kr per kg", b: 230 }), "A"], [F.prislapp({ navn: "Havregryn", pris: 24, mengde: "1 kg", enhetspris: "24 kr per kg", b: 230 }), "B"]], 240);
FIG.nokkel = () => F.merke("nokkelhull", { b: 120 });
FIG.okomerke = () => F.merke("okologisk", { b: 120 });
FIG.ark = () => F.tabell([["", "A", "B", "C"], ["1", "Vare", "Pris (kr)", "Vekt (kg)"], ["2", "Ris 1", "30", "1"], ["3", "Ris 2", "25", "0,5"]]);
FIG.soktreff = () => F.tabell([["Treff", "Hvem står bak?"], ["1", "Annonse fra en yoghurtfabrikk"], ["2", "Matvaretabellen (Mattilsynet)"], ["3", "En blogg som selger pulver"]]);
lag({
  id: "mh6-sammenligne", kap: "Les på pakka", navn: "Sammenlign varer på nettet", ikon: "⚖️", om: "Finn tall du kan stole på, og sammenlign to varer rettferdig.",
  forklar: () => [
    { t: "Tre yoghurter står i hylla. Den ene roper «Full av bær!», den andre heter bare «Naturell», og den tredje har et fint bilde av en skog. Hvilken passer best for deg? Det kan du finne ut på fem minutter med en telefon eller en PC.", f: duellTab(DUELL[0], DUELL[0].l, [0, 3]) },
    { t: "Regel 1: **Sammenlign varer av samme slag.** Yoghurt med yoghurt, brød med brød. Regel 2: **Bruk per 100 g.** Noen pakker skriver tall for en liten porsjon, og da ser tallet lite ut.\n\n«4 g sukker per porsjon på 20 g» er det samme som **20 g per 100 g**.", f: F.tabell([["", "Per porsjon", "Per 100 g"], ["Müsli A", "4 g (av 20 g)", "20 g"], ["Müsli B", "–", "15 g"]]) },
    { t: "Regel 3: **Se på kiloprisen.** Den står med liten skrift på hyllelappen. En stor pakke er ofte billigst per kilo, men bare et godt kjøp hvis du bruker opp alt.", f: FIG.tolapper() },
    { t: "Hvor finner du tallene digitalt?\n\n· **Matvaretabellen** fra Mattilsynet har næringsinnholdet i rundt 2000 matvarer.\n· **Nettbutikker** og produsenter viser ingrediensliste og næringsinnhold.\n· **Kostholdsplanleggeren** fra Helsedirektoratet og Mattilsynet regner ut hele måltider." },
    { t: "Sjekk alltid **hvem som står bak**. Vil de gi deg fakta eller selge deg noe? De øverste treffene i et søk er ofte annonser. En KI-robot kan også svare feil. Finn derfor det samme tallet på **to steder**.", f: FIG.soktreff() },
    { t: "**Merker** er en snarvei. Nøkkelhullet betyr at varen er blant de sunnere **i sin gruppe**: mer fiber og fullkorn, eller mindre salt, sukker og mettet fett. En nøkkelhullspizza er altså sunnere enn andre pizzaer, men den er ikke en salat. Ø-merket handler om **hvordan** maten er dyrket, ikke om sukker.", f: rad([[F.merke("nokkelhull", { b: 96 }), "nøkkelhull"], [F.merke("okologisk", { b: 96 }), "økologisk"]], 110) },
    { t: "Hva som er «best», kommer an på **hva du leter etter**: mest fiber, lavest pris, noe som er glutenfritt, eller noe som smaker godt til fest. Skriv ned hva som er viktig for deg først. Så blir valget lett.", f: F.tabell([["Jeg leter etter", "Da ser jeg på"], ["mye fiber", "næringsinnholdet"], ["lav pris", "kiloprisen"], ["uten egg", "ingredienslista"], ["økologisk", "merket"]]) },
    { t: "Lag en **produktduell** hjemme eller på skolen. Lag denne bæryoghurten, og finn tallene til en ferdig bæryoghurt på nettet. Sammenlign pris, sukker og smak. I denne er det bare omtrent 1,5 g tilsatt sukker per 100 g.", f: F.oppskrift({ tittel: "Bæryoghurt til duellen", porsjoner: 2, tid: "5 min", bilde: F.mat("yoghurt", { b: 120 }), ting: [[3, "dl", "yoghurt naturell"], [1.5, "dl", "bringebær, gjerne frosne"], [1, "ts", "honning eller sukker"]], utstyr: ["bolle", "gaffel", "desilitermål"], steg: ["Mos bærene med en gaffel. Frosne bær må tine litt først.", "Rør inn honning. Smak.", "Vend bærmosen i yoghurten, så den blir stripete.", "Smak på den ferdige og den hjemmelagde uten å vite hvem som er hvem. Hva kjenner dere?"], tips: "Barn under ett år skal ikke ha honning. Yoghurt av soya eller havre er fint for den som ikke tåler melk." }) }
  ],
  S: [{ n: [1, 4], sp: "Hvor finner du svaret raskest?", k: ["Næringsinnholdet", "Hyllelappen", "Et merke på pakka"], hint: "Tall om næring, pris eller et symbol?", t: `0 # Hvilket brød har mest fiber?
0 # Hvor mye protein er det i yoghurten?
0 # Hvilken ost har minst salt?
0 # Hvor mye mettet fett er det i pølsa?
1 # Hvilken ris er billigst per kilo?
1 # Hva koster pakka?
1 # Hva koster én liter juice?
2 # Er melken økologisk?
2 # Er varen blant de sunnere i sin gruppe?
2 # Er kjeksen glutenfri? # Kornakset med strek over viser det.
2 # Er fisken fra et bærekraftig fiske?` }, { n: [2, 5], sp: "Hva er **fakta** du kan sjekke, og hva er **mening** eller reklameprat?", k: ["Fakta", "Mening eller reklame"], hint: "Kan du måle det eller slå det opp?", t: `0 # 9 g fiber per 100 g
0 # koster 39 kroner per kilo
0 # inneholder melk
0 # best før 4. mai
0 # laget av sammalt rug
0 # 60 % fisk
1 # Norges deiligste brød
1 # smaken av barndom
1 # gir deg superkrefter
1 # alle elsker den
1 # en ekte helsebombe
1 # et bedre liv i hver skje` }],
  Q: `1 # Hvorfor sammenligner vi varer **per 100 g**? # Da blir det rettferdig når pakkene er ulike # Fordi alle spiser 100 g|Fordi små pakker er sunnest|Fordi det alltid er 100 g i pakka # Med samme mengde av begge kan vi se hvem som har mest. # Hva hvis den ene pakka er dobbelt så stor?
1 # Hvilke to varer er det mest nyttig å sammenligne? # to slags grovbrød # et brød og en brus|en ost og en agurk|en fisk og en is # Vi sammenligner varer som brukes til det samme. # Hvilke to kunne du byttet med hverandre?
1 # Hva forteller **kiloprisen**? # hva 1000 g av varen koster # hva hele pakka koster|hvor mye pakka veier|hvor mye butikken tjener # Den gjør at du kan sammenligne små og store pakker. # Hvor mange gram er et kilo?
1 # Hvilken pakke havregryn er billigst per kilo? # B # A~A koster mindre i kassa, men du får bare halvparten.|De er like|Det står ikke # A koster 30 kr per kg, og B koster 24 kr per kg. # Les tallet med «per kg». # tolapper
1 # Hvem har laget **Matvaretabellen**? # Mattilsynet # en yoghurtfabrikk|en influenser|en butikkjede # Mattilsynet er en del av staten. De skal gi fakta, ikke selge deg noe. # Hvem passer på at maten vår er trygg?
2 # Hva betyr **nøkkelhullet**? # Varen er blant de sunnere i sin gruppe # Varen er laget i Norge|Du kan spise så mye du vil|Varen er helt uten sukker # Merket sammenligner brød med brød og pizza med pizza. # Hva blir varen sammenlignet med? # nokkel
2 # Hva forteller dette merket? # Varen er økologisk # Varen har lite sukker|Varen er glutenfri|Varen er billig # Økologisk handler om hvordan maten er dyrket og dyrene har det. Økologisk sjokolade har like mye sukker som annen sjokolade. # Er det om dyrking eller næring? # okomerke
2 # Du søker etter «sunn yoghurt». Det øverste treffet er merket «Annonse». Hva betyr det? # Noen har betalt for å stå øverst # Det er det beste svaret|Det er skrevet av en forsker|Det er det nyeste treffet # Bla forbi annonsene, og se hvem som står bak de neste treffene. # Hvorfor står det et eget ord der?
2 # Se på søketreffene. Hvilket gir deg de mest nøytrale tallene? # treff 2 # treff 1|treff 3|alle er like gode # Mattilsynet selger ikke yoghurt eller pulver. # Hvem vil ikke selge deg noe? # soktreff
2 # Du vil finne brødet med mest fiber i en nettbutikk. Hva gjør du? # Ser på fiber per 100 g i flere brød # Velger det med det fineste bildet|Velger det øverste på siden|Velger det mørkeste # Butikken bestemmer rekkefølgen på siden. Tallene må du se på selv. # Hvilket tall leter du etter?
3 # En stor pose yoghurtnøtter er billigst per kilo, men du rekker aldri å spise den opp. Hva er lurest? # Kjøpe en mindre pose # Kjøpe to store|Kaste resten med god samvittighet|Bare se på forsiden # Det du kaster, har du også betalt for. # Hva koster det du ikke spiser?
3 # En KI-robot sier at en banan har 20 g protein. Matvaretabellen sier omtrent 1 g. Hva gjør du? # Stoler på Matvaretabellen # Stoler på KI-en fordi den svarte fort|Regner ut gjennomsnittet|Spør KI-en om bananen er moden # KI kan finne på tall som høres riktige ut. Sjekk alltid med en god kilde. # Hvem har målt?
3 # To pakker knekkebrød: A har 16 g fiber og 1,3 g salt. B har 14 g fiber og 0,8 g salt. Hvilken er **best**? # Det kommer an på hva du leter etter # A, for større tall er alltid best|B, for mindre tall er alltid best|Ingen av dem kan spises # A har mest fiber, og B har minst salt. Du må bestemme hva som er viktigst for deg. # Er høye tall alltid bra?
3 # En økologisk kjeks og en vanlig kjeks har like mye sukker. Hva er forskjellen? # hvordan ingrediensene er dyrket # hvor mye energi de har|hvor mange tenner du får hull i|hvor lenge du blir mett # Ø-merket sier ikke noe om sukker eller fett. # Hva handler Ø-merket om? # okomerke
3 # Hvilke opplysninger bør du ha når du skal sammenligne to frokostblandinger? # fiber per 100 g|sukkerarter per 100 g|kilopris # farge på esken # Skriv dem i en tabell, så ser du forskjellen med en gang. # Hva kan du måle?
3 # Er en pizza med nøkkelhull like næringsrik som en grønnsakssuppe? # Det sier merket ingenting om # Ja, alt med nøkkelhull er likt|Ja, pizza er en grønnsak|Nei, pizza kan ikke ha nøkkelhull # Merket betyr at den er sunnere enn mange andre **pizzaer**. # Hva sammenlignes pizzaen med? # nokkel
4 # I regnearket står pris i kolonne B og vekt i kilo i kolonne C. Hvilken formel gir kiloprisen for Ris 2? # =B3/C3 # =B3*C3|=C3/B3|=B2/C2 # 25 : 0,5 = 50 kroner per kilo. Ris 1 koster 30 kroner per kilo. # Pris delt på antall kilo. Hvilken rad er Ris 2 på? # ark
4 # En pakke skriver «30 % mindre sukker». Hva må du vite for å forstå det? # Mindre enn hva # Hvem som har pakket den|Hva fargen betyr|Hvor mange som har kjøpt den # Hvis originalen har 40 g sukker, har denne fortsatt 28 g. # Hva er det sammenlignet med?
4 # To nettsider gir ulike tall for sukker i den samme juicen. Hva er det beste neste steget? # Se på selve pakka eller en kilde til # Velge det laveste tallet|Velge siden med flest bilder|Droppe å sammenligne # Den ene siden kan være gammel. Oppskriften kan også være endret. # Hvor står det riktige tallet for juicen du holder i hånda?
4 # Hvorfor er det uklokt å la bare **anmeldelser** med stjerner avgjøre hva som er næringsrikt? # De sier mest om hva folk liker # De er alltid skrevet av leger|Stjernene viser hvor mye fiber det er|De er ulovlige # Mange stjerner kan bety god smak eller gode venner av produsenten. Næring må du lese i tabellen. # Hva gir folk stjerner for?
4 # «Uten fett!» står det på en pose seigmenn. Er det sant, og er det viktig? # Det er sant, men de har mye sukker # Det er løgn, for alt godteri har mye fett|Det er sant, så de er en god middag|Det er løgn, for de har mye fiber # Pakken framhever det som høres bra ut, og nevner ikke resten på forsiden. # Hva er det seigmenn er laget av?
4 # Du skal sammenligne appelsinjuice og cola. Begge har omtrent 9–10 g sukkerarter per 100 ml. Hva er likevel ulikt? # Juicen har vitaminer fra frukten # Juicen har ikke ekte sukker|Colaen er alltid billigst|Colaen har mer frukt # Derfor er ikke ett tall nok til å si alt om en vare. Vann er best når du er tørst. # Hva kommer juicen fra?
5 # Vare A koster 18 kr for 200 g. Vare B koster 25 kr for 250 g. Hvilken har lavest kilopris? # A, med 90 kr per kg # B, med 90 kr per kg|A, med 36 kr per kg|B, med 100 kr per kg # A: 5 · 18 = 90. B: 4 · 25 = 100. # Hvor mange pakker må til for å få ett kilo?
5 # En juiceprodusent skriver at «juice er bedre enn frukt». Hvilken undersøkelse bør du stole **mest** på? # en laget av forskere uten bånd til juice # en betalt av juiceprodusenten selv|en meningsmåling i en juicebar|en film med en kjent idrettsutøver # Det er lettere å stole på en undersøkelse når den som betaler, ikke tjener på svaret. # Hvem tjener på svaret?
5 # Du lager en tabell over fem brød. Hvilken rekkefølge er lurest når du jobber? # bestem hva du leter etter, finn tall, sammenlign, velg # velg, finn tall som passer, slutt|sammenlign, velg, finn tall|finn det dyreste, velg det # Velger du først, leter du lett bare etter tall som gir deg rett. # Hva må du vite før du kan velge?
5 # En vare har fått mindre innhold, men samme pris. Hvor ser du det lettest? # Kiloprisen har gått opp # Forsiden sier fra med store bokstaver|Kiloprisen har gått ned|Næringsinnholdet er endret # 40 kr for 500 g er 80 kr per kg. 40 kr for 400 g er 100 kr per kg. # Hva koster 1 kg nå sammenlignet med før?`,
  P: `1 # Vi sammenligner varer av samme slag # Vi sammenligner helst varer som ikke ligner
1 # Kiloprisen viser hva ett kilo koster # Kiloprisen viser hva pakka veier
2 # Nøkkelhullet sammenligner varer i samme gruppe # Nøkkelhullet betyr at du kan spise ubegrenset
2 # De øverste søketreffene kan være annonser # Det øverste søketreffet er alltid det beste svaret
3 # Økologisk godteri har også mye sukker # Økologisk mat er alltid uten sukker
3 # KI kan gi feil tall om mat # KI har alltid riktige tall om mat
4 # To kilder er tryggere enn én # Én kilde er nok hvis den har fine bilder
5 # Hva som er best, kommer an på hva du leter etter # Den dyreste varen er alltid den beste`,
  B: `1 # kilopris # prisen for 1000 g av en vare
2 # nøkkelhullet # merket for sunnere varer i sin gruppe
2 # Ø-merket # viser at varen er økologisk
2 # annonse # noe noen har betalt for å vise deg
3 # kilde # stedet du har opplysningene fra
3 # porsjon # det én person spiser på én gang
4 # nøytral # vil ikke selge deg noe eller få deg til å mene noe bestemt
4 # Matvaretabellen # oversikt over næring i mat fra Mattilsynet`,
  K: `2 # Du skal sammenligne to brød. Sett stegene i rekkefølge. # Bestem hva du leter etter|Finn tallene per 100 g|Skriv dem i en tabell|Velg og forklar hvorfor # Spørsmålet først, så tallene, så valget. # Hva må du vite før du leter?`,
  Y: `1 # Vi sammenligner varer av [samme|ulike] slag, og bruker tall per [100 g|pakke].
2 # Nøkkelhullet betyr at varen er [sunnere|billigere] enn mange andre i [samme gruppe|hele butikken].
3 # Står det «Annonse» over et søketreff, har noen [betalt|jobbet gratis] for det. Sjekk alltid [hvem som står bak|hvor lang teksten er].
4 # 6 g sukker i en porsjon på 50 g er [12|6|3] g per 100 g.`,
  X: [[2.6, 1, 5, duellQ], [1.8, 2, 5, kiloQ], [1.4, 3, 5, porQ], [1.4, 4, 5, nokkelQ]]
});

/* ============================== REKLAMENS TRIKS ============================== */
/* Triksene som kan tegnes: [id, navn, forklaring, slagord som ikke røper det] */
const TRIKSL = [["hast", "hastverk", "«Bare i dag!» skal få deg til å kjøpe før du rekker å tenke."], ["kjent", "en kjent person", "Vi stoler på folk vi liker. Men personen har fått betalt for å være med."], ["figur", "en figur barn liker", "En søt figur gjør at varen føles som en venn, men den sier ingenting om maten."], ["sunn", "ord som høres sunne ut", "«Naturlig» høres sunt ut, men ordet sier ikke noe om sukker, salt eller fett."], ["gratis", "«kjøp 2, betal for 1»", "Du føler at du får noe gratis, men kjøper kanskje mer enn du trenger."], ["glede", "varen kobles til glede", "Hjertene får oss til å tenke at vi blir glade av varen."], ["skjult", "liten skrift", "Det de helst ikke vil at du skal lese, står smått nederst."]];
const RVARE = [["brus", "Brus med sprut!", "Boble"], ["yoghurt", "Bær i begeret!", "Bærdrøm"], ["chips", "Hør det knase!", "Knusk"], ["is", "Kald og kremet!", "Snøfnugg"], ["frokost", "Sprøtt til frokost!", "Snurr"], ["juice", "Rett fra flaska!", "Skvis"], ["sjokolade", "Smelter på tunga!", "Mørk Måne"], ["burger", "Varm i brødet!", "Bra Burger"]];
const RFARGE = ["#e2487a", "#2f7db0", "#6b46b8", "#c8602b", "#2f8f5a"];
const triksQ = (r, n) => {
  const [vare, slagord, merke] = r.av(RVARE), l = r.trekk(TRIKSL.filter(x => !(x[0] === "sunn" && vare === "juice")), n < 3 ? 1 : r.hel(1, 3)), slag = r.av(["plakat", "post", "video"]), fig = F.reklame({ slagord, vare, merke, farge: r.av(RFARGE), slag, triks: l.map(x => x[0]) }), andre = TRIKSL.filter(x => !l.includes(x) && !(x[0] === "glede" && slag === "post")), los = l.map(x => `**${stor1(x[1])}:** ${x[2]}`).join("\n");
  return l.length > 1 ? { type: "flervalg", sp: "Se nøye på denne tenkte reklamen. Hvilke av disse triksene er brukt? Velg alle.", fig, riktige: l.map(x => x[1]), feil: r.trekk(andre, 5 - l.length).map(x => x[1]), losning: los, hint: "Se etter personer, figurer, hjerter, merkelapper og liten skrift." } : { type: "valg", sp: "Se nøye på denne tenkte reklamen. Hvilket triks er brukt?", fig, svar: l[0][1], feil: r.trekk(andre, 3).map(x => x[1]), losning: los, hint: "Hva er tegnet inn i tillegg til varen?" };
};
/* Lønner tilbudet seg? (tenkte priser) */
const tilbQ = (r, n) => {
  if (n < 4 || r.sjanse(.4)) { const p = r.av([12, 15, 18, 20, 25]), k = r.av([2, 3]), s = p * k - r.av([4, 5, 6, 8]), v = r.av([["yoghurter", "yoghurt"], ["sjokolader", "sjokolade"], ["flasker juice", "flaske juice"], ["pakker kjeks", "pakke kjeks"]]); return { type: "tall", sp: `Én ${v[1]} koster **${p} kr**. Tilbudet er **${k} for ${s} kr**. Du trenger bare **én**. Hvor mye mer betaler du hvis du tar tilbudet?`, svar: s - p, enhet: "kr", hvis: { [p * k - s]: "Så mye sparer du sammenlignet med å kjøpe alle til full pris. Men du trengte bare én." }, losning: `Tilbudet koster ${s} kr, og én koster ${p} kr. ${s} − ${p} = **${s - p} kr mer**. Tilbudet er bare et godt kjøp hvis du bruker alle.`, hint: "Hva hadde du betalt for bare én?" }; }
  const f = r.av([40, 50, 60, 80, 100]), pr = r.av([10, 20, 25, 50]), ny = f * (100 - pr) / 100; return { type: "tall", sp: `En vare kostet **${f} kr** og er satt ned med **${pr} %**. Hva koster den nå?`, fig: undefined, svar: ny, enhet: "kr", losning: `${pr} % av ${f} kr er ${tall(f * pr / 100)} kr. ${f} − ${tall(f * pr / 100)} = **${tall(ny)} kr**.`, hint: pr === 25 ? "25 % er en firedel." : pr === 50 ? "50 % er halvparten." : `Finn 10 % av ${f} først.` };
};
FIG.reklvideo = () => F.reklame({ slagord: "Bær i begeret!", vare: "yoghurt", merke: "Bærdrøm", slag: "video", triks: ["kjent"], farge: "#6b46b8" });
FIG.reklpost = () => F.reklame({ slagord: "Kald og kremet!", vare: "is", merke: "Snøfnugg", slag: "post", triks: ["glede"], farge: "#2f7db0" });
FIG.reklsunn = () => F.reklame({ slagord: "Sprøtt til frokost!", vare: "frokost", merke: "Snurr", triks: ["sunn", "skjult"], farge: "#2f8f5a" });
FIG.reklhast = () => F.reklame({ slagord: "Hør det knase!", vare: "chips", merke: "Knusk", pris: 19, triks: ["hast"], farge: "#c8602b" });
FIG.butikk = () => F.bilde("butikken", { navn: true });
lag({
  id: "mh6-triks", kap: "Les på pakka", navn: "Gjennomskue reklamen", ikon: "🎯", om: "Triksene i reklame, butikker og videoer, og reglene som beskytter deg.",
  forklar: () => [
    { t: "Har du noen gang gått inn i en butikk for å kjøpe melk, og kommet ut med noe helt annet? Da virket triksene. Reklame er laget av folk som er veldig flinke til å få oss til å **ville ha** ting. Nå skal du lære å se hva de gjør.", f: F.reklame({ slagord: "Brus med sprut!", vare: "brus", merke: "Boble", pris: 19, triks: ["hast", "kjent"] }) },
    { t: "Her er den samme reklamen med triksene avslørt. **Hastverk** gjør at du ikke rekker å tenke. **Kjente personer** får betalt for å smile. En pris på 19 kr føles mye lavere enn 20. Og ordene lover mer enn varen kan holde.", f: F.reklame({ slagord: "Brus med sprut!", vare: "brus", merke: "Boble", pris: 19, triks: ["slagord", "hast", "kjent", "pris"], vis: true }) },
    { t: "**Butikken** er også en reklame. Trykk på tegningen, og se hvor varene står.", f: F.bilde("butikken", { utforsk: { oye: ["øyehøyde", "Her ser vi først. Her står ofte varene butikken tjener mest på."], bunn: ["lave hyller", "De billigste varene står ofte lavt. Bøy deg ned og se!"], gavl: ["endehylla", "Ser ut som et tilbud, men er det ikke alltid. Les prislappen."], barn: ["barnas høyde", "Varer med figurer står ofte der små barn ser dem."], kasse: ["ved kassa", "Du står i kø og kjeder deg. Da er det lett å ta med noe ekstra."], frukt: ["lukt og farger", "Frisk frukt og duften av nybakt brød gjør at vi får lyst på mat."] } }) },
    { t: "Reklame på nettet kan ligne på vanlige videoer. Får en person **penger eller gratis varer** for å vise fram noe, er det reklame. Da skal det stå **«reklame» eller «annonse»** tydelig, med en gang. **Skjult reklame er forbudt.**", f: FIG.reklpost() },
    { t: "Lovene passer ekstra på barn:\n\n· Reklame for usunn mat og drikke skal **ikke rettes mot noen under 18 år** (fra oktober 2025).\n· Reklame kan ikke be barn direkte om å kjøpe, eller om å mase på foreldrene.\n· Butikken kan ikke selge **energidrikk** til noen under 16 år (fra januar 2026).\n· Ingen kan love at mat **gjør deg frisk**." },
    { t: "Er all reklame dum? Nei. Den kan fortelle om nye varer og gode priser, og noe er til nytte, som kampanjer for mer frukt. Poenget er at **du** bestemmer. Still tre spørsmål:\n\n1. **Hvem** har laget dette?\n2. Hva vil de at jeg skal **gjøre**?\n3. Hva **forteller de ikke**?" },
    { t: "Test triksene i praksis med en **blindtest**: Kjøp to like varer, for eksempel to slags juice, én med dyr pakke og én med enkel. En voksen heller dem i glass merket A og B. Smak, gi poeng og gjett hvem som er hvem. Se på pakkene til slutt. Smakte du på juicen eller på reklamen?", f: F.tabell([["Glass", "Smak 1–5", "Jeg tror det er"], ["A", "", ""], ["B", "", ""]]) }
  ],
  I: [{ b: "butikken", n: [1, 4], hv: "Hvor er", d: `1 # oye # øyehøyde # er der vi ser først når vi går forbi
1 # kasse # hyllene ved kassa # frister deg mens du står i kø
2 # bunn # de lave hyllene # har ofte de billigste varene
2 # barn # barnas høyde # har varer med figurer som små barn ser
3 # gavl # endehylla # ser ut som et tilbud, men er det ikke alltid
3 # frukt # frukt og farger # gir lyst på mat med lukt og farger`, ikke: ["tall", "navn"] }],
  S: [{ n: [1, 3], sp: "Er dette reklame eller vanlig informasjon?", k: ["Reklame", "Informasjon"], hint: "Vil noen at du skal kjøpe noe?", t: `0 # En plakat med brus på bussen
0 # En video der en som får betalt, viser fram en sjokolade
0 # «Kjøp tre, betal for to!»
0 # Et spill der du samler merker fra en frokostblanding
0 # En gratis prøve av yoghurt i butikken
1 # Ingredienslista på en pakke
1 # Kostrådene fra Helsedirektoratet
1 # Datoen på melkekartongen
1 # Oppslaget om håndvask på skolekjøkkenet
1 # Allergenene på et skilt i kantina` }, { n: [2, 5], sp: "Hva sier reglene i Norge i 2026?", k: ["Lov", "Ikke lov"], hint: "Tenk på hvem reklamen er rettet mot, og om den er ærlig.", t: `0 # reklame for epler rettet mot barn
0 # skrive at brødet har mye fiber når det er sant
0 # vise en pris med store tall
0 # selge brus i butikken
0 # merke en betalt video med «Reklame»
0 # sette ned prisen på grønnsaker
1 # reklame for sjokolade i et spill for tiåringer
1 # love at en juice gjør deg frisk fra influensa
1 # si «Mas på pappa til han kjøper den!» til barn
1 # få gratis is for å skryte av den, uten å si at det er reklame
1 # selge energidrikk til en på 14 år
1 # en godterifabrikk som lager konkurranse for sjetteklassinger` }],
  Q: `1 # Hva er målet med en reklame? # Å få oss til å kjøpe eller mene noe # Å underholde oss helt gratis|Å lære oss å lage mat|Å fortelle alt om varen # Den kan være morsom, men det er noen som betaler for den. # Hvem betaler?
1 # Hvilket triks er brukt på plakaten? # «Bare i dag!» gir hastverk # En kjent person anbefaler varen|En figur som barn liker|Kjøp 2, betal for 1 # Når vi får dårlig tid, tenker vi mindre. # Se på stjernen til høyre. # reklhast
1 # Hvorfor koster så mange varer 19 eller 29 kroner, og ikke 20 eller 30? # Prisen føles lavere # Det er lettere å regne ut|Staten bestemmer det|Butikken mangler enkroner # Vi ser det første tallet best. Forskjellen er bare én krone. # Hvilket tall ser du først?
1 # Hvor i butikken står det ofte små ting som er lette å ta med i siste liten? # ved kassa # bak melkekartongene|på lageret|ute på parkeringen # Du står stille og venter, og da ser du deg rundt. # Hvor må alle stå i kø? # butikk
1 # En influenser får gratis brus for å vise den fram. Hva er det? # reklame # en gave uten betydning|en nyhet|en oppskrift # Gratis varer i bytte mot omtale er også betaling. # Hva får personen igjen?
1 # Hvilket ord skal stå tydelig på en betalt video? # reklame # viktig|gave|nyhet # «Reklame» og «annonse» er de ordene som er tydelige nok. # Hva er det egentlig?
2 # Hva forteller ordet «naturlig» på pakka om sukkeret? # ingenting # at det ikke er sukker i|at sukkeret er sunt|at det er nøyaktig 5 g # Sukker kommer også fra planter. Se på næringsinnholdet. # Kan du måle «naturlig»? # reklsunn
2 # Hvor finner du ofte de **billigste** varene i hylla? # nederst # i øyehøyde|på endehylla|ved kassa # I øyehøyde står ofte det butikken helst vil selge. # Hvor må du bøye deg? # butikk
2 # Hvorfor er en tegneseriefigur på pakka et triks? # Små barn får lyst på varen # Figuren viser hva varen er laget av|Figuren gjør varen billigere|Figuren er en allergimerking # Figuren sier ingenting om hvordan maten smaker eller hva den inneholder. # Hvem liker slike figurer best?
2 # En kjent person sier at en yoghurt er den beste. Hva er lurt å huske? # Personen har fått betalt for å si det # Kjente folk er eksperter på yoghurt|Da er det bevist|Da er yoghurten gratis # En som får betalt, er ikke en nøytral kilde. # Hva får personen igjen? # reklvideo
2 # «Kjøp 3, betal for 2!» Når er det et godt kjøp? # når du trenger alle tre # alltid, for en er gratis|når varen går ut i dag|når du bare skal ha en # Ellers betaler du for noe du ikke hadde tenkt å kjøpe. # Hva skjer med den siste hvis du ikke spiser den?
2 # Hva er **skjult reklame**? # Reklame som later som den ikke er det # Reklame som står på baksiden|Reklame på et annet språk|Reklame uten farger # Den er forbudt, fordi folk har rett til å vite når noen vil selge dem noe. # Hva er det som er skjult?
3 # Hvem er beskyttet av forbudet mot reklame for usunn mat og drikke fra 2025? # alle under 18 år # bare barn under 6 år|bare voksne|bare elever på skolen # Forbudet gjelder også på nettet, i spill og hos influensere. # Når blir du myndig?
3 # Hvilke spørsmål er lure å stille når du ser en reklame? # Hvem har laget den?|Hva forteller de ikke? # Hvilken skrifttype er brukt? # De to første hjelper deg å se hva reklamen vil, og hva som mangler. # Hva hjelper deg å tenke selv?
3 # På en frokostblanding står det «Naturlig» stort og «Inneholder mye sukker.» smått. Hvorfor? # De vil at du skal se det som høres bra ut # Det var ikke plass til mer|Sukker er flaut å stave|Liten skrift er lettest å lese # Se alltid etter det som står med liten skrift. # Hva hadde du trodd hvis du bare så forsiden? # reklsunn
3 # Hvorfor står varene med figurer ofte lavt i hylla? # Der ser små barn dem # Voksne liker å bøye seg|De er tyngst|De er kaldest der # Barna ser dem først og spør de voksne. # Hvem har øynene i den høyden? # butikk
3 # Du ser en video der noen lager smoothie med en bestemt yoghurt, og skriver «takk til Bærdrøm for gaven». Er merkingen god nok? # Nei, det må stå at det er reklame # Ja, «gave» er tydelig|Ja, for yoghurt er bra for deg|Nei, yoghurt kan ikke vises på video # Ordet «gave» er ikke tydelig nok. Det skal stå «reklame» eller «annonse». # Skjønner alle at det er reklame?
3 # Hva er et ærlig utsagn om en brus? # «Kald, søt og med bobler» # «Gir deg nye venner»|«Gjør deg smartere»|«Kroppen trenger den hver dag» # Det kan du kjenne og sjekke. Ingen drikk gir deg venner. # Hva kan sjekkes?
4 # En annonse sier: «9 av 10 foretrekker Snurr!» Hva bør du spørre om? # Hvor mange ble spurt, og av hvem? # Hvor gamle er de ti?|Er Snurr sprø?|Hva heter den tiende? # Hvis produsenten bare spurte ti av sine egne ansatte, betyr tallet lite. # Hvordan har de funnet tallet?
4 # Hvorfor kan et **dataspill** være reklame? # Du ser merket om og om igjen mens du har det gøy # Spill koster alltid penger|Spillet lager maten for deg|Fordi alle spill er laget av butikker # Når vi har det gøy, husker vi merket på en god måte. Slik reklame for usunn mat til barn er forbudt. # Hva kobler hjernen sammen?
4 # Butikken lukter nybakt brød helt ved inngangen. Hvorfor? # Lukten gjør oss sultne # Brød må stekes ute|Lukten holder varene ferske|Da går folk fortere ut # Når vi er sultne, kjøper vi mer. Spis litt før du handler, og ta med liste. # Hva skjer i munnen når du kjenner lukten?
4 # Hva er forskjellen på reklame og **holdningskampanje**, som «Fem om dagen»? # Kampanjen vil påvirke vaner, ikke selge ett merke # Kampanjen er alltid på TV|Reklame er alltid løgn|Kampanjer har aldri bilder # Begge vil påvirke deg. Derfor er det lurt å spørre hvem som står bak uansett. # Hvem tjener på at du spiser mer frukt?
4 # Appen foreslår stadig nye videoer med snacks etter at du så én. Hvorfor? # Den viser mer av det du har sett på # Den vet at du er sulten nå|Noen har spionert i kjøleskapet|Alle ser akkurat det samme som deg # Du kan trykke «ikke interessert», eller lete etter noe annet. Da endrer det du får se, seg. # Hva lærer appen av deg?
5 # Dere skal lage en **ærlig** plakat for klassens grønnsakssuppe. Hvilken tekst er best? # «Varm suppe med fem grønnsaker fra i dag» # «Verdens beste suppe for alltid»|«Drikk suppe og bli aldri syk»|«Alle de kule spiser suppe» # Den er fristende og sann. Alt i teksten kan sjekkes. # Hvilken kan du bevise?
5 # En vare er «satt ned» fra 50 til 40 kr, men den har alltid kostet 40. Hva er galt? # Førprisen er ikke ekte # Prisen er for lav til å være lov|40 er ikke et rundt tall|Det skulle stått med mindre skrift # En butikk må ha tatt førprisen på ordentlig. Ellers er det villedende. # Har noen betalt 50?
5 # Hvorfor virker reklame ofte selv om vi **vet** at det er reklame? # Vi husker det vi har sett mange ganger # Vi har ikke lov til å si nei|Reklame er alltid sann|Hjernen kan ikke lese # Det kjente føles trygt. En handleliste hjelper deg å velge det du hadde tenkt. # Hvilken sang fra en reklame kan du?
5 # En venn sier: «Forbudet betyr at det er ulovlig å selge brus.» Hva svarer du? # Nei, det gjelder reklame rettet mot barn og unge # Ja, brus er ulovlig fra 2025|Ja, men bare på søndager|Nei, forbudet gjelder bare vann # Butikken kan fortsatt selge brus og sjokolade. # Handler forbudet om reklame eller om salg?`,
  P: `1 # Reklame vil påvirke hva vi kjøper # Reklame forteller alltid alt om varen
1 # Gratis varer mot omtale er reklame # Det er bare reklame hvis det er på TV
2 # Skjult reklame er forbudt # Skjult reklame er lov hvis varen er god
2 # De billigste varene står ofte lavt i hylla # De billigste varene står alltid i øyehøyde
3 # «Naturlig» sier ikke noe om hvor mye sukker det er # «Naturlig» betyr at det er uten sukker
3 # Reklame kan ikke be barn mase på foreldrene # Reklame kan be barn mase på foreldrene
4 # Handleliste hjelper mot impulskjøp # Det er lurest å handle når du er skrubbsulten
4 # Endehylla har ikke alltid tilbud # Alt på endehylla er på tilbud
5 # En reklame kan være sann og likevel utelate noe viktig # Det som ikke står i reklamen, er aldri viktig`,
  B: `1 # reklame # noe som er laget for å få deg til å kjøpe
2 # slagord # kort setning som er lett å huske
2 # impulskjøp # noe du kjøper uten å ha planlagt det
2 # influenser # person som mange følger på nettet
3 # skjult reklame # reklame som ikke er merket
3 # målgruppe # de reklamen er laget for
4 # villedende # som får deg til å tro noe som ikke stemmer
4 # kildekritisk # sjekker hvem som står bak og om det er sant`,
  Y: `1 # Reklame er laget for at du skal [kjøpe|glemme] noe. Den er [betalt|gratis] for av noen.
2 # Får en person penger for en video, skal det stå [reklame|gave|takk]. Skjult reklame er [forbudt|lov].
3 # Varene i [øyehøyde|kjelleren] ser vi først. De billigste står ofte [nederst|på endehylla].
4 # Reklame for usunn mat skal ikke rettes mot noen under [18|6] år. Energidrikk skal ikke selges til noen under [16|25].`,
  X: [[3, 1, 5, triksQ], [1.2, 2, 5, tilbQ]]
});

/* ============================== TØRKE, SALTE, RØYKE OG GRAVE ============================== */
/* Hvor mye vann er borte? (tenkte, men rimelige tall) */
const TORKE = [["epleringer", 1000, [80, 85], "epler"], ["sopp", 500, [90], "sopp fra butikken"], ["urter", 200, [80, 85], "friske urter"], ["druer til rosiner", 1000, [75], "druer"], ["reinkjøtt", 2000, [50, 60], "kjøtt"], ["fenalår", 4000, [30, 35, 40], "et saltet lammelår"]];
const torkQ = (r, n) => { const [navn, g, p, hva] = r.av(TORKE), pr = r.av(p), bort = g * pr / 100, igjen = g - bort, e = g >= 2000, v = x => e ? tall(x / 1000) + " kg" : tall(x) + " g"; return n < 5 || r.sjanse(.4) ? { type: "tall", sp: `${stor1(hva)} veier **${v(g)}** før tørking og **${v(igjen)}** etterpå. Hvor mye vann er borte?`, svar: e ? bort / 1000 : bort, enhet: e ? "kg" : "g", losning: `${v(g)} − ${v(igjen)} = **${v(bort)}** vann. Uten vannet klarer ikke mikrobene å vokse.`, hint: "Det som er blitt borte, er forskjellen på før og etter." } : { type: "tall", sp: `${stor1(hva)} på **${v(g)}** mister **${pr} %** av vekten når det tørkes. Hvor mye veier det etterpå?`, svar: e ? igjen / 1000 : igjen, enhet: e ? "kg" : "g", losning: `${pr} % av ${v(g)} er ${v(bort)}. ${v(g)} − ${v(bort)} = **${v(igjen)}**.`, hint: "Regn først ut hvor mye som blir borte." }; };
/* Når er gravlaksen ferdig? */
const UKED = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"];
const gravQ = (r, n) => { const d = r.hel(0, 6), t = r.av([8, 10, 12, 16, 18, 20]), h = n < 4 ? r.av([24, 48, 72]) : r.av([36, 60, 84]), slutt = t + h, dd = UKED[(d + Math.floor(slutt / 24)) % 7], kl2 = slutt % 24, f = (a, b) => `${UKED[(a + 7) % 7]} klokka ${b}`, d2 = d + Math.floor(slutt / 24), svar = f(d2 % 7, kl2); return { type: "valg", sp: `En kokk legger laks til graving i kjøleskapet ${f(d, t)}. Den skal ligge i **${h} timer**. Når er den ferdig?`, svar, feil: [f((d2 + 1) % 7, kl2), f((d2 + 6) % 7, kl2), f((d2 + 2) % 7, kl2)], losning: `${h} timer er ${h % 24 ? `${Math.floor(h / 24)} døgn og ${h % 24} timer` : `${h / 24} døgn`}. Da er vi på **${svar}**.`, hint: "Ett døgn er 24 timer." }; };
/* Hva gjør metoden? */
const METODE = [["tørking", "tar bort vannet"], ["salting", "binder vannet med salt"], ["frysing", "gjør det for kaldt for mikrobene"], ["hermetisering", "varmer maten sterkt i en tett boks"], ["syrning", "gjør maten sur"]];
const metodeQ = (r, n) => { const l = r.trekk(METODE, n < 3 ? 3 : 4); if (r.sjanse(.4)) return { type: "par", sp: "Hvordan stopper metoden mikrobene?", par: l, losning: l.map(x => `**${stor1(x[0])}** ${x[1]}.`).join("\n"), hint: "Tenk på hva mikrober trenger: vann, varme, næring, tid og ikke for mye syre." }; const x = r.av(METODE); return { type: "trykk", sp: `Trykk på metoden som **${x[1]}**.`, bilde: "konservering", svar: { "tørking": "torking", salting: "salting", frysing: "kulde", hermetisering: "koking", syrning: "syrning" }[x[0]], blant: ["torking", "salting", "kulde", "koking", "syrning"], losning: [{ t: `**${stor1(x[0])}** ${x[1]}.`, f: F.bilde("konservering", { navn: true }) }], hint: "Se etter fisk på hjell, saltbøsse, snøkrystall, boks og glass." }; };
FIG.torrfisk = () => F.bilde("torkfisk", {});
FIG.klippf = () => F.bilde("klippfisk", {});
FIG.speke = () => F.bilde("salting", {});
FIG.rokhus = () => F.bilde("rokeri", {});
FIG.grav = () => F.bilde("graving", {});
FIG.rak = () => F.bilde("raking", {});
FIG.stabb = () => F.bilde("stabbur", {});
lag({
  id: "mh6-roking", kap: "Tradisjoner og matkulturer", navn: "Tørke, salte, røyke og grave", ikon: "🐟", om: "Hvordan folk har tatt vare på fisk og kjøtt i tusen år.",
  forklar: () => [
    { t: "Tenk deg et liv uten kjøleskap. Om høsten slaktes dyrene, og om vinteren kommer torsken til kysten. Hvordan skal maten vare til neste sommer? Folk fant svar som fortsatt gir noe av det beste vi vet: røykelaks, fenalår og tørrfisk.", f: F.bilde("stabbur", {}) },
    { t: "Mat blir dårlig fordi **mikrober** vokser i den. De trenger **vann, varme, næring og tid**, og de liker ikke mye syre. Tar du bort bare én av tingene, stopper de nesten opp. Å ta vare på mat på denne måten heter å **konservere**.", f: F.bilde("konservering", { navn: true }) },
    { t: "**Tørking** er den eldste metoden. Usaltet torsk henger på **hjell** langs kysten i nord fra vinteren til våren. Vind og sol tar vannet. Det er tørrfisk, og den har vært handelsvare siden vikingtida. Den holder i årevis.", f: F.bilde("torkfisk", { navn: ["hjell", "fisk", "sol", "vind"] }) },
    { t: "**Salting** virker fordi saltet trekker ut vann og binder resten. **Klippfisk** er torsk som er både saltet og tørket. **Fenalår** er et lammelår som først ligger i salt i rundt en uke, og så henger luftig i 2–4 måneder. Slik mat kaller vi **spekemat**.", f: F.bilde("salting", { navn: ["tonne", "skinke", "fenalaar", "polse"] }) },
    { t: "**Røyking** tørker maten utenpå, og røyken har stoffer som hemmer mikrobene. Trykk på tegningen, og se på forskjellen. Maten saltes alltid først.", f: F.bilde("rokeri", { utforsk: { kald: ["kaldrøyking", "Røyken er under 30 grader. Fisken blir ikke varm nok til å bli gjennomstekt, så den er myk og blank. Røykelaks lages slik."], varm: ["varmrøyking", "Over 60 grader. Fisken blir røykt og ferdig stekt på én gang, og deler seg i flak."], royk: ["røyk", "Gir smak og farge og hemmer mikrober."], flis: ["flis av løvtre", "Ulike tresorter gir ulik smak. Bjørk, or og bøk er vanlige."], laks: ["laks", "Filetene er saltet først."], temp: ["termometer", "Den som røyker, må følge med på temperaturen hele tiden."] } }) },
    { t: "**Graving:** Laks legges kaldt med salt, sukker og dill i 1–4 døgn. **Raking:** Ørret eller røye ligger i lake uten luft i 2–3 måneder og får en sterk smak. Rakfisk kan bli farlig hvis det er for lite salt eller for varmt. Derfor overlater vi raking, graving og speking til dem som kan det.", f: rad([[F.bilde("graving", { b: 170 }), "graving"], [F.bilde("raking", { b: 170 }), "raking"]], 180) },
    { t: "Vi trenger ikke disse metodene for å overleve lenger, for vi har fryser. Men mange elsker smaken, og kunnskapen er en del av historien vår. Tørrfisk fra Lofoten og Rakfisk fra Valdres har til og med **beskyttede navn**.", f: F.bilde("klippfisk", { navn: ["stabel", "snu", "svaberg"] }) },
    { t: "Prøv den eldste metoden selv: Tørk epler! Vei eplene før og etter. Da ser du hvor mye vann som er borte.", f: F.oppskrift({ tittel: "Tørkede epleringer", porsjoner: 4, tid: "20 min + 4 timer i ovnen", ovn: "75 grader varmluft", voksen: "med kniven og ved ovnen", bilde: F.mat("eple", { b: 120 }), ting: [[4, "", "epler (ca. 600 g)"], [5, "dl", "vann"], [1, "ss", "sitronsaft"], [0.5, "ts", "kanel, hvis dere vil"]], utstyr: ["skjærefjøl", "kniv", "vekt", "bolle", "stekerist med bakepapir", "tresleiv"], steg: ["Skyll eplene, og ta ut kjernehuset. Skjær ringer på 3–4 millimeter.", "Vei ringene, og skriv ned tallet.", "Legg dem i vann med sitronsaft i fem minutter. Da blir de ikke brune.", "Tørk dem med papir. Legg dem uten at de overlapper, og dryss på kanel.", "Tørk på 75 grader i 3–4 timer. Klem en tresleiv i ovnsdøra, så dampen slipper ut.", "De er ferdige når de er myke som lær og ikke våte inni. La dem bli kalde, og vei på nytt.", "Ha dem i en tett boks."], tips: "Blir de sprø, har de mistet enda mer vann. Det er også godt!" }) }
  ],
  I: [{ b: "rokeri", n: [2, 4], d: `2 # kald # kaldrøyking # gir myk og blank røykelaks
2 # varm # varmrøyking # gjør fisken ferdig stekt og røykt på én gang
2 # flis # flis av løvtre # gir røyken
3 # temp # termometeret # viser om det er kaldt eller varmt nok`, ikke: ["tall"] }, { b: "graving", n: [2, 4], d: `2 # press # pressen # klemmer filetene sammen
2 # krydder # salt, sukker og pepper # trekker vann ut av laksen
2 # dill # dill # gir gravlaksen smak
3 # fat # fatet i kjøleskapet # holder laksen kald i flere døgn`, ikke: ["tall"] }, { b: "raking", n: [3, 5], d: `3 # lokk # pressen og lokket # holder luft ute
3 # lake # laken # er salt vann som dekker fisken
3 # salt # saltet # stopper farlige bakterier
4 # kulde # kulden under 6 grader # må holdes i flere måneder`, ikke: ["tall"] }, { b: "torkfisk", n: [1, 2], d: `1 # hjell # hjellen # er stativet fisken henger på
1 # vind # vinden # blåser vannet ut av fisken
1 # fisk # torsken # er ikke saltet når den blir tørrfisk`, ikke: ["tall"] }],
  S: [{ n: [1, 3], sp: "Er maten **bare tørket**, eller er den **saltet** også?", k: ["Bare tørket", "Saltet"], hint: "Smaker den salt?", t: `0 # tørrfisk # Den henger usaltet på hjell.
0 # rosiner # Det er tørkede druer. # 
0 # tørkede epleringer
0 # tørket oregano
0 # tørkede linser # # mat:linser
1 # klippfisk # Den er både saltet og tørket.
1 # fenalår
1 # spekeskinke
1 # spekepølse
1 # rakfisk
1 # røykelaks # Den saltes før den røykes.` }, { n: [2, 5], sp: "Kaldrøyking eller varmrøyking?", k: ["Kaldrøyking", "Varmrøyking"], hint: "Blir fisken stekt av varmen?", t: `0 # røyken er under 30 grader
0 # fisken er myk og blank
0 # røykelaks i tynne skiver
0 # fisken er ikke gjennomstekt
0 # røyken lages i en egen ovn utenfor skapet
1 # over 60 grader
1 # fisken deler seg i flak
1 # maten blir ferdig stekt og røykt samtidig
1 # varm røykt makrell rett fra ovnen
1 # det brenner rett under fisken` }, { n: [3, 5], sp: "Kan vi gjøre dette på skolekjøkkenet, eller bør det overlates til dem som kan det?", k: ["På skolekjøkkenet", "Til dem som kan det"], hint: "Hva kan bli farlig hvis det gjøres feil?", t: `0 # tørke epleringer i ovnen
0 # tørke urter i bunter
0 # fryse bær
0 # røre syltetøy
0 # smake på ferdig fenalår
1 # legge rakfisk # For lite salt kan gi en farlig gift.
1 # henge opp skinke til speking
1 # hermetisere kjøtt i glass # Uten sterk nok varme kan farlige bakterier overleve.
1 # grave villfisk til å spise rå # Den må dypfryses riktig først på grunn av parasitter.` }],
  Q: `1 # Hva betyr det å **konservere** mat? # Å få den til å vare lenger # Å gjøre den billigere for alle|Å spise den opp fort|Å pynte den til fest # Tørking, salting, røyking, frysing og sylting er måter å konservere på. # Hva var problemet før kjøleskapet?
1 # Hvorfor holder tørrfisk seg i årevis? # Nesten alt vannet er borte # Den er full av sukker|Den er kokt i olje|Den er pakket i plast # Uten vann kan ikke mikrobene vokse. # Hva trenger mikrobene? # torrfisk
1 # Hva heter stativet tørrfisken henger på? # hjell # stabbur|mølle|takke # Hjellene står langs kysten i Nord-Norge, for der er det passe kaldt og mye vind. # Ordet rimer på skjell. # torrfisk
1 # Hva er forskjellen på tørrfisk og klippfisk? # Klippfisken er saltet også # Tørrfisken er en laks|Klippfisken er kokt|Tørrfisken er dypfryst # Klippfisk saltes først og tørkes etterpå. Før lå den til tørk på svaberg. # Hva drysses på klippfisken? # klippf
1 # Hvilken mat er røykt? # røykelaks # tørrfisk|syltetøy|yoghurt # Laksen saltes først, og så henger den i røyk. # Hør på navnet.
1 # Hva var et **stabbur** til? # Å lagre mat om vinteren # Å vaske klær for hele gården|Å holde høner|Å steke brød og kaker # Det sto på stolper, så mus ikke kom inn. Der hang spekemat, og der lå korn og flatbrød. # Hva henger i taket på tegningen? # stabb
2 # Hvordan stopper **salt** mikrobene? # Det trekker ut vannet # Det varmer opp maten|Det skyller mikrobene vekk|Det gjør maten søt # Resten av vannet binder saltet, og da kan ikke mikrobene bruke det. # Hva skjer med en agurkskive med salt på?
2 # Hvilken mat er laget slik: saltet i rundt en uke og så hengt i 2–4 måneder? # fenalår # gravlaks|tørrfisk|fiskekaker # Fenalår er et lammelår, og er en slags spekemat. # Hva henger på tegningen? # speke
2 # Hva er **gravlaks**? # Laks med salt, sukker og dill # Laks som er stekt i sand|Laks som er tørket i sola|Laks som er kokt i eddik # Den ligger i press i kjøleskapet i 1–4 døgn. Før gravde folk fisken ned i jorda, og derfra kommer navnet. # Se på lagene. # grav
2 # Hvorfor er kaldrøykt laks myk og blank? # Den er ikke blitt varm # Den er smurt med smør|Den er kokt lenge|Den er malt # Røyken er under 30 grader, og da stivner ikke proteinet slik det gjør i en stekepanne. # Hvor varm er røyken? # rokhus
2 # Hvor ble det først laget mye klippfisk i Norge? # i Kristiansund # i Hamar|i Kautokeino|i Kongsberg # Fra 1691 ble klippfisk en stor vare å selge til andre land. Byen ligger ved kysten. # Hvilken by ligger ved havet?
2 # Hvilke måter å ta vare på mat er **eldre** enn fryseren? # tørking|salting # mikrobølgeovn # Fryseren ble vanlig i norske hjem først i 1960-årene. Folk har tørket fisk i over tusen år. # Hva trenger ikke strøm?
3 # Hvorfor tørkes torsken om vinteren og våren og ikke om sommeren? # Da er det kaldt og få fluer # Da er sola aller varmest på fisken|Da regner det mest|Da er fisken minst # Er det for varmt, blir fisken dårlig før den er tørr. Fryser det hardt, blir den ødelagt. # Hva liker fluer og mikrober? # torrfisk
3 # Hva gjør at rakfisk kan bli farlig? # for lite salt og for varmt # for kaldt i kjelleren|for mye dill|for tykke skiver # Uten nok salt kan bakterier som lager en farlig gift, vokse i laken. Mattilsynet sier minst 6 % salt og under 6 grader. # Hva skal holde bakteriene unna? # rak
3 # Hvorfor er det **press** på fisken i laken? # Så all fisken ligger under laken # Så fisken blir rundere|Så det blir plass til mer luft|Så laken blir varm # Uten luft trives de gode bakteriene bedre enn mugg. # Hva kommer til hvis fisken flyter opp? # rak
3 # Hva er **lutefisk** laget av? # tørrfisk som bløtes ut # fersk laks fra havet|sild som ligger i eddik|kokte fiskekaker # Tørrfisken ligger i vann og lut og får suge til seg vannet igjen. Så vannes den godt ut og kokes eller bakes. # Hvilken fisk mangler vann?
3 # Hvorfor må villfisk fryses før noen spiser den rå eller gravd? # For å drepe parasitter # For at den skal bli større|For å få bort beina|For at den skal ta opp salt # Kveis er en liten rundorm. Den dør når fisken fryses på −20 grader i 24 timer, eller når den varmes godt. # Noen små dyr kan leve i fisken.
3 # Hvilke av disse er **spekemat**? # fenalår|spekeskinke # kokt skinke # Spekemat er saltet og tørket, og spises uten å kokes eller stekes. # Hva er ikke kokt?
4 # En fisker før 1900 fanget mer torsk enn bygda kunne spise. Hvorfor var tørking smart? # Den ble lett å frakte og selge # Fisken vokste videre på hjellen|Tørr fisk kan spises av kuer|Da slapp de å fiske neste år # Fire–fem kilo fisk blir til omtrent én kilo tørrfisk. Den tålte lange reiser med båt. # Tenk på vekt og holdbarhet.
4 # Hvorfor er det to **beskyttede navn** som «Tørrfisk fra Lofoten» og «Rakfisk fra Valdres»? # Bare mat derfra kan bruke navnet # Fisken er i fare og må ikke fanges|Oppskriften er hemmelig|Ingen andre får spise den # Merket tar vare på en tradisjon og gjør at du vet hvor maten kommer fra. # Hva ville skjedd hvis alle kunne bruke navnet?
4 # Noen sier: «Røykt mat er ferdig stekt.» Hva er riktig svar? # Bare hvis den er varmrøykt # Ja, all røyk er varm|Nei, røyk er alltid iskald|Bare hvis den er grå # Kaldrøykt fisk er ikke gjennomvarm. Derfor bør gravide og andre som må være ekstra forsiktige, varme den godt først. # Hvor varm er røyken i de to skapene? # rokhus
4 # Hvorfor er spekemat bare noe vi spiser litt av om gangen? # Den har mye salt # Den er for lett|Den har mye vann|Den har mye fiber # Spekemat er norsk tradisjon og godt til fest. Saltet er det som gjør at den holder seg. # Hva gjør at den holder seg? # speke
4 # Hva er likt ved gravlaks og rakfisk? # Begge ligger kaldt med salt # Begge er røykt|Begge er hengt i vinden|Begge er kokt i fabrikk # Gravlaks tar noen døgn og har sukker og dill. Rakfisk tar måneder. # Hva drysses på begge?
5 # Et lammelår mister vann mens det henger. Hvorfor smaker det saltere etter tre måneder enn etter én? # Vannet er borte, men saltet er igjen # Det lages nytt salt i kjøttet|Smaken kommer fra lufta|Kjøttet er blitt større # Samme mengde salt i mindre kjøtt gir sterkere smak. # Hva fordamper, og hva gjør ikke det? # speke
5 # I dag har vi fryser. Hvilken grunn til å fortsette å tørke fisk er **best**? # Smaken, kunnskapen og jobbene # Fisk kan ikke fryses på noen annen måte|Tørket fisk er alltid billigst|Loven krever det # Tørrfisk er viktig for mange som bor på kysten, og selges til blant annet Italia. # Hva kan gå tapt hvis ingen gjør det lenger?
5 # Hvilken metode passer til hva? Du har 20 kg fisk, strømmen er borte i en måned, og det er mars i Lofoten. # tørke den på hjell # legge den i fryseren|la den ligge i sola på bakken|lage gravlaks av alt # Det er kaldt og vind, og metoden trenger verken strøm eller salt. # Hva har du, og hva mangler du?`,
  P: `1 # Mikrober trenger vann for å vokse # Mikrober vokser best når det er helt tørt
1 # Tørrfisk er laget uten salt # Tørrfisk er full av salt
2 # Klippfisk er både saltet og tørket # Klippfisk er bare frosset
2 # Kaldrøyking skjer under 30 grader # Kaldrøyking skjer over 100 grader
3 # Rakfisk må ha nok salt og stå kaldt # Rakfisk blir tryggest med lite salt
3 # Lutefisk er laget av tørrfisk # Lutefisk er en egen fiskeart
4 # Varmrøykt fisk er ferdig stekt # Kaldrøykt fisk er ferdig stekt
5 # Frysing på −20 grader i ett døgn dreper kveis # Salting i to timer dreper all kveis`,
  B: `1 # konservere # behandle mat så den holder seg lenger
1 # hjell # stativ til å tørke fisk på
2 # spekemat # saltet og tørket kjøtt som spises uten steking
2 # lake # salt vann som maten ligger i
2 # klippfisk # torsk som er saltet og så tørket
3 # stabbur # hus på stolper der maten ble lagret
3 # rakfisk # fisk som har ligget i salt lake i flere måneder
4 # mikrober # levende ting så små at vi trenger mikroskop for å se dem`,
  K: `2 # Sett stegene i riktig rekkefølge når noen lager **klippfisk**. # Fang torsken|Flekk den og ta ut ryggbeinet|Legg den i salt|Tørk den # Saltet må trekke ut vann før tørkingen. # Hva må skje før tørkingen?
3 # Sett stegene i riktig rekkefølge når noen lager **varmrøykt** makrell. # Rens fisken|Salt den|Heng den i røykovnen|Ta den ut når den flaker seg # Salt først, røyk etterpå. # Hva må alltid gjøres før røyking?
4 # Sett i rekkefølge etter hvor lang tid det tar, **kortest først**. # varmrøyke makrell (timer)|grave laks (1–4 døgn)|lage fenalår (2–4 måneder) # Jo mer vann som skal ut, jo lenger tid tar det. # Timer, døgn eller måneder?`,
  Y: `1 # Tørking virker fordi mikrobene trenger [vann|salt|røyk]. Tørrfisk henger på en [hjell|takke].
2 # Klippfisk er først [saltet|kokt] og så [tørket|frosset].
3 # Kaldrøyking skjer under [30|60|100] grader. Da er fisken [ikke|helt] gjennomstekt.
4 # Rakfisk må ha minst [6|1] % salt og stå under [6|20] grader, ellers kan farlige bakterier vokse.`,
  X: [[1.4, 1, 5, metodeQ], [1.4, 3, 5, torkQ], [1, 2, 5, gravQ]]
});

/* ============================== SYLTE, SYRNE OG FRYSE ============================== */
const BAER = [["jordbær", "jordbaer"], ["blåbær", "blabaer"], ["bringebær", "bringebaer"], ["solbær", "solbaer"]];
const syltQ = (r, n) => {
  const [navn, id] = r.av(BAER), slag = n < 3 ? r.av([1, 1, 3]) : r.hel(1, 4), kg = r.av([200, 400, 600, 800, 1000]), fig = F.mat(id, { b: 110 });
  if (slag === 1) return { type: "tall", sp: `Til rørt syltetøy bruker vi **150 g sukker** til **500 g** bær. Hvor mye sukker trenger du til **${kg === 200 || kg === 400 || kg === 600 || kg === 800 ? kg : 1000} g** ${navn}?`, fig, svar: kg * .3, enhet: "g", losning: `Til 100 g bær går det 30 g sukker. ${kg / 100} · 30 = **${kg * .3} g**.`, hint: "Finn først hvor mye sukker det går til 100 g bær." };
  if (slag === 2) { const s = r.av([60, 90, 120, 180, 210]); return { type: "tall", sp: `Du har bare **${s} g sukker**. Oppskriften er 150 g sukker til 500 g ${navn}. Hvor mye bær kan du bruke?`, fig, svar: s / .3, enhet: "g", losning: `30 g sukker rekker til 100 g bær. ${s} : 30 = ${s / 30}, altså **${s / 30 * 100} g**.`, hint: "Hvor mye bær går det til 30 g sukker?" }; }
  if (slag === 3) { const g = r.av([2, 3, 4, 5]), st = r.av([150, 200, 250]); return { type: "tall", sp: `Du har **${g * st} g** ferdig syltetøy av ${navn}. Hvert glass rommer **${st} g**. Hvor mange glass trenger du?`, fig, svar: g, losning: `${g * st} : ${st} = **${g} glass**. Merk dem med innhold og dato.`, hint: `Hvor mange ganger går ${st} i ${g * st}?` }; }
  const a = r.av([2, 3, 4]), f = r.av([["vann", 1], ["sukker", 1], ["eddik", 1]]); return { type: "tall", sp: `En lake til syltet rødløk er **1 dl eddik, 1 dl sukker og 1 dl vann**. Du skal lage **${a * 3 } dl** lake til sammen, målt opp på samme måte. Hvor mye ${f[0]} trenger du?`, svar: a, enhet: "dl", losning: `Det er like mye av hver, altså en tredel. ${a * 3} : 3 = **${a} dl**.`, hint: "Hvor mange like deler er det i laken?" };
};
/* Salt til syrning: 2 % av vekten av kålen */
const kaalQ = (r, n) => { const g = r.av([500, 600, 800, 1000, 1200, 1500, 2000]), s = g * .02; return { type: "tall", sp: `Når kål skal syrnes, bruker mange **2 % salt**. Hvor mange gram salt går det til **${g} g** kål?`, fig: F.bilde("syrning", { b: 260 }), svar: s, enhet: "g", losning: `1 % av ${g} g er ${tall(g / 100)} g. 2 % er **${tall(s)} g**. For lite salt gir feil bakterier, og for mye stopper de gode.`, hint: "Finn 1 % først, og doble." }; };
/* Hvilken metode passer? */
const VELGM = [["Du har plukket 3 liter blåbær og vil ha dem så ferske som mulig til jul.", "fryse dem", "Frysing tar best vare på smak, form og vitaminer."], ["Du har to rødløk og vil ha noe friskt og rosa til tacoen i morgen.", "sylte dem i eddik", "Eddiklake virker på en halvtime."], ["Du har et halvt brød til overs, og dere reiser bort i en uke.", "fryse det", "Skjær det i skiver først, så kan dere ta opp så mange dere trenger."], ["Du har mye jordbær og vil ha pålegg til vaflene.", "røre dem med sukker", "Sukkeret binder noe av vannet og gjør bærene til syltetøy."], ["Du har kinakål, chili og salt, og en voksen som kan mye om kimchi.", "syrne den", "Kålen gjæres av melkesyrebakterier og blir sur og sterk."], ["Du har laget dobbel porsjon suppe.", "fryse halvparten", "Kjøl den raskt ned, og ha den i boks med dato på."]];
const velgQ = (r, n) => { const x = r.av(VELGM), M = ["fryse dem", "fryse det", "fryse halvparten", "sylte dem i eddik", "røre dem med sukker", "syrne den"], grp = s => /^frys/.test(s) ? "f" : s; return { type: "valg", sp: `${x[0]} Hva passer best?`, svar: x[1], feil: r.trekk(["sylte det i eddik", "røre det med sukker", "la det stå på benken", "tørke det i vinduet"].filter(s => s.slice(0, 5) !== x[1].slice(0, 5) && !(x[1] === "syrne den" && /eddik/.test(s))), 3), losning: x[2], hint: "Hva skal maten brukes til, og når?" }; };
/* Surest først */
const SURT = [["sitronsaft", 2], ["eddik", 3], ["yoghurt", 4], ["melk", 6]];
FIG.surkaal = () => F.bilde("syrning", {});
FIG.frys = () => F.bilde("frysing", {});
FIG.saft = () => F.bilde("safting", {});
FIG.glasser = () => F.tabell([["Syltetøy", "Sukker til 1 kg bær", "Hvor det står"], ["A", "300 g", "kjøleskap"], ["B", "900 g", "kjølig skap"]]);
FIG.krystall = () => F.bilde("frysing", { navn: ["rask", "sakte"] });
lag({
  id: "mh6-sylting", kap: "Tradisjoner og matkulturer", navn: "Sylte, syrne og fryse", ikon: "🍓", om: "Sukker, syre og kulde holder bær og grønnsaker gode lenge.",
  forklar: () => [
    { t: "I august er skogen full av bær. I februar er den full av snø. Men et glass syltetøy smaker sommer hele året! Mikrober trenger vann, varme, næring og tid, og de fleste hater syre. Nå skal du se tre måter å stoppe dem på: **sukker, syre og kulde**.", f: rad([[F.mat("jordbaer", { b: 90 }), "sukker"], [F.mat("rodlok", { b: 90 }), "syre"], [F.mat("erter", { b: 90 }), "kulde"]], 100) },
    { t: "**Sukker** binder vannet, akkurat som salt gjør. Bær, sukker og varme blir til syltetøy. Glassene må være **helt rene og varme**, ellers får du mugg med på kjøpet. Med **mye** sukker holder det seg i et kjølig skap. Med **lite** sukker må det i kjøleskapet eller fryseren.", f: F.bilde("sylting", { navn: true }) },
    { t: "**Saft** lages også av bær og sukker. I en saftkoker trekker varm damp safta ut av bærene. Vær forsiktig: Damp og kokende saft brenner, så dette gjør dere sammen med en voksen.", f: F.bilde("safting", { utforsk: { baer: ["bær og sukker", "Dampen gjør bærene myke, så safta renner ut."], damp: ["varm damp", "Stiger opp gjennom røret i midten."], samle: ["safta samles", "Den renner ned i beholderen rundt."], vann: ["kokende vann", "Lager dampen. Det må ikke koke tørt."], slange: ["slangen", "Her tappes safta. Den er kokvarm!"], flaske: ["flaska", "Må være ren og varm, og fylles helt opp."] } }) },
    { t: "**Eddik** er surt, og mikrober vokser dårlig i noe surt. Agurk, rødbeter og løk i **eddiklake** holder seg i ukevis i kjøleskapet. Bruk vanlig **eddik på 7 %**. Eddik**essens** er mye sterkere og kan etse, så den skal en voksen ta seg av.", f: rad([[F.mat("agurk", { b: 90 }), "agurk"], [F.mat("bete", { b: 90 }), "rødbete"], [F.mat("rodlok", { b: 90 }), "rødløk"]], 100) },
    { t: "**Syrning** er når gode bakterier lager syren selv. **Melkesyrebakterier** spiser sukker og lager melkesyre. Da blir maten sur, og de farlige bakteriene trives ikke. Slik lages yoghurt og rømme av melk, og kimchi av kål. Norsk **surkål** er derimot vanligvis kokt med eddik, sukker og karve.", f: F.bilde("syrning", { navn: true }) },
    { t: "**Frysing** på −18 grader **stopper** mikrobene, men de fleste **dør ikke**. Når maten tiner, våkner de igjen. Frys **fort**: Da blir iskrystallene små, og maten holder på saften. Store krystaller river hull, og da blir maten vassen. Pakk derfor flatt, og skriv navn og dato.", f: F.bilde("frysing", { navn: ["temp", "merke", "flat", "rask", "sakte"] }) },
    { t: "Lag rosa løk til taco, burger eller brødskive. Se hvordan syren endrer fargen!", f: F.oppskrift({ tittel: "Syltet rødløk", porsjoner: 8, tid: "15 min + 30 min i laken", voksen: "ved komfyren og med kniven", bilde: F.mat("rodlok", { b: 120 }), ting: [[2, "", "rødløk"], [1, "dl", "eddik (7 %)"], [1, "dl", "sukker"], [1, "dl", "vann"], [0.5, "ts", "salt"]], utstyr: ["kjele", "skjærefjøl", "kniv", "rent glass med lokk"], steg: ["Skrell løken, og skjær den i tynne ringer.", "Kok opp eddik, sukker, vann og salt. Rør til sukkeret er borte. Hold ansiktet unna dampen, for den stikker i nesa.", "Ta kjelen av varmen, og vent i fem minutter.", "Legg løken i glasset, og hell laken over så alt er dekket.", "La det stå i 30 minutter. Sett det så i kjøleskapet.", "Skriv dato på lokket. Bruk ren gaffel hver gang, og spis den opp innen to uker."], tips: "Laken kan smakes til med pepperkorn eller et laurbærblad." }) },
    { t: "Og her er sommer på glass. Dette syltetøyet kokes ikke, så bærene smaker helt friskt. Det har lite sukker og må derfor stå kaldt.", f: F.oppskrift({ tittel: "Rørt jordbærsyltetøy", porsjoner: 3, enhet: "små glass", tid: "20 min", bilde: F.mat("syltetoy", { b: 120 }), ting: [[500, "g", "jordbær, friske eller tinte"], [150, "g", "sukker"], [1, "ss", "sitronsaft"]], utstyr: ["bolle", "gaffel eller potetstapper", "sleiv", "3 rene glass eller bokser"], steg: ["Vask hendene og alt utstyret godt.", "Mos bærene grovt. Hell ut litt av saften hvis de har vært frosne.", "Ha i sukker og sitronsaft.", "Rør rolig i 5–10 minutter, til sukkeret ikke knaser lenger.", "Fyll i helt rene glass. Skriv navn og dato."], tips: "Holder omtrent en uke i kjøleskapet, og flere måneder i fryseren. Ser du mugg, kaster du hele glasset." }) }
  ],
  I: [{ b: "sylting", n: [1, 3], sp: "Hva skjer i steget som er merket med spørsmålstegn?", hv: "Hvilket bilde viser at vi", d: `1 # rensebaer # renser bærene # må gjøres aller først
1 # kokesylt # koker med sukker # lager selve syltetøyet
2 # reneglass # gjør glassene rene og varme # hindrer mugg
2 # fylleglass # fyller glassene # gjøres mens glassene er rene og varme
3 # lokkglass # setter på lokk og merker # forteller hva det er og når det ble laget`, ikke: ["tall", "navn"] }, { b: "syrning", n: [2, 5], d: `2 # bakterier # melkesyrebakteriene # lager syren
2 # vekt # vekten # holder kålen under laken
3 # bobler # gassboblene # viser at bakteriene er i gang
3 # lake # laken av salt # holder farlige bakterier unna`, ikke: ["tall"] }, { b: "frysing", n: [2, 5], d: `2 # temp # temperaturen # skal være −18 grader
2 # merke # merkelappen med dato # forteller hva du har og hvor gammelt det er
3 # rask # små krystaller # kommer når maten fryses fort
4 # sakte # store krystaller # river hull og gjør maten vassen`, ikke: ["tall"] }],
  S: [{ n: [1, 5], sp: "Hva er det **viktigste** som gjør at maten holder seg?", k: ["Sukker", "Eddik", "Melkesyre fra bakterier"], hint: "Er den søt, er den lagt i lake, eller er den gjæret?", t: `0 # jordbærsyltetøy # # mat:syltetoy
0 # appelsinmarmelade
0 # solbærsaft
0 # ripsgelé
1 # syltet agurk
1 # syltet rødløk
1 # sylteløk på glass
1 # syltede rødbeter
2 # yoghurt # # mat:yoghurt
2 # rømme # # mat:romme
2 # kimchi
2 # kefir` }, { n: [2, 5], sp: "Hva skjer med maten i fryseren?", k: ["Blir fortsatt fin", "Blir dårlig å spise etterpå"], hint: "Mat med mye vann som skal være sprø, tåler ikke store iskrystaller.", t: `0 # skiver av brød # # mat:grovbrod
0 # blåbær til smoothie # # mat:blabaer
0 # kjøttdeig
0 # grønnsakssuppe
0 # erter # # mat:erter
1 # agurk til salat # Den blir vassen og slapp. # mat:agurk
1 # bladsalat # Bladene kollapser. # mat:salat
1 # hele egg i skallet # Skallet sprekker. # mat:egg
1 # tomat til å skjære i skiver # Den blir bløt, men kan brukes i saus. # mat:tomat
1 # reddiker` }],
  Q: `1 # Hva er syltetøy laget av? # bær og sukker # bær og salt|kål og eddik|melk og bakterier # Ofte er det også litt sitronsaft eller pektin som gjør det tykkere. # Hva er søtt og rødt? # mat:syltetoy
1 # Hvorfor må syltetøyglassene være helt rene? # Så det ikke vokser mugg # Så de ser fine ut|Så lokket sitter løst|Så syltetøyet blir rødere # Rester og mikrober i glasset kan ødelegge alt sammen. # Hva kan bo i et skittent glass?
1 # Hvor kaldt skal det være i en fryser? # −18 grader # 0 grader|4 grader|−2 grader # Da stopper mikrobene helt å vokse. Kjøleskapet skal være på 4 grader. # Se på displayet. # frys
1 # Hva gjør at syltede agurker smaker surt? # eddik # sukker|salt|vann # Eddiken gjør laken sur, og da vokser mikrobene dårlig. # Hva lukter sterkt på flaske?
1 # Hvilken mat er laget med **melkesyrebakterier**? # yoghurt # honning|syltetøy|juice # Bakteriene lager melkesyre, og melken blir tykk og syrlig. # Se på ordet: melke-syre. # mat:yoghurt
1 # Hva bør stå på boksen du legger i fryseren? # navn og dato # bare navnet ditt|hva den kostet|hvor varmt det er ute # Etter noen uker ser all frossen suppe lik ut. # Hva må du vite om tre måneder?
2 # Dreper frysing mikrobene? # Nei, de tar bare pause # Ja, alle dør med en gang|Ja, men bare i brød|Nei, de vokser raskere der # Når maten tiner, begynner de å vokse igjen. Tin derfor i kjøleskapet. # Hva skjer når maten tiner?
2 # Hvorfor må syltetøy med **lite** sukker stå i kjøleskapet? # Det er for lite sukker til å binde vannet # Det blir altfor søtt hvis det står varmt|Det koker i skapet|Sukker må alltid stå kaldt # Med 300 g sukker til 1 kg bær må det stå kaldt eller fryses. # Hva gjør sukkeret med vannet? # glasser
2 # Hva skjer når vi **syrner** kål? # Gode bakterier lager syre # Kålen kokes i sukker|Kålen blir til eddik av sola|Kålen tørker # Melkesyrebakteriene gjør kålen så sur at farlige bakterier ikke trives. # Hvem bor i glasset? # surkaal
2 # Du finner mugg øverst i syltetøyglasset. Hva gjør du? # Kaster alt # Skraper vekk det grønne|Rører det inn|Varmer glasset i mikroen # I myk mat kan muggen ha tråder og gift langt under det du ser. # Er syltetøy hardt eller mykt?
2 # Hvorfor er det lurt å fryse suppe i **flate** bokser eller poser? # Den fryser og tiner raskere # Den smaker saltere|Den får større iskrystaller|Den veier mindre # Et tynt lag blir fort kaldt helt inn. # Hvor langt må kulden inn?
2 # Hvilke av disse gjør maten **sur**? # eddik|melkesyrebakterier # sukker # Begge gir syre. Eddik heller vi på, og bakteriene lager syren selv. # Hva smaker syrlig?
3 # Hvorfor blir bær som er frosset **sakte**, mer vassne når de tiner? # Store iskrystaller har laget hull # Kulden har laget nytt vann|Bærene har drukket smeltet snø|Sukkeret er blitt til is # Krystallene river i stykker veggene i cellene, og safta renner ut. # Se på de to sirklene nederst. # krystall
3 # Hva er forskjellen på **eddik** og **eddikessens**? # Essensen er mye sterkere # Essensen er søt|Eddik er laget av melk|Det er ingen forskjell # Essens må blandes ut med mye vann og kan etse på hud og i øyne. Den er en jobb for voksne. # Hva betyr det når noe er «konsentrert»?
3 # Se på tabellen. Hvorfor kan syltetøy B stå i et skap? # Sukkeret binder nesten alt vannet # Det har mindre bær|Skapet er varmere enn kjøleskapet|B er laget av andre bær # Før hadde ikke folk kjøleskap, og derfor brukte de nesten like mye sukker som bær. # Hvor mye sukker er det i B? # glasser
3 # Kålen flyter opp over laken. Hva er problemet? # Den kan bli muggen når den får luft # Den blir for salt når den ligger øverst|Den koker over|Den blir til saft # Derfor legger vi en vekt på toppen. De gode bakteriene klarer seg uten luft, men mugg gjør det ikke. # Hva trenger mugg? # surkaal
3 # Norsk surkål til jul er vanligvis ikke gjæret. Hvordan får den den sure smaken? # av eddik # av salt|av melk|av at den blir gammel # Kålen kokes med eddik, sukker og karve. I mange andre land gjæres surkål i flere uker. # Hva heller vi i gryta?
3 # Hvor lenge bør du vente før du smaker på syltet rødløk? # omtrent en halvtime # omtrent et halvt år|akkurat ti sekunder|en måned # Tynne ringer tar fort opp laken. Tykke biter trenger lenger tid. # Hvor tynn er løken?
4 # Hvorfor er hermetisering av kjøtt hjemme **ikke** lurt? # Farlige bakterier kan overleve # Kjøtt kan ikke ligge i glass|Glasset smaker av kjøtt|Det er forbudt å koke kjøtt # Noen bakterier lager sporer som tåler 100 grader. Fabrikkene bruker opptil 120 grader i tette bokser. # Er kokende vann varmt nok for alt?
4 # Yoghurt holder seg lenger enn melk i kjøleskapet. Hvorfor? # Den er surere # Den er hvitere|Den har mer vann|Den er laget om natta # Melkesyren gjør at andre bakterier trives dårlig. # Hva har bakteriene laget?
4 # Du har tint kjøttdeig i kjøleskapet, men rekker ikke å bruke den. Hva er best? # Steke den og fryse kjøttsausen # La den ligge på benken til i morgen|Fryse den rå igjen uten å tenke|Skylle den i vann # Når maten er gjennomvarmet, er de fleste bakteriene døde, og da kan du fryse på nytt. # Hva dreper bakteriene? 
4 # Hvorfor blir rødløk knallrosa i eddiklake? # Syren endrer fargestoffet # Eddiken er rosa|Sukkeret smelter|Løken blir varm av skam # Det samme fargestoffet finnes i rødkål. Det blir rødere i surt og blåere i det som ikke er surt. # Hva er annerledes i laken?
4 # Hvilken lagring gir **mest** vitamin C i blåbærene til jul? # rett i fryseren # kokt til saft|syltet i skapet|tørket i sola # Frysing tar godt vare på vitaminer. Lang varme ødelegger vitamin C. # Hva gjør varme med vitamin C?
5 # Et syltetøy har 1 kg bær og 600 g sukker. Hvor stor del av blandingen er sukker? # omtrent 38 % # 60 %~60 er prosenten av bærene, ikke av hele blandingen.|6 %|omtrent 17 % # Alt veier 1600 g. 600 : 1600 = 0,375. # Hva veier alt til sammen?
5 # Hva har røykelaks, syltetøy, kimchi og tørrfisk **felles**? # Mikrobene mangler noe de trenger # De er alle sure|De må alle stå i fryseren|De er alle laget av fisk # Vann er borte eller bundet, eller det er for surt. Det er den samme ideen på fire måter. # Tenk på hva mikrober trenger.
5 # Strømmen har vært borte i et døgn. Fryseren er full og døra har vært lukket. Kjøttet er fortsatt hardfrosset. Hva gjør dere? # Holder døra lukket # Kaster alt med en gang|Tar alt ut for å se etter|Setter det i vinduet # En full fryser holder seg kald lenge når døra er lukket. Mat som er tint og varm, må kastes. # Hva slipper ut når du åpner døra?`,
  P: `1 # Sukker binder vannet i syltetøyet # Sukker gjør at det kommer mer vann i syltetøyet
1 # Fryseren skal holde −18 grader # Fryseren skal holde 4 grader
2 # Mikrober våkner når maten tiner # Alle mikrober dør i fryseren
2 # Mikrober trives dårlig i eddiklake # Mikrober elsker eddiklake
3 # Rask frysing gir små iskrystaller # Rask frysing gir store iskrystaller
3 # Syltetøy med mugg skal kastes # Syltetøy er trygt når muggen er skrapet av
4 # Eddikessens kan etse # Eddikessens er mildere enn vanlig eddik
4 # Yoghurt er syrnet melk # Yoghurt er melk som er kokt med eddik`,
  B: `1 # sylte # legge i sukker eller eddiklake
2 # syrne # la melkesyrebakterier gjøre maten sur
2 # eddiklake # blanding av eddik, vann og sukker
2 # tine # gå fra frossen til myk
3 # melkesyre # syren som gjør yoghurt og kimchi syrlig
3 # iskrystaller # det vannet i maten blir til når det fryser
4 # hermetisere # varme mat sterkt i en tett boks
4 # sporer # hvileform som gjør at bakterier tåler koking`,
  K: `1 # Sett stegene i riktig rekkefølge når du lager rørt syltetøy. # Vask hender og utstyr|Mos bærene|Rør inn sukkeret|Fyll på rene glass|Skriv navn og dato # Rent først, merking til slutt. # Hva må være rent før du starter?
4 # Sorter fra **surest** til **minst sur**. # sitronsaft|yoghurt|vanlig melk # Sitronsaft er veldig sur, yoghurt er syrlig, og melk er nesten ikke sur. # Hva får deg til å rynke på nesa?`,
  Y: `1 # Syltetøy er bær og [sukker|salt]. Glassene må være [rene|våte] så det ikke blir mugg.
2 # Frysing [stopper|dreper] mikrobene. Når maten tiner, begynner de å [vokse|synge] igjen.
3 # Melkesyrebakterier lager [syre|sukker] av sukkeret i maten. Slik blir melk til [yoghurt|brus].
4 # Fryser maten [fort|sakte], blir iskrystallene små, og maten holder på [saften|eddiken].`,
  X: [[1.8, 1, 5, syltQ], [1, 4, 5, kaalQ], [1, 1, 5, velgQ]]
});
}
